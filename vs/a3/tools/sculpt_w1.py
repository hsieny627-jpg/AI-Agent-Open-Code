# World One（3D 冒險遊戲）的模型 ➜ vs/a3/o/w1_<名字>.bin（自己雕的，沒有用別人的模型、角色）；規格 ＝ world1/2026-12-25_World_One_計畫.md 第四節
# 用法：<有 numpy scipy scikit-image fast-simplification 的 python> vs/a3/tools/sculpt_w1.py hero [只重做哪幾塊，例如 2,5]（沒寫 ＝ 全部；每一塊會存在 TMPDIR，只重做改到的）
# 單位公尺、臉朝 +z、每一塊用自己的關節當原點；左右對稱的零件只雕 +x 那一邊（另一邊用 scale.x ＝ -1 鏡射）。關節座標也寫在 o/w1_piv.json
# 調色盤 uv.x（跟 world1/hero.js 的 W.palMat 一樣）：主 ＝ 主色 .02～.42（深➜亮）、深 ＝ 第二色 .46～.60（深色軟甲、關節）、金 .65、白 ＝ 淺色 .70～.74（白色裝甲）、強 ＝ 強調色 .77～.87、光 ＝ 發光 .90～.99；uv.y ＝ 暗角
#
# ── w1_hero 主角（站直的世界座標；[] 裡 ＝ 用到的顏色）──
#  0 骨盆＋腰帶＋裙甲 (0,.90,0) [主深金白光]｜1 胸 (0,1.02,0) [主深金白光]｜2 頭盔 A、3 頭盔 B (0,1.44,0) [主深金白強光]｜4 上臂 (±.235,1.375,-.01) [主深金白]｜5 肩甲 同上臂 [主金白光]
#  6 手甲＋拳頭 (±.235,1.105,-.01) ＝ 上臂往下 .27 [主深金白光]（拳頭的洞在這一塊的 (0,-.27,.01)，方向 ±z ➜ 劍 rotation.x ＝ 90 度）｜7 大腿 (±.105,.86,0) [主深金白光]｜8 小腿 大腿往下 .42 [主深金白強光]｜9 靴子 小腿往下 .38 [主深金白光]
#  10 推進器 (0,1.30,-.13) [主深金白光]（噴口在這一塊的 (±.070,-.116,-.057)；翅膀根的金環在 (±.071,.074,-.065)）｜11 羽翼 翅膀根 [主深金白光]｜12 劍柄、13 劍身 拳頭的洞 [深金白光]、[光]
#  肩甲跟著上臂轉大約 35% 最好看（全部跟著轉，手舉高的時候會翻到下面）
# ── w1_nova 夥伴（原點 ＝ 身體中心）──
#  0 機殼 (0,0,0) [主深金白強光]｜1 黑玻璃臉 (0,0,0)：這一塊的 uv 是貼圖座標（u 左➜右、v 下➜上；寬高比 1.81：1 ➜ 畫布 464×256；邊邊會被框擋住，東西畫在 u .16～.84、v .14～.88）
#  2 耳翼 (±.214,.050,-.018) [主深金白光]（轉 rotation.z 就會拍）｜3 推進環 (0,-.186,0) [主金白光]（繞 y 軸轉）
import sys, os, json, ctypes, subprocess, hashlib, tempfile, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
_s = open(os.path.join(HERE, 'sculpt.py'), encoding='utf8').read(); exec(compile(_s[:_s.rindex("\n{'loong'")], 'sculpt.py', 'exec'), globals())
from scipy.interpolate import PchipInterpolator
TMP = os.path.join(tempfile.gettempdir(), 'w1cache'); os.makedirs(TMP, exist_ok=True)

# ===== 暗角：每一個點往外射 96 條光線，被擋住的地方暗（C 語言，很快）=====
AOC = r'''
#include <math.h>
#include <stdlib.h>
typedef struct { float lo[3], hi[3]; int l, r, s, n; } N;
static const float *T; static int *id, nn, ax; static N *nd; static float *cn;
static int cmp(const void *a, const void *b) { float x = cn[3 * *(const int *)a + ax], y = cn[3 * *(const int *)b + ax]; return x < y ? -1 : x > y; }
static int build(int s, int n) { int k = nn++, i, j, c; float lo[3] = {1e9, 1e9, 1e9}, hi[3] = {-1e9, -1e9, -1e9}, a[3] = {1e9, 1e9, 1e9}, b[3] = {-1e9, -1e9, -1e9};
  for (i = s; i < s + n; i++) { for (j = 0; j < 3; j++) for (c = 0; c < 3; c++) { float v = T[id[i] * 9 + j * 3 + c]; if (v < lo[c]) lo[c] = v; if (v > hi[c]) hi[c] = v; } for (c = 0; c < 3; c++) { float v = cn[3 * id[i] + c]; if (v < a[c]) a[c] = v; if (v > b[c]) b[c] = v; } }
  for (c = 0; c < 3; c++) { nd[k].lo[c] = lo[c]; nd[k].hi[c] = hi[c]; } nd[k].s = s; nd[k].n = n; nd[k].l = -1; if (n <= 4) return k;
  ax = 0; if (b[1] - a[1] > b[ax] - a[ax]) ax = 1; if (b[2] - a[2] > b[ax] - a[ax]) ax = 2; qsort(id + s, n, sizeof(int), cmp); int m = n / 2, l = build(s, m), r = build(s + m, n - m); nd[k].l = l; nd[k].r = r; return k; }
static float ray(const float *o, const float *d, float tm) { int st[96], sp = 0, i, c; float iv[3]; for (c = 0; c < 3; c++) iv[c] = 1.f / (fabsf(d[c]) < 1e-9f ? 1e-9f : d[c]); st[sp++] = 0;
  while (sp) { const N *q = nd + st[--sp]; float t0 = 0, t1 = tm; for (c = 0; c < 3; c++) { float a = (q->lo[c] - o[c]) * iv[c], b = (q->hi[c] - o[c]) * iv[c]; if (a > b) { float z = a; a = b; b = z; } if (a > t0) t0 = a; if (b < t1) t1 = b; } if (t0 > t1) continue;
    if (q->l >= 0) { st[sp++] = q->l; st[sp++] = q->r; continue; }
    for (i = q->s; i < q->s + q->n; i++) { const float *v = T + id[i] * 9; float e1[3], e2[3], p[3], s[3], u[3]; for (c = 0; c < 3; c++) { e1[c] = v[3 + c] - v[c]; e2[c] = v[6 + c] - v[c]; s[c] = o[c] - v[c]; }
      p[0] = d[1] * e2[2] - d[2] * e2[1]; p[1] = d[2] * e2[0] - d[0] * e2[2]; p[2] = d[0] * e2[1] - d[1] * e2[0]; float D = e1[0] * p[0] + e1[1] * p[1] + e1[2] * p[2]; if (fabsf(D) < 1e-14f) continue; float f = 1 / D, a = f * (s[0] * p[0] + s[1] * p[1] + s[2] * p[2]); if (a < 0 || a > 1) continue;
      u[0] = s[1] * e1[2] - s[2] * e1[1]; u[1] = s[2] * e1[0] - s[0] * e1[2]; u[2] = s[0] * e1[1] - s[1] * e1[0]; float b = f * (d[0] * u[0] + d[1] * u[1] + d[2] * u[2]); if (b < 0 || a + b > 1) continue; float t = f * (e2[0] * u[0] + e2[1] * u[1] + e2[2] * u[2]); if (t > 0 && t < tm) tm = t; } } return tm; }
void ao(const float *tri, int nt, const float *V, const float *Nn, int nv, int nr, float D, float eps, float *out) { int i, j, c; T = tri; id = malloc(nt * sizeof(int)); cn = malloc(nt * 3 * sizeof(float)); nd = malloc((2 * nt + 8) * sizeof(N)); nn = 0;
  for (i = 0; i < nt; i++) { id[i] = i; for (c = 0; c < 3; c++) cn[i * 3 + c] = (tri[i * 9 + c] + tri[i * 9 + 3 + c] + tri[i * 9 + 6 + c]) / 3; } build(0, nt);
  for (i = 0; i < nv; i++) { const float *n = Nn + i * 3; float a[3] = {0, 0, 0}, s[3], t[3], o[3], occ = 0; a[fabsf(n[0]) < .7f ? 0 : 1] = 1; s[0] = n[1] * a[2] - n[2] * a[1]; s[1] = n[2] * a[0] - n[0] * a[2]; s[2] = n[0] * a[1] - n[1] * a[0]; float l = sqrtf(s[0] * s[0] + s[1] * s[1] + s[2] * s[2]) + 1e-12f; for (c = 0; c < 3; c++) s[c] /= l; t[0] = n[1] * s[2] - n[2] * s[1]; t[1] = n[2] * s[0] - n[0] * s[2]; t[2] = n[0] * s[1] - n[1] * s[0];
    for (c = 0; c < 3; c++) o[c] = V[i * 3 + c] + n[c] * eps; float ph = fmodf(fabsf(sinf(V[i * 3] * 127.1f + V[i * 3 + 1] * 311.7f + V[i * 3 + 2] * 74.7f)) * 43758.5f, 1.f) * 6.2831f;
    for (j = 0; j < nr; j++) { float r2 = (j + .5f) / nr, r = sqrtf(r2), z = sqrtf(1 - r2), g = j * 2.399963f + ph, d[3]; for (c = 0; c < 3; c++) d[c] = s[c] * r * cosf(g) + t[c] * r * sinf(g) + n[c] * z; float h = ray(o, d, D); if (h < D) { float k = 1 - h / D; occ += k * (2 - k) ; } } out[i] = 1 - occ / nr; }
  free(id); free(cn); free(nd); }
'''
_L = None
def ao(tri, V, N, D=.25, nr=96, eps=.0012):
    global _L
    if _L is None:
        p = os.path.join(TMP, 'ao_' + hashlib.md5(AOC.encode()).hexdigest()[:8])
        if not os.path.exists(p + '.so'): open(p + '.c', 'w').write(AOC); subprocess.check_call(['gcc', '-O3', '-ffast-math', '-shared', '-fPIC', '-o', p + '.so', p + '.c', '-lm'])
        _L = ctypes.CDLL(p + '.so')
    f = lambda a: np.ascontiguousarray(a, np.float32); c = lambda a: a.ctypes.data_as(ctypes.POINTER(ctypes.c_float)); t, v, n, o = f(tri), f(V), f(N), np.zeros(len(V), np.float32)
    _L.ao(c(t), len(t) // 3 if t.ndim == 2 and t.shape[1] == 3 else len(t), c(v), c(n), len(v), nr, ctypes.c_float(D), ctypes.c_float(eps), c(o)); return o

# ===== 距離場的零件：斜邊的交集／聯集、多邊形、平板、肢體 =====
RT = .70710678
def cmax(a, b, c): return np.maximum(np.maximum(a, b), (a + b + c) * RT)              # 交集，稜線切一條 c 寬的斜邊
def cmin(a, b, c): return np.minimum(np.minimum(a, b), (a + b - c) * RT)
def nrm(a): a = np.array(a, float); return a / (np.linalg.norm(a) + 1e-12)
def mx(*a):
    d = a[0]
    for q in a[1:]: d = np.maximum(d, q)
    return d
def mi(*a):
    d = a[0]
    for q in a[1:]: d = np.minimum(d, q)
    return d
def pol(L, u, v):                                                              # 平面多邊形的距離（裡面是負的，可以凹進去）
    n = len(L); d = None; s = np.ones_like(u, dtype=bool)
    for i in range(n):
        a, b = L[i], L[i - 1]; ex, ey = b[0] - a[0], b[1] - a[1]; wx, wy = u - a[0], v - a[1]; t = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey + 1e-12), 0, 1); q = (wx - ex * t) ** 2 + (wy - ey * t) ** 2; d = q if d is None else np.minimum(d, q)
        c1, c2, c3 = v >= a[1], v < b[1], ex * wy > ey * wx; fl = (c1 & c2 & c3) | (~c1 & ~c2 & ~c3); s ^= fl
    return np.where(s, 1, -1) * np.sqrt(d)
