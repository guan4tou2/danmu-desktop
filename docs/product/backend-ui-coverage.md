# 後端能力、前端入口與設定頁對照

**不是每個後端端點都有設定頁。** 發送、投票、核准、撤回是操作；探針、WebSocket、字型與投票圖片由程式讀取。主持人可調整的值則集中在既有的十個導覽入口。本文依工作樹的路由與實際載入的前端原始碼盤點。

## 主持人在哪裡改設定

| 要調整的項目 | 入口或範圍 |
|---|---|
| 主題、預設顏色與字型、哪些樣式開放給觀眾、觀眾圖片 | 彈幕樣式。活動 Logo 選圖後先預覽，發佈後由伺服器提供給觀眾。 |
| 投影排版、暫停、清除 | [顯示層](../wiki/Display.md)。桌面端的目標螢幕與連線則在 Electron 本機選擇。 |
| 每人／全場上限、冷卻、同屏容量、IP 名單 | 審核 → 發送上限。封鎖字、人工審核與封鎖觀眾各有分頁。 |
| 連線密碼及管理安全、備份 | 系統 → 安全／備份與還原。後台密碼與顯示層連線密碼用途不同。 |
| 定時發送、Webhook、插件、外部整合 | 系統 → 擴充，進入對應區塊。 |
| 受信任主機、TLS 憑證與反向代理、Redis 後端、歷史紀錄落盤策略 | 部署者管理，見 [.env.example](../../.env.example) 及[部署指南](../../DEPLOYMENT.md)。 |
| 投票、效果與素材、小工具、場次與匯出 | 由對應功能頁直接操作。匯出本場紀錄走「紀錄與匯出」，可還原的備份走「系統」。 |

## 主持人可直接操作的四項功能

| 能力 | 入口 | 完成後如何確認 |
|---|---|---|
| 活動 Logo | 彈幕樣式 → 觀眾頁 → Logo，選圖後按「發佈到觀眾頁」。移除也在同一區。 | 用另一支手機開啟或重新整理觀眾頁，檢查頂欄。 |
| 既有貼圖換包 | 素材 → 貼圖，在貼圖上選擇「移到貼圖包」。有兩包以上時顯示。 | 切到目標包即可看到貼圖，兩包的張數會更新。 |
| 現場效果 | 效果頁 → 在效果卡按「播到現場」。 | 連線中的 OBS 或 Electron 顯示層會短暫顯示套用此動畫的效果名稱。 |
| 依最近 N 小時匯出 | 紀錄與匯出 → 場次，輸入 1–168 小時，選 CSV、JSON 或 SRT，再按下載。 | 檔名含小時數。資料跨場次，最多包含最近 10,000 筆。 |

## 逐路由清單

盤點範圍為四個 Flask Blueprint 的 209 組「明確宣告的方法＋路徑」與一條 WebSocket 路由，含 179 組後台路由。未計框架自動提供的 HEAD、OPTIONS、靜態檔及插件自訂路由。以下是原始碼對照，並非逐項實機驗收。前端檔名可在 [server/static/js](../../server/static/js/) 查閱，後台載入順序見 [manifest](../../server/static/js/admin-bundle.manifest.json)。逐列列出路徑的用途或呼叫線索；同一檔案出現網址，不能單獨證明按鈕可用、值成功保存或觀眾端已套用。

### 系統 → 擴充 → API 金鑰 · [api_tokens.py](../../server/routes/admin/api_tokens.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/api-tokens` | admin-api-tokens.js |
| POST | `/admin/api-tokens` | admin-api-tokens.js |
| DELETE | `/admin/api-tokens/<token_id>` | admin-api-tokens.js |
| PATCH | `/admin/api-tokens/<token_id>` | admin-api-tokens.js |

