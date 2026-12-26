# 放大過的寶物 ➜ 去背（東西 ＝ SAM 圈、不透明；光和煙 ＝ 灰底還原成透明）➜ 512 的 webp
import sys, os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, cv2
from paint_seg import *
D=os.environ['W1S']+'/tre/'; O=D+'o5/'; os.makedirs(O,exist_ok=True); N=1024
# 要的點（0～1，寶物那一塊）；ell ＝ (cx,cy,rx,ry) 直接用橢圓當「一定不透明」
BODY=[(228,91),(241,118),(236,148),(262,174),(270,196),(290,211),(345,227),(400,216),(432,200),(450,191),(488,211),(474,220),(436,230),(394,253),(352,292),(318,326),(286,344),(262,353),(263,366),(283,390),(314,412),(315,426),(280,433),(228,434),(178,433),(143,426),(144,412),(176,390),(194,366),(195,354),(168,340),(138,319),(112,287),(107,252),(126,232),(165,214),(186,198),(192,174),(219,148),(213,118)]
L={'time0':dict(p=[(.5,.16),(.5,.5),(.5,.84),(.29,.5),(.71,.5)],r=(.22,.05,.78,.97),add=[(.5,.345,.155,.185),(.5,.66,.155,.185)],rc=[(.30,.12,.70,.20),(.30,.81,.70,.90)]),'time1':dict(p=[(.5,.16),(.5,.5),(.5,.84),(.29,.5),(.71,.5)],r=(.22,.05,.78,.97)),
 'star0':dict(p=[(.5,.5),(.33,.8),(.67,.8),(.2,.43),(.8,.43)]),'star1':dict(p=[(.5,.5),(.5,.18),(.5,.82),(.18,.5),(.82,.5)]),
 'shoe0':dict(p=[(.55,.74),(.82,.8),(.5,.48),(.6,.3)]),'shoe1':dict(p=[(.55,.74),(.82,.8),(.5,.48),(.6,.3)]),
 'crown0':dict(p=[(.5,.55),(.25,.7),(.75,.7),(.5,.27)]),'crown1':dict(p=[(.5,.6),(.24,.73),(.76,.73),(.5,.37)]),
 'shd0':dict(p=[(.5,.5),(.25,.5),(.75,.5),(.5,.2),(.5,.8)],ell=1),'shd1':dict(p=[(.5,.5),(.32,.22),(.68,.22),(.5,.86)],r=(.17,.04,.79,.97)),
 'heart0':dict(p=[(.5,.5),(.33,.33),(.67,.33),(.5,.82)]),'heart1':dict(p=[(.5,.56),(.5,.88),(.22,.37),(.78,.37)]),
 'lamp0':dict(p=[(.46,.56),(.46,.84),(.12,.47),(.82,.47),(.46,.32),(.32,.55),(.6,.55),(.46,.63),(.46,.42)],poly=BODY),'lamp1':dict(p=[(.46,.56),(.46,.84),(.12,.47),(.82,.47),(.46,.32),(.32,.55),(.6,.55),(.46,.63),(.46,.42)],poly=BODY),
 'egg0':dict(p=[(.5,.5),(.5,.2),(.5,.82)],big=1),'egg1':dict(p=[(.5,.5),(.5,.2),(.5,.82),(.25,.5),(.75,.5)],big=1),'egg2':dict(p=[(.5,.5),(.5,.2),(.5,.82),(.25,.5),(.75,.5)],big=1)}
