"""Admin decisions on messages held by a review rule.

Approving a message, individually or in bulk, submits it to the overlay
under the current broadcast and on-screen limits.

Endpoints:
    GET  /admin/modqueue/list             → { pending, approved, rejected, stats }
    POST /admin/modqueue/approve {id}     → { ok }
    POST /admin/modqueue/reject  {id, reason?} → { ok }
    POST /admin/modqueue/bulk    {action, severity?} → { applied: N }

"""

import uuid

from flask import current_app, request

from ...services import danmu_style, messaging, stage, viewer_images
from ...services.mod_queue import mod_queue
from ...services.security import rate_limit
from . import _json_response, admin_bp, require_csrf, require_login


def _normalize_id(payload):
    if not isinstance(payload, dict):
        return None
    raw = payload.get("id")
    if raw in (None, ""):
        return None
    return str(raw)[:64]


@admin_bp.route("/modqueue/list", methods=["GET"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_login
@stage.serialized
def modqueue_list():
    # Lazy-start the auto-reject reaper on first poll — keeps startup
    # cheap when no admin ever opens the queue.
    mod_queue.start_reaper()
    return _json_response({**mod_queue.snapshot(), "control_version": stage.control_version})


def _forward_approved(resolved):
    # Approved → forward the original message to overlay. bypass the
    # filter pipeline since admin already decided.
    try:
        forwarded = {
            "text": resolved.get("text") or resolved.get("content") or "",
            "nickname": resolved.get("nick") or "",
            "fingerprint": resolved.get("fp") or "",
            "source": "admin_approved",
            "message_id": (resolved.get("meta") or {}).get("message_id") or uuid.uuid4().hex,
            # Keep the original integration (e.g. a Slido question held by
            # a review rule) so the feed still labels it after approval.
            "integration": resolved.get("integration") or "",
        }
        if (resolved.get("meta") or {}).get("question"):
            forwarded["_question"] = True
        # 審核佇列在 /fire 的圖片檢查之前就把訊息收下了，這裡補上同一道政策：
        # 合格的外部圖片標成圖片，不合格的中和成文字（舊版顯示端也不會轉成圖）。
        viewer_images.apply_to_resend(forwarded, request.host_url)
        # 佇列只存了文字，觀眾當時的顏色／字型已經不在；使用中主題的覆寫
        # 有值時照樣補上（沒有覆寫時不加任何欄位，payload 與以前相同）。
        danmu_style.apply_theme_defaults(forwarded)
        result = messaging.forward_to_ws_server(forwarded, bypass_broadcast_gate=False) or {}
    except Exception:
        current_app.logger.exception("modqueue approve forward failed")
        result = {}
    if result.get("status") not in ("sent", "queued"):
        mod_queue.restore_pending(resolved)
        return False
    # Record only accepted messages. A history failure must never trigger a resend.
    from ..api import _record_history_if_enabled

    try:
        _record_history_if_enabled(
            forwarded,
            forwarded["fingerprint"],
            "",
            status="queued" if result["status"] == "queued" else "forwarded",
        )
    except Exception:
        current_app.logger.exception("modqueue history write failed")
    return True


@admin_bp.route("/modqueue/approve", methods=["POST"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_csrf
@require_login
@stage.serialized
def modqueue_approve():
    payload = request.get_json(silent=True) or {}
    qid = _normalize_id(payload)
    if not qid:
        return _json_response({"error": "id required"}, 400)
    resolved = mod_queue.approve(qid)
    if resolved is None:
        return _json_response({"error": "not found"}, 404)
    if not _forward_approved(resolved):
        return _json_response({"error": "Forward failed, still pending"}, 503)
    return _json_response({"ok": True, "id": qid})


@admin_bp.route("/modqueue/reject", methods=["POST"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_csrf
@require_login
def modqueue_reject():
    payload = request.get_json(silent=True) or {}
    qid = _normalize_id(payload)
    if not qid:
        return _json_response({"error": "id required"}, 400)
    resolved = mod_queue.reject(qid)
    if resolved is None:
        return _json_response({"error": "not found"}, 404)
    return _json_response({"ok": True, "id": qid})


@admin_bp.route("/modqueue/bulk", methods=["POST"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_csrf
@require_login
@stage.guarded
def modqueue_bulk():
    payload = request.get_json(silent=True) or {}
    action = str(payload.get("action") or "").lower()
    severity = str(payload.get("severity") or "").lower()
    if action not in ("approve", "reject"):
        return _json_response({"error": "action must be approve|reject"}, 400)
    if severity not in ("low", "medium", "high", ""):
        return _json_response({"error": "severity must be low|medium|high"}, 400)
    applied = mod_queue.bulk(action, severity=severity or None, on_approve=_forward_approved)
    return _json_response({"ok": True, "applied": applied})


# Test/dev-only seed helper. Not registered when DEBUG is False.
@admin_bp.route("/modqueue/_seed", methods=["POST"])
@require_csrf
@require_login
def modqueue_seed():
    """Inject sample pending items for design / preview verification."""
    if not current_app.config.get("DEBUG"):
        return _json_response({"error": "debug-only"}, 403)
    samples = [
        (
            "快加我 Line: scam_king 🎁 免費禮物等你拿！",
            "dd4a21",
            "訪客9988",
            "REGEX · 加.*line",
            "加.*line",
            "high",
        ),
        (
            "CHECK OUT https://t.me/spam_channel 免費看片",
            "71a2e3",
            "訪客0712",
            "REGEX · t.me",
            "t.me",
            "high",
        ),
        ("選舉投票給三號比較好", "2b1100", "kevin", "REGEX · 選舉|投票給", "選舉|投票給", "medium"),
        ("🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥", "33aa44", "訪客3344", "FILTER · emoji-only", "emoji-only", "low"),
    ]
    ids = []
    for text, fp, nick, rule, pat, sev in samples:
        ids.append(
            mod_queue.enqueue(
                text,
                fingerprint=fp,
                nickname=nick,
                rule_name=rule,
                pattern=pat,
                severity=sev,
            )
        )
    return _json_response({"ok": True, "ids": ids})
