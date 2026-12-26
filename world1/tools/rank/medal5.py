# 第五階 蒼穹戰將 的勳章（老師 2026-12-27 訊息 89：獅頭不喜歡 ➜ 換成別的盾牌）：49E 拿掉獅子和皇冠（皇冠只有戰神有）➜ 放上老師 48 號圖的白鷹雙翼盾 ➜ world1/rk/b4.webp
# 用法：先 python medal5.py 1，再 python medal5.py 2 輸出.webp；老師的原圖、去背模型（BiRefNet lite，MIT）、補圖模型（LaMa，Apache-2.0）在暫存區，不在 repo ➜ 路徑 S 要改
import sys
if sys.argv[1] == '1':
    import sys; S='/tmp/claude-0/s/371507992290/scratchpad/'; sys.path.insert(0,S+'deco'); sys.path.insert(0,'/home/user/AI-Agent-Open-Code/world1/tools')
    import os; os.environ['W1ENV']=S+'env'
    import numpy as np, cv2
    from PIL import Image, ImageFilter
    from scipy import ndimage as nd
    import cut_lo as C
    import paint_seg as P
    # 1 獅子和皇冠拿掉
    a=np.asarray(Image.open(S+'new77/49e.jpg').convert('RGB')).copy(); m=np.zeros((1024,1024),np.uint8)
    cv2.ellipse(m,(513,560),(186,222),0,0,360,1,-1); cv2.rectangle(m,(415,250),(608,430),1,-1); m=cv2.dilate(m,np.ones((9,9),np.uint8))
    b=P.lama(a.astype(np.float32)/255.,m.astype(np.float32)); b=np.clip(np.asarray(b),0,1); b=(b*255 if b.max()<=1.01 else b).astype(np.uint8); print(b.shape,b.max())
    k=cv2.GaussianBlur(m.astype(np.float32),(0,0),4)[...,None]; base=(a*(1-k)+b*k).astype(np.uint8); Image.fromarray(base).save(S+'rk3/med/base.png')
    # 2 白鷹盾牌
    e=np.asarray(Image.open(S+'rk3/med/eag.png').convert('RGB')); al=C.alpha(e); al=np.clip((al-.15)/.75,0,1); F=C.fg(e,al,30); lb,n=nd.label(al>.3); z=nd.sum(al>.3,lb,range(1,n+1)); al=al*(cv2.dilate((lb==1+int(np.argmax(z))).astype(np.uint8),np.ones((7,7)))>0)
    ys,xs=np.where(al>.2); y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max(); E=Image.fromarray(np.dstack([F,(al*255).astype(np.uint8)]),'RGBA').crop((x0,y0,x1,y1)); print('鷹',E.size); E.save(S+'rk3/med/eag_c.png')

else:
    import sys; S='/tmp/claude-0/s/371507992290/scratchpad/'; sys.path.insert(0,S+'deco')
    import numpy as np, cv2
    from PIL import Image, ImageFilter
    import cut_lo as C
    from scipy import ndimage
    b=np.asarray(Image.open(S+'rk3/med/base.png').convert('RGB')); E=Image.open(S+'rk3/med/eag_c.png')
    al=np.clip((C.alpha(np.asarray(Image.open(S+'new77/49e.jpg').convert('RGB')))-.18)/.70,0,1); F=C.fg(b,al,30)
    G=Image.fromarray(np.dstack([F,(al*255).astype(np.uint8)]),'RGBA')
    H=600; e=E.resize((round(E.width*H/E.height),H),Image.LANCZOS); x=512-e.width//2; y=545-H//2
    # 顏色暖一點（跟金色勳章是一家的），下面有影子
    q=np.asarray(e).astype(np.float32); rgb=q[...,:3]/255.; l=rgb@np.array([.3,.59,.11]); sat=rgb.max(-1)-rgb.min(-1); blue=np.clip((rgb[...,2]-rgb[...,0])*4,0,1)[...,None]
    warm=np.clip(np.stack([l*1.10+.02,l*.97,l*.72],-1),0,1); rgb=rgb*blue+(rgb*.52+warm*.48)*(1-blue); q[...,:3]=np.clip(rgb,0,1)*255; e=Image.fromarray(q.astype(np.uint8),'RGBA')
    sh=Image.new('L',G.size,0); sh.paste(e.getchannel('A'),(x,y+10)); sh=sh.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(12)); ga=np.asarray(G).astype(np.float32); ga[...,:3]*=1-.62*(np.asarray(sh)[...,None]/255.); G=Image.fromarray(ga.astype(np.uint8),'RGBA'); G.alpha_composite(e,(x,max(0,y)))
    A=np.asarray(G.getchannel('A')); ys,xs=np.where(A>25); I=G.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); print(I.size)
    M=496; f=M/max(I.size); I=I.resize((round(I.width*f),round(I.height*f)),Image.LANCZOS)
    P=Image.new('RGBA',(512,512),(0,0,0,0)); P.paste(I,((512-I.width)//2,(512-I.height)//2)); A=P.getchannel('A'); O=A.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.1)); K=Image.new('RGBA',(512,512),(10,14,34,255)); K.putalpha(O.point(lambda v:int(v*.80))); W=K; W.alpha_composite(P); W.save(sys.argv[2],quality=88,method=6,alpha_quality=92)

