# 金髮少女的頭：照老師的四面圖做成 3D（臉、耳朵、瀏海、兩邊的長頭髮、會甩動的高馬尾）。_hero_rig.py 會用（名字 b25）。
# 座標跟 _hero_head.py 一樣：X ＝ 正面圖往右（角色的左邊）、Y ＝ 往下、Z ＝ 往前；單位 ＝ 原圖的像素
import os, numpy as np, cv2
import _hero_head as H
from _hero_head import *
CF = H.CF = 429.7; CXS, CXB = 985., 1572.6
# ── 頭髮外面的形狀（照三張圖量）──
W_ = H.W_ = tab((92.5, 0), (93.5, 9), (95.5, 17), (98, 23.5), (101, 29), (105, 35), (110, 41), (115, 45.5), (118, 48), (121, 50), (124, 52), (127, 53.6), (130, 55), (136, 57.4), (142, 59.2), (148, 60.6), (154, 61.8), (160, 62.8), (166, 63.6), (172, 64.2), (178, 64.5), (190, 64.5), (196, 63), (202, 60), (208, 56), (214, 51.5), (222, 46))
F_ = H.F_ = tab((92.5, -6), (93.5, 8), (95.5, 17), (98, 26), (100, 33), (103, 40), (106, 45.4), (109, 49), (112, 52), (115, 54.4), (118, 56.8), (124, 60.4), (130, 63.6), (136, 66.2), (142, 68.4), (148, 70.2), (154, 71.4), (160, 71.8), (166, 71.4), (172, 70.4), (178, 68.4), (184, 65), (196, 60), (222, 48))
B_ = H.B_ = tab((92.5, -8), (93.5, -20), (95.5, -29), (98, -35), (102, -42.5), (106, -48), (110, -52.4), (115, -56.6), (120, -59.6), (126, -62.2), (132, -64), (140, -65.6), (150, -66.6), (160, -66.6), (170, -65.6), (178, -64), (184, -62), (190, -59.4), (196, -55.8), (202, -51), (208, -45.4), (214, -39), (220, -33.6), (224, -31))
ZS = H.ZS; E_ = H.E_
# ── 臉 ──
FW = H.FW = tab((96, 18), (105, 29), (115, 35), (130, 40), (150, 42.6), (165, 43.6), (180, 43.6), (190, 43), (200, 41), (208, 38.4), (215, 35.6), (218, 34), (221, 31.8), (224, 29), (227, 25.9), (230, 22.6), (233, 18.9), (236, 14.7), (238, 11.8), (240, 8.8), (242, 5.4), (243.4, 2.2))
FF = H.FF = tab((96, 8), (105, 24), (115, 35), (130, 44), (140, 47.6), (150, 50), (160, 51.4), (170, 51.8), (178, 51), (186, 49.4), (195, 48.8), (205, 48.8), (212, 49.6), (218, 49.4), (221.4, 47.8), (224, 46.4), (227.4, 45.8), (231.6, 42.8), (236, 41.4), (240, 40.2), (242.6, 37.6), (243.4, 35.4))
FJ = H.FJ = tab((96, -30), (120, -20), (150, -10), (185, -8), (205, -7), (214, -4), (220, .5), (226, 6), (231, 12), (236, 19.5), (239, 26), (242, 33), (243.4, 35.2))
FE = H.FE = tab((96, 2.2), (120, 2.4), (150, 2.55), (172, 2.75), (190, 2.75), (205, 2.6), (215, 2.5), (225, 2.35), (235, 2.2), (243.4, 2.))
NZ = H.NZ = tab((183, 0), (189, 1.3), (194, 2.8), (199, 5.0), (203, 7.4), (206.4, 8.4), (209, 7.4), (212, 3.6), (214.6, .6), (217, 0)); NW = H.NW = tab((187, 2.8), (197, 3.2), (206, 4.2), (211, 4.8), (216, 5.))
faceZ = H.faceZ; FX0, FX1, FY0, FY1 = -48., 48., 116., 246.; H.FY0, H.FY1 = FY0, FY1
skin = lambda a: ((a[..., 0] - a[..., 2] > 14) & (a[..., 0] - a[..., 2] < 98) & (a[..., 0] > 176) & (a[..., 2] > 122) & (a[..., 1] > 130)).astype(np.uint8)
EYE_F = [[(388.2, 186.4), (389.6, 182.6), (395, 178.4), (403, 176.4), (410.4, 177.8), (416, 182), (419.4, 187.8), (417, 189.6), (414.4, 189), (413.4, 193), (409.4, 197), (404, 197.6), (398.6, 196), (392.6, 193), (389.4, 189.6)], [(440, 187.6), (443, 182.8), (447.4, 178.8), (454, 176.6), (461.4, 178.2), (467.6, 182.4), (471, 187.4), (468.8, 191), (463.4, 195), (457.6, 197.6), (450.6, 197.4), (446.4, 193.8), (444.8, 189), (441.6, 188.8)]]
EYE_S = [[(943.4, 183), (945.6, 178.4), (951, 175), (959, 176), (966.8, 178.6), (965.4, 181.6), (963.4, 186), (959, 191), (954.6, 193.6), (951, 193), (949, 187.4), (947.6, 183.6)]]
NOSE = [(425, 200), (433.6, 200), (433.6, 212.8), (425, 212.8)]
EAR = [(999.2, 207.8), (998.4, 199), (999.4, 190), (1000.6, 183), (1003, 177.4), (1005.6, 174.8), (1009, 175), (1012.4, 178), (1014.8, 184), (1014.6, 191), (1011.4, 198.4), (1006.4, 204.4), (1002, 207.8)]
# 正面：頭後面的馬尾、下面的長頭髮和領子 ➜ 不要
TOP_F = [(389, 112), (393.4, 108.6), (399, 105), (407, 101.6), (416, 99.2), (425, 98.1), (434, 97.7), (443, 98.6), (452, 100.8), (460, 104.4), (466, 108.2), (470, 111.6), (490, 104), (490, 60), (380, 60)]
CUT_F = [[(376.4, 200.2), (380, 204.4), (386, 208.8), (393, 212.2), (401.5, 214.8), (406, 262), (330, 262), (330, 212), (372.4, 212)], [(483.4, 199.6), (479.4, 204.6), (472, 209.4), (465, 212.2), (458, 214.8), (454, 262), (530, 262), (530, 212), (488, 212)], [(400, 214.6), (460, 214.6), (460, 262), (400, 262)]]
PONY_S = [(1019.4, 60), (1019.4, 98.6), (1023, 104.5), (1021.6, 112), (1023, 122), (1028, 132), (1039, 134), (1040.4, 150), (1042, 176), (1048, 173.4), (1051.2, 171), (1052.6, 180), (1053.6, 200), (1046, 222), (1040, 366), (1130, 366), (1130, 60)]
CUT_S = [[(999.6, 183), (996, 190.6), (989.6, 200.8), (982, 211.2), (976.2, 218.4), (971.4, 223.6), (966, 262), (1003, 262), (1003, 183)], [(1000, 219.6), (1012, 218.6), (1022, 219.4), (1060, 218), (1060, 366), (900, 366), (900, 236), (960, 236)]]
PONY_B = [(1546.4, 104), (1530, 116), (1530, 128), (1536, 142), (1538, 156), (1543.4, 162), (1545.6, 172), (1547, 184), (1546.6, 196), (1543, 206), (1534, 222), (1528, 240), (1528, 366), (1620, 366), (1618, 240), (1610, 220), (1602, 206), (1597, 194), (1597, 182), (1599.6, 170), (1603, 160), (1609, 150), (1609, 122), (1600, 106), (1597, 98), (1590, 80), (1556, 80), (1550, 98)]
CUT_B = [[(1512, 184), (1517, 182), (1521, 193), (1529, 206.6), (1539, 218.4), (1539, 366), (1490, 366), (1490, 210), (1512, 210)], [(1634, 184), (1629, 182), (1625, 193), (1617, 206.6), (1606, 218.4), (1606, 366), (1656, 366), (1656, 210), (1634, 210)]]
LOCK_F = [[(376.2, 198), (376, 214), (376.4, 227.6), (378.4, 238), (383, 246.4), (390, 252.8), (400.8, 259.2), (397.2, 251), (393, 241.4), (391.2, 230), (390.6, 212.6), (386, 209), (380, 204.6)], [(484, 198), (483.8, 214), (483.8, 227.6), (481.8, 238), (476.8, 246.4), (469.6, 252.8), (458.4, 259.2), (462.4, 251), (467, 241.4), (469, 230), (469.4, 212.6), (474, 209), (479.8, 204.6)]]
LOCK_S = [(990, 200.8), (982, 211.2), (976.4, 218.4), (975.4, 224), (974, 232), (972, 242), (970.4, 250), (970.2, 257.4), (980, 250), (987.4, 241.4), (992.4, 232.8), (995.8, 224), (997.8, 214), (998.8, 206), (998.4, 196), (996.6, 190)]
def window(a, eyes, o):  # 看得到的皮膚和眼睛 ➜ 1
    sh = a.shape[:2]; sk = cv2.morphologyEx(skin(a), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); n, lb, st, _ = cv2.connectedComponentsWithStats(sk); sk = np.isin(lb, [i for i in range(1, n) if st[i, 4] > 300]).astype(np.uint8); yy = np.arange(sh[0])[:, None] / PX + o[1]; sk = sk * (yy > 148).astype(np.uint8); e = np.zeros(sh, np.float32)
    for q in eyes: e = np.maximum(e, poly(q, o, sh))
    m = np.maximum(sk, (e > .5).astype(np.uint8)); n, lb, st, _ = cv2.connectedComponentsWithStats(1 - m, connectivity=4); m = np.maximum(m, np.isin(lb, [i for i in range(1, n) if st[i, 4] < 2600]).astype(np.uint8)); return cv2.GaussianBlur(cv2.dilate(m, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), .7)
