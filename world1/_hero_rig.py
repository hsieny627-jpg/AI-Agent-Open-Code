# 會彎的 3D 主角：老師的三面圖（衣服、臉、頭髮）＋ VRoid 官方公開授權 CC0 的脖子、手 ➜ world1/h/<名字>.bin ＋ <名字>.webp（衣服）＋ <名字>f.webp（臉、頭髮、手）
# 用法：<有 numpy opencv pillow 的 python> world1/_hero_rig.py 放大兩倍的圖的資料夾 HairSample_Male.vrm 頭放大八倍的圖的資料夾
# 座標：X ＝ 正面圖往右（角色的左手邊），Y ＝ 圖的列（往下），Z ＝ 往前；單位 ＝ 老師那張 2000x1125 原圖的像素；K ＝ 一個像素幾公尺
import sys, os, json, struct, numpy as np, cv2
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); from _vrm import VRM; import _hero_head as HD
SRC, VF, HF = sys.argv[1], sys.argv[2], sys.argv[3]; OUT = os.path.join(HERE, 'h'); AW, AH = 2048, 2048; K = .00178; Y0 = 1081; D = np.pi / 180; rng = np.random.default_rng(7)
R = lambda f: np.asarray(Image.open(os.path.join(SRC, f)).convert('RGB')).astype(np.float32)
OR = dict(F=(215, 75), S=(885, 75), B=(1355, 75), W=(1215, 75)); IM = {k: R(k + '24.png') for k in OR}; CX = dict(F=429.5, S=985, B=1573)
def poly(P, sh, bl=0):
    m = Image.new('L', (sh[1], sh[0]), 0); ImageDraw.Draw(m).polygon([tuple(map(float, p)) for p in P], fill=255); m = np.asarray(m).astype(np.float32) / 255; return cv2.GaussianBlur(m, (0, 0), bl) if bl else m
def bgmask(a):
    mn, mx = a.min(2), a.max(2); bg = ((mn > 196) & (mx - mn < 17)).astype(np.uint8); h, w = bg.shape; m = np.zeros((h + 2, w + 2), np.uint8); b2 = bg.copy()
    for x, y in [(x, y) for x in range(4, w, 40) for y in (4, h - 5)] + [(x, y) for y in range(4, h, 40) for x in (4, w - 5)]:
        if b2[y, x] == 1: cv2.floodFill(b2, m, (x, y), 2)
    return (b2 != 2).astype(np.float32)
MK = {k: bgmask(IM[k]) for k in 'FSB'}
def pm(k, P, bl=0): ox, oy = OR[k]; return poly([((x - ox) * 2, (y - oy) * 2) for x, y in P], IM[k].shape, bl)
def look(k, img, x, y, inter=cv2.INTER_CUBIC): ox, oy = OR[k]; return cv2.remap(img, ((x - ox) * 2).astype(np.float32), ((y - oy) * 2).astype(np.float32), inter, borderMode=cv2.BORDER_REPLICATE)
_m = pm('F', [(411, 239), (448, 239), (445, 250), (438, 262), (421, 262), (414, 250)], 2)[..., None]; IM['F'] = IM['F'] * (1 - _m) + np.array([233, 231, 238], np.float32) * _m  # 領口的缺口（皮膚色）補成白布
def tab(*L): a = np.array(L, float); return lambda t: np.interp(t, a[:, 0], a[:, 1])
sm = lambda a, b, x: (lambda q: q * q * (3 - 2 * q))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
sp = lambda v, e: np.sign(v) * np.abs(v) ** e
def fillup(c, m, wrap=True):  # 看不到的地方：用旁邊的顏色慢慢補
    h, w = m.shape; p = w // 3 if wrap else 0
    if p: c = np.concatenate([c[:, -p:], c, c[:, :p]], 1); m = np.concatenate([m[:, -p:], m, m[:, :p]], 1)
    a = (m > .5).astype(np.float32); o = c * a[..., None]; ow = a.copy()
    for s in (1.5, 3, 6, 12, 24, 48, 90):
        cb = cv2.GaussianBlur(c * a[..., None], (0, 0), s, borderType=cv2.BORDER_REFLECT); wb = cv2.GaussianBlur(a, (0, 0), s, borderType=cv2.BORDER_REFLECT); f = (ow < .5) & (wb > .02); o[f] = cb[f] / wb[f][:, None]; ow[f] = 1
    f = ow < .5; o[f] = (c * a[..., None]).sum((0, 1)) / max(a.sum(), 1); return o[:, p:-p] if p else o
class Atlas:
    def __init__(s, w, h): s.W, s.H = w, h; s.c = np.zeros((h, w, 3), np.float32); s.a = np.zeros((h, w), np.float32); s.m = np.zeros((h, w, 3), np.float32); s.x = s.y = s.h = 4
    def add(s, img, al=None, mat=None, xy=None):
        h, w = img.shape[:2]
        if xy: s.x, s.y = xy
        if s.x + w + 6 > s.W and not xy: s.x = 4; s.y += s.h + 6; s.h = 0
        assert s.y + h <= s.H, '貼圖放不下 %d' % (s.y + h); P = 3; x, y = s.x, s.y; al = np.ones((h, w), np.float32) if al is None else al; e = lambda q: cv2.copyMakeBorder(q.astype(np.float32), P, P, P, P, cv2.BORDER_REPLICATE)
        for dst, q in ((s.c, img), (s.a, al), (s.m, np.zeros((h, w, 3), np.float32) if mat is None else mat)): dst[y - P:y + h + P, x - P:x + w + P] = e(q)
        s.x += w + 6; s.h = max(s.h, h); return (x, y, w, h)
    def uv(s, r, u, v): return (r[0] + .5 + np.clip(u, 0, 1) * (r[2] - 1)) / s.W, 1 - (r[1] + .5 + np.clip(v, 0, 1) * (r[3] - 1)) / s.H
# ── 骨頭 ──（圖裡的位置；手臂往前移 AZ，因為圖裡的人把肩膀往後拉）
AZ = 26
BN = ['hips', 'spine', 'chest', 'uchest', 'neck', 'head', 'shL', 'uaL', 'laL', 'haL', 'shhL', 'elL', 'twL', 'shR', 'uaR', 'laR', 'haR', 'shhR', 'elR', 'twR', 'ulL', 'llL', 'ftL', 'toL', 'hhL', 'knL', 'ulR', 'llR', 'ftR', 'toR', 'hhR', 'knR', 'eyL', 'eyR'] + [f + str(i) + s for s in 'LR' for f in ('th', 'in', 'mi', 'ri', 'li') for i in (1, 2, 3)]
BI = {n: i for i, n in enumerate(BN)}
PA = dict(hips=None, spine='hips', chest='spine', uchest='chest', neck='uchest', head='neck', eyL='head', eyR='head')
for s in 'LR': PA.update({'sh' + s: 'uchest', 'ua' + s: 'sh' + s, 'la' + s: 'ua' + s, 'ha' + s: 'la' + s, 'shh' + s: 'sh' + s, 'el' + s: 'ua' + s, 'tw' + s: 'la' + s, 'ul' + s: 'hips', 'll' + s: 'ul' + s, 'ft' + s: 'll' + s, 'to' + s: 'ft' + s, 'hh' + s: 'hips', 'kn' + s: 'ul' + s}); PA.update({f + str(i) + s: ('ha' + s if i == 1 else f + str(i - 1) + s) for f in ('th', 'in', 'mi', 'ri', 'li') for i in (1, 2, 3)})
JP = dict(hips=(0, 566, -4), spine=(0, 512, -6), chest=(0, 452, -4), uchest=(0, 382, -2), neck=(0, 266, 0), head=(0, 217, 9), shL=(16, 290, -6), uaL=(95, 302, -49 + AZ), laL=(137, 440, -53 + AZ), haL=(173, 574, -30 + AZ), ulL=(45, 578, -4), llL=(68, 800, -8), ftL=(83, 1016, -32), toL=(98, 1064, 30))
JP.update(shhL=JP['uaL'], elL=JP['laL'], twL=JP['laL'], hhL=JP['ulL'], knL=JP['llL'])
for k in list(JP):
    if k.endswith('L') and k != 'L': JP[k[:-1] + 'R'] = (-JP[k][0],) + tuple(JP[k][1:])
LEG = 1.055; YS = lambda y: np.where(y > 578, (Y0 - y) * LEG, (Y0 - 578) * LEG + 578 - y)  # 腿長一點
S2 = lambda P: np.stack([np.asarray(P)[..., 0] * K, YS(np.asarray(P)[..., 1].astype(float)) * K, np.asarray(P)[..., 2] * K], -1)
# ── 網格 ──
class Mesh:
    def __init__(s): s.P = []; s.U = []; s.J = []; s.W = []; s.F = []; s.X = []; s.n = 0
    def add(s, P, U, JW, F, X=None):  # P ＝ 公尺
        P = np.asarray(P, float).reshape(-1, 3); n = len(P); s.P.append(P); s.U.append(np.asarray(U, float).reshape(-1, 2)); J, W = JW; s.J.append(J); s.W.append(W); s.F.append(np.asarray(F) + s.n); s.X.append(np.zeros((n, 2)) if X is None else np.asarray(X, float).reshape(n, 2)); s.n += n
    def grid(s, P, U, V, JW, flip=False, X=None):
        r, c = P.shape[:2]; i = np.arange(r * c).reshape(r, c); a, d, e, g = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, e, d], 1), np.stack([d, e, g], 1)]); F = F[:, ::-1] if flip else F; s.add(P, np.stack([U, V], -1), JW, F, X)
    def out(s):
        P, U, J, W, F, X = np.concatenate(s.P), np.concatenate(s.U), np.concatenate(s.J), np.concatenate(s.W), np.concatenate(s.F), np.concatenate(s.X); fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); ok = np.linalg.norm(fn, axis=1) > 1e-12; F, fn = F[ok], fn[ok]
        grp = np.zeros(len(P), int); b = 0
        for g, p in enumerate(s.P): grp[b:b + len(p)] = g; b += len(p)
        q = np.concatenate([np.round(P * 5000).astype(np.int64), grp[:, None] * 0], 1); _, id_ = np.unique(q, axis=0, return_inverse=True); id_ = id_.ravel(); N = np.zeros((id_.max() + 1, 3))
        for k in range(3): np.add.at(N, id_[F[:, k]], fn)
        N = N[id_]; N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); return P, N, U, J, W, F, X
def mix(n, parts):  # parts ＝ [(骨頭, 重量陣列)…] ➜ 最多四根
    A = np.zeros((n, len(BN)))
    for b, w in parts: A[:, BI[b]] += np.broadcast_to(np.asarray(w, float).ravel() if np.ndim(w) else w, (n,))
    A = np.maximum(A, 0); o = np.argsort(-A, 1)[:, :4]; w = np.take_along_axis(A, o, 1); w /= np.maximum(w.sum(1, keepdims=True), 1e-9); o[w <= 0] = 0; return o, w
def gold(im):  # 金色的地方 ➜ 1（會反光）
    a = im.astype(np.float32); r, g, b = a[..., 0], a[..., 1], a[..., 2]; mx, mn = a.max(2), a.min(2); d = np.maximum(mx - mn, 1e-3); h = np.where(mx == r, (g - b) / d, 9.); return (sm(.26, .44, d / np.maximum(mx, 1)) * sm(96, 150, mx) * (sm(.30, .42, h) - sm(.86, 1.0, h))).astype(np.float32)
