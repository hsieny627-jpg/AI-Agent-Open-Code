# tools/ph_fix74.py — 2026-12-06 第七十四次：老師 上傳 的 錄音 換 進 拼音 地圖（＋全部 自然 發音 頁 共用 的 phonics/au）
#   s_h ＝ ref/audio/teacher_20261206b/h.mp3、s_th（thin 不 震動）＝ th_voiceless.mp3、s_dh（this 會 震動）＝ th_voiced.mp3
#   只 切掉 前後 沒 聲音、短 淡入 淡出、音量 調 成 跟 網站 原本 一樣（照 ph_fix62.py）。原本 的 留 在 listen/2026-12-06_P74/v73/
import os, sys, shutil, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts_gen as T
from ph_iso import SR
from ph_iso50 import fade, level, load, act_rms
def trim(y, thr=0.03):   # 同 ph_fix56.trim（那 一支 要 pyworld）
    a = np.where(np.abs(y) > thr * np.abs(y).max())[0]; return y[a[0]:a[-1] + 1]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); AU = os.path.join(ROOT, 'phonics', 'au')
LI = os.path.join(ROOT, 'listen', '2026-12-06_P74'); OLD = os.path.join(LI, 'v73'); os.makedirs(OLD, exist_ok=True)
out = {}
for c, f in (('s_h', 'h'), ('s_th', 'th_voiceless'), ('s_dh', 'th_voiced')):
    o = os.path.join(OLD, c + '.mp3')
    if not os.path.exists(o): shutil.copy(os.path.join(AU, c + '.mp3'), o)
    y = trim(load(os.path.join(ROOT, 'ref', 'audio', 'teacher_20261206b', f + '.mp3')), 0.02)
    y = level(fade(y, .004, .04).astype(np.float32), act_rms(load(o)))
    T.mp3(y, SR, os.path.join(LI, c + '.mp3')); shutil.copy(os.path.join(LI, c + '.mp3'), os.path.join(AU, c + '.mp3'))
    out[c] = round(len(y) / SR, 3)
json.dump(out, open(os.path.join(LI, '_out.json'), 'w')); print(out)
