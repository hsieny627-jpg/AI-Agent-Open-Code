/* review2/_andika.js — 第八十五次 老師：「Review 2 所有 的 英文 字體 改成 Andika」。
 * 每 個 review2 網頁（含 cards/）的 </head> 前面 放 一段 字型（Andika 只 有 拉丁 字母，中文 自動 用 下一個 字型）。
 * 每 個 build 最後 都 會 呼叫（require），也 可以 單獨 跑：node review2/_andika.js */
const fs = require('fs'), path = require('path');
const TAG = '<style id="r2andika">@font-face{font-family:Andika;src:url(%F%/andika-400.woff2) format("woff2");font-weight:400}@font-face{font-family:Andika;src:url(%F%/andika-700.woff2) format("woff2");font-weight:700 900}' +
  'html body,html body *{font-family:Andika,"PingFang TC","Noto Sans TC","Microsoft JhengHei","Heiti TC",sans-serif!important}' +
  /* 2026-12-19 第一百三十三次（老師：Review 2 嚴禁 出現「戰神之路」的 入口）*/ '[data-rpg],.scH,.shgo{display:none!important}</style>';
/* 2026-12-13 第一百一十四次 老師（甲）：Review 2 先 隱藏，學生 全部 看不到。
 * R2HIDE = 1 ＝ 學生 打開 任何 Review 2 頁 只 看到「🔒 老師 還沒 開放」；
 * 老師 專用（teacher.html、result.html、qr.html）不 鎖；在 這台 電腦 登入 過 老師看板（localStorage t25ok，30 天）也 打得開。
 * 要 重新 開放：R2HIDE 改 0，再 跑 node review2/_andika.js（或 任何 review2 build）。 */
const R2HIDE = 1, NOLOCK = /^(teacher|result|qr|retro|mysay|saysee|plansee|planshow|demo)\.html$/;   /* mysay（學生自己打號碼，開關 ＝ 老師專區⑤）、saysee（只有老師看板登入過的電腦）自己擋 */
/* 2026-12-13 第一百一十六次（老師 Q3 甲、Q4 甲）：Review 2 **一班 一班 開放**（老師 在 review2/teacher.html〔🔓 每 一班 開放〕設定，存 Firebase rooms/9000/r2open）：
 *   沒 設 ＝ 🔒 跟 以前 一樣 鎖著；'pp' ＝ 🧪 前測 ➜ 上課 ➜ 後測（406：真正 的 起點；這 一班 前後測、問卷 打開 ＝ window.R2MODE 'pp' ➜ _toff.js R2TOFF 0）；
 *   'rt' ＝ 🔁 作品 開放＋回溯 問卷（410／409／402：已經 練過，不 補 前測；比 第一次 vs 最近 一次）。
 *   學生 是 哪一班 ＝ 這台 登入 的 號碼（localStorage score_id_g4）；沒 登入 ＝ 請 先 登入。上次 的 設定 存 在 這台（r2open），先 照 它，Firebase 回來 不一樣 ＝ 重新 整理 一次。 */
