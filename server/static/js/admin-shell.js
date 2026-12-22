/* admin 控制台外殼（側欄、頁首、各區塊的容器）的 HTML。
 *
 * 2026-12-22 從 admin.js 的 renderControlPanel 拆出。只產生字串，不碰狀態；
 * 各頁的內容由各自的 admin-*.js 在 admin-panel-rendered 之後注入。
 */
(function () {
  "use strict";

  const escapeHtml = window.AdminUtils.escapeHtml;

  function html() {
    return `
                    <div class="admin-dash-grid" data-active-route="dashboard">
                        <aside class="admin-dash-sidebar" aria-label="Admin navigation">
                            <!-- 2026-09-06 設計稿 06：側欄頂端＝ app icon 28px ＋
                                 「Danmu Fire」15px 700。原本是 28px 的 Bebas 全大寫
                                 青色大標＋等寬「ADMIN · v5.4.0」副標，兩行加起來佔掉
                                 側欄最上面 70px，卻只在說一件所有人都已經知道的事。
                                 版本號移到「系統」頁（設計稿 08 · S1）。 -->
                            <div class="admin-dash-brand">
                                <img class="admin-dash-brand-icon" src="/static/icon.png" alt="" width="28" height="28" />
                                <span class="admin-dash-brand-name">Danmu Fire</span>
                            </div>
                            <nav class="admin-dash-nav" role="tablist" aria-label="Admin pages">
                                <!-- IA v6 grouped nav (2026-07-28): 4-section structure
                                     organised on a frequency + object axis — 場中 (what you
                                     touch while a session runs) / 場前 (the one sit-down
                                     before it) / 維運 (non-realtime upkeep) / 擴充
                                     (extensibility surfaces). Supersedes the v4 5-section
                                     abstract grouping (總覽/互動/審核/設定/整合), whose
                                     "設定" had become a grab bag and whose "整合" held
                                     backup. No route slugs changed — this is grouping and
                                     labels only.

                                     Items that resolve to alias targets (themes/widgets/
                                     plugins/fonts/audit/extensions/webhooks/api-tokens/
                                     backup/ratelimit) navigate via _routeAliases;
                                     applyRoute() resolves them. The active button matches
                                     the URL's raw slug so the clicked item stays
                                     highlighted even after alias redirect. -->

                                                                <!-- IA v8 grouped nav（2026-08-19，設計稿 07「Admin 各頁套用」）：
                                     3 區 12 列，取代 v7 的 4 區 15 列。分組軸線從「頻率×對象」改成
                                     「活動當下 / 活動之前 / 與活動無關」——主持人問的是「現在要用還是
                                     先設好」，不是「這功能屬於哪一類」。

                                     兩個提升：overlay（顯示層）與 security（安全）本來就是 first-class
                                     route，只是不在側欄；設計稿把它們放回來。

                                     五個降級：widgets / system / plugins / webhooks / api-tokens 離開側欄
                                     但**路由全部保留**——深連結、⌘K、既有書籤都照常，只是不再各佔一列。
                                     它們的入口收在「擴充」這個 hub 頁。

                                     命名去術語化：效果庫 .dme → 動畫效果（副檔名只在匯入時才需要出現）、
                                     風格主題包 → 主題、素材庫 → 素材、Desktop 控制 → 顯示層。 -->
                                <div class="admin-dash-nav-label" data-i18n="adminNavGroupLive">活動中</div>
                                <button type="button" class="admin-dash-nav-row is-active" data-route="live" role="tab" aria-selected="true">
                                    <span class="admin-dash-nav-icon">◉</span>
                                    <span data-i18n="adminNavLive">控制台</span>
                                    <span class="admin-dash-nav-badge" data-count-messages hidden>—</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="overlay" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">▣</span>
                                    <span data-i18n="adminNavOverlay">顯示層</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="polls" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">◈</span>
                                    <span data-i18n="adminNavPolls">投票</span>
                                    <span class="admin-dash-nav-live"></span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="moderation" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">⊘</span>
                                    <span data-i18n="adminNavModeration">審核</span>
                                    <span class="admin-dash-nav-badge" data-count-blacklist hidden>—</span>
                                </button>

                                <!-- 外觀與素材：先是觀眾看到的表面，再是可上傳的素材庫。
                                     2026-11-14 彈幕樣式合一：「觀眾頁」與「主題」兩列併成
                                     「彈幕樣式」一列（slug 沿用 viewer），#/themes 落在那一頁
                                     的主題區塊。顯示層頁收合區的外觀控制也搬過去了。 -->
                                <div class="admin-dash-nav-label" data-i18n="adminNavGroupAppearance">外觀與素材</div>
                                <button type="button" class="admin-dash-nav-row" data-route="viewer" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">◐</span>
                                    <span data-i18n="adminNavViewer">彈幕樣式</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="effects" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">✦</span>
                                    <span data-i18n="adminNavEffects">動畫效果</span>
                                    <span class="admin-dash-nav-badge" data-count-effects>—</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="assets" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">▦</span>
                                    <span data-i18n="adminNavAssets">素材</span>
                                </button>
                                <!-- 2026-09-06 設計稿 08/14：小工具（計分板／跑馬燈／文字標籤）
                                     回到側欄。v8 把它降級收進「擴充」hub，但那是給 IT 人員的
                                     區域——小工具是主持人在活動前會擺一次的東西，跟主題、素材
                                     同一類，不該跟 Webhook 混在一起。 -->
                                <button type="button" class="admin-dash-nav-row" data-route="widgets" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">▥</span>
                                    <span data-i18n="adminNavWidgets">小工具</span>
                                </button>

                                <!-- 系統：與活動當下無關的維運。危險操作集中在備份與還原頁最底。 -->
                                <div class="admin-dash-nav-label" data-i18n="adminNavGroupSystem">系統</div>
                                <!-- 2026-10-29：這個群組以前**沒有「系統」這一列**。
                                     分組標籤寫著「系統」，底下四列卻都不是系統頁；
                                     系統總覽／WCAG／關於／Fire Token 只能靠 ⌘K 或直鏈
                                     才到得了（全庫沒有任何側欄入口）。補上這一列，
                                     它同時是那四個分頁的家。
                                     2026-11-14：備份與還原／安全／擴充三列併進來——
                                     它們同時是側欄一列與系統頁的導向列，同一件事兩三個
                                     入口。現在只從系統頁的分頁列進去。 -->
                                <button type="button" class="admin-dash-nav-row" data-route="system" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">◫</span>
                                    <span data-i18n="adminNavSystem">系統</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="history" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">◷</span>
                                    <span data-i18n="adminNavHistory">紀錄與匯出</span>
                                </button>
</nav>
                            <!-- 2026-08-19 設計稿 03：側欄 TELEMETRY 區移除
                                 （CPU/MEM/WS/RATE 四條即時長條是給維運看的儀表，
                                 主持人在活動中不會看，卻永久佔著側欄底部）。
                                 系統健康度改在「系統」頁看。這裡換成帳號列，
                                 登出從頂欄搬下來——它是低頻且不可逆的動作，
                                 不該和高頻控制項並排在右上。 -->
                            <div class="admin-dash-account">
                                <span class="admin-dash-account-avatar" aria-hidden="true">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
                                </span>
                                <span class="admin-dash-account-name" data-i18n="adminAccountLabel">${ServerI18n.t("adminAccountLabel")}</span>
                                <button type="button" id="logoutButton" class="admin-dash-account-logout" data-i18n="logout">${ServerI18n.t("logout")}</button>
                            </div>
                        </aside>

                        <div class="admin-dash-main">
                            <header class="admin-dash-topbar">
                                <!-- 2026-08-19 設計稿 07：頁首收斂成「標題 + 一行說明 +
                                     右側最多 1 主 1 次動作」。麵包屑與 kicker 一併移除——
                                     位置由側欄高亮表達，kicker 的英文代號對主持人沒有資訊量。
                                     -->
                                <div class="admin-dash-topbar-title">
                                    <h1 data-route-title>控制台</h1>
                                </div>
                                <div class="admin-dash-topbar-actions">
                                    <!-- 2026-09-07 設計稿 07/08：每一頁的主要動作都在頁首右側
                                         （主題「新主題」、素材「上傳」、小工具「新增小工具」、
                                         擴充「新增 Webhook」）。但區塊頁首在標題與路由同名時
                                         會整塊併進 topbar，動作放在裡面就跟著消失了。這個插槽
                                         接住它們：_dedupSectionTitles 會把被併掉的頁首裡的
                                         .admin-ui-page-actions 搬過來，換路由時再搬回去。 -->
                                    <div class="admin-dash-topbar-action" data-route-action></div>
                                    <!-- 2026-08-19 設計稿 03：頂欄收斂成「狀態 + 搜尋圖示」。
                                         · ⌘K 提示文字移除、只留圖示——提示文字對用過一次的人
                                           是永久噪音，圖示本身已足夠。
                                         · 語言選單移至「系統」頁（低頻設定，不該常駐頂欄）。
                                         · 登出移至側欄左下帳號列（低頻且不可逆，不該與高頻
                                           控制項並排在右上）。 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-palette
                                         aria-label="${escapeHtml(ServerI18n.t("adminSearchHint"))}"
                                         title="${escapeHtml(ServerI18n.t("adminSearchHint"))} ⌘K">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/></svg>
                                    </button>
                                    <!-- 設計稿 15 · HD1：說明抽屜由「?」按鈕開。
                                         在這之前抽屜只有鍵盤（F1）能開，等於對滑鼠使用者
                                         不存在。鍵盤的 ? 已改成叫「快速鍵一覽」（KS1）。 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-help
                                         aria-label="${escapeHtml(ServerI18n.t("helpDrawerTitle"))}"
                                         title="${escapeHtml(ServerI18n.t("helpDrawerTitle"))} F1">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 1c0 2-2.5 2-2.5 4M12 17h.01"/></svg>
                                    </button>
                                    <!-- 誠實的狀態燈＋捷徑：它是導航（前往顯示層頁），
                                         不是開關。 -->
                                    <button class="admin-dash-broadcast" type="button" aria-live="polite"
                                        title="${escapeHtml(ServerI18n.t("adminRouteTitle_overlay"))}" data-i18n-title="adminRouteTitle_overlay" data-route="overlay" data-overlay-pill>
                                        <span class="dot"></span>
                                        <span data-i18n="adminRouteTitle_overlay">${escapeHtml(ServerI18n.t("adminRouteTitle_overlay"))}</span> · <span data-overlay-pill-state>—</span>
                                        <span class="admin-dash-broadcast-go" aria-hidden="true">→</span>
                                    </button>
                                </div>
                                <!-- 2026-07-30：note 從標題塊移出來、放成 topbar 的
                                     滿寬第二列（flex-basis:100% 強制換行）。留在標題塊裡
                                     會把塊撐寬、把右側控制項擠到下一行。 -->
                                <p class="admin-dash-topbar-note" data-route-note hidden></p>
                            </header>

                            <!-- Session banner — hidden until JS populates -->
                            <div id="admin-session-banner" class="admin-session-banner" data-route-view="dashboard" hidden></div>

                            <!-- KPI strip — design v4 live-console.jsx:85 spec.
                                 4 tiles: MESSAGES (cyan) / PEAK (amber) / UNIQUE FP
                                 (lime) / SESSION (text). Each tile has a 20-bar
                                 sparkline; the last bar is the current bucket
                                 rendered at full opacity, prior bars fade. Color
                                 modifier classes (is-cyan/is-amber/is-lime/is-text)
                                 colorize the value + sparkline so the strip reads
                                 as a HUD telemetry row. Sparkline contents are
                                 hydrated by admin-dashboard.js refreshKpi(). -->
                            <!-- 2026-09-06 設計稿 06 · K1/K2：控制台首屏＝三塊，一屏看完。
                                 ① 顯示層開關卡（左半）② 一行數字（右半）③ 即時訊息流。

                                 原本是四張 KPI 卡，每張帶 Bebas 大數字 ＋ 20 條 sparkline
                                 ＋一行 delta。sparkline 在 20 個資料點上畫不出趨勢，只是
                                 讓每張卡長高到 154px——四張加起來就把訊息流推到摺線下面，
                                 而主持人盤中要看的就是訊息流。數字縮成一行、去掉 sparkline
                                 之後，開關卡＋數字＋訊息流剛好一屏。 -->
                            <section class="admin-cockpit" data-route-view="dashboard">
                                <!-- ① 顯示層：全頁唯一的狀態顯示與主要動作 -->
                                <div class="admin-cockpit-card admin-cockpit-overlay" data-cockpit-overlay>
                                    <span class="admin-cockpit-overlay-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></span>
                                    <div class="admin-cockpit-overlay-body">
                                        <div class="admin-cockpit-overlay-title" data-i18n="adminNavOverlay">顯示層</div>
                                        <div class="admin-cockpit-overlay-status" role="status" aria-live="polite">
                                            <span class="admin-cockpit-dot" data-cockpit-dot></span>
                                            <span data-cockpit-status>—</span>
                                        </div>
                                    </div>
                                    <!-- 與顯示層頁同名、同確認行為（admin-broadcast.js 的
                                         AdminOverlayControl）。清空不可復原，與主動作拉開距離。 -->
                                    <div class="admin-cockpit-overlay-actions">
                                        <button type="button" class="admin-ui-action is-danger" data-cockpit-action="clear"
                                                data-i18n="broadcastClearScreenBtn">清空畫面</button>
                                        <button type="button" class="admin-ui-action is-primary" data-cockpit-action="toggle" disabled
                                                data-i18n="loading">${escapeHtml(ServerI18n.t("loading"))}</button>
                                    </div>
                                </div>

                                <!-- ② 一行數字（tabular-nums）＋兩顆次要動作 -->
                                <div class="admin-cockpit-card admin-cockpit-stats">
                                    <div class="admin-cockpit-stat" data-kpi="messages">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiMsgTotal")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>—</div>
                                    </div>
                                    <div class="admin-cockpit-stat" data-kpi="peak">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiPeakPerMin")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>—</div>
                                    </div>
                                    <div class="admin-cockpit-stat" data-kpi="unique-fp">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiUniqueFp")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>—</div>
                                    </div>
                                    <div class="admin-cockpit-stat" data-kpi="session">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiSessionDuration")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>—</div>
                                    </div>
                                    <div class="admin-cockpit-stats-actions">
                                        <button type="button" class="admin-ui-action" data-cockpit-action="idle-qr"
                                                data-i18n="adminCockpitShowQr">顯示入場 QR</button>
                                        <button type="button" class="admin-ui-action" data-cockpit-action="poll"
                                                data-i18n="adminCockpitStartPoll">開始投票…</button>
                                    </div>
                                </div>
                            </section>

                            <!-- Dashboard summary grid — design v4 live-console.jsx:80
                                 12-col grid: LIVE FEED (7) + QUICK ACTIONS (3) +
                                 MY ACTIONS (2). The QUICK ACTIONS panel stacks
                                 4 sub-panels (Effects/Poll/Blacklist/Broadcast)
                                 mapped to F1–F4 shortcuts in the prototype. Active
                                 poll status and quick-poll launch live INSIDE the
                                 ② POLL sub-panel so polls are not a top-level card
                                 anymore — full poll editing lives on /polls.
                                 Widgets card was removed from dashboard; widget
                                 management is on /widgets. -->

                            <div id="settings-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6 admin-route-sections">
                                <!-- display setting cards -->
                            </div>
                            <div id="moderation-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6 admin-route-sections">
                                <!-- moderation sections -->
                            </div>
                            <div id="assets-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6 admin-route-sections">
                                <!-- assets sections -->
                            </div>
                            <!-- 2026-11-14：原本這裡還有一個裝 Webhook／定時發送的
                                 「進階」<details open> 容器（summary 是 sr-only）。
                                 兩塊併進「系統 › 擴充」後跟插件、API 金鑰同一個容器
                                 （settings-grid），畫面順序才由 TabConfig 一處決定。 -->

                            <!-- 2026-09-06 設計稿 06：Quick Actions F1–F4 與 My Actions 整區移除。
                                 控制台首屏應該只有三塊——顯示層開關、一行數字、即時訊息流。
                                 F1–F4 那四張常駐面板（效果／投票／黑名單／廣播）是「四個入口的
                                 捷徑」，但主持人真正要用時是有明確目標的，⌘K 命令面板一次
                                 就到（設計稿 15 · CK1 明講「取代 F1–F4」）；My Actions 是稽核
                                 用的回顧，家在「紀錄與匯出 › 操作紀錄」。 -->
                        </div>
                    </div>
                `;
  }

  window.AdminShell = { html };
})();
