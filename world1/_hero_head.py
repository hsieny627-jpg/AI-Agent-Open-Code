# 主角的頭：照老師的三面圖（正面、側面、背面）做成 3D（臉、耳朵、頭髮一片一片）。_hero_rig.py 會用。
# 座標跟 _hero_rig.py 一樣：X ＝ 正面圖往右（角色的左邊）、Y ＝ 往下、Z ＝ 往前；單位 ＝ 原圖的像素
# 圖：hF.png hS.png hB.png ＝ 頭的三張圖放大到一個單位 8 個像素（左上角在 ORG）
import os, numpy as np, cv2
from PIL import Image, ImageDraw
ORG = dict(F=(327.5, 75.), S=(885., 75.), B=(1470., 75.)); PX = 8.; CX = dict(F=429.5, S=985., B=1573.); CF = 429.1
def tab(*L): a = np.array(L, float); return lambda t: np.interp(t, a[:, 0], a[:, 1])
sm = lambda a, b, x: (lambda q: q * q * (3 - 2 * q))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
def poly(P, org, sh, bl=0, z=PX):
    ss = 3; m = Image.new('L', (sh[1] * ss, sh[0] * ss), 0); ImageDraw.Draw(m).polygon([((x - org[0]) * z * ss, (y - org[1]) * z * ss) for x, y in P], fill=255); m = cv2.resize(np.asarray(m).astype(np.float32) / 255, (sh[1], sh[0]), interpolation=cv2.INTER_AREA); return cv2.GaussianBlur(m, (0, 0), bl) if bl else m
def spl(P, n=14, close=False):  # 幾個點 ➜ 平滑的曲線
    P = np.array(P, float); Q = np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]); o = []
    for i in range(1, len(Q) - 2):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; a, b, c, d = Q[i - 1:i + 3]; o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.concatenate(o + [P[-1:]])
