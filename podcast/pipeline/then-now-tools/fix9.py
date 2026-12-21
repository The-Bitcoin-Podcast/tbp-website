from pathlib import Path
p = Path.home() / "tbp-then-now/plans/episodes/09-drivechains/script.md"
s = p.read_text()
old = "It came at Bitcoin block 973,728, mined on October 29th, 2026."
assert s.count(old) == 1
p.write_text(s.replace(old, "It came at Bitcoin block 973,728. That block was mined on the 29th of October, 2026."))
print("ok")
