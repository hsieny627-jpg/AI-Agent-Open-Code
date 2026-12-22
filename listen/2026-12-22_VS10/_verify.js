// node listen/2026-12-22_VS10/_verify.js — 第一百四十四次 ⚔️ 10 種玩法預覽頁量測（只印失敗＋一行總結；不連網路、不送成績）
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.join(__dirname,'index.html');
const VPS=[[1024,768],[820,1180],[1920,1080]];let F=[],N=0;
const ok=(c,m)=>{N++;if(!c)F.push(m)};
const NEW=['fight','race','shoot','mine','storm'],OLD=['pet','tf','spot','train','rune'];
(async()=>{const b=await chromium.launch();
for(const [w,h] of VPS){const tag=w+'x'+h;
 const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true});const errs=[],net=[];p.on('pageerror',e=>errs.push(e.message));
 p.on('request',r=>{if(!/^file:|^data:/.test(r.url()))net.push(r.url())});
 let aud=0;await p.exposeFunction('__aud',()=>aud++);
 await p.addInitScript(()=>{localStorage.vs10seen=1;const A=window.Audio;window.Audio=function(){window.__aud();return new A()};const sp=window.speechSynthesis;if(sp)sp.speak=()=>window.__aud();const AC=window.AudioContext;if(AC)window.AudioContext=function(){window.__aud();return new AC()}});
 await p.goto(URL);await p.waitForTimeout(400);
 // 換玩法的選單：10 張卡、看得到、不超出
 await p.click('#pick');const mc=await p.evaluate(()=>[...document.querySelectorAll('.mc')].map(e=>{const r=e.getBoundingClientRect();return [r.width,r.height,parseFloat(getComputedStyle(e).fontSize),r.right<=innerWidth+1]}));
 ok(mc.length===10&&mc.every(x=>x[0]>=56&&x[1]>=56&&x[2]>=22&&x[3]),tag+' 選單 '+JSON.stringify(mc.slice(0,2)));await p.click('#mx');
 for(const pm of NEW.concat(OLD)){
  await p.evaluate(m=>{__VS10.bot(false);__VS10.fast(false);__VS10.setPM(m)},pm);await p.waitForTimeout(1000);
  const ov=await p.evaluate(()=>{const W=innerWidth,H=innerHeight,bad=[];document.querySelectorAll('#top button,#q,.half,.area button,.area .tfc,.fgst,.inv,.smap,.sh,.rroad').forEach(e=>{if(e.classList.contains('rune'))return;const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.bottom>H+1||r.left<-1||r.top<-1))bad.push(e.className||e.id)});
   // 兩半 裡面 的 東西 不可以 跑出 自己 那 一半
   ['L','R'].forEach(k=>{const hr=document.querySelector('#h'+k).getBoundingClientRect();document.querySelectorAll('#a'+k+' button').forEach(e=>{if(e.classList.contains('rune'))return;const r=e.getBoundingClientRect();if(r.right>hr.right+1||r.left<hr.left-1||r.bottom>hr.bottom+1||r.top<hr.top-1)bad.push('出半 '+e.className)})});return bad});
  ok(!ov.length,tag+' '+pm+' 超出 '+ov.slice(0,3));
  const small=await p.evaluate(()=>[...document.querySelectorAll('#top button,.area button')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.height<56||r.width<56)}).map(e=>(e.className+' '+e.textContent).slice(0,16)));
  ok(!small.length,tag+' '+pm+' 按鈕 <56 '+small.slice(0,3));
  const fs=await p.evaluate(()=>{let m=99,who='';document.querySelectorAll('.half .nm,.half .st,.half .sc,.area button,.area .tfc,.inv,.alive,.fhp,#q,#q small,#top button,#rnd,#beaml').forEach(e=>{const f=parseFloat(getComputedStyle(e).fontSize);if(f<m){m=f;who=e.className||e.id}});return [m,who]});
  ok(fs[0]>=22,tag+' '+pm+' 字 '+fs);
  // 選項 的 字 不可以 被 切掉（按鈕 裡面 放得下）
  const clip=await p.evaluate(()=>[...document.querySelectorAll('.area [data-o]')].filter(e=>e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2).map(e=>e.className+':'+e.textContent.slice(0,12)));
  ok(!clip.length,tag+' '+pm+' 字 被 切 '+clip.slice(0,2));
  // 四個 選項 互相 不 重疊（流星 會 動，不 量）
  if(pm!=='rune'){const lap=await p.evaluate(()=>{const R=[...document.querySelectorAll('#aL [data-o]')].map(e=>e.getBoundingClientRect());let n=0;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)if(R[i].left<R[j].right-2&&R[j].left<R[i].right-2&&R[i].top<R[j].bottom-2&&R[j].top<R[i].bottom-2)n++;return n});ok(lap===0,tag+' '+pm+' 選項 重疊 '+lap)}
  // 左邊 答對 ＝ 光束 往 右 推
  const b0=await p.evaluate(()=>__VS10.st().beam);await p.evaluate(()=>__VS10.answer('L',true,''));const b1=await p.evaluate(()=>__VS10.st().beam);
  ok(b1>b0,tag+' '+pm+' 光束 沒 動');
  // 右邊 真的 照 玩法 操作 一題
  const played=await p.evaluate(async pm=>{const a=document.querySelector('#aR'),S=__VS10.st(),P=S.P.R,z=ms=>new Promise(r=>setTimeout(r,ms)),r={};
   const el=a.querySelector('[data-o="0"]');
   if(pm==='fight'){const h0=S.hp.L;el.click();await z(400);r.hp=S.hp.L<h0}
   else if(pm==='race'){a.querySelector('.rnit').click();r.needLane=!P.done;a.querySelector('[data-o="1"]').click();el.click();r.sel=a.querySelectorAll('.rl.sel').length===1&&el.classList.contains('sel');r.notyet=!P.done;a.querySelector('.rnit').click()}
   else if(pm==='shoot'){el.click()}
   else if(pm==='mine'){const n=__VS10.need('R');a.querySelector('[data-o="1"]').click();r.changeOK=!P.done;for(let i=0;i<n-1;i++)el.click();r.notyet=!P.done;el.click()}
   else if(pm==='storm'){a.querySelector('[data-o="1"]').click();await z(600);r.notyet=!P.done;el.click();await z(900);r.notyet2=!P.done;await z(900)}
   else if(pm==='rune'||pm==='pet')el.click();
   else if(pm==='tf'){if(P.cand===0)a.querySelector('.y').click();else{a.querySelector('.n').click();const wa=S.q.s.replace(/\.$/,'').split(' '),wb=S.q.o[P.cand].replace(/\.$/,'').split(' ');a.querySelectorAll('.w')[wb.findIndex((x,i)=>x!==wa[i])].click()}}
   else if(pm==='spot'){a.querySelectorAll('.w')[P.bi].click();await z(50);[...a.querySelectorAll('.fix button')].find(x=>x.dataset.w===P.okw).click()}
   else if(pm==='train'){for(let k=0;k<6;k++){const i=P.o.findIndex((x,j)=>x!==j);if(i<0)break;const j=P.o.indexOf(i);const cs=a.querySelectorAll('.car');cs[i].click();cs[j].click()}a.querySelector('.gob').click();await z(1800)}
   await z(300);r.ok=P.ok;r.sc=P.sc;return r},pm);
  ok(played.ok===1&&played.sc>0,tag+' '+pm+' 右邊 真的 玩 沒 答對 '+JSON.stringify(played));
  if(pm==='fight')ok(played.hp,tag+' fight 對手 的 血 沒 掉');
  if(pm==='race')ok(played.needLane&&played.sel&&played.notyet,tag+' race 規則 '+JSON.stringify(played));
  if(pm==='mine')ok(played.changeOK&&played.notyet,tag+' mine 敲 不夠 就 送出 '+JSON.stringify(played));
  if(pm==='storm')ok(played.notyet&&played.notyet2,tag+' storm 沒 站滿 就 送出 '+JSON.stringify(played));
 }
 // 🎯 射擊：真的 用 手指 按住 拖 到 靶 上 放開（先 拖 到 空白 放開 ＝ 不 算）
 await p.evaluate(()=>{__VS10.bot(false);__VS10.setPM('shoot')});await p.waitForTimeout(600);
 const tb=await p.evaluate(()=>{const a=document.querySelector('#aL'),g=a.querySelector('.gun').getBoundingClientRect(),t=a.querySelector('[data-o="0"]');t.style.animation='none';const r=t.getBoundingClientRect(),s=a.querySelector('.sh').getBoundingClientRect();return {gx:g.left+g.width/2,gy:g.top-30,tx:r.left+r.width/2,ty:r.top+r.height/2,ex:s.left+s.width/2,ey:s.bottom-90}});
 await p.mouse.move(tb.gx,tb.gy);await p.mouse.down();await p.mouse.move(tb.ex,tb.ey,{steps:4});const xhOn=await p.evaluate(()=>document.querySelector('#aL .xh').classList.contains('on'));await p.mouse.up();
 const s1=await p.evaluate(()=>__VS10.st().P.L.done);ok(xhOn&&!s1,tag+' shoot 空白 放開 就 送出 '+xhOn+s1);
 await p.mouse.move(tb.gx,tb.gy);await p.mouse.down();await p.mouse.move(tb.tx,tb.ty,{steps:6});const lk=await p.evaluate(()=>document.querySelector('#aL [data-o="0"]').classList.contains('lk'));await p.mouse.up();await p.waitForTimeout(200);
 const s2=await p.evaluate(()=>({d:__VS10.st().P.L.done,ok:__VS10.st().P.L.ok}));ok(lk&&s2.d&&s2.ok===1,tag+' shoot 拖 放 開火 '+lk+JSON.stringify(s2));
 // 🥊 K.O.：血 打光 ＝ K.O. ✕1，血 補滿
 const ko=await p.evaluate(async()=>{__VS10.bot(false);__VS10.fast(true);__VS10.setPM('fight');const S=__VS10.st();S.hp.R=25;document.querySelector('#aL [data-o="0"]').click();await new Promise(r=>setTimeout(r,250));return {ko:S.ko.L,hp:S.hp.R,inR:!!document.querySelector('#hR .ult')}});
 ok(ko.ko===1&&ko.hp===100&&!ko.inR,tag+' K.O. '+JSON.stringify(ko));
 // ⛏ 3 顆 寶石 ＝ 鎬 升級（3 下 ➜ 還是 3 下 ➜ 6 顆 2 下）
 const pk=await p.evaluate(()=>{__VS10.setPM('mine');const S=__VS10.st(),n0=__VS10.need('L');S.P.L.gem=6;const n2=__VS10.need('L');return [n0,n2]});ok(pk[0]===3&&pk[1]===2,tag+' 鎬 '+pk);
 // 對戰層：連對 倍數、決勝 ✖2、答錯 不 扣分、⚡ 搶先 ＋20 只 給 第一個、🔥 逆轉 ✖1.5、💥 破防 ⭐
 const m=await p.evaluate(async()=>{__VS10.bot(false);__VS10.fast(false);__VS10.setPM('pet');const S=__VS10.st(),r={},z=ms=>new Promise(q=>setTimeout(q,ms));
  S.first='R';for(let i=1;i<=5;i++){S.P.L.done=false;S.t0=Date.now()-15000;const s0=S.P.L.sc;__VS10.answer('L',true,'');r['d'+i]=S.P.L.sc-s0}
  r.ultR=!!document.querySelector('#hR .ult');r.ultL=!!document.querySelector('#hL .ult');r.ev=document.querySelector('#hL .pet').classList.contains('ev2');
  S.P.L.done=false;const s1=S.P.L.sc;__VS10.answer('L',false,'');r.lost=S.P.L.sc-s1;r.st=S.P.L.st;
  S.first=null;S.P.L.done=false;S.P.R.done=false;S.t0=Date.now()-15000;let a=S.P.L.sc;__VS10.answer('L',true,'');r.f1=S.P.L.sc-a;S.t0=Date.now()-15000;a=S.P.R.sc;S.P.R.st=0;__VS10.answer('R',true,'');r.f2=S.P.R.sc-a;r.tagL=!!document.querySelector('#hL .tag.first');r.tagR=!!document.querySelector('#hR .tag.first');
  S.beam=.6;S.P.R.done=false;S.P.R.st=0;let b=S.beam;__VS10.answer('R',true,'');r.back=+(b-S.beam).toFixed(3);S.beam=0;S.P.R.done=false;S.P.R.st=0;b=S.beam;__VS10.answer('R',true,'');r.norm=+(b-S.beam).toFixed(3);
  S.beam=.95;S.P.L.done=false;const st0=S.star.L;__VS10.answer('L',true,'');await z(700);r.star=S.star.L-st0;r.reset=S.beam;r.lab=document.querySelector('#beaml').textContent;return r});
 ok(m.d1===m.d2&&m.d3===m.d1*2&&m.d5===m.d1*3,tag+' 連對 倍數 '+JSON.stringify(m));ok(m.ultL&&!m.ultR&&m.ev,tag+' 必殺 只 在 自己 那 一半／寵物 進化 '+JSON.stringify(m));
 ok(m.lost===0&&m.st===0,tag+' 答錯 扣分 '+m.lost);ok(m.f1-m.f2===20&&m.tagL&&!m.tagR,tag+' 搶先 '+JSON.stringify(m));
 ok(Math.abs(m.back-m.norm*1.5)<.002&&m.norm>0,tag+' 逆轉 '+m.back+' '+m.norm);ok(m.star===1&&m.reset===0&&/⭐/.test(m.lab),tag+' 破防 '+JSON.stringify(m));
 // 每 一種 玩法 開 電腦 陪 玩，快轉 玩完 一整場（左邊 也 照 玩法 真的 點）
 for(const pm of NEW.concat(OLD)){const e=await p.evaluate(async pm=>{__VS10.fast(true);__VS10.bot(true);__VS10.setPM(pm);const z=ms=>new Promise(r=>setTimeout(r,ms));let g=0;
   while(!document.querySelector('#end.on')&&g++<400){const S=__VS10.st(),P=S.P.L,a=document.querySelector('#aL');if(!P.done&&a){const el=a.querySelector('[data-o="'+(Math.random()<.7?0:1)+'"]');
     if(pm==='race'){el.click();a.querySelector('.rnit').click()}else if(pm==='mine'){for(let i=0;i<3;i++)el.click()}else if(pm==='tf'){a.querySelector('.y').click()}else if(pm==='spot'){a.querySelector('.w').click();const f=a.querySelector('.fix button');f&&f.click()}else if(pm==='train'){a.querySelector('.gob').click()}else el&&el.click()}
    await z(40)}
   const S=__VS10.st();return {end:!!document.querySelector('#end.on'),r:S.r,sc:S.P.L.sc+S.P.R.sc}},pm);
  ok(e.end&&e.r===10&&e.sc>0,tag+' '+pm+' 一整場 沒 結束 '+JSON.stringify(e))}
 ok(!errs.length,tag+' JS 錯 '+errs.slice(0,2));ok(aud===0,tag+' 有 聲音 '+aud);ok(!net.length,tag+' 連 網路 '+net.slice(0,2));
 await p.close()}
await b.close();
F.forEach(x=>console.log('✗ '+x));console.log((F.length?'❌ ':'✅ ')+N+' 項，'+F.length+' 失敗');process.exit(F.length?1:0)})();
