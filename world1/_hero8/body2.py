# 輪廓 ➜ 身體；手臂、腿、腰另外加「圓的」條件，不會有腋下、兩腿中間的假布
from fit import *; import importlib
from scipy.ndimage import median_filter, gaussian_filter1d as g1
who=sys.argv[1]; t=time.time(); C=Cams(who,2.); LN=importlib.import_module('line_'+who); sil=[]; ss=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1))
for k in range(8): a=C.A[k]>.5; sil.append(a&~above(a.shape,C.up,LN.BODY.get(k,LN.LINE[k])))
W2=200; vx=2.; box=((-W2,W2),(getattr(LN,'BY0',85),C.HH+12),(-95,95)); D,ax=carve(C,sil,box,vx); xs,ys,zs=ax; X,Y,Z=np.meshgrid(xs,ys,zs,indexing='ij')
# ---- 每一個高度：正面那張圖有幾段（手、身體、手／左腿、右腿）
c0=C.cam(0); H0,W0=sil[0].shape
def runs(y):   # 回傳模型座標的 x 段
    v=int(round(((c0[2]+(y-c0[5])*c0[3]+.5)*C.up-.5))); 
    if v<0 or v>=H0: return []
    r=sil[0][v].astype(int); d=np.diff(np.concatenate([[0],r,[0]])); a=np.where(d==1)[0]; b=np.where(d==-1)[0]; return [(((p+.5)/C.up-.5-c0[1])/c0[3],((q-.5)/C.up-.5-c0[1])/c0[3]) for p,q in zip(a,b) if q-p>5*C.up]
yy=np.arange(box[1][0],C.HH+12,1.); R=[runs(y) for y in yy]; n=np.array([len(r) for r in R]); mid=LN.MID if hasattr(LN,'MID') else 4.
arm=[i for i in range(len(yy)) if n[i]>=3 and 205<yy[i]<430]; RL=[[q for q in r if abs(q[0]+q[1])/2<(200 if y>480 else 100)] for r,y in zip(R,yy)]; leg=[i for i in range(len(yy)) if len(RL[i])==2 and yy[i]>380 and RL[i][0][1]<mid+14 and RL[i][1][0]>mid-14]
ya0=yy[arm[0]]; yl0=yy[leg[0]]; yl1=yy[leg[-1]]; print('手臂分開 %.0f 腿分開 %.0f～%.0f'%(ya0,yl0,yl1))
def ext(y,v,lo=35):   # 上面沒有量到的用直線接上去
    o=np.interp(yy,y,v); m=y<y[0]+lo; k=np.polyfit(y[m],v[m],1); s=yy<y[0]; o[s]=v[:5].mean()+k[0]*(yy[s]-y[0]); return g1(median_filter(o,7),3.)
ya=yy[arm]; aRo,aRi=[ext(ya,np.array([R[i][0][j] for i in arm])) for j in(0,1)]; aLi,aLo=[ext(ya,np.array([R[i][-1][j] for i in arm])) for j in(0,1)]; tR=np.interp(yy,ya,[R[i][1][0] for i in arm]); tL=np.interp(yy,ya,[R[i][-2][1] for i in arm]); tR=g1(median_filter(tR,7),3.); tL=g1(median_filter(tL,7),3.)
# ---- 外側斜斜的那兩張圖：外面的邊（x∓z 的最遠）
def diag(k,sg,y0,y1,hands=0):   # 在第 k 張圖，輪廓最外面那一邊；sg=+1 右邊、-1 左邊；回傳每個 y 的 u/放大
    c=C.cam(k); o=np.full(len(yy),np.nan); 
    for i,y in enumerate(yy):
        if y<y0 or y>y1: continue
        v=int(round((c[2]+(y-c[5])*c[3]+.5)*C.up-.5)); r=np.where(sil[k][min(v,H0-1)])[0]
        if len(r): px=r.max() if sg>0 else r.min(); o[i]=((px+.5)/C.up-.5-c[1])/c[3]
    return o
