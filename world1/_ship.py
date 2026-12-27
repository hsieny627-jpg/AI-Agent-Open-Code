# world1/_ship.py — 老師的「龍頭戰艦」（2026-12-25 反派 ship.jpg：正面、45 度、側面、背面）➜ 立體，一塊一塊會動、會被打掉
#   python -I world1/_ship.py 圖的資料夾 輸出資料夾     （圖 ＝ s.png f.png b.png q.png 放大 4 倍、hull.png 側面但是翅膀／角／小砲塔後面的船身補好）
#   下面的數字 ＝ 側面圖（s.jpg，原圖 37+x/1.6, 828+y/1.6）的像素：X ＝ 左右（0 ＝ 中線，＋ ＝ 側面圖看到的那一邊）、ys 往下、xs 往船尾
#   做好以後：1 格 ＝ 1 公分 ✕ K；x 左右、y 上、z ＝ 船頭
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _prop import *
K, Y0, X0 = .01, 640., 1000.; AW = AH = 2048
tw = lambda P: np.stack([P[..., 0], Y0 - P[..., 1], X0 - P[..., 2]], -1) * K  # 圖的座標 ➜ 公尺

# ---------- 圖 ----------
def big(f, s): a = rd(f); return cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
def clean(a, tol=10, er=5, off=()):  # 灰底換成旁邊的顏色
    m = cut(a, tol); [cv2.fillPoly(m, [np.array(p, np.int32)], 0) for p in off]; return fillup(a, cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (er, er)))), m
sd0 = big('s.png', .4); hl = rd('hull.png'); fr = big('f.png', .6); bk = big('b.png', .6); q4 = big('q.png', .425)
gs = [[(0, 590), (131, 590), (131, 720), (60, 720), (0, 740)], [(2004, 480), (2091, 480), (2091, 830), (2004, 830)]]
sd, _ = clean(sd0, off=gs); hl, _ = clean(hl, off=gs); fr, _ = clean(fr); bk, _ = clean(bk); q4, _ = clean(q4, 9)
A = Atl(AW, AH); RG = {}
def reg(n, im, x0, y0, x1, y1, at, s=1., g=1.):  # 圖的一塊放進大圖；記住怎麼換算
    c = im[int(y0):int(y1), int(x0):int(x1)]; c = c if s == 1 else cv2.resize(c, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC); RG[n] = (A.add(c, at=at), x0, y0, x1, y1)
def uv(n, x, y): r, x0, y0, x1, y1 = RG[n]; return A.uv(r, (np.asarray(x, float) - x0) / (x1 - x0), (np.asarray(y, float) - y0) / (y1 - y0))
reg('S', hl, 0, 0, 2091, 957, (2, 2), .976); reg('H', fr, 260, 720, 1040, 1580, (2, 942)); reg('F', fr, 0, 20, 1325, 1480, (786, 942), .40); reg('B', bk, 195, 10, 1365, 1540, (1320, 942), .5)
reg('N', sd, 240, 355, 540, 610, (786, 1530)); reg('G', sd, 1135, 440, 1237, 520, (1090, 1530), 1.6); reg('P', sd, 1118, 698, 1450, 778, (1390, 1912))
def quadmap(im, L, T, w, h):  # 兩條線中間的那一塊（翅膀）拉直
    f = lambda P: (lambda P, t: np.stack([np.interp(np.linspace(0, 1, w), t, P[:, k]) for k in (0, 1)], 1))(np.asarray(P, float), np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.asarray(P, float), axis=0), axis=1))] / np.linalg.norm(np.diff(np.asarray(P, float), axis=0), axis=1).sum())
    a, b = f(L), f(T); t = np.linspace(0, 1, h)[:, None, None]; m = (a[None] * (1 - t) + b[None] * t).astype(np.float32); return cv2.remap(im, m[..., 0], m[..., 1], cv2.INTER_LINEAR)
wg = quadmap(q4, [(1262, 742), (1475, 779), (1700, 803), (1888, 814), (2036, 767)], [(1500, 667), (1620, 694), (1775, 729), (1915, 764), (2032, 764)], 600, 170); reg('W', wg, 0, 0, 600, 170, (786, 1790))
pl = hl[655:735, 640:980]; pl = np.concatenate([pl, pl[::-1]]); reg('T', pl, 0, 0, 340, 160, (1390, 1712)); reg('M', fr, 585, 1335, 715, 1395, (1738, 1712)); reg('K', sd, 62, 566, 86, 606, (1738, 1780), 2.); reg('L', fr, 455, 1080, 505, 1180, (1800, 1780))

