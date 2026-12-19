/* review2/_how130.js — 2026-12-19 第一百三十次：✏️ 寫字 3 個 規則（接 在 🎬 看懂 短文 的「這 就是 你 的 短文」後面）。只寫 ES5。
 * 老師：① 框出 短文 裡 要 大寫 的 字母＋為什麼（題目、每 一句 第一個 字母、I 永遠 大寫、名字／地名／國家）
 *      ② 字 和 字 中間 空 一格＋為什麼＋沒 空格 的 困擾   ③ 句子 結束 要 句點＋為什麼＋沒 句點 的 困擾
 * 每 一頁：動畫（用 學生 自己 的 短文）➜ 💡 為什麼 ➜ 👆 換 你 點（點 對 了〔下一步〕才 亮）。how.html?rule=1 ＝ 只 看 這 3 頁（老師 投影 用）。
 * 事實：大寫 規則 ＝ https://en.wikipedia.org/wiki/Capitalization_in_English （2026-12-19 打開 核對：句子 開頭、人名 地名、I）。I 為什麼 大寫 只有 推測 ➜ 畫面 只 寫「英文 的 規定」。
 * class 一律 wr3 開頭。window.HOWX = { n: 3, draw(st, k) }；_how.js 的 draw／bar／換頁 會 來 叫。 */
