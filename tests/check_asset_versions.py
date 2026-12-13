"""Keep the homepage's CSS/JS URLs versioned by content, so browsers never mix new HTML with old cached assets.

    python3 tests/check_asset_versions.py           # fail if index.html points at an outdated version
    python3 tests/check_asset_versions.py --write   # update the ?v= values in index.html

Run with --write after every change to assets/home/home.css or assets/home/home.js.
"""
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = ROOT / "index.html"
ASSETS = ["assets/home/home.css", "assets/home/home.js"]


def digest(rel):
    return hashlib.sha256((ROOT / rel).read_bytes()).hexdigest()[:10]


def main():
    write = "--write" in sys.argv[1:]
    html = PAGE.read_text(encoding="utf-8")
    problems = []
    for rel in ASSETS:
        want = f"{rel}?v={digest(rel)}"
        pattern = re.compile(re.escape(rel) + r'(\?v=[0-9a-f]+)?(?=")')
        found = pattern.findall(html)
        if len(found) != 1:
            problems.append(f"{rel}: expected one reference in index.html, found {len(found)}")
            continue
        if write:
            html = pattern.sub(want, html)
        elif want not in html:
            problems.append(f"{rel}: index.html does not reference {want}")
    if write:
        PAGE.write_text(html, encoding="utf-8")
        print("index.html updated:", ", ".join(f"{r}?v={digest(r)}" for r in ASSETS))
    for p in problems:
        print("FAIL", p)
    if not problems and not write:
        print("asset versions OK")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
