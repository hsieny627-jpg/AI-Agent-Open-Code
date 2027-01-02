# 身體＋頭＋手 ➜ 遊戲用的 3D 主角（跟 b24r.bin 同一種格式）
from fit import *; from paint import *; from rd import *; from mv import _rast; import importlib, copy, fast_simplification, xatlas, struct, os
from scipy.interpolate import RBFInterpolator
who,code=sys.argv[1],sys.argv[2]; OUT=sys.argv[3]; HM=float(sys.argv[4]) if len(sys.argv)>4 else 1.80; t0=time.time(); LN=importlib.import_module('line_'+who); [setattr(LN,n[:-1],getattr(LN,n)) for n in('GLOVE2','BR2') if os.environ.get('PIC','') in('r','p') and hasattr(LN,n)]; up=LN.UP if hasattr(LN,'UP') else 3.
def taubin(V,F,n=10,a=.5,b=-.53,w=None):
    L=lap(F,len(V)); w=1. if w is None else w[:,None]
    for _ in range(n): V=V-a*w*(L@V); V=V-b*w*(L@V)
    return V
def sharp(CS):
    for i in range(8): I=CS.I[i]; CS.I[i]=np.clip(I+.55*(I-cv2.GaussianBlur(I,(0,0),1.1*CS.up/2)),0,255)
def polymask(sh,up,polys): m=np.zeros(sh,np.uint8); [cv2.fillPoly(m,[np.round((np.array(p,float)+.5)*up*16).astype(np.int32)],1,shift=4) for p in polys]; return m>0
# ---- 畫圖的工具：身體一份、頭一份
CB=Cams(who,up); CH=Cams(who,up); cm=np.load(S+who+'_hcam.npz')['cm'].copy(); cm[:,6]=up; CH.cam=lambda k:cm[k]; CH.th=cm[:,0]; sharp(CB); CH.I=CB.I; PN=hasattr(LN,'PONY'); CP=copy.copy(CH); CP.A=list(CH.A)
for k in range(8):
    a=CB.A[k]; ln=above(a.shape,up,LN.JAW.get(k,LN.LINE[k])); bl=above(a.shape,up,LN.LINE[k]); g=lambda m:cv2.GaussianBlur(m.astype(np.float32),(0,0),.5*up)
    CH.A[k]=a*g(ln); CB.A[k]=a*g(~ln)
    if PN and k in(2,3,4,5,6): r_=int(16*up)|1; CB.A[k]=CB.A[k]*(1-g(cv2.dilate(polymask(a.shape,up,LN.PONYP[k]).astype(np.uint8),np.ones((r_,r_),np.uint8))>0))
    if PN: pn_=polymask(a.shape,up,LN.PONYP[k]); CP.A[k]=a*g(ln&pn_); CH.A[k]=a*g(ln&~(cv2.erode(pn_.astype(np.uint8),np.ones((3,3),np.uint8))>0))
    if k in LN.XH: CH.A[k]=CH.A[k]*g(~polymask(a.shape,up,LN.XH[k]))
z=np.load(S+who+'_body.npz'); BV,BF=taubin(z['V'],z['F'],12),z['F']; BV[:,1]=np.minimum(BV[:,1],LN.SOLE); BV=taubin(BV,BF,30,w=np.clip((LN.LID[0]+8-BV[:,1])/14,0,1)); z=np.load(S+who+'_head.npz'); HV,HF=z['V'],z['F']; nh=int(z['nh']) if 'nh' in z.files else len(HV); nl=int(z['nl']) if 'nl' in z.files else nh
hy=HV[:,1]; HV=taubin(HV,HF,8,w=np.where(hy<22,1.,np.where(hy>100,.8,.25)))
if hasattr(LN,'SMJ'): y0_,y1_,x0_,dx_,n_=LN.SMJ; q_=np.clip((HV[:,1]-y0_)/8,0,1)*np.clip((y1_-HV[:,1])/8,0,1)*np.clip((np.abs(HV[:,0]-x0_)-dx_)/8,0,1)*np.clip((HV[:,2]+34)/12,0,1); L_j=lap(HF,len(HV))
if hasattr(LN,'SMJ'):
    for _ in range(n_): HV=HV-.5*q_[:,None]*(L_j@HV)      # 下巴兩邊：拉平
