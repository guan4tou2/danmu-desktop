# 顯示端開發與驗證

先按[貢獻指南](../CONTRIBUTING.md)安裝依賴。要重現現場問題，先在測試場次照[投影指南](wiki/Display.md)送一則有暱稱的長句，記下使用的顯示端、視窗大小、速度、行數與顯示範圍。完整目錄見[架構](ARCHITECTURE.md)。

## 一則彈幕經過哪些地方

| 要追的問題 | 從哪裡查 | 應該看見什麼 |
|---|---|---|
| 觀眾按下送出 | [POST /fire](../server/routes/api.py) → [訊息處理](../server/services/messaging.py) | 先看回應與審核、場次狀態。收到請求和投影已顯示是兩個時間點。 |
| 為什麼還在等 | [同屏設定](../server/services/onscreen_config.py) → [同屏排程](../server/services/onscreen_limiter.py) | 預設 20 則，0 表示不限，最高可設 200。額滿可捨棄或依序排隊，佇列上限 50 則、有效期 60 秒。待命時暫存的訊息另行管理。 |
| 已轉送，顯示端沒收到 | [WS 佇列](../server/services/ws_queue.py) → [連線與回報](../server/ws/flask_ws.py) | 比對各端連線、訊息識別碼與接收時間。同屏名額依估算的播放時間釋放。 |
| 只有某個顯示端出錯 | [網頁入口](../server/templates/overlay.html) → [網頁播放](../server/static/js/overlay.js)，或 [Electron 接收](../danmu-desktop/renderer-modules/overlay-ws.js) → [軌道管理](../danmu-desktop/renderer-modules/track-manager.js) | 確認速度轉換、字型、圖片與可用區域。不同視窗獨立選位。 |
| 兩端的內容、暱稱、字型或撤回有問題 | [共用訊息渲染](../server/static/js/overlay-message.js) | 上傳字型載入期間保留空節點。若已撤回或清空，字型載入後不應再次顯示。 |
| 兩端都會重疊或回報錯誤 | [共同排版](../server/static/js/overlay-layout.js) → [呈現確認](../server/static/js/overlay-render-confirmation.js) | 分開記錄排版完成、進場延遲與可見回報。 |

伺服器用一份依到期時間排序的最小堆積記錄同屏名額。未進場的訊息依序排隊，調高上限時也要維持順序。修改這段邏輯可跑 `(cd server && PYTHONPATH=.. uv run python -m pytest -q tests/test_onscreen_limiter.py tests/test_messaging.py)`。

網頁直接載入共用檔案。Electron 的控制視窗載入 `dist/renderer.bundle.js`，投影視窗由 [overlay-entry.js](../danmu-desktop/overlay-entry.js) 打包成 `dist/child.bundle.js`。改共用檔後要重建 Electron 並重開視窗，避免比較到兩個版本。

### 檢查桌面版封裝

控制視窗共用 `index.html` 載入的 `i18n.js`，只有投影視窗註冊 `window.showdanmu`。主程序第一次建立投影時才初始化 QR 編碼器。升級 `qrcode` 時，確認 [QR 產生器](../danmu-desktop/main-modules/child-ws-script.js) 使用的內部模組路徑仍可用。

在 `danmu-desktop/` 執行 `npm run pack`，再用產出的應用程式檢查系統語言、已儲存的連線位址、托盤圖示、待命 QR Code、離線字型與投影重連。用隔離測試服務跑 [Playwright 投影流程](../danmu-desktop/e2e/display-readiness.spec.js) 時，將 `DANMU_E2E_SERVER` 設為測試服務網址，`DANMU_E2E_APP` 指向封裝後的執行檔。

[封裝清單](../danmu-desktop/package.json)的 `build.files` 只收錄執行時素材。Webpack 會打包目前的 JavaScript 依賴，套件目錄只保留中繼資料與授權文件。新增原生模組、執行時才從磁碟讀取的檔案或 Webpack 外部依賴時，須一併調整清單，並從封裝後的版本驗證。

## 修改顯示設定

[後台](../server/static/js/admin-display.js) 讀寫 `/admin/display-layer`。[PATCH 路由](../server/routes/admin/display_layer.py) 經[服務層](../server/services/display_layer.py)驗證後廣播 `display_layer`。修改欄位時要一起檢查網頁與 [Electron 設定接收端](../danmu-desktop/renderer-modules/display-layer.js)，再用下一則訊息驗證。

