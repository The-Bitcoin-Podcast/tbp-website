#!/usr/bin/env python3
"""Read an episode's narration aloud in a cloned voice, so make.py can run without a recording.

Every NARRATOR sentence in script.md is spoken in order with Chatterbox, using a short
reference clip of the host's voice (--voice, 10-20 s of clean speech; keep it out of git).
The voice is given the spoken form of each sentence (spoken.py: "479,808" -> "four hundred
seventy-nine thousand, eight hundred eight", "2016" -> "twenty sixteen", acronyms spelled out
per pronunciation.md), while captions keep the script's written form. Each take is checked
with Whisper and re-generated if words went missing or any number came out different, then
the sentences are joined with a short pause, and a longer one where a narration block ends.
The result is one WAV plus the exact span of every sentence in it, so make.py cuts the
narration at those spans instead of re-aligning it (nothing is clipped).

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
from spoken import lexicon, number_words, spoken  # noqa: E402

SENTENCE_GAP = 0.45   # seconds of silence between sentences in a block
BLOCK_GAP = 1.1       # between narration blocks (a clip, chart or section sits there)
MIN_MATCH = 0.86      # Whisper check: below this the take is re-generated
TRIES = 3
NUMBER_TRIES = 6     # a take that gets a number wrong gets more chances
EXAGGERATION = 0.5    # Chatterbox defaults; calm, even delivery
CFG_WEIGHT = 0.5
TEMPERATURE = 0.8
# Whisper spells some respelled names its own way. These hearings count as the right
# reading in the speech check; anything else (e.g. "Veer" for "Vair") is retried.
HEARD_AS = {"Vair": ("Ver", "Vare", "Vair", "Vaire", "Bear", "Fair")}


def _heard_names(say: str, heard: str) -> str:
    import re
    for name, alts in HEARD_AS.items():
        if name in say:
            heard = re.sub(r"\b(" + "|".join(alts) + r")\b", name, heard)
    return heard


def narration_blocks(script: Path) -> list[list[str]]:
    items = parse_script(script.read_text(encoding="utf-8"))
    return [it["sentences"] for it in items if it["kind"] == "narration"]


def _babble(say: str, heard: str, lex) -> bool:
    """Chatterbox sometimes keeps talking after the sentence ("None of it was Libra's. You rarely.").
    True when Whisper heard a word or more (6+ letters) past the end of the sentence."""
    unit = {"dollar", "dollars", "percent"}  # Whisper writes "$1.2 billion" where the voice said no unit
    want = "".join(w for w in tokens(say) if w not in unit)
    got = "".join(w for w in tokens(spoken(heard, lex)) if w not in unit)
    if len(got) < len(want) + 6:
        return False
    blocks = SequenceMatcher(None, want, got, autojunk=False).get_matching_blocks()
    end = max((b.b + b.size for b in blocks if b.size >= 3), default=0)
    return len(got) - end >= 6  # letters heard after the sentence's last word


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
    lex = lexicon(episode)
    fresh = 0
    pieces, log, spans, n, pos = [], [], [], 0, 0
    total = sum(len(b) for b in blocks)
    for bi, block in enumerate(blocks):
        for si, text in enumerate(block):
            n += 1
            say = spoken(text, lex)
            want_nums = number_words(text, lex)
            wav_path = cache / f"{_key(say, voice_hash)}.wav"
            meta_path = wav_path.with_suffix(".json")
            meta = None
            if wav_path.exists() and meta_path.exists():
                meta = json.loads(_read_text(meta_path))
                if number_words(meta["heard"], lex) != want_nums and not meta.get("numbers_checked"):
                    meta = None  # an older take that said a number wrong: speak it again
                elif _babble(say, meta["heard"], lex) and not meta.get("babble_checked"):
                    meta = None  # an older take that ran on past the sentence: speak it again
                else:
                    audio, sr = sf.read(wav_path, dtype="float32")
            if meta is None:
                if tts is None:
                    tts = ChatterboxTTS.from_pretrained(device=device)
                    sr = tts.sr
                fresh += 1
                best = None
                for attempt in range(1, NUMBER_TRIES + 1):
                    torch.manual_seed(1000 * n + attempt)
                    wav = tts.generate(say, audio_prompt_path=str(voice), exaggeration=EXAGGERATION,
                                       cfg_weight=CFG_WEIGHT, temperature=TEMPERATURE)
                    audio = wav.squeeze(0).cpu().numpy().astype(np.float32)
                    segs, _ = whisper.transcribe(audio if sr == 16000 else _resample(audio, sr, 16000),
                                                 language="en", condition_on_previous_text=False)
                    heard = " ".join(s.text for s in segs).strip()
                    score = SequenceMatcher(None, tokens(say), tokens(spoken(_heard_names(say, heard), lex)), autojunk=False).ratio()
                    nums_ok = number_words(heard, lex) == want_nums
                    clean = not _babble(say, heard, lex)
                    rank = (nums_ok, clean, score)
                    if best is None or rank > best[0]:
                        best = (rank, audio, heard, attempt)
                    if nums_ok and clean and score >= MIN_MATCH:
                        break
                    if attempt >= TRIES and best[0][0] and best[0][1]:
                        break  # numbers right, no run-on; a low word match alone gets 3 tries
                (nums_ok, clean, score), audio, heard, attempt = best
                meta = {"text": text, "said": say, "heard": heard, "match": round(score, 3),
                        "numbers_ok": nums_ok, "numbers_checked": True, "babble_checked": True,
                        "tries": attempt}
                sf.write(wav_path, audio, sr)
                meta_path.write_text(json.dumps(meta, ensure_ascii=False), encoding="utf-8")
            nums_ok = number_words(meta["heard"], lex) == want_nums
            runon = _babble(say, meta["heard"], lex)
            flag = (("" if meta["match"] >= MIN_MATCH else "  <-- CHECK") + ("" if nums_ok else "  <-- NUMBER")
                    + ("  <-- RUNON" if runon else ""))
            print(f"  [{n}/{total}] match {meta['match']:.2f}{flag}  {text[:70]}", flush=True)
            if not nums_ok:
                log.append(f"NUMBER TTS #{n}: {text[:80]}  | heard: {meta['heard'][:80]}")
            elif runon:
                log.append(f"CHECK TTS #{n} (runs on past the sentence): {text[:80]}  | heard: {meta['heard'][:80]}")
            elif meta["match"] < MIN_MATCH:
                log.append(f"CHECK TTS #{n} (match {meta['match']:.2f}): {text[:80]}  | heard: {meta['heard'][:80]}")
            # the whole take, untrimmed: Chatterbox ends each take on a little silence, so the
            # last word is never clipped
            spans.append((pos / sr, (pos + len(audio)) / sr))
            pieces.append(audio)
            last = si == len(block) - 1
            gap = np.zeros(int((BLOCK_GAP if last else SENTENCE_GAP) * sr), np.float32)
            pieces.append(gap)
            pos += len(audio) + len(gap)
    out.parent.mkdir(parents=True, exist_ok=True)
    sf.write(out, np.concatenate(pieces[:-1]), sr)
    summary = {"sentences": total, "seconds": round(sum(len(p) for p in pieces[:-1]) / sr, 1),
               "generate_seconds": round(time.time() - t0, 1), "voice": voice.name, "spoken_this_run": fresh, "notes": log,
               "spans": [[round(a, 3), round(b, 3)] for a, b in spans]}
    out.with_suffix(".json").write_text(json.dumps(summary, indent=1, ensure_ascii=False), encoding="utf-8")
    del tts, whisper
    if device == "cuda":
        torch.cuda.empty_cache()
    return summary


def _read_text(p: Path) -> str:
    """Cache files written before the UTF-8 fix are in the Windows code page."""
    try:
        return p.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return p.read_text(encoding="cp1252")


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
    print(json.dumps({k: v for k, v in s.items() if k != "spans"}, indent=1, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
