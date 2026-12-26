# world1/_robe.py — 位階戰袍：老師給的四個方向圖（42 男戰神、43 女戰神、44 男、45 女 …）➜ 穿在主角身上的立體戰袍
#   主角的頭、臉、頭髮、手都不換，只換衣服；骨頭 ＝ 主角原來的骨頭 ➜ 跑、跳、出招全部動作都能用
#   python world1/_robe.py 圖的資料夾 輸出資料夾 名字 [男|女的 r.bin 資料夾]       圖 ＝ 放大 4 倍的 <號碼>_F.png（正面）_S.png（側面，臉朝左）_B.png（背面）
#   座標：老師的圖 1344x756；正面從 (140,40)、側面從 (715,40)、背面從 (915,40) 開始，每一個像素 2.6 格（量尺寸用的方格圖就是這樣畫的）
import sys, os, json, struct, importlib.util as iu, numpy as np, cv2
from math import pi
_h = os.path.dirname(os.path.abspath(__file__)); _a = sys.argv[1:]; sys.argv = [sys.argv[0]] + (_a[:2] if len(_a) > 1 else ['.', '.'])
def _im(n): s = iu.spec_from_file_location(n, os.path.join(_h, n + '.py')); m = iu.module_from_spec(s); s.loader.exec_module(m); return m
PR = _im('_prop'); SRC, OUT = _a[0], _a[1]; Z = 2.6; M1 = .002742          # M1 ＝ 圖的一個像素幾公尺（頭頂到腳底跟主角一樣高）
sm = lambda a, b, x: (lambda q: q * q * (3 - 2 * q))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
# 主角縫衣服那一刻的骨頭位置（公尺）；左邊是 L，右邊左右相反
J0 = dict(hips=(0, .966, -.007), spine=(0, 1.062, -.011), chest=(0, 1.169, -.007), uchest=(0, 1.293, -.004), neck=(0, 1.5, 0), head=(0, 1.587, .016), sh=(.028, 1.457, -.011), ua=(.169, 1.436, -.041), la=(.244, 1.19, -.048), ha=(.308, .952, -.007), ul=(.08, .945, -.007), ll=(.121, .528, -.014), ft=(.148, .122, -.057), to=(.174, .032, .053))
def tone(c):  # 白色的鎧甲：老師的圖是淡淡的米白，遊戲裡的太陽是金色的 ➜ 先調成乾淨的白，曬到太陽才會跟圖一樣（金色不動）
    c = np.asarray(c, np.float32); mx, mn = c.max(2), c.min(2); sa = (mx - mn) / np.maximum(mx, 1); k = (sm(.30, .16, sa) * sm(70, 130, mx) * (c[..., 0] >= c[..., 2] - 6))[..., None].astype(np.float32); g = c.mean(2, keepdims=True); w = g * np.array([.965, 1.0, 1.065], np.float32) * 1.05; return c * (1 - k * .85) + w * k * .85
