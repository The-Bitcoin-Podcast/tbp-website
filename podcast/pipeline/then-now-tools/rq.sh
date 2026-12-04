#!/bin/zsh
# rq.sh <NN> <id>...: render scenes one at a time to ep<NN>-new, via a temporary name
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
cd ~/tbp-then-now; N=$1; shift; D=podcast/build/broll/ep$N-new
for id in "$@"; do
  node podcast/pipeline/three/render.mjs e$N/$id /tmp/rq-$N-$id.mp4 8.5 30 "{}" > /tmp/rq-$N-$id.log 2>&1
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 /tmp/rq-$N-$id.mp4 2>/dev/null)
  if [[ "$d" == 8.5* ]]; then mv /tmp/rq-$N-$id.mp4 $D/$id.mp4; echo "OK $id"; else echo "FAIL $id $d"; tail -3 /tmp/rq-$N-$id.log; fi
done
echo RQ_DONE
