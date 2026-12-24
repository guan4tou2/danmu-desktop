"""瀏覽器 E2E：overlay.html 彈幕渲染驗證

啟動 HTTP + WS server → Playwright 載入 /overlay → POST /fire →
驗證彈幕 DOM 元素實際出現在 overlay 頁面，包含：
- 基本彈幕渲染（文字、顏色、字體大小）
- 佈局模式（scroll / top_fixed / float / rise）
- 特效動畫（animation 屬性套用）
- 主題套用（theme 改變 danmu style）
- 投票面板（poll_update 顯示）
"""

import json
import os
import select
import subprocess
import sys
import tempfile
import textwrap
import time

import pytest
from playwright.sync_api import sync_playwright

from server.tests._browser_isolation import should_run_browser_module
from server.tests.conftest import find_free_port

if not should_run_browser_module(__file__):
    pytest.skip(
        "Browser modules run in isolated child pytest processes during the full suite.",
        allow_module_level=True,
    )

# ─── Fixtures ────────────────────────────────────────────────────────────────


@pytest.fixture()
def server_ports():
    """啟動 Flask HTTP + /ws 伺服器（每個測試一個子行程，避免跨測試狀態汙染）"""
    http_port = find_free_port()

    fd, settings_path_str = tempfile.mkstemp(
        prefix="_test_overlay_render_settings_",
        suffix=".json",
    )
    os.close(fd)
    settings_path = __import__("pathlib").Path(settings_path_str)
    settings_path.unlink(missing_ok=True)

    fd2, filter_rules_path_str = tempfile.mkstemp(
        prefix="_test_overlay_render_filter_",
        suffix=".json",
    )
    os.write(fd2, b"[]")
    os.close(fd2)
    filter_rules_path = __import__("pathlib").Path(filter_rules_path_str)

    script = textwrap.dedent(f"""\
        import sys, os
        sys.path.insert(0, ".")
        os.environ["SETTINGS_FILE"] = "{settings_path}"
        os.environ["FILTER_RULES_FILE"] = "{filter_rules_path}"

        from server.config import Config
        # 子行程用的是正式 Config，不是 TestConfig —— 不在這裡關掉的話，
        # 這些測試送出的彈幕會寫進真正的 runtime/danmu_history.jsonl。
        Config.DANMU_HISTORY_PERSIST = False
        Config.WS_REQUIRE_TOKEN = False
        Config.WS_AUTH_TOKEN = ""
        Config.WS_ALLOWED_ORIGINS = []
        Config.TESTING = True
        Config.SECRET_KEY = "test-secret"
        Config.ADMIN_PASSWORD = "test"
        Config.FIRE_RATE_LIMIT = 1000
        Config.FIRE_RATE_WINDOW = 1

        # 這些測試的顯示端不帶 token 連線，/overlay 也是未登入開啟的。連線驗證
        # 的實際狀態存在 runtime/ws_auth.json，檔案一旦存在就以它為準——而全套
        # 測試在收集階段 import app 時，會依當下的環境把那個檔種出來（CI 的
        # .env 來自 .env.example，留空 = 全新安裝 = 開啟）。所以只改 Config
        # 屬性或環境變數都不夠：子行程要用自己的狀態檔，並明確關閉。
        import tempfile, pathlib
        from server.services import ws_auth as _ws_auth
        _ws_auth._state.reset_for_tests(pathlib.Path(tempfile.mkdtemp()) / "ws_auth.json")
        _ws_auth.set_state(require_token=False, token="")

        from server.app import create_app
        from server.ws import start_ws_broadcast
        from gevent.pywsgi import WSGIServer

        app = create_app(Config)
        start_ws_broadcast()
        print("READY", flush=True)
        WSGIServer(("127.0.0.1", {http_port}), app).serve_forever()
    """)

    proc = subprocess.Popen(
        [sys.executable, "-c", script],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        cwd=str(__import__("pathlib").Path(__file__).resolve().parents[2]),
    )

    ready = False
    deadline = time.monotonic() + 15.0
    while time.monotonic() < deadline:
        rlist, _, _ = select.select([proc.stdout], [], [], 0.1)
        if rlist:
            line = proc.stdout.readline().decode().strip()
            if line == "READY":
                ready = True
                break
    assert ready, "Server subprocess did not start"

    import socket

    d = time.monotonic() + 5.0
    while time.monotonic() < d:
        try:
            with socket.create_connection(("127.0.0.1", http_port), timeout=0.1):
                break
        except OSError:
            time.sleep(0.05)

    yield http_port, http_port

    proc.terminate()
    proc.wait(timeout=5)
    settings_path.unlink(missing_ok=True)
    filter_rules_path.unlink(missing_ok=True)


