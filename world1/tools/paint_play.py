# world1/tools/paint_play.py — 主角腳邊的東西：花草、石頭、斷掉的石柱（卡片）＋懸崖的岩石、崖邊垂下來的草和藤
#   全部從老師的圖切出來（platforms.png 的花草和岩石；第 1 關那張畫的石柱、欄杆、花叢），只有崖邊的草是用同一種筆觸補畫的
#   python paint_play.py cards ➜ 切花草；cliff [a b p f v1…v8 l] ➜ 懸崖兩條岩石 a、b ➜ p 把岩石中間的黑洞補起來 ➜ 崖邊的草 f、花藤 v1～v8（一叢 25 秒）、合起來 l；save ➜ env/z1p.webp（卡片）、env/z1c.webp（懸崖）＋ terr.js 的位置表 /*PLY*/…/*PLY*/
#   bush ➜ 花叢修形狀（26 秒、1.1 GB；一定要在 save 之前跑一次，不然花叢是切壞的樣子）
#   先跑 paint_plat.py key（去背）、paint_props.py z1 cut（從畫裡切石柱…）。記憶體 < 1.5 GB
#   草地上站著的小花 f1～f6 ＝ 畫裡花叢的花頭縮小（save 的時候做；先看樣子 ＝ fl）
import os, sys, json, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from paint_plat import OUT as PL, BOX, E, pg, plant; from paint_style import up, ENV
OUT = ENV + '/ply'; os.makedirs(OUT, exist_ok=True); ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 石頭最上面淺灰的地方去背的時候被挖掉一塊 ➜ 補回來
FIX = {'long': [[(352, 142), (357, 126), (366, 113), (380, 110), (420, 112), (430, 122), (438, 134), (420, 140), (370, 142)], [(2294, 122), (2306, 114), (2322, 109), (2350, 112), (2362, 128), (2378, 138), (2360, 146), (2296, 146)]], 'mid': [], 'short': [], 'round': []}
def src(n):
    x0, y0, x1, y1 = BOX[n]; a = cv2.cvtColor(cv2.imread(PL + '/%s.png' % n, -1), cv2.COLOR_BGRA2RGBA).astype(np.float32); o = np.array([x0, y0]); from paint_plat import SRC
    if FIX[n]: raw = cv2.imread(SRC)[y0:y1, x0:x1, ::-1].astype(np.float32); m = pg(a.shape[:2], FIX[n], o); a[..., :3] = np.where(m[..., None] > .5, raw, a[..., :3]); a[..., 3] = np.maximum(a[..., 3], m * 255)
    return a, o