### 紀錄與匯出 → 觀眾 · [audience.py](../../server/routes/admin/audience.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/audience/list` | admin-audience.js |
| GET | `/admin/audience/stats` | admin-system-overview.js |
| GET | `/admin/audience/<fp>` | admin-audience.js 載入指定裝置詳情。 |
| POST | `/admin/audience/flag` | admin-audience.js |
| POST | `/admin/audience/kick` | admin-audience.js |
| POST | `/admin/audience/unkick` | admin-audience.js |

### 紀錄與匯出 → 操作紀錄、通知鈴 · [audit.py](../../server/routes/admin/audit.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/audit` | admin-events-log.js、admin-notifications.js、admin-audit.js |

### 系統 → 備份與還原 · [backup.py](../../server/routes/admin/backup.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/backup/export` | admin-backup.js |
| POST | `/admin/backup/import` | admin-backup.js |
| GET | `/admin/backup/assets/export` | admin-backup.js |
| POST | `/admin/backup/assets/import` | admin-backup.js |
| POST | `/admin/backup/factory-reset` | admin-backup.js |
| GET | `/admin/backup/manifest` | admin-backup.js |
| GET | `/admin/backup/assets/manifest` | admin-backup.js |

### 審核 → 封鎖字（現行操作使用 filters API） · [blacklist.py](../../server/routes/admin/blacklist.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/blacklist/add` | 相容端點；封鎖字由 admin-filters.js 使用 /admin/filters/add。 |
| POST | `/admin/blacklist/remove` | 相容端點；現行刪除走 /admin/filters/remove。 |
| GET | `/admin/blacklist/get` | admin-ratelimit.js |

### 後台啟動與恢復連線 · [bootstrap.py](../../server/routes/admin/bootstrap.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/bootstrap` | admin-reconnect-banner.js、admin.js |

### 控制台、顯示層、訊息操作 · [broadcast.py](../../server/routes/admin/broadcast.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/broadcast/status` | admin-dashboard.js、admin-broadcast.js |
| POST | `/admin/broadcast/toggle` | admin-broadcast.js |
| POST | `/admin/broadcast/send` | admin-message-drawer.js |

### 後台首頁與字型讀取 · [dashboard.py](../../server/routes/admin/dashboard.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/` | 主持人瀏覽器入口 admin.html。 |
| GET | `/admin/get_fonts` | 另有字型清單入口；現行管理頁讀 /admin/fonts。 |

### 顯示層 → 大螢幕設定 · [display_layer.py](../../server/routes/admin/display_layer.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/display-layer` | admin-display.js |
| PATCH | `/admin/display-layer` | admin-display.js |

### 動畫效果 · [effects.py](../../server/routes/admin/effects.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/effects` | admin-effects-mgmt.js |
| POST | `/admin/effects/upload` | admin-effects-mgmt.js |
| POST | `/admin/effects/delete` | admin-effects-mgmt.js |
| GET | `/admin/effects/<name>/content` | admin-effects-mgmt.js |
| POST | `/admin/effects/save` | admin-effects-mgmt.js |
| POST | `/admin/effects/preview` | admin-effects-mgmt.js |
| POST | `/admin/effects/reload` | admin-effects-mgmt.js |
| POST | `/admin/effects/<name>/fire` | admin-effects-mgmt.js 的「播到現場」。 |

### 素材 → 表情 · [emojis.py](../../server/routes/admin/emojis.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/emojis/list` | admin-emojis.js |
| POST | `/admin/emojis/upload` | admin-emojis.js |
| POST | `/admin/emojis/delete` | admin-emojis.js |

### 審核 → 封鎖字 · [filters.py](../../server/routes/admin/filters.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/filters/add` | admin-audience.js、admin-filters.js |
| POST | `/admin/filters/remove` | admin-audience.js、admin-filters.js |
| POST | `/admin/filters/update` | admin-filters.js |
| GET | `/admin/filters/list` | admin-audience.js、admin-filters.js |
| POST | `/admin/filters/clear-session` | admin-filters.js |
| POST | `/admin/filters/test` | admin-filters.js |
| GET | `/admin/filters/events` | admin-notifications.js、admin-filters.js |

