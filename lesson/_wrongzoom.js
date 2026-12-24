/* lesson/_wrongzoom.js — 2026-12-10 第九十七次（老師：答錯頁 點 字母 ＝ 甲「答錯頁 的 字 旁邊 也 放〔🔍〕＝ 秒懂 頁」）
 *   ⚠ 2026-12-10 第九十八次 改：答錯頁 一 出現 就 看得到 每 個 字 的〔🔍〕，點 ＝ 馬上 秒懂 頁（下面 舊 的 說明 作廢）。
 *   ＋老師 同 一次：〔🔍〕不可以 干擾 學生 專心 ➜ 答錯頁 平常 **一個〔🔍〕都 沒有**；
 *   學生 點 一個 英文 字（照舊 唸，第九十四次）以後，那 個 字 右上角 才 出現 小〔🔍〕5 秒 ＝ 點 它 打開 秒懂 頁
 *   （lesson/_wpop.js：大 字母、點 字母 ＝ 唸 那 個 聲音、雙語 注音／KK／IPA、🔤 拼讀）。
 *   字 的 資料 ＝ lesson/zyall.js（第一次 點〔🔍〕才 下載，不 拖慢 遊戲）。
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
function writeAll() { const M = words(); fs.writeFileSync(path.join(__dirname, 'zyall.js'), '/* 自動 產生：node lesson/_wrongzoom.js（lesson/_zy.js 的 全部 字）*/window.ZYMAP=Object.assign(window.ZYMAP||{},' + JSON.stringify(M) + ');window.__ZYALL=1;'); return M; }
let LIST = null;
const JS = function (SEL, LIST, ALL) {
  var L = {}; LIST.forEach(function (w) { L[w] = 1; });
  var has = function (w) { var x = String(w || '').replace(/’/g, "'").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ''); if (!x || /_/.test(x)) return false; var f = function (y) { return L[y] || L[y.toLowerCase()]; }, m = /^(.+?)('.+)$/.exec(x); return !!(f(x) || (m && f(m[1]) && f(m[2]))); };
  var wordOf = function (g) { var b = g.querySelector('b'), w = (b || g).textContent.trim().replace(/[.,!?。？！]+$/, ''); var p = g.previousElementSibling;
    if (/^['’]/.test(w) && p && p.querySelector('b')) w = p.querySelector('b').textContent.trim().replace(/[.,!?]+$/, '') + w; return w; };
  var zhOf = function (g) { var i = g.querySelector('i'); return i ? i.textContent.trim() : ''; };
  var load = function (cb) { if (window.__ZYALL) { cb(); return; } var s = document.createElement('script'); s.src = ALL; s.onload = cb; s.onerror = cb; document.head.appendChild(s); };
  /* 2026-12-10 第九十八次（老師 第 1 點：為什麼 要 先 點 字、停 5 秒？太 麻煩）➜ 答錯頁 一 出現（第一百一十五次 老師：〔🔍〕回來，一直 看得到），每 個 查得到 的 英文 字 右上角 就 有 金色〔🔍〕；
     點〔🔍〕＝ 馬上 打開 秒懂 頁（字 資料 在 答錯頁 出現 的 時候 就 先 在 背後 下載 好，點 了 不用 等）。點 字 本身 照舊 唸（第九十四次）。 */
  var mk = function (g, w) { if (getComputedStyle(g).position === 'static') g.style.position = 'relative';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'wrz'; b.setAttribute('aria-label', '秒懂 ' + w); b.setAttribute('data-wrz', w);
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>';
    var stop = function (ev) { ev.stopPropagation(); }; b.addEventListener('pointerdown', stop); b.addEventListener('touchstart', stop, { passive: true });
    g.appendChild(b);
    /* 不 超出 畫面（字 在 最 上面／最 右邊 的 時候 往 裡面 推；外面 可能 有 zoom／放大 動畫 ➜ 動畫 結束 再 量）*/
    var tx = 0, ty = 0, fit = function () { if (!b.parentNode) return;
      for (var k = 0; k < 3; k++) { var r = b.getBoundingClientRect(); if (!r.width) break; var dx = Math.min(0, innerWidth - 4 - r.right) + Math.max(0, 4 - r.left), dy = Math.max(0, 4 - r.top) + Math.min(0, innerHeight - 4 - r.bottom);
        if (!dx && !dy) break; var zf = b.offsetWidth ? r.width / b.offsetWidth : 1; tx += dx / (zf || 1); ty += dy / (zf || 1); b.style.translate = tx + 'px ' + ty + 'px'; } };
    fit(); setTimeout(fit, 300); setTimeout(fit, 800); setTimeout(fit, 1600); };
  var pend = 0, scan = function () { pend = 0; var L0 = document.querySelectorAll(SEL), any = 0;
    for (var k = 0; k < L0.length; k++) { var g = L0[k]; if (g.querySelector(':scope > .wrz') || !g.offsetParent) continue; var w = wordOf(g); if (!/[A-Za-z]/.test(w) || !has(w)) continue; mk(g, w); any = 1; }
    if (any) load(function () {}); };
  var kick = function () { if (!pend) { pend = 1; setTimeout(scan, 60); } };
  if (window.MutationObserver) new MutationObserver(kick).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style'] });
  setInterval(kick, 1500);
  document.addEventListener('click', function (e) { var t = e.target; if (!t.closest) return; var b = t.closest('.wrz'); if (!b) return;
    e.stopPropagation(); e.preventDefault(); var g = b.parentNode, w = b.getAttribute('data-wrz'), z = g ? zhOf(g) : '';
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (er) { }
    try { if (window.WPUNLOCK) WPUNLOCK(); } catch (er) { }   /* 第一百五十次：iPad 只有手指點的那一刻可以解鎖聲音，字典下載完就來不及了 */
    load(function () { if (window.WPOP) window.WPOP(w, z, ''); }); }, true);
};
function inject(html, outFile) {
  if (!LIST) LIST = Object.keys(words());
  if (html.indexOf('/* 🔍 lesson/_wrongzoom.js */') >= 0) return html;
  const dir = path.dirname(outFile), rel = p => path.relative(dir, p).split(path.sep).join('/');
  /* 2026-12-13 第一百一十六次（老師：〔🔍〕很 小、很 淡，嚴禁 干擾）：看得到 的 只有 約 15px 很 淡 的 金色 小 圓；點 的 範圍 30px 透明 */
  const css = '<style>.wrz{position:absolute;z-index:8;top:0;right:0;transform:translate(44%,-48%);width:30px;height:30px;min-width:30px;padding:0;border:0;border-radius:50%;' +
    'background:transparent;color:rgba(150,100,0,.45);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:none;animation:wrzIn .25s ease-out;-webkit-tap-highlight-color:transparent}' +
    '.wrz svg{width:11px;height:11px;padding:2px;box-sizing:content-box;border-radius:50%;background:rgba(255,210,74,.16);pointer-events:none}.wrz:active svg{background:rgba(255,210,74,.6)}@keyframes wrzIn{from{opacity:0}}' +
    (html.indexOf('/* 🔍 lesson/_wpop.js */') >= 0 ? '' : WP.CSS) + '</style>';
  const pop = html.indexOf('/* 🔍 lesson/_wpop.js */') >= 0 ? '' : '<script>window.WPZOOM=1;</script>' + WP.html(rel(path.join(ROOT, 'phonics', 'au')) + '/');
  const js = '<script>/* 🔍 lesson/_wrongzoom.js */(' + JS.toString() + ')(' + JSON.stringify(SEL) + ',' + JSON.stringify(LIST) + ',' + JSON.stringify(rel(path.join(__dirname, 'zyall.js'))) + ');</script>';
  const k = html.lastIndexOf('</body>'); if (k < 0) throw new Error('🔍 答錯頁：找不到 </body>：' + outFile);
  return html.slice(0, k) + css + pop + js + html.slice(k);
}
module.exports = { inject, writeAll, words, SEL };
if (require.main === module) { const M = writeAll(); console.log('lesson/zyall.js：' + Object.keys(M).length + ' 個 字'); }
