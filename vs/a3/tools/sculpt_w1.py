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
# ── w1_bull 水晶蠻牛（站直的世界座標，腳底 y＝0；騎的時候大多從後面看）──
#  0 身體＋鞍 (0,1.15,0) [主深金白強光]｜1 頭＋角 (0,1.44,.86) [主金白光]（零度就是低頭要衝的樣子；rotation.x 正 ＝ 更低）｜6 尾巴 (0,1.48,-1.19) [主金光]（rotation.x 負 ＝ 往上甩）
#  2 前大腿 (±.29,1.12,.60)｜3 前小腿＋蹄 (±.29,.60,.60)｜4 後大腿 (±.29,1.16,-.78)｜5 後小腿＋蹄 (±.29,.62,-.86) [都是主深金白光]（跑：大腿 rotation.x 負 ＝ 往前；小腿 rotation.x 正 ＝ 往後彎）
#  seat (0,1.72,-.12) ＝ 騎的人屁股的位置；前面有一個金色把手（大約 (0,1.80,.05)）
# ── w1_boss 石巨神（上半身；y＝0 ＝ 雲海，下面到 -3.2 藏在雲裡；連拳頭寬約 9.5，露出來高約 8）──
#  0 身體＋背上的水晶 (0,0,0) [主深強光]｜1 頭＋角 (0,4.95,.80) [主深白光]（rotation.x 負 ＝ 抬頭吼）
#  手直直垂下來的樣子：2 上臂＋肩甲 (±3.05,4.65,0)｜3 前臂 (±3.05,2.35,0) ＝ 上臂的 (0,-2.30,0)｜4 拳頭 (±3.05,-.05,0) ＝ 前臂的 (0,-2.40,0) [都是主深光]（另一邊 scale.x＝-1）
#  平常的姿勢：上臂 rotation (-18,0,16)、前臂 (-62,0,-14)；雙手舉高：上臂 (-150,0,26)、前臂 (-50,0,-10)；搥地：上臂 (-62,0,8)、前臂 (-22,0,-6)
#  core (0,3.30,1.95) ＝ 胸口核心的位置（要打的地方）；頭上兩支角的尖端約 (±1.84,7.93,1.78)
# ── w1_bug 裝甲獨角仙（原點 ＝ 身體正中間下面的地面；連大角長 2.34、寬 1.45、背高 .78、角尖高 1.07）──
#  0 身體 (0,0,0) [主深白光]｜1 背甲右半 shell (.0253,.644,-.131) [主白光]（rotation.z 正 ＝ 往上打開，左邊 scale.x＝-1；打開看得到紅色核心）｜2 腳 [主深白]：三個根 legs（+x 那一邊；rotation.y 前後擺、rotation.z 抬）
#  顏色建議（bug、fly 共用）：主 #0c0715➜#46297e（金屬 .65、粗糙 .34）、第二色 #060409➜#211a2e（.6、.45）、鋼（白區）#1f1a2b➜#c4bad8（.9、.24）、強調 #3a0614➜#a01238、發光 #ff1202➜#ff8a44、邊緣光 #ff6a9a（.32）
# ── w1_fly 飛刃魟（原點 ＝ 身體中心；翼展 2.14，連尾巴長 2.55）──
#  0 身體 (0,0,0) [主深白光]｜1 右翼 wing (.1664,.0154,-.0256)（往 +x 長，左邊 scale.x＝-1；rotation.z ±.55 拍都不會露出洞）[主深白光]｜2 尾巴 tail (0,.0154,-.4224)（往 -z 長；rotation.y ±.4 甩）[主深白光]
#  飛的時候身體往鏡頭側一點（rotation.z ＝ 方向 ✕ .42）看得到整片翅膀，比較帥；顏色建議跟 w1_bug 一樣
# ── w1_gate 終點星門（古代遺跡＋科技；寬 8.3、最高點 7.25；中間半徑 2.0 以內是空的，放傳送門的圓片）──
#  0 石座＋兩邊石柱 (0,0,0) ＝ 地面 [主深金強光]（前面的石板只有 .055 高，走上去不會絆到）｜1 圓環 ring (0,2.75,0) [主深金強光]｜2 會轉的內環 inner (0,2.75,0) [深金光]（rotation.z 轉）
#  顏色建議：石頭（主）#171c2b➜#5b6a8e（金屬 .12、粗糙 .78）、第二色 #070910➜#2a3148（.7、.38）、古銅（金）#b9813a（.9、.32）、水晶（強調）#0a2ad8➜#5cc0ff（.25、.12）、發光 #12b4ff➜#c8faff、邊緣光 #8fc4ff（.35）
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
def _mc(f, lo, hi, h, sym):                                                    # 只算表面附近的格子（很快）
    lo = np.array(lo, float).copy(); hi = np.array(hi, float); K = 6
    if sym: lo[0] = 0
    n = [int(np.ceil((hi[c] - lo[c]) / h / K)) for c in range(3)]; ct = [lo[c] + (np.arange(n[c]) + .5) * K * h - .5 * h for c in range(3)]
    X, Y, Z = np.meshgrid(*[a.astype(F) for a in ct], indexing='ij'); ev0 = lambda x, y, z: f(Q(np.abs(x) if sym else x, y, z)).astype(F); c0 = ev0(X.ravel(), Y.ravel(), Z.ravel()).reshape(X.shape); act = np.abs(c0) < K * h * .8661 * 1.7 + h
    D = np.repeat(np.repeat(np.repeat(c0, K, 0), K, 1), K, 2); M = np.repeat(np.repeat(np.repeat(act, K, 0), K, 1), K, 2); ix = np.nonzero(M); D[ix] = ev0(*[(lo[c] + ix[c] * h).astype(F) for c in range(3)]); x0 = lo[0]
    if sym: D = np.concatenate([D[:0:-1], D], 0); x0 = -(D.shape[0] // 2) * h
    if D.min() > 0 or D.max() < 0: print('  空的！'); return None, None, None
    if min(D[0].min(), D[-1].min(), D[:, 0].min(), D[:, -1].min(), D[:, :, 0].min(), D[:, :, -1].min()) < 0: print('  ⚠ 超出範圍')
    v, t, _, _ = measure.marching_cubes(D, 0, spacing=(h, h, h)); v = v + np.array([x0, lo[1], lo[2]]); t = t.astype(np.int32)
    return v, t, ev0
def crisp(f, col, tri, lo, hi, h, sym=False, maxe=.06, wear=.055, ws=.008, agg=4, sm=.16):
    v, t, ev0 = _mc(f, lo, hi, h, sym)
    if v is None: return None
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
def part(name, S, lo, hi, h=.0035, sym=False, D=.22, occ=None, ga=1.15, mn=.05, maxe=.06, cull=0):  # S ＝ [(距離場, 顏色, 面數, 其他參數)…] 或已經做好的 (V,N,u,I)
    t0 = time.time(); L = []
    for s in S:
        if callable(s[0]): k = dict(s[3]) if len(s) > 3 else {}; m = crisp(s[0], s[1], s[2], lo, hi, k.pop('h', h), k.pop('sym', sym), k.pop('maxe', maxe), **k)
        else: m = raw(s)
        if m is not None: L.append(m)
    o = 0; I = []
    for m in L: I.append(m[3] + o); o += len(m[0])
    V, N, U, I = np.concatenate([m[0] for m in L]), np.concatenate([m[1] for m in L]), np.concatenate([m[2] for m in L]), np.concatenate(I); T = V[I].reshape(-1, 9); T = np.concatenate([T] + [q[0][q[3]].reshape(-1, 9) for q in (occ or [])])
    A = ao(T, V, N, D)
    if cull:                                                                        # 三個角、中間、三條邊的中點都一點光都沒有 ＝ 從外面看不到 ➜ 丟掉（發光的不丟）
        c = np.where((A[I] < cull).all(1) & (U[I] < .62).all(1))[0]; v = V[I[c]]; fn = np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0]); fn = (fn / (np.linalg.norm(fn, axis=1, keepdims=True) + 1e-12)).astype(F); bad = np.ones(len(c), bool)
        for w in ((1 / 3, 1 / 3, 1 / 3), (.5, .5, 0), (0, .5, .5), (.5, 0, .5), (.6, .2, .2), (.2, .6, .2), (.2, .2, .6)): bad &= ao(T, (v[:, 0] * w[0] + v[:, 1] * w[1] + v[:, 2] * w[2]).astype(F), fn, D) < cull
        k = np.ones(len(I), bool); k[c[bad]] = 0; I = I[k]; m = np.zeros(len(V), bool); m[I.reshape(-1)] = 1; r = np.cumsum(m) - 1; V, N, U, A = V[m], N[m], U[m], A[m]; I = r[I]
    A = np.clip(A, 0, 1) ** ga; A = np.where((U > .69) & (U < .75), A * (.50 + .24 * np.clip((U - .70) / .04, 0, 1)), A); A = np.where(U > .89, 1, np.clip(A, mn, 1)); print(' ', name, [len(m[3]) for m in L], '＝', len(I), '面', len(V), '點', round(time.time() - t0, 1), '秒', flush=True)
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

def facet(f, col, tri, lo, hi, h, sym=False, jit=.05, agg=5, seed=1):                      # 水晶、石頭：距離場 ➜ 少少的平面，一面一個顏色（亂數深一點淺一點，像寶石）
    v, t, ev0 = _mc(f, lo, hi, h, sym); v, t = fs.simplify(v.astype(F), t, target_reduction=max(0, 1 - tri / len(t)), agg=agg); v = v.astype(np.float64); ev = lambda q: ev0(q[:, 0].astype(F), q[:, 1].astype(F), q[:, 2].astype(F)).astype(np.float64)
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; fn = np.cross(b - a, c - a); ar = np.linalg.norm(fn, axis=1); ok = ar > 1e-9; t = t[ok]; fn = fn[ok] / ar[ok][:, None]; ce = (v[t[:, 0]] + v[t[:, 1]] + v[t[:, 2]]) / 3
    if (ev(ce + fn * h) < ev(ce - fn * h)).mean() > .5: t = t[:, ::-1]; fn = -fn
    q = ce.copy(); q[:, 0] = np.abs(q[:, 0]) if sym else q[:, 0]; pp = Q(*[q[:, i].astype(F) for i in range(3)]); pp.n = fn; u = np.broadcast_to(col(pp, ce), (len(ce),)).astype(np.float64).copy(); r = np.random.RandomState(seed).uniform(-1, 1, len(u))
    for x, y in ZN:
        m = (u >= x - .004) & (u <= y + .004); u[m] = np.clip(u[m] + r[m] * jit * (y - x) / .40, x, y)
    return v[t].reshape(-1, 3).astype(F), np.repeat(fn, 3, 0).astype(F), np.repeat(u, 3).astype(F), np.arange(len(t) * 3).reshape(-1, 3)
def shard(a, b, r, col, n=6, k=.66, jit=.03, seed=3, r0=.55):                                # 一支水晶：a 根、b 尖端、r 粗細
    a, b = np.array(a, float), np.array(b, float); d = nrm(b - a); s = nrm(np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0))); q = np.cross(d, s); R = np.random.RandomState(seed); V, N, U, I = [], [], [], []; L = np.linalg.norm(b - a); an = (np.arange(n) + R.uniform(-.22, .22, n)) / n * 2 * np.pi
    k_ = k + R.uniform(-.07, .07, n); A = [a + (s * np.cos(t) + q * np.sin(t)) * r * r0 for t in an]; B = [a + d * L * k_[i] + (s * np.cos(t) + q * np.sin(t)) * r for i, t in enumerate(an)]; c = (a + b) / 2
    def f3(*p):
        n_ = nrm(np.cross(p[1] - p[0], p[2] - p[0])); m = sum(p) / 3; p = p if n_ @ (m - (a + d * ((m - a) @ d))) > 0 else p[::-1]; n_ = nrm(np.cross(p[1] - p[0], p[2] - p[0])); i = len(V); V.extend(p); N.extend([n_] * 3); U.extend([(col((m - a) @ d / L) if callable(col) else col) + jit * R.uniform(-1, 1)] * 3); I.append((i, i + 1, i + 2))
    for i in range(n): j = (i + 1) % n; f3(A[i], A[j], B[j]); f3(A[i], B[j], B[i]); f3(B[i], B[j], b)
    U = np.array(U, F); z = [(x, y) for x, y in ZN if x - .02 <= U.mean() <= y + .02]; U = np.clip(U, *z[0]) if z else U; return np.array(V, F), np.array(N, F), U, np.array(I, np.int64)
