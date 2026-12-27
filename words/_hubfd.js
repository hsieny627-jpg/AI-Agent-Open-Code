/* words/_hubfd.js — 2026-12-06 第七十三次（老師 第七十二次 第 6 題：總首頁「年級 資料夾」預覽 C79「同意 換」）
   總首頁 main ＝ ① 點 年級（三年級／四年級／自然 發音）➜ ② 點 資料夾 ➜ ③ 點 要 上 的 內容。內容 跟 預覽 C79 一樣（字卡 改名 CVC 字卡，第七十三次 第 3 點）。
   class 一律 hf- 開頭（不 跟 原本 首頁 的 .gr .gb 撞）；第 4 格 ＝ 加 的 class（c25／cfin3／cfin4：截止 以後 自動 藏，score/_c25.js、_cfin.js）。
   改 內容 只 改 這裡 ➜ node words/_build_hub.js */
const R = '';
const G3 = 'G3%20-%20L1%20+%20L2/';
const DATA = [
  { k: 'g3', ic: '', nm: '三年級', col: '#3FB6FF', fd: [
    { ic: '📘', nm: '第一、二課＋期中', it: [['🏠', '年級首頁', G3 + 'index.html'], ['💬', 'Unit 1 句型', G3 + 'unit1.html'], ['💬', 'Unit 2 句型', G3 + 'unit2.html'], ['👀', 'Sight Words', G3 + 'sight/index.html'], ['🔢', '數字 單字', G3 + 'numbers/index.html'], ['🎮', '職業 單字 網站', 'https://hsieny627-jpg.github.io/English-Jobs-New/index.html'], ['🧭', '職業 興趣 探險', 'https://hsieny627-jpg.github.io/English-Jobs-New/quiz.html'], ['🌟', '職業 代表 人物', 'https://hsieny627-jpg.github.io/English-Jobs-New/heroes.html'], ['⚡', '縮寫 動畫', G3 + 'contract.html'], ['⚖️', '比較', G3 + 'compare.html'], ['🎯', '暖身 24 題', G3 + 'warmup.html'], ['🎮', '10 種 遊戲', G3 + 'games.html'], ['📝', '三年級 複習（期中）', 'g3mid/index.html'], ['📱', '期中 25 題 闖關 QR', 'go25/index.html?g=3', 'c25']] },
    { ic: '📗', nm: '第三、四課＋期末', it: [/* 2026-12-27 老師 訊息 92 第 4 點、訊息 114 */ ['✍️', '期末句型：秒懂動畫＋25題', 'g3sent/index.html'], ['📗', '第三、四課 句型 動畫＋25 題', 'g3l34/index.html'], ['🌟', '我 的 夢想 動畫＋25 題＋寫 短文', 'dream/g3/index.html'], ['📗', '第三課 I’m tall. 動畫＋25 題', 'g3l3/index.html'], ['📑', '第三、四課 老師 上課 版', 'g3l34/teach/index.html'], ['📗', '第三、四課 單字', 'phonics/games.html?book=3'], ['🤖', '從 CVC 到 課本單字 25 題', 'phonics/go.html#g3'], ['🏁', '期末 25 題 闖關 QR', 'go25/fin.html?g=3', 'cfin3']] },
    { ic: '📘', nm: 'Review 1', it: [['💬', '句型', G3 + 'review1.html'], ['🃏', '單字', 'review1/index.html'], ['🕹️', '遊戲', 'review1/games.html'], ['🌍', '別的 國家 怎麼 說', G3 + 'sight/sight-world.html']] },
    { ic: '🏠', nm: '在家 複習', it: [['🏠', '三年級 在家 複習', 'g3-review/index.html']] }] },
  { k: 'g4', ic: '', nm: '四年級', col: '#FF9A3C', fd: [
    { ic: '📘', nm: '第一、二課＋期中', it: [['🏠', '年級首頁', 'sentences/index.html'], ['🔤', 'Unit 1 單字', 'words/index.html'], ['💬', 'Unit 1 句型', 'sentences/unit1.html'], ['💼', 'Unit 2 單字', 'words/jobs.html'], ['💬', 'Unit 2 句型', 'sentences/unit2.html'], ['🎮', '職業 單字 網站', 'https://hsieny627-jpg.github.io/English-Jobs-New/index.html'], ['🧭', '職業 興趣 探險', 'https://hsieny627-jpg.github.io/English-Jobs-New/quiz.html'], ['🌟', '職業 代表 人物', 'https://hsieny627-jpg.github.io/English-Jobs-New/heroes.html'], ['⚡', '縮寫 動畫', 'sentences/contract.html'], ['⚖️', '比較', 'sentences/compare.html'], ['🔤', '單字 20 題', 'words/quiz.html'], ['💬', '句型 22 題', 'sentences/warmup.html'], ['🎮', '10 種 遊戲', 'sentences/games.html'], ['📝', '四年級 複習（期中）', 'midterm/index.html'], ['📱', '期中 25 題 闖關 QR', 'go25/index.html?g=4', 'c25']] },
    { ic: '📗', nm: '第三、四課＋期末', it: [['✍️', '期末句型：秒懂動畫＋25題', 'g4sent/index.html'], ['📗', '第三、四課 句型 動畫＋25 題', 'g4l34/index.html'], ['🌟', '我 的 夢想 動畫＋25 題＋寫 短文', 'dream/index.html'], ['🎰', '夢想 拉霸機（上課 引起 動機）', 'dream/slot.html'], ['📑', '第三、四課 老師 上課 版', 'g4l34/teach/index.html'], ['📗', '第三、四課 單字', 'phonics/games.html?book=4'], ['🤖', '從 CVC 到 課本單字 25 題', 'phonics/go.html#g4'], ['🏁', '期末 25 題 闖關 QR', 'go25/fin.html?g=4', 'cfin4']] },
    { ic: '📘', nm: 'Review 1', it: [['💬', '句型', 'sentences/review1.html'], ['🃏', '單字', 'review1/index.html'], ['🕹️', '遊戲', 'review1/games.html'], ['🌍', '別的 國家 怎麼 說', 'sentences/world.html']] },
    /* 2026-12-13 第一百一十四次 老師（甲）：Review 2 先 隱藏 ➜ 總首頁 拿掉（第八十三次 放 的 🐾 Review 2 資料夾）。重新 開放 ＝ 把 下面 這 一行 放回來：
    { ic: '🐾', nm: 'Review 2', it: [['🐾', 'Review 2 About My Pet', 'review2/index.html']] }, */
    /* 2026-12-16 第一百二十一次（老師：Review 2 的 一秒 QR＋一鍵 複製 放 老師 總首頁）；學生 點 進去 ＝ 沒 開放 的 班 還是 鎖著 */
    { ic: '🐾', nm: 'Review 2', it: [['📱', '老師：QR＋一鍵 複製 網址', 'review2/qr.html'], ['🐾', 'Review 2 任務 地圖（About My Pet）', 'review2/index.html'], ['👩‍🏫', '老師 專區（🔓 開放、作品）', 'review2/teacher.html']] },
    { ic: '🏠', nm: '在家 複習', it: [['🏠', '四年級 在家 複習', 'g4-review/index.html']] }] },
  { k: 'ph', ic: '🔤', nm: '自然 發音', col: '#39D98A', fd: [
    /* 2026-12-24 第一百四十六次 第 1、2、3 點 */
    { ic: '🎮', nm: '拼字遊戲：從 CVC 到課本單字', it: [['🎬', '拼音的秘密（秒懂動畫）', 'phonics/go.html#secret'], ['👂', '短的字：c＋a＋t（10 題）', 'phonics/go.html#lab'], ['✂️', '長的字：bed＋room（10 題）', 'phonics/go.html#lab2'], ['🏁', '三年級單字 25 題闖關', 'phonics/go.html#g3'], ['🏁', '四年級單字 25 題闖關', 'phonics/go.html#g4'], ['🚀', '全部 秒懂 動畫（一條路）', 'phonics/map.html#ani']] },
    { ic: '🔤', nm: '字母 和 聲音', it: [['🃏', 'CVC 字卡', 'phonics/index.html'], ['🔤', '44 音 字卡', 'phonics/sounds.html']] },
    { ic: '🗺️', nm: '拼音 地圖', it: [['🗺️', '拼音 地圖（動畫＋遊戲）', 'phonics/map.html'], ['🗺️', '新版 拼音 地圖', 'phonics/map2.html']] },
    { ic: '🎮', nm: 'CVC 遊戲', it: [['🎮', 'CVC 遊戲', 'phonics/games.html'], ['🏁', '三年級 CVC 25 題', 'phonics/games.html?c25=3'], ['🏁', '四年級 CVC 25 題', 'phonics/games.html?c25=4']] }] }];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const CSS = `
#hub.hf{display:block;width:100%;max-width:1500px}
.hf-sub{text-align:center;color:#C8D3F5;font-size:clamp(18px,1.9vw,24px);margin:4px 0 14px;font-weight:700}
.hf-gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;padding:0 6px}
.hf-gb{--c:#3FB6FF;min-height:150px;border-radius:26px;border:4px solid var(--c);background:linear-gradient(160deg,color-mix(in srgb,var(--c) 30%,#141B3D),#141B3D);color:#fff;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;transition:transform .2s}
.hf-gb .i{font-size:clamp(50px,6vw,78px);line-height:1}.hf-gb b{font-size:clamp(30px,3.4vw,44px)}.hf-gb small{font-size:clamp(16px,1.6vw,20px);color:#DDE6FF;padding:0 8px;text-align:center}
.hf-gb.on{transform:translateY(-4px);box-shadow:0 0 0 4px #fff,0 0 34px var(--c)}.hf-gb:active{transform:scale(.97)}
.hf-w{margin:18px auto 20px;padding:0 6px}
.hf-fds{display:grid;align-items:start;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.hf-fd{border-radius:22px;background:#141B3D;border:3px solid #34406E;overflow:hidden}
.hf-fd>button{width:100%;display:flex;align-items:center;gap:12px;min-height:76px;padding:8px 18px;border:0;background:transparent;color:#fff;font-family:inherit;font-size:clamp(24px,2.4vw,32px);font-weight:900;cursor:pointer;text-align:left}
.hf-fd>button .hfn{margin-left:auto;flex:none;white-space:nowrap;font-size:.7em;color:#FFD24A}.hf-fd>button .hfar{transition:transform .25s}
.hf-fd.open{border-color:var(--c)}.hf-fd.open>button .hfar{transform:rotate(90deg)}
.hf-fd .its{display:none;padding:4px 14px 16px;gap:10px;flex-direction:column}
.hf-fd.open .its{display:flex;animation:hfIn .3s ease}
@keyframes hfIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.hf-fd .its a{display:flex;align-items:center;gap:10px;min-height:58px;padding:6px 16px;border-radius:16px;background:#1E2752;color:#fff;text-decoration:none;font-size:clamp(20px,2vw,26px);font-weight:700}
.hf-fd .its a:hover,.hf-fd .its a:focus{background:#2C3870}
.hf-xm{display:flex;margin:0 6px 12px}.hf-xm a{display:flex;align-items:center;justify-content:center;min-height:72px;border-radius:22px;text-decoration:none;color:#fff;border:3px solid #FFE3A0;background:linear-gradient(110deg,#0E6A44,#C21D33 55%,#8D1FB0);padding:6px 18px;box-shadow:0 0 22px rgba(255,200,110,.45)}.hf-xm .x1{flex:1;margin-right:12px}.hf-xm span{font-size:clamp(30px,3.2vw,44px);margin-right:10px}.hf-xm b{font-size:clamp(23px,2.5vw,34px)}.hf-xm small{font-size:clamp(16px,1.6vw,22px);margin-left:14px;color:#FFF2CE}
@media (max-width:640px){.hf-xm small{display:none}.hf-xm .x2 b{font-size:20px}}
.hf-hint{text-align:center;color:#C8D3F5;font-size:clamp(18px,1.8vw,24px);margin:18px}
@media (max-width:800px){.hf-gr{grid-template-columns:1fr}.hf-gb{min-height:100px;flex-direction:row;gap:16px}}
`;
const D = DATA.map(g => ({ k: g.k, nm: g.nm, col: g.col, fd: g.fd.map(f => ({ ic: f.ic, nm: f.nm, it: f.it.map(x => [x[0], x[1], x[2], x[3] || '']) })) }));
/* 2026-12-23 第一百四十六次（老師 第 11 點）：🎄 聖誕創意卡（12/24 上課用）；聖誕節過後要收起來 ＝ XMAS 改 false */
const XMAS = true;
const XM = XMAS ? '<div class="hf-xm"><a class="x1" href="xmas/index.html"><span>🎄</span><b>聖誕創意卡</b><small>做一張會說話的 3D 聖誕卡片</small></a><a class="x2" href="xmas/index.html?v=qr"><span>📱</span><b>QR</b></a></div>' : '';
const HTML = XM + '<div class="hf-sub">① 點 年級 ➜ ② 點 資料夾 ➜ ③ 點 要 上 的 內容</div><div class="hf-gr">' + DATA.map(g => '<button class="hf-gb" data-g="' + g.k + '" style="--c:' + g.col + '">' + (g.ic ? '<span class="i">' + g.ic + '</span>' : '') + '<b>' + esc(g.nm) + '</b><small>' + g.fd.map(f => esc(f.nm)).join('・') + '</small></button>').join('') +
  '</div><div class="hf-w" id="hfw"><div class="hf-hint">👆 先 點 上面 的 年級</div></div>';
