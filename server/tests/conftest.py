# pyright: reportMissingImports=false

import os

# 測試不能被開發者自己的 server/.env 左右。server.app 在匯入時就會建一次
# app，而本機的 .env 常是正式環境設定（ENV=production）；只要那份 .env 的
# SECRET_KEY 是空的，整個測試套件在收集階段就炸掉。2026-12-22 python-dotenv
# 1.2.4 修正了「空值後面接註解」的解析（舊版把註解文字當成值），舊範本產
# 生的 .env 因此一夕之間變成空值。這裡先放一個測試用的值；load_dotenv 用
# override=False，環境變數已有的值優先。需要測正式環境檢查的測試自己會改。
os.environ.setdefault("SECRET_KEY", "test-secret-from-conftest")
# 同理，.env.example 的佔位密碼會被拒絕啟動（CI 也是從範本複製 .env）。
os.environ.setdefault("ADMIN_PASSWORD", "test")
# 跟 .env.example 一樣只收 localhost。沒有 .env 的工作目錄（例如新開的 git
# worktree）原本拿到 None，test_join_url.py 與 test_overlay.py 往清單加主機時就失敗；
# CI 是從範本複製 .env，所以一直綠。
os.environ.setdefault("TRUSTED_HOSTS", "localhost,127.0.0.1")

# isort: split
import logging
import socket
import threading
import time
from pathlib import Path

import pytest

from server import state  # ty: ignore[unresolved-import]
from server.app import create_app  # ty: ignore[unresolved-import]
from server.config import Config  # ty: ignore[unresolved-import]
from server.managers import connection_manager, settings_store  # ty: ignore[unresolved-import]
from server.services import effects as eff_svc  # ty: ignore[unresolved-import]
from server.services import ws_queue  # ty: ignore[unresolved-import]
from server.services import onscreen_config, onscreen_limiter  # ty: ignore[unresolved-import]
from server.services import stickers as sticker_svc  # ty: ignore[unresolved-import]
from server.services import themes as theme_svc  # ty: ignore[unresolved-import]
from server.services import webhook as webhook_mod  # ty: ignore[unresolved-import]
from server.services import webhook_net as webhook_net_mod  # ty: ignore[unresolved-import]
from server.services.filter_engine import (  # ty: ignore[unresolved-import]
    FilterEngine,
    filter_engine,
)
from server.services.scheduler import scheduler_service  # ty: ignore[unresolved-import]
from server.services.security import (  # ty: ignore[unresolved-import]
    rate_limiter,
    reset_login_backoff,
    reset_rate_limit_counters,
)
from server.services.ws_state import update_ws_client_count  # ty: ignore[unresolved-import]


@pytest.fixture(scope="session", autouse=True)
def _isolate_settings_store(tmp_path_factory):
    settings_file = tmp_path_factory.mktemp("danmu_settings") / "danmu_runtime_settings.json"
    os.environ["SETTINGS_FILE"] = str(settings_file)
    settings_store._settings_file = Path(str(settings_file))
    settings_store.reset()
    yield


def _offline_resolve(host, port):
    """Webhook DNS stand-in: numeric hosts map to themselves, ``localhost`` to
    127.0.0.1, every other name to a documentation address (TEST-NET-3)."""
    literal = webhook_mod._literal_address(host)
    if literal is None:
        literal = "127.0.0.1" if host == "localhost" else "203.0.113.10"
    literal = str(literal)
    if ":" in literal:
        return [(socket.AF_INET6, (literal, port, 0, 0))]
    return [(socket.AF_INET, (literal, port))]


def _offline_connect(addrs, timeout):
    raise ConnectionRefusedError("outbound webhook connections are disabled in tests")


@pytest.fixture(autouse=True)
def _isolate_webhook_store(tmp_path, monkeypatch):
    # Webhook delivery threads must never reach DNS or the network from tests;
    # tests that exercise delivery replace these two themselves.
    monkeypatch.setattr(webhook_net_mod, "_resolve", _offline_resolve)
    monkeypatch.setattr(webhook_net_mod, "_connect_any", _offline_connect)
    webhook_mod.WebhookService._instance = None
    original_file = webhook_mod._WEBHOOKS_FILE
    webhook_mod._WEBHOOKS_FILE = tmp_path / "webhooks.json"
    try:
        yield
    finally:
        webhook_mod.WebhookService._instance = None
        webhook_mod._WEBHOOKS_FILE = original_file


