# tools/fin66_fixipa.py — 2026-11-30 第六十六次：coat／violin／van 一般 唸法 聽寫 不對 ➜ 用 音標 送（kˈoʊt.、vːˌaɪəlˈɪn.、vːˈæn.），聽寫 對 才 用
import sys,os,json,re
sys.path.insert(0,'/home/user/AI-Agent-Open-Code/tools')
os.environ['TTS_MODELS']=sys.argv[1]
import tts_gen as T
from faster_whisper import WhisperModel
M=WhisperModel('small.en',device='cpu',compute_type='int8')
out=sys.argv[2]; W={'coat':['kˈoʊt.','kkˈoʊt.','kʰˈoʊt.'],'violin':['vːˌaɪəlˈɪn.','vvˌaɪəlˈɪn.','vˌaɪəlˈɪn.'],'van':['vːˈæn.','vvˈæn.','vːˈæːn.']}
norm=lambda x:re.sub(r'[^a-z]','',x.lower()); res=json.load(open(os.path.join(out,'ok.json')))
for w,L in W.items():
  done=False
  for ph in L:
    for v in (1,0):
      for sp in (0.8,0.72,0.6):
        y=T.hf_raw(ph,v,sp); sr=22050; fn=os.path.join(out,'%s_ipa_%d_%s_%d.mp3'%(w,v,sp,L.index(ph))); d=T.mp3(y,sr,fn)
        segs,_=M.transcribe(fn,beam_size=5,language='en'); t=' '.join(s.text for s in segs).strip(); ok=norm(t)==w
        print(w,ph,v,sp,'➜',t,'✓' if ok else '',flush=True)
        if ok: res[w]=[fn,v,sp,d]; done=True; break
      if done: break
    if done: break
json.dump(res,open(os.path.join(out,'ok.json'),'w')); print('OK',sorted(res))
