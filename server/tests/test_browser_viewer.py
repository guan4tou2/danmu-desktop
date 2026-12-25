"""瀏覽器系統測試：viewer 主頁 (`/`, `server/static/js/main.js` +
`server/templates/index.html`) 的 v5.4.0 新行為。

涵蓋範圍（P1, TODOS.md「建立 viewer 頁 browser test 套件」）：
  1. sendbar 狀態列 — overlay 離線時顯示 i18n `overlayOfflineFire` 文案，
     FIRE 按鈕文字維持短版（不遮擋 input placeholder），且離線狀態列不會
     自動消失（回歸保護：2026-07-07 uiux polish F12 fix）。
  2. 投票即時確認 — 投票後選項出現 `.is-voted` + 「已投出」標記，且絕不
     顯示票數/百分比（`.viewer-poll-option-stat` 不存在，產品鐵則）。
  3. 重連 toast — `.viewer-reconnected-toast` 在離線→恢復連線後出現，
     約 2 秒後消失。
  4. 色票 i18n — 6 個色票的 aria-label 依語言渲染成人話色名。
  5. （加分）行動視口 375px 下 sendbar 與狀態列不重疊。

架構仿照 `test_browser_admin.py`：session-scoped `live_url` + module-scoped
`browser_session`。viewer 頁不需要登入，所以沒有 `logged_context`；poll 相關
測試用 `admin_http` —— 一個獨立 BrowserContext，登入後從 admin 分頁內部發
`fetch` 打 `/admin/poll/*`（不用 urllib，理由見該 fixture 上方說明）。
"""

from __future__ import annotations

import json
import threading

import pytest
from playwright.sync_api import sync_playwright

from server.app import create_app
from server.tests._browser_isolation import should_run_browser_module
from server.tests.conftest import TestConfig, find_free_port, wait_for_port

if not should_run_browser_module(__file__):
    pytest.skip(
        "Browser modules run in isolated child pytest processes during the full suite.",
        allow_module_level=True,
    )


# ─── 測試專用設定（關閉 rate limit 限制）─────────────────────────────────────


class BrowserTestConfig(TestConfig):
    """瀏覽器測試用設定：提高 rate limit 避免連續操作被封鎖"""

    LOGIN_RATE_LIMIT = 1000
    LOGIN_RATE_WINDOW = 1
    ADMIN_RATE_LIMIT = 1000
    ADMIN_RATE_WINDOW = 1
    FIRE_RATE_LIMIT = 1000
    FIRE_RATE_WINDOW = 1
    API_RATE_LIMIT = 1000
    API_RATE_WINDOW = 1


# ─── Session Fixtures ─────────────────────────────────────────────────────────


@pytest.fixture(scope="session")
def live_url():
    """啟動真實 HTTP 伺服器（session 共用）"""
    from gevent.pywsgi import WSGIServer

    app = create_app(BrowserTestConfig)
    port = find_free_port()
    server = WSGIServer(("127.0.0.1", port), app, log=None, error_log=None)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    # serve_forever() runs on that thread and is what starts accepting; yielding
    # straight away races the first goto() against a socket that isn't listening.
    assert wait_for_port(port, timeout=5.0), f"HTTP server never came up on port {port}"
    yield f"http://127.0.0.1:{port}"
    server.stop()


@pytest.fixture(scope="module")
def browser_session():
    """啟動一個 headless Chromium（module 共用，理由同 test_browser_admin.py）"""
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        yield browser
        browser.close()


@pytest.fixture()
def viewer_page(browser_session, live_url):
    """乾淨的 viewer 頁 page，每個測試獨立 context

    明確指定 locale：i18n.js 的 detectLang() 沒有存過語言時會看
    `navigator.language`，所以預設 en-US 的 context 會渲染英文，而本模組多處
    斷言中文文案。釘死 locale 也讓測試不受執行環境語系影響。
    """
    context = browser_session.new_context(locale="zh-TW")
    page = context.new_page()
    yield page, live_url
    # 測試裡的攔截函式會呼叫 route.fetch()。頁面關閉時它若還在等回應，會丟
    # "Response has been disposed"，在收尾階段算成 ERROR（CI 偶發）。先撤掉
    # 所有攔截，並忽略正在進行中那一筆的錯誤。
    page.unroute_all(behavior="ignoreErrors")
    page.close()
    context.close()


# ─── Admin API helper ────────────────────────────────────────────────────────
#
# 投票必須透過 /admin/poll/create 建立，該路由要登入 + CSRF token。用
# Playwright 的 APIRequestContext 而不是 urllib：
#
#   • cookie 行為與瀏覽器一致。`.env` 若設 ENV=production（本機常見），
#     SESSION_COOKIE_SECURE 會是 True，而 Secure cookie 在 http:// 下不會被
#     urllib 回送 —— 登入看似成功，下一個請求卻已經登出，CSRF meta 是空的。
#     Playwright 把 localhost 視為 secure context，不受影響。
#   • 因此不論 ENV=production 還是 development 都能跑，測試不再挑環境。
#
# 登入走真實表單（同 test_browser_admin.py），CSRF 從 <meta name="csrf-token">
# 讀 —— 那是 admin.html 唯一放 token 的地方。


