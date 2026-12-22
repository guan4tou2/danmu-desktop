"""Danmu Scheduling Service

Schedule recurring danmu messages that cycle through a list in round-robin order.
Each job runs on a non-blocking threading.Timer chain.

Jobs persist to ``runtime/scheduler_jobs.json`` so a restart does not silently
drop them: ``restore()`` (called once from ``app.main``) re-arms active jobs and
keeps paused ones paused. ``shutdown()`` only stops timers in this process and
never touches the file — the test fixtures and factory reset call it, and a
factory reset removes the file itself.
"""

import json
import logging
import math
import threading
import time
import uuid
from typing import Any, Dict, List, Optional

from flask import current_app, has_app_context

from .json_state import JsonState

logger = logging.getLogger(__name__)

_JOB_FIELDS = (
    "id",
    "messages",
    "interval_sec",
    "repeat_count",
    "current_index",
    "remaining",
    "state",
    "created_at",
    "next_run_at",
)


def _normalize(raw: Any) -> Dict[str, Any]:
    """Keep only well-formed jobs; one bad row must not drop the rest."""
    if not isinstance(raw, dict):
        raise ValueError("scheduler state must be an object")
    jobs = []
    for job in raw.get("jobs") or []:
        try:
            if not isinstance(job, dict) or job.get("state") not in ("active", "paused"):
                continue
            messages = job.get("messages")
            if not isinstance(messages, list) or not messages:
                continue
            interval = float(job["interval_sec"])
            if interval <= 0:
                continue
            row = {k: job.get(k) for k in _JOB_FIELDS}
            row["id"] = str(job["id"])
            row["interval_sec"] = interval
            row["repeat_count"] = int(job["repeat_count"])
            row["remaining"] = int(job["remaining"])
            row["current_index"] = int(job.get("current_index") or 0) % len(messages)
            if row["next_run_at"] is not None:
                row["next_run_at"] = float(row["next_run_at"])
                if not math.isfinite(row["next_run_at"]):
                    continue
            jobs.append(row)
        except (KeyError, TypeError, ValueError):
            continue
    return {"jobs": jobs}


# 重啟後補送錯過的那一次之前等多久（秒）。
CATCH_UP_DELAY_SEC = 10.0

_state = JsonState("scheduler_jobs.json", default=lambda: {"jobs": []}, normalize=_normalize)


