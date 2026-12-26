# 全景左右的接縫：轉半圈，把中間那一條窄窄的地方重新補（LaMa），線條就連起來
import sys,os,runpy,numpy as np,cv2
os.environ['W1ENV']='/tmp/claude-0/s/371507992290/scratchpad/env'; sys.path.insert(0,'/home/user/AI-Agent-Open-Code/world1/tools')
import paint_seg as ps
f,out,half=sys.argv[1],sys.argv[2],int(sys.argv[3])
a=cv2.imread(f).astype(np.float32)/255; h,w=a.shape[:2]; r=np.roll(a,w//2,1); c=w//2; crop=r[:,c-256:c+256].copy(); o=crop.copy()
# 先把兩邊的顏色對齊（只差一點點）
L=cv2.GaussianBlur(crop[:,236:254].mean(1,keepdims=True),(1,61),0); R=cv2.GaussianBlur(crop[:,258:276].mean(1,keepdims=True),(1,61),0); d=(R-L); t=np.clip(1-np.abs(np.arange(512)-255.5)/200,0,1)[None,:,None]**1.5*.5; sgn=np.where(np.arange(512)<256,1,-1)[None,:,None]; crop=np.clip(crop+d*t*sgn,0,1)
m=np.zeros((h,512),np.float32); rng=np.random.default_rng(3); 
for y in range(h): m[y,256-half:256+half]=1
res=crop.copy(); acc=np.zeros((h,512,3),np.float32); ww=np.zeros((h,512,1),np.float32)
for y0 in (0,256,512):
    p=ps.lama(crop[y0:y0+512],m[y0:y0+512]); win=np.hanning(514)[1:-1][:,None,None]+.02; acc[y0:y0+512]+=p*win; ww[y0:y0+512]+=win
p=acc/ww; s=cv2.GaussianBlur(m,(0,0),2.2)[...,None]; s=np.clip(s*1.6,0,1); res=crop*(1-s)+p*s
r[:,c-256:c+256]=res; b=np.roll(r,-(w//2),1); cv2.imwrite(out,np.clip(b*255+.5,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite(out.replace('.webp','_s.jpg'),np.clip(res*255,0,255).astype(np.uint8)); print(os.path.getsize(out)//1024,'KB')
