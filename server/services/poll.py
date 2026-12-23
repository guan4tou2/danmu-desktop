"""Interactive Voting/Poll System

Admin creates polls, viewers vote by sending danmu matching option keys (A/B/C),
results shown live on overlay via WebSocket broadcast.

v5 (P0-1) — multi-question session.
A poll is now a session containing one or more ordered questions. Each
question carries its own options, optional image and time_limit. Audience
votes only target the current question. The legacy single-question shape
(``state.question`` / ``state.options``) is preserved on every status payload
so existing clients (overlay, WS pushes, /admin/poll/status callers) keep
working — those fields are derived from ``questions[current_index]``.
"""

import logging
import threading
import time
import uuid
from typing import Any, Dict, List, Optional

from . import ws_queue

logger = logging.getLogger(__name__)


def _new_id(prefix: str = "") -> str:
    return prefix + uuid.uuid4().hex[:8]


def _make_question(
    text: str,
    options: List[str],
    *,
    image_url: Optional[str] = None,
    time_limit_seconds: Optional[int] = None,
    order: int = 0,
) -> Dict[str, Any]:
    """Build a question dict with letter-keyed options."""
    return {
        "id": _new_id("q_"),
        "text": text,
        "options": [{"key": chr(65 + i), "text": opt, "count": 0} for i, opt in enumerate(options)],
        "image_url": image_url,
        "time_limit_seconds": time_limit_seconds,
        "order": order,
    }


# 倒數結束後再寬限這麼久才拒收：觀眾頁的倒數從收到題目那一刻起算，比伺服器
# 晚一個網路來回，最後一秒按下的票不該被當成逾時。
DEADLINE_GRACE_SECONDS = 1.5