def vein(f, L, w, col=.945, up=.35, sk=.4, h=.004):                                       # 發光的裂縫：L ＝ 折線（大概的位置），貼到距離場 f 的表面上；w 一半寬（可以一節一個）
    q = np.array(L, float); ev = lambda q: f(Q(q[:, 0].astype(F), q[:, 1].astype(F), q[:, 2].astype(F))).astype(float); gr = lambda q: (lambda g: g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9))(np.stack([ev(q + np.eye(3)[c] * h) - ev(q - np.eye(3)[c] * h) for c in range(3)], 1))
    for _ in range(12): q = q - gr(q) * ev(q)[:, None] * .8
    n = gr(q); w = np.full(len(q), w) if np.isscalar(w) else np.array(w, float); t = np.gradient(q, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); s = np.cross(t, n); s /= np.linalg.norm(s, axis=1, keepdims=True); W_ = w[:, None]; G = np.stack([q - s * W_ - n * W_ * sk, q + n * W_ * up, q + s * W_ - n * W_ * sk], 1); m = []
    for j in range(2): g = grid(G[:, j:j + 2], col, False, False, out=(0, 0, 0)); fl = ((g[1].reshape(-1, 2, 3).mean(1)) * n).sum(1).mean() < 0; m.append((g[0], -g[1] if fl else g[1], g[2], g[3][:, ::-1] if fl else g[3]))
    return m

def proj(f, q, h=.004):                                                               # 把點貼到距離場 f 的表面上 ➜ (點, 法線)
    q = np.array(q, float).reshape(-1, 3); ev = lambda q: f(Q(q[:, 0].astype(F), q[:, 1].astype(F), q[:, 2].astype(F))).astype(float); gr = lambda q: (lambda g: g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9))(np.stack([ev(q + np.eye(3)[c] * h) - ev(q - np.eye(3)[c] * h) for c in range(3)], 1))
    for _ in range(12): q = q - gr(q) * ev(q)[:, None] * .8
    return q, gr(q)
def stud(f, p, w, h, d, col, up=(0, 1, 0), b=.003, back=.02, k=.30):                       # 貼在表面上的菱形寶石：w h 一半寬高、d 凸出來多少
    q, n = proj(f, p); q, n = q[0], n[0]; s = nrm(np.cross(up, n)); u = np.cross(n, s); return cx([q + s * a * w + u * c * h + n * e for a, c in ((1, 0), (-1, 0), (0, 1), (0, -1)) for e in (-back, d * .25)] + [q + n * d + u * h * k, q + n * d - u * h * k, q + n * d * .98 + s * w * k, q + n * d * .98 - s * w * k], col, b, .2)

# ===== 岩石裝甲：把一個形狀切成一塊一塊有稜有角的石板（每一塊 ＝ 好幾個平面圍起來的凸多面體＋斜角），中間的縫露出裡面的熔岩 =====
def rk(m, am=.10, seed=1):                                                           # 每一個面自己深一點淺一點（鑿出來的石頭）
    k = np.unique(np.round(m[1], 2), axis=0, return_inverse=True)[1].reshape(-1); r = np.random.RandomState(seed).uniform(-1, 1, k.max() + 1); u = m[2].copy()
    for x, y in ZN: q = (m[2] >= x - .004) & (m[2] <= y + .004); u[q] = np.clip(m[2][q] + r[k[q]] * am * (y - x), x, y)
    return m[0], m[1], u, m[3]
def rocks(f, S, t, gap, col, b=.05, sub=.9, seed=1, K=4, spread=.60, tilt=.09, lim=1.25, hi=.10, mir=True, am=.10, cut=None, fill=0, ex=None):
    # f 形狀（距離場）；S ＝ [(x,y,z,大小)…]（mir ＝ 另一邊也做）；t 石板多厚；gap 縫多寬（可以是 函式(位置)）；hi ＝ 每一塊高低差；cut ＝ 藏在裡面多深的面丟掉
    from scipy.optimize import linprog; from scipy.spatial import HalfspaceIntersection
    R = np.random.RandomState(seed); fa = (lambda p: f(Q(np.abs(p.x), p.y, p.z))) if mir else f; L = [tuple(s) for s in S] + ([(-s[0],) + tuple(s[1:]) for s in S if abs(s[0]) > 1e-6] if mir else []); q, n = proj(fa, [s[:3] for s in L], .02); r = np.array([s[3] for s in L]); M = []
    if fill:                                                                        # 沒有石板蓋到的地方自動補（fill ＝ 補的石板多大；ex ＝ 不要補的地方）
        lo, hi_ = q.min(0) - .3, q.max(0) + .3; w = R.uniform(lo, hi_, (2600, 3)); w, wn = proj(fa, w, .02); ok = np.abs(fa(Q(w[:, 0].astype(F), w[:, 1].astype(F), w[:, 2].astype(F)))) < .03; w, wn = w[ok], wn[ok]
        for a_, b_ in zip(w, wn):
            if (a_ < lo).any() or (a_ > hi_).any() or (ex and ex(a_)) or (mir and a_[0] < 0): continue
            z = [(a_, b_)] + ([(a_ * (-1, 1, 1), b_ * (-1, 1, 1))] if mir and a_[0] > fill * .4 else []); z = z if len(z) > 1 or not mir else [(a_ * (0, 1, 1), b_)]
            if (np.linalg.norm(q - z[0][0], axis=1) / (r + fill * .55)).min() > 1.: q = np.array(list(q) + [e[0] for e in z]); n = np.array(list(n) + [e[1] for e in z]); r = np.append(r, [fill] * len(z))
    for i in range(len(q)):
        H = []; s = nrm(np.cross(n[i], (0, 1, 0) if abs(n[i][1]) < .9 else (0, 0, 1))); c = np.cross(n[i], s); o = R.uniform(0, hi) * r[i]
        for j in range(len(q)):
            d = q[j] - q[i]; l = np.linalg.norm(d)
            if j == i or l > 3.2 * max(r[i], r[j]) + .2: continue
            u = d / l; w = l / 2 + (r[i] ** 2 - r[j] ** 2) / (2 * l); g = gap((q[i] + q[j]) / 2) if callable(gap) else gap; H.append(np.append(u, -(u @ q[i] + w - g / 2)))
        for a in np.arange(7) / 7 * 2 * np.pi + R.uniform(0, 1): d = s * np.cos(a) + c * np.sin(a); H.append(np.append(d, -(d @ q[i] + r[i] * lim * R.uniform(.85, 1.1))))
        H.append(np.append(nrm(n[i] + R.normal(0, tilt * .5, 3)), 0)); H[-1][3] = -(H[-1][:3] @ (q[i] + n[i] * o)); A = np.arange(K) / K * 2 * np.pi + R.uniform(0, 6); pp, nn = proj(fa, [q[i] + (s * np.cos(a) + c * np.sin(a)) * r[i] * spread for a in A], .02)
        for x, m in zip(pp, nn): m = nrm(m + R.normal(0, tilt, 3)); H.append(np.append(m, -(m @ (x + m * o))))
        H.append(np.append(-n[i], n[i] @ q[i] - t)); H = np.array(H); z = linprog([0, 0, 0, -1], np.c_[H[:, :3], np.ones(len(H))], -H[:, 3], bounds=[(None, None)] * 3 + [(0, None)])
        if z.status or z.x[3] < .04: continue
        dr = R.uniform(-.10, .10); m = cx(HalfspaceIntersection(H, z.x[:3]).intersections, lambda p, v: np.clip(col(p, v) + dr * am * 4, .02, .42), min(b, z.x[3] * .45), sub); m = rk(m, am, seed * 97 + i)
        if cut: e = fa(Q(m[0][:, 0], m[0][:, 1], m[0][:, 2])); m = (m[0], m[1], m[2], m[3][~(e[m[3]] < -cut).all(1)])
        M.append(m)
    return M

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

#@@bull
# ===== 5 水晶蠻牛（肩高 1.9、長 2.7；可以騎，常常從後面看：角要張得開、屁股和鞍要好看）=====
# 關節（站直的世界座標）：0 身體 (0,1.15,0)｜1 頭＋角 (0,1.44,.86)｜2 前大腿 (±.29,1.12,.60)｜3 前小腿＋蹄 (±.29,.60,.60)｜4 後大腿 (±.29,1.16,-.78)｜5 後小腿＋蹄 (±.29,.62,-.86)｜6 尾巴 (0,1.48,-1.19)｜seat ＝ 騎的人屁股坐的地方
BP = dict(body=[0, 1.15, 0], head=[0, 1.44, .86], legF=[.29, 1.12, .60], shinF=[.29, .60, .60], legH=[.29, 1.16, -.78], shinH=[.29, .62, -.86], tail=[0, 1.48, -1.19], seat=[0, 1.72, -.12])
def bu_body(p):                                                                      # 世界座標 y 減 1.15
    d = p.ell((0, .02, -.78), (.37, .42, .44)); d = smin(d, p.ell((0, .0, -.14), (.37, .40, .76)), .14); d = smin(d, p.ell((0, .05, .48), (.50, .60, .47)), .18); d = smin(d, p.ell((0, .44, .38), (.31, .34, .50), -.10), .16); d = smin(d, p.cone((0, .29, .60), (0, .27, .98), .39, .30)[0], .12); d = smin(d, p.cone((0, .02, .92), (0, -.34, .74), .15, .12)[0], .12); d = smin(d, p.ell((.29, .02, .56), (.25, .40, .31)), .08); return smin(d, p.ell((.25, .02, -.78), (.22, .36, .34)), .08)
def _top(z):
    y = np.linspace(.2, 1.0, 400); return y[np.argmax(bu_body(Q(0 * y, y, 0 * y + z)) > 0)]
