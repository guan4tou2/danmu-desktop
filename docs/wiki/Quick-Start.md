# 快速開始

## 1. 啟動伺服器

```bash
git clone https://github.com/guan4tou2/danmu-desktop.git
cd danmu-desktop
./setup.sh init
docker compose --profile https up -d
```

精靈會印出網址。後台在 `https://<host>/admin`。

## 2. 打開顯示層

二選一：

- **桌面客戶端**：[下載](https://github.com/guan4tou2/danmu-desktop/releases)，輸入主機與連接埠。
- **OBS**：瀏覽器來源填 `https://<host>/overlay`。若已啟用顯示層連線密碼，首次開啟可能出現後台登入頁。先在未對外播放的場景中，使用該來源的「互動」完成後台登入，再重新載入來源網址。

到後台「顯示層」確認有顯示端連線，並確認目前是播放模式。

![顯示層](images/admin-overlay.png)

## 3. 把網址給觀眾

控制台 → **顯示入場 QR**。先用一支連到觀眾網路的手機掃碼，輸入一句容易辨認的測試文字並發送。看到這句話出現在指定的投影畫面後，再邀請全場加入。

![控制台](images/admin-live.png)

觀眾看到的是這樣：

<img src="images/viewer-mobile.png" width="300" alt="觀眾頁">
