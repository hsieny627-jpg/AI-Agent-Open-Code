# world1/_mech.py — 老師的 25「英雄機甲」（n24 四個方向、n23 翅膀）➜ 穿在主角骨頭上的立體機甲（world1/mech.js 讓它跟著主角的動作動）
#   python world1/_mech.py 圖的資料夾 輸出資料夾      座標 ＝ 圖縮成 1792 寬的像素；側面圖翻成朝右（x ➜ 2230 - x）
#   🔒 頭和胸口不用原圖：原圖的頭（金色 V 字角、雙眼、下巴）和胸口黃色格子很像別人的機器人，網站是公開的 ➜ 換成自己畫的：騎士頭盔、一整條發光面罩、一片羽冠、耳朵是時鐘齒輪、胸口是時鐘核心
import sys, os, importlib.util as iu, numpy as np, cv2
from math import pi
_h = os.path.dirname(os.path.abspath(__file__)); _a = sys.argv[1:3]; sys.argv = [sys.argv[0]] + _a
def _im(n): s = iu.spec_from_file_location(n, os.path.join(_h, n + '.py')); m = iu.module_from_spec(s); s.loader.exec_module(m); return m
BS = _im('_beast'); CR = _im('_cre'); PR = BS.PR; K = 1.5; A_ = lambda P: np.asarray(P, float) * K
C, CB, CS, Y0 = 257.3, 1533.3, 1118., 872.; S = 1.80 / (Y0 - 194)
OL, WH, W2, W3, NV, ND, NL, GO, GL, GD, DK, CY = (26, 26, 33), (232, 235, 240), (198, 204, 217), (166, 174, 193), (62, 78, 118), (38, 48, 78), (92, 110, 152), (216, 176, 100), (243, 214, 150), (160, 118, 58), (58, 58, 64), (90, 240, 245)
class Art:  # 自己畫的圖：先畫大 8 倍再縮小（邊邊才平滑）
    def __init__(s, x0, y0, x1, y1, z, bg=WH): s.o = (x0, y0); s.z = z; s.q = 8; s.w, s.h = int(round((x1 - x0) * z)), int(round((y1 - y0) * z)); s.a = np.zeros((s.h * 4, s.w * 4, 3), np.uint8) + np.uint8(bg); s.u = z * 4
    def p(s, P): return np.round((np.asarray(P, float) - s.o) * s.u * 16).astype(np.int32)
    def poly(s, P, c, ol=.9, c2=None):
        q = s.p(P); m = np.zeros(s.a.shape[:2], np.uint8); cv2.fillPoly(m, [q], 255, cv2.LINE_AA, 4); col = np.float32(c)
        if c2 is not None: y = np.linspace(0, 1, s.a.shape[0])[:, None]; t = np.clip((y * s.a.shape[0] - q[:, 1].min() / 16) / max(1, (q[:, 1].max() - q[:, 1].min()) / 16), 0, 1); col = (np.float32(c) * (1 - t[..., None]) + np.float32(c2) * t[..., None])
        k = m[..., None] / 255.; s.a = (s.a * (1 - k) + col * k).astype(np.uint8)
        if ol: cv2.polylines(s.a, [q], True, OL, max(1, int(round(ol * s.u))), cv2.LINE_AA, 4)
    def line(s, P, w=.6, c=OL): cv2.polylines(s.a, [s.p(P)], False, c, max(1, int(round(w * s.u))), cv2.LINE_AA, 4)
    def circ(s, x, y, r, c, ol=.7): t = np.linspace(0, 2 * pi, 64, endpoint=False); s.poly(np.stack([x + np.cos(t) * r, y + np.sin(t) * r], 1), c, ol)
    def out(s): return cv2.resize(s.a, (s.w, s.h), interpolation=cv2.INTER_AREA).astype(np.float32)
