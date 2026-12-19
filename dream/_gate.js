/* dream/_gate.js — 2026-12-17 第一百二十四次：🌟 我 的 夢想「一班 一班 開」的 鎖（window.DRG）。runtime 只寫 ES5。
 * 老師 在 dream/teacher.html〔🔓 每 一班 開放〕（或 ⚡ 現場任務〔🌟 我 的 夢想〕資料夾）設定，存 Firebase rooms/9000/dropen/班：
 *   沒有 ＝ 🔒 不 開／'1' ＝ 🙋 一人 一台 平板／'2' ＝ 👥 兩人 一台 平板；後面 加 'p' ＝ 這 一班 要 做 📝 前測／後測＋問卷（'1p'、'2p'）。
 * 學生 是 哪 一班 ＝ 這 台 登入 的 號碼（3、4 年級 都 可以）。**一人／兩人 是 老師 事前 決定 的，學生 不能 選。**
 * 老師 電腦（localStorage t25ok）／量測 window.__DROPEN ＝ 全部 打得開（模式 ＝ localStorage drtmode、前後測 ＝ drtpp，老師 自己 試 用）。
 * 量測 旗標：__DROPEN（當 老師）、__DRSTU（強迫 當 學生）、__DRCONF（{班:'2p'}，不 問 Firebase）、__DRID（假 的 登入 號碼）。
 * tag(lock)：lock ＝ 1 ➜ 沒 開 的 班／沒 登入 ＝ 整頁 蓋住（write.html、how.html、test.html）；0 ＝ 只 提供 DRG（大廳 自己 畫）。 */