# 左手（x 大）：view1 右邊、view3 左邊；右手（x 小）：view7 左邊、view5 右邊
def limb(k1,s1,k3,s3,xi,xo,y0,y1):   # ➜ 每個 y 的 中心 x、半寬、兩條斜線（用相機的角度）
    d1=diag(k1,s1,y0,y1); d3=diag(k3,s3,y0,y1); ok=np.isfinite(d1)&np.isfinite(d3); d1=np.interp(yy,yy[ok],d1[ok]); d3=np.interp(yy,yy[ok],d3[ok]); return g1(median_filter(d1,9),2.5),g1(median_filter(d3,9),2.5)
def con(xi,xo,k1,s1,d1,k3,s3,d3,pad=1.5,mxr=1.6,nn=2.3,nm=''):   # 手、腿 ＝ 橢圓：寬看正面，前後看兩張斜的圖
    t1,t3=C.th[k1],C.th[k3]; a=np.minimum(xi,xo); b=np.maximum(xi,xo); xc=(a+b)/2; hw=(b-a)/2; R=np.linspace(.85,mxr,40); zc=np.zeros(len(yy)); hz=np.zeros(len(yy)); z0=np.full(len(yy),-15.)
    for _ in range(3):
        w=lambda th:C.d/(C.d-(xc*np.sin(th)+z0*np.cos(th))); u1=d1/w(t1); u3=d3/w(t3); best=np.full(len(yy),1e9)
        for r in R:
            h=hw*r; za=(xc*np.cos(t1)+s1*np.hypot(hw*np.cos(t1),h*np.sin(t1))-u1)/np.sin(t1); zb_=(xc*np.cos(t3)+s3*np.hypot(hw*np.cos(t3),h*np.sin(t3))-u3)/np.sin(t3); e=np.abs(za-zb_)+1.5*abs(r-1.15); g=e<best; best[g]=e[g]; zc[g]=((za+zb_)/2)[g]; hz[g]=h[g]
        z0=g1(median_filter(zc,15),5.)
    zc=z0; hz=g1(median_filter(hz,15),5.); i=np.clip((Y-yy[0]).astype(int),0,len(yy)-1); q=(np.abs((X-xc[i])/(hw[i]+pad))**nn+np.abs((Z-zc[i])/(hz[i]+pad))**nn)**(1/nn)
    if nm: print(nm,[(int(y),round(float(zc[int(y-yy[0])])),round(float(hw[int(y-yy[0])])),round(float(hz[int(y-yy[0])]))) for y in (range(200,400,40) if nm[0]=='手' else range(460,740,55))])
    return (1-q)*np.minimum(hw[i],hz[i])
