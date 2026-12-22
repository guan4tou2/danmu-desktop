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

修正暱稱封鎖、排程重啟後遺失、觀眾語言被蓋回等問題；後台舊網址不再轉址（舊書籤落到控制台），排程頁移除沒有作用的 7 天行事曆；更新 semver、parse5、plist 以修正新公布的依賴公告。完整清單見 CHANGELOG。

Fixes nickname bans, scheduler jobs lost on restart and the viewer language reverting. Old admin URLs no longer redirect (bookmarks land on the console), and the scheduler's non-functional 7-day calendar is removed. Updates semver, parse5 and plist for newly published advisories. See CHANGELOG for the full list.
