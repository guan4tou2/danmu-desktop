"""
Webhook 出站連線與 SSRF 目的地防護

從 ``webhook.py`` 拆出（行為不變）：解析 URL、檢查主機解析出的每個位址、
只連到檢查過的位址（連線釘選），以及單次 POST。``webhook.py`` 重新匯出
測試與呼叫端用到的名稱。

測試要替換 DNS 解析或連線時，patch **這個模組**的 ``_resolve`` /
``_connect_any``——``_check_destination`` 與釘選連線都從這裡查名稱。
"""

import http.client
import ipaddress
import socket
import ssl
import urllib.parse
from typing import Dict, List, Optional

# ── 出站 URL 的安全檢查（2026-09-08，2026-11-14 改為檢查解析結果）───────────
#
# webhook 的 URL 由管理員填，而伺服器會照著它發請求——典型的 SSRF 面。
# 這裡**刻意只擋 link-local 與雲端 metadata**，不擋私有網段與 localhost：
#
#   * `169.254.0.0/16` 與 `fe80::/10` 裡最有價值的是 `169.254.169.254`
#     （AWS/GCP/Azure/Oracle 的 instance metadata），從 webhook 的角度永遠
#     不是合法目標。另外幾個不在 link-local 的 metadata 位址一併擋掉。
#   * **私有網段（192.168/10/172.16）與 localhost 刻意放行**：這是自架軟體，
#     「把彈幕轉發到同機或區網裡的一台服務」是真實且常見的用法。
#
# 判斷的對象是**主機解析出來的每一個位址**，不是 URL 字面：IPv4 有八進位、
# 十六進位、整數等寫法，網域名稱也可以指向任何位址。連線時直接連到檢查過的
# 那幾個位址（不再解析第二次），也不跟隨轉址——轉址的目的地沒經過檢查。
# 儲存時（register / update）與每次送出前都檢查。
_LINK_LOCAL_REASON = "URL 指向 link-local 位址，不允許"
_METADATA_REASON = "URL 指向雲端 metadata 位址，不允許"
_UNKNOWN_ADDRESS_REASON = "主機解析出無法辨識的位址，不允許"

# Cloud metadata endpoints outside link-local space: AWS, Oracle Cloud and
# Google Compute Engine over IPv6, and Alibaba Cloud. Other private (ULA)
# addresses stay allowed.
_METADATA_NETWORKS = (
    ipaddress.ip_network("fd00:ec2::254/128"),  # AWS
    ipaddress.ip_network("fd00:c1::a9fe:a9fe/128"),  # Oracle Cloud
    ipaddress.ip_network("fd20:ce::254/128"),  # Google Compute Engine
    ipaddress.ip_network("100.100.100.200/32"),  # Alibaba Cloud
)
# Address forms whose low 32 bits stand for an embedded IPv4 destination: the
# resolver (or a translator) will send the packet to that IPv4 address, so it
# is checked as IPv4. ``::/96`` (IPv4-compatible), ``::ffff:0:0/96``
# (IPv4-mapped) and ``::ffff:0:0:0/96`` (IPv4-translated, SIIT) all embed in
# the low 32 bits; the two NAT64 prefixes are the well-known one and the
# RFC 8215 local range.
_NAT64_LOCAL_NETWORK = ipaddress.ip_network("64:ff9b:1::/48")
_EMBEDDED_IPV4_NETWORKS = (
    ipaddress.ip_network("::/96"),
    ipaddress.ip_network("::ffff:0:0/96"),
    ipaddress.ip_network("::ffff:0:0:0/96"),
    ipaddress.ip_network("64:ff9b::/96"),
    _NAT64_LOCAL_NETWORK,
)
# Private (ULA) space, where clouds place IPv6 metadata endpoints that end in
# the link-local IPv4 metadata address. Global unicast addresses are not
# covered: their low bits are ordinary host bits.
_ULA_NETWORK = ipaddress.ip_network("fc00::/7")


class _ResolveError(ValueError):
    """The host did not resolve; distinct from a destination being refused."""


def _embedded_ipv4(ip: ipaddress.IPv6Address) -> list:
    """The IPv4 destinations an address in _EMBEDDED_IPV4_NETWORKS can stand for.

    Everywhere but the local NAT64 range the IPv4 address is the low 32 bits.
    Inside ``64:ff9b:1::/48`` an operator may run the translator with any
    prefix length that fits (RFC 6052: /48, /56, /64 or /96), and each length
    puts the IPv4 bits somewhere else (bits 64-71 are always skipped). Which
    one is in use cannot be known from here, so every position is returned
    and the address is refused if any of them is a refused destination.
    """
    packed = ip.packed
    low = ipaddress.IPv4Address(packed[12:16])
    if ip not in _NAT64_LOCAL_NETWORK:
        return [low]
    return [
        ipaddress.IPv4Address(packed[6:8] + packed[9:11]),  # /48
        ipaddress.IPv4Address(packed[7:8] + packed[9:12]),  # /56
        ipaddress.IPv4Address(packed[9:13]),  # /64
        low,  # /96
    ]


