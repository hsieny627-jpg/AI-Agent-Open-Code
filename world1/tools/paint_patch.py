# world1/tools/paint_patch.py — 補很大的洞：從同一張畫別的地方拿一小塊一小塊筆觸來拼（PatchMatch），大概的顏色先給它
#   patchfill(畫, 要補的地方, 可以拿來用的地方, 大概的顏色) ➜ 補好的畫（10 秒、0.7 GB）。kg ＝ 多聽「大概的顏色」的話：大 ➜ 顏色準、一塊一塊；小 ➜ 山的形狀連得起來。近的層走開以後，後面看得到的山、草原就是這樣補的；只用畫自己的筆觸，不會糊
import numpy as np, cv2
D = [(y, x) for y in (-4, -2, 0, 2, 4) for x in (-4, -2, 0, 2, 4)]                                  # 一小塊 ＝ 9✕9，隔一格看一點
def down(a, w, s):
    """縮小；w 是 0 的地方不算進去"""
    h, ww = w.shape; z = (max(1, round(ww * s)), max(1, round(h * s))); q = cv2.resize(w.astype(np.float32), z, interpolation=cv2.INTER_AREA); return cv2.resize(a * w[..., None].astype(np.float32), z, interpolation=cv2.INTER_AREA) / np.maximum(q, 1e-4)[..., None], q
