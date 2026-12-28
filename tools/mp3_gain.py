"""tools/mp3_gain.py — 只把 mp3 調大聲／小聲，聲音本身一點都不變（不重新壓縮）。2026-12-29 第一百五十次
用法：python3 -I tools/mp3_gain.py 格數 檔.mp3 …   一格 ＝ 1.5 分貝；負的 ＝ 變小聲。例：-7 ＝ 小聲 10.5 分貝
（做法：mp3 每一格資料裡有一個「總音量」數字，直接加減那個數字。只處理本網站的格式：單聲道 Layer III。）"""
import sys
BR2=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160,0]; BR1=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320,0]
SR={3:[44100,48000,32000],2:[22050,24000,16000],0:[11025,12000,8000]}
def gain(b,step):
    b=bytearray(b); i=0; n=0
    if b[:3]==b'ID3': i=10+((b[6]&127)<<21|(b[7]&127)<<14|(b[8]&127)<<7|(b[9]&127))
    while i+4<=len(b):
        if b[i]!=0xFF or (b[i+1]&0xE0)!=0xE0: i+=1; continue
        v=(b[i+1]>>3)&3; ly=(b[i+1]>>1)&3; crc=not(b[i+1]&1); br=b[i+2]>>4; sr=(b[i+2]>>2)&3; pad=(b[i+2]>>1)&1; mono=(b[i+3]>>6)==3
        if v==1 or ly!=1 or br in(0,15) or sr==3: i+=1; continue
        assert mono,'不是單聲道'
        rate=(BR1 if v==3 else BR2)[br]*1000; L=(144 if v==3 else 72)*rate//SR[v][sr]+pad; s=i+4+(2 if crc else 0); side=17 if v==3 else 9
        body=b[s+side:s+side+4]
        if body not in(b'Xing',b'Info'):
            for g in range(2 if v==3 else 1):
                bit=((9+5+4) if v==3 else (8+1))+g*59+12+9; p=s*8+bit; x=0      # global_gain ＝ 8 個位元
                for k in range(8): x=x<<1|(b[(p+k)>>3]>>(7-((p+k)&7)))&1
                y=max(0,min(255,x+step)) if x else 0
                for k in range(8):
                    q=(p+k)>>3; m=1<<(7-((p+k)&7)); b[q]=(b[q]|m) if (y>>(7-k))&1 else (b[q]&~m)
            n+=1
        i+=L
    return bytes(b),n
if __name__=='__main__':
    st=int(sys.argv[1])
    for f in sys.argv[2:]:
        o,n=gain(open(f,'rb').read(),st); open(f,'wb').write(o); print(f,n,'格',st*1.505,'dB')
