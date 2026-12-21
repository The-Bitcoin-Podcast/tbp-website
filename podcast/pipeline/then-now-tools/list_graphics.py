"""List an episode's template graphics (kind three with a stock scene, or kind motion) with the narration each plays under.
   python list_graphics.py <episode dir> <out.json>"""
import json, re, sys
from pathlib import Path
import yaml

ep = Path(sys.argv[1])
cfg = yaml.safe_load((ep / "episode.yaml").read_text())
script = (ep / "script.md").read_text()
STOCK = {"quote", "headline", "stat", "thennow"}
out = []
for m in re.finditer(r"\*\*\[BROLL: ([a-z0-9-]+)[^\]]*\]\*\*\n", script):
    bid = m.group(1)
    spec = (cfg.get("broll") or {}).get(bid) or {}
    if not ((spec.get("kind") == "three" and spec.get("scene") in STOCK) or spec.get("kind") == "motion"):
        continue
    rest = script[m.end():]
    nxt = re.search(r"\*\*\[|\n## ", rest)
    line = re.sub(r"`\[DATA[^`]*`", "", rest[:nxt.start() if nxt else 400]).strip().replace("\n", " ")
    sec = re.findall(r"\n## ([^\n(]+)", script[:m.start()])
    out.append({"id": bid, "section": sec[-1].strip() if sec else "", "spec": spec, "line": line})
Path(sys.argv[2]).write_text(json.dumps(out, indent=1, ensure_ascii=False))
for i, x in enumerate(out):
    s = x["spec"]
    print(i, x["id"], "|", s.get("scene") or s.get("design"), "|", s.get("text") or s.get("headline") or (str(s.get("prefix", "")) + str(s.get("value", s.get("to", ""))) + str(s.get("suffix", ""))) or s.get("label"), "|", x["section"])