class Q(P):
    def at(s, c, rx=0, ry=0, rz=0):                                             # 物件放在 c，先轉 rz 再 ry 再 rx；回傳「物件自己的座標」
        x, y, z = s.x - c[0], s.y - c[1], s.z - c[2]
        if rx: q, w = np.cos(rx), np.sin(rx); y, z = y * q + z * w, -y * w + z * q
        if ry: q, w = np.cos(ry), np.sin(ry); x, z = x * q - z * w, x * w + z * q
        if rz: q, w = np.cos(rz), np.sin(rz); x, y = x * q + y * w, -x * w + y * q
        return Q(x, y, z)
    def fr(s, o, u, v):                                                         # 自己訂一個平面：u 往右、v 往上、w ＝ u✕v 往外
        U = nrm(u); V = np.array(v, float); V = nrm(V - U * (V @ U)); W = np.cross(U, V); x, y, z = s.x - o[0], s.y - o[1], s.z - o[2]
        return Q(*[(x * float(k[0]) + y * float(k[1]) + z * float(k[2])).astype(F) for k in (U, V, W)])
    def box(s, h, r=0, c=0):                                                    # 方塊：r 圓角 或 c 斜切角
        a, b, d = np.abs(s.x) - h[0], np.abs(s.y) - h[1], np.abs(s.z) - h[2]
        if c: return cmax(cmax(a, b, c), d, c)
        a, b, d = a + r, b + r, d + r; return ln(np.maximum(a, 0), np.maximum(b, 0), np.maximum(d, 0)) + np.minimum(np.maximum(np.maximum(a, b), d), 0) - r
    def sph(s, r, c=(0, 0, 0)): return ln(s.x - c[0], s.y - c[1], s.z - c[2]) - r
    def cyl(s, a, b, r0, r1=None, c=.003):                                      # 平頭（圓錐）柱
        a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d); d /= L; r1 = r0 if r1 is None else r1; x, y, z = s.x - a[0], s.y - a[1], s.z - a[2]; t = x * d[0] + y * d[1] + z * d[2]; r = np.sqrt(np.maximum(x * x + y * y + z * z - t * t, 0)); k = (r1 - r0) / L
        return cmax((r - (r0 + k * np.clip(t, 0, L))) / np.sqrt(1 + k * k), np.abs(t - L / 2) - L / 2, c)
    def tor(s, R, r, ax=1): q = [s.x, s.y, s.z]; h = q.pop(ax); return np.sqrt((np.sqrt(q[0] ** 2 + q[1] ** 2) - R) ** 2 + h * h) - r
def limb(p, Y, RX, RZ, CX=0, CZ=0, n=2.0, lin=0, ax='y'):                       # 肢體、裝甲的外形：一節一節的橢圓（n 大 ＝ 方一點）；往外的方向是真的距離
    i = np.argsort(Y); Y = np.array(Y, float)[i]; g = lambda a: np.full(len(Y), float(a)) if np.isscalar(a) else np.array(a, float)[i]; t = np.clip(p.y, Y[0], Y[-1]); k = (lambda a: np.interp(t, Y, a).astype(F)) if lin else (lambda a: PchipInterpolator(Y, a)(t).astype(F))
    x, z, rx, rz = p.x - k(g(CX)), p.z - k(g(CZ)), k(g(RX)), k(g(RZ)); r = np.sqrt(x * x + z * z) + 1e-6; q = ((np.abs(x) / rx) ** n + (np.abs(z) / rz) ** n) ** (1. / n) + 1e-6
    return np.where(q > .25, r * (1 - 1 / q), -.75 * np.minimum(rx, rz) / .75 * (1 - q))
def plate(b, o, t, c, ci=0): d = cmax(b - t, o, c); return cmax(d, -b - t, ci) if ci else np.maximum(d, -b - t)   # 貼在形狀 b 上的裝甲片：o 外形、t 一半厚度、c 外面的斜邊
def band(d, g): return np.abs(d) - g

# ===== 顏色：MA 主色、SD 第二色（深色軟甲、關節）、GD 金、WH 白色裝甲、AC_ 強調色、EY_ 發光；可以從下往上漸漸亮 =====
def _z(a, w): return lambda t0, t1=None, y0=0, y1=1, k='y': (lambda p, v: a + w * np.clip(t0 + ((t1 if t1 is not None else t0) - t0) * ss(y0, y1, getattr(p, k)), 0, 1) + 0 * p.x)
MA, SD, WH, AC_, EY_ = _z(.02, .40), _z(.46, .14), _z(.70, .04), _z(.77, .10), _z(.90, .09); LT = WH; GD = lambda p, v: .65 + 0 * p.x
ZN = [(.02, .42), (.46, .60), (.65, .65), (.70, .74), (.77, .87), (.90, .99)]

# ===== 把一塊距離場變成利落的模型：只算表面附近的格子 ➜ 減面 ➜ 貼回表面 ➜ 每一個角自己的法線（硬邊才會利）=====
def crisp(f, col, tri, lo, hi, h, sym=False, maxe=.06, wear=.055, ws=.008, agg=4, sm=.16):
    lo = np.array(lo, float).copy(); hi = np.array(hi, float); K = 6
    if sym: lo[0] = 0
    n = [int(np.ceil((hi[c] - lo[c]) / h / K)) for c in range(3)]; ct = [lo[c] + (np.arange(n[c]) + .5) * K * h - .5 * h for c in range(3)]
    X, Y, Z = np.meshgrid(*[a.astype(F) for a in ct], indexing='ij'); ev0 = lambda x, y, z: f(Q(np.abs(x) if sym else x, y, z)).astype(F); c0 = ev0(X.ravel(), Y.ravel(), Z.ravel()).reshape(X.shape); act = np.abs(c0) < K * h * .8661 * 1.7 + h
    D = np.repeat(np.repeat(np.repeat(c0, K, 0), K, 1), K, 2); M = np.repeat(np.repeat(np.repeat(act, K, 0), K, 1), K, 2); ix = np.nonzero(M); D[ix] = ev0(*[(lo[c] + ix[c] * h).astype(F) for c in range(3)]); x0 = lo[0]
    if sym: D = np.concatenate([D[:0:-1], D], 0); x0 = -(D.shape[0] // 2) * h
    if D.min() > 0 or D.max() < 0: print('  空的！'); return None
    if min(D[0].min(), D[-1].min(), D[:, 0].min(), D[:, -1].min(), D[:, :, 0].min(), D[:, :, -1].min()) < 0: print('  ⚠ 超出範圍')
    v, t, _, _ = measure.marching_cubes(D, 0, spacing=(h, h, h)); v = v + np.array([x0, lo[1], lo[2]]); t = t.astype(np.int32)
    if len(t) > tri: v, t = fs.simplify(v.astype(F), t, target_reduction=1 - tri / len(t), agg=agg)
    v = v.astype(np.float64); t = t.astype(np.int64); ev = lambda q: ev0(q[:, 0].astype(F), q[:, 1].astype(F), q[:, 2].astype(F)).astype(np.float64); E3_ = np.eye(3)
    def grad(q, e): g = np.stack([ev(q + E3_[c] * e) - ev(q - E3_[c] * e) for c in range(3)], 1); return g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9)
    def snap(q, k=2):
        for _ in range(k): d = np.clip(ev(q), -h, h); q = q - grad(q, h * .3) * d[:, None] * .9
        return q
    v = snap(v)
    for _ in range(4):                                                          # 太長的邊切一半（暗角才夠細）
        e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), axis=1); u, inv = np.unique(e, axis=0, return_inverse=True); inv = inv.ravel(); L = np.linalg.norm(v[u[:, 0]] - v[u[:, 1]], axis=1); lg = L > maxe
        if not lg.any(): break
        nw = np.full(len(u), -1); nw[lg] = len(v) + np.arange(lg.sum()); v = np.concatenate([v, snap((v[u[lg, 0]] + v[u[lg, 1]]) / 2, 1)]); m = nw[inv].reshape(3, -1).T; o = []
        for (a, b, c), (x, y, z) in zip(t, m):
            s = (x >= 0) + (y >= 0) + (z >= 0)
            if not s: o.append((a, b, c)); continue
            if s == 3: o += [(a, x, z), (x, b, y), (z, y, c), (x, y, z)]; continue
            while x < 0 or (s == 2 and z >= 0 and y < 0): a, b, c, x, y, z = b, c, a, y, z, x
            if s == 1: o += [(a, x, c), (x, b, c)]
            else: o += [(x, b, y), (a, x, y), (a, y, c)]
        t = np.array(o, np.int64)
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; fn = np.cross(b - a, c - a); ar = np.linalg.norm(fn, axis=1); ok = ar > 1e-10; t = t[ok]; fn = fn[ok] / ar[ok][:, None]; ce = (v[t[:, 0]] + v[t[:, 1]] + v[t[:, 2]]) / 3
    if ((fn * grad(ce, h * .4)).sum(1) < 0).mean() > .5: t = t[:, ::-1]; fn = -fn
    q = v[t].reshape(-1, 3); q = q + (np.repeat(ce, 3, 0) - q) * sm; cn = grad(q, h * .35); f3 = np.repeat(fn, 3, 0); bad = (cn * f3).sum(1) < .55; cn[bad] = f3[bad]                # 每一個角：往三角形裡面走一點點再量方向
    V, N, I = [], [], np.zeros(len(t) * 3, np.int64); vi = t.ravel(); od = np.argsort(vi, kind='stable'); i = 0; ca = np.cos(np.radians(20))
    while i < len(od):
        j = i
        while j < len(od) and vi[od[j]] == vi[od[i]]: j += 1
        G = []
        for k in od[i:j]:
            for g in G:
                if g[0] @ cn[k] > ca * np.linalg.norm(g[0]): g[0] = g[0] + cn[k]; g[1].append(k); break
            else: G.append([cn[k].copy(), [k]])
        for g in G: I[g[1]] = len(V); V.append(v[vi[od[i]]]); N.append(g[0] / np.linalg.norm(g[0]))
        i = j
    V, N = np.array(V), np.array(N); I = I.reshape(-1, 3); pp = lambda q: Q(*[(np.abs(q[:, 0]) if sym and c == 0 else q[:, c]).astype(F) for c in range(3)]); u = np.broadcast_to(col(pp(V), V), (len(V),)).astype(np.float64).copy()
    if wear:                                                                    # 稜線磨亮一點
        e = np.clip(1 + ev(V - N * ws) / ws, 0, 1)
        for a, b in ZN:
            m = (u >= a - .005) & (u <= b + .005)
            if m.any() and b - a > .03 and a < .7: u[m] = np.clip(u[m] + e[m] * wear * (b - a) / .40, a, b)
    return V.astype(F), N.astype(F), u.astype(F), I
