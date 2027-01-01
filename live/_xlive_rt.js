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
  if(Object.prototype.hasOwnProperty.call(m,set))return m[set];if(set==='g25'||set==='az'||/^f2[a-egr]$/.test(set||''))return 'g3mid/index.html';return (g4?'midterm':'g3mid')+'/index.html'}
/* 金色的鎖頭（o ＝ 打開的）：大螢幕右上角的〔上鎖〕〔開鎖〕、平板鎖住的畫面都用這一個 */
function LVLOCK(o){return '<svg class="lvk'+(o?' o':'')+'" viewBox="0 -4 120 136" aria-hidden="true"><defs><linearGradient id="lvkA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".42" stop-color="#FFD24A"/><stop offset="1" stop-color="#E39A00"/></linearGradient><linearGradient id="lvkB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8FA0C8"/><stop offset=".45" stop-color="#F4F7FF"/><stop offset="1" stop-color="#7C8CB4"/></linearGradient></defs>'+
  '<g class="sh" fill="none" stroke-linecap="round"'+(o?' transform="rotate(-32 32 68)"':'')+'><path d="M32 72V42a28 28 0 0 1 56 0v'+(o?8:30)+'" stroke="#3B4668" stroke-width="18"/><path d="M32 72V42a28 28 0 0 1 56 0v'+(o?8:30)+'" stroke="url(#lvkB)" stroke-width="12"/></g>'+
  '<rect x="12" y="58" width="96" height="70" rx="17" fill="url(#lvkA)" stroke="#7A4B00" stroke-width="4"/><rect x="21" y="65" width="78" height="18" rx="9" fill="#fff" opacity=".42"/><circle cx="60" cy="88" r="10.5" fill="#5A3600"/><path d="M60 90l8 24H52z" fill="#5A3600"/></svg>'}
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
/*LOCK*/
/* ── 2027-01-01 ⏸ 平板的時間真的停住（總清單 1-21；計畫 live/2027-01-01_上鎖開鎖_計畫.md）──
 * 老師按〔🔒 上鎖〕➜ 網頁自己的 setTimeout、setInterval、requestAnimationFrame 全部停住（記下還剩多久），Date.now()、performance.now() 停在那一刻；
 * 〔🔓 開鎖〕➜ 從剩下的時間接著跑，網頁不知道停過（以後它的時鐘比真的慢「停住的總時間」；重新整理 ＝ 歸零）。
 * 下面的 XEND 一律用真的時鐘（XWP.now／st／si）：停住的時候也繼續問老師的電腦。網址沒有 ?live= 的網頁（在家練習）完全不裝。 */
