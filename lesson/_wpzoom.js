/* lesson/_wpzoom.js — 第九十五次 E（老師 2026-12-10：1 乙、2 甲）
 *   句型卡（sentences／G3 - L1 + L2／g34）、Review 1 字卡、單字 網站、自然發音 字卡：
 *   點 字 ＝ 照舊 唸；字 旁邊 多 一個 小〔🔍〕（≧ 44px）＝ 打開 秒懂 頁（lesson/_wpop.js：雙語 注音、KK、IPA、中文、圖示）。
 *   只有 lesson/_zy.js 查得到 的 字 才 放〔🔍〕（查不到 的 字 印 在 build 的 最後 一行，一批 一批 加 進 _zy.js 的 W）。
 * 用法：const Z = require('…/lesson/_wpzoom.js')(這 一頁 全部 英文, 到 phonics/au/ 的 路, { sel: 要 加〔🔍〕的 元素, w: 從 元素 拿 字, zh, ic });
 *       CSS += Z.CSS；</body> 前 塞 Z.HTML；Z.miss ＝ 查不到 的 字
 */
const CZ = require('./_cardzy.js'), WP = require('./_wpop.js');
const MISS = new Set();
function split(s) { return String(s).replace(/’/g, "'").replace(/<[^>]*>/g, ' ').split(/[\s–—\/]+/).map(w => w.replace(/^[^A-Za-z']+|[^A-Za-z]+$/g, '')).filter(w => /^[A-Za-z][A-Za-z'\-]*$/.test(w)); }
module.exports = function (texts, base, o) {
  o = o || {}; const M = {}, miss = [];
  const add1 = w => { if (M[w] || M[w.toLowerCase()]) return true; const h = CZ.word(w); if (h) { M[w] = h; return true; } const lo = w.toLowerCase(), h2 = lo !== w && CZ.word(lo); if (h2) { M[lo] = h2; return true; } return false; };
  /* 一個 字 ＝ 整個 查 ➜ 有 - 的 拆開（yo-yos 整個 查得到）➜ 縮寫 拆 成 He ＋ ’s（’s ’m ’re ’t 在 _zy.js 裡）*/
  const add = w => add1(w) || (w.indexOf('-') > 0 && w.split('-').every(x => !x || add(x))) || (/^[A-Za-z]+'[A-Za-z]+$/.test(w) && (m => add1(m[1]) && add1(m[2]))(/^(.+?)('.+)$/.exec(w)));
  [].concat(texts).forEach(t => split(t).forEach(w => { if (!add(w)) { miss.push(w); MISS.add(w.toLowerCase()); } }));
  const CSS = WP.CSS +
    '.wpz{position:absolute;z-index:6;top:-.1em;right:-.15em;transform:translate(50%,-35%);width:46px;height:46px;min-width:46px;min-height:46px;padding:0;border-radius:50%;' +
    'border:3px solid #FFD24A;background:#13213F;color:#fff;font-size:22px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.45);font-family:inherit}' +
    '.wpz:active{transform:translate(50%,-35%) scale(.9)}.wpzh{position:relative}' + (o.css || '');
  const JS = function (SEL, WF, ZF, IF) {
    window.WPZOOM = 1; var Z = window.ZYMAP || {};
    var ok = function (w) { var p = String(w || '').replace(/’/g, "'").replace(/[.,?!]+$/g, '').split(/[\s-]+/).filter(Boolean); return p.length && p.every(function (x) { x = x.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ''); var f = function (y) { return Z[y] || Z[y.toLowerCase()]; }, m = /^(.+?)('.+)$/.exec(x); return !x || f(x) || (m && f(m[1]) && f(m[2])); }) && /[A-Za-z]/.test(w) && !/_/.test(w); };
    var deco = function () { [].forEach.call(document.querySelectorAll(SEL), function (t) {
      var w = WF(t), good = ok(w), b0 = t.querySelector(':scope > .wpz');   /* 同 一個 元素 換 字（自然發音 字卡）➜ 查得到 才 顯示 */
      if (b0) { b0.style.display = good ? '' : 'none'; return; } if (!good) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'wpz'; b.textContent = '🔍'; b.setAttribute('aria-label', '秒懂 ' + w);
      var stop = function (e) { e.stopPropagation(); }; b.addEventListener('pointerdown', stop); b.addEventListener('mousedown', stop); b.addEventListener('touchstart', stop, { passive: true });
      b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); try { if (window.sayStop) sayStop(); } catch (er) {} window.WPOP(WF(t), ZF(t), IF(t)); });
      t.classList.add('wpzh'); t.appendChild(b); }); };
    /* 卡片 被 引擎 縮小（transform）時〔🔍〕也 跟著 變小 ➜ 反過來 放大，畫面 上 永遠 ≧ 44px */
    var keep = function () { [].forEach.call(document.querySelectorAll('.wpz'), function (b) { var p = b.parentNode; if (!p || !p.offsetWidth) return; var r = p.getBoundingClientRect().width / p.offsetWidth; if (!r || !isFinite(r)) return;
      var base = parseFloat(b.getAttribute('data-px') || (b.setAttribute('data-px', b.offsetWidth || 44), b.offsetWidth || 44)), px = Math.max(base, Math.ceil(base / Math.min(1, r)));
      if (b.style.width !== px + 'px') { b.style.width = b.style.height = b.style.minWidth = b.style.minHeight = px + 'px'; b.style.fontSize = Math.round(px * .5) + 'px'; } }); };
    var d0 = deco; deco = function () { d0(); keep(); }; addEventListener('resize', function () { setTimeout(keep, 60); }); setInterval(keep, 700);
    var q = 0; var later = function () { if (q) return; q = 1; requestAnimationFrame(function () { q = 0; deco(); }); };
    if (window.MutationObserver) new MutationObserver(later).observe(document.body, { childList: true, subtree: true, characterData: true }); deco();
  };
  const fn = s => (s || 'function(t){return ""}');
  const HTML = '<script>window.ZYMAP=Object.assign(window.ZYMAP||{},' + JSON.stringify(M) + ');</script>' + WP.html(base) +
    '<script>/* 🔍 lesson/_wpzoom.js */(' + JS.toString() + ')(' + JSON.stringify(o.sel || '#card .tk[data-w]') + ',' + fn(o.w || 'function(t){return t.getAttribute("data-w")||""}') + ',' +
    fn(o.zh || 'function(t){var z=t.querySelector(".zh");return z?z.textContent.trim():""}') + ',' + fn(o.ic || 'function(t){var z=t.querySelector(".ic");return z?z.innerHTML:""}') + ');</script>';
  return { CSS, HTML, miss: [...new Set(miss)] };
};
module.exports.MISS = MISS;