def raw(m, ao0=1.): V, N, U, I = m[:4]; return V, N, (U[:, 0] if U.ndim == 2 else U), I     # sculpt.py 的平板、圓管 ➜ 同一種格式
def part(name, S, lo, hi, h=.0035, sym=False, D=.22, occ=None, ga=1.15, mn=.05, maxe=.06):  # S ＝ [(距離場, 顏色, 面數, 其他參數)…] 或已經做好的 (V,N,u,I)
    t0 = time.time(); L = []
    for s in S:
        if callable(s[0]): k = dict(s[3]) if len(s) > 3 else {}; m = crisp(s[0], s[1], s[2], lo, hi, k.pop('h', h), k.pop('sym', sym), k.pop('maxe', maxe), **k)
        else: m = raw(s)
        if m is not None: L.append(m)
    o = 0; I = []
    for m in L: I.append(m[3] + o); o += len(m[0])
    V, N, U, I = np.concatenate([m[0] for m in L]), np.concatenate([m[1] for m in L]), np.concatenate([m[2] for m in L]), np.concatenate(I); T = V[I].reshape(-1, 9); T = np.concatenate([T] + [q[0][q[3]].reshape(-1, 9) for q in (occ or [])])
    A = ao(T, V, N, D); A = np.clip(A, 0, 1) ** ga; A = np.where((U > .69) & (U < .75), A * (.50 + .24 * np.clip((U - .70) / .04, 0, 1)), A); A = np.where(U > .89, 1, np.clip(A, mn, 1)); print(' ', name, [len(m[3]) for m in L], '＝', len(I), '面', len(V), '點', round(time.time() - t0, 1), '秒', flush=True)
    return V.astype(F), N.astype(F), np.stack([np.clip(U, 0, 1), A], 1).astype(F), I
def save(nm, i, m): np.savez(os.path.join(TMP, '%s_%d.npz' % (nm, i)), V=m[0], N=m[1], U=m[2], I=m[3])
def load(nm, i): z = np.load(os.path.join(TMP, '%s_%d.npz' % (nm, i))); return z['V'], z['N'], z['U'], z['I']
def run(nm, FN, piv):                                                            # FN ＝ [做第幾塊的函式…]
    only = [int(a) for a in sys.argv[2].split(',')] if len(sys.argv) > 2 else range(len(FN))
    for i in only: save(nm, i, FN[i]())
    Z_ = [('主', .01, .43), ('深', .45, .61), ('金', .64, .66), ('白', .69, .75), ('強', .76, .88), ('光', .89, 1.)]; print('  顏色 ' + '｜'.join('%d %s' % (i, ''.join(n for n, a, b in Z_ if ((load(nm, i)[2][:, 0] > a) & (load(nm, i)[2][:, 0] < b)).any())) for i in range(len(FN)) if os.path.exists(os.path.join(TMP, '%s_%d.npz' % (nm, i)))))
    M = [load(nm, i) for i in range(len(FN)) if os.path.exists(os.path.join(TMP, '%s_%d.npz' % (nm, i)))]; write('w1_' + nm, M); print('  總共', sum(len(m[3]) for m in M), '面')
    p = os.path.join(OUT, 'w1_piv.json'); J = json.load(open(p)) if os.path.exists(p) else {}; J[nm] = piv; open(p, 'w', encoding='utf8').write(json.dumps(J, ensure_ascii=False, separators=(',', ':')).replace('},"', '},\n"') + '\n')

# ===== 平面＋斜角的裝甲（比較俐落）：cx 凸多面體、skin 貼在面上的一片、swp 沿著曲線的刀形（角、翅膀、刀翼）、bar 細條 =====
def cx(L, col, b=.008, sub=.10): return raw(cvx([tuple(q) for q in L], col, b, sub))
def sym(L): return list(L) + [(-x, y, z) for x, y, z in L if abs(x) > 1e-6]
def flip(m): f = np.array([-1, 1, 1], F); return m[0] * f, m[1] * f, m[2], m[3][:, ::-1]
def bo(L): return L + [flip(m) for m in L]
def skin(L, t, col, inn=(0, 0, 0), g=0., d=.007, b=.004, sk=.006, sub=.10):          # L ＝ 立體座標的多邊形（貼在裝甲的面上）；t 凸出來多少、g 先往內縮、d 上面再縮（斜邊）
    L = np.array(L, float); c = L.mean(0); n = sum(np.cross(L[i] - c, L[(i + 1) % len(L)] - c) for i in range(len(L))); n /= np.linalg.norm(n); n = n if n @ (c - np.array(inn, float)) > 0 else -n; U = nrm(L[1] - L[0] - n * (n @ (L[1] - L[0]))); W = np.cross(n, U)
    q = [((x - c) @ U, (x - c) @ W, (x - c) @ n) for x in L]; A = [(u, v) for u, v, _ in q]; A = inset(A, g) if g else A; B = inset(A, d); up = lambda L2, o: [c + U * u + W * v + n * (w + o) for (u, v), (_, _, w) in zip(L2, q)]
    return cx(up(A, -sk) + up(B, t), col, b, sub)
def bar(a, b, w, col, h=None, up=(0, 1, 0), c=.002):                              # 細條（金邊、發光線）：a ➜ b，一半寬 w、一半高 h
    a, b = np.array(a, float), np.array(b, float); d = nrm(b - a); s = nrm(np.cross(d, up)); u = np.cross(s, d); h = h or w; return cx([p + s * x * w + u * y * h for p in (a, b) for x in (-1, 1) for y in (-1, 1)], col, c, .12)
SEC = [(1, 0), (.25, 1), (-.55, .80), (-1, 0), (-.55, -.80), (.25, -1)]
def swp(C, W, T, S, col, n=5, sec=SEC, cap=True):                                 # 中心線 C、一半寬 W、一半厚 T、寬的方向 S；一節一節掃出來，長的方向圓滑、邊是利的
    C, W = np.array(C, float), np.array(W, float); T = np.array(T, float) if hasattr(T, '__len__') else np.full(len(C), T); S = np.array(S, float); S = S if S.ndim == 2 else np.tile(S, (len(C), 1)); X = np.concatenate([C, W[:, None], T[:, None], S], 1); R, _ = curve(X, np.zeros(len(X)), n); R = np.array(R, float); m = len(R); pr = R[:, :3]; tg = np.gradient(pr, axis=0); tg /= np.linalg.norm(tg, axis=1, keepdims=True) + 1e-12
    s = R[:, 5:] - tg * (R[:, 5:] * tg).sum(1)[:, None]; s /= np.linalg.norm(s, axis=1, keepdims=True); u = np.cross(tg, s); w, t = np.maximum(R[:, 3], .0004), np.maximum(R[:, 4], .0004); V, N, K, I = [], [], [], []; k = len(sec)
    G = [[pr[i] + s[i] * sec[j][0] * w[i] + u[i] * sec[j][1] * t[i] for j in range(k)] for i in range(m)]; cc = pr
    for j in range(k):
        b0 = len(V); q = (j + 1) % k
        for i in range(m):
            e = G[i][q] - G[i][j]; a = (G[min(m - 1, i + 1)][j] + G[min(m - 1, i + 1)][q]) - (G[max(0, i - 1)][j] + G[max(0, i - 1)][q]); nn = nrm(np.cross(a, e)); nn = nn if nn @ ((G[i][q] + G[i][j]) / 2 - cc[i]) > 0 else -nn
            V += [G[i][j], G[i][q]]; N += [nn, nn]; K += [i / (m - 1)] * 2
        for i in range(m - 1): a = b0 + i * 2; I += [(a, a + 1, a + 2), (a + 1, a + 3, a + 2)]
    if cap:
        for i, d in ((0, -1), (m - 1, 1)):
            b0 = len(V); V += G[i]; N += [tg[i] * d] * k; K += [i / (m - 1)] * k; I += [(b0, b0 + j, b0 + j + 1) for j in range(1, k - 1)]
    V, N, I = np.array(V), np.array(N), np.array(I); fn = np.cross(V[I[:, 1]] - V[I[:, 0]], V[I[:, 2]] - V[I[:, 0]]); fl = (fn * N[I[:, 0]]).sum(1) < 0; I[fl] = I[fl][:, ::-1]; ok = np.linalg.norm(fn, axis=1) > 1e-10; K = np.array(K); return V.astype(F), N.astype(F), np.array([col(a) for a in K] if callable(col) else np.full(len(V), col), F), I[ok]
def scl(m, k, o=(0, 0, 0)): k = np.array(k, float); o = np.array(o, float); n = m[1] / k; return ((m[0] - o) * k + o).astype(F), (n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12)).astype(F), m[2], m[3]     # 整塊放大（k ＝ 三個方向）
def box8(y, a, d, k, tx=0, tz=0, cx_=0., cz=0.): return [(cx_ + sx * (a - (k if i else 0)), y + sx * a * tx + sz * d * tz, cz + sz * (d - (0 if i else k))) for sx in (-1, 1) for sz in (-1, 1) for i in (0, 1)]     # 一圈切角的方形（高度 y、半寬 a、半深 d、切角 k；tx tz ＝ 斜多少）

def rev(L, col, seg=36, a0=0., a1=2 * np.pi, c=(0, 0, 0), ax='y', cap=1):            # 繞一圈的環（星門、推進環）：L ＝ 剖面 [(半徑, 高度)…]（凸的、一圈）；col 可以是一個數字、或每一邊一個；a0～a1 ＝ 只做一段（兩頭封起來）
    n = len(L); full = abs(a1 - a0 - 2 * np.pi) < 1e-6; A = np.linspace(a0, a1, seg + 1); V, N, U, I = [], [], [], []; ce = np.mean(np.array(L, float), 0); E = {'y': (np.array([0, 0, 1.]), np.array([1., 0, 0]), np.array([0, 1., 0])), 'z': (np.array([1., 0, 0]), np.array([0, 1., 0]), np.array([0, 0, 1.])), 'x': (np.array([0, 0, 1.]), np.array([0, 1., 0]), np.array([1., 0, 0]))}[ax]; ps = lambda r, h, t: E[0] * np.cos(t) * r + E[1] * np.sin(t) * r + E[2] * h; cl = lambda i: col if np.isscalar(col) else col[i]
    for i in range(n):
        p, q = np.array(L[i], float), np.array(L[(i + 1) % n], float); d = q - p; m = np.array([d[1], -d[0]]); m /= np.linalg.norm(m) + 1e-12; m = m if m @ ((p + q) / 2 - ce) > 0 else -m; b = len(V)
        for t in A: nn = ps(m[0], m[1], t); V += [ps(p[0], p[1], t), ps(q[0], q[1], t)]; N += [nn, nn]; U += [cl(i)] * 2
        for k in range(seg): j = b + k * 2; I += [(j, j + 1, j + 2), (j + 2, j + 1, j + 3)]
    if cap and not full:
        for t, g in ((a0, -1), (a1, 1)):
            b = len(V); tn = (E[1] * np.cos(t) - E[0] * np.sin(t)) * g; V += [ps(p[0], p[1], t) for p in L]; N += [tn] * n; U += [cl(0)] * n; I += [(b, b + j, b + j + 1) for j in range(1, n - 1)]
    V, N, I = np.array(V) + np.array(c, float), np.array(N), np.array(I, np.int64); f = np.cross(V[I[:, 1]] - V[I[:, 0]], V[I[:, 2]] - V[I[:, 0]]); bad = (f * N[I[:, 0]]).sum(1) < 0; I[bad] = I[bad][:, ::-1]; ok = np.linalg.norm(f, axis=1) > 1e-12; return V.astype(F), N.astype(F), np.array(U, F), I[ok]
