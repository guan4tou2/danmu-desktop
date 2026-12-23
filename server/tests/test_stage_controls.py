"""Show controls exercised through the host and audience routes."""

import uuid

import pytest

from server.services import broadcast, delivery_tracking, messaging, stage, ws_queue
from server.services.mod_queue import mod_queue
from server.services.poll import poll_service


@pytest.fixture
def host(client, monkeypatch):
    from server.services.ws_state import update_ws_client_count

    update_ws_client_count(2)
    client.post("/login", data={"password": "test"}, follow_redirects=True)
    with client.session_transaction() as sess:
        headers = {"X-CSRF-Token": sess["csrf_token"]}

    def post(action, **body):
        return client.post(
            "/admin/broadcast/control", json=dict(action=action, **body), headers=headers
        )

    post.headers = headers
    for key in (
        "rehearsing",
        "adaptive",
        "max_age",
        "sample_id",
        "questions_enabled",
        "spotlight",
        "generation",
    ):
        monkeypatch.setattr(stage, key, getattr(stage, key))
    monkeypatch.setattr(stage, "questions", {})
    ws_queue.dequeue_all()
    yield post
    ws_queue.dequeue_all()
    stage._repeats.clear()


def test_retry_keeps_one_receipt_and_rejects_changed_draft(client, host):
    headers = {"X-Submission-Id": uuid.uuid4().hex}

    def send(text):
        return client.post("/fire", json={"text": text}, headers=headers)

    first = send("重試一次")
    assert first.status_code == 200
    assert send("重試一次").json == first.json
    assert send("其他草稿").status_code == 409
    frames = [frame for frame in ws_queue.dequeue_all() if frame.get("text")]
    assert len(frames) == 1
    key = first.json["receipt"]
    assert frames[0]["message_id"] == key
    socket = object()
    delivery_tracking.sent_to(key, socket)
    delivery_tracking.acknowledge(key, socket)
    assert client.get("/fire/receipt/" + key).json["status"] == "rendered"


def test_session_handoff_discards_old_work(client, host):
    from server.services import session_service

    session_service.open_session("A")
    messaging.set_broadcast_mode("standby")
    mod_queue.enqueue("review", fingerprint="fp")
    messaging.forward_to_ws_server({"text": "old"})
    assert broadcast.queue_size() == 1
    host("questions", enabled=True)
    stage.record_question({"text": "問題？"})
    session_service.close_session()
    assert not mod_queue.snapshot()["pending"]
    assert not stage.board() and not stage.questions_enabled
    assert poll_service.state == "idle" and not broadcast.queue_size()
    session_service.open_session("B")
    assert not any(f.get("text") == "old" for f in ws_queue.dequeue_all())
    session_service.close_session()


def test_stop_blocks_public_and_replay_until_explicit_resume(client, host):
    def toggle(**extra):
        return client.post(
            "/admin/broadcast/toggle", json=dict(mode="live", **extra), headers=host.headers
        )

    assert host("stop").status_code == 200
    assert client.post("/fire", json={"text": "blocked"}).status_code == 409
    ws_queue.enqueue_message({"text": "replay"})
    assert not any(f.get("text") for f in ws_queue.dequeue_all())
    assert toggle().status_code == 409
    assert toggle(expected="live", resume=True).status_code == 409
    assert toggle(expected="standby", resume=True).status_code == 200
    assert not stage.stopped()


def test_board_and_repeat_dedupe_votes_on_merge(client, host):
    host("questions", enabled=True)
    host("density", enabled=True, seconds=6)
    assert client.post("/fire", json={"text": "提問？"}).status_code == 200
    assert client.post("/fire", json={"text": "提問？"}).json.get("merged_into")
    stage.record_question({"text": "另一題", "integration": "slido"})
    first, second = client.get("/questions").json["questions"]
    assert first["copies"] == 2 and second["source"] == "slido"
    for row in (first, first, second):
        assert client.post("/questions", json={"id": row["id"], "fingerprint": "same"}).json[
            "accepted"
        ]
    assert (
        host("question", operation="merge", id=second["id"], target=first["id"]).status_code == 200
    )
    (row,) = stage.board()
    assert row["votes"] == 1 and row["copies"] == 3
    host("question", operation="project", id=row["id"])
    assert stage.spotlight == row["id"]
    host("question", operation="answered", id=row["id"])
    assert not stage.spotlight
    assert not stage.vote(row["id"], "more")


