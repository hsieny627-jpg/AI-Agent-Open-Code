# 12 種招式的圖（老師 2027-01-01 給的 12 張，2720x1530，黑底，招式從左邊飛到右邊）➜ 網頁用的大小
#   python3 -I vs/mv/_make.py 原圖資料夾 vs/mv      原圖 ＝ 老師雲端「12 種招式」01_… 到 12_…，改名 01.jpg … 12.jpg
#   b01.webp ＝ 出招的時候整個畫面（1280x720；四個邊慢慢變成全黑，疊上去看不到切線）；c01.webp ＝ 招式卡（方形，FC ＝ 卡片要看的中心：左右、上下、寬度）
import sys, os
from PIL import Image, ImageFilter
import numpy as np
S, O = sys.argv[1] + '/', sys.argv[2] + '/'
FC = {1: (.66, .47, .62), 2: (.66, .50, .62), 3: (.62, .50, .66), 4: (.60, .50, .66), 5: (.60, .50, .62), 6: (.62, .50, .62), 7: (.62, .50, .64), 8: (.62, .50, .70), 9: (.66, .50, .62), 10: (.60, .51, .60), 11: (.62, .55, .62), 12: (.58, .50, .60)}
RR = {1: .2, 9: .09, 7: .09}                                                   # 右邊的邊要慢慢變黑多長（火龍噴的火一直到圖的最右邊）
def ramp(n, a, b):
    x = np.arange(n, dtype=np.float32) / (n - 1); u = np.ones(n, np.float32)
    if a: u = np.minimum(u, np.clip(x / a, 0, 1))
    if b: u = np.minimum(u, np.clip((1 - x) / b, 0, 1))
    return u * u * (3 - 2 * u)
for i in range(1, 13):
    im = Image.open(S + '%02d.jpg' % i).convert('RGB'); W, H = im.size
    b = im.resize((1280, 720), Image.LANCZOS); a = np.asarray(b).astype(np.float32)
    a = np.clip((a - 7) * 255 / 248, 0, 255)                                   # 底色全黑（原圖的黑有一點點灰，疊上去會看到一塊）
    a *= ramp(720, .07, .07)[:, None, None] * ramp(1280, .03, RR.get(i, .05))[None, :, None]
    Image.fromarray(a.astype(np.uint8)).save(O + 'b%02d.webp' % i, quality=78, method=6)
    cx, cy, w = FC[i]; s = min(int(w * W), H); x = int(min(max(cx * W - s / 2, 0), W - s)); y = int(min(max(cy * H - s / 2, 0), H - s))
    c = im.crop((x, y, x + s, y + s)).resize((320, 320), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 60, 2))
    c.save(O + 'c%02d.webp' % i, quality=80, method=6)
    print('%02d' % i, os.path.getsize(O + 'b%02d.webp' % i) // 1024, 'KB', os.path.getsize(O + 'c%02d.webp' % i) // 1024, 'KB')
