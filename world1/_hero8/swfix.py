# 金色光劍（sw25）旁邊有一小塊浮在空中的金色碎片（238 個三角形）➜ 拿掉；其他一個字都不動
import struct,json,numpy as np
f='world1/h/sw25.bin'; b=bytearray(open(f,'rb').read()); n=struct.unpack('<I',b[:4])[0]; h=json.loads(b[4:4+n]); o=4+n; N=h['n']; T=h['t']
P=np.frombuffer(bytes(b),dtype='<u2',count=N*3,offset=o).reshape(N,3)/65535*np.array(h['sz'])+np.array(h['lo']); oi=o+N*14; I=np.frombuffer(bytes(b),dtype='<u2',count=T*3,offset=oi).reshape(T,3).copy()
bad=(P[I][:,:,0]>.30).all(1); print('拿掉',bad.sum(),'個三角形；剩下最寬',P[I[~bad]].reshape(-1,3).max(0).round(3)); I[bad,1]=I[bad,0]; I[bad,2]=I[bad,0]; b[oi:oi+T*6]=I.astype('<u2').tobytes(); open(f,'wb').write(b)