# ---------- 形狀 ----------
M = Mesh(); tri_ = lambda t: 1 - np.abs((np.asarray(t, float) % 2) - 1)  # 0 ➜ 1 ➜ 0
# 正面圖、背面圖：每一塊自己的換算（畫的正面有遠近，每一塊大小不一樣）  kx ＝ 左右、(ys0,yf0,ky) ＝ 上下
FM = dict(skull=(2.048, 514, 920, 2.048), jaw=(2.069, 650, 1142, 2.113), core=(2.069, 654, 1181, 2.069), hull=(1.739, 645, 1085, 1.587), spon=(1.667, 635, 1005, 1.82), ledge=(1.667, 515, 822, 1.4), gun=(1.6, 447, 700, 1.38), t1=(1.95, 440, 735, 2.0), t2=(1.72, 383, 620, 1.52), tower=(1.57, [25, 158, 195, 250, 290, 385, 440], [45, 255, 330, 408, 470, 615, 700], 0), lv2=(1.6, 390, 650, 1.6))
BM = dict(eng=(1.72, 640, 1058, 1.79), tower=(1.62, [25, 158, 195, 250, 385, 440], [22, 235, 300, 395, 590, 690], 0), t3=(1.71, 375, 572, 1.85), lv1=(1.75, 445, 700, 1.9), spon=(1.667, 575, 885, 1.7), gun=(1.6, 447, 685, 1.2))
def fy(m, ys): return np.interp(ys, m[1], m[2]) if isinstance(m[1], list) else m[2] + (np.asarray(ys, float) - m[1]) * m[3]
def uF(c, P): m = FM[c]; x, y = 650 + P[..., 0] * m[0], fy(m, P[..., 1]); return uv('H' if c in ('skull', 'jaw', 'core') else 'F', x, y)
def uB(c, P): m = BM[c]; return uv('B', 783 - P[..., 0] * m[0], fy(m, P[..., 1]))
def uS(P): return uv('S', P[..., 2], P[..., 1])
def uT(P, d=1):  # 上面 ＝ 重複的鐵板；下面（肚子）＝ 側面圖肚子那一條，中間是龍骨
    if d: return uv('T', tri_(P[..., 2] / 340.) * 336 + 2, tri_(P[..., 0] / 80.) * 76 + 2)
    return uv('S', 1064 + 290 * tri_((P[..., 2] - 1064) / 290.), 856 - np.minimum(np.abs(P[..., 0]), 190) * .6)
def nrm(P):
    c = P.mean(0); n = np.zeros(3)
    for i in range(len(P)): n += np.cross(P[i] - c, P[(i + 1) % len(P)] - c)
    n = n / max(np.linalg.norm(n), 1e-9); return n * [1, -1, -1]  # 左右、上、往船頭
def pick(P, f=None, b=None, tf=.55, ts=.3, side=None):
    n = nrm(P)
    if f and n[2] > tf: return uF(f, P)
    if b and n[2] < -.6: return uB(b, P)
    if abs(n[0]) > ts or (abs(n[2]) > .8 and side is None): return (side or uS)(P)
    return uT(P, n[1] > 0)
def emit(P, U, flip=0): n = len(P); F = [[0, i, i + 1] for i in range(1, n - 1)]; M.tri(tw(np.asarray(P, float)), U, [f[::-1] for f in F] if flip else F)
def sgn(Q): c = np.concatenate(Q).mean(0); return sum(np.dot(q[0] - c, np.cross(q[i] - c, q[i + 1] - c)) for q in Q for i in range(1, len(q) - 1))
def loft(R, U, cap=(1, 1), mir=0, cu=None, cut_=0):  # 一圈一圈連起來；U(四個點) ➜ 圖；mir ＝ 另一邊再放一個
    R = [np.asarray(r, float) for r in R]; n = len(R[0]); Q = [np.array([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]]) for a, b in zip(R[:-1], R[1:]) for i in range(n)]; C = []
    for r, k, o in ((R[0], cap[0], 0), (R[-1], cap[1], 1)): C.append((r[::-1] if not o else r, k))
    s = sgn(Q + [c for c, _ in C]) < 0
    for q in Q:
        if np.linalg.norm(np.cross(q[2] - q[0], q[3] - q[1])) < 1e-6: continue
        q = q[::-1] if s else q; L = cutx(q, cut_) if cut_ else [q]
        for q in L: u = U(q); emit(q, u); mir and emit(q * [-1, 1, 1], u, 1)
    for c, k in C:
        if not k: continue
        c = c[::-1] if s else c; m = c.mean(0)
        for i in range(n): q = np.array([m, c[i], c[(i + 1) % n]]); u = (cu or U)(q); emit(q, u); mir and emit(q * [-1, 1, 1], u, 1)
def cutx(q, d):  # 太長的面切短（重複的鐵板才不會拉長）
    n = max(1, int(np.ceil(max(np.linalg.norm(q[1] - q[0]), np.linalg.norm(q[2] - q[3])) / d))); m = max(1, int(np.ceil(max(np.linalg.norm(q[3] - q[0]), np.linalg.norm(q[2] - q[1])) / d))); G = lambda a, b: (q[0] * (1 - a) + q[1] * a) * (1 - b) + (q[3] * (1 - a) + q[2] * a) * b
    return [np.array([G(i / n, j / m), G((i + 1) / n, j / m), G((i + 1) / n, (j + 1) / m), G(i / n, (j + 1) / m)]) for i in range(n) for j in range(m)]
