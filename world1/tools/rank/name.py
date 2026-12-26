# 位階名字：源石黑體 特粗（SIL OFL 1.1）＋金屬質感：光從上面來、邊很細、下面有厚度（像刻出來的一塊金屬）
import sys, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
import os as _o
F=_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../../..')+'/about-my-family/assets/fonts/GenSekiGothic2TW-H.otf'
def mask(t, z, sp=.12, thin=.010, k=3):
    f=ImageFont.truetype(F,z*k); W=int(len(t)*z*k*(1+sp)+z*k*.6); im=Image.new('L',(W,int(z*k*1.5)),0); d=ImageDraw.Draw(im); x=0
    for c in t: d.text((x+z*k*.3,z*k*.2),c,font=f,fill=255); x+=int(z*k*(1+sp))
    a=np.asarray(im).astype(np.float32)/255
    if thin: a=cv2.erode(a,np.ones((max(1,int(z*k*thin)),1),np.uint8))
    ys,xs=np.where(a>.2); m=int(z*k*.16); a=a[max(0,ys.min()-m):ys.max()+m,max(0,xs.min()-m):xs.max()+m]; return a
def col(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)/255
def ramp(y, st):
    r=np.zeros(y.shape+(3,),np.float32)
    for (p,q),(s,t) in zip(st,st[1:]): k=np.clip((y-p)/(s-p),0,1)[...,None]; w=((y>=p)&(y<=s))[...,None]; r=np.where(w,col(q)+(col(t)-col(q))*(k*k*(3-2*k)),r)
    return r
def plate(t, st, z=300, deep='#4a2a08', edge='#0b0f24', k=3, thin=.010):
    a=mask(t,z,thin=thin,k=k); H,W=a.shape; Z=z*k; ys,xs=np.where(a>.5); y0,y1=ys.min(),ys.max(); y=((np.arange(H,dtype=np.float32)-y0)/(y1-y0)).clip(0,1); g=np.broadcast_to(ramp(y,st)[:,None,:],(H,W,3)).copy()
    ds=cv2.distanceTransform((a>.5).astype(np.uint8),cv2.DIST_L2,5); b=Z*.017; h=np.clip(ds/b,0,1); h=cv2.GaussianBlur(h,(0,0),Z*.0035); gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=5)/16; gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=5)/16; n=1/np.sqrt(1+(gx*gx+gy*gy)*(b*b)*.9); lx,ly,lz=-.38,-.74,.55; lit=((-gx*b*.95)*(-lx)*-1+(-gy*b*.95)*(-ly)*-1)*n   # 光從左上來
    lit=np.clip(-lit*1.0,-1,1); lit=lit[...,None]; face=g*(1.0+.06*np.sin(np.linspace(0,9,W))[None,:,None]*0)
    c=np.where(lit>0,face+(np.array([1,.985,.93],np.float32)-face)*lit*.78,face*(1+lit*.58))
    dp=int(Z*.030); body=a.copy()
    for i in range(1,dp+1,2): body=np.maximum(body,np.roll(a,i,0))     # 下面的厚度
    r=int(Z*.016)|1; o=cv2.dilate(body,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(r*2+1,r*2+1))); o=cv2.GaussianBlur(o,(0,0),k*.55)
    A=a[...,None]; Bd=body[...,None]; D=col(deep)*np.linspace(1.25,.75,H,dtype=np.float32)[:,None,None]; rgb=np.broadcast_to(col(edge),(H,W,3))*(1-Bd)+D*Bd; rgb=rgb*(1-A)+c*A
    out=np.dstack([rgb,o]).astype(np.float32); out[...,:3]*=out[...,3:4]; out=cv2.resize(out,None,fx=1/k,fy=1/k,interpolation=cv2.INTER_AREA); al=out[...,3:4]; out[...,:3]=out[...,:3]/np.maximum(al,1e-4); return Image.fromarray((out*255).clip(0,255).astype(np.uint8),'RGBA')
# 每一階自己的金屬：青銅、銀、紅銅、星藍、黃金、蒼穹冰藍、神聖金白
ST=[ [(0,'#ffe3c2'),(.42,'#d99a5a'),(.60,'#b8763a'),(1,'#7d4718')],
     [(0,'#ffffff'),(.42,'#cfd9ea'),(.60,'#a9b7cf'),(1,'#6d7c9a')],
     [(0,'#ffe0d2'),(.42,'#ec9474'),(.60,'#cf6a4c'),(1,'#8c3626')],
     [(0,'#eaf6ff'),(.42,'#8cc4ff'),(.60,'#5a97f2'),(1,'#2b56b4')],
     [(0,'#fff8d8'),(.42,'#ffd772'),(.60,'#f2b53a'),(1,'#b06d10')],
     [(0,'#f4ffff'),(.42,'#a5ecff'),(.60,'#66cdf2'),(1,'#2483bb')],
     [(0,'#ffffff'),(.42,'#fff0c0'),(.60,'#ffd976'),(1,'#d19a2e')] ]
DP=['#3b1e08','#2a3350','#4a130c','#0f2458','#4d2c04','#0a3c62','#5a3b08']
NM=['見習戰士','銀刃劍士','精銳戰士','星際戰士','獅心統帥','蒼穹劍聖','戰神']
if __name__=='__main__':     # python -I world1/tools/rank/name.py 輸出資料夾  ➜ n0～n6.webp（透明背景，高 220）
    import os; O=sys.argv[1]
    for i,t in enumerate(NM):
        I=plate(t,ST[i],300,DP[i]); k=220/I.height; I=I.resize((round(I.width*k),220),Image.LANCZOS); I.save(os.path.join(O,'n%d.webp'%i),quality=90,method=6,alpha_quality=92); print(i,t,I.size)
