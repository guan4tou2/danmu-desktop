"""Interface text must not use middle dots as separators (design ban, CLAUDE.md).

Two cleanup rounds (#282, #284) replaced ``·`` with each language's punctuation:
clauses join with a comma, a label and its value with a colon, a note goes in
parentheses, items side by side get CSS spacing. Comments may still use dots; this
test only reads what users see: JS string literals, template text, CSS outside
comments, and translation values.
"""

import json
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
DOTS = "·•"

# Dots that are not separators.
ALLOWED = [
    ("server/templates/overlay.html", "··-··-··"),  # pair-code placeholder, one dot per digit
    ("server/static/css/style.css", 'list-style: "· "'),  # bullet of a vertical list
]
MASK = re.compile(r"^\s*•+\s*$")  # a hidden secret, e.g. the masked Fire Token


def js_strings(src):
    """Yield (line, offset, text) for every string literal / template text in JS, skipping comments.

    Regex literals are recognised heuristically (after an operator or keyword), enough
    for this codebase; a mistake shows up as a nonsense hit, not a missed one.
    """
    i, n, line = 0, len(src), 1
    prev = ""  # last significant char, to tell regex from division
    while i < n:
        c = src[i]
        if c == "\n":
            line += 1
            i += 1
            continue
        if src.startswith("//", i):
            j = src.find("\n", i)
            i = n if j < 0 else j
            continue
        if src.startswith("/*", i):
            j = src.find("*/", i + 2)
            j = n if j < 0 else j + 2
            line += src.count("\n", i, j)
            i = j
            continue
        if c in "'\"`":
            q, j, start = c, i + 1, line
            buf = []
            while j < n and src[j] != q:
                if src[j] == "\\":
                    buf.append(src[j : j + 2])
                    j += 2
                    continue
                if q == "`" and src.startswith("${", j):
                    depth, j = 1, j + 2
                    while j < n and depth:
                        depth += {"{": 1, "}": -1}.get(src[j], 0)
                        j += 1
                    buf.append("${}")
                    continue
                if src[j] == "\n":
                    line += 1
                buf.append(src[j])
                j += 1
            yield start, i, "".join(buf)
            i = j + 1
            prev = q
            continue
        if c == "/" and (
            prev == ""
            or prev in "(,=:[!&|?{};+-*%<>~^"
            or src[:i].rstrip().endswith(("return", "typeof"))
        ):
            j = i + 1
            in_class = False
            while j < n and src[j] != "\n":
                if src[j] == "\\":
                    j += 2
                    continue
                if src[j] == "[":
                    in_class = True
                elif src[j] == "]":
                    in_class = False
                elif src[j] == "/" and not in_class:
                    break
                j += 1
            i = j + 1
            prev = "/"
            continue
        if not c.isspace():
            prev = c
        i += 1


def strip_markup_comments(src):
    out = re.sub(r"<!--.*?-->", lambda m: "\n" * m.group().count("\n"), src, flags=re.S)
    return re.sub(r"\{#.*?#\}", lambda m: "\n" * m.group().count("\n"), out, flags=re.S)


def strip_css_comments(src):
    return re.sub(r"/\*.*?\*/", lambda m: "\n" * m.group().count("\n"), src, flags=re.S)


def _console_call(src, offset):
    line_start = src.rfind("\n", 0, offset) + 1
    return "console." in src[line_start:offset]


def _js_files():
    dirs = (
        "server/static/js",
        "danmu-desktop",
        "danmu-desktop/renderer-modules",
        "danmu-desktop/main-modules",
    )
    for d in dirs:
        for p in sorted((REPO / d).glob("*.js")):
            generated = p.name.endswith(".bundle.js") or p.name.startswith("i18n")
            if not generated and not p.name.endswith(".config.js"):
                yield p


def _hits():
    for p in _js_files():
        src = p.read_text(encoding="utf-8")
        for line, offset, text in js_strings(src):
            text = strip_markup_comments(text)
            if any(d in text for d in DOTS) and not MASK.match(text):
                if not _console_call(src, offset):
                    yield p, line, text.strip()
    pages = sorted((REPO / "server/templates").rglob("*.html"))
    pages += sorted((REPO / "danmu-desktop").glob("*.html"))
    sheets = sorted((REPO / "server/static/css").glob("*.css")) + [
        REPO / "danmu-desktop/styles.css"
    ]
    for p, strip in [(p, strip_markup_comments) for p in pages] + [
        (p, strip_css_comments) for p in sheets
    ]:
        for line, row in enumerate(strip(p.read_text(encoding="utf-8")).splitlines(), 1):
            if any(d in row for d in DOTS):
                yield p, line, row.strip()
    locales = sorted(REPO.glob("server/static/locales/*/translation.json"))
    locales += sorted(REPO.glob("danmu-desktop/locales/*/translation.json"))
    for p in locales:
        for key, value in json.loads(p.read_text(encoding="utf-8")).items():
            if isinstance(value, str) and any(d in value for d in DOTS):
                yield p, key, value


def test_interface_text_has_no_middle_dot_separators():
    found = []
    for path, where, text in _hits():
        rel = path.relative_to(REPO).as_posix()
        if any(rel == f and allowed in text for f, allowed in ALLOWED):
            continue
        found.append(f"{rel}:{where}: {text[:100]}")
    assert not found, "Use a comma, colon, parentheses or CSS spacing instead:\n" + "\n".join(found)


def test_scanner_sees_strings_and_skips_comments():
    src = 'a("x · y"); // c · d\n/* e · f */ b(`g ${h} · i`); r = /[·]/; console.log("k · l")'
    texts = [t for _, _, t in js_strings(src)]
    assert texts == ["x · y", "g ${} · i", "k · l"]
    assert _console_call(src, src.index('"k'))
    assert strip_markup_comments("<b>a</b><!-- b · c -->{# d · e #}") == "<b>a</b>"
