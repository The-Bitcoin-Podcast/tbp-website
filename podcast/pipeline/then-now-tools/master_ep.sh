#!/bin/zsh
# master_ep.sh <episode> <version>: studio master of /tmp/<ep>-<v>-narration.wav (kept in ~/then-now-tools/masters too)
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
E=$1; V=$2; cd ~/tbp-then-now; mkdir -p ~/then-now-tools/masters
s=$(date +%s)
bash tools/voice_master.sh /tmp/$E-$V-narration.wav /tmp/$E-$V-narration-master.wav C2 > /tmp/$E-$V-master.log 2>&1
cp /tmp/$E-$V-narration.wav /tmp/$E-$V-narration-master.wav ~/then-now-tools/masters/ 2>/dev/null
echo "MASTER_DONE $E in $(( $(date +%s) - s )) s $(ls -la /tmp/$E-$V-narration-master.wav | awk '{print $5}')"