### 審核 → 被封鎖的觀眾 · [fingerprints.py](../../server/routes/admin/fingerprints.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/fingerprints` | admin-message-drawer.js、admin-fingerprints.js、admin-command-palette.js |
| POST | `/admin/fingerprints/reset` | admin-fingerprints.js |

### 紀錄與匯出、控制台統計 · [history.py](../../server/routes/admin/history.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/stats/hourly` | admin-dashboard.js、admin.js |
| GET | `/admin/stats/top-text` | admin.js |
| GET | `/admin/history` | admin-dashboard.js、admin-history-v2.js、admin-ratelimit.js |
| GET | `/admin/history/export` | admin-sessions.js 的最近 N 小時下載表單。 |
| GET | `/admin/history/selection` | 系統 → 備份與還原的時間軸匯出。預覽與下載共用場次、區間與內容篩選。 |
| GET | `/admin/sessions` | admin-sessions.js |
| GET | `/admin/sessions/<session_id>` | admin-session-detail.js 載入場次詳情。 |
| GET | `/admin/sessions/<session_id>/export` | admin-sessions.js、admin-session-detail.js 組出場次下載網址。 |
| GET | `/admin/search` | admin-search.js |
| POST | `/admin/history/clear` | admin-backup.js、admin-command-palette.js |

### 系統 → 擴充、Fire Token · [integrations.py](../../server/routes/admin/integrations.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/integrations/fire-token` | admin-extensions.js、admin-firetoken.js |
| POST | `/admin/integrations/fire-token/regenerate` | admin-extensions.js、admin-firetoken.js |
| POST | `/admin/integrations/fire-token/revoke` | admin-extensions.js、admin-firetoken.js、admin-security.js |
| GET | `/admin/integrations/sources/recent` | admin-extensions.js |
| GET | `/admin/integrations/slido/status` | admin-extensions.js |
| GET | `/admin/integrations/fire-token/audit` | admin-firetoken.js、admin-notifications.js |
| GET | `/admin/integrations/fire-token/usage` | admin-firetoken.js |

### 後台鍵盤彩蛋 · [konami.py](../../server/routes/admin/konami.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/konami/trigger` | admin-konami.js |

### 控制台 → 即時訊息流 · [live.py](../../server/routes/admin/live.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/live-feed/recent` | admin-live-feed.js |
| POST | `/admin/live/block` | admin-moderation-actions.js、admin-audience.js |

### 控制台、系統概覽、入場 QR · [metrics.py](../../server/routes/admin/metrics.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/qr/public` | admin-dashboard.js、admin-system-overview.js、admin-setup-wizard.js |
| GET | `/admin/metrics` | admin-dashboard.js、admin-display.js、admin.js |

### 審核 → 被封鎖的觀眾 · [modbans.py](../../server/routes/admin/modbans.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/mod/bans/list` | admin-modbans.js |
| POST | `/admin/mod/bans/add` | admin-moderation-actions.js、admin-modbans.js |
| POST | `/admin/mod/bans/remove` | admin-modbans.js |

### 審核 → 審核佇列 · [modqueue.py](../../server/routes/admin/modqueue.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/modqueue/list` | admin-modqueue.js、admin-mobile-nav.js、admin-live-feed.js |
| POST | `/admin/modqueue/approve` | admin-modqueue.js（依操作動態組合網址） |
| POST | `/admin/modqueue/reject` | admin-modqueue.js（依操作動態組合網址） |
| POST | `/admin/modqueue/bulk` | admin-modqueue.js（依操作動態組合網址） |
| POST | `/admin/modqueue/_seed` | 開發測試用，DEBUG 關閉時拒絕。 |

### 審核 → 發送上限 · [onscreen_limits.py](../../server/routes/admin/onscreen_limits.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/api/onscreen-limits` | admin-ratelimit.js |
| POST | `/admin/api/onscreen-limits` | admin-ratelimit.js |

### 顯示層、控制台訊息操作 · [overlay.py](../../server/routes/admin/overlay.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/overlay/clear` | admin-broadcast.js |
| POST | `/admin/overlay/recall` | admin-moderation-actions.js |

