"""封鎖規則要問的場次狀態（session_service 的薄轉接）。

models、storage、engine 都經由 ``sessions._session_live()``／``sessions._live_session()``
呼叫，所以測試 patch 本模組的這兩個屬性就涵蓋所有呼叫端。
"""

from typing import Optional


def _session_live() -> bool:
    from .. import session_service

    return session_service.is_live()


def _live_session() -> tuple[bool, Optional[str]]:
    """(有沒有進行中的場次, 它的 id)。

    場次狀態檔讀不懂時丟 RuntimeError：呼叫端（storage）把「問不到」當作規則屬於
    現在這一場，不會在啟動時把本場次規則當成上一場的略過、下一次寫檔就弄丟。
    """
    from .. import session_service

    if session_service.state_unreadable():
        raise RuntimeError("the session state file could not be read")
    state = session_service.get_state()
    if state.get("status") != "live":
        return False, None
    session_id = state.get("id")
    return True, session_id if isinstance(session_id, str) and session_id else None