def oct_(r0, r1, h, k): return [(r0 + k, -h), (r1 - k, -h), (r1, -h + k), (r1, h - k), (r1 - k, h), (r0 + k, h), (r0, h - k), (r0, -h + k)]     # 切角的長方形剖面：半徑 r0～r1、一半高 h、切角 k
def turn(m, r=(0, 0, 0), o=(0, 0, 0), s=1.):                                            # 整塊轉（度，先 z 再 y 再 x）、放大、搬到 o
    x, y, z = np.radians(r); X = np.array([[1, 0, 0], [0, np.cos(x), -np.sin(x)], [0, np.sin(x), np.cos(x)]]); Y = np.array([[np.cos(y), 0, np.sin(y)], [0, 1, 0], [-np.sin(y), 0, np.cos(y)]]); Z = np.array([[np.cos(z), -np.sin(z), 0], [np.sin(z), np.cos(z), 0], [0, 0, 1]]); R = X @ Y @ Z; return (m[0] @ R.T * s + np.array(o, float)).astype(F), (m[1] @ R.T).astype(F), m[2], m[3]

def grid(G, col, cu=False, cv=False, flat=None, out=None):                               # 網格面：G[i][j] ＝ 點（i 一排一排、j 一格一格）；cu cv ＝ 那個方向頭尾接起來；法線平滑；out ＝ 朝外的參考點（法線要離開它）
    G = np.array(G, float); m, n = G.shape[:2]; r = lambda A, k, ax, c: np.roll(A, k, ax) if c else np.take(A, np.clip(np.arange(A.shape[ax]) - k, 0, A.shape[ax] - 1), ax); du = r(G, -1, 0, cu) - r(G, 1, 0, cu); dv = r(G, -1, 1, cv) - r(G, 1, 1, cv)
    for ax, D_, o in ((0, du, dv), (1, dv, du)):                                    # 縮成一點的那一排：借隔壁排的方向
        L_ = np.linalg.norm(D_, axis=2) < 1e-9
        if L_.any(): q = r(D_, -1, 1 - ax, 0) + r(D_, 1, 1 - ax, 0); D_[L_] = q[L_]
    N = np.cross(du, dv); N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-12; o = np.array(out if out is not None else G.reshape(-1, 3).mean(0), float); 
    if ((G - o) * N).sum(2).mean() < 0: N = -N
    I = []; M, K = m if cu else m - 1, n if cv else n - 1
    for i in range(M):
        for j in range(K): a, b, c, d = i * n + j, i * n + (j + 1) % n, ((i + 1) % m) * n + j, ((i + 1) % m) * n + (j + 1) % n; I += [(a, b, d), (a, d, c)]
    V, N, I = G.reshape(-1, 3), N.reshape(-1, 3), np.array(I, np.int64); f = np.cross(V[I[:, 1]] - V[I[:, 0]], V[I[:, 2]] - V[I[:, 0]]); fl = (f * (N[I[:, 0]] + N[I[:, 1]] + N[I[:, 2]])).sum(1) < 0; I[fl] = I[fl][:, ::-1]; I = I[np.linalg.norm(f, axis=1) > 1e-11]
    u = np.array(col, float).reshape(-1) if hasattr(col, '__len__') else np.array([col(p) for p in V]) if callable(col) else np.full(len(V), float(col)); return V.astype(F), N.astype(F), u.astype(F), I
def strips(G, cols, cu=True):                                                       # 沿著一條線走的框（邊是利的）：G[i][j]，j ＝ 剖面的每一個點；每一條邊自己一片、可以不同顏色
    G = np.array(G, float); ce = G.mean(1); L = []
    for j in range(G.shape[1] - 1):
        g = grid(G[:, j:j + 2], cols if np.isscalar(cols) else cols[j], cu, False, out=(0, 0, 0)); V, N = g[0], g[1]; k = ((V.reshape(-1, 2, 3).mean(1) - ce) * N.reshape(-1, 2, 3).mean(1)).sum(1).mean()
        L.append((V, N if k > 0 else -N, g[2], g[3] if k > 0 else g[3][:, ::-1]))
    return L
def rpoly(L, r, k=5, sub=.05):                                                       # 圓角多邊形（凸的）➜ 一圈點
    L = [np.array(a, float) for a in L]; n = len(L); ar = sum(L[i][0] * L[(i + 1) % n][1] - L[(i + 1) % n][0] * L[i][1] for i in range(n)); L = L if ar > 0 else L[::-1]; O = []
    for i in range(n):
        a, b, c = L[i - 1], L[i], L[(i + 1) % n]; f = lambda d: np.arctan2(-d[0], d[1]); t0, t1 = f(b - a), f(c - b); t1 += 2 * np.pi if t1 < t0 - 1e-9 else 0; O += [b + r * np.array([np.cos(t), np.sin(t)]) for t in np.linspace(t0, t1, k)]; m = max(1, int(np.linalg.norm(c - b) / sub)); e0, e1 = O[-1], c + r * np.array([np.cos(t1), np.sin(t1)]); O += [e0 + (e1 - e0) * q / m for q in range(1, m)]
    return np.array(O)

# ===== 1 主角：星光騎士（高 1.75；V 形的白色額甲一路往後長成角、大肩甲、細腰、大手甲、大靴子）=====
# 關節（站直的世界座標）：0 骨盆 (0,.90,0)｜1 胸 (0,1.02,0)｜2、3 頭盔 A、B (0,1.44,0)｜4 上臂、5 肩甲 (±.235,1.375,-.01)｜6 手甲＋拳頭 上臂往下 .27 ＝ (±.235,1.105,-.01)
# 7 大腿 (±.105,.86,0)｜8 小腿 (±.105,.44,0)｜9 靴子 (±.105,.06,0)｜10 推進器 (0,1.30,-.13)｜11 羽翼（根 (±.070,1.355,-.195)，往 +x）｜12 劍柄、13 劍身（握的地方 ＝ 原點、往 +y；拳頭的洞在手甲的 (-.004,-.268,0)，方向 ±z）
HP = dict(pelvis=[0, .90, 0], chest=[0, 1.02, 0], helmA=[0, 1.44, 0], helmB=[0, 1.44, 0], arm=[.235, 1.375, -.01], pauldron=[.235, 1.375, -.01], gauntlet=[.235, 1.105, -.01], thigh=[.105, .86, 0], shin=[.105, .44, 0], boot=[.105, .06, 0], pack=[0, 1.30, -.13], feather=[.070, 1.355, -.195], hilt=[.231, .837, -.01], blade=[.231, .837, -.01])
DKJ = SD(.30, .30); EY1 = EY_(.45)                                                      # 關節、軟甲（深色）；發光
def ext(p, L, t, c, dw=0): return cmax(pol(L, p.x, p.y), np.abs(p.z - dw) - t, c)  # 平面上的一片（p 是 fr 的座標）
def h_pelvis():
    core = lambda p: smin(p.ell((0, -.004, -.002), (.120, .076, .092)), p.sph(.080, (.103, -.040, 0)), .035); NV, W1 = MA(.42, .80, -.22, .05), WH(.1, .9, -.2, .08)
    S = [(.142, .040, .070), (.146, .040, -.076), (.196, -.075, -.104), (.226, -.250, -.056), (.224, -.192, .028), (.194, -.062, .090)]; T1 = [(.012, .026, -.098), (.088, .030, -.086), (.112, -.085, -.140), (.096, -.255, -.262), (.038, -.130, -.190)]; inn = (0, .1, 0)
    side = [cx([np.array(q) for q in S] + [np.array(q) - (.014, 0, 0) for q in S], NV, .006), skin(S, .012, W1, (0, -.1, 0), .017, .008), bar((.2145, -.090, -.012), (.2325, -.178, -.020), .0055, EY1, .006, (1, 0, 0))]
    tail = [cx(T1 + [np.array(q) + (0, .004, .013) for q in T1], NV, .005), skin(T1, .010, W1, (0, -.1, .1), .014, .007)]
    cod = [cx(sym([(0, .034, .122), (.050, .030, .102), (.056, -.030, .100), (.020, -.112, .078), (0, -.136, .076), (.040, .010, .050), (.030, -.080, .040)]), NV, .008), skin([(.0, .012, .122), (.034, .008, .112), (.038, -.030, .108), (.0, -.108, .088)], .008, W1, (0, 0, 0), .004, .006)]
    B = [(.036, .076), (.050, .040), (0, -.022), (-.050, .040), (-.036, .076)]; bk = [cx([(a, b, .108) for a, b in B] + [(a * .84, .040 + (b - .040) * .84, .134) for a, b in B], GD, .004), cx([(a * .62, .042 + (b - .042) * .62, .126) for a, b in B] + [(a * .40, .042 + (b - .042) * .42, .143) for a, b in B], EY1, .003)]
    return part('骨盆', [(core, DKJ, 420), cx(box8(.016, .122, .098, .040) + box8(.052, .138, .112, .046) + box8(.088, .116, .092, .038), NV, .006, .12), cx(box8(.046, .1405, .1145, .047) + box8(.060, .1405, .1145, .047), GD, .003, .14)] + bo(side) + bo(tail) + [cod[0], cod[1], flip(cod[1])] + bk, (-.30, -.27, -.22), (.30, .12, .17), .0038, True)
