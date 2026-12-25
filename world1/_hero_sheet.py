# 老師傳來的三面圖（正面、側面、背面）➜ 會動的 3D 主角：world1/h/b24.bin ＋ .webp
# 用法：<有 numpy opencv pillow 的 python> world1/_hero_sheet.py 放大兩倍的圖的資料夾   （F24.png S24.png B24.png W24.png）
# 做法：每一塊身體的寬照正面圖、厚照側面圖；貼圖從三張圖照角度拼起來（正面 ± 62 度、側面、背面），所以從哪一邊看都跟圖一樣。
# 座標：全部用老師那張 2000x1125 原圖的像素。角色的左手邊 ＝ +x ＝ 正面圖的右邊 ＝ 背面圖的左邊；側面圖臉朝左 ＝ +z。
import sys, os, json, struct, numpy as np, cv2
from PIL import Image, ImageDraw
SRC = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'h'); AW, AH = 2048, 2048
_s = open(os.path.join(HERE, '_hero_pic.py'), encoding='utf8').read(); _s = _s[_s.index('def poly('):_s.index('def sil(')] + _s[_s.index('def bleed('):_s.index('o2 = ')] + _s[_s.index('class Atlas:'):_s.index('def warp(')] + _s[_s.index('class Mesh:'):_s.index('interp = ')]; exec(_s)
R = lambda f: np.asarray(Image.open(os.path.join(SRC, f)).convert('RGB')).astype(np.float32)
OR = dict(F=(215, 75), S=(885, 75), B=(1355, 75), W=(1215, 75)); IM = {k: R(k + '24.png') for k in OR}; D = np.pi / 180
def bgmask(a):  # 淺灰背景 ➜ 0；人 ➜ 1（從外面淹進來）
    mn, mx = a.min(2), a.max(2); bg = ((mn > 196) & (mx - mn < 17)).astype(np.uint8); h, w = bg.shape; m = np.zeros((h + 2, w + 2), np.uint8); b2 = bg.copy()
    for x in range(4, w, 40):
        for y in (4, h - 5):
            if b2[y, x] == 1: cv2.floodFill(b2, m, (x, y), 2)
    for y in range(4, h, 40):
        for x in (4, w - 5):
            if b2[y, x] == 1: cv2.floodFill(b2, m, (x, y), 2)
    return (b2 != 2).astype(np.float32)
MK = {k: bgmask(IM[k]) for k in 'FSB'}
def pm(k, P, bl=0): ox, oy = OR[k]; return poly([((x - ox) * 2, (y - oy) * 2) for x, y in P], IM[k].shape, bl)
def T1(tab): a = np.array(tab, float); return lambda t: np.interp(t, a[:, 0], a[:, 1])
def look(k, img, x, y, inter=cv2.INTER_CUBIC): ox, oy = OR[k]; return cv2.remap(img, ((x - ox) * 2).astype(np.float32), ((y - oy) * 2).astype(np.float32), inter, borderMode=cv2.BORDER_REPLICATE)
def fillup(c, m):  # 看不到的地方：用旁邊的顏色慢慢補（左右繞一圈）
    h, w = m.shape; p = w // 3; c = np.concatenate([c[:, -p:], c, c[:, :p]], 1); m = np.concatenate([m[:, -p:], m, m[:, :p]], 1).astype(np.float32); a = (m > .5).astype(np.float32); o = c * a[..., None]; ow = a.copy()
    for s in (2, 4, 8, 16, 32, 64):
        cb = cv2.GaussianBlur(c * a[..., None], (0, 0), s, borderType=cv2.BORDER_REFLECT); wb = cv2.GaussianBlur(a, (0, 0), s, borderType=cv2.BORDER_REFLECT); f = (ow < .5) & (wb > .02); o[f] = cb[f] / wb[f][:, None]; ow[f] = 1
    f = ow < .5; o[f] = (c * a[..., None]).sum((0, 1)) / max(a.sum(), 1); return o[:, p:-p]
