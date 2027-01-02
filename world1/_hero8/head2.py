from fit import *; from paint import *; import importlib
from scipy.interpolate import RBFInterpolator
who=sys.argv[1]; t=time.time(); C=Cams(who,2.); LN=importlib.import_module('line_'+who); hc=np.load(S+who+'_hcam.npz'); cm=hc['cm']; C.cam=lambda k:cm[k]; C.th=cm[:,0]; LM={n:X for n,X in zip(hc['names'],hc['lm'])}; sil=[];geo=[];sb=[]
for k in range(8):
    a=C.A[k]>.5
    if k in LN.JAW: m=a&above(a.shape,C.up,LN.JAW[k]); sil.append(m); geo.append(m); sb.append(m)
    else: l=above(a.shape,C.up,LN.LINE[k]); sil.append(a&l); geo.append(a|~l); sb.append(None if k!=4 else a|~l)
vx=1.25; box=((-75,80),(-8,160),(-80,75)); xs,ys,zs=[np.arange(a,b,vx) for a,b in box]; D,ax=carve(C,geo,box,vx); X,Y,Z=np.meshgrid(xs,ys,zs,indexing='ij')
D=np.where(Y>LN.FACE['bot']+14,-3.,D); n=LN.NECK; cyl=np.minimum(n['r']-np.hypot(X-n['c'][0],Z-n['c'][1]),np.minimum(Y-n['y0'],n['y1']-Y)); D=np.maximum(D,cyl); V,F=mesh(D,ax,vx,1.1); print('點',len(V))
lo=lambda k,p:(p[:,1]>np.interp(p[:,0],*np.array(LN.LINE[k],float).T)-4) if k not in LN.JAW else (p[:,1]>np.interp(p[:,0],*np.array(LN.LINE[k],float).T)-3)&(np.abs(p[:,1]-np.interp(p[:,0],*np.array(LN.JAW[k],float).T))>3)
V=snap(C,V,F,[g if k in LN.JAW else s for k,(g,s) in enumerate(zip(sil,sil))],wb=2.,it=5,mx=8,ign=lo)
# ---- 臉：眼睛、鼻子、嘴巴、下巴的深度
fc=LN.FACE; W_=C.A[0].shape[1]; H_=C.A[0].shape[0]
def prof():   # 兩張側面 ➜ 中線的深度
    o=[]
    for k,sg in((2,-1),(6,1)):
        m=C.A[k]>.5; r=[]
        for y in np.arange(fc['brow']-4,fc['bot']+1,1.):
            th,cx,cy,f,d,vh,up=cm[k]; z=35.
            for _ in range(3):
                X0=np.array([[4.,y,z]]); u,v,q=proj(cm[k],X0); row=np.where(m[int(round(v[0]))])[0]; px=(row.min() if sg<0 else row.max()); g=d/(d-q[0])*f; uu=((px+.5)/up-.5-cx)/g; z=(4.*np.cos(th)-uu)/np.sin(th)
            r.append(z)
        o.append(r)
    return np.arange(fc['brow']-4,fc['bot']+1,1.),gaussian_filter(np.mean(o,0),1.)
py,pz=prof(); xm=lambda y:np.interp(y,[69,89,101,120],[(LM['eL'][0]+LM['eR'][0])/2,LM['no'][0],(LM['mL'][0]+LM['mR'][0])/2,LM['ch'][0]]); n0,n1,n2=fc['nose']; b0=np.interp(n0,py,pz); b2=np.interp(n2,py,pz); base=np.where((py>n0)&(py<n2),np.minimum(pz,b0+(b2-b0)*(py-n0)/(n2-n0)-1.5*np.sin(np.pi*(py-n0)/(n2-n0))),pz); print('中線深度',dict(zip(py[::6].astype(int).tolist(),pz[::6].round(1).tolist())))
pts=[];val=[];wt=[]
def add(x,y,z): pts.append((x,y)); val.append(z)
for y in np.arange(fc['brow']+2,fc['bot'],4.): add(xm(y),y,np.interp(y,py,base))
for e in('eL','eR'): x,y,z=LM[e]; add(x,y,z+1.); add(x,y+9,z+1.5)
for m in('mL','mR'): x,y,z=LM[m]; add(x,y,z)
ed=[]
for y in np.arange(fc['brow'],fc['bot']+1,3.):   # 左右臉頰：45 度那兩張看得到的邊
    s=np.where((np.abs(V[:,1]-y)<1.6)&(V[:,2]>0))[0]
    for k,sg in((1,-1),(7,1)):
        u=V[s,0]*np.cos(cm[k,0])-V[s,2]*np.sin(cm[k,0]); i=s[(u*sg).argmax()]; add(V[i,0],V[i,1],V[i,2]); ed.append((sg,V[i,1],V[i,0]))
R=RBFInterpolator(np.array(pts),np.array(val),smoothing=3.,kernel='thin_plate_spline'); ed=np.array(ed); eL=ed[ed[:,0]>0]; eR=ed[ed[:,0]<0]
x,y,z=V[:,0],V[:,1],V[:,2]; xl=np.interp(y,eL[:,1],gaussian_filter(eL[:,2],1.)); xr=np.interp(y,eR[:,1],gaussian_filter(eR[:,2],1.)); mm=xm(y); s=np.where(x>mm,(x-mm)/np.maximum(xl-mm,1),(mm-x)/np.maximum(mm-xr,1)); ss=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1))
w=(1-ss(.72,1.,s))*ss(fc['brow']-3,fc['brow']+5,y)*(1-ss(fc['bot']-7,fc['bot']+1,y))*(z>12)*(np.abs(N0:=normals(V,F))[:,1]<.97); T=R(np.stack([x,y],-1)); amp=np.interp(y,py,np.maximum(pz-base,0),left=0,right=0); nw=np.interp(y,[n0,n1,n2],[fc['nw'][0],fc['nw'][1],fc['nw'][1]]); T=T+amp*np.exp(-(np.abs(x-mm)/nw)**2.4)
V=V.copy(); V[:,2]=z+(T-z)*w; L=lap(F,len(V)); i=(w>.02); 
for _ in range(3): V[i]-=.4*(L@V)[i]
N=normals(V,F); np.savez(S+who+'_head.npz',V=V,F=F); print('重疊',cov(C,V,F,geo),'%.0fs'%(time.time()-t))
Zb,_,_=rast(cm[0],V,F,W_,H_)
for n_,X0 in LM.items(): u,v,q=proj(cm[0],X0[None]); print(n_,X0.round(1),'表面 %.1f'%Zb[int(round(v[0])),int(round(u[0]))],end='｜')
C.A=[a*gaussian_filter(s_.astype(np.float32),.7) for a,s_ in zip(C.A,sil)]; P=Paint(C,V,F,near=7.)
A=(0,30,45,60,90,135,180); sh=lambda p,n,g:((50+190*np.clip(n@np.array([np.sin(np.deg2rad(g))*.75-.4*np.cos(np.deg2rad(g)),-.5,np.cos(np.deg2rad(g))*.75+.4*np.sin(np.deg2rad(g))]),0,1))[:,None]*np.ones(3),np.ones(len(p)))
a=[show(C,V,F,N,g,(lambda p,n,g=g:sh(p,n,g)),W=360,H=470,z=2.8,oy=10) for g in A]; P.align(dbg=1,mx=8.); b=[show(C,V,F,N,g,P.color,W=360,H=470,z=2.8,oy=10) for g in A]; cv2.imwrite(S+who+'_head.jpg',np.vstack([np.hstack(a),np.hstack(b)]).astype(np.uint8),[1,90]); print('%.0fs'%(time.time()-t))
