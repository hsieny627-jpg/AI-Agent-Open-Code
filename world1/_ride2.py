# world1/_ride2.py — 老師的新交通工具（2026-12-26 訊息 50 新圖：賽車、戰機、火車…）➜ 立體
#   python world1/_ride2.py 圖的資料夾 輸出資料夾 car jet train
#   做法 hull()：旁邊、前面、上面三張圖的外框交在一起 ＝ 車子的立體形狀；顏色：朝旁邊的面看旁邊那一張、朝上看上面那一張、朝前看前面那一張、朝後看後面那一張
#   單位 ＝ 公尺；車頭朝 +x、上 ＝ +y；座標 ＝ 圖縮成 2576 寬量的
from _ride import *
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter
from skimage import measure
import fast_simplification as fs
def ldr(f, W=2688): a = rd(f); return a if a.shape[1] == W else cv2.resize(a, (W, int(round(a.shape[0] * W / a.shape[1]))), interpolation=cv2.INTER_AREA)
def vw(f, b, flip=0, tol=16, fix=None, hole=0):  # 一個方向：剪到剛好；fix(m, XX, YY) ＝ 改遮罩（座標 ＝ 剪下來那一塊的左上角算起）
    a = ldr(f)[int(b[2] * K):int(b[3] * K), int(b[0] * K):int(b[1] * K)]; a = (a[:, ::-1] if flip else a).copy(); m = cut(a, tol); n, lb, st, _ = cv2.connectedComponentsWithStats(m); m = (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8)
    if not hole: c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); m = cv2.drawContours(np.zeros_like(m), c, -1, 1, -1)
    ys, xs = np.flatnonzero(m.any(1)), np.flatnonzero(m.any(0)); a, m = a[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1], m[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1]; print('  ', f, '剪好', m.shape[1] / K, 'x', m.shape[0] / K)
    if fix is not None: YY, XX = np.mgrid[0:m.shape[0], 0:m.shape[1]]; m = np.asarray(fix(m, XX / K, YY / K, a)).astype(np.uint8)
    return a, m
def sdf(m, nx, ny, hx, hy):  # 遮罩 ➜ 每一格離外框幾公尺（外面 ＝ 正）
    q = cv2.resize(m.astype(np.float32), (nx * 3, ny * 3), interpolation=cv2.INTER_AREA) > .5; q = np.pad(q, 6); s = [hy / 3, hx / 3]; d = edt(~q, sampling=s) - edt(q, sampling=s); d = gaussian_filter(d, 1.2)[6:-6, 6:-6]; return cv2.resize(d.astype(np.float32), (nx, ny), interpolation=cv2.INTER_AREA)
