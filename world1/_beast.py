# world1/_beast.py — 老師的反派（正面、側面、背面三個方向）➜ 會動的立體怪獸（一塊一塊，關節會轉）
#   python world1/_beast.py 圖的資料夾 輸出資料夾 名字…      設定（每一塊在圖上的哪裡）寫在 CFG，座標 ＝ 圖縮成 1792 寬的像素
#   每一塊 ＝ 一圈一圈疊起來：每一列的左右寬度看正面圖、前後厚度看側面圖（所以從哪個方向看，輪廓都跟圖一樣）；顏色：朝前看正面圖、朝後看背面圖、朝旁邊看側面圖
import sys; import importlib.util as iu, os
_h = os.path.dirname(os.path.abspath(__file__)); _s = iu.spec_from_file_location('_prop', os.path.join(_h, '_prop.py')); PR = iu.module_from_spec(_s); _s.loader.exec_module(PR)
import numpy as np, cv2
from math import pi
K = 1.5; A_ = lambda P: np.asarray(P, float) * K
def spans(m, y0, y1):  # 每一列最左、最右
    H = m.shape[0]; L, R = [], []
    for y in range(int(y0), int(y1) + 1): q = np.flatnonzero(m[min(max(y, 0), H - 1)]); L.append(q[0] if len(q) else np.nan); R.append(q[-1] + 1 if len(q) else np.nan)
    L, R = np.array(L, float), np.array(R, float); ok = ~np.isnan(L); i = np.arange(len(L)); L, R = np.interp(i, i[ok], L[ok]), np.interp(i, i[ok], R[ok])
    g = lambda v: np.convolve(np.pad(v, 5, mode='edge'), np.hanning(13)[1:-1] / np.hanning(13).sum(), 'valid'); return g(L), g(R)
