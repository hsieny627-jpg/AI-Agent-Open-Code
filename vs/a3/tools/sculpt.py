# 用數學（SDF 距離場）雕塑 3D 模型 ➜ o/<名字>.bin（跟 model.js 同一種小檔；自己雕的，沒有用別人的模型）
# 用法：<有 numpy scikit-image fast-simplification 的 python> vs/a3/tools/sculpt.py loong [細度]
# 顏色不寫死：uv.x ＝ 調色盤第幾格（皮膚、角、金、牙、嘴、眼睛），uv.y ＝ 暗角（AO）；遊戲裡用 kit.js C.pal() 換顏色
import sys, os, json, struct
import numpy as np
from skimage import measure
import fast_simplification as fs

F = np.float32
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'o')

def v3(*a): return np.array(a, dtype=F)
def ln(x, y, z): return np.sqrt(x * x + y * y + z * z)
def smin(a, b, k):
    if k <= 0: return np.minimum(a, b)
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

class P:                                                                # 一群點（x 已經取絕對值 ＝ 左右對稱）
    def __init__(s, x, y, z): s.x, s.y, s.z = x, y, z
    def ell(s, c, r, rx=0, ry=0, rz=0):
        x, y, z = s.x - c[0], s.y - c[1], s.z - c[2]
        for a, ax in ((rx, 0), (ry, 1), (rz, 2)):
            if a:
                q, w = np.cos(a), np.sin(a)
                if ax == 0: y, z = y * q + z * w, -y * w + z * q
                elif ax == 1: x, z = x * q - z * w, x * w + z * q
                else: x, y = x * q + y * w, -x * w + y * q
        k0 = ln(x / r[0], y / r[1], z / r[2]); k1 = ln(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2) + 1e-6
        return k0 * (k0 - 1) / k1
    def cone(s, a, b, r1, r2, sq=None):                                 # 兩個點之間、粗細不同；sq ＝ 壓扁（方向, 倍）
        a, b = v3(*a), v3(*b); d = b - a; L = float(d @ d) + 1e-9
        px, py, pz = s.x - a[0], s.y - a[1], s.z - a[2]
        t = np.clip((px * d[0] + py * d[1] + pz * d[2]) / L, 0, 1)
        qx, qy, qz = px - d[0] * t, py - d[1] * t, pz - d[2] * t
        if sq is not None:
            n, k = v3(*sq[0]), sq[1]; n = n / np.linalg.norm(n); m = (qx * n[0] + qy * n[1] + qz * n[2]) * (k - 1); qx, qy, qz = qx + n[0] * m, qy + n[1] * m, qz + n[2] * m
        return ln(qx, qy, qz) - (r1 + (r2 - r1) * t), t
    def chain(s, pts, rad, n=5, sq=None, k=0):                          # 圓滑的曲線（Catmull-Rom）
        C, R = curve(pts, rad, n); d = None; T = None; m = len(C) - 1
        for i in range(m):
            e, t = s.cone(C[i], C[i + 1], R[i], R[i + 1], sq)
            if d is None: d, T = e, (i + t) / m
            else: T = np.where(e < d, (i + t) / m, T); d = smin(d, e, k) if k else np.minimum(d, e)
        return d, T

def curve(pts, rad, n):
    p = np.array(pts, dtype=F); r = np.array(rad, dtype=F); C, R = [], []; m = len(p)
    for i in range(m - 1):
        a, b, c, d = p[max(0, i - 1)], p[i], p[i + 1], p[min(m - 1, i + 2)]
        for j in range(n):
            t = j / n; C.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)); q = t * t * (3 - 2 * t); R.append(r[i] + (r[i + 1] - r[i]) * (t * .5 + q * .5))
    C.append(p[-1]); R.append(r[-1]); return C, R

