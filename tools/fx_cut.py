# tools/fx_cut.py — ⚔️ 對戰舞台用的去背圖（老師給的戰士、神獸圖，白底 ➜ 透明）。輸出 vs/fx/*.webp
# 用法：python3 tools/fx_cut.py            （全部重做，約 40 秒）
# 做法：① 從邊邊往裡面淹掉白底 ② 光暈、煙照「離白色多遠」半透明 ③ 只留最大那一塊＋附近夠大的碎片（外框線、角落的字拿掉）
from PIL import Image, ImageFilter
import numpy as np, os
from collections import deque
def comps(m, mind=1):
    h,w=m.shape; lab=np.zeros((h,w),np.int32); out=[]; n=0
    for y in range(h):
        for x in range(w):
            if m[y,x] and lab[y,x]==0:
                n+=1; st=[(y,x)]; lab[y,x]=n; c=0; x0=x1=x; y0=y1=y
                while st:
                    yy,xx=st.pop(); c+=1; x0=min(x0,xx); x1=max(x1,xx); y0=min(y0,yy); y1=max(y1,yy)
                    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
                        y2,x2=yy+dy,xx+dx
                        if 0<=y2<h and 0<=x2<w and m[y2,x2] and lab[y2,x2]==0: lab[y2,x2]=n; st.append((y2,x2))
                out.append((c,n,x0,y0,x1,y1))
    return lab,out
def cut(src,dst,box=(0,0,1,1),maxh=300,thr=228,erase=()):
    im=Image.open(src).convert('RGB'); W,H=im.size
    im=im.crop((int(box[0]*W),int(box[1]*H),int(box[2]*W),int(box[3]*H)))
    a=np.asarray(im).astype(np.int16); h,w,_=a.shape; mn=a.min(2); mx=a.max(2)
    white=(mn>thr)&((mx-mn)<34)
    for (x0,y0,x1,y1) in erase: white[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=True
    bg=np.zeros((h,w),bool); dq=deque([(y,x) for x in range(w) for y in (0,h-1)]+[(y,x) for y in range(h) for x in (0,w-1)])
    dq=deque([p for p in dq if white[p]]); 
    for p in dq: bg[p]=True
    while dq:
        y,x=dq.popleft()
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
            yy,xx=y+dy,x+dx
            if 0<=yy<h and 0<=xx<w and white[yy,xx] and not bg[yy,xx]: bg[yy,xx]=True; dq.append((yy,xx))
    lab,C=comps((mn>246)&~bg)
    for c in C:
        if c[0]>90: bg|=(lab==c[1])
    # 只留主角：最大那一塊；其他碎片要夠大、不是細長的框線、不貼邊
    lab,C=comps(~bg); C.sort(reverse=True); keep=np.zeros((h,w),bool); keep|=(lab==C[0][1])
    for c in C[1:]:
        cw,ch=c[4]-c[2]+1,c[5]-c[3]+1; edge=c[2]<4 or c[3]<4 or c[4]>w-5 or c[5]>h-5
        if c[0]>=14 and not edge and c[0]/(cw*ch)>.18: keep|=(lab==c[1])
    bg|=~keep
    # 連在主角身上的細框線：開運算（3px 以下的直線）
    m=Image.fromarray(((~bg)*255).astype('uint8')); op=np.asarray(m.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(9)))>0
    thin=(~bg)&(~op); yy,xx=np.mgrid[0:h,0:w]; border=(xx<w*.05)|(xx>w*.95)|(yy<h*.05)|(yy>h*.96); bg|=thin&border
    near=np.asarray(Image.fromarray((bg*255).astype('uint8')).filter(ImageFilter.MaxFilter(7)))>0
    al=np.where(bg,0,255).astype(np.float32); soft=np.clip((255-mn)/110.0,0,1)*255
    al=np.where(near&~bg,np.minimum(al,soft),al); A=np.clip(al/255.0,.001,1)[...,None]
    rgb=np.where(near[...,None]&(al[...,None]<250),np.clip((a-255*(1-A))/A,0,255),a)
    o=Image.fromarray(np.dstack([rgb,al]).astype('uint8'),'RGBA'); o=o.crop(o.getchannel('A').point(lambda v:255 if v>60 else 0).getbbox())
    if o.height>maxh: o=o.resize((round(o.width*maxh/o.height),maxh),Image.LANCZOS)
    o.save(dst,'WEBP',quality=86,method=6); return o.size,os.path.getsize(dst)
C8=[(0,0,.07,.10),(.93,0,1,.10),(0,0,1,.02),(0,0,.015,1),(.985,0,1,1)]
FR=[(0,0,.025,1),(.975,0,1,1),(0,0,1,.018),(0,.985,1,1)]
if __name__=='__main__':
    R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); os.chdir(R); os.makedirs('vs/fx',exist_ok=True)
    for i in range(16,31): print('p%d'%i,cut('rpg/pets/p%d.jpg'%i,'vs/fx/p%d.webp'%i,box=(.085,.085,.915,.80),erase=C8))
    T=(0,0,.3,.13); R2=(.5,0,1,.1)
    H=dict(b11=[T],b12=[T],b14=[T],b15=[T],b17=[(0,0,.25,.13),(.55,.9,1,1)],b18=[(0,0,.25,.13),(.75,.9,1,1)],b19=[(0,0,.25,.13),(.75,.9,1,1)],b20=[(0,0,.25,.13),(.75,.9,1,1)],
      g11=[(0,0,.33,.2),R2,(.88,.9,1,1)],g12=[(0,0,.33,.2),R2,(.88,.92,1,1)],g13=[(0,0,.33,.2),R2,(.88,.92,1,1)],g14=[(0,0,.28,.18),R2,(.88,.92,1,1)],g15=[(0,0,.3,.2),R2,(.88,.92,1,1)],g16=[(0,0,.32,.24)],g18=[(0,0,.3,.2),R2,(.88,.92,1,1)],g19=[(0,0,.3,.22),(.61,.018,.985,.087)],g20=[(0,0,.3,.2),R2,(.88,.92,1,1)])
    for k in H: print(k,cut('rpg/chars/%s.jpg'%k,'vs/fx/%s.webp'%k,erase=H[k]+FR))
