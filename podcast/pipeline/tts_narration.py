#!/usr/bin/env python3
"""Read an episode's narration aloud in a cloned voice, so make.py can run without a recording.

Every NARRATOR sentence in script.md is spoken in order with Chatterbox, using a short
reference clip of the host's voice (--voice, 10-20 s of clean speech; keep it out of git).
Each take is checked with Whisper and re-generated if words went missing, then the
sentences are joined with a short pause, and a longer one where a narration block ends.
The result is one WAV that make.py's narration step aligns like any recording.

    python podcast/pipeline/tts_narration.py plans/episodes/03-block-size-war \\
        --voice ../voice/host-voice.wav --out podcast/build/03-block-size-war/work/tts/narration.wav

Each sentence is cached by its text, the voice and the settings, so re-running after a
script edit only re-speaks the sentences that changed. Needs a CUDA GPU (or patience),
`chatterbox-tts` and `faster-whisper`.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
import time
from difflib import SequenceMatcher
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from audio import cuda_dlls, tokens  # noqa: E402
from script_parse import parse_script  # noqa: E402

SENTENCE_GAP = 0.45   # seconds of silence between sentences in a block
BLOCK_GAP = 1.1       # between narration blocks (a clip, chart or section sits there)
MIN_MATCH = 0.86      # Whisper check: below this the take is re-generated
TRIES = 3
EXAGGERATION = 0.5    # Chatterbox defaults; calm, even delivery
CFG_WEIGHT = 0.5
TEMPERATURE = 0.8


def narration_blocks(script: Path) -> list[list[str]]:
    items = parse_script(script.read_text(encoding="utf-8"))
    return [it["sentences"] for it in items if it["kind"] == "narration"]


def _key(text: str, voice_hash: str) -> str:
    settings = f"{EXAGGERATION}|{CFG_WEIGHT}|{TEMPERATURE}"
    return hashlib.sha1(f"{voice_hash}|{settings}|{text}".encode()).hexdigest()[:16]


def speak(episode: Path, voice: Path, out: Path, device: str = "cuda") -> dict:
    """Write the narration WAV to `out`; returns a summary (also saved as <out>.json)."""
    import numpy as np
    import soundfile as sf
    import torch

    cuda_dlls()
    from chatterbox.tts import ChatterboxTTS
    from faster_whisper import WhisperModel

    blocks = narration_blocks(episode / "script.md")
    cache = out.parent / "sentences"
    cache.mkdir(parents=True, exist_ok=True)
    voice_hash = hashlib.sha1(voice.read_bytes()).hexdigest()[:12]
    t0 = time.time()

    tts = None
    whisper = WhisperModel("large-v3-turbo", device=device if device == "cuda" else "cpu",
                           compute_type="float16" if device == "cuda" else "int8")
    sr = 24000
    pieces, log, n = [], [], 0
    total = sum(len(b) for b in blocks)
    for bi, block in enumerate(blocks):
        for si, text in enumerate(block):
            n += 1
            wav_path = cache / f"{_key(text, voice_hash)}.wav"
            meta_path = wav_path.with_suffix(".json")
            if wav_path.exists() and meta_path.exists():
                meta = json.loads(meta_path.read_text())
                audio, sr = sf.read(wav_path, dtype="float32")
            else:
                if tts is None:
                    tts = ChatterboxTTS.from_pretrained(device=device)
                    sr = tts.sr
                best = None
                for attempt in range(1, TRIES + 1):
                    torch.manual_seed(1000 * n + attempt)
                    wav = tts.generate(text, audio_prompt_path=str(voice), exaggeration=EXAGGERATION,
                                       cfg_weight=CFG_WEIGHT, temperature=TEMPERATURE)
                    audio = wav.squeeze(0).cpu().numpy().astype(np.float32)
                    segs, _ = whisper.transcribe(audio if sr == 16000 else _resample(audio, sr, 16000),
                                                 language="en", condition_on_previous_text=False)
                    heard = " ".join(s.text for s in segs)
                    score = SequenceMatcher(None, tokens(text), tokens(heard), autojunk=False).ratio()
                    if best is None or score > best[0]:
                        best = (score, audio, heard, attempt)
                    if score >= MIN_MATCH:
                        break
                score, audio, heard, attempt = best
                meta = {"text": text, "heard": heard.strip(), "match": round(score, 3), "tries": attempt}
                sf.write(wav_path, audio, sr)
                meta_path.write_text(json.dumps(meta, ensure_ascii=False))
            flag = "" if meta["match"] >= MIN_MATCH else "  <-- CHECK"
            print(f"  [{n}/{total}] match {meta['match']:.2f}{flag}  {text[:70]}", flush=True)
            if meta["match"] < MIN_MATCH:
                log.append(f"CHECK TTS #{n} (match {meta['match']:.2f}): {text[:80]}  | heard: {meta['heard'][:80]}")
            pieces.append(audio)
            last = si == len(block) - 1
            pieces.append(np.zeros(int((BLOCK_GAP if last else SENTENCE_GAP) * sr), np.float32))
    out.parent.mkdir(parents=True, exist_ok=True)
    sf.write(out, np.concatenate(pieces[:-1]), sr)
    summary = {"sentences": total, "seconds": round(sum(len(p) for p in pieces[:-1]) / sr, 1),
               "generate_seconds": round(time.time() - t0, 1), "voice": voice.name, "notes": log}
    out.with_suffix(".json").write_text(json.dumps(summary, indent=1, ensure_ascii=False))
    del tts, whisper
    if device == "cuda":
        torch.cuda.empty_cache()
    return summary


def _resample(audio, sr: int, to: int):
    import numpy as np
    n = int(len(audio) * to / sr)
    return np.interp(np.linspace(0, len(audio) - 1, n), np.arange(len(audio)), audio).astype(np.float32)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episode", type=Path, help="episode folder holding script.md")
    ap.add_argument("--voice", type=Path, required=True, help="reference clip of the host's voice (WAV)")
    ap.add_argument("--out", type=Path, required=True, help="narration WAV to write")
    ap.add_argument("--device", default="cuda", help="cuda (default) or cpu")
    args = ap.parse_args()
    s = speak(args.episode.resolve(), args.voice.expanduser().resolve(), args.out.resolve(), args.device)
    print(json.dumps(s, indent=1, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
