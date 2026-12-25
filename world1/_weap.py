# world1/_weap.py — 老師的六把武器（2026-12-25 訊息 44 新圖 09、10）➜ 立體：正面的形狀 ＋ 側面每一列的厚度
#   python world1/_weap.py 圖的資料夾（wp1.jpg wp2.jpg）輸出資料夾 ham sun ice scy spr bow
#   單位 ＝ 公尺；手握的地方 ＝ 原點，武器往 +y；檔頭的 tip、bs ＝ 刀光從哪裡到哪裡
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _prop import *
K = 1.68  # 下面的座標是縮成 1600 寬量的
def crop(f, x0, x1, y0, y1): return rd(f)[int(y0 * K):int(y1 * K), int(x0 * K):int(x1 * K)]
def ell(n): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n | 1, n | 1))
def hue(im): a = cv2.GaussianBlur(im, (0, 0), 1.); mx, mn = a.max(2), a.min(2); d = np.maximum(mx - mn, 1e-3); r, g, b = a[..., 0], a[..., 1], a[..., 2]; h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)); return h, d / np.maximum(mx, 1), mx
def win(h, a, b, s=.25): return sm(a - s, a, h) * (1 - sm(b, b + s, h))
class Weap:
    """a ＝ 正面、s ＝ 側面（同樣高）；cx ＝ 正面的中線；gy ＝ 手握的地方；S ＝ 一個像素幾公尺"""
    def __init__(w, a, s, cx, gy, L, z, W=512, H=1024, tol=16, er=0):
        w.a, w.s = a, s; w.m, w.ms = cut(a, tol), cut(s, tol)
        if er: w.m = cv2.erode(w.m, ell(er)); w.ms = cv2.erode(w.ms, ell(er))
        ys = np.flatnonzero(w.m.max(1)); w.y0, w.y1 = ys[0], ys[-1] + 1; w.S = L / (w.y1 - w.y0); w.cx, w.gy = cx * K, gy * K; w.z = z; w.M = Mesh(); w.A = Atl(W, H); w.W, w.H = W, H
        q = [np.flatnonzero(r) for r in w.ms]; h = np.array([(r[-1] + 1 - r[0]) / 2 if len(r) else np.nan for r in q]); ok = ~np.isnan(h); w.sh = np.interp(np.arange(len(h)), np.flatnonzero(ok), h[ok]); w.sh = cv2.GaussianBlur(w.sh.astype(np.float32).reshape(-1, 1), (0, 0), 2.).ravel()
        w.sc = np.array([(r[-1] + 1 + r[0]) / 2 if len(r) else np.nan for r in q]); w.Z = np.zeros(w.m.shape, np.float32)
        w.f = fillup(a, cv2.erode(w.m, ell(5))); w.R = w.A.add(cv2.resize(w.f, None, fx=z, fy=z, interpolation=cv2.INTER_AREA)); w.pts = []
    def X(w, x, y, z): return np.stack(np.broadcast_arrays((np.asarray(x) - w.cx) * w.S, (w.gy - np.asarray(y)) * w.S, np.asarray(z) * w.S), -1)
    def uv(w, x, y): return w.A.uv(w.R, np.asarray(x) / w.m.shape[1], np.asarray(y) / w.m.shape[0])
    def reg(w, *P):  # 幾個多邊形（1600 的座標，左上角 ＝ 這一塊的左上角）➜ 遮罩
        return np.maximum.reduce([inpoly(np.asarray(p, float) * K, w.m.shape) for p in P]) * w.m
    def T(w, k=1.): return (w.sh * k)[:, None] * np.ones((1, w.m.shape[1]), np.float32)
    def rnd(w, m, T, n=61, p=2.):  # 圓的：邊邊薄、中間厚
        d = cv2.distanceTransform(m, cv2.DIST_L2, 5); R = cv2.GaussianBlur(cv2.dilate(d, ell(n)), (0, 0), 3); t = np.clip(d / np.maximum(R, 1), 0, 1); return np.where(m > 0, T * (1 - (1 - t) ** p) ** (1 / p), 0)
    def bev(w, m, T, b): d = cv2.distanceTransform(m, cv2.DIST_L2, 5); return np.where(m > 0, T * np.clip(d / b, 0, 1), 0)
    def put(w, z, m): w.Z = np.where(m > 0, z, w.Z).astype(np.float32)
    def up(w, z, m=None): w.Z = np.maximum(w.Z, z if m is None else np.where(m > 0, z, 0)).astype(np.float32)
    def disc(w, x, y, r, L, n=26):  # 圓的凸起：L ＝ [(半徑比例, 高)…]
        x, y, r = x * K, y * K, r * K; YY, XX = np.mgrid[0:w.m.shape[0], 0:w.m.shape[1]]; q = np.hypot(XX - x, YY - y) / r; h = np.interp(q, [a for a, _ in L], [b * K for _, b in L]); w.Z = np.where(q <= L[-1][0], np.maximum(w.Z, h), w.Z).astype(np.float32); w.pts += [circ(x, y, r * a, n) for a, _ in L if a > .05] + [np.array([[x, y]])]
    def relief(w, m, grid=24, wall=1.2, d=22, eps=1.3, lv=(.16, .42), smz=.8):
        D = cv2.distanceTransform(m, cv2.DIST_L2, 5); P = list(w.pts); mx = D.max()
        for q in lv:  # 跟著外框縮進去的線（邊邊才會圓）
            R = cv2.GaussianBlur(cv2.dilate(D, ell(61)), (0, 0), 3); k = (D > np.maximum(2.5, R * q)).astype(np.uint8); cc, _ = cv2.findContours(k, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE); P += [resamp(cv2.approxPolyDP(c, 1.2, True)[:, 0].astype(float), d * 1.15) for c in cc if len(c) > 24]
        gx, gy = np.meshgrid(np.arange(grid / 2, m.shape[1], grid), np.arange(grid / 2, m.shape[0], grid)); gx = gx + (np.arange(len(gy))[:, None] % 2) * grid / 2; P += [np.stack([gx.ravel(), gy.ravel()], 1)]
        q = np.concatenate([np.asarray(p, float).reshape(-1, 2) for p in P]); iy, ix = np.clip(q[:, 1].astype(int), 0, m.shape[0] - 1), np.clip(q[:, 0].astype(int), 0, m.shape[1] - 1); q = q[D[iy, ix] > 3.]
        # 太近的點只留一個
        key = np.round(q / 7).astype(int); _, u = np.unique(key, axis=0, return_index=True); q = q[np.sort(u)]; Zs = cv2.GaussianBlur(w.Z, (0, 0), smz); f = lambda x, y: np.maximum(Zs[np.clip(np.round(y).astype(int), 0, m.shape[0] - 1), np.clip(np.round(x).astype(int), 0, m.shape[1] - 1)], .6)
        return relief(w.M, m, q, f, w.X, w.uv, d=d, eps=eps, wall=wall if callable(wall) else lambda x, y: np.full(np.shape(x), float(wall)))
    def spin(w, m, y0, y1, n=14, k=26, extra=(), kz=None):  # 圓的握把、棍子：每一列照正面的寬度轉一圈；kz ＝ 厚度照側面
        ys = np.unique(np.concatenate([np.linspace(y0 * K, y1 * K, k), np.asarray(extra, float) * K])); rows, us = [], []
        for y in ys:
            i = int(np.clip(y, 0, m.shape[0] - 1)); r = np.flatnonzero(m[i]); a, b = (r[0], r[-1] + 1) if len(r) else (w.cx, w.cx); c, h = (a + b) / 2, (b - a) / 2; t = np.arange(n + 1) / n * 2 * np.pi; hz = h if kz is None else w.sh[i] * kz; rows.append(w.X(c + np.sin(t) * h, np.full(n + 1, y), np.cos(t) * hz)); us.append(w.uv(c + np.sin(t) * max(h - 1.6, 0), np.full(n + 1, y)))
        w.M.grid(np.stack(rows), np.stack([u[:, 0] for u in us]), np.stack([u[:, 1] for u in us]))
        for q, fl in ((0, 1), (-1, 0)): r = rows[q]; c = r.mean(0); u = us[q]; w.M.tri(np.concatenate([r, c[None]]), np.concatenate([u, u.mean(0)[None]]), [[i, n + 1, i + 1] if fl == 0 else [i, i + 1, n + 1] for i in range(n)])
    def pipe(w, P, r, col, n=7, k=16):  # 彎彎的管子
        P = np.asarray(P, float); P = P * ([K, K, K] if P.shape[1] == 3 else [K, K]); P = np.concatenate([P, np.zeros((len(P), 1))], 1) if P.shape[1] == 2 else P; t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; from_ = np.linspace(0, t[-1], k)
        # 平滑（Catmull-Rom）
        Q = []; L = np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]])
        for s in from_: i = min(np.searchsorted(t, s, 'right') - 1, len(P) - 2); u = (s - t[i]) / (t[i + 1] - t[i]); a, b, c, d = L[i], L[i + 1], L[i + 2], L[i + 3]; Q.append(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3))
        Q = np.array(Q); D = np.gradient(Q, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); A = np.cross(D, [0, 0, 1.]); A /= np.maximum(np.linalg.norm(A, axis=1, keepdims=True), 1e-6); B = np.cross(D, A); th = np.arange(n + 1) / n * 2 * np.pi; g = Q[:, None] + r * K * (np.cos(th)[None, :, None] * A[:, None] + np.sin(th)[None, :, None] * B[:, None]); bar = np.zeros((12, 64, 3), np.float32) + np.asarray(col, np.float32); bar *= (1 - .55 * np.abs(np.linspace(-1, 1, 12)) ** 2)[:, None, None] * (1 - .22 * (np.arange(64) % 8 < 2))[None, :, None]; R = w.A.add(bar); U = w.A.uv(R, np.linspace(0, 1, k)[:, None] * np.ones((1, n + 1)), np.linspace(.05, .95, n + 1)[None] * np.ones((k, 1))); w.M.grid(w.X(g[..., 0], g[..., 1], g[..., 2]), U[..., 0], U[..., 1])
    def out(w, name, glow, kb=1., steel=0., tip=None, bs=None, crease=34, **hd):
        c = w.A.c; h, s, v = hue(c); mt = mats(c, np.clip(glow(h, s, v), 0, 1).astype(np.float32), kb); st = steel * (1 - sm(.22, .42, s)) * sm(40, 90, v) * (1 - mt[..., 2] / 200.); mt[..., 0] = np.maximum(mt[..., 0], st * 235); mt[..., 1] = np.maximum(mt[..., 1], st * 170); go = mt[..., 0] / 235.; f = lambda p: [round(float(q), 4) for q in w.X(p[0] * K, p[1] * K, 0.)]
        print('用到', w.A.y + w.A.h, '/', w.H); save(name, w.M, w.W, w.H, c, mt, dict(tip=f(tip), bs=f(bs), **hd), 88, crease)
