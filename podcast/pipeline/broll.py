#!/usr/bin/env python3
"""Build the episode's b-roll clips from the `broll:` section of episode.yaml.

Each cue becomes a short 1080p clip in <out>/<id>.mp4 that video.py cuts in under
the narration. Kinds:

    page    a screenshot of a real web page (an archived 2016 artefact, say), shown in a
            browser window with its address as the credit, slowly scrolling.
            `capture: <url>` screenshots the page (once; cached), or `src:` names an image.
    code    source code drawn as an editor page, scrolling to highlighted lines with notes.
            `download: <url>` fetches the file (once; cached), or `src:` names it.
    video   a film (public-domain or CC footage), framed, with its credit.
            `download: <url>` fetches it (once; cached), or `src:` names it.
    motion  an animated graphic: `design` names one of the designs below, drawn frame by
            frame with Pillow

Sources and clips are cached under podcast/build/broll/ (not committed). make.py builds
any missing clips; run this directly to rebuild some or all of them after a change:

    tbp-next/.venv-tools/bin/python podcast/pipeline/broll.py plans/episodes/01-the-dao-hack [ids...]
"""
from __future__ import annotations

import functools
import html
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
from video import BASE_CSS, CHROME, INK, LINE, MUTED, ORANGE, PAPER, H, W  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
CACHE = REPO / "podcast" / "build" / "broll"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
FPS = 30
CLIP_LEN = 16.0  # seconds rendered per clip; video.py uses as much as the cue needs

# The browser window every page, code and film sits in. The captions sit over its lower
# edge and the waveform below it, as on the cards.
WIN_X, WIN_Y, WIN_W = 200, 104, 1520
BAR_H = 64
VIEW_Y, VIEW_H = WIN_Y + BAR_H, 700


def ease(p: float) -> float:
    p = min(max(p, 0.0), 1.0)
    return p * p * (3 - 2 * p)


def chrome_png(html_text: str, png: Path, width: int = W, height: int = H) -> Path:
    src = png.with_suffix(".html")
    src.write_text(html_text, encoding="utf-8")
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                    f"--window-size={width},{height}", "--virtual-time-budget=4000", f"--screenshot={png}",
                    src.as_uri()], check=True, capture_output=True, timeout=120)
    return png


def ffmpeg(*args: str) -> None:
    subprocess.run(["ffmpeg", "-y", "-v", "error", *args], check=True)


def window_frame(spec: dict, png: Path) -> Path:
    """The backdrop: a dark stage with a browser window whose address bar carries the credit."""
    url, tag = html.escape(spec.get("url", "")), html.escape(spec.get("tag", ""))
    css = f"""
    body {{ background: radial-gradient(1400px 800px at 80% -10%, rgba(247,147,26,.16), transparent 60%),
                       radial-gradient(900px 600px at 0% 110%, rgba(247,147,26,.07), transparent 60%), {INK}; }}
    .win {{ position:absolute; left:{WIN_X}px; top:{WIN_Y}px; width:{WIN_W}px; height:{BAR_H + VIEW_H}px;
            border-radius:18px 18px 0 0; background:#000; box-shadow:0 40px 120px rgba(0,0,0,.65), 0 0 0 1px #2e2e2b; }}
    .bar {{ height:{BAR_H}px; border-radius:18px 18px 0 0; background:#1b1b19; display:flex; align-items:center; gap:22px; padding:0 26px; }}
    .dots {{ display:flex; gap:10px }} .dots i {{ width:14px; height:14px; border-radius:50%; background:#3a3a37; display:block }}
    .url {{ flex:1; height:40px; border-radius:10px; background:#0f0f0e; display:flex; align-items:center; padding:0 20px;
            font:500 22px 'JetBrains Mono', monospace; color:{PAPER}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }}
    .url b {{ color:{MUTED}; font-weight:500; margin-right:14px }}
    .tag {{ font:500 20px 'JetBrains Mono', monospace; letter-spacing:.12em; text-transform:uppercase; color:{INK};
            background:{ORANGE}; border-radius:999px; padding:9px 18px; white-space:nowrap }}
    .rule {{ display:none }}"""
    lock = "⌕" if spec["kind"] == "video" else "🔒"
    body = f"""<div class='win'><div class='bar'><div class='dots'><i></i><i></i><i></i></div>
      <div class='url'><b>{lock}</b>{url}</div>{f"<div class='tag'>{tag}</div>" if tag else ""}</div></div>"""
    from video import page
    return chrome_png(page(body, css), png)