sp = lambda v, e: np.sign(v) * np.abs(v) ** e
def hull(at, ax, t0, t1, wide, deep, Lm, kx, kz, col, tw, th, nphi, nrow, y0=0, e=2.3, bnd=(62, 128), bump=None, cap=(0, 0), sh=.975, tone=1.0, ero=3, rm=None):
    """ax ＝ {'F':(A,B),…} 每一張圖裡這一塊的軸（A ＝ t0、B ＝ t1 的位置）；wide(t)=(左,右)、deep(t)=(前,後) 像素；col ＝ {'F':多邊形…}（可以用的顏色）；Lm ＝ A➜B 幾公尺"""
    def surf(ph, t):
        xl, xr = wide(t); zf, zb = deep(t); a, b = (xr - xl) / 2, (zf + zb) / 2; cp = np.ones_like(t)
        if cap[0]: cp = cp * np.sqrt(np.clip(1 - (1 - np.clip((t - t0) / cap[0], 0, 1)) ** 2, 0, 1))
        if cap[1]: cp = cp * np.sqrt(np.clip(1 - (1 - np.clip((t1 - t) / cap[1], 0, 1)) ** 2, 0, 1))
        s, c = np.sin(ph), np.cos(ph); X = (xl + xr) / 2 + a * cp * sp(s, 2 / e); Z = (zf - zb) / 2 + b * cp * sp(c, 2 / e)
        if bump: Z = Z + bump(ph, t)
        return X, Z
    J, I = np.meshgrid(np.linspace(t0, t1, th), (np.arange(tw) + .5) / tw * 2 * np.pi - np.pi, indexing='ij'); X, Z = surf(I, J); C = np.zeros((th, tw, 3), np.float32); WW = np.zeros((th, tw), np.float32); ss = lambda a, b, x: (lambda q: q * q * (3 - 2 * q))(np.clip((x - a) / (b - a), 0, 1)); ap = np.abs(I) / D; wF = 1 - ss(bnd[0] - 7, bnd[0] + 7, ap); wB = ss(bnd[1] - 7, bnd[1] + 7, ap); wt = dict(F=wF, B=wB, S=np.clip(1 - wF - wB, 0, 1))
    for k in 'FSB':
        if k not in col: continue
        A, B = np.array(ax[k][0], float), np.array(ax[k][1], float); d = B - A; L = np.hypot(*d); u = d / L; r = np.array([u[1], -u[0]]); off = dict(F=X, S=-Z, B=-X)[k] * sh; px = A[0] + J * d[0] + off * r[0]; py = A[1] + J * d[1] + off * r[1]; m = cv2.erode((MK[k] * pm(k, col[k]) > .5).astype(np.uint8), np.ones((ero, ero), np.uint8)).astype(np.float32)
        if rm and k in rm:
            for q in rm[k]: m = m * (1 - (pm(k, q) > .5))
        v = (look(k, m, px, py, cv2.INTER_LINEAR) > .6).astype(np.float32); w = (wt[k] + .0015) * v; C += np.clip(look(k, IM[k], px, py), 0, 255) * w[..., None]; WW += w
    ok = (WW > 1e-4).astype(np.float32); C = C / np.maximum(WW, 1e-4)[..., None]; tex = np.clip(fillup(C, ok) * tone, 0, 255); rr = at.add(np.concatenate([tex, tex[:, :1]], 1), np.ones((th, tw + 1))); M = Mesh(); t = np.linspace(t0, t1, nrow)
    if cap[0]: t = np.sort(np.concatenate([t, t0 + cap[0] * np.array([.02, .10, .28])]))
    if cap[1]: t = np.sort(np.concatenate([t, t1 - cap[1] * np.array([.02, .10, .28])]))
    TT, P = np.meshgrid(t, np.linspace(-np.pi, np.pi, nphi + 1), indexing='ij'); X, Z = surf(P, TT); U = (rr[0] + np.clip((P + np.pi) / (2 * np.pi) * tw, .5, tw + .5)) / AW; V = 1 - (rr[1] + np.clip((TT - t0) / (t1 - t0) * th, 1, th - 1)) / AH; M.grid(X * kx, y0 - TT * Lm, Z * kz, U, V, True); return M
def patch(at, k, Q, tw, th):  # 圖裡的四邊形 ➜ 一張貼圖；Q ＝ [左上,右上,右下,左下] 每一邊可以是折線：上邊、下邊各一串點
    top, bot = [np.array(q, float) for q in Q]; u = np.linspace(0, 1, tw); f = lambda P: np.stack([np.interp(u, np.linspace(0, 1, len(P)), P[:, i]) for i in (0, 1)], 1); a, b = f(top), f(bot); v = np.linspace(0, 1, th)[:, None, None]; G = a[None] * (1 - v) + b[None] * v; return np.clip(look(k, IM[k], G[..., 0], G[..., 1]), 0, 255)
def card(at, k, x0, y0, x1, y1, cut, kx, ky, ox, oy, axis, z):  # 薄片：身體外面尖尖的頭髮
    w, h = int((x1 - x0) * 2), int((y1 - y0) * 2); X, Y = np.meshgrid(x0 + (np.arange(w) + .5) / 2, y0 + (np.arange(h) + .5) / 2); m = cv2.erode(look(k, MK[k], X, Y, cv2.INTER_LINEAR), np.ones((2, 2), np.uint8)); im = look(k, IM[k], X, Y); m = m * cut(X, Y); im = bleed(im, m, 9); r = at.add(im, cv2.GaussianBlur(m, (0, 0), .7)); M = Mesh(); gx, gy = np.meshgrid(np.linspace(x0, x1, 7), np.linspace(y0, y1, 7)); a = (gx - ox) * kx; b = -(gy - oy) * ky; o = z - .10 * a ** 2 / max(kx * 60, 1e-6) * 0; U = (r[0] + np.clip((gx - x0) * 2, 1, w - 1)) / AW; V = 1 - (r[1] + np.clip((gy - y0) * 2, 1, h - 1)) / AH
    M.grid(*((a, b, np.full_like(a, z)) if axis == 'x' else (np.full_like(a, z), b, -a)), U, V, False); return M
