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
    def loft(s, P, wf, pick, uvs):  # 一圈一圈疊起來的身體（P ＝ [圈][點][xyz]）；顏色看面朝哪裡：pick(法線) ➜ 第幾張圖，uvs[第幾張](x, y, z) ➜ 貼圖座標
        r, c = P.shape[:2]; i = np.arange(r * c).reshape(r, c); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, d, b], 1), np.stack([b, d, e], 1)]); Q = P.reshape(-1, 3); N = np.cross(Q[F[:, 1]] - Q[F[:, 0]], Q[F[:, 2]] - Q[F[:, 0]]); ct = P.mean(1)[:, None].repeat(c, 1).reshape(-1, 3)
        if ((Q[F].mean(1) - ct[F].mean(1)) * N).sum() < 0: F, N = F[:, ::-1], -N
        l = np.linalg.norm(N, axis=1); k = l > 1e-12; F, N = F[k], N[k] / l[k][:, None]; v = pick(N); s.part(wf)
        for j, u in enumerate(uvs):
            f = F[v == j]
            if len(f): q, ix = np.unique(f, return_inverse=True); W = Q[q]; s.M.tri(W, u(W[:, 0], W[:, 1], W[:, 2]), ix.reshape(-1, 3))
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
def tig():  # 天翼星虎（訊息 44 的 03：tiger.jpg 左下側面、左上正面的翅膀）：寵物，會跟著跑、可以騎
    a = rd('tiger.jpg'); W0 = 930; side = a[770:1490, 310:310 + W0][:, ::-1].copy(); f = lambda L: [(W0 - x, y) for x, y in L]; m0 = outer(side); reg = lambda L: inpoly(f(L), m0.shape)
    S = .0032; gy = 702; w = Cre(1024, 512, S, (W0 - 430, gy)); X = lambda x, y, z=0.: w.X(W0 - x, y, z); B = lambda k, p, x, y, z=0.: w.bone(k, p, W0 - x, y, z)
    Rt, br, st_ = X(322, 316, 30), X(75, 300), X(400, 330); B('root', None, 430, 430); B('chest', 'root', 335, 430); B('neck1', 'chest', 262, 388); B('neck2', 'neck1', 216, 356); B('head', 'neck2', 172, 334); B('hip', 'root', 560, 425)
    for q, sg in (('L', 1), ('R', -1)):
        B('fa' + q, 'chest', 262, 445, 52 * sg); B('fb' + q, 'fa' + q, 262, 562, 52 * sg); B('fc' + q, 'fb' + q, 256, 660, 52 * sg)
        B('ha' + q, 'hip', 602, 440, 52 * sg); B('hb' + q, 'ha' + q, 604, 545, 52 * sg); B('hc' + q, 'hb' + q, 676, 594, 52 * sg); B('hd' + q, 'hc' + q, 660, 668, 52 * sg)
    for i, (x, y) in enumerate(((652, 388), (694, 440), (724, 512), (764, 578), (826, 606))): B('t%d' % (i + 1), 't%d' % i if i else 'hip', x, y)
    body = reg([(14, 356), (28, 334), (42, 310), (48, 290), (64, 274), (92, 258), (112, 251), (134, 250), (156, 251), (178, 254), (208, 264), (248, 282), (284, 288), (304, 300), (330, 306), (460, 326), (520, 321), (572, 322), (616, 332), (650, 350), (662, 372), (666, 420), (664, 500), (650, 548), (600, 548), (556, 528), (530, 508), (508, 504), (482, 512), (442, 532), (416, 541), (384, 540), (358, 544), (330, 540), (316, 548), (270, 552), (226, 530), (212, 514), (192, 506), (180, 466), (166, 442), (150, 418), (128, 404), (108, 397), (88, 401), (76, 412), (60, 416), (42, 409), (36, 390), (24, 374)]) * m0
    wing = reg([(286, 322), (296, 300), (330, 286), (505, 290), (512, 322), (474, 334), (452, 354), (430, 366), (398, 370), (352, 356), (312, 354)]); leg = np.maximum(reg([(214, 490), (232, 470), (300, 470), (328, 500), (330, 545), (214, 545)]), reg([(540, 500), (664, 500), (664, 552), (560, 552)]))
    body = big(body); ok = m0 * (1 - cv2.dilate(wing, ell(7))) * (1 - leg)
    tail = reg([(640, 372), (655, 352), (672, 372), (694, 398), (712, 440), (728, 484), (746, 530), (772, 566), (806, 580), (840, 578), (862, 560), (868, 540), (880, 526), (896, 526), (906, 542), (902, 566), (884, 590), (858, 608), (826, 616), (790, 612), (758, 596), (728, 560), (710, 520), (694, 470), (676, 438), (656, 414)]) * m0
    fl = reg([(206, 470), (222, 430), (246, 412), (272, 410), (296, 426), (314, 470), (326, 510), (330, 536), (314, 560), (306, 584), (298, 606), (290, 640), (286, 664), (280, 690), (268, 706), (200, 708), (186, 694), (186, 676), (204, 660), (228, 652), (232, 610), (230, 560), (226, 520), (210, 500)]) * m0
    hl = reg([(532, 470), (542, 430), (566, 402), (604, 390), (642, 402), (662, 432), (662, 500), (668, 548), (704, 586), (704, 612), (696, 652), (688, 694), (682, 706), (630, 710), (602, 698), (602, 682), (614, 668), (640, 662), (648, 640), (644, 616), (606, 580), (566, 548), (544, 514)]) * m0
    side2 = fillup(side, cv2.erode(ok, ell(3))); lg = cv2.GaussianBlur(np.maximum(cv2.dilate(wing, ell(7)), leg).astype(np.float32), (0, 0), 2)[..., None]; base = side * (1 - lg) + side2 * lg
    x0, x1, y0, y1 = W0 - 672, W0 - 8, 226, 556; w.o = (W0 - 430 - x0, gy - y0); C = lambda q: q[y0:y1, x0:x1]; w.tex(C(base), inner(C(body), C(base), 7), .80)
    zs = [(W0 - x - x0, y - y0, z) for x, y, z in ((430, 430, .98), (330, 430, 1.04), (560, 430, .92), (640, 430, .86), (262, 400, .96), (210, 360, .92), (150, 320, 1.02), (90, 320, .98), (40, 370, .92), (110, 380, .92), (130, 256, .95))]
    ch = w.chain(['root', ('chest', (1, 0, 0), .20), ('neck1', (.86, .5, 0), .16), ('neck2', (.82, .57, 0), .12), ('head', (1, .2, 0), .07)]); hp = lambda P: sm(-.18, .18, (w.J('hip')[0] - P[:, 0]))
    def bw(P): h = hp(P); o = {k: v * (1 - h) for k, v in ch(P).items()}; o['hip'] = h; return o
    w.puff(C(body), zs, 0, bw, 18, 32); ear = reg([(114, 266), (118, 248), (126, 238), (138, 234), (150, 240), (157, 254), (155, 276), (147, 294), (130, 286)]) * m0; hd1 = w.chain(['head']); w.puff(C(ear), .5, 44, hd1, 10, 16, two=hd1)
    x0, x1, y0, y1 = W0 - 912, W0 - 180, 346, 714; w.o = (W0 - 430 - x0, gy - y0); w.tex(C(side), C(np.maximum.reduce([inner(q, side, 5) for q in (fl, hl, tail)])), .62); dn = (0, -1, 0); Q = lambda x, y, z: (W0 - x - x0, y - y0, z)
    fw = lambda q: w.chain(['fa' + q, ('fb' + q, dn, .07), ('fc' + q, dn, .05)]); hw = lambda q: w.chain(['ha' + q, ('hb' + q, dn, .08), ('hc' + q, (-.8, -.6, 0), .07), ('hd' + q, (.15, -1, 0), .05)])
    w.puff(C(fl), [Q(262, 450, .62), Q(262, 560, .86), Q(240, 690, .92)], 52, fw('L'), 13, 24, two=fw('R')); w.puff(C(hl), [Q(600, 450, .55), Q(620, 550, .74), Q(676, 610, .95), Q(645, 690, .92)], 50, hw('L'), 13, 24, two=hw('R'))
    w.puff(C(tail), 1., 0, w.chain(['t1', ('t2', (-.7, -.7, 0), .10), ('t3', (-.4, -.9, 0), .10), ('t4', (-.6, -.8, 0), .10), ('t5', (-1, -.3, 0), .10)]), 15, 28)
    # 翅膀：正面那一張右邊的翅膀，轉平 ➜ 左右各一片
    fr = a[30:440, 760:1260]; wings(w, fr, big(outer(fr) * inpoly([(24, 304), (56, 280), (86, 180), (150, 130), (380, 8), (482, 8), (492, 110), (456, 200), (300, 316), (200, 376), (96, 398), (40, 394), (37, 368), (41, 346), (35, 326)], fr.shape[:2])), (44, 334), (446, 52), Rt, .74, 1.0, (0, .30, .58, .80))
    w.save('tig', lambda h, s, v: np.maximum(np.maximum(sm(226, 250, v) * (1 - sm(.30, .5, s)), win(h, 2.75, 3.6, .15) * sm(.22, .42, s) * sm(175, 235, v)), np.maximum(win(h, 4.7, 6.1, .15), win(h, 0, .95, .15)) * sm(.22, .4, s) * sm(205, 244, v) * .85), 1.35, brow=[round(float(t), 3) for t in br], seat=[round(float(t), 3) for t in st_], L=round(650 * S, 2))
