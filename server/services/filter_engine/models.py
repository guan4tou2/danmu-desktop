"""封鎖規則的資料模型：錯誤型別、FilterRule／FilterResult，與規則檔條目的解析、正規化。"""

import math
import time
import uuid
from dataclasses import asdict, dataclass
from typing import Any, Optional

from . import sessions

_REGEX_TYPES = ("regex", "replace")

# 只改這幾個欄位的更新不重跑 pattern 的安全檢查與重複檢查——停用、刪除、改期限
# 永遠要做得到，即使那條規則的正規式是 5.8 存下來、現在會被判成危險的寫法。
META_FIELDS = ("enabled", "priority", "lifetime", "duration_sec")

# 客戶端不能直接指定到期時間：限時規則只收 duration_sec，由伺服器換算。
_CLIENT_IGNORED_FIELDS = ("id", "expires_at")


class RuleValidationError(ValueError):
    """規則沒通過驗證。``code`` 給後台對應翻譯文案，``details`` 是逐欄位的訊息。"""

    def __init__(self, message: str, code: str = "invalid", details: Any = None) -> None:
        super().__init__(message)
        self.code = code
        self.details = details if details is not None else {"_schema": [message]}


class RuleSaveError(Exception):
    """規則檔寫不進去。這次的改動沒有生效（記憶體裡的清單維持原樣）。"""

    code = "save_failed"


@dataclass
class FilterRule:
    id: str
    type: str  # word / keyword / regex / replace / rate_limit / fingerprint
    pattern: str
    action: str  # block / replace / allow / review
    priority: int = 0
    enabled: bool = True
    replacement: str = ""
    # rate_limit fields
    max_count: int = 0
    window_sec: float = 0.0
    lifetime: str = "permanent"  # permanent / session / timed
    expires_at: Optional[float] = None  # epoch seconds, timed only
    # 本場次規則屬於哪一場（session_service 的場次 id）。「現在有沒有場次」分不出這條
    # 是這一場的還是上一場留下來的；記下 id 才分得出來。
    session_id: Optional[str] = None

    def to_dict(self) -> dict:
        d = asdict(self)
        if self.lifetime != "session" or not self.session_id:
            d.pop("session_id", None)
        # Only include rate_limit fields when relevant
        if self.type != "rate_limit":
            d.pop("max_count", None)
            d.pop("window_sec", None)
        if self.type != "replace":
            d.pop("replacement", None)
        if self.lifetime != "timed":
            d.pop("expires_at", None)
        return d

    def is_expired(self, now: float) -> bool:
        return self.lifetime == "timed" and self.expires_at is not None and self.expires_at <= now


@dataclass
class FilterResult:
    action: str  # "block", "replace", "allow", "review", "pass"
    text: str
    reason: str = ""
    rule_id: str = ""


def _is_legacy_keyword_block(rule_type: str, action: str) -> bool:
    """5.8 以前的「關鍵字＋封鎖」過濾規則：讀檔時轉成封鎖字（word）。"""
    return rule_type == "keyword" and action == "block"


def _flatten_messages(messages: Any) -> list[str]:
    if isinstance(messages, dict):
        out: list[str] = []
        for key, value in messages.items():
            for msg in _flatten_messages(value):
                out.append(msg if key == "_schema" else f"{key}: {msg}")
        return out
    if isinstance(messages, (list, tuple)):
        out = []
        for value in messages:
            out.extend(_flatten_messages(value))
        return out
    return [str(messages)]


def _error_code(texts: list[str]) -> str:
    joined = " ".join(texts)
    if "Invalid replacement" in joined:
        return "invalid_replacement"
    if "Invalid regex" in joined:
        return "invalid_regex"
    if "timed out" in joined:
        return "regex_timeout"
    if "checks are running" in joined:
        return "regex_busy"
    if "backtracking" in joined or "safety check" in joined:
        return "unsafe_regex"
    return "invalid"


_MISSING = object()


def _number(entry: dict, key: str, default: Any, kind: type) -> Any:
    value = entry.get(key, default)
    try:
        return kind(value)
    except (TypeError, ValueError, OverflowError) as exc:
        raise ValueError(f"{key} is not a number ({value!r})") from exc


def _expiry(value: Any) -> Optional[float]:
    """規則檔裡的 expires_at → 秒數；不能當到期時間用的回 None（那條規則當永久）。

    不是數字、布林、NaN／無限大都算不能用。超出 float 範圍的整數（例如 10**400）
    轉換時丟 OverflowError——那等於「永遠不到期」，一樣當永久，不讓它變成沒人接的
    例外。
    """
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None
    try:
        seconds = float(value)
    except OverflowError:
        return None
    return seconds if math.isfinite(seconds) else None