at = Atlas(); P = {}; K = .0018
# ── 頭（原點 ＝ 下巴，第 243 列）──
row = lambda y: (y - 243) / 100.
HX = T1([(row(y), v) for y, v in [(92, 6), (94, 22), (98, 36), (105, 47), (116, 56), (130, 61.5), (150, 64), (168, 63.5), (182, 60), (194, 53), (203, 45), (211, 37), (219, 30), (227, 23), (235, 14.5), (241, 7), (245, 2)]])
XF = T1([(row(y), v) for y, v in [(92, 978), (94, 958), (98, 946), (105, 933), (116, 924), (130, 917), (150, 913), (168, 914), (180, 919), (190, 927), (198, 930), (210, 934), (220, 938), (230, 943), (238, 947), (245, 955)]])
XB = T1([(row(y), v) for y, v in [(92, 992), (94, 1008), (98, 1019), (105, 1030), (116, 1040), (130, 1047), (150, 1052), (168, 1052), (182, 1047), (196, 1038), (206, 1024), (216, 1004), (226, 985), (236, 970), (245, 962)]])
nose = lambda ph, t: 6.5 * np.exp(-((ph / D) / 6.5) ** 2 - ((t - row(202)) / .062) ** 2) + 2.0 * np.exp(-((ph / D) / 13) ** 2 - ((t - row(220)) / .05) ** 2)
def mkhead():
    k = .00186; return hull(at, dict(F=((429.5, 243), (429.5, 343)), S=((985, 243), (985, 343)), B=((1573, 243), (1573, 343))), row(92), row(245), lambda t: (-HX(t), HX(t)), lambda t: (985 - XF(t), XB(t) - 985), 100 * k, k, k, dict(F=[(340, 78), (520, 78), (520, 200), (478, 216), (466, 222), (452, 233), (436, 243), (429, 246), (421, 243), (406, 233), (392, 222), (380, 216), (340, 200)], S=[(895, 78), (1070, 78), (1070, 200), (1040, 212), (1012, 214), (1000, 212), (985, 222), (965, 240), (945, 245), (895, 245)], B=[(1490, 78), (1655, 78), (1655, 200), (1620, 211), (1573, 209), (1526, 211), (1490, 200)]), 640, 400, 40, 34, bnd=(66, 126), bump=nose, sh=.985)