def point_credential_stores(monkeypatch, runtime, webhooks_name="webhooks.json"):
    """Put the three credential stores in *runtime*, as on a real server.

    Backup export and restore find credential files by these service paths;
    tests that model a site in a temp directory call this for each site.
    """
    from server.services import fire_token as fire_token_mod
    from server.services import ws_auth as ws_auth_mod

    monkeypatch.setattr(fire_token_mod, "_STATE_FILE", runtime / "fire_token.json")
    fire_token_mod.reset_for_tests()
    ws_auth_mod._state.reset_for_tests(runtime / "ws_auth.json")
    # _isolate_webhook_store restores the original path after the test.
    webhook_mod._WEBHOOKS_FILE = runtime / webhooks_name
    webhook_mod.WebhookService._instance = None


@pytest.fixture(autouse=True)
def _isolate_plugin_settings(tmp_path):
    """Per-test plugin settings file; no test may write the checkout's
    runtime/plugin_settings.json."""
    from server.services import plugin_settings

    plugin_settings._reset_for_tests(tmp_path / "plugin_settings.json")
    try:
        yield
    finally:
        plugin_settings._reset_for_tests()


@pytest.fixture(autouse=True)
def _isolate_fire_token(tmp_path, monkeypatch):
    """Per-test fire token store; a backup restore writes it through the
    service, so no test may reach the checkout's runtime/fire_token.json."""
    from server.services import fire_token as fire_token_mod

    monkeypatch.setattr(fire_token_mod, "_STATE_FILE", tmp_path / "fire_token.json")
    fire_token_mod.reset_for_tests()
    try:
        yield
    finally:
        fire_token_mod.reset_for_tests()


@pytest.fixture(autouse=True)
def _plugin_upload_allowed(monkeypatch):
    """Tests run with ALLOW_PLUGIN_UPLOAD at its default, on.

    python-dotenv may pick the variable up from a ``.env`` found above the
    checkout; pin it so results do not depend on the host. Tests that
    exercise the switch set it themselves.
    """
    monkeypatch.setattr(Config, "ALLOW_PLUGIN_UPLOAD", True)


@pytest.fixture(scope="session", autouse=True)
def _isolate_audit_session_store(tmp_path_factory):
    """Module-scoped browser logins also need an isolated audit destination."""
    from server.services import audit_log

    original = audit_log._LOG_FILE, audit_log._BACKUP_FILE
    root = tmp_path_factory.mktemp("danmu_audit")
    audit_log._LOG_FILE = root / "audit.log"
    audit_log._BACKUP_FILE = root / "audit.log.1"
    audit_log.reset_for_tests()
    try:
        yield
    finally:
        audit_log.reset_for_tests()
        audit_log._LOG_FILE, audit_log._BACKUP_FILE = original


@pytest.fixture(autouse=True)
def _isolate_audit_store(tmp_path, monkeypatch, _isolate_audit_session_store):
    from server.services import audit_log

    monkeypatch.setattr(audit_log, "_LOG_FILE", tmp_path / "audit.log")
    monkeypatch.setattr(audit_log, "_BACKUP_FILE", tmp_path / "audit.log.1")
    audit_log.reset_for_tests()
    yield
    audit_log.reset_for_tests()


@pytest.fixture(autouse=True)
def _isolate_filter_store(tmp_path, monkeypatch):
    path = tmp_path / "filter_rules.json"
    path.write_text("[]")
    monkeypatch.setattr(Config, "FILTER_RULES_FILE", str(path))
    monkeypatch.setattr(filter_engine, "_path", str(path))
    # 封鎖字也住在這份清單裡（以前是 state.blacklist），每個測試從空清單開始。
    filter_engine.reload()


