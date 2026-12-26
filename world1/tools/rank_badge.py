"""戰士位階的 7 個勳章（老師 2026-12-26 訊息 68、69）：用老師給過的圖疊起來，老師的新圖（生圖清單 49A～49G）來了就換掉
   python -I world1/tools/rank_badge.py 零件資料夾 輸出資料夾 [哪幾個 0,1,2…]
   零件（去背 PNG）：coin sw24 sw25 sun ice scy spr ham（遊戲裡的立體武器拍成大圖）、wing 齒輪翅膀、gold 黃金翅膀、gem 水晶翅膀、crown 皇冠、star 星星、tsw 有翅膀的神劍、clk 時鐘光環
   🔒 老師：微亮、柔和、嚴禁刺眼 ➜ 圖本身不加光暈，光由網頁加（rank.js .rkg，最亮 .7）"""
import sys, os
import numpy as np
from scipy import ndimage
from PIL import Image, ImageFilter
P, O = sys.argv[1], sys.argv[2]; ONLY = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(7)
N, F = 1760, 368      # 座標照 1024 的格子寫，四周多留 F 格（翅膀不會被切到）；最後整個縮到剛好放得下
def hx(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
_c = {}
def part(n):
    if n not in _c:
        im = Image.open(os.path.join(P, n + '.png')).convert('RGBA'); a = np.asarray(im)[..., 3]; b, st = ndimage.label(a > 12); z = ndimage.sum(a > 12, b, range(1, st + 1)); y, x = np.where(b == 1 + int(np.argmax(z))); im = Image.fromarray(np.dstack([np.asarray(im)[..., :3], np.where(ndimage.binary_dilation(b == 1 + int(np.argmax(z)), iterations=3), a, 0)]).astype(np.uint8), 'RGBA') if n not in ('gem', 'tsw', 'clk') else im; _c[n] = im.crop((x.min(), y.min(), x.max() + 1, y.max() + 1))
    return _c[n]
def duo(im, c, keep=1):
    """換金屬的顏色：暗 中 亮；發光的藍色符文照原來的（keep）"""
    a = np.asarray(im).astype(np.float32) / 255; rgb = a[..., :3]; L = rgb @ np.array([.30, .56, .14], np.float32); L = np.clip((L - .03) / .74, 0, 1)[..., None]; d, m, h = (hx(q) for q in c)
    o = np.where(L < .5, d + (m - d) * (L * 2), m + (h - m) * (L * 2 - 1))
    if keep: k = np.clip((rgb[..., 2] - rgb[..., 0]) * 3.2, 0, 1)[..., None]; o = o * (1 - k) + rgb * k
    return Image.fromarray((np.dstack([np.clip(o, 0, 1), a[..., 3]]) * 255).astype(np.uint8), 'RGBA')
def lum(im, k, s=1.0):
    a = np.asarray(im).astype(np.float32) / 255; g = a[..., :3].mean(-1, keepdims=True); c = np.clip((g + (a[..., :3] - g) * s) * k, 0, 1); return Image.fromarray((np.dstack([c, a[..., 3]]) * 255).astype(np.uint8), 'RGBA')
class C:
    def __init__(s): s.im = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    def put(s, im, cx, cy, size, deg=0, flip=0, by='h', sh=.55, blur=14, dy=10, clip=None):
        """size ＝ 高（by h）或寬（by w）幾格；sh ＝ 落在後面的影子多深（只落在已經有東西的地方，外面不會一團黑）"""
        if isinstance(im, str): im = part(im)
        if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
        k = size / (im.height if by == 'h' else im.width); im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
        if deg: im = im.rotate(deg, Image.BICUBIC, expand=True)
        L = Image.new('RGBA', (N, N), (0, 0, 0, 0)); L.paste(im, (round(cx + F - im.width / 2), round(cy + F - im.height / 2)))
        if clip is not None: a = np.asarray(L).copy(); a[..., 3] = (a[..., 3] * clip).astype(np.uint8); L = Image.fromarray(a, 'RGBA')
        if sh:
            a = L.getchannel('A').filter(ImageFilter.GaussianBlur(blur)); a = np.roll(np.asarray(a).astype(np.float32) / 255, dy, 0); b = np.asarray(s.im).astype(np.float32); b[..., :3] *= (1 - a * sh)[..., None]; s.im = Image.fromarray(b.astype(np.uint8), 'RGBA')
        s.im.alpha_composite(L)
    def done(s, i):
        """最後：上面亮、下面暗一點（一整塊立體的感覺）、很細的深色外框（貼在任何背景都看得清楚）"""
        a = np.asarray(s.im).astype(np.float32) / 255; y = np.linspace(0, 1, N, dtype=np.float32)[:, None, None]; a[..., :3] = np.clip(a[..., :3] * (1.10 - .26 * y), 0, 1); im = Image.fromarray((a * 255).astype(np.uint8), 'RGBA')
        al = im.getchannel('A'); e = al.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2.2)); b = Image.new('RGBA', (N, N), (10, 12, 26, 0)); b.putalpha(Image.fromarray((np.asarray(e).astype(np.float32) * .86).astype(np.uint8))); b.alpha_composite(im)
        y, x = np.where(np.asarray(b)[..., 3] > 8); m = 20; bb = (x.min(), y.min(), x.max() + 1, y.max() + 1); w, h = bb[2] - bb[0], bb[3] - bb[1]; k = min((N - 2 * m) / w, (N - 2 * m) / h)
        c = b.crop(bb).resize((round(w * k), round(h * k)), Image.LANCZOS); f = Image.new('RGBA', (N, N), (0, 0, 0, 0)); f.paste(c, ((N - c.width) // 2, (N - c.height) // 2)); f = f.resize((512, 512), Image.LANCZOS); f.save(os.path.join(O, 'b%d.webp' % i), quality=90, method=6, alpha_quality=96); f.save(os.path.join(P, '_b%d.png' % i)); return f
IRON, BRNZ, CRIM, SILV, GOLD, SAPH = ('#0c1018', '#59657a', '#dfe8f2'), ('#1c0c05', '#8f4c22', '#f6c08c'), ('#14060a', '#85202c', '#ffc2a4'), ('#0e1626', '#7c8fb4', '#f8fbff'), ('#2c1402', '#d08a22', '#fff0b4'), ('#04103c', '#2166dc', '#d4f4ff')
def wheel(c): return duo(part('coin'), c)
def b0():
    s = C(); s.put(wheel(IRON), 512, 540, 690); s.put(lum(part('sw25'), .94, .55), 512, 500, 960, sh=.7); return s
def b1():
    s = C(); s.put(wheel(BRNZ), 512, 520, 740)
    s.put('sw25', 512, 500, 1010, -38, 1, sh=.7); s.put('sw25', 512, 500, 1010, 38, sh=.7); return s
def b2():
    s = C(); s.put(wheel(CRIM), 512, 520, 720); s.put('spr', 512, 505, 1060, -44, sh=.65); s.put('spr', 512, 505, 1060, 44, sh=.65); s.put('sun', 512, 500, 985, sh=.8, blur=18); return s
def b3():
    s = C(); W = part('wing'); s.put(W, 190, 400, 560, 0, 0, 'h', sh=0); s.put(W, 834, 400, 560, 0, 1, 'h', sh=0); s.put(wheel(SILV), 512, 560, 600, sh=.75); s.put(lum(part('star'), 1.08), 512, 545, 500, sh=.7); s.put('sw24', 512, 490, 1000, sh=.8, blur=18); return s
def b4():
    s = C(); G = part('gold'); s.put(G, 150, 372, 640, 0, 1, 'h', sh=0); s.put(G, 874, 372, 640, 0, 0, 'h', sh=0); s.put(wheel(GOLD), 512, 560, 620, sh=.75); s.put('sun', 512, 560, 880, -40, sh=.7); s.put('sun', 512, 560, 880, 40, sh=.7); s.put('crown', 512, 190, 350, 0, 0, 'w', sh=.7); return s
ICE, NOVA = ('#062a8c', '#38a4ff', '#f2feff'), ('#2a1478', '#8a63ff', '#fbf4ff')      # 水晶翅膀不用彩虹色（像童話）
def b5():
    s = C(); G = duo(part('gem'), ICE, 0); W = part('wing'); s.put(G, 120, 268, 660, 0, 1, 'h', sh=0); s.put(G, 904, 268, 660, 0, 0, 'h', sh=0); s.put(W, 176, 560, 560, 16, 0, 'h', sh=.55); s.put(W, 848, 560, 560, -16, 1, 'h', sh=.55)
    s.put(wheel(SAPH), 512, 600, 620, sh=.8); s.put('sw24', 512, 540, 1040, sh=.8, blur=18); s.put('crown', 512, 74, 330, 0, 0, 'w', sh=.6); return s
def b6():
    s = C(); G = part('gold'); M = duo(part('gem'), NOVA, 0); s.put(part('clk'), 512, 480, 1180, sh=0); s.put(M, 96, 210, 640, 4, 1, 'h', sh=.4); s.put(M, 928, 210, 640, -4, 0, 'h', sh=.4); s.put(G, 122, 712, 580, 34, 1, 'h', sh=.5); s.put(G, 902, 712, 580, -34, 0, 'h', sh=.5)
    s.put(wheel(('#3a1c02', '#f0ae34', '#fffdf0')), 512, 560, 640, sh=.8); s.put(lum(part('tsw'), .97, 1.25), 512, 590, 1420, 0, 0, 'w', sh=.8, blur=22); s.put('crown', 512, 40, 380, 0, 0, 'w', sh=.75); return s
for i in ONLY: globals()['b%d' % i]().done(i)
