/* world1/gen.js — 《World One》每一次的路都不同（老師 2026-12-25 訊息 45：「每一關每一次驚奇和驚喜必須不同…嚴禁：同樣的地點、同樣的時間、同樣的玩法」）
   一段路 ＝ 電腦現場排出來的：島有幾座、多長、多高，平台怎麼動，星輪排成什麼樣子，小怪、寶箱、斷橋在哪裡，每一次都重新排（W.gen）。
   背景 ＝ 老師的 14 張奇幻地方輪流（sky.js 的 W.SKYP）；草、葉子、石頭跟著換成那個地方的顏色（W.GP）。
   順序：封面（永遠是晨光浮島，一樣的第一座島）➜ 第一段路 ➜ 時鐘大門 ➜ 交通工具 ➜ 隧道 ➜ 奇幻的地方（飛）➜ 同一個地方的地面（跑）➜ …
   教學示範（how.js）用原來的 W.Z[1]，不可以改。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, ss = W.ss, rnd = U.rnd, S = W.sh, B = W.B, P = W.Game.prototype, PI = Math.PI, ID = 900;

  /* ===== 每一個地方的草、石頭 =====
     l ＝ 草和葉子 [暗, 中, 亮]；s ＝ 石頭 [暗, 中, 亮]；k ＝ [草換多少, 石頭換多少, 花的顏色留多少, 亮度]；h ＝ 遠一點的懸崖；pe ＝ 飄的花瓣；du ＝ 腳下的灰塵 */
  var GP = W.GP = {
    sea: { l: ['#06414a', '#17938c', '#a6f7dc'], s: ['#12384e', '#4b93a8', '#e2faf2'], k: [.94, .62, .85, 1], h: '#3a93aa', pe: ['#9ff4ff', '#ffffff'], du: '#c9f4f4' },
    neon: { l: ['#1b1148', '#5a3cd2', '#86f2ff'], s: ['#161334', '#57509c', '#dcd2ff'], k: [.95, .72, .8, 1], h: '#463a88', pe: ['#7ff4ff', '#ff8af0'], du: '#b8a8ff' },
    crys: { l: ['#2a1450', '#7d4cb8', '#ecbeff'], s: ['#221a40', '#776a9e', '#f4e8ff'], k: [.93, .62, .9, 1], h: '#5a4880', pe: ['#ff9cf0', '#c9a0ff'], du: '#e6ccff' },
    cloud: { l: ['#7c4654', '#e79a9e', '#fff0da'], s: ['#7a606e', '#d9c1b2', '#fffaf0'], k: [.88, .50, .9, 1], h: '#e6c4bc', pe: ['#ffb8d0', '#fff0c0'], du: '#ffe9dc' },
    gala: { l: ['#0b1542', '#2c60c6', '#92f2ff'], s: ['#12183c', '#4c5c94', '#d6e6ff'], k: [.95, .72, .8, 1], h: '#2a366e', pe: ['#bfeaff', '#ffd97a'], du: '#b8c8ff' },
    volc: { l: ['#2a0c08', '#ac3812', '#ffc650'], s: ['#1c1212', '#604a40', '#e6bea4'], k: [.95, .78, .7, 1], h: '#642a1c', pe: ['#ff8a2a', '#ffc24a'], du: '#8a7068' },
    gard: { l: ['#1c5424', '#62ae40', '#ecf596'], s: ['#5c5444', '#b8a888', '#fff6dc'], k: [.55, .28, 1, 1], h: '#c4cc9c', pe: ['#fff3b0', '#d8ffb0'], du: '#e6dcb8' },
    auro: { l: ['#4f7fa8', '#cbe8f6', '#ffffff'], s: ['#1f3e5a', '#6a9ab6', '#ecfcff'], k: [.97, .66, .7, 1], h: '#4a7c94', pe: ['#ffffff', '#dff4ff'], du: '#ffffff' },
    crys3: { l: ['#3e2146', '#94608e', '#ffcfe6'], s: ['#3a2848', '#957aa4', '#ffe8f4'], k: [.93, .66, .9, 1], h: '#8c6498', pe: ['#ffb0d8', '#ffe0b0'], du: '#e8c8e4' },
    volc2: { l: ['#15151d', '#40444f', '#b4bccb'], s: ['#191920', '#565966', '#e4e8f2'], k: [.95, .74, .8, .96], h: '#4c4a54', pe: ['#ff8a2a', '#ffc24a'], du: '#9c98a4' },
    stage2: { l: ['#4a2f18', '#a37844', '#f3d598'], s: ['#4c3022', '#a47a5a', '#ffe6c8'], k: [.86, .56, 1, 1], h: '#b88468', pe: ['#ffc48a', '#8fd4ff'], du: '#e8c4a0' },
    stage3: { l: ['#5a4818', '#b39544', '#ffeba8'], s: ['#5c4c2c', '#b4a078', '#fff4d4'], k: [.82, .40, 1, 1], h: '#c4b078', pe: ['#ffe27a', '#ffffff'], du: '#f0dca4' },
    stage4: { l: ['#1b1c46', '#54549a', '#c3c0ff'], s: ['#24264e', '#6c70a8', '#e8ecff'], k: [.93, .64, .9, 1], h: '#6468a4', pe: ['#8fe8ff', '#d8c0ff'], du: '#c4c8f0' },
    stage5: { l: ['#28404c', '#5e907e', '#d4ecca'], s: ['#2c3440', '#7e8a96', '#f2f6fa'], k: [.82, .58, .9, 1], h: '#8a96a6', pe: ['#dfe8f4', '#9fd8ff'], du: '#c8d0dc' },
    cast: { l: ['#3c3418', '#8c7a34', '#f0d888'], s: ['#3a2a22', '#9c7a5c', '#ffe8c4'], k: [.80, .48, 1, 1], h: '#a8805c', pe: ['#ffd27a', '#fff0c0'], du: '#e0c49c' },
    stad: { l: ['#111b38', '#365690', '#abdcf8'], s: ['#182040', '#566694', '#dfeaff'], k: [.94, .68, .85, 1], h: '#34508c', pe: ['#7ff0ff', '#ffd97a'], du: '#bcd0ff' },
    moon: { l: ['#101a1e', '#36504e', '#a9c6b4'], s: ['#181e2c', '#525d74', '#d8e2f4'], k: [.90, .60, 1, .92], h: '#3c4868', pe: ['#ff4a2a', '#ff8a3a'], du: '#a8b4c4' },
    moon2: { l: ['#0f1b26', '#31485e', '#a4c0d4'], s: ['#181e2c', '#525d74', '#d8e2f4'], k: [.92, .62, 1, .92], h: '#3c5068', pe: ['#ff4a2a', '#ff8a4a'], du: '#a8b8c8' },
    colo: { l: ['#6a6456', '#c3bba4', '#fffcf0'], s: ['#646270', '#c4c2cc', '#ffffff'], k: [.95, .74, .8, 1], h: '#8c90b8', pe: ['#fff0b0', '#bfd4ff'], du: '#f4f0e4' },
    base: { l: ['#1d1b1b', '#5c564e', '#dcc79c'], s: ['#1c1c20', '#625f60', '#f0e0bc'], k: [.96, .78, .5, .96], h: '#5c5044', pe: ['#ffd08a', '#7fe8ff'], du: '#a49c90' },
    sanc: { l: ['#2c4a1c', '#7ca43c', '#f4f8a4'], s: ['#4c4430', '#b8a878', '#fffae0'], k: [.72, .42, 1, 1], h: '#a8a47c', pe: ['#ffffff', '#fff0b0'], du: '#e8e0bc' }
  };
  function h3(h, m, o) { o = o || V(); o.set(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); return m ? o.multiply(m) : o; }
  /* 天色（跟那張畫同一種）➜ 三個倍數 */
  function toneOf(pic) { var t = pic && pic.u.uTi.value; return t ? V(lerp(1, t.x, t.w), lerp(1, t.y, t.w), lerp(1, t.z, t.w)) : V(1, 1, 1); }
  function tint(q, m) {
    if (!S.uKs) return; if (!q) { S.uKs.value.set(0, 0, 0, 1); S.uHz.value.set(.80, .85, .93); return; }
    var K = S.uKg.value, i; for (i = 0; i < 3; i++) { h3(q.l[i], m, K[i]); h3(q.s[i], m, K[i + 3]); } S.uKs.value.set(q.k[0], q.k[1], q.k[2], q.k[3]); h3(q.h, m, S.uHz.value);
  }

  /* ===== 老師的畫當這一段路的背景：主角往前跑 ➜ 畫往左走；跳高、鏡頭轉 ➜ 畫跟著動 ===== */
  W.picBack = function (O, z) {
    var am = 0, L = W.SKYP[z.pic]; O.pic = z.pic; O.sky = new T.Group(); O.G.add(O.sky); O.ch = 0; O.chime = function () { O.ch = 1; };
    O.ups.push(function (dt, g) { O.ch = Math.max(0, O.ch - dt / 1.7); am -= dt * (L.am === 'cloud' ? 1.6 : 7) * (g.e.q > 1 ? 1 : .4); while (am < 0) { am += 1; W.SKYH.AM[L.am](g, g.p.x + 2.5, g.cam.y + 1.4, 0); } });
  };
  /* 每次畫以前，從真的鏡頭算畫要放哪裡 */
  function follow(q, g, cam) {
    var O = g.O, z = O && O.z; if (!z || !z.pic || q.n !== z.pic || g.sky || g.trp === 2) return; var E = cam.matrixWorld.elements, a = cam.aspect || 1.333, fz = Math.max(.2, E[10]), fx = E[12] - E[8] / fz * E[14], t = clamp((fx - z.pa) / (z.pb - z.pa), 0, 1), hv = .80, X = Math.max(.12, 2.3328 - hv * a) * .90, x = lerp(lerp(-X, X, q.p0 || 0), X, t), yw = clamp((Math.atan2(-E[8], fz) - .178) * 1.1, -.24, .24), pt = clamp((-E[9] / fz + .02) * .5, -.12, .12), dy = clamp((E[13] - 3.4) * .016, -.05, .13);
    var V0 = [x + yw, -.13 + dy + pt, x * .74 + yw * .7, dy * 1.3, 0, hv], b = q.bl, k; if (b) { k = ss(0, 1.5, g.t - b.t); if (k >= 1 || g.t < b.t) q.bl = null; else V0 = V0.map(function (v, i) { return lerp(b.v[i], v, k); }); }
    q.view(V0[0], V0[1], V0[2], V0[3], V0[4], V0[5]); var m = q.t0 || (q.t0 = toneOf(q)); k = O.ch * O.ch; q.u.uTi.value.set(m.x * (1 + k * .34), m.y * (1 + k * .26), m.z * (1 + k * .10), 1);
  }
  /* 兩張畫輪流：skc ＝ 現在看到的、skp ＝ 下一張（先下載）*/
  P.picOn = function (n) {
    var g = this, a = g.skc, b = g.skp; if (!n) { if (a) a.G.visible = false; return; }
    if (!(a && a.n === n)) { if (!b || b.n !== n) return; g.skc = b; g.skp = a || new W.SkyPic(g.e); g.skp.G.visible = false; g.skp.t0 = null; b.t0 = null; b.L[0].onBeforeRender = function (r, s, cam) { if (g.skc === b) follow(b, g, cam); }; } g.skc.u.uA.value = 1; g.skc.u.uE.value = W.SKYP[n].ef || 0;
  };

  /* ===== 排一段路 ===== */
  function mk(r) { return { f: function (a, b) { return a + r() * (b - a); }, i: function (a, b) { return a + Math.floor(r() * (b - a + 1)); }, k: function (L) { return L[Math.floor(r() * L.length)]; }, y: function (p) { return r() < p; } }; }
  var DK = ['col', 'col2', 'bal', 'arr', 'rockp', 'rockq', 'clump', 'bushl', 'bushr', 'delp', 'arch'];
  function Course(seed) { var c = this; c.r = mk(W.rng(seed)); c.x = 0; c.y = 0; c.nf = 0; c.z = { isles: [], dec: [], plats: [], coins: [], foes: [], seg: [], sta: [], trig: [], hid: [] }; }
  var C = Course.prototype;
  /* 一座島：len 多長、flat 最後幾公尺要平、f0 一開始幾公尺要平 */
  C.isle = function (len, o) {
    o = o || {}; var c = this, r = c.r, x0 = c.x, x1 = x0 + len, y = c.y, P0 = [[x0, y]], x = x0, fx = x1 - (o.flat || 2.5), I; if (o.f0) { x = x0 + o.f0; P0.push([x, y]); }
    while (fx - x > 5) { x = fx - x < 11 ? fx : x + r.f(6, 9); y = clamp(y + (y < .7 ? 1 : y > 2.6 ? -1 : r.y(.5) ? 1 : -1) * r.f(.3, 1.35), .1, 3.2); P0.push([x, y]); } if (x < x1) P0.push([x1, y]);
    I = { x0: x0, x1: x1, y: P0, F: o.F || r.f(2.4, 2.75), B: o.B || r.f(3.4, 3.8), D: r.f(7, 8.6), hill: r.f(.3, .5), sd: r.i(1, 60), calm: [], bare: [] }; c.z.isles.push(I); c.z.dec.push([]); c.I = I; c.h = W.prof(P0); c.x = x1; c.y = y; return I;
  };
  /* 擺設：石柱、欄杆、石頭、花叢 */
  C.deco = function () { var c = this, r = c.r, I = c.I, D = c.z.dec[c.z.dec.length - 1], x = I.x0 + r.f(1.6, 3.4), la = '', ar = 0, k; if (I.fix || I.dc) return; I.dc = 1; var no = function (x) { return I.calm.some(function (q) { return x > q[0] + 2 && x < q[1] - 1; }) || I.bare.some(function (q) { return x > q[0] - 1.4 && x < q[1] + 1.4; }); }; while (x < I.x1 - 1.4) { if (!no(x)) { do { k = r.k(DK); } while (k === la || (k === 'arch' && ar)); la = k; if (k === 'arch') ar = 1; D.push([k, x, -r.f(2.55, 3.0), r.f(.86, 1.02), r.y(.5) ? 1 : 0, k === 'bushl' ? 1.15 : 1]); } x += r.f(4.0, 6.2); } };
  /* 地上：星輪（直的、拱的、波浪、樓梯）和小怪 */
  C.fill = function (a, b) {
    var c = this, r = c.r, z = c.z, x = a, k, n, la = ''; while (x < b - 5) {
      do { k = r.k(['line', 'arc', 'wave', 'tall', 'bug', 'bug', 'fly', 'fly', 'none']); } while (k === la); la = k;
      if ((k === 'bug' || k === 'fly') && (c.nf > 3 || b - x < 7.5 || x - (c.lf || -99) < 11)) k = r.k(['line', 'arc']);
      if (k === 'line') { n = r.i(4, 6); z.coins.push([x, 1.0, n, 1.2, 0, 0, 1]); x += n * 1.2 + 2; } else if (k === 'arc') { z.coins.push([x, 1.3, 5, 1.2, r.f(1.2, 1.8), 0, 1]); x += 8; } else if (k === 'wave') { z.coins.push([x, 1.1, 4, 1.1, 1.0, 0, 1], [x + 4.5, 1.1, 4, 1.1, 1.0, 0, 1]); x += 10.5; } else if (k === 'tall') { z.coins.push([x, 1.0, 3, .9, 0, 2.4, 1], [x + 3.4, 3.4, 3, .9, 0, -2.4, 1]); x += 8; }
      else if (k === 'bug') { n = Math.min(b - x, r.f(8, 11)); z.foes.push(['bug', x + n * .6, x, x + n, 0, r.f(1.2, 2.1)]); c.nf++; c.lf = x; x += n + 1; } else if (k === 'fly') { n = Math.min(b - x, r.f(8, 11)); z.foes.push(['fly', x + n * .6, x, x + n, c.h(x + n / 2) + r.f(2.4, 3.1), r.f(1.2, 1.8)]); c.nf++; c.lf = x; z.coins.push([x + 1, 1.0, 4, 1.2, 0, 0, 1]); x += n + 1; } else x += r.f(2, 4);
    }
  };
  /* 島上面再一層平台，最上面藏一個寶箱 */
  C.high = function (a, n) { var c = this, r = c.r, z = c.z, x = a, y = c.h(a) + r.f(2.1, 2.4), i, w; for (i = 0; i < n; i++) { w = i === n - 1 ? 3.6 : 3.2; z.plats.push([x, y, w, r.y(.35) ? [0, .5, r.f(4, 5), r.f(0, 6)] : r.y(.3) ? [.9, 0, 5, r.f(0, 6)] : 0]); if (i < n - 1) z.coins.push([x - .9, y + 1.45, 3, .95]); else z.hid.push([x, y]); x += r.f(4.2, 4.8); y += r.f(1.2, 1.7); } };
  /* 兩座島中間：平台 */
  C.steps = function (n, k) {
    var c = this, r = c.r, z = c.z, x = c.x + .35, y = c.y, y0 = c.y, i, w, g, mv, px; c.deco(); k = k || r.k(['up', 'zig', 'lift', 'swing', 'wave', 'long', 'hop']);
    for (i = 0; i < n; i++) {
      w = k === 'long' ? 5.4 : k === 'hop' ? 2.4 : r.k([3.2, 3.2, 3.8]); g = k === 'swing' ? r.f(1.9, 2.2) : r.f(1.3, 1.9); px = x + g + w / 2; mv = 0;
      if (k === 'up') y = Math.min(y + r.f(.8, 1.2), 5); else if (k === 'zig') y = y0 + (i % 2 ? r.f(1.5, 1.9) : r.f(.3, .6)); else if (k === 'lift') { y = y0 + .9; mv = [0, r.f(1.0, 1.3), r.f(4.4, 5.2), i * PI]; } else if (k === 'swing') { y = y0 + r.f(.3, .9); mv = [r.f(.8, 1.0), 0, r.f(4.6, 5.6), i * PI]; } else if (k === 'wave') { y = y0 + .7; mv = [0, .85, 4.2, -i * 1.1]; } else if (k === 'long') y = y0 + r.f(.6, 1.2); else y = y0 + r.f(.4, 1.3);
      z.plats.push([px, y, w, mv]); if (k === 'long') z.coins.push([px - 2, y + 1.3, 4, 1.25, .7]); else z.coins.push([px - (w > 3 ? 1.1 : .55), y + 1.5, w > 3 ? 3 : 2, 1.1, .4]); x = px + w / 2;
    }
    c.x = x + r.f(1.4, 1.9); c.y = clamp(y + r.f(-1.2, .1), .2, 3.0);
  };
  /* 斷橋＋怪獸（這一座島最後 10 公尺是平的）*/
  C.bridge = function (bk) {
    var c = this, r = c.r, I = c.I, xa = c.x + .6, xb = xa + 17.8, ya = c.y - .05, dy = r.k([0, 0, .2, -.2]), yb = Math.max(.15, ya + dy), wb = r.k([['ring', -.030], ['ring', .022], ['tw', .034], ['tw', -.030], 0]); if (!I.fix) I.calm.push([xa - 13.6, xa + 1.4]); c.deco();
    c.z.sta.push({ x: xa - 6.1, c: xa - 2.9, w: 8.9, cc: xa - 1.6, cp: xa - 3.0, gap: [xa, xb, ya, yb], y: 2.46, rs: 1.42, D: 11.5, up: 1.05, r: 3, first: c.first ? 1 : 0, bk: bk, onStart: function (g) { ['ring', 'tw'].forEach(function (k) { g.tw(B, k, 0, 2.2); }); }, after: function (g) { g.tell(rnd(0, 1) < .5 ? 'go' : 'here'); if (wb) g.tw(B, wb[0], wb[1], 4.5); } }); c.x = xb + .6; c.y = yb + .05; c.br = 1;
  };
  C.gate = function () { var c = this, x = c.x - 9; c.z.gate = x; c.z.x1 = x + 6; c.I.calm.push([x - 6.5, c.x]); c.I.bare.push([x - 2.6, x + 5.6, -3.9, -.1]); c.z.trig.push([x - 17, function (g) { ['ring', 'tw'].forEach(function (k) { g.tw(B, k, 0, 2.6); }); }]); c.z.len = c.x; };
  /* 驚奇在哪裡：離排句子的地方遠一點；從哪裡開始每次不一樣 */
  C.seg = function (a, b) { if (b - a > 15) this.z.seg.push([a + this.r.f(0, b - a - 14), b]); };
  /* 一座島的內容：從 a 到 b 放東西；hi ＝ 要不要上面一層 */
  C.body = function (a, b, hi) { var c = this; if (hi && b - a > 15) { var m = c.r.f(a + 1, b - 14); c.high(m + 2, c.r.i(2, 3)); if (m - a > 6) c.fill(a, m - 1); c.fill(m + 1, b); } else c.fill(a, b); };
  /* 路的排法（一個字母一種）：島、平台、斷橋的順序都不同 */
  var KN = W.GENK = {
    a: function (c, h) { h(26, 32, 1); c.steps(c.r.i(2, 3)); c.isle(c.r.f(26, 30), { flat: 10.5 }); c.body(c.I.x0 + 2, c.x - 14); c.seg(c.I.x0 + 1, c.x - 9); c.bridge(c.bk); c.fin(25); },
    b: function (c, h) { h(30, 34, 0, 10.5); c.bridge(c.bk); c.isle(c.r.f(21, 25), { f0: 3 }); c.body(c.I.x0 + 4, c.x - 2, 1); c.seg(c.I.x0 + 2, c.x); c.steps(c.r.i(2, 3)); c.fin(25); },
    c: function (c, h) { h(40, 46, 1, 10.5); c.bridge(c.bk); c.fin(38, 1); },
    d: function (c, h) { h(19, 23, 0); c.steps(2); c.isle(c.r.f(9, 12)); c.z.hid.push([c.x - c.r.f(4, 6), c.h(c.x - 5)]); c.z.coins.push([c.I.x0 + 1.5, 1.0, 4, 1.2, .8, 0, 1]); c.steps(c.r.i(2, 3)); c.isle(c.r.f(26, 30), { flat: 10.5 }); c.body(c.I.x0 + 2, c.x - 14); c.seg(c.I.x0 + 1, c.x - 9); c.bridge(c.bk); c.fin(24); },
    e: function (c, h) { h(19, 23, 0); c.steps(4, c.r.k(['wave', 'hop', 'zig'])); c.isle(c.r.f(34, 38), { flat: 10.5 }); c.body(c.I.x0 + 2, c.x - 14, 1); c.seg(c.I.x0 + 1, c.x - 9); c.bridge(c.bk); c.fin(24); },
    f: function (c, h) { h(27, 31, 0, 10.5); c.bridge(c.bk); c.isle(c.r.f(13, 16), { f0: 3 }); c.fill(c.I.x0 + 4, c.x - 1); c.steps(3); c.isle(c.r.f(11, 14)); c.z.hid.push([c.x - 5, c.h(c.x - 5)]); c.fill(c.I.x0 + 1, c.x - 5); c.steps(2); c.fin(24); }
  };
  C.fin = function (len, hi) { var c = this, br = c.br; c.isle(len + 4 + c.r.f(0, 3), { f0: br ? 3 : 0, flat: 20, F: 3.0, B: 3.8 }); c.body(c.I.x0 + (br ? 4 : 2), c.x - 17, hi); if (hi) c.seg(c.I.x0 + 3, c.x - 14); c.gate(); c.deco(); };

  /* pic ＝ 背景是哪一張畫（沒有 ＝ 第一段路，晨光浮島的畫）*/
  W.gen = function (seed, pic) {
    var c = new Course(seed), z = c.z, Z1 = W.Z[1], k = W.bag('gk', Object.keys(KN)), q = GP[pic], L = pic && W.SKYP[pic]; c.bk = W.bkPick ? W.bkPick() : 'titan'; c.first = !pic;
    KN[k](c, function (a, b, hi, flat) {   /* 第一座島 */
      /* 第一座島跟封面一模一樣（fix ＝ 不可以加東西，不然花草會突然換位置）*/
      if (!pic) { var I = Object.assign({ fix: 1 }, Z1.isles[0], { calm: [], bare: [] }); c.x = 33; c.y = .7; c.I = I; z.isles.push(I); z.dec.push(Z1.dec[0].slice()); c.h = W.prof(I.y); z.coins.push([8, 1.0, 5, 1.2, 0, 0, 1]); c.body(14.5, c.x - (flat ? 14 : 1), hi && !flat); c.seg(8, c.x - (flat ? 9 : 0)); return; }
      c.x = -13; c.y = c.r.f(.4, 1.6); c.isle(13 + c.r.f(a, b), { f0: 16, flat: flat }); c.body(7, c.x - (flat ? 14 : 1), hi); c.seg(6, c.x - (flat ? 9 : 0));
    });
    if (z.seg.length > 2) z.seg.splice(c.r.i(0, z.seg.length - 1), 1);
    z.name = L ? L.n : Z1.name; z.kit = 1; z.kd = k; z.start = [1, 0]; z.x0 = -5; z.seed = pic ? seed : 98; z.gnd = Z1.gnd; z.tex = ['z1g', 'z1c', 'z1p']; z.first = c.first; z.trig.push([c.r.f(7, 12), function (g) { g.tell(['follow', 'look', 'run'][Math.floor(Math.random() * 3)]); }]);
    if (pic) { z.pic = pic; z.pa = 2; z.pb = z.len - 6; z.pet = q.pe; z.dust = q.du; z.env = Object.assign({}, Z1.env, { fog: q.h, kc: L.li[0], ki: L.li[1], hs: L.li[2], hg: L.li[3], hi: L.li[4], rc: L.li[5], ri: 2.8, kd: [-.35, .62, .72], rd: [.55, .45, -.70], sd: [-.45, .64, .58], gs: L.li[0], ga: L.li[2] }); }
    else { var low = z.sta.map(function (s) { return [s.x - 19.5, s.x - 5.5, s.x + 7.5, s.x + 21.5]; }); z.env = Z1.env; z.dust = Z1.dust; z.paint = Z1.paint; z.mine = { xa: 3.5, xb: z.len - 7, low: low }; }
    return z;
  };

  /* ===== 先做好下一段路（一格做一步，不會頓）===== */
  P.mkZ = function (pic) { var g = this, id = ++ID; if (g.nz) g.rmZ(g.nz); W.Z[id] = W.gen(Math.floor(Math.random() * 1e8) + 1, pic); g.zs = g.zs || {}; g.zs[id] = W.build(g.e, id, 1); g.bq = g.zs[id].todo; g.nz = id; return id; };
  P.rmZ = function (id) { var g = this, O = g.zs && g.zs[id]; if (id < 900 || !O) return; delete g.zs[id]; delete W.Z[id]; if (g.nz === id) g.nz = 0; if (O.sky && O.sky === (g.zs[1] || {}).sky) g.zs[1].G.add(O.sky); O.todo = []; g.e.S.remove(O.G); (O.near || []).forEach(function (m) { m.geometry.dispose(); }); O.G.traverse(function (m) { if (/^(pet|dot)$/.test(m.name || '')) { m.geometry.dispose(); m.material.dispose(); } }); if (O.sk) { O.sk.o.geometry.dispose(); O.sk.o.material.dispose(); } };
  /* 下一段路是哪一個地方：剛剛飛過的那張畫；還沒飛過 ＝ 現在這張 */
  P.picNow = function () { var g = this; return g.lastPic || (g.skc && g.skc.ok ? g.skc.n : null); };
  P.preNext = function () { var g = this, n = g.picNow(), z = g.nz && W.Z[g.nz]; if (!z || (z.pic || null) !== n) g.mkZ(n); };
  P.nextZ = function () { var g = this, id; g.preNext(); id = g.nz; g.nz = 0; return id; };

  var EN0 = P.enter; P.enter = function (zi) {
    var g = this, z = W.Z[zi], z0 = g.zone, O1 = g.zs && g.zs[1], O = g.zs && g.zs[zi]; if (O) while (O.todo && O.todo.length) O.todo.shift()();
    /* 晨光浮島的畫：封面、示範、第一段路共用同一張 */
    if (O1 && !z.pic) { Object.assign(W.Z[1].paint, zi === 1 ? PA0 : z.mine); if (O && zi !== 1) { O.sky = O1.sky; O.chime = O1.chime; O.G.add(O1.sky); } else if (zi === 1) O1.G.add(O1.sky); }
    if (!g.lapGo) { g.lastPic = null; g.sup0 = 0; } g.picOn(z.pic); EN0.call(g, zi); tint(z.pic ? GP[z.pic] : null, z.pic && g.skc ? (g.skc.t0 = g.skc.t0 || toneOf(g.skc)) : null); if (z0 !== zi && z0 >= 900) g.rmZ(z0);
    g.hid = (z.hid || []).map(function (q) { return { x: q[0], y: q[1], on: 0 }; }); if (g.lapGo) g.rise();
  };
  /* 飛完 ➜ 不換畫面：主角往下俯衝，腳下的島一座一座升上來，跳下去就開始跑（從側面看的飛行才可以；其他玩法用轉場）*/
  var SO0 = P.skyOut; P.skyOut = function () {
    var g = this, z = g.sky, p = g.p, t = 0, x0, y0, q = g.skp; if (!z || z.lv) return; if (z.M !== 'fly' || g.o.gen === 0) { q.p0 = .1; q.bl = null; return SO0.call(g); }
    z.lv = 1; g.preNext(); g.wow(W.bag('ld', ['登陸！', '衝下去！', '踩上去！', '繼續衝！'])); g.nova.face('happy'); x0 = p.x - z.bx; y0 = p.y - Y1; z.ph = 'o'; z.fid = undefined; z.vt = 9;
    g.mode = function (dt) {
      t += dt; z.t += dt; z.v += (z.vt - z.v) * Math.min(1, dt * 3); z.bx += z.v * dt; p.x += z.v * dt; z.D += (8.6 - z.D) * Math.min(1, dt * 3); z.pan = Math.min(.8, z.pan + dt * z.v * .004); var x = W.SKYH.pic(g, z, dt), u = ss(0, .62, t); W.SKYH.amb(g, z, dt); B.px = z.bx; z.kf = Math.max(z.kf, .35); W.SKYH.steer(g, z, dt, z.bx + lerp(x0, -2.6, u), Y1 + lerp(y0, 2.7, u), 12); if (t < .62) return;
      var a = g.e.W / g.e.H, X = Math.max(.12, 2.3328 - .80 * a) * .90, o = { x: p.x - z.bx - .5, y: p.y - Y1, D: z.D, v: z.v }; q.bl = { v: [x + z.sx, z.sy, x * .72 + z.sx * 1.4, z.sy * .9, z.cz, .84], t: g.t }; q.p0 = clamp((x / X + 1) / 2, .02, .85); var r = g.rd; g.skyOff(); if (r) { r.G.scale.setScalar(1); r.G.rotation.order = 'XYZ'; r.G.rotation.set(0, 0, 0); } g.hero.pit = 0; g.nextG(z.k, o);
    };
  };
  var Y1 = W.SKYH.Y1;
  var PA0 = { xa: W.Z[1].paint.xa, xb: W.Z[1].paint.xb, low: W.Z[1].paint.low };
  /* 落地：一座一座島從下面升上來 */
  P.rise = function () { var g = this, O = g.O, L = O.near || [], t = 0, dy = g.dyn, bm = 0; L.forEach(function (m) { m.position.y = -30; }); if (dy) dy.visible = false; (g.fly1 = g.fly1 || []).push(function (dt) { var done = 1; t += dt; if (g.O !== O) { L.forEach(function (m) { m.position.y = 0; }); return false; } L.forEach(function (m) { var x = m.userData.x, k = clamp((t - clamp((Math.max(x[0], g.p.x - 9) - g.p.x + 9) / 80, 0, 1) * .8) / .80, 0, 1); if (k < 1) done = 0; k = 1 - k; m.position.y = -19 * k * k * k; }); if (t > .62 && dy && g.dyn === dy) dy.visible = true; if (t > .80 && !bm) { bm = 1; for (var i = 0; i < 16; i++) g.e.p(g.p.x + rnd(-6, 9), O.top(g.p.x) - .2, rnd(-1, 2.4), rnd(-1.4, 1.4), rnd(.6, 2.4), rnd(0, 1), rnd(.6, 1.1), rnd(.5, 1.3), lin(O.z.dust || '#ffffff').multiplyScalar(.7), 2, -.2, 1.8); } return !done; }); };

  /* ===== 開始一局：封面的第一座島後面接新的路 ===== */
  var BG0 = P.begin; P.begin = function () { var g = this, o = g.o, seen = 0, f; try { seen = localStorage.w1_seen === '1'; } catch (e) { } g.t0t = seen || o.t0 !== undefined ? +W.bag('t0', ['0', '1', '2', '3']) : 0; if (o.gen !== 0) { f = g.nz && !W.Z[g.nz].pic ? g.nz : g.mkZ(null); g.nz = 0; g.enter(f); W.Z[f].name = W.LAPN(g.t0t); } g.lap0(); BG0.call(g); };
  var MU0 = W.menu; W.menu = function (g) { MU0(g); if (g.o.gen !== 0 && !g.nz) g.mkZ(null); };

  /* ===== 時鐘大門 ➜ 交通工具從大門裡飛出來接主角（或自己跑進大門）➜ 隧道 ===== */
  P.nextLap = function () {
    if (this.trp || this.away()) return; var g = this, p = g.p, G = g.gate, RD = W.RD, gx = G ? G.x + .35 : p.x, gy = g.O.top(p.x), k = W.bag('ride', W.RIDES, function (k) { return k === 'door' || (!!RD[k] && k !== 'lift'); }), t = 0, ph = 0, x0 = p.x, q = RD[k], r, a = V(), b = V(), c1, c2;
    g.relax(); g.trp = 1; p.st = 'mode'; p.vx = p.vy = 0; p.dir = 1; p.sl = p.ju = 0; p.y = gy; g.hero.pit = 0; g.hero.sw = 0; g.nova.face('happy'); g.tell('great'); g.preNext(); W.fx(g.e, 'star', { x: gx, y: gy + 2.3, z: -1.4, s: 7, d: .7, rv: 1, a: 1.1 }); g.e.ring({ x: gx, y: gy + 2.3, z: -1.4 }, 4, { c: '#9fe8ff', m: .6 });
    var out = function (o) { g.iris(o, function () { g.cam.fn = null; g.hero.big = 0; p.z = 0; g.hero.roll = g.hero.pit = 0; p.look = undefined; g.stow(); g.tun(k); }); };
    if (!q) { g.wow('衝進時光大門！'); g.mode = function (dt) { t += dt; if (t < .45) { g.hero.set('win'); return; } var u = clamp((t - .45) / .75, 0, 1); p.look = PI - .35; p.x = lerp(x0, gx, ss(0, .8, u)); p.z = -2.0 * u * u; p.y = gy + .66 * ss(.15, .7, u); g.hero.set('run'); g.hero.rk = 1.1; g.hero.ph = (g.hero.ph + dt * 2.6) % 1; if (u > .72 && !ph) { ph = 1; W.fx(g.e, 'clock', { x: gx, y: gy + 2.3, z: -1.3, s: 7, d: .8, rv: 5, a: 1.1, ro: 9 }); out({ a: .46, c: 'blue', kd: 0 }); } }; g.tw(g.cam, 'D', 6.6, 1.2); return; }
    if (q.n) g.wow(q.n + '！'); if (k === 'wing') { g.hero.fly(W.bag('fw', (W.FWL || Object.keys(W.FW)), function (f) { return f !== g.wgk; })); g.wgk = g.hero.fk; g.wow(W.FW[g.wgk].n + '！'); W.fx(g.e, 'feather', { x: p.x, y: p.y + 1, z: -.2, s: 6, d: 1, a: 1.1 }); W.fx(g.e, 'star', { x: p.x, y: p.y + 1.1, z: .2, s: 5.4, d: .5, a: 1.1, c: W.FW[g.wgk].c }); }
    r = g.ride(k); var gr = q.grow, mid = k === 'wing', Tn = gr || mid ? .75 : 1.35, bx = x0 + (k === 'drag' ? .4 : 0), by = gy + (k === 'drag' ? .9 : q.lv || .28), D0 = g.cam.D; g.tw(g.cam, 'D', 9.8, 1.0); g.tw(g.cam, 'ly', 2.1, 1.0);
    g.mode = function (dt) {
      t += dt; var u, e, s, j; if (ph === 0) {
        u = clamp(t / Tn, 0, 1); if (gr) { r.G.scale.setScalar(Math.max(.001, U.back(clamp(u * 1.3, 0, 1)))); g.rideUp(dt, x0, gy - q.sy * (1 - u) * (1 - u), 0, 0); g.hero.set(u > .5 ? 'fall' : 'idle'); p.y = gy; }
        else if (mid) { g.rideUp(dt, x0, gy, 0, 0); p.y = gy + Math.max(0, u - .3) * .7; g.hero.set(u > .35 ? 'glide' : 'land'); }
        else { e = u * u * (3 - 2 * u); s = 1 - e; c1 = [gx + 5.5, gy + 5.2, 1.6]; c2 = [bx + 5.5, by + 2.2, 2.6];   /* 從大門飛出來 ➜ 繞一圈 ➜ 停在主角旁邊 */
          a.set(s * s * s * gx + 3 * s * s * e * c1[0] + 3 * s * e * e * c2[0] + e * e * e * bx, s * s * s * (gy + 2.1) + 3 * s * s * e * c1[1] + 3 * s * e * e * c2[1] + e * e * e * by, s * s * s * -2.2 + 3 * s * s * e * c1[2] + 3 * s * e * e * c2[2]); r.G.scale.setScalar(clamp(.12 + u * 2.6, .12, 1)); r.G.rotation.y = lerp(2.9, 0, ss(.35, 1, u)); if (Math.random() < .7) g.e.p(a.x + rnd(-.8, .8), a.y + rnd(-.3, .8), a.z, 0, 0, 0, .6, rnd(.14, .4), lin(g.hero.K.fx).multiplyScalar(1.4), 0, 0, 1);
          g.rideUp(dt, a.x, a.y, a.z, 0); j = clamp((t - Tn + .30) / .40, 0, 1); g.hero.set(j > 0 && j < 1 ? 'jump' : j >= 1 ? q.ps : 'win'); p.y = j > 0 ? Math.max(gy, lerp(gy, a.y + q.sy, j) + Math.sin(j * PI) * .9) : gy; p.x = lerp(x0, bx, j); p.look = j > 0 ? undefined : .4; }
        if (t > Tn + .10) { ph = 1; t = 0; b.set(r.x, r.y, r.z); r.G.scale.setScalar(1); g.e.ring({ x: p.x, y: gy + .2, z: 0 }, 3, { c: g.hero.K.fx, m: .5 }); g.puff(p.x, gy, 12); out({ a: .56 }); }
      } else { u = t; e = u * u; p.look = undefined; r.G.rotation.y = lerp(r.G.rotation.y, 0, Math.min(1, dt * 6)); g.rideUp(dt, b.x + 3 * u + (k === 'drag' ? 15 : 9) * e, b.y + (gr ? 3 : 2) * u + (k === 'drag' ? 7 : 10) * e, b.z + (k === 'drag' ? -3 * e : 1.2 * e), 1); if (gr) r.G.rotation.z = Math.sin(t * 5) * .1; }
    };
  };

  /* 飛到一個地方 ➜ 記下來，等一下的地面就在那裡；學生排句子的時候先把路做好 */
  var SI0 = P.skyIn; P.skyIn = function (k, o) { var g = this; SI0.call(g, k, o); if (g.sky) { g.lastPic = g.sky.n; g.pz = 1; } };
  var SP0 = P.step; P.step = function (dt) {
    var g = this, p = g.p; SP0.call(g, dt); if (g.skc) g.skc.G.visible = !!(g.O && g.O.pic && g.O.pic === g.skc.n && g.O.G.visible && !g.sky);
    if (g.pz && g.sky && g.sky.t > 1.2) { g.pz = 0; g.preNext(); } if (g.bq && g.bq.length && (g._menu || g.sky || g.trp)) g.bq.shift()();
    if (g.hid && p.st === 'play' && p.on && !g.away() && !(g.cur && !g.cur.done)) g.hid.forEach(function (h) { if (!h.on && Math.abs(p.x - h.x) < 1.3 && Math.abs(p.y - h.y) < 1.1) { h.on = 1; g.chest(p.x + 1.3, h.y + .02, .35); } });
  };
})();
