# tools/ph_fix93.py — 2026-12-09 第九十三次：老師 上傳 Gg、Cc 錄音 ➜ s_g（ㄍ）、s_k（ㄎ；c、k 共用）全站 換；
#   s_ai（a_e、ai、ay）老師：「暫時 採用 您 舊 的 音檔」➜ 換回 第七十七次 以前 的（listen/2026-12-07_P77/v76/s_ai.mp3）
#   做法 照 ph_fix77.py：只 取 第一個 聲音、切 前後 安靜、淡入 淡出、音量 跟 原本 一樣；原本 的 留 在 listen/2026-12-09_P93/v92/
import os, sys, shutil, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib.util
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); AU = os.path.join(ROOT, 'phonics', 'au')
src = open(os.path.join(ROOT, 'tools', 'ph_fix77.py'), encoding='utf-8').read()
src = src[:src.index('ROOT =')]   # 只 拿 函式（load、fade、level、T、first_seg 在 後面 ➜ 另外 抓）
ns = {'__file__': os.path.join(ROOT, 'tools', 'ph_fix77.py')}; exec(src, ns)
f77 = open(os.path.join(ROOT, 'tools', 'ph_fix77.py'), encoding='utf-8').read()
exec(f77[f77.index('def first_seg'):f77.index('out = {}')], ns)
SRC = os.path.join(ROOT, 'ref', 'audio', 'teacher_20261209')
LI = os.path.join(ROOT, 'listen', '2026-12-09_P93'); OLD = os.path.join(LI, 'v92'); os.makedirs(OLD, exist_ok=True)
out = {}
for c, f in (('s_g', 'Gg'), ('s_k', 'Cc')):
    o = os.path.join(OLD, c + '.mp3')
    if not os.path.exists(o): shutil.copy(os.path.join(AU, c + '.mp3'), o)
    y, k = ns['first_seg'](ns['load'](os.path.join(SRC, f + '.mp3')), thr=0.08)
    y = ns['level'](ns['fade'](y, .004, .04).astype(ns['np'].float32), ns['act_rms'](ns['load'](o)))
    ns['T'].mp3(y, ns['SR'], os.path.join(LI, c + '.mp3')); shutil.copy(os.path.join(LI, c + '.mp3'), os.path.join(AU, c + '.mp3'))
    out[c] = [f, round(len(y) / ns['SR'], 3), k]
o = os.path.join(OLD, 's_ai.mp3')
if not os.path.exists(o): shutil.copy(os.path.join(AU, 's_ai.mp3'), o)
shutil.copy(os.path.join(ROOT, 'listen', '2026-12-07_P77', 'v76', 's_ai.mp3'), os.path.join(AU, 's_ai.mp3')); out['s_ai'] = 'v76'
json.dump(out, open(os.path.join(LI, '_out.json'), 'w')); print(out)

# ── 星門 羅盤 老師 3：hat 的 h 聽不到 ➜ 🔤 字母 的 聲音 用 的 hat、hot、hop 另外 做 az_hat／az_hot／az_hop：
#    原本 美式 女聲 的 h 只有 20～30 毫秒、很 小聲 ➜ 前面 接 老師 錄音 的 h（s_h 最 響 的 0.13 秒，音量 ＝ 母音 的 4 成），
#    從 母音 開始 的 地方 接 回 原本 的 字（只 換 🔤 字母 的 聲音 的 題目，其他 遊戲 的 hat 不 動）
np = ns['np']; SR = ns['SR']
def frames(y, w=int(SR * .01)): return np.array([np.sqrt(np.mean(y[i:i + w] ** 2)) for i in range(0, len(y) - w, w)])
hh = ns['load'](os.path.join(AU, 's_h.mp3')); e = frames(hh); on = np.where(e > e.max() * .5)[0]
hh = hh[on[0] * int(SR * .01):on[0] * int(SR * .01) + int(SR * .13)]; hh = ns['fade'](hh, .01, .03)
for wd, f in (('hat', 'h-ae-t'), ('hot', 'h-aa-t'), ('hop', 'h-aa-p')):
    y = ns['load'](os.path.join(AU, f + '.mp3')); e = frames(y); v = int(np.where(e > e.max() * .4)[0][0])
    body = ns['fade'](y[max(0, v - 1) * int(SR * .01):], .012, 0)
    vr = float(np.sqrt(np.mean(y[v * int(SR * .01):(v + 15) * int(SR * .01)] ** 2)))
    h2 = hh * (vr * .4 / float(np.sqrt(np.mean(hh ** 2))))
    lead = np.zeros(int(SR * .05), dtype=np.float32); ov = int(SR * .015)
    z = np.concatenate([lead, h2[:-ov], h2[-ov:] + body[:ov], body[ov:], np.zeros(int(SR * .05), dtype=np.float32)]).astype(np.float32)
    z = z * (0.9 / max(0.9, float(np.abs(z).max())))
    ns['T'].mp3(z, SR, os.path.join(AU, 'az_' + wd + '.mp3')); shutil.copy(os.path.join(AU, 'az_' + wd + '.mp3'), os.path.join(LI, 'az_' + wd + '.mp3'))
    shutil.copy(os.path.join(AU, f + '.mp3'), os.path.join(OLD, f + '.mp3')); print('az_' + wd, round(len(z) / SR, 2))
