from pathlib import Path
p = Path.home() / "tbp-then-now/podcast/pipeline/audio.py"
s = p.read_text()
old = '    text = re.sub(r"(\\d),(\\d)", r"\\1\\2", text)\n'
assert old in s, "line not found"
new = old + ('    # the transcript sometimes writes 767,430 as "767 ,430"\n'
             '    text = re.sub(r"(\\d) ,(\\d{3})\\b", r"\\1\\2", text)\n')
p.write_text(s.replace(old, new))
print("patched")
