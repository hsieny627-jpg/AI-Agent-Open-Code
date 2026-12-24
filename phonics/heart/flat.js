/* ⛔ 2026-12-25 沒有使用：老師說機械戰神「很突兀、很奇怪、很醜陋、很難看」➜ 換成每一格正上方的小圓燈（lamp.js）。檔案留著，網頁不載入。 */
/* phonics/heart/flat.js — 平板不能用 3D、或電腦太慢的時候：機械戰神改用圖（img/m_頭心腳.webp 裝好的、img/n_頭心腳.webp 還沒裝上的外框）
 * 位置、用法跟 scene.js 一模一樣（HS.rect seg word on pop at bot sag storm strike miss win resize step），app.js 不用知道現在是 3D 還是圖。
 * HS.flat(放在哪一塊的前面) ＝ 改用圖 */
(function () {
  'use strict';
  var HS = window.HS, K = ['h', 'c', 'f'], HT = 2.62, WD = 2.1, IW = 2.5, IH = 2.8, B = null, P = [], SG = null, R = null, CUR = [];
  function mk() { B = document.createElement('div'); B.id = 'flat'; for (var i = 0; i < 4; i++) { P.push({}); K.forEach(function (k) { var d = document.createElement('i'); d.className = k; d.innerHTML = '<img class="n" alt="" src="heart/img/n_' + k + '.webp"><img class="m" alt="" src="heart/img/m_' + k + '.webp">'; B.appendChild(d); P[i][k] = { d: d, x: 0, y: 0, s: 1, v: 0 }; }); } }
  function put(i, k, x, y, s) { var q = P[i][k]; q.x = x; q.y = y; q.s = s; q.v = 1; q.d.style.display = 'block'; q.d.style.width = IW * s + 'px'; q.d.style.height = IH * s + 'px'; q.d.style.transform = 'translate(' + (x - IW * s / 2) + 'px,' + (y - IH * s / 2) + 'px)'; }
  function lay() {
    P.forEach(function (o) { K.forEach(function (k) { o[k].v = 0; }); });
    if (SG) { var C = [], L = [], s, y = (SG[1] + SG[2]) / 2; SG[0].forEach(function (w, i) { K.forEach(function (k) { if (w && w[k] && CUR[i] && CUR[i][k]) { var a = (w[k][0] + w[k][1]) / 2; C.push(a); L.push([i, k, a]); } }); }); C.sort(function (a, b) { return a - b; }); s = (SG[2] - SG[1]) / HT; for (var i = 1; i < C.length; i++) s = Math.min(s, (C[i] - C[i - 1]) / WD); y = Math.max(y, SG[2] - (HT / 2 + .06) * s); L.forEach(function (q) { put(q[0], q[1], q[2], y, s); }); }
    else if (R) { var n = Math.max(1, CUR.length), z = Math.min(R[3] / HT, R[2] / (n * 7.4)); CUR.forEach(function (w, i) { K.forEach(function (k, j) { if (w[k]) put(i, k, R[0] + R[2] * (i + .5) / n + (j - 1) * 2.22 * z, R[1] + R[3] / 2, z); }); }); }
    P.forEach(function (o) { K.forEach(function (k) { if (!o[k].v) o[k].d.style.display = 'none'; }); });
  }
  var F = {
    seg: function (L, a, b) { SG = [L, a, b]; R = null; lay(); }, rect: function (x, y, w, h) { R = [x, y, w, h]; SG = null; lay(); }, resize: lay, step: function () { }, go: function () { }, miss: function () { },
    word: function (L) { CUR = L; L.forEach(function (w, i) { if (P[i]) K.forEach(function (k) { P[i][k].d.classList.toggle('on', !!(w.on && w.on[k])); }); }); lay(); },
    on: function (i, k, v) { if (P[i]) { P[i][k].d.classList.toggle('on', v === undefined ? true : !!v); if (v !== 0) F.pop(i, k); } },
    pop: function (i, k) { var q = P[i] && P[i][k]; if (!q) return; q.d.classList.remove('pop'); void q.d.offsetWidth; q.d.classList.add('pop'); },
    at: function (i, k) { var q = P[i] && P[i][k]; return q && q.v ? { x: q.x, y: q.y } : null; },
    bot: function (i, k, t) { var q = P[i] && P[i][k], h = { h: [.98, 1.1], c: [1.28, 1.28], f: [1.12, 1.12] }[k]; return q && q.v ? { x: q.x, y: q.y + (t ? -h[1] : h[0]) * q.s } : null; },
    sag: function (v) { B.classList.toggle('sag', !!v); }, storm: function (v) { F.sv = v; document.body.style.setProperty('--st', v); }, lv: function () { return F.sv || 0; },
    strike: function () { P.forEach(function (o, i) { K.forEach(function (k) { if (o[k].v) F.pop(i, k); }); }); }, win: function () { F.strike(); }
  };
  HS.flat = function (bf) { if (HS.fl) return; var z = HS.last ? HS.last() : null; if (HS.e) { try { HS.e.kill(); } catch (x) { } HS.e = null; } mk(); bf.parentNode.insertBefore(B, bf); for (var k in F) HS[k] = F[k]; HS.fl = 1; HS.ok = 1; HS.bad = ''; if (z && z.w.length) { SG = z.s; R = z.r; F.word(z.w); F.storm(z.v); } };
})();
