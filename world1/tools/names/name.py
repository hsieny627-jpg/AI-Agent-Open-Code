# 大招名字的大字 ➜ world1/nm/代號.webp（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 大招名字：刀鋒大字 ➜ 立體金屬框＋裡面鑲老師的圖（星空、水、火…）➜ 一張透明的圖
import numpy as np, cv2, sys, math
sys.path.insert(0, os.environ['W1S'] + '/nm'); from blade import lay, raster
R = os.environ['W1R'] + '/world1/ft/'; O = os.environ['W1S'] + '/nm/out/'
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def bl(a, s): return cv2.GaussianBlur(a, (0, 0), s) if s > .05 else a
def hx(c): return np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
def ramp(x, S):  # S ＝ [(0～1, '#顏色')…]
    p = [s[0] for s in S]; c = np.array([hx(s[1]) for s in S]); return np.stack([np.interp(x, p, c[:, i]) for i in range(3)], -1).astype(np.float32)
_N = {}
def noise(h, w, s, seed=1):
    r = np.random.RandomState(seed); a = r.rand(int(h / s) + 3, int(w / s) + 3).astype(np.float32); return cv2.resize(a, (w, h), interpolation=cv2.INTER_CUBIC)
def fbm(h, w, s, n=4, seed=1): o = 0; k = 1.; t = 0
def fb(h, w, s, n=4, seed=1):
    o = np.zeros((h, w), np.float32); k, t = 1., 0.
    for i in range(n): o += noise(h, w, max(2, s / 2 ** i), seed + i) * k; t += k; k *= .55
    return o / t
def tex(f, box=None):
    a = cv2.imread(f, cv2.IMREAD_COLOR)[..., ::-1].astype(np.float32) / 255
    if box: h, w = a.shape[:2]; a = a[int(box[1] * h):int(box[3] * h), int(box[0] * w):int(box[2] * w)]
    return a
def cover(a, h, w, fx=.5, fy=.5, z=1.):
    H, W = a.shape[:2]; k = max(h / H, w / W) * z; b = cv2.resize(a, (int(W * k) + 1, int(H * k) + 1), interpolation=cv2.INTER_CUBIC if k > 1 else cv2.INTER_AREA); y = int((b.shape[0] - h) * fy); x = int((b.shape[1] - w) * fx); return np.clip(b[y:y + h, x:x + w], 0, 1)
METAL = {   # 金屬的反光：從暗到亮（中間一條很亮的地平線）
 'gold': [(0, '#3a1602'), (.18, '#7a3606'), (.36, '#c8740f'), (.48, '#ffc53a'), (.56, '#fff6cf'), (.62, '#ffd765'), (.78, '#e08e16'), (.9, '#ffe48a'), (1, '#fffdf0')],
 'steel': [(0, '#0c1326'), (.2, '#2c3a5c'), (.38, '#6d80a8'), (.49, '#c6d4ee'), (.56, '#ffffff'), (.63, '#d3def4'), (.8, '#8496bd'), (.92, '#e6eeff'), (1, '#ffffff')],
 'violet': [(0, '#1a0638'), (.2, '#43158a'), (.38, '#8a45e0'), (.49, '#d6a6ff'), (.56, '#ffffff'), (.63, '#e2c0ff'), (.8, '#a05cf0'), (.92, '#f2dcff'), (1, '#ffffff')],
 'ice': [(0, '#052246'), (.2, '#0d5a9c'), (.38, '#33a4e6'), (.49, '#a6e9ff'), (.56, '#ffffff'), (.63, '#c6f3ff'), (.8, '#5cc0f0'), (.92, '#dff8ff'), (1, '#ffffff')],
 'dark': [(0, '#030409'), (.25, '#10131f'), (.45, '#2a3045'), (.55, '#5a6484'), (.62, '#30374e'), (.85, '#171b2b'), (1, '#8a95b8')]}