at = Atlas(AW, AH); M = Mesh()
def tex(im, gl=.18, al=None, em=None, g=1.0): m = np.zeros(im.shape, np.float32); q = cv2.GaussianBlur(gold(im) * g, (0, 0), .7); m[..., 0] = q; m[..., 1] = np.maximum(gl, q * .62); m[..., 2] = 0 if em is None else em; return at.add(np.clip(im, 0, 255), al, m)
class Tube:
    """一圈一圈的衣服：每一列 y 的左右（xl,xr）、前後（zf,zb）照圖量；tx,tz ＝ 每一圈傾斜多少（跟手臂垂直）"""
    def __init__(s, y0, y1, xl, xr, zf, zb, e=2.3, tx=0, tz=0, bump=None, ph=(-np.pi, np.pi)): s.__dict__.update(y0=y0, y1=y1, xl=xl, xr=xr, zf=zf, zb=zb, e=e, tx=tx, tz=tz, bump=bump, ph=ph)
    def at(s, y, p, fx=1., fz=1., grow=0.):
        y = np.asarray(y, float); q = y
        for _ in range(3 if (s.tx or s.tz) else 1):
            a, b, cx, cz = (s.xr(q) - s.xl(q)) / 2, (s.zf(q) - s.zb(q)) / 2, (s.xr(q) + s.xl(q)) / 2, (s.zf(q) + s.zb(q)) / 2; X = (a * fx + grow) * sp(np.sin(p), 2 / s.e); Z = (b * fz + grow) * sp(np.cos(p), 2 / s.e); q = y + s.tx * X + s.tz * Z
        if s.bump is not None: n = s.bump(p, y); X = X + n * np.sin(p); Z = Z + n * np.cos(p)
        return np.stack(np.broadcast_arrays(cx + X, q, cz + Z), -1)
    def paint(s, col, tw, th, bnd=(62, 128), ero=3, rm=None, sh=.975, tone=1., wrap=True, y0=None, y1=None, ret=False, gl=.18, post=None, flipS=False, sf=0):
        ya, yb = s.y0 if y0 is None else y0, s.y1 if y1 is None else y1; J, I = np.meshgrid(np.linspace(ya, yb, th), s.ph[0] + (np.arange(tw) + .5) / tw * (s.ph[1] - s.ph[0]), indexing='ij'); Q = s.at(J, I); cx, cz = (s.xr(J) + s.xl(J)) / 2, (s.zf(J) + s.zb(J)) / 2; X = cx + (Q[..., 0] - cx) * sh; Z = cz + (Q[..., 2] - cz) * sh; Y = Q[..., 1]
        ap = np.abs((I + np.pi) % (2 * np.pi) - np.pi) / D; wF = 1 - sm(bnd[0] - 7, bnd[0] + 7, ap); wB = sm(bnd[1] - 7, bnd[1] + 7, ap); wt = dict(F=wF, B=wB, S=np.clip(1 - wF - wB, 0, 1)); C = np.zeros((th, tw, 3), np.float32); WW = np.zeros((th, tw), np.float32)
        for k in 'FSB':
            if k not in col: continue
            px = dict(F=CX['F'] + X, S=CX['S'] - Z, B=CX['B'] - X)[k]; m = cv2.erode((MK[k] * pm(k, col[k]) > .5).astype(np.uint8), np.ones((ero, ero), np.uint8)).astype(np.float32)
            for q in (rm or {}).get(k, []): m = m * (1 - (pm(k, q) > .5))
            v = (look(k, m, px, Y, cv2.INTER_LINEAR) > .6).astype(np.float32); w = (wt[k] + .0015 * dict(F=ap < 98, B=ap > 82, S=ap > 20)[k]) * v; C += np.clip(look(k, IM[k], px, Y), 0, 255) * w[..., None].astype(np.float32); WW += w.astype(np.float32)
        ok = (WW > 1e-4).astype(np.float32); C = C / np.maximum(WW, 1e-4)[..., None]; C = np.clip((soft(C, ok, sf) if sf else fillup(C, ok, wrap)) * tone, 0, 255); C = post(C) if post else C; s.pr = (ya, yb)
        if ret: return C
        s.r = tex(C, gl); return s.r
    def mesh(s, M, nrow, nphi, wfn, fx=1., fz=1., grow=0., off=(0, 0, 0), ph=None, ys=None, side=1, r=None, flip=False, flex=None):
        r = r or s.r; ys = np.linspace(s.y0, s.y1, nrow) if ys is None else np.asarray(ys, float); pa, pb = ph or s.ph; J, I = np.meshgrid(ys, np.linspace(pa, pb, nphi + 1), indexing='ij'); Q = s.at(J, I, fx, fz, grow) + np.array(off, float); U, V = at.uv(r, (I - s.ph[0]) / (s.ph[1] - s.ph[0]), (J - s.pr[0]) / (s.pr[1] - s.pr[0])); jw = wfn(Q.reshape(-1, 3), J.ravel(), I.ravel()); X = None if flex is None else flex(J.ravel(), I.ravel())
        s.last = Q; put(M, Q, U, V, jw, side, flip, X); return Q
SW = {BI[k]: BI[k[:-1] + 'R'] for k in BN if k.endswith('L')}; SW.update({v: k for k, v in list(SW.items())}); SWA = np.array([SW.get(i, i) for i in range(len(BN))])
def put(M, Q, U, V, jw, side=1, flip=False, X=None):  # side ＝ 1 左邊；-1 右邊（鏡射）
    if side < 0: Q = Q * np.array([-1., 1, 1]); jw = (SWA[jw[0]], jw[1]); flip = not flip
    M.grid(S2(Q), U, V, jw, flip, X)
def soft(C, ok, k):  # 沒畫到的地方跟畫到的地方慢慢接起來
    f = fillup(C, ok); er = cv2.erode(ok.astype(np.uint8), np.ones((k, k), np.uint8)).astype(np.float32); g = fillup(C, er); g = cv2.GaussianBlur(np.concatenate([g[:, -40:], g, g[:, :40]], 1), (0, 0), k * .9)[:, 40:-40]; a = cv2.GaussianBlur(er, (0, 0), k * .45)[..., None]; a = np.clip(a * 1.6 - .6, 0, 1); return g * (1 - a) + f * a
def paintQ(X, Y, Z, W, col, ero=3, rm=None, tone=1., wrap=False, keep=.0015):
    """每一點 (X,Y,Z) 從三張圖拿顏色；W ＝ 每張圖的重量；看不到的地方用旁邊的補"""
    C = np.zeros(X.shape + (3,), np.float32); WW = np.zeros(X.shape, np.float32)
    for k in 'FSB':
        if k not in col: continue
        px = dict(F=CX['F'] + X, S=CX['S'] - Z, B=CX['B'] - X)[k]; m = cv2.erode((MK[k] * pm(k, col[k]) > .5).astype(np.uint8), np.ones((ero, ero), np.uint8)).astype(np.float32)
        for q in (rm or {}).get(k, []): m = m * (1 - (pm(k, q) > .5))
        w = (W[k] + keep * (W[k] > -1)) * (look(k, m, px, Y, cv2.INTER_LINEAR) > .6); C += np.clip(look(k, IM[k], px, Y), 0, 255) * w[..., None].astype(np.float32); WW += w.astype(np.float32)
    return np.clip(fillup(C / np.maximum(WW, 1e-4)[..., None], (WW > 1e-4).astype(np.float32), wrap) * tone, 0, 255)
class Limb(Tube):
    """斜斜的手：沿著一條線 ax，一圈一圈（跟線垂直）；t ＝ 沿著線走了幾個像素"""
    def __init__(s, ax, rx, rz, e=2.2, ph=(-np.pi, np.pi), t0=0., t1=None, sg=7):
        A = np.array(ax, float); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(A, axis=0), axis=1))]; n = 260; q = np.linspace(-20, L[-1] + 20, n); d0, d1 = A[0] - A[1], A[-1] - A[-2]; B = np.concatenate([[A[0] + d0 / np.linalg.norm(d0) * 40], A, [A[-1] + d1 / np.linalg.norm(d1) * 40]]); LL = np.r_[-40, L, L[-1] + 40]; C = np.stack([np.interp(q, LL, B[:, k]) for k in range(3)], 1); C = np.stack([cv2.GaussianBlur(C[:, k:k + 1].astype(np.float64), (1, 0), sigmaX=.1, sigmaY=sg)[:, 0] if False else np.convolve(np.pad(C[:, k], 30, mode='reflect', reflect_type='odd'), (lambda g: g / g.sum())(np.exp(-.5 * (np.arange(-30, 31) / sg) ** 2)), 'valid') for k in range(3)], 1)
        T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); U = np.array([1., 0, 0]) - T * T[:, :1]; U /= np.linalg.norm(U, axis=1, keepdims=True); V = np.array([0, 0, 1.]) - T * T[:, 2:3]; V -= U * (V * U).sum(1, keepdims=True); V /= np.linalg.norm(V, axis=1, keepdims=True)
        s.q, s.C, s.U, s.V, s.T = q, C, U, V, T; s.rx, s.rz, s.e, s.ph, s.L = rx, rz, e, ph, L; s.y0, s.y1 = t0, L[-1] if t1 is None else t1; s.bump = None
    def g(s, A, t): return np.stack([np.interp(t, s.q, A[:, k]) for k in range(3)], -1)
    def at(s, t, p, fx=1., fz=1., grow=0.):
        t = np.asarray(t, float); X = (s.rx(t) * fx + grow) * sp(np.sin(p), 2 / s.e); Z = (s.rz(t) * fz + grow) * sp(np.cos(p), 2 / s.e); return s.g(s.C, t) + s.g(s.U, t) * X[..., None] + s.g(s.V, t) * Z[..., None]
    def paint(s, col, tw, th, bnd=(58, 122), ero=3, rm=None, sh=.965, tone=1., wrap=True, gl=.18, post=None, dz=0.):
        J, I = np.meshgrid(np.linspace(s.y0, s.y1, th), s.ph[0] + (np.arange(tw) + .5) / tw * (s.ph[1] - s.ph[0]), indexing='ij'); Q = s.at(J, I, sh, sh); ap = np.abs(I) / D; wF = 1 - sm(bnd[0] - 7, bnd[0] + 7, ap); wB = sm(bnd[1] - 7, bnd[1] + 7, ap); out = I > 0; W = dict(F=np.where(ap < 98, wF, -2), B=np.where(ap > 82, wB, -2), S=np.where(out & (ap > 20), np.clip(1 - wF - wB, 0, 1), -2)); W = {k: np.maximum(v, 0) + (v < -1) * -1.0 for k, v in W.items()}; W = {k: np.where(v < 0, -keepv, v) for k, v in W.items() for keepv in [.0015]}
        C = paintQ(Q[..., 0], Q[..., 1], Q[..., 2] + dz, W, col, ero, rm, tone, wrap); C = post(C) if post else C; s.pr = (s.y0, s.y1); s.r = tex(C, gl); return s.r
def flat(c, w, h, n=3., grad=0.):  # 一塊布（一點點布紋）
    a = np.zeros((h, w, 3), np.float32) + np.array(c, np.float32); a *= 1 + grad * np.linspace(-1, 1, h)[:, None, None]; return np.clip(a + cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), .8)[..., None] * n * 2, 0, 255).astype(np.float32)
GOLD = [(74, 44, 16), (142, 92, 38), (205, 152, 72), (246, 208, 128), (255, 240, 186)]
def ramp(L, cols):  # 亮度 0～1 ➜ 顏色
    x = np.linspace(0, 1, len(cols)); c = np.array(cols, float); return np.stack([np.interp(L, x, c[:, k]) for k in range(3)], -1).astype(np.float32)