def patchfill(img, hole, ok, guide, sc=(.0625, .125, .25, .5), it=(10, 8, 4, 3), kg=.35, ky=.35, seed=1):
    H, W = hole.shape; R = np.random.RandomState(seed); nn = None; img = img.astype(np.float32)
    for s, n in zip(sc, it):
        I, q = down(img, ~hole, s); h, w = q.shape; kn = q > .98; o = cv2.resize((ok & ~hole).astype(np.float32), (w, h), interpolation=cv2.INTER_AREA) > .98
        o = cv2.erode(np.pad(o, 5).astype(np.uint8), np.ones((9, 9), np.uint8))[5:-5, 5:-5] > 0; o[:4] = o[-4:] = False; o[:, :4] = o[:, -4:] = False; sy, sx = np.where(o)           # 來源：一整塊都是畫好的地方
        G = cv2.resize(cv2.GaussianBlur(guide.astype(np.float32), (0, 0), 1.5 / s), (w, h), interpolation=cv2.INTER_AREA); Ib = cv2.GaussianBlur(np.where(kn[..., None], I, G), (0, 0), 1.5); ty, tx = np.where(~kn); N = len(ty); ix = np.full((h, w), -1, np.int32); ix[ty, tx] = np.arange(N); P = 6; pad = lambda a: np.pad(a, ((P, P), (P, P)) + ((0, 0),) * (a.ndim - 2), mode='edge'); w2 = w + 2 * P
        Ip = pad(np.where(kn[..., None], I, 0)).reshape(-1, 3); Kp = np.where(pad(kn), 1., .55).astype(np.float32).ravel(); off = np.array([(y * w2 + x) for y, x in D]); tp = (ty + P) * w2 + tx + P; wt = Kp[tp[:, None] + off]; wt /= wt.sum(1, keepdims=True); Gt = G[ty, tx]
        if nn is None: j = R.randint(len(sy), size=N); qy, qx = sy[j].copy(), sx[j].copy()
        else:                                                                                       # 從小張的答案放大
            py, px, ph, pw = nn; r = h / ph; a, b = np.clip((ty / r).astype(int), 0, ph - 1), np.clip((tx / r).astype(int), 0, pw - 1); m = py[a, b] >= 0; qy = np.where(m, py[a, b] * r + ty - a * r, 0).astype(int); qx = np.where(m, px[a, b] * r + tx - b * r, 0).astype(int); qy = np.clip(qy, 0, h - 1); qx = np.clip(qx, 0, w - 1); bad = ~o[qy, qx] | ~m; j = R.randint(len(sy), size=N); qy[bad] = sy[j][bad]; qx[bad] = sx[j][bad]
        E = np.where(kn[..., None], I, G) if nn is None else None
        def vote(k):
            """每一格 ＝ 附近幾塊一起決定（愈像的說話愈大聲）"""
            A = np.zeros((h, w, 3), np.float32); B = np.zeros((h, w), np.float32); c0 = np.zeros((h, w), np.float32); Y = np.full((h, w), -1); X = np.full((h, w), -1); Y[ty, tx] = qy; X[ty, tx] = qx; c0[ty, tx] = np.exp(-C / max(1e-6, np.median(C)) * 1.5) if C is not None else 1
            for y in range(-k, k + 1):
                for x in range(-k, k + 1):
                    a, b = ty - y, tx - x; m = (a >= 0) & (a < h) & (b >= 0) & (b < w); a, b = np.clip(a, 0, h - 1), np.clip(b, 0, w - 1); m &= Y[a, b] >= 0; f = c0[a, b] * m; u, v = np.clip(Y[a, b] + y, 0, h - 1), np.clip(X[a, b] + x, 0, w - 1); A[ty, tx] += I[u, v] * f[:, None]; B[ty, tx] += f
            return np.where(kn[..., None], I, A / np.maximum(B, 1e-6)[..., None])
        C = None
        if E is None: E = vote(1)
        for t in range(n):
            Ep = pad(E).reshape(-1, 3)[tp[:, None] + off]
            def cost(a, b, m):
                c = np.full(N, np.inf, np.float32); k = np.where(m)[0]; e = Ip[((a[k] + P) * w2 + b[k] + P)[:, None] + off] - Ep[k]; c[k] = (np.einsum('ijk,ijk->ij', e, e) * wt[k]).sum(1); g = Gt[k] - Ib[a[k], b[k]]; c[k] += kg * (g * g).sum(1) * (.5 if t < n - 1 else .3) + ky * ((ty[k] - a[k]) / h) ** 2 * .1; return c
            C = cost(qy, qx, np.ones(N, bool))
            def tr(a, b):
                m = (a >= 0) & (a < h) & (b >= 0) & (b < w); m[m] = o[a[m], b[m]]; m &= (a != qy) | (b != qx); c = cost(a, b, m); z = c < C; qy[z] = a[z]; qx[z] = b[z]; C[z] = c[z]
            for st in ((6, 1) if s < .4 else (1,)):
                for y, x in ((0, st), (st, 0), (0, -st), (-st, 0)):                                       # 隔壁找到好的 ➜ 跟著他
                    a, b = ty - y, tx - x; m = (a >= 0) & (a < h) & (b >= 0) & (b < w); k = np.where(m, ix[np.clip(a, 0, h - 1), np.clip(b, 0, w - 1)], -1); tr(np.where(k >= 0, qy[k] + y, -1), np.where(k >= 0, qx[k] + x, -1))
            rr = max(h, w) * (1. if nn is None else .25)
            while rr >= 1.5: tr(qy + np.round((R.rand(N) * 2 - 1) * rr).astype(int), qx + np.round((R.rand(N) * 2 - 1) * rr).astype(int)); rr *= .35 if s > .4 else .5
            E = vote(2 if t < n - 1 else 1)
        Y = np.full((h, w), -1); X = np.full((h, w), -1); Y[ty, tx] = qy; X[ty, tx] = qx; nn = (Y, X, h, w)
    # 原來的大小：直接拿畫的格子（清楚），接縫的地方附近幾塊平均
    Y, X, h, w = nn; ty, tx = np.where(hole); r = H / h; A = np.zeros((len(ty), 3), np.float32); B = np.zeros(len(ty), np.float32)
    for y, x, f in ((0, 0, 1.), (0, 1, .5), (0, -1, .5), (1, 0, .5), (-1, 0, .5)):
        a, b = np.clip((ty / r).astype(int) + y, 0, h - 1), np.clip((tx / r).astype(int) + x, 0, w - 1); m = Y[a, b] >= 0; u = np.clip(np.round(Y[a, b] * r + ty - a * r).astype(int), 0, H - 1); v = np.clip(np.round(X[a, b] * r + tx - b * r).astype(int), 0, W - 1); m &= ~hole[u, v]; A += img[u, v] * (f * m)[:, None]; B += f * m
    O = img.copy(); z = B > 0; O[ty[z], tx[z]] = A[z] / B[z][:, None]; O[ty[~z], tx[~z]] = guide[ty[~z], tx[~z]]; return O
