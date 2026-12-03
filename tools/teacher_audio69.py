# tools/teacher_audio69.py — 老師 錄 的 主詞／主詞＋be／縮寫 21 個 錄音（第七十一次 加 they） ➜ 網站 用 的 檔（2026-12-02 第六十九次 第 6 點）
#   python3 tools/teacher_audio69.py            （原始 檔 在 ref/audio/teacher_g3l34/，老師 上傳 的 原 檔 不 改）
# 做 的 事：① 剪掉 前後 空白（留 0.06 秒／0.14 秒）② 音量 跟 網站 美式 語音 一樣 大（說話 部分 的 RMS 對齊，最大 不 超過 -1 dB）
#           ③ 淡入 淡出 15 毫秒 ④ 存 成 22050 Hz 單聲道 64 kbps ➜ g3l34/audio/t/<名字>.mp3、g3l34/audio/t/_t.json（鑰匙 ➜ [檔名, 秒數]）
import subprocess, json, os, sys, numpy as np, lameenc
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'ref/audio/teacher_g3l34'); OUT = os.path.join(ROOT, 'g3l34/audio/t')
# 鑰匙（跟 網頁 的 akey 一樣：小寫、’ ➜ '）➜ 老師 檔名
KEYS = {'i': 'I.mp3', 'you': 'You.mp3', 'he': 'He.mp3', 'she': 'She.mp3', 'it': 'it.mp3', 'we': 'we.mp3',
        'i am': 'I am.mp3', "i'm": "I'm.mp3", 'you are': 'You are.mp3', "you're": "You're.mp3", 'he is': 'He is.mp3', "he's": "He's.mp3",
        'she is': 'She is.mp3', "she's": "she's.mp3", 'it is': 'it is.mp3', "it's": "it's.mp3", 'we are': 'we are.mp3', "we're": "we're.mp3",
        'they': 'they.mp3', 'they are': 'they are.mp3', "they're": "they're.mp3"}
SR = 22050
def load(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32).copy()
def frames(x, n=int(SR * .01)):
    k = len(x) // n; f = x[:k * n].reshape(k, n); return np.sqrt((f ** 2).mean(1) + 1e-12), n
def speech_rms(x):
    r, n = frames(x); th = r.max() * 10 ** (-30 / 20); s = r[r > th]; return float(np.sqrt((s ** 2).mean())), r, n, th
def target():
    # 網站 的 美式 語音（g3l34/audio 的 單字／兩個字）說話 部分 的 RMS 中位數
    txt = open(os.path.join(ROOT, 'g3l34/audio/aud.js'), encoding='utf-8').read(); M = json.loads(txt[txt.index('{'):txt.rindex('}') + 1])
    v = [speech_rms(load(os.path.join(ROOT, 'g3l34/audio', M[k][0])))[0] for k in ['i', 'he', 'she', 'you', 'we', 'it', 'i am', 'he is', 'you are', "i'm", "he's"] if k in M]
    return float(np.median(v))
def main():
    os.makedirs(OUT, exist_ok=True); T = target(); man = {}
    for k, fn in KEYS.items():
        x = load(os.path.join(SRC, fn)); rms, r, n, th = speech_rms(x)
        on = np.where(r > th)[0]; a = max(0, on[0] * n - int(.06 * SR)); b = min(len(x), (on[-1] + 1) * n + int(.14 * SR)); y = x[a:b] * (T / rms)
        pk = np.abs(y).max(); lim = 10 ** (-1 / 20)
        if pk > lim: y = y * (lim / pk)
        f = int(.015 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
        enc = lameenc.Encoder(); enc.set_bit_rate(64); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2)
        pcm = (np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes(); name = k.replace("'", '').replace(' ', '_') + '.mp3'
        open(os.path.join(OUT, name), 'wb').write(enc.encode(pcm) + enc.flush()); man[k] = [name, round(len(y) / SR, 3)]
        print('%-9s %5.2f 秒（原本 %5.2f 秒）' % (k, len(y) / SR, len(x) / SR))
    json.dump(man, open(os.path.join(OUT, '_t.json'), 'w'), ensure_ascii=False, indent=0)
main()
