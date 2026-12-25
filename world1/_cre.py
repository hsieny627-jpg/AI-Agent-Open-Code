# world1/_cre.py — 老師的動物（飛馬…）➜ 有骨頭、會跑、會拍翅膀的立體動物（整隻只畫兩次：身體、描線）
#   python world1/_cre.py 圖的資料夾 輸出資料夾 名字…
#   做法：側面那一張剪成幾塊（身體＋頭、腳、尾巴、翅膀），每一塊「吹圓」：邊邊薄、中間厚，厚度照正面那一張量的；每一點綁在骨頭上（關節附近慢慢換）
#   動物頭朝 +x；原點 ＝ 主角坐的地方；檔案 ＝ 名字.bin（檔頭多了 bones [[名字, 爸爸, x, y, z]…]，最後面多了 skinIndex、skinWeight）＋ c.webp ＋ m.webp ➜ rig.js W.creMesh
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _prop import *
ell = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
def hue(c): r, g, b = c[..., 0], c[..., 1], c[..., 2]; mx, mn = c.max(-1), c.min(-1); d = np.maximum(mx - mn, 1e-3); h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)); return h, d / np.maximum(mx, 1), mx
def outer(a, tol=13):  # 剪掉背景：只從圖的四邊往裡面找（白色的身體跟背景很像，中間的不可以挖洞；靠黑色的外框擋住）
    b0 = np.median(np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)]), 0); q = (np.abs(cv2.GaussianBlur(a, (0, 0), .8) - b0).max(2) < tol).astype(np.uint8); q[:2] = q[-2:] = 1; q[:, :2] = q[:, -2:] = 1; n, lb, st, _ = cv2.connectedComponentsWithStats(q, connectivity=4); m = (lb != lb[0, 0]).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); n, lb, st, _ = cv2.connectedComponentsWithStats(m); return np.isin(lb, [i for i in range(1, n) if st[i, 4] > 1200]).astype(np.uint8)
def thick(m):  # 每一點：包住它的最大的圓有多大（身體粗、腳細）
    q = (cv2.resize(m.astype(np.float32), None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA) > .5).astype(np.uint8); D = cv2.distanceTransform(q, cv2.DIST_L2, 5); ys, xs = np.nonzero((D > 1) & (D >= cv2.dilate(D, ell(5)) - .7)); r = D[ys, xs]; R = D.copy()
    for i in np.argsort(r): cv2.circle(R, (int(xs[i]), int(ys[i])), int(round(r[i])), float(r[i]), -1)
    R = np.where(q > 0, np.maximum(R, D), 0); k = cv2.GaussianBlur(q.astype(np.float32), (0, 0), 6); R = cv2.GaussianBlur(R, (0, 0), 6) / np.maximum(k, 1e-3); return np.maximum(cv2.resize(R * 2, (m.shape[1], m.shape[0])), cv2.distanceTransform(m, cv2.DIST_L2, 5) * .9 + .5)
def inner(m, im, e=9, lum=105):  # 哪裡的顏色可以用：外框的黑線不要（立體以後黑線會變成接縫上的一條一條）
    m = m.astype(np.uint8); d = cv2.distanceTransform(m, cv2.DIST_L2, 5); L = im @ np.array([.3, .55, .15], np.float32); return ((d > 2) & ((d > e) | (L > lum))).astype(np.uint8)
