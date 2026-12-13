"""Browser smoke tests for the P3 / Group A / Group B admin pages
shipped during the 2026-04-27 sprint.

Each test navigates to one of the routes and asserts the section
is rendered + visible + has at least one expected element. Keeps
coverage shallow (smoke / regression-detector) since Jest infra would
be a sizable add for ~10 small helpers in new modules.

Routes covered (post-v5.0.0 these route through alias redirects to new
P0-0 nav, but the section IDs are unchanged so the tests still match
on `#sec-*-overview` visibility):

    #/about         → #/system/about      — AdminAboutPage
    #/notifications →                       — AdminNotificationsPage (no alias)
    #/audit         → #/system/audit      — AdminAuditLogPage
    #/audience      → #/system/audience   — AdminAudiencePage
    #/mobile        → #/system            — deprecated; admin uses responsive layout
    #/poll-deepdive →                       — AdminPollDeepDivePage (no alias)
    #/setup         →                       — AdminSetupWizard overlay (no alias)

The legacy URLs above still work via _routeAliases — `_go_to_route`
sets the legacy hash, admin.js applyRoute resolves it to the new nav+
tab/accordion home, and the section's visibility is governed by
applyTabSectionVisibility (tabbed) or AdminSystemAccordion (system).
Slice 8 also added `dataset.activeLeaf` so admin-*.js modules check
the leaf slug instead of the route name.

Viewer states (ViewerBanned / ViewerPollThankYou) tested via URL
preview flag on /fire.
"""

from __future__ import annotations

import threading

import pytest
from playwright.sync_api import sync_playwright

from server.app import create_app
from server.services import live_feed_buffer
from server.tests._browser_isolation import should_run_browser_module
from server.tests.conftest import TestConfig, find_free_port

if not should_run_browser_module(__file__):
    pytest.skip(
        "Browser modules run in isolated child pytest processes during the full suite.",
        allow_module_level=True,
    )


# ─── Fixtures (replicated from test_browser_admin.py — module-scoped per
#     pattern; sharing via conftest would change test_browser_admin's
#     scope contract) ──────────────────────────────────────────────────


class BrowserTestConfig(TestConfig):
    LOGIN_RATE_LIMIT = 1000
    LOGIN_RATE_WINDOW = 1
    ADMIN_RATE_LIMIT = 1000
    ADMIN_RATE_WINDOW = 1
    FIRE_RATE_LIMIT = 1000
    FIRE_RATE_WINDOW = 1
    API_RATE_LIMIT = 1000
    API_RATE_WINDOW = 1


@pytest.fixture(scope="session")
def live_url():
    from gevent.pywsgi import WSGIServer

    app = create_app(BrowserTestConfig)
    port = find_free_port()
    server = WSGIServer(("127.0.0.1", port), app, log=None, error_log=None)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    yield f"http://127.0.0.1:{port}"
    server.stop()


@pytest.fixture(scope="module")
def browser_session():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        yield browser
        browser.close()


@pytest.fixture(scope="module")
def logged_context(browser_session, live_url):
    context = browser_session.new_context(locale="zh-TW")
    page = context.new_page()
    page.goto(f"{live_url}/admin/")
    page.wait_for_selector("#loginForm", timeout=8000)
    page.fill("#password", "test")
    page.locator("#loginForm button[type=submit]").click()
    page.wait_for_selector("#logoutButton", timeout=8000)
    page.close()
    yield context
    context.close()


@pytest.fixture()
def admin_page(logged_context, live_url):
    page = logged_context.new_page()
    page.goto(f"{live_url}/admin/")
    page.wait_for_selector("#logoutButton", timeout=8000)
    # v5.0.0+: AdminOnboarding tour shows a spotlight overlay on first
    # admin load (admin-onboarding.js DONE_KEY = "danmu.onboarding.done").
    # Tests don't exercise the tour itself; mark it done so the overlay
    # doesn't intercept clicks on subsequent routes.
    page.evaluate(
        "() => {"
        '  try { localStorage.setItem("danmu.onboarding.done", "1"); } catch (_) {}'
        "  if (window.AdminOnboarding && window.AdminOnboarding.reset) {"
        "    /* keep state present for next page load */"
        "  }"
        '  var root = document.getElementById("admin-onboarding-root");'
        "  if (root) root.remove();"
        "}"
    )
    yield page
    page.close()


