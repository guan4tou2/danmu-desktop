"""D22（2026-12-24）：區網 http 圖床放行後，頁面的 CSP 也得讓 http 圖片載得進來。"""

from pathlib import Path


def test_server_csp_allows_http_images(client):
    csp = client.get("/").headers["Content-Security-Policy"]
    img = next(d for d in csp.split(";") if d.strip().startswith("img-src"))
    assert "http:" in img.split()


def test_desktop_overlay_csp_allows_http_images():
    html = (Path(__file__).resolve().parents[2] / "danmu-desktop" / "child.html").read_text(
        encoding="utf-8"
    )
    line = next(row for row in html.splitlines() if row.strip().startswith("img-src"))
    assert " http:" in line
