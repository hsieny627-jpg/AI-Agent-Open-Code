# world1/tools/paint_up.py — 老師的原始大圖 ➜ 放大、線條變清楚（一小塊一小塊做，做到一半可以再接著做；一次最多 50 秒、1.3 GB）
#   python paint_up.py 原圖 成品.png 寬 高        （成品 ＝ 寬✕高；跟以前 4 倍的圖同一個座標，paint_layers.py 可以直接用）
import sys, os, time, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import paint_style as PS
def run(z):
    """一塊直接放大 4 倍（z 已經帶邊）"""
    if 'u' not in PS._S: PS.up(np.zeros((8, 8, 3), np.float32), 8, 4)
    u = PS._S['u']; return u.run(None, {u.get_inputs()[0].name: z.transpose(2, 0, 1)[None]})[0][0].transpose(1, 2, 0)
src, out, W, H = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); T = 192; a = cv2.imread(src)[..., ::-1].astype(np.float32) / 255; h, w = a.shape[:2]; t0 = time.time()
tmp = out + '.part.npy'; dn = out + '.done.npy'; nx, ny = -(-w // T), -(-h // T)
M = np.lib.format.open_memmap(tmp, mode='r+') if os.path.exists(tmp) else np.lib.format.open_memmap(tmp, mode='w+', dtype=np.uint8, shape=(h * 4, w * 4, 3)); D = np.load(dn) if os.path.exists(dn) else np.zeros((ny, nx), bool); P = 12; q = cv2.copyMakeBorder(a, P, P, P, P, cv2.BORDER_REFLECT_101)
for j in range(ny):
    for i in range(nx):
        if D[j, i]: continue
        if time.time() - t0 > 46: break
        x, y = i * T, j * T; x1, y1 = min(w, x + T), min(h, y + T); z = q[y:y1 + 2 * P, x:x1 + 2 * P]; r = run(z)[P * 4:(y1 - y + P) * 4, P * 4:(x1 - x + P) * 4]; M[y * 4:y1 * 4, x * 4:x1 * 4] = (np.clip(r, 0, 1) * 255 + .5).astype(np.uint8); D[j, i] = 1
M.flush(); np.save(dn, D); print('做好 %d／%d 塊' % (D.sum(), D.size), round(time.time() - t0), '秒')
if D.all() and time.time() - t0 < 30:
    o = np.zeros((H, W, 3), np.uint8); n = 8                                                             # 一條一條縮小（省記憶體）：上下多留幾列，接的地方才不會有線
    for k in range(n):
        y0, y1 = H * k // n, H * (k + 1) // n; s = h * 4 / H; a0, a1 = max(0, int(y0 * s) - 16), min(h * 4, int(y1 * s) + 16); g = np.asarray(M[a0:a1]).astype(np.float32); mx = np.repeat(((np.arange(W) + .5) * (w * 4 / W) - .5)[None], y1 - y0, 0).astype(np.float32); my = np.repeat(((np.arange(y0, y1) + .5) * s - .5 - a0)[:, None], W, 1).astype(np.float32); g = cv2.GaussianBlur(g, (0, 0), .5 * max(.6, s * .72)); o[y0:y1] = np.clip(cv2.remap(g, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), 0, 255)
    cv2.imwrite(out, o[..., ::-1]); print(out, o.shape, os.path.getsize(out) // 1024, 'KB')