half = lambda h, xs: [(x, y, xs) for x, y in h] + [(-x, y, xs) for x, y in h[-2:0:-1]]  # 右半邊（上 ➜ 下）➜ 一整圈
octa = lambda ys, w, a, b, c=8, x=0: [(x + w - c, ys, a), (x + w, ys, a + c), (x + w, ys, b - c), (x + w - c, ys, b), (x - w + c, ys, b), (x - w, ys, b - c), (x - w, ys, a + c), (x - w + c, ys, a)]
def cyl(P, R, n=12, tex=None, cap=(1, 1), mir=0, cu=None, sq=1.):  # 沿著一條線的圓管；tex ＝ (xs0,yc0,xs1,yc1,r) 用側面圖的哪一條
    P = np.asarray(P, float); D = np.gradient(P, axis=0); w_ = P[-1] - P[0]; w_ = w_ / max(np.linalg.norm(w_), 1e-9); D = np.tile(w_, (len(P), 1)) if np.linalg.norm(np.cross(P - P[0], w_), axis=1).max() < 1e-6 else D / np.maximum(np.linalg.norm(D, axis=1, keepdims=True), 1e-9); t = np.arange(n) / n * 2 * np.pi; rings = []; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; l = l / max(l[-1], 1e-9)
    ref = np.array([1., 0, 0]) if abs(D[:, 0]).max() < .7 else np.array([0, 0, 1.])
    for p, d, r in zip(P, D, R): a = ref - d * ref.dot(d); a /= np.linalg.norm(a); b = np.cross(d, a); rings.append(p + r * (np.cos(t)[:, None] * a * sq + np.sin(t)[:, None] * b))
    r = np.array(rings); m = len(P); X = tex or (530, 458, 640, 470, 8)
    def U(q): raise 0
    Q = []; s = None
    for j in range(m - 1):
        for i in range(n):
            k = (i + 1) % n; q = np.array([r[j, i], r[j, k], r[j + 1, k], r[j + 1, i]]); th = np.array([i, i + 1, i + 1, i]) / n * 4; v = tri_(th) * 2 - 1; g = np.array([l[j], l[j], l[j + 1], l[j + 1]]); xs = X[0] + (X[2] - X[0]) * g; yc = X[1] + (X[3] - X[1]) * g; rr = X[4] if np.isscalar(X[4]) else np.interp(g, np.linspace(0, 1, len(X[4])), X[4]); Q.append((q, uv('S', xs, yc + v * rr * .82)))
    s = sgn([q for q, _ in Q] + [r[0][::-1], r[-1]]) < 0
    for q, u in Q: emit(q, u, s); mir and emit(q * [-1, 1, 1], u, not s)
    for c, k, o in ((r[0][::-1], cap[0], 0), (r[-1], cap[1], 1)):
        if not k: continue
        c = c[::-1] if s else c; p = c.mean(0); dk = uv('S', [X[0] + 2] * 3, [X[1]] * 3)
        for i in range(n): q = np.array([p, c[i], c[(i + 1) % n]]); u = cu(q) if cu else dk; emit(q, u); mir and emit(q * [-1, 1, 1], u, 1)
def cone(a, b, r, n=6, tex='K', mir=1, bend=(0, 0, 0), k=3, fu=None):  # 牙齒、尖刺：a ＝ 根、b ＝ 尖
    a, b = np.asarray(a, float), np.asarray(b, float); d = b - a; L = np.linalg.norm(d); d = d / L; e = np.array([0, 0, 1.]) if abs(d[2]) < .8 else np.array([1., 0, 0]); u = np.cross(d, e); u /= np.linalg.norm(u); w = np.cross(d, u); t = np.arange(n) / n * 2 * np.pi; rg = [a + d * L * s + np.asarray(bend, float) * s * (1 - s) * 4 + r * (1 - s) ** .85 * (np.cos(t)[:, None] * u + np.sin(t)[:, None] * w) for s in np.linspace(0, 1, k + 1)[:-1]]; T = []
    for j in range(k):
        for i in range(n):
            i2 = (i + 1) % n; s0, s1 = j / k, (j + 1) / k; h0, h1 = tri_(i / n * 2), tri_((i + 1) / n * 2) if i < n - 1 else 0.
            q = np.array([rg[j][i], rg[j][i2], b]) if j == k - 1 else np.array([rg[j][i], rg[j][i2], rg[j + 1][i2], rg[j + 1][i]]); H = [h0, h1, (h0 + h1) / 2] if j == k - 1 else [h0, h1, h1, h0]; V = [s0, s0, 1.] if j == k - 1 else [s0, s0, s1, s1]
            T.append((q, uv('K', 62 + 24 * np.clip(.15 + .7 * np.array(H), 0, 1), 566 + 40 * np.array(V)) if fu is None else fu(q)))
    s = sgn([q for q, _ in T] + [rg[0][::-1]]) < 0
    for q, u in T: emit(q, u, s); mir and emit(q * [-1, 1, 1], u, not s)

