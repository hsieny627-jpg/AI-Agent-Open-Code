# 切圖一層一層疊（工作資料夾 W1S、專案資料夾 W1R 用環境變數給）
import os
# 大招單字的圖拆成兩層：底色（網頁畫）＋前面的東西（透明 512×512）➜ 圖才會動
import cv2, numpy as np, json, sys, math
sys.path.insert(0,os.environ['W1S'] + '/nm'); import words as Wd, name as N
from PIL import Image
S=Wd.S; Z=Wd.Z; BG={}; CUR=['']; MODE=[0]; bg0=Wd.bg
def bg(a,b,gy=.45):
    BG.setdefault(CUR[0],[a,b,gy]); return np.full((Z,Z,3),float(MODE[0]),np.float32)
Wd.bg=bg
def claw():   # 虎爪：一隻老虎的腳掌＋四根又尖又亮的爪子，後面三道爪痕
    b=bg('#8a3ae0','#1a0640'); y,x=np.mgrid[0:Z,0:Z]/Z
    for k in range(3):
        X=.56+k*.17; t=np.linspace(0,1,50); c=np.stack([X+.12-.24*t+.03*np.sin(np.pi*t),.06+.86*t],1); w=.030*np.sin(np.pi*t)**.6; P=np.concatenate([c-np.stack([w,w*.2],1),(c+np.stack([w,w*.2],1))[::-1]]); m=Wd.fillp([P]); g=N.bl(m,12); b=np.clip(b*(1-g[...,None]*.6)+N.hx('#ff9af0')*g[...,None]*.8,0,1); b=b*(1-m[...,None])+m[...,None]
    def pt(P,c0,c1,o=5,edge='#160a2c'):
        nonlocal b
        m=Wd.fillp(P if isinstance(P[0][0],(tuple,list,np.ndarray)) else [P]); d=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,0); hh=N.bl(np.sqrt(np.minimum(d,40)/40)*26,3); nx,ny,nz=N.light(hh,Z,1.3); t=np.clip(.45+.55*(-nx*.5-ny*.75),0,1)[...,None]; e=N.bl(cv2.dilate(m,np.ones((2*o+1,2*o+1))),1.); b=b*(1-e[...,None])+N.hx(edge)*e[...,None]; b=b*(1-m[...,None])+(N.hx(c0)*(1-t)+N.hx(c1)*t)*m[...,None]
    el=lambda cx,cy,rx,ry,r=0:[(cx+math.cos(a)*rx*math.cos(r)-math.sin(a)*ry*math.sin(r),cy+math.cos(a)*rx*math.sin(r)+math.sin(a)*ry*math.cos(r)) for a in np.linspace(0,2*np.pi,70,endpoint=False)]
    pt([(-.05,.78),(.16,.50),(.44,.44),(.52,.62),(.40,.86),(.20,1.08),(-.05,1.08)],'#e8741a','#ffc061')      # 手臂
    for (cx,cy,r) in ((.55,.80,.35),(.60,.655,.12),(.575,.505,-.12),(.475,.385,-.45)):      # 四根爪子
        a=r+.10; L=.27; ux,uy=math.cos(a),math.sin(a); vx,vy=-uy,ux; n=30; t=np.linspace(0,1,n); mid=[(cx-.02+ux*L*q+vx*(.055*math.sin(q*1.9)),cy+uy*L*q+vy*(.055*math.sin(q*1.9))) for q in t]; w=.036*(1-t)**.72
        pt([(p[0]-vx*k,p[1]-vy*k) for p,k in zip(mid,w)]+[(p[0]+vx*k,p[1]+vy*k) for p,k in list(zip(mid,w))[::-1]],'#aebee6','#ffffff',4)
    pt(el(.37,.62,.20,.215,.2),'#f0831f','#ffcf78')
    for (cx,cy,r) in ((.52,.79,.35),(.565,.655,.12),(.54,.515,-.12),(.445,.405,-.45)): pt(el(cx,cy,.092,.070,r),'#f08a24','#ffd98c')
    for q in ([(.10,.60),(.24,.52),(.27,.545),(.13,.66)],[(.06,.76),(.22,.66),(.25,.69),(.10,.83)],[(.13,.90),(.27,.79),(.30,.825),(.17,.97)],[(.29,.45),(.36,.43),(.35,.50)]): m=N.bl(Wd.fillp([q]),1.2)[...,None]; b=b*(1-m)+N.hx('#3a1a10')*m
    return b
def run(k,f):
    CUR[0]=k; MODE[0]=0; B=np.clip(f(),0,1).astype(np.float64); MODE[0]=1; Q=np.clip(f(),0,1).astype(np.float64)
    if k not in BG: return B,np.ones((Z,Z))
    al=np.clip(1-(Q-B).mean(-1),0,1); c=np.clip(B/np.maximum(al,1e-3)[...,None],0,1); return c,al
def save(k,c,al):
    im=np.dstack([c,al]); im=np.clip(im*255+.5,0,255).astype(np.uint8); Image.fromarray(im,'RGBA').save(S+'nm/ly/'+k+'.webp',quality=80,alpha_quality=80,method=6) if al.min()<.99 else Image.fromarray(im[...,:3]).save(S+'nm/ly/'+k+'.webp',quality=80,method=6)
def show(k,c,al):
    MODE[0]=0; b=bg0(*BG[k]) if k in BG else np.zeros((Z,Z,3)); return np.clip(b*(1-al[...,None])+c*al[...,None],0,1)
if __name__=='__main__':
    T=Wd.W_(); T['claws']=claw; L=sys.argv[1:] or list(T)
    def face(): c=Wd.rd(Wd.R+'clk.webp'); h,w=c.shape[:2]; return Wd.add(bg('#4a2a9c','#0e0730'),Wd.fit(c[:,:int(w*.72)],.97),1.15)
    def hands(): c=Wd.rd(Wd.R+'clk.webp'); h,w=c.shape[:2]; g=c[:,int(w*.74):int(w*.87)]; g2=c[:,int(w*.87):]; s,q=math.sin(math.radians(60)),math.cos(math.radians(60)); b=Wd.add(bg('#4a2a9c','#0e0730'),Wd.fit(g,.50,.5+.20*s,.5-.20*q,math.radians(60)),1.3); return Wd.add(b,Wd.fit(g2,.36,.5-.135*s,.5-.135*q,math.radians(-60)),1.3)
    if 'time' in L: T['time']=face; T['time2']=hands; L=L+['time2']
    I=[]
    for k in L:
        c,al=run(k,T[k]); save(k,c,al); I.append((cv2.resize(show(k,c,al),(256,256),interpolation=cv2.INTER_AREA)[...,::-1]*255).astype(np.uint8))
    while len(I)%7: I.append(np.zeros((256,256,3),np.uint8))
    cv2.imwrite(S+'nm/out/_ly.jpg',np.concatenate([np.concatenate(I[i:i+7],1) for i in range(0,len(I),7)],0),[1,90]); json.dump(BG,open(S+'nm/ly/bg.json','w')); print(len(L),json.dumps(BG))
