# tools/fin65_fix.py — 2026-11-26 第六十五次：個別 語音 重做（電腦 聽寫 一定 要 對 才 換）
#   用法：TTS_MODELS=<模型> python3 tools/fin65_fix.py <aud.js 的 資料夾> '<鑰匙>' <聲音 0 女／1 男> <語速…>
#   一個 語速 一個 語速 試，每個 最多 8 次（tts_gen 的 gen_hf 自己 會 重試），聽寫 對了 ＝ 蓋掉 同名 mp3、改 aud.js 的 秒數；都 不對 ＝ 不 換（印 ✗）
import sys,os,re,json,subprocess,tempfile
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import asr_lib, numpy as np
import tts_gen
d,key,v,speeds=sys.argv[1],sys.argv[2],int(sys.argv[3]),[float(x) for x in sys.argv[4:]]
p=os.path.join(d,'aud.js'); src=open(p,encoding='utf8').read(); m=re.search(r'=\s*(\{[\s\S]*\});',src); A=json.loads(m.group(1))
k=key if key in A else ('m:'+key if 'm:'+key in A else None)
if not k: sys.exit('✗ aud.js 沒有 '+key)
text=key.replace('m:','')
text=text[0].upper()+text[1:] if not text.startswith("i'") else 'I'+text[1:]
want=asr_lib.norm(text)
def hear(path):
    y=subprocess.run(['ffmpeg','-v','quiet','-i',path,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    return asr_lib.hear(np.frombuffer(y,dtype=np.float32),16000)
for sp in speeds:
    for t in range(4):
        y,sr=tts_gen.gen_hf(text,v,sp,True)
        tmp=tempfile.mktemp(suffix='.mp3'); dur=tts_gen.mp3(y,sr,tmp); h=hear(tmp)
        if asr_lib.norm(h)==want:
            os.replace(tmp,os.path.join(d,A[k][0])); A[k][1]=round(dur,3)
            open(p,'w',encoding='utf8').write(src[:m.start(1)]+json.dumps(A,ensure_ascii=False)+src[m.end(1):])
            print('✓',key,'聲音',v,'語速',sp,'➜',h); sys.exit(0)
        os.remove(tmp)
print('✗',key,'都 聽 不 對（沒有 換）')
