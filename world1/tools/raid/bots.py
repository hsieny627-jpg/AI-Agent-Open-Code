# 三種機器人、機械動物切成會動的零件（工作資料夾 W1S、專案資料夾 W1R、模型 W1ENV 用環境變數給）
import os
# 三隻機器人 ➜ 一片一片的零件（有轉軸）＋後面被擋住的地方補好 ➜ 一張圖＋位置表。座標 ＝ 切圖座標（eye 740×640、bld 690×770、tnk 760×740），都是向左的側面
import sys, os, json, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.environ['W1R'] + '/world1/tools')
import cut1
from paint_seg import lama
S = os.environ['W1S'] + '/raid/'
P = lambda s: np.array([[float(v) for v in q.split(',')] for q in s.strip('()').split(')(')], np.float32)
R = lambda x0, x1, y0, y1: np.array([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], np.float32)
# 每一隻：洞、零件（從後面到前面）：[名字, 形狀, 轉軸, 掛在誰身上]；'*' ＝ 剩下的全部（身體）
BOT = {
 'bld': dict(seeds=[(415, 290), (500, 265)], parts=[
  ['wf', '(375,130)(400,90)(440,65)(516,27)(508,66)(480,85)(440,100)(395,130)', (395, 125), 'bd'],
  ['wg', '(470,390)(530,445)(527,457)(478,430)', (470, 395), 'bd'],
  ['af', '(23,510)(100,460)(170,380)(260,300)(313,303)(310,327)(267,373)(257,393)(233,400)(230,413)(207,430)(193,420)(177,427)(153,437)(67,480)', (318, 312), 'bd'],
  ['lfl', '(190,448)(235,482)(290,475)(300,497)(362,530)(360,590)(325,597)(352,618)(325,660)(355,703)(350,710)(262,705)(260,715)(153,717)(225,660)(222,645)(262,622)(275,595)(275,550)(245,530)(230,552)(190,500)', (265, 497), 'lfu'],
  ['lfu', '(290,365)(262,390)(235,450)(250,520)(285,520)(300,465)(345,440)(352,420)(345,360)(320,340)', (320, 400), 'bd'],
  ['bd', '(228,256)(262,222)(290,188)(325,160)(372,128)(420,108)(480,122)(560,150)(600,165)(655,205)(640,217)(580,208)(574,236)(550,262)(524,268)(532,330)(526,362)(505,392)(478,398)(470,432)(440,440)(404,424)(372,402)(336,402)(304,372)(300,312)(262,286)', (380, 330), ''],
  ['hd', '(253,153)(267,110)(293,87)(320,79)(330,55)(325,87)(347,87)(378,50)(367,97)(372,100)(352,140)(337,157)(313,165)(300,185)(285,185)(277,167)', (325, 165), 'bd'],
  ['lnl', '(383,500)(398,495)(440,508)(455,478)(485,483)(530,497)(545,487)(560,495)(583,545)(572,600)(600,640)(612,600)(623,605)(612,675)(632,712)(625,722)(577,735)(512,752)(470,742)(512,695)(517,645)(530,610)(500,555)(472,558)(460,585)(405,550)', (465, 501), 'lnu'],
  ['lnu', '(368,345)(395,340)(440,350)(480,385)(470,470)(487,490)(480,520)(455,525)(405,490)(387,470)(395,430)(350,400)(350,360)', (400, 385), 'bd'],
  ['wl', '(520,337)(550,367)(642,457)(633,465)(600,447)(567,410)(507,400)(480,390)(500,350)', (505, 375), 'bd'],
  ['wu', '(480,127)(497,87)(513,79)(667,20)(657,47)(600,73)(594,100)(598,123)(587,150)(560,152)(507,160)(483,143)', (490, 130), 'bd'],
  ['anu', '(407,215)(425,190)(475,215)(484,258)(492,275)(475,292)(445,290)(440,262)(415,245)', (452, 150), 'bd'],
  ['anl', '(333,510)(400,393)(407,357)(427,333)(437,303)(467,290)(497,280)(527,257)(543,272)(531,307)(497,360)(470,393)(437,410)(373,480)', (475, 275), 'anu']]),
 'eye': dict(seeds=[], parts=[
  ['f1', '(232,163)(250,130)(318,84)(322,90)(278,163)', (252, 166), 'bd'],
  ['bd', '(28,345)(34,275)(72,222)(140,180)(230,160)(300,166)(370,183)(420,212)(470,260)(505,300)(495,372)(455,404)(437,458)(436,492)(420,517)(388,512)(352,492)(330,494)(300,522)(286,548)(240,562)(158,573)(130,547)(132,510)(168,499)(110,503)(62,472)(68,450)(42,410)', (290, 330), ''],
  ['w1', '(270,166)(345,86)(436,48)(447,52)(446,72)(362,166)(338,182)(300,186)', (300, 178), 'bd'],
  ['w2', '(325,215)(330,186)(360,170)(420,157)(545,110)(684,64)(686,70)(668,106)(480,205)(478,232)(440,250)(345,252)', (345, 222), 'bd'],
  ['w5', '(300,490)(331,492)(352,500)(428,612)(390,610)(302,527)', (318, 505), 'bd'],
  ['w4', '(395,440)(460,397)(480,412)(645,494)(606,510)(438,457)', (430, 435), 'bd'],
  ['w3', '(275,300)(300,278)(470,262)(524,279)(700,265)(704,272)(688,288)(533,316)(530,360)(450,378)(300,372)(278,350)', (290, 325), 'bd']]),
 'tnk': dict(seeds=[(120, 655), (385, 668), (635, 650)], parts=[
  ['bd', '(158,328)(205,288)(262,256)(320,240)(372,160)(420,148)(590,148)(662,163)(673,220)(657,308)(642,372)(606,384)(585,348)(552,372)(556,396)(522,436)(500,458)(420,474)(300,474)(255,442)(232,420)(204,388)', (420, 420), ''],
  ['hd', '(243,215)(262,170)(300,150)(330,146)(362,156)(382,132)(386,150)(372,178)(362,210)(335,236)(300,256)(262,256)(262,225)', (330, 235), 'bd'],
  ['cn', '(26,42)(110,44)(300,56)(345,46)(418,48)(420,24)(520,28)(580,40)(630,42)(678,70)(676,128)(660,140)(630,138)(610,152)(500,150)(395,140)(300,122)(110,112)(26,104)', (535, 125), 'bd'],
  ['tr', '(24,578)(80,500)(180,498)(230,440)(420,470)(520,455)(590,424)(700,434)(720,480)(730,520)(744,560)(722,568)(716,620)(620,712)(180,712)(60,660)(36,625)', (385, 600), ''],
  ['an', '(258,420)(270,360)(330,350)(420,345)(470,330)(540,335)(556,390)(520,440)(450,490)(330,530)(262,520)', (490, 370), 'bd']])}
