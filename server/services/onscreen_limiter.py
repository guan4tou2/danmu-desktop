"""Onscreen danmu limiter — gate the messaging chokepoint by max concurrent
danmu. Settings come from onscreen_config.

Supports two overflow modes:
  - drop: over cap → discard with {status: "dropped", reason: "full"}
  - queue: over cap → FIFO queue (cap=50, TTL=60s); released as slots free

One worker handles all animation deadlines and pending-message expiry.
When a slot opens, the next queue entry (if any) is released.
"""

import atexit
import heapq
import itertools
import logging
import math
import threading
import time
from collections import deque
from typing import Callable, Optional

from . import delivery_tracking, onscreen_config

logger = logging.getLogger(__name__)

# Network speeds are 0.5–3.0, matching overlay.js. Desktop converts this
# range to its local 1–10 scale at the WebSocket boundary.
_SCROLL_MIN_MS = 2000
_SCROLL_MAX_MS = 20000

QUEUE_MAX_SIZE = 50
QUEUE_TTL_SECONDS = 60

_changed = threading.Condition()
# Each heap entry is one live reservation. A local sequence distinguishes
# concurrent sends with identical deadlines, including late failures.
_sequence = itertools.count()
_deadlines: list[tuple[float, int]] = []
_queue: deque[tuple[float, dict, Callable]] = deque()
# When a message missed the screen because the screen was full: dropped in
# drop mode, refused by a full queue, or expired while waiting. The live page
# shows how many in the last minute, so the host notices before viewers say so.
LOST_WINDOW_SECONDS = 60
_lost: deque[float] = deque()
_sweep_thread: Optional[threading.Thread] = None


def _now() -> float:
    """Time source — tests monkeypatch this instead of time.monotonic globally."""
    return time.monotonic()


def estimate_duration_ms(data: dict) -> int:
    """Compute overlay animation duration so we can time slot release."""
    layout = data.get("layout", "scroll")
    if layout in ("top_fixed", "bottom_fixed", "float"):
        cfg = data.get("layoutConfig") or {}
        return int(cfg.get("duration", 4000 if layout == "float" else 3000))
    try:
        speed = float(data.get("speed", 1.0))
    except (TypeError, ValueError):
        speed = 1.0
    if not math.isfinite(speed):
        speed = 1.0
    speed = max(0.5, min(3.0, speed))
    return int(_SCROLL_MAX_MS - (speed - 0.5) * (_SCROLL_MAX_MS - _SCROLL_MIN_MS) / 2.5)


def _reserve(data: dict) -> tuple[float, int]:
    """Called under _changed. Wake the worker if its next deadline moved up."""
    slot = (_now() + estimate_duration_ms(data) / 1000, next(_sequence))
    heapq.heappush(_deadlines, slot)
    if slot == _deadlines[0]:
        _changed.notify()
    return slot


def _forward(slot, data, send_fn) -> bool:
    """Run the transport outside the lock and undo only this reservation on failure."""
    sent = False
    try:
        sent = send_fn(data)
        return sent
    finally:
        if not sent:
            with _changed:
                try:
                    _deadlines.remove(slot)
                except ValueError:
                    pass  # Already expired while the transport was running.
                else:
                    heapq.heapify(_deadlines)
                    _changed.notify()


def _sweep_expired() -> None:
    with _changed:
        now = _now()
        # A shorter expiry chosen mid-show can expire before the FIFO head.
        from . import broadcast

        for _ in range(len(_queue)):
            item = _queue.popleft()
            if item[0] <= now:
                broadcast.mark_pending_expired(item[1])
                _note_lost(now)
            else:
                _queue.append(item)


def _sweep_loop() -> None:
    while True:
        try:
            with _changed:
                if _sweep_thread is not threading.current_thread():
                    return
                now = _now()
                while _deadlines and _deadlines[0][0] <= now:
                    heapq.heappop(_deadlines)
                _sweep_expired()
                if not _queue:
                    _changed.wait(timeout=_deadlines[0][0] - now if _deadlines else None)
                    continue
                cap = _capacity(len(_queue), onscreen_config.get_state())
                if cap and len(_deadlines) >= cap:
                    _changed.wait(
                        timeout=min(_deadlines[0][0], min(item[0] for item in _queue)) - now
                    )
                    continue
                _, data, send_fn = _queue.popleft()
                slot = _reserve(data)
            # One consumer drains FIFO even when several sends fail in a row.
            _forward(slot, data, send_fn)
        except Exception:
            logger.exception("Onscreen deadline processing failed")
            time.sleep(0.1)


def _ensure_sweep_running() -> None:
    """Caller holds _changed so simultaneous first sends start only one worker."""
    global _sweep_thread
    if _sweep_thread is None or not _sweep_thread.is_alive():
        _sweep_thread = threading.Thread(target=_sweep_loop, daemon=True, name="onscreen-sweep")
        _sweep_thread.start()