def bull_body():
    C_ = lambda p, v: MA(.18, .92, -.45, .62)(p, v) + .05 * np.clip(getattr(p, 'n', np.zeros((1, 3)))[:, 1], -.6, 1); S = [facet(bu_body, C_, 1150, (-.62, -.62, -1.40), (.62, .84, 1.14), .030, True, .075)]
    SH = [((0, .66, .52), (0, 1.02, .16), .105, 1), ((0, .62, .22), (0, .94, -.12), .085, 1), ((.12, .62, .42), (.27, .92, .12), .080, 1), ((.17, .56, .16), (.33, .78, -.10), .062, 0), ((0, .60, .80), (0, .90, .56), .085, 0), ((.15, .54, .70), (.33, .80, .44), .070, 0), ((.26, .44, .52), (.50, .66, .26), .070, 1), ((.30, .36, .28), (.52, .50, .04), .052, 0), ((0, .36, -.60), (0, .62, -.80), .058, 1), ((0, .36, -.80), (0, .58, -1.00), .050, 0), ((0, .30, -.98), (0, .47, -1.17), .040, 1)]
    for i, (a, b, r, g) in enumerate(SH): m = shard(a, b, r, (lambda t: .905 + .08 * t) if g else (lambda t: .30 + .12 * t), 6, .60, .012 if g else .05, i + 5); S += [m] if a[0] == 0 else bo([m])
    V_ = [[(.36, .16, -.50), (.40, .04, -.58), (.40, -.08, -.50), (.40, -.22, -.58)], [(.44, .34, .52), (.52, .16, .60), (.50, .02, .52), (.52, -.16, .62), (.46, -.32, .56)]]
    for L in V_: S += bo(vein(bu_body, L, [.006] + [.016] * (len(L) - 2) + [.005]))
    # 鞍：深色墊＋白色坐墊＋金邊；兩邊掛布（強調色）＋肚帶
    sad = lambda t, y0, z0, z1: (lambda p: np.maximum(np.maximum(np.maximum(bu_body(p) - t, -bu_body(p) - .01), y0 - p.y), np.abs(p.z - (z0 + z1) / 2) - (z1 - z0) / 2))
    bl = lambda p: cmax(cmax(bu_body(p) - .030, -bu_body(p) - .01, 0), np.maximum(-.06 - p.y - .22 * np.abs(p.z + .13), np.abs(p.z + .13) - .315), .012); bg = lambda p: cmax(cmax(bu_body(p) - .038, -bu_body(p) - .01, 0), np.maximum(np.maximum(np.abs(np.maximum(-.06 - p.y - .22 * np.abs(p.z + .13), np.abs(p.z + .13) - .315) + .022) - .013, -.2 - p.y), -p.y - .30), .004)
    seat = lambda p: smin(p.ell((0, .440, -.13), (.205, .075, .285)), p.ell((.12, .400, -.12), (.115, .075, .20), 0, 0, -.5), .04)
    ca = lambda k, z, c, d: cx([(x * k, .455 + (y - .455) * k, z_ + z + dz) for x, y, z_ in ((-.150, .400, -.385), (.150, .400, -.385), (.215, .520, -.430), (.150, .645, -.480), (0, .690, -.500), (-.150, .645, -.480), (-.215, .520, -.430)) for dz in (0, d)], c, .008, .16)
    S += [ca(1., 0, GD, .040), ca(.86, -.012, WH(.1, 1., .42, .66), .064), cx(sym([(0, .600, -.532), (.040, .560, -.512), (0, .505, -.480), (0, .60, -.47), (.03, .56, -.46), (0, .51, -.44)]), EY1, .003)] + bo([bar((.060, .475, -.472), (.130, .560, -.502), .011, EY1, .010, (0, .3, -1))])
    S += [turn(rev(oct_(.070, .108, .019, .007), .65, 12, -.12, np.pi + .12, ax='z'), (-24, 0, 0), (0, float(_top(.045)) + .030, .045))]
    bt = lambda p: cmax(np.maximum(bu_body(p) - .022, -bu_body(p) - .01), np.abs(p.z + .12) - .045, .006); S += [(bl, AC_(.05, .85, -.1, .35), 420, {'maxe': .2}), (bg, GD, 460, {'maxe': .3}), (seat, SD(.35, 1., .40, .54), 300, {'maxe': .16}), (bt, SD(.5), 330, {'maxe': .2})]
    # 屁股兩邊各一片尖尖的白甲＋金邊＋發光的線；胸口一顆大水晶（金框）
    HP_ = [(-.27, .22), (-.50, .335), (-.80, .29), (-.79, .11), (-.55, -.10), (-.33, .02)]; hq = lambda p, k=0.: pol(HP_, p.x * .63 + p.z * .75, p.y + .10 * p.x) + k; sd = lambda p: -(p.x * .75 - p.z * .63) + .45
    S += [(lambda p: cmax(cmax(bu_body(p) - .042, -bu_body(p) - .01, 0), np.maximum(hq(p, .010), sd(p)), .012), WH(.1, 1., -.05, .40), 240, {'maxe': .2}), (lambda p: cmax(cmax(bu_body(p) - .050, -bu_body(p) - .005, 0), np.maximum(np.abs(hq(p)) - .014, sd(p)), .003), GD, 320, {'maxe': .3})]
    S += bo([stud(lambda p: bu_body(p) - .042, (.33, .13, -.90), .050, .105, .050, EY1, (.25, 1, .2))])
    cg_ = lambda k, z, d: [(0, .22 * k - .02, 1.06 + z - .0), (.115 * k, .05 * k - .02, 1.03 + z), (0, -.22 * k - .02, .95 + z), (0, .16 * k - .02, 1.06 + d + z), (.055 * k, .03 * k - .02, 1.06 + d + z), (0, -.12 * k - .02, 1.02 + d + z)]
    S += [cx(sym(cg_(1.32, -.02, .030)), GD, .006), cx(sym(cg_(1., .0, .075)), EY1, .004)]
    return part('身體', S, (-.62, -.62, -1.40), (.62, .84, 1.14), .0105, True, .6)
def bull_head():
    f = lambda p: smin(smin(smin(p.ell((0, .03, .14), (.225, .235, .27)), p.cone((0, -.02, .24), (0, -.155, .50), .195, .150)[0], .07), p.ell((0, -.185, .535), (.172, .125, .115)), .05), p.cone((0, -.06, -.16), (0, .0, .10), .29, .22)[0], .08); br = lambda p: p.ell((.130, .115, .295), (.085, .050, .12), 0, .35, -.42)
    g = lambda p: smin(f(p), br(p), .03); C_ = lambda p, v: MA(.22, .92, -.30, .26)(p, v); S = [facet(g, C_, 560, (-.34, -.42, -.42), (.34, .34, .78), .017, True, .07)]
    H = swp([(.13, .165, .13), (.30, .215, .08), (.50, .250, .10), (.68, .375, .22), (.735, .575, .42), (.690, .780, .60)], [.088, .090, .080, .064, .042, .001], [.088, .088, .078, .062, .040, .001], [(0, 1, 0), (0, 1, 0), (-.3, 1, 0), (-.8, .6, 0), (-1, .1, .2), (-1, .1, .2)], lambda t: .702 + .038 * t, 5, [(np.cos(a), np.sin(a)) for a in np.arange(6) * np.pi / 3])
    tip = swp([(.700, .425, .275), (.738, .590, .432), (.716, .700, .535), (.688, .800, .618)], [.060, .046, .026, .001], [.060, .046, .026, .001], [(-.8, .6, 0), (-1, .1, .2), (-1, .1, .2), (-1, .1, .2)], lambda t: .91 + .08 * t, 4, [(np.cos(a), np.sin(a)) for a in np.arange(6) * np.pi / 3])
    rg = [turn(rev(oct_(.075, r, .020, .006), .65, 14), (0, 0, 90)) for r in (.104,)]; ring1 = (rg[0][0] * .98 + np.array((.215, .193, .104), F), rg[0][1], rg[0][2], rg[0][3])
    ear = cx([(.17, .10, .02), (.20, .14, -.04), (.40, .06, -.12), (.30, .11, -.02), (.29, .04, -.03), (.36, .09, -.14)], MA(.75), .008)
    # 額頭的白甲（V 形）＋寶石＋金邊
    pl = lambda p: cmax(cmax(g(p) - .026, -g(p) - .01, 0), np.maximum(pol([(0, .30), (.105, .27), (.095, .06), (.052, -.10), (0, -.17)], p.x, p.y), -p.z + .1), .010); pg = lambda p: cmax(cmax(g(p) - .034, -g(p) - .01, 0), np.maximum(np.abs(pol([(0, .30), (.105, .27), (.095, .06), (.052, -.10), (0, -.17)], np.abs(p.x), p.y) + .004) - .008, -p.z + .1), .003)
    gem = cx(sym([(0, .165, .385), (.036, .085, .425), (0, .0, .470), (0, .09, .468), (.018, .085, .455)]), EY1, .003); eye = [cx([(.188, .098, .285), (.128, .040, .425), (.140, .005, .425), (.200, .038, .305), (.196, .050, .375)], EY1, .004)]
    nos = [cx([(.055, -.155, .655), (.105, -.135, .625), (.115, -.185, .625), (.066, -.200, .655), (.09, -.17, .58)], EY_(.1), .003)]; nr = turn(rev(oct_(.060, .080, .011, .004), .65, 16), (72, 0, 0), (0, -.285, .640)); jaw = lambda p: smin(p.cone((0, -.17, .12), (0, -.290, .46), .155, .105)[0], p.ell((0, -.300, .49), (.115, .062, .10)), .04)
    S += bo([H, tip, ring1, ear] + eye + nos) + [(pl, WH(.1, 1., -.1, .3), 240, {'maxe': .3}), (pg, GD, 300, {'maxe': .4}), gem, nr, facet(jaw, MA(.12, .45, -.32, -.1), 150, (-.26, -.42, -.1), (.26, .02, .70), .015, True, .06)]
    m = [shard((0, .20, .02), (0, .46, -.20), .070, lambda t: .905 + .08 * t, 6, .6, .012, 41), shard((.10, .17, -.02), (.20, .36, -.22), .055, lambda t: .30 + .12 * t, 6, .6, .05, 42)]
    bd = [shard((0, -.30, .40), (0, -.56, .30), .050, lambda t: .905 + .08 * t, 6, .4, .012, 44), shard((.07, -.28, .34), (.10, -.48, .22), .040, lambda t: .30 + .12 * t, 6, .4, .05, 45)]
    return turn(part('頭', S + [m[0], bd[0]] + bo([m[1], bd[1]]), (-.36, -.44, -.48), (.36, .36, .80), .0065, True, .4), (12, 0, 0))
def bull_leg(fr=1):
    if fr: f = lambda p: smin(p.ell((0, -.04, 0), (.170, .27, .23)), limb(p, [-.54, -.44, -.28, -.05], [.108, .114, .148, .168], [.114, .124, .162, .200]), .06); K, z = -.52, 0.
    else: f = lambda p: smin(p.ell((.01, -.06, .01), (.175, .32, .29)), p.cone((0, -.12, .02), (0, -.52, -.075), .195, .118)[0], .08); K, z = -.54, -.08
    kn = lambda p: p.sph(.118, (0, K, z)); pl = [cx([(.150, .10, -.10 + z * .3), (.160, .12, .06), (.205, -.06, .14), (.212, -.10, -.09), (.182, -.34, .05), (.184, -.34, -.05 + z * .5), (.10, 0, .16), (.10, 0, -.14), (.09, -.30, .10), (.09, -.30, -.09)], MA(.55, 1., -.3, .1), .012, .16)]; w = skin([(.186, .06, -.05), (.190, .06, .05), (.214, -.08, .085), (.198, -.26, .02), (.214, -.09, -.055)], .012, WH(.1, 1., -.25, .06), (0, -.1, 0), .004, .010, .005); g = [bar((.224, .015, .01), (.230, -.170, .012), .012, EY1, .008, (1, 0, 0))]
    kp = cx([(-.06, K + .10, z + .100), (.06, K + .10, z + .100), (.080, K, z + .125), (-.080, K, z + .125), (0, K - .12, z + .115), (0, K + .01, z + .165), (0, K + .04, z)], GD, .008)
    return part('前大腿' if fr else '後大腿', [facet(f, lambda p, v: MA(.24, .78, -.5, .1)(p, v), 300, (-.24, -.68, -.34), (.24, .32, .34), .016, False, .07), (kn, SD(.6), 120, {'maxe': .2}), w, kp] + pl + g, (-.24, -.68, -.34), (.24, .32, .34), .008, False, .4)
def bull_shin(fr=1):
    z = .0 if fr else .05; G = -.60 if fr else -.62; cz = lambda a, b: a + (b - a)
    f = lambda p: limb(p, [G + .10, G + .18, -.26, -.10, .02], [.104, .092, .084, .102, .108], [.110, .100, .092, .110, .114], CZ=[z, z, z * .7, z * .3, 0]); H = lambda y, r, dz=0: [(r * np.cos(t), y, z + dz + r * 1.12 * np.sin(t)) for t in np.arange(8) * np.pi / 4 + np.pi / 8]
    hoof = cx(H(G, .180, .022) + H(G + .035, .177, .020) + H(G + .150, .124, 0), SD(.35, .9, G, G + .14), .008, .2); rim = cx(H(G + .140, .134) + H(G + .170, .127), GD, .005, .3); gl = cx(H(G + .013, .1838, .022) + H(G + .030, .1825, .022), EY1, .002, .3)
    fl = [shard((.04 * i, G + .20, z - .075), (.105 * i, G + .33, z - .245), .042, (lambda t: .905 + .08 * t) if i == 0 else (lambda t: .30 + .12 * t), 5, .5, .02, 60 + i) for i in (-1, 0, 1)]; sp = skin([(-.056, -.05, .112), (.056, -.05, .112), (.064, -.20, .102 + z * .4), (0, -.38, .094 + z), (-.064, -.20, .102 + z * .4)], .022, WH(.1, 1., -.35, -.05), (0, -.2, -.2), .002, .010, .005)
    return part('前小腿' if fr else '後小腿', [facet(f, lambda p, v: MA(.18, .62, G, .0)(p, v), 170, (-.17, G, -.20), (.17, .06, .24), .011, False, .07), hoof, rim, gl, sp] + fl, (0, 0, 0), (1, 1, 1), .005, False, .35)
def bull_tail():
    S = [swp([(0, -.01, .03), (0, .02, -.09), (0, -.14, -.20), (0, -.36, -.23), (0, -.56, -.20)], [.052, .044, .036, .030, .034], [.052, .044, .036, .030, .034], (1, 0, 0), lambda t: .22 + .16 * t, 4, [(np.cos(a), np.sin(a)) for a in np.arange(6) * np.pi / 3]), turn(rev(oct_(.030, .058, .018, .006), .65, 12), (8, 0, 0), (0, -.545, -.202))]
    for i, (a, b, r, g) in enumerate([((0, -.56, -.20), (0, -.92, -.20), .070, 1), ((.02, -.56, -.20), (.12, -.82, -.17), .046, 0), ((-.02, -.56, -.20), (-.12, -.82, -.17), .046, 0), ((0, -.56, -.22), (0, -.80, -.34), .046, 0)]): S.append(shard(a, b, r, (lambda t: .905 + .08 * t) if g else (lambda t: .30 + .12 * t), 6, .45, .02, 80 + i))
    return part('尾巴', S, (0, 0, 0), (1, 1, 1), .005, False, .3)
