# python grid.py 角色 輸出 倍率 視角:x0,x1,y0,y1 … ：畫格子（單位 ＝ 舊程式的座標），用來量位置
import cv2,numpy as np,sys,os
S=os.path.dirname(os.path.abspath(__file__))+'/'; c,out,z=sys.argv[1],sys.argv[2],float(sys.argv[3]); OR=dict(F=(215,75),S=(885,75),B=(1355,75),Q=(215,75)); HO=dict(F=(327.5,75.),S=(885.,75.),B=(1470.,75.),Q=(327.5,75.)); L=[]; step=int(os.environ.get('STEP','20')); nogrid=os.environ.get('NOGRID')
for a in sys.argv[4:]:
    k,b=a.split(':'); x0,x1,y0,y1=map(float,b.split(',')); hd=k[0]=='h'; k=k[-1]; im=cv2.imread(S+c+('/h%s.png'%k if hd else '/%s24.png'%k)); ox,oy=(HO if hd else OR)[k]; p=8 if hd else 2
    w,h=int((x1-x0)*z),int((y1-y0)*z); X,Y=np.meshgrid(((x0+(np.arange(w)+.5)/z-ox)*p-.5).astype(np.float32),((y0+(np.arange(h)+.5)/z-oy)*p-.5).astype(np.float32)); r=cv2.remap(cv2.GaussianBlur(im,(0,0),p/z*.45) if p>z*1.3 else im,X,Y,cv2.INTER_LINEAR if p>=z else cv2.INTER_CUBIC)
    if not nogrid:
        for x in range(int(np.ceil(x0/step)*step),int(x1)+1,step):
            q=int((x-x0)*z); cv2.line(r,(q,0),(q,h),(0,0,255) if x%(step*5)==0 else (120,160,255),1)
            if x%(step*2)==0: cv2.putText(r,str(x),(q+1,10),0,.38,(0,0,200),1,cv2.LINE_AA)
        for y in range(int(np.ceil(y0/step)*step),int(y1)+1,step):
            q=int((y-y0)*z); cv2.line(r,(0,q),(w,q),(0,0,255) if y%(step*5)==0 else (120,160,255),1); cv2.putText(r,str(y),(1,q-1),0,.38,(200,0,0),1,cv2.LINE_AA)
    L.append(r)
h=max(r.shape[0] for r in L); L=[cv2.copyMakeBorder(r,0,h-r.shape[0],0,4,cv2.BORDER_CONSTANT,value=(255,255,255)) for r in L]; o=np.concatenate(L,1); cv2.imwrite(S+out,o,[1,88]); print(o.shape)
