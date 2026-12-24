/* 2026-12-12 第一百零九次（老師 中途 5 點）：〔🎵〕America、Japan 有 按鈕；baseball 唸到 base 的 a ＝ 變 大 變 高＋發光，唸到 ball 的 a ＝ 黃＋發光、大小 不變；
   非重音 母音 字母 一律 黃＋正下方 注音 黃底　node lesson/_verify_109b.js [頁…]　只 印 失敗 */
/* 第一百五十次：PART=1/3 … 3/3 ＝ 分 3 份同時跑（一份約 1 分鐘）*/const PT=(process.env.PART||'1/1').split('/').map(Number);let CB=0;
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');const R=path.join(__dirname,'..');
const PAGES=(process.argv[2]?process.argv.slice(2):['g4l34/teach/index.html','g3l34/index.html','dream/index.html']);
(async()=>{const sv=http.createServer((q,w)=>{const u=q.url.split('?')[0];fs.readFile(path.join(R,decodeURIComponent(u)),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(u)?'text/html':/\.js$/.test(u)?'text/javascript':/\.mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});w.end(d)})}).listen(0);
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let n=0;const f=[],F=m=>f.push(m),port=sv.address().port;
  for(const vp of [{width:1180,height:820},{width:820,height:1180},{width:1920,height:1080}]){const ctx=await b.newContext({viewport:vp});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const pg of PAGES){if(CB++%PT[1]!==PT[0]-1)continue;const p=await ctx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));const T=pg+' '+vp.width+'：';
    await p.goto('http://127.0.0.1:'+port+'/'+encodeURI(pg));await p.waitForTimeout(500);await p.addScriptTag({url:'http://127.0.0.1:'+port+'/lesson/zyall.js'});
    for(const w of ['America','Japan']){await p.evaluate(w=>window.WPOP(w,'',''),w);await p.waitForTimeout(250);n++;
      if(!(await p.evaluate(()=>{const y=document.getElementById('wpY');return !!y&&!!y.offsetParent})))F(T+w+' 沒有〔🎵〕按鈕');await p.evaluate(()=>{const x=document.querySelector('#wpop .wpx');if(x)x.click()});await p.waitForTimeout(150)}
    await p.evaluate(()=>window.WPOP('baseball','',''));await p.waitForTimeout(300);
    const L=await p.evaluate(()=>[...document.querySelectorAll('#wpG .wpl')].map(x=>x.firstChild?x.firstChild.textContent:x.textContent));
    const ia=L.findIndex(x=>x==='a'),ib=L.findIndex((x,i)=>x==='a'&&i>ia);n++;if(ia<0||ib<0){F(T+'baseball 找不到 兩 個 a '+L);await p.close();continue}
    await p.evaluate(()=>document.getElementById('wpY').click());
    const seen={a:null,b:null};let done=false;
    for(let t=0;t<200&&!done;t++){await p.waitForTimeout(60);const s=await p.evaluate(([ia,ib])=>{const E=[...document.querySelectorAll('#wpG .wpl')],o=x=>({P:x.classList.contains('sP'),S:x.classList.contains('sS'),y:x.classList.contains('sy'),tr:getComputedStyle(x).transform,c:getComputedStyle(x).color});return {a:o(E[ia]),b:o(E[ib]),q:!!document.getElementById('wpQgo')}},[ia,ib]);
      if(s.a.P&&!seen.a)seen.a=s.a;if(s.b.P&&!seen.b)seen.b=s.b;done=s.q}
    n++;if(!seen.a)F(T+'唸 base 的 a 時 沒 發光');else{n++;if(!seen.a.S||seen.a.tr==='none')F(T+'唸 base 的 a 時 沒 變 大 變 高')}
    n++;if(!seen.b)F(T+'唸 ball 的 a 時 沒 發光');else{n++;if(!seen.b.y||seen.b.S||(seen.b.tr!=='none'&&seen.b.tr!=='matrix(1, 0, 0, 1, 0, 0)'))F(T+'唸 ball 的 a：要 黃、大小 不變 '+JSON.stringify(seen.b))}
    n++;if(!done)F(T+'baseball 動畫 沒 演完');
    const e=await p.evaluate(([ia,ib])=>{const E=[...document.querySelectorAll('#wpG .wpl')];const C=i=>[...document.querySelectorAll('#wpG .wpc.zh[data-c="'+i+'"] .zqt.v')].map(x=>getComputedStyle(x).backgroundColor);
      return {by:E[ib].classList.contains('sy'),bc:getComputedStyle(E[ib]).color,ay:E[ia].classList.contains('sy'),cb:C(ib),ca:C(ia),P:document.querySelectorAll('#wpG .sP').length}},[ia,ib]);
    n++;if(!e.by||e.bc!=='rgb(255, 212, 59)')F(T+'ball 的 a 最後 不是 黃 '+e.bc);n++;if(e.ay)F(T+'base 的 a 不 應該 黃');
    n++;if(!e.cb.length||e.cb.some(c=>c!=='rgb(255, 212, 59)'))F(T+'ball 的 a 正下方 注音 不是 黃底 '+e.cb);n++;if(e.ca.some(c=>c==='rgb(255, 212, 59)'))F(T+'base 的 a 正下方 注音 不 應該 黃');
    n++;if(e.P)F(T+'唸完 還有 字母 在 發光');
    n++;if(er.length)F(T+'錯誤 '+er[0]);await p.close()}
   await ctx.close()}
  await b.close();sv.close();f.forEach(x=>console.log('✖ '+x));console.log((f.length?'❌':'✅')+' 第一百零九次 b：'+n+' 項，失敗 '+f.length)})();
