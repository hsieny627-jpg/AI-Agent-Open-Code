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

/* 2027-01-01 老師訊息 190 第 9 點：整頁重新設計；內容、樣式都在 words/_hubfd.js（上面的 STEPS、GROUPS、card 是以前的，只留著參考） */
const HX = require('./_hubfd.js');
const HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>首頁</title>
<!-- 本檔由 words/_build_hub.js 產生，不要手改。 -->
<style>
@font-face{font-family:Andika;font-style:normal;font-weight:400;font-display:swap;src:url(words/fonts/andika-400.woff2) format("woff2")}
@font-face{font-family:Andika;font-style:normal;font-weight:700;font-display:swap;src:url(words/fonts/andika-700.woff2) format("woff2")}
${HX.CSS}</style>
${require('../score/_c25.js').hideLinks()}${require('../score/_cfin.js').hideLinks(3)}${require('../score/_cfin.js').hideLinks(4)}</head>
<body>
${require('../score/_client.js').home(0, '', 'school', 1)}
${HX.TOP}
${HX.HTML}
${HX.FOOT}
${HX.JS}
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