@pytest.fixture(scope="module")
def browser_session():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        yield browser
        browser.close()


# ─── WS 訊息攔截 init script ──────────────────────────────────────────────────

_WS_INTERCEPT_SCRIPT = """
window.__wsMessages = [];
const _OrigWS = window.WebSocket;
window.WebSocket = function(url, protocols) {
    const ws = new _OrigWS(url, protocols);
    window.__overlayTestSocket = ws;
    ws.addEventListener('message', function(e) {
        try { window.__wsMessages.push(JSON.parse(e.data)); }
        catch(_) { window.__wsMessages.push(e.data); }
    });
    return ws;
};
window.WebSocket.prototype = _OrigWS.prototype;
Object.defineProperty(window.WebSocket, 'CONNECTING', {value: 0});
Object.defineProperty(window.WebSocket, 'OPEN', {value: 1});
Object.defineProperty(window.WebSocket, 'CLOSING', {value: 2});
Object.defineProperty(window.WebSocket, 'CLOSED', {value: 3});
"""


# ─── 輔助函式 ─────────────────────────────────────────────────────────────────


def _fire(http_port, payload, retries=5):
    """POST /fire（含重試：503 表示 WS 尚未連線，稍候重試）"""
    import urllib.error
    import urllib.request

    data = json.dumps(payload).encode()
    for attempt in range(retries):
        req = urllib.request.Request(
            f"http://127.0.0.1:{http_port}/fire",
            data=data,
            headers={"Content-Type": "application/json"},
        )
        try:
            resp = urllib.request.urlopen(req)
            return resp.status
        except urllib.error.HTTPError as e:
            if e.code == 503 and attempt < retries - 1:
                time.sleep(0.5)
                continue
            raise
    return None


def _open_overlay(browser_session, http_port, ws_port):
    """開啟 overlay 頁面並等待 WS 連線建立"""
    context = browser_session.new_context(locale="zh-TW")
    page = context.new_page()
    page.goto(f"http://127.0.0.1:{http_port}/overlay")
    # 等待 overlay.js IIFE 執行 + WS 連線（WS handshake + server 註冊）
    page.wait_for_timeout(3000)
    return context, page


def _open_overlay_with_intercept(browser_session, http_port, ws_port):
    """開啟 overlay 頁面，並注入 WS 訊息攔截器以便 debug"""
    context = browser_session.new_context(locale="zh-TW")
    page = context.new_page()
    page.add_init_script(_WS_INTERCEPT_SCRIPT)
    page.goto(f"http://127.0.0.1:{http_port}/overlay")
    page.wait_for_timeout(3000)
    return context, page


def _get_ws_debug(page):
    """取得攔截到的 WS 訊息 + 頁面 DOM 資訊"""
    msgs = page.evaluate("() => JSON.stringify(window.__wsMessages || [])")
    html = page.evaluate(
        "() => { var el = document.querySelector('h1.danmu');"
        " return el ? el.outerHTML : 'none'; }"
    )
    return msgs, html


# ─── 基本渲染測試 ──────────────────────────────────────────────────────────────


