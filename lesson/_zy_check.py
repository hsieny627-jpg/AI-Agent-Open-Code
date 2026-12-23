# lesson/_zy_check.py — 把 _zy_*.js 的 字 跟 CMU 美式 字典 一個 一個 比（python3 lesson/_zy_check.py lesson/_zy_xmas.js）
import re,sys,subprocess,json,cmudict
W=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require("./'+sys.argv[1]+'")))'])); D=cmudict.dict(); bad=0
def norm(p):
    p=re.sub(r'\d','',p); return p
for w,x in W.items():
    if ''.join(t.split(':')[0] for t in x['g'].split()).lower()!=w: print('拼字',w); bad+=1
    if x['sy'].replace('·','').lower()!=w: print('音節 拼字',w); bad+=1
    P=[q for t in x['g'].split() for q in t.split(':')[1].split('+') if q!='-']; out=[]
    for q in P:
        q=q.replace('0','') 
        if q=='RC' and out and out[-1] in('AH','ERV'): out[-1]='ER'
        elif q=='RC': out.append('R')
        else: out.append(q)
    out=['ER' if q=='ERV' else q for q in out]
    L=[[norm(p) for p in v] for v in D.get(w,[])]
    f=lambda a:[{'IH':'AH','AO':'AA'}.get(p,p) for p in a]   # falling：CMU 只列 AA，美式 字典 是 ɔ（跟 ball、all 一樣）
    if not L: print('CMU 沒有',w,out); continue
    if out not in L: 
        ok=f(out) in [f(v) for v in L]; print('≈' if ok else '❌',w,out,L); bad+=0 if ok else 1
    n=sum(1 for p in D[w][0] if p[-1].isdigit())
    if n!=len(x['sy'].split('·')): print('音節 數',w,n,x['sy']); bad+=1
print('字',len(W),'失敗',bad); sys.exit(bad>0)
