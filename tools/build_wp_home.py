#!/usr/bin/env python3
"""Build the WordPress (production) variant of the homepage.

The staging homepage (index.html + assets/home/*) is a standalone page. On
voxlumedia.com it runs inside an Elementor HTML widget on an Elementor Canvas
page, next to the global CSS of Elementor, Astra and other plugins. This
script produces that variant without changing the staging files:

  wp/home/home.wp.css   home.css with every rule scoped to .vxl-home, so the
                        site's global styles cannot override the design and
                        the design cannot leak into anything else
  wp/home/home.wp.js    home.js, unchanged
  wp/home/widget.html   the HTML widget content: the markup of <body>, wrapped
                        in <div class="vxl-home">, with absolute site links,
                        CDN asset URLs, the LeadConnector chat widget that is
                        live on the site today (instead of the staging chat),
                        and the CSS/JS references

Usage:
  python3 tools/build_wp_home.py --asset-base https://cdn.jsdelivr.net/gh/<owner>/<repo>@<sha>/
"""
import argparse
import json
import re
from pathlib import Path

import tinycss2

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "wp" / "home"
SITE = "https://voxlumedia.com/"
SCOPE = "#vxl-home"
# Classes that home.js and the inline head script put on <html>.
ROOT_CLASSES = ("js", "reduced", "is-loaded")
# data-no-optimize / data-no-defer keep LiteSpeed from serving the loader from
# its own cache folder: the loader finds the rest of the widget relative to
# its own URL, so a local copy breaks the chat.
LEADCONNECTOR = (
    '<script data-no-optimize="1" data-no-defer="1" src="https://widgets.leadconnectorhq.com/loader.js" '
    'data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js" '
    'data-widget-id="683757ac5b2be2066805ba09"></script>'
)


def split_selectors(prelude):
    """Split a selector prelude on top-level commas."""
    parts, cur, depth = [], "", 0
    for ch in prelude:
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        if ch == "," and depth == 0:
            parts.append(cur.strip())
            cur = ""
        else:
            cur += ch
    if cur.strip():
        parts.append(cur.strip())
    return parts


def first_compound(sel):
    """Return (first compound selector, rest) at the first top-level combinator."""
    depth = 0
    for i, ch in enumerate(sel):
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        elif depth == 0 and ch in " >+~":
            return sel[:i], sel[i:].lstrip()
    return sel, ""


ROOT_TOKEN = re.compile(r"\.(?:%s)(?![\w-])|:not\(\.(?:%s)\)" % (("|".join(ROOT_CLASSES),) * 2))


def is_root_compound(comp):
    """True for a compound that matches <html>: html..., :root..., or only root
    classes such as .js:not(.reduced) or .js.is-loaded."""
    if re.match(r"^(html|:root)(?![\w-])", comp):
        return True
    return comp.startswith(".") and ROOT_TOKEN.sub("", comp) == ""


def scope_selector(sel):
    if sel == ":root":
        # Custom properties also go on the wrapper: Elementor containers set
        # variables with the same names (--display, for one) on their own
        # elements, and the nearest definition wins.
        return [sel, SCOPE]
    if sel.startswith(":root"):
        return [sel]
    if sel == "html":
        return [sel]
    if sel == "body":
        # Body styles also go on the wrapper: the Elementor kit styles <body>
        # with a class selector, which would otherwise win.
        return ["body", SCOPE]
    if sel == "*" or sel.startswith("*::") or sel.startswith("*:"):
        return [SCOPE if sel == "*" else SCOPE + sel[1:], f"{SCOPE} {sel}"]
    comp, rest = first_compound(sel)
    if comp == "body" and rest:
        return [f"{SCOPE} {rest}"]
    if is_root_compound(comp):
        return [f"{comp} {SCOPE} {rest}".strip() if rest else f"{comp} {SCOPE}"]
    return [f"{SCOPE} {sel}"]


