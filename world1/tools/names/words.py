# 每個英文字的小圖（老師的圖切出來）➜ world1/nm/w/（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 大招名字裡每一個英文字的圖（256×256）：老師的圖切下來＋幾張自己畫的
import cv2, numpy as np, math, sys
sys.path.insert(0,os.environ['W1S'] + '/nm'); import name as N
S=os.environ['W1S'] + '/'; R=N.R; H=N.H_; Z=512
def sq(a,cx,cy,s):   # 從圖切一塊正方形（中心、邊長，0～1 用高度算）
    h,w=a.shape[:2]; r=int(s*h/2); x,y=int(cx*w),int(cy*h); p=cv2.copyMakeBorder(a,r,r,r,r,cv2.BORDER_REPLICATE); return cv2.resize(p[y:y+2*r,x:x+2*r],(Z,Z),interpolation=cv2.INTER_AREA if 2*r>Z else cv2.INTER_CUBIC)
def bg(a,b,gy=.45):  # 深色的底（中間亮、旁邊暗）
    y,x=np.mgrid[0:Z,0:Z]/Z; d=np.clip(np.hypot(x-.5,y-gy)*1.35,0,1)[...,None]; return (N.hx(a)*(1-d)+N.hx(b)*d).astype(np.float32)
def add(b,a,k=1.): return np.clip(b*(1-np.clip(a.max(-1,keepdims=True)*.9,0,1))+a*k,0,1)
def fit(a,s=.92,x=.5,y=.5,r=0.,fl=0):    # 黑底的圖放進正方形
    if fl: a=a[:,::-1]
    h,w=a.shape[:2]; k=s*Z/max(h,w); c,q=math.cos(r)*k,math.sin(r)*k; M=np.float32([[c,-q,x*Z-c*w/2+q*h/2],[q,c,y*Z-q*w/2-c*h/2]]); return cv2.warpAffine(a,M,(Z,Z),flags=cv2.INTER_AREA if k<.7 else cv2.INTER_CUBIC,borderValue=(0,0,0))
def rd(f): return cv2.imread(f,cv2.IMREAD_COLOR)[...,::-1].astype(np.float32)/255
def fillp(P,sz=Z): o=np.zeros((sz,sz),np.uint8); cv2.fillPoly(o,[np.round(np.array(p)*sz*16).astype(np.int32) for p in P],255,cv2.LINE_AA,4); return o.astype(np.float32)/255
def star(cx,cy,r,q=.46,a0=-math.pi/2,n=5): return [(cx+math.cos(a0+i*math.pi/n)*(r if i%2==0 else r*q),cy+math.sin(a0+i*math.pi/n)*(r if i%2==0 else r*q)) for i in range(2*n)]
def emb(b,m,ramp_,depth=26,edge='#5a2a02'):  # 把一個形狀做成立體金屬
    d=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,0); hh=N.bl(np.minimum(d,depth),1.6); nx,ny,nz=N.light(hh,Z,1.9); t=np.clip(.52+.5*(-nx*.45-ny*.8),0,1); c=N.ramp(t,ramp_); o=cv2.dilate(m,np.ones((9,9))); o=N.bl(o,1.); sh=cv2.warpAffine(N.bl(o,8),np.float32([[1,0,7],[0,1,12]]),(Z,Z))*.5; b=b*(1-sh[...,None]); b=b*(1-o[...,None])+N.hx(edge)*o[...,None]; return b*(1-m[...,None])+c*m[...,None]
GOLD=[(0,'#8a4204'),(.25,'#e0860f'),(.5,'#ffc52e'),(.62,'#ffe98a'),(.8,'#ffffff'),(1,'#ffffff')]
def blob(seed,r0=.36):   # 一灘油漆
    rg=np.random.RandomState(seed); n=220; t=np.linspace(0,2*np.pi,n,endpoint=False); r=np.full(n,r0)
    for k,a in ((2,.03),(3,.035),(5,.03),(7,.025),(11,.02)): r+=a*np.sin(k*t+rg.rand()*6)
    for i in range(7): c=rg.rand()*6.28; r+=.085*np.exp(-((np.angle(np.exp(1j*(t-c))))/.11)**2)
    P=[[(.5+math.cos(a)*q,.5+math.sin(a)*q) for a,q in zip(t,r)]]
    for i in range(7): a=rg.rand()*6.28; q=r0+.09+rg.rand()*.05; s=.012+rg.rand()*.022; P.append([(.5+math.cos(a)*q+math.cos(z)*s,.5+math.sin(a)*q+math.sin(z)*s) for z in np.linspace(0,6.28,24)])
    o=np.zeros((Z,Z),np.float32)
    for p in P: o=np.maximum(o,fillp([p]))
    return o