ALL['bull'] = ([bull_body, bull_head, lambda: bull_leg(1), lambda: bull_shin(1), lambda: bull_leg(0), lambda: bull_shin(0), bull_tail], BP)
#@@bull_

#@@bug
# ===== 3 裝甲獨角仙（像戰車：扁、寬、尖角往前；背上的甲板一片疊一片，邊像刀、往後拉成尖刺）=====
# 原點 ＝ 身體正下方的地面。關節：0 身體 (0,0,0)｜1 背甲右半 (.022,.560,.060)（rotation.z 正 ＝ 往上打開，裡面是紅色的能量核心）｜2 腳：三個根 legs（往 +x 長；rotation.y 前後擺、rotation.z 抬）
GP = dict(body=[0, 0, 0], shell=[.022, .560, .060], legs=[[.290, .262, .255], [.325, .262, -.060], [.300, .262, -.375]])
HX = [(1, 0), (.30, 1), (-.30, 1), (-1, 0), (-.30, -1), (.30, -1)]                  # 刀的剖面：兩邊都是利的
ST = lambda a, b: (lambda t: .70 + .04 * (a + (b - a) * t))                          # 鋼：根部暗、尖端亮
def bug_body():
    rc = lambda L, c, b=.008, s=1, a=.10: rk(cx(L, c, b, .34), a, s); bl = lambda C, W, T, S, c, n=2, s=1, a=.12: rk(swp(C, W, T, S, c, n, HX), a, s)
    # 底盤：船形底＋兩側往外的護欄
    S = [cx(sym([(0, .130, .40), (.17, .140, .37), (.30, .235, .34), (.335, .250, -.40), (.200, .150, -.54), (0, .140, -.58), (.285, .400, .20), (.300, .420, -.40), (.170, .350, -.70), (0, .380, -.72), (0, .430, .20)]), SD(.0, .6, .12, .42), 0, .5)]
    S += bo([cx([(.30, .275, .15), (.30, .330, .15), (.43, .300, .10), (.445, .280, -.02), (.445, .280, -.36), (.40, .300, -.52), (.30, .330, -.56), (.30, .275, -.56)], SD(.4, 1., .28, .33), 0, .6)])
    # 能量核心（背甲打開才看得到）
    S += [cx(sym([(0, .548, -.02), (.085, .520, -.02), (.105, .515, -.36), (0, .540, -.40), (.13, .42, .0), (.13, .42, -.38)]), EY_(.30, .75, .45, .55), 0, .6)]
    # 尾端：一片往後收尖的甲板＋六角形的噴射口（裡面暗紅色）
    S += [rc(sym([(0, .500, -.50), (.200, .455, -.50), (.330, .330, -.52), (0, .475, -.70), (.125, .435, -.73), (.180, .310, -.76), (.10, .290, -.77), (0, .290, -.77), (0, .280, -.60), (.28, .28, -.60)]), MA(.0, .55, .28, .50), .009, 2), rk(rev(oct_(.058, .096, .050, .016), .50, 6, c=(0, .374, -.775), ax='z'), .5, 3), cx([(np.cos(a) * .066, .374 + np.sin(a) * .066, z) for a in np.arange(6) * np.pi / 3 for z in (-.70, -.788)], EY_(.20), 0, .6)]
    # 胸甲：寬寬的盾；上面再疊兩片；兩邊各一支往前彎的大尖角
    S += [rc(sym([(0, .600, .085), (.200, .575, .085), (.400, .425, .085), (.480, .295, .100), (.410, .250, .160), (0, .560, .360), (.150, .530, .390), (.330, .385, .370), (.405, .285, .330), (.300, .235, .400), (0, .30, .42), (.18, .34, .44)]), SD(.2, 1., .25, .60), .010, 5)]
    S += bo([rc([(.014, .652, .062), (.180, .624, .058), (.275, .530, .062), (.014, .590, .365), (.110, .566, .400), (.215, .482, .350), (.02, .55, .1), (.2, .47, .15), (.1, .5, .35)], MA(.10, .72, .46, .65), .009, 6), rc([(.315, .515, .055), (.470, .360, .065), (.500, .300, .085), (.300, .455, .345), (.405, .335, .372), (.430, .285, .330), (.27, .42, .12), (.36, .28, .2)], MA(.05, .62, .28, .52), .009, 7),
               bl([(.390, .335, .190), (.500, .345, .330), (.565, .355, .500), (.545, .365, .665), (.455, .375, .790)], [.105, .088, .066, .042, .001], [.056, .050, .038, .024, .001], [(1, .25, -.45), (1, .2, -.25), (1, .1, .1), (1, 0, .4), (1, 0, .8)], ST(0, .75), 2, 8)])
    # 頭：像撞角的楔形；厚厚的眉甲往中間壓，眼睛是兩條紅色的斜縫
    S += [rc(sym([(0, .165, .420), (.165, .185, .420), (.235, .265, .430), (.205, .385, .420), (0, .455, .420), (0, .175, .720), (.085, .185, .710), (.150, .245, .640), (.120, .325, .650), (0, .350, .730), (.055, .270, .770), (0, .27, .780)]), SD(.0, .6, .16, .45), .008, 9)]
    S += bo([rc([(.008, .366, .775), (.008, .480, .520), (.120, .485, .440), (.285, .428, .410), (.290, .374, .450), (.160, .332, .668), (.075, .328, .755), (.02, .38, .5), (.2, .36, .42)], MA(.08, .75, .33, .48), .008, 10), cx([(.050, .282, .762), (.076, .326, .742), (.152, .330, .664), (.248, .372, .505), (.250, .312, .500), (.160, .272, .668), (.10, .30, .62), (.18, .33, .48)], EY_(.32), .002), rc([(.060, .264, .782), (.172, .254, .664), (.260, .292, .480), (.268, .206, .465), (.172, .175, .652), (.070, .185, .764), (.1, .23, .5)], MA(.0, .50, .18, .30), .008, 11)])
    # 一對大鉗子：鋼做的彎刀，裡面有鋸齒
    S += bo([bl([(.130, .215, .620), (.275, .200, .740), (.372, .192, .890), (.350, .198, 1.040), (.200, .212, 1.150)], [.064, .074, .066, .050, .001], [.040, .040, .034, .024, .001], [(1, 0, -.8), (1, 0, -.4), (1, 0, .1), (1, 0, .7), (1, 0, 1)], ST(0, .85), 2, 12), cx([(.342, .214, .850), (.342, .178, .850), (.332, .212, .945), (.332, .180, .945), (.205, .196, .930)], WH(.55), .003), cx([(.325, .216, .745), (.315, .180, .745), (.338, .214, .815), (.338, .180, .815), (.212, .196, .805)], WH(.3), .003)])
    # 主角：從側面看是一把很厚的彎刀，往前、往上翹，頂端分叉；胸口上面再一支往前的短角
    S += [bl([(0, .395, .500), (0, .415, .740), (0, .490, .950), (0, .625, 1.105), (0, .765, 1.165)], [.070, .062, .050, .042, .036], [.130, .112, .086, .062, .040], (1, 0, 0), ST(0, .55), 2, 13)] + bo([bl([(.004, .725, 1.150), (.075, .815, 1.185), (.150, .930, 1.165)], [.046, .040, .001], [.030, .022, .001], [(1, -.6, 0), (1, -.5, 0), (1, -.4, 0)], ST(.45, 1), 2, 14)])
    S += [bl([(0, .580, .130), (0, .665, .300), (0, .715, .480), (0, .705, .665)], [.064, .054, .038, .001], [.090, .074, .050, .001], (1, 0, 0), ST(0, .7), 2, 15)] + bo([rc([(.0, .395, .470), (.085, .385, .480), (.088, .345, .600), (.075, .375, .720), (.0, .385, .745), (.0, .520, .560), (.055, .505, .560), (.0, .500, .660), (.05, .475, .680)], SD(.3, 1., .35, .52), .007, 16)])
    return part('身體', S, (-.5, .1, -.8), (.5, .8, .9), .0085, True, .30, None, 1.15, cull=.004)
def bug_shell():
    J = np.array(GP['shell']); T_ = lambda L: [tuple(np.array(q) - J) for q in L]; S = []
    # 三片大甲板：前面低、後面翹起來壓住下一片；外面的角往後拉成長長的尖刺（從上面看像鋸齒）
    for i, (z0, z1, y, k) in enumerate(((.052, -.200, .622, 1.), (-.120, -.390, .628, .98), (-.310, -.585, .585, .86))):
        L = [(.014, y, z0), (.014, y + .052, z1 + .015), (.190 * k, y - .020, z0 - .005), (.195 * k, y + .030, z1 - .030), (.345 * k, y - .128, z0 - .020), (.360 * k, y - .080, z1 - .085), (.490 * k, y - .290, z0 - .040), (.600 * k, y - .272, z1 - .200)]
        S.append(rk(cx(T_(L + [(x * .97, yy - (.045 if j % 2 == 0 else .024), z + (.0 if j % 2 == 0 else .006)) for j, (x, yy, z) in enumerate(L)]), MA(.02, .78, .20 - J[1], y + .03 - J[1]), .008, .34), .12, 20 + i))
        a = lambda j, dy, dz: np.array(L[j]) + (-.012 if j > 5 else 0, dy, dz); S += [cx(T_([a(p, dy, dz) for p in (u, w) for dy, dz in ((-.024, .010), (-.046, .012), (-.030, .060))]), EY_(.10), 0, .9) for u, w in ((1, 3), (3, 5), (5, 7))]        # 甲板邊下面的一條紅光
        for x, dy, h, w in ((.060, .030, .105, .020), (.330 * k, -.067, .090, .022)): S.append(cx(T_([(x - w, y + dy - .03, z1 + .150), (x + w, y + dy - .035, z1 + .150), (x - w, y + dy - .02, z1 + .005), (x + w, y + dy - .025, z1 + .005), (x, y + dy + .035, z1 + .085), (x + (.012 if x > .1 else 0), y + dy + h, z1 - .070)]), WH(.0, .7, y + dy - J[1], y + dy + h - J[1]), 0, .5))      # 背脊、肩脊的刀鰭
    return part('背甲', S, (-.1, -.4, -.9), (.6, .3, .1), .0085, False, .22, None, 1.1, cull=.004)
def bug_leg():
    # 大腿 ＝ 一塊厚厚的裝甲；小腿 ＝ 一把插在地上的刀
    f = rk(cx([(-.03, .055, .060), (-.03, .055, -.060), (0, -.055, .046), (0, -.055, -.046), (.140, .200, .060), (.140, .200, -.060), (.255, .205, .042), (.255, .205, -.042), (.225, .085, .042), (.225, .085, -.042)], MA(.05, .75, -.04, .21), .008, .4), .10, 3); k = cx([(.205, .200, .030), (.205, .200, -.030), (.265, .160, .024), (.265, .160, -.024), (.345, .330, 0)], WH(.1, .8, .16, .32), 0, .5)
    t = rk(cx([(.175, .165, .044), (.175, .165, -.044), (.285, .185, .034), (.285, .185, -.034), (.365, .020, .044), (.365, .020, -.044), (.265, -.035, .040), (.265, -.035, -.040), (.395, -.090, .020), (.395, -.090, -.020), (.320, -.110, .022), (.320, -.110, -.022)], MA(.0, .55, -.1, .18), .007, .4), .10, 4); c = cx([(.305, -.070, .026), (.305, -.070, -.026), (.405, -.045, .022), (.405, -.045, -.022), (.440, -.262, .003), (.440, -.262, -.003)], WH(.0, .8, -.10, -.26), 0, .5)
    j = [cx([(x + np.cos(a) * r, y + np.sin(a) * r, z) for a in np.arange(6) * np.pi / 3 for z in (-w, w)], SD(.4), 0, .5) for x, y, r, w in ((-.01, 0, .064, .072), (.222, .160, .040, .058))]
    return part('腳', [f, k, t, c] + j, (-.1, -.3, -.1), (.4, .3, .1), .006, False, .14, None, 1.1, cull=.004)
BK = 1.15; _bz = np.array((0, 0, -.20), F)                                             # 整隻放大、往後移（身體在正中間）
ALL['bug'] = ([lambda: (lambda m: (m[0] + _bz,) + tuple(m[1:]))(scl(bug_body(), (BK,) * 3)), lambda: scl(bug_shell(), (BK,) * 3), lambda: scl(bug_leg(), (BK,) * 3)], dict(body=[0, 0, 0], shell=[round(float(a), 4) for a in np.array(GP['shell']) * BK + _bz], legs=[[round(float(a), 4) for a in np.array(q) * BK + _bz] for q in GP['legs']]))
#@@bug_

