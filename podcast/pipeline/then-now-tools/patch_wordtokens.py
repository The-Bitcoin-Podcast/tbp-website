from pathlib import Path
p = Path.home() / "tbp-then-now/podcast/pipeline/audio.py"
s = p.read_text()
old = '''    out = []
    for i, w in enumerate(words):
        for t in tokens(w["word"]):
            out.append((t, i))
    return out
'''
assert old in s, "word_tokens body not found"
new = '''    out = []
    for i, w in enumerate(words):
        raw = w["word"].strip()
        # Whisper sometimes splits 767,430 into "767" and ",430": rejoin them so they match the script
        if re.fullmatch(r",\\d{3}[.,;:!?]?", raw) and out and out[-1][0].isdigit():
            out[-1] = (out[-1][0] + re.sub(r"\\D", "", raw), i)
            continue
        for t in tokens(w["word"]):
            out.append((t, i))
    return out
'''
p.write_text(s.replace(old, new))
print("patched")
