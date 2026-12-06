/* listen/2026-12-05_C79/_build.js — 第七十二次 D：總首頁「年級 資料夾」預覽（老師 說「同意」才 改 總首頁）
   node listen/2026-12-05_C79/_build.js ➜ index.html。連結 都 是 真的（../../ 開頭）。 */
const fs = require('fs'), path = require('path');
const R = '../../';
const G3 = 'G3%20-%20L1%20+%20L2/';
const DATA = [
  { k: 'g3', ic: '🐣', nm: '三年級', col: '#3FB6FF', fd: [
    { ic: '📘', nm: '第一、二課＋期中', it: [['🏠', '年級首頁', G3 + 'index.html'], ['💬', 'Unit 1 句型', G3 + 'unit1.html'], ['💬', 'Unit 2 句型', G3 + 'unit2.html'], ['👀', 'Sight Words', G3 + 'sight/index.html'], ['🔢', '數字 單字', G3 + 'numbers/index.html'], ['⚡', '縮寫 動畫', G3 + 'contract.html'], ['⚖️', '比較', G3 + 'compare.html'], ['🎯', '暖身 24 題', G3 + 'warmup.html'], ['🎮', '10 種 遊戲', G3 + 'games.html'], ['📝', '三年級 複習（期中）', 'g3mid/index.html'], ['📱', '期中 25 題 闖關 QR', 'go25/index.html?g=3']] },
    { ic: '📗', nm: '第三、四課＋期末', it: [['📗', '第三、四課 句型 動畫＋25 題', 'g3l34/index.html'], ['📑', '第三、四課 老師 上課 版', 'g3l34/teach/index.html'], ['📗', '第三、四課 單字', 'phonics/games.html?book=3'], ['🏁', '期末 25 題 闖關 QR', 'go25/fin.html?g=3']] },
    { ic: '📘', nm: 'Review 1', it: [['💬', '句型', G3 + 'review1.html'], ['🃏', '單字', 'review1/index.html'], ['🕹️', '遊戲', 'review1/games.html'], ['🌍', '別的 國家 怎麼 說', G3 + 'sight/sight-world.html']] },
    { ic: '🏠', nm: '在家 複習', it: [['🏠', '三年級 在家 複習', 'g3-review/index.html']] }] },
  { k: 'g4', ic: '🦅', nm: '四年級', col: '#FF9A3C', fd: [
    { ic: '📘', nm: '第一、二課＋期中', it: [['🏠', '年級首頁', 'sentences/index.html'], ['🔤', 'Unit 1 單字', 'words/index.html'], ['💬', 'Unit 1 句型', 'sentences/unit1.html'], ['💼', 'Unit 2 單字', 'words/jobs.html'], ['💬', 'Unit 2 句型', 'sentences/unit2.html'], ['🎮', '職業 單字 網站', 'https://hsieny627-jpg.github.io/English-Jobs-New/index.html'], ['⚡', '縮寫 動畫', 'sentences/contract.html'], ['⚖️', '比較', 'sentences/compare.html'], ['🔤', '單字 20 題', 'words/quiz.html'], ['💬', '句型 22 題', 'sentences/warmup.html'], ['🎮', '10 種 遊戲', 'sentences/games.html'], ['📝', '四年級 複習（期中）', 'midterm/index.html'], ['📱', '期中 25 題 闖關 QR', 'go25/index.html?g=4']] },
    { ic: '📗', nm: '第三、四課＋期末', it: [['📗', '第三、四課 句型 動畫＋25 題', 'g4l34/index.html'], ['📑', '第三、四課 老師 上課 版', 'g4l34/teach/index.html'], ['📗', '第三、四課 單字', 'phonics/games.html?book=4'], ['🏁', '期末 25 題 闖關 QR', 'go25/fin.html?g=4']] },
    { ic: '📘', nm: 'Review 1', it: [['💬', '句型', 'sentences/review1.html'], ['🃏', '單字', 'review1/index.html'], ['🕹️', '遊戲', 'review1/games.html'], ['🌍', '別的 國家 怎麼 說', 'sentences/world.html']] },
    { ic: '🏠', nm: '在家 複習', it: [['🏠', '四年級 在家 複習', 'g4-review/index.html']] }] },
  { k: 'ph', ic: '🔤', nm: '自然 發音', col: '#39D98A', fd: [
    { ic: '🔤', nm: '字母 和 聲音', it: [['🃏', 'CVC 字卡', 'phonics/index.html'], ['🔤', '44 音 字卡', 'phonics/sounds.html']] },
    { ic: '🗺️', nm: '拼音 地圖', it: [['🗺️', '拼音 地圖（動畫＋遊戲）', 'phonics/map.html'], ['🗺️', '新版 拼音 地圖', 'phonics/map2.html']] },
    { ic: '🎮', nm: 'CVC 遊戲', it: [['🎮', 'CVC 遊戲', 'phonics/games.html'], ['🏁', '三年級 CVC 25 題', 'phonics/games.html?c25=3'], ['🏁', '四年級 CVC 25 題', 'phonics/games.html?c25=4']] }] }];
