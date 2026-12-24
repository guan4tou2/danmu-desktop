"""CSV exports show viewer text as text in spreadsheet apps.

Cells starting with = + - @, Tab, CR or LF get a leading apostrophe; every
other cell is written exactly as before.
"""

import csv
import io
import json
import shutil
import subprocess
from pathlib import Path

import pytest

from server.routes.admin import history as history_route

UTILS_JS = Path(__file__).resolve().parents[1] / "static" / "js" / "admin-utils.js"

FORMULA_LIKE = ["=1+1", "+1", "-1", "@x", "\tx", "\rx", "\nx"]
PLAIN = ["hello", "你好", "a=b", "1-2", "", "50"]


def _cells(text, column):
    return [row[column] for row in csv.DictReader(io.StringIO(text))]


def test_record_csv_neutralizes_formula_cells():
    records = [{"timestamp": "2026-01-01T00:00:00+00:00", "text": t} for t in FORMULA_LIKE]
    out = history_route._records_csv(records, include_pii=False)
    assert _cells(out.lstrip("\ufeff"), "text") == ["'" + t for t in FORMULA_LIKE]


def test_record_csv_neutralizes_formula_cells_in_every_column():
    rows = [
        {
            "text": "=1",
            "nickname": "-n",
            "delivery_reason": "+n",
            "fingerprint": "@f",
            "clientIp": "-ip",
        }
    ]
    out = history_route._records_csv(rows, include_pii=True)
    row = next(csv.DictReader(io.StringIO(out.lstrip("\ufeff"))))
    assert row["text"] == "'=1"
    assert row["nickname"] == "'-n"
    assert row["delivery_reason"] == "'+n"
    assert row["fingerprint"] == "'@f"
    assert row["clientIp"] == "'-ip"


def test_ordinary_csv_content_is_unchanged():
    records = [{"text": t, "color": "#FFFFFF", "size": 50, "opacity": -3} for t in PLAIN]
    out = history_route._records_csv(records, include_pii=False).lstrip("\ufeff")
    assert _cells(out, "text") == PLAIN
    assert _cells(out, "size") == ["50"] * len(PLAIN)
    # Numbers are not strings, so even a negative one is left alone.
    assert _cells(out, "opacity") == ["-3"] * len(PLAIN)


@pytest.mark.skipif(shutil.which("node") is None, reason="needs node")
def test_admin_csv_helper_matches_server_rule():
    """The browser-side exports (history, search, poll results) share one helper."""
    script = f"""
      global.window = {{}};
      global.document = {{ querySelector: () => null, addEventListener: () => {{}} }};
      require({json.dumps(str(UTILS_JS))});
      const u = window.AdminUtils;
      const inputs = {json.dumps(FORMULA_LIKE + PLAIN)};
      console.log(JSON.stringify({{
        safe: inputs.map(u.csvSafeText),
        cell: ['=a,b', 'plain', 'say "hi"', 7, null].map(u.csvCell),
      }}));
    """
    proc = subprocess.run(["node", "-e", script], capture_output=True, text=True, check=True)
    got = json.loads(proc.stdout)
    assert got["safe"] == ["'" + t for t in FORMULA_LIKE] + PLAIN
    assert got["cell"] == ['"\'=a,b"', "plain", '"say ""hi"""', "7", ""]
