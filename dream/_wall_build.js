/* dream/_wall_build.js — 2026-12-19 第一百三十三次：🖼 夢想 作品牆（dream/wall.html?g=4｜3）。由 dream/_build.js 呼叫。
 * 老師 原話：「完成作品之後，令我感到困惑的是：這個作品跟我有什麼關係？呈現 3D 特效確實很酷炫，但是一閃即逝。我想把這個很酷的3D特效保留下來。
 *   也沒有引導進到作品牆去欣賞其他同學的作品並給與愛心。」＋Q4 甲：愛心 互評 至少 給 3 個。
 * ① ⭐ 我 的 夢想 卡（照片、名字、三句；一直 留著；〔🪄 看 我 的 3D 特效〕隨時 重播、可以 換 已 解鎖 的 特效；〔🔊 聽〕）
 * ② 同學 的 夢想 卡（隨機 排；**不 寫 班級、號碼**，照 Review 2 第九十五次）：〔🔊 聽〕〔🪄 特效〕〔❤〕；上面「❤ 給 3 位 同學 愛心（1／3）」
 * ③ 給 滿（同學 作品 不到 3 個 ＝ 有 幾 個 給 幾 個；一個 都 沒有 ＝ 直接 過）➜ 金色〔🗺 回 任務 地圖 ➜ 🔓 下一個 任務〕；這 台 記 drwl:號碼。
 * Firebase：讀 rooms/9班/drd（每 人 取 最 新 一篇）、愛心 rooms/9班/drh/作者/給 的 人 ＝ 1。老師 電腦、老師 用 學生 號碼 試（trial）＝ 不 寫。
 * 量測：window.__DRWALL ＝ { A:{號碼:{時間:作品}}, H:{} }（不 問 Firebase、不 寫）。 */