def h_chest():
    Yc = [-.14, -.02, .06, .14, .24, .33, .39]; core = lambda p: smax(limb(p, Yc, [.104, .088, .088, .110, .142, .140, .085], [.084, .068, .068, .080, .098, .088, .062], n=2.3), np.abs(p.y - .125) - .265, .01) + .0030 * np.sin(np.clip(p.y, -.12, .125) * 185) * ss(.135, .10, p.y)
    neck = lambda p: p.cyl((0, .33, -.006), (0, .455, .004), .052, .048, .004); sock = lambda p: p.sph(.070, (.196, .355, -.010)); NV, W1 = MA(.40, .82, .10, .37), WH(.2, 1., .18, .40)
    A, B, C_, D, E_, F0 = (0, .345, .108), (.146, .358, .046), (.176, .288, .070), (0, .262, .160), (.088, .128, .078), (0, .092, .110)
    body = cx(sym([A, B, C_, D, E_, F0, (.138, .372, -.055), (.168, .272, -.098), (.084, .118, -.076), (0, .376, -.066), (0, .255, -.124), (0, .105, -.086), (.186, .262, -.010)]), NV, .011, .09)
    pec = skin([(.066, .336, .092), (.146, .350, .048), (.170, .290, .072), (.140, .240, .096), (.060, .226, .138)], .012, MA(.66, 1., .22, .36), (0, .2, 0), .004, .009, .005); pg = [skin([(.070, .352, .085), (.108, .354, .066), (.052, .208, .143), (.016, .206, .154), (.018, .276, .150)], .017, W1, (0, .2, 0), 0, .006, .004), bar((.110, .350, .078), (.055, .208, .1555), .0042, GD, .005, (0, .2, 1))]; ps = bar((.040, .206, .147), (.140, .232, .0955), .0048, EY1, .005, (0, .2, 1))
    low = skin([(.030, .190, .144), (.128, .214, .092), (.086, .138, .086), (.018, .116, .118)], .010, MA(.70, .98, .10, .24), (0, .2, 0), .006, .007)
    gem = [cx(sym([(0, .300, .146), (.037, .246, .146), (0, .158, .128), (0, .292, .166), (.028, .245, .172), (0, .172, .150)]), GD, .004), cx(sym([(0, .280, .160), (.022, .243, .164), (0, .190, .146), (0, .262, .181), (.012, .243, .183), (0, .212, .172)]), EY1, .003)]
    col = [(.034, .330, .112), (.120, .356, .040), (.118, .366, -.075), (.158, .488, -.098), (.092, .404, .036)]; clr = cx(col + [np.array(q) + (-.013, .002, -.006) for q in col], W1, .005); cg = bar((.0365, .333, .114), (.093, .406, .037), .0045, GD, .0045, (1, 0, 0)); cg2 = bar((.093, .406, .037), (.157, .487, -.096), .0045, GD, .0045, (1, 0, 0))
    ab = lambda i: skin([(-.004, .062 - .056 * i, .083 - .001 * i), (.058 - .004 * i, .064 - .056 * i, .062), (.050 - .004 * i, .034 - .056 * i, .064), (-.004, .010 - .056 * i, .080)], .012, SD(.75, 1., -.07, .07), (0, .03 - .056 * i, 0), 0, .006, .004)
    rib = skin([(.094, .112, .046), (.104, .104, -.020), (.092, .020, -.016), (.082, .034, .042)], .014, NV, (0, .07, 0), 0, .006); bk = skin([(.016, .352, -.088), (.130, .354, -.080), (.158, .276, -.106), (.080, .140, -.094), (.016, .200, -.118)], .012, NV, (0, .25, 0), 0, .008)
    return part('胸', [(core, DKJ, 620, {'maxe': .12}), (neck, SD(.2), 80), (sock, SD(.45), 130), body] + bo([pec] + pg + [ps, low, clr, cg, cg2, ab(0), ab(1), rib, bk]) + gem, (-.27, -.18, -.19), (.27, .50, .21), .0040, True)
def h_helm(B=0):
    NV, W1, DK = MA(.36, .92, .06, .30), WH(.1, 1., .0, .16), SD(.35, .95, .02, .15)
    def shell(p):                                                               # 圓滑的頭殼：前面切出臉、下面切出脖子、後腦往後拉
        q = Q(p.x, p.y - .176 + .06 * np.minimum(p.z + .02, 0), p.z + .036); e = q.ell((0, 0, 0), (.101, .124, .150)); e = smax(e, np.abs(p.x) - .097, .012); jaw_ = -(p.y - .112 - .36 * (p.z + .01)) * .94; e = cmax(e, jaw_, .008); f_ = p.z - .070 - .55 * np.clip(p.y - .165, -.2, .012); return cmax(e, np.where(p.y > .30, -1, f_), .004)
    ridge_ = lambda p: cmax(np.maximum(shell(p) - .010, -.02 - shell(p)), np.abs(p.x) - .020 - .10 * np.clip(-p.z - .05, 0, .1), .008) if 0 else cmax(shell(p) - .009, np.maximum(np.abs(p.x) - .019 + .05 * np.clip(p.z, 0, .1), -(p.y - .19 - .3 * np.clip(-p.z - .1, 0, .2))), .007)
    dome = (shell, NV, 430, {'maxe': .075}); rdg = (ridge_, W1, 170, {'maxe': .09})
    mask = cx(sym([(0, .150, .116), (.068, .152, .064), (.082, .140, .010), (0, .104, .130), (0, .058, .121), (0, .006, .092), (.020, .010, .080), (.056, .050, .046), (.066, .056, -.010), (.050, .098, .086)]), DK, .006, .09)
    chk = skin([(.092, .156, .004), (.082, .148, .058), (.050, .062, .098), (.018, .002, .094), (.034, .008, .062), (.076, .058, -.004)], .013, W1, (0, .1, 0), 0, .006, .004)
    # V 形面罩：黑玻璃＋發光（正面一片、轉到側面一片）
    vf = lambda o, a, b, x0=-.004: [(x0, a, .131 + o), (x0, b, .131 + o), (.080 + o * .6, .054 + b, .079 + o * .8), (.080 + o * .6, .050 + a, .079 + o * .8)]; vs_ = lambda o, a, b: [(.080 + o * .6, .054 + b, .079 + o * .8), (.080 + o * .6, .050 + a, .079 + o * .8), (.102 + o, .070 + a + .004, -.004), (.102 + o, .068 + b, -.004)]
    gl = [cx(vf(0, .108, .160) + vf(-.012, .108, .160), SD(.0), .002), cx(vs_(0, .108, .160) + vs_(-.012, .108, .160), SD(.0), .002)]; ey = [cx(vf(.0045, .118, .150) + vf(-.008, .118, .150), EY1, .002), cx(vs_(.0045, .120, .149) + vs_(-.008, .120, .149), EY1, .002)]
    neck = lambda p: p.cyl((0, .0, 0), (0, .10, 0), .054, .062, .004); jaw = bar((0, .100, .1325), (0, .060, .1235), .0035, GD, .0035, (1, 0, 0)); nape = skin([(-.052, .112, -.150), (.052, .112, -.150), (.066, .052, -.116), (0, .012, -.136), (-.066, .052, -.116)], .014, W1, (0, .12, 0), 0, .007)
    L = [dome, rdg, mask, nape, (neck, SD(.2), 60)] + bo([chk] + gl + ey)
    if not B:
        brow = swp([(0, .170, .140), (.052, .204, .114), (.102, .244, .046), (.150, .296, -.058), (.192, .358, -.160), (.218, .428, -.250)], [.017, .023, .033, .036, .026, .002], [.010, .011, .013, .012, .009, .002], [(0, 1, .25), (.1, 1, .2), (.10, 1, .30), (-.1, 1, .42), (-.2, 1, .5), (-.2, 1, .5)], lambda t: .702 + .038 * t)
        line = swp([(.098, .241, .058), (.149, .294, -.050), (.186, .346, -.140), (.206, .392, -.202)], [.0065, .0075, .006, .002], [.0150, .0135, .0110, .004], [(0, 1, .3), (-.1, 1, .42), (-.2, 1, .5), (-.2, 1, .5)], .945)
        cr = cx([(x, y, z) for x in (-.0065, .0065) for y, z in ((.222, .108), (.318, .036), (.336, -.050), (.300, -.238), (.262, -.150))] + [(0, .326, .042), (0, .346, -.052)], AC_(.0, 1., .2, .34), .004); g = cx(sym([(0, .214, .132), (.017, .190, .130), (0, .160, .136), (0, .208, .148), (.010, .190, .150), (0, .170, .150)]), GD, .003); ear = [tub((.092, .172, -.030), (.112, .175, -.034), .026, .021, GD, 6), tub((.10, .1735, -.032), (.1150, .1755, -.0345), .012, .010, EY1, 6)]
        L += bo([brow, line] + [raw(e) for e in ear]) + [cr, g]
    else:
        tia = swp([(0, .172, .139), (.052, .200, .114), (.096, .226, .046), (.104, .236, -.020)], [.013, .017, .020, .008], [.009, .010, .010, .005], [(0, 1, .25), (.1, 1, .2), (.10, 1, .30), (0, 1, .4)], lambda t: .702 + .038 * t); w = []
        for i, (a, ln_, wd) in enumerate(((.30, .250, .023), (.62, .245, .024), (.96, .190, .021))): d = np.array((.20, np.sin(a), -np.cos(a))); o = np.array((.104, .180 + .008 * i, -.012)); w.append(swp([o + d * ln_ * t + np.array((.045 * t * t, .05 * t * t, 0)) for t in (0, .35, .7, 1)], [wd * .55, wd, wd * .72, .001], [.007, .007, .005, .001], (0, np.cos(a), np.sin(a)), lambda t: .702 + .038 * t))
        ear = [tub((.090, .174, -.006), (.116, .178, -.012), .032, .026, GD, 6), tub((.10, .176, -.008), (.1195, .1785, -.0125), .015, .012, EY1, 6)]; pt = [tub((0, .258, -.100), (0, .296, -.166), .040, .034, GD, 12, 1, .72), tub((0, .27, -.120), (0, .287, -.150), .026, .026, EY1, 10)]
        cr = cx([(x, y, z) for x in (-.0065, .0065) for y, z in ((.222, .108), (.312, .036), (.322, -.050), (.270, -.13))], AC_(.0, 1., .2, .32), .004); L += bo([tia] + w + [raw(e) for e in ear]) + [raw(e) for e in pt] + [cr]
    return part('頭盔 ' + 'AB'[B], L, (-.24, -.04, -.27), (.24, .44, .17), .0034, True)
def h_arm():
    b = lambda p: limb(p, [-.30, -.20, -.12, -.04], [.038, .041, .046, .046], [.040, .044, .050, .048]); core = lambda p: smin(np.maximum(b(p), np.abs(p.y + .145) - .115) + .0024 * np.sin(p.y * 190) * ss(-.19, -.21, p.y), p.sph(.064), .012); NV = MA(.38, .76, -.22, -.06)
    ring = lambda y, a, d, k, tx=0, tz=0: [(sx * (a - (k if i else 0)) + .004, y + sx * a * tx + sz * d * tz, sz * (d - (0 if i else k))) for sx in (-1, 1) for sz in (-1, 1) for i in (0, 1)]
    arm = cx(ring(-.085, .052, .055, .022, .55) + ring(-.140, .058, .062, .024, .3) + ring(-.212, .046, .050, .020), NV, .007); tr = cx(ring(-.200, .0500, .0540, .021) + ring(-.212, .0488, .0528, .021), GD, .002); wp = skin([(.056, -.075, .024), (.056, -.075, -.026), (.060, -.150, -.022), (.052, -.190, 0), (.060, -.150, .020)], .011, WH(.2, .9, -.2, -.06), (0, -.12, 0), 0, .005, .003)
    elb = lambda p: mi(p.sph(.047, (0, -.27, 0)), p.cyl((-.050, -.27, 0), (.050, -.27, 0), .031, None, .005)); cap = lambda p: p.cyl((-.054, -.27, 0), (.054, -.27, 0), .015, None, .004)
    return part('上臂', [(core, DKJ, 260, {'maxe': .12}), arm, tr, wp, (elb, SD(.6), 160), (cap, GD, 60)], (-.08, -.33, -.08), (.09, .08, .08), .0034)
