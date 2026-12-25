# world1/_prop.py — 把老師的圖（劍、寶物、小怪…）做成立體的東西：形狀 .bin ＋ 顏色 c.webp ＋ 金屬／亮度／發光 m.webp
#   python world1/_prop.py 圖的資料夾 輸出資料夾 名字…       單位 ＝ 公尺；x 右、y 上、z 朝鏡頭
import sys, os, json, struct, numpy as np, cv2
SRC, OUT = sys.argv[1], sys.argv[2]
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a + (1e-9 if a == b else 0)), 0, 1))
def rd(f): return cv2.cvtColor(cv2.imread(os.path.join(SRC, f)), cv2.COLOR_BGR2RGB).astype(np.float32)
def cut(a, tol=16, it=2):  # 淺灰色的背景 ➜ 0（從邊邊往裡面找，中間同顏色的小洞也算背景）
    h, w = a.shape[:2]; bg = np.median(np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)]), 0); s = cv2.GaussianBlur(a, (0, 0), 1.0); d = np.abs(s - bg).max(2); sat = s.max(2) - s.min(2); b = ((d < tol * 1.6) & (sat < 14)).astype(np.uint8)
    n, lb, st, _ = cv2.connectedComponentsWithStats(b, connectivity=4); ed = set(np.unique(np.concatenate([lb[0], lb[-1], lb[:, 0], lb[:, -1]]))); keep = [i for i in range(1, n) if i in ed or st[i, 4] > 260]; m = 1 - np.isin(lb, keep).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); n, lb, st, _ = cv2.connectedComponentsWithStats(m); return np.isin(lb, [i for i in range(1, n) if st[i, 4] > 1500]).astype(np.uint8)
def fillup(c, ok):  # 沒有的地方：旁邊的顏色慢慢補（貼圖邊邊不會有灰色）
    ok = ok.astype(np.float32); o = c * ok[..., None]; w = ok.copy()
    for s in (1.5, 3, 6, 12, 24, 48):
        cb = cv2.GaussianBlur(c * ok[..., None], (0, 0), s); wb = cv2.GaussianBlur(ok, (0, 0), s); f = (w < .5) & (wb > .01); o[f] = cb[f] / wb[f][:, None]; w[f] = 1
    return o
def gold(im):
    a = cv2.GaussianBlur(im.astype(np.float32), (0, 0), 1.2); r, g, b = a[..., 0], a[..., 1], a[..., 2]; mx, mn = a.max(2), a.min(2); d = np.maximum(mx - mn, 1e-3); h = np.where(mx == r, (g - b) / d, 9.); return (sm(.18, .34, d / np.maximum(mx, 1)) * sm(48, 96, mx) * sm(.30, .42, h) * (1 - sm(1.02, 1.2, h))).astype(np.float32)
def blue(im, a=.10, b=.34): q = cv2.GaussianBlur(im.astype(np.float32), (0, 0), .8); return sm(a, b, (q[..., 2] - q[..., 0]) / 255.) * sm(90, 190, q[..., 2])
class Mesh:
    def __init__(s): s.T = []; s.n = 0; s.g = 0; s.pt = []
    def part(s, k, piv=(0, 0, 0)): s.pt.append((k, piv, len(s.T)))  # 從這裡開始是另外一塊（會動的）
    def tri(s, P, UV, F, g=None): s.T.append((np.asarray(P, float), np.asarray(UV, float), np.asarray(F, int), s.g if g is None else g)); s.g += 1
    def grid(s, P, U, V, flip=False):
        r, c = P.shape[:2]; i = np.arange(r * c).reshape(r, c); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, d, b], 1), np.stack([b, d, e], 1)]); s.tri(P.reshape(-1, 3), np.stack([U.ravel(), V.ravel()], 1), F[:, ::-1] if flip else F)
    def done(s, crease=38):
        P = np.concatenate([t[0] for t in s.T]); U = np.concatenate([t[1] for t in s.T]); b = 0; F = []
        for t in s.T: F.append(t[2] + b); b += len(t[0])
        pid = np.concatenate([np.full(len(f), sum(1 for q in s.pt if q[2] <= i)) for i, f in enumerate(F)]); F = np.concatenate(F); n = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); l = np.linalg.norm(n, axis=1); k = l > 1e-12; F, n, l = F[k], n[k], l[k]; s.pid = pid[k]; fn = n / l[:, None]
        _, id_ = np.unique(np.round(P * 40000).astype(np.int64), axis=0, return_inverse=True); id_ = id_.ravel(); C = F.ravel(); fid = np.repeat(np.arange(len(F)), 3); order = np.argsort(id_[C], kind='stable'); N = np.zeros((len(C), 3)); cs = np.cos(np.radians(crease)); q = id_[C][order]; st = np.r_[0, np.flatnonzero(np.diff(q)) + 1, len(q)]
        for a, e in zip(st[:-1], st[1:]):
            ix = order[a:e]; f = fid[ix]; m = fn[f] @ fn[f].T > cs; N[ix] = (m[..., None] * (fn[f] * l[f][:, None])[None]).sum(1)
        N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); key = np.concatenate([np.round(P[C] * 40000), np.round(U[C] * 8192), np.round(N * 40)], 1).astype(np.int64); _, i0, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); return P[C][i0], U[C][i0], N[i0], inv.reshape(-1, 3)
