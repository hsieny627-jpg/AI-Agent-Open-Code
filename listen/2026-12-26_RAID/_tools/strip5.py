# 影片的格子排成一張連續圖（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# strip.py 資料夾 開始 間隔 幾張 欄數 每張寬 輸出 [左 上 右 下 裁切比例]
import sys; from PIL import Image, ImageDraw; d, a, st, n, c, w, o = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6]), sys.argv[7]; cr = [float(x) for x in sys.argv[8:12]] or None
L = []
for i in range(n):
    try: im = Image.open('%s/%05d.jpg' % (d, a + i * st)).convert('RGB')
    except Exception: break
    if cr: im = im.crop((int(cr[0] * im.width), int(cr[1] * im.height), int(cr[2] * im.width), int(cr[3] * im.height)))
    im = im.resize((w, im.height * w // im.width), 3); ImageDraw.Draw(im).text((4, 2), str(a + i * st), fill=(255, 0, 0)); L.append(im)
h = L[0].height; S = Image.new('RGB', (c * (w + 3), ((len(L) + c - 1) // c) * (h + 3)))
for i, im in enumerate(L): S.paste(im, (i % c * (w + 3), i // c * (h + 3)))
S.save(o, quality=86); print(S.size)
