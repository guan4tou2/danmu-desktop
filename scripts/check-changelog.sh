#!/usr/bin/env bash
# Fail when a PR changes product code without adding to CHANGELOG.md's
# `## [Unreleased]` section. Env: BASE_SHA HEAD_SHA [SKIP_LABEL] [AUTHOR]
set -eu

if [[ "${SKIP_LABEL:-false}" == true ]]; then
  echo "Skipped: the PR has the no-changelog label."; exit 0
fi
if [[ "${AUTHOR:-}" == "dependabot[bot]" ]]; then
  echo "Skipped: dependency update."; exit 0
fi

# Compare against the fork point, so commits that reached main after the
# branch was cut do not count as this PR's changes.
BASE_SHA=$(git merge-base "$BASE_SHA" "$HEAD_SHA")
files=$(git diff --name-only "$BASE_SHA" "$HEAD_SHA")

# Product code: what ships in the server image or the desktop app. Tests,
# test helpers, CI and docs do not count.
product=$(grep -E '^(server|danmu-desktop|shared)/' <<<"$files" \
  | grep -vE '^(server/tests/|danmu-desktop/tests/|danmu-desktop/e2e/|[^ ]*\.md$)' \
  | grep -vE '(^|/)(package-lock\.json|uv\.lock)$' || true)
if [[ -z "$product" ]]; then
  echo "No product code changed."; exit 0
fi

versions() { git show "$1:CHANGELOG.md" 2>/dev/null | sed -nE 's/^## \[([0-9][^]]*)\].*/\1/p'; }
top=$(versions "$HEAD_SHA" | head -1)
if [[ -n "$top" ]] && ! versions "$BASE_SHA" | grep -qxF -- "$top"; then
  echo "Release PR: CHANGELOG.md adds version $top."; exit 0
fi

# Line range of the Unreleased section in the PR's CHANGELOG.md, and the
# line numbers the PR added (new-file side of each diff hunk).
range=$(git show "$HEAD_SHA:CHANGELOG.md" 2>/dev/null \
  | awk '/^## \[Unreleased\]/{s=NR; next} s && /^## \[/{print s, NR; f=1; exit} END{if (s && !f) print s, NR + 1}')
read -r first last <<<"${range:-0 0}"
added=$(git diff -U0 "$BASE_SHA" "$HEAD_SHA" -- CHANGELOG.md | awk '
  /^@@/ { split($3, a, ","); n = substr(a[1], 2) + 0; next }
  /^\+\+\+/ { next }
  /^\+/ { if ($0 ~ /[^+ \t]/) print n; n++; next }
  /^ / { n++ }')
for line in $added; do
  if (( line > first && line < last )); then
    echo "CHANGELOG.md: added under Unreleased."; exit 0
  fi
done

echo "::error file=CHANGELOG.md::This PR changes product code but adds nothing under '## [Unreleased]' in CHANGELOG.md. Add a line there, or label the PR no-changelog if users will not notice the change."
echo "Product files changed:"
sed 's/^/  /' <<<"$product" | head -20
exit 1
