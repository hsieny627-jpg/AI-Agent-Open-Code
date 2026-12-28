/* vs/a3/me_race.js — 🏍 極速賽車（我就是主角）：自己騎在天空重機上，手指左右滑，自己就壓車過彎；按愈久、放開衝得愈快；排好一句 ➜ 往上劃 ➜ 大招（三種輪流）
   賽道、路牌、名次、超車全部用 m_race.js 的，只把車子換成「主角＋重機」、鏡頭拉近。 */
(function (A3) {
  'use strict';
  var ME = A3.ME, R = A3.MODES.race, W = window.W1; if (!ME || !R || !W.propMesh) return; var T = window.THREE, U = E3.U, C = A3.C, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, io = ME.io, SC = 1.06, FV = 58;
  var LV = [['藍色流星', '#48dcff'], ['紫電', '#c79bff'], ['翠風', '#7dffb4'], ['烈焰', '#ff8a4a'], ['黃金', '#ffd24a'], ['銀河', '#ff8ae0']];
  /* 主角：坐在重機上（跟著重機一起壓車）*/
  function rider(g, s) {
    var f = s.f = new ME.Fig(g, s, s.who || (s.k ? 'b25' : 'b24')), D = new T.Group(); f.d = 1; f.x = f.z = 0; f.base = 'bike'; f.ci = { ta: 0 }; f.fx = LV[0][1]; f.fx2 = '#ffffff'; f.h.swF = 0;
    f.at = function (r, u, w) { var p = s.C ? s.C.G.position : V(); return V(p.x + r, p.y + u, p.z - w); };
    return { x: 0, hx: 0, y: 0, H: { g: D }, P: null, up: function (w) { if (f.rdy && !f.on) { f.on = 1; f.h.swF = 0; f.h.fist = 1; f.stand(0); f.weapon(clamp(s.pow0 || 0, 0, 5)); } if (!f.on) return; f.lk = clamp(-(s.rl || 0) * 40, -22, 22); f.pt = f.act ? 7 : 4 + 9 * clamp((s.sp - 46) / 70, 0, 1); f.tick(w); }, win: function () { f.R.nh = 0; f.R.tw = 1; f.R.tp = V(-.24, 1.92, .06); f.R.tz = V(-.12, 1, .1); f.h.swF = 1; }, lose: function () { } };
  }
  /* 天空重機（老師的圖）*/
  function bike(g, s, dress) {
    var e = g.e, G = new T.Group(), ok = ME.hold(), mw = new T.MeshBasicMaterial({ color: '#ffffff' }), K, fl = [[-.171, .64, .50, .105, .55], [.171, .64, .50, .105, .55], [-.37, .37, .10, .075, .40], [.37, .37, .10, .075, .40]].map(function (a) { var j = C.jet(g, s.col2, s.fd); j.position.set(a[0], a[1], a[2]); j.r0 = a[3]; j.k0 = a[4]; j.a0 = a; G.add(j); return j; });
    W.prop('bikeb', function (p) { var m = W.propMesh(e, p, s.k ? W.PK.gold : W.PK.blue, { em: 1.05 }), h = p.h; m.traverse(function (o) { o.frustumCulled = false; }); G.add(m); h.ex.concat(h.pod).forEach(function (q, i) { if (fl[i]) fl[i].position.set(q[0], q[1], q[2] + .04); }); ok(); });
    G.add(s.f.h.root); K = dress(g, s, G, fl, mw, SC, { ux: 1.15, uz: 2.3, cs: [1.15, 1.25, 2.7], cp: [0, .95, .7], rw: .07 }); K.rx = .46; K.ry = .62; K.rz = .7; K.sx = .22; K.sz = .75; return K;
  }
  function paint(s, c) { var K = s.C, i, u; for (i = 0; i < K.fl.length; i++) K.fl[i].material.uniforms.uC.value.copy(lin(c)); K.rb.forEach(function (r) { r.m.uniforms.uC.value.copy(lin(c)); }); u = K.cm.uniforms.uC; if (u) u.value.copy(lin(c)); u = K.um.uniforms.uC; if (u) u.value.copy(lin(c)); }

  var o = {}, k; for (k in R) o[k] = R[k];
  o.me = 1; o.name = '🏍 極速賽車'; o.act = 'steer'; o.ug = 'up'; o.ugT = '手指<u>往上劃</u>，超級加速！'; o.sec = 30; o.nx = 4.2; o.maxLoad = 30; o.steps = R.steps; o.igo = .42; o.czE = 3.6; o.fxk = .42; o.tnk = .42; o.gw = 1.75; o.gh = 2.3; o.gdim = .42; o.gzW = 16.5; o.jh = .85; o.rpk = .28;
  o.czF = function (a) { return clamp(4.7 / a, 3.5, 5.6); };
  o.mkM = rider; o.mkCar = bike;
  /* 三條車道：離中間不要太遠，自己一直整個人看得到 */
  o.lanes = function (g, s) { var h = g.cz * Math.tan(FV * Math.PI / 360) * g.asp, w = Math.min(2.6, h * .56); return [-w, 0, w]; };
  o.lvl = function (g, f, n, show) { var q = LV[n], s = f.s; f.lv = n; f.fx = q[1]; f.fx2 = '#ffffff'; if (s.C) paint(s, f.fx); if (show) { g.pop(q[0], f.at(1.0, 2.25, 0), { v: f.k, c: '#ffffff', nc: f.fx, m: 1.5, fs: Math.max(24, g.fs * .62) }); ME.spark(g, f.at(0, .8, 0), f.fx, 1); } };
  o.cs = [.46, .35, .42];
  o.stage = function (g, e) { W.INV = W.inv({ ex: 1.02, sat: 1.16, con: 1.07 }); R.stage.call(this, g, e); W.INV = W.inv({ ex: 1.02, sat: 1.16, con: 1.07 }); ME.sun(e, [-.42, .62, .66]); e.pp.bloom = .6; g.F = g.s.map(function (s) { return s.f; }); g.F[0].fo = g.F[1]; g.F[1].fo = g.F[0]; W.fxT();
    /* 左右兩個畫面裡，對手的位置不一樣：骨架要跟著重新算一次，不然看不到人 */
    if (this.one) e.pv1 = 1; var pv = e.preView; e.preView = function (k) { pv.call(e, k); g.F.forEach(function (f) { if (!f.sks) { if (!f.on) return; f.sks = []; f.h.root.traverse(function (z) { if (z.skeleton && f.sks.indexOf(z.skeleton) < 0) f.sks.push(z.skeleton); }); } f.sks.forEach(function (z) { z.frame = -1; }); }); }; };
  o.calm = { s3: '排好一句 ➜ <u>往上劃</u>，超級加速！', busy: function () { return 0; }, full: function (g, s) { ME.full(g, s); }, word: R.calm.word };
  /* 大招：飛越斷橋、光之隧道、彗星衝刺（輪流）*/
  o.ult = function (g, s, f, done) { var m = this, n = (s.done || 1) - 1, e = g.e; f.act = 1; if (n % 3 === 2) { s.ub = 1; s.ut = 'comet'; s.u0 = g.t; s.C.cn.visible = true; for (var i = 0; i < 6; i++) g.after(.1 + i * .2, function () { e.ring(V(s.C.G.position.x, 1.1, -3.4), 1.7, { c: f.fx, m: .4 }).o.layers.set(1 + s.k); }); g.after(1.5, function () { if (s.ut === 'comet' && s.ub) m.endU(g, s); }); } else { s.un = n % 3 + s.k; R.ult.call(m, g, s); } var t0 = g.t, chk = function () { if (s.ub || g.t - t0 < 1.2) { if (g.t - t0 < 4) { g.after(.1, chk, 1); return; } } f.act = 0; if (f.lv < 5) f.weapon(f.lv + 1, 1); done(); }; g.after(.6, chk, 1); };
  o.tick = function (g, dt, w, e) { W.sh.uTm.value = e.t; e.pp.fl = 0; e.pp.ca = 0; e.CV.forEach(function (c) { if (c) c.sh = 0; }); R.tick.call(this, g, dt, w, e); if (W.fxUp) W.fxUp(e, w); g.s.forEach(function (s) { if (s.ub && s.ut === 'comet') { var u = g.t - s.u0; s.rl = TAU * io(clamp((u - .25) / .7, 0, 1)) * (s.k ? -1 : 1); s.py = .5 * Math.sin(clamp(u / 1.4, 0, 1) * Math.PI); s.px *= .9; } else if (s.ub) s.px *= .93; }); };
  o.reset = function (g) { R.reset.call(this, g); g.F.forEach(function (f) { f.act = 0; f.lie = 0; f.R.tw = 0; f.h.swF = 0; f.stand(.1); f.weapon(clamp(f.s.pow0 || 0, 0, 5)); f.s.ul = null; }); };
  A3.def('me_race', o);
  /* 🙋 一人一台：整個畫面都是自己的重機（me.js 的 on1）*/ var p1 = {}; for (k in o) p1[k] = o[k]; p1.one = 1; p1.views = 1; A3.def('me_race_1', p1);
})(A3);
