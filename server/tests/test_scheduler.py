"""Scheduler service tests."""

import json
from unittest.mock import patch

import pytest

from server.services.scheduler import SchedulerService


@pytest.fixture()
def svc():
    """Create a fresh SchedulerService for each test and shut it down after."""
    s = SchedulerService(max_jobs=20)
    yield s
    s.shutdown()


SAMPLE_MESSAGES = [{"text": "hello"}, {"text": "world"}]


# ─── 1. Create returns a job_id ──────────────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_create_returns_job_id(mock_send, svc):
    job_id = svc.create(SAMPLE_MESSAGES, interval_sec=5)
    assert isinstance(job_id, str)
    assert len(job_id) == 8


# ─── 2. List jobs shows created job ─────────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_list_jobs_shows_created_job(mock_send, svc):
    job_id = svc.create(SAMPLE_MESSAGES, interval_sec=5)
    jobs = svc.list_jobs()
    assert len(jobs) == 1
    assert jobs[0]["id"] == job_id
    assert jobs[0]["state"] == "active"
    assert jobs[0]["messages"] == SAMPLE_MESSAGES
    assert jobs[0]["interval_sec"] == 5
    assert jobs[0]["repeat_count"] == -1
    # next_run_at is exposed so the UI can show the next fire time.
    assert isinstance(jobs[0]["next_run_at"], float)
    assert jobs[0]["next_run_at"] > 0


# ─── 3. Cancel sets state to cancelled ──────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_cancel_sets_state_cancelled(mock_send, svc):
    job_id = svc.create(SAMPLE_MESSAGES, interval_sec=5)
    result = svc.cancel(job_id)
    assert result is True
    # Cancelled jobs are excluded from list_jobs
    assert svc.list_jobs() == []
    # Internal state is cancelled
    assert svc._jobs[job_id]["state"] == "cancelled"


# ─── 4. Pause an active job ─────────────────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_pause_active_job(mock_send, svc):
    job_id = svc.create(SAMPLE_MESSAGES, interval_sec=5)
    result = svc.pause(job_id)
    assert result is True
    jobs = svc.list_jobs()
    assert len(jobs) == 1
    assert jobs[0]["state"] == "paused"
    # Timer should have been removed
    assert job_id not in svc._timers


# ─── 5. Resume a paused job ─────────────────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_resume_paused_job(mock_send, svc):
    job_id = svc.create(SAMPLE_MESSAGES, interval_sec=5)
    svc.pause(job_id)
    result = svc.resume(job_id)
    assert result is True
    jobs = svc.list_jobs()
    assert jobs[0]["state"] == "active"
    # A new timer should exist
    assert job_id in svc._timers


# ─── 6. Cannot pause a cancelled job ────────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_cannot_pause_cancelled_job(mock_send, svc):
    job_id = svc.create(SAMPLE_MESSAGES, interval_sec=5)
    svc.cancel(job_id)
    result = svc.pause(job_id)
    assert result is False


# ─── 7. Cannot create more than max_jobs ────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_max_jobs_limit(mock_send):
    svc = SchedulerService(max_jobs=3)
    try:
        for _ in range(3):
            svc.create([{"text": "msg"}], interval_sec=10)
        with pytest.raises(ValueError, match="Job limit reached"):
            svc.create([{"text": "one more"}], interval_sec=10)
    finally:
        svc.shutdown()


# ─── 8. Empty messages raises ValueError ────────────────────────────────────


def test_create_empty_messages_raises(svc):
    with pytest.raises(ValueError, match="non-empty"):
        svc.create([], interval_sec=5)


# ─── 9. Invalid interval raises ValueError ──────────────────────────────────


@pytest.mark.parametrize("bad_interval", [0, -1, -0.5])
def test_create_invalid_interval_raises(svc, bad_interval):
    with pytest.raises(ValueError, match="interval_sec must be positive"):
        svc.create(SAMPLE_MESSAGES, interval_sec=bad_interval)


# ─── 10. Shutdown cancels all timers ────────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_shutdown_cancels_all(mock_send):
    svc = SchedulerService()
    id1 = svc.create([{"text": "a"}], interval_sec=10)
    id2 = svc.create([{"text": "b"}], interval_sec=10)
    svc.shutdown()
    assert svc._jobs[id1]["state"] == "cancelled"
    assert svc._jobs[id2]["state"] == "cancelled"
    assert len(svc._timers) == 0