def scroll_clip(frame: Path, shot: Path, out: Path, start_y: float, end_y: float, move: float = CLIP_LEN - 2.4) -> None:
    """Overlay a tall image in the window viewport, easing from start_y to end_y over `move` seconds."""
    hold = 0.9
    p = f"clip((t-{hold})/{move},0,1)"
    y = f"{start_y:.0f}+({end_y - start_y:.0f})*{p}*{p}*(3-2*{p})"
    ffmpeg("-loop", "1", "-framerate", str(FPS), "-t", str(CLIP_LEN), "-i", str(frame),
           "-loop", "1", "-framerate", str(FPS), "-t", str(CLIP_LEN), "-i", str(shot),
           "-filter_complex", f"[1:v]scale={WIN_W}:-2,crop={WIN_W}:{VIEW_H}:0:'{y}'[s];[0:v][s]overlay={WIN_X}:{VIEW_Y},format=yuv420p[v]",
           "-map", "[v]", "-r", str(FPS), "-t", str(CLIP_LEN), "-c:v", "libx264", "-preset", "medium", "-crf", "18", str(out))


def image_height(path: Path, width: int) -> int:
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                        "-of", "csv=p=0", str(path)], capture_output=True, text=True, check=True)
    w, h = map(int, r.stdout.strip().split(",")[:2])
    return round(h * width / w)


def fetch(url: str, dest: Path) -> Path:
    """Download once into the cache. Uses curl with a User-Agent that carries a contact URL: Wikimedia answers
    Python's urllib with HTTP 429 but serves this. Waits and retries if rate-limited anyway."""
    if dest.exists():
        return dest
    dest.parent.mkdir(parents=True, exist_ok=True)
    part = dest.with_suffix(dest.suffix + ".part")
    for attempt in range(4):
        r = subprocess.run(["curl", "-fsSL", "--retry", "2", "-A", "TBP-ThenNow-broll/1.0 (https://thebitcoinpodcast.com)",
                            "-o", str(part), url], capture_output=True, text=True)
        if r.returncode == 0 and part.exists() and part.stat().st_size > 0:
            part.replace(dest)
            return dest
        if attempt == 3:
            raise RuntimeError(f"download failed ({r.returncode}): {r.stderr.strip()[:200]}")
        time.sleep(30 * (attempt + 1))
    return dest


def source(bid: str, spec: dict) -> Path:
    """The cue's source file: `src` in the repo, else captured or downloaded into the cache."""
    if spec.get("src"):
        return REPO / spec["src"]
    if spec.get("capture"):
        png = CACHE / "pages" / f"{bid}.png"
        png.parent.mkdir(parents=True, exist_ok=True)
        for _ in range(3):  # archive.org is slow at times: retry
            if png.exists():
                break
            try:
                subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-agent={UA}",
                                "--force-device-scale-factor=1", "--window-size=1440,2200", "--virtual-time-budget=15000",
                                f"--screenshot={png}", spec["capture"]], capture_output=True, timeout=120)
            except subprocess.TimeoutExpired:
                pass
        if not png.exists():
            raise RuntimeError(f"couldn't capture {spec['capture']}")
        return png
    if spec.get("download"):
        name = Path(urllib.parse.unquote(urllib.parse.urlparse(spec["download"]).path)).name
        return fetch(spec["download"], CACHE / "media" / f"{bid}-{name}")
    raise SystemExit(f"b-roll {bid}: give src, capture or download")


def build_page(spec: dict, frame: Path, out: Path) -> None:
    shot = spec["_src"]
    h = image_height(shot, WIN_W)
    start = float(spec.get("start_y", 0))
    travel = float(spec.get("scroll", 360))
    end = min(start + travel, max(h - VIEW_H, 0))
    if spec.get("leap"):
        leap_clip(spec, frame, shot, out, min(start, end), end)
    else:
        scroll_clip(frame, shot, out, min(start, end), end)


