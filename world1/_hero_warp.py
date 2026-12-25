# 新的四面圖 ➜ 舊程式的座標（高 1081、頭頂 82）：F24 S24 B24 Q24（一個單位 2 像素）、hF hS hB（8 像素）
import cv2,numpy as np,json,sys,os
S=os.path.dirname(os.path.abspath(__file__)); O=json.load(open(S+'/org.json')); c=sys.argv[1]; out=S+'/'+c; os.makedirs(out,exist_ok=True)
CFG=json.load(open(S+'/cfg_%s.json'%c))   # {'s':比例,'F':[圖的中心x, 地板y],'S':..,'B':..,'Q':..}
s=CFG['s']; CX=dict(F=429.5,S=985.,B=1573.,Q=430.); OR=dict(F=(215,75),S=(885,75),B=(1355,75),Q=(215,75)); WH=dict(F=(430,1020),S=(200,1020),B=(436,1020),Q=(430,1020)); HO=dict(F=(327.5,75.),S=(885.,75.),B=(1470.,75.),Q=(327.5,75.)); HW=(205,190); HWS=(200,190)
for k in 'FSBQ':
    f=S+'/x4/%s%s.png'%(c,k)
    if not os.path.exists(f): continue
    im=cv2.imread(f); x0,y0,x1,y1=O[c+k]; cx,fy=CFG[k]
    def mk(o,w,h,z,bl,hd=0):
        X=(np.arange(int(w*z))+.5)/z+o[0]; Y=(np.arange(int(h*z))+.5)/z+o[1]; X,Y=np.meshgrid(X,Y); sx=(X-CX[k])/s+cx; Y=184.+(Y-185.)*CFG.get('SV',.938) if hd and k=='S' else Y; sy=(Y-1081.)/s+fy; mx=((sx-x0)*4-.5).astype(np.float32); my=((sy-y0)*4-.5).astype(np.float32); a=cv2.GaussianBlur(im,(0,0),bl) if bl else im; return cv2.remap(a,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    cv2.imwrite(out+'/%s24.png'%k,mk(OR[k],*WH[k],2,1.05)); cv2.imwrite(out+'/h%s.png'%k,mk(HO[k],*(HWS if k=='S' else HW),8,0,1)); print(k,'ok')
