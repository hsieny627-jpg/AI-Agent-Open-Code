# 三張照片（黑底、白底、黑底＋光暈）➜ 一張透明背景的圖；卡片、轉一圈的連續圖、頭像
import cv2,numpy as np,sys,os,json
S=__import__('os').environ.get('HR','./'); O=sys.argv[1]; os.makedirs(O,exist_ok=True)
def rgba(b,sc):
    K=cv2.imread(b+'_k.png')[...,:3].astype(np.float32)/255; W=cv2.imread(b+'_w.png')[...,:3].astype(np.float32)/255; F=cv2.imread(b+'.png')[...,:3].astype(np.float32)/255
    d0=max(.5,float(np.percentile((W-K).mean(2),99.5))); a=1-np.clip((W-K).mean(2)/d0,0,1); a=np.clip((a-.03)/.94,0,1)
    F=np.clip(F-.004,0,1); g=F.max(2); al=np.clip(np.maximum(a,g),0,1); P=np.minimum(F,al[...,None])          # P ＝ 已經乘過透明度的顏色（發光的地方 ＝ 自己的亮度當透明度）
    h,w=al.shape; n=(int(w*sc),int(h*sc)); P=cv2.resize(P,n,interpolation=cv2.INTER_AREA); al=cv2.resize(al,n,interpolation=cv2.INTER_AREA); c=np.where(al[...,None]>.004,P/np.maximum(al[...,None],.004),0)
    return (np.dstack([np.clip(c,0,1),al])*255+.5).astype(np.uint8)
def box(q,t=10): ys,xs=np.where(q[...,3]>t); return xs.min(),xs.max()+1,ys.min(),ys.max()+1
L=['b26','b27','b30','b28','b29','b31']; info={}
if 'card' in sys.argv:
    for w in L:
        q=rgba(S+'shot/k/%s_0'%w,.5); q=q[:,::-1].copy() if w in('b26','b31') else q   # 左邊的人看右邊、右邊的人看左邊
        x0,x1,y0,y1=box(q,14); info[w]=[int(v) for v in(x0,x1,y0,y1)]; cv2.imwrite(O+w+'k.webp',q,[cv2.IMWRITE_WEBP_QUALITY,86]); print(w,q.shape,info[w],os.path.getsize(O+w+'k.webp')//1024,'KB')
if 'turn' in sys.argv:
    for w in L:
        fr=[]; i=0
        while os.path.exists(S+'shot/tn/%s_%d_w.png'%(w,i)): fr.append(rgba(S+'shot/tn/%s_%d'%(w,i),.5)); i+=1
        if len(fr)<36: print(w,'還沒有',len(fr)); continue
        fr=[np.pad(f,((0,0),((300-f.shape[1])//2,)*2,(0,0))) if f.shape[1]<300 else f for f in fr]; h,wd=fr[0].shape[:2]; sh=np.zeros((h*4,wd*9,4),np.uint8)
        for j,f in enumerate(fr): sh[(j//9)*h:(j//9+1)*h,(j%9)*wd:(j%9+1)*wd]=f
        cv2.imwrite(O+w+'t.webp',sh,[cv2.IMWRITE_WEBP_QUALITY,74]); print(w,sh.shape,os.path.getsize(O+w+'t.webp')//1024,'KB')
if 'face' in sys.argv:
    V={'b26':('boy7.png',0),'b27':('girl7.png',0),'b30':('boyg7.png',0),'b28':('boyr1.png',1),'b29':('girlr1.png',1),'b31':('girlp1.png',1)}
    BG={'b26':((120,60,16),(230,150,60)),'b27':((110,50,70),(245,190,215)),'b30':((50,80,14),(150,220,90)),'b28':((30,16,90),(70,90,245)),'b29':((20,40,90),(70,190,255)),'b31':((90,24,80),(230,120,250))}
    for w,(p,side) in V.items():
        a=cv2.imread(S+'v/'+p,-1).astype(np.float32); al=a[...,3]/255; ys=np.where(al.max(1)>.5)[0]; top=ys.min(); H=ys.max()-top; rows=al[top:top+int(H*.13)]; xs=np.where(rows.max(0)>.5)[0]; cx=(xs.min()+xs.max())/2; s=H*.225 if 'boy' in p else H*.235; x0=cx-s/2+(s*.0); y0=top-s*.07
        M=np.float32([[400/s,0,-x0*400/s],[0,400/s,-y0*400/s]]); pr=a[...,:3]*al[...,None]; c=cv2.warpAffine(pr,M,(400,400),flags=cv2.INTER_CUBIC); m=cv2.warpAffine(al,M,(400,400),flags=cv2.INTER_CUBIC); m=np.clip(m,0,1)
        yy,xx=np.mgrid[0:400,0:400].astype(np.float32); r=np.hypot(xx-200,yy-170)/300; th=np.arctan2(yy-190,xx-200); ray=(.5+.5*np.sin(th*14+.6))**2*np.clip(1.15-r,0,1)*.28; d,l=np.float32(BG[w][0]),np.float32(BG[w][1]); k=np.clip(1-r,0,1)[...,None]**1.1; bg=d*(1-k)+l*k+ray[...,None]*255*.55
        sh=c; 
        if w=='b29':                                                                        # 紅頭髮旁邊還有幾根灰紫色的頭髮 ➜ 一樣的紅色
            q=np.clip(sh/np.maximum(m[...,None],.02)/255,0,1).astype(np.float32); Lb=cv2.cvtColor(q,cv2.COLOR_BGR2LAB); yy2,xx2=np.mgrid[0:400,0:400]; w2=np.clip((Lb[...,1]-1.5)/3,0,1)*np.clip((3-Lb[...,2])/4,0,1)*np.clip((30-Lb[...,1])/8,0,1)*np.clip((Lb[...,0]-12)/10,0,1)*((xx2<84)|(xx2>232)|(yy2<165))*(yy2<300)
            w2=cv2.GaussianBlur(w2.astype(np.float32),(0,0),1.0)[...,None]; Lr=Lb.copy(); Lr[...,1]=np.clip(Lb[...,0]*.95,18,58); Lr[...,2]=np.clip(Lb[...,0]*.55,10,34); rr=np.clip(cv2.cvtColor(Lr,cv2.COLOR_LAB2BGR),0,1); sh=(q*(1-w2)+rr*w2)*m[...,None]*255
        bl=cv2.GaussianBlur(sh,(0,0),2.0); sh=np.clip(sh+(sh-bl)*.55,0,255)
        o=np.clip(bg*(1-m[...,None])+sh,0,255).astype(np.uint8); cv2.imwrite(O+w+'p.webp',o,[cv2.IMWRITE_WEBP_QUALITY,88]); print(w,os.path.getsize(O+w+'p.webp')//1024,'KB')
