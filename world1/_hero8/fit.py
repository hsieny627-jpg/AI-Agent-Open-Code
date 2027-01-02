# 輪廓 ➜ 圓滑的立體（薄板＋輪廓對齊）
import sys; sys.path.insert(0,__import__('os').environ.get('HR','./')); from mv import *; import time
from scipy.ndimage import gaussian_filter, distance_transform_edt as edt, label, binary_opening, binary_erosion, binary_dilation
from scipy.spatial import cKDTree
import scipy.sparse as sp; from scipy.sparse.linalg import splu
from skimage.measure import marching_cubes
def above(sh,up,line):   # 分界線上面 ➜ True
    h,w=sh; L=np.array(line,float); x=(np.arange(w)+.5)/up-.5; o=np.zeros((h,w),bool); y=(np.arange(h)+.5)/up-.5
    P=(L+.5)*up; m=np.zeros((h,w),np.uint8); poly=np.concatenate([P,[[w+9,-9],[-9,-9]]]); cv2.fillPoly(m,[np.round(poly*16).astype(np.int32)],1,shift=4); return m>0
def sdf(m,up): return ((edt(m)-edt(~m))/up).astype(np.float32)
def carve(C,masks,box,vx,clean=0,keep=None):   # masks[k]：這張圖裡可以有東西的地方
    xs,ys,zs=[np.arange(a,b,vx) for a,b in box]; X,Y,Z=np.meshgrid(xs,ys,zs,indexing='ij'); P=np.stack([X,Y,Z],-1).reshape(-1,3).astype(np.float32); D=np.full(len(P),1e9,np.float32)
    for k,m in enumerate(masks):
        if m is None: continue
        u,v,_=proj(C.cam(k),P); D=np.minimum(D,samp(sdf(m,C.up),u,v))
    D=D.reshape(X.shape); s=D>0
    if clean:
        r=int(round(clean/vx)); g=np.mgrid[-r:r+1,-r:r+1,-r:r+1]; ball=(g**2).sum(0)<=r*r+.5; o=binary_opening(s,ball); 
        if keep is not None: o|=s&keep(X,Y,Z)
        D=np.where(s&~o,-.5,D); s=o
    lab,n=label(s); c=np.bincount(lab.ravel()); c[0]=0; D=np.where(s&(lab!=c.argmax()),-.5,D); return D,(xs,ys,zs)
def mesh(D,ax,vx,sig=.9):
    G=gaussian_filter(np.pad(D,2,constant_values=-3.),sig); v,f,_,_=marching_cubes(G,0.); V=(v-2)*vx+np.array([a[0] for a in ax]); F=f.astype(np.int64); N=normals(V,F); q=np.einsum('ij,ij->i',V[F[:,0]],np.cross(V[F[:,1]],V[F[:,2]])).sum()
    return V,(F if q>0 else F[:,::-1].copy())
def lap(F,n):
    i=np.concatenate([F[:,0],F[:,1],F[:,2],F[:,1],F[:,2],F[:,0]]); j=np.concatenate([F[:,1],F[:,2],F[:,0],F[:,0],F[:,1],F[:,2]]); A=sp.coo_matrix((np.ones(len(i)),(i,j)),(n,n)).tocsr(); A.data[:]=1; d=np.asarray(A.sum(1)).ravel(); return sp.eye(n)-sp.diags(1/np.maximum(d,1))@A
def contour(m,up):   # 輪廓上的點、往外的方向（原圖像素）
    cs,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE); g=cv2.GaussianBlur(sdf(m,up),(0,0),1.5*up); gx=cv2.Sobel(g,cv2.CV_32F,1,0); gy=cv2.Sobel(g,cv2.CV_32F,0,1); p=np.concatenate([c[:,0] for c in cs if len(c)>30*up])[::max(1,int(up))]; n=-np.stack([gx[p[:,1],p[:,0]],gy[p[:,1],p[:,0]]],-1); return p.astype(float),n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-6)
def snap(C,V,F,sil,wb=1.,wc=1.,w0=.002,it=6,mx=10.,rimt=.45,ign=None,verb=1,extra=None):
    n=len(V); L=lap(F,n); BB=(L.T@L)*wb; CT=[(k,)+contour(m,C.up) for k,m in enumerate(sil) if m is not None]
    for t in range(it):
        N=normals(V,F); I=[];Tg=[]; er=[]
        for k,p,nn in CT:
            c=C.cam(k); u,v,q=proj(c,V); H,W=C.A[k].shape; Z,_,_=rast(c,V,F,W,H); th=c[0]; n2=np.stack([N[:,0]*np.cos(th)-N[:,2]*np.sin(th),N[:,1]],-1); nz=np.abs(N[:,0]*np.sin(th)+N[:,2]*np.cos(th)); rim=np.where(nz<rimt)[0]
            if not len(rim): continue
            T=cKDTree(np.stack([u,v],-1)[rim]/C.up); d,j=T.query(p/C.up,k=24,distance_upper_bound=mx); j=np.minimum(j,len(rim)-1); r=rim[j]; nv=n2[r]/np.maximum(np.linalg.norm(n2[r],axis=-1,keepdims=True),1e-6); ok=np.isfinite(d)&((nv*nn[:,None]).sum(-1)>.72)
            if ign is not None: ok&=~ign(k,p/C.up)[:,None]
            cost=np.where(ok,d+6*nz[r],1e9); b=cost.argmin(1); g=cost[np.arange(len(p)),b]<1e8; r=r[np.arange(len(p)),b][g]; e=(p[g]-np.stack([u[r],v[r]],-1))/C.up; e=(e*nn[g]).sum(1,keepdims=True)*nn[g]; er.append(np.abs((e*nn[g]).sum(1)).mean())
            f=C.d/(C.d-q[r])*c[3]; dx=e[:,0]/f; I.append(r); Tg.append(V[r]+np.stack([dx*np.cos(th),e[:,1]/f,-dx*np.sin(th)],-1))
        I=np.concatenate(I); Tg=np.concatenate(Tg); w=np.bincount(I,minlength=n).astype(float); tg=np.stack([np.bincount(I,Tg[:,a],n) for a in range(3)],-1); wn=np.minimum(w,2)/np.maximum(w,1)*wc
        M=BB+sp.diags(w*wn+w0); R=tg*wn[:,None]+w0*V
        if extra is not None: ew,et=extra(V,N); M=M+sp.diags(ew); R=R+ew[:,None]*et
        V=splu(M.tocsc()).solve(R)
        if verb: print('  對齊',t,'平均差 %.2f 像素'%np.mean(er),flush=True)
    return V
def cov(C,V,F,sil):   # 跟原圖的輪廓差多少
    o=[]
    for k,m in enumerate(sil):
        if m is None: continue
        H,W=m.shape; Z,_,_=rast(C.cam(k),V,F,W,H); r=Z>-1e8; o.append((r&m).sum()/(r|m).sum())
    return np.round(o,3)
