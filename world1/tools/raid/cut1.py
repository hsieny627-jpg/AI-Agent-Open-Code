# 深色機器人從淺色背景切下來（柔邊）（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 第一步：三隻機器人剪掉背景（淹水：顏色慢慢變的都算背景，碰到黑色外框就停）
import numpy as np, cv2
S=os.environ['W1S'] + '/raid/'
def matte(a, seeds=()):
    h,w=a.shape[:2]; m=np.zeros((h+2,w+2),np.uint8); b=cv2.GaussianBlur(a,(0,0),.7)
    pts=[(x,y) for x in range(0,w,9) for y in (0,h-1)]+[(x,y) for y in range(0,h,9) for x in (0,w-1)]+list(seeds)
    for p in pts:
        if m[p[1]+1,p[0]+1]: continue
        if b[p[1],p[0]].min()<150: continue
        cv2.floodFill(b,m,p,0,(5,)*3,(5,)*3,4|cv2.FLOODFILL_MASK_ONLY|(255<<8))
    fg=(m[1:-1,1:-1]==0).astype(np.uint8); fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n,lb,st,_=cv2.connectedComponentsWithStats(fg); return np.isin(lb,[i for i in range(1,n) if st[i,4]>900]).astype(np.uint8)
if __name__=='__main__':
    o=[]
    for k in ('eye','bld','tnk'):
        a=cv2.imread(S+k+'.png'); m=matte(a); cv2.imwrite(S+'m_%s.png'%k,m*255); c=a.copy(); c[m==0]=(60,200,60); o.append(cv2.copyMakeBorder(c,0,800-c.shape[0],0,10,cv2.BORDER_CONSTANT,value=(60,200,60))); print(k,m.mean())
    cv2.imwrite(S+'m1.jpg',np.concatenate(o,1),[1,88])
