# TODOS

> 格式：依元件分組，每項標 `**Priority:**`（P0 最高 → P4），完成項移至底部 `## Completed` 並附版本。

## Open

- **三處藥丸元件被當成一般按鈕**（2026-12-23，與 `DESIGN.md`「元件依用途挑選」衝突）：
  `admin-effects-mgmt.js` 的「播到現場」、編輯、刪除，`admin-scheduler.js` 的暫停、恢復、取消，
  `admin-fonts.js` 的啟用與停用。改成按鈕前要在瀏覽器逐狀態截圖比對。
> 2026-11-14 盤點：對照程式碼逐項查證後仍然開放的項目。`docs/plans/`、
> `docs/design-v2-backlog.md`、`.design-sync/specs/README.md` 裡其餘未勾選項
> 多數已實作，只是文件沒更新（見最後一節）。
>
> 2026-11-15：5.12.0 之後各項的現況盤點、建議順序、目標形狀與待拍板的決定，
> 寫在 [docs/plans/2026-11-15-next-steps.md](docs/plans/2026-11-15-next-steps.md)。

### 設計方向（2026-11-14 拍板）

- **合併與摺疊（後續批次）** — 目標是 Linear 官網／Apple 備忘錄等級的乾淨。
  owner 拍板的做法：以合併與摺疊為主，只移除本來就沒作用的東西，真的功能
  一律保留；偏好「加一個選項把分散的功能併成一處」。一頁只留一個主動作，
  頁面看不懂就改版面、不補說明文字。每批附改前改後的控制項對照。
  第一批（場中控制）於 5.6.0、第二批（側欄收斂）於 5.7.0、第三批（封鎖規則
  合一）於 5.10.0、第四批（彈幕樣式合一：顯示層、主題、觀眾頁三處的樣式設定
  → 一頁，每個屬性一個「觀眾可改」開關）於 5.11.0 完成。剩下的批次只能循序做
  （都會改同一份 bundle 與 locale）：
  1. ~~發送上限四組 → 一組數值加「對象」選項~~（5.13.0 完成）；
     匯出與備份 → 一個匯出頁。
  2. 觀眾頁首屏：輸入框與送出鈕目前在視覺權重上排第 6。
  **Priority:** P1
- **系統頁收尾（第二批驗證時發現、不在該批範圍）**
  - `#/about` 與 `#/wcag` 各有兩個外殼同時存在，內容重複渲染一份。
  - 指令面板的「觀眾」目標指不到實際頁面。
  - 收合區塊的 `<summary>` 內有 `sr-only` 文字，讀屏會唸兩次標題。
  - Webhook 區塊摘要寫「失敗 0」，同一區塊內的列卻標 ✗8，兩個數字來源不同。
  - 手機版導覽的項目名稱與側欄用字不一致。
  - 分頁在背景時後台仍照常輪詢。
  **Priority:** P3
- **清混語** — logo／品牌字樣用英文，其餘介面文字一律走 i18n、同一畫面不混語。
  「EN · 中文」雙語標籤與混在中文裡的大寫英文 token 全部清掉（推翻 2026-08-09
  的 monolabel 決議）。**Priority:** P1
- **Extensions 頁三張「即將支援」卡**（Discord Bridge／OBS Plugin／Bookmarklet，
  `admin-extensions.js`）— 沒有實作的空殼，減法的首批候選。**Priority:** P1

### UI/UX 稽核待修（2026-11-14 實機稽核）

- **紀錄頁的場次與主持人開的場次是兩套**，進行中的場次顯示 0 則。合併前
  要先查清楚兩套各存了什麼。**Priority:** P2
- **後台對觀眾頁的描述與實際不符**（字數上限、語言切換、字級選項）。
  **Priority:** P2
- **控制台的「每分鐘高峰」其實是每小時的最大值** — `admin-dashboard.js` 取的是
  `/admin/stats/hourly` 的小時桶；標籤與數字對不上。其餘三格已於 2026-11-19 修正。
  **Priority:** P3
