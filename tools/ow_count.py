# tools/ow_count.py — 2026-11-30 第六十六次 第 6 點 #4（老師：ow 兩種 發音 ㄜㄨ、ㄝㄠ 在 單字 裡 的 出現 比率，要 科學 證據）
# 資料：CMU Pronouncing Dictionary（卡內基美隆 大學 美式 發音 辭典，約 13 萬 字）＋ wordfreq（Speer 2022，英文 用字 頻率）
# 算法：拼字 裡 只 有 一個 ow 的 字；第一個 發音 有 OW（/oʊ/ ＝ ㄜㄨ）沒有 AW ＝ ㄜㄨ，有 AW（/aʊ/ ＝ ㄝㄠ）沒有 OW ＝ ㄝㄠ；兩個 都 有 或 都 沒有 ＝ 不 算
# 用法：pip install cmudict wordfreq ；python3 tools/ow_count.py
import cmudict,re
from wordfreq import zipf_frequency, top_n_list
d=cmudict.dict()
def cls(w):
    ps=d.get(w)
    if not ps: return None
    p=ps[0]; o=any(x.startswith('OW') for x in p); a=any(x.startswith('AW') for x in p)
    return 'o' if o and not a else 'a' if a and not o else None
def stat(words,weight=False):
    c={'o':0,'a':0}
    for w in words:
        if w.count('ow')!=1 or not re.fullmatch(r'[a-z]+',w): continue
        k=cls(w)
        if k: c[k]+=(10**zipf_frequency(w,'en')) if weight else 1
    t=c['o']+c['a']; return round(c['o']/t*100,1), round(c['a']/t*100,1), (c['o']+c['a']) if not weight else ''
print('CMU 全部 字（字 數）ㄜㄨ%、ㄝㄠ%、字數：',stat([w for w in d if 'ow' in w]))
print('最 常用 2 萬 字（字 數）：',stat([w for w in top_n_list('en',20000) if 'ow' in w]))
print('最 常用 2 萬 字（照 出現 次數）：',stat([w for w in top_n_list('en',20000) if 'ow' in w],True))
print('最 常用 3000 字（字 數）：',stat([w for w in top_n_list('en',3000) if 'ow' in w]))
