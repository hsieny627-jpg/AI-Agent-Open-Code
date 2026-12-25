/* live/_snd_host.js — 🎤 字母的聲音 錄音任務（⚡ 現場任務 大螢幕；老師 12/21 第 3-(6) 點、12/24「③ 分兩批、每台題目不一樣；先試錄的班：每一班」）。規格 snd/CLAUDE.md。
 * cfg ＝ {set:'snd', pk:'a' Aa～Nn｜'o' Oo～Zz, two:1 兩人一台, sm:'a' 先聽再說｜'b' 直接說, ph:1 單號錄音｜2 雙號錄音}
 * 一人一台：上半場單號錄音、雙號安靜聽；時間過一半自己交換（或老師按〔🔁 現在就交換〕）。兩人一台：你說我猜，不用分批。
 * 不排名次：錄音要老師聽過才算；大螢幕 ＝ 全班一起把水晶點亮。結束 ＝ 最多人聽錯的 3 個聲音，全班一起說。 */
var SNL={a:'abcdefghijklmn',o:'opqrstuvwxyz'},SNN={a:'Aa～Nn',o:'Oo～Zz'};
function snBig(l){return '<span class="en">'+l.toUpperCase()+l+'</span>'}
function sndBox(){var k=CRS.sndk||'a',t=CRS.snd2?1:0,m=CRS.snds==='b'?'b':'a',B=function(a,on,b,s){return '<button '+a+' class="pmb'+(on?' on':'')+'"><b>'+b+'</b><small>'+s+'</small></button>'};
  return '<div class="sndb"><div class="note">① 今天錄哪些字母：</div><div class="pmg r2sg">'+B('data-snk="a"',k==='a','Aa～Nn','14 個字母')+B('data-snk="o"',k==='o','Oo～Zz','12 個字母')+'</div>'+
    '<div class="note">② 平板：</div><div class="pmg r2sg">'+B('data-snt="1"',!t,'🙋 一人一台','分兩批：單號錄音、雙號安靜聽，時間過一半自己交換')+B('data-snt="2"',t,'👥 兩人一台','你說我猜：一位說聲音，另一位聽、選字母')+'</div>'+
    (t?'':'<div class="note">③ 錄音以前：</div><div class="pmg r2sg">'+B('data-snm="a"',m==='a','👂 先聽老師，再說','練習用')+B('data-snm="b"',m==='b','🎤 不聽，直接說','看學生自己會不會')+'</div>')+
    '🔒 錄音在平板上就鎖起來，只有老師看板打得開。每一台平板的字母順序都不一樣，旁邊的人說什麼都幫不上忙。</div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-snk],[data-snt],[data-snm]');if(!b)return;if(b.hasAttribute('data-snk'))CRS.sndk=b.getAttribute('data-snk');else if(b.hasAttribute('data-snt'))CRS.snd2=b.getAttribute('data-snt')==='2';else CRS.snds=b.getAttribute('data-snm');crDraw()});
/* 每一個人：錄了哪些、聽對幾題 */
function snP(){var c=CRS.cfg||CRS.lastS,P={};Object.keys(CRS.crp||{}).forEach(function(id){var p=CRS.crp[id];if(p&&c&&p.t===c.t)P[id]=p});return P}
function snCnt(P,l){var n=0;for(var id in P)if(String(P[id].L||'').indexOf(l)>=0)n++;return n}
function snCrys(P,c){var N=Math.max(1,Object.keys(P).length);return '<div class="snc">'+SNL[c.pk==='o'?'o':'a'].split('').map(function(l){var n=snCnt(P,l),k=Math.round(Math.min(1,n/N)*100);return '<div class="snq'+(n&&n>=N?' full':'')+'"><i><u style="height:'+k+'%"></u><b class="en">'+l.toUpperCase()+l+'</b></i><em>'+(n?n+' 人':'')+'</em></div>'}).join('')+'</div>'}
function snSwapIn(){var c=CRS.cfg;return c&&!c.two&&c.ph!==2?Math.max(0,crLeft()-c.d/2):0}
function sndLB(){var c=CRS.cfg,o=$('#hcrr .in');if(!c||!o)return;var P=snP(),on=online().filter(function(id){return id.slice(0,3)===String(H.cls)}),ids={},k;on.concat(Object.keys(P)).forEach(function(id){ids[id]=1});ids=Object.keys(ids).sort();
  if(CRS.built!==c.t||!$('#snw')){CRS.built=c.t;o.innerHTML='<div class="crxh"><div><h1>🎤 字母的聲音 '+SNN[c.pk==='o'?'o':'a']+'</h1><div class="crxs">'+esc(H.cls)+' 班 · 🔒 錄音鎖起來，只有老師打得開</div></div><div class="crxr"><div id="crclk" class="crclk">⏱ '+crMM(crLeft())+'</div></div></div><div id="snw"></div><div id="sncw"></div>'+
      '<div class="hbar"><span class="crlf">⏱ 只剩：</span>'+[1,2,3,5].map(function(m){return '<button data-crleft="'+m+'" class="ghost">'+m+' 分鐘</button>'}).join('')+(c.two?'':'<button id="snsw" class="big">🔁 現在就交換</button>')+'<button id="crend" class="big stopb">⏹ 提早結束</button></div>'}
  var chip=function(id,s){return '<span class="snh'+(P[id]?' ok':'')+'"><b>'+(+id.slice(3))+'</b>'+(s?'<small>'+s+'</small>':'')+'</span>'},w='';
  if(c.two){var sh={},L=[];ids.forEach(function(id){if(sh[id])return;var p=P[id];sh[id]=1;if(p&&p.p)sh[p.p]=1;L.push('<span class="snh'+(p?' ok':'')+'"><b>'+(+id.slice(3))+(p&&p.p?' 👥 '+(+String(p.p).slice(3)):'')+'</b>'+(p?'<small>⭐ '+(+p.ok||0)+'</small>':'')+'</span>')});
    w='<div class="snp one"><h2>👥 你說我猜</h2><p>一位看字母、說聲音 ➜ 另一位轉過去，再聽、選字母 ➜ 交換</p><div class="snhs">'+(L.join('')||'<span class="crjh">👉 請學生掃右下角 QR Code ➜ 登入</span>')+'</div></div>'}
  else{var a=[],b=[];ids.forEach(function(id){((+id.slice(3))%2===1?a:b).push(id)});var r1=c.ph!==2,pn=function(L,rec,odd){return '<div class="snp '+(rec?'rec':'ear')+'"><h2>'+(rec?'🎤 現在錄音':'👂 現在安靜聽')+'<em>'+(odd?'單號':'雙號')+'</em></h2><div class="snhs">'+(L.map(function(id){var p=P[id];return chip(id,p?(rec?'🎤 '+String(p.L||'').length:'✅ '+(+p.ok||0)):'')}).join('')||'<span class="crjh">👉 請學生掃右下角 QR Code ➜ 登入</span>')+'</div></div>'};
    w='<div class="snt2">'+pn(a,r1,1)+pn(b,!r1,0)+'</div><div class="snx">'+(r1?'🔁 再 <b id="snxt">'+crMM(snSwapIn())+'</b> 交換':'🔁 已經交換好了')+'</div>'}
  if($('#snw').innerHTML!==w)$('#snw').innerHTML=w;w=snCrys(P,c);if($('#sncw').innerHTML!==w)$('#sncw').innerHTML=w;k=$('#snsw');if(k)k.textContent=c.ph===2?'🔁 換回來':'🔁 現在就交換'}
