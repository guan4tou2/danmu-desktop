import os
import secrets
import tempfile
from pathlib import Path

from dotenv import find_dotenv, load_dotenv

# Load .env defaults once for the entire server package.
# Keep explicit shell env vars higher priority so local overrides like
# `ADMIN_PASSWORD=test uv run ...` behave as expected.
load_dotenv(find_dotenv(), override=False)

# Keep changed passwords in the same persistent volume as other runtime
# state. The old source-directory file disappeared on container recreate.
_HASH_FILE = Path(
    os.getenv("ADMIN_PASSWORD_HASH_FILE")
    or Path(__file__).parent / "runtime" / "admin_password.hash"
)
_LEGACY_HASH_FILE = Path(__file__).parent / ".admin_password.hash"
_SECRET_KEY_ENV = (os.getenv("SECRET_KEY") or "").strip()


def load_runtime_hash() -> str:
    """Read persisted credentials, migrating the old location if necessary.

    An existing but empty runtime file is an error: falling back to an old
    environment password would also revive its remembered admin sessions.
    """
    try:
        hashed = _HASH_FILE.read_text().strip()
    except FileNotFoundError:
        try:
            hashed = _LEGACY_HASH_FILE.read_text().strip()
        except FileNotFoundError:
            return ""
        if hashed:
            save_runtime_hash(hashed)
        return hashed
    if not hashed:
        raise ValueError("Persisted admin password hash is empty")
    return hashed


def save_runtime_hash(hashed: str) -> None:
    """Atomically persist credentials with owner-only permissions.

    Never truncate the live file: a failed write must leave the previous
    password intact, and callers only update their live config on success.
    """
    if not hashed.strip():
        raise ValueError("Admin password hash must not be empty")
    _HASH_FILE.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=".admin-password-", dir=_HASH_FILE.parent)
    try:
        with os.fdopen(fd, "w") as stream:
            os.chmod(temporary, 0o600)
            stream.write(hashed.strip())
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary, _HASH_FILE)
    finally:
        Path(temporary).unlink(missing_ok=True)


def _env_flag(name: str, default: bool) -> bool:
    """Read a boolean env var; unset or blank means *default*.

    Blank counts as unset because docker-compose passes ``${NAME:-}`` through
    as an empty string, and an empty value must not silently mean "false".
    """
    raw = (os.getenv(name) or "").strip().lower()
    if not raw:
        return default
    return raw in {"1", "true", "yes", "on"}


