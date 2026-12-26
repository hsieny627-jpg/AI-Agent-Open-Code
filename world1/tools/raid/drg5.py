# 發條巨龍 5：打包 rd/drg.webp（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 第五步 ➜ 每一片放大（線條變清楚）：python drg5.py up 0|1（兩個一起跑）➜ python drg5.py pack 輸出資料夾
import sys, os, json, pickle, numpy as np, cv2
sys.path.insert(0, os.environ['W1R'] + '/world1/tools')
S = os.environ['W1S'] + '/raid/'; R, N = pickle.load(open(S + 'parts/drg.pkl', 'rb')); K = 1.3
if sys.argv[1] == 'up':
    import paint_style as PS
    PS.up(np.zeros((8, 8, 3), np.float32), 8, 4); u = PS._S['u']; nm = u.get_inputs()[0].name; run = lambda z: u.run(None, {nm: z.transpose(2, 0, 1)[None]})[0][0].transpose(1, 2, 0)
    L = sorted(N, key=lambda n: -R[n]['im'].size); G = [[], []]; t = [0, 0]
    for n in L: i = int(t[1] < t[0]); G[i].append(n); t[i] += R[n]['im'].size
    for n in G[int(sys.argv[2])]:
        a = R[n]['im'][..., :3]; h, w = a.shape[:2]; P, T = 12, 192; q = cv2.copyMakeBorder(a, P, P, P, P, cv2.BORDER_REFLECT_101); M = np.zeros((h * 4, w * 4, 3), np.float32)
        for y in range(0, h, T):
            for x in range(0, w, T): y1, x1 = min(h, y + T), min(w, x + T); M[y * 4:y1 * 4, x * 4:x1 * 4] = run(q[y:y1 + 2 * P, x:x1 + 2 * P])[P * 4:(y1 - y + P) * 4, P * 4:(x1 - x + P) * 4]
        np.save(S + 'dr/up_%s.npy' % n, (np.clip(M, 0, 1) * 255 + .5).astype(np.uint8)); print(n, flush=True)
else:
    out = sys.argv[2]; W, H = 2048, 1024; Q = {}
    for n in N:
        im = R[n]['im']; h, w = im.shape[:2]; f = S + 'dr/up_%s.npy' % n; w2, h2 = int(round(w * K)), int(round(h * K)); a4 = np.load(f).astype(np.float32) / 255 if os.path.exists(f) else cv2.resize(im[..., :3], None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC)
        rgb = cv2.resize(a4, (w2, h2), interpolation=cv2.INTER_AREA); al = im[..., 3].copy()
        if n == 'hd': al[:, :7] = 0; al[295:, 80:90][al[295:, 80:90] < 2] = 0
        A = np.clip(cv2.resize(cv2.resize(al, (w * 4, h * 4), interpolation=cv2.INTER_CUBIC), (w2, h2), interpolation=cv2.INTER_AREA) * 1.12 - .06, 0, 1); Q[n] = np.dstack([rgb, A])
    L = sorted(N, key=lambda n: -Q[n].shape[0]); T = np.zeros((H, W, 4), np.float32); pos = {}; sh = []
    for n in L:
        hh, ww = Q[n].shape[:2]; b = None
        for s in sh:
            for t in s[2]:                        # 每一格直的可以再往下疊
                if t[1] + ww + 3 <= W and hh <= s[0] + s[1] - t[0] and (b is None or t[3] - 0 < b[1][3]): b = (s, t)
        if b is None: y0 = sh[-1][0] + sh[-1][1] + 5 if sh else 3; s = [y0, hh, []]; s[2].append([y0, 3, W, hh]); sh.append(s); b = (s, s[2][0])
        s, t = b; assert t[0] + hh <= H, (n, t); T[t[0]:t[0] + hh, t[1]:t[1] + ww] = Q[n]; pos[n] = (t[1], t[0], ww, hh); x0 = t[1]
        if s[0] + s[1] - (t[0] + hh + 5) > 60: s[2].append([t[0] + hh + 5, x0, x0 + ww, 1])                     # 下面還有空位
        t[1] += ww + 5
        for t2 in s[2]:
            if t2 is not t and t2[2] <= W and t2[1] < x0 + ww and t2[1] >= x0: pass
    m = T[..., 3] > .02; d, lb = cv2.distanceTransformWithLabels((~m).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(m); ix = np.zeros(lb.max() + 1, np.int64); ix[lb[ys, xs]] = ys * W + xs; T[..., :3] = np.where(m[..., None], T[..., :3], T[..., :3].reshape(-1, 3)[ix[lb]])
    from PIL import Image
    Image.fromarray((np.clip(T, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(out + '/drg.webp', quality=90, method=6, exact=False)
    J = {'k': K, 'drg': {'w': 1400, 'h': 700, 'p': [[n, R[n]['up'], [round(v - o) for v, o in zip(R[n]['pv'], (500, 20))], [R[n]['x'] - 500, R[n]['y'] - 20], [int(v) for v in pos[n]]] for n in N]}}
    json.dump(J, open(out + '/drg.json', 'w'), separators=(',', ':')); print(sh[-1][0] + sh[-1][1], os.path.getsize(out + '/drg.webp') // 1024, 'KB'); cv2.imwrite(S + 'dr/_sheet.jpg', cv2.resize(np.clip((T[..., 2::-1] * T[..., 3:] + (1 - T[..., 3:]) * .4) * 255, 0, 255).astype(np.uint8), None, fx=.7, fy=.7, interpolation=cv2.INTER_AREA))