def goldpic(w, h, f):  # f(u,v) ➜ 高度 0～1 ➜ 有刻紋的金色
    u, v = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); H = f(u, v).astype(np.float32); gx, gy = cv2.Sobel(H, cv2.CV_32F, 1, 0, ksize=3), cv2.Sobel(H, cv2.CV_32F, 0, 1, ksize=3); L = np.clip(.52 + H * .16 - gy * .55 - gx * .25, 0, 1); return ramp(L, GOLD)
def gtex(im, gl=.85): m = np.zeros(im.shape, np.float32); m[..., 0] = 1; m[..., 1] = gl; return at.add(im, None, m)
band = gtex(goldpic(256, 28, lambda u, v: sm(0, .16, v) * sm(0, .16, 1 - v) * (.55 + .45 * (np.abs(v - .5) > .30)) + .35 * (np.abs(np.sin(u * 64)) > .55) * (np.abs(v - .5) < .2))); plain = gtex(goldpic(64, 64, lambda u, v: .6 + .2 * v))
def medal(R=1.):  # 圓形的齒輪徽章
    def f(u, v): x, y = (u - .5) * 2, (v - .5) * 2; r = np.hypot(x, y); a = np.arctan2(y, x); return sm(1., .93, r) * (.45 + .4 * ((r > .74) & (r < .88)) + .45 * (r < .2) + .4 * ((np.abs(np.sin(a * 3)) < .22) & (r < .7)) + .25 * ((r > .42) & (r < .50)))
    return gtex(goldpic(112, 112, f))
MEDAL = medal()
def disc(c, n, r, jw, depth=3.2, teeth=0, up=(0, -1, 0), tx_=None, dome=.35, squash=1.):  # 圓盤：c 中心、n 朝外的方向
    n = np.array(n, float); n /= np.linalg.norm(n); u = np.cross(n, up); u /= np.linalg.norm(u); v = np.cross(u, n); k = teeth * 4 if teeth else 20; a = np.arange(k + 1) / k * 2 * np.pi; rr = r * (np.where((np.arange(k + 1) % 4) < 2, 1.0, .84) if teeth else np.ones(k + 1)); c = np.array(c, float); P, U, V = [], [], []; tx_ = tx_ or MEDAL
    for f, h, w in ((0, dome, 0), (.55, dome * .8, .5), (1, 0, 1), (1, -1, 1)): P.append(c + (u[None] * np.cos(a)[:, None] + v[None] * np.sin(a)[:, None] * squash) * (rr * f)[:, None] + n * depth * h); U.append(.5 + np.cos(a) * w * .485); V.append(.5 - np.sin(a) * w * .485)
    q = np.stack(P); uu, vv = at.uv(tx_, np.stack(U), np.stack(V)); put(M, q, uu, vv, mix(q[..., 0].size, jw)); return
def ring(T, ts, w, jwf, grow, r=None, rep=3, n=36, th=1.6, side=1, ph=None):  # 一圈金邊（或皮帶）
    pa, pb = ph or T.ph; I = np.linspace(pa, pb, n + 1); t = np.asarray(ts(I) if callable(ts) else np.zeros(n + 1) + ts, float); L = []; VV = []
    for dt, g, v in ((-w / 2, 0, 0), (-w / 2, th, .04), (0, th * 1.25, .5), (w / 2, th, .96), (w / 2, 0, 1)): L.append(T.at(t + dt, I, grow=grow + g)); VV.append(np.full(n + 1, v))
    Q = np.stack(L); u = (I - pa) / (pb - pa) * rep; uu, vv = at.uv(r or band, np.abs((u % 2) - 1)[None].repeat(5, 0), np.stack(VV)); put(M, Q, uu, vv, jwf(Q.reshape(-1, 3), np.tile(t, 5), np.tile(I, 5)), side)
# ── 身體：背心（裡面）＋短外套（外面）──
WX = tab((236, 23), (250, 30), (258, 42), (264, 58), (270, 76), (277, 90), (286, 95), (300, 96), (330, 92), (360, 86), (400, 79), (450, 74), (480, 76), (520, 84), (560, 92), (580, 93)); ZF = tab((236, 24), (250, 30), (262, 38), (275, 45), (290, 55), (308, 66), (325, 71), (345, 72), (400, 72), (450, 70), (500, 70), (560, 72)); ZB = tab((236, -25), (250, -33), (262, -45), (280, -60), (300, -68), (330, -70), (360, -64), (400, -55), (450, -49), (480, -49), (520, -56), (560, -66))
wx = tab((236, 23), (250, 30), (258, 42), (264, 58), (270, 76), (277, 89), (286, 94), (300, 95), (330, 91), (360, 83), (400, 73), (440, 67), (465, 66.5), (490, 70), (520, 76), (560, 82)); zf = tab((236, 24), (250, 30), (262, 38), (275, 45), (290, 55), (308, 64), (325, 68), (345, 68), (400, 64), (450, 60), (500, 61), (560, 63))  # 穿起來更合身
XI = tab((236, 23), (256, 30), (270, 50), (290, 66), (330, 70), (400, 66), (450, 62), (500, 64), (560, 70)); xi = tab((236, 23), (256, 30), (270, 50), (290, 66), (330, 69), (400, 62), (450, 57), (500, 60), (560, 68)); EDGE = tab((250, 30), (300, 34), (340, 36.5), (400, 36.5), (430, 37), (450, 38), (480, 41), (500, 44), (520, 47))
def spineW(P, y, x=None, arm=0):  # 腰、胸、脖子：一節一節慢慢換
    n = len(y); c = [('neck', 250), ('uchest', 330), ('chest', 432), ('spine', 500), ('hips', 556)]; L = []; ys = [v for _, v in c]
    for i, (b, v) in enumerate(c):
        w = np.ones(n)
        if i > 0: w = w * sm(ys[i - 1], v, y)
        if i < len(c) - 1: w = w * (1 - sm(v, ys[i + 1], y))
        L.append((b, w))
    if arm:
        s = sm(58, 96, np.abs(P[:, 0])) * (1 - sm(330, 385, y)) * sm(256, 280, y) * arm; L = [(b, w * (1 - s)) for b, w in L]; L += [('shL', s * (P[:, 0] > 0) * .75), ('shhL', s * (P[:, 0] > 0) * .25), ('shR', s * (P[:, 0] < 0) * .75), ('shhR', s * (P[:, 0] < 0) * .25)]
    return mix(n, L)
vest0 = Tube(248, 566, lambda y: -XI(y), XI, ZF, ZB, e=2.15); vest = Tube(248, 566, lambda y: -xi(y), xi, zf, ZB, e=2.15)
vest0.paint(dict(F=[(396, 250), (463, 250), (470, 292), (479, 304), (466, 330), (463, 345), (464, 440), (467, 470), (472, 500), (477, 540), (484, 560), (457, 566), (429, 520), (402, 566), (375, 560), (382, 540), (387, 500), (392, 470), (395, 440), (396, 345), (393, 330), (386, 312), (389, 292)]), 420, 520, bnd=(88, 200), ero=2, gl=.22); vest.pr = vest0.pr
def vest_mesh():  # 下面兩個尖角：照圖剪
    ys = np.linspace(0, 1, 31); I = np.linspace(-1.75, 1.75, 45); x = np.interp(np.abs(I), [0, .46, 1.0, 1.75], [522, 568, 540, 530]); J = 248 + (x[None] - 248) * ys[:, None]; I2 = np.repeat(I[None], 31, 0); Q = vest.at(J, I2, grow=1.0); Q[..., 2] = np.where(J > 490, np.maximum(Q[..., 2], (62 - 11 * (np.abs(Q[..., 0]) / 62) ** 2.6 + 4.5) * sm(490, 512, J) + Q[..., 2] * (1 - sm(490, 512, J))), Q[..., 2]); U, V = at.uv(vest0.r, (I2 + np.pi) / (2 * np.pi), (J - 248) / 318); put(M, Q, U, V, spineW(Q.reshape(-1, 3), J.ravel()))
vest_mesh()
coat0 = Tube(252, 520, lambda y: -WX(y), WX, lambda y: ZF(y) + 1, ZB, e=2.05); coat = Tube(252, 520, lambda y: -wx(y), wx, lambda y: zf(y) + 1, ZB, e=2.05)
wing_rm = [[(1470, 278), (1560, 282), (1560, 380), (1536, 392), (1532, 452), (1470, 452)], [(1676, 278), (1586, 282), (1586, 380), (1610, 392), (1614, 452), (1676, 452)]]
coat0.paint(dict(F=[(395, 252), (380, 300), (397, 337), (398, 420), (395, 470), (390, 505), (384, 530), (330, 530), (350, 500), (352, 450), (349, 420), (345, 380), (331, 330), (331, 272), (386, 262), (463, 252), (478, 300), (461, 337), (461, 420), (464, 470), (469, 505), (475, 530), (530, 530), (508, 500), (506, 450), (509, 420), (513, 380), (528, 330), (528, 272), (472, 262)], S=[(948, 330), (962, 330), (1000, 345), (1003, 420), (1000, 520), (950, 530), (944, 470), (950, 400)], B=[(1530, 254), (1616, 254), (1624, 262), (1634, 300), (1640, 400), (1648, 440), (1652, 480), (1662, 530), (1484, 530), (1494, 480), (1498, 440), (1506, 400), (1512, 300), (1522, 262)]), 620, 420, bnd=(66, 108), rm=dict(B=wing_rm), gl=.16, post=lambda C: C)
def back_fix():  # 背後：翅膀的齒輪擋住的地方用乾淨的布，再把中間的花紋貼回去
    x, y, w, h = coat0.r; C = at.c[y:y + h, x:x + w]; J, I = np.meshgrid(np.linspace(252, 520, h), -np.pi + (np.arange(w) + .5) / w * 2 * np.pi, indexing='ij'); Q = coat0.at(J, I); bk = np.abs(I) > 100 * D; bad = (bk & (J > 268) & (J < 402)).astype(np.float32); clean = fillup(C, 1 - np.maximum(bad, (bk & (gold(C) > .25)).astype(np.float32))); a = cv2.GaussianBlur(bad, (0, 0), 5)[..., None]; D_ = C * (1 - a) + cv2.GaussianBlur(clean, (0, 0), 3) * a; px = CX['B'] - Q[..., 0]; em = look('B', pm('B', [(1573, 306), (1586, 330), (1580, 352), (1590, 372), (1573, 380), (1556, 372), (1566, 352), (1560, 330)], 1.2), px, J, cv2.INTER_LINEAR) * bk; im = np.clip(look('B', IM['B'], px, J), 0, 255); g_ = np.clip(gold(im) * 1.6, 0, 1) * em; at.c[y:y + h, x:x + w] = D_ * (1 - g_[..., None]) + im * g_[..., None]; at.m[y:y + h, x:x + w, 0] = np.where(bk, g_, at.m[y:y + h, x:x + w, 0]); at.m[y:y + h, x:x + w, 1] = np.where(bk, .16 + .5 * g_, at.m[y:y + h, x:x + w, 1])