class PollService:
    """Multi-question poll session manager.

    Internal state shape::

        {
            "poll_id": str,
            "questions": [question, ...],   # always non-empty when set
            "current_index": int,           # 0-based; -1 before start
            "active": bool,                 # True when a question accepts votes
            "started_at": float | None,
            "voters_per_question": {q_id: set(voter_id)},
        }
    """

    # 一場活動裡最多留幾份投票結果給場次封存。
    MAX_FINISHED = 50

    def __init__(self):
        self._lock = threading.Lock()
        self._poll: Optional[Dict[str, Any]] = None
        # 被換掉或重設的投票結果，等場次結束時封存（2026-12-24）。原本結果只存在
        # 後台分頁的記憶體裡，重新整理或結束場次就沒了。
        self._finished: List[Dict[str, Any]] = []

    def _shelve_locked(self) -> None:
        """Keep the results of the poll about to be replaced, if it ever ran."""
        poll = self._poll
        if not poll or not poll.get("started_at"):
            return
        self._finished.append(
            {
                "poll_id": poll["poll_id"],
                "title": poll.get("title"),
                "started_at": poll.get("started_at"),
                "ended_at": poll.get("ended_at") or time.time(),
                "questions": [
                    {
                        "text": q["text"],
                        "total_votes": sum(o["count"] for o in q["options"]),
                        "options": [
                            {"key": o["key"], "text": o["text"], "count": o["count"]}
                            for o in q["options"]
                        ],
                    }
                    for q in poll["questions"]
                ],
            }
        )
        del self._finished[: -self.MAX_FINISHED]

    def take_finished(self) -> List[Dict[str, Any]]:
        """Results of every poll that ran since the last call, oldest first."""
        with self._lock:
            done, self._finished = self._finished, []
            return done

    # ─── Convenience accessors ──────────────────────────────────────────────

    @property
    def state(self) -> str:
        with self._lock:
            return self._derive_state_locked()

    def _derive_state_locked(self) -> str:
        if not self._poll:
            return "idle"
        if self._poll["active"]:
            return "active"
        # Either not yet started (current_index == -1) or all questions ended.
        return "ended"

    def _current_question_locked(self) -> Optional[Dict[str, Any]]:
        if not self._poll:
            return None
        idx = self._poll["current_index"]
        if idx < 0 or idx >= len(self._poll["questions"]):
            return None
        return self._poll["questions"][idx]

    # ─── Creation paths ─────────────────────────────────────────────────────

    def create(self, question: str, options: List[str]) -> str:
        """Legacy single-question entry point.

        Builds a 1-question poll session and starts it immediately. Kept so
        existing callers (admin UI legacy path, /admin/poll/create with the
        old payload shape) don't need to change.
        """
        with self._lock:
            if self._poll and self._poll["active"]:
                raise ValueError("A poll is already active")
            self._shelve_locked()
            self._poll = self._build_session_locked([{"text": question, "options": list(options)}])
            self._poll["current_index"] = 0
            self._poll["active"] = True
            self._poll["started_at"] = time.time()
            self._poll["question_started_at"] = self._poll["started_at"]
            self._broadcast_locked()
            return self._poll["poll_id"]

    def create_session(
        self,
        questions: List[Dict[str, Any]],
        *,
        mode: str = "manual",
        default_duration_s: Optional[int] = None,
        title: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Create a multi-question poll session in 'pending' state.

        ``questions`` is a list of dicts ``{text, options, image_url?,
        time_limit_seconds?}``. The session is created but not started — call
        :meth:`start` to flip ``active=True`` and ``current_index=0``.

        Per design v4 brief P1 #1 (2026-05-18):
          * ``mode`` is ``"manual"`` (admin clicks 下一題) or ``"auto"``
            (frontend enforces per-question timer).
          * ``default_duration_s`` is the fallback ``time_limit_seconds``
            for questions that didn't specify their own.
          * ``title`` labels the session in admin UI (e.g. "本場討論").

        Returns the full status payload.
        """
        if not questions:
            raise ValueError("At least one question is required")
        if mode not in ("manual", "auto"):
            raise ValueError("mode must be 'manual' or 'auto'")
        if default_duration_s is not None and default_duration_s <= 0:
            raise ValueError("default_duration_s must be > 0")
        with self._lock:
            if self._poll and self._poll["active"]:
                raise ValueError("A poll is already active")
            self._shelve_locked()
            self._poll = self._build_session_locked(questions)
            # Stamp session-level metadata after build (build_session_locked
            # only fills per-question fields).
            self._poll["mode"] = mode
            self._poll["default_duration_s"] = default_duration_s
            self._poll["title"] = (title or "").strip() or None
            self._broadcast_locked()
            return self._get_status_locked()

    def _build_session_locked(self, questions: List[Dict[str, Any]]) -> Dict[str, Any]:
        poll_id = _new_id()
        built_questions: List[Dict[str, Any]] = []
        voters_per_question: Dict[str, set] = {}
        for idx, q in enumerate(questions):
            text = (q.get("text") or "").strip()
            options = q.get("options") or []
            if not text:
                raise ValueError(f"Question {idx + 1} is missing text")
            if not (2 <= len(options) <= 6):
                raise ValueError(f"Question {idx + 1} must have between 2 and 6 options")
            built = _make_question(
                text,
                [str(o).strip() for o in options],
                image_url=q.get("image_url"),
                time_limit_seconds=q.get("time_limit_seconds"),
                order=idx,
            )
            built_questions.append(built)
            voters_per_question[built["id"]] = set()
        return {
            "poll_id": poll_id,
            "questions": built_questions,
            "current_index": -1,
            "active": False,
            "started_at": None,
            "question_started_at": None,
            "ended_at": None,
            "voters_per_question": voters_per_question,
            "duplicate_attempts": {},
        }

    # ─── Lifecycle ──────────────────────────────────────────────────────────

    def start(self) -> Dict[str, Any]:
        """Move from pending → active on the first question.

        If already active, this is a no-op (returns current status). Used by
        the multi-question flow: create_session → start.
        """
        with self._lock:
            if not self._poll:
                raise ValueError("No poll session to start")
            if not self._poll["active"]:
                self._poll["current_index"] = 0
                self._poll["active"] = True
                self._poll["started_at"] = time.time()
                self._poll["question_started_at"] = self._poll["started_at"]
                self._broadcast_locked()
            return self._get_status_locked()

    def advance(self) -> Dict[str, Any]:
        """Advance to the next question, resetting its votes.

        Raises ``ValueError`` if there is no next question (presenter should
        call :meth:`end` instead). The freshly-uncovered question always has
        zero votes — design v2 spec: votes don't carry across questions.
        """
        with self._lock:
            if not self._poll:
                raise ValueError("No poll session")
            if not self._poll["active"]:
                raise ValueError("Poll is not active; call start() first")
            next_idx = self._poll["current_index"] + 1
            if next_idx >= len(self._poll["questions"]):
                raise ValueError("Already on the last question")
            # Reset votes on the upcoming question (defensive: the question is
            # freshly built so this is normally already a no-op, but it
            # matches the contract: advancing always exposes a clean slate).
            next_q = self._poll["questions"][next_idx]
            for opt in next_q["options"]:
                opt["count"] = 0
            self._poll["voters_per_question"][next_q["id"]] = set()
            self._poll["current_index"] = next_idx
            self._poll["question_started_at"] = time.time()
            self._broadcast_locked()
            return self._get_status_locked()

    def end(self):
        with self._lock:
            if self._poll and self._poll["active"]:
                self._poll["active"] = False
                self._poll["ended_at"] = time.time()
                self._broadcast_locked()

    def reset(self):
        with self._lock:
            self._shelve_locked()
            self._poll = None
            self._broadcast_clear_locked()

    # ─── Voting ─────────────────────────────────────────────────────────────

    def vote(
        self,
        option_key: str,
        voter_id: str,
        ip: Optional[str] = None,
        ip_cap: Optional[int] = None,
    ) -> bool:
        """Record a vote on the current question. Returns True if accepted.

        *ip* and *ip_cap* bound how many accepted votes one address can cast
        on one question, so clearing the voter cookie cannot stuff a poll.
        """
        with self._lock:
            current = self._current_question_locked()
            if not self._poll or not self._poll["active"] or current is None:
                return False
            if self._time_is_up_locked():
                return False
            voters = self._poll["voters_per_question"].setdefault(current["id"], set())
            per_ip = self._poll.setdefault("votes_per_ip", {}).setdefault(current["id"], {})
            if ip and ip_cap is not None and per_ip.get(ip, 0) >= ip_cap:
                return False
            if voter_id in voters:
                # Track duplicate attempts so the deep-dive KPI can surface
                # them per prototype admin-batch8.jsx:478 「重複指紋」 tile.
                attempts = self._poll.setdefault("duplicate_attempts", {})
                attempts[current["id"]] = attempts.get(current["id"], 0) + 1
                return False
            key_upper = option_key.upper()
            for opt in current["options"]:
                if opt["key"] == key_upper:
                    opt["count"] += 1
                    voters.add(voter_id)
                    if ip:
                        per_ip[ip] = per_ip.get(ip, 0) + 1
                    # 設計稿 08 · P1 的「投票時序 · 每 10 秒」折線圖需要知道
                    # 每一票是什麼時候進來的。只留時間，不留是誰投的——那條線
                    # 要回答的是「大家什麼時候在投」，不是「誰投了什麼」。
                    self._poll.setdefault("vote_times", []).append(time.time())
                    self._broadcast_locked()
                    return True
            return False

    def _deadline_locked(self) -> Optional[float]:
        """When the current question stops taking votes; None if it has no limit."""
        current = self._current_question_locked()
        started = self._poll.get("question_started_at") if self._poll else None
        if current is None or not started:
            return None
        # 只認題目自己的倒數。後台與觀眾頁都只照這個欄位顯示倒數；沒設的題目
        # 兩邊都寫「不限時」，伺服器也就不能替它截止。
        limit = current.get("time_limit_seconds")
        if not limit or limit <= 0:
            return None
        return started + float(limit)

    def _time_is_up_locked(self, now: Optional[float] = None) -> bool:
        deadline = self._deadline_locked()
        if deadline is None:
            return False
        return (now if now is not None else time.time()) > deadline + DEADLINE_GRACE_SECONDS

    def time_is_up(self) -> bool:
        """True when the current question has a time limit and it has passed.

        倒數原本只在後台分頁裡跑：主持人切走分頁或關掉後台，題目就一直收票，
        觀眾頁卻早就顯示時間到（2026-12-24）。現在由伺服器判定。
        """
        with self._lock:
            return bool(self._poll) and self._poll["active"] and self._time_is_up_locked()

    def get_option_keys(self) -> List[str]:
        """Valid letter keys for the current question (used by /fire intercept)."""
        with self._lock:
            current = self._current_question_locked()
            if not self._poll or not self._poll["active"] or current is None:
                return []
            return [opt["key"] for opt in current["options"]]

    # ─── Status / serialisation ────────────────────────────────────────────

    def get_status(self) -> Dict[str, Any]:
        with self._lock:
            return self._get_status_locked()

    def _get_status_locked(self) -> Dict[str, Any]:
        if not self._poll:
            return {"state": "idle"}
        questions_view = [self._serialize_question(q) for q in self._poll["questions"]]
        current = self._current_question_locked()
        # Legacy compatibility surface: the previous single-question payload
        # had top-level `question`, `options`, `total_votes`, `poll_id`. We
        # derive those from the current question so old viewers/overlays keep
        # working unchanged.
        if current is not None:
            current_view = self._serialize_question(current)
            legacy = {
                "question": current_view["text"],
                "options": current_view["options"],
                "total_votes": current_view["total_votes"],
            }
        else:
            # Pending (current_index == -1) or fully ended past the last q.
            first = questions_view[0] if questions_view else None
            legacy = {
                "question": first["text"] if first else "",
                "options": first["options"] if first else [],
                "total_votes": 0,
            }
        return {
            "poll_id": self._poll["poll_id"],
            "state": self._derive_state_locked(),
            "active": self._poll["active"],
            "current_index": self._poll["current_index"],
            "started_at": self._poll["started_at"],
            "question_started_at": self._poll.get("question_started_at"),
            "ended_at": self._poll.get("ended_at"),
            # 這一題的倒數已過（含寬限），伺服器不再收票。
            "voting_closed": bool(self._poll["active"] and self._time_is_up_locked()),
            "questions": questions_view,
            "question_count": len(questions_view),
            # Design v4 brief P1 #1 (2026-05-18) — session-level metadata.
            "vote_timeline": self._vote_timeline_locked(),
            "mode": self._poll.get("mode", "manual"),
            "default_duration_s": self._poll.get("default_duration_s"),
            "title": self._poll.get("title"),
            **legacy,
        }

    _TIMELINE_BUCKET_SEC = 10

    def _vote_timeline_locked(self) -> List[Dict[str, int]]:
        """Accepted votes bucketed into 10-second slots since the poll started.

        只在 admin 的 /admin/poll/status 出得去：/poll/public-status 是白名單
        組出來的，沒有列這個欄位（觀眾永遠看不到票數，時序也一樣）。
        """
        if not self._poll:
            return []
        started = self._poll.get("started_at")
        times = self._poll.get("vote_times") or []
        if not started or not times:
            return []
        buckets: Dict[int, int] = {}
        for t in times:
            idx = max(0, int((t - started) // self._TIMELINE_BUCKET_SEC))
            buckets[idx] = buckets.get(idx, 0) + 1
        if not buckets:
            return []
        last = max(buckets)
        return [
            {"t": i * self._TIMELINE_BUCKET_SEC, "n": buckets.get(i, 0)} for i in range(last + 1)
        ]

    def _serialize_question(self, q: Dict[str, Any]) -> Dict[str, Any]:
        total = sum(o["count"] for o in q["options"])
        attempts = (self._poll.get("duplicate_attempts") or {}) if self._poll else {}
        return {
            "id": q["id"],
            "text": q["text"],
            "image_url": q.get("image_url"),
            "time_limit_seconds": q.get("time_limit_seconds"),
            "order": q.get("order", 0),
            "total_votes": total,
            "duplicate_attempts": int(attempts.get(q["id"], 0)),
            "options": [
                {
                    "key": o["key"],
                    "text": o["text"],
                    "count": o["count"],
                    "percentage": (round(o["count"] / total * 100, 1) if total > 0 else 0),
                }
                for o in q["options"]
            ],
        }

    # ─── Image management (paths only — file I/O lives in the route) ───────

    def attach_image(self, poll_id: str, question_id: str, image_url: str) -> None:
        """Set ``image_url`` on a question. Raises if poll/question missing."""
        with self._lock:
            if not self._poll or self._poll["poll_id"] != poll_id:
                raise ValueError("Poll not found")
            for q in self._poll["questions"]:
                if q["id"] == question_id:
                    q["image_url"] = image_url
                    self._broadcast_locked()
                    return
            raise ValueError("Question not found")

    # ─── Broadcast plumbing ────────────────────────────────────────────────

    def active_overlay_snapshot(self) -> Optional[Dict[str, Any]]:
        """Give a joining screen only the current question, without replaying results."""
        with self._lock:
            current = self._current_question_locked()
            if not self._poll or not self._poll["active"] or current is None:
                return None
            question = self._serialize_question(current)
            return {
                "type": "poll_update",
                "state": "active",
                "current_index": self._poll["current_index"],
                "question_count": len(self._poll["questions"]),
                "question_started_at": self._poll.get("question_started_at"),
                "time_limit_seconds": question["time_limit_seconds"],
                "question": question["text"],
                "options": question["options"],
                "total_votes": question["total_votes"],
            }

    def rebroadcast(self) -> None:
        """Re-send the current poll state to every overlay.

        主持人可手動重播結果。中途加入的顯示層只會自動收到進行中的投票。
        """
        with self._lock:
            self._broadcast_locked()

    def _broadcast_locked(self):
        ws_queue.enqueue_message({"type": "poll_update", **self._get_status_locked()})

    def _broadcast_clear_locked(self):
        ws_queue.enqueue_message({"type": "poll_update", "state": "idle"})


# Module-level singleton
poll_service = PollService()
