# world1/tools/paint_layers.py — 老師給的「一張畫」➜ 有前後的好幾層（每一層背後補好、柔邊、齒輪拆開、瀑布會流）
#   python paint_layers.py 地方 [步驟…]      步驟：bg mask sky fill gear pack（不寫 ＝ 全部，約 2 分半）；中間的結果放 $W1ENV/pl/地方/，成品 world1/env/
#   一步開一個程式（記憶體 ≦ 2 GB）；mask 再一層一層分開。只重做一層 ＝ 步驟後面加那一層的名字（例：mask tw、fill tw，再 gear pack）
# 每一個地方一個設定檔 paint_z1.py（照抄一份改數字，就能切下一張畫）；座標一律 ＝ 原圖像素（1x），程式用放大 4 倍的圖、在 2 倍上做
import sys, os, json, time, importlib, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paint_seg import *
from scipy import ndimage as nd
from paint_gear import regear, hub_of, samp, D2
ALL = ['bg', 'mask', 'sky', 'fill', 'gear', 'pack']; ZN = sys.argv[1] if len(sys.argv) > 1 else 'z1'; CF = importlib.import_module('paint_' + ZN); STEP = sys.argv[2:] or ALL
# 設定檔一定要有 SRC SKY CANVAS HZ LAYERS，其他沒寫 ＝ 沒有那個東西（沒有雲海、沒有齒輪、沒有時鐘…）
for k, v in dict(UP=4, CLOUD=[], FRONT=[], ANCHOR=[], STAMP=[], FEATHER=14, SPR={}, GEARS=[], HUB=None, ER={}, CLK=None, SEG=None, BACK=None, FLOW={}, SWAY={}, SIZE={}, Q=(90, 92), ATLAS=(4096, 2048), PROPS={}).items():
    if not hasattr(CF, k): setattr(CF, k, v)
DUG = [n for n in CF.LAYERS if n in CF.ER or (CF.CLK and CF.CLK['layer'] == n)]                  # 齒輪、指針要挖掉的那幾層
ONLY = [s for s in STEP if s in CF.LAYERS]; TODO = [s for s in STEP if s in ALL]
if __name__ == '__main__' and (len(TODO) > 1 or (TODO == ['mask'] and len(ONLY) != 1)):
    for s in TODO:
        for q in [[n] for n in ONLY or CF.LAYERS] if s == 'mask' else [ONLY]: subprocess.run([sys.executable, os.path.abspath(__file__), ZN, s] + q, check=True)
    sys.exit()
OUT = ENV + '/pl/' + ZN; os.makedirs(OUT, exist_ok=True); HERE = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.join(HERE, '..', 'env')
K = 2; PIC = Pic(CF.SEG if CF.SEG and TODO and TODO[0] in ('bg', 'mask') else CF.SRC, CF.UP); W, H = PIC.w, PIC.h; A = cv2.resize(PIC.a, (W * K, H * K), interpolation=cv2.INTER_AREA).astype(np.float32) / 255   # 2x、RGB 0～1；SEG ＝ 找邊用另外一張（同樣大小）
def sv(n, a): np.save(OUT + '/' + n + '.npy', a.astype(np.float16) if a.dtype.kind == 'f' else a)
def ld(n): a = np.load(OUT + '/' + n + '.npy'); return a.astype(np.float32) if a.dtype.kind == 'f' else a
def show(n, a, s=1): cv2.imwrite(OUT + '/' + n + '.jpg', (np.clip(cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA), 0, 1)[..., ::-1] * 255).astype(np.uint8), [1, 88])
def poly(P, k=K, sh=None):
    m = np.zeros(sh or (H * K, W * K), np.uint8); P = P if isinstance(P[0][0], (list, tuple)) else [P]
    for p in P: cv2.fillPoly(m, [np.round(np.array(p, np.float64) * k * 16).astype(np.int32)], 1, cv2.LINE_8, 4)
    return m > 0
def soft(m, r): return cv2.GaussianBlur(m.astype(np.float32), (0, 0), r)
def disk(r): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
def dil(m, r): return cv2.dilate(m.astype(np.uint8), disk(r)) > 0
def ero(m, r): return cv2.erode(m.astype(np.uint8), disk(r)) > 0
def clean(m, a=150, hole=60):
    """小碎片、小洞拿掉（面積：2 倍圖的像素）"""
    L, n = nd.label(m); s = np.bincount(L.ravel()); m = (s >= a)[L] & (L > 0); L, n = nd.label(~m); s = np.bincount(L.ravel()); return ~((s >= hole)[L] & (L > 0))

# ---------- 1. 天空、雲在哪裡：從天空的點開始「倒水」，遇到黑色的描線就停 ----------
def step_bg():
    lab = cv2.cvtColor(cv2.GaussianBlur(A, (0, 0), 1.0), cv2.COLOR_RGB2LAB); gx = cv2.Scharr(lab, cv2.CV_32F, 1, 0) / 32; gy = cv2.Scharr(lab, cv2.CV_32F, 0, 1) / 32; g = np.sqrt((gx ** 2 + gy ** 2).sum(2)); L = cv2.cvtColor(cv2.GaussianBlur(A, (0, 0), .8), cv2.COLOR_RGB2LAB)[..., 0]; bh = cv2.morphologyEx(L, cv2.MORPH_CLOSE, disk(7)) - L
    w = nd.binary_opening(g < .8, iterations=1); Q, n = nd.label(w); sv('comp', Q.astype(np.int32))
    s1 = np.isin(Q, list(set(Q[int(y * K), int(x * K)] for x, y in CF.SKY) - {0})); sv('s1', s1)
    w = nd.binary_opening((g < 3.2) & (bh < 5) & (L > 42), iterations=1); R, n = nd.label(w); s2 = np.isin(R, list(set(R[int(y * K), int(x * K)] for x, y in CF.CLOUD) - {0})); sv('s2', s2 | s1)
