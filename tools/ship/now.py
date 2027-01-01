# 用法：python3 -I now.py「做到哪一步」「下一步」 ➜ 更新總清單最上面那一格
import sys,datetime,subprocess
BR=subprocess.run(['git','rev-parse','--abbrev-ref','HEAD'],capture_output=True,text=True).stdout.strip()
L='vs/2026-12-31_還沒完成_總清單.md'; s=open(L,encoding='utf8').read()
t=(datetime.datetime.utcnow()+datetime.timedelta(hours=8)).strftime('%m/%d %H:%M')
H='## 🔴 現在做到哪裡（上一個對話停在哪一步；每做完一小步就更新、馬上存檔推上去）'
box=H+'\n\n| | |\n|---|---|\n| 更新時間 | '+t+'（台灣時間） |\n| 正在做 | '+sys.argv[1]+' |\n| 已經做好的 | '+sys.argv[2]+' |\n| 下一步 | '+sys.argv[3]+' |\n\n> 新對話：① 先讀這一格 ② 用 `git log --oneline origin/main..origin/'+BR+'` 看哪些存檔還沒有上線 ③ 沒有寫「檢查 0 個錯」的，一律重新檢查，不可以直接上線。\n\n'
if H in s:
    i=s.index(H); j=s.index('\n## ',i+5)+1; s=s[:i]+box+s[j:]
else:
    k='## 怎麼用（新對話的 AI 一定照做）'; assert s.count(k)==1; s=s.replace(k,box+k)
open(L,'w',encoding='utf8').write(s); print('ok',t)
