# world1/_sky.py — 老師的奇幻場景（2026-12-25 訊息 49 新圖 01～08、反面的版本，加上 stage2～5）➜ 三層有遠有近的畫（sky.js 用）
#   W1ENV=模型資料夾 python world1/_sky.py 圖的資料夾 深度資料夾 輸出資料夾 名字…
#   每一張畫 ➜ sk_名字_0.webp（最遠，補滿）、_1.webp（中間，透明邊）、_2.webp（最近，透明邊）、_d.webp（三層各自的遠近：紅 遠層、綠 中層、藍 近層）＋ sky.json（哪些格子有東西）
#   畫的內容不改；只有「被前面擋住、鏡頭移動才會露出來」的地方用 LaMa 補。
import sys, os, json, numpy as np, cv2
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tools'))
from paint_seg import lama, Pic
W, H = 2048, 878; GX, GY = 96, 42   # 圖的大小；網格
# 名字: (中層從多近開始, 近層從多近開始)；深度 0 ＝ 最遠、1 ＝ 最近
P = dict(sea=(.155, .37), neon=(.13, .50), crys=(.15, .47), crys3=(.135, .47), cloud=(.095, .44), cloud2=(.095, .44), gala=(.125, .47), volc=(.14, .46), volc2=(.17, .46), gard=(.24, .49), gard2=(.24, .49), auro=(.10, .44), stage2=(.16, .42), stage3=(.10, .64), stage4=(.10, .34), stage5=(.19, .62), ice=(.34, .60), sanc=(.34, .63), stad=(.08, .60), base=(.12, .63), colo=(.12, .54), moon=(.25, .39), moon2=(.09, .44), cast=(.08, .53))   # 切線要落在兩個東西中間（_thr 量的），切在一個東西的中間 ＝ 那個東西會糊掉一塊
# 細細的尖塔，深度圖常常看成天空（尖塔會飛走）➜ 用 SAM 把整座城堡圈起來，城堡裡面一樣遠。每一格 ＝ (看哪一塊, 要的點, 不要的點)，座標 ＝ 2048 x 878
LIFT = dict(
    cloud=[((1060, 100, 1580, 620), [(1331, 300), (1235, 470), (1330, 480), (1450, 480), (1520, 440)], [(1100, 250), (1560, 250), (1130, 560)]), ((1190, 130, 1490, 430), [(1331, 200), (1331, 300), (1262, 300), (1360, 300), (1440, 330)], [(1210, 180), (1470, 180), (1290, 180), (1400, 220)]), ((1090, 340, 1290, 540), [(1120, 440), (1200, 350), (1160, 470), (1235, 470)], [(1100, 360), (1155, 370)]), ((1420, 260, 1580, 420), [(1440, 330), (1527, 410)], [(1480, 290), (1560, 300)])],
    sea=[((1000, 90, 1600, 690), [(1290, 300), (1290, 420), (1220, 400), (1090, 420), (1350, 440), (1450, 420), (1050, 540)], [(1100, 200), (1500, 200), (1180, 250)]), ((1180, 95, 1430, 345), [(1290, 150), (1290, 250), (1225, 260), (1345, 300)], [(1200, 130), (1400, 130), (1250, 170)]), ((870, 370, 1100, 600), [(898, 460), (1090, 420), (1000, 480)], [(950, 400), (1010, 400)])],
    cast=[((420, 30, 1140, 750), [(710, 225), (705, 322), (550, 300), (970, 330), (810, 465), (1093, 390), (495, 480)], [(630, 90), (1000, 160), (450, 200)]), ((500, 30, 900, 430), [(710, 110), (710, 225), (642, 180), (793, 188), (865, 255), (550, 255)], [(590, 120), (850, 100), (760, 130)]), ((880, 230, 1180, 530), [(970, 300), (1093, 350), (1093, 440), (960, 440)], [(1030, 290), (1150, 330)])])
