# 職業的圖：老師 2027-01-01（訊息 190 第 1 點 (2)）給的 6 張綠幕圖（一張 ＝ 男生＋女生）➜ 12 張 640x640 webp
#   python3 -I jobpic/_make.py 原圖資料夾 輸出資料夾      原圖 ＝ 老師雲端「職業人物圖」01_teachers … 06_farmers，改名 teacher.jpg student.jpg doctor.jpg nurse.jpg cook.jpg farmer.jpg
# 做法：綠幕去背 ➜ 男女分開 ➜ 只留上半身＋手上的東西（小小的看也清楚）➜ 淡色底、圓角。老師那一張：黑板留給兩個人，另一個人的手和教鞭擦掉
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
S, O = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
K = 2720 / 2576          # 下面的座標是用寬 2576 的圖量的
N = 640
def load(n): return np.asarray(Image.open(S + n + '.jpg').convert('RGB')).astype(np.float32)
def key(a):
    R, G, B = a[..., 0], a[..., 1], a[..., 2]; mx = np.maximum(R, B); g = G - mx
    al = 1 - np.clip((g - 34) / (96 - 34), 0, 1)
    G2 = np.where(g > 0, mx + np.clip(g, 0, 26) * .55, G)      # 葉子、蔬菜本來就是綠的 ➜ 只壓掉邊邊的綠光
    A = Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.9))
    return np.stack([R, G2, B], -1), np.asarray(A).astype(np.float32) / 255
def box(a, x0, y0, x1, y1): return a[round(y0 * K):round(y1 * K), round(x0 * K):round(x1 * K)]
def put(a, x0, y0, x1, y1, fx, fy, f=(16, 16, 16, 16), ref=None):
    """(x0,y0)-(x1,y1) 這一塊換成乾淨的黑板（或木框）：顏色從 (fx(x), fy(y)) 拿；f ＝ 左上右下的邊要多柔和；ref ＝ 用哪兩塊比亮度"""
    X0, Y0, X1, Y1 = [round(v * K) for v in (x0, y0, x1, y1)]; x = np.arange(X0, X1); y = np.arange(Y0, Y1)
    sx = np.round(np.array([fx(v / K) for v in x]) * K).astype(int); sy = np.round(np.array([fy(v / K) for v in y]) * K).astype(int); src = a[np.ix_(sy, sx)].copy()
    if ref: src += np.median(box(a, *ref[0]).reshape(-1, 3), 0) - np.median(box(a, *ref[1]).reshape(-1, 3), 0)
    def ramp(n, p, q): i = np.arange(n); r = np.ones(n); r = np.minimum(r, (i + 1) / (p * K)) if p else r; return np.minimum(r, (n - i) / (q * K)) if q else r
    m = np.minimum.outer(np.clip(ramp(len(y), f[1], f[3]), 0, 1), np.clip(ramp(len(x), f[0], f[2]), 0, 1))[..., None]; a[Y0:Y1, X0:X1] = a[Y0:Y1, X0:X1] * (1 - m) + src * m
def heal(a, poly, n=420):
    """教鞭蓋住粉筆字的地方：從旁邊的顏色慢慢填進來"""
    im = Image.new('L', (a.shape[1], a.shape[0]), 0); ImageDraw.Draw(im).polygon([(x * K, y * K) for x, y in poly], fill=255)
    m = np.asarray(im) > 0; ys, xs = np.where(m); y0, y1, x0, x1 = ys.min() - 3, ys.max() + 4, xs.min() - 3, xs.max() + 4
    p = a[y0:y1, x0:x1].copy(); q = m[y0:y1, x0:x1]; p[q] = p[~q].mean(0)
    for _ in range(n):
        r = (np.roll(p, 1, 0) + np.roll(p, -1, 0) + np.roll(p, 1, 1) + np.roll(p, -1, 1)) / 4; p[q] = r[q]
    a[y0:y1, x0:x1] = p
