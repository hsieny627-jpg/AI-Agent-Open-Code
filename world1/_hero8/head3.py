# 頭（不含馬尾）＋馬尾：分開算，再放在一起（女戰士）
from fit import *; from paint import *; import importlib
from scipy.interpolate import RBFInterpolator; from scipy.ndimage import median_filter
who=sys.argv[1]; t=time.time(); C=Cams(who,2.); LN=importlib.import_module('line_'+who); hc=np.load(S+who+'_hcam.npz'); cm=hc['cm']; C.cam=lambda k:cm[k]; C.th=cm[:,0]; LM={n:X for n,X in zip(hc['names'],hc['lm'])}; up=C.up; W_=C.A[0].shape[1]; H_=C.A[0].shape[0]
def pm(polys): m=np.zeros((H_,W_),np.uint8); [cv2.fillPoly(m,[np.round((np.array(p,float)+.5)*up*16).astype(np.int32)],1,shift=4) for p in polys]; return m>0
el=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2*r*up)|1,)*2); er=lambda m,r:cv2.erode(m.astype(np.uint8),el(r))>0; di=lambda m,r:cv2.dilate(m.astype(np.uint8),el(r))>0
edge=lambda m:di(m,.8)&~er(m,.8)
def nl(line,tol,xr=None):
    m=np.zeros((H_,W_),np.uint8); L=np.round((np.array(line,float)+.5)*up*16).astype(np.int32); cv2.polylines(m,[L],False,1,int(2*tol*up),shift=4); m=m>0
    if xr: m[:,:int(xr[0]*up)]=False; m[:,int(xr[1]*up):]=False
    return m
hg,hs,hu,pg,ps,pu=[],[],[],[],[],[]
for k in range(8):
    a=C.A[k]>.5; P=pm(LN.PONYP[k]); J=k in LN.JAW; l=above(a.shape,up,LN.JAWS[k] if J else LN.LINE[k]); real=edge(a); far=~nl(LN.LINE[k],3.5)&~(nl(LN.JAWS[k],3.5) if J else np.zeros((H_,W_),bool))
    m=a&l&~er(P,4. if k in(2,6) else 1.); hs.append(m if k!=0 else m); hg.append(m if J else a|~l)
    use=real&far&~di(P,2.)
    if J: use|=nl(LN.JAWS[k],1.6,LN.JAWX[k])
    if k in(1,7): use|=edge(P)&a&far&(np.arange(H_)[:,None]<130*up)&er(a,2.)
    YY=np.arange(H_)[:,None]/up; XX=np.arange(W_)[None]/up; top=getattr(LN,'SNTOP',{})     # 只有頭頂、後面照輪廓再修一次；臉、髮束另外算
    if k in top: use&=(YY<top[k][0])&(XX>top[k][1])&(XX<top[k][2])
    hu.append(use)
    q=a&P; pg.append(a if k in(0,1,7) else q); ps.append(q if k not in(0,) else None); u=edge(q)&(np.arange(H_)[:,None]>(72 if k<5 and k!=4 else 60)*up)
    if k in(1,7): u=real&P&far
    pu.append(u)
def run(geo,snp,use,box,vx,sig,wb,it,mx,cyl=None,cut=None,rnd=None):
    xs,ys,zs=[np.arange(a,b,vx) for a,b in box]; D,ax=carve(C,geo,box,vx); X,Y,Z=np.meshgrid(xs,ys,zs,indexing='ij')
    if rnd is not None: D=np.minimum(D,rnd(X,Y,Z,D))
    if cut is not None: D=np.where(cut(X,Y,Z),-3.,D)
    if cyl is not None: D=np.maximum(D,cyl(X,Y,Z))
    lab,nlb=label(D>0); c=np.bincount(lab.ravel()); c[0]=0; D=np.where((D>0)&(lab!=c.argmax()),-.5,D); V,F=mesh(D,ax,vx,sig)
    ig=lambda k,p:~use[k][np.clip((p[:,1]*up).astype(int),0,H_-1),np.clip((p[:,0]*up).astype(int),0,W_-1)]
    V=snap(C,V,F,snp,wb=wb,it=it,mx=mx,ign=ig,verb=0); return V,F
