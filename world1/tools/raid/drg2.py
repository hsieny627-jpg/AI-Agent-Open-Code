# 發條巨龍 2：柔邊（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 第二步 ➜ 合起來＋柔邊
import sys, numpy as np, cv2
sys.path.insert(0, os.environ['W1R'] + '/world1/tools')
import paint_seg as ps
S = os.environ['W1S'] + '/'; O = S + 'raid/dr/'
a = cv2.imread(O + 'src.png'); H, W = a.shape[:2]; z = np.load(O + 'sam.npz'); P = lambda s: np.array([[int(v) for v in q.split(',')] for q in s.strip('()').split(')(')], np.int32)
def poly(s): m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [P(s)], 1); return m > 0
u = np.zeros((H, W), bool)
# 每一塊只相信它自己那一區
Z = {'head': '(812,60)(1130,60)(1130,240)(1060,330)(1060,420)(1000,545)(860,470)(885,400)(812,390)', 'body': '(1010,150)(1330,130)(1330,290)(1500,300)(1530,640)(1500,690)(960,690)(950,560)(1040,480)(1050,400)(1040,330)', 'wr': '(1250,20)(1850,20)(1850,150)(1700,300)(1600,380)(1500,350)(1400,360)(1320,380)(1250,360)', 'wl': '(525,130)(840,120)(870,200)(850,240)(822,310)(822,372)(735,390)(700,340)(650,290)(600,250)(570,200)', 'tail': '(1420,420)(1560,300)(1760,330)(1720,430)(1640,560)(1540,610)(1430,600)', 'fl': '(940,450)(1130,440)(1140,560)(1080,680)(940,680)', 'fr': '(1160,360)(1380,360)(1380,560)(1330,680)(1160,680)', 'bl': '(1290,430)(1500,430)(1510,700)(1290,700)', 'jaw': '(860,280)(1060,280)(1060,420)(980,540)(880,500)'}
for k, s in Z.items(): u |= (z[k] > 0) & poly(s)
u = cv2.morphologyEx(u.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)); n, l, st, _ = cv2.connectedComponentsWithStats(u); u = np.isin(l, [i for i in range(1, n) if st[i, 4] > 260]).astype(np.uint8)
# 嘴巴兩邊的白煙：不要（只留牙齒、舌頭）
fg = cv2.erode(u, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))); un = cv2.dilate(u, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))); tri = np.where(fg > 0, 1., np.where(un > 0, .5, 0)).astype(np.float32); img = a[..., ::-1].astype(np.float32) / 255
al = np.zeros((H, W), np.float32); y0, y1, x0, x1 = 40, 710, 510, 1860; al[y0:y1, x0:x1] = ps.matte(img[y0:y1, x0:x1], tri[y0:y1, x0:x1]); cv2.imwrite(O + 'al.png', (al * 255).astype(np.uint8)); np.save(O + 'u.npy', u)
g = np.array([.25, .75, .3], np.float32); c = (img * al[..., None] + g * (1 - al[..., None]))[..., ::-1] * 255; c = c.astype(np.uint8)
for nm, (X0, Y0, X1, Y1) in {'g1': (520, 50, 1180, 560), 'g2': (1100, 50, 1840, 700)}.items():
    q = cv2.resize(c[Y0:Y1, X0:X1], None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
    for x in range((X0 + 49) // 50 * 50, X1, 50): cv2.line(q, ((x - X0) * 2, 0), ((x - X0) * 2, q.shape[0]), (255, 255, 255) if x % 100 == 0 else (190, 190, 190), 1); cv2.putText(q, str(x), ((x - X0) * 2 + 2, 14), 0, .45, (0, 0, 255), 1)
    for y in range((Y0 + 49) // 50 * 50, Y1, 50): cv2.line(q, (0, (y - Y0) * 2), (q.shape[1], (y - Y0) * 2), (255, 255, 255) if y % 100 == 0 else (190, 190, 190), 1); cv2.putText(q, str(y), (2, (y - Y0) * 2 - 3), 0, .45, (0, 0, 255), 1)
    cv2.imwrite(O + nm + '.jpg', q, [1, 88])
