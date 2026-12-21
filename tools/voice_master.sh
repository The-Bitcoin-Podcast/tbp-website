#!/bin/sh
# Studio master for TTS narration: declip -> Resemble Enhance (44.1 kHz, CPU; its MPS path is broken) -> chain.
# Usage: voice_master.sh in.wav out.wav [C|C2|D]
#   C  : EQ (cuts and boosts) -> de-ess -> 3:1 compression        (first version you picked)
#   C2 : C reordered the textbook way: HPF -> de-ess -> cuts -> compression -> presence/air boosts after,
#        so the compressor and de-esser don't react to the boosts
#   D  : stronger enhancer denoise, 2:1 compression and a soft gate (shorter room tail)
# The enhanced file is cached next to the output (<out>.enh-<lambd>.wav), so trying another chain is quick.
set -e
export PATH=/usr/local/bin:$PATH
IN=$1; OUT=$2; MODE=${3:-C2}
LAMBD=0.1; [ "$MODE" = D ] && LAMBD=0.9
ENH="${OUT%.wav}.enh-$LAMBD.wav"
if [ ! -s "$ENH" ]; then
  W=$(mktemp -d)
  ffmpeg -v error -y -i "$IN" -af "volume=-4dB,adeclip=threshold=8" -c:a pcm_f32le "$W/declip.wav"
  arch -arm64 ~/venvs/enhance/bin/python /tmp/studio/enh.py "$W/declip.wav" "$ENH" cpu "$LAMBD" 2>&1 | grep done
  rm -rf "$W"
fi
HP="highpass=f=75:poles=2"; DS="deesser=i=0.35:m=0.5:f=0.5"; LIM="alimiter=limit=0.93:level=false"
CUT="equalizer=f=350:t=q:w=1.2:g=-2.5"; BOOST="equalizer=f=180:t=q:w=1.0:g=1.5,equalizer=f=3400:t=q:w=1.0:g=2,equalizer=f=10000:t=h:w=0.7:g=1.5"
case "$MODE" in
  C)  CH="$HP,equalizer=f=180:t=q:w=1.0:g=1.5,$CUT,equalizer=f=3400:t=q:w=1.0:g=2,equalizer=f=10000:t=h:w=0.7:g=1.5,$DS,acompressor=threshold=-26dB:ratio=3:attack=6:release=90:knee=4:makeup=3dB,$LIM" ;;
  C2) CH="$HP,$DS,$CUT,acompressor=threshold=-26dB:ratio=3:attack=6:release=90:knee=4:makeup=3dB,$BOOST,$LIM" ;;
  D)  CH="$HP,$DS,$CUT,acompressor=threshold=-24dB:ratio=2:attack=8:release=60:knee=4:makeup=2dB,agate=threshold=0.02:ratio=2.5:range=0.12:attack=2:release=70:knee=2,$BOOST,$LIM" ;;
esac
ffmpeg -v error -y -i "$ENH" -af "aresample=48000:resampler=soxr,$CH" -ac 1 -c:a pcm_s16le "$OUT"
echo "MASTER_DONE $MODE $OUT"
