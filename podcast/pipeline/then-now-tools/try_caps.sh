#!/bin/zsh
# Try candidate URLs for the three bad Ep 2 page captures; report size and flatness of each shot.
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
mkdir -p /tmp/caps && cd /tmp/caps
i=0
while read -r name url; do
  [[ -z $name ]] && continue
  i=$((i+1)); out="$name-$i.png"
  perl -e "alarm 90; exec @ARGV" "$CHROME" --headless=new --disable-gpu --hide-scrollbars --user-agent="$UA" --force-device-scale-factor=1 \
    --window-size=1440,2200 --virtual-time-budget=15000 --screenshot="/tmp/caps/$out" "$url" >/dev/null 2>&1
  if [[ -f $out ]]; then
    rng=$(ffmpeg -v error -i $out -vf "crop=iw*0.6:ih*0.3:iw*0.2:ih*0.1,scale=160:90,format=gray" -f rawvideo - | ~/GitHub/tbp-website/tbp-next/.venv-tools/bin/python -c "import sys; b=sys.stdin.buffer.read(); print(max(b)-min(b) if b else -1)")
    echo "$out $(stat -f%z $out) bytes range=$rng  $url"
  else
    echo "$out FAILED  $url"
  fi
done <<'EOF'
mempoolln https://mempool.space/lightning
mempoolln https://mempool.emzy.de/lightning
square https://web.archive.org/web/2025if_/https://block.xyz/inside/block-to-roll-out-bitcoin-payments-on-square
square https://block.xyz/inside/block-to-roll-out-bitcoin-payments-on-square
EOF
echo CAPS_DONE
