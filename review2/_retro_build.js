/* review2/_retro_build.js — 2026-12-13 第一百一十六次（老師 Q3 甲）：🔁 回溯 問卷（then-test，Howard 1980）
 * 給 410／409／402（已經 練過 Review 2，不 補 前測）：同 一題 答 兩次 ＝ ⏪「上 Review 2 以前 的 我」＋ ⏩「現在 的 我」。
 * 題目 ＝ 前後測 問卷 的 核心 6 題（_test_data.js SV：沒有 off、不是 po）；四點 笑臉（😟 1 ➜ 😄 4）；反向 題（緊張）分析 時 5−分數。
 * Q4 甲：一個 人 一台（不 做 兩人 左右）。打 5 碼 號碼（不用 密碼、不 算 成績）。這 一班 老師 要 先 在 teacher.html 開放（pp 或 rt）。
 * 存 Firebase rooms/9班/r2rt/號碼 ＝ {t, id, b:{題:分}, a:{題:分}}（沒有 姓名）。老師 看 result.html ⑧。
 * node review2/_retro_build.js ➜ review2/retro.html；量測 node review2/_verify_116.js */
const fs = require('fs'), path = require('path'), D = __dirname;
const { SV } = require('./_test_data.js');
const ACTL = require('../score/_actl.js'), FAIR = fs.readFileSync(path.join(D, '_fair.js'), 'utf8');
const ITEMS = SV.filter(x => !x.off && !x.po).map(x => ({ k: x.k, d: x.d, t: x.t, rev: x.rev ? 1 : 0 }));
if (ITEMS.length !== 6) throw new Error('回溯 問卷 應該 6 題：' + ITEMS.length);
const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>🔁 Review 2 回顧 問卷</title>
<style>
*{box-sizing:border-box}html,body{margin:0;height:100%}body{background:radial-gradient(circle at 50% 0,#2A2A66,#0B0B24 72%);color:#F6F6FF;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;-webkit-user-select:none;user-select:none}
button{font-family:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#app{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:16px;text-align:center}
h1{margin:0;font-size:clamp(30px,4.4vh,44px);color:#FFE27A}
.sub{font-size:clamp(22px,3vh,30px);color:#D6DCFF;line-height:1.55}
.mega{min-height:84px;min-width:280px;padding:10px 34px;border-radius:24px;border:0;background:linear-gradient(135deg,#FFE07A,#FFB300);color:#2E1E00;font-size:clamp(28px,3.8vh,38px);font-weight:900;box-shadow:0 6px 0 #B07800}
.tl{display:flex;align-items:center;gap:18px;font-size:clamp(40px,7vh,70px)}.tl i{font-style:normal;animation:pop .6s both}.tl i:nth-child(2){animation-delay:.4s}.tl i:nth-child(3){animation-delay:.8s}
@keyframes pop{from{transform:scale(.2);opacity:0}}
.idv{min-width:260px;min-height:76px;padding:6px 18px;border-radius:20px;background:#0B1130;border:4px solid #5B6FA8;font-size:48px;letter-spacing:.12em;font-weight:900;display:flex;align-items:center;justify-content:center}
.kp{display:grid;grid-template-columns:repeat(3,96px);gap:8px}.kp button{min-height:66px;border-radius:16px;border:3px solid #3A4E86;background:#16224A;color:#fff;font-size:30px;font-weight:900}.kp button.ok{background:#1E7A4A;border-color:#39D98A}
.msg{font-size:22px;color:#FFB0B0;min-height:32px}
.q{width:min(96vw,980px);padding:16px 18px;border-radius:24px;background:#18204A;border:3px solid #3B4A8A}
.q b{display:block;font-size:clamp(28px,4vh,40px);line-height:1.4}
.pg{font-size:22px;color:#BFC8F5}
.row{width:min(96vw,980px);display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:22px;border:3px solid #3B4A8A;background:#111735}
.row.cur{border-color:#FFD54A;box-shadow:0 0 0 4px #FFD54A55}.row.dim{opacity:.45}
.rl{font-size:clamp(24px,3.2vh,32px);font-weight:900;text-align:left}.rl.b{color:#9FD8FF}.rl.a{color:#FFE27A}
.ops{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.op{min-height:96px;border-radius:18px;border:3px solid #3B4A8A;background:#1A2350;color:#fff;font-size:clamp(19px,2.5vh,24px);font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.op span{font-size:40px;line-height:1}.op.on{background:#FFD54A;color:#2A1D00;border-color:#FFD54A}
.done{font-size:clamp(28px,4vh,40px);font-weight:900;color:#7CF0A8}
${ACTL.css}</style></head><body><div id="app"></div>
<script>${ACTL.js}</script><script>${FAIR}</script>
<script src="../live/fb.js"></script><script src="../live/db.js"></script>
<script>
var IT=${JSON.stringify(ITEMS)},FACE=[['😟','非常 不 同意'],['😐','不 同意'],['🙂','同意'],['😄','非常 同意']];
var S={id:'',q:0,b:{},a:{},step:'b'};
function $(s){return document.querySelector(s)}
var A=$('#app');
/* ① 秒懂：同 一題 答 兩次（以前 ➜ 現在）*/
function intro(){A.innerHTML='<h1>🔁 Review 2 回顧 問卷</h1><div class="tl"><i>⏪</i><i>🐾</i><i>⏩</i></div><div class="sub">每 一題 答 <b>兩次</b>：<br>⏪ <b style="color:#9FD8FF">上 Review 2 以前</b> 的 我　➜　⏩ <b style="color:#FFE27A">現在</b> 的 我<br>6 題｜<b>沒有 對 錯</b>、不 算 成績｜照 真的 感覺 選</div><button class="mega" id="go">👌 懂了，開始！</button>';$('#go').onclick=idp}
function idp(){A.innerHTML='<h1>🔢 打 你 的 號碼</h1><div class="sub">班級＋座號（例 41012）</div><div class="idv">'+(S.id||'&nbsp;')+'</div><div class="kp">'+[1,2,3,4,5,6,7,8,9].map(function(x){return '<button data-k="'+x+'">'+x+'</button>'}).join('')+'<button data-k="b">⌫</button><button data-k="0">0</button><button data-k="ok" class="ok">✅</button></div><div class="msg"></div>';
 [].forEach.call(document.querySelectorAll('.kp button'),function(b){b.onclick=function(){var k=b.getAttribute('data-k');if(k==='b')S.id=S.id.slice(0,-1);else if(k==='ok'){if(!/^4\\d{2}(0[1-9]|[12]\\d|30)$/.test(S.id)){$('.msg').textContent='請 打 5 個 數字（例 41012）';return}chk();return}else if(S.id.length<5)S.id+=k;$('.idv').innerHTML=S.id||'&nbsp;'}})}
/* 這 一班 老師 開放 了 嗎（teacher.html 的 設定）*/
function chk(){if(window.__RTOPEN||!(window.LDB&&LDB.on())){S.q=0;fair();return}$('.msg').textContent='⏳ 檢查 中…';
 LDB.get('rooms/9000/r2open').then(function(v){if(v&&v[S.id.slice(0,3)]){S.q=0;fair()}else $('.msg').textContent='🔒 老師 還沒 開放 '+S.id.slice(0,3)+' 班'},function(){S.q=0;fair()})}
/* 第一百五十次（老師）：問卷以前先演「自己一個人作答」公平秒懂動畫（review2/_fair.js）；兩人一台的班 ＝ 寫出另一位的號碼 */
function fair(){if(typeof FAIR==='undefined'){ask();return}var o=null,b='';try{o=JSON.parse(localStorage.getItem('r2pair')||'null')}catch(e){}if(o&&o.b){if(o.a===S.id)b='🅱 '+o.b;else if(o.b===S.id)b='🅰 '+o.a}
 FAIR.show({k:'rt',a:(b?(b.indexOf('🅱')===0?'🅰 ':'🅱 '):'🙋 ')+S.id,b:b,go:ask})}
function ops(w,v){return '<div class="ops">'+FACE.map(function(f,i){return '<button class="op'+(v===i+1?' on':'')+'" data-w="'+w+'" data-v="'+(i+1)+'"><span>'+f[0]+'</span>'+f[1]+'</button>'}).join('')+'</div>'}
function ask(){var it=IT[S.q],k=it.k;
 A.innerHTML='<div class="pg">'+S.id+'｜第 '+(S.q+1)+'／6 題</div><div class="q"><b>'+it.t+'</b></div>'+
  '<div class="row '+(S.step==='b'?'cur':'dim')+'"><div class="rl b">⏪ 上 Review 2 以前 的 我</div>'+ops('b',S.b[k])+'</div>'+
  '<div class="row '+(S.step==='a'?'cur':'dim')+'"><div class="rl a">⏩ 現在 的 我</div>'+ops('a',S.a[k])+'</div>';
 [].forEach.call(document.querySelectorAll('.op'),function(b){b.onclick=function(){var w=b.getAttribute('data-w');if(w!==S.step)return;S[w][k]=+b.getAttribute('data-v');
  if(w==='b'){S.step='a';ask()}else{ask();setTimeout(function(){S.step='b';S.q++;if(S.q<IT.length)ask();else fin()},400)}}})}
function fin(){var r={t:Date.now(),id:S.id,b:S.b,a:S.a};A.innerHTML='<div class="done">🎉 做完 了！謝謝 你</div><div class="sub" id="st">📮 送出 中…</div><button class="mega" id="nx">➡ 換 下一位</button>';
 $('#nx').onclick=function(){S={id:'',q:0,b:{},a:{},step:'b'};intro()};
 if(window.LDB&&LDB.on())LDB.must('PUT','rooms/9'+S.id.slice(0,3)+'/r2rt/'+S.id,r).then(function(ok){var e=$('#st');if(e)e.textContent=ok?'✅ 老師 收到 了':'📶 沒有 送到，請 告訴 老師'});else $('#st').textContent='📶 沒有 網路，請 告訴 老師'}
/* 第一百二十一次：任務 地圖 帶 號碼 進來（?id=41012&back=1）＝ 不用 再 打 號碼；做完 記 r2rt:號碼 ➜〔🗺 回 任務 地圖〕*/
var QID=(location.search.match(/[?&]id=(4\\d{4})/)||[])[1]||'',QBK=/[?&]back=1/.test(location.search);
if(QID){var _idp=idp;idp=function(){S.id=QID;A.innerHTML='<div class="sub msg">⏳</div>';chk()}}
var _fin=fin;fin=function(){var id=S.id;_fin();try{localStorage.setItem('r2rt:'+id,String(Date.now()))}catch(e){}if(QBK){var n=$('#nx');n.textContent='🗺 回 任務 地圖 ➜';n.onclick=function(){location.href='index.html'}}};
window.__RT={IT:IT,S:S};intro();
</script></body></html>`;
fs.writeFileSync(path.join(D, 'retro.html'), html);
require('./_andika.js')();
console.log('review2/retro.html ok：' + ITEMS.map(x => x.d).join('、'));
