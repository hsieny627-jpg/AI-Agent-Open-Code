/* live/_vz_try.js — 老師練習用的 live/pick.html 專用：不用密碼、不連雲端、不會影響學生；沒有任何學生的名字，登入的燈是假的
 *   pick.html ＝ ⚔️ 左右對戰的設定頁｜?all=1 ＝ 全部任務的新設定頁（預覽，live/_vy.js）｜?old=1 ＝ 現在上課用的設定頁（給老師比較）｜&ms=1～3 ＝ 找任務小比賽（listen/2027-01-02_SET/；秒數只記在這一台）｜&c=304 ＝ 先選好班級｜&cmp=1 ＝ 左上角多一顆〔◀ 回比較頁〕 */
var MSD=[null,{c:'304',t:'期末句型 25 題',ok:function(){return H.cls==='304'&&CRS.set==='se'}},{c:'410',t:'拼音地圖：母音 25 題 ①',ok:function(){return H.cls==='410'&&CRS.set==='pm'&&CRS.pk==='vw1'}},{c:'311',t:'經典搶答，10 題',ok:function(){return H.cls==='311'&&H.game==='classic'&&H.n===10}}];
(function(){
  var Q=location.search,ALL=/[?&]all=1/.test(Q),OLD=/[?&]old=1/.test(Q),MS=+((/[?&]ms=([1-3])/.exec(Q)||[])[1]||0),C=(/[?&]c=(\d{3})/.exec(Q)||[])[1]||'',
    NM=function(c,n){for(var i=1;i<=n;i++)H.NM[c+(i<10?'0':'')+i]=''},OKM='👌 這一頁是練習用。在〔⚡ 現場任務 大螢幕〕按這裡 ➜ ';
  H.NM={};NM('304',28);NM('410',29);if(ALL||OLD)['307','311','402','406','409','400'].forEach(function(c){NM(c,28)});
  /* 假的登入燈：一個一個亮起來 */
  crWhoStart=function(){clearInterval(CRS.wtm);var c=H.cls,S=clsSeats(c),dw=function(){var e=$('#crwho');if(!e){clearInterval(CRS.wtm);return}if(VZ.fkc!==c){VZ.fkc=c;VZ.fake=0}VZ.fake=Math.min(S.length,(VZ.fake||0)+2);var L=S.slice().sort(function(a,b){return (a*7)%31-(b*7)%31}).slice(0,VZ.fake).map(function(s){return c+(s<10?'0':'')+s});e.innerHTML=vzT(whoHTML(L,c));whoBtn('#crstart',L.length>=S.length)};dw();CRS.wtm=setInterval(dw,700)};
  crStart=function(){if(MS){msEnd();return}var m=$('#crmsg');if(m)m.innerHTML=OKM+'全班的平板一起開始'};
  crNx=function(){};
  mkRoom=function(){if(MS){msEnd();return}var m=$('#mkm');if(m)m.innerHTML=OKM+'出現 QR Code'};
  if(ALL||OLD){
    /* 夢想、Review 2 的開關：只在這一頁變色，不會存到雲端 */
    drLoad=function(){if(DRO.c!==H.cls){DRO.c=H.cls;DRO.v=''}drDraw()};drSet=function(m){DRO.v=m?String(m):'';drDraw('（練習用，沒有存）')};
    r2mLoad=function(){if(R2MO.c!==H.cls){R2MO.c=H.cls;R2MO.v=''}r2mDraw()};r2mSet=function(m){R2MO.v=String(m);r2mDraw('（練習用，沒有存）')};
    if(ALL){VY.nosv=!!MS;vyOn();VY.p='cls'}
    if(C){H.cls=C;H.g=H.qg=C.charAt(0)==='3'?3:4;CRS.cls=C;if(ALL)VY.p='home'}
    setDraw();scr('hset');if(MS)msGo();else if(/[?&]cmp=1/.test(Q)){var bk=document.createElement('a');bk.id='pkbk';bk.href='../listen/2027-01-02_SET/index.html';bk.textContent='◀ 回比較頁';document.body.classList.add('pkmsb');document.body.appendChild(bk)}return}
  /* ── 🎯 找任務小比賽：老師自己比「現在的」和「新的」哪一個快 ── */
  function msGo(){var M=MSD[MS],b=document.createElement('div'),t0=Date.now(),n=0,px=0,pos=new Map(),W=function(){return {s:Math.max(1,Math.round((Date.now()-t0)/1000)),n:n,p:Math.round(px/innerHeight*10)/10}};b.id='pkms';document.body.classList.add('pkmsb');document.body.appendChild(b);
    var tk=setInterval(function(){b.innerHTML='<i>🎯</i><u><b>'+M.c+' 班</b>'+M.t+'</u><span>'+W().s+' 秒</span>'},250);
    document.addEventListener('click',function(e){if(e.isTrusted!==false||window.__MST)n++},true);
    document.addEventListener('scroll',function(e){var t=e.target===document?document.scrollingElement:e.target,y=t.scrollTop,o=pos.has(t)?pos.get(t):0;if(y>o)px+=y-o;pos.set(t,y)},true);
    msGo.end=function(){var ok=M.ok(),r=W(),o=document.getElementById('pkmr')||document.createElement('div'),K=ALL?'new':'old';o.id='pkmr';if(!ok){o.innerHTML='<div><h2>🔍 這一個不是，再找一次</h2><p>要找的是：<b>'+M.c+' 班</b> '+M.t+'</p><button onclick="this.parentNode.parentNode.remove()">繼續找</button></div>';document.body.appendChild(o);return}
      clearInterval(tk);try{var A=JSON.parse(localStorage.getItem('setcmp')||'{}');A[K]=A[K]||{};A[K][MS]=r;localStorage.setItem('setcmp',JSON.stringify(A))}catch(e){}
      o.innerHTML='<div><h2>🎉 找到了！</h2><p class="n"><b>'+r.s+'</b> 秒　<b>'+r.n+'</b> 下　往下捲 <b>'+r.p+'</b> 個畫面</p><a href="../listen/2027-01-02_SET/index.html#ms">➜ 回去比較</a></div>';document.body.appendChild(o)}}
  function msEnd(){msGo.end()}
  /* ⚔️ 練習頁：先選班 */
  setDraw=function(){var h=$('#hset .in');h.innerHTML='<div id="vz" class="vztry"><div class="vzbd"><div class="vzq"><h2>⚔️ 左右對戰：設定頁（練習用）</h2></div><p class="vzp">不會影響學生，每一頁都可以按按看</p><div class="vzg vzg2 vzbig">'+
    [['304','三年級'],['410','四年級']].map(function(x){return '<button class="vzc" data-try="'+x[0]+'"><strong>'+x[1]+'</strong><b>從這裡開始</b></button>'}).join('')+'</div></div></div>'};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-try]');if(!b)return;H.cls=b.getAttribute('data-try');CRS.cls=H.cls;CRS.set='vs';CRS.vtp='';CRS.vtg=0;CRS.vpm=null;CRS.min=0;CRS.vduo=0;VZ.on='';VZ.fake=0;crDraw();scr('hcr')});
  setDraw();scr('hset');if(/^(304|410)$/.test(C)){var b=document.querySelector('[data-try="'+C+'"]');if(b)b.click()}
})();
