#!/bin/bash
# At most 3 test browsers at once for everybody on this machine: lukk.sh COMMAND ARGS... Waits for a free slot, gives up after 15 minutes.
D=$(dirname "$(readlink -f "$0")")/lukk; mkdir -p "$D"; END=$((SECONDS + 900))
while [ $SECONDS -lt $END ]; do for i in 1 2 3; do exec 9>"$D/$i"; if flock -n 9; then export NODE_PATH=${NODE_PATH:-$(npm root -g)}; timeout "${LUKK_MAX:-600}" "$@"; exit $?; fi; exec 9>&-; done; sleep 1; done
echo "no free browser slot in 15 minutes" >&2; exit 75
