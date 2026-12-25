# world1/_sky.py — 老師的奇幻場景（2026-12-25 訊息 49 新圖 01～08、反面的版本，加上 stage2～5）➜ 三層有遠有近的畫（sky.js 用）
#   W1ENV=模型資料夾 python world1/_sky.py 圖的資料夾 深度資料夾 輸出資料夾 名字…
#   每一張畫 ➜ sk_名字_0.webp（最遠，補滿）、_1.webp（中間，透明邊）、_2.webp（最近，透明邊）、_d.webp（三層各自的遠近：紅 遠層、綠 中層、藍 近層）＋ sky.json（哪些格子有東西）
#   畫的內容不改；只有「被前面擋住、鏡頭移動才會露出來」的地方用 LaMa 補。
import sys, os, json, numpy as np, cv2
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tools'))
from paint_seg import lama
W, H = 2048, 878; GX, GY = 96, 42   # 圖的大小；網格
# 名字: (中層從多近開始, 近層從多近開始)；深度 0 ＝ 最遠、1 ＝ 最近
P = dict(sea=(.115, .50), neon=(.13, .55), crys=(.20, .52), crys3=(.20, .52), cloud=(.13, .42), cloud2=(.13, .42), gala=(.16, .52), volc=(.14, .46), volc2=(.14, .46), gard=(.22, .52), gard2=(.22, .52), auro=(.10, .42), stage2=(.16, .48), stage3=(.14, .46), stage4=(.14, .46), stage5=(.14, .46))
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
def make(n, src, dep, out):
    I = cv2.imread(src + '/' + n + '.jpg')[..., ::-1]; h, w = I.shape[:2]; I = cv2.resize(I, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; d = cv2.imread(dep + '/' + n + '_d.png', -1).astype(np.float32) / 65535; d = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC); d = np.clip(guided(I, cv2.GaussianBlur(d, (0, 0), 1.), 5), 0, 1); t1, t2 = P[n]; res = []
    near, mid = d >= t2, d >= t1
    def layer(col, dd, t, hole=None):  # 這一層的顏色＋透明：深度比 t 近的留下
        a = sm(t - .035, t + .02, dd) if hole is None else sm(t - .035, t + .02, dd); core = cv2.erode((a > .97).astype(np.uint8), el(2)); c = np.where(core[..., None] > 0, col, grow(col, core)); return np.clip(c, 0, 1), a
    # 最遠：近、中都拿掉補好；中間：近的拿掉補好
    hn = cv2.dilate(near.astype(np.uint8), el(9)) > 0; hm = cv2.dilate(mid.astype(np.uint8), el(9)) > 0
    F0 = fill(I, hm); F0 = np.where(cv2.GaussianBlur(hm.astype(np.float32), (0, 0), 3)[..., None] > .02, F0 * (s := cv2.GaussianBlur(cv2.dilate(mid.astype(np.uint8), el(6)).astype(np.float32), (0, 0), 3))[..., None] + I * (1 - s[..., None]), I); d0 = under(d, hm)
    F1 = fill(I, hn); s = cv2.GaussianBlur(cv2.dilate(near.astype(np.uint8), el(6)).astype(np.float32), (0, 0), 3)[..., None]; F1 = F1 * s + I * (1 - s); d1 = np.where(hn, under(d, hn), d)
    c1, a1 = layer(F1, np.where(hn, np.maximum(d1, 0), d), t1); c2, a2 = layer(I, d, t2)
    # 近的那一層下面、中間沒有東西的地方：只留 1.2 個螢幕寬的平移會露出來的範圍
    Z = lambda x, a: cv2.resize(grow(x[..., None] * np.ones((1, 1, 3), np.float32), (a > .5).astype(np.float32))[..., 0].astype(np.float32), (256, 110), interpolation=cv2.INTER_AREA)
    D = np.stack([cv2.resize(cv2.GaussianBlur(d0, (0, 0), 5), (256, 110), interpolation=cv2.INTER_AREA), Z(cv2.GaussianBlur(d1, (0, 0), 1.5), a1), Z(cv2.GaussianBlur(d, (0, 0), 1.5), a2)], -1)
    sv = lambda f, a, q: cv2.imwrite(out + '/' + f, a, [cv2.IMWRITE_WEBP_QUALITY, q]); b8 = lambda c: (np.clip(c, 0, 1) * 255 + .5).astype(np.uint8)
    sv('sk_%s_0.webp' % n, b8(F0)[..., ::-1], 82)
    for i, (c, a) in ((1, (c1, a1)), (2, (c2, a2))): c = np.where((cv2.dilate(a, el(8)) > .003)[..., None], c, 0); sv('sk_%s_%d.webp' % (n, i), np.dstack([b8(c)[..., ::-1], b8(a)]), 80)
    cv2.imwrite(out + '/sk_%s_d.webp' % n, b8(D)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 101])
    # 每一格有沒有東西（沒有的不畫）
    cov = [''.join('1' if cv2.dilate(a, el(3))[y * H // GY:(y + 1) * H // GY + 1, x * W // GX:(x + 1) * W // GX + 1].max() > .01 else '0' for y in range(GY) for x in range(GX)) for a in (a1, a2)]
    hexs = [hex(int(c + '0' * (-len(c) % 4), 2))[2:].zfill((len(c) + 3) // 4) for c in cov]; np.savez_compressed(out + '/sk_%s.npz' % n, a1=a1, a2=a2)
    print(n, [os.path.getsize(out + '/sk_%s_%s.webp' % (n, k)) // 1024 for k in '012d'], 'KB', '中 %.0f%%' % (100 * cov[0].count('1') / len(cov[0])), '近 %.0f%%' % (100 * cov[1].count('1') / len(cov[1])), flush=True); return hexs
if __name__ == '__main__':
    src, dep, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); f = out + '/sky.json'; J = json.load(open(f)) if os.path.exists(f) else {}
    for n in sys.argv[4:]: J[n] = make(n, src, dep, out); json.dump(J, open(f, 'w'))
