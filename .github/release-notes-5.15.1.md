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

更新 Flask-CORS 至 6.0.5 及桌面與伺服器建置依賴。發布前檢查更新清單、七份附件的建置來源和上傳後的雜湊。

Updated Flask-CORS to 6.0.5 and refreshed desktop and server build dependencies. Release checks cover updater metadata, build provenance and uploaded digests for all seven assets.
