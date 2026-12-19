/* review2/_pick95.js — 2026-12-10 第九十五次 老師：選 單字 那 一頁「每 一個 句子 和 選項 用 表格＋圖表，秒懂 現在 該 做 什麼、不要 擠 在 一起」
 *  ＋「My name is ___. 用 秒懂 動畫 提醒：填 自己 的 英文 名字；沒有 ＝ 選 一個 建議 的 名字」。只寫 ES5。
 *  做法：原本 的 7 排（chipRow）照樣 產生（點選 程式 不 動），這裡 只 改 樣子：
 *   ① 上面 ＝「📝 我 的 短文」表格（7 個 步驟，一行 一句，選 好 的 字 填 進 空格，現在 這 一步 金框 發亮）
 *   ② 下面 ＝ 只 放「這 一步」的 選項（大 卡片、一格 一個、中間 有 空隙）
 *   ③ 點 一個 ＝ 0.45 秒 自動 到 下 一步；〔⬅ 上 一步〕〔下 一步 ➜〕；點 表格 的 哪 一行 ＝ 回 那 一步 改
 */
(function () {
  var K = ['pet', 'sx', 'nm', 'pnm', 'col', 'lk', 'cn'];
  function sx() { return ST.ch.sx === 'b'; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function row(i) {
    var c = ST.ch, b = sx(), H = b ? 'He' : 'She', bl = function (v) { return v ? '<b class="p9v">' + esc(v) + '</b>' : '<b class="p9b">＿＿＿</b>'; };
    /* 2026-12-19 第一百三十一次（老師 永久 規則：每 一句 英文 單字 正下方，對齊 呈現 該 英文 單字 的 中文）：一個 字 一欄；中文 照 🎬 看懂 短文（_how.js）：have ＝ 養、a ＝ 一隻／一條、His／Her ＝ 牠的、He／She ＝ 牠 */
    var zhOf = function (k, v) { var L = (k === 'pet' ? D.pets : D[k]) || []; for (var q = 0; q < L.length; q++) if (L[q].en === v) return L[q]; return { zh: v || '' }; };
    var G = function (T) { return '<span class="p9gz">' + T.map(function (t, n) { return '<span class="p9gw"><span>' + (t[2] ? t[0] : esc(t[0])) + (n === T.length - 1 ? '.' : '') + '</span><i>' + esc(t[1] || '') + '</i></span>'; }).join('') + '</span>'; };
    var V = function (k) { return [bl(c[k]), c[k] ? zhOf(k, c[k]).zh : '', 1]; };
    return [
      ['🐾', '寵物', G([['I', '我'], ['have', '養'], ['a', c.pet ? (zhOf('pet', c.pet).a || '一隻') : '一隻'], V('pet')])],
      ['👦👧', '男生／女生', c.sx ? (b ? '<b class="p9v">👦 男生</b> ➜ His・He' : '<b class="p9v">👧 女生</b> ➜ Her・She') : '<b class="p9b">＿＿＿</b>'],
      ['🙋', '你 的 英文 名字', G([['My', '我的'], ['name', '名字'], ['is', '是'], V('nm')])],
      ['🏷', '寵物 的 名字', G([[c.sx ? (b ? 'His' : 'Her') : 'His／Her', '牠的'], ['name', '名字'], ['is', '是'], V('pnm')])],
      ['🎨', '顏色', G([[c.sx ? H + '’s' : 'He’s／She’s', '牠是'], V('col')])],
      ['❤️', '喜歡 什麼', G([[c.sx ? H : 'He／She', '牠'], ['likes', '喜歡'], V('lk')])],
      ['💪', '會 做 什麼', G([[c.sx ? H : 'He／She', '牠'], ['can', '會'], V('cn')])]][i];
  }
  function done(i) { return !!ST.ch[K[i]]; }
  function deco() {
    var P = document.getElementById('picks'); if (!P) return; var rows = [].slice.call(P.querySelectorAll(':scope > .pkrow')); if (rows.length !== 7) return;
    if (ST.pk == null) { ST.pk = 0; while (ST.pk < 6 && done(ST.pk)) ST.pk++; }
    var bar = P.querySelector('.p9tab');
    if (!bar) {
      bar = document.createElement('div'); bar.className = 'p9tab'; P.insertBefore(bar, P.firstChild);
      var nav = document.createElement('div'); nav.className = 'p9nav'; nav.innerHTML = '<button class="p9prev">⬅ 上 一步</button><span class="p9st"></span><button class="p9next">下 一步 ➜</button>'; P.appendChild(nav);
      rows.forEach(function (r, i) { var h = r.querySelector('.pkh'); if (h) h.insertAdjacentHTML('afterbegin', '<span class="p9n">' + (i + 1) + '</span>'); });
      var nr = rows[2], ch = nr.querySelector('.chips'), own = nr.querySelector('.own');
      if (own && ch) { own.placeholder = '✏️ 在 這裡 打 你 的 英文 名字'; own.classList.add('p9own'); nr.insertBefore(own, ch); }
      if (ch) nr.insertBefore(hint(), own || ch);
      [rows[2], rows[3]].forEach(function (r) { [].forEach.call(r.querySelectorAll('.chip small'), function (m) { if (m.textContent.trim() === (m.parentNode.getAttribute('data-v') || '')) m.remove(); }); });
      var pr = rows[3].querySelector('.own'); if (pr) pr.placeholder = '✏️ 自己 幫 寵物 取 名字（英文）';
    }
    bar.innerHTML = '<div class="p9h">📝 我 的 短文　<small>選 好 的 字 會 自己 填 進去；點 一行 ＝ 回去 改</small></div><table>' + K.map(function (k, i) { var r = row(i);
      return '<tr data-p9="' + i + '" class="' + (i === ST.pk ? 'now' : done(i) ? 'ok' : '') + '"><td class="p9i">' + (done(i) ? '✅' : i === ST.pk ? '👉' : '<span>' + (i + 1) + '</span>') + '</td><td class="p9z">' + r[0] + ' ' + r[1] + '</td><td class="p9e">' + r[2] + '</td></tr>'; }).join('') + '</table>';
    rows.forEach(function (r, i) { r.classList.toggle('p9on', i === ST.pk); });
    var n = K.filter(function (k, i) { return done(i); }).length;
    P.querySelector('.p9st').innerHTML = '第 <b>' + (ST.pk + 1) + '</b> 步／共 7 步　<span class="p9meter"><i style="width:' + Math.round(n / 7 * 100) + '%"></i></span>';
    P.querySelector('.p9prev').disabled = ST.pk === 0; var nx = P.querySelector('.p9next'); nx.disabled = !done(ST.pk) || ST.pk === 6; nx.hidden = ST.pk === 6;
    var g = document.getElementById('pgo'); if (g) g.classList.toggle('p9hide', n < 7);
  }
  /* 🙋 秒懂 動畫：自己 的 英文 名字 ➜ 打 進 空格；沒有 ➜ 點 一個 建議 的 名字 */
  function hint() {
    var d = document.createElement('div'); d.className = 'p9hint';
    d.innerHTML = '<div class="p9c"><div class="p9k">✏️ 有 英文 名字</div><div class="p9s">My name is <span class="p9box"><span class="p9ty">Amy</span><i class="p9cur"></i></span>.</div><div class="p9t">打 <b>自己 的</b> 英文 名字</div></div>' +
      '<div class="p9or">或</div><div class="p9c"><div class="p9k">💡 還 沒有</div><div class="p9s p9sug"><span>Ken</span><span class="p9tap">Mia<i>👆</i></span><span>Leo</span></div><div class="p9t">點 一個 <b>建議 的</b> 名字</div></div>';
    return d;
  }
  var _ck = window.pickChk; window.pickChk = function () { var r = _ck.apply(this, arguments); try { deco(); } catch (e) {} return r; };
  var _pg = window.pickGo; window.pickGo = function () { if (!document.querySelector('#picks .p9tab')) ST.pk = null; return _pg.apply(this, arguments); };
  function go(i) { ST.pk = Math.max(0, Math.min(6, i)); deco(); var t = document.getElementById('picks'); if (t) { var r = t.querySelector('.pkrow.p9on'); if (r) { var y = (innerWidth >= 1000 ? t : r).getBoundingClientRect().top + window.scrollY - 76; window.scrollTo(0, Math.max(0, y)); } } }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var tr = t.closest('#picks tr[data-p9]'); if (tr) { go(+tr.getAttribute('data-p9')); return; }
    if (t.closest('.p9prev')) { go(ST.pk - 1); return; } if (t.closest('.p9next')) { go(ST.pk + 1); return; }
    var c = t.closest('#picks .chip'); if (c && ST.pk != null && K[ST.pk] === c.getAttribute('data-k') && ST.pk < 6) { var my = ST.pk; setTimeout(function () { if (ST.pk !== my) return; var j = my + 1; while (j < 6 && done(j)) j++; go(j); }, 450); }
    else if (c) deco();
  });
  document.addEventListener('keydown', function (e) { var o = e.target; if (e.key === 'Enter' && o.classList && o.classList.contains('own') && ST.ch[o.getAttribute('data-k')]) { o.blur(); go(ST.pk + 1); } });
  window.P95 = { deco: deco, go: go };
})();