# ---------- 2. 每一層的形狀 ＋ 柔邊 ----------
def pick(Q, L, r=5):
    """點到的那一塊（點在描線上 ➜ 找最近的一塊）"""
    o = set()
    for x, y in L:
        X, Y = int(x * K), int(y * K); q = Q[Y, X]
        if q == 0: z = Q[max(0, Y - r):Y + r + 1, max(0, X - r):X + r + 1]; z = z[z > 0]; q = np.bincount(z).argmax() if len(z) else 0
        if q: o.add(int(q))
    return np.isin(Q, list(o))
def layer_mask(n):
    c = CF.LAYERS[n]; m = poly(c['poly']); Q = ld('comp'); bg = ld('s2') if c.get('bg', 's2') == 's2' else ld('s1')
    if c.get('holes'): bg = bg | pick(Q, c['holes'])
    keep = np.zeros_like(m)
    for p in c.get('keep', []): keep |= poly(p)
    for q in c.get('sam', []):
        b = q['box']; l, _ = PIC.sam(tuple(b), q['pos'], q.get('neg', []), pick=q.get('pick')); l = cv2.resize(l, ((b[2] - b[0]) * K, (b[3] - b[1]) * K), interpolation=cv2.INTER_CUBIC) > 0; z = np.zeros_like(m); z[b[1] * K:b[3] * K, b[0] * K:b[2] * K] = l[:H * K - b[1] * K]; z = clean(z, 900, 200)
        if q.get('in'): z &= poly(q['in'])
        if q.get('sub'): m &= ~z
        else: keep |= z; m |= z
    r = c.get('grow', 2); bg = dil(bg & ~keep, r)                       # 描線的外半邊還給東西
    m = m & ~bg
    if c.get('force'): m &= ~dil(pick(Q, c['force']), r)                      # 一定要挖掉的洞（點一下）
    for p, lt in c.get('light', []): lab = cv2.cvtColor(A, cv2.COLOR_RGB2LAB); m &= ~(poly(p) & (lab[..., 0] > lt))                       # 這一塊裡很亮的（樹葉縫裡的天空）挖掉
    for p in c.get('cut', []): m &= ~poly(p)
    return clean(m, c.get('min', 400), c.get('hole', 260))
def step_mask():
    for n in CF.LAYERS:
        if ONLY and n not in ONLY: continue
        t = time.time(); c = CF.LAYERS[n]; m = layer_mask(n); [S.pop(k, None) for k in ('enc', 'dec')]; PIC.E.clear(); bx = c['box']; x0, y0, x1, y1 = [v * K for v in bx]; M_ = m[y0:y1, x0:x1]; I = A[y0:y1, x0:x1]; b = c.get('band', 3); tri = np.where(ero(M_, b), 1., np.where(dil(M_, b), .5, 0.)).astype(np.float32); e = poly(c['poly'])[y0:y1, x0:x1]
        for p in c.get('hard', []): q = poly(p)[y0:y1, x0:x1]; tri[q & (tri == .5)] = M_[q & (tri == .5)]
        al = matte(I, tri); al = np.where(dil(M_, b + 1), al, 0)
        for p, rr in c.get('fade', []): al = al * np.clip(soft(poly(p), rr * K)[y0:y1, x0:x1] * 1.15 - .07, 0, 1)                          # 下面慢慢變淡（泡在雲裡）
        sv(n + '_a', al); print(n, 'mask', M_.mean().round(3), round(time.time() - t, 1), 's', flush=True); prev(n)
