#!/bin/zsh
# go_ep.sh <NN> <episode dir> <out folder>: wait for scene renders, sheets, install, build v1, open
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
N=$1; E=$2; OUT=$3; PY=~/GitHub/tbp-website/tbp-next/.venv-tools/bin/python
while true; do
  m=$($PY ~/then-now-tools/missing.py $N)
  r=$(ps -eo command | grep -E "render|still" | grep -v grep | grep -c "e$N/")
  [[ "$m" == *"missing 0 "* && $r -eq 0 ]] && break
  sleep 60
done
echo "SCENES_READY $(date +%T)"
cp ~/then-now-tools/ep$N-graphics.json /tmp/
zsh ~/then-now-tools/sheet.sh $N
$PY ~/then-now-tools/switch_ep.py $N $E
echo "SWITCHED $(date +%T)"
zsh ~/then-now-tools/build_ep.sh $E $OUT v1
open -a "QuickTime Player" ~/$OUT/episode-v1.mp4
