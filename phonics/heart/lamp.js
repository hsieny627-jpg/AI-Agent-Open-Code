/* phonics/heart/lamp.js — 拉霸機每一格正上方的小圓燈：頭（前面的子音）、心（母音）、腳（後面的子音）
 * 2026-12-25 老師：上面的機械戰神「很突兀、很奇怪、很醜陋、很難看」➜ 換成跟機器同一種金屬的圓燈，裝在自己那一格的正上方。
 * 裝上字母 ＝ 燈亮；唸到 ＝ 燈變大變亮；答對 ＝ 全部一起亮＋往上射光＋星星；答錯 ＝ 閃一下變暗；拿掉母音 ＝ 全部變暗。
 * 只用圖（img/lp_頭心腳＋1 亮 0 不亮.webp，_bake.js 畫的）和 CSS，不用 3D，每一台平板、教室電腦都一樣順。
 * HS.init(放在哪裡)、HS.u ＝ 一個單位幾 px、HS.word([{h,c,f,on:{h,c,f}}…]) 一個音節一組（[] ＝ 收起來）、
 * HS.seg([{h:[左,右],c:…,f:…}…], 上, 下) 對著機器的哪幾格、HS.rect(x,y,w,h) 沒有機器的時候排成一排放在哪裡、
 * HS.on(第幾組, h|c|f, 亮不亮, 1 ＝ 不跳)、HS.pop(i,k)、HS.at(i,k) 燈的中心、HS.bot(i,k) 燈的最下面、HS.sag(v)、HS.strike(大的)、HS.miss()、HS.win()、
 * HS.storm(v) 天空：1 ＝ 晚上（剛開始）➜ 0 ＝ 天亮（題目都做完）*/
