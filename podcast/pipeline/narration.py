"""Turn a raw narration recording into clean per-block audio.

Record the narration top to bottom in one go (or several files, named so they
sort in order). Flubbed a line? Just pause and say the sentence again: the
pipeline keeps the LAST complete take of every sentence and drops the rest,
along with long pauses and anything said between sentences.

Every narration sentence in the script is searched for in the recording's
Whisper transcript, in script order. Sentences that can't be found are
reported so you can record just those as a pickup file.
"""
from __future__ import annotations

from pathlib import Path

from audio import (SAMPLE_RATE, cut, find_matches, run, silence, tokens, transcribe_words,
                   word_tokens)

MATCH_THRESHOLD = 0.62
LEAD = 0.10        # seconds kept before a sentence's first word
TAIL = 0.22        # and after its last
JOIN_GAP = 1.0     # sentences closer than this in the recording stay joined as recorded
PAUSE = 0.5        # pause inserted where a retake or a gap was cut out
LONG_PAUSE = 1.2   # pauses longer than this inside kept audio are shortened...
SHORT_PAUSE = 0.75  # ...to this

VOCAB = ("Ethereum, ether, DAO, Slock.it, Emin Gün Sirer, Solidity, reentrancy, Carbonvote, "
         "Parity, Chainalysis, Immunefi, Vyper, Curve, Bybit, DefiSafety, Rex Hygate, Lido, "
         "OpenZeppelin, ReentrancyGuard, Hoenisch, TenX, Then / Now.")


def prepare(recordings: list[Path], work: Path) -> Path:
    """Join the recording files into one 48 kHz mono WAV."""
    work.mkdir(parents=True, exist_ok=True)
    raw = work / "raw.wav"
    inputs: list[str] = []
    for r in recordings:
        inputs += ["-i", str(r)]
    n = len(recordings)
    run(["ffmpeg", "-y", "-v", "error", *inputs,
         "-filter_complex", "".join(f"[{i}:a]" for i in range(n)) + f"concat=n={n}:v=0:a=1,aformat=channel_layouts=mono[a]",
         "-map", "[a]", "-ar", str(SAMPLE_RATE), str(raw)])
    return raw


def align(sentences: list[str], words: list[dict]) -> tuple[list[tuple[float, float] | None], list[str]]:
    """Find each sentence's last complete take. Returns (span per sentence, notes)."""
    hay = word_tokens(words)
    spans: list[tuple[float, float] | None] = [None] * len(sentences)
    notes: list[str] = []
    cursor = 0
    toks = [tokens(s) for s in sentences]

    def candidates(i: int, lo: int) -> list[tuple[int, int, float]]:
        n = len(toks[i])
        return find_matches(toks[i], hay, lo=lo, hi=lo + max(500, n * 8), threshold=MATCH_THRESHOLD)

    for i in range(len(sentences)):
        mine = candidates(i, cursor)
        if not mine:
            spans[i] = None
            notes.append(f"MISSING  #{i + 1}: {sentences[i][:90]}")
            continue
        # Where does the next sentence first appear? Takes of this sentence
        # after that point belong to some later passage, not to retakes.
        nxt = None
        for j in range(i + 1, min(i + 3, len(sentences))):
            c = candidates(j, mine[0][0] + 1)
            if c:
                nxt = c[0][0]
                break
        takes = [m for m in mine if nxt is None or m[0] < nxt]
        if not takes:
            takes = mine[:1]
        # Prefer the last take that is (nearly) complete; fall back to the best one.
        good = [m for m in takes if m[2] >= max(0.8, max(t[2] for t in takes) - 0.08)]
        a0, a1, score = (good or takes)[-1]
        if len(takes) > 1:
            notes.append(f"RETAKE   #{i + 1}: kept take {takes.index((a0, a1, score)) + 1} of {len(takes)}: {sentences[i][:70]}")
        if score < 0.8:
            notes.append(f"CHECK    #{i + 1} (match {score:.2f}): {sentences[i][:80]}")
        w_first, w_last = hay[a0][1], hay[a1][1]
        start = words[w_first]["start"] - LEAD
        end = words[w_last]["end"] + TAIL
        if w_first > 0:
            start = max(start, words[w_first - 1]["end"] + 0.02)
        if w_last + 1 < len(words):
            end = min(end, words[w_last + 1]["start"] - 0.02)
        spans[i] = (max(0.0, start), end)
        cursor = a1 + 1
    _fill_unmatched(sentences, spans, notes, words)
    return spans, notes