P['head'] = mkhead(); k = .00186
inF = lambda X, Y: (((X - 429.5) / np.maximum(HX(row(Y)) * .90, 1)) ** 2 > 1).astype(np.float32) * (Y < 214)
P['hc1'] = card(at, 'F', 346, 79, 514, 216, inF, k, k, 429.5, 243, 'x', -.012)
inS = lambda X, Y: (((X - (XF(row(Y)) + XB(row(Y))) / 2) / np.maximum((XB(row(Y)) - XF(row(Y))) / 2 * .92, 1)) ** 2 > 1).astype(np.float32) * (Y < 212) * ((X < 1064)) * ((Y < 186) | (X > 1000))
P['hc2'] = card(at, 'S', 898, 79, 1066, 214, inS, k, k, 985, 243, 'z', 0)
# ── 身體（脖子 ➜ 腰，原點 ＝ 胸關節：1.02 公尺）──
TY = .0016; tr = lambda y: (y - 243) / 362.
WX = T1([(tr(y), v) for y, v in [(228, 21), (240, 23), (250, 30), (258, 40), (264, 56), (270, 76), (277, 94), (286, 101), (300, 101), (330, 95), (360, 87), (400, 80), (450, 76), (480, 78), (520, 85), (560, 92), (580, 93)]])
TF = T1([(tr(y), v) for y, v in [(228, 962), (240, 957), (250, 949), (262, 944), (275, 938), (290, 924), (308, 911), (325, 905), (340, 908), (360, 912), (400, 911), (450, 911), (500, 911), (560, 910), (580, 911)]])
TB = T1([(tr(y), v) for y, v in [(228, 1008), (250, 1018), (262, 1030), (280, 1048), (300, 1057), (330, 1060), (360, 1053), (400, 1044), (450, 1038), (480, 1038), (520, 1046), (560, 1056), (580, 1058)]])
AX = lambda a, b: dict(F=((429.5, a), (429.5, b)), S=((985, a), (985, b)), B=((1573, a), (1573, b)))
P['chest'] = hull(at, AX(243, 605), tr(228), tr(580), lambda t: (-WX(t), WX(t)), lambda t: (985 - TF(t), TB(t) - 985), 362 * TY, K * 1.14, K * 1.05, dict(F=[(404, 226), (455, 226), (463, 245), (472, 262), (510, 268), (512, 330), (513, 380), (509, 420), (506, 450), (508, 500), (530, 560), (532, 600), (326, 600), (330, 560), (350, 500), (352, 450), (349, 420), (345, 380), (346, 330), (348, 268), (386, 262), (396, 245)], B=[(1530, 254), (1616, 254), (1624, 262), (1634, 300), (1640, 400), (1648, 440), (1652, 480), (1680, 560), (1690, 600), (1456, 600), (1466, 560), (1494, 480), (1498, 440), (1506, 400), (1512, 300), (1522, 262)]), 560, 400, 36, 26, y0=.42, e=2.7, bnd=(78, 100), sh=.97, rm=dict(B=[[(1480, 286), (1562, 286), (1562, 372), (1522, 378), (1516, 440), (1480, 440)], [(1584, 286), (1666, 286), (1666, 440), (1630, 440), (1624, 378), (1584, 372)]]))
# ── 立起來的領子：外面、裡面各一張 ──
def collar():
    M = Mesh(); out = patch(at, 'S', ([(990, 241), (1012, 226), (1041, 218)], [(962, 296), (990, 272), (1036, 252)]), 170, 110); inn = patch(at, 'F', ([(353, 246), (372, 230), (395, 223)], [(388, 303), (396, 282), (399, 262)]), 120, 120); ro, ri = at.add(out, np.ones(out.shape[:2])), at.add(inn, np.ones(inn.shape[:2])); u = np.linspace(0, 1, 13); f = lambda L: np.stack([np.interp(u, [0, .28, .62, 1], [p[i] for p in L]) for i in range(3)], 1); top = f([(78, 247, 26), (80, 238, 0), (58, 221, -40), (0, 213, -60)]); bot = f([(33, 304, 40), (47, 277, 10), (39, 261, -34), (0, 254, -48)])
    for sd in (1, -1):
        for o, r, inw in ((0, ro, 0), (1, ri, 1)):
            v = np.linspace(0, 1, 5)[:, None]; G = np.stack([top[None, :, i] * (1 - v) + bot[None, :, i] * v + (0 if i == 1 else np.sin(v * np.pi) * -3.5 * np.sign(top[None, :, i] + 1e-6) * (np.abs(top[None, :, i]) > 8)) for i in range(3)], -1); X = G[..., 0] * sd * K * 1.08 * (1 - .035 * inw); Y = .42 - (G[..., 1] - 243) * TY; Z = G[..., 2] * K * (1 - .035 * inw); U = np.repeat((r[0] + 1 + u * (r[2] - 2))[None] / AW, 5, 0); V = 1 - (r[1] + 1 + v * (r[3] - 2)) / AH; M.grid(X, Y, Z, U, np.repeat(V, 13, 1), (sd > 0) == bool(inw))
    return M
P['col'] = collar()
# ── 肩膀的小斗篷（原點 ＝ 肩關節）──
sx, sy = 526, 302; sa = lambda y: (y - sy) / 100.
CL = T1([(sa(y), v) for y, v in [(266, -48), (272, -52), (280, -52), (300, -46), (330, -32), (360, -14), (388, 4)]]); CR = T1([(sa(y), v) for y, v in [(266, -20), (272, 4), (278, 17), (290, 24), (310, 31), (345, 44), (375, 53), (388, 55)]])
CF = T1([(sa(y), v) for y, v in [(266, 1010), (272, 1000), (280, 992), (300, 985), (330, 982), (360, 986), (388, 990)]]); CB = T1([(sa(y), v) for y, v in [(266, 1040), (272, 1046), (280, 1052), (300, 1060), (330, 1068), (360, 1076), (388, 1078)]])
P['cape'] = hull(at, dict(F=((sx, sy), (sx, sy + 100)), S=((1032, sy), (1032, sy + 100)), B=((1477, sy), (1477, sy + 100))), sa(266), sa(388), lambda t: (CL(t), CR(t)), lambda t: (1032 - CF(t), CB(t) - 1032), 100 * TY * 1.10, K * 1.22, K * 1.18, dict(F=[(470, 262), (505, 268), (541, 277), (555, 300), (572, 345), (581, 385), (572, 388), (545, 374), (522, 352), (506, 334), (500, 320), (478, 312), (470, 290)], S=[(1000, 255), (1040, 262), (1056, 285), (1068, 330), (1078, 370), (1070, 382), (1048, 388), (1010, 374), (985, 352), (972, 330), (980, 290)]), 380, 170, 26, 12, e=2.2, bnd=(58, 150), cap=(.10, 0), sh=.985)
def lid(M, t, wide, deep, kx, kz, Lm, dk, e, up):  # 用深藍色把下面蓋住
    r = at.add(np.zeros((8, 8, 3), np.float32) + np.array(dk, np.float32), np.ones((8, 8))); xl, xr = wide(t); zf, zb = deep(t); ph = np.linspace(-np.pi, np.pi, 27); X = (xl + xr) / 2 + (xr - xl) / 2 * sp(np.sin(ph), 2 / e); Z = (zf - zb) / 2 + (zf + zb) / 2 * sp(np.cos(ph), 2 / e); q = np.array([1, .72, .02])[:, None]; Y = np.array([0, .3, 1.])[:, None] * up; M.grid(((xl + xr) / 2 + (X - (xl + xr) / 2)[None] * q) * kx, np.repeat(-t * Lm + Y, 27, 1), ((zf - zb) / 2 + (Z - (zf - zb) / 2)[None] * q) * kz, np.full((3, 27), (r[0] + 4) / AW), np.full((3, 27), 1 - (r[1] + 4) / AH), True)