LEAP_TIMES = (1.4, 3.3, 5.2)   # when each leaping word lifts off (the cue shows ~8 s of the scroll)
LEAP_LEN = 8.5


def page_words(shot: Path) -> list[dict]:
    """Word boxes on a captured page, cached beside the image: Apple Vision OCR on a Mac,
    the Windows OCR engine elsewhere (ocr_words.py, same output)."""
    import json
    cache = shot.with_suffix(".words.jsonl")
    if not cache.exists():
        if shutil.which("swift"):
            cmd = ["swift", str(THREE_DIR / "ocr_words.swift"), str(shot)]
        else:
            cmd = [sys.executable, str(Path(__file__).resolve().parent / "ocr_words.py"), str(shot)]
        r = subprocess.run(cmd, capture_output=True, text=True, check=True, encoding="utf-8")
        cache.write_text(r.stdout, encoding="utf-8")
    return [json.loads(l) for l in cache.read_text(encoding="utf-8").splitlines() if l.strip()]


def leap_clip(spec: dict, frame: Path, shot: Path, out: Path, start_y: float, end_y: float) -> None:
    """The slow scroll, with the cue's `leap:` words lifting off the page toward the viewer one after another.
    Each word is found by OCR where it is on screen at its moment; a word that isn't in view then is skipped."""
    import json
    hold, move = 0.9, CLIP_LEN - 2.4
    k = WIN_W / int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width",
                                    "-of", "csv=p=0", str(shot)], capture_output=True, text=True, check=True).stdout.strip())

    def offset(t: float) -> float:
        q = min(max((t - hold) / move, 0.0), 1.0)
        return start_y + (end_y - start_y) * q * q * (3 - 2 * q)

    norm = lambda w: re.sub(r"[^\w$%.-]", "", w).strip(".-").lower()
    boxes, words = [], page_words(shot)
    for want, t in zip(spec["leap"], LEAP_TIMES):
        y0, best = offset(t + 0.6), None
        for w in words:
            if norm(w["w"]) != norm(want):
                continue
            sy = w["y"] * k - y0
            if 60 < sy < VIEW_H - 80:
                d = abs(sy - 300)
                if best is None or d < best[0]:
                    best = (d, w)
        if best is None:
            print(f"    leap word {want!r} not in view at {t}s, skipped", flush=True)
            continue
        w = best[1]
        boxes.append({"x": w["x"] * k, "y": w["y"] * k, "w": w["width"] * k, "h": w["height"] * k, "t": t})
    rel = lambda p: "/" + Path(p).resolve().relative_to(REPO).as_posix()
    params = {"frame": rel(frame), "shot": rel(shot), "start": start_y, "end": end_y, "words": boxes,
              "move": move, "hold": hold}
    subprocess.run(["node", str(THREE_DIR / "render.mjs"), "page-leap", str(out), str(LEAP_LEN), str(FPS),
                    json.dumps(params)], check=True)


SOL_KEYWORDS = r"\b(function|returns|return|if|throw|uint|address|bool|internal|noEther|onlyTokenholders|true|false|Proposal)\b"