def ham():  # 雷神鎚：鎚頭是橫的圓柱
    X0, Y0 = 40, 54; w = Weap(crop('wp1.jpg', X0, 362, Y0, 858), crop('wp1.jpg', 372, 560, Y0, 858), 199 - X0, 652 - Y0, 1.72, .60); P = lambda *L: [(x - X0, y - Y0) for x, y in L]; m = w.m; S = w.s
    hd = w.reg(P((44, 58), (356, 58), (356, 242), (232, 242), (228, 206), (170, 206), (166, 242), (44, 242))); cy = (151 - Y0) * K
    # 鎚頭：每一欄的高 ＝ 直徑
    xs = np.array([49.5, 52, 57, 62, 66, 80, 100, 118, 124, 127, 131, 139, 143, 147, 153, 158, 172, 199, 226, 240, 245, 251, 255, 259, 267, 271, 274, 280, 298, 318, 332, 336, 341, 346, 348.5]) - X0; r = []
    for x in xs: q = np.flatnonzero(hd[:int((206 - Y0) * K), int(np.clip(x * K, 0, m.shape[1] - 1))]); r.append(cy - q[0] if len(q) else 40.)
    r = np.array(r); n = 26; th = np.arange(n + 1) / n * 2 * np.pi; G = np.stack([w.X(np.full(n + 1, x * K), cy - np.cos(th) * q, np.sin(th) * q) for x, q in zip(xs, r)]); U = np.stack([w.uv(np.full(n + 1, x * K), cy - np.cos(th) * (q - 2.5)) for x, q in zip(xs, r)]); w.M.grid(G, U[..., 0], U[..., 1], flip=True)
    cap = S[int((66 - Y0) * K):int((236 - Y0) * K), int((381 - 372) * K):int((551 - 372) * K)]; cm = w.ms[int((66 - Y0) * K):int((236 - Y0) * K), int((381 - 372) * K):int((551 - 372) * K)]; R = w.A.add(cv2.resize(fillup(cap, cv2.erode(cm, ell(7))), (150, 150), interpolation=cv2.INTER_AREA))
    for i, sg in ((0, -1), (-1, 1)):  # 兩邊的圓面：金圈凸出來、中間凹進去
        rr = [(r[i], 0), (r[i] * .93, 6), (r[i] * .78, 6), (r[i] * .74, -4), (r[i] * .60, -9), (0.01, -7)]; G = np.stack([w.X(np.full(n + 1, xs[i] * K + sg * o * 1.2), cy - np.cos(th) * q, np.sin(th) * q) for q, o in rr]); U = np.stack([w.A.uv(R, .5 + np.sin(th) * .5 * q / r[i] * .97, .5 - np.cos(th) * .5 * q / r[i] * .97) for q, o in rr]); w.M.grid(G, U[..., 0], U[..., 1], flip=sg > 0)
    # 正面的大齒輪（兩面都有）
    g = w.reg([(199 - X0 + 45 * np.cos(t), 151 - Y0 + 45 * np.sin(t)) for t in np.linspace(0, 2 * np.pi, 40)]); D = np.hypot(*(np.mgrid[0:m.shape[0], 0:m.shape[1]][::-1] - np.array([[[(199 - X0) * K]], [[cy]]]))); gm = ((D < 43 * K) & (gold(w.f) > .30) | (D < 33 * K)).astype(np.uint8); gm = cv2.morphologyEx(gm, cv2.MORPH_OPEN, ell(5)); base = np.sqrt(np.clip((86 * K) ** 2 - (np.mgrid[0:m.shape[0], 0:m.shape[1]][0] - cy) ** 2, 0, None)); w.Z = np.interp(D / K, [0, 18, 22, 26, 33, 43], [97, 95, 90, 99, 97, 95]).astype(np.float32) * K; w.relief(gm, 22, lambda x, y: np.full(np.shape(x), 74. * K), 22, 1.6, (.3,)); w.Z[:] = 0
    # 脖子、棍子、握把、尾巴
    nk = w.reg(P((166, 196), (232, 196), (228, 240), (222, 262), (222, 312), (222, 334), (236, 560), (240, 852), (158, 852), (162, 560), (176, 334), (176, 312), (176, 262), (170, 240))); w.spin(nk, 198 - Y0, 846.5 - Y0, 14, 24, [v - Y0 for v in (206, 238, 262, 312, 316, 319, 331, 334, 567, 570, 573, 595, 598, 601, 754, 757, 760, 770, 774, 792, 797, 826, 832, 842)])
    for s in (-1, 1): w.pipe([(199 - X0 + s * q[0], q[1] - Y0) for q in ((20, 240), (42, 238), (53, 256), (52, 280), (40, 298), (20, 296))], 7.2, (176, 134, 78), 7, 14)
    w.out('ham', lambda h, s, v: win(h, 2.9, 3.8) * sm(.38, .60, s) * sm(120, 215, v), 1.1, .9, (199 - X0, 60 - Y0), (199 - X0, 250 - Y0))
