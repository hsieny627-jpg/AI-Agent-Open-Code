/* dream/_teacher_build.js — 2026-12-17 第一百二十四次：🌟 我 的 夢想 老師 專區（dream/teacher.html，照 review2/teacher.html）。由 dream/_build.js 呼叫。
 * 只有 登入 過 老師看板 的 電腦（localStorage t25ok）打得開；量測 window.__DROPEN。
 * ① 🔓 每 一班 開放：🔒 不 開／🙋 開（一人 一台 平板）／👥 開（兩人 一台 平板）＋📝 前後測 要／不要 ➜ Firebase rooms/9000/dropen/班 ＝ '1'｜'2'｜'1p'｜'2p'（_gate.js）
 * ② 📱 QR＋一鍵 複製 網址（三、四年級 各 一個；學生 只 要 掃 這 一個 ➜ 任務 地圖）
 * ③ 📊 作品 和 成績：選 班 ➜ 一格 一個 座號（篇數、⌨️ 打字、🎤 錄音、📝 前測 ➜ 後測）➜ 點 一格 ＝ 三句、每 句 分數、▶ 錄音（rooms/9班/drd、dra、drt）
 * ④ 📈 前後測 秒懂：全班 平均 前測 ➜ 後測、進步 幾 分、幾 個 人 進步（只 算 兩次 都 有 做 的 人）。沒有 姓名（只有 班級＋座號）。 */