const TOP = [['', '老師看板', 'teacher/index.html'], ['⚡', '現場任務', 'live/host.html']];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const href = u => /^https?:/.test(u) ? u : R + u;
const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>預覽：總首頁 年級 資料夾（第七十二次）</title><style>
:root{--bg:#0B1026;--card:#141B3D;--fg:#fff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}
.pv{background:#FFD24A;color:#2A1A00;font-weight:900;text-align:center;padding:10px;font-size:clamp(18px,2.2vw,26px)}
.top{display:flex;gap:12px;justify-content:center;padding:14px;flex-wrap:wrap}
.top a{display:inline-flex;align-items:center;gap:8px;min-height:56px;padding:6px 22px;border-radius:18px;background:#22324A;color:#fff;font-weight:900;font-size:clamp(20px,2vw,26px);text-decoration:none;border:3px solid #6F86A6}
h1{text-align:center;margin:6px 0 4px;font-size:clamp(30px,3.6vw,46px)}
.sub{text-align:center;color:#C8D3F5;font-size:clamp(18px,1.9vw,24px);margin-bottom:14px}
.gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;padding:0 18px;max-width:1500px;margin:0 auto}
.gb{min-height:170px;border-radius:26px;border:4px solid var(--c);background:linear-gradient(160deg,color-mix(in srgb,var(--c) 30%,#141B3D),#141B3D);color:#fff;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;transition:transform .2s}
.gb .i{font-size:clamp(52px,6vw,80px);line-height:1}.gb b{font-size:clamp(30px,3.4vw,44px)}.gb small{font-size:clamp(16px,1.6vw,20px);color:#DDE6FF}
.gb.on{transform:translateY(-4px);box-shadow:0 0 0 4px #fff,0 0 34px var(--c)}
.gb:active{transform:scale(.97)}
.fdw{max-width:1500px;margin:18px auto 30px;padding:0 18px}
.fds{display:grid;align-items:start;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.fd{border-radius:22px;background:var(--card);border:3px solid #34406E;overflow:hidden}
.fd>button{width:100%;display:flex;align-items:center;gap:12px;min-height:76px;padding:8px 18px;border:0;background:transparent;color:#fff;font-family:inherit;font-size:clamp(24px,2.4vw,32px);font-weight:900;cursor:pointer;text-align:left}
.fd>button .n{margin-left:auto;font-size:.7em;color:#FFD24A}
.fd>button .ar{transition:transform .25s}
.fd.open{border-color:var(--c)}.fd.open>button .ar{transform:rotate(90deg)}
.fd .its{display:none;padding:4px 14px 16px;gap:10px;flex-direction:column}
.fd.open .its{display:flex;animation:fdIn .3s ease}
@keyframes fdIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.its a{display:flex;align-items:center;gap:10px;min-height:58px;padding:6px 16px;border-radius:16px;background:#1E2752;color:#fff;text-decoration:none;font-size:clamp(20px,2vw,26px);font-weight:700}
.its a:hover,.its a:focus{background:#2C3870}
.hint{text-align:center;color:#C8D3F5;font-size:clamp(18px,1.8vw,24px);margin:18px}
@media (max-width:800px){.gr{grid-template-columns:1fr}.gb{min-height:110px;flex-direction:row;gap:16px}}
</style></head><body>
<div class="pv">👀 預覽：總首頁 改成「年級 資料夾」（老師 說「同意」才 換 總首頁；現在 的 總首頁 沒有 動）</div>
<div class="top">${TOP.map(t => `<a href="${href(t[2])}">${t[0]} ${esc(t[1])}</a>`).join('')}</div>
<h1>英文 學習 網站</h1><div class="sub">① 點 年級 ➜ ② 點 資料夾 ➜ ③ 點 要 上 的 內容</div>
<div class="gr">${DATA.map(g => `<button class="gb" data-g="${g.k}" style="--c:${g.col}"><span class="i">${g.ic}</span><b>${esc(g.nm)}</b><small>${g.fd.map(f => esc(f.nm)).join('・')}</small></button>`).join('')}</div>
<div class="fdw" id="fdw"><div class="hint">👆 先 點 上面 的 年級</div></div>
<script>
var D=${JSON.stringify(DATA.map(g => ({ k: g.k, nm: g.nm, col: g.col, fd: g.fd.map(f => ({ ic: f.ic, nm: f.nm, it: f.it.map(x => [x[0], x[1], href(x[2])]) })) })))};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function show(k){var g=D.filter(function(x){return x.k===k})[0];if(!g)return;try{localStorage.setItem('hubg',k)}catch(e){}
  [].forEach.call(document.querySelectorAll('.gb'),function(b){b.classList.toggle('on',b.getAttribute('data-g')===k)});
  document.getElementById('fdw').innerHTML='<div class="fds" style="--c:'+g.col+'">'+g.fd.map(function(f,i){return '<div class="fd'+(i===0?' open':'')+'"><button type="button"><span class="ar">▶</span><span>'+f.ic+' '+esc(f.nm)+'</span><span class="n">'+f.it.length+' 個</span></button><div class="its">'+
    f.it.map(function(x){return '<a href="'+esc(x[2])+'"'+(/^https?:/.test(x[2])?' target="_blank" rel="noopener"':'')+'>'+x[0]+' '+esc(x[1])+'</a>'}).join('')+'</div></div>'}).join('')+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest('.gb');if(b){show(b.getAttribute('data-g'));return}
  var f=e.target.closest('.fd>button');if(f)f.parentNode.classList.toggle('open')});
try{var k0=localStorage.getItem('hubg');if(k0)show(k0)}catch(e){}
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
/* 量：連結 都 存在 */
let bad = [];
DATA.forEach(g => g.fd.forEach(f => f.it.forEach(x => { if (/^https?:/.test(x[2])) return; const p = path.join(__dirname, '..', '..', decodeURIComponent(x[2].split('?')[0])); if (!fs.existsSync(p)) bad.push(x[2]); })));
console.log(bad.length ? '✗ 連結 不存在：' + bad.join(', ') : 'C79 預覽 ok：連結 都 存在');
