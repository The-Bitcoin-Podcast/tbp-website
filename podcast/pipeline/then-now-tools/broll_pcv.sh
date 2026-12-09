#!/bin/zsh
# Build only the page / code / film b-roll for the given episode folders (the graphics come from the designers).
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
P=~/GitHub/tbp-website/tbp-next/.venv-tools/bin/python
cd ~/tbp-then-now
for E in "$@"; do
  ids=($($P /tmp/pcv.py plans/episodes/$E/episode.yaml))
  echo "== $E: ${#ids} clips"
  $P podcast/pipeline/broll.py plans/episodes/$E $ids 2>&1 | grep -v "404" | tail -40
  $P /tmp/blank_pages.py ~/tbp-then-now $E ep${E%%-*} | grep -v "^  ok"
  echo "BROLL_DONE $E"
done
echo ALL_BROLL_DONE