def scope_rules(rules):
    out = []
    for rule in rules:
        if rule.type == "qualified-rule":
            prelude = tinycss2.serialize(rule.prelude).strip()
            sels = []
            for s in split_selectors(prelude):
                sels.extend(scope_selector(re.sub(r"\s+", " ", s)))
            out.append(", ".join(sels) + " {" + tinycss2.serialize(rule.content) + "}")
        elif rule.type == "at-rule":
            kw = rule.lower_at_keyword
            head = "@" + rule.at_keyword + tinycss2.serialize(rule.prelude)
            if rule.content is None:
                out.append(head + ";")
            elif kw in ("media", "supports", "container", "layer"):
                inner = tinycss2.parse_rule_list(rule.content, skip_comments=True, skip_whitespace=True)
                out.append(head + " {\n" + "\n".join(scope_rules(inner)) + "\n}")
            else:  # @keyframes, @font-face, @property: keep as they are
                out.append(head + "{" + tinycss2.serialize(rule.content) + "}")
        elif rule.type == "comment":
            continue
    return out


def build_css():
    src = (ROOT / "assets/home/home.css").read_text()
    rules = tinycss2.parse_stylesheet(src, skip_comments=True, skip_whitespace=True)
    head = (
        "/* Voxlumedia homepage, WordPress build. Generated by tools/build_wp_home.py from\n"
        "   assets/home/home.css: every rule is scoped to #vxl-home. Do not edit by hand. */\n"
    )
    # Isolation from the site's global CSS (Astra, the Elementor kit, plugins):
    # every element inside the homepage first reverts to the browser defaults,
    # exactly as on the standalone staging page; the design's own rules, which
    # come later with equal or higher specificity, then apply on top. SVG
    # (presentation attributes) and replaced elements (width/height attributes)
    # are left out of the reset.
    guard = (
        # Astra sets html { font-size: 106.25% }; the design is sized in rem for 16px.
        f"html:has({SCOPE}) {{ font-size: 100%; }}\n"
        f"{SCOPE} :where(:not(svg, svg *, img, canvas, video, picture, source, iframe)) {{ all: revert; }}\n"
        # Chrome applies [hidden] as a presentational hint, which the reset above
        # removes; restore it at the same weight the browser default has.
        f"{SCOPE} :where([hidden]) {{ display: none; }}\n"
        f"html.vxl-late {SCOPE} .loader {{ display: none; }}\n"
        f".elementor-widget-html:has({SCOPE}), .elementor-widget-html:has({SCOPE}) > .elementor-widget-container"
        " { width: 100%; max-width: none; margin: 0; padding: 0; }\n"
    )
    return head + guard + "\n".join(scope_rules(rules)) + "\n"


def to_site_url(href):
    if href.startswith(("http:", "https:", "mailto:", "tel:", "#", "//")):
        return href
    path, _, frag = href.partition("#")
    path = re.sub(r"(^|/)index\.html$", r"\1", path)
    url = SITE + path
    return url + ("#" + frag if frag else "")


