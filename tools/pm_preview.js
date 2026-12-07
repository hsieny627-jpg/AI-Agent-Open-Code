/* 2026-12-07 第七十七次 1-(5)：拼音 地圖 全部 遊戲 預覽 頁（學習 目標＋點 一下 試玩）
   node tools/pm_preview.js ➜ listen/2026-12-07_C77/index.html
   分類 ＝ live/_cr_host.js 的 PMS（照 學習 順序）；名字、目標 ＝ 平板 真的 遊戲（phonics/map.html 的 GM）*/
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const R=path.join(__dirname,'..'),src=fs.readFileSync(R+'/live/_cr_host.js','utf8');
const pick=n=>{const m=new RegExp('var '+n+'=([\\s\\S]*?\\]);\\n').exec(src);return eval(m[1])};
const PMS=pick('PMS'),PMOLD=pick('PMOLD'),PMG=pick('PMG'),PG={};PMG.forEach(x=>PG[x[0]]=x);
const http=require('http');(async()=>{const sv=http.createServer((q,w)=>{fs.readFile(path.join(R,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(q.url.split('?')[0])?'text/html':/\.js$/.test(q.url)?'text/javascript':'application/octet-stream'});w.end(d)})});await new Promise(r=>sv.listen(0,'127.0.0.1',r));
  const b=await chromium.launch(),p=await b.newPage();await p.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
  await p.goto('http://127.0.0.1:'+sv.address().port+'/phonics/map.html');await p.waitForTimeout(800);
  const keys=[].concat(...PMS.map(s=>s[3]),PMOLD);
  const GMd=await p.evaluate(ks=>{const o={};const one=k=>{const g=PHM.GM[k];if(g)o[k]={ic:g.ic,nm:g.nm,goal:g.goal||'',how:(g.how||'').replace(/<[^>]+>/g,'')}};
    o.__chw=Object.keys(PHM.CHAIN||{}).filter(w=>w.indexOf(' ')<0);ks.forEach(k=>{if(PHM.GM[k])one(k);else{one(k+'b');one(k+'a')}});return o},keys);
  await b.close();sv.close();
  const CHW=GMd.__chw||[],SB=[[0,5],[5,10],[10,15],[15,20],[20,26]];delete GMd.__chw;
  Object.keys(PG).forEach(k=>{if(/^st[mb]/.test(k)&&!GMd[k]){const x=PG[k];GMd[k]={ic:/25/.test(k)?'📝':'⚔️',nm:x[1].replace(/^\S+ /,''),goal:x[2]||('課本 的 字 一 個 聲音 一 個 聲音 拼：'+(/^stb\d$/.test(k)?CHW.slice(...SB[+k[3]]).join('、'):''))}}});
  const miss=[];const box=k=>{const g=GMd[k];if(!g){miss.push(k);return ''}
    return '<a class="g" href="../../phonics/map.html?play='+k+'" target="_blank"><span class="ic">'+g.ic+'</span><b>'+g.nm+'</b><span class="gl">🎯 '+g.goal+'</span><span class="go">▶ 點 一下 試玩</span></a>'};
  const one=k=>GMd[k]?box(k):(GMd[k+'b']?box(k+'b')+box(k+'a'):(miss.push(k),''));
  const st=s=>'<section><h2><span class="n">'+s[0]+'</span>'+s[1]+'</h2><p class="why">學 什麼：'+s[2]+'</p><div class="gs">'+s[3].map(one).join('')+'</div></section>';
  const h='<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>拼音 地圖 遊戲 預覽</title><style>'+
  'body{margin:0;background:#0E1630;color:#fff;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;padding:18px 22px 60px}h1{font-size:44px;margin:6px 0}'+
  '.top{font-size:26px;color:#FFE07A;margin-bottom:14px}section{background:#18244A;border-radius:22px;padding:14px 18px;margin:16px 0}'+
  'h2{font-size:34px;margin:4px 0;display:flex;align-items:center;gap:12px}.n{background:#FFD24A;color:#1A1A1A;border-radius:50%;width:52px;height:52px;display:inline-flex;align-items:center;justify-content:center;font-size:32px}'+
  '.why{font-size:24px;color:#BFD3FF;margin:4px 0 10px}.gs{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}'+
  '.g{display:flex;flex-direction:column;gap:6px;background:#22336A;border:3px solid #3C56A8;border-radius:18px;padding:12px;color:#fff;text-decoration:none;min-height:150px}'+
  '.g:active,.g:hover{border-color:#FFD24A;box-shadow:0 0 18px #FFD24A}.ic{font-size:44px}.g b{font-size:25px}.gl{font-size:21px;color:#D8E4FF;flex:1}.go{font-size:21px;color:#FFE07A;font-weight:900}'+
  'details{font-size:24px}summary{cursor:pointer;color:#FFE07A}</style></head><body><h1>🗺️ 拼音 地圖 全部 遊戲（照 學習 順序）</h1>'+
  '<div class="top">每 一格 ＝ 一個 遊戲。上面 寫 它 練 什麼；點 一下 ＝ 馬上 試玩（不 登入、不 記 成績）。</div>'+PMS.map(st).join('')+
  '<section><details><summary>📦 跟 ① 學習 目標 一樣 的 其他 玩法（44 音 舊 的 主題 遊戲）</summary><div class="gs" style="margin-top:10px">'+PMOLD.map(one).join('')+'</div></details></section></body></html>';
  if(miss.length){console.log('❌ 找不到 遊戲：'+miss.join(','));process.exit(1)}
  fs.writeFileSync(R+'/listen/2026-12-07_C77/index.html',h);console.log('ok 預覽 頁：'+Object.keys(GMd).length+' 個 遊戲')})();