- **控制台自己的請求量仍然偏高** — 載入一次約 120 個請求；停在控制台時
  2026-11-19 實測約 81 個／分（訊息流每 1.5 秒 39、顯示狀態兩支每 5 秒 24、
  待審數量 12、場次 6），預設上限 300／分。其他頁面已降到約 10 個／分，背景
  分頁不抓訊息流與待審數量（原本每頁約 60、控制台約 137）。
  要再降得把這幾支輪詢合成一支或改成伺服器推送。
  2026-12-22：顯示狀態兩支已改成「有推送就不輪詢」——顯示層頁的 SSE 連著時
  `/admin/broadcast/status` 只做 30 秒保底，控制台卡片 35 秒內收過
  `admin-overlay-state` 就不抓 `/overlay_status`。實測停在控制台 60 秒：81 → 62 個
  （訊息流 40、待審 12、場次 6、顯示狀態 3、統計 1）。
  剩下的大頭是訊息流每 1.5 秒一次，要改成伺服器推送。**Priority:** P3
- **入場網址在容器內偵測不到區網位址** — 用 Docker 部署、又在同一台機器以
  localhost 開後台時：`TRUSTED_HOSTS` 有列這台機器的 IP 就會採用；只有預設的
  `localhost,127.0.0.1`、或列的是網域名稱時，只能顯示「觀眾連不到這個網址」
  的警示。要不要加一個選填的 `PUBLIC_URL` 設定待決定。**Priority:** P3
- **桌面客戶端的待機畫面連本機時仍印 localhost** — 顯示端連線位址填 127.0.0.1
  或 localhost 時，待機畫面的 QR 就是那個位址（伺服器端的後台與 `/overlay` 已
  修）。目前的解法是連線時直接填區網位址。要自動帶出正確位址，得由伺服器透過
  顯示端已經建立的連線把入場網址告訴它（伺服器才知道 `TRUSTED_HOSTS` 認哪些
  位址）；由客戶端自己去探測伺服器行不通——自簽憑證下得關掉憑證驗證才探得到，
  2026-11-19 試過這個做法，被 CodeQL 擋下後撤回（commit `accc5a5` 有當時的
  實作）。**Priority:** P2
- **別人成功登入不會通知** — 為了讓通知鈴歸得了零，登入與登出成功
  不再算通知。後台只有一組密碼，分不出是不是主持人自己；要區分得先在稽核紀錄
  裡留下可比對的來源（例如這個 session 自己的識別）。**Priority:** P3
- **「改為遮罩模式」與「封鎖」做的事幾乎一樣** — 前者建立擋下該裝置的規則、
  後者建立可設期限的封鎖；兩顆按鈕該不該併成一顆待 owner 決定。**Priority:** P3
- **七個確認框的等級待決** — 重新產生 Fire token、重設連線密碼、移除黑名單
  關鍵字、刪除草稿題目、子集化字型等，目前預設焦點在確認鍵。**Priority:** P3
- **訊息流的來源標籤被樣式轉成全大寫**（`SLIDO`）；品牌名應照原樣顯示。
  **Priority:** P4
- 完整清單 25 項見稽核報告（未入庫）；上面只列尚未處理且已確認的。

### Slido 整合

- **需審核的提問未以真實活動驗證** — 核准時的事件與時間欄位仍是從 Slido
  網頁程式碼推得的。正式活動若開審核，使用前先測一次。**Priority:** P2
- **長時間運作未驗證** — Chrome 回收閒置的背景程式後的狀態還原只有單元
  測試。**Priority:** P2
- **按讚、回覆、刪除的串流事件**是否會被誤判成新提問，未驗證。
  **Priority:** P3
- **備份檔內含明文 Fire token** — token 現在能略過 captcha 與限流，敏感度
  比以前高。**Priority:** P3

### Server

- **被規則擋下時，回給觀眾的訊息帶著規則的寫法** — 封鎖字是通用提示，regex 與
  關鍵字規則則會把 pattern 原文放進錯誤訊息。要不要一律改成通用提示待 owner
  決定。**Priority:** P3
- **比對逾時的規則在後台看不出來** — 一條規則在時間上限內比不完時，訊息會照
  規則的動作處理並記進命中紀錄，但清單上沒有標示「這條規則曾經比不完」，只有
  伺服器日誌指得出是哪一條。**Priority:** P3
- **彈幕樣式頁的後續項目**（5.11.0 複核時列為合併後處理）
  - 排程的每則訊息一定帶顏色選擇器的值，所以吃不到主題顏色（字型會）。要讓
    排程跟著主題走，顏色欄得能留空。
  - `/get_settings` 失敗時樣式表畫成「全部鎖定」，沒有錯誤狀態（既有）。
  - 主題清單載入前就點描邊／陰影，更新會打到預設主題而不是使用中的那個。
  - 刪掉自訂主題後它的字型／顏色覆寫還留著，同名再建時會帶回來（既有）。
  - 部署在子路徑時，排程補上的字型網址可能少了前綴（未實測）。
  - 瀏覽器測試之間有狀態殘留：效果總開關、速度值、小工具用完沒有復原；
    顏色開關的復原靠固定等待 500ms。目前不會造成失敗，換順序或單獨重跑可能會。
  - `scripts/css-cascade-check.py` 沒有接進 CI。
  **Priority:** P3