def _go_to_route(page, route: str) -> None:
    page.evaluate(
        "(target) => { window.location.hash = target; }",
        f"#/{route}",
    )
    page.wait_for_timeout(400)


def test_about_page_renders(admin_page):
    _go_to_route(admin_page, "about")
    admin_page.wait_for_selector("#sec-about-overview", state="visible", timeout=5000)
    # v5 yellow: version card + system info + changelog + license row
    assert admin_page.is_visible("[data-about-version]")
    assert admin_page.locator(".admin-about-stat").count() == 0
    assert admin_page.locator("[data-about-system-row]").count() >= 6
    assert admin_page.locator("[data-about-changelog-item]").count() >= 3
    assert admin_page.is_visible("[data-about-license]")
    license_text = admin_page.locator("[data-about-license]").text_content() or ""
    assert "MIT License" in license_text


def test_notifications_is_a_topbar_popover(admin_page):
    """設計稿 08 · N1：通知是頂欄鈴鐺開的右上彈出面板，不是一頁。

    前一版是整頁三欄式收件匣（篩選欄／清單／詳情窗＋四個分頁＋來源篩選）。
    """
    _go_to_route(admin_page, "live")
    admin_page.wait_for_selector("#admin-notif-bell", state="visible", timeout=5000)
    assert admin_page.locator("#sec-notifications-overview").count() == 0
    assert admin_page.locator("[data-notif-tab]").count() == 0
    assert admin_page.locator("[data-notif-src]").count() == 0

    # 鈴鐺開面板
    admin_page.locator("#admin-notif-bell").click()
    admin_page.wait_for_selector("#admin-notif-panel", state="visible", timeout=5000)
    assert admin_page.locator("[data-notif-readall]").count() == 1
    # 有通知就列出來，沒有就是空狀態——兩者都算「面板有渲染」
    assert (
        admin_page.locator(".admin-notif__item").count()
        + admin_page.locator(".admin-notif__empty").count()
        > 0
    )

    # Esc 收起
    admin_page.keyboard.press("Escape")
    admin_page.wait_for_selector("#admin-notif-panel", state="hidden", timeout=5000)

    # 舊書籤 #/notifications 沒有頁面了，改成把面板打開
    admin_page.evaluate('() => { window.location.hash = "#/notifications"; }')
    admin_page.wait_for_selector("#admin-notif-panel", state="visible", timeout=5000)


def test_audit_page_renders(admin_page):
    from server.services import audit_log

    audit_log.append("settings", "updated", actor="admin", meta={"key": "Speed"})
    # The page module fetches on boot, before the test seeds its isolated log.
    admin_page.reload()
    admin_page.wait_for_selector("#logoutButton", timeout=8000)
    _go_to_route(admin_page, "audit")
    admin_page.wait_for_selector("#sec-audit-overview", state="visible", timeout=5000)
    admin_page.wait_for_selector(".admin-audit-timeline-row", timeout=5000)
    # v5 yellow: compact toolbar filters + timeline rows
    assert admin_page.locator("[data-audit-actor-filter]").count() == 3
    assert admin_page.locator("[data-audit-severity-filter]").count() == 3
    assert admin_page.locator("[data-audit-export]").count() == 1
    assert admin_page.locator(".admin-audit-timeline-row").count() >= 1
    assert admin_page.locator(".admin-audit-table").count() == 0


def test_audience_page_renders(admin_page):
    _go_to_route(admin_page, "audience")
    admin_page.wait_for_selector("#sec-audience-overview", state="visible", timeout=5000)
    # 5 KPI tiles
    assert admin_page.locator(".admin-aud-stat").count() == 5
    # Filter chips: 全部 + 標記
    assert admin_page.locator("[data-aud-filter]").count() == 2
    # Table header (or empty state)
    has_header = admin_page.locator(".admin-aud-row--head").count()
    # D-6 (2026-07-28): 空狀態改用共用 AdminEmpty（data-empty-kind="audience"）。
    has_empty = admin_page.locator('[data-empty-kind="audience"]').count()
    assert has_header + has_empty >= 1


