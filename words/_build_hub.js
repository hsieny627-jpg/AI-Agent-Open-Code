/* words/_build_hub.js — 首頁的產生器（產出專案根目錄的 index.html）
 *
 * 使用者 2026-09-20 指定：這一頁一律叫「首頁」，不再叫「課堂總入口」。
 *
 * 用法： node words/_build_hub.js
 *
 * 為什麼要這一頁（使用者 2026-09-19 指定，CLAUDE.md 待辦第 1 項）：
 * 各頁原本各自獨立，老師上課要記一堆網址。這一頁把整套課程照**上課順序**排好，
 * 老師只要記一個網址、一個 QR code：
 *   https://hsieny627-jpg.github.io/AI-Agent-Open-Code/
 * 其他每一頁右下角都有一顆「🏠 首頁」連回這裡（使用者 2026-09-20 指定）。
 *
 * 界線（不要跨過去）：
 *  - **這是一頁純連結頁**，只放連結與一句說明，不放任何教學內容。
 *  - **不要去改 `family-time-machine-ipad.html`**。那支 84KB 單檔 app 本來就能跑，
 *    動它風險高、花的額度也最多。總入口只是連過去。
 *  - 17 個單字的清單讀 `words/_words.json`（由 `_build.js` 產出），
 *    所以**新增或刪掉單字，跑一次 _build.js 再跑本檔就同步了**，不會走鐘。
 *
 * 版面規則：關著的時候（老師投影出來的樣子）**不可以出現捲軸**；
 * 按開「17 張單字卡」之後可以往下捲。`_verify.js` 會照這個規則量。
 */
const fs = require('fs'), path = require('path');
const NAMETAG = require('../sentences/_nametag').TAG;   /* 三年級的圖示 ＝ name 名牌（2026-09-27） */
const DIR = __dirname, ROOT = path.join(__dirname, '..');
const WORDS = JSON.parse(fs.readFileSync(path.join(DIR, '_words.json'), 'utf8'));

/* 2026-10-03 使用者指定：首頁簡化，三年級在上、四年級在下，每個年級照 words/_grades.js 的順序（2026-10-07 起 (1) Unit 1 … (9) 在家複習），
   內容寫在 words/_grades.js（年級首頁也用同一份）。下面的 STEPS／GROUPS／EXTRA 是舊版，留著給四年級單字首頁參考，首頁不再用。
   上課順序。href 一律相對於專案根目錄。
   2026-09-26 使用者指定：首頁分成「四年級」「三年級」兩區；
   四年級 ＝ (A) 家人（七站，照上課順序 1～7）、(B) 職業、(C) 四年級 句型；三年級 ＝ 一張卡（原「三年級 句型」）。 */
const STEPS = [
 { n: '1', ic: '🎯', t: '暖身 20 題', href: 'words/quiz.html',
   d: '四選一，小組討論後作答' },
 { n: '2', ic: '📖', t: '家人單字時光機', href: 'family-time-machine-ipad.html',
   d: '17 站：學習＋遊戲' },
 { n: '3', ic: '🃏', t: '17 張單字卡', href: '#cards',
   d: '點這裡展開' },
 { n: '4', ic: '🌳', t: 'Family tree 家庭樹', href: 'words/family-tree.html',
   d: '一次只亮一個家人' },
 { n: '5', ic: '🧩', t: '單字結構', href: 'words/parts.html',
   d: 'grand ＝ 大、-ther 尾巴' },
 { n: '6', ic: '📜', t: '單字故事', href: 'words/why.html',
   d: '家人單字為什麼長這樣' },
 { n: '7', ic: '🎬', t: 'About my family', href: 'about-my-family/index.html',
   d: '用英文介紹我的家人' }
];
const GROUPS = [
 { g: '四年級', rows: [
   { l: '👪 家人', cards: STEPS },
   /* 2026-09-27：四年級 單字首頁跟職業放同一列（多一列，直式 iPad 首頁就會有捲軸，量過） */
   { l: '🔤 單字', cards: [{ n: '', ic: '🔤', t: '四年級 單字首頁', href: 'words/index.html',
       d: '家人、職業、結構、故事、時光機' },
     { n: '', ic: '💼', t: '職業單字', href: 'words/jobs.html',
       d: 'student、teacher、doctor、farmer、nurse' },
     /* 2026-09-28 使用者第 8(1) 點：家人環遊世界獨立成一個主題（首頁直接一張卡） */
     { n: '', ic: '🌍', t: '家人單字環遊世界', href: 'words/world.html',
       d: '別國怎麼叫爸爸媽媽' }] },
   { l: '💬 句型', cards: [{ n: '', ic: '💬', t: '四年級 句型', href: 'sentences/index.html',
       d: 'Who’s he?／Is he a doctor?　＋ 🌍 環遊世界、📝 Review 1' }] }
 ] },
 { g: '三年級', rows: [
   { l: '<span style="font-size:.8em">' + NAMETAG + '</span>句型\n單字', cards: [{ n: '', ic: NAMETAG, t: '三年級', href: 'G3%20-%20L1%20+%20L2/index.html',
       d: 'What’s your name?／How old are you?　＋ 🔢 數字、👀 Sight Words、📝 Review 1' }] }
 ] }
];