- `area_top` 為 0–90%，`area_height` 為 10–100%。兩者總和可超過 100%，會讓部分區域落在畫面外。上升模式走完整個畫面高度。
- `max_tracks` 為 0 自動或 1–20。可容納的軌道數還受整塊文字、暱稱和圖片尺寸限制。`avoid_overlap` 關閉時直接隨機選位，不等空軌。
- `safe_area` 為 0、5 或 8%，控制水平內縮。`stroke_mode` 可用 `auto`、`always`、`never`。透明視窗無法可靠取得底下簡報的亮度，淺底請實測「總是描邊」。

## 調整選位與時序

| 模式 | 開啟防重疊時的行為 |
|---|---|
| `scroll` | 從上往下找可用行。按前後兩則的寬度和速度估算進場與追及時間，移動間距目標為 28 px。 |
| `top_fixed`、`bottom_fixed` | 由上或下找空行，水平置中，預設 3 秒。等待期間應完全透明。 |
| `float` | 與固定模式共用行。在可立即進場的行中等機率抽選，再於左右安全區內選水平座標，預設 4 秒。 |
| `rise` | 依整塊訊息寬度分欄，依高度和速度估算前後間距，在可立即進場的欄中等機率抽選。與滾動分開記錄。 |

浮動與上升若全部需要等待，先選最早可進場的軌道，同時可用時優先選預約較少的軌道，仍同分才隨機抽選。滾動與固定維持原本順序。

[排版器](../server/static/js/overlay-layout.js)先隱藏新節點，在下一次 `requestAnimationFrame` 一起量測文字、暱稱與圖片的尺寸，完成整批讀取後才寫入座標。背景視窗可能暫停影格回呼，因此同批共用一個 50 ms 備援計時器。若節點已撤回或清空，就跳過選軌。

有進場延遲的彈幕由 Web Animations API 控制移動，每則另用一次性計時器解除隱藏。取消動畫時也要取消計時器。測試請分開看 DOM 節點、正在繪製的圖層與呈現回報。等待中的節點已加入 DOM，但尚未呈現。

