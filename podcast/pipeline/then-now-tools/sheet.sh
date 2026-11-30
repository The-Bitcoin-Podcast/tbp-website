#!/bin/zsh
# Contact sheets of an episode's new graphics, in script order: sheet.sh <NN>  (reads /tmp/epNN-graphics.json)
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
N=$1; D=~/tbp-then-now/podcast/build/broll/ep$N-new; T=/tmp/sheet-$N; rm -rf $T; mkdir -p $T
ids=($(/usr/bin/python3 -c "import json;print(' '.join(x['id'] for x in json.load(open('/tmp/ep$N-graphics.json'))))"))
i=0; miss=()
for id in $ids; do
  i=$((i+1))
  if [[ -f $D/$id.mp4 ]]; then
    ffmpeg -v error -y -ss 6.5 -i $D/$id.mp4 -frames:v 1 -vf "scale=640:360,drawtext=text='$id':x=8:y=8:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6" $T/$(printf %03d $i).jpg
    dur=$(ffmpeg -i $D/$id.mp4 2>&1 | grep -o "Duration: [0-9:.]*"); [[ $dur == *"00:00:08.5"* ]] || echo "DURATION $id $dur"
  else miss+=($id); fi
done
echo "missing: $miss"
# sheets of 12 (3 x 4)
ffmpeg -v error -y -pattern_type glob -i "$T/*.jpg" -vf "tile=3x4:padding=4" -q:v 4 $T/sheet-%d.jpg
ls $T | grep sheet
