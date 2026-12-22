"""Flask-integrated WebSocket handler via flask-sock.

v5.3.0: merged WS onto Flask's port via flask-sock. The /ws route handles
the same Electron overlay protocol (auth, heartbeat, ping/pong, message
forwarding) that previously ran on a dedicated asyncio server.

Architecture:
  - Each WS connection spawns two gevent greenlets:
    1. Handler (the @sock.route function) — receives client messages
    2. Sender (_sender_loop) — serializes all outbound sends per connection
  - A single broadcast greenlet (_forward_messages) dequeues from ws_queue
    and pushes to every connection's outbox.
  - Separating receive and send into distinct greenlets avoids concurrent
    access to the underlying wsproto Connection object.
"""

import json
import logging
import secrets
import socket
import threading
import time

import gevent
from gevent.event import Event
from gevent.queue import Queue
from simple_websocket import ConnectionClosed
from simple_websocket.ws import CloseReason

from ..config import Config
from ..managers import connection_manager
from ..services import broadcast, delivery_tracking, display_layer, ws_auth, ws_queue
from ..services.poll import poll_service
from ..services.ws_state import update_ws_client_count
from ..utils import sanitize_log_string

logger = logging.getLogger(__name__)

_PING_INTERVAL = 5
_WS_MSG_RATE = 30
_WS_MSG_WINDOW = 10.0
_STOP = object()

_connections_by_ip: dict = {}
_msg_counts: dict = {}
_ack_counts: dict = {}
_unassigned_ack_counts: dict = {}
_outboxes: dict = {}
_outboxes_lock = threading.Lock()


def _register_outbox(ws):
    q = Queue()
    with _outboxes_lock:
        _outboxes[ws] = q
    return q


def _unregister_outbox(ws):
    with _outboxes_lock:
        _outboxes.pop(ws, None)


def _broadcast_to_outboxes(payload):
    with _outboxes_lock:
        boxes = list(_outboxes.values())
    for q in boxes:
        try:
            q.put_nowait(payload)
        except Exception:
            logger.warning("Failed to enqueue broadcast payload to a client outbox", exc_info=True)


def _check_msg_rate(ws, *, receipt=False, assigned=True) -> bool:
    now = time.monotonic()
    counts = (_ack_counts if assigned else _unassigned_ack_counts) if receipt else _msg_counts
    # At most 500 queued messages per 0.5s broadcast tick. Genuine receipts
    # must survive that burst; unassigned/forged receipts keep the normal cap.
    limit = 10000 if receipt and assigned else _WS_MSG_RATE
    entry = counts.get(ws)
    if entry is None or now - entry[1] >= _WS_MSG_WINDOW:
        counts[ws] = [1, now]
        return True
    if entry[0] >= limit:
        return False
    entry[0] += 1
    return True


def _frame(data):
    """Encode once for all displays. Keep receipt metadata off the wire."""
    message_id = (
        data.get("message_id") if isinstance(data, dict) and data.get("text") is not None else None
    )
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    # Escaped unpaired surrogates must not break the socket's UTF-8 encoding.
    if not payload.isascii():
        payload = payload.encode("utf-8", "backslashreplace").decode("utf-8")
    return payload, message_id


def _sender_loop(ws, outbox):
    try:
        while True:
            msg = outbox.get()
            if msg is _STOP:
                break
            payload, message_id = msg
            if isinstance(message_id, str):
                delivery_tracking.sent_to(message_id, ws)
            try:
                ws.send(payload)
            except Exception:
                delivery_tracking.revoke(message_id, ws)
                raise
    except Exception:
        # Send failure / bad frame ends this client's sender; normal on disconnect.
        logger.debug("WS sender loop ended", exc_info=True)
    try:
        ws.close()
    except Exception:
        # Socket is usually already closed by the peer at this point.
        logger.debug("WS close after sender loop failed", exc_info=True)


def _forward_messages():
    # Scheduler and replay may enqueue from another thread. Only the owning
    # gevent loop touches the event, even when a producer is a native thread.
    ready = Event()
    loop = gevent.get_hub().loop
    ws_queue.set_wakeup(lambda: loop.run_callback_threadsafe(ready.set))
    try:
        _broadcast_loop(ready)
    finally:
        ws_queue.set_wakeup(None)