# ---------- 船身 ----------
def body():
    H = lambda f=None, b=None, **k: (lambda q: pick(q, f, b, **k))
    # 船身：頭後面細、中間最寬
    st = [(372, [(0, 505), (60, 510), (108, 635), (86, 720), (52, 752), (0, 757)]), (430, [(0, 500), (84, 506), (142, 641), (118, 742), (76, 778), (0, 784)]), (500, [(0, 500), (108, 508), (180, 644), (150, 754), (106, 800), (0, 806)]), (570, [(0, 503), (126, 512), (210, 646), (176, 756), (132, 816), (0, 824)]), (638, [(0, 510), (138, 516), (232, 648), (194, 752), (150, 828), (0, 840)]), (985, [(0, 510), (141, 516), (234, 648), (195, 752), (150, 832), (0, 846)]), (1100, [(0, 510), (141, 516), (226, 645), (195, 752), (150, 850), (0, 859)]), (1345, [(0, 510), (141, 516), (218, 645), (188, 745), (134, 848), (0, 858)]), (1420, [(0, 510), (141, 516), (212, 645), (184, 738), (128, 815), (0, 822)]), (1600, [(0, 510), (150, 518), (206, 645), (184, 738), (122, 812), (0, 818)]), (1866, [(0, 478), (176, 486), (214, 645), (186, 800), (120, 818), (0, 820)])]
    loft([half(h, x) for x, h in st], H('hull', 'eng', tf=.8), (0, 1), cut_=145)
    # 上層甲板一、二
    bx = lambda w, yt, yb, c=14: [(0, yt), (w - c, yt), (w, yt + c * .8), (w + 3, yb), (0, yb)]
    loft([half(bx(w, y, 517), x) for x, w, y in ((834, 92, 506), (864, 100, 453), (1000, 126, 452), (1100, 155, 452), (1560, 155, 452), (1640, 128, 447), (1866, 104, 446))], H('t1', None, tf=.6), (0, 0), cut_=170)
    loft([half([(0, 446), (w - 8, 446), (w, 450), (w, yb), (0, yb)], x) for x, w, yb in ((1860, 104, 478), (1930, 98, 474), (1968, 92, 462))], H(None, 'lv1'), (0, 1))
    loft([half(bx(w, y, 454), x) for x, w, y in ((1064, 98, 448), (1088, 104, 394), (1150, 138, 392), (1230, 140, 392), (1300, 140, 391), (1560, 138, 391), (1640, 108, 394), (1652, 104, 450))], H('lv2', None, tf=.75), (0, 1), cut_=170)
    # 小砲塔下面的平台、兩邊的艙（進氣口）
    sq = lambda x, a, b, t, m, d: [(a, t[0], x), (b * .82 + a * .18, t[1], x), (b, m[0], x), (b, m[1], x), (b * .86 + a * .14, d[1], x), (a, d[0], x)]
    loft([[(120, 517, x), (w - 8, 517, x), (w, 524, x), (w, 584, x), (120, 600, x)] for x, w in ((1072, 150), (1112, 266), (1552, 266), (1604, 190))], H('ledge', None, tf=.45), (1, 1), 1, cut_=170)
    loft([sq(1014, 150, 250, (584, 596), (612, 668), (706, 690)), sq(1088, 150, 344, (574, 583), (606, 684), (716, 704)), sq(1560, 150, 344, (562, 572), (606, 684), (716, 704)), sq(1700, 150, 326, (546, 560), (600, 680), (712, 700)), sq(1846, 150, 292, (552, 566), (604, 672), (704, 690))], H('spon', 'spon', tf=.45), (1, 1), 1, cut_=200)
    # 艦橋（高塔）
    T = H('tower', 'tower', tf=.5); tw_ = [(446, 100, 1162, 1412, 14), (386, 92, 1168, 1406, 14), (345, 74, 1198, 1398, 12), (302, 62, 1212, 1392, 10), (288, 62, 1212, 1392, 10), (286, 84, 1190, 1393, 16), (264, 88, 1187, 1393, 16), (258, 80, 1194, 1390, 16), (242, 82, 1190, 1390, 16), (240, 90, 1181, 1393, 16), (228, 84, 1188, 1392, 16), (222, 66, 1206, 1392, 12), (221, 48, 1262, 1400, 10), (208, 48, 1262, 1400, 10), (206, 56, 1258, 1416, 10), (187, 56, 1260, 1416, 10), (185, 32, 1280, 1352, 8), (177, 32, 1280, 1352, 8), (175, 40, 1268, 1362, 10), (146, 40, 1272, 1356, 10), (139, 26, 1284, 1334, 8), (137, 12, 1290, 1318, 4), (118, 10, 1292, 1316, 3)]
    loft([octa(*r) for r in tw_], T, (0, 1)); loft([octa(352, 116, 1262, 1398, 14), octa(342, 128, 1256, 1404, 14), octa(322, 128, 1256, 1404, 14)], T, (1, 1))
    loft([[(x, y, z) for y, z in ((146, 1300), (166, 1300), (166, 1326), (146, 1326))] for x in (-101, 101)], T); loft([[(x, y, z) for y, z in ((191, 1322), (200, 1322), (200, 1336), (191, 1336))] for x in (-164, 164)], T)
    ms = (1377, 60, 1381, 180, 4); cyl([(0, 190, 1380), (0, 100, 1380), (0, 24, 1380)], [7, 4.5, 1.6], 6, ms); cyl([(70, 148, 1312), (70, 104, 1312)], [2.4, 1.2], 5, ms, mir=1); cyl([(138, 192, 1329), (138, 164, 1329)], [2.2, 1.1], 5, ms, mir=1)
    # 煙囪
    loft([octa(396, 50, 1432, 1556, 10), octa(352, 48, 1438, 1558, 10), octa(289, 42, 1464, 1570, 10), octa(287, 47, 1466, 1580, 10), octa(264, 47, 1474, 1580, 10)], H(None, None, ts=.2), (0, 1)); [cyl([(x, 266, z), (x, 246, z + 2)], [11, 11], 8, (1486, 256, 1504, 256, 5), mir=1) for x, z in ((20, 1494), (20, 1530), (20, 1562))]
    # 圓頂機槍
    for xc, d in ((1120, -1), (1597, 1)):
        t = np.linspace(0, np.pi / 2, 5); cyl([(104, 394, xc), (104, 384, xc)] + [(104, 372 - 27 * np.sin(a), xc) for a in t], [34, 30] + [max(28 * np.cos(a), .5) for a in t], 12, (xc - 26, 372, xc + 26, 372, 16), (0, 0), 1)
        for o in (-7, 7): cyl([(112, 366 + o * .3, xc + d * 16 + o), (150, 340 + o * .3, xc + d * 58 + o)], [4, 2.8], 6, None, (0, 1), 1)
    # 引擎
    for x in (113,):
        for y in (555, 725):
            r_ = [(1574, 26), (1650, 74), (1690, 79), (1798, 82), (1801, 88), (1862, 88), (1866, 82), (1872, 92), (1918, 92), (1924, 85), (2004, 73)]
            cyl([(x, y, a) for a, _ in r_], [b for _, b in r_], 20, (1574, y, 2004, y, [30, 66, 74, 76, 76]), (0, 0), 1)
            t = np.arange(20) / 20 * 2 * np.pi
            for (r0, z0), (r1, z1) in (((73, 2004), (56, 1978)), ((56, 1978), (0, 1990))):  # 噴口裡面（發光）
                for i in range(20):
                    f = lambda r, z, k: (x + np.cos(t[k % 20]) * r, y + np.sin(t[k % 20]) * r, z); q = np.array([f(r0, z0, i), f(r0, z0, i + 1), f(r1, z1, i + 1), f(r1, z1, i)]); q = q[:3] if r1 == 0 else q; u = uv('B', 783 - (x + (q[:, 0] - x) * 1.12) * 1.72, (905 if y < 600 else 1212) + (q[:, 1] - y) * 1.72 * 1.12); emit(q, u, 0); emit(q * [-1, 1, 1], u, 1)
    # 後面的小翅膀、下面的尾翼
    def plate(P, th, U): P = np.asarray(P, float); n = nrm(P) * [1, -1, -1]; loft([P + n * th, P - n * th], U, (1, 1), 1)
    plate([(280, 610, 1660), (430, 608, 1880), (440, 608, 1940), (280, 610, 1850)], 6, lambda q: uv('S', q[:, 2] * .5 + 830 * 1.0 - 90, 606 + (q[:, 0] - 280) * .02)); U = lambda q: uS(q)
    plate([(146, 806, 1385), (152, 814, 1500), (331, 924, 1566), (331, 928, 1490)], 7, U)
    P = np.array([(0, 790, 1664), (0, 790, 1805), (0, 908, 1856), (0, 912, 1790)], float); loft([P + [6, 0, 0], P - [6, 0, 0]], U, (1, 1))
    # 嘴巴後面的牆（從正面看得到的肉和黑紫色）
    g = np.linspace(-104, 104, 9); y = np.linspace(566, 716, 6); z = lambda x: 318 - 46 * (abs(x) / 104) ** 2
    for i in range(8):
        for j in range(5): q = np.array([(g[i], y[j], z(g[i])), (g[i + 1], y[j], z(g[i + 1])), (g[i + 1], y[j + 1], z(g[i + 1])), (g[i], y[j + 1], z(g[i]))]); emit(q, uv('H', 650 + q[:, 0] * 2.069 * 1.02, 1142 + (q[:, 1] - 650) * 2.113), nrm(q)[2] < 0)