def sun():  # 太陽巨劍
    X0, Y0 = 590, 52; w = Weap(crop('wp1.jpg', X0, 842, Y0, 858), crop('wp1.jpg', 905, 992, Y0, 858), 715 - X0, 724 - Y0, 1.86, .60); P = lambda *L: [(x - X0, y - Y0) for x, y in L]
    bl = w.reg(P((590, 40), (842, 40), (842, 600), (752, 600), (736, 560), (694, 560), (678, 600), (590, 600))); w.put(w.bev(bl, 17 * K, 15 * K), bl); ch = w.reg(P((706, 208), (715, 198), (724, 208), (724, 432), (716, 440), (706, 432))); w.put(np.maximum(17 * K - w.bev(ch, 7 * K, 4 * K), 6), ch); w.pts += [line(np.array(P((703, 205), (715, 194), (727, 205), (727, 436), (715, 444), (703, 436))) * K, 26, True), line(np.array(P((709, 212), (715, 206), (721, 212), (721, 428), (715, 434), (709, 428))) * K, 26, True)]
    fl = w.reg(P((715, 420), (735, 470), (760, 520), (772, 590), (715, 606), (658, 590), (670, 520), (695, 470))); w.up(w.rnd(fl, 24 * K, 81), fl); gd = w.reg(P((596, 580), (650, 596), (780, 596), (834, 580), (834, 636), (760, 640), (738, 664), (692, 664), (670, 640), (596, 636))); w.up(w.rnd(gd, 24 * K, 41, 2.6), gd); w.disc(715, 610, 34, [(0, 34), (.35, 33), (.62, 27), (.66, 29), (.86, 28), (1, 22)]); w.pts[-7:] = [p - np.array([X0, Y0]) * K for p in w.pts[-7:]]
    w.Z[:] = 0; w.put(w.bev(bl, 17 * K, 15 * K), bl); w.put(np.maximum(17 * K - w.bev(ch, 8 * K, 4 * K), 6), ch); w.up(w.rnd(fl, 24 * K, 81), fl); w.up(w.rnd(gd, 24 * K, 41, 2.6), gd); w.pts = w.pts[:2]; w.disc(715 - X0, 610 - Y0, 34, [(0, 34), (.35, 33), (.62, 27), (.66, 29), (.86, 28), (1, 22)])
    top = w.m.copy(); top[int((652 - Y0) * K):] = 0; w.relief(top, 28, 1.6); gp = w.reg(P((694, 640), (736, 640), (742, 790), (748, 850), (682, 850), (688, 790))); w.spin(gp, 646 - Y0, 846 - Y0, 14, 18, [v - Y0 for v in (656, 662, 668, 674, 790, 795, 800, 822, 826, 836)])
    w.out('sun', lambda h, s, v: win(h, .20, 1.05) * sm(.62, .86, s) * sm(170, 245, v), 1.2, .55, (715 - X0, 62 - Y0), (715 - X0, 560 - Y0))