def big(m): n, lb, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); return (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8)
def wings(w, fr, wm, r0, r1, Rt, z, k, at, rise=0., cap=8):  # 一片翅膀的圖（r0 ＝ 根、r1 ＝ 尖）➜ 轉平、左右各一片、四節骨頭；at ＝ 每一節在哪裡（0～1）
    r0, r1 = np.array(r0, float), np.array(r1, float); L0 = np.linalg.norm(r1 - r0); u = (r1 - r0) / L0; v = np.array((-u[1], u[0])); c, _ = cv2.findContours(wm, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); p = c[int(np.argmax([len(q) for q in c]))][:, 0] - r0; q = np.stack([p @ u, p @ v], 1); lo, hi = q.min(0) - 8, q.max(0) + 8; x_, y_ = -lo; L, H = [int(np.ceil(t)) for t in hi - lo]
    A = np.array([[u[0], v[0], r0[0] - u[0] * x_ - v[0] * y_], [u[1], v[1], r0[1] - u[1] * x_ - v[1] * y_]], np.float32); W = lambda im, fl: cv2.warpAffine(im.astype(np.float32), A, (L, H), flags=fl | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE); g = W(fr, cv2.INTER_CUBIC); wm = big((W(wm, cv2.INTER_LINEAR) > .5).astype(np.uint8)); w.tex(g, inner(wm, g, 5), z)
    WX = lambda x, y, z: np.stack(np.broadcast_arrays(Rt[0] - (np.asarray(y, float) - y_) * w.S * k, Rt[1] + np.asarray(z, float) * w.S, Rt[2] + (np.asarray(x, float) - x_) * w.S * k), -1)
    for q, sg in (('L', 1), ('R', -1)):
        for i, s_ in enumerate(at): p = WX(x_ + s_ * L0, y_ + (0, -16, 0, 8)[i], 0); w.bone('w%d%s' % (i + 1, q), 'w%d%s' % (i, q) if i else 'chest', 0, 0, at=p * [1, 1, sg])
    ww = lambda q, sg: w.chain(['w1' + q, ('w2' + q, (0, 0, sg), .14), ('w3' + q, (0, 0, sg), .14), ('w4' + q, (0, 0, sg), .14)]); w.puff(wm, .15, 0, ww('L', 1), 17, 32, X=WX, cap=cap, two=ww('R', -1))