- **封鎖規則的後續項目**（5.10.0 複核時列為合併後處理）
  - 快捷封鎖遇到「啟用中的限時或本場次封鎖字」時不會升級成永久，場次結束
    後那個字就放行；遇到停用中的則會改成永久。兩種情況應該一致。
  - 儲存一條規則後、清單重新整理回來之前的極短空檔，打開同一條編輯會載入
    儲存前的值（只在兩次清單請求以相反順序回來時發生）。
  - 還原備份後、重啟之前若先結束場次，備份帶回來的本場次規則會被清掉；
    還原結果已提示要重啟，預覽頁可以再講清楚一點。
  - 場次狀態檔損毀時視為沒有場次，本場次規則不會被載入，下一次寫檔後消失。
  - 不合法的替換字串（反向參照不存在的群組）新增時不檢查，存進去後每則
    命中的訊息都會出錯（5.8 就是這樣）。
  - 轉換前的規則檔副本寫不成時，之後第一次改動規則仍會把新格式寫回檔案，
    那時降版就沒有舊檔可還原。
  - 頁面開著時場次才開始或結束，期限選單不會跟著更新。
  **Priority:** P2
- **封鎖字的命中不寫進命中紀錄** — 沿用舊行為；要記錄會讓通知計數變多，
  待 owner 決定。**Priority:** P3
- **格式不合的請求回 500 而不是 400** — 公開端點收到巢狀很深的 JSON、或特效
  的整數參數是 `inf`／超大指數時，例外沒有被攔下。內容已受請求大小上限限制，
  影響只有回應碼與紀錄雜訊。**Priority:** P3
- **外部圖片只接受 https** — 區網內的 http 圖床放不進「允許的網站」；要不要
  對私有位址開放 http 待 owner 決定。**Priority:** P3
- **安裝程式碼前再確認一次身分** — 外掛上傳與含外掛檔的備份還原，目前只要後台已
  登入就能做（5.9.1 起預設開啟，`ALLOW_PLUGIN_UPLOAD=false` 可鎖定）。是否在這兩個
  動作前要求再輸入一次密碼，待 owner 決定。**Priority:** P2
- **安全審查（2026-11-14）的後續項目** — 第一優先（公開端點的輸入上限、觀眾
  圖片設定、連線驗證預設）已於 5.8.0 處理；第三優先（外掛上傳開關、備份的
  憑證處理、Webhook 目的地、憑證檔寫入）已於 5.9.0 處理；其餘項目的明細不入庫，由 owner
  排程。**Priority:** P1
- **觀眾頁主題後端持久化**（顏色／Logo／字型）— 目前只存 localStorage，換裝置
  就沒了；UI 有如實標示。**Priority:** P2
- **手動輸入的預檢（F9）** — regex 規則、Webhook URL 輸錯就直接寫入，沒有草稿
  或 server 端 dry-run。**Priority:** P2
- **瀏覽器測試的時序問題治本** — 目前靠 retry 與等待；5.6.0 修掉其中一個
  根因（色票無效狀態重繪後消失），其餘尚未逐一追。**Priority:** P2
- **全域 undo（F12）** — 只有個別模組有撤銷，沒有共用 action log。注意
  `docs/FEATURES.md` 把設定與規則的 undo 列為 non-feature，兩者衝突，要先決定
  做不做。**Priority:** P3
- **其餘 `except Exception` 稽核** — 14 處直接 `pass` 的已於 5.5.0 補上 log；
  其餘九十幾處有內容的還沒逐一看過。**Priority:** P3
- **觀眾頁聚合輪詢端點** — overlay 狀態與投票狀態各自輪詢；獨立的效能專案。
  **Priority:** P3
- **顯示頁「內容限制」卡的行內編輯器** — 目前唯讀，等 `SettingUpdateSchema`
  擴充（`admin-display.js` 的 BE TODO）。**Priority:** P4

### Admin 前端

