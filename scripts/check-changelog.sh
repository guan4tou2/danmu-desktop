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

# Lines this PR added inside the Unreleased section.
added=$(git diff -U0 "$BASE_SHA" "$HEAD_SHA" -- CHANGELOG.md | grep -E '^\+[^+]' || true)
unreleased=$(git show "$HEAD_SHA:CHANGELOG.md" 2>/dev/null \
  | awk '/^## \[Unreleased\]/{f=1;next} /^## \[/{f=0} f' || true)
release=$(git show "$HEAD_SHA:CHANGELOG.md" 2>/dev/null | grep -m1 -E '^## \[[0-9]' || true)
base_release=$(git show "$BASE_SHA:CHANGELOG.md" 2>/dev/null | grep -m1 -E '^## \[[0-9]' || true)

if [[ "$release" != "$base_release" ]]; then
  echo "Release PR: CHANGELOG.md has a new version section ($release)."; exit 0
fi
while IFS= read -r line; do
  [[ -n "$line" ]] || continue
  text="${line#+}"
  [[ -n "${text// /}" ]] || continue
  if grep -qxF -- "$text" <<<"$unreleased"; then
    echo "CHANGELOG.md: added under Unreleased."; exit 0
  fi
done <<<"$added"

echo "::error file=CHANGELOG.md::This PR changes product code but adds nothing under '## [Unreleased]' in CHANGELOG.md. Add a line there, or label the PR no-changelog if users will not notice the change."
echo "Product files changed:"
sed 's/^/  /' <<<"$product" | head -20
exit 1
