# tools/h_asr94.py — 第九十四次：電腦 聽寫（Whisper small.en）比 字首 h 的 單字 修 以前／以後：有沒有 聽到 h、有沒有 變成 別的 字
import os, sys, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
__file__ = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'h_fix94.py')
exec(open(__file__).read().split("if __name__")[0])
import asr_lib
LI = os.path.join(ROOT, 'listen', '2026-12-09_P94'); L = json.load(open(sys.argv[1])); res = {}; seen = set()
def w1(s): s = re.sub(r"[^a-z' ]", '', s.lower()).strip(); return s.split(' ')[0] if s else ''
for p, wd in L:
    if p in seen: continue
    seen.add(p); bk = os.path.join(LI, 'old', p.replace('/', '__'))
    if not os.path.exists(bk): continue
    a = asr_lib.hear(load(bk), SR); b = asr_lib.hear(load(os.path.join(ROOT, p)), SR)
    res[p] = [wd, a, b]
json.dump(res, open(os.path.join(LI, '_asr.json'), 'w'), ensure_ascii=False)
ho = sum(1 for v in res.values() if w1(v[1]).startswith('h')); hn = sum(1 for v in res.values() if w1(v[2]).startswith('h'))
print('一共', len(res), '｜聽到 h 開頭：修 以前', ho, '➜ 修 以後', hn)