/* 每半秒：倒數、時間過一半自己交換一次 */
function sndTick(){var c=CRS.cfg,e=$('#snxt');if(!c||c.two||c.ph===2)return;var l=snSwapIn();if(e)e.textContent=crMM(l);if(l<=0&&crLeft()>0)sndSwap()}
function sndSwap(){var c=CRS.cfg;if(!c||c.two||c.fin)return;c.ph=c.ph===2?1:2;LDB.must('PATCH','rooms/'+H.code+'/cr',{ph:c.ph},6);sndLB();var o=$('#hcrr .in'),b=document.createElement('div');b.className='snsb';b.innerHTML='🔁 交換！<small>'+(c.ph===2?'🎤 雙號錄音　👂 單號安靜聽':'🎤 單號錄音　👂 雙號安靜聽')+'</small>';o.appendChild(b);setTimeout(function(){b.remove()},window.__NOGO?20:2600)}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#snsw'))sndSwap()});
/* 結束：全班錄了幾個、最多人聽錯的 3 個聲音（按一下放老師的聲音，全班一起說）*/
function sndDone(){var c=CRS.cfg||CRS.lastS;if(!c)return;CRS.lastS=c;var P=snP(),ids=Object.keys(P),n=0,W={},A=[];ids.forEach(function(id){n+=String(P[id].L||'').length;String(P[id].w||'').split('').forEach(function(l){if(l)W[l]=(W[l]||0)+1})});A=Object.keys(W).sort(function(a,b){return W[b]-W[a]||(a<b?-1:1)}).slice(0,3);
  $('#hcrr .in').innerHTML='<div class="sett crendp"><h1>🎉 全班一起錄好 <b class="snn">'+n+'</b> 個聲音！</h1></div>'+snCrys(P,c)+
    (A.length?'<div class="snw3"><h2>👂 最多人聽錯的'+(A.length>1?' '+A.length+' 個':'')+'聲音 ➜ 點一下，全班一起說</h2><div>'+A.map(function(l){return '<button class="snpl" data-snp="'+l+'">'+snBig(l)+'<em>🔊 '+W[l]+' 人聽錯</em></button>'}).join('')+'</div></div>':'')+
    '<div class="note big2">🎧 老師看板〔🎤 口說〕：聽錄音、按 ✔ 或 ✖。</div><div class="hbar"><button id="crend" class="big go">⏹ 結束（學生回現場任務）</button></div>'}
/* 按了〔⏹ 結束〕：學生回現場任務；老師可以馬上去聽（同一台電腦打過密碼，不用再打）*/
function sndEnd(){$('#hcrr .in').innerHTML='<div class="sett crendp"><h1>✅ 結束了，學生的平板回到現場任務</h1></div><div class="crlk crlkb"></div><div class="row"><button id="sngo" class="big go">🎧 去聽學生的錄音 ↗</button></div><div class="note big2">以後要聽：老師看板 ➜〔🎤 口說〕</div><div class="hbar"><button id="crhome" class="big">⬅ 回設定</button></div>'}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#sngo'))window.open('../snd/teacher.html?c='+H.cls,'_blank')});
var SNA=null;document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-snp]');if(!b)return;if(!SNA)SNA=new Audio();var u='../phonics/au/'+(SNAU[b.getAttribute('data-snp')])+'.mp3',n=0,g=b.__g=(b.__g||0)+1;b.classList.add('on');SNA.onended=function(){if(b.__g!==g)return;if(++n<2)setTimeout(function(){if(b.__g===g){SNA.currentTime=0;SNA.play()}},450);else b.classList.remove('on')};SNA.src=u;SNA.play()});