class Cre:
    def __init__(s, W, H, S, o): s.M, s.A, s.S, s.o, s.B, s.F = Mesh(), Atl(W, H), S, o, [], []; s.W, s.H = W, H
    def X(s, x, y, z=0.): return np.stack(np.broadcast_arrays((np.asarray(x, float) - s.o[0]) * s.S, (s.o[1] - np.asarray(y, float)) * s.S, np.asarray(z, float) * s.S), -1)
    def bone(s, k, par, x, y, z=0., at=None): s.B.append((k, par, s.X(x, y, z) if at is None else np.asarray(at, float)))
    def J(s, k): return next(b[2] for b in s.B if b[0] == k)
    def tex(s, im, ok, z): h, w = im.shape[:2]; s.T = (s.A.add(cv2.resize(fillup(im, ok), None, fx=z, fy=z, interpolation=cv2.INTER_AREA)), w, h)
    def uv(s, x, y): R, w, h = s.T; return s.A.uv(R, np.asarray(x, float) / w, np.asarray(y, float) / h)
    def chain(s, L, pre=None):  # L ＝ [骨頭, (骨頭, 往哪裡, 多寬慢慢換)…]：過了關節就換下一根
        def f(P):
            n = len(L); t = [np.ones(len(P))] + [sm(-r, r, (P - s.J(k)) @ (np.asarray(d, float) / np.linalg.norm(d))) for k, d, r in L[1:]] + [np.zeros(len(P))]; a = np.ones(len(P)); o = {}
            for i in range(n): a = a * t[i]; k = L[i] if isinstance(L[i], str) else L[i][0]; o[k] = a * (1 - t[i + 1])
            return o
        return f
    def part(s, wf): s.M.part('p%d' % len(s.F)); s.F.append(wf)
    def puff(s, m, zs=1., z0=0., wf=None, d=13, grid=24, lv=(.05, .18, .42, .74), eps=1.1, X=None, cap=1e9, mz=.6, two=None):
        """m ＝ 剪下來的一塊；zs ＝ 厚度是寬度的幾倍（數字，或 [(x, y, 倍)…] 慢慢變）；z0 ＝ 往旁邊移多少；two ＝ 另一邊的骨頭（左右一樣的腳、翅膀）"""
        m = m.astype(np.uint8); R = thick(m); D = cv2.distanceTransform(m, cv2.DIST_L2, 5); t = np.clip(D / R, 0, 1); yy, xx = np.mgrid[0:m.shape[0], 0:m.shape[1]]
        if not np.isscalar(zs): q = np.array(zs, float); w = np.stack([1 / (30 + np.hypot(xx - a, yy - b)) ** 3 for a, b, _ in q]); zs = (w * q[:, 2][:, None, None]).sum(0) / w.sum(0)
        h = np.minimum(R * zs * np.sqrt(1 - (1 - t) ** 2), cap).astype(np.float32); h = np.maximum(cv2.GaussianBlur(h, (0, 0), 1.2), mz); P = []
        for q in lv: c, _ = cv2.findContours(((t > q) & (D > 1.6)).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE); P += [resamp(cv2.approxPolyDP(k, 1., True)[:, 0].astype(float), d * 1.2) for k in c if len(k) > 16]
        gx, gy = np.meshgrid(np.arange(grid / 2, m.shape[1], grid), np.arange(grid / 2, m.shape[0], grid)); gx = gx + (np.arange(len(gy))[:, None] % 2) * grid / 2; g = np.stack([gx.ravel(), gy.ravel()], 1); g = g[t[np.clip(g[:, 1].astype(int), 0, m.shape[0] - 1), np.clip(g[:, 0].astype(int), 0, m.shape[1] - 1)] > .74]; P = np.concatenate(P + [g])
        # 太近的點只留一個
        keep = []; cell = {}; r2 = (d * .55) ** 2
        for p in P:
            k = (int(p[0] // d), int(p[1] // d)); ok = all((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 > r2 for i in (-1, 0, 1) for j in (-1, 0, 1) for q in cell.get((k[0] + i, k[1] + j), ()))
            if ok: cell.setdefault(k, []).append(p); keep.append(p)
        X = X or (lambda x, y, z: s.X(x, y, np.asarray(z) + z0)); Hf = lambda x, y: h[np.clip(np.asarray(y).astype(int), 0, m.shape[0] - 1), np.clip(np.asarray(x).astype(int), 0, m.shape[1] - 1)]
        s.part(wf); i0 = len(s.M.T); relief(s.M, m, np.array(keep), Hf, X, s.uv, d, eps, wall=lambda x, y: np.full(len(x), mz))
        if two is not None:
            Q = list(s.M.T[i0:]); s.part(two)
            for P, U, F, g in Q: s.M.tri(P * [1, 1, -1], U, F[:, ::-1])
    def save(s, name, glow, kb=1., crease=180, q=88, **hd):
        P, U, N, F = s.M.done(crease); n, t = len(P), len(F); assert n < 65536; pid = np.zeros(n, int); pid[F.ravel()] = np.repeat(s.M.pid, 3); nb = len(s.B); ix = {b[0]: i for i, b in enumerate(s.B)}; w = np.zeros((n, nb))
        for i, f in enumerate(s.F):
            k = np.flatnonzero(pid == i + 1)
            for b, v in f(P[k]).items(): w[k, ix[b]] += v
        o = np.argsort(-w, 1)[:, :4]; v = np.take_along_axis(w, o, 1); v /= np.maximum(v.sum(1, keepdims=True), 1e-9); v = np.round(v * 255); v[:, 0] += 255 - v.sum(1); o = np.where(v > 0, o, 0)
        lo, hi = P.min(0), P.max(0); sz = np.maximum(hi - lo, 1e-6); body = [np.round((P - lo) / sz * 65535).astype('<u2').tobytes(), np.round(np.clip(U, 0, 1) * 65535).astype('<u2').tobytes(), np.concatenate([np.round(N * 127), np.zeros((n, 1))], 1).astype('i1').tobytes(), F.astype('<u2').tobytes(), o.astype('u1').tobytes(), v.astype('u1').tobytes()]
        rd4 = lambda p: [round(float(a), 4) for a in p]; h = dict(n=n, t=t, lo=[round(float(x), 5) for x in lo], sz=[round(float(x), 5) for x in sz], bones=[[b[0], ix.get(b[1], -1)] + rd4(b[2]) for b in s.B], **hd); j = json.dumps(h, separators=(',', ':')).encode(); j += b' ' * ((4 - (len(j) + 4) % 4) % 4); open(os.path.join(OUT, name + '.bin'), 'wb').write(struct.pack('<I', len(j)) + j + b''.join(body))
        c = s.A.c; a, b_, c_ = hue(c); mt = mats(c, np.clip(glow(a, b_, c_), 0, 1).astype(np.float32), kb)
        for k, im in (('c', c), ('m', mt)): cv2.imwrite(os.path.join(OUT, name + k + '.webp'), cv2.cvtColor(np.clip(im, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, q if k == 'c' else 80])
        print(name, '點', n, '面', t, '骨頭', nb, '貼圖用到', s.A.y + s.A.h, '/', s.H, {k: os.path.getsize(os.path.join(OUT, name + k)) // 1024 for k in ('.bin', 'c.webp', 'm.webp')}, 'KB')
def peg():  # 星光飛馬（n20.jpg 上面那一排：側面、正面）
    a = rd('n20.jpg'); W0 = 740; side = a[20:800, 380:380 + W0][:, ::-1].copy(); f = lambda L: [(W0 - x, y) for x, y in L]; m0 = outer(side); reg = lambda L: inpoly(f(L), m0.shape)
    S = .00430; w = Cre(1024, 512, S, (W0 - 416, 371)); X = lambda x, y, z=0.: w.X(W0 - x, y, z); B = lambda k, p, x, y, z=0.: w.bone(k, p, W0 - x, y, z)
    Rt = X(302, 380, 34); B('root', None, 400, 440); B('chest', 'root', 325, 432); B('neck1', 'chest', 232, 400); B('neck2', 'neck1', 172, 318); B('head', 'neck2', 132, 288); B('hip', 'root', 440, 432)
    for q, sg in (('L', 1), ('R', -1)):
        B('fa' + q, 'chest', 243, 472, 36 * sg); B('fb' + q, 'fa' + q, 238, 611, 36 * sg); B('fc' + q, 'fb' + q, 236, 693, 36 * sg)
        B('ha' + q, 'hip', 508, 440, 42 * sg); B('hb' + q, 'ha' + q, 494, 520, 42 * sg); B('hc' + q, 'hb' + q, 562, 594, 42 * sg); B('hd' + q, 'hc' + q, 568, 694, 42 * sg)
    for i, (x, y) in enumerate(((540, 382), (590, 384), (618, 430), (622, 500), (640, 570))): B('t%d' % (i + 1), 't%d' % i if i else 'hip', x, y)
    # 身體＋脖子＋頭
    body = reg([(26, 385), (26, 330), (52, 300), (38, 296), (38, 280), (54, 276), (54, 264), (78, 255), (70, 216), (86, 216), (97, 230), (95, 212), (108, 214), (122, 232), (150, 212), (164, 210), (164, 228), (198, 226), (206, 232), (202, 246), (236, 242), (246, 248), (242, 266), (254, 278), (252, 288), (274, 280), (282, 288), (274, 304), (278, 314), (274, 321), (290, 324), (297, 324), (297, 330), (284, 337), (289, 346), (300, 354), (330, 362), (370, 368), (410, 369), (440, 366), (463, 361), (480, 356), (505, 360), (522, 368), (532, 377), (541, 388), (548, 401), (560, 418), (566, 445), (564, 470), (556, 494), (540, 512), (510, 514), (480, 506), (460, 500), (446, 490), (428, 494), (424, 508), (400, 520), (360, 534), (262, 538), (212, 530), (186, 512), (160, 470), (120, 385)]) * m0
    wing = reg([(262, 392), (258, 372), (272, 356), (291, 344), (320, 316), (480, 300), (480, 364), (462, 372), (462, 388), (446, 402), (426, 414), (404, 424), (360, 427), (318, 426), (292, 414), (274, 402)]); leg = np.maximum(reg([(204, 478), (216, 470), (284, 466), (292, 470), (284, 500), (276, 540), (204, 540)]), reg([(470, 498), (560, 498), (560, 520), (470, 520)]))
    n, lb, st, _ = cv2.connectedComponentsWithStats(body.astype(np.uint8)); body = (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8); ok = m0 * (1 - cv2.dilate(wing, ell(7))) * (1 - leg); tail = reg([(526, 376), (545, 370), (575, 362), (602, 368), (628, 388), (648, 420), (656, 450), (654, 480), (645, 484), (650, 500), (665, 514), (690, 510), (692, 520), (660, 528), (645, 524), (650, 545), (678, 565), (698, 590), (706, 634), (692, 638), (686, 618), (690, 650), (672, 677), (650, 684), (646, 676), (668, 660), (668, 640), (655, 618), (645, 612), (648, 628), (622, 624), (606, 602), (598, 584), (583, 565), (574, 545), (566, 520), (570, 490), (581, 475), (586, 440), (580, 415), (565, 402), (549, 402), (538, 390)]) * m0
    fl = reg([(206, 470), (216, 448), (240, 438), (264, 448), (278, 470), (276, 500), (268, 520), (262, 534), (257, 560), (254, 582), (254.5, 604), (252, 622), (248.5, 642), (248.5, 662), (250.5, 682), (251.5, 693), (245, 702), (239, 706), (240, 720), (240, 738), (192, 740), (196, 726), (206, 710), (216, 700), (220, 680), (220, 620), (212, 560), (206, 530), (203, 500)]) * m0
    hl = reg([(462, 470), (470, 440), (492, 420), (520, 416), (546, 430), (560, 455), (560, 490), (552, 525), (558, 545), (572, 570), (582, 586), (582, 620), (584, 650), (588, 675), (592, 690), (584, 702), (586, 722), (580, 738), (532, 740), (536, 722), (545.5, 710), (553.5, 700), (555.5, 690), (557, 660), (555, 640), (551, 620), (541, 600), (530, 580), (514.5, 565), (500.5, 550), (481, 530), (470, 512), (461, 495)]) * m0
    side2 = fillup(side, cv2.erode(ok, ell(3))); lg = cv2.GaussianBlur(np.maximum(cv2.dilate(wing, ell(7)), leg).astype(np.float32), (0, 0), 2)[..., None]; k = 1 - cv2.erode(cv2.dilate(m0, ell(3)), ell(5)); base = side * (1 - lg) + side2 * lg
    # 三張貼圖：身體（翅膀、腳拿掉）、腳＋尾巴（原圖）、翅膀
    x0, x1, y0, y1 = W0 - 580, W0 - 26, 206, 545; w.o = (W0 - 416 - x0, 371 - y0); w.tex(base[y0:y1, x0:x1], inner(body[y0:y1, x0:x1], base[y0:y1, x0:x1], 8), .92)
    D3 = lambda *v: v; neck = [(W0 - x - x0, y - y0, z) for x, y, z in ((420, 450, 1.06), (330, 450, 1.08), (480, 440, .92), (250, 440, .92), (225, 400, .74), (180, 330, .60), (110, 300, .86), (60, 350, .95), (250, 300, .55), (100, 235, .55))]
    ch = w.chain(['root', ('chest', (1, 0, 0), .20), ('neck1', (.69, .72, 0), .20), ('neck2', (.6, .8, 0), .15), ('head', (1, .1, 0), .07)]); hp = lambda P: sm(-.22, .22, (w.J('hip')[0] - P[:, 0]))
    def bw(P): h = hp(P); o = {k: v * (1 - h) for k, v in ch(P).items()}; o['hip'] = h; return o
    w.puff(body[y0:y1, x0:x1], neck, 0, bw, 18, 34)
    x0, x1, y0, y1 = W0 - 706, W0 - 190, 360, 742; w.o = (W0 - 416 - x0, 371 - y0); w.tex(side[y0:y1, x0:x1], np.maximum.reduce([inner(q, side, 6) for q in (fl, hl, tail)])[y0:y1, x0:x1], .85); dn = (0, -1, 0); C = lambda q: q[y0:y1, x0:x1]
    fw = lambda q: w.chain(['fa' + q, ('fb' + q, dn, .06), ('fc' + q, dn, .04)]); hw = lambda q: w.chain(['ha' + q, ('hb' + q, (-.35, -1, 0), .10), ('hc' + q, (-.3, -1, 0), .06), ('hd' + q, dn, .04)])
    w.puff(C(fl), [(W0 - 243 - x0, 470 - y0, .78), (W0 - 238 - x0, 600 - y0, 1.), (W0 - 215 - x0, 725 - y0, .95)], 36, fw('L'), 13, 24, two=fw('R')); w.puff(C(hl), [(W0 - 510 - x0, 460 - y0, .62), (W0 - 540 - x0, 560 - y0, .8), (W0 - 565 - x0, 640 - y0, 1.), (W0 - 560 - x0, 725 - y0, .95)], 42, hw('L'), 13, 24, two=hw('R'))
    w.puff(C(tail), .55, 0, w.chain(['t1', ('t2', (-1, .1, 0), .09), ('t3', (-.5, -1, 0), .10), ('t4', (0, -1, 0), .10), ('t5', (-.2, -1, 0), .10)]), 17, 30, cap=20)
    # 翅膀：正面那一張右邊的翅膀，轉平 ➜ 左右各一片
    fr = a[20:800, 380:2688]; r0, r1 = np.array((1668., 384.)), np.array((2010., 40.)); u = (r1 - r0) / np.linalg.norm(r1 - r0); v = np.array((-u[1], u[0])); L, H, x_, y_ = 540, 216, 34, 78; A = np.array([[u[0], v[0], r0[0] - u[0] * x_ - v[0] * y_], [u[1], v[1], r0[1] - u[1] * x_ - v[1] * y_]], np.float32); g = cv2.warpAffine(fr, A, (L, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    wm = outer(fr) * inpoly([(1654, 352), (1690, 332), (1716, 300), (1734, 216), (1770, 182), (1794, 162), (1850, 140), (2012, 28), (2054, 66), (2042, 146), (2012, 206), (1978, 252), (1938, 288), (1896, 314), (1850, 330), (1840, 350), (1806, 400), (1762, 436), (1688, 436), (1682, 418), (1672, 396)], fr.shape[:2]); wm = (cv2.warpAffine(wm.astype(np.float32), A, (L, H), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP) > .5).astype(np.uint8); n, lb, st, _ = cv2.connectedComponentsWithStats(wm); wm = (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8)
    w.tex(g, inner(wm, g, 6), .81); k = 1.16; WX = lambda x, y, z: np.stack(np.broadcast_arrays(Rt[0] - (np.asarray(y, float) - y_) * S * k, Rt[1] + np.asarray(z, float) * S, Rt[2] + (np.asarray(x, float) - x_) * S * k), -1)
    for q, sg in (('L', 1), ('R', -1)):
        for i, s_ in enumerate((0, 150, 285, 395)): p = WX(x_ + s_, y_ + (0, -30, 0, 10)[i], 0); w.bone('w%d%s' % (i + 1, q), 'w%d%s' % (i, q) if i else 'chest', 0, 0, at=p * [1, 1, sg])
    ww = lambda q, sg: w.chain(['w1' + q, ('w2' + q, (0, 0, sg), .16), ('w3' + q, (0, 0, sg), .16), ('w4' + q, (0, 0, sg), .16)]); w.puff(wm, .15, 0, ww('L', 1), 17, 32, X=WX, cap=8, two=ww('R', -1))
    w.save('peg', lambda h, s, v: np.maximum(win(h, 3.05, 3.75, .15) * sm(.16, .34, s) * sm(205, 242, v), sm(238, 252, v) * win(h, 2.8, 4., .3) * sm(.03, .10, s)), 1.3, brow=[round(float(t), 3) for t in X(84, 262)], hoof=[round(float(t), 3) for t in X(215, 735, 36)], L=round(665 * S, 2))
def win(h, a, b, e): return sm(a - e, a + e, h) * (1 - sm(b - e, b + e, h))
if __name__ == '__main__':
    for n in sys.argv[3:]: globals()[n]()