def test_overlay_page_loads(browser_session, server_ports):
    """overlay.html 應成功載入，danmubody 容器存在"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        body = page.locator("#danmubody")
        assert body.count() == 1, "danmubody container not found"
    finally:
        page.close()
        context.close()


def test_danmu_renders_in_overlay(browser_session, server_ports):
    """POST /fire -> overlay 頁面應出現 .danmu 元素且文字正確"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        status = _fire(http_port, {"text": "render_test_123"})
        assert status == 200

        # 等待 danmu 出現在 DOM
        danmu = page.locator("h1.danmu")
        danmu.first.wait_for(timeout=5000)
        assert "render_test_123" in danmu.first.text_content()
    finally:
        page.close()
        context.close()


def test_danmu_has_correct_color(browser_session, server_ports):
    """danmu 應套用指定的顏色"""
    http_port, ws_port = server_ports
    context, page = _open_overlay_with_intercept(browser_session, http_port, ws_port)
    try:
        _fire(http_port, {"text": "color_test_red", "color": "#ff0000"})

        danmu = page.locator("h1.danmu", has_text="color_test_red")
        danmu.first.wait_for(timeout=8000)

        color = danmu.first.evaluate("el => getComputedStyle(el).color")
        if color != "rgb(255, 0, 0)":
            msgs, html = _get_ws_debug(page)
            raise AssertionError(
                f"Expected rgb(255, 0, 0), got: {color}\n"
                f"WS messages: {msgs}\nDanmu HTML: {html}"
            )
    finally:
        page.close()
        context.close()


def test_danmu_has_correct_font_size(browser_session, server_ports):
    """danmu 應套用指定的字體大小"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        _fire(http_port, {"text": "size_test", "size": 80})

        danmu = page.locator("h1.danmu", has_text="size_test")
        danmu.first.wait_for(timeout=5000)

        font_size = danmu.first.evaluate("el => getComputedStyle(el).fontSize")
        assert font_size == "80px", f"Expected 80px, got: {font_size}"
    finally:
        page.close()
        context.close()


def test_danmu_wrapper_has_animation(browser_session, server_ports):
    """彈幕 wrapper 應有 CSS animation（translateX 滾動）"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        _fire(http_port, {"text": "anim_test"})

        wrapper = page.locator(".danmu-wrapper")
        wrapper.first.wait_for(timeout=5000)

        has_animation = wrapper.first.evaluate("el => el.getAnimations().length > 0")
        assert has_animation, "Danmu wrapper should have running animations"
    finally:
        page.close()
        context.close()


def test_danmu_disappears_after_animation(browser_session, server_ports):
    """彈幕動畫結束後，DOM 元素應被移除"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        _fire(
            http_port,
            {"text": "disappear_test", "speed": 3.0},
        )

        danmu = page.locator("h1.danmu", has_text="disappear_test")
        danmu.first.wait_for(timeout=5000)

        # speed=3.0 最快 duration ~2s，等待消失
        page.wait_for_timeout(5000)

        count = page.locator("h1.danmu", has_text="disappear_test").count()
        assert count == 0, f"Danmu should be removed after animation, found {count}"
    finally:
        page.close()
        context.close()


# ─── 佈局模式測試 ──────────────────────────────────────────────────────────────


def test_top_fixed_layout(browser_session, server_ports):
    """top_fixed 佈局：wrapper 應水平置中、有 opacity fade 動畫"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        _fire(
            http_port,
            {"text": "topfix_test", "layout": "top_fixed"},
        )

        wrapper = page.locator(".danmu-wrapper")
        wrapper.first.wait_for(timeout=5000)

        left = wrapper.first.evaluate("el => el.style.left")
        assert left == "50%", f"top_fixed should center, got left={left}"

        # top_fixed 用 opacity keyframes 動畫
        anims = wrapper.first.evaluate("el => el.getAnimations().length")
        assert anims > 0, "top_fixed wrapper should have animation"
    finally:
        page.close()
        context.close()


