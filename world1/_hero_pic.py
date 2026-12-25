# 老師選的主角圖（男 23、男 24）➜ 會動的 3D 主角：world1/h/<名字>.bin（形狀）＋ .webp（貼圖）
# 用法：<有 numpy opencv pillow 的 python> world1/_hero_pic.py 放大四倍的圖的資料夾   （資料夾裡要有 b20x4.png b23x4.png b24x4.png）
# 做法：把圖切成頭、胸、腰、上臂、前臂＋拳頭、大腿、小腿、靴子；每一塊照輪廓做出圓圓的厚度，正面貼原圖、背面另外畫；手腳的盔甲用老師的「男 20」換成同色系。
import sys, os, json, struct, numpy as np, cv2
from PIL import Image, ImageDraw
SRC = sys.argv[1]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'h'); AW, AH = 2048, 2048
R = lambda f: np.asarray(Image.open(os.path.join(SRC, f)).convert('RGB')).astype(np.float32)
def poly(P, sh, bl=1.0):
    m = Image.new('L', (sh[1], sh[0]), 0); ImageDraw.Draw(m).polygon([tuple(map(float, p)) for p in P], fill=255); m = np.asarray(m).astype(np.float32) / 255
    return cv2.GaussianBlur(m, (0, 0), bl) if bl else m
