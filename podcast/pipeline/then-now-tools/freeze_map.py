"""Map each frozen span (from an episode's freezes.txt) to the visual on screen in timeline.json.
   python freeze_map.py <build dir> <freezes.txt> ..."""
import json, re, sys
for bd, fz in zip(sys.argv[1::2], sys.argv[2::2]):
    t = json.load(open(bd + "/timeline.json"))
    txt = open(fz).read()
    spans = [(float(a), float(b)) for a, b in re.findall(r"freeze_start: ([\d.]+)\s+freeze_duration: ([\d.]+)", txt)]
    print("==", bd)
    vis = [x for x in t if x["kind"] in ("broll", "clip", "chart", "sting")]
    for s, d in spans:
        on = [x for x in vis if x["start"] <= s + 0.5]
        cur = on[-1] if on else {}
        nxt = [x for x in vis if x["start"] > s + 0.5][:1]
        lab = lambda x: "%s:%s@%.0f" % (x.get("kind"), x.get("id") or x.get("n") or x.get("name"), x.get("start", 0))
        print("  %.0f s for %.1f s | on screen %s (end %s) | next %s" % (s, d, lab(cur), cur.get("end"), [lab(x) for x in nxt]))
