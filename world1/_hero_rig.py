# 會彎的 3D 主角：老師的三面圖（衣服、臉、頭髮）＋ VRoid 官方公開授權 CC0 的脖子、手 ➜ world1/h/<名字>.bin ＋ <名字>.webp（衣服）＋ <名字>f.webp（臉、頭髮、手）
# 用法：<有 numpy opencv pillow 的 python> world1/_hero_rig.py 放大兩倍的圖的資料夾 HairSample_Male.vrm 頭放大八倍的圖的資料夾
# 座標：X ＝ 正面圖往右（角色的左手邊），Y ＝ 圖的列（往下），Z ＝ 往前；單位 ＝ 老師那張 2000x1125 原圖的像素；K ＝ 一個像素幾公尺
import sys, os, json, struct, numpy as np, cv2
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); from _vrm import VRM; import _tone as TO
SRC, VF, HF = sys.argv[1], sys.argv[2], sys.argv[3]; OUT = os.path.join(HERE, 'h'); NAME = sys.argv[4] if len(sys.argv) > 4 else 'b24'; GIRL = NAME == 'b25'; AW, AH = 2048, 2048; K = .00178; Y0 = 1081; D = np.pi / 180; rng = np.random.default_rng(7)
HD = __import__('_hero_head_f' if GIRL else '_hero_head')  # b25 ＝ 金髮少女（高馬尾）
R = lambda f: np.asarray(Image.open(os.path.join(SRC, f)).convert('RGB')).astype(np.float32)
OR = dict(F=(215, 75), S=(885, 75), B=(1355, 75)); IM = {k: R(k + '24.png') for k in OR}; CX = dict(F=429.5, S=985, B=1573)
def poly(P, sh, bl=0):
    m = Image.new('L', (sh[1], sh[0]), 0); ImageDraw.Draw(m).polygon([tuple(map(float, p)) for p in P], fill=255); m = np.asarray(m).astype(np.float32) / 255; return cv2.GaussianBlur(m, (0, 0), bl) if bl else m
def bgmask(a):
    mn, mx = a.min(2), a.max(2); bg = ((mn > 196) & (mx - mn < 17)).astype(np.uint8); h, w = bg.shape; m = np.zeros((h + 2, w + 2), np.uint8); b2 = bg.copy()
    for x, y in [(x, y) for x in range(4, w, 40) for y in (4, h - 5)] + [(x, y) for y in range(4, h, 40) for x in (4, w - 5)]:
        if b2[y, x] == 1: cv2.floodFill(b2, m, (x, y), 2)
    return (b2 != 2).astype(np.float32)
MK = {k: bgmask(IM[k]) for k in 'FSB'}
def pm(k, P, bl=0): ox, oy = OR[k]; return poly([((x - ox) * 2, (y - oy) * 2) for x, y in P], IM[k].shape, bl)
if GIRL:
    for k_, q_ in dict(B=[[(1524, 200), (1622, 200), (1624, 262), (1613, 300), (1594, 324), (1550, 324), (1537, 304), (1523, 270)]], F=[[(374, 196), (374, 236), (380, 250), (402, 262), (394, 240), (392, 196)], [(486, 196), (486, 236), (479, 250), (457, 262), (465, 240), (467, 196)]], S=[[(968, 200), (1001, 200), (1001, 226), (993, 240), (982, 254), (968, 262)], [(1044, 200), (1044, 262), (1066, 283), (1072, 330), (1130, 330), (1130, 60), (1044, 60)]]).items():
        for q in q_: MK[k_] = MK[k_] * (1 - pm(k_, q))
