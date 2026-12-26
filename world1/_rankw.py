# world1/_rankw.py — 位階專屬的武器（老師 2026-12-26 的 47 號圖；只有正面 ➜ 厚度自己量）
#   python world1/_rankw.py 圖的資料夾（sw7 sw5 sw4 sw3 sw2 .png ＝ 47 號圖切開、放大 4 倍）輸出資料夾 rw7 rw5 rw4 rw3 rw2
#   座標 ＝ 老師原圖（1344 寬）的格子；圖上劍尖朝右 ➜ 轉成朝上（跟 _weap.py 一樣：手握的地方 ＝ 原點，武器往 +y）
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import _weap as WP
from _weap import *
WP.K = K = 4.0
class R(Weap):
    def __init__(w, f, x0, y0, w0, h0, cx, gx, L, z, W=512, H=1024, tol=13, turn=0., piv=None):
        a = rd(f + '.png')
        if turn: hh, ww = a.shape[:2]; M = cv2.getRotationMatrix2D(((piv[0] - x0) * K, (piv[1] - y0) * K), turn, 1.); p = int(60 * K); M[:, 2] += p; b = np.median(a[:6].reshape(-1, 3), 0); a = cv2.warpAffine(a, M, (ww + 2 * p, hh + 2 * p), flags=cv2.INTER_CUBIC, borderValue=tuple(float(v) for v in b)); x0 -= 60; y0 -= 60; w0 += 120; h0 += 120
        w.x0, w.y0_, w.w0 = x0, y0, w0; a = np.rot90(a, 1).copy(); w.a = a; w.m = cut(a, tol); w.m = cv2.morphologyEx(w.m, cv2.MORPH_OPEN, ell(3)); n, lb, st, _ = cv2.connectedComponentsWithStats(w.m); w.m = np.isin(lb, [i for i in range(1, n) if st[i, 4] > 900]).astype(np.uint8); w.ms = w.m
        ys = np.flatnonzero(w.m.max(1)); w.y0, w.y1 = ys[0], ys[-1] + 1; w.S = L / (w.y1 - w.y0); w.cx, w.gy = (cx - y0) * K, (x0 + w0 - gx) * K; w.z = z; w.M = Mesh(); w.A = Atl(W, H); w.W, w.H = W, H; w.sh = np.full(len(a), 8 * K, np.float32); w.Z = np.zeros(w.m.shape, np.float32)
        w.f = fillup(a, cv2.erode(w.m, ell(5))); w.R = w.A.add(cv2.resize(w.f, None, fx=z, fy=z, interpolation=cv2.INTER_AREA)); w.pts = []
    def P(w, *L): return [(y - w.y0_, w.x0 + w.w0 - x) for x, y in L]     # 原圖 ➜ 轉過以後的格子
    def g(w, *L): return w.reg(w.P(*L))
    def box(w, a, b, c, d): return w.g((a, c), (b, c), (b, d), (a, d))
    def ds(w, x, y, r, L, n=26): (u, v), = w.P((x, y)); w.disc(u, v, r, L, n)
    def Y(w, x): return w.x0 + w.w0 - x
    def end(w, name, glow, tip, bs, **k): w.out(name, glow, k.pop('kb', 1.), k.pop('steel', .6), w.P(tip)[0], w.P(bs)[0], k.pop('crease', 34), **k)
