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
/* 〔⏩ 快速複習〕（老師 2026-12-26 訊息 51；2026-12-27 訊息 119「速度太快」➜ 放慢）：英文 ＝ 原本的語速（不加快）；等的時間只短一點點；一頁演完停 2 秒才換頁。快 ＝ 少唸重複的（一個一個字不唸，只唸整句；不檢查按鈕），不是唸得快 */
function spd(){return S.qk?1.15:RATE<1?.75:1}
var T0=T;T=function(f,ms){T0(f,S.qk?ms*.9:ms)};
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
/* am 的 a、are 的 a、is 的 i 一律紅色（老師 2026-12-26 訊息 51：這幾個字母縮寫的時候會變成 ’，所以跟 ’ 一樣用紅色）*/
function redv(row){arr(row.querySelectorAll('.w')).forEach(function(w){if(!/^(am|are|is)$/.test(kw(w)))return;var c=c1of(w);if(c)c.classList.add('rv')});return row}
var REDT=/(^|[^A-Za-z’'])([Aa]|[Ii])(m|re|s)(?![A-Za-z])/g;
function redH(h){return h.replace(REDT,function(m,p,v,r){return (/^[Aa]$/.test(v)?r!=='s':r==='s')?p+'<em class="rv">'+v+'</em>'+r:m}).replace(/([A-Za-z])(’)(m|s|re|t)(?![A-Za-z])/g,'$1<em class="rv">$2</em>$3')}
var RE0=rowEl;rowEl=function(r,cls){return redv(RE0(r,cls))};
function redT(root){var w=document.createTreeWalker(root,4,null,false),L=[],n;while(n=w.nextNode())L.push(n);L.forEach(function(t){var p=t.parentNode,h;if(!p||!/[A-Za-z]/.test(t.nodeValue)||p.closest('.row,.rv,svg,textarea,script,style'))return;h=redH(esc(t.nodeValue));if(h.indexOf('class="rv"')<0)return;var x=document.createElement('span');x.innerHTML=h;while(x.firstChild)p.insertBefore(x.firstChild,t);p.removeChild(t)})}
new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(x){if(x.nodeType===1&&x.parentNode)redT(x);else if(x.nodeType===3&&x.parentNode&&!x.parentNode.closest('.rv'))redT(x.parentNode)})})}).observe($('#qbox'),{childList:true,subtree:true});
/* 一列裡的每一句：{w:[字], p:'.' 或 '?', pw:那個標點} */
function sents(row){var out=[],c={w:[],p:''};wds(row).forEach(function(w){if(!isP(w)){c.w.push(w);return}var g=gly(w);if(g===',')return;c.p=g;c.pw=w;out.push(c);c={w:[],p:''}});if(c.w.length)out.push(c);return out}
/* 同一個意思 ＝ 同一個底色；橘色 ＝ 在問人；虛線框 ＝ 中文沒有寫、英文一定要寫。full ＝ 上面有中文塊的頁：每一個字都有底色 */
function paint(row,full){if(row.classList.contains('kk'))return row;row.classList.add('kk');sents(row).forEach(function(s){var q=s.p==='?';
    s.w.forEach(function(w,i){var k=kw(w),h=/(?:^| )h-(\w+)/.exec(w.className),c='';
      if(q&&i===0)c='q';else if(k==='your')c='pink';else if(k==='my')c='gold';else if(h)c=h[1];else if(beC(w)||/^(the|a|an)$/.test(k))c='f';else if(full)c=/^(in|have)$/.test(k)?'v':'c';
      if(c)w.classList.add('k-'+c);if(q&&i===0&&/^where/.test(k))w.classList.add('xwh')});
    if(s.pw&&(q||full))s.pw.classList.add(q?'k-q':'k-c')});redv(row);
  wds(row).forEach(function(w,i,L){if(i&&isP(w))L[i-1].classList.add('bp')});return row}
