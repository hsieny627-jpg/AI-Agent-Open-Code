# tools/wsnd_fix.py — 2026-12-24 第一百五十次：秒懂頁「整個字」的錄音，開頭聲音太輕、電腦聽成別的字的，重做到聽得對
#   用法：TTS_MODELS=<模型> python3 tools/wsnd_fix.py lesson/_wsnd_pick.json lesson/wax 字 字 字…（⚠ 不可以放 lesson/wau：audio_pack.js 會刪掉沒登記的檔）
#   做法：HiFi-Captain 女聲；開頭子音拉長（音標重複一次）、語速換 3 種，每個字最多 18 次；聽寫「連續兩種音量都聽對」才算 ➜ 存 lesson/wax/字.mp3，pick.json 記成這個檔。做不出來 ＝ 不換。
import sys, os, json
os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, '.')
import numpy as np
os.environ.setdefault('OMP_NUM_THREADS', '2')
import asr_lib
argv = sys.argv; sys.argv = ['tts_gen.py']
import importlib.util
src = open('tts_gen.py', encoding='utf8').read().split("if __name__=='__main__':")[0]
G = {'__name__': 'tts', '__file__': os.path.abspath('tts_gen.py')}; exec(compile(src, 'tts_gen.py', 'exec'), G)
ROOT = os.path.abspath('..'); P = os.path.join(ROOT, argv[1]) if not os.path.isabs(argv[1]) else argv[1]; OUT = os.path.join(ROOT, argv[2]); pick = json.load(open(P)); ok = []; no = []
VO = 'ˈˌaeiouɑɐɒæʌəɚɛɜɪɔʊyø'
for w in argv[3:]:
    ph = G['phz'](w + '.'); i = 0
    while i < len(ph) and (ph[i] in 'ˈˌ' or ph[i] not in VO): i += 1
    head = ph[:i].replace('ˈ', '').replace('ˌ', ''); st = 'ˈ' if 'ˈ' in ph[:i + 1] else ''; rest = ph[i:]
    vs = [ph] + ([head[0] + ph, head + ph, head[0] * 2 + ph] if head and head[0] not in 'ɹlj' else [])
    hit = None
    for t in range(18):
        y = G['hf_raw'](vs[t % len(vs)], 0, G['HFBASE'] * [1.0, .9, .82][(t // len(vs)) % 3]); pk = float(np.max(np.abs(y))) or 1; y = y / pk * .8
        if all(asr_lib.norm(asr_lib.hear(y * g, 22050)).replace(' ', '') == asr_lib.norm(w).replace(' ', '') for g in (1.0, .45)): hit = y; break
    if hit is None: no.append(w); print('✖', w, flush=True); continue
    f = w.replace(' ', '_') + '.mp3'; G['mp3'](hit, 22050, os.path.join(OUT, f)); pick[w] = argv[2].rstrip('/') + '/' + f; ok.append(w); print('✔', w, t + 1, flush=True); json.dump(pick, open(P, 'w'), ensure_ascii=False, indent=0, sort_keys=True)
print('換好 %d 個：%s｜做不出來（維持原本）%d 個：%s' % (len(ok), ' '.join(ok), len(no), ' '.join(no)))
