# world1/_life.py — 老師的光水母（n21）、金色錦鯉（n22）：黑底的發光圖 ➜ 一張 life.webp（左半 ＝ 顏色、右半 ＝ 形狀）
#   python world1/_life.py 圖的資料夾 輸出資料夾        錦鯉頭朝右；life.js 的 PIC 是每一格的位置
import sys, os, numpy as np, cv2
SRC, OUT = sys.argv[1:3]; sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def cut(f, x0, x1, y0, y1, w, h, flip, lo, hi):
    a = cv2.imread(os.path.join(SRC, f)).astype(np.float32)[y0:y1, x0:x1]; a = a[:, ::-1] if flip else a; a = np.clip(a - 6, 0, 255) * (255 / 249); H, W = a.shape[:2]; k = min((w - 8) / W, (h - 8) / H); a = cv2.resize(a, (int(W * k), int(H * k)), interpolation=cv2.INTER_AREA); m = a.max(2); s = sm(lo, hi, cv2.GaussianBlur(m, (0, 0), 1.2))
    # 形狀 ＝ 只有身體（裡面暗的地方也要擋住後面）；外面的光不放進來，不然白天會有一圈黑邊
    K = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r, r)); b = (s > .42).astype(np.uint8); b = cv2.morphologyEx(b, cv2.MORPH_CLOSE, K(9)); b = cv2.erode(b, K(3)); s = cv2.GaussianBlur(b.astype(np.float32), (0, 0), 1.1); y, x = np.mgrid[0:a.shape[0], 0:a.shape[1]]; e = np.minimum(np.minimum(x, a.shape[1] - 1 - x), np.minimum(y, a.shape[0] - 1 - y)); fd = sm(0, 10, e.astype(np.float32)); s *= fd; a *= fd[..., None]
    C, S = np.zeros((h, w, 3), np.float32), np.zeros((h, w, 3), np.float32); oy, ox = (h - a.shape[0]) // 2, (w - a.shape[1]) // 2; C[oy:oy + a.shape[0], ox:ox + a.shape[1]] = a; S[oy:oy + a.shape[0], ox:ox + a.shape[1]] = s[..., None] * 255; print(f, a.shape); return np.hstack([C, S])
koi = cut('n22.jpg', 1130, 2640, 330, 1170, 512, 288, 1, 18, 120); jel = cut('n21.jpg', 240, 1000, 110, 1450, 512, 736, 0, 14, 110)
o = np.vstack([koi, jel]); cv2.imwrite(os.path.join(OUT, 'life.webp'), o.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86]); print(o.shape, os.path.getsize(os.path.join(OUT, 'life.webp')) // 1024, 'KB')