def ice():  # 冰霜槍劍
    X0, Y0 = 1092, 52; w = Weap(crop('wp1.jpg', X0, 1334, Y0, 858), crop('wp1.jpg', 1392, 1484, Y0, 858), 1196 - X0, 742 - Y0, 1.50, .60); P = lambda *L: [(x - X0, y - Y0) for x, y in L]; m = w.m
    bl = w.reg(P((1190, 52), (1334, 200), (1334, 640), (1240, 610), (1226, 560), (1224, 420), (1204, 330), (1192, 200))); w.put(w.bev(bl, 13 * K, 17 * K), bl); ba = w.reg(P((1098, 200), (1164, 200), (1164, 516), (1118, 516), (1118, 300))); w.put(w.rnd(ba, 19 * K, 61), ba); b2 = w.reg(P((1130, 186), (1192, 186), (1192, 372), (1166, 372), (1164, 220), (1130, 206))); w.put(w.rnd(b2, 13 * K, 41), b2)
    pl = w.reg(P((1160, 368), (1226, 368), (1226, 540), (1110, 540), (1110, 510), (1162, 510))); w.put(w.rnd(pl, 21 * K, 41, 4.), pl); bd = w.reg(P((1108, 508), (1226, 508), (1224, 650), (1204, 690), (1108, 692))); w.put(w.rnd(bd, 24 * K, 41, 3.2), bd); cy = w.reg(P((1124, 548), (1206, 548), (1206, 640), (1124, 640))); XX = np.mgrid[0:m.shape[0], 0:m.shape[1]][1]; w.up(37 * K * np.sqrt(np.clip(1 - ((XX - (1165 - X0) * K) / (42 * K)) ** 2, 0, 1)), cy); w.pts += [line(np.array(P((1124, 548), (1206, 548), (1206, 640), (1124, 640))) * K, 26, True), line(np.array(P((1127, 551), (1203, 551), (1203, 637), (1127, 637))) * K, 26, True)]
    tg = w.reg(P((1204, 588), (1254, 588), (1254, 676), (1204, 676))) * (1 - bl); w.put(w.rnd(tg, 7 * K, 21), tg); gr = w.reg(P((1150, 676), (1212, 662), (1262, 790), (1262, 850), (1184, 850), (1168, 740))); w.put(w.rnd(gr, 19 * K, 71), gr); rest = (w.m > 0) & (w.Z < .5); w.Z = np.where(rest, 6 * K, w.Z).astype(np.float32)
    w.relief(w.m, 22, 1.4); w.out('ice', lambda h, s, v: win(h, 2.9, 3.6) * sm(.18, .55, s) * sm(170, 240, v), .75, .8, (1202 - X0, 62 - Y0), (1230 - X0, 560 - Y0))
