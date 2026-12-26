# world1/_shield.py — 老師的 3 面神盾（2026-12-26 訊息 77，48 號圖）➜ 立體：正面 ＝ 圖，鼓起來的厚度照側面圖；背面 ＝ 暗一點的同一張圖＋皮把手
#   python -I world1/_shield.py 圖的資料夾（s1.png s2.png s3.png ＝ 正面放大 4 倍）輸出資料夾 shd1 shd2 shd3
#   單位 ＝ 公尺；中心 ＝ 原點、正面朝 +z、上 ＝ +y；檔頭 h ＝ 多高、zb ＝ 把手在後面多遠
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _prop import *
SRC, OUT = sys.argv[1], sys.argv[2]
import _prop as PR; PR.SRC, PR.OUT = SRC, OUT
def ell(n): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n | 1, n | 1))
class Cap:  # 只要面、不要旁邊的厚度（厚度下面自己做：每一個地方一樣厚）
    def __init__(s, M): s.M = M
    def tri(s, *a, **k): s.M.tri(*a, **k)
    def grid(s, *a, **k): pass
class Shield:
    def __init__(w, f, H, W=1024, HH=640, n=632, tol=14):
        a = PR.rd(f); m = cut(a, tol); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, ell(5)); c, lb, st, _ = cv2.connectedComponentsWithStats(m); m = (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8); m = cv2.erode(m, ell(5)); ys, xs = np.flatnonzero(m.any(1)), np.flatnonzero(m.any(0)); y0, y1, x0, x1 = ys[0] - 4, ys[-1] + 5, xs[0] - 4, xs[-1] + 5; y0, x0 = max(y0, 0), max(x0, 0)
        w.a, w.m = a[y0:y1, x0:x1], m[y0:y1, x0:x1]; w.sh = w.m.shape; w.S = H / (ys[-1] - ys[0]); w.cx, w.cy = (xs[0] + xs[-1]) / 2 - x0, (ys[0] + ys[-1]) / 2 - y0; w.H = H; w.M = Mesh(); w.A = Atl(W, HH); w.W, w.HH = W, HH
        f = fillup(w.a, cv2.erode(w.m, ell(5))); z = min(n / w.sh[0], n / w.sh[1]); w.RF = w.A.add(cv2.resize(f, None, fx=z, fy=z, interpolation=cv2.INTER_AREA))
        # 背面：同一張圖，暗、偏冷、對比低一點
        g = f.mean(2, keepdims=True); b = (g * .62 + f * .38); b = b * np.array([.40, .43, .54]) + np.array([6., 8., 16.]); z2 = (W - w.RF[2] - 8) / w.sh[1]; z2 = min(z2, (HH - 90) / w.sh[0]); w.RB = w.A.add(cv2.resize(b.astype(np.float32), None, fx=z2, fy=z2, interpolation=cv2.INTER_AREA))
        bar = np.zeros((20, 96, 3), np.float32) + np.array([92., 58., 34.]); bar *= (1 - .55 * np.abs(np.linspace(-1, 1, 20)) ** 2)[:, None, None] * (1 - .25 * (np.arange(96) % 10 < 2))[None, :, None]; w.RL = w.A.add(bar, at=(w.RB[0] + 2, w.RB[1] + w.RB[3] + 8)); w.yy, w.xx = np.mgrid[0:w.sh[0], 0:w.sh[1]].astype(np.float32); w.x, w.y = (w.xx - w.cx) * w.S, (w.cy - w.yy) * w.S
    def X(w, x, y, z): return np.stack(np.broadcast_arrays((np.asarray(x) - w.cx) * w.S, (w.cy - np.asarray(y)) * w.S, np.asarray(z)), -1)
    def build(w, Z, name, edge=.018, grid=52, d=40, glow=None, zb=.075, kb=.6, lines=()):
        """Z ＝ 每一個像素往前鼓多少（公尺）"""
        Zs = cv2.GaussianBlur(Z.astype(np.float32), (0, 0), 3.); smp = lambda x, y: Zs[np.clip(np.round(y).astype(int), 0, w.sh[0] - 1), np.clip(np.round(x).astype(int), 0, w.sh[1] - 1)]; D = cv2.distanceTransform(w.m, cv2.DIST_L2, 5)
        gx, gy = np.meshgrid(np.arange(grid / 2, w.sh[1], grid), np.arange(grid / 2, w.sh[0], grid)); gx = gx + (np.arange(len(gy))[:, None] % 2) * grid / 2; P = [np.stack([gx.ravel(), gy.ravel()], 1)] + [np.asarray(l, float) for l in lines]
        for q in (12, 34): cc, _ = cv2.findContours((D > q).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE); P += [resamp(cv2.approxPolyDP(c, 1.6, True)[:, 0].astype(float), d * 1.1) for c in cc if len(c) > 60]
        q = np.concatenate(P); q = q[(q[:, 0] > 1) & (q[:, 1] > 1) & (q[:, 0] < w.sh[1] - 2) & (q[:, 1] < w.sh[0] - 2)]; q = q[D[q[:, 1].astype(int), q[:, 0].astype(int)] > 6]; key = np.round(q / 15).astype(int); _, u = np.unique(key, axis=0, return_index=True); q = q[np.sort(u)]
        uvF = lambda x, y: w.A.uv(w.RF, np.asarray(x) / w.sh[1], np.asarray(y) / w.sh[0]); uvB = lambda x, y: w.A.uv(w.RB, np.asarray(x) / w.sh[1], np.asarray(y) / w.sh[0]); E = edge / 2; Ze = lambda x, y: smp(x, y) + E
        A, F = relief(Cap(w.M), w.m, q, Ze, w.X, uvF, d=d, eps=2.2, wall=Ze, back=False); w.M.tri(w.X(A[:, 0], A[:, 1], Ze(A[:, 0], A[:, 1]) - edge), uvB(A[:, 0], A[:, 1]), F[:, ::-1])
        for l, hole in loops(w.m, 2.2, d):  # 邊邊的厚度
            g = np.concatenate([l, l[:1]]); z = Ze(g[:, 0], g[:, 1]); u = uvF(g[:, 0], g[:, 1]); w.M.grid(np.stack([w.X(g[:, 0], g[:, 1], z), w.X(g[:, 0], g[:, 1], z - edge)]), np.stack([u[:, 0], u[:, 0]]), np.stack([u[:, 1], u[:, 1]]))
        # 皮把手：上下兩個架子＋中間一根
        zc = float(smp(np.array([w.cx]), np.array([w.cy]))[0]) - E; hh = .15; r = .017; ze = [float(smp(np.array([w.cx]), np.array([w.cy - q * hh / w.S]))[0]) - E - .016 for q in (1, -1)]; zg = min(ze + [zc]) - zb * .8; pts = np.array([(0, hh, ze[0]), (0, hh * 1.02, (ze[0] + zg) / 2), (0, hh * .86, zg), (0, 0, zg - .006), (0, -hh * .86, zg), (0, -hh * 1.02, (ze[1] + zg) / 2), (0, -hh, ze[1])]); t = np.linspace(0, 1, len(pts)); T = np.linspace(0, 1, 22); G = np.stack([np.interp(T, t, pts[:, i]) for i in range(3)], 1); G = np.stack([np.convolve(np.pad(G[:, i], 1, mode='edge'), [.25, .5, .25], 'valid') for i in range(3)], 1); dG = np.gradient(G, axis=0); dG /= np.linalg.norm(dG, axis=1, keepdims=True); ax = np.array([1., 0, 0]); B = np.cross(dG, ax); th = np.arange(9) / 8 * 2 * np.pi; g = G[:, None] + r * (np.cos(th)[None, :, None] * ax * 1.35 + np.sin(th)[None, :, None] * B[:, None]); U = w.A.uv(w.RL, T[:, None] * np.ones((1, 9)), np.linspace(.05, .95, 9)[None] * np.ones((len(T), 1))); w.M.grid(g, U[..., 0], U[..., 1])
        c = w.A.c; q = cv2.GaussianBlur(c, (0, 0), 1.); gl = np.zeros(c.shape[:2], np.float32) if glow is None else np.clip(glow(q), 0, 1).astype(np.float32); x, y, ww, hh_ = w.RB; gl[y:y + hh_, x:x + ww] *= .5; mt = mats(c, gl, kb); PR.OUT = OUT; save(name, w.M, w.W, w.HH, c, mt, dict(h=round(w.H, 3), zb=round(zg, 4), zc=round(zc, 4), uf=[round(float(v), 5) for v in (w.RF[0] / w.W, w.RF[1] / w.HH, w.RF[2] / w.W, w.RF[3] / w.HH)]), 88, 40)
        f = os.path.join(OUT, name + 'm.webp'); m2 = cv2.imread(f); cv2.imwrite(f, cv2.resize(m2, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 78]); print(name + 'm.webp ➜', os.path.getsize(f) // 1024, 'KB')
def shd1():  # 金色羅盤圓盾
    w = Shield('s1.png', .90); R = w.H / 2; r = np.hypot(w.x, w.y) / R; th = np.arctan2(w.y, w.x); Z = .020 + .165 * (1 - np.clip(r, 0, 1) ** 1.5)
    for k in range(8):  # 八個角的星星：每一個角中間一條稜線
        L, wd = (.90, .115) if k % 2 == 0 else (.55, .095); a = k * np.pi / 4; u = (w.x * np.cos(a) + w.y * np.sin(a)) / R; v = np.abs(-w.x * np.sin(a) + w.y * np.cos(a)) / R; hw = wd * np.clip(1 - u / L, 0, 1); Z = np.maximum(Z, .020 + .165 * (1 - np.clip(r, 0, 1) ** 1.5) + np.where((u > 0) & (v < hw), .034 * (1 - v / np.maximum(hw, 1e-4)) * (.45 + .55 * np.clip(1 - u / L, 0, 1)), 0))
    Z += .020 * np.clip(1 - r / .13, 0, 1) ** .5; ln = []
    for k in range(8): a = k * np.pi / 4; L = .90 if k % 2 == 0 else .55; ln.append([(w.cx + np.cos(a) * R / w.S * q, w.cy - np.sin(a) * R / w.S * q) for q in np.linspace(.06, L, 12)])
    for q in (.13, .30, .45, .62, .78, .92): ln.append([(w.cx + np.cos(t) * R / w.S * q, w.cy - np.sin(t) * R / w.S * q) for t in np.linspace(0, 2 * np.pi, int(16 + 34 * q), endpoint=False)])
    w.build(Z, 'shd1', edge=.030, grid=120, d=46, lines=ln, glow=lambda c: sm(.30, .52, (c[..., 2] - c[..., 0]) / 255.) * sm(120, 200, c[..., 2]))
def shd2():  # 白鷹雙翼盾
    w = Shield('s2.png', 1.10); H = w.H; t = np.clip((w.yy - w.yy.min()) / w.sh[0], 0, 1); zc = np.interp(t, [0, .10, .22, .30, .42, .60, .80, 1], [.10, .15, .27, .275, .25, .19, .14, .10]) * H * .82; hw = np.array([(lambda q: (q[-1] - q[0]) / 2 if len(q) else 1.)(np.flatnonzero(r)) for r in w.m]); hw = np.maximum(cv2.GaussianBlur(hw.astype(np.float32).reshape(-1, 1), (0, 0), 25).ravel(), 60)[:, None]; q = np.clip(np.abs(w.xx - w.cx) / hw, 0, 1); Z = .012 + zc * (1 - q ** 1.25) * .92
    # 頭頂的光芒（圓圈＋尖刺）放在頭的後面；頭的邊邊往後彎
    k = w.sh[0] / 1342.; ax, ay = w.cx, 285 * k; rr = np.hypot(w.xx - ax, w.yy - ay) / k; halo = (rr > 97) & (rr < 292) & (w.yy < 322 * k) & (np.abs(w.xx - ax) < 184 * k); D = cv2.distanceTransform(w.m, cv2.DIST_L2, 5) / k; head = (rr <= 97) & (w.yy < 330 * k); Z = np.where(halo, .075, Z); Z = np.where(head, Z - .055 * np.exp(-D / 16.), Z); w.build(Z, 'shd2', edge=.024, grid=70, d=26, glow=lambda c: sm(.20, .42, (c[..., 2] - c[..., 0]) / 255.) * .35)
def shd3():  # 藍水晶蓮花盾
    w = Shield('s3.png', 1.00); R = w.H / 2; r = np.hypot(w.x, w.y) / R; th = np.arctan2(w.y, w.x); p8 = np.abs(np.cos(4 * th)); Z = .010 + .175 * (1 - np.clip(r, 0, 1) ** 1.2)
    for L, k in ((.36, .020), (.68, .022)): b = L * (.74 + .26 * p8 ** 2); Z += k * (lambda t: t * t * (3 - 2 * t))(np.clip((b - r) / .05, 0, 1))
    Z += .02 * np.clip(1 - r / .12, 0, 1) ** .5; ln = []
    for L in (.12, .36, .68):
        for e in (0, -.06): ln.append([(w.cx + np.cos(t) * R / w.S * (b + e), w.cy - np.sin(t) * R / w.S * (b + e)) for t in np.linspace(0, 2 * np.pi, int(24 + 60 * L), endpoint=False) for b in [L * (.74 + .26 * np.cos(4 * t) ** 2) if L > .2 else L]])
    w.build(Z, 'shd3', edge=.020, grid=90, d=40, lines=ln, glow=lambda c: sm(.10, .34, (c[..., 2] - c[..., 0]) / 255.) * sm(150, 235, c[..., 2]) * .55, kb=.7)
if __name__ == '__main__':
    for q in sys.argv[3:]: globals()[q]()