# 站在草地上的（後面那一排）：b 方框、poly 裡面、solid 石頭（整塊）、g 腳踩在第幾列
C = {
 'g1': ('long', dict(b=(250, 90, 590, 178), poly=[(258, 160), (296, 146), (316, 128), (306, 92), (330, 100), (344, 108), (352, 92), (358, 104), (362, 114), (440, 116), (462, 118), (446, 104), (470, 94), (482, 106), (510, 100), (545, 106), (556, 122), (584, 134), (580, 144), (520, 150), (474, 158), (420, 166), (380, 170), (330, 176), (280, 174), (258, 168)], solid=[[(351, 146), (355, 128), (364, 114), (378, 109), (420, 111), (430, 121), (442, 134), (440, 142), (420, 148), (380, 150)]], g=166)),
 'g2': ('long', dict(b=(770, 84, 1136, 178), poly=[(778, 146), (820, 134), (880, 122), (896, 100), (930, 92), (950, 84), (966, 96), (984, 102), (1002, 102), (1012, 116), (1034, 118), (1040, 106), (1060, 104), (1090, 106), (1098, 122), (1132, 130), (1130, 144), (1080, 158), (1040, 166), (980, 168), (920, 164), (880, 156), (820, 152), (782, 152)], g=160)),
 'g3': ('long', dict(b=(1480, 102, 1880, 176), poly=[(1486, 146), (1530, 136), (1580, 126), (1606, 118), (1618, 102), (1640, 106), (1656, 116), (1680, 106), (1730, 104), (1748, 102), (1776, 114), (1860, 122), (1876, 134), (1860, 148), (1800, 160), (1740, 168), (1680, 166), (1620, 158), (1560, 150), (1490, 152)], g=162)),
 'g4': ('long', dict(b=(2070, 74, 2492, 184), poly=[(2076, 134), (2100, 122), (2140, 114), (2180, 112), (2200, 98), (2220, 96), (2230, 90), (2254, 92), (2268, 76), (2286, 78), (2286, 104), (2300, 98), (2300, 116), (2366, 124), (2370, 104), (2396, 112), (2412, 94), (2424, 98), (2418, 116), (2450, 124), (2450, 140), (2470, 150), (2440, 166), (2380, 176), (2300, 176), (2220, 168), (2160, 152), (2110, 142), (2080, 140)], solid=[[(2286, 148), (2292, 126), (2304, 114), (2322, 108), (2352, 111), (2364, 128), (2380, 138), (2378, 146), (2350, 150), (2310, 154)]], g=170)),
 'g5': ('mid', dict(b=(730, 436, 1166, 536), poly=[(738, 524), (752, 506), (776, 502), (764, 486), (772, 464), (792, 484), (808, 472), (812, 500), (880, 500), (872, 440), (892, 440), (900, 470), (914, 456), (926, 456), (930, 480), (950, 486), (968, 480), (976, 492), (1006, 488), (1010, 470), (1030, 486), (1050, 488), (1100, 494), (1160, 496), (1156, 506), (1110, 514), (1060, 520), (1000, 520), (940, 522), (890, 528), (820, 530), (760, 532)], solid=[[(806, 512), (812, 488), (824, 474), (856, 466), (876, 470), (888, 484), (884, 506), (870, 514), (836, 516)]], g=522)),
 'g6': ('mid', dict(b=(1586, 454, 2004, 540), poly=[(1590, 508), (1620, 496), (1652, 492), (1674, 476), (1686, 488), (1720, 486), (1760, 482), (1784, 466), (1804, 466), (1812, 462), (1846, 456), (1850, 476), (1870, 484), (1906, 510), (1908, 474), (1924, 482), (1950, 462), (1964, 466), (1950, 490), (1970, 492), (2000, 506), (1990, 520), (1950, 526), (1900, 530), (1840, 530), (1780, 524), (1720, 516), (1660, 512), (1600, 514)], solid=[[(1846, 506), (1862, 488), (1880, 480), (1900, 482), (1912, 494), (1922, 506), (1908, 514), (1870, 514)]], g=524)),
 'h1': ('short', dict(b=(1028, 806, 1228, 874), poly=[(1034, 842), (1048, 830), (1070, 826), (1072, 808), (1092, 808), (1116, 832), (1140, 838), (1165, 842), (1200, 848), (1222, 848), (1224, 858), (1180, 862), (1130, 872), (1060, 868), (1040, 860)], g=867)),
 'h2': ('short', dict(b=(1530, 812, 1692, 876), poly=[(1536, 860), (1534, 836), (1566, 828), (1574, 836), (1574, 850), (1630, 838), (1634, 820), (1676, 814), (1680, 836), (1682, 850), (1676, 864), (1640, 872), (1580, 870), (1545, 868)], solid=[[(1574, 862), (1580, 850), (1600, 836), (1626, 839), (1636, 853), (1642, 856), (1656, 862), (1658, 868), (1634, 872), (1600, 871), (1576, 867)]], g=870)),
 'h3': ('round', dict(b=(1164, 1196, 1296, 1262), poly=[(1164, 1218), (1194, 1206), (1200, 1198), (1246, 1198), (1250, 1210), (1296, 1212), (1290, 1222), (1262, 1236), (1240, 1246), (1184, 1246), (1174, 1238)], dots=[(1206, 1210, 12), (1227, 1224, 10)], g=1243)),
 'h4': ('round', dict(b=(1440, 1192, 1560, 1250), poly=[(1444, 1218), (1480, 1206), (1504, 1204), (1506, 1194), (1546, 1194), (1548, 1214), (1558, 1226), (1552, 1234), (1520, 1244), (1470, 1242)], g=1241)),
 'h5': ('mid', dict(b=(666, 526, 748, 566), poly=[(668, 556), (674, 534), (690, 528), (712, 530), (744, 542), (746, 556), (712, 562), (680, 564)], g=560)),
 'h6': ('mid', dict(b=(1940, 530, 2058, 568), poly=[(1944, 560), (1960, 548), (2000, 540), (2030, 534), (2052, 536), (2056, 552), (2040, 556), (1990, 560), (1950, 564)], g=560)),
 # 垂在崖邊的（g=None）：上緣 ＝ 石板的邊
 'v1': ('long', dict(b=(474, 178, 748, 394), poly=[(476, 202), (520, 186), (560, 184), (600, 196), (650, 190), (700, 196), (744, 206), (742, 216), (690, 218), (660, 224), (640, 230), (618, 250), (600, 262), (590, 290), (584, 330), (572, 352), (560, 380), (546, 384), (540, 340), (524, 332), (526, 300), (506, 292), (492, 278), (500, 252), (476, 236)], u=(470, 664), e=226)),
 'v2': ('long', dict(b=(938, 180, 1200, 404), poly=[(942, 212), (980, 202), (1006, 186), (1050, 184), (1100, 186), (1130, 192), (1192, 204), (1190, 214), (1150, 218), (1120, 234), (1090, 246), (1090, 280), (1080, 312), (1070, 330), (1070, 400), (1056, 400), (1050, 330), (1030, 324), (1036, 300), (1020, 276), (1016, 250), (980, 232), (944, 226)], u=(984, 1122), e=226)),
 'v3': ('long', dict(b=(1534, 182, 1806, 330), poly=[(1538, 212), (1580, 204), (1610, 196), (1640, 186), (1690, 188), (1740, 200), (1800, 204), (1802, 214), (1752, 222), (1724, 232), (1704, 252), (1700, 290), (1680, 328), (1664, 326), (1660, 290), (1640, 280), (1640, 244), (1610, 236), (1590, 226), (1540, 222)], u=(1604, 1736), e=226)),
 'v4': ('long', dict(b=(2006, 188, 2250, 396), poly=[(2010, 210), (2060, 200), (2090, 190), (2120, 192), (2160, 192), (2200, 200), (2244, 206), (2240, 218), (2210, 228), (2196, 250), (2204, 280), (2198, 292), (2176, 290), (2170, 320), (2160, 340), (2156, 390), (2140, 390), (2140, 340), (2126, 310), (2130, 280), (2114, 262), (2120, 240), (2080, 230), (2040, 220), (2012, 218)], u=(2066, 2220), e=226)),
 'v5': ('mid', dict(b=(900, 552, 1200, 750), poly=[(904, 582), (940, 572), (980, 562), (1010, 554), (1040, 556), (1090, 560), (1120, 568), (1196, 576), (1194, 586), (1130, 592), (1090, 600), (1060, 612), (1044, 640), (1030, 676), (1020, 706), (1020, 744), (1006, 744), (1004, 700), (986, 690), (990, 660), (984, 640), (950, 642), (946, 624), (960, 604), (920, 596)], u=(944, 1124), e=594)),
 'v6': ('mid', dict(b=(1656, 552, 2016, 716), poly=[(1660, 580), (1700, 572), (1740, 566), (1790, 556), (1830, 554), (1880, 560), (1940, 568), (2010, 570), (2008, 580), (1960, 588), (1900, 596), (1870, 610), (1866, 640), (1850, 660), (1846, 680), (1830, 712), (1816, 710), (1814, 660), (1790, 650), (1780, 630), (1776, 606), (1750, 602), (1742, 624), (1734, 622), (1734, 600), (1700, 592), (1664, 588)], u=(1734, 1896), e=594)),
 'v7': ('short', dict(b=(1396, 910, 1708, 1108), poly=[(1398, 928), (1430, 924), (1520, 926), (1532, 918), (1610, 914), (1632, 924), (1700, 924), (1706, 940), (1660, 946), (1640, 958), (1622, 972), (1620, 992), (1612, 1010), (1606, 1040), (1600, 1054), (1596, 1080), (1590, 1106), (1578, 1106), (1578, 1060), (1576, 1040), (1574, 1010), (1560, 996), (1558, 972), (1540, 956), (1480, 950), (1400, 942)], dots=[(1544, 929, 9), (1571, 935, 10.5), (1598, 927.5, 11), (1621, 938, 10), (1594, 953, 10.5)], u=(1512, 1664), e=950)),
 'v8': ('round', dict(b=(1168, 1288, 1304, 1462), poly=[(1170, 1308), (1186, 1296), (1200, 1298), (1208, 1290), (1234, 1290), (1240, 1304), (1258, 1310), (1270, 1314), (1300, 1323), (1302, 1330), (1262, 1336), (1250, 1346), (1228, 1364), (1218, 1384), (1218, 1420), (1216, 1460), (1206, 1460), (1204, 1430), (1190, 1428), (1188, 1396), (1186, 1370), (1180, 1352), (1172, 1330)], dots=[(1220, 1302, 12.5), (1214, 1323, 12), (1193, 1316, 10), (1242, 1318, 10)], u=(1168, 1304), e=1332)),
}
def big(a, f):
    """RGBA 0～255 ➜ 放大 f 倍（用跟老師的畫同一個放大法，線條還是清楚的）"""
    al = a[..., 3] / 255; m = (al > .5).astype(np.uint8); c = a[..., :3].copy(); k = al > .85; n, lb = cv2.distanceTransformWithLabels((~k).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)[0:2] if k.any() else (None, None)
    if lb is not None: idx = np.zeros(lb.max() + 1, np.int64); idx[lb[k]] = np.flatnonzero(k); c = c.reshape(-1, 3)[idx[lb]]; w = np.clip((al - .4) / .45, 0, 1)[..., None]; c = c * (1 - w) + a[..., :3] * w                     # 透明的地方填旁邊的顏色 ➜ 放大以後邊邊不會有灰框
    h, w_ = a.shape[:2]; H, W = int(round(h * f)), int(round(w_ * f)); u = up(c / 255) * 255 if f > .8 else c; ip = cv2.INTER_AREA if u.shape[0] > H else cv2.INTER_CUBIC; u = cv2.resize(u, (W, H), interpolation=ip); A = cv2.resize(al, (W, H), interpolation=cv2.INTER_CUBIC if f > 1 else cv2.INTER_AREA); s = min(.32, .16 * max(1, f)) if f > 1 else 0; A = np.clip((A - s) / (1 - 2 * s), 0, 1); return np.dstack([u.clip(0, 255), A * 255]).astype(np.float32)
def one(k):
    n, d = C[k]; a, o = src(n); H, W = a.shape[:2]; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); yy += o[1]; xx += o[0]; c = a[..., :3]; pl = np.clip(cv2.GaussianBlur(plant(c), (0, 0), .7) * 1.5, 0, 1); q = np.zeros((H, W), np.float32)
    m = cv2.GaussianBlur(pg((H, W), [d['poly']], o), (0, 0), 1.2); m = m * pl
    for x, y, r in d.get('dots', []): m = np.maximum(m, np.clip(r - np.hypot(xx - x, yy - y), 0, 1) * np.clip((c[..., 0] - c[..., 2] - 80) / 20 + (c.min(2) > 160) * 1., 0, 1))
    for s in d.get('solid', []): m = np.maximum(m, cv2.GaussianBlur(pg((H, W), [s], o), (0, 0), .8))
    m = np.minimum(m, a[..., 3] / 255); b = d['b']
    if 'g' in d: m = m * np.clip((d['g'] + 4 - yy) / 12, 0, 1)
    m = np.maximum(m, cv2.morphologyEx(m, cv2.MORPH_CLOSE, E(4)) * np.clip((c.min(2) - 150) / 20, 0, 1))                                      # 白色花瓣中間的洞補起來
    # 小雜點拿掉
    nb, lb, st, _ = cv2.connectedComponentsWithStats((m > .25).astype(np.uint8)); bad = np.isin(lb, [i for i in range(1, nb) if st[i, 4] < 14]); m[bad] = 0
    core = ((plant(c) > .8) | ((c[..., 0] - c[..., 2] > 90) & (c[..., 0] > 190)) | (c[..., 2] - c[..., 0] > 22)) & (m > .6)
    for x, y, rr in d.get('dots', []): core |= (np.hypot(xx - x, yy - y) < rr - 1.5) & (m > .6)
    for s in d.get('solid', []): core |= (pg((H, W), [s], o) > .9)
    core |= (cv2.morphologyEx(core.astype(np.uint8), cv2.MORPH_CLOSE, E(3)) > 0) & (c.min(2) > 150) & (cv2.distanceTransform((m > .3).astype(np.uint8), cv2.DIST_L2, 5) > 5)                                    # 白花的花瓣（在葉子中間的）留著
    if core.any(): _, lb = cv2.distanceTransformWithLabels((~core).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); idx = np.zeros(lb.max() + 1, np.int64); idx[lb[core]] = np.flatnonzero(core); mx, mn = c.max(2), c.min(2); bad = (np.clip((mn - 92) / 22, 0, 1) * np.clip((62 - (mx - mn)) / 18, 0, 1) * (1 - core))[..., None]; c = c * (1 - bad) + c.reshape(-1, 3)[idx[lb]] * bad
    t = np.dstack([c, m * 255]); return t[b[1] - o[1]:b[3] - o[1], b[0] - o[0]:b[2] - o[0]].copy()
