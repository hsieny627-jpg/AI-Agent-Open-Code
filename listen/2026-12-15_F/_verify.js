// node listen/2026-12-15_F/_verify.js — 第一百一十九次 F 預覽 頁 量測（只 印 失敗＋一行 總結）
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.join(__dirname,'index.html');
const VPS=[[1024,768],[820,1180],[1920,1080]];let F=[],N=0;
const ok=(c,m)=>{N++;if(!c)F.push(m)};
(async()=>{const b=await chromium.launch();
for(const [w,h] of VPS){const tag=w+'x'+h;
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 let aud=0;await p.exposeFunction('__aud',()=>aud++);
 await p.addInitScript(()=>{const A=window.Audio;window.Audio=function(){window.__aud();return new A()};const sp=window.speechSynthesis;if(sp)sp.speak=()=>window.__aud()});
 await p.goto(URL);await p.waitForTimeout(400);
 for(const pm of ['rune','pet','tf','spot','train']){
  await p.evaluate(m=>{__F119.bot(false);__F119.setPM(m)},pm);await p.waitForTimeout(500);
  // 沒有 超出 畫面
  const ov=await p.evaluate(()=>{const W=innerWidth,H=innerHeight,bad=[];document.querySelectorAll('#top button,#q,.half,.ob,.car,.tfb button,.gob').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.bottom>H+1||r.left<-1))bad.push(e.className||e.id)});return bad});
  ok(!ov.length,tag+' '+pm+' 超出 '+ov.slice(0,3));
  const small=await p.evaluate(()=>[...document.querySelectorAll('#top button,.tfb button,.gob,.ob,.car')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.height<56||r.width<56)}).map(e=>e.textContent.slice(0,8)));
  ok(!small.length,tag+' '+pm+' 按鈕 <56 '+small.slice(0,3));
  const fs=await p.evaluate(()=>{let m=99;document.querySelectorAll('.half .nm,.half .st,.rune,.orb,.tfc,.car span,#q,#top button').forEach(e=>{if(e.offsetParent||e.closest('.sky')){m=Math.min(m,parseFloat(getComputedStyle(e).fontSize))}});return m});
  ok(fs>=22,tag+' '+pm+' 字 '+fs);
  // 左邊 答 對 ＝ 能量 光束 往 右 推
  const b0=await p.evaluate(()=>__F119.st().beam);
  await p.evaluate(()=>__F119.answer('L',true,''));const b1=await p.evaluate(()=>__F119.st().beam);
  ok(b1<b0,tag+' '+pm+' 光束 沒 移動');
  // 真的 點 右邊 一題（玩法 本身 可以 玩）
  const played=await p.evaluate(async pm=>{const a=document.querySelector('#aR'),P=__F119.st().P.R,w=()=>new Promise(r=>setTimeout(r,700));
   if(pm==='rune'||pm==='pet')a.querySelector('[data-o="0"]').click();
   else if(pm==='tf'){if(P.cand===0)a.querySelector('.y').click();else{a.querySelector('.n').click();const S=__F119.st(),wa=S.q.s.replace(/\.$/,'').split(' '),wb=S.q.o[P.cand].replace(/\.$/,'').split(' ');a.querySelectorAll('.w')[wb.findIndex((x,i)=>x!==wa[i])].click()}}
   else if(pm==='spot'){a.querySelectorAll('.w')[P.bi].click();await new Promise(r=>setTimeout(r,50));[...a.querySelectorAll('.fix button')].find(x=>x.dataset.w===P.okw).click()}
   else if(pm==='train'){for(let k=0;k<6;k++){const i=P.o.findIndex((x,j)=>x!==j);if(i<0)break;const j=P.o.indexOf(i);const cs=a.querySelectorAll('.car');cs[i].click();cs[j].click()}a.querySelector('.gob').click();await new Promise(r=>setTimeout(r,4000))}
   await w();return {ok:P.ok,sc:P.sc}},pm);
  ok(played.ok===1&&played.sc>0,tag+' '+pm+' 右邊 真的 玩 沒 答對 '+JSON.stringify(played));
 }
 // 連對 加倍：3 連 ✖2、5 連 ✖3、最後 3 題 再 ✖2、答錯 只 歸零 不 扣分
 const m=await p.evaluate(()=>{__F119.bot(false);__F119.setPM('rune');const S=__F119.st(),r={};
  for(let i=1;i<=5;i++){S.P.L.done=false;const s0=S.P.L.sc;__F119.answer('L',true,'');r['d'+i]=S.P.L.sc-s0;}
  r.badge=document.querySelector('#hL .mult').textContent;r.ult=!!document.querySelector('#hL .ult');r.ultR=!!document.querySelector('#hR .ult');
  S.P.L.done=false;const s1=S.P.L.sc;__F119.answer('L',false,'');r.lost=S.P.L.sc-s1;r.st=S.P.L.st;
  S.r=S.n;S.P.L.done=false;S.P.L.st=0;const s2=S.P.L.sc;S.t0=Date.now()-15000;__F119.answer('L',true,'');r.fin=S.P.L.sc-s2;return r});
 ok(m.d1===m.d2&&m.d3===m.d1*2&&m.d4===m.d1*2&&m.d5===m.d1*3,tag+' 連對 倍數 '+JSON.stringify(m));
 ok(/✖3/.test(m.badge),tag+' 徽章 沒 ✖3 '+m.badge);ok(m.ult&&!m.ultR,tag+' 必殺 要 只 在 自己 那 一半');
 ok(m.lost===0&&m.st===0,tag+' 答錯 不 扣分 只 歸零');ok(m.fin===200,tag+' 決勝 ✖2 '+m.fin);
 // 🤖 自動 玩 一整場 結束
 await p.evaluate(()=>{__F119.bot(true);__F119.setPM('pet');const S=__F119.st();S.n=3});
 await p.evaluate(()=>{setInterval(()=>{const S=__F119.st();if(!S.P.L.done)__F119.answer('L',true,'')},300)});
 await p.waitForSelector('#end.on',{timeout:30000}).then(()=>ok(1),()=>ok(0,tag+' 一整場 沒 結束'));
 ok(!errs.length,tag+' JS 錯 '+errs.slice(0,2));ok(aud===0,tag+' 不可以 有 聲音');
 await p.close()}
await b.close();F.forEach(x=>console.log('❌',x));console.log((F.length?'❌ ':'✅ ')+N+' 項，'+F.length+' 失敗');process.exit(F.length?1:0)})();
