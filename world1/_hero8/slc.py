from fit import *
import sys
who=sys.argv[1]; z=np.load(S+who+'_body.npz'); V,F=z['V'],z['F']; ys=[float(v) for v in sys.argv[2].split(',')]; R=[]
for y in ys:
    im=np.full((300,420,3),60,np.uint8); a=V[F]; s=(a[:,:,1].min(1)<y)&(a[:,:,1].max(1)>=y); 
    for t in a[s]:
        p=[]
        for i,j in((0,1),(1,2),(2,0)):
            q=(t[i,1]-y)*(t[j,1]-y)
            if q<0: k=(y-t[i,1])/(t[j,1]-t[i,1]); p.append(t[i]+(t[j]-t[i])*k)
        if len(p)==2: cv2.line(im,(int(210+p[0][0]),int(150-p[0][2])),(int(210+p[1][0]),int(150-p[1][2])),(255,255,255),1)
    cv2.putText(im,'y=%d'%y,(5,15),0,.45,(0,255,255),1); R.append(im)
while len(R)%4: R.append(R[0]*0)
cv2.imwrite(S+'slc.jpg',np.vstack([np.hstack(R[i:i+4]) for i in range(0,len(R),4)]),[1,90])