def test_mobile_admin_dedicated_page_removed(admin_page):
    """#/mobile is alias-redirected to system. v5 IA preserves the
    user-typed slug in the URL (for sidebar highlight after alias
    redirect — see admin.js applyRoute wantedHash branch), so we
    verify the canonical state via shell.dataset, not via location.hash.
    """
    _go_to_route(admin_page, "mobile")
    # v7 S3: system is an AdminTabs route; the legacy `system` leaf slug
    # translates to the overview tab.
    admin_page.wait_for_selector("#sec-system-overview", state="visible", timeout=5000)
    shell_route = admin_page.evaluate(
        '() => document.querySelector(".admin-dash-grid").dataset.activeRoute'
    )
    shell_leaf = admin_page.evaluate(
        '() => document.querySelector(".admin-dash-grid").dataset.activeLeaf'
    )
    assert shell_route == "system", f"alias should resolve to system, got {shell_route}"
    assert shell_leaf == "overview", f"alias should land on overview tab, got {shell_leaf}"
    # Dedicated mobile-admin UI is gone — these are the real removal asserts
    assert admin_page.locator("#sec-mobile-admin-overview").count() == 0
    assert admin_page.locator("[data-mobile-frame]").count() == 0
    labels = admin_page.locator("[data-admin-tabs-host] .admin-tabs-btn-label").all_text_contents()
    assert "手機後台" not in labels


def test_poll_deepdive_page_renders(admin_page):
    _go_to_route(admin_page, "poll-deepdive")
    admin_page.wait_for_selector("#sec-poll-deepdive-overview", state="visible", timeout=5000)
    # Wait for the first visible-page fetch. A previous browser module can leave
    # a completed poll, in which case the page shows actual vote statistics.
    admin_page.wait_for_selector(
        '.admin-pdd-header, [data-empty-kind="poll-deepdive"]', state="visible", timeout=5000
    )
    if admin_page.locator(".admin-pdd-header").count():
        assert admin_page.locator(".admin-pdd-kpi").count() == 4
        assert admin_page.locator(".admin-pdd-timeline").is_visible()
        assert admin_page.locator(".admin-pdd-sentiment-tile").count() == 0


def test_setup_wizard_overlay_renders(admin_page):
    """設計稿 08 · F1：四步——`1 伺服器網址 · 2 主題 · 3 審核基本防線 · 4 完成`。

    原本是五步，多一步「顯示規則」——那是四個開關的巡覽，不是設定。第一步
    也從四個欄位收成稿上的伺服器網址（HTTP Port / WebSocket Path 退場）。
    """
    # 就緒檢查第一列寫的是觀眾連得到的網址；連不到時寫的是原因。測試 server
    # 跑在 127.0.0.1，哪一種取決於這台機器的區網位址有沒有在 TRUSTED_HOSTS
    # 裡——兩種都是對的，這裡驗的是版面，不是網路環境。
    _go_to_route(admin_page, "setup")
    admin_page.wait_for_selector("#admin-setup-wizard-root", state="visible", timeout=5000)
    assert admin_page.locator(".admin-setup-step").count() == 4
    labels = admin_page.locator(".admin-setup-step .lbl").all_text_contents()
    assert labels == ["伺服器網址", "主題", "審核基本防線", "完成"]
    assert admin_page.locator(".admin-setup-step.is-active .lbl").text_content() == "伺服器網址"
    assert admin_page.locator(".admin-setup-ready-row").count() == 4
    # 一次讀出同一個時間點的 class 與文字：伺服器的回應回來時這一列會重畫，
    # 分兩次讀可能一半是重畫前、一半是重畫後。
    server_row = admin_page.locator(".admin-setup-ready-row").first.evaluate("""row => ({
            pending: row.classList.contains("is-pending"),
            value: row.querySelector(".admin-setup-ready-value").textContent,
        })""")
    if server_row["pending"]:
        assert "TRUSTED_HOSTS" in server_row["value"] or "連不到" in server_row["value"]
    else:
        assert server_row["value"].startswith("http")
    assert admin_page.locator("[data-setup-field='http-port']").count() == 0
    assert admin_page.locator("[data-setup-field='ws-path']").count() == 0
    # Footer action buttons (close / prev / next)
    assert admin_page.locator("[data-setup-action='close']").count() >= 1
    # Close drawer to clean up for next test
    admin_page.evaluate(
        "() => { window.AdminSetupWizard "
        "&& window.AdminSetupWizard.close "
        "&& window.AdminSetupWizard.close(); }"
    )


