/* live/_mini.js — ⚡ 等人小遊戲（學生 等 老師 按〔▶ 開始〕的 時候 玩）。只寫 ES5。
   2026-10-18 第十二次 老師 6：複習 這個 年級 的 學習 重點、答對 計入 平時 成績、鼓勵 用心 作答；玩法 要 多元、有趣、好玩、刺激；增加 不同 玩法。
   8 種，題目 ＝ 這個 年級 句型遊戲 的 題目（MINIB，live/_qbank.js；成績 題組 g年級gm_lm-遊戲，第幾題 一樣 ➜ 老師看板 錯題 分析 看得到 題目）：
     ⚡ 閃電 連擊（連對 火焰 愈 燒 愈 大）、👑 魔王 對決（答對 打 魔王，8 下 打倒）、🎯 二選一 快手（左右 兩顆 大 按鈕）、🧩 句子 拼圖（照 順序 點）、
     🔄 變身術（答對 句子 翻面 變身）、🔍 偵探 找錯字（放大鏡）、🧱 填空 衝刺（答對 字 飛進 空格）、🗂 分類 快遞（包裹 丟進 左邊 或 右邊）
   一回合 8 題、每題 有 時間條；答對 愈快 分數 愈高、連擊 加分；答錯 ＝ 1.8 秒 看 正確 答案（逐字 中文）＋ 💡
   一回合 做完（≧ 6 題）＝ 記進 成績（跟 平常 的 遊戲 一樣：正確率、練習次數 ＋1、錯題、經驗值 金幣）；1 秒 內 亂按 超過 一半 ＝ 不算（成績 系統 本來 的 規則）
   沒有 音效（老師 7）。 */
