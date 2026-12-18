/* dream/_how_build.js — 2026-12-17 第一百二十四次：🎬 看懂 短文（dream/how.html，照 review2/how.html 的 做法）。由 dream/_build.js 呼叫。
 * 三句 一句 一句：🔊 唸 到 哪 亮 到 哪（英文 正下方 中文）➜ 💡 一個 重點 ➜ 👆 換 你 選（每 句 最多 6 個，英文＋正下方 中文）➜ 📝 整篇 三行。
 * 選 的 字 存 localStorage drpre（3 小時 內 寫 短文 先 幫 他 選好）；看完 ＝ drhow_seen。聲音 只 用 dream/audio/aud.js（不 做 新 語音）。量測 不 等 聲音 ＝ window.__DRFAST。
 * 網址：how.html?g=4（三年級 ?g=3）；&back=1 ＝ 從 寫 短文 來 的（看完 直接 回 寫 短文）。跟 寫 短文 同 一把 鎖（_gate.js）。 */
const fs = require('fs'), path = require('path');
const W = require('./_write_build.js'), D = require('./_dream.js');
const PICKJ = ['baseball player', 'doctor', 'singer', 'teacher', 'cook', 'YouTuber'].filter(en => D.JOBS.some(j => j.en === en));
if (PICKJ.length < 5) throw new Error('看懂 短文：職業 選項 不夠');
const CSS = `
.hw{max-width:1100px;margin:0 auto;padding:10px 16px 40px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
.dots{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.dots b{background:#2A3A6E;color:#B8C6F0;border-radius:30px;padding:6px 16px;font-size:21px}.dots b.on{background:#FFD24A;color:#3A2600}.dots b.ok{background:#39D98A;color:#08301A}
.hq{font-size:clamp(28px,4.4vh,44px);font-weight:900;color:#FFE38A;line-height:1.3}.hq small{display:block;font-size:.6em;color:#CFE0FF;font-weight:800}
.tip{background:#FFF8E1;color:#2A1A00;border-radius:22px;padding:12px 22px;font-size:clamp(23px,3.4vh,32px);font-weight:900;line-height:1.45;border:4px solid #FFD54A;animation:tin .5s both;max-width:100%}.tip b{color:#D84315}@keyframes tin{from{opacity:0;transform:translateY(20px)}}
.ops{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%}@media(max-width:700px){.ops{grid-template-columns:repeat(2,1fr)}}
.ops .card{min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center}.ops .card img{aspect-ratio:16/9}.ops .card .flg{width:96px;height:64px;margin:8px auto 0}.ops .card b{font-size:26px}
.ops.nm .card{min-height:84px}.oth{width:100%}
.lines3{display:flex;flex-direction:column;gap:8px;width:100%}.lines3 .tgt{margin:0}.lines3 .tgt.cur{box-shadow:0 0 0 5px #FF9800}
.hw .tgt{width:100%}
`;
const BODY = `
<div class="top"><a id="home" href="index.html">⬅ 回 大廳</a><h1>🎬 看懂 短文</h1><span class="mdc" id="mdc"></span></div>
<div class="why" id="why"></div><div class="hw" id="hw"></div>`;
const JS = W.COMMON + String.raw`
var TCH=window.DRG?DRG.tch():true,BK=/[?&]back=1/.test(location.search),FAST=!!window.__DRFAST;
var PJ=` + JSON.stringify(PICKJ) + String.raw`.map(function(en){for(var i=0;i<DR.jobs.length;i++)if(DR.jobs[i].en===en)return DR.jobs[i]});
var EX={nm:'Ken',j:PJ[0],p:PJ[0].pl[0],c:DR.C[0]},MY={nm:'',j:null,p:null,c:null},SI=0;
function lobby(){return (G===3?'g3/index.html':'index.html')+'?m=1'}
function why(a,b){$('#why').innerHTML='<div><b>🎯 重點</b>'+a+'</div><div><b>➡ 下一步</b>'+b+'</div>'}
function durOf(t){var A=window.L3AUD||{},m=A[akey(t)];if(m)return m[1]||1.5;var sp=/^(.*) (in [A-Z][A-Za-z ]+\.)$/.exec(String(t));if(sp&&A[akey(sp[1])]&&A[akey(sp[2])])return (A[akey(sp[1])][1]||1.5)+(A[akey(sp[2])][1]||.8);return 0}
function sayHi(n,C,box,done){var cs=box?box.querySelectorAll('.ch'):[],t=sent(n,C),d=durOf(t)*1000,tot=0,tm=[];[].forEach.call(cs,function(c){tot+=c.querySelector('.e').textContent.length+1});
  var acc=0;[].forEach.call(cs,function(c){var at=d&&tot?acc/tot*d:0;acc+=c.querySelector('.e').textContent.length+1;tm.push(setTimeout(function(){[].forEach.call(cs,function(x){x.classList.remove('hi')});c.classList.add('hi')},FAST?0:at))});
  var fin=0,end=function(){if(fin)return;fin=1;tm.forEach(clearTimeout);[].forEach.call(cs,function(x){x.classList.remove('hi')});if(done)done()};
  if(FAST||!d){setTimeout(end,FAST?30:900);return}say(t,end);setTimeout(end,d+4000)}
var Q=['第 1 句：我 是 誰？','第 2 句：我 想要 當 什麼？','第 3 句：我 想要 在 哪裡 做 什麼？'];
var TIP=['💡 <b>I’m</b> ＝ I am ＝「我 是」。<br>名字 的 第一個 字母 要 <b>大寫</b>。','💡 <b>want to be</b> ＝「想要 當」。<br>a e i o u 的 聲音 開頭 ➜ <b>an</b>（an artist）。','💡 <b>want to</b> ＋ 做 什麼 ＋ 在 哪裡 ＋ <b>in</b> 國家。<br>英文 先 說 小 地方，再 說 國家。'];
function dots(){return '<div class="dots">'+['① 我 是 誰','② 夢想 職業','③ 在 哪裡 做','📝 整篇'].map(function(x,i){return '<b class="'+(i===SI?'on':i<SI?'ok':'')+'">'+(i<SI?'✔ ':'')+x+'</b>'}).join('')+'</div>'}
function big(id,tx){return '<button class="bigb" id="'+id+'"><span class="hf">👉</span>'+tx+'</button>'}
/* A：例句（唸 到 哪 亮 到 哪）➜ 💡 重點 ➜〔👆 換 你 選〕*/
function stA(){var n=SI;why('聽 例句，看 每 個 英文 字 下面 的 中文','👆 換 你 選 自己 的');
  $('#hw').innerHTML=dots()+'<div class="hq">'+Q[n]+'<small>🔊 先 聽 例句</small></div><div class="tgt" id="ex">'+chHTML(n,EX)+'</div><div id="tp"></div><div id="nx"></div>';
  setTimeout(function(){sayHi(n,EX,$('#ex'),function(){if(SI!==n||!$('#tp'))return;$('#tp').innerHTML='<div class="tip">'+TIP[n]+'</div>';
    setTimeout(function(){if(SI!==n||!$('#nx'))return;$('#nx').innerHTML=big('goB','👆 換 你 選 ▶')+'<div style="height:10px"></div><button class="secb" id="reA">🔊 再 聽 一次</button>';$('#goB').onclick=function(){hush();stB(0)};$('#reA').onclick=function(){sayHi(n,EX,$('#ex'))}},FAST?0:900)})},FAST?0:400)}
function cur(){return {nm:MY.nm,j:MY.j,p:MY.p,c:MY.c}}
/* B：換 你 選（選 了 ➜ 你 的 句子 ➜ 唸 ➜〔下一句〕）*/
function stB(k){var n=SI,h='',ask='',cls='ops';why('點 一個（英文 下面 有 中文）','聽 你 的 句子');
  if(n===0){ask='👆 你 叫 什麼 名字？<small>點 一個；有 自己 的 英文 名字 ＝ 點 最 下面</small>';cls='ops nm';
    h=DR.NB.slice(0,3).concat(DR.NG.slice(0,3)).map(function(x){return '<button class="card" data-v="'+x+'"><b class="en">'+x+'</b><i>'+(DR.NB.indexOf(x)>=0?'👦 男生':'👧 女生')+' 名字</i></button>'}).join('')}
  else if(n===1){ask='👆 你 的 夢想 職業 是 什麼？<small>點 一個；等一下 寫 的 時候 還 有 全部 '+DR.jobs.length+' 個</small>';
    h=PJ.map(function(j,i){return '<button class="card" data-v="'+i+'"><img src="ph/'+j.ph[0]+'_w.jpg" alt=""><b class="en">'+esc(j.en)+'</b><i>'+esc(j.zh)+'</i></button>'}).join('')}
  else if(k===0){var J=MY.j||EX.j;ask='👆 你 想要 在 哪裡 '+esc(J.actz)+'？';h=J.pl.slice(0,6).map(function(p,i){return '<button class="card" data-v="'+i+'">'+(p[3]?'<img src="ph/'+p[3]+'_w.jpg" alt="">':'')+'<b class="en">'+esc(p[0])+'</b><i>'+esc(p[1])+'</i></button>'}).join('')}
  else{ask='👆 在 哪 一國？';h=DR.C.map(function(c,i){return '<button class="card" data-v="'+i+'">'+c[2]+'<b class="en">in '+esc(c[0])+'</b><i>在 '+esc(c[1])+'</i></button>'}).join('')}
  $('#hw').innerHTML=dots()+'<div class="hq">'+ask+'</div><div class="'+cls+'" id="ops">'+h+'</div>'+(n<2?'<button class="secb oth" id="oth">'+(n===0?'✏️ 我 有 自己 的 英文 名字（等一下 自己 打）':'🔎 我 想 當 別 的（等一下 看 全部 職業）')+'</button>':'');
  [].forEach.call(document.querySelectorAll('#ops .card'),function(b){b.onclick=function(){var v=b.getAttribute('data-v');
    if(n===0)MY.nm=v;else if(n===1){MY.j=PJ[+v];MY.p=null;MY.c=null}else if(k===0){MY.p=(MY.j||EX.j).pl[+v];if(!(MY.j||EX.j).nc){stB(1);return}}else MY.c=DR.C[+v];stC()}});
  if($('#oth'))$('#oth').onclick=function(){if(n===0)MY.nm='';else{MY.j=null;MY.p=null;MY.c=null}stC()}}
function mix(){var C=cur();if(SI===2&&!C.j){C.j=EX.j;C.p=MY.p||EX.p;C.c=MY.c||EX.c}return C}
function stC(){var n=SI,C=mix(),own=n===0?!!MY.nm:n===1?!!MY.j:true;save();why('聽 你 的 句子，跟著 唸 一次',n<2?'下 一句':'📝 看 整篇');
  $('#hw').innerHTML=dots()+'<div class="hq">'+(own?'🎉 你 的 第 '+(n+1)+' 句':'👌 等一下 再 選，先 看 下 一句')+'</div><div class="tgt" id="ex">'+chHTML(n,C)+'</div><div class="tip" style="animation:none">'+esc(zh(n,{nm:C.nm||'＿＿',j:C.j||EX.j,p:C.p||EX.p,c:C.c||EX.c}))+'</div>'+big('goN',n<2?'➡ 下 一句':'📝 看 整篇 ▶')+'<button class="secb" id="reB">⬅ 重新 選</button>';
  $('#goN').onclick=function(){hush();SI++;if(SI<3)stA();else stD()};$('#reB').onclick=function(){hush();stB(0)};if(own&&(n!==0||durOf(s1(MY.nm))))setTimeout(function(){sayHi(n,C,$('#ex'))},FAST?0:300)}
function save(){try{localStorage.setItem('drpre',JSON.stringify({t:Date.now(),g:G,nm:MY.nm,j:MY.j?MY.j.en:'',p:MY.j&&MY.p?MY.j.pl.indexOf(MY.p):-1,c:MY.j&&MY.c?MY.c[0]:''}))}catch(e){}}
/* D：整篇 三行 */
function stD(){SI=3;try{localStorage.setItem('drhow_seen','1')}catch(e){}save();var C=mix();if(!C.j){C.j=null}why('三句 連 起來 ＝ 我 的 夢想 短文','✍️ 寫 我 的 短文（打字＋🎤 錄音）');
  $('#hw').innerHTML=dots()+'<div class="hq">📝 這 就是 你 的 夢想 短文！<small>等一下：自己 打字 ➜ 🎤 錄音 ➜ 🎬 夢想 電影</small></div><div class="lines3">'+[0,1,2].map(function(n){return '<div class="tgt" id="l'+n+'">'+chHTML(n,C)+'</div>'}).join('')+'</div>'+big('goW','✍️ 現在 去 寫 ▶')+'<button class="secb" id="reD">🔁 從 第 1 句 再 看 一次</button>';
  $('#goW').onclick=function(){hush();location.href='write.html?g='+G};$('#reD').onclick=function(){hush();SI=0;stA()};
  var n=0;(function nx(){if(SI!==3||n>2)return;var e=$('#l'+n);if(!e)return;[].forEach.call(document.querySelectorAll('.lines3 .tgt'),function(x){x.classList.remove('cur')});e.classList.add('cur');var k=n;n++;
    var CC={nm:C.nm,j:C.j,p:C.p,c:C.c};if((k===0&&!durOf(s1(C.nm||'')))||(k>0&&!C.j)){setTimeout(nx,FAST?0:600);return}sayHi(k,CC,e,function(){setTimeout(nx,FAST?0:350)})})()}
var h=$('#home');if(!TCH){h.href=lobby();h.textContent='🗺 回 地圖'}else if(G===3)h.href='g3/index.html';
$('#mdc').textContent=window.DRMODE===2?'👥 兩人 一台 平板：一起 看':'🙋 一人 一台 平板';
window.DRH={go:function(i){SI=i;if(i<3)stA();else stD()},MY:MY,stB:stB};
stA();
`;
fs.writeFileSync(path.join(__dirname, 'how.html'), W.page('🎬 看懂 短文｜我 的 夢想', BODY, JS, CSS).replace('</head>', () => W.HEADX + '</head>'));
console.log('how.html ok');