def _broadcast_loop(ready):
    last_ping_time = 0.0
    last_display_state = None
    next_check = 0.0
    while True:
        try:
            ready.clear()
            for data in ws_queue.dequeue_all():
                _broadcast_to_outboxes(_frame(data))

            # Wake promptly for new messages, but keep history sweeps and
            # display-state reads at their original cadence under load.
            now = time.monotonic()
            if now >= next_check:
                next_check = now + 0.5
                delivery_tracking.sweep()
                with _outboxes_lock:
                    has_clients = bool(_outboxes)
                if has_clients:
                    display_state = broadcast.get_public_state()
                    if display_state != last_display_state:
                        _broadcast_to_outboxes(
                            _frame({"type": "broadcast_state", "state": display_state})
                        )
                        last_display_state = display_state
                    if now - last_ping_time >= _PING_INTERVAL:
                        last_ping_time = now
                        _broadcast_to_outboxes(_frame({"type": "ping"}))

            ready.wait(timeout=max(0.0, next_check - time.monotonic()))
        except Exception as exc:
            logger.error("Error in message forwarding: %s", sanitize_log_string(str(exc)))
            gevent.sleep(0.5)


def init_ws(app):
    """Register the /ws flask-sock route (no greenlets — safe for tests)."""
    from flask_sock import Sock

    # Cap inbound messages inside simple-websocket, where frames are
    # reassembled (and permessage-deflate payloads expanded). Without it the
    # WS_MAX_SIZE check below only runs once the whole message is already in
    # memory. Same ceiling as WS_MAX_SIZE; displays only ever send heartbeat,
    # pong and render_ack messages of well under 1 KB.
    sock_options = dict(app.config.get("SOCK_SERVER_OPTIONS") or {})
    sock_options.setdefault(
        "max_message_size", int(app.config.get("WS_MAX_SIZE", Config.WS_MAX_SIZE))
    )
    app.config["SOCK_SERVER_OPTIONS"] = sock_options

    sock = Sock(app)

    ws_max_connections = int(Config.WS_MAX_CONNECTIONS)
    ws_max_connections_per_ip = int(Config.WS_MAX_CONNECTIONS_PER_IP)
    allowed_origins = set(Config.WS_ALLOWED_ORIGINS or [])

    def _serve(ws):
        from flask import request

        if allowed_origins:
            origin = request.headers.get("Origin")
            if origin not in allowed_origins:
                logger.warning(
                    "Rejecting WS client with disallowed Origin: %s",
                    sanitize_log_string(origin),
                )
                # 1008 tells clients this rejection is a policy decision, not a
                # transient failure — the Electron overlay stops reconnecting on
                # 1008 instead of burning its retry budget.
                ws.close(reason=CloseReason.POLICY_VIOLATION, message="origin not allowed")
                return

        auth = ws_auth.get_state()
        if auth["require_token"]:
            configured_token = auth["token"]
            token = request.args.get("token", "")
            if not token or not configured_token:
                ws.close(reason=CloseReason.POLICY_VIOLATION, message="unauthorized")
                return
            if not secrets.compare_digest(token, configured_token):
                ws.close(reason=CloseReason.POLICY_VIOLATION, message="unauthorized")
                return

        client_ip = request.remote_addr or "unknown"
        total_clients = len(connection_manager.get_ws_clients())

        if total_clients >= ws_max_connections:
            logger.warning("WS global connection limit reached (%s)", ws_max_connections)
            # 1013 (not 1008): capacity limits are transient — retrying later is
            # legitimate, so clients should keep their reconnect loop.
            ws.close(reason=CloseReason.TRY_AGAIN_LATER, message="connection limit reached")
            return

        ip_conns = _connections_by_ip.get(client_ip, set())
        if len(ip_conns) >= ws_max_connections_per_ip:
            logger.warning(
                "WS per-IP connection limit reached for %s (%s)",
                client_ip,
                ws_max_connections_per_ip,
            )
            ws.close(reason=CloseReason.TRY_AGAIN_LATER, message="connection limit reached")
            return

        _connections_by_ip.setdefault(client_ip, set()).add(ws)
        connection_manager.register_ws_client(ws)
        outbox = _register_outbox(ws)
        total_clients = len(connection_manager.get_ws_clients())
        logger.info("New client connected from %s. Total: %s", client_ip, total_clients)
        update_ws_client_count(total_clients)
        sender_gl = gevent.spawn(_sender_loop, ws, outbox)

        # 顯示層設定只在 admin 改動時才廣播——中途才連上的大螢幕手上會是
        # 編譯進去的預設值（安全區 5%、描邊自動），跟主持人早上設好的那組
        # 不一樣。連上就先補一份現況。
        #
        # 走 WS 而不是讓 overlay 自己去 fetch /display-layer：Electron 的
        # child.html CSP 是 `connect-src ws: wss:`，那邊 fetch 不出去，而
        # 為了一個設定把 https: 整個開進 connect-src 不划算。
        try:
            outbox.put_nowait(
                _frame({"type": "broadcast_state", "state": broadcast.get_public_state()})
            )
            outbox.put_nowait(
                _frame({"type": "display_layer", "settings": display_layer.get_state()})
            )
        except Exception as exc:  # 補推失敗不該讓連線本身失敗
            logger.warning("initial display_layer push failed: %s", sanitize_log_string(str(exc)))

        # Only seed this screen. Replaying an ended poll would restart its celebration.
        try:
            from ..services import stage

            with stage.lock:
                item = stage.questions.get(stage.spotlight)
                if item:
                    outbox.put_nowait(_frame({"type": "spotlight", "text": item["text"]}))
            poll = poll_service.active_overlay_snapshot()
            if poll:
                outbox.put_nowait(_frame(poll))
        except Exception as exc:
            logger.warning("initial poll push failed: %s", sanitize_log_string(str(exc)))

        try:
            while True:
                try:
                    data = ws.receive(timeout=5)
                except ConnectionClosed:
                    break
                if data is None:
                    continue
                if len(data.encode("utf-8") if isinstance(data, str) else data) > int(
                    Config.WS_MAX_SIZE
                ):
                    logger.warning("WS message exceeded max size for %s", client_ip)
                    ws.close(reason=CloseReason.MESSAGE_TOO_BIG)
                    break
                try:
                    msg = json.loads(data)
                except (json.JSONDecodeError, ValueError):
                    _check_msg_rate(ws)
                    continue
                if not isinstance(msg, dict):
                    _check_msg_rate(ws)
                    continue
                is_receipt = msg.get("type") == "render_ack"
                eligible_receipt = is_receipt and delivery_tracking.is_eligible(
                    msg.get("message_id"), ws
                )
                if not _check_msg_rate(ws, receipt=is_receipt, assigned=eligible_receipt):
                    logger.warning(
                        "WS per-connection message rate limit exceeded for %s",
                        client_ip,
                    )
                    continue
                try:
                    if is_receipt:
                        delivery_tracking.acknowledge(msg.get("message_id"), ws)
                    elif msg.get("type") == "heartbeat":
                        outbox.put_nowait(
                            _frame(
                                {
                                    "type": "heartbeat_ack",
                                    "timestamp": msg.get("timestamp"),
                                }
                            )
                        )
                    elif msg.get("type") == "pong":
                        continue
                except (json.JSONDecodeError, ValueError):
                    pass
        except Exception as exc:
            logger.error("WebSocket error: %s", sanitize_log_string(str(exc)))
        finally:
            outbox.put(_STOP)
            sender_gl.join(timeout=2)
            _unregister_outbox(ws)
            _msg_counts.pop(ws, None)
            _ack_counts.pop(ws, None)
            _unassigned_ack_counts.pop(ws, None)
            delivery_tracking.disconnected(ws)
            if client_ip in _connections_by_ip:
                _connections_by_ip[client_ip].discard(ws)
                if not _connections_by_ip[client_ip]:
                    del _connections_by_ip[client_ip]
            connection_manager.unregister_ws_client(ws)
            total_clients = len(connection_manager.get_ws_clients())
            logger.info("Client disconnected. Remaining: %s", total_clients)
            update_ws_client_count(total_clients)

    @sock.route("/ws")
    def ws_handler(ws):
        from flask import request

        try:
            _serve(ws)
        finally:
            _end_connection(ws, request.environ)

    logger.info("WebSocket /ws route registered")


