# 貢獻指南 / Contribution Guide

請先確認修改影響的端別。要查架構，請看[訊息流程](docs/ARCHITECTURE.md#how-a-message-travels)。要改軌道或動畫，請看[顯示端開發與驗證](docs/DEVELOPMENT.md)。架設活動現場請用[部署指南](DEPLOYMENT.md)。

## 開發環境設定 / Development environment

以下使用 Bash 或 zsh，工作目錄是儲存庫根目錄。Python 需要 3.11 以上與 [uv](https://github.com/astral-sh/uv)。兩個 Node.js 專案最低版本皆為 22.12，CI 使用 24。只有使用容器時才需要 Docker Compose。

### 安裝依賴

```bash
git clone https://github.com/guan4tou2/danmu-desktop.git
cd danmu-desktop
(cd server && uv sync --group dev && npm ci)
(cd danmu-desktop && npm ci)
(cd server && uv run playwright install chromium)
```

已經有工作目錄時跳過前兩行。Python Playwright 的 Chromium 用於伺服器瀏覽器測試。桌面端的跨端驗收另用本機 Chrome。

### 啟動與試送

1. 第一次啟動使用 `./setup.sh init` 建立根目錄的 `.env`。已有設定時用 `./setup.sh check`，避免覆蓋現場資料。
2. 只改網頁可執行 `make run`。預設網址為 `http://127.0.0.1:8080`，若設定了 `PORT` 請換成實際值。在同一個來源打開 `/admin/`、`/overlay` 和 `/`。
3. 要連 Electron，依[部署指南](DEPLOYMENT.md)啟動 HTTPS 服務，例如 `docker compose --profile https up -d`。另開終端從根目錄執行 `(cd danmu-desktop && npm start)`，連到同一個 HTTPS 入口。桌面端只支援 WSS。
4. 顯示端連線後確認處於播放狀態，從觀眾頁送一則有辨識度的文字，核對投影與後台紀錄。更多情境見[操作手冊](docs/wiki/Quick-Start.md)。

## 程式碼風格 / Code style

Python 使用 Black、isort、flake8。JavaScript 依同目錄的模組形式與既有測試撰寫。

## 設計系統 / Design System
- 單一來源：[`DESIGN.md`](./DESIGN.md) 涵蓋品牌定位、色彩、字型、間距、動效、無障礙、語氣
- 設計 token 以 `shared/tokens.css` 為準。伺服器由符號連結載入，Electron 的 `build:webpack` 會先同步副本。
- 字型跟隨 DESIGN.md 的語意 token；實際字族與各平台 fallback 定義在 shared/tokens.css。
- 新色、新間距、新字級 **先加 token**，不要硬寫 hex / rem
- CSS token 防回歸有 CI lint 把關：`make lint-css`（= `node scripts/check-css-tokens.mjs`，對照
  `scripts/css-token-baseline.json`）。CSS 檔新增裸 hex 色碼會讓 `.github/workflows/test.yml` 失敗。
- 對比率：所有 user-facing 文字需達 WCAG AA (body 4.5:1, large 3:1)
- 效能比較請看[量測方法與限制](docs/perf/2026-12-13-display.md)。[舊版基準](docs/perf/baseline-v4.6.1.md)僅供歷史參考。

## 測試 / Testing

推送前執行 `make preflight`，約 2 分鐘，跑的是 CI 會擋的檢查：pre-commit、flake8、產生檔是否過期、CSS token、兩邊的 jest，以及 CHANGELOG。`make preflight FULL=1` 會加跑 pytest 與瀏覽器測試，約 10 分鐘。產生檔過期時，preflight 會直接重建，提交重建後的檔案即可。

只想跑單一範圍時，從下表挑選。指令由根目錄執行。

| 範圍 | 指令 |
|---|---|
| Python 服務與隔離瀏覽器測試 | `make test` |
| Python 覆蓋率 | `make coverage`，報告在 `server/htmlcov/index.html` |
| 伺服器前端 | `(cd server && npm run test:js -- --runInBand)` |
| Electron 模組 | `(cd danmu-desktop && npm test -- --runInBand)` |
| Electron 視窗 | `(cd danmu-desktop && npm run build:webpack && npm run test:e2e -- e2e/visual-quality.spec.js)` |
| CSS 設計 token | `make lint-css` |
| Python 格式 | `(cd server && uv run black --check . && uv run isort --check-only . && uv run flake8 .)` |
| 系統 e2e（Electron、瀏覽器、真伺服器） | 另開終端機執行 `ADMIN_PASSWORD=test PORT=4000 make run`，再執行 `(cd danmu-desktop && npm run build:webpack && npm run test:system)` |

要安裝專案的提交前檢查，可執行 `uv tool install pre-commit`，再執行 `pre-commit install`。跨端測試會操作場次、發送訊息或變更設定，請使用獨立測試環境，詳見[開發指南](docs/DEVELOPMENT.md)。

## 文件維護 / Documentation

- 入口、安裝與發行說明同步調整 [README.md](README.md) 和 [README-CH.md](README-CH.md)。把尚未發行的變更記在 [CHANGELOG.md](CHANGELOG.md) 的 Unreleased。
- 操作與畫面名稱更新 [Wiki 原始檔](docs/wiki/Home.md)。新增頁面時同步更新首頁、側欄及[文件索引](docs/README.md)，引用圖片放在 `docs/wiki/images/`。儲存庫內的 Markdown 和 GitHub Wiki 分開維護。
- 行為、路由或建置入口變更時，對照[功能清單](docs/FEATURES.md)、[架構](docs/ARCHITECTURE.md)與[開發指南](docs/DEVELOPMENT.md)。歷史設計稿保留原始版本脈絡。
- 修改 Slido 擴充功能的 README 也要[重建下載 ZIP](slido-extension/README.md#開發)。

## i18n 翻譯 / Translations

翻譯檔案為 JSON，是唯一的修改來源。修改後必須重新生成對應的 `i18n*.js`。伺服器與 Electron 各有獨立產生器，修改哪一端就重建哪一端。

| 來源 | 產生器（指令） | 生成物（要 commit） |
|---|---|---|
| `server/static/locales/{lang}/translation.json`（伺服器 Web UI） | `cd server && npm run build:i18n` | `server/static/js/i18n.js` 與 `i18n.{en,zh,ja,ko}.js` |
| `danmu-desktop/locales/{lang}/translation.json`（Electron client UI） | `cd danmu-desktop && npm run build:i18n` | `danmu-desktop/i18n.js` |

支援語言：`en`、`zh`、`ja`、`ko`。key 數會一直變動，這裡不寫死；要看目前數量可直接執行產生器（會印出每個語言的 key 數）。

**修改翻譯的流程 / Workflow:**
```bash
# 1. 編輯 JSON 檔
vim server/static/locales/zh/translation.json

# 2. 重新生成（改哪一邊就跑哪一邊；兩邊都改就兩支都跑）
(cd server && npm run build:i18n)
(cd danmu-desktop && npm run build:i18n)

# 3. Commit JSON 與生成物（在專案根目錄）
git add server/static/locales/ server/static/js/i18n*.js
git add danmu-desktop/locales/ danmu-desktop/i18n.js
```

> CI（`.github/workflows/test.yml`）會分別驗證兩邊的生成物與 JSON 是否同步。忘記執行 `build:i18n` 會失敗。

## Admin JS bundle

後台頁面（`server/templates/admin.html`）只載入一支 `server/static/js/admin.bundle.js`；`server/static/js/admin-*.js` 是它的原始碼。改了任何 admin 的 JS 之後必須重建並 commit bundle：

```bash
cd server && npm run build:admin-js
```

- 檔案清單與**載入順序**的唯一來源是 `server/static/js/admin-bundle.manifest.json`；新增模組就在那裡加一行（放在它依賴的模組之後）。這些檔案是全域 IIFE、靠 `window.*` 溝通，順序不能亂動（詳見 `server/scripts/build-admin-bundle.mjs` 開頭註解）。
- `i18n.js` 不在 bundle 內。
- CI 會重建並檢查 `admin.bundle.js` 是否與原始碼同步。
- `cd server && npm run build` 會依序跑 i18n、tailwind、viewer CSS 與 admin bundle。

## 已知待辦 / Known Deferred Work

已確認但尚未著手的項目記錄於 [`TODOS.md`](./TODOS.md)（依元件分組，標優先級）。開始新工作前可先掃一眼，避免重工。

## 提交規範 / Commit & PR
- 使用 [Conventional Commits](https://www.conventionalcommits.org/)。
  - `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`。
- 開發流程 / Workflow:
  1. `git checkout -b feature/your-feature`
  2. 撰寫程式碼與測試 / implement & test
  3. `git commit -m "feat: ..."`
  4. `git push` & 開 PR
- PR checklist / 檢查：
  - `make preflight` 通過
  - 改到使用者、維運者或插件作者會察覺的行為時，在 `CHANGELOG.md` 的 `## [Unreleased]` 加一行。CI 的 Changelog 檢查會擋下改了產品程式碼卻沒加的 PR；只改測試、CI 或重構時，替 PR 加上 `no-changelog` 標籤，本機則用 `SKIP_LABEL=true make preflight`
  - 文件同步更新
  - Commit 訊息符合規範

## 專案結構 / Project Structure

資料流與各模組的職責見 [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)；文件索引見 [`docs/README.md`](./docs/README.md)。

```
danmu-desktop/
├── server/              # Backend (Flask + WS /ws)：routes/ services/ managers/ ws/ static/ templates/ tests/ tests-js/
├── danmu-desktop/       # Electron client (display endpoint)
├── shared/              # server 與 Electron 共用的 tokens.css、danmu-effects.js、particle-bg.js
├── slido-extension/     # Chrome MV3 擴充功能：把 Slido 提問轉成彈幕
├── scripts/             # repo 層級腳本（CSS token lint、備份、部署、版本號）
├── nginx/               # HTTPS / HTTP 反向代理設定（docker compose profile）
├── traefik/             # Traefik profile 的 acme.json 存放處（僅 .gitkeep，見 DEPLOYMENT.md）
├── docs/                # Guides & archives
├── README.md / README-CH.md
└── ...
```

如有疑問，請開 Issue 或 PR。 / For questions, open an issue or PR.