def feather(m, r=1.2): return cv2.GaussianBlur(m.astype(np.float32), (0, 0), r)
def run(k):
    a = cv2.imread(S + k + '.png'); h, w = a.shape[:2]; q = BOT[k]; al = cut1.matte(a, q['seeds']);
    for bx in q.get('wb', ()):  # 這幾塊裡面很亮、沒有顏色的 ＝ 背景（鹿角中間）
        x0, y0, x1, y1 = bx; z = a[y0:y1, x0:x1].astype(np.int32); al[y0:y1, x0:x1] = np.where((z.min(2) > 176) & (z.max(2) - z.min(2) < 22), 0, al[y0:y1, x0:x1])
    if q.get('red'):  # 淺紅色的光刃：跟灰底很像 ➜ 用「有多紅」來分
        rd = a[..., 2].astype(np.int32) - np.maximum(a[..., 1], a[..., 0]).astype(np.int32); al = np.where(rd > 22, 1, al).astype(np.uint8); g = (np.abs(a.astype(np.int32) - a[4, 4].astype(np.int32)).max(2) < 16) & (rd < 9); al = np.where(g, 0, al).astype(np.uint8); al = cv2.medianBlur(cv2.medianBlur(al * 255, 5), 5) // 255; n9, l9, s9, _ = cv2.connectedComponentsWithStats(al); al = np.isin(l9, [i for i in range(1, n9) if s9[i, 4] > 400]).astype(np.uint8)
    img = a[..., ::-1].astype(np.float32) / 255
    # 邊邊一格白光去掉：最外面 2 格的顏色用裡面的
    inn = cv2.erode(al, np.ones((5, 5), np.uint8)); L = cv2.inpaint(a, (inn == 0).astype(np.uint8), 4, cv2.INPAINT_TELEA) if False else a
    dist, lab = cv2.distanceTransformWithLabels((inn == 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(inn); idx = np.zeros(lab.max() + 1, np.int64); idx[lab[ys, xs]] = ys * w + xs; col = img.reshape(-1, 3)[idx[lab]]; out = np.where((inn == 0)[..., None], col, img)
    OW = np.full((h, w), -1, np.int32); N = len(q['parts']); bi = [i for i, p in enumerate(q['parts']) if p[0] == 'bd'][0]; M = []
    for i, p in enumerate(q['parts']):
        m = np.zeros((h, w), np.uint8)
        cv2.fillPoly(m, [np.round(P(p[1]) * 8).astype(np.int32)], 1, cv2.LINE_8, 3)
        M.append(m)
    for i in range(N):
        if i != bi: OW[(M[i] > 0) & (al > 0)] = i
    OW[(OW < 0) & (al > 0) & (M[bi] > 0)] = bi
    # 沒有被圈到的碎片 ➜ 給最近的零件
    dd, ll = cv2.distanceTransformWithLabels((OW < 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(OW >= 0); idx = np.zeros(ll.max() + 1, np.int32); idx[ll[ys, xs]] = OW[ys, xs]; OW = np.where((OW < 0) & (al > 0), idx[ll], OW); res = {}
    # 夾在身體中間的白底（手和身體中間、輪子中間）➜ 當成要補的洞
    hs = cv2.cvtColor(a, cv2.COLOR_BGR2HSV); wh = ((hs[..., 2] > 118) & (hs[..., 1] < 34)).astype(np.uint8); wh = cv2.morphologyEx(wh, cv2.MORPH_OPEN, np.ones((4, 4), np.uint8)); n0, l0, st, _ = cv2.connectedComponentsWithStats(wh); wh = cv2.dilate(np.isin(l0, [j for j in range(1, n0) if st[j, 4] > 40]).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
    for i, p in enumerate(q['parts']):
        own = OW == i; x = out.copy(); full = own.copy()
        # 被前面的零件蓋住的地方：在轉軸附近往裡面多長出一塊（補好），轉動的時候才不會露出洞
        front = (OW > i) & (al > 0); grow = 34 if i != bi else 400; near = cv2.dilate(own.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * min(grow, 60) + 1,) * 2)) > 0
        if i == bi: hole = front & (M[bi] > 0)
        else:
            c = np.zeros((h, w), np.uint8); cv2.circle(c, tuple(int(v) for v in p[2]), 40 if k != 'eye' else 46, 1, -1)
            if p[0] in q.get('ng', ()): c[:] = 0
            for ex in q.get('ex', {}).get(p[0], ()): cv2.circle(c, ex[:2], ex[2], 1, -1)
            hole = front & near & (c > 0)
        if p[0] in ('bd', 'tr', 'hd') and not q.get('nowh'): w2 = own & wh; own = own & ~w2; hole = hole | w2
        if hole.sum() > 40:
            full |= hole; ys, xs = np.nonzero(full); x0, x1, y0, y1 = max(0, xs.min() - 30), min(w, xs.max() + 31), max(0, ys.min() - 30), min(h, ys.max() + 31); msk = cv2.dilate((~own & (hole | front | wh)).astype(np.uint8), np.ones((q.get('dil', 3),) * 2, np.uint8))[y0:y1, x0:x1]; f = lama(x[y0:y1, x0:x1], msk); x[y0:y1, x0:x1] = np.where(msk[..., None] > 0, f, x[y0:y1, x0:x1])
        ed = cv2.erode(full.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0; d2, lb2 = cv2.distanceTransformWithLabels((~ed).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(ed); idx = np.zeros(lb2.max() + 1, np.int64); idx[lb2[ys, xs]] = ys * w + xs; x = np.where((~ed)[..., None], x.reshape(-1, 3)[idx[lb2]], x)
        fa = np.clip(cv2.GaussianBlur(full.astype(np.float32), (0, 0), 1.0) * 1.7 - .45, 0, 1); ys, xs = np.nonzero(fa > .02); x0, x1, y0, y1 = xs.min() - 3, xs.max() + 4, ys.min() - 3, ys.max() + 4; X0, Y0, X1, Y1 = max(0, x0), max(0, y0), min(w, x1), min(h, y1)
        res[p[0]] = dict(im=np.dstack([x, fa])[Y0:Y1, X0:X1], x=int(X0), y=int(Y0), pv=p[2], up=p[3], z=i); print(k, p[0], (X1 - X0, Y1 - Y0), int(hole.sum()))
    return res, (w, h)
if __name__ == '__main__':
    import pickle
    for k in (sys.argv[1:] or ['bld', 'eye', 'tnk']):
        r, s = run(k); pickle.dump((r, s), open(S + 'parts/%s.pkl' % k, 'wb'))
        # 看每一片
        W, H = 1500, 1300; o = np.full((H, W, 3), (.35, .5, .35), np.float32); x = y = 8; rh = 0
        for n, q in r.items():
            im = q['im']; hh, ww = im.shape[:2]
            if x + ww > W: x = 8; y += rh + 8; rh = 0
            if y + hh > H: break
            A = im[..., 3:]; o[y:y + hh, x:x + ww] = o[y:y + hh, x:x + ww] * (1 - A) + im[..., :3] * A; x += ww + 8; rh = max(rh, hh)
        cv2.imwrite(S + 'parts/%s.jpg' % k, np.clip(o[..., ::-1] * 255, 0, 255).astype(np.uint8), [1, 88])
