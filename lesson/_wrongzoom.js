/* lesson/_wrongzoom.js — 2026-12-10 第九十七次（老師：答錯頁 點 字母 ＝ 甲「答錯頁 的 字 旁邊 也 放〔🔍〕＝ 秒懂 頁」）
 *   ＋老師 同 一次：〔🔍〕不可以 干擾 學生 專心 ➜ 答錯頁 平常 **一個〔🔍〕都 沒有**；
 *   學生 點 一個 英文 字（照舊 唸，第九十四次）以後，那 個 字 右上角 才 出現 小〔🔍〕5 秒 ＝ 點 它 打開 秒懂 頁
 *   （lesson/_wpop.js：大 字母、點 字母 ＝ 唸 那 個 聲音、雙語 注音／KK／IPA、🔤 拼讀）。
 *   字 的 資料 ＝ lesson/_zyall.js（第一次 點〔🔍〕才 下載，不 拖慢 遊戲）。
 * 用法（各 網站 build 最後）：html = require('…/lesson/_wrongzoom.js').inject(html, 輸出 檔案 的 完整 路徑)
 *   重新 產生 字 資料：node lesson/_wrongzoom.js
 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const WP = require('./_wpop.js');
/* 答錯頁 上 的 英文 字 格子（每 個 網站 的 答錯頁 用 的 class；第九十四次 點 字 會 唸 的 那 幾 種）*/
const SEL = '#miss .gls .gw,#fb .gls .gw,#fbx .gls .gw,#wf .gls .gw,#end .gls .gw,.w3 .w3c,.vgl .w,.miss .gls .gw,#wrv .gls .gw,.wrv .gls .gw';
function words() { const Z = require('./_zy.js'), CZ = require('./_cardzy.js'), BK = require('../phonics/_book.js'), M = {};
  [...new Set(Object.keys(Z.W || {}).concat(Object.keys(BK.W || {}), Object.keys(BK.WX || {})))].forEach(k => { let h = null; try { h = CZ.word(k); } catch (e) { } if (h) M[k] = h; }); return M; }
function writeAll() { const M = words(); fs.writeFileSync(path.join(__dirname, '_zyall.js'), '/* 自動 產生：node lesson/_wrongzoom.js（lesson/_zy.js 的 全部 字）*/window.ZYMAP=Object.assign(window.ZYMAP||{},' + JSON.stringify(M) + ');window.__ZYALL=1;'); return M; }
let LIST = null;
const JS = function (SEL, LIST, ALL) {
  var L = {}; LIST.forEach(function (w) { L[w] = 1; });
  var has = function (w) { var x = String(w || '').replace(/’/g, "'").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ''); if (!x || /_/.test(x)) return false; var f = function (y) { return L[y] || L[y.toLowerCase()]; }, m = /^(.+?)('.+)$/.exec(x); return !!(f(x) || (m && f(m[1]) && f(m[2]))); };
  var wordOf = function (g) { var b = g.querySelector('b'), w = (b || g).textContent.trim().replace(/[.,!?。？！]+$/, ''); var p = g.previousElementSibling;
    if (/^['’]/.test(w) && p && p.querySelector('b')) w = p.querySelector('b').textContent.trim().replace(/[.,!?]+$/, '') + w; return w; };
  var zhOf = function (g) { var i = g.querySelector('i'); return i ? i.textContent.trim() : ''; };
  var load = function (cb) { if (window.__ZYALL) { cb(); return; } var s = document.createElement('script'); s.src = ALL; s.onload = cb; s.onerror = cb; document.head.appendChild(s); };
  var cur = null, T = 0;
  var hide = function () { if (cur && cur.parentNode) cur.parentNode.removeChild(cur); cur = null; clearTimeout(T); };
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest || t.closest('#wpop')) return;
    if (t.closest('.wrz')) return;
    var g = t.closest(SEL); if (!g || t.closest('button')) return;
    var w = wordOf(g); if (!/[A-Za-z]/.test(w) || !has(w)) { hide(); return; }
    hide(); if (getComputedStyle(g).position === 'static') g.style.position = 'relative';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'wrz'; b.setAttribute('aria-label', '秒懂 ' + w);
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>';
    var stop = function (ev) { ev.stopPropagation(); }; b.addEventListener('pointerdown', stop); b.addEventListener('touchstart', stop, { passive: true });
    b.addEventListener('click', function (ev) { ev.stopPropagation(); ev.preventDefault(); var z = zhOf(g); hide();
      try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (er) { }
      load(function () { if (window.WPOP) window.WPOP(w, z, ''); }); });
    g.appendChild(b); cur = b; T = setTimeout(hide, 5000);
    /* 不 超出 畫面（字 在 最 上面／最 右邊 的 時候 往 裡面 推）*/
    var tx = 0, ty = 0, fit = function () { if (!b.parentNode) return;   /* 外面 可能 有 zoom／正在 放大 的 動畫 ➜ 量 三次 慢慢 推 進來；動畫 結束 再 量 一次 */
      for (var k = 0; k < 3; k++) { var r = b.getBoundingClientRect(); if (!r.width) break; var dx = Math.min(0, innerWidth - 4 - r.right) + Math.max(0, 4 - r.left), dy = Math.max(0, 4 - r.top) + Math.min(0, innerHeight - 4 - r.bottom);
        if (!dx && !dy) break; var zf = b.offsetWidth ? r.width / b.offsetWidth : 1; tx += dx / (zf || 1); ty += dy / (zf || 1); b.style.translate = tx + 'px ' + ty + 'px'; } };
    b.style.animation = 'none'; fit(); void b.offsetWidth; b.style.animation = ''; setTimeout(fit, 280); setTimeout(fit, 700);
  }, false);
};
function inject(html, outFile) {
  if (!LIST) LIST = Object.keys(words());
  if (html.indexOf('/* 🔍 lesson/_wrongzoom.js */') >= 0) return html;
  const dir = path.dirname(outFile), rel = p => path.relative(dir, p).split(path.sep).join('/');
  const css = '<style>.wrz{position:absolute;z-index:8;top:0;right:0;transform:translate(55%,-60%);width:36px;height:36px;min-width:36px;padding:0;border:0;border-radius:50%;' +
    'background:rgba(255,210,74,.92);color:#2A1D00;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.3);animation:wrzIn .25s ease-out;-webkit-tap-highlight-color:transparent}' +
    '.wrz svg{width:58%;height:58%;pointer-events:none}@keyframes wrzIn{from{transform:translate(55%,-60%) scale(.3);opacity:0}}' +
    (html.indexOf('/* 🔍 lesson/_wpop.js */') >= 0 ? '' : WP.CSS) + '</style>';
  const pop = html.indexOf('/* 🔍 lesson/_wpop.js */') >= 0 ? '' : '<script>window.WPZOOM=1;</script>' + WP.html(rel(path.join(ROOT, 'phonics', 'au')) + '/');
  const js = '<script>/* 🔍 lesson/_wrongzoom.js */(' + JS.toString() + ')(' + JSON.stringify(SEL) + ',' + JSON.stringify(LIST) + ',' + JSON.stringify(rel(path.join(__dirname, '_zyall.js'))) + ');</script>';
  const k = html.lastIndexOf('</body>'); if (k < 0) throw new Error('🔍 答錯頁：找不到 </body>：' + outFile);
  return html.slice(0, k) + css + pop + js + html.slice(k);
}
module.exports = { inject, writeAll, SEL };
if (require.main === module) { const M = writeAll(); console.log('lesson/_zyall.js：' + Object.keys(M).length + ' 個 字'); }
