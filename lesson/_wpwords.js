/* lesson/_wpwords.js — 2026-12-19 第一百三十一次（老師 選 甲：把 現在 的〔🔍〕加 到 還 沒有 的 地方）
 *   把 指定 元素 裡 的 每 一個 英文 字 包成 <span class="wpwd" data-w="字">，
 *   再 讓 lesson/_wpzoom.js 用 sel '.wpwd' 加〔🔍〕（點〔🔍〕＝ 現在 的 秒懂 頁）。
 *   用法（build）：html += '<script>' + require('../lesson/_wpwords.js')('#my .s.en, #opt .card b.en') + '</script>'（放 在 wpzoom 的 HTML 前面）
 *   畫面 重畫（innerHTML）以後 會 自己 再 包 一次；包 過 的 不 再 包 ➜ 不會 一直 互相 觸發。
 */
module.exports = function (sel) {
  const JS = function (SEL) {
    var busy = 0;
    function wrap() {
      if (busy) return; busy = 1;
      try {
        [].forEach.call(document.querySelectorAll(SEL), function (el) {
          var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), a = [], n;
          while ((n = tw.nextNode())) { var p = n.parentNode; if (!p || (p.closest && p.closest('.wpwd,.wpz,input,textarea'))) continue; if (/[A-Za-z]/.test(n.nodeValue)) a.push(n); }
          a.forEach(function (n) {
            var f = document.createDocumentFragment();
            n.nodeValue.split(/([A-Za-z][A-Za-z’'\-]*)/).forEach(function (s, i) {
              if (i % 2) { var e = document.createElement('span'); e.className = 'wpwd'; e.setAttribute('data-w', s); e.textContent = s; f.appendChild(e); }
              else if (s) f.appendChild(document.createTextNode(s));
            });
            n.parentNode.replaceChild(f, n);
          });
        });
      } catch (e) {}
      busy = 0;
    }
    if (window.MutationObserver) new MutationObserver(function () { wrap(); }).observe(document.body, { childList: true, subtree: true });
    wrap();
  };
  return '/* 🔍 lesson/_wpwords.js */(' + JS.toString() + ')(' + JSON.stringify(sel) + ');';
};
module.exports.CSS = '.wpwd{position:relative;display:inline-block}';
