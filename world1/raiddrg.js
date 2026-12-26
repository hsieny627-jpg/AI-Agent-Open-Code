/* world1/raiddrg.js — 第 5 個地方的大魔王：發條巨龍（老師 2026-12-26 訊息 66 給的圖，切成 14 塊會動的零件）
   翅膀、頭、下巴、腳、尾巴、鑰匙都會動；全班每排好一句就打牠一下；血剩 2/3、1/3 ➜ 掉下來（全班加倍打）➜ 生氣（變紅、變快）；血 0 ➜ 全班一起放大招 TEAM POWER! */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, clamp = U.clamp, lerp = U.lerp, PI = Math.PI, TAU = U.TAU, rnd = U.rnd, eo = U.eo, P = W.Raid.prototype, UI = W.RaidUI, MX = W.RaidMX, el = W.RaidEl, s = Math.sin;
  var ei = function (k) { return k * k; }, io = function (k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  var OX = 760, OY = 400, SC = .0083;                                          /* 身體中間在切圖的哪裡；一格幾公尺 */
  function Drg(r) { var d = this; d.r = r; d.p = new W.Puppet(r.J.drg, 'drg'); d.x = 5.4; d.y = 2.75; d.z = -1; d.hx = 5.4; d.hy = 2.75; d.sc = 1; d.rot = 0; d.t = 0; d.f = 0; d.a = 1; d.vx = 0; d.on = 0; d.rage = 0; d.eye = 1; d.jaw = .32; d.jT = .32; d.hr = 0; d.hT = 0; d.fk = 0; d.ks = 1; d.kt = 0; d.A = {}; d.S = {}; d.D = {}; d.fast = 1; d.g = 1; }
  var B = Drg.prototype;
  B.up = function (dt) {
    var d = this, r = d.r, A = d.A, S = d.S, t, F, w, k; if (!d.on) return; d.t += dt * d.fast; t = d.t; d.f *= Math.pow(.0006, dt); d.vx += (-d.vx * 6 - (d.x - d.hx) * 26) * dt; d.x += d.vx * dt; W.drgPose(d, dt);
    d.fk = d.ex ? 0 : 1; r.C.add(d.z, draw, r, d); r.C.add(-500, sh, r, d);
    if (d.ex) { d.ex += dt; for (var n in d.bx) { var b = d.bx[n]; b[0] += b[4] * dt; b[1] += b[5] * dt; b[5] -= 620 * dt; b[2] += b[6] * dt; b[3] = 1 - clamp((d.ex - .9) / .7, 0, 1); } if (d.ex > 1.7) d.on = 0; }
    /* 沒有答題也會自己動：吼一聲、噴火、甩尾巴 */
    if (r.mode === 'boss' && !d.dn && !d.busy) { d.nx = (d.nx === undefined ? 5 : d.nx) - dt; if (d.nx <= 0) { d.nx = rnd(6.5, 9.5) - d.rage * 1.6; d.n = (d.n || 0) + 1; [d.breath, d.gears, d.claw][d.n % 3].call(d); } }
    if (d.rage && rnd(0, 1) < dt * 14 && !d.ex) r.uif('dot', d.x + rnd(-3.4, 3.4), d.y + rnd(-1.4, 1.8), d.z + .3, rnd(.14, .34), .9, { c: [1.8, .35, .12], vy: rnd(.6, 2), vx: rnd(-.5, .5) });
  };
  function opt(d) { return { x: d.x, y: d.y + (d.by || 0), z: d.z, s: SC * d.sc, ox: OX, oy: OY, rot: d.rot, A: d.A, S: d.S, D: d.D, bx: d.ex ? d.bx : null, a: d.a, f: d.f * .8, r: d.g * (1 + d.rage * .20), g: d.g * (1 - d.rage * .20), b: d.g * (1 - d.rage * .24), TW: 2048, TH: 1024 }; }
  function draw(r, d) {
    var c = this, o = d.o = opt(d), e, i, q, u = UI.dot, R = c.R, Up = c.U; d.p.draw(c, r.x.drg, o); if (d.ex) return;
    /* 時鐘眼睛發光；嘴巴裡的火 */
    e = d.eye * (1 + .15 * s(r.t * 9)); [[467, 253, .62, 1], [366, 257, .46, .9], [633, 482, .50, .7]].forEach(function (E, i) { q = d.p.pt(i < 2 ? 'hd' : 'bd', E[0], E[1], c, o); var w = E[2] * d.sc * (1 + d.rage * .35); c.quad(r.x.ui, u[0] / 1024, u[1] / 1024, (u[0] + u[2]) / 1024, (u[1] + u[3]) / 1024, q[0], q[1], q[2] + .05, R.x * w, R.y * w, R.z * w, Up.x * w, Up.y * w, Up.z * w, d.rage ? 1.7 : 1.3, d.rage ? .30 : .85, d.rage ? .14 : .35, Math.min(1, e * E[3] * (d.busy || d.g < .9 ? .62 : .26 + d.rage * .22)) * d.a, 1, 0, 0); });
    if (d.fire > 0) { q = d.p.pt('jw', 420, 385, c, o); i = d.fire * 1.5 * d.sc * (1 + .1 * s(r.t * 40)); [[1, [1.7, .55, .15]], [.5, [1.8, 1.5, .8]]].forEach(function (z) { c.quad(r.x.ui, u[0] / 1024, u[1] / 1024, (u[0] + u[2]) / 1024, (u[1] + u[3]) / 1024, q[0], q[1], q[2] + .1, R.x * i * z[0], R.y * i * z[0], R.z * i * z[0], Up.x * i * z[0], Up.y * i * z[0], Up.z * i * z[0], z[1][0], z[1][1], z[1][2], 1, 1, 0, 0); }); }
  }
  function sh(r, d) { var c = this, u = UI.dot, w = 3.6 * d.sc; if (d.ex) return; c.quad(r.x.ui, u[0] / 1024, u[1] / 1024, (u[0] + u[2]) / 1024, (u[1] + u[3]) / 1024, d.x, .03, d.z + .3, w, 0, 0, 0, 0, -w * .36, .02, .02, .06, .62 * d.a, 0, 0, 0); }
  B.mouth = function () { var d = this; return d.o ? d.p.pt('jw', 420, 385, d.r.C, d.o) : [d.x - 3, d.y, d.z]; };
  /* 吼：頭往後 ➜ 往前，下巴張開，一圈一圈的聲波 */
  B.roar = function (big) { var d = this, r = d.r; d.hT = .16; d.jT = .40; r.at(.28, function () { d.hT = -.10; d.jT = -.14; r.shk = Math.max(r.shk, big ? .26 : .12); [0, .12, .24, .38].forEach(function (t) { r.at(t, function () { var m = d.mouth(); r.uif('wave', m[0] - .4, m[1], m[2] + .2, big ? 11 : 6.5, .6, { c: [1.2, .85, .45], g0: .08, g1: 1.2, a: .75 }); }); }); }); r.at(1.15, function () { d.hT = 0; d.jT = .32; }); };
  /* 噴火：全班用盾牌擋住（沒有人會受傷，只是氣氛）*/
  B.breath = function () { var d = this, r = d.r; d.busy = 1; d.hT = .18; d.jT = .30; d.fire = .01; r.anim(.8, function (k) { d.fire = k * .55; }, function () { d.hT = -.06; d.jT = -.14; d.fire = .8; r.dome(1.5); r.anim(1.1, function (k) { var m = d.mouth(), x1 = lerp(-1.4, -9, io(k)), z1 = lerp(3.4, -2.6, k), i; r.line(m[0], m[1], m[2], x1, .5, z1, 1.5, .10, [1.7, .45, .12], { in: .02, out: .8, a: .75 });  if (rnd(0, 1) < .5) r.brs(7, x1 + rnd(-.5, .5), .7, z1, rnd(1.6, 2.8), .4, { a: .8 }); }, function () { d.fire = 0; d.hT = 0; d.jT = .32; d.busy = 0; }); }); };
  /* 翅膀飛出一片一片的時鐘齒輪 */
  B.gears = function () { var d = this, r = d.r, i; d.busy = 1; d.fast = 2.1; r.at(.5, function () { r.dome(1.3); }); for (i = 0; i < 9; i++) (function (i) { r.at(.35 + i * .09, function () { var x = d.x + rnd(-1, 4), y = d.y + rnd(.8, 2.6), T = .62, x1 = rnd(-9, -1.5), z1 = rnd(-4, 4); r.mx('clk', x, y, d.z + .3, 1.6, T, { c: [1.6, .8, .3], vx: (x1 - x) / T, vy: (.8 - y) / T, vz: (z1 - d.z) / T, rv: 14, out: .06 }); r.at(T, function () { r.brs(2, x1, .8, z1, 1.7, .32); }); }); })(i); r.at(1.7, function () { d.fast = 1; d.busy = 0; }); };
  /* 往前撲：爪子劃過去 */
  B.claw = function () { var d = this, r = d.r, x0 = d.hx; d.busy = 1; r.anim(.35, function (k) { d.cl = d.cl2 = -.5 * k; d.hx = x0 + .7 * k; }, function () { r.dome(1); r.anim(.22, function (k) { d.cl = d.cl2 = lerp(-.5, .8, k); d.hx = lerp(x0 + .7, x0 - 3.2, ei(k)); d.x = d.hx; }, function () { r.shk = Math.max(r.shk, .16); [-.5, 0, .5].forEach(function (y) { r.cut(d.x - 2.0, 3.5 + y, d.z + 1.6, d.x - 5.2, .9 + y, d.z + 1.6, .9, .42, [1.8, .35, .16]); }); r.anim(.6, function (k) { d.cl = d.cl2 = lerp(.8, 0, k); d.hx = lerp(x0 - 3.2, x0, io(k)); }, function () { d.cl = d.cl2 = 0; d.hx = x0; d.busy = 0; }); }); }); };
  /* 全班的盾牌：每個人舉手擋住 */
  P.dome = function (sec) { var r = this; r.H.forEach(function (h) { if (h.busy) return; h.fr = 'gu0'; h.gdt = sec; }); r.spr({ t: 'ui', u: UI.wave, W: 1024, x: -5.6, y: 1.3, z: 2.4, s: 7.6, sx: 1.5, d: sec, g0: .8, g1: 1, ad: 1, a: .8, c: [.35, .9, 1.5], in: .10, out: .2 }); r.spr({ t: 'ui', u: UI.dot, W: 1024, x: -5.6, y: 1.3, z: 2.3, s: 8.6, sx: 1.5, d: sec, ad: 1, a: .20, c: [.25, .65, 1.4], in: .10, out: .2 }); };

  /* ===== 出場 ===== */
  P.bossIn = function () {
    var r = this, d = r.boss = new Drg(r); d.on = 1; d.a = 0; d.g = .12; d.sc = .30; d.x = d.hx = 9; d.y = 8.2; d.z = -9; d.eye = 1.6; r.bossOn = 0; r.wait = []; r.bh = undefined; r.cg = { x: 1.4, y: 5.6, z: 16.5, lx: 1.6, ly: 2.6, fov: 40 };
    r.at(.8, function () { d.a = 1; r.anim(1.5, function (k) { var e = eo(k); d.sc = lerp(.30, 1.12, e); d.x = d.hx = lerp(9, 4.6, e); d.y = lerp(8.2, 3.3, e); d.z = lerp(-9, 1.4, e); d.g = lerp(.12, 1, k * k); }, function () { d.roar(1); r.at(.3, function () { r.dkT = .22; bossName(r); }); r.at(1.9, function () { r.cg = null; r.anim(.7, function (k) { var e = io(k); d.sc = lerp(1.12, 1, e); d.x = d.hx = lerp(4.6, 5.4, e); d.y = lerp(3.3, 2.75, e); d.z = lerp(1.4, -1, e); }, function () { if (r.hw) return r.hw.boss(); r.mode = 'boss'; r.bossOn = 1; r.run2 = 1; if (r.onPlace) r.onPlace(r.core.place); r.late.forEach(function (x) { r.core.S[x].n--; r.hit(x, 0); }); r.late = []; }); }); }); });
  };
  function bossName(r) { var d = el(r.ui, 'bn', '<div>' + W.LT('DRAGON', { c: 'red' }) + '</div><b>發條 巨龍</b>'); d.classList.add('lo'); r.at(1.7, function () { d.classList.add('o'); }); r.at(2.1, function () { if (d.parentNode) d.parentNode.removeChild(d); }); }
  /* ===== 打魔王 ===== */
  var MV = ['bslash', 'bkick', 'beam', 'comet', 'thunder', 'bchop', 'beam', 'bslash'], XK = ['sword', 'comet', 'hole', 'horse', 'beam'], M = W.RaidM;
  function tgt(r) { var d = r.boss, a = [[-2.9, .3], [-1.7, -.3], [-.9, -.9], [.2, -.2], [-1.4, .9], [1.0, -.8]][Math.floor(rnd(0, 6))], h = 1.3, y = Math.max(.9, d.y + a[1] + rnd(-.2, .2)); return { boss: 1, on: 1, x: d.x + a[0] + rnd(-.25, .25), y: y - h / 2, z: d.z + 1.1, sc: 1, B: { h: h, sw: 1 }, st: 'id', f: 0 }; }
  function home2(r, h) { r.home(h, .7); }
  M.bslash = function (r, h, f, q) { var y = f.y + .65, c = h.who === 'b24' ? [.45, 1.15, 1.8] : [1.8, 1.25, .4]; r.go(h, f.x - 1.9, Math.max(0, y - .9), f.z + .2, .36, { arc: .9, fr: function (k) { return k < .2 ? 'jp0' : 's30'; }, gh: 1, ez: eo, fl: 0 }, function () { r.go(h, f.x + 1.5, Math.max(0, y - .6), f.z + .2, .13, { fr: 's31', gh: 1, ez: function (k) { return k; }, fl: 0 }, function () { h.fr = 's32'; r.cut(f.x - 2.6, y - .6, f.z + .3, f.x + 2.4, y + .6, f.z + .3, 1.6, .42, c); r.kill1(h, f, q, 1, 2); r.at(.12, function () { home2(r, h); }); }); }); };
  M.bkick = function (r, h, f, q) { var y = f.y + .65; r.go(h, f.x - .9, Math.max(0, y - .85), f.z + .2, .40, { arc: 1.0, fr: function (k) { return k < .35 ? 'jp0' : 'fk0'; }, gh: 1, ez: ei, fl: 0 }, function () { r.kill1(h, f, q, 1, 13); home2(r, h); }); };
  M.bchop = function (r, h, f, q) { var c = h.who === 'b24' ? [.45, 1.15, 1.8] : [1.8, 1.25, .4], y = f.y + .65; r.go(h, f.x - .7, Math.max(0, y - .7), f.z + .2, .56, { arc: 2.4, gh: 1, ez: function (k) { return k; }, fr: function (k) { return k < .55 ? 's10' : k < .86 ? 's11' : 's12'; }, fl: 0 }, function () { h.fr = 's13'; r.cut(f.x - 1.4, y + 2.3, f.z + .3, f.x + .2, y - 1.6, f.z + .3, 1.8, .40, c); r.kill1(h, f, q, 1, 12); r.at(.10, function () { home2(r, h); }); }); };
  P.bossHit = function (h, q, full) { var r = this, d = r.boss, f, k; if (!d || !d.on || r.mode === 'win') { h.busy = 0; r.next(h); return; } h.busy = 1; f = tgt(r); if (full) { k = W.RaidX[h.big] ? h.big : r.pick('bx', XK); r.name(h, k); f.x = d.x - .9; f.y = Math.max(.2, d.y - 1.1); f.big = 1; return W.RaidX[k](r, h, f, q); } M[r.pick('bm', MV)](r, h, f, q); };
  P.bossPop = function (h, f, q, k) {
    var r = this, d = r.boss, x = f.x, y = f.y + .65, m = r.core.boss, p, big = f.big || d.dn; if (!d || !d.on) return; d.f = 1; d.vx += f.big ? 5 : 2.2; r.brs(k === undefined ? 1 : k, x, y, f.z + .3, f.big ? 5.4 : 2.7, .42); r.brs(7, x, y, f.z + .2, f.big ? 4.2 : 1.7, .4); r.sparks(x, y, f.z + .3, f.big ? 12 : 5, [1.6, .9, .3], 7); r.shk = Math.max(r.shk, f.big ? .2 : .05); r.st.flash(V(x, y, f.z), '#ffd58a', f.big ? 1.5 : .8, 12); q.w.forEach(function (s) { r.pts(r.hs[s], q.pt); });
    p = m.hp / m.max; if (p <= 0) return r.finale(); if (!d.dn && !d.fall && p < (d.rage ? .30 : .64) && (d.fn || 0) < (d.rage ? 2 : 1)) { d.fn = (d.fn || 0) + 1; r.fall(); }
  };
  /* 掉下來：翅膀垂下來、鑰匙慢慢停、眼睛暗掉 ➜ 幾秒以後生氣再飛起來 */
  P.fall = function () {
    var r = this, d = r.boss; d.fall = 1; d.busy = 1; d.fire = 0; d.hT = .1; d.jT = .1; r.stop = .10; r.big('BREAK!', 'fire', .9); r.anim(.55, function (k) { d.y = lerp(2.75, 1.95, ei(k)); d.rot = -.10 * k; d.eye = 1 - .85 * k; }, function () { d.dn = 1; r.shk = .3; r.cir(5, d.x, 0, d.z, 12, .9); r.puffs(d.x - 1.5, .1, d.z + .8, 9, 2.4); r.puffs(d.x + 1.5, .1, d.z + .8, 9, 2.4); });
    r.at(5.6, function () { if (r.mode !== 'boss') return; d.dn = 0; d.fall = 0; r.anim(.8, function (k) { var e = io(k); d.y = lerp(1.95, 2.75, e); d.rot = -.10 * (1 - e); d.eye = .15 + 1.25 * e; d.rage = Math.max(d.rage, e * (d.fn > 1 ? 1 : .6)); }, function () { d.busy = 0; d.fast = 1.25; d.roar(1); r.dkT = .34; }); });
  };

  /* ===== 血 0：全班一起放大招 ===== */
  P.finale = function () {
    var r = this, d = r.boss, X = -4.6, Y = 6.3, Z = .5; if (r.mode === 'win') return; r.mode = 'win'; r.run2 = 0; if (r.onWin) r.onWin(); d.busy = 1; d.fire = 0; d.dn = 0; d.fall = 0; d.hT = .14; d.jT = -.1; r.dkT = .62; r.stop = .16; d.anim = 1; r.bossOn = 0;
    r.H.forEach(function (h) { h.que.length = 0; h.mv = (h.mv || 0) + 1; h.gon = 0; h.rot = 0; h.a = 1; h.sc = 1; h.busy = 1; h.gdt = 0; r.go(h, h.hx, 0, h.hz, .45, { arc: h.y > .2 || Math.abs(h.x - h.hx) > .5 ? 1.6 : 0, fr: 'tk0', fl: 0 }, function () { h.fr = 'ch0'; h.au = h.s % 2 ? 0 : 1; h.aa = .45; }); });
    r.at(.5, function () { r.cg = { x: -1.2, y: 5.0, z: 16.2, lx: -.4, ly: 3.0, fov: 41 }; teamName(r); });
    r.at(.75, function () { r.H.forEach(function (h, i) { r.at(i * .022, function () { h.fr = 'cm0'; r.cir([0, 1, 2, 3, 6, 7][i % 6], h.x, 0, h.z, 2.2, 2.0, { a: .7 }); var L = r.line(h.x, 1.9, h.z, X, Y, Z, .20, 1.75, [[.4, 1.1, 1.9], [1.9, 1.2, .35], [.6, 1.7, .9], [1.5, .5, 1.7]][i % 4], { in: .10, out: .10, wv: 1 }); }); }); r.anim(1.9, function (k) { r.orb = k; }); r.mx('gal', X, Y, Z - .3, 7.4, 3.3, { g0: .05, g1: 1, rv: 2.6, in: .1, out: .06 }); r.brs(1, X, Y, Z, 5.2, 3.3, { g0: .05, g1: 1, rv: -1.2, in: .1, out: .06 }); r.brs(13, X, Y, Z + .1, 4.2, 3.3, { g0: .05, g1: 1, rv: 1.6, in: .1, out: .06 }); });
    r.at(2.85, function () {
      r.cg = { x: 1.2, y: 6.0, z: 17.2, lx: 1.2, ly: 2.3, fov: 41 }; r.H.forEach(function (h) { h.fr = 'bl1'; }); r.shk = .3; var hit = function () { return [d.x - .8, d.y + .2, d.z + 1.2]; };
      r.anim(1.25, function (k) { var h = hit(), a = Math.min(1, k * 8); [[3.4, [1.7, .75, .15], .8], [1.9, [1.9, 1.45, .55], 1]].forEach(function (q) { r.line(X, Y, Z, lerp(X, h[0], a), lerp(Y, h[1], a), h[2], q[0], .05, q[1], { in: .01, out: .9, a: q[2], wv: 1 }); }); d.f = .9; d.vx += .5; r.shk = Math.max(r.shk, .16); if (rnd(0, 1) < .35) r.brs([1, 2, 7, 12, 15][Math.floor(rnd(0, 5))], h[0] + rnd(-2.6, 2.8), h[1] + rnd(-1.4, 1.6), h[2], rnd(2.4, 4.4), .4); d.g = 1 + k * .8; }, function () { r.bossDie(); });
    });
  };
  function teamName(r) { var d = el(r.ui, 'bn lo', '<div>' + W.LT('TEAM POWER!', { c: 'gold' }) + '</div><b>團隊 力量</b>'); d.style.left = '34%'; r.at(1.9, function () { d.classList.add('o'); }); r.at(2.3, function () { if (d.parentNode) d.parentNode.removeChild(d); }); }
  P.bossDie = function () {
    var r = this, d = r.boss; d.ex = .001; d.bx = {}; d.p.L.forEach(function (p) { var a = rnd(0, TAU), v = rnd(260, 720); d.bx[p.n] = [0, 0, 0, 1, Math.cos(a) * v + 120, Math.sin(a) * v * .6 + rnd(180, 460), rnd(-5, 5)]; }); r.flA = 1.6; r.stop = .16; r.shk = .5; r.dkT = 0; r.dk = 0; r.ts = .55; r.at(.9, function () { r.ts = 1; });
    r.cir(0, d.x, 0, d.z, 17, 1.8, { g0: .2, rv: .6 }); [[7, 11], [1, 9], [14, 10], [5, 9], [2, 8]].forEach(function (q, i) { r.at(i * .07, function () { r.brs(q[0], d.x + rnd(-1.2, 1.2), d.y + rnd(-.6, .8), d.z + 1, q[1], .9 + i * .12, { g0: .2, g1: 1.25 }); }); }); r.sparks(d.x, d.y, d.z + 1, 40, [1.7, 1.1, .35], 12); [-3, -1, 1, 3].forEach(function (x, i) { r.uif('cone', d.x + x, 4.2, d.z, 9, 1.6, { c: [1.5, 1.05, .4], sx: .9 }); });
    r.st.flash(V(d.x, 3, d.z), '#ffe0a0', 3, 30); r.at(.75, function () { r.win(); });
  };
  /* 贏了：全班跳起來、放煙火 ➜ 成績頁 */
  P.win = function () {
    var r = this, i; r.cg = { x: -1.2, y: 4.8, z: 14.6, lx: -1.6, ly: 1.8, fov: 39 }; if (!r.hw) r.big('VICTORY!', 'gold', 2.3, 1.15); r.H.forEach(function (h) { h.au = undefined; h.busy = 1; h.fl = 0; var f = function () { if (r.mode !== 'win') return; h.fr = 'wn' + Math.floor(rnd(0, 3)); r.go(h, h.hx, 0, h.hz, rnd(.45, .7), { arc: rnd(.4, 1.1), fr: 'wn' + Math.floor(rnd(0, 3)), fl: 0 }, function () { r.at(rnd(.1, .5), f); }); }; r.at(rnd(0, .4), f); });
    for (i = 0; i < 16; i++) r.at(i * .19 + rnd(0, .1), function () { r.brs([0, 1, 2, 8, 9, 10, 13, 14][Math.floor(rnd(0, 8))], rnd(-9, 9), rnd(4.4, 7.8), rnd(-3, 0), rnd(2.6, 4.6), rnd(.8, 1.2), { a: .85 }); }); r.at(r.hw ? 1.7 : 2.9, function () { if (r.hw) return r.hw.end(); if (r.result) r.result(); });
  };
})();