def paint(b,m,c0,c1,sp):   # 油漆：滑滑亮亮的
    d=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,0); hh=N.bl(np.sqrt(np.minimum(d,46)/46)*30,3); nx,ny,nz=N.light(hh,Z,1.2); t=np.clip(.35+.6*(-nx*.45-ny*.8),0,1)[...,None]; s=np.clip((-nx*.5-ny*.75)*1.35-.35,0,1)[...,None]**3; sh=cv2.warpAffine(N.bl(m,9),np.float32([[1,0,6],[0,1,12]]),(Z,Z))[...,None]*.42; c=N.hx(c0)*(1-t)+N.hx(c1)*t+s*sp; return (b*(1-sh))*(1-m[...,None])+np.clip(c,0,1)*m[...,None]
def flame():
    def tear(cx,cy,w,h,lean=0.,wob=0.): 
        P=[]
        for t in np.linspace(0,1,60): y=cy+h*(.5-t); ww=w*(np.sin(np.pi*min(1,(t*1.04)**.62))**1.0)*(1-t*.18); P.append((cx+ww+lean*t*t+wob*math.sin(t*7)*t,y))
        for t in np.linspace(1,0,60): y=cy+h*(.5-t); ww=w*(np.sin(np.pi*min(1,(t*1.04)**.62))**1.0)*(1-t*.18); P.append((cx-ww+lean*t*t+wob*math.sin(t*7)*t,y))
        return P
    b=bg('#4a1206','#12030a'); L=[([tear(.5,.52,.265,.80,.03,.030),tear(.33,.62,.13,.52,-.05,.02),tear(.68,.62,.13,.50,.05,-.02)],'#ff3a06','#ff8a12'),([tear(.5,.60,.195,.60,.02,.024),tear(.38,.68,.09,.34,-.03,.01),tear(.63,.68,.09,.34,.03,-.01)],'#ff8a0a','#ffc21e'),([tear(.5,.68,.125,.42,.01,.016)],'#ffd23a','#fff2a6'),([tear(.5,.745,.066,.24,0,.008)],'#fff6c8','#ffffff')]
    y=np.mgrid[0:Z,0:Z][0]/Z
    for i,(P,c0,c1) in enumerate(L):
        m=np.zeros((Z,Z),np.float32)
        for p in P: m=np.maximum(m,fillp([p]))
        m=N.bl(m,1.4); g=N.bl(m,26 if i==0 else 9); b=np.clip(b+N.hx(c0)*g[...,None]*(.75 if i==0 else .25),0,1); t=np.clip((y-.15)/.75,0,1)[...,None]; c=N.hx(c0)*(1-t)+N.hx(c1)*t; b=b*(1-m[...,None])+c*m[...,None]
    return b