def lift(n, src, I, d):
    if n not in LIFT: return d
    p = Pic(src + '/' + n + '.jpg', cv2.imread(src + '/' + n + '.jpg').shape[1] / W); m = np.zeros((H, W), np.float32); t1, t2 = P[n]
    for bx, pos, neg in LIFT[n]: o, q = p.sam(bx, pos, neg); x0, y0, x1, y1 = bx; m[y0:y1, x0:x1] = np.maximum(m[y0:y1, x0:x1], (cv2.resize(o, (x1 - x0, y1 - y0), interpolation=cv2.INTER_CUBIC) > 0).astype(np.float32))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, el(3)); k = m * (d > t1 + .02); b = lambda z: cv2.GaussianBlur(z, (0, 0), 26); q = np.clip(b(d * k) / np.maximum(b(k), 1e-4), t1 + .045, t2 - .06); q = np.where(b(k) > .004, q, np.median(d[k > 0]))
    o = np.where(cv2.dilate(m, el(7)) > 0, 9., d).astype(np.float32); o = np.where(o > 8, cv2.erode(np.where(o > 8, 9., d).astype(np.float32), el(10)), d); o = np.where(o > 8, cv2.erode(o, el(16)), o); o = np.where(o > 8, d, o); s = np.clip(guided(I, m, 2, 1e-4), 0, 1); print(n, '城堡', round(float(np.median(d[k > 0])), 3), flush=True); return o * (1 - s) + q * s
el = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def box(a, r): return cv2.boxFilter(a, -1, (2 * r + 1, 2 * r + 1), borderType=cv2.BORDER_REFLECT)
def guided(I, p, r=6, e=1e-4):  # 照著畫的邊把深度修準
    g = cv2.cvtColor(I, cv2.COLOR_RGB2GRAY); mi, mp = box(g, r), box(p, r); c = box(g * p, r) - mi * mp; v = box(g * g, r) - mi * mi; a = c / (v + e); b = mp - a * mi; return box(a, r) * g + box(b, r)
def grow(c, m, n=26):  # 有顏色的地方往外長（邊邊不會有後面的顏色）
    c = c * m[..., None]; w = m.astype(np.float32); L = [(c, w)]
    while min(L[-1][0].shape[:2]) > 4: a, b = L[-1]; L.append((cv2.resize(a, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), cv2.resize(b, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)))
    o = L[-1][0] / np.maximum(L[-1][1], 1e-6)[..., None]
    for a, b in L[-2::-1]: o = cv2.resize(o, (a.shape[1], a.shape[0]), interpolation=cv2.INTER_LINEAR); k = np.clip(b * 4, 0, 1)[..., None]; o = o * (1 - k) + a / np.maximum(b, 1e-6)[..., None] * k
    return o