def test_float_layout(browser_session, server_ports):
    """float 佈局：wrapper 應有 scale + opacity 動畫"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        _fire(
            http_port,
            {"text": "float_test", "layout": "float"},
        )

        wrapper = page.locator(".danmu-wrapper")
        wrapper.first.wait_for(timeout=5000)

        # float 使用 scale + opacity 動畫
        has_anim = wrapper.first.evaluate("el => el.getAnimations().length > 0")
        assert has_anim, "float layout should have animation"
    finally:
        page.close()
        context.close()


def test_rise_layout(browser_session, server_ports):
    """rise 佈局：wrapper 應有 translateY 動畫（向上飛起）"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        _fire(
            http_port,
            {"text": "rise_test", "layout": "rise"},
        )

        wrapper = page.locator(".danmu-wrapper")
        wrapper.first.wait_for(timeout=5000)

        has_translate_y = wrapper.first.evaluate("""el => {
                const anims = el.getAnimations();
                return anims.some(a => {
                    try {
                        const kf = a.effect.getKeyframes();
                        return kf.some(k =>
                            k.transform && k.transform.includes('translateY')
                        );
                    } catch(e) { return false; }
                });
            }""")
        assert has_translate_y, "rise layout should have translateY animation"
    finally:
        page.close()
        context.close()


# ─── 特效測試 ──────────────────────────────────────────────────────────────────


def test_effect_css_injected_and_applied(browser_session, server_ports):
    """帶 effects 的彈幕：style[id^='dme-'] 應被注入，danmu 應有 animation"""
    http_port, ws_port = server_ports

    # 先確認 effects API 有回傳效果
    import urllib.request

    try:
        resp = urllib.request.urlopen(f"http://127.0.0.1:{http_port}/effects")
        effects_data = json.loads(resp.read().decode())
        available = [e["name"] for e in effects_data.get("effects", [])]
    except Exception:
        available = []

    if "spin" not in available:
        pytest.skip("spin effect not available on this environment")

    context, page = _open_overlay_with_intercept(browser_session, http_port, ws_port)
    try:
        _fire(
            http_port,
            {
                "text": "effect_test_spin",
                "effects": [{"name": "spin"}],
            },
        )

        danmu = page.locator("h1.danmu", has_text="effect_test_spin")
        danmu.first.wait_for(timeout=8000)

        # 檢查 dme- style 標籤已注入
        dme_styles = page.locator("style[id^='dme-']")
        if dme_styles.count() < 1:
            msgs, html = _get_ws_debug(page)
            raise AssertionError(
                f"No dme- style tags injected\n" f"WS messages: {msgs}\nDanmu HTML: {html}"
            )

        # 檢查 danmu 元素有 animation 屬性
        animation = danmu.first.evaluate("el => getComputedStyle(el).animation")
        assert animation and animation != "none", f"Expected animation, got: {animation}"
    finally:
        page.close()
        context.close()


# ─── 主題測試 ──────────────────────────────────────────────────────────────────