def _fill_unmatched(sentences, spans, notes, words) -> None:
    """Sentences the transcript can't match (an unusual name, numbers read oddly) but whose
    neighbours were found are almost always sitting in the gap between them. Keep that audio
    instead of dropping them, if the gap is no longer than the sentences should take. A run of
    several unmatched sentences shares the gap in proportion to their length."""
    end_of_audio = words[-1]["end"] if words else 0.0
    i = 0
    while i < len(spans):
        if spans[i] is not None:
            i += 1
            continue
        j = i
        while j + 1 < len(spans) and spans[j + 1] is None:
            j += 1
        prev_end = spans[i - 1][1] if i > 0 else 0.0
        next_start = spans[j + 1][0] if j + 1 < len(spans) else end_of_audio + TAIL
        gap = next_start - prev_end
        n_words = [max(1, len(tokens(sentences[k]))) for k in range(i, j + 1)]
        expected = sum(n_words) / 2.7
        if 0.2 * expected <= gap <= 2.0 * expected + 1.5:
            t = prev_end + 0.02
            usable = gap - 0.04
            for k, n in zip(range(i, j + 1), n_words):
                d = usable * n / sum(n_words)
                spans[k] = (t, t + d)
                t += d
                notes[:] = [x for x in notes if not x.startswith(f"MISSING  #{k + 1}:")]
                notes.append(f"FILLED   #{k + 1} (kept the {d:.1f}s between its neighbours, check by ear): {sentences[k][:70]}")
        i = j + 1


def build_blocks(raw: Path, blocks: list[list[int]], spans, work: Path) -> list[dict]:
    """Cut each narration block from the recording.

    Returns per block: {"wav": Path, "duration": s, "sentences": [(idx, start, end)]}
    with sentence times relative to the block audio.
    """
    gap = silence(work / f"pause_{PAUSE}.wav", PAUSE)
    out = []
    for b, idxs in enumerate(blocks):
        kept = [(i, spans[i]) for i in idxs if spans[i]]
        if not kept:
            out.append(None)
            continue
        # Merge sentences recorded back to back into one continuous run.
        runs: list[list[tuple[int, tuple[float, float]]]] = []
        for i, sp in kept:
            if runs and 0 <= sp[0] - runs[-1][-1][1][1] < JOIN_GAP and i == runs[-1][-1][0] + 1:
                runs[-1].append((i, sp))
            else:
                runs.append([(i, sp)])
        pieces, timing, t = [], [], 0.0
        for r_i, run_ in enumerate(runs):
            r_start, r_end = run_[0][1][0], run_[-1][1][1]
            piece = cut(raw, work / f"block{b:02d}_run{r_i:02d}.wav", r_start, r_end, fade=0.02)
            # Shorten long pauses inside a run; track how much time each sentence moves.
            piece, shift = _tighten(piece, [(sp[0] - r_start, sp[1] - r_start) for _, sp in run_])
            for (i, _), (s0, s1) in zip(run_, shift):
                timing.append((i, t + s0, t + s1))
            dur = _duration(piece)
            pieces += [piece, gap]
            t += dur + PAUSE
        pieces = pieces[:-1]
        t -= PAUSE
        wav = work / f"block{b:02d}.wav"
        _concat(pieces, wav)
        out.append({"wav": wav, "duration": _duration(wav), "sentences": timing})
    return out


