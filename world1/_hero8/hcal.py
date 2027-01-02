# 頭自己的相機：輪廓＋臉上的記號點一起對
from fit import *; import importlib
who=sys.argv[1]; C=Cams(who,2.); LN=importlib.import_module('line_'+who); LM=LN.LM; y0,y1=LN.HY; t=time.time()
c0=np.array([C.cam(k) for k in range(8)]); names=sorted({n for v in LM.values() for n in v}); H,W=C.A[0].shape
M=np.stack([(C.A[k]>.5)&above(C.A[k].shape,C.up,LN.LINE[k]) for k in range(8)]).astype(np.uint8)
V0=1.5; cx0=LN.HC; xs=np.arange(*getattr(LN,'HX',(-90,91)),V0); ys=np.arange(y0,y1,V0); zs=np.arange(*getattr(LN,'HZ',(-90,91)),V0)
@njit(parallel=True,fastmath=True)
def carveN(M,cams,xs,ys,zs):
    n,h,w=M.shape; cov=np.zeros((len(ys),n,w),np.uint8)
    for j in prange(len(ys)):
        U=np.zeros(8,np.int64)
        for a in range(len(xs)):
            for b in range(len(zs)):
                ok=True
                for k in range(n):
                    th,cx,cy,f,d,vh,up=cams[k]; C,S=np.cos(th),np.sin(th); u=xs[a]*C-zs[b]*S; q=xs[a]*S+zs[b]*C; g=d/(d-q)*f; px=int((cx+u*g+.5)*up); py=int((cy+(ys[j]-vh)*g+.5)*up)
                    if px<0 or py<0 or px>=w or py>=h or M[k,py,px]==0: ok=False; break
                    U[k]=px
                if ok:
                    for k in range(n): cov[j,k,U[k]]=1
    return cov
def sil(cm):
    cov=carveN(M,cm,xs,ys,zs); e=np.zeros(8)
    for k in range(8): yr=np.clip(((cm[k,2]+(ys-cm[k,5])*cm[k,3]+.5)*C.up).astype(int),0,H-1); m=M[k][yr]; c=cv2.dilate(cov[:,k],np.ones((1,7),np.uint8)); e[k]=(m&(1-c)).sum()/max(1,m.sum())
    return e
def tri(cm):   # 記號點的立體位置（線性）和剩下的誤差
    o={}; er=[]
    for n in names:
        A=[];b=[]
        for k in LM:
            if n in LM[k]:
                th,cx,cy,f,d,vh,up=cm[k]; x,y=LM[k][n][:2]; q=0
                if n in o: q=o[n][0]*np.sin(th)+o[n][2]*np.cos(th)
                g=d/(d-q)*f; A.append([np.cos(th),0,-np.sin(th)]); b.append((x-cx)/g); A.append([0,1,0]); b.append((y-cy)/g+vh)
        A=np.array(A); b=np.array(b); X=np.linalg.lstsq(np.vstack([A,np.eye(3)*1e-3]),np.concatenate([b,[0,0,0]]),rcond=None)[0]; o[n]=X; er.append(((A@X-b)**2).mean()**.5)
    return o,np.array(er)
def cams(p): cm=c0.copy(); q=p.reshape(8,4); cm[:,0]+=np.deg2rad(q[:,0]); cm[:,1]+=q[:,1]; cm[:,2]+=q[:,2]; cm[:,3]*=1+q[:,3]; return cm
def score(p): cm=cams(p); q=p.reshape(8,4); return sil(cm).mean()+.006*(tri(cm)[1]**2).mean()+.00003*(q[:,0]**2).mean()+1.5*(q[:,3]**2).mean()
p=np.zeros(32); b=score(p); print('開始 %.4f'%b,sil(cams(p)).round(3),tri(cams(p))[1].round(1)); st=np.tile([4,2,1,.01],8)
for it in range(9):
    for i in range(32):
        if i in(0,3): continue
        for sg in(1,-1):
            n=0
            while n<8:
                q=p.copy(); q[i]+=sg*st[i]; s=score(q)
                if s<b-1e-7: b=s; p=q; n+=1
                else: break
            if n: break
    st*=.62
cm=cams(p); o,er=tri(cm); print('結束 %.4f %.0fs'%(b,time.time()-t),sil(cm).round(3)); print(p.reshape(8,4).round(2).tolist()); print('角度',np.rad2deg(cm[:,0]).round(1)); print({n:(o[n].round(1).tolist(),round(e,1)) for n,e in zip(names,er)}); np.savez(S+who+'_hcam.npz',cm=cm,lm=np.array([o[n] for n in names]),names=names)
