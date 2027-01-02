# 小圖 ➜ 放大變清楚（Swin2SR，Apache 2.0）：顏色照原圖（只拿細節）、邊邊乾淨、混一點原圖的質感
import onnxruntime as ort,numpy as np,cv2,sys,time,os
from scipy.ndimage import distance_transform_edt as edt
S=__import__('os').environ.get('HR','./'); who=sys.argv[1]; R=float(sys.argv[3]); o=ort.SessionOptions(); o.intra_op_num_threads=4; s=ort.InferenceSession(S+'sr/m.onnx',o,providers=['CPUExecutionProvider']); n=s.get_inputs()[0].name; t=time.time()
def up(x):
    h,w=x.shape[:2]; H,W=-(-h//8)*8+8,-(-w//8)*8+8; y=cv2.copyMakeBorder(x,0,H-h,0,W-w,cv2.BORDER_REPLICATE); r=s.run(None,{n:(y[...,::-1].astype(np.float32)/255).transpose(2,0,1)[None].copy()})[0][0]; return np.clip(r.transpose(1,2,0)[:h*4,:w*4,::-1]*255,0,255)
def fill(c,al):   # 透明的地方用旁邊的顏色慢慢補出去（平滑，不會一塊一塊）
    m=(al>235).astype(np.float32); c=c.astype(np.float32); a=c*m[...,None]; w=m.copy(); out=c.copy(); done=m>0
    for r in(1,1.5,2.5,4,7,12,25,60):
        A=cv2.GaussianBlur(a,(0,0),r); B=cv2.GaussianBlur(w,(0,0),r); g=(~done)&(B>.06); out[g]=A[g]/B[g][:,None]; done|=g
    return out
os.makedirs(S+'v4',exist_ok=True)
for i in map(int,sys.argv[2].split(',')):
    a=cv2.imread(S+'v0/%s%d.png'%(who,i),-1); al=a[...,3]; c=np.clip(fill(a[...,:3],al),0,255).astype(np.uint8); u=up(c); b=cv2.resize(c.astype(np.float32),None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC); u=u+cv2.GaussianBlur(b-u,(0,0),10.); u=u*.74+b*.26
    A=cv2.resize(al.astype(np.float32),None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC); A=cv2.GaussianBlur(A,(0,0),1.6); A=np.clip((A-127.5)*2.2+127.5,0,255); o=np.dstack([np.clip(u,0,255),A]); h,w=a.shape[:2]; o=cv2.resize(o,(int(round(w*R)),int(round(h*R))),interpolation=cv2.INTER_AREA); cv2.imwrite(S+'v4/%s%d.png'%(who,i),np.clip(o,0,255).astype(np.uint8)); print(i,o.shape,'%.0fs'%(time.time()-t),flush=True)
