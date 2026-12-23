"""Single-process show controls shared by the HTTP and projection paths."""

import hashlib
import threading
import time
import unicodedata
import uuid
from collections import OrderedDict, deque
from functools import wraps

from flask import request

from ..utils import json_response
from . import broadcast, delivery_tracking, onscreen_limiter, ws_queue

lock = threading.RLock()
generation = 0
# Independent of the delivery generation. Pausing invalidates confirmations
# but must not invalidate the messages that should play on resume.
control_version = uuid.uuid4().hex
rehearsing = False
adaptive = False
max_age = 60
questions_enabled = False
questions = {}
QUESTIONS_MAX = 200
# 提問板滿了、又沒有已回答的可以讓位時，新提問收不進來。原本是默默丟掉，
# 主持人看不出來（2026-12-24）。
questions_dropped = 0
spotlight = ""
sample_id = None
_repeats = OrderedDict()
_submissions = OrderedDict()
_submission_lock = threading.Lock()


def serialized(fn):
    @wraps(fn)
    def call(*args, **kwargs):
        with lock:
            return fn(*args, **kwargs)

    return call


def controls_changed():
    global control_version
    control_version = uuid.uuid4().hex


def guarded(fn):
    """Compare the version seen before confirmation under the same lock as the write."""

    @wraps(fn)
    def call(*args, **kwargs):
        payload = request.get_json(silent=True)
        with lock:
            # Older direct API calls have no confirmation dialog or version.
            if (
                isinstance(payload, dict)
                and payload.get("expected_version", control_version) != control_version
            ):
                return json_response({"error": "Display changed", "code": "stage_changed"}, 409)
            return fn(*args, **kwargs)

    return call


def submit_once(fn, token_state):
    """One opaque draft identifier per user action. Keep no submitted text."""
    key = request.headers.get("X-Submission-Id")
    if not key:
        return fn(token_state)
    if len(key) != 32 or not all(c in "0123456789abcdef" for c in key):
        return json_response({"error": "Invalid submission ID"}, 400)
    digest = hashlib.sha256(
        request.get_data() + bytes([request.headers.get("X-Question") == "1"])
    ).digest()
    now = time.monotonic()
    with _submission_lock:
        while _submissions and next(iter(_submissions.values()))[0] <= now:
            _submissions.popitem(last=False)
        if key in _submissions:
            _, previous, result = _submissions[key]
            if previous != digest or result is None:
                return json_response({"error": "Submission conflict"}, 409)
            return json_response(*result)
        if len(_submissions) >= 4096:
            _submissions.popitem(last=False)
        _submissions[key] = (now + 300, digest, None)
    result = None
    try:
        response = fn(token_state)
        if response.status_code in (200, 202):
            result = (response.get_json(), response.status_code)
        return response
    finally:
        with _submission_lock:
            if result:
                _submissions[key] = (now + 300, digest, result)
            else:
                _submissions.pop(key, None)


def normalized(text):
    return " ".join(unicodedata.normalize("NFKC", text).casefold().split())


def record_question(data):
    text = str(data.get("text", "")).strip()
    if (
        not questions_enabled
        or not text
        or data.get("isImage")
        or not (
            data.get("integration") == "slido"
            or text.endswith(("?", "？"))
            or data.get("_question")
        )
    ):
        return
    message_id = data.get("message_id")
    canonical = normalized(text)
    for item in questions.values():
        if normalized(item["text"]) == canonical:
            if message_id:
                item["duplicates"].append(message_id)
            item["copies"] += 1
            return
    global questions_dropped
    if len(questions) >= QUESTIONS_MAX:
        oldest = next(
            (
                key
                for key, item in questions.items()
                if item["state"] == "answered" and not item["pinned"]
            ),
            None,
        )
        if oldest is None:
            questions_dropped += 1
            return
        del questions[oldest]
    key = uuid.uuid4().hex
    questions[key] = dict(
        id=key,
        origin=message_id,
        # Remember duplicate IDs for the same window as the operator live feed.
        duplicates=deque(maxlen=200),
        text=text[:500],
        state="open",
        pinned=False,
        copies=1,
        votes=set(),
        source=data.get("integration") or "web",
        created=time.time(),
    )


@serialized
def board():
    rows = []
    for q in questions.values():
        row = {k: v for k, v in q.items() if k not in ("origin", "duplicates", "votes")}
        rows.append(dict(row, votes=len(q["votes"])))
    return rows


def recall(message_id):
    """Forget the displayed wording and stop reusing its animation for repeats."""
    for key, repeat in list(_repeats.items()):
        if repeat[1] == message_id:
            del _repeats[key]
    for key, q in questions.items():
        if message_id == q["origin"] or message_id in q["duplicates"]:
            if spotlight == key:
                project()
            del questions[key]
            return