#@@boss
# ===== 6 魔王 石巨神（上半身；y＝0 ＝ 雲海；肩膀寬 9、露出來高 7～8）=====
# 關節（手直直垂下來的樣子）：0 身體 (0,0,0)｜1 頭 (0,4.95,.80)｜2 上臂＋肩膀 (±3.05,4.65,0)｜3 前臂 (±3.05,2.35,0)｜4 拳頭 (±3.05,-.05,0)｜core ＝ 胸口的核心
KP = dict(body=[0, 0, 0], head=[0, 4.95, .80], arm=[3.05, 4.65, 0], fore=[3.05, 2.35, 0], fist=[3.05, -.05, 0], core=[0, 3.30, 1.95])
KR = lambda t0, t1, y0, y1: MA(t0, t1, y0, y1)                                      # 黑色岩石
def k_body(p):
    d = p.cone((0, -2.8, -.05), (0, 1.1, 0), 2.10, 1.62)[0]; d = smin(d, p.ell((0, 3.35, -.05), (2.65, 1.75, 1.45)), .45); d = smin(d, p.ell((1.28, 3.75, .85), (1.40, 1.05, .90)), .25); d = smin(d, p.ell((1.80, 4.85, -.15), (1.75, .85, 1.10), 0, 0, -.22), .35); return smin(d, p.ell((0, 4.35, -1.0), (1.9, 1.5, .95)), .4)
def boss_body():
    hot = lambda q: np.exp(-(np.linalg.norm(np.array(q) - (0, 3.3, 1.7)) / 1.9) ** 2); gp = lambda q: .012 + .11 * hot(q) + .055 * (np.sin(q[0] * 2.3 + q[1] * 1.7 + q[2]) > .62)
    core = lambda p: k_body(p) + .20; cc = lambda p, v: .902 + .045 * np.exp(-((p.x ** 2 + (p.y - 3.3) ** 2 + (p.z - 1.7) ** 2) / 3.2)); col = KR(.12, .92, -1.5, 5.6)
    SD_ = [(1.72, 2.62, 1.2, .72), (.62, 2.02, 1.45, .55), (2.45, 3.10, .55, .75), (2.15, 2.10, .45, .70), (.52, 1.22, 1.35, .58), (.50, .42, 1.42, .60), (1.32, 1.35, .85, .62), (1.35, .45, .95, .66), (.55, -.45, 1.6, .7), (1.45, -.5, 1.0, .75), (1.65, .95, -.1, .65), (1.85, -.1, -.1, .75), (1.9, -1.2, .0, .9), (.8, -1.6, 1.6, .95),
           (.85, 5.05, .85, .66), (1.75, 5.05, .80, .66), (1.05, 5.65, -.05, .72), (2.15, 5.45, -.10, .78), (0, 5.55, -1.0, .80), (1.15, 5.05, -1.35, .85), (2.35, 4.75, -1.0, .80), (0, 4.45, -1.95, .85), (1.35, 4.0, -1.75, .92), (2.45, 3.55, -.75, .85), (0, 3.3, -1.75, .80), (1.25, 2.85, -1.45, .85), (0, 2.1, -1.4, .75), (1.25, 1.75, -1.0, .75), (0, .95, -1.45, .75), (1.25, .55, -1.1, .75), (0, -.4, -1.6, .85), (1.35, -.85, -1.2, .85)]
    S = [(core, cc, 460, {'maxe': 2.2, 'agg': 4})] + rocks(k_body, SD_, .55, gp, col, .055, 1.4, 3, 4, .6, .10, 1.2, .16, True, .11, .24, .62, lambda a: a[2] > .55 and 2.35 < a[1] < 5. and abs(a[0]) < 3.1)
    # 胸肌：兩大片厚厚的黑岩板（下緣像刀）＋外面再疊一片
    up = [(.34, 4.72, 1.28), (.30, 4.20, 1.86), (1.02, 3.86, 2.16), (2.02, 3.84, 1.98), (2.66, 4.02, 1.36), (2.62, 4.52, .98), (1.55, 4.92, 1.02), (.9, 4.86, 1.1), (1.15, 4.34, 2.02), (1.95, 4.36, 1.72), (.6, 4.3, .8), (2.3, 4.2, .5), (1.2, 4., .9)]
    dn = [(1.30, 3.74, 2.16), (2.06, 3.72, 1.98), (2.70, 3.86, 1.34), (2.78, 3.34, 1.20), (2.24, 2.78, 1.48), (1.46, 2.60, 1.70), (1.36, 3.05, 2.06), (1.92, 3.12, 1.98), (2.4, 3.2, .5), (1.5, 2.9, .8), (1.4, 3.6, .8)]
    ot = [(2.60, 4.86, .82), (3.16, 4.42, .52), (3.18, 3.72, .56), (2.88, 3.12, .92), (2.76, 3.90, 1.46), (2.74, 4.46, 1.22), (2.95, 3.6, 1.2), (2.5, 4.3, .2), (2.6, 3.5, .3)]
    S += bo([rk(cx(up, KR(.34, 1., 3.8, 4.9), .075, 1.2), .10, 5), rk(cx(dn, KR(.18, .80, 2.6, 3.8), .075, 1.2), .10, 7), rk(cx(ot, KR(.40, 1., 3.2, 4.9), .07, 1.2), .10, 6)])
    # 胸口的核心：八隻石爪圍著一顆熔岩水晶
    ga = np.arange(8) * np.pi / 4 + np.pi / 8; O = np.array((0, 3.30, 0)); w = lambda a, r, s, z: O + (np.cos(a) * r - np.sin(a) * s, np.sin(a) * r + np.cos(a) * s, z)
    for i, a in enumerate(ga): k = 1.12 if i % 2 else 1.; S.append(rk(cx([w(a, .55, .13, 1.98), w(a, .55, -.13, 1.98), w(a, .92, .30, 2.04), w(a, .92, -.30, 2.04), w(a, 1.06 * k, 0, 2.20), w(a, 1.40 * k, .47, 1.62), w(a, 1.40 * k, -.47, 1.62), w(a, .60, .15, 1.35), w(a, .60, -.15, 1.35), w(a, 1.38 * k, .44, 1.1), w(a, 1.38 * k, -.44, 1.1)], SD(.35, 1., 2., 4.6), .035, .9), .16, 20 + i))
    S.append(rk(cx([O + (np.cos(a) * .47, np.sin(a) * .56, 1.62) for a in np.arange(6) * np.pi / 3 + np.pi / 6] + [O + (np.cos(a) * .27, np.sin(a) * .33, 2.02) for a in np.arange(6) * np.pi / 3 + np.pi / 6] + [O + (0, .05, 2.12), O + (0, 0, 1.2)], EY_(.55), .012, 1.2), 1.1, 3)); S.append(rev(oct_(.60, 1.30, .10, .04), .912, 16, c=(0, 3.30, 1.36), ax='z'))
    # 背上往外刺的黑曜石水晶
    ob = lambda t: .775 + .095 * t; X = [((.55, 5.0, -1.45), (1.35, 7.75, -2.75), .44), ((0, 4.7, -1.75), (0, 6.9, -3.7), .46), ((1.55, 4.9, -1.25), (3.25, 7.05, -2.35), .40), ((1.95, 4.2, -1.45), (3.95, 5.35, -3.05), .34), ((1.0, 3.9, -1.85), (1.75, 4.9, -3.95), .34), ((2.45, 4.9, -.75), (4.05, 6.15, -1.55), .26), ((1.15, 5.1, -.95), (1.75, 6.55, -1.45), .24), ((.35, 3.4, -1.75), (.55, 3.95, -3.35), .28), ((1.7, 3.1, -1.35), (2.85, 3.45, -2.75), .26), ((2.0, 5.1, -.9), (2.75, 6.3, -1.1), .20)]
    for i, (a, b, r) in enumerate(X): m = shard(a, b, r, ob, 6, .52, .02, i + 3); S += [m] if a[0] == 0 else [m, shard((-a[0], a[1], a[2]), (-b[0] * (1 + .07 * (i % 3 - 1)), b[1] * (1 + .03 * (i % 2)), b[2]), r, ob, 6, .52, .02, i + 43)]
    return part('身體', S, (-4.2, -3.2, -2.6), (4.2, 6.6, 2.4), .085, True, 1.5, None, 1.25, cull=.004)
def k_arm(p): d = p.ell((.22, .02, 0), (1.42, 1.22, 1.32)); return smin(d, p.cone((.10, -.6, 0), (0, -2.2, 0), .98, .78)[0], .30)
def boss_arm():
    gp = lambda q: .012 + .10 * np.exp(-((q[1] + 1.02) / .42) ** 2) + .055 * (np.sin(q[0] * 3 + q[2] * 2.2) > .6); ang = lambda y, n, r, z, a0=0.: [(np.cos(a) * r, y, np.sin(a) * r, z) for a in np.arange(n) / n * 2 * np.pi + a0]
    SD_ = [(.25, 1.25, 0, .85)] + [(x + .2, y, z, s) for x, y, z, s in ang(.45, 6, 1.3, .72, .3)] + ang(-.42, 6, 1.2, .66, .8) + ang(-1.30, 5, .95, .58, .2) + ang(-1.95, 5, .85, .55, .7); col = KR(.15, .92, -2.2, 1.2)
    S = [(lambda p: k_arm(p) + .17, EY_(.05, .55, .6, -1.2), 300, {'maxe': 2., 'agg': 4})] + rocks(k_arm, SD_, .5, gp, col, .05, 1.4, 8, 4, .6, .10, 1.2, .14, False, .11, .21)
    # 大肩甲：三片往外疊的厚岩板，邊像刀
    for k, (o, sc, dy) in enumerate((((.10, .62, 0), 1., 0), ((.38, .30, 0), .92, -.05), ((.52, -.08, 0), .80, -.1))):
        L = [(-.85, .55, .95), (-.85, .55, -.95), (.45, .78, 1.05), (.45, .78, -1.05), (1.25, .12, .72), (1.25, .12, -.72), (1.42, -.02, 0), (-.80, .15, 1.35), (-.80, .15, -1.35), (.50, .22, 1.42), (.50, .22, -1.42), (1.18, -.28, .85), (1.18, -.28, -.85), (.0, .95, 0), (-.9, .72, 0)]
        S.append(rk(cx([(o[0] + x * sc, o[1] + y * sc, o[2] + z * sc) for x, y, z in L], KR(.30 - .06 * k, 1., -.4, 1.5), .07, 1.1), .10, 30 + k))
    S += [rk(swp([(.55 + dx, 1.15 + dy, z), (1.02 + dx, 1.52 + dy, z * 1.12), (1.38 + dx, 2.02 + dy, z * 1.25), (1.52 + dx, 2.62 + dy, z * 1.36)], [r, r * .86, r * .55, .01], [r, r * .86, r * .55, .01], (0, 0, 1), lambda t: .13 + .24 * t, 2, [(np.cos(a), np.sin(a)) for a in np.arange(6) * np.pi / 3]), .08, 50) for z, dx, dy, r in ((0, .10, .05, .34), (.72, -.05, -.10, .26), (-.72, -.05, -.10, .26))]
    S.append(rk(raw(tub((-.0, -2.30, -.62), (.0, -2.30, .62), .52, .52, SD(.5), 9)), .2, 3))
    return part('上臂', S, (-1.6, -2.7, -1.7), (2.1, 1.6, 1.7), .075, False, 1.2, None, 1.2, cull=.004)
