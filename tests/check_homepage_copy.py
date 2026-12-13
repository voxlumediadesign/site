"""Copy-lock check for the homepage redesign (PRD section 4).

Usage:
  python3 tests/check_homepage_copy.py --baseline ORIGINAL.html --write   # (re)build the fixture
  python3 tests/check_homepage_copy.py                                    # compare index.html with the fixture

Every visible string and link target of the original homepage must still be present in the redesigned
index.html, except the strings listed in "approved_changes" (header UX-writing rewrite and removed widgets).
"""
import argparse, html, json, os, re, sys
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
FIXTURE = os.path.join(HERE, 'fixtures', 'homepage-content-baseline.json')
SKIP_TAGS = {'script', 'style', 'noscript', 'svg', 'template'}


class Extract(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0
        self.texts, self.links = [], []

    def handle_starttag(self, tag, attrs):
        if tag in SKIP_TAGS:
            self.skip += 1
        a = dict(attrs)
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        if tag == 'img' and a.get('alt'):
            self.texts.append(a['alt'])
        if a.get('aria-label') and tag == 'a':
            self.texts.append(a['aria-label'])

    def handle_endtag(self, tag):
        if tag in SKIP_TAGS and self.skip:
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip:
            t = ' '.join(data.split())
            if t:
                self.texts.append(t)


def norm_link(h):
    h = html.unescape(h).strip()
    h = re.sub(r'^https://voxlumedia\.com/', '', h)
    h = re.sub(r'(^|/)index\.html', r'\1', h)
    h = h.replace('services/real-estate-photography/', 'real-estate-photography/')
    h = re.sub(r'\.html$', '', h)
    return h.rstrip('/') or '/'


def extract(path):
    p = Extract()
    p.feed(open(path, encoding='utf-8').read())
    return p


def flat(texts):
    return ' '.join(' '.join(texts).split())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--baseline')
    ap.add_argument('--write', action='store_true')
    ap.add_argument('--page', default=os.path.join(HERE, '..', 'index.html'))
    args = ap.parse_args()

    if args.write:
        fx = json.load(open(FIXTURE, encoding='utf-8')) if os.path.exists(FIXTURE) else {}
        approved = fx.get('approved_changes', {})
        drop = set(approved.get('removed_strings', [])) | set(approved.get('rewritten_strings', {}).keys())
        b = extract(args.baseline)
        strings, seen = [], set()
        for t in b.texts:
            if t in drop or t in seen or t.startswith('context.'):
                continue
            seen.add(t)
            strings.append(t)
        links = sorted({norm_link(h) for h in b.links if h and not h.startswith('#') and norm_link(h) not in set(approved.get('removed_links', []))})
        fx.update({'source': 'https://voxlumedia.com/ (static snapshot, 2026-12-11; text verified identical to live on 2026-12-13)', 'strings': strings, 'links': links})
        json.dump(fx, open(FIXTURE, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
        print(f'wrote {len(strings)} strings, {len(links)} links')
        return 0

    fx = json.load(open(FIXTURE, encoding='utf-8'))
    page = extract(args.page)
    text = flat(page.texts)
    links = {norm_link(h) for h in page.links}
    missing = [s for s in fx['strings'] if ' '.join(s.split()) not in text]
    missing_links = [l for l in fx['links'] if l not in links]
    for new in fx['approved_changes'].get('rewritten_strings', {}).values():
        if new and ' '.join(new.split()) not in text:
            missing.append(f'[approved replacement not found] {new}')
    print(f"strings checked: {len(fx['strings'])}, missing: {len(missing)}")
    print(f"links checked: {len(fx['links'])}, missing: {len(missing_links)}")
    for m in missing:
        print('  MISSING TEXT:', m)
    for m in missing_links:
        print('  MISSING LINK:', m)
    return 1 if missing or missing_links else 0


if __name__ == '__main__':
    sys.exit(main())
