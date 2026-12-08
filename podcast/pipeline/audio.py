"""Audio helpers: ffmpeg wrappers, Whisper word timestamps, fuzzy text matching."""
from __future__ import annotations

import json
import re
import unicodedata
import subprocess
import urllib.request
from difflib import SequenceMatcher
from pathlib import Path

WHISPER_MODEL = "mlx-community/whisper-large-v3-turbo"  # Apple Silicon (mlx_whisper)
FW_MODEL = "large-v3-turbo"  # everywhere else (faster-whisper, CUDA if present)
SAMPLE_RATE = 48000


def run(cmd: list[str]) -> None:
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"command failed: {' '.join(cmd[:6])}...\n{r.stderr[-2000:]}")


def duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return float(out)


def download(url: str, dest: Path) -> Path:
    if dest.exists() and dest.stat().st_size > 0:
        return dest
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (podcast-pipeline)"})
    tmp = dest.with_suffix(dest.suffix + ".part")
    with urllib.request.urlopen(req, timeout=120) as r, open(tmp, "wb") as f:
        while chunk := r.read(1 << 16):
            f.write(chunk)
    tmp.replace(dest)
    return dest


def cut(src: Path, dest: Path, start: float, end: float, fade: float = 0.04) -> Path:
    """Cut [start, end] to a 48 kHz mono WAV with short fades so cuts don't click."""
    length = max(0.05, end - start)
    fade = min(fade, length / 3)
    run([
        "ffmpeg", "-y", "-v", "error", "-ss", f"{max(0, start):.3f}", "-t", f"{length:.3f}", "-i", str(src),
        "-af", f"afade=t=in:d={fade:.3f},afade=t=out:st={length - fade:.3f}:d={fade:.3f}",
        "-ac", "1", "-ar", str(SAMPLE_RATE), str(dest),
    ])
    return dest


def silence(dest: Path, seconds: float) -> Path:
    run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", f"anullsrc=r={SAMPLE_RATE}:cl=mono",
         "-t", f"{seconds:.3f}", str(dest)])
    return dest


_FW = None


def cuda_dlls() -> None:
    """On Windows, faster-whisper (CTranslate2) finds the CUDA 12 cuBLAS/cuDNN DLLs through torch's copies."""
    import os
    if os.name != "nt":
        return
    try:
        import torch
    except ImportError:
        return
    lib = Path(torch.__file__).parent / "lib"
    if lib.is_dir():
        os.add_dll_directory(str(lib))
        os.environ["PATH"] = str(lib) + os.pathsep + os.environ.get("PATH", "")


def _fw_model():
    global _FW
    if _FW is None:
        cuda_dlls()
        from faster_whisper import WhisperModel
        try:
            _FW = WhisperModel(FW_MODEL, device="cuda", compute_type="float16")
        except Exception:  # no NVIDIA GPU: slower, still works
            _FW = WhisperModel(FW_MODEL, device="cpu", compute_type="int8")
    return _FW


