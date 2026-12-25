# world1/tools/paint_style.py — 把東西「重畫」成老師那張畫的樣子（同一個畫家的感覺）
#   kuwa 大筆觸（邊邊清楚、裡面變成一塊一塊的色塊）、tone 顏色換成畫裡的顏色、ink 深色細描線、up 放大 4 倍（Real-ESRGAN anime，跟老師的畫用同一個；BSD-3，只是工具）
import os, sys, numpy as np, cv2
ENV = os.environ.get('W1ENV', '/tmp/claude-0/s/371507992290/scratchpad/env'); UPM = os.environ.get('W1UP', '/tmp/claude-0/s/371507992290/scratchpad/ml/up.onnx'); _S = {}
def up(im, T=192, P=12):
    """RGB 0～1 ➜ 4 倍大"""
    import onnxruntime as ort
    if 'u' not in _S: o = ort.SessionOptions(); o.intra_op_num_threads = int(os.environ.get('W1T', '3')); _S['u'] = ort.InferenceSession(UPM, o, providers=['CPUExecutionProvider'])
    s = _S['u']; n = s.get_inputs()[0].name; h, w = im.shape[:2]; out = np.zeros((h * 4, w * 4, 3), np.float32); q = cv2.copyMakeBorder(im.astype(np.float32), P, P + T, P, P + T, cv2.BORDER_REFLECT_101)
    for y in range(0, h, T):
        for x in range(0, w, T): z = q[y:y + T + 2 * P, x:x + T + 2 * P]; r = np.clip(s.run(None, {n: z.transpose(2, 0, 1)[None]})[0][0].transpose(1, 2, 0), 0, 1)[P * 4:-P * 4, P * 4:-P * 4]; ye, xe = min(h, y + T), min(w, x + T); out[y * 4:ye * 4, x * 4:xe * 4] = r[:(ye - y) * 4, :(xe - x) * 4]
    return out
def kuwa(im, r=5, n=8, q=9., aniso=1.6, w=None):
    """各向異性 Kuwahara：每一點看 8 個方向的扇形，選最平的那幾個 ➜ 一筆一筆的色塊；w ＝ 哪裡有東西（透明的地方不要混進來）"""
    im = im.astype(np.float32); h, wd = im.shape[:2]; g = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY); gx, gy = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1); b = lambda a: cv2.GaussianBlur(a, (0, 0), r * .6); E, F, G = b(gx * gx), b(gx * gy), b(gy * gy); d = np.sqrt((E - G) ** 2 + 4 * F * F); l1, l2 = (E + G + d) / 2, (E + G - d) / 2; th = .5 * np.arctan2(2 * F, E - G) + np.pi / 2; A = (l1 - l2) / (l1 + l2 + 1e-7); sx, sy = r * (1 + A * (aniso - 1)), r / (1 + A * (aniso - 1)); W = np.ones((h, wd), np.float32) if w is None else w.astype(np.float32)
    ct, st = np.cos(th), np.sin(th); yy, xx = np.mgrid[0:h, 0:wd].astype(np.float32); num = np.zeros_like(im); den = np.zeros((h, wd), np.float32); I2 = im * im
    for k in range(n):
        m = np.zeros_like(im); v = np.zeros_like(im); s = np.zeros((h, wd), np.float32); a0 = 2 * np.pi * k / n
        for (rr, da, wt) in [(0, 0, .6)] + [(f, a, np.exp(-2.2 * f * f)) for f in (.33, .66, 1.) for a in (-.32, 0, .32)]:
            u, vv = rr * np.cos(a0 + da), rr * np.sin(a0 + da); dx = u * sx * ct - vv * sy * st; dy = u * sx * st + vv * sy * ct; mx, my = (xx + dx).astype(np.float32), (yy + dy).astype(np.float32); c = cv2.remap(im, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT_101); ww = cv2.remap(W, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT_101) * wt; m += c * ww[..., None]; v += c * c * ww[..., None]; s += ww
        s = np.maximum(s, 1e-5); m /= s[..., None]; v = np.abs(v / s[..., None] - m * m).sum(2); wk = np.minimum(s, 1) / (1 + (255 * np.sqrt(v)) ** (q * .5)); num += m * wk[..., None]; den += wk
    return num / np.maximum(den, 1e-20)[..., None]
def lab(a): return cv2.cvtColor(np.clip(a, 0, 1).astype(np.float32), cv2.COLOR_RGB2LAB)
def rgb(a): return np.clip(cv2.cvtColor(a.astype(np.float32), cv2.COLOR_LAB2RGB), 0, 1)
def tone(im, ref, w=None, k=1., kc=1.):
    """亮度照排名對過去（同一個明暗分布）、顏色跟著亮度走（畫裡這個亮度是什麼顏色）；ref ＝ 畫裡的像素 (N,3)"""
    L = lab(im); R = lab(ref.reshape(-1, 1, 3)).reshape(-1, 3); m = np.ones(L.shape[:2], bool) if w is None else w > .5; q = np.linspace(0, 1, 65); a = np.quantile(L[..., 0][m], q); b = np.quantile(R[:, 0], q); l = np.interp(L[..., 0], a, b); o = R[np.argsort(R[:, 0])]; g = np.linspace(o[0, 0], o[-1, 0], 24); ab = np.stack([[o[np.abs(o[:, 0] - x) < 5][:, 1:].mean(0) if (np.abs(o[:, 0] - x) < 5).sum() > 8 else [np.nan, np.nan] for x in g]][0]); ok = ~np.isnan(ab[:, 0]); A = np.interp(l, g[ok], ab[ok, 0]); B = np.interp(l, g[ok], ab[ok, 1]); ma = [np.median(L[..., i][m]) for i in (1, 2)]; o = L.copy(); o[..., 0] = L[..., 0] * (1 - k) + l * k; o[..., 1] = (A + (L[..., 1] - ma[0]) * .35) * kc + L[..., 1] * (1 - kc); o[..., 2] = (B + (L[..., 2] - ma[1]) * .35) * kc + L[..., 2] * (1 - kc); return rgb(o)
def ink(im, s=1.2, t=.9, k=.75, c=(.20, .15, .13), w=None, thin=1.):
    """明暗變很快的地方畫細細的深色線（XDoG）"""
    L = lab(im)[..., 0] / 100; d = cv2.GaussianBlur(L, (0, 0), s) - cv2.GaussianBlur(L, (0, 0), s * 1.8); e = np.clip((-d - .010 * thin) / (.022 * t), 0, 1); e = e * e * (3 - 2 * e) * k
    if w is not None: e = e * w
    return im * (1 - e[..., None]) + np.array(c, np.float32) * e[..., None]