def test_setup_wizard_step_flow_matches_f1(admin_page):
    """設計稿 08 · F1 的四步流程，最後停在完成頁。"""
    _go_to_route(admin_page, "setup")
    admin_page.wait_for_selector("#admin-setup-wizard-root", state="visible", timeout=5000)
    admin_page.locator("[data-setup-action='next']").click()
    admin_page.wait_for_selector(".admin-setup-step.is-active .lbl", state="visible", timeout=5000)
    assert admin_page.locator(".admin-setup-step.is-active .lbl").text_content() == "主題"
    # 稿上的四張卡，順序：標準／霓虹／復古／電影
    assert admin_page.locator("[data-setup-theme]").count() == 4
    admin_page.locator("[data-setup-action='next']").click()
    assert admin_page.locator(".admin-setup-step.is-active .lbl").text_content() == "審核基本防線"
    assert admin_page.locator(".admin-setup-mod-row[href]").count() == 3
    assert admin_page.locator("[data-setup-moderation-toggle]").count() == 0
    admin_page.locator("[data-setup-action='next']").click()
    assert admin_page.locator(".admin-setup-step.is-active .lbl").text_content() == "完成"
    assert admin_page.is_visible("[data-setup-complete-cta]")


def test_session_detail_falls_back_to_archive_endpoint(admin_page):
    """Regression (P0-2): lifecycle session detail should fallback to archive API."""
    _go_to_route(admin_page, "dashboard")
    admin_page.wait_for_selector("#logoutButton", state="visible", timeout=5000)

    # Create a lifecycle session with no history records, then close it so
    # /admin/sessions/<id> is expected to 404 and UI must fallback to archive detail.
    session_id = admin_page.evaluate("""async () => {
          const openRes = await window.csrfFetch("/admin/session/open", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: "browser-regression-archive-fallback" }),
          });
          const openData = await openRes.json();
          if (!openRes.ok) {
            throw new Error(openData.error || ("open failed: " + openRes.status));
          }
          const id = openData && openData.session && openData.session.id;
          if (!id) throw new Error("missing session id");

          const closeRes = await window.csrfFetch("/admin/session/close", { method: "POST" });
          const closeData = await closeRes.json();
          if (!closeRes.ok) {
            throw new Error(closeData.error || ("close failed: " + closeRes.status));
          }
          return id;
        }""")
    assert session_id and str(session_id).startswith("sess_")

    seen = {}

    def _on_response(resp):
        url = resp.url
        if f"/admin/sessions/{session_id}" in url:
            seen["derived"] = resp.status
        if f"/admin/session/archive/{session_id}" in url:
            seen["archive"] = resp.status

    admin_page.on("response", _on_response)
    try:
        admin_page.evaluate(
            '(sid) => { window.location.hash = "#/session-detail?id=" + encodeURIComponent(sid); }',
            session_id,
        )
        admin_page.wait_for_selector("#sec-session-detail-overview", state="visible", timeout=6000)
        admin_page.wait_for_selector("[data-sd-session-header]", state="visible", timeout=6000)
        admin_page.wait_for_timeout(400)
    finally:
        admin_page.remove_listener("response", _on_response)

    assert seen.get("derived") == 404
    assert seen.get("archive") == 200
    assert session_id in (admin_page.locator("[data-sd-session-id]").text_content() or "")