var XWP=(function(){
  var W=window,D0=Date.now,PF=W.performance,P0=PF&&PF.now,sT=W.setTimeout,cT=W.clearTimeout,sI=W.setInterval,cI=W.clearInterval,rA=W.requestAnimationFrame,cA=W.cancelAnimationFrame;
  var L={},N=1e9,H=0,PH=0,DT=0,DP=0,AN=[],ins=0;   /* L ＝ 還沒到時間的；H ＝ 停住的那一刻；DT、DP ＝ 一共停了多久；號碼從 1e9 開始，不會跟瀏覽器自己的撞到 */
  function now(){return D0.call(Date)}
  function pn(){return P0?P0.call(PF):now()}
  function run(r){r.f.apply(W,r.a||[])}
  function arm(r){var m=r.rem;r.t=pn();
    if(r.k==='r')r.n=rA.call(W,function(ts){delete L[r.id];r.f.call(W,ts-DP)});
    else if(r.k==='i'&&m==null)r.n=sI.call(W,function(){r.t=pn();run(r)},r.ms);
    else r.n=sT.call(W,function(){if(r.k==='i'){r.rem=null;arm(r)}else delete L[r.id];run(r)},m==null?r.ms:m)}
  function off(r){if(r.n)(r.k==='r'?cA:r.k==='i'&&r.rem==null?cI:cT).call(W,r.n);r.n=0}
  function put(k,f,ms,a){var r={id:++N,k:k,f:f,ms:Math.max(0,+ms||0),a:a&&a.length>2?[].slice.call(a,2):null,rem:null,n:0,t:0};L[r.id]=r;if(!H)arm(r);return r.id}
  function clr(id){var r=L[id];if(r){delete L[id];off(r)}else if(id>0&&id<1e9)cT.call(W,id)}
  function install(){if(ins)return;ins=1;
    W.setTimeout=function(f,ms){return typeof f==='function'?put('t',f,ms,arguments):sT.apply(W,arguments)};
    W.setInterval=function(f,ms){return typeof f==='function'?put('i',f,ms,arguments):sI.apply(W,arguments)};
    W.clearTimeout=clr;W.clearInterval=clr;
    if(rA&&cA){W.requestAnimationFrame=function(f){return put('r',f)};W.cancelAnimationFrame=function(id){if(L[id])clr(id);else cA.call(W,id)}}
    try{Date.now=function(){return (H||now())-DT}}catch(e){}
    try{if(P0)PF.now=function(){return (H?PH:pn())-DP}}catch(e){}}
  function freeze(){var id,r,p;if(!ins||H)return;H=now();PH=pn();
    for(id in L){r=L[id];if(!r.n)continue;p=r.rem==null?r.ms:r.rem;off(r);if(r.k!=='r')r.rem=Math.max(0,p-(PH-r.t))}
    AN=[];try{document.getAnimations().forEach(function(a){if(a.playState==='running'){a.pause();AN.push(a)}})}catch(e){}}
  function thaw(){var id;if(!H)return;DT+=now()-H;DP+=pn()-PH;H=0;for(id in L)if(!L[id].n)arm(L[id]);
    AN.forEach(function(a){try{if(a.playState==='paused')a.play()}catch(e){}});AN=[]}
  return {install:install,freeze:freeze,thaw:thaw,now:now,st:function(f,m){return sT.call(W,f,m)},ct:function(i){cT.call(W,i)},si:function(f,m){return sI.call(W,f,m)},on:function(){return !!H},off:function(){return DT}};
})();
/* ── 2026-12-21 第一百四十三次：🔒 結束鎖；2027-01-01（總清單 1-21）：老師的〔🔒 上鎖〕〔🔓 開鎖〕──
 * 只有 網址 有 ?live=0班 的作答頁，和學生等待頁 live/index.html（window.XENDW＝1，登入以後才知道哪一班：XEND.room('0402')）才 開。自己 每 1.2 秒 問 rooms/0班/cr，不 靠 網頁 自己 的 輪詢。
 *   ⚠️ 2026-12-23 第一百四十五次：**不可以 加 ?shallow=true**——真的 Firebase 會 把 每 一格 都 回答 true（fin:true ＝「時間 到」）➜ 12/22 四年 10 班 全班 一 進去 就 被 鎖。資料 不是 數字 的 on／t ＝ 一律 不 理。
 * 【結束鎖 LOCK】
 * ① 老師 按〔⏹ 結束〕（on ＝ 0）或 時間 到（fin ＝ 1）➜ 先 叫 xForce()（已經 答 的 送 出 去）➜ 0.6 秒 內：全部 聲音 停（語音、音效、錄音）、整個 畫面 蓋 上 深色 鎖，不能 關、不能 點 後面。
 * ② 平板 自己 的 時鐘：老師 開始 時 給 的「還剩 多久」＝ 平板 自己 算 結束 時間；斷線 也 會 準時 鎖（多 等 2 秒 給 大螢幕 先 說）。
 * ③ 重新 整理、螢幕 關掉 再 開 ＝ 第一件 事 先 問「結束 了 嗎」，結束 了 直接 是 鎖 的 畫面（3 小時 內 的 那 一場）。
 * ④ 連續 10 秒 問 不到 ＝ 上面「📶 連不到 老師」；30 秒 ＝ 先 停 聲音、暫停 作答，連上 了 再 繼續（從來 沒 連上 過 ＝ 不 管）。
 * ⑤ 鎖 了 以後 寫 rooms/0班/crp、cra 的 一律 不 送（大螢幕 排行榜、頒獎 不 算 結束 後 的 答案：老師 Q2 甲）。
 * ⑥ 鎖 好 了 寫 rooms/0班/lk/5碼 ＝ 那一場 的 t ➜ 大螢幕「🔒 N 台 鎖好 了／還 沒 回應：07、19」。
 * ⑦ 2027-01-01：沒有任何按鈕；一直鎖到全班錯題分析、頒獎典禮都結束、或老師按〔🔓 開鎖〕（大螢幕寫 cr.ul ＝ 1）➜ 自己回等待頁。cr 裡沒有 ul ＝ 老師的電腦還開著舊的大螢幕 ➜ 照舊，老師結束以後給〔⬅ 回現場任務〕。
 * 例外：🔠 A～Z（set az）時間 到 以後 還 有 統整＋第二次 ➜ 只 在 老師 按〔⏹ 結束〕（on ＝ 0）才 鎖。
 * 【老師的鎖 HOLD】cr.lk ＝ {on:1, t:按的時間} ➜ 整片蓋住、點不到、沒有聲音、沒有按鈕，時間一起停住（XWP）；重新整理、離開再回來 ＝ 還是鎖。cr.lk 不見了 ➜ 做到一半的 3、2、1 從同一題繼續，還沒開始的馬上打開。鎖好了寫 lk/5碼 ＝ lk.t。
 * 【老師的電腦關掉了】大螢幕每 30 秒寫一次 rooms/0班/hb；鎖住的時候看它：10 分鐘都沒有變 ➜ 平板自己打開（不會一直鎖到放學）。
 * 網頁收得到的通知：window 事件 xhold（detail 1 ＝ 鎖了、0 ＝ 打開了）➜ 錄音、口說的那一次重新來（review2/_rec.js、score/_say.js、snd/app.js）。
 * 鎖 住 以後：老師 開 新 的 一場（t 不一樣）＝ 自己 解鎖。量測 live/_verify_end.js（結束鎖）、live/_verify_hold.js（上鎖、開鎖）。 */