@pytest.fixture(autouse=True)
def _isolate_session(tmp_path):
    """Per-test session state isolation; default IDLE."""
    from server.services import session_service as sess_mod

    original_state = sess_mod._STATE_FILE
    original_archive = sess_mod._ARCHIVE_FILE
    sess_mod._STATE_FILE = tmp_path / "active_session.json"
    sess_mod._ARCHIVE_FILE = tmp_path / "sessions_archive.jsonl"
    sess_mod.reset_for_tests()
    try:
        yield
    finally:
        sess_mod._STATE_FILE = original_state
        sess_mod._ARCHIVE_FILE = original_archive
        sess_mod.reset_for_tests()


@pytest.fixture(autouse=True)
def _isolate_broadcast(tmp_path):
    """Per-test broadcast state file isolation; default LIVE.

    v5.0.0+: ``messaging.forward_to_ws_server`` consults
    ``broadcast.is_live()`` and parks danmu in standby. Tests that don't
    care about broadcast state need a clean LIVE seed each time so /fire
    behaves as v4.x did.
    """
    from server.services import broadcast as broadcast_mod

    original_state = broadcast_mod._STATE_FILE
    original_queue = broadcast_mod._QUEUE_FILE
    broadcast_mod._STATE_FILE = tmp_path / "broadcast.json"
    broadcast_mod._QUEUE_FILE = tmp_path / "broadcast_queue.json"
    broadcast_mod.reset_for_tests()
    # Force seed as LIVE so /fire isn't gated by default.
    broadcast_mod.set_mode("live")
    try:
        yield
    finally:
        broadcast_mod._STATE_FILE = original_state
        broadcast_mod._QUEUE_FILE = original_queue
        broadcast_mod.reset_for_tests()


@pytest.fixture(autouse=True)
def _isolate_onscreen_limits(tmp_path):
    """Isolate onscreen-limiter state per test.

    Default posture: cap=0 (unlimited), drop mode. Pre-v4.9 tests that blast
    many /fire calls (e.g. 50-way concurrent) rely on no traffic shaping.
    Tests that exercise the limiter directly (test_onscreen_limiter.py,
    test_messaging.py) override _STATE_FILE themselves and call set_state()
    for the scenario.
    """
    original_file = onscreen_config._STATE_FILE
    cfg_dir = tmp_path / "_conftest_onscreen"
    cfg_dir.mkdir(exist_ok=True)
    onscreen_config._STATE_FILE = cfg_dir / "onscreen_limits.json"
    onscreen_config._reset_for_tests()
    onscreen_config.set_state(max_onscreen_danmu=0, overflow_mode="drop")
    onscreen_limiter.reset()
    # Drop the admin live-feed polling buffer so cross-test danmu don't
    # bleed seq numbers into this test's recent() responses.
    from server.services import live_feed_buffer  # ty: ignore[unresolved-import]

    live_feed_buffer.reset()
    # Let any in-flight timer callback from a prior test drain and settle,
    # then flush ws_queue so cross-test pollution can't bleed into this test.
    time.sleep(0.02)
    ws_queue.dequeue_all()
    # Cancel any scheduler timers from prior tests — test_integration_scheduler
    # creates jobs with 30s intervals that leak messages into ws_queue during
    # later tests. Shutdown before yield flushes them before the test body runs.
    scheduler_service.reset_for_tests(tmp_path / "scheduler_jobs.json")
    try:
        yield
    finally:
        onscreen_limiter.reset()
        onscreen_config._STATE_FILE = original_file
        onscreen_config._reset_for_tests()
        scheduler_service.shutdown()


@pytest.fixture(autouse=True)
def _isolate_moderation_bans(tmp_path):
    """把封禁狀態檔導到 tmp_path 並清掉記憶體快取。

    moderation_bans 現在有自己的 runtime/moderation_bans.json —— 少了這層隔離，
    任何發出封禁的測試都會寫進正式檔，就跟 api_tokens / danmu_history 之前一樣。
    """
    from server.services import moderation_bans

    original = moderation_bans._STATE_FILE
    moderation_bans._STATE_FILE = tmp_path / "moderation_bans.json"
    moderation_bans.reset_for_tests()
    try:
        yield
    finally:
        moderation_bans._STATE_FILE = original
        moderation_bans.reset_for_tests()


