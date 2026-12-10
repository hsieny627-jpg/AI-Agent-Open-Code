# tools/h_meas.py — 第九十四次：量 字首 h 的 單字 音檔 h 那一段（老師：hat 聽起來 像 at）
#   h ＝ 不 震動 的 氣聲：母音 開始 以前、比 背景 大聲 的 那一段。量 長度（毫秒）和 音量（÷ 母音 音量）。
import sys, json, subprocess, numpy as np
SR = 22050; W = int(SR * .005)
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, dtype=np.float32).copy()
def meas(y):
    n = len(y) // W
    if n < 10: return None
    f = y[:n * W].reshape(n, W); e = np.sqrt((f ** 2).mean(1)) + 1e-9
    z = (np.abs(np.diff(np.sign(f), axis=1)) > 0).mean(1)
    vv = np.where((e > e.max() * .3) & (z < .15))[0]
    if not len(vv): return None
    v = int(vv[0]); vr = float(e[v:v + 16].mean())
    i = v - 1; gap = 0
    while i >= 0:
        if e[i] > vr * .02 and z[i] >= .12: gap = 0
        elif gap < 1 and e[i] > vr * .02: gap += 1
        else: break
        i -= 1
    seg = e[i + 1:v]
    if not len(seg): return [0, 0.0]
    return [len(seg) * 5, round(float(np.sqrt((seg ** 2).mean())) / vr, 3)]
out = {}
for p in sys.argv[1:]:
    try: out[p] = meas(load(p))
    except Exception as x: out[p] = None
print(json.dumps(out))
