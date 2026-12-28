/* reading/_app.js — 🎤 朗讀 比賽 練功 秘笈 的 程式（_build.js 讀 進去，資料、6 招、靜音 檔 由 build 換掉；RDK ＝ reading/_card_rt.js 分析 卡）
 * 2026-12-17 第一百二十四次：主 畫面 ＝ 引導式「🗺 練功 路線」（一關 一關、每 一段 ① 聽 ➜ ② 跟著 唸 ➜ ③ 錄音 ➜ ④ 分數，自動 往下）；
 * 每 錄 完 一句 ＝ 立刻 送 一筆 成績＋記 在 這 台（📒 紀錄）；原本 的 全文 聽／一句 一句 練／6 招 一覽 ＝〔📋 自由 練習〕（?free=all|rec|tip）。規格 reading/CLAUDE.md 最上面。 */
var DATA=__DATA__,TIPS=__TIPS__,QS=location.search,LVQ=(/[?&](live=[^&#]*)/.exec(QS)||[])[1]||'',LVA=LVQ?'&'+LVQ:'',HASG=/[?&]g=[34]/.test(QS),G=SCG,
  FREE=(/[?&]free=(tip|all|rec)/.exec(QS)||[])[1]||(/[?&]tab=(all|rec)/.exec(QS)||[])[1]||'',TAB=FREE||'all',
  ZH=1,TIP=1,SPS=[.5,.6,.7,.8,.9,1],SPD=(function(){var v=0;try{v=+localStorage.getItem('rdspd')}catch(e){}return [.5,.6,.7,.8,.9,1].indexOf(v)<0?__SPD0__:v})(),AU=null,PLAY=null,SPK={},PAU={},MD='0',WZH=false;
/* 🔊 示範的聲音（老師 2026-12-27 訊息 92 第 6 點：「朗讀比賽的示範聲音：B + C : 提供學生切換選擇」）：b 女生、c 男生；au/b、au/c 各一份，記在這台（rdvc）。
 * 打分數也用「現在選的聲音」當標準（學生學的是哪一個聲音，語調就跟哪一個比）。*/
var VCS=[['b','女生'],['c','男生']],VC=(function(){var v='';try{v=localStorage.getItem('rdvc')}catch(e){}return v==='c'?'c':'b'})();
function vcUse(){[3,4].forEach(function(g){DATA[g].segs.forEach(function(s,i){s.au='au/'+VC+'/g'+g+'_'+(i<9?'0':'')+(i+1)+'.mp3';s.d=(VC==='c'?s.dc:s.db)||s.d})})}
vcUse();
function vcSet(v){if(v===VC)return 0;VC=v;try{localStorage.setItem('rdvc',v)}catch(e){}vcUse();[].forEach.call(document.querySelectorAll('.spb [data-vc]'),function(b){b.classList.toggle('on',b.dataset.vc===v)});return 1}
/* 🔊 唸的速度（第一百五十次 老師：「學生聽每一句發音的頁面，請增加：速度調整的按鈕」）：6 個數字，點一個 ＝ 馬上用那個速度再唸一次；記在這台（rdspd），之後每一句都用這個速度 */
function spN(v){return v===1?'1.0':String(v)}function spL(v){return '速度 '+spN(v)}
function spBar(){return '<div class="spb"><span class="spg" role="group" aria-label="示範的聲音"><span class="spt">🔊 聲音</span>'+VCS.map(function(v){return '<button data-vc="'+v[0]+'" class="'+(v[0]===VC?'on':'')+'">'+v[1]+'</button>'}).join('')+'</span><span class="spg" role="group" aria-label="唸的速度"><span class="spt">速度</span><i>慢</i>'+SPS.map(function(v){return '<button data-sp="'+v+'" class="'+(v===SPD?'on':'')+'" aria-label="速度 '+spN(v)+'">'+spN(v)+'</button>'}).join('')+'<i>快</i></span></div>'}
function spSet(v){SPD=v;SPK={};try{localStorage.setItem('rdspd',String(v))}catch(e){}[].forEach.call(document.querySelectorAll('.spb [data-sp]'),function(b){b.classList.toggle('on',+b.dataset.sp===v)});[].forEach.call(document.querySelectorAll('[data-sk]'),function(b){b.textContent=spL(v)});var c=$('#spc');if(c)c.textContent=spL(v)}
var STEP=null;
function $(s){return document.querySelector(s)}function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function me(){return typeof SCID!=='undefined'&&SCID?String(SCID):''}
function key(){return 'rdc'+G+':'+(me()||'x')}function best(){try{return JSON.parse(localStorage.getItem(key())||'{}')||{}}catch(e){return {}}}function saveB(b){try{localStorage.setItem(key(),JSON.stringify(b))}catch(e){}}
function col(v){return v>=90?'#1F9D57':v>=80?'#2E7D32':v>=70?'#C9A100':'#C0392B'}
/* 句子 ➜ 一個 字 一個 span（*重音* 橘色）＋停頓 記號：逗號 後 ｜（短 停）、句點／問號／驚嘆號 後 ‖（長 停）；句點、問號 後 ↘（只 在 引導式 畫面 顯示）；q ＝ 引號 裡 的 字 */
function words(en){var out=[],i=0,inq=0;en.split(' ').forEach(function(t){var st=/\*/.test(t),w=t.replace(/\*/g,'');if(/^[“"]/.test(w))inq=1;out.push({w:w,st:st,i:i++,q:inq});if(/[”"][.,!?…]*$/.test(w))inq=0});return out}
function sHTML(en,weak,sg,tail){return '<span class="wl">'+words(en).map(function(x){var p=/[,]$|[,][”"]$/.test(x.w)?'<span class="pz">｜</span>':/[.!?…][”"]?$/.test(x.w)?'<span class="pz l">‖</span>'+(/[.?][”"]?$/.test(x.w)?'<span class="dnx">↘</span>':''):'',t=esc(x.w);
  if(tail)t=t.replace(/(n’t|ed)(?=[^A-Za-z]*$)/,'<b class="tl">$1</b>');
  return (p?'<span class="wp">':'')+'<span class="w'+(x.st?' st':'')+(x.q?' q':'')+(weak&&weak[x.i]?' weak':'')+'" data-i="'+x.i+'"><span class="wt">'+t+'</span>'+(sg&&sg.wz?'<span class="wzz">'+sg.wz[x.i]+'</span><span class="wg">'+(esc(sg.wg[x.i])||'&nbsp;')+'</span>':'')+'</span>'+p+(p?'</span>':'')}).join(' ')+'</span>'}
/* 🔊 一個 共用 的 播放器（iPad：手指 第一次 碰 畫面 就 解鎖，之後 自動 播 才 不會 被 擋）*/
var SH=null,PTOK=0,UNL=0,SIL='__SIL__',PAUSED=false,RUN=0;
function sh(){if(!SH){SH=new Audio();SH.preload='auto'}return SH}
function unlock(){if(UNL)return;UNL=1;try{var a=sh();if(!a.getAttribute('src')){a.src=SIL;var p=a.play();if(p&&p.catch)p.catch(function(){})}}catch(e){}}
document.addEventListener('pointerdown',unlock,true);document.addEventListener('click',unlock,true);
function clrHi(){[].forEach.call(document.querySelectorAll('.w.hi'),function(e){e.classList.remove('hi')})}
function stop(){PTOK++;if(SH){try{SH.pause()}catch(e){}SH.onended=SH.onerror=null}AU=null;PLAY=null;clrHi()}
/* 唸 一段：唸 到 哪 個 字 那 個 字 亮（照 字母 數 估 時間）。聲音 被 擋／檔案 壞 ＝ 照 時間 走（字 照 樣 亮），不會 卡住；另外 有 安全 計時 */
function play(g,k,cb,host,rate){stop();var tok=PTOK,s=DATA[g].segs[k],a=sh(),done=0,sp=rate||SPK[k]||SPD,W=host?host.querySelectorAll('.w'):[],L=words(s.en).map(function(x){return x.w.replace(/[^A-Za-z']/g,'').length+1}),T=L.reduce(function(a,b){return a+b},0),tk=null,sim=0,el=0,last=Date.now();
  var fin=function(){if(done)return;done=1;clearInterval(tk);if(tok!==PTOK)return;PAU[k]=0;var pb=document.querySelector('.sc[data-k="'+k+'"] [data-pa]');if(pb){pb.textContent='⏸';pb.classList.remove('on')}[].forEach.call(W,function(e){e.classList.remove('hi')});PLAY=null;cb&&cb()};
  a.onended=fin;a.onerror=function(){if(tok===PTOK)sim=1};a.src=s.au;a.defaultPlaybackRate=sp;a.playbackRate=sp;try{a.preservesPitch=true;a.webkitPreservesPitch=true}catch(e){}
  AU=a;PLAY=a;a.__k=k;a.__arm=function(){};window.__RDSRC=s.au;
  try{var p=a.play();if(p&&p.catch)p.catch(function(e){if(tok===PTOK&&e&&e.name!=='AbortError')sim=1})}catch(e){sim=1}
  tk=setInterval(function(){if(tok!==PTOK){clearInterval(tk);return}var now=Date.now(),pz=PAUSED||PAU[k];if(!pz)el+=now-last;last=now;
    var r=a.playbackRate;if(r&&r<sp)sp=r;var d=(!sim&&a.duration&&isFinite(a.duration))?a.duration:s.d,cur=sim?el/1000*sp:(a.currentTime||0);
    if((sim&&cur>=d)||el>d/sp*1000+4000){fin();return}
    if(W.length){var f=Math.max(0,(cur-.15)/Math.max(.3,d-.35)),acc=0,j=0;for(;j<L.length;j++){acc+=L[j];if(acc/T>=f)break}[].forEach.call(W,function(e,n){e.classList.toggle('hi',n===Math.min(j,W.length-1)&&!pz&&(sim||!a.paused))})}},60)}
/* ══════════ 引導式：🗺 練功 路線 ══════════ */
var MIC,RUNX=null,LIST=[],REP=0,ENDV=null,SEGT=0,TRY=0,RECON=0,MODE='',CDI=0,SIL3=0;
function sid(){return me()||'x'}
function lsG(n){try{return JSON.parse(localStorage.getItem(n+G+':'+sid())||'null')}catch(e){return null}}function lsP(n,v){try{localStorage.setItem(n+G+':'+sid(),JSON.stringify(v))}catch(e){}}
function today(){return new Date().toDateString()}
function STG(){return DATA[G].stg}function segsOf(st){var L=[],i;if(st==='f'){for(i=0;i<DATA[G].segs.length;i++)L.push(i)}else for(i=STG()[st].a;i<=STG()[st].b;i++)L.push(i);return L}
/* 會 照 暫停 停 下來 的 計時；換 畫面（RUN 變）就 作廢 */
function later(ms,fn){if(window.__RDFAST)ms=ms/window.__RDFAST;/* 量測 用：加快 */var tok=RUN,left=ms,last=Date.now(),id=setInterval(function(){if(tok!==RUN){clearInterval(id);return}var n=Date.now();if(!PAUSED)left-=n-last;last=n;if(left<=0){clearInterval(id);fn()}},40);return id}
function reset(){RUN++;PAUSED=false;clearInterval(CDI);document.body.classList.remove('pzd');stop();if(RECON){RECON=0;try{REC.stop(function(){})}catch(e){}}}
function gpause(v){PAUSED=v;if(PLAY){try{if(v)PLAY.pause();else{var p=PLAY.play();if(p&&p.catch)p.catch(function(){})}}catch(e){}}var b=$('#pz');if(b){b.textContent=v?'▶ 繼續':'⏸ 暫停';b.classList.toggle('on',v)}document.body.classList.toggle('pzd',v)}
function setTop(m){MODE=m;document.body.setAttribute('data-m',m);var home='<a class="tb" href="../'+(G===3?'g3':'g4')+'-review/index.html" aria-label="回 在家 複習">🏠</a>';
  $('#gtop').innerHTML=m==='route'?home+'<button class="tb" id="lg">📒 我 的 紀錄</button><button class="tb" id="fr">📋 自由 練習</button>':m==='free'?'<button class="tb" id="rt">🗺 回 練功 路線</button>'+home+'<a class="tb" href="../index.html">🏠 總首頁</a>':m==='pick'?'<a class="tb" href="../index.html">🏠 總首頁</a>':'<button class="tb" id="rt">🗺 路線</button>'}
function pickG(){setTop('pick');$('#app').innerHTML='<div class="gd mid pick"><h1>🎤 朗讀 比賽 練功 秘笈</h1><h2>👇 請 選 年級</h2><div class="row"><a class="mega" href="'+location.pathname+'?g=3'+LVA+'">三年級<small class="en">Monster Learns Rules</small></a><a class="mega g" href="'+location.pathname+'?g=4'+LVA+'">四年級<small class="en">A Jar of Candy</small></a></div></div>'}
function stDone(){return lsG('rdst')||{}}
function route(){reset();try{if(typeof REC!=='undefined'&&REC.close)REC.close()}catch(e){}RUNX=null;REP=0;setTop('route');
  var S=STG(),ST=stDone(),FIN=lsG('rdfin')||[],cur=-1,i,r=lsG('rdrun');for(i=0;i<S.length;i++)if(!ST[i]){cur=i;break}
  var res=r&&r.day===today()&&r.k>0&&((cur>=0&&r.st===cur)||(cur<0&&r.st==='f'))?r.k:0;
  var lab=cur>=0?(res?'▶ 繼續 第 '+(cur+1)+' 關（第 '+(res+1)+' 段）':'▶ 開始 第 '+(cur+1)+' 關'):(res?'▶ 繼續 🏁 整篇 連著 唸（第 '+(res+1)+' 段）':FIN.length?'🏁 再 驗收 一次（整篇 連著 唸）':'🏁 整篇 連著 唸（總驗收）');
  $('#app').innerHTML='<div class="gd rt"><h1>🎤 朗讀 比賽 練功 秘笈</h1><div class="ttl"><b class="en">'+esc(DATA[G].title)+'</b><span>'+esc(DATA[G].zt)+'｜'+DATA[G].segs.length+' 段｜'+S.length+' 關</span></div>'+
   '<div class="rh">🗺 練功 路線</div><div class="stgs'+(S.length>=6?' n4':'')+'">'+S.map(function(s,j){var d=ST[j],c=d?'done':j===cur?'now':'lock';return '<div class="sg '+c+'"'+(d?' data-sg="'+j+'"':'')+'><b>第 '+(j+1)+' 關</b><span class="nm">'+esc(s.nm)+'</span><small>'+(s.b-s.a+1)+' 段</small><em>'+(d?'✔'+(d.a!=null?' '+d.a+' 分':' 完成'):j===cur?'👉 現在 在 這裡':'🔒')+'</em></div>'}).join('')+
   '<div class="sg '+(cur<0?(FIN.length?'done':'now'):'lock')+'"'+(cur<0&&FIN.length?' data-sg="f"':'')+'><b>🏁</b><span class="nm">整篇 連著 唸</span><small>總驗收</small><em>'+(FIN.length?'✔'+(FIN[FIN.length-1].a!=null?' '+FIN[FIN.length-1].a+' 分':' 完成'):cur<0?'👉 現在 在 這裡':'🔒')+'</em></div></div>'+
   '<div class="row"><button class="mega go" id="go" data-st="'+(cur>=0?cur:'f')+'">'+lab+'</button></div>'+
   '<p class="how">每 一段 都 一樣：① 🎧 聽 ➜ ② 🗣 跟著 唸 ➜ ③ 🎤 錄音 ➜ ④ ⭐ 分數（會 自動 往下）</p>'+
   (MIC===0&&typeof REC!=='undefined'&&REC.supported()?'<p class="nt">🎤 麥克風 沒有 打開：現在 只 能 聽＋跟著 唸。　<button class="tb" id="mictry">🎤 再 試 一次 麥克風</button></p>':'')+
   '<div class="src">📚 為什麼 這樣 練：重複 朗讀（同 一篇 唸 好幾 次）能 讓 唸 得 更 流暢 — Therrien（2004）後設 分析 https://doi.org/10.1177/07419325040250040801 ；先 聽 示範 再 唸、注意 停頓 和 語調（prosody）— Kuhn & Stahl（2003）https://doi.org/10.1037/0022-0663.95.1.3 （數字 沒有 核對 原文）。</div></div>';
  if(typeof scBar==='function')scBar();scrollTo(0,0)}
/* 🎤 麥克風：在〔▶ 開始〕那 一下（手指 碰 的 時候）打開；不 允許／沒有 ＝ 只 聽＋跟著 唸，照樣 走 得 完 */
function micOpen(cb){if(MIC===0||typeof REC==='undefined'||!REC.supported()){MIC=0;cb();return}
  reset();var fired=0,tok=RUN,go=function(v){if(fired)return;fired=1;MIC=v;if(tok===RUN)cb()};setTop('lsn');
  $('#app').innerHTML='<div class="gd mid"><div class="bg">🎤</div><h2>請 按「允許」使用 麥克風</h2><p>等 一下 要 錄 你 的 聲音，電腦 幫 你 打 分數（聲音 不會 存 起來）。</p><div class="row"><button class="tb" id="nomic">不用 麥克風，只 聽＋跟著 唸 ➜</button></div></div>';
  window.__NOMIC=function(){go(0)};try{REC.open(function(err){go(err?0:1)})}catch(e){go(0)}}
function runNew(st){RUNX={st:st,sec:0,q:{},n:{},k:0,day:today()};lsP('rdrun',RUNX)}
function runSave(){if(RUNX)lsP('rdrun',RUNX)}
function startStage(i){micOpen(function(){LIST=segsOf(i);REP=0;var r=lsG('rdrun');if(r&&r.st===i&&r.day===today()&&r.k>0&&r.k<LIST.length){RUNX=r;lesson(r.k);return}
  runNew(i);var TP=lsG('rdtp')||{},tp=STG()[i].tips.filter(function(x){return !TP[x]});tipShow(tp,0,function(){lesson(0)})})}
/* 🥋 一關 一招：秒懂 動畫（示範 唸 完 才 出現〔▶ 下一步〕）*/
function stepHTML(n,L){L=L||(MIC===0?[['🎧','聽'],['🗣','跟著 唸'],['🗣','自己 唸']]:[['🎧','聽'],['🗣','跟著 唸'],['🎤','錄音'],['⭐','分數']]);return L.map(function(x,i){return (i?'<i class="ar">➜</i>':'')+'<span class="sp'+(i+1===n?' on':i+1<n?' ok':'')+'">'+'①②③④'.charAt(i)+' '+x[0]+' '+x[1]+'</span>'}).join('')}
var TIPC=null;
function tipShow(list,j,then){reset();if(j>=list.length){then();return}TIPC=[list,j,then];var ti=list[j],t=TIPS[ti],dk=DATA[G].demo[t.kind],s=dk!=null?DATA[G].segs[dk]:null;setTop('lsn');
  $('#app').innerHTML='<div class="gd tipv dm-'+t.kind+'"><div class="tno">🥋 '+t.t+'</div><p class="td">'+t.d+'</p>'+
   (s?'<div class="card"><div class="e en" id="le">'+sHTML(s.en,null,s,t.kind==='tail')+'</div><div class="lz">'+esc(s.zh)+'</div>'+spBar()+'</div>':'<div class="stp big" id="dstp">'+stepHTML(0)+'</div>')+
   '<div class="act"><div class="row sm2"><button class="tb" id="pz">⏸ 暫停</button><button class="tb" id="tre">🔁 再 一次</button></div><div class="row" id="tnx"></div></div></div>';scrollTo(0,0);
  var done=function(){var TP=lsG('rdtp')||{};TP[ti]=1;lsP('rdtp',TP);$('#tnx').innerHTML='<button class="mega g" id="tgo">▶ 下一步</button>'};
  if(!s){var n=0,L=MIC===0?3:4;(function st(){n++;$('#dstp').innerHTML=stepHTML(n);later(n<L?1100:900,n<L?st:done)})()}
  else later(900,function(){var tok=RUN;play(G,dk,function(){if(tok===RUN)later(300,done)},$('#le'),SPD)})}
/* 一段 的 畫面：步驟 條＋句子＋下面 一塊（現在 要 做 的 事）*/
function frame(k,head){var s=DATA[G].segs[k];setTop('lsn');
  $('#app').innerHTML='<div class="gd lsn"><div class="stp" id="stp"></div><div class="lh"><span>'+head+'</span><button class="tb" id="pz">⏸ 暫停</button></div>'+
   '<div class="card"><div class="emo">'+s.emo+'</div><div class="e en" id="le">'+sHTML(s.en,null,s)+'</div><div class="lz">'+esc(s.zh)+'</div><div class="lt">💡 '+esc(s.tip)+'</div>'+spBar()+'</div>'+
   (MIC===0?'<p class="nt">🎤 沒有 麥克風：這次 只 聽＋跟著 唸</p>':'')+'<div class="act" id="act"></div></div>';scrollTo(0,0)}
function setStep(n){var e=$('#stp');if(e)e.innerHTML=stepHTML(n);var l=$('.lsn');if(l){l.classList.toggle('s4',n===4);l.classList.toggle('s3',n===3)}}
function act(h){var e=$('#act');if(e)e.innerHTML=h}
function dots(i,n){var h='';for(var j=0;j<n;j++)h+='<i class="'+(j<i?'ok':j===i?'on':'')+'"></i>';return '<span class="dots">'+h+'</span>'}
function segTime(){var t=Math.max(0,Math.min(120,(Date.now()-SEGT)/1000));SEGT=Date.now();return t}
function lesson(i){reset();var k=LIST[i];if(RUNX){RUNX.k=i;runSave()}SEGT=Date.now();TRY=0;
  frame(k,REP?'🎤 再 練 這 一段':'第 '+(RUNX.st+1)+' 關　第 <b>'+(i+1)+'</b>／'+LIST.length+' 段'+dots(i,LIST.length));L1(i)}
function L1(i){var k=LIST[i],tok=RUN;STEP=[L1,i];setStep(1);act('<div class="big ear"><span>🎧</span> 仔細 聽</div>');later(350,function(){play(G,k,function(){if(tok===RUN)later(450,function(){L2(i)})},$('#le'),SPD)})}
function L2(i){var k=LIST[i],tok=RUN;STEP=[L2,i];setStep(2);act('<div class="big">🗣 跟著 一起 唸<small>慢慢 的，小聲 跟著 唸</small></div>');later(350,function(){play(G,k,function(){if(tok===RUN)later(450,function(){MIC?L3(i):L3n(i)})},$('#le'),SPD)})}
function L3(i){var k=LIST[i],n=3;STEP=null;setStep(3);(function cd(){if(n<1){recGo(k,function(o,r,R){showScore(i,o,r,R)});return}act('<div class="cd">'+n+'</div><div class="big">準備 自己 唸</div>');n--;later(650,cd)})()}
/* 沒有 麥克風：③ ＝ 自己 唸 一次（照 這 一段 的 長度 等），然後 自動 往下 */
function L3n(i){var k=LIST[i],ms=Math.round(DATA[G].segs[k].d*1300+1500);STEP=null;setStep(3);if(RUNX){RUNX.n[k]=1}
  act('<div class="big">🗣 換 你 自己 唸 一次</div><div class="pgb"><i style="animation-duration:'+ms+'ms"></i></div><div class="row"><button class="mega g" id="nx">➡ 唸 完 了，下 一段</button></div>');CDI=later(ms,function(){next(i)})}
function recGo(k,cb){var s=DATA[G].segs[k],tok=RUN,ended=0;
  act('<div class="big">🔴 現在 唸！</div><div class="lv"><i id="lvi"></i></div><div class="row"><button class="mega p" id="rstop">⏹ 唸 完 了</button></div><p>唸完 停 一下，會 自動 結束</p>');
  var end=function(){if(ended||tok!==RUN)return;ended=1;RECON=0;REC.stop(function(r){if(tok!==RUN)return;act('<div class="big">⏳ 分析 中…</div>');
    var fo=DATA[G].segs.filter(function(x,j){return j!==k&&Math.abs(j-k)<=3}).map(function(x){return x.au}),F=[],R=null,need=fo.length+1,got=0,fired=0,
      go=function(){if(fired||tok!==RUN)return;fired=1;var o;try{o=REC.score(r,R,{text:s.en.replace(/\*/g,''),foils:F})}catch(e){o={silent:true}}cb(o,r,R)},one=function(){if(++got>=need)go()};
    try{REC.ref(s.au,function(x){R=x;one()});fo.forEach(function(u){REC.ref(u,function(f){if(f)F.push(f);one()})})}catch(e){go()}later(7000,go)})};
  window.__RDEND=end;RECON=1;try{REC.start(function(v){var e=$('#lvi');if(e)e.style.width=Math.round(v*100)+'%'},end)}catch(e){RECON=0;cb({silent:true,err:1},null,null)}}
/* 🎤 錄 完 一句：① 算 細節 字串（RDK.enc）② 記 在 這 台（最高 分＋📒 紀錄 每 句 最近 10 次）③ 立刻 送 一筆 成績 給 老師（有 登入 才 送）
 * 成績 ＝ set g{年級}gm_rdc-1、qs 只有 一格 [≧80?1:0, 0, 秒, 0, 總分÷100, 第 幾 段(0 起), 細節]、raw ＝ 總分、name ＝ 細節 字串（伺服器 現在 只 留得住 name，所以 兩邊 都 放）*/
function commit(k,o,r,R,sec){var s=DATA[G].segs[k],str='',gm=null,gr=null,t=Date.now();
  try{if(r&&REC.feat){var f=REC.feat(r.pcm,r.sr);gm=f?RDK.gaps(f.F):null}gr=R&&R.F?RDK.gaps(R.F):null}catch(e){}
  try{str=RDK.enc(o,s.en,{gm:gm,gr:gr})}catch(e){str=''}
  var B=best(),nb=B[k]==null||o.tot>B[k];if(nb){B[k]=o.tot;saveB(B)}
  var LG=lsG('rdlog')||{};LG[k]=[[t,o.tot,str]].concat(LG[k]||[]).slice(0,10);lsP('rdlog',LG);
  var sent=0;if(me()&&typeof scQAdd==='function'){try{scQAdd({id:me(),set:'g'+G+'gm_rdc-1',name:str||('🎤 朗讀 第 '+(k+1)+' 段'),m:'g',part:0,qs:[[o.tot>=80?1:0,0,Math.max(1,Math.min(60,Math.round(sec))),0,o.tot/100,k].concat(str?[str]:[])],raw:o.tot,fix:0,mp:0,mw:0,sec:Math.max(1,Math.min(600,Math.round(sec))),src:SCSRC0,dev:window.SCDEV,u:me()+'rd'+t.toString(36)+k.toString(36),t:t});sent=1;if(typeof scFlush==='function')scFlush()}catch(e){}}
  return {nb:nb,str:str,d:RDK.dec(str),t:t,sent:sent}}
function tally(k,o,r,R){var t=segTime(),c=null;if(RUNX)RUNX.sec+=t;if(o&&!o.silent){c=commit(k,o,r,R,t);if(RUNX){var p=RUNX.q[k];RUNX.q[k]=[Math.max(p?p[0]:0,o.tot),Math.round((p?p[1]:0)+t)]}if(ENDV&&REP){var q=ENDV.q[k];ENDV.q[k]=[Math.max(q?q[0]:0,o.tot),q?q[1]:0]}}runSave();return c}
function paint(d){[].forEach.call(document.querySelectorAll('#le .w'),function(e,i){var c=d?RDK.wcls(d.w[i]):'u';e.classList.add('lv'+c);if(c==='r')e.classList.add('weak')})}
function showScore(i,o,r,R){var k=LIST[i],s=DATA[G].segs[k];
  if(!o||o.silent){segTime();TRY++;setStep(3);act('<div class="big">🤫 沒有 聽到 聲音</div><p>靠近 平板 一點、大聲 一點 再 唸 一次。</p><div class="row">'+(TRY>=3?'<button class="mega g" id="nx">➡ 先 往下</button>':'<button class="mega" id="again">🎤 再 錄 一次</button>')+'</div><div class="row sm2">'+(TRY>=3?'<button class="tb" id="again">🎤 再 錄 一次</button>':'<button class="tb" id="nx">➡ 先 往下</button>')+'</div>');return}
  TRY++;var c=tally(k,o,r,R);setStep(4);$('#le').innerHTML=sHTML(s.en,null,s);paint(c.d);
  var ok=o.tot>=80||TRY>=3,u='';try{u=r?REC.wav(r):''}catch(e){}window.__RDMINE=u;var ms=6000,last=REP||i+1>=LIST.length;
  act(RDK.card(s.en,c.d,{tot:o.tot,t:c.t,nw:1,note:(c.sent?'✅ 已經 送 給 老師':'👀 沒有 登入，不 記 成績')+(c.nb&&o.tot>=80?'　🎉 新 紀錄':'')})+
   '<div class="row">'+(ok?'<button class="mega g" id="nx">'+(REP?'✔ 好 了':last?'✔ 這 一關 完成':'➡ 下 一段')+'<i class="cdb" style="animation-duration:'+ms+'ms"></i></button>':'<button class="mega" id="again">🎤 再 錄 一次</button>')+
   (u?'<button class="tb" id="mine">▶ 聽 自己</button>':'')+'<button class="tb" id="std">🔊 聽 標準</button><button class="tb" id="spc" aria-label="換 速度 再 聽">'+spL(SPD)+'</button>'+(ok?'<button class="tb" id="again">🎤 再 錄</button>':'<button class="tb" id="nx">➡ 先 往下</button>')+'</div>');
  if(ok){var tok=RUN;CDI=later(ms,function(){if(tok===RUN)next(i)})}}
/* 換了聲音、速度 ＝ 現在這一步重新唸一次 */
function redo(){var st2=STEP;if($('.tipv')){if(TIPC)tipShow(TIPC[0],TIPC[1],TIPC[2]);return}if(st2){reset();var pb=$('#pz');if(pb){pb.textContent='⏸ 暫停';pb.classList.remove('on')}st2[0](st2[1])}}
function hold(){clearInterval(CDI);var c=$('.cdb');if(c)c.remove()}
function next(i){if(REP){REP=0;endView();return}if(RUNX&&RUNX.q[LIST[i]]==null)RUNX.sec+=segTime();if(i+1<LIST.length)lesson(i+1);else stageEnd()}
function stageEnd(){reset();var i=RUNX.st,L=LIST,q=RUNX.q,av=avOf(L,q);
  var ST=stDone(),o=ST[i];ST[i]={a:av==null?(o?o.a:null):Math.max(av,o&&o.a!=null?o.a:0),t:Date.now()};lsP('rdst',ST);
  ENDV={st:i,L:L,q:q};RUNX=null;lsP('rdrun',null);endView()}
function sqH(L,q){return '<div class="sq">'+L.map(function(k,j){var v=q[k];return '<span class="sqi" style="background:'+(v?col(v[0]):'#3D3378')+'"><i>第 '+(j+1)+' 段</i><b>'+(v?v[0]:'🎧')+'</b></span>'}).join('')+'</div>'}
function weakH(L,q,n){var W=L.map(function(k,j){return [k,j,q[k]?q[k][0]:null]}).filter(function(x){return x[2]!=null&&x[2]<85}).sort(function(a,b){return a[2]-b[2]}).slice(0,n);
  return W.length&&MIC?'<p>🎯 最 需要 再 練 的：</p><div class="row sm2">'+W.map(function(x){return '<button class="tb" data-re="'+x[0]+'">🎤 再 練 第 '+(x[1]+1)+' 段（'+x[2]+' 分）</button>'}).join('')+'</div>':''}
function avOf(L,q){var ks=L.filter(function(k){return q[k]});return ks.length?Math.round(ks.reduce(function(a,k){return a+q[k][0]},0)/ks.length):null}
function sentH(E){return '<p class="how">'+(avOf(E.L,E.q)==null?'🎧 這次 沒有 錄音，所以 沒有 分數':me()?'✅ 每 一句 的 分數 都 已經 送 給 老師（📒 我 的 紀錄 也 看 得 到）':'👀 沒有 登入，所以 不 記 成績')+'</p>'}
function endView(){reset();setTop('lsn');var E=ENDV;if(E.st==='f'){finView();return}var av=avOf(E.L,E.q),last=E.st+1>=STG().length;
  $('#app').innerHTML='<div class="gd endv"><div class="bg">🎉</div><h2>第 '+(E.st+1)+' 關 完成！</h2>'+(av!=null?'<div class="sbig" style="color:'+(av>=80?'#7CF0A8':'#FFD54A')+'">'+av+'<small>分（這 一關 平均）</small></div>':'<p>🎧 這 一關 聽＋跟著 唸 完 了</p>')+sqH(E.L,E.q)+weakH(E.L,E.q,2)+sentH(E)+
   '<div class="row"><button class="mega go" id="nxs">'+(last?'🏁 整篇 連著 唸（總驗收）':'▶ 下 一關：第 '+(E.st+2)+' 關')+'</button></div></div>';scrollTo(0,0)}
/* 🏁 總驗收：整篇 一段 接 一段，不 先 聽，直接 錄（沒有 麥克風 ＝ 整篇 聽＋跟著 唸）*/
function startFinal(){micOpen(function(){LIST=segsOf('f');REP=0;SIL3=0;if(!MIC){RUNX=null;flisten(0);return}var r=lsG('rdrun');if(r&&r.st==='f'&&r.day===today()&&r.k>0&&r.k<LIST.length)RUNX=r;else runNew('f');fseg(RUNX.k||0)})}
function fhead(i){return '🏁 整篇 連著 唸　第 <b>'+(i+1)+'</b>／'+LIST.length+' 段'}
function fseg(i){reset();STEP=null;if(i>=LIST.length){finalEnd();return}var k=LIST[i];RUNX.k=i;runSave();SEGT=Date.now();frame(k,fhead(i));$('#stp').innerHTML='<span class="sp on">🏁 總驗收：不 先 聽，直接 唸</span>';$('.lsn').classList.add('s3');
  act('<div class="big">預備…</div>');later(800,function(){recGo(k,function(o,r,R){var okv=o&&!o.silent;tally(k,o,r,R);SIL3=okv?0:SIL3+1;
    if(SIL3>=3){SIL3=0;act('<div class="big">🤫 沒有 聽到 聲音</div><p>還 在 嗎？準備 好 了 再 按。</p><div class="row"><button class="mega" data-fs="'+i+'">▶ 繼續 唸</button></div>');return}
    act(okv?'<div class="sbig" style="color:'+(o.tot>=80?'#7CF0A8':o.tot>=70?'#FFD54A':'#FF8A8A')+'">'+o.tot+'<small>分</small></div>':'<div class="big">🤫 沒有 聽到，先 往下</div>');later(okv?1100:900,function(){fseg(i+1)})})})}
function flisten(i){reset();STEP=[flisten,i];if(i>=LIST.length){finalEnd();return}var k=LIST[i],tok=RUN;frame(k,fhead(i));$('#stp').innerHTML='<span class="sp on">🏁 整篇 聽＋跟著 唸</span>';act('<div class="big">🗣 跟著 一起 唸</div>');
  later(350,function(){play(G,k,function(){if(tok===RUN)later(500,function(){flisten(i+1)})},$('#le'),SPD)})}
function finalEnd(){reset();var q=RUNX?RUNX.q:{},L=LIST,av=avOf(L,q),FIN=lsG('rdfin')||[],prev=null,ST=stDone(),pa=[],x;for(x=FIN.length-1;x>=0&&prev==null;x--)prev=FIN[x].a;for(x in ST)if(ST[x]&&ST[x].a!=null)pa.push(ST[x].a);
  var base=prev!=null?prev:pa.length?Math.round(pa.reduce(function(a,b){return a+b},0)/pa.length):null;FIN.push({a:av,t:Date.now()});lsP('rdfin',FIN.slice(-10));
  ENDV={st:'f',L:L,q:q,base:base,bl:prev!=null?'上 一次':'練習 的 時候'};RUNX=null;lsP('rdrun',null);finView()}
function finView(){reset();setTop('lsn');var E=ENDV,av=avOf(E.L,E.q),d=av!=null&&E.base!=null?av-E.base:null;
  $('#app').innerHTML='<div class="gd endv"><div class="bg">🏁</div><h2>整篇 唸 完 了！</h2>'+
   (av==null?'<p>🎧 整篇 聽＋跟著 唸 完 了</p>':E.base!=null?'<div class="cmp"><div><small>'+E.bl+'</small><b>'+E.base+'</b></div><i class="ar">➜</i><div class="nw"><small>這 一次</small><b style="color:'+(av>=80?'#7CF0A8':'#FFD54A')+'">'+av+'</b></div></div><p>'+(d>0?'📈 進步 了 '+d+' 分！':d<0?'💪 這次 少 了 '+(-d)+' 分：再 練 下面 最 弱 的 段落':'➡ 跟 '+E.bl+' 一樣')+'</p>':'<div class="sbig" style="color:'+(av>=80?'#7CF0A8':'#FFD54A')+'">'+av+'<small>分（整篇 平均）</small></div>')+
   weakH(E.L,E.q,3)+sentH(E)+'<div class="row"><button class="mega go" id="rt2">🗺 回 練功 路線</button></div></div>';scrollTo(0,0)}
/* 📒 我 的 紀錄：每 一句 一列，每 一次 錄音 的 日期 時間＋分數（最近 的 在 左邊）；點 一次 ＝ 重 看 那 一次 的 分析 卡 */
function tShort(t){return RDK.shortT(t)}
function logView(){reset();setTop('lsn');var LG=lsG('rdlog')||{},S=DATA[G].segs,n=0,sum=0,k;for(k in LG)if(LG[k]&&LG[k].length){n++;sum+=Math.max.apply(null,LG[k].map(function(x){return x[1]}))}
  $('#app').innerHTML='<div class="gd logv"><h2>📒 我 的 紀錄</h2><p class="how">'+(n?'<span class="rd2s" id="rd2s">⭐ 整篇 <b>'+Math.round(sum/S.length)+'</b> 分（'+S.length+' 句 裡 錄 了 <b>'+n+'</b> 句，沒 錄 的 算 0 分）｜錄 過 的 平均 <b>'+Math.round(sum/n)+'</b> 分</span><br>':'還 沒有 錄音。')+'每 一格 ＝ 一次 錄音（日期 時間＋分數，最近 的 在 左邊）👆 點 一格 ＝ 看 那 一次 的 分析</p>'+
   '<div class="lgl">'+S.map(function(s,i){var A=LG[i]||[];return '<div class="lgr'+(A.length?'':' no')+'"><b class="lgno">'+(i+1)+'</b><div class="lge en">'+esc(s.en.replace(/\*/g,''))+'</div><div class="lgc">'+(A.length?A.map(function(a,j){return '<button class="lgb" data-lg="'+i+'.'+j+'" style="border-color:'+col(a[1])+'">'+tShort(a[0])+'<b style="background:'+col(a[1])+'">'+a[1]+'</b></button>'}).join(''):'<span class="lg0">還 沒 錄</span>')+'</div></div>'}).join('')+'</div></div>';scrollTo(0,0)}
function logCard(i,j){var LG=lsG('rdlog')||{},a=(LG[i]||[])[j],s=DATA[G].segs[i];if(!a)return;ov('<h2>第 '+(i+1)+' 句</h2>'+RDK.card(s.en,RDK.dec(a[2]),{tot:a[1],t:a[0]})+'<div class="row"><button class="mega" id="ox">✕ 關閉</button></div>')}
/* ══════════ 📋 自由 練習（原本 的 三個 分頁；老師 上課 示範 用）══════════ */
function lobby(){reset();setTop('free');var N=DATA[G].segs.length;
  $('#app').innerHTML='<div class="top"><h1>📋 自由 練習</h1></div>'+
  '<div class="ttl"><b class="en">'+esc(DATA[G].title)+'</b><span>'+esc(DATA[G].zt)+'｜'+N+' 段</span></div>'+
  '<div class="tabs"><button data-tab="all" class="'+(TAB==='all'?'on':'')+'">🎧 全文 聽</button><button data-tab="rec" class="'+(TAB==='rec'?'on':'')+'">🎤 一句 一句 練</button><button data-tab="tip" class="'+(TAB==='tip'?'on':'')+'">📜 6 招 一覽</button></div><div id="pane"></div>';
  if(TAB==='tip')tips();else sents();if(typeof scBar==='function')scBar()}
function tips(){var T=[
  ['1️⃣ 先 聽 再 唸','每 一段 先 聽 標準 的 唸法，再 跟著 唸（聽 ➜ 跟 ➜ 自己 唸）。','<span class="lound">🎧</span> ➜ 🗣️ ➜ 🎤'],
  ['2️⃣ 停頓：｜短 停　‖長 停','逗號 ＝ 停 一下下；句點 ＝ 停 久 一點。不要 一口氣 唸 到底。','One day,<span class="pz">｜</span>a monster came to our classroom.<span class="pz l">‖</span>'],
  ['3️⃣ 重音：橘色 的 字 唸 重','重要 的 字（名詞、動詞、No、can’t）唸 大聲 一點、長 一點；the、a、to 唸 輕。','We <b>can’t</b> throw <b>food</b>.'],
  ['4️⃣ 語調：句尾 往下 ↘','說 完 一句 話，聲音 往下 收。What 開頭 的 問句 也 往下。','What’s <b>wrong</b>?<span class="dn"> ↘</span>'],
  ['5️⃣ 引號 “ ” ＝ 演 出來','引號 裡 是 角色 說 的 話：開心、大叫、難過，用 聲音 演 出來；引號 外面 回到 旁白 的 聲音。','“<b>Stop</b>! <b>Stop</b>!” 😭 ➜ the boy shouted 📖'],
  ['6️⃣ 字尾 的 音 要 出來','didn’t 的 t、grabbed 的 d、dropped 的 t、kitchen 的 n：最後 一個 音 不要 吃掉。','did<b>n’t</b>　grabb<b>ed</b>　dropp<b>ed</b>']];
  $('#pane').innerHTML='<div class="tips">'+T.map(function(t){return '<div class="tip"><h3>'+t[0]+'</h3><p>'+t[1]+'</p><div class="ex en">'+t[2]+'</div></div>'}).join('')+'</div>'}
function sents(){var B=best(),N=DATA[G].segs.length,n=Object.keys(B).length,sm=Object.keys(B).reduce(function(a,k){return a+B[k]},0),av=n?Math.round(sm/n):0;
  $('#pane').innerHTML='<div class="ctl">'+(TAB==='all'?'<button id="pall" class="on">▶ 從 頭 唸 全文</button><button id="pstop">⏸ 停</button>':'<span class="prog">🎤 錄 過 '+n+'／'+N+' 段'+(n?'｜⭐ 整篇 '+Math.round(sm/N)+' 分｜錄 過 的 平均 '+av+' 分':'')+'</span>')+
  '<button id="zh" class="'+(ZH?'on':'')+'">整句 中文 '+(ZH?'開':'關')+'</button><button id="tp" class="'+(TIP?'on':'')+'">💡 提示 '+(TIP?'開':'關')+'</button>'+spBar()+'</div>'+
  '<div class="sl'+(ZH?'':' noz')+(TIP?'':' notip')+'">'+DATA[G].segs.map(function(s,k){var b=B[k];return '<div class="sc" data-k="'+k+'"><div class="no">'+(k+1)+'<em>'+s.emo+'</em></div><div class="e en">'+sHTML(s.en,null,s)+'</div><div class="bt"><button data-p="'+k+'" aria-label="聽">🔊</button><button data-pa="'+k+'" aria-label="暫停">⏸</button><button class="sp" data-sk="'+k+'" aria-label="速度">'+spL(SPK[k]||SPD)+'</button>'+(TAB==='rec'?'<button class="rc" data-r="'+k+'" aria-label="錄音">🎤</button>':'')+'</div><div class="z">'+esc(s.zh)+'</div><div class="tp">'+esc(s.tip)+'</div>'+(TAB==='rec'?'<div class="sb">'+(b!=null?'<span class="bd" style="background:'+col(b)+'">⭐ 最好 '+b+' 分</span>':'<span style="color:#9A92C8">還 沒 錄</span>')+'</div>':'')+'</div>'}).join('')+'</div>'}
function playAll(k){if(k>=DATA[G].segs.length){[].forEach.call(document.querySelectorAll('.sc'),function(c){c.classList.remove('now')});return}var c=document.querySelector('.sc[data-k="'+k+'"]');[].forEach.call(document.querySelectorAll('.sc'),function(x){x.classList.toggle('now',x===c)});c.scrollIntoView({block:'center',behavior:'smooth'});
  var tok=window.__RDTOK=(window.__RDTOK||0)+1;play(G,k,function(){if(window.__RDTOK!==tok)return;setTimeout(function(){if(window.__RDTOK===tok)playAll(k+1)},/[,]\*?$/.test(DATA[G].segs[k].en)?250:700)},c)}
function ov(h){$('#ov').innerHTML='<div class="b">'+h+'</div>';$('#ov').classList.add('on')}function ovx(){$('#ov').classList.remove('on');stop()}
/* 自由 練習 的 🎤 錄 一段：① 先 聽 一次 ➜ ② 3 2 1 ➜ ③ 錄 ➜ ④ 分析 卡（一樣 立刻 送 一筆、記 在 📒 紀錄）*/
function recOne(k){var s=DATA[G].segs[k],T0=Date.now();if(typeof REC==='undefined'||!REC.supported()){ov('<div class="bg">🎤</div><h2>這台 平板 不能 錄音</h2><p>可以 用 🔊 聽、跟著 唸。</p><div class="row"><button class="mega" id="ox">✕ 關閉</button></div>');return}
  ov('<div class="bg">🎧</div><h2>① 先 聽 一次</h2><div class="e en" id="oe">'+sHTML(s.en)+'</div><p style="color:#FFE9A8">💡 '+esc(s.tip)+'</p>');
  REC.open(function(err){if(err){ov('<div class="bg">🎤</div><h2>麥克風 沒有 打開</h2><p>請 按 允許 使用 麥克風，再 試 一次。</p><div class="row"><button class="mega" id="ox">✕ 關閉</button></div>');return}
    play(G,k,function(){var n=3;(function cd(){if(n<1){go();return}ov('<div class="bg">'+['','1️⃣','2️⃣','3️⃣'][n]+'</div><h2>② 準備 唸</h2><div class="e en">'+sHTML(s.en)+'</div>');n--;setTimeout(cd,650)})()},$('#oe'))});
  function go(){ov('<div class="bg">🔴</div><h2>③ 現在 唸！（唸完 停 一下 會 自動 結束）</h2><div class="e en">'+sHTML(s.en)+'</div><div class="lv"><i id="lvi"></i></div><div class="row"><button class="mega p" id="rstop">⏹ 唸 完 了</button></div>');
    var ended=0,end=function(){if(ended)return;ended=1;REC.stop(function(r){ov('<div class="bg">⏳</div><h2>分析 中…</h2>');REC.ref(s.au,function(R){var fo=DATA[G].segs.filter(function(x,j){return j!==k&&Math.abs(j-k)<=3}).map(function(x){return x.au});var F=[],m=fo.length;if(!m){show(r,R,[])}fo.forEach(function(u){REC.ref(u,function(f){F.push(f);if(F.length===m)show(r,R,F)})})})})};
    window.__RDEND=end;REC.start(function(v){var i=$('#lvi');if(i)i.style.width=Math.round(v*100)+'%'},end)}
  function show(r,R,F){var o=REC.score(r,R,{text:s.en.replace(/\*/g,''),foils:F});if(o.silent){ov('<div class="bg">🤫</div><h2>沒有 聽到 聲音</h2><p>靠近 平板 一點、大聲 一點 再 唸 一次。</p><div class="row"><button class="mega" data-r="'+k+'">🎤 再 錄 一次</button><button class="mega p" id="ox">✕ 關閉</button></div>');return}
    var c=commit(k,o,r,R,Math.min(120,(Date.now()-T0)/1000)),weak={};(c.d?c.d.w:[]).forEach(function(l,i){if(l!=null&&l>=7)weak[i]=1});
    var u=REC.wav(r),N=DATA[G].segs.length;
    ov('<h2>'+(c.nb?'🎉 新 紀錄！':'完成！')+'　第 '+(k+1)+' 段</h2>'+RDK.card(s.en,c.d,{tot:o.tot,t:c.t,note:c.sent?'✅ 已經 送 給 老師':''})+
      '<div class="row"><button class="mega g" id="mine0">▶ 聽 自己</button><button class="mega g" data-p2="'+k+'">🔊 聽 標準</button><button class="mega" data-r="'+k+'">🎤 再 錄</button>'+(k+1<N?'<button class="mega p" data-r="'+(k+1)+'">➡ 下 一段</button>':'')+'<button class="mega p" id="ox">✕ 關閉</button></div>');
    $('#mine0').onclick=function(){stop();var m=new Audio(u);m.play()}}}
/* 點 一個 字 ＝ 聽 那 個 字（有 window.say；沒有 ＝ 聽 整句）。正在 播、正在 錄 的 時候 不 理 */
function wordTap(w){if(PLAY||RECON)return;hold();var t=w.querySelector('.wt'),x=t?t.textContent.replace(/[“”"]/g,'').replace(/[,!?…]+$/,''):'';if(!x)return;if(typeof window.say==='function')window.say(x);else{var c=$('#std');if(c)c.click()}}
document.addEventListener('click',function(e){var w=e.target.closest&&e.target.closest('.gd .e .w');if(w&&!(e.target.closest('.wpz'))){wordTap(w);return}
  var sg=e.target.closest&&e.target.closest('.sg[data-sg]');if(sg){var v=sg.getAttribute('data-sg');if(v==='f')startFinal();else{lsP('rdrun',null);startStage(+v)}return}
  var b=e.target.closest('button');if(!b)return;
  /* 引導式 */
  if(b.id==='go'){var st=b.getAttribute('data-st');if(st==='f')startFinal();else startStage(+st);return}
  if(b.id==='nomic'){window.__NOMIC&&window.__NOMIC();return}if(b.id==='mictry'){MIC=undefined;route();return}
  if(b.id==='fr'){FREE=TAB='all';history.replaceState(null,'','?g='+G+'&free=all'+LVA);lobby();scrollTo(0,0);return}
  if(b.id==='lg'){logView();return}if(b.dataset.lg){var lx=b.dataset.lg.split('.');logCard(+lx[0],+lx[1]);return}
  if(b.id==='rt'||b.id==='rt2'){if(RUNX&&!REP){RUNX.sec+=segTime();runSave()}FREE='';ovx();history.replaceState(null,'','?g='+G+LVA);route();return}
  if(b.id==='pz'){gpause(!PAUSED);if(PAUSED)hold();return}
  if(b.dataset.vc!=null){if(!vcSet(b.dataset.vc))return;if(MODE==='free'){if(AU&&PLAY){var kv=AU.__k,all=document.querySelector('.sc.now');window.__RDTOK=(window.__RDTOK||0)+1;if(all)playAll(kv);else play(G,kv,null,document.querySelector('.sc[data-k="'+kv+'"]'))}return}redo();return}
  if(b.dataset.sp!=null){spSet(+b.dataset.sp);if(MODE==='free'){if(AU&&PLAY){AU.defaultPlaybackRate=SPD;AU.playbackRate=SPD}return}redo();return}
  if(b.id==='spc'){hold();spSet(SPS[(SPS.indexOf(SPD)+1)%SPS.length]);play(G,LIST[RUNX&&!REP?RUNX.k:0],null,$('#le'),SPD);return}
  if(b.id==='tre'){if(TIPC)tipShow(TIPC[0],TIPC[1],TIPC[2]);return}if(b.id==='tgo'){if(TIPC)tipShow(TIPC[0],TIPC[1]+1,TIPC[2]);return}
  if(b.id==='nx'){next(RUNX&&!REP?RUNX.k:0);return}
  if(b.id==='again'){hold();var ii=RUNX&&!REP?RUNX.k:0,tr=TRY;reset();TRY=tr;SEGT=Date.now();$('#le').innerHTML=sHTML(DATA[G].segs[LIST[ii]].en,null,DATA[G].segs[LIST[ii]]);L2(ii);return}
  if(b.id==='std'){hold();play(G,LIST[RUNX&&!REP?RUNX.k:0],null,$('#le'),SPD);return}
  if(b.id==='mine'){hold();stop();if(window.__RDMINE){var m=new Audio(window.__RDMINE);var pp=m.play();if(pp&&pp.catch)pp.catch(function(){})}return}
  if(b.dataset.re!=null){var kk=+b.dataset.re;micOpen(function(){if(!MIC){endView();return}REP=1;LIST=[kk];lesson(0)});return}
  if(b.id==='nxs'){var E=ENDV;if(E.st+1<STG().length)startStage(E.st+1);else startFinal();return}
  if(b.dataset.fs!=null){fseg(+b.dataset.fs);return}
  /* 自由 練習 */
  if(b.dataset.tab){TAB=FREE=b.dataset.tab;history.replaceState(null,'','?g='+G+'&free='+TAB+LVA);ovx();lobby();scrollTo(0,0);return}
  if(b.dataset.p){var k=+b.dataset.p;window.__RDTOK=(window.__RDTOK||0)+1;play(G,k,null,document.querySelector('.sc[data-k="'+k+'"]'));return}
  if(b.dataset.pa!=null){var kp=+b.dataset.pa;if(AU&&AU.__k===kp&&PLAY){if(AU.paused){PAU[kp]=0;var q=AU.play();if(q&&q.catch)q.catch(function(){});b.textContent='⏸';b.classList.remove('on')}else{PAU[kp]=1;window.__RDTOK=(window.__RDTOK||0)+1;AU.pause();b.textContent='▶';b.classList.add('on')}}return}
  if(b.dataset.sk!=null){var ks=+b.dataset.sk,cur=SPK[ks]||SPD,ix=SPS.indexOf(cur);SPK[ks]=SPS[(ix+1)%SPS.length];b.textContent=spL(SPK[ks]);if(AU&&AU.__k===ks&&PLAY){AU.playbackRate=SPK[ks]}return}
  if(b.dataset.md){MD=b.dataset.md;try{localStorage.setItem('rdmd',MD)}catch(x){}mdA();return}if(b.id==='wzh'){WZH=!WZH;try{localStorage.setItem('rdwzh',WZH?1:0)}catch(x){}mdA();return}
  if(b.dataset.p2){play(G,+b.dataset.p2,null,null);return}
  if(b.dataset.r){var r=+b.dataset.r;if(typeof scGate==='function'&&!me())scGate(function(){if(typeof SCH!=='undefined'&&SCH.close)SCH.close();if(typeof scBar==='function')scBar();recOne(r)});else recOne(r);return}
  if(b.id==='rstop'){window.__RDEND&&window.__RDEND();return}if(b.id==='ox'){ovx();if(FREE&&TAB==='rec')sents();return}
  if(b.id==='pall'){window.__RDTOK=(window.__RDTOK||0)+1;playAll(0);return}if(b.id==='pstop'){window.__RDTOK=(window.__RDTOK||0)+1;stop();return}
  if(b.id==='zh'){ZH=!ZH;sents();return}if(b.id==='tp'){TIP=!TIP;sents();return}});
function mdA(){var B=document.body;B.className=B.className.replace(/\bmd(0|zh|kk|ip)\b|\bwzh\b/g,'').trim()+' md'+MD+(WZH?' wzh':'');[].forEach.call(document.querySelectorAll('#rsw [data-md]'),function(x){x.classList.toggle('on',x.dataset.md===MD)});var z=document.getElementById('wzh');if(z)z.classList.toggle('on',WZH)}
(function(){var d=document.createElement('div');d.id='rsw';d.innerHTML='<button id="wzh">中文</button><div class="r2"><button data-md="0">無</button><button data-md="zh">雙語注音</button><button data-md="kk">KK</button><button data-md="ip">IPA</button></div>';document.getElementById('hd').appendChild(d);mdA()})();
window.__RD={DATA:DATA,mdA:mdA,words:words,sHTML:sHTML,best:best,route:route,commit:commit,src:function(){return window.__RDSRC},st:function(){return {SPD:SPD,VC:VC,MIC:MIC,RUNX:RUNX,LIST:LIST,MODE:MODE,PAUSED:PAUSED,REP:REP}}};
/* 開始：沒有 ?g= ➜ 先 選 年級；有 ➜ 🗺 練功 路線，而且 一 進來 就 先 登入（一次），之後 不 再 打斷 */
if(!HASG)pickG();else if(FREE)lobby();else{route();if(typeof scGate==='function'&&!me())try{scGate(function(){try{if(typeof SCH!=='undefined'&&SCH&&SCH.close)SCH.close()}catch(e){}if(typeof scBar==='function')scBar();if(MODE==='route')route()})}catch(e){}}
