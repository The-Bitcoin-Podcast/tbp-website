from pathlib import Path
ep = Path.home() / "tbp-then-now/plans/episodes/05-maker-to-sky"
y = ep / "episode.yaml"; t = y.read_text()
old = t[t.index("  usds-code:\n"):t.index("  # ---- film (public domain)")]
new = '''  usds-code:
    kind: code
    hold: 8   # "Here is the USDS code… anyone governance authorizes can do that."
    download: "https://raw.githubusercontent.com/sky-ecosystem/usds/master/src/Usds.sol"
    lines: [66, 82]
    notes: { 73: "① who may replace this code: anyone governance authorizes" }
    url: "github.com/sky-ecosystem/usds · Usds.sol"
    tag: "USDS token contract · 2024"
  usds-code-2:
    kind: code
    hold: 10   # "Further down, the transfer function…" through "…the original version."
    download: "https://raw.githubusercontent.com/sky-ecosystem/usds/master/src/Usds.sol"
    lines: [100, 116]
    notes: { 107: "② transfer", 108: "③ checks the address", 110: "④ checks the balance. No blocklist." }
    url: "github.com/sky-ecosystem/usds · Usds.sol"
    tag: "USDS token contract · 2024"

'''
y.write_text(t.replace(old, new))
s = ep / "script.md"; t = s.read_text()
a = "anyone governance authorizes can do that. Further down, the transfer function"
assert a in t
s.write_text(t.replace(a, "anyone governance authorizes can do that.\n**[BROLL: usds-code-2 — archival: Usds.sol, the transfer function]**\nFurther down, the transfer function"))
import yaml; yaml.safe_load(y.read_text()); print("ok")