yA=LN.ARMY if hasattr(LN,'ARMY') else (197.,165.); fr=lambda y0,y1:np.clip((y0-Y)/(y0-y1),0,1)**2*60.      # 往肩膀慢慢放鬆
dL1,dL3=limb(1,1,3,-1,aLi,aLo,150,430); dR7,dR5=limb(7,-1,5,1,aRi,aRo,150,430)
AL=con(aLi,aLo,1,1,dL1,3,-1,dL3,nm='手左')+fr(*yA); AR=con(aRi,aRo,7,-1,dR7,5,1,dR5,nm='手右')+fr(*yA)
iy=np.clip((Y-yy[0]).astype(int),0,len(yy)-1); xa,xb=tR[iy],tL[iy]
# 身體：每個高度的前後（兩張側面），橫切面是圓角的
def zr(k,sg): d=diag(k,sg,0,2000); ok=np.isfinite(d); return g1(median_filter(np.interp(yy,yy[ok],d[ok]),9),3.)
zf=np.minimum(-zr(2,-1),zr(6,1)); zb=np.maximum(-zr(2,1),zr(6,-1)); jy0,jy1,jw=LN.JAB; i0,i1=[int(np.argmin(abs(yy-v))) for v in(jy0,jy1)]; zn=zf.copy(); zn[i0:i1]=np.minimum(zf[i0:i1],np.linspace(zf[i0],zf[i1],i1-i0)-1.); zn=g1(zn,2.); f2=zn[iy]; b2=zb[iy]; xc=(xa+xb)/2; aw=(xb-xa)/2+1.2; zc=(f2+b2)/2; bw=(f2-b2)/2+1.5; nn=float(getattr(LN,'SUP',2.35)); q=(np.abs((X-xc)/aw)**nn+np.abs((Z-zc)/bw)**nn)**(1/nn); T=(1-q)*np.minimum(aw,bw)+np.clip((LN.TORY if hasattr(LN,'TORY') else 188)-Y,0,60)*1.2+np.clip(Y-410,0,40)*1.5
jab=np.minimum(np.minimum(jw-np.abs(X-xc),zf[iy]+1.5-Z),np.minimum(Y-jy0,jy1+4-Y)); T=np.maximum(T,np.where(Z>zc,jab,-50.)); body=np.where(Y<yl0+6,np.minimum(T,np.where(Y<yA[1],1e3,1e3)),-50.); B=np.maximum(body,np.where(np.abs(X)>getattr(LN,"ARMX",64),np.maximum(AL,AR),-50.)); B=np.where(Y<yA[1]-8,np.maximum(B,60.),B)
# 腿
ll=yy[leg]; lRo,lRi=[ext(ll,np.array([RL[i][0][j] for i in leg]),60) for j in(0,1)]; lLi,lLo=[ext(ll,np.array([RL[i][1][j] for i in leg]),60) for j in(0,1)]; fy=getattr(LN,'FOOT',735.)
d1,d3=limb(1,1,3,-1,lLi,lLo,yl0-30,yl1); d7,d5=limb(7,-1,5,1,lRi,lRo,yl0-30,yl1); loose=np.clip((Y-fy)/25,0,1)*60
G=np.maximum(con(lLi,lLo,1,1,d1,3,-1,d3,nm='腿左'),con(lRi,lRo,7,-1,d7,5,1,d5,nm='腿右'))+loose; G=np.where(Y>yl0-14,G+np.clip(yl0+4-Y,0,18)*1.6,-50.); hand=np.where((np.abs(X)>105)&(Y<470),np.maximum(AL,AR)+np.clip(Y-(LN.HANDY if hasattr(LN,'HANDY') else 385),0,30)*3.,-50.); B=np.maximum(np.maximum(B,G),hand)
D=np.minimum(D,np.clip(B,-6,1e3))
from scipy.ndimage import shift as nshift      # 手臂：斜的圖看得到縫的地方，上面也慢慢收進去（不會突然有一根刺）
for xi,xo,sg in((aLi,aLo,1),(aRi,aRo,-1)):
    xc=(xi+xo)/2; h=np.abs(xo-xi)/2+8
    for j in range(len(ys)-2,-1,-1):
        y=ys[j]
        if not 250<=y<=345: continue
        i=int(y-yy[0]); dx=xc[min(i+int(vx),len(xc)-1)]-xc[i]; m=np.abs(xs-xc[i])<h[i]; Q=nshift(D[:,j+1,:],(-dx/vx,0),order=1,mode='nearest')+.1*vx; D[m,j,:]=np.minimum(D[m,j,:],Q[m])
s=D>0; rr=int(round(float(getattr(LN,'CLEAN',5))/vx)); g=np.mgrid[-rr:rr+1,-rr:rr+1,-rr:rr+1]; ball=(g**2).sum(0)<=rr*rr+.5; o=binary_opening(s,ball)|(s&(((np.abs(X)>115)&(Y>365))|(Y<getattr(LN,'KEEPY',150)))); D=np.where(s&~o,-.5,D); lab,nl=label(o); c=np.bincount(lab.ravel()); c[0]=0; D=np.where(o&(lab!=c.argmax()),-.5,D)
V,F=mesh(D,ax,vx); print('點',len(V),'%.0fs'%(time.time()-t)); print('輪廓重疊',cov(C,V,F,sil)); V=snap(C,V,F,sil,wb=float(sys.argv[2]) if len(sys.argv)>2 else 3.,it=6,mx=5.,verb=0); print('輪廓重疊',cov(C,V,F,sil),'%.0fs'%(time.time()-t)); np.savez(S+who+'_body.npz',V=V,F=F); N=normals(V,F)
out=[np.hstack([view(C,V,F,N,a,W=400,H=int(C.HH+40),shade=s) for a in (0,30,60,90,135,180)]) for s in (1,0)]; cv2.imwrite(S+who+'_body.jpg',np.vstack(out).astype(np.uint8),[1,88]); print('%.0fs'%(time.time()-t))