### 系統 → 擴充 → 插件 · [plugins.py](../../server/routes/admin/plugins.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/plugins/upload` | admin-plugins-upload.js |
| POST | `/admin/plugins/uninstall` | admin-plugins.js |
| GET | `/admin/plugins/list` | admin-dashboard.js、admin-plugins.js |
| POST | `/admin/plugins/enable` | admin-plugins.js |
| POST | `/admin/plugins/disable` | admin-plugins.js |
| POST | `/admin/plugins/reload` | admin-plugins.js |
| GET | `/admin/plugins/console` | admin-plugins.js |

### 投票與結果 · [poll.py](../../server/routes/admin/poll.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/poll/create` | admin-poll.js、admin-poll-builder.js |
| POST | `/admin/poll/start` | admin-shortcuts.js、admin-poll-builder.js |
| POST | `/admin/poll/advance` | admin-poll-builder.js |
| POST | `/admin/poll/end` | admin-shortcuts.js、admin-poll.js、admin-poll-builder.js |
| POST | `/admin/poll/broadcast` | admin-poll-deepdive.js |
| POST | `/admin/poll/reset` | admin-poll.js、admin-command-palette.js |
| GET | `/admin/poll/status` | admin-shortcuts.js、admin-poll.js、admin-poll-builder.js |
| POST | `/admin/poll/<poll_id>/upload-image/<question_id>` | admin-poll-builder.js |
| GET | `/admin/poll/media-base` | 測試用儲存路徑探測。 |

### 審核 → 發送上限 · [ratelimit.py](../../server/routes/admin/ratelimit.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/ratelimit/config` | admin-ratelimit.js |
| POST | `/admin/ratelimit/apply` | admin-ratelimit.js |
| POST | `/admin/ratelimit/reset` | admin-ratelimit.js |
| GET | `/admin/ratelimit/ip-rules` | admin-ratelimit.js |
| PUT | `/admin/ratelimit/ip-rules` | admin-ratelimit.js |

### 場次詳情、全域回放控制 · [replay.py](../../server/routes/admin/replay.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/replay` | admin-sessions.js、admin-session-detail.js |
| POST | `/admin/replay/pause` | admin-replay-controls.js |
| POST | `/admin/replay/resume` | admin-replay-controls.js |
| POST | `/admin/replay/stop` | admin-replay-controls.js |
| GET | `/admin/replay/status` | admin-replay-controls.js |
| GET | `/admin/replay/annotations` | admin-session-detail.js |
| POST | `/admin/replay/annotations` | admin-session-detail.js |
| DELETE | `/admin/replay/annotations/<annotation_id>` | admin-session-detail.js |

### 系統 → 擴充 → 定時發送 · [scheduler.py](../../server/routes/admin/scheduler.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/scheduler/create` | admin-scheduler.js |
| POST | `/admin/scheduler/cancel` | admin-scheduler.js |
| POST | `/admin/scheduler/pause` | admin-scheduler.js（依操作動態組合網址） |
| POST | `/admin/scheduler/resume` | admin-scheduler.js（依操作動態組合網址） |
| GET | `/admin/scheduler/list` | admin-scheduler.js |

### 系統 → 安全 · [security_settings.py](../../server/routes/admin/security_settings.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/security/settings` | admin-security.js |
| PATCH | `/admin/security/settings` | admin-security.js |
| POST | `/admin/security/revoke-api-tokens` | admin-security.js |

### 控制台 → 場次、紀錄與匯出 → 場次 · [session_mgmt.py](../../server/routes/admin/session_mgmt.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/session/current` | admin-dashboard.js、admin-sessions.js、admin-search.js |
| POST | `/admin/session/open` | admin-dashboard.js |
| POST | `/admin/session/close` | admin-dashboard.js |
| PATCH | `/admin/session/settings` | admin-dashboard.js |
| GET | `/admin/session/archive` | admin-sessions.js |
| GET | `/admin/session/archive/<session_id>` | admin-session-detail.js |

