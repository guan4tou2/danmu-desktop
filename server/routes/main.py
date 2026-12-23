import hmac
import time

from flask import (
    Blueprint,
    current_app,
    flash,
    jsonify,
    redirect,
    render_template,
    request,
    session,
    url_for,
)

from ..config import save_runtime_hash
from ..services import danmu_style, event_logo
from ..services.admin_session import start_admin_session
from ..services.security import (
    charge_login_failure,
    hash_password,
    issue_csrf_token,
    limit_public_body,
    login_failure_guard,
    rate_limit,
    require_csrf,
    verify_password,
)
from ..services.settings import get_options
from ..services.viewer_colors import DEFAULT_COLOR_PRESETS, allows_color_picker, get_color_palette
from ..utils import json_response as _json_response
from ..utils import sanitize_log_string

main_bp = Blueprint("main", __name__)


@main_bp.get("/static/NotoSansTC-Regular.otf")
def legacy_bundled_font():
    """Keep bookmarks and older cached font catalogs working."""
    return redirect(url_for("static", filename="NotoSansTC-Regular.woff2"), code=308)


@main_bp.route("/polls/media/<path:rel_path>")
def poll_media(rel_path: str):
    """Serve uploaded poll question images.

    Path-traversal-guarded; the writer/validator lives in
    :mod:`server.routes.admin.poll` so all bytes-on-disk concerns share one
    code path.
    """
    from .admin.poll import _safe_send_poll_media

    return _safe_send_poll_media(rel_path)


@main_bp.route("/event-logo")
def audience_logo():
    return event_logo.serve()


@main_bp.route("/")
def index():
    from ..services.ws_state import get_ws_client_count

    options = get_options()
    defaults = danmu_style.effective_defaults(options)
    return render_template(
        "index.html",
        has_event_logo=event_logo.current() is not None,
        options=options,
        color_presets=DEFAULT_COLOR_PRESETS,
        color_palette=get_color_palette(options),
        color_picker_allowed=allows_color_picker(options),
        # 觀眾什麼都沒選時實際會用的顏色與字型——使用中主題的覆寫有效時就是
        # 主題值（danmu_style.resolve，與 /fire 同一份優先序）。
        selected_color=defaults["Color"]["value"],
        style_defaults=defaults,
        # 首次繪製就知道大螢幕有沒有連上：沒連上時送出列收起來，
        # 不等第一次輪詢才收，避免載入時版面跳一下。
        screen_off=get_ws_client_count() <= 0,
    )


@main_bp.route("/overlay")
def overlay():
    """OBS Browser Source overlay page."""
    # Read live auth state (admin UI can flip it without restart) instead of
    # the Config snapshot captured at app boot.
    from ..services import qr, ws_auth

    auth = ws_auth.get_state()
    ws_token = auth["token"] if auth["require_token"] else ""
    if ws_token and not session.get("logged_in"):
        return redirect(url_for("admin_bp.admin"))

    # 待機畫面上的入場網址與 QR。用 localhost 開這一頁時（OBS 與 server 同一台
    # 機器是常態）改用區網位址，否則投影出去的 QR 沒有人連得到。
    from ..services import join_url as join_url_service

    resolved = join_url_service.resolve(
        request.host_url,
        current_app.config.get("TRUSTED_HOSTS"),
        current_app.config.get("PUBLIC_URL"),
    )
    join_url = resolved["url"]
    join_label = join_url.split("://", 1)[-1]
    # 找不到觀眾連得到的位址時不印 QR：這個畫面是投影給全場看的，印一個掃了
    # 只會連到自己手機的 QR，比不印更糟。主持人在後台看得到原因與解法。
    join_reachable = resolved["source"] != "unavailable"
    return render_template(
        "overlay.html",
        ws_path="/ws",
        ws_token=ws_token,
        join_url=join_url,
        join_label=join_label,
        join_reachable=join_reachable,
        qr_svg=qr.render_svg(join_url) if join_reachable else "",
    )


def _wants_json() -> bool:
    """True when the caller is the admin SPA rather than the login form."""
    if request.headers.get("X-Requested-With", "").lower() == "fetch":
        return True
    accept = request.headers.get("Accept", "")
    return "application/json" in accept and "text/html" not in accept