back_fix()
def front_fix():  # 前面：肩膀上面、腋下被手臂擋住的地方（圖上看不到）換成乾淨的布，不要有糊掉的顏色
    x, y, w, h = coat0.r; C = at.c[y:y + h, x:x + w]; MM = at.m[y:y + h, x:x + w]; b = np.zeros((h, w), np.float32); b[26:300, 44:142] = 1; b[0:44, 40:268] = 1; b = np.maximum(b, b[:, ::-1]); col = C[:, 18:36].mean(1); col = np.stack([cv2.GaussianBlur(col[:, k:k + 1], (1, 0), sigmaX=.1, sigmaY=14)[:, 0] for k in range(3)], 1); base = np.median(col[60:380], 0); col = col * .35 + base * .65; J = np.arange(h)[:, None]; I = np.arange(w)[None]; I = np.minimum(I, w - 1 - I); f = col[:, None] * (1.10 - .22 * sm(60, 140, I) * sm(60, 160, J) + .10 * sm(60, 0, J))[..., None] + cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), .9)[..., None] * 4; a = np.minimum(cv2.GaussianBlur(b, (0, 0), 2.2), cv2.GaussianBlur(cv2.erode(b, np.ones((3, 3), np.uint8)), (0, 0), 1.2) * 1.6)[..., None]; a = np.clip(a, 0, 1); C[:] = np.clip(C * (1 - a) + f * a, 0, 255); MM[..., 0] *= 1 - a[..., 0]; MM[..., 1] = MM[..., 1] * (1 - a[..., 0]) + .16 * a[..., 0]
front_fix()
HEM = lambda I: np.interp(np.abs(((I + np.pi) % (2 * np.pi)) - np.pi), [0, .55, 1.2, 1.9, 2.5, np.pi], [492, 500, 517, 512, 498, 494])  # 短外套的下緣：前面往上收、兩邊長一點
def shell():  # 外套前面打開：邊緣有厚度
    n = 44; vs = np.linspace(0, 1, 26); u = np.linspace(0, 1, n + 1); I = np.zeros((26, n + 1)); J = np.zeros((26, n + 1))
    for i, v in enumerate(vs):
        y = 252 + v * 250
        for _ in range(3): po = np.arcsin(np.clip(EDGE(y) / wx(y), 0, .98) ** (coat.e / 2)); y = 252 + v * (HEM(po) - 252)
        I[i] = po + u * (2 * np.pi - 2 * po); J[i] = 252 + v * (HEM(I[i]) - 252)
    lift = 5.0 * (1 - sm(0, .10, u) * sm(0, .10, 1 - u))[None] * sm(262, 300, J); d = np.stack([np.sin(I), 0 * I, np.cos(I)], -1); Q = coat.at(J, I) + d * (3.0 + lift + 3.0 * sm(.86, 1., vs)[:, None])[..., None]; UU = (I + np.pi) / (2 * np.pi)
    for s0, e0, du in ((0, n // 2 + 1, 0), (n // 2, n + 1, 1)): u0, v0 = at.uv(coat0.r, UU[:, s0:e0] - du, (J[:, s0:e0] - 252) / 268); q = Q[:, s0:e0]; put(M, q, u0, v0, spineW(q.reshape(-1, 3), J[:, s0:e0].ravel(), arm=1))
    for c, sg in ((0, 1), (n, -1)):  # 金邊的厚度
        o = Q[:, c]; ys = J[:, c]; pv = np.arcsin(np.clip(np.abs(o[:, 0]) / xi(ys), 0, .97) ** (vest.e / 2)) * sg; i = vest.at(ys, pv); i[:, 0] = o[:, 0] + sg * 1.5; q = np.stack([o, o * .5 + i * .5, i], 1); uu, vv = at.uv(coat0.r, np.repeat((((I[:, c] + sg * .035 + np.pi) % (2 * np.pi)) / (2 * np.pi))[:, None], 3, 1), np.repeat(((ys - 252) / 268)[:, None], 3, 1)); put(M, q, uu, vv, spineW(q.reshape(-1, 3), np.repeat(ys, 3), arm=1), flip=sg > 0)
    # 下緣的金邊 ＋ 往裡面翻
    o = Q[-1]; dn = d[-1]; w = 9.; L = [(0, -w, 1.2, 0), (0, -w * .5, 2.6, .5), (0, 0, 2.0, .92), (0, 1.0, -1.5, 1), (0, -3, -9, 1)]; q = np.stack([o + dn * g + np.array([0, dy, 0]) for _, dy, g, _ in L]); uu, vv = at.uv(band, np.abs(((u * 14) % 2) - 1)[None].repeat(5, 0), np.stack([np.full(n + 1, l[3]) for l in L])); put(M, q, uu, vv, spineW(q.reshape(-1, 3), np.tile(J[-1], 5), arm=1)); return Q
SHELL = shell()
# ── 手臂 ──
ARM = [(84, 270, -22), (96, 296, -24), (105, 330, -24), (114, 385, -26), (127, 437, -28), (134, 462, -26), (147, 497, -20), (153, 520, -14), (171, 572, -5)]
sl0 = Limb(ARM, tab((0, 27), (30, 27), (70, 26.5), (120, 27.5), (175, 26.5), (205, 26), (245, 24), (270, 21), (330, 20)), tab((0, 26), (30, 28), (70, 33), (120, 32.5), (175, 33), (205, 32), (245, 31), (300, 30)), e=2.2)
sl0.paint(dict(F=[(530, 384), (560, 392), (576, 437), (583, 462), (593, 494), (562, 508), (553, 486), (540, 455), (533, 425), (522, 392)], S=[(1010, 384), (1055, 392), (1061, 440), (1056, 500), (1008, 502), (1017, 455), (1013, 420)]), 300, 520, dz=-AZ, gl=.14, bnd=(62, 170))
sl = Limb(ARM, tab((0, 6), (8, 15), (20, 22), (36, 25.5), (70, 25.5), (120, 24), (160, 22.5), (182, 22.5), (205, 21.5), (245, 18.5), (290, 17), (330, 16)), tab((0, 9), (8, 19), (20, 27), (36, 30.5), (70, 30), (120, 27), (160, 25.5), (182, 26), (205, 26), (245, 22.5), (290, 20), (330, 19)), e=2.12, t0=2, t1=312); TE = 181; TWR = sl.L[-1]
def armW(P, t, p):  # 肩 ➜ 上手臂 ➜ 手肘 ➜ 前手臂（一半跟著手腕轉）
    n = len(t); a = sm(4, 34, t); b = sm(26, 78, t); e1 = sm(TE - 34, TE + 2, t); e2 = sm(TE - 2, TE + 34, t); w1 = sm(TE + 60, TWR - 24, t); w2 = sm(TWR - 22, TWR + 8, t); up = 1 - e1; lo = e2
    return mix(n, [('shL', (1 - a) * .7), ('shhL', (1 - a) * .3 + a * (1 - b)), ('uaL', a * b * up), ('elL', a * b * (1 - up) * (1 - lo)), ('laL', a * b * lo * (1 - w1)), ('twL', a * b * lo * w1 * (1 - w2)), ('haL', a * b * lo * w2)])
sl.pr = (0, sl0.y1)
for sd in (1, -1): sl.mesh(M, 34, 22, armW, side=sd, r=sl0.r)
# 袖口（淺藍色、金邊、藍寶石）
CA = [(146.5, 512, -17), (168, 571, -4)]; cu0 = Limb(CA, tab((0, 38), (62, 37)), tab((0, 41), (62, 39)), e=2.2, t0=0, t1=62)
cu0.paint(dict(F=[(541, 533), (548, 524), (575, 508), (608, 495), (616, 512), (629, 551), (600, 560), (580, 566), (562, 580)], S=[(986, 505), (1012, 502), (1040, 506), (1068, 528), (1060, 566), (1050, 584), (1010, 574), (979, 564)], B=[(1384, 498), (1404, 506), (1458, 526), (1448, 560), (1440, 578), (1410, 572), (1373, 553)]), 300, 130, dz=-AZ, bnd=(52, 128), sh=.95, gl=.2, ero=5)
cu = Limb(CA, tab((0, 28.5), (12, 28), (62, 27.5)), tab((0, 32), (12, 31), (62, 30)), e=2.15, t0=2, t1=56); cu.pr = cu0.pr; cuW = lambda P, t, p: mix(len(t), [('twL', 1 - .55 * sm(20, 60, t)), ('haL', .55 * sm(20, 60, t))])
shirt = tex(flat((236, 236, 242), 40, 40, 2), .1); inn = tex(flat((62, 70, 112), 40, 40, 3), .1)
def cuff(sd):
    cu.mesh(M, 6, 26, cuW, side=sd, r=cu0.r); ring(cu, 3.0, 7, cuW, -.4, n=26, side=sd, rep=6); ring(cu, 55.5, 3.5, cuW, -.6, n=26, side=sd, rep=6, th=1.2)
    J, I = np.meshgrid([0, 1.], np.linspace(-np.pi, np.pi, 23), indexing='ij'); q = np.stack([cu.at(np.full(23, 55.), I[0]), cu.at(np.full(23, 46.), I[0], .62, .62)]); u, v = at.uv(inn, J, J); put(M, q, u, v, cuW(q.reshape(-1, 3), np.full(46, 55.), 0), sd); q = np.stack([cu.at(np.full(23, 3.), I[0]), cu.at(np.full(23, 8.), I[0], .66, .66)]); u, v = at.uv(inn, J, J); put(M, q, u, v, cuW(q.reshape(-1, 3), np.full(46, 3.), 0), sd, True)
    sh_ = Limb(CA, tab((0, 19), (62, 19.5)), tab((0, 22), (62, 22)), e=2.1, t0=40, t1=64); sh_.pr = (40, 64); sh_.mesh(M, 3, 20, lambda P, t, p: mix(len(t), [('haL', 1.)]), side=sd, r=shirt)
for sd in (1, -1): cuff(sd)
# ── 護肩（老師圖裡肩膀的花紋；做小、貼著手臂）──
GA = [(84, 262, -23), (103, 292, -24), (112, 330, -25), (121, 388, -27)]; gd0 = Limb(GA, tab((0, 20), (20, 34), (60, 42), (130, 52)), tab((0, 22), (20, 36), (60, 46), (130, 50)), e=2.1, ph=(-.95, 2.8), t0=0, t1=124)
gd0.paint(dict(F=[(505, 270), (531, 282), (541, 304), (556, 342), (569, 374), (556, 379), (530, 368), (505, 352), (503, 335), (522, 320), (520, 290)], S=[(985, 316), (990, 292), (1008, 270), (1040, 262), (1054, 272), (1063, 300), (1066, 340), (1070, 370), (1060, 380), (1040, 384), (1010, 376), (984, 358), (970, 340)]), 330, 260, dz=-AZ, bnd=(40, 170), wrap=False, gl=.3, ero=3)
gd = Limb(GA, tab((0, 9), (8, 18), (20, 25), (40, 30.5), (80, 34), (124, 38)), tab((0, 12), (8, 21), (20, 29), (40, 35), (80, 38), (124, 41)), e=2.1, ph=(-.95, 2.8), t0=0, t1=100); gd.pr = (0, 124); gdW = lambda P, t, p: mix(len(t), [('shL', (1 - sm(0, 40, t)) * .8), ('shhL', .2 + .8 * sm(0, 40, t) * (1 - .55 * sm(40, 100, t))), ('uaL', .55 * sm(40, 100, t))])
GE = lambda I: 60 + 13 * np.cos((I - .9) * 1.9)  # 下緣：外側長、前後短
def guard(sd):
    n = 22; I = np.linspace(gd.ph[0], gd.ph[1], n + 1); v = np.linspace(0, 1, 9)[:, None]; J = v * GE(I)[None]; II = np.repeat(I[None], 9, 0); Q = gd.at(J, II, grow=1.5); U, V = at.uv(gd0.r, (II - gd.ph[0]) / (gd.ph[1] - gd.ph[0]), np.repeat(v, n + 1, 1) * .985); put(M, Q, U, V, gdW(None, J.ravel(), 0), sd); ring(gd, GE, 7, gdW, 1.4, n=26, side=sd, rep=7, th=2.2); o = gd.at(GE(I) + 3.4, I, grow=1.6); i = gd.at(GE(I) - 6, I, grow=-4); q = np.stack([o, i]); u, vv = at.uv(inn, II[:2] * 0 + .5, II[:2] * 0 + .5); put(M, q, u, vv, gdW(None, np.tile(GE(I), 2), 0), sd)
    e = [gd.at(J[:, c], II[:, c], grow=1.2) for c in (0, n)]  # 兩側的邊
    for c, sg in ((0, 1), (n, -1)):
        t = J[:, c]; a = gd.at(t, II[:, c], grow=2.8); b = gd.at(t, II[:, c] + sg * .16, grow=3.4); d = gd.at(t, II[:, c], grow=-3); q = np.stack([d, a, b], 1); u, vv = at.uv(band, np.repeat(v * 2, 3, 1) % 1, np.repeat(np.array([[0, .5, 1.]]), 9, 0)); put(M, q, u, vv, gdW(None, np.repeat(t, 3), 0), sd, sg < 0)
for sd in (1, -1): guard(sd)
# ── 領子（立起來、往外翻）、領巾、藍寶石 ──
def collar():
    A = np.array([[0, 264, -50], [30, 264, -42], [50, 270, -14], [52, 286, 20], [42, 304, 50]], float); B = np.array([[0, 217, -57], [32, 218, -48], [55, 226, -16], [70, 243, 20], [71, 252, 38]], float); q = np.linspace(0, 4, 17); f = lambda T: np.stack([np.interp(q, range(5), T[:, k]) for k in range(3)], 1); sm_ = lambda P: np.concatenate([P[:1], (P[:-2] + 2 * P[1:-1] + P[2:]) / 4, P[-1:]]); a, b = sm_(f(A)), sm_(f(B)); h = np.linspace(0, 1, 7)[:, None, None]; bulge = np.sin(h * np.pi) * -3.0; c = a[None] * (1 - h) + b[None] * h; nx = np.cross(np.gradient(a, axis=0), b - a); nx /= np.linalg.norm(nx, axis=1, keepdims=True); nx = np.where((nx * (a - np.array([0, 270, 0]))).sum(1, keepdims=True) < 0, -nx, nx); c = c + nx[None] * bulge
    L = np.concatenate([c[:, :0:-1] * np.array([-1., 1, 1]), c], 1); nn = np.concatenate([nx[:0:-1] * np.array([-1., 1, 1]), nx], 0); w = L.shape[1]; W, Hh = 520, 110; u, v = np.meshgrid((np.arange(W) + .5) / W, (np.arange(Hh) + .5) / Hh); out = ramp(.42 + .16 * np.sin(v * 3) - .10 * np.abs(u - .5) + cv2.GaussianBlur(rng.normal(0, 1, (Hh, W)).astype(np.float32), (0, 0), 6) * .35, [(24, 30, 46), (44, 58, 78), (74, 92, 114)]); ins = ramp(.40 + .22 * sm(.30, .5, np.abs(u - .5)) + .1 * v, [(30, 36, 58), (62, 74, 112), (112, 126, 164)]); g = goldpic(W, Hh, lambda u, v: .5 + .3 * np.sin(v * 20)); e = np.minimum((1 - v) * Hh, np.minimum(u, 1 - u) * W * 1.0); tr = sm(12.5, 11, e); ln = sm(15, 13.5, e) * (1 - tr); fil = np.zeros((Hh, W), np.float32)
    for sx in (0, 1):  # 前角的花紋（畫上去）
        im = np.zeros((Hh * 4, W * 4), np.uint8); cx = lambda t: int((t if sx == 0 else 1 - t) * W * 4)
        for k in range(3):
            a_ = np.linspace(0, 1, 60); px = .065 + .05 * a_ + .018 * np.sin(a_ * 9 + k * 2.1) * (1 - a_ * .5); py = .30 + .42 * a_ * (1 - .25 * k) + .05 * np.cos(a_ * 9 + k); cv2.polylines(im, [np.stack([[cx(t) for t in px], (py * Hh * 4).astype(int)], 1).astype(np.int32)], False, 255, 9 - 2 * k, cv2.LINE_AA)
        fil = np.maximum(fil, cv2.resize(im, (W, Hh), interpolation=cv2.INTER_AREA).astype(np.float32) / 255)
    def mk(base, f): m = np.clip(tr + f, 0, 1)[..., None]; c_ = base * (1 - ln[..., None] * .6) * (1 - m) + g * m; q = np.zeros(c_.shape, np.float32); q[..., 0] = m[..., 0]; q[..., 1] = .18 + .6 * m[..., 0]; return at.add(np.clip(c_, 0, 255), None, q)
    ro, ri = mk(out, 0), mk(ins, fil * .95); U, V = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, 7)); cw = lambda P: (lambda y: mix(len(y), [('uchest', 1 - .35 * sm(262, 225, y)), ('neck', .35 * sm(262, 225, y))]))(P.reshape(-1, 3)[:, 1]); uu, vv = at.uv(ro, U, V); q = L + nn[None] * 1.6; put(M, q, uu, vv, cw(q)); uu, vv = at.uv(ri, U, V); q = L - nn[None] * 1.2; put(M, q, uu, vv, cw(q), 1, True); q = np.stack([L[-1] + nn * 1.6, L[-1] - nn * 1.2]); uu, vv = at.uv(band, U[:2] * 4 % 1, V[:2] * 0 + .5); put(M, q, uu, vv, cw(q))
    for c_ in (0, w - 1): q = np.stack([L[:, c_] + nn[c_] * 1.6, L[:, c_] - nn[c_] * 1.2], 1); uu, vv = at.uv(band, np.repeat(V[:, :1], 2, 1), np.zeros((7, 2)) + .5); put(M, q, uu, vv, cw(q), 1, c_ != 0)
    # 白襯衫的領子
    J, I = np.meshgrid(np.linspace(0, 1, 4), np.linspace(-np.pi, np.pi, 25), indexing='ij'); q = np.stack([(31 + 5 * J) * np.sin(I), 234 + J * (22 + 6 * np.cos(I)) + 9 * np.cos(I) * (1 - J), (30 + 6 * J) * np.cos(I) - 6 + 10 * J * np.cos(I)], -1); uu, vv = at.uv(shirt, J, J); put(M, q, uu, vv, cw(q))