@serialized
def vote(key, voter):
    item = questions.get(key)
    if not questions_enabled or not item or item["state"] == "answered" or stopped() or rehearsing:
        return False
    if len(item["votes"]) >= 10000:
        return False
    item["votes"].add(hashlib.sha256(voter.encode()).digest()[:16])
    return True


def project(key=""):
    global spotlight
    spotlight = key
    ws_queue.enqueue_message({"type": "spotlight", "text": questions[key]["text"] if key else ""})


def edit_question(key, action, target):
    item = questions.get(key)
    if not questions_enabled or not item:
        raise ValueError("Unknown question")
    if action == "pin":
        item["pinned"] = not item["pinned"]
    elif action == "project" and not stopped() and not rehearsing:
        project("" if key == spotlight else key)
    elif action in ("answered", "later", "open"):
        item["state"] = action
        if action == "answered":
            item["pinned"] = False
            if spotlight == key:
                project()
    elif action == "merge" and target in questions and target != key:
        other = questions[target]
        other["copies"] += item["copies"]
        other["votes"].update(item["votes"])
        if spotlight == key:
            project(target)
        del questions[key]
    else:
        raise ValueError("Invalid action")


def stopped():
    return broadcast.get_state().get("stopped", False)


def expire(items):
    for item in items:
        broadcast.mark_pending_expired(item)


def cleared():
    if spotlight:
        project()
    _repeats.clear()
    onscreen_limiter.clear_active()


def discard(clear_screen=False):
    global generation
    generation += 1
    controls_changed()
    items = broadcast.drain_pending() + onscreen_limiter.discard(clear_screen)
    expire(items)
    _repeats.clear()
    if clear_screen:
        if spotlight:
            project()
        ws_queue.enqueue_message({"type": "clear"})
    return len(items)


def finish_session():
    global rehearsing, questions_enabled, questions_dropped
    from .mod_queue import mod_queue
    from .poll import poll_service

    broadcast.set_mode("standby")
    discard(True)
    mod_queue.clear()
    poll_service.end()
    poll_service.reset()
    questions.clear()
    questions_dropped = 0
    rehearsing = questions_enabled = False


def repeated(data):
    """Coalesce a short burst only while its original animation is on stage."""
    if not adaptive or data.get("isImage") or data.get("source") or data.get("integration"):
        return None
    key = (normalized(data["text"]), data.get("layout"))
    previous = _repeats.get(key)
    if previous and previous[0] > time.monotonic():
        record_question(data)
        previous[2] += 1
        ws_queue.enqueue_message({"type": "repeat", "target": previous[1], "count": previous[2]})
        return previous[1]
    return None


def forwarded(data):
    if questions_enabled and data.get("source") != "admin":
        record_question(data)
    if (
        adaptive
        and data.get("message_id")
        and not data.get("source")
        and not data.get("integration")
    ):
        key = (normalized(data["text"]), data.get("layout"))
        ttl = min(2, onscreen_limiter.estimate_duration_ms(data) / 1000)
        _repeats[key] = [time.monotonic() + ttl, data["message_id"], 1]
        _repeats.move_to_end(key)
        if len(_repeats) > 256:
            _repeats.popitem(last=False)


def sample_count():
    return delivery_tracking.confirmed(sample_id) if rehearsing and sample_id else None


@serialized
def status():
    return dict(
        confirmed=sample_count(),
        rehearsing=rehearsing,
        adaptive=adaptive,
        max_age=max_age,
        questions_enabled=questions_enabled,
        spotlight=spotlight,
        pending=onscreen_limiter.pressure(),
        questions=board() if questions_enabled else [],
        questions_max=QUESTIONS_MAX,
        questions_dropped=questions_dropped,
    )


def rehearse(count, text, size, color, effect):
    global sample_id
    if not rehearsing or stopped():
        raise ValueError("Start rehearsal first")
    if count not in (1, 10, 30, 50) or not 16 <= size <= 120:
        raise ValueError("Invalid sample size")
    for index in range(count):
        data = dict(
            text=f"{index+1} · {text}",
            nickname="TEST",
            color=color,
            layout="scroll",
            opacity=100,
            speed=2,
            size=size,
            message_id="test-" + uuid.uuid4().hex,
        )
        if effect:
            data["effectCss"] = dict(
                styleId="test-tilt",
                keyframes="@keyframes testTilt{50%{transform:rotate(2deg)}}",
                animation="testTilt 1.6s ease-in-out infinite",
            )
        if not index:
            sample_id = data["message_id"]
        delivery_tracking.begin(data)
        ws_queue.enqueue_message(data)