PB=Paint(CB,BV,BF,near=9.); PB.ZM=[cv2.dilate(Z_,np.ones((int(8*up)|1,)*2,np.uint8)) for Z_ in PB.Z]; PB.align(mx=14.); PH=Paint(CH,HV,HF,near=7.,wk=getattr(LN,'WKH',None)); PH.align(mx=8.); hq_=np.load(S+who+'_hcam.npz'); EY_=[X_ for n_,X_ in zip(hq_['names'],hq_['lm']) if str(n_) in('eL','eR')]; PH.bo=lambda P:(P[:,2]>0)*np.max([np.exp(-(np.abs(P[:,0]-e[0])/14.)**3-(np.abs(P[:,1]-e[1])/9.5)**3) for e in EY_],0); eyeb_=PH.bo
if PN:
    P1_=PH; P2_=Paint(CP,HV,HF,near=7.); P2_.align(mx=8.); trh=cKDTree(HV)
    class Two:
        def color(s,p,n): a,w=P1_.color(p,n); b,v=P2_.color(p,n); g=trh.query(p)[1]>=nh; a[g]=b[g]; w[g]=v[g]; return a,w
    PH=Two()
PH.bo2=eyeb_
print('對齊好 %.0fs'%(time.time()-t0),flush=True)
# ---- 關節的深度：切面的中間
J={}
def cen(x,y,r,ax=1):
    s=(np.abs(BV[:,1]-y)<5)&(np.abs(BV[:,0]-x)<r); return (BV[s,2].max()+BV[s,2].min())/2 if s.sum()>5 else 0.
for n,(x,y) in LN.JT.items(): J[n]=np.array([x,y,LN.ZF[n] if n in LN.ZF else cen(x,y,22 if n[:2]!='ul' else 30)],float)
print('關節 z',{n:round(float(v[2]),1) for n,v in J.items()})
K=HM/LN.SOLE; W=lambda P:np.stack([P[...,0]*K,(LN.SOLE-P[...,1])*K,P[...,2]*K],-1); Jw={n:W(v) for n,v in J.items()}
# ---- 骨頭：照 b24 的骨架，關節換成新的位置
h24,P24=rd('b24'); R0,T0=world(h24); BN=[q[0] for q in h24['bones']]; PA=[q[1] for q in h24['bones']]; ix=BN.index; nb=len(BN); HS=getattr(LN,'HS',.95)
ch=dict(hips='spine',spine='chest',chest='uchest',uchest='neck',neck='head',shL='uaL',uaL='laL',laL='haL',shR='uaR',uaR='laR',laR='haR',ulL='llL',llL='ftL',ftL='toL',ulR='llR',llR='ftR',ftR='toR')
def rot(a,b):
    a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); v=np.cross(a,b); c=a@b; X=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+X+X@X/(1+c)
R1=[None]*nb; T1=[None]*nb; SC=[None]*nb; par={'haL':'laL','haR':'laR','twL':'haL','twR':'haR'}; hsc=HM/1.836
for i,n in enumerate(BN):
    p=PA[i]
    if n in J: T1[i]=Jw[n]
    if n in ('hips','spine','chest','uchest','neck','head','shL','shR'): R1[i]=R0[i].copy(); SC[i]=np.ones(3)*hsc
    elif n in ch and n[:2] in('ua','la','ul','ll','ft'):
        c=ch[n]; d0=T0[ix(c)]-T0[i]; d1=Jw[c]-Jw[n]; q=rot(d0,d1) if n[:2]!='ft' else np.eye(3); R1[i]=q@R0[i]; ax=R0[i].T@(d0/np.linalg.norm(d0)); r=np.linalg.norm(d1)/np.linalg.norm(d0); SC[i]=hsc+(r-hsc)*ax**2
    elif n[:2]=='ha': R1[i]=R1[p].copy(); SC[i]=np.ones(3)*HS
    else:   # 手指、眼睛、扭轉用的小骨頭：跟著上一節
        s=HS if n[:2] in('th','in','mi','ri','li','tw') else hsc; base={'shh':'ua','el':'la','hh':'ul','kn':'ll'}; key=[k for k in base if n.startswith(k)]
        if key: m=base[key[0]]+n[-1]; T1[i]=Jw[m]; SC[i]=np.ones(3)*hsc; g=ix(m); R1[i]=None; 
        else: T1[i]=T1[p]+R1[p]@R0[p].T@(T0[i]-T0[p])*s; R1[i]=R1[p]@R0[p].T@R0[i]; SC[i]=np.ones(3)*s