(function () {
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var H, FAST = function () { return !!window.__HOWFAST; };
  function lines() { return [H.title()].concat(H.SC.map(function (s) { return H.sen(s); })); }
  function hd(n, ic, t) { return H.bar() + '<div class="hhd"><span class="hn">規則 ' + n + '／3</span><span class="hic">' + ic + '</span><b>' + t + '</b></div>'; }
  function end(k) { return H.ctl(H.done[H.i] || H.seen, k === 2 ? (H.MY ? (/[?&]to=25/.test(location.search) ? '🎮 開始 25 題 ▶' : '✔ 複習 完 了') : '✍️ 寫 我 的 短文 ▶') : '下 一個 規則 ▶'); }
  function fix(k) { if (k === 2) { var nx = document.querySelector('.hctl .nx'); if (nx) nx.setAttribute('data-h', 'go'); } }
  function ok() { H.setNext(1); var q = document.getElementById('wr3q'); if (q) { q.classList.add('wr3done'); q.querySelector('.wr3qt').innerHTML = '✔ 全部 找到 了！'; } }
  /* 自己 的 計時器：_how.js 的 say() 一 開始 會 stop() 清掉 H.tm，不能 把 這裡 的 步驟 放 進 H.tm；⏸ 暫停 ＝ 等；換頁 ＝ G 變 了 就 不 做 */
  var G = 0;
  function wait(fn, ms) { var g = G; setTimeout(function tick() { if (g !== G) return; if (H.pause) { setTimeout(tick, 200); return; } fn(); }, FAST() ? 10 : (H.slow ? ms * 1.4 : ms)); }
  function step(list, i) { if (i >= list.length) return; list[i][0](); wait(function () { step(list, i + 1); }, list[i][1]); }
  function hideDemo() { var b = document.querySelector('.wr3box'); if (b) b.classList.add('wr3mini'); }
  /* ── 規則 1：大寫 ── */
  function capCat(li, ci, L) { var s = L[li], ch = s.charAt(ci); if (!/[A-Z]/.test(ch)) return '';
    if (li === 0) return (ci === 0 || s.charAt(ci - 1) === ' ') ? 't' : '';
    var nm = li === 1 ? H.ch.nm : li === 3 ? H.ch.pnm : '', at = nm ? s.lastIndexOf(nm) : -1;
    if (at > 0 && ci >= at && (ci === at || s.charAt(ci - 1) === ' ')) return 'n';
    if (ch === 'I' && (ci === 0 || s.charAt(ci - 1) === ' ') && !/[A-Za-z]/.test(s.charAt(ci + 1))) return 'i';
    return ci === 0 ? 's' : ''; }
  function p1(st) { var L = lines();
    var CAT = [['t', '📖', '題目', '第一個 字、重要 的 字', '大寫 ＝ 一眼 看出「這 是 題目」'], ['s', '▶', '每 一句 的 第一個 字母', '', '大寫 ＝ 新 的 一句 開始 了'], ['i', '🙋', 'I（我）', '在 哪裡 都 大寫', '英文 的 規定：I 永遠 大寫'], ['n', '🏷', '名字、地名、國家', 'Ken・Taiwan', '大寫 ＝ 這 是 一個 名字']];
    st.innerHTML = hd(1, '🔠', '哪裡 要 大寫？') +
      '<div class="wr3two"><div class="wr3pass">' + L.map(function (s, li) { return '<div class="wr3ln' + (li ? '' : ' wr3ti') + '">' + s.split('').map(function (ch, ci) { var c = capCat(li, ci, L); return c ? '<b class="wr3cap" data-c="' + c + '">' + esc(ch) + '</b>' : esc(ch); }).join('') + '</div>'; }).join('') + '</div>' +
      '<div class="wr3leg">' + CAT.map(function (c) { return '<div class="wr3lg" data-c="' + c[0] + '"><span class="wr3sw">' + c[1] + '</span><div><b>' + c[2] + '</b>' + (c[3] ? '<i>' + c[3] + '</i>' : '') + '<em>💡 ' + c[4] + '</em></div></div>'; }).join('') + '</div></div>' +
      '<div class="wr3vs" id="wr3vs" hidden><span><s><b>L</b>ucky</s><i>名字</i></span><u>🆚</u><span><s>lucky</s><i>幸運 的</i></span><em>大寫 小寫 不同，意思 就 不同</em></div>' +
      '<div class="wr3q" id="wr3q" hidden></div>' + end(0);
    var on = function (c) { return function () { [].forEach.call(document.querySelectorAll('.wr3lg'), function (x) { x.classList.toggle('on', x.getAttribute('data-c') === c); if (x.getAttribute('data-c') === c) x.classList.add('seen'); });
      [].forEach.call(document.querySelectorAll('.wr3cap'), function (x) { var m = x.getAttribute('data-c') === c; x.classList.toggle('now', m); if (m) x.classList.add('box'); }); }; };
    step([[function () { }, 700], [on('t'), 3200], [on('s'), 3200], [on('i'), 3200], [on('n'), 2600], [function () { var v = document.getElementById('wr3vs'); if (v) v.hidden = false; }, 2600], [function () { on('')(); var v = document.getElementById('wr3vs'); if (v) v.hidden = true; quiz1(); }, 0]], 0); }
  function quiz1() { var q = document.getElementById('wr3q'); if (!q) return; var pn = String(H.ch.pnm || 'Max'), s = H.sen(H.SC[2]) + ' I like ' + pn + '.', need = {}, n = 0;
    s.split('').forEach(function (ch, i) { if (/[A-Z]/.test(ch) && (i === 0 || /[ ]/.test(s.charAt(i - 1)))) { need[i] = 1; n++; } });
    q.hidden = false; q.innerHTML = '<div class="wr3qt">👆 換 你：點 出 要 <b>大寫</b> 的 字母（' + n + ' 個）</div><div class="wr3ql">' + s.split('').map(function (ch, i) { return ch === ' ' ? '<span class="wr3sp"></span>' : /[A-Za-z]/.test(ch) ? '<button class="wr3ch" data-i="' + i + '" data-u="' + esc(ch.toUpperCase()) + '"' + (need[i] ? ' data-ok="1"' : '') + '>' + esc(ch.toLowerCase()) + '</button>' : '<span class="wr3pc">' + esc(ch) + '</span>'; }).join('') + '</div>';
    q.onclick = function (e) { var b = e.target.closest && e.target.closest('.wr3ch'); if (!b || b.classList.contains('hit')) return;
      if (b.getAttribute('data-ok')) { b.classList.add('hit'); b.textContent = b.getAttribute('data-u'); if (!q.querySelector('.wr3ch[data-ok]:not(.hit)')) ok(); }
      else { b.classList.add('no'); setTimeout(function () { b.classList.remove('no'); }, 600); } };
    try { q.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } }
  /* ── 規則 2、3 共用：一排 字，中間 有 可以 點 的 縫 ── */
  function gapRow(words, need, mark) { return '<div class="wr3gr">' + words.map(function (w, i) { return '<span class="wr3wd">' + esc(w) + '</span>' + ((i < words.length - 1 || mark === '.') ? '<button class="wr3gap" data-g="' + i + '"' + (need[i] ? ' data-ok="1"' : '') + ' data-m="' + mark + '" aria-label="這裡"></button>' : ''); }).join('') + '</div>'; }
  function gapQuiz(q) { q.onclick = function (e) { var b = e.target.closest && e.target.closest('.wr3gap'); if (!b || b.classList.contains('hit')) return;
      if (b.getAttribute('data-ok')) { b.classList.add('hit'); if (!q.querySelector('.wr3gap[data-ok]:not(.hit)')) { q.classList.add('wr3all'); ok(); } }
      else { b.classList.add('no'); setTimeout(function () { b.classList.remove('no'); }, 600); } };
    try { q.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } }
  function kb(key) { var R = [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['⇧', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '⇧']];
    var fg = '<span class="wr3fg">👆</span>';
    return '<div class="wr3kb" aria-hidden="true">' + R.map(function (r) { return '<div>' + r.map(function (k) { return '<i' + (key === '.' && k === '.' ? ' class="hot"' : '') + '>' + k + (key === '.' && k === '.' ? fg : '') + '</i>'; }).join('') + '</div>'; }).join('') + '<div><i class="wr3bar' + (key === ' ' ? ' hot' : '') + '">空白鍵' + (key === ' ' ? fg : '') + '</i></div></div>'; }
  /* ── 規則 2：空 一格 ── */
  function p2(st) { var s = H.sen(H.SC[1]), W = s.replace(/\.$/, '').split(' ');
    st.innerHTML = hd(2, '↔️', '字 和 字 中間 空 一格') +
      '<div class="hbox wr3box"><div class="wr3face" id="wr3f">😵 <b>擠 在 一起，看不懂！</b></div><div class="wr3sq" id="wr3sq">' + W.map(function (w, i) { return '<span class="wr3w">' + esc(w) + (i === W.length - 1 ? '.' : '') + '</span>'; }).join('') + '</div></div>' +
      '<div class="htip" id="wr3t" hidden>💡 空 一格 ＝ 告訴 別人：<b class="hl">一個 字 結束 了</b></div>' +
      '<div class="wr3two" id="wr3x" hidden><div class="wr3vs2"><span>now here<i>現在 在 這裡</i></span><u>🆚</u><span>nowhere<i>哪裡 都 沒有</i></span><em>少 空 一格，意思 就 變 了！</em></div><div class="wr3kw">' + kb(' ') + '<em>iPad：最 下面 最 長 的 那 一顆</em></div></div>' +
      '<div class="wr3q" id="wr3q" hidden></div>' + end(1);
    step([[function () { }, 2400], [function () { var q = document.getElementById('wr3sq'); if (q) q.classList.add('open'); var f = document.getElementById('wr3f'); if (f) f.innerHTML = '😀 <b>一個 字、一個 字，看懂 了！</b>'; }, 1500],
      [function () { H.say(s, [].slice.call(document.querySelectorAll('.wr3w'))); }, 2400], [function () { var t = document.getElementById('wr3t'); if (t) t.hidden = false; }, 2400], [function () { var x = document.getElementById('wr3x'); if (x) x.hidden = false; }, 3600],
      [function () { var q = document.getElementById('wr3q'); if (!q) return; var s2 = H.sen(H.SC[5]).replace(/\.$/, ''), L = s2.replace(/ /g, '').split(''), need = {}, at = -1; s2.split(' ').slice(0, -1).forEach(function (w) { at += w.length; need[at] = 1; });
        hideDemo(); q.hidden = false; q.innerHTML = '<div class="wr3qt">👆 換 你：點 出 要 <b>空 一格</b> 的 地方（' + Object.keys(need).length + ' 個）</div>' + gapRow(L, need, ' ').replace('</div>', '<span class="wr3wd">.</span></div>'); gapQuiz(q); }, 0]], 0); }
  /* ── 規則 3：句點 ── */
  function p3(st) { var a = H.sen(H.SC[4]), b = H.sen(H.SC[5]), A = a.replace(/\.$/, ''), B = b.replace(/\.$/, '');
    st.innerHTML = hd(3, '🔴', '一句 話 說完 ➜ 句點') +
      '<div class="hbox wr3box"><div class="wr3face" id="wr3f">😵 <b>兩句 黏 在 一起：哪裡 停？</b></div><div class="wr3run" id="wr3run"><span class="wr3s1">' + esc(A) + '<b class="wr3dot">.</b></span> <span class="wr3s2">' + esc(B) + '<b class="wr3dot">.</b></span><i class="wr3eye">👀</i></div></div>' +
      '<div class="htip" id="wr3t" hidden>💡 句點 ＝ <b class="hl">這 一句 說完 了</b>（像 🚦 紅燈，停 一下）</div>' +
      '<div class="wr3two" id="wr3x" hidden><div class="wr3vs2 wr3tip3"><span><s>fish<b class="wr3rd">.</b></s><i>✔ 句點 緊緊 跟著 最後 一個 字母</i></span><span><s>fish<b class="wr3rd">.</b> He</s><i>✔ 下一句 前面 空 一格</i></span></div><div class="wr3kw">' + kb('.') + '<em>iPad：鍵盤 上 的〔.〕</em></div></div>' +
      '<div class="wr3q" id="wr3q" hidden></div>' + end(2); fix(2);
    step([[function () { var r = document.getElementById('wr3run'); if (r) r.classList.add('go'); }, 3000], [function () { var r = document.getElementById('wr3run'); if (r) { r.classList.remove('go'); r.classList.add('dots'); } var f = document.getElementById('wr3f'); if (f) f.innerHTML = '😀 <b>有 句點：兩句 分 得 清清楚楚！</b>'; }, 1400],
      [function () { H.say(a, [], function () { wait(function () { H.say(b, []); }, 500); }); }, 4200], [function () { var t = document.getElementById('wr3t'); if (t) t.hidden = false; }, 2400], [function () { var x = document.getElementById('wr3x'); if (x) x.hidden = false; }, 3200],
      [function () { var q = document.getElementById('wr3q'); if (!q) return; var W = (A + ' ' + B).split(' '), need = {}; need[A.split(' ').length - 1] = 1; need[W.length - 1] = 1;
        hideDemo(); q.hidden = false; q.innerHTML = '<div class="wr3qt">👆 換 你：點 出 要 <b>句點</b> 的 地方（2 個）</div>' + gapRow(W, need, '.'); gapQuiz(q); }, 0]], 0); }
  window.HOWX = { n: 3, draw: function (st, k) { H = window.HOW; G++; [p1, p2, p3][k](st); } };
})();