- **觀眾圖片設定的收尾**（5.8.0 加入設定時留下的）
  - 觀眾頁輸入框的即時預覽不知道後台設定，仍會預覽外部圖片，送出後才被擋。
  - 回放時，5.8.0 之前收下、已帶圖片標示的外部圖片紀錄仍會顯示成圖片。
  - 桌面版主視窗的「測試彈幕」打圖片網址只會顯示文字。
  **Priority:** P3
- **路由容器同步仍會被無關的 DOM 更新觸發** — 自我觸發的迴圈已於 5.8.0 修掉
  （穩定後 0 次）；但 MutationObserver 監看整個主內容區，計時器或輪詢每改
  一次文字就同步一次（實測每秒約 1 次）。可縮小監看範圍到「新增 section」。
  **Priority:** P4
- **IA v7 收尾** — S3 版型模板（S4 清路由別名已在 5.15.2 完成）。**Priority:** P3
- **伺服器測試不能用 pytest-xdist 平行跑**（2026-12-22 實測，不再當成優化項目）：
  `app.py` 匯入時就 `monkey.patch_all()`，execnet 與 worker 溝通的執行緒被換成
  gevent 的等待後永遠醒不來——預設模式 `LoopExit`、`main_thread_only` 開跑即崩、
  `execmodel=gevent` 超過 10 分鐘沒有結果。要平行得先把 gevent 改成只在正式啟動
  時才 patch，牽動 WS 與排程測試，不划算：CI 已用「瀏覽器測試另一個工作」降到約 6 分鐘。
- **`style.css` 無法只靠搬移做到依頁面分組**（2026-12-22 實測，不再當成重整項目）：
  逐條比對「同屬性、同重要度、同特異度、可能命中同一元素」的規則對（已排除
  頁面互斥、後台／觀眾頁文件互斥、屬性與簡寫的誤判），仍有 2,058 組一旦換序
  就會換掉勝出的宣告——多半是真的，例如頁面根元素同時帶頁面 class 與共用的
  `hud-page-stack`，目前靠共用規則寫在後面勝出。在這些限制下排序會碎成 108 段，
  比現況的 104 段更亂。要真正分頁，得逐條改寫衝突規則（改特異度或併宣告），
  那是會動畫面的設計工作，要逐頁截圖比對。**Priority:** P4
- **疑似死 CSS**：`admin-err*`、`admin-shell*`、`admin-sidebar*` 在任何 JS／模板都
  找不到使用處。刪之前照清死 CSS 的四道防線再確認一次（動態組名）。**Priority:** P4
- 已評估、決定不做（2026-12-22）：
  - `admin.bundle.js` 依路由切片：gzip 後 195 KB，V8 編譯約 7 ms，後台
    DOMContentLoaded 23 ms；只有主持人一人在用，切片最多省幾毫秒，卻要讓 71 個
    依載入順序互相依賴的模組改成延遲載入。
  - 拆觀眾頁 `main.js`（2,918 行）：整支是一個閉包，各區段互相讀寫共用的可變
    狀態（`_sendPending`、`_cooldownEnd`、`currentSettings`…，連線區段就依賴其他
    六個區段），拆檔等於把數百處引用改成共用物件，風險落在活動現場每支手機上。

### 發行與驗證

- **Windows／Linux 實機驗收矩陣**（#197）— 三平台都有打包，只有 Mac 做過完整
  實機流程。**Priority:** P2
- **deepmerge 忽略到期檢查** — `osv-scanner.toml` 的例外 2027-02-14 到期，到期
  前確認 jest 上游是否已換掉它。2026-12-22 查過：最新的 jest-config 30.5.2 仍依賴
  `deepmerge ^4.3.1`。**Priority:** P3
- Mac 的 Developer ID 簽署與公證（#194）**決定不做**，維持 ad-hoc 簽章與手動
  更新。

### 文件

- **標為歷史或更新** — `docs/engineering-plan-2026-05-04.md`、
  `docs/backend-prep-2026-05-04.md`（描述的缺口都已補上）、
  `docs/designs/color-system-v2-proposal.md`（Phase 1／2 已合併，仍寫待決策）、
  `docs/releases/release-readiness-5.1.0.md`、`docs/IMPROVEMENTS.md`；
  `docs/FEATURES.md` 停在 v5.0.0。**Priority:** P3
- **過期註解** — `admin-message-drawer.js:241`（monolabel 決議待決）、
  `track-manager.js:30`（maxTracks 未接線）。**Priority:** P4

## Completed