def q_of(M):
    w=np.sqrt(max(0,1+M[0,0]+M[1,1]+M[2,2]))/2
    if w>1e-3: return np.array([(M[2,1]-M[1,2])/(4*w),(M[0,2]-M[2,0])/(4*w),(M[1,0]-M[0,1])/(4*w),w])
    i=int(np.argmax(np.diag(M))); j,k=(i+1)%3,(i+2)%3; s=np.sqrt(1+M[i,i]-M[j,j]-M[k,k])*2; q=np.zeros(4); q[i]=s/4; q[j]=(M[i,j]+M[j,i])/s; q[k]=(M[i,k]+M[k,i])/s; q[3]=(M[k,j]-M[j,k])/s; return q
for i,n in enumerate(BN):   # 半個角度的小骨頭：上一節和下一節的中間
    if R1[i] is None:
        p=PA[i]; m=ix({'sh':'ua','el':'la','hh':'ul','kn':'ll'}[n[:2]]+n[-1]); l=q_of(R1[p].T@R1[m]); l=l+np.array([0,0,0,1.])*np.sign(l[3] or 1); l/=np.linalg.norm(l); R1[i]=R1[p]@qmat(l)
R1=np.array(R1); T1=np.array(T1); bones=[]
for i,n in enumerate(BN):
    p=PA[i]; r=R1[i] if p<0 else R1[p].T@R1[i]; t=T1[i] if p<0 else R1[p].T@(T1[i]-T1[p]); bones.append([n,p]+[round(float(v),5) for v in t]+[round(float(v),6) for v in q_of(r)])
def pose(V,si,sw):   # b24 的點 ➜ 新骨架的位置
    o=np.zeros_like(V)
    for j in range(4): i=si[:,j]; l=np.einsum('nji,nj->ni',R0[i],V-T0[i])*np.array(SC)[i]; o+=sw[:,j:j+1]*(T1[i]+np.einsum('nij,nj->ni',R1[i],l))
    return o/np.maximum(sw.sum(1,keepdims=True),1e-6)
# ---- 切掉手、簡化
def side(s): return J['ha'+s]-J['la'+s]
far=np.zeros(len(BV),bool)
for s in 'LR': d=side(s); d/=np.linalg.norm(d); q=(BV-J['ha'+s]); far|=((q@d)>LN.CUT[s])&(np.linalg.norm(q-np.outer(q@d,d),axis=1)<60)&(np.linalg.norm(q,axis=1)<110)
bf=BF[~far[BF].any(1)]
def compact(V,F): u,i=np.unique(F,return_inverse=True); return V[u],i.reshape(-1,3)
def simp(V,F,n):
    v,f=V,F
    for _ in range(6):
        if len(f)<=n*1.05: break
        v,f=fast_simplification.simplify(v.astype(np.float32),f.astype(np.int32),target_count=max(n,int(len(f)*.35)),agg=7.); v=np.asarray(v,float); f=np.asarray(f,np.int64)
    return v,f
NB=int(getattr(LN,'NB',17000)); NH=int(getattr(LN,'NH',8000)); bv,bf=simp(*compact(BV,bf),NB); hv,hf=simp(*compact(HV,HF[(HF<nh).all(1)]),NH); n1h=len(hv)
if PN: q_,r_=simp(*compact(HV,HF[(HF>=nh).all(1)]),int(getattr(LN,'NP',3000))); hf=np.concatenate([hf,r_+n1h]); hv=np.concatenate([hv,q_])
print('面',len(bf),len(hf))
def smN(V,F,n=6):
    N=normals(V,F); L=lap(F,len(V))
    for _ in range(n): N=N-.6*(L@N)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
BN_,HN_=smN(BV,BF,24),smN(HV,HF,5); tb,th_=cKDTree(BV),cKDTree(HV)
def near(tr,N,P,k=6): d,i=tr.query(P,k=k); w=1/(d+.3); return (N[i]*w[...,None]).sum(1)/w.sum(1)[:,None]
def atlas(V,F,N,res,pad=3):
    A=xatlas.Atlas(); A.add_mesh(V.astype(np.float32),F.astype(np.uint32),N.astype(np.float32)); co=xatlas.ChartOptions(); co.max_iterations=3; co.normal_seam_weight=1.; co.max_cost=float(os.environ.get('MC','6')); co.normal_deviation_weight=1.2; po=xatlas.PackOptions(); po.resolution=res; po.padding=pad; po.bruteForce=True; A.generate(co,po); m,f,uv=A[0]; print('圖塊',A.chart_count,'大小',A.width,A.height,'點',len(V),'➜',len(m)); return m.astype(int),f.astype(int),uv