/* 延伸與老師專用，放最下面一排小字，不搶版面 */
const EXTRA = [
 { t: '單字故事 ②', href: 'words/why-2.html' },
 { t: '更多字的故事', href: 'words/why-more.html' },
 { t: 'daughter 的 gh', href: 'words/daughter-gh.html' },
 { t: '哥哥還是弟弟', href: 'words/older-younger.html' },
 { t: '家庭樹 進階版（親戚）', href: 'words/family-tree-2.html' },
 { t: '🌍 家人單字環遊世界', href: 'words/world.html' }
];
const TEACHER = [
 { t: '📋 Kahoot 20 題與上架說明',
   href: 'https://github.com/hsieny627-jpg/AI-Agent-Open-Code/blob/main/kahoot_20_%E9%A1%8C%E7%9B%AE%E8%88%87%E4%B8%8A%E6%9E%B6%E8%AA%AA%E6%98%8E.md' },
 { t: '🎮 暖身題試玩一題', href: 'words/quiz-demo.html' },
 { t: '💾 離線版：沒有網路也能上課', href: 'offline.html' }
];

const card = (s) => s.href === '#cards'
 ? `<button class="card" id="cardsBtn" aria-expanded="false" aria-controls="cards">
   <span class="n">${s.n}</span><span class="ic">${s.ic}</span>
   <span class="t">${s.t} <span class="caret">▾</span></span><span class="d">${s.d}</span></button>`
 : `<a class="card" href="${s.href}">
   <span class="n">${s.n}</span><span class="ic">${s.ic}</span>
   <span class="t">${s.t}</span><span class="d">${s.d}</span></a>`;

const HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>首頁</title>
<!-- 本檔由 words/_build_hub.js 產生，不要手改。 -->
<style>
@font-face{font-family:Andika;font-style:normal;font-weight:400;font-display:swap;
 src:url(words/fonts/andika-400.woff2) format("woff2")}
@font-face{font-family:Andika;font-style:normal;font-weight:700;font-display:swap;
 src:url(words/fonts/andika-700.woff2) format("woff2")}

*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{min-height:100%}
body{margin:0;background:#000;color:#F2F2F2;
 font-family:Andika,-apple-system,"PingFang TC","Noto Sans TC",sans-serif;
 display:flex;flex-direction:column;align-items:center;justify-content:center;
 padding:clamp(8px,1.6vh,20px) clamp(14px,3vw,30px);overflow-x:hidden}

