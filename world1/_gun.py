# world1/_gun.py — 老師 28 的光槍（n45 右上那一張：旁邊）、星砲（n43 下面兩張：旁邊、前面）➜ 立體
#   python world1/_gun.py 圖的資料夾 輸出資料夾 rifle cannon
#   座標 ＝ 原圖的像素；槍口、砲口都朝 +x、上 ＝ +y。光槍的原點 ＝ 手握的地方；星砲的原點 ＝ 底座最下面的中間
from _ride2 import *
def bg(a, seeds, t=3):  # 背景：從四邊和圖上的洞往裡面淹（黑色的外框擋住）
    b = cv2.GaussianBlur(cv2.cvtColor(np.clip(a, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), (0, 0), 1.); h, w = a.shape[:2]; m = np.zeros((h + 2, w + 2), np.uint8)
    for p in [(3, 3), (w - 4, 3), (3, h - 4), (w - 4, h - 4), (w // 2, 3), (3, h // 2), (w - 4, h // 2)] + [tuple(map(int, s)) for s in seeds]:
        if m[p[1] + 1, p[0] + 1] == 0: cv2.floodFill(b, m, p, (0, 0, 255), (t, t, t), (t, t, t), 4 | cv2.FLOODFILL_MASK_ONLY | (1 << 8))
    m = 1 - m[1:-1, 1:-1]; n, lb, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); return (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8)
class Px(Ride):  # 座標直接用原圖的像素（左右已經翻過來）
    def __init__(w, f, b, S, o, z, seeds=(), W=1024, H=512, m=None):
        a = rd(f)[b[1]:b[3], b[0]:b[2]][:, ::-1].copy(); w.b = b; w.fw = b[2]; m = bg(a, [w.q(*s) for s in seeds]) if m is None else m; Ride.__init__(w, a, 0, 0, 1., z, W, H, m=m); w.S = S; w.cx, w.gy = w.q(*o)
    def q(w, x, y): return (w.fw - 1 - x, y - w.b[1])
    def P(w, *L): return inpoly(np.array([w.q(*p) for p in L], float), w.a.shape[:2])
    def rc(w, x0, y0, x1, y1): return w.P((x0, y0), (x1, y0), (x1, y1), (x0, y1))
def rifle():
    w = Px('n45.jpg', (1206, 240, 2240, 660), 1.36 / 987, (1986, 540), .92, [(2060, 500), (2130, 480), (1880, 505), (1800, 322)], 1024, 512); m = w.m; print('  光槍', m.shape, m.sum() / m.size)
    w.tex(); w.rel_ = lambda reg, T, n=41, p=2.4: w.up(w.rnd((reg * m).astype(np.uint8), T, n, p), reg * m)
    w.put(np.full(m.shape, 9., np.float32), m)
    w.rel_(w.rc(1250, 330, 1700, 402), 27, 31); w.rel_(w.rc(1250, 427, 1700, 500), 27, 31); w.rel_(w.rc(1285, 398, 1660, 430), 17, 31, 2)
    w.rel_(w.rc(1220, 366, 1264, 410), 19, 41, 2); w.rel_(w.rc(1220, 424, 1264, 465), 19, 41, 2)
    w.rel_(w.P((1590, 372), (1625, 340), (1690, 336), (1940, 345), (2012, 400), (2012, 440), (1950, 470), (1820, 500), (1700, 505), (1650, 470), (1590, 455)), 34, 41)
    w.rel_(w.rc(1660, 372, 1882, 456), 45, 91, 2); w.rel_(w.P((1700, 262), (1930, 262), (1930, 335), (1700, 335)), 30, 71, 2.2); w.rel_(w.rc(1690, 330, 1920, 352), 18, 31)
    w.rel_(w.P((1446, 472), (1470, 468), (1680, 468), (1690, 500), (1665, 545), (1440, 545)), 25, 41); w.rel_(w.P((1660, 530), (1690, 492), (1822, 522), (1812, 610), (1770, 612)), 40, 111, 2)
    w.rel_(w.P((1905, 470), (1990, 470), (2010, 540), (2050, 590), (2045, 615), (1950, 645), (1940, 580)), 19, 61); w.rel_(w.P((1990, 355), (2230, 355), (2230, 550), (2150, 550), (2000, 620), (1990, 560), (2000, 440)), 20, 41)
    w.rel_(w.rc(2195, 375, 2232, 552), 27, 41); w.disc(*[v / K for v in w.q(1905, 414)], 32 / K, [(0, 50 / K), (.7, 50 / K), (1, 42 / K)]); w.disc(*[v / K for v in w.q(1851, 299)], 20 / K, [(0, 37 / K), (.8, 37 / K), (1, 30 / K)])
    w.rel(m, 26, 3., d=26); f = lambda x, y: [round(float(v), 4) for v in w.X(*w.q(x, y), 0.)]
    w.fin('rifle', lambda h, s, v: cyan(h, s, v), 1.4, .30, (0, 0), (0, 0), 34, mz=f(1229, 415), fg=f(1560, 512), core=f(1775, 415))
def cannon():
    S = .0043; w = Px('n43.jpg', (60, 1010, 1100, 1640), S, (679, 1598), .62, [(897, 1373), (715, 1150)], 1024, 1024); a = w.a; m = w.m; Ps = lambda *L: w.P(*L)
    sh = Ps((655, 1040), (712, 1040), (712, 1075), (645, 1190), (612, 1310), (645, 1440), (640, 1450), (592, 1450), (545, 1300), (548, 1250), (575, 1180)); arm = Ps((598, 1494), (603, 1447), (632, 1442), (632, 1385), (695, 1270), (718, 1248), (752, 1238), (788, 1249), (808, 1280), (804, 1322), (746, 1425), (760, 1450), (760, 1494))
    base = Ps((400, 1540), (400, 1578), (470, 1592), (600, 1604), (760, 1604), (890, 1592), (956, 1578), (956, 1540), (932, 1516), (905, 1503), (868, 1498), (846, 1478), (512, 1478), (490, 1498), (452, 1503), (426, 1516)); block = Ps((545, 1488), (566, 1432), (795, 1430), (816, 1488))
    # 砲身：看得到的地方＋被擋住的地方（補起來）；圓的 ＝ 厚度照高度轉一圈
    fill = Ps((530, 1118), (720, 1112), (820, 1150), (820, 1345), (780, 1398), (740, 1398), (640, 1372), (530, 1372)); vis = (m > 0) & ~(cv2.dilate((sh | arm).astype(np.uint8), ell(13)) > 0) & (np.arange(m.shape[0])[:, None] + 1010 < 1415); g = ((vis | (fill > 0)) & (base == 0)).astype(np.uint8); g = cv2.morphologyEx(g, cv2.MORPH_CLOSE, ell(9)); c, _ = cv2.findContours(g, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); g = cv2.drawContours(np.zeros_like(g), [max(c, key=cv2.contourArea)], -1, 1, -1); g[(w.rc(815, 1325, 940, 1402) > 0) & (m == 0)] = 0
    ok = cv2.erode((vis & (g > 0)).astype(np.uint8), ell(5)); w.f = fillup(a, ok); hx = w.fw - 1 - np.arange(w.a.shape[1])[None] * 1.; hy = (np.arange(w.a.shape[0])[:, None] + 1010 - 1242.) / 96.; ring = np.clip(1.15 - .85 * np.abs(hy + .25) ** 1.5, .25, 1.1) * np.where(np.abs((hx % 30) - 15) > 12.5, .42, 1.); st = ring[..., None] * np.array([96, 104, 124.]); st = np.where(((np.abs(hy) < .16) & (np.abs((hx % 30) - 15) < 7))[..., None], np.array([92, 214, 250.]), st); hid = (hx > 540) & (hx < 712) & (ok == 0); w.f = np.where(hid[..., None], st, w.f).astype(np.float32); w.R = w.A.add(cv2.resize(w.f, None, fx=w.z, fy=w.z, interpolation=cv2.INTER_AREA)); X0 = w.X
    pv = (754, 1292); p3 = lambda x, y, z=0., X=w.X: tuple(float(v) for v in X(*w.q(x, y), z)); w.M = Mesh(); w.M.part('gun', p3(*pv)); w.m = g; H_, W_ = g.shape; yy = np.arange(H_)[:, None] + 1010 - 1242.; xx = w.fw - 1 - np.arange(W_)[None]
    r = np.interp(xx.ravel(), [85, 110, 116, 480, 540, 545, 640, 660, 960, 972, 1012, 1030, 1072], [69, 69, 95, 95, 92, 78, 78, 96, 96, 99, 99, 76, 72])[None]; Z = np.sqrt(np.clip(r ** 2 - yy ** 2, 0, None)); top = (yy < -r + 8) | (yy > r - 8); Z = np.where(top, np.maximum(Z, w.rnd(g, 34, 31, 2.2)), Z); w.Z = (np.maximum(Z, 6) * g).astype(np.float32); w.pts = []
    w.rel(g, 30, 3., d=30)
    fr = rd('n43.jpg')[1010:1640, 1400:2060].copy(); fc = np.array([1728 - 1400, 1243 - 1010.])
    Rf = w.A.add(cv2.resize(fr[int(fc[1] - 118):int(fc[1] + 118), int(fc[0] - 118):int(fc[0] + 118)], (176, 176), interpolation=cv2.INTER_AREA)); th = np.arange(41) / 40 * 2 * np.pi; o = np.array(p3(85, 1242)); d = lambda L: (np.stack([np.stack([np.full(41, o[0] - dx * S), o[1] + np.cos(th) * r_ * S, o[2] - np.sin(th) * r_ * S], -1) for r_, dx, k in L]), np.stack([w.A.uv(Rf, .5 + np.sin(th) * k * .5, .5 - np.cos(th) * k * .5) for r_, dx, k in L]))
    G, U = d([(.5, -12, .01), (26, -11, .24), (46, -8, .44), (56, -6, .55), (59, -13, .60), (69, -13, .69), (71, 6, .72), (72, 24, .73), (96, 21, .90), (97, 30, .92)]); w.M.grid(G, U[..., 0], U[..., 1], flip=True)
    # 兩片盾牌：前面那一張的左半邊，照旁邊那一張的樣子折起來；另外一邊 ＝ 鏡子
    fm = bg(fr, [(200, 420), (460, 420)]); hs = inpoly(np.array([(1424, 1190), (1446, 1140), (1500, 1052), (1570, 1040), (1592, 1062), (1586, 1190), (1545, 1200), (1545, 1302), (1590, 1330), (1590, 1442), (1575, 1450), (1500, 1438), (1450, 1350), (1424, 1300)], float) - [1400, 1010], fr.shape[:2]).astype(np.uint8) * fm; ys = [1040, 1190, 1240, 1300, 1350, 1450]; xs = [668, 584, 558, 556, 572, 606]; c0 = p3(600, 1242); gy = (w.gy - (1242 - 1010)) * S
    def bend(G):
        G = G.copy(); y = 1242 - (G[..., 1] - c0[1]) / S; z = np.abs(G[..., 2]) / S; G[..., 0] += (600 - np.interp(y, ys, xs)) * S - np.clip((z - 170) / 130, 0, 1) ** 1.6 * 44 * S; return G
    i0 = len(w.M.T); sub(w, None, c0, fr, hs, fc[0] / K, fc[1] / K, S * K, lambda q: q.put(q.bev(q.m, 9, 12), q.m), 'x', .62, 24, 4., fx=bend); mir(w, i0)
    X1 = w.X; w.X = lambda x, y, z: np.stack(np.broadcast_arrays(np.asarray(x) / K, np.asarray(y) / K, -np.asarray(z) / K), -1); pipe = lambda Q, r_, c_, n=10, k=5: w.pipe([tuple(p) for p in Q], r_, c_, n, k)
    for s_ in (-1, 1): pipe([p3_(p3(612, 1243), s_ * 70 * S), p3_(p3(604, 1243), s_ * 176 * S)], 34 * S, (92, 98, 112)); pipe([p3_(p3(606, 1243), s_ * 112 * S), p3_(p3(606, 1243), s_ * 126 * S)], 44 * S, (206, 160, 92))
    w.X = X1
    # 底座（轉一圈）、支架（兩邊各一片）、油壓桿
    w.M.part('base', (0, 0, 0)); bm = (base & m).astype(np.uint8); w.m = bm; w.f = fillup(a, cv2.erode(cv2.morphologyEx(bm, cv2.MORPH_OPEN, ell(5)), ell(5))); w.R = w.A.add(cv2.resize(w.f[1470 - 1010:1604 - 1010], None, fx=.72, fy=.72, interpolation=cv2.INTER_AREA)); hb = 134.
    pr = [(1598, 262), (1590, 270), (1576, 273), (1548, 273), (1543, 262), (1514, 232), (1506, 226), (1504, 188), (1498, 184), (1482, 164), (1480, 150), (1480, 1)]; th = np.arange(49) / 48 * 2 * np.pi; cxp = w.q(679, 0)[0]; G = np.stack([np.stack([np.sin(th) * r_ * S, np.full(49, (1598 - y) * S), np.cos(th) * r_ * S], -1) for y, r_ in pr]); tri_ = lambda t: 2 / np.pi * np.arcsin(np.sin(t)); U = np.stack([w.A.uv(w.R, (cxp + tri_(th) * max(r_ - 8, 1)) / W_, np.full(49, (min(max(y, 1486), 1588) - 1470) / hb)) for y, r_ in pr]); w.M.grid(G, U[..., 0], U[..., 1], flip=True)
    am = arm.astype(np.uint8) * m; w.m = am; w.f = fillup(a, cv2.erode(am, ell(5))); ax0, ax1, ay0, ay1 = w.q(815, 0)[0], w.q(590, 0)[0], 1230 - 1010, 1500 - 1010; w.R = w.A.add(cv2.resize(w.f[ay0:ay1, ax0:ax1], None, fx=.62, fy=.62, interpolation=cv2.INTER_AREA)); U1 = w.uv; w.uv = lambda x, y: w.A.uv(w.R, (np.asarray(x) - ax0) / (ax1 - ax0), (np.asarray(y) - ay0) / (ay1 - ay0)); w.Z[:] = 0; w.put(w.bev(am, 15, 9), am)
    for x, y, r_ in ((754, 1292, 37), (678, 1437, 42)): w.disc(*[v / K for v in w.q(x, y)], r_ / K, [(0, 27 / K), (.86, 27 / K), (1, 18 / K)])
    pts = list(w.pts)
    for s_ in (-1, 1): w.pts = list(pts); w.rel(am, 34, 3., mz=s_ * 112 / K, d=34)
    w.uv = U1
    bk = block.astype(np.uint8) * m; w.m = bk; w.f = fillup(a, cv2.erode(((bk > 0) & (cv2.dilate(am, ell(9)) == 0)).astype(np.uint8), ell(5))); w.R = w.A.add(cv2.resize(w.f[1425 - 1010:1492 - 1010], None, fx=.4, fy=.4, interpolation=cv2.INTER_AREA)); U0 = w.uv; w.uv = lambda x, y: w.A.uv(w.R, np.asarray(x) / W_, (np.asarray(y) - (1425 - 1010)) / 67.); w.Z[:] = 0; w.pts = []; w.put(w.bev(bk, 84, 10), bk); w.rel(bk, 40, 3., d=40); w.uv = U0
    w.X = lambda x, y, z: np.stack(np.broadcast_arrays(np.asarray(x) / K, np.asarray(y) / K, -np.asarray(z) / K), -1)
    for s_ in (-1, 1): pipe([p3b(S, 610, 1486, s_ * 150), p3b(S, 640, 1396, s_ * 134)], 13 * S, (118, 126, 146)); pipe([p3b(S, 636, 1404, s_ * 134), p3b(S, 676, 1290, s_ * 112)], 9 * S, (190, 198, 214))
    w.X = X1; w.fin('cannon', lambda h, s, v: np.maximum(cyan(h, s, v), sm(225, 250, v) * sm(.02, .10, s) * win(h, 2.6, 3.4, .3)), 1.5, .30, (0, 0), (0, 0), 32, mz=[round(v, 4) for v in p3(80, 1242)], pv=[round(v, 4) for v in p3(*pv)])
def p3_(p, z): return (p[0], p[1], z)
def p3b(S, x, y, z): return ((679 - x) * S, (1598 - y) * S, z * S)
if __name__ == '__main__':
    import _prop; _prop.SRC, _prop.OUT = sys.argv[1:3]; os.makedirs(sys.argv[2], exist_ok=True)
    for k in sys.argv[3:]: globals()[k]()
