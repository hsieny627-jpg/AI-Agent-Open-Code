# world1/tools/paint_ground.py — 地面（石板路＋草地）：石板的排法照原本，重新畫成老師那張畫的筆觸和顏色
#   python paint_ground.py ➜ world1/env/z1g.webp（4096×512 ＝ 左右 16 公尺（可以接起來）× 前後 7.2 公尺：上面 ＝ 後面 z −4.0、下面 ＝ 前面 z 3.2）
#   從遊戲的鏡頭看，這張圖的一格左右、上下差不多一樣大 ➜ 直接當成一張平的畫來畫就好
import os, sys, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from paint_style import up, kuwa, ENV
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W, H, SX, Z0, Z1 = 4096, 512, 16., -4.0, 3.2; PX, PZ = W / SX, H / (Z1 - Z0); R = np.random.RandomState(7)
LAWN = [(0, (40, 52, 38)), (.10, (56, 66, 43)), (.25, (80, 88, 52)), (.42, (108, 115, 60)), (.58, (132, 136, 68)), (.72, (149, 151, 74)), (.86, (168, 165, 82)), (1, (192, 184, 104))]
STONE = [(0, (104, 98, 96)), (.12, (128, 116, 102)), (.3, (156, 139, 112)), (.5, (184, 165, 130)), (.7, (203, 184, 146)), (.86, (215, 197, 160)), (1, (230, 214, 180))]
def pal(L, S): x = [s[0] for s in S]; return np.stack([np.interp(L, x, [s[1][i] for s in S]) for i in range(3)], -1).astype(np.float32)
def nz(sx, sy, seed, w=W, h=H):
    """左右接得起來的柔柔的雜訊（sx、sy ＝ 一團多大，像素），0～1"""
    r = np.random.RandomState(seed); a = r.rand(h, w).astype(np.float32); f = np.fft.rfft2(np.pad(a, ((h // 2, h // 2), (0, 0)), mode='reflect')); fy = np.fft.fftfreq(h * 2)[:, None]; fx = np.fft.rfftfreq(w)[None]; f *= np.exp(-2 * (np.pi ** 2) * ((fx * sx * .42) ** 2 + (fy * sy * .42) ** 2)); b = np.fft.irfft2(f, (h * 2, w))[h // 2:h // 2 + h]; q = np.quantile(b, [.02, .98]); return np.clip((b - q[0]) / (q[1] - q[0]), 0, 1).astype(np.float32)
ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
def stamp(I, m, x, y, c0, c1, a=1.):
    """把一筆 m（0～1）蓋上去：上面的顏色 c1、下面的顏色 c0；左右超出去 ＝ 從另一邊進來"""
    h, w = m.shape; y0, y1 = max(0, y), min(I.shape[0], y + h)
    if y1 <= y0: return
    k = np.linspace(0, 1, h)[y0 - y:y1 - y, None, None]; c = np.array(c1, np.float32) * (1 - k) + np.array(c0, np.float32) * k; mm = (m[y0 - y:y1 - y] * a)[..., None]; xs = np.arange(x, x + w) % I.shape[1]
    if x >= 0 and x + w <= I.shape[1]: s = I[y0:y1, x:x + w]; s += (c - s) * mm
    else: s = I[y0:y1][:, xs]; I[y0:y1, xs] = s + (c - s) * mm
SS = 4
def clump(w, h, n, lean, soft=.55, r=R):
    """一叢短草：上面是一根一根的尖，下面慢慢不見"""
    W2, H2 = int(w * SS) + 8, int(h * SS) + 8; m = np.zeros((H2, W2), np.uint8); xs = np.linspace(0, 1, n * 2 + 1); P = []
    for i, x in enumerate(xs): e = np.sqrt(max(0, 1 - (2 * x - 1) ** 2)); y = e * (r.uniform(.72, 1.) if i % 2 else r.uniform(.42, .66)); P.append((4 + (x + lean * y * .35 + (r.uniform(-.02, .02) if i % 2 else 0)) * (W2 - 8 - abs(lean) * .35 * (W2 - 8)) + (max(0, -lean) * .35 * (W2 - 8)), H2 - 4 - y * (H2 - 8)))
    P += [(W2 - 6, H2 - 2), (6, H2 - 2)]; cv2.fillPoly(m, [np.round(np.array(P) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); m = cv2.resize(m, (max(2, W2 // SS), max(2, H2 // SS)), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; hh = m.shape[0]; g = np.linspace(0, 1, hh)[:, None]; return m * (1 - ss(1 - soft, 1.0, g))
def zy(z): return (z - Z0) * PZ
def main():
    T = os.environ.get('W1T', '3'); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); zz = Z0 + yy / PZ
    # ---- 石板的形狀：從原本的地面抄（白白的 ＝ 石板）
    g = cv2.imread(ROOT + '/env/ground.webp')[..., ::-1].astype(np.float32) / 255; hs = g.shape[0] // 2; g = g[:int(g.shape[0] * .495)]; v = np.clip(((-zz[:, 0]) + 2.) / 4.4, -.2, 1.2); my = (1 - v) * (g.shape[0] - 1); X, Y = np.meshgrid((np.arange(W) + .5) * g.shape[1] / W - .5, my.astype(np.float32)); gb = cv2.copyMakeBorder(g, 0, 0, 40, 40, cv2.BORDER_WRAP); q = cv2.remap(gb, (X + 40).astype(np.float32), Y.astype(np.float32), cv2.INTER_CUBIC); ok = (v > .02) & (v < .98)
    from skimage.segmentation import watershed
    gp = np.hstack([g[:, -60:], g, g[:, :60]]); m = ((gp[..., 2] > .66) & (gp[..., 0] - gp[..., 2] < .10)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)); n, lb, st, _ = cv2.connectedComponentsWithStats(1 - m, connectivity=4)
    for i in range(1, n):
        if st[i, 4] < 60: m[lb == i] = 1
    dt = cv2.GaussianBlur(cv2.distanceTransform(m, cv2.DIST_L2, 5), (0, 0), 2.2); mk = np.zeros(m.shape, np.int32); nk = 0
    for t in (20, 17, 14, 11, 8):
        n, lb, st, _ = cv2.connectedComponentsWithStats((dt > t).astype(np.uint8), connectivity=4)
        for i in range(1, n):
            r = lb == i
            if st[i, 4] > 40 and not mk[r].any(): nk += 1; mk[r] = nk
    ws = watershed(-dt, mk, mask=m > 0); pad = 120; XX, YY = np.meshgrid((np.arange(W + 2 * pad) + .5) * g.shape[1] / W - .5, my.astype(np.float32)); lbp = np.zeros((H, W + 2 * pad), np.int32); best = np.full(lbp.shape, .46, np.float32)
    for i in range(1, nk + 1): a = cv2.GaussianBlur(cv2.remap((ws == i).astype(np.float32), XX.astype(np.float32), YY.astype(np.float32), cv2.INTER_LINEAR) * ok[:, None], (0, 0), 5.2); r = a > best; lbp[r] = i; best[r] = a[r]
    edge = ((np.roll(lbp, 1, 0) != lbp) | (np.roll(lbp, 1, 1) != lbp)).astype(np.uint8); lbp[cv2.dilate(edge, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))) > 0] = 0
    keep = [i for i in range(1, nk + 1) if (lbp == i).sum() > 700]; lbp[~np.isin(lbp, keep)] = 0; s1 = (lbp > 0).astype(np.uint8); soft = cv2.GaussianBlur(s1.astype(np.float32), (0, 0), 6.5); print('石板', len(keep))
    # ---- 草地：先一片一片的明暗，再一叢一叢往前疊
    big = nz(520, 120, 11); mid = nz(190, 60, 12); sm = nz(60, 24, 13); L = .40 + .33 * ss(.18, .72, big * .62 + mid * .38) + .09 * (mid - .5) + .05 * (sm - .5); path = cv2.GaussianBlur((soft[:, pad:-pad] > .3).astype(np.float32), (0, 0), 26); L += .10 * ss(.02, .4, path); L -= .10 * ss(-3.1, -3.9, zz); L = np.clip(L, .08, .95); hue = nz(300, 90, 14) - .5; I = pal(L, LAWN); I[..., 0] *= 1 + .10 * hue; I[..., 2] *= 1 - .16 * hue
    N = 15000; ys = np.sort(R.rand(N)) * (H + 30) - 6; lib = [clump(R.uniform(26, 74), R.uniform(12, 30), R.randint(4, 9), R.uniform(-.2, .7)) for _ in range(90)]
    def lawncol(x, y, d): yi, xi = int(np.clip(y, 0, H - 1)), int(x) % W; c = pal(np.clip(L[yi, xi] + d, 0, 1), LAWN); h = hue[yi, xi] + R.uniform(-.25, .25); return c * np.array([1 + .10 * h, 1, 1 - .16 * h], np.float32)
    for y in ys:
        m = lib[R.randint(90)]; x = R.randint(W); d = R.normal(0, .055); a = R.uniform(.35, .85); m = m[:, ::-1] if R.rand() < .25 else m; stamp(I, m, x - m.shape[1] // 2, int(y - m.shape[0]), lawncol(x, y, d - .03), lawncol(x, y, d + .045), a)
    # 亮的草邊：明暗交界的地方，一排尖尖的草（老師的畫就是這樣畫草地）
    # ---- 土、縫
    S = s1[:, pad:-pad] > 0; near = cv2.GaussianBlur(cv2.dilate(S.astype(np.uint8), np.ones((9, 9))).astype(np.float32), (0, 0), 7); fill = cv2.morphologyEx(s1, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (41, 31)))[:, pad:-pad].astype(np.float32); fill = cv2.GaussianBlur(fill, (0, 0), 3); dirt = pal(.10 + .30 * nz(40, 18, 21), [(0, (62, 54, 40)), (.5, (104, 88, 62)), (1, (142, 120, 82))]); k = (np.clip(fill * 1.0, 0, 1) * (.55 + .45 * ss(.35, .65, nz(90, 30, 22))))[..., None]; I = I * (1 - k) + dirt * k
    # ---- 石板：每一塊自己的顏色，左上亮、右下暗，前面看得到一點厚度
    Wp = W + 2 * pad; IP = np.hstack([I[:, -pad:], I, I[:, :pad]]).astype(np.float32); dap = ss(.30, .62, nz(430, 110, 31)); br = nz(150, 10, 32); br2 = nz(46, 16, 33); br3 = nz(14, 8, 34); cr = nz(26, 26, 35); wrap = lambda a: np.hstack([a[:, -pad:], a, a[:, :pad]]); dap, br, br2, br3, cr = map(wrap, (dap, br, br2, br3, cr)); Yp, Xp = np.mgrid[0:H, 0:Wp].astype(np.float32); gsrc = wrap(cv2.GaussianBlur(q.mean(2), (0, 0), 1.2)); gbas = wrap(cv2.GaussianBlur(q.mean(2), (0, 0), 14))
    for i in keep:
        yy1, xx1 = np.nonzero(lbp == i); x, y, w, h = xx1.min(), yy1.min(), np.ptp(xx1) + 1, np.ptp(yy1) + 1; cx = int(xx1.mean()); x0, y0, x1, y1 = max(0, x - 14), max(0, y - 8), min(Wp, x + w + 14), min(H, y + h + 16); m = (lbp[y0:y1, x0:x1] == i).astype(np.uint8); rs = np.random.RandomState((cx - pad) % W // 24 + 5); M = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.1); dt = cv2.distanceTransform(m, cv2.DIST_L2, 5); u = (Xp[y0:y1, x0:x1] - x) / w; vv = (Yp[y0:y1, x0:x1] - y) / h; sl = (slice(y0, y1), slice(x0, x1))
        base = rs.uniform(.64, .84); Ls = base - .10 * (u - .5) - .13 * (vv - .45) + .14 * (br[sl] - .5) + .10 * (br2[sl] - .5) + .03 * (br3[sl] - .5); Ls -= .27 * (1 - dap[sl]) * (.6 + .4 * ss(.3, .7, br2[sl])); Ls = np.clip(Ls, 0, .98); c = pal(Ls, STONE); hu = rs.uniform(-1, 1); c *= np.array([1 + .018 * hu, 1, 1 - .035 * hu], np.float32); cool = ((1 - dap[sl]) * .5)[..., None]; c = c * (1 - cool) + c * np.array([.95, .97, 1.08], np.float32) * cool
        gx = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3.2); sh = lambda dx, dy: np.roll(np.roll(gx, dy, 0), dx, 1); hl = np.clip(gx - sh(3, 3), 0, 1) * M; dk = np.clip(gx - sh(-3, -4), 0, 1) * M; c += hl[..., None] * np.array([62, 58, 48], np.float32); c -= dk[..., None] * np.array([92, 88, 74], np.float32)
        d2 = np.clip((gbas[sl] - gsrc[sl] - .035) * 9, 0, 1) * ss(6, 14, dt); c = c * (1 - .42 * d2[..., None]) + np.array([112, 94, 76], np.float32) * (.42 * d2[..., None])
        th = np.clip(cv2.GaussianBlur(np.maximum.reduce([np.roll(m, k, 0) for k in range(0, 8)]).astype(np.float32), (0, 0), 1.0) - M, 0, 1)[..., None]; side = pal(np.full(m.shape, base - .46, np.float32) + .1 * (br2[sl] - .5), STONE) * np.array([.86, .82, .80], np.float32); P = IP[sl]; ao = np.clip(cv2.GaussianBlur(np.roll(m, 7, 0).astype(np.float32), (0, 0), 6.5) - M, 0, 1)[..., None]; P = P * (1 - .55 * ao); P = P * (1 - th) + side * th; ln = np.clip(cv2.GaussianBlur((cv2.dilate(m, np.ones((3, 3), np.uint8)) - cv2.erode(m, np.ones((3, 3), np.uint8))).astype(np.float32), (0, 0), .8) * 1.3, 0, 1) * (.35 + .65 * ss(.3, .8, vv + .35 * u)); P = P * (1 - M[..., None]) + c * M[..., None]; P = P * (1 - .72 * ln[..., None]) + np.array([64, 50, 42], np.float32) * (.72 * ln[..., None]); IP[sl] = P
    for a, b in ((slice(pad, 2 * pad), slice(pad + W, None)), (slice(W, W + pad), slice(0, pad))): pass
    I = IP[:, pad:-pad].copy()
    # ---- 石板邊邊長出來的草
    e = (cv2.morphologyEx(S.astype(np.uint8), cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8)) > 0); ey, ex = np.nonzero(e); o = R.permutation(len(ey)); grow = nz(120, 40, 41); c2 = 0
    pts = [(ey[j], ex[j]) for j in o[:5200] if grow[ey[j], ex[j]] > .46 or not (110 < ey[j] - zy(-1.2) + 0 and False)]; pts = [p for p in pts if (p[0] < zy(-.80) or p[0] > zy(.62) or grow[p] > .66) and R.rand() < .52]; pts.sort()
    small = [clump(R.uniform(14, 40), R.uniform(9, 24), R.randint(3, 6), R.uniform(-.3, .8), .4) for _ in range(60)]
    for y, x in pts: m = small[R.randint(60)]; d = R.normal(.02, .06); c2 += 1; stamp(I, m, x - m.shape[1] // 2, y - m.shape[0] + R.randint(3, 9), lawncol(x, y, d - .10), lawncol(x, y, d + .06), R.uniform(.7, 1.))
    print('邊邊的草', c2)
    # ---- 小花（一點一點，一群一群）
    fc = [((248, 246, 234), (206, 200, 182)), ((250, 222, 120), (222, 164, 62)), ((176, 204, 240), (120, 158, 214)), ((240, 170, 80), (206, 120, 44))]; F2 = np.random.RandomState(29); n = 0
    for k in range(26):
        cx = (k + F2.uniform(.1, .9)) * W / 26; back = F2.rand() < .62; cy = F2.uniform(zy(-3.6), zy(-1.75)) if back else F2.uniform(zy(1.42), zy(1.80)); kd = [0, 1, 0, 2, 0, 1, 3][F2.randint(7)]; rx, ry = F2.uniform(30, 90), F2.uniform(9, 20)
        for _ in range(int(F2.uniform(14, 40))):
            x, y = cx + F2.normal(0, rx * .5), cy + F2.normal(0, ry * .5); q2 = kd if F2.rand() < .85 else 0; r = F2.uniform(2.0, 4.0); n += 1
            if 0 < y < H and S[int(max(0, y - 6)):int(y + 8), int(x) % W]. any(): continue
            for t in range(F2.randint(2, 5)): cv2.ellipse(I, (int((x % W + F2.uniform(-r, r)) * 16), int((y + F2.uniform(-r, r) * .7) * 16)), (int(r * 16), int(r * .72 * 16)), F2.uniform(0, 180), 0, 360, fc[q2][0] if t else fc[q2][1], -1, cv2.LINE_AA, 4)
    print('花', n)
    I = np.clip(I, 0, 255); cv2.imwrite(ENV + '/pp/g0.png', I[..., ::-1].astype(np.uint8))
    # ---- 跟老師的畫用同一個放大法（一半 ➜ 4 倍 ➜ 一半），筆觸、線條就會像同一張畫
    P = 64; a = np.hstack([I[:, -P:], I, I[:, :P]]) / 255; a = cv2.resize(a, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); u = up(a); u = cv2.resize(u, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)[:, P:-P]; u = np.clip(u * 255, 0, 255).astype(np.uint8); cv2.imwrite(ENV + '/pp/g1.png', u[..., ::-1]); cv2.imwrite(ROOT + '/env/z1g.webp', u[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 90]); print(u.shape, os.path.getsize(ROOT + '/env/z1g.webp') // 1024, 'KB')
if __name__ == '__main__': main()