/* 提示裡的〔you〕＝ 小方塊，顏色跟句子裡的字一樣 */
/* 老師 2026-12-26 訊息 73：Where、mom、? 的底色太接近 ➜ Where（在哪裡）＝ 綠、mom ＝ 淡紅、? ＝ 亮黃（每一頁的問號都一樣）；「嗎」和 Are、Do 照舊橘色 */
function tip(t){return esc(nogap(t)).replace(/\[([^\]]+)\]/g,function(m,w){var k=w.toLowerCase().replace(/[’']/g,''),c='';
  if(w==='空一格')c='us';else if(w==='i'||w==='’')c='ur';else if(/^Where/.test(w))c='uq xwh';else if(w==='?')c='uq xqm';else if(/^(Are|Do|Is)$/.test(w))c='uq';else if(k==='i'||k==='my')c='u1';else if(k==='you'||k==='your')c='u2';else if(/^(he|dad|father|brother|grandpa)$/.test(k))c='u3';else if(/^(she|mom|mother|sister|grandma)$/.test(k))c='u4';else if(k==='it')c='u5';
  else if(/^(am|is|are|m|s|re|the|a)$/.test(k))c='uf';else if(k==='in'||k==='have')c='uv';return '<u'+(c?' class="'+c+'"':'')+'>'+redH(w)+'</u>'})}
/* 這個字的第一個字母包起來（大寫的提示、變大寫變小寫用） */
function c1of(w){var b=w.querySelector('.gp b');if(!b)return null;var x=b.querySelector('.c1');if(x)return x;var t=b.textContent;b.innerHTML='<span class="c1">'+esc(t.charAt(0))+'</span>'+esc(t.slice(1));return b.querySelector('.c1')}
function firsts(row){return sents(row).filter(function(s){return s.w.length&&/^[A-Z]/.test(gly(s.w[0]))}).map(function(s){return c1of(s.w[0])})}
function hit(w){if(!w)return;w.classList.remove('hit');void w.offsetWidth;w.classList.add('hit');setTimeout(function(){w.classList.remove('hit')},1700)}
/* 稍微放大、稍微發光，再變回來 */
function glow(e,c,ms){if(!e)return;e.classList.remove('glw','glc','glp','glq');void e.offsetWidth;if(ms)e.style.animationDuration=ms+'ms';e.classList.add(c);clearTimeout(e._gl);e._gl=setTimeout(function(){e.classList.remove(c);e.style.animationDuration=''},(ms||2300)+40)}
function puGlow(p,ms){if(p)glow(p.querySelector('.lt'),gly(p)===','?'glq':'glp',ms||1500)}
/* ══ 飛、碰到、發光的小動畫（全部放在 #ani 上面，換頁就拿掉） ══ */
function fxClear(){arr(document.querySelectorAll('.sfly,.fxd,.fxr,.cutf')).forEach(function(x){if(x.parentNode)x.parentNode.removeChild(x)})}
function gone(x,ms){setTimeout(function(){if(x.parentNode)x.parentNode.removeChild(x)},ms)}
/* 一塊中文飛到英文的位置 */
function fly(from,to,done,o){o=o||{};if(quick()||!from||!to){T(done,60);return}
  var a=QR(from),b=QR(to),f=el('div','sfly',from.innerHTML),ms=(o.ms||720)/spd();f.style.fontSize=a.height/1.24+'px';f.style.left=a.left+'px';f.style.top=a.top+'px';f.style.background=getComputedStyle(from).backgroundColor;$('#ani').appendChild(f);
  var dx=(b.left+b.width/2)-(a.left+a.width/2),dy=(b.top+b.height*(o.at||.3))-(a.top+a.height/2);
  if(f.animate)f.animate([{transform:'none'},{transform:'translate('+dx*.5+'px,'+(dy*.5-(o.up||40))+'px) scale(1.15)',offset:.5},{transform:'translate('+dx+'px,'+dy+'px) scale('+(o.s||.8)+')',opacity:o.op===undefined?.9:o.op}],{duration:ms,easing:'ease-in-out',fill:'forwards'});
  gone(f,ms+20);T(done,o.ms?o.ms-20:700)}
/* 橘色的光從 a 飛到 b */
function comet(a,b,done){if(quick()||!a||!b){T(done,60);return}
  var p=QR(a),q=QR(b),x0=p.left+p.width/2,y0=p.bottom,x1=q.left+q.width/2,y1=q.top,d=Math.max(50,Math.abs(y1-y0)),ms=760/spd(),n=9,K=16;
  for(var i=0;i<n;i++){var s=30-i*2.4,o=el('i','fxd'),fr=[];o.style.cssText='left:0;top:0;width:'+s+'px;height:'+s+'px;opacity:0';$('#ani').appendChild(o);
    for(var j=0;j<=K;j++){var t=j/K,e=t*t*(3-2*t),u=1-e,x=u*u*u*x0+3*u*u*e*x0+3*u*e*e*x1+e*e*e*x1,y=u*u*u*y0+3*u*u*e*(y0+d*.7)+3*u*e*e*(y1-d*.7)+e*e*e*y1;fr.push({transform:'translate('+(x-s/2).toFixed(1)+'px,'+(y-s/2).toFixed(1)+'px)',opacity:j?1-i*.09:.3})}
    if(o.animate)o.animate(fr,{duration:ms,delay:i*26,easing:'linear',fill:'both'});gone(o,ms+i*26+30)}
  T0(done,ms+60)}
/* 碰到了：一圈光、幾點火花 */
function burst(e){if(quick()||!e)return;var r=QR(e),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.max(r.width,r.height)*.62,c=el('i','fxr');c.style.cssText='left:'+(x-R)+'px;top:'+(y-R)+'px;width:'+R*2+'px;height:'+R*2+'px';$('#ani').appendChild(c);
  if(c.animate)c.animate([{transform:'scale(.35)',opacity:1},{transform:'scale(1.25)',opacity:0}],{duration:520,easing:'ease-out',fill:'forwards'});gone(c,540);
  for(var i=0;i<10;i++){var a=i/10*6.283+.3,s=11+i%3*4,o=el('i','fxd'),d=R*(1+i%3*.28);o.style.cssText='left:'+(x-s/2)+'px;top:'+(y-s/2)+'px;width:'+s+'px;height:'+s+'px';$('#ani').appendChild(o);if(o.animate)o.animate([{transform:'none',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(.3)',opacity:0}],{duration:560,easing:'cubic-bezier(.1,.7,.3,1)',fill:'forwards'});gone(o,580)}}
/* ══ 中文塊 ══ x ＝ [中文, 顏色, 不用寫的說明]；最後的 ？ ＝ 橘色，跟「嗎」和英文的 ? 同一個顏色 */
function zts(zt){var b=el('div','sz'),wh=zt.some(function(x){return /哪裡/.test(x[0])});zt.forEach(function(x){var pu=/^[。？！]$/.test(x[0]),c=x[0]==='？'?'q':x[1],s=el('span','szt'+(c?' c-'+c:'')+(pu?' pp':'')+(wh&&c==='q'&&!pu?' xwh':''));s.innerHTML='<b>'+esc(x[0])+'</b><i>'+esc(x[2]||'不用寫')+'</i>';b.appendChild(s)});requestAnimationFrame(function(){szFit(b)});return b}
/* 很長的一句（直的平板）：最後的問號放大的時候不可以跑出畫面 ➜ 整行縮小一點點 */
function szFit(b){var z=b.lastElementChild;if(!z||!b.offsetWidth)return;var a=QR(b.firstElementChild),r=QR(z),W=r.right-a.left,k=(innerWidth-5-(a.left+r.right)/2)/(W/2+.56*r.width);k=Math.max(.7,Math.min(1,k));if(k<1)b.style.setProperty('--szk',k.toFixed(3));var c=(a.left+r.right)/2+(W/2-r.width/2)*k;b.style.setProperty('--gpk',Math.max(1.2,Math.min(1.75,(innerWidth-6-(c-r.width*k/2))/(r.width*k))).toFixed(3))}
function zlast(Z){var c=Z.lastChild;return c?c.querySelector('b'):null}
/* 中文換一句（多了「嗎」、少了「嗎」）：一樣的塊滑過去，新的塊從 from 飛進來 */
function zTo(Z,zt,from,done){var old={},nz=zts(zt);arr(Z.children).forEach(function(s){old[s.firstChild.textContent]=QR(s.firstChild)});Z.innerHTML='';while(nz.firstChild)Z.appendChild(nz.firstChild);
  arr(Z.children).forEach(function(s){s.classList.add('in');s.style.transition='none';var b=s.firstChild,o=old[b.textContent];if(quick()||!b.animate)return;var q=QR(b),z=zmOf(b);
    if(o){var dx=(o.left-q.left)/z;if(Math.abs(dx)>2)b.animate([{transform:'translate('+dx+'px,0)'},{transform:'none'}],{duration:520/spd(),easing:'cubic-bezier(.3,.8,.4,1)'});return}
    if(s.classList.contains('pp')){if(arr(Z.children).some(function(x){return !old[x.firstChild.textContent]&&!x.classList.contains('pp')}))setTimeout(function(){glow(b,'glp',1500)},980);else glow(b,'glp',1500);return}
    var f=from?QR(from):{left:q.left,top:q.top-150,width:q.width,height:q.height},fx=((f.left+f.width/2)-(q.left+q.width/2))/z,fy=((f.top+f.height/2)-(q.top+q.height/2))/z;
    s.style.zIndex=5;b.animate([{transform:'translate('+fx+'px,'+fy+'px) scale(.5)',opacity:.2},{transform:'translate('+fx*.35+'px,'+(fy*.35-30)+'px) scale(1.7)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:1000/spd(),easing:'cubic-bezier(.4,.1,.3,1)'});setTimeout(function(){burst(b)},900)});
  T(done,arr(Z.children).some(function(s){return s.classList.contains('c-q')&&!s.classList.contains('pp')})&&from?1700:1150)}
function popAll(els,ms,n){var k=0;(function one(){if(k>=els.length){T(n,250);return}els[k++].classList.add('in');T(one,ms)})()}
function pop1(w){w.classList.add('in');w.classList.add('pop1');setTimeout(function(){w.classList.remove('pop1')},760)}
function say1(w,n){/* 一個字落下來 ＝ 唸那個字 */var k=w.getAttribute('data-k');pop1(w);if(S.qk){T(n,480);return}if(!k||/^[’']/.test(w.getAttribute('data-w')||'')){T(n,350);return}readRow(k==='i'?'I':k,'',[w],function(){T(n,120)})}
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
function spIn(row,pr,done){if(quick()||S.qk){mark(row,pr);T(done,20);return}var g=mark(row,pr,1);T(function(){g.classList.remove('big');gapPos(g);T(done,260)},900)}
/* 按〔空一格〕：手指一格一格點過去，那一格變大；看完變回小記號（keep）或不見 */
function gapShow(row,keep,sp){var L=markAll(row).sort(function(a,b){return parseFloat(a.style.left)-parseFloat(b.style.left)});if(!L.length)return 0;sp=sp||560;var f=el('i','sgf','👆');row.appendChild(f);
  L.forEach(function(g,i){setTimeout(function(){if(!g.parentNode)return;g.classList.remove('big');void g.offsetWidth;g.classList.add('big');gapPos(g);var x=parseFloat(g.style.left)+parseFloat(g.style.width)/2-f.offsetWidth/2,y=parseFloat(g.style.top)+parseFloat(g.style.height)*.98;
      f.style.transition=i?'left .24s,top .24s':'none';f.style.left=x+'px';f.style.top=y+'px'},i*sp)});
  var ms=(L.length-1)*sp+1500;setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f);L.forEach(function(g){if(!g.parentNode)return;if(row.closest('.rmw'))return;/* 房間頁：空一格一直看得到 */g.classList.remove('big');gapPos(g);if(!keep){g.classList.add('off');gone(g,380)}})},ms);return ms+260}
/* 換注音、轉螢幕以後：記號和連線重新放好 */
function regap(){arr(document.querySelectorAll('#card .sgb')).forEach(gapPos);if(S.lk)S.lk();if(S.gl)S.gl()}
var RF0=refitAll;refitAll=function(){RF0();try{if(S.lay)S.lay();else regap()}catch(e){}};
/* ══ 每一頁英文句子下面的按鈕（老師 2026-12-25 訊息 41）══ */
/* 🎨 哪幾種頁有顏色開關；HC ＝ 現在這一頁 */
var HUK={build:1,rows:1,cut:1,ask:1,ma:1,flip:1,qa:1,pun:1,chk:1,add:1},HC=null;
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
function press(b,ms){var k=b.getAttribute('data-ck'),t=0,L=rowsNow();if(S.only)L=S.only(k,L);L.forEach(function(r){t=Math.max(t,FX[k](r,ms)||0)});b.classList.add('on','hot');clearTimeout(b._h);b._h=setTimeout(function(){b.classList.remove('hot')},t||1200);return t}
function bar(cd,kind,c){var B=$('#skc');if(!B){B=el('div','skc');B.id='skc';var ctl=$('#ani .ctl');ctl.insertBefore(B,ctl.firstChild)}B.innerHTML='';var rows=arr(cd.querySelectorAll('.row')),ks=CKO.filter(function(k){return able(k,rows,kind)});B.style.display=ks.length?'':'none';
  ks.forEach(function(k){var b=el('button','',CKT[k]);b.type='button';b.setAttribute('data-ck',k);b.onclick=function(){press(b)};B.appendChild(b)});
  if(HUK[kind]&&ks.length){var h=el('button','pts hut');h.type='button';h.id='huT';B.appendChild(h);var hd=function(){h.classList.toggle('on',!!S.hc);h.innerHTML='<span>🎨 <i class="pty">全部</i>顏色<i class="ptx">：'+(S.hc?'開':'關')+'</i></span>'};h.onclick=function(){S.hc=S.hc?0:1;try{localStorage.setItem('sent_hue',S.hc?'1':'0')}catch(e){}hd();hueNow()};hd()}
  if(c&&c.ev&&S.EV){var ev=el('button','evbt','📊 為什麼？看研究證據');ev.type='button';ev.id='evB';ev.onclick=function(){S.EV.open(c.ev)};var ah=cd.querySelector('.ah');if(kind==='whole'||!ah||innerHeight>innerWidth){B.appendChild(ev);B.style.display=''}else ah.appendChild(ev)}/* 橫放 ＝ 放在標題右邊，下面的按鈕才不會多一排；直放 ＝ 下面第二排本來就有空位 */
  if(ks.indexOf('end')>=0){var p=el('button','pts');p.type='button';p.id='pts';B.appendChild(p);var dr=function(){p.classList.toggle('on',!!S.pt);p.innerHTML='<span>標點提示<i class="ptx">：'+(S.pt?'開':'關')+'</i></span>'};p.onclick=function(){S.pt=S.pt?0:1;dr();if(S.pt&&!A.busy)reread()};dr()}
  barFit(B);return B}
/* 橫放：按鈕剛好多出一顆掉到第二排 ➜ 字縮小一點點，排成一排（最小 20）*/
/* 排得進一排嗎？左右多留 12（每一台平板的字寬差一點點，留一點才不會又掉一顆下去）*/
function rowOk(L,C){var w=0,g=parseFloat(getComputedStyle(C).columnGap)||8;L.forEach(function(b){if(b.offsetWidth)w+=b.offsetWidth+g});var P=$('#ani'),pc=getComputedStyle(P);return w-g<=P.clientWidth-parseFloat(pc.paddingLeft)-parseFloat(pc.paddingRight)-12&&L[L.length-1].offsetTop<=L[0].offsetTop+4}
function barFit(B){B.style.fontSize='';if(innerWidth<innerHeight||!B.children.length)return;var f=parseFloat(getComputedStyle(B).fontSize),i;var mn=innerHeight<=640?13:20;for(i=0;i<12&&f>mn;i++){if(rowOk(arr(B.children),B))break;f=Math.max(mn,f*.965);B.style.fontSize=f.toFixed(1)+'px'}}
/* 下面的〔自動播放〕…〔下一個〕也排成一排（橫的畫面）*/
function ctlFit(){var C=$('#ani .ctl');if(!C)return;var B=arr(C.children).filter(function(b){return b.tagName==='BUTTON'&&b.offsetWidth});if(!B.length)return;B.forEach(function(b){b.style.fontSize=''});if(innerWidth<innerHeight)return;
  var f=parseFloat(getComputedStyle(B[0]).fontSize),mn=innerHeight<=640?14:17,i;for(i=0;i<14&&f>mn;i++){if(rowOk(B,C))break;f=Math.max(mn,f*.965);B.forEach(function(b){b.style.fontSize=f.toFixed(1)+'px'})}}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#ani .ctl'))setTimeout(ctlFit,0)});/* 〔自動播放〕按下去字會變長（停止自動）➜ 再排一次 */
/* 🔒 字儘量大（老師 2026-12-28 截圖：「字太小，按鈕較大」）：上面那一條到下面按鈕中間的地方，剛好放滿。
   以前：縮小的時候多縮了 3～4 次、內容少的頁不會放大 ➜ 平板浪費 1 成，老師的電腦（放大 175%）浪費 4 成。自己排版的頁（房間、意思完整嗎、還要加什麼字）照舊 */
var FC0=fitCard,ZMAX=1.6;
function tipsOf(c){var o=[];(function go(x,k,d){if(typeof x==='string'){if(/^t[1-4ab]?$/.test(k))o.push(x)}else if(x&&typeof x==='object'&&d<5)Object.keys(x).forEach(function(q){go(x[q],Array.isArray(x)?'':q,d+1)})})(c,'',0);return o.sort(function(a,b){return b.length-a.length}).slice(0,1)}
fitCard=function(cd){ctlFit();var sd=Math.max(16,innerWidth*(innerWidth<innerHeight?.042:.036));/* 左右留一點：唸到的字會放大 */if(S.lay||!cd.children.length){FC0(cd);return}cd.style.zoom='';puFit(cd);
  var ct=$('#ani .ctl'),top=$('#ani .atop').getBoundingClientRect().bottom,av=innerHeight-(parseFloat(getComputedStyle($('#ani')).paddingBottom)||0)-ct.getBoundingClientRect().height-(parseFloat(getComputedStyle(ct).marginTop)||0)-top-10;
  var c=SC[A.list[A.n]],H=cd.querySelector(':scope>.shl'),h0=H?H.innerHTML:'',t=H&&c?tipsOf(c)[0]:'';if(t)H.innerHTML=tip(t);cd.classList.add('fitm');
  var L=arr(cd.querySelectorAll('*')).filter(function(e){return !e.closest('svg')&&!e.closest('.wpz')&&!/^(BR|I)$/.test(e.tagName)});
  function ok(z){cd.style.zoom=z.toFixed(3);var a=1e9,b=-1e9,l=1e9,r=-1e9;L.forEach(function(e){var q=e.getBoundingClientRect();if(!q.width||!q.height)return;if(q.top<a)a=q.top;if(q.bottom>b)b=q.bottom;if(q.left<l)l=q.left;if(q.right>r)r=q.right});return b-a<=av&&l>=sd&&r<=innerWidth-sd}
  var lo=.42,hi=ZMAX,i,m;if(!ok(hi)){if(ok(1))lo=1;else hi=1;for(i=0;i<8;i++){m=(lo+hi)/2;if(ok(m))lo=m;else hi=m}cd.style.zoom=lo.toFixed(3)}
  cd.classList.remove('fitm');if(t)H.innerHTML=h0};
/* 放大過的卡片裡，一句話最寬不可以超出畫面 */
var FR0=fitRow;fitRow=function(r,max){var cd=$('#card'),z=cd&&cd.contains(r)?parseFloat(cd.style.zoom)||1:1;if(z<=1){FR0(r,max);return}var m0=max||r._mx;FR0(r,Math.min(m0||innerWidth-40,innerWidth*.928/z));r._mx=m0};
/* 交卷前檢查：按鈕自己一個一個亮 */
function runCk(steps,ms){CKO.forEach(function(k){steps.push(function(n){var b=document.querySelector('#skc button[data-ck="'+k+'"]');if(!b){n();return}if(A.fast){b.classList.add('on');n();return}var t=press(b,S.qk?ms*.6:ms);T(n,Math.min(t,k==='sp'?9e3:t)*.92)})})}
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
        if(isP(wE)){wE.classList.remove('ghost');wE.classList.add('in');if(!A.fast){puGlow(wE,1500);if(zE)glow(zE.querySelector('b'),'glp',1500)}T(n,1500);return}
        say1(wE,function(){inner(wE,function(){T(n,200)})})})},s.w||650)})})});
  steps.push(function(n){H.classList.remove('on');zs.forEach(function(x){x.classList.remove('now');x.classList.remove('used')});/* 寫完：中文亮回來，上下對著看 */readRow(c.r.en,c.r.v,wordsOf(row),function(){T(n,350)})});
  if(!S.qk)runCk(steps,1500);
  if(row2)steps.push(function(n){R2.querySelector('.seq').classList.add('in');popAll(wds(row2),150,function(){markAll(row2);readRow(c.sh.en,c.sh.v,wordsOf(row2),function(){tell(c.t2||'兩句都對：完整的句子 ＝ 縮寫的句子');T(n,500)})})});
  c.again=function(n){readRow(c.r.en,c.r.v,wordsOf(row),function(){if(!row2){T(n,300);return}T(function(){readRow(c.sh.en,c.sh.v,wordsOf(row2),function(){T(n,300)})},300)})}};
