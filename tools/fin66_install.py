# tools/fin66_install.py — 2026-11-30 第六十六次：把 聽寫 對 的 單字 語音（fin66_fixw／fixipa 做 的 ok.json）換 進 網站；
#   兩個 字 一組 的（zoo, zero／zoo. zero.）＝ 兩個 對 的 單字 中間 停 0.4 秒 接 起來（以前 整句 一起 唸 ➜ 第一個 音 糊掉）
#   用法：python3 tools/fin66_install.py ok1.json ok2.json …
import json,re,shutil,os,subprocess,sys,tempfile
ok={}
for f in sys.argv[1:]: ok.update(json.load(open(f)))
def dur(p): return float(subprocess.check_output(['ffprobe','-v','quiet','-show_entries','format=duration','-of','csv=p=0',p]).decode().strip())
def cat(a,b,out):
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(['ffmpeg','-v','quiet','-y','-i',a,'-f','lavfi','-t','0.4','-i','anullsrc=r=22050:cl=mono','-i',b,'-filter_complex','[0:a]aresample=22050,aformat=channel_layouts=mono[x];[2:a]aresample=22050,aformat=channel_layouts=mono[y];[x][1:a][y]concat=n=3:v=0:a=1','-b:a','48k',out],check=True)
SKIP_MID_VAN=True
for d in ['g3mid/audio','g3mid/audio/m1','g3mid/audio/m2','g3mid/audio/w','g3mid/audio/rvw','g3mid/audio/rv','midterm/audio','midterm/audio/m1','midterm/audio/m2','midterm/audio/rvw','midterm/audio/s']:
    f=d+'/aud.js'
    if not os.path.exists(f): continue
    src=open(f).read(); m=re.search(r'=\s*(\{.*\});',src,re.S); M=json.loads(m.group(1)); n=0
    for k,v in M.items():
        w=re.sub(r'^m:','',k).strip().lower()
        if d.startswith('midterm') and w=='van': continue
        fn=os.path.join(d,v[0] if isinstance(v,list) else v)
        if w in ok:
            shutil.copyfile(ok[w][0],fn); n+=1
        else:
            p=re.fullmatch(r'([a-z]+)[.,] ([a-z]+)\.?',w)
            if p and p.group(1) in ok and p.group(2) in ok:
                cat(ok[p.group(1)][0],ok[p.group(2)][0],fn); n+=1
                if isinstance(v,list): v[1]=round(dur(fn),3)
    open(f,'w').write(src[:m.start(1)]+json.dumps(M,ensure_ascii=False,separators=(',',':'))+src[m.end(1):])
    print(d,n)