def k_fore(p): d = smin(p.sph(.80), p.cone((0, -.45, 0), (.05, -1.55, 0), .88, 1.20)[0], .2); return smin(d, p.cone((.05, -1.55, 0), (0, -2.35, 0), 1.20, .92)[0], .15)
def boss_fore():
    gp = lambda q: .012 + .11 * np.exp(-((q[1] + .95) / .40) ** 2) + .055 * (np.sin(q[0] * 2.7 + q[2] * 3.1) > .6); ang = lambda y, n, r, z, a0=0.: [(np.cos(a) * r, y, np.sin(a) * r, z) for a in np.arange(n) / n * 2 * np.pi + a0]; SD_ = [(0, .75, 0, .55)] + ang(.05, 5, .8, .55, .4) + ang(-.72, 5, 1.05, .62, .9) + ang(-1.55, 6, 1.2, .68, .2) + ang(-2.20, 6, 1.0, .55, .7)
    S = [(lambda p: k_fore(p) + .16, EY_(.10, .60, -2.3, -.8), 300, {'maxe': 2., 'agg': 4})] + rocks(k_fore, SD_, .48, gp, KR(.18, .90, -2.4, .5), .05, 1.4, 12, 4, .6, .10, 1.2, .14, False, .11, .20)
    # 外側一整片盾一樣的岩板＋往後翹的三支石刃；手肘一支大尖刺
    L = [(.95, .10, .42), (.95, .10, -.42), (1.18, -.35, .72), (1.18, -.35, -.72), (1.46, -1.45, .88), (1.46, -1.45, -.88), (1.28, -2.28, .62), (1.28, -2.28, -.62), (1.66, -1.30, 0), (1.20, .12, 0), (1.36, -2.42, 0), (.85, -.4, .75), (.85, -.4, -.75), (.90, -1.5, .98), (.90, -1.5, -.98), (.9, -2.1, 0)]
    S.append(rk(cx(L, KR(.35, 1., -2.4, .1), .07, 1.1), .10, 41)); S += [cx([(1.30, y + .30, 0), (1.42, y - .32, .12), (1.42, y - .32, -.12), (1.25, y, .16), (1.25, y, -.16), (2.05 - .12 * i, y + .85 - .1 * i, 0), (1.0, y, 0)], KR(.6, 1., y - .3, y + .8), .03, .9) for i, y in enumerate((-.55, -1.25, -1.92))]
    S.append(rk(swp([(0, -.05, -.55), (0, .16, -1.05), (0, .52, -1.52), (0, 1.02, -1.78)], [.42, .36, .22, .01], [.36, .30, .18, .01], (1, 0, 0), lambda t: .13 + .24 * t, 2, [(np.cos(a), np.sin(a)) for a in np.arange(6) * np.pi / 3]), .08, 51)); S.append(rk(rev(oct_(.70, 1.06, .13, .05), .52, 10, c=(0, -2.36, 0)), .2, 9))
    return part('前臂', S, (-1.5, -2.7, -1.5), (1.6, 1., 1.5), .075, False, 1.1, None, 1.2, cull=.004)
def boss_fist():
    S = [(lambda p: mn(bx(p, (0, -.88, 0), (.62, .62, .74), .15), p.sph(.62, (0, -.15, 0))), EY_(.35), 260, {'maxe': 1., 'agg': 4}), rk(cx([(x, y, z) for x in (.30, 1.04) for y, zz in ((-.14, .70), (-1.16, .86)) for z in (-zz, zz)] + [(1.20, -.50, .48), (1.20, -.50, -.48), (1.16, -1.06, .62), (1.16, -1.06, -.62)], KR(.35, .95, -1.4, -.1), .07, 1.), .10, 60)]
    S.append(rk(cx([(x, y, z) for x in (-.62, .33) for y in (-.10, -1.02) for z in (-.80, .80)] + [(-.70, -.55, .55), (-.70, -.55, -.55)], SD(.2, .8, -1., 0), .06, 1.), .15, 61))      # 蓋住大拇指那一面的熔岩（不然光的形狀像一個箭頭）
    for i, z in enumerate((.615, .205, -.205, -.615)):
        h = (.0, .06, .03, -.08)[i]; w = .185; S.append(rk(cx([(x, y - h * (1 if y < -1.3 else 0), z + s * w * k) for s in (-1, 1) for x, y, k in ((1.08, -1.12, 1.), (1.04, -1.62, .92), (.62, -1.86, .92), (-.22, -1.84, .92), (-.22, -1.12, 1.))], KR(.40, .98, -1.95, -1.1), .055, 1.), .10, 70 + i))      # 手指第一節
        S.append(rk(cx([(x, y - h * .5, z + s * w * k) for s in (-1, 1) for x, y, k in ((-.28, -1.80, .92), (-.82, -1.62, .90), (-.96, -1.05, .92), (-.78, -.62, .90), (-.40, -.66, .92))], KR(.28, .80, -1.8, -.6), .055, 1.), .10, 80 + i))      # 彎進去的第二節
        S.append(cx([(1.00, -1.18, z - .13), (1.00, -1.18, z + .13), (1.06, -1.56, z - .12), (1.06, -1.56, z + .12), (1.42, -1.46, z)], KR(.75, 1., -1.6, -1.1), .02, .9))           # 指節上的尖角
    S += [rk(cx([(.30, -.45, .74), (.30, -1.02, .80), (.20, -.45, 1.10), (.20, -1.0, 1.16), (-.62, -.72, 1.12), (-.62, -1.26, 1.14), (-.62, -.70, .78), (-.62, -1.22, .82)], KR(.35, .9, -1.3, -.4), .06, 1.), .10, 91), rk(cx([(-.60, -.74, 1.10), (-.60, -1.24, 1.12), (-.60, -.74, .74), (-.60, -1.20, .78), (-1.16, -.92, .92), (-1.14, -1.34, .94), (-1.12, -.94, .52), (-1.12, -1.30, .54)], KR(.45, .95, -1.4, -.6), .06, 1.), .10, 92)]
    S.append(rk(rev(oct_(.62, 1.02, .16, .06), .50, 9, c=(0, -.02, 0)), .2, 9))
    return scl(part('拳頭', S, (-1.3, -2.0, -1.3), (1.5, .7, 1.3), .075, False, .8, None, 1.1, cull=.004), (1.14, 1.10, 1.14))
def boss_head():
    r = lambda L, c, b, s, a=.10: rk(cx(L, c, b, .8), a, s); S = [r(sym([(0, 1.50, .02), (.44, 1.42, .0), (.66, 1.08, -.06), (.68, .60, -.06), (.50, .20, .0), (0, 1.36, .56), (.36, 1.28, .52), (.54, .95, .48), (.50, .52, .50), (0, .30, .60), (.30, .30, .56), (0, 1.0, -.62), (.42, .9, -.5), (.4, .2, -.45)]), SD(.15, .8, .2, 1.4), .05, 1, .15)]
    S += bo([r([(.0, .80, .96), (.0, 1.14, .74), (.34, 1.36, .62), (.80, 1.34, .28), (.86, 1.08, .34), (.44, .96, .82), (.05, .70, .86), (.0, 1.0, .4), (.6, 1.1, .1)], KR(.55, 1., .7, 1.4), .035, 2), cx([(.13, .74, .74), (.13, .62, .76), (.40, .72, .72), (.62, .94, .56), (.60, .82, .54), (.34, .62, .72), (.3, .75, .4), (.5, .85, .35)], EY_(.98), .008, .9),
               r([(.24, .56, .86), (.62, .72, .54), (.80, .62, .28), (.74, .22, .30), (.50, -.06, .52), (.28, .26, .84), (.16, .40, .86), (.4, .3, .3), (.6, .4, .1)], KR(.35, .9, -.1, .8), .035, 3), r([(.70, .95, .12), (.88, .80, -.05), (.86, .30, -.02), (.66, .10, .10), (.80, .55, .30), (.5, .5, -.35), (.5, .9, -.3)], KR(.25, .8, 0, 1.), .04, 4)])
    S += [r(sym([(0, .92, .98), (.09, .84, .88), (0, .50, 1.02), (.13, .46, .90), (0, .38, .84), (.10, .90, .6), (.1, .4, .6)]), KR(.6, 1., .4, .9), .02, 5), cx(sym([(0, .34, .78), (.36, .34, .64), (.40, .08, .60), (0, .02, .80), (0, .2, .3), (.34, .2, .3)]), EY_(.55), .01, .9)]
    S += [r(sym([(0, -.42, .74), (.26, -.36, .68), (.56, -.02, .38), (.64, .20, .10), (0, -.06, .92), (.26, -.02, .84), (.50, .14, .50), (0, -.3, .2), (.42, -.12, .0)]), KR(.25, .8, -.4, .2), .04, 6)]
    S += bo([cx([(x - w, .36, z), (x + w, .36, z - .02), (x, .36, z - .14), (x, .36 - h, z + .03)], WH(.2, .9, .36 - h, .36), .006, .9) for x, w, h, z in ((.07, .055, .20, .84), (.19, .060, .26, .81), (.31, .050, .18, .73))] + [cx([(x - w, -.04, z), (x + w, -.04, z - .03), (x, -.04, z - .15), (x, -.04 + h, z + .05)], WH(.2, .9, 0, h), .006, .9) for x, w, h, z in ((.13, .055, .20, .86), (.25, .070, .42, .84), (.40, .05, .22, .66))])
    # 大彎角：一節一節的環，往外、往上、再往前鉤
    C = np.array([(.52, 1.08, .02), (.98, 1.22, -.10), (1.48, 1.34, -.12), (1.92, 1.62, .02), (2.16, 2.08, .28), (2.12, 2.58, .62), (1.84, 2.98, .98)]); W = np.array([.36, .36, .33, .285, .22, .13, .012]); n = 15; f = lambda A: PchipInterpolator(np.linspace(0, 1, len(A)), A, axis=0)(np.linspace(0, 1, n)); CC, WW = f(C), f(W); zz = np.array([1.13 if i % 2 else .93 for i in range(n)]); zz[-3:] = 1.; tg = np.gradient(CC, axis=0); sd = np.cross(tg, (0, 0, 1.))
    H = swp(CC, WW * zz, WW * zz, sd, lambda t: .702 + .038 * t, 1, [(np.cos(a), np.sin(a)) for a in np.arange(7) / 7 * 2 * np.pi]); S += bo([rk(H, .5, 7), r([(.40, 1.30, .36), (.44, .86, .34), (.92, 1.56, .14), (.98, .90, .12), (.40, 1.34, -.38), (.44, .86, -.38), (.92, 1.52, -.34), (.96, .92, -.34)], KR(.4, .95, .8, 1.6), .05, 8)])
    S += [r([(-.12 * k, 1.42, z + .16 * k), (.12 * k, 1.42, z + .16 * k), (.12 * k, 1.36, z - .2 * k), (-.12 * k, 1.36, z - .2 * k), (0, 1.42 + .55 * k, z - .30 * k)], KR(.5, 1., 1.3, 2.), .02, 9 + i) for i, (z, k) in enumerate(((.42, .8), (.05, 1.1), (-.35, .9)))]
    return part('頭', S, (-1., -.6, -.8), (1., 1.7, 1.2), .03, True, .7, None, 1.2, cull=.004)
ALL['boss'] = ([boss_body, boss_head, boss_arm, boss_fore, boss_fist], KP)
#@@boss_