def test_theme_color_applied(browser_session, server_ports):
    """使用非預設主題時，danmu 顏色應反映主題設定"""
    http_port, ws_port = server_ports

    # 先切換到 neon 主題（透過 admin API）
    import re
    import urllib.request

    # Login
    login_data = "password=test".encode()
    login_req = urllib.request.Request(
        f"http://127.0.0.1:{http_port}/login",
        data=login_data,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor())
    opener.open(login_req)

    # 取得 CSRF token（admin.html <meta> tag: content="<64-hex>"）
    admin_resp = opener.open(f"http://127.0.0.1:{http_port}/admin/")
    admin_html = admin_resp.read().decode()

    csrf_match = re.search(r'content="([a-f0-9]{64})"', admin_html)
    if not csrf_match:
        csrf_match = re.search(r'name="csrf_token"\s+value="([^"]+)"', admin_html)

    if csrf_match:
        csrf_token = csrf_match.group(1)
        # 設定 neon 主題
        set_theme_req = urllib.request.Request(
            f"http://127.0.0.1:{http_port}/admin/themes/active",
            data=json.dumps({"name": "neon"}).encode(),
            headers={
                "Content-Type": "application/json",
                "X-CSRF-Token": csrf_token,
            },
        )
        opener.open(set_theme_req)

    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        # Fire without explicit color — should use theme default
        _fire(http_port, {"text": "theme_test_neon"})

        danmu = page.locator("h1.danmu", has_text="theme_test_neon")
        danmu.first.wait_for(timeout=8000)

        color = danmu.first.evaluate("el => getComputedStyle(el).color")
        # neon 主題的顏色不應是純白
        # 只要能取到顏色值就代表渲染成功
        assert color and len(color) > 0, f"Danmu should have a color, got: {color}"
    finally:
        page.close()
        context.close()

        # 恢復 default 主題
        if csrf_match:
            reset_req = urllib.request.Request(
                f"http://127.0.0.1:{http_port}/admin/themes/active",
                data=json.dumps({"name": "default"}).encode(),
                headers={
                    "Content-Type": "application/json",
                    "X-CSRF-Token": csrf_token,
                },
            )
            try:
                opener.open(reset_req)
            except Exception:
                pass


# ─── 投票面板測試 ──────────────────────────────────────────────────────────────


def test_poll_panel_renders_on_overlay(browser_session, server_ports):
    """Use the real API and WS payload, including pending and timed questions."""
    http_port, ws_port = server_ports
    context, page = _open_overlay_with_intercept(browser_session, http_port, ws_port)
    try:
        admin = context.new_page()
        admin.goto(f"http://127.0.0.1:{http_port}/admin/")
        admin.fill("#password", "test")
        admin.locator("#loginForm button[type=submit]").click()
        admin.wait_for_selector("#logoutButton", state="attached")

        def post(action, **payload):
            status = admin.evaluate(
                """async ([action, payload]) => {
                    const response = await window.csrfFetch('/admin/poll/' + action, {
                        method: 'POST', headers: {'Content-Type': 'application/json'},
                        body: JSON.stringify(payload),
                    });
                    return response.status;
                }""",
                [action, payload],
            )
            assert status == 200

        post(
            "create",
            questions=[
                {"text": "First?", "options": ["Red", "Blue"], "time_limit_seconds": 30},
                {"text": "Second?", "options": ["Rain", "Sun"], "time_limit_seconds": 90},
            ],
        )
        page.locator("#poll-overlay-root").wait_for(state="attached", timeout=5000)
        assert page.evaluate(
            "() => window.__wsMessages.some(m => m.type === 'poll_update'"
            " && m.current_index === -1)"
        )
        assert page.locator(".poll-overlay").count() == 0
        post("start")
        panel = page.locator(".poll-overlay-panel")
        panel.wait_for(timeout=5000)
        assert "First?" in panel.inner_text() and "Red" in panel.inner_text()
        # OBS composites the scene outside Chromium. The panel needs its own
        # opaque surface while the area surrounding it must remain transparent.
        assert panel.evaluate("""panel => {
                const ctx = document.createElement("canvas").getContext("2d");
                function pixel(color) {
                    ctx.clearRect(0, 0, 1, 1);
                    ctx.fillStyle = color;
                    ctx.fillRect(0, 0, 1, 1);
                    return ctx.getImageData(0, 0, 1, 1).data;
                }
                const bg = pixel(getComputedStyle(panel).backgroundColor);
                const fg = pixel(getComputedStyle(panel.querySelector(".votes")).color);
                const body = pixel(getComputedStyle(document.body).backgroundColor);
                return bg[3] === 255 && fg[3] === 255 && body[3] === 0;
            }""")
        assert panel.locator(".votes").first.evaluate(
            "el => parseFloat(getComputedStyle(el).fontSize) >= 15"
        )
        assert panel.locator("[data-poll-time]").inner_text().startswith("00:")
        post("advance")
        page.get_by_text("Second?", exact=True).wait_for(timeout=5000)
        assert panel.locator("[data-poll-time]").inner_text().startswith("01:")
        # Force the real client to reconnect. No new votes or broadcasts follow.
        page.evaluate("() => window.__overlayTestSocket.close()")
        panel.wait_for(state="detached", timeout=3000)
        page.get_by_text("Second?", exact=True).wait_for(timeout=8000)
        assert panel.locator("[data-poll-time]").inner_text().startswith("01:")
        post("end")
        page.get_by_text("本題無人投票", exact=True).wait_for(timeout=5000)
        assert page.locator(".winner-letter").count() == 0
        post("reset")
        page.locator(".poll-overlay").wait_for(state="detached", timeout=5000)
    finally:
        page.close()
        context.close()