@main_bp.route("/login", methods=["POST"])
@login_failure_guard
@limit_public_body
def login():
    password = request.form.get("password", "")
    admin_password = current_app.config["ADMIN_PASSWORD"]
    admin_password_hashed = current_app.config.get("ADMIN_PASSWORD_HASHED", "")

    # 支援明文密碼（向後相容）和雜湊密碼
    password_valid = False
    if admin_password_hashed:
        # 使用雜湊驗證
        password_valid = verify_password(password, admin_password_hashed)
    else:
        # 向後相容：使用明文比較（常數時間，防止 timing attack）
        password_valid = hmac.compare_digest(password, admin_password)

    if password_valid:
        start_admin_session(remember=request.form.get("remember") == "1")
        session["csrf_token"] = issue_csrf_token()
        try:
            from ..services import audit_log

            audit_log.append(
                "auth", "login", actor="admin", meta={"ip": request.remote_addr or "?"}
            )
        except Exception:
            current_app.logger.warning("audit_log.append failed for auth/login", exc_info=True)
        if _wants_json():
            # 設計稿 15 · EX1：登入過期是「對話框」而不是跳回登入頁，所以
            # 前端要能就地拿到新的 CSRF token（session.clear() 已經換過一顆），
            # 否則接下來每個 csrfFetch 都會 403。
            return jsonify({"ok": True, "csrf_token": session["csrf_token"]})
        return redirect(url_for("admin_bp.admin"))
    try:
        from ..services import audit_log

        audit_log.append(
            "auth", "login_failed", actor=None, meta={"ip": request.remote_addr or "?"}
        )
    except Exception:
        current_app.logger.warning("audit_log.append failed for auth/login_failed", exc_info=True)
    delay = charge_login_failure()
    if delay:
        time.sleep(delay)  # gevent-patched: other requests keep running
    if _wants_json():
        return jsonify({"ok": False, "error": "wrong_password"}), 401
    flash("wrong password!")
    return redirect(url_for("admin_bp.admin"))


@main_bp.route("/logout", methods=["POST"])
@require_csrf
def logout():
    try:
        from ..services import audit_log

        audit_log.append("auth", "logout", actor="admin", meta={"ip": request.remote_addr or "?"})
    except Exception:
        current_app.logger.warning("audit_log.append failed for auth/logout", exc_info=True)
    session.clear()
    return redirect(url_for("admin_bp.admin"))


def _verify_current_password(candidate: str) -> bool:
    """Check candidate against whichever password store is active."""
    hashed = current_app.config.get("ADMIN_PASSWORD_HASHED", "")
    if hashed:
        return verify_password(candidate, hashed)
    return hmac.compare_digest(candidate, current_app.config.get("ADMIN_PASSWORD", ""))


@main_bp.route("/admin/change_password", methods=["POST"])
@rate_limit("login", "LOGIN_RATE_LIMIT", "LOGIN_RATE_WINDOW")
@require_csrf
def change_password():
    if not session.get("logged_in"):
        return _json_response({"error": "Unauthorized"}, 401)

    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        return _json_response({"error": "Body must be a JSON object"}, 400)
    current = data.get("current_password", "")
    new_pw = data.get("new_password", "")
    confirm = data.get("confirm_password", "")

    if not current or not new_pw or not confirm:
        return _json_response({"error": "All fields are required"}, 400)

    if len(new_pw) < 8:
        return _json_response({"error": "New password must be at least 8 characters"}, 400)

    if new_pw != confirm:
        return _json_response({"error": "New passwords do not match"}, 400)

    if not _verify_current_password(current):
        return _json_response({"error": "Current password is incorrect"}, 403)

    new_hash = hash_password(new_pw)
    try:
        save_runtime_hash(new_hash)
        # Update the live config so subsequent logins use the new hash immediately
        current_app.config["ADMIN_PASSWORD_HASHED"] = new_hash
        # The credential version invalidates other devices on their next
        # request. Clear this device immediately as well.
        session.clear()
        current_app.logger.info("Admin password changed successfully")
        try:
            from ..services import audit_log

            audit_log.append(
                "auth", "password_changed", actor="admin", meta={"ip": request.remote_addr or "?"}
            )
        except Exception:
            current_app.logger.warning(
                "audit_log.append failed for auth/password_changed", exc_info=True
            )
        return _json_response({"message": "Password changed successfully", "reauthenticate": True})
    except Exception as exc:
        current_app.logger.error("Failed to save password hash: %s", sanitize_log_string(str(exc)))
        return _json_response({"error": "Failed to save new password"}, 500)
