/* 2026-12-07 第七十七次：預覽 頁 每 一格 點了 ＝ 遊戲 真的 開 起來（不 登入、不 記 成績）。只 印 失敗 */
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');const R=path.join(__dirname,'..');
const h=fs.readFileSync(R+'/listen/2026-12-07_C77/index.html','utf8'),ks=[...h.matchAll(/play=([A-Za-z0-9]+)/g)].map(m=>m[1]);
(async()=>{const sv=http.createServer((q,w)=>{const u=q.url.split('?')[0];fs.readFile(path.join(R,decodeURIComponent(u)),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(u)?'text/html':/\.js$/.test(u)?'text/javascript':/\.mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});w.end(d)})});await new Promise(r=>sv.listen(0,'127.0.0.1',r));
  const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:1180,height:820}});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
  let n=0,f=[];const F=(k,m)=>{f.push(k+'：'+m)};
  for(const k of ks){const p=await ctx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
    await p.addInitScript(()=>{window.__PHREC=[]});
    await p.goto('http://127.0.0.1:'+sv.address().port+'/phonics/map.html?play='+k);await p.waitForTimeout(700);
    const r=await p.evaluate(()=>({vis:!document.getElementById('game').hidden,t:(document.getElementById('gt')||{}).textContent||'',login:!!document.querySelector('.sclog:not([hidden]),#scH:not([hidden])')}));
    n++;if(!r.vis)F(k,'遊戲 沒有 開');n++;if(!r.t.trim())F(k,'沒有 遊戲 名字');n++;if(er.length)F(k,'錯誤 '+er[0]);
    if(r.vis){const cx=await p.$('#capAni:not([hidden]) #caX');if(cx)await cx.click();const go=await p.$('#gGo');n++;if(!go)F(k,'沒有 開始 按鈕');else{await go.click();await p.waitForTimeout(900);const e2=await p.evaluate(()=>!!(window.PHM&&PHM.G()));n++;if(!e2)F(k,'按 開始 以後 沒有 題目')}}
    await p.close()}
  await b.close();sv.close();f.slice(0,30).forEach(x=>console.log('❌ '+x));console.log((f.length?'❌':'✅')+' 拼音 地圖 預覽 頁：'+ks.length+' 個 遊戲、'+n+' 項，'+f.length+' 個 失敗')})();