@pytest.fixture(autouse=True)
def _isolate_api_tokens(tmp_path):
    """把 API token 儲存導到 tmp_path。

    沒有這層隔離，任何建立 / 撤銷 token 的測試都會寫進正式的
    server/runtime/api_tokens.json —— 那個檔現在有 176 筆、78KB，裡面躺著
    label="contract-test" 之類的紀錄，就是這樣累積出來的。
    """
    from server.services import api_tokens

    original = api_tokens._TOKENS_FILE
    api_tokens._TOKENS_FILE = str(tmp_path / "api_tokens.json")
    try:
        yield
    finally:
        api_tokens._TOKENS_FILE = original


@pytest.fixture(autouse=True)
def _isolate_danmu_history(tmp_path):
    """把彈幕歷史的落地檔導到 tmp_path。

    沒有這層隔離的話，任何送出彈幕的測試都會 append 進真正的
    server/runtime/danmu_history.jsonl。runtime/api_tokens.json 就是這樣被
    測試資料污染的（裡面躺著 label="contract-test" 的紀錄），這裡不重蹈覆轍。
    """
    from server.services import history as history_service

    original_file = history_service.HISTORY_FILE
    original_backup = history_service.HISTORY_BACKUP_FILE
    history_service.HISTORY_FILE = tmp_path / "danmu_history.jsonl"
    history_service.HISTORY_BACKUP_FILE = tmp_path / "danmu_history.jsonl.1"
    try:
        yield
    finally:
        history_service.HISTORY_FILE = original_file
        history_service.HISTORY_BACKUP_FILE = original_backup


@pytest.fixture(autouse=True)
def _isolate_security_settings(tmp_path):
    """Redirect security_settings runtime file to per-test tmp.

    Latent bug fix: before this fixture existed, tests that hit
    /admin/security-settings or called set_state_patch() would write to
    the real runtime/security_settings.json and leak across tests + into
    the repo. Now every test gets a fresh tmp path.
    """
    from server.services import security_settings

    original = security_settings._state.path
    security_settings._state.reset_for_tests(tmp_path / "security_settings.json")
    try:
        yield
    finally:
        security_settings._state.reset_for_tests(original)


@pytest.fixture(autouse=True)
def _isolate_user_themes(tmp_path):
    """使用者建的主題寫成 YAML；沒隔離的話會留在 repo 的 runtime/themes/。"""
    from server.services import themes

    original = themes._USER_THEMES_DIR
    themes._USER_THEMES_DIR = str(tmp_path / "user_themes")
    try:
        yield
    finally:
        themes._USER_THEMES_DIR = original
        themes._cache.clear()
        themes._mtime_map.clear()
        themes._path_to_name.clear()


@pytest.fixture(autouse=True)
def _isolate_theme_overrides(tmp_path):
    """把主題細部設定的 runtime 檔導向 per-test tmp（設計稿 08 · T1）。

    這層會被 `themes.get_active()` 疊到每一則彈幕上，沒隔離的話一條測試
    設的描邊會讓後面所有 /fire 的 textStyles 斷言跟著漂。
    """
    from server.services import theme_overrides

    original = theme_overrides._state.path
    theme_overrides._state.reset_for_tests(tmp_path / "theme_overrides.json")
    try:
        yield
    finally:
        theme_overrides._state.reset_for_tests(original)


@pytest.fixture(autouse=True)
def _isolate_display_layer(tmp_path):
    """把顯示層設定的 runtime 檔導向 per-test tmp。

    與 _isolate_ratelimit_ip 同模式：少了這個，任何打 /admin/display-layer
    的測試都會寫進真正的 runtime/display_layer.json，污染 repo 與其他測試。
    """
    from server.services import display_layer

    original = display_layer._state.path
    display_layer._state.reset_for_tests(tmp_path / "display_layer.json")
    try:
        yield
    finally:
        display_layer._state.reset_for_tests(original)