var XEND=(function(){
  var M=/[?&]live=(\d{4})/.exec(location.search),room=M&&M[1]||'',WT=!!window.XENDW,off={on:function(){return false},st:function(){return null},room:function(){},now:function(){return Date.now()},si:function(f,m){return setInterval(f,m)}};
  if(!room&&!WT||window.__NOENDLOCK)return off;
  XWP.install();var NOW=XWP.now,ST=XWP.st;
  var URL0=function(){return String(window.LIVE_DB||'').replace(/\/+$/,'')};
  var K='',LOCK=0,HOLD=0,RUN=0,CD=0,CDT=0,PAUSE=0,GO=0,T=null,SET='',DL=0,ok0=0,okT=0,UL,why='',ACs=[],STR=[],MED=[],did=0,RP=null,SG='',hbV=null,hbT=0,hbA=0,hbN=0,PQ=[],HC=[],MT=[],GQ=[],SRs=[],SQ=[],PD={},TD={},CV=0,GOT=0,LT=0,GR=0;
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
  function num(x){return typeof x==='number'&&isFinite(x)}
  function save(){ss(K,JSON.stringify({t:T,d:DL,s:SET}))}
  /* 聲音：記住 每一個 播放器、AudioContext、麥克風。結束鎖 ＝ 全部 停、不能 再 播；老師的鎖 ＝ 先停住，開鎖以後接著播（鎖住的時候要播的，開鎖以後才播） */
  try{var HP=HTMLMediaElement.prototype,P0=HP.play,Z0=HP.pause;HP.play=function(){if(LOCK||PAUSE){try{this.pause()}catch(e){}return Promise.resolve()}if(HOLD){if(PQ.indexOf(this)<0)PQ.push(this);return Promise.resolve()}if(MED.indexOf(this)<0){MED.push(this);if(MED.length>80)MED.shift()}return P0.apply(this,arguments)};
    HP.pause=function(){var i=HOLD?PQ.indexOf(this):-1;if(i>=0)PQ.splice(i,1);return Z0.apply(this,arguments)}}catch(e){}
  try{var A0=window.AudioContext||window.webkitAudioContext;if(A0){var W=function(a){var c=a===undefined?new A0():new A0(a);ACs.push(c);try{var r0=c.resume;c.resume=function(){if(HOLD||LOCK){if(HC.indexOf(c)<0)HC.push(c);return Promise.resolve()}return r0.call(c)}}catch(e){}if(HOLD)nap(c);return c};W.prototype=A0.prototype;window.AudioContext=W;if(window.webkitAudioContext)window.webkitAudioContext=W}}catch(e){}
  function nap(c){try{if(c.state==='closed')return;if(HOLD&&HC.indexOf(c)<0)HC.push(c);var p=c.suspend();if(p&&p.then)p.then(null,function(){})}catch(e){}}
  try{var MD=navigator.mediaDevices;if(MD&&MD.getUserMedia){var G0=MD.getUserMedia.bind(MD),gum=function(c){return G0(c).then(function(s){STR.push(s);if(HOLD)mute(s);return s})};
    MD.getUserMedia=function(c){if(LOCK)return Promise.reject(new Error('ended'));if(HOLD)return new Promise(function(y,n){GQ.push(function(){gum(c).then(y,n)})});return gum(c)}}}catch(e){}
  function mute(s){try{s.getTracks().forEach(function(t){if(t.readyState==='live'&&t.enabled){t.enabled=false;MT.push(t)}})}catch(e){}}
  try{if(window.speechSynthesis){var SP0=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=function(u){if(LOCK||PAUSE||HOLD)return;return SP0(u)}}}catch(e){}
  /* 語音辨識（平板聽學生說話）：鎖住 ＝ 停掉，不可以把老師講課當成學生說的 */
  try{['SpeechRecognition','webkitSpeechRecognition'].forEach(function(k){var C=window[k];if(!C)return;var F=function(){var r=new C(),s0=r.start;SRs.push(r);if(SRs.length>12)SRs.shift();r.start=function(){if(LOCK||HOLD){if(HOLD)SQ.push(function(){s0.call(r)});return}return s0.call(r)};return r};F.prototype=C.prototype;window[k]=F})}catch(e){}
  function hush(){MED.concat([].slice.call(document.querySelectorAll('audio,video'))).forEach(function(a){try{a.pause()}catch(e){}});try{speechSynthesis.cancel()}catch(e){}
    ACs.forEach(nap);STR.forEach(function(s){try{s.getTracks().forEach(function(t){t.stop()})}catch(e){}})}
  function wake(){ACs.forEach(function(c){try{if(c.state==='closed')return;var p=c.resume();if(p&&p.then)p.then(null,function(){})}catch(e){}})}
  /* ⑤ 鎖 了 以後 不 送 排行榜 的 答案（老師的鎖照樣送：那是鎖以前答的）*/
  function wrapLDB(){if(typeof LDB==='undefined'||LDB.__xend)return;LDB.__xend=1;['set','patch','must'].forEach(function(f){var o=LDB[f];if(!o)return;LDB[f]=function(){var p=String(f==='must'?arguments[1]:arguments[0]);if(LOCK&&/\/(crp|cra)\//.test(p))return Promise.resolve(false);return o.apply(LDB,arguments)}})}
  /* 畫面 */
  var css='#xendL,#xholdL{position:fixed!important;inset:0!important;z-index:2147483647!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2.4vh;background:#080A20!important;color:#fff;text-align:center;padding:20px;font-family:system-ui,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;touch-action:none;visibility:visible!important;opacity:1!important}'+
    '#xholdL{background:radial-gradient(ellipse at 50% 42%,#26357F 0,#111838 46%,#070A1E 100%)!important;gap:2vh}'+
    '#xendL .x1{font-size:clamp(80px,15vh,160px);line-height:1}#xendL .x2{font-size:clamp(44px,7.5vh,84px);font-weight:900;color:#FFD54A}#xendL .x3{font-size:clamp(28px,4.4vh,46px);font-weight:700}#xendL .x4{font-size:clamp(22px,3.2vh,32px);color:#C9CFFF}'+
    '#xendL .x3 b{display:inline-block;animation:xendE 1.6s infinite}@keyframes xendE{50%{transform:translateY(-8px)}}'+
    '#xholdL .h1{width:min(34vh,34vw,330px);line-height:0;filter:drop-shadow(0 1.4vh 2.4vh rgba(0,0,0,.55))}#xholdL .h1 svg,#xendL .x1 svg{width:100%;height:auto;overflow:visible}#xendL .x1.k{width:min(24vh,26vw,230px)}'+
    '#xholdL .h2{font-size:clamp(46px,min(10vh,10vw),112px);font-weight:900;line-height:1.15;color:#FFE07A;letter-spacing:.04em}#xholdL .h3{font-size:clamp(26px,min(4.4vh,4.6vw),46px);font-weight:700;line-height:1.3;color:#D5DEFF}#xholdL .h9{font-size:clamp(120px,min(34vh,34vw),320px);font-weight:900;line-height:1;color:#8BFFB0;animation:xhN .7s cubic-bezier(.2,1.4,.4,1)}@keyframes xhN{0%{transform:scale(.4);opacity:.2}60%{transform:scale(1.06);opacity:1}100%{transform:scale(1)}}'+
    '.lvk .sh{animation:lvkS .5s cubic-bezier(.3,1.5,.5,1) both}.lvk .sh{transform-origin:0 0}.lvk.o .sh{animation-name:lvkO}@keyframes lvkS{0%{transform:translateY(-17px)}100%{transform:none}}@keyframes lvkO{0%{transform:translate(32px,68px) rotate(0deg) translate(-32px,-68px)}100%{transform:translate(32px,68px) rotate(-32deg) translate(-32px,-68px)}}'+
    '#xendL button{min-height:84px;min-width:min(420px,80vw);border:0;border-radius:26px;background:#2BB673;color:#fff;font-size:clamp(28px,4vh,42px);font-weight:800;margin-top:1vh}'+
    '#xendN{position:fixed;top:0;left:0;right:0;z-index:2147483646;display:none;padding:10px;text-align:center;background:#B3261E;color:#fff;font:800 clamp(24px,3.6vh,36px)/1.25 system-ui,sans-serif}#xendN.on{display:block}'+
    '#xendP{position:fixed;inset:0;z-index:2147483645;display:none;align-items:center;justify-content:center;flex-direction:column;gap:2vh;background:rgba(20,10,10,.9);color:#fff;font:800 clamp(30px,5vh,52px)/1.3 system-ui,sans-serif;text-align:center;padding:20px}#xendP.on{display:flex}';
  function addCss(){if(document.getElementById('xendS'))return;var s=document.createElement('style');s.id='xendS';s.textContent=css;(document.head||document.documentElement).appendChild(s)}
  function root(){var p=location.pathname,i=p.search(/\/(g3mid|midterm|vs|g3l34|g4l34|g3sent|g4sent|g3l3|g4l3|phonics|review2|spell|snd|lesson|dream|live)\//);return i<0?'../':p.slice(0,i+1)}
  function home(){location.replace(root()+'live/index.html')}
  /* 老師開了別的任務，這一頁不是那個任務的網頁 ＝ 已經答的先送出，自己跳過去（量測 live/_verify_jump.js）*/
  var JP=0;function here(){var r=root(),p=location.pathname;if(r==='../')return '';p=p.slice(r.length);return /\.html$/.test(p)?p:p.replace(/\/?$/,'/')+'index.html'}
  function jump(v){var h=here(),to;if(JP)return 1;if(!v.set||typeof LVPAGE!=='function'||NOW()-(+v.t||0)>4*36e5||!/^(g3mid|midterm|vs|spell|snd|g3l34|g4l34|g3sent|g4sent)\/index\.html$|^g3l3\/b\d\/index\.html$|^phonics\/(games|go|map|map4)\.html$|^review2\/secret\.html$/.test(h))return 0;to=LVPAGE(v.set,room,v.pk);if(to===h)return 0;
    JP=1;var h1=v.lk&&v.lk.on&&num(v.lk.t)?v.lk.t:0;if(HOLD)open();if(h1)ss(K+'_h',String(h1));var f=0;try{f=!LOCK&&window.xForce?window.xForce():0}catch(e){}ST(function(){location.replace(root()+to+'?live='+room)},f?900:60);return 1}
  function box(id,h){if(!document.body)return;addCss();var o=document.getElementById(id);if(!h){if(o&&o.parentNode)o.parentNode.removeChild(o);return}
    if(!o){o=document.createElement('div');o.id=id;o.setAttribute('role','alertdialog')}
    if(o.__h!==h){o.innerHTML=h;o.__h=h;var b=o.querySelector('#xendH');if(b)b.addEventListener('click',function(){location.href=root()+'live/index.html'})}
    if(o.parentNode!==document.body||document.body.lastElementChild!==o)document.body.appendChild(o)}
  function draw(){
    if(LOCK||CV)box('xendL',GO?'<div class="x1 k">'+LVLOCK(1)+'</div><div class="x2">開鎖了！</div><div class="x3">回到現場任務…</div>':'<div class="x1'+(why==='time'?'">⏰':' k">'+LVLOCK(0))+'</div><div class="x2">'+(why==='time'?'時間到！':'老師結束了')+'</div><div class="x3"><b>👀</b> 請看大螢幕</div><div class="x4">📝 你答過的題目都送出去了</div>'+(why==='end'&&UL===undefined?'<button type="button" id="xendH">⬅ 回現場任務</button>':''));
    if(HOLD)box('xholdL',CD?'<div class="h1" style="width:min(20vh,20vw,190px)">'+LVLOCK(1)+'</div><div class="h9">'+CD+'</div><div class="h3">從剛剛的地方繼續</div>':'<div class="h1">'+LVLOCK(0)+'</div><div class="h2">請看大螢幕</div>'+(RUN?'<div class="h3">⏸ 你的時間也停住了</div>':''))}
  function block(e){var ty=e.type;if(ty==='pointerdown')PD[e.pointerId]=e.target;else if(ty==='pointerup')delete PD[e.pointerId];else if(ty==='touchstart')tou(e,1);else if(ty==='touchend')tou(e,0);
    if(!(LOCK||PAUSE||HOLD))return;var L=document.getElementById('xendL');if(L&&L.contains(e.target)&&LOCK)return;if(e.cancelable)e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation()}
  function tou(e,on){var c=e.changedTouches||[],i,t;for(i=0;i<c.length;i++){t=c[i];if(on)TD[t.identifier]={identifier:t.identifier,target:t.target,clientX:t.clientX,clientY:t.clientY,pageX:t.pageX,pageY:t.pageY};else delete TD[t.identifier]}}
  ['click','dblclick','pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchend','touchmove','keydown','keyup','input','change','submit','dragstart','drop','contextmenu','wheel','gesturestart'].forEach(function(t){document.addEventListener(t,block,{capture:true,passive:false});window.addEventListener(t,block,{capture:true,passive:false})});
  window.addEventListener('pointercancel',function(e){delete PD[e.pointerId]},true);window.addEventListener('touchcancel',function(e){tou(e,0)},true);
  /* 鎖的那一刻手指還按著（拖曳到一半）➜ 告訴網頁「手指拿走了」，東西回到原位 */
  function letgo(){var id,t,ev;for(id in PD)try{PD[id].dispatchEvent(new PointerEvent('pointercancel',{pointerId:+id,bubbles:true,pointerType:'touch',isPrimary:true}))}catch(e){}
    for(id in TD)try{t=TD[id];ev=new Event('touchcancel',{bubbles:true});ev.changedTouches=[t];ev.touches=[];ev.targetTouches=[];t.target.dispatchEvent(ev)}catch(e){}PD={};TD={};
    try{var a=document.activeElement;if(a&&a!==document.body&&a.blur)a.blur()}catch(e){}}
  function myId(){var v=null;try{v=JSON.parse(localStorage.getItem('score_last')||'null')}catch(e){}return v?String(v):''}
  function get(p){return fetch(URL0()+'/rooms/'+room+'/'+p+'.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()})}
  /* 「我鎖好了」：寫成功才算，沒有成功下一次再寫 */
  function rep(t){var id=myId(),k=t+'|'+id,u=URL0();if(!u||!id||!num(t)||RP===k||rep.b)return;rep.b=1;fetch(u+'/rooms/'+room+'/lk/'+id+'.json',{method:'PUT',cache:'no-store',body:JSON.stringify(t)}).then(function(r){rep.b=0;if(r.ok)RP=k},function(){rep.b=0})}
  function end(w){if(LOCK||did)return;why=w;if(HOLD){CV=1;draw();open();hush()}did=1;var f=0;try{f=window.xForce?window.xForce():0}catch(e){}if(f)window.__XSENT=1;
    ST(function(){LOCK=1;CV=0;window.__LIVEEND=w;hush();draw();rep(T);ss(K+'_l',String(T||''))},f?600:150)}
  /* 老師 開 新 的 任務 ＝ 解鎖（頁面 自己 的 程式 照舊 接 新 任務 或 跳到 對 的 網頁）*/
  function unlock(){LOCK=0;did=0;why='';GO=0;XWP.ct(GOT);window.__LIVEEND=0;box('xendL','');ss(K+'_l','');wake()}
  /* 全班錯題分析、頒獎典禮都結束了（或老師按開鎖）➜ 回等待頁。h ＝ 老師又按了上鎖（等待頁一打開就蓋住）；q ＝ 剛打開網頁，不用演「開鎖了」 */
  function leave(h,q){if(GO)return;GO=1;ss(K+'_h',h?String(h):'');draw();GOT=ST(home,q?30:1100)}
  /* 老師按〔🔒 上鎖〕*/
  function hold(t,run){var nw=!HOLD;if(LOCK||CV||JP)return;if(!num(t)||!t)t=1;if(CD){XWP.ct(CDT);CD=0}RUN=run?1:0;
    if(nw){letgo();fire(1);HOLD=t;MED.concat([].slice.call(document.querySelectorAll('audio,video'))).forEach(function(a){if(!a.paused&&!a.ended&&PQ.indexOf(a)<0){PQ.push(a);try{Z0.call(a)}catch(e){}}});
      try{speechSynthesis.cancel()}catch(e){}SRs.forEach(function(r){try{r.abort()}catch(e){}});ACs.forEach(function(c){if(c.state==='running')nap(c)});STR.forEach(mute);XWP.freeze()}
    HOLD=t;ss(K+'_h',String(t));draw();rep(t)}
  function fire(d){try{window.dispatchEvent(new CustomEvent('xhold',{detail:d}))}catch(e){}}
  /* 真的打開：時間接著走、聲音接著播 */
  function open(){if(!HOLD)return;XWP.ct(CDT);CD=0;HOLD=0;ss(K+'_h','');box('xholdL','');XWP.thaw();var q=PQ,c=HC,m=MT,g=GQ,s=SQ;PQ=[];HC=[];MT=[];GQ=[];SQ=[];
    m.forEach(function(t){try{t.enabled=true}catch(e){}});
    var up=function(){c.forEach(function(x){try{if(x.state==='running'||x.state==='closed')return;var p=x.resume();if(p&&p.then)p.then(null,function(){})}catch(e){}})};up();
    if(c.length){var once=function(){document.removeEventListener('touchend',once,true);document.removeEventListener('click',once,true);up()};document.addEventListener('touchend',once,true);document.addEventListener('click',once,true)}   /* 有的 iPad 要手指碰一下聲音才回來 */
    q.forEach(function(a){try{var p=P0.call(a);if(p&&p.then)p.then(null,function(){if(a.paused&&!HOLD&&!LOCK)a.dispatchEvent(new Event('ended'))})}catch(e){}});   /* 播不出來 ＝ 當作播完了，不會卡住 */
    g.forEach(function(f){f()});s.forEach(function(f){try{f()}catch(e){}});fire(0)}
  /* 老師按〔🔓 開鎖〕：做到一半的 ➜ 3、2、1；還沒開始的 ➜ 馬上打開 */
  function release(cd){if(!HOLD)return;if(!cd){open();return}if(CD)return;CD=3;ss(K+'_h','');draw();(function nx(){CDT=ST(function(){CD--;if(CD<=0){CD=0;open();return}draw();nx()},750)})()}
  function setNet(s){var n=document.getElementById('xendN'),p=document.getElementById('xendP'),x=LOCK||HOLD;if(!document.body)return;addCss();
    if(!n){n=document.createElement('div');n.id='xendN';n.textContent='📶 連不到 老師…';document.body.appendChild(n)}
    if(!p){p=document.createElement('div');p.id='xendP';p.innerHTML='<div>📶 連不到 老師</div><div style="font-size:.7em">⏸ 先 暫停 作答，連上 了 就 繼續</div>';document.body.appendChild(p)}
    n.classList.toggle('on',s>=1&&!x);p.classList.toggle('on',s>=2&&!x);var was=PAUSE;PAUSE=s>=2&&!x?1:0;if(PAUSE&&!was)hush();if(!PAUSE&&was)wake()}
  /* 老師的電腦還開著嗎（hb ＝ 大螢幕每 30 秒寫一次的時間）。太久沒有問（平板睡著）➜ 先當作開著，問到再說 */
  function hbS(v){hbA=NOW();if(!num(v)||v===hbV)return;if(hbV!=null){hbN=1;hbT=hbA}hbV=v}
  function alive(){if(hbV==null||NOW()-hbA>45000)return true;return hbN?NOW()-hbT<6e5:Math.abs(NOW()-hbV)<72e4}
  function seen(v){if(v&&typeof v==='object'&&!num(v.t)&&(v.on===true||v.t===true))return;
    var first=!ok0,o=v||{},t=o.t,run=!!o.on&&!(o.fin===1&&o.set!=='az'),h=o.lk&&o.lk.on&&num(o.lk.t)?o.lk.t:0,s=h?'h'+h:!run&&o.ul===0?'e'+t:'',gone,mine;
    ok0=1;okT=NOW();UL=o.ul;setNet(0);wrapLDB();
    if(s!==SG){SG=s;if(s&&!first){hbN=1;hbT=okT}}gone=!!s&&!alive();if(gone)h=0;
    if(WT){if(h)hold(h,0);else if(s&&!gone)hold(t,0);else release(0);return}   /* 等待頁 */
    if(o.on){if(jump(o))return;if(LOCK&&t&&t!==T)unlock();
      if(t&&t!==T){if(!h)release(0);T=t;DL=0;did=0;SET=o.set||''}
      if(o.d){var l=num(o.left)?o.left:+o.d;   /* 沒有 left ＝ 從 現在 起 算 一整場（平板 的 時鐘 不準 也 不會 提早 鎖）*/
        if(num(o.left)){if(Math.abs((okT+l)-DL)>3000||!DL)DL=okT+l}else if(!DL)DL=okT+l}
      save();
      if(!run){if(first&&(gone||o.ul===1))leave(h,1);else if(LOCK&&(o.ul===1||gone))leave(h);else end('time');return}
      if(LOCK)return;if(h)hold(h,1);else release(1);return}
    /* on ＝ 0 或 沒有：這一台 看過 這一場（或 3 小時 內 的 一場）＝ 鎖；老師已經開鎖 ＝ 送出以後回等待頁 */
    if(LOCK){if(o.ul===1||gone)leave(h);else if(why!=='end'){why='end';draw()}return}
    mine=t&&(t===T||NOW()-(+t)<3*36e5);
    if(!mine){if(h)hold(h,0);else release(0);return}
    if(o.ul===1&&first){leave(h,1);return}
    T=t;save();end('end')}
  function ask(){var u=URL0(),r=room,g;if(!u||!r)return;g=ok0?null:get('hb');if(g)g.then(null,function(){});get('cr').then(function(v){if(r!==room)return;if(!g){seen(v);return}g.then(function(x){hbS(x)},function(){}).then(function(){if(r===room)seen(v)})},function(){if(g)g.then(null,function(){})})}
  /* 哪一班：作答頁 ＝ 網址；等待頁 ＝ 登入以後（登出 ＝ 空的）*/
  function setRoom(r){r=String(r||'');if(HOLD&&r!==room)open();room=r;K='xend_'+r;T=null;DL=0;SET='';did=0;ok0=0;SG='';hbV=null;hbT=hbA=hbN=0;if(!r)return;
    if(!WT)try{var o=JSON.parse(ss(K)||'null');if(o&&num(o.t)){T=o.t;DL=+o.d||0;SET=o.s||''}}catch(e){}   /* 等待頁沒有作答 ➜ 不用自己算結束時間 */
    var h=+ss(K+'_h')||0;if(h){hold(h,0);if(!document.body)document.addEventListener('DOMContentLoaded',draw)}   /* 鎖著的時候重新整理 ➜ 一打開就蓋住，不會閃一下 */
    ask()}
  XWP.si(function(){var nw=NOW();if(LT&&nw-LT>6000)GR=nw+6000;LT=nw;if(!room)return;ask();if(SG&&nw-hbA>20000)get('hb').then(hbS,function(){});
    if(LOCK||HOLD){draw();if(LOCK&&!GO)rep(T);else if(HOLD&&!CD)rep(HOLD);return}
    if(DL&&ok0&&SET!=='az'&&nw>DL+2000&&nw>GR)end('time');
    if(ok0){var g=NOW()-okT;setNet(g>30000?2:g>10000?1:0)}},1200);
  setRoom(room);
  return {on:function(){return !!LOCK},st:function(){return {lock:LOCK,why:why,t:T,dl:DL,pause:PAUSE,hold:HOLD,cd:CD,go:GO}},room:setRoom,now:NOW,si:XWP.si};
})();