def rw7():  # 藍水晶神劍（戰神）
    w = R('sw7', 40, 76, 608, 174, 162, 138, 1.86, .415); g = w.g
    bl = g((234, 138), (255, 128), (300, 134), (560, 138), (642, 162), (560, 188), (300, 192), (255, 198), (234, 184)); w.put(w.bev(bl, 8 * K, 15 * K), bl); w.pts += [line(np.array(w.P((262, 162), (630, 162))) * K, 24), line(np.array(w.P((300, 150), (570, 152))) * K, 30), line(np.array(w.P((300, 174), (570, 172))) * K, 30)]
    or_ = g((224, 132), (238, 134), (262, 148), (330, 154), (402, 162), (330, 171), (262, 178), (238, 192), (224, 194)); sv = (or_ * (cv2.GaussianBlur(w.f, (0, 0), 2)[..., 2] - cv2.GaussianBlur(w.f, (0, 0), 2)[..., 0] < 62)).astype(np.uint8); sv = cv2.morphologyEx(sv, cv2.MORPH_CLOSE, ell(9)); w.up(w.rnd(sv, 11.5 * K, 41), sv)
    gd = g((196, 84), (228, 84), (228, 124), (240, 128), (240, 196), (228, 200), (228, 242), (196, 242)); w.up(w.rnd(gd, 12 * K, 51, 2.6), gd); w.ds(213, 162, 17, [(0, 17), (.55, 15), (1, 11)], 20)
    pm = w.box(48, 96, 134, 190); w.put(w.rnd(pm, 12 * K, 51, 2.4), pm); top = w.m * (w.box(190, 646, 76, 250) + pm); w.relief(top, 26, 1.4); w.spin(w.box(90, 200, 146, 178), w.Y(200), w.Y(91), 14, 14, [w.Y(x) for x in (98, 103, 138, 142, 188, 193, 196)])
    w.end('rw7', lambda h, s, v: win(h, 3.0, 3.9) * sm(.28, .55, s) * sm(130, 215, v), (640, 162), (262, 162), kb=1.05, steel=.75)
def rw5():  # 太陽神劍（蒼穹戰將）
    w = R('sw5', 682, 66, 620, 194, 162, 795, 1.90, .41); g = w.g
    ry = g((866, 96), (936, 100), (936, 226), (866, 228)); w.put(w.bev(ry, 7 * K, 5 * K), ry)
    bl = g((914, 142), (944, 114), (990, 126), (1220, 130), (1296, 162), (1220, 194), (990, 199), (944, 210), (914, 184)); w.put(w.bev(bl, 9 * K, 16 * K), bl); w.pts += [line(np.array(w.P((1040, 162), (1284, 162))) * K, 24), line(np.array(w.P((1000, 146), (1214, 148))) * K, 30), line(np.array(w.P((1000, 178), (1214, 176))) * K, 30)]
    or_ = g((900, 140), (960, 144), (1042, 162), (960, 182), (900, 186)); w.up(w.rnd(or_, 12.5 * K, 61), or_); gd = g((846, 72), (886, 72), (886, 252), (846, 252)); w.up(w.rnd(gd, 14 * K, 51, 2.6), gd); w.ds(867, 162, 30, [(0, 21), (.42, 19), (.48, 15), (.80, 17), (1, 13)], 26)
    pm = w.box(688, 742, 134, 192); w.put(w.rnd(pm, 13 * K, 51, 2.4), pm); w.relief(w.m * np.maximum(w.box(838, 1300, 66, 260), pm), 26, 1.4); w.spin(w.box(736, 850, 146, 179), w.Y(849), w.Y(737), 14, 14, [w.Y(x) for x in (745, 750, 790, 795, 838, 843)])
    w.end('rw5', lambda h, s, v: win(h, .25, 1.0) * sm(.35, .62, s) * sm(205, 250, v), (1288, 162), (946, 162), kb=1.0, steel=.35)
def rw4():  # 蓮花細劍（星際戰士）
    w = R('sw4', 40, 292, 606, 174, 378, 122, 1.72, .42, tol=9); g = w.g; gp = g((84, 366), (162, 364), (162, 392), (84, 392))
    bl = g((232, 364), (254, 358), (300, 364), (560, 368), (640, 378), (560, 388), (300, 392), (254, 398), (232, 392)); w.put(w.bev(bl, 5.5 * K, 8 * K), bl); w.pts += [line(np.array(w.P((262, 378), (628, 378))) * K, 22)]
    cl = g((60, 340), (190, 340), (190, 446), (60, 446)) * (1 - gp); w.put(w.rnd(cl, 5 * K, 21), cl); ar = g((172, 296), (202, 296), (202, 462), (170, 462)); w.up(w.rnd(ar, 7 * K, 31), ar)
    fl = g((180, 330), (244, 326), (246, 430), (180, 432)); YY, XX = np.mgrid[0:w.m.shape[0], 0:w.m.shape[1]]; (cx, cy), = w.P((207, 379)); d = np.hypot(XX - cx * K, YY - cy * K) / K; lu = cv2.GaussianBlur(w.f.mean(2), (0, 0), 2.) / 255; w.up((np.interp(d, [0, 14, 30, 52], [19, 16, 10, 4]) * (.72 + .42 * lu)).astype(np.float32) * K, fl); w.pts += [circ(cx * K, cy * K, r * K, n) for r, n in ((10, 10), (22, 16), (34, 20))]
    pm = g((48, 356), (90, 356), (90, 398), (48, 398)); w.put(w.rnd(pm, 10 * K, 41, 2.4), pm); top = w.m * (1 - gp); w.relief(top, 24, 1.2); w.spin(gp, w.Y(161), w.Y(85), 12, 12, [w.Y(x) for x in (92, 97, 102)])
    w.end('rw4', lambda h, s, v: (1 - sm(.10, .22, s)) * sm(214, 246, v) * .8, (636, 378), (262, 378), kb=1.0, steel=.95)
