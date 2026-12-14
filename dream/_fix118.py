# 2026-12-14 第一百一十八次：新 職業 單字 單獨 唸 時 電腦 聽寫 8 次 對不上 ➜ 換 寫法（! / 大寫）、語速 再 做，聽寫 對 了 才 蓋 原本 的 檔
# 用法：TTS_MODELS=… python3 dream/_fix118.py（zoo 單獨 一個 字 聽寫 一定 聽成 Sue／So，放「the zoo」就 對 ➜ 不 換，給 老師 耳朵 確認）
import sys, os, re, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tools'))
import numpy as np, asr_lib, tts_gen
W = ['zookeeper', 'hairdresser', 'courtroom']
for d in ['dream/audio', 'dream/g3/audio']:
    p = os.path.join(d, 'aud.js'); A = open(p).read()
    for w in W:
        m = re.search('"' + w + '":\\["([0-9a-f]+\\.mp3)",([0-9.]+)\\]', A)
        if not m: continue
        hit = None
        for t in [w + '.', w + '!', w.capitalize() + '.']:
            for spd in [1.0, 0.9, 0.8]:
                for k in range(10):
                    a = tts_gen.hf(0).generate(t, sid=0, speed=spd * tts_gen.HFBASE); y = np.array(a.samples, dtype=np.float32)
                    if asr_lib.norm(asr_lib.hear(y, a.sample_rate)) == w: hit = (y, a.sample_rate); break
                if hit: break
            if hit: break
        if not hit: print('❌ 還是 對不上', d, w); continue
        dur = round(tts_gen.mp3(hit[0], hit[1], os.path.join(d, m.group(1))), 3)
        A = A.replace(m.group(0), '"' + w + '":["' + m.group(1) + '",' + str(dur) + ']'); print('✔', d, w, t, spd, dur)
    open(p, 'w').write(A)
