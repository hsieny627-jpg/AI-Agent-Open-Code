/* world1/gun.js — 老師 28：光槍（英雄機甲拿）、星砲（從地上升起來，跟石巨神對決）
   機甲的武器抽籤（光槍／手上那一把）；打石巨神每一次不一樣：一個人打、變身機甲、星砲（抽籤 bw）
   立體 ＝ h/rifle、h/cannon（world1/_gun.py）。放在 mech.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, ss = W.ss, eo = U.eo, rnd = U.rnd, P = W.Game.prototype, MP = W.Mecha.prototype;
  function NO() {}
  function hot(c, k) { return lin(c).multiplyScalar(k); }

  /* ===== 一道光（從哪裡到哪裡、多粗）===== */
  var q0 = V(), q1 = V(), q2 = V(), q3 = V(), M4 = new T.Matrix4();
  W.Beam = function (g, c1, c2) {
    var b = this; b.g = g; b.m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c1 || '#3fb4ff'), c2: lin(c2 || '#ffffff'), uA: 0, uL: 1 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1,c2;uniform float uA,uL;', f: 'float y=abs(vUv.y-.5)*2.,x=vUv.x*uL;float n=texture2D(uN,vec2(x*.10-uTm*3.4,vUv.y*.8)).r,n2=texture2D(uN,vec2(x*.26-uTm*6.2,vUv.y*1.9+.3)).r;float co=smoothstep(.40+.14*n,.06,y),mi=smoothstep(.80,.16,y)*(.45+.95*n2),ha=pow(max(0.,1.-y),2.)*.5;float en=smoothstep(0.,.22,x)*smoothstep(0.,.35,uL-x);vec3 c=c2*co*1.55+c1*(mi*1.25+ha);gl_FragColor=vec4(c*uA*en,clamp(co+mi*.75,0.,1.)*uA*en*.9);' }));
    b.o = new T.Mesh(new T.PlaneGeometry(1, 1), b.m); b.o.frustumCulled = false; b.o.renderOrder = 13; b.o.visible = false; b.o.matrixAutoUpdate = false; g.e.S.add(b.o);
  };
  W.Beam.prototype.set = function (a, b, w, A) { var o = this.o, L; if (!(A > .01)) { o.visible = false; return; } q1.subVectors(b, a); L = q1.length() || .01; q1.multiplyScalar(1 / L); q0.addVectors(a, b).multiplyScalar(.5); q3.copy(this.g.e.cam[0].position).sub(q0); q3.addScaledVector(q1, -q3.dot(q1)).normalize(); q2.crossVectors(q3, q1); M4.makeBasis(q1, q2, q3); o.matrix.copy(M4).scale(q0.set(L, w, 1)); q0.addVectors(a, b).multiplyScalar(.5); o.matrix.setPosition(q0); o.matrixWorldNeedsUpdate = true; o.visible = true; this.m.uniforms.uA.value = A; this.m.uniforms.uL.value = L; };
  /* 光往中間集中（大招以前）*/
  function gather(e, p, r, n, c) { for (var i = 0; i < n; i++) { var a = rnd(0, TAU), b = rnd(-1, 1), k = Math.sqrt(1 - b * b), x = Math.cos(a) * k * r, y = Math.sin(a) * k * r, z = b * r, s = 1 / .32; e.p(p.x + x, p.y + y, p.z + z, -x * s, -y * s, -z * s, .30, rnd(.14, .40), hot(c, 1.5), 0, 0, 0); } }

  /* ===== 機甲的光槍 =====
     兩隻手拿著（平常斜斜拿在胸前），瞄準的時候舉起來 */
  MP.gun = function () { var me = this; if (me.gg || !me.ok) return; me.gg = new T.Group(); me.pt.haR.add(me.gg); me.gg.matrixAutoUpdate = true; M4.makeBasis(V(0, -1, 0), V(0, 0, 1), V(-1, 0, 0)); me.gg.quaternion.setFromRotationMatrix(M4); me.gg.position.set(0, -.085, .0); me.gg.visible = false; me.gb = me.gg.quaternion.clone(); W.prop('rifle', function (p) { me.gm = W.propMesh(me.h.e, p, W.PK.blue, { em: 1.9 }); me.gh = p.h; me.gg.add(me.gm); }); };
  var cr = V(), up = V(), D = V(), H = V(), tL = V(), El = V(), dr = V(), pl = V(), vA = V(), vB = V(), gq = new T.Quaternion();
  function ik(S, F, l1, l2, pole, E) { dr.subVectors(F, S); var d = Math.min(dr.length(), l1 + l2 - .002), a, h; dr.normalize(); a = (l1 * l1 - l2 * l2 + d * d) / (2 * d); h = Math.sqrt(Math.max(0, l1 * l1 - a * a)); pl.copy(pole).addScaledVector(dr, -pole.dot(dr)).normalize(); return E.copy(S).addScaledVector(dr, a).addScaledVector(pl, h); }
  /* 手臂擺成拿槍的樣子（mech.js 每一格會叫）*/
  MP.arms = function (dt, R, X, re) {
    var me = this, h = me.h, p0 = me.p0, k; me.aw = me.aw || 0; me.hot = Math.max(0, (me.hot || 0) - dt); me.aw += ((me.hot > 0 ? 1 : 0) - me.aw) * Math.min(1, dt * (me.hot > 0 ? 20 : 7)); me.gw = me.gw || 0; k = me.wpn === 'gun' && me.hv === 0 && !(h.mfly === 2 && !(me.hot > 0)) ? 1 : 0; me.gw += (k - me.gw) * Math.min(1, dt * (me.hot > 0 ? 26 : 9)); me.hd.R.visible = me.hd.L.visible = me.wpn !== 'gun'; if (me.wpn === 'gun' && me.hv === 0 && h.tr) h.tr.cut(); if (me.gg) me.gg.visible = me.gw > .3; if (me.gw < .02 || !me.gg) return; me.rc = (me.rc || 0) * Math.pow(.0008, dt);
    /* 平常：槍口朝左下方；瞄準：槍口朝字 */
    var s = Math.sin(h.t * 2.2) * .02; D.set(.66, -.30 + s, .70).normalize(); H.set(-.19, 1.13, .25); H.sub(vA.set(0, 1.2743, 0)).applyQuaternion(R.torso).add(X.torso);
    D.applyQuaternion(R.torso); if (me.aim) { tL.copy(me.aim); h.root.worldToLocal(tL); vA.subVectors(tL, X.uaR).normalize(); D.lerp(vA, me.aw).normalize(); vB.copy(X.uaR).addScaledVector(vA, .36); vB.y -= .13; H.lerp(vB, me.aw); } D.y += .16 * me.rc; D.normalize(); H.addScaledVector(D, -.12 * me.rc);
    /* 手的方向：槍口 ＝ 手的 −y、槍的上面 ＝ 手的 +z */
    up.set(0, 1, 0).addScaledVector(D, -D.y).normalize(); vA.copy(D).negate(); cr.crossVectors(vA, up); M4.makeBasis(cr, vA, up); gq.setFromRotationMatrix(M4); k = me.gw; R.haR.slerp(gq, k);
    var l1 = me.l1 = me.l1 || p0.laR.distanceTo(p0.uaR), l2 = me.l2 = me.l2 || p0.haR.distanceTo(p0.laR); ik(X.uaR, H, l1, l2, vB.set(-.55, -1, -.25), El); arm('R', El, H);
    /* 左手扶著槍的前面 */
    vA.set(me.gh ? me.gh.fg[0] : .58, (me.gh ? me.gh.fg[1] : .04) - .05, 0).applyQuaternion(me.gb).add(me.gg.position).applyQuaternion(R.haR).add(H); H.copy(vA); ik(X.uaL, H, l1, l2, vB.set(.7, -1, -.1), El); arm('L', El, H); q0.subVectors(H, X.uaL); gq.copy(R.laL); R.haL.slerp(gq, k); re();
    function arm(z, E, F) { vA.subVectors(p0['la' + z], p0['ua' + z]).normalize(); q0.subVectors(E, X['ua' + z]).normalize(); gq.setFromUnitVectors(vA, q0); R['ua' + z].slerp(gq, k); vA.subVectors(p0['ha' + z], p0['la' + z]).normalize(); q0.subVectors(F, E).normalize(); gq.setFromUnitVectors(vA, q0); R['la' + z].slerp(gq, k); }
  };
  /* 槍口在世界的哪裡 */
  MP.muz = function (o) { var me = this; o = o || V(); me.gg.updateWorldMatrix(true, false); return o.set(me.gh ? me.gh.mz[0] : 1.04, .172, 0).applyMatrix4(me.gg.matrixWorld); };
  W.gunOn = gunOn; function gunOn(g) { var m = g.hero.mc; return (g.mcn || (g.rd && g.rd.k === 'mech')) && m && m.on && m.hv === 0 && m.wpn === 'gun' && m.gg && m.gm ? m : null; }

  /* 點字、點小怪 ＝ 舉槍 ➜ 一道光打過去 */
  var DS0 = P.dash; P.dash = function (tx, ty, f) {
    var g = this, p = g.p, h = g.hero, m = gunOn(g); if (!m || g.vk || (g.sky && (g.rd.k !== 'mech' || g.sky.dash))) return DS0.call(g, tx, ty, f); if (p.st !== 'play' && p.st !== 'dash') return false;
    if (Math.abs(tx - p.x) > .5) p.dir = tx >= p.x ? 1 : -1; p.st = 'dash'; p.d = { gun: 1, a: [p.x, p.y], b: [p.x, p.y], t: 0, dr: m.aw > .7 ? .05 : .15, s: .09, f: f, c: [tx, ty] }; p.vx = 0; p.sl = 0; h.pit = 0; h.bk = 0; h.set(g.sky ? 'swim' : 'idle'); m.aim = V(tx, ty, .2); m.hot = 1.5; return true;
  };
  var DU0 = P.dashUp; P.dashUp = function (dt) {
    var g = this, p = g.p, d = p.d, h = g.hero, m, k, a, i; if (!d || !d.gun) return DU0.call(g, dt); m = h.mc; d.t += dt; p.vx = 0; p.vy = 0; h.set(g.sky ? 'swim' : 'idle'); if (!p.on && !g.sky) p.y += dt * .6; if (m) { m.hot = 1.5; m.aw = Math.max(m.aw || 0, clamp(d.t / d.dr, 0, 1)); }
    if (d.t < d.dr) return; a = m && m.gg ? m.muz() : V(p.x, p.y + 2.2, .3); if (!d.go) { d.go = 1; if (m) { m.rc = 1; m.G.ht.value = Math.max(m.G.ht.value, .22); } g.gbm = g.gbm || new W.Beam(g); W.fx(g.e, 'star', { x: a.x, y: a.y, z: a.z + .1, s: 4.2, d: .20, a: 1.15, rv: 3, c: '#8fe9ff' }); g.e.ring(a, 1.5, { c: '#bff2ff', m: .22 }); g.e.light({ x: a.x, y: a.y, z: a.z + 1 }, '#6fd8ff', 22, 10, .2); }
    k = clamp((d.t - d.dr) / d.s, 0, 1); q3.set(d.c[0], d.c[1], .2); vA.copy(a).lerp(q3, Math.min(1, k * 1.7)); g.gbm.set(a, vA, .62, 1.1); g.bmT = .16; g.bmA = a.clone(); g.bmB = V(d.c[0], d.c[1], .2); for (i = 0; i < 3; i++) g.e.p(lerp(a.x, vA.x, Math.random()), lerp(a.y, vA.y, Math.random()), .3, rnd(-1.5, 1.5), rnd(-1.5, 1.5), 0, rnd(.2, .45), rnd(.10, .28), hot('#8fe9ff', 1.4), i ? 0 : 3, 0, 1);
    if (k >= 1) { var f = d.f; p.st = 'play'; p.d = null; p.sl = 0; p.slm = .4; p.vx = 0; p.vy = p.on ? 0 : 2; p.aj = 1; p.jh = 0; h.cn++; g.stop = .045; W.fx(g.e, 'star', { x: d.c[0], y: d.c[1], z: .3, s: 5.4, d: .36, a: 1.15, rv: 2, c: '#9fe9ff' }); W.fx(g.e, 'star', { x: d.c[0], y: d.c[1], z: .35, s: 3.0, d: .42, r: .8, rv: -2, a: 1.1, c: '#ffe6a0' }); g.e.ring({ x: d.c[0], y: d.c[1], z: .2 }, 2.6, { c: '#bff2ff', m: .34 }); g.e.sparks({ x: d.c[0], y: d.c[1], z: .3 }, 16, 8, '#bff2ff', .24); if (f) f(); }
  };

  /* ===== 星砲：從地上升起來，砲口跟著目標轉 ===== */
  W.Cannon = function (g) { var c = this; c.g = g; c.G = new T.Group(); c.G.visible = false; g.e.S.add(c.G); c.on = 0; c.k = 0; c.rc = 0; c.yw = 0; c.pt = .1; c.T = V(6, 5, -3); c.L = V(); W.prop('cannon', function (p) { var m = c.m = W.propMesh(g.e, p, W.PK.blue, { em: 1.7 }); c.h = p.h; c.G.add(m); c.gun = m.pt.gun; c.em = m.em || null; }); };
  var CP = W.Cannon.prototype;
  CP.show = function (x, y, z, s) { var c = this, e = c.g.e; c.x = x; c.y = y; c.z = z; c.s = s || 1; c.on = 1; c.k = 0; c.rc = 0; c.G.visible = true; c.G.position.set(x, y - 4, z); W.fx(e, 'pillar', { x: x, y: y + 2.4, z: z - .4, s: 7, d: 1.1, a: .9, hold: 1, ro: 5, c: '#58c8ff' }); W.mc && W.mc(c.g, 1, { x: x, y: y + .12, z: z, s: 2.3 * c.s, d: 1.5, lay: 1, a: 1.1 }); };
  CP.hide = function () { this.on = 0; };
  CP.muz = function (o) { var c = this; o = o || V(); if (!c.gun) return o.set(c.x + 2, c.y + 1.6, c.z); c.gun.updateWorldMatrix(true, false); var m = c.h.mz, q = c.h.pv; return o.set(m[0] - q[0], m[1] - q[1], 0).applyMatrix4(c.gun.matrixWorld); };
  CP.up = function (dt) {
    var c = this, k, e = c.g.e, dx, dy, dz; if (!c.G.visible) return; c.k += (c.on ? 1 : -1) * dt / .8; c.k = clamp(c.k, 0, 1); if (!c.on && c.k <= 0) { c.G.visible = false; return; } k = c.on ? U.back ? U.back(c.k) : eo(c.k) : c.k; c.G.position.set(c.x, c.y - 4 * (1 - k), c.z); c.G.scale.setScalar(c.s); if (c.k < 1 && Math.random() < dt * 60) e.p(c.x + rnd(-1.4, 1.4), c.y + .1, c.z + rnd(0, 1.2), rnd(-2, 2), rnd(.6, 2.6), rnd(0, 1), rnd(.5, 1), rnd(.4, .9), hot('#cfe6f4', .9), 2, -.3, 1.4);
    c.rc *= Math.pow(.003, dt); if (!c.gun) return; dx = c.T.x - c.x; dy = c.T.y - (c.y + 1.45 * c.s); dz = c.T.z - c.z; var yw = -Math.atan2(dz, dx), pt = Math.atan2(dy, Math.sqrt(dx * dx + dz * dz)); c.yw += (yw - c.yw) * Math.min(1, dt * 6); c.pt += (clamp(pt, -.1, .75) - c.pt) * Math.min(1, dt * 6); c.G.rotation.y = c.yw; c.gun.rotation.z = c.pt + c.rc * .10; var q = c.h.pv; c.gun.position.set(q[0] - Math.cos(c.pt) * c.rc * .34, q[1] - Math.sin(c.pt) * c.rc * .34, 0);
  };
  /* 打一砲（big ＝ 最後一砲）*/
  CP.fire = function (w, sec, big) { var c = this, g = c.g, e = g.e, a = c.muz(); c.rc = big ? 1.5 : 1; g.cbm = g.cbm || new W.Beam(g, '#3a9cff', '#ffffff'); g.cbF = { t: 0, d: sec, w: w }; W.fx(e, 'star', { x: a.x, y: a.y, z: a.z + .3, s: big ? 11 : 5.4, d: big ? .55 : .26, a: 1.15, rv: 2, c: '#8fe2ff' }); e.ring(a, big ? 5 : 2.6, { c: '#bff2ff', m: big ? .5 : .3 }); e.light({ x: a.x, y: a.y, z: a.z + 2 }, '#6fd0ff', big ? 60 : 30, 16, big ? .7 : .25); };

  /* ===== 打石巨神：每一次不一樣 ===== */
  var ST0 = P.station; P.station = function (s) {
    var g = this, k; if (!s.bk || g.demoQ) return ST0.call(g, s); k = g.forceB || W.bag('bw', ['mech', 'pet', 'cannon', 'solo'], function (x) { return x === 'solo' || !W.RK || W.RK.can(g, x); }); s.bw = k; ST0.call(g, s); if (!g.hero.rig) return;
    if (k === 'mech') g.after(1.05, function () { if (g.cur === s && !s.done && !g.vk && g.hp > 0) { g.mech(200, { boss: 1 }); g.wow('變身！英雄機甲！'); } });
    if (k === 'cannon') g.after(.95, function () { if (g.cur !== s || s.done || g.vk) return; var c = g.cnn = g.cnn || new W.Cannon(g), tall = g.e.W / g.e.H < 1, x = s.gap[0] - (tall ? 2.5 : 3.1), b = s.bs; s.cn = c; c.show(x, g.O.top(x), -1.75, tall ? .84 : 1); if (b) { var q = b.core(); c.T.set(q.x, q.y, q.z); } g.wow('星砲 出動！'); });
  };
  /* 星砲：點對一個字 ➜ 字的光飛進砲裡 ➜ 發射 */
  var WV0 = P.wave; P.wave = function (x, y, b, f) {
    var g = this, s = g.cur, c = s && s.cn, m, t0, q; if (!c || !c.m || !c.on) return WV0.call(g, x, y, b, f); m = c.muz(); t0 = g.t; q = b.core(); c.T.set(q.x, q.y, q.z); g.fly1.push(function () { var k = clamp((g.t - t0) / .20, 0, 1), i; m = c.muz(m); for (i = 0; i < 3; i++) g.e.p(lerp(x, m.x, k) + rnd(-.1, .1), lerp(y, m.y, k) + Math.sin(k * PI) * .7 + rnd(-.1, .1), lerp(.3, m.z, k), 0, 0, 0, rnd(.2, .4), rnd(.3, .62), hot(i ? '#8fe2ff' : '#fff0b8', 1.5), i ? 0 : 3, 0, 1); return k < 1; });
    g.after(.21, function () { c.fire(1.25, .22); }); g.after(.27, f);
  };
  /* 最後一擊：星砲（光槍）集中全部的光 ➜ 一大道光 */
  var UL0 = P.ult; P.ult = function (b, f) {
    var g = this, p = g.p, e = g.e, h = g.hero, s = g.cur, c = s && s.cn && s.cn.on && s.cn.m ? s.cn : null, m = c ? null : gunOn(g); if (g.forceU || (!c && !m)) return UL0.call(g, b, f);
    var co = b.core(), B0 = V(co.x, co.y, co.z + .6), x0 = p.x, y0 = p.y, t = 0, hit = 0, D0 = g.cam.D, yw = g.cam.yaw, HT = 1.18, by = s.gap ? s.gap[2] : p.y, x1 = c ? c.x - .55 * c.s : x0 - .4, y1 = c ? c.y + 2.02 * c.s : y0 + 1.5, A = V(), z1 = c ? c.z : 0;
    p.st = 'mode'; p.on = 0; p.vx = p.vy = 0; p.dir = 1; h.pit = 0; h.fl = 0; h.sq = 0; h.ckOn = 0; g.tw(g.cam, 'D', D0 * 1.10, .6); g.tw(g.cam, 'yaw', yw + .12, .9); g.wow(c ? '星砲，全力發射！' : '光槍，全力發射！'); if (c) c.T.copy(B0);
    g.mode = function (dt) {
      t += dt; var k = eo(clamp(t / .38, 0, 1)), i; if (c) { p.x = lerp(x0, x1, k); p.y = lerp(y0, y1, k) + Math.sin(k * PI) * 1.1; p.z = lerp(0, z1, k); h.set(t < .36 ? 'jump' : 'idle'); } else { p.x = lerp(x0, x1, k); p.y = lerp(y0, y1, k) + Math.sin(t * 3) * .06; h.set('hang'); m.aim = B0; m.hot = 1; h.mfly = 1; }
      if (c) c.muz(A); else m.muz(A); if (t < HT) { gather(e, A, 1.4 + 1.5 * Math.random(), t > .3 ? 5 : 2, Math.random() < .3 ? '#fff0b8' : '#7fd8ff'); if (!g._ug && t > .30) { g._ug = 1; W.fx(e, 'clock', { x: A.x, y: A.y, z: A.z + .1, s: 4.2, d: HT - .30, a: 1, rv: 5, ro: 12, c: '#8fe2ff', hold: 1 }); } }
      else if (!hit) { hit = 1; g._ug = 0; if (c) c.fire(3.4, 1.05, 1); else { m.rc = 1.6; g.gbm = g.gbm || new W.Beam(g); g.gbF = { t: 0, d: 1.05, w: 2.7, m: m }; W.fx(e, 'star', { x: A.x, y: A.y, z: A.z + .3, s: 10, d: .5, a: 1.15, rv: 2, c: '#8fe2ff' }); } g.ubT = B0; g.kick = 1; }
      if (hit && t > HT + .16) { g.mode = null; f(c ? 'cannon' : 'gun'); g.after(.55, function () { if (p.st !== 'mode') return; h.mfly = 0; p.st = 'play'; p.sl = p.slm = .3; h.cn = 0; p.vx = c ? 4.4 : 1.5; p.vy = 3.4; p.ez = .7; p.aj = 1; if (c) g.tw(p, 'z', 0, .4); }); g.tw(g.cam, 'yaw', yw, 1.6); }
    };
  };

  /* ===== 機甲在天上飛：自己就是交通工具 ===== */
  var RD = W.RD; RD.mech = { n: '英雄機甲', lv: .2, sy: 0, ps: 'swim', lk: PI / 2 - .42, mk: function (g) {
    var h = g.hero, r = { G: new T.Group(), up: function (dt, t) { h.mfly = 2; h.big = 1.5; }, view: NO, kill: function () { h.mfly = 0; h.mecha(0); h.big = 0; if (h.mc) h.mc.hot = 0; } }; if (!h.mc) h.mc = new W.Mecha(h); h.mc.wpn = 'gun'; h.mecha(1); return r;
  } }; RD.mech.pp = ['mecha', 'rifle']; W.RIDES.push('mech');

  /* ===== 每一格 ===== */
  var SP0 = P.step; P.step = function (dt) {
    var g = this, c = g.cnn, o, q; SP0.call(g, dt); dt = g.dt; if (c) { c.up(dt); if (c.on && (!g.cur || !g.cur.cn || g.cur.done || g.vk || g.sky || g.trp)) { c.off = (c.off || 0) + dt; if (c.off > 2.2 || g.vk || g.sky || g.trp) { c.hide(); c.off = 0; } } else c.off = 0; }
    if (g.bmT > 0 && g.gbm && !g.gbF) { g.bmT -= dt; if (g.hero.mc && g.hero.mc.gg) g.hero.mc.muz(g.bmA); g.gbm.set(g.bmA, g.bmB, .62 * clamp(g.bmT / .16, 0, 1), clamp(g.bmT / .16, 0, 1) * 1.1); if (g.bmT <= 0) g.gbm.set(g.bmA, g.bmB, 1, 0); }
    [['cbF', 'cbm'], ['gbF', 'gbm']].forEach(function (z) { o = g[z[0]]; if (!o) return; o.t += dt; q = o.t / o.d; if (q >= 1) { g[z[0]] = null; g[z[1]].o.visible = false; return; } var a = o.m ? o.m.muz() : c.muz(), b = g.cbF === o && c ? c.T : g.ubT, w = o.w * (o.d > .5 ? ss(0, .08, q) * (1 - ss(.72, 1, q)) * (1 + .08 * Math.sin(o.t * 46)) : 1 - q); g[z[1]].set(a, b, w, o.d > .5 ? 1.15 : 1.1 * (1 - q * q)); if (o.d > .5) for (var i = 0; i < 6; i++) { var k = Math.random(), r = rnd(0, TAU), v = rnd(1.5, 5); g.e.p(lerp(a.x, b.x, k), lerp(a.y, b.y, k), lerp(a.z, b.z, k), Math.cos(r) * v, Math.sin(r) * v, rnd(-1, 2), rnd(.25, .6), rnd(.14, .42), hot(i % 3 ? '#8fe2ff' : '#fff0b8', 1.4), i % 3 ? 0 : 3, 0, 1); } });
    /* 打完石巨神：機甲再跑 6 秒才變回來 */
    if (g.mcb && (!g.cur || g.cur.done)) { g.mcb = 0; g.gi = Math.min(g.gi, 6); g.gin = 6; }
  };
  /* 機甲打石巨神的時候點錯，一樣扣 1 格血 */
  var DM0 = P.dmg; P.dmg = function (n) { var g = this, q = g.gi; if (g.mcb) g.gi = 0; DM0.call(g, n); if (g.mcb) g.gi = q; };
  var EN0 = P.enter; P.enter = function (z) { var g = this; g.cbF = g.gbF = null; g._ug = 0; g.bmT = 0; g.mcb = 0; g.hero.mfly = 0; if (g.cnn) { g.cnn.on = 0; g.cnn.k = 0; g.cnn.G.visible = false; } ['cbm', 'gbm'].forEach(function (k) { if (g[k]) g[k].o.visible = false; }); EN0.call(g, z); };
  var BG0 = P.begin; P.begin = function () { var g = this, r = BG0.apply(g, arguments); setTimeout(function () { W.prop('rifle', NO); W.prop('cannon', NO); }, 6500); return r; };
})();
