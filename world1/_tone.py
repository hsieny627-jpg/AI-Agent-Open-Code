# 把老師圖的顏色「反推」成貼圖的顏色：在第 1 關的陽光下，畫面上看到的 ＝ 老師的圖（rig.js 的打光＋eng.js 最後一步的公式倒過來算）
import numpy as np
W3 = np.array([.3, .59, .11], np.float32); lin = lambda h: (lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4))(np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255.).astype(np.float32)
SC, AM, TINT, LIFT, EX, SAT, CON = lin('#ffe2ac') * .98, lin('#6d9fdc') * .62, lin('#fffaf4'), lin('#01030a'), .92, 1.12, 1.10
soft = lambda x: np.where(x > .62, .62 + .38 * (1 - np.exp((.62 - x) / .38)), x)
unsoft = lambda y: np.where(y > .62, .62 - .38 * np.log(np.maximum(1 - (y - .62) / .38, .02)), y)
def post(c):  # 線性的顏色 ➜ 畫面 0～1
    c = c * EX * TINT + LIFT; mx = c.max(-1, keepdims=True) + 1e-4; c = (c / mx * soft(mx) + soft(c)) * .5; l = (c * W3).sum(-1, keepdims=True); c = l + (c - l) * SAT; c = (c - .5) * CON + .5; return np.maximum(c, 0) ** (1 / 2.2)
def unpost(t):
    y = np.asarray(t, np.float32) ** 2.2; y = (y - .5) / CON + .5; l = (y * W3).sum(-1, keepdims=True); y = np.maximum(l + (y - l) / SAT, 0); c = unsoft(y)
    for _ in range(4): mx = c.max(-1, keepdims=True) + 1e-4; f = (c / mx * soft(mx) + soft(c)) * .5; c = np.maximum(c + (y - f) * np.where(c > .62, 1.6, 1.0), 0)
    return np.maximum((c - LIFT) / (EX * TINT), 0)
def light(kind, k2=.92, ny=.12):  # 照到光的地方，乘多少
    if kind == 0: return SC * .82 * (.80 + .26 * k2) + AM * .55 * (.72 + .28 * ny)
    w = np.array([.3, .5, .2], np.float32); lS, lA = max(float(SC @ w), .05), max(float(AM @ w), .05); return ((1 - .22) + SC / lS * .22) * np.clip(.55 + lS * .45, .62, 1.18) * ((.86 + .12 * k2) + ((1 - .30) + AM / lA * .30) * (.10 + .05 * ny))
GB_ = {0: (1.86, 2.0), 1: (2.1, 1.5), 2: (2.05, 1.5), 3: (2.1, 1.5)}  # 跟 rig.js 的 uGm、檔頭的 br 一樣
def inv(img, kind, amt=1.):  # 圖 0～255 ➜ 貼圖 0～255
    c = np.asarray(img, np.float32); g, b = GB_[kind]; a = unpost(np.clip(c, 0, 255) / 255.) / light(kind) / b; mx = a.max(-1, keepdims=True); a = a / np.maximum(mx, 1.); q = a ** (1 / g) * 255.; return c * (1 - amt) + q * amt
def fwd(img, kind): g, b = GB_[kind]; return post((np.asarray(img, np.float32) / 255.) ** g * b * light(kind)) * 255.
if __name__ == '__main__':
    for k, c in ((2, (234, 180, 104)), (2, (200, 140, 80)), (3, (254, 222, 195)), (0, (239, 230, 212)), (0, (60, 100, 140)), (0, (49, 52, 62))): print(k, c, '現在 ➜', fwd(np.array(c), k).round(), '貼圖改成', inv(np.array(c), k).round(), '➜', fwd(inv(np.array(c), k), k).round())