def sil(a, pale):  # 白底 ➜ 背景：從外面淹進來，碰到黑線就停
    mn = a.min(2); mx = a.max(2); bg = ((mn > 205) | ((mn > pale) & (a[..., 2] > a[..., 0] + 8) & (mx > 200))).astype(np.uint8); bg = cv2.morphologyEx(bg, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); h, w = bg.shape; m = np.zeros((h + 2, w + 2), np.uint8); b2 = bg.copy()
    for p in [(60, 60), (w - 60, 60), (60, h // 2), (w - 60, 300), (w // 2, 60), (300, 300), (330, 1290), (900, 1250)]:
        if b2[p[1], p[0]] == 1: cv2.floodFill(b2, m, p, 2)
    fg = (b2 != 2).astype(np.uint8); fg = cv2.erode(cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), np.ones((3, 3), np.uint8)); return cv2.GaussianBlur(fg.astype(np.float32), (0, 0), 1.1)
def recol(a, dark, line, gl, k):  # 黑甲 ➜ dark 色調、紅線 ➜ line（金）
    h = a / 255.; v = h.max(2); red = np.clip((h[..., 0] - np.maximum(h[..., 1], h[..., 2]) - .05) * 5, 0, 1) * np.clip((v - .18) * 4, 0, 1); lum = h @ np.array([.3, .55, .15]); base = np.array(dark)[None, None] / 255.
    o = np.clip(lum[..., None] * 1.25 * k, 0, 1) * (.45 + .55 * base / base.max()) + base * .10; q = np.clip(v[..., None] * 1.45, 0, 1) * np.array(line) / 255.; q = np.where((h[..., 1:2] > .35) & (h[..., 0:1] > .75), np.array(gl) / 255. * np.clip(v[..., None] * 1.05, 0, 1), q); r = red[..., None]; return ((o * (1 - r) + q * r) * 255).astype(np.float32)
def bleed(img, m, n=26):  # 顏色往外長，邊邊才不會有白線
    a = (m > .82).astype(np.float32); c = img * a[..., None]; w = a.copy(); o = c.copy(); ow = w.copy()
    for s in (2, 5, 12, n): cb = cv2.GaussianBlur(c, (0, 0), s); wb = cv2.GaussianBlur(w, (0, 0), s); f = (ow < .5) & (wb > 1e-4); o[f] = cb[f] / wb[f][:, None]; ow[f] = 1
    return np.where(a[..., None] > .5, img, o)
o2 = lambda L: [(x + 200, y + 1200) for x, y in L]
RL = o2([(600, 10), (668, 290), (742, 430), (795, 545), (830, 615), (862, 650), (862, 672), (888, 735), (886, 750), (915, 850), (950, 930), (1000, 1002), (1035, 1060), (1056, 1112), (1056, 1180), (1068, 1222), (1086, 1235), (1084, 1300), (1100, 1345), (1084, 1440), (1267, 1440), (1270, 1390), (1230, 1310), (1234, 1305), (1206, 1215), (1212, 1165), (1195, 1110), (1172, 1080), (1158, 980), (1156, 900), (1150, 830), (1130, 760), (1100, 712), (1075, 655), (1060, 650), (1055, 630), (1030, 585), (1030, 510), (1020, 490), (1010, 400), (990, 290), (950, 165), (905, 60), (880, 25)])
BOOT = o2([(384, 1155), (390, 1162), (345, 1218), (312, 1262), (230, 1310), (196, 1335), (192, 1360), (205, 1378), (270, 1394), (370, 1382), (414, 1356), (437, 1334), (450, 1342), (522, 1337), (552, 1312), (554, 1255), (545, 1200), (535, 1170), (547, 1130), (538, 1092), (400, 1092)])
FA = [(x + 200, y) for x, y in [(1010, 1020), (1060, 1000), (1122, 965), (1168, 1010), (1200, 975), (1219, 930), (1228, 960), (1228, 1040), (1222, 1100), (1200, 1220), (1192, 1300), (1184, 1352), (1176, 1350), (1175, 1430), (1165, 1480), (1130, 1517), (1090, 1520), (1030, 1512), (1000, 1470), (988, 1430), (1000, 1380), (1050, 1342), (1072, 1338), (1060, 1290), (1066, 1245), (1042, 1150), (1020, 1085)]]
PD = [(x + 200, y) for x, y in [(850, 612), (900, 590), (918, 592), (910, 540), (912, 500), (927, 463), (945, 500), (985, 555), (1002, 570), (1030, 566), (1040, 500), (1033, 443), (1060, 482), (1085, 535), (1105, 590), (1130, 640), (1140, 690), (1142, 730), (1158, 770), (1160, 800), (1146, 835), (1120, 880), (1050, 862), (960, 850), (905, 830), (868, 800), (848, 740), (852, 680), (905, 650)]]
H = dict(
 b23=dict(pale=300, dark=(112, 72, 46), line=(226, 170, 82), gl=(255, 226, 140), k=1.28, hair=[(74, 26, 18), (150, 66, 34), (226, 120, 62)], coat=[(58, 32, 22), (112, 66, 42), (226, 170, 82)], lin=(92, 30, 26),
   head=[(330, 60), (910, 60), (905, 380), (896, 440), (872, 455), (866, 560), (800, 600), (735, 560), (722, 585), (695, 618), (655, 645), (606, 662), (562, 640), (520, 596), (497, 556), (470, 585), (330, 585)], chin=(606, 655), top=(612, 142), core=(628, 405, 222, 268), nose=(584, 540), gog=[(420, 215), (560, 225), (700, 195), (745, 250), (770, 350), (640, 366), (450, 382), (415, 330)],
   tor=[(400, 668), (480, 612), (530, 592), (570, 560), (700, 560), (735, 584), (762, 560), (826, 604), (868, 662), (812, 702), (842, 712), (846, 850), (856, 950), (870, 1015), (846, 1085), (826, 1150), (816, 1195), (842, 1212), (826, 1240), (866, 1290), (870, 1330), (896, 1420), (904, 1500), (345, 1500), (355, 1400), (380, 1300), (390, 1200), (406, 1100), (420, 1000), (408, 900), (402, 800), (402, 740), (440, 725), (490, 712), (470, 690)], tc=614, tw=[(560, 150), (700, 205), (760, 222), (900, 222), (1015, 226), (1180, 206), (1300, 212), (1380, 236), (1500, 268)], sh=(745, 1330, 1470),
   uar=[(800, 690), (850, 690), (895, 695), (948, 730), (975, 790), (995, 850), (1013, 900), (1040, 950), (1046, 1010), (1040, 1090), (965, 1120), (925, 1110), (895, 1066), (864, 1015), (846, 950), (836, 850), (830, 715)], ush=(885, 775), uel=(985, 1050), flip=False),
 b24=dict(pale=150, dark=(62, 70, 96), line=(214, 168, 96), gl=(150, 232, 255), k=1.05, hair=[(24, 28, 48), (66, 80, 116), (150, 170, 206)], coat=[(26, 30, 44), (62, 70, 90), (206, 160, 96)], lin=(38, 34, 88),
   head=[(370, 60), (900, 60), (900, 430), (850, 520), (800, 520), (772, 530), (742, 505), (724, 540), (690, 572), (650, 596), (610, 604), (572, 574), (534, 532), (516, 500), (505, 535), (480, 535), (370, 470)], chin=(612, 600), top=(620, 108), core=(630, 360, 214, 254), nose=(590, 490), gog=None,
   tor=[(405, 632), (480, 560), (540, 530), (570, 520), (720, 500), (742, 500), (772, 500), (835, 545), (845, 610), (812, 650), (850, 660), (915, 680), (915, 790), (872, 900), (862, 990), (858, 1050), (836, 1120), (806, 1200), (816, 1250), (822, 1290), (856, 1380), (896, 1440), (930, 1500), (300, 1500), (340, 1400), (388, 1300), (401, 1200), (408, 1100), (420, 1000), (425, 880), (420, 840), (382, 800), (376, 740), (380, 690), (430, 685), (490, 670), (470, 640)], tc=606, tw=[(520, 150), (660, 205), (740, 232), (880, 226), (1015, 222), (1180, 196), (1300, 214), (1380, 246), (1500, 300)], sh=(725, 1300, 1460),
   uar=[(440, 680), (385, 682), (362, 760), (330, 845), (285, 905), (240, 960), (250, 985), (300, 1005), (330, 1000), (325, 1040), (330, 1120), (395, 1140), (410, 1100), (420, 1000), (430, 880), (440, 800)], ush=(405, 760), uel=(362, 1090), flip=True))
D20 = R('b20x4.png'); Dsh = D20.shape
class Atlas:
    def __init__(s): s.c = np.zeros((AH, AW, 3), np.float32); s.a = np.zeros((AH, AW), np.float32); s.x = s.y = s.h = 4
    def add(s, img, al):
        h, w = al.shape
        if s.x + w + 4 > AW: s.x = 4; s.y += s.h + 4; s.h = 0
        assert s.y + h <= AH, '貼圖放不下'; s.c[s.y:s.y + h, s.x:s.x + w] = img; s.a[s.y:s.y + h, s.x:s.x + w] = al; r = (s.x, s.y, w, h); s.x += w + 4; s.h = max(s.h, h); return r
def warp(img, m, A, B, tw, th, ya, yb, k=None):  # 讓 A➜B 變成直的：A 在貼圖的 ya 高度、B 在 yb
    A, B = np.array(A, float), np.array(B, float); d = B - A; L = np.hypot(*d); k = (yb - ya) / L; u = d / L; M = k * np.array([[u[1], -u[0]], [u[0], u[1]]]); t = np.array([tw / 2, ya]) - M @ A; T = np.hstack([M, t[:, None]]).astype(np.float32); f = cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC
    sc = 1; i = cv2.warpAffine(cv2.GaussianBlur(img, (0, 0), max(.01, .45 / k)) if k < .8 else img, T, (tw, th), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); return np.clip(i, 0, 255), np.clip(cv2.warpAffine(m, T, (tw, th)), 0, 1), k
class Mesh:
    def __init__(s): s.v = []; s.uv = []; s.f = []
    def grid(s, X, Y, Z, U, V, flip):  # 一張格子（rows, cols）
        b = len(s.v); r, c = X.shape; s.v += np.stack([X, Y, Z], -1).reshape(-1, 3).tolist(); s.uv += np.stack([U, V], -1).reshape(-1, 2).tolist()
        for j in range(r - 1):
            for i in range(c - 1): a, d, e, g = b + j * c + i, b + j * c + i + 1, b + (j + 1) * c + i, b + (j + 1) * c + i + 1; s.f += [(a, e, d), (d, e, g)] if not flip else [(a, d, e), (d, g, e)]
    def out(s):
        v = np.array(s.v, np.float64); f = np.array(s.f); n = np.zeros_like(v); fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); key = {}; id_ = np.array([key.setdefault(tuple(np.round(q * 4000).astype(int)), len(key)) for q in v]); N = np.zeros((len(key), 3))
        for k in range(3): np.add.at(N, id_[f[:, k]], fn)
        n = N[id_]; n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); ok = np.linalg.norm(fn, axis=1) > 1e-12; return v.astype(np.float32), n.astype(np.float32), np.array(s.uv, np.float32), f[ok].astype(np.uint16)