def _blocked_reason(ip: "ipaddress._BaseAddress") -> Optional[str]:
    """Why *ip* is refused as a webhook destination, or None if it is allowed."""
    if isinstance(ip, ipaddress.IPv6Address):
        embedded = ipaddress.IPv4Address(int(ip) & 0xFFFFFFFF)
        if ip.ipv4_mapped is not None or any(ip in net for net in _EMBEDDED_IPV4_NETWORKS):
            for candidate in _embedded_ipv4(ip):
                reason = _blocked_reason(candidate)
                if reason is not None:
                    return reason
            return None
        if ip in _ULA_NETWORK and embedded.is_link_local:
            return _METADATA_REASON
    if any(ip in net for net in _METADATA_NETWORKS):
        return _METADATA_REASON
    if ip.is_link_local:
        return _LINK_LOCAL_REASON
    return None


def _blocked_address(ip: "ipaddress._BaseAddress") -> bool:
    return _blocked_reason(ip) is not None


def _literal_address(host: str) -> Optional["ipaddress._BaseAddress"]:
    """The address a numeric host denotes, including legacy IPv4 forms."""
    try:
        return ipaddress.ip_address(host.split("%", 1)[0])
    except ValueError:
        pass
    try:
        # inet_aton accepts what the resolver accepts: 0251.0376.0251.0376,
        # 0xa9fea9fe, 2852039166, 169.254.43518 …
        return ipaddress.IPv4Address(socket.inet_aton(host))
    except (OSError, ValueError):
        return None


def _resolve(host: str, port: int) -> List[tuple]:
    """``[(family, sockaddr), …]`` for *host*. Tests replace this."""
    infos = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM, proto=socket.IPPROTO_TCP)
    return [(family, sockaddr) for family, _type, _proto, _name, sockaddr in infos]


def _parse_target(url: str) -> tuple:
    """``(scheme, host, port, request_target)``; ValueError when unusable."""
    try:
        parts = urllib.parse.urlsplit(url)
        port = parts.port
    except ValueError as exc:  # 畸形 IPv6、非數字的 port
        raise ValueError("URL 格式無效") from exc
    scheme = (parts.scheme or "").lower()
    if scheme not in ("http", "https"):
        raise ValueError("URL 只接受 http 或 https")
    host = parts.hostname or ""
    if not host:
        raise ValueError("URL 缺少主機名稱")
    port = port or (443 if scheme == "https" else 80)
    target = (parts.path or "/") + (f"?{parts.query}" if parts.query else "")
    return scheme, host, port, target


def _check_destination(url: str) -> tuple:
    """Resolve *url*'s host and refuse it if any address is blocked.

    Returns ``(scheme, host, port, request_target, addrs)``; the caller
    connects only to ``addrs``. Raises ValueError (``_ResolveError`` when the
    name does not resolve).
    """
    scheme, host, port, target = _parse_target(url)
    literal = _literal_address(host)
    reason = _blocked_reason(literal) if literal is not None else None
    if reason:
        raise ValueError(reason)
    try:
        addrs = _resolve(host, port)
    except (OSError, UnicodeError) as exc:
        raise _ResolveError(f"無法解析主機：{host}") from exc
    if not addrs:
        raise _ResolveError(f"無法解析主機：{host}")
    for _family, sockaddr in addrs:
        try:
            ip = ipaddress.ip_address(str(sockaddr[0]).split("%", 1)[0])
        except ValueError as exc:
            raise ValueError(_UNKNOWN_ADDRESS_REASON) from exc
        reason = _blocked_reason(ip)
        if reason:
            raise ValueError(reason)
    return scheme, host, port, target, addrs


def _connect_any(addrs: List[tuple], timeout: float) -> socket.socket:
    """Open a TCP connection to the first reachable checked address."""
    last_exc: Optional[OSError] = None
    for family, sockaddr in addrs:
        sock = socket.socket(family, socket.SOCK_STREAM)
        sock.settimeout(timeout)
        try:
            sock.connect(sockaddr)
            return sock
        except OSError as exc:
            sock.close()
            last_exc = exc
    raise last_exc or OSError("no address to connect to")


class _PinnedHTTPConnection(http.client.HTTPConnection):
    """HTTP connection to pre-checked addresses; Host header stays the name."""

    def __init__(self, host: str, port: int, addrs: List[tuple], timeout: float):
        super().__init__(host, port, timeout=timeout)
        self._pinned = addrs

    def connect(self) -> None:
        self.sock = _connect_any(self._pinned, self.timeout)


class _PinnedHTTPSConnection(http.client.HTTPSConnection):
    """Like _PinnedHTTPConnection; TLS still verifies the URL's host name."""

    def __init__(self, host: str, port: int, addrs: List[tuple], timeout: float):
        super().__init__(host, port, timeout=timeout, context=ssl.create_default_context())
        self._pinned = addrs

    def connect(self) -> None:
        sock = _connect_any(self._pinned, self.timeout)
        self.sock = self._context.wrap_socket(sock, server_hostname=self.host)


def _post(url: str, body: bytes, headers: Dict[str, str], timeout: float) -> int:
    """POST once to a checked destination; return the HTTP status.

    Redirects are not followed: a 3xx is returned like any other status.
    The outcome is the status line; the response body is never read, so a
    slow or broken body cannot turn a delivered 2xx into a failure (and a
    duplicate delivery on retry). The connection is not reused, so closing
    it without draining is fine.
    """
    scheme, host, port, target, addrs = _check_destination(url)
    conn_cls = _PinnedHTTPSConnection if scheme == "https" else _PinnedHTTPConnection
    conn = conn_cls(host, port, addrs, timeout)
    try:
        conn.request("POST", target, body=body, headers=headers)
        resp = conn.getresponse()
        status = resp.status
        try:
            resp.close()
        except OSError:
            pass
        return status
    finally:
        conn.close()
