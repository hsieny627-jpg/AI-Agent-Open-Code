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
ITEMS.forEach((x, i) => { x.n = i; });   /* 2026-12-17 第一百二十二次：n ＝ 字 的 號碼（老師看板 看 得 出 錯 哪 個 字；_words.js 只 能 往 後 加，不 能 插 中間）*/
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
#app{max-width:1100px;margin:0 auto;padding:10px 14px 16px}body:has(#padw) #app{max-width:none}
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
/* 2026-12-13 第一百一十三次 Q4 甲（錯題 分析 樣品）：字 少、圖 多 ＝ 你 拼 的 ↕ 正確 的，一個 字母 對 一個 字母；對 ＝ 綠、錯 ＝ 紅、少 了 ＝ 空 格 □ */
.mine{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:22px;color:#FFB3B3;max-width:100%;overflow:hidden}.mine canvas{background:#FFFDF5;border-radius:10px;border:3px solid #FF8A80;max-width:100%;height:auto}.dg{grid-column:1/-1;display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center}.dg .lb2{font-size:26px;font-weight:900;white-space:nowrap}.dg .tr{display:flex;flex-wrap:wrap;gap:6px}
.dg .t{display:inline-flex;align-items:center;justify-content:center;min-width:54px;height:62px;padding:0 6px;border-radius:12px;font:700 42px/1 Andika,sans-serif;}.dg .t.go{animation:dgp .45s cubic-bezier(.2,.8,.3,1.5) both}@keyframes dgp{from{opacity:0;transform:scale(.5)}}
.dg .t.ok{background:#1E6B47;color:#fff;border:3px solid #39D98A}.dg .t.bad{background:#7A1F1F;color:#FFD0D0;border:3px solid #FF6B6B;box-shadow:0 0 14px rgba(255,107,107,.7)}.dg .t.gap{background:transparent;color:#FF6B6B;border:3px dashed #FF6B6B}.dg .t.fix{background:#FFD54A;color:#2A1D00;border:3px solid #fff;box-shadow:0 0 16px rgba(255,213,74,.8)}
.dg .sum{grid-column:1/-1;font-size:24px;font-weight:900;color:#FFE27A}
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
/* 2026-12-12 第一百一十二次 老師 A 乙：✍️ 一格 寫 一個 字母（四線格、紅線 ＝ 底線），電腦 自動 改；寫 上去 就 不能 擦、不能 改 */
.msel{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 6px}.msel button{flex:1;min-width:220px;min-height:78px;border-radius:18px;border:3px solid #4D5E85;background:#141C3C;color:#fff;font-size:25px;font-weight:900;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.msel button small{font-size:18px;font-weight:700;color:#C9D6F5}.msel button.on{background:#7CF0A8;color:#062414;border-color:#7CF0A8}.msel button.on small{color:#0B3A22}
.wline{min-height:clamp(84px,11vh,118px);min-width:min(92vw,640px);max-width:96vw;padding:6px 14px;border-radius:20px;background:#0B1130;border:4px solid #5B6FA8;display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:wrap}
.wline canvas{height:clamp(70px,9vh,100px);background:#fff;border-radius:8px}.wline .hl{font:700 clamp(46px,7vh,76px) Andika,sans-serif;color:#FFD54A;padding:0 6px}.wline .gap{display:inline-block;width:28px}
.wline .nowt{font-size:clamp(22px,3vh,30px);color:#FFD54A;font-weight:900;padding:0 10px}.wline .rc{color:#fff;letter-spacing:.06em}.wline .nowb{display:inline-block;width:clamp(40px,5vh,56px);height:clamp(70px,9vh,100px);border:3px dashed #FFD54A;border-radius:10px;animation:bl 1.4s infinite}
.wline.ok{border-color:#39D98A;background:#0E3B27}.wline.no{border-color:#FF6B6B;background:#3B0E16}
.padw{position:relative;display:flex;justify-content:center;width:100%}.padw canvas{background:#fff;border-radius:18px;touch-action:none;box-shadow:0 0 0 4px #FFD54A}
.padw .lnlb{position:absolute;right:16px;font-size:18px;color:#E53935;font-weight:900;background:#fff;padding:0 6px;border-radius:6px}
.wbtn{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.wbtn button{min-height:72px;padding:6px 22px;border-radius:18px;border:3px solid #4D5E85;background:#1C2856;color:#fff;font-size:26px;font-weight:900}
.wbtn .go{background:#1F8A55;border-color:#39D98A}.wbtn .nx{background:#7A5A00;border-color:#FFD54A}.wbtn .sk{background:#3A2E5C;border-color:#A58BFF}
.wrule{font-size:22px;color:#FFB3B3;font-weight:900}
.rec{font-size:26px;color:#C9D6F5}.rec b{font:700 1.3em Andika,sans-serif;color:#fff}
`;

const JS = `
${require('../g3mid/_hw.js').js}
var ITEMS=${JSON.stringify(ITEMS)},RANGES=${JSON.stringify(RANGES)},AU=${JSON.stringify(AU)};
/* 2026-12-12 第一百一十二次：三種 答法 MODE：ty ⌨️ 打字 練習（20 題 5 分鐘）、wr ✍️ 書寫 練習（20 題 10 分鐘）、mk 🏆 書寫 模擬 比賽（10 分鐘、拼對 最多 題 的 贏、〔⏭ 下一題〕可以 跳過）；書寫 一律 不能 擦、不能 改 */
var MODE=((/[?&]m=(ty|wr|mk)/.exec(location.search)||[])[1])||'ty',MN={ty:['⌨️ 打字 練習','20 題｜5 分鐘｜鍵盤 打'],wr:['✍️ 書寫 練習','20 題｜5 分鐘｜整個 字 寫 在 長 格子'],mk:['🏆 書寫 模擬 比賽','10 分鐘｜拼對 最多 題 的 贏']};
var NQ=20,DUR=300000,LIVE=/[?&]live=(\\d{4})/.exec(location.search),G=SCG,TN=+((/[?&]t=([1-5])/.exec(location.search)||[])[1]||0),Q=null,TM=null;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function nz(s){return String(s).toLowerCase().replace(/[^a-z]/g,'')}
function gName(g){return g===3?'三年級':'四年級'}
function tName(g,t){var r=RANGES[t-1];return gName(g)+' 拼字 比賽 P'+r[0]+'～'+r[1]}
function setOf(g,t){return 'g'+g+'gm_'+(MODE==='wr'?'splw':MODE==='mk'?'splm':'spl')+'-'+t}
function mset(){NQ=MODE==='mk'?60:20;DUR=MODE==='mk'?600000:300000}mset();
function pool(g,t){var r=RANGES[t-1];return ITEMS.filter(function(x){return x.p>=r[0]&&x.p<=r[1]&&(g===4?x.g<=4:x.g===3)})}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* 出題：第 1 次 全部 從 P5～7；第 2 次 起 12 題 從 新 的 頁、8 題 從 前面 的 頁（從 第 5 頁 開始 複習）；同 一個 英文 字 不 出 兩次 */
/* 2026-12-13 第一百一十六次 老師 第 1 點：每一次 測驗 題目 必須 不同 ➜ 這台 記 每 一個 字 是 第 幾 次 出 的（spl_seen，年級＋第幾次）；
 * 上一次 出過 的 字 ＝ 這一次 一律 不 出（字 庫 ≧ 63 個，一定 夠）；再 來 是 從來 沒 出過 的 ➜ 最 久 以前 出 的；同 一層 裡 才 照 難度。 */
function seenGet(g,t){try{var A=JSON.parse(localStorage.getItem('spl_seen')||'{}');return A['g'+g+'t'+t]||{_n:0}}catch(e){return{_n:0}}}
function seenPut(g,t,L){try{var A=JSON.parse(localStorage.getItem('spl_seen')||'{}'),S=A['g'+g+'t'+t]||{_n:0};S._n++;L.forEach(function(q){S[q.id]=S._n});A['g'+g+'t'+t]=S;localStorage.setItem('spl_seen',JSON.stringify(A))}catch(e){}}
function tier(S,it){var n=S[nz(it.e[0])];return !n?0:n===S._n?9:Math.max(1,8-(S._n-n))}
function make(g,t){var S=seenGet(g,t),r=RANGES[t-1],prev=t>1?RANGES[t-2][1]:0,P=pool(g,t),hd=function(a){a.forEach(function(x){x.k=x.d+Math.random()*3;x.tr=tier(S,x)});return a.sort(function(a,b){return a.tr-b.tr||b.k-a.k})},nw=hd(P.filter(function(x){return x.p>prev})),old=hd(P.filter(function(x){return x.p<=prev})),
  want=MODE==='mk'?0:t>1?Math.min(12,nw.length):NQ,L=[],used={};
  function take(src,n){for(var i=0;i<src.length&&n>0;i++){var it=src[i],e=it.e[Math.floor(Math.random()*it.e.length)],k=nz(e);if(used[k])continue;used[k]=1;
    var acc=it.h?it.e.filter(function(x){return x.charAt(0).toLowerCase()===e.charAt(0).toLowerCase()}):it.e;L.push({e:e,acc:acc,z:it.z,p:it.p,h:it.h?e.charAt(0):'',id:nz(it.e[0]),tr:it.tr,n:it.n});n--}}
  if(MODE==='mk'){take(hd(nw.concat(old)),NQ);return shuf(L)}take(nw.filter(function(x){return x.tr<9}),want);take(old.filter(function(x){return x.tr<9}),NQ-L.length);take(hd(nw.concat(old)),NQ-L.length);return shuf(L)}   /* 先 拿 難 的（d 大）*/
function hist(){try{return JSON.parse(localStorage.getItem('spl_h')||'{}')}catch(e){return{}}}
function lobby(){document.body.classList.remove('live');var H=hist();
  $('#app').innerHTML='<div class="top"><h1>✏️ 拼字 比賽 練習</h1><span><a class="tb" href="../'+(G===3?'g3':'g4')+'-review/index.html">🏠 回 在家 複習</a> <a class="tb" href="../index.html">🏠 總首頁</a></span></div>'+
  '<div class="gsel"><button data-g="3" class="'+(G===3?'on':'')+'">三年級</button><button data-g="4" class="'+(G===4?'on':'')+'">四年級</button></div>'+
  '<div class="msel">'+['ty','wr','mk'].map(function(m){return '<button data-mo="'+m+'" class="'+(MODE===m?'on':'')+'">'+MN[m][0]+'<small>'+MN[m][1]+'</small></button>'}).join('')+'</div>'+
  '<div class="rule">👀 看 <b>中文</b> ➜ '+(MODE==='ty'?'⌨️ 打出':'✍️ 寫出')+' <b>英文 單字</b>｜'+(MODE==='mk'?'⏱ <b>10 分鐘</b>，能 寫 幾 題 就 寫 幾 題（〔⏭ 下一題〕可以 跳過）':'📝 每次 <b>20 題</b>｜⏱ <b>5 分鐘</b>')+(MODE==='ty'?'':'<br><span class="wrule">✍️ 只 寫 小寫｜寫 上去 就 <u>不能 擦、不能 改</u>（跟 比賽 一樣）</span>')+'<br>🏆 只 公布 <b>前 5 名</b>：'+(MODE==='mk'?'先 比 <b>✅ 拼對 幾 題</b>':'先 比 <b>💯 正確率</b>')+'，一樣 再 比 <b>⚡ 速度</b>｜'+(G===3?'只 考 練功集 <b>3 年級</b> 的 字':'考 練功集 <b>3 和 4 年級</b> 的 字')+'</div>'+
  '<div class="cards">'+RANGES.map(function(r,i){var h=H[setOf(G,i+1)];return '<button class="card" data-t="'+(i+1)+'"><b>📖 練功集 第 5～'+r[1]+' 頁</b><span>'+(i?'🔁 新 的 頁（第 '+(RANGES[i-1][1]+1)+'～'+r[1]+' 頁）12 題＋前面 的 頁 8 題':'第 5～7 頁 的 字')+'</span><span>字 庫 '+pool(G,i+1).length+' 個</span>'+(h?'<em>✅ 練過 '+h.n+' 次｜最好 💯 '+h.best+'%</em>':'<em style="color:#9FB4D8">還 沒 練過</em>')+'</button>'}).join('')+'</div>';
  if(typeof scBar==='function')scBar()}
function intro(){var r=RANGES[TN-1];ov(MODE==='ty'?'⌨️':'✍️',MN[MODE][0]+'｜'+tName(G,TN),MODE==='ty'?'<p>👀 看 中文 ➜ ⌨️ 用 下面 的 鍵盤 拼出 英文<br>20 題｜⏱ 5 分鐘｜💯 正確率 ➜ ⚡ 速度</p><button class="mega" id="go">▶ 開始</button>':'<p>👀 看 中文 ➜ ✍️ 在 下面 <b>長 長 的 四線格</b> 寫出 <b>整個 英文 單字</b>（小寫）<br>字母 和 字母 中間 留 一點 空隙 ➜ 寫完 按〔✅ 寫完 了〕<br><b style="color:#FF8A8A">⚠ 寫 上去 就 不能 擦、不能 改（跟 比賽 一樣）</b><br>'+(MODE==='mk'?'⏱ 10 分鐘，拼對 最多 題 的 贏｜不會 ➜〔⏭ 下一題〕':'20 題｜⏱ 5 分鐘｜💯 正確率 ➜ ⚡ 速度')+'</p><button class="mega" id="go">▶ 開始</button>');$('#go').onclick=function(){count(start)}}
function ov(i,t,x){$('#ov').innerHTML='<div class="b"><div class="i">'+i+'</div><h2>'+t+'</h2>'+(x||'')+'</div>';$('#ov').classList.add('on')}
function ovx(){$('#ov').classList.remove('on')}
function count(cb){var n=3;(function s(){if(n<1){ovx();cb();return}ov(n===3?'3️⃣':n===2?'2️⃣':'1️⃣','準備…');n--;setTimeout(s,700)})()}
function start(end0){var L0=make(G,TN);seenPut(G,TN,L0);Q={L:L0,i:0,res:[],t0:Date.now(),end:end0||Date.now()+DUR,typ:'',qt:Date.now(),done:0,sent:0};
  $('#app').innerHTML='<div id="qz" class="on"><div class="bar"><span>'+(LIVE?'⚡ ':'')+esc(tName(G,TN))+'</span><span class="tm" id="tm"></span></div><div class="bar"><span id="qn"></span><div class="prog"><i id="pb"></i></div><span id="okn"></span></div>'+
  '<div class="zh" id="zh"></div><div class="pg" id="pg"></div><div class="ans en" id="ans"></div><div class="hint" id="hint"></div><div class="fb" id="fb"></div><div class="kb" id="kb"></div></div><div id="res"></div>';
  if(MODE!=='ty'){$('#ans').outerHTML='<div class="wline" id="ans"></div>';$('#kb').outerHTML='<div class="padw" id="padw"></div><div class="wbtn"><button class="go" data-k="ok">✅ 寫完 了</button>'+(MODE==='mk'?'<button class="sk" data-k="skip">⏭ 下一題</button>':'')+'</div>';PAD=new Pad($('#padw'))}
  else{var R=['qwertyuiop','asdfghjkl','zxcvbnm'];$('#kb').innerHTML=R.map(function(r,i){return '<div class="kr">'+(i===2?'<button class="w bk" data-k="bk">⌫ 刪除</button>':'')+r.split('').map(function(c){return '<button data-k="'+c+'">'+c+'</button>'}).join('')+(i===2?'<button class="w go" data-k="ok">✔ 送出</button>':'')+'</div>'}).join('')+'<div class="kr"><button class="w" data-k=" " style="max-width:420px">空格</button></div>'}
  clearInterval(TM);TM=setInterval(tick,250);show();pub()}
function tick(){if(!Q||Q.done)return;var left=Math.max(0,Q.end-Date.now()),s=Math.ceil(left/1000);$('#tm').textContent='⏱ '+Math.floor(s/60)+':'+('0'+s%60).slice(-2);$('#tm').classList.toggle('low',s<=30);if(left<=0)finish('time')}
function show(){var q=Q.L[Q.i];q.sks=null;Q.typ=q.h?q.h.toLowerCase():'';Q.wr=q.h?[{ch:q.h.toLowerCase(),hint:1}]:[];if(PAD&&MODE!=='ty')PAD.clear();Q.lock=0;Q.qt=Date.now();$('#zh').textContent=q.z;$('#pg').textContent='（練功集 第 '+q.p+' 頁）';$('#qn').textContent='第 '+(Q.i+1)+(MODE==='mk'?'':'／'+NQ)+' 題';
  $('#pb').style.width=(MODE==='mk'?Math.min(100,(Date.now()-Q.t0)/DUR*100):Q.i/NQ*100)+'%';$('#okn').textContent='✔ '+Q.res.filter(function(r){return r[0]}).length;$('#hint').innerHTML=q.h?'💡 提示：第一個 字母 是 <b class="en">'+esc(q.h)+'</b>':'';$('#fb').innerHTML='';$('#ans').className=MODE==='ty'?'ans en':'wline';paint()}
function paint(){if(MODE!=='ty'){wPaint();return}var q=Q.L[Q.i],t=Q.typ,h=q.h?1:0;$('#ans').innerHTML=(h?'<span class="h">'+esc(t.charAt(0))+'</span>':'')+esc(t.slice(h)).replace(/ /g,'&nbsp;')+'<span class="cur"></span>'}
function key(k){if(!Q||Q.done||Q.lock)return;if(MODE!=='ty'){wKey(k);return}var q=Q.L[Q.i],min=q.h?1:0;if(k==='bk'){if(Q.typ.length>min)Q.typ=Q.typ.slice(0,-1)}else if(k==='ok'){if(Q.typ.length>min)submit();return}else if(Q.typ.length<28)Q.typ+=k;paint()}
function diff(a,b){var o='',A=nz(a);for(var i=0,j=0;i<b.length;i++){var c=b.charAt(i);if(!/[a-z]/i.test(c)){o+=esc(c);continue}o+=(A.charAt(j)===c.toLowerCase()?esc(c):'<span class="d">'+esc(c)+'</span>');j++}return o}
/* 2026-12-17 第一百二十二次：答錯 的 字 的 號碼 ＝ ~百位.個十位（伺服器 原本 就 收 這 種 格式，不用 重新 部署）➜ 老師看板〔🏅 比賽 練習〕點 名字 看 得 到 錯 哪 個 字 */
function xcW(q){return '~'+Math.floor(q.n/100)+'.'+(q.n%100)}
function submit(){var q=Q.L[Q.i],t=Q.typ,ok=q.acc.some(function(a){return nz(a)===nz(t)}),sec=Math.round((Date.now()-Q.qt)/100)/10,sp=ok?Math.max(0,Math.min(1,1-(sec-3)/17)):0;
  Q.res.push([ok?1:0,0,Math.min(60,sec),0,Math.round(sp*1000)/1000,Q.i].concat(ok?[]:[xcW(q)]));q.you=t;q.ok=ok;q.sec=sec;Q.lock=1;
  if(ok){$('#ans').className='ans en ok';$('#fb').innerHTML='<span class="g">✔ 答對！</span> <span class="en">'+esc(q.e)+'</span>'}
  else{$('#ans').className='ans en no';$('#fb').innerHTML='<span class="r">✖ 正確：</span><span class="cw en">'+diff(t,q.e)+'</span>'}
  pub();setTimeout(next,ok?600:1800)}
function next(){if(!Q||Q.done)return;Q.i++;if(Q.i>=Math.min(NQ,Q.L.length)){finish('all');return}show()}
function score(){var n=Q.res.length,ok=Q.res.filter(function(r){return r[0]}).length,used=Math.min(DUR,Date.now()-Q.t0),acc=Math.round(ok/(MODE==='mk'?Math.max(1,n):NQ)*1000)/10,sp=0;Q.res.forEach(function(r){if(r[0])sp+=r[4]});return {n:n,ok:ok,acc:acc,sec:Math.round(used/1000),gp:ok*100+Math.round(sp*100)}}
function pub(){if(!LIVE||!LP.t)return;var D=LDBX();if(!D||!scMe())return;var s=score(),o={n:s.n,ok:s.ok,s:MODE==='mk'?s.ok:s.acc,g:'spl',gp:s.gp,r:1,rh:[]};
  if(typeof XLV!=='undefined'&&D===window.LDB)XLV.prog(LP.room,LP.t,scMe(),o);else D.set('rooms/'+LP.room+'/crp/'+scMe(),Object.assign(o,{t:LP.t}))}
function scMe(){return typeof SCID!=='undefined'&&SCID?String(SCID):''}
function send(){if(Q.sent||!Q.res.length)return;Q.sent=1;var s=score(),H=hist(),k=setOf(G,TN),h=H[k]||{n:0,best:0};h.n++;h.best=Math.max(h.best,s.acc);H[k]=h;try{localStorage.setItem('spl_h',JSON.stringify(H))}catch(e){}
  if(!scMe()||typeof scQAdd!=='function'||(typeof scLive==='function'&&!scLive()))return null;
  /* 時間 到 沒 答到 的 題 ＝ 錯（正確率 的 分母 一律 20）*/
  var qs=Q.res.slice();if(MODE!=='mk')for(var i=qs.length;i<NQ;i++)qs.push([0,-1,0,0,0,i]);
  scQAdd({id:scMe(),set:k,name:(MODE==='ty'?'✏️ ':MODE==='wr'?'✍️ 書寫 ':'🏆 書寫 模擬 ')+tName(G,TN),m:'g',part:0,qs:qs,raw:MODE==='mk'?s.ok:s.gp,fix:0,mp:0,mw:0,sec:s.sec,src:SCSRC0,dev:window.SCDEV,u:scMe()+'sp'+TN+Date.now().toString(36),t:Date.now()});
  return typeof scFlush==='function'?scFlush():null}
/* Q4 樣品：你 拼 的 ↕ 正確 的（最少 改 幾 個 字母 的 對齊）*/
function dgAl(a,b){a=String(a||'').toLowerCase();b=String(b).toLowerCase();var n=a.length,m=b.length,D=[],i,j;for(i=0;i<=n;i++){D.push([]);for(j=0;j<=m;j++)D[i][j]=i===0?j:j===0?i:0}
  for(i=1;i<=n;i++)for(j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1));var P=[];i=n;j=m;
  while(i>0||j>0){if(i>0&&j>0&&D[i][j]===D[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){P.unshift([a[i-1],b[j-1]]);i--;j--}else if(j>0&&D[i][j]===D[i][j-1]+1){P.unshift([null,b[j-1]]);j--}else{P.unshift([a[i-1],null]);i--}}return P}
function dgHTML(you,e){var b=String(e);if(you==null)return '<div class="dg"><span class="lb2">✔</span><div class="tr en">'+b.split('').map(function(c){return '<span class="t fix">'+esc(c)+'</span>'}).join('')+'</div></div>';
  var P=dgAl(String(you).replace(/\\?/g,''),b),bad=P.filter(function(p){return p[0]!==p[1]}).length;
  return '<div class="dg"><span class="lb2">✏️ 你</span><div class="tr en">'+P.map(function(p){return '<span class="t '+(p[0]===p[1]?'ok':p[0]==null?'gap':'bad')+'">'+(p[0]==null?'□':esc(p[0]))+'</span>'}).join('')+'</div>'+
    '<span class="lb2">✔ 對</span><div class="tr en">'+P.map(function(p){return '<span class="t '+(p[0]===p[1]?'ok':p[1]==null?'gap':'fix')+'">'+(p[1]==null?'✖':esc(p[1]))+'</span>'}).join('')+'</div>'+
    '<div class="sum">👆 差 '+bad+' 個 字母</div></div>'}
function dgGo(c){var T=c.querySelectorAll('.dg .t');[].forEach.call(T,function(t,k){setTimeout(function(){t.classList.add('go')},k*70)})}
function finish(why){if(Q.done)return;Q.done=1;clearInterval(TM);pub();var s=score(),pr=send();if(LIVE)LP.over=1;
  var W=Q.L.filter(function(q){return q.ok===false}),NA=MODE==='mk'?[]:Q.L.slice(Q.res.length);
  $('#qz').classList.remove('on');var r=$('#res');r.className='on';
  r.innerHTML='<div class="top"><h1>'+(why==='time'?'⏰ 時間 到！':'🎉 完成！')+'</h1></div><div class="big">'+(MODE==='mk'?'<div><b>'+s.ok+' 題</b><span>✅ 拼對（寫了 '+s.n+' 題）</span></div>':'<div><b>'+s.acc+'%</b><span>💯 正確率（答對 '+s.ok+'／'+NQ+'）</span></div>')+'<div><b>'+Math.floor(s.sec/60)+':'+('0'+s.sec%60).slice(-2)+'</b><span>⏱ 用了 多久</span></div><div><b>'+s.gp+'</b><span>⚡ 速度 積分</span></div></div>'+
  (W.length||NA.length?'<h2 style="color:#7CF0A8;font-size:28px">📒 錯題 總複習（每 一個 字 聽 3 次 才 能 往下）</h2><div class="wl" id="wl">'+W.concat(NA).map(function(q,i){return '<div class="wc" data-i="'+i+'"><div><div class="z">'+esc(q.z)+'</div>'+(q.you!=null?'':'<div class="y">'+(q.ok===false?'⏭ 跳過':'⏰ 還 沒 答到')+'</div>')+'</div><button class="snd" data-w="'+esc(q.e)+'">🔊</button>'+(q.sks&&q.you!=null?'<div class="mine"><span>✍️ 你 寫 的</span></div>':'')+dgHTML(q.you,q.e)+'</div>'}).join('')+'</div>':'<p style="font-size:28px;text-align:center">🌟 全部 答對！</p>')+
  '<div class="lb" id="lb">'+(LIVE?'<h2>🏆 排行榜</h2><p style="font-size:24px">👀 抬頭 看 大螢幕：老師 公布 排行榜，決定 要不要 頒獎 典禮</p>':'<h2>🏆 前 5 名（'+esc(MN[MODE][0]+'｜'+tName(G,TN))+'）</h2><p style="font-size:22px">⏳ 讀取 中…</p>')+'</div>'+
  '<div class="row" id="endb">'+(LIVE?'':'<button class="mega" id="again" disabled>🔁 再 練 一次</button><button class="mega" id="back" disabled style="background:#7C9CFF">⬅ 選 別的 次</button>')+'</div>';
  var WL=W.concat(NA);[].forEach.call(document.querySelectorAll('.wc'),function(c){var q=WL[+c.dataset.i],m=c.querySelector('.mine');if(m&&q&&q.sks)q.sks.forEach(function(k){m.appendChild(thumb(k))})});
  [].forEach.call(document.querySelectorAll('.wc'),function(c){if(!c.dataset.i||+c.dataset.i>0)return;dgGo(c)});review(W.concat(NA));
  if(!LIVE){Promise.resolve(pr).then(function(v){lb(v)},function(){lb(null)})}}
function lb(v){var b=$('#lb');if(!b)return;var t=v&&v.gtop;if(!t||!t.list||!t.list.length){b.innerHTML='<h2>🏆 前 5 名</h2><p style="font-size:22px">'+(scMe()?'📶 等一下 再 看（成績 已經 存 在 這台 平板，有 網路 會 自己 補送）':'🔑 先 登入，才 有 排行榜')+'</p>';return}
  b.innerHTML='<h2>🏆 '+gName(G)+' 參賽 前 5 名（'+esc(MN[MODE][0]+'｜'+tName(G,TN))+'）</h2><ol>'+t.list.filter(function(x){return x.rk<=5}).map(function(x){return '<li class="'+(x.id===scMe()?'me':'')+'"><span class="rk">第 '+x.rk+'</span><span>'+esc(String(x.id).slice(0,3))+' 班 '+esc(String(x.id).slice(3))+' 號</span><span>'+(MODE==='mk'?'✅ '+x.acc+' 題':'💯 '+x.acc+'%')+'</span><span>⚡ '+x.s+'</span></li>'}).join('')+'</ol>'+(t.rk&&t.rk<=5?'':'<p style="font-size:22px">你 這次 還 沒 進 前 5 名，再 練 一次 就 有 機會！</p>')}
function playA(w,cb){var u=AU[w],done=0,fin=function(){if(!done){done=1;cb&&cb()}};if(!u){try{var su=new SpeechSynthesisUtterance(w);su.lang='en-US';su.rate=.85;su.onend=fin;su.onerror=fin;speechSynthesis.cancel();speechSynthesis.speak(su);setTimeout(fin,3000)}catch(e){fin()}return}try{var a=new Audio(u);a.onended=fin;a.onerror=fin;var p=a.play();if(p&&p.catch)p.catch(fin);setTimeout(fin,4000)}catch(e){fin()}}
function sayZh(t,cb){var done=0,fin=function(){if(!done){done=1;cb&&cb()}};try{var u=new SpeechSynthesisUtterance(t.replace(/[（）()；／]/g,' '));u.lang='zh-TW';u.rate=.95;u.onend=fin;u.onerror=fin;speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(fin,3500)}catch(e){fin()}}
/* 📒 錯題 總複習：一張 一張 自動 唸（英文 ➜ 中文 ➜ 英文），全部 唸完 才 解鎖〔再 練〕（🔒 永久原則 9）*/
/* 2026-12-17 第一百二十四次：每 一個 字 英文 聽 3 次（中文 1 次，接 在 第 1 次 英文 後面）＋●●● 才 解鎖（score/_l3.js）*/
function review(L){var cards=document.querySelectorAll('.wc');function unlock(){['#again','#back'].forEach(function(s){var b=$(s);if(b)b.disabled=false})}
  if(!L.length||typeof L3==='undefined'){unlock();return}var zd={};
  L3.run({host:$('#wl'),items:L.map(function(q,i){var c=cards[i];return {el:c,btn:c.querySelector('.snd'),ms:12000,say:function(d){dgGo(c);if(zd[i]){playA(q.e,d);return}playA(q.e,function(){setTimeout(function(){sayZh(q.z,function(){zd[i]=1;d()})},250)})}}}),
    lock:[$('#again')],noteBefore:$('#lb')||$('#endb'),stop:function(){try{speechSynthesis.cancel()}catch(e){}},onOpen:unlock})}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.g){G=+b.dataset.g;history.replaceState(null,'','?g='+G+'&m='+MODE);lobby();return}
  if(b.dataset.mo){MODE=b.dataset.mo;mset();history.replaceState(null,'','?g='+G+'&m='+MODE);lobby();return}
  if(b.dataset.t&&b.classList.contains('card')){TN=+b.dataset.t;history.replaceState(null,'','?g='+G+'&m='+MODE+'&t='+TN);scGateX(intro);return}
  if(b.dataset.k){key(b.dataset.k);return}
  if(b.dataset.w){playA(b.dataset.w);return}
  if(b.id==='again'){count(function(){start()});return}if(b.id==='back'){history.replaceState(null,'','?g='+G+'&m='+MODE);lobby();return}});
document.addEventListener('keydown',function(e){if(!Q||Q.done||MODE!=='ty')return;var k=e.key;if(/^[a-zA-Z]$/.test(k))key(k.toLowerCase());else if(k==='Backspace'){e.preventDefault();key('bk')}else if(k==='Enter')key('ok');else if(k===' '){e.preventDefault();key(' ')}else if(k==='-'||k==="'")key(' ')});
function scGateX(fn){if(typeof scGate==='function')scGate(function(){if(typeof SCH!=='undefined'&&SCH.close)SCH.close();if(typeof scBar==='function')scBar();fn()});else fn()}
/* ═══ ✍️ 書寫（老師 A 乙）：一格 一個 字母、四線格（紅線 ＝ 底線）；電腦 用 g3mid/_hw.js 改（同 字母 書寫 的 判斷）。
   不能 擦：沒有〔擦掉〕按鈕；按〔➡ 下 一個 字母〕＝ 這 一格 定案。比賽 看 拼字，不 看 頂天立地（字形 對、大小寫 對 就 算 那個 字母）。i j 沒 點 ＝ 不算。 ═══ */
var PAD=null;
function Pad(host){var self=this,cv=document.createElement('canvas'),cx=cv.getContext('2d'),u=0,W=0,Hh=0,st=[],cur=null,pid=null,dpr=Math.min(2,window.devicePixelRatio||1),lb=document.createElement('span');lb.className='lnlb';lb.textContent='紅線 ＝ 底線';host.appendChild(cv);host.appendChild(lb);
  function Y(g){return u*(g+.25)}
  function size(){/* 第一百一十三次（老師 2）：一條 最 長 的 四線格，整個 單字 寫 在 一起 */W=Math.max(300,(host.getBoundingClientRect().width||innerWidth)-4);u=Math.min(Math.min(innerHeight*(innerHeight>innerWidth?.3:.36),420)/3.5,W/12);u=Math.max(u,52);Hh=u*3.5;cv.width=W*dpr;cv.height=Hh*dpr;cv.style.width=W+'px';cv.style.height=Hh+'px';lb.style.top=(Y(2)+4)+'px';draw()}
  function draw(){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,Hh);[[0,'#9AA7B5',2,[10,8]],[1,'#9AA7B5',2,[10,8]],[2,'#E53935',5,[]],[3,'#9AA7B5',2,[10,8]]].forEach(function(l){cx.beginPath();cx.setLineDash(l[3]);cx.strokeStyle=l[1];cx.lineWidth=l[2];cx.moveTo(8,Y(l[0]));cx.lineTo(W-8,Y(l[0]));cx.stroke()});
    cx.setLineDash([]);cx.strokeStyle='#1A237E';cx.lineWidth=Math.max(9,u*.09);cx.lineCap='round';cx.lineJoin='round';st.forEach(function(s){cx.beginPath();s.forEach(function(p,i){if(i)cx.lineTo(p[0]*u,Y(p[1]));else cx.moveTo(p[0]*u,Y(p[1]))});if(s.length===1)cx.lineTo(s[0][0]*u+.1,Y(s[0][1]));cx.stroke()})}
  function pt(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/u,(e.clientY-r.top)/u-.25]}
  cv.addEventListener('pointerdown',function(e){if(!Q||Q.lock||Q.done)return;e.preventDefault();if(e.pointerType==='pen')window.__HWPEN=1;if(window.__HWPEN&&e.pointerType==='touch')return;if(cur&&pid!=null&&e.pointerId!==pid)return;pid=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch(x){}cur=[pt(e)];st.push(cur);draw()});
  cv.addEventListener('pointermove',function(e){if(!cur||(pid!=null&&e.pointerId!==pid))return;e.preventDefault();var p=pt(e),l=cur[cur.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.015){cur.push(p);draw()}});
  function up(e){if(e&&pid!=null&&e.pointerId!==pid)return;cur=null;pid=null}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  self.clear=function(){st=[];draw()};self.strokes=function(){return st};self.set=function(x){st=x;draw()};self.u=function(){return u};setTimeout(size,0);addEventListener('resize',size)}
function thumb(sk){var hp=96,u=hp/3.5,xs=[];sk.forEach(function(s){s.forEach(function(p){xs.push(p[0])})});var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),W=Math.max(u*1.2,(x1-x0)*u+u*.6),ox=(W-(x1-x0)*u)/2-x0*u,c=document.createElement('canvas'),k=c.getContext('2d');c.width=W*2;c.height=hp*2;k.scale(2,2);
  function Y(g){return u*(g+.25)}[[0,'#C5CDD8',1,[5,4]],[1,'#C5CDD8',1,[5,4]],[2,'#E53935',2,[]],[3,'#C5CDD8',1,[5,4]]].forEach(function(l){k.beginPath();k.setLineDash(l[3]);k.strokeStyle=l[1];k.lineWidth=l[2];k.moveTo(0,Y(l[0]));k.lineTo(W,Y(l[0]));k.stroke()});
  k.setLineDash([]);k.strokeStyle='#1A237E';k.lineWidth=4;k.lineCap='round';k.lineJoin='round';sk.forEach(function(s){k.beginPath();s.forEach(function(p,i){if(i)k.lineTo(ox+p[0]*u,Y(p[1]));else k.moveTo(ox+p[0]*u,Y(p[1]))});if(s.length===1)k.lineTo(ox+s[0][0]*u+.1,Y(s[0][1]));k.stroke()});return c}
function wJudge(sk,want){sk=HW.clean(sk);if(!sk.length)return '';if(!want){var r=HW.rank(sk);return r.length?r[0].ch:'?'}
  if((want==='i'||want==='j')&&!HW.idot(sk))return '?';   /* 小寫 i j 忘了 點 ＝ 不算 */
  var j=HW.judge(sk,want);if(j.ok)return want;var j2=HW.judge(sk,want,1),pt=want===want.toUpperCase()?want.toLowerCase():want.toUpperCase();if(j2.ok&&j.got!==pt)return want;return j.got||'?'}
/* 第一百一十三次：整個 字 寫 在 一條 長 的 四線格 ➜ 電腦 照 左右 位置 把 筆畫 分成 一個 一個 字母（左右 重疊 的 筆畫 ＝ 同 一個 字母；i j 的 點 跟 最近 的 字母），
   再 照 要 的 字母 數 試 合併（一個 字母 寫 成 兩 塊 也 能 認），每 一塊 用 g3mid/_hw.js 改 */
function wBox(s){var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;s.forEach(function(q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});return {x0:x0,x1:x1,w:x1-x0,h:y1-y0}}
function wClus(sk){var S=HW.clean(sk).map(function(s){var b=wBox(s);b.s=s;return b}),dots=S.filter(function(t){return t.w<.22&&t.h<.22}),big=S.filter(function(t){return !(t.w<.22&&t.h<.22)}).sort(function(a,b){return a.x0-b.x0}),C=[];
  big.forEach(function(t){var c=C[C.length-1];if(c){var ov=Math.min(c.x1,t.x1)-Math.max(c.x0,t.x0),mw=Math.min(t.w,c.x1-c.x0);if(ov>0&&ov>=mw*.3){c.s.push(t.s);c.x0=Math.min(c.x0,t.x0);c.x1=Math.max(c.x1,t.x1);return}}C.push({s:[t.s],x0:t.x0,x1:t.x1})});
  dots.forEach(function(d){var cx=(d.x0+d.x1)/2,bi=-1,bd=1e9;C.forEach(function(c,i){var m=(c.x0+c.x1)/2,dd=Math.abs(m-cx);if(dd<bd){bd=dd;bi=i}});if(bi<0||bd>1.2)C.push({s:[d.s],x0:d.x0,x1:d.x1});else C[bi].s.push(d.s)});
  return C.sort(function(a,b){return a.x0-b.x0})}
function wSeg(sk,exp){var C=wClus(sk),m=C.length,n=exp.length,memo={};if(!m)return {txt:'',n:0};
  function grp(i,k){var g=[];for(var t=i;t<i+k;t++)g=g.concat(C[t].s);return g}
  function J(i,k,j){var key=i+','+k+','+j;if(!(key in memo))memo[key]=wJudge(grp(i,k),exp.charAt(j));return memo[key]}
  if(n&&m>=n&&m<=n*4){var dp=[],bk=[];for(var i=0;i<=m;i++){dp.push([]);bk.push([]);for(var j=0;j<=n;j++)dp[i].push(-1)}dp[0][0]=0;
    for(i=0;i<m;i++)for(j=0;j<n;j++){if(dp[i][j]<0)continue;for(var k=1;k<=4&&i+k<=m;k++){var v=dp[i][j]+(J(i,k,j)===exp.charAt(j)?1:0)-(k-1)*.01;if(v>dp[i+k][j+1]){dp[i+k][j+1]=v;bk[i+k][j+1]=k}}}
    if(dp[m][n]>=0){var out=[],ii=m,jj=n;while(jj>0){var kk=bk[ii][jj];out.unshift(J(ii-kk,kk,jj-1));ii-=kk;jj--}return {txt:out.join(''),n:m}}}
  return {txt:C.map(function(c,i){return wJudge(c.s,exp.charAt(i))||'?'}).join(''),n:m}}
function wLet(){return Q.wr.filter(function(x){return x.ch!==' '}).length}
function hwEnc7(C,want){var K='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',c=function(v){return K.charAt(Math.max(0,Math.min(61,Math.round(v))))},P=[];C.slice(0,15).forEach(function(g,i){var x0=1e9;g.s.forEach(function(s){s.forEach(function(p){x0=Math.min(x0,p[0])})});var L=String(want||'').charAt(i);if(!/^[A-Za-z]$/.test(L))L='x';var e=g.s.slice(0,8).map(function(s){var o='',st=Math.max(1,Math.ceil(s.length/60));for(var k=0;k<s.length;k+=st)o+=c((s[k][0]-x0+.3)/3.4*61)+c((s[k][1]+.25)/3.5*61);return o}).join(',');P.push(L+':'+e.slice(0,1400))});return P.length?'*'+P.join('/'):''}
function wExp(q){return String(q.e).replace(/[^A-Za-z]/g,'')}
function wCommit(){var sk=PAD.strokes();if(!sk.length)return false;var q=Q.L[Q.i],e=wExp(q),want=e.charAt(wLet())||'';Q.wr.push({ch:wJudge(sk,want),sk:sk.map(function(s){return s.slice()})});PAD.clear();return true}
function wPaint(){var b=$('#ans');b.innerHTML='';Q.wr.forEach(function(x){if(x.all){var t=document.createElement('span');t.className='hl rc';t.textContent=x.ch.replace(/\\?/g,'□');b.appendChild(t);return}if(x.ch===' '){var g=document.createElement('span');g.className='gap';b.appendChild(g)}else if(x.hint){var h=document.createElement('span');h.className='hl';h.textContent=x.ch;b.appendChild(h)}else b.appendChild(thumb(x.sk))});
  if(!Q.lock){var n=document.createElement('span');n.className='nowt';n.textContent='✍️ 寫 在 下面 的 長 格子 👇';b.appendChild(n)}}
function wText(){return Q.wr.map(function(x){return x.ch}).join('')}
function wKey(k){var q=Q.L[Q.i];if(k==='nx'||k==='sp')return;
  if(k==='skip'){wSubmit(1);return}
  if(k==='ok'){var sk=PAD.strokes();if(!sk.length)return;var e=wExp(q).toLowerCase(),h=q.h?1:0,r=wSeg(sk,e.slice(h));Q.wr=(h?[{ch:e.charAt(0),hint:1}]:[]).concat([{ch:r.txt,all:1}]);q.sks=[sk.map(function(s){return s.slice()})];try{Q.sk7=hwEnc7(wClus(sk),e.slice(h))}catch(x){Q.sk7=''}wSubmit(0);return}}
function wSubmit(skip){var q=Q.L[Q.i],t=wText().trim(),lo=function(x){return String(x).replace(/[^A-Za-z]/g,'')},ok=!skip&&q.acc.some(function(a){return lo(a)===lo(t)}),sec=Math.round((Date.now()-Q.qt)/100)/10,sp=ok?Math.max(0,Math.min(1,1-(sec-8)/40)):0;
  Q.res.push([ok?1:0,skip?-1:0,Math.min(120,sec),0,Math.round(sp*1000)/1000,Q.i].concat(Q.sk7&&!skip?[ok?0:xcW(q),Q.sk7]:ok?[]:[xcW(q)]));Q.sk7='';q.you=skip?null:t;q.ok=ok;if(!q.sks){var L1=Q.wr.filter(function(x){return x.sk});q.sks=L1.length?L1.map(function(x){return x.sk}):null}if(skip)q.sks=null;q.sec=sec;Q.lock=1;wPaint();
  $('#ans').className='wline '+(ok?'ok':'no');
  $('#fb').innerHTML=skip?'<span class="r">⏭ 跳過：</span><span class="cw en">'+esc(q.e)+'</span>':ok?'<span class="g">✔ 拼對 了！</span> <span class="en">'+esc(q.e)+'</span>':'<div class="rec">電腦 看到 你 寫：<b>'+esc(t.replace(/\\?/g,'□'))+'</b></div><span class="r">✖ 正確：</span><span class="cw en">'+diff(t,q.e)+'</span>';
  if(!ok&&!skip&&q.sks){var mn=document.createElement('div');mn.className='mine';mn.innerHTML='<span>✍️ 你 寫 的</span>';q.sks.forEach(function(k){mn.appendChild(thumb(k))});$('#fb').appendChild(mn)}  /* 第一百二十次：錯題 看 自己 的 筆畫 */
  pub();setTimeout(next,ok?900:2300)}
/* ⚡ 現場任務（set 'spl'、cfg.pk ＝ 第幾 次、cfg.d ＝ 限時）*/
var LP={room:LIVE?LIVE[1]:'',t:0,over:0};function LDBX(){return window.__SPLIVE||(typeof LDB!=='undefined'&&LDB.on&&LDB.on()?LDB:null)}
window.xForce=function(){if(!Q||Q.done||!LP.t)return false;finish('time');return true};
function lvOn(v){if(typeof XLV!=='undefined')try{XLV.cfg(v)}catch(e){}
  if(!v||!v.on||v.set!=='spl'||Date.now()-(+v.t||0)>4*36e5){if(LP.t&&Q&&!Q.done){finish('time');ov('✅','老師 結束 了，謝謝！','<p>👀 抬頭 看 大螢幕</p><a class="tb" href="../live/index.html">⬅ 回 現場任務</a>')}else if(!LP.t)ov('⏳','等 老師 開始〔✏️ 拼字 比賽〕…');return}
  if(v.t!==LP.t){LP.t=v.t;LP.over=0;TN=Math.max(1,Math.min(5,+v.pk||1));MODE=v.sm==='wr'||v.sm==='mk'?v.sm:'ty';mset();var end=(+v.t||Date.now())+(+v.d||DUR);ovx();count(function(){start(Math.min(end,Date.now()+DUR+60000))})}}
function boot(){if(!LIVE){lobby();if(TN)scGateX(intro);return}
  document.body.classList.add('live','crm');G=+LIVE[1].charAt(1)===3?3:4;
  var go=function(){var D=LDBX();if(!D){ov('📶','現場任務 還沒 開');return}ov('⏳','等 老師 開始〔✏️ 拼字 比賽〕…');D.poll('rooms/'+LP.room+'/cr',900,lvOn)};
  setTimeout(function(){if(typeof SCON!=='undefined'&&SCON&&!scMe()&&typeof scLogin==='function'&&!window.__SPNOLOGIN){scLogin(function(){SCH.close();if(typeof scBar==='function')scBar();go()});return}go()},0)}
window.__SPL={wJudge:wJudge,wKey:wKey,PAD:function(){return PAD},mode:function(m){MODE=m;mset()},make:make,seenPut:seenPut,pool:pool,ITEMS:ITEMS,Q:function(){return Q},key:key,finish:finish,lvOn:lvOn,LP:LP,score:score};
boot();
`;

const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>✏️ 拼字 比賽 練習</title><link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet">
<style>${CSS}${require('../score/_l3.js').css}</style></head><body>
${SCORE}
<script src="../live/fb.js"></script><script>${rd('live/_db.js')}</script><script>${rd('live/_xlive_rt.js')}</script>
<div id="app"></div><div id="ov"></div>
<script>${require('../score/_l3.js').js}</script>
<script>${JS}</script></body></html>`;
fs.writeFileSync(path.join(D, 'index.html'), html);
/* 檢查：每一次 的 字 庫 ≧ 20 個 不同 的 字 */
const vm = require('vm');
[3, 4].forEach(g => RANGES.forEach((r, i) => { const n = ITEMS.filter(x => x.p >= r[0] && x.p <= r[1] && (g === 4 ? x.g <= 4 : x.g === 3)).length; if (n < 20) throw new Error(g + ' 年級 第 ' + (i + 1) + ' 次 字 不夠：' + n); }));
console.log('spell/index.html ok：字', ITEMS.length, '個、語音', Object.keys(AU).length, '／', ALLW.length);
