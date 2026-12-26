# world1/tools/rank/wings.py — 位階的翅膀、神環（老師 2026-12-26 的 46、50 號圖，黑底）
#   python world1/tools/rank/wings.py 圖的資料夾（wg4 wg5 wg6 wg7 .png ＝ 46 號圖右半邊放大 4 倍；50.jpg）world1
#   翅膀 ➜ h/wg_rg4～rg7.webp（左半 ＝ 顏色、右半 ＝ 哪裡有東西）；神環 ➜ rk/ho1～ho7.webp
import sys, os, cv2, numpy as np
from scipy import ndimage as nd
S, O = sys.argv[1], sys.argv[2]
def save(f, a, q=86): cv2.imwrite(f, np.clip(a * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); print(os.path.basename(f), a.shape, os.path.getsize(f) // 1024, 'KB')
# 名字: (檔, 圖的左上角 x y, 翅膀根部 x y, 門檻, 一個像素幾公尺)
W = dict(rg4=('wg4', 330, 80, 340, 238, .43, .0080), rg6=('wg5', 1005, 50, 1006, 226, .39, .0072), rg5=('wg6', 340, 360, 340, 540, .20, .0062), rg7=('wg7', 1000, 300, 1008, 546, .40, .0052))
for n, (f, x0, y0, rx, ry, th, k) in W.items():
    a = cv2.imread(os.path.join(S, f + '.png')).astype(np.float32) / 255; h, w = a.shape[:2]; m = cv2.GaussianBlur(a.max(2), (0, 0), 1.6); b = (m > th).astype(np.uint8); b = nd.binary_fill_holes(cv2.morphologyEx(b, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))).astype(np.uint8)
    b = cv2.morphologyEx(b, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11))); lb, c = nd.label(b); s = np.bincount(lb.ravel()); b = np.isin(lb, [i for i in range(1, c + 1) if s[i] > 9000]).astype(np.uint8); b = cv2.erode(b, np.ones((3, 3), np.uint8)); x = np.flatnonzero(b.max(0)); y = np.flatnonzero(b.max(1)); L = max(0, int((rx - x0) * 4)); R, T_, B_ = min(w, x[-1] + 10), max(0, y[0] - 10), min(h, y[-1] + 10)
    al = cv2.GaussianBlur(b.astype(np.float32), (0, 0), 1.6)[T_:B_, L:R]; c = a[T_:B_, L:R]; ok = (b[T_:B_, L:R] > 0); g = c.copy(); w1 = cv2.GaussianBlur(ok.astype(np.float32), (0, 0), 5); g = np.where(ok[..., None], c, cv2.GaussianBlur(c * ok[..., None], (0, 0), 5) / np.maximum(w1, 1e-3)[..., None])
    N = H = 512; im = np.hstack([cv2.resize(g, (N, H), interpolation=cv2.INTER_AREA), np.repeat(cv2.resize(al, (N, H), interpolation=cv2.INTER_AREA)[..., None], 3, 2)]); save(os.path.join(O, 'h', 'wg_%s.webp' % n), im)
    px = lambda u: round(((x0 + u / 4) - rx) * k, 3); py = lambda v: round((ry - (y0 + v / 4)) * k, 3); print('  ', n, 's:', [px(L), px(R), py(B_), py(T_)])
H = [(191, 205, 124), (512, 205, 124), (831, 204, 128), (1152, 205, 158), (300, 552, 136), (672, 552, 162), (1054, 552, 212)]
a = cv2.imread(os.path.join(S, '50.jpg')).astype(np.float32) / 255
for i, (x, y, r) in enumerate(H): c = a[max(0, y - r):y + r, max(0, x - r):x + r]; c = cv2.copyMakeBorder(c, max(0, r - y), max(0, y + r - a.shape[0]), max(0, r - x), max(0, x + r - a.shape[1]), cv2.BORDER_CONSTANT); c = cv2.resize(c, (384, 384), interpolation=cv2.INTER_CUBIC); yy, xx = np.mgrid[0:384, 0:384]; q = np.hypot(xx - 191.5, yy - 191.5) / 192; save(os.path.join(O, 'rk', 'ho%d.webp' % (i + 1)), np.clip(c - .03, 0, 1) * np.clip((1 - q) / .06, 0, 1)[..., None], 84)
