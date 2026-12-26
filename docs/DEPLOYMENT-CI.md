# CI 與自動部署

Tests workflow（`.github/workflows/test.yml`）的流程與正式站部署方式。

## 每個 PR 跑什麼

`plan` 工作先執行 `scripts/ci-plan.sh`，決定要不要跑測試：

- PR 只改文件（根目錄的 `*.md`、`docs/`、`.github/release-notes-*`）時略過測試。被略過的必過檢查會回報通過，所以純文件 PR 不必用 `--admin` 合併。
- 其他 PR 會跑全部測試。pytest 分成 3 份、瀏覽器測試的 6 個模組分成 3 組，同時跑，每份約 3 分鐘。帳號內所有 repo 共用同時 20 個工作的上限，所以不要再拆得更細：其他 repo 忙的時候，工作越多排隊越久。
- 必過檢查的名稱不變：test、browser-test、js-test、e2e、pre-commit、pip-audit。`test` 與 `browser-test` 是彙總工作，分片全部通過才算通過。覆蓋率門檻（`pyproject.toml` 的 `fail_under`）在 `test` 合併各分片的覆蓋率後檢查。
- e2e 工作也跑系統 e2e：在 CI 上啟動真伺服器（`ADMIN_PASSWORD=test`、port 4000），再用 xvfb 跑 `e2e/system-*.spec.js`。
- Changelog workflow 檢查改了產品程式碼的 PR 有沒有在 `CHANGELOG.md` 的 `## [Unreleased]` 加一行。只改測試、CI 或重構時加上 `no-changelog` 標籤；dependabot 的 PR 不檢查。

同一個 PR 推新 commit 時，舊的那次執行會被取消。

## 合併到 main 之後

main 分支保護要求 PR 跟上 main（strict），所以 squash 合併後 main 的內容跟 PR 最後通過檢查的內容相同。`ci-plan.sh` 會核對兩者的 tree 一致、PR 的必過檢查都是 success，確認後就不重跑測試。直接推到 main、tree 不一致或查不到結果時，照常跑全部測試。任何查詢失敗都視為要跑。

漏洞掃描（pip-audit、OSV）在 main 一律重跑，因為新公布的漏洞公告只有在這時才看得到。

## 發行與部署

1. 版號改變時發佈桌面版（GitHub Release），`server/`、`shared/` 等有改動時發佈伺服器映像。只改 `server/tests/` 不算，因為映像不含測試。
2. 伺服器映像發佈後，`deploy` 工作等待 `production` 環境的核准。核准人是 repo owner，在 Actions 頁面的那次執行裡按 Review deployments。
3. 核准後，runner 用部署金鑰 SSH 到 VPS，只傳這次的 commit SHA。
4. VPS 上的 `~/danmu-deploy.sh`（repo 裡的副本是 `scripts/vps/danmu-deploy.sh`）確認這個 SHA 在 main 上，fast-forward 到它，執行 `docker compose build server` 與 `up -d server`。VPS 已經在更新的 commit 上時，只重建、不倒退。
5. `scripts/smoke-prod.sh` 檢查 `/health`、`/`、`/overlay`、`/ws`，以及觀眾頁顯示的版號。它不送 `/fire`：大螢幕可能正在使用，送出的訊息會出現在畫面上。

不核准就不會部署；等 30 天後這次執行會自動失效。要手動部署，照舊在 VPS 上 `git pull` 再 `docker compose build server && docker compose up -d server`。

## 部署金鑰

- GitHub：`production` 環境的 secrets `DEPLOY_SSH_KEY`（私鑰）、`DEPLOY_KNOWN_HOSTS`（VPS 主機金鑰）、`DEPLOY_TARGET`（`使用者@主機`），以及變數 `DEPLOY_URL`。環境只接受受保護的分支（main）。
- VPS：`~/.ssh/authorized_keys` 裡這把金鑰有 `command="/home/guantou/danmu-deploy.sh",no-port-forwarding,no-X11-forwarding,no-agent-forwarding,no-pty`。拿到私鑰的人只能部署 main 上已有的 commit，開不了 shell，也不能轉送 port。

換金鑰（新舊兩把在過程中都有效，部署不會中斷）：

1. 在本機 `ssh-keygen -t ed25519 -N "" -f deploy_key`。
2. 在 VPS 的 `authorized_keys` 新增一行新的公鑰，`command=...` 前綴照抄舊的那行。舊的那行先留著。
3. `gh secret set DEPLOY_SSH_KEY --env production < deploy_key`，然後刪掉本機的 `deploy_key`。
4. 等更新 secret 之後啟動的第一次部署成功（這才證明 GitHub 上的新金鑰能用），再刪掉 `authorized_keys` 裡舊的那行。

停用自動部署：刪掉 VPS `authorized_keys` 裡那一行。之後的 deploy 工作會失敗，其他工作不受影響。刪掉金鑰擋不住已經連上的那一次：先在 Actions 頁面確認沒有正在跑的 deploy 工作；若有，在 VPS 上用 `pgrep -af danmu-deploy.sh` 找出來，等它跑完（最多約 10 分鐘），或 `kill` 該程序後手動執行 `docker compose up -d server`。