def transcribe_words(path: Path, cache: Path | None = None, prompt: str | None = None) -> list[dict]:
    """Word-level timestamps: [{"word", "start", "end"}], cached as JSON next to the build."""
    if cache and cache.exists():
        return json.loads(cache.read_text(encoding="utf-8"))
    try:
        import mlx_whisper  # imported late: slow to load, only needed when transcribing
    except ImportError:
        mlx_whisper = None
    if mlx_whisper is not None:
        result = mlx_whisper.transcribe(
            str(path), path_or_hf_repo=WHISPER_MODEL, word_timestamps=True,
            initial_prompt=prompt, condition_on_previous_text=False, language="en",
        )
        words = [
            {"word": w["word"].strip(), "start": round(w["start"], 3), "end": round(w["end"], 3)}
            for seg in result["segments"] for w in seg.get("words", []) if w["word"].strip()
        ]
    else:  # Windows / Linux: same Whisper model through faster-whisper
        segments = _fw_model().transcribe(
            str(path), word_timestamps=True, initial_prompt=prompt,
            condition_on_previous_text=False, language="en",
        )[0]
        words = [
            {"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)}
            for seg in segments for w in (seg.words or []) if w.word.strip()
        ]
    if cache:
        cache.parent.mkdir(parents=True, exist_ok=True)
        cache.write_text(json.dumps(words), encoding="utf-8")
    return words


# ─── Fuzzy matching of script text against transcribed words ────────────────

_NUM = {"zero": "0", "one": "1", "two": "2", "three": "3", "four": "4", "five": "5", "six": "6",
        "seven": "7", "eight": "8", "nine": "9", "ten": "10"}


def tokens(text: str) -> list[str]:
    # accents off, so "Gün" is one token ("gun") like Whisper's spelling, not "g" + "n"
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    text = text.lower().replace("’", "'").replace("—", " ").replace("–", " ")
    text = re.sub(r"(\d),(\d)", r"\1\2", text)
    # the transcript sometimes writes 767,430 as "767 ,430"
    text = re.sub(r"(\d) ,(\d{3})\b", r"\1\2", text)
    out = []
    for t in re.findall(r"[a-z0-9']+", text):
        t = t.strip("'")
        if t:
            out.append(_NUM.get(t, t))
    return out


def word_tokens(words: list[dict]) -> list[tuple[str, int]]:
    """Flatten Whisper words into (token, word_index) pairs."""
    out = []
    for i, w in enumerate(words):
        raw = w["word"].strip()
        # Whisper sometimes splits 767,430 into "767" and ",430": rejoin them so they match the script
        if re.fullmatch(r",\d{3}[.,;:!?]?", raw) and out and out[-1][0].isdigit():
            out[-1] = (out[-1][0] + re.sub(r"\D", "", raw), i)
            continue
        for t in tokens(w["word"]):
            out.append((t, i))
    return out


def find_matches(needle: list[str], hay: list[tuple[str, int]], lo: int = 0, hi: int | None = None,
                 threshold: float = 0.6) -> list[tuple[int, int, float]]:
    """Non-overlapping windows in hay[lo:hi] that match needle.

    Returns (first_token, last_token, score) by position in `hay`, best-scoring
    window per region, in order.
    """
    hi = len(hay) if hi is None else min(hi, len(hay))
    n = len(needle)
    if n == 0 or hi - lo < max(1, n // 2):
        return []
    hay_t = [t for t, _ in hay]
    first = needle[0]
    scored = []
    step = 1 if n < 40 else 2
    # A name can come back as two words ("Hygate's" -> "high gates"), so short
    # sentences are also tried against slightly longer windows.
    spans = (n, n + 1, n + 2) if n < 12 else (n,)
    for s in range(lo, max(lo + 1, hi - max(1, int(n * 0.6)) + 1), step):
        for span in spans:
            window = hay_t[s:s + span]
            # cheap prefilter: share at least a third of the words
            if len(set(window) & set(needle)) < max(1, n // 3):
                continue
            sm = SequenceMatcher(None, needle, window, autojunk=False)
            r = sm.ratio()
            if r >= threshold:
                scored.append((r, s, sm))
    # keep the best window per overlapping cluster
    scored.sort(key=lambda x: -x[0])
    taken: list[tuple[int, int, float]] = []
    for r, s, sm in scored:
        blocks = [b for b in sm.get_matching_blocks() if b.size]
        a0 = s + blocks[0].b
        a1 = s + blocks[-1].b + blocks[-1].size - 1
        # Opening or closing words Whisper spelled differently (names, mostly) still
        # belong to the sentence: widen the span over them so they aren't cut as a gap.
        # (Callers pass lo just past the previous sentence, so this can't reach into it.)
        lead, trail = blocks[0].a, n - (blocks[-1].a + blocks[-1].size)
        if lead:
            a0 = max(lo, a0 - lead - 2)
        if trail:
            a1 = min(hi - 1, a1 + trail)
        if any(not (a1 < t0 or a0 > t1) for t0, t1, _ in taken):
            continue
        # don't accept a match whose opening words are missing entirely
        # (a name up front may be misheard: allow a few)
        if blocks[0].a > max(3, n // 3):
            continue
        taken.append((a0, a1, r))
    taken.sort()
    return taken
