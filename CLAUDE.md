# CLAUDE.md — danmu-desktop

> 每個 session 自動載入。**只放路由與不可漏的硬規則**，細節一律在 `docs/agent-ops/`。
> 改這份前先讀 [維護協議](docs/agent-ops/40-maintenance-protocol.md)。備份：`CLAUDE.md.bak`（原始）、`CLAUDE.md.bak2`（2026-07-25 瘦身前）。

## 運作制度

`docs/agent-ops/` 是給 AI session 的操作制度——harness 陷阱、模型調度、判斷 rubric、派工模板、維護協議、hook 建議。**開新 session 或不確定怎麼做時，先讀 [README 的檔案地圖](docs/agent-ops/README.md)** 再點進對應檔。

## Skill 路由

先套判斷閘：使用者只是**問問題、描述問題、想事情**時，先給答案或評估，**不要**動手改、也不要硬套重 skill（判準見 [20-judgment-rubrics.md](docs/agent-ops/20-judgment-rubrics.md)）。明確要求時才叫 skill，`/斜線指令` 直接照叫。

名稱不直觀、需要對照的只有兩個：產品點子／「值不值得做」／腦力激盪 → `office-hours`；架構審查 → `plan-eng-review`。其餘（investigate / ship / qa / review / retro / document-release / design-*）照 skill 自身描述判斷即可。

## 硬規則

完整背景在**全域 auto-memory**：`/Users/guantou/.claude/projects/-Users-guantou-Desktop-danmu-desktop/memory/MEMORY.md`。那不是 repo 檔案，session 開頭會自動注入 context——別在 repo 裡 `Read MEMORY.md`，會找不到。

1. **版本號改兩處**：bump 時 `danmu-desktop/package.json` 與 `server/config.py:APP_VERSION` 必須改成**同一個值**（現值直接讀這兩個檔，別憑印象）。發現兩處不一致時先問使用者以哪個為準，別自己猜。
2. **兩個執行期陷阱**。webpack 的 `__dirname` 在執行期是 `dist/`，主視窗路徑用 `../index.html`。主視窗載入 `renderer.bundle.js`，投影視窗 `child.html` 載入 `child.bundle.js`。改共用排版時依[開發指南](docs/DEVELOPMENT.md)重建並驗證網頁與桌面投影。
3. **`server/routes/admin/` 是套件**（一 domain 一檔），不是單一 `admin.py`。
4. **權限不會擋你，判斷力要擋**：`.claude/settings.local.json` 已允許 `rm -rf ./*`、`git reset`。破壞性/不可逆操作先確認，改既有檔先備份。
5. **宣稱完成前先驗證，且不自驗**：程式碼跑測試／實跑並貼實際輸出；檔案產出用 fresh agent read-back。
6. **前端設計禁令**（參考 @hewarsaber）：改介面先讀 [DESIGN.md](DESIGN.md)，依[四階段流程](docs/agent-ops/60-style-contract.md)在真實瀏覽器或 Electron 逐狀態操作、截圖、修正並複驗。介面禁止紫色漸層、三張並排的套版功能卡、眉標文字、脈衝圖示、發光文字、裝飾性表情符號、濫用 Lucide 圖示、主視覺裡的假儀表板、大段文字牆，以及 Sarah Chen、Marcus Chen 之類的虛構人名。禁令不限制觀眾內容、表情素材或活動特效。

## 常用指令

用 `make help` 查詢 Makefile 目標。其他測試和建置指令見[貢獻指南](CONTRIBUTING.md)。

- 測試：`cd server && PYTHONPATH=.. uv run python -m pytest`（= `make test`）
- `make test` 包含隔離執行的瀏覽器測試。若使用 `--ignore=tests/test_browser_isolated.py`，回報時要註明略過了這組測試。
- 跑 server：`cd server && PYTHONPATH=.. uv run python -m server.app`（= `make run`）
- CSS token 防回歸：`make lint-css` —— CI（`.github/workflows/test.yml`）已接入，新增裸 hex 色碼會讓 CI 失敗
- Electron 建置用 `cd danmu-desktop && npm run build:webpack`，會先同步設計 token。
- 伺服器前端首次在 `server/` 執行 `npm ci`，完整建置用 `npm run build`，只改 Tailwind 用 `npm run build:css`。
