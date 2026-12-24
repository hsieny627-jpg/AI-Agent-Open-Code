# 老師的戰士、寵物圖 ➜ 立體戰士（給 vs/a3/eng.js 用）
#   放大 4 倍（RealESRGAN 動漫）➜ 去背（isnet-anime）➜ 算深度（Depth-Anything-V2-small）➜ 存兩個小檔：
#   h/<名字>.webp ＝ 顏色＋去背；h/<名字>n.webp ＝ R、G 法線（受光用）、B 高低（立體用）
# 用法：ML=<三個 onnx 模型的資料夾> TH=3 python hero.py [b01 g57 p16 …]（不寫 ＝ 全部；已經有的跳過，FORCE=1 重做）
import sys, os, json, time, numpy as np, cv2, onnxruntime as ort
from PIL import Image
from scipy import ndimage as ndi
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.join(HERE,'..','..','..'); OUT=os.path.join(HERE,'..','h'); ML=os.environ['ML']
so=ort.SessionOptions(); so.intra_op_num_threads=int(os.environ.get('TH','3')); _s={}
def S(n):
    if n not in _s: _s[n]=ort.InferenceSession(os.path.join(ML,n),so,providers=['CPUExecutionProvider'])
    return _s[n]
def up4(im):
    s=S('up.onnx'); i=s.get_inputs()[0].name; h,w=im.shape[:2]; T=128; P=10; out=np.zeros((h*4,w*4,3),np.float32); pad=cv2.copyMakeBorder(im,P,P+T,P,P+T,cv2.BORDER_REFLECT)
    for y in range(0,h,T):
        for x in range(0,w,T):
            t=pad[y:y+T+2*P,x:x+T+2*P].astype(np.float32)/255.; r=s.run(None,{i:t.transpose(2,0,1)[None]})[0][0].transpose(1,2,0)[P*4:(P+T)*4,P*4:(P+T)*4]
            hh=min(T*4,h*4-y*4); ww=min(T*4,w*4-x*4); out[y*4:y*4+hh,x*4:x*4+ww]=r[:hh,:ww]
    return (np.clip(out,0,1)*255).round().astype(np.uint8)
def cut(im):
    s=S('isnet.onnx'); i=s.get_inputs()[0].name; h,w=im.shape[:2]; N=1024; k=N/max(h,w); a=cv2.resize(im,(int(w*k),int(h*k)),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC)
    c=np.zeros((N,N,3),np.float32); oy=(N-a.shape[0])//2; ox=(N-a.shape[1])//2; c[oy:oy+a.shape[0],ox:ox+a.shape[1]]=a/255.
    r=np.squeeze(s.run(None,{i:c.transpose(2,0,1)[None]})[0])[oy:oy+a.shape[0],ox:ox+a.shape[1]]; return np.clip(cv2.resize(r,(w,h),interpolation=cv2.INTER_LINEAR),0,1)
def depth(im):
    s=S('depth.onnx'); i=s.get_inputs()[0].name; h,w=im.shape[:2]; N=518; k=N/min(h,w); H=int(round(h*k/14))*14; W=int(round(w*k/14))*14
    a=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255.; a=(a-[.485,.456,.406])/[.229,.224,.225]
    return cv2.resize(np.squeeze(s.run(None,{i:a.transpose(2,0,1)[None].astype(np.float32)})[0]),(w,h),interpolation=cv2.INTER_CUBIC)
# 每一批卡片的外框、名字條要裁掉多少（左 上 右 下，比例）；half ＝ 半身（下面淡出）
def box(n):
    k=n[0]; i=int(n[1:])
    if k=='b':
        if i<=10: return (.03,.03,.03,.135,1)
        if i==13: return (.045,.03,.045,.085,1)
        if i==16: return (.06,.05,.06,.12,1)
        if i<=20: return (.005,.005,.005,.005,0)
        if i<=30: return (.05,.02,.05,.20,1)
        if i<=44: return (.05,.05,.05,.175,1)
    if k=='g':
        if i<=10: return (.03,.02,.03,.075,1)
        if i==17: return (.05,.05,.05,.14,1)
        if i<=20: return (.03,.02,.03,.03,1)
        if i in (25,): return (.05,.05,.05,.125,1)
        if i in (29,31): return (.06,.05,.06,.115,1)
        if i<=31: return (.03,.03,.03,.085,0)
        if i<=36: return (.05,.04,.05,.05,1)
        if i<=56: return (.07,.045,.07,.135,1)
        if i<=66: return (.05,.05,.05,.17,1)
    if k=='p': return (.085,.105,.085,.175,0)
    return (.01,.01,.01,.01,0)