def gear(a, x, y, r):  # 時鐘齒輪：金色齒、深色盤面、刻度、發光的中心
    t = np.linspace(0, 2 * pi, 96, endpoint=False); rr = r * np.where((np.floor(t / (2 * pi) * 24) % 2) == 0, 1.0, .87); a.poly(np.stack([x + np.cos(t) * rr, y + np.sin(t) * rr], 1), GO, .7); a.circ(x, y, r * .74, GL, .5); a.circ(x, y, r * .62, ND, .5)
    for i in range(12): c, q = np.cos(i * pi / 6), np.sin(i * pi / 6); a.line([(x + c * r * .56, y + q * r * .56), (x + c * r * .44, y + q * r * .44)], r * .07, GL)
    a.circ(x, y, r * .30, CY, .4); a.circ(x, y, r * .14, (255, 255, 255), 0)
def headF(back=0):  # 正面（後面）的左半邊；右半邊是鏡子
    a = Art(C - 37, 168, C + 3, 292, 2.4, W2); c = lambda *P: [(C - x, y) for x, y in P]
    a.poly(c((-3, 193), (10, 194), (20, 199), (28, 209), (31, 222), (32, 240), (31, 256), (27, 268), (20, 277), (12, 283), (-3, 288)), WH, .9, W2)
    if back:
        a.poly(c((-3, 212), (22, 214), (29, 226), (29, 250), (-3, 252)), WH, .7, W2); a.poly(c((-3, 256), (28, 254), (25, 268), (18, 277), (-3, 280)), NV, .8, ND); a.poly(c((-3, 206), (31, 210), (31, 216), (-3, 213)), GO, .7, GD); a.line(c((9, 214), (9, 252)), .5); a.poly(c((13, 224), (20, 225), (20, 240), (13, 240)), DK, .6); a.poly(c((14.5, 226), (18.5, 226.6), (18.5, 230), (14.5, 230)), CY, 0); return a.out()
    a.poly(c((20, 199), (28, 209), (31, 222), (22, 219), (13, 214), (14, 197)), W2, .5); a.poly(c((-3, 193), (6, 193.5), (7, 214), (-3, 214)), NV, .7, ND)
    a.poly(c((-3, 252), (24, 247), (22, 262), (15, 277), (9, 284), (-3, 288)), WH, .8, W3)                                                       # 面甲
    a.poly(c((32, 236), (25, 246), (23, 262), (15, 278), (22, 277), (29, 266), (32, 252)), NV, .8, ND)                                             # 兩頰
    a.poly(c((-3, 233), (27, 229), (32, 236), (27, 249), (-3, 255)), (24, 26, 36), .8); a.poly(c((-3, 238.5), (24, 234.6), (27.6, 238), (24.6, 244.6), (-3, 249.5)), CY, 0); a.poly(c((-3, 241.5), (23, 237.4), (25, 239), (22, 242), (-3, 246)), (215, 255, 255), 0)   # 一整條發光面罩
    a.poly(c((-3, 233.5), (28, 229.4), (32, 221), (30, 216), (15, 220), (-3, 223)), GO, .8, GD); a.line(c((-3, 226.5), (15, 223.5), (30, 219.5)), .5, GL)                                       # 額頭的金色護額
    for x in (7, 12, 17): a.line(c((x, 257 - x * .12), (x - 1.6, 275 - x * .5)), .9, DK)
    a.line(c((0, 252), (0, 288)), .7); gear(a, C, 224, 9.); return a.out()
def headS():  # 側面（朝右）
    a = Art(1084, 168, 1180, 292, 2.4, W2); a.poly([(1096, 212), (1104, 202), (1118, 195), (1134, 193), (1150, 196), (1162, 204), (1170, 218), (1172, 232), (1172, 256), (1169, 270), (1160, 285), (1148, 286), (1138, 277), (1126, 275), (1112, 277), (1100, 271), (1092, 257), (1089, 238), (1091, 224)], WH, .9, W2)
    a.poly([(1089, 240), (1110, 244), (1118, 262), (1140, 268), (1138, 279), (1126, 277), (1112, 279), (1098, 272), (1090, 258)], NV, .8, ND); a.poly([(1172, 248), (1150, 250), (1142, 262), (1150, 284), (1162, 286), (1172, 268)], WH, .8, W3); a.poly([(1150, 249), (1142, 262), (1150, 285), (1143, 283), (1134, 266), (1138, 250)], NV, .8, ND)
    a.poly([(1176, 228), (1142, 230), (1132, 238), (1140, 250), (1176, 254)], (24, 26, 36), .8); a.poly([(1176, 236), (1146, 236), (1139, 240), (1145, 245), (1176, 247)], CY, 0); a.poly([(1176, 239), (1148, 238.6), (1144, 240.6), (1148, 242.6), (1176, 244)], (215, 255, 255), 0)
    a.poly([(1176, 220), (1142, 222), (1112, 214), (1094, 206), (1090, 214), (1110, 222), (1140, 231), (1176, 230)], GO, .8, GD); a.line([(1176, 224), (1142, 225), (1111, 217), (1093, 209)], .5, GL); a.line([(1106, 201), (1122, 209), (1160, 212)], .5)
    for x in (1156, 1161, 1166): a.line([(x, 256), (x - 1, 272)], .9, DK)
    gear(a, 1124, 246, 15.); return a.out()
