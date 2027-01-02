# 紅髮女戰士：臉上有一小塊灰紫色（頭髮的影子，原本是淡紫色頭髮）➜ 換成暖的膚色影子；眼睛、頭髮、衣服不動
import cv2,numpy as np,sys
f=sys.argv[1]; a=cv2.imread(f,-1); x=a[...,:3].astype(np.float32)/255; L=cv2.cvtColor(x,cv2.COLOR_BGR2LAB); l,A,B=L[...,0],L[...,1],L[...,2]
w=np.clip((l-38)/8,0,1)*np.clip((88-l)/6,0,1)*np.clip((A-3)/3,0,1)*np.clip((26-A)/5,0,1)*np.clip((A*.75-B)/4,0,1)*np.clip((B+9)/4,0,1); w=cv2.GaussianBlur(w,(0,0),1.2)
B2=np.maximum(B,A*.95); o=np.dstack([l,A,B*(1-w)+B2*w]); y=np.clip(cv2.cvtColor(o,cv2.COLOR_LAB2BGR),0,1); b=(y*255+.5).astype(np.uint8); print('改了',round(float((w>.3).mean()*100),2),'%')
if a.shape[2]==4: b=np.dstack([b,a[...,3:]])
if len(sys.argv)>2: cv2.imwrite(sys.argv[2],np.hstack([cv2.resize(a[...,:3],(700,700)),cv2.resize(b[...,:3],(700,700)),cv2.resize(cv2.cvtColor((w*255).astype(np.uint8),cv2.COLOR_GRAY2BGR),(700,700))]))
else: cv2.imwrite(f,b,[cv2.IMWRITE_WEBP_QUALITY,90])