const fs = require('fs'), path = require('path');
const W = require('./_write_build.js');
const FX3 = fs.readFileSync(path.join(__dirname, '..', 'review2', '_fx3d.js'), 'utf8');
const CSS = `
.wlw{max-width:1500px;margin:0 auto;padding:10px 16px 60px}
.wlh{font-size:clamp(26px,3.6vh,36px);font-weight:900;color:#FFE38A;margin:14px 0 8px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.wlh small{font-size:21px;color:#CFE0FF;font-weight:800}
.wlmine{display:flex;gap:18px;align-items:center;background:#14204A;border:4px solid #FFD54A;border-radius:26px;padding:14px;flex-wrap:wrap;justify-content:center}
.wlmine .wlph{width:min(100%,440px);aspect-ratio:4/3;object-fit:cover;border-radius:20px}
.wlmine .wlr{flex:1 1 420px;min-width:0;display:flex;flex-direction:column;gap:8px}
.wlnm{font:700 clamp(34px,5vh,50px)/1.1 Andika,sans-serif;color:#fff}.wlnm span{font-size:28px;margin-left:10px}
.wlw .tgt{margin:0;padding:6px 10px;justify-content:flex-start}.wlw .ch{padding:2px 5px}.wlw .ch .e{font-size:clamp(24px,3vh,32px)}.wlw .ch .zz{font-size:20px}
.wlbt{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.wlb{min-height:64px;border-radius:18px;border:0;background:#2A3A6E;color:#fff;font-size:22px;font-weight:900;padding:6px 18px}
.wlb.gold{background:linear-gradient(#FFE07A,#F5B829);color:#3A2600}
.wlkeep{font-size:21px;color:#CFE0FF;font-weight:800;line-height:1.45}
.wlgoal{display:flex;align-items:center;gap:12px;background:#3A1030;border:4px solid #FF6FA5;border-radius:22px;padding:10px 18px;font-size:clamp(24px,3.2vh,32px);font-weight:900;flex-wrap:wrap;position:sticky;top:64px;z-index:4}
.wlgoal .wlhs i{font-style:normal;font-size:38px;filter:grayscale(1);opacity:.35;transition:all .3s}.wlgoal .wlhs i.on{filter:none;opacity:1;transform:scale(1.2)}
.wlgoal.ok{background:#0E3A22;border-color:#39D98A}
.wlgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:16px;margin-top:12px}
.wlcard{background:#14204A;border:3px solid #33447F;border-radius:22px;padding:10px;display:flex;flex-direction:column;gap:8px}
.wlcard .wlph{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px}
.wlcard .wlnm{font-size:32px}
.wlheart{min-height:64px;min-width:110px;border-radius:999px;border:3px solid #FF6FA5;background:transparent;color:#FF9CC0;font-size:26px;font-weight:900;margin-left:auto}
.wlheart.on{background:#FF4F8B;color:#fff;animation:wlpop .4s}@keyframes wlpop{50%{transform:scale(1.25)}}
.wlempty{background:#14204A;border-radius:22px;padding:24px;text-align:center;font-size:26px;font-weight:800;color:#CFE0FF;margin-top:12px}
.wldone{display:none;margin-left:auto}.wldone.on{display:inline-flex}.wldone .wlb{font-size:clamp(22px,2.8vh,28px);box-shadow:0 0 22px rgba(255,210,74,.8)}
#wlfx{position:fixed;inset:0;z-index:30;background:#000;display:none}#wlfx.on{display:block}#wlfxh{position:absolute;inset:0 0 120px 0}.r2f3c{display:block}
#wlfxb{position:absolute;left:0;right:0;bottom:0;height:120px;display:flex;gap:10px;align-items:center;padding:0 14px;overflow-x:auto;background:#0B1024}
#wlfxb button{flex:0 0 auto;min-height:72px;border-radius:18px;border:0;background:#2A3A6E;color:#fff;font-size:22px;font-weight:900;padding:6px 18px;white-space:nowrap}#wlfxb button.on{background:#FFD24A;color:#3A2600}#wlfxb button.x{background:#C62828}
.wltch{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}
`;
const BODY = `
<div class="top"><a id="home" href="index.html">⬅ 回 大廳</a><h1>🖼 夢想 作品牆</h1><span class="mdc" id="mdc"></span></div>
<div class="why" id="why"></div><div class="wlw" id="wlw"></div>
<div id="wlfx"><div id="wlfxh"></div><div id="wlfxb"></div></div>`;
const JS = W.COMMON + FX3 + String.raw`
var S0=window.DRG?DRG.state():{t:true,id:'',cls:'',op:null},TCH=!!S0.t,ME=TCH?'':String(S0.id||''),TRIAL=!!(S0.op&&S0.op.trial),MOCK=window.__DRWALL||null;
var CLS=ME?ME.slice(0,3):((/[?&]cls=(\d{3})/.exec(location.search)||[])[1]||''),NEEDMAX=3,A=null,H=null,LOCALH={},FXS=null,SEEDW=Math.floor(Math.random()*1e9),STOP=null;
function lsG(k){try{return localStorage.getItem(k)}catch(e){return null}}function lsS(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function lobby(){return (G===3?'g3/index.html':'index.html')+(TCH?'':'?m=1')}
function why(a,b){$('#why').innerHTML='<div><b>🎯 重點</b>'+a+'</div><div><b>➡ 下一步</b>'+b+'</div>'}
function jobOf(en){for(var i=0;i<DR.jobs.length;i++)if(DR.jobs[i].en===en)return DR.jobs[i];return null}
function cOf(d){var j=jobOf(d.j);if(!j)return null;var c=null;for(var i=0;i<DR.C.length;i++)if(DR.C[i][0]===d.c)c=DR.C[i];return {nm:String(d.nm||''),j:j,p:j.pl[d.p]||j.pl[0],c:c||(j.nc?null:DR.C[0])}}
function latest(o){var b=null;for(var k in o||{}){var d=o[k];if(d&&d.j&&(!b||(d.t||0)>(b.t||0)))b=d}return b}
function wHash(k){var h=SEEDW|0;for(var i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),2654435761);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return h>>>0}
function ph(d,sz){var j=jobOf(d.j);return 'ph/'+j.ph[(d.sd||0)%j.ph.length]+'_'+sz+'.jpg'}
function lines(C){return [0,1,2].map(function(n){return '<div class="tgt">'+chHTML(n,C)+'</div>'}).join('')}
function scoreOf(d){var a=d.ty==null?0:d.ty;return d.sp!=null?Math.round((a+d.sp)/2):a}
function myH(){var n=0,k;for(k in H||{})if(k!==ME&&H[k]&&H[k][ME])n++;return n}
function others(){var a=[];for(var id in A||{}){if(id===ME)continue;var d=latest(A[id]);if(d&&cOf(d))a.push([id,d])}a.sort(function(x,y){return wHash(x[0])-wHash(y[0])});return a}
function need(){return Math.min(NEEDMAX,others().length)}
function paint(){if(A===null||H===null)return;var B=$('#wlw'),mine=ME&&A[ME]?latest(A[ME]):null,h='',O=others(),nd=need(),got=Math.min(myH(),nd),ok=!TCH&&got>=nd;
  if(!mine&&ME){try{var m=JSON.parse(lsG('drmy:'+ME)||'null');if(m&&m.j)mine=m}catch(e){}}
  if(TCH)h+='<div class="wlh">👩‍🏫 老師 預覽'+(CLS?'：'+CLS+' 班':'')+'<small>（學生 看到 的 沒有 班級、號碼）</small></div><div class="wltch" id="wltch"></div>';
  if(mine&&cOf(mine)){var C=cOf(mine);h+='<div class="wlh">⭐ 我 的 夢想 卡<small>這 是 你 自己 寫、自己 唸 的 夢想</small></div><div class="wlmine" id="wlmine"><img class="wlph" src="'+ph(mine,'w')+'" alt=""><div class="wlr"><div class="wlnm">'+esc(C.nm)+'<span>'+C.j.ic+'</span></div>'+lines(C)+
    '<div class="wlbt"><button class="wlb gold" data-fx="me">🪄 看 我 的 3D 特效</button><button class="wlb" data-say="me">🔊 聽 我 的 短文</button></div><div class="wlkeep">📌 這 張 卡 會 一直 留 在 這裡。想 再 看 ➜ 回 任務 地圖，點〔🖼 作品牆〕。</div></div></div>'}
  else if(ME)h+='<div class="wlempty">✍️ 你 還 沒有 寫 夢想 短文。寫完 以後，你 的 夢想 卡 會 出現 在 這裡。</div>';
  if(!TCH){var hs='';for(var i=0;i<NEEDMAX;i++)hs+='<i class="'+(i<got?'on':'')+'">❤</i>';
    h+='<div class="wlgoal'+(ok?' ok':'')+'" id="wlgoal">'+(nd?(ok?'🎉 你 給 了 '+got+' 個 ❤，謝謝 你！':'👉 看 同學 的 夢想，給 '+nd+' 位 同學 ❤')+'<span class="wlhs">'+hs+'</span><span id="wlcnt">'+got+'／'+nd+'</span>':'🌟 你 是 第一個！同學 寫完 就 會 出現 在 下面。')+'<span class="wldone'+(ok?' on':'')+'" id="wldone"><button class="wlb gold" id="wlout">👉 🗺 回 任務 地圖 ➜ 🔓 下一個 任務</button></span></div>'}
  h+='<div class="wlh">🖼 同學 的 夢想<small>'+(O.length?'點 🔊 聽、點 🪄 看 特效、喜歡 就 給 ❤':'')+'</small></div>';
  if(!O.length)h+='<div class="wlempty">還 沒有 同學 的 作品。</div>';
  else h+='<div class="wlgrid">'+O.map(function(x){var id=x[0],d=x[1],C=cOf(d),hh=(H&&H[id])||{},n=Object.keys(hh).length,on=!!(ME&&hh[ME]);
    return '<div class="wlcard"><img class="wlph" loading="lazy" src="'+ph(d,'w')+'" alt=""><div class="wlnm">'+esc(C.nm)+'<span>'+C.j.ic+'</span></div>'+lines(C)+'<div class="wlbt"><button class="wlb" data-say="'+id+'">🔊 聽</button><button class="wlb" data-fx="'+id+'">🪄 特效</button><button class="wlheart'+(on?' on':'')+'" data-h="'+id+'"'+(TCH?' disabled':'')+'>❤ '+n+'</button></div></div>'}).join('')+'</div>';
  var y=window.scrollY;B.innerHTML=h;window.scrollTo(0,y);
  if(TCH){var cf=(window.DRG&&DRG.conf())||{},t='';for(var c in cf)if(cf[c])t+='<a class="wlb" style="display:inline-flex;align-items:center;text-decoration:none" href="wall.html?g='+G+'&cls='+c+'">'+c+' 班</a>';$('#wltch').innerHTML=t||'<span class="wlkeep">還 沒有 開放 的 班（到 老師 專區 開）</span>'}
  if(ok&&ME)lsS('drwl:'+ME,String(Date.now()));
  why(ok?'你 做到 了：欣賞 同學 的 夢想、給 ❤':'看 同學 想 當 什麼；喜歡 就 給 ❤（至少 '+Math.max(nd,0)+' 位）',ok?'🗺 回 任務 地圖':'給 滿 ❤ ➜ 🗺 回 任務 地圖')}
function dOf(id){if(id==='me'){var m=ME&&A[ME]?latest(A[ME]):null;if(!m){try{m=JSON.parse(lsG('drmy:'+ME)||'null')}catch(e){}}return m}return A[id]?latest(A[id]):null}
function sayAll(d){var C=cOf(d),n=0;hush();(function nx(){if(n>2)return;var k=n++;var t=sent(k,C);if(k===0&&!(window.L3AUD||{})[akey(t)]){nx();return}say(t,function(){setTimeout(nx,300)})})()}
function fxOpen(id){var d=dOf(id);if(!d)return;var C=cOf(d),mine=id==='me',un=mine?FX3.unlocked(scoreOf(d)):1,k=d.fx!=null?d.fx:Math.max(0,FX3.unlocked(scoreOf(d))-1);hush();
  function pl(i){if(FXS)FXS();k=i;FXS=FX3.play($('#wlfxh'),{pet:C.j.ic,img:ph(d,'s'),name:C.nm,k:i,seed:(d.sd||1)+i});[].forEach.call(document.querySelectorAll('#wlfxb [data-k]'),function(b){b.classList.toggle('on',+b.getAttribute('data-k')===i)});
    if(mine&&d.fx!==i){d.fx=i;try{var m=JSON.parse(lsG('drmy:'+ME)||'null');if(m){m.fx=i;lsS('drmy:'+ME,JSON.stringify(m))}}catch(e){}if(!MOCK&&!TRIAL&&window.LDB&&LDB.on()&&d.t)LDB.patch('rooms/9'+CLS+'/drd/'+ME+'/'+d.t.toString(36),{fx:i})}}
  var b='<button class="x" id="wlfxx">✖ 關閉</button>';if(mine)for(var i=0;i<un;i++)b+='<button data-k="'+i+'">'+FX3.LIST[i][0]+' '+FX3.LIST[i][1]+'</button>';else b+='<button data-k="'+k+'" class="on">'+FX3.LIST[k][0]+' '+FX3.LIST[k][1]+'</button>';
  $('#wlfxb').innerHTML=b;$('#wlfx').classList.add('on');$('#wlfxx').onclick=function(){if(FXS){FXS();FXS=null}$('#wlfx').classList.remove('on')};
  [].forEach.call(document.querySelectorAll('#wlfxb [data-k]'),function(x){x.onclick=function(){pl(+x.getAttribute('data-k'))}});pl(Math.min(k,mine?un-1:k))}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-h],[data-fx],[data-say],#wlout');if(!t)return;
  if(t.id==='wlout'){location.href=lobby();return}
  if(t.getAttribute('data-fx')){fxOpen(t.getAttribute('data-fx'));return}
  if(t.getAttribute('data-say')){var d=dOf(t.getAttribute('data-say'));if(d)sayAll(d);return}
  var id=t.getAttribute('data-h');if(!ME||t.disabled)return;H[id]=H[id]||{};var on=!H[id][ME];if(on)H[id][ME]=1;else delete H[id][ME];LOCALH[id]=[on?1:0,Date.now()];
  if(!MOCK&&!TRIAL&&window.LDB&&LDB.on()){if(on)LDB.set('rooms/9'+CLS+'/drh/'+id+'/'+ME,1);else LDB.del('rooms/9'+CLS+'/drh/'+id+'/'+ME)}paint()});
function mergeH(v){v=v||{};var now=Date.now();for(var id in LOCALH){if(now-LOCALH[id][1]>12000){delete LOCALH[id];continue}v[id]=v[id]||{};if(LOCALH[id][0])v[id][ME]=1;else delete v[id][ME]}return v}
function start(){var h=$('#home');if(!TCH){h.href=lobby();h.textContent='🗺 回 地圖'}else if(G===3)h.href='g3/index.html';
  $('#mdc').textContent=TCH?'👩‍🏫 老師':'🖼 欣賞＋給 ❤';
  if(MOCK){A=MOCK.A||{};H=MOCK.H||{};paint();return}
  if(!CLS){A={};H={};paint();return}
  if(!window.LDB||!LDB.on()){A={};H={};paint();$('#wlw').insertAdjacentHTML('afterbegin','<div class="wlempty">📶 作品牆 現在 連 不到 資料庫。你 的 夢想 卡 還 在 這 台 平板。</div>');return}
  var s1=LDB.poll('rooms/9'+CLS+'/drd',6000,function(v){A=v||{};paint()}),s2=LDB.poll('rooms/9'+CLS+'/drh',4000,function(v){H=mergeH(v);paint()});STOP=function(){s1();s2()}}
window.DRWL={paint:paint,need:need,myH:myH};
start();
`;
fs.writeFileSync(path.join(__dirname, 'wall.html'), W.page('🖼 夢想 作品牆｜我 的 夢想', BODY, JS, CSS).replace('</head>', () => W.HEADX + '</head>'));
console.log('wall.html ok');
