"""A page clip with `leap` words stops moving after ~8.5 s, so a long `hold` freezes on it.
For every page cue held 10 s or longer: drop `leap`, give it a longer scroll (it then eases for 13.6 s),
and delete its built clip so broll.py rebuilds it. Prints the ids changed.
   python long_holds.py <episode dir name> [--also-code]"""
import re, sys
from pathlib import Path
import yaml

repo = Path.home() / "tbp-then-now"
ep = sys.argv[1]
p = repo / "plans/episodes" / ep / "episode.yaml"
cfg = yaml.safe_load(p.read_text())
bdir = repo / cfg["broll_dir"]
lines = p.read_text().split("\n")
changed = []
for bid, spec in cfg["broll"].items():
    spec = spec or {}
    if spec.get("kind") == "page" and float(spec.get("hold", 8)) >= 10 and spec.get("leap"):
        i = next(k for k, l in enumerate(lines) if l == f"  {bid}:")
        j = i + 1
        while j < len(lines) and lines[j].startswith("    "):
            if re.match(r"    leap:", lines[j]):
                lines[j] = "    # " + lines[j].strip() + "   (off: a leap clip stops moving at ~8.5 s; this cue is held longer)"
            j += 1
        if "scroll" not in spec:
            lines.insert(i + 1, "    scroll: 620")
        (bdir / f"{bid}.mp4").unlink(missing_ok=True)
        changed.append(bid)
p.write_text("\n".join(lines))
yaml.safe_load(p.read_text())
code = [b for b, s in cfg["broll"].items() if (s or {}).get("kind") == "code" and float((s or {}).get("hold", 8)) >= 14]
print("PAGES", " ".join(changed))
print("LONG_CODE", " ".join(code))