# 一塊 ＝ (距離函式 f(P)➜d, 調色盤函式 c(P, d)➜0～1, 三角形數)；全部左右對稱
def bake(parts, lo, hi, h, sym=True):
    V, N, U, I = [], [], [], []; base = 0
    solids = [q[0] for q in parts]
    def scene(p):
        d = None
        for f in solids: e = f(p); d = e if d is None else np.minimum(d, e)
        return d
    for f, col, tri in parts:
        xs = np.arange(0 if sym else lo[0], hi[0] + h, h, dtype=F); ys = np.arange(lo[1], hi[1] + h, h, dtype=F); zs = np.arange(lo[2], hi[2] + h, h, dtype=F)
        X, Y, Z = np.meshgrid(xs, ys, zs, indexing='ij'); d = f(P(X, Y, Z)).astype(F)
        if sym: d = np.concatenate([d[:0:-1], d], 0); x0 = -xs[-1]
        else: x0 = xs[0]
        if d.min() > 0 or d.max() < 0: print('空的'); continue
        v, t, _, _ = measure.marching_cubes(d, 0, spacing=(h, h, h)); v = v + np.array([x0, ys[0], zs[0]]); t = t.astype(np.int32)
        if len(t) > tri: v, t = fs.simplify(v.astype(F), t, target_reduction=1 - tri / len(t), agg=5)
        v = v.astype(F); t = t.astype(np.int64)
        e = h * .45; ev = lambda q: f(P(np.abs(q[:, 0]) if sym else q[:, 0], q[:, 1], q[:, 2]))
        for _ in range(2):                                              # 拉回表面
            g = np.stack([ev(v + np.eye(3, dtype=F)[c] * e) - ev(v - np.eye(3, dtype=F)[c] * e) for c in range(3)], 1) / (2 * e); q = ev(v); l2 = (g * g).sum(1) + 1e-6; v = v - (g * (q / l2)[:, None]) * .8
        g = np.stack([ev(v + np.eye(3, dtype=F)[c] * e) - ev(v - np.eye(3, dtype=F)[c] * e) for c in range(3)], 1); n = g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9)
        a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; fn = np.cross(b - a, c - a); flip = (fn * (n[t[:, 0]] + n[t[:, 1]] + n[t[:, 2]])).sum(1) < 0; t[flip] = t[flip][:, ::-1]
        ao = np.ones(len(v), dtype=F); w = 1.
        for s in (.03, .07, .13, .22, .36):                             # 凹下去的地方暗一點
            q = v + n * s; k = scene(P(np.abs(q[:, 0]) if sym else q[:, 0], q[:, 1], q[:, 2])); ao -= w * np.clip(s - k, 0, s) / s * .24; w *= .85
        ao = np.clip(ao, .02, 1); u = col(P(np.abs(v[:, 0]) if sym else v[:, 0], v[:, 1], v[:, 2]), v)
        V.append(v); N.append(n); U.append(np.stack([np.clip(u, 0, 1), ao], 1)); I.append(t + base); base += len(v); print('  ', len(t), '面', len(v), '點')
    return np.concatenate(V), np.concatenate(N), np.concatenate(U).astype(F), np.concatenate(I)

def write(name, meshes):
    A = np.concatenate([m[0] for m in meshes]); lo, hi = A.min(0), A.max(0); parts, buf, off = [], [], 0
    def add(b):
        nonlocal off
        b += b'\0' * ((4 - len(b) % 4) % 4); buf.append(b); o = off; off += len(b); return o
    for (v, n, u, i) in meshes:
        qp = np.zeros((len(v), 4), np.uint16); qp[:, :3] = np.round((v - lo) / (hi - lo) * 65535); qn = np.zeros((len(v), 4), np.int8); qn[:, :3] = np.round(n * 127); w = 2 if len(v) < 65536 else 4
        parts.append(dict(m='', n=len(v), t=len(i), p=add(qp.tobytes()), q=add(qn.tobytes()), u=add(u.astype('<f4').tobytes()), i=add(i.astype('<u2' if w == 2 else '<u4').tobytes()), w=w, k=int(i.size)))
    H = json.dumps(dict(lo=[float(x) for x in lo], hi=[float(x) for x in hi], parts=parts)).encode(); pad = (4 - (4 + len(H)) % 4) % 4
    f = os.path.join(OUT, name + '.bin'); open(f, 'wb').write(struct.pack('<I', len(H) + pad) + H + b' ' * pad + b''.join(buf)); print(name, [p['t'] for p in parts], '面', round(os.path.getsize(f) / 1024), 'KB', np.round(hi - lo, 2))

# 調色盤：皮膚 .02～.42（深➜亮）、角 .46～.60（根➜尖）、金 .65、牙和爪 .70～.74、嘴 .77～.87（深➜舌頭）、眼 .90～.99（瞳孔➜亮➜邊）
SK = lambda t: .02 + .40 * np.clip(t, 0, 1)
HO = lambda t: .46 + .14 * np.clip(t, 0, 1)
BO = lambda t: .70 + .04 * np.clip(t, 0, 1)

