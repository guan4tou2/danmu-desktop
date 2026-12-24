"""The review queue writes past-tense audit kinds the admin can translate."""

from server.services import audit_log
from server.services import mod_queue as mq


def test_modqueue_audit_kinds(monkeypatch):
    seen = []
    monkeypatch.setattr(audit_log, "append", lambda source, kind, **kw: seen.append((source, kind)))
    q = mq._ModQueue()
    q.approve(q.enqueue("hello"))
    q.reject(q.enqueue("spam"))
    stale = q.enqueue("late")
    monkeypatch.setattr(mq, "AUTO_REJECT_SEC", 0)
    q._auto_reject_expired()
    assert ("modqueue", "approved") in seen
    assert ("modqueue", "rejected") in seen
    assert ("modqueue", "rejected_auto") in seen
    assert stale
