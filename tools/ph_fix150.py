# tools/ph_fix150.py — 2026-12-27 第一百五十次（老師訊息 100）：課本單字「拼讀」的那一塊唸錯
#   老師：「Thi、ha：拼讀出來的發音錯誤，請修正。」「angry 的 n：雙語注音是 ㄥ，KK 是 ŋ。」
#   量到的原因：thi、ha、fi 開頭的 th、h、f 幾乎沒有聲音（只剩後面的母音），thi 的母音還會從 ㄝ 滑到 一。
#   做法：先唸一個真的字的開頭（前面加一個停頓，開頭的子音才會完整），切到母音結束、還沒閉起來的地方；量子音多長多大聲、母音的共鳴位置（F1 F2），挑最準的一個；子音太小聲就加大。
#   用法：TTS_MODELS=<模型> python3 tools/ph_fix150.py [輸出資料夾] [只做哪幾個]
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts_gen as T
SR = 22050
def lpc_formants(f):      # 跟 ph_fix49.py 一樣（這裡自己放一份，不用裝別的東西）
    f = np.append(f[0], f[1:] - 0.97 * f[:-1]) * np.hamming(len(f)); p = 18; r = np.correlate(f, f, 'full')[len(f) - 1:len(f) + p]
    if r[0] <= 0: return []
    a = np.zeros(p + 1); a[0] = 1; e = r[0]
    for i in range(1, p + 1):
        k = -(r[i] + np.dot(a[1:i], r[i - 1:0:-1])) / e; a[1:i + 1] += k * a[i - 1::-1][:i]; e *= (1 - k * k)
    fs = sorted((np.angle(z) * SR / (2 * np.pi), -np.log(abs(z)) * SR / np.pi) for z in np.roots(a) if z.imag > 0)
    return [x for x, bw in fs if x > 200 and bw < 400]