### Slido 提問變彈幕 — done 2026-11-14（v5.6.0）
查證後確認 server 端直接取 Slido 不可行（無公開 API、讀提問要走 Slido 自家
的參與者登入、代碼查詢有 captcha），改為強化既有的 Chrome 擴充功能並內建
下載。新舊提問以「開頁那一刻的 Slido 伺服器時間」為固定起算點判斷；匿名
提問不帶識別碼。三輪獨立審查修掉非 ASCII token 造成 500、來源標頭可偽造、
無效 token 耗光觀眾限流額度等問題。以真實活動錄到的格式做成測試資料，並
在真的 Chrome 上端到端驗證（提問 → 擴充功能 → 伺服器 → 顯示端畫面）。

### 合併與摺疊第三批：封鎖規則合一 — done 2026-11-15（v5.10.0）
封鎖字、臨時規則、規則庫併成一個清單與一個輸入框，每條規則選命中方式、
動作、期限；儲存合併到 `filter_rules.json`（封鎖字原本只在記憶體、重啟即
清空）。比對仍分兩段以維持行為，等價測試把 5.8 的引擎凍結下來逐筆比對。
owner 決定把舊的「關鍵字＋封鎖」規則統一成封鎖字，七項行為差異各有測試。
「場次結束後清除」原本只是說明文字，這次做成真的功能。正則的編譯與比對
集中到一個模組。排除生成物與測試約 +1300／−1330 行。

### 合併與摺疊第二批：側欄收斂 — done 2026-11-14（v5.7.0）
安全、備份、擴充併進系統頁，側欄 14 → 11 列；外掛、API 金鑰、Webhook、
排程收進擴充分頁的收合區塊，導覽最多兩層。所有舊網址仍解析到對應分頁與
區塊，路由解析抽成 `AdminRouter.resolve(hash)`。改前改後控制項盤點逐頁
相同（安全 25、備份 20、Webhook 19、外掛 21、API 金鑰 9、排程 12）。
三輪修正：整頁載入的深層連結會丟掉區塊、`requestAnimationFrame` 不觸發時
頁面空白。推翻了 IA v8 把安全獨立成一列的決定。

### 合併與摺疊第一批：場中控制 — done 2026-11-14（v5.6.0）
顯示層頁的暫停與清空移到首屏，約 70 個外觀控制項原樣收進收合區；控制台、
顯示層頁、快速鍵、指令面板共用同一份顯示控制；危險確認框預設焦點在取消。
兩輪瀏覽器獨立驗證。排除生成物淨減約 330 行。路由冒煙測試的量測改為把
「已渲染但預設收合」的內容算進去，之後摺疊其他頁不會再誤報空白頁。

### Server JavaScript 單元測試環境 — done 2026-10-15（v5.4.1）
獨立 Jest/jsdom harness、鎖定的 server/package-lock.json 與 CI test:js。
13 案涵蓋 HudConfirm 取消／焦點循環／textarea Enter／堆疊與文字安全，
以及 breadcrumb alias／分頁／翻譯。另以真實瀏覽器驗證鍵盤原生操作，
修正 Enter 在「取消」或 textarea 上誤觸確認的缺陷。

### 磨光三項（P4）— done 2026-08-09
① F-108：效果庫 YAML 側欄 RELOAD/EDIT 初始 disabled、首次選卡解鎖
（雙態實測）。② 分段雙軌拍板「刻意取捨」：.admin-ui-tab=資料濾鏡、
.admin-tabs-strip=區塊導航——合併會讓濾資料與導頁面長一樣，決議落在
style.css 註解。③ 36 處 admin-ui-page-title div→h2＋UA margin 歸零
（style.css 蓋、hud.css 免 rebuild）；現況 dedup 讓可見標題由頂欄 h1
承擔、hidden 頭不進 AX tree——h2 是正確語意與未來保險，非即時 SR
增益（誠實記錄）。順帶挖出 D-4 盲點：\u 轉義中文 41 處（所有 CJK
grep 皆不可見）一併遷移；decode 重寫吃掉 regex 反斜線的事故已逐位元
復原並與 HEAD 比對。


### 「EN · 中文」雙語 monolabel pattern — done 2026-08-09（決策＋執行）
拍板：zh 半 t() 化（caps EN token 保留為設計語言）——與 D-4 期間 kicker/
行內字串的既行規則歸一，zh 視覺零變化、en/ja/ko 拼布歸零；「雙語對＝
品牌」否決（識別在 caps token 不在混語）。32 keys ×4 語、28 處接線
（backup ×9、poll-deepdive ×4、fonts ×4、notifications ×4、
message-drawer ×3、extensions ×3、session-detail ×3、assets/sounds ×1）。