def save(name, M, W, H, col, mat, hd=None, q=88, crease=38):
    P, U, N, F = M.done(crease); assert len(P) < 65536; lo, hi = P.min(0), P.max(0); sz = np.maximum(hi - lo, 1e-6); n, t = len(P), len(F); o = 0; body = [np.round((P - lo) / sz * 65535).astype('<u2').tobytes(), np.round(np.clip(U, 0, 1) * 65535).astype('<u2').tobytes(), np.concatenate([np.round(N * 127), np.zeros((n, 1))], 1).astype('i1').tobytes(), F.astype('<u2').tobytes()]
    h = dict(n=n, t=t, **({} if not M.pt else dict(parts=[dict(k=q[0], p=[round(float(v), 4) for v in q[1]], o=int(np.flatnonzero(M.pid == i + 1)[0]) * 3, n=int((M.pid == i + 1).sum()) * 3) for i, q in enumerate(M.pt)])), lo=[round(float(x), 5) for x in lo], sz=[round(float(x), 5) for x in sz]); h.update(hd or {}); j = json.dumps(h, separators=(',', ':')).encode(); j += b' ' * ((4 - (len(j) + 4) % 4) % 4); open(os.path.join(OUT, name + '.bin'), 'wb').write(struct.pack('<I', len(j)) + j + b''.join(body))
    for k, a in (('c', col), ('m', mat)): cv2.imwrite(os.path.join(OUT, name + k + '.webp'), cv2.cvtColor(np.clip(a, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, q if k == 'c' else 80])
    print(name, '頂點', n, '面', t, {k: os.path.getsize(os.path.join(OUT, name + k)) // 1024 for k in ('.bin', 'c.webp', 'm.webp')}, 'KB')
def resamp(P, d):  # 一圈點 ➜ 兩點距離不超過 d
    o = []
    for i in range(len(P)):
        a, b = P[i], P[(i + 1) % len(P)]; n = max(1, int(np.ceil(np.linalg.norm(b - a) / d))); o += [a + (b - a) * k / n for k in range(n)]
    return np.array(o)
def loops(m, eps=1.4, d=26, amin=60):  # 外框＋洞
    c, hr = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); L = []
    for p, h in zip(c, hr[0]):
        if cv2.contourArea(p) < amin: continue
        q = cv2.approxPolyDP(p, eps, True)[:, 0].astype(float) + .5
        if len(q) >= 3: L.append((resamp(q, d), h[3] >= 0))
    return L
def relief(M, m, pts, Hf, X, uv, d=26, eps=1.4, wall=None, back=True):
    """m ＝ 遮罩；pts ＝ [(x,y)…] 裡面的點；Hf(x,y) ➜ 高度（像素）；wall(x,y) ➜ 邊邊的厚度；X(x,y,z) ➜ 公尺；uv(x,y)"""
    L = loops(m, eps, d); C = np.concatenate([l[0] for l in L]); A = np.concatenate([C, np.asarray(pts, float).reshape(-1, 2)]); hh, ww = m.shape; ins = cv2.erode(m, np.ones((3, 3), np.uint8)); k = np.ones(len(A), bool); q = A[len(C):]; k[len(C):] = ins[np.clip(q[:, 1].astype(int), 0, hh - 1), np.clip(q[:, 0].astype(int), 0, ww - 1)] > 0; A = A[k]; _, u = np.unique(np.round(A * 2), axis=0, return_index=True); A = A[np.sort(u)]
    # 太靠近邊框的點不要
    S = cv2.Subdiv2D((-10, -10, ww + 20, hh + 20)); key = {}
    for i, p in enumerate(A): S.insert((float(p[0]), float(p[1]))); key[(round(float(np.float32(p[0])), 3), round(float(np.float32(p[1])), 3))] = i
    F = []; md = cv2.dilate(m, np.ones((3, 3), np.uint8)); T_ = S.getTriangleList(); b = np.array([[1 / 3, 1 / 3, 1 / 3], [.6, .2, .2], [.2, .6, .2], [.2, .2, .6], [.46, .46, .08], [.08, .46, .46], [.46, .08, .46]])
    for t in T_:
        i = [key.get((round(float(t[j]), 3), round(float(t[j + 1]), 3))) for j in (0, 2, 4)]
        if None in i: continue
        p = b @ A[i]; v = md[np.clip(p[:, 1].astype(int), 0, hh - 1), np.clip(p[:, 0].astype(int), 0, ww - 1)]
        if m[int(np.clip(p[0, 1], 0, hh - 1)), int(np.clip(p[0, 0], 0, ww - 1))] and v.mean() > .8: F.append(i)
    F = np.array(F); a = A[F]; ar = (a[:, 1, 0] - a[:, 0, 0]) * (a[:, 2, 1] - a[:, 0, 1]) - (a[:, 2, 0] - a[:, 0, 0]) * (a[:, 1, 1] - a[:, 0, 1]); F[ar > 0] = F[ar > 0][:, ::-1]; F = F[np.abs(ar) > .5]; nb = len(np.unique(np.round(C * 2), axis=0)); Z = Hf(A[:, 0], A[:, 1]); U = uv(A[:, 0], A[:, 1])
    W = (lambda x, y: np.full(len(x), 1.)) if wall is None else wall; e = np.zeros(len(A), bool); e[:] = [(round(x * 2), round(y * 2)) in SC for SC in [set(map(tuple, np.round(C * 2).astype(int)))] for x, y in A]; Z = np.where(e, W(A[:, 0], A[:, 1]), Z)
    M.tri(X(A[:, 0], A[:, 1], Z), U, F)
    if back: M.tri(X(A[:, 0], A[:, 1], -Z), U, F[:, ::-1])
    for l, hole in L:  # 旁邊的厚度
        q = np.concatenate([l, l[:1]]); w = W(q[:, 0], q[:, 1]); u = uv(q[:, 0], q[:, 1]); P = np.stack([X(q[:, 0], q[:, 1], w), X(q[:, 0], q[:, 1], -w)]); M.grid(P, np.stack([u[:, 0], u[:, 0]]), np.stack([u[:, 1], u[:, 1]]), flip=False)
    return A, F
def line(P, d=16, close=False):  # 折線 ➜ 每 d 一點
    P = np.asarray(P, float); o = []
    for i in range(len(P) - (0 if close else 1)):
        a, b = P[i], P[(i + 1) % len(P)]; n = max(1, int(np.ceil(np.linalg.norm(b - a) / d))); o += [a + (b - a) * k / n for k in range(n)]
    if not close: o.append(P[-1])
    return np.array(o)
circ = lambda x, y, r, n=28: np.stack([x + r * np.cos(np.arange(n) / n * 2 * np.pi), y + r * np.sin(np.arange(n) / n * 2 * np.pi)], 1)
inpoly = lambda P, sh: cv2.fillPoly(np.zeros(sh, np.uint8), [np.round(np.asarray(P)).astype(np.int32)], 1)
def lathe(M, m, x0, ys, X, uv, n=14, kz=1.):  # 圓的東西（握把、沙漏）：每一列照圖的寬度轉一圈
    rows, us = [], []
    for y in ys:
        r = np.flatnonzero(m[int(np.clip(y, 0, m.shape[0] - 1))]); a, b = (r[0], r[-1] + 1) if len(r) else (x0, x0); c, w = (a + b) / 2, (b - a) / 2; t = np.arange(n + 1) / n * 2 * np.pi; x = c + np.sin(t) * w; rows.append(X(x, np.full(n + 1, float(y)), np.cos(t) * w * kz)); us.append(uv(c + np.sin(t) * (w - 1.2), np.full(n + 1, float(y))))
    M.grid(np.stack(rows), np.stack([u[:, 0] for u in us]), np.stack([u[:, 1] for u in us])); return rows
def sword():
    a = rd('sword_m.png')[80:2680, 120:930]; m = cut(a); K = 1 / .56; f = lambda P: np.asarray(P, float) * K - np.array([120., 80.]); hh, ww = m.shape; Yg = 1066 * K - 80; cx = 294.2 * K - 120
    S = .0008; HY = 2095 - 80.; X = lambda x, y, z: np.stack([(np.asarray(x) - cx) * S, (HY - np.asarray(y)) * S, np.asarray(z) * S], -1)
    top = m.copy(); top[int(Yg):] = 0; both = lambda R: [(294.2 + x, y) for x, y in R] + [(294.2 - x, y) for x, y in R[::-1]]
    pan = f(both([(0, 121), (35, 165), (58, 206), (76, 262), (76.5, 282), (70.8, 326), (70.8, 760), (77, 812), (88.5, 868), (77, 900), (60, 935)])); ch = f(both([(0, 281), (13.6, 299), (13.6, 560), (27.6, 580), (27.6, 812), (15, 830), (15, 866)])); pl = [f([(294.2 + s * x, y) for x, y in ((36, 718), (47, 716), (47, 812), (52, 836), (50, 905), (17, 905), (17, 834), (30, 814), (30, 748))]) for s in (1, -1)]; sp = f([(293.5, 858), (316, 895), (309, 930), (278, 930), (271, 895)]); H = f([(293, 983)])[0]
    sh = (hh, ww); ds = cv2.distanceTransform(top, cv2.DIST_L2, 5); pm_ = inpoly(pan, sh); dp = cv2.distanceTransform(1 - pm_, cv2.DIST_L2, 5); di = cv2.distanceTransform(pm_, cv2.DIST_L2, 5); Z = np.where(pm_ > 0, 27 + 11 * np.clip(di / 3, 0, 1), 27 * ds / np.maximum(ds + dp, 1)); st = lambda P, h, r=2.5: np.where((q := cv2.distanceTransform(inpoly(P, sh), cv2.DIST_L2, 5)) > 0, np.maximum(Z, Z + (h - Z) * np.clip(q / r, 0, 1)), Z)
    q = cv2.distanceTransform(inpoly(ch, sh), cv2.DIST_L2, 5); Z = np.where(q > 0, Z + (24 - Z) * np.clip(q / 3, 0, 1), Z)
    for p in pl: Z = st(p, 50)
    YY, XX = np.mgrid[0:hh, 0:ww]; gd = YY > f([(0, 935)])[0, 1]; Z = np.where(gd & (pm_ == 0), 24, Z); P = [line(pan, 22, True), line(ch, 20, True)] + [line(p, 18, True) for p in pl]
    for x, y, r, h in ((195, 950, 38, 32), (393, 950, 38, 32), (218, 1038, 28, 32), (368, 1038, 28, 32), (150, 994, 24, 32), (437, 994, 24, 32), (212, 982, 38, 46), (377, 982, 38, 46), (293, 983, 82, 58)): c = circ(*f([(x, y)])[0], r * K, 22); Z = st(c, h); P += [c, circ(*f([(x, y)])[0], r * K - 3, 22)]
    Z = st(sp, 70); P += [line(sp, 16, True)]
    for r, h in ((56, 78), (34, 90)): Z = st(circ(*H, r * K, 40), h); P += [circ(*H, r * K, 30), circ(*H, r * K - 3, 30)]
    R = np.hypot(XX - H[0], YY - H[1]) / (30 * K); Z = np.where(R < 1, 90 + 24 * np.sqrt(np.clip(1 - R * R, 0, 1)), Z); P += [circ(*H, 30 * K * k, n) for k, n in ((1, 22), (.8, 16), (.5, 10))] + [H[None]]
    for q in (pan, ch, *pl, sp): c = q.mean(0); mk = inpoly(q, sh); mk = cv2.erode(mk, np.ones((7, 7), np.uint8)); cc, _ = cv2.findContours(mk, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); P += [resamp(cv2.approxPolyDP(cc[0], 1.2, True)[:, 0].astype(float), 24)]
    gx, gy = np.meshgrid(np.arange(20, ww, 46), np.arange(20, Yg, 60)); P += [np.stack([gx.ravel(), gy.ravel()], 1)]; Zs = cv2.GaussianBlur(Z.astype(np.float32), (0, 0), .6); Hf = lambda x, y: Zs[np.clip(np.round(y).astype(int), 0, hh - 1), np.clip(np.round(x).astype(int), 0, ww - 1)]
    z = .55; W, Ht = 512, 1024; y1 = int(Yg) + 6; T1 = cv2.resize(fillup(a, cv2.erode(m, np.ones((5, 5), np.uint8))), None, fx=z, fy=z, interpolation=cv2.INTER_AREA); col = np.zeros((Ht, W, 3), np.float32) + 60; ha = int(y1 * z); col[:ha, :T1.shape[1]] = T1[:ha, :W]; gx0 = int(cx) - 62; g = fillup(a, cv2.erode(m, np.ones((5, 5), np.uint8)))[y1 - 6:, gx0:gx0 + 124]; gm = m[y1 - 6:, gx0:gx0 + 124]
    bgc = (cv2.GaussianBlur(g, (0, 0), 1.5).min(2) > 150) & (g.max(2) - g.min(2) < 40); g[bgc] = g[bgc] * np.array([.42, .66, .92], np.float32); G = cv2.resize(g, None, fx=z, fy=z, interpolation=cv2.INTER_AREA); ox = W - G.shape[1]; oy = Ht - G.shape[0]
    uv1 = lambda x, y: np.stack([np.clip(np.asarray(x) * z, 1, W - 1) / W, np.clip(np.asarray(y) * z, 1, ha - 1) / Ht], -1); M = Mesh(); relief(M, top, np.concatenate(P), Hf, X, uv1, d=30, wall=lambda x, y: np.where(np.asarray(y) > f([(0, 912)])[0, 1], 18., 1.2))
    print('劍身貼圖', T1.shape, G.shape, 'ox', ox); col[oy:, ox:] = G; uv2 = lambda x, y: np.stack([(ox + (np.asarray(x) - gx0) * z) / W, (oy + (np.asarray(y) - (y1 - 6)) * z) / Ht], -1)
    ys = np.unique(np.concatenate([np.linspace(Yg - 8, hh - 1, 40)] + [np.array(v) * K - 80 for v in ((1066, 1072, 1084, 1090, 1202, 1209, 1226, 1232, 1354, 1358, 1370, 1384, 1474, 1484),)])); my = np.flatnonzero(m[:, int(cx)])[-1]; ys = np.append(ys[ys < my - 3], my - 1.); lathe(M, m, cx, ys, X, uv2, 14); r = lathe(Mesh(), m, cx, [my - 1.], X, uv2, 14)[0]; c = r.mean(0); M.tri(np.concatenate([r, c[None]]), np.concatenate([uv2(np.full(15, cx), np.full(15, my - 6.)), uv2([cx], [my - 8.])]), [[i, 15, i + 1] for i in range(14)])
    go = gold(col); bl = blue(col); mat = np.zeros_like(col); mat[..., 0] = go * 235; mat[..., 1] = np.maximum(60, np.maximum(go * 190, bl * 230)); mat[..., 2] = np.clip(bl * (.35 + .9 * sm(150, 235, col[..., 1])), 0, 1) * 200; col = col + (col * np.array([1.08, 1.08, 1.05]) - col) * go[..., None]
    save('sw24', M, W, Ht, col, mat, dict(tip=[0, float(HY - 95 + 80) * S], bs=[0, float(HY - 1640 + 80) * S]), 90)
def mats(col, glow=None, kb=1.):  # 顏色 ➜ 金屬、亮度、發光
    go = gold(col); bl = blue(col) if glow is None else glow; m = np.zeros_like(col); m[..., 0] = go * 235; m[..., 1] = np.maximum(70, np.maximum(go * 190, bl * 230)); m[..., 2] = np.clip(bl * kb, 0, 1) * 200; return m
def prep(a, m, z, e=3): return cv2.resize(fillup(a, cv2.erode(m, np.ones((e, e), np.uint8))), None, fx=z, fy=z, interpolation=cv2.INTER_AREA)
def rings(cx, cy, L): return [circ(cx, cy, r, n) for r, n in L]
def coin():  # 時光星幣：兩面都是圖，中間的星星凸出來
    a = rd('props.png')[70:704, 1950:2584]; m = cut(a); m = np.maximum(m, inpoly(circ(317, 316, 270, 80), m.shape)); cx, cy = 317., 316.; R = 297.; S = .42 / R; X = lambda x, y, z: np.stack([(np.asarray(x) - cx) * S, (cy - np.asarray(y)) * S, np.asarray(z) * S], -1); YY, XX = np.mgrid[0:634, 0:634]; r = np.hypot(XX - cx, YY - cy); th = np.arctan2(YY - cy, XX - cx)
    Z = np.interp(r, [0, 24, 30, 90, 108, 150, 158, 178, 186, 240, 250, 262, 300], [44, 44, 34, 26, 24, 30, 36, 36, 22, 22, 32, 32, 24]); star = (r < 160 / (1e-6 + np.abs(np.cos(((th / (np.pi / 4) + .5) % 1 - .5) * np.pi / 4)) + 5.2 * np.abs(np.sin(((th / (np.pi / 4) + .5) % 1 - .5) * np.pi / 4)))); Z = np.where(star, np.maximum(Z, 44 - r * .08), Z)
    M = Mesh(); W = 288; z = W / 634; uv = lambda x, y: np.stack([np.clip(np.asarray(x) * z, 1, W - 1) / W, np.clip(np.asarray(y) * z, 1, W - 1) / W], -1); P = rings(cx, cy, [(262, 40), (250, 40), (186, 32), (178, 32), (158, 28), (150, 24), (108, 20), (60, 16), (26, 12)]) + [np.array([[cx, cy]])]; P += [np.array([[cx + np.cos(k * np.pi / 4) * q, cy + np.sin(k * np.pi / 4) * q]]) for k in range(8) for q in ((155, 110) if k % 2 == 0 else (92,))]
    relief(M, m, np.concatenate(P), lambda x, y: Z[np.clip(np.asarray(y).astype(int), 0, 633), np.clip(np.asarray(x).astype(int), 0, 633)], X, uv, d=60, eps=3.2, wall=lambda x, y: np.full(np.shape(x), 20.)); col = prep(a, m, z)[:W, :W]; save('coin', M, W, W, col, mats(col), None, 88, 40)
def gate():  # 星門：外圈大齒輪（會轉）＋中間的漩渦（另外一張圖）
    a = rd('props.png')[826:1470, 1946:2590]; m = cut(a); cx, cy = 321., 321.; YY, XX = np.mgrid[0:644, 0:644]; r = np.hypot(XX - cx, YY - cy); R = 308.; S = 3.32 / R; X = lambda x, y, z: np.stack([(np.asarray(x) - cx) * S, (cy - np.asarray(y)) * S, np.asarray(z) * S], -1); m = np.maximum(m, (r < 275).astype(np.uint8)); full = m.copy(); m[r < 180] = 0
    br = np.zeros_like(r); lum = cv2.GaussianBlur(gold(a), (0, 0), 1.5)
    Z = np.interp(r, [170, 184, 190, 204, 212, 268, 276, 288, 300, 312], [10, 16, 26, 26, 14, 14, 28, 28, 18, 14]); Z = Z + 7 * lum * ((r > 208) & (r < 272)); th = np.arctan2(YY - cy, XX - cx)
    for k in range(8): d = np.abs((th - k * np.pi / 4 + np.pi) % (2 * np.pi) - np.pi) * r; Z = np.where((d < (26 if k % 2 == 0 else 15)) & (r > 178) & (r < (290 if k % 2 == 0 else 276)), np.maximum(Z, 34), Z)
    for k in range(4): x, y = cx + 252 * np.cos(k * np.pi / 2), cy + 252 * np.sin(k * np.pi / 2); d = np.hypot(XX - x, YY - y); Z = np.where(d < 30, np.maximum(Z, 44), Z)
    Z = cv2.GaussianBlur(Z.astype(np.float32), (0, 0), 1.2); M = Mesh(); W = 512; z = W / 644; uv = lambda x, y: np.stack([np.clip(np.asarray(x) * z, 1, W - 1) / W, np.clip(np.asarray(y) * z, 1, W - 1) / W], -1); P = rings(cx, cy, [(290, 72), (276, 72), (268, 72), (240, 64), (212, 60), (204, 60), (190, 56)])
    for k in range(8): c = k * np.pi / 4; P += [np.array([[cx + np.cos(c) * q - np.sin(c) * s, cy + np.sin(c) * q + np.cos(c) * s] for q in (184, 200, 225, 252, 278) for s in ((-29, -25, 0, 25, 29) if k % 2 == 0 else (-17, -13, 0, 13, 17))])]
    relief(M, m, np.concatenate(P), lambda x, y: Z[np.clip(np.asarray(y).astype(int), 0, 643), np.clip(np.asarray(x).astype(int), 0, 643)], X, uv, d=30, eps=1.6, wall=lambda x, y: np.where(np.hypot(np.asarray(x) - cx, np.asarray(y) - cy) < 200, 10., 15.)); col = prep(a, m, z)[:W, :W]; save('gate', M, W, W, col, mats(col), dict(r=float(181 * S)), 90, 40)
    # 漩渦：半徑 181 的圓，外圈往外補一點
    q = 256; u, v = np.meshgrid((np.arange(q) + .5) / q * 2 - 1, (np.arange(q) + .5) / q * 2 - 1); rr = np.hypot(u, v); k = np.minimum(1, .955 / np.maximum(rr, 1e-6)); s = cv2.remap(cv2.GaussianBlur(a, (0, 0), .7), (cx + u * k * 181).astype(np.float32), (cy + v * k * 181).astype(np.float32), cv2.INTER_LINEAR); gd = (gold(s) > .25).astype(np.uint8); gd = cv2.dilate(gd, np.ones((7, 7), np.uint8)); s = fillup(s, 1 - gd); cv2.imwrite(os.path.join(OUT, 'swirl.webp'), cv2.cvtColor(np.clip(s, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, 88]); print('swirl', os.path.getsize(os.path.join(OUT, 'swirl.webp')) // 1024, 'KB')
K7 = 1 / .7
def crop7(f, x0, x1, y0, y1): a = rd(f); return a[int(y0 * K7):int(y1 * K7), int(x0 * K7):int(x1 * K7)], (lambda P: (np.asarray(P, float) - [x0, y0]) * K7)
class Atl:  # 幾塊圖排進一張
    def __init__(s, W, H): s.W, s.H, s.c, s.x, s.y, s.h, s.g = W, H, np.zeros((H, W, 3), np.float32) + 40, 2, 2, 0, np.zeros((H, W), np.float32)
    def add(s, im, glow=None):
        h, w = im.shape[:2]
        if s.x + w + 2 > s.W: s.x, s.y, s.h = 2, s.y + s.h + 4, 0
        assert s.y + h + 2 <= s.H, (s.y, h, s.H); x, y = s.x, s.y; s.x += w + 4; s.h = max(s.h, h); p = 2; e = cv2.copyMakeBorder(im, p, p, p, p, cv2.BORDER_REPLICATE); s.c[y - p:y + h + p, x - p:x + w + p] = e
        if glow is not None: s.g[y:y + h, x:x + w] = glow
        return (x, y, w, h)
    def uv(s, r, u, v): x, y, w, h = r; return np.stack([(x + .5 + np.clip(u, 0, 1) * (w - 1)) / s.W, (y + .5 + np.clip(v, 0, 1) * (h - 1)) / s.H], -1)
def pinkglow(c): q = cv2.GaussianBlur(c, (0, 0), .7); r, g, b = q[..., 0], q[..., 1], q[..., 2]; return (sm(40, 95, np.minimum(r, b * 1.35) - g) * sm(110, 190, r)).astype(np.float32)
def bug():  # 機械甲蟲：身體 ＝ 照側面和正面量的一圈一圈；頭和角、六隻腳 ＝ 側面剪下來有厚度（面向 -x）
    a, f = crop7('enemies.png', 670, 1245, 85, 505); F, ff = crop7('enemies.png', 50, 612, 85, 505); B, fb = crop7('enemies.png', 1294, 1856, 85, 505); m = cut(a); sh = m.shape; S = 1.16 / 362 * .7; X0, Y0 = f([(985, 492)])[0]; X = lambda x, y, z: np.stack([(np.asarray(x) - X0) * S, (Y0 - np.asarray(y)) * S, np.asarray(z) * S], -1)
    body = [(838, 200), (846, 176), (866, 155), (904, 131), (917, 141), (925, 144), (962, 133), (1040, 128), (1062, 136), (1144, 182), (1200, 256), (1204, 336), (1186, 366), (1120, 394), (1060, 402), (960, 405), (905, 398), (862, 368), (836, 336), (822, 300), (818, 240)]
    legs = dict(a=([(930, 343), (924, 402), (893, 428), (868, 416), (843, 398), (838, 442), (808, 496), (732, 496), (732, 464), (770, 440), (788, 395), (800, 345), (835, 338), (868, 362), (898, 346)], (906, 376)), b=([(968, 346), (1014, 343), (1018, 440), (1014, 499), (981, 499), (970, 440)], (990, 372)), c=([(1036, 352), (1062, 352), (1082, 374), (1120, 338), (1166, 343), (1197, 440), (1234, 466), (1234, 492), (1158, 492), (1148, 455), (1118, 402), (1084, 428), (1054, 418), (1038, 385)], (1052, 376)))
    A = Atl(512, 512); z = .46; bm = inpoly(f(body), sh); lm = {k: inpoly(f(q[0]), sh) * m for k, q in legs.items()}; hm = m * (1 - bm); n, lb, st, _ = cv2.connectedComponentsWithStats(hm * (1 - cv2.dilate(sum(lm.values()).astype(np.uint8), np.ones((3, 3), np.uint8)))); hx = [i for i in range(1, n) if st[i, 4] > 900 and st[i, 0] + st[i, 2] / 2 < f([(860, 0)])[0, 0]]; hm = np.isin(lb, hx).astype(np.uint8); jn = inpoly(f([(770, 236), (845, 170), (870, 300), (850, 350), (780, 345)]), sh) * m; hm = np.maximum(hm, jn)
    # 身體
    L_ = np.maximum.reduce([cv2.dilate(q, np.ones((5, 5), np.uint8)) for q in lm.values()]); okS = cv2.erode(bm * m, np.ones((5, 5), np.uint8)) * (1 - L_); CS = fillup(a, okS); mF, mB = cut(F), cut(B); CF_, CB_ = fillup(F, cv2.erode(mF, np.ones((5, 5), np.uint8))), fillup(B, cv2.erode(mB, np.ones((5, 5), np.uint8)))
    ry = np.linspace(129.5, 403.5, 200); Yp = f(np.stack([np.zeros(200), ry], 1))[:, 1]; xl, xr = [], []
    for y in Yp: q = np.flatnonzero(bm[int(np.clip(y, 0, sh[0] - 1))]); xl.append(q[0] if len(q) else np.nan); xr.append(q[-1] + 1 if len(q) else np.nan)
    xl, xr = np.array(xl, float), np.array(xr, float); ok = ~np.isnan(xl); g9 = lambda v: np.convolve(np.pad(v, 6, mode='edge'), np.hanning(15)[1:-1] / np.hanning(15).sum(), 'valid'); xl, xr = g9(np.interp(ry, ry[ok], xl[ok])), g9(np.interp(ry, ry[ok], xr[ok])); wz = lambda y: np.interp(y, [128, 131, 136, 150, 180, 220, 260, 292, 300, 320, 350, 380, 396, 405], [8, 38, 62, 90, 124, 143, 151, 154, 134, 118, 112, 96, 66, 20]) * K7
    def at(psi, y): l, r_ = np.interp(y, ry, xl), np.interp(y, ry, xr); s, c = np.sin(psi), np.cos(psi); e = 2 / 2.3; return (l + r_) / 2 + (r_ - l) / 2 * np.sign(s) * np.abs(s) ** e, f(np.stack([np.zeros(y.size), y.ravel()], 1))[:, 1].reshape(y.shape), wz(y) * np.maximum(c, 0) ** e
    tw, th = 300, 230; V, U = np.meshgrid((np.arange(th) + .5) / th, (np.arange(tw) + .5) / tw, indexing='ij'); yy = 129 + 275 * V; ps = (U - .5) * np.pi; x, y, zz = at(ps, yy); P = np.stack([x, y, zz], -1); N = np.cross(np.gradient(P, axis=1), np.gradient(P, axis=0)); N /= np.maximum(np.linalg.norm(N, axis=-1, keepdims=True), 1e-9); N *= np.sign((N[..., 2]).mean()); wS = np.clip(N[..., 2], 0, 1) ** 2 + .02; wF = np.clip(-N[..., 0], 0, 1) ** 2.4 * (ps < 0); wB = np.clip(N[..., 0], 0, 1) ** 2.4 * (ps > 0); T_ = lambda im, x, y: cv2.remap(cv2.GaussianBlur(im, (0, 0), 1.0), x.astype(np.float32), y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    cF, cB = ff([(331, 0)])[0, 0], fb([(1574, 0)])[0, 0]; sc = .985; q = T_(CS, x, y) * wS[..., None] + T_(CF_, cF + zz * sc, y) * wF[..., None] + T_(CB_, cB + zz * sc, y) * wB[..., None]; q /= (wS + wF + wB)[..., None]; rb = A.add(q.astype(np.float32)); M = Mesh(); M.part('body'); vy = 129 + 275 * np.array([0, .012, .035, .08, .15, .24, .34, .45, .56, .60, .64, .72, .82, .90, .96, 1.]); Vy, Ps = np.meshgrid(vy, np.linspace(-np.pi / 2, np.pi / 2, 21), indexing='ij'); x, y, zz = at(Ps, Vy); uv = A.uv(rb, Ps / np.pi + .5, (Vy - 129) / 275)
    for q in (0, -1): x[q] = x[q].mean(); zz[q] = 0; y[q] += (-2 if q == 0 else 3) * K7
    for sg in (1, -1): M.grid(X(x, y, zz * sg), uv[..., 0], uv[..., 1], flip=sg < 0)
    def piece(k, mk, piv, H, wall, d=26, eps=1.8, grid=26, dz=0.):
        yy, xx = np.nonzero(mk); x0, x1, y0, y1 = xx.min() - 2, xx.max() + 3, yy.min() - 2, yy.max() + 3; x0, y0 = max(x0, 0), max(y0, 0); r = A.add(prep(a[y0:y1, x0:x1], mk[y0:y1, x0:x1], z)); gx, gy = np.meshgrid(np.arange(x0, x1, grid), np.arange(y0, y1, grid)); p = f([piv])[0]; M.part(k, X(p[0], p[1], 0.)); pm_ = np.stack([gx.ravel(), gy.ravel()], 1); relief(M, mk, pm_, H, X, lambda x, y: A.uv(r, (np.asarray(x) - x0) / (x1 - x0), (np.asarray(y) - y0) / (y1 - y0)), d=d, eps=eps, wall=wall)
    dt = cv2.distanceTransform(hm, cv2.DIST_L2, 5); hh = cv2.GaussianBlur(np.minimum(1.25 * np.sqrt(np.maximum(dt, 0) * 24), 86).astype(np.float32), (0, 0), 3); smp = lambda q: (lambda x, y: q[np.clip(np.asarray(y).astype(int), 0, sh[0] - 1), np.clip(np.asarray(x).astype(int), 0, sh[1] - 1)]); piece('head', hm, (840, 290), smp(hh), lambda x, y: np.full(np.shape(x), 3.), d=22, eps=1.4, grid=17)
    for k, (q, pv) in legs.items(): dt = cv2.distanceTransform(lm[k], cv2.DIST_L2, 5); piece(k, lm[k], pv, smp(np.minimum(8 + dt * 1.0, 24)), lambda x, y: np.full(np.shape(x), 7.), d=30, eps=2.2, grid=22)
    A.g = pinkglow(A.c); mt = mats(A.c, A.g, 1.25); A.c = A.c * np.where(A.g[..., None] > .3, 1., np.array([1.24, 1.26, 1.34])); save('bug', M, 512, 512, A.c, mt, dict(leg=[float(92 * K7 * S), float(.62)]), 88, 42)
def ray():  # 機械魟魚：照上面那一張做（頭朝 -x；身體鼓起來，翅膀和尾巴會動）
    a, f = crop7('enemies.png', 1262, 1888, 560, 1050); m = cut(a); sh = m.shape; c, _ = f([(1574.5, 0)])[0]; S = 1.95 / 610 * .7; Y0 = f([(0, 715)])[0, 1]; X = lambda x, y, z: np.stack([(np.asarray(y) - Y0) * S, np.asarray(z) * S, (c - np.asarray(x)) * S], -1); YY, XX = np.mgrid[0:sh[0], 0:sh[1]]; ax = np.abs(XX - c) / K7; ty = YY / K7 + 560
    wb = np.interp(ty, [575, 600, 640, 700, 760, 800, 850, 880], [52, 60, 92, 78, 66, 56, 44, 30]); hb = np.interp(ty, [590, 604, 625, 660, 710, 760, 810, 850, 872], [4, 16, 32, 50, 58, 50, 34, 20, 8]); H = hb * np.sqrt(np.clip(1 - (ax / np.maximum(wb, 1)) ** 2, 0, 1)); core = np.hypot(XX / K7 + 1262 - 1574.5, ty - 710); H = np.where(core < 42, np.maximum(H, 60 + 6 * (core < 24)), H); H = np.maximum(H, np.interp(ax, [0, 60, 90, 300], [6, 7, 9, 3])); H = cv2.GaussianBlur((H * K7).astype(np.float32), (0, 0), 2.); cutx = np.interp(ty, [560, 640, 700, 760, 800, 860], [200, 92, 80, 72, 68, 60]); bodym = m * (ax <= cutx) * (ty < 868); tail = m * (ty >= 866) * (ax < 40); A = Atl(512, 512); z = .52; smp = lambda x, y: H[np.clip(np.asarray(y).astype(int), 0, sh[0] - 1), np.clip(np.asarray(x).astype(int), 0, sh[1] - 1)]; M = Mesh()
    full = prep(a, m, z); r = A.add(full); uv = lambda x, y: A.uv(r, np.asarray(x) / sh[1], np.asarray(y) / sh[0])
    def piece(k, mk, piv, d=26, grid=24, w=5., eps=1.6): gx, gy = np.meshgrid(np.arange(4, sh[1], grid), np.arange(4, sh[0], grid)); p = f([piv])[0]; M.part(k, X(p[0], p[1], 0.)); relief(M, mk.astype(np.uint8), np.concatenate([np.stack([gx.ravel(), gy.ravel()], 1), circ(c, Y0 - 7, 42 * K7, 20), circ(c, Y0 - 7, 40 * K7, 20)]) if k == 'body' else np.stack([gx.ravel(), gy.ravel()], 1), smp, X, uv, d=d, eps=eps, wall=lambda x, y: np.full(np.shape(x), w))
    n, lb, st, _ = cv2.connectedComponentsWithStats(bodym.astype(np.uint8)); bodym = (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8); piece('body', bodym, (1574.5, 715)); wm = m * (1 - bodym) * (1 - tail); piece('wr', wm * (XX > c), (1650, 720), w=4.); piece('wl', wm * (XX < c), (1499, 720), w=4.); piece('tail', tail, (1574.5, 868), d=20, grid=12, w=5.); A.g = pinkglow(A.c); mt = mats(A.c, A.g, 1.25); A.c = A.c * np.where(A.g[..., None] > .3, 1., np.array([1.24, 1.26, 1.34])); save('ray', M, 512, 512, A.c, mt, None, 88, 42)
def glass():  # 沙漏：框、柱子、齒輪有厚度，中間的玻璃是圓的
    a, f = crop7('props.png', 160, 476, 48, 494); m = cut(a); sh = m.shape; g = f([(252, 122), (243, 150), (244, 185), (262, 222), (300, 262), (302, 280), (264, 312), (247, 345), (246, 385), (254, 420), (380, 420), (389, 385), (388, 345), (371, 312), (333, 280), (335, 262), (373, 222), (391, 185), (392, 150), (383, 122)]); gm = inpoly(g, sh); m = np.maximum(m, gm); c = f([(317.5, 0)])[0, 0]; Y0 = f([(0, 271)])[0, 1]; S = .30 / 213 * .7; X = lambda x, y, z: np.stack([(np.asarray(x) - c) * S, (Y0 - np.asarray(y)) * S, np.asarray(z) * S], -1); YY, XX = np.mgrid[0:sh[0], 0:sh[1]]; ty = YY / K7 + 48; ax = np.abs(XX - c) / K7
    w = np.zeros(sh[0]);
    for y in range(sh[0]): q = np.flatnonzero(gm[y]); w[y] = (q[-1] - q[0]) / 2 / K7 if len(q) else 0
    H = np.where(gm > 0, w[:, None] * .92 * np.sqrt(np.clip(1 - (ax / np.maximum(w[:, None], 1)) ** 2, 0, 1)), 12.); pl = (ty < 121) | (ty > 421); H = np.where(pl, 64 * np.sqrt(np.clip(1 - (ax / 128) ** 2, .16, 1)), H); H = np.where((np.abs(ax - 97) < 14) & ~pl, 16, H); H = np.where(pl & (ax < 24), 74, H); H = cv2.GaussianBlur((H * K7).astype(np.float32), (0, 0), 1.0); lo = (a.max(2) - a.min(2) < 34) & (gm > 0); a = np.where(lo[..., None], a * np.array([.50, .78, 1.02], np.float32), a); a = np.clip(a, 0, 255).astype(np.float32); W, Ht = 256, 360; z = Ht / sh[0]; z = min(z, W / sh[1]); col = np.zeros((Ht, W, 3), np.float32) + 60; T1 = prep(a, m, z); col[:T1.shape[0], :T1.shape[1]] = T1[:Ht, :W]; uv = lambda x, y: np.stack([np.clip(np.asarray(x) * z, 1, W - 1) / W, np.clip(np.asarray(y) * z, 1, Ht - 1) / Ht], -1); gx, gy = np.meshgrid(np.arange(4, sh[1], 22), np.arange(4, sh[0], 22)); M = Mesh(); gl = cv2.resize(cv2.GaussianBlur(gm.astype(np.float32), (0, 0), 1.5), (T1.shape[1], T1.shape[0])); G = np.zeros((Ht, W), np.float32); G[:gl.shape[0], :gl.shape[1]] = gl[:Ht, :W]; G = np.maximum(G * (.30 + .7 * blue(col, .16, .40)), blue(col) * .5); ln = lambda y, n=12: np.stack([np.linspace(4, sh[1] - 4, n), np.full(n, f([(0, y)])[0, 1])], 1)
    relief(M, m, np.concatenate([np.stack([gx.ravel(), gy.ravel()], 1), resamp(g, 24), ln(119), ln(123), ln(419), ln(423)]), lambda x, y: H[np.clip(np.asarray(y).astype(int), 0, sh[0] - 1), np.clip(np.asarray(x).astype(int), 0, sh[1] - 1)], X, uv, d=30, eps=1.8, wall=lambda x, y: np.where((np.asarray(y) < f([(0, 121)])[0, 1]) | (np.asarray(y) > f([(0, 421)])[0, 1]), 26 * K7, 9 * K7)); save('glass', M, W, Ht, col, mats(col, G, 1.), None, 90, 40)
def crys():  # 機械爪水晶
    a, f = crop7('props.png', 160, 476, 578, 1032); m = cut(a, 26); sh = m.shape; g = f([(318, 588), (366, 628), (394, 692), (392, 745), (378, 800), (380, 830), (352, 888), (285, 888), (262, 820), (256, 800), (244, 745), (242, 692), (268, 628)]); gm = inpoly(g, sh); YY, XX = np.mgrid[0:sh[0], 0:sh[1]]; ty = YY / K7 + 578; lb = cv2.connectedComponentsWithStats(((m > 0) & ((gold(a) > .3) | (a.max(2) < 150) | (gm > 0) | (ty > 880))).astype(np.uint8)); m = (lb[1] == 1 + int(np.argmax(lb[2][1:, 4]))).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); c = f([(318, 0)])[0, 0]; Y0 = f([(0, 1018)])[0, 1]; S = 2.4 / 430 * .7; X = lambda x, y, z: np.stack([(np.asarray(x) - c) * S, (Y0 - np.asarray(y)) * S, np.asarray(z) * S], -1); ax = np.abs(XX - c) / K7; w = np.interp(ty, [588, 628, 692, 745, 820, 888], [2, 50, 76, 74, 60, 34]); H = np.where(gm > 0, w * .95 * np.sqrt(np.clip(1 - (ax / np.maximum(w, 1)) ** 2, 0, 1)), 15); H = np.where((ty > 890), np.interp(ty, [890, 945, 965, 1018], [72, 86, 120, 128]) * np.sqrt(np.clip(1 - (ax / 158) ** 2, .10, 1)), H); H = np.where((ax < 22) & (ty > 735) & (ty < 955), 92, H); H = cv2.GaussianBlur((H * K7).astype(np.float32), (0, 0), 1.2); W, Ht = 256, 368; z = min(Ht / sh[0], W / sh[1]); col = np.zeros((Ht, W, 3), np.float32) + 60; T1 = prep(a, m, z); col[:T1.shape[0], :T1.shape[1]] = T1[:Ht, :W]; uv = lambda x, y: np.stack([np.clip(np.asarray(x) * z, 1, W - 1) / W, np.clip(np.asarray(y) * z, 1, Ht - 1) / Ht], -1); gx, gy = np.meshgrid(np.arange(4, sh[1], 24), np.arange(4, sh[0], 24)); M = Mesh(); relief(M, m, np.concatenate([np.stack([gx.ravel(), gy.ravel()], 1), resamp(g, 26), resamp(f([(296, 737), (340, 737), (340, 955), (296, 955)]), 24)]), lambda x, y: H[np.clip(np.asarray(y).astype(int), 0, sh[0] - 1), np.clip(np.asarray(x).astype(int), 0, sh[1] - 1)], X, uv, d=30, eps=1.8, wall=lambda x, y: np.where(np.asarray(y) > f([(0, 893)])[0, 1], 40 * K7, 10 * K7)); save('crys', M, W, Ht, col, mats(col, blue(col), 1.), None, 90, 40)
def strip():  # 星門那一圈金框拉直 ➜ 橋的邊框（1024 x 64，左右接得起來）
    a = rd('props.png'); cx, cy = 1587 * K7, 803 * K7; W, H = 1536, 96; u, v = np.meshgrid((np.arange(W) + .5) / W, (np.arange(H) + .5) / H); th = u * 2 * np.pi; r = (199 - 57 * v) * K7; q = cv2.remap(cv2.GaussianBlur(a, (0, 0), .8), (cx + np.sin(th) * r).astype(np.float32), (cy - np.cos(th) * r).astype(np.float32), cv2.INTER_LINEAR); q = cv2.resize(q, (1024, 64), interpolation=cv2.INTER_AREA); cv2.imwrite(os.path.join(OUT, 'strip.webp'), np.clip(q * 1.12, 0, 255).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 90]); print('strip', os.path.getsize(os.path.join(OUT, 'strip.webp')) // 1024, 'KB')
if __name__ == '__main__':
    for n in sys.argv[3:]: globals()[n]()