def test_rehearsal_checks_distinct_displays_and_never_counts_as_live(client, host, monkeypatch):
    import importlib

    module = importlib.import_module("server.routes.admin.broadcast")
    monkeypatch.setattr(module, "get_ws_client_count", lambda: 2)
    assert host("rehearse").status_code == 200
    assert host("sample", count=10, text="彩排", size=52, color="#ffffff").status_code == 200
    assert len([f for f in ws_queue.dequeue_all() if f.get("message_id")]) == 10
    a, b = object(), object()
    for socket in (a, a, b):
        delivery_tracking.sent_to(stage.sample_id, socket)
        delivery_tracking.acknowledge(stage.sample_id, socket)
    assert stage.sample_count() == 2
    delivery_tracking.disconnected(a)
    assert stage.sample_count() == 1
    assert not broadcast.get_state()["total_messages"]
    assert host("finish").status_code == 200
    assert not broadcast.is_live()
    assert ws_queue.dequeue_all()[-1] == {"type": "clear"}


def test_stale_close_cannot_end_new_session(client, host):
    from server.services import session_service

    current = session_service.open_session("B")
    response = client.post(
        "/admin/session/close",
        headers=host.headers,
        json={"expected_id": "A", "viewer_end_behavior": "reload"},
    )
    assert response.status_code == 409
    assert session_service.get_state() == current
    response = client.post(
        "/admin/session/close",
        headers=host.headers,
        json={"expected_id": current["id"], "viewer_end_behavior": "ended_screen"},
    )
    assert response.json["archived"]["viewer_end_behavior"] == "ended_screen"


def test_failed_approval_can_be_retried_without_losing_question(client, host, monkeypatch):
    host("questions", enabled=True)
    mid = uuid.uuid4().hex
    key = mod_queue.enqueue(
        "等候審核", fingerprint="viewer", meta={"question": True, "message_id": mid}
    )

    def approve():
        return client.post("/admin/modqueue/approve", json={"id": key}, headers=host.headers)

    with monkeypatch.context() as m:
        m.setattr(messaging, "forward_to_ws_server", lambda *args, **kwargs: {"status": "dropped"})
        assert approve().status_code == 503
    assert not stage.board()
    assert approve().status_code == 200
    assert stage.board()[0]["text"] == "等候審核"
    assert delivery_tracking.snapshot(mid)["status"] == "forwarded"


def test_resume_dialog_predating_emergency_cannot_unlock(client, host):
    messaging.set_broadcast_mode("standby")

    def version():
        return client.get("/admin/broadcast/status").json["control_version"]

    def resume(token):
        return client.post(
            "/admin/broadcast/toggle",
            headers=host.headers,
            json={
                "mode": "live",
                "expected": "standby",
                "resume": True,
                "expected_version": token,
            },
        )

    before = version()
    assert host("stop", expected_version=before).status_code == 200
    assert resume(before).status_code == 409
    assert stage.stopped()
    current = version()
    assert resume(current).status_code == 200
    assert host("stop", expected_version=version()).status_code == 200
    assert resume(current).status_code == 409
    assert stage.stopped()
    assert resume(version()).status_code == 200


def test_old_confirmation_cannot_change_another_session(client, host):
    from server.services import session_service

    session_service.open_session("A")
    messaging.set_broadcast_mode("standby")
    old = client.get("/admin/broadcast/status").json["control_version"]
    session_service.close_session()
    session_service.open_session("B")
    messaging.set_broadcast_mode("standby")
    client.post("/fire", json={"text": "for B"})
    qid = mod_queue.enqueue("review B", fingerprint="viewer")
    for action in ("stop", "discard"):
        assert host(action, expected_version=old).status_code == 409
    for path, body in (
        ("overlay/clear", {}),
        ("modqueue/bulk", {"action": "reject"}),
        ("broadcast/toggle", {"mode": "live", "discard": True}),
    ):
        assert (
            client.post(
                "/admin/" + path, headers=host.headers, json={"expected_version": old, **body}
            ).status_code
            == 409
        )
    assert not stage.stopped()
    assert mod_queue.snapshot()["pending"][0]["id"] == qid
    assert broadcast.queue_size() == 1
    current = client.get("/admin/broadcast/status").json["control_version"]
    assert host("discard", expected_version=current).status_code == 200
    assert broadcast.queue_size() == 0
    session_service.close_session()