### D-4：admin 模組硬編中文全數遷移 — done 2026-08-09（31 批）
~40 模組、~1,900 keys ×4 語（zh/en/ja/ko）分 31 批收官，全數 CI 綠＋
部署驗證。配方與教訓封存在各批 commit 訊息（36b5ec2 起）：fragment-first
派工＋三道獨立驗證（四語齊全／key 雙向吻合／zh 對 HEAD 逐字）、lazy
labelKey（頂層常數陷阱）、{var} 插值、live span 當變數、後端契約字面
（「匿名」/action 白名單/theme slug）比對保留顯示 t() 化、瀏覽器測試
locale 釘 zh-TW 前置解鎖（3e2715a）。**槓桿最高一擊**：側欄 25 個
adminNav* 譯文在 locale 躺了整個專案週期——i18n 的 data-i18n 掃描跑在
shell 注入前，一行冪等 updateUI() 補掃了案（3289283）。刻意保留類：
ROUTE_META 活 fallback、語言自名、EN·中文 monolabel（P3 待決）、
CHANGELOG 版本史、開發標記。遺留小工：後端 EVENT_CATALOG 補 ja/ko、
toLocaleString("zh-TW") 統一。


### viewer 頁 browser test 套件 — done 2026-07-29（a119f7d）
`test_browser_viewer.py` 11 案例：sendbar 離線/滿載狀態列、投票「✓ 已投出」、
重連 toast、blur-on-send、色票 aria-label i18n；建套件當下順帶修掉它抓到的
三個 bug（#160）。已納入 `test_browser_isolated.py` 隔離跑法。

### 軟鍵盤 toast/橫幅定位碰撞 — done 2026-07-29
`main.js` 的 visualViewport handler 把 keyboardOffset 發布成
`--viewer-kb-offset`；重連 toast 與離線橫幅 `bottom` 吃該變數（admin 無人
設定、fallback 0 = 原行為）。

### 載入態換 AdminSkeletons（D-6 尾項）— done 2026-07-29
AdminSkeletons 新增 `html()` 序列化入口（模板字串脈絡用）；
scheduler / admin-display ×2 / webhooks ×2 / stickers 六處「載入中…」
全數換成骨架。C 類 row/inline 級佔位維持刻意保留。


### 空狀態/載入態歸一（D-6 批次一＋二）— done 2026-07-28/29（v5.4.0 後）
17 處自造空狀態全數收斂到共用 AdminEmpty（modbans/webhooks/widgets 順帶
獲得首次使用 CTA）、48 條死 CSS 清除、polls 的 [PLACEHOLDER] chip 與
配額表歸零。C 類 row/inline 級佔位為刻意保留。

### 間距刻度二選一並寫進 lint（D-1）— done 2026-07-28（v5.4.0 後）
拍板 4px 格為唯一刻度；六個 CSS 檔 939 個 4n+2/奇數值以 half-down snap；
0/1/2px 為髮絲例外（`--space-05` 入 token）；`check-css-tokens.mjs` 新增
offGrid ratchet、九檔歸零起算。golden master 驗證零非預期差異。

### 色彩命名空間殘項二拍（D-2 續）— done 2026-07-28（v5.4.0 後）
拍板 admin-bg/raised/line 統一到 hud 側；`--admin-*` 七顆全數成為純 alias，
深色階梯收斂為 #050912 → #0c1424 → #182239 單一套。

### 頁首 shell 與按鈕階層收回原語（D-5/D-7）— done 2026-07-28（v5.4.0 後）
ratelimit 頁首 clone 收回原語、fonts/viewer-theme 補標準頁首、八頁補 note、
filters/fonts 刪除鈕進 danger 階層、onboarding 與 display 的私有按鈕階層
拆除。`admin-empty__btn` CTA 尺寸為刻意層級，記錄為保留。

### 合併三套色彩 token 命名空間（D-2 主體）— done 2026-07-28（v5.4.0 後）
拍板：次要文字統一 slate-400（muted := secondary，回歸 muted 的
decorative-only 設計意圖）、面板底統一 #0c1424（admin-panel := hud-bg1）；
`--admin-text/text-strong/text-dim` 降為 color 層純 alias；`.admin-body`
的反向 remap 拆除。殘項見上方 P3 條目。
