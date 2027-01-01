/* vs/a3/me_dv.js — 🏎 極速賽車：上面和下面合成一個畫面（總清單 2-21；老師 2027-01-01 訊息 198：「3D 遊戲「上面和下面合成一個畫面」，先做《極速賽車》預覽：同意。」）＝ 預覽，還沒放進現場任務
 * 每一位學生 ＝ 自己那一半，從上到下一整個 3D 畫面：正在排的句子 ➜ 三塊路牌（字很大、不會動，一道光連到那個光門）➜ 自己的車 ➜ 手指放在下面哪裡都可以，滑多少，車就動多少。
 * 🔒 作答的時候：句子、路牌不動；鏡頭不動；特效不蓋字。規則（按住加速、撞錯彈回來、排好一句往上劃）跟 me_drive 一樣，只換版面和「手指怎麼算」。
 * 選到這一種才下載（vs/_a3.js FL、load）；原本的 me_drive 一個字都沒有改，可以並排比較。量測 node vs/_verify_dv.js */
(function (A3) {
  'use strict';
  var G = A3.P, ACT = A3.ACT, ME = A3.ME, DR = A3.MODES && A3.MODES.me_drive; if (!G || !ACT || !ACT.drive || !ME || !DR) return;
  var U = E3.U, V = U.V, clamp = U.clamp, lerp = U.lerp, TAU = Math.PI * 2, GOLD = '#FFE13A', meas = A3.U.meas, LV = [.45, 1.1, 1.8], LC = ['#ffffff', '#39c8ff', '#ff9a2c', '#c77bff'], DV = [2.5, 2, 1.65, 1.4], D = {}, k, CS = 0;
  function X0(g, s) { return s.k ? g.hw : 0; }
  function T(s) { return s.tiles.filter(function (q) { return !q.dead; }); }
  function want(g, s) { var n = g.need(s); return n ? T(s).filter(function (q) { return q.t === n.t; })[0] || null : null; }
  function inQ(q, x, y, m) { return Math.abs(x - q.x) <= q.w / 2 + m && Math.abs(y - q.yy) <= q.h / 2 + m; }
  function tapQ(s, t) { var r = null, b = 1e9; if (Math.abs(t.x - t.x0) + Math.abs(t.y - t.y0) > 34 || s.A.t0 && t.t < s.A.t0) return null; T(s).forEach(function (q) { var d = Math.abs(t.x0 - q.x) + Math.abs(t.y0 - q.yy); if (inQ(q, t.x0, t.y0, 10) && inQ(q, t.x, t.y, 16) && d < b) { b = d; r = q; } }); return r; }
  /* 手指滑多少 ＝ 換一條車道；沒有碰的時候，「按這裡」的圓圈在哪裡 */
  function LW(g) { return clamp(g.hw * .22, 66, 150); }
  function idle(g, s) { var r = clamp(Math.min(g.hw * .085, g.cFH * .062), 26, 52); return [X0(g, s) + g.hw / 2, g.y1 - r * 1.35 - (g.cSm ? 2 : g.hw < 460 ? 30 : 14), r]; }
  function ring(c, x, y, r, co, w, a) { c.globalAlpha = a === undefined ? 1 : a; c.strokeStyle = co; c.lineWidth = w; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.stroke(); c.globalAlpha = 1; }

  /* ══ 兩種大小：3D 畫面 ＝ 整個高度（g.cPH）；作答的東西從名字下面開始（g.cAT）。以前的程式只有一個 g.cSH ➜ 呼叫的時候換成它要的那一個 ══ */
  function wrap(o, n, real) { var f = o[n]; if (!f) return; o[n] = function (a) { var g = o === G ? this : a, c; if (!g || !g.mode || !g.mode.uno) return f.apply(this, arguments); c = g.cSH; g.cSH = real === 2 ? Math.round(g.cFH * .5) : real ? g.cPH : g.cAT; try { return f.apply(this, arguments); } finally { g.cSH = c; } }; }
  ['size', 'areaC', 'areaS', 'slots', 'lay', 'words', 'sim', 'dn', 'mv', 'up', 'cutin'].forEach(function (n) { wrap(G, n, 0); });
  ['pop', 'fadeC', 'skPos'].forEach(function (n) { wrap(G, n, 1); }); wrap(ME, 'spell', 2);
  var sp0 = ME.spell; ME.spell = function (g, s) { sp0.call(ME, g, s); var b = s.mesp, q = g.cDn && g.cDn[s.k], f; if (!g.mode.uno || !b || !q) return; f = clamp(Math.min(g.hw * .1, (g.hw - 30) / Math.max(1, meas(g.sen(s).en, 100) / 100)), 20, g.cSm ? 42 : 60); b.style.fontSize = f + 'px'; b.style.top = Math.round(q.offsetTop + (q.firstChild && q.firstChild.offsetHeight || g.fs * 1.5) + 4) + 'px'; };
  /* 跳出來的字一律在路牌下面，不蓋到字 */
  var pop0 = G.pop; G.pop = function () { var g = this, h = g.h1; if (!g.mode || !g.mode.uno) return pop0.apply(g, arguments); g.h1 = Math.max(h, SB(g) + g.fs * .4); try { return pop0.apply(g, arguments); } finally { g.h1 = h; } };
  var fit0 = G.fitC, cap0 = G.cap, size0 = G.size, rest0 = G.restart;
  G.fitC = function () { fit0.call(this); var g = this; if (!g.mode.uno) return; css(); g.R.classList.add('uno'); g.cAT = Math.round((g.cSm ? 44 : clamp(g.cFH * .072, 48, 80)) - 10); g.cPH = g.cSH = g.cFH; g.gl.style.height = g.cFH + 'px'; };
  G.size = function () { size0.call(this); var g = this, b = 0; if (!g.mode.uno) return; g.s.forEach(function (s) { b = Math.max(b, s.cy0 || 0); }); g.R.style.setProperty('--ub', b + 'px'); };
  /* 說明文字放在路牌下面，不蓋到字 */
  G.cap = function () { cap0.apply(this, arguments); var g = this; if (!g.mode.uno || !g.cp) return; g.cp.style.top = Math.round(SB(g) + 14) + 'px'; };
  function SB(g) { var b = 0; g.s.forEach(function (s) { b = Math.max(b, s.sb || (s.cy0 || 0) + g.fs * 1.5); }); return b; }
  function css() { if (CS) return; CS = 1; var t = document.createElement('style'); t.textContent = [
    '.a3.uno .a3bg,.a3.uno .a3gw{display:none}',
    '.a3.uno .a3bd{border-top:0;background:linear-gradient(rgba(9,8,36,.86),rgba(9,8,36,.66) calc(var(--ub) - var(--sh)),rgba(9,8,36,0) calc(var(--ub) - var(--sh) + 30px))}',
    '.a3.uno .a3bd.l{border-right:3px solid rgba(5,4,15,.9)}.a3.uno .a3bd.r{border-left:3px solid rgba(5,4,15,.9)}',
    '.a3.uno .a3e{top:44%;padding-top:5%;background:linear-gradient(rgba(13,16,54,0),rgba(13,16,54,.93) 15%)}',
    '.a3.uno .a3rn{top:calc(var(--sb) + 8px);left:12px}.a3.uno .a3rn.r{left:auto;right:12px}',
    /* 起跑線：只有一個提示（大的那一個），小的先收起來 */ '.a3.uno.urd .a3dv{opacity:0!important;transition:none}'
  ].join(''); document.head.appendChild(t); }

  for (k in ACT.drive) D[k] = ACT.drive[k];
  D.css = 'steer'; D.bg = ''; D.foot = null;
  D.SAY = { hold: '👆 按住圓圈，加速', lr: '<u class="l"></u>左右滑，選字<u class="r"></u>', go: '快到了，選好！' };
  /* 三塊路牌：一排三個；字太長 ➜ 兩邊在上、中間在下（字才夠大）；兩個字的詞可以排兩行 */
  function wrW(t, f) { var a = t.split(' '), m = 1e9, i; if (a.length < 2) return meas(t, f); for (i = 1; i < a.length; i++) m = Math.min(m, Math.max(meas(a.slice(0, i).join(' '), f), meas(a.slice(i).join(' '), f))); return m; }
  function put(q, x, y, w, h, f, wr) { var t = q.el.style, e = q.el.firstElementChild, b = wr && / /.test(q.t); q.w = w; q.h = h; q.x = q.hx = x; q.yy = q.hy = y; t.left = (x - w / 2).toFixed(1) + 'px'; t.top = (y - h / 2).toFixed(1) + 'px'; t.width = w.toFixed(1) + 'px'; t.height = h.toFixed(1) + 'px'; t.fontSize = f.toFixed(1) + 'px'; if (e) { e.style.whiteSpace = b ? 'normal' : ''; e.style.textAlign = b ? 'center' : ''; e.style.lineHeight = b ? '1.04' : ''; } }
  D.lay = function (g, s) { var L = T(s), hw = g.hw, x0 = X0(g, s), w = hw / 3, top = s.cy0 + (g.cSm ? 0 : 4), C = [], A, sp = L.some(function (q) { return / /.test(q.t); }), F = g.fs * (g.cPo ? 1.2 : g.cSm ? 1.12 : 1.1), lim = g.cFH * (g.cSm ? .30 : .26); if (!L.length) return;
    var nar = hw < 460, mx = function (f, t) { return Math.max.apply(0, L.map(function (q) { var z = q.p ? f * 1.35 : f; return t ? wrW(q.t, z) : meas(q.t, z); })) + f * .34 + 8; };
    [0, 1].forEach(function (t) { if (t && !sp) return; var r = t ? 2.35 : 1.5, f = F; while ((mx(f, t) > w - 8 || f * r > lim) && f > 14) f *= .98; if (!nar) C.push({ f: f, h: f * r, t: t, v: f * (t ? .92 : 1) }); f = F; while ((mx(f, t) > hw / 2 - 10 || f * r * 2 + 8 > lim) && f > 14) f *= .98; C.push({ f: f, h: f * r, t: t, two: 1, v: f * (t ? .92 : 1) * .86 }); });
    C.sort(function (a, b) { return b.v - a.v; }); A = C[0]; var W = mx(A.f, A.t); s.A.two = A.two ? 1 : 0;
    L.forEach(function (q) { var c = q.ln === 1, ww; if (!A.two) { put(q, x0 + w * (q.ln + .5), top + A.h / 2, w - 10, A.h, A.f, A.t); return; } ww = c ? Math.max(W, w) : Math.min(hw / 2 - 8, Math.max(W, w)); put(q, c ? x0 + hw / 2 : q.ln ? x0 + hw - 5 - ww / 2 : x0 + 5 + ww / 2, top + A.h / 2 + (c ? A.h + 8 : 0), ww, A.h, A.f, A.t); });
    s.sb = top + (A.two ? A.h * 2 + 8 : A.h) + 12; g.R.style.setProperty('--sb', Math.round(SB(g)) + 'px'); };
  D.fix = function (g, s) { var n = g.need(s), l = Math.round(s.A.x === undefined ? 1 : s.A.x), q = want(g, s), o; if (s.tut && q && q.ln === l) { o = T(s).filter(function (z) { return z !== q; })[0]; if (o) { q.ln = o.ln; o.ln = l; this.lay(g, s); } } };
  /* 👆 手指放在哪裡都可以：滑多少，車就動多少（滑到底以後往回滑，馬上有反應）*/
  D.dn = function (g, s, t, A) { A.on = A.tch = 1; A.auto = 0; A.ax = t.x; A.a0 = A.to; };
  D.mv = function (g, s, t, A) { var v; A.on = A.tch = 1; if (A.ax === undefined || A.ax === null) { A.ax = t.x; A.a0 = A.to; } v = A.a0 + (t.x - A.ax) / LW(g); if (v < 0 || v > 2) { v = clamp(v, 0, 2); A.a0 = v; A.ax = t.x; } A.to = v; };
  D.up = function (g, s, t, A) { A.on = 0; A.ax = null; var q = tapQ(s, t); if (q) { A.to = q.ln; A.tch = A.auto = 1; } else { A.to = Math.round(A.to); if (s.bot || s.tut) A.auto = 1; } };
  D.path = function (g, s, q) { var p = idle(g, s), dx = (q.ln - clamp(s.A.to === undefined ? 1 : s.A.to, 0, 2)) * LW(g), x = p[0] - dx / 2, y = p[1], X = x + dx; return [[x, y, 0], [x, y, 1], [x, y, 1], [lerp(x, X, .6), y, 1], [X, y, 1], [X, y, 1], [X, y, 1], [X, y, 0]]; };
  D.tick = function (g, s, dt, A, c) {
    var nd = g.need(s), v = A.x, sl = A.sl ? clamp((g.t - A.sl) / .8, 0, 1) : 1, run, lv, to, q, l, i, P, e = g.e, x0 = X0(g, s), x, y, w, a, n, Z = idle(g, s), t = s.T;
    if (A.on && !(t && t.on)) { A.on = 0; A.ax = null; }
    if (A.t0 !== A.tz) { A.tz = A.t0; A.dz = 1; A.tch = A.on ? 1 : 0; A.auto = 0; } run = A.on || A.auto ? 1 : 0;
    if (!A.on && !A.auto && !s.bot && t && t.on && nd) { A.on = A.tch = run = 1; A.ax = t.x; A.a0 = A.to; } /* 3、2、1 的時候就按著 ➜ 一開始就算 */ if (g.rdy) run = 0;
    A.ch = run ? Math.min(2.6, (A.ch || 0) + dt) : Math.max(0, (A.ch || 0) - dt * 2.5); lv = LV.filter(function (z) { return A.ch >= z; }).length; if (lv > (A.lv || 0)) A.lu = g.t; A.lv = lv;
    A.sp = lerp(A.sp || 0, (run ? 1 / DV[lv] : .13) * (.2 + .8 * sl), Math.min(1, dt * 5));
    to = A.dz < .25 ? lerp(A.to, Math.round(A.to), .85) : A.to; A.x += (to - A.x) * Math.min(1, dt * 11); A.v = lerp(A.v || 0, (A.x - v) / Math.max(dt, .001), .5);
    if (nd && !A.go && !A.nx) { A.dz -= A.sp * dt; if (g.rdy) A.dz = 1; if (A.lim !== undefined && A.dz < A.lim) A.dz = A.lim; if (!A.tch && A.dz < .34) A.dz = .34; if (A.dz <= 0) { A.dz = 0; l = Math.round(A.x); q = T(s).filter(function (z) { return z.ln === l; })[0]; if (q) { A.go = 1; A.gq = q; A.gl = lv; A.auto = 0; A.ok = q.t === nd.t; this.dash(g, s, A); if (!A.ok) { A.sl = g.t; A.ch = 0; } } } } else if (A.go && !A.ok) A.dz = Math.min(.85, A.dz + dt * 2.4);   /* 撞錯 ➜ 彈回來，重新衝一次 */
    if (g.mode.drive) g.mode.drive(g, s, A.x, run, lv, A.v * 2); if (!nd) { this.say(g, s, A, c, nd); return; } l = Math.round(A.x);
    /* 一道光：從路牌連到那個光門（選到的那一條 ＝ 黃色）*/
    T(s).forEach(function (z) { var o = z.G && z.G.st === 1 && z.G.o, on = z.ln === l, y0 = z.yy + z.h / 2, gr; if (!o || !o.visible || A.go || A.nx) return; P = e.scr(V(o.position.x, o.position.y + 1.1, z.G.z), s.k); a = e.scr(V(o.position.x + .87, o.position.y + 1.1, z.G.z), s.k); w = clamp(Math.abs(a.x - P.x), 4, g.hw * .2); x = clamp(P.x, x0, x0 + g.hw); y = Math.max(y0 + 12, P.y); gr = c.createLinearGradient(0, y0, 0, y); gr.addColorStop(0, on ? 'rgba(255,225,58,.50)' : 'rgba(190,215,255,.24)'); gr.addColorStop(1, on ? 'rgba(255,225,58,.10)' : 'rgba(190,215,255,.02)'); c.fillStyle = gr; c.beginPath(); c.moveTo(z.x - z.w * (on ? .34 : .26), y0); c.lineTo(z.x + z.w * (on ? .34 : .26), y0); c.lineTo(x + w, y); c.lineTo(x - w, y); c.fill(); });
    T(s).forEach(function (z) { if (z.ln !== l || A.nx) return; c.strokeStyle = GOLD; c.lineWidth = 7; rr(c, z.x - z.w / 2 - 3, z.yy - z.h / 2 - 3, z.w + 6, z.h + 6, 12); c.stroke(); if (!A.go) { c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(z.x - z.w / 2, z.yy + z.h / 2 + 4, z.w, 8); c.fillStyle = lv ? LC[lv] : '#ffffff'; c.fillRect(z.x - z.w / 2, z.yy + z.h / 2 + 4, z.w * (1 - A.dz), 8); } });
    /* 手指下面的圈圈：按著 ＝ 跟著手指；沒有按 ＝ 在下面中間等 */
    if (A.on && t && t.on && !s.bot) { x = clamp(t.x, x0 + 30, x0 + g.hw - 30); y = clamp(t.y, Math.min(SB(g) + Z[2] + 16, Z[1]), g.y1 - 20); A.wl = [x, y, Z[2] * .9]; } /* 圓圈不蓋到路牌的字 */ else if (!A.on) A.wl = Z; else { n = s.F; A.wl = [n && n.x ? clamp(n.x, x0 + 30, x0 + g.hw - 30) : Z[0], Z[1], Z[2] * .9]; }
    x = A.wl[0]; y = A.wl[1]; w = A.wl[2]; c.globalAlpha = .34; c.fillStyle = '#0a0a2c'; c.beginPath(); c.arc(x, y, w, 0, TAU); c.fill(); ring(c, x, y, w, '#ffffff', 4, A.on ? .9 : .7); i = lv >= 3 ? 1 : clamp((A.ch - (lv ? LV[lv - 1] : 0)) / (LV[Math.min(2, lv)] - (lv ? LV[lv - 1] : 0)), 0, 1); if (A.on && A.ch > 0) { c.lineCap = 'round'; ring(c, x, y, w * 1.2, lv ? LC[lv] : 'rgba(255,255,255,.3)', 7, .95); if (lv < 3) { c.strokeStyle = LC[lv + 1]; c.lineWidth = 7; c.beginPath(); c.arc(x, y, w * 1.2, -Math.PI / 2, -Math.PI / 2 + i * TAU); c.stroke(); } }
    if (A.lu && (n = (g.t - A.lu) / .3) < 1) ring(c, x, y, w * (1.24 + .7 * n), LC[lv], 8 * (1 - n) + 1, 1 - n);
    this.say(g, s, A, c, nd); };
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  /* 開場教學：一次只教一件事 ① 按住 ② 左右滑 ③ 看中文，衝過對的字（手指真的示範一次）*/
  D.tut = function (g) { var t = g.pt, N = .3, W = g.s.every(function (s) { return s.A && s.A.wl; }), got = g.s.every(function (s) { return s.got > 0 || s.wi > 0; });
    if (!g.stp) { if (!W) return; g.stp = 1; g.p0 = t; g.cap(1, '👆 <u>按住圓圈</u> ＝ 加速'); g.skPos(); g.s.forEach(function (s) { s.hold = 1; s.A.lim = .62; var q = want(g, s), p = idle(g, s), w = LW(g), x = p[0], y = p[1], P = [[x, y + 20, 0], [x, y, 0]], i, e; for (i = 0; i < 6; i++) P.push([x, y, 1]); [0, -1, -1, -1, 0, 1, 1, 1, 0].forEach(function (l) { P.push([x + l * w, y, 1]); }); e = q ? x + (q.ln - 1) * w : x; for (i = 0; i < 30; i++) P.push([e, y, 1]); g.finger(s, P, N * (P.length - 1)); }); }
    else if (g.stp === 1 && t > g.p0 + N * 7.5) { g.stp = 2; g.cap(2, '<u>左右滑</u> ＝ 換車道'); g.skPos(); g.s.forEach(function (s) { s.A.lim = .36; }); }
    else if (g.stp === 2 && t > g.p0 + N * 16.5) { g.stp = 3; g.cap(3, '看<u>中文</u>，<u>衝過</u>對的字！'); g.skPos(); g.s.forEach(function (s) { s.A.lim = undefined; }); }
    else if (g.stp === 3) { g.s.forEach(function (s) { if (s.got > 0 || s.wi > 0) s.A.lim = .7; }); if (got) { g.stp = 4; g.p3 = t; } else if (t > g.p0 + 13) g.tutEnd(); }
    else if (g.stp === 4 && t > g.p3 + 1.3) g.tutEnd(); };
  ACT.uno = D;

  /* ══ 玩法 ══ */
  var d = {}, d1 = {}; for (k in DR) d[k] = DR[k]; d.name = '🏎 極速賽車（一個畫面）'; d.act = 'uno'; d.uno = 1; d.cs = [1, 1, 1];
  /* 3D 的世界放在路牌下面：地平線一直在路牌的正下方，主角整個人都看得到（螢幕矮的時候，世界縮小一點）。作答的時候完全不動 */
  var st0 = DR.stage; d.stage = function (g, e) { st0.call(this, g, e); var cu = e.camUp, rn = e.render; g.uK = 0;
    e.camUp = function (dt, k) { cu.call(e, dt, k); var K = g.uK, H = e.H, w = e.W / e.views, c = e.cam[k || 0], C = e.CV[k || 0], ht, hz, z, t; if (!K || !H || !g.uS) { if (c.view && c.view.enabled) c.clearViewOffset(); return; }
      ht = Math.min(g.uS + 16, H * .66); t = (C.p2.y - C.l2.y) / Math.max(.01, Math.sqrt(Math.pow(C.p2.x - C.l2.x, 2) + Math.pow(C.p2.z - C.l2.z, 2))); hz = H / 2 * (1 - t / Math.tan(c.fov * Math.PI / 360)); z = lerp(1, clamp((H - ht) / (H - hz), .7, 1), K); c.setViewOffset(w, H, (w - w / z) / 2, (hz - ht / z) * K, w / z, H / z); };
    e.render = function () { var h = g.h1, y = SB(g); g.s.forEach(function (s) { var q = s.rkE; if (q && q.offsetHeight) y = Math.max(y, q.offsetTop + q.offsetHeight - 2); }); g.h1 = Math.max(h, y); try { rn.call(e); } finally { g.h1 = h; } }; };
  /* 3D 的那一格：大小用整個畫面；名牌、第幾名在路牌下面；時速在最下面的角落；起跑線的字換成「按住圓圈」*/
  d.tick = function (g, dt) { var c = g.cSH, h = g.h1, b = SB(g); g.cSH = g.cPH || c; g.h1 = Math.max(h, b); try { DR.tick.apply(this, arguments); } finally { g.cSH = c; g.h1 = h; } g.R.classList.toggle('urd', !!g.rdy);
    var on = g.phase === 'tut' || g.phase === 'play' || g.phase === 'vs' && g.vo; g.uM = Math.max(g.uM || 0, b); g.uS = g.uS === undefined || !g.uK ? g.uM : lerp(g.uS, g.uM, Math.min(1, dt * 6)); g.uK = clamp((g.uK || 0) + (on ? dt / .6 : -dt / .8), 0, 1);
    g.s.forEach(function (s) { var e = s.rdE; if (s.kmE) { if (g.hw < 460) { s.kmE.style.transform = 'scale(.66)'; s.kmE.style.transformOrigin = (s.k ? '100%' : '0') + ' 100%'; } s.kmE.style.top = Math.round(g.y1 - (s.kmE.offsetHeight || 40) + (g.hw < 460 ? 12 : 6)) + 'px'; } if (e && (e.u1 !== b || e.u2 !== e.ok)) { e.u1 = b; e.u2 = e.ok; e.style.top = Math.round(b + 22) + 'px'; if (!e.ok) e.innerHTML = '<div>👆 按住圓圈，出發！</div>'; } }); };
  var pa = DR.popAt; d.popAt = function (g, t, k) { var b = SB(g), x0 = !this.one && k ? g.hw : 0, W1 = this.one ? g.W : g.hw, r; if (/超車|超前|最後/.test(t)) return { x: x0 + W1 / 2, y: b + g.fs * 1.1, k: .8 }; r = pa.call(this, g, t, k); if (r) r.y = Math.max(r.y, b + 30); return r; };
  A3.def('me_dv', d); for (k in d) d1[k] = d[k]; d1.one = 1; d1.views = 1; A3.def('me_dv_1', d1);
})(A3);
