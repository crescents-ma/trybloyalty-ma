"""Compare the new build (dist/) against the previous site's SEO preservation map.
usage: python3 scripts/seo-diff.py   (run after `npm run build`)
Checks, for every URL the old site served with 200: same title, meta description, H1, canonical,
robots; and that a redirect exists for every old URL that is not a page any more."""
import csv, json, os, re, sys, html
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
redirects = {r['source']: r['destination'] for r in json.load(open(os.path.join(ROOT, 'vercel.json')))['redirects'] if 'has' not in r}

class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.d = {'h1': [], 'jsonld': []}; s._in = None; s._buf = ''
    def handle_starttag(s, t, a):
        a = dict(a)
        if t == 'title' or t == 'h1' or (t == 'script' and a.get('type') == 'application/ld+json'):
            s._in = t; s._buf = ''
        if t == 'meta' and a.get('name') in ('description', 'robots'): s.d[a['name']] = a.get('content')
        if t == 'link' and a.get('rel') == 'canonical': s.d['canonical'] = a.get('href')
    def handle_data(s, x):
        if s._in: s._buf += x
    def handle_endtag(s, t):
        if s._in == t:
            v = re.sub(r'\s+', ' ', s._buf).strip()
            if t == 'title': s.d['title'] = v
            elif t == 'h1': s.d['h1'].append(v)
            else: s.d['jsonld'].append(s._buf)
            s._in = None

def load(path):
    f = os.path.join(DIST, 'index.html') if path == '/' else os.path.join(DIST, path.lstrip('/').rstrip('/') + '.html')
    if not os.path.exists(f): return None
    p = P(); p.feed(open(f, encoding='utf-8').read()); return p.d

norm = lambda s: re.sub(r'\s+', ' ', html.unescape(s or '')).strip().replace('’', "'")
rows = list(csv.DictReader(open(os.path.join(ROOT, 'seo', 'seo_preservation_map.csv'))))
fails = 0
for r in rows:
    path = r['url'].replace('https://trybloyalty.ma', '') or '/'
    clean = path.rstrip('/') or '/'
    if r['status'] != '200' or clean in redirects:
        ok = clean in redirects or clean.rstrip('/') in redirects
        print(('OK   ' if ok else 'FAIL ') + f'{path} -> {redirects.get(clean, "NO REDIRECT")}'); fails += not ok; continue
    d = load(clean)
    if d is None:
        print(f'FAIL {path} missing in build'); fails += 1; continue
    probs = []
    if norm(d.get('title')) != norm(r['title']): probs.append(f"title: {d.get('title')!r} != {r['title']!r}")
    if norm(d.get('description')) != norm(r['meta_description']): probs.append('description differs')
    old_h1 = norm(r['h1'].split(' | ')[0]) if r['h1'] else ''
    if old_h1 and (not d['h1'] or norm(d['h1'][0]) != old_h1): probs.append(f"h1: {d['h1'][:1]} != {old_h1!r}")
    if len(d['h1']) != 1: probs.append(f"{len(d['h1'])} h1 tags")
    if (d.get('canonical') or '').rstrip('/') != (r['canonical'] or '').rstrip('/'): probs.append(f"canonical {d.get('canonical')} != {r['canonical']}")
    if (r['robots'] or '').startswith('noindex') != (d.get('robots') or '').startswith('noindex'): probs.append('robots differs')
    if not any('AggregateRating' in j for j in d['jsonld']): probs.append('rating markup missing')
    print(('OK   ' if not probs else 'FAIL ') + path + ('' if not probs else '  ' + '; '.join(probs)))
    fails += bool(probs)
print(f'\n{len(rows)} old URLs checked, {fails} problem(s)')
sys.exit(1 if fails else 0)
