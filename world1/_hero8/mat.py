# 去背（BiRefNet，MIT 授權）：整張圖每一格放大到 1024 再算
import numpy as np, cv2, onnxruntime as ort, sys
S=__import__('os').environ.get('HR','./')+'../'
so=ort.SessionOptions(); so.intra_op_num_threads=4; so.add_session_config_entry("session.use_mmap","1")
N=ort.InferenceSession(S+'tg/bl/model.onnx',so,providers=['CPUExecutionProvider']); inn=N.get_inputs()[0].name
ONLY=sys.argv[2] if len(sys.argv)>2 else ""
print(N.get_inputs()[0].shape)
for who in sys.argv[1:2]:
    im=cv2.imread(S+'hr/'+who+'.jpg'); H,W=im.shape[:2]; cw,ch=W/4,H/2; out=[]
    # 每一格：用粗略的人的位置，切出置中的正方形
    for i in ([int(x) for x in ONLY] if ONLY else range(8)):
        x0,y0=int(round((i%4)*cw)),int(round((i//4)*ch)); 
        if who=='girl': x0=[126,400,672,944][i%4]; cw=272
        y1=int(y0+ch); x1=int(min(W,x0+cw)); a=im[y0:y1,x0:x1]
        h,w=a.shape[:2]; n=max(h,w); p=np.zeros((n,n,3),np.uint8); ox=(n-w)//2; oy=(n-h)//2; p[:]=a[2,2]; p[oy:oy+h,ox:ox+w]=a
        # 旁邊補的地方用最近的顏色
        p[oy:oy+h,:ox]=a[:,:1]; p[oy:oy+h,ox+w:]=a[:,-1:]
        q=cv2.cvtColor(cv2.resize(p,(1024,1024),interpolation=cv2.INTER_CUBIC),cv2.COLOR_BGR2RGB).astype(np.float32)/255; q=(q-np.array([.485,.456,.406],np.float32))/np.array([.229,.224,.225],np.float32)
        o=N.run(None,{inn:q.transpose(2,0,1)[None].astype(np.float32)})[-1][0,0]; o=1/(1+np.exp(-o)) if o.min()<0 or o.max()>1 else o
        al=cv2.resize(o,(n,n),interpolation=cv2.INTER_AREA)[oy:oy+h,ox:ox+w]; ys,xs=np.where(al>.5); print(who,i,(w,h),'x',xs.min(),xs.max(),'y',ys.min(),ys.max(),flush=True)
        cv2.imwrite(S+'hr/v/%s%d.png'%(who,i),np.dstack([a,(np.clip(al,0,1)*255).astype(np.uint8)])); al=al[...,None]; out.append(a*al+np.array([200,60,200],np.float32)*(1-al))
    if not ONLY: cv2.imwrite(S+"hr/v/%s.jpg"%who,np.vstack([np.hstack(out[:4]),np.hstack(out[4:])]).astype(np.uint8),[1,88])