def test_message_drawer_opens_from_live_feed(admin_page):
    """Group A G10 — Message Detail Drawer opens with prev/next buttons."""
    # The standby view hides the feed. Keep the polling endpoint and drawer real.
    admin_page.route(
        "**/admin/session/current",
        lambda route: route.fulfill(json={"status": "live", "name": "訊息測試", "started_at": 1}),
    )
    admin_page.reload()
    admin_page.wait_for_selector("#logoutButton", state="attached")
    _go_to_route(admin_page, "live")
    for i in range(3):
        live_feed_buffer.append(
            {
                "text": f"訊息 #{i + 1}",
                "layout": "scroll",
                "nickname": "測試",
                "fingerprint": f"fp_test_{i}",
            }
        )
    admin_page.locator(".admin-live-feed-row").filter(has_text="訊息 #2").first.click(timeout=8000)
    admin_page.wait_for_selector("#admin-message-drawer-root", state="attached")
    # Drawer present + prev/next nav buttons + close button
    assert admin_page.locator("#admin-message-drawer-root").count() == 1
    assert admin_page.locator("[data-msgd-action='prev']").count() == 1
    assert admin_page.locator("[data-msgd-action='next']").count() == 1
    # Two close handlers: backdrop click + ✕ button in header
    assert admin_page.locator("[data-msgd-action='close']").count() == 2


def test_viewer_banned_state_url_preview(browser_session, live_url):
    """ViewerBanned auto-shows when URL has ?state=banned."""
    page = browser_session.new_page(locale="zh-TW")
    try:
        page.goto(f"{live_url}/?state=banned", wait_until="domcontentloaded")
        page.wait_for_selector(".viewer-state--banned", state="visible", timeout=5000)
        assert page.locator(".viewer-state-title").text_content() == "已被禁言"
        assert page.locator(".viewer-state-info .row").count() == 3
    finally:
        page.close()


def test_viewer_pollthankyou_state_url_preview(browser_session, live_url):
    """ViewerPollThankYou auto-shows when URL has ?state=thankyou."""
    page = browser_session.new_page(locale="zh-TW")
    try:
        page.goto(f"{live_url}/?state=thankyou&choice=Demo", wait_until="domcontentloaded")
        page.wait_for_selector(".viewer-state--thankyou", state="visible", timeout=5000)
        assert page.locator(".viewer-state-title").text_content() == "已送出投票"
        assert page.locator(".viewer-state-trace").count() == 0
        # Choice text from URL param renders inside the recap
        assert "Demo" in page.locator(".viewer-state-recap .choice .lbl").text_content()
    finally:
        page.close()


# ─── v5.0.0 P0-0 IA migration coverage ─────────────────────────────────────


def test_ia_alias_redirect_audit_to_history_tab(admin_page):
    """v7 IA (2026-07-28): audit folded back into the history tabbed nav
    （側欄「紀錄 & 匯出」）— #/audit bare-redirects to history with the
    audit tab active, and sec-audit-overview stays the visible body."""
    _go_to_route(admin_page, "audit")
    shell_route = admin_page.evaluate(
        '() => document.querySelector(".admin-dash-grid").dataset.activeRoute'
    )
    assert shell_route == "history", f"expected history (audit tab), got {shell_route}"
    # The audit tab's section is the visible body after the redirect.
    admin_page.wait_for_selector("#sec-audit-overview", state="visible", timeout=5000)


def test_ia_tab_strip_renders_for_moderation(admin_page):
    """Slice 3: tabbed nav routes mount a tab strip in the topbar host."""
    _go_to_route(admin_page, "moderation")
    admin_page.wait_for_selector(".admin-tabs-strip", state="attached", timeout=5000)
    # v8 IA (2026-08-19 設計稿 03 · R3)：6 分頁併成 4，依「你在管什麼」分
    # （審核佇列 / 封鎖字＝blacklist+filters / 被封鎖的觀眾＝bans+fingerprints
    # / 發送上限＝ratelimit）。被併掉的 slug 由 _tabAliases 落到正確分頁。
    assert admin_page.locator(".admin-tabs-btn").count() == 4
    # Default tab = blacklist; the review queue remains explicitly reachable.
    active = admin_page.locator(".admin-tabs-btn.is-active").get_attribute("data-tab")
    assert active == "blacklist"