(function () {
  'use strict';
  var K = ['h', 'c', 'f'], RT = 370 / 300, CY = .42, BT = .965, B = null, P = [], CUR = [], SG = null, R = null, IM = 'heart/img/lp', ST = '', HS = window.HS = { ok: 0, u: 10, max: 11.6 };
  /* 2026-12-29（老師訊息 92 第 7 點）：小圓燈三種樣子：'' 圖案（預設）、t 文字（頭、心、腳）、e 表情 */
  function im(k, on) { return IM + ST + '_' + k + on + '.webp'; }
  HS.sty = function (v) { if (v !== undefined && /^[te]?$/.test(v)) { ST = v; P.forEach(function (o) { K.forEach(function (k) { o[k].d.querySelector('.n').src = im(k, 0); o[k].d.querySelector('.m').src = im(k, 1); }); }); } return ST; };
  function mk(i) { var o = P[i] = {}; K.forEach(function (k) { var d = document.createElement('i'); d.className = k; d.innerHTML = '<span><u></u><b></b><img class="n" alt="" src="' + im(k, 0) + '"><img class="m" alt="" src="' + im(k, 1) + '"></span>'; B.appendChild(d); o[k] = { d: d, x: 0, y: 0, w: 0, v: 0 }; }); return o; }
  /* x ＝ 中間，y ＝ 燈座踩在哪裡 */
  function put(i, k, x, y, w) { var q = (P[i] || mk(i))[k], s = q.d.style, h = w * RT; q.x = x; q.y = y - h * BT; q.w = w; if (!q.v) { s.transition = 'none'; } s.width = w + 'px'; s.height = h + 'px'; s.transform = 'translate(' + (x - w / 2) + 'px,' + q.y + 'px)'; if (!q.v) { void q.d.offsetWidth; s.transition = ''; q.d.classList.add('v'); } q.z = 1; }
  function lay() {
    if (!B) return; P.forEach(function (o) { K.forEach(function (k) { o[k].z = 0; }); });
    if (SG) { var L = [], C = [], w = Math.min(HS.max * HS.u, (SG[2] - SG[1]) / RT); SG[0].forEach(function (g, i) { K.forEach(function (k) { if (g && g[k] && CUR[i] && CUR[i][k]) { var x = (g[k][0] + g[k][1]) / 2; C.push(x); L.push([i, k, x]); } }); }); C.sort(function (a, b) { return a - b; }); for (var i = 1; i < C.length; i++) w = Math.min(w, (C[i] - C[i - 1]) * .96); L.forEach(function (q) { put(q[0], q[1], q[2], SG[2], w); }); }
    else if (R) { var z = Math.min(R[3] / RT, R[2] / 3.7); CUR.forEach(function (g, i) { K.forEach(function (k, j) { if (g[k]) put(i, k, R[0] + R[2] / 2 + (j - 1) * z * 1.22, R[1] + R[3] / 2 + z * RT * (BT - .5), z); }); }); }
    P.forEach(function (o) { K.forEach(function (k) { if (!o[k].z && o[k].v) o[k].d.classList.remove('v'); o[k].v = o[k].z; }); });
  }
  function re(e, c, ms) { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); clearTimeout(e['_' + c]); e['_' + c] = setTimeout(function () { e.classList.remove(c); }, ms); }
  function all(f) { P.forEach(function (o, i) { K.forEach(function (k) { if (o[k].v) f(o[k], i, k); }); }); }
  /* 星星從燈裡噴出來，自己不見 */
  function star(q, n) { if (!B.animate) return; for (var i = 0; i < n; i++) (function () { var s = document.createElement('s'), a = -Math.PI * (.08 + Math.random() * .84), r = q.w * (.8 + Math.random() * 1.1), x = Math.cos(a) * r, y = Math.sin(a) * r, z = .5 + Math.random() * .8; s.style.left = q.x + 'px'; s.style.top = q.y + q.w * RT * CY + 'px'; B.appendChild(s); var g = s.animate([{ transform: 'translate(-50%,-50%) scale(.1)', opacity: 1 }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + z + ') rotate(' + (Math.random() * 260 - 130) + 'deg)', opacity: 1, offset: .55 }, { transform: 'translate(' + x * 1.12 + 'px,' + (y + q.w * .5) + 'px) scale(.1) rotate(200deg)', opacity: 0 }], { duration: 650 + Math.random() * 450, easing: 'cubic-bezier(.15,.7,.4,1)' }), z_ = function () { if (s.parentNode) s.parentNode.removeChild(s); }; g.onfinish = z_; setTimeout(z_, 1600); })(); }
  HS.init = function (box) { B = box; for (var i = 0; i < 2; i++) mk(i); HS.ok = 1; };
  HS.seg = function (L, a, b) { SG = [L, a, b]; R = null; lay(); };
  HS.rect = function (x, y, w, h) { R = [x, y, w, h]; SG = null; lay(); };
  HS.resize = lay;
  HS.word = function (L) { CUR = L; L.forEach(function (w, i) { var o = P[i] || mk(i); K.forEach(function (k) { o[k].d.classList.toggle('on', !!(w.on && w.on[k])); }); }); lay(); };
  HS.on = function (i, k, v, q) { var o = P[i]; if (!o) return; v = v === undefined || !!v; var c = o[k].d.classList, was = c.contains('on'); c.toggle('on', v); if (v && !was && !q) HS.pop(i, k); };
  HS.pop = function (i, k) { var q = P[i] && P[i][k]; if (q && q.v) re(q.d, 'pop', 620); };
  HS.at = function (i, k) { var q = P[i] && P[i][k]; return q && q.v ? { x: q.x, y: q.y + q.w * RT * CY } : null; };
  HS.bot = function (i, k, t) { var q = P[i] && P[i][k]; return q && q.v ? { x: q.x, y: q.y + q.w * RT * (t ? .02 : BT), w: q.w } : null; };
  HS.sag = function (v) { if (B) B.classList.toggle('sag', !!v); };
  HS.strike = function (big) { if (!B) return; var n = 0; all(function () { n++; }); all(function (q) { re(q.d, 'pop', 620); re(q.d, 'sk', 900); star(q, big ? Math.min(12, Math.ceil(48 / n)) : Math.min(5, Math.ceil(20 / n))); }); };
  HS.miss = function () { if (B) re(B, 'mi', 700); };
  HS.win = function () { [0, 700, 1400].forEach(function (t) { setTimeout(function () { HS.strike(1); }, t); }); };
  HS.storm = function (v) { document.body.style.setProperty('--st', Math.round(v * 100) / 100); };
})();