class Beast:
    def __init__(s, C):
        s.C = C; s.a = PR.rd(C['src']); s.a = cv2.resize(s.a, (2688, 1512), interpolation=cv2.INTER_LANCZOS4) if s.a.shape[1] != 2688 else s.a; s.sh = s.a.shape[:2]; s.m = PR.cut(s.a, C.get('tol', 16)); bg = np.median(s.a[:8].reshape(-1, 3), 0); s.mm = (np.abs(cv2.GaussianBlur(s.a, (0, 0), .8) - bg).max(2) > 30).astype(np.uint8); s.M = PR.Mesh(); s.par = {}; s.cF, s.cB, s.cS = [v * K for v in C['c']]; s.Y0 = C['y0'] * K; s.S = C['h'] / ((C['y0'] - C['top']) * K)
        # 三張圖（正、背、側）排在一起；圖外面用旁邊的顏色補滿
        #   zz ＝ 每一個方向自己的大小（例：從正面看的巨人，正面放大、背面側面小）；up ＝ 先放大 2 倍的正面圖；st ＝ 1 側面放在背面下面
        z = C.get('z', .8); zz = C.get('zz', {}); s.r = {}; col = []; x = 0; yb = 0
        for k in 'FBS':
            x0, y0, x1, y1 = [int(v * K) for v in C['box'][k]]; zk = zz.get(k, z); q = np.maximum(s.m, s.mm)[y0:y1, x0:x1]; e = cv2.erode(q, np.ones((5, 5), np.uint8)); im = s.a[y0:y1, x0:x1]
            if k in C.get('up', {}): im = PR.rd(C['up'][k]); e = cv2.resize(e, (im.shape[1], im.shape[0]), interpolation=cv2.INTER_NEAREST)
            im = PR.fillup(im, e); w = int(round((x1 - x0) * zk)); im = cv2.resize(im, (w, int(round((y1 - y0) * zk))), interpolation=cv2.INTER_AREA); oy = 0
            if C.get('st') and k == 'S': x -= s.r['B'][3]; oy = yb + 4
            s.r[k] = (x0, y0, x, w, im.shape[0], oy, zk); col.append(im); x += w; yb = im.shape[0]
        if C.get('st'): x = max(q[2] + q[3] for q in s.r.values())
        s.H = max(c.shape[0] + s.r[k][5] for k, c in zip('FBS', col)); s.H += -s.H % 4; s.W = x + (-x % 4); s.col = np.zeros((s.H, s.W, 3), np.float32) + 60
        for k, c in zip('FBS', col): s.col[s.r[k][5]:s.r[k][5] + c.shape[0], s.r[k][2]:s.r[k][2] + c.shape[1]] = c
    def uv(s, k, X, Y): x0, y0, ox, w, h, oy, z = s.r[k]; return np.stack([(ox + np.clip((np.asarray(X) - x0) * z, 1.5, w - 1.5)) / s.W, (oy + np.clip((np.asarray(Y) - y0) * z, 1.5, h - 1.5)) / s.H], -1)
    def X(s, x, y, z): return np.stack(np.broadcast_arrays((np.asarray(x) - s.cF) * s.S, (s.Y0 - np.asarray(y)) * s.S, np.asarray(z) * s.S), -1)
    def part(s, k, par, piv): x, y, z = piv; s.M.part(k, s.X(x * K, y * K, (z * K - s.cS))); s.par[k] = par
    def poly(s, P, mir=0): P = A_(P); return P if not mir else np.stack([2 * s.cF - P[:, 0], P[:, 1]], 1)
    def tube(s, pf, ps, mir=0, p=2.7, n=0, side=1, raw=0, cap=.30, ring=24, dz=0., grow=0.):
        """pf ＝ 正面圖的範圍（mir ＝ 1 左右翻）；ps ＝ 側面圖的範圍；raw ＝ 1 側面被別的擋住，照畫的範圍，不看輪廓"""
        PF, PS = s.poly(pf, mir), A_(ps); mf = PR.inpoly(PF, s.sh) * s.m; ms = PR.inpoly(PS, s.sh) * (1 if raw else s.m); y0, y1 = np.flatnonzero(mf.any(1))[[0, -1]]; v0, v1 = np.flatnonzero(ms.any(1))[[0, -1]]; xl, xr = spans(mf, y0, y1); zb, zf = spans(ms, v0, v1); n = n or max(4, int(round((y1 - y0) / 34)) + 1); ys = np.linspace(y0 + 1, y1 - 1, n); sy = np.interp(ys, [y0, y1], [v0, v1]) if raw != 2 else ys
        l, r, b, f = np.interp(ys, np.arange(y0, y1 + 1), xl) - grow, np.interp(ys, np.arange(y0, y1 + 1), xr) + grow, np.interp(sy, np.arange(v0, v1 + 1), zb) - s.cS + dz * K, np.interp(sy, np.arange(v0, v1 + 1), zf) - s.cS + dz * K; th = np.arange(ring + 1) / ring * 2 * pi; e = 2 / p; c, q = np.cos(th), np.sin(th); ux, uz = np.sign(c) * np.abs(c) ** e, np.sign(q) * np.abs(q) ** e
        P = [np.stack([(l[i] + r[i]) / 2 + (r[i] - l[i]) / 2 * ux, np.full(ring + 1, ys[i]), (b[i] + f[i]) / 2 + (f[i] - b[i]) / 2 * uz], -1) for i in range(n)]
        def end(i, d): c_ = P[i].mean(0); t = min(r[i] - l[i], f[i] - b[i]) * .5 * cap; return [np.stack([c_[0] + (P[i][:, 0] - c_[0]) * k, np.full(ring + 1, ys[i] + d * t * h), c_[2] + (P[i][:, 2] - c_[2]) * k], -1) for k, h in ((.80, .62), (.45, .92), (0., 1.))]
        s.shell(np.array(end(0, -1)[::-1] + P + end(n - 1, 1)), side)
    def shell(s, P, side, ks=.80):
        r, c = P.shape[:2]; i = np.arange(r * c).reshape(r, c); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, b, d], 1), np.stack([b, e, d], 1)]); Q = P.reshape(-1, 3); W = s.X(Q[:, 0], Q[:, 1], Q[:, 2]); N = np.cross(W[F[:, 1]] - W[F[:, 0]], W[F[:, 2]] - W[F[:, 0]]); g = np.linalg.norm(N, axis=1) > 1e-12; F, N = F[g], N[g]; N /= np.linalg.norm(N, axis=1, keepdims=True)
        # 朝外
        ct = W.mean(0); o = ((W[F].mean(1) - ct) * N).sum(1); F = F[:, ::-1] if o.sum() < 0 else F; N = -N if o.sum() < 0 else N; sc = np.stack([N[:, 2], -N[:, 2], np.abs(N[:, 0]) * (ks if side else 0)], 1); v = sc.argmax(1); g0 = s.M.g
        for k, w in enumerate('FBS'):
            f = F[v == k]
            if not len(f): continue
            u, ix = np.unique(f, return_inverse=True); q = Q[u]; t = s.uv('F', q[:, 0], q[:, 1]) if w == 'F' else s.uv('B', s.cB - (q[:, 0] - s.cF), q[:, 1]) if w == 'B' else s.uv('S', s.cS + q[:, 2], q[:, 1]); s.M.tri(W[u], t, ix.reshape(-1, 3), g0)
    def plate(s, pf, z, mir=0, hk=.9, hm=30, wall=4., d=20, grid=15, dome=1, back=1):  # 薄的、尖的（尖刺、手、漂浮的石頭、齒輪）：照輪廓剪下來，中間鼓起來；z ＝ 側面圖的位置
        P = s.poly(pf, mir); m = PR.inpoly(P, s.sh) * s.mm; n, lb, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8))
        if n < 2: print('這一塊在圖上找不到', pf[0]); return
        m = (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8); dt = cv2.distanceTransform(m, cv2.DIST_L2, 5); h = cv2.GaussianBlur(np.minimum(hk * dt if dome else np.where(dt > 0, hm, 0), hm).astype(np.float32), (0, 0), 1.6) + wall; z0 = z * K - s.cS; yy, xx = np.nonzero(m); gx, gy = np.meshgrid(np.arange(xx.min(), xx.max(), grid), np.arange(yy.min(), yy.max(), grid))
        smp = lambda x, y: h[np.clip(np.asarray(y).astype(int), 0, s.sh[0] - 1), np.clip(np.asarray(x).astype(int), 0, s.sh[1] - 1)]; T0 = len(s.M.T); PR.relief(s.M, m, np.stack([gx.ravel(), gy.ravel()], 1), smp, lambda x, y, zz: s.X(x, y, np.asarray(zz) + z0), lambda x, y: s.uv('F', x, y), d=d, eps=1.6, wall=lambda x, y: np.full(np.shape(x), wall))
    def disc(s, cx, cy, r, z, h, n=40, mir=0, tl=0.):  # 圓的（時鐘、齒輪）：正面是圖
        c0 = np.array([cx, cy, 0]) * K; R = r * K; th = np.arange(n + 1) / n * 2 * pi; z0 = z * K - s.cS; rg = [(0, 1.), (.55, 1.), (.93, 1.), (1., .72), (1., -1.)]; P = np.array([np.stack([c0[0] + np.cos(th) * R * k, c0[1] + np.sin(th) * R * k, np.full(n + 1, z0 + h * K * q)], -1) for k, q in rg]); r_, c = P.shape[:2]; i = np.arange(r_ * c).reshape(r_, c); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, b, d], 1), np.stack([b, e, d], 1)]); Q = P.reshape(-1, 3); W = s.X(Q[:, 0], Q[:, 1], Q[:, 2]); N = np.cross(W[F[:, 1]] - W[F[:, 0]], W[F[:, 2]] - W[F[:, 0]]); F = F[:, ::-1] if N[:, 2].sum() < 0 else F; s.M.tri(W, s.uv('F', c0[0] + (Q[:, 0] - c0[0]) * .97, c0[1] + (Q[:, 1] - c0[1]) * .97), F)
    def rock(s, fr, c, h, rot, pt, seed=0, bv=.24, tl=.10, sc=1.):
        """一塊切出來的石頭（每一面都是平的）：fr(P) ＝ 自己的座標 ➜ 公尺；c ＝ 中心、h ＝ 半徑（左右、上下、前後）、rot ＝ 轉幾度；pt ＝ 正面圖上的哪一塊石頭當花紋 (中心x, 中心y, 寬, 高)，1792 的座標"""
        from scipy.spatial import HalfspaceIntersection, ConvexHull
        R = np.random.RandomState(seed); h = np.asarray(h, float); m = h.min(); A = []
        for i in range(3):
            for q in (1, -1): n = np.zeros(3); n[i] = q; n += R.uniform(-tl, tl, 3) * (np.arange(3) != i); n /= np.linalg.norm(n); A.append(np.r_[n, -h[i]])
        for i in range(3):
            for a in (1, -1):
                for b in (1, -1): n = np.zeros(3); j, k = [x for x in range(3) if x != i]; n[j], n[k] = a, b; n += R.uniform(-.16, .16, 3); n /= np.linalg.norm(n); A.append(np.r_[n, -(np.abs(n) @ h - m * bv * R.uniform(.7, 1.35))])
        for a in (1, -1):
            for b in (1, -1):
                for d in (1, -1): n = np.array([a, b, d], float) + R.uniform(-.2, .2, 3); n /= np.linalg.norm(n); A.append(np.r_[n, -(np.abs(n) @ h - m * bv * R.uniform(1.5, 2.4))])
        A = np.array(A); V_ = HalfspaceIntersection(A, np.zeros(3)).intersections; V_ = V_[np.isfinite(V_).all(1)]; a, b, d = np.radians(rot); Rx, Ry, Rz = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]), np.array([[np.cos(b), 0, np.sin(b)], [0, 1, 0], [-np.sin(b), 0, np.cos(b)]]), np.array([[np.cos(d), -np.sin(d), 0], [np.sin(d), np.cos(d), 0], [0, 0, 1]]); RR = Rz @ Ry @ Rx
        x0, y0, pw, ph = [v * K for v in pt]; px = 1 / s.S / sc
        for n in A:  # 一面一面
            on = np.abs(V_ @ n[:3] + n[3]) < 1e-6; q = V_[on]
            if len(q) < 3: continue
            q = q[np.unique(np.round(q, 5), axis=0, return_index=True)[1]]
            if len(q) < 3: continue
            nn = n[:3]; up = np.array([0, 1., 0]) if abs(nn[1]) < .8 else np.array([0, 0, 1.]); u = np.cross(up, nn); u /= np.linalg.norm(u); v = np.cross(nn, u); ce = q.mean(0); an = np.arctan2((q - ce) @ v, (q - ce) @ u); q = q[np.argsort(an)]; e = R.uniform(-1, 1, 3) * 2e-4  # 每一面差一點點 ➜ 邊邊是硬的
            Q = np.concatenate([ce[None], q]) + e; off = R.uniform(-.5, .5, 2) * [pw * .4, ph * .4]; X, Y = x0 + off[0] + (Q - ce) @ u * px, y0 + off[1] - (Q - ce) @ v * px; X, Y = np.clip(X, x0 - pw / 2, x0 + pw / 2), np.clip(Y, y0 - ph / 2, y0 + ph / 2); k = len(q); F = np.array([[0, i + 1, (i + 1) % k + 1] for i in range(k)]); W = fr((RR @ Q.T).T + np.asarray(c)); N = fr((RR @ (nn[None] * .01 + ce[None]).T).T + np.asarray(c))[0] - W[0]; g = np.cross(W[1] - W[0], W[2] - W[0]); F = F[:, ::-1] if g @ N < 0 else F; s.M.tri(W, s.uv('F', X, Y), F)
    def fist(s, L, piv, ax, mir, sz=1.):
        """大石頭拳頭：piv ＝ 手腕（1792 的座標）、ax ＝ 前臂的方向；自己的座標 ＝ （左右、手背、往前打），往前打的那一面 ＝ 四根手指的關節"""
        o = s.X(piv[0] * K, piv[1] * K, piv[2] * K - s.cS); d = np.array([ax[0], ax[1], 0.]); d /= np.linalg.norm(d); w = np.array([-d[1], d[0], 0.]) * (-1 if -d[1] < 0 else 1); g = -1 if mir else 1
        fr = lambda P: o + sz * (np.asarray(P)[:, :1] * g * w + np.asarray(P)[:, 1:2] * np.array([0, 0, 1.]) + np.asarray(P)[:, 2:3] * d)
        a, b, c, e, f = (238, 648, 52, 52), (292, 548, 46, 56), (214, 800, 46, 66), (232, 588, 38, 40), (412, 292, 40, 56)  # 膝蓋、腰、小腿、大腿、肩膀的石頭
        s.rock(fr, (-.15, .10, .19), (.155, .155, .20), (0, 4, 3), a, 1); s.rock(fr, (.155, .10, .19), (.155, .16, .20), (0, -4, -3), c, 2)  # 手背兩大塊
        for i in range(4):  # 四根手指（小指 ➜ 食指）：關節、前面、彎進去
            x = -.245 + i * .163; r = [.90, 1.0, 1.05, .98][i]; s.rock(fr, (x, .165, .405), (.080, .085 * r, .095), (-28, 0, [3, 1, -1, -3][i]), [b, f, a, c][i], 10 + i, bv=.42); s.rock(fr, (x, -.005, .500), (.080, .150 * r, .088), (4, 0, [2, 1, -1, -2][i]), [f, a, c, b][i], 20 + i, bv=.36); s.rock(fr, (x * .98, -.165, .385), (.076, .070, .120), (24, 0, 0), e, 30 + i)
        s.rock(fr, (.235, -.150, .300), (.105, .095, .150), (10, 18, 0), a, 41); s.rock(fr, (.130, -.215, .470), (.155, .078, .085), (8, -14, 9), c, 42, bv=.36); s.rock(fr, (-.075, -.205, .490), (.090, .068, .078), (4, 6, -6), f, 43, bv=.42)  # 大拇指
        # 石頭中間的光：裡面一塊會發光的（時鐘中間的顏色）
        s.rock(fr, (0, -.02, .315), (.285, .165, .170), (0, 0, 0), (290, 364, 8, 8), 50, bv=.30, tl=.0)
        # 手腕的銅環（肩膀齒輪的顏色）
        for z, r in ((-.02, .205), (.035, .222)): t = np.arange(21) / 20 * 2 * pi; ri = np.array([(r * .96, z - .028), (r, z - .018), (r, z + .018), (r * .96, z + .028)]); P = np.stack([np.stack([np.cos(t) * a_, np.sin(t) * a_ + .01, np.full(21, q)], 1) for a_, q in ri]); W = fr(P.reshape(-1, 3)).reshape(4, 21, 3); U = np.stack([(np.arange(21) % 2) * 9. + 168. * K, np.zeros(21)], 1); uu = s.uv('F', np.tile(U[:, 0], 4), np.repeat([298 * K, 300 * K, 303 * K, 305 * K], 21)); s.M.grid(W, uu[:, 0].reshape(4, 21), uu[:, 1].reshape(4, 21), flip=bool(mir))
    def save(s, name, q=86, glow=None, hd=None, boost=1.):
        c = s.col; g = PR.blue(c, .12, .34) if glow is None else glow(c); m = PR.mats(c, g, 1.2); PR.OUT = OUT; PR.save(name, s.M, s.W, s.H, np.clip(c * boost, 0, 255), m, dict(par=s.par, **(hd or {})), q, 46)