def rint(a, b, r): return np.minimum(np.maximum(a, b), -r) + np.sqrt(np.maximum(a + r, 0) ** 2 + np.maximum(b + r, 0) ** 2)  # 圓角的「兩個都要」
def hull(w, L, H, W_, side, front=None, top=None, back=None, o=(0, 0, 0), h=.022, r=.05, tris=5000, cutf=None, z=(1, 1, 1, 1), bias=(1, .92, .8, .8), it=8, name=None, lbl=None, bot=0, inn=None, ic=(40, 46, 68)):
    """L H W_ ＝ 長高寬（公尺）；o ＝ 車尾最下面中間在哪裡；cutf(X, Y, Z) ➜ 要挖掉的（正 ＝ 挖）"""
    nx, ny, nz = [int(np.ceil(v / h)) for v in (L, H, W_)]; hx, hy, hz = L / nx, H / ny, W_ / nz; P = 4; D = np.repeat(sdf(side[1], nx, ny, hx, hy)[::-1].T[:, :, None], nz, 2)   # [x, y, z]，y 由下往上
    if front is not None: D = rint(D, sdf(front[1][:, ::-1], nz, ny, hz, hy)[::-1][None], r)       # 前面那一張的左邊 ＝ +z
    if back is not None and front is None: D = rint(D, sdf(back[1], nz, ny, hz, hy)[::-1][None], r)
    if top is not None: D = rint(D, sdf(top[1], nx, nz, hx, hz).T[:, None, :], r)
    XX, YY, ZZ = np.meshgrid((np.arange(nx) + .5) * hx, (np.arange(ny) + .5) * hy, (np.arange(nz) + .5) * hz - W_ / 2, indexing='ij')
    if cutf is not None: D = np.maximum(D, cutf(XX, YY, ZZ))
    D = np.pad(D, P, constant_values=.1); D = gaussian_filter(D, .7); V_, F, _, _ = measure.marching_cubes(D, 0.); V_ = (V_ - P + .5) * [hx, hy, hz] - [0, 0, W_ / 2]
    V_, F = lap(V_, F, it); n0 = len(F); V_, F = fs.simplify(V_.astype(np.float32), F.astype(np.int32), target_reduction=max(0., 1 - tris / len(F))); N = np.cross(V_[F[:, 1]] - V_[F[:, 0]], V_[F[:, 2]] - V_[F[:, 0]]); c = V_.mean(0)
    if ((V_[F].mean(1) - c) * N).sum() < 0: F = F[:, ::-1]; N = -N
    A_ = np.linalg.norm(N, axis=1); F, N, A_ = F[A_ > 1e-12], N[A_ > 1e-12], A_[A_ > 1e-12]; N = N / A_[:, None]; sc = np.stack([np.abs(N[:, 2]) * bias[0], (np.abs(N[:, 1]) if top is None else (np.abs(N[:, 1]) if bot else np.maximum(N[:, 1], 0))) * (bias[1] if top is not None else 0), np.maximum(N[:, 0], 0) * (bias[2] if front is not None else 0), np.maximum(-N[:, 0], 0) * (bias[3] if back is not None else 0)], 1)
    if lbl is not None: sc = lbl(sc, V_[F].mean(1), N)
    v = sc.argmax(1); nb = adj(F)
    for _ in range(3):  # 旁邊的面大多是哪一張，就跟著那一張（邊邊才不會破破的）
        q = np.zeros((len(F), 4)); np.add.at(q, (nb[:, 0], v[nb[:, 1]]), 1); np.add.at(q, (nb[:, 1], v[nb[:, 0]]), 1); v = (q + sc * 1.3).argmax(1)
    if inn is not None: v = np.where(inn(V_[F].mean(1) + [0, 0, 0]), 4, v)   # 座艙裡面：素的深色
    if name: w.M.part(name, o)
    g0 = w.M.g; print('  三角形', n0, '➜', len(F), '每一張', np.bincount(v, minlength=4))
    for k, (im, zz) in enumerate(zip((side, top, front, back), z)):
        f = F[v == k]
        if im is None or not len(f): continue
        a, m = im; R = w.A.add(cv2.resize(fillup(a, cv2.erode(m, ell(5))), None, fx=zz, fy=zz, interpolation=cv2.INTER_AREA)); u, ix = np.unique(f, return_inverse=True); p = V_[u]; e = lambda t, n: np.clip(t, 2.5 / n, 1 - 2.5 / n); x, y, s = p[:, 0] / L, 1 - p[:, 1] / H, p[:, 2] / W_ + .5; mh, mw = m.shape
        U = w.A.uv(R, *((e(x, mw), e(y, mh)) if k == 0 else (e(x, mw), e(s, mh)) if k == 1 else (e(1 - s, mw), e(y, mh)) if k == 2 else (e(s, mw), e(y, mh)))); w.M.tri(p + np.asarray(o), U, ix.reshape(-1, 3), g0)
    f = F[v == 4]
    if len(f): R = w.A.add(np.zeros((16, 16, 3), np.float32) + np.array(ic, np.float32)); u, ix = np.unique(f, return_inverse=True); w.M.tri(V_[u] + np.asarray(o), np.repeat(w.A.uv(R, [.5], [.5]), len(u), 0), ix.reshape(-1, 3), g0)
    w.M.g = g0 + 1
def adj(F): e = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); f = np.tile(np.arange(len(F)), 3); o = np.lexsort((e[:, 1], e[:, 0])); e, f = e[o], f[o]; s = (e[1:] == e[:-1]).all(1); return np.stack([f[:-1][s], f[1:][s]], 1)
def lap(V_, F, it):  # 磨平（不會縮小）
    from scipy.sparse import coo_matrix, diags
    n = len(V_); i = np.concatenate([F[:, 0], F[:, 1], F[:, 2]]); j = np.concatenate([F[:, 1], F[:, 2], F[:, 0]]); A = coo_matrix((np.ones(len(i) * 2), (np.r_[i, j], np.r_[j, i])), (n, n)).tocsr(); A.data[:] = 1; Q = diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A
    for _ in range(it):
        for l in (.5, -.53): V_ = V_ + l * (Q @ V_ - V_)
    return V_, F