class _AdminApiClient:
    """已登入的 admin API client：請求從 admin 分頁內部發出

    刻意用頁內 `fetch` 而不是 Playwright 的 `context.request`。後者雖然掛在
    BrowserContext 上，實測打 /admin/poll/create 會拿到 403（CSRF 不符）——
    送出的請求沒有帶上登入後的 session cookie。頁內 fetch 是同源請求，
    session 與 CSRF 必然一致，也最接近真實使用者的行為。
    """

    def __init__(self, context, live_url: str):
        self.live_url = live_url
        self.page = context.new_page()
        self.page.goto(f"{live_url}/admin/")
        self.page.wait_for_selector("#loginForm", timeout=8000)
        self.page.fill("#password", "test")
        self.page.locator("#loginForm button[type=submit]").click()
        self.page.wait_for_selector("#logoutButton", timeout=15000)
        self.csrf_token = self.page.evaluate(
            "() => document.querySelector('meta[name=\"csrf-token\"]')?.content || ''"
        )
        assert self.csrf_token, "admin 頁的 <meta name=csrf-token> 是空的（登入沒成功？）"

    def post_json(self, path: str, payload: dict) -> tuple:
        status, body = self.page.evaluate(
            """async ({ path, payload, token }) => {
                const resp = await fetch(path, {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-Token": token,
                    },
                    body: JSON.stringify(payload),
                });
                let body = {};
                try { body = await resp.json(); } catch (_) {}
                return [resp.status, body];
            }""",
            {"path": path, "payload": payload, "token": self.csrf_token},
        )
        return status, body


@pytest.fixture()
def admin_http(browser_session, live_url):
    """已登入的 admin API client，測試結束後重置投票狀態"""
    context = browser_session.new_context(locale="zh-TW")
    client = _AdminApiClient(context, live_url)
    yield client
    # Best-effort cleanup: reset poll so state doesn't leak into next test.
    try:
        client.post_json("/admin/poll/reset", {})
    except Exception:
        pass
    context.close()


def _create_and_start_poll(admin_http, question: str, options: list):
    """建立並啟動一個 legacy 單題投票（POST /admin/poll/create 立即啟動）"""
    status, body = admin_http.post_json(
        "/admin/poll/create", {"question": question, "options": options}
    )
    assert status == 200, f"poll create failed: {status} {body}"
    return body


# ─── 1. sendbar 狀態列（離線 / 滿載）─────────────────────────────────────────


def _mock_display(page, count):
    """Keep both readiness polling endpoints consistent with the fake overlay."""
    display = {
        "mode": "live",
        "overlay_count": count,
        "queue_size": 0,
        "session_status": "idle",
        "session_name": None,
    }
    page.route(
        "**/overlay_status",
        lambda route: route.fulfill(
            status=200,
            content_type="application/json",
            body=json.dumps(display),
        ),
    )

    def session_state(route):
        response = route.fetch()
        payload = response.json()
        payload["display"] = display
        route.fulfill(response=response, json=payload)

    page.route("**/session/public-state", session_state)


def _go_offline(page):
    _mock_display(page, 0)


@pytest.mark.parametrize("lang", ["zh", "en", "ja", "ko"])
def test_narrow_viewer_status_shortcuts_and_nickname_input(viewer_page, lang):
    page, live_url = viewer_page
    _mock_display(page, 1)
    page.set_viewport_size({"width": 320, "height": 568})
    page.goto(f"{live_url}/?lang={lang}")
    page.wait_for_selector('#overlayStatus[data-connected="true"]')
    assert page.locator("#overlayLabel").is_visible()
    # 2026-12-24：樣式色點與表情按鈕都在輸入框裡，首屏沒有暱稱卡（D14）。
    pill = page.locator("#sendbarPill")
    for sel in ("#viewerStyleRow", "#emojiToggle", "#danmuText", "#btnSend"):
        assert pill.locator(sel).count() == 1, f"{sel} 不在送出列裡"
        box = page.locator(sel).bounding_box()
        assert box and box["x"] >= 0 and box["x"] + box["width"] <= 320, f"{sel} 超出 320 寬"
    assert page.locator("#emojiToggle").bounding_box()["height"] >= 44
    assert page.locator("#viewerStyleRow").bounding_box()["height"] >= 44
    assert page.locator("#viewerNameAsk").count() == 0
    page.locator("#emojiToggle").click()
    quick = page.locator(".viewer-emoji-panel-quick")
    assert quick.is_visible()
    assert quick.evaluate("el => el.scrollWidth <= el.clientWidth")
    page.locator("#danmuText").focus()
    assert pill.evaluate("el => getComputedStyle(el).outlineWidth == '2px'")


