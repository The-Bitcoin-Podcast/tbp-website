"""Point an episode's template graphics at their own scenes (scenes/eNN/<id>.html) and install the rendered clips.
   python3 switch_ep.py <NN> <episode dir name>"""
import json, re, shutil, sys
from pathlib import Path
nn, ep = sys.argv[1], sys.argv[2]
repo = Path.home() / "tbp-then-now"
ids = [x["id"] for x in json.load(open(f"/tmp/ep{nn}-graphics.json"))]
p = repo / "plans/episodes" / ep / "episode.yaml"
lines = p.read_text().split("\n")
# only the entries under the top-level `broll:` key
start = next(i for i, l in enumerate(lines) if l.startswith("broll:"))
out, i, n = lines[:start + 1], start + 1, 0
while i < len(lines):
    m = re.match(r"^  ([a-z0-9-]+):\s*$", lines[i])
    if m and m.group(1) in ids and not any(f"scene: e{nn}/" in l for l in lines[i + 1:i + 4]):
        bid = m.group(1)
        j = i + 1
        while j < len(lines) and (lines[j].startswith("    ") or (lines[j].strip() == "" and j + 1 < len(lines) and lines[j + 1].startswith("    "))):
            j += 1
        out += [lines[i], "    kind: three", f"    scene: e{nn}/{bid}", "    hold: 8"]
        out += ["    # template spec this scene was drawn from, kept for reference:"] + ["    #" + l[3:] for l in lines[i + 1:j] if l.strip()]
        i, n = j, n + 1
        continue
    out.append(lines[i]); i += 1
p.write_text("\n".join(out))
missing = []
for bid in ids:
    src = repo / f"podcast/build/broll/ep{nn}-new/{bid}.mp4"
    if src.exists():
        shutil.copy(src, repo / f"podcast/build/broll/ep{nn}/{bid}.mp4")
    else:
        missing.append(bid)
import yaml
c = yaml.safe_load(p.read_text())
left = [b for b, s in c["broll"].items() if (s or {}).get("scene") in ("quote", "headline", "stat", "thennow") or (s or {}).get("kind") == "motion"]
print("switched", n, "| missing clips:", missing, "| template graphics left:", left)
