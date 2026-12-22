/* score/_kw.js — 全站 錯題 分析 共用（2026-12-05 第七十二次 C2）
 * 老師：「錯題分析（含 ⚔️）：學生 答錯 的 關鍵字 用 紅底；正確 答案 的 關鍵字 用 最 顯著 的 底色；
 *        預設 正確 答案 的 英文 句子 和 中文 只 唸 1 次，另 加〔唸 2 次〕按鈕。」
 * KWM(你的答案 元素, 正確答案 的 每 一個 字 元素[, 取 英文 的 函式])：
 *   兩邊 一個 字 一個 字 比（不 分 大小寫、不 管 標點、’ ＝ '）：
 *   你 的 答案 裡 正確 答案 沒有 的 字 ➜ 紅底（.kwx）；正確 答案 裡 你 的 答案 沒有 的 字 ➜ 金黃 底＋發光（.kwok）。
 *   沒有 作答（時間 到）＝ 不 標。兩邊 字 都 一樣（只 是 順序 錯）＝ 不 標。
 *   get（可 不給）＝ 從 一個 字 元素 拿 英文；tg（可 不給）＝ 要 亮 的 元素（lesson：一個 字母 一個 <b>，整個 字 .lt 一起 亮）。
 * RP2([開／關])：〔🔁 唸 2 次〕記 在 這 台 平板（localStorage fbrep2），預設 關 ＝ 唸 1 次。
 * 網頁 用：頁面 的 <script> 裡 放 require('../score/_kw.js').JS（自己 帶 CSS）。
 */
const JS = function () {
  if (window.KWM) return;
  var st = document.createElement('style');
  st.textContent = '.kwx{background:#E53935!important;color:#fff!important;border-radius:.22em;padding:0 .14em;box-shadow:0 0 0 .06em #fff}' +
    'b.kwok,.kwok.kwself{background:#FFD400!important;color:#2A1A00!important;border-radius:.22em;padding:0 .12em;box-shadow:0 0 0 .07em #fff,0 0 .45em .1em rgba(255,212,0,.9);animation:kwP 5s ease-in-out infinite}' +
    'b.kwok u,.kwok.kwself u{color:#C4161C!important}' +   /* 第一百四十五次：金底 上 的 金字（第一個 字母）看不見 ➜ 紅字 */
    '@keyframes kwP{0%,100%{box-shadow:0 0 0 .07em #fff,0 0 .4em .08em rgba(255,212,0,.75)}50%{box-shadow:0 0 0 .07em #fff,0 0 .7em .2em rgba(255,212,0,.95)}}' +
    '.rp2{min-height:48px;padding:4px 16px;border-radius:14px;border:3px solid #6F86A6;background:#22324A;color:#fff;font-weight:900;font-size:clamp(18px,2.6vh,24px);font-family:inherit;cursor:pointer}' +
    '.rp2.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}';
  (document.head || document.documentElement).appendChild(st);
  var nz = function (w) { return String(w || '').replace(/[’‘]/g, "'").replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '').toLowerCase(); };
  var wd = function (s) { return String(s || '').replace(/[’]/g, "'").split(/[\s,.?!]+/).map(nz).filter(Boolean); };
  window.RP2 = function (v) { try { if (v !== undefined) localStorage.setItem('fbrep2', v ? '1' : ''); return localStorage.getItem('fbrep2') === '1'; } catch (e) { return false; } };
  window.RP2BTN = function () { return '<button class="rp2' + (RP2() ? ' on' : '') + '" type="button">🔁 唸 2 次</button>'; };
  window.KWM = function (you, rights, get, tg) {
    try {
      if (!you || !rights || !rights.length) return;
      get = get || function (e) { var b = e.querySelector('b'); return (b || e).textContent; };
      var R = [].slice.call(rights), rw = R.map(function (e) { return nz(get(e)); }), yt = you.cloneNode(true); [].forEach.call(yt.querySelectorAll('svg'), function (v) { v.parentNode.removeChild(v); });   /* 選 圖 的 題：圖 裡 的 zzz 不是 學生 的 答案 ➜ 不 標（不然 整句 都 變 金底）*/
      var yw = wd(yt.textContent);
      /* 縮寫 拆 成 兩格（Who＋’s，.ct）＝ 合 起來 比 */
      R.forEach(function (e, k) { if (k && e.classList.contains('ct')) { var j = k - 1; while (j > 0 && R[j].classList.contains('ct')) j--; rw[j] = rw[j] + rw[k]; for (var m = j + 1; m <= k; m++) rw[m] = rw[j]; } });
      if (!yw.length) return;
      var rs = {}, ys = {}; rw.forEach(function (w) { if (w) { rs[w] = 1; w.split(/\s+/).forEach(function (x) { rs[x] = 1; }); } });   /* 片語 一格（the living room）＝ 裡面 每 個 字 都 算（第一百四十五次）*/ yw.forEach(function (w) { ys[w] = 1; });
      /* 正確 答案 的 關鍵字 */
      R.forEach(function (e, k) { if (rw[k] && !ys[rw[k]] && !rw[k].split(/\s+/).every(function (x) { return ys[x]; })) { if (tg) { var z = tg(e); if (z) z.classList.add('kwok', 'kwself'); return; } var t = e.querySelector('b'); if (t) t.classList.add('kwok'); else e.classList.add('kwok', 'kwself'); } });
      /* 你 的 答案 的 關鍵字（文字 一個 字 一個 字 包 起來）*/
      var walk = function (n) { [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 1) { if (String(c.nodeName).toLowerCase() !== 'svg') walk(c); return; } if (c.nodeType !== 3) return;
        var t = c.nodeValue; if (!/[A-Za-z0-9]/.test(t)) return;
        var f = document.createDocumentFragment(), hit = 0;
        t.split(/(\s+)/).forEach(function (p) { var w = nz(p.replace(/[,.?!]+$/, ''));
          if (w && !rs[w]) { var m = document.createElement('span'); m.className = 'kwx'; m.textContent = p; f.appendChild(m); hit = 1; } else f.appendChild(document.createTextNode(p)); });
        if (hit) n.replaceChild(f, c); }); };
      walk(you);
    } catch (e) {}
  };
};
module.exports = { JS: '(' + JS.toString() + ')();' };
