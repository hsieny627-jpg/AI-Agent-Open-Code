/* review2/_rc102.js — 2026-12-10 第一百零二次 ②：🏅 背誦 總驗收 丙（老師：寫完 短文 送出 時 也 提醒 一次；隔天 再 一次）
 * 2026-12-10 第一百零三次（老師：禮貌、正向、友善、精簡 的 提醒「請 背 短文」）：卡 上 只有 一句 話＋一句 小字＋一顆〔🏅 請背 短文〕（第一百零四次 老師 改字）。
 * story.html：小老師 評分 頁（sendAll 之後）出現 金色 卡〔🏅 現在 去 背〕➜ secret.html?g=13（第 13 個 遊戲，看 照片＋中文 把 自己 的 短文 說 出來）。
 * index.html（大廳）：昨天 以前 背 過 第 1 次、還 沒 背 第 2 次 ＝ 最 上面 金色 卡〔🏅 今天 再 背 一次〕。
 * 記錄 ＝ _secret.js 的 r2rc:號碼 {d1, d2}（第 13 個 遊戲 自己 記）。沒有 麥克風 的 瀏覽器 ＝ 不 提醒。*/
(function () {
  var today = function () { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  var me = function () { return window.SCID && /^\d{5}$/.test(String(SCID)) ? String(SCID) : ''; };
  var rc = function () { try { return JSON.parse(localStorage.getItem('r2rc:' + (me() || 'x')) || '{}'); } catch (e) { return {}; } };
  var mic = function () { try { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && !!(window.MediaRecorder || window.AudioContext || window.webkitAudioContext); } catch (e) { return false; } };
  var css = document.createElement('style'); css.textContent = '.rcrem{display:flex;flex-direction:column;align-items:center;gap:8px;width:min(100%,900px);margin:12px auto 4px;padding:14px 16px;border-radius:22px;border:4px solid #F5B829;background:linear-gradient(#3A2E0A,#241C06);color:#FFF3C4;text-align:center}' +
    '.rcrem b{font-size:clamp(24px,3.4vh,36px);color:#FFE07A}.rcrem span{font-size:clamp(19px,2.5vh,26px);line-height:1.45}' +
    '.rcrem a{display:flex;align-items:center;justify-content:center;min-height:68px;padding:6px 28px;border-radius:18px;background:linear-gradient(#FFE07A,#F5B829);color:#3A2600;font-size:clamp(24px,3.2vh,34px);font-weight:800;text-decoration:none;animation:rcp 1.2s ease-in-out infinite alternate}' +
    '@keyframes rcp{to{transform:scale(1.05);box-shadow:0 0 22px rgba(255,213,74,.75)}}';
  document.head.appendChild(css);
  /* 第一百四十九次：兩人 一台 ＝ 一個 一個 背（先 還 沒 背 的 那 一位）*/
  var rcUrl = function () { var I = window.ST && ST.ids && ST.ids.length > 1 ? ST.ids : window.R2M && R2M.ids ? R2M.ids() : []; if (I.length < 2) return 'secret.html?g=13'; var w = I[0]; try { if (JSON.parse(localStorage.getItem('r2rc:' + I[0]) || '{}').d1 && !JSON.parse(localStorage.getItem('r2rc:' + I[1]) || '{}').d1) w = I[1]; } catch (e) {} return 'secret.html?g=13&as=' + w; };
  var card = function (t, s, go) { var d = document.createElement('div'); d.className = 'rcrem'; d.id = 'rcRem'; d.innerHTML = '<b>' + t + '</b><span>' + s + '</span><a href="' + rcUrl() + '">' + go + '</a>'; return d; };
  if (/story\.html/.test(location.pathname) || document.getElementById('rate')) {
    var s0 = window.sendAll; if (typeof s0 !== 'function') return;
    window.sendAll = function () { var r, self = this, args = arguments; try { r = s0.apply(self, args); } finally { show(); } return r; };
    function show() { try { if (!mic()) return; var old = document.getElementById('rcRem'); if (old) old.remove();
        var o = rc(), again = o.d1 === today(), row = document.querySelector('#rate .row2');
        var c = card(again ? '😊 請 再 背 一次 短文' : '😊 寫得 很 棒！請 背 你 的 短文。', '看 照片 和 中文，試著 說 出來 就 好。', '🏅 請背 短文');
        if (row) row.parentNode.insertBefore(c, row.nextSibling); } catch (e) {} }
    return; }
  /* 大廳：隔天 再 背 一次 */
  var paint = function () { if (!mic()) return; var o = rc(), old = document.getElementById('rcRem'); if (old) old.remove(); if (!o.d1 || o.d1 === today() || o.d2) return;
    var at = document.querySelector('#lobby .r2x'); if (!at) return;
    at.parentNode.insertBefore(card('😊 請 再 背 一次 短文', '昨天 背得 很 好！今天 再 背 一次，會 記得 更 牢。', '🏅 請背 短文'), at); };
  paint(); setInterval(function () { var o = rc(); if (!!document.getElementById('rcRem') !== !!(o.d1 && o.d1 !== today() && !o.d2 && mic())) paint(); }, 2000);
})();
