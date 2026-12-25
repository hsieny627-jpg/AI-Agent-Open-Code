/* lesson/_sent_rt.js — 期末句型（g3sent、g4sent）網頁上跑的程式；lesson/_sent.js 讀進來放進每一課的 index.html（跟 _page.html 的程式同一個範圍：KIND、T、A、readRow、scene…）
 * 頁型怎麼寫、顏色的規則、按鈕的規則 ＝ lesson/_sent.js 最上面。改這裡 ➜ 重新 build 兩個年級。
 * 老師的平板可能是舊的 iPad：不用 ?. 、??、inset、aspect-ratio、regex lookbehind。 */
(function(){
var S=window.SENT={pt:0,pn:-1};
function el(t,c,h){var d=document.createElement(t);if(c)d.className=c;if(h!=null)d.innerHTML=h;return d}
function arr(x){return [].slice.call(x)}
function nogap(s){return String(s).replace(/([\u3400-\u9fff\u3001-\u303f\uff01-\uff20])\s+(?=[\u3400-\u9fff\u3001-\u303f\uff01-\uff20])/g,'$1')}
/* 〔⚡ 全部出來〕或量測快轉：不演、不等 */
function quick(){return A.fast||window.__L34FAST}
/* 量「螢幕上真的在哪裡」：舊平板的瀏覽器，縮小過的東西量到的是縮小以前的數字 ➜ 換算回來 */
var ZOLD=null;
function zmOf(e){var z=1;while(e&&e.nodeType===1){z*=parseFloat(getComputedStyle(e).zoom)||1;e=e.parentNode}return z}
function QR(e){if(!e.getBoundingClientRect)return e;if(ZOLD===null){var d=el('div'),i=el('div');d.style.cssText='position:absolute;left:0;top:0;width:100px;height:4px;zoom:.5;visibility:hidden';i.style.width='100px';i.style.height='4px';d.appendChild(i);document.body.appendChild(d);ZOLD=i.getBoundingClientRect().width>75;document.body.removeChild(d)}
  var r=e.getBoundingClientRect(),z=ZOLD?zmOf(e):1;return {left:r.left*z,top:r.top*z,right:r.right*z,bottom:r.bottom*z,width:r.width*z,height:r.height*z}}
/* ══ 字 ══ */
function kw(w){return String(w.getAttribute('data-w')||'').toLowerCase().replace(/[’']/g,'')}
function gly(w){var b=w.querySelector('.gp b');return b?b.textContent:''}
function isW(x){return x.classList.contains('w')}
function isP(x){return x.classList.contains('pu')}
function wds(row){return arr(row.children).filter(isW)}
function beC(w){var k=kw(w);return k==='am'||k==='m'?'be0':k==='is'||k==='s'?'be1':k==='are'||k==='re'?'be2':''}
/* 三國的顏色（am 黃、is 綠、are 紅）：只有「誰配哪一個是」「縮寫」兩種頁用 */
function beAll(row){arr(row.children).forEach(function(w){var c=beC(w);if(c)w.classList.add(c)})}
/* 一列裡的每一句：{w:[字], p:'.' 或 '?', pw:那個標點} */
function sents(row){var out=[],c={w:[],p:''};wds(row).forEach(function(w){if(!isP(w)){c.w.push(w);return}var g=gly(w);if(g===',')return;c.p=g;c.pw=w;out.push(c);c={w:[],p:''}});if(c.w.length)out.push(c);return out}
/* 同一個意思 ＝ 同一個底色；橘色 ＝ 在問人；虛線框 ＝ 中文沒有寫、英文一定要寫。full ＝ 上面有中文塊的頁：每一個字都有底色 */
function paint(row,full){if(row.classList.contains('kk'))return row;row.classList.add('kk');sents(row).forEach(function(s){var q=s.p==='?';
    s.w.forEach(function(w,i){var k=kw(w),h=/(?:^| )h-(\w+)/.exec(w.className),c='';
      if(q&&i===0)c='q';else if(k==='your')c='pink';else if(k==='my')c='gold';else if(h)c=h[1];else if(beC(w)||/^(the|a|an)$/.test(k))c='f';else if(full)c=/^(in|have)$/.test(k)?'v':'c';
      if(c)w.classList.add('k-'+c)});
    if(s.pw&&(q||full))s.pw.classList.add(q?'k-q':'k-c')});
  wds(row).forEach(function(w,i,L){if(i&&isP(w))L[i-1].classList.add('bp')});return row}
/* 提示裡的〔you〕＝ 小方塊，顏色跟句子裡的字一樣 */
function tip(t){return esc(nogap(t)).replace(/\[([^\]]+)\]/g,function(m,w){var k=w.toLowerCase().replace(/[’']/g,''),c='';
  if(w==='空一格')c='us';else if(w==='?'||/^(Are|Do|Where|Is)$/.test(w))c='uq';else if(k==='i'||k==='my')c='u1';else if(k==='you'||k==='your')c='u2';else if(k==='he'||k==='dad')c='u3';else if(k==='she'||k==='mom')c='u4';else if(k==='it')c='u5';
  else if(/^(am|is|are|m|s|re|the|a)$/.test(k))c='uf';else if(k==='in'||k==='have')c='uv';return '<u'+(c?' class="'+c+'"':'')+'>'+w+'</u>'})}
/* 這個字的第一個字母包起來（大寫的提示、變大寫變小寫用） */
function c1of(w){var b=w.querySelector('.gp b');if(!b)return null;var x=b.querySelector('.c1');if(x)return x;var t=b.textContent;b.innerHTML='<span class="c1">'+esc(t.charAt(0))+'</span>'+esc(t.slice(1));return b.querySelector('.c1')}
function firsts(row){return sents(row).filter(function(s){return s.w.length&&/^[A-Z]/.test(gly(s.w[0]))}).map(function(s){return c1of(s.w[0])})}
function hit(w){if(!w)return;w.classList.remove('hit');void w.offsetWidth;w.classList.add('hit');setTimeout(function(){w.classList.remove('hit')},1700)}
/* 稍微放大、稍微發光，再變回來 */
function glow(e,c,ms){if(!e)return;e.classList.remove('glw','glc','glp','glq');void e.offsetWidth;if(ms)e.style.animationDuration=ms+'ms';e.classList.add(c);clearTimeout(e._gl);e._gl=setTimeout(function(){e.classList.remove(c);e.style.animationDuration=''},(ms||2300)+40)}
function puGlow(p,ms){if(p)glow(p.querySelector('.lt'),gly(p)===','?'glq':'glp',ms||1500)}
/* ══ 飛、碰到、發光的小動畫（全部放在 #ani 上面，換頁就拿掉） ══ */
function fxClear(){arr(document.querySelectorAll('.sfly,.fxd,.fxr')).forEach(function(x){if(x.parentNode)x.parentNode.removeChild(x)})}
function gone(x,ms){setTimeout(function(){if(x.parentNode)x.parentNode.removeChild(x)},ms)}
/* 一塊中文飛到英文的位置 */
function fly(from,to,done,o){o=o||{};if(quick()||!from||!to){T(done,60);return}
  var a=QR(from),b=QR(to),f=el('div','sfly',from.innerHTML),ms=(o.ms||720)/(RATE<1?.75:1);f.style.fontSize=a.height/1.24+'px';f.style.left=a.left+'px';f.style.top=a.top+'px';f.style.background=getComputedStyle(from).backgroundColor;$('#ani').appendChild(f);
  var dx=(b.left+b.width/2)-(a.left+a.width/2),dy=(b.top+b.height*(o.at||.3))-(a.top+a.height/2);
  if(f.animate)f.animate([{transform:'none'},{transform:'translate('+dx*.5+'px,'+(dy*.5-(o.up||40))+'px) scale(1.15)',offset:.5},{transform:'translate('+dx+'px,'+dy+'px) scale('+(o.s||.8)+')',opacity:o.op===undefined?.9:o.op}],{duration:ms,easing:'ease-in-out',fill:'forwards'});
  gone(f,ms+20);T(done,o.ms?o.ms-20:700)}
/* 橘色的光從 a 飛到 b */
function comet(a,b,done){if(quick()||!a||!b){T(done,60);return}
  var p=QR(a),q=QR(b),x0=p.left+p.width/2,y0=p.bottom,x1=q.left+q.width/2,y1=q.top,d=Math.max(50,Math.abs(y1-y0)),ms=760/(RATE<1?.75:1),n=9,K=16;
  for(var i=0;i<n;i++){var s=30-i*2.4,o=el('i','fxd'),fr=[];o.style.cssText='left:0;top:0;width:'+s+'px;height:'+s+'px;opacity:0';$('#ani').appendChild(o);
    for(var j=0;j<=K;j++){var t=j/K,e=t*t*(3-2*t),u=1-e,x=u*u*u*x0+3*u*u*e*x0+3*u*e*e*x1+e*e*e*x1,y=u*u*u*y0+3*u*u*e*(y0+d*.7)+3*u*e*e*(y1-d*.7)+e*e*e*y1;fr.push({transform:'translate('+(x-s/2).toFixed(1)+'px,'+(y-s/2).toFixed(1)+'px)',opacity:j?1-i*.09:.3})}
    if(o.animate)o.animate(fr,{duration:ms,delay:i*26,easing:'linear',fill:'both'});gone(o,ms+i*26+30)}
  T(done,ms+60)}
/* 碰到了：一圈光、幾點火花 */
function burst(e){if(quick()||!e)return;var r=QR(e),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.max(r.width,r.height)*.62,c=el('i','fxr');c.style.cssText='left:'+(x-R)+'px;top:'+(y-R)+'px;width:'+R*2+'px;height:'+R*2+'px';$('#ani').appendChild(c);
  if(c.animate)c.animate([{transform:'scale(.35)',opacity:1},{transform:'scale(1.25)',opacity:0}],{duration:520,easing:'ease-out',fill:'forwards'});gone(c,540);
  for(var i=0;i<10;i++){var a=i/10*6.283+.3,s=11+i%3*4,o=el('i','fxd'),d=R*(1+i%3*.28);o.style.cssText='left:'+(x-s/2)+'px;top:'+(y-s/2)+'px;width:'+s+'px;height:'+s+'px';$('#ani').appendChild(o);if(o.animate)o.animate([{transform:'none',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(.3)',opacity:0}],{duration:560,easing:'cubic-bezier(.1,.7,.3,1)',fill:'forwards'});gone(o,580)}}
/* ══ 中文塊 ══ x ＝ [中文, 顏色, 不用寫的說明]；最後的 ？ ＝ 橘色，跟「嗎」和英文的 ? 同一個顏色 */
function zts(zt){var b=el('div','sz');zt.forEach(function(x){var pu=/^[。？！]$/.test(x[0]),c=x[0]==='？'?'q':x[1],s=el('span','szt'+(c?' c-'+c:'')+(pu?' pp':''));s.innerHTML='<b>'+esc(x[0])+'</b><i>'+esc(x[2]||'不用寫')+'</i>';b.appendChild(s)});requestAnimationFrame(function(){szFit(b)});return b}
/* 很長的一句（直的平板）：最後的問號放大的時候不可以跑出畫面 ➜ 整行縮小一點點 */
function szFit(b){var z=b.lastElementChild;if(!z||!b.offsetWidth)return;var a=QR(b.firstElementChild),r=QR(z),W=r.right-a.left,k=(innerWidth-5-(a.left+r.right)/2)/(W/2+.56*r.width);k=Math.max(.7,Math.min(1,k));if(k<1)b.style.setProperty('--szk',k.toFixed(3));var c=(a.left+r.right)/2+(W/2-r.width/2)*k;b.style.setProperty('--gpk',Math.max(1.2,Math.min(1.75,(innerWidth-6-(c-r.width*k/2))/(r.width*k))).toFixed(3))}
function zlast(Z){var c=Z.lastChild;return c?c.querySelector('b'):null}
/* 中文換一句（多了「嗎」、少了「嗎」）：一樣的塊滑過去，新的塊從 from 飛進來 */
function zTo(Z,zt,from,done){var old={},nz=zts(zt);arr(Z.children).forEach(function(s){old[s.firstChild.textContent]=QR(s.firstChild)});Z.innerHTML='';while(nz.firstChild)Z.appendChild(nz.firstChild);
  arr(Z.children).forEach(function(s){s.classList.add('in');s.style.transition='none';var b=s.firstChild,o=old[b.textContent];if(quick()||!b.animate)return;var q=QR(b),z=zmOf(b);
    if(o){var dx=(o.left-q.left)/z;if(Math.abs(dx)>2)b.animate([{transform:'translate('+dx+'px,0)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.3,.8,.4,1)'});return}
    if(s.classList.contains('pp')){if(arr(Z.children).some(function(x){return !old[x.firstChild.textContent]&&!x.classList.contains('pp')}))setTimeout(function(){glow(b,'glp',1500)},980);else glow(b,'glp',1500);return}
    var f=from?QR(from):{left:q.left,top:q.top-150,width:q.width,height:q.height},fx=((f.left+f.width/2)-(q.left+q.width/2))/z,fy=((f.top+f.height/2)-(q.top+q.height/2))/z;
    s.style.zIndex=5;b.animate([{transform:'translate('+fx+'px,'+fy+'px) scale(.5)',opacity:.2},{transform:'translate('+fx*.35+'px,'+(fy*.35-30)+'px) scale(1.7)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:1000,easing:'cubic-bezier(.4,.1,.3,1)'});setTimeout(function(){burst(b)},900)});
  T(done,arr(Z.children).some(function(s){return s.classList.contains('c-q')&&!s.classList.contains('pp')})&&from?1700:1150)}
function popAll(els,ms,n){var k=0;(function one(){if(k>=els.length){T(n,250);return}els[k++].classList.add('in');T(one,ms)})()}
function pop1(w){w.classList.add('in');w.classList.add('pop1');setTimeout(function(){w.classList.remove('pop1')},760)}
function say1(w,n){/* 一個字落下來 ＝ 唸那個字 */var k=w.getAttribute('data-k');pop1(w);if(!k||/^[’']/.test(w.getAttribute('data-w')||'')){T(n,350);return}readRow(k==='i'?'I':k,'',[w],function(){T(n,120)})}
/* ══ 空一格 ══ 一列裡每一個空格：[前一個字, 後一個字]；living room 中間那一格 ＝ [那一格] */
function gapList(row){var ws=wds(row),out=[];ws.forEach(function(w,i){if(i&&!isP(w)&&!w.classList.contains('ct'))out.push([ws[i-1],w]);arr(w.querySelectorAll('.gp.gsp')).forEach(function(g){out.push([g])})});return out}
function off(e,row,k){var x=0;while(e&&e!==row){x+=e[k];e=e.offsetParent}return x}
function gapPos(g){var row=g.parentNode,a=g._pr[0],b=g._pr[1],x0,x1,L=(b||a.parentNode.parentNode).querySelector('.lt')||a.parentNode,bb=L.querySelector('.gp:not(.gsp) b'),h=bb.offsetHeight,y=off(bb,row,'offsetTop'),big=g.classList.contains('big');
  if(b){var p=a.querySelector('.lt');x0=off(p,row,'offsetLeft')+p.offsetWidth;x1=off(L,row,'offsetLeft')}else{x0=off(a,row,'offsetLeft');x1=x0+a.offsetWidth}
  var m=(x1-x0)*(big?.04:.2);g.style.left=x0+m+'px';g.style.width=Math.max(5,x1-x0-2*m)+'px';g.style.top=y+h*(big?.16:.84)+'px';g.style.height=h*(big?.7:.12)+'px'}
function mark(row,pr,big){var g=el('i','sgb'+(big?' big':''));g._pr=pr;row.style.position='relative';row.appendChild(g);gapPos(g);return g}
function marksOf(row){return arr(row.children).filter(function(x){return x.classList.contains('sgb')&&!x.classList.contains('off')})}
function markAll(row){var h=marksOf(row);return gapList(row).map(function(pr){var o=h.filter(function(g){return g._pr[0]===pr[0]&&g._pr[1]===pr[1]})[0];return o||mark(row,pr)})}
/* 寫下一個字以前：這一格自己有一秒鐘，再變成小小淡淡的記號 */
function spIn(row,pr,done){if(quick()){mark(row,pr);T(done,20);return}var g=mark(row,pr,1);T(function(){g.classList.remove('big');gapPos(g);T(done,260)},900)}
/* 按〔空一格〕：手指一格一格點過去，那一格變大；看完變回小記號（keep）或不見 */
function gapShow(row,keep,sp){var L=markAll(row).sort(function(a,b){return parseFloat(a.style.left)-parseFloat(b.style.left)});if(!L.length)return 0;sp=sp||560;var f=el('i','sgf','👆');row.appendChild(f);
  L.forEach(function(g,i){setTimeout(function(){if(!g.parentNode)return;g.classList.remove('big');void g.offsetWidth;g.classList.add('big');gapPos(g);var x=parseFloat(g.style.left)+parseFloat(g.style.width)/2-f.offsetWidth/2,y=parseFloat(g.style.top)+parseFloat(g.style.height)*.98;
      f.style.transition=i?'left .24s,top .24s':'none';f.style.left=x+'px';f.style.top=y+'px'},i*sp)});
  var ms=(L.length-1)*sp+1500;setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f);L.forEach(function(g){if(!g.parentNode)return;g.classList.remove('big');gapPos(g);if(!keep){g.classList.add('off');gone(g,380)}})},ms);return ms+260}
/* 換注音、轉螢幕以後：記號和連線重新放好 */
function regap(){arr(document.querySelectorAll('#card .sgb')).forEach(gapPos);if(S.lk)S.lk()}
var RF0=refitAll;refitAll=function(){RF0();try{regap()}catch(e){}};
/* ══ 每一頁英文句子下面的按鈕（老師 2026-12-25 訊息 41）══ */
var CKT={cap:'第一個字母大寫',be:'<b>am・is・are</b>',the:'<b>the・a</b>',sp:'空一格',end:'標點'},CKO=['cap','be','the','sp','end'];
function rowsNow(){return arr(document.querySelectorAll('#card .row')).filter(function(r){return r.offsetWidth&&r.querySelector('.w.in')})}
var FX={
  cap:function(r,ms){firsts(r).forEach(function(e){glow(e,'glc',ms)});return ms||2300},
  be:function(r,ms){wds(r).forEach(function(w){if(beC(w))glow(w.querySelector('.lt'),'glw',ms)});return ms||2300},
  the:function(r,ms){wds(r).forEach(function(w){if(/^(the|a|an)$/.test(kw(w)))glow(w.querySelector('.lt'),'glw',ms)});return ms||2300},
  sp:function(r,ms){return gapShow(r,!!r.closest('.ser'),ms?260:0)},
  end:function(r,ms){wds(r).forEach(function(w){if(isP(w))glow(w.querySelector('.lt'),'glq',ms);arr(w.querySelectorAll('.gp.apo')).forEach(function(a){glow(a,'glq',ms)})});return ms||2300}};
/* 這一頁有沒有那種字：沒有就不放那一顆 */
function able(k,rows,kind){return rows.some(function(r){if(k==='cap')return kind!=='cards'&&kind!=='pron'&&firsts(r).length>0;if(k==='be')return wds(r).some(function(w){return !!beC(w)});if(k==='the')return wds(r).some(function(w){return /^(the|a|an)$/.test(kw(w))});if(k==='sp')return gapList(r).length>0;return !!r.querySelector('.w.pu,.gp.apo')})}
function press(b,ms){var k=b.getAttribute('data-ck'),t=0;rowsNow().forEach(function(r){t=Math.max(t,FX[k](r,ms)||0)});b.classList.add('on','hot');clearTimeout(b._h);b._h=setTimeout(function(){b.classList.remove('hot')},t||1200);return t}
function bar(cd,kind){var B=$('#skc');if(!B){B=el('div','skc');B.id='skc';var ctl=$('#ani .ctl');ctl.insertBefore(B,ctl.firstChild)}B.innerHTML='';var rows=arr(cd.querySelectorAll('.row')),ks=CKO.filter(function(k){return able(k,rows,kind)});B.style.display=ks.length?'':'none';
  ks.forEach(function(k){var b=el('button','',CKT[k]);b.type='button';b.setAttribute('data-ck',k);b.onclick=function(){press(b)};B.appendChild(b)});
  if(ks.indexOf('end')>=0){var p=el('button','pts');p.type='button';p.id='pts';B.appendChild(p);var dr=function(){p.classList.toggle('on',!!S.pt);p.innerHTML='標點提示：'+(S.pt?'開':'關')};p.onclick=function(){S.pt=S.pt?0:1;dr();if(S.pt&&!A.busy)reread()};dr()}
  return B}
/* 交卷前檢查：按鈕自己一個一個亮 */
function runCk(steps,ms){CKO.forEach(function(k){steps.push(function(n){var b=document.querySelector('#skc button[data-ck="'+k+'"]');if(!b){n();return}var t=press(b,ms);T(n,Math.min(t,k==='sp'?9e3:t)*.92)})})}
/* 開了〔標點提示〕而且這一頁已經演完 ➜ 馬上把這一頁的句子再唸一次，看得到標點放大發光 */
function reread(){var L=arr(document.querySelectorAll('#card .row[data-en]')).filter(function(r){return r.offsetWidth&&r.querySelector('.w.in')&&(!r.parentNode.classList||getComputedStyle(r.parentNode).opacity>.5)}),k=0;if(!L.length)return;clearTimeout(A.at);if(A.pause)$('#cPause').click();A.busy=true;(function nx(){if(k>=L.length){A.busy=false;return}var r=L[k++];readRow(r.getAttribute('data-en'),r.getAttribute('data-v')||'',wordsOf(r),function(){T(nx,250)})})()}
/* 唸整句：〔標點提示〕開著的時候，唸到逗號和 ’ 稍微放大發光；唸完，句點／問號放大發光（上面的中文標點也一起），再變回來 */
var RR0=readRow;readRow=function(t,v,ws,done){var row=ws.length?ws[0].parentNode:null,all=row?wds(row):[];
  if(!S.pt||all.length<2||ws.length!==all.filter(function(x){return !isP(x)}).length||!row.querySelector('.w.pu,.gp.apo')){RR0(t,v,ws,done);return}
  var L=ws.map(function(w){return Math.max(2,(w.getAttribute('data-w')||'').length)}),sum=L.reduce(function(a,b){return a+b},0)||1,acc=0,cut=L.map(function(x){acc+=x;return acc/sum}),cur=-1;
  function go(k){if(k<=cur)return;for(var j=Math.max(cur,0);j<k;j++){var p=all[all.indexOf(ws[j])+1];if(p&&isP(p))puGlow(p)}cur=k;if(k<ws.length){var a=ws[k].querySelector('.gp.apo');if(a)glow(a,'glq',1300)}}
  say(t,v,function(){ws.forEach(function(w){w.classList.remove('spk')});go(ws.length);if(S.zp&&S.zp.parentNode&&/[?.]$/.test(String(t))&&row.closest('#card'))glow(S.zp,'glp',1500);T(function(){done&&done()},1400)},
    function(f){var k=-1;cut.some(function(c,i){if(f<c){k=i;return true}return false});ws.forEach(function(w,i){w.classList.toggle('spk',i===k)});if(k>=0)go(k)})};
/* ── 中文 ➜ 英文，一次寫一個字 ── */
KIND.build=function(c,cd,steps,twice){var Z=zts(c.zt),H=el('div','shl'),box=el('div','ser'),R1=el('div','serow'),R2=null,row2=null;cd.appendChild(Z);cd.appendChild(H);
  var row=paint(rowEl(c.r),1);if(c.sh)R1.appendChild(el('span','seq',''));R1.appendChild(row);box.appendChild(R1);
  if(c.sh){R2=el('div','serow');R2.appendChild(el('span','seq','＝'));row2=paint(rowEl(c.sh),1);R2.appendChild(row2);box.appendChild(R2)}cd.appendChild(box);
  var mx=innerWidth-(c.sh?170:60);fitRow(row,mx);if(row2)fitRow(row2,mx);
  if(row2){/* 兩句第一個字母上下對齊、一樣大 */var z0=Math.min(parseFloat(row.style.zoom)||1,parseFloat(row2.style.zoom)||1);row.style.zoom=row2.style.zoom=z0<1?z0.toFixed(3):''}
  var zs=arr(Z.children),ws=wds(row),gp=gapList(row);S.zp=zlast(Z);
  function tell(t){H.innerHTML=tip(t);H.classList.add('on')}
  function calm(){zs.forEach(function(x){x.classList.remove('now')})}
  /* 新的字以前先空一格；living room 寫完，中間也空一格 */
  function sp(w,n){var pr=gp.filter(function(p){return p[1]===w})[0];if(!pr){n();return}tell('先[空一格]');spIn(row,pr,n)}
  function inner(w,n){var pr=gp.filter(function(p){return !p[1]&&w.contains(p[0])})[0];if(!pr){n();return}tell('2 個字，中間也[空一格]');spIn(row,pr,n)}
  steps.push(function(n){popAll(zs,140,n)});
  c.st.forEach(function(s){steps.push(function(n){calm();var zE=s.z!=null?zs[s.z]:null,wE=s.e!=null?ws[s.e]:null;
    if(s.fl){/* 問句：一個「嗎」變兩個 ➜ 先看到句子的頭（Are／Do／Where）和尾（?） */tell(s.t);s.fl.forEach(function(f){zs[f[0]].classList.add('now')});
      T(function(){var k=0;s.fl.forEach(function(f){var w=ws[f[1]];fly(zs[f[0]].querySelector('b'),w,function(){w.classList.add('in');if(f[2])w.classList.add('ghost');else burst(w.querySelector('.lt'));if(++k<s.fl.length)return;
          calm();s.fl.forEach(function(g){if(!g[2])zs[g[0]].classList.add('used')});ws.forEach(function(x){if(!x.classList.contains('in'))x.classList.add('slot')});say1(ws[s.fl[0][1]],function(){T(n,700)})},{up:70})})},s.w||1300);return}
    if(s.no){zE.classList.add('now');tell(s.t);T(function(){zE.classList.remove('now');zE.classList.add('no');T(n,700)},700);return}
    sp(wE,function(){tell(s.t);if(zE)zE.classList.add('now');wE.classList.remove('slot');
      if(s.gap){wE.classList.add('gap');T(function(){wE.classList.remove('gap');say1(wE,function(){T(n,350)})},s.w||1500);return}
      T(function(){fly(zE?zE.querySelector('b'):null,wE,function(){if(zE){zE.classList.remove('now');zE.classList.add('used')}
        if(isP(wE)){wE.classList.remove('ghost');wE.classList.add('in');puGlow(wE,1500);if(zE)glow(zE.querySelector('b'),'glp',1500);T(n,1500);return}
        say1(wE,function(){inner(wE,function(){T(n,200)})})})},s.w||650)})})});
  steps.push(function(n){H.classList.remove('on');zs.forEach(function(x){x.classList.remove('now');x.classList.remove('used')});/* 寫完：中文亮回來，上下對著看 */readRow(c.r.en,c.r.v,wordsOf(row),function(){T(n,350)})});
  runCk(steps,1500);
  if(row2)steps.push(function(n){R2.querySelector('.seq').classList.add('in');popAll(wds(row2),150,function(){markAll(row2);readRow(c.sh.en,c.sh.v,wordsOf(row2),function(){tell(c.t2||'兩句都對：完整的句子 ＝ 縮寫的句子');T(n,500)})})});
  c.again=function(n){readRow(c.r.en,c.r.v,wordsOf(row),function(){if(!row2){T(n,300);return}T(function(){readRow(c.sh.en,c.sh.v,wordsOf(row2),function(){T(n,300)})},300)})}};
/* ══ 一句變成另一句 ══ 一樣的字滑過去；o.hot 那個字跳起來（新的字從 o.from 飛過來）；大寫、小寫到了那裡才變 */
function chg(w){var c=w.querySelector('.c1');if(!w._o)return;w._o='';w.classList.remove('wait');if(w._k){w.classList.remove(w._k[1]);w.classList.add(w._k[0]);w._k=null}if(!c)return;c.removeAttribute('data-o');c.classList.remove('chg');void c.offsetWidth;c.classList.add('chg');setTimeout(function(){c.classList.remove('chg')},740)}
function morph(box,old,r,map,o,done){var W0=wds(old),R0=W0.map(QR),K0=W0.map(kw),G0=W0.map(gly),nb=paint(rowEl(r),1),N=wds(nb);N.forEach(function(w){w.classList.add('in');w.style.transition='none'});box.replaceChild(nb,old);fitRow(nb,innerWidth-60);if(o.fit)o.fit(nb);
  N.forEach(function(w,i){var m=map[i],g=m>=0?G0[m].charAt(0):'';if(!g||g===gly(w).charAt(0)||!(isP(w)||K0[m]===kw(w)))return;w._o=g;if(quick()){w._o='';return}c1of(w).setAttribute('data-o',g);if(isP(w)){w._k=w.classList.contains('k-q')?['k-q','k-c']:['k-c','k-q'];w.classList.remove(w._k[0]);w.classList.add(w._k[1]);w.classList.add('wait')}});
  if(!quick())N.forEach(function(w,i){if(!w.animate)return;var m=map[i],q=QR(w),z=zmOf(w);
    if(m<0){var f=o.from?QR(o.from):{left:q.left,top:q.top-170,width:q.width,height:q.height},fx=((f.left+f.width/2)-(q.left+q.width/2))/z,fy=((f.top+f.height/2)-(q.top+q.height/2))/z;w.style.zIndex=6;w.animate([{transform:'translate('+fx+'px,'+fy+'px) scale(.4)',opacity:0},{transform:'translate('+fx*.3+'px,'+(fy*.3-20)+'px) scale(1.5)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:1400,easing:'ease-in-out'});return}
    var dx=(R0[m].left-q.left)/z,dy=(R0[m].top-q.top)/z,t0='translate('+dx+'px,'+dy+'px)';if(Math.abs(dx)<3&&Math.abs(dy)<3)return;
    if(i===o.hot){w.style.zIndex=6;w.animate([{transform:t0},{transform:t0+' translateY(.06em) scale(1.08,.9)',offset:.12},{transform:'translate('+dx*.5+'px,'+dy*.5+'px) translateY(-1.2em) scale(1.3)',offset:.56},{transform:'translateY(0) scale(1.08,.92)',offset:.9},{transform:'none'}],{duration:1500,easing:'ease-in-out'})}
    else w.animate([{transform:t0},{transform:t0,offset:.18},{transform:'none'}],{duration:1300,easing:'ease-in-out'})});
  T(function(){N.forEach(function(w){if(!isP(w))chg(w)});if(N[o.hot])burst(N[o.hot].querySelector('.lt'));T(function(){done(nb)},900)},quick()?0:1500)}
/* 「嗎」和 Are、？和 ? 用橘色的線連起來：一眼看出誰變成誰 */
function links(prs){var cd=$('#card'),o=cd.querySelector('.malk');if(o)cd.removeChild(o);if(!prs)return;var z=zmOf(cd),C=QR(cd),s=document.createElementNS('http://www.w3.org/2000/svg','svg'),h='';
  prs.forEach(function(p){if(!p[0]||!p[1])return;var a=QR(p[0]),b=QR(p[1]),x0=(a.left+a.width/2-C.left)/z,y0=(a.bottom-C.top)/z+9,x1=(b.left+b.width/2-C.left)/z,y1=(b.top-C.top)/z-20,d=y1-y0;
    h+='<path class="ln" d="M'+x0+' '+y0+' C'+x0+' '+(y0+d*.75)+' '+x1+' '+(y1-d*.75)+' '+x1+' '+y1+'"/><path class="ah2" d="M'+(x1-13)+' '+(y1-3)+' L'+(x1+13)+' '+(y1-3)+' L'+x1+' '+(y1+17)+'z"/>'});
  s.setAttribute('class','malk');s.setAttribute('width',cd.clientWidth);s.setAttribute('height',cd.clientHeight);s.innerHTML=h;cd.appendChild(s);
  if(!quick())arr(s.querySelectorAll('path')).forEach(function(p){if(!p.animate)return;if(p.getAttribute('class')==='ah2'){p.animate([{opacity:0},{opacity:0,offset:.8},{opacity:1}],{duration:700});return}var L=p.getTotalLength();p.style.strokeDasharray=L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:650,easing:'ease-in-out'})})}
/* ── 「嗎」的魔法：加上「嗎」➜ Are 跳到最前面；拿掉「嗎」➜ 跳回去（老師 2026-12-25 訊息 41 重點 7） ── */
KIND.ma=function(c,cd,steps,twice){var st=A.fast?1:0,Z=zts(st?c.zb:c.za),top=el('div','mab'),H=el('div','shl'),bt=el('button','mabt'),R=paint(rowEl(st?c.b:c.a),1),hot=c.hot||0,hi=c.mv[hot],inv=c.a.t.map(function(_,j){return c.mv.indexOf(j)}),mx=innerWidth-60;
  bt.type='button';cd.appendChild(Z);cd.appendChild(el('div','mas'));top.appendChild(R);cd.appendChild(top);cd.appendChild(H);cd.appendChild(bt);S.zp=zlast(Z);bt.disabled=true;
  /* 兩句一樣大：變來變去，字不會忽大忽小 */
  function fit(r){var o=paint(rowEl(st?c.a:c.b),1);o.style.visibility='hidden';o.style.position='absolute';top.appendChild(o);fitRow(o,mx);var z=Math.min(parseFloat(o.style.zoom)||1,parseFloat(r.style.zoom)||1);top.removeChild(o);r.style.zoom=z<1?z.toFixed(3):''}
  fitRow(R,mx);fit(R);
  function tell(t){H.innerHTML=tip(t);H.classList.add('on')}
  function pw(){return wds(R).pop()}
  function ma(){return Z.querySelector('.c-q:not(.pp) b')}
  function label(){bt.textContent=st?'🪄 拿掉「嗎」':'🪄 加上「嗎」'}
  function lines(){links([[ma(),wds(R)[hot].querySelector('.lt')],[zlast(Z),pw().querySelector('.lt')]])}
  function ready(){label();bt.disabled=false;bt.classList.add('rdy')}
  function toQ(n){var W0=wds(R),f=W0[0].querySelector('.lt'),r0=QR(f),tg=hi>=0?W0[hi].querySelector('.lt'):{left:r0.left-18,width:0,top:r0.top,bottom:r0.bottom};tell(c.t1);st=1;
    zTo(Z,c.zb,bt,function(){S.zp=zlast(Z);comet(ma(),tg,function(){if(hi>=0){W0[hi].classList.remove('k-f');W0[hi].classList.add('k-q');burst(tg)}tell(c.t2);
      T(function(){morph(top,R,c.b,c.mv,{hot:hot,from:ma(),fit:fit},function(nb){R=nb;tell(c.t3);comet(zlast(Z),pw().querySelector('.lt'),function(){chg(pw());burst(pw().querySelector('.lt'));puGlow(pw(),1500);glow(zlast(Z),'glp',1500);
        T(function(){lines();S.lk=lines;T(function(){readRow(c.b.en,c.b.v,wordsOf(R),function(){T(n,500)})},700)},1500)})})},900)})})}
  function toS(n){var W0=wds(R);tell(c.t4);S.lk=null;links();st=0;fly(ma(),bt,function(){},{ms:900,at:.5,s:.4,op:0,up:50});
    zTo(Z,c.za,null,function(){S.zp=zlast(Z);var h=W0[hot];if(hi>=0){h.classList.remove('k-q');h.classList.add('k-f')}else if(h.animate&&!quick())h.animate([{transform:'none',opacity:1},{transform:'translateY(-1.3em) scale(.5)',opacity:0}],{duration:560,easing:'ease-in',fill:'forwards'});tell(c.t5);
      T(function(){morph(top,R,c.a,inv,{hot:hi,fit:fit},function(nb){R=nb;tell(c.t6);chg(pw());puGlow(pw(),1500);glow(zlast(Z),'glp',1500);T(function(){readRow(c.a.en,c.a.v,wordsOf(R),function(){T(n,500)})},1500)})},800)})}
  label();bt.onclick=function(){if(A.busy)return;clearTimeout(A.at);if(A.pause)$('#cPause').click();A.busy=true;bt.disabled=true;bt.classList.remove('rdy');(st?toS:toQ)(function(){A.busy=false;ready()})};
  if(A.fast){/* 全部出來 ＝ 有「嗎」的樣子，線也連好 */steps.push(function(n){arr(Z.children).concat(wds(R)).forEach(function(x){x.classList.add('in')});T(n,0)});steps.push(function(n){setTimeout(function(){if(cd.contains(R)){lines();S.lk=lines}},420);tell(c.t0);ready();n()});return}
  steps.push(function(n){popAll(arr(Z.children),140,n)});steps.push(function(n){popAll(wds(R),200,n)});
  steps.push(function(n){readRow(c.a.en,c.a.v,wordsOf(R),function(){T(n,700)})});
  steps.push(toQ);steps.push(function(n){T(n,1200)});steps.push(toS);steps.push(function(n){ready();T(n,200)})};
/* ── 單字圖卡 ── */
KIND.cards=function(c,cd,steps,twice){var G=el('div','cds'+(c.sm?' sm':'')),pt=innerHeight>innerWidth,cols=pt?(c.colp||2):(c.cols||4);G.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';G.style.setProperty('--n',cols);cd.appendChild(G);
  var X=c.it.map(function(it){var d=el('div','cdc');if(it.p&&ART[it.p])d.insertAdjacentHTML('beforeend','<svg class="scv" viewBox="0 0 200 130">'+ART[it.p]+'</svg>');
    if(it.ch){var h=el('div','cch',esc(it.ch[0]));if(it.ch[1])h.insertAdjacentHTML('beforeend','<i style="color:'+it.ch[1]+'">'+esc(it.ch[0])+'</i>');d.appendChild(h)}
    var r=paint(rowEl(it.r));d.appendChild(r);if(it.tag)d.appendChild(el('div','cdt',esc(nogap(it.tag))));G.appendChild(d);return {d:d,r:r,it:it}});
  X.forEach(function(x){fitRow(x.r,x.d.clientWidth-14)});
  X.forEach(function(x){steps.push(function(n){x.d.classList.add('in');x.d.classList.add('now');wds(x.r).forEach(function(w){w.classList.add('in')});readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(n,220)})})});
  c.again=function(n){var k=0;(function nx(){if(k>=X.length){T(n,300);return}var x=X[k++];x.d.classList.add('now');readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(nx,180)})})()}};
/* ── 問答少一句：看線索補回來 ── */
KIND.qa=function(c,cd,steps,twice){var H=el('div','shl'),box=el('div','qar qarw');cd.appendChild(box);cd.appendChild(H);
  var X=c.rows.map(function(r){var rw=el('div','rw'),r0=paint(rowEl(r));rw.innerHTML='<span class="sp '+r.sp+'">'+r.sp+'</span>';rw.appendChild(r0);box.appendChild(rw);return {rw:rw,r:r0,d:r}});
  X.forEach(function(x){fitRow(x.r,innerWidth-150)});lftFit(box);var B=X[c.blank],O=X[1-c.blank],bw=wds(B.r),ow=wds(O.r);
  var ZQ=null;if(c.zq){ZQ=el('div','qazq',esc(nogap(c.zq)));cd.insertBefore(ZQ,box)}
  steps.push(function(n){if(ZQ)ZQ.classList.add('in');T(n,ZQ?900:0)});
  steps.push(function(n){X.forEach(function(x){x.rw.querySelector('.sp').classList.add('in')});bw.forEach(function(w){w.classList.add('gap')});popAll(ow,200,n)});
  steps.push(function(n){readRow(O.d.en,O.d.v,wordsOf(O.r),function(){T(n,350)})});
  c.cl.forEach(function(k){steps.push(function(n){ow.forEach(function(w){w.classList.remove('lit')});(k.g||[]).forEach(function(i){ow[i].classList.add('lit');hit(ow[i])});H.innerHTML=tip(k.t);H.classList.add('on');
    T(function(){var i=0;(function one(){if(i>=k.f.length){T(n,350);return}var w=bw[k.f[i++]];w.classList.remove('gap');say1(w,one)})()},k.w||1700)})});
  steps.push(function(n){ow.forEach(function(w){w.classList.remove('lit')});H.classList.remove('on');bw.forEach(function(w){w.classList.add('in')});T(n,200)});
  X.forEach(function(x){steps.push(function(n){readRow(x.d.en,x.d.v,wordsOf(x.r),function(){T(n,350)})})});
  c.again=function(n){readRow(X[0].d.en,X[0].d.v,wordsOf(X[0].r),function(){T(function(){readRow(X[1].d.en,X[1].d.v,wordsOf(X[1].r),function(){T(n,300)})},300)})}};
/* ── 直述句 ⇄ 問句：變過去、唸，再變回來、唸；句點、問號出現的時候放大發光（重點 9） ── */
KIND.flip=function(c,cd,steps,twice){var Z=zts(c.za),H=el('div','shl'),box=el('div','flb'),top=el('div'),R=paint(rowEl(c.a),1),sm=paint(rowEl(c.b),1),hot=c.hot||0,inv=c.a.t.map(function(_,j){return c.mv.indexOf(j)});
  Z.classList.add('flz');cd.appendChild(Z);cd.appendChild(H);top.appendChild(R);box.appendChild(top);var S2=el('div','sm');S2.appendChild(sm);box.appendChild(S2);cd.appendChild(box);S.zp=zlast(Z);
  fitRow(R,innerWidth-60);fitRow(sm,innerWidth-60);wds(sm).forEach(function(w){w.classList.add('in')});
  function pu(){var p=wds(R).pop();chg(p);puGlow(p,1500);glow(zlast(Z),'glp',1500)}
  function go(zt,r,map,h){return function(n){zTo(Z,zt,null,function(){S.zp=zlast(Z)});morph(top,R,r,map,{hot:h},function(x){R=x;pu();T(n,1500)})}}
  steps.push(function(n){popAll(arr(Z.children),140,n)});
  steps.push(function(n){popAll(wds(R),220,n)});steps.push(function(n){pu();T(n,1400)});
  steps.push(function(n){readRow(c.a.en,c.a.v,wordsOf(R),function(){T(n,500)})});
  steps.push(function(n){H.innerHTML=tip(c.ta);H.classList.add('on');T(n,1500)});
  steps.push(go(c.zb,c.b,c.mv,hot));
  steps.push(function(n){readRow(c.b.en,c.b.v,wordsOf(R),function(){T(n,700)})});
  steps.push(function(n){H.innerHTML=tip(c.tb);T(n,1500)});
  steps.push(go(c.za,c.a,inv,Math.max(0,c.mv[hot])));
  steps.push(function(n){readRow(c.a.en,c.a.v,wordsOf(R),function(){T(n,400)})});
  steps.push(function(n){H.classList.remove('on');S2.classList.add('in');T(n,900)});
  c.again=function(n){readRow(c.a.en,c.a.v,wordsOf(R),function(){T(function(){readRow(c.b.en,c.b.v,wordsOf(sm),function(){T(n,300)})},400)})}};
/* ── 4 個標點：大大的標點 ➜ 飛進句子裡自己的位置 ➜ 唸 ── */
KIND.pun=function(c,cd,steps,twice){var G=el('div','pus');cd.appendChild(G);
  var X=c.it.map(function(it){var d=el('div','puc'),m=el('div','pum','<b class="'+(it.m==='.'||it.m===','?'lo':it.ap?'hi':'qm')+'"><i>'+esc(it.m)+'</i></b><span>'+esc(it.n)+'</span>'),t=el('div','put'),r=paint(rowEl(it.r)),e=el('em','',esc(nogap(it.t)));t.appendChild(r);t.appendChild(e);d.appendChild(m);d.appendChild(t);G.appendChild(d);
    var mk=it.ap?arr(r.querySelectorAll('.gp.apo')):(it.at||[]).map(function(i){return r.children[i].querySelector('.lt')});return {d:d,m:m,r:r,e:e,it:it,mk:mk}});
  X.forEach(function(x){fitRow(x.r,x.d.querySelector('.put').clientWidth-6)});
  X.forEach(function(x){steps.push(function(n){x.d.classList.add('in');x.d.classList.add('now');x.mk.forEach(function(b){b.classList.add('pmh')});popAll(wds(x.r),120,n)});
    steps.push(function(n){T(function(){fly(x.m.querySelector('b'),x.mk[0],function(){x.mk.forEach(function(b){b.classList.remove('pmh');b.classList.add('pmk')});T(n,300)})},500)});
    steps.push(function(n){x.e.classList.add('on');readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(n,500)})})});
  c.again=function(n){var k=0;(function nx(){if(k>=X.length){T(n,300);return}var x=X[k++];x.d.classList.add('now');readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(nx,200)})})()}};
/* ── 交卷前檢查：下面的按鈕自己一個一個亮 ── */
KIND.chk=function(c,cd,steps,twice){var box=el('div','ckr');cd.appendChild(box);
  var X=c.rows.map(function(r){var e=paint(rowEl(r));box.appendChild(e);return {r:e,d:r}});X.forEach(function(x){fitRow(x.r,innerWidth-60)});lft2(box);
  X.forEach(function(x){steps.push(function(n){popAll(wds(x.r),110,n)})});
  runCk(steps,2200);
  X.forEach(function(x){steps.push(function(n){readRow(x.d.en,x.d.v,wordsOf(x.r),function(){T(n,250)})})});
  c.again=function(n){var k=0;(function nx(){if(k>=X.length){T(n,300);return}var x=X[k++];readRow(x.d.en,x.d.v,wordsOf(x.r),function(){T(nx,250)})})()}};
function lft2(box){var rs=arr(box.children),z=1;rs.forEach(function(r){z=Math.min(z,parseFloat(r.style.zoom)||1)});rs.forEach(function(r){r.style.zoom=z<1?z.toFixed(3):''})}
/* 句子／問答頁（rows）：上顏色；縮寫頁（eq）、誰配哪一個是（pron）：三國的顏色 */
(function(){var F=KIND.rows;KIND.rows=function(c,cd,steps,twice){F(c,cd,steps,twice);var bx=cd.querySelector('.rows'),rs=arr(bx.querySelectorAll('.row'));rs.forEach(function(r){paint(r)});if(c.rows.length===3&&c.link&&!c.eqs)bx.classList.add('r3k');rs.forEach(function(r){fitRow(r)});if(rs.length>1)lftFit(bx)}})();
(function(){var F=KIND.eq;KIND.eq=function(c,cd,steps,twice){F(c,cd,steps,twice);arr(cd.querySelectorAll('.row')).forEach(beAll)}})();
(function(){var F=KIND.pron;KIND.pron=function(c,cd,steps,twice){F(c,cd,steps,twice);if(!c.be)return;var pb=cd.querySelector('.pron');pb.classList.add('k3');arr(pb.querySelectorAll('.pg')).forEach(function(d){d.style.zoom='';if(d.scrollWidth>pb.clientWidth+1)d.style.zoom=(pb.clientWidth/d.scrollWidth).toFixed(3)});arr(cd.querySelectorAll('.row')).forEach(beAll)}})();
/* 每一種頁：畫好以後，下面放按鈕 */
Object.keys(KIND).forEach(function(k){var F=KIND[k];KIND[k]=function(c,cd,steps,twice){F(c,cd,steps,twice);bar(cd,k)}});
/* 換頁：〔標點提示〕變回關（老師：每一頁預設沒有）；同一頁按〔再一次〕不會關 */
var SC0=scene;scene=function(n,fast){if(n!==S.pn){S.pt=0;S.pn=n}S.zp=null;S.lk=null;fxClear();SC0(n,fast)};
var SH0=show;show=function(id){if(id!=='ani'){S.pt=0;S.pn=-1;fxClear()}SH0(id)};
/* 答錯頁、題目：放不下就整塊縮小（手寫題 ＝ 只縮四線格：整塊縮小，筆畫的位置會跑掉）。題目一畫出來就先量一次，不可以先超出再縮小 */
function fitSc(){try{var f=$('#fbk'),b=$('#fbi');if(f&&f.classList.contains('on')&&b){var z=parseFloat(b.style.zoom)||1,h=b.scrollHeight*z,av=innerHeight-26;if(h>av&&z>.62)b.style.zoom=Math.max(.62,z*av/h).toFixed(3)}
  var g=$('#game'),x=$('#qbox');if(g&&g.classList.contains('on')&&x&&G&&G.q&&!G.q.hws&&!G.q.hw){var zq=parseFloat(x.style.zoom)||1,r=x.getBoundingClientRect();if(r.bottom>innerHeight-6&&zq>.62)x.style.zoom=Math.max(.62,zq*(innerHeight-8-r.top)/r.height).toFixed(3)}}catch(e){}}
setInterval(fitSc,160);
function fitHw(){try{var x=$('#qbox'),P=G.hwPads;for(var k=0;k<6&&P;k++){var ov=x.getBoundingClientRect().bottom-(innerHeight-8);if(ov<=0)break;var T={},n=0;[].forEach.call(document.querySelectorAll('#hwsr .hwpad'),function(e){var t=Math.round(e.getBoundingClientRect().top/20);if(!T[t]){T[t]=1;n++}});var h=P[0].u()*3.5;G.hwz=(G.hwz||1)*Math.max(.7,(h-ov/Math.max(1,n)-1)/h);P.forEach(function(p){p.size()})}}catch(e){}}
var NXSC=next;next=function(){G.hwz=1;G.hwPads=null;$('#qbox').style.zoom='';NXSC();fitSc();if(G.q&&G.q.hws)setTimeout(fitHw,0)};
var FS0=fbShow;fbShow=function(ok,my){$('#fbi').style.zoom='';FS0(ok,my);try{var R=$('#fbrows'),y=el('div','ryb'),pc=$('#fbi .qpic'),m=$('#fbi .fbmy');R.parentNode.insertBefore(y,R);if(!ok)y.appendChild(el('div','ryl','<i>✔</i>正確答案'));if(pc)y.appendChild(pc);y.appendChild(R);
  if(m){var sx=m.querySelector('s'),lt=/時間/.test(m.textContent)&&!/[A-Za-z]/.test(m.textContent);m.textContent='';m.appendChild(el('span','myl',lt?'⏰ 時間到':'✖ 你的答案'));if(sx&&!lt)m.appendChild(sx)}
  /* 黃底有左右留白 ➜ 句子再量一次寬度 */[].forEach.call(R.querySelectorAll('.row'),function(r){fitRow(r,Math.min(innerWidth-(R.querySelector('.sp')?190:130),1080))});if(R.children.length>1)lftFit(R);ryFit(y,R)}catch(e){}};/* 句子一定在黃色那一塊裡面：量真的位置，超出就一起縮小一點（最多 24 次） */function ryFit(y,R){var rs=[].slice.call(R.querySelectorAll('.row')),pad=Math.min(26,innerWidth*.02);for(var k=0;k<24;k++){var b=y.getBoundingClientRect(),z=parseFloat(getComputedStyle($('#fbi')).zoom)||1,ov=0;[].forEach.call(R.querySelectorAll('.w,.eqg,.sp'),function(w){var q=w.getBoundingClientRect();ov=Math.max(ov,q.right-(b.right-pad*z),(b.left+pad*z)-q.left)});if(ov<=1)return;rs.forEach(function(r){r.style.zoom=((parseFloat(r.style.zoom)||1)*.965).toFixed(3)})}}window.RYFIT=ryFit;var NX0=next;next=function(){var x=$('#qbox');if(x)x.style.zoom='';NX0()};
/* ══ 聽、說、讀、寫四站 ══（老師 2026-12-25 訊息 15）F L M ＝ 聽；G N O ＝ 說；A B C P I ＝ 讀；D E H J K ＝ 寫 */
var SK={F:0,L:0,M:0,G:1,N:1,O:1,A:2,B:2,C:2,P:2,I:2,D:3,E:3,H:3,J:3,K:3},SKN=[['🎧','聽'],['🎤','說'],['📖','讀'],['✍️','寫']],RCD=null,FOI=[];
function skOf(k){return G.Q&&G.Q[k]?SK[G.Q[k][0]]:-1}
function stage(s,cb){var o=el('div','sk4','<div class="skb"><i>'+SKN[s][0]+'</i>'+SKN[s][1]+'</div><div class="stp">'+SKN.map(function(x,i){return '<span class="'+(i===s?'on':i<s?'ok':'')+'">'+(i<s?'✔ ':x[0]+' ')+x[1]+'</span>'}).join('')+'</div>');document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o);cb()},1300)}
S.after=function(){var q=G.q,s=skOf(G.k),g=$('#gno');if(!q||G.k>=G.Q.length)return;if(g&&s>=0)g.innerHTML='<b class="skt">'+SKN[s][0]+' '+SKN[s][1]+'</b>'+(G.k+1)+'／'+G.Q.length;RCD=null;FOI=[];
  if(q.spz){var t=$('#qbox .typh'),w=$('#qbox .spkw');if(!w&&t)t.textContent=q.lis?'🎧 聽問題，選一句回答':'👀 看中文，選一句英文';
    if(w){var L=(q.foil||[]).slice(),go=function(){if(!L.length||G.q!==q||!window.REC)return;var m=(window.L3AUD||{})[akey(L.shift())];if(!m)return go();REC.ref('audio/'+m[0],function(x){if(x&&G.q===q)FOI.push(x);setTimeout(go,30)})};go()}}};
/* 不看英文，自己說：〔💡 提示〕第一次 ＝ 每個字的第一個字母；第二次 ＝ 聽一次 */
var SPK0=spkUI;spkUI=function(q){SPK0(q);if(window.REC&&!REC.sk4){REC.sk4=1;var s0=REC.score;REC.score=function(r,R,o){RCD=r;if(G.q&&G.q.spz&&FOI.length>1){o=o||{};o.foils=FOI}return s0(r,R,o)}}
  if(!q.spz)return;var b=$('#spkL'),s=$('#qbox .spks'),z=$('#qbox .spkz'),n=0;s.className='spks en e0';s.textContent='';if(z)z.style.display='none';b.textContent='💡 提示';b.classList.add('hnb');$('#spkM').textContent='🎤 想好了，按〔開始 說〕，大聲說。說完會自己停';
  b.onclick=function(){n++;if(n===1){s.className='spks en hn';s.innerHTML=q.spk.split(' ').map(function(w){var m=/^([A-Za-z])([A-Za-z’]*)(.*)$/.exec(w);return m?m[1]+m[2].replace(/[A-Za-z]/g,'_')+m[3]:w}).join('　');b.textContent='🔊 聽一次';fitSc()}else say(q.spk,'')}};
S.credit=function(k){var r=(G.rec||[])[k];return !r?0:r[0]?1:String(r[r.length-1]).indexOf('~c')===0?r[4]||0:0};
var END0=end;end=function(){END0();try{var c=[[0,0],[0,0],[0,0],[0,0]];G.Q.forEach(function(x,k){if(!(G.rec||[])[k])return;var s=SK[x[0]];c[s][1]++;c[s][0]+=S.credit(k)});[].forEach.call(document.querySelectorAll('#end .r4'),function(e){e.parentNode.removeChild(e)});
  var h=el('div','r4',SKN.map(function(x,i){var n=c[i][1],v=Math.round(c[i][0]*10)/10,p=n?c[i][0]/n:0;return n?'<div class="'+(p>=.9?'hi':p>=.7?'mid':'lo')+'"><b>'+x[0]+' '+x[1]+'</b><u>'+v+' / '+n+'</u><s><i data-p="'+Math.round(p*100)+'"></i></s><em>'+(p>=.9?'太強了！':p>=.7?'很棒！':'再練一次')+'</em></div>':''}).join(''));$('#res').insertAdjacentElement('afterend',h);h.style.gridTemplateColumns='repeat('+h.children.length+',minmax(0,1fr))';setTimeout(function(){[].forEach.call(h.querySelectorAll('s i'),function(e){e.style.width=e.getAttribute('data-p')+'%'})},30)}catch(e){}};
/* 說的題：答完可以聽自己說的，跟正確的比一比 */
var FS1=fbShow;fbShow=function(ok,my){FS1(ok,my);if(G.q&&G.q.spk&&RCD&&window.REC){var w=$('#fbi .fbrp');if(w){var b=el('button','fbgo mys','🎧 聽我說的');b.style.background='#2F6FE0';b.style.color='#fff';b.onclick=function(){hush();try{var a=new Audio(REC.wav(RCD));a.play().catch(function(){})}catch(e){}};w.appendChild(b)}}};
var NX2=next;next=function(){var s=skOf(G.k+1),p=skOf(G.k);if(s>=0&&s!==p&&!(G.rn>1)&&!window.__L34FAST&&!window.__SK4OFF){clearInterval(TMR);hush();var me=G,k=G.k;stage(s,function(){if(G===me&&G.k===k){NX2();S.after()}});return}NX2();S.after()};
})();
