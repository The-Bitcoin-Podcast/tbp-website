"""Check each [CLIP] quote in an episode script against its transcript, and count AI mentions.
   python3 clipcheck.py <repo> <episode dir name>..."""
import json, re, sys
from pathlib import Path

import yaml

repo = Path(sys.argv[1])


def norm(s):
    s = s.lower().replace("’", "'")
    return re.sub(r"[^a-z0-9' ]", " ", s).split()


CLIP = re.compile(r"\*\*\[CLIP\s+(\S+)\s*\|\s*([^@|]+?)\s*@\s*([^|]+)\|([^|]+)\|[^\]]*\]\*\*\s*\n((?:>.*\n?)+)")
AI = re.compile(r"\b(AI|artificial intelligence|synthetic|text-to-speech|TTS|cloned|voice clone)\b")

for ep in sys.argv[2:]:
    d = repo / "plans/episodes" / ep
    y = yaml.safe_load(open(d / "episode.yaml", encoding="utf-8"))
    txt = open(d / "script.md", encoding="utf-8").read()
    notes = open(d / "fact-check-and-show-notes.md", encoding="utf-8").read()
    print(f"== {ep}  AI mentions: script {len(AI.findall(txt))}, notes {len(AI.findall(notes))}")
    for m in CLIP.finditer(txt):
        src = m.group(2).strip()
        slug = y["sources"].get(src)
        if not slug:
            print(f"  clip {m.group(1)} {src}: NO SOURCE MAPPING")
            continue
        show, name = slug.split("/", 1)
        T = json.load(open(repo / "tbp-next/data/transcripts" / show / f"{name}.json", encoding="utf-8"))
        segs = T["segments"] if isinstance(T, dict) else T
        full = " " + " ".join(norm(" ".join((s[1] if isinstance(s, list) else s["text"]) for s in segs))) + " "
        quote = re.sub(r"^>\s*", "", m.group(5), flags=re.M).replace("\n", " … ")
        parts = [p for p in re.split(r"…|\.\.\.|\[[^\]]*\]", quote) if len(norm(p)) >= 3]
        miss = [p.strip()[:50] for p in parts if " " + " ".join(norm(p)) + " " not in full]
        status = "OK" if not miss else f"MISSING {miss}"
        print(f"  clip {m.group(1)} {src} @ {m.group(3).strip()} | {m.group(4).strip()} | {len(parts)} parts: {status}")
