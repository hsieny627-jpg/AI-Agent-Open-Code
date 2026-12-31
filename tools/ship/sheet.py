import sys,os
from PIL import Image
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); L=[f for f in sys.argv[4:] if os.path.exists(f)]
A=[Image.open(f).convert('RGB') for f in L]; h=max(round(a.height*w/a.width) for a in A); r=-(-len(A)//c); im=Image.new('RGB',(c*(w+6),r*(h+6)),(255,0,255))
for i,a in enumerate(A): im.paste(a.resize((w,round(a.height*w/a.width)),Image.LANCZOS),((i%c)*(w+6),(i//c)*(h+6)))
im.save(o,quality=82); print(im.size)