def crestS():  # 羽冠：一片往後飄的刀片
    a = Art(1050, 160, 1176, 222, 2.0, NV); a.poly([(1168, 199), (1158, 186), (1138, 175), (1112, 168), (1084, 168), (1054, 178), (1074, 184), (1090, 194), (1100, 208), (1120, 199), (1140, 196), (1160, 205)], NV, .9, ND); a.poly([(1168, 199), (1158, 186), (1138, 175), (1112, 168), (1084, 168), (1054, 178), (1084, 173), (1112, 174), (1136, 181), (1154, 191), (1160, 200)], GO, .7, GD); a.line([(1154, 197), (1132, 186), (1108, 181), (1084, 181)], .8, CY); return a.out()
class Mech(BS.Beast):
    def __init__(s):
        a = PR.rd('n24.jpg'); w = PR.rd('n23.jpg'); a[:, int(1000 * K):int(1230 * K)] = a[:, int(1000 * K):int(1230 * K)][:, ::-1]; s.a = a; s.sh = a.shape[:2]; s.m = CR.outer(a, 12); bg = np.median(a[:8].reshape(-1, 3), 0); s.mm = (np.abs(cv2.GaussianBlur(a, (0, 0), .8) - bg).max(2) > 30).astype(np.uint8); s.wa = w; s.wm = CR.outer(w, 12)
        s.M = PR.Mesh(); s.par = {}; s.cF, s.cB, s.cS = C * K, CB * K, CS * K; s.Y0 = Y0 * K; s.S = S / K; s.r = {}; s.kk = 'FBS'; L = []
        def add(k, im, x0, y0, z, at): h_, w_ = im.shape[:2]; s.r[k] = (x0, y0, at[0], w_, h_, z, at[1]); L.append((im, at))
        def src(img, m, x0, y0, x1, y1, z): x0, y0, x1, y1 = [int(v * K) for v in (x0, y0, x1, y1)]; im = PR.fillup(img[y0:y1, x0:x1], CR.inner(m, img, 7, 90)[y0:y1, x0:x1]); return cv2.resize(im, (int(round((x1 - x0) / K * z)), int(round((y1 - y0) / K * z))), interpolation=cv2.INTER_AREA)
        M_ = np.maximum(s.m, s.mm); s.chest(); z = 1.4; F = src(s.a, M_, 40, 165, 262, 880, z); B = src(s.a, M_, 1328, 165, 1538, 880, z); E = src(s.a, M_, 1010, 165, 1224, 880, z); W = src(w, s.wm, 1145, 158, 1312, 420, z); g = 4; x = 0
        for k, im, x0 in (('F', F, 40), ('B', B, 1328), ('S', E, 1010)): add(k, im, x0, 165, z, (x, 0)); x += im.shape[1] + g
        add('W', W, 1145, 158, z, (x, 0)); y = W.shape[0] + g; hf, hb, hs, cr = headF(), headF(1), headS(), crestS(); add('HF', hf, C - 37, 168, 2.4, (x, y)); add('HB', hb, C - 37, 168, 2.4, (x + hf.shape[1] + g, y)); y += hf.shape[0] + g; add('HS', hs, 1084, 168, 2.4, (x, y)); y += hs.shape[0] + g; add('CR', cr, 1050, 160, 2., (x, y)); y += cr.shape[0]
        s.W = max(at[0] + im.shape[1] for im, at in L); s.W += -s.W % 4; s.H = max(at[1] + im.shape[0] for im, at in L); s.H += -s.H % 4; s.col = np.zeros((s.H, s.W, 3), np.float32) + 60
        for im, at in L: s.col[at[1]:at[1] + im.shape[0], at[0]:at[0] + im.shape[1]] = im
        print('圖', s.W, s.H)
    def chest(s):  # 胸口：黃色格子 ➜ 藍色裝甲＋發光細縫；正中間 ＝ 時鐘核心（畫在正面圖的左半邊）
        z = K; a = Art(186, 290, 262, 402, z); y0, x0 = int(290 * K), int(186 * K); a.a = cv2.resize(np.clip(s.a[y0:y0 + a.h, x0:x0 + a.w], 0, 255).astype(np.uint8), (a.w * 4, a.h * 4), interpolation=cv2.INTER_CUBIC)
        a.poly([(193, 322), (232, 326), (241, 340), (234, 357), (194, 346)], NV, .8, ND)
        for i in range(3): a.poly([(199 + i * 1.5, 329 + i * 6), (226 + i * 2, 333.4 + i * 6), (227.6 + i * 2, 335.6 + i * 6), (199 + i * 1.5, 331.4 + i * 6)], CY, .5)
        t = np.linspace(0, 2 * pi, 96, endpoint=False); o = lambda r: np.stack([C + np.cos(t) * r, 336 + np.sin(t) * r], 1); a.poly(o(25), GO, .9, GD); a.poly(o(21.5), GL, .4); a.poly(o(19.5), ND, .7)
        for i in range(24): c, q = np.cos(i * pi / 12), np.sin(i * pi / 12); a.line([(C + c * 18.4, 336 + q * 18.4), (C + c * (15.2 if i % 2 else 13.8), 336 + q * (15.2 if i % 2 else 13.8))], .7 if i % 2 else 1.2, GL)
        a.poly(o(12), CY, .8); st = [(C + np.cos(i * pi / 4) * (11 if i % 2 == 0 else 3.2), 336 + np.sin(i * pi / 4) * (11 if i % 2 == 0 else 3.2)) for i in range(8)]; a.poly(st, (240, 255, 255), 0); s.a[y0:y0 + a.h, x0:x0 + a.w] = a.out()
    def uv(s, k, X, Y):  # 正面、背面、頭：左右對稱，只存左半邊（畫比較細），右半邊照鏡子
        x0, y0, ox, w, h, z, oy = s.r[k]; c = {'F': C, 'HF': C, 'HB': C, 'B': CB}.get(k); X = np.asarray(X) if c is None else c * K - np.abs(np.asarray(X) - c * K); return np.stack([(ox + np.clip((np.asarray(X) / K - x0) * z, 1.2, w - 1.2)) / s.W, (oy + np.clip((np.asarray(Y) / K - y0) * z, 1.2, h - 1.2)) / s.H], -1)
    def shell(s, P, side, ks=.80):
        r, c = P.shape[:2]; i = np.arange(r * c).reshape(r, c); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, b, d], 1), np.stack([b, e, d], 1)]); Q = P.reshape(-1, 3); W = s.X(Q[:, 0], Q[:, 1], Q[:, 2]); N = np.cross(W[F[:, 1]] - W[F[:, 0]], W[F[:, 2]] - W[F[:, 0]]); g = np.linalg.norm(N, axis=1) > 1e-12; F, N = F[g], N[g]; N /= np.linalg.norm(N, axis=1, keepdims=True); ct = W.mean(0); o = ((W[F].mean(1) - ct) * N).sum(1); F = F[:, ::-1] if o.sum() < 0 else F; N = -N if o.sum() < 0 else N
        sc = np.stack([N[:, 2], -N[:, 2], np.abs(N[:, 0]) * (ks if side else 0)], 1); v = sc.argmax(1); g0 = s.M.g; kk = s.kk
        for k in range(3):
            f = F[v == k]
            if not len(f): continue
            u, ix = np.unique(f, return_inverse=True); q = Q[u]; dx = np.abs(q[:, 0] - s.cF); t = s.uv(kk[0], s.cF - dx, q[:, 1]) if k == 0 else s.uv(kk[1], (s.cB if kk[1] == 'B' else s.cF) - dx, q[:, 1]) if k == 1 else s.uv(kk[2], s.cS + q[:, 2], q[:, 1]); s.M.tri(W[u], t, ix.reshape(-1, 3), g0)
    def slab(s, k, P, x, th, hk=.5, hm=7, d=12, grid=13, m=None, flip=0):  # 側面看的薄片（翅膀、羽冠）：x ＝ 離中線多遠（公尺算在圖的格子裡）；flip ＝ 圖的左邊是前面
        P = A_(P); sh = s.sh; m = (PR.inpoly(P, sh) * (1 if m is None else m)).astype(np.uint8); n, lb, st, _ = cv2.connectedComponentsWithStats(m); m = (lb == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8); dt = cv2.distanceTransform(m, cv2.DIST_L2, 5); h = cv2.GaussianBlur(np.minimum(hk * dt, hm).astype(np.float32), (0, 0), 1.6) + th; yy, xx = np.nonzero(m); gx, gy = np.meshgrid(np.arange(xx.min(), xx.max(), grid), np.arange(yy.min(), yy.max(), grid)); smp = lambda X, Y: h[np.clip(np.asarray(Y).astype(int), 0, sh[0] - 1), np.clip(np.asarray(X).astype(int), 0, sh[1] - 1)]
        PR.relief(s.M, m, np.stack([gx.ravel(), gy.ravel()], 1), smp, lambda X, Y, zz: s.X(s.cF + x * K + np.asarray(zz) * (1 if flip else -1), Y, (np.asarray(X) - s.cS) * (-1 if flip else 1)), lambda X, Y: s.uv(k, X, Y), d=d, eps=1.4, wall=lambda X, Y: np.full(np.shape(X), th))
