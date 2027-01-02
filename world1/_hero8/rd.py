# 讀現在主角的檔（r.bin）
import struct,json,numpy as np
H=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../h/')
def rd(n):
    b=open(H+n+'r.bin','rb').read(); L=struct.unpack('<I',b[:4])[0]; h=json.loads(b[4:4+L]); o=4+L; o+=(-o)%4; P={}
    for p in h['parts']:
        a=o+p['o']; n_=p['n']; g=lambda dt,c,s:np.frombuffer(b[a:a+n_*s],dt).reshape(n_,-1).copy()
        u=g('<u2',3,6); a+=n_*6; uv=g('<u2',2,4)/65535; a+=n_*4; N=g('i1',4,4)[:,:3]/127.; a+=n_*4; si=g('u1',4,4); a+=n_*4; sw=g('u1',4,4)/255.; a+=n_*4; ax=g('u1',2,2)/255.; a+=n_*2; F=np.frombuffer(b[a:a+p['t']*6],'<u2').reshape(-1,3).astype(int).copy()
        P[p['k']]=dict(V=np.array(p['lo'])+u/65535*np.array(p['sz']),uv=uv,N=N,si=si,sw=sw,ax=ax,F=F)
    return h,P
def qmat(q): x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def world(h):
    R=[];T=[]
    for q in h['bones']:
        r=qmat(q[5:9]); t=np.array(q[2:5])
        if q[1]>=0: t=R[q[1]]@t+T[q[1]]; r=R[q[1]]@r
        R.append(r);T.append(t)
    return np.array(R),np.array(T)