def start(W=1024, H=1024): w = Ride.__new__(Ride); w.M = Mesh(); w.M.part('body'); w.A = Atl(W, H); w.W, w.H = W, H; w.S = 1.; w.cx = w.gy = 0; w.pts = []; return w
def tyre(w, name, c, R, th, T, sg, n=36, tr=(26, 28, 34)):  # 輪子：c ＝ 圓心；th ＝ 多厚；sg ＝ 1 朝 +z、-1 朝 -z；T ＝ 正面的圖
    w.M.part(name, c); o = np.asarray(c, float); a = np.arange(n + 1) / n * 2 * np.pi; co, si = np.cos(a), np.sin(a); P = lambda r, z: np.stack([o[0] + co * r, o[1] + si * r, np.full(n + 1, o[2] + z * sg)], -1); U = lambda r: w.A.uv(T, .5 + co * r / R * .49, .5 - si * r / R * .49)
    L_ = [(.02, .30), (.18, .32), (.24, .16), (.70, .20), (.76, .44), (.94, .50), (1., .36), (1., -.5)]; G = np.stack([P(r * R, z * th) for r, z in L_]); q = np.stack([U(min(r, .985) * R) for r, z in L_]); w.M.grid(G, q[..., 0], q[..., 1], flip=sg > 0)
def car():  # 敞篷超級跑車：車頂切掉，主角坐在裡面開
    f = 'n31.jpg'; L, W_ = 4.75, 2.06; w = start(1024, 1024); s = vw(f, (100, 1440, 280, 645), 1); k = L / (s[1].shape[1] / K); H = s[1].shape[0] / K * k; fr = vw(f, (1595, 2290, 250, 642)); bk = vw(f, (320, 1030, 872, 1266)); tp = vw(f, (1275, 2480, 805, 1310), 1); mw = s[1].shape[1] / K; ox = 2.36
    wl = [(mw - (425 - 109)) * k, (mw - (1159 - 109)) * k]; R = 100 * k; cy = R; sx = lambda x: (mw - (x - 109)) * k; sy = lambda y: H - (y - 293) * k; print('   高', round(H, 2), '輪子', [round(a, 2) for a in wl], round(R, 3))
    x0, x1 = sx(845), sx(520); y0 = sy(425)   # 座艙：從前擋風玻璃到引擎蓋前面；門的上緣
    def cutf(X, Y, Z):
        q = np.maximum.reduce([np.minimum(R * 1.05 - np.hypot(X - x, Y - cy), np.abs(Z) - .68) for x in wl]); t = np.clip((X - x0) / (x1 - x0), 0, 1); rim = y0 + .03 - .06 * t   # 門的上緣（前面低一點）
        open_ = np.minimum.reduce([Y - rim, X - x0 + .02, x1 - X + (Y - rim) * .9]); tub = np.minimum.reduce([Y - .20, X - x0 - .10, x1 - .12 - X, .66 - np.abs(Z)]); return np.maximum.reduce([q, open_, tub])
    hull(w, L, H, W_, s, fr, tp, bk, (-ox, 0, 0), .022, .05, 7600, cutf, (.60, .56, .60, .60), inn=lambda c: (np.abs(c[:, 2]) < .672) & (c[:, 0] > x0 + .085) & (c[:, 0] < x1 - .105) & (c[:, 1] > .18))
    # 座艙裡面：深色皮椅＋金邊、方向盤；前面一片矮的擋風玻璃（只有金框）
    P = lambda *q: [((x) * 1., (y) * 1., z * 1.) for x, y, z in q]; w.S = 1 / K; w.cx = w.gy = 0; X0 = w.X; w.X = lambda x, y, z: np.stack(np.broadcast_arrays(np.asarray(x) / K, np.asarray(y) / K, np.asarray(z) / K), -1)
    pipe = lambda Q, r, c, n=7, kk=14: w.pipe([(x, y, z) for x, y, z in Q], r, c, n, kk); au = (206, 160, 92)
    a = x1 - ox; b = x0 - ox; hw = .70; yy = y0 - .05; pipe([(a - .05, yy, -hw), (a - .22, yy + .20, -hw * .86), (a - .30, yy + .27, -hw * .5), (a - .32, yy + .285, 0), (a - .30, yy + .27, hw * .5), (a - .22, yy + .20, hw * .86), (a - .05, yy, hw)], .020, au, 7, 22)
    an = np.linspace(0, 2 * np.pi, 13); c0 = np.array([a - .46, yy + .02, 0]); pipe([tuple(c0 + np.array([-.055 * np.sin(t), .15 * np.sin(t), .17 * np.cos(t)])) for t in an], .020, (52, 58, 78), 7, 24)
    for t in (np.pi * .5, np.pi * 1.25, np.pi * 1.75): pipe([tuple(c0), tuple(c0 + np.array([-.055 * np.sin(t), .15 * np.sin(t), .17 * np.cos(t)]))], .014, au, 5, 3)
    pipe([tuple(c0), (a - .10, yy - .12, 0)], .022, (60, 66, 88), 6, 3)
    for y, x, r in ((.30, b + .52, .17), (.52, b + .28, .16), (.74, b + .17, .15), (.93, b + .12, .11)): pipe([(x, y, -.26), (x - .02, y, 0), (x, y, .26)], r, (46, 52, 74), 9, 7)
    w.X = X0; a_ = ldr(f); q = a_[int((528 - 101) * K):int((528 + 101) * K), int((425 - 101) * K):int((425 + 101) * K)]; q = 255 * (np.clip(q, 0, 255) / 255.) ** .62; T = w.A.add(cv2.resize(q.astype(np.float32), (168, 168), interpolation=cv2.INTER_AREA))
    for i, x in enumerate(wl):
        for sg in (1, -1): tyre(w, 'w%d%s' % (i, 'l' if sg > 0 else 'r'), (x - ox, cy, sg * .84), R, .30, T, sg)
    w.cx = w.gy = 0; w.S = 1; w.fin('car', cyan, 1.3, .5, (0, 0), (0, 0), 30, seat=[round(b + .50, 3), .42, 0], ex=[round(-ox + .02, 3), .55, .0], wl=[round(x - ox, 3) for x in wl], R=round(R, 3))
