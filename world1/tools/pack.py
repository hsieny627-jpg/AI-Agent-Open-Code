# world1/tools/pack.py [圖集…|kit|all]：把算好的圖（ENV/r/*.npy）排成圖集 ➜ world1/env/*.webp；深度 ➜ 立體浮雕網格 world1/env/kit.bin；
#   位置、大小、亮度寫進 world1/terr.js 的 KIT 表（/*KIT*/ … /*KIT*/ 中間，不要用手改）。一般的 python（numpy、cv2、PIL）。
import sys, os, json, struct, re, numpy as np, cv2
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'env'); TERR = os.path.join(HERE, '..', 'terr.js')
ENV = os.environ.get('W1ENV', '/tmp/claude-0/s/371507992290/scratchpad/env'); os.makedirs(OUT, exist_ok=True)
META = os.path.join(HERE, 'kit.json'); K = json.load(open(META)) if os.path.exists(META) else {}
def load(n): return np.nan_to_num(np.load('%s/r/%s.npy' % (ENV, n)).astype(np.float32), nan=0, posinf=20, neginf=0)
def fit(a, w, h, wrap=False):
    """縮放（線性、已乘透明度）；wrap ＝ 左右要接得起來"""
    H, W = a.shape[:2]; p = 0
    if wrap: p = W // 16; a = np.concatenate([a[:, -p:], a, a[:, :p]], 1); q = int(round(p * w / W)); p = q; w0 = w + 2 * q
    else: w0 = w
    a = cv2.resize(a, (w0, h), interpolation=cv2.INTER_AREA if w0 <= a.shape[1] and h <= a.shape[0] else cv2.INTER_CUBIC); a = np.maximum(a, 0); a[..., 3] = np.minimum(a[..., 3], 1)
    return a[:, p:p + w] if wrap else a
