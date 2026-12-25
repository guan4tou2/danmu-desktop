#!/usr/bin/env bash
# Deploys one commit of main. Runs only as the forced command of the GitHub
# Actions deploy key in ~/.ssh/authorized_keys; the client sends the commit SHA.
set -euo pipefail
sha="${SSH_ORIGINAL_COMMAND:-}"
[[ "$sha" =~ ^[0-9a-f]{40}$ ]] || { echo "expected a 40-character commit SHA" >&2; exit 2; }
exec 9>/tmp/danmu-deploy.lock
flock -w 600 9
cd ~/danmu-desktop
git fetch -q origin main
git merge-base --is-ancestor "$sha" origin/main || { echo "$sha is not on main" >&2; exit 3; }
if git merge-base --is-ancestor "$sha" HEAD; then
  echo "HEAD already contains $sha"
else
  git merge -q --ff-only "$sha"
fi
# Never build a commit that is not on main (for example a local commit).
git merge-base --is-ancestor HEAD origin/main || { echo "HEAD $(git rev-parse HEAD) is not on main" >&2; exit 4; }
git log --oneline -1
echo "DEPLOYED $(git rev-parse HEAD)"
timeout 590 docker compose build -q server
docker compose up -d server