BG = dict(teacher=('#FFF3D6', '#FFDFA6'), student=('#DDF1FF', '#A9D8FF'), doctor=('#D6ECFF', '#8FC4F2'), nurse=('#DDF7F0', '#A6E3D3'), cook=('#FFE9BF', '#FFC36B'), farmer=('#D4F0FF', '#BFE59A'))
def bg(k):
    c = [np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) for h in BG[k]]; t = np.linspace(0, 1, N)[:, None, None]
    return Image.fromarray(np.broadcast_to(c[0] * (1 - t) + c[1] * t, (N, N, 3)).astype(np.uint8)).convert('RGBA')
def one(k, s, rgb, al, x0, y0, w, lim):
    """x0,y0,w ＝ 正方形的範圍；lim ＝ 只留這個左右範圍裡的（另一個人不要）"""
    al = al.copy(); H, W = al.shape; al[:, :max(0, round(lim[0] * K))] = 0; al[:, round(lim[1] * K):] = 0
    im = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), al * 255]).astype(np.uint8), 'RGBA')
    X, Y, Z = round(x0 * K), round(y0 * K), round(w * K); c = Image.new('RGBA', (Z, Z), (0, 0, 0, 0)); c.paste(im.crop((max(0, X), max(0, Y), min(W, X + Z), min(H, Y + Z))), (max(0, -X), max(0, -Y)))
    c = c.resize((N, N), Image.LANCZOS); b = bg(k); a = c.getchannel('A').filter(ImageFilter.GaussianBlur(9)).point(lambda v: int(v * .30))
    sh = Image.new('RGBA', (N, N), (20, 30, 70, 0)); sh.putalpha(a); t = Image.new('RGBA', (N, N), (0, 0, 0, 0)); t.paste(sh, (0, 8)); b.alpha_composite(t); b.alpha_composite(c)
    r = Image.new('L', (N * 2, N * 2), 0); ImageDraw.Draw(r).rounded_rectangle([0, 0, N * 2 - 1, N * 2 - 1], radius=84, fill=255); b.putalpha(r.resize((N, N), Image.LANCZOS))
    b.save(O + k + '_' + s + '.webp', quality=84, method=6); print(k, s, os.path.getsize(O + k + '_' + s + '.webp') // 1024, 'KB')
os.makedirs(O, exist_ok=True)
a = load('teacher'); m = a.copy(); f = a.copy()
# 男老師：擦掉右邊女老師的手、教鞭、影子（先補粉筆字 C，再換黑板，最後換木框）
heal(m, [(1380, 418), (1398, 418), (1474, 502), (1456, 518)]); put(m, 1384, 474, 1529, 740, lambda x: x - 148, lambda y: y, (16, 14, 0, 16), ((1390, 742, 1526, 800), (1242, 742, 1378, 800))); put(m, 1529, 520, 1566, 700, lambda x: x - 2.4, lambda y: y - 205, (0, 30, 0, 30))   # 木框有一點斜 ➜ 往旁邊移 2.4
# 女老師：擦掉左邊男老師的手、教鞭
def fold(y): d = 684 - y; return 684 + d if d <= 134 else 818 - (d - 134)
heal(f, [(1240, 406), (1222, 404), (1140, 500), (1158, 516)]); put(f, 1046, 472, 1244, 684, lambda x: x, fold, (0, 14, 16, 0)); put(f, 1011, 520, 1046, 700, lambda x: x + 2.4, lambda y: y - 205, (0, 30, 0, 30))
o, al = key(m); al[:round(842 * K), round(1563 * K):] = 0; one('teacher', 'm', o, al, 545, 84, 1040, (0, 1574)); o, al = key(f); al[:round(842 * K), :round(1012 * K)] = 0; one('teacher', 'f', o, al, 992, 130, 1030, (1002, 2576))
P = dict(student=((370, 92, 920, (0, 1300)), (1306, 100, 900, (1300, 2576))), doctor=((650, 60, 810, (0, 1291)), (1180, 112, 780, (1291, 2576))), nurse=((650, 70, 810, (0, 1298)), (1162, 112, 790, (1298, 2576))),
         cook=((590, 48, 870, (0, 1318)), (1126, 84, 860, (1318, 2576))), farmer=((224, 52, 1160, (0, 1300)), (1200, 100, 1130, (1300, 2576))))
for k in P:
    o, al = key(load(k)); one(k, 'm', o, al, *P[k][0]); one(k, 'f', o, al, *P[k][1])
