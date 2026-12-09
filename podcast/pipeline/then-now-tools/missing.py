import json, sys
from pathlib import Path
t = Path.home() / "then-now-tools"; b = Path.home() / "tbp-then-now/podcast/build/broll"
for e in sys.argv[1:]:
    g = json.loads((t / f"ep{e}-graphics.json").read_text())
    miss = {}
    for i, x in enumerate(g):
        if not (b / f"ep{e}-new" / f"{x['id']}.mp4").exists():
            miss.setdefault("ABCDE"[i % 5], []).append(x["id"])
    print(e, len(g), "missing", sum(map(len, miss.values())), miss)