def h_pauldron():
    NV, W1 = MA(.36, .84, -.02, .17), WH(.05, .9, -.12, .10); i0, i1, i2 = (-.060, .048, .072), (-.060, .048, -.092), (-.050, .086, -.008); t1, tp = (.060, .128, -.014), (.232, .180, -.052); f1, f2 = (.016, -.016, .110), (.150, .016, .094); b1, b2 = (.016, -.016, -.124), (.150, .016, -.130); o1, o2 = (.200, .046, -.014), (.166, -.030, -.004)
    top = cx([i0, i1, i2, t1, tp, f1, f2, b1, b2, o1, o2], NV, .011, .09)
    fp = skin([(-.026, .054, .083), (.060, .104, .024), (.190, .140, .004), (.142, .034, .087), (.022, .004, .105)], .010, MA(.66, 1., 0, .15), (.05, 0, 0), .010, .008); bp = skin([(-.026, .054, -.101), (.060, .104, -.050), (.190, .140, -.080), (.142, .034, -.124), (.022, .004, -.118)], .010, MA(.66, 1., 0, .15), (.05, 0, 0), .010, .008)
    sf = bar((.026, .046, .1015), (.146, .084, .0615), .0062, EY1, .006, (0, 1, 0)); sb = bar((.026, .046, -.1205), (.146, .084, -.1135), .0062, EY1, .006, (0, 1, 0))
    ridge = swp([(-.050, .088, -.008), (.060, .134, -.014), (.180, .176, -.038), (.300, .250, -.098)], [.018, .034, .031, .002], [.013, .015, .013, .002], [(0, .1, 1), (0, .1, 1), (.1, .1, 1), (.3, .1, 1)], lambda t: .705 + .035 * t)
    g = [bar(a, b, .0055, GD, .0062) for a, b in ((f1, f2), (f2, o1), (o1, b2), (b2, b1), (i0, f1))]
    l2 = cx([(.030, -.012, .088), (.030, -.012, -.102), (.152, -.006, .080), (.152, -.006, -.108), (.184, .006, -.014), (.074, -.092, .072), (.074, -.092, -.086), (.156, -.118, .046), (.156, -.118, -.062), (.176, -.128, -.008)], W1, .008, .09); g2 = [bar((.074, -.089, .073), (.156, -.115, .047), .0045, GD), bar((.156, -.115, .047), (.176, -.125, -.008), .0045, GD), bar((.176, -.125, -.008), (.156, -.115, -.063), .0045, GD), bar((.156, -.115, -.063), (.074, -.089, -.087), .0045, GD)]
    return part('肩甲', [top, fp, bp, sf, sb, ridge, l2] + g + g2, (0, 0, 0), (1, 1, 1))
def h_gaunt():
    NV, W1 = MA(.36, .84, -.22, .0), WH(.1, 1., -.22, .14); core = lambda p: mi(np.maximum(limb(p, [-.24, -.02], [.038, .043], [.040, .045]), np.abs(p.y + .125) - .110), p.sph(.050))
    R = lambda y, a, d, k, tz=0, cz=-.002: [(.003 + sx * (a - (k if i else 0)), y - tz * sz * (d - (0 if i else k)), cz + sz * (d - (0 if i else k))) for sx in (-1, 1) for sz in (-1, 1) for i in (0, 1)]
    g1 = cx(R(-.030, .054, .060, .022, .62) + R(-.115, .068, .074, .026, .15) + R(-.196, .058, .063, .022), NV, .009, .09); r1 = cx(R(-.196, .0610, .0660, .024) + R(-.212, .0590, .0640, .023), GD, .003)
    O = [(.078, .165, -.102), (.071, .040, -.030), (.066, -.030, .040), (.071, -.112, .060), (.061, -.196, .036), (.061, -.196, -.038), (.071, -.112, -.066), (.071, .020, -.074)]
    sh = cx(O + [np.array(q) + (.016, 0, 0) for q in [(.074, .140, -.092), (.071, .036, -.034), (.068, -.030, .030), (.071, -.110, .048), (.062, -.184, .028), (.062, -.184, -.030), (.071, -.110, -.054), (.071, .020, -.064)]], W1, .006, .09); sl = cx([(x, y, z) for x in (.082, .0905) for y, z in ((.090, -.066), (.040, -.044), (-.060, -.004), (-.135, .012), (-.140, -.010), (-.060, -.022), (.040, -.056))], EY1, .003)
    fin = swp([(.012, -.170, -.062), (.018, -.070, -.086), (.026, .050, -.122), (.034, .185, -.190)], [.012, .024, .022, .001], [.008, .010, .008, .001], (0, .25, -1), lambda t: .705 + .035 * t); gb = [bar((.0665, -.030, .0415), (.0715, -.112, .0615), .004, GD), bar((.0715, -.112, .0615), (.0615, -.194, .0375), .004, GD)]
    hol = lambda p: ln(p.x, p.y + .270, 0 * p.x) - .0168
    fg = lambda p: np.maximum(mi(*[p.at((.006, -.270, z)).box((.044, .043 - .003 * abs(i - 1.2), .0128), .0085) for i, z in enumerate((.049, .0230, -.0030, -.029))]), -hol(p)); pal = lambda p: np.maximum(p.at((0, -.241, .008)).box((.036, .032, .048), .012), -hol(p)); th = lambda p: p.chain([(-.024, -.226, .046), (-.040, -.254, .058), (-.036, -.288, .052)], [.016, .016, .014], 4)[0]
    kn = cx([(.042, -.222, .054), (.042, -.222, -.036), (.056, -.250, .058), (.056, -.250, -.040), (.052, -.292, .052), (.052, -.292, -.034), (.032, -.226, .010), (.062, -.262, .010)], NV, .006); ks = skin([(.0565, -.246, .048), (.0565, -.246, -.030), (.0555, -.280, -.024), (.0555, -.280, .042)], .010, W1, (0, -.26, 0), 0, .005, .003)
    return part('手甲', [(core, DKJ, 160, {'maxe': .12}), g1, r1, sh, sl, fin] + gb + [(fg, SD(.55, 1., -.31, -.23), 420), (pal, SD(.35), 110), (th, SD(.8), 100), kn, ks], (-.10, -.33, -.18), (.13, .12, .12), .0032)
def h_thigh():
    b = lambda p: limb(p, [-.42, -.34, -.22, -.10, 0], [.046, .050, .061, .070, .062], [.050, .054, .067, .078, .066], CZ=[0, .002, .006, .006, 0]); core = lambda p: mi(np.maximum(b(p), np.abs(p.y + .20) - .20), p.sph(.070)); kn = lambda p: mi(p.sph(.053, (0, -.42, 0)), p.cyl((-.056, -.42, 0), (.056, -.42, 0), .036, None, .005)); kc = lambda p: p.cyl((-.060, -.42, 0), (.060, -.42, 0), .017, None, .004); NV, W1 = MA(.36, .80, -.36, -.05), WH(.1, .9, -.34, -.06)
    fr_ = [(-.040, -.072, .076), (.030, -.052, .090), (.086, -.056, .034), (.090, -.076, -.040), (-.046, -.190, .076), (.020, -.180, .098), (.090, -.175, .034), (.088, -.180, -.046), (-.026, -.320, .056), (.016, -.362, .070), (.064, -.320, .034), (.062, -.300, -.030), (.0, -.10, 0), (.0, -.30, .0)]
    cu = cx(fr_, NV, .010, .09); wp = skin([(.034, -.076, .0905), (.082, -.078, .044), (.084, -.180, .044), (.062, -.290, .046), (.026, -.318, .074), (.028, -.180, .098)], .011, W1, (0, -.2, 0), .004, .008); sl = bar((.0935, -.110, -.004), (.0885, -.235, -.004), .0055, EY1, .0055, (1, 0, 0)); gb = [bar(a, b_, .005, GD) for a, b_ in (((-.026, -.318, .0575), (.016, -.360, .0715)), ((.016, -.360, .0715), (.064, -.318, .0355)), ((.064, -.318, .0355), (.062, -.298, -.030)))]
    return part('大腿', [(core, DKJ, 320, {'maxe': .12}), (kn, SD(.6), 170), (kc, GD, 60), cu, wp, sl] + gb, (-.10, -.50, -.11), (.12, .09, .13), .0036)
def h_shin():
    core = lambda p: mi(np.maximum(limb(p, [-.40, -.30, -.14, .0], [.042, .042, .050, .046], [.044, .044, .054, .050]), np.abs(p.y + .19) - .19), p.sph(.054)); an = lambda p: p.sph(.050, (0, -.38, 0)); NV, W1 = MA(.36, .84, -.34, .0), WH(.1, 1., -.34, .02)
    R = lambda y, a, d, k, tz=0, cz=0.: [(sx * (a - (k if i else 0)), y - tz * sz * (d - (0 if i else k)), cz + sz * (d - (0 if i else k))) for sx in (-1, 1) for sz in (-1, 1) for i in (0, 1)]
    g1 = cx(R(-.018, .056, .058, .022, .18) + R(-.120, .072, .080, .028, 0, -.012) + R(-.336, .050, .052, .020), NV, .010, .09); r1 = cx(R(-.322, .0535, .0560, .021) + R(-.338, .0525, .0550, .021), GD, .003)
    fb = cx(sym([(0, -.030, .092), (.040, -.044, .066), (.050, -.130, .066), (0, -.125, .102), (.030, -.290, .052), (0, -.352, .064), (0, -.330, .072), (.020, -.040, .040), (.02, -.30, .03)]), W1, .007, .09); sl = [bar((.018, -.085, .0935), (.013, -.240, .0755), .0045, EY1, .0045, (1, 0, 0))]
    kn = cx(sym([(0, .118, .066), (.040, .062, .064), (.056, .000, .058), (.030, -.050, .080), (0, -.066, .092), (0, .030, .112), (.030, .010, .030), (0, .09, .045)]), NV, .008); kw = skin([(0, .100, .074), (.030, .056, .078), (.034, .008, .088), (0, -.036, .104), (-.034, .008, .088), (-.030, .056, .078)], .014, AC_(.2, 1., -.04, .1), (0, .0, 0), .008, .007)
    fin = swp([(.052, -.225, -.040), (.070, -.120, -.070), (.086, -.010, -.112), (.100, .105, -.172)], [.010, .026, .024, .001], [.008, .010, .008, .001], (.25, .25, -1), lambda t: .705 + .035 * t); ss_ = skin([(.073, -.070, .030), (.073, -.075, -.045), (.071, -.150, -.050), (.060, -.255, -.010), (.066, -.170, .034)], .009, MA(.70, 1., -.26, -.05), (0, -.15, 0), 0, .007); s2 = bar((.0815, -.095, -.004), (.0725, -.200, -.008), .0052, EY1, .005, (1, 0, 0))
    big = [scl(m, (1.12, 1, 1.06)) for m in [g1, r1, fb] + bo(sl)] + [scl(m, (1.08, 1, 1.04)) for m in (kn, kw, fin, ss_, flip(ss_), s2)]
    return part('小腿', [(core, DKJ, 170, {'maxe': .12}), (an, SD(.5), 100)] + big, (-.10, -.45, -.16), (.12, .14, .13), .0036)
