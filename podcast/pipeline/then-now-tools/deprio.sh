#!/bin/zsh
# Keep scene renders in the background band (efficiency cores) so mastering and builds get the performance cores.
# Stops when /tmp/deprio.stop exists.
while [ ! -f /tmp/deprio.stop ]; do
  for p in $(pgrep -f "Aperitif|render.mjs|still.mjs"); do taskpolicy -b -p $p >/dev/null 2>&1; done
  sleep 10
done