def stopsign():
    b=bg('#8fd0ff','#2f7fd8'); a=[math.pi/8+i*math.pi/4 for i in range(8)]; o=lambda r:[(.5+math.cos(x)*r,.5+math.sin(x)*r) for x in a]; m0,m1,m2=fillp([o(.455)]),fillp([o(.43)]),fillp([o(.395)]); sh=cv2.warpAffine(N.bl(m0,9),np.float32([[1,0,5],[0,1,12]]),(Z,Z))*.45; b=b*(1-sh[...,None]); y=(np.mgrid[0:Z,0:Z][0]/Z)[...,None]
    for m,c0,c1 in ((m0,'#9a0f1c','#6a0812'),(m1,'#ffffff','#e6ecf6'),(m2,'#ff4a4a','#c40f22')): b=b*(1-m[...,None])+(N.hx(c0)*(1-y)+N.hx(c1)*y)*m[...,None]
    h=np.zeros((Z,Z),np.uint8); q=lambda x,y0,y1,w:cv2.line(h,(int(x*Z*16),int(y0*Z*16)),(int(x*Z*16),int(y1*Z*16)),255,int(w*Z),cv2.LINE_AA,4)      # 手掌
    q(.385,.36,.56,.062); q(.462,.285,.56,.064); q(.540,.285,.56,.064); q(.617,.345,.56,.060); cv2.fillPoly(h,[np.round(np.array([(.352,.53),(.648,.53),(.648,.62),(.60,.72),(.54,.745),(.46,.745),(.405,.72),(.352,.65)])*Z*16).astype(np.int32)],255,cv2.LINE_AA,4); cv2.line(h,(int(.36*Z),int(.66*Z)),(int(.285*Z),int(.545*Z)),255,int(.062*Z),cv2.LINE_AA); m=N.bl(h.astype(np.float32)/255,1.)
    sh=cv2.warpAffine(N.bl(m,5),np.float32([[1,0,3],[0,1,7]]),(Z,Z))*.4*(1-m); b=b*(1-sh[...,None]); b=b*(1-m[...,None])+m[...,None]; 
    for x in (.4235,.501,.5785): cv2.line(b,(int(x*Z),int(.40*Z)),(int(x*Z),int(.53*Z)),(.80,.12,.18),3,cv2.LINE_AA)
    return np.clip(b,0,1)
def hole():
    a=sq(rd(R+'st01.webp'),.40,.80,.42); y,x=np.mgrid[0:Z,0:Z]/Z; e=lambda cx,cy,rx,ry:np.hypot((x-cx)/rx,(y-cy)/ry); d=e(.5,.56,.40,.25); rg=N.fb(Z,Z,60,4,5)-.5; d=d+rg*.10; b=a*1.02
    rim=N.sm(1.16,1.02,d)*N.sm(.94,1.02,d); b=b*(1-rim[...,None]*.55)+N.hx('#e8dcc4')*rim[...,None]*.45; m=N.sm(1.01,.985,d); dep=np.clip((y-.56)/.25*.5+.5,0,1); w=N.hx('#7a5a3c')*np.clip(.95-dep*1.55,0,1)[...,None]*(.75+.5*N.fb(Z,Z,34,4,9)[...,None]); c=w+N.hx('#020308')*(1-np.clip(.95-dep*1.55,0,1)[...,None]); b=b*(1-m[...,None])+c*m[...,None]; return np.clip(b,0,1)
def ball():
    b=bg('#bfe6ff','#4a9ae6'); y,x=np.mgrid[0:Z,0:Z]/Z; r=np.hypot(x-.5,y-.48)/.34; m=N.sm(1.01,.985,r); sh=N.sm(1.,0.,np.hypot((x-.5)/.34,(y-.87)/.07))*.5; b=b*(1-sh[...,None]); nz=np.sqrt(np.clip(1-r*r,0,1)); nx,ny=(x-.5)/.34,(y-.48)/.34; l=np.clip(-nx*.45-ny*.6+nz*.66,0,1); u=np.arctan2(nx*.9+nz*.35,nz*.94-nx*.33); c=np.where((np.abs(ny*.96+nz*.1)<.20)[...,None],N.hx('#ffffff'),np.where((ny<0)[...,None],N.hx('#ff3a3a'),N.hx('#2a62f0'))); c=c*(.35+.85*l[...,None])+(np.clip(l-.90,0,1)*10)[...,None]**2*.55; b=b*(1-m[...,None])+np.clip(c,0,1)*m[...,None]; return b
