#!/usr/bin/env bash
# Decide whether the Tests workflow has to run the test jobs.
#
# Writes `run_tests=true|false` and `reason=...` to $GITHUB_OUTPUT.
# Any error leaves run_tests=true: when in doubt, test.
#
#   pull_request   run unless the change only touches documentation.
#   push to main   skip when main's tree is exactly the tree a merged PR
#                  passed its checks on (branch protection is strict, so a
#                  squash merge of an up-to-date PR has the same tree), or
#                  when the push only touches documentation.
#   anything else  run (workflow_dispatch, releases).
#
# Env: GITHUB_EVENT_NAME GITHUB_SHA GITHUB_REPOSITORY GITHUB_OUTPUT GH_TOKEN
#      BASE_SHA (pull_request base or push `before`)
set -u

run_tests=true
reason="default"
finish() {
  echo "run_tests=$run_tests" >> "${GITHUB_OUTPUT:-/dev/stdout}"
  echo "reason=$reason" >> "${GITHUB_OUTPUT:-/dev/stdout}"
  echo "run_tests=$run_tests ($reason)"
}
trap finish EXIT

# Checks a PR must have passed before main may skip re-running them.
REQUIRED_CHECKS=(test browser-test js-test e2e pre-commit)

# Documentation the tests read: changing it can fail a test, so it counts as
# code. test_ci_workflows.py checks that every root-level .md a test opens is
# listed here. Release notes are read too, so they are not in docs_only below.
TESTED_DOCS='^(README\.md|README-CH\.md|DEPLOYMENT\.md|CHANGELOG\.md|docs/FEATURES\.md)$'

# Files that never affect a test result. server/**/*.md and other docs under
# the code folders still count as code.
docs_only() {
  local files="$1"
  [[ -n "$files" ]] || return 0
  grep -qE "$TESTED_DOCS" <<<"$files" && return 1
  ! grep -qvE '^([^/]+\.md|docs/.*|LICENSE|\.github/(ISSUE_TEMPLATE|PULL_REQUEST_TEMPLATE)[^ ]*)$' <<<"$files"
}

changed_files() {
  local base="$1"
  [[ -n "$base" && ! "$base" =~ ^0+$ ]] || return 1
  git cat-file -e "$base^{commit}" 2>/dev/null || git fetch -q --no-tags --depth=1 origin "$base" || return 1
  git diff --name-only "$base" "$GITHUB_SHA"
}

case "${GITHUB_EVENT_NAME:-}" in
  pull_request)
    files=$(changed_files "${BASE_SHA:-}") || { reason="diff failed"; exit 0; }
    if docs_only "$files"; then run_tests=false; reason="documentation only"; else reason="code changed"; fi
    ;;
  push)
    if files=$(changed_files "${BASE_SHA:-}") && docs_only "$files"; then
      run_tests=false; reason="documentation only"; exit 0
    fi
    pr=$(gh api "repos/$GITHUB_REPOSITORY/commits/$GITHUB_SHA/pulls" \
      --jq '[.[] | select(.merged_at != null and .base.ref == "main")][0] // empty') || { reason="PR lookup failed"; exit 0; }
    [[ -n "$pr" ]] || { reason="direct push"; exit 0; }
    number=$(jq -r .number <<<"$pr")
    head=$(jq -r .head.sha <<<"$pr")
    git fetch -q --no-tags --depth=1 origin "+refs/pull/$number/head:refs/remotes/pr/$number" || { reason="fetch PR #$number failed"; exit 0; }
    [[ "$(git rev-parse "refs/remotes/pr/$number")" == "$head" ]] || { reason="PR #$number head moved"; exit 0; }
    if [[ "$(git rev-parse "$GITHUB_SHA^{tree}")" != "$(git rev-parse "$head^{tree}")" ]]; then
      reason="tree differs from PR #$number"; exit 0
    fi
    latest=$(gh api --paginate "repos/$GITHUB_REPOSITORY/commits/$head/check-runs?per_page=100" \
      --jq '.check_runs[] | {name, conclusion, completed_at}' | jq -s 'group_by(.name) | map(max_by(.completed_at)) | map({(.name): .conclusion}) | add // {}') \
      || { reason="check lookup failed"; exit 0; }
    for check in "${REQUIRED_CHECKS[@]}"; do
      if [[ "$(jq -r --arg c "$check" '.[$c] // "missing"' <<<"$latest")" != success ]]; then
        reason="PR #$number check $check not green"; exit 0
      fi
    done
    run_tests=false
    reason="same tree as PR #$number, which passed"
    ;;
  *)
    reason="${GITHUB_EVENT_NAME:-unknown} always runs"
    ;;
esac
