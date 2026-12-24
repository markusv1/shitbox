#!/bin/bash
# May this pull request from a fork go in without the owner? Prints ok=true or ok=false.
# Needs REPO, PR, AUTHOR, HEAD_OWNER and the friends list from main in LIST.
set -euo pipefail
no() { echo "ok=false"; echo "$1" >&2; exit 0; }
[ "${AUTHOR,,}" = "${HEAD_OWNER,,}" ] || no "koopia pole autori oma"
grep -v '^#' "$LIST" | tr -d '\r \t' | grep -qixF -- "$AUTHOR" || no "$AUTHOR pole sõprade nimekirjas"
files=$(gh api --paginate "repos/$REPO/pulls/$PR/files" --jq '.[] | .filename, (.previous_filename // empty)')
[ -n "$files" ] || no "muudatusi pole"
if grep -q '^\.github/' <<<"$files"; then no "muudab roboti faile, omanik vaatab üle"; fi
echo "ok=true"
