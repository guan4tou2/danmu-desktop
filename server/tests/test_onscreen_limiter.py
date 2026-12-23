"""onscreen_limiter.py — traffic shaper for danmu flow."""

import threading
import time
from unittest.mock import MagicMock

import pytest

from server.services import onscreen_config, onscreen_limiter


@pytest.fixture(autouse=True)
def _isolate_config(tmp_path, monkeypatch):
    monkeypatch.setattr(onscreen_config, "_STATE_FILE", tmp_path / "cfg.json")
    onscreen_config._reset_for_tests()
    onscreen_limiter.reset()
    yield
    onscreen_limiter.reset()
    onscreen_config._reset_for_tests()


# ── duration estimator parity with network overlay speeds ──


@pytest.mark.parametrize(
    "speed,expected",
    [
        (0.5, 20000),
        (0.6, 19280),
        (1, 16400),
        (1.1, 15680),
        (1.2, 14960),
        (3, 2000),
        (10, 2000),
        (None, 16400),
        (float("nan"), 16400),
    ],
)
def test_duration_scroll_matches_overlay_formula(speed, expected):
    got = onscreen_limiter.estimate_duration_ms({"layout": "scroll", "speed": speed})
    assert got == expected


def test_duration_top_fixed_uses_layout_config():
    got = onscreen_limiter.estimate_duration_ms(
        {"layout": "top_fixed", "layoutConfig": {"duration": 5000}}
    )
    assert got == 5000


def test_duration_float_defaults_4000_when_no_config():
    assert onscreen_limiter.estimate_duration_ms({"layout": "float"}) == 4000


# ── drop mode ──


def test_unlimited_passes_all():
    onscreen_config.set_state(max_onscreen_danmu=0, overflow_mode="drop")
    send = MagicMock(return_value=True)
    for i in range(10):
        status = onscreen_limiter.try_send({"text": f"m{i}", "speed": 5}, send)
        assert status["status"] == "sent"
    assert send.call_count == 10


def test_drop_mode_caps_inflight():
    onscreen_config.set_state(max_onscreen_danmu=3, overflow_mode="drop")
    send = MagicMock(return_value=True)
    for i in range(3):
        assert onscreen_limiter.try_send({"text": f"m{i}", "speed": 1}, send)["status"] == "sent"
    status = onscreen_limiter.try_send({"text": "overflow", "speed": 1}, send)
    assert status == {"status": "dropped", "reason": "full"}
    assert send.call_count == 3
    assert onscreen_limiter.get_state()["in_flight"] == 3


def test_slot_frees_after_duration_expires():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="drop")
    send = MagicMock(return_value=True)
    onscreen_limiter.try_send({"text": "a", "speed": 10}, send)
    assert onscreen_limiter.get_state()["in_flight"] == 1
    time.sleep(2.3)
    assert onscreen_limiter.get_state()["in_flight"] == 0
    status = onscreen_limiter.try_send({"text": "b", "speed": 10}, send)
    assert status["status"] == "sent"


def test_send_failure_frees_slot_immediately():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="drop")
    send = MagicMock(return_value=False)
    onscreen_limiter.try_send({"text": "x", "speed": 5}, send)
    assert onscreen_limiter.get_state()["in_flight"] == 0
    send_ok = MagicMock(return_value=True)
    status = onscreen_limiter.try_send({"text": "y", "speed": 5}, send_ok)
    assert status["status"] == "sent"


def test_live_config_change_takes_effect():
    """Changing settings at runtime must affect the next try_send."""
    onscreen_config.set_state(max_onscreen_danmu=5, overflow_mode="drop")
    send = MagicMock(return_value=True)
    assert onscreen_limiter.try_send({"text": "a", "speed": 1}, send)["status"] == "sent"
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="drop")
    status = onscreen_limiter.try_send({"text": "b", "speed": 1}, send)
    assert status["status"] == "dropped"


# ── queue mode ──


def test_queue_mode_fifo_release():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    sent = []

    def send(d):
        sent.append(d["text"])
        return True

    for i in range(3):
        onscreen_limiter.try_send({"text": str(i), "speed": 10}, send)
    assert sent == ["0"]
    assert onscreen_limiter.get_state()["queue_len"] == 2
    time.sleep(2.3)
    assert sent[:2] == ["0", "1"]
    time.sleep(2.3)
    assert sent == ["0", "1", "2"]
    assert onscreen_limiter.get_state()["queue_len"] == 0


def test_queue_returns_queued_status():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    send = MagicMock(return_value=True)
    onscreen_limiter.try_send({"text": "a", "speed": 1}, send)
    status = onscreen_limiter.try_send({"text": "b", "speed": 1}, send)
    assert status == {"status": "queued"}


