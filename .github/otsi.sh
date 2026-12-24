#!/bin/bash
# Finds one open pull request that may go in without the owner: from a listed friend's own fork, not a draft,
# not touching .github, and not yet tried at this commit. Prints pr= and sha=, or nothing.
# Needs REPO and the friends list from main in LIST.
set -euo pipefail
prs=$(gh api --paginate "repos/$REPO/pulls?state=open&base=main&sort=created&direction=asc&per_page=100" \
  --jq '.[] | select(.draft | not) | select(.head.repo != null and .head.repo.full_name != .base.repo.full_name) | [.number, .user.login, .head.repo.owner.login, .head.sha] | @tsv')
while IFS=$'\t' read -r pr author owner sha; do
  [ -n "$pr" ] || continue
  if [ "${author,,}" != "${owner,,}" ]; then echo "#$pr: koopia pole autori oma" >&2; continue; fi
  if ! grep -v '^#' "$LIST" | tr -d '\r \t' | grep -qixF -- "$author"; then echo "#$pr: $author pole nimekirjas" >&2; continue; fi
  files=$(gh api --paginate "repos/$REPO/pulls/$pr/files?per_page=100" --jq '.[] | .filename, (.previous_filename // empty)')
  if [ -z "$files" ] || grep -q '^\.github/' <<<"$files"; then echo "#$pr: ootab omanikku" >&2; continue; fi
  tried=$(gh api "repos/$REPO/commits/$sha/statuses?per_page=100" --jq '[.[] | select(.context == "sobrad")] | length')
  if [ "$tried" != 0 ]; then echo "#$pr: juba proovitud" >&2; continue; fi
  echo "pr=$pr"; echo "sha=$sha"; exit 0
done <<<"$prs"