def test_recall_unpublishes_question_and_stops_repeat_and_spotlight(client, host, monkeypatch):
    # Two identical posts before recall and one fresh post after it.
    monkeypatch.setitem(client.application.config, "FIRE_RATE_LIMIT", 3)
    host("questions", enabled=True)
    host("density", enabled=True, seconds=5)

    def post():
        return client.post(
            "/fire", json={"text": "請撤下？"}, headers={"X-Submission-Id": uuid.uuid4().hex}
        ).json

    first = post()["receipt"]
    assert post()["merged_into"] == first
    (row,) = client.get("/questions").json["questions"]
    assert "origin" not in row and "duplicates" not in row
    assert first not in str(row)
    assert row["copies"] == 2
    host("question", id=row["id"], operation="project")
    ws_queue.dequeue_all()
    for _ in range(2):
        assert (
            client.post(
                "/admin/overlay/recall", json={"message_id": first}, headers=host.headers
            ).status_code
            == 200
        )
    assert not stage.spotlight
    assert not client.get("/questions").json["questions"]
    assert {"type": "spotlight", "text": ""} in ws_queue.dequeue_all()
    result = post()
    assert "receipt" in result and result["receipt"] != first, result


def test_queued_receipt_survives_until_discard_then_expires(client, host):
    messaging.set_broadcast_mode("standby")
    queued = client.post(
        "/fire", json={"text": "test"}, headers={"X-Submission-Id": uuid.uuid4().hex}
    ).json
    path = "/fire/receipt/" + queued["receipt"]
    assert client.get(path).json["status"] == "queued"
    assert host("discard").status_code == 200
    assert client.get(path).json["status"] == "expired"


def test_poll_controls_cannot_act_on_replacement_poll(client, host):
    first = poll_service.create("A", ["Yes", "No"])
    poll_service.reset()
    second = poll_service.create("B", ["Yes", "No"])
    for op in ("end", "reset", "advance", "start"):
        r = client.post("/admin/poll/" + op, headers=host.headers, json={"expected_poll_id": first})
        assert r.status_code == 409
        assert poll_service.get_status()["poll_id"] == second
        assert poll_service.state == "active"
    assert (
        client.post(
            "/admin/poll/end", headers=host.headers, json={"expected_poll_id": second}
        ).status_code
        == 200
    )
    poll_service.reset()


def test_a_full_question_board_counts_what_it_could_not_take(monkeypatch):
    """提問板滿了又沒有已回答的可以讓位時，新提問收不進來。原本默默丟掉；
    現在記下數量，後台會提醒主持人標記已回答來騰位置。"""
    from server.services import stage

    monkeypatch.setattr(stage, "QUESTIONS_MAX", 3)
    monkeypatch.setattr(stage, "questions_enabled", True)
    monkeypatch.setattr(stage, "questions_dropped", 0)
    stage.questions.clear()
    for i in range(5):
        stage.record_question({"text": f"問題 {i}？", "message_id": f"m{i}"})
    assert len(stage.questions) == 3
    assert stage.status()["questions_dropped"] == 2

    # 標記已回答之後，下一則就收得進來（最舊的已回答讓位）
    first = next(iter(stage.questions))
    stage.questions[first]["state"] = "answered"
    stage.record_question({"text": "新的問題？", "message_id": "m9"})
    assert any(q["text"] == "新的問題？" for q in stage.questions.values())
    assert stage.status()["questions_dropped"] == 2
    stage.questions.clear()


def test_permanent_block_stops_question_upvotes(client, host):
    """永久封鎖（指紋規則）跟有期限的封鎖一樣，不能替提問按讚。"""
    from server.services.filter_engine import filter_engine

    host("questions", enabled=True)
    stage.record_question({"text": "要按讚的問題？", "message_id": "mq"})
    (row,) = client.get("/questions").json["questions"]
    rule_id = filter_engine.add_rule(
        {"type": "fingerprint", "pattern": "fp-perm-q", "action": "block", "enabled": True}
    )
    try:
        resp = client.post("/questions", json={"id": row["id"], "fingerprint": "fp-perm-q"})
        assert resp.status_code == 403
        assert stage.board()[0]["votes"] == 0
    finally:
        filter_engine.remove_rule(rule_id)
