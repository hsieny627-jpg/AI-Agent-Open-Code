# 發條巨龍 4：零件、轉軸（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 第四步 ➜ 發條巨龍切成會動的零件（後面被擋住的地方補好）➜ parts/drg.pkl
import sys, pickle, numpy as np, cv2
sys.path.insert(0, os.environ['W1R'] + '/world1/tools')
from paint_seg import lama
S = os.environ['W1S'] + '/'; O = S + 'raid/dr/'
a = cv2.imread(O + 'src.png'); H, W = a.shape[:2]; img = a[..., ::-1].astype(np.float32) / 255; al = cv2.imread(O + 'al.png', 0).astype(np.float32) / 255; z = np.load(O + 'sam.npz'); z2 = np.load(O + 'sam2.npz')
P = lambda s: np.array([[float(v) for v in q.split(',')] for q in s.strip('()').split(')(')], np.float32)
def poly(s, soft=0):
    m = np.zeros((H, W), np.uint8 if not soft else np.uint8); cv2.fillPoly(m, [np.round(P(s) * 16).astype(np.int32)], 255 if soft else 1, cv2.LINE_AA if soft else cv2.LINE_8, 4); return m.astype(np.float32) / 255 if soft else m > 0
hsv = cv2.cvtColor(a, cv2.COLOR_BGR2HSV); r, g, b = img[..., 0], img[..., 1], img[..., 2]
# 鑰匙的把手：自己描的邊
KY = '(1178,186)(1176,172)(1180,158)(1190,147)(1203,143)(1215,144.5)(1226,152)(1233,163)(1240,177)(1250,187)(1262,191.5)(1273,188)(1284,187)(1296,191)(1304,201)(1309,214)(1309.5,230)(1304,245)(1295,254)(1283,257)(1270,255)(1262,249)(1254,242)(1247,240)(1243,251)(1228,246)(1216,241)(1218,232)(1220,226)(1214,219)(1205,213)(1194,208)(1185,200)'
KH = ['(1196,166)(1203,161)(1211,163)(1216,171)(1219,182)(1217,191)(1211,197)(1203,195)(1197,187)(1194,176)', '(1268,215)(1273,208)(1280,205)(1286,209)(1290.5,218)(1291,230)(1287,238)(1280,240)(1273,236)(1268,226)']
ka = np.clip(poly(KY, 1) - poly(KH[0], 1) - poly(KH[1], 1), 0, 1); al = np.maximum(al * (1 - poly('(1150,100)(1330,100)(1330,262)(1250,262)(1243,251)(1216,242)(1150,235)')), ka); al[250:270, 1720:1745] = 0
# 翅膀中間的縫：藍色的是背景 ➜ 透明；音符的亮點 ➜ 拿掉
wing = poly('(530,120)(850,120)(850,215)(822,310)(822,390)(700,390)(530,260)') | poly('(1399,60)(1850,50)(1850,150)(1700,290)(1600,390)(1399,372)')
blue = wing & (b > r + .02) & (hsv[..., 2] < 235); al = np.where(cv2.GaussianBlur(blue.astype(np.float32), (0, 0), .7) > .45, 0, al)
tip = poly('(620,252)(700,268)(706,325)(660,330)(625,300)'); al = np.where(tip & (hsv[..., 1] < 95) & (hsv[..., 2] > 120), 0, al); al = np.where(tip & ~(cv2.morphologyEx((al > .5).astype(np.uint8), cv2.MORPH_OPEN, np.ones((7, 7), np.uint8)) > 0) & (al < 1.1), al * 0, al)
al = np.where(poly('(540,140)(700,138)(700,156)(600,158)(560,182)(545,186)') & (hsv[..., 1] < 60) & (hsv[..., 2] > 150), 0, al)
sam = lambda k, zz=z: zz[k] > 0
clean = lambda m, n=5: cv2.morphologyEx(cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((n, n), np.uint8)), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)) > 0
STEAM = poly('(934,350)(950,355)(977,383)(1004,406)(1003,436)(984,430)(958,394)(938,366)')
JW = clean(sam('jw', z2) | sam('mouth', z2) | (STEAM & poly('(940,356)(990,330)(1000,420)(985,432)')), 7) & poly('(872,335)(935,350)(960,338)(990,322)(1004,300)(1030,290)(1052,300)(1054,345)(1064,372)(1062,392)(1030,392)(1005,412)(985,440)(985,490)(975,506)(960,500)(952,540)(930,535)(905,512)(880,480)(868,430)(885,420)(895,398)(896,372)')
FR = clean(sam('fr')) & poly('(1160,360)(1380,360)(1380,560)(1330,680)(1160,680)'); FRL = clean(sam('frl', z2)); FF = poly('(1040,410)(1059,416)(1065,430)(1071,452)(1079,474)(1089,494)(1100,513)(1105,532)(1104,548)(1085,585)(1060,640)(960,650)(950,590)(1000,548)(1050,502)(1046,450)')
BN = poly('(1358,452)(1355,490)(1360,520)(1368,562)(1380,582)(1398,594)(1412,586)(1418,602)(1414,640)(1408,656)(1416,680)(1440,690)(1466,688)(1494,674)(1480,648)(1470,618)(1460,590)(1454,570)(1452,550)(1430,548)(1426,530)(1429,500)(1429,470)(1417,450)(1400,440)(1380,439)(1366,444)')
HD = poly('(815,400)(814,313)(822,305)(836,301)(842,286)(838,264)(829,240)(838,221)(850,221)(858,214)(860,196)(862,60)(1130,60)(1130,130)(1076,166)(1074,182)(1062,202)(1062,214)(1085,200)(1112,190)(1114,196)(1101,210)(1091,228)(1093,243)(1101,254)(1116,256)(1101,263)(1091,271)(1086,290)(1091,302)(1099,311)(1088,313.5)(1078,319)(1071,330)(1074,340)(1080,349)(1060,340)(1048,332)(1049,312)(1045,297)(1030,292)(1012,296)(1000,309)(990,321)(985,360)(940,380)(925,410)(880,410)') & ~poly('(800,372)(828,372)(840,410)(800,410)')
W1 = poly('(1254,345)(1254,315)(1275,301)(1300,306)(1335,284)(1337,268)(1352,258)(1370,260)(1392,200)(1398,184)(1424,188)(1414,214)(1399,250)(1399,372)(1320,376)(1312,363)(1300,367)(1280,367)(1262,360)'); W2 = poly('(1360,60)(1850,50)(1850,140)(1700,290)(1600,390)(1399,372)(1399,250)(1414,214)(1424,188)(1398,184)(1360,172)')
WL = poly('(530,120)(850,120)(850,215)(836,232)(842,250)(838,290)(822,310)(816,340)(822,372)(735,390)(700,360)(530,260)') & ~HD
WL = poly('(530,120)(852,120)(852,215)(843,232)(845,252)(840,262)(836,290)(824,308)(817,330)(817,372)(735,395)(600,330)(530,260)')
T2 = poly('(1594,430)(1600,300)(1780,320)(1780,450)(1640,560)(1622,520)(1606,492)(1586,474)(1580,455)'); T1 = poly('(1466,470)(1490,440)(1594,430)(1580,455)(1586,474)(1606,492)(1622,520)(1640,560)(1580,620)(1466,620)')
# 從後面到前面：[名字, 自己的地方, 轉軸, 掛在誰身上, 往裡面多長多少]
L = [('wl', WL, (856, 250), 'bd', 44), ('bf', sam('bf', z2) & poly('(1290,540)(1375,540)(1375,690)(1290,690)'), (1338, 566), 'bd', 40), ('t2', T2, (1600, 482), 't1', 30), ('t1', T1, (1470, 520), 'bd', 44), ('ff', FF, (1072, 440), 'bd', 40), ('ky', None, (1232, 226), 'bd', 0),
     ('bd', None, (1260, 420), '', 0), ('bn', BN, (1398, 480), 'bd', 0), ('w1', W1, (1283, 335), 'bd', 0), ('w2', W2, (1427, 155), 'w1', 0), ('jw', JW, (1032, 334), 'hd', 0), ('hd', HD, (1068, 312), 'bd', 0), ('fu', FR & ~FRL, (1290, 414), 'bd', 0), ('fl', FRL, (1335, 516), 'fu', 0)]
