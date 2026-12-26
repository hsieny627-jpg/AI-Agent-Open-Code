"""戰士位階的名字（老師 2026-12-26 訊息 72：高雅、powerful、莊重、神聖、沉穩、有力量、讓人信任的厚實感）
   python -I world1/tools/rank/name.py 輸出資料夾 [甲|乙]   ➜ n0a n0b … n6a n6b n6c .webp（透明背景；一個名字切兩半，因為每個英文字正下方要對齊它的中文）
   字型：源石黑體 特粗（about-my-family/assets/fonts，SIL OFL 1.1）；每一階用勳章自己的金屬顏色；光從左上來，下面有厚度
   大小一律照字框（1 個字 ＝ 1 格，字和字中間 .12 格，四周留 .10 格）➜ 網頁上：圖高 ＝ 1.2 格；兩半接起來 margin-left ＝ －.08 格"""
import os, sys, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'about-my-family/assets/fonts/GenSekiGothic2TW-H.otf')
NAME = {'甲': ['見習戰士', '銀刃劍士', '精銳戰士', '星際戰士', '獅心統帥', '蒼穹劍聖', '戰神'], '乙': ['見習戰士', '疾風戰士', '精銳戰士', '星際戰士', '雷霆統帥', '蒼穹聖騎士', '戰神']}
SP, MG = .12, .10
def mask(t, z, thin=.010, k=3):
    Z = z * k; f = ImageFont.truetype(F, Z); asc = f.getmetrics()[0]; n = len(t); im = Image.new('L', (int(Z * (n + (n - 1) * SP + 2 * MG)), int(Z * (1 + 2 * MG))), 0); d = ImageDraw.Draw(im)
    for i, c in enumerate(t): d.text((Z * (MG + i * (1 + SP)), Z * (MG + .88) - asc), c, font=f, fill=255)
    a = np.asarray(im).astype(np.float32) / 255
    return cv2.erode(a, np.ones((max(1, int(Z * thin)), 1), np.uint8)) if thin else a      # 橫畫細一點點，直畫照舊 ➜ 比較莊重
def col(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
def ramp(y, st):
    r = np.zeros(y.shape + (3,), np.float32)
    for (p, q), (s, t) in zip(st, st[1:]): k = np.clip((y - p) / (s - p), 0, 1)[..., None]; w = ((y >= p) & (y <= s))[..., None]; r = np.where(w, col(q) + (col(t) - col(q)) * (k * k * (3 - 2 * k)), r)
    return r
def plate(t, st, deep, z=184, edge='#0b0f24', k=3):
    a = mask(t, z, k=k); H, W = a.shape; Z = z * k; y = ((np.arange(H, dtype=np.float32) / Z - MG - .03) / .94).clip(0, 1); g = np.broadcast_to(ramp(y, st)[:, None, :], (H, W, 3)).copy()
    ds = cv2.distanceTransform((a > .5).astype(np.uint8), cv2.DIST_L2, 5); b = Z * .017; h = cv2.GaussianBlur(np.clip(ds / b, 0, 1), (0, 0), Z * .0035); gx = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=5) / 16; gy = cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=5) / 16
    n = 1 / np.sqrt(1 + (gx * gx + gy * gy) * (b * b) * .9); lit = np.clip((gx * .38 + gy * .74) * b * .95 * n, -1, 1)[..., None]                                                    # 光從左上來
    c = np.where(lit > 0, g + (np.array([1, .985, .93], np.float32) - g) * lit * .78, g * (1 + lit * .58)); body = a.copy()
    for i in range(1, int(Z * .030) + 1, 2): body = np.maximum(body, np.roll(a, i, 0))                                                                                              # 下面的厚度
    r = int(Z * .016) | 1; o = cv2.GaussianBlur(cv2.dilate(body, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r * 2 + 1, r * 2 + 1))), (0, 0), k * .55); A = a[..., None]; Bd = body[..., None]
    rgb = np.broadcast_to(col(edge), (H, W, 3)) * (1 - Bd) + col(deep) * np.linspace(1.25, .75, H, dtype=np.float32)[:, None, None] * Bd; rgb = rgb * (1 - A) + c * A
    q = np.dstack([rgb, o]).astype(np.float32); q[..., :3] *= q[..., 3:4]; q = cv2.resize(q, None, fx=1 / k, fy=1 / k, interpolation=cv2.INTER_AREA); q[..., :3] /= np.maximum(q[..., 3:4], 1e-4); return Image.fromarray((q * 255).clip(0, 255).astype(np.uint8), 'RGBA')
# 每一階自己的金屬：青銅、銀、紅銅、星藍、黃金、蒼穹冰藍、神聖金白（跟老師的勳章 49A～49G 一樣）
ST = [[(0, '#ffe3c2'), (.42, '#d99a5a'), (.60, '#b8763a'), (1, '#7d4718')], [(0, '#ffffff'), (.42, '#cfd9ea'), (.60, '#a9b7cf'), (1, '#6d7c9a')], [(0, '#ffe0d2'), (.42, '#ec9474'), (.60, '#cf6a4c'), (1, '#8c3626')], [(0, '#eaf6ff'), (.42, '#8cc4ff'), (.60, '#5a97f2'), (1, '#2b56b4')],
      [(0, '#fff8d8'), (.42, '#ffd772'), (.60, '#f2b53a'), (1, '#b06d10')], [(0, '#f4ffff'), (.42, '#a5ecff'), (.60, '#66cdf2'), (1, '#2483bb')], [(0, '#ffffff'), (.42, '#fff0c0'), (.60, '#ffd976'), (1, '#d19a2e')]]
DP = ['#3b1e08', '#2a3350', '#4a130c', '#0f2458', '#4d2c04', '#0a3c62', '#5a3b08']
if __name__ == '__main__':
    O = sys.argv[1]; N = NAME[sys.argv[2] if len(sys.argv) > 2 else '甲']; s = 0
    for i, t in enumerate(N):
        h = 2 if len(t) > 2 else 1
        for q, w in [('a', t[:h]), ('b', t[h:])] + ([('c', '女神')] if i == 6 else []): p = os.path.join(O, 'n%d%s.webp' % (i, q)); plate(w, ST[i], DP[i]).save(p, quality=88, method=6, alpha_quality=92); s += os.path.getsize(p)
        print(i, t[:h], t[h:])
    print('一共', s // 1024, 'KB')