def build_widget(asset_base):
    html = (ROOT / "index.html").read_text()
    assert re.search(r"<script>\s*document\.documentElement\.classList.*?</script>", html, re.S)
    # WordPress variant of the staging head script. AirLift (the site's speed
    # plugin) holds every script back until the visitor interacts, so this one
    # can run seconds after the page is already on screen (AirLift also
    # rebuilds the document then, so readyState cannot tell). When it runs
    # more than a second after navigation the intro is skipped: no loader, no
    # hidden text; content already in view stays visible and everything below
    # still reveals on scroll.
    head_script = (
        "<script>(function () { var d = document.documentElement;\n"
        "  if (matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('reduced');\n"
        "  if (performance.now() < 1000) { d.classList.add('js'); return; }\n"
        "  document.querySelectorAll('#vxl-home .reveal').forEach(function (el) {\n"
        "    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); });\n"
        "  d.classList.add('js', 'is-loaded', 'vxl-late'); })();</script>"
    )
    body = re.search(r"<body>\s*(.*?)\s*</body>", html, re.S).group(1)
    # Drop the staging chat (the site keeps its LeadConnector chat) and the page script.
    body = re.sub(r"\s*<!--[^>]*[Cc]hat[^>]*-->\s*", "\n", body)
    body = re.sub(r'<div class="chat" data-chat hidden>.*?\n</div>\n', "", body, flags=re.S)
    body = re.sub(r'<script src="assets/home/home\.js[^"]*"[^>]*></script>', "", body)
    assert "data-chat" not in body, "staging chat markup still present"
    # Links and assets.
    body = re.sub(r'href="([^"]+)"', lambda m: 'href="%s"' % to_site_url(m.group(1)), body)
    # Site images: the staging copy points at AirLift's optimised copies; use the
    # originals (AirLift optimises them again on the live page). The brand icon
    # has no original at that size, so it ships with the CDN assets.
    body = body.replace(
        'src="wp-content/uploads/al_opt_content/IMAGE/voxlumedia.com/wp-content/uploads/2026/10/icon-v-480.png.bv.webp"',
        f'src="{asset_base}media/brand/icon-v-480.webp"')
    body = re.sub(r'src="wp-content/uploads/al_opt_content/IMAGE/voxlumedia\.com/(wp-content/uploads/[^"]+?)\.bv\.webp"',
                  lambda m: f'src="{SITE}{m.group(1)}"', body)
    body = body.replace('src="media/', f'src="{asset_base}media/')
    body = body.replace('data-frames-desktop="media/', f'data-frames-desktop="{asset_base}media/')
    body = body.replace('data-frames-mobile="media/', f'data-frames-mobile="{asset_base}media/')
    assert 'index.html' not in body and '"media/' not in body and 'src="wp-content' not in body, "relative URL left"
    # The icon sprite stays inline so the arrows show before AirLift lets any
    # script run; home.wp.js only adds it if an older widget lacks it.
    sprite = re.search(r'<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">.*?</svg>', body, re.S).group(0)
    fonts = re.search(r'<link rel="stylesheet" href="(https://fonts\.googleapis\.com[^"]+)"', html).group(1)
    # Stylesheets load through @import in an inline <style>: AirLift defers
    # every <link rel="stylesheet"> on pages it has profiled (the front page),
    # which left the page unstyled for seconds, but leaves inline styles alone.
    parts = [
        "<!-- Voxlumedia homepage v2. Generated by tools/build_wp_home.py; edit the repo, not this widget. -->",
        head_script,
        '<link rel="preconnect" href="https://fonts.googleapis.com">',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
        f"<style>@import url('{fonts}');</style>",
        f'<link rel="preload" as="image" href="{asset_base}media/hero/ryan-header-poster.webp" fetchpriority="high">',
        f"<style>@import url('{asset_base}home/home.wp.css');</style>",
        '<div class="vxl-home" id="vxl-home">',
        body,
        "</div>",
        f'<script src="{asset_base}home/home.wp.js" defer></script>',
        "<!-- LeadConnector Chat Widget Script -->",
        LEADCONNECTOR,
    ]
    return "\n".join(parts) + "\n", sprite


def compact(html):
    """Smaller widget markup: no comments (except the first line), collapsed
    whitespace, single-quoted attributes. Rendering is unchanged."""
    first, rest = html.split("\n", 1)
    rest = re.sub(r"<!--(?!\[).*?-->", "", rest, flags=re.S)
    rest = re.sub(r"\s*\n\s*", " ", rest)
    rest = re.sub(r'="([^"\']*)"', r"='\1'", rest)
    return first + "\n" + rest.strip() + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--asset-base", required=True, help="URL ending in / that serves home/ and media/")
    args = ap.parse_args()
    base = args.asset_base if args.asset_base.endswith("/") else args.asset_base + "/"
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "home.wp.css").write_text(build_css())
    widget, sprite = build_widget(base)
    inject = (
        "/* WordPress build: adds the icon sprite the widget leaves out. */\n"
        "(function () { var h = document.querySelector('.vxl-home');\n"
        "  if (h && !document.getElementById('i-arrow')) h.insertAdjacentHTML('afterbegin', %s); })();\n"
        % json.dumps(sprite)
    )
    (OUT / "home.wp.js").write_text(inject + (ROOT / "assets/home/home.js").read_text())
    (OUT / "widget.html").write_text(compact(widget))
    print("wrote", *(p.relative_to(ROOT) for p in sorted(OUT.iterdir())))


if __name__ == "__main__":
    main()
