#!/usr/bin/env python3
"""review2/_photos.py — 第八十五次（老師：寵物 圖 改成 真實 照片）
從 Openverse（集合 Flickr、Wikimedia 等 CC 照片 的 公開 搜尋；Wikimedia 直接 抓 會 被 擋 429）找 **可以 合法 重複 使用** 的 照片（CC0／公有領域／CC BY／CC BY-SA），優先「Quality images 精選 品質 照片」，
裁成 正方形 720px 存 review2/ph/<寵物>_<n>.jpg，出處（作者、授權、網址）寫進 review2/ph/credits.json（網站 照片 下面 一定 顯示 出處）。
用法：python3 review2/_photos.py [寵物 ...]    ➜ 之後 一定 要 人 看過 review2/ph/_sheet_*.jpg 才 能 用（不對 的 寫進 BAN）。"""
import json, os, re, sys, io, time, urllib.request, urllib.parse
from PIL import Image, ImageDraw, ImageOps
D = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(D, 'ph'); os.makedirs(OUT, exist_ok=True)
UA = {'User-Agent': 'school-english-site-photo-fetch/1.0 (education)'}
Q = {  # 寵物 ➜ 搜尋 字（英文；會 加 Quality images 先 找）
 'cat': 'domestic cat portrait', 'dog': 'dog portrait', 'fish': 'aquarium fish', 'turtle': 'turtle', 'bird': 'budgerigar',
 'rabbit': 'domestic rabbit', 'puppy': 'puppy', 'kitten': 'kitten', 'hamster': 'hamster', 'parrot': 'parrot', 'goldfish': 'goldfish',
 'frog': 'frog', 'duck': 'duck', 'mouse': 'mouse Mus musculus', 'lizard': 'lizard', 'hedgehog': 'hedgehog', 'pony': 'pony', 'snake': 'snake'}
N = 6
BAN = set(json.load(open(os.path.join(OUT, 'ban.json')))) if os.path.exists(os.path.join(OUT, 'ban.json')) else set()
OKLIC = re.compile(r'^(cc0|public domain|pd|cc by(-sa)? ?[1-4]\.0|cc by(-sa)?)', re.I)
def get(u, t=40):
    for i in range(6):
        try:
            time.sleep(0.4); return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=t).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500: raise
            time.sleep(5 * (i + 1))
    raise RuntimeError('429')
def api(q, lim):
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': q + ' filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': lim, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size', 'iiurlwidth': 900})
    j = json.loads(get(u))
    return sorted(j.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99))
def strip(h): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', h or '')).strip()
cred = json.load(open(os.path.join(OUT, 'credits.json'))) if os.path.exists(os.path.join(OUT, 'credits.json')) else {}
LIC = {'cc0': 'CC0', 'pdm': 'Public Domain', 'by': 'CC BY', 'by-sa': 'CC BY-SA'}
for k in (sys.argv[1:] or Q):
    got = [c for c in cred.get(k, []) if c['title'] not in BAN]; seen = {c['title'] for c in cred.get(k, [])} | BAN
    u = 'https://api.openverse.org/v1/images/?' + urllib.parse.urlencode({'q': Q[k], 'license': 'cc0,pdm,by,by-sa', 'page_size': 20, 'mature': 'false'})
    try: res = json.loads(get(u))['results']
    except Exception as e: print(k, 'search fail', e, flush=True); res = []
    if len([c for c in got]) >= N: res = []
    for p in res:
        if len(got) >= N: break
        t = p['id']
        if t in seen or (p.get('width') or 0) < 700 or (p.get('height') or 0) < 500: continue
        try: im = Image.open(io.BytesIO(get('https://api.openverse.org/v1/images/%s/thumb/?full_size=true' % p['id']))).convert('RGB')   # 原圖 網站（Flickr）會 擋 429；Openverse 的 縮圖 服務 不 擋
        except Exception: continue
        im = ImageOps.fit(im, (720, 720), Image.LANCZOS, centering=(0.5, 0.45))
        fn = '%s_%d.jpg' % (k, len(seen) + 1)
        im.save(os.path.join(OUT, fn), quality=82, optimize=True, progressive=True)
        got.append({'f': fn, 'title': t, 'by': (p.get('creator') or 'unknown')[:60], 'lic': LIC.get(p['license'], p['license']) + ' ' + (p.get('license_version') or ''), 'url': p.get('foreign_landing_url') or '', 'name': (p.get('title') or '')[:80]}); seen.add(t)
    cred[k] = got; print(k, len(got), flush=True)
    json.dump(cred, open(os.path.join(OUT, 'credits.json'), 'w'), ensure_ascii=False, indent=1)
# 給 人 看 的 對照 表（一張 18 列 ✕ 4）
ks = list(Q); W = 150
for part in range(0, len(ks), 9):
    sub = ks[part:part + 9]; sh = Image.new('RGB', (W * N + 110, W * len(sub)), 'white'); dr = ImageDraw.Draw(sh)
    for r, k in enumerate(sub):
        dr.text((4, r * W + 60), k, fill='black')
        for c, it in enumerate(cred.get(k, [])[:N]):
            sh.paste(Image.open(os.path.join(OUT, it['f'])).resize((W - 4, W - 4)), (110 + c * W, r * W + 2))
    sh.save(os.path.join(OUT, '_sheet_%d.jpg' % (part // 9)), quality=70)
