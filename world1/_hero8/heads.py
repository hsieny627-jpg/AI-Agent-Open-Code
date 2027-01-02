import cv2,numpy as np,sys
S=__import__('os').environ.get('HR','./'); r=[]
for n in sys.argv[1:]:
    a=cv2.imread(S+'v/%s.png'%n,-1); al=a[...,3:]/255.; im=(a[...,:3]*al+np.array([92,62,40])*(1-al)).astype(np.uint8); ys,xs=np.where(a[30:120,:,3]>128); cx=int(xs.mean()); im=im[20:190,max(0,cx-85):cx+85]; r.append(cv2.resize(im,(500,500),interpolation=cv2.INTER_CUBIC))
cv2.imwrite(S+'crop.jpg',np.vstack([np.hstack(r[i:i+4]) for i in range(0,len(r),4)]),[1,92])