collar()
def ruffle():  # 領巾：立體的三層
    P = [(429.5, 268), (446, 280), (458, 300), (470, 322), (463, 326), (455, 324), (447, 326), (440, 330), (429.5, 336), (419, 330), (412, 326), (404, 324), (396, 326), (389, 322), (401, 300), (413, 280)]; x0, x1, y0, y1 = 386, 473, 262, 340; w, h = 220, 200; X, Y = np.meshgrid(np.linspace(x0, x1, w), np.linspace(y0, y1, h)); al = look('F', pm('F', P), X, Y, cv2.INTER_LINEAR); im = np.clip(look('F', IM['F'], X, Y), 0, 255); m = look('F', cv2.erode((pm('F', P) > .5).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32), X, Y, cv2.INTER_LINEAR); im = fillup(im, m, False); r = tex(im, .12, al=al.astype(np.float32)); J, I = np.meshgrid(np.linspace(y0, y1, 15), np.linspace(x0, x1, 19), indexing='ij'); q0 = I - 429.5; t = (J - y0) / (y1 - y0); Z = np.interp(J, [250, 270, 300, 340], [36, 46, 62, 70]) - (np.abs(q0) / 44) ** 2 * 10 + 5 + 9 * t ** .8 + 3.2 * np.cos(q0 * .42) * t; Q = np.stack([q0, J, Z], -1); u, v = at.uv(r, (I - x0) / (x1 - x0), t); jw_ = mix(Q[..., 0].size, [('uchest', 1.)]); put(M, Q, u, v, jw_, 1); put(M, Q - np.array([0, 0, .6]), u, v, jw_, 1, True)
ruffle()
def gem(c, rx, ry, n, jw, poly_, box, dz=0., view='F'):  # 寶石：用圖的顏色，鼓起來，會發亮
    x0, x1, y0, y1 = box; w, h = 96, 112; X, Y = np.meshgrid(np.linspace(x0, x1, w), np.linspace(y0, y1, h)); im = np.clip(look(view, IM[view], X, Y), 0, 255); m = np.zeros((h, w, 3), np.float32); go = gold(im); m[..., 0] = go; blue = sm(.05, .3, (im[..., 2] - im[..., 0]) / 255.); m[..., 1] = np.maximum(.95 * blue, .75 * go); m[..., 2] = .55 * blue; r = at.add(im, None, m); disc(c, n, 1., jw, tx_=r) if False else None
    n = np.array(n, float); n /= np.linalg.norm(n); u = np.cross(n, (0, -1, 0)); u /= np.linalg.norm(u); v = np.cross(u, n); a = np.linspace(0, 2 * np.pi, 21); q, U, V = [], [], []
    for f, hh in ((0, 1.), (.45, .88), (.75, .5), (1, 0), (1, -.6)): q.append(np.array(c, float) + (u[None] * np.cos(a)[:, None] * rx + v[None] * np.sin(a)[:, None] * ry) * f + n * 7 * hh); U.append(.5 + np.cos(a) * f * .47); V.append(.5 - np.sin(a) * f * .47)
    q = np.stack(q); uu, vv = at.uv(r, np.stack(U), np.stack(V)); return q, uu, vv, mix(q[..., 0].size, jw)
q, u, v, j_ = gem((0, 274, 52), 13.5, 17.5, (0, -.25, 1), [('uchest', 1.)], None, (414.5, 444.5, 257, 297)); put(M, q, u, v, j_)
q, u, v, j_ = gem((187, 527, -14), 12.5, 15.5, (1, -.25, .1), [('twL', .7), ('haL', .3)], None, (1015, 1045, 503, 549), view='S')
for sd in (1, -1): put(M, q, u, v, j_, sd)
for sd in (1, -1): disc((sd * 60, 317, 60), (sd * .62, -.12, .8), 16.5, [('uchest', .75), ('shL' if sd > 0 else 'shR', .25)], 4.2)
# ── 長褲 ──（兩條；大腿根往中間靠在一起）
LX = tab((480, 60), (500, 64), (540, 71), (580, 75), (612, 78.5), (640, 84.5), (700, 91.5), (760, 95.5), (800, 98.5), (842, 101.5)); LI = tab((480, -5), (594, -5), (616, 1), (650, 12.5), (740, 26.5), (800, 36.5), (842, 38.5)); LF = tab((478, 44), (504, 50), (530, 60), (598, 57), (650, 53), (700, 44), (750, 30), (800, 21), (844, 5)); LB = tab((480, -48), (530, -58), (565, -60), (598, -54), (640, -43), (700, -36), (760, -38), (800, -44), (844, -51))
class Leg(Tube):
    def at(s, y, p, fx=1., fz=1., grow=0.):
        y = np.asarray(y, float); a, b, cx, cz = (s.xr(y) - s.xl(y)) / 2, (s.zf(y) - s.zb(y)) / 2, (s.xr(y) + s.xl(y)) / 2, (s.zf(y) + s.zb(y)) / 2; sq = 1 - sm(596, 650, y); ei = 2 / (s.e + 9 * sq); q = np.sin(p); X = np.where(q < 0, -np.abs(q) ** ei, np.abs(q) ** (2 / s.e)); Z = sp(np.cos(p), 2 / (s.e + 1.2 * sq * (q < 0)))
        return np.stack(np.broadcast_arrays(cx + X * (a * fx + grow * (1 - sq * (q < 0))), y, cz + Z * (b * fz + grow)), -1)