def turret(xc, yb, d, f, b, top, tex):  # 主砲塔；d ＝ 砲管往哪裡（-1 船頭、1 船尾）
    U = lambda q: pick(q, f, b, tf=.4); s = 1.
    cyl([(0, yb + 2, xc), (0, yb - 12, xc)], [80, 78], 18, (xc - 74, yb - 6, xc + 74, yb - 6, 4), (0, 1))
    R = [(xc + d * a, w, t, o) for a, w, t, o in ((82, 46, 34, 14), (56, 64, 57, 11), (0, 80, 62, 11), (-58, 78, 66, 11), (-84, 60, 56, 13))]
    loft([[(-w, yb - o, x), (-w * .98, yb - o - (t - o) * .45, x), (-w * .72, yb - t, x), (w * .72, yb - t, x), (w * .98, yb - o - (t - o) * .45, x), (w, yb - o, x)] for x, w, t, o in R], U)
    for x in (-24, 24): cyl([(x, yb - 27, xc + d * 70), (x, yb - 32, xc + d * 104), (x, yb - 33, xc + d * 106), (x, yb - 50, xc + d * 204)], [15, 13, 9, 7.5], 10, tex, (0, 1))
def guns():  # 旁邊三座小砲塔（兩邊都有，分開放）
    for xc in (1186, 1326, 1466):
        G = lambda q, x=xc: (lambda n: uv('F', 650 + q[:, 0] * 1.6, 700 + (q[:, 1] - 447) * 1.3) if n[2] > .45 and abs(n[0]) < .75 else uv('G', 1186 + np.clip((q[:, 2] - x) * 1.05, -50, 50), 484 + np.clip((q[:, 1] - 482) * 1.1, -42, 36)) if abs(n[0]) > .35 or n[2] < -.3 else uT(q))(nrm(q))
        cyl([(204, 520, xc), (204, 510, xc)], [52, 50], 14, (xc - 40, 516, xc + 40, 516, 3), (0, 1))
        loft([[(x, 511, xc - w), (x, 484, xc - w), (x, yt, xc - w * .7), (x, yt, xc + w * .7), (x, 484, xc + w), (x, 511, xc + w)] for x, w, yt in ((156, 34, 454), (176, 43, 449), (222, 43, 450), (252, 26, 470))], G)
        for o in (-11, 11): cyl([(240, 487, xc + o), (262, 479, xc + o), (263, 479, xc + o), (314, 460, xc + o)], [9, 8, 6, 5], 8, None, (0, 1))
