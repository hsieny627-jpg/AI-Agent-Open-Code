# Poly Haven（CC0）的材質、天空 ➜ 網站用的 webp
# 用法：RAW=<raw> python tex.py tex 名字:大小[:新名字] …｜mdl 名字:大小[:新名字] …（模型的貼圖）｜sky 名字:寬[:新名字[:曝光]] …
import sys, os, glob, numpy as np, cv2
from PIL import Image
RAW=os.environ['RAW']; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','t')
def w(im,p,q): im.save(p,quality=q,method=6); print(os.path.basename(p),im.size,round(os.path.getsize(p)/1024),'KB')
def one(f,s,p,q): w(Image.open(f).convert('RGB').resize((s,s),Image.LANCZOS),p,q)
kind=sys.argv[1]
for a in sys.argv[2:]:
    x=a.split(':'); i=x[0]; s=int(x[1]); n=x[2] if len(x)>2 and x[2] else i
    if kind=='tex':
        one(f'{RAW}/{i}/c.jpg',s,f'{OUT}/{n}_c.webp',74); one(f'{RAW}/{i}/n.jpg',s,f'{OUT}/{n}_n.webp',80); one(f'{RAW}/{i}/m.jpg',s//2,f'{OUT}/{n}_m.webp',70)
    elif kind=='mdl':
        T=sorted(glob.glob(f'{RAW}/{i}/textures/*')); pre=x[3] if len(x)>3 else ''
        for k,pat,q in (('c','diff',78),('n','nor_gl',82),('m','arm',72)):
            f=[t for t in T if pat in t and pre in t]
            if f: one(f[0],s if k!='m' else s//2,f'{OUT}/{n}_{k}.webp',q)
            else: print('沒有',pat,[os.path.basename(t) for t in T])
    else:
        h=cv2.imread(f'{RAW}/{i}/h.hdr',cv2.IMREAD_UNCHANGED)[:,:,::-1].astype(np.float32); e=float(x[3]) if len(x)>3 else 1.0
        h=h*e/np.percentile(h.mean(2),70)*.35; h=h*(1+h/9)/(1+h); h=np.clip(h,0,1)**(1/2.2)
        im=Image.fromarray((h*255).astype(np.uint8)); w(im.resize((s,s//2),Image.LANCZOS),f'{OUT}/{n}.webp',80)