def bake(V,F,N,uv,P,tr,HV_,Wd,Ht,VC,VK,t0_=.004):   # uv（0~1，v 往下）➜ 顏色
    p=uv*np.array([Wd,Ht])-.5; Z,T,B=_r(p,F,Wd,Ht); m=T>=0; X=interp(V,F,T[m],B[m]); n=interp(N,F,T[m],B[m]); n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9); d,i=tr.query(X,k=4); w=1/(d+.2); Xs=(HV_[i]*w[...,None]).sum(1)/w.sum(1)[:,None]; Xs=X+np.einsum('ij,ij->i',Xs-X,n)[:,None]*n; c,w=P.color(Xs,n); a_=np.clip((w-t0_)/(3*t0_),0,1)*np.clip((VK[i]*(1/(d+.2))).sum(1)/(1/(d+.2)).sum(1)*1.6-.6,0,1); cf=(VC[i]*(1/(d+.2))[...,None]).sum(1)/(1/(d+.2)).sum(1)[:,None]; c=c*a_[:,None]+cf*(1-a_[:,None]); ok=a_>.5
    img=np.zeros((Ht,Wd,3),np.float32); img[m]=c; mf=m.astype(np.float32); kn=np.zeros((Ht,Wd),np.float32); kn[m]=ok; G=lambda q,s:cv2.GaussianBlur(q.astype(np.float32),(0,0),s); dn=np.maximum(G(mf,3.),1e-6); e=G(kn,3.)/dn; bd=(np.clip(1.25-np.abs(e-.5)*2.9,0,1)*mf)[...,None]; img=img*(1-bd)+G(img,3.)/dn[...,None]*bd; print('看不到、用旁邊補的 %.1f%%'%((~ok).mean()*100)); return img,m,X,n
def vcol(P,V,F,N,bad=None,fix=None,th=.006):   # 每一個點的顏色；看不到的用旁邊平滑接過去
    c,w=P.color(V,N); k=w>th
    if bad is not None: k&=~(bad(c) if callable(bad) else bad)
    if fix is not None: m_,col=fix; c[m_]=col[m_] if len(col)==len(V) else col; k|=m_
    # 看不到的地方：金色的接金色、布的接布（中間的界線清楚，不會糊成一片）
    q=cv2.cvtColor(np.clip(c[None]/255,0,1).astype(np.float32),cv2.COLOR_BGR2HSV)[0]; gd=((q[:,0]>25)&(q[:,0]<62)&(q[:,1]>.25)&(q[:,2]>.27)).astype(float); L=lap(F,len(V)).tocsr()
    for _ in range(25): gd=gd-.5*(L@gd)*k      # 亮點也算金色
    gd=(gd>.5).astype(float); u=~k; lab=np.where(u)[0]; kn=np.where(k)[0]; A_=L[lab][:,lab]+sp.eye(len(lab))*1e-5; B_=-L[lab][:,kn]; lu=splu(A_.tocsc()); g1=lu.solve(B_@gd[kn]); g0=lu.solve(B_@(1-gd[kn])); cg=lu.solve(B_@(c[kn]*gd[kn][:,None]))/np.maximum(g1,1e-4)[:,None]; co=lu.solve(B_@(c[kn]*(1-gd[kn])[:,None]))/np.maximum(g0,1e-4)[:,None]; p=g1/np.maximum(g1+g0,1e-9); t=np.clip((p-.44)/.12,0,1)[:,None]; t=np.where(g1[:,None]<2e-3,0,np.where(g0[:,None]<2e-3,1,t)); c[lab]=cg*t+co*(1-t); return c,np.where(k,1.,0.)
def _r(p,F,Wd,Ht): return _rast(p.astype(np.float64),np.zeros(len(p)),F,Wd,Ht)
def grow(img,m,n=14):
    img=img.copy(); m=m.copy()
    for _ in range(n):
        a=cv2.blur(np.where(m[...,None],img,0).astype(np.float32),(3,3)); b=cv2.blur(m.astype(np.float32),(3,3)); g=(~m)&(b>0); img[g]=a[g]/b[g][:,None]; m|=g
    img[~m]=img[m].mean(0); return img