def build_code(spec: dict, frame: Path, work: Path, out: Path) -> None:
    lines = spec["_src"].read_text(encoding="utf-8").splitlines()
    first, last = spec["lines"]
    notes = {int(k): v for k, v in (spec.get("notes") or {}).items()}
    rows = []
    for n in range(first, last + 1):
        raw = lines[n - 1].replace("\t", "    ")
        code, comment = (raw.split("//", 1) + [None])[:2] if "//" in raw else (raw, None)
        code_h = re.sub(SOL_KEYWORDS, r"<span class='k'>\1</span>", html.escape(code))
        com_h = f"<span class='c'>//{html.escape(comment)}</span>" if comment is not None else ""
        note = f"<span class='note'>{html.escape(notes[n])}</span>" if n in notes else ""
        rows.append(f"<div class='ln{' hot' if n in notes else ''}'><span class='no'>{n}</span><span class='src'>{code_h}{com_h}</span>{note}</div>")
    lh = 42
    height = (last - first + 1) * lh + 2 * VIEW_H
    css = f"""* {{ box-sizing:border-box; margin:0 }}
      body {{ width:{WIN_W}px; background:#0b0b0a; color:#d8d4c8; font:500 25px/{lh}px 'JetBrains Mono', monospace; padding:{VIEW_H}px 0 }}
      .ln {{ position:relative; display:flex; height:{lh}px; white-space:pre }}
      .no {{ width:110px; flex:none; text-align:right; padding-right:30px; color:#55534c }}
      .k {{ color:{ORANGE} }} .c {{ color:#6f6c63; font-style:italic }}
      .hot {{ background:rgba(247,147,26,.16); box-shadow:inset 6px 0 0 {ORANGE} }} .hot .src {{ color:#fff }}
      .note {{ position:absolute; right:28px; top:5px; height:32px; line-height:32px; padding:0 16px; border-radius:8px;
               background:{ORANGE}; color:{INK}; font:700 21px 'Inter Tight', 'Inter', sans-serif; white-space:nowrap }}"""
    doc = (f"<!doctype html><html><head><meta charset='utf-8'><style>@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@700&family=JetBrains+Mono:wght@500&display=block');{css}</style></head>"
           f"<body>{''.join(rows)}</body></html>")
    shot = chrome_png(doc, work / "code.png", WIN_W, height)
    hot = sorted(notes) or [first]
    # End with the last highlighted line in the lower part of the window (earlier ones pass by on the way).
    centre = VIEW_H + (hot[-1] - 5 - first + 0.5) * lh
    end = centre - VIEW_H / 2
    scroll_clip(frame, shot, out, max(end - float(spec.get("scroll", 900)), 0), end, float(spec.get("move", 7.0)))


def build_video(spec: dict, frame: Path, out: Path) -> None:
    src = spec["_src"]
    speed = float(spec.get("speed", 1))
    need = CLIP_LEN * speed + 1
    ffmpeg("-loop", "1", "-framerate", str(FPS), "-t", str(CLIP_LEN), "-i", str(frame),
           "-ss", str(spec.get("start", 0)), "-t", f"{need:.2f}", "-i", str(src),
           "-filter_complex",
           f"[1:v]setpts=(PTS-STARTPTS)/{speed},fps={FPS},scale={WIN_W}:{VIEW_H}:force_original_aspect_ratio=decrease:flags=lanczos,"
           f"pad={WIN_W}:{VIEW_H}:(ow-iw)/2:(oh-ih)/2:black,setsar=1[f];[0:v][f]overlay={WIN_X}:{VIEW_Y}:shortest=1,format=yuv420p[v]",
           "-map", "[v]", "-an", "-r", str(FPS), "-t", str(CLIP_LEN), "-c:v", "libx264", "-preset", "medium", "-crf", "18", str(out))


# ─── Motion designs (Pillow) ─────────────────────────────────────────────────

FONTS = CACHE / "fonts"
FONT_URLS = {  # Google Fonts (SIL Open Font License), fetched once
    "InterTight": "https://github.com/google/fonts/raw/main/ofl/intertight/InterTight%5Bwght%5D.ttf",
    "Inter": "https://github.com/google/fonts/raw/main/ofl/inter/Inter%5Bopsz,wght%5D.ttf",
    "JetBrainsMono": "https://github.com/google/fonts/raw/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf",
}


def _rgb(hexs: str) -> tuple[int, int, int]:
    return tuple(int(hexs[i:i + 2], 16) for i in (1, 3, 5))


@functools.lru_cache(maxsize=None)
def font(name: str, size: int, weight: int):
    """A variable font from podcast/assets/fonts at a given weight."""
    from PIL import ImageFont
    f = ImageFont.truetype(str(fetch(FONT_URLS[name], FONTS / f"{name}.ttf")), size)
    try:
        axes = f.get_variation_axes()
    except OSError:  # not a variable font
        return f
    f.set_variation_by_axes([weight if "eight" in str(a["name"]) else a["default"] for a in axes])
    return f


