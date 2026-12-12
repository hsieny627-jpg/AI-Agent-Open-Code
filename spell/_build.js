/* spell/_build.js — 2026-12-12 第一百一十次 老師 第 1 點：✏️ 拼字 比賽 練習（三、四年級 各 5 次）
 * 老師 決定：範圍 乙 平均 切（P5～7、P5～9、P5～11、P5～13、P5～15）；一格 兩個 以上 的 字 甲（拆開、任一 個 算對、提示 第一個 字母；其他 題目 不 提示）；
 * 測驗 時 只 呈現 中文、不 播放 英文 發音（語音 只 在 做完 的 📒 錯題 總複習）。
 * 三年級 只 考 單字年級 3；四年級 考 3 和 4。每次 20 題、5 分鐘；先 比 💯 正確率，一樣 再 比 ⚡ 速度（用 的 秒數 少）。
 * 成績 g3gm_spl-1～5／g4gm_spl-1～5：送 伺服器（學生 端 本班 前 10 名），老師看板〔🏅 比賽 練習〕獨立 專區、不 算進 其他 分數（`score/_teacher.js` load 的 XS）。
 * ⚡ 現場任務 set 'spl'（cfg.pk ＝ 第幾 次）：網址 ?live=0班。 用法：node spell/_build.js（語音：node spell/_build.js audio）。量測 node spell/_verify.js */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const D = __dirname, W = require('./_words.js');
const RANGES = [[5, 7], [5, 9], [5, 11], [5, 13], [5, 15]];
const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '_').replace(/^_|_$/g, '');

/* 題目 資料：一個 字 ＝ {e 顯示, a 收 哪些（第一個 字母 分組）, z 中文, p 頁, g 年級, h 提示 第一個 字母} */
const ITEMS = W.filter(w => w[3] === 3 || w[3] === 4).map(w => {
  const alts = w[1].split('/').map(s => s.trim()).filter(Boolean), hint = w[1].indexOf('/') >= 0;
  return { e: alts, z: w[2], p: w[0], g: w[3], h: hint ? 1 : 0 };
});
/* 老師（第一百一十次）：題目 以 有 難度、複雜 的 單字 為主 ➜ 難度 分數 d：字母 數＋兩個 字（＋3）＋難 拼 的 組合（雙 子音 字母、ph gh ck wh wr kn igh tch dge ea ee oo ou ow au aw ew ie ei ai ay oa er ar or ur ir、
   不 發音 的 字尾 e、字 裡 的 y、連字號／撇號 ＋1.5 個）。出題：照 d 由 難 到 易 排（加 一點 隨機），先 拿 難 的；3 個 字母 以內 的 字 字 庫 不夠 才 出。 */
