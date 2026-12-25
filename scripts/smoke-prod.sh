#!/usr/bin/env bash
# Smoke-test a deployed server: smoke-prod.sh <base-url> [expected-version]
#
# Read-only on purpose. It never POSTs /fire: a live screen may be connected,
# and the message would appear on it.
set -u

base="${1:?usage: smoke-prod.sh <base-url> [expected-version]}"
base="${base%/}"
version="${2:-}"

code() { curl -s -o /dev/null -m 15 -w '%{http_code}' "$base$1"; }

# The container needs about 40 s after a rebuild; nginx answers 502 until then.
for _ in $(seq 36); do
  [[ "$(code /health)" == 200 ]] && break
  sleep 5
done

fail=0
check() {
  local path="$1" want="$2" got
  got=$(code "$path")
  if [[ "$got" == "$want" ]]; then echo "ok   $path $got"; else echo "FAIL $path $got (want $want)"; fail=1; fi
}
check /health 200
check / 200
check /overlay 200
# A plain GET on the WebSocket endpoint is refused with 400 when it is routed.
check /ws 400

if [[ -n "$version" ]]; then
  if curl -s -m 15 "$base/" | grep -qE "v${version//./\\.}([^0-9.]|$)"; then
    echo "ok   viewer page shows v$version"
  else
    echo "FAIL viewer page does not show v$version"; fail=1
  fi
fi
exit "$fail"
