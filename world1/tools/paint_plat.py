# world1/tools/paint_plat.py — 老師的「浮空石板平台」圖 ➜ 有真的厚度的 3D 平台（env/plat.webp ＋ terr.js 裡的位置表 PLT）
#   python paint_plat.py key [名字…]   ➜ 去背（淺灰底、深色描邊：照顏色算透明度，不用任何模型，記憶體約 200 MB）
#   python paint_plat.py cut [名字…]   ➜ 切開：石板（花草拿掉、補好）、下面的岩石（藤、齒輪拿掉）、花草卡片、每一塊石頭前後的深度
#   python paint_plat.py gear          ➜ 完整的齒輪（畫裡只看得到一半，用輻條的對稱拼回來）
#   python paint_plat.py save [名字…]  ➜ 排成 env/plat.webp、把位置表寫進 terr.js 的 /*PLT*/…/*PLT*/
import os, sys, json, numpy as np, cv2
SRC = '/tmp/claude-0/s/371507992290/scratchpad/w1src/platforms.png'; OUT = '/tmp/claude-0/s/371507992290/scratchpad/env/plt'
E = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
# 每一座：box ＝ 在圖裡的哪一塊
BOX = {'long': (120, 60, 2620, 450), 'mid': (620, 420, 2110, 800), 'short': (930, 795, 1790, 1150), 'round': (1100, 1185, 1620, 1500)}
SLAB = {'long': [(268, 129), (2440, 129), (2470, 152), (2577, 212), (2577, 250), (2560, 256), (150, 256), (143, 215), (200, 180), (232, 152)], 'mid': [(726, 497), (1992, 497), (2012, 516), (2074, 588), (2070, 622), (650, 622), (646, 585), (690, 540)],
        'short': [(1012, 853), (1708, 853), (1722, 880), (1737, 908), (1766, 955), (1756, 980), (963, 980), (956, 950), (978, 905)], 'round': [(1270, 1210), (1440, 1210), (1560, 1245), (1597, 1275), (1597, 1320), (1560, 1350), (1360, 1376), (1160, 1350), (1123, 1318), (1123, 1270), (1170, 1235)]}   # 石板（上面＋正面的邊）
CLIP = {'mid': [(600, 440), (2150, 440), (2150, 800), (600, 800)]}                                     # 別座掉下來的樹根不要
def key(n):
    x0, y0, x1, y1 = BOX[n]; A = cv2.imread(SRC)[y0:y1, x0:x1, ::-1].astype(np.float32); d = np.abs(A - 218).max(2); far = cv2.erode((d < 7).astype(np.uint8), E(3)) > 0
    w = far.astype(np.float32); B = np.dstack([cv2.GaussianBlur(A[..., c] * w, (0, 0), 25) for c in range(3)]) / np.maximum(cv2.GaussianBlur(w, (0, 0), 25), 1e-3)[..., None]; q = cv2.GaussianBlur(w, (0, 0), 25) < .02; B[q] = (218, 218, 217); D = np.abs(A - B).max(2)
    m0 = (D > 9).astype(np.uint8); nb, lb, st, _ = cv2.connectedComponentsWithStats(1 - cv2.morphologyEx(m0, cv2.MORPH_CLOSE, E(1)), connectivity=4); bg = np.zeros(D.shape, bool)
    for i in range(1, nb):
        r = lb == i
        if st[i, 4] > 4000 or (st[i, 4] > 12 and np.median(D[r]) < 5.5): bg |= r                                                          # 大片的底、還有東西中間透出來的底（齒輪的洞、樹根的洞）
    q = np.zeros(D.shape, np.uint8); cv2.fillPoly(q, [np.array(SLAB[n], np.int32) - (x0, y0)], 1); st_ = q == 0; lum = (A - B).min(2); bg |= st_ & (D < 11) & (lum < 6)              # 石板以外的地方：跟底一樣灰的都是底（石板上面有淺灰色的石頭，不可以這樣判斷）
    solid = ~cv2.dilate(bg.astype(np.uint8), E(2)).astype(bool) & (~st_ | (D > 52) | (lum > 12)); h, w_ = D.shape; best = D.copy(); F = A.copy()
    for dy in range(-2, 3):                                                                                                               # 邊邊的顏色 ＝ 附近 2 格裡面「跟底最不一樣」的那一格（細細的草、樹根也對）
        for dx in range(-2, 3):
            if dy * dy + dx * dx > 5: continue
            q = np.roll(np.roll(D, dy, 0), dx, 1); g = np.roll(np.roll(A, dy, 0), dx, 1); u = q > best; best[u] = q[u]; F[u] = g[u]
    v = F - B; a = np.clip(((A - B) * v).sum(2) / np.maximum((v * v).sum(2), 60), 0, 1); a = np.clip((a - .06) / .9, 0, 1); a[best < 26] = 0; a = np.where(solid, 1, a); a[bg & (D < 5)] = 0
    C = np.where(solid[..., None], A, F); nb, lb, st, _ = cv2.connectedComponentsWithStats((a > .1).astype(np.uint8)); a[np.isin(lb, [i for i in range(1, nb) if st[i, 4] < 40])] = 0
    if n in CLIP: q = np.zeros(D.shape, np.uint8); cv2.fillPoly(q, [np.array(CLIP[n], np.int32) - (x0, y0)], 1); a[q == 0] = 0
    o = np.dstack([np.clip(C, 0, 255), a * 255]).round().astype(np.uint8); cv2.imwrite(OUT + '/%s.png' % n, cv2.cvtColor(o, cv2.COLOR_RGBA2BGRA)); return o

