# 每一樣寶物先放大 4 倍（Real-ESRGAN 動畫），存 o4/名字.png
import sys, os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, cv2, paint_style as PS
R=os.environ['W1S']+'/new52/'; O=os.environ['W1S']+'/tre/o4/'; os.makedirs(O,exist_ok=True)
s=2360/1770
L={'time0':('p58',135,160,140),'time1':('p60',135,160,140),'star0':('p58',377,155,140),'star1':('p60',377,158,140),'shoe0':('p58',592,568,152),'shoe1':('p60',592,568,152),'crown0':('p58',857,160,140),'crown1':('p60',876,575,146),'shd0':('p58',1099,157,124),'shd1':('p60',1106,575,132),'heart0':('p58',1340,155,140),'heart1':('p60',1339,155,140),'lamp0':('p58',1555,570,165),'lamp1':('p60',1555,570,165)}
B={k:(f,x*s+40,y*(1030/772)+300,w*s) for k,(f,x,y,w) in L.items()}; B.update({'egg0':('p58',2482,508,170),'egg1':('p60',2482,508,170),'egg2':('p60',2482,1062,170)})
def run(z):
    if 'u' not in PS._S: PS.up(np.zeros((8,8,3),np.float32),8,4)
    u=PS._S['u']; return u.run(None,{u.get_inputs()[0].name:z.transpose(2,0,1)[None]})[0][0].transpose(1,2,0)
T=190; P=12
for k,(f,cx,cy,hw) in B.items():
    if os.path.exists(O+k+'.png'): continue
    a=cv2.imread(R+f+'.jpg')[...,::-1].astype(np.float32)/255; n=int(2*hw); x0,y0=int(cx-hw),int(cy-hw); H,W=a.shape[:2]
    X=np.clip(np.arange(x0-P,x0+n+P),0,W-1); Y=np.clip(np.arange(y0-P,y0+n+P),0,H-1); q=np.ascontiguousarray(a[Y][:,X]); M=np.zeros((n*4,n*4,3),np.float32)
    for y in range(0,n,T):
        for x in range(0,n,T):
            y1,x1=min(n,y+T),min(n,x+T); r=run(q[y:y1+2*P,x:x1+2*P])[P*4:(y1-y+P)*4,P*4:(x1-x+P)*4]; M[y*4:y1*4,x*4:x1*4]=r
    cv2.imwrite(O+k+'.png',(np.clip(M,0,1)[...,::-1]*255+.5).astype(np.uint8)); print(k,n,flush=True)