#@@fly
# ===== 5 飛刃魟（像隱形戰機：翅膀前緣是一把刀、很薄；尾巴是一節一節的鞭子，頂端有倒鉤的刺）=====
# 原點 ＝ 身體中心。關節：0 身體 (0,0,0)｜1 右翼 wing (.130,.012,-.02)（往 +x 長；rotation.z ±.55 拍）｜2 尾巴 tail (0,.012,-.330)（往 -z 長；rotation.y ±.4 甩）
FP = dict(body=[0, 0, 0], wing=[.130, .012, -.020], tail=[0, .012, -.330])
def fly_body():
    rc = lambda L, c, b=.006, s=1, a=.10: rk(cx(L, c, b, .30), a, s); bl = lambda C, W, T, S, c, n=2, s=1, a=.12: rk(swp(C, W, T, S, c, n, HX), a, s)
    # 機身：一塊一塊平面切出來的扁菱形
    S = [rc(sym([(0, .012, .455), (.055, .022, .400), (.120, .035, .240), (.168, .016, .120), (.176, .010, -.220), (.110, .020, -.352), (0, .030, -.360), (0, .075, .260), (.075, .078, .080), (.078, .072, -.180), (0, .092, .020), (0, .084, -.240), (0, -.018, .440), (.060, -.026, .330), (.135, -.030, .080), (.130, -.030, -.250), (0, -.060, .100), (0, -.052, -.180), (.06, -.02, -.352)]), SD(.0, .8, -.05, .09), .006, 2)]
    # 背脊：一片高起來的刀背；兩邊各一片往後拉的肩甲
    S += [rc(sym([(0, .098, .235), (.034, .092, .170), (.052, .086, .020), (.030, .080, -.270), (0, .134, .060), (0, .150, -.070), (0, .112, -.300), (0, .05, 0)]), MA(.15, .95, .08, .15), .005, 3)]
    S += bo([rc([(.040, .096, .190), (.105, .074, .175), (.182, .030, .085), (.196, .022, -.060), (.190, .018, -.285), (.110, .062, -.240), (.058, .096, -.060), (.10, .03, 0), (.12, .02, -.2)], MA(.0, .75, .01, .10), .006, 4),
               rc([(.004, .044, .478), (.004, .092, .285), (.052, .098, .200), (.128, .066, .175), (.136, .046, .200), (.082, .044, .330), (.034, .034, .440), (.02, .03, .3), (.08, .03, .2)], MA(.05, .85, .03, .10), .005, 5), cx([(.046, .020, .418), (.056, .032, .402), (.092, .045, .318), (.142, .056, .196), (.143, .024, .196), (.094, .018, .322), (.05, .02, .30), (.10, .03, .18)], EY_(.30), 0, .5), rc([(.004, .046, .482), (.004, .004, .486), (.040, .036, .440), (.050, .010, .430), (.030, .044, .400), (.03, .0, .40)], MA(.0, .6, 0, .05), .003, 7),
               rc([(.020, .010, .474), (.092, .016, .342), (.156, .022, .176), (.160, -.020, .160), (.092, -.028, .300), (.022, -.016, .440), (.06, -.0, .2)], MA(.0, .5, -.03, .02), .005, 6)])
    # 往前伸的一對彎刀（像魔鬼魟的角）
    S += bo([bl([(.112, .002, .200), (.176, -.004, .330), (.186, -.008, .470), (.140, -.006, .590), (.062, .000, .672)], [.046, .046, .038, .026, .001], [.022, .021, .017, .011, .001], [(1, 0, -.5), (1, 0, -.15), (1, 0, .2), (1, 0, .7), (1, 0, 1)], ST(0, .9), 2, 7)])
    # 一對斜斜的尾翼、扁扁的噴射口、肚子上的紅色能量縫
    S += bo([cx([(.082, .060, -.110), (.100, .056, -.110), (.088, .056, -.300), (.106, .052, -.300), (.190, .215, -.345), (.196, .212, -.350), (.176, .190, -.405)], MA(.10, .9, .05, .2), .003, .5), rc([(.036, .052, -.300), (.150, .040, -.290), (.036, .050, -.392), (.150, .030, -.376), (.040, .022, -.36), (.150, .010, -.36)], MA(.1, .5, 0, .05), .004, 8), cx([(.046, .022, -.384), (.142, .014, -.372), (.046, -.006, -.380), (.140, -.008, -.368), (.05, .01, -.30), (.13, .01, -.30)], EY_(.18), 0, .5)])
    S += [cx(sym([(0, -.066, .150), (.022, -.058, .020), (.014, -.054, -.160), (0, -.058, -.220), (0, -.03, 0)]), EY_(.15), 0, .5)] + bo([cx([(.196, .026, z), (.201, .018, z), (.194, .022, z - .070), (.198, .014, z - .070), (.17, .02, z - .03)], EY_(.08), 0, .5) for z in (.04, -.06, -.16)])
    return part('身體', S, (-.3, -.1, -.5), (.3, .3, .7), .006, True, .16, None, 1.1, cull=.004)
def fly_wing():
    J = np.array(FP['wing']); yy = lambda x: np.interp(x, [.10, .24, .42, .62, .82], [0, .030, .066, .060, -.010]); P_ = lambda x, y, z: tuple(np.array((x, y + yy(x), z)) - J); C = lambda L, c, b, s: rk(cx([P_(*q) for q in L], c, b, .30), .12, s); S = []
    # 三塊很薄的翼板（最厚的地方在前面三分之一）
    W_ = [[(.105, .012, .190), (.105, .040, .060), (.105, .010, -.270), (.105, -.018, .040)], [(.390, .008, .105), (.385, .024, .000), (.360, .004, -.190), (.385, -.010, .0)], [(.600, .006, -.060), (.590, .015, -.130), (.545, .003, -.250), (.590, -.006, -.13)], [(.795, .002, -.375), (.790, .002, -.385), (.780, .002, -.392), (.790, -.001, -.385)]]
    for i in range(3): S.append(C(W_[i] + W_[i + 1], MA(.62 - .14 * i, .30 - .10 * i, -.28 - J[2], .2 - J[2], 'z'), .0035, 10 + i))
    # 前緣：一整條往後彎的刀（鋼）；刀和翼板中間一條紅光
    E = np.array([(.095, .232), (.250, .200), (.400, .140), (.540, .035), (.665, -.120), (.760, -.290), (.835, -.490)]); X = lambda d: [P_(x - d * a, .004, z - d * b) for (x, z), (a, b) in zip(E, ((.15, 1), (.3, 1), (.5, .9), (.7, .7), (.85, .5), (.95, .35), (1, .2)))]; SS = [(.15, 0, 1), (.3, 0, 1), (.5, 0, .9), (.7, 0, .7), (.85, 0, .5), (.95, 0, .35), (1, 0, .2)]
    S += [rk(swp(X(.0), [.034, .038, .040, .040, .036, .028, .001], [.012, .012, .011, .010, .008, .006, .001], SS, ST(.10, 1.), 2, HX), .10, 21), swp(X(.040)[:6], [.0042] * 5 + [.001], [.0165, .0150, .0130, .0112, .0092, .002], SS[:6], .905, 1, [(1, 0), (0, 1), (-1, 0), (0, -1)])]
    # 後緣：三支往後拉的尖羽（像鋸齒）
    S += [C(L, SD(.1, .9, -.46 - J[2], -.2 - J[2], 'z'), .003, 30 + i) for i, L in enumerate(([(.110, .012, -.18), (.300, .010, -.16), (.110, -.006, -.22), (.300, -.004, -.18), (.118, .002, -.27), (.262, .002, -.445)], [(.270, .010, -.16), (.440, .008, -.17), (.270, -.006, -.18), (.440, -.004, -.18), (.290, .001, -.23), (.448, .002, -.455)], [(.420, .009, -.17), (.570, .007, -.23), (.420, -.005, -.18), (.570, -.004, -.23), (.440, .001, -.24), (.618, .002, -.490)]))]
    return part('右翼', S, (-.1, -.2, -.6), (.8, .2, .4), .006, False, .12, None, 1.05, cull=.004)
def fly_tail():
    # 八節：一節比一節小，中間露出暗色的關節；每一節背上一支小倒刺
    n = 8; t = np.linspace(0, 1, n + 1); Z = -.80 * t; Y = .055 * np.sin(t * 5.2) * (.3 + t); R = .046 * (1 - .74 * t); S = []
    for i in range(n):
        a, b = np.array((0, Y[i], Z[i])), np.array((0, Y[i + 1], Z[i + 1])); u = nrm(b - a); v = np.cross(u, (1, 0, 0)); v = v if v[1] > 0 else -v; h = [(np.cos(q), np.sin(q)) for q in np.arange(6) * np.pi / 3]; r = R[i]
        S.append(rk(cx([a + u * .012 + (np.array((1, 0, 0)) * c * 1.15 + v * s * .85) * r * 1.0 for c, s in h] + [b - u * .008 + (np.array((1, 0, 0)) * c * 1.0 + v * s * .75) * r * .72 for c, s in h], MA(.10 + .05 * (i % 2), .75, -.05, .08), 0, .5), .14, i + 1)); S.append(cx([a + u * .05 + v * r * .5 + np.array((d, 0, 0)) for d in (-.010, .010)] + [a + u * .085 + v * r * .5, a + u * .10 + v * (r * .9 + .040 * (1 - .4 * t[i]))], WH(.3), 0, .5))
    S.append(swp([(0, y, z) for y, z in zip(Y, Z)], R * .55, R * .45, (1, 0, 0), .47, 1, [(np.cos(q), np.sin(q)) for q in np.arange(5) / 5 * 2 * np.pi]))
    e = np.array((0, Y[-1], Z[-1])); S += [rk(cx([e + q for q in ((.0, .016, .030), (0, -.014, .030), (.052, .004, -.010), (-.052, .004, -.010), (.028, .0, .012), (-.028, 0, .012), (0, .020, -.050), (0, -.016, -.050), (0, .030, -.215))], WH(.1, 1., -.80, -1.0, 'z'), .003, .5), .12, 40)] + bo([cx([e + q for q in ((.034, .010, -.030), (.034, -.006, -.030), (.012, .002, -.070), (.086, .010, .050))], WH(.6), 0, .5)]) + [cx([e + q for q in ((0, .022, -.030), (.010, .016, -.060), (-.010, .016, -.060), (0, .028, -.130), (0, .0, -.07))], EY_(.2), 0, .5)]
    return part('尾巴', S, (-.12, -.12, -1.05), (.12, .15, .06), .005, True, .12, None, 1.05, cull=.004)
FK = 1.28                                                                           # 整隻放大（遊戲的碰撞範圍是 1.9 ✕ 2.1，原本 1.6 太小）
ALL['fly'] = ([lambda: scl(fly_body(), (FK,) * 3), lambda: scl(fly_wing(), (FK,) * 3), lambda: scl(fly_tail(), (FK,) * 3)], {k: [round(float(a) * FK, 4) for a in v] for k, v in FP.items()})
#@@fly_

#@@gate
# ===== 7 終點星門（巨大的古代遺跡：一塊一塊刻了發光符號的大石頭圍成環，兩邊石柱頂著水晶；裡面一圈會轉的金屬能量環）=====
# 關節：0 石座＋兩邊的石柱 (0,0,0) ＝ 地面｜1 圓環 ring (0,2.75,0)｜2 會轉的內環 inner (0,2.75,0)（rotation.z 轉）。中間是空的：半徑 2.0 以內沒有東西（傳送門的圓片放這裡）
WP = dict(body=[0, 0, 0], ring=[0, 2.75, 0], inner=[0, 2.75, 0])
RUNE = [[(-.17, -.12), (0, .13), (.17, -.12)], [(-.15, .13), (-.15, -.11), (.15, -.11)], [(-.17, .0), (0, .0), (0, .13), (.16, .13)], [(-.15, -.12), (.15, -.12), (.02, .13), (-.15, .13)], [(-.16, .10), (0, -.12), (.16, .10)], [(-.02, .14), (-.02, -.13), (.16, -.13)], [(-.16, .12), (.14, .12), (-.14, -.12), (.16, -.12)]]
def ston(L, b=.05, s=1, a=.20, jit=.030, sub=1.5, c=None): r = np.random.RandomState(s + 500); return rk(cx([tuple(np.array(q) + r.uniform(-jit, jit, 3)) for q in L], c or MA(.18, .80, -.2, 5.4), b, sub), a, s)     # 一塊石頭：角稍微歪一點、每一面深淺不同
def wed(a, h, r0, r1, d, crown=0., n=3): return [(np.cos(a + h * t) * r, np.sin(a + h * t) * r, z) for t in np.linspace(-1, 1, n) for r in (r0, r1 + crown * (1 - t * t)) for z in (-d, d)]
def rune(k, f, w=.021, h=.014, c=None):                                                # 刻在石頭上的發光符號：f(u,v) ＝ 平面 ➜ (位置, 朝外)
    out = []
    for A, B in zip(RUNE[k % 7][:-1], RUNE[k % 7][1:]): A, B = np.array(A), np.array(B); t = (B - A) / np.linalg.norm(B - A); m = np.array((-t[1], t[0])); A, B = A - t * w, B + t * w; out.append(cx([tuple(f(*(P + m * s * w))[0] + f(0, 0)[1] * q) for P in (A, B) for s in (-1, 1) for q in (-.02, h)], c or EY_(.12), 0, .9))
    return out