def wing(s):  # 翅膀：前面發紅光；s ＝ 1、-1 哪一邊
    le = [(300, 1118), (430, 1140), (560, 1172), (700, 1226), (820, 1296), (900, 1378), (936, 1660)]; te = [(300, 1556), (430, 1560), (560, 1562), (700, 1562), (820, 1566), (900, 1600), (940, 1672)]; L = np.array(le, float); T = np.array(te, float); u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; u[-1] = u[-2] + 120; u /= u[-1]; ch = np.array([0, .07, .25, .6, 1.]); th = np.array([0, .7, 1., .7, .04]); k = np.array([17, 16, 14, 11, 8, 5, .6]); n = len(L)
    G = lambda i, j, o: ((L[i, 0] * (1 - ch[j]) + T[i, 0] * ch[j]) * s, 640 + o * th[j] * k[i], L[i, 1] * (1 - ch[j]) + T[i, 1] * ch[j]); W = lambda i, j: (u[i] * 598 + 1, ch[j] * 168 + 1)
    for i in range(n - 1):
        for j in range(4):
            for o in (-1, 1): q = np.array([G(i, j, o), G(i + 1, j, o), G(i + 1, j + 1, o), G(i, j + 1, o)]); w = np.array([W(i, j), W(i + 1, j), W(i + 1, j + 1), W(i, j + 1)]); emit(q, uv('W', w[:, 0], w[:, 1]), (nrm(q)[1] > 0) != (o < 0))
    cyl([(s * 290, 640, 1330), (s * 372, 640, 1330)], [44, 38], 12, (1180, 650, 1260, 650, 24), (0, 1))
    for x in (424, 500):  # 翅膀下面的砲
        P = [(x * s, 736, a) for a in (1128, 1240, 1244, 1258, 1260, 1360, 1364, 1430)]; r = [15, 15, 22, 22, 27, 27, 18, 12]; m = len(P); X = (1128, 736, 1430, 736, 1); t = np.arange(10) / 10 * 2 * np.pi
        for j in range(m - 1):
            for i in range(10): f = lambda j, i: np.array([P[j][0] + np.cos(t[i % 10]) * r[j], P[j][1] + np.sin(t[i % 10]) * r[j], P[j][2]]); q = np.array([f(j, i), f(j, i + 1), f(j + 1, i + 1), f(j + 1, i)]); v = tri_(np.array([i, i + 1, i + 1, i]) / 10 * 4) * 2 - 1; emit(q, uv('P', q[:, 2], 736 + v * np.array([r[j], r[j], r[j + 1], r[j + 1]]) * .85), np.dot(nrm(q) * [1, -1, -1], q.mean(0) - np.array([x * s, 736, q[:, 2].mean()])) < 0)
        c = np.array([f(0, i) for i in range(10)]); [emit(np.array([c.mean(0), c[i], c[(i + 1) % 10]]), uv('P', [1130] * 3, [736] * 3), nrm(np.array([c.mean(0), c[i], c[(i + 1) % 10]]))[2] < 0) for i in range(10)]
        loft([[(x * s - 8, 716, a), (x * s + 8, 716, a), (x * s + 8, 640, a + 20), (x * s - 8, 640, a + 20)] for a in (1270, 1350)], lambda q: uv('P', q[:, 2], 736 + (q[:, 1] - 700) * .3))

# ---------- 龍頭 ----------
def horn(P, R, n=9, f='skull', tex='N', mir=1):
    P = np.asarray(P, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; s = np.linspace(0, t[-1], len(P) * 2 - 1); P = np.stack([np.interp(s, t, P[:, k]) for k in range(3)], 1); R = np.interp(s, t, R); P[1:-1] = (P[:-2] + P[1:-1] * 2 + P[2:]) / 4; D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); a = np.cross(D, [0, 1., 0]); a /= np.linalg.norm(a, axis=1, keepdims=True); b = np.cross(D, a); th = np.arange(n) / n * 2 * np.pi; r = P[:, None] + R[:, None, None] * (np.cos(th)[None, :, None] * a[:, None] + np.sin(th)[None, :, None] * b[:, None]); C = P
    U = lambda q: (lambda n_: uF(f, q) if n_[2] > .12 or n_[0] < -.55 else uv(tex, q[:, 2], q[:, 1]))(nrm(q)); T = [np.array([r[j, i], r[j, (i + 1) % n], r[j + 1, (i + 1) % n], r[j + 1, i]]) for j in range(len(P) - 1) for i in range(n)]; g = sgn(T + [r[0][::-1], r[-1]]) < 0
    for q in T: q = q[::-1] if g else q; u = U(q); emit(q, u); mir and emit(q * [-1, 1, 1], u, 1)
