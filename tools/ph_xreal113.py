# tools/ph_xreal113.py — 2026-12-13 第一百一十三次 第 1 點（老師：每 一個 字 都 要 有 聲音；特殊 唸法 用 動畫／圖表 說明）
#   拼音 地圖 以前「⚠ 例外 字，這裡 不 唸」的 228 個（phonics/_asrbad57_*.json：電腦 聽寫 聽 不 對 的）分 兩種：
#   ① 拼字 是 真的 英文 字（CMU 美式 字典 有）而且 真的 唸法 ≠ 照 規則 唸（mild：規則 mɪld、真的 maɪld）＝ 例外 字
#      ➜ 做 真的 唸法 的 聲音 phonics/au/xr_<字>.mp3（HiFi-Captain 女聲 唸 這個 字 本身）＋寫 進 phonics/_xreal.json（地圖 用 圖表 比 規則 ↔ 真的）
#   ② 其他（假字，只是 電腦 聽寫 聽 錯）＝ 照 規則 的 聲音 本來 就 有，地圖 直接 唸
# 用法：TTS_MODELS=<模型> python3 tools/ph_xreal113.py
import os, sys, json, glob, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts_gen as T, cmudict
from wordfreq import zipf_frequency
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); D = os.path.join(ROOT, 'phonics'); OUT = os.path.join(D, 'au')
C = cmudict.dict(); X = {}
for f in sorted(glob.glob(os.path.join(D, '_asrbad57_*.json'))): X.update(json.load(open(f, encoding='utf8')))
for c in ['k-oy', 't-oy', 'b-oy-s']: X.pop(c, None)
A = {'AA': 'aa', 'AE': 'ae', 'AO': 'ao', 'AW': 'ou', 'AY': 'ii', 'EH': 'eh', 'ER': 'er', 'EY': 'ai', 'IH': 'ih', 'IY': 'ee', 'OW': 'oa', 'OY': 'oy', 'UH': 'oo', 'UW': 'uu', 'JH': 'j', 'HH': 'h', 'NG': 'ng', 'DH': 'dh', 'TH': 'th', 'SH': 'sh', 'CH': 'ch', 'ZH': 'zh'}
def site(pr):
    o = []
    for p in pr:
        b = re.sub(r'\d', '', p)
        if b == 'AH': o.append('uh' if p.endswith('1') else 'ah')
        elif b == 'Y' and o == [] : o.append('y')
        else: o.append(A.get(b, b.lower()))
    return o
IP = {'AA': 'ɑː', 'AE': 'æ', 'AH': 'ʌ', 'AO': 'ɔː', 'AW': 'aʊ', 'AY': 'aɪ', 'EH': 'ɛ', 'ER': 'ɜːɹ', 'EY': 'eɪ', 'IH': 'ɪ', 'IY': 'iː', 'OW': 'oʊ', 'OY': 'ɔɪ', 'UH': 'ʊ', 'UW': 'uː',
      'B': 'b', 'CH': 'tʃ', 'D': 'd', 'DH': 'ð', 'F': 'f', 'G': 'ɡ', 'HH': 'h', 'JH': 'dʒ', 'K': 'k', 'L': 'l', 'M': 'm', 'N': 'n', 'NG': 'ŋ', 'P': 'p', 'R': 'ɹ', 'S': 's', 'SH': 'ʃ', 'T': 't', 'TH': 'θ', 'V': 'v', 'W': 'w', 'Y': 'j', 'Z': 'z', 'ZH': 'ʒ'}
def ipa(pr):   # CMU ➜ 跟 espeak 一樣 的 音標（一 音節 字：重音 記號 放 母音 前面，跟 _codes57.json 一樣）
    o = ''
    for x in pr:
        b = re.sub(r'\d', '', x); v = IP[b]
        if b == 'AH' and x.endswith('0'): v = 'ə'
        o += ('ˈ' + v) if x.endswith('1') else v
    return o
R = {}
for code, (w, heard) in X.items():
    if w not in C or zipf_frequency(w, 'en') < 3.0: continue   # 常用 的 真的 字 才 算（wordfreq Zipf ≥ 3，人名 stolt 這種 不 算）
    real = site(C[w][0]); rule = code.split('-')
    flat = []
    for r in rule:   # 地圖 的 碼 一段 可以 是 兩 個 聲音（nd、st、ks…）
        DG = ('ch', 'sh', 'th', 'dh', 'ng', 'dj', 'er', 'ar', 'or', 'oy', 'ou', 'yu', 'ii', 'ai', 'oa', 'ee', 'uu', 'aa', 'ae', 'eh', 'ih', 'uh', 'ao', 'oo', 'el')
        if r in DG: flat.append('j' if r == 'dj' else r); continue
        i = 0
        while i < len(r):
            if r[i:i + 2] in DG: flat.append('j' if r[i:i + 2] == 'dj' else r[i:i + 2]); i += 2
            elif r[i] == 'x': flat += ['k', 's']; i += 1
            else: flat.append(r[i]); i += 1
    if flat == real: continue
    R[code] = {'w': w, 'real': real, 'rule': flat}
    p = os.path.join(OUT, 'xr_' + w + '.mp3')
    if not os.path.exists(p):
        T.mp3(T.hf_raw(ipa(C[w][0]) + '.', 0, 0.8 * T.HFBASE), 22050, p)
for f in glob.glob(os.path.join(OUT, 'xr_*.mp3')):
    if os.path.basename(f)[3:-4] not in {v['w'] for v in R.values()}: os.remove(f)
json.dump(R, open(os.path.join(D, '_xreal.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print('例外 字（真的 唸法 不同）', len(R), '個；假字（照 規則 唸）', len(X) - len(R), '個；例', list(R.items())[:3])