def _tighten(piece: Path, sentence_spans: list[tuple[float, float]]):
    """Shorten silences longer than LONG_PAUSE between sentences in a run."""
    cuts = []  # (at, remove)
    for (a0, a1), (b0, _) in zip(sentence_spans, sentence_spans[1:]):
        gap = b0 - a1
        if gap > LONG_PAUSE:
            cuts.append((a1 + SHORT_PAUSE / 2, gap - SHORT_PAUSE))
    if not cuts:
        return piece, sentence_spans
    keep, last = [], 0.0
    for at, remove in cuts:
        keep.append((last, at))
        last = at + remove
    keep.append((last, None))
    parts = []
    for k, (s, e) in enumerate(keep):
        p = piece.with_name(f"{piece.stem}_k{k}.wav")
        end = e if e is not None else _duration(piece)
        cut(piece, p, s, end, fade=0.01)
        parts.append(p)
    tight = piece.with_name(piece.stem + "_tight.wav")
    _concat(parts, tight)

    def moved(x: float) -> float:
        return x - sum(r for at, r in cuts if at < x)
    return tight, [(moved(s), moved(e)) for s, e in sentence_spans]


def _duration(p: Path) -> float:
    from audio import duration
    return duration(p)


def _concat(paths: list[Path], dest: Path) -> None:
    lst = dest.with_suffix(".txt")
    lst.write_text("".join(f"file '{p.resolve()}'\n" for p in paths), encoding="utf-8")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(dest)])
    lst.unlink()


# ─── Paced narration (for a synthesized voice) ───────────────────────────────
#
# A synthesized read runs its sentences and clauses together. With `pacing` in
# episode.yaml, every pause is re-timed from the punctuation instead: a beat at
# commas and dashes, a breath between sentences, and room tone (never digital
# silence) in the gaps. The voice itself is never sped up or slowed down.

PACING_DEFAULTS = {  # seconds of silence
    "period": 0.75, "question": 0.85, "exclaim": 0.8, "colon": 0.65,  # after a sentence
    "comma": 0.28, "dash": 0.4, "semicolon": 0.4,                      # inside one
    "vary": 0.1,  # +/- this fraction at random, so the rhythm isn't mechanical
}
FRAME = 0.01  # energy frames, seconds


def _read_pcm(path: Path):
    import subprocess

    import numpy as np
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(SAMPLE_RATE), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.float32).copy()


def _write_pcm(audio, path: Path) -> None:
    import subprocess
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ac", "1", "-ar", str(SAMPLE_RATE), "-i", "-",
                    "-c:a", "pcm_s16le", str(path)], input=audio.astype("float32").tobytes(), check=True)


