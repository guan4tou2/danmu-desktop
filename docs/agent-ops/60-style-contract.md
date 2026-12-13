# 前端設計與驗收

先從 [DESIGN.md](../../DESIGN.md) 的使用流程確認誰在什麼裝置上操作、要完成什麼、如何看出成功。共用版型、文案、可及性與驗證指令以該檔為準，修改共用規則時直接更新該檔。介面禁令見 [CLAUDE.md](../../CLAUDE.md#硬規則)。

## 1. 拆解視覺參考

先找專案內相同操作的畫面。新畫面或改版可從 [Inspora](https://www.inspora.design/) 找視覺方向、從 [Uizze](https://uizze.com/) 找相似操作。對照字級、間距、版面、元件狀態與動態，說清楚要採用哪個細節、能解決什麼問題。需要重現互動時可用 [extract-taste](https://github.com/ibelick/skills/tree/main/skills/extract-taste) 在獨立畫布試做。

## 2. 接回現有元件

先查 [shared/tokens.css](../../shared/tokens.css) 和同頁元件。後台設定沿用 `.admin-ui-group-row` 等既有結構。控制台的顯示開關、場次統計和即時訊息流各有用途，保留各自適合的呈現方式。

缺少合適元件時，查閱實際程式碼與授權。基礎互動可參考 [shadcn/ui](https://ui.shadcn.com/)，區塊看 [Beautiful UI](https://www.beautifului.dev/)、[beUI](https://beui.dev/) 或 [Rare UI](https://rareui.com/)，儀表板與完整畫面看 [Panelo](https://www.paneloui.com/) 或 [Affect UI](https://www.affectui.com/)，微互動看 [Transitions](https://transitions.dev/)。將需要的行為接到既有 HTML、CSS、JavaScript、四語文案及實際 API，避免為單一範例引入新的框架。

## 3. 檢查設計與互動

逐項核對介面禁令。依任務選用以下參考，技能只在明確要求且可用時載入。

- 用 [taste-skill](https://github.com/Leonxlnx/taste-skill) 對照參考與實作，依 [Impeccable](https://github.com/pbakaus/impeccable) 檢查主次、重複資訊及無用途的裝飾。
- 依 [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) 檢查內外圓角是否同心、圖文是否視覺對齊、即時數字是否等寬。依 [Emil Kowalski 的技能](https://github.com/emilkowalski/skills) 檢查動效時機與中斷行為。
- 依 [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) 用鍵盤走完主要操作，檢查焦點環、對話框關閉後的焦點位置與觸控範圍。

## 4. 在真實瀏覽器或 Electron 驗收

依 [Polish Your Product](https://aiforui.dev/polish) 的順序走完受影響的操作。使用隔離測試場次，避免把測試訊息送到活動現場。

1. 用最長翻譯、無斷點長字串、空資料與大量訊息測試。涵蓋初始、載入、空白、成功、失敗和重試等適用狀態，核對 API 或 WebSocket 回應與畫面說法。
2. 在慢速載入、圖片出現和按下按鈕時觀察版面，確認控制項沒有移位。用連續影格或錄影檢查短暫跳動。
3. 網頁實測桌面與手機寬度，檢查深淺主題、觸控、捲動和鍵盤遮擋。投影改用目標解析度，Electron 則檢查受影響的視窗。
4. 反覆開關、快速操作並啟用減少動態效果，確認動畫可中斷、焦點可見且狀態正確。
5. 每個受影響的狀態都截圖檢視。修正截斷、溢位、錯位或回饋不清後，以相同資料與視口重測、重截。交付時附截圖位置、實測結果與未覆蓋項目，區分模擬視口和實機。

查舊版原型與設定列範例可參考[2026 年 9 月快照](../archive/admin-style-contract-2026-09.md)。
