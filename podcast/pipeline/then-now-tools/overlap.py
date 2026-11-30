"""Shared 5-word phrases between episode narrations (Ep 1 included), plus banned stock lines.
   python3 overlap.py <repo> <ep dir>..."""
import re, sys, itertools
from pathlib import Path

repo = Path(sys.argv[1])
BANNED = ["went back to the tapes", "keep them in your head", "they'll come back", "twist this episode turns on",
          "here's the twist", "three numbers", "signal vs", "hold on to them", "on the bitcoin podcast in"]


def narration(p):
    out = []
    for line in open(p, encoding="utf-8"):
        s = line.strip()
        if not s or s.startswith(("#", ">", "**[", "---", "`[")) or s.startswith("**Status") or s.startswith("**Target") \
                or s.startswith("**Archive") or s.startswith("**Markers") or s.startswith("- `"):
            continue
        out.append(re.sub(r"\*\*NARRATOR:\*\*|\*|`\[[^`]*`", " ", s))
    return " ".join(out)


def grams(t, n=5):
    w = re.sub(r"[^a-z0-9' ]", " ", t.lower().replace("’", "'")).split()
    return {" ".join(w[i:i + n]) for i in range(len(w) - n + 1)}


eps = ["01-the-dao-hack"] + sys.argv[2:]
txt = {e: narration(repo / "plans/episodes" / e / "script.md") for e in eps}
for e in eps[1:]:
    low = txt[e].lower().replace("’", "'")
    print(f"{e}: {len(txt[e].split())} words; banned hits: {[b for b in BANNED if b in low]}")
COMMON = {"the bitcoin podcast archive", "this is tbp's then to", "tbp's then to now from", "then to now from the",
          "to now from the bitcoin", "from the bitcoin podcast archive", "is tbp's then to now"}
for a, b in itertools.combinations(eps, 2):
    shared = sorted(grams(txt[a]) & grams(txt[b]) - COMMON)
    print(f"\n{a} x {b}: {len(shared)} shared 5-grams")
    for s in shared[:25]:
        print("   ", s)