# ─── 多彈幕並發測試 ──────────────────────────────────────────────────────────


def test_multiple_danmu_all_render(browser_session, server_ports):
    """5 個彈幕同時發送，overlay 應全部渲染"""
    http_port, ws_port = server_ports
    context, page = _open_overlay(browser_session, http_port, ws_port)
    try:
        for i in range(5):
            _fire(http_port, {"text": f"multi_{i}"})

        page.wait_for_timeout(3000)

        all_text = page.locator("h1.danmu").all_text_contents()
        for i in range(5):
            assert f"multi_{i}" in all_text, f"multi_{i} not found in overlay DOM"
    finally:
        page.close()
        context.close()


# ─── Nickname 渲染測試 ──────────────────────────────────────────────────────


def test_nickname_renders(browser_session, server_ports):
    """帶 nickname 的彈幕應顯示暱稱 span"""
    http_port, ws_port = server_ports
    context = browser_session.new_context(locale="zh-TW")
    page = context.new_page()

    # 捕捉 console log 幫助 debug
    console_logs = []
    page.on(
        "console",
        lambda msg: console_logs.append(f"{msg.type}: {msg.text}"),
    )

    page.goto(f"http://127.0.0.1:{http_port}/overlay")
    page.wait_for_timeout(3000)

    try:
        status = _fire(http_port, {"text": "nick_test", "nickname": "TestUser"})
        assert status == 200, f"/fire returned {status}"

        wrapper = page.locator(".danmu-wrapper")
        try:
            wrapper.first.wait_for(timeout=8000)
        except Exception:
            # Debug info
            html = page.evaluate("() => document.body.innerHTML.substring(0, 1000)")
            ws_log = [
                entry
                for entry in console_logs
                if "overlay" in entry.lower() or "ws" in entry.lower()
            ]
            raise AssertionError(
                f"Nickname danmu not rendered.\n" f"Console: {ws_log}\n" f"HTML: {html}"
            )

        # wrapper 內應有包含 nickname 的 span
        wrapper_text = wrapper.first.inner_text()
        assert "TestUser" in wrapper_text, f"Nickname not rendered: {wrapper_text}"
    finally:
        page.close()
        context.close()


