from pathlib import Path
d = Path.home() / "tbp-then-now/plans/episodes/07-privacy-coins"
s = (d / "script.md").read_text()
old = "Poelstra became its best-known explainer, and in 2017 he made two forecasts on our network."
assert s.count(old) == 1
s = s.replace(old, "**[BROLL: mw-txt-2 — archival: the same text file, further down]**\n" + old)
(d / "script.md").write_text(s)
y = (d / "episode.yaml").read_text()
key = "  taproot-2021:\n"
assert y.count(key) == 1
add = '''  mw-txt-2:
    kind: page
    capture: "https://scalingbitcoin.org/papers/mimblewimble.txt"
    url: "scalingbitcoin.org/papers/mimblewimble.txt"
    tag: "“Tom Elvis Jedusor” · July 19, 2016"
    start_y: 260
    scroll: 640
    hold: 13
'''
y = y.replace(key, add + key).replace("  mw-txt:\n    kind: code\n    hold: 16\n", "  mw-txt:\n    kind: code\n    hold: 14\n")
(d / "episode.yaml").write_text(y)
print("ok")
