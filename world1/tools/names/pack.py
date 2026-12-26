# 名字圖排成一張、寫位置表（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 大招大字、單字圖 ➜ 網頁用的檔（world1/nm/）＋位置表
import cv2, numpy as np, json, os, glob
O=os.environ['W1S'] + '/nm/'; T=os.environ['W1R'] + '/world1/nm/'; os.makedirs(T,exist_ok=True); G={}; tot=0
for k in 'sword clock hole horse comet beam dragon icebird ltiger flion claws dpower light fireball cannon laser robot'.split():
    a=cv2.imread(O+'out/'+k+'.png',cv2.IMREAD_UNCHANGED); G[k]=json.load(open(O+'out/'+k+'.json')); cv2.imwrite(T+k+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,84]); n=os.path.getsize(T+k+'.webp'); tot+=n; print(k,a.shape,n//1024,'KB')
W='sky sword stop time black hole water horses shooting stars star beam golden dragon ice bird lightning tiger fire lion claws power ball cannon laser super robot'.split()
I=[cv2.resize(cv2.imread(O+'wd/'+w+'.png'),(256,256),interpolation=cv2.INTER_AREA) for w in W]
while len(I)%7: I.append(np.zeros((256,256,3),np.uint8))
s=np.concatenate([np.concatenate(I[i:i+7],1) for i in range(0,len(I),7)],0); cv2.imwrite(T+'words.webp',s,[cv2.IMWRITE_WEBP_QUALITY,82]); tot+=os.path.getsize(T+'words.webp'); print('words',s.shape,os.path.getsize(T+'words.webp')//1024,'KB','total',tot//1024,'KB')
print('G='+json.dumps(G,separators=(',',':'))); print('W='+json.dumps(W))