def shutdown() -> None:
    """Stop the deadline worker. Tests + app shutdown."""
    global _sweep_thread
    with _changed:
        _sweep_thread = None
        _changed.notify_all()


atexit.register(shutdown)


def try_send(data: dict, send_fn: Callable[[dict], bool]) -> dict:
    """Attempt to forward `data` via `send_fn`. Returns a status dict.

    Statuses:
      {"status": "sent"}                               forwarded immediately
      {"status": "queued"}                             overflow mode=queue
      {"status": "dropped", "reason": "full"}          overflow mode=drop
      {"status": "dropped", "reason": "forward_failed"} send_fn returned False
      {"status": "rejected", "reason": "queue_full"}   queue at QUEUE_MAX_SIZE
    """
    cfg = onscreen_config.get_state()
    from . import stage

    mode = "queue" if stage.adaptive else cfg["overflow_mode"]

    with _changed:
        _ensure_sweep_running()
        if _queue:
            _sweep_expired()
        max_cap = _capacity(len(_queue), cfg)
        full = max_cap and len(_deadlines) >= max_cap
        if full and mode == "drop":
            _note_lost(_now())
            return {"status": "dropped", "reason": "full"}
        # Preserve FIFO when the operator raises the cap during a drain.
        if full or (mode == "queue" and _queue):
            if len(_queue) >= QUEUE_MAX_SIZE:
                _note_lost(_now())
                return {"status": "rejected", "reason": "queue_full"}
            delivery_tracking.queue_status(data.get("message_id"), "queued")
            _queue.append(
                (_now() + (stage.max_age if stage.adaptive else QUEUE_TTL_SECONDS), data, send_fn)
            )
            if len(_queue) == 1 or not full or _queue[-1][0] < _queue[0][0]:
                _changed.notify()
            return {"status": "queued"}
        slot = _reserve(data)

    if not _forward(slot, data, send_fn):
        return {"status": "dropped", "reason": "forward_failed"}
    return {"status": "sent"}


def get_state() -> dict:
    """Observability hook — admin dashboard reads this."""
    cfg = onscreen_config.get_state()
    with _changed:
        return {
            "in_flight": len(_deadlines),
            "queue_len": len(_queue),
            "max": cfg["max_onscreen_danmu"],
            "mode": cfg["overflow_mode"],
        }


def reset() -> None:
    """Clear all state + stop sweep. Test-only."""
    with _changed:
        shutdown()
        _deadlines.clear()
        _queue.clear()
        _lost.clear()


def clear_active():
    with _changed:
        _deadlines.clear()
        _changed.notify_all()


def discard(clear_screen=False):
    with _changed:
        items = [data for _, data, _ in _queue]
        _queue.clear()
        if clear_screen:
            _deadlines.clear()
        _changed.notify_all()
        return items


def has_waiting():
    with _changed:
        return bool(_queue)


def pressure():
    """Simulate queued jobs against current lane deadlines without reserving them."""
    with _changed:
        cfg = onscreen_config.get_state()
        cap = _capacity(len(_queue), cfg)
        now = _now()
        wait = expiring = 0
        if cap and _queue:
            # Simulate the same expiry-first FIFO as the worker. An expired job
            # never occupies a lane. Re-evaluate the adaptive cap as demand drops.
            active = [end for end, _ in _deadlines]
            heapq.heapify(active)
            waiting = list(_queue)
            at = now
            while waiting:
                while active and active[0] <= at:
                    heapq.heappop(active)
                remaining = [job for job in waiting if job[0] > at]
                expiring += len(waiting) - len(remaining)
                waiting = remaining
                if not waiting:
                    break
                if len(active) >= _capacity(len(waiting), cfg):
                    at = min(active[0], min(job[0] for job in waiting))
                    continue
                _, data, _ = waiting.pop(0)
                wait = at - now
                heapq.heappush(active, at + estimate_duration_ms(data) / 1000)
        return dict(
            count=len(_queue),
            seconds=math.ceil(wait),
            expiring=expiring,
            cap=cap,
            active=len(_deadlines),
            lost=_lost_recently(now),
            mode=cfg["overflow_mode"],
        )


def _note_lost(now: float) -> None:
    """Caller holds _changed."""
    _lost.append(now)
    while _lost and _lost[0] <= now - LOST_WINDOW_SECONDS:
        _lost.popleft()


def has_lost() -> bool:
    """Whether any message missed the screen in the last minute (SSE change key)."""
    with _changed:
        return _lost_recently(_now()) > 0


def _lost_recently(now: float) -> int:
    """Caller holds _changed."""
    while _lost and _lost[0] <= now - LOST_WINDOW_SECONDS:
        _lost.popleft()
    return len(_lost)


def _capacity(waiting, cfg):
    from . import stage

    cap = cfg["max_onscreen_danmu"]
    if stage.adaptive:
        # Keep large text readable. Never increase the operator's explicit limit.
        return min(cap or 20, 12 if waiting < 8 else 8)
    return cap