### 彈幕樣式、發送上限、系統備份 · [settings.py](../../server/routes/admin/settings.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/Set` | admin-display.js、admin.js |
| POST | `/admin/update` | admin-display.js、admin.js、admin-ratelimit.js |
| POST | `/admin/settings/restore` | admin-backup.js |
| POST | `/admin/options/<key>/allowlist` | admin-display.js |

### 素材 → 音效 · [sounds.py](../../server/routes/admin/sounds.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/sounds/list` | admin-sounds.js |
| POST | `/admin/sounds/upload` | admin-sounds.js |
| POST | `/admin/sounds/delete` | admin-sounds.js |
| POST | `/admin/sounds/rules/add` | admin-sounds.js |
| POST | `/admin/sounds/rules/remove` | admin-sounds.js |
| POST | `/admin/sounds/<path:name>/volume` | admin-sounds.js（依操作動態組合網址） |

### 素材 → 貼圖 · [stickers.py](../../server/routes/admin/stickers.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/stickers/packs` | admin-stickers.js |
| POST | `/admin/stickers/packs/create` | admin-stickers.js |
| POST | `/admin/stickers/packs/<pack_id>/toggle` | admin-stickers.js（依操作動態組合網址） |
| POST | `/admin/stickers/packs/<pack_id>/rename` | admin-stickers.js（依操作動態組合網址） |
| POST | `/admin/stickers/packs/<pack_id>/reorder` | admin-stickers.js（依操作動態組合網址） |
| DELETE | `/admin/stickers/packs/<pack_id>` | admin-stickers.js |
| POST | `/admin/stickers/<name>/assign` | admin-stickers.js 的貼圖包選單。 |

### 彈幕樣式 → 主題 · [themes.py](../../server/routes/admin/themes.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/themes` | admin-themes.js、admin-setup-wizard.js、admin-command-palette.js |
| PATCH | `/admin/themes/<name>/overrides` | admin-themes.js（依操作動態組合網址） |
| POST | `/admin/themes/active` | admin-themes.js、admin-setup-wizard.js |
| POST | `/admin/themes/reload` | admin-themes.js |
| POST | `/admin/themes` | admin-themes.js、admin-setup-wizard.js、admin-command-palette.js |
| DELETE | `/admin/themes/<name>` | admin-themes.js、admin-setup-wizard.js |

### 素材 → 字型／貼圖、活動 Logo API · [uploads.py](../../server/routes/admin/uploads.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/logo` | admin-viewer-theme.js 的已發佈 Logo 預覽、發佈與移除。 |
| POST | `/admin/logo` | admin-viewer-theme.js 的已發佈 Logo 預覽、發佈與移除。 |
| DELETE | `/admin/logo` | admin-viewer-theme.js 的已發佈 Logo 預覽、發佈與移除。 |
| POST | `/admin/upload_font` | admin-fonts.js |
| GET | `/admin/fonts` | admin-fonts.js |
| POST | `/admin/fonts/<name>/toggle` | admin-fonts.js（依操作動態組合網址） |
| DELETE | `/admin/fonts/<name>` | admin-fonts.js（依操作動態組合網址） |
| POST | `/admin/upload_sticker` | admin-stickers.js |
| DELETE | `/admin/stickers/<name>` | admin-stickers.js |
| GET | `/admin/fonts/subset/presets` | admin-fonts.js |
| POST | `/admin/fonts/<font_name>/subset` | admin-fonts.js |

### 彈幕樣式 → 觀眾圖片 · [viewer_images.py](../../server/routes/admin/viewer_images.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/viewer-images` | admin-display.js |
| PATCH | `/admin/viewer-images` | admin-display.js |