interp = lambda P, y: np.interp(y, [p[0] for p in P], [p[1] for p in P])
def part(at, img, mask, px, y0, y1, cen, half, df, db, rows, cols, beta=.45, back=None, wing=0, slope=.5, zc=None, bump=None, taper=(0, 0)):
    """img,mask ＝ 貼圖（已經放直）；px ＝ 一個像素幾公尺；y(列)=0 在第 y0 列；cen/half ＝ 每一列的中心、半寬（像素）；df/db ＝ 正面、背面的厚度（公尺，函式：列比例, 半寬公尺）"""
    th, tw = mask.shape; al = mask if wing else np.ones_like(mask); im = bleed(img, mask); r0 = at.add(im, al); bk = back if back is not None else im[:, ::-1] * .82; r1 = at.add(bk, np.ones_like(mask)); M = Mesh(); J = np.linspace(0, 1, rows); yy = y1[0] + (y1[1] - y1[0]) * J; c = np.array([cen(y) for y in yy]); a = np.array([max(2, half(y)) for y in yy])
    e = np.ones(rows); 
    if taper[0]: e *= np.sqrt(np.clip(1 - (1 - np.clip(J / taper[0], 0, 1)) ** 2, .0, 1))
    if taper[1]: e *= np.sqrt(np.clip(1 - (1 - np.clip((1 - J) / taper[1], 0, 1)) ** 2, .0, 1))
    tt = np.linspace(-np.pi / 2, np.pi / 2, cols); s = np.sin(tt); g = (1 - beta) * s + beta * tt / (np.pi / 2); F = np.array([df(j, q * px) for j, q in zip(J, a)]); B = np.array([db(j, q * px) for j, q in zip(J, a)]); Zc = np.array([zc(j) if zc else 0 for j in J])
    X = (c[:, None] + a[:, None] * s[None] * e[:, None]) * px - tw / 2 * px; Y = np.repeat(-(yy - y0)[:, None] * px, cols, 1); C = np.sqrt(np.clip(1 - s ** 2, 0, 1))[None]; Zf = C * (F * e)[:, None] + Zc[:, None]; Zb = -C * (B * e)[:, None] + Zc[:, None]; U = c[:, None] + a[:, None] * g[None]; Vv = np.repeat(yy[:, None], cols, 1)
    if bump is not None: Zf = Zf + bump(U, Vv) * np.clip(C * 2.2, 0, 1)
    uv = lambda r, u, v: ((r[0] + np.clip(u, 1, r[2] - 1)) / AW, 1 - (r[1] + np.clip(v, 1, r[3] - 1)) / AH)
    M.grid(X, Y, Zf, *uv(r0, U, Vv), False); M.grid(X, Y, Zb, *uv(r1, tw - U, Vv), True)
    if wing:  # 圓圓的身體外面還有尖尖的頭髮、領子：往外、往後長出去
        for sd in (-1, 1):
            q = np.linspace(1, wing, 6); xx = c[:, None] + sd * a[:, None] * q[None]; zz = Zc[:, None] - slope * (q[None] - 1) * a[:, None] * px; zz = zz + (1 - e)[:, None] * -.02; M.grid(xx * px - tw / 2 * px, np.repeat(-(yy - y0)[:, None] * px, 6, 1), zz, *uv(r0, xx, np.repeat(yy[:, None], 6, 1)), sd < 0)
    return M