def scy():  # 機械鐮刀
    X0, Y0 = 42, 48; w = Weap(crop('wp2.jpg', X0, 520, Y0, 862), crop('wp2.jpg', 516, 590, Y0, 862), 341 - X0, 560 - Y0, 2.05, .54, 512, 1024); P = lambda *L: [(x - X0, y - Y0) for x, y in L]; w.m[:, :] = w.m; m = w.m
    # 綠色的管子另外做
    h, s, v = hue(w.a); tube = ((win(h, 2.2, 3.1) * sm(.18, .34, s) > .35) | (win(h, .8, 1.6) * sm(.18, .30, s) * (v < 190) > .4)).astype(np.uint8) * w.reg(P((362, 190), (450, 190), (450, 770), (362, 770), (346, 352), (362, 330))); body = m * (1 - cv2.dilate(tube, ell(5))); body = cv2.morphologyEx(body, cv2.MORPH_OPEN, ell(5)); w.m = body
    hd = w.reg(P((42, 48), (520, 48), (520, 240), (430, 200), (395, 190), (330, 190), (290, 200), (42, 320))); rd_ = win(h, 5.6, 6.1) + win(h, -.1, .3); red = ((rd_ * sm(.40, .60, s) * sm(130, 200, v)) > .4).astype(np.uint8) * hd; red = cv2.morphologyEx(red, cv2.MORPH_CLOSE, ell(9)); w.put(w.bev(hd, 11 * K, 9 * K), hd); w.put(w.bev(hd, 7 * K, 26 * K), red); mt = hd * (1 - cv2.dilate(red, ell(3))); w.put(w.rnd(mt, 15 * K, 41, 3.), mt)
    w.disc(365 - X0, 136 - Y0, 44, [(0, 30), (.42, 30), (.46, 25), (.70, 25), (.74, 28), (.96, 26), (1.03, 15)]); nk = w.reg(P((300, 186), (384, 186), (384, 300), (366, 362), (314, 362), (314, 250))); w.up(w.rnd(nk, 20 * K, 51, 3.2), nk); bt = w.reg(P((300, 676), (366, 676), (366, 750), (312, 780), (300, 770))); w.up(w.rnd(bt, 15 * K, 41, 3.), bt); w.disc(337 - X0, 771 - Y0, 14, [(0, 19), (.5, 19), (.6, 15), (1, 14)], 14); lb = w.reg(P((300, 776), (370, 776), (370, 860), (300, 860))); w.up(w.bev(lb, 7 * K, 12 * K), lb)
    sf = w.reg(P((322, 340), (354, 340), (352, 690), (322, 690))); top = w.m.copy(); top[int((354 - Y0) * K):int((680 - Y0) * K)] = 0; w.relief(top, 24, 1.4); w.spin(sf, 350 - Y0, 684 - Y0, 12, 8)
    w.pipe([(q[0] - X0, q[1] - Y0) for q in ((352, 352), (362, 400), (386, 470), (406, 550), (412, 620), (402, 690), (380, 728), (356, 746))], 4.6, (44, 140, 116), 7, 20); w.pipe([(q[0] - X0, q[1] - Y0, 4) for q in ((388, 208), (404, 224), (408, 254), (396, 286), (366, 302))], 4.4, (40, 140, 132), 7, 12); w.pipe([(q[0] - X0, q[1] - Y0, -4) for q in ((408, 184), (430, 206), (436, 246), (422, 290), (370, 322))], 4.4, (138, 138, 96), 7, 14)
    w.out('scy', lambda h, s, v: (win(h, 5.5, 6.1) + win(h, -.1, .35)) * sm(.45, .68, s) * sm(150, 225, v), 1.15, .7, (56 - X0, 296 - Y0), (300 - X0, 150 - Y0))