lid(P['cape'], sa(384), lambda t: (CL(t), CR(t)), lambda t: (1032 - CF(t), CB(t) - 1032), K * 1.20, K * 1.16, 100 * TY * 1.10, (24, 30, 48), 2.2, .06)
# ── 手臂 ──
def limb(ax, t0, t1, col, sil, **kw):  # 寬、厚直接從多邊形量
    def ext(k, P):
        A, B = np.array(ax[k][0], float), np.array(ax[k][1], float); d = B - A; L = np.hypot(*d); u = d / L; r = np.array([u[1], -u[0]]); t = np.linspace(t0, t1, 90); s = np.arange(-90, 90, .5); G = A + t[:, None, None] * d + s[None, :, None] * r; m = look(k, pm(k, P), G[..., 0], G[..., 1], cv2.INTER_LINEAR) > .5; lo = np.array([s[q][0] if q.any() else np.nan for q in m]); hi = np.array([s[q][-1] if q.any() else np.nan for q in m]); ok = ~np.isnan(lo); g = lambda z: cv2.GaussianBlur(np.interp(t, t[ok], z[ok])[None].astype(np.float32), (9, 1), 1.6, borderType=cv2.BORDER_REPLICATE)[0]; lo, hi = g(lo), g(hi); return lambda q: (np.interp(q, t, lo), np.interp(q, t, hi))
    w, z = ext('F', sil['F']), ext('S', sil['S']); return hull(at, ax, t0, t1, w, lambda q: (-z(q)[0], z(q)[1]), col=col, **kw)