def segs(mask, sm=5):  # 每一列最大的那一段：中心、半寬
    th, tw = mask.shape; c = np.full(th, np.nan); a = np.full(th, np.nan)
    for y in range(th):
        r = mask[y] > .5; best = 0; x = 0
        while x < tw:
            if r[x]:
                q = x
                while x < tw and r[x]: x += 1
                if x - q > best: best = x - q; c[y] = (q + x) / 2; a[y] = (x - q) / 2
            else: x += 1
    ok = ~np.isnan(c); i = np.arange(th); c = np.interp(i, i[ok], c[ok]); a = np.interp(i, i[ok], a[ok]); ks = sm * 6 + 1; f = lambda z: cv2.GaussianBlur(np.pad(z, ks, mode='edge')[None].astype(np.float32), (ks | 1, 1), sm)[0][ks:-ks]; c, a = f(c), f(a); rng = i[ok]; return (lambda y: float(np.interp(y, i, c))), (lambda y: float(np.interp(y, i, a)) - .8), (rng[0], rng[-1])
def hairtex(w, h, col, sd):  # 後腦的頭髮：一束一束的髮絲
    r = np.random.RandomState(sd); x = np.linspace(0, 1, w)[None]; y = np.linspace(0, 1, h)[:, None]; n = np.zeros((h, w), np.float32)
    for k, amp in ((9, .5), (23, .32), (61, .18)):
        p = r.rand(k + 4).astype(np.float32); X = (x + .10 * np.sin(y * 3.2 + 1.2) * (x - .5) * 2) * k + 1; i = np.clip(X.astype(int), 0, k + 2); f = X - i; f = f * f * (3 - 2 * f); n += amp * (p[i] * (1 - f) + p[i + 1] * f)
    hl = np.exp(-((y - .27 - .05 * np.sin(x * 40)) / .07) ** 2) * .55; t = np.clip(n * .95 + hl * (n + .3) - y * .28 + .12, 0, 1)[..., None]; a, b, c = [np.array(q, np.float32) for q in col]; return np.where(t < .5, a + (b - a) * t * 2, b + (c - b) * (t - .5) * 2).astype(np.float32)