# ─── 11. Cancel non-existent job returns False ──────────────────────────────


def test_cancel_nonexistent_returns_false(svc):
    assert svc.cancel("nonexistent") is False


# ─── Extra: resume non-paused returns False ─────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_resume_active_job_returns_false(mock_send, svc):
    job_id = svc.create(SAMPLE_MESSAGES, interval_sec=5)
    assert svc.resume(job_id) is False


# ─── Extra: cancelled jobs don't count toward max_jobs ──────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_cancelled_jobs_free_slots(mock_send):
    svc = SchedulerService(max_jobs=2)
    try:
        id1 = svc.create([{"text": "a"}], interval_sec=10)
        svc.create([{"text": "b"}], interval_sec=10)
        svc.cancel(id1)
        # Should succeed since one slot is freed
        svc.create([{"text": "c"}], interval_sec=10)
        assert len(svc.list_jobs()) == 2
    finally:
        svc.shutdown()


# ─── Extra: invalid repeat_count raises ValueError ─────────────────────────


@pytest.mark.parametrize("bad_repeat", [0, -2, -100])
def test_create_invalid_repeat_count_raises(svc, bad_repeat):
    with pytest.raises(ValueError, match="repeat_count"):
        svc.create(SAMPLE_MESSAGES, interval_sec=5, repeat_count=bad_repeat)


# ─── Extra: negative start_delay raises ValueError ──────────────────────────


def test_create_negative_start_delay_raises(svc):
    with pytest.raises(ValueError, match="start_delay"):
        svc.create(SAMPLE_MESSAGES, interval_sec=5, start_delay=-1)


# ─── 持久化：重啟後排程不該消失 ─────────────────────────────────────────────


@patch("server.services.scheduler.SchedulerService._send_message")
def test_jobs_survive_restart(mock_send, svc):
    """之前排程只存在記憶體，伺服器重啟就全部消失，畫面也沒有提示。"""
    # start_delay 讓計時器在斷言前不會觸發（否則 remaining 可能先被扣一次）
    active_id = svc.create(SAMPLE_MESSAGES, interval_sec=60, repeat_count=5, start_delay=60)
    paused_id = svc.create(SAMPLE_MESSAGES, interval_sec=60)
    cancelled_id = svc.create(SAMPLE_MESSAGES, interval_sec=60)
    svc.pause(paused_id)
    svc.cancel(cancelled_id)
    svc.shutdown()  # 模擬程序結束：shutdown 只停計時器，不清檔案

    fresh = SchedulerService(max_jobs=20)
    try:
        assert fresh.restore() == 2
        jobs = {j["id"]: j for j in fresh.list_jobs()}
        assert set(jobs) == {active_id, paused_id}
        assert jobs[active_id]["state"] == "active"
        assert jobs[active_id]["remaining"] == 5
        assert jobs[paused_id]["state"] == "paused"
        assert active_id in fresh._timers and paused_id not in fresh._timers
        # 呼叫兩次不會重複排程
        assert fresh.restore() == 0
    finally:
        fresh.shutdown()


@patch("server.services.scheduler.SchedulerService._send_message")
def test_restored_overdue_job_sends_once_then_keeps_interval(mock_send, svc, monkeypatch):
    import time as _t

    from server.services import scheduler as sched_mod

    monkeypatch.setattr(sched_mod, "CATCH_UP_DELAY_SEC", 0.0)
    job_id = svc.create([{"text": "a"}], interval_sec=0.05, repeat_count=2, start_delay=30)
    svc.shutdown()
    # 停機期間錯過了下一次發送時間
    from server.services import scheduler as mod

    saved = mod._state.get()
    saved["jobs"][0]["next_run_at"] = _t.time() - 600
    mod._state.update(saved)

    fresh = SchedulerService(max_jobs=20)
    try:
        fresh.restore()
        deadline = _t.time() + 2
        while mock_send.call_count < 2 and _t.time() < deadline:
            _t.sleep(0.01)
        assert mock_send.call_count == 2  # 不補發錯過的，只照剩餘次數送
        _t.sleep(0.15)
        assert mock_send.call_count == 2
        assert fresh.list_jobs() == []
        assert mod._state.get()["jobs"] == []  # 完成的工作也從檔案移除
        assert job_id not in {j["id"] for j in fresh.list_jobs()}
    finally:
        fresh.shutdown()


