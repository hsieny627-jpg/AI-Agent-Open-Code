/* score/_sortbar.js — 2026-12-22 第一百四十五次（老師 第一百四十二次 第 3-(1) 點）：每 一張「一班 的 成績表」上面 三顆 大 按鈕
 *   〔🔢 照 座號〕〔⬇ 高 ➜ 低〕〔⬆ 低 ➜ 高〕：排 的 是 正確率（沒有 正確率 欄 ＝ 平均／分數／最好／整列 分數 的 平均），一樣 就 比 答 的 題數；換 排法 每 一列 0.4 秒 滑 到 新 位置。
 *   原本 就 不是 照 座號 排 的 表（例：最近 練 的 在 最 上面）多 一顆〔🕒 最近 的 在 上面〕＝ 預設，不 改 老師 以前 指定 的 順序。選 的 排法 記 在 這台 電腦。
 * 用法：貼 進 網頁 就 好（自己 找 表：第 一欄 標題 是「座號／號碼」、至少 3 位 學生）；後來 才 畫 出來 的 表 也 會 自己 加上。
 *   不 加 的 表：已經 有 自己 的 排序 按鈕（data-vso、標題 可以 點 的 個人表）。只 換 列 的 順序，不 改 任何 資料。 */
const JS = function () {
  if (window.SORTB) return;
  var K = 'sortbar_m', st = document.createElement('style');
  st.textContent = '.sbr{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0 8px}.sbr button{min-height:54px;padding:6px 20px;border-radius:14px;border:3px solid #7A8CB8;background:#fff;color:#1B2A55;font-size:22px;font-weight:800;font-family:inherit;cursor:pointer;white-space:nowrap}' +
    '.sbr button.on{background:#FFD23C;border-color:#8A5A00;color:#2A1A00;box-shadow:0 3px 0 #8A5A00}.sbr span{font-size:20px;font-weight:700;opacity:.85}';
  (document.head || document.documentElement).appendChild(st);
  function tx(e) { return String(e ? e.textContent : '').replace(/[\s\u200b]+/g, ''); }
  function num(e) { if (!e) return null; var t = String(e.textContent || '').replace(/,/g, ''), m = /-?\d+(?:\.\d+)?/.exec(t); return m ? +m[0] : null; }
  function mode(nat) { var v = ''; try { v = localStorage.getItem(K + (nat ? '_n' : '')) || ''; } catch (e) {} return /^(seat|hi|lo|nat)$/.test(v) && (nat || v !== 'nat') ? v : nat ? 'nat' : 'seat'; }
  /* 表 ➜ {組：[學生 那 一列＋下面 跟著 的 細節 列], 上面 不動 的 列, 分數 在 哪 一欄} */
  function read(tb) { var rows = [].slice.call(tb.rows), hd = null, i, H;
    for (i = 0; i < rows.length && !hd; i++) if (rows[i].querySelector('th')) hd = rows[i]; if (!hd) return null;
    H = [].map.call(hd.cells, tx); if (!/^(座號|號碼)/.test(H[0] || '') || [].some.call(hd.cells, function (c) { return c.colSpan > 1; })) return null;
    var G = [], cur = null; rows.forEach(function (r) { if (r === hd) return; var c = r.cells[0], s = c && c.tagName === 'TD' && r.cells.length > 2 ? num(c) : null;
      if (s != null && /^\D{0,3}\d{1,5}\D{0,3}$/.test(tx(c))) { cur = { rs: [r], seat: s > 999 ? s % 100 + (Math.floor(s / 100)) * 1000 : s, i: G.length }; G.push(cur); } else if (cur && r.cells.length <= 2) cur.rs.push(r); else if (cur && !/平均|全班/.test(tx(c))) cur.rs.push(r); });
    if (G.length < 3) return null;
    var col = -1; for (i = 1; i < hd.cells.length; i++) if (hd.cells[i].className.indexOf('rd2on') >= 0) col = i; if (col < 0) [/正確率/, /平均/, /^(?:[^\u4e00-\u9fff]*)分數/, /最好/, /整篇/].some(function (re) { for (var k = 1; k < H.length; k++) if (re.test(H[k])) { col = k; return true; } return false; });
    var nq = -1; for (i = 1; i < H.length; i++) if (nq < 0 && /題數/.test(H[i])) nq = i;
    G.forEach(function (g) { var C = g.rs[0].cells, v = null, j, a = [], x; if (col >= 0) v = num(C[col]); else { for (j = 2; j < C.length; j++) { x = num(C[j]); if (x != null && x >= 0 && x <= 100 && !/進步/.test(H[j]) && (/(^|\s)(p[012]|hi|mid|lo)(\s|$)/.test(C[j].className) || /\d(%|分)/.test(tx(C[j])))) a.push(x); } v = a.length ? a.reduce(function (p, q) { return p + q; }, 0) / a.length : null; }
      g.v = v; var m = nq >= 0 && /(\d+)\s*[／/]\s*(\d+)/.exec(C[nq] ? C[nq].textContent : ''); g.n = m ? +m[2] : a.length; });
    if (!G.some(function (g) { return g.v != null; })) return null;
    return { G: G, hd: hd, lb: col >= 0 ? H[col].replace(/[^\u4e00-\u9fff]/g, '').slice(0, 8) : '整列 分數 的 平均', nat: tb.classList.contains('xt') || G.some(function (g, k) { return k && g.seat < G[k - 1].seat; }) }; }
  function order(T, m) { return T.G.slice().sort(function (a, b) { if (m === 'nat') return a.i - b.i; if (m === 'seat') return a.seat - b.seat || a.i - b.i;
    if (a.v == null || b.v == null) return (a.v == null) - (b.v == null) || a.seat - b.seat; return (m === 'hi' ? b.v - a.v || b.n - a.n : a.v - b.v || a.n - b.n) || a.seat - b.seat; }); }
  function put(T, m, ani) { var L = order(T, m), all = [], P = T.G[0].rs[0].parentNode, was = []; T.G.forEach(function (g) { g.rs.forEach(function (r) { was.push([r, ani ? r.getBoundingClientRect().top : 0]); }); });
    /* 上面 不動 的 列（標題、全班 平均）留在 原位：從 第 一位 學生 原本 的 位置 開始 放 */
    var mk = document.createComment(''), f = null; for (var i = 0; i < P.children.length && !f; i++) if (T.G.some(function (g) { return g.rs.indexOf(P.children[i]) >= 0; })) f = P.children[i]; P.insertBefore(mk, f);
    L.forEach(function (g) { g.rs.forEach(function (r) { all.push(r); }); }); all.forEach(function (r) { P.insertBefore(r, mk); }); P.removeChild(mk);
    if (!ani) return; was.forEach(function (w) { var d = w[1] - w[0].getBoundingClientRect().top; if (!d) return; w[0].style.transition = 'none'; w[0].style.transform = 'translateY(' + d + 'px)'; });
    void P.offsetHeight; requestAnimationFrame(function () { was.forEach(function (w) { w[0].style.transition = 'transform .4s ease'; w[0].style.transform = ''; }); setTimeout(function () { was.forEach(function (w) { w[0].style.transition = ''; }); }, 450); }); }
  var BT = { seat: '🔢 照 座號', hi: '⬇ 高 ➜ 低', lo: '⬆ 低 ➜ 高', nat: '🕒 最近 的 在 上面' };
  function add(tb) { if (tb.getAttribute('data-sb')) return; tb.setAttribute('data-sb', '1'); if (tb.closest('.sbskip')) return; var w = tb.parentNode, pv = w.previousElementSibling, k;
    for (k = 0; k < 4 && pv; k++, pv = pv.previousElementSibling) if (pv.querySelector && pv.querySelector('[data-vso]')) return; if (tb.querySelector('th[data-k]')) return;
    var T = read(tb); if (!T) return; var m = mode(T.nat), b = document.createElement('div'); b.className = 'sbr';
    var draw = function () { b.innerHTML = (T.nat ? ['nat'] : []).concat(['seat', 'hi', 'lo']).map(function (x) { return '<button type="button" data-sbm="' + x + '"' + (x === m ? ' class="on"' : '') + '>' + BT[x] + '</button>'; }).join('') + (m === 'hi' || m === 'lo' ? '<span>照「' + T.lb + '」排（還 沒 做 的 在 最 下面）</span>' : ''); };
    b.addEventListener('click', function (e) { var x = e.target.closest('[data-sbm]'); if (!x) return; e.stopPropagation(); m = x.getAttribute('data-sbm'); try { localStorage.setItem(K + (T.nat ? '_n' : ''), m); } catch (er) {} draw(); put(T, m, true); });
    draw(); var box = /^(g3w|jtw|tw)$/.test(w.className || '') ? w : tb; box.parentNode.insertBefore(b, box); if (m !== (T.nat ? 'nat' : 'seat')) put(T, m, false); }
  function scan() { [].forEach.call(document.querySelectorAll('table:not([data-sb])'), function (t) { if (t.rows.length > 3) { try { add(t); } catch (e) { if (window.console) console.error('sortbar', e); } } }); }
  var q = 0; function later() { if (q) return; q = 1; setTimeout(function () { q = 0; scan(); }, 30); }
  window.SORTB = { scan: scan, read: read };
  var go = function () { scan(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
};
module.exports = { js: '(' + JS.toString() + ')();' };
