/* world1/mech.js — 《World One》主角變身成英雄機甲（老師 25）
   裝甲一片一片飛過來組合在主角身上 ➜ 主角會的動作（跑、跳、出招、飛）機甲全部都會：每一片跟著主角的一根骨頭轉，比例照老師的圖。
   P.mech(秒) ＝ 變身（時間到自己變回來）；hero.mecha(1／0)。立體 ＝ h/mecha（world1/_mech.py）。放在 ride2.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, ss = W.ss, eo = U.eo, rnd = U.rnd, D = PI / 180, P = W.Game.prototype, HP = W.Hero.prototype, BIG = W.MBIG = 1.95;
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function NO() {}
  function Q() { return new T.Quaternion(); }
  /* 每一片：[接在哪一片, 跟著主角哪一根骨頭, 下一個關節]；沒有寫骨頭 ＝ 跟著兩片中間（肩甲、裙甲、翅膀）*/
  var JN = { hips: ['', 'hips'], ab: ['hips', 'spine'], torso: ['ab', 'uchest'], core: ['torso'], head: ['torso', 'head'] };
  ['L', 'R'].forEach(function (s) { JN['ua' + s] = ['torso', 'ua' + s, 'la' + s]; JN['la' + s] = ['ua' + s, 'la' + s, 'ha' + s]; JN['ha' + s] = ['la' + s, 'ha' + s]; JN['ul' + s] = ['hips', 'ul' + s, 'll' + s]; JN['ll' + s] = ['ul' + s, 'll' + s, 'ft' + s]; JN['ft' + s] = ['ll' + s, 'ft' + s]; JN['pd' + s] = ['torso']; ['fs', 'bs', 'ss'].forEach(function (k) { JN[k + s] = ['hips']; }); ['wu', 'wd'].forEach(function (k) { JN[k + s] = ['torso']; }); });
  var qw = [], qI = Q(), q1 = Q(), q2 = Q(), v1 = V(), v2 = V(), e1 = new T.Euler();

  W.Mecha = function (h) {
    var me = this; me.h = h; me.on = 0; me.a = 0; me.th = 0; me.wo = 0; me.ok = 0;
    W.prop('mecha', function (p) {
      var G = me.G = W.skinMesh(h.e, p, W.PK.blue, { em: 1.75 }); me.ok = 1; G.visible = false; me.pt = G.pt; me.p0 = {}; me.rot = {}; me.pos = {}; me.F = {}; me.S = p.h.S;
      me.L = p.h.parts.map(function (q, i) { me.p0[q.k] = V(q.p[0], q.p[1], q.p[2]); me.rot[q.k] = Q(); me.pos[q.k] = V(); me.F[q.k] = { d: V(rnd(-1, 1), rnd(-.4, 1), rnd(-1, 1)).normalize(), r: Q().setFromEuler(new T.Euler(rnd(-3, 3), rnd(-3, 3), rnd(-3, 3))), s: rnd(3.4, 6), t: rnd(0, .45) }; return q.k; });
      ['L', 'R'].forEach(function (s) { me.F['wu' + s].t = me.F['wd' + s].t = .58; }); me.F.head.t = .55; me.F.core.t = .62; me.F.torso.t = .10; me.F.hips.t = .05;
      /* 噴射口的火：背上兩個、腳底兩個 */
      me.fl = [-1, 1].map(function (d) { var r = new T.Group(); r.position.set(d * .109, 1.285 - me.p0.torso.y, -.215 - me.p0.torso.z); r.rotation.set(0, PI / 2, 0); var i = new T.Group(); i.rotation.z = -.96; r.add(i); me.pt.torso.add(r); i.rotation.order = 'YXZ'; i.rotation.set(0, PI, .96); return { r: r, i: i, f: W.R2.flame(i, 0, 0, 0, .8, .045, '#2f9dff', '#f0fdff'), g: W.R2.glow(i, '#6fd0ff', .16, -.02, 0, 0) }; }).concat(['L', 'R'].map(function (s) { var r = new T.Group(), k = 'ft' + s; r.position.set(0, .02 - me.p0[k].y, -.06); r.rotation.z = PI / 2; me.pt[k].add(r); return { r: r, i: r, ft: 1, f: W.R2.flame(r, 0, 0, 0, .7, .06, '#2f9dff', '#f0fdff'), g: W.R2.glow(r, '#6fd0ff', .14, -.02, 0, 0) }; }));
      me.hd = {}; ['R', 'L'].forEach(function (s) { var g = new T.Group(); me.pt['ha' + s].add(g); me.hd[s] = g; }); if (me.wait) { me.wait(); me.wait = null; }
    });
  };
  var MP = W.Mecha.prototype;
  /* 量主角站著的時候每一根骨頭在哪裡、朝哪裡 ➜ 機甲的手腳方向要對上 */
  MP.bind = function () {
    var me = this, h = me.h, B = h.rig.c.hd.bones, q = [], x = [], ix = {}; B.forEach(function (b, i) { var a = Q().set(b[5], b[6], b[7], b[8]), p = V(b[2], b[3], b[4]); if (b[1] >= 0) { p.applyQuaternion(q[b[1]]).add(x[b[1]]); a.premultiply(q[b[1]]); } q.push(a); x.push(p); ix[b[0]] = i; if (!qw[i]) qw[i] = Q(); });
    me.rig = h.rig; me.ix = ix; me.B = B; me.ri = {}; me.C = {}; me.x0 = x[0].clone(); me.ky = me.p0.hips.y / x[0].y;
    me.L.forEach(function (k) { var j = JN[k]; if (!j[1]) return; me.ri[k] = q[ix[j[1]]].clone().invert(); me.C[k] = j[2] ? Q().setFromUnitVectors(v1.subVectors(me.p0[j[2]], me.p0[k]).normalize(), v2.subVectors(x[ix[JN[j[2]][1]]], x[ix[j[1]]]).normalize()) : Q(); }); me.C.haL.copy(me.C.laL); me.C.haR.copy(me.C.laR);
    /* 武器拿在機甲的手上 */
    ['R', 'L'].forEach(function (s) { var g = me.hd[s]; g.quaternion.copy(me.C['ha' + s]).invert().multiply(q[ix['ha' + s]]).multiply(q1.setFromAxisAngle(v1.set(1, 0, 0), PI / 2)); g.position.set((s === 'R' ? 1 : -1) * .010, -.078, .0); });
  };
  MP.go = function (on, cb) {
    var me = this, h = me.h; if (!me.ok) { me.wait = on ? function () { me.go(1, cb); } : null; return; } if (on) { if (me.on) return; if (me.rig !== h.rig) me.bind(); if (!me.G.parent) h.root.add(me.G); else if (me.G.parent !== h.root) h.root.add(me.G); me.on = 1; me.a = 0; me.done = 0; me.G.visible = true; me.cb = cb; } else { if (!me.on) return; me.on = 0; me.out = me.a > .5 ? .55 : 0; me.a = 0; me.hero(1); if (!me.out) me.G.visible = false; }
  };
  /* 主角本人看得到嗎（變身以後藏起來，武器換到機甲手上）*/
  MP.hero = function (v) {
    var me = this, h = me.h, r = h.rig, J = h.J; if (!r || me.hv === v && me.hr === r) return; me.hv = v; me.hr = r; if (v) { me.gw = me.aw = 0; if (me.gg) me.gg.visible = false; } r.O.forEach(function (o) { o.visible = !!v; }); r.tl.vis(!!v);
    if (v) { r.B.haR.add(J.sw); J.sw.position.set(-.082, -.030, .012); J.sw.rotation.set(90 * D, 0, 0); if (J.swL) { r.B.haL.add(J.swL); J.swL.position.set(.082, -.030, .012); J.swL.rotation.set(90 * D, 0, 0); } r.B.uchest.add(J.bk); J.bk.position.set(0, .02, -.11); J.bk.quaternion.identity(); }
    else { me.hd.R.add(J.sw); J.sw.position.set(0, 0, 0); J.sw.rotation.set(0, 0, 0); if (J.swL) { me.hd.L.add(J.swL); J.swL.position.set(0, 0, 0); J.swL.rotation.set(0, 0, 0); } me.pt.torso.add(J.bk); J.bk.position.set(0, .10, -.24); }
    h.swOn = -1; if (h.tr) h.tr.cut();
  };
  MP.up = function (dt) {
    var me = this, h = me.h, r = h.rig, G = me.G, L, i, B; if (!me.ok || !r || (!me.on && !me.out)) return; if (me.rig !== r) { me.hv = undefined; me.bind(); }
    L = r.L; B = me.B; for (i = 0; i < L.length; i++) { if (B[i][1] < 0) qw[i].copy(L[i].quaternion); else qw[i].multiplyQuaternions(qw[B[i][1]], L[i].quaternion); }
    var R = me.rot, X = me.pos, p0 = me.p0; me.L.forEach(function (k) { var j = JN[k]; if (j[1]) R[k].copy(qw[me.ix[j[1]]]).multiply(me.ri[k]).multiply(me.C[k]); });
    /* 肩甲跟著手臂轉一半；裙甲：腿往前踢，前面那一片跟著掀起來；翅膀：飛的時候張開 */
    R.core.copy(R.torso); var w = h.w, s = 0, k, air = 0, fly = 0, run = 0, atk = 0; for (k in w) s += w[k]; for (k in w) { var a = w[k] / s; if (k === 'jump' || k === 'fall' || k === 'spin') air += a; if (k === 'glide' || k === 'hang' || k === 'swim') fly += a; if (k === 'run') run += a; if (k === 'dash' || k === 'slash') atk += a; } if (h.mfly) fly = 1;
    me.wo += (clamp(.12 + fly * .88 + air * .55 + atk * .7 + run * .12, 0, 1) - me.wo) * Math.min(1, dt * 7);
    var pos = function () { X.hips.copy(L[0].position).sub(me.x0).multiplyScalar(me.ky).add(p0.hips); me.L.forEach(function (k) { var j = JN[k][0]; if (j) X[k].subVectors(p0[k], p0[j]).applyQuaternion(R[j]).add(X[j]); }); }; if (me.arms && me.wpn) { pos(); me.arms(dt, R, X, pos); }
    ['L', 'R'].forEach(function (s) {
      var g = s === 'L' ? 1 : -1, f; R['pd' + s].copy(R.torso).slerp(R['ua' + s], .46); q1.copy(R.hips).invert().multiply(R['ul' + s]); f = ss(-.10, .16, -2 * q1.x * (q1.w < 0 ? -1 : 1)); R['fs' + s].copy(R.hips).slerp(R['ul' + s], lerp(.08, .92, f)); R['bs' + s].copy(R.hips).slerp(R['ul' + s], lerp(.90, .10, f)); R['ss' + s].copy(R.hips).slerp(R['ul' + s], .38);
      var fp = Math.sin(h.t * (fly > .4 ? 4.2 : 2.2)) * (fly > .4 ? .10 : .03); e1.set(lerp(0, -.10, me.wo) + fp, -g * lerp(.42, 1.36, me.wo), g * lerp(0, -.10, me.wo), 'YXZ'); R['wu' + s].copy(R.torso).multiply(q2.setFromEuler(e1)); e1.set(lerp(0, .12, me.wo) - fp, -g * lerp(.30, .95, me.wo), 0, 'YXZ'); R['wd' + s].copy(R.torso).multiply(q2.setFromEuler(e1));
    });
    pos();
    /* 腳底貼地 */
    var lo = 9, gd = !(air > .4 || fly > .3 || h.st === 'dash' || h.st === 'hurt' || h.air || h.mfly); ['L', 'R'].forEach(function (s) { [[0, .20], [0, -.12]].forEach(function (z) { v1.set(z[0], -p0['ft' + s].y, z[1]).applyQuaternion(R['ft' + s]).add(X['ft' + s]); lo = Math.min(lo, v1.y); }); }); me.gr = (me.gr || 0) + ((gd ? clamp(-lo, -.20, .24) : 0) - (me.gr || 0)) * Math.min(1, dt * 22);
    /* 組合 ➜ 一片一片飛過來；變回來 ➜ 飛散 */
    if (me.on) { me.a = Math.min(1.35, me.a + dt / 1.05); if (me.a >= .92 && me.hv !== 0) { me.hero(0); if (me.wpn === 'gun' && me.gun) me.gun(); } if (me.a >= 1.2 && !me.done) { me.done = 1; if (me.cb) me.cb(); } } else { me.out = Math.max(0, me.out - dt); if (!me.out) { G.visible = false; return; } }
    var b = h.root.scale.y || 1; me.L.forEach(function (k) {
      var o = me.pt[k], f = me.F[k], u = me.on ? clamp((me.a - f.t) / .46, 0, 1) : Math.pow(me.out / .55, 1.4), e = me.on ? 1 - Math.pow(1 - u, 2.6) : u; o.quaternion.copy(R[k]); o.position.copy(X[k]); o.position.y += me.gr; if (u >= 1) { if (!f.in && me.on) { f.in = 1; G.ht.value = Math.max(G.ht.value, .55); v1.copy(o.position).applyMatrix4(h.root.matrixWorld); h.e.sparks(v1, 7, 5, '#9fe6ff', .14 * b); } o.scale.setScalar(1); return; } f.in = 0;
      o.position.addScaledVector(f.d, f.s * (1 - e)); o.quaternion.slerp(f.r, 1 - e); o.scale.setScalar(me.on ? ss(0, .25, u) : .2 + .8 * u); if (me.on && u > .02 && Math.random() < dt * 40) { v1.copy(o.position).applyMatrix4(h.root.matrixWorld); h.e.p(v1.x, v1.y, v1.z, 0, 0, 0, .34, rnd(.12, .30) * b, lin('#7fdcff').multiplyScalar(1.4), 0, 0, 0); }
    });
    G.ht.value *= Math.pow(.02, dt); var ex = Math.max(h.fl || 0, h.rig.ht.value || 0) * .26; if (ex > G.ht.value) G.ht.value = ex; G.em.value = 1.75 + .35 * Math.sin(h.t * 3) + atk * .9;
    /* 火 */
    var tt = clamp(.10 + run * .55 + air * 1.0 + fly * 1.15 + atk * 1.5, 0, 1.7) * (me.on ? ss(.95, 1.15, me.a) : 0); me.th += (tt - me.th) * Math.min(1, dt * 10); me.fl.forEach(function (z) { var k = z.ft ? clamp(me.th - .55, 0, 1.2) * (air + fly > .3 ? 1 : .0) : me.th; z.f.visible = z.g.visible = k > .04; if (!z.ft) z.i.rotation.z = lerp(1.05, .25, clamp(run * .8 + fly + atk, 0, 1)); z.f.material.uniforms.uK.value = k; z.g.material.uniforms.uK.value = Math.min(1.3, .3 + k); });
  };
  HP.mecha = function (on, cb) { var h = this; if (!h.mc) { if (!on) return; h.mc = new W.Mecha(h); } h.mc.go(on, cb); };
  var UP0 = HP.up; HP.up = function (dt, vx, vy) {
    var h = this, m = h.mc, gh; if (m && m.on && m.hv === 0) { gh = h.gho; h.gho = { up: NO, snap: NO, kill: NO }; } UP0.call(h, dt, vx, vy); if (gh) h.gho = gh; if (m) { m.up(dt); if (m.on && m.hv === 0) { if (h.gls && h.gls.g) h.gls.g.visible = false; if (h.wings && h.wings.show) h.wings.show(false); else if (h.wings) h.wings.S.forEach(function (s) { s.r.visible = false; }); m.wh = 1; } else if (m.wh) { m.wh = 0; if (h.wings && h.wings.S) h.wings.S.forEach(function (s) { s.r.visible = true; }); } }
  };
  var WR0 = HP.wear; HP.wear = function (who) { var m = this.mc; if (m && m.hv === 0) { m.hero(1); m.hv = undefined; } WR0.call(this, who); };

  /* ===== 遊戲裡：變身幾秒（跟「變巨人」一樣撞到小怪就打飛、不會受傷）===== */
  P.mech = function (sec, o) {
    var g = this, h = g.hero, p = g.p; o = o || {}; g.gi = g.gin = sec; g.mcb = o.boss ? 1 : 0; if (g.mcn) return; g.mcn = 1; if (!h.mc) h.mc = new W.Mecha(h); h.mc.wpn = g.forceM || W.bag('mcw', ['gun', 'sword', 'gun']); h.big = h.big || 1; g.after(.35, function () { if (g.mcn) g.tw(h, 'big', BIG, .95, U.back); }); if (!g.cur || g.cur.done) g.tw(g.cam, 'D', 13, 1); if (!o.boss) g.tw(g.cam, 'ly', 2.6, 1); g.kick = Math.max(g.kick || 0, .5);
    W.fx(g.e, 'clock', { x: p.x, y: p.y + 1.6, z: -1.9, s: 9, d: 1.6, a: .55, rv: 2.2, ro: 8 }); g.e.ring({ x: p.x, y: p.y + .1, z: 0 }, 4, { c: '#9fe6ff', m: .8 });
    h.mecha(1, function () { if (!g.mcn) return; W.fx(g.e, 'star', { x: g.p.x, y: g.p.y + 2, z: 1, s: 13, d: .55, a: 1, rv: 1.4 }); g.e.ring({ x: g.p.x, y: g.p.y + .1, z: 0 }, 9, { c: '#bfeaff', m: .6 }); g.e.glows({ x: g.p.x, y: g.p.y + 1.8, z: .3 }, 40, 11, '#7fdcff', .4, 1); if (!g.cur || g.cur.done) g.e.shake = Math.max(g.e.shake || 0, .16); });
  };
  var SM0 = P.small; P.small = function () { var g = this; if (g.mcn) { g.mcn = 0; g.hero.mecha(0); g.e.glows({ x: g.p.x, y: g.p.y + 1.4, z: .2 }, 26, 7, '#9fe6ff', .3, .8); } SM0.call(g); };
  var ST0 = P.step; P.step = function (dt) { ST0.call(this, dt); var g = this; if (g.mcn && !(g.gi > 0) && !g.mcK) { g.mcn = 0; g.hero.mecha(0); } };
  W.SUP.mech = ['變身！英雄機甲！', 13, function (g) { g.mech(12.4); }, function (g, s, dt) { var p = g.p; if (p.st !== 'play' || !g.hero.mc || !g.hero.mc.done) return; if (Math.abs(p.vx) > 4 && p.on && Math.random() < dt * 22) g.e.p(p.x - p.dir * rnd(.2, 1), p.y + .1, rnd(-.5, .5), -p.vx * .2, rnd(.6, 2.4), 0, .5, rnd(.2, .5), lin('#cfe9ff'), 2, 0, 1); }, function (g) { if (g.gi > 0) g.small(); }];
  /* 寶箱的「變巨人」：一次巨人、一次機甲，輪流 */
  var GI0 = P.giant; P.giant = function (sec) { if (!this.sp && W.bag('big2', ['mech', 'giant']) === 'mech' && this.hero.rig) { this.mech(sec); this.after(.02, function () { this.wow && this.wow('變身機甲！'); }.bind(this)); return; } GI0.call(this, sec); };
  /* 先下載（遊戲開始 5 秒以後，不跟第一個畫面搶）*/
  var BG0 = P.begin; P.begin = function () { var g = this, r = BG0.apply(g, arguments); setTimeout(function () { W.prop('mecha', NO); }, 5000); return r; };
})();
