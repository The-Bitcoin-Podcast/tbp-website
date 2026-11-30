#!/bin/zsh
# Master one episode's narration and build it.  Usage: build_ep.sh <episode dir name> <out folder name> <version>
set -e
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
E=$1; OUT=~/$2; V=$3
cd ~/tbp-then-now
EP=plans/episodes/$E; B=podcast/build/$E
mkdir -p $OUT
start=$(date +%s)
[ -s /tmp/$E-$V-narration-master.wav ] || bash tools/voice_master.sh /tmp/$E-$V-narration.wav /tmp/$E-$V-narration-master.wav C2 > /tmp/$E-$V-master.log 2>&1
echo "MASTER_DONE $E in $(( $(date +%s) - start )) s"
~/GitHub/tbp-website/tbp-next/.venv-tools/bin/python podcast/pipeline/make.py $EP --narration /tmp/$E-$V-narration-master.wav
echo "BUILD_DONE $E in $(( $(date +%s) - start )) s"
# true-peak limiter, as on Ep 1
ffmpeg -hide_banner -loglevel error -y -i $B/episode.mp4 -map 0 -c copy -c:a aac -b:a 320k \
  -af "aresample=192000,alimiter=limit=0.79:attack=1:release=50:level=disabled,aresample=48000" $OUT/episode-$V.mp4
cp $B/episode.mp3 $OUT/episode-$V.mp3
for f in captions.srt chapters.txt report.txt; do cp $B/$f $OUT/episode-$V-${f%.*}.${f##*.}; done
ffmpeg -hide_banner -nostats -i $OUT/episode-$V.mp4 -an -vf "crop=1920:740:0:0,scale=480:-2,freezedetect=n=-55dB:d=8" -f null - 2>&1 \
  | grep -o "freeze_start: [0-9.]*\|freeze_duration: [0-9.]*" | paste - - > $OUT/episode-$V-freezes.txt || true
echo "freezes >= 8 s: $(wc -l < $OUT/episode-$V-freezes.txt)"
ffmpeg -hide_banner -i $OUT/episode-$V.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A12 Summary | grep -E "I:|Peak:" || true
ls -la $OUT
echo "EPISODE_DONE $E $(date +%T)"