def light(H, S, k=1.):  # 高度 ➜ 每一點朝哪裡（光從左上前面來）➜ 反光的位置 0～1
    gx = cv2.Sobel(H, cv2.CV_32F, 1, 0, ksize=3) / 8 * k; gy = cv2.Sobel(H, cv2.CV_32F, 0, 1, ksize=3) / 8 * k; n = 1 / np.sqrt(gx * gx + gy * gy + 1); return -gx * n, -gy * n, n
GEO = {}
# 不發音的字母 ＝ 灰色石頭（老師 2026-12-26 訊息 67；位置跟 world1/_gy.js 一樣）
GY = {'SWORD': '.x...', 'TIME!': '...x.', 'BLACK': '...x.', 'HOLE': '...x', 'BEAM': '..x.', 'ICE': '..x', 'LIGHTNING': '..xx.....', 'FIRE': '...x', 'CLAWS': '...x.', 'FIREBALL': '...x....'}
def words(L, sp, trk, off, lead):
    """每一個字 ➜ (中間 x, 底下 y, 半個寬)（單位：大寫高 ＝ 1，還沒有斜）"""
    from blade import GS, CM, CAP
    o = []
    for i, s in enumerate(L):
        x, X = 0., []
        for c in s: w = GS[CM[ord(c)]].width; X.append((x * .94 / CAP, (x + w) * .94 / CAP)); x += w + trk
        k = 0
        for n in (sp or [len(s.rstrip('!'))] if i == 0 or not sp else [len(s)]): a, b = X[k][0], X[k + n - 1][1]; k += n; o.append(((a + b) / 2 + off * i * 2, i * (1 + lead) + 1., (b - a) / 2))
    return o
