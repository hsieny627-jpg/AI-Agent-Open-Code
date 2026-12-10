# tools/h_fix94.py — 2026-12-09 第九十四次：老師「hat 及 字首 為 h 的 單字 都 聽得到 h 的 聲音」
#   量了 全站 字首 h 的 單字 535 個：508 個 h 只有 5～30 毫秒、音量 不到 母音 的 1 成（電腦 語音 的 h 太 輕）。
#   做法 ＝ 第九十三次 修 az_hat 的 同一招：前面 接 老師 錄音 的 h（phonics/au/s_h.mp3 最 響 的 0.13 秒，音量 ＝ 母音 的 4 成），
#   從 母音（有 震動）開始 的 地方 接 回 原本 的 字。已經 夠 清楚 的（≧ 70 毫秒、≧ 母音 15%）不 動。
#   用法：python3 tools/h_fix94.py 清單.json   （清單 ＝ [[檔案, 單字], …]）；試聽 舊／新 放 listen/2026-12-09_P94/
import os, sys, json, shutil, subprocess, numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SR = 22050; W = int(SR * .005)
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, dtype=np.float32).copy()
def save(y, p):
    pcm = (np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k', p], input=pcm, check=True)
def fade(y, fi, fo):
    y = y.copy(); a = int(SR * fi); b = int(SR * fo)
    if a: y[:a] *= np.linspace(0, 1, a)
    if b: y[-b:] *= np.linspace(1, 0, b)
    return y
def frames(y):
    n = len(y) // W; f = y[:n * W].reshape(n, W)
    return np.sqrt((f ** 2).mean(1)) + 1e-9, (np.abs(np.diff(np.sign(f), axis=1)) > 0).mean(1)
def meas(y):
    e, z = frames(y); vv = np.where((e > e.max() * .3) & (z < .15))[0]
    if not len(vv): return None
    v = int(vv[0]); vr = float(e[v:v + 16].mean())
    while v > 0 and z[v - 1] < .15 and e[v - 1] > vr * .08: v -= 1    # 母音 慢慢 變大 的 開頭 也 算 母音
    i = v - 1; gap = 0
    while i >= 0:
        if e[i] > vr * .02 and z[i] >= .12: gap = 0
        elif gap < 1 and e[i] > vr * .02: gap += 1
        else: break
        i -= 1
    seg = e[i + 1:v]
    return [len(seg) * 5, round(float(np.sqrt((seg ** 2).mean())) / vr, 3) if len(seg) else 0.0, v, vr]
def good(m): return m and m[0] >= 70 and m[1] >= .15
# 老師 的 h：最 響 那裡 往前 一點 開始 的 0.13 秒
hh = load(os.path.join(ROOT, 'phonics', 'au', 's_h.mp3')); e, _ = frames(hh); on = int(np.where(e > e.max() * .5)[0][0])
HH = fade(hh[on * W:on * W + int(SR * .13)], .01, .03)
def fix(y):
    m = meas(y); v, vr = m[2], m[3]
    body = fade(y[max(0, v - 1) * W:], .012, 0)
    h2 = HH * (vr * .4 / float(np.sqrt(np.mean(HH ** 2)))); ov = int(SR * .015)
    z = np.concatenate([np.zeros(int(SR * .05), np.float32), h2[:-ov], h2[-ov:] + body[:ov], body[ov:]]).astype(np.float32)
    pk = float(np.abs(y).max()); return z * (min(pk, .95) / max(1e-6, float(np.abs(z).max())))
if __name__ == '__main__':
    L = json.load(open(sys.argv[1])); LI = os.path.join(ROOT, 'listen', '2026-12-09_P94'); os.makedirs(os.path.join(LI, 'old'), exist_ok=True)
    out = {}; seen = set()
    for p, wd in L:
        if p in seen: continue
        seen.add(p); fp = os.path.join(ROOT, p); bk = os.path.join(LI, 'old', p.replace('/', '__'))
        y = load(bk if os.path.exists(bk) else fp); m = meas(y)
        if m is None: out[p] = ['skip-none']; continue
        if good(m): out[p] = ['ok', m[0], m[1]]; continue
        if not os.path.exists(bk): shutil.copy(fp, bk)
        z = fix(load(bk)); save(z, fp); m2 = meas(load(fp))
        out[p] = ['fix', m[0], m[1], m2 and m2[0], m2 and m2[1], round(len(z) / SR, 3)]
    json.dump(out, open(os.path.join(LI, '_out.json'), 'w'), ensure_ascii=False)
    print(json.dumps({k: sum(1 for v in out.values() if v[0] == k) for k in ('fix', 'ok', 'skip-none')}))
    bad = [k for k, v in out.items() if v[0] == 'fix' and not (v[3] and v[3] >= 70 and v[4] >= .15)]
    print('修完 還是 不夠：', len(bad), bad[:10])
