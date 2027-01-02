import cv2,numpy as np,sys
S=__import__('os').environ.get('HR','./'); who=sys.argv[1]; a=cv2.imread(S+who+'_head.jpg'); h=a.shape[0]//2; w=a.shape[1]//8; L=[int(v) for v in (sys.argv[2] if len(sys.argv)>2 else '0,1,2,3,7').split(',')]
b=np.vstack([np.hstack([cv2.resize(a[y0:y0+390,w*i:w*i+w],None,fx=1.15,fy=1.15,interpolation=cv2.INTER_CUBIC) for i in L]) for y0 in (0,h)]); cv2.imwrite(S+'hz.jpg',b,[1,88]); print(b.shape)
