/* 2026-12-12 第一百零七次 老師 1（甲）：單字 秒懂 頁〔🔤 拼讀〕字母 先 ➜ 符號＋聲音、〔✏️ 拼字〕聲音＋符號 先 ➜ 字母；從 第一個 字母 一個 一個 ＋ st 的 t ＝ ㄉ（字尾 st 照舊 ㄊ〃）
   node lesson/_verify_107.js　只 印 失敗 */
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');const R=path.join(__dirname,'..');
const PAGES=process.env.ONLY?[process.env.ONLY]:['g4l34/index.html','g3l34/index.html','g4l34/teach/index.html','dream/index.html','review2/index.html','review1/basketball.html','sentences/unit2.html'];
/* 第一百五十次：PART=1/7 … 7/7 ＝ 分 7 份同時跑（一份約 1 分鐘）*/const PT=(process.env.PART||'1/1').split('/').map(Number);let CB=0;
(async()=>{const sv=http.createServer((q,w)=>{const u=q.url.split('?')[0];fs.readFile(path.join(R,decodeURIComponent(u)),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(u)?'text/html':/\.js$/.test(u)?'text/javascript':/\.mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});w.end(d)})});await new Promise(r=>sv.listen(0,'127.0.0.1',r));
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let n=0;const f=[],F=m=>f.push(m);
  for(const vp of [{width:1180,height:820},{width:820,height:1180},{width:1920,height:1080}]){const ctx=await b.newContext({viewport:vp});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const pg of PAGES){if(CB++%PT[1]!==PT[0]-1)continue;const p=await ctx.newPage(),er=[],au=[];p.on('pageerror',e=>er.push(e.message));p.on('request',r=>{if(/\/phonics\/au\/s_\w+\.mp3/.test(r.url()))au.push(r.url().split('/').pop())});
    await p.goto('http://127.0.0.1:'+sv.address().port+'/'+pg);await p.waitForTimeout(600);const T=pg+' '+vp.width+'：';
    n++;const ok=await p.evaluate(()=>typeof window.WPOP==='function'&&!!window.ZYMAP);if(!ok){F(T+'沒有 秒懂 頁');await p.close();continue}
    /* st 的 t：字首／字中 ＝ ㄉ、字尾 ＝ ㄊ〃 */
    const ST=await p.evaluate(()=>{const o=[];Object.keys(ZYMAP).forEach(w=>{const d=document.createElement('div');d.innerHTML=ZYMAP[w];const q=[...d.querySelectorAll('.zq')];q.forEach((x,i)=>{const l=(x.querySelector('b')||{}).textContent,pv=q[i-1]&&(q[i-1].querySelector('b')||{}).textContent;if(/^t$/i.test(l)&&/^s$/i.test(pv||'')){const z=(x.querySelector('.zqt .z')||x.querySelector('.zqt')||{}).textContent||'';const rest=q.slice(i+1),gi=rest.findIndex(y=>y.classList.contains('gsp'));o.push([w,!(gi<0?rest:rest.slice(0,gi)).some(y=>/[aeiouy]/i.test((y.querySelector('b')||{}).textContent||'')),z])}})});return o});
    ST.forEach(([w,fin,z])=>{n++;if(fin&&!/ㄊ/.test(z))F(T+w+' 字尾 st 應該 ㄊ：'+z);if(!fin&&!/ㄉ/.test(z))F(T+w+' st 的 t 應該 ㄉ：'+z)});
    const WS=await p.evaluate(()=>{const K=Object.keys(ZYMAP).filter(k=>/^[a-z]{3,9}$/.test(k));return [K.find(k=>/st/.test(k))||K[0],K.find(k=>!/st/.test(k)&&k.length>=4)||K[1]].filter(Boolean)});
    for(const w of WS){for(const dir of ['wpB','wpSP']){
      await p.evaluate(w=>window.WPOP(w,'',''),w);await p.waitForTimeout(150);/* 第一百五十次：等跳出來的動畫真的停了才量位置（以前固定等 0.4 秒，電腦忙的時候量到動畫一半）*/await p.evaluate(()=>Promise.race([Promise.all(document.querySelector('#wpop .wpb').getAnimations().map(a=>a.finished)),new Promise(r=>setTimeout(r,3000))]));await p.waitForTimeout(60);const W=T+w+' '+(dir==='wpB'?'拼讀':'拼字')+'：';
      const bt=await p.evaluate(d=>{const e=document.getElementById(d);if(!e)return null;const r=e.getBoundingClientRect();return {in:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight+2&&r.height>=52}},dir);
      n++;if(!bt){F(W+'沒有 按鈕');continue}n++;if(!bt.in)F(W+'按鈕 超出 畫面 或 太 小');
      au.length=0;await p.evaluate(d=>document.getElementById(d).click(),dir);await p.waitForTimeout(120);
      const s0=await p.evaluate(()=>{const L=[...document.querySelectorAll('#wpG .wpl[data-n]')];return {L:L.length,hid:L.filter(x=>x.classList.contains('wprh')).length,zc:document.querySelectorAll('#wpG .wpc.wprh').length}});
      n++;if(s0.hid<s0.L-1)F(W+'一 開始 字母 沒有 藏 起來 '+JSON.stringify(s0));n++;if(s0.zc<(s0.L-1)*3)F(W+'一 開始 符號 沒有 跟著 藏 '+JSON.stringify(s0));
      let order=true,dirOK=false,dirBad=false,fin=false;for(let t=0;t<230&&!fin;t++){await p.waitForTimeout(60);const s=await p.evaluate(()=>{const L=[...document.querySelectorAll('#wpG .wpl[data-n]')];
        const v=L.map(x=>!x.classList.contains('wprh')),c=L.map(x=>[...document.querySelectorAll('#wpG .wpc[data-c="'+x.getAttribute('data-n')+'"]')].every(y=>!y.classList.contains('wprh')));
        return {v,c,fin:document.getElementById('wpG').classList.contains('fin')}});fin=s.fin;
        const k=s.v.indexOf(false);if(k>=0&&s.v.slice(k).some(Boolean))order=false;
        s.v.forEach((x,i)=>{if(x!==s.c[i]){if(dir==='wpB'?(x&&!s.c[i]):(!x&&s.c[i]))dirOK=true;else dirBad=true}})}
      n++;if(!order)F(W+'沒有 從 第一個 字母 照 順序');n++;if(!dirOK||dirBad)F(W+(dir==='wpB'?'不是 字母 先 ➜ 符號':'不是 符號＋聲音 先 ➜ 字母')+' ok='+dirOK+' bad='+dirBad);n++;if(!fin)F(W+'最後 沒有 金框');
      n++;if(au.length<2)F(W+'字母 聲音 只 有 '+au.length+' 個');
      const fs2=await p.evaluate(()=>{const G=document.getElementById('wpG');const r=G.getBoundingClientRect();return {in:r.left>=-2&&r.right<=innerWidth+2,rh:document.querySelectorAll('#wpG .wprh').length}});
      n++;if(!fs2.in)F(W+'金框 放大 後 超出 畫面');n++;if(fs2.rh)F(W+'最後 還有 藏 起來 的');
      await p.evaluate(()=>document.getElementById('wpC').click());await p.waitForTimeout(120)}}
    n++;if(er.length)F(T+'錯誤 '+er[0]);await p.close()}
   await ctx.close()}
  await b.close();sv.close();f.slice(0,30).forEach(x=>console.log('❌ '+x));console.log((f.length?'❌':'✅')+' 拼讀／拼字 逐字＋st＝ㄉ：'+n+' 項，'+f.length+' 個 失敗')})();