def test_mobile_retry_replaces_failed_status_and_preserves_message(viewer_page):
    page, live_url = viewer_page
    _mock_display(page, 1)
    page.set_viewport_size({"width": 375, "height": 812})
    pending = []
    page.route("**/fire", lambda route: pending.append(route))
    page.goto(f"{live_url}/")
    draft, send = page.locator("#danmuText"), page.locator("#btnSend")
    draft.fill("再試一次")
    with page.expect_request("**/fire"):
        send.click()
    assert send.get_attribute("aria-busy") == "true"
    assert page.locator("#btnSendIcon").is_hidden()
    assert page.locator("#btnSendSpinner").is_visible()
    pending[0].fulfill(status=503, json={"error": "暫時無法送出"})
    page.locator("#sendStatusBanner.is-blocked").wait_for()
    assert draft.input_value() == "再試一次"
    with page.expect_request("**/fire"):
        send.click()
    assert page.locator("#sendStatusBanner").is_hidden()
    pending[1].fulfill(status=200, json={"status": "sent"})
    page.locator("#sendStatusBanner.is-sent").wait_for()
    assert page.get_by_text("已送出", exact=True).count() == 1
    assert page.get_by_text("暫時無法送出").count() == 0
    assert send.get_attribute("aria-busy") == "false"


@pytest.mark.parametrize("status", ["sent", "queued", "queued_for_review"])
def test_pending_fire_preserves_next_draft(viewer_page, status):
    page, live_url = viewer_page
    _mock_display(page, 1)
    pending = []
    page.route("**/fire", lambda route: pending.append(route))
    page.goto(f"{live_url}/")

    draft = page.locator("#danmuText")
    send = page.locator("#btnSend")
    draft.fill("第一則")
    with page.expect_request("**/fire"):
        send.click()
    draft.fill("下一則")
    assert send.is_disabled()
    draft.press("Enter")
    assert len(pending) == 1
    assert pending[0].request.post_data_json["text"] == "第一則"
    pending[0].fulfill(status=200 if status == "sent" else 202, json={"status": status})

    page.locator("#sendStatusBanner").wait_for(state="visible")
    assert draft.input_value() == "下一則"
    assert page.locator("#charCount").text_content() == "3/100"
    if status == "sent":
        assert page.locator("#sendStatusBanner").text_content() == "已送出"
        assert page.locator(".viewer-sent-text").text_content() == "第一則"
    elif status == "queued":
        assert page.locator(".viewer-sendbar-meta__hint").text_content() == "等待顯示"
        assert "畫面已滿" in page.locator("#sendStatusBanner").text_content()


def test_queued_for_review_gives_feedback_and_clears_input(viewer_page):
    """/fire 命中人工審核規則時回 202 + queued_for_review。

    以前 viewer 只認 sent / queued，這條路徑沒有任何回饋：輸入框不清、沒有提示，
    觀眾會以為沒送成功而重送。現在要清掉輸入，且提示明說「等待審核」。
    """
    page, live_url = viewer_page
    _mock_display(page, 1)
    fires = []

    def fire(route):
        fires.append(route.request.post_data)
        route.fulfill(
            status=202,
            content_type="application/json",
            body=json.dumps({"status": "queued_for_review", "queue_id": "q1"}),
        )

    page.route("**/fire", fire)
    page.goto(f"{live_url}/")

    page.locator("#danmuText").fill("這句會進審核")
    page.locator("#btnSend").click()

    page.wait_for_function("() => document.querySelector('#danmuText').value === ''")
    assert len(fires) == 1
    # 回饋走 banner（role=status）：提示行會立刻被冷卻倒數覆蓋。
    banner = page.locator("#sendStatusBanner")
    assert "等待主辦方審核" in banner.text_content()
    assert "is-queued" in banner.get_attribute("class")
    assert "is-sent" not in banner.get_attribute("class")


def test_screen_off_shows_one_chip_one_card_one_hint(viewer_page):
    """大螢幕未開時，畫面上只有頂欄灰 chip 與一張說明卡。

    2026-12-24 起送出列整個收起來：沒有大螢幕時送出一定被伺服器拒絕（503），
    留著輸入框只是讓人寫了送不出去。**沒有**紅色警語橫幅。"""
    page, live_url = viewer_page
    _go_offline(page)
    page.goto(f"{live_url}/")
    page.wait_for_selector(".viewer-screenoff-card:not([hidden])", timeout=8000)

    chip = page.locator("#overlayStatus")
    assert "大螢幕未開" in chip.text_content()

    card = page.locator("[data-viewer-screenoff-card]")
    assert card.is_visible()
    assert "現場大螢幕還沒開啟" in card.text_content()
    assert "留言框" in card.text_content()
    assert not page.locator(".viewer-sendbar").is_visible()

    # 舊的紅色警語橫幅必須留空（元素還在，給 main.js 的其他狀態用）
    status_row = page.locator("#sendbarStatusRow")
    assert status_row.get_attribute("hidden") is not None or status_row.text_content().strip() == ""


