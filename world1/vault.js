/* world1/vault.js — 《World One》神祕地宮（老師 2026-12-25 訊息 45）
   老師的話：「學生如果答錯，必須掉入神秘的地宮，地宮的背景必須和正常的場景有明顯的反差…偏向冷色調且偏向單一的素面背景，但一樣處處充滿驚奇和驚喜」
   ① 背景 ＝ 一片素色；232 塊同一個顏色的石頭，自己飛來飛去，排成拱門長廊、石柱海、雙螺旋樓梯、時鐘、大齒輪…（每次抽一種樣子＋一種冷色）
   ② 掉下來的時候石頭是一口深井；快到地面 ➜ 整口井散開，重新排成一個房間
   ③ 答對 ➜ 光波往外推開、石頭變成翅膀、鑽石、花、石頭龍…＋寶箱 ➜ 坐交通工具離開（trip.js）
   🔒 題目出來以後，石頭只有很慢的動作，不擋字、不震。
   做法：一種幾何（切邊的方塊）畫 232 次 ＝ 只畫 1 次；鏡子地板 ＝ 上下顛倒再畫一次。顏色全部是「螢幕上看到的顏色」（W.INV 反算）。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, S = W.sh, B = W.B, P = W.Game.prototype, PI = Math.PI;
  var N = 232, VX = 0, VY = -60; W.VAT = { x: VX, y: VY };
  function dsp(h) { return V(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); }

  /* ===== 冷色：b1 b2 ＝ 背景（上、下）、lo mi hi ＝ 石頭暗、中、亮、ac ＝ 光、fl ＝ 地板；k ＝ 主角身上的光 ===== */
  var PAL = W.VPAL = {
    ice: { ir: 'ice', b1: '#d3ecf7', b2: '#9ccbe2', lo: '#4a8bb3', mi: '#93c9e3', hi: '#f6fdff', ac: '#28c8f0', fl: '#a4d2e6', k: ['#f2fbff', 2.7, '#cfeaff', '#6fa4c8', 1.05] },
    night: { ir: 'blue', b1: '#20398a', b2: '#0c1840', lo: '#0d1a48', mi: '#2d4aa6', hi: '#93adff', ac: '#7fe6ff', fl: '#11225a', k: ['#d5e2ff', 2.2, '#5f7ce0', '#141d4c', .9] },
    teal: { ir: 'aqua', b1: '#3a9caa', b2: '#0f4a5c', lo: '#0c3f50', mi: '#318f9c', hi: '#bdf5f0', ac: '#a4ffe8', fl: '#155c6c', k: ['#e6fffb', 2.4, '#7fd8dc', '#0f4450', .95] },
    violet: { ir: 'violet', b1: '#9a9ae8', b2: '#4d4aa6', lo: '#33307e', mi: '#7f7cd6', hi: '#eae6ff', ac: '#9ff0ff', fl: '#5a56b4', k: ['#f2efff', 2.4, '#b5b2ff', '#3a3786', .95] },
    silver: { ir: 'ice', b1: '#e2e9f1', b2: '#abb9cb', lo: '#6a7c95', mi: '#b7c5d5', hi: '#ffffff', ac: '#4fb8ff', fl: '#b9c6d6', k: ['#ffffff', 2.7, '#dfeaf6', '#8593a8', 1.05] },
    aqua: { ir: 'aqua', b1: '#9ae3d7', b2: '#45a4a0', lo: '#226f76', mi: '#70c9bf', hi: '#eefffb', ac: '#fff3a0', fl: '#5fb6ae', k: ['#f4fffb', 2.5, '#bdf2e8', '#2f7f7c', 1.0] },
    deep: { ir: 'blue', b1: '#2a6ecb', b2: '#0c2f6c', lo: '#0b285f', mi: '#2c6bc2', hi: '#bce0ff', ac: '#ffe07a', fl: '#114088', k: ['#e2f0ff', 2.3, '#6fa8ee', '#0c2a62', .92] }
  };

  /* ===== 石頭排成什麼樣子：[x, y, z, 寬, 高, 深, 轉 x, 轉 y, 轉 z]，或 f(第幾塊, 時間, 輸出) ===== */
  function Bx(A, x, y, z, w, h, d, rx, ry, rz) { A.push([x, y, z, w, h, d, rx || 0, ry || 0, rz || 0]); }
  function Arch(A, x, z, r, hp, th, dp, n, m, ry) {
    var i, a, c = Math.cos(ry || 0), s = Math.sin(ry || 0), put = function (px, y, w, h, d, rz) { Bx(A, x + px * c, y, z - px * s, w, h, d, 0, ry || 0, rz || 0); };
    for (i = 0; i < n; i++) { a = PI * (i + .5) / n; put(Math.cos(a) * r, hp + Math.sin(a) * r, th, PI * (r + th * .25) / n - .03, dp, a); }
    for (i = 0; i < m; i++) { put(r, hp * (i + .5) / m, th, hp / m - .05, dp, 0); put(-r, hp * (i + .5) / m, th, hp / m - .05, dp, 0); }
  }
  var X0 = 1.0, e1 = new T.Euler(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), v1 = V(), ZZ = V(0, 0, 1), YY = V(0, 1, 0), XX = V(1, 0, 0);
  /* 一圈一圈的方形（沙漏、鑽石用）*/
  function squares(cx, cy, cz, wf, n, st) { var A = [], j, k, m, w, s; for (j = -n; j <= n; j++) { w = wf(Math.abs(j)); m = Math.max(1, Math.round(w * 2 / 1.24)); if (w < .75) { Bx(A, cx, cy + j * st, cz, 1.1, st - .06, 1.1); continue; } s = w * 2 / m; for (k = 0; k < m; k++) { Bx(A, cx - w + s * k + .02, cy + j * st, cz + w, s - .05, st - .06, 1.0); Bx(A, cx + w, cy + j * st, cz + w - s * k - .02, 1.0, st - .06, s - .05); Bx(A, cx + w - s * k - .02, cy + j * st, cz - w, s - .05, st - .06, 1.0); Bx(A, cx - w, cy + j * st, cz - w + s * k + .02, 1.0, st - .06, s - .05); } } return A; }
  /* 整個東西一起轉：先排好，再照中心轉 */
  function spun(A, c, axis, sp, tilt) { var L = A.map(function (a) { e1.set(a[6], a[7], a[8]); return { p: V(a[0] - c[0], a[1] - c[1], a[2] - c[2]), h: [a[3], a[4], a[5]], q: new T.Quaternion().setFromEuler(e1) }; }), tq = new T.Quaternion().setFromAxisAngle(ZZ, tilt || 0), Q = new T.Quaternion(), lt = -1; return { n: L.length, f: function (i, t, o) { if (t !== lt) { lt = t; Q.setFromAxisAngle(axis, t * sp).premultiply(tq); } var l = L[i]; o.p.copy(l.p).applyQuaternion(Q); o.p.x += c[0]; o.p.y += c[1]; o.p.z += c[2]; o.h = l.h; o.q.copy(Q).multiply(l.q); } }; }
  var LAY = W.VLAY = {
    /* 拱門長廊 */
    hall: function () { var A = [], k; for (k = 0; k < 6; k++) Arch(A, X0, -5.4 - k * 4.4, 5.3, 3.0, 1.30, 1.6, 11, 3); for (k = 0; k < 6; k++) { Arch(A, X0 + 10.3, -7.6 - k * 4.4, 3.0, 2.6, .85, 1.0, 7, 1); Arch(A, X0 - 10.3, -7.6 - k * 4.4, 3.0, 2.6, .85, 1.0, 7, 1); } for (k = 0; k < 12; k++) Bx(A, X0, .08, -3.6 - k * 2.2, 3.4, .16, 1.7); return A; },
    /* 冰柱：左右兩邊從水裡斜斜長出來，中間留空（看得到整座冰宮）*/
    shard: function () {
      var A = [], r = W.rng(77), i, s, x, z, h, w, put = function (x, y, z, w, h, d, a, b, c) { Bx(A, x, y, z, w, h, d, a, b, c); A[A.length - 1][9] = .90; };
      for (i = 0; i < 92; i++) { s = i % 2 ? 1 : -1; z = -2.6 - r() * 14; x = X0 + s * (4.9 + r() * 6.2 - z * .24); h = 2.0 + r() * r() * 9.6; w = .55 + r() * .75 + h * .045; put(x, h * .40 - .4, z, w, h, w * (.8 + r() * .4), (r() - .5) * .30, r() * 3, s * -(.06 + r() * .40)); }
      for (i = 0; i < 60; i++) { s = i % 2 ? 1 : -1; x = X0 + s * (2.9 + r() * 6.4); z = -3.6 - r() * 9; h = .7 + r() * 1.7; w = .30 + r() * .32; put(x, h * .34 - .12, z, w, h, w, (r() - .5) * .6, r() * 3, s * -(.10 + r() * .70)); }
      for (i = 0; i < 18; i++) { w = .8 + r() * 1.5; Bx(A, X0 - 9 + r() * 20, .02, -4 - r() * 13, w, .10, w * (.6 + r() * .5), 0, r() * 3, 0); }
      return A;
    },
    /* 石柱海：一波一波慢慢起伏 */
    organ: function () { return { n: 220, f: function (i, t, o) { var gx = i % 22, gz = Math.floor(i / 22), x = -15.2 + gx * 1.46 + (gz % 2) * .73, z = -4.6 - gz * 1.75, d = Math.abs(x - X0), h = .34 + Math.pow(gz / 9, 1.25) * 5.6 + Math.pow(d / 15, 2) * 4.6 * (.35 + gz * .10) + (.12 + gz * .10) * Math.sin(gx * .62 + gz * .9 - t * .55) + (.10 + gz * .06) * Math.sin(gx * .27 - gz * .5 + t * .35); h = Math.max(.12, h); o.p.set(x, h / 2, z); o.h = [1.36, h, 1.36]; o.q.identity(); } }; },
    /* 雙螺旋樓梯 */
    helix: function () { var A = [], i, a, k, h; for (i = 0; i < 88; i++) for (k = 0; k < 2; k++) { a = i * .215 + k * PI; Bx(A, X0 + Math.cos(a) * 4.5, .22 + i * .150, -11 + Math.sin(a) * 4.5, 3.3, .32, 1.12, 0, -a, 0); } for (i = 0; i < 11; i++) Bx(A, X0, .62 + i * 1.28, -11, 1.75, 1.2, 1.75, 0, i * .28, 0); for (i = 0; i < 40; i++) { a = PI + PI * (i + .5) / 40; h = 5 + 6.5 * Math.abs(Math.sin(i * 1.7)); Bx(A, X0 + Math.cos(a) * 16, h / 2, -12 + Math.sin(a) * 13, 1.5, h, 1.0, 0, -a, 0); } return A; },
    /* 一圈套一圈、各轉各的大環 */
    gyro: function () { var R = [[3.1, 26], [5.0, 42], [7.0, 60], [9.2, 80]], I = [], C = V(X0, 6.0, -13), ax = [V(1, .25, 0).normalize(), V(.2, 1, 0).normalize(), V(.8, .5, .3).normalize(), V(.1, 1, .15).normalize()], sp = [.34, -.26, .20, .13], ph = [.9, .5, .7, .28]; R.forEach(function (r, j) { for (var i = 0; i < r[1]; i++) I.push([j, i / r[1] * TAU, r[0], PI * 2 * r[0] / r[1]]); }); I.push([-1]); return { n: I.length, f: function (i, t, o) { var q = I[i]; if (q[0] < 0) { o.p.copy(C); o.h = [1.9, 1.9, 1.9]; e1.set(t * .4, t * .55, .6); o.q.setFromEuler(e1); return; } q1.setFromAxisAngle(ax[q[0]], t * sp[q[0]] + ph[q[0]]); o.p.set(Math.cos(q[1]) * q[2], Math.sin(q[1]) * q[2], 0).applyQuaternion(q1).add(C); o.h = [.62 + q[2] * .05, q[3] - .05, .95]; o.q.copy(q1).multiply(q2.setFromAxisAngle(ZZ, q[1])); } }; },
    /* 沙漏 */
    glass: function () { return spun(squares(X0, 6.0, -13, function (j) { return .62 + j * .62; }, 6, .92), [X0, 6.0, -13], YY, .11); },
    /* 一層一層的大門 */
    door: function () { var A = [], k, i, h; for (k = 0; k < 7; k++) { var z = -5.6 - k * 3.2, w = 3.3 - k * .06, H = 8.8 - k * .35; for (i = 0; i < 5; i++) { Bx(A, X0 - w, H * (i + .5) / 5, z, 1.25, H / 5 - .05, 1.5); Bx(A, X0 + w, H * (i + .5) / 5, z, 1.25, H / 5 - .05, 1.5); Bx(A, X0 + (i - 2) * w * .53, H + .55, z, w * .53 - .05, 1.05, 1.7); } } for (k = 0; k < 7; k++) for (i = -1; i < 2; i += 2) { h = [11, 7.4, 13, 9, 14, 8, 12][k]; for (var j = 0; j < 4; j++) Bx(A, X0 + i * (7.4 + (k % 3) * 2.7), h * (j + .5) / 4, -5.5 - k * 2.7, 2.1, h / 4 - .06, 2.0); } for (k = 0; k < 14; k++) Bx(A, X0, .07, -3.2 - k * 1.75, 3.6, .14, 1.5); return A; },
    /* 魔術方塊 */
    cube: function () { var A = [], i, j, k, c = 1.34, r = 3; for (i = -r; i <= r; i++) for (j = -r; j <= r; j++) for (k = -r; k <= r; k++) if (Math.max(Math.abs(i), Math.abs(j), Math.abs(k)) === r) Bx(A, X0 + i * c, 6.4 + j * c, -14 + k * c, c - .14, c - .14, c - .14); return spun(A, [X0, 6.4, -14], V(.35, 1, .1).normalize(), .16, .35); },
    /* 星球 */
    globe: function () { var A = [], i, n = 226, y, r, a, R = 5.6; for (i = 0; i < n; i++) { y = 1 - 2 * (i + .5) / n; r = Math.sqrt(1 - y * y); a = i * 2.39996; v1.set(Math.cos(a) * r, y, Math.sin(a) * r); q1.setFromUnitVectors(ZZ, v1); e1.setFromQuaternion(q1); Bx(A, X0 + v1.x * R, 6.3 + v1.y * R, -14 + v1.z * R, .98, .98, 1.2 + .8 * ((i * 7) % 5 === 0), e1.x, e1.y, e1.z); } return spun(A, [X0, 6.3, -14], YY, .13, .22); },
    /* 大時鐘：指針會走 */
    clock: function () { var I = [], i, C = [X0, 6.35, -11.4], SC = .60; for (i = 0; i < 72; i++) I.push([0, i / 72 * TAU, 8.2, .62, .66, 1.5]); for (i = 0; i < 60; i++) I.push([0, i / 60 * TAU, 7.0, i % 5 ? .55 : .0, .34, .8]); for (i = 0; i < 12; i++) { I.push([0, i / 12 * TAU, 6.2, 2.0, .72, 1.3]); I.push([0, i / 12 * TAU, 4.3, .34, .34, .5]); } for (i = 0; i < 8; i++) I.push([1, i * .72 + .4, 0, .62, .68, .9]); for (i = 0; i < 6; i++) I.push([2, i * .72 + .4, 0, .85, .68, .9]); for (i = 0; i < 30; i++) I.push([0, i / 30 * TAU, 2.2, .5, .42, .6]); for (i = 0; i < 24; i++) I.push([3, i / 24 * TAU, 10.6, .9, 1.9, .9]); I.push([4]); return { n: I.length, f: function (i, t, o) { var q = I[i], a, r; o.q.identity(); if (q[0] === 4) { o.p.set(C[0], C[1], C[2] + .5); o.h = [1.3, 1.3, 1.2]; o.q.setFromAxisAngle(ZZ, t * .5); return; } if (q[0] === 1 || q[0] === 2) { a = (q[0] === 1 ? -t * .9 + 1.2 : -t * .12 + 2.6); r = q[1] * .68; o.p.set(C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r, C[2] + .75); o.h = [q[4] * .68, q[3] * .8 * (1 - i % 8 * .05), q[5]]; o.q.setFromAxisAngle(ZZ, a); return; } a = q[1] + (q[0] === 3 ? t * .10 : 0); r = (q[0] === 3 ? 9.7 : q[2]) * SC; o.p.set(C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r, C[2] - (q[0] === 3 ? 1.1 : 0)); o.h = [(q[3] || .9) * SC, q[4] * (q[0] === 3 ? .70 : SC), q[5] * .8]; o.q.setFromAxisAngle(ZZ, a); } }; },
    /* 三個咬在一起的大齒輪 */
    gear: function () { var I = [], mk = function (cx, cy, cz, r, nt, dir, ph) { var i, k, n = nt * 2; for (i = 0; i < n; i++) I.push([cx, cy, cz, r, i / n * TAU, dir, ph, 1.05, TAU * r / n - .04, 1.5, nt]); for (i = 0; i < nt; i++) I.push([cx, cy, cz, r + 1.0, i / nt * TAU + PI / n, dir, ph, 1.1, TAU * r / n * .82, 1.4, nt]); for (k = 0; k < 6; k++) for (i = 0; i < 3; i++) I.push([cx, cy, cz, r * (.28 + i * .22), k / 6 * TAU, dir, ph, r * .21, .62, .9, nt]); for (i = 0; i < 6; i++) I.push([cx, cy, cz, .62, i / 6 * TAU, dir, ph, .7, .75, 1.7, nt]); }; mk(X0 + 2.6, 6.2, -14, 5.0, 16, 1, 0); mk(X0 - 6.6, 3.9, -14, 3.12, 10, -1, .16); mk(X0 + 10.6, 11.0, -15, 3.12, 10, -1, .05); return { n: Math.min(N, I.length), f: function (i, t, o) { var q = I[i], a = q[4] + q[5] * t * 2.2 / q[10] + q[6]; o.p.set(q[0] + Math.cos(a) * q[3], q[1] + Math.sin(a) * q[3], q[2]); o.h = [q[7], q[8], q[9]]; o.q.setFromAxisAngle(ZZ, a); } }; },

    /* ----- 掉下來的深井（後半圈，不擋主角）、散開 ----- */
    shaft: function () { var A = [], k, i, a, r = 5.7, n; for (k = 0; k < 12; k++) { n = 19; for (i = 0; i < n; i++) { a = TAU * (i + .5 * (k % 2)) / n; Bx(A, -3.6 + Math.cos(a) * r, 2.0 + k * 3.0, Math.sin(a) * r - .4, 1.0 + .7 * ((i * 5 + k * 3) % 4 === 0), 1.55, 1.66, 0, -a, 0); } } return A; },
    burst: function () { var A = [], i, r = W.rng(41); for (i = 0; i < N; i++) { var a = r() * TAU, b = 5 + r() * 11; Bx(A, X0 + Math.cos(a) * b, 6 + Math.sin(a) * b * .62, -5 - r() * 17, .5 + r() * 1.1, .5 + r() * 1.1, .5 + r() * 1.1, r() * 6, r() * 6, r() * 6); } return A; },

    /* ----- 答對以後 ----- */
    /* 一對大翅膀（在主角背後張開，會拍）*/
    wing: function () { var I = [], L = [[10, 4, 6.4, .30], [8, 3, 4.6, -.6], [6, 2, 2.9, -1.4]], j, k, d; L.forEach(function (l, w) { for (j = 0; j < l[0]; j++) for (k = 0; k < l[1]; k++) for (d = -1; d < 2; d += 2) I.push([d, j / (l[0] - 1), (k + .5) / l[1], l[2], l[3], w, l[1]]); }); for (j = 0; j < 34; j++) I.push([0, j / 34 * TAU]); return { n: I.length, f: function (i, t, o) { var q = I[i], x = o.hx - VX, fl = Math.sin(t * 2.6) * .10; if (!q[0]) { o.p.set(x + Math.cos(q[1] + t * .3) * 2.1, 3.9 + Math.sin(q[1] + t * .3) * 2.1, -2.6); o.h = [.34, .36, .4]; o.q.setFromAxisAngle(ZZ, q[1] + t * .3); return; } var a = lerp(1.18, -.50, q[1]) + fl * (1 + q[1]), r = 1.2 + q[2] * q[3] * (1 - .42 * Math.pow(q[1], 1.6)), ro = .9 + q[1] * .6; o.p.set(x + q[0] * (ro + Math.cos(a) * r), 2.5 + Math.sin(a) * r + (1 - q[1]) * .9, -3.0 - q[5] * -.42 - q[1] * .5); o.h = [q[3] / q[6] * (1 - .36 * q[1]) - .06, .60 - q[5] * .06, .30]; o.q.setFromAxisAngle(ZZ, q[0] > 0 ? a : PI - a); } }; },
    /* 鑽石 */
    gem: function () { return spun(squares(X0, 6.6, -12, function (j) { return 4.35 - j * .62; }, 6, .92), [X0, 6.6, -12], YY, .8, .12); },
    /* 蓮花：三層花瓣一片一片打開 */
    bloom: function () { var I = [], j, k, l, C = V(X0, 5.4, -10.5), tl = new T.Quaternion().setFromAxisAngle(XX, -.62), NP = [7, 9, 11], LN = [2.5, 3.9, 5.3], qa = new T.Quaternion(); for (l = 0; l < 3; l++) for (j = 0; j < NP[l]; j++) for (k = 0; k < 7; k++) I.push([l, j / NP[l] * TAU + l * .24, k]); for (j = 0; j < 38; j++) I.push([3, j * 2.39996, j]); return { n: I.length, f: function (i, t, o) { var q = I[i], op = ss(0, 1.6, t), a = q[1] + t * .10, u, r, h, w, el; if (q[0] === 3) { r = .21 * Math.sqrt(q[2]); o.p.set(Math.cos(a) * r, .7 - r * r * .22, Math.sin(a) * r); o.h = [.24, .8, .24]; o.q.identity(); } else { u = (q[2] + .5) / 7; el = lerp(1.40, [.98, .58, .16][q[0]], op); w = (1.55 + q[0] * .34) * Math.pow(Math.sin(PI * (.13 + u * .80)), .8); r = .55 + Math.cos(el + u * u * .20) * LN[q[0]] * u; h = Math.sin(el + u * u * .20) * LN[q[0]] * u - q[0] * .30; o.p.set(Math.cos(a) * r, h, Math.sin(a) * r); o.h = [LN[q[0]] / 7 * 1.12, .17, Math.max(.16, w)]; o.q.setFromAxisAngle(YY, -a).multiply(q2.setFromAxisAngle(ZZ, el + u * u * .60)); } o.p.multiplyScalar(1.18).applyQuaternion(qa.copy(tl).conjugate()).add(C); o.h = [o.h[0] * 1.18, o.h[1] * 1.18, o.h[2] * 1.18]; o.q.premultiply(qa); } }; },
    /* 往上的大樓梯 */
    stair: function () { var A = [], i, w; for (i = 0; i < 34; i++) { w = 6.4 - i * .11; Bx(A, X0, .18 + i * .36, -4.4 - i * .62, w, .42, .86); Bx(A, X0 - w / 2 - .5, .55 + i * .36, -4.4 - i * .62, .62, 1.15, .7); Bx(A, X0 + w / 2 + .5, .55 + i * .36, -4.4 - i * .62, .62, 1.15, .7); } Arch(A, X0, -26.5, 4.4, 15.4, 1.3, 1.6, 13, 4); for (i = 0; i < 20; i++) Bx(A, X0 + (i % 2 ? 1 : -1) * (6.6 + (i % 3) * 2.2), 1.2 + i * .62, -5 - i * 1.0, 1.3, 1.3, 1.3, .3 * i, .5 * i, 0); return A; },
    /* 石頭龍：在房間裡飛一圈 */
    drag: function () {
      var I = [], j, k, HS = 1.0; for (j = 0; j < 46; j++) for (k = 0; k < 4; k++) I.push([j, k]);
      /* 頭：[往前, 往上, 往旁邊, 長, 高, 寬, 往上轉] */
      [[0, .10, 0, 1.7, 1.15, 1.5, 0], [1.25, .02, 0, 1.5, .62, 1.05, -.06], [2.05, .16, 0, .5, .34, .9, .3], [1.1, -.66, 0, 1.75, .24, .92, .20], [.62, .66, .52, .9, .26, .30, .25], [.62, .66, -.52, .9, .26, .30, .25], [-1.05, 1.02, .62, 1.7, .30, .30, -.42], [-1.05, 1.02, -.62, 1.7, .30, .30, -.42], [-2.25, 1.78, .80, 1.2, .22, .22, -.70], [-2.25, 1.78, -.80, 1.2, .22, .22, -.70], [-.35, -.1, .98, .95, .62, .24, -.25], [-.35, -.1, -.98, .95, .62, .24, -.25], [-1.1, .10, 1.12, .8, .34, .18, -.45], [-1.1, .10, -1.12, .8, .34, .18, -.45], [1.75, -.34, .40, .16, .40, .16, 0], [1.75, -.34, -.40, .16, .40, .16, 0], [1.35, -.34, .44, .14, .32, .14, 0], [1.35, -.34, -.44, .14, .32, .14, 0], [2.2, .34, .34, 1.9, .10, .10, .5], [2.2, .34, -.34, 1.9, .10, .10, .5]].forEach(function (q) { I.push([-1, q]); });
      /* 四隻腳 */
      [[9, 1], [9, -1], [24, 1], [24, -1]].forEach(function (q) { I.push([-2, q[0], q[1], 0]); I.push([-2, q[0], q[1], 1]); I.push([-2, q[0], q[1], 2]); });
      var pt = function (s, v) { var a = s * .128; return v.set(X0 + .4 + Math.cos(a) * 8.4, 6.7 + Math.sin(a * 2.0 + .6) * 2.3, -10.8 + Math.sin(a) * 6.0); }, a = V(), b = V(), m = new T.Matrix4(), s0 = V(), up = V(), q3 = new T.Quaternion();
      return { n: I.length, f: function (i, t, o) {
        var q = I[i], s = t * 7.4 + 22 - (q[0] === -1 ? -1.4 : q[0] === -2 ? q[1] * .58 : q[0] * .58), k, w, h; pt(s + .3, a); pt(s - .3, b); a.sub(b).normalize(); s0.crossVectors(a, YY).normalize(); up.crossVectors(s0, a); m.makeBasis(a, up, s0); o.q.setFromRotationMatrix(m); pt(s, o.p);
        if (q[0] === -1) { h = q[1]; o.p.addScaledVector(a, h[0] * HS).addScaledVector(up, h[1] * HS).addScaledVector(s0, h[2] * HS); o.h = [h[3] * HS, h[4] * HS, h[5] * HS]; o.q.multiply(q3.setFromAxisAngle(ZZ, h[6])); return; }
        if (q[0] === -2) { h = q[3]; k = Math.sin(t * 5 + q[1]) * .25; o.p.addScaledVector(up, [-.75, -1.25, -1.5][h]).addScaledVector(s0, q[2] * [.75, .95, 1.0][h]).addScaledVector(a, [-.1, -.35 + k, .1 + k][h]); o.h = [[.5, .32, .8][h], [.9, .8, .2][h], [.45, .3, .5][h]]; return; }
        k = q[0] / 45; w = (.95 + .75 * Math.sin(PI * Math.min(1, k * 1.5))) * (1 - .86 * k * k); if (q[1] === 3) { o.p.addScaledVector(up, w * .62); o.h = [.24, .42 * (1 - k * .5), .14]; o.q.multiply(q3.setFromAxisAngle(ZZ, .55)); return; }
        /* 背、左肚子、右肚子 */ if (q[1] === 0) { o.p.addScaledVector(up, w * .24); o.h = [.60, w * .52, w * .86]; } else { o.p.addScaledVector(up, -w * .22).addScaledVector(s0, (q[1] === 1 ? 1 : -1) * w * .25); o.h = [.56, w * .50, w * .52]; }
      } };
    }
  };
  /* 出題的時候用哪幾種、答對以後用哪幾種 */
  W.VI = ['shard', 'organ', 'gyro', 'globe', 'clock', 'gear', 'door'];
  W.VQ = ['hall', 'organ', 'helix', 'gyro', 'glass', 'door', 'cube', 'globe', 'clock', 'gear']; W.VA = ['wing', 'gem', 'bloom', 'stair', 'drag'];

  /* ===== 切邊的方塊：不管拉多長，邊邊都切一樣寬 ===== */
  function chamfer() {
    var P0 = [], NN = [], I = [], F = [], add = function (L, n, f) { var a = L.map(function (q) { return V(q[0] * (1 - .3 * q[3]), q[1] * (1 - .3 * q[4]), q[2] * (1 - .3 * q[5])); }), c = V().crossVectors(a[1].clone().sub(a[0]), a[2].clone().sub(a[0])); if (c.dot(V(n[0], n[1], n[2])) < 0) L = L.slice().reverse(); (L.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]).forEach(function (i) { var q = L[i], l = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]); P0.push(q[0], q[1], q[2]); I.push(q[3], q[4], q[5]); NN.push(n[0] / l, n[1] / l, n[2] / l); F.push(f); }); }, k, s, t, m, l;
    for (k = 0; k < 3; k++) for (s = -1; s < 2; s += 2) { l = (k + 1) % 3; m = (k + 2) % 3; add([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (e) { var q = [0, 0, 0, 1, 1, 1]; q[k] = s; q[l] = e[0]; q[m] = e[1]; q[3 + k] = 0; return q; }), [k === 0 ? s : 0, k === 1 ? s : 0, k === 2 ? s : 0], 0); }
    for (k = 0; k < 3; k++) { l = (k + 1) % 3; m = (k + 2) % 3; for (s = -1; s < 2; s += 2) for (t = -1; t < 2; t += 2) { var v = function (e, on) { var q = [0, 0, 0, 1, 1, 1]; q[k] = s; q[l] = t; q[m] = e; q[3 + on] = 0; return q; }, n = [0, 0, 0]; n[k] = s; n[l] = t; add([v(-1, k), v(1, k), v(1, l), v(-1, l)], n, 1); } }
    for (k = 0; k < 8; k++) { var a = [k & 1 ? 1 : -1, k & 2 ? 1 : -1, k & 4 ? 1 : -1]; add([[a[0], a[1], a[2], 0, 1, 1], [a[0], a[1], a[2], 1, 0, 1], [a[0], a[1], a[2], 1, 1, 0]], a, 1); }
    return { p: P0, n: NN, i: I, f: F };
  }
  var BG = 'uniform vec3 uB1,uB2,uLo,uMi,uHi,uAc,uFl;uniform vec4 uRs,uDc,uW;uniform float uFd;' +
    /* 素色的背景：上下只差一點點；中間一個很大的圓（月亮、圓環、月牙、一道光），顏色也只差一點點 */
    'vec3 vbg(vec2 s){vec2 q=(s-uDc.xy)*vec2(uRs.z,1.);float r=length(q),k=0.;if(uRs.w>3.5)k=smoothstep(.055,.045,abs(q.x))*smoothstep(-.35,.3,q.y);else if(uRs.w>2.5)k=smoothstep(uDc.z+.004,uDc.z-.004,r)*smoothstep(uDc.z*.92-.004,uDc.z*.92+.004,length(q-vec2(uDc.z*.36,uDc.z*.16)));else if(uRs.w>1.5)k=smoothstep(uDc.z+.004,uDc.z-.004,r)*smoothstep(uDc.z*.86-.004,uDc.z*.86+.004,r);else if(uRs.w>.5)k=smoothstep(uDc.z+.004,uDc.z-.004,r);vec3 c=mix(uB2,uB1,smoothstep(.0,.95,s.y));c=mix(c,uB1,.35*exp(-r*r*3.));return mix(c,mix(uB1,uHi,.62),k*uDc.w);}' +
    /* 老師的冰宮殿（訊息 50 的 15）：亮暗染成這一次的冷色；答對 ➜ 從主角開始，一圈一圈融化成同一個構圖的金色聖殿
       uPv ＝ 左右、上下、一個畫面看到多高、多濃；uPo ＝ 近的東西移多少、地平線在螢幕哪裡、水裡的倒影；uPw ＝ 從哪裡開始、多大、邊邊的光 */
    'uniform sampler2D uPt,uPg,uPd,uPn;uniform vec4 uPv,uPo,uPw;' +
    'vec2 vgk(vec2 s){float w=uPw.z-length((s-uPw.xy)*vec2(uRs.z,1.))+(texture2D(uPn,s*vec2(2.3,1.7)).r-.5)*.24;return vec2(smoothstep(0.,.05,w),(exp(-w*w*900.)*.85+exp(-w*w*70.)*.22)*uPw.w)*step(.001,uPw.z);}' +
    'vec3 vpic(vec2 s,vec3 c){vec2 q=vec2(.5)+(s-.5)*vec2(uPv.z*uRs.z/2.333,uPv.z)+uPv.xy;q.x=1.-abs(1.-mod(q.x,2.));q.y=abs(q.y);float d=texture2D(uPd,q).r;q=clamp(q+uPo.xy*(d-.4),.003,.997);float l=texture2D(uPt,q).r;vec3 m=mix(uB2,uB1,.30),a=mix(uLo*.60,m,smoothstep(0.,.46,l));a=mix(a,uHi,smoothstep(.40,1.,l));vec2 k=vgk(s);c=mix(c,a,uPv.w);c=mix(c,texture2D(uPg,q).rgb,k.x*uPv.w);return c+vec3(1.,.80,.42)*k.y;}' +
    'vec3 vbk(vec2 s){vec3 c=vbg(s);if(uPv.w>.004)c=vpic(s,c);return c;}';

  function Vault(g) {
    var q = this, e = g.e, G = q.G = new T.Group(), c = chamfer(), i, mk; q.g = g; q.ups = []; q.cull = []; q.z = { dust: '#dff2ff', low: -400, x0: VX - 6.6, x1: VX + 6.8, len: 30 }; q.isles = [{ userData: { o: { x0: VX - 7.8, x1: VX + 8, h: function () { return VY; } } } }]; q.top = function () { return VY; }; q.t = 0; q.lt = 0; q.k = 1;
    var u = q.u = { uB1: { value: V() }, uB2: { value: V() }, uLo: { value: V() }, uMi: { value: V() }, uHi: { value: V() }, uAc: { value: V() }, uFl: { value: V() }, uRs: { value: new T.Vector4(1, 1, 1, 1) }, uDc: { value: new T.Vector4(.5, .62, .25, .55) }, uW: { value: new T.Vector4(0, 0, 0, 0) }, uFd: { value: .030 }, uL: { value: V(-.42, .74, .52).normalize() }, uGl: { value: 0 }, uPt: { value: null }, uPg: { value: null }, uPd: { value: null }, uPn: { value: E3.noise() }, uPv: { value: new T.Vector4(0, 0, 1.3, 0) }, uPo: { value: new T.Vector4(0, 0, .51, 0) }, uPw: { value: new T.Vector4(.5, .4, 0, 0) }, uR: { value: new T.Vector4(0, 0, 9, 0) } }, cu = function (o) { o = o || {}; for (var k in u) o[k] = u[k]; return o; };
    /* 背景 */
    var bm = new T.ShaderMaterial({ uniforms: cu(), vertexShader: 'void main(){gl_Position=vec4(position.xy,.99999,1.);}', fragmentShader: 'precision highp float;' + W.INV + BG + 'void main(){gl_FragColor=vec4(w1I(clamp(vbk(gl_FragCoord.xy*uRs.xy),0.,1.)),1.);}', depthWrite: false, toneMapped: false, uniformsNeedUpdate: true }); bm.uniforms.uGy = S.uGy; bm.userData.nb = 1; var b = new T.Mesh(new T.PlaneGeometry(2, 2), bm); b.renderOrder = -99; b.frustumCulled = false; b.name = 'vbg'; G.add(b);
    /* 石頭 */
    var ge = q.ge = new T.InstancedBufferGeometry(); [['position', c.p, 3], ['normal', c.n, 3], ['aI', c.i, 3], ['aF', c.f, 1]].forEach(function (a) { ge.setAttribute(a[0], new T.Float32BufferAttribute(a[1], a[2])); }); q.aP = new T.InstancedBufferAttribute(new Float32Array(N * 4), 4); q.aS = new T.InstancedBufferAttribute(new Float32Array(N * 4), 4); q.aQ = new T.InstancedBufferAttribute(new Float32Array(N * 4), 4);[q.aP, q.aS, q.aQ].forEach(function (a) { a.setUsage(T.DynamicDrawUsage); }); ge.setAttribute('aP', q.aP); ge.setAttribute('aS', q.aS); ge.setAttribute('aQ', q.aQ); ge.instanceCount = N;
    mk = function (my) { var m = W.shm({ side: my ? T.BackSide : T.FrontSide, u: cu(), vd: 'attribute vec3 aI;attribute float aF;attribute vec4 aP,aS,aQ;varying vec3 vN,vL;varying vec2 vS;vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}', v: 'vec3 hs=aS.xyz;float b=min(.075,min(hs.x,min(hs.y,hs.z))*.42);vec3 l=p*hs-p*aI*b;l.xz*=1.-aP.w*(p.y*.5+.5);vec3 w=aP.xyz+qr(aQ,l);vN=qr(aQ,normal);vL=l+aS.w*vec3(3.,5.,7.);vS=vec2(aF,0.);' + (my ? 'w.y=-w.y;vN.y=-vN.y;' : '') + 'wp=vec4(w+vec3(' + VX.toFixed(1) + ',' + VY.toFixed(1) + ',0.),1.);', fd: W.INV + BG + 'uniform vec3 uL;uniform float uGl;varying vec3 vN,vL;varying vec2 vS;', f: 'vec3 N=normalize(vN);' + (my ? 'N.y=-N.y;' : '') + 'float d=dot(N,uL)*.5+.5,h=abs(vWp.y-(' + VY.toFixed(1) + '));float n=texture2D(uN,vL.xy*.16+vL.z*.13).r*.6+texture2D(uN,vL.zy*.47).g*.4;vec2 ss=gl_FragCoord.xy*uRs.xy,gk=vgk(ss);vec3 Lo=mix(uLo,vec3(.42,.25,.08),gk.x),Mi=mix(uMi,vec3(.87,.64,.27),gk.x),Hi=mix(uHi,vec3(1.,.97,.80),gk.x),c=mix(Lo,Mi,smoothstep(.06,.50,d+(n-.5)*.10));c=mix(c,Hi,smoothstep(.50,.99,d+(n-.5)*.10));c*=.94+.12*n;c=mix(c,mix(Lo,Mi,.30),smoothstep(3.0,0.,h)*.34*(1.-.5*N.y));c=mix(c,Hi,vS.x*.42*smoothstep(.30,.85,d));float f=1.-exp(-pow(vD*uFd,1.9));c=mix(c,vbk(ss),f)+vec3(1.,.80,.42)*gk.y;float w=distance(vWp.xy,uW.xy)+max(0.,-vWp.z)*.35-uW.z,e=exp(-w*w*.55)*uW.w+uGl*vS.x*(.55+.45*sin(uTm*2.+vL.x*.7+vL.y));e*=1.-f*.75;vec3 Ac=mix(uAc,vec3(1.,.86,.46),gk.x);e*=1.-.45*gk.x;c=mix(c,Ac,clamp(e*(.40+.6*vS.x),0.,1.));gl_FragColor=vec4(w1I(min(c,1.))+Ac*Ac*e*(.25+1.6*vS.x),1.);' }); m.userData.key = 'vb' + (my ? 1 : 0); var o = new T.Mesh(ge, m); o.frustumCulled = false; o.renderOrder = my ? -40 : 0; o.name = my ? 'vmir' : 'vblk'; return o; };
    G.add(q.mr = mk(1), q.bl = mk(0));
    /* 鏡子地板：腳下一圈一圈的水波、主角的影子、光 */
    var fm = W.shm({ tr: 1, dw: false, u: cu({ uHp: S.uHr }), v: 'wp=modelMatrix*vec4(p,1.);', fd: W.INV + BG + 'uniform vec4 uR,uHp;', f: 'float f=1.-exp(-pow(vD*uFd,1.9)),n=texture2D(uN,vWp.xz*vec2(.05,.09)+vec2(uTm*.010,0.)).r,n2=texture2D(uN,vWp.xz*vec2(.13,.41)-vec2(uTm*.02,0.)).g;vec3 c=uFl*(.93+.12*n);vec2 z=vWp.xz-uR.xy;float r=length(z),k=0.;for(int i=0;i<3;i++){float t=uR.z-float(i)*.32;if(t>0.){float e=r-t*3.1;k+=exp(-e*e*(20.-min(t,2.)*6.))*exp(-t*1.15);}}c=mix(c,uAc,clamp(k*uR.w,0.,.85));c=mix(c,uHi,smoothstep(.60,.86,n2)*.22*(1.-f));vec2 s=(vWp.xz-uHp.xz);c=mix(c,uHi,.30*exp(-dot(s,s)*.05));float hh=max(0.,uHp.y-(' + VY.toFixed(1) + '));c=mix(c,uLo,.55*exp(-dot(s*vec2(1.,1.6),s*vec2(1.,1.6))*(3.2/(1.+hh*.8)))/(1.+hh*.7));vec2 ss=gl_FragCoord.xy*uRs.xy;vec3 bk=vbk(ss);if(uPv.w>.004){vec2 gk=vgk(ss);vec3 rf=vbk(vec2(ss.x+(n2-.5)*.05*(1.-f),2.*uPo.z-ss.y+(n-.5)*.03));c=mix(c,mix(c,vec3(.20,.50,.52)*(.8+.5*n),.8),gk.x);c=mix(c,rf*mix(vec3(.80),vec3(.72,.92,.90),gk.x),uPo.w*(.35+.55*f));c+=vec3(1.,.86,.5)*gk.x*smoothstep(.66,.90,n2)*.22*(1.-f);}c=mix(c,bk,f);gl_FragColor=vec4(w1I(clamp(c,0.,1.)),mix(.70,1.,smoothstep(.55,1.,f)));' }), fl = new T.Mesh(new T.PlaneGeometry(130, 74).rotateX(-PI / 2), fm); fl.position.set(VX, VY, -23); fl.frustumCulled = false; fl.renderOrder = -30; fl.name = 'vfl'; G.add(fl); q.fm = fm;
    /* 從洞口照下來的光 */
    q.ray = W.rays([[0, 17, -.6, 1.5, 17.4, .04, 1], [.4, 17, -1.0, .7, 17.4, .02, 1.5]], '#ffffff', .34); G.add(q.ray);
    q.c = []; q.s = []; for (i = 0; i < N; i++) { q.c.push({ p: V(), h: V(), q: new T.Quaternion(), w: 0 }); q.s.push({ p: V(), h: V(), q: new T.Quaternion(), w: 0, d: 0, m: V(), r: i * .618 % 1 }); q.aS.array[i * 4 + 3] = (i * .618) % 1; } q.o = { p: V(), h: null, q: new T.Quaternion(), hx: 0 };
    G.visible = false; e.S.add(G);
  }
  var K = Vault.prototype;
  /* 換顏色 */
  K.color = function (k) { var q = this, p = PAL[k], u = q.u; q.pal = p; q.pk = k; u.uB1.value.copy(dsp(p.b1)); u.uB2.value.copy(dsp(p.b2)); u.uLo.value.copy(dsp(p.lo)); u.uMi.value.copy(dsp(p.mi)); u.uHi.value.copy(dsp(p.hi)); u.uAc.value.copy(dsp(p.ac)); u.uFl.value.copy(dsp(p.fl)); q.ray.material.uniforms.c1.value.copy(lin(p.hi)); };
  /* 換一種排法：sec 幾秒、st 先後差多少、by ＝ 誰先飛（'x' 'y' 'c' 離中心、'r' 亂）、at 從哪裡算 */
  function layOf(k) { var L = LAY[k](), i, r = W.rng(k.length * 31 + 7), A, D, o; if (L.f) { o = L; } else { A = L.map(function (a) { e1.set(a[6], a[7], a[8]); return { p: V(a[0], a[1], a[2]), h: [a[3], a[4], a[5]], q: new T.Quaternion().setFromEuler(e1), w: a[9] || 0 }; }); o = { n: Math.min(N, A.length), st: 1, f: function (i, t, o) { o.p.copy(A[i].p); o.h = A[i].h; o.w = A[i].w; o.q.copy(A[i].q); } }; }
    /* 多出來的 ＝ 飄在遠方的小方塊 */
    D = []; for (i = o.n; i < N; i++) D[i] = [X0 + (r() - .5) * 30, 1 + r() * 12, -9 - r() * 16, .14 + r() * .3, r() * 6, r()]; return { k: k, n: o.n, st: o.st, f: function (i, t, w) { if (i < o.n) return o.f(i, t, w); var d = D[i]; w.p.set(d[0], d[1] + Math.sin(t * .4 + d[4]) * .3, d[2]); w.h = [d[3], d[3], d[3]]; e1.set(t * .2 + d[4], t * .15 + d[5], 0); w.q.setFromEuler(e1); } }; }
  K.morph = function (k, sec, st, by) {
    var q = this, L = q.L = layOf(k), i, c, s, a = 0, o = q.o; q.lt = 0; q.k = 0; q.sec = sec || 1.3; q.stg = st === undefined ? .7 : st; q.o.hx = q.g.p.x;
    for (i = 0; i < N; i++) { c = q.c[i]; s = q.s[i]; s.p.copy(c.p); s.h.copy(c.h); s.q.copy(c.q); s.w = c.w; o.w = 0; L.f(i, 0, o); a = by === 'y' ? clamp(c.p.y / 34, 0, 1) : by === 'x' ? clamp((o.p.x + 15) / 30, 0, 1) : by === 'c' ? clamp(Math.sqrt((o.p.x - X0) * (o.p.x - X0) + (o.p.y - 5) * (o.p.y - 5)) / 12, 0, 1) : s.r; s.d = a * .8 + s.r * .2; s.m.set(rnd(-2.5, 2.5), rnd(.5, 4.5), rnd(-1.5, 2)); }
  };
  K.snap = function (k) { var q = this; q.morph(k, .01, 0); q.k = 1; q.put(0); };
  /* 一圈光往外推：石頭的邊亮起來 */
  K.wave = function (x, y, sec) { this.wv = { t: 0, x: x, y: y, s: sec || 1.4 }; };
  /* 踩到地板 ➜ 水波 */
  K.drip = function (x, z, a) { var u = this.u.uR.value; u.set(x, z || 0, 0, a === undefined ? 1 : a); };
  K.put = function (dt) {
    var q = this, L = q.L, i, o = q.o, c, s, k, tt, a = q.aP.array, h = q.aS.array, r = q.aQ.array, mv = q.k < 1; q.lt += dt; if (mv) q.k = Math.min(1, q.k + dt / (q.sec * (1 + q.stg))); if (!mv && L.st && q.dn === L) { return; } tt = q.k * (1 + q.stg);
    for (i = 0; i < N; i++) { c = q.c[i]; o.w = 0; L.f(i, q.lt, o); if (mv) { s = q.s[i]; k = clamp(tt - s.d * q.stg, 0, 1); k = k * k * (3 - 2 * k); var b = Math.sin(k * PI); c.p.lerpVectors(s.p, o.p, k); c.p.addScaledVector(s.m, b); c.h.set(lerp(s.h.x, o.h[0], k), lerp(s.h.y, o.h[1], k), lerp(s.h.z, o.h[2], k)); c.q.copy(s.q).slerp(o.q, k); c.w = lerp(s.w, o.w, k); if (b > .01) c.q.multiply(q2.setFromAxisAngle(i % 2 ? XX : YY, b * 1.3 * (s.r - .5) * 2)); } else { c.p.copy(o.p); c.h.set(o.h[0], o.h[1], o.h[2]); c.q.copy(o.q); c.w = o.w; } k = i * 4; a[k] = c.p.x; a[k + 1] = c.p.y; a[k + 2] = c.p.z; a[k + 3] = c.w; h[k] = c.h.x / 2; h[k + 1] = c.h.y / 2; h[k + 2] = c.h.z / 2; r[k] = c.q.x; r[k + 1] = c.q.y; r[k + 2] = c.q.z; r[k + 3] = c.q.w; }
    q.aP.needsUpdate = q.aS.needsUpdate = q.aQ.needsUpdate = true; q.dn = q.k >= 1 ? L : null;
  };
  /* 冰宮殿：第一次用到才下載（三張一共不到半個 MB）*/
  K.pic = function (on) { var q = this, u = q.u; q.pc = 0; u.uPv.value.w = 0; u.uPw.value.z = 0; u.uPw.value.w = 0; q.gd = 0; if (!q.tx) { q.tx = 1; q.tn = 0; [['uPt', 'i'], ['uPg', 'g'], ['uPd', 'd']].forEach(function (a, i) { var im = new Image(), t = new T.Texture(); t.colorSpace = T.NoColorSpace; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; im.onload = function () { t.image = im; t.needsUpdate = true; setTimeout(function () { try { q.g.e.R.initTexture(t); } catch (e) { } u[a[0]].value = t; q.tn++; }, 70 * i); }; im.onerror = function () { E3.fail = (E3.fail || 0) + 1; }; im.src = (W.SKYDIR || '../../world1/sky/') + 'vt_' + a[1] + '.webp'; }); } if (on && q.tn === 3) { q.pc = 1; u.uPv.value.w = 1; } return q.pc; };
  /* 答對：冰融化，變成金色聖殿 */
  K.gild = function (sec) { var q = this, v = q.g.p, s = q.scr(v.x, v.y + 1, 0); if (!q.pc) return 0; q.gd = .0001; q.gs = sec || 1.5; q.u.uPw.value.set(s[0], s[1], .001, 1); return 1; };
  var sv = V(); K.scr = function (x, y, z) { sv.set(x, y, z).project(this.g.e.cam[0]); return [sv.x * .5 + .5, sv.y * .5 + .5]; };
  var fw = V(), GK = ['#fff0c8', 2.9, '#ffe6b0', '#6a7a58', 1.12];
  K.look = function (dt) {
    var q = this, g = q.g, e = g.e, u = q.u, C = e.cam[0], a, b, hs, hx, tf = Math.tan(C.fov * PI / 360), w = u.uPw.value; if (!q.pc) return; C.getWorldDirection(fw); a = Math.asin(clamp(fw.y, -.99, .99)); b = Math.atan2(fw.x, -fw.z); hs = .5 - Math.tan(clamp(a, -1.2, 1.2)) / (2 * tf); hx = Math.tan(clamp(b, -1.2, 1.2)) / (2 * tf * (e.W / e.H)); u.uPv.value.z = e.W < e.H ? 1.02 : 1.34; var hv = u.uPv.value.z; u.uPv.value.y = .295 - .5 - (hs - .5) * hv; u.uPv.value.x = .062 + (hx - .142) * hv * (e.W / e.H) / 2.333 + (C.position.x - VX) * .006;
    u.uPo.value.set(clamp((C.position.x - VX) * .010, -.04, .04) + Math.sin(q.t * .23) * .006, Math.sin(q.t * .31) * .004, hs, 1);
    if (q.gd > 0 && q.gd < 1) { q.gd = Math.min(1, q.gd + dt / q.gs); var k = q.gd; w.z = 2.6 * k * k * (1.6 - .6 * k); w.w = 1.1 * (1 - k) * Math.min(1, k * 14); var L = [e.key, e.hem], z = Math.min(1, dt * 3.2); e.key.color.lerp(lin(GK[0]), z); e.key.intensity += (GK[1] - e.key.intensity) * z; e.hem.color.lerp(lin(GK[2]), z); e.hem.groundColor.lerp(lin(GK[3]), z); e.hem.intensity += (GK[4] - e.hem.intensity) * z; if (W.rim) W.rim.color.lerp(lin('#ffd98a'), z); }
    if (q.gd > .15 && Math.random() < dt * 34) e.p(VX + rnd(-8, 9), VY + rnd(5, 9), rnd(-7, 1.5), rnd(-.9, .5), -rnd(.5, 1.5), 0, rnd(3, 4.6), rnd(.12, .28), lin(Math.random() < .6 ? '#fffdf0' : '#ffe08a').multiplyScalar(1.15), 5, 0, .1);
  };
  K.up = function (dt) {
    var q = this, e = q.g.e, u = q.u, w = q.wv, p = q.g.p; q.t += dt; q.put(dt); q.look(dt); u.uRs.value.set(1 / e.pw, 1 / e.ph, e.W / e.H, q.dk); u.uR.value.z += dt; if (w) { w.t += dt; var x = w.t / w.s; if (x >= 1) { q.wv = null; u.uW.value.w = 0; } else u.uW.value.set(w.x, w.y, 28 * x, 1.1 * (1 - x) * Math.min(1, x * 12)); } u.uGl.value += ((q.gl || 0) - u.uGl.value) * Math.min(1, dt * 3);
    if (p.on && Math.abs(p.vx) > 2) { q.dr = (q.dr || 0) - dt; if (q.dr < 0) { q.dr = .34; q.drip(p.x, 0, .55); } }
    if (Math.random() < dt * 10) e.p(p.x + rnd(-9, 9), VY + rnd(0, 8), rnd(-6, 1), rnd(-.12, .12), rnd(.12, .5), 0, rnd(1.6, 3), rnd(.05, .13), lin(q.pal.hi).multiplyScalar(1.1), 0, 0, .3);
    q.refl();
  };
  /* 主角在地板上的倒影：同一副骨頭，上下顛倒再畫一次（不畫描線）*/
  K.refl = function () {
    var q = this, h = q.g.hero, r = h.rig; if (!r || q.g.e.q < 2) return; if (q.rf && q.rf.r === r) { q.rf.L.forEach(function (o) { o.visible = q.G.visible; }); return; } if (q.rf) q.rf.L.forEach(function (o) { q.G.remove(o); });
    var L = []; r.O.forEach(function (o) { if (o.material.defines && o.material.defines.OUTL) return; var m = new T.SkinnedMesh(o.geometry, o.material); m.bindMode = 'detached'; m.bind(r.sk, new T.Matrix4()); m.matrixAutoUpdate = false; m.matrix.set(1, 0, 0, 0, 0, -1, 0, 2 * VY, 0, 0, 1, 0, 0, 0, 0, 1); m.frustumCulled = false; m.renderOrder = -36; q.G.add(m); L.push(m); }); q.rf = { r: r, L: L };
  };
  /* 主角身上的光：地宮 ＝ 冷色 */
  K.light = function (on) { var g = this.g, e = g.e, k; if (on) { k = this.pal.k; if (!this.lk) this.lk = [e.key.color.clone(), e.key.intensity, e.hem.color.clone(), e.hem.groundColor.clone(), e.hem.intensity, W.rim ? W.rim.color.clone() : null, W.rim ? W.rim.intensity : 0]; e.key.color.copy(lin(k[0])); e.key.intensity = k[1]; e.hem.color.copy(lin(k[2])); e.hem.groundColor.copy(lin(k[3])); e.hem.intensity = k[4]; if (W.rim) { W.rim.color.copy(lin(this.pal.ac)); W.rim.intensity = 2.4; } } else if (this.lk) { k = this.lk; this.lk = null; e.key.color.copy(k[0]); e.key.intensity = k[1]; e.hem.color.copy(k[2]); e.hem.groundColor.copy(k[3]); e.hem.intensity = k[4]; if (W.rim) { W.rim.color.copy(k[5]); W.rim.intensity = k[6]; } } };
  K.ry = function () { };
  W.Vault = Vault;
  P.vault = function () { var g = this; if (!g.vt) { g.vt = new Vault(g); g.vt.ups.push(function (dt) { g.vt.up(dt); }); } return g.vt; };
})();
