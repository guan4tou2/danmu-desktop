# Danmu Fire 設計規範

Danmu Fire 讓觀眾用手機把一句話送到活動大螢幕。設計優先順序依現場任務決定：觀眾能送出並理解結果，主持人能在台上控制內容，投影操作員能確認訊息出現在指定螢幕。本文統一三端共用的介面與文案規則；各流程的使用需求、已知落差與驗收情境見[使用需求與操作流程](docs/product/user-flows.md)。

## 畫面與主要動作

| 畫面 | 首要動作 | 配置原則 |
|---|---|---|
| 觀眾頁 `/` | 寫一句話並發送 | 手機鍵盤展開時仍可操作送出列。手機由「樣式」開啟調整面板，寬螢幕可常駐。暱稱可略過，樣式選擇遵守主持人的開放範圍。 |
| 主持人後台 `/admin/` | 確認能否播放、處理眼前的訊息 | 控制台先呈現顯示狀態、場次摘要、即時訊息流。側欄依「活動中」「外觀與素材」「系統」分組，十個入口的對照見[架構文件](docs/ARCHITECTURE.md)。 |
| Electron 控制視窗 | 連接伺服器並選擇目標顯示器 | 把連線測試與送測試彈幕分開。前者驗證連線，後者供操作員確認投影位置與實際呈現。 |
| 桌面投影與 OBS 的 `/overlay` | 讓全場讀到彈幕 | 以遠距可讀性、對比、顯示範圍為優先。待機入場資訊須能從觀眾裝置使用，控制項留在操作端。 |

活動 Logo 先在主持人瀏覽器預覽，按下發佈後才套用到觀眾頁。動畫效果卡的「播到現場」會直接觸發所有已連線的顯示端，與編輯器內的預覽分開。操作入口見[主持人指南](docs/wiki/Host-Guide.md)。

## 狀態與回饋

- 顯示端連線數、播放或待機模式、訊息送達進度各自回答不同問題。對主持人分別顯示，且為每種狀態附上文字。
- 觀眾送出期間保留可編輯的草稿，鎖住重複提交。回應只處理那次送出的文字。待審、排隊、被擋、限流各自說明觀眾是否需要再操作。
- 送達用語依證據決定。伺服器接受、轉送到顯示端、至少一端回報呈現是不同階段。「已送出」與呈現回報的驗收方式見[流程分析](docs/product/user-flows.md)。
- 後台登入過期時就地重新登入、保留路由並更新 CSRF token。連線錯誤說明受影響的範圍，只對有回報的顯示端宣告狀態。
- 清空畫面、封鎖或還原資料等操作明示作用對象與範圍。需要再確認的危險設定放在群組末端。

## 版型與元件

後台採 HTML 與 CSS class 組合。每頁保留一個主要動作，頁首說明只提供完成任務需要的資訊。`.admin-ui-page-actions` 放在 `.admin-ui-page-head` 內。路由切換可能把動作移到頂欄，按鈕須在搬移後仍能接收事件。[後台外框](server/static/js/admin.js)

| 元件 | 使用時機 |
|---|---|
| `.admin-ui-group`、`.admin-ui-group-row` | 相鄰設定合為一組，一列一項。左側標籤與必要說明，右側值或控制項。 |
| `.admin-ui-seg`、`.admin-ui-stepper` | 分別用於互斥選擇、可逐步調整的數值。 |
| `.admin-ui-danger-btn` | 危險操作，標籤點明動作與後果。 |
| 行內提示、狀態列、對話框 | 與單次送出相關的結果留在輸入附近。持續斷線要有持續提示，需要使用者選擇時才中斷操作。 |

## 視覺與可及性

- 共用值由 [shared/tokens.css](shared/tokens.css) 定義。正文採 `--font-ui` 系統字族，數字與技術資訊用 `--font-mono`，品牌字標用 `--font-brand`，展示字體保留給指定展示場景。字級使用 caption、footnote、subhead、body、title、large 等語意 token，讓窄視口覆寫生效。
- 間距採 4px 格與 `--space-*`，圓角使用 `--radius-*`。語意文字選 `--color-ink-*`，訊號底色與邊框選對應表面色。後台面板使用 `--admin-*`。深淺主題都需檢查文字及鍵盤焦點對比。
- 一般文字對比以 4.5:1 為設計目標，手機主要觸控目標以 44 × 44 CSS px 為目標。行動鍵盤、放大字級、長翻譯與鍵盤導覽都應能完成主要動作。
- 對話框開啟時移入焦點，關閉後回到觸發控制項。狀態變動可由輔助技術讀取；保留可見焦點與 reduced-motion 模式。動效優先使用 transform、opacity，明列轉場屬性。
- 網頁後台元件在 [style.css](server/static/css/style.css)，觀眾頁載入抽出的基礎樣式與 [viewer-v2.css](server/static/css/viewer-v2.css)，OBS 使用 [overlay.css](server/static/css/overlay.css)。Electron 控制與投影視窗分別使用 [styles.css](danmu-desktop/styles.css) 與 [child.css](danmu-desktop/child.css)。生成檔隨來源重建，指令見[架構文件](docs/ARCHITECTURE.md)。

## 用語與維護

| 概念 | 主持人 | 觀眾或其他使用情境 |
|---|---|---|
| 顯示訊息的端點 | 顯示層 / Display | 大螢幕；Desktop 指 Electron 應用程式 |
| WS token | 連線密碼 / Connection password | 由操作員於控制端輸入 |
| Fingerprint | 裝置識別 / Device ID | 審核與紀錄使用 |
| Effect、theme、widget | 動畫效果、主題、小工具 | 觀眾調整入口統稱「樣式」 |

按鈕用動詞；錯誤先寫發生什麼，再寫可採取的動作。新增文案同步繁中、英、日、韓四語；快捷鍵說明與綁定共用[快捷鍵定義](server/static/js/admin-shortcuts.js)。

設計決定更新在本文，功能範圍更新在 [FEATURES.md](docs/FEATURES.md)。修改視覺時執行 `make lint-css`，並核對[設計契約測試](server/tests/test_design_contract.py)與[版型測試](danmu-desktop/tests/admin-layout-compact.test.js)。原型、提案及截圖保留其版本背景。