def backdrop():
    """The cards' stage (dark with a warm glow), drawn once per clip."""
    import numpy as np
    from PIL import Image
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    glow = np.exp(-(((xx - W * 0.8) / 1100) ** 2 + ((yy + H * 0.1) / 650) ** 2)) * 0.16
    glow += np.exp(-(((xx) / 800) ** 2 + ((yy - H * 1.1) / 520) ** 2)) * 0.07
    ink, org = np.array(_rgb(INK), np.float32), np.array(_rgb(ORANGE), np.float32)
    img = ink + glow[..., None] * (org - ink)
    return Image.fromarray(img.clip(0, 255).astype("uint8"), "RGB")


def kicker(d, text: str, y: int = 150, alpha: float = 1.0):
    d.text((120, y), text.upper(), font=font("JetBrainsMono", 26, 500), fill=_mix(ORANGE, alpha))


def _mix(hexs: str, a: float, base: str = INK) -> tuple[int, int, int]:
    c, b = _rgb(hexs), _rgb(base)
    a = min(max(a, 0.0), 1.0)
    return tuple(round(b[i] + (c[i] - b[i]) * a) for i in range(3))


def design_crowd(t: float, base, spec: dict):
    """Three numbers counting up, then the sale window filling in."""
    from PIL import ImageDraw
    img = base.copy()
    d = ImageDraw.Draw(img)
    kicker(d, spec.get("kicker", ""), alpha=ease(t / 0.6))
    big, lab = font("InterTight", 116, 800), font("Inter", 32, 600)
    col_w = (W - 240) // len(spec["stats"])
    for i, s in enumerate(spec["stats"]):
        t0 = 0.5 + i * 1.1
        a = ease((t - t0) / 0.5)
        p = 1 - (1 - min(max((t - t0) / 2.2, 0), 1)) ** 3
        val = s["to"] * p
        txt = s["fmt"].format(val)
        x, y = 120 + i * col_w, 290 + round((1 - a) * 30)
        d.rectangle((x, y - 26, x + col_w - 60, y - 20), fill=_mix(ORANGE, a))
        d.text((x, y), txt, font=big, fill=_mix(PAPER, a))
        d.text((x, y + 142), s["label"], font=lab, fill=_mix(PAPER, a))
        if s.get("note"):
            d.text((x, y + 188), s["note"], font=font("Inter", 26, 500), fill=_mix(MUTED, a))
    # the sale window, filling left to right
    bx0, bx1, by = 120, W - 120, 690
    a = ease((t - 4.0) / 0.6)
    p = ease((t - 4.2) / 4.0)
    d.rounded_rectangle((bx0, by, bx1, by + 18), radius=9, fill=_mix(LINE, a))
    if p > 0:
        d.rounded_rectangle((bx0, by, bx0 + max(18, (bx1 - bx0) * p), by + 18), radius=9, fill=_mix(ORANGE, a))
    mono = font("JetBrainsMono", 24, 500)
    d.text((bx0, by + 36), spec.get("from", ""), font=mono, fill=_mix(MUTED, a))
    end_txt = spec.get("to", "")
    d.text((bx1 - d.textlength(end_txt, font=mono), by + 36), end_txt, font=mono, fill=_mix(MUTED, a))
    a2 = ease((t - 8.4) / 0.7)
    if a2 > 0:
        d.text((bx0, by - 70), spec.get("caption", ""), font=font("InterTight", 40, 700), fill=_mix(ORANGE, a2))
    return img


