# tools/ph_gen113.py — 2026-12-13 第一百一十三次 第 1 點（老師：sounds.html#map 每 一個 字 都 要 有 聲音）
#   拼音 地圖 還 沒有 聲音 的 152 個 組合（大多 是 有聲 th ＝ th2：than、thud…、g／v／y＋e_e＋b）＝ 照 phonics/_codes57.json 的 音標 直接 送 HiFi-Captain 女聲（語速 0.8，跟 ph_gen57 一樣）。
#   這 152 個 都 是 照 規則 唸 的 練習 字（有聲 th 的 thank、think 跟 真的 英文 字 的 無聲 th 不同）➜ 電腦 聽寫 比 對 真的 字 沒有 意義，不 用 聽寫。
# 用法：node phonics/_codes57_build.js ➜ TTS_MODELS=<模型> python3 tools/ph_gen113.py
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts_gen as T
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(ROOT, 'phonics', 'au')
L = json.load(open(os.path.join(ROOT, 'phonics', '_codes57.json'), encoding='utf8')); made = []
for c, ph, w in L:
    p = os.path.join(OUT, c + '.mp3')
    if os.path.exists(p): continue
    T.mp3(T.hf_raw(ph, 0, 0.8 * T.HFBASE), 22050, p); made.append(c)
print('新做', len(made), '個', made[:10])