def head():
    st = [  # xs, 上面 ys, 嘴唇 ys, 半寬
        (33, 548, 572, 17), (38, 530, 577, 31), (48, 510, 579, 42), (62, 503, 572, 49), (94, 502, 563, 53), (130, 500, 566, 58), (166, 491, 568, 64), (200, 476, 575, 71), (226, 465, 586, 79), (256, 459, 588, 90), (292, 458, 588, 100), (330, 466, 598, 106), (372, 482, 606, 106)]
    R = []
    for x, a, b, w in st:
        h = b - a; e = float(sm(150, 200, x) * (1 - sm(262, 320, x))); R.append(half([(0, a), (w * .40, a + h * .03), (w * (.78 + .06 * e), a + h * (.24 + .04 * e)), (w * (.84 - .10 * e), a + h * (.42 + .02 * e)), (w, a + h * .64), (w * .97, a + h * .84), (w * .86, b), (w * .68, b + 1), (w * .60, b - 16), (0, b - 20)], x))
    def U(q):
        n = nrm(q)
        if n[1] < -.6 and abs(q[:, 0]).max() < 90 and q[:, 1].min() > 540: return uv('M', 590 + 118 * tri_(q[:, 2] / 90.), 1340 + 48 * tri_(q[:, 0] / 60.))
        if n[2] > .30 or (n[1] > .5 and abs(n[0]) < .5): return uF('skull', q)
        return uS(q) if abs(n[0]) > .18 else uF('skull', q)
    loft(R, U, (1, 0))
    # 眉骨、角、尖刺
    horn([(40, 494, 150), (58, 492, 176), (72, 482, 214), (76, 470, 256), (72, 456, 294)], [3, 12, 17, 16, 2], 7)
    horn([(40, 490, 252), (60, 476, 292), (78, 464, 336), (97, 449, 384), (111, 434, 428), (119, 417, 466), (123, 397, 498), (122, 372, 527)], [27, 28, 25.5, 22.5, 18.5, 13.5, 8, .4], 9)
    horn([(82, 536, 292), (104, 534, 328), (122, 528, 364), (135, 519, 398), (145, 508, 434), (151, 494, 459), (154, 480, 475)], [20, 23, 21, 17, 12, 6, .4], 8)
    horn([(94, 572, 340), (112, 576, 362), (132, 582, 392), (149, 585, 414)], [17, 14, 7, .4], 7); horn([(30, 470, 330), (34, 466, 360), (36, 452, 396)], [12, 10, .4], 6)
    horn([(0, 510, 72), (0, 494, 80), (0, 479, 85), (0, 463, 87)], [17, 12, 6.5, .4], 8, mir=0)
    # 上面的牙齒
    cone((44, 560, 74), (41, 619, 77), 11.5, 7, k=4); [cone((x, y, z), (x - 1, y + h, z + 3), r, 6, k=2) for x, y, z, h, r in ((52, 560, 98, 46, 8), (55, 561, 118, 36, 8), (59, 563, 141, 35, 8.5), (63, 563, 165, 34, 8), (68, 568, 191, 28, 7.5), (10, 574, 37, 17, 5.5), (24, 575, 42, 18, 5.5))]
def jaw():
    st = [  # xs, 牙齒那條線 ys, 下巴底 ys, 外面半寬, 裡面半寬
        (84, 776, 800, 28, 12), (92, 772, 812, 44, 24), (106, 768, 816, 54, 32), (124, 763, 817, 60, 38), (150, 752, 817, 67, 45), (178, 743, 812, 74, 52), (212, 722, 800, 84, 60), (244, 692, 790, 95, 68), (292, 660, 786, 107, 76), (338, 640, 772, 112, 82), (366, 650, 740, 108, 82)]
    R = [half([(0, a + min(30, (b - a) * .5)), (i * .8, a + min(26, (b - a) * .45)), (i, a + 2), (o - 4, a), (o, a + (b - a) * .3), (o * .90, a + (b - a) * .68), (o * .52, b), (0, b + 2)], x) for x, a, b, o, i in st]
    def U(q):
        n = nrm(q); c = abs(q[:, 0]).mean()
        if n[1] > .2 and q[:, 1].mean() > 0 and c < np.interp(q[:, 2].mean(), [s[0] for s in st], [s[4] for s in st]) * .96: return uv('H', 650 + q[:, 0] * 2.069 * .97, 1142 + (np.interp(q[:, 2], [84, 150, 244, 366], [778, 768, 735, 690]) - 650) * 2.113)
        return uF('jaw', q) if n[2] > .28 else uS(q) if abs(n[0]) > .2 else uv('S', q[:, 2], 800 - tri_(q[:, 0] / 50.) * 26)
    loft(R, U, (1, 0))
    cyl([(84, 650, 336), (118, 650, 336), (124, 650, 336)], [47, 45, 38], 18, (300, 650, 372, 650, 30), (0, 1), 1, cu=lambda q: uv('S', 335 + (q[:, 2] - 336) * 1.12, 650 + (q[:, 1] - 650) * 1.12))
    horn([(43, 798, 108), (44, 822, 98), (43, 848, 83)], [14, 9, .4], 7, 'jaw', 'S'); horn([(64, 798, 154), (67, 816, 155), (69, 833, 156)], [12, 7, .4], 6, 'jaw', 'S'); horn([(98, 708, 338), (112, 712, 374), (121, 716, 412)], [18, 11, .4], 7, 'jaw', 'S'); horn([(92, 746, 306), (106, 750, 330), (117, 755, 353)], [15, 9, .4], 6, 'jaw', 'S'); horn([(82, 758, 252), (92, 768, 268), (98, 781, 286)], [12, 7, .4], 6, 'jaw', 'S')
    cone((36, 776, 99), (36, 730, 95), 11, 7, k=3); [cone((x, y, z), (x, y - h, z - 2), r, 6, k=2) for x, y, z, h, r in ((44, 768, 122, 34, 8), (52, 757, 150, 30, 8), (58, 748, 178, 27, 7.5), (64, 737, 197, 22, 7), (70, 727, 216, 22, 7), (8, 780, 92, 20, 5.5), (22, 779, 93, 20, 5.5))]