def test_ia_system_tab_strip_renders(admin_page):
    """v7 S3 (2026-07-28): the system accordion retired — #/system mounts a
    normal AdminTabs strip, overview as the landing tab, and security
    surviving as a tab (its first-class deeplink route remains).

    2026-09-07 設計稿 08 · X1：`scheduler` 搬去「擴充」，系統剩 5 個分頁。
    隔壁分頁「非作用中要隱藏」改用 security 驗——sec-scheduler 已經不屬於
    這條路由了。

    2026-11-14 側欄收斂：備份與還原、擴充併進系統頁，分頁變 7 個。定時發送
    是「擴充」分頁裡的收合區塊，不是分頁，所以 scheduler 分頁仍然是 0。
    """
    _go_to_route(admin_page, "system")
    admin_page.wait_for_selector(
        "[data-admin-tabs-host] .admin-tabs-btn", state="attached", timeout=5000
    )
    assert admin_page.locator(".admin-system-accordion").count() == 0
    tabs = admin_page.locator("[data-admin-tabs-host] .admin-tabs-btn")
    assert tabs.count() == 7
    active = admin_page.locator(".admin-tabs-btn.is-active").get_attribute("data-tab")
    assert active == "overview"
    assert admin_page.locator('.admin-tabs-btn[data-tab="security"]').count() == 1
    assert admin_page.locator('.admin-tabs-btn[data-tab="scheduler"]').count() == 0
    # Overview body visible; a sibling tab's section hidden
    admin_page.wait_for_selector("#sec-system-overview", state="visible", timeout=5000)
    sec_display = admin_page.evaluate(
        '() => document.getElementById("admin-security-v2-page").style.display'
    )
    assert sec_display == "none"


def test_ia_system_legacy_leaf_deeplinks_rehome(admin_page):
    """v7 S3: old #/system/<leaf> deep links for rehomed leaves translate to
    the leaf's new home instead of dumping on the overview tab."""
    # 2026-09-07 設計稿 08 · X1：webhooks 併進「擴充」的分段，舊 deep link
    # 要落到那個分段，而不是一條已經不存在的路由。
    # 2026-11-14 側欄收斂：備份與還原、擴充回到系統頁當分頁；webhooks 是擴充
    # 分頁裡的收合區塊（leaf 是分頁 slug，區塊由 router 展開）。
    cases = {
        "backup": ("system", "backup"),
        "webhooks": ("system", "integrations"),
        "audit": ("history", "audit"),
    }
    for leaf, (want_route, want_leaf) in cases.items():
        admin_page.evaluate(f'() => {{ window.location.hash = "#/system/{leaf}"; }}')
        admin_page.wait_for_timeout(400)
        got_route = admin_page.evaluate(
            '() => document.querySelector(".admin-dash-grid").dataset.activeRoute'
        )
        got_leaf = admin_page.evaluate(
            '() => document.querySelector(".admin-dash-grid").dataset.activeLeaf'
        )
        assert got_route == want_route, f"#/system/{leaf} → route {got_route}, want {want_route}"
        assert got_leaf == want_leaf, f"#/system/{leaf} → leaf {got_leaf}, want {want_leaf}"
        if leaf == "webhooks":
            assert admin_page.evaluate(
                '() => document.getElementById("sec-webhooks").open'
            ), "#/system/webhooks 應該展開 Webhook 那一塊"


def test_ia_deep_link_preserves_tab(admin_page):
    """Slice 2 + 3: deep-linking #/<nav>/<tab> activates the tab directly,
    skipping the default."""
    # v8 IA (2026-08-19)：filters 併入「封鎖字」分頁後，這條同時驗證
    # _tabAliases——舊 deep link 必須落到承接它的分頁，而不是退回預設頁。
    admin_page.evaluate('() => { window.location.hash = "#/moderation/filters"; }')
    admin_page.wait_for_timeout(400)
    active = admin_page.locator(".admin-tabs-btn.is-active").get_attribute("data-tab")
    assert active == "blacklist"
    # filters 併入「封鎖字」後，sec-blacklist 正是這個分頁的內容之一，
    # 應該可見；改抓另一個分頁（發送上限）的 section 驗證「非作用中隱藏」。
    blacklist_display = admin_page.evaluate(
        '() => document.getElementById("sec-blacklist").style.display'
    )
    assert blacklist_display != "none"
    ratelimit_display = admin_page.evaluate(
        '() => document.getElementById("sec-ratelimit").style.display'
    )
    assert ratelimit_display == "none"
