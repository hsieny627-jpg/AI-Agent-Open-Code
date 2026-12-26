/* world1/quest.js — 《World One》打怪獸（老師 2026-12-25 訊息 42：「最好玩的地方是打擊怪獸」）
   每一座斷橋都有一隻守橋怪獸：照順序點對一個英文字 ＝ 砍牠一刀、橋長出一節；最後點句點、問號 ＝ 必殺，怪獸碎開、橋完成；點錯 ＝ 牠反擊，扣 1 格血。
   怪獸 ＝ 老師的反派圖做成立體的（_beast.py）：一塊一塊各自一根骨頭，畫兩次（身體、描線）。動作全部用算的。
   🔒 看題目、點字的時候畫面不震、不閃白、不擋字；震動只在出場和必殺。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, ss = W.ss, eo = U.eo, B = W.B, rnd = U.rnd, el = W.el, esc = W.esc, P = W.Game.prototype, HPN = 5;

  /* ===== 立體怪獸：骨架 ===== */
  function skinG(p) {
    if (p.gs) return p.gs; var g = p.gs = new T.BufferGeometry(), a = p.g.attributes, n = a.position.count, si = new Uint8Array(n * 4), sw = new Uint8Array(n * 4), ix = p.g.index.array;
    p.h.parts.forEach(function (q, i) { for (var j = q.o; j < q.o + q.n; j++) { var v = ix[j] * 4; si[v] = i; sw[v] = 255; } });
    ['position', 'normal', 'uv', 'aX'].forEach(function (k) { g.setAttribute(k, a[k]); }); g.setIndex(p.g.index); g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4, true)); return g;
  }
  W.Beast = function (g, k, s) {
    var b = this, K = b.K = Object.assign({}, W.BK[k], (W.BK[k].va || [])[s.va || 0]); if (s.last) { K.n = '魔王 ' + K.n; K.s *= 1.16; } b.g = g; b.s = s; b.ec = { value: K.ec ? V(K.ec[0], K.ec[1], K.ec[2]) : V(0, 0, 0) }; b.t = rnd(0, 9); b.st = 'off'; b.k = 1; b.hx = b.hv = 0; b.sp = 0; b.em = { value: K.em || 1.6 }; b.ht = { value: 0 }; b.hc = { value: lin(K.hc || '#ffffff') }; b.G = new T.Group(); b.N = new T.Group(); b.G.add(b.N); b.G.visible = false; (g.dyn || g.O.G).add(b.G); b.pf = K.puff ? W.puffs(K.puff, { c1: K.pc[0], c2: K.pc[1], ro: 6 }) : null; if (b.pf) b.G.add(b.pf); b.pb = K.back ? W.puffs(K.back, { c1: K.pc[2], c2: K.pc[3], ro: -2 }) : null; if (b.pb) b.G.add(b.pb);
    W.prop(k, function (p) {
      var r = b.r = new T.Group(), P0 = {}, L = [], J = b.J = {}, par = p.h.par, gs = skinG(p); p.h.parts.forEach(function (q) { P0[q.k] = q.p; var c = J[q.k] = new T.Bone(); c.name = q.k; L.push(c); });
      p.h.parts.forEach(function (q) { var k = par[q.k], a = q.p, z = k ? P0[k] : [0, 0, 0], c = J[q.k]; (k ? J[k] : r).add(c); c.position.set(a[0] - z[0], a[1] - z[1], a[2] - z[2]); c.userData.p0 = c.position.clone(); });
      while (L.length % 4) { var d = new T.Bone(); r.add(d); L.push(d); } r.updateMatrixWorld(true); var sk = new T.Skeleton(L);
      [W.propMat(p, W.PK.dark, { em: b.em, ht: b.ht, hc: b.hc, ec: b.ec, side: T.FrontSide, br: K.br || '1.62' }), g.e.q > 1 ? W.propMat(p, W.PK.dark, { ol: 1 }) : null].forEach(function (m) { if (!m) return; var o = new T.SkinnedMesh(gs, m); o.frustumCulled = false; r.add(o); o.bind(sk, new T.Matrix4()); });
      r.scale.setScalar(K.s); b.N.add(r); if (b.wait) { b.wait(); b.wait = null; }
    });
  };
  var Q = W.Beast.prototype;
  Q.go = function (st, sec, cb) { this.st = st; this.k = 0; this.sec = sec; this.cb = cb; this.ev = 0; };
  Q.kill = function () { var b = this; if (b.G.parent) b.G.parent.remove(b.G); b.st = 'off'; b.G.visible = false; };
  /* 胸口在世界的哪裡（刀光、火花打在這裡）*/
  Q.core = function () { var b = this, c = b.K.core; return { x: b.G.position.x + c[0], y: b.G.position.y + c[1], z: b.G.position.z + c[2] }; };
  Q.up = function (dt) {
    var b = this; if (!b.r || b.st === 'off') return; b.t += dt; if (b.k < 1) b.k = Math.min(1, b.k + dt / b.sec); b.hv += (-b.hx * 170 - b.hv * 13) * dt; b.hx += b.hv * dt; b.sp *= Math.pow(.05, dt); b.ht.value *= Math.pow(.0006, dt); b.em.value += (((b.K.em || 1.6) + .35 * Math.sin(b.t * 3)) - b.em.value) * Math.min(1, dt * 5);
    if (b.st === 'die') return b.fall(dt); if (b.st === 'ice') { b.ht.value = 1.15; return; } b.K.pose(b, b.J, dt); if (b.k >= 1 && b.cb) { var f = b.cb; b.cb = null; f(); }
  };
  /* 出場：從雲海裡站起來 ➜ 吼 ➜ 開始出題 */
  Q.enter = function (cb) { var b = this, f = function () { b.G.visible = true; b.go('in', b.K.tin, function () { b.st = 'idle'; if (cb) cb(); }); b.K.pose(b, b.J, 0); }; if (b.r) f(); else b.wait = f; };
  /* 被砍一刀 */
  Q.hit = function (big) {
    var b = this, g = b.g, e = g.e, c = b.core(), i, gc = lin(b.K.dust).multiplyScalar(1); b.hv += big ? 16 : 10; b.ht.value = big ? 1.5 : .95; b.em.value = 5; b.sp = 14;
    W.fx(e, 'star', { c: b.uc, x: c.x, y: c.y, z: c.z + 1.2, s: big ? 9 : 5.4, d: .40, rv: 1.4, a: 1.15, ro: 9 }); W.fx(e, 'slash', { c: b.uc, x: c.x - .3, y: c.y, z: c.z + 1.4, s: big ? 11 : 6.6, d: .32, r: rnd(-.5, .9), fx: Math.random() < .5 ? 1 : -1, a: 1.1, g0: .8, g1: 1.15, ro: 9 });
    for (i = 0; i < (big ? 46 : 20); i++) e.p(c.x + rnd(-.8, .8), c.y + rnd(-.8, .8), c.z + 1, rnd(-7, 4), rnd(-1, 8), rnd(0, 4), rnd(.5, 1.1), rnd(.16, .46), gc, 5, 15, .8); e.sparks({ x: c.x, y: c.y, z: c.z + 1.2 }, big ? 46 : 24, 9, b.K.sc, .34); e.light({ x: c.x, y: c.y, z: c.z + 3 }, b.K.sc, 34, 18, .4);
  };
  /* 反擊：很短（0.6 秒），畫面不震、不蓋字 */
  Q.counter = function (cb) { var b = this; if (b.st !== 'idle') { if (cb) cb(); return; } b.go('atk', b.K.tatk, function () { b.st = 'idle'; }); b.on = cb; };
  /* 打倒 ＝ 裂縫全部發光 ➜ 一塊一塊炸開、掉進雲海 */
  Q.die = function () {
    var b = this, g = b.g, e = g.e, c = b.core(), i, r = b.r; b.st = 'die'; b.dt = 0; b.br = []; r.updateMatrixWorld(true); var iv = r.matrixWorld.clone().invert();
    Object.keys(b.J).forEach(function (k) { var j = b.J[k], m = j.matrixWorld.clone().premultiply(iv); j.userData.m = m; }); Object.keys(b.J).forEach(function (k) { var j = b.J[k]; r.add(j); j.userData.m.decompose(j.position, j.quaternion, j.scale); var x = j.position.x, y = j.position.y - b.K.mid; b.br.push({ j: j, v: [x * rnd(2.2, 4) + rnd(-.8, .8), y * rnd(1.4, 2.4) + rnd(1, 4), rnd(-1, 2.6)], w: [rnd(-5, 5), rnd(-5, 5), rnd(-6, 6)], l: rnd(0, .22) }); });
    b.em.value = 9; b.ht.value = 1.6; W.fx(e, 'star', { c: b.uc, x: c.x, y: c.y, z: c.z + 1.6, s: 13, d: .75, rv: .8, a: 1.2, ro: 9 }); W.fx(e, 'pillar', { c: b.uc, x: c.x, y: c.y + 1.4, z: c.z, s: 12, d: 1.2, a: 1, hold: 1, ro: 9, dt: 1 }); for (i = 0; i < 4; i++) W.fx(e, 'bolt', { c: b.uc, x: c.x + rnd(-2, 2), y: c.y + rnd(-2, 2), z: c.z + 1, s: rnd(5, 8), d: .5, r: rnd(0, 6), a: 1.1, g0: .6, g1: 1.1, ro: 9 });
    for (i = 0; i < 90; i++) e.p(c.x + rnd(-1.4, 1.4), c.y + rnd(-2, 2), c.z + rnd(-.5, 1.4), rnd(-11, 11), rnd(-4, 13), rnd(-2, 6), rnd(.8, 1.7), rnd(.18, .55), lin(i % 3 ? b.K.dust : b.K.sc), i % 4 ? 5 : 3, 13, .6); e.light({ x: c.x, y: c.y, z: c.z + 4 }, b.K.sc, 70, 30, .8);
  };
  Q.fall = function (dt) { var b = this, t = b.dt += dt; b.ht.value = Math.max(0, 1.6 - t * 5); b.em.value = 9 * Math.max(0, 1 - t / 1.1); b.br.forEach(function (q) { var j = q.j; q.v[1] -= 9.5 * dt; j.position.x += q.v[0] * dt; j.position.y += q.v[1] * dt; j.position.z += q.v[2] * dt; j.rotation.x += q.w[0] * dt; j.rotation.y += q.w[1] * dt; j.rotation.z += q.w[2] * dt; j.scale.setScalar(Math.max(.001, 1 - ss(.75 + q.l, 1.35 + q.l, t))); }); if (b.pf) { b.pf.position.y -= dt * 2.4; b.pb.position.y -= dt * 1.2; b.pb.scale.multiplyScalar(1 + dt * .9); b.pb.material.uniforms.uFa.value = b.pf.material.uniforms.uFa.value = 1 - ss(.1, 1.2, t); } if (t > 1.7) b.kill(); };

  /* ===== 每一種怪獸：大小、站哪裡、動作 =====
     關節：x 負 ＝ 手往前抬；右手 z 負、左手 z 正 ＝ 往外張開 */
  function rot(j, x, y, z) { j.rotation.set(x, y || 0, z || 0); }
  W.BK = {
    /* 雷電石巨神：從斷橋的雲海裡站起來，胸口是時鐘 */
    titan: {
      va: [{}, { n: '熔岩石巨神', ec: [1.7, .42, .06], sc: '#ffb347', hc: '#ff6a2a', pc: ['#5a2a24', '#f2c9a8', '#2a0d10', '#a8563c'], st: [1.10, .84, .74] }, { n: '冰霜石巨神', ec: [.30, 1.05, 1.7], sc: '#9fe8ff', hc: '#62c8ff', pc: ['#3a5f8a', '#e6f6ff', '#0d2444', '#6f9fc8'], st: [.80, .94, 1.12] }, { n: '黑曜石巨神', ec: [1.6, .10, .55], sc: '#ff8ac0', hc: '#ff3c8a', pc: ['#3a1f3c', '#e2b9d6', '#14081a', '#7a3f6c'], st: [1.0, .80, .98] }],
      n: '雷電石巨神', s: 2.3, yaw: -.92, tin: 1.75, tatk: .62, em: 1.7, mid: 2.4, core: [-.87, 7.0, .7], dust: '#8d8a92', sc: '#a78bff', hc: '#9a6bff', pc: ['#4a4478', '#d9cdf2', '#17123a', '#7d73b8'],
      puff: [[-2.6, 2.6, 1.6, 2.6, .9], [.2, 2.2, 2.2, 3.0, .95], [2.8, 2.7, 1.4, 2.6, .9], [-1.2, 1.2, 2.6, 3.2, .95], [1.8, 1.0, 2.6, 3.2, .95], [-3.8, 3.4, -.6, 2.2, .7], [3.9, 3.5, -.8, 2.3, .7], [0, 4.0, -1.8, 3.4, .6]],
      back: [[.4, 8.8, -3.4, 4.0, .98], [-2.6, 8.0, -3.8, 3.3, .96], [3.0, 7.9, -3.8, 3.6, .96], [-.4, 6.2, -4.2, 4.6, .98], [-4.4, 5.8, -3.9, 2.7, .86], [4.8, 5.6, -3.9, 3.0, .9], [1.6, 10.6, -3.9, 2.5, .8], [-1.6, 10.2, -4.1, 2.2, .7]],
      at: function (g, s) { var pt = g.e.W / g.e.H < 1; return pt ? [s.gap[0] + 2.4, s.gap[2] - 5.0, -5.4] : [s.gap[0] + 5.0, s.gap[2] - 5.15, -3.8]; },
      pose: function (b, J, dt) {
        var g = b.g, t = b.t, k = b.k, br = Math.sin(t * 1.55), h = b.hx, up = 0, roar = 0, sl = 0, y = 0, tr = 0; b.N.rotation.y = b.K.yaw + Math.sin(t * .5) * .05;
        if (b.st === 'in') { b.pb.material.uniforms.uFa.value = b.pf.material.uniforms.uFa.value = ss(0, .30, k); b.pb.position.y = -3.5 * (1 - ss(0, .45, k)); y = -11.5 * (1 - eo(clamp(k / .48, 0, 1))); up = 1 - ss(.36, .50, k); roar = ss(.52, .64, k) * (1 - ss(.86, 1, k)); if (!b.ev && k > .47) { b.ev = 1; g.e.shake(.30); W.fx(g.e, 'star', { x: g.cur.gap[0] - .2, y: g.cur.gap[2] + .4, z: .6, s: 5, d: .5, a: 1, ro: 9 }); g.rubble(g.cur.gap[0] - .4, g.cur.gap[2], 34, b.K.dust); } if (b.ev === 1 && k > .58) { b.ev = 2; b.bolts(4, 1); b.em.value = 7; } tr = roar * .02 * Math.sin(t * 60); }
        if (b.st === 'atk') { sl = k < .34 ? ss(0, .34, k) : 1; up = 0; }
        var dn = b.st === 'atk' ? ss(.34, .50, k) : 0, rt = b.st === 'atk' ? ss(.58, 1, k) : 0; if (b.st === 'atk' && !b.ev && k > .49) { b.ev = 1; if (b.on) { b.on(); b.on = null; } }
        J.pelvis.position.y = J.pelvis.userData.p0.y + y / b.K.s + br * .012; rot(J.pelvis, -.03 * h, 0, .02 * Math.sin(t * .8));
        rot(J.torso, .10 + .018 * br - .26 * h - .20 * roar + sl * (-.16 + dn * .50) * (1 - rt), -.05 * Math.sin(t * .6) + sl * (-.34 + dn * .74) * (1 - rt), tr); rot(J.head, .02 - .02 * br - .22 * h - .42 * roar + .16 * dn * (1 - rt), .10 * Math.sin(t * .45), tr);
        var ax = -.30 - .03 * br + .22 * h, ax2 = lerp(ax, lerp(-2.75, -1.10, dn), sl * (1 - rt)), fx = -.52 - .10 * Math.max(0, h), fx2 = lerp(fx, lerp(-.95, -.10, dn), sl * (1 - rt));
        rot(J.uaR, lerp(lerp(ax2, -.35, roar), -2.2, up), 0, lerp(-.20 - .10 * sl * (1 - dn), -1.05, roar) + .1 * h); rot(J.faR, lerp(lerp(fx2, -1.05, roar), -.4, up), 0, 0); rot(J.uaL, lerp(lerp(ax, -.35, roar), -2.35, up), 0, lerp(.20, 1.05, roar) - .1 * h); rot(J.faL, lerp(lerp(fx, -1.05, roar), -.4, up), 0, 0); rot(J.haR, -.12, 0, 0); rot(J.haL, -.12, 0, 0);
        rot(J.thL, -.06, 0, .05); rot(J.thR, .05, 0, -.05); J.fa.rotation.y = t * .55 + roar; J.fb.rotation.y = -t * .42; J.fa.position.y = J.fa.userData.p0.y + .035 * Math.sin(t * 1.9) + h * .2; J.fb.position.y = J.fb.userData.p0.y + .035 * Math.cos(t * 1.6) + h * .2; J.clock.rotation.z -= dt * (.18 + b.sp); J.gear.rotation.z += dt * (1.1 + b.sp);
        b.bt = (b.bt || 0) - dt; if (b.bt < 0 && b.st === 'idle') { b.bt = rnd(.7, 1.5); b.bolts(1, .55); }
      }
    }
  };
  /* 身上的閃電（在怪獸後面，不蓋字）*/
  Q.bolts = function (n, a) { var b = this, c = b.core(), i; for (i = 0; i < n; i++) W.fx(b.g.e, 'bolt', { x: c.x + rnd(-2.6, 2.6), y: c.y + rnd(-1.6, 2.2), z: c.z - 1.6, s: rnd(3.6, 6.2), d: rnd(.22, .4), r: rnd(0, 6), a: a, g0: .7, g1: 1.05, ro: 5, dt: 1 }); };
  P.rubble = function (x, y, n, c) { var i, q = lin(c); for (i = 0; i < n; i++) this.e.p(x + rnd(-1, .8), y + .1, rnd(-1.4, 1.4), rnd(-6, 3), rnd(2, 8), rnd(-1, 3), rnd(.6, 1.2), rnd(.16, .44), q, 5, 16, .7); for (i = 0; i < 8; i++) this.e.p(x + rnd(-1.4, .8), y + .2, rnd(-1, 1), rnd(-2, 1), rnd(.4, 1.8), 0, rnd(.7, 1.3), rnd(.9, 1.8), lin('#cfc6d8').multiplyScalar(.8), 2, -.3, 1.6); };

  /* ===== 天色：怪獸出場 ➜ 烏雲、打倒 ➜ 放晴（只改最後一步的顏色，不多畫東西）===== */
  P.storm = function (v, sec) { var g = this, pp = g.e.pp, d = g.day || (g.day = { ex: pp.ex, sat: pp.sat, vig: pp.vig, r: pp.tint.r, g: pp.tint.g, b: pp.tint.b }), st = v && v.length ? v : [.84, .84, 1.10], q = v ? { ex: d.ex * .74, sat: d.sat * .96, vig: .34, r: d.r * st[0], g: d.g * st[1], b: d.b * st[2] } : d; ['ex', 'sat', 'vig'].forEach(function (k) { g.tw(pp, k, q[k], sec || 1); }); ['r', 'g', 'b'].forEach(function (k) { g.tw(pp.tint, k, q[k], sec || 1); }); };

  /* ===== 站：怪獸先出場，再出題 ===== */
  var ST0 = P.station, FU0 = P.full, TK0 = P.take, BD0 = P.bad, EN0 = P.enter, MV0 = P.move, SP0 = P.step;
  P.station = function (s) {
    var g = this; if (!s.bk) return ST0.call(g, s); s.on = 1; g.cur = s; s.q = null; s.i = 0; s.t0 = g.t + 99; g.relaxRun && g.relaxRun(); var b = s.bs = g.bs = new W.Beast(g, s.bk, s), a = b.K.at(g, s); b.G.position.set(a[0], a[1], a[2]); g.p.vx = Math.min(g.p.vx, 3); g.tw(g.cam, 'D', s.D, 1.0); g.tw(g.cam, 'up', s.up || 0, 1.0); g.storm(b.K.st || 1, 1.1); g.tip(''); g.H.nv.classList.remove('on'); g.duel = s.gap[0] - (g.e.W / g.e.H < 1 ? 3.6 : 4.7);
    if (!b.K.pup) W.prop(s.bk, function () { }); var tS = g.t, sn = 0, go = function () { if (g.cur !== s) return; var d = g._ww, on = d && d.parentNode && /^wn/.test(d.className); if (on) sn = 1; if ((on || (/^(mech|cannon|pet)$/.test(s.bw || '') && g.hero.rig && !sn && g.t - tS < 1.5)) && g.t - tS < 3.6) return g.after(.08, go); /* 夥伴、機甲、星砲的英文名字還沒走 ➜ 等它走了才出題，字才不會疊在一起 */ g.duel = 0; ST0.call(g, s); g.boss(b, s.q.t.length); }; b.enter(go);
  };
  /* 點對一個字：砍過去的刀光飛到怪獸身上 */
  P.take = function (q) { var g = this, s = g.cur, b = s && s.bs, x = q.x, y = q.y, n; if (!b || b.st === 'off') return TK0.call(g, q); n = s.i; s.fin = n + 1 >= s.q.t.length; TK0.call(g, q); if (!s.fin) g.wave(x, y, b, function () { b.hit(); g.bossUp(n + 1); }); };
  P.wave = function (x, y, b, f) { var g = this, c = b.core(), t0 = g.t, d = .20, z = c.z + 1.2, o = { x: x, y: y, z: .3, s: 4.6, d: .30, r: .25, fx: 1, a: 1.25, g0: 1, g1: 1.25, ro: 9 }; o.at = function (q) { var k = clamp((g.t - t0) / d, 0, 1); q.x = lerp(x, c.x, k); q.y = lerp(y, c.y, k); q.z = lerp(.3, z, k); if (Math.random() < .7) g.e.p(q.x, q.y + rnd(-.8, .8), q.z, 0, 0, 0, rnd(.25, .45), rnd(.2, .5), lin(g.hero.K.fx).multiplyScalar(1.4), 0, 0, 1); }; W.fx(g.e, 'slash', o); g.after(d, f); };
  /* 最後一個（句點、問號）＝ 必殺：主角飛過去一刀劈開，怪獸碎開、天空放晴，再唸整句 */
  P.full = function (s) {
    var g = this, b = s.bs, p = g.p, c; if (!b || b.st === 'off' || b.st === 'die') return FU0.call(g, s); g.lockT = 2; c = b.core(); var hy = c.y + .3, hx = c.x - 1.6; g.words.slice().forEach(function (q) { g.dropW(q); }); g.words = [];
    /* 有大招（ult.js）➜ 光龍、鳳凰；冰晶鳳凰先把怪獸凍住 .3 秒才碎開 */
    if (g.ult) return g.after(.06, function () {
      p.st = 'play'; p.d = null; g.ult(b, function (k) {
        var ice = k === 'phx'; b.uc = ice ? '#8fe6ff' : '#ffb52e'; var end = function () { b.die(); g.storm(0, .5); g.e.shake(.34); g.bossOff(); g.lockT = 0; g.tw(g.cam, 'up', 0, 1.3); FU0.call(g, s); g.pop('+' + g.pay(20), c.x - 1, c.y + 1.6, 'big'); };
        b.hit(1); g.arc(c.x - .8, c.y, 4.2); g.bossUp(99); if (ice) { b.hc.value = lin('#9fe8ff'); b.ec.value = V(.25, 1.0, 1.6); b.K.dust = '#c9f1ff'; b.K.sc = '#9fe8ff'; b.st = 'ice'; b.ht.value = 1.15; g.e.ring(c, 5, { c: '#bff2ff', m: .5 }); W.fx(g.e, 'star', { x: c.x, y: c.y, z: c.z + 1.8, s: 10, d: .5, a: 1.1, ro: 9 }); g.after(.34, end); } else { b.K.sc = '#ffd257'; g.ts = .22; g.tw(g, 'ts', 1, .5); g.after(.08, end); }
      });
    });
    g.after(.06, function () {
      p.st = 'play'; if (!g.dash(hx, hy, function () { g.lockT = 0; g.hero.cn = 0; b.hit(1); g.arc(c.x - .8, c.y, 4.2); g.bossUp(99); g.ts = .22; g.tw(g, 'ts', 1, .5); g.after(.10, function () { b.die(); g.storm(0, .5); g.e.shake(.34); g.bossOff(); FU0.call(g, s); g.pop('+' + g.pay(20), c.x - 1, c.y + 1.6, 'big'); }); })) { b.die(); g.storm(0, .5); g.bossOff(); FU0.call(g, s); return; }
      p.d.s = .26; p.d.b = [hx, hy - .95]; g.kick = 1.6;
    });
    g.after(1.7, function () { g.tw(g.cam, 'up', 0, 1.3); });
  };
  /* 點錯：怪獸反擊，扣 1 格血 */
  P.bad = function (q) {
    var g = this, s = g.cur, b = s && s.bs; BD0.call(g, q); if (g.demoQ) return; if (g.vk) return; if (!b || b.st !== 'idle') { g.dmg(1); g.wrong(.40); return; } g.lockT = 9;
    b.counter(function () { var p = g.p, c = b.core(), i; if (b.strike) b.strike(p); else for (i = 0; i < 3; i++) W.fx(g.e, 'bolt', { x: lerp(c.x - 1, p.x, (i + 1) / 3), y: lerp(c.y, p.y + 1, (i + 1) / 3), z: .2, s: 4.4 - i * .5, d: .26, r: rnd(0, 6), a: .95, ro: 9 }); g.e.light({ x: p.x, y: p.y + 1, z: 1.4 }, b.K.sc, 26, 12, .3); g.e.sparks({ x: p.x, y: p.y + 1, z: .4 }, 18, 6, b.K.sc, .26); p.hu = .42; g.dmg(1); g.wrong(.26); });
  };

  /* ===== 斷橋前面有一道看不見的牆：打怪獸的時候不會自己跑下去 ===== */
  P.move = function (dt) { var g = this, p = g.p, s = g.cur, x, I = g.in, ol = I.l, or = I.r; if (g.duel && p.st === 'play') { x = g.duel - p.x; I.r = x > .3 ? 1 : 0; I.l = x < -.6 ? 1 : 0; I.jb = 0; I.j = 0; MV0.call(g, dt); I.l = ol; I.r = or; if (!(x > .3) && p.on) { p.dir = 1; g.hero.set(p.lt > 0 ? 'land' : 'idle'); } return; } if (s && s.bk && !s.done && s.gap && p.st === 'play') { x = s.gap[0] - .62; if (p.x > x - .05) { if (p.vx > 0) p.vx = 0; g.in.r0 = g.in.r; g.in.r = 0; if (p.x > x) p.x = Math.max(x, p.x - 5 * dt); MV0.call(g, dt); if (p.x > x) p.x = Math.max(x, p.x); g.in.r = g.in.r0; } else MV0.call(g, dt); if (p.x > x && p.vx > 0) p.vx = 0; } else MV0.call(g, dt); if (p.hu > 0) { p.hu -= dt; if (p.st === 'play') g.hero.set('hurt'); } };

  /* ===== 血 5 格、分數跳出來 ===== */
  var CELL = '<svg viewBox="0 0 40 48"><defs><linearGradient id="w1hp" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#ffd0c4"/><stop offset=".32" stop-color="#ff5a4a"/><stop offset=".70" stop-color="#d0142c"/><stop offset="1" stop-color="#7a0616"/></linearGradient><linearGradient id="w1hg" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff3bd"/><stop offset=".5" stop-color="#e2a83c"/><stop offset="1" stop-color="#8a5410"/></linearGradient></defs><path d="M20 1.5L38 12V36L20 46.5L2 36V12Z" fill="#140a1c" stroke="url(#w1hg)" stroke-width="3" stroke-linejoin="round"/><g class="q"><path d="M20 6L34 14.2V33.8L20 42L6 33.8V14.2Z" fill="url(#w1hp)"/><path d="M20 6L34 14.2L20 22L6 14.2Z" fill="#fff" fill-opacity=".34"/><path d="M20 22V42L6 33.8V14.2Z" fill="#fff" fill-opacity=".12"/></g></svg>';
  var CLK = '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#0d1c4c" stroke="#ffd06a" stroke-width="4"/><path d="M24 12V24L32 29" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CSS = '.w1ui .hp{position:absolute;left:calc(1.2*var(--u));top:calc(14.3*var(--u));display:flex;gap:calc(.4*var(--u));z-index:4}.w1ui .hp i{display:block;width:calc(3.9*var(--u));height:calc(4.7*var(--u));filter:drop-shadow(0 2px 3px rgba(6,10,34,.6))}.w1ui .hp svg{width:100%;height:100%;display:block}.w1ui .hp .q{transition:opacity .25s,transform .25s;transform-origin:50% 50%}.w1ui .hp i.o .q{opacity:0;transform:scale(1.9)}.w1ui .hp i.g{animation:w1hp .5s}@keyframes w1hp{40%{transform:scale(1.6)}}.w1ui .hp.lo i:not(.o){animation:w1lo .7s infinite alternate}@keyframes w1lo{to{filter:drop-shadow(0 0 calc(1.2*var(--u)) #ff4a3c)}}' +
    '.w1ui .tm{position:absolute;left:calc(1.2*var(--u));top:calc(9.2*var(--u));display:flex;align-items:center;gap:calc(.8*var(--u));font-size:calc(3.6*var(--u));line-height:1;color:#fff;text-shadow:0 2px 0 #12204a,0 0 6px #12204a;z-index:4}.w1ui .tm svg{width:calc(4.4*var(--u));height:calc(4.4*var(--u));display:block}.w1ui .tm.hu{color:#ffd23c}' +
    '.w1ui .bb{position:absolute;right:calc(1.4*var(--u));top:calc(11*var(--u));z-index:4;text-align:right;transition:opacity .4s;pointer-events:none}.w1ui .bb.off{opacity:0}.w1ui .bb b{display:block;font-size:calc(3.5*var(--u));line-height:1.2;color:#fff;letter-spacing:.06em;text-shadow:0 0 calc(1.4*var(--u)) #6a3cff,0 2px 0 #1a0f3c,0 0 5px #1a0f3c}.w1ui .bb div{display:flex;justify-content:flex-end;gap:calc(.35*var(--u));margin-top:calc(.4*var(--u))}.w1ui .bb u{display:block;width:calc(3.2*var(--u));height:calc(2.1*var(--u));transform:skewX(-22deg);background:linear-gradient(180deg,#efe2ff,#a06bff 45%,#5a22d0);border:2px solid #ffe2a0;box-shadow:0 0 calc(.9*var(--u)) rgba(150,100,255,.9);transition:.2s}.w1ui .bb u.o{background:rgba(16,8,34,.7);box-shadow:none;border-color:rgba(255,226,160,.45)}' +
    '.w1ui .pp{position:absolute;left:0;top:0;z-index:9;pointer-events:none;font-size:calc(5*var(--u));line-height:1;color:#ffe13a;text-shadow:0 0 calc(.5*var(--u)) #3a1a00,0 .05em 0 #a35a08,0 .09em 0 #4a2a05;animation:w1pp .95s cubic-bezier(.2,.8,.3,1) both;white-space:nowrap}.w1ui .pp.big{font-size:calc(8*var(--u))}@keyframes w1pp{0%{opacity:0;margin-top:0;transform:scale(.4)}18%{opacity:1;transform:scale(1.15)}30%{transform:scale(1)}75%{opacity:1}100%{opacity:0;margin-top:calc(-7*var(--u))}}';
  W.CLK = CLK; W.HPN = HPN;
  function css() { if (document.getElementById('w1q')) return; var s = document.createElement('style'); s.id = 'w1q'; s.textContent = CSS; document.head.appendChild(s); }
  P.hpUI = function () { var g = this, d = g.H.hp, i, h = ''; css(); if (!d) { for (i = 0; i < HPN; i++) h += '<i>' + CELL + '</i>'; d = g.H.hp = el(g.ui, 'hp', h); } [].forEach.call(d.children, function (c, i) { var o = i >= g.hp; if (!o && c.classList.contains('o')) { c.classList.remove('g'); void c.getBoundingClientRect(); c.classList.add('g'); } c.classList.toggle('o', o); }); d.classList.toggle('lo', g.hp === 1); };
  P.dmg = function (n) { var g = this; if (g.hp === undefined || g.p.st === 'show' || g.vk || g.gi > 0) return; if (g.shd && g.shield) { g.shield(0); return; } g.hp = Math.max(0, g.hp - n); g.hpUI(); g.nova.face('wow'); if (!g.hp && g.onZero) g.onZero(); };
  P.heal = function (n) { var g = this; if (g.hp >= HPN) return 0; g.hp = Math.min(HPN, g.hp + n); g.hpUI(); return 1; };
  P.pay = function (n) { this.gain(n); return n; };
  P.pop = function (t, x, y, c) { var g = this, s = g.e.scr(W.bend(V(x, y, 0)), 0), m = /^([^＋+]*?)(?: ?([+＋]\d+))?$/.exec(t), q = m && W.TTC[m[1]], d = el(g.ui, 'pp ' + (c || ''), q ? W.TT(q[0] + (m[2] ? ' ' + m[2].replace('＋', '+') : ''), { c: q[1], zh: (W.TTD[q[0]] || []).concat(['']), h: 2.8, z: 2.2 }) : t), w = d.offsetWidth; d.style.left = clamp(s.x - w / 2, 8, g.ui.clientWidth - w - 8) + 'px'; d.style.top = Math.max(g.topY || 90, s.y - 30) + 'px'; setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 960); };
  P.boss = function (b, n) { var g = this, d = g.H.bb, i, h = ''; if (d) d.parentNode.removeChild(d); for (i = 0; i < n; i++) h += '<u></u>'; g.H.bb = el(g.ui, 'bb', '<b>' + b.K.n + '</b><div>' + h + '</div>'); };
  P.bossUp = function (n) { var d = this.H.bb; if (d) [].forEach.call(d.lastChild.children, function (u, i, L) { u.classList.toggle('o', i < n); }); };
  P.bossOff = function () { var g = this, d = g.H.bb; if (!d) return; g.H.bb = null; d.classList.add('off'); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 500); };
  P.enter = function (zi) { var g = this; if (g.bs) { g.bs.kill(); g.bs = null; } g.bossOff(); if (g.day) { var d = g.day, pp = g.e.pp; pp.ex = d.ex; pp.sat = d.sat; pp.vig = d.vig; pp.tint.setRGB(d.r, d.g, d.b); g.day = null; } g.cam.up = 0; (W.Z[zi].sta || []).forEach(function (q) { if (q.bk && !W.BK[q.bk].pup) W.prop(q.bk, function () { }); }); g.hp = HPN; g.hpUI(); g.H.hp.style.display = g._menu || g._how ? 'none' : ''; EN0.call(g, zi); };
  /* 怪獸的名字和血條在右上角。直放的小平板遇到長句子，句子格子會蓋到名字 ➜ 名字往下移到句子格子的下面（換句子、轉平板都會重算；平常不讀畫面，不會變慢）*/
  function bbFit(g) { var d = g.H.bb, q = g.H.sq, x, k; if (g._bbD === d && g._bbQ === q && g._bbW === g.e.W && g._bbH === g.e.H) return; g._bbD = d; g._bbQ = q; g._bbW = g.e.W; g._bbH = g.e.H; d.style.top = ''; if (!q) return; x = g.ui.clientWidth / 2 + q.offsetWidth / 2; k = q.offsetTop + q.offsetHeight; if (d.offsetLeft < x + 6 && d.offsetTop < k + 4) d.style.top = k + 6 + 'px'; }
  P.bbFit = function () { if (this.H.bb) bbFit(this); };
  P.step = function (dt) { var g = this; if (g.bs) g.bs.up(Math.min(dt, .05) * (g.stop > 0 ? .06 : 1) * g.ts); SP0.call(g, dt); if (g.H.bb) bbFit(g); };
})();