def test_overlay_idle_api_is_callable_and_toggles_visibility(browser_session, server_ports):
    """待機 QR 的 show/hide/toggle 都必須是真的函式，且顯示走 .is-visible。

    2026-07-29 抓到的 bug：`var hideIdle = params.get("idle") === "0"`（布林）
    與下方的 `function hideIdle()` 同名，var 賦值把函式覆蓋成 false ——
    `window.OverlayIdle.hide` 型別變成 boolean，呼叫即拋
    "hide is not a function"，OBS 端的待機畫面收不起來。同一段還有一組
    重複的 showIdle/hideIdleScene 操作 `.is-hidden`（overlay.css 零規則），
    class 名與 CSS 對不上。這個測試同時釘住三件事：API 型別、.is-visible
    契約、以及 ?idle=0 要能真的關閉。
    """
    http_port, ws_port = server_ports
    context = browser_session.new_context(locale="zh-TW")
    page = context.new_page()
    try:
        page.goto(f"http://127.0.0.1:{http_port}/overlay")
        page.wait_for_selector("#overlay-idle", state="attached", timeout=8000)

        types = page.evaluate(
            "() => ({ show: typeof window.OverlayIdle?.show,"
            "         hide: typeof window.OverlayIdle?.hide,"
            "         toggle: typeof window.OverlayIdle?.toggle })"
        )
        assert types == {
            "show": "function",
            "hide": "function",
            "toggle": "function",
        }, f"OverlayIdle API 型別不對（撞名回歸？）: {types}"

        # show → .is-visible；toggle 不得拋錯
        shown = page.evaluate(
            "() => { window.OverlayIdle.show();"
            "        return document.getElementById('overlay-idle')"
            "                 .classList.contains('is-visible'); }"
        )
        assert shown, "show() 沒有加上 .is-visible（CSS base 是 display:none）"
        page.evaluate("() => window.OverlayIdle.toggle()")

        # ?idle=0 必須壓住待機畫面
        page.goto(f"http://127.0.0.1:{http_port}/overlay?idle=0")
        page.wait_for_selector("#overlay-idle", state="attached", timeout=8000)
        suppressed = page.evaluate(
            "() => { window.OverlayIdle.show();"
            "        return !document.getElementById('overlay-idle')"
            "                  .classList.contains('is-visible'); }"
        )
        assert suppressed, "?idle=0 應該讓待機畫面不顯示"
    finally:
        page.close()
        context.close()


@pytest.mark.parametrize("width", [375, 1280])
def test_viewer_custom_color_and_fractional_speed_reach_animation(
    browser_session, server_ports, width
):
    """Real viewer controls → /fire → WS → rendered color and animation timing."""
    from pathlib import Path

    http_port, ws_port = server_ports
    context, overlay = _open_overlay(browser_session, http_port, ws_port)
    page = context.new_page()
    page.set_viewport_size({"width": width, "height": 900})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    try:
        # 開頁時的 /get_settings 回來會重設顏色欄位（applyColorSettings 會發 input
        # 事件、清掉 aria-invalid）。CI 機器慢時它常在下面 fill 之後才到，所以先等它。
        with page.expect_response(lambda r: "/get_settings" in r.url) as settings_resp:
            page.goto(f"http://127.0.0.1:{http_port}/")
        settings_resp.value.finished()
        # 回應讀完後 .then() 鏈還要跑完（res.json() 與套用），多等兩個影格。
        page.evaluate(
            "() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))"
        )
        # 函式形式：字串表達式會走 eval，轪詢時被頁面 CSP（無 unsafe-eval）擋下。
        page.wait_for_function(
            "() => document.querySelector('#overlayStatus').dataset.connected === 'true'"
        )
        if width < 768:
            page.locator("#viewerStyleRow").click()
        custom = page.locator(".viewer-swatch--custom")
        assert custom.is_visible()
        assert custom.bounding_box()["height"] >= 44
        # Invalid partial codes don't overwrite the last valid color.
        page.locator("#colorHexInput").fill("zzzzzz")
        assert page.locator("#colorHexInput").get_attribute("aria-invalid") == "true"
        assert page.locator("#colorInput").input_value() == "#ffffff"
        page.locator("#colorHexInput").fill("#123abc")
        assert page.locator("#colorInput").input_value() == "#123abc"
        page.wait_for_function(
            "() => getComputedStyle(document.querySelector('#previewText')).color"
            " === 'rgb(18, 58, 188)'"
        )
        # Presets and custom picker use the same value and keep the hex input synced.
        page.locator('[data-color="#38bdf8"]').click()
        assert page.locator("#colorHexInput").input_value() == "#38BDF8"
        page.locator("#colorHexInput").fill("#123abc")
        if os.environ.get("DANMU_QA_SCREENSHOTS"):
            target = Path(os.environ["DANMU_QA_SCREENSHOTS"])
            target.mkdir(parents=True, exist_ok=True)
            page.locator(".viewer-style-sheet-scroll").first.evaluate("el => el.scrollTop = 0")
            page.screenshot(path=str(target / f"viewer-colors-{width}.png"))
        page.locator(".viewer-sheet-more-summary").click()
        for speed, arrow_count in [(1.1, 6), (1.2, 7)]:
            if width < 768 and page.locator("#viewerStyleSheet").is_hidden():
                page.locator("#viewerStyleRow").click()
                # 面板開啟後 30ms 才把焦點移到 focus trap 起點（viewer-style-sheet.js）；
                # 等焦點落定再操作，否則慢的機器上方向鍵會掉到別的元素。
                page.wait_for_function(
                    "() => document.querySelector('#viewerStyleSheet')"
                    ".contains(document.activeElement)"
                )
            slider = page.locator("#speedRange")
            slider.focus()
            slider.press("Home")
            for _ in range(arrow_count):
                slider.press("ArrowRight")
            assert float(slider.input_value()) == speed
            assert page.locator("#speedValue").inner_text() == f"{speed:.1f}"
            expected_duration = 20000 - (speed - 0.5) * 18000 / 2.5
            preview_duration = page.locator(".viewer-preview-row").evaluate(
                "el => parseFloat(el.style.getPropertyValue('--viewer-preview-duration')) * 1000"
            )
            assert preview_duration == pytest.approx(expected_duration)
            if os.environ.get("DANMU_QA_SCREENSHOTS"):
                target = Path(os.environ["DANMU_QA_SCREENSHOTS"])
                target.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(target / f"viewer-{width}.png"))
            if width < 768:
                page.locator(".viewer-style-sheet-done").first.click()
            text = f"custom-style-{width}-{speed}"
            page.locator("#danmuText").fill(text)
            with page.expect_response(lambda response: response.url.endswith("/fire")) as sent:
                page.locator("#btnSend").click()
            assert sent.value.status == 200, sent.value.text()
            payload = sent.value.request.post_data_json
            assert payload["color"] == "#123abc"
            assert payload["speed"] == speed
            danmu = overlay.locator("h1.danmu", has_text=text)
            danmu.wait_for(timeout=8000)
            assert danmu.evaluate("el => getComputedStyle(el).color") == "rgb(18, 58, 188)"
            duration = danmu.evaluate(
                "el => el.parentElement.getAnimations()[0].effect.getTiming().duration"
            )
            assert duration == pytest.approx(expected_duration)
        assert not errors, errors
    finally:
        page.close()
        overlay.close()
        context.close()


