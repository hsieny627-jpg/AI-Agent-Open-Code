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
    var p = P.pp || {}; for (var q in p) e.pp[q] = typeof p[q] === 'string' ? lin(p[q]) : p[q]; W.pal = P;
  };
  /* 燈跟著主角走（影子才會清楚）*/
  W.lamp = function (e, x, y, r) { var t = e.key.target.position, k = 40 / 1024 * 2; x = Math.round(x / k) * k; t.set(x, y, 0); e.key.position.set(x + W.kd.x * 24, y + W.kd.y * 24, W.kd.z * 24); e.key.target.updateMatrixWorld(); W.rim.target.position.set(x, y, 0); W.rim.position.set(x + W.rd.x * 20, y + W.rd.y * 20, W.rd.z * 20); W.rim.target.updateMatrixWorld(); };

  var Z = W.Z = {};
  /* ===== ① 晨光浮島 ===== */
  Z[1] = {
    name: '晨光浮島', len: 206,
    env: { fog: '#a9cdf0', fd: .0078, sky: { a: '#1f62c8', b: '#6fb6f2', c: '#ffd9ae', s: [.55, .30, -.78], sc: '#ffe6b0', cloud: .8, sun: .0014, glow: .9, cc: '#fff4ea' }, kc: '#ffe4bd', ki: 2.5, kd: [-.52, .70, .50], rc: '#ffcf8f', ri: 1.9, rd: [.62, .40, -.68], hs: '#7fb4f0', hg: '#a87c74', hi: .62, sd: [.40, .66, .10], gs: '#ffe2ac', gi: .98, ga: '#6d9fdc', gk: .62, pp: { bloom: .8, ex: .92, vig: .34, sat: 1.12, con: 1.10, tint: '#fffaf4', lift: '#01030a' } },
    gnd: { rock: 'cliff', rc: '#a3b1c4', g1: '#256b42', g2: '#5c9a3c', p1: '#a48660', sh: '#565a96', un: '#c98f94' },
    grs: { b1: '#2c7a45', b2: '#6fb04a', b3: '#b9c866' }, tree: { l1: '#8a3f80', l2: '#e77ea6', l3: '#ffd0c4' }, tree2: { l1: '#1f5f5c', l2: '#439a68', l3: '#a8cf72' }, crys: ['#0a6fd8', '#6ff0ff'],
    isles: [
      { x0: -26, x1: 33, y: [[-26, 2.2], [-12, .8], [0, 0], [12, .1], [20, 1.0], [27, 1.1], [33, .7]], F: 2.6, B: 6.5, D: 7, hill: 2.0, sd: 3 },
      { x0: 45, x1: 82, y: [[45, .9], [52, 1.2], [58, 2.4], [70, 2.5], [76, 1.9], [82, 1.8]], F: 2.4, B: 5.5, D: 7.5, hill: 1.8, sd: 11 },
      { x0: 101, x1: 146, y: [[101, 1.8], [108, 1.4], [115, .6], [124, .8], [131, 2.6], [139, 2.9], [146, 2.6]], F: 2.5, B: 6, D: 8, hill: 2.2, sd: 23 },
      { x0: 166, x1: 206, y: [[166, 2.6], [174, 2.8], [182, 3.4], [206, 3.4]], F: 3.0, B: 7, D: 8.5, hill: 1.6, sd: 31 }
    ],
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
    var z = Z[zi], P = z.env, G = new T.Group(), gm = W.ground(z.gnd), gr = W.grassMat(z.grs), r = W.rng(zi * 97 + 1), O = { G: G, z: z, isles: [], ups: [], cull: [] }, i;
    W.env(e, P); e.S.add(G);
    z.isles.forEach(function (o) { o.h = W.prof(o.y); var m = W.isle(o, gm); G.add(m); O.isles.push(m); O.cull.push(m); var g = W.grass(m, gr, { n: 130, h: .26, max: 9000 }); G.add(g); O.cull.push(g); });
    if (z.deco) z.deco(e, O, r); else deco1(e, O, r);
    return O;
  };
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