def _storable(text: str) -> bool:
    """*text* 寫得進規則檔（UTF-8）嗎？JSON 的 ``\\ud800`` 這類跳脫會解成落單的代理
    字元，Python 字串收得下、存檔時卻編碼不了。"""
    try:
        text.encode("utf-8")
    except UnicodeEncodeError:
        return False
    return True


def _parse_entry(entry: Any) -> tuple[FilterRule, bool]:
    """規則檔裡的一條 → (FilterRule, 是否做了 keyword＋block 轉換)。

    讀檔與備份還原共用。解析不了（不是物件、文字欄位不是字串、數字欄位轉不成數字）時
    丟 ValueError。與 5.8 一樣寬鬆的地方照舊：缺欄位用預設值、"5" 這種數字字串照收、
    無效的 lifetime 當永久、限時卻沒有到期時間當永久、未知的 type 照存（比對時不命中）。
    """
    if not isinstance(entry, dict):
        raise ValueError("not an object")
    rule_type = entry.get("type", "keyword")
    action = entry.get("action", "block")
    pattern = entry.get("pattern", "")
    replacement = entry.get("replacement", "")
    rule_id = entry.get("id") or uuid.uuid4().hex[:8]
    for key, value in (
        ("type", rule_type),
        ("action", action),
        ("pattern", pattern),
        ("replacement", replacement),
        ("id", rule_id),
    ):
        if not isinstance(value, str):
            raise ValueError(f"{key} is not a string ({value!r})")
        if not _storable(value):
            raise ValueError(f"{key} has characters that cannot be saved ({value!r})")
    lifetime = entry.get("lifetime", "permanent")
    if lifetime not in ("permanent", "session", "timed"):
        lifetime = "permanent"
    expires_at = _expiry(entry.get("expires_at")) if lifetime == "timed" else None
    if lifetime == "timed" and expires_at is None:
        lifetime = "permanent"
    session_id = entry.get("session_id") if lifetime == "session" else None
    if not (isinstance(session_id, str) and session_id and _storable(session_id)):
        session_id = None
    converted = _is_legacy_keyword_block(rule_type, action)
    rule = FilterRule(
        id=rule_id,
        type="word" if converted else rule_type,
        pattern=pattern,
        action=action,
        priority=_number(entry, "priority", 0, int),
        enabled=bool(entry.get("enabled", True)),
        replacement=replacement,
        max_count=_number(entry, "max_count", 0, int),
        window_sec=_number(entry, "window_sec", 0.0, float),
        lifetime=lifetime,
        expires_at=expires_at,
        session_id=session_id,
    )
    return rule, converted


def _client_fields(data: dict[str, Any]) -> dict[str, Any]:
    """拿掉客戶端不能指定的欄位（id、expires_at）。"""
    return {k: v for k, v in data.items() if k not in _CLIENT_IGNORED_FIELDS}


def _resolve_lifetime(
    lifetime: str, duration_sec: Optional[int], existing: Optional[FilterRule]
) -> tuple[str, Optional[float]]:
    """把驗證過的期限換成要存的 (lifetime, expires_at)。

    * timed：給了 duration_sec 就從現在起算；沒給時沿用原本那條限時規則的到期時間，
      原本不是限時就是錯。
    * session：沒有進行中的場次時不收——「到本場次結束」那時沒有場次可以結束，
      規則會悄悄留到下一場結束（後台在沒有場次時不提供這個選項）。原本就是
      session 的規則（場次中）照常可以改其他欄位。
    """
    if lifetime == "timed":
        if duration_sec is not None:
            return lifetime, time.time() + duration_sec
        if existing is not None and existing.lifetime == "timed" and existing.expires_at:
            return lifetime, existing.expires_at
        msg = "A timed rule needs a duration."
        raise RuleValidationError(msg, "invalid", {"duration_sec": [msg]})
    if lifetime == "session":
        already = existing is not None and existing.lifetime == "session"
        if not already and not sessions._session_live():
            msg = "No session is live, so a rule cannot last until the session ends."
            raise RuleValidationError(msg, "no_session", {"lifetime": [msg]})
    return lifetime, None


_REGEX_VERBS = {"block": "match", "allow": "allow", "review": "review"}


def _regex_result(rule: FilterRule, text: str, count: int, new_text: str) -> Optional[FilterResult]:
    """regex／replace 規則的比對次數換成結果（/fire 與規則測試共用）。"""
    if rule.type == "replace":
        if count > 0:
            return FilterResult(
                action="replace",
                text=new_text,
                reason=f"Replaced {count} match(es) via '{rule.pattern}'",
                rule_id=rule.id,
            )
        return None
    if count and rule.action in _REGEX_VERBS:
        return FilterResult(
            action=rule.action,
            text=text,
            reason=f"Regex {_REGEX_VERBS[rule.action]}: '{rule.pattern}'",
            rule_id=rule.id,
        )
    return None