def mecha():
    B = Mech(); M = B.M; r = lambda P: [(2230 - x, y) for x, y in P]   # 側面圖原本的座標 ➜ 翻過來
    B.part('hips', '', (C, 452, 1118)); B.tube([(204, 424), (311, 424), (318, 452), (310, 480), (284, 505), (278, 532), (237, 532), (231, 505), (205, 480), (196, 452)], r([(1072, 424), (1140, 424), (1150, 450), (1146, 490), (1128, 520), (1090, 520), (1072, 492), (1066, 450)]), p=3.2, raw=1, n=6)
    B.plate([(240, 424), (275, 424), (279, 470), (276, 533), (239, 533), (236, 470)], 1172, 0, hk=.7, hm=20, wall=16.)
    B.part('ab', 'hips', (C, 426, 1116)); B.tube([(218, 384), (297, 384), (300, 402), (292, 430), (222, 430), (214, 402)], r([(1068, 384), (1140, 384), (1146, 404), (1140, 432), (1072, 432), (1064, 404)]), p=2.9, raw=1, side=0, n=4)
    B.part('torso', 'ab', (C, 392, 1112)); B.tube([(224, 270), (290, 270), (318, 280), (327, 300), (328, 364), (306, 377), (300, 399), (257, 407), (214, 399), (208, 377), (187, 364), (188, 300), (196, 280)], r([(1100, 270), (1140, 268), (1152, 290), (1152, 360), (1140, 388), (1122, 402), (1062, 404), (1052, 380), (1018, 346), (1012, 338), (1030, 318), (1062, 292)]), p=3.0, side=0, raw=1, n=13, ring=36)
    B.part('core', 'torso', (C, 336, 1206)); B.disc(C, 336, 24.5, 1209, 7)
    B.tube([(208, 268), (306, 268), (322, 284), (322, 372), (300, 386), (214, 386), (192, 372), (192, 284)], r([(1142, 268), (1172, 264), (1196, 290), (1206, 322), (1200, 356), (1186, 378), (1142, 386)]), p=3.4, side=1, raw=1, n=6)          # 背包
    for mr in (0, 1): B.tube([(203, 344), (229, 344), (230, 366), (234, 392), (198, 392), (202, 366)], r([(1172, 344), (1196, 348), (1202, 366), (1210, 390), (1172, 390), (1176, 366)]), mr, p=2.1, raw=1, side=1, n=4)                                 # 噴射口
    B.part('head', 'torso', (C, 276, 1124)); B.kk = ('HF', 'HB', 'HS'); mm = B.m; B.m = np.ones_like(mm); B.tube([(C, 193), (C + 10, 194), (C + 20, 199), (C + 28, 209), (C + 31, 222), (C + 32, 240), (C + 31, 256), (C + 27, 268), (C + 20, 277), (C + 12, 283), (C, 287), (C - 12, 283), (C - 20, 277), (C - 27, 268), (C - 31, 256), (C - 32, 240), (C - 31, 222), (C - 28, 209), (C - 20, 199), (C - 10, 194)], [(1096, 212), (1104, 202), (1118, 195), (1134, 193), (1150, 196), (1162, 204), (1170, 218), (1172, 232), (1172, 256), (1169, 270), (1160, 285), (1148, 286), (1138, 277), (1126, 275), (1112, 277), (1100, 271), (1092, 257), (1089, 238), (1091, 224)], p=2.25, n=15, ring=36, raw=1)
    B.m = mm; B.slab('CR', [(1168, 199), (1158, 186), (1138, 175), (1112, 168), (1084, 168), (1054, 178), (1074, 184), (1090, 194), (1100, 208), (1120, 204), (1140, 202), (1160, 207)], 0, 2.2, hk=.35, hm=3.2)
    for sg in (-1, 1):                                                                                                            # 耳朵：時鐘齒輪（凸出來的圓盤）
        n = 28; th = np.arange(n + 1) / n * 2 * pi; P = np.array([np.stack([np.full(n + 1, sg * h), 246 + np.sin(th) * 15 * k, 1124 + np.cos(th) * 15 * k], -1) for k, h in ((0, 37.), (.6, 37.), (.92, 36.4), (1., 34.), (1., 26.))]); q = P.reshape(-1, 3); W = B.X(B.cF + q[:, 0] * K, q[:, 1] * K, q[:, 2] * K - B.cS); i = np.arange(len(q)).reshape(5, n + 1); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, b, d], 1), np.stack([b, e, d], 1)]); N = np.cross(W[F[:, 1]] - W[F[:, 0]], W[F[:, 2]] - W[F[:, 0]]); F = F if N[:, 0].sum() * sg > 0 else F[:, ::-1]; M.tri(W, B.uv('HS', q[:, 2] * K, q[:, 1] * K), F)
    B.kk = 'FBS'
    for mr, L in ((0, 'R'), (1, 'L')):
        mx = lambda x: 2 * C - x if mr else x
        B.part('pd' + L, 'torso', (mx(172), 292, 1108)); B.tube([(86, 242), (113, 248), (140, 250), (166, 258), (181, 262), (189, 282), (191, 330), (172, 341), (142, 330), (120, 308), (102, 287)], r([(1112, 240), (1146, 240), (1162, 292), (1164, 336), (1096, 340), (1096, 300)]), mr, p=3.4, n=8, raw=1)
        B.plate([(133, 303), (118, 300), (100, 341), (103, 344), (126, 324)], 1100, mr, hk=.5, hm=8, wall=4.)
        B.part('ua' + L, 'torso', (mx(158), 318, 1106)); B.tube([(136, 318), (174, 332), (166, 352), (158, 384), (140, 378), (120, 366), (126, 338)], r([(1110, 306), (1146, 306), (1146, 384), (1114, 384)]), mr, p=3.3, n=4, raw=1); B.tube([(126, 362), (148, 372), (153, 384), (150, 402), (128, 410), (111, 400), (114, 374)], r([(1118, 362), (1140, 362), (1142, 408), (1116, 408)]), mr, p=2.6, n=4, raw=1, side=0)
        B.part('la' + L, 'ua' + L, (mx(128), 390, 1104)); B.tube([(108, 359), (112, 364), (112, 396), (128, 406), (145, 406), (142, 430), (124, 462), (114, 480), (104, 484), (62, 480), (66, 454), (78, 408), (98, 372)], r([(1134, 366), (1156, 374), (1156, 398), (1144, 440), (1128, 488), (1096, 484), (1092, 458), (1108, 396)]), mr, p=3.1, n=8)
        B.part('ha' + L, 'la' + L, (mx(84), 482, 1112))                                                                               # 握緊的手：手背＋四根手指＋大拇指
        B.tube([(70, 478), (100, 480), (102, 500), (99, 516), (66, 516), (62, 498)], r([(1088, 480), (1118, 480), (1122, 498), (1118, 518), (1090, 518), (1084, 498)]), mr, p=3.2, n=4, raw=1, side=0)
        for j in range(4):
            zc = 1098 + j * 8.6; n = 12; th = np.arange(n + 1) / n * 2 * pi; ctr = [(70, 500), (62, 509), (63, 521), (74, 527), (86, 524), (90, 514)]; P = []
            for i_, (cx, cy) in enumerate(ctr): a0 = ctr[max(0, i_ - 1)]; a1 = ctr[min(5, i_ + 1)]; t = np.arctan2(a1[1] - a0[1], a1[0] - a0[0]); rr = 6.4 if 0 < i_ < 5 else 4.2; P.append(np.stack([mx(cx - np.sin(t) * np.cos(th) * rr) * np.ones(n + 1), cy + np.cos(t) * np.cos(th) * rr, zc + np.sin(th) * 4.1], -1))
            P = np.array(P); q = P.reshape(-1, 3); W = B.X(q[:, 0] * K, q[:, 1] * K, q[:, 2] * K - B.cS); i = np.arange(len(q)).reshape(6, n + 1); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, b, d], 1), np.stack([b, e, d], 1)]); N = np.cross(W[F[:, 1]] - W[F[:, 0]], W[F[:, 2]] - W[F[:, 0]]); vc = W.reshape(6, n + 1, 3).mean(1); o = ((W[F].mean(1) - vc[np.minimum(F[:, 0] // (n + 1), 5)]) * N).sum(1).sum(); F = F if o > 0 else F[:, ::-1]; u_ = np.linspace(0, 1, 6)[:, None] * np.ones(n + 1); M.tri(W, B.uv('F', (70 + (th[None] / (2 * pi) * 9) + 0 * u_).ravel() * K, (506 + u_ * 34).ravel() * K), F)
        B.part('ul' + L, 'hips', (mx(208), 470, 1118)); B.tube([(190, 462), (234, 462), (238, 500), (238, 548), (226, 580), (206, 609), (198, 600), (170, 600), (167, 560), (176, 500)], r([(1082, 462), (1138, 462), (1142, 510), (1142, 562), (1134, 604), (1104, 606), (1084, 592), (1070, 552), (1076, 500)]), mr, p=2.9, n=8, raw=1, side=0)
        B.part('ll' + L, 'ul' + L, (mx(186), 616, 1112)); B.tube([(168, 598), (208, 600), (221, 612), (221, 632), (206, 640), (160, 632), (158, 612)], r([(1102, 596), (1140, 596), (1146, 616), (1138, 636), (1104, 636), (1098, 616)]), mr, p=2.6, n=4, raw=1)                                # 膝蓋的圓關節
        B.tube([(176, 578), (200, 580), (203, 600), (204, 634), (216, 636), (221, 660), (220, 690), (205, 726), (190, 746), (187, 796), (132, 784), (146, 726), (140, 690), (142, 656), (156, 626), (160, 600)], r([(1056, 580), (1072, 582), (1090, 614), (1108, 634), (1140, 630), (1160, 650), (1166, 680), (1160, 714), (1150, 740), (1152, 790), (1094, 790), (1096, 730), (1080, 700), (1056, 646), (1055, 604)]), mr, p=2.9, n=13, ring=28)
        B.slab('S', r([(1158, 676), (1166, 684), (1192, 730), (1190, 733), (1160, 716), (1152, 706)]), (178 - C) * (-1 if mr else 1), 5., hk=.4, hm=5., m=B.m)
        B.part('ft' + L, 'll' + L, (mx(160), 792, 1102)); B.tube([(128, 780), (188, 782), (195, 798), (194, 835), (188, 858), (172, 864), (130, 878), (100, 874), (113, 838), (112, 800)], r([(1080, 782), (1160, 780), (1172, 800), (1180, 845), (1168, 869), (1016, 872), (1016, 861), (1042, 846), (1086, 816), (1070, 804)]), mr, p=3.4, n=9, cap=.10)
        B.part('fs' + L, 'hips', (mx(222), 428, 1156)); B.plate([(203, 425), (237, 428), (236, 536), (224, 553), (200, 524), (188, 496), (186, 484), (200, 446)], 1176, mr, hk=.6, hm=11, wall=5.)
        B.part('bs' + L, 'hips', (mx(222), 430, 1080)); P = [(1488, 427), (1514, 430), (1512, 500), (1510, 567), (1505, 567), (1478, 540), (1464, 490), (1470, 450)]; Q = A_(P if mr else [(2 * CB - x, y) for x, y in P]); m = PR.inpoly(Q, B.sh).astype(np.uint8); dt = cv2.distanceTransform(m, cv2.DIST_L2, 5); h = cv2.GaussianBlur(np.minimum(.6 * dt, 11).astype(np.float32), (0, 0), 1.6) + 5; yy, xx = np.nonzero(m); gx, gy = np.meshgrid(np.arange(xx.min(), xx.max(), 14), np.arange(yy.min(), yy.max(), 14)); smp = lambda X, Y: h[np.clip(np.asarray(Y).astype(int), 0, B.sh[0] - 1), np.clip(np.asarray(X).astype(int), 0, B.sh[1] - 1)]; 
        PR.relief(M, m, np.stack([gx.ravel(), gy.ravel()], 1), smp, lambda X, Y, zz: B.X(B.cF + (B.cB - np.asarray(X)), Y, (1062 * K - np.asarray(zz)) - B.cS), lambda X, Y: B.uv('B', X, Y), d=14, eps=1.4, wall=lambda X, Y: np.full(np.shape(X), 5.))
        B.part('ss' + L, 'hips', (mx(190), 432, 1112)); B.tube([(176, 430), (192, 417), (200, 420), (199, 446), (184, 494), (147, 556), (142, 546), (164, 482), (163, 456)], r([(1096, 420), (1130, 424), (1142, 470), (1140, 530), (1122, 556), (1104, 552), (1092, 500), (1088, 450)]), mr, p=3.2, n=7, raw=1, side=0)
        for nm, Ps, x_, pv in (('wu', ([(1149, 270), (1168, 233), (1207, 211), (1238, 196), (1244, 190), (1306, 163), (1309, 167), (1300, 190), (1262, 217), (1252, 235), (1230, 240), (1215, 255), (1208, 266), (1180, 263), (1162, 275)], [(1211, 275), (1209, 268), (1216, 254), (1228, 243), (1250, 236), (1298, 222), (1304, 225), (1292, 254), (1250, 281), (1239, 294), (1231, 297), (1200, 297), (1205, 290)], [(1157, 285), (1165, 273), (1180, 263), (1207, 266), (1211, 275), (1200, 295), (1172, 303), (1166, 300)]), 58, (1166, 286)), ('wd', ([(1168, 352), (1173, 340), (1190, 339), (1205, 343), (1219, 358), (1222, 368), (1281, 410), (1279, 412), (1265, 415), (1242, 405), (1207, 385), (1184, 378), (1174, 367)],), 50, (1176, 352))):
            sg = 1 if mr else -1; B.part(nm + L, 'torso', (C + sg * x_, pv[1], 2230 - pv[0])); cs = B.cS; B.cS = (2230 - CS) * K                       # n23 的側面圖：左邊是前面
            for i, P in enumerate(Ps): B.slab('W', P, sg * (x_ + (0, 5, -1)[i]), (5., 5., 9.)[i], hk=.35, hm=5., m=B.wm, flip=1)
            B.cS = cs
    glow = lambda c: PR.sm(.16, .34, (c[..., 1] - c[..., 0]) / 255.) * PR.sm(150, 215, c[..., 2]); m = PR.mats(B.col, glow(cv2.GaussianBlur(B.col, (0, 0), .6)), 1.15); m[..., 0] *= .55; m[..., 1] = np.maximum(m[..., 1], 118); PR.OUT = OUT; PR.save('mecha', M, B.W, B.H, B.col, m, dict(par=B.par, S=S), 88, 40)
OUT = _a[1]
if __name__ == '__main__': mecha()
