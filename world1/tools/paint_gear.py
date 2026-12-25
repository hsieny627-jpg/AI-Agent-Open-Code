# world1/tools/paint_gear.py — 用畫裡「看得到的那一段」拼回一個完整的齒輪（被塔擋住的地方，用同一個齒輪別的齒、別的輪輻補），正面、會轉
#   strip ＝ (從幾度, 到幾度, 幾個齒)：邊邊乾淨、看不到側面的那一段（兩頭都在齒縫）；spoke ＝ (從幾度, 到幾度)：一根完整的輪輻（左右都看得到洞）
#   角度：0 ＝ 右邊，順時針（畫面的 y 往下）；半徑：1 ＝ 齒尖
import numpy as np, cv2
D2 = np.pi / 180
def samp(I, X, Y): return cv2.remap(I, X.astype(np.float32), Y.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def fit(t, r, n):
    """r(t) 用很平滑的曲線表示（丟掉離太遠的點）"""
    ok = ~np.isnan(r); t, r = t[ok], r[ok]; r0 = np.median(r); k = np.abs(r - r0) < .06; t, r = t[k], r[k]
    for _ in range(5): p = np.polyfit(t - t.mean(), r, n); e = np.abs(np.polyval(p, t - t.mean()) - r); k = e <= max(np.median(e) * 2.5, .0025); m0 = t.mean(); q = (p, m0); t, r = t[k], r[k]
    p = np.polyfit(t - t.mean(), r, n); m0 = t.mean(); return lambda x: np.polyval(p, x - m0)
def edges(A, rr, tt, lo, wn=.10, ro0=0):
    """每一度：環的內緣、（齒縫）齒根、（齒）齒尖"""
    gi = np.where((rr > lo - wn) & (rr < lo + wn))[0]; ri = np.full(len(tt), np.nan); ro = np.full(len(tt), np.nan)
    for j in range(len(tt)):
        c = A[gi, j]; k = np.where((c[:-1] < .5) & (c[1:] >= .5))[0]; ri[j] = rr[gi[k[-1]]] if len(k) else np.nan
        c = A[:, j]; s = max(gi[-1], int(np.searchsorted(rr, ro0))); k = np.where(c[s:] < .5)[0]; ro[j] = rr[s + k[0]] if len(k) else np.nan
    return ri, ro
def regear(I4, al4, d, R=128, hub=None, dbg=None):
    """I4 ＝ 4 倍的畫（RGB 0～1）、al4 ＝ 一樣大的透明度；回傳 (2R+8)² 的 RGBA"""
    cx, cy, rx, ry = [v * 4 for v in (d['c'][0], d['c'][1], d['r'][0], d['r'][1])]; a, b, m = d['strip']; NR, NT = 560, 16; rr = np.linspace(.0, 1.16, NR); ex = 3.; tt = np.arange((a - ex) * NT, (b + ex) * NT + 1) / NT
    pol = lambda I, r, t: samp(I, cx + rx * r * np.cos(t * D2) - .5, cy + ry * r * np.sin(t * D2) - .5)
    rg, tg = np.meshgrid(rr, tt, indexing='ij'); A = np.clip(pol(al4, rg, tg), 0, 1); rin = d['rin']; ri, ro = edges(A, rr, tt, d.get('ri0', rin), d.get('wn', .10), d['root'] - .05); w = (b - a) / m; ph = ((tt - a) / w) % 1; inn = fit(tt, ri, d.get('fi', 2)); tp = np.where((ph > .40) & (ph < .60), ro, np.nan); gp = np.where((ph < .10) | (ph > .90), ro, np.nan); tip = fit(tt, tp, 1); rot = fit(tt, gp, 1)
    if dbg: q = (np.clip(pol(I4, rg, tg), 0, 1) * 255).astype(np.uint8)[::-1, :, ::-1].copy(); [[cv2.circle(q, (j, int(NR - 1 - f(tt[j]) / 1.16 * NR)), 1, c, -1) for j in range(0, len(tt), 4)] for f, c in ((inn, (255, 0, 0)), (rot, (0, 255, 0)), (tip, (0, 0, 255)))]; cv2.imwrite(dbg, q)
    k = 3; n = (2 * R + 8) * k; yy, xx = np.mgrid[0:n, 0:n].astype(np.float32); X, Y = (xx + .5) / k - R - 4, (yy + .5) / k - R - 4; r = np.hypot(X, Y) / R; t = (np.arctan2(Y, X) / D2) % 360
    W = 360. / d['n'] * m; u = (t % W) / W; root = d['root']
    zz = np.linspace(.15, .85, 12); fl = np.array([np.median(pol(I4, inn(q) + zz * (rot(q) - inn(q)), np.full(12, q)).reshape(-1, 3), 0) for q in tt]); fl = np.stack([cv2.GaussianBlur(np.pad(fl[:, i], 200, mode='edge')[None].astype(np.float32), (0, 0), 4 * NT)[0][200:-200] for i in range(3)], 1); tone = np.array(d['tone'], np.float32) / 255 if 'tone' in d else fl.mean(0)
    def ring(u):
        q = a + u * (b - a); i_, o_, t_ = inn(q), rot(q), tip(q); z = np.where(r < rin, i_ - (rin - r), np.where(r < root, i_ + (r - rin) / (root - rin) * (o_ - i_), o_ + (r - root) / (1 - root) * (t_ - o_))); return pol(I4, z, q) * np.stack([np.interp(q, tt, tone[i] / fl[:, i]) for i in range(3)], -1), np.clip(pol(al4, z, q), 0, 1)
    C, L = ring(u); bl = .9 / (b - a); v = np.where(u < bl, u, u - 1); f = np.clip(.5 + v / bl / 2, 0, 1); f = np.where(np.abs(v) < bl, f, np.where(u < .5, 1, 0)); near = np.abs(v) < bl; C2, L2 = ring(np.where(u < bl, u + 1, u - 1)); g = np.where(near, np.where(u < .5, f, 1 - f), 1.); C = C * g[..., None] + C2 * (1 - g[..., None]); L = L * g + L2 * (1 - g)
    # 輪輻
    s0, s1 = d['spoke']; sc = d.get('sc', (s0 + s1) / 2); wS = 360. / d['s']; ts = (t + wS / 2) % wS - wS / 2; v0 = d.get('sv', .45); si = d.get('si', rin); rk = np.maximum(r, 1e-3); ro2 = v0 + np.clip((rk - v0) / (rin - v0), 0, 1.2) * (si - v0); ta = ts * np.where(rk < v0, rk / v0, 1.); inw = (ta > s0 - sc) & (ta < s1 - sc); ang = sc + np.clip(ta, s0 - sc, s1 - sc); Cs = pol(I4, ro2, ang); As = np.clip(pol(al4, ro2, ang), 0, 1) * inw
    c0, c1 = d.get('sf', (-1.5, 1.5)); q0 = np.array([np.median(pol(I4, np.full(9, z), np.linspace(sc + c0, sc + c1, 9)).reshape(-1, 3), 0) for z in np.linspace(v0 + .02, si - .04, 8)]).mean(0); Cs = Cs * (tone * d.get('sk', 1.) / q0)
    e = np.clip((r - (rin + .004)) * R * k / 1.5 + .5, 0, 1); al = np.where(r > 1.05, 0, L) * e; o = C * al[..., None]; As = As * (1 - e); o = o + Cs * As[..., None]; al = al + As
    # 軸心（別的地方拿來的完整軸心：同心圓）
    hr = d.get('hub', .3)
    if hub is not None:
        H = samp(hub, (X / (hr * R) + 1) * hub.shape[1] / 2 - .5, (Y / (hr * R) + 1) * hub.shape[0] / 2 - .5); ha = np.clip((hr - r) * R * k / 1.5 + .5, 0, 1)[..., None]; H = np.clip(H * tone * d.get('hk', 1.0), 0, 1); o = o * (1 - ha) + H * ha; al = al * (1 - ha[..., 0]) + ha[..., 0]
    q = n // k; o = cv2.resize(o.astype(np.float32), (q, q), interpolation=cv2.INTER_AREA); al = np.clip(cv2.resize(al.astype(np.float32), (q, q), interpolation=cv2.INTER_AREA), 0, 1); c = np.clip(o / np.maximum(al, .02)[..., None], 0, 1); return np.dstack([c, al]).astype(np.float32)
def hub_of(I4, c, r, tone=None):
    """完整的同心圓軸心 ➜ 除掉平均的顏色（之後乘上那個齒輪的顏色）"""
    n = 240; yy, xx = np.mgrid[0:n, 0:n].astype(np.float32); X, Y = (xx + .5) / n * 2 - 1, (yy + .5) / n * 2 - 1; q = samp(I4, (c[0] + X * r[0]) * 4 - .5, (c[1] + Y * r[1]) * 4 - .5); rr = np.hypot(X, Y); m = q[(rr > .55) & (rr < .9)].mean(0) if tone is None else np.array(tone) / 255; return np.clip(q / m, 0, 2.2)