def test_send_button_keeps_arrow_when_screen_is_off(viewer_page):
    """設計稿 05 · V4：未開時送出鍵維持箭頭、轉灰，不把說明文字塞進按鈕
    （那會把 input 的 flex:1 寬度擠掉、蓋住 placeholder）。"""
    page, live_url = viewer_page
    _go_offline(page)
    page.goto(f"{live_url}/")
    page.wait_for_selector(".viewer-screenoff-card:not([hidden])", timeout=8000)

    btn = page.locator("#btnSend")
    assert btn.get_attribute("data-state") == "offline"
    assert btn.is_disabled()
    # 箭頭圖示不該被藏起來
    assert "hidden" not in (page.locator("#btnSendIcon").get_attribute("class") or "")

    # Placeholder must remain intact on the input element.
    placeholder = page.locator("#danmuText").get_attribute("placeholder")
    assert placeholder, "danmuText should keep its placeholder text"


def test_screen_off_hint_does_not_disappear(viewer_page):
    """離線說明不應在數秒後自動消失（overlay 仍離線）；大螢幕斷線時輸入框裡的
    草稿要留著，連回來後原樣出現。"""
    page, live_url = viewer_page
    state = {"count": 1}

    def overlay(route):
        route.fulfill(
            status=200,
            content_type="application/json",
            body=json.dumps(
                {
                    "mode": "live",
                    "overlay_count": state["count"],
                    "queue_size": 0,
                    "session_status": "idle",
                    "session_name": None,
                }
            ),
        )

    def session_state(route):
        payload = route.fetch().json()
        payload["display"] = {
            "mode": "live",
            "overlay_count": state["count"],
            "queue_size": 0,
            "session_status": "idle",
            "session_name": None,
        }
        route.fulfill(json=payload)

    page.route("**/overlay_status", overlay)
    page.route("**/session/public-state", session_state)
    page.goto(f"{live_url}/")
    page.wait_for_selector('#overlayStatus[data-connected="true"]', timeout=8000)
    page.fill("#danmuText", "斷線前寫的")

    state["count"] = 0
    page.wait_for_selector(".viewer-screenoff-card:not([hidden])", timeout=8000)
    # Wait past a full poll interval (2s) + some margin.
    page.wait_for_timeout(3000)
    assert page.locator("[data-viewer-screenoff-card]").is_visible()
    assert not page.locator(".viewer-sendbar").is_visible()

    state["count"] = 1
    page.wait_for_selector("#danmuText", state="visible", timeout=8000)
    assert page.locator("#danmuText").input_value() == "斷線前寫的"


def test_screen_on_clears_the_offline_surfaces(viewer_page):
    """大螢幕上線時，chip 轉綠、說明卡收起、送出列下方換回「暱稱 · 改暱稱」
    （對照組，確保上面的測試真的在測離線分支）"""
    page, live_url = viewer_page
    _mock_display(page, 1)
    page.goto(f"{live_url}/")
    page.wait_for_timeout(1500)

    assert "大螢幕顯示中" in page.locator("#overlayStatus").text_content()
    assert page.locator("[data-viewer-screenoff-card]").get_attribute("hidden") is not None
    assert page.locator(".viewer-sendbar-meta__hint").text_content().strip() == ""
    assert page.locator(".viewer-sendbar-meta__who").is_visible()

    status_row = page.locator("#sendbarStatusRow")
    assert status_row.get_attribute("hidden") is not None or status_row.text_content().strip() == ""


# ─── 2. 投票即時確認（is-voted / 已投出 / 絕不顯示票數）───────────────────────