want=sys.argv[1:] or list(L)
for nm in want:
    q=L[nm]; f=D+'o4/'+nm+'.png'; P=Pic(f,1); W=P.a.shape[0]; box=(0,0,W,W); im=P.crop(*box,N).astype(np.float32)/255
    m,sc=P.sam(box,[(x*W,y*W) for x,y in q['p']],[(8,8),(W-8,8),(8,W-8),(W-8,W-8)],rect=tuple(v*W for v in q['r']) if 'r' in q else None)
    m=cv2.resize(m.astype(np.float32),(N,N),interpolation=cv2.INTER_CUBIC)>0
    if q.get('ell') or q.get('big'):   # 圓的、蛋：用凸包，一定是滿的
        c,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(c,key=cv2.contourArea)
        if q.get('ell'):
            g=cv2.cvtColor((im*255).astype(np.uint8),cv2.COLOR_RGB2GRAY); hc=cv2.HoughCircles(cv2.GaussianBlur(g,(0,0),3),cv2.HOUGH_GRADIENT,1.5,400,param1=120,param2=40,minRadius=int(N*.36),maxRadius=int(N*.47)); x,y,r=hc[0][0]; print(nm,'圓',x,y,r); m=np.zeros((N,N),np.uint8); cv2.circle(m,(int(x),int(y)),int(r),1,-1); m=m>0
        else: m=np.zeros((N,N),np.uint8); cv2.fillConvexPoly(m,cv2.convexHull(c),1); m=cv2.erode(m,np.ones((3,3),np.uint8),iterations=2)>0
    for ex,ey,rx,ry in q.get('add',()): t=np.zeros((N,N),np.uint8); cv2.ellipse(t,(int(ex*N),int(ey*N)),(int(rx*N),int(ry*N)),0,0,360,1,-1); m=m|(t>0)
    if 'poly' in q: t=np.zeros((N,N),np.uint8); cv2.fillPoly(t,[np.array([(x/500*N,y/500*N) for x,y in q['poly']],np.int32)],1); m=m|(cv2.erode(t,np.ones((3,3),np.uint8))>0)
    for a0,b0,a1,b1 in q.get('rc',()): m[int(b0*N):int(b1*N),int(a0*N):int(a1*N)]=True
    n,lb,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),8); m=np.isin(lb,[i for i in range(1,n) if st[i,4]>1800])
    inv=(~m).astype(np.uint8); n,lb,st,_=cv2.connectedComponentsWithStats(inv,4)
    for i in range(1,n):
        if st[i,4]<(60000 if nm[:4]=='time' else 2600): m[lb==i]=True
    S0=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.5); bg=np.median(np.concatenate([im[:30].reshape(-1,3),im[-30:].reshape(-1,3)]),0)
    # 顏色的雜點先弄平（亮度留清楚）
    y=cv2.cvtColor(im,cv2.COLOR_RGB2YCrCb); y[...,1]=cv2.bilateralFilter(y[...,1],9,.05,6); y[...,2]=cv2.bilateralFilter(y[...,2],9,.05,6); g=np.clip(cv2.cvtColor(y,cv2.COLOR_YCrCb2RGB),0,1)
    d=np.where(g>bg,(g-bg)/(1-bg),(bg-g)/bg); a=np.clip((d.max(2)-.075)/(1-.075),0,1); a=cv2.GaussianBlur(a,(0,0),1.0); al=np.maximum(a,np.clip(S0*1.6-.3,0,1))
    # 不是這個寶物的東西（從隔壁跑進來的）：碰到圖的邊、又沒有連到寶物 ➜ 拿掉
    n,lb,st,_=cv2.connectedComponentsWithStats((al>.10).astype(np.uint8),8); keep=set(np.unique(lb[m]))
    for i in range(1,n):
        if i in keep: continue
        x0,y0,w,h,ar=st[i]
        if x0<=3 or y0<=3 or x0+w>=N-3 or y0+h>=N-3 or ar<14: al[cv2.dilate((lb==i).astype(np.uint8),np.ones((9,9),np.uint8))>0]=0
    yy,xx=np.mgrid[0:N,0:N]; e=np.minimum(np.minimum(xx,N-1-xx),np.minimum(yy,N-1-yy))/70.; e=np.clip(e,0,1); al=np.where(m,al,al*e*e*(3-2*e)); al=al*np.clip(np.minimum(np.minimum(xx,N-1-xx),np.minimum(yy,N-1-yy))/8.,0,1)
    fg=np.clip((g-bg*(1-al[...,None]))/np.maximum(al[...,None],.03),0,1); fg=np.where(m[...,None],im,fg)
    # 透明的地方也塗上旁邊的顏色（縮小、放大都不會有灰邊）
    w=np.clip(al*4,0,1)[...,None]; c=fg*w; k=w.copy()
    for s in (4,10,24,60): c2=cv2.GaussianBlur(fg*w,(0,0),s); k2=cv2.GaussianBlur(w,(0,0),s)[...,None] if w.ndim==2 else cv2.GaussianBlur(w[...,0],(0,0),s)[...,None]; t=np.clip(1-k,0,1); c=c+t*c2; k=k+t*k2
    fg=np.where(al[...,None]>.02,fg,c/np.maximum(k,1e-4))
    out=np.dstack([np.clip(fg,0,1),al]).astype(np.float32); pm=out.copy(); pm[...,:3]*=out[...,3:]; r=cv2.resize(pm,(512,512),interpolation=cv2.INTER_AREA); r2=cv2.resize(out[...,:3],(512,512),interpolation=cv2.INTER_AREA); A=r[...,3:]; C=np.where(A>.02,r[...,:3]/np.maximum(A,1e-4),r2); r=np.dstack([np.clip(C,0,1),A]).astype(np.float32)
    cv2.imwrite(O+nm+'.png',(cv2.cvtColor(r,cv2.COLOR_RGBA2BGRA)*255+.5).astype(np.uint8)); print(nm,'%.2f'%sc.max(),'%.2f'%m.mean(),flush=True)
