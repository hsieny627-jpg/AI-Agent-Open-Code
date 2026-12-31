/* live/_xlive_rt.js — 📝 期中 挑戰（25／50 題、新 25／新 50）在〔⚡ 現場任務〕的 學生 平板 共用（2026-10-30 第三十四次 第 10、12 點）。只寫 ES5。
 * g3mid/index.html、midterm/index.html 都 帶 這一份（放在 live/_db.js 後面）。網頁 自己 要 有：window.xForce()（時間 到 ＝ 答了 幾題 就 送 幾題）。
 * ① XLV.intro(done)：第一次 進來 先 看 一頁 秒懂 步驟 動畫（一個人／兩個人 怎麼 做），看完〔✅ 我 懂了〕才 能 按
 * ② XLV.cfg(v)：每一次 讀到 rooms/0班/cr 就 呼叫：v.left ＝ 老師 大螢幕 算 的 還剩 幾毫秒 ➜ 平板 上面 大大 的 ⏱ 倒數；v.fin ＝ 時間 到 ➜ xForce()＋「⏰ 時間 到」
 * ③ XLV.prog(room, t, id, o)：crp/5碼 ＝ {n 答了 幾題, ok 對 幾題, s 分數, p 兩人 一台 的 另一個 人, g 現在 哪一關, t}（大螢幕 即時 排行榜 用） */
/*WHERE*/
/* 2026-12-25 第一百五十次（老師：一秒順利開啟任務）：哪一個任務（cr.set）在哪一個網頁 ＝ 只有這裡寫一次。
   大螢幕〔複製網址〕（live/_host_rt.js taskURL）、學生等待頁自己跳（live/_stu_rt.js）、作答頁換任務（下面 XEND 的 jump）都用這一個；以後加新任務只要加一行。
   以前的錯：平板停在一個任務的網頁，老師接著開另一種任務 ➜ 一直停在「等老師開始」；〔複製網址〕給的是三年級／四年級複習頁。 */
function LVPAGE(set,room,pk){var g4=String(room||'').charAt(1)==='4',m={vs:'vs/index.html',c25:'phonics/games.html',go:'phonics/go.html',pm:'phonics/map.html',h4:'phonics/map4.html',l34:(g4?'g4l34':'g3l34')+'/index.html',se:(g4?'g4sent':'g3sent')+'/index.html',l3b:'g3l3/b'+(+pk||1)+'/index.html',r2s:'review2/secret.html',spl:'spell/index.html',snd:'snd/index.html'};
  if(Object.prototype.hasOwnProperty.call(m,set))return m[set];if(set==='g25'||set==='az'||/^f2[a-er]$/.test(set||''))return 'g3mid/index.html';return (g4?'midterm':'g3mid')+'/index.html'}