def test_poll_vote_marks_option_voted_without_counts(viewer_page, admin_http):
    """建立投票後，透過 UI 點選項目、送出投票，選項應標記 .is-voted +
    已投出文字，且畫面上絕不出現任何票數/百分比元素（產品鐵則）。"""
    page, live_url = viewer_page
    body = _create_and_start_poll(admin_http, "Favorite color?", ["Red", "Blue"])
    options = body.get("options") or []
    assert len(options) >= 2, f"expected >=2 options, got: {body}"
    option_key = options[0]["key"] if isinstance(options[0], dict) else options[0]

    page.goto(f"{live_url}/")
    page.wait_for_timeout(2500)  # let the 2s poll tick pick up poll state

    # 2026-12-24：沒有分頁了，有投票時投票卡直接出現在送出列上方。
    page.wait_for_selector("#viewerPollPane:not([hidden]) [data-vpoll-options]", timeout=5000)

    option_btn = page.locator(f'[data-vpoll-key="{option_key}"]')
    option_btn.wait_for(timeout=5000)
    assert option_btn.count() == 1

    # 2026-09-08：一次按下即投票。這裡原本走的是舊流程——點選項只是把選項代號
    # 填進 #danmuText 再切到彈幕分頁，觀眾還要自己按 #btnSend，那一票會以彈幕
    # 飛過大螢幕。現在點下去就直接 `POST /poll/vote`：不碰輸入框、不切分頁、
    # 不產生彈幕，所以這條測試也不再需要 _go_online / _fire_accepts_vote
    # （那兩個是為了讓 #btnSend 不是 disabled、並騙過 /fire 的 503）。
    vote_posts: list = []
    page.on(
        "request",
        lambda r: (
            vote_posts.append(r.post_data)
            if r.method == "POST" and r.url.endswith("/poll/vote")
            else None
        ),
    )
    option_btn.click()
    page.wait_for_timeout(1000)

    assert vote_posts, "點了選項卻沒有 POST /poll/vote"
    assert option_key in (
        vote_posts[0] or ""
    ), f"送出的內容沒有帶選項 key {option_key!r}：{vote_posts[0]!r}"

    # 投票不再經過彈幕輸入框——輸入框要保持原樣（這正是這次改動的重點）。
    assert page.locator("#danmuText").input_value() == ""

    # 確認就在原地出現。
    page.wait_for_selector("[data-vpoll-options]", state="visible", timeout=5000)

    voted_option = page.locator(f'[data-vpoll-key="{option_key}"].is-voted')
    voted_option.wait_for(timeout=5000)
    assert voted_option.count() == 1

    voted_mark = voted_option.locator(".viewer-poll-option-voted-mark")
    assert voted_mark.count() == 1
    mark_text = voted_mark.text_content()
    assert "已投出" in mark_text or "Voted" in mark_text

    # 投完之後只留自己選的那一項，其他選項收起來（2026-12-24）。
    assert not page.locator('[data-vpoll-key="B"]').is_visible()

    # 重新整理後頁面不記得投過哪一項，觀眾可以再點；伺服器擋下重複投票，
    # 被拒的那一下不能把「已投出」標到別的選項上。
    page.reload()
    page.wait_for_selector('#viewerPollPane:not([hidden]) [data-vpoll-key="B"]', timeout=8000)
    with page.expect_response("**/poll/vote") as duplicate:
        page.locator('[data-vpoll-key="B"]').click()
    assert duplicate.value.json()["accepted"] is False
    page.wait_for_selector('[data-vpoll-key="B"]:enabled')
    assert page.locator('[data-vpoll-key="B"].is-voted').count() == 0

    # Product rule: never render vote counts / percentages anywhere on the
    # viewer poll pane.
    stat_elements = page.locator(".viewer-poll-option-stat")
    assert stat_elements.count() == 0, "Viewer must never show vote counts/percentages"


def test_poll_pane_never_shows_percentage_text(viewer_page, admin_http):
    """viewer 的 poll pane 文字不得含百分比符號。

    這裡是零票狀態下的檢查（沒有投任何票就直接看畫面）。「已經有票的時候會不會
    洩漏」是在 wire 層擋掉的 —— `_sanitize_poll_for_viewer()` 根本不把 count /
    percentage / total_votes 放進 /poll/public-status 的回應，那條由
    test_public_polling_endpoints.py 覆蓋。
    """
    page, live_url = viewer_page
    _create_and_start_poll(admin_http, "Best season?", ["Spring", "Summer", "Fall"])

    page.goto(f"{live_url}/")
    page.wait_for_selector("#viewerPollPane:not([hidden]) [data-vpoll-options]", timeout=8000)

    pane_text = page.locator("[data-vpoll-options]").inner_text()
    assert "%" not in pane_text, f"Poll pane leaked percentage text: {pane_text}"


