# tools/h_pick94.py — 2026-12-09 第九十四次：字首 h 每 一個 字 自動 選 放大 強度
#   試 強 ➜ 弱 三種（h 的 氣聲 放大 到 母音 的 30%／18%／12%），選「電腦 聽寫（Whisper）還是 聽成 那 個 h 開頭 的 字」裡 最 強 的；
#   三種 都 不行 ＝ 原本 的（原本 也 聽 錯 的 ＝ 寫 進 _pick.json 給 老師 試聽）。真的 字 要 一模一樣、自然發音 的 拼音 字 要 h 開頭。
import os, sys, json, re, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h_boost94 import *
import asr_lib
CF = [(.3, 14, .02), (.18, 6, .03), (.12, 5, .04)]
def w1(s): s = re.sub(r"[^a-z' ]", '', s.lower()).strip(); return s.split(' ')[0].replace("'", '') if s else ''
def okw(t, wd, cvc): h = w1(t); return h.startswith('h') if cvc else h == re.sub(r'[^a-z]', '', wd.lower())
L = json.load(open(sys.argv[1])); LI = os.path.join(ROOT, 'listen', '2026-12-09_P94'); out = {}; seen = set()
for p, wd in L:
    if p in seen: continue
    seen.add(p); fp = os.path.join(ROOT, p); bk = os.path.join(LI, 'old', p.replace('/', '__'))
    if not os.path.exists(bk): shutil.copy(fp, bk)
    y = load(bk); cvc = p.startswith('phonics/au/h-'); t0 = asr_lib.hear(y, SR); pick = None
    for k, (t, g, d) in enumerate(CF):
        os.environ['HD'] = str(d); r = boost(y, t, g)
        if r is None: continue
        tr = asr_lib.hear(r[0], SR)
        if okw(tr, wd, cvc): pick = (k, r, tr); break
    if pick: save(pick[1][0], fp); out[p] = [wd, t0, pick[2], pick[0], round(pick[1][1], 1)]
    else: shutil.copy(bk, fp); out[p] = [wd, t0, None, -1, 0]
PJ = os.path.join(LI, '_pick.json'); old = json.load(open(PJ)) if os.environ.get('MERGE') and os.path.exists(PJ) else {}; old.update(out); json.dump(old, open(PJ, 'w'), ensure_ascii=False)
ok0 = sum(1 for p, v in out.items() if okw(v[1], v[0], p.startswith('phonics/au/h-'))); ok1 = sum(1 for v in out.values() if v[3] >= 0 or False)
print('一共', len(out), '｜原本 聽 對', ok0, '｜放大 以後 聽 對（選 到 的）', sum(1 for v in out.values() if v[3] >= 0), '｜強 30%:', sum(1 for v in out.values() if v[3] == 0), '18%:', sum(1 for v in out.values() if v[3] == 1), '12%:', sum(1 for v in out.values() if v[3] == 2))
