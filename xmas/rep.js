/* xmas/rep.js — 📊 一位學生的聖誕卡片成績（學生平板「我的成績」和老師看板「聖誕卡片」用同一份）：數字跳上來、圓圈轉滿、長條長出來，按〔🔁〕再演一次。
 * XREP.view(放在哪裡, {c 班, n 號, w 作品, th 小圖, h 全班愛心, q 前後測}, {who(號) 名字（老師才有）, play(id), sound(id, 按鈕)}) */
(function (root) {
  var X = root.XD, K = X.WK, V = root.XV; function esc(s) { return V.esc(s); }
  function two(n) { return ('0' + n).slice(-2); }
  function when(t) { var d = new Date(t + 288e5); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + '日一二三四五六'.charAt(d.getUTCDay()) + '）' + two(d.getUTCHours()) + ':' + two(d.getUTCMinutes()); }
  function mins(s) { return s < 60 ? s + ' 秒' : Math.floor(s / 60) + ' 分' + (s % 60 ? ' ' + s % 60 + ' 秒' : ''); }
  function hearts(h) { var n = 0, L = []; Object.keys(h || {}).forEach(function (k) { var q = h[k]; if (!q) return; var v = Math.max(0, Math.min(5, +q.h || 0)); n += v; L.push([k, v, +q.p]); }); return { n: n, L: L }; }
  /* 一位學生的總整理（老師看板的大表也用）*/
  function sum(d) {
    var I = Object.keys(d.w || {}).filter(function (i) { return d.w[i]; }).sort(function (a, b) { return d.w[a].t - d.w[b].t; }), G = I.filter(function (i) { return d.w[i].ok; }), sc = G.map(function (i) { return d.w[i].sc; }).filter(function (v) { return v != null; }), H = 0, P = 0; I.forEach(function (i) { var x = hearts((d.h || {})[i]); H += x.n; P += x.L.length; });
    return { all: I, good: G, home: G.filter(function (i) { return d.w[i].out; }), homeIn: G.filter(function (i) { return d.w[i].out && d.w[i].t <= K.END; }), sc: sc.length ? Math.round(sc.reduce(function (a, b) { return a + b; }, 0) / sc.length) : null, best: sc.length ? Math.max.apply(null, sc) : null, h: H, p: P, sec: I.reduce(function (a, i) { return a + (d.w[i].sec || 0); }, 0), hsec: I.reduce(function (a, i) { return a + (d.w[i].out ? d.w[i].sec || 0 : 0); }, 0), last: I.reduce(function (a, i) { return Math.max(a, d.w[i].u || d.w[i].t); }, 0), pre: d.q && d.q.pre ? d.q.pre.tot : null, post: d.q && d.q.post ? d.q.post.tot : null };
  }
  /* 👥 兩人一台平板：和誰一起做、兩個人的分數怎麼平均 */
  var WHO = null; function mate(w) { if (!w.g) return ''; var g = (w.gs || []).map(Number), n = WHO ? WHO(w.g) || '' : ''; return '<p class="gm">👥 和 ' + esc(+w.g + ' 號' + (n ? ' ' + n : '')) + ' 一起做' + (g.length === 2 && g[0] >= 0 && g[1] >= 0 && w.sc != null ? '：<b>' + g[0] + '</b>＋<b>' + g[1] + '</b> ➜ 平均 <b class="go0">' + w.sc + '</b> 分，兩個人都一樣' : '') + '</p>'; }
  function cks(b) { return '<div class="rk">' + X.CK.map(function (c, i) { return '<i class="' + (b.charAt(i) === '1' ? 'ok' : '') + '"><span>' + c[1] + '</span><small>' + c[2] + '</small><em>' + (b.charAt(i) === '1' ? '✔' : '') + '</em></i>'; }).join('') + '</div>'; }
  function view(host, d, o) {
    var s = sum(d); o = o || {}; WHO = o.who || null;
    function draw() {
      host.innerHTML = '<div class="rpt"><div class="rph"><h2>' + (o.who ? '📊 ' + esc(d.c + ' 班 ' + d.n + ' 號　' + (o.who(d.n) || '')) : '📊 ' + (d.me ? esc(d.me) + '的' : '我的') + '聖誕創意卡成績') + '</h2><button class="btn ply">🔁 再演一次</button></div><div class="rtl">' +
        '<div class="rt a1"><div class="g3x">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= s.good.length ? 'on' : '') + '" style="animation-delay:' + i * .35 + 's">🎁</i>'; }).join('') + '</div><b><u data-n="' + s.good.length + '">0</u>／3 張</b><small>用心完成的卡片</small></div>' +
        '<div class="rt a2"><span>🏠🌙</span><b><u data-n="' + s.home.length + '">0</u> 張</b><small>非上課時間完成</small></div>' +
        '<div class="rt a3">' + (s.sc == null ? '<span>🎤</span><b>—</b>' : XWR(s.sc)) + '<small>🤖 AI 發音平均</small></div>' +
        '<div class="rt a4"><span>❤</span><b><u data-n="' + s.h + '">0</u> 顆</b><small>收到的愛心</small></div>' +
        '<div class="rt a5"><span>⏱</span><b>' + (s.sec ? mins(s.sec) : '—') + '</b><small>用心做卡片的時間</small></div></div>' +
        (s.pre != null || s.post != null ? '<div class="rpp"><h3>📝 前測 ➜ 後測</h3>' + [['前測', s.pre, '#8fa3cf'], ['後測', s.post, '#ffd97a']].map(function (q) { return '<div><span>' + q[0] + '</span><i><em style="--w:' + (q[1] || 0) + '%;background:' + q[2] + '"></em></i><b>' + (q[1] == null ? '還沒做' : Math.round(q[1]) + ' 分') + '</b></div>'; }).join('') + (s.pre != null && s.post != null && s.post > s.pre ? '<p class="up0">📈 進步了 ' + Math.round(s.post - s.pre) + ' 分！</p>' : '') + '</div>' : '') +
        (s.all.length ? '' : '<p class="emp">' + (o.who ? '這位同學還沒有做卡片。' : '還沒有卡片。做一張送給你最想謝謝的人吧！') + '</p>') + s.all.map(function (i, k) { return one(i, k); }).join('') + '</div>';
      [].forEach.call(host.querySelectorAll('u[data-n]'), function (e) { var n = +e.dataset.n, t0 = Date.now(); (function up() { var p = Math.min(1, (Date.now() - t0) / 1100); e.textContent = Math.round(n * p); if (p < 1 && e.isConnected) requestAnimationFrame(up); })(); });
    }
    function XWR(v) { return root.XREP.ring(v); }
    function one(i, k) {
      var w = d.w[i], q = X.by2(w.s) || X.S[0], h = hearts((d.h || {})[i]), t = (d.th || {})[i], sn = Object.keys(w.sn || {}); if (!/^data:image\/jpeg;base64,/.test(t || '')) t = '';
      return '<div class="rw' + (w.ok ? '' : ' no') + '" data-i="' + i + '"><div class="rwt"><button class="rim" data-p="1">' + (t ? '<img alt="" src="' + t + '">' : '<span>🎄</span>') + '<em>▶ 看卡片</em></button><div class="rwx"><p class="rst">' + (w.ok ? '<b class="ok">🏆 第 ' + (s.good.indexOf(i) + 1) + ' 張：用心完成</b>' : w.over ? '<b class="no">🤝 幫同學一起做（自己已經滿 3 張）</b>' : '<b class="no">✏️ 還沒完成（用心 ' + w.ck.replace(/0/g, '').length + '／6）</b>') + '<b class="' + (w.out ? 'xhm' : 'sc') + '">' + (w.out ? '🏠🌙 非上課時間' : '🏫 上課時間') + '</b>' + (w.g ? '<b class="tw">👥 兩人一組</b>' : '') + '</p>' + mate(w) + '<div class="gls">' + V.tk(q.w) + '</div><p class="z">' + q.zh + '</p><p class="m">' + (w.to ? '💌 送給 ' + esc(w.to) + '　' : '') + '🕒 ' + when(w.t) + '　⏱ ' + mins(w.sec || 0) + '</p></div>' +
        '<div class="rwa">' + (w.sc == null ? '<div class="ring0">🎤</div><small>' + (w.mic ? '麥克風壞了' : '沒有分數') + '</small>' : root.XREP.ring(w.sc) + '<small>🤖 AI 發音' + (w.tr > 1 ? '（錄了 ' + w.tr + ' 次）' : '') + '</small>') + '<button class="btn xsnd" data-s="1">🔊 聽錄音</button></div></div>' + cks(w.ck) +
        '<div class="rhh"><b>❤ ' + h.n + '</b>' + (h.L.length ? h.L.map(function (x) { var p = X.PH[x[2]]; return '<div class="rhb"><span>' + Array(x[1] + 1).join('❤') + '</span>' + (p ? '<div class="gls">' + V.tk(p) + '</div>' : '') + (o.who ? '<small>' + esc(x[0]) + ' 號 ' + esc(o.who(x[0]) || '') + ' 送的</small>' : '') + '</div>'; }).join('') : '<small>' + (w.wl ? '同學還沒有送愛心' : '還沒放上作品牆') + '</small>') + '</div>' + (o.who && (sn.length || w.wl) ? '<p class="m">' + (sn.length ? '💌 寄給同學：' + sn.map(function (n) { return n + ' 號'; }).join('、') : '') + (w.wl ? '　🖼 放上作品牆了' : '') + '</p>' : '') + '</div>';
    }
    draw(); host.onclick = function (e) { if (e.target.closest('.wpz')) return; var b = e.target.closest('.ply,[data-p],[data-s]'); if (b) { if (b.classList.contains('ply')) { draw(); return; } var i = b.closest('.rw').dataset.i; if (b.dataset.p) o.play(i); else o.sound(i, b); return; } var g = e.target.closest('.tk[data-w]'); if (g) root.XS.say(g.dataset.w); };
  }
  function ring(v) { var L = 251.3; return '<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="11"/><circle class="rv" cx="50" cy="50" r="40" fill="none" stroke="' + (v >= 80 ? '#5fe08f' : v >= 60 ? '#ffd24a' : '#ff9a6b') + '" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + L + '" stroke-dashoffset="' + (L * (1 - v / 100)).toFixed(1) + '" transform="rotate(-90 50 50)" style="--L:' + L + '"/><text x="50" y="60" text-anchor="middle" font-size="29" font-weight="800" fill="currentColor">' + v + '</text></svg>'; }
  root.XREP = { view: view, sum: sum, hearts: hearts, when: when, mins: mins, ring: ring };
})(window);