def look(k, img, x, y, inter=cv2.INTER_CUBIC): ox, oy = OR[k]; return cv2.remap(img, ((x - ox) * 2).astype(np.float32), ((y - oy) * 2).astype(np.float32), inter, borderMode=cv2.BORDER_REPLICATE)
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
class Atlas:  # 一張大圖，把小塊排進去（哪裡最低就放哪裡）
    def __init__(s, w, h): s.W, s.H = w, h; s.c = np.zeros((h, w, 3), np.float32); s.a = np.zeros((h, w), np.float32); s.m = np.zeros((h, w, 3), np.float32); s.sky = np.full(w // 4, 4, int); s.y = s.h = 0
    def add(s, img, al=None, mat=None):
        h, w = img.shape[:2]; n = -(-(w + 7) // 4); c = np.lib.stride_tricks.sliding_window_view(s.sky, n).max(1); i = int(np.argmin(c + np.arange(len(c)) * 1e-4)); x, y = i * 4 + 3, int(c[i]); s.sky[i:i + n] = y + h + 6; s.y = max(s.y, y + h)
        assert y + h + 3 <= s.H, '貼圖放不下 %d' % (y + h); P = 3; al = np.ones((h, w), np.float32) if al is None else al; e = lambda q: cv2.copyMakeBorder(q.astype(np.float32), P, P, P, P, cv2.BORDER_REPLICATE)
        for dst, q in ((s.c, img), (s.a, al), (s.m, np.zeros((h, w, 3), np.float32) if mat is None else mat)):
            v = e(q); x0, y0 = max(x - P, 0), max(y - P, 0); v = v[y0 - (y - P):, x0 - (x - P):]; x1, y1 = min(x0 + v.shape[1], s.W), min(y0 + v.shape[0], s.H); dst[y0:y1, x0:x1] = v[:y1 - y0, :x1 - x0]
        return (x, y, w, h)
    def uv(s, r, u, v): return (r[0] + .5 + np.clip(u, 0, 1) * (r[2] - 1)) / s.W, 1 - (r[1] + .5 + np.clip(v, 0, 1) * (r[3] - 1)) / s.H
# ── 骨頭 ──（圖裡的位置；手臂往前移 AZ，因為圖裡的人把肩膀往後拉）
AZ = 26
BN = ['hips', 'spine', 'chest', 'uchest', 'neck', 'head', 'shL', 'uaL', 'laL', 'haL', 'shhL', 'elL', 'twL', 'shR', 'uaR', 'laR', 'haR', 'shhR', 'elR', 'twR', 'ulL', 'llL', 'ftL', 'toL', 'hhL', 'knL', 'ulR', 'llR', 'ftR', 'toR', 'hhR', 'knR', 'eyL', 'eyR'] + [f + str(i) + s for s in 'LR' for f in ('th', 'in', 'mi', 'ri', 'li') for i in (1, 2, 3)]
if GIRL: BN += ['p1', 'p2', 'p3', 'p4', 'p5']  # 馬尾（遊戲裡自己會甩動）
BI = {n: i for i, n in enumerate(BN)}
PA = dict(hips=None, spine='hips', chest='spine', uchest='chest', neck='uchest', head='neck', eyL='head', eyR='head')
if GIRL: PA.update(p1='head', p2='p1', p3='p2', p4='p3', p5='p4')
for s in 'LR': PA.update({'sh' + s: 'uchest', 'ua' + s: 'sh' + s, 'la' + s: 'ua' + s, 'ha' + s: 'la' + s, 'shh' + s: 'sh' + s, 'el' + s: 'ua' + s, 'tw' + s: 'la' + s, 'ul' + s: 'hips', 'll' + s: 'ul' + s, 'ft' + s: 'll' + s, 'to' + s: 'ft' + s, 'hh' + s: 'hips', 'kn' + s: 'ul' + s}); PA.update({f + str(i) + s: ('ha' + s if i == 1 else f + str(i - 1) + s) for f in ('th', 'in', 'mi', 'ri', 'li') for i in (1, 2, 3)})
JP = dict(hips=(0, 566, -4), spine=(0, 512, -6), chest=(0, 452, -4), uchest=(0, 382, -2), neck=(0, 266, 0), head=(0, 217, 9), shL=(16, 290, -6), uaL=(95, 302, -49 + AZ), laL=(137, 440, -53 + AZ), haL=(173, 574, -30 + AZ), ulL=(45, 578, -4), llL=(68, 800, -8), ftL=(83, 1016, -32), toL=(98, 1064, 30))
JP.update(shhL=JP['uaL'], elL=JP['laL'], twL=JP['laL'], hhL=JP['ulL'], knL=JP['llL'])
for k in list(JP):
    if k.endswith('L') and k != 'L': JP[k[:-1] + 'R'] = (-JP[k][0],) + tuple(JP[k][1:])
if GIRL: JP.update({'p%d' % (i + 1): (0, y - 4.5, z) for i, (y, z) in enumerate(HD.PJ[:5])})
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
GM = [1.]; TN = 1.; ER = 5 if GIRL else 3; DK = [0]  # 少女的外套是象牙白：不要再調亮、黑線多擦掉一點
def tex(im, gl=.18, al=None, em=None, g=1.0): m = np.zeros(im.shape, np.float32); q = cv2.GaussianBlur(gold(im) * g * GM[0], (0, 0), .7); m[..., 0] = q; m[..., 1] = np.maximum(gl, q * .62); m[..., 2] = 0 if em is None else em; return at.add(np.clip(im, 0, 255), al, m)
def nodark(k, m):  # 少女的衣服顏色淺：靠近邊緣的黑線不要（用旁邊的顏色補）
    if not DK[0]: return m
    a = IM[k]; q = (m > .5).astype(np.uint8); nb = 1 - cv2.erode(q, np.ones((29, 29), np.uint8)); return m * (1 - cv2.dilate(((a.max(2) < DK[0]) & (nb > 0) & (q > 0)).astype(np.uint8), np.ones((5, 5), np.uint8)))
class Tube:
    """一圈一圈的衣服：每一列 y 的左右（xl,xr）、前後（zf,zb）照圖量；tx,tz ＝ 每一圈傾斜多少（跟手臂垂直）"""
    def __init__(s, y0, y1, xl, xr, zf, zb, e=2.3, tx=0, tz=0, bump=None, ph=(-np.pi, np.pi), eb=None): s.__dict__.update(y0=y0, y1=y1, xl=xl, xr=xr, zf=zf, zb=zb, e=e, tx=tx, tz=tz, bump=bump, ph=ph, eb=eb or e)
    def at(s, y, p, fx=1., fz=1., grow=0.):
        y = np.asarray(y, float); q = y
        for _ in range(3 if (s.tx or s.tz) else 1):
            a, b, cx, cz = (s.xr(q) - s.xl(q)) / 2, (s.zf(q) - s.zb(q)) / 2, (s.xr(q) + s.xl(q)) / 2, (s.zf(q) + s.zb(q)) / 2; E_ = np.where(np.cos(p) < 0, s.eb, s.e); X = (a * fx + grow) * sp(np.sin(p), 2 / E_); Z = (b * fz + grow) * sp(np.cos(p), 2 / E_); q = y + s.tx * X + s.tz * Z
        if s.bump is not None: n = s.bump(p, y); X = X + n * np.sin(p); Z = Z + n * np.cos(p)
        return np.stack(np.broadcast_arrays(cx + X, q, cz + Z), -1)
    def paint(s, col, tw, th, bnd=(62, 128), ero=3, rm=None, sh=.975, tone=1., wrap=True, y0=None, y1=None, ret=False, gl=.18, post=None, flipS=False, sf=0):
        ya, yb = s.y0 if y0 is None else y0, s.y1 if y1 is None else y1; J, I = np.meshgrid(np.linspace(ya, yb, th), s.ph[0] + (np.arange(tw) + .5) / tw * (s.ph[1] - s.ph[0]), indexing='ij'); Q = s.at(J, I); cx, cz = (s.xr(J) + s.xl(J)) / 2, (s.zf(J) + s.zb(J)) / 2; X = cx + (Q[..., 0] - cx) * sh; Z = cz + (Q[..., 2] - cz) * sh; Y = Q[..., 1]
        ap = np.abs((I + np.pi) % (2 * np.pi) - np.pi) / D; wF = 1 - sm(bnd[0] - 7, bnd[0] + 7, ap); wB = sm(bnd[1] - 7, bnd[1] + 7, ap); wt = dict(F=wF, B=wB, S=np.clip(1 - wF - wB, 0, 1)); C = np.zeros((th, tw, 3), np.float32); WW = np.zeros((th, tw), np.float32)
        for k in 'FSB':
            if k not in col: continue
            px = dict(F=CX['F'] + X, S=CX['S'] - Z, B=CX['B'] - X)[k]; m = cv2.erode((MK[k] * pm(k, col[k]) > .5).astype(np.uint8), np.ones((ero, ero), np.uint8)).astype(np.float32)
            for q in (rm or {}).get(k, []): m = m * (1 - (pm(k, q) > .5))
            m = nodark(k, m).astype(np.float32); v = (look(k, m, px, Y, cv2.INTER_LINEAR) > .6).astype(np.float32); w = (wt[k] + .0015 * dict(F=ap < 98, B=ap > 82, S=ap > 20)[k]) * v; C += np.clip(look(k, IM[k], px, Y), 0, 255) * w[..., None].astype(np.float32); WW += w.astype(np.float32)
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
        m = nodark(k, m).astype(np.float32); w = (W[k] + keep * (W[k] > -1)) * (look(k, m, px, Y, cv2.INTER_LINEAR) > .6); C += np.clip(look(k, IM[k], px, Y), 0, 255) * w[..., None].astype(np.float32); WW += w.astype(np.float32)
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
# ── 身體 ── 老師 12/25 傍晚給的四面圖：短外套（翻領）、背心（兩個尖角）、領巾、金色肩甲、手套、長褲、長靴
mir = lambda P, c: [(2 * c - x, y) for x, y in P]
def flipcopy(k, x0, x1, y0, y1):  # 有皮帶的那一條腿 ➜ 換成另一條腿左右相反（乾淨的布）
    ox, oy = OR[k]; a = IM[k]; m = MK[k]; c = int(round((CX[k] - ox) * 2)); i0, i1, r0, r1 = int((x0 - ox) * 2), int((x1 - ox) * 2), int((y0 - oy) * 2), int((y1 - oy) * 2); j = 2 * c - np.arange(i0, i1); a[r0:r1, i0:i1] = a[r0:r1][:, j]; m[r0:r1, i0:i1] = m[r0:r1][:, j]
flipcopy('F', 431, 540, 600, 836); flipcopy('B', 1462, 1571, 600, 836)
def gpaint(P, N, col, ero=3, dz=0., sharp=2.2, tone=1., wrap=False, rm=None):  # P ＝ 每一個像素在哪裡；N ＝ 朝哪裡 ➜ 從三張圖拿顏色
    n = N / np.maximum(np.linalg.norm(N, axis=-1, keepdims=True), 1e-9); W = dict(F=np.clip(n[..., 2], 0, 1) ** sharp, B=np.clip(-n[..., 2], 0, 1) ** sharp, S=np.clip(n[..., 0], 0, 1) ** sharp); W = {k: v for k, v in W.items() if k in col}; s = sum(W.values()) + 1e-6; W = {k: np.where(v > .02, v / s, -.0014) for k, v in W.items()}
    return paintQ(P[..., 0], P[..., 1], P[..., 2] + dz, {**dict(F=0 * s, S=0 * s, B=0 * s), **W}, col, ero, rm, tone, wrap)
class Patch:
    """一塊曲面 f(u,v) ➜ (X,y,Z)；顏色從圖拿；cen ＝ 裡面的一點（用來判斷哪一面是外面）"""
    def __init__(s, f, tw, th, col, cen, dz=0., gl=.18, ero=3, sharp=2.2, al=None, post=None, tone=1., g=1.0):
        s.f = f; u, v = np.meshgrid((np.arange(tw) + .5) / tw, (np.arange(th) + .5) / th); P = f(u, v); N = np.cross(np.gradient(P, axis=1), np.gradient(P, axis=0)); sg = np.sign((N * (P - np.array(cen, float))).sum(-1)); N = N * (1 if (sg > 0).mean() > .5 else -1); s.fl = (sg > 0).mean() > .5
        C = gpaint(P, N, col, ero, dz, sharp, tone); C = post(C, u, v) if post else C; s.r = tex(C, gl, al=None if al is None else al(P, u, v).astype(np.float32), g=g)
    def mesh(s, nr, nc, wfn, side=1, off=0., us=None, vs=None):
        u, v = np.meshgrid(np.linspace(0, 1, nc) if us is None else us, np.linspace(0, 1, nr) if vs is None else vs); P = s.f(u, v)
        if off: N = np.cross(np.gradient(P, axis=1), np.gradient(P, axis=0)); N /= np.maximum(np.linalg.norm(N, axis=-1, keepdims=True), 1e-9); P = P + N * off * (1 if s.fl else -1)
        U, V = at.uv(s.r, u, v); put(M, P, U, V, wfn(P.reshape(-1, 3)), side, not s.fl); return P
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
bodyW = lambda P: spineW(P, P[:, 1])
# 照圖量的寬度（正面）和厚度（側面）
WX = tab((236, 23), (250, 30), (258, 42), (264, 57), (270, 71), (277, 79), (286, 83), (300, 84.5), (330, 85), (360, 85), (380, 84.5), (400, 82.5), (420, 79), (440, 76.5), (460, 77), (480, 82), (497, 84.5), (520, 84), (560, 86)); ZF = tab((236, 24), (250, 30), (262, 38), (275, 45), (290, 55), (308, 66), (325, 71), (345, 72.5), (400, 72.5), (450, 71.5), (500, 72), (560, 74)); ZB = tab((236, -25), (250, -33), (262, -45), (280, -58), (300, -65), (330, -67), (360, -62), (400, -55), (450, -49), (480, -50), (505, -55), (560, -62))
XI = tab((236, 23), (256, 30), (270, 50), (290, 66), (330, 70), (400, 68), (450, 65), (500, 69), (560, 74))
L_ = [(393, 306), (397.5, 312), (397.5, 440), (394.5, 470), (390.5, 492), (386, 514), (346, 495), (348, 480), (354, 460), (353, 440), (350, 420), (347, 399), (343, 372), (339, 347), (338, 327), (345, 324), (352, 320), (358, 297), (358, 263), (361, 262), (372, 280), (384, 295), (393, 306)]
LX_ = [[(460, 302), (468, 300.5), (512, 317), (508.5, 346), (499.5, 374), (490, 398), (475, 435), (468, 450), (460, 452)], [(460, 308), (467, 305), (475.5, 291), (487.5, 273), (496, 263), (489, 260), (477, 274), (467, 290), (460, 298)]]  # 翻領和領子的金邊另外做：外套這裡用旁邊的布補
DK[0] = 132 if GIRL else 0
coat0 = Tube(252, 522, lambda y: -WX(y), WX, lambda y: ZF(y) + 1, ZB, e=2.12, eb=2.75); coat = coat0
coat0.paint(dict(F=L_ + mir(L_, 429.5), S=[(975, 324), (985, 329), (990, 350), (997, 368), (1001, 390), (1002, 420), (999, 440), (995, 455), (997, 470), (997, 487), (965, 499), (947, 509), (947, 440), (956, 400), (967, 365), (979, 335)], B=[(1512, 263), (1634, 263), (1645, 268), (1643, 298), (1650, 324), (1667, 340), (1663, 365), (1658, 397), (1653, 430), (1650, 455), (1654, 480), (1656, 495), (1620, 507), (1573, 512), (1526, 507), (1490, 495), (1492, 480), (1496, 455), (1493, 430), (1488, 397), (1483, 365), (1479, 340), (1496, 324), (1503, 298), (1501, 268)]), 1000, 560, bnd=(62, 116), gl=.16, ero=ER, tone=TN, rm=dict(F=LX_ + [mir(q, 429.5) for q in LX_]))
HEM = lambda I: np.interp(np.abs(((I + np.pi) % (2 * np.pi)) - np.pi), [0, .56, .95, 1.45, 2.0, 2.6, np.pi], [517, 514.5, 505, 495.5, 499, 509, 512.5])  # 短外套的下緣（照圖）
EDGE = tab((250, 28), (300, 32.2), (440, 32.6), (460, 34.4), (480, 37), (500, 41), (515, 44.5))
def shell():  # 外套前面打開：邊緣有厚度
    n = 48; vs = np.linspace(0, 1, 28); u = np.linspace(0, 1, n + 1); I = np.zeros((28, n + 1)); J = np.zeros((28, n + 1))
    for i, v in enumerate(vs):
        y = 252 + v * 250
        for _ in range(3): po = np.arcsin(np.clip(EDGE(y) / WX(y), 0, .98) ** (coat.e / 2)); y = 252 + v * (HEM(po) - 252)
        I[i] = po + u * (2 * np.pi - 2 * po); J[i] = 252 + v * (HEM(I[i]) - 252)
    lift = 2.2 * (1 - sm(0, .10, u) * sm(0, .10, 1 - u))[None] * sm(262, 300, J); d = np.stack([np.sin(I), 0 * I, np.cos(I)], -1); Q = coat.at(J, I) + d * (1.2 + lift + 1.6 * sm(.86, 1., vs)[:, None])[..., None]; UU = (I + np.pi) / (2 * np.pi)
    for s0, e0, du in ((0, n // 2 + 1, 0), (n // 2, n + 1, 1)): u0, v0 = at.uv(coat0.r, UU[:, s0:e0] - du, (J[:, s0:e0] - 252) / 270); q = Q[:, s0:e0]; put(M, q, u0, v0, spineW(q.reshape(-1, 3), J[:, s0:e0].ravel(), arm=1))
    for c, sg in ((0, 1), (n, -1)):  # 金邊的厚度（往裡面翻）
        o = Q[:, c]; ys = J[:, c]; i = o.copy(); i[:, 2] -= 9; i[:, 0] += sg * 2.0; q = np.stack([o, o * .5 + i * .5 + np.array([-sg * .6, 0, 0]), i], 1); uu, vv = at.uv(coat0.r, np.repeat((((I[:, c] + sg * .03 + np.pi) % (2 * np.pi)) / (2 * np.pi))[:, None], 3, 1), np.repeat(((ys - 252) / 270)[:, None], 3, 1)); put(M, q, uu, vv, spineW(q.reshape(-1, 3), np.repeat(ys, 3), arm=1), flip=sg > 0)
    o = Q[-1]; dn = d[-1]; w = 7.; L = [(-w, .5, 0), (-w * .5, 1.7, .5), (0, 1.4, .92), (1.0, -1.5, 1), (-3, -8, 1)]; q = np.stack([o + dn * g + np.array([0, dy, 0]) for dy, g, _ in L]); uu, vv = at.uv(band, np.abs(((u * 14) % 2) - 1)[None].repeat(5, 0), np.stack([np.full(n + 1, l[2]) for l in L])); put(M, q, uu, vv, spineW(q.reshape(-1, 3), np.tile(J[-1], 5), arm=1)); return Q
SHELL = shell()
surfZ = lambda X, y, T=coat: (T.zf(y) + T.zb(y)) / 2 + (T.zf(y) - T.zb(y)) / 2 * np.maximum(1 - np.minimum(np.abs(X) / T.xr(y), .999) ** T.e, 0) ** (1 / T.e)
def planar(P_, view, box, z, Zf, nr, nc, wfn, lift=None, ero=0, gl=.16, sides=(1,), mirror=False, back=.8, tone=1., em=None):
    """正面圖直接剪一塊下來（有透明的邊），放到 Zf(X,y) 的位置；X ＝ 角色的左邊"""
    x0, x1, y0, y1 = box; w, h = int((x1 - x0) * z), int((y1 - y0) * z); X, Y = np.meshgrid(x0 + (np.arange(w) + .5) / z, y0 + (np.arange(h) + .5) / z); m0 = pm(view, P_); al = look(view, cv2.GaussianBlur(m0, (0, 0), .6), X, Y, cv2.INTER_LINEAR); im = np.clip(look(view, IM[view], X, Y), 0, 255) * tone
    ok = look(view, cv2.erode((m0 > .5).astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32), X, Y, cv2.INTER_LINEAR); im = fillup(im, (ok > .6).astype(np.float32), False); r = tex(im, gl, al=al.astype(np.float32), em=None if em is None else em(im)); J, I = np.meshgrid(np.linspace(y0, y1, nr), np.linspace(x0, x1, nc), indexing='ij'); q0 = I - CX['F'] if view == 'F' else CX['B'] - I; Q = np.stack([q0, J, Zf(q0, J)], -1); u, v = at.uv(r, (I - x0) / (x1 - x0), (J - y0) / (y1 - y0)); al2 = cv2.resize(cv2.dilate(al, np.ones((5, 5), np.uint8)), (nc - 1, nr - 1), interpolation=cv2.INTER_AREA) > .003
    for sd in sides:
        jw_ = wfn(Q.reshape(-1, 3)); put(M, Q, u, v, jw_, sd)
        if back: put(M, Q - np.array([0, 0, back]), u, v, jw_, sd, True)
    return r, al2
# ── 背心：前面一片＋下面一圈（兩個尖角，照圖剪）──
DK[0] = 96 if GIRL else 0; GM[0] = .22 if GIRL else 1.  # 少女的背心是金黃色的布（不是金屬）
vest = Tube(300, 530, lambda y: -XI(y), XI, lambda y: ZF(y) - 1.0, ZB, e=2.15, ph=(-1.15, 1.15)); vest.paint(dict(F=[(399, 346), (460, 346), (460, 440), (463.5, 470), (467.5, 492), (472, 514), (429.5, 530), (387, 514), (391.5, 492), (395.5, 470), (399, 440)]), 420, 460, bnd=(200, 201), ero=2, gl=.22, wrap=False); vest.mesh(M, 18, 16, lambda P, y, p: spineW(P, y), ys=np.linspace(338, 530, 18))
SKH = lambda I: np.interp(np.abs(((I + np.pi) % (2 * np.pi)) - np.pi), [0, .06, .345, 1.22, 1.6, 2.0, 2.905, 3.08, np.pi], [517, 519, 563, 523, 520, 523, 555.5, 529, 527]) if not GIRL else np.interp(np.abs(((I + np.pi) % (2 * np.pi)) - np.pi), [0, .06, .345, 1.22, 1.6, 2.0, 2.6, 2.905, np.pi], [517, 519, 563, 523, 520, 522, 531, 535, 536.5])  # 少女的後面是平滑的弧線
SKX = tab((480, 80), (497, 81.5), (524, 84), (565, 86.5)); SKF = tab((480, 70), (500, 71.5), (524, 74.5), (565, 79)); SKB = tab((480, -50), (505, -56), (530, -61), (560, -66))
def skirt():
    y0 = 484.; f = lambda u, v: (lambda I: (lambda J: (lambda n: np.stack([SKX(J) * sp(np.sin(I), n), J, (SKF(J) + SKB(J)) / 2 + (SKF(J) - SKB(J)) / 2 * sp(np.cos(I), n)], -1))(2 / (2.15 + 1.35 * sm(494, 512, J))))(y0 + v * (SKH(I) - y0)))((u * 2 - 1) * np.pi)
    F = [(346, 500), (385.5, 518.5), (389, 503), (470, 503), (473.5, 518.5), (513, 500), (511, 523), (461, 563), (429.5, 517), (398, 563), (348, 523)]; S_ = [(914, 500), (934, 517), (998, 494), (999, 511), (962, 542), (930, 566), (919, 545), (915, 520)]; B = [(1490, 501), (1526, 513), (1573, 518), (1620, 513), (1656, 501), (1654, 523), (1596, 555), (1573, 528), (1550, 555), (1492, 523)]
    if GIRL: B = [(1490, 501), (1526, 513), (1573, 518), (1620, 513), (1656, 501), (1654, 520.5), (1620, 531.5), (1573, 536.5), (1526, 531.5), (1492, 520.5)]
    p = Patch(f, 1000, 150, dict(F=F, S=S_, B=B), (0, 520, 5), gl=.22, ero=2); us = np.unique(np.concatenate([np.linspace(0, 1, 49), (np.array([-2.905, -.345, -.06, 0, .06, .345, 2.905]) / np.pi + 1) / 2])); P = p.mesh(8, 0, lambda q: mix(len(q), [('spine', 1 - sm(490, 540, q[:, 1])), ('hips', sm(490, 540, q[:, 1]))]), us=us)
    o = P[-1]; i = o * np.array([.96, 1, .96]) + np.array([0, -1.5, 0]); q = np.stack([o, i]); uu, vv = at.uv(band, np.zeros((2, len(us))) + .5, np.zeros((2, len(us))) + .5); put(M, q, uu, vv, mix(q[..., 0].size, [('hips', 1.)]))
skirt(); GM[0] = 1.; DK[0] = 0
# ── 翻領（立體的，比外套高一點）──
LAP = [(462.6, 301.6), (467.4, 298.4), (489, 306.5), (510.4, 315.6), (506.6, 345), (497.4, 373), (488, 397.4), (473.4, 433.4), (466.6, 448.4), (462.3, 446)]
lapZ = lambda X, y: surfZ(X, y) + 1.5 + 3.8 * sm(30, 40, np.abs(X)) * sm(449, 428, y) + 1.6 * sm(318, 300, y)
planar(LAP, 'F', (460, 512, 296, 450), 2.4, lapZ, 18, 9, lambda q: spineW(q, q[:, 1], arm=1), sides=(1, -1), gl=.2)
# ── 手臂 ──
def mirr(C):  # 手臂靠身體的那一面圖上看不到 ➜ 用外面那一面左右相反補
    w = C.shape[1]; I = ((np.arange(w) + .5) / w * 2 - 1) * np.pi; a = (sm(-.45, -.85, I) * sm(-np.pi + .35, -np.pi + .8, I))[None, :, None].astype(np.float32); return C * (1 - a) + C[:, ::-1] * a
ARM = [(84, 270, -22), (96, 296, -24), (105, 330, -24), (111, 385, -25), (117.5, 420, -27), (125.5, 440, -26), (132, 460, -24), (139, 482, -20), (152, 514, -14), (171, 572, -5)]
sl0 = Limb(ARM, tab((0, 27), (30, 27.5), (70, 27), (120, 27.5), (175, 26.5), (205, 26.5), (245, 25), (270, 22), (330, 20)), tab((0, 26), (30, 28), (70, 31), (120, 30.5), (175, 32), (205, 31), (245, 30), (300, 29)), e=2.2)
DK[0] = 150 if GIRL else 0
sl0.paint(dict(F=[(513, 399), (512, 374), (524, 350), (541, 360), (561, 371), (571, 402), (580, 436), (589, 462), (599, 494), (557, 511), (548, 490), (536, 463), (531, 450), (522, 422)], S=[(1003, 372), (1008, 364), (1045, 377), (1058, 372), (1061, 400), (1065, 444), (1058, 475), (1054, 503), (1002, 499), (1000, 467), (1009, 430), (1005, 400)], B=[(1433, 372), (1459, 362), (1477, 350), (1486, 397), (1476, 440), (1468, 460), (1456, 500), (1446, 522), (1404, 498), (1414, 455), (1420, 437), (1428, 402)]), 440, 720, dz=-AZ, gl=.14, bnd=(58, 122), tone=TN, ero=ER, post=mirr)
sl = Limb(ARM, tab((0, 4), (8, 11), (20, 15.5), (36, 19), (58, 22), (80, 24), (100, 25.4), (120, 26), (160, 25), (182, 25.5), (205, 25), (245, 23), (290, 20), (330, 18)), tab((0, 6), (8, 13), (20, 18), (36, 21.5), (58, 24.6), (80, 26.6), (100, 28), (120, 28.5), (160, 28), (182, 29.5), (205, 28.5), (245, 26), (290, 22), (330, 20)), e=2.12, t0=2, t1=312); TE = 180; TWR = sl.L[-1]
def armW(P, t, p):  # 肩 ➜ 上手臂 ➜ 手肘 ➜ 前手臂（一半跟著手腕轉）
    n = len(t); a = sm(4, 34, t); b = sm(26, 78, t); e1 = sm(TE - 34, TE + 2, t); e2 = sm(TE - 2, TE + 34, t); w1 = sm(TE + 60, TWR - 24, t); w2 = sm(TWR - 22, TWR + 8, t); up = 1 - e1; lo = e2
    return mix(n, [('shL', (1 - a) * .7), ('shhL', (1 - a) * .3 + a * (1 - b)), ('uaL', a * b * up), ('elL', a * b * (1 - up) * (1 - lo)), ('laL', a * b * lo * (1 - w1)), ('twL', a * b * lo * w1 * (1 - w2)), ('haL', a * b * lo * w2)])
sl.pr = (0, sl0.y1)
for sd in (1, -1): sl.mesh(M, 36, 24, armW, side=sd, r=sl0.r)
DK[0] = 64 if GIRL else 0
CA = [(148.5, 508, -17), (168.5, 566, -5)]; cu0 = Limb(CA, tab((0, 35), (62, 31)), tab((0, 38), (62, 31.5)), e=2.2, t0=0, t1=62)
cu0.paint(dict(F=[(551, 527), (567, 512), (586, 502.5), (609, 499.5), (613, 520), (621.5, 546), (599, 552), (576, 566), (569, 563), (561, 548)], S=[(994, 508), (1010, 505.5), (1040, 507.5), (1061, 527), (1053, 550), (1044, 571), (1031, 563.5), (991, 553.5), (992, 535)], B=[(1393, 499), (1400, 505), (1420, 519), (1451, 528), (1439, 549), (1430.5, 567), (1411, 566.5), (1396, 559), (1382, 545), (1387, 525)]), 480, 200, dz=-AZ, bnd=(50, 128), sh=.95, gl=.2, ero=3, post=mirr)
cu = Limb(CA, tab((0, 32), (12, 31.5), (62, 28.5)), tab((0, 35), (12, 34), (62, 30)), e=2.15, t0=2, t1=57); cu.pr = cu0.pr; cuW = lambda P, t, p: mix(len(t), [('twL', 1 - .55 * sm(20, 60, t)), ('haL', .55 * sm(20, 60, t))])
shirt = tex(flat((238, 238, 244), 40, 40, 2), .1); inn = tex(flat((56, 62, 104), 40, 40, 3), .1)
def cuff(sd):
    cu.mesh(M, 7, 28, cuW, side=sd, r=cu0.r); ring(cu, 3.4, 5.4, cuW, -.4, n=28, side=sd, r=plain, rep=2, th=1.5)
    J, I = np.meshgrid([0, 1.], np.linspace(-np.pi, np.pi, 25), indexing='ij'); q = np.stack([cu.at(np.full(25, 56.6), I[0]), cu.at(np.full(25, 47.), I[0], .62, .62)]); u, v = at.uv(inn, J, J); put(M, q, u, v, cuW(q.reshape(-1, 3), np.full(50, 55.), 0), sd); q = np.stack([cu.at(np.full(25, 3.), I[0]), cu.at(np.full(25, 9.), I[0], .70, .70)]); u, v = at.uv(inn, J, J); put(M, q, u, v, cuW(q.reshape(-1, 3), np.full(50, 3.), 0), sd, True)
    sh_ = Limb(CA, tab((0, 20), (62, 21), (70, 21.5)), tab((0, 23), (62, 24), (70, 24)), e=2.1, t0=40, t1=65); sh_.pr = (40, 65); sh_.mesh(M, 3, 22, lambda P, t, p: mix(len(t), [('haL', 1.)]), side=sd, r=shirt)
for sd in (1, -1): cuff(sd)
DK[0] = 0
YT = lambda X, w: 261.5 + .385 * (X - 76) + 30 * w * w
def pau(u, v):  # u：前面 ➜ 外側 ➜ 後面；v：上面 ➜ 下緣
    th = (1 - 2 * u) * 90 * D; c, s = np.cos(th), np.sin(th); r = np.interp(v, [0, .2, .4, .52, .64, .76, .88, 1], [0, .36, .67, .81, .905, .955, .98, 1.06]); h = np.interp(v, [0, .4, .52, .64, .76, .88, .96, 1], [0, .0, .07, .25, .50, .76, .93, 1]); X = 76 + 62 * r * np.maximum(c, 0) ** .82; z = r * np.sign(s) * np.abs(s) ** .86; y0 = YT(X, z); yl = 325 + 27 * np.maximum(c, 0) ** .9 + 6 * np.abs(s) ** 6 * 0; return np.stack([X, y0 + h * (yl - y0), -17 + np.where(z > 0, 46, 42) * z], -1)
def pau2(u, v): th = (1 - 2 * u) * 66 * D; c, s = np.cos(th), np.sin(th); r = .94 + .13 * v; X = 76 + 62 * r * np.maximum(c, 0) ** .82; z = r * np.sign(s) * np.abs(s) ** .86; yl = 351 + 23 * np.maximum(np.cos(th * 1.1), 0) ** 1.4; return np.stack([X, 336 + v * (yl - 336), -17 + np.where(z > 0, 43, 40) * z], -1)
gdW = lambda q: (lambda k: mix(len(q), [('shL', (1 - sm(268, 318, q[:, 1])) * .8), ('shhL', .2 + .8 * sm(268, 318, q[:, 1]) * (1 - .55 * k)), ('uaL', .55 * k)]))(sm(318, 372, q[:, 1]))
P1 = dict(F=[(503.5, 264), (507, 262), (521, 271), (549, 281), (554.5, 294), (558, 320), (560, 336), (565, 345), (540, 340), (529, 330), (524, 320), (504.5, 320)], S=[(1018, 262), (1045, 270.5), (1057, 282), (1062.5, 300), (1062.5, 334), (1042, 349.5), (1010, 338.5), (993, 331), (989.5, 320), (988.5, 300), (999.5, 276)], B=[(1498.5, 264), (1500, 270), (1500.5, 299), (1489, 324), (1478, 328.5), (1467, 340), (1440, 345), (1443.5, 333), (1445.5, 310), (1450.5, 292), (1454.5, 282.5), (1480, 272)])
P2 = dict(F=[(542, 347), (564, 353.5), (567, 367), (544, 356)], S=[(1007.5, 354.5), (1042, 358.5), (1062.5, 344), (1062.5, 359), (1045, 371.5), (1011.5, 361)], B=[(1440.5, 353.5), (1463.5, 347), (1461, 356), (1437, 367)])
pa1 = Patch(pau, 460, 330, P1, (100, 330, -17), dz=-AZ, gl=.34, ero=2, sharp=2.6, g=.85); pa2 = Patch(pau2, 340, 100, P2, (100, 350, -17), dz=-AZ, gl=.34, ero=2, sharp=2.6, g=.85)
def rim(f, sd, n=24, w=3.2, v1=1.):  # 肩甲下緣的厚邊
    u = np.linspace(0, 1, n + 1); o = f(u, np.full(n + 1, v1)); a = f(u, np.full(n + 1, v1 - .10)); up = a - o; up /= np.linalg.norm(up, axis=1, keepdims=True); c = np.array([88, 0, -17.]); out = (o - c) * np.array([1, 0, 1]); out /= np.linalg.norm(out, axis=1, keepdims=True); q = np.stack([o + up * w - out * .2, o + up * w * .9 + out * 1.3, o + out * 1.4, o - up * .8, o - out * 3 + up * .5]); uu, vv = at.uv(plain, np.repeat(np.abs(((u * 6) % 2) - 1)[None], 5, 0), np.repeat(np.linspace(0, 1, 5)[:, None], n + 1, 1)); put(M, q, uu, vv, gdW(q.reshape(-1, 3)), sd)
def gearpic(view, cx, cy, r, n=120):  # 圖裡的齒輪剪下來（一齒一齒）
    g = np.linspace(-1, 1, n) * r; X, Y = np.meshgrid(cx + g, cy + g); im = np.clip(look(view, IM[view], X, Y), 0, 255); rr = np.hypot(X - cx, Y - cy) / r; go = (gold(im) > .35).astype(np.uint8); al = np.maximum(cv2.GaussianBlur(cv2.dilate(go, np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), .8), sm(.74, .70, rr)) * sm(1.0, .97, rr); q = np.zeros((n, n, 3), np.float32); q[..., 0] = np.clip(gold(im) * .9, 0, 1); q[..., 1] = np.maximum(.3, .7 * q[..., 0]); return at.add(im, al.astype(np.float32), q)
def gdisc(c, n_, r, rect, jw, sd, up=(0, -1, 0), depth=3.4, teeth=8, flipu=False):  # 有厚度的齒輪：前面一片圖＋旁邊一圈金色
    n_ = np.array(n_, float); n_ /= np.linalg.norm(n_); u = np.cross(n_, up); u /= np.linalg.norm(u); v = np.cross(u, n_); c = np.array(c, float); q = np.array([[c + u * x * r + v * y * r + n_ * depth for x in (-1, 0, 1)] for y in (1, 0, -1)]); sx = -1 if flipu else 1; U, V = at.uv(rect, np.array([[.5 + sx * x * .5 for x in (-1, 0, 1)]] * 3), np.array([[0.] * 3, [.5] * 3, [1.] * 3])); put(M, q, U, V, mix(9, jw), sd); a = np.arange(33) / 32 * 2 * np.pi; L = np.stack([c + (u[None] * np.cos(a)[:, None] + v[None] * np.sin(a)[:, None]) * r * .74 + n_ * h for h in (depth * .96, -1)]); U, V = at.uv(plain, np.zeros((2, 33)) + .5, np.array([[.8] * 33, [.1] * 33])); put(M, L, U, V, mix(66, jw), sd)
gF, gB = gearpic('F', 513, 309.6, 17.5), gearpic('B', 1488.2, 309.2, 17.5)
for sd in (1, -1):
    pa2.mesh(6, 21, gdW, sd); rim(pau2, sd, 20, 3.); pa1.mesh(17, 27, gdW, sd); rim(pau, sd)
    q = [('shL', .8), ('shhL', .2)]; gdisc((83.5, 309.6, 33.5), (.40, -.05, .92), 17.5, gF, q, sd); gdisc((84.8, 309.2, -57.5), (.06, -.05, -1), 17.5, gB, q, sd)
# ── 領子（立起來、往外翻）──
CAa = np.array([[0, 262, -52], [32, 262, -45], [53, 266, -14], [54, 283, 0], [36.5, 304.5, 0]], float); CAa[3, 2] = surfZ(54., 283.) + 1.; CAa[4, 2] = surfZ(36.5, 304.5) + 3.4; CAb = np.array([[0, 213.4, -60], [30, 215.4, -54], [52.5, 223, -34], [67, 233, -8], [78.6, 246, 26]], float)
def colf(sgn):  # u：後面中間 ➜ 前面的尖角；v：下 ➜ 上
    def f(u, v):
        q = u * 4; g = lambda T: np.stack([np.interp(q, range(5), cv2.GaussianBlur(T[:, k:k + 1], (1, 0), sigmaX=.1, sigmaY=.35, borderType=cv2.BORDER_REPLICATE)[:, 0] if False else T[:, k]) for k in range(3)], -1); a, b = g(CAa), g(CAb); P = a * (1 - v[..., None]) + b * v[..., None]; r = np.hypot(P[..., 0], P[..., 2] + 5); k = np.sin(v * np.pi) * -3.2 + sgn * 1.4; P[..., 0] += P[..., 0] / np.maximum(r, 1) * k; P[..., 2] += (P[..., 2] + 5) / np.maximum(r, 1) * k; return P
    return f
cow = lambda q: mix(len(q), [('uchest', 1 - .35 * sm(262, 225, q[:, 1])), ('neck', .35 * sm(262, 225, q[:, 1]))])
cP = dict(F=[(467, 301), (486, 278.5), (506, 246.5), (483, 224), (463.5, 215), (463.5, 238), (463.5, 300)], S=[(1004, 224.5), (1041, 217), (1039.5, 240), (1036, 256), (1000, 262), (975, 284), (957, 299), (964, 283), (980, 251)], B=[(1498, 246), (1524, 227.5), (1550, 218), (1573, 215), (1596, 218), (1622, 227.5), (1648, 246), (1634, 260), (1600, 262), (1573, 262), (1546, 262), (1512, 260)])
def cin(C, u, v):  # 裡面看不到的地方（後面）：深藍色，靠近上緣一條金邊
    base = np.array([46, 52, 92], np.float32) * (1.05 - .25 * v[..., None]); a = sm(.47, .35, u)[..., None]; g_ = (sm(.90, .915, v) * (1 - sm(.985, .995, v) * .6))[..., None]; b = base * (1 - g_) + np.array([196, 158, 104], np.float32) * g_; return C * (1 - a) + b * a
def cot(C, u, v): g_ = (sm(.905, .92, v) * a_)[..., None] if (a_ := sm(.55, .75, u)).any() else 0; return C
cou = None
if 1:  # 領子裡面 ＝ 老師正面圖那一片花紋（攤開貼上去）；少女的外面象牙白，被長頭髮蓋住的地方用旁邊的藍色補
    q_ = cv2.dilate((pm('F', [(467, 200), (485, 200), (484.4, 229), (482.6, 239), (477.6, 247.4), (470, 254), (458, 260.6), (461, 250), (465, 240), (467.6, 228)]) > .5).astype(np.uint8), np.ones((3, 3), np.uint8)); mF_ = pm('F', [(453, 230), (463, 262), (463.8, 305), (467, 303), (472, 292), (478, 281), (485.4, 270), (494.6, 260), (507.6, 247), (495, 236.6), (484, 228.6), (468, 221), (457, 221)]); mF_ = (mF_ > .5) & (q_ < 1); FL_ = IM['F'].copy()
    if GIRL: FL_[q_ > 0] = (58, 98, 138)
    mF_ = (pm('F', [(453, 230), (463, 262), (463.8, 305), (467, 303), (472, 292), (478, 281), (485.4, 270), (494.6, 260), (507.6, 247), (495, 236.6), (484, 228.6), (468, 221), (457, 221)]) > .5); FL_ = fillup(FL_, mF_.astype(np.float32), False)
    crv = lambda P_: (lambda t: np.stack([np.interp(t, np.linspace(0, 1, len(P_)), np.array(P_, float)[:, i]) for i in (0, 1)], -1)); E1, E2, E3, E0 = crv([(465.4, 303), (470.4, 292), (476.8, 280.5), (484.2, 269.6), (493.4, 259.4), (506.4, 247)]), crv([(467, 222.4), (476, 226), (484.5, 230), (495.4, 237.8), (506.4, 247)]), crv([(456, 234), (458.4, 230), (462, 226), (467, 222.4)]), crv([(456, 234), (463.6, 262), (465.4, 303)])
    def cin(C, u, v):
        s_ = np.clip((u - .46) / .54, 0, 1); S_, V_ = s_[..., None], v[..., None]; P_ = (1 - S_) * E3(v) + S_ * E1(v) + (1 - V_) * E0(s_) + V_ * E2(s_) - ((1 - S_) * (1 - V_) * E0(0.) + S_ * (1 - V_) * E0(1.) + (1 - S_) * V_ * E2(0.) + S_ * V_ * E2(1.)); c = np.clip(look('F', FL_, P_[..., 0], P_[..., 1]), 0, 255); b = np.array([38, 58, 98] if GIRL else [50, 56, 98], np.float32) * (1.04 - .2 * v[..., None]); g_ = (sm(.88, .90, v) * (1 - sm(.985, .995, v) * .5))[..., None]; b = b * (1 - g_) + np.array([214, 164, 96], np.float32) * g_; a = sm(.52, .44, u)[..., None]; return c * (1 - a) + b * a
    if GIRL:
      def cou(C, u, v): c = np.array([226, 214, 200], np.float32) * (1.02 - .13 * sm(.25, .95, v) + .05 * np.sin(u * 9 + v * 2.4) * (1 - v))[..., None]; ln = np.exp(-((v - .12 - .10 * u) / .012) ** 2)[..., None] * .5; return c * (1 - ln) + np.array([128, 98, 88], np.float32) * ln
co_o = Patch(colf(1), 420, 190, {k: cP[k] for k in 'SB'}, (0, 245, -5), gl=.2, ero=2, sharp=1.6, post=cou); co_i = Patch(colf(-1), 420, 190, dict(F=cP['F']), (0, 245, -5), gl=.2, ero=2, sharp=.2, post=cin)
for sd in (1, -1):
    Po = co_o.mesh(8, 18, cow, sd); u, v = np.meshgrid(np.linspace(0, 1, 18), np.linspace(0, 1, 8)); Pi = colf(-1)(u, v); U, V = at.uv(co_i.r, u, v); put(M, Pi, U, V, cow(Pi.reshape(-1, 3)), sd, co_o.fl)
    for a, b, fl in ((Po[-1], Pi[-1], 0), (Po[:, -1], Pi[:, -1], 1)):  # 上緣和前緣的金邊（有厚度）
        q = np.stack([a, (a + b) / 2 + np.array([0, -1.2, 0]) * (1 - fl), b]); n_ = len(a); U, V = at.uv(plain, np.repeat(np.abs(((np.linspace(0, 5, n_)) % 2) - 1)[None], 3, 0), np.repeat(np.array([[.2], [.9], [.4]]), n_, 1)); put(M, q, U, V, cow(q.reshape(-1, 3)), sd, bool(fl) ^ (not co_o.fl))
# 金邊畫在貼圖上（領子上緣一條寬的金色）
def edgegold(r, vv0=.885, uu0=.955):
    x, y, w, h = r; u, v = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); e = np.maximum(sm(vv0 - .012, vv0 + .012, v), sm(uu0 - .006, uu0 + .006, u)); ln = np.clip(np.maximum(sm(vv0 - .045, vv0 - .025, v), sm(uu0 - .022, uu0 - .012, u)) - e, 0, 1); L = np.clip(.60 + .22 * np.sin(v * 46) + .12 * np.sin(u * 9), 0, 1); g_ = ramp(L, GOLD); q = e[..., None]; at.c[y:y + h, x:x + w] = at.c[y:y + h, x:x + w] * (1 - ln[..., None] * .75) * (1 - q) + g_ * q; at.m[y:y + h, x:x + w, 0] = np.maximum(at.m[y:y + h, x:x + w, 0] * (1 - e), e); at.m[y:y + h, x:x + w, 1] = np.maximum(at.m[y:y + h, x:x + w, 1], .7 * e)
edgegold(co_o.r)
# ── 白襯衫、領巾、藍寶石 ──
neckZ = lambda y: np.interp(y, [228, 240, 256, 270, 284, 300, 320, 340, 360, 380], [31, 33, 37, 43, 50, 58, 67, 71, 72.5, 72.5])
SHT = [(394.0, 260), (398.5, 251), (400.6, 240), (404.4, 236), (405.4, 242), (412, 245.4), (420, 249), (426, 251.6), (428.4, 256), (429.5, 262), (430.6, 256), (433, 251.6), (439, 249.4), (447, 246), (453.8, 242), (454.4, 236), (458.6, 239), (461.4, 251), (465.2, 260), (464.6, 300), (463.2, 312), (463.2, 344), (452, 352), (429.5, 378), (407, 352), (395.6, 344), (395.8, 312), (394.4, 300)]
if GIRL: SHT = [(396, 300), (396, 268), (396.8, 264.6), (399, 261), (401.4, 257.6), (400.8, 250), (401.8, 243.8), (404, 242), (406.4, 243.6), (408, 246), (414, 249.4), (420, 252), (426, 254.6), (428.4, 257), (429.6, 260), (430.8, 257), (433.4, 254.8), (440, 252), (447, 249), (452, 246), (454, 243.6), (456, 242), (457.6, 244), (459, 250), (459.4, 257.4), (461.4, 260.6), (462.6, 265), (462, 270), (462.6, 300), (463, 312), (463.2, 344), (452, 352), (429.5, 378), (407, 352), (395.6, 344), (395.8, 312)]
planar(SHT, 'F', (396, 463, 236, 380), 2.4, lambda X, y: neckZ(y) - (np.abs(X) / 46) ** 2 * 17 + .6, 17, 9, lambda q: mix(len(q), [('uchest', 1 - .5 * sm(262, 238, q[:, 1])), ('neck', .5 * sm(262, 238, q[:, 1]))]), gl=.12)
J, I = np.meshgrid(np.linspace(0, 1, 4), np.linspace(-np.pi, np.pi, 29), indexing='ij'); q = np.stack([(30 + 5 * J) * np.sin(I), 236 + J * 24 + 5 * np.cos(I) * (1 - J), (30 + 5 * J) * np.cos(I) - 5 + 6 * J * np.cos(I)], -1); uu, vv = at.uv(shirt, J, J); put(M, q, uu, vv, cow(q.reshape(-1, 3)))
JAB = [(417, 284), (442, 284), (452, 297.4), (460.4, 310), (466, 318.4), (471.4, 327.4), (469, 330.8), (464, 333.6), (461.8, 334.2), (465.6, 340.4), (463.6, 343.8), (458, 346.4), (453, 346.2), (449.4, 344), (446, 349.2), (438, 353.4), (430, 354.6), (420, 353), (413, 349.2), (409.4, 344.2), (407, 345.2), (403.4, 346.2), (396.4, 344.2), (393.4, 340.6), (396.6, 334.8), (404, 334.2), (397, 331.7), (390, 329.7), (388.4, 327), (393, 318.8), (398.4, 309.8), (406.4, 297.2)]
jabZ = lambda X, y: np.interp(y, [286, 296, 308, 322, 334, 346, 356], [47, 57, 67, 78, 81, 78, 75]) - (np.abs(X) / 44) ** 2 * 13 + 2.6 * np.cos(X * .40) * sm(292, 326, y)
planar(JAB, 'F', (387, 472, 287, 356), 2.6, jabZ, 13, 21, lambda q: mix(len(q), [('uchest', 1.)]), gl=.12, back=.7)
BRO = [(429, 257.6), (433, 259.6), (438.6, 258.8), (443.2, 261.6), (441.6, 266), (441.8, 271), (446.2, 273), (446.4, 277), (443.6, 280.4), (443.8, 285.4), (440.4, 288), (440.6, 292.6), (436, 289.6), (433.4, 295), (430, 299.4), (426.6, 294.6), (424, 290.6), (419.2, 293), (419.4, 288.2), (415.2, 285), (415, 280.8), (412.4, 277), (412.6, 273), (417, 271), (419.8, 266.4), (418, 262), (419, 259.6), (424.4, 259)]
broZ = lambda X, y: np.interp(y, [255, 298], [39.5, 58.5]) + 1.2 + 8 * np.clip(1 - (X / 18) ** 2 - ((y - 278) / 23.) ** 2, 0, 1) ** .8
def gemmask(im): return .62 * sm(.10, .34, (im[..., 2] - im[..., 0]) / 255.)
planar(BRO, 'F', (411.5, 447.5, 255, 299), 3.2, broZ, 13, 11, lambda q: mix(len(q), [('uchest', 1.)]), gl=.4, back=2.5, em=gemmask)
# ── 長褲 ──（兩條；大腿根往中間靠在一起）
LX = tab((480, 72), (504, 78), (530, 81), (560, 86), (580, 89.5), (600, 92.5), (620, 94), (650, 96), (700, 96), (760, 96.5), (800, 98.5), (820, 103), (842, 104)); LI = tab((480, -5), (600, -3), (612, 1), (620, 3.5), (650, 10), (680, 16), (710, 21), (740, 28), (770, 33), (800, 38), (830, 39), (842, 38.5)); LF = tab((478, 58), (504, 65), (530, 70), (560, 71), (600, 67), (640, 57), (690, 43), (740, 30), (780, 22), (800, 18), (830, 9), (844, 5)); LB = tab((480, -50), (530, -58), (565, -61), (598, -56), (640, -45), (700, -41), (760, -41), (800, -46), (830, -55), (844, -56))
class Leg(Tube):
    def at(s, y, p, fx=1., fz=1., grow=0.):
        y = np.asarray(y, float); a, b, cx, cz = (s.xr(y) - s.xl(y)) / 2, (s.zf(y) - s.zb(y)) / 2, (s.xr(y) + s.xl(y)) / 2, (s.zf(y) + s.zb(y)) / 2; sq = 1 - sm(596, 650, y); ei = 2 / (s.e + 9 * sq); q = np.sin(p); X = np.where(q < 0, -np.abs(q) ** ei, np.abs(q) ** (2 / s.e)); Z = sp(np.cos(p), 2 / (s.e + 1.2 * sq * (q < 0)))
        return np.stack(np.broadcast_arrays(cx + X * (a * fx + grow * (1 - sq * (q < 0))), y, cz + Z * (b * fz + grow)), -1)
lg0 = Leg(520, 846, LI, LX, LF, LB, e=2.25)
lg0.paint(dict(F=[(431, 531), (461, 569), (511, 529), (513, 575), (518, 610), (521.5, 650), (522.5, 700), (523, 760), (524.5, 790), (529, 826), (469, 828), (469, 805), (466, 790), (461.5, 760), (456.5, 730), (450.5, 700), (444, 670), (438.5, 640), (432, 612)], S=[(918, 575), (930, 572), (965, 548), (983, 536), (982, 588), (974, 632), (984, 641), (1024, 702), (1024, 760), (1025, 785), (1034, 825), (978, 829), (968, 800), (960, 760), (952, 720), (943, 700), (936, 640), (924, 600)], B=[(1571, 532), (1551, 558), (1492, 528), (1489, 575), (1484, 610), (1481, 650), (1480, 700), (1479, 760), (1478, 790), (1475, 827), (1534, 827), (1534, 800), (1539, 770), (1545, 730), (1552, 700), (1558, 660), (1566, 625), (1570, 612)]), 440, 760, rm=dict(S=[[(920, 638), (1034, 636), (1034, 704), (928, 706)]]), bnd=(60, 124), gl=.16, tone=1.0, sf=9)
def tint(r, k, o=0.): x, y, w, h = r; at.c[y:y + h, x:x + w] = np.clip(at.c[y:y + h, x:x + w] * np.array(k, np.float32) + np.array(o, np.float32), 0, 255)
tint(lg0.r, (1.10, 1.12, 1.26), (4, 5, 10))
KL = tab((480, .94), (560, .90), (600, .90), (650, .92), (700, .90), (800, .88), (846, .86)); lx = lambda y: (LX(y) + LI(y)) / 2 + (LX(y) - LI(y)) / 2 * KL(y) - 3 * (1 - sm(600, 700, y)); li = lambda y: (LX(y) + LI(y)) / 2 - (LX(y) - LI(y)) / 2 * np.where(y < 612, 1, KL(y)); KZ = tab((480, .97), (600, .96), (700, .93), (800, .90), (846, .86)); lf = lambda y: (LF(y) + LB(y)) / 2 + (LF(y) - LB(y)) / 2 * KZ(y); lb = lambda y: (LF(y) + LB(y)) / 2 - (LF(y) - LB(y)) / 2 * KZ(y)
lg = Leg(478, 846, li, lx, lf, lb, e=2.2); lg.pr = lg0.pr; KN = 802
def legW(P, y, p):
    n = len(y); q = np.sin(p); a = sm(520, 600, y + 14 * q); b = sm(575, 665, y); e1 = sm(KN - 46, KN + 2, y); e2 = sm(KN - 2, KN + 46, y); up = 1 - e1; w1 = sm(960, 1000, y); w2 = sm(996, 1026, y)
    return mix(n, [('hips', (1 - a)), ('hhL', a * (1 - b)), ('ulL', a * b * up), ('knL', a * b * (1 - up) * (1 - e2)), ('llL', a * b * e2 * (1 - w2)), ('ftL', a * b * e2 * w2)])
for sd in (1, -1): lg.mesh(M, 30, 24, legW, side=sd, r=lg0.r, ys=np.r_[np.linspace(507, 590, 7), np.linspace(605, 740, 9), np.linspace(752, 846, 13)])
leather = tex(np.clip(flat((74, 50, 42), 200, 36, 4) * (1 - .35 * np.abs(np.linspace(-1, 1, 36))[:, None, None] ** 6), 0, 255).astype(np.float32), .42)
def buckle(T, t, p, W, w=9., h=11.):  # 皮帶扣：方框
    c = T.at(t, p, grow=3.4); e = 1e-2; u = T.at(t, p + e) - T.at(t, p - e); u /= np.linalg.norm(u); v = np.array([0, 1., 0]); n = np.cross(v, u); n *= np.sign(n @ (c - T.at(t, p, grow=-5))); fr = [(-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1)]; o = np.array([c + u * x * w + v * y * h for x, y in fr]); i = np.array([c + u * x * (w - 3.2) + v * y * (h - 3.2) for x, y in fr]); q = np.stack([o - n * 2, o + n * 1.6, i + n * 1.6, i - n * 2]); uu, vv = at.uv(plain, np.zeros((4, 5)) + .5, np.array([[0.] * 5, [.3] * 5, [.8] * 5, [1.] * 5])); return q, uu, vv, W(q.reshape(-1, 3), np.full(20, float(t)), np.full(20, float(p)))
for t in (654, 686):  # 左大腿的兩條皮帶
    ring(lg, lambda I, t=t: t + 3 * np.sin(I), 15, legW, .8, r=leather, rep=1, n=30, th=2.4); q, u, v, w_ = buckle(lg, t + 2, .80, legW, 8.5, 10.5); put(M, q, u, v, w_)
# ── 靴子 ──
BX = tab((820, 108), (836, 110), (862, 112), (890, 109), (912, 107), (950, 104), (980, 105), (1000, 108), (1020, 109)); BI_ = tab((820, 37), (836, 37.5), (862, 38), (890, 46), (920, 52), (950, 58), (985, 63), (1000, 63), (1020, 63)); BF = tab((820, 14), (838, 12), (862, 8), (890, 3), (915, 0), (950, -6), (985, -10), (1010, -6), (1020, -2)); BB = tab((820, -54), (836, -58), (862, -66), (890, -62), (912, -60), (950, -56), (985, -54), (1005, -57), (1020, -60))
bt0 = Tube(840, 1016, BI_, BX, BF, BB, e=2.2); bt0.paint(dict(F=[(482, 888), (530, 886), (532, 912), (530.5, 950), (530.5, 980), (535, 996), (536, 1003), (520, 1006), (506, 1010), (495, 1012), (494, 990), (491, 965), (486, 925)], S=[(985, 888), (1043, 884), (1045, 900), (1041, 930), (1039, 960), (1038, 985), (1039, 1000), (1038, 1010), (1005, 1016), (994, 1006), (994, 995), (995, 975), (991, 940), (987, 910)], B=[(1465, 888), (1524, 886), (1523, 905), (1517, 940), (1510, 975), (1506, 1000), (1506, 1008), (1472, 1008), (1469, 985), (1469, 940), (1467, 910)]), 440, 440, bnd=(54, 126), gl=.36, tone=1., ero=2)
fc = lambda f, g, k: (lambda y: (f(y) + g(y)) / 2 + (f(y) - g(y)) / 2 * k(y)); kb = tab((820, .82), (870, .84), (912, .88), (960, .90), (1020, .96)); bt = Tube(840, 1016, fc(BI_, BX, kb), fc(BX, BI_, kb), fc(BF, BB, kb), fc(BB, BF, kb), e=2.2); bt.pr = bt0.pr
CF0 = Tube(826, 886, lambda y: BI_(y) - 1, lambda y: BX(y) + 1, lambda y: BF(y) + 5, lambda y: BB(y) - 3, e=2.2); CF0.paint(dict(F=[(468.5, 834), (531, 831), (540, 868), (535, 879), (518, 876), (505, 880), (497, 883), (467.5, 875.5)], S=[(981, 845), (990, 848), (1038, 830.5), (1044, 848), (1050, 867), (1045, 874), (1000, 884), (991, 881), (982, 876)], B=[(1467, 832), (1530, 836), (1532, 852), (1531, 878), (1500, 882), (1463, 871.5), (1465, 850)]), 560, 180, bnd=(62, 126), ero=2, gl=.36, tone=1.)
CF = Tube(826, 886, lambda y: bt.xl(840) - 1.5 - (y - 826) * .02, lambda y: bt.xr(840) + 1.5 + (y - 826) * .08, lambda y: bt.zf(840) + 2 + (y - 826) * .03, lambda y: bt.zb(840) - 1.5 - (y - 826) * .10, e=2.15); CF.pr = CF0.pr
gBt = gearpic('F', 513.2, 868.4, 14.)
for sd in (1, -1):
    bt.mesh(M, 18, 22, legW, side=sd, r=bt0.r, ys=np.r_[np.linspace(842, 960, 9), np.linspace(972, 1016, 6)]); CF.mesh(M, 6, 30, legW, side=sd, r=CF0.r, ys=np.linspace(827, 885, 6)); ring(CF, 828.6, 4, legW, -1., n=28, side=sd, rep=1, r=leather, th=1.4)
    J, I = np.meshgrid([0, 1.], np.linspace(-np.pi, np.pi, 25), indexing='ij'); q = np.stack([CF.at(np.full(25, 827.), I[0]), CF.at(np.full(25, 831.), I[0], .84, .84)]); u, v = at.uv(leather, J * 0 + .5, J * 0 + .5); put(M, q, u, v, legW(None, np.full(50, 827.), np.zeros(50)), sd, True); q = np.stack([CF.at(np.full(25, 885.4), I[0]), CF.at(np.full(25, 880.), I[0], .86, .86)]); put(M, q, u, v, legW(None, np.full(50, 886.), np.zeros(50)), sd)
    gp = CF.at(866., .16, grow=1.0); gdisc(gp, (.20, -.05, 1), 13.5, gBt, [('llL', 1.)], sd, depth=2.4)
    q, u, v, w_ = buckle(bt, 900, 1.30, legW, 8, 9.5); put(M, q, u, v, w_, sd)
def foot():  # 鞋子：從腳跟到腳尖一圈一圈（顏色從側面圖）
    X = np.array([1048.5, 1047, 1044, 1034, 1020, 1004, 990, 976, 960, 944, 930, 922, 917, 914.5]); top = np.array([1052, 1040, 1022, 1004, 998, 1002, 1013, 1026, 1038, 1045, 1052, 1058, 1065, 1071.]); b_ = np.array([1056, 1066, 1075, 1076, 1075, 1070, 1071, 1077, 1080, 1081, 1081, 1080, 1078, 1074.]); hw = np.array([.5, 9, 16, 19.5, 21, 21, 21, 22, 24, 25, 24.5, 20.5, 13.5, 3.]); tw, th = 420, 260; ii = np.linspace(0, 13, 28); f = lambda a: np.interp(ii, range(14), a); X, top, b_, hw = map(f, (X, top, b_, hw)); gx, gy = np.meshgrid(np.linspace(908, 1052, tw), np.linspace(994, 1084, th)); im = np.clip(look('S', IM['S'], gx, gy), 0, 255); mk = look('S', cv2.erode((MK['S'] * pm('S', [(920, 1077), (918, 1069), (923, 1060), (936, 1051), (956, 1043), (971, 1032), (984, 1018), (1000, 1022), (1020, 1018), (1039, 1013), (1043, 1024), (1044, 1046), (1044, 1070), (1016, 1070), (1008, 1061), (985, 1070), (965, 1078), (935, 1079)]) > .5).astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32), gx, gy, cv2.INTER_LINEAR); r = tex(fillup(im, mk, False), .4); ph = np.linspace(-np.pi, np.pi, 21); PH, Q = np.meshgrid(ph, np.arange(28), indexing='ij'); yc, hy = (top + b_) / 2, (b_ - top) / 2; x = hw[Q] * sp(np.sin(PH), .8) * (1 + .06 * sm(.2, -.8, np.cos(PH))); y = yc[Q] - hy[Q] * sp(np.cos(PH), .72); z = CX['S'] - X[Q]
    c, s_ = np.cos(14 * D), np.sin(14 * D); z0 = z + 34; P = np.stack([84.5 + x * c + z0 * s_, y, -34 + z0 * c - x * s_], -1); u, v = at.uv(r, (np.clip(X[Q], 921, 1040) - 908) / 144, (np.clip(y, 1012, 1074) - 994) / 90); ft = lambda q, zz, yy: mix(q, [('llL', 1 - sm(998, 1024, yy)), ('ftL', sm(998, 1024, yy) * (1 - sm(12, 34, zz))), ('toL', sm(998, 1024, yy) * sm(12, 34, zz))])
    for sd in (1, -1): put(M, P, u, v, ft(P[..., 0].size, z.ravel(), y.ravel()), sd, True)
foot(); gFt = gearpic('S', 1006.8, 1034., 15.5)
for sd in (1, -1): gdisc((107.5, 1034, -26), (1, -.08, .12), 15.5, gFt, [('ftL', 1.)], sd, depth=3.0)
if GIRL:  # 馬尾根部：兩邊各一個齒輪、深藍條紋緞帶
    HS_ = np.asarray(Image.open(os.path.join(HF, 'hS.png')).convert('RGB')).astype(np.float32); h8 = lambda X, Y: np.clip(cv2.remap(HS_, ((X - 885.) * 8 - .5).astype(np.float32), ((Y - 75.) * 8 - .5).astype(np.float32), cv2.INTER_AREA if False else cv2.INTER_LINEAR), 0, 255); HS_ = cv2.GaussianBlur(HS_, (0, 0), 1.0); hw_ = lambda n: mix(n, [('head', 1.)])
    g = np.linspace(-1, 1, 200) * 17.2; X, Y = np.meshgrid(1041.2 + g, 115.4 + g); im = h8(X, Y); rr = np.hypot(X - 1041.2, Y - 115.4); mx_ = im.max(2); go = ((im[..., 0] - im[..., 2] > 46) & (mx_ > 96)).astype(np.uint8); hair_ = (im[..., 0] > 196) & (rr > 13.6); al = np.maximum(cv2.GaussianBlur(cv2.dilate(go * (~hair_), np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), .8) * (rr < 17) * 1., sm(14.2, 13.6, rr)); th_ = np.arctan2(Y - 115.4, X - 1041.2); al = np.maximum(sm(14.4, 13.8, rr), sm(17.0, 16.4, rr) * sm(.10, .28, np.cos(th_ * 12 + .4))); im = np.where((rr > 13.2)[..., None], np.array([188, 142, 82.]) * (1.0 - .25 * sm(15.6, 17, rr))[..., None], im); q = np.zeros(im.shape, np.float32); q[..., 0] = np.clip(np.maximum(gold(im), (rr > 13.2) * .95) * .95, 0, 1); q[..., 1] = np.maximum(.3, .75 * q[..., 0]); gH = at.add(im.astype(np.float32), al.astype(np.float32), q)
    for sd in (1, -1): gdisc((34.5, 111, -56), (1, -.10, .12), 17.0, gH, [('head', 1.)], sd, depth=3.6)
    def strip(P_, box, z, fx, wfn, nr, nc):  # 緞帶：側面圖剪下來，放在頭的兩邊（往外彎一點）
        x0, x1, y0, y1 = box; w, h = int((x1 - x0) * z), int((y1 - y0) * z); X, Y = np.meshgrid(x0 + (np.arange(w) + .5) / z, y0 + (np.arange(h) + .5) / z); im = h8(X, Y); m = Image.new('L', (w * 3, h * 3), 0); ImageDraw.Draw(m).polygon([((a - x0) * z * 3, (b - y0) * z * 3) for a, b in P_], fill=255); al = cv2.resize(np.asarray(m).astype(np.float32) / 255, (w, h), interpolation=cv2.INTER_AREA); ok = cv2.erode((al > .6).astype(np.uint8), np.ones((3, 3), np.uint8)) * (1 - ((im[..., 0] - im[..., 2] > 70) & (im[..., 0] > 150))); im = fillup(im, ok.astype(np.float32), False); r = tex(im.astype(np.float32), .30, al=al.astype(np.float32), g=0.)
        J, I = np.meshgrid(np.linspace(y0, y1, nr), np.linspace(x0, x1, nc), indexing='ij'); Q = np.stack([fx(I, J), J - 4.5, CX['S'] - I], -1); u, v = at.uv(r, (I - x0) / (x1 - x0), (J - y0) / (y1 - y0))
        for sd in (1, -1): put(M, Q, u, v, wfn(J.ravel()), sd)
    tw_ = lambda y: mix(len(y), [('head', 1 - sm(126, 150, y)), ('p1', sm(126, 150, y) * (1 - .6 * sm(150, 176, y))), ('p2', .6 * sm(150, 176, y))])
    strip([(1041.2, 129), (1050, 122), (1067.6, 133.4), (1057.4, 145.6), (1069.2, 160), (1049.2, 169.6), (1043.2, 175.4)], (1040, 1070, 121, 176), 6., lambda x, y: 33.5 + 11 * sm(1042, 1070, x) + 5 * sm(128, 176, y), tw_, 9, 6)
    bnd_ = np.zeros((40, 256, 3), np.float32) + np.array([62, 68, 104], np.float32); v_ = (np.arange(40) + .5) / 40; bnd_ *= (1.12 - .5 * (v_[:, None, None] - .5) ** 2 * 4 * .5); bnd_[(np.abs(v_ - .30) < .06) | (np.abs(v_ - .70) < .06)] = (196, 178, 168); rB = tex(bnd_, .35, g=0.); a = np.linspace(0, 2 * np.pi, 41); e2 = np.array([0, .80, -.60]); nn = np.array([0, -.60, -.80]); L = []
    for off, gr in ((-5, -1.5), (-4.4, .6), (0, 1.4), (4.4, .6), (5, -1.5)): L.append(np.array([0, 106.5, -54]) + np.stack([np.sin(a) * (27.6 + gr), 0 * a, 0 * a], 1) + e2[None] * (np.cos(a) * (15 + gr))[:, None] + nn[None] * off)
    Q = np.stack(L); u, v = at.uv(rB, np.abs(((a / np.pi * 3) % 2) - 1)[None].repeat(5, 0), np.linspace(0, 1, 5)[:, None].repeat(41, 1)); put(M, Q, u, v, hw_(Q[..., 0].size), 1, True)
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
    PC = HD.Pic(HF); mat = lambda h, w, gl: np.dstack([np.zeros((h, w)), np.full((h, w), gl), np.zeros((h, w))]).astype(np.float32); o = HD.build(PC, lambda c, a, k=3: af.add(TO.inv(np.clip(c, 0, 255), k), a, mat(c.shape[0], c.shape[1], .12)), lambda r, u, v: af.uv(r, u, v))
    def part(q, ball, X=None):  # 圖的像素 ➜ 公尺；法線跟「一顆球」混在一起（光影才乾淨）
        P, U, F, x = q; P = P - np.array([0, 4.5, 0]); n = HD.normals(P, F) * np.array([1, -1, 1.]); G = S2(P); c = S2(np.array([0, 168., -2.])); b = G - c; b /= np.maximum(np.linalg.norm(b, axis=1, keepdims=True), 1e-9); sg = np.sign((n * b).sum(1, keepdims=True)); sg[sg == 0] = 1; m = n * sg * (1 - ball) + b * ball; m /= np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-9); J = np.zeros((len(P), 4), int); J[:, 0] = BI['head']; W = np.zeros((len(P), 4)); W[:, 0] = 1; return dict(P=G, N=m, U=U, J=J, W=W, F=F, X=x)
    def pony(q, C):  # 馬尾：跟著 p1～p5 五根骨頭
        P, U, F, x = q; s_ = np.array([0, 4.5, 0]); n = HD.normals(P, F) * np.array([1, -1, 1.]); G = S2(P - s_); b = G - S2(C - s_); b /= np.maximum(np.linalg.norm(b, axis=1, keepdims=True), 1e-9); sg = np.sign((n * b).sum(1, keepdims=True)); sg[sg == 0] = 1; m = n * sg * .75 + b * .25; m /= np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-9); w = HD.pony_w(P[:, 1]); bi = np.array([BI['head']] + [BI['p%d' % i] for i in range(1, 6)]); od = np.argsort(-w, 1)[:, :4]; W = np.take_along_axis(w, od, 1); W /= W.sum(1, keepdims=True); return dict(P=G, N=m, U=U, J=np.where(W > 0, bi[od], 0), W=W, F=F + len(o['hair'][0]), X=x)
    out = dict(face=[part(o['face'], .30)], faceA=[part(o['mouth'], .5)], hair=[part(o['hair'], .55)] + ([pony(o['pony'], o['ponyC'])] if GIRL else [])); tone = o['tone'] * np.array([.90, .74, .72])
    body = VR.mesh('Body'); q0 = [b for b in body if 'SKIN' in b['mat']][0]; pt = lambda c, gl: af.add(TO.inv(np.clip(np.zeros((40, 40, 3), np.float32) + np.array(c, np.float32) + rng.normal(0, 2, (40, 40, 1)), 0, 255), 1), None, mat(40, 40, gl)); rect = dict(skin=pt(tone, .12), cap=pt(cfg.get('cap', (62, 70, 98)), .1)); hv = np.zeros(len(q0['P']), bool); hv[np.concatenate([b['f'] for b in body if 'SKIN' in b['mat']]).ravel()] = 1; hv &= np.abs(cv(q0['P'])[:, 0]) > np.abs(jw('J_Bip_L_Hand')[0]) - .02; hu = q0['U'][hv]; ub = [hu[:, 0].min(), hu[:, 1].min(), hu[:, 0].max(), hu[:, 1].max()]
    bi = np.asarray(VR.img(imgid(q0['mat'])).convert('RGB')).astype(np.float32); hh_, ww_ = bi.shape[:2]; cr_ = bi[int(ub[1] * hh_):int(np.ceil(ub[3] * hh_)), int(ub[0] * ww_):int(np.ceil(ub[2] * ww_))]; cr_ = cv2.resize(cr_, (146, 146), interpolation=cv2.INTER_AREA); Lh = cr_ @ np.array([.3, .5, .2], np.float32); Lh = Lh / np.median(Lh); Lh = np.clip(Lh, .5, 1.12) ** 2.6; nz_ = cv2.GaussianBlur(rng.normal(0, 1, Lh.shape).astype(np.float32), (0, 0), .9) * .10; rect['gl2'] = af.add(TO.inv(np.clip(np.array(cfg['glove'], np.float32) * (Lh + nz_)[..., None], 0, 255), 1), None, None); uvq = lambda k, U: np.stack(af.uv(rect[k], np.clip(U[:, 0], 0, 1), np.clip(U[:, 1], 0, 1)), 1)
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
WING = {"up":{"uv":[0.00391,0.42578,0.64844,0.99609],"box":[1218,82,1548,374]},"dn":{"uv":[0.00391,0.125,0.45312,0.41406],"box":[1300,364,1530,512]},"g0":{"uv":[0.66406,0.83984,0.81934,0.99609],"box":[1480.5,288,1560.5,368]},"g1":{"uv":[0.66406,0.65625,0.83203,0.82422],"box":[1364,214,1450,300]},"g2":{"uv":[0.66406,0.52539,0.77734,0.63867],"box":[1420,280,1478,338]}}  # 滑翔時的光翼：h/wg.webp 每一塊在哪裡
# ── 輸出 ── <名字>.bin：檔頭（JSON）＋每一組的頂點
CFG = dict(b24=dict(glove=(64, 54, 52), hand=1.0), b25=dict(glove=(232, 224, 216), hand=.94, cap=(196, 138, 74)))
def save(name):
    cfg = CFG[name]; o, mo, rg = face(cfg); off, qA = rig(rg); P, N, U, J, W, F, X = M.out(); G = dict(cloth=dict(P=P, N=N, U=U, J=J, W=W, F=F, X=X)); cat = lambda L, k, ax=0: np.concatenate([x[k] for x in L], ax)
    for k in ('skin', 'face', 'faceA', 'hair'): G[k] = {q: cat(o[k], q) for q in 'PNUJWFX'}
    B = b''; H = dict(bones=[[b, -1 if PA[b] is None else BI[PA[b]]] + [round(float(v), 5) for v in off[b]] + [round(float(v), 5) for v in qA[b]] for b in BN], parts=[], mo=round(float(mo), 6), tail=None, wing=WING, px={k: [round(float(v), 5) for v in (r[0] / AW, 1 - (r[1] + r[3]) / AH, (r[0] + r[2]) / AW, 1 - r[1] / AH)] for k, r in dict(gold=plain, band=band, medal=MEDAL, leather=leather, inn=inn).items()}, K=K, Y0=Y0, br=['%.2f' % TO.GB_[i][1] for i in range(4)])
    me = at.m[..., :1]; at.c = (TO.inv(np.clip(at.c, 0, 255), 0) * (1 - me) + at.c * (1.30 / TO.GB_[0][1]) ** (1 / 1.86) * me).astype(np.float32); at.m[..., 2] *= 1.30 / TO.GB_[0][1]  # 布 ➜ 跟老師的圖一樣的顏色；金屬照舊
    if GIRL: a_, b_ = [S2(np.array([0, y, z], float)) for y, z in HD.PJ[4:6]]; H['pe'] = [round(float(v), 5) for v in b_ - a_]
    for k, g in G.items():
        n = len(g['P']); lo = g['P'].min(0); sz = np.maximum(g['P'].max(0) - lo, 1e-6); w8 = np.round(g['W'] * 255).astype(int); w8[:, 0] += 255 - w8.sum(1); nn = g['N'] / np.maximum(np.linalg.norm(g['N'], axis=1, keepdims=True), 1e-9); q = dict(k=k, n=n, t=len(g['F']), lo=[round(float(v), 5) for v in lo], sz=[round(float(v), 5) for v in sz], o=len(B)); b = [np.round((g['P'] - lo) / sz * 65535).astype('<u2').tobytes(), np.round(np.clip(g['U'], 0, 1) * 65535).astype('<u2').tobytes(), np.concatenate([np.round(nn * 127), np.zeros((n, 1))], 1).astype('i1').tobytes(), g['J'].astype('u1').tobytes(), w8.astype('u1').tobytes(), np.round(np.clip(g['X'], 0, 1) * 255).astype('u1').tobytes(), g['F'].astype('<u2').tobytes()]
        assert n < 65536; b = b''.join(b); b += b'\0' * (-len(b) % 4); B += b; H['parts'].append(q)
    j = json.dumps(H, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); f = os.path.join(OUT, name); open(f + 'r.bin', 'wb').write(struct.pack('<I', len(j)) + j + B)
    rgba = lambda A: np.dstack([np.clip(A.c, 0, 255), A.a * 255]).astype(np.uint8); Image.fromarray(rgba(at)).save(f + 'c.webp', quality=90, method=6, alpha_quality=80, exact=True); Image.fromarray(rgba(af)).save(f + 'f.webp', quality=92, method=6, alpha_quality=90, exact=True)
    Lm = at.c @ np.array([.3, .5, .2], np.float32) / 255.; hgt = cv2.GaussianBlur(at.m[..., 0], (0, 0), 1.0) * 1.1 + (Lm - cv2.GaussianBlur(Lm, (0, 0), 6)) * .9; gx, gy = cv2.Sobel(hgt, cv2.CV_32F, 1, 0, ksize=3) * .55, cv2.Sobel(hgt, cv2.CV_32F, 0, 1, ksize=3) * .55; n3 = np.dstack([-gx, gy, np.ones_like(gx)]); n3 /= np.linalg.norm(n3, axis=2, keepdims=True); mm = np.dstack([at.m[..., 0], at.m[..., 1], np.clip(at.m[..., 2], 0, 1)]) * 255; half = lambda A: cv2.resize(A.astype(np.float32), (AW // 2, AH // 2), interpolation=cv2.INTER_AREA)
    Image.fromarray(np.clip(half(mm), 0, 255).astype(np.uint8)).save(f + 'm.webp', quality=88, method=6); Image.fromarray(np.clip(half((n3 * .5 + .5) * 255), 0, 255).astype(np.uint8)).save(f + 'n.webp', quality=88, method=6)
    print(name, '頂點', {q['k']: (q['n'], q['t']) for q in H['parts']}, '貼圖用到', at.y + at.h, af.y + af.h, {x: os.path.getsize(f + x) // 1024 for x in ('r.bin', 'c.webp', 'f.webp', 'm.webp', 'n.webp')}, 'KB')
if __name__ == '__main__': save(NAME)