# ---- 每一個點的顏色（看不到的先補好）
lid=(BV[:,1]<LN.LID[0])&(BN_[:,1]<-.5)&(np.hypot(BV[:,0]-LN.NECK['c'][0],BV[:,2]-LN.NECK['c'][1]-4)<LN.LID[1]); bc,bk=vcol(PB,BV,BF,BN_,bad=lid,th=.0045); ssn=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1)); ng_=1-ssn(LN.NECK['y0']+8,LN.NECK['y1']-10,HV[:,1]); nk_=(np.hypot(HV[:,0]-LN.NECK['c'][0],HV[:,2]-LN.NECK['c'][1]-LN.NECK.get('z1',0)*ng_)<LN.NECK['r']+LN.NECK.get('r1',0)*ng_+1.5)&(HV[:,1]>LN.NECK['yc']); nk_|=(nh!=nl)&(np.arange(len(HV))<nl)&(HV[:,1]>112)&(HV[:,2]<4)&(np.hypot(HV[:,0]-LN.NECK['c'][0],HV[:,2]-LN.NECK['c'][1])<40); tn_=np.clip((HV[:,1]-LN.NECK['yc'])/24,0,1)[:,None]; tn_=tn_*tn_*(3-2*tn_); nc_=np.array(LN.SKIN[0][::-1],float)*(1-tn_)+np.array(LN.SKIN[1][::-1],float)*tn_; lk_=(np.arange(len(HV))>=nl)&(np.arange(len(HV))<nh)
def lbad(c):
    q=cv2.cvtColor(np.clip(c[None]/255,0,1).astype(np.float32),cv2.COLOR_BGR2HSV)[0]; lu_=c@np.array([.114,.587,.299]); b=lk_.copy(); L_=abs(lap(HF,len(HV)))
    if lk_.any(): b=lk_&(((q[:,0]>6)&(q[:,0]<48)&(q[:,1]>.12))|(lu_<.66*np.median(lu_[lk_])))      # 髮束上面不要有皮膚的顏色
    b=b|(((L_@b.astype(float))>.15)&lk_)
    if os.environ.get('PIC')=='p' and nh!=nl:   # 深紫色頭髮的那一位
        i_=np.arange(len(HV)); g_=PH.bo2(HV)>.25; off_=(q[:,0]<222)|(q[:,0]>305)|(q[:,1]<.10); vio=(q[:,0]>225)&(q[:,0]<335)&(q[:,1]>.12)
        b=b|((i_>=nl)&(i_<nh)&off_)|((i_>=nh)&(HV[:,1]>78)&off_)|((i_<nl)&(HV[:,1]>86)&(HV[:,1]<142)&(np.abs(HV[:,0]-2)<32)&(HV[:,2]>12)&vio&~g_); b=b|((L_@b.astype(float))>.15)
    if os.environ.get('PIC')=='r' and nh!=nl:   # 換成紅頭髮的那一位：臉上不要有紅點、頭髮不要有沒換到的顏色
        i_=np.arange(len(HV)); g_=PH.bo2(HV)>.25; red_=((q[:,0]>332)|(q[:,0]<8))&(q[:,1]>.42)
        b=b|((i_>=nl)&(i_<nh)&(q[:,1]<.5))|((i_>=nh)&(HV[:,1]>78)&(q[:,1]<.5))|((i_<nl)&(HV[:,1]>86)&(HV[:,1]<142)&(np.abs(HV[:,0]-2)<32)&(HV[:,2]>12)&red_&~((HV[:,1]>112)&(np.abs(HV[:,0]-2)<17)))|((i_<nl)&(q[:,0]>228)&(q[:,0]<334)&(q[:,1]>.03)&~g_&(HV[:,2]>-10)); b=b|((L_@b.astype(float))>.15)
    return b
hc_,hk=vcol(PH,HV,HF,HN_,bad=lbad,fix=(nk_,nc_))
# ---- 身體
RB=int(getattr(LN,'RB',1024)); bn=near(tb,BN_,bv); m_,f_,uv_=atlas(bv,bf,bn,RB); v_,n_=bv[m_],bn[m_]; n_/=np.linalg.norm(n_,axis=1,keepdims=True); GS=int(RB*.0664); uvb=uv_*np.array([1.,(RB-GS)/RB]); img,mk,X,nx=bake(v_,f_,n_,uvb,PB,tb,BV,RB,RB,bc,bk,.003); cB=grow(img,mk)
if hasattr(LN,'PLATE'):
    pl_=np.zeros(len(X),np.float32)
    for k_,sg_ in((2,1),(6,-1)): u_,v_2,q_=proj(CB.cam(k_),X); pm_=polymask(CB.A[k_].shape,up,[LN.PLATE[k_]]); pl_=np.maximum(pl_,pm_[np.clip(np.round(v_2).astype(int),0,pm_.shape[0]-1),np.clip(np.round(u_).astype(int),0,pm_.shape[1]-1)]*np.clip((sg_*(X[:,0]-1)-58)/5,0,1)*np.clip((sg_*nx[:,0]-.38)/.22,0,1))
    PL_=np.zeros((RB,RB),np.float32); PL_[mk]=pl_; PL_=cv2.GaussianBlur(PL_,(0,0),1.2)[...,None]; hp_=cv2.cvtColor(np.clip(cB/255,0,1).astype(np.float32),cv2.COLOR_BGR2HSV); hp_[...,0]=np.clip(hp_[...,0],32,44); hp_[...,1]=np.maximum(hp_[...,1],.46); hp_[...,2]*=np.where(hp_[...,2]>.55,.94,1.); cB=cB*(1-PL_)+cv2.cvtColor(hp_,cv2.COLOR_HSV2BGR)*255*PL_
