"""封鎖規則要問的場次狀態（session_service 的薄轉接）。

models、storage、engine 都經由 ``sessions._session_live()``／``sessions._live_session()``
呼叫，所以測試 patch 本模組的這兩個屬性就涵蓋所有呼叫端。
"""

from typing import Optional


def _session_live() -> bool:
    from .. import session_service

    return session_service.is_live()


def _live_session() -> tuple[bool, Optional[str]]:
    """(有沒有進行中的場次, 它的 id)。"""
    from .. import session_service

    state = session_service.get_state()
    if state.get("status") != "live":
        return False, None
    session_id = state.get("id")
    return True, session_id if isinstance(session_id, str) and session_id else None
