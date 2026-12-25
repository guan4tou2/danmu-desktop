#!/usr/bin/env bash
# Run the checks CI runs, before pushing.  make preflight [FULL=1]
#
#   default  lint, formatting, generated files, CSS tokens, both jest suites,
#            the changelog check. About 2 minutes.
#   FULL=1   also pytest (without browser tests) and the browser modules.
#            About 10 minutes; prefix with `heavy` on a shared machine.
#
# Generated files are rebuilt in place. A check that fails because a file was
# stale leaves the rebuilt file in the working tree, ready to commit.
set -u
cd "$(dirname "$0")/.." || exit 1

failed=()
step() {
  local name="$1"; shift
  printf '\n== %s\n' "$name"
  if "$@"; then echo "ok   $name"; else echo "FAIL $name"; failed+=("$name"); fi
}

fresh() { # fresh <dir> <build command> <paths to compare>...
  local dir="$1" cmd="$2"; shift 2
  (cd "$dir" && eval "$cmd" > /dev/null && git diff --exit-code --stat -- "$@" && \
    [[ -z "$(git status --porcelain -- "$@" | grep '^??')" ]])
}

step "pre-commit (black, isort, flake8, yaml/json/toml)" uvx pre-commit run --all-files
step "flake8 (server venv)" bash -c "cd server && uv run flake8 ."
step "desktop i18n.js" fresh danmu-desktop "node scripts/build-i18n.js" i18n.js
step "server i18n bundles" fresh server "node scripts/build-i18n.js" ':(glob)static/js/i18n*.js'
step "tailwind.css" fresh server "npm run -s build:css" static/css/tailwind.css
step "admin.bundle.js" fresh server "node scripts/build-admin-bundle.mjs" static/js/admin.bundle.js
step "viewer-base.css" fresh server "node scripts/build-viewer-css.mjs" static/css/viewer-base.css
step "tokens.css symlink" test "$(readlink server/static/css/tokens.css)" = "../../../shared/tokens.css"
step "CSS token lint" bash -c 'out=$(node scripts/check-css-tokens.test.mjs 2>&1) || { echo "$out"; exit 1; }; node scripts/check-css-tokens.mjs'
step "server jest" bash -c "cd server && npm run -s test:js -- --runInBand --silent"
step "desktop jest" bash -c "cd danmu-desktop && npx jest --testPathPatterns=tests/ --silent"

# A committed change with no user-visible effect: SKIP_LABEL=true make preflight
# (the same exception as the no-changelog label on the PR).
if base=$(git merge-base HEAD origin/main 2>/dev/null); then
  step "CHANGELOG Unreleased" env BASE_SHA="$base" HEAD_SHA=HEAD scripts/check-changelog.sh
else
  step "CHANGELOG Unreleased (needs origin/main: run git fetch origin main)" false
fi

if [[ "${FULL:-}" == 1 ]]; then
  step "pytest" bash -c "cd server && PYTHONPATH=.. uv run python -m pytest -q --ignore=tests/test_browser_isolated.py"
  step "browser tests" bash -c "cd server && PYTHONPATH=.. uv run python -m pytest -q tests/test_browser_isolated.py"
fi

printf '\n'
if ((${#failed[@]})); then
  echo "preflight: ${#failed[@]} failed:"
  printf '  %s\n' "${failed[@]}"
  exit 1
fi
echo "preflight: all passed${FULL:+ (full)}"
[[ "${FULL:-}" == 1 ]] || echo "pytest was not run; use FULL=1, or let CI run it."
