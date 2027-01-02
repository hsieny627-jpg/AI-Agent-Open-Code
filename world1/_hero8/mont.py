import cv2,numpy as np,sys,glob
d,out,cols,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); ids=sys.argv[5].split(','); r=[]
for i in ids: x=cv2.imread(d+i+'.png'); h=x.shape[0]; W=x.shape[1]; k=min(W,h); x=x[:, (W-min(W,int(h*1.0)))//2:(W+min(W,int(h*1.0)))//2]; r.append(cv2.resize(x,(w,int(w*x.shape[0]/x.shape[1])),interpolation=cv2.INTER_AREA))
while len(r)%cols: r.append(np.zeros_like(r[0]))
cv2.imwrite(out,np.vstack([np.hstack(r[i:i+cols]) for i in range(0,len(r),cols)]),[1,90]); print(x.shape)