@pytest.fixture(autouse=True)
def _isolate_viewer_images(tmp_path):
    """觀眾外部圖片設定導向 per-test tmp，避免寫進真正的 runtime/viewer_images.json。"""
    from server.services import viewer_images

    original = viewer_images._state.path
    viewer_images._state.reset_for_tests(tmp_path / "viewer_images.json")
    try:
        yield
    finally:
        viewer_images._state.reset_for_tests(original)


@pytest.fixture(scope="session", autouse=True)
def _isolate_rate_limits_session(tmp_path_factory):
    """Session-scoped apps (the shared /ws server) must not read a developer's
    saved rate limits from the real runtime/rate_limits.json at create_app."""
    from server.services import rate_limits

    original = rate_limits._state.path
    rate_limits._state.reset_for_tests(
        tmp_path_factory.mktemp("danmu_rate_limits") / "rate_limits.json"
    )
    yield
    rate_limits._state.reset_for_tests(original)


@pytest.fixture(autouse=True)
def _isolate_rate_limits(tmp_path):
    """Per-test rate-limit overrides file, same pattern as _isolate_ratelimit_ip.

    Function-scoped autouse fixtures are set up before ``app``, so
    ``create_app`` reads this empty per-test file, never another test's saves.
    """
    from server.services import rate_limits

    original = rate_limits._state.path
    rate_limits._state.reset_for_tests(tmp_path / "rate_limits.json")
    try:
        yield
    finally:
        rate_limits._state.reset_for_tests(original)


@pytest.fixture(autouse=True)
def _isolate_ratelimit_ip(tmp_path):
    """Redirect ratelimit_ip runtime file to per-test tmp.

    Same pattern as _isolate_ws_auth: without this, any test that hits
    /admin/ratelimit/ip-rules would write to the real
    runtime/ratelimit_ip_rules.json and pollute across tests + repo.
    """
    from server.services import ratelimit_ip

    original = ratelimit_ip._state.path
    ratelimit_ip._state.reset_for_tests(tmp_path / "ratelimit_ip_rules.json")
    try:
        yield
    finally:
        ratelimit_ip._state.reset_for_tests(original)


@pytest.fixture(autouse=True)
def _isolate_ws_auth(tmp_path, request):
    """Isolate ws_auth runtime file per test to avoid cross-test pollution.

    Default posture: auth DISABLED (require_token=False, empty token), so
    the legacy system/browser tests that pre-date v4.8 don't all need to
    be touched. Tests that want to exercise the seeding-from-env or the
    secure-by-default behaviour can opt-out via the `ws_auth_raw_seed`
    marker, which leaves _state=None and the file untouched (letting the
    service seed normally on first get_state()).
    """
    from server.services import ws_auth as ws_auth_mod

    original_file = ws_auth_mod._state.path
    ws_auth_mod._state.reset_for_tests(tmp_path / "ws_auth.json")

    if "ws_auth_raw_seed" not in request.keywords:
        # Pre-populate as disabled so the next get_state() returns that
        # (skipping the secure-by-default seeding path).
        ws_auth_mod.set_state(require_token=False, token="")

    try:
        yield
    finally:
        ws_auth_mod._state.reset_for_tests(original_file)


_ws_logger = logging.getLogger("conftest.ws")
_ws_logger.propagate = False
if not _ws_logger.handlers:
    _ws_logger.addHandler(logging.NullHandler())
_ws_logger.setLevel(logging.INFO)


# ─── WS 伺服器輔助函式（供系統測試模組使用）────────────────────────────────


def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def wait_for_port(port: int, timeout: float = 5.0) -> bool:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=0.1):
                return True
        except OSError:
            time.sleep(0.05)
    return False


def wait_for_ws_count(minimum: int = 1, timeout: float = 2.0) -> bool:
    """等待 ws_client_count 達到 minimum（WS 伺服器非同步更新）"""
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        if update_ws_client_count.__module__:  # 確保 import 完整
            from server.services.ws_state import (  # ty: ignore[unresolved-import]
                get_ws_client_count,
            )

            if get_ws_client_count() >= minimum:
                return True
        time.sleep(0.05)
    return False


# ─── 共用 Flask /ws 伺服器 Session Fixture ───────────────────────────────────