def bleed(a):
    """透明的地方填上旁邊的顏色（縮小圖才不會有黑邊）；回傳 顏色（沒乘透明度）"""
    P = [a]
    while min(P[-1].shape[:2]) > 1: b = P[-1]; h, w = b.shape[:2]; P.append(cv2.resize(b, (max(1, w // 2), max(1, h // 2)), interpolation=cv2.INTER_AREA))
    c = P[-1][..., :3] / np.maximum(P[-1][..., 3:], 1e-4)
    for b in P[-2::-1]:
        c = cv2.resize(c.reshape(c.shape[0], c.shape[1], 3), (b.shape[1], b.shape[0]), interpolation=cv2.INTER_LINEAR).reshape(b.shape[0], b.shape[1], 3); k = np.clip(b[..., 3:] * 8, 0, 1); c = c * (1 - k) + b[..., :3] / np.maximum(b[..., 3:], 1e-4) * k
    return c
def srgb(x): return np.where(x <= .0031308, x * 12.92, 1.055 * np.maximum(x, .0031308) ** (1 / 2.4) - .055)
def save(nm, a, q=82, aq=88, op=False, gain=None):
    A = a[..., 3]; c = bleed(a); m = c.max(-1)[A > .5]; g = gain or float(np.clip(np.quantile(m, .9993), .5, 3.2)); u = srgb(np.clip(c / g, 0, 1)) * 255; R = np.random.default_rng(1).random(A.shape)[..., None] - .5; u = np.clip(u + R * .9 + .5, 0, 255).astype(np.uint8); f = '%s/%s.webp' % (OUT, nm)
    if op: Image.fromarray(u).save(f, quality=q, method=6)
    else: Image.fromarray(np.concatenate([u, (np.clip(A, 0, 1)[..., None] * 255 + .5).astype(np.uint8)], -1), 'RGBA').save(f, quality=q, method=6, exact=True, alpha_quality=aq)
    K.setdefault('g', {})[nm] = round(g, 3); print('%-7s %dx%d  gain %.2f  %d KB' % (nm, a.shape[1], a.shape[0], g, os.path.getsize(f) // 1024), flush=True)
def cam(n): return json.load(open('%s/r/%s_c.json' % (ENV, n)))
r4 = lambda L: [round(float(v), 4) for v in L]
def uvr(x, y, w, h, W, H, i=.5): return r4(((x + i) / W, 1 - (y + h - i) / H, (x + w - i) / W, 1 - (y + i) / H))

# ===== 圖集 =====
def a_grass():
    W, H = 2048, 1024; A = np.zeros((H, W, 4), np.float32); y = 0; K['gr'] = {}
    for n, h, hm, by in (('meadow', 126, .5, .02), ('tall', 190, .75, .02), ('short', 64, .25, .02), ('flowa', 142, .5625, .02), ('flowb', 142, .5625, .02), ('lip', 318, 1.25, .90)):
        a = fit(load('gr_' + n), W, h, True); t = np.ones(h); t[-3:] = (.75, .4, 0) if n != 'lip' else 1; a = a * t[:, None, None]; A[y:y + h] = a; K['gr'][n] = r4((1 - (y + h - .5) / H, 1 - (y + .5) / H, hm, by)); y += h + 7
    save('grass', A, 84, 86)
def a_ground():
    W, H = 2048, 512; p = fit(load('pa_path'), W, 256, True); t = fit(load('pa_turf'), W, 256, True); A = np.concatenate([p, t]); A[..., :3] /= np.maximum(A[..., 3:], .3); A[..., 3] = 1; save('ground', A, 84, op=True)
def shelf(L, W, pad=8):
    """L ＝ [(名字, 寬, 高)] ➜ {名字: (x,y)}, 總高"""
    x = y = pad; hh = 0; P = {}
    for n, w, h in sorted(L, key=lambda q: -q[2]):
        if x + w + pad > W: x = pad; y += hh + pad; hh = 0
        P[n] = (x, y); x += w + pad; hh = max(hh, h)
    return P, y + hh + pad
PL = dict(fern=(1.5, .75, 220), cala=(1.25, .65, 220), anth=(1.6, .75, 200), leip=(1.5, .55, 220), heli=(1.6, .75, 220), rock1=(2.4, 1.25, 180), rock2=(1.8, .95, 180), bushg=(2.5, 1.8, 150), bushp=(2.2, 1.7, 170), bushy=(2.2, 1.9, 150), blk=(2.2, .95, 180), drum=(2.4, 1.0, 180), cog=(2.0, 1.35, 190), ivyc=(1.5, 1.6, 170))
def a_plants():
    W, H = 2048, 1024; L = [(n, int(w * p), int(h * p)) for n, (w, h, p) in PL.items() if os.path.exists('%s/r/pl_%s.npy' % (ENV, n))]; P, hh = shelf(L, W); assert hh <= H, hh; A = np.zeros((H, W, 4), np.float32); K['pl'] = {}
    for n, w, h in L: x, y = P[n]; A[y:y + h, x:x + w] = fit(load('pl_' + n), w, h); K['pl'][n] = uvr(x, y, w, h, W, H) + [PL[n][0], PL[n][1], .06]
    save('plants', A, 84, 86)
TR = dict(pink=(10.12, 7.64), gold=(9.67, 6.81))
def a_trees():
    W = H = 2048; A = np.zeros((H, W, 4), np.float32); K['tr'] = {}
    for i, (n, (w, h)) in enumerate(TR.items()):
        q = min(1008 / w, 672 / h); pw, ph = int(w * q), int(h * q); K['tr'][n] = dict(w=w, h=h, by=.05, L=[])
        for j, k in enumerate('bmf'): x, y = 8 + i * 1024, 6 + j * 682; A[y:y + ph, x:x + pw] = fit(load('tr_%s_%s' % (n, k)), pw, ph); K['tr'][n]['L'].append(uvr(x, y, pw, ph, W, H))
    save('trees', A, 84, 86)
CL = dict(a=(0, 0, 1344, 904), b=(1352, 0, 1344, 836), c=(2704, 0, 1344, 868), l=(0, 912, 1344, 1129), r=(1352, 912, 1344, 1129), p=(2704, 912, 1200, 1096))
def a_cliff():
    W, H = 4096, 2048; A = np.zeros((H, W, 4), np.float32); K['cl'] = {}
    for n, (x, y, w, h) in CL.items(): A[y:y + h, x:x + w] = fit(load('cl_' + n), w, h); K['cl'][n] = uvr(x, y, w, h, W, H)
    save('cliff', A, 80, 86)
RU = dict(arch=(0, 0, 1012, 902), cols=(1024, 0, 1000, 634), gear=(1024, 640, 489, 382))
def a_ruins():
    W, H = 2048, 1024; A = np.zeros((H, W, 4), np.float32); K['ru'] = {}
    for n, (x, y, w, h) in RU.items(): A[y:y + h, x:x + w] = fit(load('ru_' + n), w, h); K['ru'][n] = uvr(x, y, w, h, W, H)
    save('ruins', A, 84, 88)
IS = dict(main=(46, 42, -4), ring=(32, 32, -1), small=(20, 20, -1.5))
def a_isles():
    W = H = 2048; A = np.zeros((H, W, 4), np.float32); K['is'] = {}
    for n, (x, y, w, h) in dict(main=(0, 0, 1016, 928), ring=(1030, 0, 1018, 1018), small=(0, 940, 700, 700)).items(): A[y:y + h, x:x + w] = fit(load('fa_' + n), w, h); K['is'][n] = uvr(x, y, w, h, W, H) + list(IS[n])
    save('isles', A, 82, 86)
def a_sky(): save('sky', fit(load('sk_pano'), 4096, 1024), 82, 84)
def a_sea():
    A = np.zeros((1024, 2048, 4), np.float32)
    for i, n in enumerate('AB'): A[i * 512 + 6:i * 512 + 506] = fit(load('sk_sea' + n), 2048, 500, True)
    save('sea', A, 80, 84)

# ===== 深度 ➜ 浮雕網格 =====
def relief(n, uv, cell, lo=None, hi=None, th=6):
    C = cam(n); z = np.load('%s/r/%s_z.npy' % (ENV, n)); al = load(n)[..., 3]; H, W = z.shape; w, h = C['w'], C['h']; nx, ny = max(2, int(np.ceil(w / cell))), max(2, int(np.ceil(h / cell))); ok = (al > .55) & (z < 1e4) & (z > 0); med = np.median(z[ok])
    G = np.full((ny + 1, nx + 1), np.nan); rx, ry = max(1, int(W / nx * .40)), max(1, int(H / ny * .40))
    for j in range(ny + 1):
        for i in range(nx + 1):
            x, y = int(i * W / nx), int(j * H / ny); s = np.s_[max(0, y - ry):y + ry + 1, max(0, x - rx):x + rx + 1]; q = z[s][ok[s]]
            if len(q) > 2: G[j, i] = np.median(q)
    if lo is not None: G = np.clip(G, med - hi, med - lo)          # hi ＝ 往鏡頭凸多少、lo ＝ 往後凹多少
    while np.isnan(G).any():
        F = G.copy(); 
        for j, i in zip(*np.nonzero(np.isnan(G))): q = G[max(0, j - 1):j + 2, max(0, i - 1):i + 2]; q = q[~np.isnan(q)]; F[j, i] = q.mean() if len(q) else np.nan
        G = F
    big = cv2.dilate((al * 255).astype(np.uint8), np.ones((5, 5), np.uint8)); use = np.zeros((ny, nx), bool)
    for j in range(ny):
        for i in range(nx): use[j, i] = big[int(j * H / ny):int(np.ceil((j + 1) * H / ny)) + 1, int(i * W / nx):int(np.ceil((i + 1) * W / nx)) + 1].max() > th
    p, r, u, f = (np.array(C[k]) for k in 'pruf'); sx = np.linspace(0, 1, nx + 1); sy = np.linspace(0, 1, ny + 1); X, Y = np.meshgrid(sx, sy); Q = p + r * ((X - .5) * w)[..., None] + u * ((.5 - Y) * h)[..., None] + f * G[..., None]; P = np.stack([Q[..., 0], Q[..., 2], -Q[..., 1]], -1).reshape(-1, 3); U = np.stack([uv[0] + (uv[2] - uv[0]) * X, uv[3] + (uv[1] - uv[3]) * Y], -1).reshape(-1, 2)
    dx = np.gradient(P.reshape(ny + 1, nx + 1, 3), axis=1); dy = np.gradient(P.reshape(ny + 1, nx + 1, 3), axis=0); N = np.cross(dy, dx).reshape(-1, 3); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    I = []; k = nx + 1
    for j in range(ny):
        for i in range(nx):
            if use[j, i]: a, b, c, d = j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i; I += [a, d, b, b, d, c] if abs(G[j, i] - G[j + 1, i + 1]) > abs(G[j, i + 1] - G[j + 1, i]) else [a, d, c, a, c, b]
    I = np.array(I); s, I = np.unique(I, return_inverse=True); print('  %-7s %d tri  z %.2f..%.2f' % (n, len(I) // 3, P[s, 2].min(), P[s, 2].max())); return P[s], N[s], U[s], I
def a_kit():
    L = [('a', 'cl_a', K['cl']['a'], .30, -1.6, 1.8), ('b', 'cl_b', K['cl']['b'], .30, -1.6, 1.8), ('c', 'cl_c', K['cl']['c'], .30, -1.6, 1.8), ('l', 'cl_l', K['cl']['l'], .30, -3, 2.4), ('r', 'cl_r', K['cl']['r'], .30, -3, 2.4), ('p', 'cl_p', K['cl']['p'], .15, -.9, .8), ('arch', 'ru_arch', K['ru']['arch'], .13, -.7, .9), ('cols', 'ru_cols', K['ru']['cols'], .14, -.6, 1.4), ('gear', 'ru_gear', K['ru']['gear'], .16, -.6, 1.2)]
    R = [relief(q[1], q[2], q[3], q[4], q[5]) for q in L]; lo = np.min([r[0].min(0) for r in R], 0); hi = np.max([r[0].max(0) for r in R], 0); B = b''; parts = []
    def add(x):
        nonlocal B
        o = len(B); B += x; B += b'\0' * (-len(B) % 4); return o
    for q, (P, N, U, I) in zip(L, R):
        n = len(P); p4 = np.zeros((n, 4), '<u2'); p4[:, :3] = np.round((P - lo) / (hi - lo) * 65535); n4 = np.zeros((n, 4), 'i1'); n4[:, :3] = np.round(N * 127); parts.append(dict(n=n, p=add(p4.tobytes()), q=add(n4.tobytes()), u=add(U.astype('<f4').tobytes()), i=add(I.astype('<u2').tobytes()), k=len(I), w=2))
    J = json.dumps(dict(lo=[float(v) for v in lo], hi=[float(v) for v in hi], parts=parts), separators=(',', ':')).encode(); J += b' ' * (-len(J) % 4); open(OUT + '/kit.bin', 'wb').write(struct.pack('<I', len(J)) + J + B); K['kit'] = [q[0] for q in L]; print('kit.bin', (len(J) + len(B)) // 1024, 'KB')
ALL = dict(grass=a_grass, ground=a_ground, plants=a_plants, trees=a_trees, cliff=a_cliff, ruins=a_ruins, isles=a_isles, sky=a_sky, sea=a_sea, kit=a_kit)
if __name__ == '__main__':
    for n in (ALL if len(sys.argv) < 2 or sys.argv[1] == 'all' else sys.argv[1:]): ALL[n]()
    json.dump(K, open(META, 'w'), separators=(',', ':'), sort_keys=True); s = open(TERR).read()
    if '/*KIT*/' in s: s = re.sub(r'/\*KIT\*/.*?/\*KIT\*/', lambda m: '/*KIT*/' + json.dumps(K, separators=(',', ':'), sort_keys=True).replace('"', "'") + '/*KIT*/', s, flags=re.S); open(TERR, 'w').write(s)
    print('total', sum(os.path.getsize(OUT + '/' + f) for f in os.listdir(OUT)) // 1024, 'KB')