def sheet(L, f, bg=(205, 150, 235), W=1500):
    rows = [[]]; w = 0
    for k, a in L:
        v = a[..., :3] * a[..., 3:] / 255 + np.array(bg, np.float32) * (1 - a[..., 3:] / 255); v = np.ascontiguousarray(v.clip(0, 255).astype(np.uint8)[..., ::-1]); cv2.putText(v, k, (3, 13), 0, .45, (0, 0, 255), 1)
        if w and w + v.shape[1] > W: rows.append([]); w = 0
        rows[-1].append(v); w += v.shape[1] + 4
    R = []
    for r in rows: h = max(v.shape[0] for v in r); z = np.full((h + 4, max(W, max(sum(v.shape[1] + 4 for v in q) for q in rows)), 3), 255, np.uint8); x = 0; R.append(z); [(z.__setitem__((slice(0, v.shape[0]), slice(xx, xx + v.shape[1])), v)) for v, xx in zip(r, np.cumsum([0] + [v.shape[1] + 4 for v in r]))]
    cv2.imwrite(f, np.vstack(R), [1, 90])
def cards():
    L = [(k, one(k)) for k in C]; np.savez_compressed(OUT + '/cards.npz', **dict(L)); sheet(L, OUT + '/cards.jpg'); print(len(L), '張')

# ---------- 懸崖：三層岩石（用平台底下的岩石，放大 2 倍左右）＋崖邊垂下來的草、藤。左右可以接起來 ----------
CW, PM = 4096, 204.8                                                                                   # 20 公尺一圈
def over(I, a, x, y, k=1.):
    """把 a（RGBA）蓋上去（I 是乘過透明度的）；左右超出去從另一邊進來"""
    h, w = a.shape[:2]; y0, y1 = max(0, y), min(I.shape[0], y + h); a = a[y0 - y:y1 - y]; al = a[..., 3:] / 255 * k; c = np.dstack([a[..., :3] * al, al * 255]); xs = np.arange(x, x + w) % I.shape[1]; t = I[y0:y1][:, xs]; I[y0:y1, xs] = c + t * (1 - al)
def rock(n, f, fl=False, tint=(1, 1, 1), x0=None, x1=None):
    a, o = src(n); H, W = a.shape[:2]; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); yy += o[1]; xx += o[0]; top = {'long': 262, 'mid': 628, 'short': 985}.get(n)
    t = (yy - top) if top else yy - (1271.5 + 71.5 * np.sqrt(np.clip(1 - ((xx - 1360) / 237.5) ** 2, 0, 1)) + 34); al = a[..., 3] * np.clip(t + .5, 0, 1)
    if x0: al = al * np.clip((xx - x0) / 14, 0, 1) * np.clip((x1 - xx) / 14, 0, 1)
    a = np.dstack([a[..., :3], al]); r = np.nonzero(al.max(1) > 8)[0]; c = np.nonzero(al.max(0) > 8)[0]; a = a[r[0]:r[-1] + 1, c[0]:c[-1] + 1]; a = big(a, f); a = a[:, ::-1] if fl else a; a[..., :3] = (a[..., :3] * np.array(tint, np.float32)).clip(0, 255); return a
