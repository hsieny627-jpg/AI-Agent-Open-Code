# 老師的 7 個勳章（49A～49G，老師 2026-12-26 訊息 77）➜ world1/rk/b0～b6.webp（512，去背，不加光暈；光由網頁加）
# 用法：python medal.py 輸出資料夾；老師的原圖和去背模型（BiRefNet lite，MIT）在暫存區，不在 repo ➜ 路徑 S 要改
import sys; sys.path.insert(0,'/tmp/claude-0/s/371507992290/scratchpad/deco')
import numpy as np, cv2
from PIL import Image, ImageFilter
import cut_lo as C
S='/tmp/claude-0/s/371507992290/scratchpad/'; OUT=sys.argv[1]
def edge(al):   # 收一點邊，去掉灰色的邊緣
    return np.clip((al-.18)/.70,0,1)
R=[]
for i,k in enumerate('abcdefg'):
    a=np.asarray(Image.open(S+'new77/49%s.jpg'%k).convert('RGB')); al=edge(C.alpha(a)); F=C.fg(a,al,30); lb,n=__import__('scipy.ndimage',fromlist=['x']).label(al>.3)
    from scipy import ndimage
    z=ndimage.sum(al>.3,lb,range(1,n+1)); big=np.isin(lb,1+np.where(z>120)[0]); al=al*np.clip(cv2.GaussianBlur(cv2.dilate(big.astype(np.uint8),np.ones((9,9))).astype(np.float32),(0,0),1.5),0,1)
    ys,xs=np.where(al>.1); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; I=Image.fromarray(np.dstack([F,(al*255).astype(np.uint8)]),'RGBA').crop((x0,y0,x1,y1)); R.append((I,x1-x0,y1-y0)); print(k,(x1-x0,y1-y0),'塊',int((z>120).sum()))
M=496
for i,(I,w,h) in enumerate(R):
    f=M/max(w,h); I=I.resize((round(w*f),round(h*f)),Image.LANCZOS); W=Image.new('RGBA',(512,512),(0,0,0,0))
    # 很細的深色外框：貼在淺色背景也看得清楚
    P=Image.new('RGBA',(512,512),(0,0,0,0)); P.paste(I,((512-I.width)//2,(512-I.height)//2)); A=P.getchannel('A'); O=A.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.1)); K=Image.new('RGBA',(512,512),(10,14,34,255)); K.putalpha(O.point(lambda v:int(v*.80))); W=K; W.alpha_composite(P); W.save(OUT+'/b%d.webp'%i,quality=88,method=6,alpha_quality=92)
