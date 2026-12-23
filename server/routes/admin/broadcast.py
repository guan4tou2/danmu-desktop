"""Admin broadcast (LIVE / STANDBY) routes.

Endpoints:
  * ``GET  /admin/broadcast/status`` — return current state (login required)
  * ``POST /admin/broadcast/toggle`` — change mode (CSRF + login + rate-limit)
  * ``POST /admin/broadcast/send``   — admin pushes danmu (Slice 7, Gap 3)

When toggling back to LIVE from STANDBY, the queued messages drain to overlay
over ~2 seconds via a background thread so a flood of stored danmu doesn't
all fire at the same frame. Streamers asked for this — feels natural.
"""

import re
import uuid

from flask import current_app, request

from ...services import broadcast as broadcast_svc
from ...services import danmu_style, messaging, onscreen_limiter, session_service, stage
from ...services.security import rate_limit
from ...services.ws_state import get_ws_client_count
from . import _json_response, admin_bp, require_csrf, require_login, sanitize_log_string


@admin_bp.route("/broadcast/status", methods=["GET"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_login
@stage.serialized
def broadcast_status():
    """Return current broadcast state (mode + started_at + counters + queue size + session)."""
    state = broadcast_svc.get_state()
    state["overlay_count"] = get_ws_client_count()
    # Attach session status so the broadcast page can show session-aware UI.
    try:
        from ...services import session_service

        state["session"] = session_service.get_state()
    except Exception:
        state["session"] = None
    # `started_at` is unix seconds (float) or None — frontend expects ms-style
    # comparison, but JSON-serialised seconds is fine for the JS Date wrapper.
    state["stage"] = stage.status()
    state["control_version"] = stage.control_version
    return _json_response(state)


@admin_bp.route("/broadcast/toggle", methods=["POST"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_csrf
@require_login
@stage.guarded
def broadcast_toggle():
    """Switch broadcast mode. Body: ``{"mode": "live" | "standby"}``."""
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return _json_response({"error": "Body must be a JSON object"}, 400)

    mode = payload.get("mode")
    if mode not in broadcast_svc.VALID_MODES:
        return _json_response(
            {"error": f"mode must be one of {list(broadcast_svc.VALID_MODES)}"}, 400
        )

    prev_state = broadcast_svc.get_state()
    if stage.rehearsing or (payload.get("expected") and payload["expected"] != prev_state["mode"]):
        return _json_response({"error": "Display changed"}, 409)
    if mode == "live":
        if stage.stopped() and payload.get("resume") is not True:
            return _json_response({"error": "Resume explicitly"}, 409)
        if payload.get("discard") is True:
            stage.discard()
        if stage.stopped():
            broadcast_svc.emergency(False)
    new_state = messaging.set_broadcast_mode(mode)
    current_app.logger.info(
        "Broadcast mode: %s → %s",
        sanitize_log_string(prev_state.get("mode") or "?"),
        sanitize_log_string(mode),
    )
    try:
        from ...services import audit_log

        audit_log.append(
            "broadcast",
            "mode_changed",
            actor="admin",
            meta={"from": prev_state.get("mode"), "to": mode},
        )
    except Exception:
        current_app.logger.warning(
            "audit_log.append failed for broadcast/mode_changed", exc_info=True
        )

    return _json_response(
        {
            **new_state,
            "control_version": stage.control_version,
            "queue_size": broadcast_svc.queue_size(),
        }
    )


# Slice 7 — Gap 3 from docs/backend-prep-2026-05-04.md.
# Admin-side danmu push. Bypasses rate-limit + filter (admin is trusted)
# AND the broadcast LIVE/STANDBY gate (admin pushes are always live —
# they don't queue during STANDBY because that's the operator speaking).
# Marks payload with `source: "admin"` so overlay can style differently.
@admin_bp.route("/broadcast/send", methods=["POST"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_csrf
@require_login
@stage.guarded
def broadcast_send():
    """Admin pushes a danmu directly to overlay.

    Body: ``{"text": str, "color"?: str, "size"?: int, "speed"?: int,
             "opacity"?: int, "layout"?: str}``

    Validation: text 1–500 chars, no control chars. Optional style params
    are passed through; overlay applies its defaults for missing fields.
    """
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return _json_response({"error": "Body must be a JSON object"}, 400)

    text = payload.get("text")
    if not isinstance(text, str):
        return _json_response({"error": "text is required (string)"}, 400)
    text = text.strip()
    if not text:
        return _json_response({"error": "text must be non-empty"}, 400)
    if len(text) > 500:
        return _json_response({"error": "text must be ≤ 500 characters"}, 400)
    # Reject ASCII control chars (newlines OK — overlay treats them as space).
    if any(ord(c) < 32 and c not in "\n\t" for c in text):
        return _json_response({"error": "text contains invalid control characters"}, 400)

    data = {
        "text": text,
        "source": "admin",
        "message_id": uuid.uuid4().hex,
        "localOnly": payload.get("localOnly") is True,
        "nickname": "ADMIN",
    }
    # Optional style passthroughs — overlay validates again client-side.
    for k in ("color", "size", "speed", "opacity", "layout", "fontfamily"):
        if k in payload:
            data[k] = payload[k]
    # 沒指定顏色／字型時用使用中主題的覆寫（沒有覆寫就什麼都不加）。
    danmu_style.apply_theme_defaults(data)

    # bypass_broadcast_gate=True so the message hits overlay even when the
    # broadcast is in STANDBY — admin pushes are operator messages, not
    # audience traffic to be queued.
    if stage.stopped() or stage.rehearsing:
        return _json_response({"error": "Display stopped"}, 409)
    forward_result = messaging.forward_to_ws_server(data, bypass_broadcast_gate=True)
    if forward_result.get("status") not in ("sent", "queued"):
        return _json_response({"error": "Forward to overlay failed"}, 502)

    from ...services.history import danmu_history

    if danmu_history:
        danmu_history.add({**data, "status": data.get("_delivery_status", "forwarded")})
    current_app.logger.info(
        "Admin broadcast sent: text='%s' (%d chars)",
        sanitize_log_string(text[:80]),
        len(text),
    )
    try:
        from ...services import audit_log

        audit_log.append(
            "broadcast",
            "admin_sent",
            actor="admin",
            meta={"text_preview": text[:120], "len": len(text)},
        )
    except Exception:
        current_app.logger.warning(
            "audit_log.append failed for broadcast/admin_sent", exc_info=True
        )

    return _json_response({"sent": True, "text": text, "source": "admin"})


@admin_bp.route("/broadcast/events")
@require_login
def broadcast_events():
    """Short-lived stream of invalidations only. Fetch details with normal auth."""
    from flask import Response
    from gevent import sleep

    def changes():
        last = None
        for tick in range(240):
            state = broadcast_svc.get_state()
            key = (
                stage.control_version,
                state["mode"],
                state.get("stopped"),
                bool(state["queue_size"]),
                onscreen_limiter.has_waiting(),
                # 開始有訊息沒上螢幕時立刻通知，控制台的提醒不必等 30 秒的輪詢。
                onscreen_limiter.has_lost(),
                stage.rehearsing,
                stage.questions_enabled,
                stage.adaptive,
                stage.spotlight,
                len(stage.questions),
                stage.questions_dropped,
                session_service.get_state().get("id"),
                get_ws_client_count(),
                stage.sample_count(),
                stage.max_age,
            )
            if last != key:
                yield "data: refresh\n\n"
                last = key
            elif tick % 40 == 0:
                yield ": keepalive\n\n"
            sleep(0.25)

    return Response(
        changes(),
        mimetype="text/event-stream",
        headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"},
    )


@admin_bp.route("/broadcast/control", methods=["POST"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_csrf
@require_login
@stage.guarded
def control():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return _json_response({"error": "Invalid request"}, 400)
    action = payload.get("action")
    try:
        if action == "discard":
            stage.discard()
        elif action == "stop":
            from ...services.mod_queue import mod_queue
            from ...services.poll import poll_service

            broadcast_svc.emergency(True)
            stage.rehearsing = False
            stage.discard(True)
            mod_queue.clear()
            poll_service.reset()
        elif action == "rehearse":
            if (
                session_service.get_state()["status"] == "live"
                or stage.stopped()
                or not get_ws_client_count()
            ):
                return _json_response({"error": "Check session and displays"}, 409)
            messaging.set_broadcast_mode("standby")
            stage.sample_id = None
            stage.rehearsing = True
            stage.ws_queue.enqueue_message({"type": "clear"})
        elif action == "sample":
            color = str(payload.get("color", "")).lstrip("#")
            if not re.fullmatch("[a-fA-F0-9]{6}", color):
                raise ValueError("Invalid color")
            stage.rehearse(
                int(payload["count"]),
                str(payload["text"])[:120],
                int(payload["size"]),
                color,
                payload.get("effect") is True,
            )
        elif action == "finish" and stage.rehearsing:
            stage.controls_changed()
            stage.rehearsing = False
            stage.ws_queue.enqueue_message({"type": "clear"})
        elif action == "density":
            age = int(payload["seconds"])
            if not 5 <= age <= 60:
                raise ValueError("Invalid expiry")
            stage.adaptive = payload.get("enabled") is True
            stage.max_age = age
        elif action == "questions":
            stage.questions_enabled = payload.get("enabled") is True
            if not stage.questions_enabled and stage.spotlight:
                stage.project()
        elif action == "question":
            stage.edit_question(
                str(payload["id"]), payload.get("operation"), str(payload.get("target", ""))
            )
        else:
            raise ValueError("Unknown control")
    except (KeyError, ValueError, TypeError, OverflowError):
        return _json_response({"error": "Invalid operation"}, 400)
    return _json_response({"ok": True})
