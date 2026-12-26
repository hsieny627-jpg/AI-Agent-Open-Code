# 刀鋒外框的大字（字 ＝ Inter Display Black，SIL OFL 1.1）（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 把 Inter Display Black（SIL OFL 1.1，可以改、可以用在遊戲裡）的外框改成「刀鋒」：每一個尖角往外拉長、直線變成微微往裡面彎
import numpy as np, cv2, math
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
F = TTFont('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'); GS = F.getGlyphSet(); CM = F.getBestCmap(); CAP = 1490.
def segs(ch):
    p = RecordingPen(); GS[CM[ord(ch)]].draw(p); C, c = [], None
    for op, a in p.value:
        if op == 'moveTo': c = [np.array(a[0], float), []]
        elif op == 'lineTo': c[1].append(('L', [np.array(a[0], float)]))
        elif op == 'curveTo': c[1].append(('C', [np.array(q, float) for q in a]))
        elif op in ('closePath', 'endPath'):
            s0, S = c; e = S[-1][1][-1]
            if np.hypot(*(e - s0)) > 1: S.append(('L', [s0.copy()]))
            C.append((s0, S))
    return C, GS[CM[ord(ch)]].width
def unit(v): return v / (np.hypot(*v) + 1e-9)
def blade(ch, f=84., cut=1.):
    """一個字 ➜ 多邊形（密密的點）；f ＝ 尖角拉長多少"""
    C, w = segs(ch); out = []
    for s0, S in C:
        n = len(S); P = [s0] + [s[1][-1] for s in S]; P = P[:-1]        # 每一段的起點
        ar = 0.
        for i in range(n): a, b = P[i], P[(i + 1) % n]; ar += a[0] * b[1] - b[0] * a[1]
        sg = 1 if ar > 0 else -1; mv = []
        for i in range(n):
            pv, nx = S[i - 1], S[i]; a = P[i]; b0 = P[i - 1]; ti = unit(a - (b0 if pv[0] == 'L' else pv[1][1])); to = unit((nx[1][-1] if nx[0] == 'L' else nx[1][0]) - a); cr = ti[0] * to[1] - ti[1] * to[0]; ang = math.degrees(math.atan2(abs(cr), ti @ to))
            m = np.zeros(2)
            if ang > 32 and cr * 1 > 0:      # 往外凸的角（CFF 的外框是逆時針、洞是順時針，cr>0 都是「凸出黑色」的角）
                li, lo = np.hypot(*(a - b0)), np.hypot(*(nx[1][-1] - a)); k = min(1., min(li, lo) / 260.); m = unit(ti - to) * f * k * min(1.25, ang / 90.) ** .8
            mv.append(m)
        Q = []
        for i in range(n):
            a, m0, m1 = P[i], mv[i], mv[(i + 1) % n]; k, g = S[i]; b = g[-1]; A, B = a + m0, b + m1
            if k == 'L':
                L = np.hypot(*(b - a)); r = min(.42, 380. / max(L, 1)); c1, c2 = a + (b - a) * r, b - (b - a) * r; N = 40
            else: c1, c2 = g[0] + m0 * .35, g[1] + m1 * .35; N = 48
            for j in range(N): t = j / N; Q.append(A * (1 - t) ** 3 + 3 * c1 * t * (1 - t) ** 2 + 3 * c2 * t * t * (1 - t) + B * t ** 3)
        out.append(np.array(Q))
    return out, w
KERN = {}
def lay(s, f=84., trk=26., sx=.92):
    """一行字 ➜ [多邊形…]（單位：大寫高 ＝ 1，左上 (0,0)）、寬"""
    x, P = 0., []
    for c in s:
        if c == ' ': x += 420; continue
        q, w = blade(c, f)
        for z in q: P.append(np.stack([(z[:, 0] + x) * sx, CAP - z[:, 1]], 1) / CAP)
        x += w + trk
    W = max(p[:, 0].max() for p in P); return P, W
def raster(P, S, pad, shape=None, M=None):
    """多邊形 ➜ 圖（奇偶填滿：洞自己會空出來）；S ＝ 大寫高幾個像素"""
    Q = [((p @ (np.eye(2) if M is None else M).T) * S + pad) for p in P]
    if shape is None: shape = (int(max(q[:, 1].max() for q in Q) + pad), int(max(q[:, 0].max() for q in Q) + pad))
    im = np.zeros(shape, np.uint8); cv2.fillPoly(im, [np.round(q * 16).astype(np.int32) for q in Q], 255, cv2.LINE_AA, 4); return im
if __name__ == '__main__':
    import sys
    rows = ['ABCDEFGHI', 'JKLMNOPQR', 'STUVWXYZ!?', '0123456789', 'SKY SWORD', 'BLACK HOLE', 'STOP TIME!', 'WATER HORSES', 'TIGER CLAWS']
    I = [raster(lay(r)[0], 200, 34, M=np.array([[1, -.14], [0, 1]])) if 0 else raster([p + [.14, 0] for p in lay(r)[0]], 200, 34, M=np.array([[1, -.14], [0, 1]])) for r in rows]
    w = max(i.shape[1] for i in I); o = np.concatenate([cv2.copyMakeBorder(i, 0, 0, 0, w - i.shape[1], cv2.BORDER_CONSTANT) for i in I], 0); cv2.imwrite(sys.argv[1], 255 - o); print(o.shape)
