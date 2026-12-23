# pyright: reportMissingImports=false
"""Invisible characters in viewer text (security review: Unicode normalization)."""

import pytest

from server.services import ws_queue  # ty: ignore[unresolved-import]
from server.services.filter_engine import filter_engine  # ty: ignore[unresolved-import]
from server.services.text_normalize import (  # ty: ignore[unresolved-import]
    fold_for_match,
    strip_invisible,
)
from server.services.ws_state import update_ws_client_count  # ty: ignore[unresolved-import]

FAMILY = "\U0001f468‍\U0001f469‍\U0001f467"  # man ZWJ woman ZWJ girl


@pytest.fixture()
def overlay():
    update_ws_client_count(1)
    ws_queue.dequeue_all()
    yield
    update_ws_client_count(0)


def test_strip_invisible_removes_bidi_controls_and_zero_width_space():
    assert strip_invisible("‮人持主") == "人持主"
    assert strip_invisible("a​b⁦c⁩﻿") == "abc"


def test_strip_invisible_keeps_joiners_for_emoji():
    assert strip_invisible(FAMILY) == FAMILY
    assert strip_invisible("می‌خواهم") == ("می‌خواهم")


def test_fold_for_match_folds_width_case_and_format_characters():
    assert fold_for_match("Ｂａｄ") == "bad"  # fullwidth
    assert fold_for_match("b‍A​d") == "bad"
    assert fold_for_match("①") == "1"  # circled digit


@pytest.mark.parametrize(
    "text",
    ["ｂａｄ word", "b​ad word", "b‍ad word", "B⁠AD word"],
)
def test_blocked_word_cannot_be_dodged_with_width_or_zero_width(client, overlay, text):
    filter_engine.add_word("bad")
    res = client.post("/fire", json={"text": text})
    assert res.status_code == 400
    assert res.get_json()["error"] == "Content contains blocked keywords"
    assert ws_queue.dequeue_all() == []


def test_fire_strips_bidi_from_nickname_and_keeps_emoji_text(client, overlay):
    res = client.post("/fire", json={"text": "hi " + FAMILY, "nickname": "‮tsoh"})
    assert res.status_code == 200, res.data
    sent = [m for m in ws_queue.dequeue_all() if m.get("text")]
    assert sent[0]["text"] == "hi " + FAMILY
    assert "‮" not in str(sent[0].get("nickname", ""))


def test_text_that_is_only_invisible_characters_is_rejected(client, overlay):
    res = client.post("/fire", json={"text": "​‮​"})
    assert res.status_code == 400


def test_on_danmu_webhook_payload_carries_no_viewer_ip(client, overlay, monkeypatch):
    # 安全審查 Low：每則彈幕的觀眾 IP 原本會送到外部 webhook。
    from server.services import webhook as webhook_mod

    sent = []
    monkeypatch.setattr(
        webhook_mod.webhook_service, "emit", lambda event, payload: sent.append((event, payload))
    )
    res = client.post("/fire", json={"text": "hello"}, environ_base={"REMOTE_ADDR": "203.0.113.9"})
    assert res.status_code == 200, res.data
    events = [p for e, p in sent if e == "on_danmu"]
    assert events and "ip" not in events[0]
    assert "203.0.113.9" not in str(events[0])