UA = dict(F=[(505, 296), (550, 292), (562, 330), (572, 385), (583, 437), (590, 462), (596, 480), (548, 486), (534, 455), (526, 425), (514, 395), (507, 350)], S=[(1006, 296), (1060, 296), (1066, 330), (1067, 380), (1070, 440), (1066, 490), (1006, 490), (1007, 440), (1002, 400), (1003, 330)])
UC = dict(F=[(512, 390), (560, 392), (575, 437), (585, 474), (550, 482), (534, 455), (526, 425), (513, 395)], S=[(1010, 390), (1058, 392), (1062, 440), (1058, 488), (1009, 488), (1011, 440), (1006, 400)])
P['arm'] = limb(dict(F=((526, 302), (566, 440)), S=((1034, 302), (1038, 440)), B=((1477, 302), (1437, 440))), -.10, 1.24, UC, UA, Lm=.28, kx=K * 1.28, kz=K * 1.18, tw=260, th=200, nphi=18, nrow=11, bnd=(50, 140), cap=(.22, .10), sh=.95)
FA = dict(F=[(530, 440), (585, 434), (600, 497), (616, 494), (622, 520), (630, 549), (614, 560), (622, 578), (628, 602), (622, 640), (615, 659), (600, 657), (592, 640), (590, 628), (582, 614), (584, 580), (562, 578), (552, 555), (543, 530), (553, 520), (540, 470)], S=[(1007, 440), (1070, 440), (1060, 505), (1069, 530), (1055, 579), (1031, 582), (1031, 602), (1021, 640), (1000, 664), (984, 656), (974, 626), (980, 600), (985, 575), (979, 560), (987, 505), (1006, 482)], B=[(1415, 440), (1470, 452), (1450, 520), (1462, 527), (1444, 576), (1418, 580), (1417, 600), (1411, 632), (1402, 658), (1384, 656), (1371, 610), (1378, 575), (1372, 548), (1385, 497), (1400, 497)])
P['fore'] = limb(dict(F=((566, 440), (610, 606)), S=((1038, 440), (1004, 610)), B=((1437, 440), (1388, 606))), -.12, 1.27, FA, FA, Lm=.29, kx=K * 1.16, kz=K * 1.06, tw=320, th=330, nphi=20, nrow=26, bnd=(46, 134), cap=(.12, .10), sh=.96)
# ── 腰（黑褲子）、大腿、靴子 ──
hr = lambda y: (y - 586) / 100.; PX = T1([(hr(y), v) for y, v in [(530, 60), (560, 62), (600, 71), (625, 72), (648, 58)]])
P['hip'] = hull(at, AX(586, 686), hr(530), hr(648), lambda t: (-PX(t), PX(t)), lambda t: (np.interp(t, [hr(530), hr(648)], [70, 60]), np.interp(t, [hr(530), hr(600), hr(648)], [50, 56, 40])), 100 * TY, K * 1.08, K * 1.0, dict(F=[(392, 520), (467, 520), (473, 560), (483, 600), (496, 640), (501, 650), (452, 650), (429, 606), (406, 650), (358, 650), (363, 640), (376, 600), (386, 560)]), 380, 110, 26, 7, bnd=(84, 200), cap=(0, .5))
def leg(sd):
    m = 1 if sd > 0 else -1; q = lambda L: L if sd > 0 else [(859 - x, y) for x, y in L]; F = q([(438, 612), (432, 600), (508, 596), (514, 640), (521, 700), (525, 760), (528, 800), (531, 842), (468, 842), (466, 800), (456, 740), (442, 650)]); S = [(925, 598), (1012, 598), (1013, 650), (1017, 700), (1022, 760), (1029, 800), (1036, 844), (980, 844), (964, 800), (955, 750), (941, 700), (932, 650)]; Sc = [(925, 598), (955, 598), (972, 650), (990, 700), (1015, 750), (1024, 765), (1029, 800), (1036, 844), (980, 844), (966, 800), (957, 750), (943, 700), (934, 650)]; A, B = q([(478, 604), (497, 805)]); return limb(dict(F=(A, B), S=((968, 604), (992, 805))), -.06, 1.16, dict(F=q([(441, 640), (433, 604), (480, 604), (488, 625), (499, 652), (510, 682), (518, 702), (524, 760), (528, 800), (531, 842), (468, 842), (466, 800), (456, 740)]), S=Sc), dict(F=F, S=S), Lm=.42, kx=K * 1.10, kz=K * 1.0, tw=300, th=300, nphi=20, nrow=16, bnd=(66, 170), cap=(.12, .10), sh=.96)
P['thighL'] = leg(1); P['thighR'] = leg(-1)
SF = dict(F=[(466, 830), (541, 828), (542, 880), (536, 890), (539, 912), (534, 960), (538, 1000), (533, 1020), (536, 1046), (492, 1046), (492, 1000), (489, 960), (480, 915), (474, 885), (464, 878)], S=[(971, 838), (1042, 824), (1052, 870), (1045, 890), (1047, 912), (1040, 960), (1042, 1000), (1046, 1046), (990, 1046), (991, 985), (985, 915), (980, 890), (972, 870)], B=[(1470, 828), (1533, 828), (1536, 878), (1528, 890), (1525, 910), (1510, 960), (1509, 1000), (1509, 1046), (1466, 1046), (1465, 1000), (1467, 960), (1461, 912), (1462, 888), (1457, 873)])
P['shin'] = limb(dict(F=((500, 805), (513, 1035)), S=((1006, 805), (1018, 1035)), B=((1495, 805), (1488, 1035))), .085, 1.04, SF, SF, Lm=.38, kx=K * 1.10, kz=K * 1.05, tw=360, th=330, nphi=22, nrow=22, bnd=(50, 132), sh=.965)
def foot():  # 靴子：從腳跟到腳尖一圈一圈
    X = np.array([1048, 1044, 1034, 1020, 1004, 990, 976, 960, 944, 930, 920, 914, 911.5]); top = np.array([1040, 1022, 1004, 998, 1000, 1008, 1017, 1033, 1044, 1050, 1056, 1064, 1070.]); bt = np.array([1066, 1075, 1076, 1075, 1068, 1069, 1077, 1080, 1081, 1081, 1080, 1078, 1074.]); hw = np.array([8, 17, 21, 22, 22, 22, 23, 25, 27, 27, 23, 15, 3.]); tw, th = 280, 180; g = np.linspace(0, 1, 16); ii = np.linspace(0, 12, 25); f = lambda a: np.interp(ii, range(13), a); X, top, bt, hw = map(f, (X, top, bt, hw)); im = np.clip(look('S', IM['S'], *np.meshgrid(np.linspace(908, 1052, tw), np.linspace(994, 1084, th))), 0, 255); mk = look('S', cv2.erode(MK['S'] * pm('S', [(908, 1086), (908, 1060), (925, 1050), (960, 1032), (985, 1010), (1005, 996), (1036, 996), (1050, 1030), (1050, 1080), (1000, 1078)]), np.ones((3, 3), np.uint8)), *np.meshgrid(np.linspace(908, 1052, tw), np.linspace(994, 1084, th)), cv2.INTER_LINEAR); im = fillup(im, mk); r = at.add(im, np.ones((th, tw))); M = Mesh(); ph = np.linspace(-np.pi, np.pi, 19); PH, Q = np.meshgrid(ph, np.arange(25), indexing='ij'); yc, hy = (top + bt) / 2, (bt - top) / 2; x = hw[Q] * sp(np.sin(PH), .8); y = yc[Q] - hy[Q] * sp(np.cos(PH), .72); z = X[Q]; U = (r[0] + np.clip((z - 908) / 144 * tw, 1, tw - 1)) / AW; V = 1 - (r[1] + np.clip(((yc[Q] + (y - yc[Q]) * .93) - 994) / 90 * th, 1, th - 1)) / AH; M.grid(x * K * 1.08, -(y - 1045) * .00165, -(z - 1016) * K * 1.02, U, V, False); return M
