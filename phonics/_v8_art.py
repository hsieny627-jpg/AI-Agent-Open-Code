# 母音家族 25 題 次第闖關的舞台圖（都是老師給的圖縮小：world1 的風景、寶物、特效）。python -I phonics/_v8_art.py
from PIL import Image
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; W=R+'world1/'; O=R+'phonics/v8/'
def sv(im,n,q=74): im.save(O+n+'.webp',quality=q,method=6); print(n,im.size,os.path.getsize(O+n+'.webp')//1024,'KB')
for n,s in dict(card='16',star='10',egg='05',race='01',rune='07',gift='12',guard='15',isle='08').items():
    a=Image.open(W+'ft/st%s.webp'%s).convert('RGB'); sv(a.resize((1280,549),Image.LANCZOS),'bg_'+n,70)
sv(Image.open(W+'ft/brs.webp').convert('RGB').resize((1024,1024),Image.LANCZOS),'brs',68)
sv(Image.open(W+'ft/cir.webp').convert('RGB').resize((1024,512),Image.LANCZOS),'cir',66)
c=Image.open(W+'ft/comet.webp').convert('RGB'); sv(c.crop((0,0,1024,400)).resize((768,300),Image.LANCZOS),'comet',74)
sv(Image.open(W+'ft/gal.webp').convert('RGB').resize((640,640),Image.LANCZOS),'gal',70)
T=['star0','crown1','lamp0','time1','heart0','shd1','shoe0','star1','lamp1','heart1']; im=Image.new('RGBA',(5*220,440),(0,0,0,0))
for i,t in enumerate(T): im.paste(Image.open(W+'tr/%s.webp'%t).convert('RGBA').resize((220,220),Image.LANCZOS),(i%5*220,i//5*220))
sv(im,'tre',76)
im=Image.new('RGBA',(3*300,300),(0,0,0,0))
for i in range(3): im.paste(Image.open(W+'tr/egg%d.webp'%i).convert('RGBA').resize((300,300),Image.LANCZOS),(i*300,0))
sv(im,'eggs',78)
for i,n in enumerate(['c24_1','c25_3','c24_5','c25_6']): sv(Image.open(W+'rk/%s.webp'%n).convert('RGB').resize((390,520),Image.LANCZOS),'hero%d'%i,74)
p=Image.open(W+'env/plat.webp').convert('RGBA'); s=p.crop((326,8,812,190)); r=p.crop((0,203,780,376)).resize((440,98),Image.LANCZOS); im=Image.new('RGBA',(486,214),(0,0,0,0)); im.paste(r,(23,112),r); im.paste(s,(0,0),s); sv(im,'plat',80)
