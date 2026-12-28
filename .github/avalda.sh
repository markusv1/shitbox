#!/bin/bash
# Puts everything merged into main since the last time into the real game at once: one new commit on the branch live,
# which is the only one Vercel publishes. Nothing new: nothing happens. Between 01.00 and 06.00 (GMT+2) it rests.
# Every new upload gets the next version number. When Vercel refused the last one because of its daily limit, the same is sent again.
set -euo pipefail
h=${TUND:-$(date -u +%-H)} # 23, 0, 1, 2, 3 UTC are 01.00-05.59 in GMT+2
if [ "$h" -ge 23 ] || [ "$h" -lt 4 ]; then echo "Öö, ei tee midagi"; exit 0; fi
git fetch -q origin main live
# live differs from main in one line, the number of the version, so main is compared with the main that went up last (the second parent)
nr() { git show "$1:salv.js" | sed -nE "s/^const VERSIOON = ([0-9]+);.*/\\1/p"; }
n=$(nr origin/live); [[ "$n" =~ ^[0-9]+$ ]] || { echo "Päris mängu versiooninumbrit ei leia"; exit 1; }
if [ "$(git rev-parse 'origin/main^{tree}')" = "$(git rev-parse 'origin/live^2^{tree}')" ]; then
  state=$(gh api "repos/$REPO/commits/$(git rev-parse origin/live)/status" --jq '[.statuses[] | select(.context == "Vercel")][0] | "\(.state) \(.description)"')
  case "$state" in failure*limited*|error*limited*) echo "Verceli limiit oli täis, proovin uuesti";; *) echo "Midagi uut pole"; exit 0;; esac # the same game again: the same number
else
  n=$((n + 1))
fi
# the number goes into salv.js, whatever stands there in main
fail=$(mktemp); git show origin/main:salv.js | sed -E "s/^const VERSIOON = [^;]*;/const VERSIOON = $n;/" > "$fail"
[ "$(grep -c "^const VERSIOON = $n;" "$fail")" = 1 ] || { echo "salv.js: VERSIOON puudub"; exit 1; }
export GIT_INDEX_FILE=$(mktemp -u); git read-tree origin/main; git update-index --cacheinfo "100644,$(git hash-object -w "$fail"),salv.js"; puu=$(git write-tree); rm -f "$GIT_INDEX_FILE" "$fail"; unset GIT_INDEX_FILE
nimi=$(git log -1 --format=%s origin/main | sed -E 's/^Versioon [0-9]+: *//')
export GIT_AUTHOR_NAME="$(git log -1 --format=%an origin/main)" GIT_AUTHOR_EMAIL="$(git log -1 --format=%ae origin/main)"
export GIT_COMMITTER_NAME="github-actions[bot]" GIT_COMMITTER_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
uus=$(echo "Versioon $n: $nimi" | git commit-tree "$puu" -p origin/live -p origin/main)
git push -q origin "$uus:refs/heads/live"
echo "Päris mängu läks: versioon $n, $nimi"