def name(L, metal='gold', face=None, glow='#ffb02a', out=None, W=1400, SS=2, lead=.47, off=.05, cutf=None, deco=None, cap=300, skew=.16, up=-.07, bev=.115, trk=74., pr=0., co=210, sp=None):
    """L ＝ 每一行的字；metal ＝ 框的金屬；face(h, w) ➜ 裡面的圖；up ＝ 往右上斜多少"""
    from blade import blade
    S = cap * SS; pad = int(S * (.42 if deco is None else .95)); Ps = []; gy = []; y = 0.; ww = 0
    for i, s in enumerate(L):
        P, w = lay(s, f=92., trk=trk, sx=.94); k = 1.; gy += [GY.get(s, '.' * len(s))[j] == 'x' for j, ch in enumerate(s) if ch != ' ' for _ in blade(ch, 92.)[0]]; Ps += [np.stack([p[:, 0] + off * i * 2, p[:, 1] + y], 1) for p in P]; y += 1 + lead; ww = max(ww, w + off * i * 2)
    M = np.array([[1, -skew], [up, 1 - up * skew]]); Q = [p @ M.T for p in Ps]; mn = np.min([q.min(0) for q in Q], 0); Q = [q - mn for q in Q]; WD = [(M @ np.array([a, b]) - mn, r) for a, b, r in words(L, sp, trk, off, lead)]; mx = np.max([q.max(0) for q in Q], 0); h, w = int(mx[1] * S + pad * 2), int((mx[0] + pr) * S + pad * 2)
    m = raster(Q, S, pad, (h, w)).astype(np.float32) / 255
    if cutf is not None: m = cutf(m, S, pad)
    hard = (m > .5).astype(np.uint8); D = np.maximum(cv2.distanceTransform(hard, cv2.DIST_L2, 0) - .5 + (m - .5) * (hard > 0) * 0, 0); DO = cv2.distanceTransform(1 - hard, cv2.DIST_L2, 0)
    b1 = S * bev * .235; b2 = S * bev * .62
    # 第一層：金屬框（尖尖的斜面 ➜ 屋頂形）；第二層：裡面凹下去的一片
    rim = np.minimum(D, b1 * 2 - D) ; rim = np.clip(rim, 0, None); Hr = bl(np.where(D < b1 * 2, rim, 0), SS * 1.3)
    nx, ny, nz = light(Hr, S, 1.7); t = .5 + .5 * (-nx * .45 - ny * .80) ; t = t + (fb(h, w, S * .5, 3, 3) - .5) * .10; mt = ramp(np.clip(t, 0, 1), METAL[metal])
    inn = np.clip(D - b1 * 2, 0, None); Hi = bl(np.minimum(inn, b2), SS * 1.6); ix, iy, iz = light(Hi, S, 1.15); it = -ix * .45 - iy * .80
    f = face(h, w, inn / S, D / S) if face is not None else ramp(np.clip(1 - (np.mgrid[0:h, 0:w][0] - pad) / (h - 2 * pad), 0, 1), METAL[metal])
    f = f * (1 + .85 * it[..., None]) + np.clip(it, 0, 1)[..., None] ** 2 * .55; a_in = sm(b1 * 2 - SS, b1 * 2 + SS * .6, D)[..., None]
    sh = (1 - sm(0, S * .022, inn))[..., None] * .55; f = f * (1 - sh)                      # 框投在裡面的影子
    c = mt * (1 - a_in) + np.clip(f, 0, 1.4) * a_in
    if any(gy):                                                                             # 灰色石頭：框和裡面都換成灰的，立體的光影留著
        assert len(gy) == len(Q), (len(gy), len(Q)); mg = (cv2.dilate(raster([q for q, g in zip(Q, gy) if g], S, pad, (h, w)), np.ones((3, 3), np.uint8)).astype(np.float32) / 255)[..., None]
        st = .56 + .16 * (fb(h, w, S * .10, 4, 77) - .5) + .10 * (1 - (np.mgrid[0:h, 0:w][0] - pad) / max(1, h - 2 * pad)); fg = (np.ones((h, w, 3), np.float32) * hx('#e6e9f0')) * st[..., None]; fg = (fg * (1 + .85 * it[..., None]) + np.clip(it, 0, 1)[..., None] ** 2 * .40) * (1 - sh)
        mtg = ramp(np.clip(t, 0, 1), [(0, '#15171d'), (.2, '#33363e'), (.38, '#5f636d'), (.49, '#a9adb7'), (.56, '#e4e6ec'), (.63, '#b9bcc6'), (.8, '#767a84'), (.92, '#c4c7d0'), (1, '#eef0f4')]); c = c * (1 - mg) + (mtg * (1 - a_in) + np.clip(fg, 0, 1.2) * a_in) * mg
    ed = (sm(b1 * 2 + SS * 1.8, b1 * 2, np.abs(D - b1 * 2) + b1 * 2 - SS * .2) * .0)[..., None]; c = c + ed
    # 反光：一道一道斜斜的亮光
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); s = (xx + yy * .55) / S; g = np.exp(-((s % 2.35 - .8) / .085) ** 2) * .34 + np.exp(-((s % 2.35 - 1.02) / .022) ** 2) * .30; c = c * (1 + g[..., None] * (1 - a_in * .45)) + g[..., None] * .06
    # 外面：深色的底（也有一點立體）、最外圈一條亮線、光暈
    o1, o2 = S * .058, S * .070; a0 = np.clip(m, 0, 1); a1 = sm(o1 + SS, o1 - SS, DO); a2 = sm(o2 + SS, o2 - SS, DO); Ho = bl(np.where(DO < o1, np.minimum(DO, o1 - DO), 0), SS); ox, oy, oz = light(Ho, S, 1.); dk = ramp(np.clip(.5 + .5 * (-ox * .45 - oy * .8), 0, 1), METAL['dark'])
    ex = np.zeros((h, w), np.float32); dd = int(S * .075)
    for i in range(1, 13): M2 = np.float32([[1, 0, dd * .75 * i / 12], [0, 1, dd * i / 12]]); ex = np.maximum(ex, cv2.warpAffine(a2, M2, (w, h)))          # 往右下的厚度
    gl = hx(glow); g1 = bl(np.maximum(a2, ex), S * .055); g2 = bl(np.maximum(a2, ex), S * .15); A = np.clip(g1 * .85 + g2 * .55, 0, 1); C = np.ones((h, w, 3), np.float32) * gl
    def over(C, A, c, a): A2 = a + A * (1 - a); return (c * a[..., None] + C * (A * (1 - a))[..., None]) / np.maximum(A2, 1e-4)[..., None], A2
    C, A = C, A * .78
    if deco is not None: C, A = deco(C, A, over, h, w, S, pad)
    C, A = over(C, A, np.ones((h, w, 3), np.float32) * hx('#04050d') * 1., ex); C, A = over(C, A, np.ones((h, w, 3), np.float32) * np.clip(gl * .95 + .05, 0, 1), a2); C, A = over(C, A, dk * .8, a1); C, A = over(C, A, np.clip(c, 0, 1), a0)
    im = np.dstack([np.clip(C, 0, 1), np.clip(A, 0, 1)]); im = np.dstack([im[..., :3] * im[..., 3:], im[..., 3]]); q = im[..., 3] > .02; yy = np.where(q.any(1))[0]; xx = np.where(q.any(0))[0]; oy, ox = max(0, yy[0] - 8), max(0, xx[0] - 8); im = im[oy:yy[-1] + 9, ox:xx[-1] + 9]; h, w = im.shape[:2]; k = co / S; GEO['g'] = [int(w * k), int(h * k), co, [[round((p[0] * S + pad - ox) * k), round((p[1] * S + pad - oy) * k), round(r * S * k)] for p, r in WD]]; im = cv2.resize(im, (int(w * k), int(h * k)), interpolation=cv2.INTER_AREA); im[..., :3] /= np.maximum(im[..., 3:], 1e-4); return np.clip(im, 0, 1)