def test_voted_marker_does_not_leak_into_the_next_poll(viewer_page, admin_http):
    """投完一場之後，admin 重開的新投票不該出現「已投出」標記。

    回歸保護：voted 狀態原本只用 currentIndex 判斷是否要在重繪後重新套用，
    但 reset 之後開的新投票同樣落在 index 0，於是上一場投過票的觀眾會在一個
    自己從沒點過的選項上看到「已投出」。改用 server 的 question id 之後才
    分得開。
    """
    page, live_url = viewer_page
    body = _create_and_start_poll(admin_http, "Round one?", ["Red", "Blue"])
    options = body.get("options") or []
    option_key = options[0]["key"] if isinstance(options[0], dict) else options[0]

    page.goto(f"{live_url}/")
    page.wait_for_timeout(2500)

    page.wait_for_selector("#viewerPollPane:not([hidden]) [data-vpoll-options]", timeout=5000)
    # 一次按下即投票（2026-09-08）——不再填輸入框、不再按 #btnSend。
    page.locator(f'[data-vpoll-key="{option_key}"]').click()
    page.wait_for_selector(f'[data-vpoll-key="{option_key}"].is-voted', timeout=5000)

    # 換一場新的投票（reset + create），選項 key 相同、index 同樣是 0。
    admin_http.post_json("/admin/poll/reset", {})
    _create_and_start_poll(admin_http, "Round two?", ["Red", "Blue"])
    page.wait_for_timeout(3000)  # 讓 2s 輪詢至少跑到新的一場

    assert (
        page.locator(".viewer-poll-option.is-voted").count() == 0
    ), "新的一場投票殘留了上一場的「已投出」標記"
    assert page.locator(".viewer-poll-option-voted-mark").count() == 0


# ─── 3. 重連 toast ────────────────────────────────────────────────────────────


def test_reconnected_toast_appears_and_disappears(viewer_page):
    """觀眾重連後可繼續編輯草稿與樣式，重連提示約 2 秒後消失。"""
    page, live_url = viewer_page
    page.set_viewport_size({"width": 375, "height": 812})

    # Route state toggle: drives the real _pollViewerState() /
    # updateConnectionUI() / _syncOfflineBanner() path end-to-end rather than
    # calling internals directly (none are exposed on window).
    #
    # Start ONLINE. Failing from the very first request would kill the boot
    # fetch, and connectWebSocket() — which installs the 2s polling interval —
    # never runs; the page then sits there having issued exactly one request,
    # so the "3 consecutive misses" this test needs can never accumulate.
    # Going offline only after polling is established is also what the test
    # name describes.
    state = {"fail": False}
    # 大螢幕要連著，送出列才在（2026-12-24 起沒有大螢幕時整列收起）。
    _mock_display(page, 1)

    def _handle(route):
        if state["fail"]:
            route.abort()
        else:
            route.fallback()

    page.route("**/get_settings", _handle)
    page.route("**/poll/public-status", _handle)
    page.route("**/session/public-state", _handle)

    page.goto(f"{live_url}/")
    page.wait_for_timeout(2500)  # boot + at least one successful tick
    draft = page.locator("#danmuText")
    draft.fill("斷線前的草稿")

    state["fail"] = True
    page.locator(".viewer-offline-card").wait_for(state="visible", timeout=15000)
    assert page.locator(".admin-offline-banner").count() == 1
    assert draft.is_disabled()

    # 重連 toast 只活大約 2 秒，所以不能「先等固定秒數、再去抓它」—— 那是在賭
    # 取樣點正好落在它的存活窗口內，CI 稍慢或稍快都會落空（實測就是這樣紅的）。
    # 改成在恢復連線「之前」先掛觀察器記下它曾經出現，再等它自己消失。
    page.evaluate("""() => {
            window.__toastSeen = 0;
            window.__toastText = "";
            const check = () => {
                const el = document.querySelector(".viewer-reconnected-toast");
                if (el) {
                    window.__toastSeen++;
                    window.__toastText = (el.textContent || "").trim();
                }
            };
            new MutationObserver(check).observe(document.body, {
                childList: true,
                subtree: true,
            });
            check();
        }""")

    state["fail"] = False
    page.wait_for_function("() => window.__toastSeen > 0", timeout=15000)
    assert page.evaluate("() => window.__toastText") in ("已重新連線", "Reconnected")

    # 出現之後應該會自己收掉。
    page.wait_for_function(
        "() => !document.querySelector('.viewer-reconnected-toast')", timeout=15000
    )
    assert page.locator(".viewer-reconnected-toast").count() == 0
    assert draft.input_value() == "斷線前的草稿"
    draft.fill("恢復後的預覽")
    assert page.locator("#previewText").text_content() == "恢復後的預覽"
    page.locator("#viewerStyleRow").click()
    assert page.locator("#viewerStyleSheet").is_visible()


# ─── 4. 色票 i18n aria-label ──────────────────────────────────────────────────


# 設計稿 05 · V2 的六顆色票。原本有 #fbbf24「琥珀」與 #ffd166「黃」兩顆
# ——投影出去分不出來，也沒人叫得出「琥珀」。收成一顆黃，空出來的位置
# 給紫（設計稿 17 · CB1 的色名清單：白／黃／天藍／綠／紅／紫）。
_SWATCH_LABELS_ZH = {
    "#ffffff": "白",
    "#38bdf8": "天藍",
    "#fbbf24": "琥珀",
    "#86efac": "綠",
    "#f87171": "紅",
    "#c084fc": "紫",
}

_SWATCH_LABELS_EN = {
    "#ffffff": "White",
    "#38bdf8": "Sky",
    "#fbbf24": "Amber",
    "#86efac": "Green",
    "#f87171": "Red",
    "#c084fc": "Purple",
}


