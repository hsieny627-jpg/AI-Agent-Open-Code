# world1/_w360.py — 四面八方自由跑的地方（老師 2026-12-26 訊息 77 的 52～55 號圖）➜ 網頁用的圖
#   python -I world1/_w360.py 圖的資料夾 輸出資料夾 sea|mead|nite|city [pano|prop|floor …]
#   圖的資料夾裡要有（先用 Real-ESRGAN 放大 4 倍）：sea_a4.png 全景、sea_b4.png 八樣東西；sea_c.png 地板（原圖）
#   輸出：w360/sea_a.webp 全景 4096✕1024（左右接起來）、sea_p.webp 八樣東西去背（2048✕2048）、sea_f.webp 地板 1024✕1024（四邊接起來）
#         w360/sea.json ＝ 每一樣東西在圖的哪裡、拱門的外框（貼進 world1/roam.js 的 PT）
import sys, os, json, itertools, numpy as np, cv2
SRC, OUT, NAME = sys.argv[1:4]; DO = sys.argv[4:] or ['pano', 'prop', 'floor']
# rows ＝ 全景要用原圖的哪幾列（346 列 ➜ 1024）；eight ＝ 八樣東西的名字（左上 ➜ 右下）；hole ＝ 中間有破洞、看得到後面的
# glow ＝ {名字: 多少} 原圖在外面畫了一圈淡淡的光 ➜ 這圈光也是背景（遊戲裡自己會發光）；外框是深色的線，不會吃進去
# gap ＝ {名字: 多少} 葉子、欄杆中間的小縫：顏色離灰底這麼近的也是背景（白花、白石頭不可以用，會破洞；灰色的樹幹寫 (多少, 左, 右, 上) ＝ 這一塊不要動）；tight ＝ 邊邊的淡線多吃掉一點
# pale ＝ {名字: 從上面算起多少以下} 縫隙裡很淡、沒有顏色的地方也是背景；big ＝ 圖裡要放大一點的（主角會走到很近的東西）
P = {
 'sea': dict(rows=(80, 426), eight=['coral', 'fan', 'col', 'clam', 'lamp', 'weed', 'arch', 'crys'], hole=['coral', 'fan', 'lamp', 'weed', 'arch'], trim=16, pale={'coral': 0, 'weed': 0, 'lamp': .42}, big={'arch': 1.35, 'col': 1.15, 'crys': 1.05, 'clam': .85, 'lamp': .95}),
 'mead': dict(rows=(124, 470), eight=['tree', 'blos', 'col', 'arch', 'rose', 'isle', 'lamp', 'wall'], hole=['tree', 'blos', 'col', 'arch', 'rose', 'isle', 'wall'], trim=0, tight=1, gap={'tree': 14, 'rose': 14, 'lamp': 12}, big={'arch': 1.35, 'tree': 1.15, 'blos': 1.1, 'rose': .8, 'isle': .9, 'wall': .7}),
 'nite': dict(rows=(80, 426), eight=['tree', 'crys', 'mush', 'will', 'lamp', 'fern', 'arch', 'rock'], hole=['tree', 'will', 'fern', 'arch'], trim=0, tight=1, gap={'tree': (9, .30, .64, .40), 'will': (15, .34, .68, .30), 'fern': 15}, glow={'crys': 18, 'mush': 18, 'lamp': 18, 'rock': 18}, big={'arch': 1.25, 'tree': 1.2, 'will': 1.15, 'fern': .8, 'rock': .9}),
 'city': dict(rows=(66, 412), eight=['lamp', 'foun', 'tree', 'clok', 'lion', 'gear', 'arch', 'plan'], hole=['lamp', 'foun', 'tree', 'gear', 'arch', 'plan'], trim=0, tight=1, gap={'tree': 14, 'lamp': 13, 'gear': 14, 'arch': 13, 'plan': 13}, big={'arch': 1.35, 'foun': 1.1, 'tree': 1.1, 'clok': 1.15, 'lamp': 1.15, 'lion': .95, 'gear': .9, 'plan': .65}),
}[NAME]
def rd(f): a = cv2.imread(os.path.join(SRC, f), cv2.IMREAD_COLOR); assert a is not None, f; return a
def wr(f, a, q): p = os.path.join(OUT, f); cv2.imwrite(p, a, [cv2.IMWRITE_WEBP_QUALITY, q]); print(f, a.shape, os.path.getsize(p) // 1024, 'KB', flush=True)
def blur(a, s): return cv2.GaussianBlur(a, (0, 0), s)

def pano():
    a = rd(NAME + '_a4.png').astype(np.float32); k = a.shape[0] / 704.; y0, y1 = [int(round(v * k)) for v in P['rows']]; h, w = a.shape[:2]
    # 左右兩邊本來就接得起來（只差一點點顏色）➜ 把接縫的色差慢慢抹掉，不會看到一條線
    d = blur((a[:, 0] - a[:, -1]).reshape(h, 1, 3), 9).reshape(h, 1, 3); n = int(110 * k / 4); t = (1 - np.arange(n) / n).reshape(1, n, 1) ** 2 * .5; a[:, :n] -= d * t; a[:, w - n:] += d * t[:, ::-1]
    a = a[y0:y1]; a = cv2.resize(a, (4096, 1024), interpolation=cv2.INTER_AREA); wr(NAME + '_a.webp', np.clip(a, 0, 255).astype(np.uint8), 84)

def floor():
    a = rd(NAME + '_c.png').astype(np.float32); t = P['trim']
    if t: a = a[t:-t, t:-t]
    if NAME == 'sea':  # 邊邊沒有接好 ➜ 上下、左右各疊 90 格慢慢換過去
        o = 90
        for ax in (0, 1): b = np.moveaxis(a, ax, 0); m = b.shape[0]; w = np.linspace(0, 1, o).reshape(-1, 1, 1); w = w * w * (3 - 2 * w); c = b[:m - o].copy(); c[:o] = b[:o] * w + b[m - o:] * (1 - w); a = np.moveaxis(c, 0, ax)
    a = cv2.resize(a, (1024, 1024), interpolation=cv2.INTER_CUBIC if a.shape[0] < 1024 else cv2.INTER_AREA)
    lo = a - blur(np.tile(a, (3, 3, 1)), 120)[1024:2048, 1024:2048] * .55; a = lo + a.mean((0, 1)) * .55  # 大片的明暗抹平一點 ➜ 一直重複也看不出來
    wr(NAME + '_f.webp', np.clip(a, 0, 255).astype(np.uint8), 82)

def key(c, hole, pale=None, gl=0, gap=0, own=None):
    """素面灰底去背：c ＝ 一格的圖（放大 4 倍）；回傳 顏色、透明度"""
    c = c.astype(np.float32); h, w = c.shape[:2]; b = np.concatenate([c[:24].reshape(-1, 3), c[-24:].reshape(-1, 3), c[:, :24].reshape(-1, 3), c[:, -24:].reshape(-1, 3)]); bg = np.median(b, 0)
    lab = cv2.cvtColor((c / 255).astype(np.float32), cv2.COLOR_BGR2LAB); lb = cv2.cvtColor((bg / 255).reshape(1, 1, 3).astype(np.float32), cv2.COLOR_BGR2LAB)[0, 0]; d = np.sqrt((((lab - lb) * np.array([1., 1.6, 1.6])) ** 2).sum(-1)); d = blur(d, 1.2)
    near = (d < (gl or 5.)).astype(np.uint8); n, L, st, _ = cv2.connectedComponentsWithStats(near, connectivity=4); ed = set(np.unique(np.concatenate([L[0], L[-1], L[:, 0], L[:, -1]]))) - {0}; out = np.isin(L, list(ed))
    if hole: big = [i for i in range(1, n) if st[i, 4] > 160]; out |= np.isin(L, big)  # 珊瑚、海扇的網子：中間看得到後面
    if pale is not None: q = ((lab[..., 0] > 70) & (np.hypot(lab[..., 1], lab[..., 2]) < 13)).astype(np.uint8); q[:int(h * pale)] = 0; n, L, st, _ = cv2.connectedComponentsWithStats(q, connectivity=4); pq = np.isin(L, [i for i in range(1, n) if st[i, 4] > 40]); out |= pq; d = np.where(cv2.dilate(pq.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0, np.minimum(d, 3.5), d)
    if gap:
        g4 = gap if isinstance(gap, tuple) else (gap,); q = (d < g4[0]).astype(np.uint8)
        if len(g4) > 1: ys, xs = np.where((d > 20) & (own > 0)); X0, X1, Y0, Y1 = xs.min(), xs.max(), ys.min(), ys.max(); q[int(Y0 + (Y1 - Y0) * g4[3]):, int(X0 + (X1 - X0) * g4[1]):int(X0 + (X1 - X0) * g4[2])] = 0
        n, L, st, _ = cv2.connectedComponentsWithStats(q, connectivity=4); pq = np.isin(L, [i for i in range(1, n) if st[i, 4] > 26]); out |= pq; d = np.where(cv2.dilate(pq.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0, np.minimum(d, 3.5), d)
    out = cv2.dilate(out.astype(np.uint8), np.ones((3, 3), np.uint8)); fg = 1 - out; n, L, st, _ = cv2.connectedComponentsWithStats(fg, connectivity=8); m = st[1:, 4].max(); keep = [i for i in range(1, n) if st[i, 4] > max(500, m * .004)]; fg = np.isin(L, keep).astype(np.uint8)
    inn = cv2.erode(fg, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))); s = np.clip((d - (gl - 4. if gl else 3.)) / 15., 0, 1); a = np.where(inn > 0, 1., s * (cv2.dilate(fg, np.ones((3, 3), np.uint8)) > 0)); a = blur(a.astype(np.float32), 1.1); a = np.clip((a - .34) / .62, 0, 1) if P.get('tight') else np.clip((a - .10) / .80, 0, 1)
    if own is not None: a = a * own
    # 邊邊的灰色拿掉：往裡面找真的顏色
    core = (a > .97).astype(np.float32)[..., None]; r = 7.; f = blur(c * core, r) / np.maximum(blur(core[..., 0], r)[..., None], 1e-3); ok = np.clip(blur(core[..., 0], r) * 8, 0, 1)[..., None]; t = np.maximum(a, .30)[..., None]; un = np.clip((c - bg * (1 - t)) / t, 0, 255); e = np.clip((1 - a) * 1.7, 0, 1)[..., None] * ok; return np.clip(un * (1 - e) + f * e, 0, 255), a

def cell(b, L4, own, i, cw, ch):
    """第 i 格的那一樣東西：有的樹比一格還寬 ➜ 多切一點，隔壁的東西用灰底蓋掉"""
    H, W = b.shape[:2]; mx, my = int(cw * .24), int(ch * .06); x0, x1, y0, y1 = max(0, i % 4 * cw - mx), min(W, (i % 4 + 1) * cw + mx), max(0, i // 4 * ch - my), min(H, (i // 4 + 1) * ch + my); c = b[y0:y1, x0:x1].copy()
    o = np.isin(L4, [k for k, v in own.items() if v != i]).astype(np.uint8); me = np.isin(L4, [k for k, v in own.items() if v == i]).astype(np.uint8); o = cv2.dilate(o, np.ones((9, 9), np.uint8)) & (1 - cv2.dilate(me, np.ones((3, 3), np.uint8))); o = cv2.resize(o, (W, H), interpolation=cv2.INTER_NEAREST)[y0:y1, x0:x1] > 0
    c[o] = np.median(np.concatenate([b[:24].reshape(-1, 3), b[-24:].reshape(-1, 3)]), 0).astype(np.uint8); me = cv2.dilate(me, np.ones((5, 5), np.uint8)); cs, _ = cv2.findContours(me, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(me, cs, -1, 1, -1); return c, cv2.resize(me, (W, H), interpolation=cv2.INTER_NEAREST)[y0:y1, x0:x1].astype(np.float32)

def prop():
    b = rd(NAME + '_b4.png'); H, W = b.shape[:2]; R, cw, ch = {}, W // 4, H // 2
    q = cv2.resize(b, (W // 4, H // 4), interpolation=cv2.INTER_AREA).astype(np.float32); lab = cv2.cvtColor(q / 255, cv2.COLOR_BGR2LAB); lb = np.median(np.concatenate([lab[:6].reshape(-1, 3), lab[-6:].reshape(-1, 3)]), 0); d = np.sqrt((((lab - lb) * np.array([1., 1.6, 1.6])) ** 2).sum(-1)); n4, L4, st4, ce = cv2.connectedComponentsWithStats(cv2.dilate((d > 20).astype(np.uint8), np.ones((3, 3), np.uint8)), connectivity=8); own = {k: int(min(3, ce[k][0] * 4 // cw) + 4 * min(1, ce[k][1] * 4 // ch)) for k in range(1, n4)}
    # 小碎片（花瓣、葉子）跟著旁邊最近的大東西
    bigs = [k for k in range(1, n4) if st4[k, 4] > 2500]
    for k in range(1, n4):
        if k not in bigs: j = min(bigs, key=lambda m: max(st4[m, 0] - ce[k][0], ce[k][0] - st4[m, 0] - st4[m, 2], 0) + max(st4[m, 1] - ce[k][1], ce[k][1] - st4[m, 1] - st4[m, 3], 0)); own[k] = own[j]
    for i, n in enumerate(P['eight']):
        q, me = cell(b, L4, own, i, cw, ch); c, a = key(q, n in P['hole'], P.get('pale', {}).get(n), P.get('glow', {}).get(n, 0), P.get('gap', {}).get(n, 0), me); ys, xs = np.where(a > .08); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; R[n] = (c[y0:y1, x0:x1], a[y0:y1, x0:x1]); print(n, x1 - x0, y1 - y0, '碰到邊' if x0 == 0 or y0 == 0 or x1 == q.shape[1] or y1 == q.shape[0] else '', flush=True)
    # 排進 2048✕2048：分成三排，試過全部的排法，挑最大的
    S = 2048; g = 14; ats = np.zeros((S, S, 4), np.float32); T = {}; E = P['eight']; bg = P.get('big', {}); hw = {n: bg.get(n, 1.) for n in E}; ww = {n: hw[n] * R[n][0].shape[1] / R[n][0].shape[0] for n in E}; best = (0, None)
    for q in itertools.product(range(3), repeat=len(E)):
        rw = [[n for n, k in zip(E, q) if k == r] for r in range(3)]
        if not all(rw): continue
        f = min([(S - g * (len(r) + 1)) / sum(ww[n] for n in r) for r in rw] + [(S - g * 4) / sum(max(hw[n] for n in r) for r in rw)])
        if f > best[0]: best = (f, rw)
    f, rowsN = best; y = g
    for r in rowsN:
        x = g
        for n in r:
            c, a = R[n]; hh = int(hw[n] * f); w2 = int(ww[n] * f); it = cv2.INTER_AREA if hh < c.shape[0] else cv2.INTER_CUBIC; pm = cv2.resize(np.dstack([c * a[..., None], a * 255]), (w2, hh), interpolation=it); ats[y:y + hh, x:x + w2] = pm; T[n] = [x, y, w2, hh]; x += w2 + g; print(n, w2, hh, '（原圖高', c.shape[0], '）', flush=True)
        y += int(max(hw[n] for n in r) * f) + g
    a = np.clip(ats[..., 3:], 0, 255); c = ats[..., :3] / np.maximum(a / 255, 1e-3); c = np.where(a > 2, c, 0)
    # 透明的地方也填上旁邊的顏色 ➜ 縮小的時候邊邊不會有黑線
    m = (a > 200).astype(np.float32); fill = c.copy(); cur, cm = c * m, m[..., 0]
    for s in (4, 12, 30): q = blur(cm, s)[..., None]; fill = np.where((a < 60) & (q > .002) & (fill.sum(-1, keepdims=True) < 1), blur(cur, s) / np.maximum(q, .002), fill)
    out = np.dstack([np.clip(np.where(a > 60, c, np.where(fill.sum(-1, keepdims=True) > 1, fill, c)), 0, 255), a]).astype(np.uint8); wr(NAME + '_p.webp', out, 84)
    # 拱門的外框：左下角 0,0、右上角 1,1；第一圈 ＝ 外面，後面 ＝ 中間的洞
    x, y, w2, hh = T['arch']; al = (out[y:y + hh, x:x + w2, 3] > 128).astype(np.uint8); al = cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); cs, _ = cv2.findContours(al, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); cs = sorted([c for c in cs if cv2.contourArea(c) > w2 * hh * .004], key=cv2.contourArea, reverse=True); cs = [cv2.approxPolyDP(c, 1.6, True)[:, 0] for c in cs[:3]]
    pt = lambda c: [[round(float(p[0]) / w2, 4), round(1 - float(p[1]) / hh, 4)] for p in c]
    # 門洞：從拱門正中間往外淹（腳中間的下面 ＝ 圖的底）
    n, L = cv2.connectedComponents(1 - al, connectivity=4); k = L[int(hh * .72), w2 // 2]; op = (L == k).astype(np.uint8); assert k > 0 and op[:, 0].sum() == 0, '門洞漏出去了'; op = cv2.dilate(op, np.ones((7, 7), np.uint8)); oc, _ = cv2.findContours(op, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); oc = cv2.approxPolyDP(max(oc, key=cv2.contourArea), 1.6, True)[:, 0]
    D = {'S': S, 'p': T, 'arch': [pt(c) for c in cs], 'open': pt(oc)}; json.dump(D, open(os.path.join(OUT, NAME + '.json'), 'w'), separators=(',', ':')); print(NAME + '.json', [len(c) for c in cs], len(oc))
for q in DO: globals()[q]()
