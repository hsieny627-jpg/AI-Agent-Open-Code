/* 2026-12-07 第七十七次 5：單字 秒懂 頁 量測（右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕、點 字母 ＝ 唸 音素＋金框、〔🔤 拼讀〕最後 整個 字 金框）
   node lesson/_verify_wpop.js　只 印 失敗 */
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');const R=path.join(__dirname,'..');
const PAGES=['g3l34/teach/index.html','g4l34/teach/index.html','g3l34/index.html','g4l34/index.html'],WORDS=[['bed','床'],['kitchen','廚房'],['have','有'],['dog','狗']];
(async()=>{const sv=http.createServer((q,w)=>{const u=q.url.split('?')[0];fs.readFile(path.join(R,decodeURIComponent(u)),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(u)?'text/html':/\.js$/.test(u)?'text/javascript':/\.mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});w.end(d)})});await new Promise(r=>sv.listen(0,'127.0.0.1',r));
  const b=await chromium.launch();let n=0;const f=[],F=m=>f.push(m);
  for(const vp of [{width:1180,height:820},{width:820,height:1180},{width:1920,height:1080}]){const ctx=await b.newContext({viewport:vp});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const pg of PAGES){const p=await ctx.newPage(),er=[],au=[];p.on('pageerror',e=>er.push(e.message));p.on('request',r=>{if(/\/phonics\/au\/s_\w+\.mp3/.test(r.url()))au.push(r.url().split('/').pop())});
    await p.goto('http://127.0.0.1:'+sv.address().port+'/'+pg);await p.waitForTimeout(600);const T=pg+' '+vp.width+'：';
    n++;if(!(await p.evaluate(()=>typeof window.WPOP==='function'))){F(T+'沒有 秒懂 頁');await p.close();continue}
    const WS=await p.evaluate(L=>{const M=window.ZYMAP||{};const a=L.filter(x=>M[x[0]]);Object.keys(M).filter(k=>/^[a-z]{3,}$/.test(k)).forEach(k=>{if(a.length<4&&!a.some(x=>x[0]===k))a.push([k,''])});return a.slice(0,4)},WORDS);
    n++;if(WS.length<4)F(T+'秒懂 頁 的 字 太 少 '+WS.length);
    for(const [w,z] of WS){await p.evaluate(([w,z])=>window.WPOP(w,z,''),[w,z]);await p.waitForTimeout(350);const W=T+w+'：';
      const r=await p.evaluate(()=>{const o=document.getElementById('wpop'),sw=o&&o.querySelector('.wpsw');const bs=sw?[...sw.querySelectorAll('button')]:[];const bx=sw&&sw.getBoundingClientRect();
        return {open:!!o&&getComputedStyle(o).display!=='none',sw:bs.map(x=>x.textContent.trim()),in:bx?bx.left>=0&&bx.right<=innerWidth&&bx.top>=0:false,L:o?o.querySelectorAll('.wpl[data-n]').length:0,bt:!!document.getElementById('wpB')}});
      n++;if(!r.open)F(W+'沒有 打開');n++;if(r.sw.join('|')!=='無|雙語注音|KK|IPA|全部符號')F(W+'開關 不對 '+r.sw.join('|'));n++;if(!r.in)F(W+'開關 超出 畫面');n++;if(!r.L)F(W+'字母 不能 點');n++;if(!r.bt)F(W+'沒有 拼讀');
      for(const [i,c] of [[0,'mzh'],[1,'mzh'],[2,'mkk'],[3,'mip']].slice(1).concat([[0,'m0']])){await p.evaluate(i=>document.querySelectorAll('#wpop .wpsw button')[i].click(),i);await p.waitForTimeout(80);
        const s=await p.evaluate(()=>{const o=document.getElementById('wpop'),vis=s=>[...o.querySelectorAll(s)].some(e=>e.offsetParent!==null);return {c:o.className,zh:vis('.wph.zh'),kk:vis('.wph.kk'),ip:vis('.wph.ip')}});
        n++;if(s.c.indexOf(c)<0)F(W+'按 第 '+(i+1)+' 顆 沒有 換');
        n++;const want={m0:[0,0,0],mzh:[1,0,0],mkk:[0,1,0],mip:[0,0,1]}[c];if(+s.zh!==want[0]||+s.kk!==want[1]||+s.ip!==want[2])F(W+c+' 顯示 不對 '+JSON.stringify(s))}
      au.length=0;await p.evaluate(()=>document.querySelector('#wpop .wpl[data-n]').click());await p.waitForTimeout(250);
      const g=await p.evaluate(()=>{const e=document.querySelector('#wpop .wpl[data-n]');return e.classList.contains('ckgo')||!!e.querySelector('.ckgo')||!!document.querySelector('#wpop .ckgo')});
      n++;if(!au.length)F(W+'點 字母 沒有 聲音');n++;if(!g)F(W+'點 字母 沒有 金框');
      au.length=0;await p.evaluate(()=>document.getElementById('wpB').click());let whole=false;for(let t=0;t<120&&!whole;t++){await p.waitForTimeout(150);whole=await p.evaluate(()=>!!document.querySelector('#wpop .wpg.whole,#wpop .wpg.fin'))}
      n++;if(au.length<(w==='are'?1:2))F(W+'拼讀 只 唸 '+au.length+' 個 聲音');  /* are ＝ 一個 聲音 ar */n++;if(!whole)F(W+'拼讀 最後 沒有 整個 字 金框');
      await p.evaluate(()=>{const c=document.getElementById('wpC');if(c)c.click()});await p.waitForTimeout(150)}
    n++;if(er.length)F(T+'錯誤 '+er[0]);await p.close()}
   await ctx.close()}
  await b.close();sv.close();f.slice(0,30).forEach(x=>console.log('❌ '+x));console.log((f.length?'❌':'✅')+' 單字 秒懂 頁：'+n+' 項，'+f.length+' 個 失敗')})();