class Pic:
    def __init__(s, d):
        s.im = {k: np.asarray(Image.open(os.path.join(d, 'h%s.png' % k)).convert('RGB')).astype(np.float32) for k in 'FSB'}; s.fg = {k: bg(v) for k, v in s.im.items()}; s.hair = {}; s.win = {}
        for k in 'FSB':
            a = s.im[k]; sh = a.shape[:2]; o = ORG[k]; m = s.fg[k].copy(); pl = lambda P, bl=0: poly(P, o, sh, bl); yy = np.arange(sh[0])[:, None] / PX + o[1]
            if k == 'F': s.win['F'] = window(a, EYE_F, o); off = [TOP_F] + CUT_F
            elif k == 'S': s.win['S'] = window(a, EYE_S, o); m *= 1 - cv2.erode(pl(EAR), np.ones((39, 39), np.uint8)); off = [PONY_S] + CUT_S
            else: s.win['B'] = cv2.dilate(skin(a) * (yy > 172).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32); off = [PONY_B] + CUT_B
            m *= 1 - s.win[k]
            for q in off: m *= 1 - pl(q)
            n, lb, st, _ = cv2.connectedComponentsWithStats((m > .5).astype(np.uint8)); keep = [i for i in range(1, n) if st[i, 4] > (3000 if k == 'B' else 9000)]; m = np.minimum(m, cv2.dilate(np.isin(lb, keep).astype(np.uint8), np.ones((5, 5), np.uint8))); s.hair[k] = m.astype(np.float32)
            mc = m.copy()
            for q in dict(F=[[(411, 107), (400, 113), (393, 124), (391.6, 134), (400, 134), (403.4, 124), (408, 118), (413, 114.8)], [(451, 107), (461, 112), (467.6, 122), (470.4, 133), (463, 134), (459, 124), (454, 117.4), (448.6, 114)]], S=[[(940, 107), (952, 103), (963, 108), (970.4, 118), (974, 130), (967.4, 133), (962, 121), (955.6, 114.4), (944, 113)]], B=[])[k]: mc *= 1 - cv2.dilate(pl(q), np.ones((9, 9), np.uint8))
            s.im['h' + k] = s.clean(k, mc)
        o = ORG['F']; sh = s.im['F'].shape[:2]; s.lk = {'F': np.maximum(poly(LOCK_F[0], o, sh), poly(LOCK_F[1], o, sh)) * s.fg['F'], 'S': poly(LOCK_S, ORG['S'], s.im['S'].shape[:2]) * s.fg['S']}
        for k in 'FS': s.im['l' + k] = s.clean(k, s.lk[k], 41)
        s.py = {'S': poly([(1030, 76), (1036.6, 99), (1052, 103), (1057, 116), (1053.4, 126), (1068, 134), (1060, 146), (1069, 160), (1052, 169), (1052, 200), (1044, 216), (1040, 330), (1130, 330), (1130, 76)], ORG['S'], s.im['S'].shape[:2]) * s.fg['S'], 'B': poly([(1547.4, 103), (1545.6, 112), (1544, 124), (1542.6, 136), (1541.6, 148), (1543, 160), (1545.4, 172), (1547, 184), (1546.6, 194), (1543, 204), (1532, 224), (1530, 262), (1540, 300), (1552, 316), (1590, 316), (1604, 290), (1614, 262), (1614, 236), (1602, 206), (1597, 194), (1597, 182), (1599.6, 170), (1602.6, 158), (1604.4, 146), (1603.6, 130), (1602, 118), (1600, 108), (1598, 102), (1594, 92), (1586, 86), (1573, 84), (1560, 91), (1552, 98)], ORG['B'], s.im['B'].shape[:2])}
        a = s.im['B']; s.py['B'] = s.py['B'] * ((a[..., 0] - a[..., 2] > 44) | (a.max(2) < 120)); 
        for k in 'SB': s.im['p' + k] = s.clean(k, s.py[k], 25)
    def clean(s, k, m, edge=0):  # 只留頭髮的顏色（白邊、皮膚、藍色都不要），其他地方用旁邊的補
        a = s.im[k]; bright = (a.min(2) > 188).astype(np.uint8); ok = cv2.erode((m > .6).astype(np.uint8), np.ones((5, 5), np.uint8)) * (1 - cv2.dilate(bright, np.ones((3, 3), np.uint8))) * ((a[..., 0] > a[..., 2] + 26) | (a.max(2) < 96))
        if edge: q = (m > .6).astype(np.uint8); nb = 1 - cv2.erode(cv2.copyMakeBorder(q, 1, 1, 1, 1, cv2.BORDER_REPLICATE), np.ones((edge, edge), np.uint8))[1:-1, 1:-1]; ok = ok * (1 - cv2.dilate(((a.max(2) < 172) & (nb > 0)).astype(np.uint8), np.ones((9, 9), np.uint8)))  # 邊緣的黑線不要
        return fillup(a, ok.astype(np.float32), (1.5, 3, 6, 12, 30, 80, 200))
    def tex(s, k, x0, y0, x1, y1, z): c = crop(s.im['h' + k], ORG[k], x0, y0, x1, y1, z); a = crop(s.hair[k], ORG[k], x0, y0, x1, y1, z); return np.clip(c, 0, 255), np.clip(a, 0, 1)
