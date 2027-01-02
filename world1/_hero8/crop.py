import cv2,numpy as np,sys
S=__import__('os').environ.get('HR','./'); who=sys.argv[1]; z=float(sys.argv[2]); o=[]
for a in sys.argv[4:]:
    k,x0,y0,w,h=[int(v) for v in a.split(',')]; im=cv2.imread(S+'v/%s%d.webp'%(who,k),-1); al=im[...,3:]/255.; c=(im[...,:3]*al+np.array([120,96,70])*(1-al)).astype(np.uint8)[y0:y0+h,x0:x0+w]; c=cv2.resize(c,None,fx=z,fy=z,interpolation=cv2.INTER_CUBIC)
    for x in range((x0//20+1)*20,x0+w,20): cv2.line(c,(int((x-x0)*z),0),(int((x-x0)*z),c.shape[0]),(0,255,255) if x%100==0 else (150,200,200),1); cv2.putText(c,str(x),(int((x-x0)*z)+1,9),0,.35,(0,0,255),1)
    for y in range((y0//20+1)*20,y0+h,20): cv2.line(c,(0,int((y-y0)*z)),(c.shape[1],int((y-y0)*z)),(0,255,255) if y%100==0 else (150,200,200),1); cv2.putText(c,str(y),(1,int((y-y0)*z)-1),0,.35,(0,0,255),1)
    cv2.putText(c,'view %d'%k,(6,c.shape[0]-8),0,.6,(255,255,255),2); o.append(c)
cv2.imwrite(sys.argv[3],np.hstack(o),[1,88])