def run(n):
    src=os.path.join(ROOT,'rpg','pets' if n[0]=='p' else 'chars',n+'.jpg'); im=np.array(Image.open(src).convert('RGB')); h,w=im.shape[:2]; L,T,R,B,half=OV.get(n,box(n))
    old=os.path.join(HERE,'..','..','fx',n+'.webp')
    if n[0]=='p' and os.path.exists(old):                       # 寵物 16～30：外框壓在翅膀上 ➜ 用以前去好背的圖當範圍，外面先塗白
        o=np.array(Image.open(old).convert('RGBA')); q=o[...,:3].copy(); q[o[...,3]<128]=255; best=max(((lambda r:(cv2.minMaxLoc(r)[1],cv2.minMaxLoc(r)[3],sc))(cv2.matchTemplate(im,cv2.resize(q,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA),cv2.TM_CCOEFF_NORMED)) for sc in (.9,.95,1.0) if int(q.shape[0]*sc)<=h and int(q.shape[1]*sc)<=w),key=lambda t:t[0]); (ox,oy),sc=best[1],best[2]
        ma=cv2.resize(o[...,3],None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA); full=np.zeros((h,w),np.uint8); full[oy:oy+ma.shape[0],ox:ox+ma.shape[1]]=ma; full=ndi.binary_dilation(full>40,iterations=2); im=im.copy(); im[~full]=255; L=T=R=B=0
    if n in WIPE:                                                 # 卡片上的號碼、英文字先塗白，去背以後再把連到外面的白色拿掉
        im=im.copy()
        for l,t,r,b in WIPE[n]: im[int(h*t):int(h*b),int(w*l):int(w*r)]=255
    bad=np.ones((h,w),np.float32)
    if n in BADGE or (n[0]=='b' and 31<=int(n[1:])<=44) or (n[0]=='g' and 37<=int(n[1:])<=66):    # 角落的號碼圓牌：柔柔淡掉
        yy,xx=np.mgrid[0:h,0:w]
        for cx,cy,r in ((.085*w,.085*w,.135*w),(w-.085*w,.085*w,.12*w)): bad*=np.clip((np.hypot(xx-cx,yy-cy)-r)/(.07*w),0,1)
    if n in WIPE:                                                 # 塗白的那一塊旁邊柔柔淡掉，翅膀不會像被刀切一樣平
        yy,xx=np.mgrid[0:h,0:w]; l,t,r,b=WIPE[n][0]; dx=np.maximum(np.maximum(l*w-xx,xx-r*w),0); dy=np.maximum(np.maximum(t*h-yy,yy-b*h),0); bad*=np.clip(np.hypot(dx,dy)/(.075*w),0,1)
    if n in RING: yy,xx=np.mgrid[0:h,0:w]; cx,cy,r=RING[n]; bad*=np.clip((np.hypot(xx-cx*w,yy-cy*w)-r*w)/(.018*w),0,1)
    sl=(slice(int(h*T),h-int(h*B)),slice(int(w*L),w-int(w*R))); im=im[sl]; bad=bad[sl]; a=up4(im); m=cut(a); d=depth(a); H,W=m.shape
    m=np.clip((m-.12)/.72,0,1)*cv2.resize(bad,(W,H),interpolation=cv2.INTER_LINEAR); lab,k=ndi.label(m>.3)          # 只留人（最大塊）和夠大的碎片（火焰、能量）
    if n in WIPE:
        A=a.astype(int); wh=(A.min(2)>222)&(A.max(2)-A.min(2)<26); lb,_=ndi.label(wh); sd=np.zeros_like(wh); sd[0]=1; sd[:int(H*.72),0]=1; sd[:int(H*.72),-1]=1; ids=np.unique(lb[sd&wh]); hole=np.isin(lb,ids[ids>0]); hole=cv2.GaussianBlur(ndi.binary_dilation(hole,iterations=2).astype(np.float32),(0,0),1.6); m=m*np.clip(1-hole*1.15,0,1); lab,k=ndi.label(m>.3)
    if k>1:
        sz=ndi.sum(np.ones_like(lab),lab,range(1,k+1)); big=int(np.argmax(sz))+1; near=ndi.binary_dilation(cv2.resize((lab==big).astype(np.uint8),(W//8,H//8))>0,iterations=9); near=cv2.resize(near.astype(np.uint8),(W,H),interpolation=cv2.INTER_NEAREST)>0
        ok=np.zeros(k+1,bool); ok[big]=1; mx=ndi.maximum(near,lab,range(1,k+1))
        for q in range(1,k+1): ok[q]|=sz[q-1]>H*W*.00035 and mx[q-1]>0
        soft=ndi.binary_dilation(ok[lab],iterations=3); m=m*soft
    if half: y=np.linspace(0,1,H)[:,None]; m=m*np.clip((1-y)/.13,0,1)**.8     # 半身：下面淡出（遊戲裡用符文光霧接住）
    ys,xs=np.where(m>.04); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; p=int(H*.012); y0=max(0,y0-p); x0=max(0,x0-p); x1=min(W,x1+p); y1=min(H,y1+(0 if half else p)); a=a[y0:y1,x0:x1]; m=m[y0:y1,x0:x1]; d=d[y0:y1,x0:x1]
    # 去掉邊緣的白邊／背景色：顏色往外推
    core=m>.92; idx=ndi.distance_transform_edt(~core,return_distances=False,return_indices=True); fill=a[idx[0],idx[1]]; e=np.clip((m-.0)/.92,0,1)[...,None]**1.5; col=(a*e+fill*(1-e))
    hh=int(os.environ.get('HH','660' if n[0]!='p' else '520')); s=hh/a.shape[0]; ww=int(round(a.shape[1]*s)); 
    if ww>hh*1.15: s=hh*1.15/a.shape[1]; ww=int(hh*1.15); hh=int(round(a.shape[0]*s))
    col=cv2.resize(col.astype(np.float32),(ww,hh),interpolation=cv2.INTER_AREA); al=cv2.resize(m.astype(np.float32),(ww,hh),interpolation=cv2.INTER_AREA)
    Image.fromarray(np.dstack([np.clip(col,0,255).astype(np.uint8),(al*255).astype(np.uint8)]),'RGBA').save(f'{OUT}/{n}.webp',quality=80,alpha_quality=88,method=6)
    # 高低：人的裡面用深度，靠近邊緣收圓（前後兩片合起來像一個立體的人）
    nh=int(hh*.5); nw=int(ww*.5); dd=cv2.resize(d.astype(np.float32),(nw,nh),interpolation=cv2.INTER_AREA); am=cv2.resize(m.astype(np.float32),(nw,nh),interpolation=cv2.INTER_AREA); ins=am>.5; lo,hi=np.percentile(dd[ins],[3,99.3]); dd=np.clip((dd-lo)/(hi-lo+1e-6),0,1)
    ed=ndi.distance_transform_edt(ins); rd=np.clip(ed/(nh*.045),0,1); rd=np.sqrt(1-(1-rd)**2); ht=rd*(.30+.70*dd); ht=cv2.bilateralFilter(ht.astype(np.float32),5,.08,2.2); ht=cv2.GaussianBlur(ht,(0,0),.9)
    g=cv2.resize(col.astype(np.float32),(nw,nh),interpolation=cv2.INTER_AREA).mean(2)/255.; g=(g-cv2.GaussianBlur(g,(0,0),5))*.055         # 畫裡面的明暗 ➜ 盔甲的細節
    z=(ht*.115+g*.5)*nh; gx=cv2.Sobel(z,cv2.CV_32F,1,0,ksize=3)/8; gy=cv2.Sobel(z,cv2.CV_32F,0,1,ksize=3)/8; ln=np.sqrt(gx*gx+gy*gy+1); nx=-gx/ln; ny=gy/ln
    far=~ndi.binary_dilation(ins,iterations=5); nx[far]=0; ny[far]=0; ht[far]=0
    Image.fromarray(np.dstack([((nx*.5+.5)*255).clip(0,255),((ny*.5+.5)*255).clip(0,255),(ht*255).clip(0,255)]).astype(np.uint8)).save(f'{OUT}/{n}n.webp',quality=86,method=6)
    # 代表色（最亮最鮮豔的）給特效用
    hs=cv2.cvtColor(np.clip(col,0,255).astype(np.uint8),cv2.COLOR_RGB2HSV).astype(np.float32); wt=(hs[...,1]/255)**2*(hs[...,2]/255)**2*(al>.6); q=np.bincount((hs[...,0].astype(int)%180//6).ravel(),wt.ravel(),30); top=int(np.argmax(q+np.roll(q,1)*.5+np.roll(q,-1)*.5)); c=cv2.cvtColor(np.uint8([[[top*6+3,205,255]]]),cv2.COLOR_HSV2RGB)[0,0]
    return dict(w=ww,h=hh,half=half,c='#%02x%02x%02x'%tuple(int(v) for v in c))
OV={}; BADGE={'g17','g25','g29','g31'}; WIPE={'b16':[(0,0,.29,.185),(.955,0,1,1),(0,0,.045,.2)],'g20':[(.03,0,.27,.2),(.4,0,1,.06),(.94,.93,1,1)]}; RING={'p03':(.095,.098,.105),'p11':(.095,.098,.105),'p13':(.095,.098,.105)}
if os.path.exists(os.path.join(HERE,'hero_ov.json')): OV={k:tuple(v) for k,v in json.load(open(os.path.join(HERE,'hero_ov.json'))).items()}
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True); mf=os.path.join(HERE,'hero.json'); L=sys.argv[1:] or sorted(f[:-4] for d in ('chars','pets') for f in os.listdir(os.path.join(ROOT,'rpg',d)) if f.endswith('.jpg'))
    for n in L:
        if os.path.exists(f'{OUT}/{n}n.webp') and not os.environ.get('FORCE'): continue
        t=time.time(); r=run(n); M=json.load(open(mf)) if os.path.exists(mf) else {}; M[n]=r; json.dump(M,open(mf,'w'),indent=0,sort_keys=True); print(n,r,'%.1fs'%(time.time()-t),round(os.path.getsize(f'{OUT}/{n}.webp')/1024),'+',round(os.path.getsize(f'{OUT}/{n}n.webp')/1024),'KB',flush=True)