def fill(I, hole):  # LaMa：一塊一塊補，重疊的地方慢慢接起來
    out, wt = np.zeros_like(I), np.zeros((H, W, 1), np.float32); n = H; xs = [0, (W - n) // 2, W - n]
    for x in xs:
        a, m = I[:, x:x + n], hole[:, x:x + n].astype(np.float32); o = lama(a, m) if m.any() else a; g = np.minimum(np.arange(n) + 1 if x else np.full(n, 1e9), n - np.arange(n) if x < W - n else np.full(n, 1e9)); g = np.clip(g / 200., .01, 1)[None, :, None].astype(np.float32); out[:, x:x + n] += o * g; wt[:, x:x + n] += g
    return out / wt
def under(d, m, it=60):  # 被擋住的地方多遠：從旁邊「比較遠」的那一邊接過來
    q = cv2.resize(d, (GX * 4, GY * 4), interpolation=cv2.INTER_AREA); k = cv2.resize(m.astype(np.float32), (GX * 4, GY * 4), interpolation=cv2.INTER_AREA) > .02; q = np.where(k, 9., q).astype(np.float32); u = q.copy()
    for _ in range(400):
        if not (u > 8).any(): break
        e = cv2.erode(u, el(1)); u = np.where(u > 8, e, u)
    u = np.where(k, cv2.GaussianBlur(u, (0, 0), 6), u); return cv2.resize(u.astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)
def soft(x, a, r=5, sg=3.2, sl=.013):  # 這一層的遠近：只看東西的中間（邊邊的遠近會混到後面的）➜ 抹平 ➜ 一格一格不可以差太多（差太多，葉子會被撕成鋸齒）
    k = cv2.erode((a > .9).astype(np.uint8), el(r)).astype(np.float32); k = np.maximum(k, (a > .9) * .02); q = cv2.resize(x * k, (256, 110), interpolation=cv2.INTER_AREA); w = cv2.resize(k, (256, 110), interpolation=cv2.INTER_AREA)
    if w.max() < .01: return np.zeros((110, 256), np.float32)
    o = grow((q / np.maximum(w, 1e-6))[..., None] * np.ones((1, 1, 3), np.float32), np.clip(w * 3, 0, 1))[..., 0]; b = lambda z: cv2.GaussianBlur(z, (0, 0), sg); w = np.clip(w * 3, 0, 1) + .02; o = b(o * w) / b(w)
    for _ in range(60): o = np.maximum(o, cv2.dilate(o, el(1)) - sl)
    return cv2.GaussianBlur(o, (0, 0), 1.2).astype(np.float32)
def dep3(d, d0, d1, a1, a2): return np.stack([soft(d0, np.ones_like(d0), 1, 2.4, .012), soft(d1, a1), soft(d, a2)], -1)
def donly(n, src, dep, out):  # 只重做遠近（不用重新補圖）
    I = cv2.imread(src + '/' + n + '.jpg')[..., ::-1]; I = cv2.resize(I, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; d = cv2.imread(dep + '/' + n + '_d.png', -1).astype(np.float32) / 65535; d = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC); d = lift(n, src, I, np.clip(guided(I, cv2.GaussianBlur(d, (0, 0), 1.), 5), 0, 1).astype(np.float32)); t1, t2 = P[n]; hn = cv2.dilate((d >= t2).astype(np.uint8), el(9)) > 0; hm = cv2.dilate((d >= t1).astype(np.uint8), el(9)) > 0
    z = np.load(out + '/sk_%s.npz' % n); D = dep3(d, under(d, hm), np.where(hn, under(d, hn), d), z['a1'], z['a2']); cv2.imwrite(out + '/sk_%s_d.webp' % n, (np.clip(D, 0, 1) * 255 + .5).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 101]); print(n, [round(float(np.abs(np.diff(D[..., k], axis=1)).max()), 3) for k in range(3)], flush=True)
