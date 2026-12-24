from gevent import monkey

monkey.patch_all()

import secrets
import uuid

from flask import Flask, current_app, g, request
from flask_cors import CORS
from gevent.pywsgi import WSGIServer

from .config import Config
from .logging_config import setup_logging
from .routes.admin import admin_bp
from .routes.api import api_bp
from .routes.health import health_bp
from .routes.main import main_bp
from .services.history import init_history
from .services.security import init_security
from .startup_warnings import log_ws_auth_warnings
from .utils import json_response
from .ws import init_ws, start_ws_broadcast


def _build_content_security_policy(nonce: str) -> str:
    # `style-src-elem` forbids `'unsafe-inline'` so a successful HTML injection
    # cannot smuggle in an attacker-controlled `<style>` block (the main
    # CSS-exfiltration vector via `@import` or attribute selectors). It does
    # allow `'nonce-…'`, which is what lets our own modules inject a `<style>`
    # (see AdminUtils.styleTag): the nonce is per-response and unguessable, so
    # injected markup still cannot bring styles with it. Without the nonce
    # source here there is no legitimate way for JS to add a stylesheet at all
    # — which is exactly how the effects preview silently lost its keyframes.
    # `style-src-attr` stays permissive so template `style=""` attributes and
    # JS-driven `.style.foo = …` assignments continue to work. `style-src`
    # is kept as a fallback for user agents that don't support the split.
    directives = [
        "default-src 'self'",
        "base-uri 'self'",
        "frame-ancestors 'none'",
        "object-src 'none'",
        "form-action 'self'",
        # http: 給區網圖床（D22，2026-12-24）：CSP 寫不出「只限私有位址」，哪些網址
        # 算觀眾圖片由 services/viewer_images 決定（http 只收明確列出的區網主機）。
        "img-src 'self' https: http: data:",
        "font-src 'self' https://fonts.gstatic.com data:",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        f"style-src-elem 'self' 'nonce-{nonce}' https://fonts.googleapis.com",
        "style-src-attr 'unsafe-inline'",
        "connect-src 'self' ws: wss:",
        f"script-src 'self' 'nonce-{nonce}'",
        "script-src-attr 'none'",
    ]
    return "; ".join(directives)


def _build_hsts_header(config) -> str:
    parts = [f"max-age={config.get('HSTS_MAX_AGE', 31536000)}"]
    if config.get("HSTS_INCLUDE_SUBDOMAINS", False):
        parts.append("includeSubDomains")
    return "; ".join(parts)


_I18N_SUPPORTED = ("zh", "en", "ja", "ko")
_HTML_LANG = {"zh": "zh-Hant", "en": "en", "ja": "ja", "ko": "ko"}


def _pick_i18n_lang() -> str:
    """哪一支 `i18n.<lang>.js` 要被 <script> 進去。

    2026-09-08 把翻譯從單一 670 KB 的 i18n.js 拆成每語言一支之後才需要這個。
    伺服器必須在**送出 HTML 之前**就決定語言，否則就只剩兩條路：四語全載
    （＝沒拆），或是等前端偵測完再非同步抓（首屏會先閃一次未翻譯的字）。

    順序：cookie（前端 setLanguage 會寫）→ Accept-Language → zh。
    cookie 只是提示，不是憑證：值不在白名單就直接忽略，不做任何解析。
    前端若偵測到別的語言（例如 localStorage 與 cookie 不同步），runtime 會
    自己補載那一支再重繪——所以這裡猜錯只是多一次請求，不會壞掉。
    """
    cookie = request.cookies.get("danmu-server-lang", "")
    if cookie in _I18N_SUPPORTED:
        return cookie
    accept = (request.headers.get("Accept-Language") or "").lower()
    for tag in accept.replace(" ", "").split(","):
        code = tag.split(";")[0].split("-")[0]
        if code in _I18N_SUPPORTED:
            return code
    return "zh"