def locktex(w, h, col, sd):  # 一束頭髮：髮絲、反光、深色的邊
    r = np.random.RandomState(sd); x = np.linspace(-1, 1, w)[None]; y = np.linspace(0, 1, h)[:, None]; n = np.zeros((h, w), np.float32); a, b, c = [np.array(q, np.float32) for q in col]
    for k, amp in ((5, .5), (13, .35), (31, .2)):
        p = r.rand(k + 4).astype(np.float32); X = (x * .5 + .5) * k + 1; i = np.clip(X.astype(int), 0, k + 2); f = X - i; f = f * f * (3 - 2 * f); n = n + amp * (p[i] * (1 - f) + p[i + 1] * f)
    t = np.clip(.10 + n * .62 + .55 * np.exp(-((y - .36 - .05 * np.sin(x * 9 + sd)) / .10) ** 2) * (n + .15) - .30 * np.clip(.22 - y, 0, 1) / .22 - .16 * y, 0, 1)[..., None]; o = np.where(t < .5, a + (b - a) * t * 2, b + (c - b) * (t - .5) * 2); e = np.clip((np.abs(x) - .80) / .14, 0, 1)[..., None]; return (o * (1 - e) + a * .42 * e).astype(np.float32)
def locks(at, M, q, spiky, rx, ry, yc):  # 後腦、兩側：一束一束真的翹起來的頭髮
    r = np.random.RandomState(11 if spiky else 7); T4 = [at.add(locktex(64, 200, q['hair'], 20 + k), np.ones((200, 64))) for k in range(4)]; C = np.array([0, yc, -.004]); E = np.array([rx * 1.05, ry * 1.04, .143]); D = np.pi / 180
    rings = [(4, 62, 10, .070, .030, .036), (30, 98, 13, .066, .036, .040), (58, 124, 13, .060, .030, .040), (84, 146, 11, .052, .022, .034)]
    for ri, (a0, a1, cnt, wd, fl, _) in enumerate(rings):
        for k in range(cnt):
            f = (k + (.5 if ri % 2 else 0) + r.rand() * .3) / cnt; ph = (-8 + 196 * f) * D; th0 = (a0 + r.rand() * 8) * D; th1 = (a1 + (r.rand() - .5) * 18) * D; tw = (r.rand() - .5) * (.55 if spiky else .25); w = wd * (.85 + r.rand() * .35); fl2 = fl * (.7 + r.rand() * .8) * (1.35 if spiky else .55); up = (.050 if spiky else 0) * r.rand(); t = np.linspace(0, 1, 7); th = th0 + (th1 - th0) * t ** .92; pp = ph + tw * t; d = np.stack([np.sin(th) * np.cos(pp), np.cos(th), -np.sin(th) * np.sin(pp)], 1); base = C + d * E; nn = d / E; nn /= np.linalg.norm(nn, axis=1, keepdims=True); P = base + nn * (.004 + .004 * ri % .009 + fl2 * t[:, None] ** 2.1); P[:, 1] += up * t ** 2.6; tg = np.gradient(P, axis=0); sd = np.cross(tg, nn); sd /= np.linalg.norm(sd, axis=1, keepdims=True); W2 = (w * (1 - t ** 2.6) * (.50 + .50 * np.minimum(1, t * 3.5)))[:, None]; cols = np.array([-1, -.45, .45, 1.]); G = P[:, None] + sd[:, None] * W2[:, None] * cols[None, :, None] * .5 + nn[:, None] * (np.array([0, .011, .011, 0])[None, :, None] * (1 - t[:, None, None] * .8)); x, y, ww, hh = T4[r.randint(4)]; U = (x + 2 + (ww - 4) * (cols * .5 + .5)) / AW; V = 1 - (y + 2 + (hh - 4) * t) / AH; M.grid(G[..., 0], G[..., 1], G[..., 2], np.repeat(U[None], 7, 0), np.repeat(V[:, None], 4, 1), False)