if hasattr(LN,'WHITE'):   # 白色的布：遊戲裡的光是暖色，會變黃 ➜ 先調白一點
    hw_=cv2.cvtColor(np.clip(cB/255,0,1).astype(np.float32),cv2.COLOR_BGR2HSV); s5=lambda a,b,v:np.clip((v-a)/(b-a),0,1); q_=s5(14,22,hw_[...,0])*(1-s5(66,80,hw_[...,0]))*(1-s5(.27,.36,hw_[...,1]))*s5(.38,.52,hw_[...,2]); au_=((hw_[...,0]>25)&(hw_[...,0]<62)&(hw_[...,1]>.30)&(hw_[...,2]>.27)&mk).astype(np.float32); au_=cv2.GaussianBlur(au_,(0,0),9.)/np.maximum(cv2.GaussianBlur(mk.astype(np.float32),(0,0),9.),1e-3); q_=q_*(1-s5(.35,.6,au_)); hw_[...,1]*=1-q_*(1-LN.WHITE[0]); hw_[...,2]=np.clip(hw_[...,2]*(1+q_*(LN.WHITE[1]-1)),0,1); cB=cv2.cvtColor(hw_,cv2.COLOR_HSV2BGR)*255
# 金屬、寶石
hsv=cv2.cvtColor(np.clip(cB/255,0,1).astype(np.float32),cv2.COLOR_BGR2HSV); H_,S_,V_=hsv[...,0],hsv[...,1],hsv[...,2]; ss=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1)); gold=ss(24,32,H_)*(1-ss(52,62,H_))*ss(.28,.42,S_)*ss(.34,.52,V_); mm=np.zeros((RB,RB,3),np.float32); Ym=np.zeros((RB,RB)); Ym[mk]=X[:,1]; Xm=np.zeros((RB,RB)); Xm[mk]=X[:,0]; vest=(Ym>LN.VEST[0])&(Ym<LN.VEST[1])&(np.abs(Xm-4)<LN.VEST[2]) if hasattr(LN,'VEST') else np.zeros((RB,RB),bool)
gold=gold*np.where(vest,.25,1.); gem=ss(165,178,H_)*(1-ss(200,210,H_))*ss(.45,.6,S_)*ss(.45,.6,V_)*((Ym<LN.VEST[0]+10) if hasattr(LN,'VEST') else 1); br=ss(8,14,H_)*(1-ss(26,32,H_))*ss(.2,.35,S_)*(1-gold); mm[...,0]=gold*.72; mm[...,1]=.10+.5*gold+.16*br; mm[...,2]=gem*.55; mm=cv2.GaussianBlur(mm,(0,0),.7)
PX={}; _c=cv2.imread(H+'b24c.webp',-1)[...,:3].astype(np.float32); _m=cv2.imread(H+'b24m.webp',-1)[...,:3].astype(np.float32)[...,::-1]/255; xo=4; cB[RB-GS+4:]=0; mm[RB-GS+4:]=0
for kn,(u0_,v0_,u1_,v1_) in h24['px'].items():
    q=lambda im:im[int((1-v1_)*im.shape[0]):max(int((1-v1_)*im.shape[0])+2,int((1-v0_)*im.shape[0])),int(u0_*im.shape[1]):int(u1_*im.shape[1])]; hh=GS-12; ww=max(10,int(hh*min(2.6,(u1_-u0_)/(v1_-v0_)))); cB[RB-GS+6:RB-6,xo:xo+ww]=cv2.resize(q(_c),(ww,hh),interpolation=cv2.INTER_AREA); mm[RB-GS+6:RB-6,xo:xo+ww]=cv2.resize(q(_m),(ww,hh),interpolation=cv2.INTER_AREA); PX[kn]=[round((xo+1)/RB,5),round(7/RB,5),round((xo+ww-1)/RB,5),round((GS-7)/RB,5)]; xo+=ww+6