def prev(n):
    c = CF.LAYERS[n]; x0, y0, x1, y1 = [v * K for v in c['box']]; al = ld(n + '_a')[..., None]; I = A[y0:y1, x0:x1]; h, w = al.shape[:2]; ck = (((np.arange(h)[:, None] // 40 + np.arange(w)[None] // 40) % 2) * .25 + .35)[..., None]; show('m_' + n, I * al + (1 - al) * ck * np.array([1, .2, 1]), min(1, 1500 / w))
# ---------- 3. 天空＋雲海：把所有東西拿掉、補平滑的天空，再用畫裡自己的雲「蓋章」補雲海（整張比原圖大，四邊都看不到邊） ----------
def step_sky():
    from scipy.interpolate import RBFInterpolator
    X0, Y0, X1, Y1 = CF.CANVAS; cw, ch = X1 - X0, Y1 - Y0; al = np.zeros((H * K, W * K), np.float32)
    for n, c in CF.LAYERS.items(): x0, y0, x1, y1 = [v * K for v in c['box']]; al[y0:y1, x0:x1] = np.maximum(al[y0:y1, x0:x1], ld(n + '_a')[:H * K - y0])
    u = dil(al > .02, 6)
    for p in CF.FRONT: u |= poly(p)
    a1 = cv2.resize(A, (W, H), interpolation=cv2.INTER_AREA); kn = ~(cv2.resize(u.astype(np.float32), (W, H), interpolation=cv2.INTER_AREA) > 0)
    if CF.BACK is not None:                                                       # 地平線下面不是雲海（峽谷、草原、山…）➜ 近的層後面用畫自己的筆觸補滿；下面的曲面只給天空用
        from paint_patch import patchfill
        o = CF.BACK; u = cv2.dilate((~kn).astype(np.uint8), disk(o.get('grow', 12))) > 0; ok = ~u
        for p in o.get('skip', []): ok &= ~poly(p, 1, (H, W))
        # 大概的顏色 ＝ 附近、差不多高度看得到的地方的平均 ➜ 遠近、霧的濃淡才會對（這麼大的洞叫 LaMa 猜會變黑）
        w = ok.astype(np.float32); g = 0; gw = 1e-9
        for sx, sy, f in ((60, 12, 1.), (300, 46, .02), (900, 60, .0006)): z = lambda q: cv2.GaussianBlur(q, (0, 0), sigmaX=sx, sigmaY=sy, borderType=cv2.BORDER_CONSTANT) * f; g = g + z(a1 * w[..., None]); gw = gw + z(w)
        g = np.where(u[..., None], g / gw[..., None], a1)
        a1 = patchfill(a1, u, ok, g); kn = np.ones_like(kn); show('back', a1, .6)
    low = H if CF.BACK is None else CF.HZ
    # 平滑的底：一小格一小格取樣 ➜ 曲面
    b = 14; P = []; V = []
    for y in range(0, low - b, b):
        for x in range(0, W - b, b):
            q = kn[y:y + b, x:x + b]
            if q.mean() > .8: P.append((x + b / 2, y + b / 2)); V.append(a1[y:y + b, x:x + b][q].mean(0))
    for (x, y, c) in CF.ANCHOR: P.append((x, y)); V.append(np.array(c, np.float32) / 255)
    P = np.array(P, np.float32); V = np.array(V, np.float32); g = 12; gx = np.arange(X0, X1 + g, g); gy = np.arange(Y0, Y1 + g, g); GX, GY = np.meshgrid(np.clip(gx, 4, W - 4), np.clip(gy, 4, 1500 if CF.BACK is None else low - b)); f = RBFInterpolator(P * [1, 1.6], V, neighbors=90, smoothing=60, kernel='thin_plate_spline'); G = f(np.stack([GX.ravel(), GY.ravel() * 1.6], 1)).reshape(GX.shape + (3,)).astype(np.float32); G = np.clip(cv2.GaussianBlur(G, (0, 0), 1.6), 0, 1)
    yy, xx = np.mgrid[0:ch, 0:cw].astype(np.float32); B = cv2.remap(G, xx / g, yy / g, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    show('sky_b', B, .4)
    # 雲的章：畫裡沒有東西擋住的雲（減掉自己的平均 ＝ 只留雲的明暗）
    R = np.random.RandomState(7); T = []
    for (x0, y0, x1, y1) in CF.STAMP:
        q = a1[y0:y1, x0:x1].copy(); w = ero(kn, 1)[y0:y1, x0:x1].astype(np.float32); s = 26; lo = cv2.GaussianBlur(q * w[..., None], (0, 0), s) / np.maximum(cv2.GaussianBlur(w, (0, 0), s), 1e-3)[..., None]; h, ww = w.shape; ex = np.minimum(np.minimum(np.arange(h) + .5, h - .5 - np.arange(h))[:, None] / (h * .34), np.minimum(np.arange(ww) + .5, ww - .5 - np.arange(ww))[None] / (ww * .30)); e = np.clip(ex, 0, 1); e = e * e * (3 - 2 * e) * cv2.GaussianBlur(ero(w > .5, 4).astype(np.float32), (0, 0), 4); T.append(((q - lo) * w[..., None], e.astype(np.float32), y0))
    D = np.zeros((ch, cw, 3), np.float32); y = CF.HZ + 14.
    while T and y < Y1 + 60:
        sc = np.interp(y, [450, 520, 640, 800, 1000, 1400], [.62, .95, 1.35, 1.9, 2.6, 3.6]); am = np.interp(y, [445, 480, 760, 950, 1200, 1450], [.55, 1.0, .95, .62, .42, .22]); x = X0 - R.rand() * 90
        while x < X1 + 60:
            d, e, ys = T[R.randint(len(T))]; s = sc * (.85 + .4 * R.rand()); fl = R.rand() < .5; ay = .55 if y < 475 else (.8 if y < 520 else 1.0); w_, h_ = int(e.shape[1] * s), int(e.shape[0] * s * ay); dd = cv2.resize(d[:, ::-1] if fl else d, (w_, h_), interpolation=cv2.INTER_CUBIC); ee = cv2.resize(e[:, ::-1] if fl else e, (w_, h_), interpolation=cv2.INTER_LINEAR)
            px, py = int(x - X0 - w_ / 2), int(y - Y0 - h_ / 2 + (R.rand() - .5) * 20 * sc); a0, b0, a2, b2 = max(px, 0), max(py, int(CF.HZ - Y0)), min(px + w_, cw), min(py + h_, ch)
            if a2 > a0 and b2 > b0: z = ee[b0 - py:b2 - py, a0 - px:a2 - px, None]; D[b0:b2, a0:a2] = D[b0:b2, a0:a2] * (1 - z) + dd[b0 - py:b2 - py, a0 - px:a2 - px] * z * am
            x += w_ * (.42 + .2 * R.rand())
        y += 22 * sc * 1.25
    tp = np.clip((yy + Y0 - CF.HZ - 4) / 26, 0, 1)[..., None]; F = B + D * tp
    if CF.BACK is not None:                                                       # 左右照鏡子接下去，畫的下面慢慢變成霧
        R = np.random.RandomState(5); z = sum((cv2.resize(R.rand(3 * 2 ** i, 4 * 2 ** i).astype(np.float32), (cw, ch), interpolation=cv2.INTER_CUBIC) - .5) * .5 ** i for i in range(4)); q = cv2.copyMakeBorder(a1, 0, 0, -X0, X1 - W, cv2.BORDER_REFLECT_101); ms = np.array(o['mist'], np.float32) / 255 if o.get('mist') else cv2.GaussianBlur(q[H - 90:].mean(0)[None], (0, 0), 120)[0]
        F = np.where((yy + Y0 >= 0)[..., None], cv2.copyMakeBorder(q, -Y0, Y1 - H, 0, 0, cv2.BORDER_REFLECT_101), F); t = np.clip((yy + Y0 - H + 30) / 170, 0, 1)[..., None]; t = t * t * (3 - 2 * t); F = F * (1 - t) + np.clip(ms * (1 + z[..., None] * .16), 0, 1) * t; a1 = F[-Y0:-Y0 + H, -X0:-X0 + W].copy()
    # 原本就看得到的地方 ➜ 用原圖（邊邊慢慢接）
    k2 = np.zeros((ch, cw), bool); k2[-Y0:-Y0 + H, -X0:-X0 + W] = kn; C = np.zeros((ch, cw, 3), np.float32); C[-Y0:-Y0 + H, -X0:-X0 + W] = a1; dt = cv2.distanceTransform(k2.astype(np.uint8), cv2.DIST_L2, 5); w = np.clip((dt - 1) / CF.FEATHER, 0, 1); w = w * w * (3 - 2 * w)
    # 接的地方顏色也要對：已知的「原圖 − 補的」往外擴散、慢慢變 0
    r = (C - F) * k2[..., None]; s = 18; kk = k2.astype(np.float32); ro = cv2.GaussianBlur(r, (0, 0), s) / np.maximum(cv2.GaussianBlur(kk, (0, 0), s), .02)[..., None]; do = cv2.distanceTransform((~k2).astype(np.uint8), cv2.DIST_L2, 5); F = F + ro * np.exp(-do / 26)[..., None]; O = np.clip(np.where(k2[..., None], F * (1 - w[..., None]) + C * w[..., None], F), 0, 1)
    for r0, r1, sg in ((0, -Y0 - 60, 46), (-Y0 - 60, -Y0 - 16, 20), (-Y0 - 16, -Y0 + 6, 7)): q = cv2.GaussianBlur(O[:-Y0 + 60], (0, 0), sigmaX=sg, sigmaY=2); wy = np.clip((r1 - np.arange(-Y0 + 60)) / 26, 0, 1)[:, None, None]; O[:-Y0 + 60] = O[:-Y0 + 60] * (1 - wy) + q * wy
    sv('sky', O); show('sky', O, .6)
# ---------- 4. 被前面東西擋住的地方補出來（LaMa）＋ 邊邊的顏色洗乾淨（減掉後面透過來的天空） ----------
def spread(a, w):
    """有顏色的地方往外擴散（給透明的地方用：縮小的時候邊邊才不會髒）"""
    if min(w.shape) < 4: return np.where(w[..., None] > .02, a, (a * w[..., None]).sum((0, 1)) / max(w.sum(), 1e-6))
    h, ww = w.shape; g = lambda x: cv2.resize(x, ((ww + 1) // 2, (h + 1) // 2), interpolation=cv2.INTER_AREA); sw = g(w); lo = spread(g(a * w[..., None]) / np.maximum(sw, 1e-5)[..., None], np.clip(sw, 0, 1)); up = cv2.resize(lo, (ww, h), interpolation=cv2.INTER_LINEAR); return a * w[..., None] + up * (1 - w[..., None])
def step_fill():
    X0, Y0, X1, Y1 = CF.CANVAS; S = ld('sky'); B = cv2.resize(S[-Y0:-Y0 + H, -X0:-X0 + W], (W * K, H * K), interpolation=cv2.INTER_CUBIC); N = list(CF.LAYERS); al = {n: ld(n + '_a') for n in N}
    def full(n): c = CF.LAYERS[n]; x0, y0, x1, y1 = [v * K for v in c['box']]; m = np.zeros((H * K, W * K), np.float32); m[y0:y1, x0:x1] = al[n][:H * K - y0]; return m
    for i, n in enumerate(N):
        c = CF.LAYERS[n]; x0, y0, x1, y1 = [v * K for v in c['box']]
        if ONLY and n not in ONLY:                                          # 只做其中一層：別層用上次做好的
            if os.path.exists(OUT + '/%s_c.npy' % n): q = ld(n + '_c')[:H * K - y0]; B[y0:y1, x0:x1] = B[y0:y1, x0:x1] * (1 - q[..., 3:]) + q[..., :3] * q[..., 3:]
            continue
        I = A.copy(); a = full(n); hm = np.zeros((H * K, W * K), bool); fr = np.zeros_like(hm)
        for p in c.get('hide', []): hm |= poly(p)
        if hm.any(): hm = dil(hm, 3)
        for m in N[i + 1:]: fr |= dil(full(m) > .03, 4)
        for p in CF.FRONT: fr |= poly(p)
        hole = hm | fr if c.get('under') else hm | (fr & ~(a > .97))
        for (cx0, cy0, cx1, cy1) in c.get('ctx', []):
            r = np.s_[cy0 * K:min(cy1, H) * K, cx0 * K:cx1 * K]; m = hole[r]; o = lama(np.where(m[..., None], 0, I[r]), m); w = soft(dil(m, 1), 1.5)[..., None]; w[m] = 1; I[r] = I[r] * (1 - w) + o * w
        if hm.any():
            e = soft(hm, 1.6) * hm; fa = np.ones_like(e)
            for p, rr in c.get('fade', []): fa *= np.clip(soft(poly(p), rr * K) * 1.15 - .07, 0, 1)
            a = np.maximum(a * (1 - hm), np.where(hm, np.maximum(e, dil(a > .5, 2) * hm), 0) * fa)
        I = I[y0:y1, x0:x1]; a = a[y0:y1, x0:x1]; b = B[y0:y1, x0:x1]; F = np.where((a > .04)[..., None], (I - (1 - a[..., None]) * b) / np.maximum(a, .04)[..., None], I); lo = cv2.erode(I, disk(3)); hi = cv2.dilate(I, disk(3)); F = np.clip(F, np.maximum(lo - .06, 0), np.minimum(hi + .02, 1)); w = np.clip((a - .35) / .5, 0, 1); F = spread(F, w); a = np.where(a < .012, 0, a)
        if hasattr(CF, 'extra'): q = CF.extra(n, np.dstack([F, a]).astype(np.float32), ENV, SITE); F, a = q[..., :3], q[..., 3]                          # 畫裡看不到的地方自己補完整
        sv(n + '_c', np.dstack([F, a])); B[y0:y1, x0:x1] = b * (1 - a[..., None]) + F * a[..., None]; h, ww = a.shape; ck = (((np.arange(h)[:, None] // 40 + np.arange(ww)[None] // 40) % 2) * .25 + .35)[..., None]; show('f_' + n, F * a[..., None] + (1 - a[..., None]) * ck * np.array([1, .2, 1]), min(1, 1500 / ww)); print(n, 'ok', flush=True)
    show('comp', B, .5); show('diff', np.abs(B - A) * 3, .4)
# ---------- 5. 齒輪、指針、霧 ----------
def sprite(d):
    """照畫的樣子重畫一個完整的齒輪（平塗＋深色描線＋淡淡的筆觸）；回傳 RGBA（0～1，沒有預乘）"""
    k = 6; R = d['px'] * k; n = int(R * 2 + 8 * k); c = n / 2; yy, xx = np.mgrid[0:n, 0:n].astype(np.float32); X = (xx + .5 - c) / R; Y = (yy + .5 - c) / R; r = np.hypot(X, Y); t = np.arctan2(Y, X); f = (t / (2 * np.pi) * d['n']) % 1; q = np.abs(f - .5) * 2            # q：0 ＝ 齒的正中間、1 ＝ 兩齒中間
    w0, w1 = .60, .36; u = np.clip((r - d['base']) / (1 - d['base']), 0, 1); half = w0 + (w1 - w0) * u; per = 2 * np.pi / d['n'] / 2
    dt = (half - q) * per * r; tooth = np.minimum(dt, 1 - r); s1 = np.maximum(tooth, d['base'] - r); rd = .012; s1 = -np.logaddexp(-s1 / rd, 0) * 0 + s1                                     # 齒 ∪ 圓盤
    ring = np.minimum(s1, r - d['rin']); a = (t / (2 * np.pi) * d['s']) % 1; at = np.abs(a - .5) * 2 * np.pi / d['s']; sp = d['sw'] * (.82 + .5 * np.clip(1 - r / d['rin'], 0, 1)) / 2 - np.abs(np.sin(at)) * r; sp = np.where(np.cos(at) > 0, sp, -1); sp = np.minimum(sp, d['rin'] + .02 - r); hub = d['hub'] - r; S_ = np.maximum(np.maximum(ring, sp), hub)
    aa = 1 / R; al = np.clip(S_ / aa + .5, 0, 1); e = d['ew']; ln = 1 - np.clip((S_ - e) / (aa * 3) + .5, 0, 1)
    if d['line']: ln = np.maximum(ln, (1 - np.clip((np.abs(r - d['line']) - e * .28) / (aa * 3) + .5, 0, 1)) * .85)
    if d.get('boss'):
        for rr, w in ((.19, .26), (.105, .30)): ln = np.maximum(ln, (1 - np.clip((np.abs(r - rr) - e * w) / (aa * 3) + .5, 0, 1)) * .8)
    rs = np.random.RandomState(3); nz = cv2.resize(rs.rand(14, 14).astype(np.float32), (n, n), interpolation=cv2.INTER_CUBIC) - .5; sh = 1 + nz * .10 + .05 * np.clip((r - d['rin']) / (d['base'] - d['rin']), 0, 1) * (r > d['rin']) + .10 * np.clip(1 - np.abs(S_ - e * 2.2) / (e * 1.2), 0, 1); face = np.array(d['face'], np.float32) / 255 * sh[..., None]
    if d.get('boss'): face = face * (1 + .16 * np.clip(1 - r / .10, 0, 1) - .10 * ((r > .105) & (r < .19)))[..., None]
    col = face * (1 - ln[..., None]) + np.array(d['edge'], np.float32) / 255 * ln[..., None]; m = n // k; col = cv2.resize(col * al[..., None], (m, m), interpolation=cv2.INTER_AREA); al = cv2.resize(al, (m, m), interpolation=cv2.INTER_AREA); return np.dstack([spread(col / np.maximum(al, 1e-3)[..., None], np.clip(al * 1.2, 0, 1)), al])
def hands():
    """時針、分針（深色、細長、有花樣），針尖朝上；一張圖左右各一支"""
    k = 6; W_, H_ = 24 * k, 72 * k; o = np.zeros((H_, W_ * 2), np.uint8); S4 = lambda p, x: np.round((np.array(p, np.float64) * k + [x, 0]) * 16).astype(np.int32)
    cv2.fillPoly(o, [S4([(12, 2), (13.1, 14), (14.6, 22), (13.2, 30), (13.6, 60), (14.6, 70), (9.4, 70), (10.4, 60), (10.8, 30), (9.4, 22), (10.9, 14)], 0)], 255, cv2.LINE_AA, 4)
    cv2.fillPoly(o, [S4([(12, 20), (13.6, 29), (17, 36), (13.8, 44), (14, 58), (15, 70), (9, 70), (10, 58), (10.2, 44), (7, 36), (10.4, 29)], W_)], 255, cv2.LINE_AA, 4)
    for x in (0, W_): cv2.circle(o, (int((12 + 0) * k) + x, int(60 * k)), int(5.2 * k), 255, -1, cv2.LINE_AA)
    hl = np.zeros_like(o); cv2.fillPoly(hl, [S4([(12, 32), (14, 36), (12, 41), (10, 36)], W_)], 255, cv2.LINE_AA, 4); cv2.circle(hl, (int(12 * k), int(60 * k)), int(2.3 * k), 255, -1, cv2.LINE_AA); cv2.circle(hl, (int(12 * k) + W_, int(60 * k)), int(2.3 * k), 255, -1, cv2.LINE_AA)
    a = cv2.resize(o, (48, 72), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; h = cv2.resize(hl, (48, 72), interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255; c = np.array([.235, .165, .125], np.float32) * (1 - h) + np.array([.86, .70, .44], np.float32) * h; return np.dstack([c, a])
def puff(w, h, seed, f=(3, 6, 12, 24)):
    """一團柔軟的雲霧（只有 alpha；顏色用淡淡的明暗）"""
    R = np.random.RandomState(seed); z = np.zeros((h, w), np.float32); am = 1.
    for q in f: z += (cv2.resize(R.rand(max(3, q * h // w + 2), q + 2).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC) - .5) * am; am *= .56
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); e = np.hypot((xx + .5) / w * 2 - 1, (yy + .5) / h * 2 - 1); a = np.clip((1 - e) * 1.55 + z * .85 - .18, 0, 1); a = a * a * (3 - 2 * a) * np.clip((1 - e) * 4, 0, 1); g = cv2.GaussianBlur(a, (0, 0), h * .05); gy = np.roll(g, h // 14, 0) - g; c = .93 + np.clip(gy * 1.2, -.12, .07); return np.dstack([np.repeat(c[..., None], 3, 2), a])
def step_gear():
    I4 = PIC.a[:getattr(CF, 'GEAR_H', H) * 4].astype(np.float32) / 255; hb = hub_of(I4, *CF.HUB) if CF.HUB else None; G = {}; AL = {}
    def a4(d):
        k = (d['ly'], d.get('al'))
        if k in AL: return AL[k]
        if k[1] == 'lum': o = np.clip((cv2.GaussianBlur(cv2.cvtColor(I4, cv2.COLOR_RGB2LAB)[..., 0], (0, 0), .7) - 46) / 14, 0, 1)                                  # 亮的 ＝ 齒輪、暗的 ＝ 後面的機器
        elif k[1] == 'sky': b = cv2.GaussianBlur(I4, (0, 0), .6); o = np.clip((b[..., 0] - b[..., 2]) * 255 / 24 + .9, 0, 1); o = np.maximum(o, np.clip((.44 - b.mean(2)) * 9, 0, 1))      # 藍的 ＝ 天空；暗的 ＝ 描線
        else: a = ld(k[0] + '_a'); o = np.zeros(I4.shape[:2], np.float32); x0, y0 = [v * 4 for v in CF.LAYERS[k[0]]['box'][:2]]; q = np.clip(cv2.resize(a, (a.shape[1] * 4 // K, a.shape[0] * 4 // K), interpolation=cv2.INTER_CUBIC), 0, 1); h, w = min(q.shape[0], o.shape[0] - y0), min(q.shape[1], o.shape[1] - x0); o[y0:y0 + h, x0:x0 + w] = q[:h, :w]
        AL[k] = o; return o
    erm = {}
    for n in CF.LAYERS: erm[n] = np.zeros((H, W), np.uint8); [cv2.fillPoly(erm[n], [np.round(np.array(p, np.float64) * 16).astype(np.int32)], 1, cv2.LINE_8, 4) for p in CF.ER.get(n, [])]
    for n, d in CF.SPR.items():       # 顏色 ＝ 畫裡看得到的整段環的平均（不是只有抄的那一小段，那裡可能剛好反光）
        t = np.arange(0, 360, 2.); z = np.linspace(d['rin'] + .04, d['root'] - .02, 7); X = d['c'][0] + d['r'][0] * z[:, None] * np.cos(t * D2); Y = d['c'][1] + d['r'][1] * z[:, None] * np.sin(t * D2); q = np.median(samp(I4, X * 4 - .5, Y * 4 - .5), 0); ok = erm[d['ly']][np.clip(Y.mean(0).astype(int), 0, H - 1), np.clip(X.mean(0).astype(int), 0, W - 1)] > 0; ok = ok if ok.sum() > 8 else np.ones(len(t), bool); d = dict(d, tone=list(np.median(q[ok], 0) * 255 * d.get('tk', 1))); G[n] = regear(I4, a4(d), d, d['px'], hb); sv('g_' + n, G[n])
    # 每一個齒輪四個角的明暗：畫裡看得到的那一段（環上）÷ 齒輪圖的平均 ➜ 四個角（最小平方，看不到的角 ＝ 平均）
    LT = []; Lu = lambda c: c @ np.array([.3, .59, .11], np.float32)
    for g in CF.GEARS:
        d = CF.SPR[g[4]]; er = erm[g[0]]; s = G[g[4]]; Rn = d['px']; t = np.arange(0, 360, 2.); z = np.linspace(d['rin'] + .03, d['root'] - .02, 9); q = samp(s[..., :3], Rn + 4 + Rn * z[:, None] * np.cos(t * D2), Rn + 4 + Rn * z[:, None] * np.sin(t * D2)); ls = np.median(Lu(q)); X = g[1][0] + g[2] * z[:, None] * np.cos(t * D2); Y = g[1][1] + g[3] * z[:, None] * np.sin(t * D2); lp = np.median(Lu(samp(I4, X * 4 - .5, Y * 4 - .5)), 0); m = np.clip(Y.mean(0).astype(int), 0, H - 1), np.clip(X.mean(0).astype(int), 0, W - 1); ok = er[m] > 0 if len(g) < 10 or not g[9] else np.ones(len(t), bool)
        if ok.sum() < 8: ok[:] = True
        y = (lp / ls)[ok]; u, v = np.cos(t[ok] * D2) * .82 * .5 + .5, np.sin(t[ok] * D2) * .82 * .5 + .5; M = np.stack([(1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v], 1); mu = np.median(y); k = .8; S = np.linalg.solve(M.T @ M + k * np.eye(4), M.T @ (y - mu)) + mu; LT.append([round(float(np.clip(v, .55, 1.5)), 2) for v in S]); print(g[4], 'light', LT[-1], 'tone', (np.median(q.reshape(-1, 3), 0) * 255).round())
    json.dump(LT, open(OUT + '/light.json', 'w'))
    sv('g_hand', hands()); sv('g_mist', puff(512, 200, 5)); sv('g_mist2', puff(384, 160, 11))
    w = sum(g.shape[1] for g in G.values()); o = np.ones((max([g.shape[0] for g in G.values()] + [1]), w + 1, 3), np.float32) * .6; x = 0
    for g in G.values(): h, q = g.shape[:2]; o[:h, x:x + q] = g[..., :3] * g[..., 3:] + o[:h, x:x + q] * (1 - g[..., 3:]); x += q
    show('gears', o)
    # 畫裡的齒輪挖掉、指針補掉
    for n in DUG:
        P = CF.ER.get(n, []); c = CF.LAYERS[n]; x0, y0 = c['box'][:2]; L = ld(n + '_c'); sh = L.shape[:2]
        if CF.CLK and CF.CLK['layer'] == n:
            m = np.zeros(sh, bool)
            for p in CF.CLK['hf']: m |= poly([(x - x0, y - y0) for x, y in p], K, sh)
            m = dil(m, 1); cx, cy = CF.CLK['c']; r = np.s_[int((cy - 44 - y0) * K):int((cy + 44 - y0) * K), int((cx - 44 - x0) * K):int((cx + 44 - x0) * K)]; I = L[r][..., :3]; o = lama(np.where(m[r][..., None], 0, I), m[r]); w = np.maximum(soft(m[r], 1.2), m[r])[..., None]; L[r[0], r[1], :3] = I * (1 - w) + o * w
            for (gx, gy, gr) in CF.CLK['wf']:
                yy, xx = np.mgrid[0:sh[0], 0:sh[1]]; m = np.hypot(xx / K + x0 - gx, yy / K + y0 - gy) < gr; q = gr * 2.1; r = np.s_[int((gy - q - y0) * K):int((gy + q - y0) * K), int((gx - q - x0) * K):int((gx + q - x0) * K)]; I = L[r][..., :3]; o = lama(np.where(m[r][..., None], 0, I), m[r]); w = np.maximum(soft(m[r], 1.2), m[r])[..., None]; L[r[0], r[1], :3] = (I * (1 - w) + o * w)
        e = np.zeros(sh, bool)
        for p in P: e |= poly([(x - x0, y - y0) for x, y in p], K, sh)
        L[..., 3] *= 1 - soft(e, .8); L[..., 3] = np.where(L[..., 3] < .02, 0, L[..., 3]); sv(n + '_d', L); a = L[..., 3:]; show('d_' + n, L[..., :3] * a + (1 - a) * np.array([.55, .70, .85]), min(1, 1500 / sh[1]))
# ---------- 6. 排成一張大圖（atlas）＋ 會動的地方（flow：水往哪裡流、sway：葉子搖）＋ 位置表寫進 terr.js ----------
def soft_rect(w, h, f): yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); return f((xx + .5) / w, (yy + .5) / h)
def pack_rects(R, W_, H_):
    """最大空白長方形（MaxRects，不轉方向）：R ＝ [(名字, 寬, 高)]；放不下回傳 None"""
    free = [(0, 0, W_, H_)]; out = {}
    for n, w, h in sorted(R, key=lambda r: -max(r[1], r[2]) * 4 - min(r[1], r[2])):
        b = None
        for (x, y, fw, fh) in free:
            if fw >= w and fh >= h:
                k = (min(fw - w, fh - h), max(fw - w, fh - h))
                if b is None or k < b[0]: b = (k, x, y)
        if b is None: return None
        _, x, y = b; out[n] = (x, y); nf = []
        for (fx, fy, fw, fh) in free:
            if x >= fx + fw or x + w <= fx or y >= fy + fh or y + h <= fy: nf.append((fx, fy, fw, fh)); continue
            if x > fx: nf.append((fx, fy, x - fx, fh))
            if x + w < fx + fw: nf.append((x + w, fy, fx + fw - x - w, fh))
            if y > fy: nf.append((fx, fy, fw, y - fy))
            if y + h < fy + fh: nf.append((fx, y + h, fw, fy + fh - y - h))
        free = [r for i, r in enumerate(nf) if not any(j != i and q[0] <= r[0] and q[1] <= r[1] and q[0] + q[2] >= r[0] + r[2] and q[1] + q[3] >= r[1] + r[3] and (q != r or j < i) for j, q in enumerate(nf))]
    return out
def step_pack():
    from PIL import Image
    AW, AH = CF.ATLAS; PD = 6; S = {}; T = {'hz': CF.HZ, 'w': W, 'h': H, 'cv': list(CF.CANVAS), 'l': [], 'g': [], 's': {}}; al4 = {}
    for n, c in CF.LAYERS.items():
        a = ld(n + ('_d' if n in DUG else '_c')); q = CF.SIZE.get(n, K) / K; m = a[..., 3] > .012; ys = np.where(m.any(1))[0]; xs = np.where(m.any(0))[0]; y0, y1, x0, x1 = max(0, ys[0] - 2), ys[-1] + 3, max(0, xs[0] - 2), xs[-1] + 3; a = a[y0:y1, x0:x1]; h, w = a.shape[:2]; bx = (c['box'][0] + x0 / K, c['box'][1] + y0 / K, w / K, h / K)
        if q != 1: p = cv2.resize(np.dstack([a[..., :3] * a[..., 3:], a[..., 3]]), (int(round(w * q)), int(round(h * q))), interpolation=cv2.INTER_AREA); u = p[..., 3]; a = np.dstack([spread(p[..., :3] / np.maximum(u, 1e-3)[..., None], np.clip(u * 1.2, 0, 1)), u])
        S[n] = a; al4[n] = (bx, a.shape[:2])
    for n in CF.SPR: S['g_' + n] = ld('g_' + n)
    for n in ('hand', 'mist', 'mist2'): S['g_' + n] = ld('g_' + n)
    bl = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1)); wh = lambda a: np.dstack([np.ones(a.shape + (3,), np.float32), a])
    S['g_ray'] = wh(soft_rect(64, 256, lambda x, y: bl(np.minimum(x, 1 - x) * 2.6) * bl(y * 5) * bl((1 - y) * 1.5))); S['g_glow'] = wh(soft_rect(160, 160, lambda x, y: np.clip(1 - np.hypot(x * 2 - 1, y * 2 - 1), 0, 1) ** 2.2))
    R = [(n, (a.shape[1] + PD * 2 + 3) // 4 * 4, (a.shape[0] + PD * 2 + 3) // 4 * 4) for n, a in S.items()]; pos = pack_rects(R, AW, AH); print('面積', sum(r[1] * r[2] for r in R) / AW / AH, '放得下' if pos else '放不下！'); assert pos
    O = np.zeros((AH, AW, 4), np.float32); FL = np.full((AH // 4, AW // 4, 3), .5, np.float32); FL[..., 2] = 0
    for n, a in S.items():
        x, y = pos[n]; h, w = a.shape[:2]; O[y:y + h + PD * 2, x:x + w + PD * 2] = cv2.copyMakeBorder(a, PD, PD, PD, PD, cv2.BORDER_REPLICATE); O[y:y + h + PD * 2, x:x + w + PD * 2, 3] = 0; O[y + PD:y + PD + h, x + PD:x + PD + w, 3] = a[..., 3]; uv = [(x + PD) / AW, 1 - (y + PD + h) / AH, (x + PD + w) / AW, 1 - (y + PD) / AH]
        if n in CF.LAYERS:
            bx = al4[n][0]; T['l'].append([n] + [round(v, 2) for v in bx] + [round(v, 5) for v in uv]); k = w / bx[2] / 4; ox, oy = (x + PD) / 4 - bx[0] * k, (y + PD) / 4 - bx[1] * k; r = np.s_[(y + PD) // 4:(y + PD + h) // 4 + 1, (x + PD) // 4:(x + PD + w) // 4 + 1]
            for (p, dx, dy, b) in CF.FLOW.get(n, []): m = np.zeros(FL.shape[:2], np.uint8); cv2.fillPoly(m, [np.round((np.array(p) * k + [ox, oy]) * 16).astype(np.int32)], 1, cv2.LINE_8, 4); m = cv2.GaussianBlur(ero(m > 0, max(1, int(b * k * .8))).astype(np.float32), (0, 0), max(.8, b * k * .6)); FL[r + (0,)] += (m * dx / 127.5)[r]; FL[r + (1,)] += (m * dy / 127.5)[r]
            for (p, s, b) in CF.SWAY.get(n, []): m = np.zeros(FL.shape[:2], np.uint8); cv2.fillPoly(m, [np.round((np.array(p) * k + [ox, oy]) * 16).astype(np.int32)], 1, cv2.LINE_8, 4); FL[r + (2,)] = np.maximum(FL[r + (2,)], (cv2.GaussianBlur(m.astype(np.float32), (0, 0), max(.8, b * k)) * s)[r])
        else: T['s'][n[2:]] = [round(v, 5) for v in uv]
    LT = json.load(open(OUT + '/light.json')); cl = lambda c: [round(v / 255, 3) for v in c] if c else 0; T['g'] = [[g[0], round(g[1][0], 2), round(g[1][1], 2), g[2], g[3], g[4], g[5], list(g[6]), cl(g[7]), LT[i], g[9] if len(g) > 9 else 0, cl(g[8])] for i, g in enumerate(CF.GEARS)]; T['c'] = [CF.CLK['layer'], CF.CLK['c'][0], CF.CLK['c'][1]] if CF.CLK else 0
    q8 = lambda a: (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8); os.makedirs(SITE, exist_ok=True)
    Image.fromarray(q8(O), 'RGBA').save(SITE + '/%sa.webp' % ZN, quality=CF.Q[0], method=6, exact=True, alpha_quality=95); Image.fromarray(q8(ld('sky'))).save(SITE + '/%ss.webp' % ZN, quality=CF.Q[1], method=6); Image.fromarray(q8(FL)).save(SITE + '/%sm.webp' % ZN, lossless=True, method=6); show('atlas', O[..., :3] * O[..., 3:] + (1 - O[..., 3:]) * .4, .35); show('flow', FL)
    f = os.path.join(HERE, '..', 'terr.js'); t = open(f, encoding='utf8').read(); mk = '/*PT:%s*/' % ZN; j = json.dumps(T, separators=(',', ':'), ensure_ascii=False)
    if mk in t: i = t.index(mk) + len(mk); e = t.index(mk, i); open(f, 'w', encoding='utf8').write(t[:i] + j + t[e:])
    else: print('terr.js 裡沒有', mk, '➜ 位置表：', OUT + '/table.json')
    open(OUT + '/table.json', 'w').write(j); print({n: os.path.getsize(SITE + '/%s%s.webp' % (ZN, n)) // 1024 for n in 'asm'}, 'KB')
if __name__ == '__main__':
    for s in TODO: t = time.time(); globals()['step_' + s](); print('---', s, *ONLY, round(time.time() - t, 1), 's', flush=True)
