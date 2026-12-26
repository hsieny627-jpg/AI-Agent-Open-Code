# 主角動作一格一格打包 rd/b24s.webp b25s.webp（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 主角的動作照片（黑底、白底）➜ 去背 ➜ 縮小 ➜ 一張圖＋位置表。python packh.py b24 輸出資料夾
import sys, json, glob, os, numpy as np, cv2
from PIL import Image
S = os.environ['W1S'] + '/raid/'; who, O = sys.argv[1:3]; D = S + 'bk/' + who + '/'; K = float(os.environ.get('K', '.60')); PX = 1240 / (2 * 17 * np.tan(np.radians(15.6 / 2))) * K; W, H = 2048, 2048
rd = lambda f: cv2.imread(f)[..., ::-1].astype(np.float32) / 255
b0, b1 = rd(D + 'bg_0.png'), rd(D + 'bg_1.png'); den = np.maximum((b1 - b0).mean(2), .2); L = []
for f in sorted(glob.glob(D + '*_0.png')):
    n = os.path.basename(f)[:-6]
    if n == 'bg': continue
    B, w = rd(f) - b0, rd(D + n + '_1.png') - b0; a = np.clip(1 - (w - B).mean(2) / den, 0, 1); a = np.clip((a - .02) / .95, 0, 1); lum = B.max(2); a = np.maximum(a, np.clip(lum * 1.0, 0, 1) * (a > .02)); P = np.dstack([np.clip(B, 0, 1), a])       # P ＝ 已經乘過透明度的顏色
    P = cv2.resize(P, None, fx=K, fy=K, interpolation=cv2.INTER_AREA); ys, xs = np.nonzero(P[..., 3] > .03); x0, x1, y0, y1 = max(0, xs.min() - 2), xs.max() + 3, max(0, ys.min() - 2), ys.max() + 3; c = P[y0:y1, x0:x1]
    # 原點 ＝ 腳底中間（世界的 0,0）：畫面中心 ＝ (0, 1.3)
    cx, cy = P.shape[1] / 2, P.shape[0] / 2 + 1.4 * np.cos(np.radians(9)) * PX; L.append([n, c, float(x0 - cx), float(y0 - cy)])
L.sort(key=lambda t: -(t[1].shape[0] + t[1].shape[1] * .3)); A = np.zeros((H, W, 4), np.float32); J = {}; sky = np.zeros(W, int); mx = 0
for n, c, ox, oy in L:
    hh, ww = c.shape[:2]; w2 = ww + 4; m = np.array([sky[x:x + w2].max() for x in range(0, W - w2, 4)]); x = int(np.argmin(m)) * 4; y = int(m[x // 4]) + 2
    if y + hh > H: print('放不下', n, hh, ww); continue
    A[y:y + hh, x + 2:x + 2 + ww] = c; J[n] = [x + 2, y, ww, hh, round(ox, 1), round(oy, 1)]; sky[x:x + w2] = y + hh + 2; mx = max(mx, y + hh)
a = A[..., 3:]; rgb = np.where(a > .004, A[..., :3] / np.maximum(a, .004), 0); m = a[..., 0] > .02; d, lb = cv2.distanceTransformWithLabels((~m).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(m); idx = np.zeros(lb.max() + 1, np.int64); idx[lb[ys, xs]] = ys * W + xs; rgb = np.where(m[..., None], rgb, rgb.reshape(-1, 3)[idx[lb]]); d = np.minimum(d, 9)[..., None]; rgb = np.where(d < 8, rgb, 0)
Image.fromarray((np.clip(np.dstack([rgb, a[..., 0]]), 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(O + '/' + who + 's.webp', quality=88, method=6, exact=True); json.dump({'px': round(PX, 2), 'f': J}, open(O + '/' + who + 's.json', 'w'), separators=(',', ':')); print(who, len(L), mx, round(PX, 1), os.path.getsize(O + '/' + who + 's.webp') // 1024, 'KB')
v = Image.new('RGB', (W, H), (90, 130, 90)); q = Image.open(O + '/' + who + 's.webp'); v.paste(q, (0, 0), q); v.save(O + '/_' + who + '.jpg', quality=86)