/*WHERE_END*/
var XLV=(function(){
  var css='#xlvT{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:95;display:none;align-items:center;gap:10px;padding:6px 24px;border-radius:999px;background:#151B3A;border:3px solid #7C5CFF;color:#fff;font:700 clamp(28px,4.4vh,44px)/1.2 system-ui,sans-serif;box-shadow:0 6px 22px rgba(0,0,0,.45)}'+
    '#xlvT.on{display:flex}#xlvT.lo{border-color:#FF5A5A;background:#3A1010;animation:xlvP 1s infinite}#xlvT small{font-size:.55em;color:#C9CFFF}'+
    '@keyframes xlvP{50%{transform:translateX(-50%) scale(1.08)}}'+
    '#xlvF,#xlvI{position:fixed;inset:0;z-index:99;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:rgba(10,8,40,.96);color:#fff;text-align:center;padding:18px;font-family:system-ui,sans-serif}'+
    '#xlvF.on,#xlvI.on{display:flex}#xlvF .xf1{font-size:clamp(70px,13vh,140px);animation:xlvB 1s}#xlvF .xf2{font-size:clamp(40px,7vh,76px);font-weight:800;color:#FFD54A}#xlvF .xf3{font-size:clamp(26px,4vh,40px)}'+
    '@keyframes xlvB{0%{transform:scale(.2) rotate(-30deg)}60%{transform:scale(1.2)}100%{transform:scale(1)}}'+
    '#xlvI h2{margin:0;font-size:clamp(34px,5.4vh,56px);color:#FFD54A}#xlvI ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px;width:min(980px,96vw)}'+
    '#xlvI li{display:flex;align-items:center;gap:16px;padding:10px 18px;border-radius:20px;background:#1E2550;border:3px solid #3A4590;font-size:clamp(22px,3.3vh,34px);text-align:left;opacity:0;transform:translateY(24px)}'+
    '#xlvI li.on{opacity:1;transform:none;transition:.45s}#xlvI li.cur{border-color:#FFD54A;box-shadow:0 0 0 4px rgba(255,213,74,.25)}#xlvI li .n{flex:none;width:1.7em;height:1.7em;border-radius:50%;background:#7C5CFF;display:flex;align-items:center;justify-content:center;font-weight:800}'+
    '#xlvI li .ic{flex:none;font-size:1.5em;animation:xlvH 1.6s infinite}#xlvI li b{color:#FFE38A}@keyframes xlvH{50%{transform:translateY(-6px) scale(1.1)}}'+
    '#xlvI .tw{display:inline-flex;gap:6px;align-items:center}#xlvI .tw i{font-style:normal;padding:2px 10px;border-radius:12px;background:#33407A}#xlvI .tw i.a{animation:xlvA 2.4s infinite}#xlvI .tw i.b{animation:xlvA 2.4s 1.2s infinite}'+
    '@keyframes xlvA{0%,45%{background:#FFD54A;color:#222}50%,100%{background:#33407A;color:#fff}}'+
    '#xlvI button{min-height:76px;min-width:300px;padding:8px 30px;border-radius:24px;border:0;background:#2BB673;color:#fff;font-size:clamp(28px,4vh,40px);font-weight:800}#xlvI button:disabled{background:#4A5070;color:#A8AFCF}'+
    /* 第 12-(1) 點：秒懂 動畫 看完 以後 ＝ 正上方〔🙋 一個人〕〔👥 兩個人〕、正下方〔📝 開始〕 */
    'body.crm .duo{order:-1;font-size:clamp(24px,3.4vh,34px)}body.crm .duo span{width:100%;text-align:center;color:#FFE38A}body.crm .duo button{min-height:84px;min-width:min(340px,44vw);font-size:clamp(28px,4vh,40px)}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  var T=null,dl=0,lastLeft=null,fin=0,tick=null,FT=0;
  function el(id,h){var o=document.getElementById(id);if(!o){o=document.createElement('div');o.id=id;document.body.appendChild(o)}if(h!=null)o.innerHTML=h;return o}
  function mm(ms){var s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function draw(){var o=el('xlvT');if(!dl||fin){o.classList.remove('on');return}var l=dl-Date.now();o.innerHTML='⏱ '+mm(l)+'<small>時間 到 自動 結束</small>';o.classList.add('on');o.classList.toggle('lo',l<60000)}
  /* 2027-01-01：老師再開一場 ➜ 收起上一場的「⏰ 時間到」。以前沒有收，蓋住整個畫面，學生按不到，一定要重新整理 */
  function cfg(v){if(FT&&v&&v.on&&v.t&&v.t!==FT){FT=0;var F=document.getElementById('xlvF');if(F)F.classList.remove('on')}
    if(!v||!v.on||!v.d){dl=0;fin=0;lastLeft=null;draw();return}if(v.qk&&window.R&&R.x&&!R.qk){R.qk=1;R.qkd=1}   /* 第三十八次：老師 作答 中 按〔5／8／10 分鐘〕＝ 不 再 演 動畫 */
    if(v.t!==T){T=v.t;fin=0;lastLeft=null}
    if(v.left!=null&&v.left!==lastLeft){lastLeft=v.left;dl=Date.now()+(+v.left)}
    if(!tick)tick=setInterval(draw,500);draw();
    if(v.fin&&!fin){fin=1;FT=v.t;draw();var did=false;try{did=window.xForce?window.xForce():false}catch(e){}did=did||!!window.__XSENT;
      el('xlvF','<div class="xf1">⏰</div><div class="xf2">時間 到！</div><div class="xf3">'+(did?'📝 你 的 成績 已經 送 出 去 了':'這一場 結束 了')+'</div><div class="xf3">👀 請 看 大螢幕：排行榜 和 頒獎 典禮</div>').classList.add('on')}}
  function seen(k){try{return sessionStorage.getItem('xlv_in_'+k)}catch(e){return null}}
  function intro(min,done){var k=String(T||'0');if(seen(k)||window.__NOGO){done();return}
    var S=[['📺','老師 開 了 <b>'+(min?'⏱ '+min+' 分鐘':'')+' 期中 挑戰</b>'],
      ['🙋','<b>一個人 一台</b> ➜ 按〔🙋 一個人〕➜ 按〔📝 開始〕'],
      ['👥','<b>兩個人 一台</b> ➜ 先 猜拳 ✊✌️✋ 決定 <b>第 1 個 人</b> ➜ <b>第 1 個 人</b> 先 登入、按〔👥 兩個人〕➜〔📝 開始〕'],
      ['🤝','平板 <b>交給 第 2 個 人</b> ➜ 打 <b>自己 的</b> 班級號碼＋密碼（第 1 個 人 不 偷看 🙈）'],   /* 第四十次 4-(2) */
      ['🔁','一人 一題 輪流：<span class="tw"><i class="a">👉 第 1 個 人</i><i class="b">👉 第 2 個 人</i></span>'],
      ['⏰','時間 到 <b>自動 結束</b>，成績 自動 送 出 ➜ 👀 看 大螢幕']];
    var o=el('xlvI','<h2>📝 等一下 這樣 做</h2><ol>'+S.map(function(s,i){return '<li><span class="n">'+(i+1)+'</span><span class="ic">'+s[0]+'</span><span>'+s[1]+'</span></li>'}).join('')+'</ol><button disabled>✅ 我 懂了</button>');o.classList.add('on');
    var L=o.querySelectorAll('li'),b=o.querySelector('button'),i=0,AC=typeof ACTL!=='undefined'?ACTL:null,TT=AC?AC.T:setTimeout;
    /* 2026-10-31 C42 Q2 乙：〔⏸️ 暫停〕〔🔁 再播一次〕〔🐢 慢速〕（score/_actl.js）*/
    if(AC)AC.on(o,function(){[].forEach.call(L,function(x){x.classList.remove('on','cur')});b.disabled=true;i=0;nx()});
    function nx(){if(i>0)L[i-1].classList.remove('cur');if(i>=L.length){b.disabled=false;return}L[i].classList.add('on','cur');i++;TT(nx,1500)}nx();
    b.onclick=function(){if(b.disabled)return;if(AC)AC.off();try{sessionStorage.setItem('xlv_in_'+k,'1')}catch(e){}o.classList.remove('on');done()}}
  function prog(room,t,id,o){if(typeof LDB==='undefined'||!id)return;o.t=t;LDB.set('rooms/'+room+'/crp/'+id,o)}
  return {cfg:cfg,intro:intro,prog:prog,on:function(){return !!dl&&!fin}};
})();
/* ── 2026-12-21 第一百四十三次：🔒 結束鎖（XEND；優化計畫 live/2026-12-21_第一百四十二次_優化計畫.md 第三節 (4)）──
 * 只有 網址 有 ?live=0班 才 開。自己 每 1.2 秒 問 rooms/0班/cr，不 靠 網頁 自己 的 輪詢。
 *   ⚠️ 2026-12-23 第一百四十五次：**不可以 加 ?shallow=true**——真的 Firebase 會 把 每 一格 都 回答 true（fin:true ＝「時間 到」）➜ 12/22 四年 10 班 全班 一 進去 就 被 鎖。資料 不是 數字 的 on／t ＝ 一律 不 理。
 * ① 老師 按〔⏹ 結束〕（on ＝ 0）或 時間 到（fin ＝ 1）➜ 先 叫 xForce()（已經 答 的 送 出 去）➜ 0.6 秒 內：全部 聲音 停（語音、音效、錄音）、整個 畫面 蓋 上 深色 鎖，不能 關、不能 點 後面。
 * ② 平板 自己 的 時鐘：老師 開始 時 給 的「還剩 多久」＝ 平板 自己 算 結束 時間；斷線 也 會 準時 鎖（多 等 2 秒 給 大螢幕 先 說）。
 * ③ 重新 整理、螢幕 關掉 再 開 ＝ 第一件 事 先 問「結束 了 嗎」，結束 了 直接 是 鎖 的 畫面（3 小時 內 的 那一場）。
 * ④ 連續 10 秒 問 不到 ＝ 上面「📶 連不到 老師」；30 秒 ＝ 先 停 聲音、暫停 作答，連上 了 再 繼續（從來 沒 連上 過 ＝ 不 管）。
 * ⑤ 鎖 了 以後 寫 rooms/0班/crp、cra 的 一律 不 送（大螢幕 排行榜、頒獎 不 算 結束 後 的 答案：老師 Q2 甲）。
 * ⑥ 鎖 好 了 寫 rooms/0班/lk/5碼 ＝ 那一場 的 t ➜ 大螢幕「🔒 N 台 鎖好 了／還 沒 回應：07、19」。
 * 例外：🔠 A～Z（set az）時間 到 以後 還 有 統整＋第二次 ➜ 只 在 老師 按〔⏹ 結束〕（on ＝ 0）才 鎖。
 * 鎖 住 以後：老師 開 新 的 一場（t 不一樣）＝ 自己 回 現場任務 頁；老師 按 了〔⏹ 結束〕＝ 出現〔⬅ 回 現場任務〕。量測 live/_verify_end.js。 */
var XEND=(function(){
  var M=/[?&]live=(\d{4})/.exec(location.search),room=M&&M[1],off={on:function(){return false},st:function(){return null}};
  if(!room||window.__NOENDLOCK)return off;
  var URL0=function(){return String(window.LIVE_DB||'').replace(/\/+$/,'')};
  var K='xend_'+room,LOCK=0,PAUSE=0,T=null,SET='',DL=0,ok0=0,okT=0,why='',ACs=[],STR=[],MED=[],did=0;
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
  try{var o=JSON.parse(ss(K)||'null');if(o&&num(o.t)){T=o.t;DL=+o.d||0;SET=o.s||''}}catch(e){}
  function save(){ss(K,JSON.stringify({t:T,d:DL,s:SET}))}
  /* 聲音：記住 每一個 播放器、AudioContext、麥克風；鎖 住 ＝ 全部 停、不能 再 播 */
  try{var HP=HTMLMediaElement.prototype,P0=HP.play;HP.play=function(){if(LOCK||PAUSE){try{this.pause()}catch(e){}return Promise.resolve()}if(MED.indexOf(this)<0){MED.push(this);if(MED.length>80)MED.shift()}return P0.apply(this,arguments)}}catch(e){}
  try{var A0=window.AudioContext||window.webkitAudioContext;if(A0){var W=function(a){var c=a===undefined?new A0():new A0(a);ACs.push(c);return c};W.prototype=A0.prototype;window.AudioContext=W;if(window.webkitAudioContext)window.webkitAudioContext=W}}catch(e){}
  try{var MD=navigator.mediaDevices;if(MD&&MD.getUserMedia){var G0=MD.getUserMedia.bind(MD);MD.getUserMedia=function(c){if(LOCK)return Promise.reject(new Error('ended'));return G0(c).then(function(s){STR.push(s);return s})}}}catch(e){}
  try{if(window.speechSynthesis){var SP0=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=function(u){if(LOCK||PAUSE)return;return SP0(u)}}}catch(e){}
  function hush(){MED.concat([].slice.call(document.querySelectorAll('audio,video'))).forEach(function(a){try{a.pause()}catch(e){}});try{speechSynthesis.cancel()}catch(e){}
    ACs.forEach(function(c){try{c.suspend()}catch(e){}});STR.forEach(function(s){try{s.getTracks().forEach(function(t){t.stop()})}catch(e){}})}
  function wake(){ACs.forEach(function(c){try{c.resume()}catch(e){}})}
  /* ⑤ 鎖 了 以後 不 送 排行榜 的 答案 */
  function wrapLDB(){if(typeof LDB==='undefined'||LDB.__xend)return;LDB.__xend=1;['set','patch','must'].forEach(function(f){var o=LDB[f];if(!o)return;LDB[f]=function(){var p=String(f==='must'?arguments[1]:arguments[0]);if(LOCK&&/\/(crp|cra)\//.test(p))return Promise.resolve(false);return o.apply(LDB,arguments)}})}
  /* 畫面 */
  var css='#xendL{position:fixed!important;inset:0!important;z-index:2147483647!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2.4vh;background:rgba(8,10,32,.97)!important;color:#fff;text-align:center;padding:20px;font-family:system-ui,sans-serif;touch-action:none;visibility:visible!important;opacity:1!important}'+
    '#xendL .x1{font-size:clamp(80px,15vh,160px);line-height:1}#xendL .x2{font-size:clamp(44px,7.5vh,84px);font-weight:900;color:#FFD54A}#xendL .x3{font-size:clamp(28px,4.4vh,46px);font-weight:700}#xendL .x4{font-size:clamp(22px,3.2vh,32px);color:#C9CFFF}'+
    '#xendL .x3 b{display:inline-block;animation:xendE 1.6s infinite}@keyframes xendE{50%{transform:translateY(-8px)}}'+
    '#xendL button{min-height:84px;min-width:min(420px,80vw);border:0;border-radius:26px;background:#2BB673;color:#fff;font-size:clamp(28px,4vh,42px);font-weight:800;margin-top:1vh}'+
    '#xendN{position:fixed;top:0;left:0;right:0;z-index:2147483646;display:none;padding:10px;text-align:center;background:#B3261E;color:#fff;font:800 clamp(24px,3.6vh,36px)/1.25 system-ui,sans-serif}#xendN.on{display:block}'+
    '#xendP{position:fixed;inset:0;z-index:2147483645;display:none;align-items:center;justify-content:center;flex-direction:column;gap:2vh;background:rgba(20,10,10,.9);color:#fff;font:800 clamp(30px,5vh,52px)/1.3 system-ui,sans-serif;text-align:center;padding:20px}#xendP.on{display:flex}';
  function addCss(){if(document.getElementById('xendS'))return;var s=document.createElement('style');s.id='xendS';s.textContent=css;(document.head||document.documentElement).appendChild(s)}
  function root(){var p=location.pathname,i=p.search(/\/(g3mid|midterm|vs|g3l34|g4l34|g3sent|g4sent|g3l3|g4l3|phonics|review2|spell|snd|lesson|dream|live)\//);return i<0?'../':p.slice(0,i+1)}
  function home(){location.href=root()+'live/index.html'}
  /* 老師開了別的任務，這一頁不是那個任務的網頁 ＝ 已經答的先送出，自己跳過去（量測 live/_verify_jump.js）*/
  var JP=0;function here(){var r=root(),p=location.pathname;if(r==='../')return '';p=p.slice(r.length);return /\.html$/.test(p)?p:p.replace(/\/?$/,'/')+'index.html'}
  function jump(v){var h=here(),to;if(JP)return 1;if(!v.set||typeof LVPAGE!=='function'||Date.now()-(+v.t||0)>4*36e5||!/^(g3mid|midterm|vs|spell|snd|g3l34|g4l34|g3sent|g4sent)\/index\.html$|^g3l3\/b\d\/index\.html$|^phonics\/(games|go|map|map4)\.html$|^review2\/secret\.html$/.test(h))return 0;to=LVPAGE(v.set,room,v.pk);if(to===h)return 0;
    JP=1;var f=0;try{f=!LOCK&&window.xForce?window.xForce():0}catch(e){}setTimeout(function(){location.replace(root()+to+'?live='+room)},f?900:60);return 1}
  function draw(){if(!LOCK||!document.body)return;addCss();var o=document.getElementById('xendL');
    var h='<div class="x1">'+(why==='time'?'⏰':'⏹')+'</div><div class="x2">'+(why==='time'?'時間 到！':'老師 結束 了')+'</div><div class="x3"><b>👀</b> 請 看 大螢幕</div><div class="x4">📝 你 已經 答 的 題目 都 送 出 去 了</div>'+(why==='end'?'<button type="button" id="xendH">⬅ 回 現場任務</button>':'');
    if(!o){o=document.createElement('div');o.id='xendL';o.setAttribute('role','alertdialog')}
    if(o.__h!==h){o.innerHTML=h;o.__h=h;var b=o.querySelector('#xendH');if(b)b.addEventListener('click',home)}
    if(o.parentNode!==document.body||document.body.lastElementChild!==o)document.body.appendChild(o)}
  function block(e){if(!(LOCK||PAUSE))return;var L=document.getElementById('xendL');if(L&&L.contains(e.target)&&LOCK)return;if(e.cancelable)e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation()}
  ['click','dblclick','pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchend','touchmove','keydown','keyup','input','change','submit','dragstart','drop','contextmenu'].forEach(function(t){document.addEventListener(t,block,{capture:true,passive:false});window.addEventListener(t,block,{capture:true,passive:false})});
  function myId(){var v=null;try{v=JSON.parse(localStorage.getItem('score_last')||'null')}catch(e){}return v?String(v):''}
  function put(p,v){var u=URL0();if(!u)return;try{fetch(u+'/'+p+'.json',{method:'PUT',cache:'no-store',body:JSON.stringify(v)})}catch(e){}}
  function end(w){if(LOCK||did)return;did=1;why=w;var f=0;try{f=window.xForce?window.xForce():0}catch(e){}if(f)window.__XSENT=1;
    setTimeout(function(){LOCK=1;window.__LIVEEND=w;hush();draw();var id=myId();if(id&&T)put('rooms/'+room+'/lk/'+id,T);ss(K+'_l',String(T||''))},f?600:150)}
  /* 老師 開 新 的 任務 ＝ 解鎖（頁面 自己 的 程式 照舊 接 新 任務 或 跳到 對 的 網頁）*/
  function unlock(){LOCK=0;did=0;why='';window.__LIVEEND=0;var o=document.getElementById('xendL');if(o&&o.parentNode)o.parentNode.removeChild(o);ss(K+'_l','');wake()}
  function setNet(s){var n=document.getElementById('xendN'),p=document.getElementById('xendP');if(!document.body)return;addCss();
    if(!n){n=document.createElement('div');n.id='xendN';n.textContent='📶 連不到 老師…';document.body.appendChild(n)}
    if(!p){p=document.createElement('div');p.id='xendP';p.innerHTML='<div>📶 連不到 老師</div><div style="font-size:.7em">⏸ 先 暫停 作答，連上 了 就 繼續</div>';document.body.appendChild(p)}
    n.classList.toggle('on',s>=1&&!LOCK);p.classList.toggle('on',s>=2&&!LOCK);var was=PAUSE;PAUSE=s>=2&&!LOCK?1:0;if(PAUSE&&!was)hush();if(!PAUSE&&was)wake()}
  function num(x){return typeof x==='number'&&isFinite(x)}
  function seen(v){if(v&&typeof v==='object'&&!num(v.t)&&(v.on===true||v.t===true))return;ok0=1;okT=Date.now();setNet(0);wrapLDB();
    if(v&&v.on){if(jump(v))return;if(LOCK&&v.t&&v.t!==T)unlock();
      if(v.t&&v.t!==T){T=v.t;DL=0;did=0;SET=v.set||''}
      if(v.d){var l=num(v.left)?v.left:+v.d;   /* 沒有 left ＝ 從 現在 起 算 一整場（平板 的 時鐘 不準 也 不會 提早 鎖）*/
        if(num(v.left)){if(Math.abs((Date.now()+l)-DL)>3000||!DL)DL=Date.now()+l}else if(!DL)DL=Date.now()+l}
      save();if(v.fin===1&&SET!=='az')end('time');return}
    /* on ＝ 0 或 沒有：這一台 看過 這一場（或 3 小時 內 的 一場）＝ 鎖 */
    if(LOCK){if(why!=='end'){why='end';draw()}return}
    var t=v&&v.t;if(t&&(t===T||Date.now()-(+t)<3*36e5)){T=t;save();end('end')}}
  function ask(){var u=URL0();if(!u)return;fetch(u+'/rooms/'+room+'/cr.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(seen,function(){})}
  setInterval(function(){ask();
    if(LOCK)draw();
    if(!LOCK&&DL&&SET!=='az'&&Date.now()>DL+2000)end('time');
    if(ok0&&!LOCK){var g=Date.now()-okT;setNet(g>30000?2:g>10000?1:0)}},1200);
  ask();
  if(ss(K+'_l')&&ss(K+'_l')===String(T))setTimeout(function(){ask()},50);
  return {on:function(){return !!LOCK},st:function(){return {lock:LOCK,why:why,t:T,dl:DL,pause:PAUSE}}};
})();