def make(n, src, dep, out):
    I = cv2.imread(src + '/' + n + '.jpg')[..., ::-1]; h, w = I.shape[:2]; I = cv2.resize(I, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; d = cv2.imread(dep + '/' + n + '_d.png', -1).astype(np.float32) / 65535; d = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC); d = lift(n, src, I, np.clip(guided(I, cv2.GaussianBlur(d, (0, 0), 1.), 5), 0, 1).astype(np.float32)); t1, t2 = P[n]; res = []
    near, mid = d >= t2, d >= t1
    def layer(col, dd, t, hole=None):  # 這一層的顏色＋透明：深度比 t 近的留下
        a = sm(t - .035, t + .02, dd) if hole is None else sm(t - .035, t + .02, dd); core = cv2.erode((a > .97).astype(np.uint8), el(2)); c = np.where(core[..., None] > 0, col, grow(col, core)); return np.clip(c, 0, 1), a
    # 最遠：近、中都拿掉補好；中間：近的拿掉補好
    hn = cv2.dilate(near.astype(np.uint8), el(9)) > 0; hm = cv2.dilate(mid.astype(np.uint8), el(9)) > 0
    F0 = fill(I, hm); F0 = np.where(cv2.GaussianBlur(hm.astype(np.float32), (0, 0), 3)[..., None] > .02, F0 * (s := cv2.GaussianBlur(cv2.dilate(mid.astype(np.uint8), el(6)).astype(np.float32), (0, 0), 3))[..., None] + I * (1 - s[..., None]), I); d0 = under(d, hm)
    F1 = fill(I, hn); s = cv2.GaussianBlur(cv2.dilate(near.astype(np.uint8), el(6)).astype(np.float32), (0, 0), 3)[..., None]; F1 = F1 * s + I * (1 - s); d1 = np.where(hn, under(d, hn), d)
    c1, a1 = layer(F1, np.where(hn, np.maximum(d1, 0), d), t1); c2, a2 = layer(I, d, t2)
    # 近的那一層下面、中間沒有東西的地方：只留 1.2 個螢幕寬的平移會露出來的範圍
    D = dep3(d, d0, d1, a1, a2)
    sv = lambda f, a, q: cv2.imwrite(out + '/' + f, a, [cv2.IMWRITE_WEBP_QUALITY, q]); b8 = lambda c: (np.clip(c, 0, 1) * 255 + .5).astype(np.uint8)
    sv('sk_%s_0.webp' % n, b8(F0)[..., ::-1], 82)
    for i, (c, a) in ((1, (c1, a1)), (2, (c2, a2))): c = np.where((cv2.dilate(a, el(8)) > .003)[..., None], c, 0); sv('sk_%s_%d.webp' % (n, i), np.dstack([b8(c)[..., ::-1], b8(a)]), 80)
    cv2.imwrite(out + '/sk_%s_d.webp' % n, b8(D)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 101])
    # 每一格有沒有東西（沒有的不畫）
    cov = [''.join('1' if cv2.dilate(a, el(3))[y * H // GY:(y + 1) * H // GY + 1, x * W // GX:(x + 1) * W // GX + 1].max() > .01 else '0' for y in range(GY) for x in range(GX)) for a in (a1, a2)]
    hexs = [hex(int(c + '0' * (-len(c) % 4), 2))[2:].zfill((len(c) + 3) // 4) for c in cov]; np.savez_compressed(out + '/sk_%s.npz' % n, a1=a1, a2=a2)
    print(n, [os.path.getsize(out + '/sk_%s_%s.webp' % (n, k)) // 1024 for k in '012d'], 'KB', '中 %.0f%%' % (100 * cov[0].count('1') / len(cov[0])), '近 %.0f%%' % (100 * cov[1].count('1') / len(cov[1])), flush=True); return hexs
def vault(src, dep, out):  # 地宮：ice.jpg（只留亮暗，遊戲裡染成七種冷色）、sanc.jpg（同一個構圖的金色版）、遠近
    A = cv2.imread(src + '/ice.jpg'); G = cv2.imread(src + '/sanc.jpg'); d = cv2.imread(dep + '/ice_d.png', -1).astype(np.float32) / 65535; g = cv2.cvtColor(cv2.resize(A, (2048, 1024), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.float32); a, b = np.percentile(g, [.6, 99.7]); g = np.clip((g - a) / (b - a), 0, 1) ** .92
    d = cv2.GaussianBlur(cv2.resize(d, (512, 256), interpolation=cv2.INTER_AREA), (0, 0), 1.6); q = lambda f, x, k: (cv2.imwrite(out + '/' + f, x, [cv2.IMWRITE_WEBP_QUALITY, k]), print(f, os.path.getsize(out + '/' + f) // 1024, 'KB')); q('vt_i.webp', (g * 255 + .5).astype(np.uint8), 80); q('vt_d.webp', (np.clip(d, 0, 1) * 255 + .5).astype(np.uint8), 90); q('vt_g.webp', cv2.resize(G, (2048, 1024), interpolation=cv2.INTER_AREA), 82)
if __name__ == '__main__':
    if sys.argv[1] == 'V': vault(*sys.argv[2:5]); sys.exit()  # python world1/_sky.py V 圖 深度 輸出
    if sys.argv[1] == 'D':  # python world1/_sky.py D 圖 深度 輸出 名字… ＝ 只重做遠近
        for n in sys.argv[5:]: donly(n, *sys.argv[2:5])
        sys.exit()
    src, dep, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); f = out + '/sky.json'; J = json.load(open(f)) if os.path.exists(f) else {}
    for n in sys.argv[4:]: J[n] = make(n, src, dep, out); json.dump(J, open(f, 'w'))