def coatback(w, h, q, belt):  # 背後的外套：中間一條縫、肩膀的弧線、金邊
    a, b, g = [np.array(c, np.float32) for c in q['coat']]; x = np.linspace(-1, 1, w)[None]; y = np.linspace(0, 1, h)[:, None]; f = .55 + .30 * np.cos(x * 3.2) + .10 * np.sin(x * 14 + y * 3) * y - .15 * y; im = (a + (b - a) * np.clip(f, 0, 1)[..., None]).astype(np.float32); P = Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(P); G = tuple(int(v) for v in g); K = (18, 10, 10)
    def ln(p, wd): d.line(p, fill=K, width=wd + 5, joint='curve'); d.line(p, fill=G, width=wd, joint='curve')
    ln([(w * .5, h * .30), (w * .5, h)], 5); ln([(w * t, h * (.30 - .16 * abs(t - .5) * 2 + .05 * np.cos((t - .5) * 6))) for t in np.linspace(0, 1, 24)], 6); d.rectangle([0, h * belt, w, h * (belt + .075)], fill=(44, 24, 18), outline=K, width=4); d.rectangle([w * .44, h * (belt - .012), w * .56, h * (belt + .087)], outline=G, width=7); r = w * .13; cx, cy = w * .5, h * .17; d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=G, width=7); d.ellipse([cx - r * .45, cy - r * .45, cx + r * .45, cy + r * .45], outline=G, width=5)
    for i in range(12): t = i * np.pi / 6; d.line([(cx + np.cos(t) * r * .9, cy + np.sin(t) * r * .9), (cx + np.cos(t) * r * 1.22, cy + np.sin(t) * r * 1.22)], fill=G, width=9)
    return np.asarray(P).astype(np.float32)
def cloth(w, h, q):  # 長外套的下擺：左半 ＝ 外面、右半 ＝ 裡面
    a, b, g = [np.array(c, np.float32) for c in q['coat']]; x = np.linspace(0, 1, w)[None]; y = np.linspace(0, 1, h)[:, None]; f = .50 + .28 * np.sin(x * 25) * (.35 + .65 * y) + .10 * np.sin(x * 61 + 1) * y - .12 * y; im = a + (b * 1.08 - a) * np.clip(f, 0, 1)[..., None]; P = Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(P); G = tuple(int(v) for v in g); K = (18, 10, 10)
    for o, wd, c in ((0, 13, K), (4, 11, G), (26, 3, G)): d.line([(o + wd / 2, 0), (o + wd / 2, h - o - wd / 2), (w - o - wd / 2, h - o - wd / 2), (w - o - wd / 2, 0)], fill=c, width=wd, joint='curve')
    for cx in (w * .17, w * .5, w * .83):
        cy, r = h * .80, w * .045; d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=G, width=5)
        for i in range(8): t = i * np.pi / 4; d.line([(cx + np.cos(t) * r, cy + np.sin(t) * r), (cx + np.cos(t) * r * 1.35, cy + np.sin(t) * r * 1.35)], fill=G, width=6)
    L = np.array(q['lin'], np.float32); inn = L * (.55 + .5 * np.clip(f, 0, 1))[..., None]; return np.asarray(P).astype(np.float32), inn.astype(np.float32)
