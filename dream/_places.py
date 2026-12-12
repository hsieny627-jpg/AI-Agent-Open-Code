#!/usr/bin/env python3
"""dream/_places.py — 第一百零六次（老師 6(9)：🎰 拉霸機 地點 沒有 真實 照片）
每 個 地點 一張 真實 照片（Pexels，一張 一張 看過 才 選；太空 ＝ NASA 國際太空站 照片，公有領域）。
存 dream/ph/pl_<地點>_w.jpg（960×720）、_s.jpg（720×720）；出處 ➜ dream/ph/places.json。
⚠ images.pexels.com 要 有 User-Agent（沒有 ＝ 403）；pexels.com 搜尋 頁 被 擋 ➜ 照片 號碼 用 網路 搜尋 找，再 一張 一張 看。
用法：python3 -I dream/_places.py"""
import json, os, io, urllib.request
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(D, 'ph')
PICK = {'park': 34962520, 'field': 22710670, 'stadium': 264279, 'gym': 7156048, 'hospital': 29948395, 'classroom': 36650154, 'room': 34992953, 'stage': 17815566,
        'bakery': 29380150, 'kitchen': 6035312, 'restaurant': 33948377, 'ahosp': 6234618, 'lab': 18471461, 'sky': 33836585, 'street': 109919}
NASA = {'space': 'iss048e046902'}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'curl/8.5.0'}), timeout=60).read()
def crop(im, W, H):
    r = max(W / im.width, H / im.height); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2; return im.crop((x, y, x + W, y + H))
P = {}
for k, n in PICK.items():
    im = Image.open(io.BytesIO(get('https://images.pexels.com/photos/%d/pexels-photo-%d.jpeg?auto=compress&w=1600' % (n, n)))).convert('RGB')
    P[k] = {'f': 'pl_' + k, 'id': n, 'by': 'Pexels', 'lic': 'Pexels License（免費 使用）', 'url': 'https://www.pexels.com/photo/%d/' % n}
    crop(im, 960, 720).save(os.path.join(OUT, 'pl_' + k + '_w.jpg'), quality=84); crop(im, 720, 720).save(os.path.join(OUT, 'pl_' + k + '_s.jpg'), quality=84); print(k, im.size)
for k, n in NASA.items():
    im = Image.open(io.BytesIO(get('https://images-assets.nasa.gov/image/%s/%s~large.jpg' % (n, n)))).convert('RGB')
    P[k] = {'f': 'pl_' + k, 'id': n, 'by': 'NASA', 'lic': '公有領域（NASA）', 'url': 'https://images.nasa.gov/details/' + n}
    crop(im, 960, 720).save(os.path.join(OUT, 'pl_' + k + '_w.jpg'), quality=84); crop(im, 720, 720).save(os.path.join(OUT, 'pl_' + k + '_s.jpg'), quality=84); print(k, im.size)
json.dump(P, open(os.path.join(OUT, 'places.json'), 'w'), ensure_ascii=False, indent=1)