const DB = String((/LIVE_DB\s*=\s*'([^']*)'/.exec(fs.readFileSync(path.join(__dirname, '..', 'live', 'fb.js'), 'utf8')) || [])[1] || '');
function lockFn(DB) {
  try { if (window.__R2OPEN || +localStorage.getItem('t25ok') > Date.now()) return; } catch (e) {}
  /* 第一百五十次：老師專區按〔🎬 大螢幕：全班影展〕➜ wall.html?show=班（12 小時內，只有按過那顆按鈕的電腦） */ try { if (/[?&]show=4\d\d/.test(location.search) && +localStorage.getItem('r2show') > Date.now()) return; } catch (e) {}
  var id = '', C = {}; try { id = String(JSON.parse(localStorage.getItem('score_id_g4') || '""') || ''); } catch (e) {} try { C = JSON.parse(localStorage.getItem('r2open') || '{}') || {}; } catch (e) {}
  if (window.__R2CLS) id = window.__R2CLS;
  var cls = /^4\d{4}$/.test(id) ? id.slice(0, 3) : '', m = cls && C[cls] || '';
  if (m) window.R2MODE = m;
  var css = '#r2lock{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:24px;text-align:center;background:radial-gradient(circle at 50% 35%,#2B3A67,#0B1020);color:#fff;font-family:Andika,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif}#r2lock .lk{font-size:clamp(90px,18vh,160px);animation:r2lk 1.6s ease-in-out infinite}#r2lock b{font-size:clamp(34px,6vh,58px)}#r2lock em{font-style:normal;font-size:clamp(22px,3.4vh,32px);color:#CFE0FF}#r2lock a{display:inline-flex;align-items:center;min-height:60px;padding:10px 30px;border-radius:999px;background:linear-gradient(135deg,#FFE07A,#FFB300);color:#3A2600;font-weight:700;font-size:clamp(24px,3.4vh,32px);text-decoration:none}@keyframes r2lk{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}';
  function go() { if (document.getElementById('r2lock')) return; var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); var d = document.createElement('div'); d.id = 'r2lock';
    var h = /home=1/.test(location.search) || !cls ? (/\/cards\//.test(location.pathname) ? '../../g4-review/index.html' : '../g4-review/index.html') : (/\/cards\//.test(location.pathname) ? '../../index.html' : '../index.html');
    d.innerHTML = cls ? '<div class=lk>🔒</div><b>老師 還沒 開放</b><em>請 先 練習 其他 主題 喔！</em><a href="' + h + '">🏠 回 首頁</a>' : '<div class=lk>🔑</div><b>請 先 登入</b><em>到〔在家 複習〕按〔🔑 先 登入〕，再 回來</em><a href="' + h + '">🔑 去 登入</a>';
    document.body.appendChild(d); setInterval(function () { try { speechSynthesis.cancel(); } catch (e) {} var a = document.querySelectorAll('audio'); for (var i = 0; i < a.length; i++) try { a[i].pause(); } catch (e) {} }, 400); }
  /* 2026-12-18 第一百二十六次（老師：學生 打開 大廳 網址 找不到 大廳）：還 沒 登入 ＝ 大廳 照樣 打開（大廳 自己 有〔🔑 登入〕大 按鈕），不再 叫 學生 去 在家複習 登入 */
  var lobby = /\/review2\/(index\.html)?$/.test(location.pathname);
  if (!m && !(lobby && !cls)) { if (document.body) go(); else document.addEventListener('DOMContentLoaded', go); }
  if (DB && window.fetch) fetch(DB + '/rooms/9000/r2open.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { v = v || {}; try { localStorage.setItem('r2open', JSON.stringify(v)); } catch (e) {} if (cls && (v[cls] || '') !== m) location.reload(); }, function () {});
}
const LOCK = '<script id="r2hide">(' + lockFn.toString() + ')(' + JSON.stringify(DB) + ');</script>';
/* 2026-12-28（老師訊息 128）：🎯 學習計畫單的帶路（_plan128.js）＝ 登入後第一步，放在會做任務的 5 頁 */
const PLAN = require('./_plan128.js')(DB), PLANP = /^(index|how|story|secret|test)\.html$/;
/* 2026-12-30（老師訊息 126 第 3 點）：🧭 評審體驗頁 demo.html 把這一頁放在框裡 ➜ 最先叫外面的 R2DEMO.install()（資料全部留在評審的瀏覽器裡、不連真的雲端）；平常打開（沒有框）＝ 什麼都不做 */
const DEMO = '<script id="r2demo">try{if(window.parent!==window&&window.parent.R2DEMO)window.parent.R2DEMO.install(window)}catch(e){}</script>';
function fix(file, fontDir) { let s = fs.readFileSync(file, 'utf8'); s = s.replace(/<script id="r2demo">[\s\S]*?<\/script>/, ''); if (path.basename(file) !== 'demo.html') s = s.replace(/<head>/i, m => m + DEMO); s = s.replace(/<style id="r2andika">[\s\S]*?<\/style>/, '').replace(/<script id="r2hide">[\s\S]*?<\/script>/, '').replace(/<script id="r2plg">[\s\S]*?<\/script>/, '');
  const t = TAG.replace(/%F%/g, fontDir) + (R2HIDE && !NOLOCK.test(path.basename(file)) ? LOCK : '') + (PLANP.test(path.basename(file)) && !/cards/.test(path.dirname(file)) ? PLAN : ''); if (!/<\/head>/i.test(s)) return 0; s = s.replace(/<\/head>/i, t + '</head>'); fs.writeFileSync(file, s); return 1; }
function run() { let n = 0; const D = __dirname;
  fs.readdirSync(D).filter(f => /\.html$/.test(f)).forEach(f => { n += fix(path.join(D, f), '../words/fonts'); });
  const C = path.join(D, 'cards'); if (fs.existsSync(C)) fs.readdirSync(C).filter(f => /\.html$/.test(f)).forEach(f => { n += fix(path.join(C, f), '../../words/fonts'); });
  return n; }
module.exports = run; run.R2HIDE = R2HIDE;
if (require.main === module) console.log('Andika：' + run() + ' 頁');