def make(n):
    q = H[n]; a = R(n + 'x4.png'); m = sil(a, q['pale']); sh = m.shape; at = Atlas(); D2 = recol(D20, q['dark'], q['line'], q['gl'], q['k']); P = {}
    # 頭：下巴到頭頂 .30 公尺
    hx, hy, rx, ry = q['core']; sc = .30 / (q['chin'][1] - q['top'][1]); tw, th = 420, 470; k = th / 600.; x0 = hx - tw / 2 / k; y0 = q['chin'][1] + 14 - th / k; T = np.float32([[k, 0, -x0 * k], [0, k, -y0 * k]]); W = lambda i: cv2.warpAffine(cv2.GaussianBlur(i, (0, 0), .5) if i.ndim == 3 else i, T, (tw, th), flags=cv2.INTER_CUBIC if i.ndim == 3 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE if i.ndim == 3 else cv2.BORDER_CONSTANT)
    hi, hm = np.clip(W(a), 0, 255), np.clip(W(m * poly(q['head'], sh)), 0, 1); px = sc / k; cy, ch = (hy - y0) * k, (q['chin'][1] - y0) * k; Rx, Ry = rx * k, ry * k
    hb = np.clip(((hi[..., 0] < 205) & ((hi[..., 0] - hi[..., 2] > 24) if n == 'b23' else (hi[..., 2] >= hi[..., 0] - 6))).astype(np.float32) * (hm > .5), 0, 1); hb = cv2.GaussianBlur(hb, (0, 0), 5) * .013; nx, ny = (q['nose'][0] - x0) * k, (q['nose'][1] - y0) * k; yy, xx = np.mgrid[0:th, 0:tw].astype(np.float32); hb += .017 * np.exp(-(((xx - nx) / 11) ** 2 + ((yy - ny) / 24) ** 2)) * (yy < ny + 16)
    if q['gog']: gm = cv2.GaussianBlur(np.clip(W(m * poly(q['gog'], sh)), 0, 1), (0, 0), 4); hb = hb * (1 - gm) + gm * .036
    bm = lambda U, V: cv2.remap(hb.astype(np.float32), U.astype(np.float32), V.astype(np.float32), cv2.INTER_LINEAR); hf = lambda y: Rx * np.sqrt(max(.0, 1 - ((y - cy) / Ry) ** 2)) if y < cy else Rx * max(.30, 1 - ((y - cy) / Ry) ** 2.3 * .74); chn = (q['chin'][0] - x0) * k; cn = lambda y: tw / 2 + (chn - tw / 2) * np.clip((y - cy) / Ry, 0, 1) ** 1.3
    P['head'] = part(at, hi, hm, px, ch, (max(3, cy - Ry + 1.5), ch + 4), cn, hf, lambda j, w: .128 * np.sqrt(max(0, 1 - max(0, (.40 - j) / .40) ** 2.2)) * (1 - .22 * max(0, j - .6) / .4) + .004, lambda j, w: .135 * np.sqrt(max(0, 1 - max(0, (.42 - j) / .42) ** 2)) * (1 - .55 * max(0, j - .62) / .38) + .004, 30, 19, .30, hairtex(tw, th, q['hair'], 5), 1.5, .95, None, bm); locks(at, P['head'], q, n == 'b23', sc * rx, sc * ry, sc * (q['chin'][1] - hy))
    # 胸（含領子）、腰：同一張圖
    y7, yb, yh = q['sh']; tw, th = 420, 640; ty0 = min(p[1] for p in q['tor']); k = th / (1504. - ty0); x0 = q['tc'] - tw / 2 / k; T = np.float32([[k, 0, -x0 * k], [0, k, -ty0 * k]]); ti, tm = np.clip(cv2.warpAffine(cv2.GaussianBlur(a, (0, 0), .8), T, (tw, th), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), 0, 255), np.clip(cv2.warpAffine(m * poly(q['tor'], sh), T, (tw, th)), 0, 1)
    sc = .50 / (yb - y7); px = sc / k; Y = lambda y: (y - ty0) * k; hw = lambda y: interp(q['tw'], y / k + ty0) * k; mid = lambda y: tw / 2; bk = coatback(tw, th, q, (yb - ty0) / (1504. - ty0) - .02); ti = bleed(ti, tm)
    P['chest'] = part(at, ti, tm, px * 1.07, Y(y7) + .335 / px, (2, Y(yb + 40)), mid, hw, lambda j, w: .078 + .052 * np.sin(min(1, j * 1.5) * 1.75) - .012 * j, lambda j, w: .022 + .100 * np.sin(min(1, j * 1.7) * 1.55) - .012 * j, 22, 17, .35, bk, 1.75, .42)
    hp = part(at, ti[int(Y(yb - 30)):], tm[int(Y(yb - 30)):], px, 40 * k + .06 / px - .06 / px + 30 * k, (0, th - int(Y(yb - 30)) - 3), mid, lambda y: hw(min(y, 90 * k) + Y(yb - 30)) * 1.03, lambda j, w: .118 + .012 * j, lambda j, w: .120 + .02 * j, 9, 17, .35, bk[int(Y(yb - 30)):]); P['hip'] = hp
    # 上臂（袖子）
    uim, um, A, B, pg = a, m, q['ush'], q['uel'], q['uar']
    if q['flip']: uim = a[:, ::-1].copy(); um = m[:, ::-1].copy(); f = lambda p: (sh[1] - 1 - p[0], p[1]); A, B, pg = f(A), f(B), [f(p) for p in pg]
    um = um * poly(pg, sh); i, mk, k = warp(uim, um, A, B, 230, 300, 78, 270); c, h, r = segs(mk, 6); px = .275 / 192; P['arm'] = part(at, i, mk, px, 78, (r[0] + 1, min(r[1], 297)), c, h, lambda j, w: w * .86 + .004, lambda j, w: w * .86 + .004, 15, 13, .45, None, 0, .5, None, None, (.34, 0))
    # 肩甲：這張圖的右邊 ＝ 角色的左肩（+x）
    T = np.float32([[.62, 0, -1040 * .62], [0, .62, -436 * .62]]); tw, th = 210, 282; i = np.clip(cv2.warpAffine(cv2.GaussianBlur(D2, (0, 0), .6), T, (tw, th), flags=cv2.INTER_CUBIC), 0, 255); mk = np.clip(cv2.warpAffine(poly(PD, Dsh), T, (tw, th)), 0, 1); px = .00118; core = [(0, 40), (100, 62), (150, 84), (200, 92), (240, 80), (281, 40)]; P['pad'] = part(at, i, mk, px, 172, (74, 276), lambda y: 96 + 14 * (y - 100) / 180, lambda y: np.interp(y, [p[0] for p in core], [p[1] for p in core]), lambda j, w: .112 * np.sin(np.pi * (.22 + .60 * j)), lambda j, w: .100 * np.sin(np.pi * (.22 + .60 * j)), 14, 13, .35, None, 1.35, .55)
    # 前臂護手＋拳頭
    i, mk, k = warp(D2, poly(FA, Dsh), (1318, 1005), (1290, 1430), 230, 420, 62, 352); c, h, r = segs(mk, 4); px = .335 / 290; P['fore'] = part(at, i, mk, px, 62, (r[0] + 1, r[1] - 1), c, h, lambda j, w: w * .92, lambda j, w: w * .86, 24, 13, .45, None, 0, .5, None, None, (.05, .10))
    # 大腿、小腿（膝蓋護甲在小腿）
    lm = poly(RL, Dsh); i, mk, k = warp(D2, lm, (1040, 1340), (1172, 1800), 250, 430, 60, 372); c, h, r = segs(mk, 8); px = .45 / 312; P['thigh'] = part(at, i, mk, px, 60, (6, 402), c, lambda y: h(y) * .90, lambda j, w: w * 1.02, lambda j, w: w * 1.05, 18, 15, .45, None, 0, .5, None, None, (.10, .10))
    i, mk, k = warp(D2, lm, (1172, 1815), (1335, 2372), 230, 500, 74, 440); c, h, r = segs(mk, 6); px = .44 / 366; P['shin'] = part(at, i, mk, px, 74, (8, 470), c, h, lambda j, w: w * 1.0, lambda j, w: w * 1.08, 24, 15, .45, None, 0, .5, lambda j: -.018 * np.sin(np.clip((j - .15) / .7, 0, 1) * np.pi), None, (.07, 0))
    # 靴子：圖是側面 ➜ 左邊是前面
    i, mk, k = warp(D2, poly(BOOT, Dsh), (690, 2330), (690, 2580), 330, 250, 34, 232); c, h, r = segs(mk, 3); px = .00104; b = part(at, i, mk, px, 232 - .060 / px, (r[0] + 1, r[1] - 1), c, h, lambda j, w: min(w * .95, .074 + .012 * j), lambda j, w: min(w * .95, .074 + .012 * j), 16, 17, .25, None, 0, .5, None, None, (.02, .06)); v = np.array(b.v); b.v = np.stack([v[:, 2], v[:, 1], -v[:, 0]], -1).tolist(); P['boot'] = b
    co, ci = cloth(420, 300, q); r0, r1 = at.add(co, np.ones(co.shape[:2])), at.add(ci, np.ones(ci.shape[:2])); info = dict(cloth=[[r[0] / AW, 1 - (r[1] + r[3]) / AH, (r[0] + r[2]) / AW, 1 - r[1] / AH] for r in (r0, r1)])
    os.makedirs(OUT, exist_ok=True); im = Image.fromarray(np.dstack([np.clip(at.c, 0, 255), np.clip(at.a, 0, 1) * 255]).astype(np.uint8), 'RGBA'); im.save(os.path.join(OUT, n + '.webp'), quality=90, method=6, exact=True); hd = dict(parts=[], info=info); body = b''; tri = 0
    for kx in ('hip', 'chest', 'head', 'arm', 'pad', 'fore', 'thigh', 'shin', 'boot'):
        v, nn, uv, f = P[kx].out(); lo, hi_ = v.min(0), v.max(0); hd['parts'].append(dict(k=kx, n=len(v), t=len(f), lo=lo.tolist(), sz=(hi_ - lo).tolist())); tri += len(f); body += np.round((v - lo) / np.maximum(hi_ - lo, 1e-9) * 65535).astype('<u2').tobytes() + np.round(nn * 32767).astype('<i2').tobytes() + np.round(uv * 65535).astype('<u2').tobytes() + f.astype('<u2').tobytes()
    j = json.dumps(hd).encode(); j += b' ' * ((4 - len(j) % 4) % 4); open(os.path.join(OUT, n + '.bin'), 'wb').write(struct.pack('<I', len(j)) + j + body); print(n, '三角形', tri, '檔案', len(j) + len(body), os.path.getsize(os.path.join(OUT, n + '.webp')), {k: [round(float(z), 3) for z in np.ptp(np.array(P[k].v), 0)] for k in P})
for n in ('b23',): make(n)  # 藍髮（b24）改用老師的三面圖：_hero_sheet.py