def round_(X,Y,Z,D,n=2.15,y1=84.,y2=100.):   # 每一個高度：寬、深照算出來的，角落改成橢圓
    ins=D>0; xx=np.where(ins,X,np.nan); zz=np.where(ins,Z,np.nan)
    with np.errstate(all='ignore'):
        import warnings; warnings.simplefilter('ignore'); x0,x1,z0,z1=[gaussian_filter(np.nan_to_num(median_filter(np.nan_to_num(f(q,axis=(0,2))),9)),2.) for f,q in((np.nanmin,xx),(np.nanmax,xx),(np.nanmin,zz),(np.nanmax,zz))]
    sh=lambda q:q[None,:,None]; hx,hz=np.maximum((x1-x0)/2,1)+.6,np.maximum((z1-z0)/2,1)+.6; q=(np.abs((X-sh(x0+x1)/2)/sh(hx))**n+np.abs((Z-sh(z0+z1)/2)/sh(hz))**n)**(1/n); return (1-q)*np.minimum(sh(hx),sh(hz))+np.clip((Y-y1)/(y2-y1),0,1)*60.+np.clip((14-Y)/14,0,1)*30.
# ---- 正面的深度：中線照側面的圖；往兩邊慢慢往後（頭髮比較平、臉比較尖，數字是用「兩張圖的同一點」量的）
fc=LN.FACE; YP=np.arange(8,150,1.)
def tri3(d):   # 幾張圖上的同一點 ➜ 立體位置
    X=np.zeros(3)
    for _ in range(3):
        A=[];b=[]
        for k,(px,py_) in d.items(): th,cx,cy,f,dd,vh,_u=cm[k]; q=X[0]*np.sin(th)+X[2]*np.cos(th); g=dd/(dd-q)*f; A.append([np.cos(th),0,-np.sin(th)]); b.append((px-cx)/g); A.append([0,1,0]); b.append((py_-cy)/g+vh)
        A=np.array(A); b=np.array(b); X=np.linalg.lstsq(A,b,rcond=None)[0]
    return X,((A@X-b)**2).mean()**.5
fc=LN.FACE
def prof():
    o=[]
    for k,sg in((2,-1),(6,1)):
        m=C.A[k]>.5; r=[]
        for y in YP:
            th,cx,cy,f,d,vh,_=cm[k]; z=45.
            for _ in range(3): X0=np.array([[4.,y,z]]); u,v,q=proj(cm[k],X0); row=np.where(m[int(round(v[0]))])[0]; px=(row.min() if sg<0 else row[row<int(420*up)].max()); g=d/(d-q[0])*f; uu=((px+.5)/up-.5-cx)/g; z=(4.*np.cos(th)-uu)/np.sin(th)
            r.append(z)
        o.append(r)
    return YP,gaussian_filter(np.mean(o,0),1.)
py,pz=prof(); n0,n1,n2=fc['nose']; b0=np.interp(n0,py,pz); b2=np.interp(n2,py,pz); base=np.where((py>n0)&(py<n2),np.minimum(pz,b0+(b2-b0)*(py-n0)/(n2-n0)-1.5*np.sin(np.pi*(py-n0)/(n2-n0))),pz); amp=np.maximum(pz-base,0)
ym=lambda a,b:(LM[a][1]+LM[b][1])/2; xm=lambda y:np.interp(y,[ym('eL','eR'),LM['no'][1],ym('mL','mR'),LM['ch'][1]],[(LM['eL'][0]+LM['eR'][0])/2,LM['no'][0],(LM['mL'][0]+LM['mR'][0])/2,LM['ch'][0]])
ss=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1)); DX=[0,8,14,20,26,30,33,37,45,60]
def front(x,y):
    dx=np.abs(x-xm(y)); h=np.interp(dx,DX,LN.FH); f=np.interp(dx,DX,LN.FF); k=ss(LN.HF[0],LN.HF[1],y); k2=ss(fc['bot']-14,fc['bot'],y); f=f*(1+.5*k2); nw=np.interp(y,[n0,n1,n2],[fc['nw'][0],fc['nw'][1],fc['nw'][1]]); return np.interp(y,py,base)-(LN.C0*(1-k)+h*(1-k)+f*k)+np.interp(y,py,amp,left=0,right=0)*np.exp(-(dx/nw)**2.4)