def leaf(L, W_, ang, ss=4):
    n = int(np.hypot(L, W_)) + 4; m = np.zeros((n * 2 * ss, n * 2 * ss), np.uint8); t = np.linspace(0, 1, 12); w = np.sin(np.pi * t ** .75) * W_ / 2; P = np.concatenate([np.stack([t * L, w], 1), np.stack([t * L, -w], 1)[::-1]]); a = np.radians(ang); P = P @ np.array([[np.cos(a), np.sin(a)], [-np.sin(a), np.cos(a)]]); P = (P + n) * ss; cv2.fillPoly(m, [np.round(P * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); return cv2.resize(m, (2 * n, 2 * n), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
GR = [(0, (44, 58, 34)), (.2, (62, 82, 40)), (.42, (90, 112, 48)), (.62, (122, 142, 58)), (.8, (152, 166, 70)), (1, (186, 192, 96))]
def gpal(x): X = [g[0] for g in GR]; return np.array([np.interp(x, X, [g[1][i] for g in GR]) for i in range(3)], np.float32)
def fringe(H, y0, R):
    """崖邊一整排往下垂的葉子和草（先畫暗的、再畫亮的）"""
    I = np.zeros((H, CW, 4), np.float32); lib = {k: [leaf(R.uniform(13, 27) * (1.15 if k < 2 else 1), R.uniform(5.5, 10), 90 + R.uniform(-62, 62)) for _ in range(70)] for k in range(5)}; up_ = [leaf(R.uniform(16, 40), R.uniform(3, 5.5), -90 + R.uniform(-34, 40)) for _ in range(60)]
    from paint_ground import nz; n1 = nz(300, 1, 5, CW, 8)[4]; n2 = nz(90, 1, 6, CW, 8)[4]; n3_ = nz(40, 1, 9, CW, 8)[4]; hang = 14 + 84 * np.clip((n1 * .5 + n2 * .38 + n3_ * .22 - .18) / .8, 0, 1) ** 1.5; lit = nz(210, 1, 10, CW, 8)[4] * .7 + nz(60, 1, 11, CW, 8)[4] * .3; hue = nz(500, 1, 8, CW, 8)[4] - .5
    def put(m, x, y, c, a=1.):
        h, w = m.shape; t = np.dstack([np.broadcast_to(c, (h, w, 3)), m[..., None] * 255]); over(I, t.astype(np.float32), int(x - w // 2), int(y - h // 2), a)
    for k, (N, lo, hi, l0) in enumerate([(2600, .1, 1.25, .10), (2600, .0, 1.05, .30), (2600, -.05, .86, .50), (2200, -.12, .64, .70), (1100, -.15, .42, .88)]):
        X = R.rand(N) * CW; T = lo + (hi - lo) * R.rand(N) ** .8; o = np.argsort(-T)
        for j in o: x, t = X[j], T[j]; h_ = hue[int(x) % CW]; c = gpal(np.clip(l0 * .82 + .26 * (lit[int(x) % CW] - .35) + R.normal(0, .045) - .12 * max(0, t - .45), 0, 1)) * np.array([1 + .12 * h_, 1, 1 - .2 * h_], np.float32); put(lib[k][R.randint(70)], x, y0 + t * hang[int(x) % CW], c, R.uniform(.85, 1))
        if k in (1, 2, 3):
            for _ in range(420): x = R.rand() * CW; put(up_[R.randint(60)], x, y0 + R.uniform(-3, 8), gpal(np.clip(l0 + .05 + R.normal(0, .07), 0, 1)), R.uniform(.8, 1))
    return I
def blades(H, CW=2048):
    """一排往上長的草（小路邊、草地後面、石頭腳下）：一叢一叢、高高低低"""
    from paint_ground import nz; R = np.random.RandomState(31); I = np.zeros((H, CW, 4), np.float32); n1 = nz(150, 1, 15, CW, 8)[4]; n2 = nz(46, 1, 16, CW, 8)[4]; tall = np.clip((n1 * .55 + n2 * .6 - .22) / .8, 0, 1); lit = nz(260, 1, 18, CW, 8)[4]; hue = nz(500, 1, 19, CW, 8)[4] - .5; lib = [[leaf(L * R.uniform(.85, 1.1), R.uniform(3.2, 5.6), -90 + R.uniform(-30, 42)) for _ in range(24)] for L in (13, 20, 28, 38, 50, 60)]
    for k, (N, l0, mul) in enumerate([(3300, .20, 1.), (3000, .40, .92), (2600, .60, .80), (1500, .80, .66)]):
        for _ in range(N * CW // 4096): x = R.rand() * CW; t = tall[int(x) % CW] * mul * R.uniform(.45, 1.05); L = lib[int(np.clip(t * 6, 0, 5))]; m = L[R.randint(24)]; h, w = m.shape; c = gpal(np.clip(l0 * .85 + .22 * (lit[int(x) % CW] - .4) + R.normal(0, .05), 0, 1)) * np.array([1 + .12 * hue[int(x) % CW], 1, 1 - .2 * hue[int(x) % CW]], np.float32); q = np.dstack([np.broadcast_to(c, (h, w, 3)), m[..., None] * 255]).astype(np.float32); over(I, q, int(x - w // 2), int(H + 2 - h // 2), 1.)
    J = np.hstack([I[:, -64:], I, I[:, :64]]); q = big(cv2.resize(unp(J), None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), 2.)[:, 64:-64]; q[..., 3] *= np.clip((H - np.arange(H)) / 12., 0, 1)[:, None]; return q
def unp(I): a = I[..., 3:] / 255; return np.dstack([np.where(a > .004, I[..., :3] / np.maximum(a, .004), 0), I[..., 3]]).astype(np.float32)
def solid(q):
    """岩石上緣跟透明的地方補成暗暗的石縫（不會看到天空）"""
    al = q[..., 3]; op = al > 200; top = np.where(op.any(0), op.argmax(0), 0); yy = np.arange(q.shape[0])[:, None]; m = (yy < np.minimum(top, 240) + 3); w = (1 - al / 255) * m; q[..., :3] = q[..., :3] * (1 - w[..., None]) + np.array([46, 38, 34], np.float32) * w[..., None]; q[..., 3] = np.maximum(al, m * 255.); return q
def put(k, v): np.savez_compressed(OUT + '/cl_%s.npz' % k, v.clip(0, 255).astype(np.uint8)); sheet([(k, v[:, :2048]), (k + '2', v[:, 2048:])], OUT + '/cl_%s.jpg' % k, W=2048)
def cliff(k):
    """一步一步做（每一步 1 分鐘左右）：a、b ＝ 兩條岩石；p ＝ 補 b 的一個洞；f ＝ 崖邊一整排葉子；v1～v8 ＝ 垂下來的花藤（一叢 25 秒）；l ＝ 合起來"""
    if k == 'a': A = np.zeros((400, CW, 4), np.float32); a = rock('long', 1.92); over(A, a, 0, 4); b = rock('short', 1.62); over(A, b, int(a.shape[1] / 2 + CW / 2 - b.shape[1] / 2 + 10), 0); put('a', solid(unp(A)))
    if k == 'b': B = np.zeros((430, CW, 4), np.float32); over(B, rock('round', 2.15, tint=(.97, .98, 1.02)), 3440, 0); over(B, rock('short', 2.0, True, (.98, .98, 1.0)), 2470, 0); over(B, rock('mid', 2.1), -60, 0); put('b', solid(unp(B)))
    if k == 'p':                                                                                          # b 那一條：圓平台的岩石上緣是弧形，上面空一塊 ➜ 後面墊一塊 a 的大石頭
        B = np.load(OUT + '/cl_b.npz')['arr_0'].astype(np.float32); A = np.load(OUT + '/cl_a.npz')['arr_0'].astype(np.float32); dk = (np.abs(B[..., :3] - (46, 38, 34)).max(2) < 5) & (np.arange(430)[:, None] < 152); dk[:, :3960] = 0; dk[:, 4052:] = 0; B[..., 3][dk] = 0; I = np.zeros_like(B); q = A[:300, np.arange(-34, 456) % CW].copy(); xx = np.arange(490); q[..., 3] *= np.clip(np.minimum(xx, 489 - xx) / 5, 0, 1); q[..., :3] *= .92; over(I, q, 3772, 0); over(I, B, 0, 0); B = unp(I)
        def back(t, o, sh):
            """石頭中間、齒輪中間看得到天空的小洞 ➜ 後面墊暗暗的石頭（只墊在石頭的輪廓裡面，樹根、藤旁邊不墊）"""
            h = t.shape[0]; op = cv2.morphologyEx((np.hstack([t[..., 3]] * 3) > 128).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (67, 67)))[:, CW:2 * CW]; bt = h - 1 - op[::-1].argmax(0); bt = np.minimum.reduce([np.roll(bt, i) for i in range(-24, 25, 4)]); m = ((np.arange(h)[:, None] < bt - 5) & op.any(0)).astype(np.uint8); m = cv2.morphologyEx(np.hstack([m] * 3), cv2.MORPH_OPEN, np.ones((3, 25), np.uint8))[:, CW:2 * CW].astype(np.float32); m = cv2.GaussianBlur(m, (0, 0), .8); q = np.zeros((h, CW, 4), np.float32); k = min(h, o.shape[0]); z = np.roll(o, sh, 1)[:k]; q[..., :3] = (44, 38, 38); a = z[..., 3:] / 255; q[:k, :, :3] = z[..., :3] * a * .56 + q[:k, :, :3] * (1 - a); q[..., 3] = m * 255; J = np.zeros((h, CW, 4), np.float32); over(J, q, 0, 0); over(J, t, 0, 0); return unp(J)
        B2 = back(B, A, 700); A2 = back(A, B, 1500); put('b', B2); put('a', A2)
    if k == 'f': F = fringe(330, LY0, np.random.RandomState(12)); f = big(cv2.resize(unp(F), None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), 2.); put('f', f)
    if k in WF: a, q = hang(np.load(OUT + '/cards.npz')[k].astype(np.float32), k); np.savez_compressed(OUT + '/vine_%s.npz' % k, a=a.clip(0, 255).astype(np.uint8), x=q)
    if k == 'l':
        f = np.load(OUT + '/cl_f.npz')['arr_0'].astype(np.float32); L = np.dstack([f[..., :3] * f[..., 3:] / 255, f[..., 3]]); vb = {n: np.load(OUT + '/vine_%s.npz' % n) for n in WF}; x = 90; seq = ['v2', 'v6', 'v1', 'v8', 'v5', 'v3', 'v4', 'v7', 'v6', 'v2', 'v3']; rs = np.random.RandomState(4)
        for i, n in enumerate(seq):
            d = C[n][1]; g = rs.uniform(1.02, 1.32); a = vb[n]['a'].astype(np.float32); w0 = (d.get('u', (d['b'][0], d['b'][2]))[1] - d.get('u', (d['b'][0], d['b'][2]))[0]) * g; q0 = float(vb[n]['x']) * g; q0 = a.shape[1] * g / 1.42 - q0 - w0 if i % 3 == 1 else q0; q = np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]]); a = unp(cv2.resize(q, None, fx=g / 1.42, fy=g / 1.42, interpolation=cv2.INTER_AREA)); a = a[:, ::-1] if i % 3 == 1 else a; over(L, a, int(x - q0), int(LY0 + 5 - (d['e'] - d['b'][1]) * g - HQ * g / 1.42)); x += CW / len(seq) * rs.uniform(.80, 1.2)
        L *= np.clip((np.arange(L.shape[0]) - ROW['l'][0]) / 7., 0, 1)[:, None, None]; put('l', unp(L))                 # 圖的最上面慢慢不見，不會切平
# 花藤：白色小花在哪裡（切下來那一張的 x、y、半徑）；橘色、藍色的花用顏色找
WF = {'v1': [], 'v2': [(174, 31, 7)], 'v3': [(97, 20, 8), (110, 23, 8), (132, 17, 10), (149, 24, 7), (130, 37, 11), (195, 31, 10)], 'v4': [(158, 18, 10), (180, 30, 10), (153, 38, 12)], 'v5': [(53, 33, 10), (87, 27, 11), (75, 42, 9)], 'v6': [(118, 19, 10), (165, 19, 13), (196, 24, 9), (141, 35, 11)], 'v7': [(147, 21, 10), (202, 17, 11), (224, 27, 11), (197, 43, 11)], 'v8': [(25, 28, 10), (74, 31, 9)]}
HQ = 40                                                                                                # 花藤四周多留幾格（畫葉子用）
def hang(a, n, f=1.42):
    """花藤（放大 f 倍）：石板的淺色邊、上面的灰霧拿掉，左右兩頭收起來；邊邊重新畫一圈葉子和草（顏色跟旁邊的草一樣，都在花的後面）"""
    d = C[n][1]; b = d['b']; h, w = a.shape[:2]; c = a[..., :3]; R = np.random.RandomState(ord(n[1])); r_, g_, b_ = c[..., 0], c[..., 1], c[..., 2]; mn = c.min(2); al = a[..., 3] / 255; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); e = d['e'] - b[1]; u0, u1 = [v - b[0] for v in d.get('u', (b[0], b[2]))]
    fl = ((((r_ - b_ > 85) & (r_ > 180) & (r_ > g_ + 28)) | ((b_ - r_ > 12) & (b_ > 105) & (b_ > g_ + 6))) & (al > .5)).astype(np.uint8); fl = cv2.morphologyEx(fl, cv2.MORPH_OPEN, E(2))
    for x, y, q in WF[n]: fl |= cv2.morphologyEx(((np.hypot(xx - x, yy - y) < q) & ((mn > 138) | ((r_ > 180) & (r_ - b_ > 50)))).astype(np.uint8), cv2.MORPH_CLOSE, E(2))
    fl = cv2.morphologyEx(fl, cv2.MORPH_CLOSE, E(2)); k, lb, st, _ = cv2.connectedComponentsWithStats(fl); fl[np.isin(lb, [i for i in range(1, k) if st[i, 4] < 26])] = 0; fl[yy > e + 18] = 0
    # 上面那一塊草：只留綠色的（淺色的石頭邊、灰灰的不要），再收 1 格；下面的藤：綠色的葉子＋深色的描線
    sat = c.max(2) - mn; green = ((g_ > r_ - 3) & (g_ - b_ > 20)) | ((sat > 84) & (r_ < g_ + 24)); up_ = yy < e + 9; gr = (green & (al > .5) & up_).astype(np.uint8); gr = cv2.morphologyEx(cv2.morphologyEx(gr, cv2.MORPH_CLOSE, E(3)), cv2.MORPH_OPEN, E(3)); wob = cv2.GaussianBlur(R.rand(h, 2).astype(np.float32), (1, 0), 0, sigmaY=3.); wob = (wob - .5) * 60; dy = np.clip((e + 6 - yy) / (e + 6), 0, 1); hw = (u1 - u0) / 2 * np.sqrt(np.clip(1 - .72 * dy ** 2, 0, 1)); mid = (u0 + u1) / 2
    gr[(xx < mid - hw + wob[:, :1]) | (xx > mid + hw + wob[:, 1:])] = 0; gr = cv2.erode(gr, E(1)); vine = ((al > .6) & (yy > e - 6) & (((g_ > r_ - 1) & (g_ - b_ > 10)) | ((c.max(2) < 82) & (g_ - b_ > 7))) & (xx > u0 - 4) & (xx < u1 + 4)).astype(np.uint8); vine = cv2.morphologyEx(cv2.morphologyEx(vine, cv2.MORPH_CLOSE, E(1)), cv2.MORPH_OPEN, np.ones((2, 2), np.uint8)); m = cv2.morphologyEx(gr | fl, cv2.MORPH_CLOSE, E(3)); cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(m, cs, -1, 1, -1); m = np.maximum(m, vine); k, lb, st, _ = cv2.connectedComponentsWithStats(m); m[np.isin(lb, [i for i in range(1, k) if st[i, 4] < 48])] = 0
    # 裡面淺色的點 ➜ 旁邊草的顏色
    fd = cv2.dilate(fl, E(1)) > 0; ok = ((green & ~fd & (m > 0)) | (fl > 0) | ((yy > e + 9) & (m > 0))); _, lb = cv2.distanceTransformWithLabels((~ok).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); idx = np.zeros(lb.max() + 1, np.int64); idx[lb[ok]] = np.flatnonzero(ok); q = cv2.GaussianBlur((~ok).astype(np.float32), (0, 0), .6)[..., None]; c = c * (1 - q) + c.reshape(-1, 3)[idx[lb]] * q
    t = np.pad(np.dstack([c, cv2.GaussianBlur(m.astype(np.float32), (0, 0), .55) * 255]), ((8, 8), (8, 8), (0, 0))); t = big(t, f); H, W = t.shape[:2]; Q = HQ - int(round(8 * f)); I = np.zeros((H + 2 * Q, W + 2 * Q, 4), np.float32); over(I, t, Q, Q)
    F = cv2.resize(np.pad(fl, 8).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC); F = np.pad(np.clip(cv2.GaussianBlur(F, (0, 0), .8) * 1.5 - .2, 0, 1), Q); M = I[..., 3] / 255; G_ = cv2.resize(np.pad((green & ~(cv2.dilate(fl, E(3)) > 0) & (m > 0)).astype(np.float32), 8), (W, H), interpolation=cv2.INTER_AREA); G_ = np.pad(G_, Q) * M; B = cv2.GaussianBlur(I[..., :3] * G_[..., None], (0, 0), 9) / np.maximum(cv2.GaussianBlur(G_ * np.maximum(M, .01), (0, 0), 9), .004)[..., None]; B = B.clip(0, 255); ey = HQ + e * f
    N = np.zeros_like(I); cs, _ = cv2.findContours((M > .5).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); S = []
    for P in cs:
        P = P[:, 0].astype(np.float32)
        if len(P) < 60: continue
        T = np.roll(P, -4, 0) - np.roll(P, 4, 0); T /= np.hypot(*T.T)[:, None] + 1e-3; nx, ny = T[:, 1], -T[:, 0]; ins = M[np.clip((P[:, 1] + ny * 4).astype(int), 0, M.shape[0] - 1), np.clip((P[:, 0] + nx * 4).astype(int), 0, M.shape[1] - 1)] > .5; nx, ny = np.where(ins, -nx, nx), np.where(ins, -ny, ny); S.append(np.stack([P[:, 0], P[:, 1], nx, ny], 1)[P[:, 1] < ey + 12])
    S = np.concatenate(S)
    def put(x, y, an, l, wd, g):
        m_ = leaf(l, wd, an); hh, ww = m_.shape; col = B[int(np.clip(y, 0, B.shape[0] - 1)), int(np.clip(x, 0, B.shape[1] - 1))]; col = np.array([max(col[0], 60), max(col[1], 74), max(col[2], 34)]) * .75 + gpal(.6) * .25; over(N, np.dstack([np.broadcast_to((col * g).clip(0, 255), (hh, ww, 3)), m_[..., None] * 255]).astype(np.float32), int(x - ww / 2), int(y - hh / 2))
    for k, (dn, g0) in enumerate([(.34, .72), (.36, .90), (.32, 1.06), (.12, 1.20)]):                   # 先畫暗的、再畫亮的；上面 ＝ 往上長的草，下面 ＝ 往下垂的葉子，兩頭兩種都有
        for i in R.permutation(len(S))[:int(len(S) * dn)]:
            x, y, nx, ny = S[i]; g = g0 * R.uniform(.92, 1.08); hi = ny < -.5 or (ny < .45 and R.rand() < .5)
            if hi: e_ = R.uniform(1, 10); put(x - nx * e_ + R.uniform(-3, 3), y - ny * e_ + (2 if ny > -.5 else 0), -90 + nx * 22 + R.uniform(-28, 30), R.uniform(10, 21) * (1 if ny < -.5 else .86), R.uniform(2.8, 4.6), g * (1.06 if k > 1 else 1))
            else: e_ = R.uniform(0, 8); put(x - nx * e_, y - ny * e_, 90 - nx * 30 + R.uniform(-48, 48), R.uniform(9, 17), R.uniform(4.4, 7.4), g * .90)
    N = big(cv2.resize(unp(N), None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), 2.); N = np.pad(N, ((0, max(0, I.shape[0] - N.shape[0])), (0, max(0, I.shape[1] - N.shape[1])), (0, 0)))[:I.shape[0], :I.shape[1]]; N[..., 3] *= 1 - F; over(I, N, 0, 0); return unp(I), HQ / f + u0
LY0 = 88                                                                                               # 崖邊那一條：第 88 列 ＝ 草地的高度
# ---------- 存成遊戲用的圖 ----------
CH = 1024; ROW = {'a': (0, 310), 'b': (0, 376), 'l': (28, 330)}                                          # 每一條留下哪幾列
# 從老師的畫切下來的東西：[圖裡放大幾倍, 幾像素 ＝ 一公尺（原圖）, 踩在地上的那一列（從下面數、原圖像素）, 搖多少]
PR = {'col': (.9, 282, 26, 0), 'col2': (.9, 293, 30, 0), 'bal': (.9, 297, 20, 0), 'arch': (.95, 170, 14, 0), 'arr': (1, 158, 12, 0), 'rockp': (.9, 284, 22, 0), 'rockq': (.88, 300, 14, 0), 'clump': (.74, 345, 26, .5), 'bushl': (.64, 390, 40, .55), 'bushr': (.64, 394, 36, .55), 'delp': (.72, 350, 14, .9)}
# 兩叢花：本來被畫的邊邊切成方方的一塊 ➜ 照 cut 留下來（中間高、兩邊往下斜），新的邊（lf）和暗暗平平的地方畫上一片一片葉子（都在花的後面）；gy ＝ 花中間的灰石頭拿掉
MD = {'bushl': dict(cut=[(4, 600), (12, 524), (34, 446), (66, 380), (106, 326), (165, 292), (235, 272), (305, 256), (375, 246), (430, 238), (462, 212), (452, 40), (960, 40), (960, 600)], lf=[[(4, 600), (12, 524), (34, 446), (66, 380), (106, 326), (165, 292), (235, 272), (305, 256), (375, 246), (430, 240), (476, 252), (520, 282), (575, 290), (650, 286), (704, 296)], [(800, 330), (850, 320), (905, 360), (922, 430), (944, 500), (956, 600)]], gy=[(462, 40, 720, 300)]),
      'bushr': dict(cut=[(-6, 440), (2, 366), (26, 322), (78, 300), (122, 284), (134, 236), (104, 186), (84, 150), (84, 0), (610, 0), (640, 26), (698, 78), (736, 152), (752, 240), (770, 340), (800, 440)], lf=[[(-6, 440), (2, 366), (26, 322), (78, 300), (122, 284), (134, 236), (112, 190)], [(560, 40), (600, 34), (640, 44), (698, 88), (736, 152), (752, 240), (770, 340), (800, 440)]], gy=[(170, 40, 262, 130), (40, 180, 170, 312)], fi=[(16, 440), (18, 372), (40, 338), (86, 314), (134, 298), (148, 240), (124, 196), (210, 196), (210, 440)])}
def mound(a, k):
    d = MD[k]; h, w = a.shape[:2]; R = np.random.RandomState(9); a = a.copy(); c = a[..., :3]; g = ((c.max(2) - c.min(2) < 26) & (c.mean(2) < 120)).astype(np.uint8); z = np.zeros((h, w), np.uint8)
    for x0, y0, x1, y1 in d['gy']: z[y0:y1, x0:x1] = g[y0:y1, x0:x1]
    z = cv2.morphologyEx(cv2.morphologyEx(z, cv2.MORPH_OPEN, E(2)), cv2.MORPH_CLOSE, E(5)); a[..., 3] *= 1 - np.clip(cv2.GaussianBlur(z.astype(np.float32), (0, 0), 1.6) * 1.6, 0, 1); keep = (a[..., 3] > 60).astype(np.uint8); n, lb, st, _ = cv2.connectedComponentsWithStats(keep); keep[np.isin(lb, [i for i in range(1, n) if st[i, 4] < 700])] = 0; a[..., 3] *= cv2.dilate(keep, E(2))
    m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [np.array(d['cut'], np.int32)], 1); a[..., 3] *= cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2); Q = 60; I = np.zeros((h + Q, w + 2 * Q, 4), np.float32)
    fl = ((c[..., 0] > c[..., 1] + 14) | (c[..., 2] > c[..., 1] + 10) | (c.min(2) > 105)).astype(np.uint8) & (a[..., 3] > 60); fl = cv2.dilate(cv2.morphologyEx(fl, cv2.MORPH_OPEN, E(2)), E(3)); F = np.zeros((h + Q, w + 2 * Q), np.float32); F[Q:, Q:-Q] = cv2.GaussianBlur(fl.astype(np.float32), (0, 0), 1.5); F = 1 - np.clip(F * 1.4, 0, 1)
    G = np.array([(30, 46, 32), (46, 66, 38), (70, 90, 46), (100, 116, 58), (134, 142, 76)], np.float32); no = cv2.GaussianBlur(R.rand(h // 22 + 3, w // 22 + 3).astype(np.float32), (0, 0), .8); no = cv2.resize((no - no.min()) / (no.max() - no.min()), (w, h), interpolation=cv2.INTER_CUBIC)
    S = []
    for P0 in d['lf']:
        P1 = np.array(P0, np.float32); q = np.r_[0, np.cumsum(np.hypot(*np.diff(P1, axis=0).T))]; t = np.arange(0, q[-1], 3.); X = np.stack([np.interp(t, q, P1[:, 0]), np.interp(t, q, P1[:, 1])], 1); T = np.gradient(X, axis=0); T /= np.hypot(*T.T)[:, None] + 1e-3; S.append(np.hstack([X, np.stack([T[:, 1], -T[:, 0]], 1)]))
    S = np.concatenate(S)
    def put(x, y, nx, ny, L, tone, cover):
        an = np.degrees(np.arctan2(ny, nx)) + R.normal(0, 34); l = R.uniform(*L); f = leaf(l, l * R.uniform(.34, .50), an); hh, ww = f.shape; cc = np.array([np.interp(np.clip(tone, 0, 1) * 4, range(5), G[:, i]) for i in range(3)]) * np.array([R.uniform(.94, 1.10), 1, R.uniform(.92, 1.08)]); yy, xx = np.mgrid[0:hh, 0:ww]; r = np.radians(an); u = ((xx - ww / 2) * np.cos(r) + (yy - hh / 2) * np.sin(r)) / l; v = ((yy - hh / 2) * np.cos(r) - (xx - ww / 2) * np.sin(r)) / l
        col = cc[None, None] * (.80 + .30 * np.clip(u, 0, 1) + .10 * (v < 0))[..., None]; x0, y0 = int(x + Q - ww / 2), int(y + Q - hh / 2)
        if cover:
            Y, X_ = np.clip(np.arange(y0, y0 + hh), 0, F.shape[0] - 1), np.clip(np.arange(x0, x0 + ww), 0, F.shape[1] - 1); f = f * F[Y][:, X_]
        over(I, np.dstack([col.clip(0, 255), f * 255]).astype(np.float32), x0, y0)
    for i in R.permutation(len(S))[:len(S) // 3]: x, y, nx, ny = S[i]; e = R.uniform(-2, 14); put(x - nx * e, y - ny * e, nx, ny, (22, 46), .16 + .30 * max(0, -.5 * nx - .8 * ny) + R.normal(0, .07), 0)
    if 'fi' in d: f = np.zeros((h, w), np.uint8); cv2.fillPoly(f, [np.array(d['fi'], np.int32)], 1); over(I, np.dstack([np.broadcast_to(G[1] * .92, (h, w, 3)), cv2.GaussianBlur(f.astype(np.float32), (0, 0), 3) * 255]).astype(np.float32), Q, Q)
    over(I, a, Q, Q); C_ = []
    while len(C_) < 620:
        x, y = R.rand() * w, R.rand() * h
        if not m[int(y), int(x)] or fl[int(y), int(x)] or a[int(y), int(x), 3] < 90: continue
        dd = np.hypot(S[:, 0] - x, S[:, 1] - y); i = dd.argmin()
        if R.rand() > np.exp(-dd[i] / 95.) + .05: continue
        C_.append((y + R.uniform(-60, 60) - dd[i] * -.4, x, y, S[i, 2], S[i, 3], dd[i]))
    for _, x, y, nx, ny, e in sorted(C_, reverse=True): put(x, y, nx * .7, ny * .7 - .3, (18, 42), .10 + .52 * no[int(y), int(x)] ** 1.3 + .26 * max(0, -.5 * nx - .8 * ny) * np.exp(-e / 50) - .10 * (y / h) + R.normal(0, .06), 1)
    q = crop(unp(I)[:h + Q]); return big(cv2.resize(np.pad(q, ((8, 0), (8, 8), (0, 0))), None, fx=.6, fy=.6, interpolation=cv2.INTER_AREA), 1 / .6)
def lift(a, k):
    """太暗的地方提亮一點（帶一點綠），不會變成一團黑"""
    c = a[..., :3]; l = c.max(2, keepdims=True) / 255; a = a.copy(); a[..., :3] = (255 * (c / 255) ** (1 - .22 * k) + (1 - np.clip(l * 1.6, 0, 1)) ** 2 * np.array([26, 40, 16]) * k).clip(0, 255); return a
def crop(a, t=10): r = np.nonzero((a[..., 3] > t).any(1))[0]; c = np.nonzero((a[..., 3] > t).any(0))[0]; return a[r[0]:r[-1] + 1, c[0]:c[-1] + 1]
def shelf(L, W, H, pad=4):
    """一張一張排進空的地方（大的先放，放最剛好的那一格）；試幾種順序，用最矮的"""
    def go(key):
        F = [(0, 0, W - pad, 4096)]; pos = {}; top = 0
        for k, a in sorted(L, key=key):
            h, w = a.shape[0] + pad, a.shape[1] + pad; q = [(y + h, min(w_ - w, h_ - h), x, y) for x, y, w_, h_ in F if w_ >= w and h_ >= h]
            if not q: return None, 1 << 20
            _, _, X, Y = min(q); pos[k] = (X + pad, Y + pad); top = max(top, Y + h + pad); N = []
            for x, y, w_, h_ in F:
                if X >= x + w_ or X + w <= x or Y >= y + h_ or Y + h <= y: N.append((x, y, w_, h_)); continue
                N += [t for t in ((x, y, X - x, h_), (X + w, y, x + w_ - X - w, h_), (x, y, w_, Y - y), (x, Y + h, w_, y + h_ - Y - h)) if t[2] > 12 and t[3] > 12]
            F = [a for i, a in enumerate(N) if not any(i != j and b[0] <= a[0] and b[1] <= a[1] and b[0] + b[2] >= a[0] + a[2] and b[1] + b[3] >= a[1] + a[3] and (a != b or j < i) for j, b in enumerate(N))]
        return pos, top
    return min((go(f) for f in (lambda q: -q[1].shape[0], lambda q: -q[1].shape[0] * q[1].shape[1], lambda q: -max(q[1].shape[:2]), lambda q: -q[1].shape[1])), key=lambda t: t[1])
def webp(A, f, q=88): from PIL import Image; Image.fromarray(A.clip(0, 255).astype(np.uint8), 'RGBA').save(f, quality=q, method=6, alpha_quality=92, exact=True); print(os.path.basename(f), A.shape, os.path.getsize(f) // 1024, 'KB')
def bleed(a):
    """透明的地方填最近的顏色（縮小、壓縮的時候邊邊才不會變灰）"""
    k = a[..., 3] > 200; d, lb = cv2.distanceTransformWithLabels((~k).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); idx = np.zeros(lb.max() + 1, np.int64); idx[lb[k]] = np.flatnonzero(k); c = a[..., :3].reshape(-1, 3)[idx[lb]]; w = a[..., 3:] / 255; o = a.copy(); o[..., :3] = a[..., :3] * w + c * (1 - w); return o
def relief(a, n=50, m=6):
    """凹凸：亮的石頭面往外、暗的石縫往裡；越下面越往裡收。單位 ＝ 公分，n 欄 × m 列"""
    h, w = a.shape[:2]; l = a[..., :3].mean(2) * (a[..., 3] / 255); q = np.hstack([l[:, -200:], l, l[:, :200]]); b = cv2.GaussianBlur(q, (0, 0), 20)[:, 200:-200]; b = np.clip((b - 52) / 52, 0, 1); o = []
    for j in range(m):
        y = int(round(j / (m - 1) * (h - 1))); t = j / (m - 1)
        for i in range(n): o.append(int(round(26 * b[y, int((i + .0) * w / n) % w] + 10 * np.sin(np.pi * min(1, t * 1.6)) - 46 * t ** 2)))
    return o
# 草地上的小花：花頭從老師的畫切下來（bushr、bushl 那兩叢），縮小，站在細細的莖上。以前畫在地上，從旁邊看會變成一條一條斜斜的線
HEAD = {'w': [('bushr', 355, 290, 60), ('bushr', 265, 392, 50), ('bushr', 490, 382, 64)], 'b': [('bushl', 258, 470, 54), ('bushl', 300, 548, 40), ('bushl', 138, 437, 38)], 'o': [('bushl', 430, 428, 54), ('bushl', 432, 568, 52), ('bushl', 605, 548, 56), ('bushl', 718, 480, 50)]}
FL = {'f1': ('wwwwwww', 150, 1), 'f2': ('oowow', 128, 2), 'f3': ('bbbwb', 122, 3), 'f4': ('wwobww', 168, 4), 'f5': ('ooo', 92, 5), 'f6': ('wwww', 104, 6)}
def head(kd, i):
    k, x, y, r = HEAD[kd][i % len(HEAD[kd])]; a = cv2.cvtColor(cv2.imread(ENV + '/pl/z1/pr_%s.png' % k, -1), cv2.COLOR_BGRA2RGBA).astype(np.float32)[y - r - 6:y + r + 6, x - r - 6:x + r + 6]; c = a[..., :3]; yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]] - (r + 6); yc = (c[..., 0] - c[..., 2] > 45) & (c[..., 0] > 105)
    m = {'w': (c.min(2) > 104) | (yc & (np.hypot(xx, yy) < r * .42)), 'b': (c[..., 2] > 92) & (c[..., 2] - c[..., 0] > 22) | (np.hypot(xx, yy) < r * .25), 'o': yc}[kd] & (np.hypot(xx, yy) < r + 2); m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, E(3)); n, lb, st, _ = cv2.connectedComponentsWithStats(m); m = (lb == 1 + st[1:, 4].argmax()).astype(np.uint8); cn, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); m = cv2.drawContours(np.zeros_like(m), cn, -1, 1, -1); al = np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.3) * 2.2 - .75, 0, 1)
    g = {'w': (1.34, 1.27, 1.16), 'b': (1.42, 1.44, 1.34), 'o': (1.30, 1.30, 1.12)}[kd]; return np.dstack([(c * np.array(g, np.float32)).clip(0, 252), al * 255]).astype(np.float32)
