"""封鎖規則：後台「封鎖字」頁上那一份清單的唯一儲存與比對引擎。

每條規則有三個選項——命中方式（``type``）、動作（``action``）、期限（``lifetime``）：

    type        word / keyword / regex / replace / rate_limit / fingerprint
    action      block / replace / allow / review
    lifetime    permanent（永久）/ session（到本場次結束）/ timed（到 expires_at）

比對分兩段，順序沿用合併之前的行為（routes/api.py 的 /fire 依序呼叫）：

1. ``check()``：word 以外的規則，依 priority 由小到大、同值依加入順序，第一條命中的
   決定結果。命中會記進 filter_events（命中紀錄）。
2. ``match_word()``：word 規則（封鎖字），依加入順序，第一個出現在文字裡的字。
   這一段就是原本的字串黑名單：不分大小寫的「包含」、被擋時觀眾看到
   「Content contains blocked keywords」、紀錄的 ``blocked_by`` 是那個字本身、
   不寫進命中紀錄；而且它在第 1 段之後才跑——第 1 段的「放行」擋不住它，
   「替換」之後比對的是替換過的文字。

「關鍵字＋封鎖」只有一種：word。5.8 以前過濾規則裡的 keyword＋block 走的是第 1 段，
觀眾看到的訊息、紀錄的 blocked_by、與放行規則的先後都和黑名單不同；畫面上兩者長得
一樣，所以讀檔時一律轉成 word（2026-11-14 擁有者拍板統一）。keyword 只剩搭配放行與
送審。轉換後的差異列在 tests/test_block_rules.py 的「keyword＋block 轉成封鎖字」那一段；
其餘規則的判定與 5.8 相同（tests/test_block_rules_equivalence.py）。

儲存格式維持一個 JSON 陣列（server/runtime/filter_rules.json，備份會帶走）。舊檔沒有
lifetime 欄位，讀進來一律視為永久。第一次讀到需要轉換的檔案（缺 lifetime，或還有
keyword＋block）時，先在旁邊留一份 ``filter_rules.json.pre-unified.bak``、再轉換並寫回；
備份寫不成功就不寫回（只在記憶體轉換，記一筆警告）。已經轉過的檔案不會再動，備份也不會
被覆寫。原本的字串黑名單只存在記憶體裡（每次重啟就清空），沒有檔案可以搬。

主持人發動的改動（新增、修改、刪除、清除本場次）先寫檔、寫成功才生效；寫不進去丟
RuleSaveError，API 回 500 ``save_failed``。

套件結構（從單一模組拆出，行為不變）：

    models.py    錯誤型別、FilterRule／FilterResult、規則檔條目的解析與正規化
    sessions.py  場次查詢（本場次規則要知道現在是哪一場）
    storage.py   規則檔讀寫、損壞與舊格式的原檔副本、備份還原（RuleStorageMixin）
    engine.py    FilterEngine：比對、清單操作，以及模組層級的單例

測試要 patch 場次查詢時 patch ``sessions`` 模組的屬性（呼叫端一律經由
``sessions.<名稱>`` 取用）；這裡刻意不重新匯出它們，舊的 patch 目標會直接失敗而不是
悄悄失效。日誌一律記在 ``server.services.filter_engine`` 這個 logger。
"""

from .engine import FilterEngine, filter_engine, restore_rules_file
from .models import (
    META_FIELDS,
    FilterResult,
    FilterRule,
    RuleSaveError,
    RuleValidationError,
)
from .storage import LEGACY_BACKUP_SUFFIX, UNREADABLE_BACKUP_SUFFIX

__all__ = [
    "LEGACY_BACKUP_SUFFIX",
    "META_FIELDS",
    "UNREADABLE_BACKUP_SUFFIX",
    "FilterEngine",
    "FilterResult",
    "FilterRule",
    "RuleSaveError",
    "RuleValidationError",
    "filter_engine",
    "restore_rules_file",
]