header{text-align:center;margin-bottom:clamp(6px,1.2vh,14px)}
h1{margin:0;font-size:clamp(26px,4.4vh,42px);font-weight:700;letter-spacing:.04em}
.sub{margin-top:6px;font-size:clamp(13px,1.9vh,17px);color:#9FB4C8;letter-spacing:.16em}
/* 首頁網址：老師只要記這一個（使用者 2026-09-20 指定寫在畫面上） */
.url{margin-left:12px;font-weight:400;font-size:clamp(11.5px,1.6vh,14px);color:#6F6F6F;letter-spacing:.02em}
.url b{color:#9E9E9E;font-weight:400}

/* 2026-09-26 分成四年級／三年級兩區（使用者指定）。關著的時候照樣不可以有捲軸 */
#hub{display:flex;flex-direction:column;gap:clamp(8px,1.4vh,14px);width:100%;max-width:1100px}
.grade{border:1px solid #1E1E1E;border-radius:20px;padding:clamp(8px,1.3vh,14px) clamp(10px,1.4vw,16px);
 background:#060606}
.grade h2{margin:0 0 clamp(6px,1vh,10px);font-size:clamp(20px,3.2vh,30px);color:#FFD66B;letter-spacing:.08em}
.row{display:flex;align-items:stretch;gap:clamp(8px,1.2vw,14px);margin-top:clamp(4px,.6vh,8px)}
.rl{flex:0 0 auto;white-space:pre-line;width:clamp(64px,8vw,92px);display:flex;align-items:center;justify-content:center;
 font-size:clamp(15px,2.2vh,20px);font-weight:700;color:#9FB4C8;text-align:center}
.rc{flex:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,100px),1fr));
 gap:clamp(7px,1.1vh,12px)}
.row:not(.many) .rc{grid-template-columns:1fr}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:clamp(8px,1.2vw,14px)}
@media (max-width:700px){.row{flex-direction:column}.rl{width:auto;justify-content:flex-start}.duo{grid-template-columns:1fr}}

.card{position:relative;display:flex;flex-direction:column;align-items:flex-start;
 gap:clamp(2px,.4vh,5px);text-align:left;text-decoration:none;cursor:pointer;
 background:linear-gradient(180deg,#0E0E0E 0%,#050505 100%);
 border:1px solid #2A2A2A;border-radius:16px;color:#F2F2F2;font-family:inherit;
 padding:clamp(8px,1.3vh,14px) clamp(9px,1.2vw,14px);
 min-height:clamp(78px,11vh,120px);transition:border-color .2s,transform .12s}
.row:not(.many) .card{min-height:0;flex-direction:row;align-items:center;gap:clamp(8px,1.2vw,14px)}
.row:not(.many) .t{white-space:nowrap}
.many .t{font-size:clamp(14px,2.1vh,19px)}
.card:hover{border-color:#9FB4C8}
.card:active{transform:scale(.985)}
.n{position:absolute;top:clamp(7px,1.2vh,12px);right:clamp(9px,1.2vw,14px);
 font-size:clamp(18px,2.8vh,26px);font-weight:700;color:#2E2E2E;line-height:1}
.ic{font-size:clamp(24px,3.8vh,36px);line-height:1.1}
.t{font-size:clamp(15px,2.3vh,21px);font-weight:700;letter-spacing:.02em}
.d{font-size:clamp(11.5px,1.6vh,14.5px);color:#9E9E9E;line-height:1.4}
.caret{color:#9FB4C8;font-size:.8em}
#cardsBtn[aria-expanded="true"] .caret{color:#F2F2F2}

#cards{display:none;grid-template-columns:repeat(auto-fit,minmax(min(100%,132px),1fr));
 gap:clamp(6px,1vh,10px);width:100%;max-width:1000px;margin-top:clamp(9px,1.5vh,15px)}
#cards.on{display:grid}
#cards a{display:flex;align-items:center;gap:8px;text-decoration:none;color:#F2F2F2;
 background:#101010;border:1px solid #2A2A2A;border-radius:13px;
 padding:clamp(8px,1.3vh,13px) clamp(9px,1.2vw,14px);min-height:52px}
#cards a:hover{border-color:#9FB4C8}
#cards .w{font-size:clamp(14px,2vh,18px);font-weight:700}
#cards .z{font-size:clamp(11px,1.5vh,13px);color:#8E8E8E;margin-left:auto}

${require('./_grades').CSS}${require('./_grades').CSS12}
/* 2026-10-07：兩個年級各 9 項（使用者第 11 點），iPad 橫放 1024×768 不可以有捲軸 ➜ 總首頁每一列壓扁一點（按鈕照樣 ≧ 44px 高） */
header{margin-bottom:clamp(4px,.7vh,10px)}
h1{font-size:clamp(24px,3.6vh,40px)}
.gl{gap:clamp(3px,.45vh,7px) clamp(8px,1.2vw,14px)}
.gr h2{margin-bottom:clamp(2px,.4vh,6px);font-size:clamp(19px,2.8vh,28px)}
.gi{padding:2px clamp(8px,1vw,12px);min-height:48px}
.gi .gb a{min-height:44px;padding:4px clamp(10px,1.3vw,15px)}
/* 2026-10-12 使用者 D 組第 3 點（D1 A、D2 A）：「首頁」右邊一顆金色會發光的〔👩‍🏫 老師看板〕，按了直接到密碼畫面；不擋學生（有密碼）；2026-10-16 C4 第 1 題：拿掉 👩‍🏫，只留字。（2026-10-17：這一句原本寫在註解外面，把 .tbtn 整條樣子吃掉了，量出來才修好） */
.tbtn{display:inline-flex;align-items:center;gap:.3em;vertical-align:middle;margin-left:.5em;text-decoration:none;
 font-size:clamp(18px,2.9vh,28px);font-weight:700;letter-spacing:.02em;line-height:1.1;color:#2A1A00;
 background:linear-gradient(#FFE07A,#E8A900);border-radius:999px;padding:clamp(5px,.8vh,9px) clamp(14px,1.6vw,22px);min-height:44px;
 box-shadow:0 0 0 3px #5A4300,0 0 18px #FFD54A88;animation:tglow 2.2s ease-in-out infinite}
.tbtn:active{transform:scale(.97)}
@keyframes tglow{50%{box-shadow:0 0 0 3px #5A4300,0 0 34px #FFD54ACC}}
@media (prefers-reduced-motion:reduce){.tbtn{animation:none}}
/* 2026-10-18 第十二次（老師 3）：學生 的〔⚡ 現場任務〕拿掉（學生 一律 掃 QR Code）；換成 老師 的〔⚡ 開 現場任務 大螢幕〕：橘紅色、醒目，跟 老師看板（金色）分得出來 */
.tbtn.lbtn{color:#fff;background:linear-gradient(#FF8A3D,#D9381E);box-shadow:0 0 0 3px #5A1A00,0 0 18px #FF6B3D99;animation:none}
@media (max-width:1300px){h1 .url{display:none}}
/* 2026-10-26 第二十七次 第 3 點：〔⚡ 開 現場任務 大螢幕〕➜〔⚡ 現場任務〕、〔四年級 期中複習〕➜〔四年級 複習〕（只改 總首頁 的 字） */
/* 2026-10-19 第十三次 3(11)：〔📝 四年級 期中複習〕只放 總首頁（老師 上課 用；在家複習 沒有） */
/* 2026-10-25 第二十四次：〔📝 三年級 複習〕（g3mid/，三年級期中考範圍 10 種遊戲）也只放 總首頁、不記成績 */
.tbtn .hx{white-space:pre}@media (max-width:1300px){.tbtn .hx{display:none}}
.tbtn .ix{white-space:pre}@media (max-width:1300px){.tbtn{margin-left:.3em;padding-left:11px;padding-right:11px;letter-spacing:0}.tbtn .ix{display:none}}  /* 2026-10-25：多了〔三年級 複習〕，iPad 橫放 一排 放得下 */
@media (max-width:1300px){body.scq .tbtn.mbtn{display:none}}  /* 問「請問 這是您嗎？」那一下（按 ✅ 以前）兩顆複習按鈕先收起來，總首頁才不會多一排、有捲軸 */
.tbtn.mbtn.g3m{background:linear-gradient(#38C7A3,#12806A);box-shadow:0 0 0 3px #0B4A3C,0 0 18px #38C7A399}
/* 2026-10-30 第三十四次 第 1～4 點：每個 年級 標題 旁邊〔📱 25 題 闖關 QR〕（go25/?g=3、?g=4；放 標題 那一行，總首頁 不 多 一行）*/
#hub .gr h2 a.h25{color:#FFB84A;border-bottom-color:#FFB84A}
#hub .gr h2 a.h25.hfin{color:#7FE3FF;border-bottom-color:#7FE3FF}
#hub .gr h2 a.l34{display:inline-block;font-size:clamp(18px,2.6vh,24px);font-weight:900;color:#0B1236;background:#5BE38C;border:3px solid #fff;border-radius:14px;padding:2px 14px;text-decoration:none;margin-left:.3em}   /* 2026-12-02 第六十七次：三年級 第三、四課 句型 動畫＋25 題 闖關（g3l34/）*/   /* 2026-11-26 第六十五次：〔🏁 期末 25 題 闖關 QR〕（go25/fin.html?g=3、?g=4）*/
#hub .gr h2 a.bkbig{display:inline-block;font-size:1.05em;color:#0B1236;background:#5BE38C;border:3px solid #fff;border-radius:14px;padding:4px 14px;text-decoration:none;margin:4px}
.tbtn.mbtn{white-space:nowrap;color:#fff;background:linear-gradient(#9C6BFF,#5A2BD6);box-shadow:0 0 0 3px #2A1070,0 0 18px #7C4DFF99;animation:none}
body.scin .lbtn{display:inline-flex}   /* 2026-11-18 第六十一次 老師：總首頁 加回〔⚡ 現場任務〕＝ 一直 都 在；學生 登入 了 ＝ 連到 學生 的 現場任務（live/index.html），沒 登入 ＝ 老師 大螢幕 */   /* 按鈕 變長了：窄的 螢幕 不放 網址（一行 放得下，不 多出 捲軸） */
/* 2026-10-12：四年級 Unit 2 那一列有 3 顆按鈕（含〔職業單字網站〕），標題被擠成三行、iPad 橫放多出 33px 捲軸 ➜ 只在總首頁：按鈕內距縮一點、標題兩行；矮的螢幕不放那一列的小字 */
.gi.b3w .gb{gap:5px}
.gi.b3w .gb a{padding:4px 9px;gap:3px}
.gi.b3w .gx b{font-size:clamp(14px,2.1vh,19px)}
.gi.b3w .gx b .gic{margin-right:3px}
@media (max-height:800px){.gi.b3w .gx i{display:none}.gi.b3w{padding-top:2px;padding-bottom:2px}}
footer{width:100%;max-width:1000px;margin-top:clamp(6px,1.2vh,16px);
 display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:center;align-items:center}
footer a{color:#7E7E7E;text-decoration:none;font-size:clamp(12px,1.7vh,14.5px);
 border-bottom:1px solid #242424;padding-bottom:1px}
footer a:hover{color:#9FB4C8;border-bottom-color:#9FB4C8}
footer .sep{color:#2A2A2A;font-size:12px}
/* 2026-11-19 第六十二次 老師 1-(2)：自然發音 右半邊 字 太 小、擠 在 一起 ➜ 一顆 一顆 大 按鈕（跟 年級 按鈕 一樣 大），一排 3 顆 */
.phg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(5px,.8vh,9px) clamp(8px,1vw,12px)}
@media (max-width:1000px){.phg{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:600px){.phg{grid-template-columns:repeat(2,minmax(0,1fr))}}
.gr.phm h2{margin-bottom:4px}
.phg a{display:flex;align-items:center;justify-content:center;text-align:center;text-decoration:none;color:#F2F2F2;background:#18222B;border:1px solid #3A4A58;border-radius:14px;
 padding:4px 10px;font-size:clamp(15px,2.2vh,20px);font-weight:700;min-height:44px;line-height:1.2}
.phg a.bkbig{color:#0B1236;background:#5BE38C;border:2px solid #fff}
</style>
${require('../score/_c25.js').hideLinks()}${require('../score/_cfin.js').hideLinks(3)}${require('../score/_cfin.js').hideLinks(4)}</head>
<body>
${require('../score/_client.js').home(0, '', 'school', 1)}
<header>
 <h1>首頁 <a class="tbtn" href="teacher/index.html">老師看板</a><span id="scbar" class="inl" hidden></span><a class="tbtn lbtn" href="live/host.html">⚡ 現場任務</a><a class="tbtn mbtn g3m" href="g3mid/index.html"><span class="ix">📝 </span>三年級 複習</a><a class="tbtn mbtn" href="midterm/index.html"><span class="ix">📝 </span><span class="hx">四年級 </span>複習</a> <span class="url">🔗 <b>hsieny627-jpg.github.io/AI-Agent-Open-Code</b></span></h1>
</header>

<main id="hub">
${require('./_grades').GRADES.map(G => require('./_grades').rows(G, '', 1).replace('年級首頁 ➜</a>', '年級首頁 ➜</a> <a class="h25 c25" href="go25/index.html?g=' + (/三/.test(G.g) ? 3 : 4) + '">📱 25 題 闖關 QR ➜</a> <a class="h25 hfin cfin' + (/三/.test(G.g) ? 3 : 4) + '" href="go25/fin.html?g=' + (/三/.test(G.g) ? 3 : 4) + '">🏁 期末 25 題 闖關 QR ➜</a>' + (/三/.test(G.g) ? ' <a class="l34" href="g3l34/index.html">📗 第三、四課 句型 動畫＋25 題 ➜</a>' : ' <a class="l34" href="g4l34/index.html">🏠 第三、四課 句型 動畫＋25 題 ➜</a>'))).join('\n')}
<section class="gr phm"><h2>🔤 自然發音 Phonics Master</h2><div class="phg">
<a class="bkbig" href="phonics/games.html?book=3">📗 三年級 第三、四課 單字</a><a class="bkbig" href="phonics/games.html?book=4">📗 四年級 第三、四課 單字</a>
<a href="phonics/index.html">🃏 字卡</a><a href="phonics/sounds.html">🔤 字母 和 聲音（44 音 字卡）</a><a href="phonics/games.html">🎮 CVC 遊戲</a>
<a href="phonics/games.html?c25=3">🏁 三年級 CVC 25 題 闖關</a><a href="phonics/games.html?c25=4">🏁 四年級 CVC 25 題 闖關</a>
<a href="phonics/map.html">🗺️ 拼音 地圖（動畫＋遊戲）</a><a href="phonics/map2.html">🗺️ 新版 拼音 地圖（▲▼）</a></div></section>
</main>

<footer>
${TEACHER.map(x => `<a href="${x.href}">${x.t}</a>`).join('<span class="sep">·</span>\n')}
</footer>

<script>(function(){function f(){var a=document.querySelector('.lbtn');if(a)a.href=document.body.classList.contains('scin')?'live/index.html':'live/host.html'}f();try{new MutationObserver(f).observe(document.body,{attributes:true,attributeFilter:['class']})}catch(e){}})()</script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'index.html'), HTML, 'utf8');

/* 四年級 單字首頁（使用者 2026-09-27 指定）：四年級所有單字頁的「🔤 單字首頁」都回這一頁。
   家人單字環遊世界獨立成一張卡。樣板跟 G3 的數字／Sight Words 首頁同一個（words/_section.js） */
const WH = require('./_section').indexHTML({
  font: 'fonts/', home: '../index.html', title: '🔤 四年級 單字首頁',
  sub: '家人　職業　結構　故事　環遊世界',
  links: [
    { ic: '🎯', t: '暖身 20 題', d: '四選一，小組討論後作答', href: 'quiz.html' },
    { ic: '📖', t: '家人單字時光機', d: '17 站：學習＋遊戲', href: '../family-time-machine-ipad.html' },
    { ic: '🃏', t: '17 張家人單字卡', d: '點這裡展開', cards: require('./_words.json').map(w => ({ f: w.f, zh: w.zh, icon: w.icon, href: w.f + '.html' })) },
    { ic: '🌳', t: 'Family tree 家庭樹', d: '一次只亮一個家人（進階版：親戚）', href: 'family-tree.html' },
    { ic: '🧩', t: '單字結構', d: 'grand ＝ 大、-ther 尾巴', href: 'parts.html' },
    { ic: '📜', t: '單字故事 ①', d: '家人單字為什麼長這樣', href: 'why.html' },
    { ic: '📜', t: '單字故事 ②', d: 'grandmother … wife', href: 'why-2.html' },
    { ic: '⏳', t: '單字時光機（家人 17 字）', d: '每一個字：拼法怎麼變？以前、今天大對比？哪個字母不唸了？', cards: require('./_words.json').map(w => ({ f: w.f, zh: w.zh, icon: '⏳', href: w.f + '-evo.html' })) },
    { ic: '⚔️', t: '1066：法文送給英文的字', d: 'uncle、aunt、cousin 為什麼是法文？cow 和 beef', href: 'french-1066.html' },
    { ic: '🌍', t: '家人單字環遊世界', d: '別的國家怎麼叫爸爸、媽媽、哥哥……', href: 'world.html' },
    { ic: '🗺', t: '英文的大旅行', d: '放大地圖：拼法和發音為什麼變成今天這樣', href: 'map-story.html' },
    { ic: '👪', t: '英德荷三兄弟', d: '為什麼英文、德文、荷蘭文這麼像？四組字母密碼', href: 'en-de-nl.html' },
    { ic: '💼', t: '職業單字', d: 'student、teacher、doctor、farmer、nurse', href: 'jobs.html' },
    { ic: '🔍', t: '更多字的故事', d: 'daughter 的 gh、tea、ketchup……', href: 'why-more.html' },
    /* 2026-10-07 使用者第 1 點：「哥哥還是弟弟」獨立成第 15 個主題 */
    { ic: '🧒', t: '哥哥還是弟弟', d: 'older／younger brother、sister', href: 'older-younger.html' }
  ]
});
fs.writeFileSync(path.join(DIR, 'index.html'), WH, 'utf8');
require('../go25/_build_fin.js')();   /* 2026-11-26 第六十五次：🏁 期末 25 題 闖關 QR 頁（go25/fin.html）跟著 總首頁 一起 build */
console.log('已產生 index.html（首頁）：三年級、四年級各 9 項（words/_grades.js）');
/* 2026-11-30 第六十六次：老師 審查 頁（期末 闖關 動畫＋題目＋答案）跟著 一起 做 */
require('../review/_build.js');