# The ADMIN_PASSWORD value shipped in .env.example.
TEMPLATE_PLACEHOLDER_PASSWORD = "your_secure_password_here"


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    setup_logging(app.config.get("LOG_LEVEL", "INFO"))
    # 後台存過的請求上限蓋在環境變數之上；同時記下環境變數的值，
    # 「重設預設」要回到那一份。見 services/rate_limits.py。
    # 在 setup_logging 之後：存檔裡有不能用的項目時，警告才進得了日誌。
    from .services import rate_limits

    rate_limits.apply_saved(app)
    env = str(app.config.get("ENV", "development")).lower()

    # Security check for missing/default password
    if not app.config.get("ADMIN_PASSWORD_HASHED") and not app.config.get("ADMIN_PASSWORD"):
        raise RuntimeError(
            "Admin password is not configured. Set ADMIN_PASSWORD or ADMIN_PASSWORD_HASHED."
        )
    # The .env.example placeholder is published in a public repo, so a server
    # still using it has no password at all, whatever ENV says (review
    # SEC4-08: `cp .env.example .env` gives ENV=development, which only warned).
    if app.config.get("ADMIN_PASSWORD") == TEMPLATE_PLACEHOLDER_PASSWORD and not app.config.get(
        "TESTING"
    ):
        raise RuntimeError(
            "ADMIN_PASSWORD is still the .env.example placeholder. "
            "Set your own ADMIN_PASSWORD (or ADMIN_PASSWORD_HASHED) in .env."
        )
    _weak_passwords = {"password", "changeme", "admin", "123456"}
    if app.config.get("ADMIN_PASSWORD") in _weak_passwords:
        if not app.config.get("TESTING") and env in {"production", "prod"}:
            raise RuntimeError(
                "Refusing to start in production with a weak default admin password. "
                "Set a strong ADMIN_PASSWORD or ADMIN_PASSWORD_HASHED in your .env file."
            )
        app.logger.warning(
            "SECURITY WARNING: Using a weak default password. "
            "Change it in your .env file before exposing this instance!"
        )
    if env in {"production", "prod"} and not app.config.get("SECRET_KEY_FROM_ENV", False):
        raise RuntimeError(
            "SECRET_KEY must be explicitly set in production. "
            "Refusing to start with an ephemeral auto-generated secret key."
        )
    if env in {"production", "prod"} and not app.config.get("SESSION_COOKIE_SECURE", False):
        raise RuntimeError(
            "SESSION_COOKIE_SECURE must remain enabled in production. "
            "Enable HTTPS and set SESSION_COOKIE_SECURE=true."
        )
    if env in {"production", "prod"} and not app.config.get("TRUSTED_HOSTS"):
        raise RuntimeError(
            "TRUSTED_HOSTS must be configured in production. "
            "Set TRUSTED_HOSTS to allowed hostnames to prevent host header poisoning."
        )
    # v4.8+: auth state now lives in runtime/ws_auth.json and is mutable at
    # runtime via the admin UI. startup_warnings.log_ws_auth_warnings() reads
    # the service-backed state; the Config.WS_* env vars are only used as a
    # first-boot seed (see services/ws_auth.py::_seed_from_env).
    log_ws_auth_warnings(app.logger, app.config, env=env)

    # Reverse-proxy awareness: when running behind nginx/Traefik, Flask
    # must honor X-Forwarded-Proto / X-Forwarded-Host / X-Forwarded-For
    # so redirects (e.g. GET /admin → /admin/), SESSION_COOKIE_SECURE
    # gating, and rate-limit IPs reflect the real client instead of the
    # proxy. Without this, a user hitting `https://example.com/admin`
    # gets redirected to `http://127.0.0.1/admin/` and lands on whatever
    # else is listening on port 80 of the host (netbird-caddy, etc.).
    # Enable only when the operator has opted in via TRUST_X_FORWARDED_FOR
    # so naive deploys aren't vulnerable to header spoofing from untrusted
    # clients. setup.sh auto-sets this to true for https / traefik modes.
    if app.config.get("TRUST_X_FORWARDED_FOR", False):
        from werkzeug.middleware.proxy_fix import ProxyFix

        app.wsgi_app = ProxyFix(
            app.wsgi_app,
            x_for=1,  # trust single hop of X-Forwarded-For
            x_proto=1,  # trust X-Forwarded-Proto
            x_host=1,  # trust X-Forwarded-Host
            x_prefix=0,
            x_port=0,
        )

    # CORS configuration
    # NOTE: Using wildcard origins with supports_credentials=True is forbidden by the CORS spec.
    # Default: credentials disabled so public endpoints are accessible from any origin safely.
    cors_origins = app.config.get("CORS_ORIGINS", ["*"])
    cors_credentials = app.config.get("CORS_SUPPORTS_CREDENTIALS", False)
    if cors_credentials and cors_origins == ["*"]:
        app.logger.warning(
            "CORS misconfiguration: cannot combine wildcard origins with credentials. "
            "Set CORS_ORIGINS to specific origins when enabling CORS_SUPPORTS_CREDENTIALS."
        )
        cors_credentials = False
    init_security(app)
    init_history(app.config)

    # Request ID tracking
    @app.before_request
    def before_request():
        g.request_id = str(uuid.uuid4())
        g.csp_nonce = secrets.token_urlsafe(24)
        current_app.logger.debug(f"Request ID: {g.request_id} - {request.method} {request.path}")
        # The login form is covered too (review L5): otherwise anyone outside
        # the allowlist could still guess the password there. /overlay stays
        # open on purpose; the venue's display machines load it.
        if request.path.startswith("/admin") or request.path == "/login":
            from .services import security_settings
            from .services.ip import get_client_ip

            if not security_settings.is_admin_ip_allowed(get_client_ip()):
                return json_response({"error": "Admin IP not allowed"}, 403)

    @app.context_processor
    def inject_security_template_state():
        return {
            "csp_nonce": getattr(g, "csp_nonce", ""),
            "i18n_lang": _pick_i18n_lang(),
            # 首次繪製的 <html lang> 跟送出的那支翻譯同一個語言：螢幕閱讀器與
            # :lang() 挑 CJK 字型都靠它，不能等 JS 改。
            "html_lang": _HTML_LANG[_pick_i18n_lang()],
            "app_version": Config.APP_VERSION,
            "app_name": Config.APP_NAME,
            "captcha_provider": Config.CAPTCHA_PROVIDER,
            "captcha_site_key": Config.CAPTCHA_SITE_KEY,
        }

    @app.after_request
    def after_request(response):
        # Add Request ID to response headers
        if hasattr(g, "request_id"):
            response.headers["X-Request-ID"] = g.request_id

        # Static file caching
        if request.endpoint == "static":
            response.cache_control.max_age = 3600
            response.cache_control.public = True

        # Security headers
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["X-XSS-Protection"] = "1; mode=block"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
        # A route serving raw user-provided bytes may ask for a stricter
        # policy than the page CSP (see poll media).
        response.headers["Content-Security-Policy"] = getattr(
            g, "csp_override", None
        ) or _build_content_security_policy(getattr(g, "csp_nonce", ""))
        if app.config.get("HSTS_ENABLED", False) and request.is_secure:
            response.headers["Strict-Transport-Security"] = _build_hsts_header(app.config)

        from .services import security_settings

        security_settings.apply_cors_headers(response, request.headers.get("Origin"))
        return response

    # Register Flask-CORS after our after_request hook so runtime settings can
    # make the final header decision for custom CORS policies.
    CORS(app, origins=cors_origins, supports_credentials=cors_credentials)

    app.register_blueprint(main_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(api_bp)
    app.register_blueprint(health_bp)

    # Error handlers — content-negotiated. API / fetch() callers get JSON;
    # browser navigations get the design-v4-r5 full-screen error template.
    # See server/templates/errors/_layout.html and 500.html / 502.html /
    # 503.html for the page chrome.

    def _wants_json():
        """Best-effort detection of API-style callers.

        Flask sets `request.is_json` only for explicit Content-Type. We
        also opt-in by `/admin/` API prefix, X-Requested-With XHR header,
        or `Accept: application/json` header that beats text/html.
        """
        from flask import request

        if request.is_json:
            return True
        accept = request.accept_mimetypes
        if accept.best == "application/json":
            return True
        if request.headers.get("X-Requested-With") == "XMLHttpRequest":
            return True
        # Routes under /admin/ that are not the panel itself (/admin/, /admin/index, etc.)
        # are API endpoints → JSON. The top-level admin shell pages will not hit
        # 500 in normal flow because they render a static template successfully.
        path = (request.path or "").rstrip("/")
        if path.startswith("/admin/") and not (path == "/admin" or path == "/admin/index"):
            return True
        if path.startswith("/api/"):
            return True
        return False

    @app.errorhandler(404)
    def handle_not_found(error):  # noqa: ARG001
        if _wants_json():
            return json_response({"error": "Resource not found"}, 404)
        from flask import render_template

        return (
            render_template(
                "errors/404.html",
                surface="admin" if (request.path or "").startswith("/admin") else "viewer",
            ),
            404,
        )

    @app.errorhandler(500)
    def handle_internal_error(error):
        current_app.logger.error(
            "Internal Server Error: %s (Request ID: %s)",
            str(error),
            getattr(g, "request_id", "N/A"),
        )
        if _wants_json():
            return json_response({"error": "An internal error has occurred"}, 500)
        from flask import render_template

        return (
            render_template(
                "errors/500.html",
                surface="admin" if (request.path or "").startswith("/admin") else "viewer",
                event_id=getattr(g, "request_id", None),
            ),
            500,
        )

    @app.errorhandler(429)
    def handle_rate_limit(error):  # noqa: ARG001
        response = json_response({"error": "Too many requests. Please try again later."}, 429)
        # Set by services.security when a bucket (not a deny rule) refused the
        # request. The viewer page uses it to choose between a short countdown
        # on the send button and the full "slow down" screen; the login page
        # counts down from it.
        retry_after = getattr(g, "rate_limit_retry_after", None)
        if retry_after:
            response.headers["Retry-After"] = str(int(retry_after))
        return response

    @app.errorhandler(502)
    def handle_bad_gateway(error):  # noqa: ARG001
        if _wants_json():
            return json_response({"error": "Bad gateway"}, 502)
        from flask import render_template

        return (
            render_template(
                "errors/502.html",
                surface="admin" if (request.path or "").startswith("/admin") else "viewer",
            ),
            502,
        )

    @app.errorhandler(503)
    def handle_service_unavailable(error):
        retry_after = 8
        try:
            if isinstance(error.description, dict):
                retry_after = int(error.description.get("retry_after", 8))
        except Exception:
            retry_after = 8
        if _wants_json():
            return json_response({"error": "Service unavailable", "retry_after": retry_after}, 503)
        from flask import render_template

        resp = render_template(
            "errors/503.html",
            surface="admin" if (request.path or "").startswith("/admin") else "viewer",
            retry_after=retry_after,
        )
        return resp, 503, {"Retry-After": str(retry_after)}

    init_ws(app)

    return app


app = create_app()


def load_plugins_at_startup() -> None:
    """插件在啟動時載入並跑 on_startup。

    2026-12-24 以前沒有這一步：重啟後一個插件都不跑，要等管理者按「重新載入」。
    內建範例預設停用（plugin_manager._default_enabled）。只在真正啟動伺服器
    （main）時呼叫，create_app 不做，測試不會載入 plugins/ 裡的範例。
    """
    from .services.plugin_manager import plugin_manager

    try:
        plugin_manager.reload()
    except Exception:  # 一支插件壞掉不能讓伺服器起不來
        app.logger.exception("plugins: loading at startup failed")


def main():
    http_port = app.config["PORT"]

    import signal

    import gevent

    from .services import pending_cleanup, telemetry
    from .services.scheduler import scheduler_service

    telemetry.start_sampler()
    load_plugins_at_startup()
    # 排程存在 runtime/scheduler_jobs.json；重啟後接回來，而不是靜靜消失。
    scheduler_service.restore(app)
    start_ws_broadcast()

    server = WSGIServer(("0.0.0.0", http_port), app)
    shutdown = gevent.signal_handler(signal.SIGTERM, server.stop)
    try:
        pending_cleanup.start()
        server.serve_forever()
    finally:
        shutdown.cancel()
        pending_cleanup.stop()
        server.stop()


if __name__ == "__main__":
    main()