def rw3():  # 鳳凰長槍（精銳戰士）
    w = R('sw3', 682, 496, 620, 212, 601, 900, 2.20, .41); g = w.g; sf = w.box(738, 1046, 586, 616)
    wg = g((1040, 500), (1222, 500), (1222, 702), (1040, 702)); w.put(w.rnd(wg, 6 * K, 41), wg); wh = (wg * (cv2.GaussianBlur(w.f, (0, 0), 3)[..., 0] - cv2.GaussianBlur(w.f, (0, 0), 3)[..., 2] < 78)).astype(np.uint8); wh = cv2.morphologyEx(wh, cv2.MORPH_OPEN, ell(13)); w.up(w.rnd(wh, 9 * K, 41), wh)
    bl = g((1176, 578), (1232, 584), (1296, 601), (1232, 619), (1176, 626), (1150, 616), (1150, 588)); w.put(w.bev(bl, 9 * K, 11 * K), bl); w.pts += [line(np.array(w.P((1190, 601), (1284, 601))) * K, 22)]; co = g((1040, 590), (1100, 586), (1180, 594), (1180, 609), (1100, 617), (1040, 613)); w.up(w.rnd(co, 13 * K, 51), co)
    pm = w.box(688, 742, 574, 628); w.put(w.rnd(pm, 12 * K, 51, 2.4), pm); w.relief(w.m * (1 - sf), 24, 1.3); w.spin(sf, w.Y(1045), w.Y(739), 12, 10, [w.Y(x) for x in (746, 751, 792, 799, 972, 979, 1036, 1042)])
    w.end('rw3', lambda h, s, v: win(h, .15, .85) * sm(.42, .68, s) * sm(180, 245, v), (1288, 601), (1170, 601), kb=1.0, steel=.5)
def rw2():  # 雙彎刀（銀刃劍士；另一隻手 ＝ 左右相反）
    w = R('sw2', 66, 500, 556, 106, 565, 165, 1.46, .376, turn=-11.0, piv=(160, 565)); a = np.radians(11.0); rot = lambda x, y: (160 + (x - 160) * np.cos(a) - (y - 565) * np.sin(a), 565 + (x - 160) * np.sin(a) + (y - 565) * np.cos(a)); g = lambda *L: w.g(*[rot(x, y) for x, y in L])
    bl = g((238, 530), (282, 512), (400, 504), (520, 528), (616, 592), (520, 562), (420, 548), (300, 566), (272, 588), (244, 572)); w.put(w.bev(bl, 5.5 * K, 9 * K), bl); gd = g((208, 506), (238, 506), (250, 540), (250, 568), (240, 600), (214, 600), (210, 560)); w.up(w.rnd(gd, 10 * K, 41, 2.6), gd); u, v = rot(227, 554); w.ds(u, v, 13, [(0, 14), (.6, 12), (1, 9)], 18)
    gp = g((114, 552), (214, 538), (214, 574), (114, 588)); pm = g((74, 552), (118, 550), (118, 594), (74, 600)); w.put(w.rnd(pm, 11 * K, 41, 2.4), pm); w.relief(w.m * (1 - gp), 24, 1.2); w.spin(gp, w.Y(rot(213, 554)[0]), w.Y(rot(116, 572)[0]), 12, 14); t, b = rot(606, 586), rot(290, 540)
    w.end('rw2', lambda h, s, v: win(h, 3.4, 4.2) * sm(.55, .8, s) * sm(120, 215, v), t, b, kb=.9, steel=1.)
if __name__ == '__main__':
    for n in sys.argv[3:]: globals()[n]()