# ---------- 切開：石板（花草拿掉）、下面的岩石（垂下來的藤、齒輪拿掉）、花草卡片、齒輪、前後深度 ----------
# yb 石板最後面、ye 石板上面跟正面的交界、yf 正面的下緣；lx/rx ＝ [最後面, 最前面] 的左右邊；hy ＝ 地平線在第幾列（把透視拉平用）；S ＝ 一公尺幾格
P = {
 'short': dict(yb=853, ye=957, yf=981, lx=(1005, 956), rx=(1715, 1766), S=253, sd=1186, slab=(948, 846, 1776, 986), under=(976, 979, 1748, 1144),
   clone=[((1361, 1457), (1070, 1184)), ((1184, 1273), (1541, 1652))],
   cards={ # 名字: 方框、裡面哪裡、腳踩在第幾列（None ＝ 掛在石板正面）、還要加的整塊（石頭）、搖多少
     'bl': dict(b=(1028, 806, 1228, 874), poly=[(1034, 842), (1048, 830), (1070, 826), (1072, 808), (1092, 808), (1116, 832), (1140, 838), (1165, 842), (1200, 848), (1222, 848), (1224, 858), (1180, 862), (1130, 872), (1060, 868), (1040, 860)], g=868, sw=.6),
     'br': dict(b=(1530, 812, 1692, 876), poly=[(1536, 860), (1534, 836), (1566, 828), (1574, 836), (1574, 850), (1630, 838), (1634, 820), (1676, 814), (1680, 836), (1682, 850), (1676, 864), (1640, 872), (1580, 870), (1545, 868)], solid=[(1574, 862), (1580, 850), (1600, 836), (1626, 839), (1636, 853), (1642, 856), (1656, 862), (1658, 868), (1634, 872), (1600, 871), (1576, 867)], g=871, sw=.5),
     'sl': dict(b=(960, 884, 1006, 916), poly=[(960, 884), (1004, 884), (1004, 914), (960, 914)], g=911, sw=.5),
     'fl': dict(b=(1054, 916, 1234, 1028), poly=[(1056, 950), (1064, 940), (1090, 930), (1115, 922), (1150, 922), (1180, 926), (1232, 920), (1232, 942), (1200, 946), (1172, 950), (1140, 964), (1134, 985), (1134, 1010), (1124, 1026), (1110, 1026), (1106, 990), (1098, 970), (1084, 960)], g=None, sw=.5),
     'fr': dict(b=(1396, 910, 1708, 1108), poly=[(1398, 928), (1430, 924), (1520, 926), (1532, 918), (1610, 914), (1632, 924), (1700, 924), (1706, 940), (1660, 946), (1640, 958), (1622, 972), (1620, 992), (1612, 1010), (1606, 1040), (1600, 1054), (1596, 1080), (1590, 1106), (1578, 1106), (1578, 1060), (1576, 1040), (1574, 1010), (1560, 996), (1558, 972), (1540, 956), (1480, 950), (1400, 942)], g=None, sw=.6)},
   dots=[(1544, 929, 9), (1571, 935, 10.5), (1598, 927.5, 11), (1621, 938, 10), (1594, 953, 10.5), (1129, 935.5, 12.5)],                                                                                                     # 一朵一朵的花（圓心、半徑）
   under_cut=[[(1092, 979), (1136, 979), (1136, 1012), (1126, 1027), (1110, 1027), (1102, 990)], [(1556, 979), (1624, 979), (1622, 996), (1614, 1012), (1608, 1042), (1600, 1056), (1576, 1056), (1574, 1010), (1558, 998)]],      # 從石板掛下來的藤（在前面那一層，這裡補石頭）
   under_none=[[(1577, 1057), (1597, 1057), (1597, 1108), (1574, 1108)], [(1124, 1047.5), (1134, 1042.5), (1157, 1040), (1172, 1047), (1190, 1057), (1203, 1065), (1213, 1077), (1219, 1091), (1219, 1098), (1134, 1098), (1131, 1070), (1122, 1057)]], stretch=1.0, tip=.62, zt=.80, hw=1.485,
   rocks=[([(985, 981), (1030, 981), (1042, 1000), (1050, 1018), (1008, 1016)], .34, .10), ([(1032, 981), (1075, 981), (1085, 1000), (1100, 1020), (1108, 1036), (1090, 1047), (1052, 1022), (1045, 1002)], .54, .12), ([(1110, 981), (1150, 985), (1165, 1010), (1190, 1034), (1215, 1035), (1200, 1050), (1172, 1046), (1155, 1040), (1118, 1046), (1108, 1030)], .46, .05),
          ([(1146, 985), (1228, 985), (1238, 1000), (1246, 1012), (1215, 1034), (1185, 1035), (1165, 1015), (1155, 1000)], .66, .16), ([(1195, 1050), (1212, 1042), (1215, 1058), (1290, 1060), (1298, 1095), (1262, 1104), (1222, 1090), (1212, 1076)], .10, .08), ([(1252, 1005), (1275, 992), (1360, 984), (1368, 1000), (1366, 1030), (1352, 1052), (1325, 1068), (1300, 1060), (1270, 1040), (1256, 1022)], .80, .20),
          ([(1296, 1062), (1322, 1071), (1346, 1059), (1366, 1078), (1400, 1106), (1355, 1131), (1312, 1114), (1300, 1096)], .50, .12), ([(1338, 1062), (1368, 1038), (1392, 1050), (1396, 1065), (1372, 1080), (1352, 1078)], .68, .12), ([(1370, 984), (1440, 984), (1438, 1005), (1428, 1022), (1398, 1030), (1385, 1040), (1370, 1032)], .78, .16), ([(1443, 984), (1505, 984), (1500, 1010), (1482, 1030), (1455, 1050), (1436, 1040), (1430, 1022)], .76, .16),
          ([(1400, 1060), (1425, 1025), (1435, 1045), (1452, 1056), (1450, 1080), (1434, 1104), (1404, 1106), (1410, 1085)], .46, .10), ([(1592, 984), (1680, 984), (1680, 1010), (1670, 1030), (1622, 1053), (1600, 1053), (1590, 1040)], .50, .12), ([(1682, 984), (1738, 984), (1712, 1016), (1676, 1026), (1672, 1015)], .34, .08)], pocket=.16, rk=(982, 1741), n=(39, 9),
   gears=[(1165, 1046, 45, .06, 9, 0), (1250, 1022, 44, .24, -11, 1), (1297, 1068, 18, .30, 26, 1), (1490, 1033, 42, .24, 12, 1), (1554, 992, 43, .26, -12, 1)]),                                                                    # 中心、半徑、前後、一秒轉幾度、1 ＝ 在石頭的洞裡
}
P['round'] = dict(round=1, S=253, cx=1360, cy=1271.5, a=237.5, b=71.5, rim=31, slab=(1118, 1194, 1604, 1382), under=(1140, 1330, 1582, 1486), rk=(1144, 1579), n=(25, 8), yb=1200, ye=1343, yf=1374, tip=.4, zt=.8, hw=.86,
   rot=[(196, 254, 40), (296, 338, -42), (112, 158, -43), (30, 72, 44), (-8, 8, 20)],                                                                    # 花草蓋住的地方 ➜ 從圓盤上轉幾度以外抄過來（θ 0 ＝ 右、90 ＝ 前面）
   cards={'bl': dict(b=(1164, 1196, 1296, 1262), poly=[(1164, 1218), (1194, 1206), (1200, 1198), (1246, 1198), (1250, 1210), (1296, 1212), (1290, 1222), (1262, 1236), (1240, 1246), (1184, 1246), (1174, 1238)], g=1244, sw=.5),
     'br': dict(b=(1440, 1192, 1560, 1250), poly=[(1444, 1218), (1480, 1206), (1504, 1204), (1506, 1194), (1546, 1194), (1548, 1214), (1558, 1226), (1552, 1234), (1520, 1244), (1470, 1242)], g=1242, sw=.6),
     'fl': dict(b=(1168, 1288, 1304, 1462), poly=[(1170, 1308), (1186, 1296), (1200, 1298), (1208, 1290), (1234, 1290), (1240, 1304), (1258, 1310), (1270, 1314), (1300, 1323), (1302, 1330), (1262, 1336), (1250, 1346), (1228, 1364), (1218, 1384), (1218, 1420), (1216, 1460), (1206, 1460), (1204, 1430), (1190, 1428), (1188, 1396), (1186, 1370), (1180, 1352), (1172, 1330)], g=None, sw=.5),
     'fr': dict(b=(1434, 1290, 1562, 1448), poly=[(1436, 1322), (1470, 1309), (1476, 1294), (1490, 1300), (1506, 1300), (1520, 1308), (1550, 1308), (1552, 1330), (1536, 1352), (1534, 1372), (1556, 1374), (1556, 1400), (1540, 1418), (1526, 1410), (1514, 1444), (1504, 1444), (1510, 1410), (1512, 1360), (1500, 1334), (1440, 1328)], g=None, sw=.6)},
   dots=[(1206, 1210, 12), (1227, 1224, 10), (1220, 1302, 12.5), (1214, 1323, 12), (1193, 1316, 10), (1242, 1318, 10), (1499, 1313, 9)],
   under_cut=[[(1182, 1340), (1232, 1340), (1222, 1376), (1216, 1398), (1190, 1398)], [(1506, 1336), (1536, 1336), (1534, 1380), (1526, 1404), (1512, 1404)]],
   under_none=[[(1100, 1395), (1205, 1392), (1229, 1409), (1232, 1500), (1100, 1500)], [(1212, 1404), (1229, 1409), (1246, 1428), (1262, 1436), (1282, 1444), (1296, 1446), (1296, 1470), (1200, 1470)], [(1452, 1441), (1494, 1405), (1512, 1406), (1521, 1402), (1552, 1374), (1620, 1360), (1620, 1500), (1446, 1500)],
     [(1222, 1396), (1246, 1403), (1262, 1401), (1272, 1400), (1288, 1384), (1302, 1420), (1311, 1448), (1300, 1470), (1215, 1470)], [(1440, 1441), (1452, 1430), (1466, 1412), (1478, 1403), (1492, 1399), (1500, 1404), (1500, 1470), (1430, 1470), (1436, 1444)]],
   rocks=[], pocket=.3, gears=[(1267, 1410, 41, .34, 9, 0), (1452, 1408, 44, .30, -8, 0)])
