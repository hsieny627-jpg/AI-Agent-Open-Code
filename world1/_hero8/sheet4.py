import cv2,numpy as np,sys
S=__import__('os').environ.get('HR','./')+'shot/'; W=int(sys.argv[2]) if len(sys.argv)>2 else 300
rows=[]
for d,ix in(('a',range(1,10)),('a',range(10,19)),('b',range(1,10)),('b',range(10,19))):
    r=[]
    for i in ix:
        im=cv2.imread(S+'%s/%d.png'%(d,i)); h,w=im.shape[:2]; t=min(h,w); im=im[(h-t)//2:(h-t)//2+t,(w-t)//2:(w-t)//2+t]; r.append(cv2.resize(im,(W,W),interpolation=cv2.INTER_AREA))
    rows.append(np.hstack(r))
cv2.imwrite(sys.argv[1],np.vstack(rows),[1,88]); print(rows[0].shape)