網路速度 0.5–3.0 對應 20–2 秒的移動時間，桌面端轉成內部 1–10 刻度。防重疊最多延後進場 12 秒。持續超量、不同方向交會及超出可用區域的內容仍可能重疊。選位分布與耗時見[實驗與重現方式](perf/2026-12-13-display.md#隨機選位)。

呈現確認最多追蹤 500 則，每 50 ms 檢查一次，15 秒後停止等待。動畫要已進場、元素可見且與視窗相交、圖片載入成功，連續兩次符合才回報 `render_ack`。[伺服器](../server/services/delivery_tracking.py)等待回報 30 秒後會將未確認的結果標為未知。仍須分別核對投影機與 OBS 的實際輸出。

## 現場控制與回執

[場控服務](../server/services/stage.py)沿用單一伺服器程序。場次切換、待播釋放和送播共用可重入鎖。清空待播或結束場次會遞增世代，已取出的舊工作必須核對世代，避免在新場次送出。緊急停止隨播放狀態保存。提問、按讚、彩排、密度設定和重送快取只存在記憶體中。

- 觀眾頁為每次送出產生 32 位十六進位的 `X-Submission-Id`。同一草稿重送會重用成功回應，最多保留 5 分鐘、4,096 筆。內容不同或原請求仍在處理時回 409。重新整理或伺服器重啟會失去這項保護。
- `GET /fire/receipt/<id>` 讀取短期呈現結果。收到待審回應時，核准後沿用原識別碼。回報屬於顯示連線，無法確認實體投影機或直播畫面。即時合併的訊息共用第一則回執。待播期間狀態為 `queued`，送播後才開始計算呈現回報期限。等待逾時或清空時，歷史與回執一併改為 `expired`。回執結果保留約 60 秒，佇列狀態與結果合計最多 2,000 筆。手機只在草稿未變更時追蹤最近一次送出，排隊時約 91 秒後停止查詢。
- `GET /admin/broadcast/events` 以 SSE 通知管理頁重新取得狀態。斷線時由定期查詢補上。`POST /admin/broadcast/control` 處理場控動作。`POST /admin/session/close` 可帶 `expected_id` 和 `viewer_end_behavior` 一起核對。舊客戶端未提供識別碼時維持相容。
- 後台從 `GET /admin/broadcast/status` 或 `GET /admin/modqueue/list` 取得 `control_version`，開啟確認視窗時保留這個值，送出時填入 `expected_version`。伺服器會在同一把鎖內核對版本並執行操作。版本不符回 409，重新顯示目前狀態，避免自動重送。投票操作另核對 `expected_poll_id`。相容舊版的直接 API 呼叫若省略上述欄位，就不會核對版本。
- 公開提問板使用 `GET /questions` 和 `POST /questions`，上限 200 題。滿載時優先淘汰已回答且未置頂的舊題。無法淘汰時，新題仍可送播但不加入提問板。按讚依觀眾識別碼去重，無法保證每人一票。
- 自動密度上限為 12 則，滿載等待達 8 則時降到 8，並遵守更低的人工作業上限。待播最長等待只套用到同屏滿載的佇列。同屏排隊預估依到期時間、可用名額和動態上限模擬，`pending.expiring` 是預計過期數，`pending.seconds` 是可播留言中最長的預估等待秒數。暫停收下的留言另有保存期限，結束場次會提前清除。

測試見[場控整合測試](../server/tests/test_stage_controls.py)與[螢幕恢復測試](../danmu-desktop/tests/screen-health.test.js)。驗收時用兩個管理頁交接、送出後中斷回應再重試、拔掉群組中唯一的投影機，確認場次沒有誤關、紀錄不重複且主持人螢幕保持空白。

## 桌面端多螢幕

[排列判定](../danmu-desktop/shared/display-path.js)使用 Electron 的 `display.bounds`，包含負座標。不要再乘 `scaleFactor`。相鄰邊緣容許 1 個邏輯像素的捨入差。左右排列取各螢幕顯示區的共同高度，上下排列取各螢幕安全區的共同寬度。鏡像、轉彎、斷開或沒有共同通道時，各視窗沿用本機排版。

每個顯示視窗保留自己的 WebSocket。只有開啟跨螢幕且方向相符的移動訊息才會送出 `overlay:place`。[主行程](../danmu-desktop/main-modules/display-wall.js)依 `message_id` 共用選軌結果與起始時間，最多保留 512 筆。沒有 ID 的外掛訊息沿用單螢幕模式。調整排列時，[顯示器監聽器](../danmu-desktop/main-modules/display-watcher.js)更新現有視窗和路徑，清掉舊路徑的預約。

[螢幕狀態](../danmu-desktop/main-modules/screen-health.js)只將已連線且屬於選定群組的螢幕交給路徑計算。視窗意外關閉後等待 1.2 秒再檢查，單台每分鐘最多嘗試三次。關閉播放、拔除螢幕或已有替代視窗時取消重建。

全程速度為「螢幕總長度加上訊息沿移動軸的長度」除以播放時間。各段進場延遲為前面螢幕的累計長度除以速度。相鄰視窗同時繪製通過接縫的訊息，各自裁切。驗收時把每個視窗的 `performance.timeOrigin` 加回動畫的 `startTime`，核對進場時間與連續影格的全域座標。另檢查 macOS 選單列和 Dock 是否把視窗推到 `workArea`。

## 跑對應的測試

從儲存庫根目錄執行。要單跑瀏覽器模組，請另開一次 pytest，避免與其他模組共用程序。

```bash
(cd server && PYTHONPATH=.. uv run python -m pytest -q tests/test_browser_overlay_render.py)
(cd server && npm run test:js -- --runInBand --runTestsByPath tests-js/overlay-image-flag.test.js tests-js/overlay-poll.test.js)
(cd danmu-desktop && npm run build:webpack && ./node_modules/.bin/jest --runInBand --runTestsByPath \
  tests/display-wall.test.js tests/display-select.test.js tests/display-watcher.test.js \
  tests/overlay-layout.test.js tests/track-manager.test.js tests/display-layer-os1.test.js \
  tests/render-confirmation.test.js tests/overlay-ws.test.js tests/stage-luminance.test.js)
(cd danmu-desktop && npm run test:e2e -- e2e/visual-quality.spec.js)
```

要驗證暫停、排隊、開始場次、手機送出與重新連線，另看[跨端測試](../danmu-desktop/e2e/display-readiness.spec.js)。它會變更場次，需要本機 Chrome 和可丟棄的獨立伺服器，測試密碼為 `ADMIN_PASSWORD=test`。將 `DANMU_E2E_SERVER` 設為該測試服務的 HTTP 網址後執行下列指令。未設定時測試會跳過。請勿連到活動現場。

```bash
(cd danmu-desktop && npm run test:e2e -- e2e/display-readiness.spec.js)
```

## 人工驗收

1. 在空畫面、字型載入中、圖片失敗與斷線重連時各送一則。檢查是否有誤報、殘留動畫或重複訊息。
2. 分別在桌面與 360 × 640 視窗測五種模式。混用長句、無空格字串、暱稱與不同字級，檢查上下界、換行和淺底對比。
3. 一次送 20 則，再於獨立環境提高容量測 100 則。記下送達總數、同時可見峰值、相交數和等候時間，分開比較。
4. 在等待進場時清空，再關閉投影。確認節點和動畫被移除、舊訊息沒有突然重現。量記憶體時標明取樣時點及涵蓋的程序，見[本機量測](perf/2026-12-13-display.md)。

<a id="release"></a>
## 正式發布與相依套件維護

[Tests](../.github/workflows/test.yml) 是發布入口。合併到 `main` 後，桌面版號變更才觸發 GitHub Release，伺服器、共用檔或映像設定變更才推送 Docker。兩者都要等同一個提交的測試、格式、封裝、Python 正式依賴與全量 OSV 檢查通過。PR 的 OSV 差異檢查只比對新增項目。推送映像不會更動 VPS。

### 簽章設定

**僅 v5.15.1、v5.15.2、v5.16.0 與 v5.17.0 例外**（清單在 `build.yml` 與 `test_ci_workflows.py::DISCLOSED_UNSIGNED_VERSIONS`）。Windows 建置須確認 EXE 未簽章，macOS 建置須解壓並驗證 ad-hoc 簽章，未經 Apple 公證。各版的發行說明（`.github/release-notes-<版本>.md`）會標明兩平台限制。其他版本缺少正式憑證時會停止發布；要再開例外，得同時加進兩處清單並附上該版的發行說明。

其他版本請在 GitHub 儲存庫的 Settings → Secrets and variables → Actions 設定下列 repository secrets。只透過受管的憑證流程提供，請勿寫入版本庫、討論串或建置紀錄。

| 平台 | 名稱 | 用途 |
| --- | --- | --- |
| Windows | `WIN_CSC_LINK`、`WIN_CSC_KEY_PASSWORD` | electron-builder 支援的程式碼簽署憑證與密碼。可攜 EXE 必須有有效的 Authenticode 簽章和時間戳。 |
| macOS | `MAC_CSC_LINK`、`MAC_CSC_KEY_PASSWORD` | Developer ID Application 憑證與密碼。 |
| Apple 公證 | `APPLE_ID`、`APPLE_APP_SPECIFIC_PASSWORD`、`APPLE_TEAM_ID` | 公證帳號、App 專用密碼和團隊識別碼。 |

[正式版設定](../danmu-desktop/electron-builder.release.cjs) 要求有效簽章。macOS 會從 ZIP 解壓，檢查簽章、公證票據與 Gatekeeper 評估結果。本機 `npm run pack` 保留開發用途的簽章。若組織使用硬體或雲端簽章服務，須先配置相容的簽署工具，切勿匯出受限制的私鑰。

### 驗證與重試

1. 每週檢視 [Dependabot](../.github/dependabot.yml) 的更新。兩個 npm 專案各用 `npm ci` 及 `npm run build`，伺服器端用 `uv sync --locked --group dev`。更新打包依賴後以 `npm run pack` 和 Electron 端對端測試確認成品可用。
2. [完整性檢查](../scripts/release_integrity.py) 核對四個桌面套件、兩個更新清單和 SHA-512，產生 `SHA256SUMS`。為七份附件建立 GitHub 建置來源證明，逐一核對儲存庫、`main` 分支及本次提交。上傳草稿後，比對 GitHub 回傳的七份附件與本機 SHA-256。核對失敗時保留草稿，請勿直接公開。
3. 檢查失敗時先修正根因。若已有同名草稿，先核對來源與上傳狀態，再由維護者處理。重試未發行版可在 Actions → Tests → Run workflow 選 `main` 並勾選 `release`。已有標籤的版本請改用新版本號。
4. 在發行頁核對標籤、提交與摘要。下載目錄含全部附件時，Linux 可用 `sha256sum -c SHA256SUMS`，macOS 可用 `shasum -a 256 -c SHA256SUMS`。以 `gh attestation verify 檔名 --repo guan4tou2/danmu-desktop --source-digest 提交完整雜湊` 核對建置來源。雜湊和來源證明無法取代平台簽章或 Apple 公證。

[回文件索引](README.md)
