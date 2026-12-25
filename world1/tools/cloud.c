/* world1/tools/cloud.c — 自己寫的體積雲（光線步進、多次散射近似）：雲塔、雲海都用它算
   gcc -O3 -march=native -ffast-math -fopenmp cloud.c -o cloud -lm ； ./cloud scene.txt out.raw
   scene.txt：一行一個設定（看下面 read 的地方）；out.raw ＝ float32 RGBA（premultiplied，線性），上面是第 0 列
   座標：x 右、y 上、z 朝鏡頭 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <omp.h>
typedef struct { float x, y, z; } v3;
static inline v3 V(float x, float y, float z) { v3 a = {x, y, z}; return a; }
static inline v3 add(v3 a, v3 b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline v3 mul(v3 a, float s) { return V(a.x * s, a.y * s, a.z * s); }
static inline float dot(v3 a, v3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline v3 cross(v3 a, v3 b) { return V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline v3 norm(v3 a) { return mul(a, 1.f / sqrtf(dot(a, a))); }
static inline float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static inline float ss(float a, float b, float x) { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
#define N 128
static float *WN, *PN;              /* 可以接起來的 3D 雜訊：細胞（蓬蓬的）、柏林 */
static unsigned rs = 12345; static float rf(void) { rs = rs * 1664525u + 1013904223u; return (rs >> 8) / 16777216.f; }
static void noise(void) {
  WN = malloc(N * N * N * 4); PN = malloc(N * N * N * 4); int F = 8; static v3 fp[8][8][8], gd[16][16][16];
  for (int i = 0; i < 512; i++) ((v3 *)fp)[i] = V(rf(), rf(), rf());
  for (int i = 0; i < 4096; i++) { v3 g; do g = V(rf() * 2 - 1, rf() * 2 - 1, rf() * 2 - 1); while (dot(g, g) > 1 || dot(g, g) < .05f); ((v3 *)gd)[i] = norm(g); }
#pragma omp parallel for
  for (int k = 0; k < N; k++) for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) {
    float x = i * F / (float)N, y = j * F / (float)N, z = k * F / (float)N; int a = x, b = y, c = z; float m = 9;
    for (int w = -1; w < 2; w++) for (int v = -1; v < 2; v++) for (int u = -1; u < 2; u++) { v3 q = fp[(c + w) & 7][(b + v) & 7][(a + u) & 7]; float dx = a + u + q.x - x, dy = b + v + q.y - y, dz = c + w + q.z - z, d = dx * dx + dy * dy + dz * dz; if (d < m) m = d; }
    m = sqrtf(m); WN[(k * N + j) * N + i] = 1 - cl(m / .95f, 0, 1);
    float G = 8, X = i * G / N, Y = j * G / N, Z = k * G / N; int A = X, B = Y, C = Z; float fx = X - A, fy = Y - B, fz = Z - C, s = 0;
    for (int w = 0; w < 2; w++) for (int v = 0; v < 2; v++) for (int u = 0; u < 2; u++) { v3 g = gd[(C + w) & 7][(B + v) & 7][(A + u) & 7]; float d = g.x * (fx - u) + g.y * (fy - v) + g.z * (fz - w), U = u ? fx : 1 - fx, VV = v ? fy : 1 - fy, WW = w ? fz : 1 - fz; U = U * U * U * (U * (U * 6 - 15) + 10); VV = VV * VV * VV * (VV * (VV * 6 - 15) + 10); WW = WW * WW * WW * (WW * (WW * 6 - 15) + 10); s += d * U * VV * WW; }
    PN[(k * N + j) * N + i] = s * 1.5f;
  }
}
static inline float tx(const float *t, float x, float y, float z) {        /* 一格 ＝ 1 單位有 8 個細胞；座標用「幾個細胞」 */
  x *= N / 8.f; y *= N / 8.f; z *= N / 8.f; int a = (int)floorf(x), b = (int)floorf(y), c = (int)floorf(z); float u = x - a, v = y - b, w = z - c; int a1 = (a + 1) & (N - 1), b1 = (b + 1) & (N - 1), c1 = (c + 1) & (N - 1); a &= N - 1; b &= N - 1; c &= N - 1;
#define Q(i, j, k) t[((k) * N + (j)) * N + (i)]
  float p = Q(a, b, c) * (1 - u) + Q(a1, b, c) * u, q = Q(a, b1, c) * (1 - u) + Q(a1, b1, c) * u, r = Q(a, b, c1) * (1 - u) + Q(a1, b, c1) * u, s = Q(a, b1, c1) * (1 - u) + Q(a1, b1, c1) * u; p = p * (1 - v) + q * v; r = r * (1 - v) + s * v; return p * (1 - w) + r * w;
}
/* 設定 */
static int W = 512, H = 512, NS = 0, OCT = 4; static float cw = 100, chh = 100, pit = 0, yaw = 0, ext = .6f, per = 0, sA = 10, amp = .5f, soft = 1, fy0 = -1e9, fy1 = -1e9, smk = 3, warp = 0, gain = 2.35f, stepk = 1, wisp = 0, fadeT = 0, hz0 = 1e9, hz1 = 1e9; static v3 cc, sd, sc, at, ab, hzc; static int SPP = 1; static float *S; static float persp = 0; static float cyl = 0, az0, az1, el0, el1;
/* 大形狀：一堆球的平滑聯集，先算成格子 */
static float *GR; static int gx, gy, gz; static v3 g0; static float gs;
static float base(v3 p) { float e = 0; for (int i = 0; i < NS; i++) { float *q = S + i * 5; float dx = p.x - q[0], dy = (p.y - q[1]) / q[4], dz = p.z - q[2]; if (per > 0) dx -= per * roundf(dx / per); float d = sqrtf(dx * dx + dy * dy + dz * dz) - q[3]; if (d < 6 * smk) e += expf(-d / smk); } return e > 1e-9f ? -smk * logf(e) : 6 * smk; }
static inline float sdf(v3 p) {
  if (per > 0) p.x -= per * floorf((p.x - g0.x) / per); float x = (p.x - g0.x) / gs, y = (p.y - g0.y) / gs, z = (p.z - g0.z) / gs; float o = 0;
  if (x < 0) { o += -x; x = 0; } if (y < 0) { o += -y; y = 0; } if (z < 0) { o += -z; z = 0; } if (x > gx - 1.001f) { o += x - gx + 1.001f; x = gx - 1.001f; } if (y > gy - 1.001f) { o += y - gy + 1.001f; y = gy - 1.001f; } if (z > gz - 1.001f) { o += z - gz + 1.001f; z = gz - 1.001f; }
  int a = x, b = y, c = z; float u = x - a, v = y - b, w = z - c; int gxy = gx * gy; const float *t = GR + c * gxy + b * gx + a;
  float p0 = t[0] * (1 - u) + t[1] * u, q = t[gx] * (1 - u) + t[gx + 1] * u, r = t[gxy] * (1 - u) + t[gxy + 1] * u, s = t[gxy + gx] * (1 - u) + t[gxy + gx + 1] * u; p0 = p0 * (1 - v) + q * v; r = r * (1 - v) + s * v; return p0 * (1 - w) + r * w + o * gs;
}
static float MD;
static inline float dens(v3 p, int oc) {
  float d = sdf(p); if (d > MD) return 0; float s = sA, a = amp * sA, n = 0;
  if (warp > 0) { float k = 1 / (sA * (per > 0 ? 1.f : 1.7f)); float q = tx(PN, p.x * k, p.y * k, p.z * k), r = tx(PN, p.x * k + 3.3f, p.y * k + 1.7f, p.z * k + 5.1f), t = tx(PN, p.x * k + 6.1f, p.y * k + 4.7f, p.z * k + 2.3f); p.x += q * warp * sA; p.y += r * warp * sA; p.z += t * warp * sA; }
  for (int i = 0; i < oc; i++) { float k = 1 / s; n += a * (tx(WN, p.x * k + i * 1.37f, p.y * k + i * 2.11f, p.z * k + i * .73f) - .42f); s /= gain; a /= gain; if (n * 1.f + a * 1.2f < d - 0 && i < oc - 1) { if (d - n > a * 1.6f) return 0; } }
  float e = n - d; float sf = soft; if (fy1 > -1e8) { float q = 1 - ss(fy0, fy1, p.y); sf *= 1 + 7 * q; e -= q * wisp * sA; } if (e <= 0) return 0; e = e / sf; e = e > 1 ? 1 : e; e = e * e * (3 - 2 * e); if (fy1 > -1e8 && fadeT > 0) e *= ss(fy0 - fadeT, fy1, p.y); return e;
}
static inline float hg(float c, float g) { float d = 1 + g * g - 2 * g * c; return (1 - g * g) / (d * sqrtf(d)); }
int main(int n, char **v) {
  FILE *f = fopen(v[1], "r"); char k[64]; S = malloc(20000 * 5 * 4); sd = V(-.6, .6, .5); sc = V(3, 2.8, 2.4); at = V(.3, .4, .7); ab = V(.4, .35, .45); int th = 3;
  while (fscanf(f, "%63s", k) == 1) {
#define R1(nm, a) if (!strcmp(k, nm)) { if (fscanf(f, "%f", &a) != 1) return 2; } else
#define R2(nm, a, b) if (!strcmp(k, nm)) { if (fscanf(f, "%f %f", &a, &b) != 2) return 2; } else
#define R3(nm, a) if (!strcmp(k, nm)) { if (fscanf(f, "%f %f %f", &a.x, &a.y, &a.z) != 3) return 2; } else
    if (!strcmp(k, "size")) { if (fscanf(f, "%d %d", &W, &H) != 2) return 2; } else if (!strcmp(k, "oct")) { if (fscanf(f, "%d", &OCT) != 1) return 2; } else if (!strcmp(k, "threads")) { if (fscanf(f, "%d", &th) != 1) return 2; } else if (!strcmp(k, "spp")) { if (fscanf(f, "%d", &SPP) != 1) return 2; } else if (!strcmp(k, "seed")) { if (fscanf(f, "%u", &rs) != 1) return 2; } else if (!strcmp(k, "s")) { float *q = S + NS * 5; if (fscanf(f, "%f %f %f %f %f", q, q + 1, q + 2, q + 3, q + 4) != 5) return 2; NS++; } else
    R3("cam", cc) R2("view", cw, chh) R2("rot", pit, yaw) R1("persp", persp) R1("cyl", cyl) R2("az", az0, az1) R2("el", el0, el1) R3("sun", sd) R3("sunc", sc) R3("top", at) R3("bot", ab) R1("ext", ext) R1("per", per) R1("scale", sA) R1("amp", amp) R1("gain", gain) R1("soft", soft) R2("fade", fy0, fy1) R1("wisp", wisp) R1("fadet", fadeT) R1("smk", smk) R1("warp", warp) R1("step", stepk) R2("haze", hz0, hz1) R3("hazec", hzc) { fprintf(stderr, "? %s\n", k); return 3; }
  }
  fclose(f); omp_set_num_threads(th); noise(); sd = norm(sd); MD = amp * sA * 1.3f; { float a = amp * sA, m = 0; for (int i = 0; i < OCT; i++) { m += a * .58f; a /= gain; } MD = m; }
  v3 lo = V(1e9, 1e9, 1e9), hi = V(-1e9, -1e9, -1e9); for (int i = 0; i < NS; i++) { float *q = S + i * 5, m = q[3] + MD + smk * 2; lo.x = fminf(lo.x, q[0] - m); hi.x = fmaxf(hi.x, q[0] + m); lo.y = fminf(lo.y, q[1] - m * fmaxf(1, q[4])); hi.y = fmaxf(hi.y, q[1] + m * fmaxf(1, q[4])); lo.z = fminf(lo.z, q[2] - m); hi.z = fmaxf(hi.z, q[2] + m); }
  if (per > 0) { lo.x = 0; hi.x = per; } g0 = lo; gs = cbrtf((hi.x - lo.x) * (hi.y - lo.y) * (hi.z - lo.z) / 6e6f); if (per > 0) { gs = per / roundf(per / gs); } gx = (int)((hi.x - lo.x) / gs + .5f) + 1 + (per > 0 ? 1 : 1); gy = (hi.y - lo.y) / gs + 2; gz = (hi.z - lo.z) / gs + 2; GR = malloc((size_t)gx * gy * gz * 4);
#pragma omp parallel for schedule(dynamic, 1)
  for (int c = 0; c < gz; c++) for (int b = 0; b < gy; b++) for (int a = 0; a < gx; a++) GR[((size_t)c * gy + b) * gx + a] = base(V(g0.x + a * gs, g0.y + b * gs, g0.z + c * gs));
  fprintf(stderr, "grid %d %d %d  cell %.3f  MD %.2f  box %.0f..%.0f %.0f..%.0f %.0f..%.0f\n", gx, gy, gz, gs, MD, lo.x, hi.x, lo.y, hi.y, lo.z, hi.z);
  float cp = cosf(pit * .0174533f), sp = sinf(pit * .0174533f), cy = cosf(yaw * .0174533f), sy = sinf(yaw * .0174533f); v3 fw = V(sy * cp, -sp, -cy * cp), rt = V(cy, 0, sy), up = cross(rt, fw); float *O = calloc((size_t)W * H * 4, 4); float base_st = sA / powf(gain, OCT - 1) * .55f * stepk; int done = 0; float diag = sqrtf((hi.x - lo.x) * (hi.x - lo.x) + (hi.y - lo.y) * (hi.y - lo.y) + (hi.z - lo.z) * (hi.z - lo.z));
#pragma omp parallel for schedule(dynamic, 2)
  for (int j = 0; j < H; j++) { unsigned r = j * 7919u + 17; for (int i = 0; i < W; i++) { float C[4] = {0, 0, 0, 0}; for (int q = 0; q < SPP; q++) {
    r = r * 1664525u + 1013904223u; float jx = (r >> 8) / 16777216.f; r = r * 1664525u + 1013904223u; float jy = (r >> 8) / 16777216.f; r = r * 1664525u + 1013904223u; float jt = (r >> 8) / 16777216.f; if (SPP == 1) jx = jy = .5f;
    float u = ((i + jx) / W - .5f) * cw, w = (.5f - (j + jy) / H) * chh; v3 o, d; if (cyl > 0) { float a = (az0 + (az1 - az0) * (i + jx) / W) * .01745329f, e = (el1 - (el1 - el0) * (j + jy) / H) * .01745329f; o = cc; d = V(sinf(a) * cosf(e), sinf(e), -cosf(a) * cosf(e)); } else if (persp > 0) { o = cc; d = norm(add(mul(fw, persp), add(mul(rt, u), mul(up, w)))); } else { d = fw; o = add(cc, add(mul(rt, u), mul(up, w))); }
    /* 跟盒子相交 */
    float t0 = 0, t1 = 1e9; { float a, b; v3 L = lo, Hh = hi; if (per > 0) { L.x = -1e9; Hh.x = 1e9; }
#define AX(m) if (fabsf(d.m) > 1e-6f) { a = (L.m - o.m) / d.m; b = (Hh.m - o.m) / d.m; if (a > b) { float x = a; a = b; b = x; } if (a > t0) t0 = a; if (b < t1) t1 = b; } else if (o.m < L.m || o.m > Hh.m) t1 = -1;
      AX(x) AX(y) AX(z) }
    if (t1 <= t0) continue; float t = t0, Tr = 1, cR = 0, cG = 0, cB = 0, ct = dot(d, sd), dep = 0; float st = base_st; int first = 1;
    float ph[3], ga = 1; for (int m = 0; m < 3; m++) { ph[m] = .55f * hg(ct, .62f * ga) + .45f * hg(ct, -.22f * ga); ga *= .5f; }
    while (t < t1 && Tr > .006f) { v3 p = add(o, mul(d, t)); float s = sdf(p); if (s > MD + st) { t += (s - MD) * .9f + .02f; first = 1; continue; } if (first) { t += jt * st; first = 0; p = add(o, mul(d, t)); }
      float de = dens(p, OCT); if (de <= 0) { t += st; continue; }
      float sg = de * ext;
      /* 往太陽走 */
      float tau = 0, l = st * 1.2f, lt = l * (.3f + .7f * jt); for (int m = 0; m < 26; m++) { v3 q = add(p, mul(sd, lt)); if (sdf(q) > MD) { float e = sdf(q) - MD; lt += fmaxf(e, l); if (lt > diag) break; continue; } int oc = OCT - (m > 3) - (m > 9); tau += dens(q, oc < 2 ? 2 : oc) * ext * l; lt += l; l *= 1.22f; if (tau > 60 || lt > diag) break; }
      /* 天空光：往上、往下各看幾步 */
      float ta = 0, tb = 0; l = sA * .22f; lt = l * (.4f + jt * .6f); for (int m = 0; m < 5; m++) { ta += dens(add(p, V(-lt * .25f, lt, lt * .35f)), 3) * ext * l; tb += dens(add(p, V(lt * .1f, -lt, lt * .5f)), 2) * ext * l; lt += l; l *= 1.6f; }
      float L = 0, a = 1, b = 1; for (int m = 0; m < 3; m++) { L += a * ph[m] * expf(-tau * b); a *= .52f; b *= .30f; } L *= (1 - .55f * expf(-(tau * .9f + sg * st * 2) * 1.0f));
      float A = .75f * expf(-ta * .22f) + .25f * expf(-ta * .05f), B = .7f * expf(-tb * .25f) + .3f * expf(-tb * .06f);
      float r0 = L * sc.x + A * at.x + B * ab.x, g1 = L * sc.y + A * at.y + B * ab.y, b1 = L * sc.z + A * at.z + B * ab.z; float al = 1 - expf(-sg * st); cR += Tr * al * r0; cG += Tr * al * g1; cB += Tr * al * b1; dep += Tr * al * t; Tr *= 1 - al; t += st;
    }
    float al = 1 - Tr; if (al > 1e-4f) { dep /= al; if (hz1 < 1e8) { float h = cl((dep - hz0) / (hz1 - hz0), 0, 1); cR = cR * (1 - h) + hzc.x * h * al; cG = cG * (1 - h) + hzc.y * h * al; cB = cB * (1 - h) + hzc.z * h * al; } } C[0] += cR; C[1] += cG; C[2] += cB; C[3] += al; }
    float *P = O + ((size_t)j * W + i) * 4; for (int q = 0; q < 4; q++) P[q] = C[q] / SPP; }
#pragma omp atomic
    done++; if (!omp_get_thread_num() && j % 64 == 0) { fprintf(stderr, "\r%d/%d", done, H); fflush(stderr); } }
  f = fopen(v[2], "wb"); fwrite(O, 4, (size_t)W * H * 4, f); fclose(f); fprintf(stderr, "\r%s %dx%d ok\n", v[2], W, H); return 0;
}
