/* world1/mount.js — 《World One》騎著夥伴（老師 2026-12-25 的 03 天翼星虎、04 銀河龍、05 雷電麒麟、06 火鳳凰）
   ① 路上突然出現：「騎上天翼星虎！」夥伴變大，主角跳上去一路衝，撞到小怪就打飛
   ② 打石巨神的第四種打法（gun.js 的抽籤 bw ＝ 'pet'）：點一個英文字 ＝ 夥伴出招打那個字。星虎三道光爪、銀河龍吐光、麒麟的角放電、火鳳凰射火羽毛
   ③ 排好一句 ＝ 騎著夥伴放大招，四隻完全不一樣：星光三連斬、星河吐息、萬雷齊發、烈焰流星
   主角的位置（走路、跳、碰撞）都不變，只有畫面上坐高一點（h.mnt.o）。放在 pet.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, eo = U.eo, ss = W.ss, rnd = U.rnd, TAU = U.TAU, PI = Math.PI, sin = Math.sin, cos = Math.cos, P = W.Game.prototype, PP = W.Pet.prototype, HP = W.Hero.prototype, PT = W.PETS, PL = W.PETL, SEAT = -.93 + .06, LK = PI / 2 - .30, a0 = V(), b0 = V();
  /* 騎的時候多大；火鳳凰一直在飛：身體中間離地多高 */
  var MS = { tig: 1.30, gdr: 1.40, kir: 1.16, phx: 1.24 }, FY = 1.42, UN = W.PETU = { tig: '星光三連斬！', gdr: '星河吐息！', kir: '萬雷齊發！', phx: '烈焰流星！' };
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function hot(c, k) { return lin(c).multiplyScalar(k); }

  /* ===== 跳上去、跳下來 ===== */
  P.mount = function (sec, o) {
    var g = this, q = g.pet, h = g.hero, p = g.p, c; o = o || {}; if (!q || !q.m || !q.h || !h.rig || g.mcn || g.mnt || g.sky || g.trp || g.vk || g._how || p.st === 'resc' || p.st === 'show') return false;
    c = q.K.c; g.gi = g.gin = sec; h.big = 1; g.mnt = { boss: o.boss ? 1 : 0 }; h.mnt = { o: 0, x: 0, k: 0 }; q.on = 1; q.ap = 1; q.at = null; q.pw = 0; q.mt = { t: 0, x0: q.x, y0: q.y, z0: q.z }; q.rl = 1.4;
    W.mc(g, PL.indexOf(q.k) % 3, { x: p.x, y: p.y + .06, z: -.1, s: 3.1, d: 1.5, lay: 1, rv: 1.9, a: 1.1 }); g.e.ring({ x: p.x, y: p.y + .1, z: 0 }, 4, { c: c[1], m: .6 }); W.fx(g.e, 'star', { x: p.x, y: p.y + 1.2, z: .5, s: 6.5, d: .55, rv: 1.2, a: 1 });
    if (!g.cur || g.cur.done) { g.tw(g.cam, 'D', 10.9, .9); g.tw(g.cam, 'ly', 2.0, .9); } g.kick = Math.max(g.kick || 0, .4); return true;
  };
  P.dismount = function (fast) {
    var g = this, q = g.pet, h = g.hero; if (!g.mnt) return; g.mnt = null; g.p.look = undefined; if (h.mnt) h.mnt.off = 1; h.pit = 0; if (q) { q.mt = null; q.pw = 0; q.vx = g.p.vx || 0; q.I.position.set(0, 0, 0); if (q.bm) q.bm.o.visible = false; q.bmT = 0; } if (fast) { h.mnt = null; return; }
    g.e.glows({ x: g.p.x, y: g.p.y + 1.1, z: .2 }, 22, 6, q ? q.K.c[0] : '#9fe6ff', .3, .7);
  };
  var SM0 = P.small; P.small = function () { this.dismount(); SM0.call(this); };
  var GI0 = P.giant; P.giant = function (s) { if (this.mnt) this.dismount(1); return GI0.call(this, s); };
  var MC0 = P.mech; P.mech = function (s, o) { if (this.mnt) this.dismount(1); return MC0.call(this, s, o); };

  /* ===== 主角坐著：不管在跑、在跳，姿勢都是騎；畫面上坐高 h.mnt.o ===== */
  var HS0 = HP.set; HP.set = function (s, imm) { var m = this.mnt; if (m && m.k > .6 && !m.off && s !== 'win') s = 'ride'; HS0.call(this, s, imm); };
  var HU0 = HP.up; HP.up = function (dt, vx, vy) {
    var h = this, m = h.mnt, w = h.wings; if (m) { if (m.off) { m.o += -m.o * Math.min(1, dt * 11); m.x += -m.x * Math.min(1, dt * 11); if (Math.abs(m.o) < .02) h.mnt = null; } h.y += m.o; h.x += m.x; } HU0.call(h, dt, vx, vy);
    if (m && !m.off && m.k > .3) { if (w && w.show) w.show(false); else if (w && w.S) w.S.forEach(function (s) { s.r.visible = false; }); h._mw = 1; } else if (h._mw && !(h.mc && h.mc.on)) { h._mw = 0; if (w && w.S) w.S.forEach(function (s) { s.r.visible = true; }); }
  };

  /* ===== 夥伴：騎著的時候怎麼動 ===== */
  var PU0 = PP.up; PP.up = function (dt) {
    var q = this, M = q.mt, K = q.K; if (!q.m || q.dead) return PU0.call(q, dt); if (M) return ride(q, M, dt);
    if (q.sc !== undefined) { q.sc += (K.s - q.sc) * Math.min(1, dt * 7); q.A.position.multiplyScalar(Math.exp(-dt * 8)); if (Math.abs(q.sc - K.s) < .006) { q.sc = undefined; q.A.position.set(0, 0, 0); } q.A.scale.setScalar(q.sc === undefined ? K.s : q.sc); } PU0.call(q, dt);
  };
  /* 在地上：翅膀往兩邊打開、放低，不可以擋住主角（gr ＝ 1 在地上）*/
  function low(b, f, gr, k) { if (!b.w1L || gr < .01) return; ['L', 'R'].forEach(function (z) { var s = z === 'L' ? -1 : 1, a = .05 + .11 * k, r = b['w1' + z].rotation; r.x = lerp(r.x, s * (-.10 + a * sin(f)), gr); r.y = lerp(r.y, -s * (.62 + .06 * sin(f)), gr); r = b['w2' + z].rotation; r.x = lerp(r.x, s * (.05 + a * sin(f - .8)), gr); r = b['w3' + z].rotation; r.x = lerp(r.x, s * (.06 + a * sin(f - 1.5)), gr); r = b['w4' + z].rotation; r.x = lerp(r.x, s * (.06 + a * sin(f - 2.1)), gr); }); }
  function ride(q, M, dt) {
    var g = q.g, p = g.p, h = g.hero, K = q.K, m = q.m, b = m.bn, up = !!K.up, S = MS[q.k], k, e, i, H, sp, fly, bob, hm = h.mnt, pt, yw; M.t += dt; q.t += dt; k = clamp(M.t / .44, 0, 1); e = eo(k);
    q.sc = lerp(K.s, S, U.back ? U.back(k) : e); q.A.scale.setScalar(q.sc); q.A.position.set(-q.h.seat[0] * q.sc * e, 0, 0); sp = M.sp !== undefined ? M.sp : Math.abs(p.vx || 0); fly = up || !p.on; q.fl = fly; q.rl = Math.max(0, q.rl - dt);
    /* 頭抬起來、低下去：大招用 M.pw 指定；在空中看是往上還是往下 */
    pt = M.pw !== undefined ? M.pw : p.on || up && Math.abs(p.vy || 0) < 1 ? 0 : clamp((p.vy || 0) * .024, -.34, .40); if (p.d && p.d.pet) pt = Math.max(pt, .24); q.pt += (pt - q.pt) * Math.min(1, dt * (M.pw !== undefined ? 11 : 9));
    i = clamp(Math.max(sp / 5.5, fly ? 1 : 0), 0, 1); q.kr += (i - q.kr) * Math.min(1, dt * 8); i = q.kr * q.kr * (3 - 2 * q.kr); q.a += dt * (6.0 + sp * .55); q.f += dt * (M.ul ? 12 : 6.8); q.gr += ((fly || M.ul ? 0 : 1) - q.gr) * Math.min(1, dt * 7);
    if (up) { W.flap(b, q.f, M.ul ? .55 : .34 + .08 * clamp(sp / 9, 0, 1), q.t); if (!M.ul) { b.w1L.rotation.x += .20; b.w1R.rotation.x -= .20; } q.I.rotation.z = -.30 + q.pt; bob = -.05 * sin(q.f + .5); q.I.position.y = bob; H = FY + q.h.seat[1] * q.sc + .08; }
    else { W.gallop(b, q.a, q.f, i, q.t, 1); if (!M.ul) low(b, q.f, q.gr, i); q.I.rotation.z = q.pt; bob = .06 * q.sc * i * sin(q.a + .8) * (fly ? .3 : 1); q.I.position.y = bob + Math.abs(sin(q.pt)) * (p.on ? .62 : 0) * q.sc; H = q.h.seat[1] * q.sc; }
    q.x = lerp(M.x0, p.x, e); q.z = lerp(M.z0, p.z || 0, e); q.y = lerp(M.y0, p.y + (up ? FY : 0), e); q.vx = p.vx || 0; yw = h.yaw - PI / 2; q.yw = yw; q.G.position.set(q.x, q.y, q.z); q.G.rotation.y = yw; q.G.scale.setScalar(1); q.G.visible = h.root.visible !== false || k < 1; q.py = q.y; if (m.em) m.em.value = K.em * (1 + .10 * sin(q.t * 3) + 1.1 * q.rl);
    if (hm && !hm.off) { hm.k = k; hm.x = -sin(q.pt) * (up ? .2 : H) * cos(yw) * e; hm.o = (cos(q.pt) * H + q.I.position.y + SEAT) * e + sin(k * PI) * 1.0; h.pit = -q.pt * 57.3 * e; }
    if (q.bmT > 0) { q.bmT -= dt; q.mouth(a0); q.bm.set(a0, q.bmB, q.bmW * clamp(q.bmT / .14, 0, 1), 1.1 * clamp(q.bmT / .14, 0, 1)); if (q.bmT <= 0) q.bm.o.visible = false; }
    q.trail(dt, sp); if (p.on && sp > 4 && !up && Math.random() < dt * 20) g.puff(p.x - p.dir * rnd(.2, 1.3), p.y, 1);
  }

  /* ===== 點英文字、點小怪 ＝ 夥伴出招 ===== */
  function riding(g) { return g.mnt && g.pet && g.pet.mt && g.pet.mt.t > .40 && !g.sky && !g.vk; }
  var DS0 = P.dash; P.dash = function (tx, ty, f) {
    var g = this, p = g.p, q = g.pet; if (!riding(g)) return DS0.call(g, tx, ty, f); if (p.st !== 'play' && p.st !== 'dash') return false;
    if (Math.abs(tx - p.x) > .5) p.dir = tx >= p.x ? 1 : -1; p.st = 'dash'; p.d = { pet: 1, a: [p.x, p.y], b: [p.x, p.y], t: 0, dr: q.rl > .8 ? .06 : .14, s: .12, f: f, c: [tx, ty] }; p.vx = 0; p.sl = 0; g.hero.bk = 0; return true;
  };
  function shot(q, d) {
    var g = q.g, e = g.e, a = q.mouth(V()), x = d.c[0], y = d.c[1], c = q.K.c, t0 = g.t, s = d.s, dx = x - a.x, dy = y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1, an = Math.atan2(dy, dx), i, mv = function (o) { var k = clamp((g.t - t0) / s, 0, 1); o.x = lerp(a.x, x, k); o.y = lerp(a.y, y, k); };
    e.ring(a, 1.5, { c: c[1], m: .22 }); e.light({ x: a.x, y: a.y, z: a.z + 1 }, c[0], 20, 10, .2); d.p0 = a;
    if (q.k === 'tig') for (i = -1; i < 2; i++) W.fx(e, 'slash', { x: a.x, y: a.y, z: .35 + i * .05, s: 3.3, d: .32, r: an + i * .34, fx: dx > 0 ? 1 : -1, a: 1.15, g0: 1, g1: 1.2, ro: 10, c: c[i + 1], at: mv });
    else if (q.k === 'gdr') { q.bm = q.bm || new W.Beam(g, c[1], '#ffffff'); q.bmB = V(x, y, .2); q.bmW = .56; q.bmT = .24; }
    else if (q.k === 'kir') { W.fx(e, 'bolt', { x: (a.x + x) / 2, y: (a.y + y) / 2, z: .3, s: L * 1.12, d: .22, r: an - PI / 2, a: 1.25, g0: .96, g1: 1.04, ro: 10 }); W.fx(e, 'bolt', { x: x, y: y + 2.1, z: .25, s: 5.0, d: .26, r: rnd(-.15, .15), a: 1.1, g0: .95, g1: 1.05, ro: 10 }); }
    else W.fx(e, 'feather', { x: a.x, y: a.y, z: .35, s: 2.9, d: .30, rv: 9, a: 1.2, g0: .9, g1: 1.1, ro: 10, c: c[0], at: mv });
  }
  var DU0 = P.dashUp; P.dashUp = function (dt) {
    var g = this, p = g.p, d = p.d, q = g.pet, e = g.e, k, i, n, f, c; if (!d || !d.pet) return DU0.call(g, dt); if (!q || !q.mt) { f = d.f; p.st = 'play'; p.d = null; if (f) f(); return; }
    c = q.K.c; d.t += dt; p.vx = p.vy = 0; q.rl = 1; if (!p.on) p.y += dt * .6;
    if (d.t < d.dr) { q.mouth(a0); for (i = 0; i < 2; i++) { n = rnd(0, TAU); k = rnd(.5, 1.3); e.p(a0.x + cos(n) * k, a0.y + sin(n) * k, a0.z + .2, -cos(n) * k * 7, -sin(n) * k * 7, 0, .14, rnd(.12, .30), hot(pick(c), 1.4), 0, 0, 0); } return; }
    if (!d.go) { d.go = 1; shot(q, d); } k = clamp((d.t - d.dr) / d.s, 0, 1);
    if (q.k === 'phx' || q.k === 'tig') for (i = 0; i < 4; i++) e.p(lerp(d.p0.x, d.c[0], k) + rnd(-.3, .3), lerp(d.p0.y, d.c[1], k) + rnd(-.3, .3), rnd(0, .4), rnd(-1, 1), rnd(-.5, 1.5), 0, rnd(.3, .7), q.k === 'phx' ? rnd(.3, .6) : rnd(.12, .3), hot(pick(c), 1.3), q.k === 'phx' ? 4 : 3, q.k === 'phx' ? -1.5 : 0, 1);
    if (k >= 1) { f = d.f; p.st = 'play'; p.d = null; p.sl = 0; p.slm = .4; p.vx = 0; p.vy = p.on ? 0 : 2; p.aj = 1; p.jh = 0; g.hero.cn++; g.stop = .045; q.strike(d.c[0], d.c[1], .85); if (f) f(); }
  };
  /* 打石巨神：字的光飛過去 ➜ 夥伴的招式打在石巨神身上 */
  var WV0 = P.wave; P.wave = function (x, y, b, f) { var g = this, q = g.pet; if (riding(g) && b && b.core) g.after(.20, function () { if (!q.mt) return; var c = b.core(); q.strike(c.x + rnd(-.6, .4), c.y + rnd(-.4, .8), 1.6); }); return WV0.call(g, x, y, b, f); };
  /* 騎著的時候不可以走到斷橋外面（夥伴的身體比主角長）*/
  var MV0 = P.move; P.move = function (dt) { var g = this, p = g.p, s = g.cur, x; MV0.call(g, dt); if (g.mnt && s && s.bk && !s.done && s.gap && p.st === 'play') { x = s.gap[0] - 1.75; if (p.x > x) { p.x = Math.max(x, p.x - 7 * dt); if (p.vx > 0) p.vx = 0; } } };

  /* ===== 打石巨神：第四種打法 ===== */
  var ST0 = P.station; P.station = function (s) {
    var g = this; ST0.call(g, s); if (!s.bk || s.bw !== 'pet' || g.demoQ) return;
    g.after(1.05, function () { if (g.cur !== s || s.done || g.vk || !(g.hp > 0)) return; if (g.mount(200, { boss: 1 })) g.wow('騎上' + g.pet.K.n + '！'); });
  };
  var DM0 = P.dmg; P.dmg = function (n) { var g = this, q = g.gi, b = g.mnt && g.mnt.boss; if (b) g.gi = 0; DM0.call(g, n); if (b) g.gi = q; };   /* 點錯一樣扣 1 格血 */

  /* ===== 大招：騎著夥伴 ===== */
  var UL0 = P.ult; P.ult = function (b, f) { var g = this; if (!riding(g) || !g.mnt.boss || g.forceU) return UL0.call(g, b, f); g.petUlt(b, f); };
  P.petUlt = function (b, f) {
    var g = this, p = g.p, e = g.e, h = g.hero, q = g.pet, M = q.mt, k = q.k, c = q.K.c, C = b.core(), cx = C.x, cy = C.y, cz = C.z, x0 = p.x, y0 = p.y, t = 0, hit = 0, ev = 0, D0 = g.cam.D, yw = g.cam.yaw, HT = { tig: 1.34, gdr: 1.46, kir: 1.66, phx: 1.56 }[k], TE = k === 'gdr' ? .62 : 0, x1, y1, gp = g.cur && g.cur.gap, gr = g.ground(cx - 2.2, y0 + 4, .5), yT = Math.max(cy - 1.8, (gr ? gr.y : gp ? gp[2] : y0) + .3);   /* yT ＝ 衝到石巨神面前的高度：一定在橋上面 */
    p.st = 'mode'; p.on = 0; p.vx = p.vy = 0; p.dir = 1; p.d = null; h.fl = 0; h.sq = 0; h.ckOn = 0; M.ul = 1; M.sp = 8; q.rl = 2; g.tw(g.cam, 'D', D0 * 1.16, .6); g.tw(g.cam, 'yaw', yw + .13, 1.0); g.wow(UN[k]);
    W.mc(g, PL.indexOf(k) % 3, { x: x0, y: y0 + .06, z: 0, s: 3.4, d: HT, lay: 1, rv: 2.6, a: 1.2 }); e.ring({ x: x0, y: y0 + .1, z: 0 }, 5, { c: c[0], m: .6 });
    function gather(n) { var i, r, v; q.mouth(a0); for (i = 0; i < n; i++) { r = rnd(0, TAU); v = rnd(1.2, 3.2); e.p(a0.x + cos(r) * v, a0.y + sin(r) * v, a0.z + rnd(-.4, .6), -cos(r) * v * 2.7, -sin(r) * v * 2.7, 0, .36, rnd(.14, .44), hot(pick(c), 1.4), i % 3 ? 0 : 3, 0, 0); } }
    function burst(n, kind, v) { var i; for (i = 0; i < n; i++) e.p(cx + rnd(-1.2, 1.2), cy + rnd(-1.2, 1.2), cz + 1.4 + rnd(-.6, .8), rnd(-v, v), rnd(-v * .3, v), rnd(-1, 3), rnd(.5, 1.3), rnd(.16, .5), hot(pick(c), 1.5), kind, kind === 4 ? -1 : 5, .8); }
    function boom() {
      var i; e.light({ x: cx, y: cy, z: cz + 3 }, c[0], 60, 18, .6);
      if (k === 'tig') { for (i = 0; i < 3; i++) (function (i) { g.after(.02 + i * .09, function () { W.fx(e, 'slash', { x: cx - .4 + i * .5, y: cy + .3 - i * .3, z: cz + 2.4 + i * .1, s: 10.5, d: .46, r: -.95 + i * .26, fx: 1, a: 1.3, g0: .85, g1: 1.12, ro: 12, c: c[i] }); W.fx(e, 'star', { x: cx - .5 + i * .5, y: cy + .6 - i * .5, z: cz + 2.6, s: 6, d: .4, rv: 2, a: 1.1, ro: 12, c: c[i] }); g.kick = 1; }); })(i); burst(50, 3, 9); }
      if (k === 'gdr') { W.fx(e, 'clock', { x: cx, y: cy, z: cz + 1.6, s: 11, d: 1.0, rv: 4, a: 1, ro: 9, c: c[0] }); W.fx(e, 'star', { x: cx, y: cy, z: cz + 2.4, s: 13, d: .7, rv: 1.4, a: 1.15, ro: 12, c: c[2] }); burst(60, 0, 8); burst(30, 3, 9); }
      if (k === 'kir') { for (i = 0; i < 6; i++) (function (i) { g.after(i * .05, function () { W.fx(e, 'bolt', { x: cx + rnd(-2.6, 2.6), y: cy + rnd(1.0, 3.4), z: cz + 1.5, s: rnd(7, 10.5), d: .34, r: rnd(-.35, .35), a: 1.3, g0: .92, g1: 1.08, ro: 12 }); }); })(i); W.fx(e, 'pillar', { x: cx, y: cy + 1.4, z: cz + .8, s: 12, d: .9, hold: 1, a: 1.1, ro: 10, c: c[0] }); W.fx(e, 'star', { x: cx, y: cy, z: cz + 2.4, s: 12, d: .55, rv: 2, a: 1.2, ro: 12, c: c[1] }); burst(50, 1, 11); }
      if (k === 'phx') { W.fx(e, 'pillar', { x: cx, y: cy + 1.8, z: cz + .8, s: 12, d: 1.2, hold: 1, a: 1.15, ro: 10, c: c[1] }); for (i = 0; i < 4; i++) (function (i) { g.after(i * .06, function () { W.fx(e, 'feather', { x: cx + rnd(-1.6, 1.6), y: cy + rnd(-1, 1.6), z: cz + 2 + i * .1, s: 6.5 + i, d: .9, rv: i % 2 ? 2.4 : -2.4, a: 1.15, g0: .6, g1: 1.2, ro: 12, c: c[i % 3] }); }); })(i); burst(80, 4, 7); }
      e.ring({ x: cx, y: cy, z: cz + 1.8 }, 7, { c: c[0], m: .6 }); e.ring({ x: cx, y: cy, z: cz + 1.8 }, 4.5, { c: c[1], m: .4 });
    }
    g.mode = function (dt) {
      t += dt; var m, i, x = p.x, y = p.y, s; q.rl = 1.2;
      if (k === 'tig') {   /* 蹲下 ➜ 高高跳起來 ➜ 一直線衝過去 */
        x1 = cx - 5.2; y1 = y0 + 3.0; if (t < .32) { M.pw = -.14 * ss(0, .3, t); M.sp = 0; gather(3); } else if (t < .94) { m = (t - .32) / .62; s = m * m * (3 - 2 * m); p.x = lerp(x0, x1, s); p.y = lerp(y0, y1, s) + sin(m * PI) * .7; M.pw = lerp(.55, -.20, m); if (!ev) { ev = 1; e.ring({ x: x0, y: y0 + .1, z: 0 }, 4, { c: c[1], m: .4 }); g.puff(x0, y0, 14); g.kick = .8; } } else { m = clamp((t - .94) / (HT - .94), 0, 1); p.x = lerp(x1, cx - 2.3, m * m); p.y = lerp(y1, yT, m * m); M.pw = -.24; g.kick = 1; if (ev === 1) { ev = 2; W.fx(e, 'star', { x: p.x + 1.6, y: p.y + 1.6, z: .6, s: 6, d: .4, a: 1.1, rv: 2 }); } }
        if (t > .32) for (i = 0; i < 4; i++) e.p(p.x + rnd(-1.9, .6), p.y + rnd(.3, 2.2), rnd(-.7, .7), rnd(-4, -1), rnd(-.8, .8), 0, rnd(.3, .8), rnd(.14, .42), hot(pick(c), 1.4), i % 2 ? 0 : 3, 0, 1);
      } else if (k === 'gdr') {   /* 飛起來 ➜ 嘴巴集中星光 ➜ 一大道光 */
        m = eo(clamp(t / .62, 0, 1)); p.x = lerp(x0, x0 - .5, m); p.y = lerp(y0, y0 + 1.7, m) + sin(t * 3) * .10; M.pw = lerp(.42, .12, m) + (t > HT - .14 ? -.05 : 0); M.sp = 4; if (t > .34 && t < HT - .10) { gather(7); if (!ev) { ev = 1; q.mouth(a0); W.fx(e, 'clock', { x: a0.x + .3, y: a0.y, z: a0.z + .2, s: 4.4, d: HT - .40, rv: 6, a: 1.05, hold: 1, ro: 12, c: c[0], at: function (o) { q.mouth(a0); o.x = a0.x + .3; o.y = a0.y; } }); } }
        if (t > HT - .12) { if (ev < 2) { ev = 2; [[5.6, 3], [4.0, -4]].forEach(function (z, i) { W.fx(e, 'star', { x: a0.x, y: a0.y, z: a0.z + .5, s: z[0], d: TE + .16, rv: z[1], a: 1.15, hold: 1, g0: .8, g1: 1.05, ro: 13, c: c[i ? 2 : 1], at: function (o) { o.x = a0.x + .15; o.y = a0.y - .04; o.z = a0.z + .5; } }); }); } q.bm = q.bm || new W.Beam(g, c[1], '#ffffff'); q.bmT = 0; q.mouth(a0); s = ss(HT - .12, HT, t) * (1 - ss(HT + TE - .16, HT + TE, t)); b0.set(cx, cy, cz + 1.2); q.bm.set(a0, b0, 3.1 * s * (1 + .08 * sin(t * 47)), 1.15 * s); g.kick = .8; for (i = 0; i < 6; i++) { m = Math.random(); s = rnd(0, TAU); e.p(lerp(a0.x, cx, m), lerp(a0.y, cy, m), lerp(a0.z, cz + 1.2, m), cos(s) * rnd(1.5, 5), sin(s) * rnd(1.5, 5), rnd(-1, 2), rnd(.3, .7), rnd(.14, .44), hot(pick(c), 1.4), i % 3 ? 0 : 3, 0, 1); } }
      } else if (k === 'kir') {   /* 站起來叫雷 ➜ 天上一道一道打下來 ➜ 變成閃電衝過去 */
        if (t < 1.34) { M.pw = .56 * ss(0, .30, t) - .10 * ss(1.18, 1.34, t); M.sp = 0; p.on = 1; gather(3); if (t > .30 + ev * .13 && ev < 8) { ev++; i = cx + rnd(-3.4, 2.6); W.fx(e, 'bolt', { x: i, y: cy + rnd(1.6, 3.2), z: cz + rnd(-1, 1.6), s: rnd(7.5, 11), d: .30, r: rnd(-.22, .22), a: 1.2, g0: .94, g1: 1.05, ro: 10 }); e.light({ x: i, y: cy + 1, z: cz + 3 }, c[0], 40, 16, .16); q.mouth(a0); W.fx(e, 'bolt', { x: a0.x + .1, y: a0.y + 2.9, z: a0.z, s: 5.6, d: .20, r: rnd(-.12, .12), a: 1.15, g0: .95, g1: 1.05, ro: 10 }); e.ring({ x: i, y: cy - 1.4, z: cz + 1 }, 2.6, { c: c[0], m: .3 }); g.kick = .45; if (ev % 3 === 1) b.hit && b.hit(0); } }
        else { p.on = 0; m = clamp((t - 1.34) / (HT - 1.34), 0, 1); s = m * m; p.x = lerp(x0, cx - 2.3, s); p.y = lerp(y0, yT, s) + sin(m * PI) * .6; M.pw = .10; M.sp = 14; g.kick = 1; for (i = 0; i < 6; i++) e.p(p.x + rnd(-2.4, .4), p.y + rnd(.2, 2.4), rnd(-.6, .6), rnd(-7, -2), rnd(-2, 2), 0, rnd(.2, .5), rnd(.12, .34), hot(pick(c), 1.6), i % 2 ? 1 : 0, 0, 1); if (Math.random() < .5) W.fx(e, 'bolt', { x: p.x - 1, y: p.y + 1.2, z: .3, s: 3.6, d: .16, r: PI / 2 + rnd(-.3, .3), a: 1.1, ro: 10 }); }
      } else {   /* 火鳳凰：往上飛，全身變成火 ➜ 像流星一樣衝下來 */
        x1 = x0 + .3; y1 = y0 + 2.9; if (t < .80) { m = t / .80; s = eo(m); p.x = lerp(x0, x1, s) + sin(m * TAU) * .35; p.y = lerp(y0, y1, s); M.pw = lerp(.70, .10, m * m); M.sp = 6; if (!ev) { ev = 1; W.fx(e, 'pillar', { x: x0, y: y0 + 2.6, z: -.3, s: 8, d: 1.1, hold: 1, a: 1.0, ro: 8, dt: 1, c: c[1] }); } } else { m = clamp((t - .80) / (HT - .80), 0, 1); s = m * m * .8 + m * .2; p.x = lerp(x1, cx - 2.1, s); p.y = lerp(y1, yT, s); M.pw = -.34; M.sp = 12; g.kick = 1; if (ev === 1) { ev = 2; W.fx(e, 'feather', { x: p.x, y: p.y + 1.6, z: .5, s: 7.5, d: HT - .80 + .05, rv: 9, a: 1.0, hold: 1, ro: 10, c: c[0], at: function (o) { o.x = p.x + .3; o.y = p.y + 1.7; } }); } }
        for (i = 0; i < 9; i++) e.p(p.x + rnd(-1.6, 1.0), p.y + 1.4 + rnd(-.8, 1.0), rnd(-.7, .7), rnd(-3, 0) * (t > .8 ? 2 : .4), rnd(.4, 2.4), 0, rnd(.4, 1.0), rnd(.35, .85), hot(pick(c), 1.2), 4, -1.4, 1);
      }
      if (t >= HT && !hit) { hit = 1; boom(); f('pet'); if (!TE) end(); }
      if (hit && t > HT + TE && M.ul) end();
    };
    function end() { if (!M.ul) return; M.ul = 0; M.pw = undefined; M.sp = undefined; g.mode = null; var w = g.ground(p.x, p.y + 3, .5); if (w && p.y < w.y + .05) p.y = w.y + .05; p.st = 'play'; p.sl = 0; p.slm = .4; h.cn = 0; p.on = 0; p.vx = 2.4; p.vy = 4.6; p.ez = .6; p.aj = 1; if (q.bm) q.bm.o.visible = false; g.tw(g.cam, 'yaw', yw, 1.6); }
  };

  /* ===== 每一格 ===== */
  var SP0 = P.step; P.step = function (dt) {
    var g = this, p = g.p, h = g.hero, q = g.pet; if (g.mnt && h.mnt && !h.mnt.off) p.look = p.dir > 0 ? LK : -LK; SP0.call(g, dt); if (!g.mnt) return;
    if (!(g.gi > 0) || g.trp || g.vk || g.sky || p.st === 'show' || p.st === 'resc' || !q || !q.mt) { g.dismount(1); return; }
    if (g.mnt.boss && (!g.cur || g.cur.done) && !q.mt.ul) { g.mnt.boss = 0; g.gi = g.gin = 7; g.tw(g.cam, 'ly', 2.0, 1.2); }   /* 打完石巨神 ➜ 騎著過橋 */
  };
  var EN0 = P.enter; P.enter = function (z) { var g = this; if (g.mnt) g.dismount(1); if (g.pet && g.pet.mt) g.pet.mt = null; return EN0.call(g, z); };

  /* ===== 路上的驚奇：騎上夥伴 ===== */
  W.SUP.pet = ['騎上夥伴！', 13, function (g, s) { if (!g.mount(12.4)) s.t = 99; }, function (g, s, dt) { var p = g.p, q = g.pet, i; if (!g.mnt || !q || p.st !== 'play') return; if (Math.abs(p.vx) > 5) { g.e.pp.rad = Math.max(g.e.pp.rad, .010); if (Math.random() < dt * 26) g.e.p(p.x + rnd(0, 9), p.y + rnd(.2, 4), rnd(-2, 1), -13 * p.dir, 0, 0, .35, rnd(.05, .13), hot(pick(q.K.c), 1.1), 1, 0, 0); } }, function (g) { if (g.mnt) g.small(); }];
  var PS0 = P.petSet; P.petSet = function (k, big) { var g = this, r; if (g.mnt && g.petk !== k) g.dismount(1); r = PS0.call(g, k, big); W.SUP.pet[0] = '騎上' + PT[g.petk].n + '！'; return r; };
})();
