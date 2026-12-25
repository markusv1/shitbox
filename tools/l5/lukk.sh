#!/bin/sh
# At most 3 browsers at a time on the shared machine: tools/l5/lukk.sh node tools/l4/pilt.js --leht=eesti ...
mkdir -p /tmp/shitbox-lukk
while :; do
  for i in 1 2 3; do
    exec 9>/tmp/shitbox-lukk/$i
    if flock -n 9; then "$@"; exit $?; fi
  done
  sleep 3
done
