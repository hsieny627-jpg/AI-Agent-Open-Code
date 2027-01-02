# 劍換顏色：把藍色的地方（刀刃、寶石、能量）換成別的顏色，金色、黑色、木頭不動
import cv2,numpy as np,sys
H=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../h/'); O=sys.argv[1]
def lab(c): return cv2.cvtColor(np.float32([[c]])/255,cv2.COLOR_BGR2LAB)[0,0]
JOB={ # 新名字:(原本的圖, 目標色相（度，OpenCV 0–360）, 飽和度倍數, 亮度倍數)
 'sw24_r':('sw24',6,1.25,1.0),'sw24_g':('sw24',150,1.05,.98),'sw25_y':('sw25',42,1.55,1.02),'sw25_p':('sw25',318,1.30,1.0),'sw25_v':('sw25',268,1.25,1.0)}
for k,(s,h,sm,vm) in JOB.items():
    a=cv2.imread(H+s+'c.webp',-1); al=a[...,3:] if a.shape[2]==4 else None; x=a[...,:3].astype(np.float32)/255
    q=cv2.cvtColor(x,cv2.COLOR_BGR2HSV); hh,ss,vv=q[...,0],q[...,1],q[...,2]
    w=np.clip((ss-.05)/.07,0,1)*np.clip((hh-165)/18,0,1)*np.clip((262-hh)/22,0,1)          # 藍色、青色
    d=np.clip((hh-205)/40,-1,1)*12                                                          # 保留一點深淺的色相變化
    q2=q.copy(); q2[...,0]=(h+d)%360; q2[...,1]=np.clip(ss*sm,0,1); q2[...,2]=np.clip(vv*vm,0,1); y=cv2.cvtColor(q2,cv2.COLOR_HSV2BGR)
    if s=='sw25':                                                                            # 細劍：整片劍身一樣的顏色（用「會發光的地方」那一層當範圍），不要一塊一塊的
        mm=cv2.imread(H+s+'m.webp',-1)[...,:3].astype(np.float32)/255; e=cv2.GaussianBlur(np.clip((mm[...,0]-.25)/.2,0,1),(0,0),1.1); L=(x@np.float32([.114,.587,.299])); L2=np.clip((L-.25)/.70,0,1)
        t=np.float32(cv2.cvtColor(np.float32([[[h,.92,.78]]]),cv2.COLOR_HSV2BGR)[0,0]); li=np.float32(cv2.cvtColor(np.float32([[[h,.16,1.]]]),cv2.COLOR_HSV2BGR)[0,0]); g=np.clip((L2-.35)/.65,0,1)[...,None]**1.5; z=(t*(.35+.65*np.clip(L2/.75,0,1))[...,None])*(1-g)+li*g
        bl=np.zeros_like(L); bl[:int(.845*L.shape[0]),:int(.222*L.shape[1])]=1; y=np.where((bl>0)[...,None],z,y); w=np.where(bl>0,e,w)
    o=x*(1-w[...,None])+y*w[...,None]; o=(np.clip(o,0,1)*255+.5).astype(np.uint8); o=o if al is None else np.dstack([o,al])
    cv2.imwrite(O+k+'c.webp',o,[cv2.IMWRITE_WEBP_QUALITY,88]); m=cv2.imread(H+s+'m.webp',-1); print(k,o.shape)
r=[cv2.resize(cv2.imread(O+k+'c.webp',-1)[...,:3],(400,800)) for k in JOB]; cv2.imwrite(O+'sw_all.jpg',np.hstack(r),[1,88])