# ===== 神龍：頭朝 +z；part 0 上半個頭、1 下巴（轉軸 0,-.10,-.42）、2 右腳（根 ＝ 原點，往 +x）=====
def loong(h):
    def up(p):
        d = p.ell((0, .30, -.45), (.50, .40, .64)); d = smin(d, p.cone((0, .24, -.15), (0, .10, .58), .40, .295)[0], .16); d = smin(d, p.cone((0, .10, .5), (0, .055, 1.12), .29, .235, ((0, 1, 0), 1.12))[0], .10)
        d = smin(d, p.ell((0, .13, 1.20), (.205, .135, .19)), .08); d = smin(d, p.ell((.172, .185, 1.19), (.098, .088, .18), 0, -.28, .2), .05)                        # 鼻子
        d = smin(d, p.chain([(.07, -.045, 1.385), (.20, -.085, 1.27), (.275, -.115, 1.0), (.315, -.14, .62), (.40, -.15, .22), (.48, -.05, -.2)], [.05, .065, .065, .062, .07, .06])[0], .05)     # 嘴唇
        d = smin(d, p.cone((0, .12, -.7), (0, .05, -1.35), .47, .44)[0], .2)                                                                                                  # 脖子
        d = smin(d, p.chain([(.12, .29, .74), (.25, .385, .46), (.415, .455, .16), (.56, .575, -.26), (.68, .74, -.62), (.86, .95, -1.0)], [.028, .066, .092, .088, .055, .006])[0], .07)               # 眉（往後飛）
        d = smin(d, p.chain([(.30, .11, .56), (.44, .12, .14), (.60, .13, -.36), (.84, .24, -.98)], [.05, .10, .10, .008])[0], .08)                                        # 顴骨
        d = smin(d, p.chain([(.27, .195, .56), (.43, .215, .30), (.53, .25, .02), (.56, .33, -.2)], [.02, .045, .05, .02])[0], .04); d = smin(d, p.chain([(.42, -.06, .0), (.58, -.10, -.42), (.80, -.12, -.98)], [.085, .085, .008])[0], .06); d = smin(d, p.chain([(.42, -.16, -.32), (.54, -.30, -.68), (.66, -.44, -1.10)], [.09, .07, .008])[0], .07)
        d = smin(d, p.cone((.48, .44, -.52), (.98, .60, -1.12), .11, .012, ((.3, 1, -.2), 2.2))[0], .05)                                                                       # 耳朵
        r, t = p.chain([(0, .33, 1.02), (0, .385, .62), (0, .50, .26), (0, .69, -.14), (0, .76, -.62), (0, .60, -1.1)], [.03, .055, .07, .085, .08, .05]); d = smin(d, r - .022 * np.abs(np.sin(t * np.pi * 8)), .05)      # 鼻樑到頭頂的稜
        for i in range(4): d = smin(d, p.cone((.11 + i * .012, .335 + i * .045, .84 - i * .20), (.20 + i * .03, .355 + i * .06, .66 - i * .20), .045, .012)[0], .035)           # 鼻樑兩邊一片一片
        for i in range(3): d = smax(d, -(p.chain([(.10, .265 - i * .055, 1.02 - i * .10), (.24, .235 - i * .06, .90 - i * .10), (.33, .12 - i * .05, .86 - i * .11)], [.004, .014, .006], 3)[0]), .02)              # 皺紋
        d = smax(d, -(p.cone((.180, .235, 1.345), (.250, .205, 1.17), .046, .05)[0]), .035)                                                                                      # 鼻孔
        d = smax(d, -p.ell((.415, .315, .245), (.12, .075, .165), 0, -.42, -.30), .03); d = smax(d, -p.ell((0, -.27, .55), (.235, .165, .92)), .05)                          # 眼窩、嘴巴裡面
        return d
    def upc(p, v):
        t = .16 + .55 * ss(.30, 1.25, p.z) * ss(.34, .0, p.y) + .55 * ss(.03, -.10, p.y) + .42 * ss(.5, .85, p.x) + .30 * ss(.30, .40, p.y) * ss(.12, .0, p.x) - .10 * ss(.2, .6, p.y); return SK(t)
    def horn(p):
        nh = p.chain([(0, .22, 1.20), (0, .36, 1.12), (0, .50, .96)], [.062, .042, .004])[0]
        d, t = p.chain([(.20, .60, -.34), (.30, .92, -.58), (.45, 1.16, -.98), (.52, 1.27, -1.48), (.44, 1.52, -2.02)], [.10, .088, .070, .052, .006]); d = d - .008 * np.sin(t * 46) * (1 - t)
        d = smin(d, p.chain([(.30, .92, -.58), (.35, 1.24, -.58), (.30, 1.56, -.80)], [.066, .048, .005])[0], .05); d = smin(d, p.chain([(.45, 1.16, -.98), (.70, 1.34, -1.14), (.84, 1.62, -1.44)], [.055, .040, .005])[0], .05)
        d = smin(d, p.chain([(.52, 1.27, -1.48), (.70, 1.34, -1.72), (.86, 1.34, -2.06)], [.038, .027, .004])[0], .04); return np.minimum(d, nh)
    def hornc(p, v): return HO(np.where(p.z > .6, ss(.25, .55, p.y) * .8, ss(.6, 1.6, p.y) * .75 + ss(-1.0, -2.0, p.z) * .45))
    def gold(p):
        d = p.chain([(.10, .325, .78), (.24, .455, .46), (.415, .545, .14), (.575, .655, -.28), (.69, .79, -.62), (.84, .95, -.94)], [.010, .020, .025, .024, .018, .004])[0]; d = np.minimum(d, p.chain([(.075, -.02, 1.435), (.215, -.06, 1.315), (.30, -.10, 1.0), (.345, -.135, .62), (.43, -.15, .22), (.53, -.05, -.18)], [.014, .02, .02, .02, .022, .008])[0])
        r = np.sqrt((np.sqrt(p.x ** 2 + ((p.y - .60) * .9 + (p.z - .12) * .42) ** 2) - .115) ** 2 + ((p.y - .60) * .42 - (p.z - .12) * .9) ** 2) - .026; d = np.minimum(d, r)                                                      # 額頭寶石的框
        d = np.minimum(d, p.cone((.195, .575, -.33), (.225, .67, -.40), .125, .118)[0]); return d                                                                                  # 角的根
    def teeth(p):
        d = np.minimum(p.cone((.185, -.09, 1.255), (.20, -.40, 1.27), .052, .004)[0], p.cone((.262, -.12, 1.02), (.272, -.30, 1.03), .042, .004)[0])
        for x, z, l in ((.285, .82, .12), (.30, .64, .13), (.325, .46, .11), (.36, .28, .10), (.10, 1.36, .09)): d = np.minimum(d, p.cone((x, -.13 if z < 1.3 else -.06, z), (x + .005, -.14 - l, z), .032, .004)[0])
        return d
    def eye(p): return p.ell((.408, .312, .25), (.078, .066, .135), 0, -.42, -.30)
    def eyec(p, v):
        z = (p.z - .25) * np.cos(.42) + (p.x - .408) * np.sin(.42); s = np.abs(z - .03) / .115; return .90 + .09 * np.clip(ss(.10, .22, s) * .55 + s * .42, 0, 1)
    def gem(p): return p.ell((0, .635, .135), (.088, .06, .10), .45)
    def gemc(p, v): return .945 + 0 * p.x
    parts0 = [(up, upc, 7600), (horn, hornc, 1700), (gold, lambda p, v: .65 + 0 * p.x, 1500), (teeth, lambda p, v: BO(ss(-.12, -.34, p.y)), 560), (eye, eyec, 620), (gem, gemc, 160)]
    A = bake(parts0, (-1.1, -.62, -2.2), (1.1, 1.75, 1.55), h)
    def jaw(p):
        d = p.chain([(.40, -.20, -.40), (.36, -.29, .10), (.255, -.325, .62), (.10, -.30, 1.10)], [.12, .095, .075, .075])[0]; d = smin(d, p.ell((0, -.335, .32), (.33, .075, .86)), .06); d = smin(d, p.ell((0, -.335, 1.08), (.145, .095, .15)), .06)
        d = smin(d, p.cone((0, -.40, 1.05), (0, -.60, .82), .055, .006)[0], .04); d = smin(d, p.cone((.17, -.39, .66), (.21, -.60, .36), .05, .006)[0], .04); d = smin(d, p.cone((.30, -.36, .24), (.40, -.56, -.14), .055, .006)[0], .04)
        return d
    def jawc(p, v): return SK(.35 + .55 * ss(-.32, -.44, p.y) + .25 * ss(.4, 1.1, p.z))
    def jt(p):
        d = np.minimum(p.cone((.150, -.27, 1.13), (.158, -.005, 1.145), .048, .004)[0], p.cone((.225, -.29, .90), (.235, -.14, .905), .036, .004)[0])
        for x, z in ((.255, .72), (.285, .55), (.315, .38), (.345, .20)): d = np.minimum(d, p.cone((x, -.27, z), (x, -.155, z), .03, .004)[0])
        return d
    def tongue(p): return p.chain([(0, -.24, -.25), (0, -.235, .25), (0, -.20, .65), (0, -.13, .93), (0, -.03, 1.10)], [.13, .13, .11, .075, .008], 5, ((0, 1, 0), 2.6))[0]
    B = bake([(jaw, jawc, 1500), (jt, lambda p, v: BO(ss(-.27, -.05, p.y)), 420), (tongue, lambda p, v: .77 + .10 * ss(-.3, .8, p.z), 260)], (-.7, -.75, -.7), (.7, .12, 1.45), h)
    def leg(p):
        q = p; d = q.ell((.06, -.02, -.02), (.17, .20, .28)); d = smin(d, q.cone((.10, -.04, -.03), (.50, -.26, -.34), .165, .110)[0], .1); d = smin(d, q.cone((.50, -.26, -.34), (.66, -.40, .22), .125, .075)[0], .05); d = smin(d, q.ell((.675, -.415, .31), (.125, .072, .14)), .05)
        for a, b, c in (((.60, -.40, .38), (.50, -.34, .56), (.45, -.40, .70)), ((.655, -.40, .42), (.64, -.33, .63), (.63, -.40, .79)), ((.725, -.40, .40), (.79, -.335, .59), (.82, -.40, .73)), ((.72, -.42, .24), (.84, -.40, .12), (.89, -.46, .02))): d = smin(d, q.chain([a, b, c], [.052, .046, .034], 3)[0], .025)
        for i in range(3): d = smin(d, q.cone((.56 + i * .035, -.24 - i * .05, -.30 + i * .16), (.66 + i * .035, -.14 - i * .05, -.42 + i * .16), .05, .006)[0], .035)
        return d
    def legc(p, v): return SK(.15 + .50 * ss(.30, .85, p.x) + .2 * ss(-.2, -.45, p.y))
    def claw(p):
        d = None
        for a, b, c in (((.45, -.40, .70), (.425, -.40, .84), (.43, -.52, .94)), ((.63, -.40, .79), (.625, -.39, .95), (.63, -.52, 1.06)), ((.82, -.40, .73), (.84, -.39, .88), (.85, -.52, .98)), ((.89, -.46, .02), (.93, -.47, -.10), (.93, -.58, -.17))):
            e = p.chain([a, b, c], [.040, .032, .003], 4)[0]; d = e if d is None else np.minimum(d, e)
        return d
    L = bake([(leg, legc, 1700), (claw, lambda p, v: BO(ss(.6, 1.1, p.z)), 480)], (-.30, -.70, -.80), (1.1, .35, 1.2), h * .9, sym=False)
    write('loong', [A, B, L])