def star(c=0): return lambda h, s, v: np.maximum(sm(212, 246, v) * (1 - sm(.55, .8, s)), np.maximum(win(h, 3.0, 3.75, .2) * sm(.30, .5, s) * sm(150, 215, v), win(h, .45, 1.05, .2) * sm(.2, .4, s) * sm(170, 225, v) * .8))   # 星星、藍色星雲、金色花紋 ＝ 會發光
def cols(m, xs):  # 每一直行：最上面、最下面
    a, b = [], []
    for x in xs: q = np.flatnonzero(m[:, int(np.clip(x, 0, m.shape[1] - 1))]); a.append(q[0] if len(q) else np.nan); b.append(q[-1] + 1 if len(q) else np.nan)
    a, b = np.array(a, float), np.array(b, float); k = ~np.isnan(a); i = np.arange(len(a)); return np.interp(i, i[k], a[k]), np.interp(i, i[k], b[k])
def swh():  # 星空鯨魚（n13.jpg 上面那一排：側面、上面）：身體 ＝ 側面的高、上面的寬；前面的鰭、尾巴 ＝ 上面那一張
    a = rd('n13.jpg'); S = .0075; C = lambda x0, x1, y0, y1: a[y0:y1, x0:x1][:, ::-1].copy(); si = C(80, 1330, 200, 680); tp = C(1366, 2616, 60, 730); sx, sy = lambda x: 1330 - x, lambda y: y - 200; tx, ty = lambda x: 2616 - x, lambda y: y - 60   # 兩張圖轉向右；上面那一張的 x ＝ 側面的 x ＋ 1286
    ms, mt = outer(si), outer(tp); OX, OY, CY = sx(560), sy(284), 397 - 60; w = Cre(1024, 512, S, (OX, OY)); B = lambda k, p, x, y, z=0.: w.bone(k, p, sx(x), sy(y), z); R = lambda L, m: inpoly([(sx(x), sy(y)) for x, y in L], m.shape[:2]) * m; Q = lambda L, m: inpoly([(tx(x), ty(y)) for x, y in L], m.shape[:2]) * m
    B('root', None, 560, 400); B('head', 'root', 400, 400); [B('s%d' % (i + 1), 's%d' % i if i else 'root', x, y) for i, (x, y) in enumerate(((700, 395), (830, 385), (945, 375), (1050, 380)))]; B('fl', 's4', 1136, 402)
    for q, g in (('L', 1), ('R', -1)): B('fa' + q, 'root', 490, 442, 112 * g); B('fb' + q, 'fa' + q, 545, 442, 205 * g); B('ta' + q, 'fl', 1160, 402, 60 * g)
    body = R([(95, 420), (95, 360), (150, 320), (280, 290), (420, 280), (560, 264), (690, 268), (700, 274), (760, 281), (850, 291), (900, 292), (960, 300), (1030, 316), (1090, 340), (1140, 372), (1150, 400), (1130, 424), (1060, 432), (960, 440), (860, 470), (760, 505), (640, 520), (420, 520), (300, 500), (200, 460)], ms); top = Q([(1380, 397), (1400, 340), (1500, 300), (1640, 276), (1720, 274), (1815, 262), (1900, 264), (2000, 270), (2200, 320), (2380, 366), (2420, 380), (2420, 415), (2380, 428), (2200, 474), (2000, 524), (1900, 530), (1815, 530), (1720, 520), (1640, 520), (1500, 492), (1400, 456)], mt)
    # 貼圖：側面（鰭那一塊用旁邊的顏色補）、上面
    fz = R([(436, 402), (540, 402), (560, 440), (640, 470), (700, 640), (600, 640), (480, 540), (430, 470)], np.ones_like(ms)); bk = np.zeros_like(ms); ok = inner(body, si, 7) * (1 - cv2.dilate(fz, ell(9))); y0, y1 = sy(255), sy(530); T1 = w.A.add(cv2.resize(fillup(si, ok)[y0:y1], None, fx=.80, fy=.80, interpolation=cv2.INTER_AREA)); H1, W1 = si.shape[:2]
    u0, u1 = ty(258), ty(536); T2 = w.A.add(cv2.resize(fillup(tp, inner(top, tp, 7))[u0:u1], None, fx=.60, fy=.60, interpolation=cv2.INTER_AREA)); W2 = tp.shape[1]; oxt = tx(560 + 1286)
    xs = np.r_[sx(104) - np.array([0, 5, 14, 28]), np.linspace(sx(104) - 50, sx(1142), 40)]; a0, a1 = cols(body, xs); t0, t1 = cols(top, xs - OX + oxt); sg = lambda v, k: cv2.GaussianBlur(v.astype(np.float32)[None], (0, 0), k)[0]; hh, yc, hw = sg((a1 - a0) / 2, 1.), sg((a1 + a0) / 2, 1.), sg((t1 - t0) / 2, 1.); hh[0] = hw[0] = 3; hh[-1] *= .8; th = np.arange(29) / 28 * 2 * np.pi; sq = lambda v, p: np.sign(v) * np.abs(v) ** p
    P = np.stack([np.stack([np.full(29, (x - OX) * S), (OY - (y - np.cos(th) * h)) * S, sq(np.sin(th), .92) * b * S], -1) for x, y, h, b in zip(xs, yc, hh, hw)]); P = np.concatenate([P[:1].mean(1, keepdims=True).repeat(29, 1), P, P[-1:].mean(1, keepdims=True).repeat(29, 1)])
    uS = lambda x, y, z: w.A.uv(T1, (x / S + OX) / W1, (OY - y / S - y0) / (y1 - y0)); uT = lambda x, y, z: w.A.uv(T2, (x / S + oxt) / W2, (z / S + CY - u0) / (u1 - u0)); f = (-1, 0, 0)
    cb = w.chain(['root', ('s1', f, .45), ('s2', f, .42), ('s3', f, .40), ('s4', f, .34), ('fl', f, .22)]); hd = lambda p: sm(-.5, .5, p[:, 0] - w.J('head')[0])
    def bw(p): h = hd(p); o = {k: v * (1 - h) for k, v in cb(p).items()}; o['head'] = h; return o
    w.loft(P, bw, lambda N: np.where(N[:, 1] > .74, 1, 0), [uS, uT])
    # 背上的小鰭
    df = R([(688, 282), (700, 271), (760, 256), (800, 241), (846, 236), (850, 250), (836, 262), (836, 278), (856, 292), (850, 302), (700, 292)], ms); w.T = (T1, W1, y1 - y0); u_ = w.uv; w.uv = lambda x, y: w.A.uv(T1, np.asarray(x, float) / W1, (np.asarray(y, float) - y0) / (y1 - y0)); w.A.c[T1[1]:T1[1] + 40, T1[0]:T1[0] + T1[2]] = cv2.resize(fillup(si, inner(np.maximum(body, df), si, 5))[y0:y1], None, fx=.80, fy=.80, interpolation=cv2.INTER_AREA)[:40]; w.puff(df, .34, 0, bw, 14, 24)
    # 前面兩片鰭、尾巴兩片（躺平）
    fl = Q([(1722, 300), (1735, 270), (1760, 236), (1776, 186), (1820, 134), (1880, 100), (1930, 84), (1962, 96), (1950, 122), (1920, 160), (1890, 216), (1864, 246), (1820, 262), (1812, 300)], mt); tl = Q([(2376, 396), (2376, 368), (2410, 366), (2436, 346), (2480, 280), (2530, 236), (2580, 214), (2590, 232), (2566, 262), (2556, 300), (2546, 350), (2520, 384), (2500, 400), (2500, 396)], mt); x0, x1, v0, v1 = tx(1966), tx(1718), ty(82), ty(304); X2, X3 = tx(2596), tx(2370)
    for m, (x0, x1, v0, v1), z, hb, wf in ((fl, (tx(1966), tx(1718), ty(82), ty(304)), .49, 442, lambda q, g: w.chain(['fa' + q, ('fb' + q, (0, 0, g), .22)])), (tl, (tx(2596), tx(2370), ty(212), ty(402)), .49, 402, lambda q, g: w.chain(['fl', ('ta' + q, (0, 0, g), .22)]))):
        c = lambda i: i[v0:v1, x0:x1]; k = w.A.add(cv2.resize(fillup(c(tp), inner(c(m), c(tp), 6)), None, fx=z, fy=z, interpolation=cv2.INTER_AREA)); w.uv = lambda x, y, k=k, a_=x1 - x0, b_=v1 - v0: w.A.uv(k, np.asarray(x, float) / a_, np.asarray(y, float) / b_)
        # 上面那一張：上半邊 ＝ z 負的那一邊 ➜ 先做那一邊，再照鏡子
        XX = lambda x, y, z_, x0=x0, v0=v0, hb=hb: np.stack(np.broadcast_arrays((np.asarray(x, float) + x0 - oxt) * S, (OY - sy(hb)) * S + np.asarray(z_, float) * S, (np.asarray(y, float) + v0 - CY) * S), -1); w.puff(c(m), .30, 0, wf('R', -1), 15, 26, X=XX, two=wf('L', 1))
    w.save('swh', star(), 1.2, L=round(1200 * S, 2), tail=[round((sx(1290) - OX) * S, 2), round((OY - sy(402)) * S, 2), 0])
