from pathlib import Path
p = Path.home() / "tbp-then-now/podcast/pipeline/narration.py"
s = p.read_text()
a = s.index("def _fill_unmatched(")
b = s.index("def build_blocks(")
new = '''def _fill_unmatched(sentences, spans, notes, words) -> None:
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


'''
p.write_text(s[:a] + new + s[b:])
sc = Path.home() / "tbp-then-now/plans/episodes/06-rollups/script.md"
t = sc.read_text()
old = "Fifty-seven for the optimistic rollup. Fifty-seven for the zero-knowledge rollup. A draw."
assert old in t
sc.write_text(t.replace(old, "57 for the optimistic rollup. 57 for the zero-knowledge rollup. A draw."))
print("ok")