def lawnfl(k):
    kinds, w, sd = FL[k]; R = np.random.RandomState(sd * 7); Q = 3; H = 56; W2 = w * Q; I = np.zeros((H * Q, W2, 4), np.float32); n = len(kinds)
    def put(m, x, y, c, a=1.): h, w_ = m.shape; x0, y0 = int(x - w_ // 2), int(y - h // 2); x0 = min(max(0, x0), W2 - w_ - 1); over(I, np.dstack([np.broadcast_to(np.array(c, np.float32), (h, w_, 3)), m[..., None] * 255]).astype(np.float32), x0, y0, a)
    env = lambda x: np.sqrt(max(0, 1 - (2 * x / W2 - 1) ** 2)); by = (H - 5) * Q
    for i in range(int(w * .55)): x = R.uniform(.03, .97) * W2; e = env(x); l = R.uniform(.25, 1.) * 21 * Q * e + 5 * Q; put(leaf(l, R.uniform(2.2, 3.8) * Q, -90 + R.uniform(-38, 38)), x, by + 1 * Q, gpal(np.clip(.26 + .40 * R.rand(), 0, 1)), R.uniform(.8, 1))
    P = [((i + .5 + R.uniform(-.26, .26)) / n * W2 * .86 + W2 * .07, kinds[i]) for i in range(n)]; P = [(x, by - (9 + 25 * env(x) * R.uniform(.55, 1.)) * Q, kd, R.uniform(19, 25.5) * (1.06 if kd == 'o' else 1) * Q) for x, kd in P]; P.sort(key=lambda q: q[1])
    for x, y, kd, d in P:
        bx = x + R.uniform(-5, 5) * Q; t = np.linspace(0, 1, 14); xs = bx + (x - bx) * t ** 1.6; ys = by + (y - by) * t; m = np.zeros(I.shape[:2], np.uint8); cv2.polylines(m, [np.round(np.stack([xs, ys], 1) * 16).astype(np.int32)], False, 255, int(1.5 * Q), cv2.LINE_AA, 4); over(I, np.dstack([np.broadcast_to(np.array([72, 96, 42], np.float32), m.shape + (3,)), m]).astype(np.float32), 0, 0)
        a = head(kd, R.randint(9)); a = a[:, ::-1] if R.rand() < .5 else a; f = d / a.shape[1]; hh = max(3, int(a.shape[0] * f * R.uniform(.62, .86))); ww = max(3, int(a.shape[1] * f)); q = np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]]); q = cv2.resize(q, (ww, hh), interpolation=cv2.INTER_AREA); x0 = min(max(1, int(x - ww / 2)), W2 - ww - 2); over(I, unp(q), x0, max(1, int(y - hh / 2)))
    for i in range(int(w * .30)): x = R.uniform(.04, .96) * W2; e = env(x); put(leaf(R.uniform(.35, 1.) * 13 * Q * e + 4 * Q, R.uniform(2.2, 3.6) * Q, -90 + R.uniform(-44, 44)), x, by + 1 * Q, gpal(np.clip(.46 + .36 * R.rand(), 0, 1)), R.uniform(.8, 1))
    q = cv2.resize(I, (w, H), interpolation=cv2.INTER_AREA); J = np.zeros((H + 24, w + 24, 4), np.float32); J[12:-12, 12:-12] = q; q = big(cv2.resize(unp(J), None, fx=.75, fy=.75, interpolation=cv2.INTER_AREA), 4 / 3.)[12:12 + H, 12:12 + w]; q[..., 3] *= np.clip((H - 1 - np.arange(H)) / 5., 0, 1)[:, None]; return q
