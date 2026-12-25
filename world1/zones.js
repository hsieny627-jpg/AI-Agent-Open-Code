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
    kit: 1,
    env: { fog: '#cfdcf4', fd: .0072, sky: { a: '#1a56bd', b: '#62aef0', c: '#ffe3c6', s: [-.78, .34, -.52], sc: '#ffdf9e', cloud: 0, sun: .0002, glow: .75, cc: '#fff4ea', panel: [[-9, 7, 6, 9, 5, '#ffe2b0', 5], [8, 5, -8, 7, 4, '#ffd9a8', 2.2], [0, -6, 4, 14, 8, '#7f8fc4', .5]] }, kc: '#ffe2b8', ki: 2.6, kd: [-.60, .66, .46], rc: '#ffd39a', ri: 1.9, rd: [.62, .40, -.68], hs: '#8dbbf4', hg: '#a58f86', hi: .72, sd: [-.60, .66, .46], gs: '#ffe2ac', gi: .98, ga: '#6d9fdc', gk: .62, hz: [.72, .75, .92], ca: [1, 1, 1], cb: [.98, .90, .90], pp: { bloom: .72, ex: .94, vig: .30, sat: 1.06, con: 1.07, tint: '#fffaf4', lift: '#01030a' } },
    gnd: { rock: 'cliff', rc: '#a3b1c4', g1: '#256b42', g2: '#5c9a3c', p1: '#a48660', sh: '#565a96', un: '#c98f94' },
    grs: { b1: '#2c7a45', b2: '#6fb04a', b3: '#b9c866' }, tree: { l1: '#8a3f80', l2: '#e77ea6', l3: '#ffd0c4' }, tree2: { l1: '#1f5f5c', l2: '#439a68', l3: '#a8cf72' }, crys: ['#0a6fd8', '#6ff0ff'],
    isles: [
      { x0: -26, x1: 33, y: [[-26, 2.2], [-12, .8], [0, 0], [12, .1], [20, 1.0], [27, 1.1], [33, .7]], F: 2.6, B: 6.5, D: 7, hill: 2.0, sd: 3 },
      { x0: 45, x1: 82, y: [[45, .9], [52, 1.2], [58, 2.4], [70, 2.5], [76, 1.9], [82, 1.8]], F: 2.4, B: 5.5, D: 7.5, hill: 1.8, sd: 11 },
      { x0: 101, x1: 146, y: [[101, 1.8], [108, 1.4], [115, .6], [124, .8], [131, 2.6], [139, 2.9], [146, 2.6]], F: 2.5, B: 6, D: 8, hill: 2.2, sd: 23 },
      { x0: 166, x1: 206, y: [[166, 2.6], [174, 2.8], [182, 3.4], [206, 3.4]], F: 3.0, B: 7, D: 8.5, hill: 1.6, sd: 31 }
    ],
    /* 擺設：[哪一種, x, z, 大小]；t* ＝ 樹、其他 ＝ 遺跡（浮雕）*/
    dec: [
      [['tpink', -2.6, -4.3, 1.0], ['tgold', -11.5, -4.6, 1.0], ['cols', -18.5, -4.4, 1], ['tpink', -25, -4.2, .9], ['arch', 9.8, -5.2, 1], ['tgold', 17.8, -4.5, .95], ['gear', 13.9, -3.9, .72], ['cols', 24.6, -4.6, 1], ['tpink', 31.2, -4.2, .86]],
      [['tgold', 47.8, -4.2, .92], ['gear', 54.4, -4.0, 1], ['tpink', 60.6, -4.0, .95], ['cols', 68.5, -4.2, 1], ['tgold', 75.6, -4.2, .8]],
      [['arch', 105.6, -4.8, .95], ['tpink', 113.2, -4.2, 1], ['tgold', 120.6, -4.4, .95], ['cols', 127.4, -4.4, 1], ['gear', 133.2, -4.1, .9], ['tpink', 138.8, -4.4, .86]],
      [['tgold', 168.8, -4.4, .9], ['cols', 176.4, -4.6, 1], ['tpink', 184.6, -4.6, 1], ['arch', 197, -5.6, 1.05], ['tpink', 205.6, -4.6, .9]]
    ],
    /* 遠方的島：[哪一座, x, y, z, 大小, 霧, 亮度]；雲海：[z, 高, 一段多寬, 哪一張, 霧, 快慢] */
    far: [['ring', -62, 8, -96, 1.2, .36], ['small', -36, 2, -60, 1, .16], ['ring', -15, 9, -108, 1.25, .40], ['small', 10, 13, -138, 1.3, .54], ['main', 27, 3.5, -64, 1, .15], ['small', 49, -3, -48, .85, .09], ['ring', 82, 7, -88, 1.2, .32], ['small', 97, 3, -62, 1, .16], ['main', 122, 7, -116, 1.25, .44], ['small', 133, -2, -54, .9, .12], ['main', 158, 3, -72, 1, .18], ['small', 182, 13, -126, 1.3, .48], ['ring', 203, 6, -80, 1.15, .26], ['main', 244, 7, -112, 1.2, .42]],
    falls: { main: [[-3.6, .4, 1.5, 23], [7.2, .3, 1.1, 21], [15.2, .1, .9, 17]], ring: [[3.4, .4, 1.3, 18]], small: [[.6, .3, .9, 12]] },
    sea: [[-205, -2.2, 250, 0, .72, .5], [-140, -4.4, 180, 1, .50, .45], [-92, -6.0, 128, 0, .32, .4], [-58, -7.2, 90, 1, .18, .34], [-34, -8.6, 64, 0, .06, .28]],
    start: [1, 0], x1: 203, dust: '#e6d6b8',
    plats: [[36.9, 1.5, 3.2], [41.2, 2.3, 3.2, [0, .55, 4, 0]], [62, 5.2, 3], [66.5, 7.0, 3, [1.2, 0, 5, 0]], [118.5, 3.8, 3.2], [123.5, 5.4, 3, [0, .7, 4.4, 0]]],
    /* [x, 高度, 幾個, 間隔, 拱起來多高, 慢慢變高, 1 ＝ 高度從地面算] */
    coins: [[8, 1.0, 5, 1.2, 0, 0, 1], [15.5, 2.9, 5, 1.2, 1.1, 0, 1], [24, 1.0, 4, 1.2, 0, 0, 1], [35.7, 3.0, 3, 1.2, .5], [40, 4.1, 3, 1.2, .5], [50, 1.0, 5, 1.2, 0, 0, 1], [60.9, 6.6, 3, 1.1], [65.4, 8.5, 3, 1.1], [105, 1.0, 5, 1.2, 0, 0, 1], [117.3, 5.2, 3, 1.2], [122.4, 7.0, 3, 1.1], [170, 1.1, 8, 1.3, 1.4, 0, 1]],
    foes: [['bug', 56, 51, 60, 0, 1.3], ['bug', 113, 107, 117, 0, 1.6], ['fly', 128, 124, 134, 5.4, 1.4], ['bug', 180, 175, 187, 0, 1.8]],
    gate: 197,
    sta: [
      { x: 76.5, c: 77.5, gap: [82.6, 100.4, 1.75, 1.75], y: 2.35, D: 12.6, r: 3, first: 1, after: function (g) { g.tell('go'); g.tw(W.B, 'ring', -.030, 4.5); } },
      { x: 140, c: 141, gap: [146.6, 165.4, 2.55, 2.55], y: 2.35, D: 12.6, r: 3, onStart: function (g) { g.tw(W.B, 'ring', 0, 2.5); }, after: function (g) { g.tell('wow'); g.tw(W.B, 'tw', .034, 4); } }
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
  /* ===== 用烤好光的素材做一個地方 ===== */
  var BD = [[-9, -5.0, -50], [-5.0, -3.4, -40], [-3.4, -2.1, -30], [-2.1, -.8, -20], [.8, 9, 20]];   /* 前後分五層：[z 從, 到, 畫的順序] */
  var RW = [[-6.4, ['tall', 'meadow', 'tall'], 1.1], [-5.85, ['tall', 'flowb', 'meadow'], 1.05], [-5.3, ['meadow', 'tall', 'flowa'], 1.0], [-4.85, ['tall', 'meadow', 'flowb'], .95], [-4.4, ['meadow', 'flowa', 'tall'], .92], [-4.0, ['tall', 'meadow', 'flowb'], .85], [-3.6, ['flowb', 'meadow', 'meadow'], .9], [-3.22, ['meadow', 'flowa', 'tall'], .82], [-2.9, ['flowa', 'meadow', 'flowb'], .84], [-2.6, ['meadow', 'flowb', 'meadow'], .78], [-2.32, ['flowb', 'meadow', 'flowa'], .72], [-2.06, ['meadow', 'flowa', 'meadow'], .68], [-1.82, ['meadow', 'meadow', 'flowb'], .60], [-1.58, ['short', 'meadow', 'meadow'], .55], [-1.34, ['short', 'meadow', 'short'], .5], [-1.12, ['short'], .75], [.98, ['short'], .7], [1.2, ['short', 'meadow', 'short'], .5], [1.45, ['meadow', 'short', 'meadow'], .5], [1.72, ['meadow', 'flowa', 'meadow'], .56], [1.98, ['flowa', 'meadow', 'flowb'], .62], [2.24, ['meadow', 'flowb', 'meadow'], .70], [2.5, ['meadow', 'tall', 'flowa'], .74], [2.74, ['tall', 'meadow', 'meadow'], .70]];
  function kit(e, O, r) {
    var z = O.z, G = O.G, P = z.env, C = O.cull, X = function (m) { G.add(m); if (m.userData.x) C.push(m); return m; };
    z.isles.forEach(function (o, k) {
      W.form(o); var sh = [], L = (z.dec && z.dec[k]) || [], b, B; L.forEach(function (q) { sh.push([q[1] + .5, q[2] + .1, q[0].charAt(0) === 't' ? 1.7 * q[3] : 2.2 * q[3], q[0].charAt(0) === 't' ? .42 : .34]); });
      var pl = plants(o, r, L, sh), m = W.gnd(o, sh); X(m); O.isles.push(m); X(W.lip(o, sh, r));
      BD.forEach(function (bd) {
        B = new W.GB(); RW.forEach(function (w) { if (w[0] < bd[0] || w[0] >= bd[1]) return; var x = o.xa + .1, l, kd, i = Math.floor(r() * 3), F = w[0] > 0 ? o.F / 2.6 : o.B / 6.5; for (var go = 1; go;) { l = 5 + r() * 8; if (x + l > o.xb - 3) { l = o.xb - .1 - x; go = 0; } kd = w[1][(i++) % w[1].length]; W.row(B, o, sh, kd, w[0] * (w[0] > 0 ? F : (w[0] < -2.2 ? F : 1)), x, x + l, w[2] * (.9 + r() * .25), r, w[0] > 0 && w[0] < 1.5 ? .05 : .12); x += l - 1.1; } }); X(B.mesh(W.grMat(), bd[2], 'grass'));
        B = new W.GB(); pl.filter(function (q) { return q[2] >= bd[0] && q[2] < bd[1]; }).sort(function (a, c) { return a[2] - c[2]; }).forEach(function (q) { W.card(B, o, sh, q[0], q[1], q[2], q[3], q[4]); }); if (B.n) X(B.mesh(W.plMat(), bd[2] + 1, 'plants'));
      });
      L.forEach(function (q) { if (q[0].charAt(0) !== 't') return; b = band(q[2]); var y = o.at(q[1], q[2]), t = W.tree(q[0].slice(1), q[1], y - .12, q[2], q[3]); t.renderOrder = b; X(t); });
    });
    E3.obj('../../../world1/env/kit', function (L) {
      var K = {}, M = W.bk({ n: 'ruins', dw: 1, f: 'float dp=texture2D(uN,vWp.xy*.10+vec2(uTm*.010,0.)).r;c*=mix(vec3(.80,.84,.95),vec3(1.10,1.07,1.),smoothstep(.28,.62,dp));' }); W.KIT.kit.forEach(function (n, i) { K[n] = L[i]; }); O.K = K;
      z.isles.forEach(function (o, k) { X(W.cliff(o, K, r)); ((z.dec && z.dec[k]) || []).forEach(function (q) { var g = K[q[0]]; if (!g) return; var B = new W.GB(), y = o.at(q[1], q[2]); B.add(g, q[1], y - .25, q[2], q[3], null, function (px, py) { var s = ss(-.1, 1.6, py); return [.72 + .28 * s, .76 + .24 * s, .86 + .14 * s, 0]; }); var m = B.mesh(M, band(q[2]), q[0]); X(m); }); });
    });
    /* 天空、雲海、遠方 */
    G.add(O.sky = W.pano(P)); G.add(O.sea = W.sea(z.sea, P.hz)); G.add(O.far = W.far(z.far, P.hz, z.falls)); G.add(W.birds(9, P.hz));
    G.add(O.rays = W.shaft([[-9, 13, -3.4, 2.6, 17, .62, .9], [-4.5, 13.5, -4.8, 3.6, 18, .62, 1], [1.5, 13, -2.6, 2.0, 17, .62, .7], [7, 14, -5.4, 4.2, 19, .62, .8]], '#ffdf9c', .10)); O.ups.push(function (dt, g) { O.rays.position.x = g.p.x - 1; O.rays.position.y = g.O.top(g.p.x) > -1e8 ? g.O.top(g.p.x) : O.rays.position.y; });
    G.add(W.drift('pet', 70, { w: 26, y0: -3, y1: 8, z0: -7, z1: 3.4, s: .10, vx: 1.15, vy: .42, c1: '#f7a6c4', c2: '#ffe3ea' })); G.add(W.drift('dot', 60, { w: 24, y0: -1, y1: 6.5, z0: -6, z1: 3, s: .085, vx: .35, vy: .10, c1: '#ffd98a', c2: '#fff3cf' }));
  }
  function band(zz) { for (var i = 0; i < BD.length; i++) if (zz >= BD[i][0] && zz < BD[i][1]) return BD[i][2] + 2 + (zz - BD[i][0]) / (BD[i][1] - BD[i][0]); return -20; }
  /* 花草、石頭撒在哪裡（避開樹、遺跡；小路上不放）*/
  function plants(o, r, L, sh) {
    var A = [], x, zz, k, i, far = function (x, zz, d) { return L.every(function (q) { return Math.abs(q[1] - x) > d || Math.abs(q[2] - zz) > 1.2; }); }, pick = function (a) { return a[Math.floor(r() * a.length)]; }, add = function (kd, x, zz, s, c) { if (x < o.x0 + .6 || x > o.x1 - .6) return; A.push([kd, x, zz, s, c]); if (/rock|blk|drum|cog/.test(kd)) sh.push([x + .2, zz - .1, .9 * s, .4]); };
    for (x = o.x0 + 1; x < o.x1 - 1; x += 2.1 + r() * 2.2) { zz = -2.3 - r() * (o.B - 3.2); add(pick(['bushg', 'bushp', 'bushy', 'fern', 'bushp', 'heli']), x, zz, .75 + r() * .45); }
    for (x = o.x0 + 1.5; x < o.x1 - 1; x += 3.4 + r() * 4.2) { zz = -1.75 - r() * 1.3; add(pick(['rock1', 'rock2', 'blk', 'drum', 'cog', 'rock2']), x, zz, .55 + r() * .4); add(pick(['fern', 'cala', 'heli', 'leip']), x + .7 + r() * .5, zz + .25, .7 + r() * .3); }
    for (x = o.x0 + .8; x < o.x1 - .8; x += 1.3 + r() * 1.9) add(pick(['leip', 'heli', 'fern', 'anth', 'cala', 'leip', 'heli']), x, -1.45 - r() * 1.1, .55 + r() * .3);
    for (x = o.x0 + 1; x < o.x1 - 1; x += 1.8 + r() * 2.6) add(pick(['leip', 'heli', 'fern', 'leip', 'cala', 'rock2']), x, 1.75 + r() * (o.F - 1.9), .42 + r() * .2);
    L.forEach(function (q) { var n = q[0].charAt(0) === 't' ? 1.1 : 3 * q[3]; for (i = -1; i <= 1; i += 2) { add(pick(['fern', 'bushy', 'anth', 'fern']), q[1] + i * n * (.8 + r() * .3), q[2] + .35, .7 + r() * .4); add(pick(['fern', 'leip', 'rock2', 'heli']), q[1] + i * n * (.45 + r() * .3), q[2] + .6, .5 + r() * .4); } });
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
