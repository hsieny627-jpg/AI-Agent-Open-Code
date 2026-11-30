# tools/fin66_fixw.py — 2026-11-30 第六十六次：期末 新 字 的 單字 語音：男聲／女聲 ✕ 4 種 速度，電腦 聽寫（Whisper small.en）對 了 才 用（python3 tools/fin66_fixw.py <模型 資料夾> <輸出> 字,字,…）
import sys,os,json,re
sys.path.insert(0,'/home/user/AI-Agent-Open-Code/tools')
os.environ['TTS_MODELS']=sys.argv[1]
import tts_gen as T
from faster_whisper import WhisperModel
M=WhisperModel('small.en',device='cpu',compute_type='int8')
out=sys.argv[2]; words=sys.argv[3].split(',')
norm=lambda x:re.sub(r'[^a-z]','',x.lower())
NUM={'zero':['0','zero'],'six':['6','six'],'five':['5','five']}
res={}
for w in words:
    for v in (1,0):
        for sp in (0.8,0.72,0.9,0.65):
            try:
                y,sr=T.gen_hf(w,v,sp,None)
            except Exception as e:
                print('err',w,e);continue
            fn=os.path.join(out,'%s_%d_%s.mp3'%(w,v,sp)); d=T.mp3(y,sr,fn)
            segs,_=M.transcribe(fn,beam_size=5,language='en'); t=' '.join(s.text for s in segs).strip()
            ok=norm(t) in [norm(x) for x in NUM.get(w,[w])]
            print(w,v,sp,'➜',t,'✓' if ok else '',flush=True)
            if ok: res[w]=[fn,v,sp,d]; break
        if w in res: break
json.dump(res,open(os.path.join(out,'ok.json'),'w'))
print('OK',sorted(res),'NG',[w for w in words if w not in res])