P['foot'] = foot()
# ── 大衣下擺（外面、裡面兩張貼圖，遊戲裡用布的物理）──
def coat():
    tw, th = 460, 420; u, v = np.meshgrid(np.linspace(0, 1, tw), np.linspace(0, 1, th)); hem = np.interp(u, [0, .25, .5, .75, 1], [916, 880, 838, 818, 811]); y = 505 + v * (hem - 505); ph = (50 + 130 * u) * D; xf = T1([(500, 937), (550, 947), (600, 963), (650, 979), (700, 998), (750, 1024), (800, 1049), (850, 1068), (900, 1085), (918, 1091)])(y); xb = T1([(500, 1058), (550, 1066), (600, 1086), (650, 1108), (700, 1149), (750, 1180), (782, 1202), (800, 1200), (830, 1176), (850, 1172), (880, 1142), (900, 1114), (918, 1093)])(y); q = (np.cos(50 * D) - np.cos(ph)) / (np.cos(50 * D) + 1); xs = xf + q * (xb - xf); arm = pm('S', [(975, 470), (1075, 470), (1075, 585), (1034, 590), (1030, 640), (1002, 668), (976, 660), (970, 600)], 0); mS = cv2.erode((MK['S'] * (1 - arm) > .5).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32); cS, vS = look('S', IM['S'], xs, y), look('S', mS, xs, y, cv2.INTER_LINEAR) > .6; xo = T1([(500, 1496), (550, 1472), (600, 1450), (650, 1430), (700, 1409), (750, 1389), (800, 1374), (850, 1367)])(y); xi = T1([(500, 1572), (590, 1571), (650, 1566), (700, 1561), (750, 1557), (812, 1552)])(y); xk = xo + (1 - np.sin(ph)) * (xi - xo); armB = pm('B', [(1355, 470), (1466, 470), (1466, 585), (1420, 600), (1412, 668), (1355, 668)], 0); mB = cv2.erode((MK['B'] * (1 - armB) > .5).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32); cB, vB = look('B', IM['B'], xk, y), look('B', mB, xk, y, cv2.INTER_LINEAR) > .6; s = np.clip((u - .50) / .10, 0, 1); wB = (s + .002) * vB; wS = (1 - s + .002) * vS; W = wB + wS; C = (cB * wB[..., None] + cS * wS[..., None]) / np.maximum(W, 1e-4)[..., None]; C = fillup(np.clip(C, 0, 255), (W > 1e-3)); g = np.array([214, 172, 104.]); L = np.array([84, 84, 132.]); f = .62 + .25 * np.sin(u * 23) * (.4 + .6 * v) - .12 * v; I = L * f[..., None]; e = np.minimum(np.minimum(u * 460, (1 - u) * 460), (1 - v) * 420); I = np.where((e < 9)[..., None], g * (.8 + .2 * np.sin(e)[..., None]), np.where((e < 12)[..., None], I * .3, I)); return at.add(C, np.ones((th, tw))), at.add(I.astype(np.float32)[::2, ::2], np.ones((th // 2, tw // 2)))
r0, r1 = coat(); uvr = lambda r: [r[0] / AW, 1 - (r[1] + r[3]) / AH, (r[0] + r[2]) / AW, 1 - r[1] / AH]
# ── 翅膀：金色骨架＋光羽毛（背面圖左邊那一隻 ＝ 角色的左邊）──
def wing():
    a = IM['W']; ox, oy = OR['W']; h, w = a.shape[:2]; Y, X = np.mgrid[0:h, 0:w] / 2.; X += ox; Y += oy; mx, mn = a.max(2), a.min(2); sat = mx - mn; gold = (a[..., 0] > a[..., 2] + 34) & (a[..., 0] > a[..., 1]) & (mx > 60); line = (mx < 120) & (a[..., 0] >= a[..., 2] - 4); gm = cv2.morphologyEx((gold | line).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); feather = np.clip((a[..., 2] - a[..., 0] - 10) / 46., 0, 1); reg = poly([((x - ox) * 2, (y - oy) * 2) for x, y in [(1219, 78), (1300, 120), (1344, 146), (1392, 182), (1428, 196), (1433, 188), (1445, 205), (1462, 222), (1466, 250), (1500, 284), (1520, 288), (1562, 300), (1562, 356), (1522, 372), (1512, 420), (1500, 430), (1478, 452), (1445, 492), (1395, 500), (1294, 514), (1294, 500), (1366, 432), (1372, 418), (1402, 396), (1424, 376), (1398, 364), (1350, 352), (1300, 326), (1255, 262), (1225, 180)]], (h, w)); body = poly([((x - ox) * 2, (y - oy) * 2) for x, y in [(1418, 372), (1432, 330), (1470, 262), (1500, 262), (1560, 262), (1560, 515), (1400, 515), (1402, 440)]], (h, w)); br = np.clip((mn - 95) / 70., 0, 1); al = np.maximum(gm.astype(np.float32), feather * np.where(body > .5, br, 1)); al = np.where(body > .5, np.maximum(gm * ((gold | (cv2.dilate(gold.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)).astype(np.float32)), np.clip((a[..., 2] - 128) / 80., 0, 1) * (a[..., 1] > 120)), al) * reg; glow = np.where(gm[..., None] > 0, 0, 1) * feather[..., None]; c = a.copy(); ft = (gm == 0); base = np.array([70, 190, 255.]); c[ft] = np.clip(c[ft] * .75 + base * .30 + (feather[ft][:, None]) * np.array([-40, 10, 20.]), 0, 255); return c, cv2.GaussianBlur(al.astype(np.float32), (0, 0), .8)
wc, wa = wing(); wc = bleed(wc, np.where(wa > .15, 1., 0).astype(np.float32), 8); WR = {}
def cut(name, x0, y0, x1, y1, fn=None):
    ox, oy = OR['W']; a, b, c, d = int((y0 - oy) * 2), int((y1 - oy) * 2), int((x0 - ox) * 2), int((x1 - ox) * 2); i, q = wc[a:b, c:d], wa[a:b, c:d].copy(); yy, xx = np.mgrid[a:a + q.shape[0], c:c + q.shape[1]] / 2.
    if fn: q *= fn(xx + ox, yy + oy).astype(np.float32)
    WR[name] = dict(uv=uvr(at.add(i, q)), box=[x0, y0, x1, y1])
cut('up', 1218, 82, 1548, 374, lambda x, y: ((x - 1520.5) ** 2 + (y - 328) ** 2) > 40 ** 2); cut('dn', 1300, 364, 1530, 512)
for n, (cx, cy, r) in dict(g0=(1520.5, 328, 40), g1=(1407, 257, 43), g2=(1449, 309, 29)).items(): cut(n, cx - r, cy - r, cx + r, cy + r, lambda x, y: ((x - cx) ** 2 + (y - cy) ** 2) < r * r)
info = dict(cloth=[uvr(r0), uvr(r1)], wing=WR, rig=dict(ax=(526 - 429.5) * K * 1.16, ay=.42 - (302 - 243) * TY, ue=.28, fe=.29))
os.makedirs(OUT, exist_ok=True); im = Image.fromarray(np.dstack([np.clip(at.c, 0, 255), np.clip(at.a, 0, 1) * 255]).astype(np.uint8), 'RGBA'); im.save(os.path.join(OUT, 'b24.webp'), quality=90, method=6, exact=True); hd = dict(parts=[], info=info); body = b''; tri = 0
for kx in P:
    v, nn, uv, f = P[kx].out(); lo, hi_ = v.min(0), v.max(0); hd['parts'].append(dict(k=kx, n=len(v), t=len(f), lo=lo.tolist(), sz=(hi_ - lo).tolist())); tri += len(f); body += np.round((v - lo) / np.maximum(hi_ - lo, 1e-9) * 65535).astype('<u2').tobytes() + np.round(nn * 32767).astype('<i2').tobytes() + np.round(np.clip(uv, 0, 1) * 65535).astype('<u2').tobytes() + f.astype('<u2').tobytes()
j = json.dumps(hd).encode(); j += b' ' * ((4 - len(j) % 4) % 4); open(os.path.join(OUT, 'b24.bin'), 'wb').write(struct.pack('<I', len(j)) + j + body); print('b24 三角形', tri, '檔案', len(j) + len(body), os.path.getsize(os.path.join(OUT, 'b24.webp')), '貼圖用到', at.y + at.h, {k: [round(float(z), 3) for z in np.ptp(np.array(P[k].v), 0)] for k in P}, info['rig'])