def gate_ring():
    S = []; st = 2 * np.pi / 7; bot = MA(.16, .86, -3., 3.2)
    for i in range(7):
        a = np.pi / 2 + i * st; b = a + st / 2; ca, sa = np.cos(a), np.sin(a); cb, sb = np.cos(b), np.sin(b)
        # 大石頭：外面高起來；正反面各一塊深色金屬牌＋菱形水晶
        S.append(ston(wed(a, .243, 2.27, 2.86, .37, .13), .065, 60 + i, c=bot, jit=.026))
        for z in (1, -1):
            S.append(rk(cx([(x, y, z * q) for q, k, r0, r1 in ((.33, .150, 2.36, 2.80), (.425, .110, 2.42, 2.74)) for t in (-1, 1) for r in (r0, r1) for x, y in ((np.cos(a + k * t) * r, np.sin(a + k * t) * r),)], SD(.3), .012, .9), .3, 70 + i))
            c = np.array((ca, sa, 0)) * 2.58; u, v = np.array((-sa, ca, 0)), np.array((ca, sa, 0)); S.append(cx([tuple(c + u * p * .125 + v * q * .165 + (0, 0, z * h)) for p, q, h in ((1, 0, .40), (-1, 0, .40), (0, 1, .40), (0, -1, .40), (0, 0, .50))], EY_(.10, .10), 0, .9))
            S.append(rk(cx([tuple(c + u * p * k * .185 + v * q * k * .235 + (0, 0, z * h)) for p, q in ((1, 0), (-1, 0), (0, 1), (0, -1)) for h, k in ((.40, 1.), (.438, .88))], GD, 0, .9), .0, 1))
        # 小石頭：低一階；正反面刻發光的符號
        S.append(ston(wed(b, .182, 2.235, 2.62, .29, .04), .05, 80 + i, c=bot, jit=.014))
        for z in (1, -1): S += rune(i + (3 if z < 0 else 0), lambda p, q: (np.array((cb, sb, 0)) * (2.415 + q) + np.array((-sb, cb, 0)) * p * z + (0, 0, z * .29), np.array((0, 0, z))))
    # 石頭縫裡的藍光、裡面一圈金邊＋深色金屬軌道
    S.append(rev([(2.30, -.20), (2.52, -.20), (2.52, .20), (2.30, .20)], .925, 28, ax='z')); S.append(rev([(2.155, -.30), (2.185, -.335), (2.255, -.335), (2.255, .335), (2.185, .335), (2.155, .30)], .65, 48, ax='z')); S.append(rev([(2.20, -.27), (2.32, -.27), (2.32, .27), (2.20, .27)], .52, 42, ax='z'))
    # 最上面的王冠石：大水晶＋四隻石爪＋兩片往外翹的大刀翼
    S += [ston([(x * s, y, z) for s in (-1, 1) for x, y, z in ((.62, 2.62, .44), (.62, 2.62, -.44), (.46, 3.12, .38), (.46, 3.12, -.38), (.22, 3.28, .26), (.22, 3.28, -.26), (.55, 2.45, .30), (.55, 2.45, -.30))], .055, 95, c=bot), rk(shard((0, 2.75, 0), (0, 4.45, 0), .34, lambda t: .79 + .075 * t, 6, .40, .02, 5), .2, 3), rk(shard((0, 2.75, 0), (0, 4.10, 0), .20, lambda t: .905 + .05 * t, 6, .4, .02, 6), .2, 3)]
    S += bo([ston([(.16, 2.95, .10 * z), (.44, 2.90, .10 * z), (.42, 3.05, .42 * z), (.16, 3.05, .42 * z), (.40, 3.50, .20 * z), (.30, 3.42, .34 * z), (.24, 3.86, .16 * z), (.44, 3.30, .10 * z)], .02, 97 + z, c=bot, jit=.004) for z in (1, -1)] + [rk(swp([(.46, 2.86, 0), (.95, 3.10, 0), (1.42, 3.44, 0), (1.72, 3.92, 0), (1.78, 4.50, 0)], [.30, .27, .22, .14, .002], [.17, .14, .10, .05, .002], [(-.4, 1, 0), (-.55, 1, 0), (-.8, .8, 0), (-1, .35, 0), (-1, .1, 0)], lambda t: .48 + .10 * t, 3, HX), .3, 98), rk(swp([(.50, 3.09, 0), (.92, 3.32, 0), (1.32, 3.62, 0), (1.56, 4.02, 0), (1.70, 4.42, 0)], [.036, .036, .032, .024, .002], [.115, .10, .07, .038, .002], [(-.4, 1, 0), (-.55, 1, 0), (-.8, .8, 0), (-1, .35, 0), (-1, .1, 0)], .65, 3, [(1, 0), (0, 1), (-1, 0), (0, -1)]), 0, 1)])
    return part('圓環', S, (-3.2, -3.2, -.6), (3.2, 4.6, .6), .06, False, .8, None, 1.1, cull=.004)
def gate_base():
    S = []; c = MA(.12, .80, -.2, 5.2)
    # 地上的石板（很低，走上去不會絆到）＋板子縫裡的光
    for i, (x0, x1, z0, z1) in enumerate(((-4.15, -2.35, -1.35, 1.55), (-2.29, -.76, -1.55, 1.85), (-.70, .70, -1.6, 2.0), (.76, 2.29, -1.55, 1.85), (2.35, 4.15, -1.35, 1.55))): e = .42 if i in (0, 4) else .0; S.append(ston([(x, y, z * (1 if y < 0 else .985)) for y in (-.30, .055) for x, z in ((x0, z0 + e * (i == 0)), (x0, z1 - e * (i == 0)), (x1, z0 + e * (i == 4)), (x1, z1 - e * (i == 4)), ((x0 + x1) / 2, z0 - .05), ((x0 + x1) / 2, z1 + .05))], .035, 10 + i, jit=.014, sub=2.4, c=MA(.22, .50, -.3, .1)))
    S.append(cx([(x, y, z) for x in (-3.9, 3.9) for y in (-.2, .012) for z in (-1.0, 1.2)], EY_(.08), 0, 1.6))
    # 托住圓環的大石塊（中間空出來讓人走過去）
    S += bo([ston([(1.02, 0, -.78), (1.02, 0, .10), (2.10, 0, -.86), (2.10, 0, .34), (1.10, .40, -.66), (1.10, .40, .04), (2.10, .92, -.70), (2.10, .92, .26), (1.55, .66, -.68), (1.55, .66, .16)], .06, 20), ston([(1.95, 0, -.92), (1.95, 0, .46), (3.00, 0, -.92), (3.00, 0, .52), (2.02, .98, -.74), (2.02, .98, .34), (2.92, 1.70, -.70), (2.92, 1.70, .40), (2.50, 1.62, -.70), (2.50, 1.62, .38)], .06, 21)])
    # 石柱：底座 ➜ 下半 ➜ 金屬箍 ➜ 上半 ➜ 柱頭；正反面一條發光的直槽
    X = 3.52; bx_ = lambda y0, y1, a0, a1, k=.10, w=0., o=0.: [(X + o + x * np.cos(w) + z * np.sin(w), y, z * np.cos(w) - x * np.sin(w)) for y, a in ((y0, a0), (y1, a1)) for sx in (-1, 1) for sz in (-1, 1) for i in (0, 1) for x, z in ((sx * (a if i else a - k), sz * (a - k if i else a)),)]
    S += bo([ston(bx_(0, .50, .80, .74, .14), .07, 30), ston(bx_(.46, .84, .64, .54, .12, .05, .02), .06, 31), ston(bx_(.80, 1.66, .51, .47, .11, -.03, .015), .055, 32), ston(bx_(1.62, 2.42, .47, .45, .11, .035, -.015), .055, 37), ston(bx_(2.78, 3.50, .45, .42, .11, -.04, .01), .055, 33), ston(bx_(3.46, 4.20, .42, .40, .11, .03, -.02), .055, 38), ston(bx_(4.18, 4.50, .44, .64, .12), .05, 34), ston(bx_(4.48, 4.76, .66, .58, .13, .04), .06, 35), rk(cx(bx_(2.38, 2.82, .50, .50, .13), SD(.4), .02, .9), .3, 36)])
    S += bo([rk(cx(bx_(y, y + .075, .53, .53, .13), GD, 0, .9), 0, 1) for y in (2.36, 2.765, 4.44)] + [cx([(X + sx * w, y, z * q) for sx in (-1, 1) for y in (y0 - (.05 if w > .1 else 0), y1 + (.05 if w > .1 else 0)) for q in (.36, d)], c_, 0, .9) for z in (1, -1) for y0, y1, d in ((1.04, 2.20, .515), (2.98, 3.98, .475)) for w, d, c_ in ((.155, d, SD(.35)), (.040, d + .016, EY_(.08, .16, y0, y1)))])
    for s in (1, -1):
        for z in (1, -1):
            for y, h0 in ((1.62, .535), (3.48, .495)): S.append(cx([(s * X + a * .19, y + b * .19, z * h) for a, b, h in ((1, 0, h0), (-1, 0, h0), (0, 1, h0), (0, -1, h0), (0, 0, h0 + .09), (1, 0, .36), (-1, 0, .36), (0, 1, .36), (0, -1, .36))], GD, 0, .9))
    # 柱子頂上的大水晶＋四隻石爪
    S += [rk(shard((s * X, 4.60, 0), (s * X, 6.25, 0), .36, lambda t: .79 + .075 * t, 6, .42, .03, 11 + s), .2, 3) for s in (1, -1)] + [rk(shard((s * X, 4.60, 0), (s * X, 5.90, 0), .21, lambda t: .905 + .05 * t, 6, .42, .02, 13 + s), .2, 3) for s in (1, -1)] + [rk(shard((s * X + .26, 4.62, .20), (s * X + .50, 5.35, .38), .13, lambda t: .79 + .075 * t, 5, .45, .02, 17 + s), .2, 3) for s in (1, -1)]
    S += bo([ston([(X + sx * a, y, sz * b) for a, b, y in ((.18, .52, 4.66), (.52, .18, 4.66), (.55, .55, 4.66), (.50, .50, 5.02), (.40, .40, 5.40), (.30, .46, 4.98), (.46, .30, 4.98))], .02, 40, jit=.004) for sx in (-1, 1) for sz in (-1, 1)])
    # 柱子和圓環中間：兩層金屬托架＋上面往圓環彎過去的石翼
    S += bo([rk(cx([(x, 2.75 + sy * h, sz * d) for x, h, d in ((2.70, .46, .24), (3.14, .30, .26)) for sy in (-1, 1) for sz in (-1, 1)], SD(.5), .02, .9), .3, 45), rk(cx([(x, 2.75 + sy * .06, sz * .30) for x in (2.74, 3.10) for sy in (-1, 1) for sz in (-1, 1)], GD, 0, .9), 0, 1), rk(swp([(3.30, 4.10, 0), (2.92, 4.42, 0), (2.50, 4.78, 0), (2.16, 5.22, 0), (2.02, 5.78, 0)], [.34, .31, .25, .16, .002], [.22, .18, .13, .07, .002], [(.6, 1, 0), (.75, 1, 0), (.9, .7, 0), (1, .4, 0), (1, .1, 0)], lambda t: .16 + .16 * t, 2, HX), .13, 46)])
    # 掉下來的碎石（遺跡）
    for i, (x, z, r) in enumerate(((-2.95, 1.22, .30), (-3.42, 1.42, .17), (3.10, 1.30, .24), (2.62, 1.62, .13), (-2.45, 1.55, .12), (3.95, .98, .16))): q = np.random.RandomState(i + 7).normal(size=(11, 3)); q /= np.linalg.norm(q, axis=1, keepdims=True); S.append(rk(cx([(x + a * r * 1.15, .05 + r * .5 + b * r * .8, z + d * r) for a, b, d in q], MA(.25, .75, 0, .6), .025, .9), .16, 50 + i))
    return part('石座', S, (-4.4, -.4, -1.7), (4.4, 6.4, 2.1), .08, False, 1.0, None, 1.1, cull=.004)
def gate_inner():
    n = 14; S = [rk(rev([(2.045, -.09), (2.075, -.13), (2.135, -.13), (2.135, .13), (2.075, .13), (2.045, .09)], .505, 48, ax='z'), .3, 3), rev([(2.030, -.035), (2.060, -.035), (2.060, .035), (2.030, .035)], .93, 48, ax='z')]
    for i in range(n):
        a = i * 2 * np.pi / n; big = i % 2 == 0; f = lambda r, t, z: (np.cos(a + t) * r, np.sin(a + t) * r, z); h = .085 if big else .05; d = .20 if big else .16
        S.append(rk(cx([f(r, s * k, z) for r, k, zz in ((2.150, h, d), (2.060, h * .95, d), (2.00, h * .45, d * .55)) for s in (-1, 1) for z in (-zz, zz)], SD(.8) if big else GD, .008 if big else 0, .9), .3 if big else 0, 5 + i))
        if big: S += [cx([f(2.115, s * .034, z * q) for s in (-1, 1) for q in (.18, .212)] + [f(2.065, s * .034, z * q) for s in (-1, 1) for q in (.18, .212)], EY_(.2), 0, .9) for z in (1, -1)]
    return part('內環', S, (-2.3, -2.3, -.3), (2.3, 2.3, .3), .04, False, .3, None, 1.05, cull=.004)
ALL['gate'] = ([gate_base, gate_ring, gate_inner], WP)
#@@gate_

#@@
if __name__ == '__main__': run(sys.argv[1], *ALL[sys.argv[1]])
