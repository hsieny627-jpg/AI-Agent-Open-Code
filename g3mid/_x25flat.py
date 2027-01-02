# g3mid/_x25flat.py — _x25flat.js 用的：PNG ➜ webp；去背 ＝ 同一張拍在黑底、白底上，兩張相減
import sys, os, json, glob
from PIL import Image
import numpy as np
src, out = sys.argv[1], sys.argv[2]; tot = 0
def cut(b, n):
    k, w = [np.asarray(Image.open(os.path.join(src, b + '.' + c + n + '.png')).convert('RGB')).astype('float32') / 255 for c in 'kw']
    d = w - k; d0 = np.maximum(np.median(d[:40].reshape(-1, 3), axis=0), 1e-3); al = np.clip(1 - (d / d0).mean(axis=2), 0, 1); al = np.where(al < .03, 0, al)
    return (np.dstack([np.clip(k / np.maximum(al[..., None], .02), 0, 1), al]) * 255).round().astype('uint8')
def save(im, f, q):
    global tot; f = os.path.join(out, f); im.save(f, 'WEBP', quality=q, method=6); tot += os.path.getsize(f); print(os.path.basename(f), im.size, os.path.getsize(f) // 1024, 'KB')
for j in sorted(glob.glob(os.path.join(src, '*.json'))):
    b = os.path.basename(j)[:-5]; m = json.load(open(j)); g, v, who = b.split('_')
    if m['sp']:
        A = [cut(b, str(n)) for n in (0, 1) if os.path.exists(os.path.join(src, b + '.k%d.png' % n))]; ys, xs = np.where(np.max([a[..., 3] for a in A], axis=0) > 12); bx = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)   # 開、關兩張切一樣大
        for n, a in enumerate(A):
            im = Image.fromarray(a, 'RGBA').crop(bx); im.thumbnail((540, 540), Image.LANCZOS); save(im, g + (str(n) if len(A) > 1 else '') + '.webp', 82)
        print('　', g, '畫面上', round((bx[2] - bx[0]) / 3), 'x', round((bx[3] - bx[1]) / 3)); continue
    two = g in ('drive', 'hoop')
    if not two or who == '24': save(Image.open(os.path.join(src, b + '.a.png')).convert('RGB'), (g + '_' + v if two else b) + '.webp', 74)   # 兩層的：場地只要一份
    if two: save(Image.fromarray(cut(b, '0'), 'RGBA'), ('car' if g == 'drive' else 'duo') + '_' + v + '_' + who + '.webp', 80)
print('一共', tot // 1024, 'KB')