# ---- 頭（下面留一條放手套的圖）
RH=1024; GP=96; hn=near(th_,HN_,hv); m2,f2,uv2=atlas(hv,hf,hn,RH,4); v2,n2=hv[m2],hn[m2]; n2/=np.linalg.norm(n2,axis=1,keepdims=True); uvh=uv2*np.array([1.,(RH-GP)/RH]); im2,mk2,X2,_=bake(v2,f2,n2,uvh,PH,th_,HV,RH,RH,hc_,hk); cH=grow(im2,mk2); cH[RH-GP+6:]=0
gl=cv2.imread(H+'b24f.webp',-1)[...,:3].astype(np.float32); u0,u1,a0,a1=.8040,.8757,.4285,.5002; g=gl[int((1-a1)*2048):int((1-a0)*2048),int(u0*2048):int(u1*2048)]; g=cv2.resize(g,(GP-8,GP-8),interpolation=cv2.INTER_AREA); gg=g.mean(2); gg=gg/gg.mean(); cH[RH-GP+6:RH-2,2:GP-6]=np.clip(np.array(LN.GLOVE[::-1],np.float32)*(1+(gg[...,None]-1)*1.5),0,255); cH[RH-GP+6:,GP-6:]=cH[RH-GP+6:RH-2,2:GP-6].mean((0,1))
# ---- 手：b24 的手換大小、換手套
sk=P24['skin']; hb=np.array([BN[i][:2] in('ha','th','in','mi','ri','li','tw') for i in sk['si'][np.arange(len(sk['V'])),sk['sw'].argmax(1)]]); kf=sk['F'][hb[sk['F']].all(1)]; u,inv=np.unique(kf,return_inverse=True); kf=inv.reshape(-1,3); kv=pose(sk['V'][u],sk['si'][u],sk['sw'][u]); kN=np.zeros((len(u),3)); 
for j in range(4): i=sk['si'][u][:,j]; kN+=sk['sw'][u][:,j:j+1]*np.einsum('nij,nj->ni',R1[i],np.einsum('nji,nj->ni',R0[i],sk['N'][u]))
kN/=np.linalg.norm(kN,axis=1,keepdims=True); ku=sk['uv'][u]; gu=(ku[:,0]-u0)/(u1-u0); gv=(ku[:,1]-a0)/(a1-a0); kuv=np.stack([(3+gu*(GP-10))/RH,(RH-GP+7+(1-gv)*(GP-10))/RH],-1)
# ---- 權重：從 b24 拿
A=[];I=[];Q=[]
for k in('cloth','skin','face','hair'): q=P24[k]; A.append(pose(q['V'],q['si'],q['sw'])); I.append(q['si']); Q.append(q['sw'])
A=np.concatenate(A); I=np.concatenate(I); Q=np.concatenate(Q); D=np.zeros((len(A),nb)); [np.add.at(D,(np.arange(len(A)),I[:,j]),Q[:,j]) for j in range(4)]; tr=cKDTree(A); wv=W(bv); d,i=tr.query(wv,k=8); w=1/(d+.004)**2; WT=(D[i]*w[...,None]).sum(1)/w.sum(1)[:,None]; print('離舊主角平均 %.3f 最大 %.3f 公尺'%(d[:,0].mean(),d[:,0].max()))
arm=[[n for n in BN if n[-1]==s and n[:2] in('ua','la','ha','el','tw','th','in','mi','ri','li') and n!='ul'] for s in 'LR']; L_=lap(bf,len(bv))
# 手臂和身體不可以混到：離手臂中線太遠 ➜ 不跟著手臂；離身體中線遠又靠手臂 ➜ 只跟手臂
def segd(P,a,b): d=b-a; t=np.clip(((P-a)@d)/(d@d),0,1); return np.linalg.norm(P-a-t[:,None]*d,axis=1),t
for s_,sg in(('L',1),('R',-1)):
    d1,t1=segd(bv,J['ua'+s_],J['la'+s_]); d2,t2=segd(bv,J['la'+s_],J['ha'+s_]); dd=np.minimum(d1,d2); ai=[ix(n) for n in arm['LR'.index(s_)]]; rr=LN.ARMR if hasattr(LN,'ARMR') else 34.; keep=1-ss(rr,rr*1.35,dd); WT[:,ai]*=keep[:,None]
WT/=np.maximum(WT.sum(1,keepdims=True),1e-6)
for _ in range(int(getattr(LN,'WS',6))): WT=WT-.5*(L_@WT)
WT=np.maximum(WT,0)
def top4(M):
    i=np.argsort(-M,1)[:,:4]; w=np.take_along_axis(M,i,1); w=w/np.maximum(w.sum(1,keepdims=True),1e-9); q=np.round(w*255).astype(int); q[:,0]+=255-q.sum(1); i[q==0]=0; return i.astype(np.uint8),np.clip(q,0,255).astype(np.uint8)