def h_boot():
    NV, W1 = MA(.36, .84, -.05, .10), WH(.0, 1., -.05, .08); jn = lambda p: p.sph(.052)
    sole = cx(sym([(.038, -.060, -.098), (.060, -.060, .060), (.056, -.058, .130), (.030, -.050, .190), (0, -.046, .218), (0, -.060, -.106), (.040, -.040, -.102), (.063, -.040, .060), (.059, -.038, .132), (.031, -.031, .194), (0, -.028, .224)]), SD(.35), .005); gl = [bar(a, b, .0042, EY1, .0045) for a, b in (((.039, -.0355, -.096), (.0635, -.0355, .058)), ((.0635, -.0355, .058), (.0595, -.0335, .130)))]
    up = cx(sym([(.036, -.036, -.096), (.058, -.036, .060), (.050, -.034, .125), (.024, -.030, .165), (.046, .040, .048), (.046, .040, -.066), (.026, .016, .098), (0, .026, .100), (0, .046, .060), (0, -.02, -.104), (0, .04, -.074)]), NV, .008, .09)
    toe = cx(sym([(0, -.026, .226), (.032, -.034, .190), (.062, -.036, .120), (.060, -.030, .082), (.030, .014, .094), (0, .028, .094), (0, .012, .150), (0, -.03, .09)]), W1, .007, .09); tg = [bar((0, .0285, .0935), (.030, .0145, .0935), .0042, GD), bar((.030, .0145, .0935), (.0605, -.030, .0815), .0042, GD)]
    R = lambda y, a, d, k, tz=0, cz=0.: [(sx * (a - (k if i else 0)), y + tz * sz * (d - (0 if i else k)), cz + sz * (d - (0 if i else k))) for sx in (-1, 1) for sz in (-1, 1) for i in (0, 1)]
    cf = cx(R(.012, .055, .062, .022) + R(.070, .068, .074, .026, .28), NV, .008, .09); cr = cx(R(.064, .0695, .0755, .027, .28) + R(.076, .0705, .0765, .027, .28), GD, .003); tn = skin([(-.032, .010, .070), (.032, .010, .070), (.038, .072, .084), (0, .112, .094), (-.038, .072, .084)], .012, W1, (0, .02, 0), 0, .007)
    sp = swp([(0, -.022, -.090), (0, .010, -.122), (0, .060, -.158), (0, .125, -.190)], [.016, .026, .020, .001], [.011, .011, .008, .001], (0, .6, 1), lambda t: .705 + .035 * t)
    return part('靴子', [scl(m, (1.24, 1, 1)) for m in [sole, up, toe]] + [scl(m, (1.22, 1.06, 1.12)) for m in (cf, cr, tn)] + [(jn, SD(.5), 90), sp] + [scl(m, (1.24, 1, 1)) for m in bo(gl + tg)], (-.10, -.075, -.20), (.10, .13, .23), .0036)
def h_pack():
    NV, W1 = MA(.36, .82, -.12, .12), WH(.1, 1., -.12, .12); body = cx(sym([(.046, .118, .004), (.092, .062, .004), (.078, -.070, .004), (.034, -.118, .004), (.034, .104, -.050), (.066, .056, -.050), (.056, -.056, -.050), (.024, -.100, -.044)]), NV, .009, .09); sp = cx(sym([(0, .120, -.030), (.022, .098, -.050), (.026, .010, -.054), (0, -.112, -.046), (0, .096, -.080), (0, .010, -.090), (0, -.070, -.070)]), W1, .006); sl = [bar((0, .080, -.0815), (0, .020, -.0925), .0045, EY1, .0045, (1, 0, 0))]
    A, B, C_ = np.array((.070, .066, -.046)), np.array((.070, -.062, -.054)), np.array((.070, -.116, -.057)); d = nrm(B - A)
    pod = raw(tub(A, B, .030, .039, MA(.36, .74, -.1, .05), 8)); hood = skin([(.040, .082, -.070), (.090, .078, -.068), (.114, -.010, -.080), (.100, -.066, -.096), (.054, -.030, -.096)], .010, W1, (.07, 0, -.04), 0, .007); noz = raw(tub(B - d * .004, C_, .031, .042, SD(1.), 14, 1, .80)); rn = raw(tub(B - d * .012, B + d * .005, .043, .043, GD, 14)); fl = raw(tub(B + d * .005, B + d * .026, .024, .026, EY1, 12)); rt = lambda p: p.sph(.027, (.075, .075, -.066)); rg = raw(tub((.055, .069, -.059), (.087, .078, -.070), .035, .031, GD, 12))
    return part('推進器', [body, sp] + sl + bo([pod, hood, noz, rn, fl, rg]) + [(rt, SD(.4), 90)], (-.16, -.19, -.15), (.16, .13, .03), .0034, True)
def h_feather():
    cz = lambda u: -.10 * (u / .75) ** 2; cy_ = lambda u: .055 * (u / .75) ** 2; Mf = lambda u, v, w: (u, v + cy_(u), w + cz(u)); th = lambda u: .0070 * (1 - .62 * u / .75) + .001
    up = [(.02, .020), (.10, .046), (.24, .058), (.40, .056), (.56, .044), (.68, .024), (.75, -.004)]; dn = [(.02, -.020), (.14, -.040), (.30, -.046), (.46, -.038), (.62, -.024), (.75, -.004)]; it = lambda L: (lambda u: float(np.interp(u, [q[0] for q in L], [q[1] for q in L]))); mid = it([(0, -.004), (.14, -.012), (.30, -.014), (.46, -.012), (.62, -.010), (.75, -.004)]); us = [.02, .10, .24, .40, .56, .68, .75]
    def rib(o, i, col, t0):                                                       # 一條長片：外緣薄、中間厚
        V, N, U, I, P_ = [], [], [], [], []
        for u in us: P_.append([np.array(Mf(u, o(u), 0.)), np.array(Mf(u, o(u) * .45 + i(u) * .55, t0(u))), np.array(Mf(u, i(u), t0(u) * .8)), np.array(Mf(u, i(u), -t0(u) * .8)), np.array(Mf(u, o(u) * .45 + i(u) * .55, -t0(u)))])
        for a, b in zip(P_[:-1], P_[1:]):
            m = (sum(a) + sum(b)) / 10
            for j in range(5):
                q = [a[j], a[(j + 1) % 5], b[(j + 1) % 5], b[j]]; n = np.cross(q[1] - q[0], q[2] - q[0]) + np.cross(q[2] - q[0], q[3] - q[0]); n = n / (np.linalg.norm(n) + 1e-12)
                if n @ (sum(q) / 4 - m) < 0: q = q[::-1]; n = -n
                b0 = len(V); V.extend(q); N.extend([n] * 4); U.extend([col(x[0] / .75, j) for x in q]); I.extend([(b0, b0 + 1, b0 + 2), (b0, b0 + 2, b0 + 3)])
        return np.array(V, F), np.array(N, F), np.array(U, F), np.array(I, np.int64)
    w = lambda c: (lambda t, j: c + (.012 if j in (0, 4) else 0) + .022 * t); sp = lambda u: .0050 * (1 - u / .77)
    rt = lambda p: mi(p.cyl((-.004, 0, 0), (.042, 0, 0), .025, .018, .004)); bl = lambda p: p.sph(.021)
    return part('羽翼', [rib(it(up), lambda u: mid(u) + sp(u), w(.704), th), rib(it(dn), lambda u: mid(u) - sp(u), lambda t, j: .30 + .10 * t + (.02 if j in (0, 4) else 0), th), rib(lambda u: mid(u) + sp(u) * 1.15 + .0005, lambda u: mid(u) - sp(u) * 1.15 - .0005, lambda t, j: .945, lambda u: th(u) * .6), (rt, GD, 60), (bl, SD(.4), 40)], (-.04, -.05, -.05), (.06, .05, .05), .0028)
def h_hilt():
    gr = lambda p: p.cyl((0, -.090, 0), (0, .062, 0), .0155, .0150, .002) + .0016 * np.sin(p.y * 330); pm = [raw(tub((0, -.118, 0), (0, -.088, 0), .012, .024, GD, 6)), cx([(a * np.cos(t), y, a * np.sin(t)) for y, a in ((-.114, .010), (-.150, .002), (-.126, .015)) for t in np.arange(4) * np.pi / 2], EY1, .002)]
    core = cx([(sx * x, y, sz * z) for sx in (-1, 1) for sz in (-1, 1) for x, y, z in ((.030, .058, .013), (.040, .092, .019), (.024, .130, .012))], GD, .004); gm = cx([(0, .124, z * .015) for z in (-1, 1)] + [(0, .064, z * .015) for z in (-1, 1)] + [(x * .020, .094, z * .018) for x in (-1, 1) for z in (-1, 1)] + [(0, .094, z * .027) for z in (-1, 1)], EY1, .002)
    wg = swp([(.030, .092, 0), (.074, .098, 0), (.122, .132, 0), (.160, .200, 0)], [.018, .021, .017, .001], [.011, .010, .008, .001], [(0, 1, 0), (-.2, 1, 0), (-.6, 1, 0), (-1, .5, 0)], lambda t: .705 + .035 * t); w2 = swp([(.028, .078, 0), (.068, .070, 0), (.104, .080, 0), (.128, .110, 0)], [.010, .013, .010, .001], [.008, .008, .006, .001], [(0, 1, 0), (0, 1, 0), (-.4, 1, 0), (-1, .8, 0)], .65)
    return part('劍柄', [(gr, SD(.4), 150)] + pm + [core, gm] + bo([wg, w2]), (-.18, -.14, -.05), (.18, .20, .05), .0028)
def h_blade():
    Ys = [.112, .170, .230, .420, .640, .820, .940, 1.05]; Ws = [.024, .038, .052, .043, .050, .047, .032, .0]; Is = [.012, .014, .015, .013, .014, .011, .005, .0]; V, N, U, I = [], [], [], []
    def face(q, u):
        q = [np.array(a, float) for a in q]; n = np.cross(q[1] - q[0], q[2] - q[0]) + (np.cross(q[2] - q[0], q[3] - q[0]) if len(q) > 3 else 0); n = n / (np.linalg.norm(n) + 1e-12)
        if n[2] * (sum(q) / len(q))[2] < 0: q = q[::-1]; u = u[::-1]; n = -n
        b = len(V); V.extend(q); N.extend([n] * len(q)); U.extend(u); I.extend([(b, b + 1, b + 2)] + ([(b, b + 2, b + 3)] if len(q) > 3 else []))
    for y0, y1, w0, w1, i0, i1 in zip(Ys[:-1], Ys[1:], Ws[:-1], Ws[1:], Is[:-1], Is[1:]):
        for s in (-1, 1):
            for z in (-1, 1): t0, t1 = .0100 * z, .0100 * z * (1 if w1 else .05); face([(s * i0, y0, t0), (s * w0, y0, 0), (s * w1, y1, 0), (s * i1, y1, t1)], [.935, .985, .985, .935])
        for z in (-1, 1): t0, t1 = .0100 * z, .0100 * z * (1 if w1 else .05); face([(-i0, y0, t0), (i0, y0, t0), (i1, y1, t1), (-i1, y1, t1)], [.955] * 4)
    return part('劍身', [(np.array(V, F), np.array(N, F), np.array(U, F), np.array(I, np.int64))], (0, 0, 0), (1, 1, 1))
