# tools/fin65_ipa.py — 2026-11-26 第六十五次：v 開頭 的 字（vet vat van）用 音標 送進 HiFi-Captain（vː ＝ v 拉長）多 試 幾次，電腦 聽寫 對 的 才 留（用法：TTS_MODELS=… python3 tools/fin65_ipa.py <輸出 資料夾>）
import sys,os,subprocess,tempfile,json
sys.path.insert(0,'/home/user/AI-Agent-Open-Code/tools')
import tts_gen as T, asr_lib, numpy as np
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
W={'vet':['vˈɛt.','vːˈɛt.','vvˈɛt.'],'vat':['vˈæt.','vːˈæt.','vvˈæt.'],'van':['vˈæn.','vːˈæn.','vvˈæn.']}
def hear(p):
    y=subprocess.run(['ffmpeg','-v','quiet','-i',p,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    return asr_lib.hear(np.frombuffer(y,dtype=np.float32),16000)
res={}
for w,L in W.items():
    for ph in L:
        for v in (1,0):
            for sp in (0.72,0.6):
                for t in range(3):
                    y=T.hf_raw(ph,v,sp); sr=22050
                    fn=os.path.join(out,'%s_%d_%s_%d_%d.mp3'%(w,v,sp,L.index(ph),t)); T.mp3(y,sr,fn); h=hear(fn)
                    ok=asr_lib.norm(h)==asr_lib.norm(w)
                    print(w,ph,v,sp,t,'➜',h,'✓' if ok else '',flush=True)
                    if ok: res.setdefault(w,[]).append([fn,v,sp,ph]); break
json.dump(res,open(os.path.join(out,'ok.json'),'w'),ensure_ascii=False)