def test_queue_cap_rejects_51st():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    send = MagicMock(return_value=True)
    onscreen_limiter.try_send({"text": "fill", "speed": 1}, send)
    for i in range(50):
        status = onscreen_limiter.try_send({"text": f"q{i}", "speed": 1}, send)
        assert status["status"] == "queued"
    status = onscreen_limiter.try_send({"text": "overflow", "speed": 1}, send)
    assert status == {"status": "rejected", "reason": "queue_full"}


def test_queue_ttl_expires_after_60s(monkeypatch):
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    send = MagicMock(return_value=True)
    onscreen_limiter.try_send({"text": "a", "speed": 1}, send)
    onscreen_limiter.try_send({"text": "b", "speed": 1}, send)
    future = onscreen_limiter._now() + 120
    monkeypatch.setattr(onscreen_limiter, "_now", lambda: future)
    onscreen_limiter._sweep_expired()
    assert onscreen_limiter.get_state()["queue_len"] == 0


def test_drop_mode_does_not_queue():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="drop")
    send = MagicMock(return_value=True)
    onscreen_limiter.try_send({"text": "a", "speed": 1}, send)
    onscreen_limiter.try_send({"text": "b", "speed": 1}, send)
    assert onscreen_limiter.get_state()["queue_len"] == 0


def test_queue_preserves_order_under_concurrency():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    sent = []
    lock = threading.Lock()

    def send(d):
        with lock:
            sent.append(d["text"])
        return True

    onscreen_limiter.try_send({"text": "fill", "speed": 1}, send)

    def enqueue(i):
        onscreen_limiter.try_send({"text": f"q{i:03d}", "speed": 10}, send)

    threads = [threading.Thread(target=enqueue, args=(i,)) for i in range(20)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    assert onscreen_limiter.get_state()["queue_len"] == 20


def test_shorter_deadline_wakes_the_same_worker():
    onscreen_config.set_state(max_onscreen_danmu=2, overflow_mode="queue")
    received = threading.Event()
    onscreen_limiter.try_send({"text": "long", "speed": 1}, lambda _: True)
    worker = onscreen_limiter._sweep_thread
    short = {"text": "short", "layout": "top_fixed", "layoutConfig": {"duration": 100}}
    onscreen_limiter.try_send(short, lambda _: True)
    result = onscreen_limiter.try_send({"text": "next"}, lambda _: received.set() or True)
    assert result["status"] == "queued"
    assert received.wait(timeout=1.5)
    assert onscreen_limiter._sweep_thread is worker
    assert onscreen_limiter.get_state()["in_flight"] == 2


def test_failures_do_not_accumulate_deadlines():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="drop")
    for _ in range(100):
        onscreen_limiter.try_send({"text": "failed"}, lambda _: False)
    assert onscreen_limiter.get_state()["in_flight"] == 0
    assert len(onscreen_limiter._deadlines) <= 32


def test_queue_keeps_fifo_after_failed_delivery_and_raised_cap():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    done = threading.Event()
    seen = []

    def send(data):
        seen.append(data["text"])
        if data["text"] == "last":
            done.set()
        return data["text"] != "failed"

    first = {"text": "first", "layout": "float", "layoutConfig": {"duration": 250}}
    onscreen_limiter.try_send(first, send)
    for text in ("failed", "second", "third", "last"):
        assert onscreen_limiter.try_send({"text": text}, send)["status"] == "queued"
    onscreen_config.set_state(max_onscreen_danmu=3, overflow_mode="queue")
    assert done.wait(2)
    assert seen == ["first", "failed", "second", "third", "last"]
    assert onscreen_limiter.get_state()["in_flight"] == 3


def test_same_deadline_failed_send_only_releases_its_own_slot(monkeypatch):
    onscreen_config.set_state(max_onscreen_danmu=2, overflow_mode="drop")
    now = time.monotonic()
    monkeypatch.setattr(onscreen_limiter, "_now", lambda: now)
    onscreen_limiter.try_send({"text": "kept"}, lambda _: True)
    with pytest.raises(RuntimeError):
        onscreen_limiter.try_send({"text": "failed"}, MagicMock(side_effect=RuntimeError))
    assert onscreen_limiter.get_state()["in_flight"] == 1
    assert onscreen_limiter.try_send({"text": "next"}, lambda _: True)["status"] == "sent"
    assert onscreen_limiter.try_send({"text": "full"}, lambda _: True)["reason"] == "full"


def test_new_send_during_drain_cannot_jump_a_waiting_message():
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    seen = []
    done = threading.Event()

    def send(data):
        text = data["text"]
        seen.append(text)
        if text == "second":
            onscreen_config.set_state(max_onscreen_danmu=3, overflow_mode="queue")
            onscreen_limiter.try_send({"text": "new"}, send)
        if len(seen) == 4:
            done.set()
        return True

    first = {"text": "first", "layout": "float", "layoutConfig": {"duration": 150}}
    onscreen_limiter.try_send(first, send)
    for text in ("second", "third"):
        onscreen_limiter.try_send({"text": text}, send)
    assert done.wait(2)
    assert seen == ["first", "second", "third", "new"]