def paced_blocks(raw: Path, words: list[dict], blocks: list[list[int]], spans, sentences: list[str],
                 pacing: dict, work: Path) -> list[dict]:
    import numpy as np
    p = {**PACING_DEFAULTS, **(pacing or {})}
    sr = SAMPLE_RATE
    audio = _read_pcm(raw)
    hop = int(FRAME * sr)
    rms = np.sqrt(np.mean(audio[: len(audio) // hop * hop].reshape(-1, hop) ** 2, axis=1) + 1e-12)
    quiet = rms < max(np.percentile(rms, 95) * 0.04, 2e-4)  # frames with no speech
    rng = np.random.default_rng(7)

    # Room tone: the recording's own quietest second, else faint brown noise (~-74 dBFS):
    # enough that gaps never drop to digital silence, too low to hear as hiss.
    win = int(1 / FRAME)
    if len(rms) > win:
        lows = np.convolve(rms, np.ones(win) / win, "valid")
        i0 = int(np.argmin(lows))
        tone = audio[i0 * hop: (i0 + win) * hop]
    else:
        tone = np.zeros(sr, np.float32)
    if not 1e-4 < np.sqrt(np.mean(tone ** 2)) < 1e-3:  # digital silence, or too noisy to loop
        tone = np.cumsum(rng.normal(size=sr * 2)).astype(np.float32)
        tone -= np.convolve(tone, np.ones(400) / 400, "same")
        tone *= 2e-4 / (np.sqrt(np.mean(tone ** 2)) + 1e-12)

    def fill(seconds: float):
        n = int(seconds * sr)
        start = int(rng.integers(0, max(1, len(tone) - n))) if len(tone) > n else 0
        out = np.resize(tone[start:], n).astype(np.float32)
        ramp = min(len(out) // 2, int(0.01 * sr))
        if ramp:
            out[:ramp] *= np.linspace(0, 1, ramp)
            out[-ramp:] *= np.linspace(1, 0, ramp)
        return out

    def vary(x: float) -> float:
        return x * float(rng.uniform(1 - p["vary"], 1 + p["vary"]))

    def trim(a: int, b: int) -> tuple[int, int]:
        """Pull a sentence's edges in to its first and last voiced frames (+40 ms)."""
        fa, fb = a // hop, max(a // hop + 1, b // hop)
        voiced = np.nonzero(~quiet[fa:fb])[0]
        if not len(voiced):
            return a, b
        pad = int(0.04 * sr)
        return max(a, (fa + voiced[0]) * hop - pad), min(b, (fa + voiced[-1] + 1) * hop + pad)

    def inner_pauses(a: int, b: int):
        """(sample, seconds to add) at clause punctuation inside a sentence."""
        out = []
        inside = [w for w in words if a / sr <= w["start"] and w["end"] <= b / sr]
        for w, nxt in zip(inside, inside[1:]):
            mark = w["word"].rstrip()[-1:]
            if nxt["word"].lstrip()[:1] in "—–":
                mark = "—"
            want = {",": p["comma"], ";": p["semicolon"], ":": p["dash"], "—": p["dash"], "–": p["dash"]}.get(mark)
            if not want:
                continue
            # cut at the quietest frame near the word boundary, then top the existing gap up
            f0, f1 = int((w["end"] - 0.06) * sr) // hop, int((nxt["start"] + 0.06) * sr) // hop
            if f1 <= f0:
                continue
            at = f0 + int(np.argmin(rms[f0:f1]))
            l = at
            while l > f0 - 30 and quiet[l - 1]:
                l -= 1
            r = at
            while r < f1 + 30 and quiet[r]:
                r += 1
            have, want = (r - l) * FRAME, vary(want)
            if want > have:
                out.append((at * hop, want - have))
        return out

    def end_pause(text: str) -> float:
        end = text.rstrip().rstrip("\"'”’)")[-1:]
        return vary({"?": p["question"], "!": p["exclaim"], ":": p["colon"]}.get(end, p["period"]))

    out = []
    for b, idxs in enumerate(blocks):
        kept = [i for i in idxs if spans[i]]
        if not kept:
            out.append(None)
            continue
        parts, timing, t = [], [], 0.0
        for k, i in enumerate(kept):
            a, z = trim(int(spans[i][0] * sr), int(spans[i][1] * sr))
            pos, seg = a, []
            for at, add in inner_pauses(a, z):
                seg += [audio[pos:at], fill(add)]
                pos = at
            seg.append(audio[pos:z])
            seg = np.concatenate(seg)
            timing.append((i, t, t + len(seg) / sr))
            parts.append(seg)
            t += len(seg) / sr
            if k < len(kept) - 1:
                gap = fill(end_pause(sentences[i]))
                parts.append(gap)
                t += len(gap) / sr
        wav = work / f"block{b:02d}.wav"
        _write_pcm(np.concatenate(parts), wav)
        out.append({"wav": wav, "duration": _duration(wav), "sentences": timing})
    return out


def process(recordings: list[Path], sentences: list[str], blocks: list[list[int]], work: Path,
            pacing: dict | None = None, known_spans: list[tuple[float, float]] | None = None):
    """known_spans: where each sentence already sits in the (single) recording, as for TTS
    narration, which is spoken sentence by sentence; the Whisper alignment is then skipped."""
    work.mkdir(parents=True, exist_ok=True)
    raw = prepare(recordings, work)
    import hashlib
    key = hashlib.sha1("|".join(f"{r.name}:{r.stat().st_size}:{r.stat().st_mtime_ns}" for r in recordings).encode()).hexdigest()[:10]
    if known_spans is not None and pacing is None:
        spans = [tuple(s) for s in known_spans]
        return build_blocks(raw, blocks, spans, work), [], spans
    words = transcribe_words(raw, cache=work / f"raw.{key}.words.json", prompt=VOCAB)
    spans, notes = align(sentences, words)
    if known_spans is not None:
        spans = [tuple(s) for s in known_spans]
    if pacing is not None:
        return paced_blocks(raw, words, blocks, spans, sentences, pacing, work), notes, spans
    return build_blocks(raw, blocks, spans, work), notes, spans