def design_rescue(t: float, base, spec: dict):
    """A counter of ether moved to safety, and the share of the DAO it was."""
    from PIL import ImageDraw
    img = base.copy()
    d = ImageDraw.Draw(img)
    kicker(d, spec.get("kicker", ""), alpha=ease(t / 0.6))
    a = ease((t - 0.4) / 0.6)
    p = 1 - (1 - min(max((t - 0.8) / 5.0, 0), 1)) ** 3
    d.text((120, 220), spec["fmt"].format(spec["to"] * p), font=font("InterTight", 190, 800), fill=_mix(PAPER, a))
    d.text((124, 440), spec.get("label", ""), font=font("Inter", 36, 600), fill=_mix(MUTED, a))
    # the DAO's ether as one bar; the rescued share fills it
    bx0, bx1, by, bh = 120, W - 120, 560, 64
    share = spec.get("share", 0.7)
    d.rounded_rectangle((bx0, by, bx1, by + bh), radius=14, fill=_mix(LINE, a))
    fill = (bx1 - bx0) * share * p
    if fill > 28:
        d.rounded_rectangle((bx0, by, bx0 + fill, by + bh), radius=14, fill=_mix(ORANGE, a))
    a2 = ease((t - 5.6) / 0.6)
    if a2 > 0:
        f = font("InterTight", 34, 700)
        d.text((bx0 + 28, by + 12), spec.get("share_label", ""), font=f, fill=_mix(INK, a2, ORANGE))
        rest = spec.get("rest_label", "")
        d.text((bx1 - 28 - d.textlength(rest, font=f), by + 12), rest, font=f, fill=_mix(MUTED, a2, LINE))
    return img


DESIGNS = {"crowd": design_crowd, "rescue": design_rescue}


def build_motion(spec: dict, out: Path) -> None:
    base = backdrop()
    make = DESIGNS[spec["design"]]
    n = round(CLIP_LEN * FPS)
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
                          "-pix_fmt", "yuv420p", str(out)], stdin=subprocess.PIPE)
    for i in range(n):
        p.stdin.write(make(i / FPS, base, spec).tobytes())
    p.stdin.close()
    if p.wait():
        raise RuntimeError(f"ffmpeg failed on {out}")


THREE_DIR = Path(__file__).resolve().parent / "three"


def build_three(spec: dict, out: Path) -> None:
    """A 3D scene from three/scenes/<scene>.html, rendered frame by frame in headless Chrome.
    Needs Node and a one-time `npm install` in podcast/pipeline/three."""
    import json
    if not (THREE_DIR / "node_modules").exists():
        subprocess.run([shutil.which("npm") or "npm", "install", "--silent"], cwd=THREE_DIR, check=True)
    for name, url in FONT_URLS.items():  # stage.css loads these from the cache; a 404 stalls the scene
        fetch(url, FONTS / f"{name}.ttf")
    params = {k: v for k, v in spec.items() if k not in ("kind", "scene", "url", "tag", "hold")}
    # a scene with `hold:` renders just that long (plus a margin); others get the standard clip length
    seconds = float(spec["hold"]) + 0.5 if "hold" in spec else CLIP_LEN
    subprocess.run(["node", str(THREE_DIR / "render.mjs"), spec["scene"], str(out), str(seconds), str(FPS),
                    json.dumps(params)], check=True)


def build(episode: Path, only: list[str] | None = None, skip_existing: bool = False) -> Path:
    cfg = yaml.safe_load((episode / "episode.yaml").read_text(encoding="utf-8"))
    out_dir = REPO / cfg.get("broll_dir", "podcast/build/broll/clips")
    work = out_dir / "work"
    work.mkdir(parents=True, exist_ok=True)
    for bid, spec in (cfg.get("broll") or {}).items():
        if only and bid not in only:
            continue
        out = out_dir / f"{bid}.mp4"
        if skip_existing and out.exists():
            continue
        kind = spec["kind"]
        print(f"  b-roll {bid} ({kind})", flush=True)
        if kind == "motion":
            build_motion(spec, out)
            continue
        if kind == "three":
            build_three(spec, out)
            continue
        try:
            spec = {**spec, "_src": source(bid, spec)}
        except Exception as exc:  # one unreachable source shouldn't stop the episode
            print(f"  b-roll {bid}: SKIPPED, {exc}", flush=True)
            continue
        frame = window_frame(spec, work / f"{bid}-frame.png")
        if kind == "page":
            build_page(spec, frame, out)
        elif kind == "code":
            build_code(spec, frame, work, out)
        elif kind == "video":
            build_video(spec, frame, out)
        else:
            raise SystemExit(f"unknown b-roll kind {kind!r} for {bid}")
    return out_dir


if __name__ == "__main__":
    build(Path(sys.argv[1]).resolve(), sys.argv[2:] or None)
