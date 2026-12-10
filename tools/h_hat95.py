# tools/h_hat95.py — 2026-12-10 第九十五次：老師「hat 的 h 稍微 聽到，但 還 不夠 清楚」➜ 做 A／B／C 三種 給 老師 選（不 改 網站，選 了 才 換）
#   三種 都 ＝ 老師 錄音 的 h（phonics/au/s_h.mp3）接 現在 az_hat 的 母音（a 開始 的 地方），只 差 h 的「長度」和「音量（母音 的 幾成）」。
#   用法：python3 tools/h_hat95.py   ➜ listen/2026-12-10_P95/{now,A,B,C}.mp3 ＋ _asr.json（電腦 聽寫 還 聽 成 hat 嗎）
import os, sys, json, shutil, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h_fix94 import load, save, fade, frames, meas, ROOT, SR, W
import asr_lib
LI = os.path.join(ROOT, 'listen', '2026-12-10_P95'); os.makedirs(LI, exist_ok=True)
src = os.path.join(ROOT, 'phonics', 'au', 'az_hat.mp3'); y = load(src); m = meas(y); v, vr = m[2], m[3]
hh = load(os.path.join(ROOT, 'phonics', 'au', 's_h.mp3')); e, _ = frames(hh); on = int(np.where(e > e.max() * .5)[0][0])
def mk(dur, ratio):
    H = fade(hh[max(0, on * W - int(SR * .01)):on * W + int(SR * dur)], .015, .03)
    H = H * (vr * ratio / float(np.sqrt(np.mean(H ** 2)))); body = fade(y[max(0, v - 1) * W:], .012, 0); ov = int(SR * .015)
    z = np.concatenate([np.zeros(int(SR * .05), np.float32), H[:-ov], H[-ov:] + body[:ov], body[ov:]]).astype(np.float32)
    return z * (min(float(np.abs(y).max()), .95) / max(1e-6, float(np.abs(z).max())))
V = {'A': (.12, .7), 'B': (.12, .85), 'C': (.12, 1.0)}   # 試 過 一格 一格：h ≧ 0.14 秒 或 太 大聲，電腦 聽寫 就 聽 成 at（像 另外 一口 氣）
shutil.copy(src, os.path.join(LI, 'now.mp3')); out = {'now': [m[0], m[1], asr_lib.hear(y, SR)]}
for k, (d, r) in V.items():
    z = mk(d, r); p = os.path.join(LI, k + '.mp3'); save(z, p); m2 = meas(load(p)); out[k] = [m2 and m2[0], m2 and m2[1], asr_lib.hear(load(p), SR), d, r]
json.dump(out, open(os.path.join(LI, '_asr.json'), 'w'), ensure_ascii=False); print(out)