lg0 = Leg(520, 846, LI, LX, LF, LB, e=2.25)
lg0.paint(dict(F=[(434, 562), (472, 566), (486, 600), (498, 640), (510, 680), (518, 720), (522, 760), (526, 800), (529, 838), (472, 838), (464, 800), (456, 740), (444, 670), (434, 620)], S=[(934, 584), (952, 600), (964, 640), (978, 680), (992, 720), (1004, 760), (1016, 800), (1028, 838), (990, 838), (966, 800), (952, 750), (941, 700), (932, 640)]), 300, 520, rm=dict(F=[(434, 640), (520, 636), (526, 706), (440, 706)] and [[(430, 642), (530, 634), (530, 704), (430, 704)]], S=[[(920, 642), (992, 640), (996, 702), (926, 704)]]), bnd=(64, 176), gl=.16, tone=1.12, sf=15)
def tint(r, k, o=0.): x, y, w, h = r; at.c[y:y + h, x:x + w] = np.clip(at.c[y:y + h, x:x + w] * np.array(k, np.float32) + np.array(o, np.float32), 0, 255)
tint(lg0.r, (1.06, 1.12, 1.34), (5, 7, 14))
def slim(f, g, k, ks=0.): return lambda y: (f(y) + g(y)) / 2 + (f(y) - g(y)) / 2 * k + ks
KL = tab((480, 1.), (600, .98), (700, .90), (800, .84), (846, .82)); lx = lambda y: (LX(y) + LI(y)) / 2 + (LX(y) - LI(y)) / 2 * KL(y); li = lambda y: (LX(y) + LI(y)) / 2 - (LX(y) - LI(y)) / 2 * KL(y); lf = lambda y: (LF(y) + LB(y)) / 2 + (LF(y) - LB(y)) / 2 * tab((480, 1.), (600, 1.), (700, .93), (800, .88), (846, .84))(y); lb = lambda y: (LF(y) + LB(y)) / 2 - (LF(y) - LB(y)) / 2 * tab((480, 1.), (600, 1.), (700, .93), (800, .88), (846, .84))(y)
lg = Leg(478, 846, li, lx, lf, lb, e=2.2); lg.pr = lg0.pr; KN = 802
def legW(P, y, p):
    n = len(y); q = np.sin(p); a = sm(520, 600, y + 14 * q); b = sm(575, 665, y); e1 = sm(KN - 46, KN + 2, y); e2 = sm(KN - 2, KN + 46, y); up = 1 - e1; w1 = sm(960, 1000, y); w2 = sm(996, 1026, y)
    return mix(n, [('hips', (1 - a)), ('hhL', a * (1 - b)), ('ulL', a * b * up), ('knL', a * b * (1 - up) * (1 - e2)), ('llL', a * b * e2 * (1 - w2)), ('ftL', a * b * e2 * w2)])
for sd in (1, -1): lg.mesh(M, 30, 24, legW, side=sd, r=lg0.r, ys=np.r_[np.linspace(478, 590, 8), np.linspace(605, 740, 9), np.linspace(752, 846, 13)])
leather = tex(np.clip(flat((74, 52, 44), 200, 36, 4) * (1 - .35 * np.abs(np.linspace(-1, 1, 36))[:, None, None] ** 6), 0, 255).astype(np.float32), .42)
def buckle(T, t, p, W, w=9., h=11.):  # 皮帶扣：方框
    c = T.at(t, p, grow=3.4); e = 1e-2; u = T.at(t, p + e) - T.at(t, p - e); u /= np.linalg.norm(u); v = np.array([0, 1., 0]); n = np.cross(v, u); n *= np.sign(n @ (c - T.at(t, p, grow=-5))); fr = [(-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1)]; o = np.array([c + u * x * w + v * y * h for x, y in fr]); i = np.array([c + u * x * (w - 3.2) + v * y * (h - 3.2) for x, y in fr]); q = np.stack([o - n * 2, o + n * 1.6, i + n * 1.6, i - n * 2]); uu, vv = at.uv(plain, np.zeros((4, 5)) + .5, np.array([[0.] * 5, [.3] * 5, [.8] * 5, [1.] * 5])); return q, uu, vv, W(q.reshape(-1, 3), np.full(20, float(t)), np.full(20, float(p)))
for t in (654, 689):  # 左大腿的兩條皮帶
    ring(lg, lambda I, t=t: t + 5 * np.sin(I), 15, legW, .8, r=leather, rep=1, n=30, th=2.4); q, u, v, w_ = buckle(lg, t + 3, .95, legW, 8.5, 10.5); put(M, q, u, v, w_)
# ── 靴子 ──
BX = tab((820, 110), (836, 111), (890, 106.5), (912, 109.5), (960, 104.5), (1000, 108.5), (1020, 109)); BI_ = tab((820, 36), (836, 36.5), (885, 44.5), (915, 50.5), (960, 59.5), (1000, 62.5), (1020, 63)); BF = tab((820, 14), (838, 14), (890, 5), (915, 0), (985, -6), (1010, -2), (1020, 2)); BB = tab((820, -56), (836, -57), (870, -67), (912, -62), (960, -55), (1000, -57), (1020, -60))
bt0 = Tube(840, 1016, BI_, BX, BF, BB, e=2.2); bt0.paint(dict(F=[(478, 890), (536, 890), (540, 912), (534, 960), (536, 1000), (540, 1012), (492, 1012), (488, 960), (480, 915)], S=[(984, 890), (1040, 890), (1046, 912), (1040, 960), (1040, 1012), (992, 1012), (990, 960), (986, 915)], B=[(1522, 892), (1470, 892), (1468, 912), (1472, 960), (1470, 1012), (1508, 1012), (1512, 960), (1518, 915)]), 300, 300, bnd=(52, 128), gl=.36, tone=1.1)
fc = lambda f, g, k: (lambda y: (f(y) + g(y)) / 2 + (f(y) - g(y)) / 2 * k(y)); kb = tab((820, .80), (870, .82), (912, .84), (960, .86), (1020, .95)); bt = Tube(840, 1016, fc(BI_, BX, kb), fc(BX, BI_, kb), fc(BF, BB, kb), fc(BB, BF, kb), e=2.2); bt.pr = bt0.pr
CF0 = Tube(826, 886, lambda y: BI_(y) - 2 - (y - 826) * .02, lambda y: BX(y) + 3 + (y - 826) * .07, lambda y: BF(y) + 6 + (y - 826) * .03, lambda y: BB(y) - 6, e=2.2); CF0.paint(dict(F=[(467, 832), (500, 842), (537, 832), (543, 868), (540, 878), (500, 884), (466, 874)], S=[(980, 850), (988, 842), (1042, 828), (1050, 866), (1046, 876), (1000, 884), (980, 872)], B=[(1532, 840), (1468, 838), (1462, 872), (1496, 882), (1532, 878)]), 420, 130, bnd=(66, 128), ero=2, gl=.36, tone=1.1)
CF = Tube(826, 886, lambda y: bt.xl(840) - 1.5 - (y - 826) * .03, lambda y: bt.xr(840) + 1.5 + (y - 826) * .06, lambda y: bt.zf(840) + 2 + (y - 826) * .03, lambda y: bt.zb(840) - 1.5 - (y - 826) * .05, e=2.15); CF.pr = CF0.pr
for sd in (1, -1):
    bt.mesh(M, 18, 22, legW, side=sd, r=bt0.r, ys=np.r_[np.linspace(842, 960, 9), np.linspace(972, 1016, 6)]); CF.mesh(M, 6, 26, legW, side=sd, r=CF0.r, ys=np.linspace(827, 885, 6)); ring(CF, 884.5, 5, legW, -.6, n=28, side=sd, rep=8, th=1.6); ring(CF, 829, 5, legW, -1., n=28, side=sd, rep=1, r=leather, th=1.6)
    J, I = np.meshgrid([0, 1.], np.linspace(-np.pi, np.pi, 25), indexing='ij'); q = np.stack([CF.at(np.full(25, 827.), I[0]), CF.at(np.full(25, 831.), I[0], .84, .84)]); u, v = at.uv(leather, J * 0 + .5, J * 0 + .5); put(M, q, u, v, legW(None, np.full(50, 827.), np.zeros(50)), sd, True); q = np.stack([CF.at(np.full(25, 886.), I[0]), CF.at(np.full(25, 880.), I[0], .86, .86)]); put(M, q, u, v, legW(None, np.full(50, 886.), np.zeros(50)), sd)
    ring(bt, lambda I: 902 + 3 * np.sin(I), 14, legW, .6, r=leather, rep=1, n=26, th=2.2, side=sd); q, u, v, w_ = buckle(bt, 903, 1.45, legW, 8, 9.5); put(M, q, u, v, w_, sd)
def foot():  # 鞋子：從腳跟到腳尖一圈一圈（顏色從側面圖）
    X = np.array([1049.5, 1048, 1044, 1034, 1020, 1004, 990, 976, 960, 944, 930, 920, 914, 911.5]); top = np.array([1052, 1040, 1022, 1004, 998, 1000, 1008, 1017, 1033, 1044, 1050, 1056, 1064, 1070.]); b_ = np.array([1056, 1066, 1075, 1076, 1075, 1068, 1069, 1077, 1080, 1081, 1081, 1080, 1078, 1074.]); hw = np.array([.5, 9, 16, 19.5, 21, 21, 21, 22, 24, 25, 24.5, 20.5, 13.5, 3.]); tw, th = 330, 210; ii = np.linspace(0, 13, 28); f = lambda a: np.interp(ii, range(14), a); X, top, b_, hw = map(f, (X, top, b_, hw)); gx, gy = np.meshgrid(np.linspace(908, 1052, tw), np.linspace(994, 1084, th)); im = np.clip(look('S', IM['S'], gx, gy), 0, 255) * 1.1; mk = look('S', cv2.erode((MK['S'] * pm('S', [(916, 1078), (916, 1064), (930, 1054), (962, 1038), (986, 1018), (1006, 1004), (1034, 1004), (1043, 1030), (1043, 1072), (1000, 1070)]) > .5).astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32), gx, gy, cv2.INTER_LINEAR); r = tex(fillup(im, mk, False), .4); ph = np.linspace(-np.pi, np.pi, 21); PH, Q = np.meshgrid(ph, np.arange(28), indexing='ij'); yc, hy = (top + b_) / 2, (b_ - top) / 2; x = hw[Q] * sp(np.sin(PH), .8) * (1 + .06 * sm(.2, -.8, np.cos(PH))); y = yc[Q] - hy[Q] * sp(np.cos(PH), .72); z = CX['S'] - X[Q]
    c, s_ = np.cos(14 * D), np.sin(14 * D); z0 = z + 34; P = np.stack([84.5 + x * c + z0 * s_, y, -34 + z0 * c - x * s_], -1); u, v = at.uv(r, (np.clip(X[Q], 921, 1040) - 908) / 144, (np.clip(y, 1008, 1074) - 994) / 90); ft = lambda q, zz, yy: mix(q, [('llL', 1 - sm(998, 1024, yy)), ('ftL', sm(998, 1024, yy) * (1 - sm(12, 34, zz))), ('toL', sm(998, 1024, yy) * sm(12, 34, zz))])
    for sd in (1, -1): put(M, P, u, v, ft(P[..., 0].size, z.ravel(), y.ravel()), sd, True)
