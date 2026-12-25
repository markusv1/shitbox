#!/bin/bash
# At most 3 test browsers at once for everybody on this machine: lukk.sh COMMAND ARGS... Waits for a free slot, gives up after 25 minutes. Slot 3 is only for the core and the integrator (LUKK_EES=1).
D=$(dirname "$(readlink -f "$0")")/lukk; mkdir -p "$D"; END=$((SECONDS + 1500)); S="1 2"; [ -n "$LUKK_EES" ] && S="3 1 2"
while [ $SECONDS -lt $END ]; do for i in $S; do exec 9>"$D/$i"; if flock -n 9; then export NODE_PATH=${NODE_PATH:-$(npm root -g)}; timeout "${LUKK_MAX:-600}" "$@"; exit $?; fi; exec 9>&-; done; sleep 1; done
echo "no free browser slot in 25 minutes" >&2; exit 75