/* 2026-12-09 第八十九次：② 的「你 的 aunt ＝ 阿姨」中文 ＝ 這 一題 的 字表 找不到 ➜ 從 兩個 年級 小遊戲 題庫 所有 字表 找（逐字 中文 ag；一個 字 取 最 常 用 的 中文）*/
var LZHD=null;function LZH(w){if(!LZHD){LZHD={};var C={};try{Object.keys(MINIB||{}).forEach(function(g){Object.keys(MINIB[g]||{}).forEach(function(k){((MINIB[g][k]||{}).qs||[]).forEach(function(q){(q.ag||[]).forEach(function(x){if(!x||!x[0]||!x[1]||/\s/.test(x[0]))return;var a=String(x[0]).toLowerCase().replace(/’/g,"'");C[a]=C[a]||{};C[a][x[1]]=(C[a][x[1]]||0)+1})})})})}catch(e){}
  Object.keys(C).forEach(function(a){var b=Object.keys(C[a]).sort(function(x,y){return C[a][y]-C[a][x]});LZHD[a]=b[0]})}var k=String(w||'').toLowerCase().replace(/’/g,"'"),m=/^([a-z]+)('[a-z]+)$/.exec(k);if(LZHD[k])return LZHD[k];if(m&&LZHD[m[1]]&&LZHD[m[2]])return LZHD[m[1]]+LZHD[m[2]];return ''}   /* 縮寫 I’m ＝ 我＋是 */
var MINI=(function(){
  var EL=null,B={},G=4,ON=false,T=[],K=0,ORD=['g1','g10','g2','g3','g4','g7','g8','g9'],R=null;
  /* 2026-10-19 第十三次 3(4)：說明 改成 通順 的 一句話；圖示 改成 自己 畫 的 線條 圖示（不用 幼稚 的 emoji） */
  var KIND={g1:{c:'#FFB300',sec:8,t:'選出 正確 的 答案，連續 答對 分數 更 高。'},g10:{c:'#E53935',sec:10,t:'答對 一題，就 打 魔王 一下；打 8 下 就 贏！'},g2:{c:'#1E88E5',sec:6,t:'兩個 答案 選 一個，愈快 愈好。'},g3:{c:'#8E24AA',sec:25,t:'照 順序 點 方塊，排出 整句 英文。'},
    g4:{c:'#00897B',sec:12,t:'選出 變身 以後 正確 的 句子。'},g7:{c:'#6D4C41',sec:12,t:'找出 錯 的 字；全對 就 按「這一句 沒錯」。'},g8:{c:'#3949AB',sec:10,t:'選 一個 字，填進 空格。'},g9:{c:'#F4511E',sec:8,t:'這一句 屬於 哪一邊？點 左邊 或 右邊。'}};
  var KD={sec:25,t:'把 字 和 標點 拖到 格子 裡，變出 新 句子。'};   /* 四年級 🔄 變身術 ＝ 拖曳 */
  var IC={g1:'<path d="M27 4 10 27h11l-4 17 21-25H27l5-15z" fill="#fff"/>',
    g10:'<path d="M7 35 5 14l11 9 8-14 8 14 11-9-2 21z" fill="#fff"/><rect x="7" y="37" width="34" height="5" rx="2" fill="#fff"/>',
    g2:'<path d="M8 17h28m-7-7 7 7-7 7M40 31H12m7-7-7 7 7 7" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    g3:'<path d="M9 9h11a4 4 0 1 1 8 0h11v11a4 4 0 1 1 0 8v11H28a4 4 0 1 0-8 0H9V28a4 4 0 1 0 0-8z" fill="#fff"/>',
    g4:'<path d="M9 39 30 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="m34 5 2.4 5.6L42 13l-5.6 2.4L34 21l-2.4-5.6L26 13l5.6-2.4z" fill="#fff"/>',
    g7:'<circle cx="20" cy="20" r="11" stroke="#fff" stroke-width="5" fill="none"/><path d="m28 28 11 11" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    g8:'<path d="M31 7l10 10-21 21-12 2 2-12z" fill="#fff"/>',
    g9:'<rect x="5" y="22" width="16" height="18" rx="3" fill="#fff"/><rect x="27" y="22" width="16" height="18" rx="3" fill="#fff"/><path d="M24 4v12m-6-5 6 6 6-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'};
  function icon(id){return '<span class="mgic"><svg viewBox="0 0 48 48" aria-hidden="true">'+(IC[id]||'')+'</svg></span>'}
  function nmOf(id){return String(((R&&R.D)||B[id]||{}).nm||'').replace(/^[^\u4e00-\u9fff]+/,'')}
  function kind(){var q=R&&R.q,k=R&&R.id==='g4'&&q&&q.dg?KD:KIND[R.id];return k?{c:k.c,t:k.t,sec:Math.round(k.sec*SLW())}:k}
  /* 2026-11-17 第五十八次 第 11 點（老師：400 課後班 低成就 學生 說 等人 小遊戲「太快」）：400 班 每 題 秒數、看 正確 答案 的 時間 ✕ 1.6（其他 班 不 變）*/
  function SLW(){try{return /^400/.test(String((typeof SCID!=='undefined'&&SCID)||''))?1.6:1}catch(e){return 1}}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function clr(){T.forEach(clearTimeout);T=[]}
  function later(f,ms){T.push(setTimeout(f,ms))}
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  /* 2026-12-09 第九十一次（老師 2 甲：等人 小遊戲 一律 改成「拼音 地圖 的 全部 遊戲＋三年級 第三課」，這些 是 英文 的 基礎）：
     單數 回 ＝ 🗺️ 拼音 地圖 真的 遊戲（8 個 學習 階段 輪流，每 個 階段 裡 的 遊戲 也 輪流；iframe phonics/map.html?play=…&mini=1，成績 ＝ 那個 遊戲 本來 的 g年級gm_ph-遊戲）
     雙數 回 ＝ 📗 三年級 第三課 題目（現在 的 小遊戲 外殼：⚡ 閃電 連擊／👑 魔王 對決 輪流；成績 g年級gm_lm-l3）。三、四年級、400 班 都 一樣。 */
  function LSN(k,d){try{var v=(+localStorage.getItem(k)||0)+(d||0);if(d)localStorage.setItem(k,v);return v}catch(e){return Math.floor(Math.random()*8)}}
  /* 第一百四十五次 第 5 步：做過 期末〔新版〕的 學生（雲端 rooms/0班/f2m/5碼，30 天 內）➜ 📗 第三課 那 一回 換 成 🏁 期末 句子／對話 題；
     聲音 題（開頭 的 音、字母）錯 比較 多 ＝ 拼音 地圖 兩回、期末 一回；句子 題 錯 比較 多 ＝ 反過來。沒 做過 ＝ 照舊 */
  var FX=null,FXI='';
  function fxLoad(){var id=typeof SCID!=='undefined'&&SCID?String(SCID):'';if(!id||FXI===id||typeof LDB==='undefined'||!LDB.on||!LDB.on())return;FXI=id;FX=null;LDB.get('rooms/0'+id.slice(0,3)+'/f2m/'+id).then(function(v){if(v&&v.t&&Date.now()-v.t<30*864e5&&FXI===id)FX=v.x||[1,1]},function(){FXI=''})}
  function next(){fxLoad();var k=LSN('lv_mini3',1),PM=typeof MINIPM!=='undefined'?MINIPM:[],F9=FX&&typeof MINIFIN!=='undefined'&&MINIFIN[G]&&MINIFIN[G].length>=8,odd=k%2;
    if(F9){var sx=+FX[0]||0,tx=+FX[1]||0,m3=k%3;odd=sx>tx*1.5?m3!==0:tx>sx*1.5?m3===0:k%2;if(!odd)return {fin:LSN('lv_minif',1)%2?'g1':'g10'}}
    if(odd&&PM.length){var si=(F9?LSN('lv_minifp',1)-1:(k-1)/2)%PM.length,st=PM[si],j=LSN('lv_minip'+si,1)%st[1].length;return {pm:st[1][j][0],nm:st[1][j][1],st:st[0]}}
    if(typeof MINIL3!=='undefined'&&MINIL3.length>=8)return {l3:(k/2)%2?'g10':'g1'};
    var L=ORD.filter(function(x){return B[x]&&B[x].qs.length>=8});return L.length?L[k%L.length]:''}
  var PF=null,PT=0,AU=null;
  function auStop(){try{if(AU){AU.pause();AU.onended=null}}catch(e){}AU=null}
  function auPlay(f,cb){auStop();if(!f){if(cb)cb();return}var a=new Audio(BASE+'g3l3/audio/'+f),d=false,fin=function(){if(d)return;d=true;if(cb)cb()};AU=a;a.onended=fin;a.onerror=fin;T.push(setTimeout(fin,6000));try{var p=a.play();if(p&&p.catch)p.catch(fin)}catch(e){fin()}}
  /* 🗺️ 拼音 地圖 真的 遊戲：上面 一行 名字＋〔🔄 換 一種〕，下面 iframe；遊戲 結束（〔🔁 再 玩〕出現）8 秒 以後 換 下一個；按了〔🎮 換 遊戲〕＝ 馬上 換 */
  function pmRound(o){clr();R={pm:o.pm,nm:o.nm,id:'pm'};var c='#0E9F6E';
    EL.innerHTML='<div class="mg mgpm" style="--mc:'+c+'"><div class="mgh"><span class="mgic"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 12 18 7l12 5 12-5v29l-12 5-12-5-12 5z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M18 7v29M30 12v29" stroke="#fff" stroke-width="3"/></svg></span><b>🗺️ 拼音 地圖｜'+esc(String(o.nm).replace(/^[^\u4e00-\u9fffA-Za-z0-9]+/,''))+'</b><small>'+esc(o.st)+'</small></div>'+
      '<iframe class="mgfr" title="拼音 地圖 遊戲" src="'+BASE+'phonics/map.html?play='+encodeURIComponent(o.pm)+'&mini=1"></iframe><div class="mgf2"><button class="mgx" data-mg="swap">🔄 換 一種 小遊戲</button></div></div>';
    PF=EL.querySelector('iframe');var t0=Date.now(),endAt=0;
    PT=setInterval(function(){if(!PF||!ON){clearInterval(PT);return}var d=null;try{d=PF.contentDocument}catch(e){}if(!d||Date.now()-t0<4000)return;
      var g=d.getElementById('game'),e=d.getElementById('endB');
      if(g&&g.hidden){clearInterval(PT);round(next());return}
      if(e&&e.style.visibility!=='hidden'&&e.offsetParent!==null){if(!endAt)endAt=Date.now();if(Date.now()-endAt>8000){clearInterval(PT);round(next())}}else endAt=0},1000)}
  /* 一回合 */
  function round(id){clr();clearInterval(PT);PF=null;auStop();if(!id)return;if(id.pm){pmRound(id);return}var D=id.l3?{nm:'📗 三年級 第三課',qs:MINIL3,l3:1}:B[id];if(id.fin){D={nm:'🏁 期末 練習',qs:MINIFIN[G],fin:1};id=id.fin}if(id.l3)id=id.l3;R={id:id,D:D,qs:shuf(D.qs).slice(0,8),k:0,Q:[],sc:0,cb:0,best:0,hp:8,t0:Date.now()};show()}
  function frame(body){var D=B[R.id],k=kind(),c=KIND[R.id].c;
    EL.innerHTML='<div class="mg" style="--mc:'+c+'"><div class="mgh">'+icon(R.id)+'<b>'+nmOf(R.id)+'</b><small>'+k.t+'</small><span class="mgs">⭐ '+R.sc+'</span></div>'+
      '<div class="mgp">'+R.qs.map(function(_,i){var x=R.Q[i];return '<i class="'+(x?(x[0]?'ok':'no'):i===R.k?'cur':'')+'"></i>'}).join('')+(R.cb>=2?'<span class="mgf" style="--f:'+Math.min(5,R.cb)+'">🔥 '+R.cb+' 連擊</span>':'')+'</div>'+
      '<div class="mgtm"><i id="mgbar"></i></div><div class="mgb mk-'+R.id+'">'+body+'</div><div class="mgf2"><button class="mgx" data-mg="swap">🔄 換 一種 小遊戲</button></div></div>'}
  function show(){var q=R.qs[R.k],id=R.id;R.q=q;R.ts=Date.now();R.lock=false;
    if(q.ty==='or'){R.pk=[];R.sh=null;drawOr();timer();return}
    if(id==='g4'&&q.dg){drawDg();timer();return}
    R.ord=shuf(q.o.map(function(_,i){return i}));
    var opt=function(cls){return R.ord.map(function(i,j){return '<button class="mo '+(cls||'')+' c'+j+'" data-mo="'+i+'"><span class="shp">'+LV.SHAPE[j]+'</span><span>'+q.o[i]+'</span></button>'}).join('')};
    var top='';
    if(id==='g10')top='<div class="mboss"><img class="mbi" src="'+LV.img(BASE,'p30')+'" alt="魔王"><span class="mhp"><i style="width:'+(R.hp/8*100)+'%"></i></span><b>❤ '+R.hp+' ／ 8</b></div>';
    if(id==='g7')top='';
    if(id==='g9')top='';
    var qt=R.D&&R.D.l3?(/^🔊 /.test(q.t)?'<button class="mau" data-mau="1">🔊</button> '+esc(q.t.slice(3)):esc(q.t)):q.t;
    frame(top+'<div class="mq'+(id==='g4'?' flip':'')+'" id="mq">'+qt+'</div><div class="mos n'+q.o.length+(id==='g2'||id==='g9'?' duo':'')+'">'+opt(id==='g9'?'bin':'')+'</div><div id="mfb" class="mfb"></div>');
    if(R.D&&R.D.l3&&q.au&&/^🔊 /.test(q.t))auPlay(q.au);   /* 聽力 題：唸 一次，〔🔊〕可以 再 聽 */
    timer()}
  function tl(){return R.sh||(R.sh=shuf(R.q.tiles.map(function(_,i){return i})))}
  function drawOr(){var q=R.q,need=q.tiles.length;
    frame('<div class="mq">'+(q.zh||'')+'</div><div class="mor"><div class="mslot">'+q.tiles.map(function(_,i){var k=R.pk[i];return '<span class="'+(k!=null?'f':'')+'">'+(k!=null?esc(q.tiles[k]):'')+'</span>'}).join('')+(q.p?'<span class="pun">'+esc(q.p)+'</span>':'')+'</div>'+
      '<div class="mtl">'+tl().map(function(i){return '<button class="mtile" data-mt="'+i+'"'+(R.pk.indexOf(i)>=0||R.lock?' disabled':'')+'>'+esc(q.tiles[i])+'</button>'}).join('')+'</div>'+
      '<div class="mchc"><button data-mb="back"'+(!R.pk.length||R.lock?' disabled':'')+'>⌫ 退 一個</button></div></div><div id="mfb" class="mfb"></div>');
    void need}
  /* 🔄 拖曳 變身（四年級）：上面 的 字 拖到 下面 格子（點一下 ＝ 放到 第一個 空格；點 格子 裡 的 字 ＝ 拿回去）；
     第一格 自動 大寫、最後 一格 的 標點 自動 變成 要 的 標點（魔法）；放滿 自動 檢查 */
  function dtok(x){return String(x).replace(/([?.!,])/g,' $1').split(' ').filter(function(y){return y})}
  function dshow(w,k,n,last){if(/^[?.!,]$/.test(w))return k===n-1?last:w;return k===0?w.charAt(0).toUpperCase()+w.slice(1):(w==='I'?w:w.charAt(0).toLowerCase()+w.slice(1))}
  function dcls(w){var x=String(w).toLowerCase();return x==='he'?'b':x==='she'?'p':x==='is'?'y':/^[?.!,]$/.test(w)?'pn':''}
  function drawDg(){var d=R.q.dg;if(!R.dg)R.dg={src:dtok(d.f),tgt:dtok(d.t),slot:[]};var G2=R.dg,n=G2.tgt.length,last=G2.tgt[n-1];
    frame('<div class="mdg"><div class="mdr">'+G2.src.map(function(w,i){return '<span class="mdt '+dcls(w)+(G2.slot.indexOf(i)>=0?' gone':'')+'" data-dt="'+i+'">'+esc(w)+'</span>'}).join('')+'</div>'+
      '<div class="mdz">'+esc(d.fz)+'</div><div class="mdto">🪄 變成 ➜ '+esc(d.tz)+'</div>'+
      '<div class="mdr" id="mdD">'+G2.tgt.map(function(_,k){var i=G2.slot[k];return '<span class="mds'+(i!=null?' full':'')+'" data-ds="'+k+'">'+(i!=null?'<span class="mdt '+dcls(G2.src[i])+(R.mag===k?' mag':'')+'" data-dk="'+k+'">'+esc(dshow(G2.src[i],k,n,last))+'</span>':'')+'</span>'}).join('')+'</div></div><div id="mfb" class="mfb"></div>');R.mag=-1}
  function dPut(i,k){var G2=R.dg;if(R.lock)return;var k0=G2.slot.indexOf(i),o2=G2.slot[k];if(k0>=0)G2.slot[k0]=(o2!=null&&o2!==i)?o2:null;G2.slot[k]=i;   /* 2026-10-31 第三十六次 第 3 點：格子 ↔ 格子 互相 交換 */
    
    var n=G2.tgt.length,w=G2.src[i];if(dshow(w,k,n,G2.tgt[n-1])!==w)R.mag=k;
    var full=true;for(var q=0;q<n;q++)if(G2.slot[q]==null)full=false;drawDg();
    if(full){var s=G2.slot.map(function(j,kk){return dshow(G2.src[j],kk,n,G2.tgt[n-1])}).join(' ').replace(/ ([?.!,])/g,'$1');var ok=s===R.q.dg.t;
      var D=EL.querySelector('#mdD');if(D)D.classList.add(ok?'win':'bad');pick(ok?0:1)}}
  function dDown(e){var t=e.target.closest&&e.target.closest('.mdt');if(!t||!R||R.lock||!R.dg)return;var i=+t.getAttribute('data-dt'),fk=t.hasAttribute('data-dk')?+t.getAttribute('data-dk'):-1;
    if(fk>=0)i=R.dg.slot[fk];else if(t.classList.contains('gone'))return;e.preventDefault();
    var x0=e.clientX,y0=e.clientY,fly=null,hov=null,pid=e.pointerId;
    var mv=function(v){if(v.pointerId!==pid)return;if(!fly&&(v.clientX-x0)*(v.clientX-x0)+(v.clientY-y0)*(v.clientY-y0)>64){var r=t.getBoundingClientRect();fly=t.cloneNode(true);fly.className+=' mfly';fly.style.width=r.width+'px';fly._ox=x0-r.left;fly._oy=y0-r.top;document.body.appendChild(fly);t.style.opacity='.3'}
      if(fly){fly.style.left=(v.clientX-fly._ox)+'px';fly.style.top=(v.clientY-fly._oy)+'px';var u=document.elementFromPoint(v.clientX,v.clientY),s0=u&&u.closest?u.closest('.mds'):null;if(s0!==hov){if(hov)hov.classList.remove('hov');hov=s0;if(hov)hov.classList.add('hov')}}};
    var up=function(v){if(v.pointerId!==pid)return;document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);t.style.opacity='';
      if(fly){if(fly.parentNode)fly.parentNode.removeChild(fly);if(hov){dPut(i,+hov.getAttribute('data-ds'));return}if(fk>=0){R.dg.slot[fk]=null;drawDg()}return}
      if(fk>=0){R.dg.slot[fk]=null;drawDg();return}
      for(var k=0;k<R.dg.tgt.length;k++)if(R.dg.slot[k]==null){dPut(i,k);return}};
    document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}
  function timer(){var dur=kind().sec*1000,b=document.getElementById('mgbar');if(!b)return;
    b.style.transition='none';b.style.width='100%';void b.offsetWidth;b.style.transition='width '+(dur/1000)+'s linear';b.style.width='0%';
    var k=R.k;later(function(){if(R&&R.k===k&&!R.lock)pick(-1)},dur)}
  /* 答 了 一題：pick ＝ 選了 原本 的 第幾個（0 ＝ 正解，-1 ＝ 時間 到） */
  function pick(i){if(R.lock)return;R.lock=true;var q=R.q,dur=kind().sec*1000,ms=Date.now()-R.ts,ok=i===0,left=Math.max(0,1-ms/dur);
    R.Q.push([ok?1:0,i,Math.round(ms/100)/10,i>=0&&ms<1000?1:0,ok?Math.round(left*1000)/1000:0,q.i]);
    if(ok){R.cb++;if(R.cb>R.best)R.best=R.cb;var s=100+Math.round(400*left)+Math.min(100,(R.cb-1)*20);R.sc+=s;if(R.id==='g10')R.hp=Math.max(0,R.hp-1)}else R.cb=0;
    var b=EL.querySelector('[data-mo="'+i+'"]');if(b)b.classList.add(ok?'ok':'no');var c=EL.querySelector('[data-mo="0"]');if(c&&!ok)c.classList.add('ok');
    var fb=document.getElementById('mfb');
    if(ok){if(fb)fb.innerHTML='<div class="mok">⭐ 答對！＋'+(100+Math.round(400*left))+(R.cb>=2?'　🔥 '+R.cb+' 連擊':'')+'</div>';
      var mq=document.getElementById('mq');if(mq&&R.id==='g4')mq.classList.add('go');if(R.id==='g8'&&mq)mq.innerHTML=String(mq.innerHTML).replace('＿＿','<b class="mfill">'+(q.ot?esc(q.ot[0]):'')+'</b>');
      if(R.id==='g10'){var bo=EL.querySelector('.mboss');if(bo){bo.classList.add('hit');bo.querySelector('i').style.width=(R.hp/8*100)+'%';bo.querySelector('b').textContent='❤ '+R.hp+' ／ 8'}}
      later(go,ok&&R.id==='g4'?1000:750)}
    else{var w3=null;if(fb){var okT=q.ot?q.ot[0]:q.a,you=i>=0&&b?b.textContent.trim():'';if(q.yl&&q.yl.length>1){okT=q.yl.replace('＿',okT);if(you)you=q.yl.replace('＿',you)}fb.innerHTML='<div class="mno">'+(i<0?'⏰ 時間 到':'再 看 一次 正確 答案')+'</div>'+(you?'<div class="myou">❌ <span>'+LV.diffHTML(you,okT)+'</span></div>':'')+'<div class="miss">'+LV.glHTML({ag:q.ag,az:q.az,ae:q.ae,ans:okT,h:q.h})+'</div>';
      /* 2026-12-09 第九十一次：答錯 ＝ 四個 選項 收起來（「❌ 你 選 的」已經 寫 在 下面），正確 答案＋② 才 放得下 iPad 一個 畫面 */
      {var mos=EL.querySelector('.mos');if(mos)mos.style.display='none'}
      /* 2026-12-09 第八十九次 C 第二部分：等人 小遊戲 答錯 也 有 ② 🔍 關鍵 在 這裡（平板 不 出聲 ➜ 只 放 ②；有 ② 多 看 1.2 秒）*/
      try{if(you&&typeof KWM==='function'){KWM(fb.querySelector('.myou span'),fb.querySelectorAll('.miss .gls .gw'));if(window.W3){var ZG={};(q.ag||[]).forEach(function(x){if(x&&x[0])ZG[String(x[0]).toLowerCase().replace(/’/g,"'")]=x[1]});w3=W3.make(fb,{tap:function(w){LV.say(null,w,1)},okSel:'.miss .gls .kwok',zh:function(w){return ZG[String(w).toLowerCase().replace(/’/g,"'")]||LZH(w)},swap:false});if(w3)w3.show(fb.querySelector('.miss .gls'))}}}catch(e){w3=null}}
      /* 2026-12-09 第九十一次（我的判斷，老師 同意）：三年級 第三課 題目 的 ② ＝ 正確 關鍵字 唸 兩次（老師 3：唸 兩次 即可）*/
      var kw=w3&&R.D&&R.D.l3?fb.querySelector('.w3c.ok b'):null,kf=kw?(typeof MINIL3W!=='undefined'?MINIL3W:{})[String(kw.textContent).toLowerCase().replace(/’/g,"'").replace(/[^a-z']/g,'')]:'';
      if(kf){var k0=R.k;auPlay(kf,function(){if(!R||R.k!==k0)return;later(function(){auPlay(kf,function(){if(R&&R.k===k0)later(go,Math.round(1500*SLW()))})},500)})}
      else later(go,Math.round((w3?3800:2600)*SLW()))}
    var bar=document.getElementById('mgbar');if(bar){bar.style.transition='none';bar.style.width=bar.getBoundingClientRect().width+'px'}}
  function go(){R.k++;R.dg=null;if(R.k>=R.qs.length||(R.id==='g10'&&R.hp<=0)){fin();return}show()}
  /* 一回合 結束：星星、答對 幾題、最高 連擊、記進 成績 */
  function fin(){clr();var n=R.Q.length,ok=0,fast=0;R.Q.forEach(function(x){ok+=x[0];fast+=x[3]});var st=ok>=n-1?3:ok>=n*.6?2:1,rec=n>=6&&fast*2<=n&&rec1();
    EL.innerHTML='<div class="mg mgend" style="--mc:'+KIND[R.id].c+'"><div class="mgst">'+Array(st+1).join('⭐')+'<span class="dim">'+Array(4-st).join('⭐')+'</span></div>'+
      (R.id==='g10'&&R.hp<=0?'<div class="mgbig">⚔ 魔王 被 打倒 了！</div>':'')+
      '<div class="mgbig">答對 '+ok+' ／ '+n+' 題</div><div class="note big2">最高 🔥 '+R.best+' 連擊　⭐ '+R.sc+' 分</div>'+
      '<div class="note">'+(rec?'📝 記進 成績 了（練習 次數 ＋1）':fast*2>n?'⚠ 太快 亂按 超過 一半 ➜ 這一回 不 算 成績；慢慢 看、用心 答':'（沒有 登入 或 沒有 網路：這一回 沒有 記 成績）')+'</div>'+
      '<div class="mgf2"><button class="mgx go" data-mg="again">▶ 再 玩 一回</button><button class="mgx" data-mg="swap">🔄 換 一種</button></div></div>';
    later(function(){round(next())},9000)}
  /* 記 成績：跟 平常 的 遊戲 一樣 送到 成績系統（score/_client.js 的 佇列；沒有 網路 先 存 平板，等一下 補送） */
  function rec1(){try{if(typeof scLive!=='function'||!scLive())return false;
    var u=SCID+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    var l3=R.D&&R.D.l3,fi=R.D&&R.D.fin,Rr={id:SCID,set:'g'+G+'gm_lm-'+(l3?'l3':fi?'f':R.id),name:'⚡ 等人小遊戲｜'+(l3?'📗 三年級 第三課（'+nmOf(R.id)+'）':fi?'🏁 期末 練習':B[R.id].nm),m:'g',qs:R.Q,raw:R.sc,fix:0,mp:0,mw:0,sec:Math.round((Date.now()-R.t0)/1000),src:'school',dev:SCDEV,u:u,t:Date.now()};
    var QQ=scGet('q')||[];QQ.push(Rr);scPut('q',QQ.slice(-200));scFlush();return true}catch(e){return false}}
  function click(e){var t=e.target,b=t.closest&&t.closest('[data-mo],[data-mt],[data-mb],[data-mg],[data-mau]');if(!b||!R)return;
    if(b.hasAttribute('data-mau')){if(R.q&&R.q.au)auPlay(R.q.au);return}
    if(b.hasAttribute('data-mg')){var a=b.getAttribute('data-mg');round(a==='again'?(R.pm?{pm:R.pm,nm:R.nm,st:''}:R.D&&R.D.l3?{l3:R.id}:R.D&&R.D.fin?{fin:R.id}:R.id):next());return}
    if(b.hasAttribute('data-mo')){pick(+b.getAttribute('data-mo'));return}
    if(R.lock)return;var q=R.q;
    if(b.hasAttribute('data-mb')){R.pk.pop();drawOr();return}
    var i=+b.getAttribute('data-mt');if(R.pk.indexOf(i)>=0)return;R.pk.push(i);
    if(R.pk.length>=q.tiles.length){var s=R.pk.map(function(k){return q.tiles[k]}).join('|');var ok=LV.norm(s)===LV.norm(q.a);drawOr();pick(ok?0:1)}else drawOr()}
  return {
    on:function(){return ON},
    t:{next:function(){return next()},go:function(){go()},round:function(x){round(x)},R:function(){return R}},   /* 量測 用 */
    start:function(el,bank,g){EL=el;B=bank||{};G=g||4;ON=true;el.onclick=click;el.onpointerdown=dDown;
      /* 排句子：方塊 打亂 一次（同一題 一直 同樣 的 順序） */
      R=null;round(next())},
    stop:function(){clr();clearInterval(PT);auStop();ON=false;if(PF&&EL)EL.innerHTML='';PF=null;if(EL){EL.onclick=null;EL.onpointerdown=null}}
  };
})();
