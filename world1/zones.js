/* world1/zones.js — 《World One》五個地方：光線、顏色、地形、擺設 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, ss = W.ss, S = W.sh;
  /* 換光線：P ＝ 調色盤 */
  W.env = function (e, P) {
    e.fog(P.fog, P.fd); var f = lin(P.fog); S.uFg.value.set(f.r, f.g, f.b, P.fd); e.sky(P.sky);
    e.key.color.copy(lin(P.kc || '#fff1d6')); e.key.intensity = P.ki || 3; W.kd = V(P.kd[0], P.kd[1], P.kd[2]).normalize(); e.hem.color.copy(lin(P.hs || '#a9d4ff')); e.hem.groundColor.copy(lin(P.hg || '#c79a86')); e.hem.intensity = P.hi || .9;
    if (!W.rim) { W.rim = new T.DirectionalLight('#ffffff', 1); W.rim.castShadow = false; e.S.add(W.rim, W.rim.target); } W.rim.color.copy(lin(P.rc || '#ffd9a0')); W.rim.intensity = P.ri || 2; W.rd = V(P.rd[0], P.rd[1], P.rd[2]).normalize();
    S.uSn.value.copy(P.sd ? V(P.sd[0], P.sd[1], P.sd[2]).normalize() : W.kd); var k = lin(P.gs || '#fff0cc').multiplyScalar(P.gi || 1.25); S.uSc.value.set(k.r, k.g, k.b); k = lin(P.ga || '#9fc4ea').multiplyScalar(P.gk || .8); S.uAm.value.set(k.r, k.g, k.b);
    var p = P.pp || {}; for (var q in p) e.pp[q] = typeof p[q] === 'string' ? lin(p[q]) : p[q]; W.pal = P; W.INV = W.inv(p);
  };
  /* 燈跟著主角走（影子才會清楚）*/
  W.lamp = function (e, x, y, r) { var t = e.key.target.position, k = 40 / 1024 * 2; x = Math.round(x / k) * k; t.set(x, y, 0); e.key.position.set(x + W.kd.x * 24, y + W.kd.y * 24, W.kd.z * 24); e.key.target.updateMatrixWorld(); W.rim.target.position.set(x, y, 0); W.rim.position.set(x + W.rd.x * 20, y + W.rd.y * 20, W.rd.z * 20); W.rim.target.updateMatrixWorld(); };

  var Z = W.Z = {};
  /* ===== ① 晨光浮島 ===== */
  Z[1] = {
    name: '晨光浮島', len: 206,
    kit: 1,
    env: { fog: '#d9dfe6', fd: .0030, sky: { a: '#1a56bd', b: '#62aef0', c: '#ffe3c6', s: [-.78, .34, -.52], sc: '#ffdf9e', cloud: 0, sun: .0002, glow: .75, cc: '#fff4ea', panel: [[-9, 7, 6, 9, 5, '#ffe2b0', 5], [8, 5, -8, 7, 4, '#ffd9a8', 2.2], [0, -6, 4, 14, 8, '#7f8fc4', .5]] }, kc: '#ffe2b8', ki: 2.6, kd: [-.60, .66, .46], rc: '#ffd39a', ri: 1.9, rd: [.62, .40, -.68], hs: '#8dbbf4', hg: '#a58f86', hi: .72, sd: [-.60, .66, .46], gs: '#ffe2ac', gi: .98, ga: '#6d9fdc', gk: .62, hz: [.72, .75, .92], ca: [1, 1, 1], cb: [.98, .90, .90], pp: { bloom: .22, ex: .92, vig: 0, sat: 1.12, con: 1.10, tint: '#fffaf4', lift: '#01030a' } },
    gnd: { rock: 'cliff', rc: '#a3b1c4', g1: '#256b42', g2: '#5c9a3c', p1: '#a48660', sh: '#565a96', un: '#c98f94' },
    grs: { b1: '#2c7a45', b2: '#6fb04a', b3: '#b9c866' }, tree: { l1: '#8a3f80', l2: '#e77ea6', l3: '#ffd0c4' }, tree2: { l1: '#1f5f5c', l2: '#439a68', l3: '#a8cf72' }, crys: ['#0a6fd8', '#6ff0ff'],
    isles: [
      { x0: -26, x1: 33, y: [[-26, 2.2], [-12, .8], [0, 0], [12, .1], [20, 1.0], [27, 1.1], [33, .7]], F: 2.6, B: 3.6, D: 7, hill: .35, sd: 3 },
      { x0: 45, x1: 82, y: [[45, .9], [52, 1.2], [58, 2.4], [70, 2.5], [76, 1.9], [82, 1.8]], F: 2.4, B: 3.4, D: 7.5, hill: .35, sd: 11, calm: [[69, 84]] },
      { x0: 101, x1: 146, y: [[101, 1.8], [108, 1.4], [115, .6], [124, .8], [131, 2.6], [139, 2.9], [146, 2.6]], F: 2.5, B: 3.5, D: 8, hill: .4, sd: 23, calm: [[133, 147]] },
      { x0: 166, x1: 206, y: [[166, 2.6], [174, 2.8], [182, 3.4], [206, 3.4]], F: 3.0, B: 3.8, D: 8.5, hill: .35, sd: 31, calm: [[190.5, 206]], bare: [[194.4, 202.6, -3.9, -.1]] }
    ],
    /* 擺設：[哪一種, x, z, 大小]；t* ＝ 樹、其他 ＝ 遺跡（浮雕）*/
    dec: [
      [['bushl', -9.6, -2.9, 1.15, 0, 1.14], ['arch', -7.2, -3.2, 1], ['col', -3.7, -2.75, .9],
        /* 封面的鏡頭很近 ➜ 主角旁邊的小花自己放 */ ['f1', -1.75, -1.75, 1.45], ['f4', -.62, -1.42, 1.4], ['f5', -.95, -2.45, 1.3], ['f6', .12, -1.95, 1.4], ['f2', 1.62, -1.95, 1.4], ['f1', 2.35, -1.5, 1.45], ['f3', 3.3, -2.15, 1.5], ['f4', 4.5, -2.45, 1.4, 1], ['f2', 5.3, -1.75, 1.4], ['f1', 5.55, -2.75, 1.35],
        ['clump', 6.4, -2.9, .95], ['bal', 9.6, -2.8, .95, 1], ['rockp', 14.6, -2.9, .9], ['col2', 19.2, -2.7, .95], ['bushr', 24.6, -2.95, 1], ['arr', 27.6, -3.0, 1], ['rockq', 31.2, -2.4, .9]],
      [['rockp', 47.4, -2.6, .85, 1], ['bal', 51.6, -2.75, .95], ['clump', 55.8, -2.8, .95, 1], ['col', 60.2, -2.7, .9], ['bushr', 64.6, -2.85, .9, 1], ['rockq', 68.2, -2.6, .9]],
      [['col2', 103.4, -2.7, .95, 1], ['bushl', 107.6, -2.9, .95, 0, 1.16], ['rockp', 112.4, -2.8, .9], ['bal', 117, -2.75, .95, 1], ['clump', 121.6, -2.85, 1], ['col', 126, -2.75, .9], ['bushr', 130.4, -2.9, .9]],
      [['bushl', 168.8, -2.9, 1, 1, 1.16], ['rockq', 172.6, -2.6, .95], ['col', 176.4, -2.8, .95, 1], ['clump', 181, -3.0, 1], ['bal', 185.4, -2.9, 1], ['delp', 188.6, -2.6, 1]]
    ],
    /* 遠方的島：[哪一座, x, y, z, 大小, 霧, 亮度]；雲海：[z, 高, 一段多寬, 哪一張, 霧, 快慢] */
    far: [['ring', -62, 8, -96, 1.2, .36], ['small', -36, 2, -60, 1, .16], ['ring', -15, 9, -108, 1.25, .40], ['small', 10, 13, -138, 1.3, .54], ['main', 27, 3.5, -64, 1, .15], ['small', 49, -3, -48, .85, .09], ['ring', 82, 7, -88, 1.2, .32], ['small', 97, 3, -62, 1, .16], ['main', 122, 7, -116, 1.25, .44], ['small', 133, -2, -54, .9, .12], ['main', 158, 3, -72, 1, .18], ['small', 182, 13, -126, 1.3, .48], ['ring', 203, 6, -80, 1.15, .26], ['main', 244, 7, -112, 1.2, .42]],
    falls: { main: [[-3.6, .4, 1.5, 23], [7.2, .3, 1.1, 21], [15.2, .1, .9, 17]], ring: [[3.4, .4, 1.3, 18]], small: [[.6, .3, .9, 12]] },
    sea: [[-205, -2.2, 250, 0, .72, .5], [-140, -4.4, 180, 1, .50, .45], [-92, -6.0, 128, 0, .32, .4], [-58, -7.2, 90, 1, .18, .34], [-34, -8.6, 64, 0, .06, .28]],
    /* 背景的畫：從 xa 走到 xb；tw ＝ 主角建築那一層 [名字, 中心, 最高點]；go ＝ 走一公尺往左幾個像素（負 ＝ 從右邊來）；up ＝ 鏡頭高一公尺往下幾個像素 */
    paint: { id: 'z1', xa: 3.5, xb: 199, tw: ['tw', 1208, 56], go: { ml: 1.8, nl: 13, nr: -13 }, up: { li: 1, ri: 1, tw: 3, ml: 5, nl: 12, nr: 12 }, low: [[57, 71, 84, 98]],
      add: [{ at: 'tw', s: 'mist', x: 1045, y: 800, w: 330, h: 110, c: '#efe9e0', a: .85, dx: 16, ds: .11 }, { at: 'tw', s: 'mist2', x: 1250, y: 748, w: 210, h: 80, c: '#e6e6e8', a: .7, dx: 12, ds: .13, ph: 2 }] },
    start: [1, 0], x1: 203, dust: '#e6d6b8',
    plats: [[36.9, 1.5, 3.2], [41.2, 2.3, 3.2, [0, .55, 4, 0]], [62, 5.2, 3], [66.5, 7.0, 3, [1.2, 0, 5, 0]], [118.5, 3.8, 3.2], [123.5, 5.4, 3, [0, .7, 4.4, 0]]],
    /* [x, 高度, 幾個, 間隔, 拱起來多高, 慢慢變高, 1 ＝ 高度從地面算] */
    coins: [[8, 1.0, 5, 1.2, 0, 0, 1], [15.5, 2.9, 5, 1.2, 1.1, 0, 1], [24, 1.0, 4, 1.2, 0, 0, 1], [35.7, 3.0, 3, 1.2, .5], [40, 4.1, 3, 1.2, .5], [50, 1.0, 5, 1.2, 0, 0, 1], [60.9, 6.6, 3, 1.1], [65.4, 8.5, 3, 1.1], [105, 1.0, 5, 1.2, 0, 0, 1], [117.3, 5.2, 3, 1.2], [122.4, 7.0, 3, 1.1], [170, 1.1, 8, 1.3, 1.4, 0, 1]],
    foes: [['bug', 56, 51, 60, 0, 1.3], ['bug', 113, 107, 117, 0, 1.6], ['fly', 128, 124, 134, 5.4, 1.4], ['bug', 180, 175, 187, 0, 1.8]],
    gate: 197,
    sta: [
      { x: 76.5, c: 77.5, gap: [82.6, 100.4, 1.75, 1.75], y: 2.35, D: 11.2, r: 3, first: 1, after: function (g) { g.tell('go'); g.tw(W.B, 'ring', -.030, 4.5); } },
      { x: 140, c: 141, gap: [146.6, 165.4, 2.55, 2.55], y: 2.35, D: 11.2, r: 3, onStart: function (g) { g.tw(W.B, 'ring', 0, 2.5); }, after: function (g) { g.tell('wow'); g.tw(W.B, 'tw', .034, 4); } }
    ],
    trig: [[46, function (g) { g.tell('follow'); }], [105, function (g) { g.tell('watch'); }], [178, function (g) { g.tw(W.B, 'tw', 0, 3); }]]
  };
  /* 做一個地方：回傳 {G 全部, isles, up(dt)} */
  W.build = function (e, zi) {
    var z = Z[zi], P = z.env, G = new T.Group(), r = W.rng(zi * 97 + 1), O = { G: G, z: z, isles: [], ups: [], cull: [] };
    W.env(e, P); e.S.add(G); z.isles.forEach(function (o) { o.h = W.prof(o.y); }); O.top = function (x) { var b = -1e9; z.isles.forEach(function (o) { if (x >= o.x0 - .9 && x <= o.x1 + .9) b = Math.max(b, o.h(clamp(x, o.x0, o.x1))); }); return b; };
    if (z.kit) { kit(e, O, r); return O; }
    var gm = W.ground(z.gnd), gr = W.grassMat(z.grs); z.isles.forEach(function (o) { var m = W.isle(o, gm); G.add(m); O.isles.push(m); O.cull.push(m); var g = W.grass(m, gr, { n: 130, h: .26, max: 9000 }); G.add(g); O.cull.push(g); });
    if (z.deco) z.deco(e, O, r); else deco1(e, O, r);
    return O;
  };
  /* ===== 老師的畫當背景的地方：背景（圖層）＋主角腳邊（草地、懸崖、花草石柱，同一種筆觸）===== */
  /* 一叢一叢的草：最後面的邊邊一整排（遮住地面的邊），其他的隨便撒；小路上不長 */
  function tufts(o, r, back) {
    var A = [], L = o.xb - o.xa, x, l, n, i, z, bare = function (xa, xb, z) { return (o.bare || []).some(function (b) { return xb > b[0] && xa < b[1] && z > b[2] && z < b[3]; }); }, add = function (z, xa, xb, h, c) { xa = Math.max(xa, o.xa + .12); xb = Math.min(xb, o.xb - .12); if (xb - xa > .5 && !bare(xa, xb, z)) A.push([z, xa, xb, h, c, r()]); };
    if (back) for (n = 0; n < 2; n++) for (x = o.xa - r(); x < o.xb;) { l = 3.5 + r() * 4; add(-3.55 + n * .22, x, x + l, 1.25 + r() * .6, .92); x += l * .8; }
    for (i = Math.round(L * (back ? 1.15 : .75)); i > 0; i--) { l = 1.1 + r() * r() * 3.2; x = o.xa + r() * L; z = back ? -1.42 - r() * 1.75 : 1.28 + r() * (o.F - 1.75) * 2.6 / o.F; add(z, x, x + l, back ? .60 + (-z - 1.4) * .28 + r() * .3 : .55 + (z - 1.2) * .22 + r() * .2, .98 + r() * .12); }
    for (x = o.xa + r() * 2; x < o.xb; x += l + .6 + r() * 2.6) { l = .7 + r() * 1.5; add(back ? -1.16 : 1.06, x, x + l, .38 + r() * .2, 1.06); }
    return A;
  }
  function kit(e, O, r) {
    var z = O.z, G = O.G, t = z.tex || [z.paint.id + 'g', z.paint.id + 'c', z.paint.id + 'p'], near = [], nf = 0, X = function (m) { G.add(m); near.push(m); return m; };
    z.isles.forEach(function (o, k) {
      W.form(o); var L = plants(o, r, (z.dec && z.dec[k]) || []), sh = L.filter(function (q) { return !/^[gh]/.test(q[0]); }).map(function (q) { return [q[1] + .3, q[2] + .1, 1.1 * (q[3] || 1), .22]; });
      O.isles.push(X(W.lawn(o, t[0], sh))); X(W.crag(o, t[1])); X(W.dress(o, t[2], L.filter(function (q) { return q[2] < 0; }), tufts(o, r, 1), -30, 'back')); X(W.dress(o, t[2], L.filter(function (q) { return q[2] >= 0; }), tufts(o, r, 0), 20, 'front'));
    });
    /* 畫面外的島、小怪、星門先不畫（鏡頭最遠看到 19 公尺，世界彎起來也一樣）；一開始的 3 格全部畫一次，走過去才不會頓一下。所以這裡不用 O.cull（play.js 留 46 公尺，太遠） */
    O.ups.push(function (dt, g) { var x = g.p.x; if (++nf < 4) return; near.forEach(function (m) { var q = m.userData.x; m.visible = q[1] > x - 30 && q[0] < x + 30; }); g.foes.forEach(function (f) { if (f.on) f.G.visible = Math.abs(f.x - x) < 26; }); if (g.gate) g.gate.G.visible = Math.abs(g.gate.x - x) < 32; });
    G.add(O.sky = W.paint(z.paint.id, z.paint)); O.chime = O.sky.userData.chime; e.skyM.visible = false;
    G.add(W.drift('pet', 70, { w: 26, y0: -3, y1: 8, z0: -7, z1: 3.4, s: .10, vx: 1.15, vy: .42, c1: '#f7a6c4', c2: '#ffe3ea' })); G.add(W.drift('dot', 60, { w: 24, y0: -1, y1: 6.5, z0: -6, z1: 3, s: .085, vx: .35, vy: .10, c1: '#ffd98a', c2: '#fff3cf' }));
  }
  /* 小花叢自己撒（避開已經放好的大東西）；o.calm ＝ [從, 到]：排句子、星門的地方只放很矮的草 */
  function plants(o, r, D) {
    var A = D.slice(), x, zz, q, a, b, big = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'], sm = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h1', 'h3'], i = Math.floor(r() * 6), n = Math.floor(r() * 8), calm = function (x) { return (o.calm || []).some(function (c) { return x > c[0] && x < c[1]; }); }, ok = function (x, zz, d) { return !(o.bare || []).some(function (b) { return x > b[0] - .8 && x < b[1] + .8 && zz > b[2] && zz < b[3]; }) && x > o.x0 + .5 && x < o.x1 - .5 && D.every(function (q) { return Math.abs(q[1] - x) > d || Math.abs(q[2] - zz) > .9; }); };
    for (x = o.x0 + 1.2; x < o.x1 - 1; x += 2.5 + r() * 2.0) { zz = -1.75 - r() * 1.5; if (ok(x, zz, 1.5) && !calm(x)) A.push([big[i++ % 6], x, zz, 1.05 + r() * .45, r() < .5 ? 1 : 0, 1]); }
    for (x = o.x0 + .8; x < o.x1 - .8; x += 1.7 + r() * 2.2) { zz = -1.4 - r() * 1.9; if (ok(x, zz, .9)) A.push([sm[n++ % 8], x, zz, .95 + r() * .4, r() < .5 ? 1 : 0, 1]); }
    for (x = o.x0 + 1; x < o.x1 - 1; x += 2.2 + r() * 2.8) { zz = 1.5 + r() * (o.F - 1.9); if (ok(x, zz, .9)) A.push([sm[n++ % 8], x, zz, .8 + r() * .3, r() < .5 ? 1 : 0, 1]); }
    /* 草地上站著的小花（f1～f6）：後面多、前面少，兩三叢靠在一起 */
    for (x = o.x0 + .7; x < o.x1 - .7; x += .9 + r() * 2.3) { zz = r() < .72 ? -1.35 - r() * 2.0 : 1.35 + r() * .55; for (i = 1 + Math.floor(r() * 2.4), q = 1 + Math.floor(r() * 6); i > 0; i--) { a = x + (r() - .5) * .9; b = zz + (r() - .5) * .36; if (ok(a, b, .5)) A.push(['f' + (r() < .7 ? q : 1 + Math.floor(r() * 6)), a, b, .82 + r() * .34, r() < .5 ? 1 : 0, 1]); } }
    return A;
  }
  function deco1(e, O, r) {
    var z = O.z, G = O.G, bark = E3.mat('crag', { n: 1, col: '#b08a6c', env: .4 }), g1 = W.grove(W.leafMat(z.tree), bark), g2 = W.grove(W.leafMat(z.tree2), bark), RA = [], RB = [], CR = [], n = 0;
    O.isles.forEach(function (m, k) { var d = m.userData, o = d.o, x; for (x = o.x0 + 2; x < o.x1 - 1; x += 3.1 + r() * 3.4) { var zz = -2.6 - r() * (o.B - 3.4), y = d.at(x, zz); if (y === null) continue; W.shade(m, x, zz, 2.2, .62); var q = r(); if (q < .46) g1.tree(x, y, zz, 3.6 + r() * 2.4, ++n * 7 + k); else if (q < .74) g2.tree(x, y, zz, 2.8 + r() * 2.2, ++n * 7 + k, { R: .34 }); else if (q < .88) RA.push([x, y + .1, zz, .55 + r() * .75, r() * 6, r() * .5, r() * .5, .8]); else CR.push([x, y, zz, .9 + r() * .9, ++n]); }
      for (x = o.x0; x < o.x1; x += 5 + r() * 6) { var z2 = 1.45 + r() * .6, y2 = d.at(x, z2); if (y2 !== null) { if (r() < .6) RB.push([x, y2, z2, .16 + r() * .24, r() * 6, r(), r(), .8]); else CR.push([x, y2, z2, .28 + r() * .24, ++n + 90]); } } });
    var a = g1.done(), b = g2.done(); G.add(a, b); W.rocks(G, 'rock1', E3.mat('rock1', { n: 1.2, col: '#e8d2c0' }), RA); W.rocks(G, 'rock2', E3.mat('rock2', { n: 1.2, col: '#e8d2c0' }), RB); G.add(O.crys = W.crystals(CR, W.crysMat(z.crys[0], z.crys[1])));
    G.add(W.cloudSea(-19, { c1: '#6f8fd0', c2: '#e8dbe8', c3: '#fff6ea', h: '#ffdcb6' }));
    /* 遠景：大大小小的浮空島＋瀑布 */
    var gb = W.ground({ rock: 'cliff', rc: '#b4bfd0', g1: '#2f7a50', g2: '#70a850', p1: '#a48660', sh: '#666aa6', un: '#d8a0a0', nb: 1 }), bg = new T.Group(), L = [[-34, 6, -62, 22, 1.1, 5], [14, -4, -80, 30, 1.3, 9], [52, 13, -74, 16, 1, 14], [98, -2, -92, 36, 1.4, 21], [142, 12, -70, 17, 1.1, 27], [196, 1, -84, 32, 1.4, 33], [40, 26, -140, 34, 1.6, 41], [128, 30, -150, 44, 1.7, 45], [-22, 24, -146, 34, 1.5, 49], [236, 22, -140, 40, 1.6, 53]];
    L.forEach(function (q) { var o = { x0: -q[3] / 2, x1: q[3] / 2, h: function (x) { return .6 * Math.sin(x * .2 + q[5]); }, F: q[3] * .30, B: q[3] * .30, D: q[3] * .55, hill: q[3] * .16, sd: q[5], dx: q[3] / 34, road: 0, pw: 2 }, m = W.isle(o, gb); m.castShadow = m.receiveShadow = false; m.position.set(q[0], q[1], q[2]); m.scale.setScalar(q[4]); bg.add(m); if (q[5] % 2) { var w = W.fall(q[0] + q[3] * .12, q[1] - .2, q[2] + q[3] * .21 * q[4], 2.6 + q[3] * .05, 26, '#e6f6ff', 0, 1); bg.add(w); } });
    G.add(bg); O.bg = bg; G.add(W.puffs([[0, 1, -36, 11, .8], [40, 14, -72, 16, .75], [90, -4, -40, 13, .8], [140, 16, -78, 18, .7], [190, 2, -44, 13, .8], [230, 12, -70, 18, .7], [-40, 10, -66, 16, .7], [62, -8, -28, 9, .6], [172, -7, -30, 10, .6]], { c1: '#b8b4dc', c2: '#fff6ee', nb: 1, ro: -5 }));
    O.rays = W.rays([[6, 13, -4, 2.4, 17, .42], [14, 14, -6, 3.4, 19, .42], [52, 14, -5, 3, 18, .42], [66, 15, -4, 2.2, 19, .42], [110, 14, -5, 3.2, 18, .42], [128, 15, -3, 2.4, 20, .42], [176, 15, -5, 3.4, 19, .42]], '#ffdf9c', .09); G.add(O.rays);
  }
})();
