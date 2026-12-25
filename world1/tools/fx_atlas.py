# 老師的特效圖（黑底，3✕2 六格）➜ world1/h/fx.webp（一格 512；順序：刀光、時鐘、星星、光柱、閃電、羽毛）
#   python world1/tools/fx_atlas.py vfx.png world1/h/fx.webp
import sys, cv2, numpy as np
a = cv2.imread(sys.argv[1]).astype(np.float32); C = 512
B = [(457, 383, 800, 750), (1360, 396, 740, 740), (2266, 397, 760, 732), (452, 1129, 740, 720), (1356, 1140, 790, 770), (2256, 1130, 760, 780)]  # 中心、寬高（原圖的像素）
def cell(cx, cy, w, h, i):
    x0, y0 = cx - w / 2, cy - h / 2; X, Y = np.meshgrid((np.arange(C) + .5) / C * w + x0, (np.arange(C) + .5) / C * h + y0); s = cv2.GaussianBlur(a, (0, 0), max(.01, w / C * .45)); q = cv2.remap(s, X.astype(np.float32), Y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
    lo = np.percentile(q.max(2), 12); q = np.clip((q - lo - 3) / (252 - lo) * 255, 0, 255); u, v = np.meshgrid(np.linspace(-1, 1, C), np.linspace(-1, 1, C)); e = np.clip((1 - np.maximum(np.abs(u), np.abs(v) if i != 3 else np.where(v < 0, -v, v))) / .10, 0, 1); return q * (e * e * (3 - 2 * e))[..., None]
L = [cell(*b, i) for i, b in enumerate(B)]; o = np.concatenate([np.concatenate(L[:3], 1), np.concatenate(L[3:], 1)], 0); cv2.imwrite(sys.argv[2], np.clip(o, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86])
if len(sys.argv) > 3: cv2.imwrite(sys.argv[3], np.clip(o, 0, 255).astype(np.uint8), [1, 90])