# ===== 虎鯨（極光 冰球 的 K.O.）：頭朝 +z、背朝 +y、長 約 5.2；黑白花紋 在 遊戲裡 用 位置 算（邊 才 會 清楚）=====
def orca(h):
    def body(p):
        d = p.ell((0, 0, .42), (.64, .70, 1.60)); d = smin(d, p.ell((0, .0, 1.36), (.51, .50, .84)), .25); d = smin(d, p.ell((0, -.09, 1.90), (.32, .27, .40)), .18)
        d = smin(d, p.cone((0, .03, -.30), (0, .06, -1.50), .55, .27, ((1, 0, 0), 1.12))[0], .35); d = smin(d, p.cone((0, .06, -1.45), (0, .10, -2.28), .265, .085, ((1, 0, 0), 1.45))[0], .15)
        d = smin(d, p.chain([(0, .48, .16), (0, .96, -.14), (0, 1.44, -.38), (0, 1.92, -.66)], [.37, .27, .155, .018], 5, ((1, 0, 0), 4.6))[0], .10)      # 背鰭
        d = smin(d, p.chain([(.40, -.30, 1.02), (.86, -.56, .74), (1.24, -.78, .38), (1.46, -.88, .04)], [.15, .25, .23, .04], 5, ((.50, 1, 0), 3.8))[0], .08)   # 胸鰭
        d = smin(d, p.chain([(0, .10, -2.14), (.42, .11, -2.34), (.88, .12, -2.62), (1.20, .13, -3.0)], [.15, .21, .155, .015], 5, ((0, 1, 0), 4.6))[0], .06)    # 尾鰭
        d = smax(d, -(p.chain([(0, -.19, 2.30), (.20, -.19, 2.14), (.35, -.17, 1.80), (.47, -.06, 1.42)], [.024, .024, .022, .006], 4)[0]), .025)              # 嘴
        return d
    def eye(p): return p.ell((.445, .02, 1.50), (.05, .042, .055))
    write('orca', [bake([(body, lambda p, v: .1 + 0 * p.x, 5200), (eye, lambda p, v: .95 + 0 * p.x, 80)], (-1.6, -1.1, -3.15), (1.6, 2.05, 2.45), h)])

{'loong': loong, 'orca': orca}[sys.argv[1]](float(sys.argv[2]) if len(sys.argv) > 2 else .016)