def face_(X,Y,Z):
    x=X[:,:,0]; y=Y[:,:,0]; T=front(x,y); gx=(front(x+1,y)-front(x-1,y))/2; gy=(front(x,y+1)-front(x,y-1))/2; T=gaussian_filter(T,.8); return (T[...,None]-Z)/np.sqrt(1+gx**2+np.minimum(gy**2,4))[...,None]+(np.clip((20-Y)/12,0,1)+np.clip((Y-fc['bot'])/3,0,1))*80.
print('中線',dict(zip(py[::8].astype(int).tolist(),pz[::8].round(1).tolist())))
for d in getattr(LN,'PT',[]): X0,e0=tri3(d); print('交界',X0.round(1),'誤差 %.1f 算出來 %.1f'%(e0,front(X0[0],X0[1])))
for n_ in('eL','eR','mL','mR'): print(n_,LM[n_].round(1),'算出來 %.1f'%front(*LM[n_][:2]))
n=LN.NECK; cyl=lambda X,Y,Z:np.minimum((n['r']+n.get('r1',0)*(1-ss(n['y0']+8,n['y1']-10,Y)))-np.hypot(X-n['c'][0],Z-n['c'][1]-n.get('z1',0)*(1-ss(n['y0']+8,n['y1']-10,Y))),np.minimum(Y-n['y0'],n['y1']-Y)); V,F=run(hg,hs,hu,LN.HBOX,1.25,1.1,2.,5,7.,cyl,lambda X,Y,Z:(Y>LN.FACE['bot']+26),lambda X,Y,Z,D:np.minimum(round_(X,Y,Z,D),face_(X,Y,Z))); print('頭',len(V),'重疊',cov(C,V,F,hg),'%.0fs'%(time.time()-t),flush=True)
PV,PF=run(pg,ps,pu,LN.PBOX,1.5,1.1,2.,5,7.); print('馬尾',len(PV),'重疊',cov(C,PV,PF,[None if k in(0,1,7) else ps[k] for k in range(8)]),'%.0fs'%(time.time()-t),flush=True)
LNm=[(er(above(a_.shape,up,LN.LINE[k]),1.5) if k in(3,4,5) else above(a_.shape,up,LN.JAW[k])) for k,a_ in enumerate(C.A)]; PM=[pm(LN.PONYP[k]) for k in range(8)]; gz=lambda m:gaussian_filter(m.astype(np.float32),.5*up); import copy
def noface(k): return pm(LN.XH[k]) if k in LN.XH else np.zeros((H_,W_),bool)
C1=copy.copy(C); C1.A=[a_*gz(l&~er(p_,.5)&~noface(k)) for k,(a_,l,p_) in enumerate(zip(C.A,LNm,PM))]; CS=copy.copy(C); CS.A=[a_*gz(l&~er(p_,.5)) for a_,l,p_ in zip(C.A,LNm,PM)]
Zb,_,_=rast(cm[0],V,F,W_,H_)
for n_,X0 in LM.items(): u,v,q=proj(cm[0],X0[None]); print(n_,X0.round(1),'表面 %.1f'%Zb[int(round(v[0])),int(round(u[0]))],end='｜')
print()
def tube(P3,rx,rz,ns=14,m=30):   # 好幾個點的曲線，扁扁的、慢慢變細的髮束（rx 正面看的寬、rz 側面看的寬）
    from scipy.interpolate import PchipInterpolator as PC
    P3=np.array(P3); t0=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P3,axis=0),axis=1))]; t=np.linspace(0,t0[-1],m); c=PC(t0,P3)(t); rx=PC(t0,rx)(t); rz=PC(t0,rz)(t); d=np.gradient(c,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True); w=np.linspace(0,2*np.pi,ns,endpoint=False); vs_=[]; fs=[]
    for i in range(m): a1=np.cross(d[i],[0,0,1.]); a1/=np.linalg.norm(a1); a2=np.cross(d[i],a1); vs_.append(c[i]+rx[i]*np.cos(w)[:,None]*a1+rz[i]*np.sin(w)[:,None]*a2)
    for i in range(m-1):
        for j in range(ns): a_=i*ns+j; b_=i*ns+(j+1)%ns; fs+=[[a_,b_,a_+ns],[b_,b_+ns,a_+ns]]
    VT=np.concatenate(vs_+[c[:1],c[-1:]]); n0_=m*ns; fs+=[[n0_,(j+1)%ns,j] for j in range(ns)]+[[n0_+1,(m-1)*ns+j,(m-1)*ns+(j+1)%ns] for j in range(ns)]; FT=np.array(fs); vol=np.einsum('ij,ij->i',VT[FT[:,0]],np.cross(VT[FT[:,1]],VT[FT[:,2]])).sum(); return VT,(FT if vol>0 else FT[:,::-1].copy())