HERO = [h_pelvis, h_chest, lambda: h_helm(0), lambda: h_helm(1), h_arm, h_pauldron, h_gaunt, h_thigh, h_shin, h_boot, h_pack, h_feather, h_hilt, h_blade]

ALL = dict(hero=(HERO, HP))
#@@nova
# ===== 2 夥伴 NOVA（懸浮小機器人，直徑約 .5）=====
# 關節（自己的中心 ＝ 原點）：0 機殼 (0,0,0)｜1 黑玻璃臉 (0,0,0)（uv ＝ 貼圖座標：u 左➜右、v 下➜上；寬高比 1.81：1，畫布 464×256 剛好）｜2 耳翼 (±.214,.050,-.018)｜3 推進環 (0,-.186,0)
NP = dict(shell=[0, 0, 0], face=[0, 0, 0], ear=[.214, .050, -.018], ring=[0, -.186, 0])
NE = np.array((.226, .204, .214)); NF = rpoly([(-.106, .066), (.106, .066), (.146, .004), (.090, -.070), (-.090, -.070), (-.146, .004)], .024, 6, .042)
def nz(x, y, k=0.): a, b, c = NE + k; return c * np.sqrt(np.maximum(1 - (x / a) ** 2 - (y / b) ** 2, 1e-6))
def nn_(p, k=0.): return nrm(np.array(p) / (NE + k) ** 2)
def nova_shell():
    n = len(NF); Pf = [np.array((x, y, nz(x, y))) for x, y in NF]; W1 = lambda p: .70 + .04 * float(ss(-.15, .15, p[1])); al = [np.arccos(np.clip(p[2] / NE[2], -1, 1)) for p in Pf]; be = [np.arctan2(p[1] / NE[1], p[0] / NE[0]) for p in Pf]
    sh = lambda a, b, k=0.: (NE + k) * np.array((np.sin(a) * np.cos(b), np.sin(a) * np.sin(b), np.cos(a))); R = 12; G = [[sh(al[j] + (np.pi - .0005 - al[j]) * (i / R) ** .9, be[j]) for j in range(n)] for i in range(R + 1)]; white = grid(G, W1, False, True, out=(0, 0, 0))
    B = []                                                                                    # 臉的框（主色，外面一條細金邊）
    for j in range(n): t = nrm(Pf[(j + 1) % n] - Pf[j - 1]); q = nn_(Pf[j]); s = np.cross(t, q); p = Pf[j]; B.append([p - s * .010 - q * .022, p - s * .010 + q * .004, p - s * .004 + q * .0095, p + s * .011 + q * .0085, p + s * .0165 + q * .003, p + s * .0165 - q * .008])
    bez = strips(B, [.20, .32, .40, .36, .30])
    m = 40; yt = lambda f: -.080 - .125 * NE[2] * .92 * np.sin(f); ra = lambda y: np.sqrt(max(1 - (y / NE[1]) ** 2, 0)); rr = lambda y: ra(y) * NE[0] + .0055; H = []; Q0 = []
    for i in range(8): H.append([(lambda y, f: (rr(y) * np.cos(f), y, rr(y) * np.sin(f) * NE[2] / NE[0]))(yt(f) + (-.2005 - yt(f)) * (i / 7) ** .72, f) for f in np.arange(m) / m * 2 * np.pi])
    bowl = grid(H, lambda p: .14 + .27 * float(ss(-.20, -.08, p[1])), False, True, out=(0, 0, 0))
    for f in np.arange(m) / m * 2 * np.pi: y = yt(f); d = np.array((np.cos(f), 0, np.sin(f) * NE[2] / NE[0])); r = rr(y); Q0.append([d * (r - .012) + (0, y + .010, 0), d * (r + .0035) + (0, y + .007, 0), d * (r + .0045) + (0, y, 0), d * (r - .004) + (0, y - .006, 0)])
    rim = strips(Q0, .65); st = []                                                           # 頭頂一條主色的帶子（從額頭到尾鰭）
    for a in np.linspace(.92, 2.35, 8): w = float(np.interp(a, [.92, 1.5, 2.35], [.05, .15, .20])); st.append([sh(a, np.pi / 2 - w, -.002), sh(a, np.pi / 2 - w * .86, .0045), sh(a, np.pi / 2, .0055), sh(a, np.pi / 2 + w * .86, .0045), sh(a, np.pi / 2 + w, -.002)])
    top = grid(st, .36, out=(0, 0, 0))
    noz = [raw(tub((0, -.196, 0), (0, -.230, 0), .058, .046, SD(.8), 18, 1, .78)), raw(tub((0, -.204, 0), (0, -.224, 0), .031, .031, EY1, 14)), rev([(.050, -.196), (.0615, -.199), (.0615, -.206), (.050, -.209)], .65, 20)]
    gem = cx(sym([(0, .148, .150), (.022, .122, .166), (0, .098, .184), (0, .146, .176), (.013, .122, .189), (0, .106, .194)]), AC_(.3, 1., .10, .15), .003)
    horn = swp([(.012, .128, .170), (.066, .160, .138), (.116, .204, .060), (.140, .250, -.040), (.146, .292, -.140)], [.010, .017, .020, .015, .001], [.007, .008, .008, .006, .001], [(0, 1, .4), (-.2, 1, .5), (-.4, 1, .5), (-.5, 1, .5), (-.5, 1, .5)], .65, 4)
    hub = [raw(tub((.190, .050, -.018), (.219, .050, -.018), .046, .039, MA(.80), 16)), raw(tub((.214, .050, -.018), (.2225, .050, -.018), .030, .028, GD, 16))]
    lam = bar((.118, -.146, .120), (.166, -.138, .062), .0050, EY1, .005); vent = [bar((.034, y, z), (.092, y + .010, z + .018), .0055, EY1, .006) for y, z in ((.070, -.2035), (.040, -.2115), (.010, -.2150))]
    fin = swp([(0, .152, -.110), (0, .156, -.190), (0, .124, -.256), (0, .064, -.298)], [.020, .034, .026, .001], [.014, .014, .010, .001], [(0, 1, 0), (0, 1, -.4), (0, .6, -1), (0, .2, -1)], lambda t: .30 + .12 * t, 4)
    return part('機殼', [white, bowl, top, gem, fin] + bez + rim + noz + bo([horn, lam] + hub + vent), (0, 0, 0), (1, 1, 1))
def nova_face():
    n, R = len(NF), 6; V, N, U, I = [], [], [], []; W_, H0, H1 = .174, -.0985, .0935; K = NE - .0085; c = np.array((0, -.002))
    for r in range(R + 1):
        for q in NF: x, y = c + (q - c) * .985 * (r / R) ** .85; z = nz(x, y, -.0085); V.append((x, y, z)); N.append(nn_((x, y, z), -.0085)); U.append(((x + W_) / (2 * W_), (y - H0) / (H1 - H0)))
    for r in range(R):
        for i in range(n): j = (i + 1) % n; a, b, c_, d = r * n + i, r * n + j, r * n + n + i, r * n + n + j; I += ([(a, c_, d)] if r == 0 else [(a, c_, d), (a, d, b)])
    V, N, U, I = np.array(V, F), np.array(N, F), np.array(U, F), np.array(I, np.int64); f = np.cross(V[I[:, 1]] - V[I[:, 0]], V[I[:, 2]] - V[I[:, 0]]); fl = (f * N[I[:, 0]]).sum(1) < 0; I[fl] = I[fl][:, ::-1]; print('  臉', len(I), '面 uv', U.min(0), U.max(0)); return V, N, U, I
def nova_ear():
    bl = swp([(-.004, 0, 0), (.052, .028, -.010), (.112, .092, -.030), (.156, .184, -.062), (.166, .282, -.104)], [.022, .046, .052, .038, .001], [.014, .015, .012, .009, .001], [(.5, -.8, .1), (.6, -.75, .1), (.8, -.55, .1), (.95, -.2, .1), (1, .1, .1)], lambda t: .702 + .038 * t)
    inn = swp([(.030, .020, .0), (.066, .046, -.008), (.112, .102, -.026), (.146, .176, -.052)], [.010, .024, .026, .004], [.018, .0185, .0150, .008], [(.5, -.8, .1), (.6, -.75, .1), (.8, -.55, .1), (.95, -.2, .1)], lambda t: .24 + .17 * t); li = swp([(.040, .030, -.002), (.078, .060, -.010), (.118, .118, -.028), (.140, .172, -.048)], [.004, .0065, .0065, .001], [.0205, .0205, .0170, .009], [(.5, -.8, .1), (.6, -.75, .1), (.8, -.55, .1), (.95, -.2, .1)], .945, 3)
    lw = swp([(0, -.006, -.004), (.050, -.012, -.022), (.104, -.036, -.052), (.150, -.084, -.090)], [.014, .024, .020, .001], [.010, .010, .008, .001], [(.1, 1, .1), (.2, 1, .1), (.5, .9, .1), (.7, .8, .1)], lambda t: .22 + .18 * t, 4); ball = lambda p: p.sph(.026); cap = [raw(tub((-.006, 0, 0), (.020, 0, 0), .024, .018, GD, 12)), raw(tub((.012, 0, 0), (.0235, 0, 0), .011, .010, EY1, 8))]
    return part('耳翼', [bl, inn, li, lw, (ball, SD(.4), 60)] + cap, (-.04, -.04, -.04), (.04, .04, .04), .003)
def nova_ring():
    T_ = 2 * np.pi / 3; seg = [rev(oct_(.128, .164, .0145, .005), .715, 9, i * T_ + .16, (i + 1) * T_ - .16) for i in range(3)]; j = [rev(oct_(.124, .168, .0185, .005), .65, 2, i * T_ - .15, i * T_ + .15) for i in range(3)]; gl = [rev([(.139, -.0165), (.153, -.0165), (.153, .0165), (.139, .0165)], .945, 30), rev([(.150, -.0035), (.1662, -.0035), (.1662, .0035), (.150, .0035)], .945, 30)]
    f = [turn(swp([(.160, 0, 0), (.190, .006, 0), (.226, .030, 0)], [.020, .017, .001], [.008, .007, .001], (0, 0, 1), lambda t: .24 + .17 * t, 4), (0, 60 + 120 * i - 90, 0)) for i in range(3)]
    return part('推進環', seg + j + gl + f, (0, 0, 0), (1, 1, 1))
ALL['nova'] = ([nova_shell, nova_face, nova_ear, nova_ring], NP)
#@@nova_

#@@
if __name__ == '__main__': run(sys.argv[1], *ALL[sys.argv[1]])
