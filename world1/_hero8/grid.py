from paint import *; import sys
who=sys.argv[1]; C=Cams(who,2.); z=np.load(S+who+'_body.npz'); V,F=z['V'],z['F']; N=normals(V,F); P=Paint(C,V,F); print('底',V[:,1].max().round(1),'x',V[:,0].min().round(1),V[:,0].max().round(1),'z',V[:,2].min().round(1),V[:,2].max().round(1)); o=[]; f=1.9 if who=='boy' else 1.9*C.HH/C.HH; z_=1.9*760/C.HH
for a in(0,90):
    im=show(C,V,F,N,a,P.color,W=int(390*1.9) if a==0 else int(260*1.9),H=int((C.HH+40)*z_),z=z_,oy=20).astype(np.uint8).copy(); W=im.shape[1]
    st=20 if who=='boy' else 10
    for x in np.arange(-400,400,st):
        c=np.array([np.deg2rad(a),W/2/z_,(20+C.vh),1.,C.d,C.vh,z_]); p=np.array([[x,300,0]]) if a==0 else np.array([[0,300,x]]); u,_,_=proj(c,p.astype(float)); u=int(u[0]); 
        if 0<=u<W: cv2.line(im,(u,0),(u,im.shape[0]),(0,255,255) if x%(st*5)==0 else (90,170,170),1); cv2.putText(im,str(x),(u+1,10),0,.35,(0,0,255),1)
    for y in np.arange(0,C.HH+20,st):
        _,v,_=proj(np.array([0,W/2/z_,20+C.vh,1.,C.d,C.vh,z_]),np.array([[0,y,0.]])); v=int(v[0]); cv2.line(im,(0,v),(W,v),(0,255,255) if y%(st*5)==0 else (90,170,170),1); cv2.putText(im,str(int(y)),(1,v-1),0,.35,(0,0,255),1)
    o.append(im)
cv2.imwrite(S+who+'_grid.jpg',np.hstack(o).astype(np.uint8),[1,86])
