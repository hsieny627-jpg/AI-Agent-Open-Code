# world1/tools/paint_props.py — 從老師的畫剪下「站在地面上的東西」（柱子、欄杆、石頭、花叢、樹、拱門、漂浮石頭）
#   python paint_props.py z1 cut [名字…] ➜ pl/z1/pr_名字.png（4 倍大、去背、邊邊沒有白邊）＋ pr.jpg（看一眼）
import os, sys, json, numpy as np, cv2, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from paint_seg import *
K = 4
def main():
    z = sys.argv[1]; what = sys.argv[2]; CF = importlib.import_module('paint_' + z); OUT = ENV + '/pl/' + z; P = Pic(CF.SRC, 4); names = sys.argv[3:] or list(CF.PROPS)
    if what in ('cut', 'show'):
        for n in names if what == 'cut' else []:
            d = CF.PROPS[n]; b = tuple(d['b']); sq = max(b[2] - b[0], b[3] - b[1]); B = (b[0], b[1], b[0] + sq, b[1] + sq); w, h = (b[2] - b[0]) * K, (b[3] - b[1]) * K; I = P.crop(*b, (w, h)).astype(np.float32) / 255; q = np.zeros(3); m = np.zeros((h, w), bool)
            if 'leaf' not in d: l, q = P.sam(B, d['pos'], d.get('neg', []), pick=d.get('pick')); m = cv2.resize(l, (sq * K, sq * K), interpolation=cv2.INTER_CUBIC)[:h, :w] > 0
            if 'poly' in d: z0 = np.zeros((h, w), np.uint8); cv2.fillPoly(z0, [np.round((np.array(d['poly'], np.float64) - b[:2]) * K * 16).astype(np.int32)], 1, cv2.LINE_8, 4); m &= z0 > 0
            for p in d.get('add', []): z0 = np.zeros((h, w), np.uint8); cv2.fillPoly(z0, [np.round((np.array(p, np.float64) - b[:2]) * K * 16).astype(np.int32)], 1, cv2.LINE_8, 4); m |= z0 > 0
            for p in d.get('cut', []): z0 = np.zeros((h, w), np.uint8); cv2.fillPoly(z0, [np.round((np.array(p, np.float64) - b[:2]) * K * 16).astype(np.int32)], 1, cv2.LINE_8, 4); m &= z0 == 0
            if 'leaf' in d: m = leafy(d['leaf'], b, w, h, 7)                 # 一大叢葉子：照這個形狀剪，邊邊剪成一片一片葉子的樣子
            n0, lb, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); big = max([st[i, 4] for i in range(1, n0)]); m = np.isin(lb, [i for i in range(1, n0) if st[i, 4] > 400 and (not d.get('one') or st[i, 4] == big)]); n0, lb, st, _ = cv2.connectedComponentsWithStats((~m).astype(np.uint8)); m |= np.isin(lb, [i for i in range(1, n0) if st[i, 4] < 60]); r = d.get('tr', 5); k = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)); tri = np.full((h, w), .5, np.float32); tri[cv2.erode(m.astype(np.uint8), k(r)) > 0] = 1; tri[cv2.dilate(m.astype(np.uint8), k(r)) == 0] = 0; a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.1) if 'leaf' in d else matte(I, tri); F = fg(I, a); g = (d['g'] - b[1]) * K
            if d.get('fd'): f = d['fd'] * K; a = a * np.clip((g + f * .5 - np.arange(h)) / f, 0, 1)[:, None]
            o = np.dstack([F[..., ::-1], a]); cv2.imwrite(OUT + '/pr_%s.png' % n, (np.clip(o, 0, 1) * 255).round().astype(np.uint8)); print(n, 'sam', np.round(q, 2), 'px', int(m.sum()))
        T = []
        for n in CF.PROPS:
            f = OUT + '/pr_%s.png' % n
            if os.path.exists(f): a = cv2.imread(f, -1).astype(np.float32); s = 300 / a.shape[0]; a = cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); al = a[..., 3:] / 255; bg = np.full(a.shape[:2] + (3,), 0, np.float32); bg[:] = (205, 150, 235); v = np.ascontiguousarray(np.clip(a[..., :3] * al + bg * (1 - al), 0, 255).astype(np.uint8)); cv2.putText(v, n, (4, 18), 0, .6, (0, 0, 0), 2); T.append(v.astype(np.float32))
        rows = []; r = []; w = 0
        for t in T:
            if w + t.shape[1] > 1900: rows.append(r); r = []; w = 0
            r.append(t); w += t.shape[1]
        rows.append(r); W = max(sum(t.shape[1] for t in r) for r in rows); cv2.imwrite(OUT + '/pr.jpg', np.vstack([np.hstack(r + [np.full((300, W - sum(t.shape[1] for t in r), 3), 255, np.float32)]) for r in rows]).astype(np.uint8), [1, 90])
def leafy(P, b, w, h, seed):
    r = np.random.RandomState(seed); P = (np.array(P, np.float64) - b[:2]) * K; z = np.zeros((h, w), np.uint8); cv2.fillPoly(z, [np.round(P * 16).astype(np.int32)], 1, cv2.LINE_8, 4); c = P.mean(0)
    for i in range(len(P) - 1):
        L = np.hypot(*(P[i + 1] - P[i])); n = np.array([P[i + 1][1] - P[i][1], P[i][0] - P[i + 1][0]]) / max(L, 1)
        for t in np.arange(0, 1, 9 / max(L, 9)):
            q = P[i] + (P[i + 1] - P[i]) * t + n * r.uniform(-6, 3); a = np.arctan2(n[1], n[0]) + r.uniform(-1., 1.); l, wd = r.uniform(12, 30), r.uniform(5, 10); u = np.array([np.cos(a), np.sin(a)]); v = np.array([-u[1], u[0]]); lf = [q - v * wd * .3, q + u * l * .45 - v * wd * .6, q + u * l, q + u * l * .45 + v * wd * .6, q + v * wd * .3]; cv2.fillPoly(z, [np.round(np.array(lf) * 16).astype(np.int32)], 1 if r.rand() < .72 else 0, cv2.LINE_8, 4)
    return z > 0
def fg(I, a):
    """邊邊半透明的地方 ➜ 換成裡面的顏色（不然會有一圈背景的顏色）"""
    w = (a > .97).astype(np.float32); F = I * w[..., None]; n = w.copy(); o = I.copy(); done = w > 0
    for s in (1.5, 3, 6, 12, 24):
        f = cv2.GaussianBlur(I * w[..., None], (0, 0), s); q = cv2.GaussianBlur(w, (0, 0), s); r = (q > .03) & ~done; o[r] = f[r] / q[r][:, None]; done |= r
    return np.where((a > .97)[..., None], I, o)
if __name__ == '__main__': main()
