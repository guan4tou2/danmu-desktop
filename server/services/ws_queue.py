import logging
import threading
from collections import deque
from typing import Any, Callable, Dict, List, Optional

_MAX_QUEUE_SIZE = 500  # 防止高負載下無限增長
_queue: deque = deque(maxlen=_MAX_QUEUE_SIZE)
_lock = threading.Lock()
_wakeup: Optional[Callable[[], None]] = None


def set_wakeup(callback: Optional[Callable[[], None]]) -> None:
    """One consumer owns the broadcast loop. Call only on empty → nonempty."""
    global _wakeup
    with _lock:
        _wakeup = callback


logger = logging.getLogger(__name__)


# 這個佇列的出口是**公開的** overlay WS：每個觀眾端與每個 OBS browser source
# 都連得到它。識別資訊不能從這裡出去。
#
# 收口放在這裡而不是各呼叫端，是因為 enqueue_message 有七個呼叫端
# （widgets / poll / replay / scheduler / messaging），只要有一個忘了剝就是外洩；
# 而「這個 payload 要送給公開 overlay」這件事只有這一層知道。
#
# 2026-09-08：原本剝指紋的地方在 `api.py` 的 `data.pop("fingerprint")`，位置太早
# ——admin 專用的 live_feed_buffer 吃的是同一個已經被 pop 過的 dict，於是訊息流
# 每一列的「封鎖此人」按鈕（gate 在 `if (d.fingerprint)`）從來沒有渲染出來過。
#
# "integration"（Slido 等）只給 admin 訊息流與紀錄看；overlay 不需要它。
_OVERLAY_PRIVATE_FIELDS = (
    "_question",
    "_generation",
    "fingerprint",
    "clientIp",
    "_delivery_status",
    "_broadcast_queued_at",
    "integration",
)


def enqueue_message(data: Dict[str, Any]) -> None:
    # Replay and scheduled items can arrive outside the regular submission path.
    if isinstance(data, dict) and data.get("text") and data.get("type") != "clear":
        from . import stage

        if stage.stopped() or (
            stage.rehearsing and not str(data.get("message_id")).startswith("test-")
        ):
            return
    if isinstance(data, dict) and any(k in data for k in _OVERLAY_PRIVATE_FIELDS):
        # 複製而不是就地刪：呼叫端（messaging._raw_forward）在這之後還要拿
        # 同一個 dict 餵 live-feed buffer，那邊需要指紋。
        data = {k: v for k, v in data.items() if k not in _OVERLAY_PRIVATE_FIELDS}
    with _lock:
        if len(_queue) >= _MAX_QUEUE_SIZE:
            logger.warning("Queue full (%d items); oldest message dropped.", _MAX_QUEUE_SIZE)
        wake = _wakeup if not _queue else None
        _queue.append(data)
    if wake:
        try:
            wake()
        except Exception:
            # The periodic maintenance pass still drains the queue.
            logger.warning("Could not notify WS broadcaster", exc_info=True)


def dequeue_all() -> List[Dict[str, Any]]:
    with _lock:
        messages = list(_queue)
        _queue.clear()
    return messages
