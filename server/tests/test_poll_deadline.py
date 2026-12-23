"""題目設了倒數，時間一到伺服器就不再收這一題的票。

2026-12-24 以前倒數只在後台分頁裡跑（「自動下一題」）：主持人切走分頁或
關掉後台，題目就一直收票，觀眾頁卻早就顯示時間到。
"""

import pytest

from server.services import poll as poll_module
from server.services.poll import DEADLINE_GRACE_SECONDS, PollService, poll_service
from server.services.ws_state import update_ws_client_count


@pytest.fixture(autouse=True)
def _quiet(monkeypatch):
    monkeypatch.setattr("server.services.poll.ws_queue.enqueue_message", lambda _: None)
    poll_service.reset()
    yield
    poll_service.reset()


class _Clock:
    def __init__(self, now=1_000_000.0):
        self.now = now

    def __call__(self):
        return self.now


@pytest.fixture
def overlay_connected():
    update_ws_client_count(1)
    yield
    update_ws_client_count(0)


@pytest.fixture
def clock(monkeypatch):
    c = _Clock()
    monkeypatch.setattr(poll_module.time, "time", c)
    return c


def _start(svc, limit):
    svc.create_session([{"text": "Q", "options": ["a", "b"], "time_limit_seconds": limit}])
    svc.start()


def test_votes_inside_the_limit_and_grace_count(clock):
    svc = PollService()
    _start(svc, 10)
    clock.now += 10 + DEADLINE_GRACE_SECONDS - 0.1
    assert svc.vote("A", "v1") is True
    assert svc.get_status()["voting_closed"] is False


def test_votes_after_the_limit_are_refused_and_counted_as_late(clock):
    svc = PollService()
    _start(svc, 10)
    clock.now += 10 + DEADLINE_GRACE_SECONDS + 0.1
    assert svc.time_is_up() is True
    assert svc.vote("A", "v1") is False
    status = svc.get_status()
    assert status["voting_closed"] is True
    assert sum(o["count"] for o in status["options"]) == 0


def test_a_question_without_a_limit_never_closes(clock):
    svc = PollService()
    _start(svc, None)
    clock.now += 3600
    assert svc.time_is_up() is False
    assert svc.vote("A", "v1") is True


def test_the_poll_default_does_not_close_a_question_without_its_own_limit(clock):
    """後台會送一個 default_duration_s，但沒設倒數的題目在後台與觀眾頁都寫
    「不限時」——伺服器不能替它截止。"""
    svc = PollService()
    svc.create_session([{"text": "Q", "options": ["a", "b"]}], default_duration_s=10)
    svc.start()
    clock.now += 60
    assert svc.time_is_up() is False
    assert svc.vote("A", "v1") is True


def test_advancing_restarts_the_clock(clock):
    svc = PollService()
    svc.create_session(
        [
            {"text": "Q1", "options": ["a", "b"], "time_limit_seconds": 10},
            {"text": "Q2", "options": ["a", "b"], "time_limit_seconds": 10},
        ]
    )
    svc.start()
    clock.now += 30
    assert svc.time_is_up() is True
    svc.advance()
    assert svc.time_is_up() is False
    assert svc.vote("B", "v1") is True


def test_vote_endpoint_says_closed_and_public_status_tells_viewers(client, clock):
    _start(poll_service, 5)
    clock.now += 5 + DEADLINE_GRACE_SECONDS + 1
    resp = client.post("/poll/vote", json={"key": "A"})
    assert resp.status_code == 409
    assert resp.get_json() == {"error": "Voting closed", "accepted": False, "closed": True}
    public = client.get("/poll/public-status").get_json()
    assert public["voting_closed"] is True
    # 觀眾端照樣拿不到票數
    assert "count" not in public["options"][0]


def test_typed_letter_votes_are_also_refused_after_the_limit(client, overlay_connected, clock):
    _start(poll_service, 5)
    clock.now += 5 + DEADLINE_GRACE_SECONDS + 1
    client.post("/fire", json={"text": "A", "fingerprint": "fp-typed"})
    assert sum(o["count"] for o in poll_service.get_status()["options"]) == 0