def pg(shape, L, o, ss=4):
    m = np.zeros((shape[0] * ss, shape[1] * ss), np.uint8)
    for q in L: cv2.fillPoly(m, [np.round((np.array(q, np.float64) - o) * ss).astype(np.int32)], 255)
    return cv2.resize(m, (shape[1], shape[0]), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
def plant(C):
    """花草的顏色（綠、藍、橘、黃、白花瓣）➜ 0～1"""
    r, g, b = C[..., 0], C[..., 1], C[..., 2]; gr = np.clip((g - np.maximum((r + b) / 2, b + 14) - 5) / 11, 0, 1); ye = np.clip((np.minimum(r, g) - b - 52) / 20, 0, 1) * (g > r * .62); bl = np.clip((b - r - 22) / 20, 0, 1); og = np.clip((r - b - 92) / 25, 0, 1); wh = np.clip((np.minimum(np.minimum(r, g), b) - 214) / 14, 0, 1); return np.maximum.reduce([gr, ye, bl, og, wh])
def rd(n): x0, y0, _, _ = BOX[n]; a = cv2.cvtColor(cv2.imread(OUT + '/%s.png' % n, -1), cv2.COLOR_BGRA2RGBA).astype(np.float32); return a, np.array([x0, y0])
def tel(I, m, r=4): return cv2.inpaint(I.clip(0, 255).astype(np.uint8), (m > .15).astype(np.uint8), r, cv2.INPAINT_TELEA).astype(np.float32)
def crop(a, o, b): return a[b[1] - o[1]:b[3] - o[1], b[0] - o[0]:b[2] - o[0]].copy()
def cut(n):
    q = P[n]; A, o = rd(n); S = q['S']; H, W = A.shape[:2]; R = {}; C, al = A[..., :3].copy(), A[..., 3] / 255; pl = cv2.GaussianBlur(plant(C), (0, 0), .7) * (al > .05)
    dots = np.zeros((H, W), np.float32); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); yy += o[1]; xx += o[0]
    for x_, y_, r_ in q.get('dots', []): dots = np.maximum(dots, np.clip(r_ - np.hypot(xx - x_, yy - y_), 0, 1))
    # 花草卡片
    clean = C.copy(); rm = np.zeros((H, W), np.float32)
    for k, d in q['cards'].items():
        m = cv2.GaussianBlur(pg((H, W), [d['poly']], o), (0, 0), 1.2) * np.clip(pl * 1.5, 0, 1)
        if 'solid' in d: m = np.maximum(m, pg((H, W), [d['solid']], o))
        m = np.maximum(m, dots * pg((H, W), [[(d['b'][0], d['b'][1]), (d['b'][2], d['b'][1]), (d['b'][2], d['b'][3]), (d['b'][0], d['b'][3])]], o) * np.clip((C[..., 0] - C[..., 2] - 80) / 20 + (C.min(2) > 160) * 1., 0, 1))
        m = np.minimum(m, al); g = d['g']; b = d['b']
        if g: yy = np.arange(H)[:, None] + o[1]; m = m * np.clip((g + 2 - yy) / 7, 0, 1)
        t = np.dstack([C, m * 255]); R[k] = crop(t, o, b)
        if g: rm = np.maximum(rm, cv2.dilate(m, E(2)))
    rm = np.maximum(rm, cv2.dilate(dots, E(2))); inn = cv2.erode((al > .9).astype(np.uint8), E(3)) > 0; sl = pg((H, W), [SLAB[n]], o); clean = tel(clean, np.maximum(rm, ((~inn) & (cv2.dilate(rm, E(6)) > .1)) * 1.), 3); sa = np.where(cv2.dilate(rm, E(4)) > .1, np.minimum(1, sl), al)
    for (a0, a1), (b0, b1) in q.get('clone', []):                                                    # 正面被藤蓋住的石塊 ➜ 用旁邊完整的一塊
        y0, y1 = q['ye'] - 17 - o[1], q['yf'] + 6 - o[1]; s_ = clean[y0:y1, a0 - o[0]:a1 - o[0]]; w = b1 - b0; t = cv2.resize(s_, (w, y1 - y0), interpolation=cv2.INTER_CUBIC); m = np.clip(np.minimum(np.arange(w), w - 1 - np.arange(w)) / 3., 0, 1)[None, :] * np.clip(np.arange(y1 - y0) / 3., 0, 1)[:, None]; d = clean[y0:y1, b0 - o[0]:b1 - o[0]]; d[:] = d * (1 - m[..., None]) + t * m[..., None]
    if q.get('round'):
        th = np.degrees(np.arctan2((yy - q['cy']) / q['b'], (xx - q['cx']) / q['a'])); base = C.copy(); w = cv2.GaussianBlur((cv2.dilate(np.maximum(pl, dots), E(4)) > .12).astype(np.float32), (0, 0), 1.6)[..., None]; ux = np.clip((xx - q['cx']) / q['a'], -.9995, .9995); er = q['b'] * np.sqrt(1 - ux ** 2); tt = yy - q['cy'] - er; rr = np.hypot(ux, (yy - q['cy']) / q['b'])
        for a0, a1, dl in q['rot']:
            t = np.where(tt > 0, np.degrees(np.arccos(ux)), th % 360); m = ((t - a0) % 360 < (a1 - a0) % 360).astype(np.float32); m = cv2.GaussianBlur(m, (0, 0), 2)[..., None]; t2 = np.radians(t + dl); sx = np.where(tt > 0, q['cx'] + q['a'] * np.cos(t2), q['cx'] + q['a'] * rr * np.cos(t2)); sy = np.where(tt > 0, q['cy'] + q['b'] * np.sin(t2) + tt, q['cy'] + q['b'] * rr * np.sin(t2)); f = cv2.remap(base, (sx - o[0]).astype(np.float32), (sy - o[1]).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); k = w * m
            lo = cv2.GaussianBlur(base.mean(2), (0, 0), 14); fl_ = cv2.GaussianBlur(f.mean(2), (0, 0), 14); clean = clean * (1 - k) + f * np.clip(lo / np.maximum(fl_, 20), .8, 1.2)[..., None] ** .5 * k
        edge = np.where(tt > 0, 0, 1); ins = np.maximum(np.clip((1.012 - rr) * 60, 0, 1), (np.clip(q['rim'] + 2 - tt, 0, 1) * (tt > -2) * (np.abs(xx - q['cx']) < q['a'] + 1)).astype(np.float32)); sa = np.where(w[..., 0] > .02, np.minimum(1, ins), al)
    out = pg((H, W), [[(0, 0), (4000, 0), (4000, q['yf'] + 3), (0, q['yf'] + 3)]], o); up = np.arange(H)[:, None] + o[1] < q['yb'] - (3 if not q.get('round') else 2); sa = sa * (out if not q.get('round') else ((yy - q['cy'] - q['b'] * np.sqrt(np.clip(1 - ((xx - q['cx']) / q['a']) ** 2, 0, 1))) < q['rim'] + 2.5)); sa = np.where(up, 0, sa); R['slab'] = crop(np.dstack([clean, sa * 255]), o, q['slab'])
    # 下面的岩石
    U = C.copy(); ua = al.copy(); m = pg((H, W), q['under_cut'], o); vm = m * cv2.dilate((pl > .2).astype(np.float32), E(3)); gm = np.zeros((H, W), np.float32); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); yy += o[1]; xx += o[0]
    for cx, cy, r0, z, sp, pk in q['gears']: gm = np.maximum(gm, np.clip(r0 + 5 - np.hypot(xx - cx, yy - cy), 0, 1))
    gm = gm * (1 - pg((H, W), [L for L, z0, b in q['rocks'] if z0 > .6], o))
    gold = (np.clip((C[..., 0] - C[..., 2] - 34) / 12, 0, 1) * np.clip((C[..., 0] - 88) / 20, 0, 1)) * gm; gold = cv2.dilate(gold, E(3)); ring = np.zeros((H, W), np.float32)
    for cx, cy, r0, z, sp, pk in q['gears']:
        d = np.hypot(xx - cx, yy - cy); near = d < r0 + 4; hole = near & (gold > .3); pit = np.array([52, 43, 37], np.float32)
        if pk: big = (cv2.morphologyEx(hole.astype(np.uint8), cv2.MORPH_CLOSE, E(9)) > 0) & (gm > .5); ring = np.maximum(ring, big * 1.)
    U = tel(U, vm, 5); w = cv2.GaussianBlur(ring, (0, 0), 1.5)[..., None]; U = U * (1 - w) + (np.array([50, 41, 36], np.float32) + (cv2.GaussianBlur(np.random.RandomState(3).randn(H, W).astype(np.float32), (0, 0), 3) * 22)[..., None]) * w
    no = pg((H, W), q.get('under_none', []), o); ua = ua * (1 - no); ua = np.where(np.arange(H)[:, None] + o[1] < q['yf'] - 2, 0, ua) if not q.get('round') else np.where(yy < q['cy'] + q['b'] * np.sqrt(np.clip(1 - ((xx - q['cx']) / q['a']) ** 2, 0, 1)) + q['rim'] - 6, 0, ua); 
    rock = cv2.morphologyEx((ua > .5).astype(np.uint8), cv2.MORPH_OPEN, E(8)); nb, lb, st, _ = cv2.connectedComponentsWithStats(rock); rock = lb == (1 + np.argmax(st[1:, 4])); R['under'] = crop(np.dstack([U, ua * 255]), o, q['under'])
    # 前後：每一塊石頭鼓出來多少（公尺）
    if q.get('round'):                                                                                 # 圓的：像一個往下收的圓錐，亮的石頭往前鼓
        xn = np.clip((xx - q['cx']) / S / q['hw'], -1, 1); er = q['cy'] + q['b'] * np.sqrt(np.clip(1 - ((xx - q['cx']) / q['a']) ** 2, 0, 1)) + q['rim']; h = np.clip((yy - er) / (1479 - er).clip(8), 0, 1.1); lum = cv2.GaussianBlur(U.mean(2), (0, 0), 3); Z = q['zt'] * np.sqrt(1 - xn ** 2) * (1 - .82 * h ** 1.35) + np.clip((lum - 85) / 90, -.5, .7) * .09; R['z'] = cv2.GaussianBlur(Z.astype(np.float32), (0, 0), 3); R['rock'] = rock.astype(np.float32); np.savez_compressed(OUT + '/cut_%s.npz' % n, **R); dbg(n, R, q, o); return R
    xc = (q['lx'][1] + q['rx'][1]) / 2; xn = np.abs((xx - xc) / S) / q['hw']; e = np.sqrt(np.clip(1 - xn ** 5, 0, 1)); h = np.clip((yy - q['yf']) / S / q['tip'], 0, 1.3); base = q['zt'] * .62 * (1 - .7 * h ** 1.5); Z = np.maximum(base * .55, q['pocket'] * 1.); Z = np.where(ring > .4, q['pocket'], Z)
    for L, z0, b in q['rocks']:
        m = (pg((H, W), [L], o) > .5).astype(np.uint8); d = cv2.distanceTransform(m, cv2.DIST_L2, 5); dm = max(d.max(), 1); Z = np.where(m > 0, z0 - b * .6 + b * np.sqrt(np.clip(1 - (1 - d / dm) ** 2, 0, 1)) - .10 * h, Z)
    lum = cv2.GaussianBlur(U.mean(2), (0, 0), 3); Z += np.clip((lum - 90) / 90, -.4, .6) * .07; Z = cv2.GaussianBlur(Z.astype(np.float32), (0, 0), 3.5) * e
    R['z'] = Z; R['rock'] = rock.astype(np.float32); np.savez_compressed(OUT + '/cut_%s.npz' % n, **R); dbg(n, R, q, o); return R