const HARD = /(bb|cc|dd|ff|gg|ll|mm|nn|pp|rr|ss|tt|zz|ph|gh|ck|wh|wr|kn|igh|tch|dge|ea|ee|oo|ou|ow|au|aw|ew|ie|ei|ai|ay|oa|er|ar|or|ur|ir|[^aeiou]e$|[a-z]y[a-z]|[-'])/g;
const diff = e => { const w = e.toLowerCase(); return w.replace(/[^a-z]/g, '').length + (/ /.test(w) ? 3 : 0) + 1.5 * w.split(' ').reduce((n, x) => n + ((x.match(HARD) || []).length), 0); };
ITEMS.forEach(x => { x.d = Math.round(Math.max.apply(null, x.e.map(diff)) * 10) / 10; });
const ALLW = [...new Set(ITEMS.flatMap(x => x.e))];

if (process.argv[2] === 'audio') {   /* 語音：HiFi-Captain 女聲 0.9 倍（只 在 錯題 總複習 用）。每 個 都 Whisper 聽寫 對 了 才 留；聽不對 的 14 個 用 網站 已經 驗證 過 的 錄音，firecracker 用 fire cracker 唸；at 一直 聽不對 ＝ 不放 檔（網頁 用 瀏覽器 美式 語音）*/
  const T = process.env.TTS_MODELS || '/tmp/claude-0/s/831399644048/scratchpad/tts', out = path.join(D, 'au'); fs.mkdirSync(out, { recursive: true });
  const need = ALLW.filter(w => w !== 'at' && !fs.existsSync(path.join(out, slug(w) + '.mp3'))).map(w => [slug(w), w.replace(/^MRT$/, 'M R T'), 0, 0.9]);
  if (need.length) { const f = path.join(out, '_items.json'); fs.writeFileSync(f, JSON.stringify(need)); cp.execFileSync('python3', [path.join(D, '..', 'tools', 'tts_gen.py'), 'hf', '0', f, out], { stdio: 'inherit', env: Object.assign({}, process.env, { TTS_MODELS: T }) }); fs.unlinkSync(f); }
  console.log('語音', ALLW.length, '個，新做', need.length); process.exit(0);
}
const AU = {}; ALLW.forEach(w => { if (fs.existsSync(path.join(D, 'au', slug(w) + '.mp3'))) AU[w] = 'au/' + slug(w) + '.mp3'; });

const SCORE = require('../score/_client.js').home(3, '../', 'home')
  .replace('var SCG=3,', "var SCG=+((/[?&]g=([34])/.exec(location.search)||[])[1]||(/[?&]live=0([34])/.exec(location.search)||[])[1]||3),SCSRC0=/[?&]live=/.test(location.search)?'school':'home',");
if (SCORE.indexOf('SCSRC0') < 0) throw new Error('SCG 換不掉');
const rd = f => fs.readFileSync(path.join(D, '..', f), 'utf8');

const CSS = `
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{background:radial-gradient(circle at 50% 0,#1D2A5C,#0A0F24 70%);color:#F4F7FF;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;min-height:100%;-webkit-user-select:none;user-select:none}
.en{font-family:Andika,"Noto Sans TC",sans-serif}
button{font-family:inherit;cursor:pointer;touch-action:manipulation}
#app{max-width:1100px;margin:0 auto;padding:10px 14px 16px}
.top{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.top h1{margin:0;font-size:clamp(26px,4vh,40px);color:#FFD54A}
.tb{min-height:56px;padding:6px 18px;border-radius:16px;border:2px solid #5B6FA8;background:#18224A;color:#fff;font-size:22px;font-weight:800;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.gsel{display:flex;gap:10px;margin:14px 0}.gsel button{flex:1;min-height:64px;font-size:26px;font-weight:900;border-radius:18px;border:3px solid #4D5E85;background:#141C3C;color:#fff}
.gsel button.on{background:#FFD54A;color:#241A00;border-color:#FFD54A}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px}
.card{border-radius:22px;padding:18px;background:#16214A;border:3px solid #3B4E8A;color:#fff;text-align:left;display:flex;flex-direction:column;gap:6px;min-height:150px}
.card b{font-size:28px;color:#FFE27A}.card span{font-size:21px;color:#C9D6F5}.card em{font-style:normal;font-size:20px;color:#7CF0A8}
.rule{margin:14px 0;padding:14px 18px;border-radius:18px;background:#101736;border:2px dashed #4D5E85;font-size:22px;line-height:1.6}
/* 測驗 */
#qz{display:none;flex-direction:column;align-items:center;gap:clamp(4px,1vh,12px)}#qz.on{display:flex}
.bar{width:100%;display:flex;gap:12px;align-items:center;justify-content:space-between;font-size:26px;font-weight:900}
.tm{padding:6px 16px;border-radius:14px;background:#22305F;min-width:130px;text-align:center}.tm.low{background:#8B1E2D;animation:bl 1s infinite}
@keyframes bl{50%{opacity:.6}}
.prog{flex:1;height:16px;border-radius:9px;background:#22305F;overflow:hidden}.prog i{display:block;height:100%;background:linear-gradient(90deg,#39D98A,#FFD54A);width:0;transition:width .4s}
.zh{font-size:clamp(42px,7.5vh,92px);font-weight:900;text-align:center;line-height:1.2;margin-top:6px}
.pg{font-size:20px;color:#9FB4D8}
.ans{min-height:clamp(80px,11vh,110px);min-width:min(90vw,620px);padding:8px 22px;border-radius:22px;background:#0B1130;border:4px solid #5B6FA8;font-size:clamp(46px,7.5vh,84px);display:flex;align-items:center;justify-content:center;letter-spacing:.06em}
.ans .h{color:#FFD54A}.ans .cur{display:inline-block;width:4px;height:.9em;background:#FFD54A;margin-left:4px;animation:bl 1s infinite}
.ans.ok{border-color:#39D98A;background:#0E3B27}.ans.no{border-color:#FF6B6B;background:#3B0E16}
.hint{font-size:22px;color:#FFD54A;min-height:30px}
.kb{display:flex;flex-direction:column;gap:8px;width:100%;max-width:1000px}.kr{display:flex;gap:7px;justify-content:center}
.kb button{flex:1;max-width:84px;min-height:clamp(58px,7.6vh,72px);border-radius:14px;border:2px solid #4D5E85;background:#1C2856;color:#fff;font:700 34px Andika,sans-serif}
.kb button:active{background:#FFD54A;color:#241A00}.kb .w{max-width:230px;font:900 26px "Noto Sans TC",sans-serif}.kb .go{background:#1F8A55;border-color:#39D98A}.kb .bk{background:#5A2330;border-color:#FF8A8A}
.fb{font-size:30px;font-weight:900;min-height:44px;text-align:center}.fb .r{color:#FF6B6B}.fb .g{color:#7CF0A8}
.cw{font-size:clamp(40px,7vh,64px);letter-spacing:.06em}.cw .d{background:#FFD54A;color:#241A00;border-radius:8px;padding:0 4px}
/* 結果 */
#res{display:none}#res.on{display:block}
.big{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:10px 0}
.big div{min-width:200px;padding:14px 18px;border-radius:20px;background:#16214A;border:3px solid #3B4E8A;text-align:center}
.big b{display:block;font-size:56px;color:#FFD54A}.big span{font-size:22px}
.wl{display:flex;flex-direction:column;gap:12px;margin:14px 0}
.wc{display:grid;grid-template-columns:1fr auto;gap:8px 16px;align-items:center;padding:14px 18px;border-radius:20px;background:#0E3B27;border:3px solid #39D98A}
.wc.now{outline:5px solid #FFD54A}.wc .z{font-size:30px;font-weight:900}.wc .y{font-size:24px;color:#FFB3B3}.wc .y s{color:#FF6B6B}
.wc .c{font-size:44px;color:#fff;grid-column:1/-1}.wc .c i{font-style:normal;color:#FFD54A}
.snd{min-width:64px;min-height:64px;border-radius:50%;border:2px solid #7CF0A8;background:#13532F;color:#fff;font-size:28px}
.lb{margin:14px 0;padding:14px;border-radius:20px;background:#101736;border:3px solid #FFD54A}
.lb h2{margin:0 0 8px;color:#FFD54A;font-size:28px}.lb ol{margin:0;padding-left:0;list-style:none;font-size:24px}
.lb li{display:flex;gap:10px;padding:6px 8px;border-radius:12px}.lb li.me{background:#3B2F00}
.lb .rk{min-width:2.6em;font-weight:900;color:#FFD54A}
.row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:12px 0}
.mega{min-height:72px;padding:8px 30px;border-radius:20px;border:0;background:#FFD54A;color:#241A00;font-size:28px;font-weight:900}
.mega:disabled{opacity:.4}
#ov{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(8,10,30,.95);text-align:center;padding:20px}#ov.on{display:flex}
#ov .b{max-width:900px;font-size:clamp(22px,3.2vh,32px);line-height:1.6}#ov .i{font-size:clamp(80px,14vh,140px)}#ov h2{font-size:clamp(34px,5vh,56px);color:#FFD54A;margin:8px 0}
body.live .top a.tb,body.live #scbar{display:none!important}
`;

const JS = `
var ITEMS=${JSON.stringify(ITEMS)},RANGES=${JSON.stringify(RANGES)},AU=${JSON.stringify(AU)};
var NQ=20,DUR=300000,LIVE=/[?&]live=(\\d{4})/.exec(location.search),G=SCG,TN=+((/[?&]t=([1-5])/.exec(location.search)||[])[1]||0),Q=null,TM=null;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function nz(s){return String(s).toLowerCase().replace(/[^a-z]/g,'')}
function gName(g){return g===3?'三年級':'四年級'}
function tName(g,t){var r=RANGES[t-1];return gName(g)+' 拼字 比賽 P'+r[0]+'～'+r[1]}
function setOf(g,t){return 'g'+g+'gm_spl-'+t}
function pool(g,t){var r=RANGES[t-1];return ITEMS.filter(function(x){return x.p>=r[0]&&x.p<=r[1]&&(g===4?x.g<=4:x.g===3)})}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* 出題：第 1 次 全部 從 P5～7；第 2 次 起 12 題 從 新 的 頁、8 題 從 前面 的 頁（從 第 5 頁 開始 複習）；同 一個 英文 字 不 出 兩次 */
function make(g,t){var r=RANGES[t-1],prev=t>1?RANGES[t-2][1]:0,P=pool(g,t),hd=function(a){a.forEach(function(x){x.k=x.d+Math.random()*3});return a.sort(function(a,b){return b.k-a.k})},nw=hd(P.filter(function(x){return x.p>prev})),old=hd(P.filter(function(x){return x.p<=prev})),
  want=t>1?Math.min(12,nw.length):NQ,L=[],used={};
  function take(src,n){for(var i=0;i<src.length&&n>0;i++){var it=src[i],e=it.e[Math.floor(Math.random()*it.e.length)],k=nz(e);if(used[k])continue;used[k]=1;
    var acc=it.h?it.e.filter(function(x){return x.charAt(0).toLowerCase()===e.charAt(0).toLowerCase()}):it.e;L.push({e:e,acc:acc,z:it.z,p:it.p,h:it.h?e.charAt(0):''});n--}}
  take(nw,want);take(old,NQ-L.length);take(nw.slice(),NQ-L.length);return shuf(L)}   /* 先 拿 難 的（d 大）*/
function hist(){try{return JSON.parse(localStorage.getItem('spl_h')||'{}')}catch(e){return{}}}
function lobby(){document.body.classList.remove('live');var H=hist();
  $('#app').innerHTML='<div class="top"><h1>✏️ 拼字 比賽 練習</h1><span><a class="tb" href="../'+(G===3?'g3':'g4')+'-review/index.html">🏠 回 在家 複習</a> <a class="tb" href="../index.html">🏠 總首頁</a></span></div>'+
  '<div class="gsel"><button data-g="3" class="'+(G===3?'on':'')+'">三年級</button><button data-g="4" class="'+(G===4?'on':'')+'">四年級</button></div>'+
  '<div class="rule">💪 題目 以 <b>比較 難、比較 長</b> 的 字 為主｜👀 看 <b>中文</b> ➜ ⌨️ 拼出 <b>英文 單字</b>（沒有 聲音）｜📝 每次 <b>20 題</b>｜⏱ <b>5 分鐘</b><br>🏆 先 比 <b>💯 正確率</b>，一樣 再 比 <b>⚡ 速度</b>｜'+(G===3?'只 考 練功集 <b>3 年級</b> 的 字':'考 練功集 <b>3 和 4 年級</b> 的 字')+'｜<span style="color:#FFD54A">A</span> 黃色 字母 ＝ 提示（一格 有 兩個 以上 的 字 才 有）</div>'+
  '<div class="cards">'+RANGES.map(function(r,i){var h=H[setOf(G,i+1)];return '<button class="card" data-t="'+(i+1)+'"><b>📝 第 '+(i+1)+' 次　P'+r[0]+'～'+r[1]+'</b><span>'+tName(G,i+1)+'</span><span>'+(i?'🔁 從 第 5 頁 開始 複習（新 的 頁 12 題＋前面 8 題）':'第 5～7 頁')+'｜字 庫 '+pool(G,i+1).length+' 個</span>'+(h?'<em>✅ 練過 '+h.n+' 次｜最好 💯 '+h.best+'%</em>':'<em style="color:#9FB4D8">還 沒 練過</em>')+'</button>'}).join('')+'</div>';
  if(typeof scBar==='function')scBar()}
function intro(){var r=RANGES[TN-1];ov('✏️','📝 '+tName(G,TN),'<p>👀 看 中文 ➜ ⌨️ 用 下面 的 鍵盤 拼出 英文（<b>沒有 聲音</b>）<br>20 題｜⏱ 5 分鐘｜💯 正確率 ➜ ⚡ 速度</p><button class="mega" id="go">▶ 開始</button>');$('#go').onclick=function(){count(start)}}
function ov(i,t,x){$('#ov').innerHTML='<div class="b"><div class="i">'+i+'</div><h2>'+t+'</h2>'+(x||'')+'</div>';$('#ov').classList.add('on')}
function ovx(){$('#ov').classList.remove('on')}
function count(cb){var n=3;(function s(){if(n<1){ovx();cb();return}ov(n===3?'3️⃣':n===2?'2️⃣':'1️⃣','準備…');n--;setTimeout(s,700)})()}
function start(end0){Q={L:make(G,TN),i:0,res:[],t0:Date.now(),end:end0||Date.now()+DUR,typ:'',qt:Date.now(),done:0,sent:0};
  $('#app').innerHTML='<div id="qz" class="on"><div class="bar"><span>'+(LIVE?'⚡ ':'')+esc(tName(G,TN))+'</span><span class="tm" id="tm"></span></div><div class="bar"><span id="qn"></span><div class="prog"><i id="pb"></i></div><span id="okn"></span></div>'+
  '<div class="zh" id="zh"></div><div class="pg" id="pg"></div><div class="ans en" id="ans"></div><div class="hint" id="hint"></div><div class="fb" id="fb"></div><div class="kb" id="kb"></div></div><div id="res"></div>';
  var R=['qwertyuiop','asdfghjkl','zxcvbnm'];$('#kb').innerHTML=R.map(function(r,i){return '<div class="kr">'+(i===2?'<button class="w bk" data-k="bk">⌫ 刪除</button>':'')+r.split('').map(function(c){return '<button data-k="'+c+'">'+c+'</button>'}).join('')+(i===2?'<button class="w go" data-k="ok">✔ 送出</button>':'')+'</div>'}).join('')+'<div class="kr"><button class="w" data-k=" " style="max-width:420px">空格</button></div>';
  clearInterval(TM);TM=setInterval(tick,250);show();pub()}
function tick(){if(!Q||Q.done)return;var left=Math.max(0,Q.end-Date.now()),s=Math.ceil(left/1000);$('#tm').textContent='⏱ '+Math.floor(s/60)+':'+('0'+s%60).slice(-2);$('#tm').classList.toggle('low',s<=30);if(left<=0)finish('time')}
function show(){var q=Q.L[Q.i];Q.typ=q.h?q.h.toLowerCase():'';Q.lock=0;Q.qt=Date.now();$('#zh').textContent=q.z;$('#pg').textContent='（練功集 第 '+q.p+' 頁）';$('#qn').textContent='第 '+(Q.i+1)+'／'+NQ+' 題';
  $('#pb').style.width=(Q.i/NQ*100)+'%';$('#okn').textContent='✔ '+Q.res.filter(function(r){return r[0]}).length;$('#hint').innerHTML=q.h?'💡 提示：第一個 字母 是 <b class="en">'+esc(q.h)+'</b>':'';$('#fb').innerHTML='';$('#ans').className='ans en';paint()}
function paint(){var q=Q.L[Q.i],t=Q.typ,h=q.h?1:0;$('#ans').innerHTML=(h?'<span class="h">'+esc(t.charAt(0))+'</span>':'')+esc(t.slice(h)).replace(/ /g,'&nbsp;')+'<span class="cur"></span>'}
function key(k){if(!Q||Q.done||Q.lock)return;var q=Q.L[Q.i],min=q.h?1:0;if(k==='bk'){if(Q.typ.length>min)Q.typ=Q.typ.slice(0,-1)}else if(k==='ok'){if(Q.typ.length>min)submit();return}else if(Q.typ.length<28)Q.typ+=k;paint()}
function diff(a,b){var o='',A=nz(a);for(var i=0,j=0;i<b.length;i++){var c=b.charAt(i);if(!/[a-z]/i.test(c)){o+=esc(c);continue}o+=(A.charAt(j)===c.toLowerCase()?esc(c):'<span class="d">'+esc(c)+'</span>');j++}return o}
function submit(){var q=Q.L[Q.i],t=Q.typ,ok=q.acc.some(function(a){return nz(a)===nz(t)}),sec=Math.round((Date.now()-Q.qt)/100)/10,sp=ok?Math.max(0,Math.min(1,1-(sec-3)/17)):0;
  Q.res.push([ok?1:0,0,Math.min(60,sec),0,Math.round(sp*1000)/1000,Q.i]);q.you=t;q.ok=ok;q.sec=sec;Q.lock=1;
  if(ok){$('#ans').className='ans en ok';$('#fb').innerHTML='<span class="g">✔ 答對！</span> <span class="en">'+esc(q.e)+'</span>'}
  else{$('#ans').className='ans en no';$('#fb').innerHTML='<span class="r">✖ 正確：</span><span class="cw en">'+diff(t,q.e)+'</span>'}
  pub();setTimeout(next,ok?600:1800)}
function next(){if(!Q||Q.done)return;Q.i++;if(Q.i>=NQ){finish('all');return}show()}
function score(){var n=Q.res.length,ok=Q.res.filter(function(r){return r[0]}).length,used=Math.min(DUR,Date.now()-Q.t0),acc=Math.round(ok/NQ*1000)/10,sp=0;Q.res.forEach(function(r){if(r[0])sp+=r[4]});return {n:n,ok:ok,acc:acc,sec:Math.round(used/1000),gp:ok*100+Math.round(sp*100)}}
function pub(){if(!LIVE||!LP.t)return;var D=LDBX();if(!D||!scMe())return;var s=score(),o={n:s.n,ok:s.ok,s:s.acc,g:'spl',gp:s.gp,r:1,rh:[]};
  if(typeof XLV!=='undefined'&&D===window.LDB)XLV.prog(LP.room,LP.t,scMe(),o);else D.set('rooms/'+LP.room+'/crp/'+scMe(),Object.assign(o,{t:LP.t}))}
function scMe(){return typeof SCID!=='undefined'&&SCID?String(SCID):''}
function send(){if(Q.sent||!Q.res.length)return;Q.sent=1;var s=score(),H=hist(),k=setOf(G,TN),h=H[k]||{n:0,best:0};h.n++;h.best=Math.max(h.best,s.acc);H[k]=h;try{localStorage.setItem('spl_h',JSON.stringify(H))}catch(e){}
  if(!scMe()||typeof scQAdd!=='function'||(typeof scLive==='function'&&!scLive()))return null;
  /* 時間 到 沒 答到 的 題 ＝ 錯（正確率 的 分母 一律 20）*/
  var qs=Q.res.slice();for(var i=qs.length;i<NQ;i++)qs.push([0,-1,0,0,0,i]);
  scQAdd({id:scMe(),set:k,name:'✏️ '+tName(G,TN),m:'g',part:0,qs:qs,raw:s.gp,fix:0,mp:0,mw:0,sec:s.sec,src:SCSRC0,dev:window.SCDEV,u:scMe()+'sp'+TN+Date.now().toString(36),t:Date.now()});
  return typeof scFlush==='function'?scFlush():null}
function finish(why){if(Q.done)return;Q.done=1;clearInterval(TM);pub();var s=score(),pr=send();if(LIVE)LP.over=1;
  var W=Q.L.filter(function(q){return q.ok===false}),NA=Q.L.slice(Q.res.length);
  $('#qz').classList.remove('on');var r=$('#res');r.className='on';
  r.innerHTML='<div class="top"><h1>'+(why==='time'?'⏰ 時間 到！':'🎉 完成！')+'</h1></div><div class="big"><div><b>'+s.acc+'%</b><span>💯 正確率（答對 '+s.ok+'／'+NQ+'）</span></div><div><b>'+Math.floor(s.sec/60)+':'+('0'+s.sec%60).slice(-2)+'</b><span>⏱ 用了 多久</span></div><div><b>'+s.gp+'</b><span>⚡ 速度 積分</span></div></div>'+
  (W.length||NA.length?'<h2 style="color:#7CF0A8;font-size:28px">📒 錯題 總複習（聽完 才 能 往下）</h2><div class="wl" id="wl">'+W.concat(NA).map(function(q,i){return '<div class="wc" data-i="'+i+'"><div><div class="z">'+esc(q.z)+'</div><div class="y">'+(q.you!=null?'你 拼：<s class="en">'+esc(q.you)+'</s>':'⏰ 還 沒 答到')+'</div></div><button class="snd" data-w="'+esc(q.e)+'">🔊</button><div class="c en">'+esc(q.e).split('').map(function(c){return '<i>'+c+'</i>'}).join('').replace(/<i>([^<])<\\/i>/g,'$1')+'</div></div>'}).join('')+'</div>':'<p style="font-size:28px;text-align:center">🌟 全部 答對！</p>')+
  '<div class="lb" id="lb">'+(LIVE?'<h2>🏆 排行榜</h2><p style="font-size:24px">👀 抬頭 看 大螢幕：老師 公布 排行榜，決定 要不要 頒獎 典禮</p>':'<h2>🏆 本班 前 10 名（'+esc(tName(G,TN))+'）</h2><p style="font-size:22px">⏳ 讀取 中…</p>')+'</div>'+
  '<div class="row" id="endb">'+(LIVE?'':'<button class="mega" id="again" disabled>🔁 再 練 一次</button><button class="mega" id="back" disabled style="background:#7C9CFF">⬅ 選 別的 次</button>')+'</div>';
  review(W.concat(NA));
  if(!LIVE){Promise.resolve(pr).then(function(v){lb(v)},function(){lb(null)})}}
function lb(v){var b=$('#lb');if(!b)return;var t=v&&v.gtop;if(!t||!t.list||!t.list.length){b.innerHTML='<h2>🏆 本班 前 10 名</h2><p style="font-size:22px">'+(scMe()?'📶 等一下 再 看（成績 已經 存 在 這台 平板，有 網路 會 自己 補送）':'🔑 先 登入，才 有 本班 排行榜')+'</p>';return}
  b.innerHTML='<h2>🏆 本班 前 10 名（'+esc(tName(G,TN))+'）</h2><ol>'+t.list.map(function(x){return '<li class="'+(x.id===scMe()?'me':'')+'"><span class="rk">第 '+x.rk+'</span><span>'+esc(String(x.id).slice(3))+' 號</span><span>💯 '+x.acc+'%</span><span>⚡ '+x.s+'</span></li>'}).join('')+'</ol>'+(t.rk?'':'<p style="font-size:22px">你 這次 還 沒 進 前 10 名，再 練 一次 就 有 機會！</p>')}
function playA(w,cb){var u=AU[w],done=0,fin=function(){if(!done){done=1;cb&&cb()}};if(!u){try{var su=new SpeechSynthesisUtterance(w);su.lang='en-US';su.rate=.85;su.onend=fin;su.onerror=fin;speechSynthesis.cancel();speechSynthesis.speak(su);setTimeout(fin,3000)}catch(e){fin()}return}try{var a=new Audio(u);a.onended=fin;a.onerror=fin;var p=a.play();if(p&&p.catch)p.catch(fin);setTimeout(fin,4000)}catch(e){fin()}}
function sayZh(t,cb){var done=0,fin=function(){if(!done){done=1;cb&&cb()}};try{var u=new SpeechSynthesisUtterance(t.replace(/[（）()；／]/g,' '));u.lang='zh-TW';u.rate=.95;u.onend=fin;u.onerror=fin;speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(fin,3500)}catch(e){fin()}}
/* 📒 錯題 總複習：一張 一張 自動 唸（英文 ➜ 中文 ➜ 英文），全部 唸完 才 解鎖〔再 練〕（🔒 永久原則 9）*/
function review(L){var i=0,cards=document.querySelectorAll('.wc');function unlock(){['#again','#back'].forEach(function(s){var b=$(s);if(b)b.disabled=false})}
  if(!L.length){unlock();return}(function one(){if(i>=L.length){[].forEach.call(cards,function(c){c.classList.remove('now')});unlock();return}var c=cards[i],w=L[i].e;[].forEach.call(cards,function(x){x.classList.remove('now')});c.classList.add('now');c.scrollIntoView({block:'center',behavior:'smooth'});
    playA(w,function(){setTimeout(function(){sayZh(L[i].z,function(){setTimeout(function(){playA(w,function(){i++;setTimeout(one,500)})},250)})},250)})})()}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.g){G=+b.dataset.g;history.replaceState(null,'','?g='+G);lobby();return}
  if(b.dataset.t&&b.classList.contains('card')){TN=+b.dataset.t;history.replaceState(null,'','?g='+G+'&t='+TN);scGateX(intro);return}
  if(b.dataset.k){key(b.dataset.k);return}
  if(b.dataset.w){playA(b.dataset.w);return}
  if(b.id==='again'){count(function(){start()});return}if(b.id==='back'){history.replaceState(null,'','?g='+G);lobby();return}});
document.addEventListener('keydown',function(e){if(!Q||Q.done)return;var k=e.key;if(/^[a-zA-Z]$/.test(k))key(k.toLowerCase());else if(k==='Backspace'){e.preventDefault();key('bk')}else if(k==='Enter')key('ok');else if(k===' '){e.preventDefault();key(' ')}else if(k==='-'||k==="'")key(' ')});
function scGateX(fn){if(typeof scGate==='function')scGate(function(){if(typeof SCH!=='undefined'&&SCH.close)SCH.close();if(typeof scBar==='function')scBar();fn()});else fn()}
/* ⚡ 現場任務（set 'spl'、cfg.pk ＝ 第幾 次、cfg.d ＝ 限時）*/
var LP={room:LIVE?LIVE[1]:'',t:0,over:0};function LDBX(){return window.__SPLIVE||(typeof LDB!=='undefined'&&LDB.on&&LDB.on()?LDB:null)}
window.xForce=function(){if(!Q||Q.done||!LP.t)return false;finish('time');return true};
function lvOn(v){if(typeof XLV!=='undefined')try{XLV.cfg(v)}catch(e){}
  if(!v||!v.on||v.set!=='spl'||Date.now()-(+v.t||0)>4*36e5){if(LP.t&&Q&&!Q.done){finish('time');ov('✅','老師 結束 了，謝謝！','<p>👀 抬頭 看 大螢幕</p><a class="tb" href="../live/index.html">⬅ 回 現場任務</a>')}else if(!LP.t)ov('⏳','等 老師 開始〔✏️ 拼字 比賽〕…');return}
  if(v.t!==LP.t){LP.t=v.t;LP.over=0;TN=Math.max(1,Math.min(5,+v.pk||1));var end=(+v.t||Date.now())+(+v.d||DUR);ovx();count(function(){start(Math.min(end,Date.now()+DUR+60000))})}}
function boot(){if(!LIVE){lobby();if(TN)scGateX(intro);return}
  document.body.classList.add('live','crm');G=+LIVE[1].charAt(1)===3?3:4;
  var go=function(){var D=LDBX();if(!D){ov('📶','現場任務 還沒 開');return}ov('⏳','等 老師 開始〔✏️ 拼字 比賽〕…');D.poll('rooms/'+LP.room+'/cr',900,lvOn)};
  setTimeout(function(){if(typeof SCON!=='undefined'&&SCON&&!scMe()&&typeof scLogin==='function'&&!window.__SPNOLOGIN){scLogin(function(){SCH.close();if(typeof scBar==='function')scBar();go()});return}go()},0)}
window.__SPL={make:make,pool:pool,ITEMS:ITEMS,Q:function(){return Q},key:key,finish:finish,lvOn:lvOn,LP:LP,score:score};
boot();
`;

const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>✏️ 拼字 比賽 練習</title><link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>
${SCORE}
<script src="../live/fb.js"></script><script>${rd('live/_db.js')}</script><script>${rd('live/_xlive_rt.js')}</script>
<div id="app"></div><div id="ov"></div>
<script>${JS}</script></body></html>`;
fs.writeFileSync(path.join(D, 'index.html'), html);
/* 檢查：每一次 的 字 庫 ≧ 20 個 不同 的 字 */
const vm = require('vm');
[3, 4].forEach(g => RANGES.forEach((r, i) => { const n = ITEMS.filter(x => x.p >= r[0] && x.p <= r[1] && (g === 4 ? x.g <= 4 : x.g === 3)).length; if (n < 20) throw new Error(g + ' 年級 第 ' + (i + 1) + ' 次 字 不夠：' + n); }));
console.log('spell/index.html ok：字', ITEMS.length, '個、語音', Object.keys(AU).length, '／', ALLW.length);