def level(y, tgt):        # 有聲音的地方平均音量 ＝ tgt，最大不超過 0.9
    y = np.asarray(y, dtype=np.float32); f = 441; n = len(y) // f; r = np.sqrt((y[:n * f].reshape(n, f) ** 2).mean(1)); act = np.sqrt((r[r > r.max() * .1] ** 2).mean()); y = y * (tgt / act); pk = np.abs(y).max(); return y * (.9 / pk) if pk > .9 else y
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'phonics', 'au'); ONLY = sys.argv[2:]
HOP = int(SR * .005); WIN = int(SR * .02)
def frames(y):
    n = max(1, (len(y) - WIN) // HOP); E = np.zeros(n); Z = np.zeros(n); L = np.zeros(n)
    for i in range(n):
        w = y[i * HOP:i * HOP + WIN]; E[i] = np.sqrt((w ** 2).mean()) + 1e-7; Z[i] = ((w[1:] * w[:-1]) < 0).mean(); s = np.abs(np.fft.rfft(w * np.hanning(len(w)))) ** 2; fr = np.fft.rfftfreq(len(w), 1 / SR); L[i] = s[(fr > 90) & (fr < 900)].sum() / (s.sum() + 1e-12)
    return E, Z, L
def f12(y, a, b):
    A, B = [], []
    for i in range(a, b, 2):
        f = lpc_formants(y[i * HOP:i * HOP + int(SR * .025)])
        if len(f) >= 2: A.append(f[0]); B.append(f[1])
    return (float(np.median(A)), float(np.median(B))) if A else (0, 0)
# 名字: (音標們, 子音種類, 母音目標 F1 F2, 子音最少幾毫秒, 子音比母音小幾 dB)
JOB = {
 'cv_thin_0': (['θθθˈɪk.', 'θθθˈɪɡ.', 'θθˈɪk.', 'θθθˈɪkt.', 'θθθˈɪks.'], 'fr', (560, 2350), 90, -19),
 'sy_happy_0': (['hhhˈæp.', 'hhˈæp.', 'hhhˈæt.', 'hhhˈæps.', 'hhˈæt.'], 'fr', (810, 1880), 60, -13),
 'sy_happy_1': (['pˈiː.', 'pˈiːk.', 'pˈiːs.', 'pˈiːp.', 'pʰˈiː.'], 'fr', (310, 2850), 35, -12),
 'cv_fish_0': (['ffˈɪk.', 'fffˈɪk.', 'ffˈɪɡ.', 'ffˈɪks.', 'fˈɪk.'], 'fr', (560, 2350), 90, -14),
}
def cut(y, kind):
    """最後一塊（停頓以後）：子音開始 ➜ 母音結束（閉起來以前）"""
    E, Z, L = frames(y); pk = E.max(); db = 20 * np.log10(E / pk); n = len(E)
    sil = db < -46; i = n - 1
    v = [k for k in range(n) if db[k] > -14 and L[k] > .45]
    if not v: return None
    # 最後一段連續的母音
    e = v[-1]; s = e
    while s > 0 and (db[s - 1] > -20 and L[s - 1] > .35): s -= 1
    # 往前找子音：一直到安靜
    c = s
    while c > 0 and not (sil[c - 1] and sil[max(0, c - 2)] and sil[max(0, c - 3)]): c -= 1
    if (s - c) * 5 > 330: return None
    return c, s, e, E, db
def run(name):
    phs, kind, (t1, t2), mn, rel = JOB[name]; best = None; tried = 0
    for k in range(int(os.environ.get('N', 80))):
        ph = phs[k % len(phs)]; sp = [.72, .66, .78, .6][(k // len(phs)) % 4]; y = T.hf_raw(ph, 0, sp * T.HFBASE); r = cut(y, kind)
        if not r: continue
        c, s, e, E, db = r; cons = (s - c) * 5; vow = (e - s) * 5
        if cons < mn or vow < 130: continue
        a, b = s + (e - s) // 5, s + (e - s) * 4 // 5; F1, F2 = f12(y, a, b)
        G1 = f12(y, s + 4, s + (e - s) // 3); G2 = f12(y, s + (e - s) * 2 // 3, e - 3)
        drift = abs(G1[0] - G2[0]) + abs(G1[1] - G2[1]) * .3; cl = float(np.median(E[c + 1:s]) / np.median(E[a:b])); cdb = 20 * np.log10(cl + 1e-6)
        sc = max(0, F1 - t1) / 50 + max(0, t1 - F1 - 60) / 60 + abs(F2 - t2) / 160 + drift / 160 + max(0, -26 - cdb) / 4 - min(cons, 150) / 100 - min(vow, 220) / 200; tried += 1
        if best is None or sc < best[0]: best = (sc, y, c, s, e, cdb, cons, vow, F1, F2, ph, sp)
    if not best: print(name, '找不到'); return
    sc, y, c, s, e, cdb, cons, vow, F1, F2, ph, sp = best; a = max(0, c * HOP - int(.006 * SR)); z = min(len(y), e * HOP + WIN); w = np.array(y[a:z], dtype=np.float32); m = (s * HOP - a)
    g = np.ones(len(w), dtype=np.float32); up = 10 ** (max(0, min(18, rel - cdb)) / 20); r = int(.018 * SR); g[:max(1, m - r)] = up; lo = max(1, m - r); g[lo:m] = np.linspace(up, 1, m - lo); w *= g      # 子音加大，母音不動
    fi = int(.012 * SR); w[:fi] *= np.linspace(0, 1, fi); fo = int(.045 * SR); w[-fo:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fo))); w = np.concatenate([np.zeros(int(.04 * SR), dtype=np.float32), w, np.zeros(int(.05 * SR), dtype=np.float32)]); w = level(w, .08)
    T.mp3(w, SR, os.path.join(OUT, name + '.mp3')); print(name, ph, 'spd %.2f' % sp, '子音 %dms %.0f➜%.0fdB' % (cons, cdb, max(cdb, min(rel, cdb + 18))), '母音 %dms F1 %d F2 %d' % (vow, F1, F2), '試', tried)
def ang():
    '''angry 的 an ＝ ㄝㄚ ㄥ（KK æŋ）：整塊唸，尾巴一定是鼻音 ŋ（嘴巴不閉、舌頭不頂前面）；拿母音最長、尾巴鼻音最長的'''
    best = None
    for k in range(int(os.environ.get('N', 80)) // 2):
        y = T.hf_raw(['ˈæŋ.', 'ˈæŋŋ.', 'ˈæŋk.'][k % 3], 0, [.7, .62, .78][k % 3 - 1] * T.HFBASE); E, Z, L = frames(y); db = 20 * np.log10(E / E.max()); v = [i for i in range(len(E)) if db[i] > -18 and L[i] > .35]
        if len(v) < 40: continue
        a, b = v[0], v[-1]; F = f12(y, a + 3, a + (b - a) // 3); G = f12(y, b - (b - a) // 4, b - 2); sc = abs(F[0] - 800) / 60 + abs(F[1] - 1950) / 200 + max(0, G[0] - 420) / 60 - min((b - a) * 5, 420) / 120
        if best is None or sc < best[0]: best = (sc, y, a, b, F, G, k % 3)
    sc, y, a, b, F, G, k = best; w = np.array(y[max(0, a * HOP - int(.01 * SR)):b * HOP + WIN], dtype=np.float32); fi = int(.012 * SR); w[:fi] *= np.linspace(0, 1, fi); fo = int(.07 * SR); w[-fo:] *= (.5 + .5 * np.cos(np.linspace(0, np.pi, fo)))
    w = level(np.concatenate([np.zeros(int(.04 * SR), dtype=np.float32), w, np.zeros(int(.05 * SR), dtype=np.float32)]), .08); T.mp3(w, SR, os.path.join(OUT, 'sy_angry_0.mp3')); print('sy_angry_0', '%dms' % ((b - a) * 5), 'æ %d/%d' % F, 'ŋ %d/%d' % G, k)
def up(name, rel, src=None):
    '''整個字不重做，只把開頭那個太小聲的子音加大到「比母音小 rel dB」（thin 的 th）'''
    import subprocess
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', src or os.path.join(ROOT, 'phonics', 'au', name + '.mp3'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], stdout=subprocess.PIPE); y = np.frombuffer(r.stdout, dtype=np.float32).copy(); E, Z, L = frames(y); db = 20 * np.log10(E / E.max())
    s = next(i for i in range(len(E)) if db[i] > -14 and L[i] > .45); c = s
    while c > 0 and db[c - 1] > -50: c -= 1
    now = 20 * np.log10(np.median(E[c:s - 2]) / np.median(E[s + 4:s + 24])); g = 10 ** (max(0, min(20, rel - now)) / 20); m = s * HOP; r2 = int(.02 * SR); k = np.ones(len(y), dtype=np.float32); a0 = max(0, c * HOP - int(.01 * SR)); k[a0:m - r2] = g; k[m - r2:m] = np.linspace(g, 1, r2); k[:a0] = 1
    y *= k; T.mp3(y, SR, os.path.join(OUT, name + '.mp3')); print(name, '子音 %dms %.0f➜%.0fdB' % ((s - c) * 5, now, now + 20 * np.log10(g)))
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for n in (ONLY or list(JOB) + ['sy_angry_0', 'bk_thin']): ang() if n == 'sy_angry_0' else up(n, -19) if n == 'bk_thin' else run(n)