class Robe:
    # cf ＝ 正面圖的中間在哪一格、cb ＝ 背面、cs ＝ 側面圖上身體的中心線、y0 ＝ 腳底
    def __init__(s, C):
        s.C = C; s.cf, s.cb, s.cs, s.y0 = C['cf'], C['cb'], C['cs'], C['y0']; s.k = M1 / Z; s.M = PR.Mesh(); s.wt = {}; s.im = {}; s.mk = {}; s.r = {}; s.kk = 'FBS'; s.mv = None; s.cl = None
        W, H = C.get('atlas', (2048, 2048)); s.W, s.H = W, H; s.col = np.zeros((H, W, 3), np.float32) + 70; x = 0
        for v in 'FSB':
            a = cv2.cvtColor(cv2.imread(os.path.join(SRC, '%s_%s.png' % (C['src'], v))), cv2.COLOR_BGR2RGB).astype(np.float32); s.im[v] = a; s.q = a.shape[1] / C['w'][v]      # 圖的像素 ÷ 格子
            m = PR.cut(a, C.get('tol', 14)); s.mk[v] = m.astype(np.uint8); z = C['z'][v]; e = cv2.erode(s.mk[v], np.ones((7, 7), np.uint8)); f = cv2.resize(PR.fillup(a, e), (int(round(C['w'][v] * z)), int(round(1820 * z))), interpolation=cv2.INTER_AREA); h, w = f.shape[:2]; assert x + w <= W and h <= H, (v, x + w, h); s.col[:h, x:x + w] = f; s.r[v] = (x, 0, z, w, h, 0, 0); x += w + 6
        s.fx, s.fy, s.fh = s.r['B'][0], int(round(1820 * C['z']['B'])) + 6, 0; s.tn = tone(s.col); s.col = s.tn; s.vw = dict(F='F', S='S', B='B'); s.fl = None; s.tf = None
    def uv(s, v, u, y): x, Y, z, w, h, u0, y0 = s.r[v]; return np.stack([(x + np.clip((np.asarray(u, float) - u0) * z, 1.5, w - 1.5)) / s.W, (Y + np.clip((np.asarray(y, float) - y0) * z, 1.5, h - 1.5)) / s.H], -1)
    def addv(s, k, v, u0, y0, u1, y1, fix, z=1.12):  # 從 v 那張圖切一塊，修好（fix(圖, 每格幾個像素) ➜ 圖）放進空的地方，叫做 k
        q = s.q; a = s.im[v][int(y0 * q):int(y1 * q), int(u0 * q):int(u1 * q)].copy(); a = fix(a, q); w, h = int((u1 - u0) * z), int((y1 - y0) * z)
        if s.fx + w + 4 > s.W: s.fx, s.fy, s.fh = s.r['B'][0], s.fy + s.fh + 4, 0
        assert s.fx + w <= s.W and s.fy + h <= s.H, (k, s.fx + w, s.fy + h); s.col[s.fy:s.fy + h, s.fx:s.fx + w] = tone(cv2.resize(a, (w, h), interpolation=cv2.INTER_AREA)); s.r[k] = (s.fx, s.fy, z, w, h, u0, y0); s.fx += w + 4; s.fh = max(s.fh, h)
    # 正面的格子 (u, y) ＋ 側面的格子 zs ➜ 公尺（zs 愈小 ＝ 愈前面）
    def X(s, u, y, zs):
        u, y, zs = (np.asarray(q, float) for q in (u, y, zs))
        if s.mv is not None: g = np.sign(u - s.cf); a, b = s.mv(np.broadcast_to(y, np.broadcast(u, y, zs).shape)); u, zs = u - g * a, zs - b      # a ＝ 往身體中間幾格、b ＝ 往前幾格
        return np.stack(np.broadcast_arrays((u - s.cf) * s.k, (s.y0 - y) * s.k, (s.cs - zs) * s.k), -1)
    def part(s, k, wt): s.M.part(k); s.wt[k] = wt
    def rows(s, P, ys):  # 多邊形在每一列的最左、最右
        P = np.asarray(P, float); L, R = [], []
        for y in ys:
            xs = []
            for a, b in zip(P, np.roll(P, -1, 0)):
                if (a[1] - y) * (b[1] - y) <= 0 and a[1] != b[1]: xs.append(a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]))
                elif a[1] == b[1] == y: xs += [a[0], b[0]]
            L.append(min(xs) if xs else np.nan); R.append(max(xs) if xs else np.nan)
        L, R = np.array(L), np.array(R); i = np.arange(len(L)); ok = ~np.isnan(L); return np.interp(i, i[ok], L[ok]), np.interp(i, i[ok], R[ok])
    def mir(s, P): return [(2 * s.cf - x, y) for x, y in P]
    def full(s, P): return list(P) + [(2 * s.cf - x, y) for x, y in P[::-1]]
    def tube(s, pf, ps, mr=0, p=2.6, n=0, ring=26, cap=.25, grow=0., side=1, smooth=1, ys=None):
        """一圈一圈疊起來：每一列的左右 ＝ 正面圖、前後 ＝ 側面圖（所以每個方向的輪廓都跟圖一樣）"""
        pf = s.mir(pf) if mr else list(pf); y0, y1 = min(q[1] for q in pf), max(q[1] for q in pf); v0, v1 = min(q[1] for q in ps), max(q[1] for q in ps); n = n or max(5, int(round((y1 - y0) / 24)) + 1); ys = np.linspace(y0 + .6, y1 - .6, n) if ys is None else np.asarray(ys, float); n = len(ys); vs = np.clip(ys, v0 + .6, v1 - .6)
        l, r = s.rows(pf, ys); f, b = s.rows(ps, vs)
        if smooth and n > 4: g = lambda a: np.convolve(np.pad(a, 1, mode='edge'), [.22, .56, .22], 'valid'); l, r, f, b = g(l), g(r), g(f), g(b)
        l, r, f, b = l - grow, r + grow, f - grow, b + grow; th = np.arange(ring + 1) / ring * 2 * pi; e = 2 / p; c, q = np.cos(th), np.sin(th); ux, uz = np.sign(c) * np.abs(c) ** e, np.sign(q) * np.abs(q) ** e
        P = [np.stack([(l[i] + r[i]) / 2 + (r[i] - l[i]) / 2 * ux, np.full(ring + 1, ys[i]), (b[i] + f[i]) / 2 - (b[i] - f[i]) / 2 * uz], -1) for i in range(n)]
        def end(i, d): c_ = P[i].mean(0); t = min(r[i] - l[i], b[i] - f[i]) * .5 * cap; return [np.stack([c_[0] + (P[i][:, 0] - c_[0]) * k, np.full(ring + 1, ys[i] + d * t * h), c_[2] + (P[i][:, 2] - c_[2]) * k], -1) for k, h in ((.82, .60), (.45, .92), (0., 1.))]
        s.shell(np.array((end(0, -1)[::-1] if cap else []) + P + (end(n - 1, 1) if cap else [])), side)
    def shell(s, P, side=1, ks=.86):  # 一片一片的曲面：朝前的看正面圖、朝後的看背面圖、朝旁邊的看側面圖
        r, c = P.shape[:2]; i = np.arange(r * c).reshape(r, c); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, b, d], 1), np.stack([b, e, d], 1)]); Q = P.reshape(-1, 3); W = s.X(Q[:, 0], Q[:, 1], Q[:, 2]); N = np.cross(W[F[:, 1]] - W[F[:, 0]], W[F[:, 2]] - W[F[:, 0]]); g = np.linalg.norm(N, axis=1) > 1e-12; F, N = F[g], N[g]; N /= np.linalg.norm(N, axis=1, keepdims=True)
        ct = W.mean(0); o = ((W[F].mean(1) - ct) * N).sum(1); F = F[:, ::-1] if o.sum() < 0 else F; N = -N if o.sum() < 0 else N; sc = np.stack([N[:, 2], -N[:, 2], np.abs(N[:, 0]) * (ks if side else 0)], 1); v = sc.argmax(1); g0 = s.M.g
        for k in range(3):
            f = F[v == k]
            if not len(f): continue
            u, ix = np.unique(f, return_inverse=True); q = Q[u]; w = s.kk[k]; s.M.tri(W[u], s.tx(w, q), ix.reshape(-1, 3), g0)
    def tx(s, w, q):  # s.cl(y) ＝ 側面圖最多看到哪一格（再過去是手臂）；s.fl(y) ＝ 正面圖離中間最多幾格；s.tf ＝ 這一塊自己的貼法
        if s.tf is not None: return s.tf(w, q)
        k = s.vw[w]
        if w == 'S': z = q[:, 2]; return s.uv(k, z if s.cl is None else np.minimum(z, s.cl(q[:, 1])), q[:, 1])
        d = q[:, 0] - s.cf; d = d if s.fl is None or w == 'B' else np.clip(d, -s.fl(q[:, 1]), s.fl(q[:, 1])); return s.uv(k, s.cf + d if w == 'F' else s.cb - d, q[:, 1])
    def sheet(s, m, q, base, hf, wall, d=12, grid=9, eps=1.1, back=1, view=None):
        """m ＝ 攤平的形狀（q 倍大）；base(x, y) ➜ 圖上的位置 (n,3) 和往外的方向 (n,3)；hf ＝ 每一點鼓起來多高 ➜ 前面、後面、旁邊的厚度"""
        L = PR.loops(m, eps * q, d * q); C = np.concatenate([l[0] for l in L]); hh, ww = m.shape; gx, gy = np.meshgrid(np.arange(grid * q * .5, ww, grid * q), np.arange(grid * q * .5, hh, grid * q)); A = np.concatenate([C, np.stack([gx.ravel(), gy.ravel()], 1)]); ins = cv2.erode(m, np.ones((int(grid * q * .5) | 1,) * 2, np.uint8)); k = np.ones(len(A), bool); g = A[len(C):]; k[len(C):] = ins[np.clip(g[:, 1].astype(int), 0, hh - 1), np.clip(g[:, 0].astype(int), 0, ww - 1)] > 0; A = A[k]; _, u = np.unique(np.round(A * 2), axis=0, return_index=True); A = A[np.sort(u)]
        S = cv2.Subdiv2D((-10, -10, ww + 20, hh + 20)); key = {}
        for i, p in enumerate(A): S.insert((float(p[0]), float(p[1]))); key[(round(float(np.float32(p[0])), 3), round(float(np.float32(p[1])), 3))] = i
        F = []; md = cv2.dilate(m, np.ones((3, 3), np.uint8)); bc = np.array([[1 / 3, 1 / 3, 1 / 3], [.6, .2, .2], [.2, .6, .2], [.2, .2, .6], [.46, .46, .08], [.08, .46, .46], [.46, .08, .46]])
        for t in S.getTriangleList():
            i = [key.get((round(float(t[j]), 3), round(float(t[j + 1]), 3))) for j in (0, 2, 4)]
            if None in i: continue
            p = bc @ A[i]; v = md[np.clip(p[:, 1].astype(int), 0, hh - 1), np.clip(p[:, 0].astype(int), 0, ww - 1)]
            if m[int(np.clip(p[0, 1], 0, hh - 1)), int(np.clip(p[0, 0], 0, ww - 1))] and v.mean() > .8: F.append(i)
        F = np.array(F); a = A[F]; ar = (a[:, 1, 0] - a[:, 0, 0]) * (a[:, 2, 1] - a[:, 0, 1]) - (a[:, 2, 0] - a[:, 0, 0]) * (a[:, 1, 1] - a[:, 0, 1]); F = F[np.abs(ar) > .5]
        SC = set(map(tuple, np.round(C * 2).astype(int))); e = np.array([(round(x * 2), round(y * 2)) in SC for x, y in A]); Q, N = base(A[:, 0], A[:, 1]); H = np.where(e, wall, hf(A[:, 0], A[:, 1])); O = Q + N * H[:, None]; W = s.X(O[:, 0], O[:, 1], O[:, 2]); Wi = s.X(Q[:, 0], Q[:, 1], Q[:, 2])
        nw = np.cross(W[F[:, 1]] - W[F[:, 0]], W[F[:, 2]] - W[F[:, 0]]); out = np.stack([N[:, 0], -N[:, 1], -N[:, 2]], 1)[F].mean(1); fl = (nw * out).sum(1) < 0; F[fl] = F[fl][:, ::-1]; nw[fl] *= -1; nw /= np.maximum(np.linalg.norm(nw, axis=1, keepdims=True), 1e-12)
        no = np.stack([N[:, 0], -N[:, 1], -N[:, 2]], 1); vv = (lambda n: np.full(len(n), 'FBS'.index(view)) if view else np.stack([n[:, 2], -n[:, 2], np.abs(n[:, 0]) * .92], 1).argmax(1)); g0 = s.M.g
        def put(Wp, F_, v, g):
            for k in range(3):
                f = F_[v == k]
                if len(f): u, ix = np.unique(f, return_inverse=True); s.M.tri(Wp[u], s.tx(s.kk[k], Q[u]), ix.reshape(-1, 3), g)
        fv = vv(no[F].mean(1)); put(W, F, fv, g0)
        if back: put(Wi, F[:, ::-1], fv, g0 + 1000)
        for l, hole in L:  # 旁邊的厚度
            l = np.concatenate([l, l[:1]]); Q1, N1 = base(l[:, 0], l[:, 1]); O1 = Q1 + N1 * wall; P1, P0 = s.X(*O1.T), s.X(*Q1.T); n1 = np.stack([N1[:, 0], -N1[:, 1], -N1[:, 2]], 1); v1 = vv(n1); r = len(l)
            for i in range(r - 1):
                w = s.kk[v1[i]]; uv = s.tx(w, Q1[i:i + 2]); P = np.stack([P1[i], P1[i + 1], P0[i], P0[i + 1]]); fn = np.cross(P[1] - P[0], P[2] - P[0]); mid = l[i:i + 2].mean(0); t = l[i + 1] - l[i]; pr = np.array([t[1], -t[0]]) / (np.linalg.norm(t) + 1e-9) * 2; x, y = np.clip(mid + pr, 0, [ww - 1, hh - 1]).astype(int); io = -1 if m[y, x] else 1; b0 = base(np.array([mid[0], mid[0] + pr[0] * io]), np.array([mid[1], mid[1] + pr[1] * io]))[0]; dr = s.X(*b0[1]) - s.X(*b0[0]); f = [[0, 1, 2], [1, 3, 2]] if (fn * dr).sum() > 0 else [[0, 2, 1], [1, 2, 3]]; s.M.tri(P, uv[[0, 1, 0, 1]], f, g0 + 2000)
    @staticmethod
    def sdf(polys, x0, y0, x1, y1, q=2.):  # 離邊邊多遠（裡面 ＋）
        w, h = int((x1 - x0) * q) + 1, int((y1 - y0) * q) + 1; m = np.zeros((h, w), np.uint8)
        for P in polys: cv2.fillPoly(m, [np.round((np.asarray(P, float) - [x0, y0]) * q).astype(np.int32)], 1)
        d = (cv2.distanceTransform(m, cv2.DIST_L2, 5) - cv2.distanceTransform(1 - m, cv2.DIST_L2, 5)) / q; return lambda x, y: cv2.remap(d, ((np.asarray(x, float) - x0) * q).astype(np.float32), ((np.asarray(y, float) - y0) * q).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    def wrap(s, cyl, pf=None, ps=None, pb=None, mr=0, th=(-180, 180), p=2.3, h=4., wall=3., g=4., d=12, grid=10, mid=45., soft=20., back=1, dome=.5, inner=0):
        """貼著身體彎的一片鎧甲：正面看是 pf 的形狀、旁邊看是 ps、背面看是 pb。cyl ＝ [(y, 中心 u, 半寬, 中心 z, 半深)…]；th ＝ 從哪個角度到哪個角度（0 ＝ 正前面、90 ＝ 外側、180 ＝ 後面）"""
        cyl = np.asarray(cyl, float); at = lambda y: [np.interp(y, cyl[:, 0], cyl[:, i]) for i in (1, 2, 3, 4)]; L = lambda P: [] if P is None else (P if isinstance(P[0], list) else [P]); pf, ps, pb = L(pf), L(ps), L(pb); al = np.concatenate([np.asarray(P, float)[:, 1] for P in pf + ps + pb]); y0, y1 = al.min() - 3, al.max() + 3; q = 2.; _, a, _, b = at((y0 + y1) / 2); R_ = (a + b) / 2 * pi / 180; t0, t1 = th; w, hh = int((t1 - t0) * R_ * q), int((y1 - y0) * q); X_, Y_ = np.meshgrid(np.arange(w) + .5, np.arange(hh) + .5); e = 2 / p
        def pos(x, y, gr=0.):
            t = np.radians(t0 + np.asarray(x, float) / (R_ * q)); y = y0 + np.asarray(y, float) / q; uc, a, zc, b = at(y); a, b = a + gr, b + gr; sn, cs = np.sin(t), np.cos(t); f = lambda c: np.sign(c) * np.abs(c) ** e; return uc - a * f(sn), y, zc - b * f(cs), t
        u, y, z, t = pos(X_, Y_); far = lambda P: s.sdf(P, -60, y0 - 40, 820, y1 + 40) if P else None; dF, dS, dB = far(pf), far(ps), far(pb); A = np.abs(np.degrees(t)); wS = sm(mid - soft, mid + soft, A); wB = sm(135 - soft, 135 + soft, A); vF = dF(u, y) if dF else np.full(u.shape, -99.); vS = dS(z, y) if dS else vF; vB = dB(s.cb - (u - s.cf), y) if dB else vS
        if inner: vS = np.where(t < 0, vF, vS)      # 裡面那一側（看不到側面圖）➜ 照正面的形狀
        D = vF * (1 - wS) + (vS * (1 - wB) + vB * wB) * wS; m = (D > 0).astype(np.uint8); full = t1 - t0 >= 359
        if full: m[:, :1] = m[:, -1:] = m[:, 1:2]
        n, lb, st, _ = cv2.connectedComponentsWithStats(m); m = np.isin(lb, [i for i in range(1, n) if st[i, 4] > 120 * q]).astype(np.uint8); m = np.pad(m, 1); dt = cv2.distanceTransform(m, cv2.DIST_L2, 5) / q; H = cv2.GaussianBlur(np.minimum(dome * dt, h).astype(np.float32), (0, 0), 2.5) + wall; smp = lambda x, y: H[np.clip(np.asarray(y).astype(int), 0, H.shape[0] - 1), np.clip(np.asarray(x).astype(int), 0, H.shape[1] - 1)]; sg = -1 if mr else 1
        def base(x, y):
            u, y, z, t = pos(np.asarray(x) - 1, np.asarray(y) - 1, g); N = np.stack([-np.sin(t) * sg, np.zeros_like(t), -np.cos(t)], 1); return np.stack([s.cf + sg * (u - s.cf), y, z], 1), N
        s.sheet(m, q, base, smp, wall, d, grid, back=back)
    def plate(s, P, zf, mr=0, h=4., wall=2.5, d=14, grid=11, view='F', back=1, dome=.5, nz=None):
        """平平的一片（翅膀、布、皇冠）：view='F' ＝ 正面的形狀，zf(u, y) ＝ 側面圖的位置；view='S' ＝ 側面的形狀，zf(z, y) ＝ 正面圖的位置"""
        P = np.asarray(P, float); q = 2.; o = P.min(0) - 4; w, hh = np.ceil((P.max(0) - o + 4) * q).astype(int); m = np.zeros((hh, w), np.uint8); cv2.fillPoly(m, [np.round((P - o) * q).astype(np.int32)], 1); dt = cv2.distanceTransform(m, cv2.DIST_L2, 5) / q; H = cv2.GaussianBlur(np.minimum(dome * dt, h).astype(np.float32), (0, 0), 2.5) + wall; smp = lambda x, y: H[np.clip(np.asarray(y).astype(int), 0, hh - 1), np.clip(np.asarray(x).astype(int), 0, w - 1)]; sg = -1 if mr else 1
        def base(x, y):
            a, y = np.asarray(x, float) / q + o[0], np.asarray(y, float) / q + o[1]
            if view == 'F': z = zf(a, y); dz = (zf(a + 1, y) - z); N = np.stack([-dz * sg * -1, np.zeros_like(a), -np.ones_like(a)], 1); N /= np.linalg.norm(N, axis=1, keepdims=True); return np.stack([s.cf + sg * (a - s.cf), y, z], 1), N
            u = zf(a, y); du = zf(a + 1, y) - u; N = np.stack([-np.ones_like(a) * sg, np.zeros_like(a), du], 1); N /= np.linalg.norm(N, axis=1, keepdims=True); return np.stack([s.cf + sg * (u - s.cf), y, a], 1), N
        s.sheet(m, q, base, smp, wall, d, grid, back=back, view=view)
    def disc(s, cx, cy, r, zs, h=5., mr=0, tilt=0., n=36, bk=0):  # 圓的扣環：正面是圖，往外轉 tilt 度；bk ＝ 在背後，看背面圖
        cx = 2 * s.cf - cx if mr else cx; th = np.arange(n + 1) / n * 2 * pi; rg = [(0, 1.), (.6, 1.), (.92, .92), (1., .45), (1., -1.)]; t = np.radians(tilt) * (-1 if cx > s.cf else 1); Q = np.array([np.stack([np.cos(th) * r * k, np.sin(th) * r * k, np.full(n + 1, h * q)], -1) for k, q in rg]); x, z = Q[..., 0] * np.cos(t) - Q[..., 2] * np.sin(t), Q[..., 0] * np.sin(t) + Q[..., 2] * np.cos(t)
        r_, c = Q.shape[:2]; i = np.arange(r_ * c).reshape(r_, c); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, b, d], 1), np.stack([b, e, d], 1)]); W = s.X(cx + x.ravel(), cy + Q[..., 1].ravel(), zs - z.ravel() * (-1 if bk else 1)); N = np.cross(W[F[:, 1]] - W[F[:, 0]], W[F[:, 2]] - W[F[:, 0]]); F = F[:, ::-1] if (N[:, 2].sum() < 0) != bool(bk) else F; U = cx + Q[..., 0].ravel() * .97; s.M.tri(W, s.uv('B', s.cb - (U - s.cf), cy + Q[..., 1].ravel() * .97) if bk else s.uv('F', U, cy + Q[..., 1].ravel() * .97), F)
    # ── 存檔：跟主角的 r.bin 同一個格式（一組 cloth），骨頭的名字 ➜ 主角自己的號碼
    def save(s, name, mat, bones, extra=None):
        P, U, N, F = s.M.done(46); pid = np.zeros(len(P), int); pid[F.ravel()] = np.repeat(s.M.pid, 3); A = np.zeros((len(P), len(bones)))
        for i, (k, _, _) in enumerate(s.M.pt):
            q = np.flatnonzero(pid == i + 1)
            for b, w in s.wt[k](P[q]): A[q, bones[b]] += np.broadcast_to(w, (len(q),))
        o = np.argsort(-A, 1)[:, :4]; w = np.take_along_axis(A, o, 1); w = np.maximum(w, 0); w /= np.maximum(w.sum(1, keepdims=True), 1e-9); o[w <= 0] = 0; w8 = np.round(w * 255).astype(int); w8[:, 0] += 255 - w8.sum(1); n = len(P); assert n < 65536; lo = P.min(0); sz = np.maximum(P.max(0) - lo, 1e-6)
        b = [np.round((P - lo) / sz * 65535).astype('<u2').tobytes(), np.round(np.clip(U, 0, 1) * 65535).astype('<u2').tobytes(), np.concatenate([np.round(N * 127), np.zeros((n, 1))], 1).astype('i1').tobytes(), o.astype('u1').tobytes(), w8.astype('u1').tobytes(), np.zeros((n, 2), 'u1').tobytes(), F.astype('<u2').tobytes()]; b = b''.join(b); b += b'\0' * (-len(b) % 4)
        H = dict(k='robe', n=n, t=len(F), lo=[round(float(v), 5) for v in lo], sz=[round(float(v), 5) for v in sz]); H.update(extra or {}); j = json.dumps(H, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); open(os.path.join(OUT, name + '.bin'), 'wb').write(struct.pack('<I', len(j)) + j + b)
        cv2.imwrite(os.path.join(OUT, name + 'c.webp'), cv2.cvtColor(np.clip(s.col, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, 88]); m = cv2.resize(mat, (s.W // 2, s.H // 2), interpolation=cv2.INTER_AREA); cv2.imwrite(os.path.join(OUT, name + 'm.webp'), cv2.cvtColor(np.clip(m, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, 82])
        print(name, '頂點', n, '面', len(F), {q: os.path.getsize(os.path.join(OUT, name + q)) // 1024 for q in ('.bin', 'c.webp', 'm.webp')}, 'KB')
# ── 骨頭的重量（P ＝ 公尺）──
one = lambda *B: (lambda P: [(b, w) for b, w in B])
def body(P): y = P[:, 1]; a = sm(1.03, 1.12, y); b = sm(1.13, 1.23, y); c = sm(1.25, 1.34, y); return [('hips', 1 - a), ('spine', a * (1 - b)), ('chest', b * (1 - c)), ('uchest', c)]
def arm(S):  # 袖子：肩膀、手肘慢慢彎
    def f(P): y = P[:, 1]; a = sm(1.47, 1.40, y); e = sm(1.235, 1.19, y); g = sm(1.18, 1.135, y); return [('shh' + S, (1 - a)), ('ua' + S, a * (1 - e)), ('el' + S, e * (1 - g)), ('la' + S, g)]
    return f
def leg(S):
    def f(P): y = P[:, 1]; a = sm(.99, .90, y); e = sm(.585, .535, y); g = sm(.52, .47, y); return [('hh' + S, 1 - a), ('ul' + S, a * (1 - e)), ('kn' + S, e * (1 - g)), ('ll' + S, g)]
    return f
def foot(S): return lambda P: (lambda t: [('ft' + S, 1 - t), ('to' + S, t)])(sm(.02, .075, P[:, 2]))
# ── 四張圖（42～45）的姿勢、位置幾乎一樣：同一套格子位置，每一件再改自己的地方 ──
def interp(L): a = np.asarray(L, float); return lambda y: np.interp(y, a[:, 0], a[:, 1])
C0 = dict(cf=386, cb=368, cs=222, y0=1790, w=dict(F=754, S=546, B=728), z=dict(F=1.12, S=1.12, B=.78))
ARM_MV = (interp([(330, -4), (430, -4), (662, 8), (890, -10)]), interp([(300, 28), (430, 36), (662, 47), (890, 54)]))      # 圖上的手 ➜ 主角的手（往中間、往前幾格）
LEGF = [(240, 870), (222, 940), (214, 1010), (211, 1080), (213, 1150), (214, 1200), (214, 1262), (206, 1300), (202, 1345), (195, 1400), (197, 1470), (203, 1540), (203, 1600), (188, 1650), (283, 1656), (276, 1600), (290, 1520), (310, 1450), (317, 1400), (315, 1345), (318, 1300), (322, 1262), (333, 1200), (345, 1130), (355, 1090), (366, 1000), (378, 930), (382, 870)]
LEGS = [(128, 870), (128, 940), (134, 1010), (140, 1060), (150, 1110), (160, 1160), (168, 1210), (175, 1262), (178, 1300), (195, 1345), (215, 1400), (232, 1470), (237, 1540), (236, 1600), (222, 1650), (327, 1656), (314, 1600), (322, 1530), (336, 1450), (335, 1400), (320, 1345), (312, 1300), (300, 1262), (300, 1200), (302, 1110), (304, 1050), (312, 980), (322, 870)]
ARMF = [(178, 430), (152, 480), (140, 540), (128, 600), (112, 660), (98, 720), (80, 790), (62, 860), (52, 896), (118, 896), (130, 860), (155, 800), (180, 745), (200, 700), (218, 650), (236, 590), (250, 530), (262, 480), (270, 430)]
ARMS = [(222, 430), (238, 500), (258, 560), (268, 620), (270, 690), (262, 750), (256, 830), (250, 896), (314, 896), (338, 840), (356, 760), (360, 690), (362, 620), (364, 560), (368, 500), (368, 430)]
def cyl_of(pf, ps, ys):  # 兩張圖的輪廓 ➜ 每一列的橢圓
    r = Robe.__new__(Robe); l, a = Robe.rows(r, pf, ys); f, b = Robe.rows(r, ps, ys); return [(y, (l[i] + a[i]) / 2, (a[i] - l[i]) / 2, (f[i] + b[i]) / 2, (b[i] - f[i]) / 2) for i, y in enumerate(ys)]
def build(src, name, o):
    s = Robe(dict(C0, src=src, **o.get('C', {}))); M = s.mir; LR = (('R', 0), ('L', 1)); on = lambda k: k not in o.get('no', ()); G = lambda k, d: o.get(k, d)
    # 身體
    s.cl = interp([(340, 180), (420, 170), (470, 160), (520, 205), (560, 258), (870, 262)])
    s.fl = interp(G('chL', [(340, 58), (372, 78), (400, 92), (425, 86), (470, 84), (500, 92), (520, 122), (560, 150), (650, 140)])); s.part('chest', body); s.tube(s.full(G('chF', [(352, 342), (318, 365), (285, 385), (262, 410), (250, 440), (246, 480), (246, 520), (238, 560), (244, 610), (256, 642)])), G('chS', [(172, 342), (150, 372), (126, 420), (100, 455), (84, 485), (80, 520), (82, 560), (90, 642), (322, 642), (332, 560), (336, 480), (332, 420), (322, 372), (300, 342)]), p=2.7, n=16, ring=36, cap=.12)
    s.fl = None; s.part('waist', body); WF, WS = s.full(G('waF', [(256, 600), (262, 640), (268, 690), (264, 745), (256, 800), (252, 850), (262, 905)])), G('waS', [(104, 600), (106, 680), (110, 750), (114, 800), (122, 850), (140, 905), (318, 905), (328, 850), (322, 800), (315, 750), (312, 690), (318, 600)]); s.tube(WF, WS, p=2.5, n=13, ring=32, cap=.3)
    wc = cyl_of(WF, WS, np.arange(604, 900, 20)); s.part('belly', body)
    if on('belly'): s.wrap(wc, G('beF', [(300, 596), (330, 608), (386, 636), (442, 608), (472, 596), (456, 660), (450, 752), (322, 752), (316, 660)]), G('beS', [(92, 600), (150, 600), (145, 752), (92, 752)]), th=(-75, 75), h=3, wall=3, g=2, mid=70, back=0)
    s.part('belt', one(('hips', 1))); s.tube([(258, 757), (252, 808), (520, 808), (514, 757)], [(106, 757), (109, 808), (326, 808), (322, 757)], p=2.5, n=4, ring=32, cap=0, grow=4, smooth=0); b = G('buckle', (385, 783, 38, 99, 13)); s.disc(b[0], b[1], b[2], b[3], h=b[4])
    # 前面的布
    def cloth(P): x, y = P[:, 0], P[:, 1]; t = sm(.97, .72, y); q = sm(-.05, .05, x); return [('hips', 1 - .72 * t), ('ulL', .72 * t * q), ('ulR', .72 * t * (1 - q))]
    s.part('loin', cloth); s.plate(G('loF', [(316, 806), (456, 806), (460, 900), (463, 975), (386, 1040), (307, 975), (312, 900)]), lambda u, y: 97 - (y - 806) * .035 + ((np.asarray(u, float) - 386) / 76) ** 2 * 26, h=1.5, wall=2, d=22, grid=22, view='F', back=0)
    # 腰兩邊一層一層的裙甲
    TC = [(700, 386, 136, 228, 112), (760, 374, 134, 230, 108), (800, 352, 130, 232, 100), (860, 330, 128, 234, 94), (920, 312, 121, 240, 88), (1000, 292, 111, 246, 86), (1070, 280, 107, 252, 84)]
    def tas(S): return lambda P: (lambda t: [('hips', 1 - t), ('ul' + S, t)])(sm(1.02, .80, P[:, 1]) * .68)
    s.cl = None
    def nohand(a, q):  # 側面圖：手和護手擋住裙甲 ➜ 一列一列用左右兩邊的顏色補起來
        b = a.copy(); P = np.array(G('hand0', [(252, 700), (344, 700), (368, 768), (328, 892), (318, 930), (304, 1000), (276, 1052), (222, 1062), (204, 1010), (202, 915), (238, 896), (247, 860), (250, 760)]), float); m = np.zeros(a.shape[:2], np.uint8); cv2.fillPoly(m, [np.round((P - [120, 700]) * q).astype(np.int32)], 1)
        for y in range(a.shape[0]):
            x = np.flatnonzero(m[y])
            if not len(x): continue
            l, r = max(0, x[0] - 3), min(a.shape[1] - 1, x[-1] + 3); L_, R_ = a[y, max(0, l - 6):l + 1].mean(0), a[y, r:r + 7].mean(0); R_ = L_ if s.mk['S'][min(s.mk['S'].shape[0] - 1, y + int(700 * q)), min(s.mk['S'].shape[1] - 1, r + int(120 * q))] == 0 or y / q + 700 < 905 else R_; t = np.linspace(0, 1, r - l + 1)[:, None]; b[y, l:r + 1] = L_ * (1 - t) + R_ * t
        g = cv2.GaussianBlur(b, (0, 0), 1.2 * q); k = cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 2)[..., None]; return b * (1 - k * .6) + g * k * .6
    if on('T'): s.addv('T', 'S', 120, 700, 362, 1085, nohand)
    T = G('tas', [
        ([(248, 716), (272, 724), (320, 757), (318, 803), (300, 800), (236, 772)], [(150, 748), (200, 728), (268, 720), (345, 738), (348, 774), (262, 764), (195, 778), (150, 802), (136, 795)], 15),
        ([(238, 763), (262, 770), (302, 802), (313, 830), (298, 862), (262, 866), (186, 912), (205, 848), (222, 800)], [(134, 832), (145, 805), (195, 775), (262, 762), (348, 772), (356, 860), (344, 910), (262, 908), (240, 904), (195, 878), (170, 866), (148, 862)], 11),
        ([(292, 860), (274, 921), (252, 924), (178, 982), (192, 905), (262, 858)], [(152, 862), (195, 868), (240, 895), (344, 900), (338, 935), (300, 978), (210, 952), (160, 924)], 7),
        ([(264, 918), (246, 990), (232, 1003), (172, 1064), (180, 972), (250, 916)], [(163, 918), (210, 942), (300, 968), (338, 926), (335, 995), (276, 1073), (215, 1031), (178, 996)], 3)])
    for S, m in LR:
        s.part('tas' + S, tas(S)); s.vw['S'] = 'T' if on('T') else 'S'
        for pf, ps, g in T: s.wrap(TC, pf, ps, mr=m, th=(-10, 170), g=g, h=3.5, wall=3, d=14, grid=14, p=2.2, back=0)
    s.vw['S'] = 'S'
    # 腿：一整條（膝蓋會彎）＋大腿甲、膝蓋、小腿的一片片
    lc = cyl_of(LEGF, LEGS, np.arange(880, 1650, 16)); ys = np.r_[np.linspace(872, 1220, 14), np.linspace(1236, 1352, 11), np.linspace(1372, 1654, 13)]
    for S, m in LR:
        s.part('leg' + S, leg(S)); s.tube(LEGF, LEGS, mr=m, ys=ys, ring=24, p=2.3, cap=.15)
        s.part('cui' + S, one(('ul' + S, 1))); s.wrap(lc, G('cuF', [(275, 1012), (300, 1030), (335, 1080), (362, 1111), (345, 1160), (333, 1232), (316, 1256), (214, 1256), (211, 1100), (212, 1070), (235, 1035)]), G('cuS', [(136, 1018), (160, 1020), (220, 1060), (262, 1095), (262, 1185), (265, 1230), (240, 1256), (165, 1256), (150, 1140), (138, 1060)]), mr=m, th=(-90, 150), g=4, h=4, wall=3, p=2.3, inner=1, d=15, grid=15, back=0)
        s.part('kn' + S, one(('kn' + S, 1))); KC = [(1190, 262, 62, 240, 78), (1250, 262, 62, 240, 78), (1300, 260, 61, 240, 77), (1340, 254, 56, 240, 60), (1375, 247, 50, 240, 44)]; s.wrap(KC, G('knF', [(258, 1196), (285, 1222), (319, 1268), (311, 1322), (245, 1370), (204, 1315), (203, 1262), (230, 1222)]), G('knS', [(158, 1206), (200, 1230), (252, 1268), (254, 1312), (200, 1368), (160, 1305), (158, 1260)]), mr=m, th=(-85, 110), g=3, h=9, wall=3, p=2.0, dome=.6, inner=1, back=0)
        if on('kfin'): s.plate(G('kfS', [(248, 1268), (275, 1242), (306, 1230), (300, 1262), (298, 1284), (318, 1326), (296, 1333), (268, 1322), (250, 1312)]), lambda z, y: 209 - (np.asarray(z, float) - 250) * .26, mr=m, view='S', h=3, wall=2.5)
        s.part('shk' + S, one(('ll' + S, 1))); s.wrap(lc, G('shF', [(202, 1342), (245, 1369), (318, 1320), (320, 1360), (240, 1416), (196, 1356)]), G('shS', [(196, 1362), (250, 1328), (277, 1352), (215, 1416), (200, 1412)]), mr=m, th=(-85, 105), g=2, h=3, wall=3, inner=1, back=0)
        # 鞋子：從腳尖到腳跟一圈一圈
        s.part('foot' + S, foot(S)); Zs = np.array([101, 108, 122, 145, 175, 205, 235, 262, 290, 315, 333, 338]); top = np.interp(Zs, [101, 115, 140, 170, 200, 228, 260, 300, 318, 336, 338], [1770, 1748, 1731, 1717, 1696, 1662, 1652, 1652, 1664, 1716, 1735]); bot = np.interp(Zs, [101, 115, 140, 200, 235, 262, 290, 338], [1773, 1783, 1788, 1788, 1782, 1776, 1778, 1766]); wd = np.interp(Zs, [101, 108, 122, 145, 175, 205, 260, 300, 333, 338], [6, 24, 38, 48, 52, 50, 42, 38, 28, 16]); cu = 190 + (Zs - 101) * .30; th = np.arange(21) / 20 * 2 * pi; e = 2 / 2.6; g = lambda c: np.sign(c) * np.abs(c) ** e; P = np.stack([np.stack([cu[i] + wd[i] * g(np.cos(th)), (top[i] + bot[i]) / 2 - (bot[i] - top[i]) / 2 * g(np.sin(th)), np.full(21, float(Zs[i]))], -1) for i in range(len(Zs))]); P[..., 0] = 2 * s.cf - P[..., 0] if m else P[..., 0]; s.shell(np.concatenate([np.repeat(P[:1].mean(1, keepdims=True), 21, 1), P, np.repeat(P[-1:].mean(1, keepdims=True), 21, 1)]), 1)
    # 手：袖子＋一片片的護甲（圖上的手比主角的手後面一點 ➜ mv）
    s.mv = lambda y, u: None; mv = lambda y: (ARM_MV[0](y), ARM_MV[1](y)); s.mv = mv; ac = cyl_of(ARMF, ARMS, np.arange(436, 892, 16)); ac = ac + [(930, 88, 34, 278, 37), (985, 84, 32, 276, 36)]; ay = np.r_[np.linspace(434, 612, 9), np.linspace(628, 700, 8), np.linspace(720, 894, 9)]
    for S, m in LR:
        s.part('arm' + S, arm(S)); s.tube(ARMF, ARMS, mr=m, ys=ay, ring=20, p=2.2, cap=.2); s.part('bnd' + S, one(('ua' + S, 1)))
        for pf, ps, g in G('bnd', [([(128, 498), (226, 478), (206, 535), (112, 552)], [(236, 500), (374, 498), (374, 535), (332, 557), (250, 536)], 13), ([(134, 545), (203, 540), (190, 573), (126, 588)], [(256, 540), (364, 542), (364, 568), (332, 594), (266, 573)], 9), ([(130, 583), (190, 571), (181, 601), (122, 617)], [(266, 572), (362, 575), (360, 603), (335, 625), (274, 606)], 5)]): s.wrap(ac, pf, ps, mr=m, th=(-55, 175), g=g, h=2.5, wall=3, d=12, grid=13, inner=1, back=0)
        s.part('elb' + S, one(('el' + S, 1)))
        if on('elb'): s.wrap(ac, G('elF', [(116, 618), (128, 655), (158, 676), (196, 674), (216, 659), (200, 702), (197, 737), (184, 730), (172, 700), (150, 692), (100, 700), (88, 660)]), G('elS', [(258, 670), (300, 655), (318, 643), (333, 652), (375, 620), (402, 682), (376, 744), (340, 712), (312, 704), (260, 714)]), mr=m, th=(-80, 175), g=5, h=6, wall=3, dome=.6, inner=1, back=0)
        s.part('gau' + S, one(('la' + S, 1))); s.wrap(ac, G('gaF', [(80, 688), (106, 706), (133, 750), (126, 790), (100, 826), (91, 880), (38, 903), (50, 850), (64, 760)]), G('gaS', [(258, 746), (300, 718), (336, 706), (364, 770), (320, 896), (286, 926), (243, 890), (254, 830)]), mr=m, th=(-25, 175), g=4, h=4, wall=3, inner=1, d=13, grid=13, back=0)
        if on('hand'): s.part('hnd' + S, one(('ha' + S, 1))); s.wrap(ac, G('haF', [(72, 896), (104, 896), (92, 945), (66, 952), (62, 920)]), G('haS', [(246, 902), (314, 898), (310, 962), (275, 975), (236, 950)]), mr=m, th=(20, 160), g=2, h=2.5, wall=2.5, back=0)
    # 肩甲：圓頂＋翅膀＋圓扣＋靠脖子的那一片
    DX = interp([(85, 296), (110, 268), (125, 246), (150, 214), (175, 198), (200, 192), (235, 196), (262, 206)])
    for S, m in LR:
        s.part('pau' + S, one(('shh' + S, .55), ('ua' + S, .45)))
        def dtex(w, q):  # 圓頂：側面圖後半邊沒有翅膀擋住 ➜ 前後都用這一半（中間 ＝ 菱形寶石那一條）
            o, fz = (198 - (s.cf - np.abs(q[:, 0] - s.cf))) / 88, (292 - q[:, 2]) / 96; an = np.arctan2(np.abs(fz), o); return s.uv('S', 327 + 60 * np.sin(np.clip(an, 0, pi)), np.maximum(q[:, 1], 330 + 40 * np.sin(np.clip(an, 0, pi))))
        s.tf = dtex if on('dtex') else None
        if on('dome'): s.tube(G('doF', [(200, 336), (160, 355), (135, 390), (120, 420), (115, 455), (107, 480), (85, 498), (100, 505), (186, 511), (206, 482), (236, 474), (262, 470), (272, 420), (264, 372), (244, 338)]), G('doS', [(262, 336), (232, 365), (208, 400), (200, 440), (212, 472), (238, 484), (250, 512), (350, 499), (383, 515), (392, 510), (383, 470), (388, 430), (385, 405), (372, 365), (352, 336)]), mr=m, p=2.3, n=13, ring=30, cap=.35)
        s.tf = None
        if on('wing'): s.plate(G('wiF', [(236, 444), (226, 378), (202, 350), (162, 306), (158, 326), (140, 300), (110, 251), (106, 280), (120, 312), (87, 288), (92, 312), (112, 342), (87, 338), (100, 363), (126, 386), (102, 382), (120, 405), (146, 421), (170, 440), (196, 456), (226, 458)]), lambda u, y: DX(u) - 9, mr=m, h=4, wall=2.5)
        if on('fin'): s.plate(G('fiS', [(199, 442), (200, 400), (215, 365), (250, 315), (300, 287), (320, 288), (334, 300), (322, 318), (300, 316), (262, 344), (232, 386), (222, 432)]), lambda z, y: 280 - (np.asarray(z, float) - 205) * .30, mr=m, view='S', h=3, wall=3)
        d = G('disc', (260, 460, 38, 192)); s.disc(d[0], d[1], d[2], d[3] - 6, h=8, mr=m, tilt=26); s.disc(d[0], d[1], d[2], 372, h=8, mr=m, tilt=-20, bk=1)
    s.mv = None
    # 領子
    s.part('col', one(('uchest', .45), ('neck', .55))); s.wrap([(315, 386, 54, 226, 64), (375, 386, 58, 226, 66)], G('ciF', [(330, 318), (350, 330), (374, 342), (386, 364), (398, 342), (422, 330), (442, 318), (438, 376), (334, 376)]), [(158, 335), (192, 318), (300, 316), (300, 376), (160, 376)], h=2, wall=3, g=0, d=12, grid=14, th=(-180, 180), back=0)
    if on('col2'): s.part('col2', one(('uchest', .85), ('neck', .15))); CO = G('coF', [(299, 302), (330, 289), (346, 310), (338, 350), (331, 373), (318, 388), (290, 380), (294, 345)]); s.wrap([(285, 386, 86, 250, 74), (350, 386, 91, 250, 78), (395, 386, 108, 246, 88)], [CO, s.mir(CO)], G('coS', [(186, 335), (215, 318), (255, 302), (305, 289), (345, 292), (345, 392), (190, 392)]), pb=G('coB', [(286, 300), (310, 288), (368, 282), (428, 288), (452, 300), (454, 345), (474, 352), (462, 384), (368, 388), (272, 384), (264, 352), (284, 345)]), h=3, wall=4, g=0, d=12, grid=13, th=(-180, 180), mid=52, soft=14)
    # 背後的披肩（布）
    if on('cowl'): s.part('cowl', body); s.wrap([(340, 386, 118, 222, 104), (400, 386, 134, 222, 116), (470, 386, 140, 214, 124), (520, 386, 140, 210, 124)], None, None, pb=G('cwB', [(262, 350), (368, 376), (474, 350), (494, 385), (480, 420), (452, 462), (368, 512), (286, 462), (258, 420), (244, 385)]), h=4, wall=3, g=8, d=15, grid=17, th=(110, 250), mid=20, soft=5, back=0)
    # 皇冠
    if on('crown'):
        s.part('crown', one(('head', 1))); s.kk = 'FBS'; CR = G('crF', [(300, 137), (299, 105), (287, 74), (308, 96), (318, 107), (332, 98), (326, 52), (347, 88), (366, 91), (374, 84), (386, 11), (398, 84), (406, 91), (425, 88), (446, 52), (440, 98), (454, 107), (464, 96), (485, 74), (473, 105), (472, 137), (452, 122), (425, 111), (402, 108), (386, 128), (370, 108), (347, 111), (320, 122)]); cz = G('crZ', lambda u, y: 118 + np.abs(np.asarray(u, float) - 386) * .33 + (np.asarray(u, float) - 386) ** 2 * .0095); s.plate(CR, cz, h=3, wall=2.6, d=9, grid=9)
        for S, m in LR: s.plate(G('crS', [(214, 104), (228, 116), (250, 129), (286, 141), (262, 145), (236, 142), (212, 128)]), lambda z, y: 299 - (np.asarray(z, float) - 214) * .06, mr=m, view='S', h=1.5, wall=2, d=9, grid=9)
    s.build = o; return s
def mats(s, o):  # 顏色 ➜ 金屬、亮度、發光
    c = np.clip(s.col, 0, 255).astype(np.uint8); g = PR.gold(c); a = cv2.GaussianBlur(c.astype(np.float32), (0, 0), 1.2); mx, mn = a.max(2), a.min(2); sat = (mx - mn) / np.maximum(mx, 1); wh = sm(.24, .12, sat) * sm(120, 175, mx); b = np.zeros(g.shape, np.float32)
    for v, x0, y0, x1, y1 in o.get('gem', [('F', 352, 438, 420, 552), ('S', 76, 440, 112, 545), ('S', 306, 738, 332, 778), ('S', 308, 398, 346, 444), ('F', 374, 74, 398, 110)]):
        X, _, z, w, h, _, _ = s.r[v]; i = slice(int(y0 * z), int(y1 * z)), slice(int(X + x0 * z), int(X + x1 * z)); q = a[i]; b[i] = np.maximum(b[i], sm(.10, .30, (q[..., 2] - q[..., 0]) / 255.) * sm(90, 180, q[..., 2]))
    return np.stack([np.clip(g * .85 + wh * .12, 0, 1), np.clip(.14 + g * .46 + wh * .34 + b * .3, 0, 1), b * .42], 2) * 255
def cape(s, name, o):  # 披風：照左右兩邊的線拉直成一張長方形（下面的缺口透明）
    k = o.get('cape', dict(y=(505, 1522), l=[(505, 203), (650, 188), (850, 162), (1000, 134), (1180, 94), (1350, 60), (1500, 38), (1522, 36)], hem=[(36, 1505), (60, 1486), (90, 1473), (130, 1467), (170, 1469), (210, 1486), (250, 1501), (292, 1514), (332, 1522), (344, 1400), (354, 1240), (361, 1150), (367, 1082)], hole=[(205, 505, 292, 512)])); W, H = 768, 1024; Y0, Y1 = k['y']; a = s.im['B']; q = s.q; yy = np.linspace(Y0, Y1, H); lx = interp(k['l'])(yy); rx = 2 * s.cb - lx; fx = np.linspace(0, 1, W)[None, :]; mx = (lx[:, None] + (rx - lx)[:, None] * fx); my = np.repeat(yy[:, None], W, 1); c = cv2.remap(cv2.GaussianBlur(a, (0, 0), max(.3, q / 2.4)), (mx * q).astype(np.float32), (my * q).astype(np.float32), cv2.INTER_LINEAR)
    hem = [(-40, Y0 - 9), *([(-40, k['hem'][0][1])]), *k['hem']]; hem = hem + [(2 * s.cb - x, y) for x, y in hem[::-1]]; d = Robe.sdf([hem], -60, Y0 - 20, 800, Y1 + 30, 3.); al = np.clip(d(mx, my) * 2.2 + .5, 0, 1); ok = (d(mx, my) > 3).astype(np.float32)
    for P in k.get('mask', []): ok *= (Robe.sdf([P], 0, Y0 - 20, 760, Y1 + 30, 2.)(mx, my) < 0)
    c = PR.fillup(c, ok); im = np.dstack([c, al * 255]).clip(0, 255).astype(np.uint8); cv2.imwrite(os.path.join(OUT, name + 'k.webp'), cv2.cvtColor(im, cv2.COLOR_RGBA2BGRA), [cv2.IMWRITE_WEBP_QUALITY, 86]); print('披風', os.path.getsize(os.path.join(OUT, name + 'k.webp')) // 1024, 'KB')
SET = {'42': dict(name='rb7m'), '43': dict(name='rb7w'), '44': dict(name='rb4m'), '45': dict(name='rb4w')}
def bones(f): b = open(f, 'rb').read(); l = struct.unpack('<I', b[:4])[0]; return {q[0]: i for i, q in enumerate(json.loads(b[4:4 + l])['bones'])}
if __name__ == '__main__':
    n = _a[2]; o = SET[n]; s = build(n, o['name'], o); s.save(o['name'], mats(s, o), bones(os.path.join(_h, 'h', 'b24r.bin'))); cape(s, o['name'], o)