def cell(f, n, c, r): a = tex(R + f); h, w = a.shape[0] // r, a.shape[1] // c; return a[(n // c) * h:(n // c) * h + h, (n % c) * w:(n % c) * w + w]
def put(C, A, over, h, w, S, pad, img, x, y, s, rot=0., k=1., fl=0, tint=None, sq=1.):
    """把老師的圖（黑底發光）放在字的後面：x、y ＝ 中心（大寫高 ＝ 1）、s ＝ 多高"""
    if fl: img = img[:, ::-1]
    H, W = img.shape[:2]; z = s * S / H; ca, sa = math.cos(rot), math.sin(rot); cx, cy = pad + x * S, pad + y * S; M = np.float32([[ca * z, -sa * z * sq, cx - ca * z * W / 2 + sa * z * sq * H / 2], [sa * z, ca * z * sq, cy - sa * z * W / 2 - ca * z * sq * H / 2]]); b = cv2.warpAffine(img, M, (w, h), flags=cv2.INTER_LINEAR if z > .6 else cv2.INTER_AREA, borderValue=(0, 0, 0))
    if tint is not None: l = b.max(-1, keepdims=True); b = l * hx(tint) * 1.1 + np.clip(l - .6, 0, 1) * 1.2
    a = np.clip((b.max(-1) - .035) * 1.7, 0, 1) * k; return over(C, A, np.clip(b / np.maximum(b.max(-1, keepdims=True), .05) * np.clip(b.max(-1, keepdims=True) * .55 + .50, 0, 1), 0, 1), np.clip(a, 0, 1))
def D(*L): 
    def f(C, A, over, h, w, S, pad):
        for z in L: C, A = put(C, A, over, h, w, S, pad, z[0](), *z[1], **(z[2] if len(z) > 2 else {}))
        return C, A
    return f
