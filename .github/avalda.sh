#!/bin/bash
# Puts everything merged into main since the last time into the real game at once: one new commit on the branch live,
# which is the only one Vercel publishes. Nothing new: nothing happens. Between 01.00 and 06.00 (GMT+2) it rests.
# When Vercel refused the last one because of its daily limit, the same is sent again.
set -euo pipefail
h=${TUND:-$(date -u +%-H)} # 23, 0, 1, 2, 3 UTC are 01.00-05.59 in GMT+2
if [ "$h" -ge 23 ] || [ "$h" -lt 4 ]; then echo "Öö, ei tee midagi"; exit 0; fi
git fetch -q origin main live
if [ "$(git rev-parse origin/main^{tree})" = "$(git rev-parse origin/live^{tree})" ]; then
  state=$(gh api "repos/$REPO/commits/$(git rev-parse origin/live)/status" --jq '[.statuses[] | select(.context == "Vercel")][0] | "\(.state) \(.description)"')
  case "$state" in failure*limited*|error*limited*) echo "Verceli limiit oli täis, proovin uuesti";; *) echo "Midagi uut pole"; exit 0;; esac
fi
export GIT_AUTHOR_NAME="$(git log -1 --format=%an origin/main)" GIT_AUTHOR_EMAIL="$(git log -1 --format=%ae origin/main)"
export GIT_COMMITTER_NAME="github-actions[bot]" GIT_COMMITTER_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
uus=$(git log -1 --format=%s origin/main | git commit-tree 'origin/main^{tree}' -p origin/live -p origin/main)
git push -q origin "$uus:refs/heads/live"
echo "Päris mängu läks: $(git log -1 --format=%s origin/main)"
