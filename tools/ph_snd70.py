# tools/ph_snd70.py — 2026-12-03 第七十次 試用 6：air（ㄝㄦ）、ear（一ㄦ）新 候選（老師：第六十六次 A／B／C 都 不好）
#   這次 換 做法（不 再 用 單獨 拉長 的 音標）：
#   D 女聲 ＝ 整個 英文 字 自然 地 唸（air.／ear.，像 唸 單字）
#   E 男聲 ＝ 同上
#   F 女聲 ＝ 唸 hair／hear，再 把 前面 的 h（氣音）切掉（母音 開頭 自然）
#   G 女聲 ＝ 母音 拉 清楚 再 捲舌（ɛ＋ɚ／i＋ɚ：ㄝ…ㄦ、一…ㄦ 聽得 出 兩段）
#   現在 網站 用 的 ＝ phonics/au/s_air.mp3、s_ear.mp3（灰色）。老師 選 了 才 換 進 網站。
# 用法：TTS_MODELS=<模型> python3 tools/ph_snd70.py   ➜ listen/2026-12-03_P70/
import os, sys, shutil, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts_gen as T
from ph_iso import SR
from ph_iso50 import fade, level, load, act_rms
from ph_fix56 import trim
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); AU = os.path.join(ROOT, 'phonics', 'au'); LI = os.path.join(ROOT, 'listen', '2026-12-03_P70')
tgV = act_rms(load(os.path.join(AU, 's_eh.mp3')))
def put(c, y): y = level(fade(y.astype(np.float32), .015, .06), tgV); T.mp3(y, SR, os.path.join(LI, c + '.mp3')); return round(len(y) / SR, 2)
def best(ph, v, sp, n=3): return max([trim(T.hf_raw(ph, v, sp * T.HFBASE), 0.03) for _ in range(n)], key=len)
def cut_h(y):
    """h ＝ 氣音（高頻 多、沒有 低頻 的 聲帶 振動）➜ 找到 低頻 能量 開始 穩定 的 地方 從 那裡 開始"""
    n = int(SR * .01); lo = []
    for i in range(0, len(y) - n, n):
        F = np.abs(np.fft.rfft(y[i:i + n] * np.hanning(n))); f = np.fft.rfftfreq(n, 1 / SR); lo.append(F[(f > 80) & (f < 900)].sum() / (F.sum() + 1e-9))
    e = [np.sqrt(np.mean(y[i:i + n] ** 2)) for i in range(0, len(y) - n, n)]; m = max(e)
    for k in range(len(lo) - 3):
        if all(lo[k + j] > .55 and e[k + j] > m * .25 for j in range(3)): return y[max(0, k * n - int(SR * .005)):]
    return y
out = {}
for w, word, hw, sl in (('air', 'ˈɛɹ.', 'hˈɛɹ.', 'ˈɛːɚ'), ('ear', 'ˈɪɹ.', 'hˈɪɹ.', 'ˈiːɚ')):
    out[w + '_D'] = put('s_' + w + '_D', best(word, 0, 0.8))
    out[w + '_E'] = put('s_' + w + '_E', best(word, 1, 0.8))
    out[w + '_F'] = put('s_' + w + '_F', cut_h(best(hw, 0, 0.8)))
    out[w + '_G'] = put('s_' + w + '_G', best(sl, 0, 0.65))
    shutil.copy(os.path.join(AU, 's_' + w + '.mp3'), os.path.join(LI, 's_' + w + '_old.mp3'))
print(out)
