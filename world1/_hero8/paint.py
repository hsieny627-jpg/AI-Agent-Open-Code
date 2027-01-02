# 8 張圖互相對齊（一張一張接），再貼到立體上：不會有重影
from mv import *
DIS=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); DIS.setFinestScale(1); DIS.setPatchSize(12); DIS.setPatchStride(4); DIS.setVariationalRefinementIterations(8)
class Paint:
    def __init__(s,CS,V,F,pw=7.,tol=3.,near=11.,wk=None):
        s.C=CS; s.V=V; s.F=F; s.N=normals(V,F); s.pw=pw; s.tol=tol; s.near=near; s.wk=wk or [1.]*8; s.fl=[None]*8; s.bo=None; s.Z=[]; s.ZM=[]; s.T=[]; s.B=[]; s.al=[]
        for k in range(8):
            H,W=CS.A[k].shape; Z,T,B=rast(CS.cam(k),V,F,W,H); s.Z.append(Z); s.T.append(T); s.B.append(B); r=int(3*CS.up)|1; s.ZM.append(cv2.dilate(Z,np.ones((r,r),np.uint8))); e=int(1.5*CS.up)|1; s.al.append(cv2.erode(CS.A[k],np.ones((e,e),np.uint8)))
    def weight(s,k,P,N):
        C=s.C; c=C.cam(k); H,W=C.A[k].shape; u,v,q=proj(c,P); ui=np.clip(np.round(u).astype(int),0,W-1); vi=np.clip(np.round(v).astype(int),0,H-1); z=s.Z[k][vi,ui]; zm=s.ZM[k][vi,ui]; cs=N[:,0]*np.sin(C.th[k])+N[:,2]*np.cos(C.th[k])
        w=np.maximum(cs,0)**s.pw*(q>z-s.tol)*np.where(zm-q>s.near,.02,1.)*s.wk[k]; 
        if s.bo is not None: g=s.bo(P); w=w*(1+14*g) if k==0 else w*(1-.94*g)      # 眼睛只用正面那一張（斜的圖眼睛顏色不一樣）
        if s.fl[k] is not None: d=samp(s.fl[k],u,v); u=u+d[:,0]; v=v+d[:,1]
        w=w*np.clip(samp(s.al[k],u,v)*2-1,0,1)**2; return w,u,v
    def color(s,P,N,ks=range(8)):
        col=np.zeros((len(P),3)); ws=np.zeros(len(P))
        for k in ks: w,u,v=s.weight(k,P,N); col+=samp(s.C.I[k],u,v)*w[:,None]; ws+=w
        return col/np.maximum(ws,1e-9)[:,None],ws
    def align(s,order=((1,(0,)),(7,(0,)),(3,(4,)),(5,(4,)),(2,(0,1,3,4)),(6,(0,4,5,7))),mx=14.,sm=5.,dbg=None):
        C=s.C; up=C.up
        for k,ks in order:
            T=s.T[k]; m=T>=0; P=interp(s.V,s.F,T[m],s.B[k][m]); n=interp(s.N,s.F,T[m],s.B[k][m]); n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9); c,w=s.color(P,n,ks); R=C.I[k].copy(); ok=np.zeros(T.shape,np.float32); g=w>.01; mm=np.zeros(T.shape,bool); mm[m]=g; R[mm]=c[g]; ok[m]=np.clip(w*6,0,1)
            a=cv2.cvtColor(R.astype(np.uint8),cv2.COLOR_BGR2GRAY); b=cv2.cvtColor(C.I[k].astype(np.uint8),cv2.COLOR_BGR2GRAY); f=DIS.calc(a,b,None); mag=np.linalg.norm(f,axis=2,keepdims=True); f=f*np.minimum(1,mx*up/np.maximum(mag,1e-6)); ok*=(s.al[k]>.5); S0=sm*up; num=cv2.GaussianBlur(f*ok[...,None],(0,0),S0); den=cv2.GaussianBlur(ok,(0,0),S0); s.fl[k]=(num/(den+.02)[...,None]).astype(np.float32)
            if dbg: print('  對齊圖',k,'平均移動 %.1f 最大 %.1f 像素'%(np.linalg.norm(s.fl[k],axis=2)[mm].mean()/up,np.linalg.norm(s.fl[k],axis=2)[mm].max()/up),flush=True)
def show(CS,V,F,N,ang,colf,W=420,H=790,z=1.,oy=20):
    c=np.array([np.deg2rad(ang),W/2/z,(oy+CS.vh),1.,CS.d,CS.vh,z]); Z,T,B=rast(c,V,F,W,H); m=T>=0; img=np.full((H,W,3),(120,96,70),np.float32); P=interp(V,F,T[m],B[m]); n=interp(N,F,T[m],B[m]); n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9); C,w=colf(P,n); C=C.copy(); C[w<1e-4]=(255,0,255); img[m]=C; return img
