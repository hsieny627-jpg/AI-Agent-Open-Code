/* world1/bosses.js — World One 每一座橋的怪獸都不同（老師 2026-12-25 訊息 45：嚴禁同樣的敵人一直出現）
   雷電石巨神（quest.js 的立體怪獸）＋老師的機械魔狼、機械暴龍、機械蠻牛（beast.js：老師的圖切成會動的零件，站在橋後面的雲海裡，一隻 8～9 公尺高）
   每一隻有三種顏色；出場、攻擊、被打、倒下都不一樣。W.bkPick() ＝ 這一座橋是誰（抽籤，全部輪過才會再出）；網址 ?fix=bk:wolf 可以固定
   🔒 看題目、點字的時候畫面不震、不擋字：怪獸在字的後面；震動只在出場和必殺 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, ss = W.ss, rnd = U.rnd, P = W.Game.prototype, Q0 = W.Beast.prototype, OLD = W.Beast;
  function eo(k) { return 1 - Math.pow(1 - clamp(k, 0, 1), 3); }
  /* cx cy ＝ 站的位置算在切圖的哪一點（胸口下面的地上）；s 一格幾公尺；core 胸口（離站的地方多遠）；y 腳在橋下面幾公尺；va 顏色：g ＝ 發光的地方換成哪一種顏色（0 ＝ 原本的紅色）*/
  var FOG = ['#4a3a52', '#e2c9c4', '#170d22', '#7d5c6a'];
  function puff(w) { return [[-3.4, .2, 1.3, 2.6, .9], [-.6, -.2, 1.8, 3.0, .95], [2.4, .1, 1.6, 2.8, .92], [5.4, .0, 1.4, 3.0, .92], [-1.8, -1.4, 2.0, 3.2, .95], [3.8, -1.5, 2.2, 3.4, .95], [w, .3, .9, 2.6, .8], [.8, -2.6, 2.4, 3.8, .95]]; }
  function back() { return [[-1.8, 5.6, -2.6, 3.0, .72], [1.6, 7.4, -3.0, 3.8, .82], [5.0, 6.6, -3.0, 3.6, .80], [3.4, 4.0, -3.2, 4.2, .86], [-.4, 3.2, -3.0, 3.6, .80], [7.6, 4.2, -3.2, 3.8, .80], [6.0, 8.6, -3.2, 2.6, .6]]; }
  W.BK.wolf = { pup: 'wolf', n: '機械魔狼', va: [{}, { n: '冰霜魔狼', g: .56, sc: '#8fe0ff', hc: '#5ab8ff', st: [.80, .92, 1.12], pc: ['#3a5f8a', '#e6f6ff', '#0d2444', '#6f9fc8'] }, { n: '暗影魔狼', g: .76, sc: '#c89aff', hc: '#9a5cff', st: [.90, .80, 1.10], pc: ['#4a4478', '#d9cdf2', '#17123a', '#7d73b8'] }], s: 8.2 / 652, ax: 300, y: 3.4, core: [.2, 4.6, .8], tin: 1.9, tatk: .70, em: 1, mid: 4, dust: '#8f8790', sc: '#ff8a4a', hc: '#ff4a2c', pc: FOG, st: [1.06, .84, .82], land: 'leap' };
  W.BK.rex = { pup: 'rex', n: '機械暴龍', va: [{}, { n: '藍晶暴龍', g: .60, sc: '#7fc4ff', hc: '#4a9aff', st: [.80, .90, 1.12], pc: ['#33507e', '#dcecff', '#0b1a3a', '#5f86b8'] }, { n: '紫晶暴龍', g: .80, sc: '#e08aff', hc: '#c04aff', st: [.94, .78, 1.08], pc: ['#50306a', '#ecd2f6', '#1a0a2c', '#8a5ca0'] }], s: 9.0 / 674, ax: 330, y: 3.9, core: [.2, 5.2, .8], tin: 2.0, tatk: .72, em: 1, mid: 4.4, dust: '#8f8790', sc: '#ff7a5a', hc: '#ff3a3a', pc: FOG, st: [1.08, .82, .80], land: 'stomp' };
  W.BK.bull = { pup: 'bull', n: '機械蠻牛', va: [{}, { n: '烈焰蠻牛', g: .485, sc: '#ff9a4a', hc: '#ff5a2c', st: [1.08, .84, .78], pc: ['#5a2a24', '#f2c9a8', '#2a0d10', '#a8563c'] }, { n: '黃金蠻牛', g: .546, sc: '#ffd257', hc: '#ffb52e', st: [1.06, .92, .78], pc: ['#5a4420', '#f8e6b4', '#241806', '#a88640'] }], s: 8.0 / 660, ax: 300, y: 3.3, core: [.2, 4.5, .8], tin: 1.8, tatk: .74, em: 1, mid: 4, dust: '#8f8790', sc: '#7fd0ff', hc: '#4ab8ff', pc: ['#33507e', '#dcecff', '#0b1a3a', '#5f86b8'], st: [.80, .92, 1.12], land: 'charge' };
  W.BK.dragon = { pup: 'dragon', n: '機械飛龍', va: [{}, { n: '冰霜飛龍', g: .56, sc: '#8fe0ff', hc: '#5ab8ff', st: [.80, .92, 1.12], pc: ['#3a5f8a', '#e6f6ff', '#0d2444', '#6f9fc8'] }, { n: '黃金飛龍', g: .125, sc: '#ffd257', hc: '#ffb52e', st: [1.06, .92, .78], pc: ['#5a4420', '#f8e6b4', '#241806', '#a88640'] }], s: 8.6 / 607, ax: 235, y: 3.7, core: [.1, 4.0, .8], tin: 2.2, tatk: .95, em: 1, mid: 4.2, dust: '#8f8790', sc: '#ff7a4a', hc: '#ff3a2c', pc: FOG, st: [1.08, .82, .80], land: 'fly' };
  W.BKS = ['titan', 'wolf', 'rex', 'bull', 'dragon'];
  W.bkPick = function () { return W.bag('bk', W.BKS); };
  function at(g, s) { var K = this, pt = g.e.W / g.e.H < 1; return pt ? [s.gap[0] + 2.5, s.gap[2] - K.y - .3, -5.2] : [s.gap[0] + 5.0, s.gap[2] - K.y, -3.8]; }
  ['wolf', 'rex', 'bull', 'dragon'].forEach(function (k) { var K = W.BK[k]; K.at = at; K.puff = puff(8); K.back = back(); });

  /* ===== 平面零件的巨大怪獸：跟立體怪獸用一樣的名字（enter hit counter die kill core up）===== */
  function PB(g, k, s) {
    var b = this, L = W.BK[k].va, v = s.pv === undefined ? s.pv = +W.bag('bv' + k, L.map(function (q, i) { return String(i); })) : s.pv, K = b.K = Object.assign({}, W.BK[k], L[v]); if (s.last) K.n = '魔王 ' + K.n; b.g = g; b.s = s; b.kd = K.pup; b.B = W.BOT[K.pup]; b.ec = { value: V(0, 0, 0) }; b.em = { value: 1 }; b.ht = { value: 0 }; b.hc = { value: lin(K.hc) }; b.t = rnd(0, 9); b.st = 'off'; b.k = 1; b.hx = b.hv = b.sp = 0; b.dx = b.dy = 0; b.ph = 0; b.run = 0; b.ro = 0; b.air = 0; b.lay = 0; b.fl = 0; b.at0 = -1; b.fz = 0; b.G = new THREE.Group(); b.G.visible = false; (g.dyn || g.O.G).add(b.G);
    b.pf = W.puffs(K.puff, { c1: K.pc[0], c2: K.pc[1], ro: 6 }); b.pb = W.puffs(K.back, { c1: K.pc[2], c2: K.pc[3], ro: -2 }); b.G.add(b.pf); b.G.add(b.pb); b.fa = 0; fa(b, 0); b.c = W.beastC(g.e, K.pup, { ro: 1, dt: 1, bend: 1, id: 'w1' }); b.q = {};
  }
  function fa(b, a) { b.fa = a; b.pf.material.uniforms.uFa.value = a; b.pb.material.uniforms.uFa.value = a; }
  var Q = PB.prototype = Object.create(Q0);
  Q.ready = function () { var b = this; if (b.c.P && !b.p) b.p = new W.Puppet(b.c.P, b.kd); return !!(b.p && b.c.ready()); };
  Q.enter = function (cb) { var b = this, f = function () { if (b.dead) return; if (!b.ready()) return setTimeout(f, 60); b.G.visible = true; b.go('in', b.K.tin, function () { b.st = 'idle'; if (cb) cb(); }); b.up(0); }; f(); };
  Q.kill = function () { var b = this; b.dead = 1; if (b.bm) { b.g.e.S.remove(b.bm.o); b.bm.o.geometry.dispose(); b.bm.m.dispose(); b.bm = null; } if (b.G.parent) b.G.parent.remove(b.G); b.st = 'off'; b.G.visible = false; b.c.L.length = 0; b.c.end(); };
  Q.bolts = function (n, a) { var b = this, c = b.core(), i; for (i = 0; i < n; i++) W.fx(b.g.e, 'bolt', { c: b.K.sc, x: c.x + rnd(-2.2, 4), y: c.y + rnd(-1.6, 2.2), z: c.z - 1.6, s: rnd(3.6, 6.2), d: rnd(.22, .4), r: rnd(0, 6), a: a, g0: .7, g1: 1.05, ro: 5, dt: 1 }); };
  /* 切圖上的一點在世界的哪裡 */
  Q.pt = function (n) { var b = this, q = b.B.pt[n], r; if (!b.p || !b.o) return b.core(); b.p.S = null; b.p.M = {}; b.p.mat(q[0], b.A, b.D); r = b.p.pt(q[0], q[1], q[2], b.c, b.o); return V(r[0], r[1], r[2]); };
  Q.wave = function (n) { var b = this, e = b.g.e, p = b.pt('hR'), i; for (i = 0; i < n; i++) (function (i) { b.g.after(i * .11, function () { W.fx(e, 'star', { c: b.K.sc, x: p.x - 1 - i * .5, y: p.y, z: p.z + .4, s: 4 + i * 1.6, d: .5, rv: .6, a: .7, g0: .2, g1: 1.3, ro: 5, dt: 1 }); }); })(i); };
  Q.thud = function (x, k) { var b = this, g = b.g, a = b.G.position, i; for (i = 0; i < 16; i++) g.e.p(a.x + x + rnd(-1.4, 1.4), a.y + b.K.y * .62 + rnd(-.4, .5), a.z + rnd(.2, 1.4), rnd(-4, 4), rnd(.5, 4), rnd(0, 1.5), rnd(.7, 1.3), rnd(.9, 2.0), lin(b.K.pc[1]).multiplyScalar(.75), 2, -.3, 1.6); b.pf.position.y = -.5 * k; b.g.tw(b.pf.position, 'y', 0, .5); };
  Q.up = function (dt) {
    var b = this, g = b.g, K = b.K, B = b.B, q = b.q, k, s = K.s, L, z, l, m, tr = 0, sg = 1; if (b.st === 'off' || !b.ready()) return; b.t += dt; if (b.st !== 'ice') { if (b.k < 1) b.k = Math.min(1, b.k + dt / b.sec); b.hv += (-b.hx * 170 - b.hv * 13) * dt; b.hx += b.hv * dt; b.ht.value *= Math.pow(.0006, dt); } k = b.k; if (b.at0 >= 0) { b.at0 += dt; if (b.at0 > .8) b.at0 = -1; }
    if (b.st === 'in') b.K_in(k, dt); else if (b.st !== 'die') { b.run += (0 - b.run) * Math.min(1, dt * 8); b.air += (0 - b.air) * Math.min(1, dt * 8); if (b.st !== 'atk') b.fl += (0 - b.fl) * Math.min(1, dt * 5); if (b.bm && b.st !== 'atk') b.bm.set(q0, q0, 1, 0); if (b.st === 'atk') b.K_at(k, dt); else if (b.st === 'idle') { b.dx *= Math.pow(.01, dt); b.dy *= Math.pow(.01, dt); b.rt = (b.rt === undefined ? rnd(3, 6) : b.rt) - dt; if (b.rt < -.7) b.rt = rnd(5, 9); b.ro += ((b.rt < 0 ? .6 : 0) - b.ro) * Math.min(1, dt * 6); } }
    b.ph += dt * (K.land === 'fly' ? 1.15 : lerp(.8, 1.7, b.run)); q.fly = b.fl; q.run = b.run; q.w = 0; q.hk = clamp(Math.abs(b.hx) * 1.1, 0, 1); q.at = b.at0; q.air = b.air; q.lay = b.lay; q.roar = b.ro; q.ph = b.ph; if (b.st !== 'ice' && b.st !== 'die') W.beastPose(b, b.kd, b.t * .72, q);
    var c = b.c; c.L.length = 0; m = g.e.cam[0].matrixWorld.elements; l = Math.sqrt(m[0] * m[0] + m[2] * m[2]) || 1; c.R.set(m[0] / l, 0, m[2] / l); c.U.set(0, 1, 0); if (b.st === 'die') { b.fall(dt); if (b.st === 'off') return; }
    /* 晚上、烏雲：怪獸自己亮一點，外面多一圈光，才看得清楚 */
    var pp = g.e.pp, tt = pp.tint, lu = clamp(Math.pow(.70 / Math.max(.12, pp.ex * (tt.r * .3 + tt.g * .59 + tt.b * .11) / .888), .5), 1, 1.7), hc = b.hc.value, ic = b.st === 'ice'; b.lu = b.lu === undefined ? lu : b.lu + (lu - b.lu) * Math.min(1, dt * 4); lu = b.lu; b.olc = b.olc || [0, 0, 0, 0]; b.olc[0] = Math.pow(hc.r, .4545); b.olc[1] = Math.pow(hc.g, .4545) * .9 + .08; b.olc[2] = Math.pow(hc.b, .4545) * .9 + .06; b.olc[3] = clamp(.34 + (lu - 1) * .8, .34, .8) + .06 * Math.sin(b.t * 2.2);
    b.o = { x: b.G.position.x + b.dx + (B.cx - K.ax) * s + b.hx * .5, y: b.G.position.y + b.dy + (B.oy - B.cy) * s, z: b.G.position.z, s: s, ox: B.cx, oy: B.cy, rot: (b.rz || 0) - b.hx * .05, sg: sg, A: b.A, Z: b.Z, D: b.D, bx: b.bx, a: 1, f: b.st === 'ice' ? .55 : Math.min(.75, b.ht.value * .6), r: ic ? .8 : 1.22 * lu, g: ic ? 1.15 : 1.18 * lu, b: ic ? 1.6 : 1.24 * lu, h: K.g ? 2 + K.g : 0, ol: b.olc, og: 5, TW: B.W, TH: B.H }; c.add(0, body, b); c.end();
    if (b.st === 'die') return; if (k >= 1 && b.cb) { var f = b.cb; b.cb = null; f(); }
  };
  function body(b) { W.beastDraw(b.p, this, this.a, b.o, b.B); }
  /* ===== 出場 ===== leap 從雲海裡跳上來；stomp 一步一步踩過來；charge 帶著電光衝過來煞住；fly 從天上拍著翅膀飛下來 ➜ 最後都大吼一聲（只有這時候畫面震一下）*/
  Q.K_in = function (k, dt) {
    var b = this, g = b.g, K = b.K, u, h, n; fa(b, ss(0, .25, k)); if (!b.ev && k === 0) b.ev = 0;
    if (K.land === 'leap') { u = clamp(k / .46, 0, 1); b.dx = 9 * (1 - u); b.dy = -11 * (1 - eo(u * 1.4)) + Math.sin(u * Math.PI) * 3.4; b.air = u < 1 ? 1 : 0; b.rz = (1 - u) * -.22; b.lay = u >= 1 ? .55 * (1 - ss(.46, .62, k)) : 0; if (!b.ev && u >= 1) { b.ev = 1; b.thud(0, 2); b.thud(3, 2); g.e.shake(.30); } }
    else if (K.land === 'fly') { u = clamp(k / .58, 0, 1); b.dx = 14 * Math.pow(1 - u, 1.5); b.dy = 9 * Math.pow(1 - u, 1.7) + Math.sin(u * Math.PI) * -.9; b.rz = -.16 * Math.sin(u * Math.PI); b.run = u < .55 ? 1 : b.run * Math.pow(.002, dt); b.fl = u < .9 ? 1 : b.fl * Math.pow(.004, dt); if (!b.ev && u >= .96) { b.ev = 1; b.thud(-.5, 2); b.thud(3.4, 2); g.e.shake(.26); } }
    else if (K.land === 'stomp') { u = clamp(k / .56, 0, 1); n = u * 3; h = Math.min(3, Math.floor(n) + ss(.0, .62, n - Math.floor(n))); b.dx = 10.5 * (1 - h / 3); b.dy = -2.2 * (1 - ss(0, .5, u)) + Math.abs(Math.sin(n * Math.PI)) * .42; b.run = u < 1 ? .34 : b.run * Math.pow(.001, dt); b.ph = n * .5; if (Math.floor(n) > (b.ev || 0)) { b.ev = Math.floor(n); b.thud(-1 + b.dx * .2, 1.6); g.e.shake(.16); } }
    else { u = clamp(k / .50, 0, 1); b.dx = 15 * Math.pow(1 - u, 1.7); b.dy = -3 * (1 - ss(0, .4, u)); b.run = u < .86 ? 1 : b.run * Math.pow(.0005, dt); b.rz = u > .72 && u < 1 ? .05 : 0; if (u < .9 && Math.random() < dt * 30) b.bolts(1, .8); if (!b.ev && u >= .92) { b.ev = 1; b.thud(-1.5, 2); b.thud(3, 1.4); g.e.shake(.26); } }
    b.ro = ss(.60, .68, k) * (1 - ss(.90, 1, k)); if (b.ro > .5 && b.ev < 9) { b.ev = 9; b.wave(3); if (K.land === 'charge') b.bolts(4, 1); }
  };
  /* ===== 攻擊 ===== 畫面不震；打到主角的那一刻叫 b.on() */
  Q.K_at = function (k, dt) {
    var b = this, g = b.g, K = b.K, t = b.tatk || 0; if (K.land === 'fly') return b.K_fire(k, dt); if (!b.a0) { b.a0 = 1; if (K.land !== 'charge') b.at0 = .02; else b.ro = 1; b.ev = 0; } var u = ss(.30, .52, k) * (1 - ss(.64, 1, k)), far = g.e.W / g.e.H < 1 ? 2.2 : 3.4; b.dx = K.land === 'charge' ? (k < .30 ? .8 * ss(0, .28, k) : lerp(.8, -far * 1.1, ss(.30, .50, k)) * (1 - ss(.64, 1, k))) : (k < .30 ? .9 * ss(0, .28, k) * (1 - u) : lerp(.9, -far, ss(.30, .52, k)) * (1 - ss(.62, 1, k)));
    if (K.land === 'leap') b.dy = Math.sin(clamp((k - .28) / .30, 0, 1) * Math.PI) * 1.1; if (K.land === 'charge') { b.run = k > .28 && k < .62 ? 1 : b.run; if (k > .26) b.ro *= Math.pow(.0001, dt); if (k < .6 && Math.random() < dt * 24) b.bolts(1, .7); }
    if (!b.ev && k > .50) { b.ev = 1; if (b.on) { b.on(); b.on = null; } } if (k >= 1) { b.a0 = 0; b.dx = b.dy = 0; }
  };
  /* 飛龍：拍翅膀飛高 ➜ 從嘴巴噴火 ➜ 落回去 */
  var q0 = V(), q1 = V();
  Q.K_fire = function (k, dt) {
    var b = this, g = b.g, e = g.e, a, m, i, u; if (!b.a0) { b.a0 = 1; b.ev = 0; b.at0 = .02; } b.fl += ((k < .74 ? 1 : 0) - b.fl) * Math.min(1, dt * 7); b.dy = 1.5 * ss(0, .34, k) * (1 - ss(.72, 1, k)); b.dx = -1.1 * ss(.1, .4, k) * (1 - ss(.72, 1, k)); if (b.at0 > .38 && k < .72) b.at0 = .38;
    if (k > .40 && k < .76) { if (!b.bm) b.bm = new W.Beam(g, b.K.hc, '#fff2c8'); a = ss(.40, .46, k) * (1 - ss(.68, .76, k)); m = b.pt('hR'); q0.set(m.x, m.y, m.z + .5); u = ss(.40, .50, k); q1.set(lerp(q0.x, g.p.x - .4, u), lerp(q0.y, g.p.y + .8, u), lerp(q0.z, .3, u)); b.bm.set(q0, q1, 1.9 * (1 + .08 * Math.sin(b.t * 60)), a * 1.15); for (i = 0; i < 3; i++) { u = rnd(0, 1); e.p(lerp(q0.x, q1.x, u), lerp(q0.y, q1.y, u) + rnd(-.3, .3), lerp(q0.z, q1.z, u) + .1, rnd(-5, -1), rnd(-1, 2), 0, rnd(.3, .6), rnd(.2, .5), lin(i ? b.K.sc : '#ffe2a0').multiplyScalar(1.6), 4, -1.5, .5); } e.light({ x: g.p.x, y: g.p.y + 1, z: 1.6 }, b.K.sc, 22, 10, .1); } else if (b.bm) b.bm.set(q0, q0, 1, 0);
    if (!b.ev && k > .50) { b.ev = 1; if (b.on) { b.on(); b.on = null; } } if (k >= 1) { b.a0 = 0; b.dx = b.dy = 0; }
  };
  /* 打到主角：爪痕／咬下來／火焰／電光（不蓋字：都在主角身上）*/
  Q.strike = function (p) {
    var b = this, g = b.g, e = g.e, i, y = p.y + 1; if (b.kd === 'wolf') for (i = -1; i < 2; i++) W.fx(e, 'slash', { c: b.K.sc, x: p.x + .1, y: y + i * .34, z: .5, s: 3.0, d: .34, r: .55, a: 1, g0: .5, g1: 1.1, ro: 9 }); else if (b.kd === 'rex') { W.fx(e, 'star', { c: b.K.sc, x: p.x, y: y, z: .5, s: 4.4, d: .36, rv: 1.4, a: 1.1, ro: 9 }); W.fx(e, 'slash', { c: b.K.sc, x: p.x, y: y, z: .6, s: 3.6, d: .3, r: 1.4, a: 1, ro: 9 }); } else if (b.kd === 'dragon') { W.fx(e, 'star', { c: b.K.sc, x: p.x, y: y, z: .5, s: 5.0, d: .42, rv: 1.2, a: 1.2, ro: 9 }); W.fx(e, 'pillar', { c: b.K.sc, x: p.x, y: y + .6, z: .2, s: 5.0, d: .5, a: .8, ro: 9 }); for (i = 0; i < 26; i++) e.p(p.x + rnd(-.5, .5), y + rnd(-.7, .4), .4, rnd(-4, 2), rnd(1, 6), rnd(-1, 1), rnd(.4, .9), rnd(.2, .5), lin(i % 2 ? b.K.sc : '#ffe2a0').multiplyScalar(1.7), 4, -2, .8); } else for (i = 0; i < 3; i++) W.fx(e, 'bolt', { c: b.K.sc, x: p.x + rnd(-.4, 1), y: y + rnd(-.4, .5), z: .3, s: 3.4 - i * .4, d: .28, r: rnd(0, 6), a: 1, ro: 9 });
  };
  /* ===== 打倒：全身發光 ➜ 零件一塊一塊飛開、掉進雲海 ===== */
  Q.die = function () {
    var b = this, g = b.g, e = g.e, c = b.core(), i, uc = b.uc; b.st = 'die'; b.dt = 0; b.bx = {}; b.p.L.forEach(function (p) { var x = p.x + p.r[2] / 2 - b.B.cx, y = b.B.cy - (p.y + p.r[3] / 2); b.bx[p.n] = [0, 0, 0, 1, x * rnd(.7, 1.5) + rnd(-120, 120), y * rnd(.6, 1.2) + rnd(120, 420), rnd(-3.4, 3.4), rnd(0, .2)]; });
    b.ht.value = 1.6; W.fx(e, 'star', { c: uc, x: c.x, y: c.y, z: c.z + 1.6, s: 13, d: .75, rv: .8, a: 1.2, ro: 9 }); W.fx(e, 'star', { c: b.K.sc, x: c.x + 4, y: c.y - .4, z: c.z + 1.6, s: 9, d: .6, rv: -.8, a: 1.0, ro: 9 }); W.fx(e, 'pillar', { c: uc, x: c.x + 1.6, y: c.y + 1.4, z: c.z, s: 13, d: 1.2, a: 1, hold: 1, ro: 9, dt: 1 }); for (i = 0; i < 4; i++) W.fx(e, 'bolt', { c: uc, x: c.x + rnd(-2, 5), y: c.y + rnd(-2, 2), z: c.z + 1, s: rnd(5, 8), d: .5, r: rnd(0, 6), a: 1.1, g0: .6, g1: 1.1, ro: 9 });
    for (i = 0; i < 90; i++) e.p(c.x + rnd(-1.4, 6), c.y + rnd(-2, 2), c.z + rnd(-.5, 1.4), rnd(-11, 11), rnd(-4, 13), rnd(-2, 6), rnd(.8, 1.7), rnd(.18, .55), lin(i % 3 ? b.K.dust : b.K.sc), i % 4 ? 5 : 3, 13, .6); e.light({ x: c.x, y: c.y, z: c.z + 4 }, b.K.sc, 70, 30, .8);
  };
  Q.fall = function (dt) { var b = this, t = b.dt += dt, k, z; b.ht.value = Math.max(0, 1.6 - t * 4); for (k in b.bx) { z = b.bx[k]; if (t < z[7]) continue; z[0] += z[4] * dt; z[1] += z[5] * dt; z[5] -= 900 * dt; z[2] += z[6] * dt; z[3] = 1 - ss(.85 + z[7], 1.4 + z[7], t); } b.pf.position.y -= dt * 2.4; b.pb.position.y -= dt * 1.2; b.pb.scale.multiplyScalar(1 + dt * .9); fa(b, 1 - ss(.1, 1.2, t)); if (t > 1.7) b.kill(); };
  /* 造怪獸：立體的用原來的，平面零件的用這裡的 */
  W.Beast = function (g, k, s) { return W.BK[k] && W.BK[k].pup ? new PB(g, k, s) : new OLD(g, k, s); }; W.Beast.prototype = Q0; W.PBeast = PB;

  /* 進到一個地方就先下載這一關的怪獸 */
  var EN0 = P.enter; P.enter = function (zi) { var g = this, z = W.Z[zi]; (z && z.sta || []).forEach(function (q) { var K = q.bk && W.BK[q.bk]; if (K && K.pup) W.beastC(g.e, K.pup, { ro: 1, dt: 1, bend: 1, id: 'w1' }); }); return EN0.call(g, zi); };
})();
