# 一隻動物的零件 ➜ 一張 1024×1024（或 2048×1024）的圖＋位置表：python packb.py 輸出資料夾 名字 寬 高
import os, pickle, json, sys, numpy as np, cv2
from PIL import Image
S = os.environ['W1S'] + '/raid/'; O, k, W, H = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); r, (w, h) = pickle.load(open(S + 'parts/%s.pkl' % k, 'rb'))
UP = os.environ.get('UP')   # UP=1 ➜ 先用 Real-ESRGAN 放大 4 倍再縮（很大的怪獸，近看才清楚）；K0 ＝ 從幾倍開始試
def big(im):
    import onnxruntime as ort
    if not hasattr(big, 's'): o = ort.SessionOptions(); o.intra_op_num_threads = int(os.environ.get('TH', 3)); big.s = ort.InferenceSession(os.environ['W1ENV'] + '/m/up.onnx', o, providers=['CPUExecutionProvider'])
    h, w = im.shape[:2]; m = im[..., 3] > .02; d, lb = cv2.distanceTransformWithLabels((~m).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(m); idx = np.zeros(lb.max() + 1, np.int64); idx[lb[ys, xs]] = ys * w + xs; q = np.where(m[..., None], im[..., :3], im[..., :3].reshape(-1, 3)[idx[lb]]).astype(np.float32)
    P, T = 12, 190; X = np.clip(np.arange(-P, w + P), 0, w - 1); Y = np.clip(np.arange(-P, h + P), 0, h - 1); q = np.ascontiguousarray(q[Y][:, X]); M = np.zeros((h * 4, w * 4, 4), np.float32); n0 = big.s.get_inputs()[0].name
    for y in range(0, h, T):
        for x in range(0, w, T): y1, x1 = min(h, y + T), min(w, x + T); r1 = big.s.run(None, {n0: q[y:y1 + 2 * P, x:x1 + 2 * P].transpose(2, 0, 1)[None]})[0][0].transpose(1, 2, 0); M[y * 4:y1 * 4, x * 4:x1 * 4, :3] = r1[P * 4:(y1 - y + P) * 4, P * 4:(x1 - x + P) * 4]
    M[..., 3] = np.clip(cv2.resize(im[..., 3], (w * 4, h * 4), interpolation=cv2.INTER_CUBIC), 0, 1); M[..., :3] = np.clip(M[..., :3], 0, 1); return M
BG = {n: big(q['im'].astype(np.float32)) for n, q in r.items()} if UP else None
def small(im, K): q = np.clip(cv2.resize(np.dstack([im[..., :3] * im[..., 3:], im[..., 3]]), None, fx=K, fy=K, interpolation=cv2.INTER_AREA if K < 1 else cv2.INTER_CUBIC), 0, 1); q[..., :3] = q[..., :3] / np.maximum(q[..., 3:], .004); return q
def fit(K):
    L = [(n, small(BG[n], K / 4) if UP else small(q['im'], K)) for n, q in r.items()]; L.sort(key=lambda t: -t[1].shape[0]); sh = []; pos = {}
    for n, im in L:
        hh, ww = im.shape[:2]; b = None
        for s in sh:
            if hh <= s[1] and s[2] + ww + 4 <= W and (b is None or s[1] < b[1]): b = s
        if b is None: y0 = sh[-1][0] + sh[-1][1] + 6 if sh else 4; b = [y0, hh, 4]; sh.append(b)
        if b[0] + hh + 3 > H or b[2] + ww + 3 > W: return None
        pos[n] = (b[2], b[0], ww, hh); b[2] += ww + 6
    return L, pos
K = float(os.environ.get('K0', 1))
while fit(K) is None: K -= .02
L, pos = fit(K); A = np.zeros((H, W, 4), np.float32)
for n, im in L: x, y, ww, hh = pos[n]; A[y:y + hh, x:x + ww] = im
m = A[..., 3] > .02; d, lb = cv2.distanceTransformWithLabels((~m).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(m); idx = np.zeros(lb.max() + 1, np.int64); idx[lb[ys, xs]] = ys * W + xs; A[..., :3] = np.where(m[..., None], A[..., :3], A[..., :3].reshape(-1, 3)[idx[lb]])
J = {'k': round(K, 3), 'W': W, 'H': H, k: dict(w=w, h=h, p=[[n, q['up'], [round(v) for v in q['pv']], [q['x'], q['y']], [int(v) for v in pos[n]]] for n, q in r.items()])}
Image.fromarray((np.clip(A, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(O + '/%s.webp' % k, quality=88, method=6, exact=False); json.dump(J, open(O + '/%s.json' % k, 'w'), separators=(',', ':')); import os; print(k, 'K', round(K, 2), os.path.getsize(O + '/%s.webp' % k) // 1024, 'KB')
