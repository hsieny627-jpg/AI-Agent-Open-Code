# 8 個方向的輪廓 ➜ 相機（遠近、每一張圖轉幾度、大小、位置）：讓 8 個輪廓互相對得上
import numpy as np, cv2, sys, json, time
from numba import njit, prange
S=__import__('os').environ.get('HR','./'); who=sys.argv[1]; Q=float(sys.argv[2]) if len(sys.argv)>2 else 1.
A=[cv2.imread(S+'v/%s%d.png'%(who,i),-1)[...,3].astype(np.float32)/255 for i in range(8)]
H0=max(np.where(a.max(1)>.5)[0].max()-np.where(a.max(1)>.5)[0].min() for a in A); Z=400./H0*Q      # 人 400 像素高
A=[cv2.resize(a,None,fx=Z,fy=Z,interpolation=cv2.INTER_AREA) for a in A]; h,w=A[0].shape
M=np.stack([(a>.5).astype(np.uint8) for a in A])
bb=[(np.where(m.any(0))[0].min(),np.where(m.any(0))[0].max(),np.where(m.any(1))[0].min(),np.where(m.any(1))[0].max()) for m in M]
ft=bb[0][3]; top=bb[0][2]; HH=ft-top
# 參數：d 距離、vh 地平線（從頭頂往下幾成）；每張圖：角度差、中心 x、y 位移、大小
P0=np.zeros((8,4)); 
for k in range(8): P0[k]=[0,(bb[k][0]+bb[k][1])/2,0,1.]
V=2*Q; xs=np.arange(-130*Q,130*Q+1,V); ys=np.arange(-6*Q,HH+6*Q,V); zs=np.arange(-70*Q,70*Q+1,V)
@njit(parallel=True,fastmath=True,cache=False)
def loss(M,xs,ys,zs,d,vh,P,top,ret):
    n,h,w=M.shape; nx,ny,nz=len(xs),len(ys),len(zs); cov=np.zeros((ny,8,w),np.uint8); occ=np.zeros((ny,nx,nz),np.uint8) if ret else np.zeros((1,1,1),np.uint8)
    C=np.cos(P[:,0]); Sn=np.sin(P[:,0])
    for j in prange(ny):
        yy=ys[j]-vh; U=np.zeros((8,),np.int64); Vv=np.zeros((8,),np.int64)
        for a in range(nx):
            for b in range(nz):
                ok=True
                for k in range(8):
                    u=xs[a]*C[k]-zs[b]*Sn[k]; q=xs[a]*Sn[k]+zs[b]*C[k]; f=d/(d-q)*P[k,3]; px=int(P[k,1]+u*f+.5); py=int(top+vh+P[k,2]+yy*f+.5)
                    if px<0 or py<0 or px>=w or py>=h or M[k,py,px]==0: ok=False; break
                    U[k]=px; Vv[k]=py
                if ok:
                    if ret: occ[j,a,b]=1
                    for k in range(8): cov[j,k,U[k]]=1
    return cov,occ
def score(p,ret=0):
    d,vh=p[0]*HH,p[1]*HH; P=p[2:].reshape(8,4).copy(); P[:,0]=(P[:,0]+45*np.arange(8))*np.pi/180
    cov,occ=loss(M,xs,ys,zs,d,vh,P,top,bool(ret)); e=np.zeros(8)
    for k in range(8):
        f=P[k,3]; yr=np.round(top+vh+P[k,2]+(ys-vh)*f).astype(int); ok=(yr>=0)&(yr<h); m=M[k][yr[ok]]; c=cv2.dilate(cov[ok,k],np.ones((1,5),np.uint8)); e[k]=(m&(1-c)).sum()/m.sum()
    return (e,occ) if ret else e.mean()+.00002*(P[:,2]**2).sum()+.3*((P[:,3]-1)**2).sum()+.000004*((p[2::4])**2).sum()
p=np.concatenate([[3.1,.42],P0.ravel()])
import os
if len(sys.argv)>3:
    J=json.load(open(S+who+'_cam.json')); p=np.array(J['p']); r=Z/J['Z']; p[3::4]*=r; p[4::4]*=r
if len(sys.argv)>4: p[0]=float(sys.argv[4])
 
best=score(p); print('開始',best,score(p,1)[0].round(3),flush=True); t=time.time()
st=np.concatenate([[.6,.05],np.tile([4.,2.,1.5,.01],8)])*(.6 if len(sys.argv)>3 else 1); lock=[2+0,2+3]   # 第一張圖角度 0、大小 1
for it in range(7):
    b0=best
    for i in range(len(p)):
        if i in lock: continue
        for sg in (1,-1):
            n=0
            while n<6:
                q=p.copy(); q[i]+=sg*st[i]; s=score(q)
                if s<best-1e-7: best=s; p=q; n+=1
                else: break
            if n: break
    print('%d %.5f %.0fs'%(it,best,time.time()-t),flush=True); st*=.6
e,occ=score(p,1); print('每張沒蓋到',e.round(4)); print('距離 %.2f 地平線 %.3f'%(p[0],p[1])); print(np.round(p[2:].reshape(8,4),3).tolist())
json.dump(dict(p=p.tolist(),Z=Z,top=float(top),HH=float(HH),Q=Q),open(S+who+'_cam.json','w'))