const JS = `<script>(function(){var D=${JSON.stringify(D)};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function show(k){var g=D.filter(function(x){return x.k===k})[0];if(!g)return;try{localStorage.setItem('hubg',k)}catch(e){}
  [].forEach.call(document.querySelectorAll('.hf-gb'),function(b){b.classList.toggle('on',b.getAttribute('data-g')===k)});
  document.getElementById('hfw').innerHTML='<div class="hf-fds" style="--c:'+g.col+'">'+g.fd.map(function(f,i){return '<div class="hf-fd'+(i===0?' open':'')+'"><button type="button"><span class="hfar">▶</span><span>'+f.ic+' '+esc(f.nm)+'</span><span class="hfn">'+f.it.length+' 個</span></button><div class="its">'+
    f.it.map(function(x){return '<a href="'+esc(x[2])+'"'+(x[3]?' class="'+x[3]+'"':'')+(/^https?:/.test(x[2])?' target="_blank" rel="noopener"':'')+'>'+x[0]+' '+esc(x[1])+'</a>'}).join('')+'</div></div>'}).join('')+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.hf-gb');if(b){show(b.getAttribute('data-g'));return}
  var f=e.target.closest&&e.target.closest('.hf-fd>button');if(f)f.parentNode.classList.toggle('open')});
try{show(localStorage.getItem('hubg')||'g3')}catch(e){show('g3')}})();</script>`;
module.exports = { DATA, CSS, HTML, JS };
