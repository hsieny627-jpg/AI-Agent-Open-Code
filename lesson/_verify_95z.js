/* 2026-12-10 第九十五次 E：〔🔍〕秒懂 頁（lesson/_wpzoom.js）量測　node lesson/_verify_95z.js　只 印 失敗
   每 一頁 ✕ 3 種 螢幕：〔🔍〕（第九十七次：小、淡、不 干擾）點 的 範圍 30～42px、平常 就 看得到（第一百一十五次：opacity ≧ .9、沒有 邊框／陰影）、點 字 以後 亮、在 畫面 裡、不 蓋 到 別的 按鈕／箭頭；點〔🔍〕＝ 秒懂 頁 打開（字母、注音 都 有）；點 字 本身 ＝ 照舊（不 打開 秒懂 頁）；沒有 JS 錯誤 */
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
    else{for(let k=0;k<4;k++){const has=await p.evaluate(()=>[...document.querySelectorAll('#card .tk[data-w] .wpz')].some(x=>x.offsetParent));if(has)break;await p.evaluate(()=>{const a=document.getElementById('allGo');if(a)a.click()});await p.waitForTimeout(900);
      if(!await p.evaluate(()=>[...document.querySelectorAll('#card .tk[data-w] .wpz')].some(x=>x.offsetParent))){await p.evaluate(()=>{const n=document.getElementById('next');if(n&&!n.disabled)n.click()});await p.waitForTimeout(900)}}}
    await p.waitForTimeout(500);
    const r=await p.evaluate(()=>{const Z=[...document.querySelectorAll('.wpz')].filter(x=>x.offsetParent&&getComputedStyle(x).display!=='none');
      const other=[...document.querySelectorAll('button,a,#prev,#next')].filter(x=>!x.classList.contains('wpz')&&x.offsetParent&&!x.closest('#wpop')&&!x.closest('.tk')&&x.getBoundingClientRect().width>0);
      const out=[];Z.forEach(z=>{const a=z.getBoundingClientRect();const w=(z.parentNode.getAttribute&&z.parentNode.getAttribute('data-w'))||'';
        if(a.width<30||a.height<30)out.push(w+' 太 小 '+Math.round(a.width));if(a.width>42)out.push(w+' 太 大 '+Math.round(a.width));const cs=getComputedStyle(z);if(+cs.opacity<.9)out.push(w+' 看不見（第一百一十五次：要 一直 看得到）opacity '+cs.opacity);if(parseFloat(cs.borderTopWidth)>0||cs.boxShadow!=='none')out.push(w+' 有 邊框／陰影');const sv=z.querySelector('svg');if(!sv||sv.getBoundingClientRect().width>24)out.push(w+' 圖 太 大');if(a.left<0||a.top<0||a.right>innerWidth||a.bottom>innerHeight)out.push(w+' 超出 畫面');
        const hit=other.filter(o=>{const q=o.getBoundingClientRect();return a.left<q.right-2&&a.right>q.left+2&&a.top<q.bottom-2&&a.bottom>q.top+2});
        if(hit.length)out.push(w+' 蓋到 '+(hit[0].id||hit[0].className||hit[0].textContent).toString().slice(0,20))});
      return {n:Z.length,out}});
    n++;if(!r.n){F(T+'沒有〔🔍〕');await p.close();continue}
    r.out.slice(0,3).forEach(x=>{n++;F(T+x)});n++;
    /* 點〔🔍〕＝ 打開 */
    await p.evaluate(()=>{const z=[...document.querySelectorAll('.wpz')].filter(x=>x.offsetParent&&getComputedStyle(x).display!=='none')[0];z.click()});await p.waitForTimeout(1600);
    const o=await p.evaluate(()=>{const w=document.getElementById('wpop');const wb=w&&w.querySelector('.wpb').getBoundingClientRect();return {on:!!w&&w.classList.contains('on'),L:w?w.querySelectorAll('.wpl[data-n]').length:0,zq:w?w.querySelectorAll('.wpc .zqt').length:0,fit:wb?wb.right<=innerWidth+1&&wb.bottom<=innerHeight+1:false,miss:w?[...w.querySelectorAll('.wpl')].filter(x=>!x.hasAttribute('data-n')&&x.textContent.trim()&&x.textContent!=='-').length:0}});
    n++;if(!o.on)F(T+'點〔🔍〕沒有 打開 秒懂 頁');n++;if(!o.L||!o.zq)F(T+'秒懂 頁 沒有 字母／注音');n++;if(!o.fit)F(T+'秒懂 頁 超出 畫面');n++;if(o.miss)F(T+'秒懂 頁 有 字 查不到');
    await p.evaluate(()=>{const c=document.getElementById('wpC');if(c)c.click()});await p.waitForTimeout(300);
    /* 點 字 本身 ＝ 照舊（不 打開）*/
    if(!/^phonics/.test(pg)){await p.evaluate(()=>{const z=[...document.querySelectorAll('.wpz')].filter(x=>x.offsetParent)[0];const t=z.parentNode;const e=t.querySelector('.en')||t;e.click()});await p.waitForTimeout(500);
      const on2=await p.evaluate(()=>{const w=document.getElementById('wpop');return !!w&&w.classList.contains('on')});n++;if(on2)F(T+'點 字 本身 也 打開 了（應該 照舊 唸）');
      const lit=await p.evaluate(()=>{const z=[...document.querySelectorAll('.wpz')].filter(x=>x.offsetParent)[0];return z.classList.contains('on')&&+getComputedStyle(z).opacity>.9});n++;if(!lit)F(T+'點 字 以後〔🔍〕沒有 亮')}
    n++;if(er.length)F(T+'錯誤 '+er[0]);await p.close()}
   await ctx.close()}
  await b.close();sv.close();f.slice(0,40).forEach(x=>console.log('❌ '+x));console.log((f.length?'❌':'✅')+' 〔🔍〕秒懂 頁：'+n+' 項，'+f.length+' 個 失敗')})();