class SchedulerService:
    def __init__(self, max_jobs: int = 20):
        self._lock = threading.Lock()
        self._jobs: Dict[str, Dict[str, Any]] = {}
        self._timers: Dict[str, threading.Timer] = {}
        self._max_jobs = max_jobs
        # 排程在背景執行緒送出，沒有 request context；主題字型的 payload 要組
        # /user_fonts 的網址，所以建立工作時（admin 請求內）記下 app。
        self._app = None

    def create(
        self,
        messages: List[Dict[str, Any]],
        interval_sec: float,
        repeat_count: int = -1,
        start_delay: float = 0,
    ) -> str:
        """Create a scheduled job. Returns job_id.

        Args:
            messages: List of message dicts, each with text and optional
                      color/size/speed/opacity keys.
            interval_sec: Seconds between each message send.
            repeat_count: Total number of messages to send. -1 for infinite.
            start_delay: Seconds to wait before sending the first message.

        Raises:
            ValueError: If parameters are invalid or job limit reached.
        """
        if not messages:
            raise ValueError("messages must be a non-empty list")
        if interval_sec <= 0:
            raise ValueError("interval_sec must be positive")
        if repeat_count < -1 or repeat_count == 0:
            raise ValueError("repeat_count must be -1 (infinite) or a positive integer")
        if start_delay < 0:
            raise ValueError("start_delay must be non-negative")
        if has_app_context():
            self._app = current_app._get_current_object()

        with self._lock:
            active_count = sum(1 for j in self._jobs.values() if j["state"] != "cancelled")
            if active_count >= self._max_jobs:
                raise ValueError(
                    f"Job limit reached ({self._max_jobs}). "
                    "Cancel existing jobs before creating new ones."
                )

            job_id = uuid.uuid4().hex[:8]
            now = time.time()
            self._jobs[job_id] = {
                "id": job_id,
                "messages": messages,
                "interval_sec": interval_sec,
                "repeat_count": repeat_count,
                "current_index": 0,
                "remaining": repeat_count,
                "state": "active",
                "created_at": now,
                "next_run_at": now + start_delay,
            }

            self._arm(job_id, start_delay)

            logger.info(
                "Scheduler job %s created: %d message(s), interval=%.1fs, repeat=%s",
                job_id,
                len(messages),
                interval_sec,
                "infinite" if repeat_count == -1 else repeat_count,
            )
            self._save()
            return job_id

    def cancel(self, job_id: str) -> bool:
        """Cancel a job. Returns True if the job was found and cancelled."""
        with self._lock:
            job = self._jobs.get(job_id)
            if not job or job["state"] == "cancelled":
                return False
            job["state"] = "cancelled"
            self._cancel_timer(job_id)
            logger.info("Scheduler job %s cancelled", job_id)
            self._save()
            return True

    def pause(self, job_id: str) -> bool:
        """Pause an active job. Returns True if successful."""
        with self._lock:
            job = self._jobs.get(job_id)
            if not job or job["state"] != "active":
                return False
            job["state"] = "paused"
            self._cancel_timer(job_id)
            logger.info("Scheduler job %s paused", job_id)
            self._save()
            return True

    def resume(self, job_id: str) -> bool:
        """Resume a paused job. Returns True if successful."""
        with self._lock:
            job = self._jobs.get(job_id)
            if not job or job["state"] != "paused":
                return False
            job["state"] = "active"
            job["next_run_at"] = time.time() + job["interval_sec"]
            self._arm(job_id, job["interval_sec"])
            logger.info("Scheduler job %s resumed", job_id)
            self._save()
            return True

    def list_jobs(self) -> List[Dict[str, Any]]:
        """Return a list of all non-cancelled jobs with their status."""
        with self._lock:
            return [
                {
                    "id": job["id"],
                    "messages": job["messages"],
                    "interval_sec": job["interval_sec"],
                    "repeat_count": job["repeat_count"],
                    "remaining": job["remaining"],
                    "current_index": job["current_index"],
                    "state": job["state"],
                    "created_at": job["created_at"],
                    "next_run_at": job.get("next_run_at"),
                }
                for job in self._jobs.values()
                if job["state"] != "cancelled"
            ]

    def restore(self, app=None) -> int:
        """Re-arm jobs saved by a previous process. Returns how many were loaded.

        An active job whose next send fell while the server was down sends
        once right away, then keeps its interval — missed sends are not
        replayed. Jobs already in memory are left alone, so calling this twice
        does not double-schedule.
        """
        if app is not None:
            self._app = app
        with self._lock:
            loaded = self._load_saved_locked()
        if loaded:
            logger.info("Scheduler restored %d job(s) from disk", loaded)
        return loaded

    def _load_saved_locked(self) -> int:
        loaded = 0
        now = time.time()
        for row in _state.get()["jobs"]:
            job_id = row["id"]
            if job_id in self._jobs and self._jobs[job_id]["state"] != "cancelled":
                continue
            job = dict(row)
            self._jobs[job_id] = job
            loaded += 1
            if job["state"] == "active":
                due = float(job.get("next_run_at") or now)
                # 錯過的那一次延後一點再送：重啟後投影端要幾秒才連回來。
                # 仍是盡力而為——那時還沒有投影端連上，訊息就沒人收到。
                delay = max(0.0, due - now) if due > now else CATCH_UP_DELAY_SEC
                job["next_run_at"] = now + delay
                self._arm(job_id, delay)
        return loaded

    def restore_file(self, data: bytes) -> int:
        """Replace the saved jobs with a backup's file and run those instead.

        Backup restore hands the file here instead of writing it: a running
        job saves the whole live list on every send, so a file written behind
        the scheduler's back would be overwritten before the next restart.
        Content is checked first (ValueError); if the write fails (OSError)
        the current jobs keep running.
        """
        parsed = json.loads(data.decode("utf-8"))
        _normalize(parsed)  # refuse bad content before stopping anything
        with self._lock:
            for job_id in list(self._timers):
                self._cancel_timer(job_id)
            previous = self._jobs
            self._jobs = {}
            try:
                _state.replace(lambda: parsed)
            except OSError:
                self._jobs = previous
                for job_id, job in previous.items():
                    if job["state"] == "active":
                        self._arm(
                            job_id, max(0.0, float(job.get("next_run_at") or 0) - time.time())
                        )
                raise
            loaded = self._load_saved_locked()
        logger.info("Scheduler loaded %d job(s) from a restored backup", loaded)
        return loaded

    def stop_for_reset(self) -> None:
        """Factory reset: stop every timer and forget the jobs before the
        runtime files are deleted, so no send can write the file back."""
        with self._lock:
            for job_id in list(self._timers):
                self._cancel_timer(job_id)
            self._jobs.clear()
            _state.reload()

    def reset_for_tests(self, path=None) -> None:
        self.shutdown()
        with self._lock:
            self._jobs.clear()
        _state.reset_for_tests(path)

    def shutdown(self):
        """Cancel all timers in this process. Does not touch the saved jobs."""
        with self._lock:
            for job_id in list(self._timers):
                self._cancel_timer(job_id)
            for job in self._jobs.values():
                if job["state"] != "cancelled":
                    job["state"] = "cancelled"
            logger.info("Scheduler shutdown: all jobs cancelled")

    # -- internal ----------------------------------------------------------

    def _arm(self, job_id: str, delay: float):
        """Start the timer for a job's next send. Must be called with lock held."""
        timer = threading.Timer(delay, self._run_job, args=(job_id,))
        timer.daemon = True
        self._timers[job_id] = timer
        timer.start()

    def _save(self) -> Optional[Dict[str, Any]]:
        """Write live (non-cancelled) jobs to disk. Must be called with lock held."""
        jobs = [
            {k: job.get(k) for k in _JOB_FIELDS}
            for job in self._jobs.values()
            if job["state"] != "cancelled"
        ]
        try:
            return _state.update({"jobs": jobs})
        except ValueError as exc:  # pragma: no cover — rows come from create()
            logger.warning("Scheduler could not save jobs: %s", exc)
            return None

    def _cancel_timer(self, job_id: str):
        """Cancel and remove the timer for a job. Must be called with lock held."""
        timer = self._timers.pop(job_id, None)
        if timer is not None:
            timer.cancel()

    def _run_job(self, job_id: str):
        """Timer callback: send one message, then schedule the next iteration."""
        with self._lock:
            job = self._jobs.get(job_id)
            if not job or job["state"] != "active":
                return

            # Pick the current message (round-robin)
            msg = job["messages"][job["current_index"] % len(job["messages"])]
            job["current_index"] = (job["current_index"] + 1) % len(job["messages"])

            # Track remaining sends
            if job["remaining"] > 0:
                job["remaining"] -= 1

            finished = job["remaining"] == 0
            interval = job["interval_sec"]

        # Send outside the lock to avoid holding it during I/O
        self._send_message(msg, self._app)

        with self._lock:
            job = self._jobs.get(job_id)
            if not job or job["state"] != "active":
                return

            if finished:
                job["state"] = "cancelled"
                job["next_run_at"] = None
                logger.info("Scheduler job %s completed all repeats", job_id)
                self._save()
                return

            # Schedule next fire
            job["next_run_at"] = time.time() + interval
            self._arm(job_id, interval)
            self._save()

    @staticmethod
    def _send_message(msg: Dict[str, Any], app=None):
        """Send a single danmu message via the ws queue."""
        try:
            from . import danmu_style, ws_queue

            data: Dict[str, Any] = {"text": msg.get("text", "")}
            for key in ("color", "size", "speed", "opacity"):
                if key in msg:
                    data[key] = msg[key]
            # 沒指定顏色／字型時用使用中主題的覆寫（沒有覆寫就什麼都不加）
            danmu_style.apply_theme_defaults(data, app=app)
            ws_queue.enqueue_message(data)
        except Exception:
            logger.exception("Scheduler failed to send message")


# Module-level singleton
scheduler_service = SchedulerService()
