"""Flag page-capture b-roll clips whose page area is blank (one flat colour) or missing.
   python blank_pages.py <repo> <ep dir name> <broll subdir> ..."""
import re, subprocess, sys
from pathlib import Path
import yaml

repo = Path(sys.argv[1])
for ep, sub in zip(sys.argv[2::2], sys.argv[3::2]):
    cfg = yaml.safe_load((repo / "plans/episodes" / ep / "episode.yaml").read_text())
    print("==", ep)
    for bid, spec in (cfg.get("broll") or {}).items():
        if (spec or {}).get("kind") != "page":
            continue
        clip = repo / "podcast/build/broll" / sub / f"{bid}.mp4"
        if not clip.exists():
            print(f"  MISSING {bid}  {spec.get('capture')}")
            continue
        # sample the page body (below the browser bar) at 1 s and 6 s
        vals = []
        for t in (1, 6):
            r = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t), "-i", str(clip), "-frames:v", "1",
                                "-vf", "crop=iw*0.6:ih*0.45:iw*0.2:ih*0.3,scale=160:90,format=gray",
                                "-f", "rawvideo", "-"], capture_output=True)
            px = r.stdout
            vals.append({"YMIN": min(px) if px else 0, "YMAX": max(px) if px else 0})
        flat = all(v["YMAX"] - v["YMIN"] < 25 for v in vals)
        print(f"  {'BLANK  ' if flat else 'ok     '} {bid}  {[(round(v.get('YMIN',0)), round(v.get('YMAX',0))) for v in vals]}  {spec.get('capture')}")