N = [q[0] for q in L]; own = np.full((H, W), -1, np.int32); on = al > .02
for i, q in enumerate(L):
    if q[1] is None: continue
    m = q[1] & on
    if q[0] == 'hd': m &= ~JW
    if q[0] in ('w1',): m &= ~poly('(1240,372)(1330,372)(1330,520)(1240,520)')
    own[m] = i
own[(ka > .02)] = N.index('ky'); bdm = cv2.morphologyEx(((own < 0) & on).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))); n0, l0, st0, _ = cv2.connectedComponentsWithStats(bdm); bdm = cv2.dilate(np.isin(l0, [j for j in range(1, n0) if st0[j, 4] > 1500]).astype(np.uint8), np.ones((7, 7), np.uint8)) > 0; own[(own < 0) & on & bdm] = N.index('bd')
# 每一塊只留大的；碎片給旁邊
for i in range(len(L)):
    n, l, st, _ = cv2.connectedComponentsWithStats((own == i).astype(np.uint8), connectivity=4)
    for j in range(1, n):
        if st[j, 4] < 60: own[l == j] = -2
def near_fill(lbl, bad):
    d, ll = cv2.distanceTransformWithLabels(bad.astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(~bad); ix = np.zeros(ll.max() + 1, np.int64); ix[ll[ys, xs]] = ys * W + xs; return lbl.reshape((-1,) + lbl.shape[2:])[ix[ll]]
OW = near_fill(own, own < 0); inn = cv2.erode((al > .97).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
# 邊邊的顏色 ＝ 裡面的顏色（不帶背景的紫光）；同一個零件才可以借
out = img.copy()
for i in range(len(L)):
    m = OW == i; k = m & inn
    if k.sum() < 50: continue
    q = near_fill(img, ~k); mm = m & ~k; out[mm] = (q * .75 + cv2.GaussianBlur(q, (0, 0), 1.2) * .25)[mm]
# 白煙：補掉
def fill(x, mask, own_, pad=36):
    ys, xs = np.nonzero(mask); y0, y1, x0, x1 = max(0, ys.min() - pad), min(H, ys.max() + pad), max(0, xs.min() - pad), min(W, xs.max() + pad); m = cv2.dilate(mask.astype(np.uint8), np.ones((3, 3), np.uint8))[y0:y1, x0:x1]; bad = m | (~own_[y0:y1, x0:x1]).astype(np.uint8); f = lama(x[y0:y1, x0:x1], bad); x[y0:y1, x0:x1] = np.where(m[..., None] > 0, f, x[y0:y1, x0:x1])
R = {}
for i, (n, _, pv, up, gr) in enumerate(L):
    m = OW == i; x = out.copy(); pa = al * np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), .8) * 1.5 - .25, 0, 1); front = np.isin(OW, [j for j in range(len(L)) if j > i]) & (al > .3); hole = np.zeros((H, W), bool); real = m & on
    if n == 'jw': st = STEAM & m; fill(x, cv2.dilate(st.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0, real & ~st); pa = np.maximum(pa, cv2.GaussianBlur((JW & cv2.dilate(STEAM.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool)).astype(np.float32), (0, 0), .8)); hole = front & poly('(880,372)(900,362)(935,345)(965,326)(985,310)(1000,300)(1004,320)(985,345)(940,380)(905,400)')
    elif n == 'bd': hole = front & (poly('(1254,306)(1272,314)(1330,364)(1330,392)(1254,392)') | (np.isin(OW, [N.index('fu'), N.index('fl')]) & poly('(1235,380)(1370,380)(1372,560)(1290,575)(1230,560)')) | (OW == N.index('bn')) & poly('(1345,430)(1435,430)(1435,560)(1345,560)') | (OW == N.index('hd')) & poly('(1022,200)(1120,190)(1120,350)(1040,350)(1030,300)'))
    elif n == 'fu': hole = front & poly('(1290,480)(1345,480)(1360,520)(1330,545)(1295,520)')
    elif n == 'w1': hole = front & poly('(1398,150)(1455,150)(1455,190)(1398,190)')
    elif n == 'ky': hole = poly('(1222,205)(1250,205)(1250,252)(1222,252)') & (ka > .5) & False
    elif gr:
        c = np.zeros((H, W), np.uint8); cv2.circle(c, (int(pv[0]), int(pv[1])), 62 if n in ('wl', 'ff', 't1') else 44, 1, -1); near = cv2.dilate(real.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * gr + 1,) * 2)) > 0
        if n == 'wl': c = poly('(815,190)(880,190)(885,360)(815,372)').astype(np.uint8)
        hole = front & near & (c > 0)
    if hole.sum() > 40:
        if n in ('bd', 'jw'): fill(x, hole, real)
        else: k = real & inn; q = near_fill(x, ~k); q = cv2.GaussianBlur(q, (0, 0), 2.2); x = np.where((hole | (cv2.dilate(hole.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0) & ~k)[..., None], q, x)
    if hole.sum() > 40: pa = np.maximum(pa, np.clip(cv2.GaussianBlur((hole | (real & (al > .5))).astype(np.float32), (0, 0), 1.0) * 1.7 - .45, 0, 1) * (hole | (cv2.dilate(hole.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)))
    n1, l1, st1, _ = cv2.connectedComponentsWithStats((pa > .08).astype(np.uint8)); big = max(st1[1:, 4]); keep = cv2.dilate(np.isin(l1, [j for j in range(1, n1) if st1[j, 4] > max(140, big * .02)]).astype(np.uint8), np.ones((3, 3), np.uint8)); pa = pa * keep
    ys, xs = np.nonzero(pa > .02); X0, X1, Y0, Y1 = xs.min() - 2, xs.max() + 3, ys.min() - 2, ys.max() + 3; R[n] = dict(im=np.dstack([x, pa])[Y0:Y1, X0:X1].astype(np.float32), x=int(X0), y=int(Y0), pv=pv, up=up); print(n, X1 - X0, Y1 - Y0, int(hole.sum()))
pickle.dump((R, N), open(S + 'raid/parts/drg.pkl', 'wb'))
W0, H0 = 1500, 1500; o = np.full((H0, W0, 3), (.35, .55, .35), np.float32); x = y = 8; rh = 0
for n in N:
    im = R[n]['im']; hh, ww = im.shape[:2]
    if x + ww > W0: x = 8; y += rh + 8; rh = 0
    if y + hh > H0: break
    A = im[..., 3:]; o[y:y + hh, x:x + ww] = o[y:y + hh, x:x + ww] * (1 - A) + im[..., :3] * A; o[y:y+16, x:x+24, 0] = 1; x += ww + 8; rh = max(rh, hh)
cv2.imwrite(O + '_parts.jpg', np.clip(o[:y + rh + 8, ..., ::-1] * 255, 0, 255).astype(np.uint8), [1, 88])
