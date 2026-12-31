"""把很長的規格檔（AGENTS.md、各資料夾 CLAUDE.md）裡「以前每一次改版的紀錄」搬到另外的檔，內容一個字都不刪。
為什麼：這些檔每一個新對話都會自動整份讀進去，愈長愈花額度。搬走的放在同一個資料夾的「規格_歷史.md」（AGENTS.md ➜ AGENTS_歷史紀錄.md），原檔留下標題清單。
用法：python3 -I tools/slim_md.py [從哪一天起的留下，預設 2026-12-24]。可以重複跑（新搬走的接在歷史檔最前面）。2026-12-31 第一百五十次 AI 決定做的。"""
import re, sys, os, subprocess
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
DAY = sys.argv[1] if len(sys.argv) > 1 else '2026-12-24'
rd = lambda f: open(R + f, encoding='utf8').read()
def wr(f, s): open(R + f, 'w', encoding='utf8').write(s)
def keep(h):
    d = re.findall(r'20\d\d-\d\d-\d\d', h)
    if re.search('🔒|永久|檢驗表', h) or (d and max(d) >= DAY): return True
    return not d and not re.search(r'第[一二三四五六七八九十百零]+次', h)
def slim(f, hist):
    s = rd(f); P = re.split(r'(?m)^(?=## )', s); A, B = [P[0]], []
    for p in P[1:]: (A if keep(p.split('\n', 1)[0]) else B).append(p)
    if sum(map(len, B)) < 6000: return
    old = rd(hist) if os.path.exists(R + hist) else ''; body = old.split('\n---\n', 1)[1] if '\n---\n' in old else ''
    wr(hist, '# ' + f + ' 以前每一次改版的紀錄（內容沒有刪，只是搬過來；要改到那一塊才用關鍵字找，不要整份讀）\n\n---\n' + ''.join(B) + body)
    L = ['- ' + re.sub(r'[*`#]', '', b.split('\n', 1)[0]).strip()[:78] for b in B]; name = os.path.basename(hist); mark = '## 📦 以前的規格搬到 `' + name + '`'
    txt = ''.join(A); i = txt.find(mark); prev = txt[i:].split('\n', 2)[2].strip() if i >= 0 else ''; txt = txt[:i] if i >= 0 else txt
    out = txt.rstrip() + '\n\n' + mark + '（照舊有效；改到那一塊以前，用標題去找那一節來讀，不要整份讀；先跑 `grep -n 🔒 ' + hist + ' | cut -c1-200` 看有沒有永久規則）\n\n' + '\n'.join(L) + ('\n' + prev if prev else '') + '\n'
    new = rd(hist); assert all(b in new for b in B), f; wr(f, out); print('%-28s %6d ➜ %6d 字，搬走 %d 節' % (f, len(s), len(out), len(B)))
def agents():
    f = 'AGENTS.md'; s = rd(f); L = s.split('\n'); K, M = [], []; n0 = next(i for i, l in enumerate(L) if l.startswith('8. 做完一個主題就開新對話')); st = 'k'
    for i, l in enumerate(L):
        if i <= n0:
            m = re.match(r'(\d+)\. ', l) if i < next(j for j, x in enumerate(L) if x.startswith('## 三、')) else None
            if m: st = 'm' if (7 <= int(m.group(1)) <= 34 and int(m.group(1)) != 14) else 'k'
            elif re.match(r'(---|## )', l): st = 'k'
        else:
            if '🔒 訊息' in l and '永久規則（老師說的' in l: st = 'k'
            elif re.match(r'\s*(✅|🚧|❓|⏳|⭐)', l): st = 'm'
            elif i == n0 + 1: st = 'm'
        (K if st == 'k' or '⚠ 網站空間' in l or '最新狀況一律先讀' in l else M).append(l)
    if sum(map(len, M)) < 6000: return
    hist = 'AGENTS_歷史紀錄.md'; old = rd(hist).split('\n---\n', 1)[1] if os.path.exists(R + hist) else ''
    wr(hist, '# AGENTS.md 以前每一次改版的紀錄（內容沒有刪，只是搬過來；要找某一次的決定才用關鍵字找，不要整份讀）\n\n---\n' + '\n'.join(M) + '\n' + old)
    j = next(i for i, l in enumerate(K) if l.startswith('14. 📋'))
    if not any(l.startswith('7. 📦') for l in K): K[j:j] = ['7. 📦 以前每一次改版的紀錄搬到 `AGENTS_歷史紀錄.md`：用關鍵字去找，不要整份讀。']
    print('⚠ 搬走的這幾句有永久規則，要自己看過、整理進 AGENTS.md 第 7 點：'); [print('  ', x.strip()[:150]) for x in re.split(r'(?<=[。；])|\n', '\n'.join(M)) if re.search('🔒|永久|教訓', x)]
    wr(f, '\n'.join(K)); h = rd(hist); assert all(l in h for l in M); print('%-28s %6d ➜ %6d 字，搬走 %d 行' % (f, len(s), len('\n'.join(K)), len(M)))
agents()
for f in subprocess.run(['git', '-C', R, 'ls-files', '*CLAUDE.md'], capture_output=True, text=True).stdout.split('\n'):
    if f and os.path.exists(R + f) and len(rd(f)) > 15000: slim(f, os.path.join(os.path.dirname(f), '規格_歷史.md'))