nl0=len(V)
for lk in LN.LOCK:
    P3=[tri3(d) for d in lk['p']]; print('髮束',[(p_.round(1).tolist(),round(float(e),1)) for p_,e in P3]); q=[p_ for p_,_ in P3]; q=[q[0]-(q[1]-q[0])*.9+np.array([0,0,-4.])]+q; VT,FT=tube(q,[lk['rx'][0]*.8]+lk['rx'],[lk['rz'][0]*.8]+lk['rz']); F=np.concatenate([F,FT+len(V)]); V=np.concatenate([V,VT])
nh=len(V); V=np.concatenate([V,PV]); F=np.concatenate([F,PF+nh]); N=normals(V,F); np.savez(S+who+'_head.npz',V=V,F=F,nh=nh,nl=nl0)
C2=copy.copy(C); C2.A=[a*gz(l&p_) for a,l,p_ in zip(C.A,LNm,PM)]
P1=Paint(C1,V,F,near=7.); P2=Paint(C2,V,F,near=7.)
class Two:
    def align(s,**k): P1.align(**k); P2.align(**k)
    def color(s,p,n): a,w=P1.color(p,n); b,v=P2.color(p,n); d,i=TR.query(p); g=i>=nh; a[g]=b[g]; w[g]=v[g]; return a,w
from scipy.spatial import cKDTree; TR=cKDTree(V); P=Two()
A=(0,30,60,90,135,180,225,315); sh=lambda p,n,g:((50+190*np.clip(n@np.array([np.sin(np.deg2rad(g))*.75-.4*np.cos(np.deg2rad(g)),-.5,np.cos(np.deg2rad(g))*.75+.4*np.sin(np.deg2rad(g))]),0,1))[:,None]*np.ones(3),np.ones(len(p)))
a=[show(C,V,F,N,g,(lambda p,n,g=g:sh(p,n,g)),W=340,H=470,z=2.1,oy=14) for g in A]; P.align(dbg=1,mx=8.); b=[show(C,V,F,N,g,P.color,W=340,H=470,z=2.1,oy=14) for g in A]; cv2.imwrite(S+who+'_head.jpg',np.vstack([np.hstack(a),np.hstack(b)]).astype(np.uint8),[1,90]); print('%.0fs'%(time.time()-t))
