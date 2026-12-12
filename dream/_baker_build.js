/* dream/_baker_build.js — 2026-12-12 第一百一十一次 老師 第 4 點：baker 和 pastry chef 的 差別（秒懂 動畫＋出處＋網址）
 * 輸出 dream/baker.html；語音 dream/bk/*.mp3（HiFi-Captain 女聲 0.9，Whisper 聽寫 11／11 對）。
 * 依據（2026-12-12 打開 原文 核對）：Wikipedia「Baker」Comparison with pastry chef 一節、Wikipedia「Pastry chef」、Wiktionary「pastry chef」、
 * Merriam-Webster「baker」、美國 勞工 統計局 BLS「Bakers」、O*NET 51-3011.00（Bakers）／35-1011.00（Executive Pastry Chef）、Google Books Ngram（2019）。
 * 🔒 永久原則 10：唸完 才 能〔▶ 下一頁〕、⏸ 暫停、🔁 再 一次、🐢 慢速、⬅ 上一頁；唸到 哪 個 字 那 個 字 亮。量測 node dream/_verify_baker.js */
const fs = require('fs'), path = require('path');
const D = __dirname, DUR = JSON.parse(fs.readFileSync(path.join(D, 'bk', '_dur.json'), 'utf8'));
const W = (s) => s.split(' ').map(x => x.split('/'));   /* 'A/一位 baker/麵包師' */
const SC = [
  { t: '🌟 兩個 夢想 職業', au: ['baker', 'pastry_chef'], art: 'two' },
  { t: '🍞 baker 做 什麼？', au: ['s1'], w: W('A/一位 baker/麵包師 makes/做 bread./麵包'), art: 'bread' },
  { t: '🎂 pastry chef 做 什麼？', au: ['s2'], w: W('A/一位 pastry_chef/糕點師 makes/做 desserts./甜點'), art: 'dessert' },
  { t: '🤝 一樣 的 地方', au: ['s3'], w: W('They/他們 both/都 bake./烤（東西）'), art: 'oven' },
  { t: '📍 baker 在 哪裡 工作？', au: ['s4'], w: W('A/一位 baker/麵包師 works/工作 in/在 a/一間 bakery./麵包店'), art: 'bakery' },
  { t: '📍 pastry chef 在 哪裡 工作？', au: ['s5'], w: W('A/一位 pastry_chef/糕點師 works/工作 in/在 a/一間 hotel/飯店 or/或 a/一間 restaurant./餐廳'), art: 'hotel' },
  { t: '📋 一張 表 看 懂', art: 'table', wait: 4 },
  { t: '📊 哪 一個 比較 常 看到？', art: 'chart', wait: 4 },
  { t: '🎯 考考 你', art: 'quiz' },
  { t: '📚 證據 出處（可以 查證）', art: 'src', wait: 0 }
];
const SRC = [
  ['Wikipedia：Baker（Comparison with pastry chef）', 'https://en.wikipedia.org/wiki/Baker', 'bakers 做 breads、rolls、muffins；pastry chefs 做 desserts（cakes、pies、tarts、cookies）；兩個 都 會 做 甜點 和 麵包，在 同 一個 地方 工作 時 也 會 重疊'],
  ['Wikipedia：Pastry chef', 'https://en.wikipedia.org/wiki/P%C3%A2tissier', 'pastry chef 是 專業 廚房 裡 的 一個 崗位，擅長 做 糕點、甜點；在 大 飯店、餐廳、小 酒館、麵包店、外燴、咖啡店 工作'],
  ['Wiktionary：pastry chef', 'https://en.wiktionary.org/wiki/pastry_chef', '① 做 糕點 的 烘焙 師 ② 做 各種 甜點 的 廚師'],
  ['Merriam-Webster：baker', 'https://www.merriam-webster.com/dictionary/baker', 'a person who makes breads, cakes, pastries, etc.（做 麵包、蛋糕、糕點 的 人）'],
  ['美國 勞工 統計局 BLS：Bakers', 'https://www.bls.gov/ooh/production/bakers.htm', 'bakers 做 breads、pastries 和 其他 烘焙 食品；大多 在 麵包店（零售／工廠）工作，也 有 在 超市、餐廳'],
  ['O*NET 51-3011.00 Bakers', 'https://www.onetonline.org/link/summary/51-3011.00', '職稱 例子：Bread Baker、Cake Baker、Pastry Cook…（baker 這個 職業 也 包含 做 蛋糕）'],
  ['O*NET 35-1011.00 Chefs and Head Cooks', 'https://www.onetonline.org/link/summary/35-1011.00', 'Executive Pastry Chef 屬於「廚師」這個 職業 類別（在 廚房 工作）'],
  ['Google Books Ngram（美式 英文 書，2019）', 'https://books.google.com/ngrams/graph?content=baker%2Cpastry+chef&year_start=2000&year_end=2019&corpus=en-US', 'baker 出現 的 次數 大約 是 pastry chef 的 7 倍']
];
const QZ = [
  { q: '做 🍞 麵包 的 人 是？', o: [['baker', '麵包師', 'baker'], ['pastry chef', '糕點師', 'pastry_chef']], a: 0 },
  { q: '在 🏨 飯店 做 🎂 甜點 的 人 是？', o: [['baker', '麵包師', 'baker'], ['pastry chef', '糕點師', 'pastry_chef']], a: 1 },
  { q: 'baker 最 常 在 哪裡 工作？', o: [['hotel', '飯店', null], ['bakery', '麵包店', 'bakery']], a: 1 }
];
const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>baker 🆚 pastry chef</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{background:radial-gradient(circle at 50% 0,#3A2410,#140B04 75%);color:#FFF7EC;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;-webkit-user-select:none;user-select:none;overflow:hidden}
.en{font-family:Andika,"Noto Sans TC",sans-serif}
button,a.b{font-family:inherit;cursor:pointer;touch-action:manipulation}
#app{height:100%;display:flex;flex-direction:column;max-width:1200px;margin:0 auto;padding:8px 14px}
.top{display:flex;gap:8px;align-items:center;justify-content:space-between}
.top h1{margin:0;font-size:clamp(22px,3.4vh,34px);color:#FFC94D;white-space:nowrap}
a.b,.cb{min-height:54px;padding:6px 16px;border-radius:16px;border:2px solid #8A5A2B;background:#2A1A0B;color:#fff;font-size:21px;font-weight:800;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
#st{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2vh,22px);min-height:0}
.tt{font-size:clamp(30px,5.2vh,54px);font-weight:900;text-align:center;animation:pop .5s}
@keyframes pop{0%{transform:scale(.6);opacity:0}100%{transform:none;opacity:1}}
@keyframes up{0%{transform:translateY(30px);opacity:0}100%{transform:none;opacity:1}}
.sen{display:flex;flex-wrap:wrap;gap:6px clamp(10px,1.6vw,22px);justify-content:center;align-items:flex-end;padding:10px 18px;border-radius:22px;background:#2A1A0B;border:3px solid #6B4423}
.wd{display:flex;flex-direction:column;align-items:center;transition:transform .2s}
.wd b{font-size:clamp(36px,6vh,66px);line-height:1.1;font-weight:700;color:#FFF7EC}
.wd i{font-style:normal;font-size:clamp(20px,3vh,30px);color:#FFC94D;font-weight:800;margin-top:2px}
.wd.on{transform:scale(1.12)}.wd.on b{color:#FFE27A;text-shadow:0 0 14px #FFB300}.wd.on i{color:#fff}
.art{display:flex;gap:clamp(12px,3vw,40px);justify-content:center;align-items:center;flex-wrap:wrap}
.jc{width:min(42vw,420px);border-radius:26px;padding:16px;text-align:center;animation:up .6s both;border:4px solid}
.jc .ic{font-size:clamp(70px,13vh,130px);line-height:1.1}.jc b{display:block;font-size:clamp(36px,6vh,58px)}.jc span{font-size:clamp(24px,3.6vh,36px);font-weight:900}
.j1{background:#3B2410;border-color:#FFB74D}.j2{background:#3A1430;border-color:#F48FB1}
.j1 b{color:#FFCC80}.j2 b{color:#F8BBD0}
.em{font-size:clamp(64px,11vh,120px);display:inline-block;animation:up .6s both}
.lab{display:flex;flex-direction:column;align-items:center;font-size:clamp(20px,2.8vh,28px);font-weight:800;color:#FFE0B2}
.ph{width:min(56vw,520px);max-height:30vh;object-fit:cover;border-radius:22px;border:4px solid #FFB74D;animation:up .6s both}
.note{font-size:clamp(19px,2.6vh,26px);color:#FFE0B2;text-align:center;background:#2A1A0B;border-radius:14px;padding:6px 14px}
table.cmp{border-collapse:separate;border-spacing:6px;font-size:clamp(20px,2.9vh,30px);animation:up .6s both}
.cmp td,.cmp th{padding:10px 16px;border-radius:14px;background:#2A1A0B;text-align:center}
.cmp th{font-size:clamp(24px,3.4vh,36px)}.cmp .c1{background:#4A2E12;color:#FFCC80}.cmp .c2{background:#4A1A3C;color:#F8BBD0}.cmp .k{color:#FFC94D;font-weight:900}
.bars{width:min(86vw,760px);display:flex;flex-direction:column;gap:18px}
.br{display:flex;align-items:center;gap:12px;font-size:clamp(24px,3.4vh,34px);font-weight:900}
.br .nm{width:8.5em;text-align:right}.br .tr{flex:1;height:58px;border-radius:14px;background:#2A1A0B;overflow:hidden}
.br .tr i{display:block;height:100%;width:0;border-radius:14px;transition:width 1.6s cubic-bezier(.2,.8,.2,1)}
.qq{font-size:clamp(28px,4.4vh,44px);font-weight:900;text-align:center}
.qo{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}
.qo button{min-width:min(40vw,330px);min-height:110px;border-radius:24px;border:5px solid #8A5A2B;background:#2A1A0B;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.qo button b{font-size:clamp(34px,5vh,52px)}.qo button span{font-size:clamp(22px,3vh,30px);color:#FFC94D;font-weight:800}
.qo button.ok{border-color:#7CF0A8;background:#123A24}.qo button.ng{border-color:#FF6B6B;background:#3A1212;animation:sh .4s}
@keyframes sh{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
.fb{font-size:clamp(24px,3.4vh,34px);font-weight:900;min-height:1.4em}
.src{width:100%;overflow:auto;max-height:62vh;display:flex;flex-direction:column;gap:8px}
.src div{background:#2A1A0B;border-radius:14px;padding:8px 14px;font-size:clamp(17px,2.3vh,22px);line-height:1.45}
.src a{color:#8FD3FF;word-break:break-all}.src b{color:#FFC94D}
.ctl{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;padding:6px 0}
.cb.on{background:#FFC94D;color:#2A1A00;border-color:#FFC94D}
#nx{min-width:190px;background:linear-gradient(#FFB74D,#F57C00);border-color:#FFB74D;font-size:24px}
#nx:disabled{opacity:.35;background:#2A1A0B;border-color:#6B4423}
#nx.hint{animation:hb 1.6s ease-in-out infinite}@keyframes hb{50%{transform:scale(1.07)}}
.dots{display:flex;gap:6px}.dots i{width:14px;height:14px;border-radius:50%;background:#5A3A1A}.dots i.on{background:#FFC94D}
</style></head><body><div id="app">
<div class="top"><a class="b" href="index.html">🏠 回 夢想</a><h1>🍞 baker 🆚 🎂 pastry chef</h1><span class="dots" id="dots"></span></div>
<div id="st"></div>
<div class="ctl"><button class="cb" id="pv">⬅ 上一頁</button><button class="cb" id="ps">⏸️ 暫停</button><button class="cb" id="rp">🔁 再 一次</button><button class="cb" id="sl">🐢 慢速</button><button class="cb" id="nx" disabled>▶ 下一頁</button></div>
</div>
<script>
var SC=${JSON.stringify(SC)},SRC=${JSON.stringify(SRC)},QZ=${JSON.stringify(QZ)},DUR=${JSON.stringify(DUR)};
var I=0,TOK=0,AU=new Audio(),PAUSE=0,SLOW=+(localStorage.getItem('bkslow')||0),QI=0;
function $(s){return document.querySelector(s)}
function en(s){return String(s).replace(/_/g,' ')}
function play(k){return new Promise(function(res){var a=AU;a.pause();a.src='bk/'+k+'.mp3';a.playbackRate=SLOW?0.75:1;var done=0,fin=function(){if(done)return;done=1;res()};a.onended=fin;a.onerror=fin;
  var p=a.play();if(p&&p.catch)p.catch(function(){setTimeout(fin,(DUR[k]||1)*1000/(SLOW?.75:1))});setTimeout(fin,((DUR[k]||1)/(SLOW?.75:1))*1000+2500)})}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function waitRun(){return new Promise(function(r){(function c(){if(!PAUSE)r();else setTimeout(c,150)})()})}
function hl(k,t0){var w=[].slice.call(document.querySelectorAll('#st .wd'));if(!w.length)return;var L=w.map(function(x){return x.dataset.e.replace(/[^a-z]/gi,'').length+1}),S=L.reduce(function(a,b){return a+b},0),d=(DUR[k]||1)/(SLOW?.75:1),acc=0,tok=TOK;
  w.forEach(function(x,i){var st=0.12+acc/S*d;acc+=L[i];setTimeout(function(){if(tok!==TOK)return;w.forEach(function(y){y.classList.remove('on')});x.classList.add('on')},st*1000)});setTimeout(function(){if(tok===TOK)w.forEach(function(y){y.classList.remove('on')})},(d+.3)*1000)}
function sen(w){return '<div class="sen en">'+w.map(function(p){return '<span class="wd" data-e="'+p[0]+'"><b>'+en(p[0])+'</b><i>'+(p[1]||'&nbsp;')+'</i></span>'}).join('')+'</div>'}
function art(a){
  if(a==='two')return '<div class="art"><div class="jc j1" data-k="baker"><div class="ic">👩‍🍳🍞</div><b class="en">baker</b><span>麵包師</span></div><div class="jc j2" data-k="pastry_chef" style="animation-delay:.9s"><div class="ic">👨‍🍳🎂</div><b class="en">pastry chef</b><span>糕點師</span></div></div>';
  if(a==='bread')return '<div class="art">'+[['🍞','麵包'],['🥖','長 棍 麵包'],['🥯','貝果'],['🧁','馬芬']].map(function(x,i){return '<div class="lab"><span class="em" style="animation-delay:'+(i*.25)+'s">'+x[0]+'</span>'+x[1]+'</div>'}).join('')+'</div>';
  if(a==='dessert')return '<div class="art">'+[['🎂','蛋糕'],['🥧','派'],['🍪','餅乾'],['🍮','布丁']].map(function(x,i){return '<div class="lab"><span class="em" style="animation-delay:'+(i*.25)+'s">'+x[0]+'</span>'+x[1]+'</div>'}).join('')+'</div><div class="note">pastry chef 做 的 是 <b>餐後 甜點</b>（不一定 用 麵粉 皮）</div>';
  if(a==='oven')return '<div class="art"><div class="lab"><span class="em">👩‍🍳</span>baker</div><span class="em" style="animation-delay:.3s">🔥</span><div class="lab"><span class="em" style="animation-delay:.6s">👨‍🍳</span>pastry chef</div></div><div class="note">兩個 都 會 用 烤箱 烤 東西，有時候 <b>做 的 東西 會 重疊</b>（例：都 會 做 蛋糕）</div>';
  if(a==='bakery')return '<img class="ph" src="ph/pl_bakery_w.jpg" alt="bakery"><div class="note">也 有 在 超市、工廠 做 麵包（美國 勞工 統計局）</div>';
  if(a==='hotel')return '<div class="art">'+[['🏨','飯店'],['🍽️','餐廳'],['☕','咖啡店']].map(function(x,i){return '<div class="lab"><span class="em" style="animation-delay:'+(i*.25)+'s">'+x[0]+'</span>'+x[1]+'</div>'}).join('')+'</div><div class="note">在 大 廚房 裡，負責 甜點 那 一區（有些 也 在 麵包店）</div>';
  if(a==='table')return '<table class="cmp"><tr><th></th><th class="c1">🍞 <span class="en">baker</span><br>麵包師</th><th class="c2">🎂 <span class="en">pastry chef</span><br>糕點師</th></tr>'+
    '<tr><td class="k">主要 做</td><td class="c1">🍞 麵包</td><td class="c2">🎂 甜點</td></tr><tr><td class="k">最 常 在</td><td class="c1">🥖 麵包店</td><td class="c2">🏨 飯店、餐廳 廚房</td></tr><tr><td class="k">一樣 的</td><td colspan="2">🔥 兩個 都 會 烤，有時候 會 重疊</td></tr></table>';
  if(a==='chart')return '<div class="bars"><div class="br"><span class="nm en">🍞 baker</span><span class="tr"><i style="background:linear-gradient(90deg,#FFB74D,#F57C00)" data-w="100"></i></span><span>7</span></div><div class="br"><span class="nm en">🎂 pastry chef</span><span class="tr"><i style="background:linear-gradient(90deg,#F48FB1,#C2185B)" data-w="14"></i></span><span>1</span></div></div><div class="note">美式 英文 的 書（2019）裡，<b>baker</b> 大約 是 <b>pastry chef</b> 的 <b>7 倍</b> ➜ baker 比較 常 看到</div>';
  if(a==='quiz')return '<div id="qz"></div>';
  if(a==='src')return '<div class="src">'+SRC.map(function(s,i){return '<div><b>'+(i+1)+'. '+s[0]+'</b><br>'+s[2]+'<br><a href="'+s[1]+'" target="_blank" rel="noopener">'+s[1]+'</a></div>'}).join('')+'<div>⚠ 兩個 職業 在 真實 世界 會 <b>重疊</b>：baker 也 會 做 蛋糕，pastry chef 也 可能 在 麵包店。上面 是「最 常見」的 樣子。</div></div>';
  return ''}
function qShow(){var q=QZ[QI],z=$('#qz');if(!q){z.innerHTML='<div class="qq">🎉 3 題 都 做 完 了！</div>';unlock();return}
  z.innerHTML='<div class="qq">'+(QI+1)+'／3　'+q.q+'</div><div class="qo">'+q.o.map(function(o,i){return '<button data-i="'+i+'"><b class="en">'+o[0]+'</b><span>'+o[1]+'</span></button>'}).join('')+'</div><div class="fb" id="fb"></div>';
  var lock=0;[].forEach.call(z.querySelectorAll('.qo button'),function(b){b.onclick=function(){if(lock)return;lock=1;var i=+b.dataset.i,ok=i===q.a,B=z.querySelectorAll('.qo button');
    b.classList.add(ok?'ok':'ng');B[q.a].classList.add('ok');$('#fb').textContent=ok?'✔ 答對！':'✖ 正確 答案：'+q.o[q.a][0]+'（'+q.o[q.a][1]+'）';
    var k=q.o[q.a][2];(k?play(k):wait(600)).then(function(){return wait(900)}).then(function(){QI++;qShow()})}})}
function unlock(){var n=$('#nx');n.disabled=false;n.classList.add('hint')}
function show(i){I=Math.max(0,Math.min(SC.length-1,i));TOK++;var tok=TOK,s=SC[I];AU.pause();PAUSE=0;$('#ps').textContent='⏸️ 暫停';$('#ps').classList.remove('on');
  var n=$('#nx');n.disabled=true;n.classList.remove('hint');n.textContent=I===SC.length-1?'🏠 回 夢想':'▶ 下一頁';
  $('#dots').innerHTML=SC.map(function(x,j){return '<i class="'+(j===I?'on':'')+'"></i>'}).join('');
  $('#st').innerHTML='<div class="tt">'+s.t+'</div>'+(s.w?sen(s.w):'')+art(s.art);
  if(s.art==='chart')setTimeout(function(){[].forEach.call(document.querySelectorAll('.bars i'),function(x){x.style.width=x.dataset.w+'%'})},300);
  if(s.art==='quiz'){QI=0;qShow();return}
  var seq=(s.au||[]).slice(),k=0;
  (function step(){if(tok!==TOK)return;if(k>=seq.length){if(s.au)return wait(400).then(function(){if(tok===TOK)unlock()});return wait((s.wait||0)*1000).then(function(){if(tok===TOK)unlock()})}
    waitRun().then(function(){if(tok!==TOK)return;var key=seq[k++];
      [].forEach.call(document.querySelectorAll('.jc'),function(c){c.style.boxShadow=c.dataset.k===key?'0 0 30px #FFC94D':''});
      hl(key);return play(key).then(function(){return wait(350)}).then(step)})})()}
$('#nx').onclick=function(){if(I===SC.length-1){location.href='index.html';return}show(I+1)};
$('#pv').onclick=function(){show(I-1)};
$('#rp').onclick=function(){show(I)};
$('#ps').onclick=function(){PAUSE=!PAUSE;if(PAUSE){AU.pause()}else if(AU.src&&!AU.ended&&AU.currentTime>0){AU.play().catch(function(){})}this.textContent=PAUSE?'▶ 繼續':'⏸️ 暫停';this.classList.toggle('on',!!PAUSE)};
function slDraw(){$('#sl').classList.toggle('on',!!SLOW);$('#sl').textContent=SLOW?'🐢 慢速 開':'🐢 慢速'}
$('#sl').onclick=function(){SLOW=SLOW?0:1;localStorage.setItem('bkslow',SLOW);slDraw();show(I)};
slDraw();show(+(/[?&]p=(\\d+)/.exec(location.search)||[])[1]||0);
window.__BK={show:show,SC:SC,QZ:QZ,cur:function(){return I}};
</script></body></html>`;
fs.writeFileSync(path.join(D, 'baker.html'), html);
console.log('baker.html ok');
