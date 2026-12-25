## 下載前請注意 / Before you download

| 平台 / Platform | 套件 / Package | 簽章狀態 / Signing |
| --- | --- | --- |
| Windows x64 | Portable EXE | **未簽章 / Unsigned** |
| macOS arm64 | ZIP | **ad-hoc 簽章，未經 Apple 公證 / Ad-hoc signed, not notarized by Apple** |
| Linux x86_64 | AppImage, DEB | GitHub 建置來源證明 / GitHub build provenance |

系統可能警告或阻擋執行。請依裝置的安全政策決定是否安裝。GitHub 來源證明能核對建置來源，無法取代平台簽章或 Apple 公證。

Your OS may warn or block launch. Follow your device policy. GitHub build provenance verifies the build origin and does not replace publisher signing or Apple notarization.

## 驗證下載 / Verify downloads

比對 GitHub 顯示的 SHA-256 與 `SHA256SUMS`，並用 GitHub CLI 驗證下載檔案。將下方檔名換成要驗證的附件。

Check the SHA-256 digest against GitHub and `SHA256SUMS`. Run this command with the name of any downloaded asset to verify its provenance.

```sh
gh attestation verify SHA256SUMS --repo guan4tou2/danmu-desktop
```

## 變更 / Changes

**升級注意**：大螢幕（桌面版與網頁版 `/overlay`）連上過之後斷線會一直重試、不再放棄，最長每 10 秒一次。觀眾頁不再輪詢 `/overlay_status`；自己寫的工具若靠觀眾頁的請求量做監控，數字會變少。

桌面版首次設定會等連線測試的結果，伺服器需要連線密碼時直接詢問，連線失敗會說出原因。大螢幕在伺服器重啟、換網路或電腦睡醒後會更快接回（伺服器停 25 秒的情況，恢復後最多約 12 秒，原本要 19 秒），連線已斷卻顯示已連線的狀況約 5 秒內發現。觀眾頁每支手機每分鐘的請求從 72 個降到 30 個，分頁在背景時不輪詢。網頁版大螢幕斷線時改在左下角顯示小卡片。另外修正後台小工具卡片編輯後收起、超過 500 場的舊場次查不到等問題。完整清單見 CHANGELOG。

**Upgrade notes:** the big screen (desktop app and the browser `/overlay`) now keeps retrying after a disconnect once it has connected, at most every 10 seconds. The viewer page no longer polls `/overlay_status`, so tools that monitor viewer request volume will see fewer requests.

Desktop first-run setup waits for the real connection test, asks for the connection password when the server needs one, and names the reason when a connection fails. The big screen reconnects faster after a server restart, a network change or sleep (a 25-second outage now recovers within about 12 seconds of the server coming back, down from 19), and a connection that died while still showing as connected is noticed in about 5 seconds. The viewer page makes 30 requests a minute per phone instead of 72 and stops polling in background tabs. The browser big screen shows a small corner notice while disconnected. Also fixed: admin widget cards collapsing after an edit, and archived sessions past the latest 500 returning 404. See CHANGELOG for the full list.