def _open_style_sheet(page):
    """設計稿 05：色票等控制項搬進樣式抽層。桌面 ≥768 面板常駐，
    手機要先點首屏那一列「樣式」。"""
    page.evaluate(
        "() => { const r = document.getElementById('viewerStyleRow');" " if (r) r.click(); }"
    )
    page.wait_for_timeout(200)


def test_color_swatches_have_nonempty_aria_labels(viewer_page):
    """6 個色票都應有非空 aria-label，且帶得出人話色名。

    2026-09-07 設計稿 17 · 色盲替代：色票改成「色點＋名稱」磚，aria-label
    照稿加上「顏色：」前綴（`aria-label="顏色：黃"`）。名稱同時是磚上的可見
    文字，所以斷言改成「label 帶得出那個色名」而不是「label 等於色名」——
    WCAG 2.5.3 要的是可見文字包含在 accessible name 裡，不是兩者相等。
    """
    page, live_url = viewer_page
    page.goto(f"{live_url}/")
    page.wait_for_selector(".viewer-swatch-preset", state="attached", timeout=5000)
    _open_style_sheet(page)

    swatches = page.locator(".viewer-swatch-preset")
    count = swatches.count()
    assert count == 6, f"Expected 6 color swatches, found {count}"

    for i in range(count):
        sw = swatches.nth(i)
        color = (sw.get_attribute("data-color") or "").lower()
        label = sw.get_attribute("aria-label")
        assert label and label.strip(), f"Swatch {color} has empty aria-label"
        expected = _SWATCH_LABELS_ZH.get(color)
        if expected:
            assert expected in label, f"Swatch {color}: '{expected}' not in '{label}'"
            assert (
                label != expected
            ), f"Swatch {color}: aria-label 應帶「顏色：」前綴（設計稿 17），got '{label}'"


def test_color_swatches_aria_labels_follow_language_switch(viewer_page):
    """切到英文語系後，色票 aria-label 應更新為英文人話色名"""
    page, live_url = viewer_page
    page.goto(f"{live_url}/")
    page.wait_for_selector(".viewer-swatch-preset", state="attached", timeout=5000)
    _open_style_sheet(page)

    page.evaluate("() => window.ServerI18n && window.ServerI18n.setLanguage('en')")
    page.wait_for_timeout(300)

    swatches = page.locator(".viewer-swatch-preset")
    for i in range(swatches.count()):
        sw = swatches.nth(i)
        color = (sw.get_attribute("data-color") or "").lower()
        label = sw.get_attribute("aria-label")
        expected = _SWATCH_LABELS_EN.get(color)
        assert label and label.strip(), f"Swatch {color} has empty aria-label after lang switch"
        if expected:
            assert expected in label, f"Swatch {color}: '{expected}' not in '{label}'"


# ─── 5. 行動視口：sendbar 與狀態列不重疊（加分項）─────────────────────────────


def test_mobile_viewport_sendbar_no_overlap_with_status_row(viewer_page):
    """375px 行動視口下，送出列下方那一行（暱稱／說明／字數）與 sendbar pill
    不應重疊。（設計稿 05 · V4 之後這行說明取代了原本的紅色橫幅。）"""
    page, live_url = viewer_page
    page.set_viewport_size({"width": 375, "height": 812})
    _mock_display(page, 1)
    page.goto(f"{live_url}/")
    page.wait_for_selector('#overlayStatus[data-connected="true"]', timeout=8000)

    status_box = page.locator(".viewer-sendbar-meta").bounding_box()
    pill_box = page.locator("#sendbarPill").bounding_box()
    assert status_box is not None, "status row should have a layout box"
    assert pill_box is not None, "sendbar pill should have a layout box"

    # Two boxes overlap if they intersect on both axes. Assert they do NOT
    # (status row sits above/below the pill, not on top of it).
    def _overlaps(a, b):
        a_left, a_right = a["x"], a["x"] + a["width"]
        a_top, a_bottom = a["y"], a["y"] + a["height"]
        b_left, b_right = b["x"], b["x"] + b["width"]
        b_top, b_bottom = b["y"], b["y"] + b["height"]
        x_overlap = a_left < b_right and b_left < a_right
        y_overlap = a_top < b_bottom and b_top < a_bottom
        return x_overlap and y_overlap

    assert not _overlaps(status_box, pill_box), (
        f"sendbar hint overlaps sendbar pill on mobile viewport: "
        f"status={status_box} pill={pill_box}"
    )