def test_unreadable_rows_are_dropped_not_fatal(tmp_path):
    from server.services.scheduler import _normalize

    out = _normalize(
        {
            "jobs": [
                {"id": "x", "messages": [], "interval_sec": 5, "state": "active"},
                "garbage",
                {
                    "id": "ok",
                    "messages": [{"text": "hi"}],
                    "interval_sec": 5,
                    "repeat_count": -1,
                    "remaining": -1,
                    "current_index": 7,
                    "state": "paused",
                },
            ]
        }
    )
    assert [j["id"] for j in out["jobs"]] == ["ok"]
    assert out["jobs"][0]["current_index"] == 0


@patch("server.services.scheduler.SchedulerService._send_message")
def test_overdue_catch_up_waits_for_displays_to_reconnect(mock_send, svc, monkeypatch):
    """重啟後投影端要幾秒才連回來；錯過的那一次立刻送就沒人收得到。"""
    import time as _t

    from server.services import scheduler as mod

    monkeypatch.setattr(mod, "CATCH_UP_DELAY_SEC", 0.4)
    svc.create([{"text": "a"}], interval_sec=60, repeat_count=3, start_delay=30)
    svc.shutdown()
    saved = mod._state.get()
    saved["jobs"][0]["next_run_at"] = _t.time() - 600
    mod._state.update(saved)

    fresh = SchedulerService(max_jobs=20)
    try:
        fresh.restore()
        _t.sleep(0.15)
        assert mock_send.call_count == 0
        deadline = _t.time() + 2
        while mock_send.call_count < 1 and _t.time() < deadline:
            _t.sleep(0.01)
        assert mock_send.call_count == 1
    finally:
        fresh.shutdown()


def test_malformed_next_run_at_drops_the_row_not_startup():
    """一列壞掉的時間戳以前會讓 restore() 丟 ValueError，伺服器開不起來。"""
    from server.services.scheduler import _normalize

    base = {"messages": [{"text": "a"}], "interval_sec": 5, "repeat_count": 1, "remaining": 1}
    out = _normalize(
        {
            "jobs": [
                {**base, "id": "bad", "state": "active", "next_run_at": "invalid"},
                {**base, "id": "inf", "state": "active", "next_run_at": "inf"},
                {**base, "id": "ok", "state": "active", "next_run_at": 123.5},
                {**base, "id": "none", "state": "paused", "next_run_at": None},
            ]
        }
    )
    assert [j["id"] for j in out["jobs"]] == ["ok", "none"]


def _job_row(job_id, state="active"):
    import time as _t

    return {
        "id": job_id,
        "messages": [{"text": job_id}],
        "interval_sec": 60.0,
        "repeat_count": -1,
        "remaining": -1,
        "current_index": 0,
        "state": state,
        "created_at": _t.time(),
        "next_run_at": _t.time() + 600,
    }


@patch("server.services.scheduler.SchedulerService._send_message")
def test_restore_file_replaces_the_running_jobs(mock_send, svc):
    """備份還原直接寫檔的話，正在跑的排程下一次送出就把舊清單寫回去。"""
    from server.services import scheduler as mod

    old_id = svc.create(SAMPLE_MESSAGES, interval_sec=60, start_delay=600)
    data = json.dumps({"jobs": [_job_row("restored")]}).encode()

    assert svc.restore_file(data) == 1
    assert [j["id"] for j in svc.list_jobs()] == ["restored"]
    assert svc.pause(old_id) is False  # 舊工作已不在，不能再把它寫回檔案
    svc.pause("restored")
    assert [j["id"] for j in mod._state.get()["jobs"]] == ["restored"]


def test_restore_file_refuses_bad_content_and_keeps_jobs(svc):
    from server.services import scheduler as mod

    job_id = svc.create(SAMPLE_MESSAGES, interval_sec=60, start_delay=600)
    for bad in (b"not json", b"[]", b"\xff"):
        with pytest.raises(ValueError):
            svc.restore_file(bad)
    assert [j["id"] for j in svc.list_jobs()] == [job_id]
    assert [j["id"] for j in mod._state.get()["jobs"]] == [job_id]
