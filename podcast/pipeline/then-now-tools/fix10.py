from pathlib import Path
ep = Path.home() / "tbp-then-now/plans/episodes/10-btcpay"
y = ep / "episode.yaml"; t = y.read_text()
a = t.index("  changelog-105:\n"); b = t.index("  pull-payments:\n")
dl = 'https://raw.githubusercontent.com/btcpayserver/btcpayserver/2868deedd9d911b715fec7306ea9cada36d86bff/Changelog.md'
new = f'''  changelog-105:
    kind: code
    hold: 9   # "Version 1.0.5.0…" through "Add Refund feature."
    download: "{dl}"
    lines: [3427, 3434]
    notes: {{ 3427: "① June 26, 2020", 3431: "② Add Pull Payments feature", 3432: "③ Add Refund feature" }}
    url: "github.com/btcpayserver/btcpayserver · Changelog.md · 1.0.5.0"
    tag: "June 26, 2020"
  issue-refunds-back:   # the 2019 known issue, shown again as it is closed
    kind: three
    scene: e10/issue-refunds
    hold: 8
  changelog-105b:
    kind: code
    hold: 9   # "The shop picks how much to send back…" through "…make the choice for them."
    download: "{dl}"
    lines: [3424, 3436]
    notes: {{ 3432: "① the 2019 known issue, closed", 3431: "② the server can pay out" }}
    url: "github.com/btcpayserver/btcpayserver · Changelog.md · 1.0.5.0"
    tag: "Known issue 1 · closed June 26, 2020"
'''
y.write_text(t[:a] + new + t[b:])
s = ep / "script.md"; t = s.read_text()
x = '"Add Refund feature." Eight months after he called refunds not very good, the merchant gets a button. The shop picks'
assert x in t
s.write_text(t.replace(x, '"Add Refund feature."\n**[BROLL: issue-refunds-back — graphic: known issue 1, shown again]**\nEight months after he called refunds not very good, the merchant gets a button.\n**[BROLL: changelog-105b — archival: Changelog.md, version 1.0.5.0]**\nThe shop picks'))
import yaml; yaml.safe_load(y.read_text()); print("ok")