const fs = require('fs'), path = require('path');
const DB = String((/LIVE_DB\s*=\s*'([^']*)'/.exec(fs.readFileSync(path.join(__dirname, '..', 'live', 'fb.js'), 'utf8')) || [])[1] || '');
const CLS = { 3: ['304', '307', '311'], 4: ['400', '402', '406', '409', '410'] };
function gateFn(DB, LOCK) {
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  function tpc() { try { return !window.__DRSTU && (!!window.__DROPEN || +localStorage.getItem('t25ok') > Date.now()); } catch (e) { return false; } }
  /* 2026-12-19 第一百三十三次（老師：我 以 學生 身分 登入，畫面 竟然 出現 老師 專區 和 要 藏 的 選項）：老師 電腦（tpc）**有 學生 號碼 登入 ＝ 看到 的 跟 學生 一模一樣**（tch ＝ false）；
   * 沒 登入 才 是 老師 的 樣子。老師 電腦 上 的 學生 樣子：那 一班 還 沒 開 ＝ 用 老師 的「試」設定（沒 登入 時 大廳 上面 的〔試：…〕三顆；前後測 預設 關，免得 老師 試 的 前測 存 到 真的 學生 號碼）；不 寫進 Firebase（tpc）。量測 __DROPEN ＝ 照舊 一直 當 老師。*/
  function tch() { try { if (window.__DRSTU) return false; if (window.__DROPEN) return true; return +localStorage.getItem('t25ok') > Date.now() && !me(); } catch (e) { return false; } }
  function me() { var id = window.__DRID || window.SCID; if (!/^[34]\d{4}$/.test(String(id || '')) && typeof window.scLogin !== 'function') { try { id = JSON.parse(ls('score_last') || '""'); } catch (e) { id = ''; } }
    return /^[34]\d{2}(0[1-9]|[12]\d|30)$/.test(String(id || '')) ? String(id) : ''; }
  function conf() { if (window.__DRCONF) return window.__DRCONF; try { return JSON.parse(ls('dropen') || '{}') || {}; } catch (e) { return {}; } }
  function val(v) { v = String(v || ''); var m = v.charAt(0) === '2' ? 2 : v.charAt(0) === '1' ? 1 : 0; return m ? { m: m, pp: /p/.test(v) } : null; }
  /* 現在 的 狀態：t ＝ 老師、id、cls、op ＝ {m:1|2, pp} 或 null（沒 開）*/
  function state() { var T = tch(), id = me(), cls = id ? id.slice(0, 3) : '', TR = { m: ls('drtmode') === '2' ? 2 : 1, pp: ls('drtpp') === '1' }, op = T ? TR : (cls ? val(conf()[cls]) : null); if (!T && cls && !op && tpc()) { op = TR; op.trial = 1; }
    /* 第一百三十一次（老師 選 甲）：兩人 一台 的 班，🏠 回家 時間 自動 變 一人 一台（跟 review2/_map121.js 同 一個 規則；量測 window.__DRNOW）*/
    if (!T && op && op.m === 2 && (function (id, K) { var t = window[K]; if (t == null) { if (window.__R2TM || window.__DRCONF) return false; t = Date.now(); } var d = new Date(+t + 8 * 36e5), wd = d.getUTCDay(), m = d.getUTCHours() * 60 + d.getUTCMinutes(); if (wd === 0 || wd === 6 || m < 480) return true; if (wd === 2 && String(id).slice(0, 3) === '400') return m >= 1050; return m >= (wd === 3 || wd === 5 ? 760 : 960); })(id, '__DRNOW')) { op.m = 1; op.home = 1; }
    window.DRMODE = op ? op.m : 0; window.DRPP = op && op.pp ? 1 : 0; return { t: T, id: id, cls: cls, op: op }; }
  /* 問 Firebase：有 變 ＝ cb(true) */
  function refresh(cb) { if (window.__DRCONF || !DB || !window.fetch) { if (cb) cb(false); return; }
    try { fetch(DB + '/rooms/9000/dropen.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { v = v || {}; var s = JSON.stringify(v), ch = s !== (ls('dropen') || '{}'); ls('dropen', s); if (cb) cb(ch); }, function () { if (cb) cb(false); }); } catch (e) { if (cb) cb(false); } }
  window.DRG = { tch: tch, tpc: tpc, me: me, conf: conf, val: val, state: state, refresh: refresh, ls: ls };
  var s0 = state(); if (!LOCK || s0.t) return;
  var g3 = /[?&]g=3/.test(location.search) || s0.id.charAt(0) === '3', lob = (g3 ? 'g3/index.html' : 'index.html') + '?m=1';
  var css = '#drlock{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:24px;text-align:center;background:radial-gradient(circle at 50% 35%,#2B3A67,#0B1020);color:#fff;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}#drlock .lk{font-size:clamp(90px,18vh,160px);animation:drlk 1.6s ease-in-out infinite}#drlock b{font-size:clamp(34px,6vh,58px)}#drlock em{font-style:normal;font-size:clamp(22px,3.4vh,32px);color:#CFE0FF}#drlock a{display:inline-flex;align-items:center;justify-content:center;min-height:84px;padding:10px 40px;border-radius:26px;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 8px 0 #9A6B00;color:#3A2600;font-weight:900;font-size:clamp(28px,4.2vh,40px);text-decoration:none}@keyframes drlk{50%{transform:scale(1.08)}}';
  function lock() { if (document.getElementById('drlock')) return; var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); var d = document.createElement('div'); d.id = 'drlock';
    d.innerHTML = s0.id ? '<div class="lk">🔒</div><b>老師 還沒 開放</b><em>請 先 做 別 的 練習 喔！</em><a href="' + lob.replace('?m=1', '') + '">⬅ 回 大廳</a>' : '<div class="lk">🔑</div><b>請 先 登入</b><em>回 大廳，按〔🔑 按 這裡 登入〕</em><a href="' + lob + '">👉 去 登入</a>';
    document.body.appendChild(d); setInterval(function () { var a = document.querySelectorAll('audio'); for (var i = 0; i < a.length; i++) try { a[i].pause(); } catch (e) {} }, 400); }
  if (!s0.op) { if (document.body) lock(); else document.addEventListener('DOMContentLoaded', lock); }
  /* 第一百三十三次：開 了 前後測 的 班、這 台 還 沒 做 前測 ➜ 直接 打開 寫 短文／看懂 短文 ＝ 回 任務 地圖（地圖 會 帶 去 前測；換 平板 地圖 會 問 Firebase）*/
  else if (s0.op.pp && s0.id && !/(test|wall)\.html/.test(location.pathname) && !ls('drt:pre:' + s0.id) && !window.__DRNOPRE) { location.replace(lob); return; }
  if (s0.cls) refresh(function (ch) { if (!ch) return; var n = val(conf()[s0.cls]); if (JSON.stringify(n) !== JSON.stringify(s0.op)) location.reload(); });
}
/* 第一百三十三次（老師：嚴禁 出現「戰神之路」的 入口）：夢想 每 一頁 都 藏（登入 列、做完 一次 的 最後 一幕）*/
const tag = lock => '<style id="drnorpg">[data-rpg],.scH,.shgo{display:none!important}</style><script id="drgate">(' + gateFn.toString() + ')(' + JSON.stringify(DB) + ',' + (lock ? 1 : 0) + ');</script>';
module.exports = { tag, DB, CLS };