class Config:
    """Central place for server configuration."""

    # os.getenv 的 default 只在 key 不存在時生效，不處理空字串
    # 用 or 確保空字串也會 fallback 到隨機生成的 key
    SECRET_KEY = _SECRET_KEY_ENV or secrets.token_hex(32)
    SECRET_KEY_FROM_ENV = bool(_SECRET_KEY_ENV)
    ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "")
    # Priority: runtime hash file > ADMIN_PASSWORD_HASHED env var > plaintext ADMIN_PASSWORD
    ADMIN_PASSWORD_HASHED = load_runtime_hash() or os.getenv("ADMIN_PASSWORD_HASHED", "")
    APP_NAME = "Danmu Fire"
    APP_VERSION = "5.15.2"
    PORT = int(os.getenv("PORT", "8080"))
    ENV = os.getenv("ENV", "development").lower()
    # Address the audience opens, shown on the standby screen and as a QR.
    # Optional; set it when the server cannot work it out itself (Docker with
    # the host page opened on localhost, or a reverse proxy on another name).
    PUBLIC_URL = os.getenv("PUBLIC_URL", "").strip()
    MAX_CONTENT_LENGTH = 15 * 1024 * 1024  # 15 MB uploads
    # Body ceiling for the public, unauthenticated POST endpoints (/fire,
    # /poll/vote, /check_blacklist, /integrations/*, incoming webhooks,
    # /login). MAX_CONTENT_LENGTH is sized for admin uploads; these endpoints
    # take a few small fields, and the largest legitimate /fire body (every
    # style field filled, all effects, an 8 KB captcha token) is about 10 KB.
    PUBLIC_BODY_MAX_BYTES = int(os.getenv("PUBLIC_BODY_MAX_BYTES", str(32 * 1024)))
    WS = ""
    FIRE_RATE_LIMIT = int(os.getenv("FIRE_RATE_LIMIT", "20"))
    FIRE_RATE_WINDOW = int(os.getenv("FIRE_RATE_WINDOW", "60"))
    # Per-fingerprint ceiling (0 disables). Stops users who rotate IPs
    # (VPN / mobile) from bypassing per-IP limits via /fire.
    FIRE_FINGERPRINT_RATE_LIMIT = int(os.getenv("FIRE_FINGERPRINT_RATE_LIMIT", "30"))
    FIRE_FINGERPRINT_RATE_WINDOW = int(os.getenv("FIRE_FINGERPRINT_RATE_WINDOW", "60"))
    # Global ceiling across all clients (0 disables). Protects the overlay
    # from distributed-IP floods that individually stay under per-IP caps.
    GLOBAL_FIRE_RATE_LIMIT = int(os.getenv("GLOBAL_FIRE_RATE_LIMIT", "0"))
    GLOBAL_FIRE_RATE_WINDOW = int(os.getenv("GLOBAL_FIRE_RATE_WINDOW", "60"))
    # Shared secret for privileged /fire clients (e.g. Slido extension).
    # If set, requests with a matching `X-Fire-Token` header skip the
    # public rate limits and captcha, using the higher admin ceiling below.
    # Empty string disables the admin lane entirely.
    FIRE_ADMIN_TOKEN = os.getenv("FIRE_ADMIN_TOKEN", "")
    FIRE_ADMIN_RATE_LIMIT = int(os.getenv("FIRE_ADMIN_RATE_LIMIT", "200"))
    FIRE_ADMIN_RATE_WINDOW = int(os.getenv("FIRE_ADMIN_RATE_WINDOW", "60"))
    # Captcha verification for public /fire (extension admin lane bypasses).
    # Provider: "none" (default, disabled), "turnstile", "hcaptcha".
    CAPTCHA_PROVIDER = os.getenv("CAPTCHA_PROVIDER", "none").lower()
    CAPTCHA_SITE_KEY = os.getenv("CAPTCHA_SITE_KEY", "")
    CAPTCHA_SECRET = os.getenv("CAPTCHA_SECRET", "")
    # Admin polls /admin/metrics every 5s from telemetry tick + display
    # settings + (optionally) broadcast page = ~24-36 req/min just for metrics,
    # plus per-action admin updates. 300/min (5/sec average) is comfortable
    # without losing the abuse cap.
    ADMIN_RATE_LIMIT = int(os.getenv("ADMIN_RATE_LIMIT", "300"))
    ADMIN_RATE_WINDOW = int(os.getenv("ADMIN_RATE_WINDOW", "60"))
    # 2026-04-28: bumped 30→120. The "api" scope is shared across all routes
    # decorated with `rate_limit("api", ...)` — `/stickers`, `/check_blacklist`,
    # etc. — so a single SPA page-load + admin auto-poll could blow through 30
    # in a 60s window when multiple tabs were open. 120 leaves room for that
    # workload without losing the abuse cap.
    API_RATE_LIMIT = int(os.getenv("API_RATE_LIMIT", "120"))
    API_RATE_WINDOW = int(os.getenv("API_RATE_WINDOW", "60"))
    # Accepted poll votes per IP per question. High on purpose: venue Wi-Fi
    # puts many phones behind one address. Bounds cookie-clearing re-votes.
    POLL_VOTES_PER_IP = int(os.getenv("POLL_VOTES_PER_IP", "300"))
    RATE_LIMIT_BACKEND = os.getenv("RATE_LIMIT_BACKEND", "memory")
    REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379/0")
    LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")
    FONT_TOKEN_EXPIRATION = int(os.getenv("FONT_TOKEN_EXPIRATION", "900"))
    HSTS_ENABLED = os.getenv("HSTS_ENABLED", "false").lower() == "true"
    HSTS_MAX_AGE = int(os.getenv("HSTS_MAX_AGE", "31536000"))
    HSTS_INCLUDE_SUBDOMAINS = os.getenv("HSTS_INCLUDE_SUBDOMAINS", "false").lower() == "true"

    # Login rate limiting (5 attempts per 5 minutes per IP)
    LOGIN_RATE_LIMIT = int(os.getenv("LOGIN_RATE_LIMIT", "5"))
    LOGIN_RATE_WINDOW = int(os.getenv("LOGIN_RATE_WINDOW", "300"))

    # Session configuration
    _session_cookie_secure_env = os.getenv("SESSION_COOKIE_SECURE")
    if _session_cookie_secure_env is None:
        SESSION_COOKIE_SECURE = ENV in {"production", "prod"}
    else:
        SESSION_COOKIE_SECURE = _session_cookie_secure_env.lower() == "true"
    SESSION_COOKIE_HTTPONLY = True
    # Strict prevents cookies from being sent on cross-site requests (stronger CSRF protection)
    SESSION_COOKIE_SAMESITE = os.getenv("SESSION_COOKIE_SAMESITE", "Strict")

    # Host validation (Flask Trusted Hosts)
    _trusted_hosts_raw = os.getenv("TRUSTED_HOSTS", "").strip()
    TRUSTED_HOSTS = [h.strip() for h in _trusted_hosts_raw.split(",") if h.strip()] or None
    TRUST_X_FORWARDED_FOR = os.getenv("TRUST_X_FORWARDED_FOR", "false").lower() == "true"

    # CORS configuration
    # Default: wildcard origins, no credentials — allows public API access without CSRF risk.
    # To allow admin from a remote origin: set CORS_ORIGINS and CORS_SUPPORTS_CREDENTIALS=true.
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*").split(",")
    CORS_SUPPORTS_CREDENTIALS = os.getenv("CORS_SUPPORTS_CREDENTIALS", "false").lower() == "true"

    # WebSocket access control for /ws on the web server port
    WS_REQUIRE_TOKEN = os.getenv("WS_REQUIRE_TOKEN", "false").lower() == "true"
    WS_AUTH_TOKEN = os.getenv("WS_AUTH_TOKEN", "")
    WS_MAX_SIZE = int(os.getenv("WS_MAX_SIZE", str(1024 * 1024)))
    WS_MAX_QUEUE = int(os.getenv("WS_MAX_QUEUE", "16"))
    WS_WRITE_LIMIT = int(os.getenv("WS_WRITE_LIMIT", "32768"))
    WS_MAX_CONNECTIONS = int(os.getenv("WS_MAX_CONNECTIONS", "200"))
    WS_MAX_CONNECTIONS_PER_IP = int(os.getenv("WS_MAX_CONNECTIONS_PER_IP", "10"))
    _ws_allowed_origins_raw = os.getenv("WS_ALLOWED_ORIGINS", "").strip()
    WS_ALLOWED_ORIGINS = [o.strip() for o in _ws_allowed_origins_raw.split(",") if o.strip()]
    _web_ws_allowed_origins_raw = os.getenv("WEB_WS_ALLOWED_ORIGINS", "").strip()
    WEB_WS_ALLOWED_ORIGINS = [
        o.strip() for o in _web_ws_allowed_origins_raw.split(",") if o.strip()
    ]

    # Danmu history configuration
    DANMU_HISTORY_MAX_RECORDS = int(os.getenv("DANMU_HISTORY_MAX_RECORDS", "10000"))
    DANMU_HISTORY_CLEANUP_HOURS = int(os.getenv("DANMU_HISTORY_CLEANUP_HOURS", "24"))
    # 落地到 runtime/danmu_history.jsonl，讓記錄撐得過重啟。
    DANMU_HISTORY_PERSIST = os.getenv("DANMU_HISTORY_PERSIST", "true").lower() == "true"
    # 落地時是否含 clientIp。預設否 —— 把來訪者 IP 永久寫進磁碟，跟留在一個
    # 重啟就清掉的 ring buffer 裡，是兩件不同性質的事。admin 介面看到的記憶體
    # 記錄不受影響。
    DANMU_HISTORY_PERSIST_IP = os.getenv("DANMU_HISTORY_PERSIST_IP", "false").lower() == "true"
    DANMU_HISTORY_MAX_FILE_BYTES = int(
        os.getenv("DANMU_HISTORY_MAX_FILE_BYTES", str(8 * 1024 * 1024))
    )
    # Default settings file lives alongside other runtime state under
    # server/runtime/. Previously used /tmp which is wiped on reboot on
    # many systems (macOS default, some Linux), silently losing user settings.
    SETTINGS_FILE = os.getenv(
        "SETTINGS_FILE",
        str(Path(__file__).parent / "runtime" / "settings.json"),
    )

    # Scheduler configuration
    SCHEDULER_MAX_JOBS = int(os.getenv("SCHEDULER_MAX_JOBS", "20"))

    # Sticker configuration
    STICKER_MAX_COUNT = int(os.getenv("STICKER_MAX_COUNT", "50"))

    # Filter engine configuration. Same runtime/ pattern as SETTINGS_FILE and
    # WEBHOOKS_PATH — all user state consolidated in one backup-friendly dir.
    # Migration: services/filter_engine/ checks the legacy location
    # (server/filter_rules.json) and moves the file on first load.
    FILTER_RULES_FILE = os.getenv(
        "FILTER_RULES_FILE",
        str(Path(__file__).parent / "runtime" / "filter_rules.json"),
    )

    # Webhook configuration. Default is runtime/webhooks.json (consolidated
    # state); webhook.py migrates legacy server/webhooks.json on first load.
    WEBHOOKS_PATH = os.getenv(
        "WEBHOOKS_PATH",
        str(Path(__file__).parent / "runtime" / "webhooks.json"),
    )
    WEBHOOK_TIMEOUT = int(os.getenv("WEBHOOK_TIMEOUT", "10"))

    # Sounds configuration
    SOUNDS_DIR = os.getenv(
        "SOUNDS_DIR",
        str(Path(__file__).parent / "static" / "sounds"),
    )

    # Whether the admin UI may write Python code onto the server: plugin
    # upload, and the plugin files inside a backup restore. On by default:
    # the admin is the person running the server, uploading a plugin is a
    # deliberate, logged-in action, and the admin UI is how someone without
    # shell access installs one. Plugins run inside the server process, so a
    # deployment where the admin login is shared or handed to someone else can
    # set ALLOW_PLUGIN_UPLOAD=false to lock this down. Plugins already in
    # user_plugins/ keep loading, and can still be enabled, disabled,
    # reloaded and uninstalled either way.
    ALLOW_PLUGIN_UPLOAD = _env_flag("ALLOW_PLUGIN_UPLOAD", default=True)

    # Plugins configuration
    PLUGINS_DIR = os.getenv(
        "PLUGINS_DIR",
        str(Path(__file__).parent / "plugins"),
    )

    # Emoji configuration
    EMOJI_DIR = os.getenv(
        "EMOJI_DIR",
        str(Path(__file__).parent / "static" / "emojis"),
    )

    # Admin settable option keys.
    # ViewerThemeMode + ViewerLangMode (2026-05-16) hold the admin's
    # force-override for the viewer page: each is `[True, mode]` where
    # mode ∈ {"auto", "force-light"/"force-dark"} or {"auto",
    # "force-zh"/"force-en"/"force-ja"/"force-ko"}. `auto` defers to
    # `prefers-color-scheme` / `navigator.language` respectively.
    # ViewerFireCooldownSec (2026-05-17 design v3-r10) is the per-fire
    # client-side cooldown applied after a successful /fire — `[True, sec]`
    # where sec is a float 0–10. 0 disables. Server-side 429 retry-after
    # always wins for actual rate-limit responses.
    SETTABLE_OPTION_KEYS = {
        "Color",
        "Opacity",
        "FontSize",
        "Speed",
        "FontFamily",
        "Effects",
        "Layout",
        "Nickname",
        "ViewerThemeMode",
        "ViewerLangMode",
        "ViewerFireCooldownSec",
        "ViewerColorPicker",
    }