### 系統 → 擴充 → Webhook · [webhooks.py](../../server/routes/admin/webhooks.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/admin/webhooks/register` | admin-webhooks.js |
| POST | `/admin/webhooks/unregister` | admin-webhooks.js |
| GET | `/admin/webhooks/list` | admin-webhooks.js |
| GET | `/admin/webhooks/deliveries` | admin-webhooks.js |
| POST | `/admin/webhooks/toggle` | admin-webhooks.js |
| GET | `/admin/webhooks/events` | admin-webhooks.js |
| POST | `/admin/webhooks/test` | admin-webhooks.js |
| POST | `/admin/webhook/incoming/<hook_id>` | 外部整合呼叫；管理頁設定 Webhook。 |

### 小工具 · [widgets.py](../../server/routes/admin/widgets.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/widgets/list` | admin-dashboard.js |
| POST | `/admin/widgets/create` | admin-widgets.js（依操作動態組合網址） |
| POST | `/admin/widgets/update` | admin-dashboard.js |
| POST | `/admin/widgets/delete` | admin-widgets.js（依操作動態組合網址） |
| POST | `/admin/widgets/score` | admin-widgets.js（依操作動態組合網址） |
| POST | `/admin/widgets/clear` | admin-widgets.js（依操作動態組合網址） |

### 系統 → 安全 → 顯示層連線密碼 · [ws_auth.py](../../server/routes/admin/ws_auth.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/admin/ws-auth` | admin-security.js |
| POST | `/admin/ws-auth` | admin-security.js |
| POST | `/admin/ws-auth/rotate` | admin-security.js |

### 觀眾頁、顯示層與整合 · [api.py](../../server/routes/api.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| POST | `/fire` | main.js、background.js |
| GET | `/user_fonts/<filename>` | 字型資源，經後端產生含 token 的網址載入。 |
| GET | `/get_settings` | admin-display.js、admin.js、admin-ratelimit.js |
| GET | `/display-layer` | overlay.js |
| GET | `/poll/public-status` | main.js |
| POST | `/poll/vote` | main.js |
| GET | `/session/public-state` | main.js |
| GET | `/fonts` | main.js、admin-display.js 讀取清單。 |
| GET | `/api/fonts` | 舊用戶端別名，現行前端讀 /fonts。 |
| GET | `/themes` | 公開清單；管理頁透過 /admin/themes 管理。 |
| GET | `/effects` | main.js |
| POST | `/effects/reload` | admin-command-palette.js |
| GET | `/layouts` | 公開排版清單；未找到現行介面直接讀取。 |
| GET | `/emojis` | main.js |
| GET | `/overlay_status` | admin-dashboard.js、admin-setup-wizard.js、admin-broadcast.js |
| GET | `/stickers` | admin-stickers.js |
| GET | `/avatar/<letter>/<color>` | 產生頭像圖片；未找到現行前端直接取用。 |
| POST | `/check_blacklist` | main.js |
| POST | `/integrations/slido/status` | background.js |

### 服務監控與瀏覽器圖示 · [health.py](../../server/routes/health.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/favicon.ico` | 瀏覽器圖示入口。 |
| GET | `/health` | 監控／探針。 |
| GET | `/health/ready` | 就緒探針。 |
| GET | `/health/live` | 存活探針。 |

### 頁面入口、登入與素材讀取 · [main.py](../../server/routes/main.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| GET | `/polls/media/<path:rel_path>` | 投票圖片的資源網址。 |
| GET | `/event-logo` | 觀眾頁頂欄讀取目前已發佈的活動 Logo。 |
| GET | `/` | 觀眾頁模板 index.html。 |
| GET | `/overlay` | OBS 瀏覽器來源 overlay.html。 |
| POST | `/login` | admin-session-expired.js、admin-login.js、admin.js |
| POST | `/logout` | admin.js、admin-command-palette.js |
| POST | `/admin/change_password` | admin-security.js |

### Electron 與 OBS 顯示層連線 · [flask_ws.py](../../server/ws/flask_ws.py)

| 方法 | 路徑 | 前端來源或用途 |
|---|---|---|
| WS | `/ws` | overlay.js、Electron overlay-ws.js 及伺服器訊息協定。 |