def mech(a,x0,y0,x1,y1): h,w=a.shape[:2]; return a[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]
def cutbg(a,lo=.80):   # 淺灰底 ➜ 透明（從邊邊淹進來）
    u=(a*255).astype(np.uint8).copy(); h,w=u.shape[:2]; m=np.zeros((h+2,w+2),np.uint8)
    for p in ((2,2),(w-3,2),(2,h-3),(w-3,h-3),(w//2,2),(2,h//2),(w-3,h//2)): cv2.floodFill(u,m,p,(0,0,0),(4,4,4),(4,4,4),cv2.FLOODFILL_MASK_ONLY|4)
    for x_ in np.linspace(3,w-4,60).astype(int):
        for y_ in (h-3,int(h*.8),int(h*.65),int(h*.5)):
            c=a[y_,x_]; 
            if c.min()>.74 and c.max()-c.min()<.05: cv2.floodFill(u,m,(int(x_),int(y_)),(0,0,0),(4,4,4),(4,4,4),cv2.FLOODFILL_MASK_ONLY|4)
    k=1-m[1:-1,1:-1].astype(np.float32); return N.bl(cv2.erode(k,np.ones((3,3))),1.)
def onto(b,a,al,s,x=.5,y=.5):
    h,w=a.shape[:2]; k=s*Z/max(h,w); a=cv2.resize(a,(int(w*k),int(h*k)),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC); al=cv2.resize(al,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_AREA); h,w=a.shape[:2]; X,Y=int(x*Z-w/2),int(y*Z-h/2); M=np.zeros((Z,Z),np.float32); C=np.zeros((Z,Z,3),np.float32); x0,y0,x1,y1=max(0,X),max(0,Y),min(Z,X+w),min(Z,Y+h); M[y0:y1,x0:x1]=al[y0-Y:y1-Y,x0-X:x1-X]; C[y0:y1,x0:x1]=a[y0-Y:y1-Y,x0-X:x1-X]; g=N.bl(M,14)*.5; b=b*(1-g[...,None]*.35); return b*(1-M[...,None])+C*M[...,None]
def bars():      # 三塊金條
    b=bg('#4a48c8','#100e3c'); y,x=np.mgrid[0:Z,0:Z]/Z
    def bar(b,cx,cy,w,h):
        t=[(cx-w*.34,cy-h*.50),(cx+w*.42,cy-h*.50),(cx+w*.36,cy-h*.18),(cx-w*.42,cy-h*.18)]; f=[(cx-w*.42,cy-h*.18),(cx+w*.36,cy-h*.18),(cx+w*.44,cy+h*.46),(cx-w*.52,cy+h*.46)]; r=[(cx+w*.42,cy-h*.50),(cx+w*.52,cy+h*.10),(cx+w*.44,cy+h*.46),(cx+w*.36,cy-h*.18)]
        al=np.maximum(np.maximum(fillp([t]),fillp([f])),fillp([r])); e=N.bl(cv2.dilate(al,np.ones((9,9))),1.); sh=cv2.warpAffine(N.bl(al,8),np.float32([[1,0,6],[0,1,12]]),(Z,Z))*.45; b=b*(1-sh[...,None]); b=b*(1-e[...,None])+N.hx('#5a2c02')*e[...,None]
        u=np.clip((x-(cx-w*.5))/w,0,1); v=np.clip((y-(cy-h*.5))/h,0,1); gl=np.exp(-((u-v*.35-.18)/.055)**2)[...,None]*.75+np.exp(-((u-v*.35-.31)/.02)**2)[...,None]*.5
        for P,c0,c1 in ((t,'#ffe27a','#fff6c4'),(f,'#ffc93a','#e08a0c'),(r,'#c8740a','#8a4a04')): m=fillp([P])[...,None]; k=np.clip((v-.1)/.8,0,1)[...,None]; c=np.clip(N.hx(c0)*(1-k)+N.hx(c1)*k+gl*(1. if P is not r else .25),0,1); b=b*(1-m)+c*m
        q=[(cx-w*.30,cy-h*.06),(cx+w*.26,cy-h*.06),(cx+w*.31,cy+h*.33),(cx-w*.37,cy+h*.33)]; o=N.bl(fillp([q]),1.); i=N.bl(cv2.erode(fillp([q]),np.ones((7,7))),1.); b=b*(1-(o-i)[...,None]*.45); return b
    b=bar(b,.30,.68,.50,.32); b=bar(b,.73,.68,.50,.32); b=bar(b,.51,.38,.50,.32)
    for X,Y,R_ in ((.80,.20,.085),(.16,.30,.055),(.90,.50,.045)): d=np.minimum(np.abs(x-X)*6+np.abs(y-Y),np.abs(x-X)+np.abs(y-Y)*6)/R_; g=np.clip(1.15-d,0,1)[...,None]; b=np.clip(b+g,0,1)
    return b
def lightbeam():  # 一顆亮亮的星星射出一道光
    b=bg('#23389c','#050826',.3); y,x=np.mgrid[0:Z,0:Z]/Z; ox,oy,a=.17,.20,math.radians(38); dx,dy=x-ox,y-oy; l=dx*math.cos(a)+dy*math.sin(a); p=-dx*math.sin(a)+dy*math.cos(a); w=.030+np.clip(l,0,2)*.17; q=np.abs(p)/w; on=N.sm(-.02,.05,l); n=N.fb(Z,Z,46,4,3); c=np.exp(-q**4*.9)*on*(.88+.18*n); co=np.exp(-(q*2.1)**2)*on
    b=np.clip(b+N.hx('#4fb0ff')*(np.exp(-(q/1.5)**2)*on*.55)[...,None]+N.hx('#bfe9ff')*(c*.62)[...,None]+(co*.62)[...,None],0,1); r=np.hypot(dx,dy); b=np.clip(b+N.hx('#ffffff')*np.exp(-(r/.055)**2)[...,None]*1.2+N.hx('#9fdcff')*np.exp(-(r/.14)**2)[...,None]*.8,0,1); d=np.minimum(np.abs(dx)*9+np.abs(dy),np.abs(dx)+np.abs(dy)*9)/.20; b=np.clip(b+np.clip(1.05-d,0,1)[...,None],0,1); return b
def W_():
    brs=lambda i:N.cell('brs.webp',i,4,4); T={}
    T['sky']=lambda:sq(rd(R+'st08.webp'),.60,.21,.42)
    T['sword']=lambda:add(bg('#2b4fd0','#070d34'),fit(rd(R+'tsw2.webp'),1.02,.5,.5,.0),1.15)
    T['stop']=stopsign
    def tm(): c=rd(R+'clk.webp'); h,w=c.shape[:2]; f=c[:,:int(w*.72)]; b=add(bg('#4a2a9c','#0e0730'),fit(f,.97),1.15); g=c[:,int(w*.74):int(w*.87)]; g2=c[:,int(w*.87):]; b=add(b,fit(g,.50,.5+.20*math.sin(math.radians(60)),.5-.20*math.cos(math.radians(60)),math.radians(60)),1.3); b=add(b,fit(g2,.36,.5-.135*math.sin(math.radians(60)),.5-.135*math.cos(math.radians(60)),math.radians(-60)),1.3); return b
    T['time']=tm
    T['black']=lambda:paint(bg('#ffffff','#cfd8ea'),blob(4),'#020204','#23262f',.9)
    T['golden']=bars
    T['hole']=hole
    T['water']=lambda:add(bg('#1a78d8','#052458'),fit(brs(6),1.06,.5,.52),1.25)
    T['horses']=lambda:add(bg('#0f6f9c','#04203c'),fit(N.tex(R+'hors.webp',(.33,.02,1,.90)),1.14,.5,.5),1.1)
    T['shooting']=lambda:add(bg('#2a1a68','#080420'),fit(N.tex(R+'comet.webp',(0,0,1,.5)),1.20,.47,.53,-.55),1.25)
    T['stars']=lambda:emb(emb(emb(bg('#3a35b0','#0c0a3a'),fillp([star(.37,.60,.27)]),GOLD),fillp([star(.70,.37,.19)]),GOLD,20),fillp([star(.76,.76,.115)]),GOLD,14)
    T['star']=lambda:emb(bg('#3a35b0','#0c0a3a'),fillp([star(.5,.53,.40)]),GOLD,34)
    T['beam']=lightbeam
    T['dragon']=lambda:add(bg('#8a3a06','#240a04'),fit(N.tex(H+'ultd.webp',(.72,.0,1,.36)),1.20,.47,.52),1.15)
    T['ice']=lambda:add(bg('#1f7fd0','#062a5a'),fit(brs(4),1.02),1.3)
    T['bird']=lambda:add(bg('#14508c','#041a3a'),fit(N.tex(H+'ultp.webp',(0,0,.5,1)),1.05,.5,.5),1.2)
    T['lightning']=lambda:add(bg('#26308c','#050a26'),fit(N.hc('fx.webp',4,3,2),1.12),1.45)
    def tig(): a=rd(S+'new11/tiger.jpg'); q=mech(a,.612,.165,.692,.315); q=sq(a,.6455,.262,.20); m=cutbg(q); y,x=np.mgrid[0:Z,0:Z]/Z; m=m*N.sm(1.02,.98,y); return onto(bg('#ffb03a','#e0560c'),q,m,1.0)
    T['tiger']=tig
    T['fire']=flame
    T['lion']=lambda:add(bg('#7a1c06','#1e0404'),fit(N.tex(H+'ultl.webp',(.34,.0,.5,.70)),1.12,.48,.50),1.15)
    def clw():
        b=bg('#8a3ae0','#1a0640')
        for k in range(3): x=.30+k*.20; t=np.linspace(0,1,50); c=np.stack([x+.13-.26*t+.03*np.sin(np.pi*t),.10+.80*t],1); w=.036*np.sin(np.pi*t)**.6; P=np.concatenate([c-np.stack([w,w*.2],1),(c+np.stack([w,w*.2],1))[::-1]]); m=fillp([P]); g=N.bl(m,12); b=np.clip(b*(1-g[...,None]*.6)+N.hx('#ff9af0')*g[...,None]*.8,0,1); b=b*(1-m[...,None])+m[...,None]
        return b
    T['claws']=clw
    def pw(): a=rd(R+'aura.webp'); h,w=a.shape[:2]; return add(bg('#6a4a08','#140c02'),fit(a[int(h*.02):int(h*.62),int(w*.25):int(w*.5)],1.06,.5,.52),1.5)
    T['power']=pw
    T['ball']=ball
    def can(): a=rd(S+'new52/p50.jpg'); return np.clip(sq(a,.245,.80,.42)*1.12,0,1)
    T['cannon']=can
    def las():
        b=bg('#0c3a6a','#020a1c'); y,x=np.mgrid[0:Z,0:Z]/Z; d=np.abs((x-.5)*.5+(y-.5)*.866); g=np.exp(-(d/.10)**2)[...,None]*N.hx('#1aa6ff')*.9+np.exp(-(d/.035)**2)[...,None]*N.hx('#7fe9ff')+np.exp(-(d/.014)**2)[...,None]; return np.clip(b+g,0,1)
    T['laser']=las
    M=lambda: rd(S+'foesrc/mech.jpg')
    def rob(): a=mech(M(),.048,.04,.302,.50); return onto(bg('#ffd89a','#f08a2a'),a,cutbg(a),1.10,.5,.57)
    T['robot']=rob
    def sup(): a=mech(M(),.018,.04,.302,.965); al=cutbg(a); b=bg('#fff2a6','#ff8a1a'); y,x=np.mgrid[0:Z,0:Z]/Z; an=np.arctan2(y-.5,x-.60); ry=(np.sin(an*14)>0).astype(np.float32); b=b*(1-N.bl(ry,1.)[...,None]*.18)+N.bl(ry,1.)[...,None]*.18; b=onto(b,a,al,.98,.62,.51); return onto(b,a,al,.34,.17,.80)
    T['super']=sup
    return T
if __name__=='__main__':
    T=W_(); L=sys.argv[1:] or list(T); I=[]
    for k in L: a=np.clip(T[k](),0,1); cv2.imwrite(S+'nm/wd/'+k+'.png',(a[...,::-1]*255).astype(np.uint8)); b=(cv2.resize(a,(256,256),interpolation=cv2.INTER_AREA)[...,::-1]*255).astype(np.uint8).copy(); cv2.putText(b,k,(8,246),0,.7,(0,0,0),4); cv2.putText(b,k,(8,246),0,.7,(255,255,255),2); I.append(b)
    while len(I)%7: I.append(np.zeros((256,256,3),np.uint8))
    cv2.imwrite(S+'nm/out/_w.jpg',np.concatenate([np.concatenate(I[i:i+7],1) for i in range(0,len(I),7)],0),[1,90]); print(len(L))
