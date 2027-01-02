# 右邊的主角：同一個人、換衣服和頭髮的顏色（在 8 張圖上換，不會換到臉和眼睛）
import cv2,numpy as np,sys,importlib
S=__import__('os').environ.get('HR','./')
ss=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1))
def above(sh,line,o=0.): L=np.array(line,float); pts=np.vstack([[[-9,-9]],L,[[sh[1]+9,-9]]]); m=np.zeros(sh,np.uint8); cv2.fillPoly(m,[np.round(pts*16).astype(np.int32)],1,shift=4); return m>0
def hsv(h,s,v): return cv2.cvtColor(np.dstack([np.broadcast_to(h,v.shape),np.clip(np.broadcast_to(s,v.shape),0,1),np.clip(v,0,1)]).astype(np.float32),cv2.COLOR_HSV2BGR)
def recolor(who,k,st):
    LN=importlib.import_module('line_'+who); a=cv2.imread(S+'v/%s%d.png'%(who,k),-1).astype(np.float32); c=a[...,:3]/255; q=cv2.cvtColor(c,cv2.COLOR_BGR2HSV); H,s,v=q[...,0],q[...,1],q[...,2]; sh=v.shape; L=c@np.array([.114,.587,.299],np.float32); up=above(sh,LN.LINE[k]).astype(np.float32); up=cv2.GaussianBlur(up,(0,0),.7); dn=1-up; yy,xx=np.mgrid[:sh[0],:sh[1]]; eye=np.zeros(sh,np.float32)
    for e in('eL','eR'):
        if e in LN.LM.get(k,{}): x,y=LN.LM[k][e]; eye=np.maximum(eye,1-ss(.75,1.1,np.hypot((xx-x)/(15. if who=='boy' else 17.),(yy-y-1)/(8.5 if who=='boy' else 11.))))
    gem=np.zeros(sh,np.float32)
    if k in(0,1,7): x,y=LN.LM[k]['ch']; gx,gy=(x+(-11 if k==7 else -1),y+(30 if who=='boy' else 24.5)); gem=1-ss(.8,1.15,np.hypot(xx-gx,yy-gy)/(14. if who=='boy' else 12.))
    dn=dn*(1-gem); out=c.copy()
    def solid(m,r): return cv2.medianBlur((np.clip(m,0,1)*255).astype(np.uint8),r).astype(np.float32)/255     # 去掉一點一點的、補滿小洞
    lk=np.zeros(sh,np.uint8)
    for L_ in getattr(LN,'LOCK',[]):
        pt=[(p[k],rx if k in(0,1,7) else rz) for p,rx,rz in zip(L_['p'],L_['rx'],L_['rz']) if k in p]
        for (p0,w0),(p1,w1) in zip(pt,pt[1:]): cv2.line(lk,tuple(int(round(v)) for v in p0),tuple(int(round(v)) for v in p1),1,max(2,int((w0+w1)*(.66 if k==0 else .7 if k in(1,7) else .9))))
    lk=cv2.GaussianBlur(lk.astype(np.float32),(0,0),.8)
    def put(m,col): nonlocal out; m=cv2.GaussianBlur(m.astype(np.float32),(0,0),.5)[...,None]; out=out*(1-m)+col*m
    band=lambda a0,a1,b0,b1:ss(a0,a1,H)*(1-ss(b0,b1,H))
    if who=='boy':
        hair=up*(1-eye)*np.maximum(band(195,212,275,300)*ss(.06,.14,s),(1-ss(.16,.24,v))*(1-band(4,10,30,40)*ss(.3,.4,s))); put(hair,hsv(222,.07+.05*(1-L),.20+2.0*L) if st!='C' else hsv(41,.74-.55*np.clip(L*1.6,0,1),.34+1.75*L))
        nr_=cv2.GaussianBlur(cv2.dilate((hair>.5).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(27,27))).astype(np.float32),(0,0),2.); brw=np.zeros(sh,np.float32)
        for e in('eL','eR'):
            if e in LN.LM.get(k,{}): x,y=LN.LM[k][e]; brw=np.maximum(brw,1-ss(.85,1.1,np.hypot((xx-x)/(17. if k in(0,1,7) else 11.),(yy-y+10)/6.)))
        tip=nr_*up*(1-eye)*(1-brw)*(1-np.clip(hair,0,1))*(yy<152)*(1-ss(.40,.56,v))*(1-ss(.33,.43,s)); ck_=np.maximum(0,1-ss(.9,1.15,np.hypot((xx-np.mean([LN.LM[k][e][0] for e in('eL','eR') if e in LN.LM[k]]))/(30. if k in(0,1,7) else 20.),(yy-LN.LM[k].get('no',(0,120))[1]-6)/30.))) if k in(0,1,2,6,7) else 0*v; tip=tip*(1-ck_*(yy>LN.LM[k].get('eL',LN.LM[k].get('eR',(0,0)))[1]+6) if k in(0,1,2,6,7) else 1)*(yy<138)      # 瀏海、鬢角的髮尖（深色、沒有皮膚那麼紅）
        put(tip,hsv(222,.07+.05*(1-L),.15+1.5*L) if st!='C' else hsv(36,.66-.4*np.clip(L*1.5,0,1),.16+1.35*L))
        blue=dn*band(188,202,268,285)*ss(.16,.27,s); lap=blue*ss(226,236,H)*(1-ss(.40,.52,s)); coat=blue-lap
        if st=='A': put(coat,hsv(352,s*1.0+.12,v*1.22+.02)); put(lap,hsv(345,.22,v*.42))
        elif st=='C': put(coat,hsv(160,s*.95+.16,v*1.12+.02)); put(lap,hsv(166,.42,v*.46))
        else: put(coat,hsv(350,.22,v*.5)); put(lap,hsv(352,.72,v*1.02))
        gray=dn*(1-ss(.20,.30,s))*(1-ss(.34,.46,v)); put(gray,hsv(350,.10,v*.66) if st!='C' else hsv(30,.26,v*.80))
    else:
        skin=band(-1,2,38,46)*ss(.14,.22,s); lm=LN.LM.get(k,{}); fx=np.mean([lm[n][0] for n in('eL','eR','mL','mR') if n in lm]) if lm else -999; fy=np.mean([lm[n][1] for n in('no',) if n in lm]) if lm else -999; face=1-ss(.85,1.1,np.hypot((xx-fx)/(33. if k in(0,1,7) else 24.),(yy-fy)/40.)) if lm else 0*v
        A1=band(235,252,346,358)*ss(.015,.04,s)*(1-face*ss(330,342,H)); A2=(1-ss(.10,.16,s))*ss(.20,.3,v)*(1-face); A3=lk*(1-ss(.09,.17,s)*band(-1,3,38,46))*ss(.3,.4,v)*(k in(0,1,2,6,7)); hair=up*(1-eye)*np.maximum((1-skin)*np.maximum(A1,A2),A3)
        blue=dn*(yy<440)*solid(band(186,196,242,252)*ss(.12,.20,s)*ss(.27,.36,v),5); au=band(22,28,55,65)*ss(.26,.38,s); white=dn*solid((1-ss(.20,.28,s))*ss(.33,.45,v)*(1-blue),11)*(1-au)*(1-blue)*(1-ss(.30,.46,cv2.GaussianBlur(au.astype(np.float32),(0,0),8.))); cx=LN.LM.get(k,{}).get('ch',(0,0))[0]; jab=((np.abs(xx-cx)<34)&(yy>LN.JAB[0]+30)&(yy<LN.JAB[1]+74)).astype(np.float32) if k in(0,1,7) else 0*v; jab=cv2.GaussianBlur(jab,(0,0),1.); white=white*(1-jab)*(yy<600)      # 靴子上的亮點不是白布
        navy=dn*band(200,212,250,265)*(1-ss(.27,.36,v))*ss(.08,.16,s)
        nb=cv2.GaussianBlur(blue.astype(np.float32),(0,0),5.); pat=(yy<440)*ss(.16,.34,nb)*(1-au)*(1-blue)*dn*ss(.2,.3,v)*(1-jab); white=white*(1-ss(.16,.34,nb)*(yy<440))
        if st=='A': put(pat,hsv(352,.50,.06+.72*v))
        if st=='C': put(pat,hsv(264,.34,.03+.36*v))
        if st=='A': put(hair,hsv(353,.84-.14*L,.03+.80*L)); put(white,hsv(260,.13,.03+.235*v**1.3)); put(blue,hsv(352,s*1.3+.16,v*.95)); put(navy,hsv(255,.16,v*.72))
        elif st=='C': put(hair,hsv(262,.40-.18*L,.045+.50*L**1.25)); put(white,hsv(276,.56,.04+.62*v**1.15)); put(blue,hsv(264,.36,v*.42)); put(navy,hsv(262,.20,v*.72))
        else: put(hair,hsv(354,.80-.12*L,.05+.92*L)); put(white,hsv(352,.80,.03+.70*v)); put(blue,hsv(345,.2,v*.34)); put(navy,hsv(350,.16,v*.75))
    return np.dstack([np.clip(out,0,1)*255,a[...,3]]).astype(np.uint8)
if __name__=='__main__':
    if sys.argv[1]=='test':
        r=[]
        for who in('boy','girl'):
            for st in(None,'A','C'):
                for k in(0,1,4):
                    a=cv2.imread(S+'v/%s%d.png'%(who,k),-1) if st is None else recolor(who,k,st); al=a[...,3:]/255.; im=(a[...,:3]*al+np.array([92,62,40])*(1-al)).astype(np.uint8); h,w=im.shape[:2]; im=im[:,w//2-230:w//2+230]; r.append(cv2.resize(im,(230,int(230*h/460)),interpolation=cv2.INTER_AREA)[:438])
        cv2.imwrite(S+'rc.jpg',np.vstack([np.hstack(r[:9]),np.hstack(r[9:])]),[1,90]); print(r[0].shape)
    else:
        for w_ in sys.argv[1:]:      # 例：boy:A:r girl:A:r boy:C:g girl:C:p（誰、哪一套顏色、檔名多一個字母）
            who,st,x=w_.split(':')
            for k in range(8): cv2.imwrite(S+'v/%s%s%d.png'%(who,x,k),recolor(who,k,st))
