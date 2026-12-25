# Changelog

所有重要的變更都會記錄在此文件中。

格式基於 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.0.0/)，
版本號遵循 [Semantic Versioning](https://semver.org/lang/zh-TW/)。

## [Unreleased]

## [5.17.0] - 2026-12-25

### 行為變更

- 大螢幕斷線後會一直重試，不再放棄：退避間隔 1、2、4、8、10 秒，之後每 10 秒一次，加上隨機間隔，避免多個畫面同時重連。桌面版投影與網頁版 `/overlay`（OBS 瀏覽器來源）用同一套。原本桌面版是 3 到 30 秒、試 10 次（約 3.7 分鐘）就停，要有人按才會再連；伺服器重啟 25 秒後，要再等 19 秒才接回，現在最多約 12 秒。仍會停止重試的只有兩種情況：伺服器拒絕（連線密碼錯、來源不在允許清單），以及第一次就連不上（位址錯）。
- 每次連線嘗試最多等 10 秒。網路恢復、視窗回到前景、電腦從睡眠醒來時，大螢幕會主動確認連線，5 秒內沒有回應就重連。原本換網路或睡眠後，連線已經斷了卻還顯示已連線，要等 30 到 45 秒（有時更久）才發現。
- 觀眾頁的請求量降低：拿掉另外每 5 秒一次的 `/overlay_status` 輪詢（同樣的資料已在 `/session/public-state` 裡），設定只在版本變了才重抓，分頁在背景時暫停輪詢。每支手機每分鐘從 72 個請求降到 30 個。`/session/public-state` 多了 `settings_version`，`/get_settings` 多了 `X-Settings-Version` 標頭。
- 網頁版大螢幕斷線時，左下角顯示一張小卡片（重試倒數、上次連上的時間），連回來就收掉。原本設計的全黑畫面從沒顯示過（樣式沒載入），也不適合 OBS 直播，所以改成角落提示。卡片上的網址不含連線密碼。

### 新增

- 桌面版首次設定會等連線測試的結果才關閉。伺服器需要連線密碼時，會出現密碼欄；密碼不對會直接說；連上才進主畫面，密碼跟網址一起存好。原本固定 0.9 秒後就關掉，要等按「開啟」失敗才知道連不上或缺密碼。
- 桌面版的連線測試會說出失敗原因：伺服器拒絕連線、找不到網址、逾時、安全連線失敗、伺服器不接受這台電腦、伺服器連線數已滿。
- 桌面版連線密碼錯誤或沒填時，橫幅會說明是密碼的問題，不再叫人檢查位址；連線失敗不再另外跳出蓋住橫幅按鈕的錯誤提示。
- 場次封存清單顯示「最近 N 場，共 M 場」，可以按「顯示全部」。超過最近 500 場的場次詳情、超過 200 場的匯出原本回 404，現在都找得到。
- 備份的檔案清單列出因為單檔超過上限而沒放進去的檔案，後台會寫出檔名。
- OBS 快捷鍵腳本與 Discord 轉發程式遇到訊息被排隊（大螢幕暫停或畫面已滿）時，會回報「已排隊」，不再說已送出。

### 修正

- 後台小工具卡片編輯一次就收起來的問題：清單重新整理後，展開的卡片會保持展開。
- 桌面版的提示文字在淺色主題看不清楚；提示改到右下角。
- 錯誤頁頁尾與分頁標題不再用中間點分隔。

### 安全性

- 本版桌面套件比照 5.16.0：Windows 可攜版未簽章，macOS 版使用 ad-hoc 簽章、未經 Apple 公證。發行說明標明這兩項，並提供 `SHA256SUMS` 與 GitHub 建置來源證明。
- 連線測試暫時信任自簽憑證時，主機名稱不分大小寫，同一個位址同時有多個測試也不會互相撤銷信任。

## [5.16.0] - 2026-12-24

### 行為變更

- 匯出與備份合成系統頁的一個分頁「匯出與備份」：上方一個「要匯出」選單（完整備份、設定、素材、彈幕紀錄、操作紀錄），下面只顯示該種類的選項，一顆「下載」。還原只剩一個選檔框，依檔案內容判斷是完整備份、設定檔或素材包。時間軸匯出精靈、場次頁的「最近 N 小時」表單、系統事件頁的匯出按鈕與彈幕樣式頁的「匯出 JSON」都拿掉（操作紀錄頁的「匯出 JSON」保留，跟這裡的操作紀錄匯出是同一份檔案）；場次詳情的「匯出」改開場次清單上同一個匯出面板（可選格式、個資與重播）。側欄「紀錄與匯出」改名「紀錄」。
- 完整備份現在也包含自訂主題、Logo、投票圖片與上傳的字型。彈幕紀錄（含輪替出的 `.1` 檔）、場次封存與操作紀錄是勾選項，預設不勾（含觀眾 IP 與裝置識別）。單一檔案超過 64 MB 時不放進備份，伺服器記錄會留警告。整份備份壓縮前就超過 64 MB 時，匯出頁會提醒可能無法還原。還原含紀錄的備份後要重新啟動伺服器。
- 完整備份的還原說明不再寫「中途失敗不留半套」：實際上是逐檔覆蓋，中途失敗時已寫入的檔案會保留。
- **升級注意**：彈幕紀錄的匯出（場次、篩選結果、搜尋結果）改用同一組欄位：`timestamp, nickname, text, color, size, speed, opacity, isImage, fontName, status, delivery_reason, message_id`；顏色是 `#RRGGBB`；觀眾 IP 與指紋只在勾選「含個資」時附上（場次匯出面板、匯出與備份頁的彈幕紀錄）。搜尋結果的 CSV 沒有這個選項，所以不再含指紋。JSON 與 CSV 一律由舊到新排序（原本篩選匯出的 JSON 是新到舊）。依賴舊欄位的試算表或腳本要調整。
- **升級注意**：`GET /admin/history/export`（最近 N 小時）移除，改用場次匯出或 `GET /admin/search?format=csv|json|srt`。
- **升級注意**：備份還原的上傳上限從 15 MB 調到 64 MB（解開後最多 160 MB），超過大小、圖片不是圖片、字型不是字型的檔案會略過並列在預覽裡。前面若有 nginx，repo 附的範例設定 `client_max_body_size` 是 15m，要還原較大的備份請一併調高。
- 觀眾頁頂欄拿掉副標「把想說的話送上大螢幕」（D16）：首屏只剩狀態、輸入框與送出鈕，看得懂要做什麼。後台的觀眾頁主題預覽同步拿掉。
- 伺服器啟動時就載入插件，並對啟用的插件呼叫 `on_startup`。以前重啟後插件一個都不跑，要等管理者在插件頁按「重新載入」或上傳插件。內建的四個範例插件（`server/plugins/`）改成預設停用，要用請到插件頁打開；上傳的插件照舊預設啟用。插件頁上切換過的開關照舊保留。
- 觀眾圖片的「允許的網站」裡列了區網的圖床（私有 IPv4 位址，例如 192.168.1.20，或 `.local`、`.home.arpa` 結尾的主機名），這台主機的 http 圖片也會放行。公開網站與「不限網站」時仍只收 https；127.0.0.1 不算區網圖床。伺服器本身用 https 對外時，瀏覽器會擋掉頁面上的 http 圖片（混合內容），所以這只在區網用 http 架站，或用桌面版當大螢幕時有效。
- 會讓現有連線失效或覆寫、刪除資料的確認框，打開時焦點一律在「取消」，誤按 Enter 不會執行：重新產生 Fire token、重設連線密碼、安全性頁的撤銷動作、就地覆寫的字型子集化、刪除投票草稿題目、合併提問。這些對話框的顏色不變。
- 觀眾頁首屏改成跟著現場狀態走。沒有大螢幕連上時（這時送出一定會被拒絕），只顯示一張「大螢幕還沒開」的卡片，輸入框收起來，寫到一半的字會留著。大螢幕連上但暫停時，輸入框保留，暫停卡片說明訊息會排隊。正常時首屏只剩輸入框。
- 觀眾頁的投票不再是另一個分頁。主持人開始投票時，投票卡直接出現在輸入框上方；投完只留自己選的那一項，投票結束就收起來。
- 觀眾頁首屏拿掉預覽框和第一次進來的「想留個名字嗎？」卡片。預覽留在樣式面板裡；暱稱從輸入框下方的「改暱稱」設定。樣式改成輸入框左邊的一顆色點，常用 emoji 收進輸入框裡的表情按鈕。手機的頁尾（GitHub、版本號）移進右上角選單。
- 永久封鎖的觀眾也不能投票、不能替提問按讚。原本只有選了期限的封鎖會擋票；選「永久」建立的是指紋規則，投票不走內容過濾，所以被永久封鎖的人還投得了。停用或刪掉那條規則就恢復。
- 投票題目設了倒數時，時間一到（寬限 1.5 秒）伺服器就不再收這一題的票，觀眾頁的選項變成不能按並寫「這題的投票時間已經結束」，後台倒數顯示「時間到」。原本截止只靠後台分頁的「自動下一題」：主持人切走分頁或關掉後台，題目就一直收票。
- 畫面滿了之後，新安裝的伺服器預設讓訊息排隊（最多 50 則、等 60 秒），不再直接丟掉。預設同時 20 則、一則捲動約 16 秒，畫面每秒只消化得了約 1.2 則；原本超過就回觀眾「畫面已滿」，主持人看不出來。已經存過設定的場地維持原設定。
- 訊息被過濾規則擋下時，觀眾只看到「訊息含有不允許的內容」。原本會把 regex 或關鍵字規則的原文、或觀眾自己的指紋回給觀眾，等於教人怎麼改寫繞過。頻率限制規則仍會告訴觀眾放慢。是哪條規則擋的，照舊記在後台的紀錄裡。
- 訊息與暱稱裡的方向控制字元（例如讓暱稱倒著讀的 RLO）、零寬空格與 BOM 會被移除；組合表情需要的 ZWJ 保留。比對封鎖字前會先把全形轉半形、去掉所有零寬字元，「ｂａｄ」或夾零寬字元的寫法都會被擋。
- `on_danmu` webhook 不再附上觀眾 IP。
- 投票去重改認伺服器發的 `danmu_voter` cookie，不再信任觀眾頁自報的指紋（換一個字串就能重投）。另加「每個 IP 每題最多 300 票」的上限擋清 cookie 重投，可用 `POLL_VOTES_PER_IP` 調整；會場 Wi-Fi 常常幾百人共用一個 IP，別設太低。
- 登入限流只算失敗的嘗試：成功登入不再用掉額度，共用 IP 的主持人不會被別人打錯的密碼鎖住。另外整台伺服器累積的失敗多了會逐次放慢回應（最多 3 秒），換 IP 猜密碼也會變慢；正確密碼不受影響。
- 後台 IP 白名單也涵蓋 `/login`。`/overlay` 刻意不在範圍內，場地的顯示電腦要能載入。
- 恢復原廠設定保留稽核紀錄（`audit.log`），重置這件事本身也記在裡面。原本會一併刪掉。
- `ADMIN_PASSWORD` 還是 `.env.example` 的佔位值時，伺服器在任何模式都拒絕啟動（原本 development 只警告）。`make setup-env` 會改填隨機密碼。

### 新增

- 插件可以宣告設定表單（`settings_schema`：文字、多行文字、數字、開關、選單、顏色，標籤可分四語），管理者在插件頁按「設定」就能改，不用改 `.py` 檔；插件用 `self.settings` 讀值，改了會收到 `on_settings_changed`。存檔前會逐欄檢查，不符合的欄位會標出來、整筆不存；設定存在 `runtime/plugin_settings.json`，跟著備份走；全域復原也涵蓋插件設定。三個範例插件改用表單（自動回覆的觸發詞與內容、里程碑間隔、各心情的顏色）。寫法見 `server/PLUGIN_GUIDE.md`。
- 後台可以復原設定的變更：改了彈幕樣式、觀眾圖片、顯示層或切換主題後，畫面底部會出現「已變更…　復原」，按下或用 ⌘Z／Ctrl+Z 就回到改之前（在輸入框打字時 ⌘Z 仍是復原文字）。同一區兩秒內的連續修改算一步，最多記 20 步，重新整理後清空。已播出的彈幕、投出的票、刪掉的檔案、重新產生的 token 不能復原。
- 擴充頁原本三張「即將支援」的卡片做完了：
  - **OBS 快捷鍵**：下載一支 OBS 的 Python 腳本，在 OBS 裡綁快捷鍵，一按就把預先寫好的訊息（最多五則，可各自指定顏色）送上大螢幕。
  - **Discord 轉發**：下載一支轉發程式，在連得到 Discord 與伺服器的電腦上執行。預設只有具「管理訊息」權限的人對訊息按 ✅ 才會送出；加 `--mode all` 則每則都轉。
  - **預填連結**：填暱稱、選顏色，產生一個觀眾頁連結，打開時自動帶入，適合發給講者或來賓。連結用的是跟入場 QR 同一個網址；伺服器只找得到本機位址時會提示觀眾連不到。
  - 兩支程式都只用 Fire Token 送訊息，跟其他訊息一樣經過過濾與審核；自簽憑證的伺服器要指定憑證檔，不會關掉憑證檢查。Fire Token 從 Slido 卡片移到頁面第一列，三者共用。
- 觀眾頁桌面版的頂欄多了語言切換（中／EN／日／한），跟手機右上角選單裡的同步；後台強制語言時不顯示。
- 結束場次時，這一場跑過的每份投票結果與提問板一起封存。場次詳情頁多了「投票結果」與「提問」兩區，各自可以匯出 CSV。原本投票結果只留在後台分頁的記憶體裡，重新整理就沒了；提問板在結束場次時直接清空。封存的提問不含觀眾身分。
- 提問板收滿 200 則、又沒有已回答的可以讓位時，後台會提醒有幾則新提問沒收進來。原本是默默丟掉。
- 控制台的顯示層卡與顯示層頁會提醒「最近一分鐘有幾則訊息因畫面太滿沒上螢幕」，並連到同時顯示上限的設定。
- 封鎖規則清單標出比對逾時過的規則與次數。觀眾只拿到通用提示，主持人要看得出是哪一條。
- 新增封鎖規則時，輸入的同時就顯示「最近的訊息裡會命中幾則」，正規式寫錯也會立刻提示。
- Webhook 註冊前可以「先試送」一次，直接看到對方有沒有收到、沒收到的原因。
- 選填的 `PUBLIC_URL`：設定後，待機畫面與後台 QR 一律用這個網址。用 Docker 部署、又在同一台機器以 localhost 開頁面時，容器看不到區網位址，需要它。

### 安全性

- 本版桌面套件比照 5.15.2：Windows 可攜版未簽章，macOS 版使用 ad-hoc 簽章、未經 Apple 公證。發行說明標明這兩項，並提供 `SHA256SUMS` 與 GitHub 建置來源證明。
- 開啟 `TRUST_X_FORWARDED_FOR` 時，觀眾 IP 改取代理附加的最右邊一筆，不再取觀眾可以自己填的最左邊一筆。前面是會附加的代理（例如 nginx 的 `$proxy_add_x_forwarded_for`）時，原本可以偽造 IP 繞過限流、封鎖與後台 IP 白名單。會覆寫這個標頭的代理（例如 Caddy）結果不變。
- 記憶體限流器會清掉整桶都過期的紀錄。原本每個訪客 IP 與指紋各留一桶、永遠不回收，清理也在超過 1,000 桶後每次請求都掃一遍。
- GitHub Actions 的官方 actions 改釘 commit SHA。

### 修正

- 觀眾頁的大螢幕狀態在大螢幕已連上時顯示綠點配「大螢幕未開」：翻譯載入完把程式寫好的字蓋回模板上的「未開」。現在連上時寫「大螢幕顯示中」。
- 封鎖規則的七個邊角情況：
  - 對正在生效的限時或「到本場次結束」封鎖字再按快捷封鎖，會改成永久（回 `upgraded`）。原本回「已經封鎖」不動，期限一到那個字就放行；停用中的同名字則一向會改成永久。
  - 「正規式＋替換」的替換字串指到不存在的群組（例如 `\1` 但正規式沒有括號）時，新增或編輯就回 400（只解析替換字串，不跑比對）。原本存得進去，之後每則訊息都會出錯。之前已經存進來的這種規則：沒命中的訊息照常放行，命中的改成封鎖，伺服器記一次警告。
  - 剛存好一條規則、清單還沒重新整理完時，按那條的編輯會先重抓清單，新清單套上畫面後才能編輯。原本兩次清單請求以相反順序回來時，會打開存之前的舊值。
  - 封鎖規則頁開著時，別的分頁或裝置開始或結束場次，期限選單與清單會跟著更新（頁面看得見時每 10 秒問一次）。
  - 場次狀態檔讀不懂時，「到本場次結束」的規則照樣載入。原本當成沒有場次、啟動時略過，下一次寫檔就從檔案消失。這時沒有進行中的場次會結束它們，要在清單上按「清除本場次規則」，或等下一場結束。
  - 5.8 格式的規則檔第一次被讀到時若沒能留下原檔副本，第一次寫檔前會再試一次；還是不行就照寫，但記一筆 error。原本直接覆寫，降版就找不到舊檔。
  - 還原完整備份時，預覽與結果會說備份裡有幾條「到本場次結束」的規則，以及場次結束時它們會一起被清掉。

- 觀眾頁切換語言後，「我送過的」清單的時間（剛剛／N 分鐘前）也跟著換語言。原本要等 30 秒後的下一次更新。
- 後台改了觀眾頁的大小、透明度、速度、位置的開關與範圍，或強制主題、語言，已經開著的觀眾頁在幾秒內跟上，不用重新整理。鎖住的項目在觀眾頁收起，滑桿拉回後台預設，預覽與實際送出的樣子一致。
- 後台的「位置」允許清單套用到觀眾頁（清單外的按鈕不顯示，只剩一種時整組收起），伺服器也不再接受清單外的位置。原本觀眾頁固定顯示三顆按鈕，選了清單外的照樣送出。
- 觀眾頁的預覽照後台的觀眾圖片設定判斷：關閉、不是 https、網站或副檔名不在允許範圍的圖片網址只預覽成文字。原本會先預覽成圖片，送出後才被擋。
- 後台彈幕樣式的字級選項拿掉低於伺服器下限的 14（改成 16），字級的「間距」欄位換成說明：觀眾頁只有小／中／大三段，對到觀眾下限／預設／觀眾上限。
- 觀眾頁切換語言後，效果按鈕、效果參數、狀態標籤、投票卡與送出鍵旁的提示會立刻換成新語言；冷卻結束後的輸入框提示也不再變回開頁時的語言。長時間離線的卡片、效果參數名稱、跳到留言框的連結等原本寫死中文或英文的字改走翻譯，四種語言都有。
- 觀眾頁首次載入時 `<html lang>` 就是實際顯示的語言（原本一律是 `zh-Hant`，要等 JS 改），螢幕閱讀器與 CJK 字型從第一個畫面就正確。
- 觀眾頁剛好 768px 寬時，手機與桌面兩套版面不再同時生效：手機版到 767px，桌面版從 768px 起。
- 場次詳情頁的開始時間不再顯示成 1970 年（封存場次的時間是秒，被當成毫秒），標題改顯示主持人取的場次名稱。
- 控制台的「每分鐘高峰」改名為「單小時高峰」。這格一直是近 24 小時裡訊息最多的那一小時，標籤寫錯了。
- 控制台的訊息流改成伺服器推送：有新訊息才去抓，不再每 1.5 秒輪詢。停在控制台時，後台自己的請求從每分鐘約 62 個降到約 28 個。推送連不上時（例如代理不支援 SSE）照舊輪詢。
- 觀眾面板的「立即封禁指紋 · 7 天」其實是永久封鎖，旁邊的「改為遮罩模式」做的也是同一件事。兩顆併成一顆「封鎖這位觀眾…」，跟訊息抽屜用同一個確認框：選 1 小時／24 小時／7 天／永久，有期限的到期自動解除。「標記安全」也會一併解除有期限的封鎖（踢出照舊用「撤銷踢出」）。介面中文統一寫「封鎖」，不再混用「封禁」。
- 觀眾頁設定的「內容限制」卡改成照實寫：暱稱上限 12 字（原本永遠「—」）、封鎖字命中是「擋下」（原本寫「遮罩」）、相同訊息只在「自動調整同屏數量」開啟時合併（原本寫「同指紋、靜默丟棄」）；拿掉兩列「即將支援」與永遠是 0 的去重計數，統計列補上標籤。
- 觀眾頁的說明面板與「觀眾頁強制覆寫」的說明對上現況：原本寫四個分頁，也說觀眾頁不再有主題與語言切換，實際上觀眾可以在選單切換，後台強制後才隱藏。
- 觀眾頁字級的「中」改用後台設的預設值。原本取上下限的中間（預設 16–64 時是 40），觀眾一按「中」字就變大。
- 紀錄頁的場次列表：進行中的場次顯示實際訊息數、觀眾數與已進行時間（原本寫死 0）；結束的場次在封存時記下訊息數與觀眾數；同一段時間不再同時列出明確場次與從歷史推導的場次；排序改對（秒與毫秒原本直接相減，明確場次永遠排最後）。在這版之前封存的場次沒有數字，顯示「—」。
- 特效參數是 `inf`、`1e999` 或 `NaN` 時改用預設值，不再讓 `/fire` 回 500；投票與改密碼端點收到非物件的 JSON 時回 400。
- 伺服器測試不再受開發者自己的 `server/.env` 影響。python-dotenv 1.2.4 修正了「空值後面接註解」的解析：舊版把註解文字當成值，舊範本產生的 `.env` 因此在升級後變成空的 `SECRET_KEY`，整個測試套件在收集階段就失敗。Docker 部署由 compose 讀 `.env`，不受影響。
- 投影端（桌面端或瀏覽器 overlay 頁）的 WebSocket 斷線時，伺服器會立刻關掉連線。之前關閉訊息交換完，連線還會多掛到對方逾時（約 10 秒），這段時間也一直占著伺服器資源。

### 改善

- 大螢幕的待機與斷線畫面、觀眾頁、桌面版也不再用中間點 `·` 分隔：說明句用逗號，標籤配數值用冒號（「上次連線：…」），補充說明用括號（「開始顯示（SPACE）」）；並排的兩段（頁尾、暱稱與「改暱稱」、樣式面板的補充說明）改用間距分開。桌面版選螢幕的名稱改成「主螢幕 (Built-in, 2560×1600)」。後台登入頁的狀態膠囊不再出現一個前面空一格的逗號。
- 後台的「觀眾」「場次」「搜尋」「無障礙」「關於」只剩一個網址：`#/history/<分頁>` 與 `#/system/<分頁>`。原本的 `#/audience` 這類獨立網址打開時沒有分頁列、側欄也不亮，現在跟其他舊網址一樣回到控制台。⌘K 的「觀眾」「關於」「無障礙」直接開對應的分頁。
- Webhook 卡片上的 ✓／✗ 數字加上說明（滑鼠停留與讀屏）：這是累計送出次數，跟頁首「24 小時內」的統計是兩回事。
- 手機版導覽的名稱改用側欄的用字（例如「控制台」「動畫效果」），不再一邊叫 Live、一邊叫效果庫。
- 後台分頁切到背景時，投票狀態、重播狀態、審核佇列、系統事件與通知面板停止輪詢，回到前景後的下一拍恢復。
- 後台的操作紀錄、系統事件與通知面板把事件代碼（`AUTH_LOGIN_FAILED`、`login_failed`）換成介面語言的說明，例如「登入失敗」。外掛自訂、沒有對照的代碼照原樣顯示。
- 後台文字不再用中間點 `·` 分隔，改用各語言的標點（中文「，」、日文「、」、英文與韓文「, 」）；「前往」「返回」這類裝飾箭頭拿掉，表示對應關係的箭頭（例如「{前} → {後}」）保留。寫死的英文片段（`in-memory`、`last ·`、`ANNOTATIONS`、外掛主控台的空狀態）改走 i18n。
- 同一頁統一叫「訊息流」（原本混用「即時訊息」「即時訊息流」）；日文的「フィンガープリント」統一為「指紋」。27 個已經沒有程式使用的翻譯鍵移除。
- 後台同一畫面只用一種語言：近 200 個中英夾雜的說明、提示與按鈕（場次、預覽、優先序、連線密碼等）改成介面語言的用詞，四語一起改；寫死在程式裡的英文（動畫效果卡的 built-in、事件分類、稽核角色、字型來源、對比度的 vs、Webhook 重試設定等）改走翻譯。品牌名稱、Fire Token／API Token、常見縮寫（IP、JSON、QR）與要照打的路徑、指令照原樣。桌面版的「連線密碼」與後台說明現在是同一個名字。
- 關於頁拿掉寫死的版本史（停在 5.3.1 卻標成目前版本），改成連到 GitHub 的版本紀錄。

- CI 的瀏覽器測試改成獨立工作，跟其他測試平行跑。發行仍然要等它通過。系統測試不再等 WebSocket 逾時與 5 秒一次的 ping，伺服器測試的時間約減少一半。依賴漏洞的排程掃描改成每天一次。

## [5.15.2] - 2026-12-22

### 修正

- 後台建立的暱稱封鎖現在會擋下該暱稱送出的彈幕；之前只檢查裝置與 IP。
- 定時發送的排程存進 `runtime/scheduler_jobs.json`，伺服器重啟後接著跑；停機期間錯過的那一次在啟動 10 秒後補送一次（等投影端連回來；沒有投影端連上就沒人收到），不重播其餘錯過的次數。備份還原會直接換上備份裡的排程；恢復出廠設定先停排程再刪檔，重啟後不會再冒出已清掉的排程。存檔裡時間戳壞掉的那一列直接略過，不會讓伺服器開不起來。強制觀眾頁語言時，不再被觀眾先前選的語言蓋掉。
- 觀眾選的語言重新整理後不再被蓋回瀏覽器語言；切換語言時發出 `i18n:changed`，用 JS 組字的區塊會跟著換。
- 後台其餘 8 處「複製」在 http 區網連線下也能用。排程頁的按鈕不再顯示兩個加號。
- 命令面板選「使用者」會跳到審核頁的「封鎖對象」分頁；之前跳到系統頁，那裡沒有裝置指紋，畫面停在原地。
- 命令面板選「發送上限」會打開審核頁的「發送上限」分頁；之前落在上次看的分頁，捲動不到那一塊。
- 桌面端「開啟後台」改用控制台的正式網址 `#/live`。
- 排程頁的說明不再寫「使用 apscheduler」「支援 Cron、一次性」（實際上是固定間隔輪流送出）；時間軸文字走翻譯，不再重複顯示第二個空狀態。

### 安全性

- 本版桌面套件比照 5.15.1：Windows 可攜版未簽章，macOS 版使用 ad-hoc 簽章、未經 Apple 公證。發行說明標明這兩項，並提供 `SHA256SUMS` 與 GitHub 建置來源證明。
- 更新相依套件以修正三則新公告：`semver` 7.8.6（桌面端自動更新會用到）、`parse5` 8.1.1（測試用 jsdom）、`plist` 5（打包工具）。移除已不再命中的 deepmerge 掃描例外，掃描設定不再有例外。

### 移除

- 移除從未生效的 `Nickname` 開關（不在預設設定裡、後台也沒有控制項，所以一直是開的）與讀取不存在設定的 `OpsContact` 程式。經 API 寫入 `Nickname` 現在會回錯誤，原本是默默忽略。
- 後台舊網址不再轉址：`#/security`、`#/themes`、`#/dashboard` 這類舊書籤落到控制台（網址列改寫成 `#/live`），請改用側欄進入後重新加入書籤。後台自己的連結全部改用正式網址。
- 排程頁的「7 天行事曆」與檢視切換鈕：後端沒有逐日排程，它只是把所有排程畫在今天那一欄。排程頁保留 24 小時時間軸。

### 改善

- 後台程式重整，介面行為不變：`admin.js` 拆成開機流程、外殼 HTML（`admin-shell.js`）、路由表（`admin-routes.js`）與路由套用（`admin-router.js`）；特效頁的版面搬回 `admin-effects-mgmt.js`，總開關切換後就地更新，不再重建整個控制台。伺服器端 `filter_engine` 與 `backup` 改成套件，`webhook` 的連線與目的地檢查拆到 `webhook_net.py`。移除約 250 行沒有作用的程式碼。
- 控制台上的顯示狀態在已有推送時不再每 5 秒輪詢。設定檔與 API 金鑰檔改用每次不同名稱的暫存檔寫入，兩個同時寫入不會互相覆蓋。

## [5.15.1] - 2026-12-15

### 安全性與發布

- 伺服器升級 Flask-CORS 至 6.0.5。更新桌面端與伺服器的 npm 建置依賴，移除兩項 Python 套件檢查例外。
- 桌面套件與伺服器映像須通過同一提交的測試和完整相依套件檢查才會發布。
- 本版 Windows 可攜版未簽章，macOS 版使用 ad-hoc 簽章、未經 Apple 公證。發布前核對更新清單和上傳檔案，提供 `SHA256SUMS` 與七份附件的 GitHub 建置來源證明。

## [5.15.0] - 2026-12-13

### 修正

- 多人控場時，舊確認視窗無法解除新的緊急停止或清掉下一場留言。批次審核與投票操作也會核對目前狀態。
- 撤回提問原文會一併移除公開提問和大字投影。滿載預估會分開顯示可能過期的則數，手機回執與歷史紀錄同步標示未播出的逾期留言。

### 新增

- 顯示層加入彩排回報、主持人公告、緊急停止、待播管理及自動密度調整。結束場次會清除尚未播出的內容、審核佇列、投票與提問板。
- 觀眾可重試送出、查看呈現回報，在公開提問板按讚。主持人可整合網頁和 Slido 提問、合併重複問題並投影。
- 桌面端可辨識螢幕、儲存群組與各台投影設定。顯示視窗失聯時提示缺少的螢幕，並嘗試恢復意外關閉的視窗。

### 改善

- 後台顯示層集中顯示播放狀態、待播量和清場操作。公告送出期間防止重複點擊並保留下一則草稿。提問可搜尋和篩選未回答，正在投影的題目會留在最上方。
- 手機點有待審數字的「審核」可直接開啟佇列。放大通過與拒絕按鈕，倒數更新時保留操作焦點。
- 桌面端新增選用的跨螢幕連續移動。左右並排時滾動彈幕由右往左，上下排列時滾動和上升彈幕由下往上。保留每台各播一份的預設行為，修正 macOS 選單列與 Dock 導致的投影偏移。
- Electron 與網頁投影將同一影格收到的彈幕一起量測，再依序選軌。排隊期間先隱藏內容，減少大量訊息同時進來時的排版和繪圖圖層。進場前撤回或清空也會取消待顯示內容。
- Electron 控制視窗只載入一份翻譯資料，投影視窗負責軌道與特效。修正系統語言載入後已儲存的伺服器位址被提示文字蓋掉的問題。封裝時排除重複的依賴程式碼與圖示原始檔，保留授權文件和離線資源。
- 後台首次進入素材、小工具、彈幕樣式或系統擴充時才建立相關區塊。切換分頁保留已輸入的內容。素材頁合併音效和規則查詢，彈幕樣式頁的主題和樣式表共用字型清單。
- 後台顯示層一次取得播放模式、場次與連線數。手機導覽和控制台共用待審數量，切到背景會暫停更新，回到前景再補抓。修正切換語言後顯示層名稱和手機導覽未同步更新的問題。
- 後台啟動時只建立一次操作介面。控制台場次橫幅與數字共用計時器，離開即停止輪詢。紀錄頁在進入時才讀取場次清單。
- Electron 由軌道管理和連線控制各自管理狀態，移除未共用的狀態庫與事件匯流排。
- Slido 設定頁和背景程序共用設定規則。新安裝的本機預設網址改為 `http://localhost:8080`，保留既有自訂網址。
- 網頁與 Electron 共用彈幕內容渲染。自訂字型載入中撤回單則訊息，載入完成後也不會再出現。
- 同屏排程移除重複記錄。排隊途中調高同屏上限，先前等待的留言仍依序送出。
- 開啟防重疊時，浮動和上升彈幕會從能立即進場的軌道等機率抽選，減少訊息集中在連續忙碌軌道旁的情況。固定和滾動的順序不變。
- OBS 與 Electron 共用彈幕選位、長句換行和呈現確認。滾動彈幕依字寬與速度錯開進場，清空時一併取消等待中的動畫。
- 伺服器收到訊息後喚醒傳送程序，同屏名額改由共用排程管理。桌面端減少閒置時的畫面更新，兩端內建字型改用 WOFF2。
- 更新雙語 README、Slido 說明與 [Wiki 投影指南](docs/wiki/Display.md)。新增[顯示端開發指南](docs/DEVELOPMENT.md)與[本機量測紀錄](docs/perf/2026-12-13-display.md)。

## [5.14.0] - 2026-12-11

### 新增

- 主持人可以在彈幕樣式頁發佈或移除觀眾頁 Logo，在貼圖頁將既有貼圖移到其他貼圖包，也可以從效果頁將動畫播到已連線的 OBS 和 Electron 顯示端。
- 「紀錄與匯出 → 場次」可直接下載最近 1 至 168 小時的 CSV、JSON 或 SRT。需要依場次、自訂日期或內容篩選時，可到「系統 → 備份與還原」的時間軸匯出，下載前會顯示符合條件的筆數與首末時間。

### 修正

- 時間軸匯出預設排除被擋留言、IP 和裝置指紋。選「昨天」會依本地日曆日計算，「本場活動」從實際開場時間起算。SRT 依留言先後排列，以第一則入選留言作為零點。
- 審核佇列會顯示實際核准或拒絕的筆數。讀取失敗時保留上次成功取得的清單並標示時間，恢復連線後才開放審核。
- 觀眾頁會依主持人的設定在散場後繼續使用、顯示結束畫面或重新載入。若馬上開下一場，會收起結束畫面並取消待執行的重載。

## [5.13.1] - 2026-11-19

### 修正

- **入場 QR 與公開網址在本機自架時不再默默顯示 localhost**。主持人用 `localhost` 開後台或 `/overlay` 時，伺服器改用觀眾連得到的位址（同樣的協定與連接埠）：這台機器的區網位址，或 `TRUSTED_HOSTS` 裡列的 IP 位址（名單裡的網域名稱不會拿來組網址——協定與連接埠多半不同，猜出來的 QR 看起來正常卻打不開）。區網位址沒有列在 `TRUSTED_HOSTS` 時不會拿來用（伺服器會以 400 拒絕那個位址），而是在網址旁寫明「請把 ＜位址＞ 加進 TRUSTED_HOSTS」；完全找不到可用位址時（離線，或跑在容器裡）標示「觀眾連不到這個網址」。`/overlay` 的待機畫面在這種情況下不印 QR，也不把 localhost 寫給全場看。用網域或 IP 開的部署不受影響。桌面客戶端的待機畫面這次沒有改：它印的仍是顯示端連線時填的位址，連本機時請直接填區網位址。
- **控制台訊息流的時間是訊息送出的時間**。先前顯示的是頁面抓到資料的時間，重新整理後整批訊息都是同一秒。
- **控制台的「訊息」是這一場的則數**（場次開始後收下、沒被擋下的），先前是整份保留紀錄的筆數。場次自己計數，不受歷史紀錄只留一天的限制；升級時已經在進行的場次，從歷史紀錄裡還留著的則數開始算。**「已進行」會走**，先前只在開頁後算一次。沒有進行中的場次時兩格顯示「—」。
- **後台自己打的請求少了一大半**。訊息流原本在每一頁、分頁藏到背景時也每 1.5 秒抓一次；現在只在控制台全速抓，別的頁面 15 秒一次，背景分頁不抓，回來時立刻補上。顯示狀態原本在頁面上任何東西變動時都重問一次（頁面上有每秒在走的數字時等於每秒問兩支），現在只在進到那一頁時問。實測控制台約 137 → 81 個／分，其他頁面約 60 → 10 個／分——多開幾個後台分頁不再那麼容易撞到「後台動作」的上限。
- **頂欄的「顯示層」狀態會跟著暫停與恢復變化**。先前它讀的是排版設定，永遠顯示「開」。
- **通知鈴歸得了零**。已讀紀錄原本綁在事件於清單中的位置上，每進來一則新事件，先前標的已讀全部作廢。同一秒內容相同的兩則事件（例如連續兩次登入失敗）算兩則；伺服器重啟後的新事件不會被當成先前已讀的那一則。另外，登入與登出成功不再算通知（登入失敗仍然會通知）——後台只有一組密碼，分不出是不是主持人自己。
- **投票的快速範本會帶出選項文字**。先前按「是／否」「1–5 星」建出來的選項是空的。
- **觀眾送出成功後不再顯示「送太快了」**。那一行原本在每次例行冷卻都會出現，緊接在「已送上螢幕」之後；現在只在真的被限流時才顯示。
- **外部 Webhook 進來的訊息命中「送審」規則時會進審核佇列**，先前直接送上畫面。這種情況的回應從 200 `{"status":"OK"}` 變成 202 `{"status":"queued_for_review"}`（與觀眾送出時相同），只認 `OK` 的呼叫端要留意；命中「替換」規則時也不再回 500。
- **觀眾分頁的「改為遮罩模式」按了有作用**：先前送出的動作值伺服器不收，每次都被拒絕。現在會建立一條擋下該裝置的規則（與「標為安全」移除的是同一種規則）。

## [5.13.0] - 2026-11-19

### 發送上限合一

- 後台「審核 › 發送上限」改成一張表單：選「對象」（每位觀眾／每個裝置／全場合計）、填最多幾則、選每多久，按儲存。原本四列各自的輸入框（觀眾彈幕、一般請求、後台動作、登入嘗試）與只能用環境變數設定的每個裝置上限、全場合計上限、整合通道上限，現在都用同一張表單；後四種收在「其他請求上限」摺疊區。
- **在後台儲存的上限會存檔，伺服器重啟後保留**（`server/runtime/rate_limits.json`）。先前只存在記憶體，重啟就回到環境變數。
- 同一頁可以調整觀眾送出後的冷卻秒數（0–10 秒），以及同時在畫面上的彈幕數與超過時要丟棄還是排隊。這兩項伺服器本來就在執行，但後台沒有畫面可以看或改。
- 畫面上的每個數字都是伺服器目前生效的值。先前輸入框顯示的是寫死的數字，套用後重新整理又跳回去；系統 › Fire Token 頁的「200/min」、登入頁的「還可嘗試 5 次、鎖定 15 分鐘」也都是寫死的，現在改讀實際設定。
- 用量、被擋比例與「近期被擋紀錄」現在包含觀眾送出的彈幕本身，並標明是哪一個上限擋下的。先前只算到投票與外部 Webhook 進來的訊息。總計的被擋比例以每個請求的最終結果計算。
- 被請求上限擋下時（HTTP 429）回應帶 `Retry-After`：觀眾頁會顯示「幾秒後再試」，登入頁的鎖定倒數用實際剩餘時間，鎖定畫面的標題也不再寫死「5 分鐘」。（IP 黑名單與畫面彈幕數已滿這兩種 429 沒有固定的等待時間，不帶這個標頭。）
- 環境變數把時間窗設成選單上沒有的秒數（例如 45 秒）時，後台會照實顯示，而且只改則數也存得進去。
- 「全部重設為預設」會真的把七個對象還原成伺服器啟動時的值並刪掉存檔；先前只改輸入框裡的數字。
- 「後台動作」上限不能設成低於 60；而且讀取、儲存、重設上限這三個動作不受這個上限管，設太低也調得回來。
- 伺服器寫不進存檔時（唯讀掛載、目錄擁有者不對），儲存後會明講「已套用，但重啟後會還原」，不再顯示一般的「已儲存」。
- 存檔裡某一項被手動改成不合法的值時，只略過那一項，其餘照常生效；整份不是 JSON 時會另存一份副本再重來。
- IP 白名單／黑名單與近期被擋紀錄收進摺疊區，功能不變。

### 移除

- 登入那一列的「鎖定秒數」欄位：它不會送出，伺服器也沒有對應設定。
- 「匯出 .env 片段」按鈕：上限已經會存檔，不必再把數值貼回環境變數。
- 每列下方的 `effective_rate = … · burst = …`：其中的 burst 是畫面自己用上限乘 1.5 算的，伺服器沒有這個機制。
- 「彈幕樣式」頁底部的「速率限制」唯讀卡：它把每個 IP 的上限標成「每人每分鐘」、把時間窗標成「Cooldown 時間」。發送上限只留一個入口。
- 「每位觀眾」「每個裝置」「整合通道」不再顯示調整建議：建議是用全場流量算的，拿來建議單一發送者的上限沒有意義。其他對象的建議照舊，有建議時「近期被擋紀錄」會自動展開。
- 這一頁的說明文字：頁首那段（教你匯出 `.env`）、IP 名單下方那行（「白名單優先於黑名單…」）、每列右上角的環境變數名稱。名單兩欄的標題改成直接寫作用（「白名單 · 略過限流」「黑名單 · 一律擋下」）。白名單仍優先於黑名單。

### 其他

- 後台側欄改為佔滿視窗高度，帳號列固定在底部。
- README 與截圖更新到目前的介面；新增 `docs/ARCHITECTURE.md`（專案結構與訊息流程）與 `docs/wiki/`（使用手冊）。
- `.env.example` 與設定精靈提示裡的 `ADMIN_RATE_LIMIT`、`API_RATE_LIMIT` 改成與實際預設一致（300、120；先前寫 60、30）。

### 升級注意

- 升級當下行為不變：還沒有存檔，沿用環境變數。**之後在後台按過儲存的對象，會以存檔為準、蓋過環境變數**；要回到環境變數的值，按「全部重設為預設」。
- 用環境變數把 `ADMIN_RATE_LIMIT` 設得很低的站台不受下限影響（下限只管後台的儲存），但後台單次載入就會發出一百多個請求，建議維持 300 以上。
- 還原備份後，請求上限要重啟伺服器才會套用（還原結果會標示需要重啟）。

## [5.12.0] - 2026-11-15

- 訊息比對時，正規式有了時間上限：一則訊息的所有正規式與替換規則共用 0.25 秒（牆上時間），用完就中斷正在比的那一條；之後每條還沒比的規則各再有 0.01 秒，所以卡住的規則越多，總時間會比 0.25 秒多一些。先前一條會跑很久的寫法遇到特定訊息時，整個伺服器會停到比對結束為止——新增規則時的檢查擋得掉常見的危險寫法，但擋不住所有情況，5.8 以前存下來的規則也從未被檢查過。
- 比不完的規則不會讓訊息過關：封鎖規則照封鎖、送審規則照送審、替換規則改為封鎖（替換沒辦法完成）。放行規則比不完時只是不算命中，後面的規則照常比對；沒有被其他規則擋下的話，這則訊息仍會照一般訊息送出。被擋下或送審的那次會記進命中紀錄，伺服器日誌會指出是哪一條規則（同一條規則每分鐘最多記一次）。這個上限限制的是每一則訊息花的時間，不是訊息的數量；有這種規則時請依日誌把它改簡單或移除。
- 正規式的寫法與意思不變，仍是同一個比對引擎；比得完的訊息，結果與先前完全相同。
- 時間上限在 Linux 與 macOS 上生效（Docker 部署即是），而且只作用在伺服器處理請求的主執行緒——觀眾送出的彈幕與 Webhook 進來的訊息都在這條路上。在 Windows 上直接執行伺服器、或在其他執行緒裡比對時沒有這個上限，行為與先前相同。

## [5.11.0] - 2026-11-15

- 後台側欄的「觀眾頁」改名為「彈幕樣式」，把原本散在顯示層、主題、觀眾頁三處的樣式設定併成一頁一張表：一列一個屬性，預設值、觀眾可選的範圍與「觀眾可改」開關都在同一列；主題卡片在同一頁最上面。顯示層頁只留大螢幕本身的排版（行數、範圍、安全區等）。舊網址照常可用。
- 主題「細部設定」裡的字型與觀眾預設顏色現在會生效：有設定時，它們取代全域預設成為預設值（觀眾自己的選擇仍然優先），觀眾送出的彈幕、管理員廣播、Webhook 與審核通過後重送都一樣；排程的訊息各自帶著設定好的顏色，所以只會套用主題的字型。先前這兩個設定存得進去、但不會影響畫面。樣式表會標示目前的預設值是否來自主題。
- 主題設定的字型被刪除或停用、或顏色格式不對時，只會略過主題那一層，彈幕照常送出。
- 色票編輯器、可選清單與「開放觀眾自行選色」只在該屬性的「觀眾可改」開著時顯示；關著時觀眾看不到這些選項。字型的可選清單也可以在字型頁管理。
- 「還原預設」改為還原成伺服器的原廠預設值（不透明度 100、字級 32、速度 1.0、白色、NotoSansTC），逐項確認成功，失敗時會提示。
- 「另存新主題」會帶上字型與顏色的設定。
- 移除沒有作用的「表單欄位」面板；每個屬性觀眾能不能改，就是樣式表上的開關。
- 修正場次詳情頁的網址參數會被清掉、開啟後顯示「請選擇場次」的問題。

### 升級注意

- **先前在主題的細部設定填過字型或觀眾預設顏色的站台，升級後這些值會開始生效**，大螢幕與觀眾頁的預設字型、顏色可能因此改變。沒有填過的站台不受影響；內建主題檔本身帶的顏色不算在內。
- 已經開著的觀眾頁要重新整理，才會拿到新的預設值。
- 這一版之前用「另存新主題」存下來的主題沒有帶上字型與顏色設定，需要的話請重新設定一次。

## [5.10.0] - 2026-11-15

- 後台「審核 › 封鎖字」把封鎖字、臨時規則與規則庫併成一個清單、一個輸入框：打字按 Enter 就新增永久封鎖字；每條規則可選命中方式（關鍵字、正規式、頻率、指紋）、動作（封鎖、替換、放行、送審）與期限（永久、到本場次結束、1 小時、24 小時、7 天）。
- 封鎖字現在會存檔：重啟或部署後仍然有效，也會包含在備份裡。先前封鎖字只存在記憶體，伺服器一重啟就清空。
- 「到本場次結束」的規則會在場次結束時自動清除，清單上也可以一次清除。場次結束時即使規則檔寫不進去，這些規則也會立刻停止生效。每條這類規則會記下它屬於哪一場：伺服器啟動時只載入屬於進行中那一場的，上一場殘留的不會被之後的場次撿走。從備份還原時這類規則照備份帶回來；備份若是在場次進行中做的，連同場次狀態一起還原、重啟之後它們仍然有效；還原後請先重啟伺服器，再開始或結束場次；否則這些規則會在場次結束時被清掉，或在重啟後不被載入。
- 規則可以編輯；新增與更新共用同一套檢查。
- 新增或修改正規式時，會在有時間上限的獨立程序裡試跑幾種容易出問題的輸入；跑太久的寫法會被拒絕並提示，檢查本身不會再讓伺服器停住。停用、啟用、改期限與刪除不受這項檢查影響，任何既有規則都關得掉。「規則測試」同樣有時間上限。這項檢查擋得掉常見的危險寫法，但不是保證：仍有寫法能通過檢查、卻在特定訊息上讓比對變得很慢（例如重複的群組裡又有可重複的內容），正規式請盡量寫得簡單。
- 同一時間最多進行兩個正規式檢查；其餘的排隊，等超過 5 秒會提示稍後再試。
- 快捷封鎖（訊息流、訊息詳情、紀錄頁）遇到清單裡已停用的同一個字時，會重新啟用它，並依實際結果回報。已到期的限時封鎖字不再被當成「已經封鎖」。
- 快捷規則被列上的開關停用後，再按快捷按鈕是重新啟用，不是刪除。
- 編輯規則時，正規式前後的空白會原樣保留。
- 從備份還原的封鎖規則立刻生效，不需要重啟；若同時有人在後台改規則，還原的內容不會被蓋掉。備份裡的規則檔只要有一條讀不懂（不是清單、或某條規則的欄位型別不對），整個規則檔就不還原：回報錯誤、保留現有規則，同一份備份裡的其他檔案照常還原。還原的內容寫入後若載入失敗，會自動換回原本的規則檔。
- 規則檔裡有讀不懂的條目時，伺服器照常啟動並略過那幾條，原檔另存為 `filter_rules.json.unreadable-<代碼>.bak`；先前這種情況會讓伺服器起不來。整個檔都讀不懂時（不是 UTF-8、JSON 格式錯誤）從空清單開始、所有封鎖規則都不生效，同樣先留副本並在日誌提示；先前 JSON 格式錯誤時不留副本、下一次改規則就把原檔蓋掉，不是 UTF-8 時則是伺服器起不來。
- 正規式的重複次數過大這類編譯器處理不了的寫法，新增時會回報寫法不合法；規則檔裡已有這種寫法的規則會以停用狀態載入。
- 一條規則的儲存還在送出時，暫時不能再打開它編輯。
- 規則存檔失敗時會明確回報，變更不會生效；先前會顯示成功、重啟後才發現沒有存下來。
- 命中紀錄改為展開時才更新。
- 修正四個快捷規則無法開啟的問題，並修正「全大寫」會誤判小寫句子、「只有表情符號」規則無效的問題。「全大寫」現在要有至少 8 個大寫字母、其中 3 個以上相連，且沒有小寫才算；「只有表情符號」不含純空白，也不含星號、勾號這類文字符號。
- 移除沒有作用的控制項：「命中時」分段按鈕、「略過重複」勾選框，以及沒有對應功能的匯入、匯出字樣。

### 升級注意

- **先前在規則庫用「關鍵字＋封鎖」建立的規則，升級時會轉成封鎖字。** 只用過封鎖字輸入框或其他類型規則的站台不受影響。轉換後的差別：
  - 封鎖字排在其他規則之後才比對。放行規則與排序不再能讓這些字例外；送審與替換規則會先套用，所以訊息可能先進審核佇列，或因為那個字已被替換掉而送出；排在前面的替換規則若沒有換掉那個字，以前會放行、現在會被擋。
  - 觀眾被擋下時看到的是封鎖字的通用提示，紀錄會標出被擋下的字。若同一則訊息先命中其他封鎖規則，顯示的仍是那條規則的訊息。
  - 這些命中不再出現在命中紀錄與 24 小時封鎖次數裡；頻率規則會把被封鎖字擋下的訊息也算進則數。
  - `/check_blacklist` 會回報這些字被擋；外部 Webhook 進來的訊息被擋時，錯誤訊息的字樣不同。
- **降版前要先還原規則檔。** 5.8 以前的版本不認得封鎖字這種規則，直接降版會讓所有封鎖字與轉換過的規則失效而且沒有任何提示。轉換前的規則檔保留在 `server/runtime/filter_rules.json.pre-unified.bak`（不會被備份帶走），降版前請把它複製回 `filter_rules.json`；升級之後才新增的封鎖字不在裡面。
- 手動編輯過規則檔的站台請留意：文字欄位不是字串的條目（例如 `"pattern": null`、`"id": 5`）以前讀得進來，現在會被略過並留副本。經後台建立的規則不會有這種內容。
- 轉換後若出現兩個相同的封鎖字，比對結果不受影響；要編輯其中一個之前需先刪掉另一個。
- 快捷規則現在開啟的是「到本場次結束」的規則；沒有進行中的場次時則是永久規則。沒有進行中的場次時，不能建立「到本場次結束」的規則，後台也不顯示這個選項。
- 後台 API：新增與更新規則時不再接受自行指定到期時間，限時規則請用秒數；`/admin/filters/list` 多回傳目前是否有進行中的場次。
- 恢復原廠設定會一併清除封鎖字。

## [5.9.1] - 2026-11-15

- 後台的外掛上傳改回預設開啟。5.9.0 在正式環境（`ENV=production`，Docker 部署的預設值）把它預設關閉，沒有主機存取權的人因此無法安裝外掛。開關 `ALLOW_PLUGIN_UPLOAD` 保留：後台登入由多人共用或交給他人時，設成 `false` 可以鎖定；鎖定後備份還原也不會寫入外掛檔。

### 升級注意

- 從 5.9.0 升級：若先前為了恢復上傳而在 `.env` 設了 `ALLOW_PLUGIN_UPLOAD=true`，可以留著或刪掉，結果相同。想維持 5.9.0 的鎖定行為請設 `ALLOW_PLUGIN_UPLOAD=false`。

## [5.9.0] - 2026-11-15

- 新增部署期開關 `ALLOW_PLUGIN_UPLOAD`：正式環境（`ENV=production`）預設不能從後台上傳外掛，備份還原也不會寫入外掛檔；已安裝的外掛照常載入、啟用、停用與重新載入。（5.9.1 起預設開啟。）
- 後台下載的完整備份預設不含 Fire token、顯示端連線 token 與 Webhook 的網址和密鑰；備份頁新增「包含連線密碼與 token」選項供整站搬家使用。還原不含憑證的備份時，會保留目標站台現有的憑證與 Webhook，預覽會列出哪些 Webhook 被更新、保留或略過。
- 還原備份後，Fire token、顯示端連線驗證與 Webhook 立即生效，不需要重啟；其餘設定與外掛檔要重啟伺服器才生效，還原結果會提示。
- 備份還原只寫入匯出時會產生的檔案，其餘列為略過並顯示原因；管理員密碼不會被還原覆寫。
- 投票圖片的公開網址只提供 JPG、PNG、WebP。
- `scripts/backup.sh` 預設不打包 `.env`，產出的檔案權限為 0600；需要時以 `--include-env` 明確指定。備份先寫到暫存檔、成功後才取代輸出檔，失敗不會留下半成品；輸出路徑是目錄時會直接報錯；輸出檔放在被備份的目錄裡時不會把自己打包進去。
- 外送 Webhook 改為依主機實際解析到的位址判斷能否送出，連線只連到檢查過的位址，且不再跟隨轉址。指向內網與本機的 Webhook 照常可用。
- 外送 Webhook 收到回應的狀態碼就判定成敗，不再因為對方回應內容傳得慢而重送；HTTPS 憑證驗證失敗會照設定的次數重試，紀錄的重試次數改為實際值。
- CSV 匯出會把以 `=`、`+`、`-`、`@`、Tab 或換行開頭的文字標成純文字，試算表不會把它當成公式。

### 升級注意

- **正式環境升級後，後台的外掛上傳會停用。** 要恢復請在 `.env` 設 `ALLOW_PLUGIN_UPLOAD=true` 後重啟；或把 `.py` 直接放進主機的 `server/user_plugins/`，再到外掛頁按重新載入。（5.9.1 起改回預設開啟，不需要這樣設定。）
- **完整備份預設不含連線憑證。** 拿這種備份到新機器還原時，新機器沒有的 Webhook 不會建立；備份裡若開著顯示端連線驗證而新機器沒有 token，會產生新的 token，顯示端要重新填。整站搬家請勾選「包含連線密碼與 token」。
- 還原時，備份裡的 token 是空的就保留目標站台的值，Fire token 的啟用狀態也沿用目標站台的。5.6.0 之前產生、已失效的舊 Fire token 不會因為還原而重新有效；備份裡帶的若是這種舊 token，會被略過、保留目標站台現有的 token。
- 含憑證的備份以備份為準：有網址而沒有密鑰的 Webhook 照樣還原成不簽章的 Webhook；沒有網址的 Webhook 會沿用目標站台同一個 Webhook 的網址與密鑰，找不到就略過。備份裡的 Webhook 清單若是空的，目標站台現有的 Webhook 會保留。
- 備份裡無法被服務接受的憑證設定或單一 Webhook 會被略過並列出原因，其餘照常還原，目標站台的檔案不受影響。
- 還原會把顯示端連線驗證從開啟改成關閉時，預覽與結果會列出這件事。
- **還原了連線憑證以外的設定之後請重啟伺服器。** 執行中的伺服器仍握有啟動時讀進來的內容，重啟之前在後台改同一項設定，會把還原前的內容寫回去。還原結果會標示需要重新啟動，稽核紀錄也會記下。
- 還原要覆寫一個讀不出來、或服務已不接受的憑證檔之前，會先在 `server/runtime/` 留一份 `<檔名>.corrupt-<時間>`；這份副本留不下來時，該檔不會被覆寫，還原會回報錯誤。
- Webhook 清單在備份裡固定以 `runtime/webhooks.json` 這個名稱儲存，還原時寫到目標站台 `WEBHOOKS_PATH` 設定的位置；來源與目標的設定不同也能正確還原。
- 舊備份裡不屬於匯出內容的檔案（例如 `user_plugins/README.md`、`__pycache__`、子目錄裡的特效檔）還原時會列為略過；這些檔案伺服器本來就不會載入。
- 外送 Webhook 的目的地若回覆轉址，現在記為失敗；請把 Webhook 的網址改成最終位址。Webhook 送出不再使用 `HTTP_PROXY`／`HTTPS_PROXY` 環境變數。指向雲端主機 metadata 位址的 Webhook 一律不送出，也不重試；這包含 IPv6 的 metadata 位址，以及內嵌這類位址的內網 IPv6 寫法。
- `webhooks.json` 與還原後的憑證檔權限改為 0600。

## [5.8.0] - 2026-11-14

- 後台「觀眾頁」新增「觀眾圖片」設定：可決定是否允許觀眾送外部圖片，並可限定網站與圖片格式（PNG／JPG／GIF／WebP）。預設關閉；網站留空表示不限。貼圖與表情不受這個設定影響。
- 顯示端只把伺服器標示為圖片的訊息顯示成圖片；網頁顯示端的圖片加上 200×120 的尺寸上限，與桌面版一致。
- 送出彈幕的請求加上上限：一則訊息最多 16 個特效，同名特效只套用一次；公開端點的請求內容上限 32 KB（可用環境變數 `PUBLIC_BODY_MAX_BYTES` 調整）。
- 已達發送上限或被封鎖的來源，伺服器不再先處理請求內容才拒絕。
- 回放、審核通過與 Webhook 重送訊息時，會依目前的圖片設定重新判斷，不沿用紀錄裡的圖片標示。
- 顯示端連線（WebSocket）加上單則訊息的大小上限。
- 一則訊息附帶的表情圖最多 20 個、合計 2 MB，超過的部分維持文字。
- 全新安裝的顯示端連線驗證現在確實預設開啟。先前文件這樣寫，但用 Docker Compose 部署時實際是關閉。
- 修正後台在前景分頁每個畫格都重新同步一次頁面版面、持續佔用 CPU 的問題。

### 升級注意

- **外部圖片彈幕升級後預設關閉**：觀眾送圖片網址會被拒絕並看到提示。要沿用原本的行為，到後台「觀眾頁」的「觀眾圖片」開啟。開啟後只接受 https 網址；Webhook 送進來的圖片網址也受這個設定管。
- **既有站台的顯示端連線驗證設定不會被改動**，只有全新安裝預設開啟；`setup.sh` 的預設答案也改為開啟，`.env.example` 的 `WS_REQUIRE_TOKEN` 改為留空。照 `.env.example` 建立新環境的人，第一次啟動就會開啟驗證，顯示端要先貼上後台「安全」頁的 token 才連得上；不需要驗證的環境請明確設 `WS_REQUIRE_TOKEN=false`。
- 連線驗證的狀態檔若損毀，會依環境變數決定（沒設就是關閉）並留下警告，不會強制開啟，避免活動中的顯示端全部斷線；損毀的原檔會保留並另存一份副本。
- 被限流或封鎖的來源一律回 429；以前請求內容無效時可能先回 400。超過 16 個特效的訊息回 400。接收 Webhook 的端點與登入也套用 32 KB 上限。
- 桌面版顯示端建議一併更新到 5.8.0。舊版仍可連線；新版顯示端連到舊版伺服器時，沒有圖片標示的外部圖片網址會顯示成文字。

## [5.7.0] - 2026-11-14

- 後台側欄由 14 列收成 11 列：安全、備份、擴充不再各佔一列，改從「系統」頁的分頁進入。各頁的設定與功能沒有增減。
- 系統頁的分頁為總覽、安全、備份、擴充，加上原有的 Fire Token、無障礙與關於；總覽移除了指向這三頁的重複連結列。
- 擴充分頁先顯示整合目錄（Slido、Fire token）；外掛、API 金鑰、Webhook 與排程各自收在預設收合的區塊，內容不變，展開後才開始更新資料。
- 舊的後台網址照常可用（`#/security`、`#/backup`、`#/integrations/...`、`#/webhooks`、`#/firetoken`、`#/automation` 等）：會開到對應的系統分頁，並展開、捲動到對應區塊；重新整理與切換語言後仍停在同一個區塊。
- 手機版導覽、指令面板與頁首路徑跟著新結構調整；指令面板現在找得到外掛與 API 金鑰，英文介面的項目不再帶中文前綴。
- 修正瀏覽器分頁在背景載入後台時，頁面內容可能維持空白的問題。

## [5.6.0] - 2026-11-14

- Slido 上的提問可以變成彈幕：內建的 Chrome 擴充功能（v0.3.0）讀取主持人開著的 Slido 活動頁，只送出開頁之後的新提問；後台「擴充」頁的 Slido 卡片提供下載，並顯示接收狀態（已送出、待審、已擋下、略過）。
- 匿名的 Slido 提問顯示為「Slido」且不帶可辨識提問者的識別碼，後台只能撤下該則或封鎖關鍵字；具名提問顯示提問者名稱，並可依提問者封鎖。
- 後台訊息流會標出來自整合的訊息來源；只有帶有效 token 的請求才會被標記，來源無法由一般請求偽造。
- 後台產生的 Fire token 現在會讓帶 token 的請求略過 captcha 與公開限流；內容過濾、審核、封鎖與同屏上限照常套用。
- 顯示層頁把「暫停顯示／繼續顯示」與「清空畫面」移到頁面最上方，彈幕外觀設定收進預設收合的區塊，設定項目本身沒有變動。
- 控制台、顯示層頁、快速鍵與指令面板的顯示控制統一成同一組名稱與行為；清空畫面一律先確認。
- 顯示狀態分開呈現「顯示中或已暫停」與「已連接幾個顯示端」，各頁即時同步，連不上伺服器時沿用已知狀態。
- 「顯示入場 QR」改為在原地顯示 QR，不再跳到其他頁面。
- 危險操作的確認框預設焦點在「取消」；還原預設、套用設定快照與套用素材包改列為危險操作。
- 修正色票輸入框的格式錯誤標記在面板重繪後消失的問題。
- 修正以 http 區網位址開啟後台時「複製」沒有反應的問題。
- 修正帶有非 ASCII 字元的 token 會讓送出彈幕的請求回傳伺服器錯誤的問題。
- 修正顯示層與控制台在非中文語系下殘留的中文，以及切換語言後未即時更新的文字。

### 升級注意

- **升級前在後台產生的 Fire token 會失效**，請到後台重新產生。以環境變數 `FIRE_ADMIN_TOKEN` 設定的 token 不受影響。
- **帶了無效 token 的請求現在回 401**，不再退回公開通道。使用舊版 Slido 擴充功能（v0.2）的站台，升級後需更新到 v0.3.0 並貼上新的 token，否則 Slido 提問不會送出。
- Slido 整合讀取的是 Slido 網頁本身的資料，不是官方 API；Slido 改版可能使其失效，失效時卡片會顯示「讀不懂 Slido 的提問格式」。已用真實活動驗證匿名與具名提問；需審核的提問尚未驗證。

## [5.5.0] - 2026-11-14

- 後台「顯示」頁可自訂觀眾端色票（後台最多可設 64 色，自動儲存、觀眾頁同步更新），並可選擇是否允許觀眾自選顏色或輸入色碼；關閉時 Server 會把不在色票內的顏色改用預設色。
- 訊息流可對單則訊息按「撤下」，並可開啟訊息詳情；撤下與清除不受同屏數量上限影響，指令未實際送出時會回報失敗。
- 訊息流改為逐則增量更新，重新整理不再重建整份清單，也保留捲動位置；待審數量連到審核佇列並顯示實際筆數。
- 觀眾送出的訊息進入待審時，輸入框會清空並顯示「訊息已送出，等待主辦方審核」，不再讓觀眾誤以為沒送出而重送。
- 後台提示訊息改版：相同訊息會合併計次、同時最多顯示 4 則、滑過時暫停倒數，淺色與深色主題皆可閱讀。
- 後台導覽補回「系統」項目，並修正手機版導覽的目前頁面標示與部分小工具無法開啟的問題。
- 外掛上傳只接受 .py 檔：先前 .js 檔看似上傳成功，實際從未執行，現在選檔與伺服器端都會拒絕。
- 訊息流移除永遠為零的「敏感」「待審」篩選分頁。
- 移除設定精靈中無作用的開關與投票頁未接上功能的選項，並修正訊息流頁面說明與主題預覽僅存於本機的說明文字。
- 桌面版連線欄位會檢查伺服器位址，格式有誤時顯示錯誤提示並停留在欄位；設定與引導視窗支援鍵盤焦點循環。
- 觀眾端設定面板與桌面版首次啟動視窗開啟時會鎖住背景並接管鍵盤焦點，關閉後回到原本的位置；後台手機導覽補上目前頁面與展開狀態的語意標示。
- 修正觀眾端與後台字型清單：無法實際載入的內建字型不再出現在觀眾端，上傳同名字型不再重複顯示，觀眾送出的字型名稱需通過驗證，不合格時改用預設字型。
- 修正小工具（標籤、跑馬燈、計分板，含目前分數）在 Server 重啟後遺失的問題，現在會保存並於啟動時還原；小工具頁並註明目前僅 OBS 瀏覽器來源可顯示。
- 修正後台「還原預設值」會誤關觀眾端字型選擇的問題。
- 修正後台登入頁對比度不足的問題。
- 修正設定精靈完成後「進入控制台」按鈕無反應，以及後台封鎖指紋的限時封鎖無法送出的問題。
- 伺服器原本靜默吞掉的例外（稽核紀錄寫入、外掛關閉 hook、WebSocket 廣播與收尾等 14 處）現在會留下紀錄，方便事後追查。
- 修正相依套件弱點掃描長期沒有實際執行的問題，並把掃出的 glob 與 minimatch 升到修補版。
- 更新 danmu-desktop 的 npm 相依套件（含 Electron 45）、GitHub Actions、black、setuptools 與其他有安全修補的相依套件。

## [5.4.2] - 2026-10-16

- 顯示端在可見動畫畫面後回報呈現，歷史、搜尋、場次與匯出區分已轉送、已確認及未確認原因。
- 回報綁定原收訊連線，支援多顯示端與舊版客戶端；未確認訊息不自動重播，回報不影響連線心跳。
- 待送資料啟動時及每 60 秒背景清理，維持首次排隊起 24 小時失效；歷史與封存沿用原保存政策。
- 連線驗證關閉警示、四步安全啟用說明、未儲存／載入失敗狀態與四語手機版面改善。
- 修正連續儲存的舊回應競態、搜尋原因截斷及匯出欄位相容性。
- 容器直接執行服務，讓停止訊號能完成背景清理的收尾。
- 後台可選擇在這台裝置保持登入 30 天；登出、到期或更改密碼後失效，不儲存密碼。
- 管理密碼變更保存在持久資料區，更新容器後仍使用新密碼，已撤銷的舊登入不會恢復。

## [5.4.1] - 2026-10-15

- 桌面與觀眾頁區分「已連線但顯示暫停」、「尚未開啟」與實際接收狀態。
- 開啟場次與恢復顯示共用排隊釋放流程，歷史區分已接收、排隊與已送往顯示端。
- 排隊訊息 24 小時過期；重啟或重新暫停不延長期限，歷史標示已過期。
- 修正確認視窗 Enter 取消／輸入、權杖頁載入、淺色黑底按鈕及手機備份欄位。
- 大螢幕投票配色加入主題 token，移除已無入口的 stream-mode 樣式。
- 更新有安全警示的相依套件，新增後台 JavaScript 單元測試並鎖定建置依賴。
- Mac ZIP 明確使用完整臨時簽章並驗簽；新版提供手動下載／替換說明。

## [5.4.0] - 2026-07-07

**全面 UIUX 打磨：桌面端、觀眾端、管理後台與設計系統。**
依 2026-07-07 UIUX 稽核執行的三批改善（40 項計畫任務），聚焦互動回饋、
行動裝置體驗、主題一致性與可及性。

### 新增 / Added

- 桌面端會記住視窗位置與大小，重開自動還原（含多螢幕失效防護）。
- 觀眾端斷線時顯示「連線中斷」橫幅，恢復後提示「已重新連線」。
- 投票後選項立即顯示「✓ 已投出」確認，不需等待感謝畫面。
- Overlay 配對 QR code 可點擊全螢幕放大，方便遠距掃描（ESC 或點擊關閉）。
- 管理後台 topbar 新增麵包屑（分區 › 頁面 › 分頁），深層頁面不再迷路。
- Themes / Sounds 清單載入骨架畫面；Filters 空狀態改為具名引導。
- CSS 設計 token 防回歸 lint（`scripts/check-css-tokens.mjs`，接入 CI 與
  `make lint-css`）：新增裸 hex 色碼會使 CI 失敗。

### 變更 / Changed

- 管理後台主題改為深色預設，亮色為明確選項（`--admin-*` token 併入
  light/dark 雙軌）；登入頁與後台走同一主題機制，不再亮暗跳動。
- 觀眾端文案改為觀眾視角：「Desktop 未連線」→「主持端尚未開啟 · 訊息暫時
  無法送出」（中英日韓四語同步）；未連線與訊息滿載提示移至輸入框上方的
  獨立狀態列，不再遮擋輸入框。
- 手機上輸入框跟隨軟鍵盤定位（visualViewport），送出後自動收起鍵盤；
  平板斷點由 599px 放寬到 768px。
- 本次新增的介面文案全面接入 i18n（四語）：重連提示、投票確認、色票名稱、
  桌面端連線區的空狀態／測試中／已設定等字樣。
- 動效時長、圓角與顏色全面 token 化；桌面端（Electron）正式接上
  `shared/tokens.css`，desktop 與 web 視覺語言統一。
- 管理後台 topbar 收斂為單列；「DESKTOP · ON」改為狀態章視覺並補
  hover/focus 回饋。
- Release docs now match the portable-only desktop packaging policy: Windows is
  documented as a portable x64 `.exe`, macOS as an arm64 `.zip`, and Linux as
  AppImage / `.deb`.
- Windows updater metadata remains unpublished while the Windows release channel
  stays portable-only; macOS update metadata continues to target the ZIP package.

### 修正 / Fixed

- 亮色主題下多處管理後台元件殘留深色底（場次卡、輸入框等）的洩漏。
- Onboarding 導覽卡標題對比不足；HUD modal 補上 focus trap 與關閉後
  焦點歸還；鍵盤焦點環（focus-visible）補齊。
- 連線測試進行中按鈕未禁用、失敗色語義混用 amber 的問題；連線失敗訊息
  人話化。
- 離線時開始打字會讓「無法送出」說明消失的問題。
- Overlay 彈幕計數器對比不足；QR 放大後尺寸規則遺失的問題。
- `prefers-reduced-motion` 覆蓋補全（child/about/overlay/hud 樣式）。
- 手機視窗下 KPI 中文標籤一字一行直排的破版。

### 移除 / Removed

- 407 行無任何引用的舊版 admin hero 孤兒 CSS（pre-#82 遺留）。
- 最後殘留的 violet 色票與模板內嵌色（全部改 token）。

## [5.3.1] - 2026-05-20

**Portable-only desktop release packaging.**
Patch release that keeps the `v5.3.0` desktop/runtime behavior intact while
removing installer-style desktop artifacts from the release pipeline.

### 變更 / Changed

- Windows release target now builds only the portable x64 executable; NSIS
  installer output is disabled.
- macOS release target now builds only the arm64 ZIP package; DMG output is
  disabled.
- GitHub release upload patterns now exclude macOS DMG artifacts and pin the
  Windows upload to the portable x64 executable.
- Release notes now state the portable-only packaging policy and the current
  ad-hoc signing / non-notarized macOS limitation.

## [5.3.0] - 2026-05-20

**Desktop finalization + unified WebSocket runtime + admin cleanup.**
Minor bump because the desktop display client behavior was finalized, the
WebSocket runtime moved onto the Flask `/ws` route, and release regression
now covers the Docker smoke path that exercises that route. Operators should
use this release instead of the older `v5.2.0` desktop artifacts.

### 變更 / Changed

- Desktop shell aligned to the v3 design target: `Danmu Desktop` product
  naming, current tray/about behavior, and removal of retired setup-wizard
  and bridge/debug paths.
- WebSocket delivery consolidated on the Flask `/ws` route for the Docker
  smoke test and desktop/server flow; the retired dedicated `4001` assumption
  was removed from CI.
- Admin command palette debug logging fallback removed; sidebar IA and
  regression guards now lock the cleaned-up behavior.
- Release dependency floor raised to `idna>=3.15`; pip-audit keeps the
  currently-unfixed `flask-cors` advisory ignored with a scoped workflow
  note until an upstream fixed release exists.

### 驗證 / Verified

- Server pytest: `1262 passed, 4 skipped`
- Desktop Jest: `454 passed`
- Desktop Electron E2E: `25 passed`
- Docker Build / Tests / CodeQL / OSV checks green on `main`
- macOS DMG + ZIP produced and checksum/integrity verified locally

## [5.2.0] - 2026-05-19

**Danmu Redesign v5 finish — full design coverage + new BE modules + IA hygiene.**
Minor bump because all backend additions are additive (no breaking schema
changes), IA reshuffles preserve URL backward-compat via alias maps, and
the test suite stays green throughout (1216 → 1255 + 38 new). Operators
upgrading from 5.1.0 see new admin pages and 2 new backend modules
(audience + backup); no migration required.

### 新增 / Added — Audience + Backup BE modules (2026-05-19)

- **Audience aggregation service** ([services/audience.py](server/services/audience.py) + [routes/admin/audience.py](server/routes/admin/audience.py)) — fingerprint-level overlay layered on top of `fingerprint_tracker`. New `AudienceEntry` merges live counters (msgs / rate / blocked / first-last seen) with persisted overlay state (is_flagged / flag_note / is_kicked / kick_reason / kicked_at) and a derived 0-100 risk score with transparent factor list. Risk rubric: rate > 60 → +30 'high_rate', blocked > 5 → +25 'blocked_msgs', state blocked → +20, state flagged → +15, is_kicked → +10, admin_flagged → +10, heavy_recent → +5. Endpoints: `GET /admin/audience/list`, `GET /admin/audience/stats`, `GET /admin/audience/<fp>`, `POST /admin/audience/flag`, `POST /admin/audience/kick`, `POST /admin/audience/unkick`. Kick path issues a permanent fp ban via `moderation_bans.add_ban`, so future `/fire` is blocked at the rate-limit layer. Persists overlay state to `runtime/audience.json` (atomic tmp + replace).
- **Backup pack / unpack service** ([services/backup.py](server/services/backup.py) + [routes/admin/backup.py](server/routes/admin/backup.py)) — single-shot full-state `.tar.gz` snapshot covering `runtime/*.json` + `effects/*.dme` + `plugins/*` + `user_plugins/*` with per-file sha256 + manifest. Endpoints: `GET /admin/backup/export` (streams tarball with `Content-Disposition: attachment`), `POST /admin/backup/import?dry_run=true` (returns member list without writing), `POST /admin/backup/import` (atomic per-file apply via tmp + replace), `GET /admin/backup/manifest` (cheap pre-export size preview). Safety rules: 16 MB upload cap, 2000 file count cap, whitelist of archive prefixes, rejects `..` traversal / symlinks / absolute paths, resolved-path stays under source dir.
- **Webhook event vocab v2** ([services/webhook.py](server/services/webhook.py) + [routes/admin/webhooks.py](server/routes/admin/webhooks.py)) — `_VALID_EVENTS` expanded from 3 → 10 (`on_danmu_blocked` / `on_poll_vote` / `on_session_start` / `on_session_end` / `on_overlay_clear` / `on_audit_alert` / `on_plugin_change` added). New endpoints: `POST /admin/webhooks/toggle` (one-shot enable/disable, race-safe), `GET /admin/webhooks/events` (bilingual catalogue so the FE doesn't hard-code). Emit sites wired in `session_service.open_session` / `close_session`, `routes/admin/overlay.py /clear`, and `routes/admin/plugins.py upload/uninstall`. Subscribers for the remaining 4 events (danmu_blocked / poll_vote / audit_alert) can pre-register; emit sites land in follow-up batches.
- **Search filters expansion** ([routes/admin/history.py](server/routes/admin/history.py)) — `/admin/search` now accepts `since=` / `until=` (ISO 8601, bypasses 168-hour ceiling), `type=text|image` (filter by isImage flag), `fp=` (exact fingerprint match), `status=shown,pinned,masked,blocked` (defaults missing records to 'shown'). Response carries a `filters` envelope so the FE can render active filter chips without re-deriving from the URL.

### 新增 / Added — v5 design coverage (2026-05-19)

- **Help Drawer v5** ([admin-help-drawer.js](server/static/js/admin-help-drawer.js)) — 360 px side drawer per `batch12-help.jsx`. Route-aware tips for 14 routes + global SHORTCUTS / GLOSSARY / RESOURCES sections. Triggered by F1 / `?` / ⌘/ (new). Only main surface that previously had no design — gap closed.
- **System Overview refit** ([admin-system-overview.js](server/static/js/admin-system-overview.js)) — top status banner (lime when healthy, amber when degraded) + 6-KPI strip (UPTIME / CPU / MEM RSS / WS CLIENTS / MSG RATE / DB SIZE) + 2-col grid with services table left + right-stack of 3 cards (RECENT events / QUICK ACTIONS / CONFIG SUMMARY). Per `batch12-system.jsx` SystemOverviewPage.
- **Security page refit** ([admin-security.js](server/static/js/admin-security.js)) — 2-col SecCard grid + 2 span-2 cards (8 total). Tinted left-border per status (lime / cyan / amber / crimson). SecRow pattern: status-dot + label + value + optional action chip + optional 待 BE hint. DANGER ZONE span-2 holds 3 destructive buttons (revoke API tokens / Fire Token / WS Token). Per `batch12-system.jsx` SecurityPage.
- **System Events polish** ([admin-events-log.js](server/static/js/admin-events-log.js)) — category chip row (9 chips: ws/msg/plugin/webhook/rate/system/filter/overlay/backup), LIVE pulse indicator, JSON export action. Per `batch12-system.jsx` SystemEventsPage.
- **Effects right-rail** ([admin-effects-mgmt.js](server/static/js/admin-effects-mgmt.js) + [admin.js](server/static/js/admin.js)) — LIBRARY STATS card (TOTAL / ACTIVE / CATEGORIES / USER UPLOADS) + STACKING RULES info card, both stacked below the existing YAML inspector. Per `batch12-effects.jsx`.
- **Overlay Widgets v5 chrome** ([admin-widgets.js](server/static/js/admin-widgets.js)) — KPI strip (TOTAL / ACTIVE / KINDS / OBS URL) + right-rail OBS Browser Source URL card with one-click copy + 16:9 mini preview placeholder. Per-card head gains L# layer chip + URL display + lime left-border when active. Per `batch12-overlay-widgets.jsx`.
- **Tray Popover refit** ([danmu-desktop/tray-popover.html](https://github.com/guan4tou2/danmu-desktop/blob/2cabd3047d9644e48e6d8ef55a6c8c9dfdd2fc92/danmu-desktop/tray-popover.html)) — status dot header + overlay state line (OVERLAY ON/OFF/PAUSED + uptime) + 3-col stats strip (MSGS/FP/RATE) + primary CTA (啟動/暫停/繼續) + Quick actions row (清空螢幕 / 開啟管理介面 / 關於 / 結束). Window Picker + Disconnected-state UI deferred (need new Electron BrowserWindow + IPC plumbing).
- **Yellow batch refit** ([admin-about.js](server/static/js/admin-about.js) + [admin-audit.js](server/static/js/admin-audit.js) + [admin-setup-wizard.js](server/static/js/admin-setup-wizard.js)) — about page becomes full-width version card + system info + changelog + license row; audit log moves to compact toolbar (3 actor + 3 severity chips) + timeline rows; setup wizard rebuilds as 5-step `伺服器基本設定 / 顯示規則 / 審核策略 / 外觀主題 / 完成`. Per `batch10-yellow.jsx`.
- **Viewer 4-tab + Limits tab redesign** ([admin-display.js](server/static/js/admin-display.js)) — `#/viewer` now hosts `page · fields · defaults · limits` with proper tab isolation (previously all 4 sections rendered simultaneously). Limits tab redesigned per `batch11-viewer-4tab.jsx`: 2 cards (RATE LIMITS amber + CONTENT LIMITS cyan) with hint copy + span-2 CURRENT SESSION strip (AVG RATE / THROTTLED / BLOCKED / DEDUP). Live values pulled from `/admin/metrics.rate_limit_config` (newly exposed) — no more hardcoded numbers.
- **Plugin upload flow** ([routes/admin/plugins.py](server/routes/admin/plugins.py) + [admin-plugins-upload.js](server/static/js/admin-plugins-upload.js)) — 4-step modal lifecycle (picker → manifest preview → confirm → installing). Manifest parser extracts `# @name` / `# @version` / `# @author` / `# @priority` / `# @permissions` from top-of-file comments. AST-based import extraction + stdlib hint set + `importlib.util.find_spec` for dep classification. Atomic write to `user_plugins/` + `plugin_manager.reload()` for hot-load. Companion `POST /admin/plugins/uninstall` removes user plugins. From Batch 11 design (`batch11-plugin-upload.jsx`).

### 變更 / Changed — IA hygiene + admin chrome (2026-05-19)

- **`◐ 顯示設定` sidebar item retired** ([admin.js](server/static/js/admin.js)) — content (overlay/viewer defaults) was already absorbed by `#/viewer`'s 4-tab layout. Interaction sidebar group goes 6 → 5 items. Legacy `#/display` bookmarks alias-redirect to `#/viewer/defaults` via `_bareLegacyRedirects`.
- **Viewer 4-tab visibility fix** ([admin.js](server/static/js/admin.js) + [admin-display.js](server/static/js/admin-display.js)) — `applyRoute` now dispatches `admin-route-applied` AFTER `applySectionVisibility()` so tab-aware modules (admin-display.js's `syncVisibility`) re-apply per-tab visibility instead of being clobbered by the route-level pass.
- **Floating `+` QuickAction FAB removed** ([admin.html](server/templates/admin.html) + style.css) — wasn't in the v5 design. Deleted `admin-quick-action-fab.js` (162 LoC) + `.admin-qa-fab*` CSS block (~105 LoC).
- **Theme toggle (☀/☾) mount race fix** ([admin-theme-switcher.js](server/static/js/admin-theme-switcher.js)) — when the topbar wasn't ready at first mount, the toggle fell back to `--floating` chrome and the MutationObserver re-mount was blocked by an early-return on `getElementById(BTN_ID)`. Now detects the floating fallback + re-parents into `.admin-dash-topbar-actions` when the anchor appears.
- **`audit` promoted to first-class route** ([admin.js](server/static/js/admin.js)) — `#/audit` stays as `#/audit` instead of redirecting to `#/system/audit`. The system accordion still lists audit as a leaf, so deep-link `#/system/audit` bookmarks still work.
- **Effects drop-zone visual** ([admin.js](server/static/js/admin.js) + [admin-effects-mgmt.js](server/static/js/admin-effects-mgmt.js)) — inline upload button replaced with a dashed-cyan drop-zone card. Drag-drop wired with `.dme` extension validation and `.is-drag` hover state.

### Tests + Documentation (2026-05-19)

- **+ 38 new server tests** — 20 search filter (test_admin_search.py), 13 webhook event vocab v2 (test_webhook_events_v2.py), 21 audience (test_audience.py), 17 backup (test_backup.py), 25 plugin upload (test_admin_plugins_upload.py — from Batch 11). Total **1255 passed / 4 skipped / 106 s**.
- **`docs/designs/design-coverage-2026-05-19.md`** — single-source-of-truth matrix tracking every admin surface × v5 design status. Started at 22/28 (79%) v5 coverage with 6 older-prototype + 1 no-design row; Batch 12 closes both to 0. Includes maintenance guidance.
- **5 design briefs** in `docs/designs/`: batch1 (Webhooks/API Tokens/Backup) · batch2 (Plugins/Extensions/Poll Deepdive) · batch3 (Search/Audience/Fingerprints) · batch4 (Plugin upload flow) · coverage matrix.

### PR review fixes (2026-05-19)

- `/admin/search` empty-history path no longer drops the `filters` envelope.
- 5 webhook emit sites (overlay/clear · session open/close · plugin install/uninstall) now `logger.warning` on failure instead of silent swallow.
- `/admin/webhooks/toggle` race fix — checks `update_hook` return value to surface 404 if hook removed between get + update.
- `admin.js` sidebar version: `appVersion → app_version → window.APP_VERSION → ""` fallback chain.
- CodeQL polynomial-regex alert on `plugins.py` manifest parser hardened: `raw.rstrip()` before match + bounded `.{1,512}` value + `\w` key cap 64 + dropped trailing `\s*$`.
- Scheduler timeline + calendar gain `overflow-x:auto` so narrow viewports get horizontal scroll instead of clipped columns.
- Viewer Limits tab pulls live values from `/admin/metrics.rate_limit_config` (newly exposed) instead of hardcoded `20/50/5/60/100/20/10` defaults.

## [5.1.0] - 2026-05-18

**Polestar pivot + design v4 brief 0518 series + P1 backlog wrap.**
Minor bump because all backend storage formats stay backward-compatible
(`live`/`standby` JSON, `broadcast` audit source, runtime files), all
removed routes are alias-redirected, and tests stay green throughout
(1120 → 1164). Operators upgrading from 5.0.0 see new vocab + UI
additions; no migration required.

### 新增 / Added — Polestar pivot + design v4 brief 0518 series (2026-05-18)

- **Replay annotations** ([services/replay_annotations.py](server/services/replay_annotations.py) + [admin-session-detail.js](server/static/js/admin-session-detail.js)) — admin can pin highlight / vote / note / warning markers to a session timeline. Shape-encoded markers (star / circle / square), hover-CTA `+ 在 XX:XX 加註記`, HudConfirm modal with label chip group + 280-char textarea, sticky right-rail list with delete. POST/GET/DELETE `/admin/replay/annotations`. Append-only JSON-lines storage.
- **Time-bound bans** ([services/moderation_bans.py](server/services/moderation_bans.py) + [admin-modbans.js](server/static/js/admin-modbans.js)) — moderate by fingerprint / IP / nick with duration presets (1h / 6h / 24h / 7d / 永久 + 自訂 number-input with 小時/天 toggle). Audit-log-backed (no reaper thread; lazy-check at read). Permanent bans require second confirm. Expires chip shows `2h 14m 剩餘` with pulse on active, crimson `永久` on permanent, dim `已過期 · auto-unban` on expired.
- **Sessions chronological bucket reframe** ([admin-sessions.js](server/static/js/admin-sessions.js)) — replaces 8-col table with 今天 / 昨天 / 本週 / 更早 bucket headers with collapse toggle + per-session row showing sparkline, msgs count, fingerprint count. Polestar vocab: 「資料切片 · TIME WINDOWS」.
- **Moderation 6 sub-tabs** ([admin-tabs.js](server/static/js/admin-tabs.js) + [admin.js](server/static/js/admin.js)) — `#/moderation` now hosts 審核佇列 / 封禁管理 / 黑名單 / 敏感字 / 速率限制 / 指紋. Old `#/modqueue` / `#/modbans` deep links alias-redirect into the tabbed shell so bookmarks keep working.
- **Polls multi-question + per-question image (P1 #1)** ([services/poll.py](server/services/poll.py) + [admin-poll-builder.js](server/static/js/admin-poll-builder.js) + [main.js](server/static/js/main.js)) — session-level `mode` (manual / auto), `default_duration_s`, `title` carried through `create_session` → status payload. Viewer shows image hero (mobile ≤160px / desktop ≤200px, 16:9 cover), progress dots (current cyan + wider with glow, past dim, future neutral), and rAF auto-mode timer bar that resets per question. Viewer never sees counts/percentages (polestar lock).
- **Fonts subset (P1 #5)** ([services/fonts.py](server/services/fonts.py) + [admin-fonts.js](server/static/js/admin-fonts.js)) — `SUBSET_PRESETS` with 6 entries (latin / latin_ext / cjk_common / cjk_full / kana / hangul) + `_parse_unicode_range()` + `subset_uploaded_font()`. Admin modal multi-selects presets + optional custom unicode-range textarea. Backend uses fontTools (optional dep — graceful 503 if missing, `uv add fonttools` to enable).
- **Mobile hamburger sheet** ([main.js](server/static/js/main.js) + [index.html](server/templates/index.html)) — new viewer settings sheet with theme tri-state (深色/淺色/系統) + lang quad-state (中/EN/日/한). Visible only at ≤768px.
- **Desktop viewer ☼/◐/☾ theme chip** — 3-segment in hero, hidden on mobile (hamburger covers there). Reuses unified `theme-mode` storage.
- **Viewer nickname chip + floating popover** — chip replaces inline input; tap opens popover with confirm/cancel. Hidden source input preserved so existing fire flow + localStorage logic unchanged.

### 變更 / Changed — Polestar pivot (2026-05-18)

- **Theme unification** — single `localStorage.theme-mode` key (`auto` / `light` / `dark`) + `<html data-theme="...">` mechanism shared between admin topbar toggle, mobile hamburger sheet, and viewer-desktop chip. Cross-tab `storage` event sync. Legacy `admin-theme-mode` + `viewer.theme.override` keys auto-migrate on first read.
- **`#/broadcast` → `#/overlay` route rename** ([admin.js](server/static/js/admin.js)) — sidebar `data-route="overlay"`. Old hash kept as alias for bookmarks. `admin-broadcast.js` checks both leaves. Backend API `/admin/broadcast/*` unchanged (internal).
- **`services/broadcast.py` accepts polestar aliases** — `set_mode()` takes `overlay_on` / `overlay_off` (legacy `live` / `standby` still work). `is_overlay_on()` / `is_overlay_off()` predicates added. Storage stays `live` / `standby` in `runtime/broadcast.json` for backward compat.
- **Vocab sweep** — admin-broadcast.js / command palette / quick-action FAB / dashboard / help drawer / locales (zh/en/ja/ko) / audit category label / overlay idle template all updated from 「STANDBY / LIVE」 to 「OVERLAY ON / OFF」 vocab. Idle overlay shows 「IDLE · WAITING FOR PAIR」 (overlay state, not broadcast state).
- **Light theme audit pass 2** — added `--hover-tint-{weak,strong,_}` theme-aware tokens. 9 hardcoded `rgba(255, 255, 255, X)` hover backgrounds migrated to tokens.
- **Viewer light theme 3 token fixes** — hero filter switches from heavy black drop-shadow to subtle 0.08 opacity in light mode, color shifts to sky-600. Nickname chip border sky-400 → sky-600 + opacity 0.45 → 0.35. Marquee filter `brightness(0.7) saturate(1.15) contrast(1.15)` to shift pale -300 shades into -600 territory on white.
- **Moderation queue + bans nav placement** — `defaultTab: "queue"` so moderation route lands on queue.

### Polish (2026-05-18)

- **Skeleton consistency** — AdminSkeletons wired into Sessions, Modbans, Audit first-paint (replaces 「載入中…」flat text).
- **Motion language** — `--ease-spring` overshoot on theme chip + modbans preset chip `scale(1.05)` active state. Toast slide-in uses spring via inline transition.
- **Tablet breakpoints** — Polls master-detail stacks at ≤1023 (was ≤960). Effects card runs 2 cols at 769-1023 (was cramped 3 cols).
- **Dead route cleanup** — `modqueue` / `modbans` / `broadcast` standalone ADMIN_ROUTES entries removed (now alias-only).

### Open Qs decisions (recorded)

- 4a Mobile theme/lang switcher → hamburger sheet
- 4b Viewer fp display → hidden (audience never sees `fp:xxxxxxxx`)
- 4c Nickname rename → floating popover
- 4d Hero whitespace → closed (DanmuMarquee fills it)
- Annotation custom labels → A: keep 4 fixed (highlight/vote/note/warning)
- ban_expired auto-emit → A: accept lazy (no reaper thread)
- Sessions pagination → A: accept client-side (typical polestar deployment is <100 sessions/week)

### Tests

- **1164 server pytest pass** (up from 1120 pre-session — 44 new tests across replay_annotations / moderation_bans / poll metadata / fonts subset / broadcast overlay aliases)
- 444 jest pass (unchanged)

## [5.0.0] - 2026-05-04

**Design v2 Retrofit + P0-0 IA Migration + Polestar Lock-in** — first
v5 release to main. Two phases on the same branch:
**Phase A** ships the Soft Holo HUD aesthetic across admin / viewer /
overlay + a long tail of admin features (multi-pack stickers, multi-
question polls, dedicated broadcast / fonts / audit pages, etc.).
**Phase B** consolidates admin nav from 32 routes to the P0-0 final
shape: 10 top-level buttons (dashboard / polls / effects / moderation
/ widgets / appearance / assets / automation / history / system) +
standalone 安全. The polestar was locked 2026-05-04 in the
office-hours session: **single presenter, mid-size event, interaction
+ atmosphere**. All `/admin/*` endpoints preserved; old hash URLs
redirect via aliases so bookmarks keep working. Branch
`claude/design-v2-retrofit` accumulated 200+ commits over 4 design
handoff rounds + 8 engineering slices + cross-platform Electron
polish + i18n unification.

### 新增 / Added — IA migration

- **P0-0 sidebar collapsed to 10 P0-0 nav buttons + 安全**
  ([f74a771](#) Slice 1, [f40d179](#) Slice 4, [9a375a7](#) Slice 6).
  `dashboard` / `polls` / `effects` / `moderation` / `widgets` /
  `appearance` / `assets` / `automation` / `history` / `system` —
  4 of these (moderation / appearance / automation / history) are
  tabbed; `system` is an accordion of 8 leaves (setup / firetoken /
  api-tokens / backup / integrations / wcag / mobile / about).
- **Hash deep-linking** ([98161c6](#) Slice 2): `#/<nav>/<tab>` deep
  links work end-to-end. `window.AdminRouter.{parseHash, buildHash,
  tabMemory, aliases}` exposed for module use. Tab choice persists
  per-nav in `sessionStorage`.
- **Tab container shared component** ([82c6338](#) Slice 3) —
  `server/static/js/admin-tabs.js`, ~200 LoC. Used by 4 tabbed nav
  routes. Each tab can map to a single section ID or a list of section
  IDs (e.g. `history/replay` spans 3 sections). `applyTabSectionVisibility`
  hides inactive tabs even after MutationObserver re-fires.
- **System accordion shell** ([9a375a7](#) Slice 6) — `server/static/
  js/admin-system-accordion.js`, ~120 LoC. Vertical accordion with
  single-open semantics, `sessionStorage` memory of last-open section.
- **11 legacy URL aliases redirect to new nav+tab** ([f40d179](#)
  Slice 4 + [9a375a7](#) Slice 6): `audit / sessions / search / audience`
  → `history/<tab>`; `themes / viewer-config / fonts` → `appearance/<tab>`;
  `scheduler / webhooks / plugins` → `automation/<tab>`; `ratelimit /
  fingerprints` → `moderation/<tab>`; `firetoken / api-tokens / backup
  / integrations / wcag / mobile / about` → `system/<tab>`. Aliases
  carry `{nav, tab}` so the leaf tab gets activated automatically.
- **Q3 reversible-action feedback** ([9282c34](#) Slice 5) —
  `server/static/js/admin-quick-action.js`. Toast (universal) + inline
  green undo bar (only when reversible) per decisions-log-may04 Q3 rule.
  First wired into blacklist add: success → toast + ↶ button; click ↶ →
  POST `/admin/blacklist/remove` + "已撤銷" toast. Auto-dismiss after 5s.
- **Backend Gap 2 — `POST /admin/effects/<name>/fire`** ([daa6080](#)
  Slice 7): broadcasts `effect_pulse` payload to overlay clients +
  admin WS so dashboard live-console can echo "fired ✓" toast. Bypass
  STANDBY gate (non-danmu payload). target = `banner` | `next-danmu`,
  duration_ms clamped [200, 8000], audited.
- **Backend Gap 3 — `POST /admin/broadcast/send`** ([daa6080](#)
  Slice 7): admin pushes danmu directly to overlay, bypasses
  rate-limit + filter + STANDBY gate (operator messages aren't
  audience traffic). Marked `source: "admin"` + nickname "ADMIN" for
  overlay styling. Text 1–500 chars, no control chars.
- **`/admin/bootstrap` adds `session` + `audit` sections**
  ([1060bf7](#)) — live-console dashboard topbar (session selector)
  and notification bell (system events) read from first-paint payload.
  History tab (audit/sessions/audience deep-pages) stays B-tier
  on-demand.
- **`shell.dataset.activeLeaf`** ([c0be5fc](#) Slice 8) — canonical
  leaf slug (active tab if tabbed/accordion'd, else top route) for
  legacy `admin-*.js` modules to read. 10 modules updated to use it
  (admin-audit / admin-audience / admin-backup / admin-broadcast /
  admin-mobile / admin-notifications / admin-poll-deepdive /
  admin-search / admin-sessions).

### 修改 / Changed — IA + UX polish

- **Telemetry MEM display** ([263894a](#)): switched from absolute
  `5764 MB` (no context, arbitrary 1024 MB threshold) to `80%`
  matching CPU's format. `vm.percent` now drives bar fill (real
  pressure %, warn at ≥90%). Hover tooltip carries `5.5 / 16.0 GB used`
  for absolute context. `mem_total_mb` exposed via `/admin/metrics`.
- **Topbar admin** ([f74a771](#)–[c0be5fc](#)): removed legacy
  backstage panel toggle + collapsible panel; Slice 1's flat IA
  superseded it. ~50 lines of CSS + JS deleted.
- **Dashboard kept AdminV3SoftHolo panel grid** — owner reviewed the
  alternate "live-console" handoff layout and rejected as overpacked
  at 1440×900 (60% feed + 40% stacked quick-action zones + sidebar).
  Existing 12-col 3-row grid (KPI strip / 進行中投票 + 快速投票 /
  即時訊息 + Widgets) kept as-is.

### 新增 / Added — Design batch (pre-IA, pre-deployed at `609108d`)

- **Stickers 多 pack 模型 (P1-4 後端)**：`services/stickers.py` +
  `StickerPack {id, name, enabled, weight, order}` + `Sticker.pack_id`
  FK；持久化到 `runtime/stickers/{packs,stickers}.json`；首次載入時
  migrate 既有 stickers 到 `default` pack（idempotent）。新 endpoint
  集合：`/admin/stickers/packs/{create,<id>/toggle,<id>/rename,
  <id>/reorder,<id>}` + `POST /admin/stickers/<name>/assign`。
  Admin UI sidebar 顯示真 pack 列表 + 增改刪。([12f0e22](#))
- **Sounds per-tile inline volume (P1-2 後續)**：`services/sound.py`
  per-sound volume 0..1 持久化到 `runtime/sounds/sound_volumes.json`；
  rule volume 仍會覆蓋。`POST /admin/sounds/<name>/volume`。每張
  Sound tile 加 100px 滑桿。([12f0e22](#))
- **Effects user .dme live preview (P3-2 後續)**：用戶上傳的 .dme 卡
  片現在也會即時動畫(原本只有 8 個 builtin)。透過 lazy-fetch
  `/admin/effects/<name>/content` + `/admin/effects/preview` 取得
  rendered keyframes，注入 `<style>` 並套用到 demo 文字。Cache 與
  IntersectionObserver 復用。([12f0e22](#))
- **Polls 多題 session + 圖片上傳 (P0-1)**：`PollService` 改寫成
  question-session state machine，仍 backward-compat 提供 legacy
  `state.question` / `options` 派生欄位。新 endpoint `/admin/poll/
  {create,start,advance}`、`POST /admin/poll/<id>/upload-image/<qid>`
  (多 part / ≤2 MB / JPG·PNG·WebP / magic-byte / path-traversal)。
  公開 `/polls/media/<path>` 提供圖片讀取。Admin UI 多題 Builder +
  per-question image upload + START SESSION / 下一題 / 結束 控制器。
  17 新測試。([61a5dbc](#))
- **Polls Live HUD + Results 頁**：active 狀態替換 Builder 為 Live
  HUD（CountdownRing 1Hz / leader 漸層 / queue mini / 自動下一題 +
  overlay 顯示 toggle）；ended 狀態替換為 Results（per-question Tab
  + winner callout + ranked bars + Participation/Timeline + Export
  rail CSV/JSON/copy）。([609108d](#))
- **Broadcast 獨立後台頁 (`/admin/#/broadcast`)**：state strip + LIVE
  · 廣播中 + uptime/connections/messages 計時 + `⏸ 切到 STANDBY`，
  END BROADCAST 卡需輸入 `STANDBY` 確認碼 + `■ 結束廣播` crimson 按
  鈕；附 LIVE vs STANDBY 5-bullet 對比。([609108d](#))

### 新增 / Added — Design assets + governance

- **STYLE-CONTRACT.md** ([7ffef3c](#)) — locked palette, forbidden
  hexes (the drift traps from 2026-05-04 handoff), forbidden color
  families (magenta/violet — re-introduced and rejected), required
  chrome wrapper, delivery checklist self-verification, paste-ready
  prompt for the next Claude Design conversation.
- **HANDOFF-REWORK-2026-05-04.md** ([5ef14d1](#)) — per-file rework
  brief that drove rounds 2 + 3 of design handoff.
- **Engineering plan** ([46e6798](#)) — 8 slices documenting the IA
  migration with effort estimates + safety-first ordering.
- **Backend prep doc** ([1060bf7](#)) — Q3 quick-action endpoint
  audit + 3 gap analysis (Gaps 2 + 3 shipped this release; Gap 1
  message-level moderation deferred pending UX decision on
  hide-message vs mute-fingerprint model).
- **5 Claude Design components carried into repo** through 3 rework
  rounds: `live-console.jsx` (rejected as overpacked, kept as
  reference), `tab-chrome.jsx` (canonical for P0-0a), `system-
  accordion.jsx`, `decisions-log-may04.jsx`, `rwd-768.jsx`,
  `rwd-480.jsx`. All inline forbidden hexes + rgba mechanically
  cleaned to canonical hudTokens-equivalent values.

### 修正 / Fixed

- **MutationObserver respects active tab** ([82c6338](#)) — when
  late-injected sections fire `applySectionVisibility` re-application,
  the active tab's section visibility is now preserved (previously
  any DOM mutation reset display="" for all in-route sections,
  showing inactive tab content).
- **Session-detail query param preserved** ([c0be5fc](#)) —
  `#/session-detail?id=xxx` no longer alias-redirected (the parser
  would have stripped `?id=`). Kept as its own route.

### 工程指標 / Engineering Metrics

- **Tests**: 1009 passed (was 995 before this release) + 4 skipped +
  14 new tests across Slice 7 endpoints (effects/fire + broadcast/send
  validation, auth gates, queue insertion, STANDBY bypass).
- **Net LoC**: ~+1300 across 8 engineering slices, plus ~+300 design
  doc / handoff. Slice 8 cleanup deleted 73 lines (backstage dead code).
- **Sidebar**: 28 nav rows (5.0.0) → 11 nav buttons (10 P0-0 + 安全).
- **`/admin/*` endpoint count**: unchanged (every legacy endpoint
  preserved; new: `/admin/effects/<name>/fire` + `/admin/broadcast/send`).

### 新增 / Added

- **Stickers 多 pack 模型 (P1-4 後端)**：`services/stickers.py` +
  `StickerPack {id, name, enabled, weight, order}` + `Sticker.pack_id`
  FK；持久化到 `runtime/stickers/{packs,stickers}.json`；首次載入時
  migrate 既有 stickers 到 `default` pack（idempotent）。新 endpoint
  集合：`/admin/stickers/packs/{create,<id>/toggle,<id>/rename,
  <id>/reorder,<id>}` + `POST /admin/stickers/<name>/assign`。
  Admin UI sidebar 顯示真 pack 列表 + 增改刪。([12f0e22](#))
- **Sounds per-tile inline volume (P1-2 後續)**：`services/sound.py`
  per-sound volume 0..1 持久化到 `runtime/sounds/sound_volumes.json`；
  rule volume 仍會覆蓋。`POST /admin/sounds/<name>/volume`。每張
  Sound tile 加 100px 滑桿。([12f0e22](#))
- **Effects user .dme live preview (P3-2 後續)**：用戶上傳的 .dme 卡
  片現在也會即時動畫(原本只有 8 個 builtin)。透過 lazy-fetch
  `/admin/effects/<name>/content` + `/admin/effects/preview` 取得
  rendered keyframes，注入 `<style>` 並套用到 demo 文字。Cache 與
  IntersectionObserver 復用。([12f0e22](#))
- **Polls 多題 session + 圖片上傳 (P0-1)**：`PollService` 改寫成
  question-session state machine，仍 backward-compat 提供 legacy
  `state.question` / `options` 派生欄位。新 endpoint `/admin/poll/
  {create,start,advance}`、`POST /admin/poll/<id>/upload-image/<qid>`
  (多 part / ≤2 MB / JPG·PNG·WebP / magic-byte / path-traversal)。
  公開 `/polls/media/<path>` 提供圖片讀取。Admin UI 多題 Builder +
  per-question image upload + START SESSION / 下一題 / 結束 控制器。
  17 新測試。([61a5dbc](#))
- **Polls Live HUD + Results 頁**：active 狀態替換 Builder 為 Live
  HUD（CountdownRing 1Hz / leader 漸層 / queue mini / 自動下一題 +
  overlay 顯示 toggle）；ended 狀態替換為 Results（per-question Tab
  + winner callout + ranked bars + Participation/Timeline + Export
  rail CSV/JSON/copy）。([609108d](#))
- **Broadcast 獨立後台頁 (`/admin/#/broadcast`)**：state strip + LIVE
  · 廣播中 + uptime/connections/messages 計時 + `⏸ 切到 STANDBY`，
  END BROADCAST 卡需輸入 `STANDBY` 確認碼 + `■ 結束廣播` crimson 按
  鈕；附 LIVE vs STANDBY 5-bullet 對比。([609108d](#))
- **Rate Limits 加強**：LOGIN scope 加入 LOCKOUT 秒數欄、每 scope
  24-bar sparkline、effective_rate / burst mono footer、底部
  ViolationsFeed (TIME / SCOPE / KEY / UA / HITS / [BLOCK]) 與
  IpPolicyCard (DENY/ALLOW)。([609108d](#))
- **Viewer Theme legend 卡**：preview frame 下方加跳轉導引 — 彈幕色/
  描邊/陰影 → Theme Packs；字級/速度/透明度 → Display Settings；
  效果 → Effects；速率限制 → Moderation。([609108d](#))
- **Display Settings v2 重做 (P0-3 完整版)**：整頁從 `<details>`
  accordion 改成 `1fr / 340px` 二欄，左 6 列扁平表格 (OPACITY ·
  FONT SIZE · SPEED · COLOR · FONT FAMILY · LAYOUT)，每列
  `[150px label \| 1fr pickers \| 160px audience-pill]`；FontSize
  改 5 chip `[14][20][32][44][64]`，Layout 改 5-tile glyph grid
  `→ ▀ ▄ ■ ▌`，Color 換成 prototype 真實 8 色 palette；ON 狀態多
  `[Min · Max · Step]` dashed-accent 三 input；右 rail 三張卡：
  PreviewCard (180px stage + 2 sample danmu) / DeployCard
  (▶ 即時套用 + 還原預設) / SummaryCard (`AUDIENCE · N/6 OPEN`)。
  ([1e57d33](#))

### 改善 / Changed

- **Viewer prototype parity**（對齊新 bundle 的 `viewer.jsx`）：
  - Hero 從中央單欄改回 2-col（左 lockup + 右 chips）— 還原 v4
    決策同時反映新 prototype；padding `28px 32px 22px` desktop /
    `18px 16px 16px` mobile。
  - Form labels 從雙語 `暱稱 · NICKNAME` 改回單語 `暱稱` — 撤銷
    P3-6 cleanup（兩次 prototype iterate 來回後新 prototype 終於
    定下來單語）。
  - Speed label 從 `· SPEED · 5.0X` 改成 `5.0X`；Effects 從
    `· EFFECTS · 已選 N / 8 · 可疊加` 改成 `已選 N / 8 · 可疊加`。
  - Preview kicker 從 `PREVIEW · 你送出的樣子` 改成 Chinese
    `預覽 · 你送出的樣子`。
  - Preview 背景升級為 `linear-gradient(135deg, #0f172a, #1e293b)`
    + cyan-tint 邊框 + soft inset shadow + `repeating-linear-gradient`
    掃描線紋理。
  - Hero font-size 從 `clamp(3rem, 7vw, 5rem)` 提升為
    `clamp(3.2rem, 8vw, 6rem)` (HERO_SIZE.hero)，mobile drop 到
    `2rem` (HERO_SIZE.medium)。
  - Subtitle margin 從 `14px auto 0` 改成 `10px 0 0` desktop /
    `6px 0 0` mobile，max-width 取消強制。
  - ConnChip 內部分隔符從全形冒號 `：` (zh/ja/ko) 與 ASCII `:` (en)
    全部改成 `·` interpunct；online 狀態加 `cyanSoft` 底色 +
    cyan-line 邊框；font-size 11→10、padding 6×12→4×10、letter-
    spacing 0.5→1.0。
  - Placeholder `想對現場說點什麼?` 改為全形 `？`。
- **Admin Login i18n 字串對齊 prototype**：
  - subtitle 從亂編的 `後台管理 — 主辦方專用` 改成 prototype 真正
    的 `管理後台登入`
  - password label `密碼` → `管理密碼`
  - server-online chip `伺服器在線` → `伺服器上線`
- **zh.json 字串對齊 prototype**：`size: 大小→字級`、`effects: 特效→
  效果`、`multiSelectToStack: 多選疊加→可疊加`。
- **Viewer 桌面 layout 全部展開平鋪**（per user 2026-04-25：
  「desktop 上瀏覽應該是全部展開平鋪 不要陰影」）：移除
  `box-shadow: 0 10px 40px rgba(0,0,0,0.35)`，把 `overflow: hidden /
  flex column / 100dvh` 限制到 `@media (max-width: 599px)`，桌面
  整頁自然流動視窗 scrollbar。
- **Layout 副標 `R→L` → `右→左`**（match prototype Chinese）。
- **Preview `@nick` 字級** 動態 `max(11, fontSize × 0.42)` 反映
  prototype `viewer.jsx:130` 公式。

### 修復 / Fixed

- 透明度 / 字級 重複單位 bug：main.js 同時寫 `${value}%` / `${value}px`
  到 span 而 HTML 又有字面 `%` / `px` → 顯示 `100%%` / `60pxpx`。
  改成只寫數值，由 HTML 補上單位。
- Speed 顯示從整數 `5X` 改成 `5.0X`（toFixed(1)，符合
  `${speed.toFixed(1)}x` prototype 規格）。

### 文件 / Docs

- `docs/designs/design-v2/` 整批同步 2026-04-25 handoff bundle，
  含 5 個新元件 + tokens/hero/admin-pages/admin-v3 refresh。

### 驗證 / Verification

- Pytest（含新測試）836 pass / 1 pre-existing flaky browser-admin
- VPS production deployed at `609108d`：viewer / admin /
  admin-broadcast.js / admin-display.js / admin-display 顯示新樣式

### 新增 / Added — Phase A core (2026-04 · Soft Holo HUD retrofit)

Admin / viewer / overlay 全面切換到 Soft Holo HUD 美學（cyan #38bdf8
主色、IBM Plex Mono / Bebas Neue / Noto Sans TC、light theme 為預設）。
Server-side 包含 Rate Limit telemetry、admin 啟動單一 endpoint、Effects
即時動畫預覽、四個 P2 邊緣狀態頁。

**核心新增 / Core additions**

- **Rate Limit hits/violations counters**：`/admin/metrics` 新增
  `rate_limits.{fire,api,admin,login,totals}` 各帶 `hits` / `violations`
  / `locked_sources`（最近 300s 違規來源去重 IP 數）。Admin Rate Limits
  summary strip 從佔位 `—` 換成真實數字 + `阻擋率 X.X%`。
  ([3845c67](#))
- **`/admin/bootstrap`**：單次 endpoint 撈 16 個 admin 子模組初始狀態
  （blacklist / widgets / polls / settings / filters / history / ws-auth
  / effects / themes / webhooks / sounds / emojis / stickers / scheduler
  / fingerprints / metrics）。前端 `window.__danmuAdminBootstrap` 5s
  cache,init 從 ~25 個並發 GET 降到 1 個。nginx `/admin/*` limit_req
  bypass 可在 VPS 驗證後移除。([1703371](#))
- **Effects cards live preview (P3-2)**：8 張內建 .dme 卡片現場動畫
  （blink / bounce / glow / rainbow / shake / spin / wave / zoom），
  IntersectionObserver 暫停離畫面卡片,`prefers-reduced-motion` 全停。
  ([5ed9ac7](#))
- **P2 邊緣狀態頁**：([6899cfb](#))
  - P2-1 Viewer 離線卡（3 次 30s 內重連失敗 → 替換 viewer body 為離線
    卡 + 15s 倒數重試 + OpsContact 連結）
  - P2-2 Overlay CONNECTING… 狀態（page-load 至首封 WS 訊息或 500ms 後
    淡出）
  - P2-4 Admin 登入鎖定（5-attempt 視窗計數 + 429 鎖定畫面 + 5min 倒數）
- **P1 admin 頁面 retrofit**：10 個頁面從 `<details>` accordion 升級到
  v2 shell（kicker · title · note · `.admin-v2-*` 結構卡）：
  - Webhooks / Emojis / Sounds / Scheduler ([2ad1d70](#))
  - Stickers / Live Feed / Fonts upload ([eb52552](#))
  - Replay (P1-7, dedicated nav slug) ([76568ca](#))
  - Security (P1-9) + Backup & Export (P1-10) — 新增獨立 nav slug
    + sidebar buttons ([c38a050](#) + this release)
- **新 nav slugs**：sidebar 新增 `歷史重播` / `安全` / `備份 & 匯出`
  入口；admin.js `applyRoute` 同步寫入 URL hash 讓外掛 module 透過
  `hashchange` 取得路由變更。

### 改善 / Changed

- **viewer/admin html color-scheme**：透過 `:has(body.viewer-body-v2)`
  / `:has(body.admin-body)` 把 html 的 `color-scheme` 也設成 light，
  Chromium 原生 scrollbar 從 dark 變回 light，與 prototype 對齊。
  ([416dc4f](#))
- **P3-6 viewer 表單標籤改單語**：`暱稱 · NICKNAME` → `暱稱`（i18n
  驅動，4 語系）。Mono kicker 保留雙語裝飾（如 `PREVIEW · 你送出的
  樣子`）。([6899cfb](#))
- **P3-5 Mobile Safari viewer parity**：mobile 中斷點 640px → 600px,
  subtitle 在 mobile 也保持顯示，2-col hero 在 ≥600px 啟用。
  ([648e5f7](#))
- **P5-1 user-facing naming unification**：`Danmu Desktop` /
  `Danmu Client` user-facing 字串改為 `Danmu Fire`（Electron window
  title、about 頁、tray tooltip、4 語系 i18n、tests/e2e、README *.md
  prose）。**故意保留**：`package.json` 的 `productName: "Danmu
  Desktop"`（drives `.app` 檔名 + `build.yml` artifact glob）—— 改
  productName 必須同步更新 build.yml 與 README xattr 命令,目前先不動。
  ([648e5f7](#))

### 修復 / Fixed

- 退出視覺 `透明度 · 100%` 旁邊 scrollbar 顏色（前一版 dark mode 灰）
  與 prototype 不一致 — 現在走 light scrollbar。([416dc4f](#))
- v2 admin shell 的 `[id^="sec-"]` route filter 之前漏接新頁,3 個新頁
  改用 own visibility（`syncVisibility()` based on `dataset.activeRoute`
  / `hashchange`）。

### 升級 / Migration notes — v4.9.x → v5.0.0

**Breaking**:

1. **Token 主題語意翻轉**：`shared/tokens.css` 的 `--color-bg-base`、
   `--color-text-primary` 等預設值改成 `light` 配色。Admin / Viewer
   都從 light 出發；Overlay (`<body>` 無 class) 仍走 dark（OBS 透明
   依賴）。**自訂主題包 `.dmt` 若 hardcode 暗色 hex 需要重新檢視**。
2. **i18n key 重新對齊**：viewer 表單從 `nicknameField` / `colorField`
   等空 key 改回 canonical `nickname` / `color`；orphan key 已清理。
   **若有 fork 加過 *Field key 的 string 需要遷移**。
3. **Tailwind slate utility 已 scoped 到 `.admin-body`**：viewer 不再
   能用 `text-slate-400` 類別覆寫主題色 — 用 design tokens。
4. **`/admin/bootstrap` 落地後 nginx `/admin/*` limit_req bypass 可移
   除**：`deploy/nginx/sites-available/danmu-fire.conf` 內的 `location
   ~ ^/admin/` 例外規則目前還在,等部署 + 驗證後再清理。
5. **Admin `system` route sections 列表縮減**：`sec-security` /
   `sec-ws-auth` 從 system route 移到新的 `security` route 下。如有
   bookmark 直接指 `#/system` 找密碼設定的話,改指 `#/security`。

**Non-breaking but worth noting**:

- 原 `<details>` accordion 仍存在於 DOM,只是 `data-admin-v2-replaced`
  + `display: none !important` 隱藏。等 1–2 個版本確認 v2 穩定後再
  完全移除舊 markup。
- `productName: "Danmu Desktop"` 故意未動 → `.dmg` / `.AppImage` /
  `.exe` 仍命名 `Danmu Desktop-5.0.0-*`；想統一檔名需要協同改
  `build.yml` 的 artifact glob 與 README 的 xattr 命令。

### 驗證 / Verification

- 794 tests pass（non-browser，full suite 含 1 個 pre-existing
  Playwright timeout 與本版無關）
- Live preview 確認 12 個改動頁面渲染正常,3 個新 nav slugs 切換正常
- VPS 尚未部署 — branch `claude/design-v2-retrofit` 有 12 個 unpushed
  commits

## [4.10.0] - 2026-04-22

Onscreen danmu limiter — 新增可配置的畫面彈幕上限，避免畫面被蓋滿看不清楚
簡報內容。Desktop + server + admin 全鏈路支援。

### 新增 / Added

- **可配置上限 + 兩種溢位策略**：Admin 新增 `<details id="sec-onscreen-limits">`
  卡片可設定單一畫面上同時顯示的彈幕數量（0 = 無限，1-200）以及溢位策略：
  - **Drop 模式**（預設）：超過上限直接丟棄新彈幕，回傳 `{"status": "dropped"}`。
  - **Queue 模式**：FIFO 佇列（cap=50、TTL=60s），在有空位時自動補發；佇列
    滿時回 `{"status": "rejected", "reason": "queue_full"}`。
- **Public web 狀態感知 Toast**：`main.js` `/fire` response handler 讀取
  `status` 欄位顯示對應訊息 — `queued`（排隊中⋯）/ `dropped`（畫面已滿）/
  `rejected`（稍後再試）/ `sent`（彈幕已發射）。
- **`services/onscreen_config.py`**：runtime JSON 設定持久化（`server/runtime/
  onscreen_limits.json`，chmod 0o600），follows `ws_auth.py` 模式。
- **`services/onscreen_limiter.py`**：`threading.RLock` 保護的 in-flight tracker，
  `threading.Timer` 在彈幕滾動結束後自動釋放配額；queue mode 使用
  `collections.deque` + TTL sweep。
- **`routes/admin/onscreen_limits.py`**：`GET /admin/api/onscreen-limits` 回傳
  目前狀態；`POST` 以 marshmallow `OnscreenLimitsSchema` 驗證後更新（要求
  CSRF + login + admin rate limit）。
- **i18n**：4 個語系（en/zh/ja/ko）各新增 15 個 key — admin 卡片 label /
  hint、public toast 文案、validation error。
- **測試**：`test_onscreen_config.py` / `test_onscreen_limiter.py` /
  `test_admin_onscreen_limits.py` 涵蓋 state persistence、drop/queue 行為、
  TTL expiry、admin route auth / validation。

### 破壞性變更 / Breaking

- **`messaging.forward_to_ws_server()` 回傳 `dict` 取代 `bool`**：回傳
  `{"status": "sent"|"queued"|"dropped"|"rejected", "reason"?: str}`。使用
  這個 return value 的 plugin / custom integration 需更新為讀取 `status` 欄位
  （`status in ("sent", "queued")` 等同原本的 `True`）。`type:
  "settings_changed"` meta 訊息會繞過 limiter 直接轉發。

### 驗證 / Verification

- 820 tests pass（`cd server && PYTHONPATH=.. uv run python -m pytest`）
- `conftest.py` 新增 `_isolate_onscreen_limits` autouse fixture，預設 cap=0
  讓現存測試不受 limiter 影響
- **Electron GUI E2E**：`danmu-desktop/e2e/onscreen-limiter-e2e.spec.js` 用
  Playwright `_electron` 驅動打包後的 overlay 子視窗，實測 queue 模式下
  4 發彈幕（前 2 `sent` / 後 2 `queued`）全部在 slot 釋放後顯示於 overlay；
  drop 模式下 3rd+4th 回 429 `{status: "dropped", reason: "full"}`。
- `danmu-desktop/package.json` bump 4.9.0 → 4.10.0 觸發 `build.yml` binary
  release pipeline（Electron 端無程式碼變動，但版本必須同步以觸發 CI）

---

## [4.9.1] - 2026-04-22

`/fire` anti-abuse hardening — 在 v4.9.0 admin observability 之後，補齊公開
`/fire` endpoint 面對 WAN 部署 / 瀏覽器 extension 量產時需要的濫用防線。
Server-only release（`danmu-desktop/package.json` 未 bump → 不觸發 Electron
binary build）。

### 新增 / Added

- **Per-fingerprint rate limit**：在既有 per-IP ceiling 之上新增
  `FIRE_FINGERPRINT_RATE_LIMIT` / `FIRE_FINGERPRINT_RATE_WINDOW`（預設 30/60s）
  捕捉 IP 輪替的單一攻擊者（mobile hotspot、residential proxy pool）。0 = 關閉。
- **Global rate limit ceiling**：`GLOBAL_FIRE_RATE_LIMIT` / `GLOBAL_FIRE_RATE_WINDOW`
  （預設 0/關閉）跨所有 public 客戶端的全域上限，針對分散式 flood 用。
- **Admin fast-lane (`X-Fire-Token`)**：`FIRE_ADMIN_TOKEN` 環境變數啟用後，帶
  對應 header 的請求繞過 public per-IP / per-fingerprint / global 限制 + captcha，
  但有自己的 ceiling（`FIRE_ADMIN_RATE_LIMIT`，預設 200/60s）防止 buggy extension
  runaway loop。用 `secrets.compare_digest` 做 timing-safe 比對。
- **Captcha gate**：`CAPTCHA_PROVIDER` 支援 `none` / `turnstile` / `hcaptcha`。啟用後
  public 端必須在 `/fire` body 夾帶 `captcha_token`，server 用 `urllib.request` 呼叫
  `siteverify` 驗證。Admin lane 跳過。secret 缺失時 fail-open（logged warning）
  避免 typo 直接把 server 打掛。
- **Slido extension v0.2.0**：popup 新增 **Fire Token** 欄位，填了後 extension
  打 `/fire` 會帶 `X-Fire-Token` header 走 admin 通道。README 更新說明用法。

### 改善 / Changed

- **`routes/api.py::fire`**：移除 `@rate_limit("fire")` decorator，改為 inline
  呼叫 `enforce_fire_rate_limits(fingerprint, is_admin)` 統一處理四層防線。
  在 `try/except` 前面新增 `except HTTPException: raise`，避免 `abort(429)` 被
  外層 `except Exception` 吞成 500。
- **`services/validation.py::FireRequestSchema`**：新增 `captcha_token` 欄位
  （optional，max 8192 chars）。
- **`.env.example`**：記錄 7 個新環境變數 + captcha provider 區塊。
- **`app.py`**：`inject_security_template_state` context_processor 暴露
  `captcha_provider` / `captcha_site_key` 給模板（後續讓 overlay/admin 能自動
  render widget）。

### 驗證 / Verification

- 803 tests pass（新增 12 個 `test_fire_abuse_protection.py` 覆蓋 admin-bypass、
  token-mismatch-fallback、admin-ceiling、no-token-configured、fingerprint-catches-
  IP-rotation、fingerprint-0-disables、global-trips-across-IPs、global-admin-bypasses、
  captcha-rejects、captcha-approves、captcha-admin-skips、captcha-disabled-default）
- `APP_VERSION` bumped to 4.9.1（server-only — `package.json` 維持 4.9.0，
  不觸發 `build.yml` 的 Electron binary release pipeline）

### 為什麼 / Why

主要用途是會開放到 WAN 給大家使用 — 單一 per-IP limit 擋不住 IP 輪替攻擊，
也擋不住分散式 flood。Admin fast-lane 讓主持人/extension 操作者不會被同一套
public 防線擋住。四層（admin bypass → per-IP → per-fingerprint → global → captcha）
組合起來才能覆蓋實際部署場景。

---

## [4.9.0] - 2026-04-21

Admin observability bundle — 五支面向維運者的工具一次打包，server-only release
（不觸發 Electron 二進位構建，因為 `danmu-desktop/package.json` 未 bump）。

### 新增 / Added

- **T1 · Metrics sparklines**：Admin dashboard 新增即時 CPU / MEM / WS 客戶端數折線圖。
  psutil-based 取樣 `services/metrics.py`，routes `GET /admin/metrics` 回傳最近
  N 筆 ring-buffer 資料，前端 `admin-metrics.js` 10 秒自動刷新繪製 sparkline。
- **T2 · Admin fonts management**：`routes/admin/fonts.py` 提供 list/upload/delete
  字型檔 API，`secure_filename()` + `Path.is_relative_to()` 雙重 path-traversal 防護。
  Admin UI 新增 `<details id="sec-fonts">` 區塊管理自訂字型。
- **T3 · Fingerprint observatory**：`services/fingerprint_tracker.py` in-memory
  ring-buffer（MAX_RECORDS=1000，LRU eviction）追蹤每個 fingerprint 的 msgs /
  rate_per_min / blocked count。sha256[:12] 雜湊不外洩原始 fingerprint，60 秒
  rolling window 計算速率，>60/min 標記 `flagged`。routes `GET /admin/fingerprints`
  + `POST /admin/fingerprints/reset`（require CSRF）。Admin UI 新增狀態徽章表格，
  10 秒自動刷新。21 tests covering record / state / list / LRU / routes。
- **T4 · Theme bundle schema extension**：Theme `.dmt` YAML 新增 `tokens` /
  `overrides` 區塊，支援 override `shared/tokens.css` 變數 + 注入自訂 CSS。
  hot-reload with mtime tracking。
- **T5 · Desktop design v2 reference docs**：`docs/designs/design-feedback-desktop-v2.md`
  + 相關 design explorations 存檔，供後續 `claude/design-v2-retrofit` 分支參考。

### 改善 / Changed

- **Admin i18n**：4 個語系（en/zh/ja/ko）各新增 21 個 fingerprint 相關 key +
  fonts / metrics 區塊標題翻譯，admin 頁面 100% 已翻譯維持。
- **`routes/admin/__init__.py`**：註冊 `fingerprints` / `fonts` submodules 到
  admin blueprint package import 列表（alphabetical order）。

### 驗證 / Verification

- 791 tests pass（`cd server && PYTHONPATH=.. uv run python -m pytest`）
- i18n 生成檔確認 4 個語系都有新 key
- Preview 確認 fingerprint 表格、sparklines、fonts 區塊正常渲染
- Server-only change — `danmu-desktop/package.json` 保持 4.8.7，不觸發 build.yml
  binary release pipeline

---

## [4.8.7] - 2026-04-20

### 改善 / Improved

- **補齊 `style.css` 剩餘 3 處 hardcoded hex**：v4.6/v4.8.0 的 design-token
  retrofit 留了 3 處沒進 token — `#22d3ee`（stats-chart hover）、兩處 `#fff`
  / `#ffffff`（toggle handle + effect-btn active text）。新增兩個 token：
  - `--color-accent-light: #22d3ee`（cyan-400，比 `--color-accent` #06b6d4 亮）
  - `--color-white: #ffffff`（rare-use 絕對白 — checkbox handle 之類）

  現在 `style.css` **零 hardcoded hex**（RGBA 半透明值保留，仍搭配相同色系），
  為未來 theme 重構 / dark-light 模式打底。Preview 確認 tokens 正確 resolve。

---

## [4.8.6] - 2026-04-20

### 修復 / Fixed

- **Admin sidebar 兩段長描述仍是英文**：v4.8.5 Phase 1 打掃 admin 頁面 i18n
  時，為控制 scope 暫留了兩個 `admin-sidebar-copy` 段落（workflow 控制塔說明
  / 即時調整建議順序）沒譯。本版補齊，新增 `sidebarWorkflowCopy` +
  `sidebarRecommendedCopy` 兩個 key，共 8 條翻譯（en/zh/ja/ko）。

### 改善 / Improved

- **Docker 容器 hardening**：
  - `server/Dockerfile` 加 `ENV PYTHONDONTWRITEBYTECODE=1` + `PYTHONUNBUFFERED=1`
    — 不再寫 `.pyc` cache（小幅減少可寫空間使用），stdout/stderr 立即 flush
    讓 `docker logs` 即時看到錯誤而不是等 shutdown。
  - `docker-compose.yml` 4 個 service 加 `security_opt: no-new-privileges:true`
    — 阻止 setuid/setgid 升權，container 已經跑 UID 1000 非 root，這是 defence
    in depth 把逃生通道封死。
  - `server` + `redis` service 加 `cap_drop: ALL` — Python Flask + Redis 都不需
    要任何 Linux capability。nginx services 因為要 bind 80/443 + apk add openssl
    保留 default caps（cap_add `NET_BIND_SERVICE` 的話會複雜化 ports 自訂場景，
    直接留 default 更穩）。
  - 所有 service 加 `pids_limit` / `deploy.resources.limits.pids`（server: 200,
    其他: 100）— Python / nginx runaway 或惡意 plugin 無法 fork-bomb host。
    注意：`server` 用 `deploy.resources.limits.pids`（跟現有 memory/cpus 同樹），
    redis 用 top-level `pids_limit` — docker compose 不允許 service 同時兩種寫法。

### 驗證 / Verification

- `docker compose config` 通過（所有 4 services）
- 737 tests pass (server/)
- i18n 生成檔（`static/js/i18n.js`）確認 4 個語系都有新 2 個 key

---

## [4.8.5] - 2026-04-20

### 修復 / Fixed

- **Admin dashboard i18n 漏譯 (~35 條)**：v4.6.0 的 dashboard IA 重整把整個
  hero/nav/section 骨架換成英文寫死的字串，從沒 i18n 化過。切到中文 / 日文 /
  韓文時，admin 頁面 hero kicker、summary labels、nav chip 群組標題、section
  kickers、asset dashboard 卡片、sidebar workflow 連結等等都還是英文。新增
  35 個 translation key，4 語系齊備（en/zh/ja/ko），wrap 所有 hardcoded 字串
  為 `data-i18n` + `ServerI18n.t()` template 對應。

  影響：使用者切 ZH/JA/KO 時 admin 頁面現在全中/日/韓文，不再中英混雜。
  737 tests pass；Phase 1 完成 admin 頁面 visible i18n，剩一些低頻 sidebar
  描述段落以 TODO 保留（v4.9.0 一併處理）。

---

## [4.8.4] - 2026-04-20

### 修復 / Fixed

- **nginx `Host: $host` 丟 port → Flask redirect 走到錯 port (CRITICAL)**：
  v4.8.3 的 ProxyFix 讓 `/admin → /admin/` redirect 走 HTTPS 了，但 nginx
  用 `proxy_set_header Host $host;` 把 port **剝掉**（`$host` 只有 hostname，
  不含 port）。Flask 看到 `Host: 192.0.2.1`，redirect 預設 HTTPS →
  `https://192.0.2.1/admin/` → 443 → 在 shared-host 環境（例如 Oracle
  Cloud 同 VM 跑 netbird-caddy 或其他 web service 在 443）會被別的服務接走。

  修法：兩個 nginx config（`nginx-https.conf` + `nginx.conf`）把
  `proxy_set_header Host $host;` 改成 `proxy_set_header Host $http_host;`，
  `$http_host` 包含 client 實際連的 port。額外 `X-Forwarded-Host $http_host`
  讓 ProxyFix 有精確 fallback。

  使用者症狀：v4.8.3 部署後 `https://<ip>:4000/admin` 在 port-only
  deployment（沒 domain，走非標準 port）會被同機 443 服務攔截。改完
  `curl -L https://<ip>:4000/admin` 會正確落在 `https://<ip>:4000/admin/`。

---

## [4.8.3] - 2026-04-20

### 修復 / Fixed

- **Docker image 缺 `shared/tokens.css` → 所有 CSS 變數失效 (CRITICAL)**：
  `server/static/css/tokens.css` 是 symlink 指向 `../../../shared/tokens.css`。
  `docker-compose.yml` + `docker-build.yml` build context 是 `./server`，
  symlink 的 target 在 context 外，docker COPY 把 symlink 帶進 image 但
  target 檔案不存在。結果：`@import url("tokens.css")` 載入 404、
  `var(--radius-pill)` / `var(--color-success)` / 全部 tokens 變 `initial`。
  使用者可見症狀：hero status pill 不圓（看起來方角）、status dot 綠/紅消失、
  其他依賴 CSS 變數的元件 silently broken。

  修法：build context 改 repo root，Dockerfile COPY paths 加 `server/` prefix，
  明確 `COPY shared/ /app/shared/` 讓 symlink target 進 image。新增 root
  `.dockerignore` 排除 `danmu-desktop/` / docs / node_modules / pycache
  等，避免 context 變大影響 build 速度。

### 技術細節 / Technical

- **`docker-compose.yml`** `build.context` `./server` → `.`，dockerfile path
  改 `server/Dockerfile`。同樣改動套用到 `.github/workflows/docker-build.yml`
  的兩個 build step（PR + push to main）。
- **`server/Dockerfile`** 所有 `COPY <relpath>` 前綴 `server/`；新增
  `COPY shared/ /app/shared/` 在 server code 之前，確保 symlink 解析時
  target 已存在。
- **新增 root `.dockerignore`**：排除 `.git` / `.github` / `danmu-desktop/`
  / `docs/` / `*.md` / node_modules / python cache 等。
- **為何不用其他修法？**
  - Option A（把 tokens.css 變成真實檔案、刪 symlink）：破壞 MEMORY.md 記的
    "single source of truth" 架構，未來 Electron / 其他 consumer 不好共享。
  - Option B（Dockerfile 內 inline content）：不可維護，每次 tokens.css 改
    都要改 Dockerfile。
  - Option C（build step resolve symlink）：引入 build 時副作用，污染 local
    repo 狀態。
  選擇 context 改 root 的代價僅是 docker-compose / CI 各一行改動，換來乾淨的
  monorepo-style build。

---

## [4.8.2] - 2026-04-20

Deployment-papercut release — all four fixes were triggered by an actual
live deploy to Oracle Cloud where UID mismatch + .env inline-comment +
cloud firewall combined to hide the problem behind cryptic log lines.

### 修復 / Fixed

- **`.env.example` inline-comment 被 python-dotenv 吞成值 (CRITICAL)**：
  `SECRET_KEY=` 和 `WS_AUTH_TOKEN=` 兩行後面接了 `# comment`。dotenv 對
  **空值 + inline `#` comment** 的處理是把整個 comment 當成值，所以
  `WS_AUTH_TOKEN=              # Shared secret; ...` 會被 load 成
  `"# Shared secret; ..."`，接著 admin UI 也會顯示這串 garbage 當 token。
  修法：把說明註解移到變數的**上一行**，變數行保持 `KEY=`（值為空）。
  同個 bug 之前在 `WS_ALLOWED_ORIGINS` 被修過，這次補齊剩下兩個受害者。
- **`setup.sh` UID mismatch 無感知 (Oracle Cloud 常見)**：host 使用者 UID
  ≠ 1000（Oracle / 某些 minimal image 的 `ubuntu` 是 1001）時，docker
  bind-mount `server/runtime/` 會讓 container 的 `appuser`(uid 1000) 無法
  寫入，ws_auth.json / settings.json / webhooks.json 等全部寫失敗但無
  明顯錯誤訊息。`setup.sh init` 現在會：
  - `mkdir -p server/runtime server/user_plugins`（避免 docker 用 root 預設建）
  - 偵測 `$(id -u)` ≠ 1000 時 warn 並印出修復指令
    `sudo chown -R 1000:1000 server/runtime server/user_plugins`
- **`ws_auth.py` 寫入失敗時 log spam → 優雅降級**：先前每次 `set_state`
  / 每次 boot 都會 `ERROR ... Permission denied`。現改為：
  - 第一次失敗記一條 `WARNING` 附可行修復指令
  - 後續失敗降到 `DEBUG`
  - **in-memory cache 照更新** — admin UI 的變動在 container lifetime 內
    仍生效（只是無法跨 restart），比先前「靜默丟失」好

### 新增 / Added

- **`DEPLOYMENT.md` 疑難排解新段**：
  - `Permission denied writing runtime/ws_auth.json` — 完整診斷 + chown 修復
  - `Cloud firewall blocking 4000 / 4001` — host iptables + cloud ingress 雙層
    說明（Oracle Cloud / AWS / GCP 通則）

### 技術細節 / Technical

- **Tests**：`tests/test_ws_auth.py` 新增 4 個 graceful-degradation 測試
  （seed 失敗 / set_state 失敗 / 一次性 log / rotate 失敗時 in-memory 可用）。
  使用 `monkeypatch` 把 `os.open` 對 `ws_auth.tmp.*` 強制丟 `PermissionError`，
  模擬 UID mismatch 情境不需真的改 host 權限。全部標 `@ws_auth_raw_seed`
  opt out 預設的 disabled-state fixture。737 tests pass（v4.8.1: 733 + 4 new）。
- **Build tooling**：`server/package.json` `build:css` script 在 tailwindcss
  output 後追加 `\n`，避免 pre-commit `end-of-file-fixer` 每次重 build 都
  strip 掉尾行 newline（v4.8.0、v4.8.1 都撞過這個 DX papercut）。

---

## [4.8.1] - 2026-04-20

### 修復 / Fixed

- **`setup.sh init` 在 HTTPS mode 的 HTTP port 提示後靜默退出 (CRITICAL)**：v4.7.1 加入的 port 驗證邏輯有兩個 `set -e` 陷阱：
  1. `_port_in_use` 對**空閒 port** 回傳 1，直接觸發 `set -euo pipefail` 把 script 殺掉（`case $?` 根本沒機會跑）。使用者在 VPS 上看到的 symptom 就是輸入 HTTP port（比方 4080）後 prompt 消失、shell 回傳 exit code 1、沒有錯誤訊息。
  2. `_valid_port` 回傳 2（port 被佔用）也會被 `set -e` 吃掉，使得 occupied-port 的 override 路徑從來都不會被觸發。

  修法：在 `_valid_port` 裡用 `_port_in_use "$n" || _piu=$?` 捕 rc；在呼叫端用 `_valid_port … || _rc=$?` 同樣 idiom。兩個 `set -e` 豁免點都加了註解說明為什麼不能改回 `; case $?`。用 bash 5 + Docker 跑了三種 scenario（free port / in-use port / 非數字）確認修好。

  回報：使用者 VPS（ubuntu、ss 可用）實際重現 — 80/443 被佔用而被 fallback 到 4080，再輸入 4080 時 `_port_in_use 4080` 回 1（free），script 死。

---

## [4.8.0] - 2026-04-20

### 新增 / Added

- **Admin UI WS token toggle**（moderation 區新增 `sec-ws-auth` 區段）：過去要啟用/停用 `4001` 的 shared token 驗證必須改 `.env` 並重啟 container，現在在 admin 頁一鍵切換。開/關、手動填 token、重新產生 token、複製到剪貼簿都直接可用，設定瞬間套用 — existing connections 會被保留（grandfathered），新連線立即依新設定。支援 4 語系（中/英/日/韓）。直播中切換不用踢人，不用重開 server。
- **`runtime/ws_auth.json`**：新的 runtime state 檔，同 `settings.json` / `webhooks.json` / `filter_rules.json` 一樣放在 `server/runtime/`，被 Docker bind-mount、被 `scripts/backup.sh` 備份、被 v4.6.2+ 的 upgrade-safe 機制保護。
- **Secure-by-default 初始化**：首次啟動（runtime 檔不存在）如果環境變數 `WS_REQUIRE_TOKEN` / `WS_AUTH_TOKEN` 都沒設，會自動產生 24-byte urlsafe token 並啟用 token 驗證；管理員之後可在 UI 關閉。這是「fresh install 安全」與「已部署用戶 upgrade 不被靜默改設定」的折衷 — 若 env 明確 set `WS_REQUIRE_TOKEN=false`，就尊重這個決定。
- **Admin routes**：`GET /admin/ws-auth`（讀當前狀態）、`POST /admin/ws-auth`（更新）、`POST /admin/ws-auth/rotate`（重新產生 token）。全部 CSRF 保護、`require_login`、過 `admin` rate limit。

### 改善 / Improved

- **Per-connection auth lookup**：`server/ws/server.py` 的 `_is_authorized()` 不再從啟動時 capture 的 closure 常數讀，而是每次連線呼叫 `ws_auth.get_state()`。admin 改 token 或切換 require_token 不用重啟 server，下一個 WS 連線就吃到新設定。
- **啟動 warning 文字更新**：`startup_warnings.py` 原本提 `WS_REQUIRE_TOKEN is disabled`；現在改為 `WS token auth is disabled`，並提示「flip the admin UI toggle to enable token auth」作為可行的修復路徑。
- **`/overlay` 路由讀 live state**：`routes/main.py` 的 overlay handler 以前讀 `current_app.config["WS_AUTH_TOKEN"]`（啟動時固定），現在讀 `ws_auth.get_state()`，admin 改 token 後新開的 OBS browser source 就拿得到最新值。

### 修復 / Fixed

- **Admin UI auto-handler 衝突**：`wsAuthRequireToggle` 原本會被 `.toggle-checkbox` 全域監聽抓到並誤打到 `/admin/Set` endpoint。初始化時移掉該 class，改由本區段專用 save button 處理。

### 技術細節 / Technical

- **Tests**：`tests/test_ws_auth.py` 新增 21 個測試（seeding 行為、cache 語意、檔案毀損復原、route validation、CSRF、rotate 保持 require_token flag、管理員改完 state 新連線立即吃到）。`conftest.py` 新增 `_isolate_ws_auth` autouse fixture，每測試重置 runtime 檔 + in-memory cache；預設把 state 預先設為 disabled，和 v4.7 系統測試相容，需要觸發 seeding 邏輯的 test 用 `@pytest.mark.ws_auth_raw_seed` opt-out。
- **Validation schema**：`WsAuthSchema` 在 `validation.py` 新增，token 允許 `[A-Za-z0-9._~+/=-]{0,128}`（URL-safe base64 + 常見的 URL-safe 字元），同時用 `@validates_schema` 強制「require_token=True 時 token 必填」。服務層 `set_state()` 也會再 double-check。
- **文件層**：Wiki Admin-Guide / Configuration 下次更新會收錄。DEPLOYMENT.md 的「WS token auth」段也會指向 admin UI 而非 env var。

---

## [4.7.1] - 2026-04-20

### 修復 / Fixed

- **`setup.sh init` port 防呆**：HTTPS mode 分開輸入 HTTP_PORT 與 HTTPS_PORT 時，之前沒檢查兩者是否相同，也沒驗證是否為有效 port 或是否已被佔用。新增 `_valid_port` 驗證迴圈：非數字、超出 1-65535、已被佔用、兩 port 相同都會提示並重問。

### 改善 / Improved

- **`setup.sh init` WS 預設調整**：
  - `Expose WebSocket port 4001 for Danmu Desktop client?` 預設從 N 改為 **Y**（安裝 server 的主要原因就是要跑 overlay，不開等於沒用）
  - `Require a shared token for the WS port?` 預設保持 N（LAN / firewall 保護環境不需要；公網 VPS 可手動啟用）
- **統一安裝文件**：`README.md` 與 `DEPLOYMENT.md` 都把 `./setup.sh init` 列為 canonical 安裝路徑，不再並列多條 manual 流程。降低新用戶決策負擔。

---

## [4.7.0] - 2026-04-20

### 新增 / Added

- **直播模式 / Stream mode toggle**：Admin 頁 hero 右上新增 toggle 開關，開啟後自動折疊 11 個低頻率區段（Themes / Emojis / Stickers / Sounds / Polls / Plugins / Webhooks / Scheduler / Change password / Filters / Advanced），只保留直播中真的會用到的：Live Feed、黑名單、Effects、歷史、Core controls。Hero summary cards 同步縮小。偏好存 `localStorage['danmu-stream-mode']`，reload 後 before-paint 套用不閃爍。i18n 4 語系齊備（中：直播模式、日：配信モード、韓：방송 모드、英：Stream mode）。
- **Legacy runtime-state migration**：`filter_engine.py` 與 `webhook.py` 新增 one-shot 自動搬家邏輯，從舊 default（`server/filter_rules.json`、`server/webhooks.json`）搬到新的 `server/runtime/` 位置。只在使用 default path 時觸發，不影響測試 monkeypatch。

### 改善 / Improved

- **`filter_rules.json` + `webhooks.json` 預設路徑對齊**：跟 v4.6.3 的 `SETTINGS_FILE` / `plugins_state.json` 一致，預設全部改到 `server/runtime/`，backup.sh 一個指令即可涵蓋整組 user state。
- Docker 使用者無感（已經 bind-mount `./server/runtime/`）。非 Docker 直跑的使用者升級後會看到一次性 migration log，原檔保留不刪。

---

## [4.6.5] - 2026-04-20

### 修復 / Fixed

- **`scripts/bump-version.sh` drift self-heal**：腳本先前用 `$CURRENT` 當 sed 匹配模式，若 `package.json` 與 `config.py` 版本已 drift（如 `config.py` 被手動改成別的版本），sed 會 silent no-op 只更新 `package.json`，留下不一致。改為匹配任意 `[0-9]+\.[0-9]+\.[0-9]+` semver pattern，並加上 post-write verification 逐檔確認新版本已寫入。
- **`scripts/bump-version.sh` portability**：`grep -E '^\s*...'` 在 BSD grep（macOS 預設）下不認 `\s`，改為 `[[:space:]]` 與腳本其他地方一致，避免某些環境抓不到當前版本。
- **`scripts/bump-version.sh` awk double separator**：bump 後 CHANGELOG 會產生兩條 `---`，原因是 awk 不消化 `[Unreleased]` 後既存的 separator。現在會吞掉後續空白行與 `---` 再插入新 section，不再疊。

---

## [4.6.4] - 2026-04-20

### 新增 / Added

- **`scripts/bump-version.sh`**：一鍵同步更新 `danmu-desktop/package.json`、`server/config.py`、`CHANGELOG.md` 三處版本號。支援 `DRY_RUN=1` 預覽、版本格式驗證、自動 section 插入。
- **`setup.sh gen-secret`**：新指令，在 `.env` 遺失 `SECRET_KEY` 時一鍵產生 256-bit hex key 並寫入。原本 `setup.sh check` 只會回報錯誤沒指示如何修，現在錯誤訊息直接提示修復指令。

### 改善 / Improved

- `setup.sh check` 偵測 production 無 `SECRET_KEY` 時，錯誤後附上 `./setup.sh gen-secret` 與 `./setup.sh init` 兩種修復路徑。

---

## [4.6.3] - 2026-04-20

### 修復 / Fixed

- **SETTINGS_FILE 預設路徑 `/tmp`**：之前預設是 `tempfile.gettempdir()` 解析為 `/tmp`，macOS 重開機會清空（部分 Linux 發行版亦同），非 Docker 直跑的使用者每次開機都會 silently 丟失設定（顏色 / 透明度 / 速度 / 字型）。改為 `server/runtime/settings.json`，與其他 runtime state 同 dir。
- **插件狀態與使用者插件可持久化**：重構 `PluginManager`，拆開**內建 example 插件**（`server/plugins/`，跟 image 一起升級）與**使用者自訂插件**（`server/user_plugins/`，獨立 mount）。`plugins_state.json` 移到 `server/runtime/`。一次性自動 migration：升級時若偵測到舊位置檔案則複製至新位置。

### 新增 / Added

- **`scripts/backup.sh`**：一鍵備份 runtime / user_plugins / user_fonts / static / .env 成 dated tarball。支援 `BACKUP_SKIP_STATIC=1` 環境變數跳過 bundled static 資源。
- **`server/user_plugins/`**：使用者自訂插件放這裡；gitignored，可獨立 bind-mount。含 `README.md` 說明 SDK 路徑。

### 改善 / Improved

- `docker-compose.yml` 新增 `./server/user_plugins:/app/server/user_plugins` mount；不再 mount `./server/plugins`（避免 shadow bundled example plugins）。
- `DEPLOYMENT.md` persistence table 更新為新的雙 plugin dir 架構 + legacy migration 說明。

---

## [4.6.2] - 2026-04-20

### 修復 / Fixed

- **部署資料遺失 (CRITICAL)**：Docker 容器重建時會遺失使用者的 filter 規則、webhooks、設定、plugins 狀態。修法：加入 `./server/runtime/` 與 `./server/plugins/` bind mounts，透過 `FILTER_RULES_FILE` / `SETTINGS_FILE` / `WEBHOOKS_PATH` env vars 將 runtime 檔案導向持久化目錄。影響：先前的升級流程會 silently reset 全部使用者配置。
- **`webhook.py` 忽略 env var**：`config.py` 宣告 `WEBHOOKS_PATH` 但 `services/webhook.py` 硬寫檔名，env 永遠無效。現改為直接讀 `Config.WEBHOOKS_PATH`（單一設定來源，未設環境變數時回退到 `server/webhooks.json` 預設）。
- **`FILTER_RULES_PATH` → `FILTER_RULES_FILE` 名稱統一**：`config.py` 宣告 `FILTER_RULES_PATH` 但實際使用的 `services/filter_engine.py` 讀 `FILTER_RULES_FILE` env var，兩者名字不一致 config 欄位等於死碼。統一為 `Config.FILTER_RULES_FILE`。
- **無障礙對比不足 / A11y contrast**：61 處使用 `text-slate-500`（對比 3.75:1，僅符合 AA large 非 AA body）與 1 處 `text-slate-600`（對比 2.36:1，全數失敗）全面改為 `text-slate-400`（對比 6.96:1，通過 AA body）。影響：loading / empty-state 訊息、時間戳、metadata 標籤、篩選規則優先級顯示等皆可讀。
- **i18n 漏譯補齊**：`exportJSON`、`recordReplay` 補上 4 語系；韓文 `overlayNone`、`overlayConnected` 從英文改為 "연결 안 됨" / "Overlay: {n}개"。
- **`.env.example` 行內註解 bug**：`WS_ALLOWED_ORIGINS=  # comment` 在 python-dotenv 下會被解析成字串 literal，導致所有 WebSocket overlay 連線被 Origin 檢查擋掉。改成註解獨立一行。
- **`.env.example` 死變數清理**：移除 `EMOJI_DIR` / `PLUGINS_DIR` / `SOUNDS_DIR` / `WS_PUBLIC_PORT`（4 個完全沒程式讀取的假文件）；修正 `FILTER_RULES_PATH` → `FILTER_RULES_FILE` 對齊程式實際使用的名字。

### 新增 / Added

- `docs/perf/baseline-v4.6.1.md` — HTTP payload / latency / font loading strategy 的效能基線
- `DEPLOYMENT.md` 新增「Data persistence」與「Backup & restore」章節（完整 runtime state 檔案對照表、tar 備份指令、升級 / 搬機流程）
- `CONTRIBUTING.md` 新增「設計系統」章節，連結 `DESIGN.md` + tokens 使用規範
- `README.md` 文件索引新增 DESIGN.md / docs/perf / docs/designs / docs/audits 入口

### 改善 / Improved

- `shared/tokens.css` 的 `--color-text-*` tokens 加註 WCAG 對比率值，`--color-text-muted` 明確標註「僅用於 disabled/decorative」

---

## [4.6.1] - 2026-04-20

### 新增 / Added

- **DESIGN.md**：專案設計系統文件，涵蓋品牌定位、色彩、字型、間距、動效、無障礙、語氣 (F-010)
- **`docs/designs/typography-preview-2026-04-20.html`**：字型方向比較頁（4 候選 vs 現況）

### 改善 / Improved

- **四語雙語字型系統建立 (F-010)**：
  - Hero wordmark "Danmu Fire" 改用 **Bebas Neue**（街機跑馬燈感的 display face）
  - 依語系切換 CJK 字型：**Noto Sans TC**（繁中）/ **Noto Sans JP**（日文假名 + 日漢字）/ **Noto Sans KR**（韓文 Hangul）/ **Noto Sans**（Latin）
  - 數字 / 程式碼改用 **JetBrains Mono**
  - 新增 tokens：`--font-display` / `--font-brand` / `--font-ui` / `--font-mono`；`--font-family` 改為 `--font-ui` 的別名以保持回溯相容
  - `i18n.js` 在初始化與切換語系時同步設定 `<html lang="">`，讓 CSS `:lang()` 能自動挑選對應 CJK 字型，避免日文字用繁中 glyph、或 Hangul 完全 fallback 的問題
- **字體載入優化**：新增 `preconnect` 提示與 `display=swap`，減少 FOIT 並加速首次繪製
- **數字對齊**：`.composer-counter` / `.history-dashboard-value` / `.chart-label` 套用 `font-variant-numeric: tabular-nums`
- **Electron client 字型同步**：`danmu-desktop/about.css` 硬寫的 Poppins 改為 Noto Sans TC；`tokens.css` 自 shared 重新同步

---

## [4.6.0] - 2026-04-19

### 新增 / Added

- **品牌統一**：Server 端命名為「Danmu Fire」，Electron client 命名為「Danmu Desktop」；`Config.APP_NAME = "Danmu Fire"` 透過 context_processor 注入模板
- **Danmu Fire 圖示**：新增 `danmu-desktop/assets/icon-fire.svg`（暖色火焰調色盤），複製至 `server/static/`；`scripts/build-icons.sh` 一鍵從 SVG 重新生成所有 PNG / ICO / ICNS
- **About 視窗**：Electron 新增 About 視窗（`about.html`），顯示版本號（IPC `get-app-version`）、描述、GitHub 連結
- **Tray 選單升級**：新增動態連線狀態列（`⊘ Disconnected` / `◐ Connecting…` / `● Connected`）與 About 選項；連線狀態變更時透過 IPC 即時更新
- **主視窗 Fade-in**：新增 `.main-content` CSS fade-in，防止 i18n 初始化前的文字閃爍
- **Admin 儀表板資訊架構重整**：管理頁面重新分組為 Live Control / Moderation / Assets 三大區，新增 hero 區段、chip 快速導覽、sticky 工作流側欄
- **主頁 Composer 重設計**：輸入框與即時預覽改為兩欄 sticky 佈局；滾動時自動收合為更精簡的 pinned 狀態
- **跳轉連結 / Skip-link**：Admin 頁加入鍵盤導覽用的 Skip to main content 連結
- **設計 Token 型別尺度**：新增 `--text-2xs` 至 `--text-3xl`、`--space-1` 至 `--space-8`，4px 網格模組化字級
- **3 份設計稽核報告**：`docs/audits/admin-design-audit-2026-04-11.md`、`design-review-round2-2026-04-17.md`、`design-review-final-2026-04-19.md`

### 改善 / Improved

- **設計 Token 集中化**：`shared/tokens.css` 擴充至 43 個 token，作為唯一設計系統來源；`server/static/css/tokens.css` 同步自 shared；CI 新增 token 同步檢查
- `.env.example` 補齊 `LOGIN_RATE_LIMIT`、`LOGIN_RATE_WINDOW`、`WEBHOOK_TIMEOUT`、`STICKER_MAX_COUNT` 文件
- **顏色系統統一**：清除 11 個 admin JS 模組與 4 個語系 JSON 中的 78 個 violet/purple Tailwind class；移除 45 行 `!important` cascade 覆寫；`tokens.css` 的 sky 為唯一來源
- **標題層級修復**：Admin 區段 H2 從 18px 放大到 24px，卡片 H3 固定 16px，長英文標題在 mobile 自動縮到 20px 避免 3 行折行
- **觸控目標 WCAG 2.5.5**：Effect buttons 由 26-30px 提升至 44×44px；新增全域 `cursor: pointer` 涵蓋 button / summary / label / select
- **深色模式原生控件**：新增 `color-scheme: dark` 讓 scrollbar、date picker、select dropdown 等原生控件符合深色主題
- **Motion 無障礙**：`prefers-reduced-motion: reduce` 支援；移除 range slider 的 `transition: all` 避免 layout 屬性重排
- **圖表 viewport 自適應**：歷史區 stats-chart 24 個 bar 改為 flex 均分，mobile 375px 以下不再溢出

### 修復 / Fixed

- **未登入 /admin/ 錯誤 toast 牆**：`fetchLatestSettings()` 在未認證狀態下不再觸發 `renderControlPanel()`，避免 6 個 401 toast 湧出（FINDING-001）
- **Admin i18n locale 引用過期**：4 個語系檔 (en/zh/ja/ko) 的 emoji/sticker 使用提示不再引用已清除的 violet-300 class

---

## [4.5.0] - 2026-04-07

### 新增 / Added

- Admin 面板新增「佈局模式」設定卡：可設定預設模式（scroll / top_fixed / bottom_fixed / float / rise）及是否允許使用者自選
- 主頁面連線狀態拆分為「伺服器」與「Overlay」兩個指示燈，清楚區分 WebSocket server 連線狀態與 Electron overlay 連線數
- 新增 `GET /overlay_status` API，回傳目前 Electron overlay 連線數量

### 改善 / Improved

- **i18n 系統全面遷移至 i18next**（server 與 Electron client 統一）
  - 翻譯檔獨立為 JSON source-of-truth：`server/static/locales/{lang}/translation.json`、`danmu-desktop/locales/{lang}/translation.json`
  - 新增 `scripts/build-i18n.js`（兩端皆有），從 JSON 自動生成 `i18n.js`
  - 新增 `npm run build:i18n` 指令（`server/` 與 `danmu-desktop/`）
  - 插值保持 `{var}` 格式，現有呼叫端 `.replace("{n}", val)` 完全相容，同時支援新 API `t("key", {n: val})`
- zh locale 大量補齊翻譯：主頁面、管理員頁面、設定卡標籤、黑名單、歷史記錄、密碼變更等約 80 個 key 從英文改為正確中文

### CI/CD

- `test.yml` `js-test` job 新增 i18n 一致性檢查：驗證 `i18n.js` 與 JSON 檔案同步，若過時則 CI 失敗並提示執行 `npm run build:i18n`

## [4.4.0] - 2026-04-05

### 安全修正 / Security

- CodeQL 告警全數修復：移除 startup log 中的明文密碼（`py/clear-text-logging-sensitive-data`）；`overlay.js` 的 img src 與 emoji URL 加入 `new URL()` 協議驗證（`js/xss`、`js/client-side-unvalidated-url-redirection`）；SVG 頭像回應加入 `Content-Security-Policy: default-src 'none'`（`py/reflective-xss`）
- Dependabot 漏洞全清：Electron `^36` → `^41.1.1`（修所有 HIGH use-after-free CVE）；npm overrides 強制 `lodash@^4.18.1`（修 code injection + prototype pollution）與 `@xmldom/xmldom@^0.8.12`（修 XML injection）
- `WS_HOST` 預設值從 `127.0.0.1` 改為 `0.0.0.0`，與 HTTP server 行為一致，Docker 部署不再需要手動指定

### 改善 / Improved

- Docker image 從單階段改為 multi-stage build：779 MB → 222 MB（縮小 72%）。Runtime image 不含 pip、uv、pytest、black 等 dev 工具與測試檔案
- CI：所有 GitHub Actions workflow 加入 `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24=true`，提前遷移至 Node.js 24（deadline 2026-06-02）
- macOS Release artifact glob 修正（`danmu manager` → `Danmu Desktop`），`.dmg` 與 `.zip` 現在正確上傳至 GitHub Releases

### 修正 / Fixed

- Effects editor（admin 面板）開啟時永遠顯示「Network error」：根因為 JS strict mode 下 `if` 區塊內的 `function` 宣告是 block-scoped，對 IIFE 外層不可見。將 `_buildPreviewParams`、`_getPreviewParams`、`_previewEffect`、`_triggerPreviewDebounced` 移至 IIFE scope
- Footer 版本號從硬碼 `v1.0.0` 改為 `{{ app_version }}`，由 `Config.APP_VERSION` 透過 context_processor 注入

### 新增 / Added

- `Config.APP_VERSION`（`server/config.py`）透過 Flask context_processor 注入所有模板，所有頁面的版本號自動同步
- CSP nonce per-request（`g.csp_nonce`）、HSTS opt-in（`HSTS_ENABLED`）、`app_version` 模板注入
- `server/tests/conftest.py` 新增 `_isolate_webhook_store` autouse fixture

### 測試 / Testing

- 測試總數：692（原 347）
- 新增 `test_api_routes.py` CSP/HSTS/security headers 整合測試
- 新增 `test_security.py` webhook store isolation 測試

## [4.1.3] - 2026-03-30

### 安全修正 / Security

- SVG 頭像注入防護：`api.py` 的 `generate_avatar()` 加入 regex 驗證 + `html.escape()`
- Rate limiter / Filter engine 記憶體洩漏修復：定期清理過期條目防止無限增長
- Overlay 登入閘門：設定 WS token 時未登入者自動跳轉 admin
- Jinja2 模板 XSS 修復：`overlay.html` 的 `wsToken` 改用 `|tojson` 過濾器
- Admin 儀表板 `escapeHtml()`：圖表與熱門文字的 `innerHTML` 加入跳脫
- Nginx IP 偽造防護：`X-Forwarded-For` 改用 `$remote_addr`
- Electron child CSP 放寬 `connect-src` 為 `ws: wss:`（支援非 localhost 連線）

### 修正 / Fixed

- Overlay nickname `insertBefore` 錯誤修復（節點未附加到父元素前呼叫）
- 啟動動畫遵守 `enabled` 旗標（`null` 設定不再強制播放）
- `getDisplays` IPC 回傳新增 `size` 與 `primary` 欄位
- OSV-Scanner CI 修復：補上 `actions: read` 權限

### 測試 / Testing

- 新增 15 個 Playwright overlay 渲染整合測試（`test_browser_overlay_render.py`）
- `TestConfig` 明確設定 `WS_AUTH_TOKEN=""`，防止測試間污染

## [4.1.2] - 2026-03-29

### 安全修正 / Security

- 修正所有投票面板 XSS 漏洞：`overlay.js`、`child-ws-script.js`、`admin.js` 的 `innerHTML` 全部改用 DOM API（CodeQL 通過）
- OBS overlay 加入 `poll_update` 訊息處理（與 Electron child window 一致）

### 國際化 / i18n

- 投票系統新增 20 個翻譯鍵（en/zh/ja/ko 四語言完整）
- Admin 投票 toast 訊息改用 `ServerI18n.t()`

## [4.1.1] - 2026-03-28

### 重構 / Refactoring

- `admin.py` 拆分為 16 個 domain sub-modules（路由按功能分離）
- `admin.js` 拆分（2633→1989 行）：提取 `admin-themes.js`（117 行）+ `admin-effects-mgmt.js`（552 行）
- 修復 14 項中優先級程式碼審查問題 (#62)

### 新增 / Added

- E2E CI job（Electron Playwright + `xvfb-run` + `ELECTRON_DISABLE_SANDBOX`）
- 6 個整合測試（webhook CRUD + scheduler lifecycle）
- CI 依賴快取（`actions/cache@v4` for uv venv + npm）

### 改善 / Improved

- `env.example` 改名為 `.env.example`（慣例）+ 更新所有引用
- `.gitignore` 補全（`server/.env`、`webhooks.json`）
- `Dockerfile` 優化（`--no-install-recommends`、OCI LABEL）
- 移除 9 個過期 `docs/superpowers/` 計畫文件（-7,316 行）
- 移除 `serialize-javascript` override（已不在依賴樹中）

## [4.1.0] - 2026-03-27

### 新增 / Added

- 部署整合：HTTPS/WSS（nginx 自簽憑證 + Traefik Let's Encrypt）
- 設計令牌系統（Design tokens）、產品命名統一
- 托盤圖標設計改善

## [4.0.0] - 2026-03-26

### 新增 / Added — 9 大進階功能

- **定時發送** — cron-like 排程器，支援單次/重複/延遲
- **過濾引擎** — 正則規則 + 置換/阻擋/標記動作
- **表情包系統** — 內建 emoji 庫 + `:name:` 語法
- **即時監控** — Live Feed 即時彈幕事件流
- **佈局模式** — scroll / top_fixed / bottom_fixed / float / rise
- **Webhook 整合** — HMAC 簽章 + 外部服務串接
- **暱稱系統** — 匿名 / 自訂暱稱標籤
- **音效系統** — 彈幕觸發音效（本機來源限制）
- **插件系統** — Python 插件熱插拔 + 事件 hooks

### 新增 / Added — 4 大特色功能

- **OBS Browser Source overlay** — 獨立 `/overlay` 頁面，純瀏覽器 JS
- **互動投票** — Admin 建立投票 → 觀眾彈幕投票 → overlay 即時顯示
- **樣式主題包** — YAML 定義（default/neon/retro/cinema），一鍵切換
- **彈幕回放** — JSON timeline 匯出 + canvas 錄製影片

### 新增 / Added — 貼圖彈幕

- StickerService（resolve/list/delete + STICKER_MAX_COUNT）
- Admin 貼圖管理面板 + 上傳/刪除 API
- webp 支援、圖片大小限制、CSP 擴充

### 新增 / Added — 國際化

- Server-side i18n（`ServerI18n`）支援 en / zh / ja / ko
- Admin 面板 + 使用者頁面完整翻譯

### 新增 / Added — 測試

- 347+ 測試（Python 663 + Jest 300+）
- Playwright 瀏覽器測試（admin 20 + fire E2E）
- 系統測試（WS server + asyncio）
- E2E Electron Playwright 自動化

### 安全 / Security

- DoS 防護（WS 連線限制、nginx hardening、容器資源限制）
- Webhook HMAC 簽章驗證
- IPC sender 驗證 + 參數驗證
- CSP meta tag（index.html + child.html + overlay.html）
- Admin 密碼變更 API + bcrypt 雜湊

## [3.2.1] - 2026-03-02

### 安全更新 / Security

- 修復 GitHub CodeQL 告警：
  - `py/clear-text-logging-sensitive-data`（移除密碼明文輸出）
  - `py/stack-trace-exposure`（避免回傳內部例外細節）
  - `js/xss-through-dom`（圖片預覽 URL 增加 protocol/path 安全檢查）
  - `actions/missing-workflow-permissions`（workflow 權限最小化）
- Hardened admin auth defaults:
  - 移除 `ADMIN_PASSWORD` 不安全預設值
  - 啟動時要求至少提供 `ADMIN_PASSWORD` 或 `ADMIN_PASSWORD_HASHED`
  - runtime 密碼 hash 檔案權限調整為 `0600`

### 依賴與告警收斂 / Dependencies & Alerts

- 更新前端 lockfile，修復多個 transitive 漏洞（`minimatch`、`tar`、`glob`、`ajv`、`lodash`、`webpack`）。
- 透過 npm `overrides` 強制 `serialize-javascript@7.0.3`，修復 Dependabot alert `GHSA-5c6j-r48x-rmvq`。
- 移除暫時性忽略設定，改為實際版本修補。

### 文件與流程 / Docs & Process

- 更新 `README.md`、`README-CH.md`、`server/README.md` 的安全設定說明。
- 補充並更新 `security_best_practices_report.md`。
- 調整 OSV scanner workflow，支援 push 與手動觸發以保持安全頁面狀態同步。

## [3.1.0] - 2025-01-XX

### 新增

- **安全性改進**
  - 管理員密碼支援 bcrypt 雜湊（向後相容明文密碼）
  - CORS 配置支援，可設定允許的來源
  - Session Cookie 安全設定（Secure, HttpOnly, SameSite）
  - 輸入驗證使用 marshmallow schema 驗證所有 API 請求
- **監控與可觀測性**
  - 健康檢查端點 (`/health`, `/health/ready`, `/health/live`)
  - 結構化日誌支援（JSON 格式，可透過 `LOG_FORMAT=json` 啟用）
- **效能改進**
  - 靜態資源快取（Cache-Control headers）
  - Supervisor 進程管理配置（可選）
- **開發體驗**
  - Makefile 提供常用操作指令
  - 開發環境 Docker Compose 配置 (`docker-compose.dev.yml`)
  - 密碼雜湊工具腳本 (`server/scripts/hash_password.py`)
  - Docker 構建 GitHub Actions workflow

### 改進

- Docker 容器使用非 root 用戶運行（提升安全性）
- 健康檢查使用專用端點而非根路徑
- 環境變數配置更完整（`.env.example` 更新）

### 技術變更

- 新增依賴：`bcrypt`, `flask-cors`, `marshmallow`
- 輸入驗證統一使用 `server/services/validation.py`
- 日誌系統支援 JSON 格式輸出

## [3.0.0] - 2025-01-XX

### 新增

- 容器化部署支援（Docker 和 Docker Compose）
- 完整的部署文檔 (`DEPLOYMENT.md`)
- 伺服器架構重構（Blueprints、Services、Managers）
- WebSocket 伺服器分離為獨立進程
- CSRF 保護
- 速率限制
- 字型下載授權（簽名 token 含過期時間）
- Pytest 測試框架
- 自託管 CDN 資源（Tailwind、Three.js、Vanta.js）

### 改進

- 伺服器代碼結構化重構
- 安全性大幅提升
- 測試覆蓋率增加

## [2.x.x] - 先前版本

（歷史變更記錄...）
