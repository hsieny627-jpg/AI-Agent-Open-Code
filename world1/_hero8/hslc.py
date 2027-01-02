# 頭的水平切面，跟「橢圓」比一比
from fit import *
import sys
who=sys.argv[1]; z=np.load(S+who+'_head.npz'); V,F=z['V'],z['F']; nh=int(z['nh']) if 'nh' in z else len(V); ys=[float(v) for v in sys.argv[2].split(',')]; R=[]; C=Cams(who,2.); cm=np.load(S+who+'_hcam.npz')['cm']
for y in ys:
    im=np.full((400,400,3),60,np.uint8); a=V[F[(F<nh).all(1)]]; s=(a[:,:,1].min(1)<y)&(a[:,:,1].max(1)>=y); P=[]
    for t in a[s]:
        p=[]
        for i,j in((0,1),(1,2),(2,0)):
            q=(t[i,1]-y)*(t[j,1]-y)
            if q<0: k=(y-t[i,1])/(t[j,1]-t[i,1]); p.append(t[i]+(t[j]-t[i])*k)
        if len(p)==2: P.append(p); cv2.line(im,(int(200+2*p[0][0]),int(200-2*p[0][2])),(int(200+2*p[1][0]),int(200-2*p[1][2])),(255,255,255),1)
    P=np.array(P).reshape(-1,3); x0,x1,z0,z1=P[:,0].min(),P[:,0].max(),P[:,2].min(),P[:,2].max(); t=np.linspace(0,2*np.pi,200)
    for n,c in((2.,(0,200,0)),(2.4,(0,200,255))):
        ex=(x0+x1)/2+(x1-x0)/2*np.sign(np.cos(t))*np.abs(np.cos(t))**(2/n); ez=(z0+z1)/2+(z1-z0)/2*np.sign(np.sin(t))*np.abs(np.sin(t))**(2/n); cv2.polylines(im,[np.stack([200+2*ex,200-2*ez],-1).astype(np.int32)],True,c,1)
    cv2.putText(im,'y=%d x %.0f~%.0f z %.0f~%.0f'%(y,x0,x1,z0,z1),(5,15),0,.45,(0,255,255),1); R.append(im)
while len(R)%4: R.append(R[0]*0)
cv2.imwrite(S+'hslc.jpg',np.vstack([np.hstack(R[i:i+4]) for i in range(0,len(R),4)]),[1,90])
