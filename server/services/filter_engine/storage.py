"""規則檔的讀寫：載入與舊格式轉換、損壞與舊格式的原檔副本、原子寫入、備份還原。

RuleStorageMixin 只給 FilterEngine 用：它讀寫的 ``_path``、``_rules``、``_regex_cache``、
``_lock`` 由 FilterEngine.__init__ 建立，載入時預編譯正規式用的 ``_compile_if_regex`` 也
在 FilterEngine 上。
"""

import hashlib
import json
import logging
import os
import re
import shutil
import tempfile
from typing import Optional

from . import sessions
from .models import _REGEX_TYPES, FilterRule, RuleSaveError, _is_legacy_keyword_block, _parse_entry

# 與拆分前同一個 logger 名稱（server.services.filter_engine）。
logger = logging.getLogger(__package__)

# 舊版規則檔第一次被新版讀到時留下的備份（不會被備份功能的 *.json 打包帶走）
LEGACY_BACKUP_SUFFIX = ".pre-unified.bak"
# 規則檔裡有解析不了的條目時留下的原檔副本；{digest} 是原檔內容的雜湊（同內容只留一份）
UNREADABLE_BACKUP_SUFFIX = ".unreadable-{digest}.bak"


class RuleStorageMixin:
    """FilterEngine 的規則檔讀寫部分。"""

    _path: str
    _rules: list[FilterRule]
    _regex_cache: dict[str, re.Pattern]

    @property
    def path(self) -> str:
        return self._path

    def reload(self) -> None:
        """重新從檔案讀規則。"""
        with self._lock:
            self._regex_cache.clear()
            self._timeouts.clear()
            self._load()

    def restore_file(self, data: bytes) -> int:
        """備份還原：在變更鎖裡換掉規則檔並重新讀進來，回傳讀進來的規則數。

        「換檔」與「重新載入」之間不能有別的寫入：以前備份模組自己寫檔、之後才叫
        reload()，中間若有主持人的編輯提交，會用還原前的記憶體清單把剛還原的檔案
        蓋回去。舊格式（5.8）的內容照常轉換；原檔副本（.pre-unified.bak）只在還沒有
        副本時才留——已經有的話不覆寫，還原的內容本身就在那份備份裡。

        全有或全無：先把每一條都解析過（與讀檔同一個 _parse_entry），任何一條解析
        不了、或內容不是 JSON 陣列，就丟 ValueError，檔案與記憶體裡的清單都不動。
        換檔之後重新載入若丟例外、或載入的條數與預檢不同，就把舊檔與舊清單放回去
        再丟 ValueError（_undo_restore）。寫不進去丟 RuleSaveError（同樣不動）；唯一
        會留下不一致的情況是「載入失敗、舊檔又寫不回去」，這時丟 RuleSaveError 並
        記一筆 error。
        """
        try:
            parsed = json.loads(data.decode("utf-8"))
        except (ValueError, RecursionError) as exc:  # 含 UnicodeDecodeError、巢狀過深
            raise ValueError(f"filter_rules.json is not valid JSON: {exc}") from exc
        if not isinstance(parsed, list):
            raise ValueError("filter_rules.json must be a JSON array")
        with self._lock:
            for index, entry in enumerate(parsed):
                try:
                    _parse_entry(entry)
                except ValueError as exc:
                    raise ValueError(f"filter_rules.json entry {index + 1}: {exc}") from exc
            # 預檢只保證每一條都解析得了；_load 之後還會做別的事（編譯正規式、舊格式
            # 轉換後寫回）。那些步驟出任何狀況都退回原樣：先記下現在的檔案與清單，
            # 載入丟例外、或載入的條數與預檢不同，就把舊檔寫回去。
            try:
                with open(self._path, "rb") as f:
                    previous: Optional[bytes] = f.read()
            except FileNotFoundError:
                previous = None
            except OSError as exc:
                logger.warning(
                    "Block rules: could not read %s before a restore: %s", self._path, exc
                )
                raise RuleSaveError(
                    "The current block rules file could not be read; nothing was restored."
                ) from exc
            legacy_copy = self._path + LEGACY_BACKUP_SUFFIX
            had_legacy_copy = os.path.exists(legacy_copy)
            old_rules, old_cache = self._rules, dict(self._regex_cache)
            old_legacy_unsaved = getattr(self, "_legacy_unsaved", None)
            self._write_bytes(data)
            self._regex_cache.clear()
            self._timeouts.clear()
            try:
                # 還原是把規則照備份帶回來，本場次規則也一樣：它們屬於哪一場記在規則
                # 上，備份若連場次狀態一起帶回來，重啟後仍是那一場的規則。這裡不篩——
                # 還原當下場次服務看到的還是還原前的狀態，篩了會把該留的刪掉。
                self._load(only_current_session=False)
                if len(self._rules) != len(parsed):
                    raise ValueError(f"only {len(self._rules)} of {len(parsed)} rules loaded")
            except Exception as exc:
                self._rules, self._regex_cache = old_rules, old_cache
                self._legacy_unsaved = old_legacy_unsaved
                self._undo_restore(previous, legacy_copy, had_legacy_copy)
                logger.warning("Block rules: restore of %s was undone: %s", self._path, exc)
                raise ValueError(
                    f"filter_rules.json could not be loaded ({exc}); nothing was restored"
                ) from exc
            return len(self._rules)

    def _undo_restore(
        self, previous: Optional[bytes], legacy_copy: str, had_legacy_copy: bool
    ) -> None:
        """restore_file 載入失敗時把規則檔放回還原前的樣子（呼叫端持有 _lock）。

        還原前沒有檔案就把新寫的刪掉；這次才出現的 .pre-unified.bak 也一併拿掉——它是
        那份載入失敗的內容的副本，留著會被當成「升級前的規則」。舊檔寫不回去時丟
        RuleSaveError：這時磁碟上是載入失敗的內容，記憶體裡仍是還原前的清單。
        """
        try:
            if previous is None:
                os.unlink(self._path)
            else:
                self._write_bytes(previous)
        except FileNotFoundError:
            pass
        except (OSError, RuleSaveError) as exc:
            logger.error(
                "Block rules: could not put %s back after a failed restore: %s. The file "
                "holds the content that failed to load; the rules in memory are the ones "
                "from before the restore.",
                self._path,
                exc,
            )
            raise RuleSaveError(
                "The restore failed and the previous block rules file could not be put back."
            ) from exc
        if not had_legacy_copy:
            try:
                os.unlink(legacy_copy)
            except OSError:
                pass

    # ── Persistence ─────────────────────────────────────────────

    def _load(self, only_current_session: bool = True) -> None:
        """Load rules from the JSON file. Silently starts empty if file is missing or corrupt.

        One-time migration: v4.7.0 moved the default to server/runtime/filter_rules.json.
        Only migrates when self._path is the default (not a custom test path), so
        test isolation isn't broken by leaking the legacy host file.
        """
        self._legacy_unsaved = None
        if not os.path.isfile(self._path):
            try:
                from server.config import Config as _Cfg

                default_path = _Cfg.FILTER_RULES_FILE
            except Exception:
                default_path = None
            if default_path and os.path.abspath(self._path) == os.path.abspath(default_path):
                # 舊位置是 server/filter_rules.json；本檔在 server/services/filter_engine/
                # 底下，往上三層才是 server/。
                legacy = os.path.join(
                    os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
                    "filter_rules.json",
                )
                if os.path.isfile(legacy) and os.path.abspath(legacy) != os.path.abspath(
                    self._path
                ):
                    try:
                        os.makedirs(os.path.dirname(self._path), exist_ok=True)
                        shutil.copy2(legacy, self._path)
                    except Exception:
                        self._rules = []
                        return
                else:
                    self._rules = []
                    return
            else:
                self._rules = []
                return
        try:
            with open(self._path, "r", encoding="utf-8") as f:
                raw = json.load(f)
            if not isinstance(raw, list):
                raise ValueError("not a JSON array")
            backed_up = self._keep_legacy_copy(raw)
            # 轉換前的原檔沒留成副本：記著，第一次寫檔前再試一次（_write）。
            self._legacy_unsaved = None if backed_up else raw
            rules: list[FilterRule] = []
            converted = False
            skipped: list[str] = []
            for index, entry in enumerate(raw):
                try:
                    rule, was_converted = _parse_entry(entry)
                except ValueError as exc:
                    # 解析不了的條目（例如 priority 是 null 或 "high"）略過，其餘照常載入；
                    # 以前會讓整個引擎建不起來，伺服器就起不來。
                    skipped.append(f"entry {index + 1}: {exc}")
                    continue
                converted = converted or was_converted
                # Pre-compile regex patterns; skip rules with bad patterns
                if rule.type in _REGEX_TYPES:
                    try:
                        self._compile_if_regex(rule)
                    except ValueError:
                        rule.enabled = False
                rules.append(rule)
            # 啟動時只載入屬於「現在這一場」的本場次規則。不屬於的是上一場留下來的
            # （場次結束時寫檔失敗），沒有場次會來結束它們。檔案不動：它們記著自己那
            # 一場的 id，之後不會被別的場次載入，下一次寫檔時自然就不在了。
            if only_current_session and any(r.lifetime == "session" for r in rules):
                current = [r for r in rules if self._belongs_to_live_session(r)]
                if len(current) != len(rules):
                    logger.warning(
                        "Block rules: %d session rule(s) in %s belong to a session that is "
                        "not live and were not loaded",
                        len(rules) - len(current),
                        self._path,
                    )
                    rules = current
            self._rules = rules
            kept_skipped = True
            if skipped:
                kept_skipped = self._keep_unreadable_copy()
                logger.warning(
                    "Block rules: skipped %d unreadable entr%s in %s (%s); %s",
                    len(skipped),
                    "y" if len(skipped) == 1 else "ies",
                    self._path,
                    "; ".join(skipped[:5]),
                    (
                        "the original file is kept beside it"
                        if kept_skipped
                        else "could not keep a copy of the original file; the next change "
                        "to the rules will drop the skipped entries from it"
                    ),
                )
            if converted and backed_up and kept_skipped:
                self._save()
            elif converted:
                # 原檔沒備份成功就不覆寫它：這次只在記憶體裡轉換。之後主持人真的
                # 改了清單才會寫檔（那時寫的是改過的清單，不寫就等於丟掉那次改動）。
                logger.warning(
                    "Block rules: could not back up %s; converted in memory only, "
                    "the file was left as it is",
                    self._path,
                )
        except (ValueError, OSError, RecursionError) as exc:
            # 壞 JSON、不是 UTF-8、不是陣列、讀不到、巢狀深到解析器放棄
            # 整個檔讀不懂：從空清單開始，但留一份原檔並講清楚——不留的話，下一次
            # 改規則就會把這個檔蓋掉。
            self._rules = []
            kept = self._keep_unreadable_copy()
            logger.warning(
                "Block rules: %s could not be read (%s); starting with no rules. %s",
                self._path,
                exc,
                (
                    "The original file is kept beside it."
                    if kept
                    else "No copy of the original could be kept; the next change to the "
                    "rules will overwrite it."
                ),
            )

    @staticmethod
    def _belongs_to_live_session(rule: FilterRule) -> bool:
        """這條規則現在該不該生效（本場次規則才需要問）。

        沒有進行中的場次：不屬於。有：id 相同才屬於；規則或場次沒有 id 時（手改的檔案）
        當作屬於。問不到場次狀態時也當作屬於——寧可多載入，不要悄悄少載入。
        """
        if rule.lifetime != "session":
            return True
        try:
            live, session_id = sessions._live_session()
        except Exception as exc:
            logger.warning("Block rules: could not tell which session is live: %s", exc)
            return True
        if not live:
            return False
        return not rule.session_id or not session_id or rule.session_id == session_id

    @staticmethod
    def _live_session_id_now() -> Optional[str]:
        """進行中場次的 id；沒有場次、場次沒有 id、或問不到時回 None。"""
        try:
            live, session_id = sessions._live_session()
        except Exception as exc:
            logger.warning("Block rules: could not tell which session is live: %s", exc)
            return None
        return session_id if live else None

    @staticmethod
    def _stamp_session(rules: list[FilterRule]) -> None:
        """寫檔前：本場次規則記下現在這一場的 id，其他期限的規則不帶 id。"""
        pending = [r for r in rules if r.lifetime == "session" and not r.session_id]
        if pending:
            try:
                _, session_id = sessions._live_session()
            except Exception:
                session_id = None
            for rule in pending:
                rule.session_id = session_id
        for rule in rules:
            if rule.lifetime != "session":
                rule.session_id = None

    def _keep_unreadable_copy(self) -> bool:
        """規則檔裡有條目解析不了時，在旁邊留一份原檔。

        被略過的條目在下一次寫檔時就會從檔案消失，留著原檔才找得回來。檔名帶內容的
        雜湊（``filter_rules.json.unreadable-<12 碼>.bak``）：同樣的內容不會重複留，
        不同的壞檔各留一份。不是 ``*.json``，備份打包不會帶走。先寫暫存檔再
        os.replace。回傳原檔現在是否有副本。
        """
        try:
            with open(self._path, "rb") as f:
                original = f.read()
        except OSError as exc:
            logger.warning("Block rules: could not read %s for a copy: %s", self._path, exc)
            return False
        digest = hashlib.sha256(original).hexdigest()[:12]
        copy_path = self._path + UNREADABLE_BACKUP_SUFFIX.format(digest=digest)
        if os.path.exists(copy_path):
            return True
        tmp_path = copy_path + ".tmp"
        try:
            with open(tmp_path, "wb") as f:
                f.write(original)
            os.replace(tmp_path, copy_path)
            return True
        except OSError as exc:
            logger.warning("Block rules: could not keep a copy of %s: %s", self._path, exc)
            try:
                os.unlink(tmp_path)
            except OSError:
                pass
            return False

    def _keep_legacy_copy(self, raw: list) -> bool:
        """需要轉換的規則檔（5.8 以前的格式）第一次被讀到時，在旁邊留一份原檔。

        轉換會把 keyword＋block 改成 word、並多寫 lifetime 等欄位；留著原檔，降版、
        還原或對照都還找得到。已經有備份就不再動它，所以重複啟動是冪等的。
        先複製成暫存檔再 os.replace，備份檔不會只寫了一半。

        回傳原檔現在是否有備份（不需要備份時也回 True）。
        """
        if not any(
            isinstance(e, dict)
            and (
                "lifetime" not in e
                or _is_legacy_keyword_block(e.get("type", "keyword"), e.get("action", "block"))
            )
            for e in raw
        ):
            return True
        backup = self._path + LEGACY_BACKUP_SUFFIX
        if os.path.exists(backup):
            return True
        tmp_path = backup + ".tmp"
        try:
            shutil.copy2(self._path, tmp_path)
            os.replace(tmp_path, backup)
            return True
        except OSError as exc:
            logger.warning("Block rules: could not back up %s: %s", self._path, exc)
            try:
                os.unlink(tmp_path)
            except OSError:
                pass
            return False

    def _write(self, rules: list[FilterRule]) -> None:
        """把 *rules* 原子地寫進規則檔；寫不進去時記警告並丟 RuleSaveError。"""
        raw = getattr(self, "_legacy_unsaved", None)
        copy_missing = False
        if raw is not None:
            # 讀檔時沒能留下轉換前（5.8 格式）的副本，這次寫檔會蓋掉原檔：先再試一次。
            # 還是不行就照寫（不寫等於丟掉主持人這次的改動），但記一筆 error。這次寫檔
            # 本身也失敗時原檔還在，旗標留著，下一次寫檔再試。
            if self._keep_legacy_copy(raw):
                self._legacy_unsaved = None
            else:
                copy_missing = True
        data = [r.to_dict() for r in rules]
        try:
            payload = json.dumps(data, indent=2, ensure_ascii=False).encode("utf-8")
        except UnicodeEncodeError as exc:
            logger.warning("Block rules: could not encode the rules for %s: %s", self._path, exc)
            raise RuleSaveError(
                "The block rules contain text that cannot be saved; the change was not saved."
            ) from exc
        self._write_bytes(payload)
        if copy_missing:
            self._legacy_unsaved = None
            logger.error(
                "Block rules: could not keep a copy of %s before overwriting it in the "
                "new format; downgrading to 5.8 will not find the old rules file.",
                self._path,
            )

    def _write_bytes(self, payload: bytes) -> None:
        """暫存檔＋os.replace。暫存檔名每次都不同（點開頭，備份打包會略過），不會和
        別的寫入路徑撞名。"""
        directory = os.path.dirname(os.path.abspath(self._path))
        tmp_path = None
        try:
            os.makedirs(directory, exist_ok=True)
            fd, tmp_path = tempfile.mkstemp(
                dir=directory, prefix="." + os.path.basename(self._path) + ".", suffix=".tmp"
            )
            with os.fdopen(fd, "wb") as f:
                f.write(payload)
            # mkstemp 建的是 0600；沿用原檔的權限（沒有原檔就 0644），與以前的寫法一致。
            try:
                mode = os.stat(self._path).st_mode & 0o777
            except OSError:
                mode = 0o644
            os.chmod(tmp_path, mode)
            os.replace(tmp_path, self._path)
        except OSError as exc:
            logger.warning("Block rules: could not write %s: %s", self._path, exc)
            if tmp_path:
                try:
                    os.unlink(tmp_path)
                except OSError:
                    pass
            raise RuleSaveError(
                "The block rules file could not be written; the change was not saved."
            ) from exc

    def _commit(self, rules: list[FilterRule]) -> None:
        """先寫檔、寫成功才換掉記憶體裡的清單：寫失敗時這次改動整個不生效。"""
        self._stamp_session(rules)
        self._write(rules)
        self._rules = rules

    def _save(self) -> None:
        """不是主持人發動的寫檔（到期清除、讀檔轉換）：寫不進去只記警告。"""
        try:
            self._write(self._rules)
        except RuleSaveError:
            pass