def core():  # 嘴裡的紫色砲
    P = [(0, 654, x) for x in (138, 132, 134, 160, 163, 176, 179, 252, 312)]; cyl(P, [40, 44, 48, 49, 55, 56, 53, 53, 50], 20, (132, 654, 250, 654, 40), (1, 0), cu=lambda q: uv('H', 650 + q[:, 0] * 2.069 * 1.12, 1181 + (q[:, 1] - 654) * 2.069 * 1.12))
piv = lambda *p: tuple(tw(np.array(p, float)))
for n, p, f in (('body', (0, 640, 1000), body), ('head', (0, 640, 340), head), ('jaw', (0, 650, 336), jaw), ('core', (0, 654, 230), core), ('t1', (0, 508, 735), lambda: turret(735, 508, -1, 't1', None, 0, (530, 458, 660, 474, 9))), ('t2', (0, 447, 965), lambda: turret(965, 447, -1, 't2', None, 0, (750, 404, 884, 416, 9))), ('t3', (0, 440, 1735), lambda: turret(1735, 440, 1, None, 't3', 0, (1935, 381, 1812, 406, 9)))): M.part(n, piv(*p)); f()
for s, k in ((1, 'l'), (-1, 'r')):
    M.part('w' + k, piv(300 * s, 640, 1330)); wing(s); a = len(M.T); M.part('g' + k, piv(204 * s, 515, 1326)); guns()
    if s < 0: M.T[a:] = [(P * [-1, 1, 1], u, F[:, ::-1], g) for P, u, F, g in M.T[a:]]

# ---------- 顏色、金屬、發光 ----------
c = A.c; mt = mats(c, np.zeros((AH, AW), np.float32)); b = cv2.GaussianBlur(c, (0, 0), .8); mx, mn = b.max(2), b.min(2); d = np.maximum(mx - mn, 1e-3); r, g, bl = b[..., 0], b[..., 1], b[..., 2]; s = d / np.maximum(mx, 1)
pu = sm(.30, .52, s) * sm(95, 190, bl) * (bl > g * 1.18) * (r > g * 1.02); wh = np.zeros((AH, AW), np.float32)
for n, x0, y0, x1, y1 in (('H', 560, 1090, 740, 1270), ('B', 480, 800, 690, 1010), ('B', 880, 800, 1090, 1010), ('B', 480, 1105, 690, 1318), ('B', 880, 1105, 1090, 1318)): p = uv(n, [x0, x1], [y0, y1]) * AW; X_, Y_ = p.mean(0); q = (p[1, 0] - p[0, 0]) / 2; yy, xx = np.mgrid[0:AH, 0:AW]; wh = np.maximum(wh, (1 - sm(.55, .95, np.hypot(xx - X_, yy - Y_) / q)) * sm(150, 215, mx))
wr = RG['W'][0]; rd_ = np.zeros((AH, AW), np.float32); rd_[wr[1]:wr[1] + wr[3], wr[0]:wr[0] + wr[2]] = 1; rd_ *= sm(.38, .62, s) * sm(95, 190, r) * (r > g * 1.3); gl = np.clip(np.maximum(np.maximum(pu, wh), rd_ * .8), 0, 1)
st_ = .42 * (1 - sm(.20, .40, s)) * sm(36, 88, mx) * (1 - gl); mt[..., 0] = np.maximum(mt[..., 0], st_ * 235); mt[..., 1] = np.maximum(mt[..., 1], st_ * 200); mt[..., 2] = gl * 200
save('ship', M, AW, AH, c * 1.10 + 6, mt, dict(len=round(1970 * K, 2)), 86, 34); f = os.path.join(OUT, 'shipm.webp'); cv2.imwrite(f, cv2.resize(cv2.imread(f), (1024, 1024), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 82]); print(os.path.getsize(f) // 1024, 'KB m')