def _end_connection(ws, environ):
    """關閉訊框交換完之後，把 TCP 連線本身也關掉。

    gevent 模式下 simple_websocket 用的是 socket.dup() 出來的那一份；它關掉
    自己那份之後，pywsgi 手上的原始 socket 還開著，而且把連線當成 keep-alive
    繼續等下一個 HTTP 請求。用戶端收完關閉訊框只能等自己的逾時（websockets
    預設 10 秒、瀏覽器各家不同）才斷線。shutdown() 作用在連線而不是檔案描述
    符上，兩份 socket 一起結束。
    """
    if ws.connected:
        try:
            ws.close()
        except Exception:  # 對方已經斷了
            pass
    if getattr(ws, "mode", None) != "gevent":
        return
    wsgi_input = environ.get("wsgi.input")
    if not hasattr(wsgi_input, "raw") and hasattr(wsgi_input, "rfile"):
        wsgi_input = wsgi_input.rfile
    raw_sock = getattr(getattr(wsgi_input, "raw", None), "_sock", None)
    if raw_sock is None:
        return
    try:
        raw_sock.shutdown(socket.SHUT_RDWR)
    except OSError:  # 已經關了
        pass


def start_ws_broadcast():
    """Start the broadcast greenlet. Call from main() only, not create_app()."""
    initial_auth = ws_auth.get_state()
    if initial_auth["require_token"] and not initial_auth["token"]:
        logger.warning(
            "WS auth enabled but token is empty; all WS clients will be "
            "rejected. Flip the admin UI toggle or set WS_AUTH_TOKEN."
        )
    update_ws_client_count(0)
    broadcaster = gevent.spawn(_forward_messages)
    logger.info("WebSocket broadcast greenlet started")
    return broadcaster