def man():  # 星空魟魚（n13.jpg 下面那一排：上面）
    a = rd('n13.jpg'); S = .0046; im = a[740:1470, 1500:2520][:, ::-1].copy(); m = outer(im); f = lambda x, y: (2520 - x, y - 740); OX, OY = f(1800, 1103); w = Cre(1024, 512, S, (OX, OY)); X = lambda x, y, z: np.stack(np.broadcast_arrays((np.asarray(x, float) - OX) * S, np.asarray(z, float) * S, (np.asarray(y, float) - OY) * S), -1)
    J = lambda k, p, x, y: w.bone(k, p, 0, 0, at=X(*f(x, y), 0)); J('root', None, 1800, 1103); [J('t%d' % (i + 1), 't%d' % i if i else 'root', x, 1103) for i, x in enumerate((2010, 2140, 2270, 2390))]
    for q, g in (('L', 1), ('R', -1)): [J('w%d%s' % (i + 1, q), 'w%d%s' % (i, q) if i else 'root', x, 1103 + g * d) for i, (x, d) in enumerate(((1800, 78), (1845, 160), (1890, 240)))]
    w.tex(im, inner(m, im, 6), .69); h = (1, 0, 0); ct = w.chain(['root', ('t1', (-1, 0, 0), .22), ('t2', (-1, 0, 0), .24), ('t3', (-1, 0, 0), .24), ('t4', (-1, 0, 0), .24)]); cl, cr = w.chain(['root', ('w1L', (0, 0, 1), .20), ('w2L', (0, 0, 1), .20), ('w3L', (0, 0, 1), .20)]), w.chain(['root', ('w1R', (0, 0, -1), .20), ('w2R', (0, 0, -1), .20), ('w3R', (0, 0, -1), .20)])
    def wf(P):
        o = {}; k = P[:, 2] > 0
        for c, g in ((cl, k), (cr, ~k)):
            for n, v in c(P).items(): o[n] = o.get(n, 0) + v * g
        r = o.pop('root')
        for n, v in ct(P).items(): o[n] = o.get(n, 0) + v * r
        return o
    yy, xx = np.mgrid[0:m.shape[0], 0:m.shape[1]]; w.puff(m, [(OX, OY, .36), (f(1650, 1103)[0], OY, .42), (f(1900, 850)[0], 110, .10), (f(1900, 1350)[0], 610, .10), (f(1850, 960)[0], 220, .20), (f(1850, 1240)[0], 500, .20), (f(2300, 1103)[0], OY, 1.)], 0, wf, 20, 34, X=X, cap=40)
    w.save('man', star(), 1.2, L=round(950 * S, 2))
def win(h, a, b, e): return sm(a - e, a + e, h) * (1 - sm(b - e, b + e, h))
if __name__ == '__main__':
    for n in sys.argv[3:]: globals()[n]()