foot()
for sd in (1, -1): disc((sd * 109, 1036, -36), (1 if sd > 0 else -1, -.1, -.2), 15, [('ftL' if sd > 0 else 'ftR', 1.)], 3.4, teeth=11)
# ── 兩條衣尾（遊戲裡是真的布）── 外面：老師圖的背面（金色齒輪花紋）；裡面：淺藍色
def tails():
    TW, TH = 210, 560; v, u = np.meshgrid((np.arange(TH) + .5) / TH, (np.arange(TW) + .5) / TW, indexing='ij'); y = 500 + v * 318; xin = np.interp(y, [500, 592, 818], [1573, 1573, 1553.5]); wd = np.interp(v, [0, .35, .7, 1], [44, 56, 70, 80]); x = xin - 1.5 - u * wd; im = np.clip(look('B', IM['B'], x, y), 0, 255); ok = (look('B', MK['B'], x, y, cv2.INTER_LINEAR) > .9).astype(np.float32); ok = cv2.erode(ok.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32); im = fillup(im, ok, False)
    e = np.minimum(u * TW, (1 - u) * TW); e = np.minimum(e, np.where(v > .5, (1 - v) * TH, 99)); g = goldpic(TW, TH, lambda a, b: .5 + .25 * np.sin(b * 60)); tr = sm(12.5, 11, e); ln = sm(15.5, 13.5, e) * (1 - tr); mk = lambda base: (base * (1 - ln[..., None] * .65) * (1 - tr[..., None]) + g * tr[..., None])
    A = mk(im * np.array([1.04, 1.04, 1.06])); q = np.zeros(A.shape, np.float32); q[..., 0] = np.maximum(gold(A), tr); q[..., 1] = .16 + .6 * q[..., 0]; ro = at.add(np.clip(A, 0, 255), None, q)
    base = ramp(np.clip(.45 + .18 * np.sin(u * 3.1) - .12 * v + cv2.GaussianBlur(rng.normal(0, 1, (TH, TW)).astype(np.float32), (0, 0), 9) * .5, 0, 1), [(48, 58, 96), (84, 98, 146), (134, 150, 192)]); B = mk(base); q = np.zeros(B.shape, np.float32); q[..., 0] = tr; q[..., 1] = .16 + .6 * tr; ri = at.add(np.clip(B, 0, 255), None, q); NK, NR = 5, 12
    X = np.linspace(3, 45, NK); y0 = 484.; pp = np.linspace(np.pi, np.pi / 2, 200); q = coat.at(np.full(200, y0), pp, grow=1.5); A0 = np.stack([X, np.full(NK, y0), np.interp(X, q[:, 0], q[:, 2])], 1); return dict(o=[ro[0] / AW, 1 - (ro[1] + ro[3]) / AH, (ro[0] + ro[2]) / AW, 1 - ro[1] / AH], i=[ri[0] / AW, 1 - (ri[1] + ri[3]) / AH, (ri[0] + ri[2]) / AW, 1 - ri[1] / AH], a=np.round(S2(A0) - S2(np.array(JP['hips'], float)), 4).tolist(), len=round(312 * K, 4), w=[round(float(np.interp(r / (NR - 1), [0, .35, .8, 1], [40, 38, 29, 17])) * K, 4) for r in range(NR)], tip=.16, nk=NK, nr=NR)
TAIL = tails()
# ── 臉、頭髮、手（VRoid CC0）──  VRM 座標（臉朝 -z）➜ 遊戲座標（臉朝 +z）
VR = VRM(VF); cv = lambda P: np.asarray(P) * np.array([-1., 1, -1]); jw = lambda n: cv(VR.wp[VR.id[n]]); VB = {}
for s in 'LR':
    for a, b in (('Hand', 'ha'),): VB[VR.id['J_Bip_%s_%s' % (s, a)]] = BI[b + s]
    for a, b in (('Thumb', 'th'), ('Index', 'in'), ('Middle', 'mi'), ('Ring', 'ri'), ('Little', 'li')):
        for i in (1, 2, 3): VB[VR.id['J_Bip_%s_%s%d' % (s, a, i)]] = BI[b + str(i) + s]
HS = .885; H0 = jw('J_Bip_C_Head'); HP = S2(np.array(JP['head'], float)); hd = lambda P: (cv(P) - H0) * HS + HP
af = Atlas(2048, 2048); PIC = lambda i, w, h: np.asarray(VR.img(i).convert('RGBA').resize((w, h), Image.LANCZOS)).astype(np.float32)
def imgid(mat): return VR.J['textures'][[m for m in VR.J['materials'] if m['name'] == mat][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']
def face(cfg):
    """頭 ＝ 老師的三面圖（_hero_head.py）；脖子、手 ＝ VRoid（CC0）"""
    PC = HD.Pic(HF); mat = lambda h, w, gl: np.dstack([np.zeros((h, w)), np.full((h, w), gl), np.zeros((h, w))]).astype(np.float32); o = HD.build(PC, lambda c, a: af.add(np.clip(c, 0, 255), a, mat(c.shape[0], c.shape[1], .12)), lambda r, u, v: af.uv(r, u, v))
    def part(q, ball, X=None):  # 圖的像素 ➜ 公尺；法線跟「一顆球」混在一起（光影才乾淨）
        P, U, F, x = q; P = P - np.array([0, 4.5, 0]); n = HD.normals(P, F) * np.array([1, -1, 1.]); G = S2(P); c = S2(np.array([0, 168., -2.])); b = G - c; b /= np.maximum(np.linalg.norm(b, axis=1, keepdims=True), 1e-9); sg = np.sign((n * b).sum(1, keepdims=True)); sg[sg == 0] = 1; m = n * sg * (1 - ball) + b * ball; m /= np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-9); J = np.zeros((len(P), 4), int); J[:, 0] = BI['head']; W = np.zeros((len(P), 4)); W[:, 0] = 1; return dict(P=G, N=m, U=U, J=J, W=W, F=F, X=x)
    out = dict(face=[part(o['face'], .30)], faceA=[part(o['mouth'], .5)], hair=[part(o['hair'], .55)]); tone = o['tone'] * np.array([.90, .74, .72])
    body = VR.mesh('Body'); q0 = [b for b in body if 'SKIN' in b['mat']][0]; pt = lambda c, gl: af.add(np.clip(np.zeros((40, 40, 3), np.float32) + np.array(c, np.float32) + rng.normal(0, 2, (40, 40, 1)), 0, 255), None, mat(40, 40, gl)); rect = dict(skin=pt(tone, .12), cap=pt((62, 70, 98), .1)); hv = np.zeros(len(q0['P']), bool); hv[np.concatenate([b['f'] for b in body if 'SKIN' in b['mat']]).ravel()] = 1; hv &= np.abs(cv(q0['P'])[:, 0]) > np.abs(jw('J_Bip_L_Hand')[0]) - .02; hu = q0['U'][hv]; ub = [hu[:, 0].min(), hu[:, 1].min(), hu[:, 0].max(), hu[:, 1].max()]
    bi = np.asarray(VR.img(imgid(q0['mat'])).convert('RGB')).astype(np.float32); hh_, ww_ = bi.shape[:2]; cr_ = bi[int(ub[1] * hh_):int(np.ceil(ub[3] * hh_)), int(ub[0] * ww_):int(np.ceil(ub[2] * ww_))]; cr_ = cv2.resize(cr_, (146, 146), interpolation=cv2.INTER_AREA); Lh = cr_ @ np.array([.3, .5, .2], np.float32); Lh = Lh / np.median(Lh); Lh = np.clip(Lh, .5, 1.12) ** 2.6; nz_ = cv2.GaussianBlur(rng.normal(0, 1, Lh.shape).astype(np.float32), (0, 0), .9) * .10; rect['gl2'] = af.add(np.clip(np.array(cfg['glove'], np.float32) * (Lh + nz_)[..., None], 0, 255), None, None); uvq = lambda k, U: np.stack(af.uv(rect[k], np.clip(U[:, 0], 0, 1), np.clip(U[:, 1], 0, 1)), 1)
    # 脖子、頭皮、手
    q = body[0]; F = np.concatenate([b['f'] for b in body if 'SKIN' in b['mat']]); Pg = cv(q['P']); y = Pg[:, 1]; kp = (y > 1.415) & (np.abs(Pg[:, 0]) < .115); f = F[kp[F].all(1)]; Qa = (Pg - H0) * HS + HP; f = f[(Qa[f][:, :, 1] < float(YS(np.array(176.))) * K).all(1)]; u, inv = np.unique(f, return_inverse=True); Q = Pg[u]; Q2 = (Q - H0) * HS + HP; J = np.zeros((len(u), 4), int); W = np.zeros((len(u), 4)); wn = sm(1.52, 1.47, Q[:, 1]); wc = sm(1.445, 1.415, Q[:, 1]); J[:, 0] = BI['head']; J[:, 1] = BI['neck']; J[:, 2] = BI['uchest']; W[:, 0] = 1 - wn; W[:, 1] = wn * (1 - wc); W[:, 2] = wn * wc; sk = Q[:, 1] < 1.535; t_ = sm(1.50, 1.60, Q[:, 1])[:, None]; Q2 = Q2 * (1 - t_) + t_ * ((Q2 - S2(np.array([0, 190., -6.]))) * np.array([.84, 1, .84]) + S2(np.array([0, 190., -6.]))); UU = np.where(sk[:, None], uvq('skin', np.zeros((len(u), 2)) + .5), uvq('cap', np.zeros((len(u), 2)) + .5)); B = [dict(P=Q2, N=q['N'][u] * np.array([-1, 1, -1]), U=UU, J=J, W=W, F=inv.reshape(-1, 3), X=np.zeros((len(u), 2)))]; n0 = len(u); rg = {}
    for s, sg in (('L', 1), ('R', -1)):
        wst = jw('J_Bip_%s_Hand' % s); hs = {k: v for k, v in VB.items() if BN[v].endswith(s)}; w = np.zeros(len(Pg)); Jm = np.zeros_like(q['J'])
        for a, b in hs.items(): w += (q['W'] * (q['J'] == a)).sum(1); Jm = np.where(q['J'] == a, b, Jm)
        kp = (w > .02) & (Pg[:, 0] * sg > .3); f = F[kp[F].all(1)]; u, inv = np.unique(f, return_inverse=True); jj = np.where(np.isin(q['J'][u], list(hs)), Jm[u], BI['ha' + s]); A, WD = np.array(JP['la' + s], float), np.array(JP['ha' + s], float); d = S2(WD) - S2(A); d = d / np.linalg.norm(d); Rm = qmat(qfrom(np.array([sg, 0, 0.]), d)); Q = ((Pg[u] - wst) * cfg['hand']) @ Rm.T + S2(WD); n = (q['N'][u] * np.array([-1, 1, -1])) @ Rm.T; g = Q + n * .0012; uv_ = uvq('gl2', np.stack([(q['U'][u][:, 0] - ub[0]) / (ub[2] - ub[0]), (q['U'][u][:, 1] - ub[1]) / (ub[3] - ub[1])], 1)); B.append(dict(P=g, N=n, U=uv_, J=jj, W=q['W'][u], F=inv.reshape(-1, 3) + n0, X=np.zeros((len(u), 2)))); n0 += len(u)
        for a, b in hs.items():
            if BN[b].startswith('ha'): continue
            p = VR.par[a]; rg[BN[b]] = (cv(VR.wp[a]) - cv(VR.wp[p])) * cfg['hand']
    out['skin'] = B; return out, o['mo'] / af.W, rg
def qfrom(a, b):  # a ➜ b 最短的轉法（四元數 x y z w）
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); c = np.cross(a, b); q = np.array([c[0], c[1], c[2], 1 + a @ b]); return q / np.linalg.norm(q)
def qmul(a, b): x, y, z, w = a; X, Y, Z, W_ = b; return np.array([w * X + x * W_ + y * Z - z * Y, w * Y - x * Z + y * W_ + z * X, w * Z + x * Y - y * X + z * W_, w * W_ - x * X - y * Y - z * Z])
qinv = lambda q: q * np.array([-1, -1, -1, 1.])
def qmat(q): x, y, z, w = q; return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
# ── 骨架：T 字姿勢（全部不轉）的位移 ＋ 縫衣服那一刻的姿勢（A 字）──
def rig(rg):
    jm = {k: S2(np.array(v, float)) for k, v in JP.items()}; I4 = np.array([0, 0, 0, 1.]); off, qA, gq = {}, {}, {}; toe = {}
    for b in BN:
        p = PA[b]
        if b[:-1] in ('eyL', 'eyR') or b in ('eyL', 'eyR'): e = hd(np.array(VR.wp[VR.id['J_Adj_%s_FaceEye' % b[-1]]])); off[b] = e - HP; qA[b] = I4; gq[b] = gq[p]; continue
        if b in rg: off[b] = rg[b]; qA[b] = I4; gq[b] = gq[p]; continue
        s = b[-1]; sg = 1 if s == 'L' else -1; k = b[:-1]
        if p is None: off[b] = jm[b]; qA[b] = I4; gq[b] = I4; continue
        d = jm[b] - jm[p]; L = np.linalg.norm(d); rest = {'la': [sg, 0, 0], 'ha': [sg, 0, 0], 'll': [0, -1, 0], 'ft': [0, -1, 0]}.get(k)
        off[b] = np.array(rest, float) * L if rest else ({'el': np.array([sg, 0, 0.]), 'tw': np.zeros(3), 'kn': np.array([0, -1., 0])}.get(k, None) if k in ('el', 'tw', 'kn') else d)
        if k in ('el', 'kn'): off[b] = off[b] * np.linalg.norm(jm[b] - jm[p])
        nxt = {'ua': 'la', 'la': 'ha', 'ul': 'll', 'll': 'ft'}.get(k)
        if nxt: g = qfrom(np.array([sg, 0, 0.]) if k in ('ua', 'la') else np.array([0, -1., 0]), jm[nxt + s] - jm[b])
        elif k == 'ha': g = gq['la' + s]
        elif k in ('ft', 'to'): a = sg * 15 * D; g = np.array([0, np.sin(a / 2), 0, np.cos(a / 2)])
        elif k == 'shh': g = gq[p]
        elif k == 'hh': g = gq[p]
        else: g = gq[p]
        gq[b] = g
        if k == 'to': Rg = qmat(gq['ft' + s]); off[b] = Rg.T @ d
        qA[b] = qmul(qinv(gq[p]), g)
    # 半彎的骨頭：縫的時候就放在一半
    hf = lambda q: (lambda t: t / np.linalg.norm(t))(q * .5 * np.sign(q[3]) + I4 * .5)
    for s in 'LR':
        for h, src in (('shh', 'ua'), ('el', 'la'), ('hh', 'ul'), ('kn', 'll')): qA[h + s] = hf(qA[src + s])
    return off, qA