/* ══ 一句變成另一句 ══ 一樣的字滑過去；o.hot 那個字跳起來（新的字從 o.from 飛過來）；大寫、小寫到了那裡才變 */
function chg(w){var c=w.querySelector('.c1');if(!w._o)return;w._o='';w.classList.remove('wait');if(w._k){w.classList.remove(w._k[1]);w.classList.add(w._k[0]);w._k=null}if(!c)return;c.removeAttribute('data-o');c.classList.remove('chg');void c.offsetWidth;c.classList.add('chg');setTimeout(function(){c.classList.remove('chg')},740)}
function morph(box,old,r,map,o,done){var W0=wds(old),R0=W0.map(QR),K0=W0.map(kw),G0=W0.map(gly),nb=paint(rowEl(r),1),N=wds(nb);N.forEach(function(w){w.classList.add('in');w.style.transition='none'});box.replaceChild(nb,old);fitRow(nb,innerWidth-60);if(o.fit)o.fit(nb);
  N.forEach(function(w,i){var m=map[i],g=m>=0?G0[m].charAt(0):'';if(!g||g===gly(w).charAt(0)||!(isP(w)||K0[m]===kw(w)))return;w._o=g;if(quick()){w._o='';return}c1of(w).setAttribute('data-o',g);if(isP(w)){w._k=w.classList.contains('k-q')?['k-q','k-c']:['k-c','k-q'];w.classList.remove(w._k[0]);w.classList.add(w._k[1]);w.classList.add('wait')}});
  if(!quick())N.forEach(function(w,i){if(!w.animate)return;var m=map[i],q=QR(w),z=zmOf(w);
    if(m<0){var f=o.from?QR(o.from):{left:q.left,top:q.top-170,width:q.width,height:q.height},fx=((f.left+f.width/2)-(q.left+q.width/2))/z,fy=((f.top+f.height/2)-(q.top+q.height/2))/z;w.style.zIndex=6;w.animate([{transform:'translate('+fx+'px,'+fy+'px) scale(.4)',opacity:0},{transform:'translate('+fx*.3+'px,'+(fy*.3-20)+'px) scale(1.5)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:1400/spd(),easing:'ease-in-out'});return}
    var dx=(R0[m].left-q.left)/z,dy=(R0[m].top-q.top)/z,t0='translate('+dx+'px,'+dy+'px)';if(Math.abs(dx)<3&&Math.abs(dy)<3)return;
    if(i===o.hot){w.style.zIndex=6;w.animate([{transform:t0},{transform:t0+' translateY(.06em) scale(1.08,.9)',offset:.12},{transform:'translate('+dx*.5+'px,'+dy*.5+'px) translateY(-1.2em) scale(1.3)',offset:.56},{transform:'translateY(0) scale(1.08,.92)',offset:.9},{transform:'none'}],{duration:1500/spd(),easing:'ease-in-out'})}
    else w.animate([{transform:t0},{transform:t0,offset:.18},{transform:'none'}],{duration:1300/spd(),easing:'ease-in-out'})});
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
/* ── 問答少一句：看線索補回來 ── c.rev ＝ {zq, cl}：同一頁再反過來一次（老師 2026-12-26 訊息 51：先看回答說問句，再看問句說答句）；c.fam ＝ 換家人練習 */
KIND.qa=function(c,cd,steps,twice){var H=el('div','shl'),box=el('div','qar qarw'+(c.fam?' fm2':''));cd.appendChild(box);cd.appendChild(H);
  var X=c.rows.map(function(r){var rw=el('div','rw'),r0=paint(rowEl(r));rw.innerHTML='<span class="sp '+r.sp+'">'+r.sp+'</span>';rw.appendChild(r0);box.appendChild(rw);return {rw:rw,r:r0,d:r}});
  X.forEach(function(x){fitRow(x.r,innerWidth-150)});lftFit(box);
  var ZQ=null,ZR=(c.z||'')+' 很 嗎 在 哪裡 不是 沒有 是的 '+c.rows.map(function(r){return r.t.map(function(t){return zn(t.z||'')}).join(' ')}).join(' ');if(c.zq){ZQ=el('div','qazq');zkFill(ZQ,cutZ(c.zq,ZR),1);ZQ._rw=X[c.blank].rw;cd.insertBefore(ZQ,box)}
  function part(bl,cl,zq,rv){var B=X[bl],O=X[1-bl],bw=wds(B.r),ow=wds(O.r);
    steps.push(function(n){H.classList.remove('on');if(rv){/* 反過來：另外一句變成空的 */if(ZQ){ZQ.classList.remove('in')}bw.forEach(function(w){w.classList.remove('in');w.classList.add('gap')});T(function(){if(ZQ){zkFill(ZQ,cutZ(zq,ZR),1);ZQ._rw=X[bl].rw;ZQ.classList.add('in')}T(n,900)},450);return}if(ZQ)ZQ.classList.add('in');T(n,ZQ?900:0)});
    if(!rv)steps.push(function(n){X.forEach(function(x){x.rw.querySelector('.sp').classList.add('in')});bw.forEach(function(w){w.classList.add('gap')});popAll(ow,200,n)});
    steps.push(function(n){readRow(O.d.en,O.d.v,wordsOf(O.r),function(){T(n,350)})});
    cl.forEach(function(k){steps.push(function(n){ow.forEach(function(w){w.classList.remove('lit')});(k.g||[]).forEach(function(i){ow[i].classList.add('lit');hit(ow[i])});H.innerHTML=tip(k.t);H.classList.add('on');
      T(function(){var i=0;(function one(){if(i>=k.f.length){T(n,350);return}var w=bw[k.f[i++]];w.classList.remove('gap');say1(w,one)})()},k.w||1700)})});
    steps.push(function(n){ow.forEach(function(w){w.classList.remove('lit')});H.classList.remove('on');bw.forEach(function(w){w.classList.remove('gap');w.classList.add('in')});T(n,200)});
    X.forEach(function(x){steps.push(function(n){readRow(x.d.en,x.d.v,wordsOf(x.r),function(){T(n,350)})})})}
  part(c.blank,c.cl,c.zq);if(c.rev)part(1-c.blank,c.rev.cl,c.rev.zq,1);
  if(c.fam){var fu=famUI(c,cd,X,H,ZQ);steps.push(function(n){fu.start();T(n,100)})}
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
/* ══ 2026-12-26 老師訊息 51 新的頁 ══ */
/* ── 一間房間一頁：先看大大的照片 ➜ 照片縮上去、大大的英文 ── c ＝ {p:照片, zh, r:列, two:1＝2 個字, cut:前半段的字母數, pt:['bed','床','room','房間']}
   1 個字 ➜ 前半、後半從兩邊飛過來黏在一起；2 個字 ➜ 停在兩邊，中間「空一格」自己有一格，一直看得到 */
KIND.room=function(c,cd,steps,twice){var B=el('div','rmb'),P=el('div','rmp rmL'),im=el('img'),W=el('div','rmw'+(c.two?' two':'')),r=paint(rowEl(c.r)),H=el('div','shl rmh'),w=wds(r)[0];
  cd.querySelector('.ah').style.display='none';/* 照片上已經有大大的中文 */P.onclick=function(){if(!A.busy)P.classList.toggle('rmL')};/* 點照片 ＝ 再看大一點 */im.alt=c.zh;im.src=c.p;im.draggable=false;P.appendChild(im);P.appendChild(el('b','rmz',esc(c.zh)));B.appendChild(P);W.appendChild(r);B.appendChild(W);cd.appendChild(B);cd.appendChild(H);
  var gs=arr(w.querySelectorAll('.gp')),k=0,A1=[],A2=[],gp=null;gs.forEach(function(g){if(g.classList.contains('gsp')){gp=g;k=99;return}var L=(g.querySelector('b')||g).textContent.length;(k<c.cut?A1:A2).push(g);k+=L});
  function lay(){cd.style.zoom='';var top=$('#ani .atop').getBoundingClientRect().bottom,ctl=$('#ani .ctl').getBoundingClientRect().height,sd=innerHeight<=640&&innerWidth>innerHeight*1.6,h=Math.max(sd?200:240,innerHeight-top-ctl-H.offsetHeight-(sd?22:50));B.style.height=h+'px';B.classList.toggle('sd',sd);
    if(sd){/* 矮的電腦畫面 ➜ 照片在左、大字在右 */var BW=B.clientWidth,ph=Math.min(h,BW*(c.two?.42:.46)/1.5),rw=BW-ph*1.5-30,k2;P.style.setProperty('--l1',(ph*.75+6)+'px');P.style.setProperty('--p1',ph+'px');P.style.setProperty('--p2',h+'px');P.style.setProperty('--t1',(h-ph)/2+'px');P.style.setProperty('--t2','0px');B.style.setProperty('--rw',rw+'px');W.style.height='';r.style.setProperty('--fs',Math.min(170,h*.5)+'px');fitRow(r,rw-26);regap();return}P.style.removeProperty('--l1');
    r.style.setProperty('--fs',Math.max(56,Math.min(230,h*(h<560?.212:.262)))+'px');fitRow(r,innerWidth-(c.two?90:60));
    /* 英文先量好多高，剩下的地方全部給照片（照片 3：2，左右不超出） */var wh,p1,mx=B.clientWidth/1.5,p2=Math.min(h,mx),i;for(i=0;i<9;i++){wh=Math.ceil(QR(r).height)+(c.two?h<560?14:54:4);p1=Math.min(h-wh-8,mx);/* 照片一定要看得清楚：開了注音，字縮小一點，不可以把照片擠小 */var f=parseFloat(r.style.getPropertyValue('--fs'));if(p1>=Math.min(mx,Math.max(198,h*.42))||f<=58)break;r.style.setProperty('--fs',Math.max(58,f*.94)+'px');fitRow(r,innerWidth-(c.two?90:60))}W.style.height=wh+'px';P.style.setProperty('--p1',p1+'px');P.style.setProperty('--p2',p2+'px');P.style.setProperty('--t1',Math.max(0,(h-wh-8-p1)/2)+'px');P.style.setProperty('--t2',Math.max(0,(h-p2)/2)+'px');regap()}
  S.lay=lay;lay();
  function tell(t){H.innerHTML=tip(t);H.classList.add('on')}
  function mv(L,dx,ms,ez){L.forEach(function(g){if(g.animate&&!quick())g.animate([{transform:'translateX('+dx+'px)',opacity:0},{transform:'translateX('+dx*.9+'px)',opacity:1,offset:.25},{transform:'none',opacity:1}],{duration:ms/spd(),easing:ez||'cubic-bezier(.5,0,.75,.4)'})})}
  steps.push(function(n){lay();P.classList.add('in');T(n,c.two||c.pt?1700:1500)});
  steps.push(function(n){P.classList.remove('rmL');T(n,600)});
  steps.push(function(n){w.classList.add('in');if(!A1.length||!A2.length||!c.cut){pop1(w);tell(c.t);T(n,900);return}
    var z=zmOf(r),d=(c.two?.3:.26)*innerWidth/z;mv(A1,-d,760);mv(A2,d,760);T(function(){if(c.two){n();return}burst(A2[0].querySelector('b'));pop1(w);tell(c.t);T(n,1500)},760)});
  if(c.two)steps.push(function(n){var g=mark(r,[gp],1);W.appendChild(el('em','rgl','空一格'));S.gl=function(){var e=W.querySelector('.rgl');if(!e)return;var q=QR(r),w0=QR(W),z=zmOf(e),k=zmOf(r),f=function(n){return parseFloat(g.style[n])*k};e.style.left=(q.left+f('left')+f('width')/2-w0.left)/z+'px';e.style.top=(q.top+f('top')-w0.top)/z+'px'};S.gl();tell(c.t);if(quick()||S.qk){T(n,500);return}var f=el('i','sgf','👆');r.appendChild(f);f.style.left=parseFloat(g.style.left)+parseFloat(g.style.width)/2-f.offsetWidth/2+'px';f.style.top=parseFloat(g.style.top)+parseFloat(g.style.height)*.95+'px';T(function(){if(f.parentNode)f.parentNode.removeChild(f);T(n,200)},2000)});
  steps.push(function(n){readRow(c.r.en,c.r.v,[w],function(){T(n,350)})});if(!S.qk)steps.push(function(n){readRow(c.r.en,c.r.v,[w],function(){T(n,350)})});
  c.again=function(n){readRow(c.r.en,c.r.v,[w],function(){T(n,300)})}};
/* ── 整句縮寫：Where is he? ➜ Where’s he?（紅色的 i 飛走 ➜ 紅色的 ’ 掉下來 ➜ s 靠過去）── c.it ＝ [[完整的列, 縮寫的列],…] */
KIND.cut=function(c,cd,steps,twice){var H=el('div','shl'),box=el('div','ser cutb');cd.appendChild(H);cd.appendChild(box);
  var X=c.it.map(function(p){var a=paint(rowEl(p[0]),1),b=paint(rowEl(p[1]),1),g=el('div','cutg'),r1=el('div','serow'),r2=el('div','serow'),q=el('span','seq','＝');r1.appendChild(el('span','seq',''));r1.appendChild(a);r2.appendChild(q);r2.appendChild(b);g.appendChild(r1);g.appendChild(r2);box.appendChild(g);return {a:a,b:b,q:q,p:p,g:g,k:1}});
  /* 橫的螢幕：兩組左右並排，字大一點；直的：上下 */var mx=innerWidth>innerHeight&&X.length>1?Math.min(innerWidth,1560)/X.length-120:innerWidth-150,z0=1;X.forEach(function(x){[x.a,x.b].forEach(function(r){fitRow(r,mx);z0=Math.min(z0,parseFloat(r.style.zoom)||1)})});X.forEach(function(x){[x.a,x.b].forEach(function(r){r.style.zoom=z0<1?z0.toFixed(3):''})});
  /* ⭐ 平常最常說的那一句（老師 2026-12-27 訊息 92 第 5 點）*/var BS=null,BR=[];if(c.best){BS=el('div','bst','<b>⭐ '+esc(c.best.t)+'</b>');c.best.rows.forEach(function(d){var r=paint(rowEl(d),1);BS.appendChild(r);BR.push([d,r])});cd.appendChild(BS);BR.forEach(function(x){fitRow(x[1],innerWidth*.46)})}
  function tell(t){H.innerHTML=tip(t);H.classList.add('on')}
  /* 正在演的那一組先放大到整個畫面（老師、教室後面都看得到），演完再縮回自己的位置，兩組一起看 */
  function big(x){var g=x.g;g.style.transition='none';g.style.transform='';x.k=1;if(quick())return;var r=QR(g),z=zmOf(g),t0=QR(H).bottom+8,t1=$('#ani .ctl').getBoundingClientRect().top-12,k=Math.min((innerWidth-36)/r.width,(t1-t0)/r.height,2.4);if(k<1.12)return;
    x.k=k;X.forEach(function(y){y.g.classList.toggle('dm',y!==x)});g.style.zIndex=3;g.style.transform='translate('+(innerWidth/2-r.left-r.width/2)/z+'px,'+((t0+t1)/2-r.top-r.height/2)/z+'px) scale('+k.toFixed(3)+')'}
  function small(x,n){if(x.k===1){n();return}x.g.style.transition='transform .6s cubic-bezier(.4,0,.2,1)';x.g.style.transform='';x.k=1;T(function(){X.forEach(function(y){y.g.classList.remove('dm');y.g.style.zIndex=''});n()},650)}
  X.forEach(function(x,k){var aw=wds(x.a),bw=wds(x.b),is=aw[1],ct=bw[1],iv=is.querySelector('.rv');if(!A.fast)x.g.classList.add('wt');
    steps.push(function(n){H.classList.remove('on');big(x);x.g.classList.remove('wt');popAll(aw,170,function(){readRow(x.p[0].en,x.p[0].v,wordsOf(x.a),function(){T(n,350)})})});
    steps.push(function(n){tell('紅色的 [i] 不見了');if(!A.fast)glow(is.querySelector('.c1')||is,'glp',1200);T(function(){flyOff(iv);T(n,520)},1000)});
    steps.push(function(n){tell('放一個紅色的 [’]，後面的字母靠過去');bw.forEach(function(w){w.classList.add('in');w.style.transition='none'});
      if(!quick()&&bw[0].animate){var o={duration:950/spd(),easing:'cubic-bezier(.3,.7,.3,1)'},fr=function(e,f,zz){var p=QR(f),q=QR(e);zz*=x.k;return 'translate('+(p.left-q.left)/zz+'px,'+(p.top-q.top)/zz+'px)'};
        [[bw[0],aw[0]],[bw[2],aw[2]],[bw[3],aw[3]]].forEach(function(m){if(m[0]&&m[1])m[0].animate([{transform:fr(m[0],m[1],zmOf(m[0])),opacity:.3},{transform:'none',opacity:1}],o)});
        var gs=ct.querySelectorAll('.gp'),ap=ct.querySelector('.gp.apo'),sg=gs[gs.length-1],as=is.querySelector('.gp:last-child');if(sg&&as)sg.animate([{transform:fr(sg,as,zmOf(sg)),opacity:.3},{transform:'none',opacity:1}],o);
        if(ap)ap.animate([{transform:'translateY(-2.2em) scale(3)',opacity:0},{transform:'translateY(-2.2em) scale(3)',opacity:0,offset:.42},{transform:'none',opacity:1}],{duration:1500/spd(),easing:'cubic-bezier(.5,0,.6,1)'});T(function(){burst(ap)},1450)}
      T(n,1900)});
    steps.push(function(n){x.q.classList.add('in');readRow(x.p[1].en,x.p[1].v,wordsOf(x.b),function(){T(function(){H.classList.remove('on');small(x,n)},500)})})});
  steps.push(function(n){H.classList.remove('on');T(n,100)});
  if(BS){steps.push(function(n){BS.classList.add('in');T(n,700)});BR.forEach(function(x){steps.push(function(n){popAll(wds(x[1]),S.qk?110:150,function(){readRow(x[0].en,x[0].v,wordsOf(x[1]),function(){T(n,350)})})})})}
  c.again=function(n){var L=[];X.forEach(function(x){L.push([x.p[0],x.a],[x.p[1],x.b])});var k=0;(function nx(){if(k>=L.length){T(n,300);return}var q=L[k++];readRow(q[0].en,q[0].v,wordsOf(q[1]),function(){T(nx,250)})})()}};
/* 紅色的字母飛走（原來的位置留著，完整的句子還看得到）*/
function flyOff(e){if(quick()||!e||!document.body.animate)return;var r=QR(e),f=el('div','cutf',esc(e.textContent));f.style.left=r.left+'px';f.style.top=r.top+'px';f.style.fontSize=r.height/1.12+'px';$('#ani').appendChild(f);f.className='cutf sfly0';
  f.animate([{transform:'none',opacity:1},{transform:'translate(30px,-90px) rotate(25deg) scale(1.6)',opacity:1,offset:.35},{transform:'translate(260px,-330px) rotate(300deg) scale(.4)',opacity:0}],{duration:1000/spd(),easing:'ease-in',fill:'forwards'});gone(f,1040/spd())}
/* ── 先問、再回答（老師 2026-12-26：為什麼問句在下面？➜ 改成跟真的對話一樣：上面問、下面答）── c ＝ {rows:[問, 答], lk:[[問句的第幾個字, [回答的第幾個字…], '提示', 顏色],…]}：一條一條線連下來，看得到回答的每一個字從哪裡來 */
KIND.ask=function(c,cd,steps,twice){var H=el('div','shl'),box=el('div','qar askb');cd.appendChild(box);cd.appendChild(H);
  var X=c.rows.map(function(r){var rw=el('div','rw'),r0=paint(rowEl(r),1);rw.innerHTML='<span class="sp '+r.sp+'">'+r.sp+'</span>';rw.appendChild(r0);box.appendChild(rw);return {rw:rw,r:r0,d:r}});
  X.forEach(function(x){fitRow(x.r,innerWidth-150)});lftFit(box);var qw=wds(X[0].r),aw=wds(X[1].r),on=[];
  function tell(t){H.innerHTML=tip(t);H.classList.add('on')}
  /* 線：從問句的字的下面，彎到回答的字的上面 */
  function draw(last){var o=cd.querySelector('.asklk');if(o)cd.removeChild(o);if(!on.length)return;var z=zmOf(cd),C=QR(cd),s=document.createElementNS('http://www.w3.org/2000/svg','svg'),h='';
    on.forEach(function(k){var a=QR(qw[k[0]]),l=k[1],b0=QR(aw[l[0]].querySelector('.lt')),b1=QR(aw[l[l.length-1]].querySelector('.lt')),x0=(a.left+a.width/2-C.left)/z,y0=(a.bottom-C.top)/z+4,L=(b0.left-C.left)/z,Rr=(b1.right-C.left)/z,x1=(L+Rr)/2,y1=(b0.top-C.top)/z-(l.length>1?26:18),d=y1-y0,cl=k[3];
      h+='<path class="ln" style="stroke:'+cl+'" d="M'+x0+' '+y0+' C'+x0+' '+(y0+d*.7)+' '+x1+' '+(y1-d*.7)+' '+x1+' '+y1+'"/>'+(l.length>1?'<path class="ln br" style="stroke:'+cl+'" d="M'+(L+6)+' '+(y1+18)+' L'+(L+6)+' '+y1+' L'+(Rr-6)+' '+y1+' L'+(Rr-6)+' '+(y1+18)+'"/>':'<path class="ah2" style="fill:'+cl+'" d="M'+(x1-13)+' '+(y1-3)+' L'+(x1+13)+' '+(y1-3)+' L'+x1+' '+(y1+16)+'z"/>')});
    s.setAttribute('class','malk asklk');s.setAttribute('width',cd.clientWidth);s.setAttribute('height',cd.clientHeight);s.innerHTML=h;cd.appendChild(s);
    if(last&&!quick()){var ps=s.querySelectorAll('path'),p=ps[ps.length-2],q=ps[ps.length-1];if(p.animate){var n=p.getTotalLength();p.style.strokeDasharray=n;p.animate([{strokeDashoffset:n},{strokeDashoffset:0}],{duration:620/spd(),easing:'ease-in-out'});q.animate([{opacity:0},{opacity:0,offset:.8},{opacity:1}],{duration:720/spd()})}}}
  steps.push(function(n){X[0].rw.querySelector('.sp').classList.add('in');popAll(qw,200,n)});
  steps.push(function(n){readRow(X[0].d.en,X[0].d.v,wordsOf(X[0].r),function(){T(n,500)})});
  steps.push(function(n){X[1].rw.querySelector('.sp').classList.add('in');aw.forEach(function(w){w.classList.add('gap')});T(n,500)});
  c.lk.forEach(function(k){steps.push(function(n){tell(k[2]);var qe=qw[k[0]].querySelector('.lt');if(!A.fast)glow(qe,isP(qw[k[0]])?'glq':'glw',1500);
    T(function(){on.push(k);draw(1);S.lk=function(){draw()};T(function(){var i=0;(function one(){if(i>=k[1].length){T(n,900);return}var w=aw[k[1][i++]];w.classList.remove('gap');if(isP(w)){w.classList.add('in');if(!A.fast)puGlow(w,1200);T(one,500)}else say1(w,one)})()},640)},1100)})});
  steps.push(function(n){H.classList.remove('on');aw.forEach(function(w){w.classList.remove('gap');w.classList.add('in')});on=c.lk.slice();draw();S.lk=function(){draw()};T(n,300)});
  steps.push(function(n){readRow(X[1].d.en,X[1].d.v,wordsOf(X[1].r),function(){T(n,500)})});
  c.again=function(n){readRow(X[0].d.en,X[0].d.v,wordsOf(X[0].r),function(){T(function(){readRow(X[1].d.en,X[1].d.v,wordsOf(X[1].r),function(){T(n,300)})},300)})}};
/* ── 問答練習：換一位家人 ➜ 選 He 還是 She（老師 2026-12-26 訊息 51 重點 14）── c.fam ＝ [{e:'father', z:'爸爸', g:'He', r:問句那一列},…]、c.ans ＝ {He:列, She:列}；男生 ＝ 藍色、女生 ＝ 淡紅色，跟回答的 he／she 同一個顏色 */
function famUI(c,cd,X,H,ZQ){var box=el('div','fam'),cur=null,bs={},qr=X[0],ar=X[1],hs=null;
  c.fam.forEach(function(f){var b=el('button','fmb '+(f.g==='He'?'he':'she'),'<b>'+esc(f.e)+'</b><i>'+esc(f.z)+'</i>');b.type='button';b.setAttribute('data-f',f.e);b.onclick=function(){pick(f)};bs[f.e]=b;box.appendChild(b)});cd.appendChild(box);
  function put(x,d){var o=x.r,z=o.style.zoom,r=paint(rowEl(d));wds(r).forEach(function(w){w.classList.add('in')});x.rw.replaceChild(r,o);x.r=r;x.d=d;fitRow(r,innerWidth-150);if((parseFloat(z)||1)<(parseFloat(r.style.zoom)||1))r.style.zoom=z;return r}
  function drop(){if(hs&&hs.parentNode)hs.parentNode.removeChild(hs);hs=null}
  function pick(f){if(A.busy){/* 動畫還沒演完就按了：先全部出來，再換人 */S.fp=f.e;if(A.pause)$('#cPause').click();scene(A.n,true);return}clearTimeout(A.at);cur=f;Object.keys(bs).forEach(function(k){bs[k].classList.toggle('on',k===f.e)});drop();
    var r=put(qr,f.r),ws=wds(r),fw=ws[ws.length-2];pop1(fw);if(ZQ)ZQ.style.display='none';
    var a=put(ar,c.ans[f.g]),w0=wds(a)[0];w0.classList.add('gap');H.innerHTML='';H.classList.remove('on');
    hs=el('div','hsb','<span>B 要回答 …</span><button type="button" class="he" data-h="He"><b>He</b><i>他</i></button><button type="button" class="she" data-h="She"><b>She</b><i>她</i></button>');cd.insertBefore(hs,box);
    arr(hs.querySelectorAll('button')).forEach(function(b){b.onclick=function(){ans(b,f,w0)}});try{fitCard(cd)}catch(e){}
    readRow(f.r.en,f.r.v,wordsOf(r),function(){})}
  function ans(b,f,w0){if(!hs||cur!==f)return;if(b.getAttribute('data-h')!==f.g){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');H.innerHTML=tip('['+f.e+']（'+f.z+'）是'+(f.g==='He'?'男生，藍色':'女生，淡紅色')+' ➜ 選 ['+f.g+']');H.classList.add('on');return}
    var d=c.ans[f.g];arr(hs.querySelectorAll('button')).forEach(function(x){x.disabled=true;x.classList.toggle('ok',x===b)});H.innerHTML='✔ 對了！'+tip('['+f.e+']（'+f.z+'）➜ ['+f.g+']');H.classList.add('on');
    fly(b.querySelector('b'),w0,function(){w0.classList.remove('gap');pop1(w0);burst(w0.querySelector('.lt'));bs[f.e].classList.add('dn');readRow(d.en,d.v,wordsOf(ar.r),function(){if(cur===f){var nx=c.fam.filter(function(y){return !bs[y.e].classList.contains('dn')})[0];arr(box.children).forEach(function(y){y.classList.remove('nxt')});if(nx)bs[nx.e].classList.add('nxt')}})},{s:1})}
  return {start:function(){box.classList.add('rdy');if(ZQ)ZQ.style.display='none';if(S.fp){var f=c.fam.filter(function(y){return y.e===S.fp})[0];S.fp=null;if(f)setTimeout(function(){pick(f)},30)}else{H.innerHTML='👇 換你練習：點一位家人';H.classList.add('on')}}}}
/* ── 4 個標點：大大的標點 ➜ 飛進句子裡自己的位置 ➜ 唸 ── */
KIND.pun=function(c,cd,steps,twice){var G=el('div','pus');cd.appendChild(G);
  var X=c.it.map(function(it){var d=el('div','puc'),m=el('div','pum','<b class="'+(it.m==='.'||it.m===','?'lo':it.ap?'hi':'qm')+'"><i>'+esc(it.m)+'</i></b><span>'+esc(it.n)+'</span>'),t=el('div','put'),r=paint(rowEl(it.r)),e=el('em','',esc(nogap(it.t)));t.appendChild(r);t.appendChild(e);d.appendChild(m);d.appendChild(t);G.appendChild(d);
    var mk=it.ap?arr(r.querySelectorAll('.gp.apo')):(it.at||[]).map(function(i){return r.children[i].querySelector('.lt')});return {d:d,m:m,r:r,e:e,it:it,mk:mk}});
  X.forEach(function(x){fitRow(x.r,x.d.querySelector('.put').clientWidth-6)});
  X.forEach(function(x){steps.push(function(n){x.d.classList.add('in');x.d.classList.add('now');x.mk.forEach(function(b){b.classList.add('pmh')});popAll(wds(x.r),120,n)});
    steps.push(function(n){T(function(){fly(x.m.querySelector('b'),x.mk[0],function(){x.mk.forEach(function(b){b.classList.remove('pmh');b.classList.add('pmk')});T(n,300)})},500)});
    steps.push(function(n){x.e.classList.add('on');readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(n,500)})})});
  c.again=function(n){var k=0;(function nx(){if(k>=X.length){T(n,300);return}var x=X[k++];x.d.classList.add('now');readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(nx,200)})})()}};
/* ── 意思完整嗎？（老師 2026-12-26 訊息 76）── bedroom ➜ the bedroom ➜ in the bedroom ➜ I’m ➜ I’m in the bedroom ➜ I’m in the bedroom.
   一行一行：字飛過來接上 ➜ 唸一次 ➜ 問「意思完整嗎？」➜ 學生按了才揭曉還少什麼 ➜ 圖跟著變。按錯不扣分，馬上看原因。寫「還不完整」，不寫「錯」（回答 Where are you? 只說 In the bedroom. 也可以）
   新接上的那一塊 ＝ 金色（一次只有一塊有顏色）；中文預設關，按〔中文〕才出現（位置先留好，按了不會跳） */
KIND.whole=function(c,cd,steps,twice){var N=c.st.length,B=el('div','mwb'),L=el('div','mwl'+(S.zo?' zo':'')),P=el('div','mwp'),C2=el('div','mwc2'),K=el('div','mwk'),Q=el('div','mwq'),H=el('div','shl'),HD=el('div','mwh'),ah=cd.querySelector('.ah'),zb=el('button','',''),cur=null,FR=[],ph=c.ph||'ph/',im=function(k,n){return '<img class="'+k+'" src="'+ph+'mw_'+n+'.webp" alt="" draggable="false">'};
  P.innerHTML='<div class="mwi ma">'+im('','a')+'</div><div class="mwi mb">'+im('','b')+'</div><div class="mwi mc">'+im('','c')+'</div>'+im('mo','q')+im('mq','q')+im('mi','i')+'<div class="mz"></div><div class="mz mz2"></div>';P.setAttribute('data-s',1);P.setAttribute('data-a',0);if(quick())P.classList.add('nt');
  var R=c.st.map(function(s,k){var d=el('div','mwr'),e=el('div','mwe'),a=el('div','mwa'),r=rowEl(s.r);r.classList.add('kk');wds(r).forEach(function(w,i,W){if(i&&isP(w))W[i-1].classList.add('bp');if(i&&w.classList.contains('ct'))W[i-1].classList.add('bc')});d.appendChild(el('b','mwn',k+1));e.appendChild(r);d.appendChild(e);d.appendChild(a);L.appendChild(d);return {d:d,r:r,a:a,w:wds(r),s:s}});
  HD.appendChild(ah);HD.appendChild(zb);zb.type='button';zb.id='zts';B.appendChild(L);B.appendChild(C2);C2.appendChild(P);C2.appendChild(K);K.appendChild(H);K.appendChild(Q);cd.appendChild(B);H.classList.add('on');var bs=[0,1].map(function(v){var b=el('button','b'+v,v?'✅ 完整':'❌ 還不完整');b.type='button';b.setAttribute('data-mw',v);b.onclick=function(){if(!cur)return;if(A.pause)$('#cPause').click();var q=cur;cur=null;show1(q.k,v,q.n)};Q.appendChild(b);return b});
  function tell(h){H.innerHTML='<span>'+(!h?'&nbsp;':h.split('｜').map(function(s){return '<span class="mwnb">'+(s.indexOf('</u>')>0?redH(s):tip(s))+'</span>'}).join(' '))+'</span>'}/* ｜ ＝ 只在這裡換行 */
  function pos(f){var r=f.parentNode,a=f._ab[0],b=f._ab[1],x0=off(a,r,'offsetLeft'),x1=off(b,r,'offsetLeft')+b.offsetWidth,y=off(a,r,'offsetTop'),h=a.offsetHeight;if(f._dot){f.style.left=x1+3+'px';f.style.width=h*.26+'px';f.style.top=y+h*.52+'px';f.style.height=h*.4+'px';return}f.style.left=x0-3+'px';f.style.width=x1-x0+6+'px';f.style.top=y-1+'px';f.style.height=h+2+'px'}
  function frame(x,i,j,cl,pop){var f=el('i','mwf'+(cl?' '+cl:'')+(pop&&!quick()?' pop':''));f._ab=[x.w[i].querySelector('.lt'),x.w[j].querySelector('.lt')];x.r.appendChild(f);FR.push(f);pos(f);return f}
  function dot(x){var f=el('i','mwd');f._dot=1;f._ab=[x.w[0].querySelector('.lt'),x.w[x.w.length-1].querySelector('.lt')];x.r.appendChild(f);FR.push(f);pos(f)}
  /* 版面：〔無〕＝ 6 行都看得到（橫放 ＝ 左 6 行、右 標題＋圖＋說明＋按鈕；直放 ＝ 上下），字先大，放不下再縮小。
     開了〔雙語注音〕〔KK〕〔IPA〕＝ 一次只放大一行（字和符號才夠大），其他行變成號碼，點號碼就換一行 */
  function nowI(){for(var i=N-1;i>=0;i--)if(R[i].d.classList.contains('now'))return i;return 0}
  /* 〔無〕：6 行都放，字如果比 34（橫放 30）還小（小 iPad 直放、打開〔中文〕）➜ 也改成一次放大一行 */
  function lay(){if(!document.body.classList.contains('md0')||lay1(0)<(innerWidth>innerHeight?30:34))lay1(1);P.style.setProperty('--mzf',Math.max(innerHeight<=640&&innerWidth>innerHeight?15:20,Math.min(32,innerHeight*.032,parseFloat(P.style.width)*.088)).toFixed(1)+'px')}
  function lay1(fc){cd.style.zoom='';HD.style.zoom='';var top=$('#ani .atop').getBoundingClientRect().bottom,ctl=$('#ani .ctl').getBoundingClientRect().height,W=Math.min(innerWidth-20,1760)-6,land=innerWidth>innerHeight,sd=land&&innerHeight<=640/* 老師的電腦：畫面很矮 */,h=innerHeight-top-ctl-(sd?16:36)-innerHeight*.012,pw,lw,lh,z,cf,aw,fs,i,ph;
    cd.style.maxWidth=W+6+'px';B.classList.toggle('pt',!land||fc);B.classList.toggle('ptc',fc&&!land);L.classList.toggle('fc',fc);L.classList.toggle('nr',fc&&!land);R.forEach(function(x){x.d.style.height='';x.a.style.width=''});
    H.style.minHeight='';if(fc){K.insertBefore(HD,H);var x=R[nowI()],kh,room=h-(sd?38+18:46+24),nt=!land&&room<560;/* nt ＝ 直放、高度不夠（小 iPad）：圖在左、標題和說明在右 */if(nt)B.classList.remove('ptc');cf=Math.max(22,Math.min(land?Math.max(27,innerWidth*.02):30,34));L.style.setProperty('--mwc',cf+'px');L.style.width=W+'px';aw=Math.ceil(land?cf*5.7:cf*1.4);x.a.style.width=aw+'px';C2.style.width=W+'px';if(nt){pw=Math.min(W*.36,300);P.style.width=pw+'px';P.style.height=pw/1.5+'px';z=K.clientWidth/HD.scrollWidth;if(z<1)HD.style.zoom=(z*.99).toFixed(3);var h0=H.innerHTML,hm=0;c.st.concat([{t:c.end||''}]).forEach(function(s){tell(s.t);hm=Math.max(hm,H.firstChild.offsetHeight)});H.innerHTML=h0;H.style.minHeight=hm+4+'px'}kh=K.offsetHeight;ph=nt?Math.max(kh,pw/1.5):land?Math.max(kh,sd?120:170):Math.min(270,W*.5/1.5)+kh+10;
      for(i=0,fs=120;i<40;i++){L.style.setProperty('--mwf',fs.toFixed(1)+'px');x.r.style.zoom='';puFit(x.r);if(x.r.offsetHeight+16<=room-ph&&x.r.offsetWidth<=W-aw-78)break;fs*=.96}
      x.d.style.height=x.r.offsetHeight+16+'px';z=room-x.r.offsetHeight-16;if(!nt){pw=Math.min(W*.5,(land?z:Math.max(150,z-kh-10))*1.5);P.style.width=pw+'px';P.style.height=pw/1.5+'px'}FR.forEach(pos);return fs}
    if(land){C2.insertBefore(HD,P);pw=Math.min(W*.35,620);C2.style.width=pw+'px';var ot=HD.offsetHeight+K.offsetHeight+22;if(pw/1.5>h-ot)P.style.width=Math.max(200,(h-ot)*1.5)+'px';else P.style.width=pw+'px';lh=h;lw=W-pw-18;z=(pw-2)/HD.scrollWidth;if(z<1)HD.style.zoom=z.toFixed(3)}
    else{cd.insertBefore(HD,B);pw=Math.min(W*.46,h*.29*1.5);C2.style.width=W+'px';P.style.width=pw+'px';lh=h-HD.offsetHeight-Math.max(pw/1.5,K.offsetHeight)-26;lw=W}
    P.style.height=parseFloat(P.style.width)/1.5+'px';L.style.width=lw+'px';var rh=Math.max(40,Math.min(land?124:112,Math.floor((lh+5)/N)-5));cf=Math.max(20,Math.min(land?Math.max(27,innerWidth*.02):32,rh*.4));aw=Math.ceil(cf*5.7);fs=Math.min(96,rh*.8);R.forEach(function(x){x.d.style.height=rh+'px';x.a.style.width=aw+'px'});L.style.setProperty('--mwc',cf+'px');
    for(i=0;i<34;i++){L.style.setProperty('--mwf',fs.toFixed(1)+'px');R.forEach(function(x){x.r.style.zoom='';puFit(x.r)});var mh=0,mw=0;R.forEach(function(x){mh=Math.max(mh,x.r.offsetHeight);mw=Math.max(mw,x.r.offsetWidth)});if(mh<=rh-6&&mw<=lw-aw-76)break;fs*=.97}
    FR.forEach(pos);return fs}
  /* 點號碼（或右邊的 ✖ ✔）＝ 回去看那一行的圖和說明 */
  function look(k){var s=R[k].s;if(A.busy||!R[k].d.classList.contains('on'))return;R.forEach(function(y,j){y.d.classList.toggle('now',j===k)});stage(k,1,s.pz||s.q,s.q2);tell(k===N-1&&c.end?c.end:s.t);lay()}
  R.forEach(function(x,k){x.d.onclick=function(e){if(!e.target.closest('.row'))look(k)}});
  S.lay=lay;
  /*〔中文〕開關（老師：預設不出現，按了，每個英文字的正下方才有中文）*/
  function zd(){zb.classList.toggle('on',!!S.zo);zb.textContent='中文：'+(S.zo?'開':'關');L.classList.toggle('zo',!!S.zo)}
  zb.onclick=function(){S.zo=S.zo?0:1;zd();lay()};zd();
  function stage(k,a,z,z2){P.setAttribute('data-s',k+1);P.setAttribute('data-a',a);var m=P.querySelectorAll('.mz');if(z!=null){m[0].textContent=z;m[1].textContent=z2||''}}
  /* 字接上來：上面那一行的字滑下來；新的那一塊從「還少什麼」飛過來 */
  function bring(k,n){var x=R[k],F=x.s.fr||[],nw=x.w.filter(function(w,i){return !F[i]});R.forEach(function(y,j){y.d.classList.toggle('now',j===k);if(j<k)y.w.forEach(function(w){w.classList.remove('k-gold')})});x.d.classList.add('on');bs.forEach(function(b){b.classList.remove('hit0','hit1')});tell('');stage(k,0);if(L.classList.contains('fc'))lay();
    x.w.forEach(function(w){w.style.transition='none';w.classList.add('in')});nw.forEach(function(w){w.classList.add('k-gold')});FR.forEach(pos);if(quick()||S.qk){if(x.s.bx&&x.s.bi)x.s.bx.forEach(function(b){frame(x,b[0],b[1],b[2])});T(n,30);return}
    var from=k&&F.length?QR(R[k-1].a):null;x.w.forEach(function(w,i){if(!w.animate)return;var q=QR(w),z=zmOf(w),f=F[i],o=f?QR(R[f[0]].w[f[1]]):null;if(o&&o.width){var dx=(o.left-q.left)/z,dy=(o.top-q.top)/z,t0='translate('+dx+'px,'+dy+'px)';w.animate([{transform:t0},{transform:t0,offset:.12},{transform:'none'}],{duration:1000/spd(),easing:'ease-in-out'});return}
      var fx=from?((from.left+from.width*.4)-(q.left+q.width/2))/z:0,fy=from?((from.top+from.height/2)-(q.top+q.height/2))/z:-90;w.style.zIndex=6;w.animate([{transform:'translate('+fx+'px,'+fy+'px) scale(.4)',opacity:0},{transform:'translate('+fx+'px,'+fy+'px) scale(.7)',opacity:from?.2:0,offset:from?.4:.1},{transform:'translate('+fx*.24+'px,'+(fy*.24-14)+'px) scale(1.3)',opacity:1,offset:.76},{transform:'none',opacity:1}],{duration:1500/spd(),easing:'ease-in-out'})});
    T(function(){if(nw.length)burst(nw[nw.length>1&&isP(nw[nw.length-1])?0:nw.length-1].querySelector('.lt'));if(x.s.bi)x.s.bx.forEach(function(b){frame(x,b[0],b[1],b[2],1)});T(n,350)},nw.length?1500:1050)}
  function ask(k,n){var x=R[k];x.a.className='mwa qq';x.a.innerHTML='<span>意思完整嗎？</span>';if(A.fast||S.qk||(window.__L34FAST&&!window.__MWASK)){show1(k,null,n);return}tell('想一想，再按：意思完整嗎？');Q.classList.add('ask');var me=cur={k:k,n:n},t=0;(function w(){if(cur!==me)return;if(A.auto&&++t>13){cur=null;show1(k,null,n);return}T(w,500)})()}
  function show1(k,my,n){var x=R[k],s=x.s,bad=my!=null&&s.ok!==2&&my!==s.ok;Q.classList.remove('ask');if(bad){tell('再想一想，看圖…');stage(k,1,s.pz&&!s.ok?s.pz:s.q,s.q2);T(function(){done1(k,s.ok,n)},1300);return}done1(k,my==null?s.ok===2?1:s.ok:my,n)}
  function done1(k,v,n){var x=R[k],s=x.s;bs[v].classList.add('hit'+v);x.a.className='mwa '+(s.ok===1?'ok':s.ok===2?'hf':'no')+(quick()?'':' pop');x.a.innerHTML='<i>'+(s.ok?'✔':'✖')+'</i><span>'+s.q.split('｜').map(esc).join('<br>')+'</span>';stage(k,1,s.pz||s.q,s.q2);tell(s.t);if(s.bx&&!s.bi)s.bx.forEach(function(b){frame(x,b[0],b[1],b[2],1)});if(s.ok===2)dot(x);if(s.ok===1)x.w.forEach(function(w){if(isP(w))puGlow(w,1500)});T(n,S.qk?700:s.w||2600)}
  c.st.forEach(function(s,k){steps.push(function(n){if(k===0)lay();bring(k,n)});if(!S.qk)steps.push(function(n){readRow(s.r.en,s.r.v,wordsOf(R[k].r),function(){T(n,300)})});steps.push(function(n){ask(k,n)})});
  steps.push(function(n){var x=R[N-1];R.forEach(function(y){y.d.classList.remove('now')});FR.forEach(function(f){if(f._dot&&f.parentNode){f.parentNode.removeChild(f)}});FR=FR.filter(function(f){return !f._dot});x.d.classList.add('now');tell(c.end||'');x.w.forEach(function(w){w.classList.remove('k-gold')});readRow(x.s.r.en,x.s.r.v,wordsOf(x.r),function(){x.w.forEach(function(w){if(isP(w))puGlow(w,1500)});T(n,900)})});
  c.again=function(n){var x=R[N-1];readRow(x.s.r.en,x.s.r.v,wordsOf(x.r),function(){T(n,300)})};
  S.only=function(k,L){return k==='the'?L:L.slice(-1)};/* 下面的按鈕：the 每一行都亮；其他只看最後那一行 */
  lay()};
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
(function(){var F=KIND.eq;KIND.eq=function(c,cd,steps,twice){F(c,cd,steps,twice);arr(cd.querySelectorAll('.row')).forEach(function(r){beAll(r);redv(r)})}})();
(function(){var F=KIND.pron;KIND.pron=function(c,cd,steps,twice){F(c,cd,steps,twice);if(!c.be)return;var pb=cd.querySelector('.pron');pb.classList.add('k3');arr(pb.querySelectorAll('.pg')).forEach(function(d){d.style.zoom='';if(d.scrollWidth>pb.clientWidth+1)d.style.zoom=(pb.clientWidth/d.scrollWidth).toFixed(3)});arr(cd.querySelectorAll('.row')).forEach(function(r){beAll(r);redv(r)})}})();
/* 每一種頁：畫好以後，下面放按鈕 */
/*@@MOD@@*/
Object.keys(KIND).forEach(function(k){var F=KIND[k];KIND[k]=function(c,cd,steps,twice){HC={k:k,c:c};F(c,cd,steps,twice);bar(cd,k,c);hueNow()}});
/* ══ 🎨 一次只亮一個字、最後只留 2 個重點（老師 2026-12-27 訊息 92 第 19 點「甲 一次只亮一個字、最後只留 2 個重點 + 乙 加顏色開關」）══
   平常 ＝ 只有正在寫、正在唸的那個字（和它上面的中文）有顏色；演完 ＝ 只留這一頁的重點。〔🎨 全部顏色：開〕＝ 每個字都有顏色，跟以前一樣（Where 綠、mom 淡紅、? 亮黃 ＝ 老師要的顏色，一個都沒有改）。
   「誰配哪一個是」「縮寫」「單字卡」「房間」「意思完整嗎？」的顏色本來就是重點 ➜ 不變 */
S.hc=0;try{S.hc=localStorage.getItem('sent_hue')==='1'?1:0}catch(e){}
function hueKeys(k,c,rows){var out=[];if(k==='chk')return out;rows.forEach(function(r){sents(r).forEach(function(s){var q=s.p==='?',Do=rows.some(function(x){var s0=sents(x)[0];return s0&&s0.w[0]&&kw(s0.w[0])==='do'});
    if(k==='pun'){wds(r).forEach(function(w){if(isP(w)&&out.indexOf(w)<0)out.push(w)});return}
    s.w.forEach(function(w,i){var cl=w.className,who=/k-(gold|pink|blue|mag|green)\b/.test(cl),v=/k-v\b/.test(cl),kk0=kw(w);
      if(k==='qa'){if(who&&kk0!=='your')out.push(w);return}/* 問的是誰 ➜ 回答是誰 */
      if(k==='rows'){if(who)out.push(w);else if(c.link&&Do&&/^(do|dont)$/.test(kk0)){if(!w.classList.contains('hq'))w.classList.add('hq');out.push(w)}return}/* 問 you ➜ 答 I；用 Do 問 ➜ 用 do 回答 */
      if(k==='ask'){if(who||v||(q&&i===0))out.push(w);return}
      if(k==='flip'&&!q)return;
      if(q){if(i===0||/^(mom|dad)$/.test(kk0))out.push(w)}/* 問句的頭（Where、Are、Do）和尾（?）*/
      else if(who||v)out.push(w)});/* 誰＋在 */
    if(q&&s.pw&&k!=='qa'&&k!=='rows'&&k!=='ask')out.push(s.pw)})});return out}
function hueNow(){var on=!!(HC&&HUK[HC.k]&&!S.hc),bd=document.body.classList,cd=$('#card');if(bd.contains('hu1')!==on)bd.toggle('hu1',on);if(!on||!cd||!$('#ani').classList.contains('on'))return;
  var rows=arr(cd.querySelectorAll('.row.kk')),L=[],all=[];rows.forEach(function(r){wds(r).forEach(function(w){all.push(w);var c=w.classList;if(c.contains('spk')||c.contains('pop1')||c.contains('lit')||c.contains('hit')||w.querySelector('.tapg,.glw,.glp,.glq'))L.push(w)})});
  if(!A.busy||HC.k==='ma'||HC.k==='flip')L=L.concat(hueKeys(HC.k,HC.c,rows));
  all.forEach(function(w){var v=L.indexOf(w)>=0;if(w.classList.contains('hue')!==v)w.classList.toggle('hue',v)});
  arr(cd.querySelectorAll('.szt')).forEach(function(t){var v=t.classList.contains('now')||!!t.querySelector('.tapg,.glp')||(L.length>0&&mateZ(t,cd).some(function(w){return L.indexOf(w)>=0}));if(t.classList.contains('hue')!==v)t.classList.toggle('hue',v)})}
(function(){var q=0;function go(){q=0;try{hueNow()}catch(e){}}new MutationObserver(function(){if(!q){q=1;requestAnimationFrame(go)}}).observe($('#card'),{subtree:true,childList:true,attributes:true,attributeFilter:['class']});setInterval(go,220)})();
S.hue={keys:hueKeys,now:hueNow};
/* 換頁：〔標點提示〕變回關（老師：每一頁預設沒有）；同一頁按〔再一次〕不會關 */
var SC0=scene;scene=function(n,fast){if(S.EV)S.EV.close();$('#card').style.maxWidth='';if(n!==S.pn){S.pt=0;S.zo=0;S.pn=n}S.only=null;S.zp=null;S.lk=null;S.lay=null;S.gl=null;fxClear();tapOff();SC0(n,fast);dress($('#card'));qkV();ctlFit();if(S.lay)S.lay()};
var SH0=show;show=function(id){if(id!=='ani'){S.pt=0;S.pn=-1;fxClear();if(S.qk)qkSet(0)}SH0(id)};
/* ══〔⏩ 快速複習〕══ 大廳一顆（從第 1 個重點開始）、每一頁下面一顆（從這一頁開始）；再按一次 ＝ 回到平常的速度 */
function qkDraw(){var b=$('#cQk');if(!b)return;b.classList.toggle('on',!!S.qk);b.textContent=S.qk?'⏹ 停止快速複習':'⏩ 快速複習'}
function qkEnd(){var o=$('#qkE');if(o)o.parentNode.removeChild(o)}
function qkSet(v){S.qk=v?1:0;RATE=1;var sl=$('#cSlow');if(sl){sl.classList.remove('on');sl.textContent='🐢 慢速'}qkEnd();qkDraw();qkV()}
/* 快速複習的單字頁（單字卡、房間）：母音字母 ＝ 紅色（老師 2026-12-27 訊息 119）；不發音的照舊灰色 */
function qkV(){var c=$('#card'),k=SC[A.n]&&SC[A.n].kind,on=!!S.qk&&/^(cards|room)$/.test(k||'');c.classList.toggle('qkv',on);if(on)arr(c.querySelectorAll('.gp.v>b')).forEach(function(b){if(b.children.length||!/[^aeiouy]/i.test(b.textContent))return;b.innerHTML=b.textContent.replace(/[aeiou]/gi,'<em class="qv">$&</em>');b.parentNode.classList.add('qm')})}
var AN0=autoNext;autoNext=function(n,last){if(!S.qk){AN0(n,last);return}clearTimeout(A.at);if(last){T0(qkDone,1600);return}A.at=setTimeout(function go(){if(!S.qk||A.n!==n||!$('#ani').classList.contains('on'))return;if(A.pause){A.at=setTimeout(go,400);return}scene(n+1)},window.__L34FAST?50:2000)};
function qkDone(){qkEnd();var o=el('div','qke','<div class="qkb"><b>🎉 複習完了！</b><button type="button" class="big" data-k="a">⏩ 再快速複習一次</button><button type="button" class="big b3" data-k="g">🎮 開始 25 題闖關</button><button type="button" class="big b2" data-k="t">📑 回目次</button></div>');o.id='qkE';document.body.appendChild(o);
  o.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=b.getAttribute('data-k');qkEnd();if(k==='a'){qkSet(1);scene(0)}else if(k==='g'){qkSet(0);clearT();startGame()}else{qkSet(0);$('#aToc').click()}})}
(function(){var b=el('button','qkbt','');b.id='cQk';b.type='button';var pv=$('#cPrev');pv.parentNode.insertBefore(b,pv);b.onclick=function(){if(S.qk){qkSet(0);return}if(A.pause)$('#cPause').click();qkSet(1);scene(A.n)};qkDraw();
  $('#cSlow').addEventListener('click',function(){if(S.qk){S.qk=0;qkDraw()}});['#cQz','#cAuto'].forEach(function(k){$(k).addEventListener('click',function(){if(S.qk)qkSet(0)},true)});
  var g=el('button','big b5','⏩ 快速複習<small>'+SC.length+' 個重點，自己換頁（約 '+(CFG.qkMin||5)+' 分鐘）</small>');g.id='goQ';g.type='button';var gs=$('#goS');gs.parentNode.insertBefore(g,gs.nextSibling);g.onclick=function(){qkSet(1);playMode('T',0)};
  /* 兩個版本的頁一樣多、號碼一樣（老師 2026-12-26：目次少了號碼）*/gs.firstChild.nodeValue='🎬 學生自學版';$('#stuN').textContent='從第 1 個重點開始，一頁一頁看（'+SC.length+' 頁，約 '+CFG.stuMin+' 分鐘）'})();
(function(){function ng(t){var v=t.nodeValue,s=nogap(v);if(s!==v)t.nodeValue=s}function all(r){var w=document.createTreeWalker(r,4,null,false),n;while(n=w.nextNode())ng(n)}
  ['#lobby','#ani .ctl','#ani .atop','#toc .toch'].forEach(function(k){var r=$(k);if(!r)return;all(r);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')ng(m.target);else [].forEach.call(m.addedNodes,function(x){if(x.nodeType===3)ng(x);else if(x.nodeType===1)all(x)})})}).observe(r,{childList:true,characterData:true,subtree:true})})})();
/* 答錯頁、題目：放不下就整塊縮小（手寫題 ＝ 只縮四線格：整塊縮小，筆畫的位置會跑掉）。題目一畫出來就先量一次，不可以先超出再縮小 */
function LOW(){return innerHeight<=640&&innerWidth>innerHeight}/* 老師的電腦：畫面很矮 */window.W3MAX=function(){return LOW()?Math.min(innerWidth,1400)*.36-34:Math.min(innerWidth-120,1040)};
function fitSc(){try{var f=$('#fbk'),b=$('#fbi');if(f&&f.classList.contains('on')&&b){var z=parseFloat(b.style.zoom)||1,h=b.scrollHeight*z,av=innerHeight-(LOW()?14:26);if(h>av&&z>.62)b.style.zoom=Math.max(.62,z*av/h).toFixed(3)}
  var g=$('#game'),x=$('#qbox');if(g&&g.classList.contains('on')&&x&&G&&G.q&&!G.q.hws&&!G.q.hw){var zq=parseFloat(x.style.zoom)||1,r=x.getBoundingClientRect();if(r.bottom>innerHeight-6&&zq>.62)x.style.zoom=Math.max(.62,zq*(innerHeight-8-r.top)/r.height).toFixed(3)}}catch(e){}}
setInterval(fitSc,160);
function fitHw(){try{var x=$('#qbox'),P=G.hwPads;for(var k=0;k<6&&P;k++){var ov=x.getBoundingClientRect().bottom-(innerHeight-8);if(ov<=0)break;var T={},n=0;[].forEach.call(document.querySelectorAll('#hwsr .hwpad'),function(e){var t=Math.round(e.getBoundingClientRect().top/20);if(!T[t]){T[t]=1;n++}});var h=P[0].u()*3.5;G.hwz=(G.hwz||1)*Math.max(.7,(h-ov/Math.max(1,n)-1)/h);P.forEach(function(p){p.size()})}}catch(e){}}
var NXSC=next;next=function(){G.hwz=1;G.hwPads=null;$('#qbox').style.zoom='';NXSC();fitSc();if(G.q&&G.q.hws)setTimeout(fitHw,0)};
var FS0=fbShow;fbShow=function(ok,my){$('#fbi').style.zoom='';FS0(ok,my);try{var R=$('#fbrows'),y=el('div','ryb'),pc=$('#fbi .qpic'),m=$('#fbi .fbmy');R.parentNode.insertBefore(y,R);if(!ok)y.appendChild(el('div','ryl','<i>✔</i>正確答案'));if(pc)y.appendChild(pc);y.appendChild(R);
  if(m){var sx=m.querySelector('s'),lt=/時間/.test(m.textContent)&&!/[A-Za-z]/.test(m.textContent);m.textContent='';m.appendChild(el('span','myl',lt?'⏰ 時間到':'✖ 你的答案'));if(sx&&!lt)m.appendChild(sx)}
  /* 黃底有左右留白 ➜ 句子再量一次寬度 */[].forEach.call(R.querySelectorAll('.row'),function(r){fitRow(r,LOW()?Math.min(innerWidth,1400)*.6-(R.querySelector('.sp')?110:50):Math.min(innerWidth-(R.querySelector('.sp')?190:130),1080))});if(R.children.length>1)lftFit(R);ryFit(y,R)}catch(e){}};/* 句子一定在黃色那一塊裡面：量真的位置，超出就一起縮小一點（最多 24 次） */function ryFit(y,R){var rs=[].slice.call(R.querySelectorAll('.row')),pad=Math.min(26,innerWidth*.02);for(var k=0;k<24;k++){var b=y.getBoundingClientRect(),z=parseFloat(getComputedStyle($('#fbi')).zoom)||1,ov=0;[].forEach.call(R.querySelectorAll('.w,.eqg,.sp'),function(w){var q=w.getBoundingClientRect();ov=Math.max(ov,q.right-(b.right-pad*z),(b.left+pad*z)-q.left)});if(ov<=1)return;rs.forEach(function(r){r.style.zoom=((parseFloat(r.style.zoom)||1)*.965).toFixed(3)})}}window.RYFIT=ryFit;var NX0=next;next=function(){var x=$('#qbox');if(x)x.style.zoom='';NX0()};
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
var FS1=fbShow;fbShow=function(ok,my){FS1(ok,my);tapOff();dress($('#fbi'));if(G.q&&G.q.spk&&RCD&&window.REC){var w=$('#fbi .fbrp');if(w){var b=el('button','fbgo mys','🎧 聽我說的');b.style.background='#2F6FE0';b.style.color='#fff';b.onclick=function(){hush();try{var a=new Audio(REC.wav(RCD));a.play().catch(function(){})}catch(e){}};w.appendChild(b)}}};
var NX2=next;next=function(){var s=skOf(G.k+1),p=skOf(G.k);if(s>=0&&s!==p&&!(G.rn>1)&&!window.__L34FAST&&!window.__SK4OFF){clearInterval(TMR);hush();var me=G,k=G.k;stage(s,function(){if(G===me&&G.k===k){NX2();S.after()}});return}NX2();S.after()};
/* ══ 點任何一個英文字、任何一個中文 ➜ 英文字和它的中文「一起」稍微放大、發光，唸英文（中文不唸）══ 老師 2026-12-26 訊息 68 第 4 點
   動畫每一頁、25 題的答錯頁都有。中文 ＝ 字下面的、上面的中文塊（.szt）、整句中文（.az .qazq 拆成一個詞一個詞 .zk）、照片上的字（.rmz）、單字卡的大字（.cch）
   「嗎」➜ 最前面的 Are／Do ＋ 最後面的 ?；「很」➜ 英文不用寫（只亮自己、不唸）；I’m 是兩塊（I ＝ 我、’m ＝ 是）➜ 點哪一塊亮哪一塊，唸整個 I’m
   〔🔍〕照舊 ＝ 發音秒懂頁；點標點、空白照舊 ＝ 唸整句；題目頁（還沒答）不做，才不會洩漏答案 */
var ALI={'壯':'強壯','哪裡':'在哪裡','在':'在哪裡'},KEEPD={'我的':1,'你的':1,'他的':1,'她的':1,'它的':1,'是的':1};
function zn(s){s=String(s||'').replace(/[\s，。？！、；：（）()…「」]/g,'');return KEEPD[s]||s.length<2?s:s.replace(/的$/,'')}
function zhOf(w){var z=w.querySelector('.zh');return z?z.textContent:''}
function units(root){var U=[];arr(root.querySelectorAll('.row')).forEach(function(r){if(!r.offsetWidth)return;sents(r).forEach(function(s){U.push(s)})});return U}
/* 這個中文 ＝ 這一句的哪幾個英文字；k ＝ 這一段裡第幾次出現 */
function inUnit(z,u,k,one){var t=zn(z),W=u.w,m,i,j;if(!t)return [];if(t==='嗎')return u.p==='?'&&W.length?[W[0],u.pw]:[];
  m=W.filter(function(w){return zn(zhOf(w))===t});if(m.length>1&&k!=null&&!one)m=[m[Math.min(k,m.length-1)]];if(m.length)return m;
  if(ALI[t]){m=W.filter(function(w){return zn(zhOf(w))===ALI[t]});if(m.length)return m}
  /* 不是 ＝ 不＋是、我是 ＝ 我＋是：兩個英文字合起來（在英文裡一定相鄰）*/
  for(i=0;i<W.length-1;i++){var a=zhOf(W[i]).replace(/\s/g,''),b=zhOf(W[i+1]).replace(/\s/g,''),x=String(z).replace(/\s/g,'');if(a+b===x||b+a===x)return [W[i],W[i+1]]}
  return one?W.slice():[]}
function segs(e){var n=0;arr(e.querySelectorAll('.zk,.ek')).forEach(function(x){n=Math.max(n,+x.getAttribute('data-s')+1)});return n}
function mateZ(x,root){var U=units((x.parentNode&&x.parentNode._rw)||root),c=x.classList,z,out=[],e;if(c.contains('ek')||x.nodeName==='U'||(x.parentNode&&x.parentNode.classList&&x.parentNode.classList.contains('cap'))){var q=(/[A-Za-z][A-Za-z’' ]*/.exec(x.textContent)||[''])[0].trim().toLowerCase().replace(/'/g,'’');U.forEach(function(u){u.w.forEach(function(w){if(wsay(w).toLowerCase()===q||String(w.getAttribute('data-w')).toLowerCase()===q)out.push(w)})});return out}
  if(c.contains('szt')){z=x.querySelector('b').textContent;U.forEach(function(u){out=out.concat(inUnit(z,u,0))});return out}
  if(c.contains('cch')){z=(x.firstChild&&x.firstChild.nodeValue)||x.textContent;e=x.parentNode.querySelector('.row');return e?inUnit(z,sents(e)[0],0):[]}
  if(c.contains('rmz')){U.forEach(function(u){out=out.concat(inUnit(x.textContent,u,0,1))});return out}
  z=x.getAttribute('data-z');e=x.parentNode;var n=segs(e),s=+x.getAttribute('data-s'),k=+x.getAttribute('data-k'),one=arr(e.querySelectorAll('.zk')).filter(function(y){return y.getAttribute('data-s')===String(s)}).length===1,r=n&&U.length%n===0?U.length/n:0;
  if(r===1||r===2)for(var i=0;i<r;i++)out=out.concat(inUnit(z,U[s*r+i],k,one));
  if(!out.length)U.forEach(function(u){out=out.concat(inUnit(z,u,null))});return out}
function wsay(w){var k=w.getAttribute('data-w')||'',n=w.nextElementSibling,p=w.previousElementSibling;if(/^[’']/.test(k))return (p?p.getAttribute('data-w'):'')+k;if(n&&n.classList.contains('ct'))return k+n.getAttribute('data-w');return k}
function toks(root){return arr(root.querySelectorAll('.zk,.szt,.cch,.rmz')).filter(function(x){return x.offsetWidth})}
/* 整句中文拆成一個詞一個詞（看起來一模一樣）；t ＝ 詞和詞空一格的原文 */
/* 沒有空格的整句（練習題的中文）➜ 用同一頁空好格的中文當字典，一個詞一個詞切開 */
function cutZ(t,ref){var V=(String(ref).match(/[\u4e00-\u9fff]+/g)||[]).filter(function(x,i,L){return L.indexOf(x)===i}).sort(function(a,b){return b.length-a.length});return String(t).replace(/[\u4e00-\u9fff]+/g,function(m){var o=[],i=0,v;while(i<m.length){v=V.filter(function(x){return m.substr(i,x.length)===x})[0]||m.charAt(i);o.push(v);i+=v.length}return o.join(' ')})}
function zkFill(e,t,tight){var h='',s=0,has=0,cnt={},L=String(t).match(/[\u4e00-\u9fff]+|[A-Za-z][A-Za-z’']*|\s+|[^\s\u4e00-\u9fffA-Za-z]+/g)||[];L.forEach(function(x,i){if(/^\s/.test(x)){h+=tight&&!/[A-Za-z]/.test((L[i-1]||'')+(L[i+1]||''))?'':' ';return}
    if(/^[\u4e00-\u9fff]/.test(x)){var k=s+x;cnt[k]=cnt[k]==null?0:cnt[k]+1;has=1;h+='<span class="zk" data-z="'+x+'" data-s="'+s+'" data-k="'+cnt[k]+'">'+x+'</span>';return}
    if(/^[A-Za-z]/.test(x)){has=1;h+='<span class="ek" data-s="'+s+'">'+esc(x)+'</span>';return}
    h+=esc(x);if(has&&/[。？！⇄、／]/.test(x)){s++;has=0}});e.innerHTML=h;e._t=t}
/* 說明文字裡的英文字（💡、標題）也點得到 */
function ekFill(e){if(!e||e._ek)return;e._ek=1;var w=document.createTreeWalker(e,4,null,false),L=[],n;while(n=w.nextNode())L.push(n);L.forEach(function(t){if(!/[A-Za-z]/.test(t.nodeValue)||t.parentNode.closest('u,button,.ek'))return;var x=document.createElement('span');x.innerHTML=esc(t.nodeValue).replace(/[A-Za-z][A-Za-z’]*/g,function(m){return m==='s'||m==='m'||!(window.L3AUD||{})[akey(m)]?m:'<span class="ek" data-s="0">'+m+'</span>'});while(x.firstChild)t.parentNode.insertBefore(x.firstChild,t);t.parentNode.removeChild(t)})}
/* 後面緊接著縮寫的字 ➜ bz（〔🔍〕放左上角）*/
var RW0=rowEl;rowEl=function(){var r=RW0.apply(null,arguments);arr(r.querySelectorAll('.w.ct')).forEach(function(w){var p=w.previousElementSibling;if(p&&p.classList.contains('w'))p.classList.add('bz')});return r};
function dress(root){arr(root.querySelectorAll('.az')).forEach(function(a){if(a.textContent&&a._t!==a.textContent&&!a.querySelector('.zk'))zkFill(a,a.textContent)});arr(root.querySelectorAll('.an,.ah')).forEach(ekFill)}
var TG=[],TGt=0;
function tapOff(){clearTimeout(TGt);TG.forEach(function(x){x.classList.remove('tapg')});TG=[]}
function tapOn(L){tapOff();L.forEach(function(x){if(x&&TG.indexOf(x)<0){TG.push(x);/* 後面緊接著標點（tall.）或縮寫（I’m）➜ 往左邊放大，不蓋到標點；標點往右邊放大。很寬的字（房間頁）放大一點點就好，不超出畫面 */var r=QR(x),k=1.16,c=(r.left+r.right)/2,v=x.offsetWidth*zmOf(x),w=x.classList.contains('lt')?x.parentNode.closest('.w'):null,nx=w&&w.nextElementSibling,o=!w?0:isP(w)||w.classList.contains('ct')?1:nx&&(isP(nx)||nx.classList.contains('ct'))?-1:0;x.style.transformOrigin=o>0?'left center':o<0?'right center':'';if(v>40)k=Math.max(1.02,Math.min(k,o>0?(innerWidth-6-c+v/2)/v:o<0?(c+v/2-6)/v:2*(Math.min(c,innerWidth-c)-6)/v));x.style.setProperty('--tk',k.toFixed(3));x.classList.add('tapg')}})}
/* 亮：英文字母那一塊、它下面的中文、其他地方同一個意思的中文 */
function litOf(W,Z,root){var L=[];W.forEach(function(w){L.push(w.querySelector('.lt'));if(!isP(w)||zhOf(w))L.push(w.querySelector('.zh'))});toks(root).forEach(function(t){if(Z.indexOf(t)<0&&mateZ(t,root).some(function(w){return W.indexOf(w)>=0}))Z.push(t)});Z.forEach(function(t){L.push(t.classList.contains('szt')?t.querySelector('b'):t)});return L}
function tapWord(W,Z,root,quiet){var L=litOf(W,Z,root),t0=Date.now(),i=0,V=[],G0=[];
  /* 同一句裡連在一起的字（我是 ➜ I am）有整段的錄音就唸整段；同一個字在兩句裡（I、I’m）只唸第一句的 */
  W.forEach(function(w){if(isP(w))return;var g=G0[G0.length-1];if(!g||g.r!==w.parentNode)G0.push(g={r:w.parentNode,t:[]});var s=wsay(w);if(g.t.indexOf(s)<0)g.t.push(s)});
  G0.forEach(function(g){var j=g.t.join(' ');(g.t.length>1&&(window.L3AUD||{})[akey(j)]?[j]:g.t).forEach(function(s){var a=akey(s);if(!V.some(function(v){v=akey(v);return v===a||(g.t.length===1&&a.replace(/['’].*$/,'')===v)}))V.push(s)})});tapOn(L);
  if(quiet||!V.length){TGt=setTimeout(tapOff,1500);return V}
  hush();(function nx(){if(i>=V.length){TGt=setTimeout(tapOff,Math.max(250,1150-(Date.now()-t0)));return}say(V[i++],'',nx)})();return V}
S.tap={mateZ:mateZ,toks:toks,units:units,litOf:litOf,wsay:wsay,dress:dress,tapOff:tapOff};
window.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest||t.closest('button,#wpop,.slots,.opts,input,textarea'))return;var root=t.closest('#ani #card'),fb=root?null:t.closest('#fbi');root=root||fb;if(!root)return;
  var w=t.closest('.w'),z=t.closest('.zk,.szt,.cch,.rmz,.ek,.shl u,.cap span'),W=null,Z=[];
  if(w&&!isP(w)){if(!t.closest('.lt,.zh')&&t!==w)return;if(w.classList.contains('gap')||+getComputedStyle(w).opacity<.2)return;W=[w]}
  else if(w){if(!t.closest('.zh')||zn(zhOf(w))!=='嗎')return;W=inUnit('嗎',units(root).filter(function(u){return u.pw===w})[0]||{w:[]},0)}
  else if(z){if(z.nodeName==='U'&&!/^[A-Za-z][A-Za-z’ ]*$/.test(z.textContent)||z.parentNode.classList.contains('cap')&&!/[A-Za-z]/.test(z.textContent))return;W=mateZ(z,root);Z=[z]}
  else return;
  if(fb&&w){/* 答錯頁：唸和〔🔍〕照舊（lesson/_wrongzoom.js），這裡只多了「中文一起亮」 */tapWord(W,Z,root,1);return}
  e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();if(A.busy&&!A.pause&&root.id==='card'){var pb=$('#cPause');if(pb)pb.click()}try{AU.pause()}catch(x){}
  if(z&&!W.length){/* 英文不用寫（很）、說明裡的字 */if(/[A-Za-z]/.test(z.textContent)){tapOn([z]);hush();say((/[A-Za-z][A-Za-z’ ]*/.exec(z.textContent)||[''])[0].trim(),'',function(){TGt=setTimeout(tapOff,300)});return}tapOn([z.classList.contains('szt')?z.querySelector('b'):z]);TGt=setTimeout(tapOff,1300);return}
  tapWord(W,Z,root);W.forEach(function(x){var b=x.querySelector('.wpz');if(!b)return;b.classList.add('on');clearTimeout(b._t);b._t=setTimeout(function(){b.classList.remove('on')},4000)})},true);
})();
