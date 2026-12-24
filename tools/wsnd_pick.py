# tools/wsnd_pick.py — 2026-12-24 第一百五十次：秒懂頁「整個字」的錄音，讓電腦（Whisper small.en）聽一遍，挑第一個聽得對的
#   用法：TTS_MODELS=<模型> python3 tools/wsnd_pick.py cand.json lesson/_wsnd_pick.json
#   cand.json ＝ {字: [候選錄音的路徑（從網站根目錄），…]}（node lesson/_wsnd_build.js cand）
#   寫出 {字: 選中的路徑}；全部都聽錯 ＝ 留第一個，另外印出來（電腦聽寫短的單字本來就常寫成別的字，這些用耳朵或看原本的紀錄決定）
import sys, os, json, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import asr_lib
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def load(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, p), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.float32)
cand = json.load(open(sys.argv[1])); out = {}; bad = []; seen = {}
for i, (w, L) in enumerate(cand.items()):
    hit = None; heard = []
    for p in L[:5]:
        a = load(p)
        if len(a) < 1600: heard.append((p, '(太短)')); continue
        h = asr_lib.hear(a, 16000); heard.append((p, h))
        if asr_lib.norm(h).replace(' ', '') == asr_lib.norm(w).replace(' ', ''): hit = p; break
    out[w] = hit or L[0]
    if not hit: bad.append((w, heard)); print('？', w, heard, flush=True)
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0, sort_keys=True)
print('聽了 %d 個字，聽對 %d，聽成別的字 %d' % (len(cand), len(cand) - len(bad), len(bad)))