# ── 翅膀：金色骨架＋光羽毛（背面圖左邊那一隻 ＝ 角色的左邊）──
def wing():
    a = IM['W']; ox, oy = OR['W']; h, w = a.shape[:2]; Y, X = np.mgrid[0:h, 0:w] / 2.; X += ox; Y += oy; mx, mn = a.max(2), a.min(2); sat = mx - mn; gold = (a[..., 0] > a[..., 2] + 34) & (a[..., 0] > a[..., 1]) & (mx > 60); line = (mx < 120) & (a[..., 0] >= a[..., 2] - 4); gm = cv2.morphologyEx((gold | line).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); feather = np.clip((a[..., 2] - a[..., 0] - 10) / 46., 0, 1); reg = poly([((x - ox) * 2, (y - oy) * 2) for x, y in [(1219, 78), (1300, 120), (1344, 146), (1392, 182), (1428, 196), (1433, 188), (1445, 205), (1462, 222), (1466, 250), (1500, 284), (1520, 288), (1562, 300), (1562, 356), (1522, 372), (1512, 420), (1500, 430), (1478, 452), (1445, 492), (1395, 500), (1294, 514), (1294, 500), (1366, 432), (1372, 418), (1402, 396), (1424, 376), (1398, 364), (1350, 352), (1300, 326), (1255, 262), (1225, 180)]], (h, w)); body = poly([((x - ox) * 2, (y - oy) * 2) for x, y in [(1418, 372), (1432, 330), (1470, 262), (1500, 262), (1560, 262), (1560, 515), (1400, 515), (1402, 440)]], (h, w)); br = np.clip((mn - 95) / 70., 0, 1); al = np.maximum(gm.astype(np.float32), feather * np.where(body > .5, br, 1)); al = np.where(body > .5, np.maximum(gm * ((gold | (cv2.dilate(gold.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)).astype(np.float32)), np.clip((a[..., 2] - 128) / 80., 0, 1) * (a[..., 1] > 120)), al) * reg; glow = np.where(gm[..., None] > 0, 0, 1) * feather[..., None]; c = a.copy(); ft = (gm == 0); base = np.array([70, 190, 255.]); c[ft] = np.clip(c[ft] * .75 + base * .30 + (feather[ft][:, None]) * np.array([-40, 10, 20.]), 0, 255); return c, cv2.GaussianBlur(al.astype(np.float32), (0, 0), .8)
def wings():
    wc, wa = wing(); wc = fillup(wc, np.where(wa > .15, 1., 0).astype(np.float32), False); aw = Atlas(1024, 1024); WR = {}; ox, oy = OR['W']
    def cut(name, x0, y0, x1, y1, fn=None, xy=None):
        a, b, c, d = int((y0 - oy) * 2), int((y1 - oy) * 2), int((x0 - ox) * 2), int((x1 - ox) * 2); i, q = wc[a:b, c:d], wa[a:b, c:d].copy(); yy, xx = np.mgrid[a:a + q.shape[0], c:c + q.shape[1]] / 2.
        if fn: q *= fn(xx + ox, yy + oy).astype(np.float32)
        r = aw.add(i, q, None, xy); WR[name] = dict(uv=[round(float(v), 5) for v in (r[0] / 1024, 1 - (r[1] + r[3]) / 1024, (r[0] + r[2]) / 1024, 1 - r[1] / 1024)], box=[x0, y0, x1, y1])
    cut('up', 1218, 82, 1548, 374, lambda x, y: ((x - 1520.5) ** 2 + (y - 328) ** 2) > 40 ** 2, (4, 4)); cut('dn', 1300, 364, 1530, 512, None, (4, 600)); xy = dict(g0=(680, 4), g1=(680, 180), g2=(680, 370))
    for n, (cx, cy, r) in dict(g0=(1520.5, 328, 40), g1=(1407, 257, 43), g2=(1449, 309, 29)).items(): cut(n, cx - r, cy - r, cx + r, cy + r, lambda x, y: ((x - cx) ** 2 + (y - cy) ** 2) < r * r, xy[n])
    Image.fromarray(np.dstack([np.clip(aw.c, 0, 255), np.clip(aw.a, 0, 1) * 255]).astype(np.uint8)).save(os.path.join(OUT, 'wg.webp'), quality=90, method=6, exact=True); return WR
# ── 輸出 ── <名字>.bin：檔頭（JSON）＋每一組的頂點
CFG = dict(b24=dict(glove=(66, 50, 44), hand=1.0))
def save(name):
    cfg = CFG[name]; o, mo, rg = face(cfg); off, qA = rig(rg); P, N, U, J, W, F, X = M.out(); G = dict(cloth=dict(P=P, N=N, U=U, J=J, W=W, F=F, X=X)); cat = lambda L, k, ax=0: np.concatenate([x[k] for x in L], ax)
    for k in ('skin', 'face', 'faceA', 'hair'): G[k] = {q: cat(o[k], q) for q in 'PNUJWFX'}
    B = b''; H = dict(bones=[[b, -1 if PA[b] is None else BI[PA[b]]] + [round(float(v), 5) for v in off[b]] + [round(float(v), 5) for v in qA[b]] for b in BN], parts=[], mo=round(float(mo), 6), tail=TAIL, wing=wings(), px={k: [round(float(v), 5) for v in (r[0] / AW, 1 - (r[1] + r[3]) / AH, (r[0] + r[2]) / AW, 1 - r[1] / AH)] for k, r in dict(gold=plain, band=band, medal=MEDAL, leather=leather, inn=inn).items()}, K=K, Y0=Y0)
    for k, g in G.items():
        n = len(g['P']); lo = g['P'].min(0); sz = np.maximum(g['P'].max(0) - lo, 1e-6); w8 = np.round(g['W'] * 255).astype(int); w8[:, 0] += 255 - w8.sum(1); nn = g['N'] / np.maximum(np.linalg.norm(g['N'], axis=1, keepdims=True), 1e-9); q = dict(k=k, n=n, t=len(g['F']), lo=[round(float(v), 5) for v in lo], sz=[round(float(v), 5) for v in sz], o=len(B)); b = [np.round((g['P'] - lo) / sz * 65535).astype('<u2').tobytes(), np.round(np.clip(g['U'], 0, 1) * 65535).astype('<u2').tobytes(), np.concatenate([np.round(nn * 127), np.zeros((n, 1))], 1).astype('i1').tobytes(), g['J'].astype('u1').tobytes(), w8.astype('u1').tobytes(), np.round(np.clip(g['X'], 0, 1) * 255).astype('u1').tobytes(), g['F'].astype('<u2').tobytes()]
        assert n < 65536; b = b''.join(b); b += b'\0' * (-len(b) % 4); B += b; H['parts'].append(q)
    j = json.dumps(H, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); f = os.path.join(OUT, name); open(f + 'r.bin', 'wb').write(struct.pack('<I', len(j)) + j + B)
    rgba = lambda A: np.dstack([np.clip(A.c, 0, 255), A.a * 255]).astype(np.uint8); Image.fromarray(rgba(at)).save(f + 'c.webp', quality=90, method=6, alpha_quality=80, exact=True); Image.fromarray(rgba(af)).save(f + 'f.webp', quality=92, method=6, alpha_quality=90, exact=True)
    Lm = at.c @ np.array([.3, .5, .2], np.float32) / 255.; hgt = cv2.GaussianBlur(at.m[..., 0], (0, 0), 1.0) * 1.1 + (Lm - cv2.GaussianBlur(Lm, (0, 0), 6)) * .9; gx, gy = cv2.Sobel(hgt, cv2.CV_32F, 1, 0, ksize=3) * .55, cv2.Sobel(hgt, cv2.CV_32F, 0, 1, ksize=3) * .55; n3 = np.dstack([-gx, gy, np.ones_like(gx)]); n3 /= np.linalg.norm(n3, axis=2, keepdims=True); mm = np.dstack([at.m[..., 0], at.m[..., 1], np.clip(at.m[..., 2], 0, 1)]) * 255; half = lambda A: cv2.resize(A.astype(np.float32), (AW // 2, AH // 2), interpolation=cv2.INTER_AREA)
    Image.fromarray(np.clip(half(mm), 0, 255).astype(np.uint8)).save(f + 'm.webp', quality=88, method=6); Image.fromarray(np.clip(half((n3 * .5 + .5) * 255), 0, 255).astype(np.uint8)).save(f + 'n.webp', quality=88, method=6)
    print(name, '頂點', {q['k']: (q['n'], q['t']) for q in H['parts']}, '貼圖用到', at.y + at.h, af.y + af.h, {x: os.path.getsize(f + x) // 1024 for x in ('r.bin', 'c.webp', 'f.webp', 'm.webp', 'n.webp')}, 'KB')
if __name__ == '__main__': save('b24')