def test_pressure_skips_expiries_without_charging_phantom_slots(monkeypatch):
    from server.services import delivery_tracking, stage

    clock = [100.0]
    monkeypatch.setattr(onscreen_limiter, "_now", lambda: clock[0])
    monkeypatch.setattr(onscreen_limiter, "_ensure_sweep_running", lambda: None)
    monkeypatch.setattr(stage, "adaptive", True)
    monkeypatch.setattr(stage, "max_age", 5)
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")

    def queue(key):
        return onscreen_limiter.try_send(
            {"text": key, "message_id": key, "speed": 0.5}, lambda data: True
        )

    assert queue("busy")["status"] == "sent"
    assert queue("short")["status"] == "queued"
    assert delivery_tracking.snapshot("short")["status"] == "queued"
    assert onscreen_limiter.pressure() == dict(
        count=1, seconds=0, expiring=1, cap=1, active=1, lost=0, mode="queue"
    )
    monkeypatch.setattr(stage, "max_age", 60)
    queue("later")
    assert onscreen_limiter.pressure() == dict(
        count=2, seconds=20, expiring=1, cap=1, active=1, lost=0, mode="queue"
    )
    clock[0] += 5
    onscreen_limiter._sweep_expired()
    assert delivery_tracking.snapshot("short")["status"] == "expired"
    assert onscreen_limiter.pressure() == dict(
        count=1, seconds=15, expiring=0, cap=1, active=1, lost=1, mode="queue"
    )  # 過期的那則算沒上螢幕


# ── 沒上螢幕的則數（2026-12-23：直播頁顯示給主持人看）──


def test_pressure_counts_messages_that_missed_the_screen(monkeypatch):
    clock = [1000.0]
    monkeypatch.setattr(onscreen_limiter, "_now", lambda: clock[0])
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="drop")
    send = MagicMock(return_value=True)
    assert onscreen_limiter.try_send({"text": "a", "speed": 1}, send)["status"] == "sent"
    for i in range(3):
        assert onscreen_limiter.try_send({"text": f"x{i}", "speed": 1}, send)["status"] == "dropped"
    p = onscreen_limiter.pressure()
    assert p["lost"] == 3
    assert p["mode"] == "drop"
    clock[0] += onscreen_limiter.LOST_WINDOW_SECONDS + 1  # 一分鐘前的不算
    assert onscreen_limiter.pressure()["lost"] == 0


def test_a_full_queue_counts_as_missed(monkeypatch):
    clock = [1000.0]
    monkeypatch.setattr(onscreen_limiter, "_now", lambda: clock[0])
    monkeypatch.setattr(onscreen_limiter, "_ensure_sweep_running", lambda: None)
    monkeypatch.setattr(onscreen_limiter, "QUEUE_MAX_SIZE", 2)
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    send = MagicMock(return_value=True)
    statuses = [
        onscreen_limiter.try_send({"text": f"m{i}", "speed": 1}, send)["status"] for i in range(4)
    ]
    assert statuses == ["sent", "queued", "queued", "rejected"]
    assert onscreen_limiter.pressure()["lost"] == 1


def test_queued_messages_that_expire_count_as_missed(monkeypatch):
    clock = [1000.0]
    monkeypatch.setattr(onscreen_limiter, "_now", lambda: clock[0])
    monkeypatch.setattr(onscreen_limiter, "_ensure_sweep_running", lambda: None)
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="queue")
    send = MagicMock(return_value=True)
    onscreen_limiter.try_send({"text": "a", "speed": 0.5}, send)
    onscreen_limiter.try_send({"text": "b", "speed": 0.5}, send)
    clock[0] += onscreen_limiter.QUEUE_TTL_SECONDS + 1
    onscreen_limiter._sweep_expired()
    assert onscreen_limiter.pressure()["lost"] == 1


def test_new_installs_queue_instead_of_dropping():
    assert onscreen_config.get_state()["overflow_mode"] == "queue"


def test_has_lost_flips_with_the_window(monkeypatch):
    clock = [1000.0]
    monkeypatch.setattr(onscreen_limiter, "_now", lambda: clock[0])
    onscreen_config.set_state(max_onscreen_danmu=1, overflow_mode="drop")
    send = MagicMock(return_value=True)
    onscreen_limiter.try_send({"text": "a", "speed": 1}, send)
    assert onscreen_limiter.has_lost() is False
    onscreen_limiter.try_send({"text": "b", "speed": 1}, send)
    assert onscreen_limiter.has_lost() is True
    clock[0] += onscreen_limiter.LOST_WINDOW_SECONDS + 1
    assert onscreen_limiter.has_lost() is False