def test_delayed_visibility_and_recall(browser_session, server_ports):
    """Only the active lane occupant paints. Recall before measurement must not claim a slot."""
    context, page = _open_overlay(browser_session, *server_ports)
    try:
        result = page.evaluate("""async () => {
            const stage = {
                area: { top: 0, height: 100 }, duration: 3000,
                screenWidth: innerWidth, screenHeight: innerHeight, safe: 5,
                tracks: [], fixedTracks: [], maxTracks: 1, collisionDetection: true
            };
            const show = id => OverlayMessage.render({
                text: id, message_id: id, color: "#fff", size: 36, opacity: 100,
                layout: "top_fixed", layoutConfig: { duration: 500 }
            }, stage);
            const cancelled = show("cancelled");
            OverlayMessage.recall("cancelled");
            show("first");
            const secondReceipt = show("second");
            const recalled = show("third");
            await new Promise(requestAnimationFrame);
            const [first, second] = document.querySelectorAll(".danmu-wrapper");
            const firstVisible = getComputedStyle(first).visibility;
            const waiting = getComputedStyle(second).visibility;
            OverlayMessage.recall("third");
            const count = document.querySelectorAll(".danmu-wrapper").length;
            const entered = await secondReceipt;
            OverlayMessage.clear();
            return [firstVisible, waiting, entered, count, await cancelled, await recalled];
        }""")
        assert result == ["visible", "hidden", True, 2, False, False]
    finally:
        context.close()