def GB(a, s):  # 大範圍的模糊：先縮小再做（快很多）
    k = max(1, int(s / 4)); h, w = a.shape[:2]
    if k < 2: return cv2.GaussianBlur(a, (0, 0), s)
    q = cv2.resize(a, (max(2, w // k), max(2, h // k)), interpolation=cv2.INTER_AREA); return cv2.resize(cv2.GaussianBlur(q, (0, 0), s / k, borderType=cv2.BORDER_REPLICATE), (w, h), interpolation=cv2.INTER_LINEAR)
def fillup(c, ok, S=(2, 4, 8, 16, 32, 64, 128, 200)):  # 沒有的地方：用旁邊的顏色慢慢補
    o = c * ok[..., None]; w = ok.astype(np.float32).copy()
    for s in S:
        cb = GB(c * ok[..., None], s); wb = GB(ok.astype(np.float32), s); f = (w < .5) & (wb > .03); o[f] = cb[f] / wb[f][:, None]; w[f] = 1
    f = w < .5; o[f] = (c * ok[..., None]).sum((0, 1)) / max(ok.sum(), 1); return o
def bg(a):  # 背景（淺灰）➜ 0
    mn, mx = a.min(2), a.max(2); b = ((mn > 190) & (mx - mn < 20)).astype(np.uint8); h, w = b.shape; m = np.zeros((h + 2, w + 2), np.uint8); q = b.copy()
    for x, y in [(x, y) for x in range(4, w, 60) for y in (4,)] + [(x, y) for y in range(4, h, 60) for x in (4, w - 5)]:
        if q[y, x] == 1: cv2.floodFill(q, m, (x, y), 2)
    return (q != 2).astype(np.float32)
# ── 頭髮外面的形狀：左右多寬、前面、後面到哪裡（照三張圖量）──
W_ = tab((91.5, 0), (93, 11), (95, 18), (98, 26.5), (102, 34.6), (106, 39.8), (110, 44), (114, 47.4), (118, 50.6), (122, 53.4), (126, 55.6), (130, 57.6), (134, 59.2), (138, 60.4), (142, 61.2), (146, 61.8), (150, 62.4), (154, 63.1), (158, 63.8), (162, 64.3), (166, 64.5), (170, 64), (174, 62.8), (178, 61), (182, 59.4), (186, 58.4), (190, 57.6), (194, 56), (198, 53.4), (202, 49.4), (206, 45), (210, 40.6), (216, 36), (222, 33))
F_ = tab((91.5, -4), (93, 9), (95, 18), (98, 29.5), (102, 38.6), (106, 45.2), (110, 50), (114, 54.1), (118, 57.8), (122, 61), (126, 63.8), (130, 65.8), (138, 68), (146, 69), (154, 68.6), (162, 67.6), (170, 65.6), (180, 61.6), (190, 57), (196, 54), (222, 46))
B_ = tab((91.5, -4), (93, -13), (95, -18.5), (98, -25), (102, -33.1), (106, -40), (110, -45.2), (114, -49.2), (118, -52.4), (122, -55.2), (126, -57.6), (130, -59.4), (138, -61), (146, -63.2), (150, -64.4), (158, -66), (166, -66.4), (172, -65), (178, -63.2), (186, -61.4), (190, -60), (194, -57.4), (198, -53.6), (202, -50.4), (210, -47.4), (222, -43))
ZS = -2.; E_ = 2.2
# ── 臉：左右多寬、額頭鼻子嘴巴下巴的前面、下巴的線 ──
FW = tab((96, 18), (105, 28), (115, 33.5), (130, 37), (150, 38.8), (165, 39.2), (180, 39), (190, 38.2), (200, 35.8), (206, 33.8), (214, 31), (222, 27), (226, 24.8), (229, 22.5), (232.5, 19), (235.5, 15.5), (238, 12), (240.3, 8.2), (242, 4.8), (243, 1.8))
FF = tab((96, 8), (105, 24), (115, 35), (130, 44), (140, 47.6), (150, 50), (160, 51.4), (170, 51.8), (178, 51), (186, 49.2), (195, 48.6), (205, 48.6), (212, 49.2), (217.5, 48.8), (221, 46.4), (223, 45.4), (226, 45.4), (230, 42.4), (235, 41.4), (239.5, 40), (242, 37), (243, 34.5))
FJ = tab((96, -30), (120, -20), (150, -10), (185, -8), (203, -6.5), (212, -4), (219, .5), (225, 6.5), (230, 12.5), (236, 22), (239, 28), (242, 34), (243, 35.8))
FE = tab((96, 2.2), (120, 2.6), (150, 3.), (172, 3.6), (190, 3.6), (205, 3.1), (215, 2.8), (225, 2.5), (235, 2.25), (243, 2.))
NZ = tab((182, 0), (187, 1.0), (192, 2.8), (197, 5.4), (201.5, 8.0), (204.5, 9.2), (207, 8.4), (210, 4.6), (212.6, .8), (215, 0)); NW = tab((185, 3.0), (195, 3.4), (204, 4.4), (209, 5.0), (214, 5.2))
def faceZ(X, y, nose=1):
    s = np.clip(np.abs(X) / np.maximum(FW(y), .1), 0, 1); e = FE(y); z = FJ(y) + (FF(y) - FJ(y)) * np.maximum(1 - s ** e, 0) ** (1 / e); z = z - 1.3 * np.exp(-((np.abs(X) - 21.5) / 10.) ** 2 - ((y - 184) / 6.) ** 2) * nose; return z + nose * NZ(y) * np.exp(-(np.abs(X) / NW(y)) ** 2.1)
def shellZ(X, y, back=0):
    s = np.abs(X) / np.maximum(W_(y), .1); q = np.maximum(1 - np.minimum(s, 1) ** E_, 0) ** (1 / E_); r = np.maximum(s - .985, 0) * np.maximum(W_(y), .1); return (ZS + (B_(y) - ZS) * q + r * .35) if back else (ZS + (F_(y) - ZS) * q - r * .35)
def shellX(Z, y):
    d = np.where(Z > ZS, F_(y) - ZS, ZS - B_(y)); s = np.abs(Z - ZS) / np.maximum(d, .1); q = np.maximum(1 - np.minimum(s, 1) ** E_, 0) ** (1 / E_); r = np.maximum(s - .985, 0) * np.maximum(d, .1); return W_(y) * q - r * .2

# ── 剪頭髮：每一張圖裡「皮膚、眼睛、耳朵、衣領」的地方自己找（看顏色），眼睛和衣領用幾個點圍起來 ──
SY = lambda P: [(x, 185 + (y - 184) / .938) for x, y in P]  # 側面圖的頭上下拉長過（跟正面一樣高）
EYE_F = [[(435.4, 180.6), (436, 177.6), (444, 172.8), (452, 170.4), (462.2, 169.4), (465.2, 175), (466.8, 181), (463.6, 187), (460.8, 191.6), (452, 192), (442, 191.6), (436.6, 187)], [(399.4, 170), (408, 170.8), (415, 173.6), (417.2, 177.2), (420.4, 184), (422.2, 188), (414, 191.6), (403, 192), (398, 189), (393.4, 183), (394.2, 180), (398, 175.4)]]
EYE_S = [SY([(938.2, 176), (938.4, 172), (948, 166.6), (961, 165.4), (966.4, 174.4), (964.4, 183), (957, 188.4), (949.4, 190.4), (944, 186), (939, 181)])]
OFF_F = [[(350, 246), (378, 221), (394, 215), (396, 208), (401, 206.4), (459, 206.4), (463.6, 208), (466, 215), (482, 221), (508, 246), (515, 262), (340, 262)]]; OFF_S = [SY([(1048, 214.4), (1030, 216.6), (1015, 222.4), (1000, 230.4), (985, 239.4), (965, 238), (940, 262), (1060, 262)])]
EAR = SY([(996, 183), (997.4, 178.8), (1000, 175), (1003.4, 172.4), (1006.6, 173.4), (1009.6, 178), (1010.9, 183), (1010.4, 189), (1007.2, 195.6), (1002.6, 201), (1000, 203.6), (996, 204), (993, 204.6), (992.4, 200), (994.4, 194), (995.8, 188)])
AH_F = [(419, 83), (432, 82.6), (445, 87.6), (451.2, 97), (451.6, 103), (448, 111), (445, 108.4), (441.6, 99.6), (437, 93.6), (429, 88.4), (419, 85.4)]; AH_S = SY([(949, 87.4), (962, 86.2), (974, 89), (980.8, 95.6), (980.2, 99), (974.6, 109), (972.8, 102), (970, 97), (965, 92.6), (957, 89.8), (949, 89)]); AH_B = [(1552, 102), (1551.4, 96), (1556, 89.6), (1566, 84.8), (1583, 82.6), (1583, 85), (1572, 88.6), (1564, 94), (1561, 100), (1558, 109)]
def window(a, eyes, off, o):  # 臉、耳朵、脖子、衣領 ➜ 1
    sh = a.shape[:2]; r, g, b = a[..., 0], a[..., 1], a[..., 2]; sk = ((r - b > 12) & (r > 104) & (g > 62)).astype(np.uint8); sk = cv2.morphologyEx(sk, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); n, lb, st, _ = cv2.connectedComponentsWithStats(sk); sk = np.isin(lb, [i for i in range(1, n) if st[i, 4] > 260]).astype(np.uint8); e = np.zeros(sh, np.float32)
    for q in eyes: e = np.maximum(e, poly(q, o, sh))
    m = np.maximum(sk, (e > .5).astype(np.uint8)); inv = 1 - m; n, lb, st, _ = cv2.connectedComponentsWithStats(inv, connectivity=4)  # 被皮膚包起來的小洞（鼻子、嘴巴、耳朵裡面的線）
    m = np.maximum(m, np.isin(lb, [i for i in range(1, n) if st[i, 4] < 9000]).astype(np.uint8)); m = m.astype(np.float32)
    for q in off: m = np.maximum(m, poly(q, o, sh))
    return cv2.GaussianBlur(m, (0, 0), .7)
def crop(a, org, x0, y0, x1, y1, z):  # 從放大圖拿一塊，縮放成一個單位 z 個像素
    w, h = int(round((x1 - x0) * z)), int(round((y1 - y0) * z)); X = (x0 + (np.arange(w) + .5) / z - org[0]) * PX - .5; Y = (y0 + (np.arange(h) + .5) / z - org[1]) * PX - .5; X, Y = np.meshgrid(X.astype(np.float32), Y.astype(np.float32)); return cv2.remap(a, X, Y, cv2.INTER_LINEAR if z >= PX * .7 else cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
class Pic:
    def __init__(s, d):
        s.im = {k: np.asarray(Image.open(os.path.join(d, 'h%s.png' % k)).convert('RGB')).astype(np.float32) for k in 'FSB'}; s.fg = {k: bg(v) for k, v in s.im.items()}; s.hair = {}
        for k in 'FSB':
            a = s.im[k]; sh = a.shape[:2]; o = ORG[k]; m = s.fg[k].copy(); pl = lambda P, bl=0: poly(P, o, sh, bl)
            if k == 'F': s.win = {'F': window(a, EYE_F, OFF_F, o)}; m *= 1 - s.win['F']; m *= 1 - pl(AH_F)
            elif k == 'S': s.win['S'] = window(a, EYE_S, OFF_S, o); m *= 1 - np.maximum(s.win['S'], pl(EAR)); m *= 1 - pl(AH_S)
            else:
                yy = np.arange(sh[0])[:, None] / PX + o[1]; xx = np.arange(sh[1])[None] / PX + o[0]; col = 211.6 + ((xx - 1573) / 34.) ** 2 * 5; m *= (yy < col); sk = cv2.dilate(((a[..., 0] - a[..., 2] > 14) & (a[..., 0] > 100)).astype(np.uint8), np.ones((5, 5), np.uint8)); m *= 1 - np.where((yy > 176), sk, 0); m *= 1 - pl(AH_B)
            n, lb, st, _ = cv2.connectedComponentsWithStats((m > .5).astype(np.uint8)); big = 1 + int(np.argmax(st[1:, 4])); m = np.minimum(m, cv2.dilate((lb == big).astype(np.uint8), np.ones((5, 5), np.uint8))); s.hair[k] = m.astype(np.float32)
            if k == 'F': s.ah = s.fg[k] * poly([(405, 76), (446, 80), (456, 92), (455, 104), (448.6, 112), (444, 110), (441, 100.6), (436, 94.6), (428, 89.6), (416, 87), (405, 86)], o, sh)
            # 顏色：只用頭髮裡面的（白邊、皮膚都不要），其他地方用旁邊的頭髮補
            bright = (a.min(2) > 176).astype(np.uint8); ok = cv2.erode((m > .6).astype(np.uint8), np.ones((5, 5), np.uint8)) * (1 - cv2.dilate(bright, np.ones((3, 3), np.uint8))) * (1 - (a[..., 0] > a[..., 2] + 22)); ok = np.maximum(ok, ((m > .6) & (a.max(2) < 70)).astype(np.uint8)); s.im['h' + k] = fillup(a, ok.astype(np.float32), (1.5, 3, 6, 12, 30, 80, 200))
            if k == 'F': ok2 = cv2.erode((s.ah > .6).astype(np.uint8), np.ones((4, 4), np.uint8)) * (1 - cv2.dilate(bright, np.ones((3, 3), np.uint8))); s.im['ah'] = fillup(a, ok2.astype(np.float32), (1.5, 3, 8, 30))
    def tex(s, k, x0, y0, x1, y1, z): c = crop(s.im['h' + k], ORG[k], x0, y0, x1, y1, z); a = crop(s.hair[k], ORG[k], x0, y0, x1, y1, z); return np.clip(c, 0, 255), np.clip(a, 0, 1)

# ── 臉的圖：乾淨的皮膚 ＋ 老師圖裡的眼睛、鼻子、嘴巴 ＋ 眉毛 ──
FX0, FX1, FY0, FY1 = -46., 46., 116., 246.
def face_tex(P, z):  # 看得到的地方 ＝ 老師的圖一模一樣；被頭髮蓋住的地方 ＝ 乾淨的皮膚（眉毛接著畫完）
    a = P.im['F']; o = ORG['F']; sh = a.shape[:2]; win = P.win['F']; yy = np.arange(FY0, 243.2, .5); w_ = FW(yy) - 1.9; jaw = poly(np.concatenate([np.stack([CF + w_, yy - .7], 1), np.stack([CF - w_, yy - .7], 1)[::-1]]), o, sh); mo = poly([(413, 217.2), (446, 217.2), (447, 224), (438, 229.4), (423, 229.4), (412, 224)], o, sh, 3); feat = sum(poly(q, o, sh) for q in EYE_F) + poly([(422, 189), (431, 189), (434.6, 209), (433.6, 212.4), (427, 212.6), (421.6, 205)], o, sh) + (mo > .02)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; light = (r - b > 14) & (r > 236) & (g > 196); ok = cv2.erode((light * (win > .9) * (jaw > .9) * (feat < .1)).astype(np.uint8), np.ones((9, 9), np.uint8)); base = fillup(a, ok.astype(np.float32), (6, 12, 24, 48, 90, 160, 300)); base = GB(base, 9); tone = np.median(a[ok > 0], 0); base = base * .5 + tone * .5; im = base
    Yg, Xg = np.mgrid[0:sh[0], 0:sh[1]]; Xg = Xg / PX + o[0] - CF; Yg = Yg / PX + o[1]; lay = lambda im, col, al: im * (1 - al[..., None]) + im * np.array(col, np.float32) * al[..., None]
    im = lay(im, (.95, .80, .77), sm(.80, 1.02, np.abs(Xg) / np.maximum(FW(Yg), 1)) * .45 * sm(150, 185, Yg)); shd = GB(np.clip(P.hair['F'], 0, 1), 14) * (Yg < 203); im = lay(im, (.93, .78, .77), np.clip(shd * 1.1, 0, .85))  # 頭髮的影子
    for up, dn in (([(436, 178.4), (444, 174.2), (452, 171.9), (461.6, 170.7), (469, 171.6), (475, 174.8)], [(475, 174.8), (468, 173.6), (462, 173.2), (455, 175), (447, 178.4), (437, 180)]), ([(384.6, 175.4), (391, 172.2), (400, 171.0), (407, 171.8), (413, 174), (421.6, 179.6)], [(421.6, 179.6), (412, 177), (407, 174.6), (400, 173.4), (392, 173.8), (384.6, 175.4)])): m_ = poly(np.concatenate([spl(up), spl(dn)]), o, sh, .8); im = im * (1 - m_[..., None]) + np.array([30, 30, 38], np.float32) * m_[..., None]
    fe = sum(poly(q, o, sh) for q in EYE_F) + poly([(421, 188), (432, 188), (435.6, 213), (420.6, 213)], o, sh); vis = ((win > .6) & ((fe > .5) | ((r - b > 12) & (r > 176)))).astype(np.uint8); vis = cv2.erode(vis, np.ones((3, 3), np.uint8)) * (jaw > .5); vis = cv2.GaussianBlur(vis.astype(np.float32), (0, 0), 1.1) * (1 - mo); im = im * (1 - vis[..., None]) + a * vis[..., None]
    im = crop(np.clip(im, 0, 255).astype(np.float32), o, CF + FX0, FY0, CF + FX1, FY1, z); H, W = im.shape[:2]; Y, X = np.mgrid[0:H, 0:W]; X = FX0 + (X + .5) / z; Y = FY0 + (Y + .5) / z
    fy = np.arange(FY0, FY1, .5); sl = np.abs(np.gradient(FW(fy), fy)); dj = (FW(Y) - np.abs(X)) / np.sqrt(1 + np.interp(Y, fy, cv2.GaussianBlur(sl.reshape(1, -1).astype(np.float32), (0, 0), 3).ravel()) ** 2); dj = np.minimum(dj, (243.1 - Y) * .9); jl = sm(1.0, .5, dj) * sm(226, 234, Y); im = im * (1 - jl[..., None] * .7) + np.array([96, 52, 56], np.float32) * jl[..., None] * .7
    return np.clip(im, 0, 255)

MX0, MX1, MY0, MY1 = -18., 18., 209.5, 231.5
def mouth(P, i, z=10):  # 回傳顏色和透明
    w, h = int((MX1 - MX0) * z), int((MY1 - MY0) * z); ss = 3; ff = lambda Q: poly(Q, (MX0, MY0), (h, w), 0, z); C = np.zeros((h, w, 3), np.float32) + np.array([30, 16, 22], np.float32); A = np.zeros((h, w), np.float32)
    def line(Q, t): m = np.zeros((h * ss, w * ss), np.uint8); q = np.round((np.array(Q) - (MX0, MY0)) * z * ss * 16).astype(np.int32); cv2.polylines(m, [q.reshape(-1, 1, 2)], False, 255, int(t * z * ss), cv2.LINE_AA, 4); return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    if i == 0: a = crop(P.im['F'], ORG['F'], CF + MX0, MY0, CF + MX1, MY1, z); L = a.mean(2); A = np.clip((212 - L) / 70., 0, 1) * poly([(-14.6, 218.2), (15.6, 218.2), (15.8, 223.4), (6, 228), (-5, 228), (-14.8, 223.4)], (MX0, MY0), (h, w), 3, z); return np.zeros_like(C) + np.array([96, 34, 40], np.float32), A
    up, lo = {1: ([(-12.4, 217.4), (-7.6, 219.3), (.4, 220.1), (8.4, 219.1), (13.2, 217.0)], [(13.2, 217.0), (10.8, 222.2), (5.6, 226.2), (.4, 227.2), (-4.8, 226.3), (-10.0, 222.4), (-12.4, 217.4)]), 2: ([(-8.4, 216.6), (-4.4, 215.3), (.4, 215.0), (5.2, 215.3), (9.2, 216.4)], [(9.2, 216.4), (9.6, 221), (6.8, 226.8), (.4, 229.0), (-6., 226.9), (-8.8, 221), (-8.4, 216.6)]), 3: ([(-10.4, 217.9), (-5, 218.9), (.4, 219.2), (6, 218.8), (11.2, 217.5)], [(11.2, 217.5), (10.6, 221.4), (6, 223.9), (.4, 224.3), (-5, 224.0), (-9.6, 221.8), (-10.4, 217.9)])}[i]; u, l = spl(up), spl(lo); ins = ff(np.concatenate([u, l])); Y, X = np.mgrid[0:h, 0:w]; X = MX0 + (X + .5) / z; Y = MY0 + (Y + .5) / z; uy = np.interp(X, u[:, 0], u[:, 1]); mixc = lambda C, c, a: C * (1 - a[..., None]) + np.array(c, np.float32) * a[..., None]
    C = mixc(C, (104, 34, 42), ins); tg = np.clip((1 - np.hypot((X - .4) / 6.4, (Y - (228.6 if i == 1 else 230.4)) / (3.9 if i == 1 else 5.0))) * 12, 0, 1) * ins * (i < 3); C = mixc(C, (224, 116, 112), tg); th = np.clip((uy + (2.5 if i == 1 else 2.2 if i == 2 else 9) - Y) * z * .8, 0, 1) * ins * np.clip((12.2 - np.abs(X - .4)) * 2, 0, 1); C = mixc(C, (252, 248, 244), th)
    if i == 3: C = mixc(C, (120, 84, 92), line([(-9.6, 220.6), (-4, 221.5), (.4, 221.7), (5, 221.4), (10.4, 220.2)], .34) * .9)
    o_ = np.maximum(line(u, .72), line(l, .5)); C = mixc(C, (30, 16, 22), o_); return C, np.clip(np.maximum(ins, o_), 0, 1)
# ── 組成一顆頭 ──
def _wall(P): Q = np.concatenate([P[1:], P[-1:]]); return Q - P
class Out:
    def __init__(s): s.P, s.U, s.F, s.X, s.n = [], [], [], [], 0
    def add(s, P, U, F, X=None): P = np.asarray(P, float).reshape(-1, 3); s.P.append(P); s.U.append(np.asarray(U, float).reshape(-1, 2)); s.F.append(np.asarray(F).reshape(-1, 3) + s.n); s.X.append(np.zeros((len(P), 2)) if X is None else np.asarray(X, float).reshape(-1, 2)); s.n += len(P)
    def grid(s, P, U, X=None, keep=None, flip=False):
        r, c = P.shape[:2]; i = np.arange(r * c).reshape(r, c); a, d, e, g = i[:-1, :-1], i[:-1, 1:], i[1:, :-1], i[1:, 1:]; k = np.ones(a.shape, bool) if keep is None else keep; a, d, e, g = a[k], d[k], e[k], g[k]; F = np.concatenate([np.stack([a, e, d], 1), np.stack([d, e, g], 1)]); F = F[:, ::-1] if flip else F; u, inv = np.unique(F, return_inverse=True); s.add(P.reshape(-1, 3)[u], U.reshape(-1, 2)[u], inv.reshape(-1, 3), None if X is None else X.reshape(-1, 2)[u])
    def get(s): return np.concatenate(s.P), np.concatenate(s.U), np.concatenate(s.F), np.concatenate(s.X)
def normals(P, F, w=4000):  # 同一個位置的點一起算（接縫看不出來）
    fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); _, i = np.unique(np.round(P * w).astype(np.int64), axis=0, return_inverse=True); i = i.ravel(); N = np.zeros((i.max() + 1, 3))
    for k in range(3): np.add.at(N, i[F[:, k]], fn)
    N = N[i]; return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
# ── 頭髮：一整圈（正面、側面、背面三張圖貼在同一個曲面上，慢慢換過去，沒有接縫）──
FH = tab((91.5, 0), (140, 0), (150, .10), (158, .42), (168, .84), (176, 1), (222, 1)); FL = tab((140, 60), (168, 51), (180, 47.5), (206, 47.5), (222, 40))  # 兩邊的鬢角貼著臉
def ring(th, y):  # 轉到哪個方向、多高 ➜ 頭髮曲面上的位置
    s, c = np.sin(th), np.cos(th); D = np.where(c > 0, F_(y) * (1 - FH(y)) + FL(y) * FH(y) - ZS, ZS - B_(y)); r = (np.abs(s / np.maximum(W_(y), .1)) ** E_ + np.abs(c / np.maximum(D, .1)) ** E_) ** (-1 / E_); X, Z = r * s, ZS + r * c; q = (y > 140) & (c > 0) & (np.abs(X) < FW(y)); return X, np.where(q, np.maximum(Z, faceZ(np.clip(X, -FW(y) * .99, FW(y) * .99), y, 0) + 4.6), Z)
BANG = [(406.4, 157), (451.6, 144.6), (449.6, 147.8), (447, 153), (444.6, 158), (441.4, 164), (438, 170), (434.2, 176), (432.4, 179.6), (432.6, 183.6), (434.6, 189), (437.8, 196), (440, 201), (414, 201), (417.8, 196), (421.6, 191), (423.4, 188.4), (421, 184), (417.6, 178), (414.4, 172), (412, 166), (410.2, 160)]
BX = tab((130, 0), (150, 0), (165, -3), (175, -3.6), (185, -2.1), (196, -1.2)); BW = tab((130, 30), (150, 20), (165, 15.5), (175, 11.5), (185, 10.5), (196, 11)); BD = tab((130, 0), (140, 1), (150, 5), (165, 11), (185, 13), (200, 12))
def bangZ(X, y): return shellZ(X, y) + .9 * sm(138, 146, y) - BD(y) * np.clip(np.abs(X - BX(y)) / BW(y), 0, 1.3) ** 2
class Baker:
    def __init__(s, P): s.P = P
    def look(s, k, x, y):  # 某張圖上的顏色和透明（x、y ＝ 圖的像素）
        o = ORG[k]; mx, my = ((x - o[0]) * PX - .5).astype(np.float32), ((y - o[1]) * PX - .5).astype(np.float32); return cv2.remap(s.lo[k], mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE), cv2.remap(s.al[k], mx, my, cv2.INTER_LINEAR, borderValue=0)
    def ring(s, zx, y0, y1, zy):  # 一整圈的貼圖
        w, h = int(zx), int((y1 - y0) * zy); th = ((np.arange(w) + .5) / w * 2 - 1) * np.pi; y = y0 + (np.arange(h) + .5) / zy; T, Y = np.meshgrid(th, y); X, Z = ring(T, Y); a = np.degrees(np.abs(T)); P = s.P; s.lo = {k: cv2.GaussianBlur(P.im['h' + k], (0, 0), 1.0) for k in 'FSB'}; o = ORG['F']; bm = 1 - poly(BANG, o, P.hair['F'].shape); s.al = dict(P.hair); s.al['F'] = P.hair['F'] * bm
        # 外框的黑線不要貼到曲面上：靠近圖的邊緣就往裡面一點拿
        lim = lambda v, m: np.sign(v) * np.minimum(np.abs(v), m); up = sm(150, 128, Y); xf = lim(X, W_(Y) - 3.2 - 1.5 * up); kt = sm(107, 98, Y); tp = lambda y_, a_: y_ * (1 - kt) + a_ * kt; kx = lambda f, a_: 1 + kt * (np.clip(f(a_) / np.maximum(f(Y), 1) * .86, .8, 3) - 1); cF, aF = s.look('F', CF + xf * kx(W_, 105.), tp(Y, 105.)); warp = 1 - .45 * sm(126, 158, Y) * (Z > 0); zs_ = Z * warp; zz = np.clip(zs_, B_(Y) + 3.4, F_(Y) - 4); cS, aS = s.look('S', CX['S'] - zz * kx(lambda v: F_(v) - B_(v), 105.), tp(Y, 105.)); cB, aB = s.look('B', CX['B'] - lim(X, W_(Y) - 3.4) * kx(W_, 105.), tp(Y, 105.))
        jit = 5 * np.sin(Y * .21) + 3.5 * np.sin(Y * .47 + 1); f1 = np.interp(Y, [100, 136, 148, 174, 186, 200], [44, 50, 64, 64, 58, 56]); bw = 2.6 + 5 * sm(136, 116, Y); wF = 1 - sm(f1 - bw, f1 + bw, a + jit * .5); wB = sm(130.5 - bw * 1.4, 130.5 + bw * 1.4, a + jit); wS = np.clip(1 - wF - wB, 0, 1); col = cF * wF[..., None] + cS * wS[..., None] + cB * wB[..., None]; al = aF * wF + aS * wS + aB * wB
        al = np.where(Y < 140, 1, al)
        n_, lb, st, _ = cv2.connectedComponentsWithStats((al < .5).astype(np.uint8)); small = np.isin(lb, [i for i in range(1, n_) if st[i, 4] < 1500]); al = np.where(cv2.dilate(small.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0, 1, al)
        # 後面的髮尾：一束一束、有長有短，尾巴尖尖的（圖上被衣領擋住的地方補完）
        sx, sy = w / 360., zy; ink = np.zeros((h, w), np.float32); add_ = np.zeros((h, w), np.float32); rg_ = np.random.default_rng(5); al = np.where((np.abs(T) > np.radians(122)) & (Y > 203), 0, al)
        for i_, c_ in enumerate(np.arange(-63, 64, 10.5)):
            c0 = c_ + rg_.uniform(-2.5, 2.5); hw = rg_.uniform(7.5, 11); tip = rg_.uniform(208, 220.5) - (4 if abs(c0) > 50 else 0); bend = rg_.uniform(-7, 7); L_ = spl([(c0 - hw, 188), (c0 - hw * .95, 199), (c0 - hw * .45 + bend * .4, (tip + 203) / 2 + 2), (c0 + bend, tip)]); R2 = spl([(c0 + bend, tip), (c0 + hw * .5 + bend * .4, (tip + 203) / 2 + 1), (c0 + hw * .95, 199), (c0 + hw, 188)]); Q = np.concatenate([L_, R2])
            for wrap in (0,): xy = [(((180 + q[0]) % 360) * sx, (q[1] - y0) * sy) for q in Q + np.array([180, 0])]; xs_ = np.array([q[0] for q in xy]); xy = [(x_ if abs(x_ - np.median(xs_)) < w / 2 else x_ - np.sign(x_ - np.median(xs_)) * w, y_) for x_, y_ in xy]
            for off in (-w, 0, w): m_ = poly([(a_ + off, b_) for a_, b_ in xy], (0, 0), (h, w), 0, 1.); ed = np.clip(m_ - cv2.erode(m_, np.ones((5, 5), np.uint8)), 0, 1); ink = np.maximum(ink * (1 - (m_ > .5) * (Y > 196)), ed * sm(196, 204, Y)); add_ = np.maximum(add_, m_)
        dk = (np.abs(T) > np.radians(112)) * sm(176, 206, Y); al = np.maximum(al, add_ * (Y > 186)); low = np.array([66, 70, 100], np.float32); col = np.where(((Y > 198) & (np.abs(T) > np.radians(116)))[..., None], col * (1 - sm(198, 206, Y)[..., None]) + low * (1.04 - .18 * sm(204, 220, Y)[..., None]) * sm(198, 206, Y)[..., None], col); col = col * (1 - ink[..., None] * .82) + np.array([16, 16, 28], np.float32) * ink[..., None] * .82; return np.clip(col, 0, 255), np.clip(al, 0, 1)
def strand(w=96, h=320):  # 一束頭髮的圖：上深下更深、細細的髮絲，兩邊有黑線（照老師圖的顏色）
    x = np.linspace(-1, 1, w)[None]; y = np.linspace(0, 1, h)[:, None]; c = lambda *v: np.array(v, np.float32); k = sm(.15, 1, y)[..., None]; im = np.repeat(c(80, 94, 124) * (1 - k) + c(58, 62, 94) * k, w, 1); im = im * (1.06 - .24 * sm(-.6, 1, x))[..., None]
    for u, a in ((-.45, .5), (.10, .7), (.55, .5)): d = np.abs(x - u * (1 - .5 * y)); q = (np.clip(1 - d / .04, 0, 1) * a * sm(.1, .4, y))[..., None]; im = im * (1 - q) + c(24, 26, 42) * q
    e = sm(.80, .97, np.abs(x))[..., None] * .85; return np.clip(im * (1 - e) + c(16, 16, 28) * e, 0, 255)
def tuft(O, uvr, uv, path, w, side, th=.42, n=11, flow_=(0, 1), ph=0., k=8):  # 一束立體的頭髮：path ＝ 從根到尾；side ＝ 寬的方向
    C = spl(path, 12); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]); t = np.linspace(0, 1, n); C = np.stack([np.interp(t * d[-1], d, C[:, j]) for j in range(3)], 1); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); S = np.array(side, float)[None] - T * (T @ np.array(side, float))[:, None]; S /= np.linalg.norm(S, axis=1, keepdims=True); N = np.cross(S, T); r = np.interp(t, np.linspace(0, 1, len(w)), w)[:, None]; a = np.linspace(0, 2 * np.pi, k + 1); P = C[:, None] + S[:, None] * (np.cos(a)[None, :, None] * r[..., None]) + N[:, None] * (np.sin(a)[None, :, None] * r[..., None] * th); u = np.abs(((a / np.pi) + 0) % 2 - 1); U, V = uv(uvr, np.repeat(1 - u[None], n, 0), np.repeat(t[:, None], k + 1, 1)); f = flow_[0] + (flow_[1] - flow_[0]) * t ** 1.4; O.grid(P, np.stack([U, V], -1), np.stack([np.repeat(f[:, None], k + 1, 1), np.full((n, k + 1), ph)], -1), flip=True)
def build(P, af_add, uv, z=dict(F=6., S=6., face=7., ear=8.), Wd=1600):
    """P ＝ Pic；af_add(顏色, 透明) ➜ 放進貼圖；uv(塊, u, v)。回傳 {face, hair}（單位 ＝ 原圖的像素）"""
    out = {}
    # 貼圖先全部放好（大的先放）
    y0, y1 = 91.6, 222.; bk = Baker(P); c, al = bk.ring(Wd, y0, y1, 5.6); rr = af_add(c, al, 2); hh, ww = al.shape; di = cv2.dilate(al, np.ones((7, 7), np.uint8))
    bx0, bx1, by0, by1 = 403., 455., 134., 200.; c, alb = P.tex('F', bx0, by0, bx1, by1, z['F']); alb = alb * crop(poly([(400, 120), (460, 120), (451.6, 144.6)] + BANG[2:], ORG['F'], P.im['F'].shape[:2]), ORG['F'], bx0, by0, bx1, by1, z['F']); rb = af_add(c, alb, 2); rs = af_add(strand(), None, 2)
    ft = face_tex(P, z['face']); rf = af_add(ft, None)
    eF = lambda X, Y: np.abs(X - CF) - W_(Y); eS = lambda X, Y: B_(Y) - (CX['S'] - X); FA = {}
    def reg(k, x0, y0, x1, y1, ext, rows, z_=6.):  # rows ＝ 哪幾段有翹出來
        c, al = P.tex(k, x0, y0, x1, y1, z_); XX, YY = np.meshgrid(x0 + (np.arange(al.shape[1]) + .5) / z_, y0 + (np.arange(al.shape[0]) + .5) / z_); e = ext(XX, YY); g = sum(sm(a_, a_ + 6, YY) * (1 - sm(b_ - 5, b_, YY)) for a_, b_ in rows); al = al * np.clip((-1.2 + 34 * g ** 1.3 - e) * 2 + .5, 0, 1) * (e > -8); c = np.maximum(c, np.array([62, 78, 110], np.float32)) if k == 'S' else c; r = (k, af_add(c, al, 2), (x0, y0, x1, y1)); FA[r[1]] = (al, z_); return r
    tone = np.median(ft[int((230 - FY0) * z['face']):int((235 - FY0) * z['face']), ft.shape[1] // 2 - 20:ft.shape[1] // 2 + 20].reshape(-1, 3), 0); out['tone'] = tone; rsw = af_add(np.zeros((24, 24, 3), np.float32) + (tone * np.array([.86, .69, .67])).astype(np.float32), None)
    rL = reg('F', 353., 90., 402., 192., eF, ((89, 107), (121, 140), (160, 184))); rR = reg('F', 466., 130., 507., 194., eF, ((136, 152), (171, 189))); rk = reg('S', 1030., 116., 1065., 204., eS, ((122, 140), (158, 176), (184, 200)))
    ra = (404., 76., 459., 114.); c, ala = crop(P.im['ah'], ORG['F'], *ra, 7.), crop(P.ah, ORG['F'], *ra, 7.); rah = af_add(c, ala, 2)
    mc = [mouth(P, i) for i in range(4)]; rm = af_add(np.concatenate([q[0] for q in mc], 1), np.concatenate([q[1] for q in mc], 1))
    u, v = np.meshgrid(np.linspace(0, 1, 15), np.linspace(0, 1, 9)); X = MX0 + (MX1 - MX0) * u; Yg = MY0 + (MY1 - MY0) * v; X = np.clip(X, -.97 * FW(Yg), .97 * FW(Yg)); U, V = uv(rm, (X - MX0) / (MX1 - MX0) / 4, v); O = Out(); O.grid(np.stack([X, Yg, faceZ(X, Yg) + .45], -1), np.stack([U, V], -1)); out['mouth'] = O.get(); out['mo'] = rm[2] / 4.
    # 臉
    O = Out(); ys = np.concatenate([np.linspace(118, 180, 22)[:-1], np.linspace(180, 216, 25)[:-1], np.linspace(216, 243, 16)]); p = np.linspace(-1, 1, 65); p = p * (.52 + .48 * np.abs(p)) * np.pi / 2; Yg, Pg = np.meshgrid(ys, p, indexing='ij'); sx = np.sin(Pg); X = FW(Yg) * sx; Z = faceZ(X, Yg); e = np.abs(sx) >= .9999; Z = np.where(e, FJ(Yg), Z); U, V = uv(rf, (X - FX0) / (FX1 - FX0), (Yg - FY0) / (FY1 - FY0)); O.grid(np.stack([X, Yg, Z], -1), np.stack([U, V], -1), np.stack([np.ones_like(X), 0 * X], -1))
    # 下巴下面：從下巴的線往脖子收進去（顏色深一點）
    k = ys >= 202; yj = ys[k]; L = np.concatenate([np.stack([-FW(yj), yj, FJ(yj)], 1), np.stack([FW(yj[::-1]), yj[::-1], FJ(yj[::-1])], 1)]); R_ = []
    for t in np.linspace(0, 1, 6): q = L.copy(); q[:, 0] *= 1 - .62 * t; q[:, 2] = L[:, 2] * (1 - .55 * t) - 5 * t; q[:, 1] = L[:, 1] - 7.5 * t * sm(204, 236, L[:, 1]) - 1.2 * np.sin(np.pi * t); R_.append(q)
    R_ = np.stack(R_); U, V = uv(rsw, np.full(R_.shape[:2], .5), np.full(R_.shape[:2], .5)); O.grid(R_, np.stack([U, V], -1), np.zeros(R_.shape[:2] + (2,)), flip=True)
    # 耳朵
    o = ORG['S']; a = P.im['S']; sh = a.shape[:2]; em = poly(EAR, o, sh); ec = fillup(a, cv2.erode((em > .9).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32), (2, 6, 20)); ex0, ey0, ex1, ey1 = 989., 170., 1012.4, 208.; re = af_add(crop(ec, o, ex0, ey0, ex1, ey1, z['ear']), crop(em, o, ex0, ey0, ex1, ey1, z['ear']))
    u, v = np.meshgrid(np.linspace(0, 1, 9), np.linspace(0, 1, 13)); xs = ex0 + (ex1 - ex0) * u; yy = ey0 + (ey1 - ey0) * v; t = (xs - 990.5) / 19.5; EX = 36.2 + 12.5 * np.clip(t, 0, 1.2) ** .8 * (1 - .35 * ((yy - 186) / 17) ** 2); EZ = -4.5 - 17.5 * t; U, V = uv(re, u, v)
    for sg in (1, -1): O.grid(np.stack([EX * sg, yy + 1.5, EZ], -1), np.stack([U, V], -1), np.stack([np.zeros_like(u), np.zeros_like(u)], -1), flip=sg < 0)
    out['face'] = O.get()
    # 頭髮：一整圈
    H = Out(); nt, ny = 121, 58; vy = np.linspace(0, 1, ny) ** 1.25; T, Yv = np.meshgrid(np.linspace(-1, 1, nt), vy); Y = y0 + (y1 - y0) * Yv; X, Z = ring(T * np.pi, Y); keep = np.zeros((ny - 1, nt - 1), bool)
    for i in range(ny - 1):
        a0, a1 = int(vy[i] * hh), max(int(np.ceil(vy[i + 1] * hh)), int(vy[i] * hh) + 1); keep[i] = [di[a0:a1, int(j * ww / (nt - 1)):int((j + 1) * ww / (nt - 1)) + 1].max() > .06 for j in range(nt - 1)]
    U, V = uv(rr, (T + 1) / 2, Yv); ph = lambda T, Y: (T * 1.9 + Y * .011) % 1; fw = np.clip(sm(160, 214, Y) * .55, 0, 1); H.grid(np.stack([X, Y, Z], -1), np.stack([U, V], -1), np.stack([fw, ph(T, Y)], -1), keep)
    # 裡面再一層：左右相反、往裡面一點（看起來厚、有層次）
    sc = np.interp(Y, [91.6, 140, 222], [.985, .93, .90]); T2 = -T; sh_ = .16; U2, V2 = uv(rr, ((-T + sh_ + 1) / 2) % 1, np.clip(Yv * .985, 0, 1)); jump = np.abs(np.diff((((-T + sh_ + 1) / 2) % 1)[0])) > .5; k2 = np.repeat((~jump)[None], ny - 1, 0) & (Y[:-1, :-1] > 128) & ((np.abs(T[:-1, :-1]) > .66) & (np.abs(T[1:, 1:]) > .66)); H.grid(np.stack([X * sc, Y - 1.2, ZS + (Z - ZS) * sc], -1), np.stack([U2, V2], -1), np.stack([fw * .8, (ph(T, Y) + .35) % 1], -1), k2)
    # 中間的瀏海（鼓起來，從旁邊看也有厚度）
    X, Y = np.meshgrid(np.linspace(bx0, bx1, 27), np.linspace(by0, by1, 25)); kp = cv2.resize(cv2.dilate(alb, np.ones((7, 7), np.uint8)), (26, 24), interpolation=cv2.INTER_AREA) > .004; x = X - CF; U, V = uv(rb, (X - bx0) / (bx1 - bx0), (Y - by0) / (by1 - by0)); H.grid(np.stack([x, Y, bangZ(x, Y) - 2.4 * sm(141, 134, Y)], -1), np.stack([U, V], -1), np.stack([sm(156, 200, Y) * .7, (x * .012 + .5) % 1], -1), kp)
    # 翹出來的髮尾：正面圖左右、側面圖後面。照圖剪下來、吹成鼓鼓的（從旁邊看也有厚度），另外轉幾個方向多放幾束
    def flick(r, f, ext, kk, step=1.9, gate=2.):  # ext(X,Y) ➜ 超出曲面多少；f(X,Y,鼓起來多少) ➜ 位置
        (k, rc, (x0, y0_, x1, y1_)) = r; nx, ny_ = int((x1 - x0) / step) + 1, int((y1_ - y0_) / step) + 1; X, Y = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(y0_, y1_, ny_)); A = FA[rc][0]; A = cv2.resize(A.astype(np.float32), (int(round((x1 - x0) * 4)), int(round((y1_ - y0_) * 4))), interpolation=cv2.INTER_AREA); xx = x0 + (np.arange(A.shape[1]) + .5) / 4; yy_ = y0_ + (np.arange(A.shape[0]) + .5) / 4; XX, YY = np.meshgrid(xx, yy_); e = ext(XX, YY)
        m = ((A > .4) & (e > -7)).astype(np.uint8); d = cv2.distanceTransform(cv2.copyMakeBorder(m, 1, 1, 1, 1, cv2.BORDER_CONSTANT), cv2.DIST_L2, 5)[1:-1, 1:-1] / 4; d = np.where(e < 0, np.maximum(d, 3.), d); b = 3.0 * np.sqrt(np.clip((d - .9) / 5.4, 0, 1)); B = cv2.remap(cv2.GaussianBlur(b.astype(np.float32), (0, 0), 3), ((X - x0) * 4 - .5).astype(np.float32), ((Y - y0_) * 4 - .5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); kp = cv2.resize(cv2.dilate(m, np.ones((7, 7), np.uint8)).astype(np.float32), (nx - 1, ny_ - 1), interpolation=cv2.INTER_AREA) > .004; U, V = uv(rc, (X - x0) / (x1 - x0), (Y - y0_) / (y1_ - y0_)); fl = np.stack([np.clip(ext(X, Y) / 18, 0, 1) * .95, (Y * .013 + kk) % 1], -1)
        for sg_ in (1, -1): Q, fp = f(X, Y, B * sg_); H.grid(Q, np.stack([U, V], -1), fl, kp, flip=(sg_ < 0) ^ fp)
    fF = lambda X, Y, b: (np.stack([X - CF, Y, ZS - 3 - np.maximum(eF(X, Y), 0) * .32 + b], -1), False)
    flick(rL, fF, eF, .1); flick(rR, fF, eF, .6)
    for i, (an, dy, sc_, tw) in enumerate(((179.9, 0, 1., 0),)):
        a_ = np.radians(an)
        def f(X, Y, b, a_=a_, dy=dy, sc_=sc_, tw=np.radians(tw)): r = eS(X, Y); Y2 = 150 + (Y - 150) * sc_ + dy; x_, z_ = ring(np.full_like(X, a_), Y2); sd = 1 if a_ >= 0 else -1; w = np.maximum(r, 0) * .30 * sd * (tw == 0) + b * 1.9; k = r * sc_; o_ = np.where(k > 2.5, (k - 2.5) * np.cos(tw), (k - 2.5) * 1.3) if tw else k; t_ = k * np.sin(tw) * 1.12; nx, nz = np.sin(a_), np.cos(a_); return np.stack([x_ + nx * (o_ - w * np.sin(tw)) + nz * (t_ + w * np.cos(tw)), Y2, z_ + nz * (o_ - w * np.sin(tw)) - nx * (t_ + w * np.cos(tw))], -1), True
        flick(rk, f, eS, .2 + i * .17, 2.3)
    # 頭頂翹起來的一束（照圖；往前彎）、後頸會飄的幾束
    X, Y = np.meshgrid(np.linspace(ra[0], ra[2], 30), np.linspace(ra[1], ra[3], 21)); m = (ala > .4).astype(np.uint8); d = cv2.distanceTransform(cv2.copyMakeBorder(m, 1, 1, 1, 1, cv2.BORDER_CONSTANT), cv2.DIST_L2, 5)[1:-1, 1:-1] / 7; b = cv2.GaussianBlur((3.6 * np.sqrt(np.clip((d - .8) / 4.2, 0, 1))).astype(np.float32), (0, 0), 5); B = cv2.remap(b, ((X - ra[0]) * 7 - .5).astype(np.float32), ((Y - ra[1]) * 7 - .5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); kp = cv2.resize(cv2.dilate(m, np.ones((9, 9), np.uint8)).astype(np.float32), (29, 20), interpolation=cv2.INTER_AREA) > .004; x = X - CF; U, V = uv(rah, (X - ra[0]) / (ra[2] - ra[0]), (Y - ra[1]) / (ra[3] - ra[1])); zc = 9 + np.maximum(20 - x, 0) * .82; fl = np.stack([np.clip((22 - x) / 46, 0, 1) ** 1.5 * .55, np.full_like(X, .3)], -1); nn_ = np.array([.63, 0, .77])
    for sg_ in (1, -1): H.grid(np.stack([x + nn_[0] * B * sg_, Y, zc + nn_[2] * B * sg_], -1), np.stack([U, V], -1), fl, kp, flip=sg_ < 0)
    for i, (an, y, L, w, up) in enumerate(((171, 206, 22, 4.8, 9), (-168, 203, 24, 4.6, 11), (151, 200, 27, 4.8, 14), (-153, 201, 26, 4.8, 13), (139, 197, 27, 4.6, 16), (-140, 196, 28, 4.6, 15), (127, 194, 24, 4.2, 14), (-127, 194, 23, 4.2, 13))):
        a_ = np.radians(an); at_ = lambda y_, o_: (lambda q: np.array([float(q[0]) + np.sin(a_) * o_, y_, float(q[1]) + np.cos(a_) * o_]))(ring(np.array(a_), np.array(float(min(y_, 214))))); tuft(H, rs, uv, [at_(y - 34., -1.6), at_(y - 18., -.2), at_(y - 3., 1.6), at_(y + L * .32, 4.2), at_(y + L * .62, 4.6 + up * .45), at_(y + L * .80, 5 + up)], [.1, w * .62, w, w * .86, w * .5, .05], (np.cos(a_), 0, -np.sin(a_)), .30, 14, (0., 1.), (.13 * i) % 1, 6)
    out['hair'] = H.get(); out['rects'] = dict(face=rf, ear=re); return out
