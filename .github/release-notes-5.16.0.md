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

**升級注意**：彈幕紀錄的匯出改用同一組欄位（觀眾 IP 與指紋只在勾選「含個資」時附上），JSON 一律由舊到新，搜尋結果的 CSV 不再含指紋；`GET /admin/history/export` 已移除，改用場次匯出或 `GET /admin/search?format=csv|json|srt`；備份還原上傳上限調到 64 MB（前面有 nginx 要一併調高 `client_max_body_size`）；`ADMIN_PASSWORD` 還是 `.env.example` 的佔位值時，伺服器在任何模式都拒絕啟動。依賴舊匯出欄位的試算表或腳本要調整，細節見 CHANGELOG。

匯出與備份合成一頁，完整備份也收主題、Logo、投票圖片與字型；觀眾頁首屏跟著現場狀態走，投票卡直接出現在輸入框上方；插件可以宣告設定表單，伺服器啟動時就載入；後台可以復原彈幕樣式、觀眾圖片、顯示層與主題的變更；新增 OBS 快捷鍵腳本、Discord 轉發程式與預填連結；結束場次時封存投票結果與提問；投票倒數到時伺服器停止收票；畫面滿時新安裝預設讓訊息排隊；過濾規則不再把規則原文回給觀眾。後台文字不再中英夾雜，介面也不再用中間點分隔。完整清單見 CHANGELOG。

**Upgrade notes:** message-log exports now share one column set (viewer IP and fingerprint only when "include personal data" is checked), JSON is always oldest-first, and the search-result CSV no longer includes the fingerprint. `GET /admin/history/export` is removed; use the session export or `GET /admin/search?format=csv|json|srt`. The backup restore upload limit is now 64 MB (raise `client_max_body_size` if nginx sits in front). The server refuses to start in any mode while `ADMIN_PASSWORD` is still the `.env.example` placeholder. Adjust spreadsheets or scripts that read the old export columns; see CHANGELOG for details.

Export and backup are one page, and full backups now include themes, logo, poll images and fonts. The viewer's first screen follows the live state, and polls appear above the message box. Plugins can declare a settings form and load at server start. Changes to danmu style, viewer images, the display layer and the theme can be undone in the admin. New: an OBS hotkey script, a Discord relay and prefilled viewer links. Ending a session archives its poll results and Q&A. Poll countdowns stop accepting votes on the server. When the screen is full, new installs queue messages by default. Filter rules no longer echo the rule text to viewers. Admin text no longer mixes languages, and the interface no longer uses middle-dot separators. See CHANGELOG for the full list.
