"""Make a light review copy of a built episode for the Then / Now review room.

The review room (a private Claude page) plays each episode from short 720p
parts, because a page asset is capped at about 20 to 30 MB and a full render
is around 280 MB. This script cuts those parts and writes review.json with
everything the page shows next to the video: part start times, chapters,
archive clips and the CHECK / MISSING lines from report.txt.

    python podcast/pipeline/review_copy.py podcast/build/01-the-dao-hack

Output goes to <build dir>/review/. Hand that folder to Claude, which uploads
the parts to the review room and adds the episode to the queue.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
from pathlib import Path

PART_SECONDS = 150  # about 22 MB a part at the bitrate below


def probe(path: Path, stream: str = "v:0") -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", stream, "-show_entries",
         "stream=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True).stdout.strip()
    return float(out)


def cut_parts(video: Path, out: Path) -> list[dict]:
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("part*.mp4"):
        old.unlink()
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(video), "-vf", "scale=-2:720",
         "-c:v", "libx264", "-preset", "veryfast", "-b:v", "1100k", "-maxrate", "1400k",
         "-bufsize", "2800k", "-force_key_frames", "expr:gte(t,n_forced*2)",
         "-c:a", "aac", "-b:a", "96k", "-ac", "1", "-f", "segment",
         "-segment_time", str(PART_SECONDS), "-reset_timestamps", "1",
         "-segment_format_options", "movflags=+faststart", str(out / "part%02d.mp4")],
        check=True)
    parts, start = [], 0.0
    for f in sorted(out.glob("part*.mp4")):
        d = round(probe(f), 2)
        parts.append({"file": f.name, "s": round(start, 2), "d": d, "bytes": f.stat().st_size})
        start += d
    return parts


def markers(build: Path) -> tuple[list[dict], list[dict]]:
    tl = build / "timeline.json"
    if not tl.exists():
        return [], []
    items = json.loads(tl.read_text(encoding="utf-8"))
    chapters = [{"t": round(x["start"], 1), "label": x.get("title", "")} for x in items if x["kind"] == "section"]
    clips = []
    for x in items:
        if x["kind"] != "clip":
            continue
        quote = (x.get("quotes") or [""])[0]
        speaker = x.get("speaker") or "Host"
        clips.append({"t": round(x["start"], 1),
                      "label": f"{'Host' if speaker == 'host' else speaker}: {quote[:80]}"})
    return chapters, clips


def flags(build: Path) -> list[dict]:
    rep = build / "report.txt"
    if not rep.exists():
        return []
    found = []
    for line in rep.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\s*(MISSING|NUMBER|CHECK|RETAKE|ERROR)\s+(.*)", line)
        if m:
            found.append({"k": m.group(1), "text": m.group(2).strip()})
    order = {"ERROR": 0, "MISSING": 1, "NUMBER": 2, "CHECK": 3, "RETAKE": 4}
    return sorted(found, key=lambda f: order[f["k"]])


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("build", type=Path, help="the episode's build folder, with episode.mp4 in it")
    args = ap.parse_args()
    build: Path = args.build
    video = build / "episode.mp4"
    if not video.exists():
        raise SystemExit(f"No episode.mp4 in {build}. Build the episode first.")
    out = build / "review"
    parts = cut_parts(video, out)
    chapters, clips = markers(build)
    first = (build / "report.txt").read_text(encoding="utf-8").splitlines()[0] if (build / "report.txt").exists() else ""
    m = re.match(r"Then / Now #(\d+): (.*)", first)
    info = {
        "number": int(m.group(1)) if m else None,
        "title": m.group(2).strip() if m else build.name,
        "duration": round(sum(p["d"] for p in parts), 2),
        "parts": parts, "chapters": chapters, "clips": clips, "flags": flags(build),
    }
    (out / "review.json").write_text(json.dumps(info, indent=2), encoding="utf-8")
    mb = sum(p["bytes"] for p in parts) / 1e6
    print(f"{len(parts)} parts, {mb:.0f} MB, written to {out}")


if __name__ == "__main__":
    main()