bi,bw=top4(WT); hd,nk,uc=ix('head'),ix('neck'),ix('uchest'); HW=np.zeros((len(hv),nb)); y=hv[:,1]; jaw=LN.FACE['bot']-4; inn=np.hypot(hv[:,0]-LN.NECK['c'][0],hv[:,2]-LN.NECK['c'][1])<LN.NECK['r']+3; a=np.where(inn,ss(jaw-6,jaw+12,y),0); HW[:,hd]=1-a; HW[:,nk]=a
PE=None; EB=[]
if hasattr(LN,'PONY'):   # 馬尾：p1～p5
    z_=LN.PONY; pts=W(np.array(z_['p'],float)); q0=ix('head'); prev=q0; base=T1[q0]
    for j in range(5): o=pts[j]-(pts[j-1] if j else base); bones.append(['p%d'%(j+1),prev]+[round(float(v),5) for v in o]+[0,0,0,1.]); prev=len(bones)-1
    HW=np.hstack([HW,np.zeros((len(hv),5))]); wp=W(hv); sel=(np.arange(len(hv))>=n1h)*ss(14.,40.,np.linalg.norm(hv-np.array(z_['p'][0],float),axis=1)); dist=np.stack([segd(wp,pts[j],pts[j+1] if j<4 else pts[j]+(pts[j]-pts[j-1])*.8)[0] for j in range(5)],1); wg=1/(dist+.004)**3; wg/=wg.sum(1,keepdims=True); HW*=(1-sel)[:,None]; HW[:,nb:]=wg*sel[:,None]; PE=[round(float(v),4) for v in (pts[4]+(pts[4]-pts[3])*.8)]
hi,hw=top4(HW)
# ---- 寫檔
parts=[];blob=b''
def part(k,V,uv,N,si,sw,F,ax=0):
    global blob; lo=V.min(0)-1e-5; sz=V.max(0)-lo+1e-5; u=np.round((V-lo)/sz*65535).astype('<u2'); n=len(V); b=u.tobytes()+np.round(np.clip(np.stack([uv[:,0],1-uv[:,1]],-1),0,1)*65535).astype('<u2').tobytes()+np.hstack([np.round(N*127).astype('i1'),np.zeros((n,1),'i1')]).tobytes()+si.astype('u1').tobytes()+sw.astype('u1').tobytes()+(np.ones((n,2),'u1')*np.array([ax,0],'u1')).tobytes()+F.astype('<u2').tobytes(); b+=b'\0'*((-len(b))%4); parts.append(dict(k=k,n=n,t=len(F),lo=[round(float(v),6) for v in lo],sz=[round(float(v),6) for v in sz],o=len(blob))); blob+=b
fl=lambda N:N*np.array([1,-1,1.]); rev=lambda F:F[:,::-1]
part('cloth',W(v_),uvb,fl(n_),bi[m_],bw[m_],rev(f_)); part('skin',kv,kuv,kN,sk['si'][u],np.round(sk['sw'][u]*255),kf); part('face',W(v2),uvh,fl(n2),hi[m2],hw[m2],rev(f2),ax=int(255*getattr(LN,'FX',.35)))
for k in('faceA','hair'): part(k,np.zeros((3,3))+T1[0],np.zeros((3,2)),np.tile([0,0,1.],(3,1)),np.zeros((3,4)),np.tile([255,0,0,0],(3,1)),np.array([[0,1,2]]))
hdr=dict(bones=bones,parts=parts,mo=0,tail=None,wing=h24['wing'],px=PX,K=K,Y0=LN.SOLE,br=LN.BR,soft=1); 
if PE: hdr['pe']=PE
js=json.dumps(hdr,separators=(',',':')).encode(); js+=b' '*((-(4+len(js)))%4); os.makedirs(OUT,exist_ok=True); open(OUT+code+'r.bin','wb').write(struct.pack('<I',len(js))+js+blob)
w=lambda n,im,q:cv2.imwrite(OUT+code+n+'.webp',np.clip(im,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q]); w('c',cB,86); w('f',cH,88); w('m',cv2.resize(mm[...,::-1]*255,(512,512),interpolation=cv2.INTER_AREA),80); w('n',np.full((16,16,3),(255,128,128),np.uint8),90)
print({n:os.path.getsize(OUT+code+n)//1024 for n in('r.bin','c.webp','f.webp','m.webp','n.webp')},'KB  %.0fs'%(time.time()-t0)); np.savez(S+who+'_rig.npz',J=np.array(list(J.values())),names=list(J))