def dbg(n, R, q, o):
    T = []
    for k, a in R.items():
        if a.ndim == 3: b = np.zeros_like(a[..., :3]); b[:] = (205, 150, 235); v = a[..., :3] * a[..., 3:] / 255 + b * (1 - a[..., 3:] / 255)
        else: v = np.repeat((a / max(a.max(), .01) * 255)[..., None], 3, 2)
        v = np.ascontiguousarray(v.clip(0, 255).astype(np.uint8)[..., ::-1]); v = cv2.resize(v, None, fx=1.7, fy=1.7, interpolation=cv2.INTER_CUBIC); cv2.putText(v, k, (4, 16), 0, .5, (0, 0, 255), 1); T.append(v)
    rows = []; r = []; w = 0
    for t in T:
        if w and w + t.shape[1] > 1480: rows.append(r); r = []; w = 0
        r.append(t); w += t.shape[1]
    rows.append(r); W = max(sum(t.shape[1] for t in r) for r in rows); L = []
    for r in rows: h = max(t.shape[0] for t in r); z = np.full((h, W, 3), 255, np.uint8); x = 0; [z.__setitem__((slice(0, t.shape[0]), slice(xx, xx + t.shape[1])), t) for t, xx in zip(r, np.cumsum([0] + [t.shape[1] for t in r]))]; L.append(z)
    cv2.imwrite(OUT + '/dbg_%s.jpg' % n, np.vstack(L), [1, 90])

