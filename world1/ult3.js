/* world1/ult3.js — 《World One》每一階「自己專屬的大招」（老師 2026-12-27 訊息 89：「每升一階的武器和技能，絕對要和之前低的一階有很明顯的差距」）
   見習戰士 fire 火球、銀刃劍士 claw 虎爪、精銳戰士 lion 火焰獅、星際戰士 comet 流星、蒼穹戰將 dragon 金龍、雷霆統帥 tiger 閃電虎、戰神 sword 天劍
   這個檔做 fire、claw、comet、sword；lion、tiger 在 ult2.js、dragon 在 ult.js（老師的圖 07、31、32）
   每一局第 1、3、5… 次 ＝ 自己專屬的，第 2、4、6… 次 ＝ 這一階以前學會的抽一個（wname.js 的 pickU）
   ① 火球：雙手舉起一顆愈來愈大的火球 ➜ 丟過去炸開
   ② 虎爪：主角一閃來回三次，每一次留下四道光爪
   ③ 流星：天上打開魔法陣 ➜ 十三顆流星像下雨 ➜ 最後一顆超級大的
   ④ 天劍：神劍張開金色的翅膀，從天上刺下來
   圖全部是老師給的（ft/brs cir comet tsw）。放在 ult2.js 後面、wname.js 前面 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, eo = U.eo, ss = W.ss, rnd = U.rnd, P = W.Game.prototype;
  function pick(a) { return a[Math.random() * a.length | 0]; }
  function hot(c, k) { return lin(c).multiplyScalar(k || 1.4); }
  /* 每一種要到第幾階（0 ＝ 見習戰士）；OWN ＝ 每一階自己專屬的 */
  var LV = { fire: 0, wave: 0, claw: 1, lion: 2, phx: 2, comet: 3, dragon: 4, tiger: 5, sword: 6 };
  W.ULTS = Object.keys(LV); W.ULTO = ['fire', 'claw', 'lion', 'comet', 'dragon', 'tiger', 'sword'];
  W.ultOK = function (g) { var i = W.RK && g.rkI !== undefined ? g.rkI : 9; return function (k) { return (LV[k] || 0) <= i; }; };
  var NX = { fire: 'fireball', claw: 'claws', comet: 'comet', sword: 'sword' }, HT = { fire: 1.32, claw: 1.20, comet: 1.96, sword: 1.86 }, DK = { fire: 1.12, claw: 1.06, comet: 1.28, sword: 1.34 };
  W.ult3Pre = function (k) { if (NX[k]) (k === 'fire' ? ['brs', 'comet'] : k === 'claw' ? ['brs'] : k === 'comet' ? ['brs', 'cir', 'comet'] : ['brs', 'cir', 'tsw']).forEach(function (n) { W.shT(n); }); };

  var UL0 = P.ult; P.ult = function (b, f) {
    var g = this, k = g.forceU || W.bag('ult', W.ULTS, W.ultOK(g)), fu = g.forceU; if (!NX[k]) { g.forceU = k; UL0.call(g, b, f); g.forceU = fu; return; }
    var p = g.p, h = g.hero, e = g.e, c = b.core(), x0 = p.x, y0 = p.y, gp = g.cur && g.cur.gap, by = gp ? gp[2] : p.y, hx = (gp ? gp[0] : p.x) - 3.2, hy = by + 1.9, z1 = c.z + 1.4, T0 = HT[k], t = 0, hit = 0, ev = 0, D0 = g.cam.D, yw = g.cam.yaw, u = g.U = g.U || {}, B = { x: hx, y: hy + 2.6, z: .4, s: 0 }, sp = function (n, i, q) { var s = W.spr(e, n, i, q); (g.u3 = g.u3 || []).push(s); return s; };
    W.ult3Pre(k); p.st = 'mode'; p.on = 0; p.vx = p.vy = 0; p.dir = 1; p.d = null; h.pit = 0; h.fl = 0; h.sq = 0; h.ckOn = k === 'sword' ? 1 : 0; if (k === 'sword' || k === 'comet') h.wgF = 1;
    g.tw(g.cam, 'D', D0 * DK[k], .6); g.tw(g.cam, 'yaw', yw + .13, 1.0); if (g.wowN) g.wowN(NX[k]);

    /* 打中 ➜ 還給遊戲（主角往前跳一下）*/
    function end() { hit = 1; g.mode = null; p.st = 'play'; p.dir = 1; p.sl = p.slm = .42; h.cn = 0; h.wgF = 0; p.vx = 2; p.vy = 5; p.ez = .7; p.aj = 1; f(k); g.tw(g.cam, 'yaw', yw, 1.6); g.after(1.0, function () { h.ckOn = 0; }); }
    function burst(n, C, kind, v, gr) { for (var i = 0; i < n; i++) { var a = rnd(0, TAU), r = rnd(.3, 1) * v; e.p(c.x + rnd(-1, 1), c.y + rnd(-1, 1), z1 + rnd(-.4, .8), Math.cos(a) * r, Math.sin(a) * r + (gr < 0 ? 2 : 1), rnd(-1, 2.5), rnd(.6, 1.3), rnd(.16, .48), hot(pick(C), 1.4), kind, gr, .7); } }
    function rings(c1, c2, s) { e.ring({ x: c.x, y: c.y, z: z1 }, s, { c: c1, m: .5 }); e.ring({ x: c.x, y: c.y, z: z1 }, s * .62, { c: c2, m: .36 }); }

    /* ---------- ① 火球 ---------- */
    if (k === 'fire') {
      var fo = function (s, sp0) { return function (q) { q.x = B.x; q.y = B.y; q.z = B.z + .1; q.s = Math.max(.01, s * B.s); }; };
      sp('brs', 0, { x: B.x, y: B.y, s: .01, d: T0, a: 1.0, c: '#ff8a1c', ca: .92, g0: 1, g1: 1, rv: -6, in: .02, out: .04, at: fo(3.9) });
      sp('brs', 1, { x: B.x, y: B.y, s: .01, d: T0, a: 1.2, g0: 1, g1: 1, rv: 1.6, in: .02, out: .04, at: fo(4.4) });
      sp('brs', 7, { x: B.x, y: B.y, s: .01, d: T0, a: 1.0, c: '#fff0b0', ca: .3, g0: 1, g1: 1, rv: -2.4, in: .02, out: .04, at: fo(2.7) });
    }
    /* ---------- ③ 流星：天上的魔法陣 ---------- */
    if (k === 'comet') { sp('cir', 7, { x: c.x - 1.4, y: c.y + 5.4, z: -1.2, s: 12.5, sy: .34, d: T0 + .5, a: 1.05, g0: .15, g1: 1, gp: 5, rv: 0, out: .25 }); sp('cir', 1, { x: c.x - 1.4, y: c.y + 5.4, z: -1.1, s: 8.0, sy: .34, d: T0 + .4, a: 1.0, g0: .1, g1: 1, gp: 5, out: .25 }); }
    /* ---------- ④ 天劍：地上、天上各一個金色的陣 ➜ 神劍落下來 ---------- */
    if (k === 'sword') {
      sp('cir', 0, { x: c.x, y: by + .12, z: 0, lay: 1, s: 11, d: T0 + .7, a: 1.1, g0: .15, g1: 1, gp: 5, rv: 1.5, out: .25, dt: 1, ro: 3 }); sp('cir', 0, { x: c.x, y: c.y + 7.4, z: -1.4, s: 11, sy: .34, d: T0 + .2, a: 1.0, g0: .15, g1: 1, gp: 5, out: .25 }); W.fx(e, 'pillar', { x: c.x, y: c.y + 2.4, z: -.6, s: 13, sx: .5, d: T0 + .2, a: .55, hold: 1, c: '#ffd87a', ro: 6 });
      sp('tsw', 0, { x: c.x, y: c.y + 16, z: .3, s: 12.4, sx: 1.25, sy: .797, d: T0 + .75, a: 1.2, g0: 1, g1: 1, in: .01, out: .24, at: function (q) { var m = clamp((u.t - .72) / (T0 - .72), 0, 1); q.y = lerp(c.y + 16, c.y + 2.5, m * m) + (m >= 1 ? .10 * Math.sin((u.t - T0) * 40) * Math.exp(-(u.t - T0) * 9) : 0); } });
    }

    function comet(tx, ty, s, big) {
      var a = -.86, sx = tx - 8.6, sy = ty + 10, d = big ? .36 : .30; sp('comet', 0, { x: sx, y: sy, z: rnd(.2, .9), s: s, sy: .40, d: d + .03, a: big ? 1.35 : 1.2, c: big ? undefined : '#7fc4ff', ca: .55, g0: 1, g1: 1, r: a, in: .02, out: .06, at: function (q, x) { x = Math.min(1, x * (d + .03) / d); q.x = lerp(sx, tx, x) - Math.cos(a) * s * .30; q.y = lerp(sy, ty, x) - Math.sin(a) * s * .30; for (var i = 0; i < (big ? 5 : 2); i++) e.p(q.x + rnd(-1, 1), q.y + rnd(-.5, .5), rnd(0, .6), rnd(-2, 0), rnd(0, 2), 0, rnd(.3, .7), rnd(.12, .36), hot(i % 2 ? '#bfe4ff' : '#ffe9a8', 1.4), 3, 0, 1); } });
      if (!big) g.after(d, function () { if (hit) return; sp('brs', 12, { x: tx, y: ty, z: z1, s: 3.6, d: .42, a: 1.1, g0: .25, g1: 1.15 }); sp('brs', 13, { x: tx, y: ty, z: z1 + .1, s: 2.8, d: .3, a: 1.1, c: '#cfeaff', ca: .5, g0: .4, g1: 1.15 }); e.ring({ x: tx, y: ty, z: z1 }, 1.9, { c: '#9fdcff', m: .3 }); if (b.hit) b.hit(0); });
    }
    /* 四道光爪：a ＝ 往哪個方向抓、d ＝ 1 往右、-1 往左 */
    function claw(a, d, s) { var i, nx = -Math.sin(a), ny = Math.cos(a), C = ['#8fb4ff', '#ffffff', '#e6efff', '#b9a2ff']; for (i = 0; i < 4; i++) W.fx(e, 'slash', { x: c.x + nx * (i - 1.5) * .74 * s, y: c.y + .1 + ny * (i - 1.5) * .74 * s, z: z1 + .4 + i * .05, s: (8.8 - Math.abs(i - 1.5) * 1.3) * s, d: .46, r: a * d, fx: d, sy: .40, a: 1.2, g0: .92, g1: 1.08, ro: 12, c: C[i] }); e.sparks({ x: c.x, y: c.y, z: z1 }, 18, 9, '#dfe9ff', .3); sp('brs', 13, { x: c.x, y: c.y, z: z1, s: 4.4 * s, d: .26, a: 1, c: '#cfdcff', ca: .7, g0: .4, g1: 1.15 }); if (b.hit) b.hit(0); }

    /* ---------- 主角 ---------- */
    var PS = [[-4.8, -.5, 4.6, .8, .20], [4.6, 1.0, -4.6, 1.6, .46], [-4.4, 2.6, 3.4, -.6, .72]];      /* 虎爪：從哪裡一閃到哪裡、第幾秒 */
    g.mode = function (dt) {
      t += dt; var m, q, i;
      if (k === 'claw') {
        if (t < PS[0][4]) { m = eo(clamp(t / PS[0][4], 0, 1)); h.set('dash'); p.x = lerp(x0, c.x + PS[0][0], m); p.y = lerp(y0, c.y + PS[0][1], m); }
        else if (t < T0 - .22) { for (i = 0; i < 3; i++) if (t >= PS[i][4]) q = i; m = clamp((t - PS[q][4]) / .15, 0, 1); i = PS[q]; p.dir = i[2] > i[0] ? 1 : -1; h.set('dash'); p.x = c.x + lerp(i[0], i[2], m); p.y = c.y - .7 + lerp(i[1], i[3], m); g.kick = .6; if (ev === q && m > .5) { ev++; claw([.50, .42, .95][q] * (q === 1 ? 1 : -1), p.dir, 1); } }
        else { m = clamp((t - T0 + .22) / .22, 0, 1); p.dir = 1; h.set('dash'); p.x = c.x + lerp(-5.2, -1.6, m * m); p.y = c.y - .75 + (1 - m) * .5; g.kick = 1; }
      } else {
        m = eo(clamp(t / .34, 0, 1)); if (t < T0 - .22) { p.x = lerp(x0, hx, m); p.y = lerp(y0, hy, m) + Math.sin(t * 3) * .10; h.set('glide'); } else { m = clamp((t - T0 + .22) / .22, 0, 1); m = m * m; h.set('dash'); p.x = lerp(hx, c.x - 1.6, m); p.y = lerp(hy, c.y - .75, m); g.kick = 1; }
        if (k === 'comet') { while (ev < 13 && t > .42 + ev * .088) { ev++; comet(c.x + rnd(-2.6, 2.0), c.y + rnd(-1.7, 1.2), rnd(5.0, 7.4), 0); g.kick = .35; } if (ev === 13 && t > T0 - .37) { ev = 14; comet(c.x, c.y, 13, 1); } }
      }
      if (t >= T0 && !hit) { end(); boom(); }
    };

    function boom() {
      var i; g.kick = 1.2;
      if (k === 'fire') { sp('brs', 7, { x: c.x, y: c.y, z: z1, s: 9.5, d: .75, a: 1.2, g0: .22, g1: 1.12, rv: .5 }); sp('brs', 1, { x: c.x, y: c.y, z: z1 - .2, s: 11.5, d: .85, a: 1, g0: .2, g1: 1.15, rv: -.4 }); W.fx(e, 'pillar', { x: c.x, y: c.y + 1.8, z: -.2, s: 11, d: 1.0, hold: 1, a: 1.0, c: '#ff8a2a' }); rings('#ff9a3a', '#ffe27a', 6.4); burst(64, ['#ff8a2a', '#ffc24a', '#ff5a2a'], 4, 7, -2); }
      else if (k === 'claw') { claw(-.62, 1, 1.18); claw(.62, -1, 1.18); sp('brs', 11, { x: c.x, y: c.y, z: z1, s: 7.4, d: .55, a: 1.0, c: '#a9b8ff', ca: .5, g0: .3, g1: 1.12, rv: 2 }); rings('#bcd0ff', '#ffffff', 5.6); burst(54, ['#dfe9ff', '#8fb4ff', '#ffffff'], 3, 8, 3); }
      else if (k === 'comet') { sp('brs', 13, { x: c.x, y: c.y, z: z1, s: 12, d: .75, a: 1.2, g0: .22, g1: 1.12 }); sp('brs', 12, { x: c.x, y: c.y, z: z1 - .2, s: 13, d: .95, a: 1.05, g0: .2, g1: 1.15 }); W.fx(e, 'star', { x: c.x, y: c.y, z: z1, s: 12, d: .6, rv: 1.6, a: 1.1, ro: 12, c: '#9fdcff' }); W.fx(e, 'pillar', { x: c.x, y: c.y + 1.8, z: -.2, s: 11, d: 1.0, hold: 1, a: .9, c: '#9fdcff' }); rings('#9fdcff', '#ffe9a8', 7.2); burst(72, ['#9fdcff', '#ffffff', '#ffe9a8'], 3, 9, 3); }
      else { sp('brs', 7, { x: c.x, y: c.y, z: z1, s: 11, d: .8, a: 1.2, g0: .22, g1: 1.12 }); sp('brs', 9, { x: c.x, y: c.y, z: z1 - .2, s: 13, d: 1.1, a: 1.05, g0: .2, g1: 1.15, rv: .4 }); for (i = -1; i < 2; i++) W.fx(e, 'pillar', { x: c.x + i * 2.7, y: c.y + 2.2, z: -.3, s: i ? 9 : 14, d: 1.25, hold: 1, a: i ? .8 : 1.05, c: '#ffd257' }); for (i = 0; i < 5; i++) (function (i) { g.after(i * .06, function () { W.fx(e, 'feather', { x: c.x + rnd(-2.6, 2.6), y: c.y + rnd(-1, 2.2), z: z1 + i * .08, s: 6 + i, d: 1.0, rv: i % 2 ? 2.2 : -2.2, a: 1.05, g0: .6, g1: 1.2, ro: 12 }); }); })(i); rings('#ffd257', '#ffffff', 8.2); e.ring({ x: c.x, y: by + .12, z: 0 }, 6, { c: '#ffe6a0', m: .7 }); burst(80, ['#ffd257', '#fff0b8', '#ffffff'], 0, 9, 3); burst(26, ['#ffe6a0', '#ffffff'], 5, 5, 1.4); }
    }

    /* 特效自己的時間（主角落地以後還會慢慢散掉）*/
    u.t = 0; g.uc = lin({ fire: '#ff9a3a', claw: '#bcd0ff', comet: '#9fdcff', sword: '#ffd257' }[k]);
    u.f = function (dt) {
      u.t += dt; var s = u.t, i, a, r, m;
      if (k === 'fire' && s < T0) {
        m = clamp((s - .86) / (T0 - .86), 0, 1); r = m * m * .6 + m * .4; B.s = eo(clamp((s - .10) / .62, 0, 1)) * (1 + .05 * Math.sin(s * 30)) * (1 + .25 * m); B.x = lerp(p.x + .2, c.x - .2, r); B.y = lerp(p.y + 3.0, c.y + .1, r) + Math.sin(r * PI) * .5; if (m > 0) { B.x = lerp(hx + .2, c.x - .2, r); B.y = lerp(hy + 3.0, c.y + .1, r) + Math.sin(r * PI) * .5; } B.z = lerp(.5, z1, r);
        if (m > 0 && !u.tl) { u.tl = 1; (function (a) { sp('comet', 0, { x: B.x, y: B.y, z: .3, s: 11, sy: .46, r: a, d: T0 - .86, a: 1.05, c: '#ff7a1c', ca: .7, g0: 1, g1: 1, in: .1, out: .1, at: function (q) { q.x = B.x - Math.cos(a) * 3.3; q.y = B.y - Math.sin(a) * 3.3; } }); })(Math.atan2(c.y - hy - 2.9, c.x - hx)); }
        for (i = 0; i < 6; i++) { a = rnd(0, TAU); r = m > 0 ? rnd(.2, 1.4) : rnd(1.6, 3.4); if (m > 0) e.p(B.x + Math.cos(a) * r, B.y + Math.sin(a) * r, B.z + rnd(-.4, .6), rnd(-7, -2), rnd(-1, 2.5), 0, rnd(.35, .8), rnd(.3, .8), hot(pick(['#ff8a2a', '#ffc24a', '#ff5a2a']), 1.3), 4, -1.4, 1); else e.p(B.x + Math.cos(a) * r, B.y + Math.sin(a) * r, .5 + rnd(-.4, .4), -Math.cos(a) * r * 2.5, -Math.sin(a) * r * 2.5, 0, .38, rnd(.2, .5), hot(pick(['#ff8a2a', '#ffd27a']), 1.4), i % 3 ? 4 : 0, 0, 0); }
        if (Math.floor(s * 12) !== u.lt) { u.lt = Math.floor(s * 12); e.light({ x: B.x, y: B.y, z: 2 }, '#ff9a3a', 26 * B.s, 11, .14); }
      }
      if (k === 'sword' && s < T0) for (i = 0; i < 4; i++) { a = rnd(0, TAU); r = rnd(1, 4.4); e.p(c.x + Math.cos(a) * r, by + rnd(0, .6), Math.sin(a) * r * .5, 0, rnd(3, 8), 0, rnd(.6, 1.1), rnd(.10, .34), hot(pick(['#ffd257', '#fff0b8']), 1.4), i % 2 ? 0 : 3, 0, 0); }
      W.sprUp(e, dt); if (s > T0 + 1.35) { u.f = null; u.tl = 0; off(g); }
    }; u.tl = 0;
  };
  function off(g) { (g.u3 || []).forEach(function (s) { if (s.q) { s.q = null; s.o.visible = false; } }); g.u3 = []; }
  var EN0 = P.enter; P.enter = function (z) { off(this); return EN0.call(this, z); };
})();
