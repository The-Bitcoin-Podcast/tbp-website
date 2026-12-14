"""Undo long_holds.py for every cue except the ids given: python unhold.py <episode> [keep id ...]"""
import re, sys
from pathlib import Path
import yaml
repo = Path.home() / "tbp-then-now"
p = repo / "plans/episodes" / sys.argv[1] / "episode.yaml"
keep = set(sys.argv[2:])
L = p.read_text().split("\n"); out = []; cur = None; n = 0
for i, l in enumerate(L):
    m = re.match(r"^  ([a-z0-9-]+):\s*$", l)
    if m: cur = m.group(1)
    if cur not in keep:
        if l == "    scroll: 620" and any("(off: a leap clip stops" in x for x in L[i:i + 12]):
            continue
        m2 = re.match(r"^    # (leap: .*?)   \(off: a leap clip stops", l)
        if m2: l = "    " + m2.group(1); n += 1
    out.append(l)
p.write_text("\n".join(out)); yaml.safe_load(p.read_text()); print(sys.argv[1], "restored", n)
