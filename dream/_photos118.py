#!/usr/bin/env python3
"""dream/_photos118.py — 2026-12-14 第一百一十八次（老師 Q-A 丙：15 個 新 職業＋合理 的 地點）
照片 ＝ Pexels（網路 搜尋 找 號碼 ➜ 一張 一張 下載 看過 才 選；不放 口罩、太 暗、可怕 的 火災 現場）。
存 dream/ph/<職業>_<n>_w.jpg（960×720）、_s.jpg（720×720）＋credits.json；地點 pl_<地點>_* ＋ places.json。
用法：python3 -I dream/_photos118.py"""
import json, os, io, urllib.request
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(D, 'ph')
JOB = {'programmer': [12899156, 4974912], 'game designer': [3862372, 340152], 'pharmacist': [8657359, 14797859], 'zookeeper': [30432265, 26665415],
       'hairdresser': [7755222, 3356170], 'kindergarten teacher': [8422205, 8364069], 'firefighter': [2030190, 3013676], 'architect': [17077378, 9618455],
       'coach': [6767216, 6767248], 'writer': [3278767, 6653908], 'lawyer': [34817105, 34078755], 'photographer': [18325094, 18605576],
       'florist': [5413724, 3933005], 'flight attendant': [20060357], 'farmer': [4975359, 4975386]}
PL = {'office': 1170412,   # 2026-12-17 第一百二十四次 老師：辦公室 照片 不 滿意 ➜ 換（原本 40325299）
       'library': 7244565, 'pharmacy': 14797864, 'zoo': 6796845, 'salon': 7750124, 'kinder': 8088099, 'city': 2815184,
      'court': 14766052, 'flower': 25945747, 'plane': 23848586, 'farm': 4386733}
def get(n): return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request('https://images.pexels.com/photos/%d/pexels-photo-%d.jpeg?auto=compress&w=1600' % (n, n), headers={'User-Agent': 'curl/8.5.0'}), timeout=60).read())).convert('RGB')
def crop(im, W, H):
    r = max(W / im.width, H / im.height); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2; return im.crop((x, y, x + W, y + H))
def save(im, f): crop(im, 960, 720).save(os.path.join(OUT, f + '_w.jpg'), quality=84); crop(im, 720, 720).save(os.path.join(OUT, f + '_s.jpg'), quality=84)
CR = json.load(open(os.path.join(OUT, 'credits.json'))); PJ = json.load(open(os.path.join(OUT, 'places.json')))
for en, ns in JOB.items():
    CR[en] = []
    for i, n in enumerate(ns):
        f = en.replace(' ', '_') + '_' + str(i + 1); save(get(n), f)
        CR[en].append({'f': f, 'id': n, 'by': 'Pexels', 'lic': 'Pexels License（免費 使用）', 'url': 'https://www.pexels.com/photo/%d/' % n}); print(f)
for k, n in PL.items():
    save(get(n), 'pl_' + k); PJ[k] = {'f': 'pl_' + k, 'id': n, 'by': 'Pexels', 'lic': 'Pexels License（免費 使用）', 'url': 'https://www.pexels.com/photo/%d/' % n}; print(k)
json.dump(CR, open(os.path.join(OUT, 'credits.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(PJ, open(os.path.join(OUT, 'places.json'), 'w'), ensure_ascii=False, indent=1)