def spr():  # 虛空長槍
    X0, Y0 = 682, 48; w = Weap(crop('wp2.jpg', X0, 838, Y0, 862), crop('wp2.jpg', 890, 962, Y0, 862), 760 - X0, 520 - Y0, 2.15, .60, 512, 1024); P = lambda *L: [(x - X0, y - Y0) for x, y in L]
    hd = w.reg(P((682, 48), (838, 48), (838, 410), (778, 410), (774, 384), (746, 384), (742, 410), (682, 410))); w.put(w.bev(hd, 12 * K, 13 * K), hd); cr = w.reg(P((760, 244), (780, 292), (760, 338), (740, 292))); w.up(w.bev(cr, 25 * K, 19 * K), cr); w.pts += [line(np.array(P((760, 244), (780, 292), (760, 338), (740, 292))) * K, 20, True), np.array(P((760, 292), (760, 268), (760, 316))) * K]; nk = w.reg(P((740, 330), (780, 330), (776, 420), (744, 420))); w.up(w.rnd(nk, 14 * K, 41), nk)
    top = w.m.copy(); top[int((408 - Y0) * K):] = 0; w.relief(top, 22, 1.2); w.spin(w.reg(P((742, 396), (778, 396), (778, 800), (742, 800))), 402 - Y0, 768 - Y0, 12, 10, [v - Y0 for v in (408, 412, 418, 422, 735, 740, 748, 764)]); w.spin(w.reg(P((736, 762), (784, 762), (784, 856), (736, 856))), 766 - Y0, 851 - Y0, 8, 8, [v - Y0 for v in (772, 778, 784, 792)])
    w.out('spr', lambda h, s, v: win(h, 4.3, 5.2) * sm(.42, .66, s) * sm(120, 215, v), 1.1, .7, (760 - X0, 58 - Y0), (760 - X0, 380 - Y0))
def bow():  # 星光弓
    X0, Y0 = 1084, 48; w = Weap(crop('wp2.jpg', X0, 1368, Y0, 862), crop('wp2.jpg', 1390, 1468, Y0, 862), 1243 - X0, 454 - Y0, 1.62, .60, 512, 1024); P = lambda *L: [(x - X0, y - Y0) for x, y in L]; w.m = w.m * (1 - inpoly(np.array(P((1100, 168), (1116, 168), (1116, 734), (1100, 734))) * K, w.m.shape)); w.m = cv2.morphologyEx(w.m, cv2.MORPH_OPEN, ell(5)); T_ = w.T(1.); go = cv2.GaussianBlur(gold(w.f), (0, 0), 1.2); w.M.part('bow', (0, 0, 0))
    w.put(w.rnd(w.m, np.minimum(T_, 26 * K), 91, 2.2), w.m); w.up(w.Z + 4 * K * go * (w.Z > 5), w.m); top = w.m.copy(); top[int((408 - Y0) * K):int((500 - Y0) * K)] = 0; w.relief(top, 24, 1.4); w.spin(w.reg(P((1222, 396), (1264, 396), (1264, 512), (1222, 512))), 402 - Y0, 506 - Y0, 12, 8)
    w.M.part('str', (0, 0, 0)); w.pipe([(1108 - X0, 176 - Y0), (1108 - X0, 454 - Y0), (1108 - X0, 730 - Y0)], 1.5, (255, 240, 214), 5, 3)
    w.out('bow', lambda h, s, v: np.maximum(win(h, 3.9, 5.0) * sm(.30, .55, s) * sm(170, 235, v), (1 - sm(.10, .25, s)) * sm(215, 245, v)), 1.1, .3, (1108 - X0, 60 - Y0), (1230 - X0, 300 - Y0), 34, st=[round(float((1108 - 1243) * K * w.S), 4), round(float((454 - 176) * K * w.S), 4)])