def face_tex(P, z):  # 看得到的地方 ＝ 老師的圖；被頭髮蓋住的地方 ＝ 乾淨的皮膚
    a = P.im['F']; o = ORG['F']; sh = a.shape[:2]; win = P.win['F']; yy = np.arange(FY0, 243.4, .5); w_ = FW(yy) - 1.9; jaw = poly(np.concatenate([np.stack([CF + w_, yy - .7], 1), np.stack([CF - w_, yy - .7], 1)[::-1]]), o, sh); mo = poly([(415, 218.8), (444.6, 218.8), (445, 222.6), (437, 227.4), (423, 227.4), (414.6, 222.8)], o, sh, 3); feat = sum(poly(q, o, sh) for q in EYE_F) + poly(NOSE, o, sh) + (mo > .02)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; light = (r - b > 14) & (r - b < 80) & (r > 242) & (g > 204); ok = cv2.erode((light * (win > .9) * (jaw > .9) * (feat < .1)).astype(np.uint8), np.ones((9, 9), np.uint8)); base = fillup(a, ok.astype(np.float32), (6, 12, 24, 48, 90, 160, 300)); base = GB(base, 9); tone = np.median(a[ok > 0], 0); base = base * .5 + tone * .5; im = base; s_ = P
    Yg, Xg = np.mgrid[0:sh[0], 0:sh[1]]; Xg = Xg / PX + o[0] - CF; Yg = Yg / PX + o[1]; lay = lambda im, col, al: im * (1 - al[..., None]) + im * np.array(col, np.float32) * al[..., None]
    im = lay(im, (.97, .84, .80), sm(.80, 1.02, np.abs(Xg) / np.maximum(FW(Yg), 1)) * .40 * sm(150, 185, Yg)); shd = GB(np.clip(P.hair['F'], 0, 1), 14) * (Yg < 206); im = lay(im, (.96, .82, .78), np.clip(shd * 1.0, 0, .75))
    for up, dn in (([(439.6, 171.2), (446.5, 168.2), (454, 166.9), (460.6, 167.3), (466.4, 169.4), (470.4, 172.2)], [(470.4, 172.2), (465, 170.8), (460, 169.3), (454, 169), (447, 170.4), (439.6, 172)]), ([(419.8, 172.6), (413, 169.4), (405.5, 167.3), (399.2, 167.5), (393.2, 169.6), (389.2, 172.4)], [(389.2, 172.4), (394.4, 171), (399.4, 169.7), (405.4, 169.7), (412.4, 171.3), (419.8, 173.5)])): m_ = poly(np.concatenate([spl(up), spl(dn)]), o, sh, .8); im = im * (1 - m_[..., None]) + np.array([92, 50, 34], np.float32) * m_[..., None]
    fe = sum(poly(q, o, sh) for q in EYE_F) + poly(NOSE, o, sh); vis = ((win > .6) & ((fe > .5) | ((r - b > 12) & (r > 176) & (r - b < 120)))).astype(np.uint8); vis = cv2.erode(vis, np.ones((3, 3), np.uint8)) * (jaw > .5); vis = cv2.GaussianBlur(vis.astype(np.float32), (0, 0), 1.1) * (1 - mo); im = im * (1 - vis[..., None]) + a * vis[..., None]
    im = crop(np.clip(im, 0, 255).astype(np.float32), o, CF + FX0, FY0, CF + FX1, FY1, z); h, w = im.shape[:2]; Y, X = np.mgrid[0:h, 0:w]; X = FX0 + (X + .5) / z; Y = FY0 + (Y + .5) / z
    fy = np.arange(FY0, FY1, .5); sl = np.abs(np.gradient(FW(fy), fy)); dj = (FW(Y) - np.abs(X)) / np.sqrt(1 + np.interp(Y, fy, cv2.GaussianBlur(sl.reshape(1, -1).astype(np.float32), (0, 0), 3).ravel()) ** 2); dj = np.minimum(dj, (243.5 - Y) * .9); jl = sm(1.0, .5, dj) * sm(226, 234, Y); im = im * (1 - jl[..., None] * .7) + np.array([110, 58, 50], np.float32) * jl[..., None] * .7
    return np.clip(im, 0, 255)
