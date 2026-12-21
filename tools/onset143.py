# tools/onset143.py — 2026-12-21 第一百四十三次（老師：yarn fox pen pot kite 的 字首音 很 難 聽辨）
#   g3mid/audio 的 m1（男 慢 0.8）、m2（男 更 慢 0.65）、w（女 0.92）這 5 個 字：
#   p k ＝ 補 吹氣（aspirate_g3.py 的 做法，送氣 110 毫秒）；f ＝ 摩擦 聲 拉長 1.7 倍；y ＝ 開頭 拉長 重新 做；字首 那一段 大聲 1.8 倍。
#   電腦 聽寫（Whisper small.en）一定 要 聽成 原來 的 字 才 換；舊 的 存 listen/2026-12-21_P143/au/字_資料夾_old.mp3。
import sys, os, json, re, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts_gen, asr_lib, types
A = types.SimpleNamespace(); _src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'aspirate_g3.py')).read(); _src = _src[:_src.index('OUT = ')]; _g = {'__file__': os.path.join(os.path.dirname(os.path.abspath(__file__)), 'aspirate_g3.py')}; exec(_src, _g); A.__dict__.update(_g)   # 只 拿 函式，不 跑 它 的 pig／ten
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'listen', '2026-12-21_P143', 'au'); os.makedirs(OUT, exist_ok=True)
DIRS = {'m1': (1, .8), 'm2': (1, .65), 'w': (0, .92)}
A.HW.update({'pen': 'hen', 'pot': 'hot', 'kite': 'height'})
IPA = {'yarn': ['jːˈɑːɹn.', 'iːjˈɑːɹn.', 'jˈɑːɹn.'], 'pot': ['pʰˈɑːt.', 'pˈɑːt.', 'pˈɑt.']}
def mp(d): f = os.path.join(ROOT, 'g3mid', 'audio', d, 'aud.js'); return f, json.loads(re.search(r'=(\{.*\});', open(f).read()).group(1))
def boost(y, sr, g=1.8):
    b, v, pk = A.onset(y, sr); y = y.copy(); y[b:v] *= g; return np.clip(y, -.99, .99)
def frstretch(y, sr, k=1.7):
    b, v, pk = A.onset(y, sr); seg = y[b:v]; need = int(len(seg) * (k - 1)); ext = seg
    while len(ext) < need: ext = np.concatenate([ext, ext[::-1]])
    x = ext[:need]; xf = min(int(.006 * sr), len(x) // 3 or 1); win = np.ones(len(x), np.float32); win[:xf] = np.linspace(0, 1, xf); win[-xf:] = np.linspace(1, 0, xf)
    return np.concatenate([y[:b], seg, x * win, y[v:]])
res = {}
ONLY = os.environ.get('ONLY', '')
for d, (vo, sp) in DIRS.items():
    af, M = mp(d)
    for w in ['yarn', 'fox', 'pen', 'pot', 'kite']:
        if w not in M or ONLY and d + '_' + w not in ONLY.split(','): continue
        src = os.path.join(os.path.dirname(af), M[w][0]); old = os.path.join(OUT, w + '_' + d + '_old.mp3')
        y0, sr = A.load(old if os.path.exists(old) else src); cands = []
        if w in ('pen', 'pot', 'kite'):
            for tg in (.11, .095, .085): cands.append(A.aspirate(y0, sr, w, tg)[0] if vo == 1 else None)
            cands = [c for c in cands if c is not None] + [boost(y0, sr, 2.0), boost(y0, sr, 1.6)]
            for ph in IPA.get(w, []): a = tts_gen.hf_raw(ph, vo, sp); cands += [A.aspirate(a, sr, w, .095)[0] if vo == 1 else boost(a, sr, 1.8), boost(a, sr, 1.8)]
        elif w == 'fox': cands = [boost(frstretch(y0, sr, 1.7), sr, 1.8), boost(frstretch(y0, sr, 1.4), sr, 1.6), boost(y0, sr, 1.8)]
        else:
            for ph in IPA[w]:
                a = tts_gen.hf_raw(ph, vo, sp)
                cands.append(boost(a, sr, 1.8))
        ok = None
        for c in cands:
            h = asr_lib.hear(c, sr); print(d, w, '聽寫:', h)
            if asr_lib.norm(h) == asr_lib.norm(w): ok = c; break
        if ok is None: print('❌', d, w, '聽寫 一直 不對，不 換'); continue
        tts_gen.mp3(y0, sr, old); tts_gen.mp3(ok, sr, os.path.join(OUT, w + '_' + d + '_new.mp3')); tts_gen.mp3(ok, sr, src); res[d + '_' + w] = 1
        if d == 'w':
            M[w][1] = round(len(ok) / sr, 3); _t = open(af).read(); open(af, 'w').write(re.sub(r'=\{.*\}', lambda _m: '=' + json.dumps(M, ensure_ascii=False, separators=(',', ':')), _t))   # 先 讀 再 寫（以前 先 開 寫 ＝ 檔案 被 清空）
print('done', res)
