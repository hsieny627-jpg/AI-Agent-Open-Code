/* 2026-12-15 第一百一十九次（老師：大寫 開頭、句點 寫錯／漏寫 要 扣分；甲 多 算 兩格、甲 按〔✔ 確定〕後 馬上 用 iPad 鍵盤 秒懂 動畫 教、甲 全站 整句 題）
 * CAPD.grade(你 打 的, 正確 答案) ➜ { cells:[{k:'cap'|'w'|'dot', ok, my, want}], r 對 幾格, t 一共 幾格, frac, full }
 *   ＝ 每 一個 字 1 格（大小寫 不 管 第一個 字；名字、I 在 句子 中間 要 大寫）＋「大寫 開頭」1 格＋「句點／問號」1 格。I am tall. ＝ 5 格，打 i am tall ＝ 3／5 ＝ 60 分
 * CAPD.show(box, g, done) ➜ 在 box 上面 蓋 一張 秒懂 卡：① 你 打 的（錯 的 地方 紅）② 改 成 這樣（金黃）③ iPad 鍵盤（⇧／〔.?〕發亮＋👆 手指 點 兩下）④〔👌 我 懂了〕
 * 成績：沒 全對 ＝ 這題 q[0] 0、第 5 格 ＝ 對 幾成、第 7 格 "~c3.5"（伺服器 _calc.js 照 幾成 給 分）*/
