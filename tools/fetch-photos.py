#!/usr/bin/env python3
"""Find and download freely licensed photos from Wikimedia Commons.

  fetch-photos.py search OUTDIR [KEY=QUERY ...]   save candidate thumbnails and candidates.json for review (resumable)
  fetch-photos.py build OUTDIR KEY=N [KEY=N ...]  put the chosen candidates in photos/ and update js/photos.js

Requests go out one at a time and wait as long as the server asks.
Needs: pip install pillow
"""
import html, io, json, pathlib, re, sys, time, urllib.error, urllib.parse, urllib.request
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
API = 'https://commons.wikimedia.org/w/api.php'
UA = {'User-Agent': 'itinerary-photo-fetcher/1.0 (static travel page)'}
OK = re.compile(r'^(CC0|CC BY(-SA)? [\d.]+|Public domain)', re.I)

QUERIES = {
  '1-1': 'Oslo Central Station building', '1-2': 'Oslo Opera House roof', '1-3': 'Bjørvika Oslo waterfront Sørenga',
  '2-1': 'Vigeland Sculpture Park Oslo Monolith', '2-2': 'Fram Museum ship Oslo', '2-3': 'Munch museum Bjørvika Lambda', '2-4': 'Grünerløkka Oslo street',
  '3-1': 'Bergen Line train Finse', '3-2': 'Flåm Railway train', '3-3': 'Brekkefossen Flåm', '3-4': 'Ægir brewery Flåm',
  '4-1': 'Stegastein viewpoint', '4-2': 'Nærøyfjord ferry', '4-3': 'Voss station Norway', '4-4': 'Bryggen Bergen',
  '5-1': 'Fløibanen Bergen', '5-2': 'Bergen fish market', '5-3': 'KODE art museum Bergen', '5-4': 'Skillingsbolle',
  '6-1': 'Ålesund Airport Vigra', '6-2': 'Brosundet Ålesund', '6-3': 'Ålesund view from Aksla', '6-4': 'Alnes lighthouse Godøy',
  '7-1': 'Eidsdal Linge ferry', '7-2': 'Ørnesvingen Geirangerfjord', '7-3': 'Geirangerfjord kayak', '7-4': 'Flydalsjuvet Geiranger',
  '8-1': 'Dalsnibba viewpoint', '8-2': 'Seven Sisters waterfall Geirangerfjord ferry', '8-3': 'Stranda Norway fjord village', '8-4': 'Bacalao Norwegian dish klippfisk',
  '9-1': 'Harstad/Narvik Airport Evenes', '9-2': 'E10 road Lofoten', '9-3': 'Svolvær harbour', '9-4': 'Laukvik Lofoten midnight sun',
  '10-1': 'Henningsvær stadium', '10-2': 'Lofotr Viking Museum Borg longhouse', '10-3': 'Haukland beach Lofoten', '10-4': 'Reine rorbuer Lofoten',
  '11-1': 'Reinebringen view', '11-2': 'Å i Lofoten village', '11-3': 'Nusfjord', '11-4': 'Svolvær Lofoten',
  '12-1': 'Lofast E10 road', '12-2': 'Bjerkvik', '12-3': 'Balsfjord Troms', '12-4': 'Tromsø city bridge',
  '13-1': 'Polar Museum Tromsø', '13-2': 'Storgata Tromsø', '13-3': 'Arctic Cathedral Tromsø', '13-4': 'Fjellheisen Tromsø midnight sun',
  '14-1': 'Norwegian waffles brunost', '14-2': 'Tromsø Airport Langnes', '14-3': 'Oslo Airport Gardermoen terminal',
}

def get(url):
    for n in range(40):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or n == 39: raise
            wait = e.headers.get('Retry-After', '')
            time.sleep(max(int(wait) if wait.isdigit() else 0, 3))

def api(**kw):
    for n in range(20):
        r = json.loads(get(API + '?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'formatversion': 2, **kw})))
        if 'error' not in r: return r
        time.sleep(6)
    raise SystemExit(r['error'])

PROP = dict(prop='imageinfo', iiprop='url|size|mime|extmetadata', iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl|ImageDescription|DateTimeOriginal')

def info(page, width):
    i = page['imageinfo'][0]; m = i.get('extmetadata', {})
    clean = lambda k: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.get(k, {}).get('value', '')))).strip()
    return {'title': page['title'], 'w': i['width'], 'h': i['height'], 'mime': i['mime'], 'thumb': (i.get('thumburl') or i['url']).split('?')[0].replace('thumb.wikimedia.org', 'upload.wikimedia.org'), 'source': i['descriptionurl'],
            'author': clean('Artist')[:80] or 'Unknown (check the file page by hand)', 'license': clean('LicenseShortName'), 'licenseUrl': clean('LicenseUrl'), 'desc': clean('ImageDescription')[:160]}

def search(q, n=6):
    r = api(generator='search', gsrsearch=q + ' filetype:bitmap', gsrnamespace=6, gsrlimit=40, iiurlwidth=330, **PROP)
    pages = sorted(r.get('query', {}).get('pages', []), key=lambda p: p['index'])
    out = [info(p, 330) for p in pages if p.get('imageinfo')]
    return [c for c in out if c['mime'] == 'image/jpeg' and OK.match(c['license']) and c['w'] >= 1200 and 1.2 <= c['w'] / c['h'] <= 2.2][:n]

def main():
    mode, out = sys.argv[1], pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    args = dict(a.split('=', 1) for a in sys.argv[3:])
    f = out / 'candidates.json'; db = json.loads(f.read_text()) if f.exists() else {}
    if mode == 'search':
        for k, q in (args or {k: q for k, q in QUERIES.items() if k not in db}).items():
            found = search(q)
            for n, c in enumerate(found): (out / f'{k}_{n}.jpg').write_bytes(get(c['thumb']))
            db[k] = found; f.write_text(json.dumps(db, ensure_ascii=False, indent=1))
            print(k, len(found), flush=True); time.sleep(1.5)
        return
    js = ROOT / 'js/photos.js'; head = '// Generated by tools/fetch-photos.py from Wikimedia Commons. Key: day-item (1-based).\nexport const PHOTOS = '
    d = json.loads(js.read_text().split('PHOTOS = ', 1)[1].rstrip().rstrip(';'))
    for k, n in args.items():
        c = db[k][int(n)]
        im = Image.open(io.BytesIO(get(c['thumb'].replace('/330px-', '/960px-')))).convert('RGB')
        im.save(ROOT / f'photos/{k}.webp', quality=76, method=6)
        d[k] = {**({'note': d[k]['note']} if d.get(k, {}).get('note') else {}), 'file': f'{k}.webp', 'w': im.width, 'h': im.height, **{x: c[x] for x in ('author', 'license', 'licenseUrl', 'source')}}
    d = dict(sorted(d.items(), key=lambda x: [int(v) for v in x[0].split('-')]))
    js.write_text(head + json.dumps(d, ensure_ascii=False, indent=1) + ';\n'); print(len(d), 'photos')

main()
