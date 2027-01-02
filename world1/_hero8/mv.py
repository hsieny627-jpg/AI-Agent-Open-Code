# 共用：相機、去背圖、畫圖（z-buffer）、把 8 張圖貼上去
import numpy as np, cv2, json
from numba import njit, prange
S=__import__('os').environ.get('HR','./')
class Cams:
    def __init__(s,who,up=2.):   # 單位：原圖的像素；原點 x 中心、y ＝ 頭頂往下、z 往前
        s.who=who; J=json.load(open(S+who+'_cam.json')); Zc=J['Z']; p=np.array(J['p']); P=p[2:].reshape(8,4); HH=J['HH']/Zc; s.HH=HH; s.d=p[0]*HH; s.vh=p[1]*HH; s.top=J['top']/Zc; s.up=up
        s.th=np.deg2rad(P[:,0]+45*np.arange(8)); s.cx=P[:,1]/Zc; s.dy=P[:,2]/Zc; s.f=P[:,3]
        s.I=[]; s.A=[]
        for i in range(8):
            a=cv2.imread(S+'v/%s%s%d.png'%(who,__import__('os').environ.get('PIC',''),i),-1).astype(np.float32); a=cv2.resize(a,None,fx=up,fy=up,interpolation=cv2.INTER_CUBIC); s.A.append(np.clip(a[...,3]/255,0,1)); s.I.append(np.clip(a[...,:3],0,255))
    def cam(s,k): return np.array([s.th[k],s.cx[k],s.top+s.vh+s.dy[k],s.f[k],s.d,s.vh,s.up],np.float64)
def proj(c,P):   # P (...,3) ➜ u,v（放大後的像素）,q（往相機的深度）
    th,cx,cy,f,d,vh,up=c; C,Sn=np.cos(th),np.sin(th); u=P[...,0]*C-P[...,2]*Sn; q=P[...,0]*Sn+P[...,2]*C; w=d/(d-q)*f; return (cx+u*w+.5)*up-.5,(cy+(P[...,1]-vh)*w+.5)*up-.5,q
@njit(cache=False,fastmath=True)
def _rast(uv,q,F,W,H):
    Z=np.full((H,W),-1e9,np.float32); T=np.full((H,W),-1,np.int32); B=np.zeros((H,W,2),np.float32)
    for t in range(len(F)):
        a,b,c=F[t]; x0,y0=uv[a]; x1,y1=uv[b]; x2,y2=uv[c]; D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)
        if abs(D)<1e-9: continue
        xa=max(0,int(np.ceil(min(x0,x1,x2)))); xb=min(W-1,int(np.floor(max(x0,x1,x2)))); ya=max(0,int(np.ceil(min(y0,y1,y2)))); yb=min(H-1,int(np.floor(max(y0,y1,y2))))
        for y in range(ya,yb+1):
            for x in range(xa,xb+1):
                l1=((x-x0)*(y2-y0)-(x2-x0)*(y-y0))/D; l2=((x1-x0)*(y-y0)-(x-x0)*(y1-y0))/D; l0=1-l1-l2
                if l0<-1e-5 or l1<-1e-5 or l2<-1e-5: continue
                z=l0*q[a]+l1*q[b]+l2*q[c]
                if z>Z[y,x]: Z[y,x]=z; T[y,x]=t; B[y,x,0]=l1; B[y,x,1]=l2
    return Z,T,B
def rast(c,V,F,W,H): u,v,q=proj(c,V); return _rast(np.stack([u,v],-1).astype(np.float64),q.astype(np.float64),F,W,H)
def normals(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); N=np.zeros_like(V); [np.add.at(N,F[:,i],n) for i in range(3)]; return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def interp(A,F,T,B): f=F[T]; l1=B[...,0:1]; l2=B[...,1:2]; return A[f[...,0]]*(1-l1-l2)+A[f[...,1]]*l1+A[f[...,2]]*l2
def samp(im,u,v):   # 任何形狀的 u,v ➜ 顏色（一次最多 2000 列）
    sh=u.shape; u=u.reshape(-1).astype(np.float32); v=v.reshape(-1).astype(np.float32); n=len(u); ch=im.shape[2] if im.ndim==3 else 0; o=np.empty((n,ch) if ch else (n,),np.float32); W=2000
    for i in range(0,n,W*2000):
        a=u[i:i+W*2000]; b=v[i:i+W*2000]; m=len(a); r=-(-m//W); A=np.zeros(r*W,np.float32); B=np.zeros(r*W,np.float32); A[:m]=a; B[:m]=b; q=cv2.remap(im,A.reshape(r,W),B.reshape(r,W),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); o[i:i+m]=q.reshape((-1,ch) if ch else -1)[:m]
    return o.reshape(sh+((ch,) if ch else ()))
def texture(CS,V,F,P,N,tol=3.,pw=4.,wk=None):   # 每一個點 P（法線 N）➜ 8 張圖混出顏色
    n=len(P); col=np.zeros((n,3)); ws=np.zeros(n)
    for k in range(8):
        c=CS.cam(k); H,W=CS.A[k].shape; Z,_,_=rast(c,V,F,W,H); u,v,q=proj(c,P); u1=u; v1=v
        Zs=cv2.erode(np.where(Z<-1e8,1e9,Z).astype(np.float32),np.ones((3,3))); Zs=np.where(Zs>1e8,-1e9,Zs); z=Z[np.clip(np.round(v).astype(int),0,H-1),np.clip(np.round(u).astype(int),0,W-1)]
        vis=(q>z-tol); al=samp(cv2.erode(CS.A[k],np.ones((3,3),np.uint8)),u1,v1); cs=N[:,0]*np.sin(CS.th[k])+N[:,2]*np.cos(CS.th[k]); w=np.maximum(cs,0)**pw*vis*np.clip(al*2-1,0,1)**2*(1 if wk is None else wk[k]); col+=samp(CS.I[k],u1,v1)*w[:,None]; ws+=w
    return col/np.maximum(ws,1e-6)[:,None],ws
def view(CS,V,F,N,ang,W=620,H=880,z=1.,shade=0,tx=None):   # 從 ang 度看（正交一點的透視），回傳圖
    c=np.array([np.deg2rad(ang),W/2/z,(20+CS.vh),1.,CS.d,CS.vh,z]); Z,T,B=rast(c,V,F,W,H); m=T>=0; img=np.full((H,W,3),(120,96,70),np.float32); P=interp(V,F,T[m],B[m]); n=interp(N,F,T[m],B[m]); n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
    if shade: L=np.array([-.35,-.55,.75]); th=np.deg2rad(ang); R=np.array([L[0]*np.cos(th)+L[2]*np.sin(th),L[1],-L[0]*np.sin(th)+L[2]*np.cos(th)]); img[m]=(60+180*np.clip(n@R,0,1))[:,None]
    else: C,w=(tx or texture)(CS,V,F,P,n); C[w<1e-5]=(255,0,255); img[m]=C
    return img