# ── 頭髮一整圈 ──
FH = tab((91.5, 0), (138, 0), (146, .08), (154, .38), (164, .80), (174, 1), (224, 1)); FL = tab((140, 58), (164, 50), (180, 45), (206, 44), (224, 36))
BK = lambda th, y: 1 - .085 * sm(np.radians(94), np.radians(112), np.abs(th)) * sm(112, 140, y) * sm(196, 176, y) * (1 - .5 * sm(np.radians(140), np.radians(180), np.abs(th)))  # 往後梳的頭髮比前面低一點
def ring(th, y):
    s, c = np.sin(th), np.cos(th); D = np.where(c > 0, F_(y) * (1 - FH(y)) + FL(y) * FH(y) - ZS, ZS - B_(y)); r = (np.abs(s / np.maximum(W_(y), .1)) ** E_ + np.abs(c / np.maximum(D, .1)) ** E_) ** (-1 / E_) * BK(th, y); X, Z = r * s, ZS + r * c; q = (y > 140) & (c > 0) & (np.abs(X) < FW(y)); return X, np.where(q, np.maximum(Z, faceZ(np.clip(X, -FW(y) * .99, FW(y) * .99), y, 0) + 3.4), Z)
BANG = [(414, 128), (411.4, 140), (410.6, 151), (405, 164), (401, 173), (404, 183), (412, 190), (426, 191), (436, 186), (441, 175), (445, 166.4), (448.4, 158.4), (451, 150.6), (449.8, 140), (446.6, 128)]
BX = tab((128, 0), (150, 0), (165, -4), (175, -7), (190, -8)); BW = tab((128, 34), (150, 22), (165, 18), (175, 15), (190, 13)); BD = tab((128, 0), (138, 1), (150, 7), (165, 13), (190, 15))
shellZ = H.shellZ
def bangZ(X, y): return shellZ(X, y) + .9 * sm(134, 142, y) - BD(y) * np.clip(np.abs(X - BX(y)) / BW(y), 0, 1.3) ** 2
class Baker:
    def __init__(s, P): s.P = P; s.lo = {k: cv2.GaussianBlur(P.im['h' + k], (0, 0), 1.0) for k in 'FSB'}; s.al = dict(P.hair)
    def look(s, k, x, y, lo=None):
        o = ORG[k]; mx, my = ((x - o[0]) * PX - .5).astype(np.float32), ((y - o[1]) * PX - .5).astype(np.float32); return cv2.remap(s.lo[k] if lo is None else lo, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE), cv2.remap(s.al[k], mx, my, cv2.INTER_LINEAR, borderValue=0)
    def ring(s, zx, y0, y1, zy):
        w, h = int(zx), int((y1 - y0) * zy); th = ((np.arange(w) + .5) / w * 2 - 1) * np.pi; y = y0 + (np.arange(h) + .5) / zy; T, Y = np.meshgrid(th, y); X, Z = ring(T, Y); a = np.degrees(np.abs(T)); P = s.P; s.al['F'] = P.hair['F'] * (1 - poly(BANG, ORG['F'], P.hair['F'].shape) * (np.arange(P.hair['F'].shape[0])[:, None] / PX + ORG['F'][1] > 140))
        lim = lambda v, m: np.sign(v) * np.minimum(np.abs(v), m); up = sm(150, 128, Y); kt = sm(107, 99, Y); tp = lambda a_: Y * (1 - kt) + a_ * kt; kx = lambda f, a_: 1 + kt * (np.clip(f(a_) / np.maximum(f(Y), 1) * .86, .8, 3) - 1)
        cF, aF = s.look('F', CF + lim(X, W_(Y) - 2.6 - 1.5 * up) * kx(W_, 118.), tp(118.)); zz = np.clip(Z, B_(Y) + 3.4, F_(Y) - 4); cS, aS = s.look('S', CXS - zz * kx(lambda v: F_(v) - B_(v), 108.), tp(108.)); cB, aB = s.look('B', CXB - lim(X, W_(Y) - 5) * kx(W_, 112.), tp(112.))
        rd = np.array([226, 174, 100], np.float32) * (1 + .07 * np.sin(T * 9 + 1) + .05 * np.sin(T * 23 + 2) - .03 * np.sin(T * 41))[..., None]; kk = sm(108, 99, Y)
        jit = 4 * np.sin(Y * .21) + 3 * np.sin(Y * .47 + 1); f1 = np.interp(Y, [98, 106, 114, 130, 142, 154, 190, 206, 214], [46, 47, 49, 52, 59, 71, 77, 75, 72]); bw = 2.6 + 6 * sm(140, 112, Y); wF = 1 - sm(f1 - bw, f1 + bw, a + jit * .5 * up); fb = np.interp(Y, [100, 140, 180, 206], [128, 128, 128, 128]); wB = sm(fb - bw * 1.6, fb + bw * 1.6, a + jit * .4); wS = np.clip(1 - wF - wB, 0, 1); col = cF * wF[..., None] + cS * wS[..., None] + cB * wB[..., None]; al = aF * wF + aS * wS + np.maximum(aB, (Y < 214)) * wB
        col = col * (1 - kk[..., None]) + rd * kk[..., None]; al = np.where(Y < 144, 1, al); nape = np.interp(a, [104, 110, 116, 122, 132, 150, 180], [150, 194, 208, 214.6, 218.8, 220, 220]) + 1.3 * np.sin(a * .35) + .9 * np.sin(a * .83 + 1); al = np.where(a > 117, sm(nape + .3, nape - .3, Y), al)
        n_, lb, st, _ = cv2.connectedComponentsWithStats((al < .5).astype(np.uint8)); small = np.isin(lb, [i for i in range(1, n_) if st[i, 4] < 1500]); al = np.where(cv2.dilate(small.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0, 1, al)
        gl = 1 - .10 * sm(150, 210, Y) * sm(110, 150, a); return np.clip(col * gl[..., None], 0, 255), np.clip(al, 0, 1)
def strand(w=96, h=384):  # 一束頭髮：上面亮、下面深，細細的髮絲，兩邊深色的線（照老師圖的顏色）
    x = np.linspace(-1, 1, w)[None]; y = np.linspace(0, 1, h)[:, None]; c = lambda *v: np.array(v, np.float32); k = sm(.1, 1, y)[..., None]; im = np.repeat(c(226, 168, 92) * (1 - k) + c(176, 112, 60) * k, w, 1); im = im * (1.08 - .26 * sm(-.7, 1, x))[..., None]; hl = np.exp(-((x + .35) / .22) ** 2) * sm(.05, .3, y) * sm(.95, .5, y); im = im + c(26, 30, 26) * hl[..., None]
    for u, a in ((-.5, .4), (.06, .62), (.5, .45)): d = np.abs(x - u * (1 - .5 * y)); q = (np.clip(1 - d / .045, 0, 1) * a * sm(.06, .3, y))[..., None]; im = im * (1 - q) + c(122, 66, 34) * q
    e = sm(.80, .97, np.abs(x))[..., None] * .8; return np.clip(im * (1 - e) + c(96, 48, 26) * e, 0, 255)
# ── 高馬尾：每一個高度切一刀 ➜ 前後（側面圖）、左右（背面圖）──
PB = tab((82, 1060), (83, 1065), (85, 1069.5), (88, 1073), (91, 1075.9), (94, 1078.2), (100, 1082.6), (106, 1086.2), (112, 1089.5), (118, 1092.2), (124, 1094.9), (130, 1096.6), (138, 1098), (148, 1098), (160, 1096.8), (172, 1096), (190, 1095), (202, 1094), (214, 1095.2), (226, 1098), (238, 1102.4), (250, 1107), (258, 1109.4), (266, 1109.6), (274, 1108), (286, 1105.9), (298, 1103.2), (304, 1100.8), (310, 1097.6), (316, 1093.1), (322, 1085.2), (325, 1076))
PF = tab((82, 1056), (83, 1050), (85, 1046), (88, 1041.8), (91, 1038.8), (94, 1037), (100, 1036.6), (110, 1040), (120, 1046), (130, 1050), (140, 1052), (150, 1053), (172, 1053.9), (190, 1054.6), (202, 1053), (214, 1052.4), (226, 1054), (238, 1055.5), (250, 1056.2), (256, 1057.4), (262, 1060), (268, 1064.5), (274, 1070), (280, 1075), (286, 1079), (292, 1082), (298, 1085.4), (304, 1086.2), (310, 1086), (316, 1084), (322, 1079.4), (325, 1075.6))
PL = tab((82, 2), (83, 7), (85, 11.5), (88, 16), (91, 19.6), (94, 22), (97, 24), (100, 25.6), (104, 27), (110, 28.2), (120, 29.2), (130, 30), (140, 30.8), (152, 31.2), (162, 30), (172, 28), (184, 26), (196, 25.6), (210, 27), (222, 28), (236, 28.4), (250, 28), (262, 26), (274, 22.4), (284, 19), (294, 15), (304, 10.5), (312, 7), (319, 4), (325, .8))
PXC = tab((82, 0), (200, .4), (250, -1), (284, -4), (304, -1), (325, 9))  # 中線往哪邊偏
def ponyP(T, Y): b, f = CXS - PB(Y), CXS - PF(Y); zc, hz, hx = (b + f) / 2, np.maximum((f - b) / 2, .1), PL(Y); s, c = np.sin(T), np.cos(T); e = 2 / 2.15; rp = 1 + .035 * np.cos(T * 7 + Y * .03) * sm(100, 140, Y); return PXC(Y) + hx * np.sign(s) * np.abs(s) ** e * rp, zc + hz * np.sign(c) * np.abs(c) ** e * rp
def pony_tex(P, w=640, zy=2.9):
    y0, y1 = 82., 325.; h = int((y1 - y0) * zy); T, Y = np.meshgrid(((np.arange(w) + .5) / w * 2 - 1) * np.pi, y0 + (np.arange(h) + .5) / zy); X, Z = ponyP(T, Y); b, f = CXS - PB(Y), CXS - PF(Y); zc = (b + f) / 2; a = np.degrees(np.abs(T)); yb = 86 + (Y - 82) * (224. / 243.)
    sub = lambda im, k, x, y: cv2.remap(cv2.GaussianBlur(im, (0, 0), 1.4), ((x - ORG[k][0]) * PX - .5).astype(np.float32), ((y - ORG[k][1]) * PX - .5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    cS = sub(P.im['pS'], 'S', CXS - (zc + (Z - zc) * .90), np.clip(Y, 86, 319)); cB = sub(P.im['pB'], 'B', CXB - X * .88, np.clip(yb, 91, 304)); jit = 7 * np.sin(Y * .05) + 4 * np.sin(Y * .13 + 1); wB = sm(118, 146, a + jit); c = cS * (1 - wB[..., None]) + cB * wB[..., None]; ig = sm(74, 40, a)[..., None]; c = c * (1 - ig) + np.array([168, 112, 66], np.float32) * (1.06 - .22 * sm(150, 300, Y) + .06 * np.sin(T * 31 + Y * .02))[..., None] * ig
    # 一束一束的線（順著頭髮流下來）
    for k_, (t0, dr, am) in enumerate(((-150, .16, .34), (-118, -.10, .30), (-70, .12, .30), (-34, .05, .24), (28, -.06, .24), (66, -.12, .32), (112, .10, .30), (150, -.14, .34), (178, .12, .30))): c0 = np.radians(t0 + dr * (Y - 110) + 6 * np.sin(Y * .03 + k_)); d = np.abs((T - c0 + np.pi) % (2 * np.pi) - np.pi) * np.maximum(PL(Y), 8); q = (np.clip(1 - d / .95, 0, 1) * am * sm(104, 150, Y))[..., None]; c = c * (1 - q) + np.array([116, 62, 32], np.float32) * q
    return np.clip(c, 0, 255)
PJ = [(110, -74), (142, -90), (186, -90), (229, -92), (271, -102), (322, -96)]  # 馬尾的骨頭（高度、前後）
def pony_w(Y):  # 每一點跟哪一根骨頭：0 ＝ 頭
    Y = np.asarray(Y, float); c = [104, 138, 178, 222, 264]; L = [1 - sm(100, 122, Y)]
    for i in range(5): lo, hi = (100, 122) if i == 0 else (PJ[i][0] - 20, PJ[i][0] + 16); nx = None if i == 4 else (PJ[i + 1][0] - 20, PJ[i + 1][0] + 16); L.append(sm(lo, hi, Y) * (1 - sm(*nx, Y) if nx else 1))
    return np.stack(L, -1)
def tube(O, uvr, uv, C, S, hw, hd_, tex_uv, fl, k=10):  # 一圈一圈的頭髮：C 中心、S 寬的方向、hw 半寬、hd_ 半厚
    n = len(C); T = np.gradient(C, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1, keepdims=True), 1e-9); S = S - T * (S * T).sum(1, keepdims=True); S /= np.linalg.norm(S, axis=1, keepdims=True); N = np.cross(S, T); a = np.linspace(-np.pi, np.pi, k + 1); P = C[:, None] + S[:, None] * (np.sin(a)[None, :, None] * hw[:, None, None]) + N[:, None] * (np.cos(a)[None, :, None] * hd_[:, None, None]); U, V = tex_uv(P, a); O.grid(P, np.stack([U, V], -1), fl(P), flip=True); return P
def build(P, af_add, uv, z=dict(F=6., S=6., face=7., ear=8.), Wd=1640):
    out = {}; y0, y1 = 92.6, 223.; bk = Baker(P); c, al = bk.ring(Wd, y0, y1, 5.4); rr = af_add(c, al, 2); hh, ww = al.shape; di = cv2.dilate(al, np.ones((7, 7), np.uint8))
    pt_ = pony_tex(P); rp = af_add(pt_, None, 2); bx0, bx1, by0, by1 = 397., 455., 126., 192.; c, alb = P.tex('F', bx0, by0, bx1, by1, z['F']); alb = alb * crop(poly(BANG, ORG['F'], P.im['F'].shape[:2]), ORG['F'], bx0, by0, bx1, by1, z['F']); rb = af_add(c, alb, 2); rs = af_add(strand(), None, 2); ft = face_tex(P, z['face']); rf = af_add(ft, None)
    eF = lambda X, Y: np.abs(X - CF) - W_(Y); FA = {}
    def reg(k, x0, y0, x1, y1, ext, rows, z_=6.):
        c, al = P.tex(k, x0, y0, x1, y1, z_); XX, YY = np.meshgrid(x0 + (np.arange(al.shape[1]) + .5) / z_, y0 + (np.arange(al.shape[0]) + .5) / z_); e = ext(XX, YY); g = sum(sm(a_, a_ + 6, YY) * (1 - sm(b_ - 2, b_, YY)) for a_, b_ in rows); al = al * np.clip((-1.2 + 40 * g ** 1.3 - e) * 2 + .5, 0, 1) * (e > -10); r = (k, af_add(c, al, 2), (x0, y0, x1, y1)); FA[r[1]] = (al, z_); return r
    tone = np.median(ft[int((230 - FY0) * z['face']):int((235 - FY0) * z['face']), ft.shape[1] // 2 - 20:ft.shape[1] // 2 + 20].reshape(-1, 3), 0); out['tone'] = tone; rsw = af_add(np.zeros((24, 24, 3), np.float32) + (tone * np.array([.90, .74, .70])).astype(np.float32), None)
    rL = reg('F', 345., 150., 382., 186., eF, ((158, 185),)); rR = reg('F', 477., 150., 510., 186., eF, ((158, 185),))
    mc = [mouth(P, i) for i in range(4)]; rm = af_add(np.concatenate([q[0] for q in mc], 1), np.concatenate([q[1] for q in mc], 1)); MX0, MX1, MY0, MY1 = H.MX0, H.MX1, H.MY0, H.MY1
    u, v = np.meshgrid(np.linspace(0, 1, 15), np.linspace(0, 1, 9)); X = MX0 + (MX1 - MX0) * u; Yg = MY0 + (MY1 - MY0) * v; X = np.clip(X, -.97 * FW(Yg), .97 * FW(Yg)); U, V = uv(rm, (X - MX0) / (MX1 - MX0) / 4, v); O = Out(); O.grid(np.stack([X, Yg, faceZ(X, Yg) + .45], -1), np.stack([U, V], -1)); out['mouth'] = O.get(); out['mo'] = rm[2] / 4.
    # 臉
    O = Out(); ys = np.concatenate([np.linspace(118, 180, 22)[:-1], np.linspace(180, 218, 26)[:-1], np.linspace(218, 243.4, 16)]); p = np.linspace(-1, 1, 65); p = p * (.52 + .48 * np.abs(p)) * np.pi / 2; Yg, Pg = np.meshgrid(ys, p, indexing='ij'); sx = np.sin(Pg); X = FW(Yg) * sx; Z = faceZ(X, Yg); Z = np.where(np.abs(sx) >= .9999, FJ(Yg), Z); U, V = uv(rf, (X - FX0) / (FX1 - FX0), (Yg - FY0) / (FY1 - FY0)); O.grid(np.stack([X, Yg, Z], -1), np.stack([U, V], -1), np.stack([np.ones_like(X), 0 * X], -1))
    k = ys >= 204; yj = ys[k]; L = np.concatenate([np.stack([-FW(yj), yj, FJ(yj)], 1), np.stack([FW(yj[::-1]), yj[::-1], FJ(yj[::-1])], 1)]); R_ = []
    for t in np.linspace(0, 1, 6): q = L.copy(); q[:, 0] *= 1 - .62 * t; q[:, 2] = L[:, 2] * (1 - .55 * t) - 5 * t; q[:, 1] = L[:, 1] - 7.5 * t * sm(206, 238, L[:, 1]) - 1.2 * np.sin(np.pi * t); R_.append(q)
    R_ = np.stack(R_); U, V = uv(rsw, np.full(R_.shape[:2], .5), np.full(R_.shape[:2], .5)); O.grid(R_, np.stack([U, V], -1), np.zeros(R_.shape[:2] + (2,)), flip=True)
    # 耳朵
    o = ORG['S']; a = P.im['S']; sh = a.shape[:2]; em = poly(EAR, o, sh); ec = fillup(a, cv2.erode((em > .9).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32), (2, 6, 20)); ex0, ey0, ex1, ey1 = 996., 172., 1017.4, 210.; re = af_add(crop(ec, o, ex0, ey0, ex1, ey1, z['ear']), crop(em, o, ex0, ey0, ex1, ey1, z['ear']))
    u, v = np.meshgrid(np.linspace(0, 1, 9), np.linspace(0, 1, 13)); xs = ex0 + (ex1 - ex0) * u; yy = ey0 + (ey1 - ey0) * v; t = (xs - 998) / 17.; EX = 46.5 + 14.5 * np.clip(t, 0, 1.2) ** .75 * (1 - .22 * ((yy - 188) / 17) ** 2); EZ = -10.5 - 18 * t; U, V = uv(re, u, v)
    for sg in (1, -1): O.grid(np.stack([EX * sg, yy, EZ], -1), np.stack([U, V], -1), np.stack([np.zeros_like(u), np.zeros_like(u)], -1), flip=sg < 0)
    # 耳朵後面、臉旁邊的皮膚
    yy = np.linspace(168, 226, 9); aa = np.linspace(np.radians(58), np.radians(101), 6); Yg, A_ = np.meshgrid(yy, aa, indexing='ij'); w_ = np.interp(Yg, [168, 200, 214, 226], [42.5, 41, 35, 27]); X = w_ * np.sin(A_); Z = -9 + np.interp(Yg, [168, 226], [36, 24]) * np.cos(A_); U, V = uv(rsw, Yg * 0 + .5, Yg * 0 + .5)
    for sg in (1, -1): O.grid(np.stack([X * sg, Yg, Z], -1), np.stack([U, V], -1), np.zeros(X.shape + (2,)), flip=sg > 0)
    rhb = af_add(np.zeros((16, 16, 3), np.float32) + np.array([146, 96, 58], np.float32), None, 2); aa = np.linspace(np.radians(101), np.radians(150), 5); Yg, A_ = np.meshgrid(yy, aa, indexing='ij'); w_ = np.interp(Yg, [168, 200, 214, 226], [42.5, 41, 35, 27]); X = w_ * np.sin(A_); Z = -9 + np.interp(Yg, [168, 226], [36, 24]) * np.cos(A_); U, V = uv(rhb, Yg * 0 + .5, Yg * 0 + .5)  # 耳朵後面：頭髮的顏色
    for sg in (1, -1): O.grid(np.stack([X * sg, Yg, Z], -1), np.stack([U, V], -1), np.zeros(X.shape + (2,)), flip=sg > 0)
    out['face'] = O.get()
    # 頭髮：一整圈
    G = Out(); nt, ny = 121, 58; vy = np.linspace(0, 1, ny) ** 1.2; T, Yv = np.meshgrid(np.linspace(-1, 1, nt), vy); Y = y0 + (y1 - y0) * Yv; X, Z = ring(T * np.pi, Y); keep = np.zeros((ny - 1, nt - 1), bool)
    for i in range(ny - 1): a0, a1 = int(vy[i] * hh), max(int(np.ceil(vy[i + 1] * hh)), int(vy[i] * hh) + 1); keep[i] = [di[a0:a1, int(j * ww / (nt - 1)):int((j + 1) * ww / (nt - 1)) + 1].max() > .06 for j in range(nt - 1)]
    U, V = uv(rr, (T + 1) / 2, Yv); ph = lambda T, Y: (T * 1.9 + Y * .011) % 1; fw = np.clip(sm(164, 214, Y) * .5, 0, 1) * (np.abs(T) < .62); G.grid(np.stack([X, Y, Z], -1), np.stack([U, V], -1), np.stack([fw, ph(T, Y)], -1), keep)
    X, Y = np.meshgrid(np.linspace(bx0, bx1, 29), np.linspace(by0, by1, 27)); kp = cv2.resize(cv2.dilate(alb, np.ones((7, 7), np.uint8)), (28, 26), interpolation=cv2.INTER_AREA) > .004; x = X - CF; U, V = uv(rb, (X - bx0) / (bx1 - bx0), (Y - by0) / (by1 - by0)); G.grid(np.stack([x, Y, np.maximum(bangZ(x, Y) - 2.4 * sm(139, 131, Y), faceZ(np.clip(x, -40, 40), Y, 0) + 4)], -1), np.stack([U, V], -1), np.stack([sm(154, 192, Y) * .7, (x * .012 + .5) % 1], -1), kp)
    def flick(r, f, ext, kk, step=1.9):
        (k, rc, (x0, y0_, x1, y1_)) = r; nx, ny_ = int((x1 - x0) / step) + 1, int((y1_ - y0_) / step) + 1; X, Y = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(y0_, y1_, ny_)); A = FA[rc][0]; A = cv2.resize(A.astype(np.float32), (int(round((x1 - x0) * 4)), int(round((y1_ - y0_) * 4))), interpolation=cv2.INTER_AREA); xx = x0 + (np.arange(A.shape[1]) + .5) / 4; yy_ = y0_ + (np.arange(A.shape[0]) + .5) / 4; XX, YY = np.meshgrid(xx, yy_); e = ext(XX, YY)
        m = ((A > .4) & (e > -9)).astype(np.uint8); d = cv2.distanceTransform(cv2.copyMakeBorder(m, 1, 1, 1, 1, cv2.BORDER_CONSTANT), cv2.DIST_L2, 5)[1:-1, 1:-1] / 4; d = np.where(e < 0, np.maximum(d, 3.), d); b = 3.4 * np.sqrt(np.clip((d - .7) / 5.0, 0, 1)); B = cv2.remap(cv2.GaussianBlur(b.astype(np.float32), (0, 0), 3), ((X - x0) * 4 - .5).astype(np.float32), ((Y - y0_) * 4 - .5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); kp = cv2.resize(cv2.dilate(m, np.ones((7, 7), np.uint8)).astype(np.float32), (nx - 1, ny_ - 1), interpolation=cv2.INTER_AREA) > .004; U, V = uv(rc, (X - x0) / (x1 - x0), (Y - y0_) / (y1_ - y0_)); fl = np.stack([np.clip(ext(X, Y) / 18, 0, 1) * .85, (Y * .013 + kk) % 1], -1)
        for sg_ in (1, -1): G.grid(f(X, Y, B * sg_), np.stack([U, V], -1), fl, kp, flip=sg_ < 0)
    fF = lambda X, Y, b: np.stack([X - CF, Y, -13 - np.maximum(eF(X, Y), 0) * .45 + b * 1.5], -1); flick(rL, fF, eF, .1); flick(rR, fF, eF, .6)
    # 兩邊的長頭髮（正面圖的左右、側面圖的前後）
    ly = np.linspace(192, 258.4, 17); LXc = tab((192, 48.6), (200, 47.8), (206, 47.3), (214, 46.4), (222, 46.2), (230, 45.6), (238, 43.8), (244, 41.2), (250, 37.2), (254, 33.9), (258.4, 29.3)); LXw = tab((192, 5), (200, 5.4), (206, 6), (214, 6.9), (230, 7.1), (238, 7.1), (244, 6.5), (250, 4.9), (254, 3.2), (258.4, .3)); LZc = tab((192, -4), (206, -3.3), (214, -2.5), (222, -.8), (232, 1.6), (242, 5.8), (250, 10.4), (258.4, 14.5)); LZw = tab((192, 9), (206, 10), (222, 9.6), (232, 8.8), (242, 6.8), (250, 4.1), (258.4, .3)); tw, thh = 200, 330; J, I = np.meshgrid(np.linspace(192, 258.4, thh), ((np.arange(tw) + .5) / tw * 2 - 1) * np.pi, indexing='ij'); sN = lambda s_, e_=2 / 2.1: np.sign(s_) * np.abs(s_) ** e_; lp = lambda J, I, k_=1.: (LXc(J) + LXw(J) * sN(np.sin(I)) * k_, LZc(J) + LZw(J) * sN(np.cos(I)) * k_)
    lx, lz = lp(J, I, .84); a = np.degrees(np.abs(I)); sub = lambda im, k, x, y: cv2.remap(cv2.GaussianBlur(im, (0, 0), 1.2), ((x - ORG[k][0]) * PX - .5).astype(np.float32), ((y - ORG[k][1]) * PX - .5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); cf_ = sub(P.im['lF'], 'F', CF + lx, np.clip(J, 206, 250)); cs_ = sub(P.im['lS'], 'S', CXS - lz, np.clip(J, 207, 246)); wf = 1 - sm(38, 62, a); wk = sm(118, 150, a); cl = cf_ * wf[..., None] + cs_ * (1 - wf)[..., None]; cl = cl * (1 - .22 * wk - .16 * sm(-.3, -.9, np.sin(I)))[..., None]; rl = af_add(np.clip(cl, 0, 255), None, 2); J, I = np.meshgrid(ly, np.linspace(-np.pi, np.pi, 13), indexing='ij'); lx, lz = lp(J, I); U, V = uv(rl, (I + np.pi) / (2 * np.pi), (J - 192) / 66.4); fl = np.stack([sm(200, 258, J) * .62, (J * .006) % 1], -1)
    for sg in (1, -1): G.grid(np.stack([lx * sg, J, lz], -1), np.stack([U, V], -1), fl, flip=sg < 0)
    out['hair'] = G.get()
    # ── 高馬尾 ──
    Q = Out(); ny, nt = 46, 30; vy = np.r_[np.linspace(82, 100, 8)[:-1], np.linspace(100, 325, ny - 7)]; Y, T = np.meshgrid(vy, np.linspace(-np.pi, np.pi, nt + 1), indexing='ij'); X, Z = ponyP(T, Y); U, V = uv(rp, (T + np.pi) / (2 * np.pi), (Y - 82) / 243.); fl0 = lambda Y_, k_: np.stack([np.clip(sm(150, 325, Y_) * .34, 0, 1), np.full_like(Y_, k_)], -1); Q.grid(np.stack([X, Y, Z], -1), np.stack([U, V], -1), fl0(Y, .3)); CQ = [np.repeat(np.concatenate(Q.P).reshape(Y.shape + (3,)).mean(1), Y.shape[1], 0)]
    s2 = lambda *L: [np.array([a_, b_, CXS - c_], float) for a_, b_, c_ in L]  # （左右、高度、側面圖的 x）
    TF = [(s2((8, 128, 1086), (10, 142, 1095), (11, 156, 1100.5), (11, 172, 1101), (9, 188, 1098), (8, 200, 1097.6), (9, 212, 1103), (11, 226, 1111), (11, 240, 1117), (9, 251, 1118), (6, 260, 1114), (3, 267, 1108)), [1, 3, 3.4, 3.2, 2.6, 2.4, 3, 3.6, 3.6, 3, 2, .1], (.25, 0, 1.), .9),
          (s2((-9, 190, 1060), (-10, 206, 1054), (-10.5, 218, 1050.4), (-10, 230, 1048.4), (-9, 241, 1048.4), (-8, 251, 1050.4), (-6, 261, 1055), (-3, 270, 1062), (0, 279, 1074)), [2, 4, 4.4, 4.4, 4.2, 4, 3.4, 2.4, .1], (.3, 0, 1.), .85),
          (s2((-6, 262, 1080), (-7, 276, 1084), (-7, 287, 1083), (-6, 296, 1080), (-4, 302, 1076), (-2, 306, 1070)), [3, 6, 5, 3.6, 2.2, .1], (.4, 0, 1.), .8),
          (s2((-3, 250, 1100), (-5, 264, 1108), (-7, 276, 1112.6), (-7, 287, 1114.4), (-5, 298, 1113.4), (-2, 309, 1107)), [3, 5.6, 5, 4, 2.8, .1], (.4, 0, 1.), .8),
          (s2((24, 182, 1078), (27, 196, 1077), (33, 212, 1076), (38, 228, 1076), (40, 243, 1077), (38.4, 257, 1079), (33, 269, 1081), (27, 278, 1083)), [2.6, 5, 5.4, 5.2, 4.8, 4, 2.8, .1], (1, 0, .3), .7),
          (s2((-24, 182, 1080), (-26, 196, 1079), (-32, 212, 1079), (-38, 228, 1080), (-40, 243, 1081), (-39, 257, 1083), (-34, 269, 1085), (-28, 280, 1087)), [2.6, 5, 5.4, 5.2, 4.8, 4, 2.8, .1], (1, 0, -.3), .7),
          (s2((10, 250, 1094), (12, 266, 1096), (13, 280, 1097), (17, 290, 1097), (24, 297, 1096)), [4, 7, 6, 3.6, .1], (1, 0, .3), .7),
          (s2((-14, 250, 1092), (-17, 266, 1094), (-18, 278, 1095), (-22, 287, 1095), (-28, 293, 1094)), [4, 7, 5.4, 3.2, .1], (1, 0, -.3), .7),
          (s2((3, 236, 1068), (4, 252, 1068), (5, 268, 1074), (6, 284, 1082), (7, 298, 1086), (10, 312, 1084)), [4, 7, 7, 6, 4, .1], (1, 0, .6), .7)]
    for i, (pth, w, side, th) in enumerate(TF): n0 = Q.n; pth = [q * np.array([1, 1, 1]) for q in pth]; tuft(Q, rs, uv, pth, w, side, th, 15, (0., .55), (.17 * i + .1) % 1, 8); q = Q.P[-1]; q = q.reshape(15, 9, 3) if len(q) == 135 else None; CQ.append(np.repeat(q.mean(1), 9, 0))
    out['pony'] = Q.get(); out['ponyC'] = np.concatenate(CQ); out['rects'] = dict(face=rf, ear=re); return out