const fs = require('fs'), path = require('path');
const W = require('./_write_build.js'), GATE = require('./_gate.js');
const BASE = 'https://hsieny627-jpg.github.io/AI-Agent-Open-Code/dream/';
const JS = String.raw`
var CLS=` + JSON.stringify(GATE.CLS) + `,BASE=` + JSON.stringify(BASE) + String.raw`,OPEN={},CUR='',DATA={};
function $(s){return document.querySelector(s)}function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ok(){try{return !!window.__DROPEN||+localStorage.getItem('t25ok')>Date.now()}catch(e){return false}}
function svg(u){try{var c=qrcode(0,'M');c.addData(u);c.make();return c.createSvgTag({cellSize:8,margin:2,scalable:true})}catch(e){return 'QR Code 做不出來'}}
function md(v){v=String(v||'');return v.charAt(0)==='2'?2:v.charAt(0)==='1'?1:0}function pp(v){return /p/.test(String(v||''))}
/* ① 開放 */
function drawOpen(msg){var h='';[3,4].forEach(function(g){h+='<div class="gh">'+(g===3?'三':'四')+'年級</div>';CLS[g].forEach(function(c){var v=OPEN[c]||'',m=md(v),p=pp(v);
  h+='<div class="rw" data-row="'+c+'"><span class="cn">'+c+' 班</span>'+[[0,'🔒 不 開','學生 看不到'],[1,'🙋 開：一人 一台 平板','每 人 自己 一台'],[2,'👥 開：兩人 一台 平板','兩人 輪流，各 寫 各 的']].map(function(x){return '<button data-c="'+c+'" data-m="'+x[0]+'" class="'+(m===x[0]?'on':'')+'">'+x[1]+'<small>'+x[2]+'</small></button>'}).join('')+
  '<button data-c="'+c+'" data-p="1" class="pp'+(p?' on':'')+'"'+(m?'':' disabled')+'>📝 前測／後測：'+(p?'要 ✔':'不要')+'<small>第一次 進來 先 問卷＋前測</small></button></div>'})});
  $('#op').innerHTML='<h2>🔓 每 一班 開放 <small>（一人 一台／兩人 一台 ＝ 老師 在 這裡 決定，學生 不能 選）</small></h2>'+h+'<div class="st" id="opst">'+(msg||'')+'</div>'}
function setOpen(c,v){OPEN[c]=v;drawOpen('⏳ 存 中…');(v?LDB.must('PUT','rooms/9000/dropen/'+c,v):LDB.must('DELETE','rooms/9000/dropen/'+c)).then(function(k){if(!v)delete OPEN[c];drawOpen(k?'✅ '+c+' 班 設定 好 了：'+(v?(md(v)===2?'👥 兩人 一台 平板':'🙋 一人 一台 平板')+(pp(v)?'＋📝 前後測':''):'🔒 不 開')+'（學生 重新 打開 就 生效）':'📶 沒有 存到，請 再 按 一次');drawCls()})}
/* ② QR */
function drawQR(){var L=[[4,'四年級',BASE+'index.html?m=1'],[3,'三年級',BASE+'g3/index.html?m=1']];$('#qr').innerHTML='<h2>📱 學生 掃 這個 <small>（掃 ➜ 🔑 打 班級＋座號，不用 密碼 ➜ 🗺 任務 地圖 一步 一步 帶）</small></h2><div class="qrs">'+L.map(function(x,i){return '<div class="qc"><b>🌟 '+x[1]+' 我 的 夢想</b><div class="q" data-big="'+i+'">'+svg(x[2])+'</div><div class="u">'+x[2]+'</div><div class="qb"><button data-u="'+x[2]+'">📋 一鍵 複製 網址</button><button data-big="'+i+'">🔍 放大</button><a href="'+x[2].replace(BASE,'')+'" target="_blank">▶ 打開</a></div></div>'}).join('')+'</div>';window.QRL=L}
/* ③ 作品 和 成績 */
function drawCls(){var h='';[3,4].forEach(function(g){CLS[g].forEach(function(c){h+='<button data-cls="'+c+'" class="'+(CUR===c?'on':'')+'">'+c+(OPEN[c]?(md(OPEN[c])===2?' 👥':' 🙋'):' 🔒')+'</button>'})});$('#cls').innerHTML=h}
function load(c){CUR=c;drawCls();$('#grid').innerHTML='';$('#kp').innerHTML='';$('#wst').textContent='📶 讀取 中…';
  Promise.all([LDB.get('rooms/9'+c+'/drd').catch(function(){return null}),LDB.get('rooms/9'+c+'/drt').catch(function(){return null}),LDB.get('rooms/9'+c+'/drx').catch(function(){return null})]).then(function(v){if(CUR!==c)return;DATA={d:v[0]||{},t:v[1]||{},x:v[2]||{}};drawGrid()})}
function lastOf(o){var k=Object.keys(o||{}).sort();return k.length?o[k[k.length-1]]:null}
function cl(v){return v==null?'':v>=80?'g':v>=60?'y':'rd'}
function drawGrid(){var c=CUR,h='',nW=0,sT=0,nT=0,sS=0,nS=0,pre=[],post=[],both=[];
  for(var i=1;i<=30;i++){var id=c+(i<10?'0':'')+i,ws=DATA.d[id],w=lastOf(ws),t=DATA.t[id]||{},n=ws?Object.keys(ws).length:0,a=t.pre?t.pre.tot:null,b=t.post?t.post.tot:null;
    if(w){nW++;if(w.ty!=null){sT+=w.ty;nT++}if(w.sp!=null){sS+=w.sp;nS++}}if(a!=null)pre.push(a);if(b!=null)post.push(b);if(a!=null&&b!=null)both.push([a,b]);
    h+='<div class="seat'+(w||a!=null?'':' no')+'" data-id="'+id+'"><span class="n">'+(i<10?'0':'')+i+' 號</span>'+(w?'<span>✍️ '+n+' 篇'+(w.md===2?' 👥':'')+'</span><span class="r"><span class="'+cl(w.ty)+'">⌨️ '+(w.ty==null?'—':w.ty)+'</span><span class="'+cl(w.sp)+'">🎤 '+(w.sp==null?'—':w.sp)+'</span></span>':'<span class="dim">還 沒 寫</span>')+
      (a!=null||b!=null?'<span>📝 '+(a==null?'—':Math.round(a))+' ➜ '+(b==null?'—':Math.round(b))+'</span>':'')+(DATA.x[id]?'<span>🎮 25 題 ✔</span>':'')+'</div>'}
  var av=function(a){return a.length?Math.round(a.reduce(function(x,y){return x+y},0)/a.length):null},pa=av(both.map(function(x){return x[0]})),pb=av(both.map(function(x){return x[1]})),up=both.filter(function(x){return x[1]>x[0]}).length;
  $('#kp').innerHTML='<div><b>'+nW+'</b>位 寫完 短文</div><div><b>'+(nT?Math.round(sT/nT):'—')+'</b>⌨️ 打字 平均</div><div><b>'+(nS?Math.round(sS/nS):'—')+'</b>🎤 錄音 平均</div><div><b>'+pre.length+'／'+post.length+'</b>📝 前測／後測 人數</div>'+
    (both.length?'<div class="wide"><b>'+pa+' ➜ '+pb+'</b>📈 前測 ➜ 後測 平均（'+both.length+' 位 兩次 都 有 做）：'+(pb-pa>=0?'進步 '+(pb-pa)+' 分':'退步 '+(pa-pb)+' 分')+'；'+up+' 位 進步</div>':'<div class="wide dim">📈 前測 ➜ 後測：還 沒有 兩次 都 做 的 人（開 了「📝 前測／後測」的 班 才 有）</div>');
  $('#grid').innerHTML=h;$('#wst').textContent=c+' 班（沒有 姓名，只有 座號；點 一格 看 作品 和 ▶ 錄音）'}
function detail(id){var ws=DATA.d[id]||{},ks=Object.keys(ws).sort().reverse(),t=DATA.t[id]||{},h='<h2>'+id.slice(0,3)+' 班 '+id.slice(3)+' 號</h2>';
  if(t.pre||t.post)h+='<div class="q">📝 前測 <b>'+(t.pre?Math.round(t.pre.tot):'—')+'</b>　➜　後測 <b>'+(t.post?Math.round(t.post.tot):'—')+'</b>'+(t.pre&&t.post?'　（'+(t.post.tot-t.pre.tot>=0?'進步 ':'退步 ')+Math.abs(Math.round(t.post.tot-t.pre.tot))+' 分）':'')+'</div>';
  if(!ks.length)h+='<div class="q">還 沒有 寫 短文。</div>';
  ks.forEach(function(k,i){var w=ws[k],d=new Date(w.t);h+='<h3>✍️ 第 '+(ks.length-i)+' 篇（'+(d.getMonth()+1)+'/'+d.getDate()+' '+d.getHours()+':'+('0'+d.getMinutes()).slice(-2)+'，'+(w.md===2?'👥 兩人 一台':'🙋 一人 一台')+'）　⌨️ 打字 '+(w.ty==null?'—':w.ty)+'　🎤 錄音 '+(w.sp==null?'—（沒有 錄）':w.sp)+'</h3><table><tr><th>句子</th><th>⌨️ 打錯 幾次</th><th>🎤 總分</th><th>🗣 發音</th><th>🎵 語調</th><th>▶</th></tr>'+
    (w.s||[]).map(function(s,n){var sp=(w.sps||[])[n];return '<tr><td class="l en">'+esc(s)+'</td><td>'+((w.miss||[])[n]||0)+'</td><td>'+(sp?sp[0]:'—')+'</td><td>'+(sp?sp[1]:'—')+'</td><td>'+(sp?sp[2]:'—')+'</td><td>'+(i===0?'<button class="play" data-au="'+n+'" disabled>▶</button>':'')+'</td></tr>'}).join('')+'</table>'});
  h+='<div class="note">▶ ＝ 每 一句 最 高 分 的 那 一次 錄音（只 留 最新 一篇）。</div>';$('#dd').innerHTML=h;$('#ov').classList.add('on');
  LDB.get('rooms/9'+id.slice(0,3)+'/dra/'+id).then(function(a){a=a||{};[].forEach.call(document.querySelectorAll('#dd .play'),function(b){var x=a[b.getAttribute('data-au')];if(x&&x.a){b.disabled=false;b.onclick=function(){new Audio(x.a).play()}}})},function(){})}
function init(){if(!ok()){document.body.innerHTML='<div class="lockp"><div style="font-size:110px">🔒</div><b>只有 登入 過 老師看板 的 電腦 打得開</b><a href="../teacher/index.html">👩‍🏫 去 老師看板 登入</a></div>';return}
  drawQR();drawCls();drawOpen('⏳ 讀取 中…');
  if(!(window.LDB&&LDB.on())){drawOpen('📶 現場任務 資料庫 沒有 開（live/fb.js）');return}
  LDB.get('rooms/9000/dropen').then(function(v){OPEN=v||{};drawOpen('');drawCls()},function(){drawOpen('📶 讀不到，請 重新 整理')});
  document.addEventListener('click',function(e){var t=e.target,c=function(q){return t.closest&&t.closest(q)},b;
    if((b=c('#op button[data-m]'))){var k=b.getAttribute('data-c'),m=+b.getAttribute('data-m');setOpen(k,m?String(m)+(pp(OPEN[k])?'p':''):'');return}
    if((b=c('#op button[data-p]'))){var k2=b.getAttribute('data-c'),v=OPEN[k2]||'';if(!md(v))return;setOpen(k2,String(md(v))+(pp(v)?'':'p'));return}
    if((b=c('button[data-u]'))){var u=b.getAttribute('data-u'),tx=b.textContent,d=function(){b.textContent='✅ 複製 好 了';setTimeout(function(){b.textContent=tx},1500)};if(navigator.clipboard)navigator.clipboard.writeText(u).then(d,function(){prompt('複製 這 個 網址',u)});else prompt('複製 這 個 網址',u);return}
    if((b=c('[data-big]'))){var x=QRL[+b.getAttribute('data-big')];$('#ft').textContent='🌟 '+x[1]+' 我 的 夢想';$('#fq').innerHTML=svg(x[2]);$('#fu').textContent=x[2];$('#full').classList.add('on');return}
    if((b=c('[data-cls]'))){load(b.getAttribute('data-cls'));return}
    if((b=c('.seat')))detail(b.getAttribute('data-id'))})}
window.DRT={load:load,OPEN:function(){return OPEN}};
init();
`;
const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>🌟 我 的 夢想 老師 專區</title>
<style>
@font-face{font-family:Andika;src:url(../words/fonts/andika-400.woff2) format("woff2");font-weight:400}@font-face{font-family:Andika;src:url(../words/fonts/andika-700.woff2) format("woff2");font-weight:700 900}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#24305E,#0B1026 70%);color:#fff;font:20px/1.5 "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}
.en{font-family:Andika,sans-serif}button{font:inherit;cursor:pointer}small{font-size:20px;font-weight:700;color:#BFD0F5}
.top{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;background:#05081A;border-bottom:2px solid #3A4A86}
.top h1{font-size:28px;margin:0 10px 0 0;color:#FFD54A;flex:1}.top a{display:inline-flex;align-items:center;min-height:64px;padding:6px 18px;border-radius:14px;border:2px solid #8FA4D8;background:#1C2650;color:#fff;font-size:21px;font-weight:900;text-decoration:none}
.box{margin:12px;padding:12px 14px;border-radius:18px;background:#14204A;border:3px solid #3D4C85}.box h2{margin:0 0 8px;font-size:27px;color:#FFD54A}#op{border-color:#FFD54A}
.gh{font-size:22px;font-weight:900;color:#9BF5B8;margin:8px 0 2px}.rw{display:flex;align-items:stretch;gap:8px;flex-wrap:wrap;margin:6px 0}.cn{min-width:92px;font-size:26px;font-weight:900;align-self:center}
#op button{flex:1 1 200px;min-height:72px;padding:6px 12px;border-radius:14px;border:3px solid #3D4C85;background:#0F1838;color:#fff;font-size:21px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center}#op button small{color:#BFD0F5}
#op button.on{background:#FFD54A;color:#2A1D00;border-color:#FFD54A}#op button.on small{color:#5A4000}#op button.pp.on{background:#39D98A;border-color:#39D98A}#op button:disabled{opacity:.4}
.st{font-size:21px;color:#9BF5B8;margin-top:6px;min-height:32px;font-weight:800}
.qrs{display:flex;gap:14px;flex-wrap:wrap}.qc{flex:1 1 320px;background:#0F1838;border-radius:18px;padding:12px;display:flex;flex-direction:column;align-items:center;gap:8px;font-size:22px}.q{width:min(100%,260px);aspect-ratio:1;background:#fff;border-radius:16px;padding:8px;cursor:zoom-in}.q svg{width:100%;height:100%;display:block}
.u{font-size:20px;color:#7FDBFF;word-break:break-all;text-align:center}.qb{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.qb button,.qb a{display:inline-flex;align-items:center;min-height:64px;padding:6px 18px;border-radius:14px;border:0;background:#FFD54A;color:#2A1D00;font-size:21px;font-weight:900;text-decoration:none}
.full{position:fixed;inset:0;z-index:60;background:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px}.full.on{display:flex}.full .q{width:min(86vw,74vh);cursor:zoom-out}.full h2{color:#111;font-size:clamp(28px,4vh,44px);margin:0}.full .u{color:#111;font-size:clamp(20px,2.6vh,28px)}
#cls{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}#cls button{min-height:64px;min-width:100px;border:2px solid #8FA4D8;border-radius:14px;background:#1C2650;color:#fff;font-size:23px;font-weight:900;padding:0 12px}#cls button.on{background:#FFD54A;color:#2A1A00}
.kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:8px 0}.kp div{background:#0F1838;border:2px solid #3A4A86;border-radius:18px;padding:10px;text-align:center;font-size:21px;font-weight:800;color:#BFD3FF}.kp b{display:block;font-size:40px;color:#FFD54A}.kp .wide{grid-column:1/-1}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px}.seat{background:#0F1838;border:3px solid #33407A;border-radius:18px;padding:8px 10px;cursor:pointer;display:flex;flex-direction:column;gap:3px;font-size:20px;font-weight:800;min-height:110px}.seat.no{opacity:.5}.seat .n{font-size:23px;color:#FFD54A}.seat .r{display:flex;gap:10px;flex-wrap:wrap}
.g{color:#7CFFB2}.y{color:#FFE38A}.rd{color:#FFB4B4}.dim{color:#8FA0D0}.note{font-size:20px;color:#BFD3FF;margin-top:8px}
.ov{position:fixed;inset:0;z-index:50;background:rgba(3,5,14,.93);display:none;overflow:auto;padding:14px}.ov.on{display:block}.dlg{max-width:1100px;margin:0 auto;background:#0E1533;border:3px solid #FFD54A;border-radius:24px;padding:14px 18px}
.x{float:right;min-height:64px;min-width:64px;font-size:28px;border:0;border-radius:16px;background:#FF6B6B;color:#fff}.dlg h2{margin:4px 0 10px;font-size:28px;color:#FFD54A}.dlg h3{font-size:22px;color:#9BF5B8;margin:14px 0 6px}
table{border-collapse:collapse;width:100%;font-size:21px}th,td{border-bottom:1px solid #2A3466;padding:6px;text-align:center}th{color:#FFD54A}td.l{text-align:left}.q b{color:#FFD54A}.dlg .q{width:auto;aspect-ratio:auto;background:#141C3F;color:#fff;border-radius:16px;padding:10px 14px;font-size:22px;cursor:default}
.play{min-height:64px;min-width:72px;border:0;border-radius:12px;background:#2BA8E0;color:#fff;font-size:22px;font-weight:900}.play:disabled{opacity:.3}
.lockp{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;font-size:34px;padding:20px}.lockp a{background:#FFD54A;color:#2A1D00;border-radius:20px;padding:14px 34px;text-decoration:none;font-weight:900}
</style></head><body>
<script src="../live/fb.js"></script><script>${W.LDBJS}</script><script src="../score/qr.js"></script>
<div class="top"><h1>🌟 我 的 夢想 老師 專區</h1><a href="result.html" id="goRes">📊 結果 頁（統計）</a><a href="index.html">🗺 四年級 大廳</a><a href="g3/index.html">🗺 三年級 大廳</a><a href="../teacher/index.html">⬅ 老師看板</a></div>
<div class="box" id="op"></div><div class="box" id="qr"></div>
<div class="box"><h2>📊 作品 和 成績 <small>（先 點 一班）</small></h2><div id="cls"></div><div class="note" id="wst">👆 點 一班</div><div class="kp" id="kp"></div><div class="grid" id="grid"></div></div>
<div class="ov" id="ov"><div class="dlg"><button class="x" onclick="document.getElementById('ov').classList.remove('on')">✕</button><div id="dd"></div></div></div>
<div class="full" id="full" onclick="this.classList.remove('on')"><h2 id="ft"></h2><div class="q" id="fq"></div><div class="u" id="fu"></div></div>
<script>${JS}</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'teacher.html'), html);
console.log('teacher.html ok');