SRC, OUT = sys.argv[1], sys.argv[2]; PR.SRC, PR.OUT = SRC, OUT
def titan2(): titan('titan2', dict(zz=dict(F=1.5, B=.55, S=.80), up=dict(F='titanF.png'), st=1))  # 從正面看的（盾牌擋拳頭）：正面的圖先用 Real-ESRGAN 放大 2 倍
def titan(name='titan', opt={}):  # 雷電石巨神：胸口是時鐘
    B = Beast(dict(dict(src='titan.jpg', c=(289, 1502, 1108), y0=928, top=130, h=4.3, z=.62, box=dict(F=(50, 80, 528, 936), B=(1268, 80, 1740, 936), S=(1010, 80, 1212, 936))), **opt)); M = B.M
    B.part('pelvis', '', (289, 520, 1112)); B.tube([(203, 472), (250, 482), (328, 482), (376, 472), (376, 508), (350, 522), (334, 560), (315, 588), (290, 594), (262, 588), (244, 560), (226, 522), (202, 508)], [(1050, 472), (1180, 480), (1192, 500), (1190, 545), (1150, 590), (1090, 592), (1050, 550), (1044, 505)], p=2.5)
    B.part('torso', 'pelvis', (289, 492, 1112)); B.tube([(262, 250), (316, 250), (330, 268), (354, 244), (376, 262), (392, 300), (392, 372), (380, 410), (372, 436), (356, 446), (354, 500), (222, 500), (222, 446), (206, 436), (198, 410), (186, 372), (186, 300), (202, 262), (224, 244), (248, 268)], [(1100, 250), (1138, 256), (1166, 288), (1192, 322), (1204, 360), (1202, 400), (1188, 440), (1180, 500), (1062, 500), (1048, 440), (1034, 390), (1032, 330), (1052, 282)], p=2.35, side=0, raw=1, n=12, ring=32)
    for mr in (0, 1): B.plate([(196, 262), (208, 232), (214, 228), (232, 250), (228, 270)], 1052, mr, hk=.9, hm=20)
    B.part('clock', 'torso', (289, 363, 1196)); B.disc(289, 363, 48, 1196, 9)
    B.part('head', 'torso', (289, 285, 1118)); B.tube([(246, 176), (262, 176), (262, 156), (276, 160), (279, 134), (294, 130), (302, 160), (318, 150), (318, 176), (334, 178), (333, 214), (330, 248), (318, 270), (300, 281), (278, 281), (260, 270), (248, 248), (245, 214)], [(1094, 186), (1110, 168), (1140, 168), (1160, 136), (1186, 180), (1193, 214), (1190, 242), (1178, 276), (1156, 274), (1128, 250), (1104, 238), (1092, 214)], p=2.2, n=11, ring=28)
    for q in ([(246, 200), (240, 152), (248, 148), (262, 176), (264, 196)], [(318, 176), (320, 150), (330, 154), (340, 180), (334, 206), (322, 200)]): B.plate(q, 1132, 0, hk=.9, hm=18)
    F8 = [([(256, 118), (266, 88), (280, 84), (284, 104), (272, 136), (258, 134)], 1118), ([(228, 140), (236, 118), (246, 122), (244, 148), (232, 157)], 1100), ([(311, 108), (318, 104), (333, 126), (332, 146), (318, 134)], 1126), ([(337, 144), (347, 134), (351, 152), (341, 158)], 1086), ([(343, 176), (356, 156), (362, 166), (352, 194), (343, 192)], 1078), ([(218, 166), (228, 160), (236, 180), (232, 194), (220, 186)], 1078), ([(227, 204), (238, 204), (241, 217), (230, 218)], 1090), ([(338, 206), (351, 203), (350, 216), (338, 218)], 1090)]
    for k in (0, 1):
        B.part('f' + 'ab'[k], 'head', (289, 170, 1100))
        for q, z in F8[k::2]: B.plate(q, z, 0, hk=1.0, hm=14, d=12, grid=9, wall=2.)
    for mr, L in ((0, 'R'), (1, 'L')):
        mx = lambda x: 578 - x if mr else x
        B.part('pad' + L, 'torso', (mx(192), 300, 1088)); B.tube([(112, 296), (124, 262), (168, 252), (198, 256), (206, 290), (204, 330), (190, 352), (150, 346), (112, 354), (100, 344)], [(1030, 300), (1040, 262), (1070, 246), (1112, 250), (1142, 288), (1152, 330), (1146, 350), (1026, 348)], mr, p=2.5, n=6)
        B.plate([(118, 268), (119, 214), (126, 212), (168, 254), (160, 268), (136, 276)], 1078, mr, hk=1.15, hm=30); B.plate([(96, 280), (99, 276), (128, 288), (124, 304), (108, 308)], 1082, mr, hk=1.15, hm=24)
        if not mr: B.part('gear', 'padR', (175, 316, 1150)); B.disc(175, 316, 26, 1150, 7)
        B.part('ua' + L, 'torso', (mx(168), 334, 1088)); B.tube([(118, 336), (188, 336), (192, 372), (186, 410), (166, 438), (120, 424), (108, 392)], [(1040, 336), (1130, 336), (1136, 380), (1120, 432), (1050, 432), (1036, 390)], mr, p=2.4)
        B.tube([(104, 408), (160, 414), (158, 458), (104, 452)], [(1040, 408), (1104, 408), (1108, 452), (1044, 452)], mr, p=2.2, n=3)
        B.part('fa' + L, 'ua' + L, (mx(130), 430, 1080)); B.tube([(66, 432), (82, 402), (96, 408), (104, 434), (152, 456), (152, 500), (136, 546), (98, 560), (64, 542), (62, 480)], [(1040, 404), (1064, 402), (1108, 430), (1150, 490), (1172, 540), (1120, 562), (1088, 548), (1052, 500), (1036, 440)], mr, p=2.5, n=8)
        B.part('ha' + L, 'fa' + L, (mx(102), 552, 1128))
        if name == 'titan2': B.fist(L, (mx(102), 552, 1112), ((-1 if not mr else 1) * .20, -1.), mr, 1.12)
        else: B.plate([(62, 550), (98, 540), (134, 550), (150, 606), (144, 620), (128, 612), (124, 600), (130, 640), (122, 662), (98, 654), (62, 614), (56, 580)], 1150, mr, hk=1.25, hm=44, wall=8., d=16, grid=13)
        B.part('th' + L, 'pelvis', (mx(238), 540, 1112)); B.tube([(204, 510), (216, 512), (252, 576), (276, 600), (270, 640), (256, 690), (182, 684), (172, 640), (180, 570)], [(1066, 512), (1160, 512), (1178, 560), (1174, 610), (1156, 688), (1074, 686), (1062, 620), (1060, 560)], mr, p=2.6, n=8)
        B.tube([(178, 672), (244, 676), (246, 726), (176, 722)], [(1076, 670), (1140, 674), (1140, 726), (1076, 726)], mr, p=2.2, n=3, grow=-3)
        B.part('sh' + L, 'th' + L, (mx(212), 698, 1112)); B.tube([(174, 690), (188, 678), (232, 680), (242, 700), (238, 744), (252, 748), (242, 800), (234, 868), (154, 866), (150, 800), (166, 742), (172, 736)], [(1070, 700), (1120, 676), (1170, 676), (1174, 712), (1152, 752), (1146, 800), (1132, 872), (1046, 868), (1050, 800), (1044, 750), (1066, 732)], mr, p=2.6, n=9)
        B.part('ft' + L, 'sh' + L, (mx(194), 868, 1090)); B.tube([(116, 926), (122, 898), (150, 862), (222, 862), (226, 892), (212, 930), (150, 934)], [(1036, 924), (1044, 876), (1090, 866), (1130, 868), (1172, 890), (1208, 916), (1200, 930)], mr, p=3.0, n=5, cap=.12)
    B.save(name, hd=dict(H=4.3))
if __name__ == '__main__':
    for q in sys.argv[3:]: globals()[q]()
