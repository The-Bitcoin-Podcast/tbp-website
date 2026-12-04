"""Add `broll_dir: podcast/build/broll/epNN` right after `number: N` in an episode.yaml, if missing."""
import re, sys
from pathlib import Path

for p in sys.argv[1:]:
    f = Path(p)
    t = f.read_text(encoding="utf-8")
    if re.search(r"^broll_dir:", t, re.M):
        print(p, "already has broll_dir")
        continue
    m = re.search(r"^number:\s*(\d+)\s*$", t, re.M)
    line = f"\n\n# This episode's b-roll goes in its own folder, so ids shared with other episodes never overwrite their clips.\nbroll_dir: podcast/build/broll/ep{int(m.group(1)):02d}"
    f.write_text(t[:m.end()] + line + t[m.end():], encoding="utf-8")
    print(p, "-> ep%02d" % int(m.group(1)))