def save():
    T = {k: np.load(OUT + '/cl_%s.npz' % k)['arr_0'] for k in 'abl'}; A = np.zeros((CH, CW, 4), np.float32); y = 6; J = {'w': CW, 'ppm': PM, 'c': {}, 'p': {}}
    for k in 'abl':
        a, b = ROW[k]; q = T[k][a:b].astype(np.float32)
        if k == 'a': q[300:, 2600:2760, 3] = 0; nb, lb, st, _ = cv2.connectedComponentsWithStats((q[..., 3] > 30).astype(np.uint8)); bad = np.isin(lb, [i for i in range(1, nb) if st[i, 4] < 900 and st[i, 1] > 120]); q[bad, 3] = 0
        q[-8:, :, 3] *= np.linspace(1, 0, 8)[:, None]; h = q.shape[0]; q = bleed(q); A[y:y + h] = q
        if k != 'l': A[y - 6:y] = q[:1]
        J['c'][k] = [round(1 - (y + .5) / CH, 5), round(1 - (y + h - .5) / CH, 5), round(h / PM, 3)] + ([] if k == 'l' else [relief(q)]); y += h + 10
    J['c']['l'].append(round((LY0 - ROW['l'][0]) / PM, 3)); print('懸崖用到第', y, '列'); webp(A, ROOT + '/env/z1c.webp', 86)
    L = []; cs = np.load(OUT + '/cards.npz'); W, H = 2048, 1024
    for k in cs:
        if k[0] == 'v': continue
        d = C[k][1]; a = cs[k]; r = np.nonzero((a[..., 3] > 10).any(1))[0]; b = a.shape[0] - 1 - r[-1]; L.append((k, crop(a))); J['p'][k] = [253, d['b'][3] - d['g'] - b, .55 if 'solid' in d else 1]
    for k, (sc, pm, ft, sw) in PR.items():
        a = cv2.cvtColor(cv2.imread(ENV + '/pl/z1/pr_%s.png' % k, -1), cv2.COLOR_BGRA2RGBA).astype(np.float32); a = crop(a)
        if k in MD: a = np.load(OUT + '/bush_%s.npz' % k)['arr_0'].astype(np.float32)
        elif k in ('clump', 'delp'): a = lift(a, .7)
        if sc < 1: q = np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]]); a = unp(cv2.resize(q, None, fx=sc, fy=sc, interpolation=cv2.INTER_AREA))
        L.append((k, a)); J['p'][k] = [round(pm * sc, 1), round(ft * sc, 1), sw]
    for k in FL: a = lawnfl(k); r = np.nonzero((a[..., 3] > 10).any(1))[0]; b = a.shape[0] - 1 - r[-1]; L.append((k, crop(a))); J['p'][k] = [253, 4 - b, 1]
    yy, xx = np.mgrid[0:40, 0:112].astype(np.float32); e = np.clip(1 - np.hypot((xx - 55.5) / 54, (yy - 19.5) / 18.5), 0, 1); sh = np.dstack([np.broadcast_to(np.array([34, 44, 44], np.float32), (40, 112, 3)), 150 * (e * e * (3 - 2 * e))]).astype(np.float32); L.append(('sh', sh)); J['p']['sh'] = [100, 0, 0]
    g = blades(66); gy = H - 66 - 4; pos, yb = shelf(L, W, gy - 4); print('卡片用到第', yb, '列（最多', gy, '）'); assert yb <= gy; A = np.zeros((H, W, 4), np.float32)
    for k, a in L: x, y = pos[k]; h, w = a.shape[:2]; A[y:y + h, x:x + w] = a; J['p'][k] = [x, y, w, h] + J['p'][k]
    A[gy:gy + 66] = g; J['g'] = [round(1 - (gy + .5) / H, 5), round(1 - (gy + 64) / H, 5)]; al = A[..., 3].copy(); A = bleed(A); A[..., 3] = al; webp(A, ROOT + '/env/z1p.webp', 90); cv2.imwrite(OUT + '/z1p.png', cv2.cvtColor(A.clip(0, 255).astype(np.uint8), cv2.COLOR_RGBA2BGRA)); sheet([('p', A)], OUT + '/z1p.jpg', W=2048)
    f = ROOT + '/terr.js'; s = open(f, encoding='utf8').read(); k = '/*PLY*/'; j = json.dumps(J, separators=(',', ':'), default=float); assert s.count(k) == 2, '先在 terr.js 放好 /*PLY*/…/*PLY*/'; a = s.index(k) + len(k); b = s.index(k, a); open(f, 'w', encoding='utf8').write(s[:a] + j + s[b:]); print('位置表', len(j), '字')
if __name__ == '__main__':
    what = sys.argv[1]
    if what == 'cards': cards()
    if what == 'cliff': [cliff(k) for k in sys.argv[2:] or ['a', 'b', 'p', 'f'] + list(WF) + ['l']]
    if what == 'bush':
        for k in MD: a = cv2.cvtColor(cv2.imread(ENV + '/pl/z1/pr_%s.png' % k, -1), cv2.COLOR_BGRA2RGBA).astype(np.float32); a = lift(mound(crop(a), k), 1.); np.savez_compressed(OUT + '/bush_%s.npz' % k, a.clip(0, 255).astype(np.uint8)); print(k, a.shape)
    if what == 'save': save()
    if what == 'fl': sheet([(k, lawnfl(k)) for k in FL], OUT + '/fl.jpg', bg=(122, 134, 66))
