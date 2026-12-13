/* 2026-12-10 第九十五次 E：〔🔍〕秒懂 頁（lesson/_wpzoom.js）量測　node lesson/_verify_95z.js　只 印 失敗
   每 一頁 ✕ 3 種 螢幕：〔🔍〕（第九十七次：小、淡、不 干擾）點 的 範圍 30～42px、平常 淡（opacity ≦ .5、沒有 邊框／陰影）、點 字 以後 亮、在 畫面 裡、不 蓋 到 別的 按鈕／箭頭；點〔🔍〕＝ 秒懂 頁 打開（字母、注音 都 有）；點 字 本身 ＝ 照舊（不 打開 秒懂 頁）；沒有 JS 錯誤 */
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');const R=path.join(__dirname,'..');
const PAGES=(process.argv.slice(2).length?process.argv.slice(2):['sentences/unit1.html','sentences/unit2.html','sentences/review1.html','sentences/compare.html','G3 - L1 + L2/unit1.html','G3 - L1 + L2/unit2.html','g4-review/u2.html','g3-review/u1.html','words/father.html','words/aunt.html','review1/badminton.html','review1/bake-cakes.html','phonics/index.html','phonics/basic.html']);
(async()=>{const sv=http.createServer((q,w)=>{const u=q.url.split('?')[0];fs.readFile(path.join(R,decodeURIComponent(u)),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(u)?'text/html; charset=utf-8':/\.js$/.test(u)?'text/javascript':/\.css$/.test(u)?'text/css':/\.mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});w.end(d)})}).listen(0);
  const b=await chromium.launch();let n=0;const f=[],F=m=>f.push(m);
  for(const vp of [{width:1180,height:820},{width:820,height:1180},{width:1920,height:1080}]){const ctx=await b.newContext({viewport:vp});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const pg of PAGES){const p=await ctx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));const T=pg+' '+vp.width+'：';
    await p.goto('http://127.0.0.1:'+sv.address().port+'/'+encodeURI(pg));await p.waitForTimeout(900);
    /* 把 字 叫 出來：句型卡 ＝〔⚡ 全部出來〕；單字 卡 ＝ 往 下 一幕 直到 有 大 英文 字；自然發音 ＝ 找 一張 真的 字 */
    if(/^phonics/.test(pg))await p.evaluate(()=>{for(let i=0;i<deck.length;i++){go(i,false);const w=[...document.querySelectorAll('#grid .letter')].map(x=>x.textContent).join('');if(window.PHZH[w])return w}});
    else if(/^(words|review1)\//.test(pg)){for(let k=0;k<6;k++){if(await p.evaluate(()=>{const e=document.querySelector('.word.in:not(.past),.r1grp.in');return !!e&&e.getBoundingClientRect().width>0}))break;await p.evaluate(()=>{const n=document.getElementById('next')||document.querySelector('.nav .nx,[data-dir="1"]');if(n)n.click()});await p.waitForTimeout(1200)}}
    else{for(let k=0;k<4;k++){const has=await p.evaluate(()=>[...document.querySelectorAll('#card .tk[data-wpz]')].some(x=>x.offsetParent));if(has)break;await p.evaluate(()=>{const a=document.getElementById('allGo');if(a)a.click()});await p.waitForTimeout(900);
      if(!await p.evaluate(()=>[...document.querySelectorAll('#card .tk[data-wpz]')].some(x=>x.offsetParent))){await p.evaluate(()=>{const n=document.getElementById('next');if(n&&!n.disabled)n.click()});await p.waitForTimeout(900)}}}
    await p.waitForTimeout(500);
    /* 2026-12-13 第一百一十四次：〔🔍〕完全 不見；點 字 本身 ＝ 秒懂 頁（自然發音 字卡 ＝ 點 字母 方塊）*/
    const r=await p.evaluate(()=>{const W=[...document.querySelectorAll('[data-wpz]')].filter(x=>x.offsetParent&&x.getBoundingClientRect().width>0);return {btn:[...document.querySelectorAll('.wpz')].filter(x=>x.offsetParent).length,n:W.length}});
    n++;if(r.btn)F(T+'還有〔🔍〕 '+r.btn);n++;if(!r.n){F(T+'沒有 可以 點 的 字');await p.close();continue}
    await p.evaluate(pg=>{const W=[...document.querySelectorAll('[data-wpz]')].filter(x=>x.offsetParent&&x.getBoundingClientRect().width>0)[0];let e=/^phonics/.test(pg)?W.querySelector('#grid .letter,.letter'):(W.querySelector('.en')||W);e=e||W;const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);(h&&W.contains(h)?h:e).click()},pg);await p.waitForTimeout(1600);
    const o=await p.evaluate(()=>{const w=document.getElementById('wpop');const wb=w&&w.querySelector('.wpb').getBoundingClientRect();return {on:!!w&&w.classList.contains('on'),L:w?w.querySelectorAll('.wpl[data-n]').length:0,zq:w?w.querySelectorAll('.wpc .zqt').length:0,fit:wb?wb.right<=innerWidth+1&&wb.bottom<=innerHeight+1:false,miss:w?[...w.querySelectorAll('.wpl')].filter(x=>!x.hasAttribute('data-n')&&x.textContent.trim()&&x.textContent!=='-').length:0}});
    n++;if(!o.on)F(T+'點 字 沒有 打開 秒懂 頁');n++;if(!o.L||!o.zq)F(T+'秒懂 頁 沒有 字母／注音');n++;if(!o.fit)F(T+'秒懂 頁 超出 畫面');n++;if(o.miss)F(T+'秒懂 頁 有 字 查不到');
    await p.evaluate(()=>{const c=document.getElementById('wpC');if(c)c.click()});await p.waitForTimeout(300);
    n++;if(er.length)F(T+'錯誤 '+er[0]);await p.close()}
   await ctx.close()}
  await b.close();sv.close();f.slice(0,40).forEach(x=>console.log('❌ '+x));console.log((f.length?'❌':'✅')+' 點 字 ＝ 秒懂 頁：'+n+' 項，'+f.length+' 個 失敗')})();
