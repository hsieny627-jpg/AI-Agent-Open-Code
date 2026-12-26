# 機器人打包 rd/bots.webp（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 三隻的零件 ➜ 一張 2048×1024 的圖＋位置表
import pickle, json, sys, numpy as np, cv2
from PIL import Image
S = os.environ['W1S'] + '/raid/'; W, H = 2048, 1024; O = sys.argv[1]
L = []; J = {'k': .86}
for k in ('bld', 'eye', 'tnk'):
    r, (w, h) = pickle.load(open(S + 'parts/%s.pkl' % k, 'rb')); J[k] = dict(w=w, h=h, p=[])
    for n, q in r.items(): L.append((k, n, q))
K = .86
for t in L: im = t[2]['im']; t[2]['im'] = np.clip(cv2.resize(np.dstack([im[..., :3] * im[..., 3:], im[..., 3]]), None, fx=K, fy=K, interpolation=cv2.INTER_AREA), 0, 1); q = t[2]['im']; q[..., :3] = q[..., :3] / np.maximum(q[..., 3:], .004)
L.sort(key=lambda t: -t[2]['im'].shape[0]); A = np.zeros((H, W, 4), np.float32); x = y = 3; rh = 0; pos = {}; sh = []          # sh ＝ 每一排：[y, 高, 用到哪裡 x]
for k, n, q in L:
    hh, ww = q['im'].shape[:2]; b = None
    for s in sh:
        if hh <= s[1] and s[2] + ww + 3 <= W and (b is None or s[1] < b[1]): b = s
    if b is None: y0 = sh[-1][0] + sh[-1][1] + 5 if sh else 3; b = [y0, hh, 3]; sh.append(b)
    assert b[0] + hh <= H, (k, n, b); A[b[0]:b[0] + hh, b[2]:b[2] + ww] = q['im']; pos[k, n] = (b[2], b[0], ww, hh); b[2] += ww + 5
    # 邊邊的顏色往外多畫 3 格（縮小的時候不會有黑邊）
m = A[..., 3] > .02; d, lb = cv2.distanceTransformWithLabels((~m).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(m); idx = np.zeros(lb.max() + 1, np.int64); idx[lb[ys, xs]] = ys * W + xs; A[..., :3] = np.where(m[..., None], A[..., :3], A[..., :3].reshape(-1, 3)[idx[lb]])
for k in ('bld', 'eye', 'tnk'):
    r, _ = pickle.load(open(S + 'parts/%s.pkl' % k, 'rb'))
    for n, q in r.items(): J[k]['p'].append([n, q['up'], [round(v) for v in q['pv']], [q['x'], q['y']], list(int(v) for v in pos[k, n])])
Image.fromarray((np.clip(A, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(O + '/bots.webp', quality=90, method=6, exact=False); json.dump(J, open(O + '/bots.json', 'w'), separators=(',', ':')); print(sh[-1][0] + sh[-1][1], len(L)); print(open(O + '/bots.json').read()[:300])