def chest():  # 時光寶箱：星空面板、金框、星星齒輪鎖 都是老師寶物圖上的材質（props.png）；body ＝ 箱子、lid ＝ 蓋子（後面的邊會轉）、lock ＝ 鎖（會轉）
    a = rd('props.png'); q = 1.7; c = lambda x0, x1, y0, y1: a[int(y0 * q):int(y1 * q), int(x0 * q):int(x1 * q)].copy(); A = Atl(512, 512); M = Mesh(); rs = lambda im, w, h: cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA)
    # 星空面板：深藍＋金色星座（跟老師的星盤同一種畫法）
    H, W = 320, 480; g = np.random.RandomState(5); P = np.zeros((H, W, 3), np.float32) + np.array([24, 34, 66], np.float32); y, x = np.mgrid[0:H, 0:W]; n = cv2.GaussianBlur(g.rand(H, W).astype(np.float32), (0, 0), 22); n = (n - n.min()) / (n.max() - n.min()); P += (n[..., None] - .4) * np.array([18, 26, 48]); P = P.astype(np.float32); st = [(60, 60), (128, 104), (196, 70), (262, 118), (330, 82), (408, 130), (92, 214), (170, 250), (246, 206), (318, 258), (396, 222), (440, 58)]; gd = (214, 172, 104)
    for i, j in ((0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (6, 7), (7, 8), (8, 9), (9, 10), (1, 6), (3, 8), (4, 11), (5, 10)): cv2.line(P, st[i], st[j], gd, 2, cv2.LINE_AA)
    for r in (52, 86): cv2.circle(P, (246, 206), r, (150, 118, 74), 2, cv2.LINE_AA)
    for i, (u, v) in enumerate(st):
        r = 15 if i % 3 == 0 else 10; k = np.array([[u + (r if m % 2 == 0 else r * .28) * np.cos(m * np.pi / 4), v + (r if m % 2 == 0 else r * .28) * np.sin(m * np.pi / 4)] for m in range(8)]); cv2.fillPoly(P, [np.round(k * 16).astype(np.int32)], (250, 222, 158), cv2.LINE_AA, 4)
    for _ in range(70): u, v = g.randint(6, W - 6), g.randint(6, H - 6); cv2.circle(P, (u, v), 1, (170, 200, 240), -1, cv2.LINE_AA)
    e = np.minimum(np.minimum(x, W - 1 - x), np.minimum(y, H - 1 - y)); P *= (.62 + .38 * sm(0, 26, e))[..., None]; Rp = A.add(rs(P, 270, 180))
    bd = c(172, 363, 60, 86); Rb = A.add(rs(bd, 200, 30)); po = c(180, 195, 100, 200); Rs = A.add(rs(po, 30, 170)); co = c(1163, 1507, 54, 402); cm = cut(co); f = fillup(co, cv2.erode(cm, np.ones((5, 5), np.uint8))); Rc = A.add(rs(f, 176, 178)); dk = np.zeros((14, 14, 3), np.float32) + np.array([20, 24, 44]); Rd_ = A.add(dk.astype(np.float32)); gl = np.zeros((40, 40, 3), np.float32) + np.array([255, 224, 138]); Rg = A.add(gl.astype(np.float32), np.ones((40, 40), np.float32)); Ro = A.add(rs(c(190, 340, 89, 98), 60, 20))
    def face(o, u, v, R, su=1., sv=1., nu=1, nv=1):  # 一片：角 o、兩邊 u v（朝外 ＝ u×v）
        o, u, v = map(lambda t: np.asarray(t, float), (o, u, v)); s, t = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1)); G = o + s[..., None] * u + t[..., None] * v; U = A.uv(R, (s * su) % 1.0001, (1 - t * sv) % 1.0001); M.grid(G, U[..., 0], U[..., 1], flip=True)
    def box(x0, x1, y0, y1, z0, z1, F, b=.014):  # 有斜邊的長方塊；F ＝ {面: 圖}，沒寫 ＝ 金色
        f = lambda k: F.get(k, F.get('*', Ro)); X0, X1, Y0, Y1, Z0, Z1 = x0 + b, x1 - b, y0 + b, y1 - b, z0 + b, z1 - b
        face((X0, Y0, z1), (X1 - X0, 0, 0), (0, Y1 - Y0, 0), f('f')); face((X1, Y0, z0), (X0 - X1, 0, 0), (0, Y1 - Y0, 0), f('b')); face((x1, Y0, Z1), (0, 0, Z0 - Z1), (0, Y1 - Y0, 0), f('r')); face((x0, Y0, Z0), (0, 0, Z1 - Z0), (0, Y1 - Y0, 0), f('l')); face((X0, y1, Z1), (X1 - X0, 0, 0), (0, 0, Z0 - Z1), f('t')); face((X0, y0, Z0), (X1 - X0, 0, 0), (0, 0, Z1 - Z0), f('d'))
        for y, Y, sg in ((y1, Y1, 1), (y0, Y0, -1)):
            for p0, p1, q0, q1 in (((X0, Z1), (X1, Z1), (X0, z1), (X1, z1)), ((X1, Z1), (X1, Z0), (x1, Z1), (x1, Z0)), ((X1, Z0), (X0, Z0), (X1, z0), (X0, z0)), ((X0, Z0), (X0, Z1), (x0, Z0), (x0, Z1))): G = np.array([[(p0[0], y, p0[1]), (p1[0], y, p1[1])], [(q0[0], Y, q0[1]), (q1[0], Y, q1[1])]], float); U = A.uv(Ro, np.array([[.1, .9], [.1, .9]]), np.array([[.2, .2], [.8, .8]])); M.grid(G, U[..., 0], U[..., 1], flip=sg < 0)
        for (ax_, az_), (bx, bz) in (((X1, z1), (x1, Z1)), ((x1, Z0), (X1, z0)), ((X0, z0), (x0, Z0)), ((x0, Z1), (X0, z1))): G = np.array([[(ax_, Y1, az_), (bx, Y1, bz)], [(ax_, Y0, az_), (bx, Y0, bz)]], float); U = A.uv(Ro, np.array([[.1, .9], [.1, .9]]), np.array([[.2, .2], [.8, .8]])); M.grid(G, U[..., 0], U[..., 1])
    w, d, h, t = .66, .42, .50, .055; M.part('body'); box(-w, w, .05, h, -d, d, {'f': Rp, 'b': Rp, 'l': Rp, 'r': Rp, 't': Rg, 'd': Rd_}, .010)
    for y0, y1 in ((.0, .10), (h - .075, h + .012)): box(-w - .03, w + .03, y0, y1, d - .01, d + .03, {'f': Rb}); box(-w - .03, w + .03, y0, y1, -d - .03, -d + .01, {'b': Rb}); box(w - .01, w + .03, y0, y1, -d, d, {'r': Rb}); box(-w - .03, -w + .01, y0, y1, -d, d, {'l': Rb})
    for x in (-w + .02, w - .12): box(x, x + .10, .06, h - .04, d - .01, d + .024, {'f': Rs}); box(x, x + .10, .06, h - .04, -d - .024, -d + .01, {'b': Rs})
    for sx in (-1, 1):
        for sz in (-1, 1): box(sx * (w + .005) - .055, sx * (w + .005) + .055, -.045, .13, sz * (d + .005) - .055, sz * (d + .005) + .055, {'*': Ro}, .02)
    # 蓋子：半圓筒（從後面的邊打開）
    y0 = h + .015; M.part('lid', (0, y0, -d)); n = 14; th = np.linspace(0, np.pi, n + 1); hh = .33; arc = lambda r: (d * np.cos(th) * (1 + r / d), hh * np.sin(th) * (1 + r / hh) + y0 + .05)
    zz, yy = arc(0); G = np.stack([np.stack([np.full(n + 1, x), yy, zz], -1) for x in (-w, w)], 1); U = A.uv(Rp, np.repeat(np.array([[0., 1.]]), n + 1, 0), np.repeat(np.abs(np.linspace(-1, 1, n + 1))[:, None], 2, 1)); M.grid(G, U[..., 0], U[..., 1], flip=True)
    for sx in (-1, 1): r = np.stack([np.full(n + 1, sx * w), yy, zz], -1); ce = np.array([[sx * w, y0 + .05, 0.]]); U = np.concatenate([A.uv(Rp, .5 + zz / d * .32, 1 - (yy - y0) / .42), A.uv(Rp, [.5], [.98])]); M.tri(np.concatenate([r, ce]), U, [[i, i + 1, n + 1] if sx < 0 else [i, n + 1, i + 1] for i in range(n)])
    for x0, x1 in ((-w - .02, -w + .10), (-.055, .055), (w - .10, w + .02)):  # 金色的箍
        zo, yo = arc(.026); zi, yi = arc(-.004); L = np.r_[0, np.cumsum(np.hypot(np.diff(zo), np.diff(yo)))]; L = (L / L[-1] * 2.4) % 1.0001; row = lambda x, z_, y_: np.stack([np.full(n + 1, x), y_, z_], -1); G = np.stack([row(x0, zo, yo), row(x1, zo, yo)], 1); U = A.uv(Rs, np.repeat(np.array([[.04, .96]]), n + 1, 0), np.repeat(np.abs(np.linspace(-1, 1, n + 1))[:, None], 2, 1)); M.grid(G, U[..., 0], U[..., 1], flip=True)
        for x, fl in ((x0, True), (x1, False)): G = np.stack([row(x, zi, yi), row(x, zo, yo)], 1); U = A.uv(Ro, np.repeat(np.array([[.2, .8]]), n + 1, 0), np.repeat(np.linspace(0, 1, n + 1)[:, None], 2, 1)); M.grid(G, U[..., 0], U[..., 1], flip=fl)
    box(-w - .03, w + .03, y0, y0 + .085, d - .01, d + .03, {'f': Rb}); box(-w - .03, w + .03, y0, y0 + .085, -d - .03, -d + .01, {'b': Rb}); box(w - .01, w + .03, y0, y0 + .085, -d, d, {'r': Rb}); box(-w - .03, -w + .01, y0, y0 + .085, -d, d, {'l': Rb}); face((-w, y0 + .004, -d), (2 * w, 0, 0), (0, 0, 2 * d), Rd_)
    # 鎖：會轉的星星齒輪
    ly, lz, R = h + .02, d + .062, .185; M.part('lock', (0, ly, lz)); m2 = cv2.resize(cm, (344, 348)); S = R / 172.; X = lambda x, y, z: np.stack(np.broadcast_arrays((np.asarray(x) - 172.) * S, ly + (174. - np.asarray(y)) * S, lz + np.asarray(z) * S), -1); uv = lambda x, y: A.uv(Rc, np.asarray(x) / 344., np.asarray(y) / 348.); YY, XX = np.mgrid[0:348, 0:344]; r = np.hypot(XX - 172, YY - 174); tt = np.arctan2(YY - 174, XX - 172); Z = np.interp(r, [0, 14, 18, 52, 62, 84, 92, 102, 108, 140, 146, 154, 172], [46, 46, 34, 26, 24, 30, 36, 36, 22, 22, 32, 32, 22]); sr = r < 94 / (1e-6 + np.abs(np.cos(((tt / (np.pi / 4) + .5) % 1 - .5) * np.pi / 4)) + 5.2 * np.abs(np.sin(((tt / (np.pi / 4) + .5) % 1 - .5) * np.pi / 4))); Z = np.where(sr, np.maximum(Z, 46 - r * .13), Z).astype(np.float32)
    relief(M, m2, np.concatenate(rings(172, 174, [(154, 36), (146, 36), (108, 28), (102, 28), (92, 24), (84, 22), (62, 18), (34, 14), (15, 10)]) + [np.array([[172., 174.]])]), lambda x, y: Z[np.clip(np.asarray(y).astype(int), 0, 347), np.clip(np.asarray(x).astype(int), 0, 343)], X, uv, d=30, eps=2.2, wall=lambda x, y: np.full(np.shape(x), 14.), back=False)
    mt = mats(A.c, A.g, 1.); print('用到', A.y + A.h, '/ 512'); save('chest', M, 512, 512, A.c, mt, dict(w=w, d=d, h=h, top=round(h + .015 + .05 + hh, 3)), 90, 30)
if __name__ == '__main__':
    for n in sys.argv[3:]: globals()[n]()
