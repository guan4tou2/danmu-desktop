# 專案文件索引

第一次架設請從[快速開始](wiki/Quick-Start.md)進入。準備上台請先做[投影試送](wiki/Display.md)。要改程式，從[開發環境](../CONTRIBUTING.md)與[顯示端開發指南](DEVELOPMENT.md)開始。

[中文 README](../README-CH.md) · [English README](../README.md) · [Wiki 首頁](wiki/Home.md)

## 依工作找文件

| 我想做什麼 | 從哪裡開始 |
|---|---|
| 辦活動、投影、邀請觀眾 | [快速開始](wiki/Quick-Start.md) · [主持人指南](wiki/Host-Guide.md) · [投影與彈幕位置](wiki/Display.md) · [觀眾指南](wiki/Audience.md) · [常見問題](wiki/FAQ.md) |
| 調整選位、排查畫面卡頓或量記憶體 | [顯示端開發與驗證](DEVELOPMENT.md) · [本機量測紀錄](perf/2026-12-13-display.md) |
| 分析角色需求、操作步驟或 UX 問題 | [使用需求與操作流程](product/user-flows.md) |
| 查某個後端操作有沒有按鈕、設定存在哪裡 | [後端能力與前端入口對照](product/backend-ui-coverage.md) |
| 查功能邊界、後台路由、資料保存 | [功能清單](FEATURES.md) · [架構與目錄](ARCHITECTURE.md) |
| 設計或審查畫面、狀態、用語 | [DESIGN.md](../DESIGN.md) |
| 部署、設定 HTTPS、維運 | [部署指南](../DEPLOYMENT.md) · [後端說明](../server/README.md) |
| 開發、測試、整合 | [貢獻指南](../CONTRIBUTING.md) · [插件指南](../server/PLUGIN_GUIDE.md) · [Slido 擴充功能](../slido-extension/README.md) |
| 查某項改動是否已發行、還有哪些待辦 | [CHANGELOG](../CHANGELOG.md) · [TODOS](../TODOS.md) |

## 文件放在哪裡

| 位置 | 收錄內容 | 維護方式 |
|---|---|---|
| 根目錄 | 雙語 README、設計規範、部署、貢獻、版本紀錄、待辦 | 保持對外入口穩定。跨端 UI 規則統一更新在 DESIGN.md。 |
| [product/](product/user-flows.md) | 使用情境、跨角色流程、UX 分析與驗收 | 描述現況時指到程式或手冊，建議另列。 |
| [wiki/](wiki/Home.md) | 面向主持人與觀眾的圖文操作手冊 | 保留 GitHub Wiki 的頁名、側欄與圖片結構。Wiki 內部連結使用頁名，在儲存庫閱讀可用上表的直接連結。 |
| [ARCHITECTURE.md](ARCHITECTURE.md)、[FEATURES.md](FEATURES.md) | 程式目錄、訊息流、功能與產品邊界 | 行為變更時更新對應章節。 |
| [plans/](plans/) | 有日期的實作規劃與待決事項 | 記錄適用版本及進度；已發行項目以版本紀錄查證。 |
| [designs/](designs/README.md)、[設計交接稿](../.design-sync/specs/README.md) | 原型、視覺提案、交接與決策背景 | 保留當時語境；採用的規則寫回 DESIGN.md。 |
| [audits/](audits/)、[perf/](perf/)、[releases/](releases/) | 稽核報告、效能基準、發版驗證 | 保留日期、版本與驗證條件。 |
| [archive/](archive/)、[superpowers/](superpowers/) | 舊版整理紀錄、早期規格與計畫 | 供追溯，現行說明回到上方任務入口。 |
| [agent-ops/](agent-ops/README.md) | 本專案的代理協作與維護流程 | 涉及產品介面時連到共用設計規範。 |

### 保留原路徑的歷史文件

五月的[後端盤點](backend-prep-2026-05-04.md)、[工程計畫](engineering-plan-2026-05-04.md)、[設計 v2 待辦](design-v2-backlog.md)以及[早期改善紀錄](IMPROVEMENTS.md)仍供舊引用查閱。目前追蹤中的工作見 [TODOS](../TODOS.md) 與[後續工作規劃](plans/2026-11-15-next-steps.md)。

已歸位的歷史文件包括[色彩提案](designs/color-system-v2-proposal.md)、[5.1.0 發版檢查](releases/release-readiness-5.1.0.md)及[HTTPS 部署稽核](audits/pentest_dynamic_https_2026-03-07.md)。