@pytest.fixture(scope="module")
def ws_server_port(tmp_path_factory):
    """每個系統測試模組共用伺服器，離開時停止消費訊息。"""
    from gevent.pywsgi import WSGIServer

    from server.services import ws_auth as ws_auth_mod
    from server.ws import start_ws_broadcast

    original_require = Config.WS_REQUIRE_TOKEN
    original_token = Config.WS_AUTH_TOKEN
    original_origins = Config.WS_ALLOWED_ORIGINS
    original_ws_auth_file = ws_auth_mod._state.path

    Config.WS_REQUIRE_TOKEN = False
    Config.WS_AUTH_TOKEN = ""
    Config.WS_ALLOWED_ORIGINS = []
    # Point to a session-tmp path + seed as disabled before Flask /ws startup.
    # Per-test `_isolate_ws_auth` will redirect again to
    # a per-test tmp and re-seed as disabled, which is fine — the cache is
    # reset with `_state.reset_for_tests()` before each test.
    ws_auth_mod._state.reset_for_tests(tmp_path_factory.mktemp("ws_auth_session") / "ws_auth.json")
    ws_auth_mod.set_state(require_token=False, token="")

    port = find_free_port()
    ws_app = create_app(TestConfig)
    broadcaster = start_ws_broadcast()
    server = WSGIServer(("127.0.0.1", port), ws_app)
    thread = threading.Thread(
        target=server.serve_forever,
        daemon=True,
    )
    thread.start()

    try:
        if not wait_for_port(port, timeout=5.0):
            pytest.skip("WS server did not start in time; skipping system tests")
        yield port
    finally:
        broadcaster.kill()
        server.stop(timeout=2)
        thread.join(timeout=2)
        Config.WS_REQUIRE_TOKEN = original_require
        Config.WS_AUTH_TOKEN = original_token
        Config.WS_ALLOWED_ORIGINS = original_origins
        ws_auth_mod._state.reset_for_tests(original_ws_auth_file)


# ─────────────────────────────────────────────────────────────────────────────


class TestConfig(Config):
    TESTING = True
    # 測試預設不落地彈幕歷史。conftest 的 _isolate_danmu_history 只換得掉本行程
    # 的模組路徑；browser e2e 會在子行程另起一台 server，那裡的 init_history()
    # 讀的是真實路徑，monkeypatch 穿不過去 —— 實際上 runtime/danmu_history.jsonl
    # 就這樣被 browser 測試寫進 18 筆。專門驗落地的測試自己開啟。
    DANMU_HISTORY_PERSIST = False
    SECRET_KEY = "test-secret"
    ADMIN_PASSWORD = "test"
    FIRE_RATE_LIMIT = 2
    FIRE_RATE_WINDOW = 60
    WS_AUTH_TOKEN = ""


@pytest.fixture()
def app(tmp_path):
    fonts_dir = tmp_path / "fonts"
    fonts_dir.mkdir()

    original_dir = state.USER_FONTS_DIR
    state.USER_FONTS_DIR = str(fonts_dir)

    # Clear production filter rules before each test so they don't interfere
    filter_engine._rules = []
    FilterEngine._instance = None

    app = create_app(TestConfig)

    with app.app_context():
        yield app

    # reset globals
    state.USER_FONTS_DIR = original_dir
    FilterEngine._instance = None  # reset filter engine singleton between tests
    filter_engine._rules = []  # clear loaded production rules so tests start clean
    connection_manager.reset()
    settings_store.reset()
    rate_limiter.reset()
    reset_rate_limit_counters()
    reset_login_backoff()
    update_ws_client_count(0)
    eff_svc._cache.clear()
    eff_svc._mtime_map.clear()
    eff_svc._path_to_name.clear()
    eff_svc._last_scan = 0.0
    theme_svc._cache.clear()
    theme_svc._mtime_map.clear()
    theme_svc._path_to_name.clear()
    theme_svc._active_theme = "default"
    ws_queue.dequeue_all()
    sticker_svc.sticker_service._reset_for_tests()


@pytest.fixture()
def client(app):
    return app.test_client()