var CAPD_JS = String.raw`
var CAPD=(function(){
function nq(s){return String(s||'').replace(/[’‘\x60]/g,"'").replace(/\s+/g,' ').replace(/\s+([.?!,])/g,'$1').trim()}
function toks(s){return nq(s).replace(/[.?!]+$/,'').split(/[\s,]+/).filter(Boolean)}
function lcs(a,b){var n=a.length,m=b.length,D=[],i,j;for(i=0;i<=n;i++){D[i]=[];for(j=0;j<=m;j++)D[i][j]=0}
  for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)D[i][j]=a[i]===b[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
  var M={};i=0;j=0;while(i<n&&j<m){if(a[i]===b[j]){M[j]=i;i++;j++}else if(D[i+1][j]>=D[i][j+1])i++;else j++}return M}
function grade(my,want){my=nq(my);want=nq(want);var A=toks(my),B=toks(want);
  var key=function(w,i){return i===0?w.toLowerCase():w},M=lcs(A.map(key),B.map(key)),C=[];
  var wf=B[0]?B[0].charAt(0):'',mf=A[0]?A[0].charAt(0):'';
  C.push({k:'cap',ok:!!mf&&mf===wf,my:mf,want:wf});
  B.forEach(function(w,j){C.push({k:'w',ok:M[j]!=null,my:M[j]!=null?A[M[j]]:'',want:w})});
  var we=(/[.?!]$/.exec(want)||[''])[0],me=(/[.?!]$/.exec(my)||[''])[0];
  C.push({k:'dot',ok:me===we,my:me,want:we||'.'});
  var r=C.filter(function(c){return c.ok}).length,t=C.length;
  /* 多 打 的 字（答案 沒有 的）也 算 錯 一格 */var nm=Object.keys(M).length,extra=(A.length-nm)-(B.length-nm);/* 拼錯 ＝ 那 一格 錯，不 另外 算 多 打 */if(extra>0){t+=extra;C.push({k:'x',ok:false,my:A.filter(function(_,i){return Object.keys(M).every(function(j){return M[j]!==i})}).join(' '),want:''})}
  return {cells:C,r:r,t:t,frac:Math.round(r/t*1000)/1000,full:r===t,cap:C[0].ok,dot:C.filter(function(c){return c.k==='dot'})[0].ok,my:my,want:want}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* iPad 英文 鍵盤（照 真的 iPad 排列：最下面 一排 z x c v b n m 〔!,〕〔.?〕⇧）*/
function kb(hot,letter){var R=['qwertyuiop','asdfghjkl','zxcvbnm'],L=String(letter||'').toLowerCase();
  var k=function(t,c,w){return '<span class="cdk'+(c?' '+c:'')+'"'+(w?' style="flex:'+w+'"':'')+'>'+t+'</span>'};
  var h='<div class="cdkb">';R.forEach(function(r,i){h+='<div class="cdkr">';if(i===2)h+=k('⇧',hot==='cap'?'hot h1':'',1.4);
    r.split('').forEach(function(c){h+=k(c,hot==='cap'&&c===L?'hot h2':'')});if(i===2)h+=k('!<br>,','')+k('?<br><b>.</b>',hot==='dot'?'hot h1':'')+k('⇧','',1.4);h+='</div>'});
  h+='<div class="cdkr">'+k('.?123','',1.6)+k('🌐','')+k('space','',5)+k('.?123','',1.6)+'</div></div>';return h}
/* 2026-12-15 第一百一十九次 E：手寫 版（opts.hw）：不 用 iPad 鍵盤 ➜ 四線格 大寫 碰 最上面 的 線＋〔.〕按鈕 */
function hk(hot,letter){var L=String(letter||'').toUpperCase(),k=function(t,c){return '<span class="cdk'+(c?' '+c:'')+'">'+t+'</span>'};
  var h='<div class="cdkb cdhw"><div class="cdhl"><svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid meet"><line x1="6" y1="14" x2="294" y2="14" stroke="#9AA7B5" stroke-width="2" stroke-dasharray="8 6"/><line x1="6" y1="45" x2="294" y2="45" stroke="#9AA7B5" stroke-width="2" stroke-dasharray="8 6"/><line x1="6" y1="76" x2="294" y2="76" stroke="#E53935" stroke-width="4"/><line x1="6" y1="107" x2="294" y2="107" stroke="#9AA7B5" stroke-width="2" stroke-dasharray="8 6"/>';
  if(hot==='cap')h+='<text x="60" y="76" font-family="Andika,sans-serif" font-size="88" fill="#1A237E" font-weight="700">'+esc(L)+'</text><text x="150" y="40" font-size="22" fill="#C62828" font-weight="800">⬆ 碰到 最上面 的 線</text>';
  else h+='<text x="40" y="76" font-family="Andika,sans-serif" font-size="60" fill="#1A237E" font-weight="700">tall</text><circle cx="168" cy="70" r="7" fill="#1A237E"/><text x="190" y="66" font-size="22" fill="#C62828" font-weight="800">⬅ 句點</text>';
  h+='</svg></div><div class="cdkr">'+k('’','')+k('.',hot==='dot'?'hot h1':'')+k('?','')+'</div></div>';return h}
function show(box,g,done,op){op=op||{};var HWM=!!op.hw,KB=HWM?hk:kb;var o=document.createElement('div');o.className='cdov';
  var bad=g.cells.filter(function(c){return !c.ok}),tip=[],steps=[];
  var mine=g.cells.filter(function(c){return c.k!=='x'}).map(function(c){if(c.k==='cap')return '';if(c.k==='dot')return c.ok?'<b class="cdok">'+esc(c.my)+'</b>':(c.my?'<b class="cdx">'+esc(c.my)+'</b>':'<b class="cdx cdgap">▢</b>');
    var w=c.my||'',j=g.cells.indexOf(c);if(!w)return ' <b class="cdx cdgap">▢</b>';if(j===1&&!g.cap)return ' <b class="cdx">'+esc(w.charAt(0))+'</b>'+esc(w.slice(1));return ' '+(c.ok?esc(w):'<b class="cdx">'+esc(w)+'</b>')}).join('').trim();
  var fix=g.cells.filter(function(c){return c.k!=='x'}).map(function(c,j){if(c.k==='cap')return '';if(c.k==='dot')return '<b class="'+(c.ok?'':'cdgo')+'">'+esc(c.want)+'</b>';
    var w=c.want;if(j===1&&!g.cap)return ' <b class="cdgo">'+esc(w.charAt(0))+'</b>'+esc(w.slice(1));return ' '+(c.ok?esc(w):'<b class="cdgo">'+esc(w)+'</b>')}).join('').trim();
  if(HWM){if(!g.cap)steps.push(['cap','🔠 第一個 字母 寫 <b>大寫</b> <b class="en">'+esc(g.cells[0].want)+'</b>：要 碰到 最上面 的 線',g.cells[0].want]);}
  else if(!g.cap)steps.push(['cap','🔠 第一個 字母 要 <b>大寫</b>：先 按 <span class="cdkk">⇧</span> 再 按 <span class="cdkk">'+esc(g.cells[0].want.toLowerCase())+'</span> ＝ <b class="en">'+esc(g.cells[0].want)+'</b>',g.cells[0].want]);
  var dc=g.cells.filter(function(c){return c.k==='dot'})[0];
  if(!dc.ok)steps.push(['dot',(dc.my?'⏺ 最後 要 <b>'+(dc.want==='?'?'問號 ?':'句點 .')+'</b>，不是 <b class="en">'+esc(dc.my)+'</b>':'⏺ 最後 <b>漏 了 '+(dc.want==='?'?'問號 ?':'句點 .')+'</b>')+(HWM?'：按 格子 下面 的 <span class="cdkk">'+(dc.want==='?'?'?':'.')+'</span>':'：按 右下角 <span class="cdkk">?<br>.</span>'+(dc.want==='?'?'（先 按 ⇧ ＝ ?）':'')),'']);
  var wb=bad.filter(function(c){return c.k==='w'||c.k==='x'}).length;if(wb)steps.push(['w','✏️ 紅色 的 字 '+wb+' 格 拼錯／漏 了 ➜ 看 金黃 的 字','']);
  o.innerHTML='<div class="cdcard"><div class="cdh">🔍 哪裡 錯？怎麼 改？<span class="cdsc">這 題 '+g.r+'／'+g.t+' 格 ＝ <b>'+Math.round(g.frac*100)+'</b> 分</span></div>'+
    '<div class="cdrow"><span class="cdl">'+(HWM?'你 寫 的':'你 打 的')+'</span><span class="cds en">'+mine+'</span></div><div class="cdrow"><span class="cdl ok">改 成</span><span class="cds en">'+fix+'</span></div>'+
    '<div class="cdcells">'+g.cells.map(function(c){return '<i class="'+(c.ok?'y':'n')+'">'+(c.k==='cap'?'🔠 大寫':c.k==='dot'?'⏺ '+(c.want==='?'?'?':'.'):c.k==='x'?'✖ 多 打':esc(c.want))+(c.ok?' ✔':' ✖')+'</i>'}).join('')+'</div>'+
    '<div class="cdsteps">'+steps.map(function(s,i){return '<div class="cdst" data-k="'+s[0]+'" data-l="'+esc(s[2])+'">'+(i+1)+'. '+s[1]+'</div>'}).join('')+'</div>'+
    '<div class="cdkw"><div id="cdkb"></div><span class="cdfg" id="cdfg">👆</span></div><div class="cdbt"><button class="cdre" id="cdre">🔁 再 看 一次</button><button class="cdgo2" id="cdgo" disabled>👌 我 懂了（3）</button></div></div>';
  (box||document.body).appendChild(o);
  var K=steps.filter(function(s){return s[0]!=='w'}),alive=1;
  function play(){var i=0;(function nx(){if(!alive)return;var s=K[i%Math.max(1,K.length)];if(!s){o.querySelector('#cdkb').innerHTML=KB('','');return}
      [].forEach.call(o.querySelectorAll('.cdst'),function(e){e.classList.toggle('on',e.getAttribute('data-k')===s[0])});
      o.querySelector('#cdkb').innerHTML=KB(s[0],s[2]);var f=o.querySelector('#cdfg'),ks=o.querySelectorAll('.cdk.hot');
      var tap=function(n){var e=ks[n];if(!e||!alive)return;var r=e.getBoundingClientRect(),q=o.querySelector('.cdkw').getBoundingClientRect();f.style.left=(r.left-q.left+r.width/2-18)+'px';f.style.top=(r.top-q.top+r.height*.45)+'px';f.classList.remove('tp');void f.offsetWidth;f.classList.add('tp');e.classList.add('pr');setTimeout(function(){e.classList.remove('pr')},380)};
      setTimeout(function(){tap(0)},350);if(ks.length>1)setTimeout(function(){tap(1)},1250);
      i++;if(i<K.length||i<2)setTimeout(nx,2600)})()}
  play();o.querySelector('#cdre').onclick=play;
  var n=3,b=o.querySelector('#cdgo'),iv=setInterval(function(){n--;if(n>0)b.textContent='👌 我 懂了（'+n+'）';else{clearInterval(iv);b.disabled=false;b.textContent='👌 我 懂了';b.classList.add('glow')}},1000);
  b.onclick=function(){alive=0;o.remove();if(done)done()};return o}
return {grade:grade,show:show,kb:kb}})();
`;
var CAPD_CSS = `
.cdhw .cdhl{max-width:520px;margin:0 auto}.cdhw .cdhl svg{width:100%;height:auto;display:block}.cdhw .cdkr{justify-content:center}.cdhw .cdk{flex:0 0 76px;font-size:34px}
.cdov{position:fixed;inset:0;z-index:9500;background:rgba(10,14,30,.72);display:flex;align-items:center;justify-content:center;padding:2vh 2vw}
.cdcard{background:#fff;color:#1b2340;border-radius:22px;max-width:980px;width:100%;max-height:96vh;overflow:auto;padding:16px 20px;box-shadow:0 10px 40px #0008;animation:cdin .35s ease}
@keyframes cdin{from{transform:scale(.9);opacity:0}}
.cdh{font-size:30px;font-weight:900;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.cdsc{font-size:24px;background:#FFF3C4;border-radius:12px;padding:4px 12px}.cdsc b{color:#C62828;font-size:32px}
.cdrow{display:flex;align-items:center;gap:14px;margin:10px 0}.cdl{flex:0 0 auto;font-size:22px;font-weight:800;background:#FFEBEE;color:#B71C1C;border-radius:10px;padding:4px 10px}.cdl.ok{background:#E8F5E9;color:#1B5E20}
.cds{font-family:Andika,'Andika New Basic',sans-serif;font-size:44px;font-weight:700;letter-spacing:.02em;word-break:break-word}
.cdx{color:#fff;background:#E53935;border-radius:8px;padding:0 6px}.cdgap{background:#FFCDD2;color:#E53935;animation:cdbl 1s infinite}
.cdgo{color:#5D4037;background:#FFD54F;border-radius:8px;padding:0 6px;box-shadow:0 0 14px #FFC107;animation:cdgw 1.4s infinite}
@keyframes cdbl{50%{opacity:.35}}@keyframes cdgw{50%{box-shadow:0 0 26px #FFB300}}
.cdcells{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}.cdcells i{font-style:normal;font-size:20px;font-weight:800;border-radius:10px;padding:4px 10px}.cdcells .y{background:#E8F5E9;color:#1B5E20}.cdcells .n{background:#FFEBEE;color:#B71C1C}
.cdst{font-size:24px;font-weight:700;padding:6px 10px;border-radius:12px;margin:4px 0;opacity:.6;transition:.3s}.cdst.on{opacity:1;background:#E3F2FD;box-shadow:0 0 0 3px #64B5F6}
.cdkk{display:inline-block;min-width:38px;text-align:center;line-height:1;background:#fff;border:2px solid #90A4AE;border-bottom-width:4px;border-radius:8px;padding:4px 6px;font-size:22px;vertical-align:middle}
.cdkw{position:relative;margin:8px auto 4px;max-width:760px}
.cdkb{background:#CFD5DD;border-radius:14px;padding:8px;user-select:none}.cdkr{display:flex;gap:6px;margin:6px 0;justify-content:center}
.cdk{flex:1;min-width:0;height:54px;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1;background:#fff;border-radius:8px;box-shadow:0 2px 0 #8A939E;font-size:24px;font-family:-apple-system,Helvetica,sans-serif;color:#222}
.cdk.hot{background:#FFE082;box-shadow:0 0 0 4px #FFB300,0 0 22px #FFB300;animation:cdgw 1s infinite;font-weight:900}.cdk.pr{transform:translateY(3px);background:#FFCA28}
.cdfg{position:absolute;left:50%;top:40%;font-size:44px;pointer-events:none;transition:left .45s ease,top .45s ease;filter:drop-shadow(0 3px 3px #0006)}.cdfg.tp{animation:cdtp .38s ease}
@keyframes cdtp{50%{transform:translateY(10px) scale(.9)}}
.cdbt{display:flex;gap:12px;justify-content:center;margin-top:10px}.cdbt button{font-size:26px;font-weight:900;border:0;border-radius:16px;padding:12px 22px;min-height:60px}
.cdre{background:#E3F2FD;color:#0D47A1}.cdgo2{background:#43A047;color:#fff}.cdgo2:disabled{opacity:.5}.cdgo2.glow{box-shadow:0 0 20px #66BB6A}
@media (max-width:700px){.cds{font-size:32px}.cdk{height:42px;font-size:18px}.cdst{font-size:20px}}
`;
module.exports = { js: CAPD_JS, css: CAPD_CSS };
