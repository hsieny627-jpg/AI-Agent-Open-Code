# world1/_finfont.py — 任務結束那幾頁的標題字型（源石黑體 特粗，SIL OFL 1.1）：只留標題會用到的字
# python3 world1/_finfont.py（在 repo 最上面那一層跑；要有 fontTools 和 brotli；改了 fin*.js 的標題、或題庫加了新的中文 ➜ 重跑）
import re, sys, os
for p in os.environ.get('FTPATH', '').split(':'): p and sys.path.append(p)   # fontTools 裝在別的地方的時候（也要有 brotli）
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = ''.join(open(f'{R}/world1/{f}', encoding='utf-8').read() for f in ('fin.js', 'fintop.js', 'finp.js', 'fin3.js', 'bank.js'))
cjk = set(re.findall(r'[\u4e00-\u9fff]', src)) | set('第一二三四五六七八九十班名分句個人平均進步之星頒獎典禮排行榜重點必須牢記錯最多的正確')
base = set(chr(c) for c in range(0x20, 0x7f)) | set('＝？！，。、：；（）「」➜＋－．…’“”·％')
txt = ''.join(sorted(cjk | base)); os.makedirs(f'{R}/world1/fi', exist_ok=True); out = f'{R}/world1/fi/w1h.woff2'
from fontTools import subset
o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'palt', 'liga']; o.name_IDs = ['*']; o.notdef_outline = True
f = subset.load_font(f'{R}/about-my-family/assets/fonts/GenSekiGothic2TW-H.otf', o); s = subset.Subsetter(o); s.populate(text=txt); s.subset(f); subset.save_font(f, out, o)
print(len(cjk), '個中文字', os.path.getsize(out) // 1024, 'KB')
