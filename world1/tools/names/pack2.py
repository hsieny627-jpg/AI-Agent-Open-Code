# 單字圖打包（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
import cv2, json, os, re
O=os.environ['W1S'] + '/nm/'; T=os.environ['W1R'] + '/world1/nm/'; G={}; tot=0
for k in 'sword clock hole horse comet beam dragon icebird ltiger flion claws dpower light fireball cannon laser robot'.split():
    a=cv2.imread(O+'out/'+k+'.png',cv2.IMREAD_UNCHANGED); G[k]=json.load(open(O+'out/'+k+'.json')); cv2.imwrite(T+k+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,84]); n=os.path.getsize(T+k+'.webp'); tot+=n
f=os.environ['W1R'] + '/world1/nm.js'; s=open(f,encoding='utf8').read(); q='/*G*/'+json.dumps(G,separators=(',',':'))+'/*G*/'; o=re.search(r'/\*G\*/.*?/\*G\*/',s,re.S).group(0); print('same' if o==q else 'changed', tot//1024,'KB'); open(f,'w',encoding='utf8').write(s.replace(o,q))