# ---------- 完整的齒輪：畫裡只看得到一半，拿「一根輻條＋兩齒」那 45 度轉八次拼成一整個，中間的渦卷用另一個看得到全部的 ----------
def gear(N=124):
    A = cv2.imread(SRC)[..., ::-1].astype(np.float32); ca, cb = (1508.68, 313.82), (1240.06, 311.95); Rt = 55.; K = 3; n = N * K; yy, xx = np.mgrid[0:n, 0:n].astype(np.float32); d = (np.hypot(xx - n / 2 + .5, yy - n / 2 + .5)) / (n / 2) * (Rt + 3); t = np.degrees(np.arctan2(yy - n / 2 + .5, xx - n / 2 + .5)) % 360
    def smp(c, r, a): a = np.radians(a); return cv2.remap(A, (c[0] + r * np.cos(a)).astype(np.float32), (c[1] + r * np.sin(a)).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    a0 = 59.; u = (t - a0) % 45; I = smp(ca, d, a0 + u); w = np.clip(1 - u / 6, 0, 1)[..., None]; I = I * (1 - w) + smp(ca, d, a0 + 45 + u) * w            # 接縫慢慢換過去
    k = 13.6 / 17.2; hub = smp(cb, d * k, t); lo = cv2.GaussianBlur(hub.mean(2), (0, 0), 5 * K); hub = hub * np.clip(118 / np.maximum(lo, 20), .8, 2.0)[..., None] * np.array([1.05, .98, .88], np.float32); hw = np.clip((17.0 - d) / 1.2, 0, 1)[..., None]; I = I * (1 - hw) + hub * hw; I = I.clip(0, 255)
    r_, g_, b_ = I[..., 0], I[..., 1], I[..., 2]; gold = np.clip((r_ - b_ - 26) / 14, 0, 1) * np.clip((r_ - 78) / 22, 0, 1); gold = np.maximum(gold, (d < 16.6) * 1.); gold = np.where(d > Rt + .5, 0, gold); m = (cv2.GaussianBlur(gold.astype(np.float32), (0, 0), 1.3) > .45).astype(np.uint8); nb, lb, st, _ = cv2.connectedComponentsWithStats(m); m = (lb == 1 + np.argmax(st[1:, 4])).astype(np.uint8);
    o = cv2.dilate(m, E(int(1.5 * K))); a = cv2.GaussianBlur(o.astype(np.float32), (0, 0), K * .45); f = cv2.GaussianBlur(m.astype(np.float32), (0, 0), K * .4)[..., None]; L = np.array([44, 34, 26], np.float32); C = (I * 1.06).clip(0, 255) * f + L * (1 - f)
    C = cv2.resize(C * a[..., None], (N, N), interpolation=cv2.INTER_AREA); a = cv2.resize(a, (N, N), interpolation=cv2.INTER_AREA); C = C / np.maximum(a, .02)[..., None]; g = np.dstack([C.clip(0, 255), a * 255]); np.save(OUT + '/gear.npy', g.astype(np.float32)); b = np.zeros((N, N, 3), np.float32); b[:] = (205, 150, 235); v = np.hstack([g[..., :3] * g[..., 3:] / 255 + z * (1 - g[..., 3:] / 255) for z in (b, b * 0 + 40)]); cv2.imwrite(OUT + '/gear.jpg', cv2.resize(v, None, fx=5, fy=5, interpolation=cv2.INTER_CUBIC).clip(0, 255).astype(np.uint8)[..., ::-1], [1, 92]); return g

# ---------- 排成一張圖集＋位置表（寫進 terr.js 的 /*PLT*/…/*PLT*/）----------
def pack(names, AW=1024, AH=1024):
    R = []; T = {}
    for n in names:
        z = np.load(OUT + '/cut_%s.npz' % n); q = P[n]; R += [(n, 'slab', z['slab'], q['slab']), (n, 'under', z['under'], q['under'])] + [(n, k, z[k], d['b']) for k, d in q['cards'].items()]
    R.append(('', 'gear', np.load(OUT + '/gear.npy'), (0, 0, 124, 124))); R.sort(key=lambda r: -r[2].shape[0]); A = np.zeros((AH, AW, 4), np.float32); pad = 5; sh = []; pos = {}
    for n, k, a, b in R:                                                                                   # 一層一層排
        h, w = a.shape[0] + pad * 2, a.shape[1] + pad * 2; ok = False
        for s_ in sh:
            if s_[1] >= h and s_[2] + w <= AW: x, y = s_[2], s_[0]; s_[2] += w; ok = True; break
        if not ok:
            y = sum(s_[1] for s_ in sh); x = 0; assert y + h <= AH, ('放不下', n, k, y, h); sh.append([y, h, w])
        e = cv2.copyMakeBorder(a, pad, pad, pad, pad, cv2.BORDER_REPLICATE) if k == 'slab' else cv2.copyMakeBorder(a, pad, pad, pad, pad, cv2.BORDER_CONSTANT); A[y:y + h, x:x + w] = e; pos[n, k] = (x + pad - b[0], y + pad - b[1])   # 圖裡的座標 ＋ 這個 ＝ 圖集裡的座標
    print('用到', sum(s_[1] for s_ in sh), '/', AH, [tuple(s_) for s_ in sh]); o = A.clip(0, 255).round().astype(np.uint8); return o, pos
def grid(n, z, nx, ny):
    """石頭那一層的網格：一欄一欄（x 像素、最低到哪一列）＋前後（公分）"""
    q = P[n]; o = np.array(BOX[n][:2]); U = z['under']; ub = q['under']; Z, rock = z['z'], z['rock'] > .5; X = np.linspace(q['rk'][0], q['rk'][1], nx); H = Z.shape[0]; out = []; al = U[..., 3] > 20
    for i, x in enumerate(X):
        a, b = (X[max(0, i - 1)] + x) / 2 if i else x, (X[min(nx - 1, i + 1)] + x) / 2; c = al[:, max(0, int(X[max(0, i - 1)]) - ub[0]):int(X[min(nx - 1, i + 1)]) - ub[0] + 2]; ys = np.nonzero(c.any(1))[0]; bot = (ys.max() + 2 if len(ys) else 4) + ub[1]; k = rock[:, max(0, int(x) - o[0] - 2):int(x) - o[0] + 3]; yr = np.nonzero(k.any(1))[0]; rb = (yr.max() + o[1]) if len(yr) else q['yf'] + 2; out.append((x, bot, rb))
    zz = []; top = [q['yf'] - 2 if not q.get('round') else q['cy'] + q['b'] * (max(0, 1 - ((x - q['cx']) / q['a']) ** 2)) ** .5 + q['rim'] - 5 for x in X]
    if q.get('round'): out = [(x, max(bot, t + 2), max(min(rb, bot), t + 1)) for (x, bot, rb), t in zip(out, top)]
    for j in range(ny):
        for (x, bot, rb), t in zip(out, top):
            y = t + (bot - t) * j / (ny - 1); yy = min(y, max(rb - 3, t + 2)); zz.append(int(round(100 * Z[int(np.clip(yy - o[1], 0, H - 1)), int(np.clip(x - o[0], 0, Z.shape[1] - 1))])))
    return out, zz
def table(names, pos, AW, AH):
    T = {'w': AW, 'h': AH, 'g': [pos['', 'gear'][0], pos['', 'gear'][1], 124]}
    for n in names:
        q = P[n]; z = np.load(OUT + '/cut_%s.npz' % n); nx, ny = q.get('n', (33, 9)); C, zz = grid(n, z, nx, ny); T[n] = dict(**{k: q[k] for k in ('S', 'yb', 'ye', 'yf', 'lx', 'rx', 'sd', 'round', 'cx', 'cy', 'a', 'b', 'rim') if k in q}, s=pos[n, 'slab'], u=pos[n, 'under'], nx=nx, ny=ny, X=[int(round(c[0])) for c in C], cb=[int(c[1]) for c in C], cr=[int(c[2]) for c in C], z=zz, c=[[*d['b'], *pos[n, k], d['g'] or 0, d['sw']] for k, d in q['cards'].items()], gr=[list(g) for g in q['gears']])
    return T
def save(names, AW=1024, AH=1024):
    A, pos = pack(names, AW, AH); T = table(names, pos, AW, AH); root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); f = root + '/env/plat.webp'; cv2.imwrite(OUT + '/atlas.png', cv2.cvtColor(A, cv2.COLOR_RGBA2BGRA)); from PIL import Image; Image.fromarray(A, 'RGBA').save(f, quality=90, method=6, alpha_quality=95); print('plat.webp', os.path.getsize(f) // 1024, 'KB')
    p = root + '/terr.js'; s = open(p, encoding='utf8').read(); k = '/*PLT*/'; j = json.dumps(T, separators=(',', ':'), default=int); assert s.count(k) == 2, '先在 terr.js 放好 /*PLT*/…/*PLT*/'; a = s.index(k) + len(k); b = s.index(k, a); open(p, 'w', encoding='utf8').write(s[:a] + j + s[b:]); print('位置表', len(j), '字')
if __name__ == '__main__':
    what = sys.argv[1]
    if what == 'key':
        for n in sys.argv[2:] or list(BOX): print(n, key(n).shape)
    if what == 'cut':
        for n in sys.argv[2:] or list(P): cut(n)
    if what == 'gear': gear()
    if what == 'save': save(sys.argv[2:] or list(P))