def test_mobile_style_sheet_traps_focus_and_releases_background_on_resize(viewer_page):
    page, live_url = viewer_page
    page.set_viewport_size({"width": 375, "height": 900})
    _mock_display(page, 1)
    page.goto(live_url)
    page.wait_for_selector('#overlayStatus[data-connected="true"]', timeout=8000)
    page.locator("#viewerStyleRow").click()
    sheet = page.locator("#viewerStyleSheet")
    assert sheet.is_visible()
    assert sheet.evaluate("el => !el.closest('[inert]')")
    page.locator('[data-color="#38bdf8"]').click()
    assert page.locator("#colorInput").input_value() == "#38bdf8"
    stage = sheet.locator(".viewer-sheet-preview").first.bounding_box()
    sample = sheet.locator("[data-sheet-preview-text]").first.bounding_box()
    assert sample["x"] >= stage["x"]
    assert sample["x"] + sample["width"] <= stage["x"] + stage["width"]
    page.evaluate("""() => {
        const selector = '#viewerStyleSheet button, #viewerStyleSheet input, '
          + '#viewerStyleSheet select, #viewerStyleSheet summary';
        const controls = [...document.querySelectorAll(selector)]
          .filter(el => !el.disabled && el.getClientRects().length > 0);
        controls.at(-1).focus();
    }""")
    page.keyboard.press("Tab")
    assert sheet.evaluate("el => el.contains(document.activeElement)")
    page.keyboard.press("Escape")
    assert sheet.is_hidden()
    assert page.locator("#viewerStyleRow").evaluate("el => el === document.activeElement")
    page.locator("#viewerStyleRow").click()
    page.set_viewport_size({"width": 1280, "height": 900})
    page.wait_for_function("() => !document.querySelector('.viewer-shell [inert]')")
    assert sheet.is_visible()
    assert sheet.get_attribute("aria-modal") is None
    page.set_viewport_size({"width": 375, "height": 900})
    page.wait_for_function("() => document.querySelector('#viewerStyleSheet').hidden")
    assert not page.locator("[inert]").count()


@pytest.mark.parametrize("behavior", ["continue", "ended_screen", "reload"])
def test_viewer_applies_session_close_policy_once(viewer_page, behavior):
    page, live_url = viewer_page
    state = {
        "status": "idle",
        "viewer_end_behavior": behavior,
        "display": {"overlay_count": 1, "mode": "live"},
    }
    page.route("**/session/public-state", lambda route: route.fulfill(json=state))
    with page.expect_response("**/session/public-state"):
        page.goto(live_url)
    dialog = page.locator("#viewer-session-ended-overlay")
    assert not dialog.is_visible()
    state["status"] = "live"
    with page.expect_response("**/session/public-state"):
        pass
    state["status"] = "idle"
    with page.expect_response("**/session/public-state"):
        pass
    if behavior == "ended_screen":
        dialog.wait_for(state="visible")
        page.keyboard.press("Escape")
        assert dialog.is_visible()
        state["status"] = "live"
        dialog.wait_for(state="hidden")
    elif behavior == "reload":
        # Observe the reload itself; polling a string expression can be blocked
        # by the viewer's script-src policy while the new document is loading.
        page.wait_for_event("domcontentloaded")
        assert page.evaluate("performance.getEntriesByType('navigation')[0]?.type") == "reload"
        marker = page.evaluate("performance.timeOrigin")
        # Two idle polls after reloading must not schedule a second reload.
        for _ in range(3):
            with page.expect_response("**/session/public-state"):
                pass
        assert page.evaluate("performance.timeOrigin") == marker
    else:
        assert not dialog.is_visible()
        assert page.evaluate("performance.getEntriesByType('navigation')[0]?.type") != "reload"


def test_settings_changed_before_first_poll_are_applied(viewer_page):
    """開頁時抓到的設定，在第一輪輪詢前就被改掉，輪詢要把新設定套上去
    （2026-12-25，PR #288 CodeRabbit）。

    模擬方式：只攔第一次 /get_settings，回一份 Opacity 開關相反的舊快照、
    版本也是舊的。之後的請求照常，輪詢看到版本不同就重抓並套用。修之前，
    第一輪輪詢只記下雜湊與版本、不套用，頁面永遠停在舊設定。
    """
    page, live_url = viewer_page
    state = {"first": True, "real_allow": None}

    def _handle(route):
        if not state["first"]:
            route.fallback()
            return
        state["first"] = False
        response = route.fetch()
        settings = response.json()
        state["real_allow"] = bool(settings["Opacity"][0])
        settings["Opacity"][0] = not settings["Opacity"][0]
        route.fulfill(
            response=response,
            json=settings,
            headers={**response.headers, "x-settings-version": "00000000"},
        )

    page.route("**/get_settings", _handle)
    page.goto(f"{live_url}/")
    page.wait_for_function(
        "(allow) => !!document.getElementById('opacityControl')"
        " && document.getElementById('opacityControl').hidden === !allow",
        arg=state["real_allow"] if state["real_allow"] is not None else True,
        timeout=8000,
    )
