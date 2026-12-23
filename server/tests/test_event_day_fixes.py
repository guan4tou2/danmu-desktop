"""Small fixes that had no test of their own.

Each of these was a control in the admin panel, or a message on the viewer
page, that did the wrong thing every time.
"""

import re
from pathlib import Path

import pytest

from server.services.ws_state import update_ws_client_count

JS = Path(__file__).resolve().parents[1] / "static" / "js"


@pytest.fixture()
def overlay_connected():
    update_ws_client_count(1)
    yield
    update_ws_client_count(0)


def _csrf(client):
    client.post("/login", data={"password": "test"}, follow_redirects=True)
    with client.session_transaction() as sess:
        return sess["csrf_token"]


def _function_body(source: str, name: str) -> str:
    start = source.index(f"function {name}(")
    following = re.search(r"\n  (?:async )?function ", source[start + 1 :])
    return source[start : start + 1 + following.start()] if following else source[start:]


def test_audience_block_sends_a_request_the_server_accepts(client, overlay_connected):
    """Audience › device detail. The old "mask" button posted action "mask",
    which is not a rule action, so the server answered 400 every time. It was
    merged into the one block button (2026-12-23), which goes through the
    shared AdminModeration layer; a permanent block posts /admin/live/block."""
    source = (JS / "admin-audience.js").read_text(encoding="utf-8")
    assert "_maskFingerprint" not in source
    assert "AdminModeration.applyFingerprintBan" in _function_body(source, "_ban")

    token = _csrf(client)
    added = client.post(
        "/admin/live/block",
        json={"type": "fingerprint", "value": "fp-noisy"},
        headers={"X-CSRF-Token": token},
    )
    assert added.status_code == 200, added.data

    # …and the block does what the button says: that device's messages stop.
    blocked = client.post("/fire", json={"text": "hello", "fingerprint": "fp-noisy"})
    other = client.post("/fire", json={"text": "hello", "fingerprint": "fp-quiet"})
    assert blocked.status_code == 400
    assert other.status_code == 200


def test_viewer_only_says_too_fast_when_it_was_throttled():
    """After a successful send the hint line used to flip straight to "you're
    sending too fast" — the cooldown tick wrote it on every pass. That line is
    for a 429; the routine pause after a send keeps the caller's own hint."""
    source = (JS / "main.js").read_text(encoding="utf-8")
    tick = _function_body(source, "_tickCooldown")

    assert (
        'if (_cooldownThrottled) _setSendbarHint(ServerI18n.t("hintCooldown"), "cooldown");' in tick
    )
    assert tick.count('ServerI18n.t("hintCooldown")') == 1
    # Only the 429 path starts a throttled cooldown.
    assert "_startCooldown(retryAfter * 1000, true)" in source
    assert source.count("_startCooldown(_resolveCooldownMs())") == 2
