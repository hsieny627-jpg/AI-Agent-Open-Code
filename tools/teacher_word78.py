# tools/teacher_word78.py — 老師 錄 的 單字（2026-12-07 第七十八次：is）➜ 秒懂 頁（lesson/_wpop.js）用 的 檔 phonics/au/tw_<字>.mp3
#   python3 tools/teacher_word78.py   （原始 檔 ref/audio/teacher_20261207b/，不 改）
# 做法 跟 tools/teacher_audio69.py 一樣：剪 前後 空白、音量 跟 網站 美式 語音 一樣、淡入 淡出、22050 Hz 單聲道 64 kbps
import os, sys, json, numpy as np, lameenc, importlib.util
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'tools/teacher_audio69.py'), encoding='utf-8').read().replace('\nmain()', '\n')
M = {'__file__': os.path.join(ROOT, 'tools/teacher_audio69.py')}; exec(src, M)
SRC = os.path.join(ROOT, 'ref/audio/teacher_20261207b'); OUT = os.path.join(ROOT, 'phonics/au'); SR = M['SR']; T = M['target']()
man = {}
for fn in sorted(os.listdir(SRC)):
    if not fn.endswith('.mp3'): continue
    k = fn[:-4].lower(); x = M['load'](os.path.join(SRC, fn)); rms, r, n, th = M['speech_rms'](x)
    on = np.where(r > th)[0]; a = max(0, on[0] * n - int(.06 * SR)); b = min(len(x), (on[-1] + 1) * n + int(.14 * SR)); y = x[a:b] * (T / rms)
    pk = np.abs(y).max(); lim = 10 ** (-1 / 20)
    if pk > lim: y = y * (lim / pk)
    f = int(.015 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    enc = lameenc.Encoder(); enc.set_bit_rate(64); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2)
    open(os.path.join(OUT, 'tw_' + k + '.mp3'), 'wb').write(enc.encode((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()) + enc.flush())
    man[k] = round(len(y) / SR, 3); print(k, round(len(x) / SR, 2), '➜', man[k], '秒')
json.dump(man, open(os.path.join(OUT, 'tw.json'), 'w'))