def vg(h, w, S, n=300, k=.35, seed=4): y = np.mgrid[0:h, 0:w][0] / h; return ramp(np.clip(1.06 - y + (fb(h, w, n, 4, seed) - .5) * k, 0, 1), S)
def galaxy(h, w, i, d): a = cover(tex(R + 'gal2.webp', (.08, .05, .92, .95)), h, w, .5, .5, 1.); a = a / (1 + .55 * a.mean(-1, keepdims=True)); n = fb(h, w, 170, 5, 31); st = (np.random.RandomState(3).rand(h // 5, w // 5) > .985).astype(np.float32); st = cv2.resize(cv2.GaussianBlur(st, (0, 0), .7), (w, h), interpolation=cv2.INTER_CUBIC); return np.clip(a * 1.15 + ramp(n, [(0, '#05041c'), (.5, '#1c0f5a'), (.75, '#5a1f9c'), (1, '#1f6fd8')]) * .55 + st[..., None] * 1.1, 0, 1)
def water(h, w, i, d): r = 1 - np.abs(fb(h, w, 190, 4, 12) * 2 - 1); return np.clip(vg(h, w, [(0, '#02286e'), (.3, '#0868c8'), (.55, '#1fb4ea'), (.8, '#8ceaff'), (1, '#ffffff')], 220, .5, 5) + sm(.86, .985, r)[..., None] * .55, 0, 1)
def lava(h, w, i, d): r = 1 - np.abs(fb(h, w, 120, 4, 21) * 2 - 1); return np.clip(vg(h, w, [(0, '#5a0502'), (.25, '#c41a04'), (.5, '#ff6a0a'), (.74, '#ffc42e'), (1, '#fffbd6')], 150, .7, 9) + sm(.88, .99, r)[..., None] * np.array([.5, .32, .05]), 0, 1)
def royal(h, w, i, d): return vg(h, w, [(0, '#081463'), (.35, '#1746d8'), (.7, '#4fa2ff'), (1, '#e8f7ff')])
def goldf(h, w, i, d): return vg(h, w, [(0, '#8a3a04'), (.3, '#e88a12'), (.6, '#ffd04a'), (.85, '#fff2b0'), (1, '#ffffff')], 300, .25)
def purple(h, w, i, d): return vg(h, w, [(0, '#22086a'), (.4, '#6a22e0'), (.75, '#bb7cff'), (1, '#fbeaff')], 260, .4)
def icef(h, w, i, d):
    r = np.random.RandomState(8); p = np.float32(r.rand(90, 2) * [w, h]); sd = cv2.Subdiv2D((0, 0, w, h)); [sd.insert((float(a), float(b))) for a, b in p]; F, _ = sd.getVoronoiFacetList([]); o = np.zeros((h, w), np.float32); [cv2.fillConvexPoly(o, np.int32(q), float(r.rand())) for q in F]; o = bl(o, 1.6); return np.clip(vg(h, w, [(0, '#0a4a9c'), (.4, '#2fa4ec'), (.75, '#a4ecff'), (1, '#ffffff')], 260, .3) * (.72 + .62 * o[..., None]), 0, 1)
def green(h, w, i, d): return vg(h, w, [(0, '#03402a'), (.4, '#10a45a'), (.75, '#7cf0a0'), (1, '#f2ffe8')])
def steelf(h, w, i, d): return vg(h, w, [(0, '#1a2a4c'), (.4, '#5a7ab4'), (.75, '#c6dcff'), (1, '#ffffff')], 260, .4)
def slash(C, A, over, h, w, S, pad):
    o = np.zeros((h, w), np.uint8)
    for k in range(3):
        a, b = np.array([w * .5 + (k - .55) * S * .62 + S * .62, pad * .42]), np.array([w * .5 + (k - 1.45) * S * .62 - S * .62, h - pad * .42]); t = np.linspace(0, 1, 60)[:, None]; c = a + (b - a) * t + np.array([1, .3]) * np.sin(np.pi * t) * S * .16; W_ = (np.sin(np.pi * t) ** .7) * S * .075; q = np.concatenate([c - [1, .35] * W_, (c + [1, .35] * W_)[::-1]]); cv2.fillPoly(o, [np.round(q * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
    m = o.astype(np.float32) / 255; g = np.clip(bl(m, S * .07) * 1.1, 0, 1); C, A = over(C, A, np.ones((h, w, 3), np.float32) * hx('#b23cff'), g); C, A = over(C, A, np.ones((h, w, 3), np.float32) * hx('#ffe9ff'), m); return C, A
def claw(m, S, pad):
    h, w = m.shape; o = np.zeros((h, w), np.uint8); y0, y1 = pad - S * .12, h - pad + S * .12
    for k in range(3):
        x = w * .50 + (k - 1) * S * .30; a, b = (x + S * .42, y0 + S * .1 * k), (x - S * .42, y1 - S * .1 * (2 - k)); q = []; N = 40
        for t in np.linspace(0, 1, N): wd = S * .030 * math.sin(math.pi * min(1, t * 1.02)) ** .6; q.append((a[0] + (b[0] - a[0]) * t + S * .05 * math.sin(math.pi * t) - wd, a[1] + (b[1] - a[1]) * t))
        for t in np.linspace(1, 0, N): wd = S * .030 * math.sin(math.pi * min(1, t * 1.02)) ** .6; q.append((a[0] + (b[0] - a[0]) * t + S * .05 * math.sin(math.pi * t) + wd, a[1] + (b[1] - a[1]) * t))
        cv2.fillPoly(o, [np.round(np.array(q) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
    return m * (1 - o.astype(np.float32) / 255)
T = {   # 代號：[每一行的字, 金屬, 裡面, 光的顏色, 後面的圖, 其他]
 'sword': lambda: name(['SKY', 'SWORD'], 'gold', royal, '#ffb830', deco=D((lambda: tex(R + 'tsw2.webp'), (1.95, 1.18, 3.0, .12), {'k': .95}))),
 'clock': lambda: name(['STOP', 'TIME!'], 'gold', purple, '#a05cff', deco=D((lambda: tex(R + 'clk.webp', (0, 0, .70, 1)), (1.75, 1.18, 2.9, .2), {'k': .95}))),
 'hole': lambda: name(['BLACK', 'HOLE'], 'violet', galaxy, '#8a4cff', deco=D((lambda: cell('brs.webp', 3, 4, 4), (1.85, 1.15, 3.7, -.1), {'k': 1.}))),
 'horse': lambda: name(['WATER', 'HORSES'], 'steel', water, '#3fc8ff', deco=D((lambda: tex(R + 'hors.webp'), (2.15, 1.05, 3.1, -.06), {'k': .92}))),
 'comet': lambda: name(['SHOOTING', 'STARS'], 'gold', lava, '#ff6a1a', deco=D((lambda: tex(R + 'comet.webp', (0, 0, 1, .5)), (2.75, .95, 1.9, -.30), {'k': 1.}), (lambda: tex(R + 'comet.webp', (0, .5, 1, 1)), (2.2, 2.1, 1.3, -.30), {'k': 1.}))),
 'beam': lambda: name(['STAR', 'BEAM'], 'steel', galaxy, '#4f9cff', deco=D((lambda: tex(R + 'gal2.webp'), (1.6, 1.15, 3.1, 0), {'k': .9}))),
}
H_ = os.environ['W1R'] + '/world1/h/'
def hc(f, n, c, r): a = tex(H_ + f); h, w = a.shape[0] // r, a.shape[1] // c; return a[(n // c) * h:(n // c) * h + h, (n % c) * w:(n % c) * w + w]
def elec(h, w, i, d): r = 1 - np.abs(fb(h, w, 210, 5, 44) * 2 - 1); return np.clip(vg(h, w, [(0, '#0a1a8a'), (.35, '#1f5cff'), (.7, '#6fd0ff'), (1, '#ffffff')], 240, .4, 6) + sm(.90, .985, r)[..., None] * .9, 0, 1)
def pinkv(h, w, i, d): return np.clip(vg(h, w, [(0, '#3a0a86'), (.35, '#8a2ce0'), (.65, '#ff7ad0'), (1, '#fff0ff')], 240, .4, 7), 0, 1)
def redf(h, w, i, d): return vg(h, w, [(0, '#5a0410'), (.35, '#d81c34'), (.7, '#ff7a5a'), (1, '#fff0e0')])
T.update({
 'dragon': lambda: name(['GOLDEN', 'DRAGON'], 'gold', goldf, '#ffb52e', pr=1.0, deco=D((lambda: tex(H_ + 'ultd.webp', (0, 0, 1, .5)), (2.45, .42, 2.45, -.05), {'k': 1.}))),
 'icebird': lambda: name(['ICE', 'BIRD'], 'ice', icef, '#6fd8ff', deco=D((lambda: tex(H_ + 'ultp.webp', (0, 0, .5, 1)), (1.45, 1.05, 3.6, .1), {'k': .95}))),
 'ltiger': lambda: name(['LIGHTNING', 'TIGER'], 'steel', elec, '#3f8cff', deco=D((lambda: tex(H_ + 'ultt.webp', (0, 0, .5, 1)), (3.9, 1.35, 3.0, -.05), {'k': .95})), pr=.5),
 'flion': lambda: name(['FIRE', 'LION'], 'gold', lava, '#ff6a1a', deco=D((lambda: tex(H_ + 'ultl.webp', (0, 0, .5, 1)), (1.95, 1.0, 3.2, -.08), {'k': .95})), pr=1.3),
 'claws': lambda: name(['TIGER', 'CLAWS'], 'gold', pinkv, '#c65cff', deco=lambda C, A, over, h, w, S, pad: slash(*D((lambda: cell('cir.webp', 2, 4, 2), (1.95, 1.15, 3.2, 0), {'k': .8}))(C, A, over, h, w, S, pad), over, h, w, S, pad)),
 'dpower': lambda: name(['DRAGON', 'POWER'], 'violet', galaxy, '#7a5cff', deco=D((lambda: cell('cir.webp', 6, 4, 2), (2.2, 1.15, 3.3, 0), {'k': .85}))),
 'light': lambda: name(['LIGHTNING'], 'gold', elec, '#ffd24a', deco=D((lambda: hc('fx.webp', 4, 3, 2), (2.5, .45, 3.0, 0), {'k': 1., 'sq': .9}))),
 'fireball': lambda: name(['FIREBALL'], 'gold', lava, '#ff5a14', sp=[4, 4], deco=D((lambda: cell('brs.webp', 1, 4, 4), (2.2, .42, 2.7, 0), {'k': .95}))),
 'cannon': lambda: name(['STAR', 'CANNON'], 'steel', royal, '#5fb4ff', deco=D((lambda: hc('fx.webp', 2, 3, 2), (2.9, .5, 3.0, 0), {'k': 1.}))),
 'laser': lambda: name(['LASER', 'BEAM'], 'ice', royal, '#4fd8ff', deco=D((lambda: hc('fx.webp', 3, 3, 2), (2.2, 1.1, 4.6, 1.5), {'k': .95}))),
 'robot': lambda: name(['SUPER', 'ROBOT'], 'gold', redf, '#ff8a3a', deco=D((lambda: cell('brs.webp', 12, 4, 4), (2.0, 1.15, 3.3, 0), {'k': .9}))),
})
if __name__ == '__main__':
    import os, json; os.makedirs(O, exist_ok=True)
    for k in (sys.argv[1:] or T): im = T[k](); cv2.imwrite(O + k + '.png', (np.dstack([im[..., 2::-1], im[..., 3]]) * 255).astype(np.uint8)); json.dump(GEO['g'], open(O + k + '.json', 'w')); print(k, im.shape, GEO['g'])
