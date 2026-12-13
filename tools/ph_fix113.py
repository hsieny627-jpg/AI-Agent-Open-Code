# tools/ph_fix111.py — 2026-12-13 第一百一十三次 老師 7：Ll Rr Mm Nn 字首 音＋Rr 字尾 音 暫時 換成 老師 錄音（ref/audio/teacher_20261213）；舊 的 保留 在 listen/2026-12-13_P113/old。做法 跟 ph_fix77.py 一樣
#   ay ➜ s_ai（ㄝ一）、ng ➜ s_ng、ʒ ➜ s_zh、V ➜ s_v、e ➜ s_eh（ㄝ）、ou ➜ s_ou（ㄝㄠ）、Z ➜ s_z、u_e ➜ s_yu（一ㄨ）、w ➜ s_w
#   錄音 裡 同 一個 聲音 唸 了 好幾次（e、ou 三次；ay ng u_e ʒ 兩次）➜ 只 取 第一個 聲音；切掉 前後 沒 聲音、短 淡入 淡出、音量 跟 網站 原本 一樣（照 ph_fix74.py）
#   原本 的 留 在 listen/2026-12-07_P77/v76/
import os, sys, shutil, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import subprocess
SR = 22050   # 跟 ph_iso.py 一樣；這 一支 不 需要 tts_gen（雲端 沒有 sherpa_onnx／lameenc）＝ 用 ffmpeg 讀寫
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, dtype=np.float32).copy()
def fade(y, fi, fo):
    y = y.copy(); a = min(len(y), int(SR * fi)); b = min(len(y), int(SR * fo))
    if a: y[:a] *= (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a)))
    if b: y[-b:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, b)))
    return y
def act_rms(y):
    w = int(SR * .02); fr = np.array([np.sqrt(np.mean(y[i:i + w] ** 2)) for i in range(0, max(1, len(y) - w), w)])
    a = fr[fr > fr.max() * 0.1]; return float(np.sqrt(np.mean(a ** 2))) if len(a) else 1e-9
def level(y, tgt):
    y = y * (tgt / act_rms(y)); pk = np.abs(y).max(); return y * (0.9 / pk) if pk > 0.9 else y
class T:
    @staticmethod
    def mp3(y, sr, path):
        pcm = (np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()
        subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k', path], input=pcm, check=True)
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); AU = os.path.join(ROOT, 'phonics', 'au')
SRC = os.path.join(ROOT, 'ref', 'audio', 'teacher_20261213')
LI = os.path.join(ROOT, 'listen', '2026-12-13_P113'); OLD = os.path.join(LI, 'old'); os.makedirs(OLD, exist_ok=True)
MAP = (('s_l', 'l'), ('s_r', 'r'), ('s_m', 'm'), ('s_n', 'n'), ('s_rr', 'r_final'))
def first_seg(y, thr=0.04, gap=0.18, minlen=0.08):
    """第一個 聲音（中間 安靜 超過 gap 秒 ＝ 下一個 聲音）"""
    win = int(SR * 0.01); n = len(y) // win
    e = np.array([np.sqrt(np.mean(y[i * win:(i + 1) * win] ** 2)) for i in range(n)])
    on = e > thr * e.max(); segs = []; i = 0
    while i < n:
        if on[i]:
            j = i; last = i
            while j < n and (on[j] or (j - last) * 0.01 < gap):
                if on[j]: last = j
                j += 1
            segs.append((i, last + 1)); i = j
        else: i += 1
    segs = [s for s in segs if (s[1] - s[0]) * 0.01 >= minlen] or segs
    a, b = segs[0]; return y[max(0, a * win - int(.01 * SR)):min(len(y), b * win + int(.02 * SR))], len(segs)
out = {}
for c, f in MAP:
    o = os.path.join(OLD, c + '.mp3')
    ref = os.path.join(AU, 's_r.mp3' if c == 's_rr' else c + '.mp3')
    if c != 's_rr' and not os.path.exists(o): shutil.copy(ref, o)
    if c == 's_rr' and not os.path.exists(o): shutil.copy(os.path.join(AU, 's_er.mp3'), os.path.join(OLD, 's_er_字尾r以前用的.mp3')); o = os.path.join(OLD, 's_r.mp3')
    y, k = first_seg(load(os.path.join(SRC, f + '.mp3')))
    y = level(fade(y, .004, .04).astype(np.float32), act_rms(load(o)))
    T.mp3(y, SR, os.path.join(LI, c + '.mp3')); shutil.copy(os.path.join(LI, c + '.mp3'), os.path.join(AU, c + '.mp3'))
    out[c] = [f, round(len(y) / SR, 3), k]
json.dump(out, open(os.path.join(LI, '_out.json'), 'w')); print(out)