def flood(f, W=2688, t=2):  # 有影子的背景：從外面往裡面淹（影子慢慢變暗，淹得過去；飛機有深色的邊，淹不進去）
    a = ldr(f, W); b = cv2.GaussianBlur(cv2.imread(os.path.join(SRC_(), f)) if a is None else cv2.cvtColor(a.astype(np.uint8), cv2.COLOR_RGB2BGR), (0, 0), 1.6); h, w = a.shape[:2]; m = np.zeros((h + 2, w + 2), np.uint8)
    for p in [(5, 5), (w - 6, 5), (5, h - 6), (w - 6, h - 6), (w // 2, 5), (w // 2, h // 2), (w // 2, h - 6)]:
        if m[p[1] + 1, p[0] + 1] == 0: cv2.floodFill(b, m, p, (0, 0, 255), (t, t, t), (t, t, t), 4 | cv2.FLOODFILL_MASK_ONLY | (1 << 8))
    return a, 1 - m[1:-1, 1:-1]
def SRC_(): import _prop; return _prop.SRC
def piece(a, m, box, rot=0, flip=0, er=5):  # box ＝ x, y, 寬, 高（那張圖的像素）；rot ＝ 1 往右轉 90 度
    x, y, w, h = box; a, m = a[y:y + h, x:x + w].copy(), m[y:y + h, x:x + w].copy(); n, lb, st, _ = cv2.connectedComponentsWithStats(m); m = (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8); m = cv2.erode(np.pad(m, 1), ell(er))[1:-1, 1:-1]
    if rot: a, m = np.rot90(a, -1).copy(), np.rot90(m, -1).copy()
    if flip: a, m = a[:, ::-1].copy(), m[:, ::-1].copy()
    ys, xs = np.flatnonzero(m.any(1)), np.flatnonzero(m.any(0)); return a[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1], m[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1]
def jet():  # 星空戰機：座艙打開，主角坐在裡面；機翼尖端、引擎會發光
    a, m = flood('n37.jpg'); s = piece(a, m, (98, 326, 1206, 393), 0, 1); f = piece(a, m, (1434, 278, 1163, 428)); b = piece(a, m, (96, 1199, 1171, 427)); t = piece(a, m, (1530, 882, 971, 1027), 1); L = 4.7; k = L / s[1].shape[1]; H = s[1].shape[0] * k; W_ = L * .905; w = start(1024, 1024); ox = 2.62; mw, mh = s[1].shape[1], s[1].shape[0]; print('  高', round(H, 2), '寬', round(W_, 2))
    # 座艙（旁邊那一張的座標 ＝ 1344 寬，左右翻以後）
    sx = lambda x: (mw - (x * 2 - 98)) * k; sy = lambda y: H - (y * 2 - 326) * k; X1, X0 = sx(150), sx(332); q = lambda P: np.array([[(mw - (x * 2 - 98)), y * 2 - 326] for x, y in P])
    can = inpoly(q([(147, 259), (150, 200), (335, 200), (336, 224), (322, 228), (250, 243), (185, 259)]), s[1].shape); tub = inpoly(q([(178, 262), (205, 205), (318, 205), (318, 262), (300, 282), (190, 282)]), s[1].shape); nx, ny, nz = [int(np.ceil(v / .022)) for v in (L, H, W_)]; S = lambda m_: sdf(m_, nx, ny, L / nx, H / ny)[::-1].T[:, :, None]; sc, st = S(can), S(tub)
    dk = np.array([44, 50, 74], np.float32); s[0][can > 0] = dk; th = t[1].shape[0]; tw = t[1].shape[1]; xx, yy = np.meshgrid(np.arange(tw), np.arange(th)); t[0][(((xx / tw * L - (X0 + X1) / 2) / ((X1 - X0) / 2 + .02)) ** 2 + ((yy / th - .5) * W_ / .25) ** 2) < 1] = dk
    hull(w, L, H, W_, s, f, t, b, (-ox, 0, 0), .022, .03, 9000, lambda X, Y, Z: np.maximum(np.minimum(-sc, .9 - np.abs(Z)), np.minimum(-st, .235 - np.abs(Z))), (.60, .55, .24, .36), (1, 1.15, .8, .8), 6, bot=1, inn=lambda c: (np.abs(c[:, 2]) < .245) & (cv2.dilate(tub, ell(15))[np.clip(((1 - c[:, 1] / H) * mh).astype(int), 0, mh - 1), np.clip((c[:, 0] / k).astype(int), 0, mw - 1)] > 0))
    w.S = 1 / K; w.cx = w.gy = 0; w.X = lambda x, y, z: np.stack(np.broadcast_arrays(np.asarray(x) / K, np.asarray(y) / K, np.asarray(z) / K), -1); pipe = lambda Q, r, c, n=7, kk=14: w.pipe([tuple(p) for p in Q], r, c, n, kk); au = (214, 168, 96); a1, b1 = X1 - ox, X0 - ox; ya, yb = sy(259), sy(226)
    pipe([(a1 - .10, ya + .02, -.21), (a1 - .26, ya + .22, -.17), (a1 - .33, ya + .30, 0), (a1 - .26, ya + .22, .17), (a1 - .10, ya + .02, .21)], .020, au, 7, 18)
    pipe([(b1 + .05, yb - .02, -.20), (b1 + .60, (ya + yb) / 2 + .06, -.265), (a1 - .10, ya + .03, -.20)], .016, au, 6, 14); pipe([(b1 + .05, yb - .02, .20), (b1 + .60, (ya + yb) / 2 + .06, .265), (a1 - .10, ya + .03, .20)], .016, au, 6, 14)
    for y, x, r in ((yb - .22, b1 + .24, .10), (yb - .04, b1 + .15, .10), (yb + .14, b1 + .10, .085)): pipe([(x, y, -.15), (x - .02, y, 0), (x, y, .15)], r, (48, 54, 78), 8, 6)
    w.fin('jet', lambda h, s_, v: cyan(h, s_, v) * sm(.24, .40, s_), 1.4, .12, (0, 0), (0, 0), 30, seat=[round(b1 + .52, 3), round(yb - .52, 3), 0], ex=[round(-ox + .10, 3), round(.342 * H, 3), round(.1 * W_, 3)], wt=[round(-ox + L * .19, 3), round(H * .345, 3), round(W_ * .49, 3)], nose=[round(L - ox, 3), round(H * .37, 3), 0])
def boxv(f, b, flip=0, poly=None, er=0):  # 剪一塊（硬切）：其他連在一起的不要
    a = ldr(f)[int(b[2] * K):int(b[3] * K), int(b[0] * K):int(b[1] * K)]; a = (a[:, ::-1] if flip else a).copy(); m = cut(a, 14); c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); m = cv2.drawContours(np.zeros_like(m), c, -1, 1, -1); m = m if not er else cv2.erode(m, ell(er)); ys, xs = np.flatnonzero(m.any(1)), np.flatnonzero(m.any(0)); return a[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1], m[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1]
def train():  # 星空列車：火車頭＋車廂（車廂一直重複）；下面是漂浮的光環
    f = 'n14.jpg'; S_ = .0061; q = 2688 / 1900 / K; fx = lambda x: x * q; fy = lambda y: (y * 2688 / 1900 + 100) / K
    # 火車頭
    w = start(1024, 1024); b = (fx(70), fx(642), fy(140), fy(352)); s = boxv(f, b, 1); fr = boxv(f, (567, 976, 736, 1325)); L = s[1].shape[1] / K * S_; H = s[1].shape[0] / K * S_; W_ = 1.20; mw = s[1].shape[1] / K; X = lambda x: (mw - (fx(x) - b[0])) * S_; Y = lambda y: H - (fy(y) - b[2]) * S_; y_t = fy(148) - b[2]; ox = L * .42; print('  火車頭', round(L, 2), round(H, 2))
    H0 = H; Y = lambda y: H0 - (y - 147) * q * S_ ; yc, R = Y(224), (Y(180) - Y(224)); Xc = X(499); yb = Y(262)
    def cutf(A, B, C):
        box = np.minimum(A - Xc - .02, B - yb); d = np.minimum(np.hypot((B - yc) * 1., C) - R * 1.06, np.maximum(np.abs(C) - .17, yc - B)); dn = np.maximum(np.minimum(A - X(200), 1), -1); return np.minimum(box, d)
    hull(w, L, H, W_, s, fr, None, None, (-ox, 0, 0), .020, .05, 6500, cutf, (.80, 1, .42, 1), (1, 0, .95, .8), 8)
    # 兩片翅膀（側面那一張的翅膀，往外伸）
    wb = (fx(400), fx(572), fy(236), fy(300)); im = ldr(f)[int(wb[2] * K):int(wb[3] * K), int(wb[0] * K):int(wb[1] * K)][:, ::-1].copy(); P = lambda *z: np.array([[(fx(572) - fx(x)) * K, (fy(y) - wb[2]) * K] for x, y in z]); wm = inpoly(P((403, 262), (440, 238), (505, 238), (505, 262), (568, 288), (560, 295), (497, 295)), im.shape[:2]); i0 = len(w.M.T); cx = (fx(572) - fx(480)); cy = fy(252) - wb[2]
    def fz(G): G = G.copy(); u = np.clip(G[..., 2] - .50, 0, None); G[..., 2] = .50 + u * 3.6; G[..., 1] += u * .55; G[..., 0] -= u * .9; return G
    sub(w, None, (X(480) - ox, Y(262), .50), im, wm, cx, cy, S_, lambda o: o.put(o.rnd(o.m, 7 * K, 41, 2.2), o.m), 'y', .8, 16, 1.5, fx=lambda G: fz(np.stack([G[..., 0], G[..., 1], .50 + (.50 - G[..., 2]) * -1], -1)), rv=0); mir(w, i0)
    w.S = 1; w.cx = w.gy = 0; w.fin('loco', lambda h, s_, v: np.maximum(cyan(h, s_, v), win(h, 2.7, 3.4, .2) * sm(.18, .34, s_) * sm(170, 225, v)), 1.35, .25, (0, 0), (0, 0), 32, L=round(L, 3), H=round(H, 3), x0=round(-ox, 3), x1=round(L - ox, 3), chim=[round(X(230) - ox, 3), round(H, 3), 0], hov=[round(X(497) - ox, 3), .04, 0], eye=[round(X(128) - ox, 3), round(Y(226), 3), 0])
    # 車廂
    w = start(1024, 512); b = (fx(646), fx(1019), fy(158), fy(348)); s = boxv(f, b, 1); bk = boxv(f, (1600, 2006, 736, 1325)); L = s[1].shape[1] / K * S_; H = s[1].shape[0] / K * S_; print('  車廂', round(L, 2), round(H, 2)); hull(w, L, H, 1.14, s, bk, None, bk, (-L / 2, 0, 0), .018, .05, 2600, None, (.95, 1, .5, .5), (1, 0, .9, .9), 6)
    w.S = 1; w.cx = w.gy = 0; w.fin('wagon', lambda h, s_, v: np.maximum(cyan(h, s_, v), np.maximum(win(h, 2.7, 3.4, .2) * sm(.18, .34, s_) * sm(170, 225, v), win(h, .3, .85, .15) * sm(.28, .42, s_) * (1 - sm(.62, .74, s_)) * sm(190, 232, v))), 1.2, .25, (0, 0), (0, 0), 32, L=round(L, 3), H=round(H, 3), hov=[round(L * .27, 3), .03, 0])
if __name__ == '__main__':
    for n in sys.argv[3:]: globals()[n]()
