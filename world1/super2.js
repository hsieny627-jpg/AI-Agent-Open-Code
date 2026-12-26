/* world1/super2.js — 打怪獸的大招再 5 種：每一階「自己專屬的」（老師 2026-12-27 訊息 89：「每升一階的武器和技能，絕對要和之前低的一階有很明顯的差距」）
   火球 fireball（見習戰士）、虎爪 claws（銀刃劍士）、火焰獅 flion（精銳戰士）、金龍 dragon（蒼穹戰將）、閃電虎 ltiger（雷霆統帥）；流星 comet、天劍 sword 在 super.js
   ・火球：雙手舉起一顆愈來愈大的火球 ➜ 丟過去炸開
   ・虎爪：來回一閃三次，每次四道光爪 ➜ 最後大交叉
   ・火焰獅、閃電虎：魔法陣裡跳出來、吼、跑、撲（圖 ＝ 老師的 ultl、ultt，跟 World One 同一隻：ult2.js 的 W.Spirit）
   ・金龍：從時鐘裡飛出來，繞怪獸一圈再穿過去（圖 ＝ 老師的 ultd：ult.js 的 W.LongDragon）
   🔒 光要柔：不可以整個畫面變白，最多閃一次（老師訊息 89）
   放在 super.js、ult.js、ult2.js 後面 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, eo = U.eo, ss = W.ss, rnd = U.rnd, P = W.Duel.prototype, F = W.FULT, X = W.FSX, hot = X.hot;
  function pick(a) { return a[Math.random() * a.length | 0]; }
  function burst(D, x, y, n, C, kind, v, gr) { for (var i = 0; i < n; i++) { var a = rnd(0, TAU), r = rnd(.3, 1) * v; D.e.p(x + rnd(-.5, .5), y + rnd(-.5, .5), rnd(0, .7), Math.cos(a) * r, Math.sin(a) * r + (gr < 0 ? 1.6 : .8), rnd(-.6, 1.6), rnd(.5, 1.2), rnd(.10, .30), hot(pick(C), 1.4), kind, gr, .7); } }
  /* 鏡頭慢慢移過去：看怪獸那一邊（x 往左幾公尺、z 多遠、y 鏡頭高、ly 看多高）*/
  function cam(D, x, z, y, ly) { var B = D.B; D.shot = function (dt, c) { var k = 1 - Math.exp(-dt * 5); c.x += (B.x - x - c.x) * k; c.lx += (B.x - x * .62 - c.lx) * k; c.z += (z - c.z) * k; c.y += (y - c.y) * k; c.ly += (ly - c.ly) * k; }; }
  function end(D, sec, done) { D.at(sec, function () { X.light(D, .7); D.shot = null; done(); }); }
  /* 光的動物、龍：一個擂台一隻，做一次一直用；換場地、重來 ➜ 收掉 */
  function pet(D, k) { var S = D.sp5 = D.sp5 || {}; if (!S[k]) S[k] = k === 'dragon' ? new W.LongDragon(D.e) : new W.Spirit(D.e, k); return S[k]; }
  function off(D) { var S = D.sp5; if (!S) return; if (S.dragon) S.dragon.o.visible = false; if (S.lion) S.lion.off(); if (S.tiger) S.tiger.off(); D.tk5 = null; }
  /* 自己的每一格（跟 D.tick 分開，不會互相蓋掉）*/
  var ST = P.step; P.step = function (dt0) { ST.call(this, dt0); var D = this; if (D.tk5) D.tk5(D.dt); if (D.fly1 && D.fly1.length) D.fly1 = D.fly1.filter(function (f) { return f(D.dt); }); };   /* fly1 ＝ 立著的魔法陣（W.mc）*/
  var FR = P.fresh; P.fresh = function () { off(this); this.nmOff(); return FR.apply(this, arguments); };
  /* 先下載（名字題的時候叫）*/
  W.fult2Pre = function (k) { var H = '../../world1/h/', n = { flion: ['ultl', 'mcir'], ltiger: ['ultt', 'mcir'], dragon: ['ultd'] }[k]; if (n) n.forEach(function (x) { E3.tex(H + x, 0); }); };

  /* ===== 火球 ===== */
  F.fireball = { n: 'fireball', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#4a1206', '#e0521a', '#ffd06a'], ['#ffe27a', '#ff8a1c', '#b4240c'], function () {
      var T0 = 1.02, T1 = 1.34, b = { x: A.x, y: 2.9, z: .3, s: 0 }, t = 0, tl = 0, lt = -1, fo = function (s) { return function (q) { q.x = b.x; q.y = b.y; q.z = b.z; q.s = Math.max(.01, s * b.s); }; };
      X.dark(D, .52, .35); cam(D, 1.35, 6.3, 1.15, 1.95); A.play('ups', { f: 3, to: 14, sp: .75, bt: .12, rm: 0 });
      W.spr(e, 'cir', 0, { x: A.x, y: .03, z: 0, lay: 1, s: 4.4, d: 1.5, a: 1, c: '#ff8a1c', ca: .6, g0: .2, g1: 1, gp: 5, rv: 2, dt: 1, ro: 3, out: .25 });
      W.spr(e, 'brs', 0, { x: b.x, y: b.y, z: .3, s: .01, d: T1, a: 1, c: '#ff8a1c', ca: .92, g0: 1, g1: 1, rv: -6, in: .02, out: .03, at: fo(2.3) }); W.spr(e, 'brs', 1, { x: b.x, y: b.y, z: .3, s: .01, d: T1, a: 1.1, g0: 1, g1: 1, rv: 1.6, in: .02, out: .03, at: fo(2.6) }); W.spr(e, 'brs', 7, { x: b.x, y: b.y, z: .3, s: .01, d: T1, a: .95, c: '#fff0b0', ca: .3, g0: 1, g1: 1, rv: -2.4, in: .02, out: .03, at: fo(1.6) });
      D.at(T0 - .14, function () { A.play('bls', { f: 19, sp: 1.9, bt: .06, rm: 0 }); });
      D.tk5 = function (dt) {
        t += dt; var i, a, r, m = clamp((t - T0) / (T1 - T0), 0, 1), p = A.at('hR'), x0 = A.x + .1, y0 = 3.05; if (t >= T1) { D.tk5 = null; return; } r = m * m * .6 + m * .4; b.s = eo(clamp(t / .80, 0, 1)) * (1 + .05 * Math.sin(t * 30)); b.x = lerp(x0, B.x - .1, r); b.y = lerp(y0, 1.15, r) + Math.sin(r * PI) * .3;
        if (m > 0 && !tl) { tl = 1; (function (a) { W.spr(e, 'comet', 0, { x: b.x, y: b.y, z: .2, s: 5.6, sy: .46, r: a, d: T1 - T0, a: 1, c: '#ff7a1c', ca: .7, g0: 1, g1: 1, in: .1, out: .1, at: function (q) { q.x = b.x - Math.cos(a) * 1.7; q.y = b.y - Math.sin(a) * 1.7; } }); })(Math.atan2(1.15 - y0, B.x - x0)); }
        for (i = 0; i < 4; i++) { a = rnd(0, TAU); if (m > 0) { r = rnd(.1, .8); e.p(b.x + Math.cos(a) * r, b.y + Math.sin(a) * r, .3, rnd(-4, -1), rnd(-.6, 1.6), 0, rnd(.3, .7), rnd(.16, .44), hot(pick(['#ff8a2a', '#ffc24a', '#ff5a2a']), 1.3), 4, -1.2, 1); } else { r = rnd(1.0, 2.1); e.p(b.x + Math.cos(a) * r, b.y + Math.sin(a) * r, .3, -Math.cos(a) * r * 2.6, -Math.sin(a) * r * 2.6, 0, .36, rnd(.10, .28), hot(pick(['#ff8a2a', '#ffd27a']), 1.4), i % 3 ? 4 : 0, 0, 0); } }
        if (Math.floor(t * 12) !== lt) { lt = Math.floor(t * 12); e.light({ x: b.x, y: b.y, z: 1.2 }, '#ff9a3a', 13 * b.s, 7, .14); D.st.flash({ x: b.x, y: 0, z: 0 }, '#ff8a2a', .5 * b.s, 4); }
      };
      D.at(T1, function () { D.hit({ x: B.x, y: 1.15, z: .4 }, 3, { c: '#ff9a3a', re: 'rg', kb: 1.6, n: 4 }); X.boom(D, B.x, 1.15, 1.0, '#ff8a2a', 'fire'); e.pp.fl = .25; W.fx(e, 'pillar', { x: B.x, y: 1.9, z: -.2, s: 5.4, d: .8, a: .9, hold: 1, c: '#ff8a2a', ro: 6 }); burst(D, B.x, 1.2, 40, ['#ff8a2a', '#ffc24a', '#ff5a2a'], 4, 4.4, -1.6); [.10, .20].forEach(function (s) { D.at(s, function () { D.hit({ x: B.x + rnd(-.3, .3), y: rnd(.7, 1.6), z: .3 }, 1.4, { c: '#ff9a3a', re: 'rh', kb: 0, n: 3 }); D.stop = .01; }); }); end(D, .50, done); });
    });
  } };

  /* ===== 虎爪 ===== */
  F.claws = { n: 'claws', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#101a4a', '#4a6cd8', '#dfe9ff'], ['#ffffff', '#8fb4ff', '#2a3f9c'], function () {
      var x0 = B.x, C = ['#8fb4ff', '#ffffff', '#e6efff', '#b9a2ff'], K = [[-2.5, 1.7, 0, .15, .50], [2.0, -1.8, 1.0, .1, -.42], [-2.2, 1.9, .2, 1.0, .95]];
      function claw(a, d, s, y) { var i, nx = -Math.sin(a), ny = Math.cos(a); for (i = 0; i < 4; i++) W.fx(e, 'slash', { x: x0 + nx * (i - 1.5) * .40 * s, y: y + ny * (i - 1.5) * .40 * s, z: .5 + i * .04, s: (4.7 - Math.abs(i - 1.5) * .7) * s, d: .46, r: a * d, fx: d, sy: .40, a: 1.1, g0: .92, g1: 1.08, c: C[i] }); e.sparks({ x: x0, y: y, z: .4 }, 14, 6, '#dfe9ff', .14); W.spr(e, 'brs', 13, { x: x0, y: y, z: .4, s: 2.3 * s, d: .26, a: .95, c: '#cfdcff', ca: .7, g0: .4, g1: 1.15 }); }
      X.dark(D, .45, .45); cam(D, .7, 6.0, 1.05, 1.45); A.play('dash', { bt: .05, rm: 0 }); A.gon = 1; A.air = 1; A.g = 0; B.play('rg', { f: 5, to: 9, sp: .6, bt: .2, rm: 0 });
      K.forEach(function (q, i) { D.at(.14 + i * .30, function () { A.s = q[1] > q[0] ? 1 : -1; A.play(['bsk', 'sdk', 'crs'][i], { f: 4, sp: 1.4, bt: .03, rm: 0 }); A.x = x0 + q[0]; A.y = q[2]; D.tw(A, 'x', x0 + q[1], .15, eo); D.tw(A, 'y', q[3], .15); D.at(.07, function () { D.hit({ x: x0, y: 1.15, z: .4 }, 1.8, { c: '#cfdcff', re: i % 2 ? 'rh' : 'rg', kb: 0, n: 4 }); D.stop = .012; claw([.50, -.42, .95][i], A.s, 1, 1.15); }); }); });
      D.at(1.10, function () { A.s = 1; A.x = x0 - 2.6; A.y = .9; A.play('dash', { bt: .04, rm: 0 }); D.tw(A, 'x', x0 - 1.35, .17, eo); D.tw(A, 'y', 0, .17); });
      D.at(1.27, function () { A.air = 0; A.gon = 0; A.y = 0; A.play('crs', { f: 9, sp: 1.1, bt: .04, rm: 0, nx: 'gd' }); claw(-.62, 1, 1.22, 1.2); claw(.62, -1, 1.22, 1.2); D.hit({ x: x0, y: 1.2, z: .4 }, 3, { c: '#cfdcff', re: 'rg', kb: 1.2, n: 4 }); X.boom(D, x0, 1.2, .9, '#a9b8ff', 'blue'); e.pp.fl = .25; burst(D, x0, 1.2, 34, ['#dfe9ff', '#8fb4ff', '#ffffff'], 3, 5, 3); end(D, .48, done); });
    });
  } };

  /* ===== 火焰獅、閃電虎 ===== 魔法陣（主角後面，斜斜立著）➜ 跳出來 ➜ 跑 ➜ 撲過去 */
  function beast(D, k, done) {
    var A = D.A, B = D.B, e = D.e, lion = k === 'lion', q = pet(D, k), t = 0, ro = 0, S0 = lion ? .74 : .40, HT = lion ? 1.62 : 1.24, C = { x: A.x - .9, y: 1.55, z: -1.1 }, ry = PI / 2 - .62, nr = [Math.sin(ry), Math.cos(ry)], cl = [nr[0], 0, nr[1], nr[0] * C.x + nr[1] * C.z], o = q.G, hitN = 0, L = lion ? 4.7 : 4.8, col = lion ? '#ffb04a' : '#8fd4ff', PC = lion ? ['#ff8a2a', '#ffc24a', '#ff5a2a'] : ['#8fd4ff', '#d8f2ff', '#5ab4ff'];
    X.dark(D, lion ? .56 : .62, .35); cam(D, 1.35, 6.4, 1.1, 1.65); A.play('cmd', { f: 8, sp: 1.4, bt: .1, rm: 0 }); q.H = []; W.mc(D, lion ? 0 : 2, { x: C.x, y: C.y, z: C.z, s: 1.75, d: 1.3, ry: ry, rv: 2.4, a: 1.0 }); W.spr(e, 'cir', lion ? 0 : 2, { x: A.x, y: .03, z: 0, lay: 1, s: 4.4, d: 1.5, a: .9, g0: .2, g1: 1, gp: 5, rv: 2, dt: 1, ro: 3, out: .25 });
    D.tk5 = function (dt) {
      t += dt; var J = clamp((t - .08) / (S0 - .08), 0, 1), run = clamp((t - S0) / (HT - S0), 0, 1), up = t < HT ? ss(.66, .95, run) : 1 - ss(HT, HT + .30, t) * .7, ph = (t - S0) * 2.7 + .04, r, a, i, x, y, d, a1 = [A.x + .25, 1.30, .55], a2 = [B.x - .55, 1.55, .95];
      if (t < HT) { if (t < S0) { r = J * J * (3 - 2 * J); o.position.set(lerp(C.x + .2, a1[0], r), lerp(C.y - .05, a1[1], r) + Math.sin(J * PI) * .35, lerp(C.z + .1, a1[2], r)); } else { r = run * run * .55 + run * .45; o.position.set(lerp(a1[0], a2[0], r), lerp(a1[1], a2[1], r) + Math.sin(up * PI) * .5, lerp(a1[2], a2[2], r)); } } else { x = t - HT; o.position.x += dt * (9 + x * 12); o.position.y += dt * (1.0 + x * 6); o.position.z += dt * .6; }
      d = lion ? ss(.18, .32, t) * (1 - ss(.62, .78, t)) : ss(HT - .45, HT - .2, t) * .8; q.pose(t < S0 ? .06 * J : ph, t < S0 ? .30 : lerp(.92, .30, up), { roar: d, up: up }); r = L * lerp(.46, 1, eo(clamp(t / S0, 0, 1))) * (t > HT ? 1 + (t - HT) * .4 : 1); a = clamp((t - .06) / .12, 0, 1) * (1 - ss(HT + .26, HT + .60, t)); o.rotation.set(0, -.16 - .12 * run, .08 + .22 * up - .10 * Math.sin(ph * TAU) * (1 - up)); q.up(dt, r, a, t < S0 + .20 ? cl : null);
      if (lion && ro < 3 && t > .26 + ro * .15) { ro++; e.ring({ x: o.position.x + 1.1, y: o.position.y + .5, z: o.position.z + .3 }, 1.5 + ro * .6, { c: '#ffb04a', m: .34, a: .5 }); D.kick = .5; }
      x = o.position.x; y = o.position.y; for (i = 0; i < 4; i++) e.p(x + rnd(-L * .5, L * .4), y + rnd(-.8, .6), o.position.z + rnd(-.3, .4), rnd(-3, -.4), lion ? rnd(.5, 2.4) : rnd(-1.1, 1.1), rnd(-.2, .4), rnd(.35, .8), rnd(.07, .22), hot(pick(PC), 1.5), lion ? 4 : i % 2 ? 1 : 3, lion ? -.6 : 0, 1);
      if (!lion && t > S0 && t < HT && Math.random() < dt * 9) W.fx(e, 'bolt', { x: x + rnd(-1.4, 1.4), y: y + rnd(-.9, .3), z: .6, s: rnd(1.1, 2.0), d: .18, a: .8, r: rnd(-1.6, 1.6), g0: .9, g1: 1.05, c: '#9fdcff' }); D.st.flash({ x: x, y: 0, z: 0 }, col, .6 * a, 4.4);
      if (t >= HT && !hitN) { hitN = 1; D.hit({ x: B.x, y: 1.2, z: .4 }, 3, { c: col, re: 'rg', kb: 2.4, n: 5 }); X.boom(D, B.x, 1.2, 1.0, lion ? '#ff9a3a' : '#8fd4ff', lion ? 'fire' : 'blue'); e.pp.fl = .25; W.fx(e, 'pillar', { x: B.x, y: 1.9, z: -.2, s: 5.6, d: .9, a: .9, hold: 1, c: lion ? '#ff8a2a' : '#8fd4ff', ro: 6 }); burst(D, B.x, 1.2, 36, PC, lion ? 4 : 3, 4.6, lion ? -1.4 : 3); if (!lion) for (i = 0; i < 4; i++) (function (i) { D.at(.05 + i * .10, function () { W.fx(e, 'bolt', { x: B.x + rnd(-.9, .9), y: rnd(1.6, 2.4), z: rnd(0, .6), s: rnd(3, 4.2), d: .30, a: 1, r: rnd(-.35, .35), g0: .9, g1: 1.08, c: '#bfe6ff' }); D.hit({ x: B.x + rnd(-.3, .3), y: rnd(.7, 1.6), z: .3 }, 1.2, { c: col, re: 'rg', kb: 0, n: 2 }); D.stop = .008; }); })(i); else [.12, .24].forEach(function (s) { D.at(s, function () { D.hit({ x: B.x + rnd(-.3, .3), y: rnd(.7, 1.6), z: .3 }, 1.4, { c: col, re: 'rh', kb: 0, n: 3 }); D.stop = .01; }); }); end(D, .55, done); }
      if (t > HT + .66) { q.off(); D.tk5 = null; }
    };
  }
  F.flion = { n: 'flion', go: function (D, done) { D.cutin(this.n, ['#4a0f06', '#e85a14', '#ffd257'], ['#ffe9a8', '#ff8a1c', '#a81c10'], function () { beast(D, 'lion', done); }); } };
  F.ltiger = { n: 'ltiger', go: function (D, done) { D.cutin(this.n, ['#0a1448', '#3a4ae0', '#9fe6ff'], ['#ffffff', '#8f7aff', '#1f2a9c'], function () { beast(D, 'tiger', done); }); } };

  /* ===== 金龍 ===== */
  F.dragon = { n: 'dragon', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#3a2404', '#d8920f', '#ffe9a0'], ['#fff6d0', '#ffc83c', '#8a5206'], function () {
      var q = pet(D, 'dragon'), t = 0, HT = 1.52, x = B.x, y = 1.25, sx = A.x - 1.2, hitN = 0, sh; q.path([[sx - 1.6, 1.5, -1.6], [sx, 2.6, -1.0], [sx + 1.5, 3.1, .3], [x - .9, 2.4, 1.8], [x + 1.0, 1.8, 1.6], [x + 1.9, 1.7, 0], [x + 1.0, 1.9, -1.7], [x - 1.0, 1.9, -1.7], [x - 1.9, 1.3, 0], [x - .9, .9, 1.4], [x + .1, 1.2, .8], [x + 1.4, 2.0, -.6], [x + 3.4, 4.0, -2.4], [x + 6.4, 8.0, -5]], 6.6); sh = q.L * .69;
      X.dark(D, .60, .35); cam(D, 1.3, 6.7, 1.15, 1.95); A.play('cmd', { f: 8, sp: 1.35, bt: .1, rm: 0 }); W.fx(e, 'clock', { x: sx + .1, y: 2.1, z: -1.7, s: 3.8, d: 1.5, rv: 2.2, a: .95, hold: 1, ro: 6 }); W.spr(e, 'cir', 0, { x: x, y: .03, z: 0, lay: 1, s: 5.2, d: 2.1, a: .95, g0: .2, g1: 1, gp: 5, rv: 1.6, dt: 1, ro: 3, out: .25 });
      D.tk5 = function (dt) {
        t += dt; var s = t < HT ? Math.pow(t / HT, 1.25) * sh : sh + (t - HT) * 19, a = clamp(t / .15, 0, 1) * (1 - ss(HT + .60, HT + .95, t)), i, z; q.up(s, t, a); z = q.hd; for (i = 0; i < 3; i++) e.p(z.x + rnd(-.5, .3), z.y + rnd(-.4, .4), z.z + rnd(-.3, .3), rnd(-1.2, .6), rnd(-.9, .9), rnd(-.3, .5), rnd(.4, .8), rnd(.08, .24), hot(i ? '#ffc94a' : '#fff0b8', 1.3), i ? 0 : 3, 0, 1.4); D.st.flash({ x: z.x, y: 0, z: 0 }, '#ffc94a', .6 * a, 4.4);
        if (t > HT * .72 && !D.tt5) { D.tt5 = 1; B.play('rg', { f: 5, to: 9, sp: .6, bt: .2, rm: 0 }); }
        if (t >= HT && !hitN) { hitN = 1; D.hit({ x: x, y: 1.2, z: .4 }, 3, { c: '#ffd257', re: 'rg', kb: 1.6, n: 5 }); X.boom(D, x, 1.2, 1.05, '#ffd257', 'gold'); e.pp.fl = .25; W.fx(e, 'pillar', { x: x, y: 1.9, z: -.2, s: 6, d: .9, a: .9, hold: 1, c: '#ffc83c', ro: 6 }); burst(D, x, 1.2, 40, ['#ffd257', '#fff0b8', '#ffb020'], 0, 4.8, 3); [.12, .24].forEach(function (m) { D.at(m, function () { D.hit({ x: x + rnd(-.3, .3), y: rnd(.7, 1.6), z: .3 }, 1.4, { c: '#ffd257', re: 'rh', kb: 0, n: 3 }); D.stop = .01; }); }); end(D, .60, done); }
        if (t > HT + 1.0) { q.o.visible = false; D.tk5 = null; }
      }; D.tt5 = 0;
    });
  } };
})();
