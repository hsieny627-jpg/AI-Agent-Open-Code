/* world1/run5.js — 《World One》奇幻地方的新玩法：大怪獸從後面追（老師 2026-12-26 訊息 64）
   海裡 ＝ 深海龍、天上 ＝ 機械飛龍或深海龍（老師「反派」資料夾的圖，切圖程式 world1/tools/raid/beast.py）
   ① 牠先從後面游過去（影子），再從左邊衝出來大吼 ② 手指帶著主角逃：吃星輪、砍石柱、躲開咬過來的嘴巴 ③ 停下來排句子：點對一個字就跑遠一點，想很久牠會慢慢靠近（不會真的咬到）
   ④ 結尾兩種：用時鐘魔法變成朋友，騎在牠頭上衝出去；或一劍打爆機械飛龍
   🔒 想答案的時候：鏡頭不動、畫面不震、怪獸只在左邊，字在右邊 */
(function () {
  'use strict';
  var T = THREE, W = window.W1; if (!W || !W.SKYM || !W.RN || !W.RN.Debris) return;
  var U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, ss = W.ss, rnd = U.rnd, pick = U.pick || function (L) { return L[Math.floor(Math.random() * L.length)]; }, P = W.Game.prototype, H = W.SKYH, M = W.SKYM, N = W.RN, X1 = H.X1, Y1 = H.Y1, kf = N.kf;

  /* sc 多大；mo ＝ 嘴巴離中心多遠（面向右）；sit ＝ 主角騎在哪裡（切圖的點）；lg ＝ 咬的時候頭往前伸多少；hi ＝ 近看用的清楚大圖（2048✕1024）*/
  var CF = {
    levi: { sc: 1.25, mo: [3.66, 1.19], ol: [.28, .80, 1, .40], say: 'SWIM!', c: 'ice', nm: '深海龍 來了！', sit: ['hd', 190, 118], end: ['ride'], fx: '#7fe9ff', lg: 2.45 },
    dragon: { sc: 2.15, mo: [3.84, 5.0], ol: [1, .40, .24, .42], say: 'FLY!', c: 'fire', nm: '機械飛龍 來了！', sit: ['n2', 212, 196], end: ['ride', 'boom'], fx: '#ff8a5a', hi: 'dragonh', lg: 1.75 }
  };
  /* 深海龍身上那一條光：一顆一顆的光沿著它往尾巴流 */
  var GL = [[190, 213], [216, 221], [250, 250], [272, 286], [286, 330], [302, 373], [360, 398], [410, 399], [470, 398], [520, 388], [560, 366], [600, 346], [650, 340], [697, 347], [752, 360], [800, 377], [850, 391], [900, 395], [952, 388], [1002, 374]], GS = [0], GT = 0;
  (function () { for (var i = 1; i < GL.length; i++) { GT += Math.hypot(GL[i][0] - GL[i - 1][0], GL[i][1] - GL[i - 1][1]); GS.push(GT); } })();
  function onLine(u) { var d = u * GT, i = 1; while (i < GS.length - 1 && GS[i] < d) i++; var k = (d - GS[i - 1]) / (GS[i] - GS[i - 1]); return [lerp(GL[i - 1][0], GL[i][0], k), lerp(GL[i - 1][1], GL[i][1], k)]; }
  function body(b) {
    W.beastDraw(b.p, this, this.a, b.o, b.B); if (b.k !== 'levi' || b.lu < .6) return; var c = this, i, n = 30, u, q, p, r = .105 * b.sc, k, R = c.R, a;
    for (i = 0; i < n; i++) { u = (i / n + b.t * .16) % 1; q = onLine(u); p = b.p.pt('bd', q[0], q[1], c, b.o); k = .5 + .5 * Math.sin(b.t * 5 + i * 1.7); a = Math.min(1, u * 8, (1 - u) * 8) * (.55 + .45 * k); c.quad(c.d, 0, 0, 1, 1, p[0], p[1], p[2], R.x * r, 0, R.z * r, 0, r, 0, i % 3 ? .35 : .85, i % 3 ? .95 : .45, 1, a, 1); }
  }
  function put(g, b) { var c = b.c, m = g.e.cam[0].matrixWorld.elements, l = Math.sqrt(m[0] * m[0] + m[2] * m[2]) || 1; c.L.length = 0; if (b.on && b.ready() && b.o) { c.R.set(m[0] / l, 0, m[2] / l); c.U.set(0, 1, 0); c.add(b.z, body, b); } c.end(); }
  function hide(b) { if (b) { b.c.L.length = 0; b.c.end(); } }
  /* 一根石柱：幾塊石頭疊起來；up ＝ 從上面掛下來 */
  function pillar(z, x, up, por) { var L = [], n = por ? up ? 10 : 6 : up ? 6 : 5, i, y = up ? Y1 + (por ? 13 : 8.4) : Y1 - (por ? 6 : 4.6), r; for (i = 0; i < n; i++) { r = rnd(.92, 1.22) * (i === n - 1 ? .82 : 1); L.push(z.rk.add({ px: x + rnd(-.18, .18), py: y + (up ? -1 : 1) * (i * 1.22), pz: rnd(-.5, .1), s: r, sx: r * 1.12, wq: 0 })); L[i].w = 0; } return { x: x, y0: up ? Y1 + 1.6 : Y1 - 6, y1: up ? Y1 + 14 : Y1 + 1.2, L: L, on: 1 }; }

  M.chase = {
    n: '大怪獸追來了', nd: 1, go: function (g, z) {
      var p = g.p, h = g.hero, por = g.e.W < g.e.H, k = z.n === 'sea' ? 'levi' : W.bag('chb', ['levi', 'dragon']), C = CF[k], b = z.b = new N.Bst(g, k, { sc: C.sc, z: -1.1, ol: C.ol, c: C.hi ? W.beastC(g.e, k, { ro: 3, dt: 1, bend: 1, id: 'hi', hi: C.hi }) : undefined }), db = z.db = new N.Debris(g, 80), gb = z.gb = k === 'dragon' ? new N.Debris(g, 60, 'gear') : null, rk = z.rk = new N.Rocks(g, 44), e = 0, ev = 0, q0 = 0, free, end, mx = -16, my = 1.0, tx = -16, ty = 1.0, bt = -1, bn = 0, nb = 0, fl = 0, end1 = C.end.length > 1 ? W.bag('che', C.end) : C.end[0], jx, jy, gt = null;
      if (C.hi) { b.B = Object.create(W.BOT[k]); b.B.W = 2048; b.B.H = 1024; } if (C.end.length > 1) W.shT('brs');
      z.C = C; z.k0 = k; z.pl = []; var sh = U.lin ? new T.Color(z.L.li[3]) : null, sm = Math.max(sh.r, sh.g, sh.b, .02); sh = [sh.r, sh.g, sh.b].map(function (v) { return .10 + .46 * Math.pow(v / sm, .6); });   /* 影子的顏色 ＝ 這個地方暗的地方的顏色 */ z.v = z.vt = 9; z.D = z.Dt = 13.2; z.ph = 'i'; z.pan = .08; z.cx = por ? 0 : .4; z.cy = por ? 1.4 : .35; z.hx = 1.6; z.hy = .7; p.x = z.bx - 8; p.y = Y1 + 1.6; z.gp = 2.8; H.sideCam(g, z);
      /* 影子：從右邊游到左邊，在很後面 */
      b.sg = 1; b.sc = C.sc * 1.9; b.z = -9; b.lu = .30; b.q.fly = 1;
      free = function (sec, n) { var i, L; z.ph = 'f'; z.ft = 0; z.fs = sec; z.vt = 12; z.Dt = 12.6; g.tw(z, 'cx', por ? -.6 : -1.1, .6); g.tw(z, 'cy', por ? 1.4 : .35, .6); z.hx = por ? .9 : 1.5; z.hy = .5; tx = por ? -4.0 : -4.3; bn = 1.1; N.hint(g, 'chase', '手指按住，帶著主角逃！'); L = H.coins(z.bx + 10, Y1 + .3); if (sec > 4) L = L.concat(H.coins(z.bx + 32, Y1 + .3)); g.coins = new W.Coins(g, L, .84); for (i = 0; i < n; i++) z.pl.push(pillar(z, z.bx + 18 + i * 13 + rnd(-1, 1), (i + (z.q % 2)) % 2, por)); };
      /* 點錯：一口咬過來 ➜ 掉進地宮 */
      z.bite = function () { bt = 0; nb = 1; };
      end = function () { z.ph = 'e'; e = 0; ev = 0; z.vt = 3; z.Dt = por ? 11.5 : 14.6; g.tw(z, 'cx', por ? -1.2 : -2.2, .9); g.tw(z, 'cy', por ? 1.0 : .5, .9); if (g.rd) { N.off(g); h.fly(W.bag('fw', (W.FWL || Object.keys(W.FW)), function (x) { return x !== g.wgk; })); } p.st = 'mode'; jx = p.x - z.bx; jy = p.y - Y1; };
      g.mode = function (dt) {
        var hx, hy, u, i, m, v0 = z.v; e += dt; N.adv(g, z, dt, z.ph === 'q' ? 3.2 : 2.4); if (z.s && z.ph === 'q') N.stick(g, z.s, z.v * dt); b.on = b.ready() ? 1 : 0;
        if (z.ph === 'i') {
          if (ev === 0) { u = e / 1.55; mx = lerp(17, -21, u); my = 2.6 - 1.2 * u; if (e > .45 && !z.w0) { z.w0 = 1; g.nova.face('wow'); g.wow('後面有東西！'); } if (u >= 1) { ev = 1; e = 0; b.sg = -1; b.sc = C.sc; b.z = -1.1; b.lu = 1; mx = -17; tx = -3.6; ty = 1.6; my = 1.6; } }
          else { b.ro = ss(.25, .42, e) * (1 - ss(1.15, 1.4, e)); if (ev === 1 && e > .34) { ev = 2; g.e.shake(.26); g.kick = 1; z.kf = 1; N.big(g, 'LOOK OUT!', { c: C.c, sec: 1.15, y: '27%', zh: '小心！' + C.nm }); g.e.ring({ x: z.bx + mx, y: Y1 + my, z: -.6 }, 6, { c: C.fx, m: .6 }); } if (ev === 2 && e > 1.5) { ev = 3; N.big(g, C.say, { sec: .8, y: '27%' }); free(6.2, 3); } }
        } else if (z.ph === 'f') {
          z.ft += dt; ty += (clamp(p.y + .9 - Y1, -1.0, 4.4) - ty) * kf(dt, 1.5);
          if (bt < 0 && z.ft < z.fs - 1.2) { bn -= dt; if (bn < 0) { bt = 0; nb = 0; bn = 1.15; } }
          if (z.ft > z.fs) { z.ph = 'w'; z.vt = 3.2; z.fid = undefined; z.dr = 0; z.kx = undefined; tx = por ? -4.9 : -5.6; ty = por ? .8 : 1.0; }
        } else if (z.ph === 'w') { if (z.v < 6.5 && bt < 0) { z.ph = 'q'; z.Dt = por ? 10.6 : 11.4; g.tw(z, 'cx', por ? .1 : -1.5, .5); g.tw(z, 'cy', por ? 2.2 : .30, .5); z.hx = por ? -2.0 : -2.9; z.hy = .1; z.gp = 2.2; q0 = g.t;
          H.ask(g, z, { scr: por ? [.13, .228, .93, .41] : [.47, .30, .96, .82], onTake: function () { var s = g.t - q0; q0 = g.t; z.v = Math.max(z.v, 14); z.gp = Math.min(3.5, z.gp + (s < 3.2 ? 1.2 : s < 6 ? .9 : .7)); b.hk = .6; m = mouth(); g.e.sparks({ x: m[0], y: m[1], z: -.4 }, 12, 6, C.fx, .3); }, onFull: function () { z.vt = 15; z.gp = 5; z.sp = 1; b.hk = 1; N.big(g, 'FASTER!', { sec: .9, y: '46%' }); g.xcoin(p.x + 2, p.y + 1, 12); }, after: function () { if (g.sky !== z) return; z.sp = 0; if (--z.q > 0) free(4.0, 2); else end(); } }); } }
        else if (z.ph === 'q') { if (!z.sp && bt < 0) z.gp = Math.max(k === 'dragon' ? 1.45 : 1.05, z.gp - dt * .085);   /* 飛龍的翅膀會往前揮 ➜ 留遠一點 */ if (bt < 0) { tx = z.hx - z.gp; ty = z.hy + (por ? .55 : .85); } }
        else if (z.ph === 'e') { finale(dt); }
        /* 咬：慢慢張大 ➜ 衝過去、合起來 ➜ 退回去 */
        if (bt >= 0) { u = bt; bt += dt * (bt < .34 ? (nb ? 1.15 : .62) : 1); b.at = bt; if (nb) { tx = p.x - z.bx - C.lg + .5; ty = p.y + (k === 'dragon' ? 1.6 : 1.0) - Y1; } if (u < .46 && bt >= .46) { m = mouth(); g.e.sparks({ x: m[0] + .2, y: m[1], z: .2 }, 26, 9, '#fff2c0', .32); g.e.ring({ x: m[0], y: m[1], z: 0 }, 2.6, { c: C.fx, m: .35 }); if (!nb) { if (p.x < m[0] + .7 && Math.abs(p.y + .9 - m[1]) < 1.7) { fl = .75; W.fx(g.e, 'star', { x: p.x, y: p.y + .9, z: .3, s: 5, d: .4, rv: 1, a: 1 }); g.pop('好險！', p.x + .6, p.y + 2.2, 'big'); } else if (z.fid !== undefined) { g.gain(3, { x: p.x, y: p.y + 1 }); } } } if (bt >= .8) bt = -1; }
        if (z.ph !== 'i' || ev > 0) { mx += (tx + (bt >= .30 && bt < .56 && !nb ? 1.5 : 0) - mx) * kf(dt, bt >= .30 && bt < .56 ? 13 : z.ph === 'i' ? 5.5 : z.ph === 'e' ? 3.2 : 2.2); my += (ty - my) * kf(dt, nb && bt >= 0 ? 9 : 3.0); }
        place(); b.up(dt, z.ph === 'e' && end1 === 'ride' && ev < 4 ? 4 : z.ph === 'q' ? 6 : 13); if (b.lu < .6) { b.o.r = sh[0]; b.o.g = sh[1]; b.o.b = sh[2]; b.o.ol = null; b.o.dk = 1; } trailFx(dt);
        /* 石柱：主角一劍砍過去、怪獸直接撞碎 */
        z.pl.forEach(function (o) { if (!o.on) return; var a = Math.abs(p.x - o.x) < 1.25 && p.y + .9 > o.y0 && p.y + .9 < o.y1, c = z.bx + mx > o.x - .4; if (a || c) smash(o, a); else if (o.x < z.bx - 16) kill(o); });
        db.up(dt); if (gb) gb.up(dt); rk.up(dt); if (W.sprUp) W.sprUp(g.e, dt); put(g, b); if (z.ph === 'e') return;
        /* 主角 */
        if (z.ph === 'f' && z.fid !== undefined && z.dr) { hx = clamp(z.fx1, -4.0, 5.0); hy = clamp(z.fy1, -2.2, 3.9); } else { hx = z.hx; hy = z.hy + Math.sin(z.t * 1.7) * .18; }
        if (z.ph === 'f' && g.in && (g.in.l || g.in.r || g.in.j)) { z.kx = clamp((z.kx || hx) + ((g.in.r ? 1 : 0) - (g.in.l ? 1 : 0)) * 8 * dt, -4, 5); hx = z.kx; if (g.in.j) hy = 3.6; }
        if (fl > 0) { fl -= dt; hx = Math.max(hx, 2.6); z.rl = (1 - fl / .75) * TAU; h.roll = (1 - fl / .75) * 360; if (fl <= 0) { z.rl = 0; h.roll = 0; } }
        H.steer(g, z, dt, z.bx + hx, Y1 + hy, z.ph === 'f' ? 6.5 : 4);
      };
      function place() { b.x = z.bx + mx - C.mo[0] * (b.sg < 0 ? 1 : -1) * b.sc / C.sc; b.y = Y1 + my - C.mo[1] * b.sc / C.sc; }
      function mouth() { return [z.bx + mx + (bt > .4 && bt < .6 ? C.lg : 0), Y1 + my]; }
      function kill(o) { o.on = 0; o.L.forEach(function (r) { var i = rk.L.indexOf(r); if (i >= 0) rk.L.splice(i, 1); }); }
      function smash(o, me) { o.L.forEach(function (r) { db.add(r.px, r.py, r.pz, 5, me ? 7 : 9, .30, { vx: me ? 6 : 13, vy: 2.5 }); }); kill(o); var y = me ? p.y + .9 : Y1 + my; g.e.ring({ x: o.x, y: y, z: 0 }, 3.4, { c: me ? '#ffe27a' : C.fx, m: .4 }); g.e.sparks({ x: o.x, y: y, z: .2 }, 18, 9, me ? '#ffe27a' : '#cfeaff', .34); if (me) { p.sl = p.slm = .34; h.sk = 0; W.fx(g.e, 'slash', { x: o.x, y: y, z: .4, s: 6.5, d: .34, r: rnd(-.6, .6), a: 1.2, g0: .7, g1: 1.05 }); g.gain(2, { x: o.x, y: y }); } else if (z.ph === 'f') { g.e.shake(.07); } }
      /* 海裡 ＝ 泡泡；天上 ＝ 火星、煙 */
      function trailFx(dt) { if (!b.on || !b.p || !b.o || b.lu < .6) return; z.tf = (z.tf || 0) + dt * (z.v > 7 ? 34 : 14) * (g.e.q > 1 ? 1 : .5); while (z.tf > 1) { z.tf -= 1; var s = z.n === 'sea', q = k === 'levi' ? b.p.pt('bd', rnd(340, 1250), rnd(250, 430), b.c, b.o) : b.p.pt('bd', rnd(160, 560), rnd(400, 560), b.c, b.o); g.e.p(q[0], q[1], -1.0 + rnd(-.3, .5), -z.v * .35 + rnd(-1, 1), s ? rnd(.6, 2) : rnd(-.6, .8), 0, rnd(.6, 1.2), s ? rnd(.10, .26) : rnd(.08, .2), lin(s ? '#bff4ff' : k === 'levi' ? pick(['#7fe9ff', '#c79aff']) : pick(['#ff7a4a', '#ffd257'])).multiplyScalar(s ? .8 : 1.3), s ? 6 : k === 'levi' ? 0 : 1, s ? -1.2 : .4, .8); } }

      /* ===== 結尾 ===== */
      function finale(dt) {
        var u, s, w, i; p.vx = z.v; p.vy = 0; p.dir = 1;
        if (end1 === 'ride') {
          /* 主角飛到前面，轉身，時鐘魔法把牠定住 ➜ 變成朋友 ➜ 跳到牠頭上 ➜ 衝出去 */
          if (e < 2.05) { u = ss(0, .7, e); p.x = z.bx + lerp(jx, por ? 1.9 : 3.0, u); p.y = Y1 + lerp(jy, 1.0, u) + Math.sin(z.t * 1.7) * .12; h.pit = 0; h.set(e < .55 ? 'glide' : e < 1.5 ? 'win' : 'glide'); p.look = e > .55 ? -1.0 : undefined; tx = por ? -2.4 : -2.2; ty = 1.3; }
          if (ev === 0 && e > .55) { ev = 1; W.fx(g.e, 'clock', { x: z.bx + tx - 2.4, y: Y1 + ty - (k === 'levi' ? .2 : 1.6), z: .4, s: 10, d: 1.5, rv: 3, a: 1.15, ro: 9 }); g.e.ring({ x: z.bx + tx - 1, y: Y1 + ty, z: .2 }, 6, { c: '#ffe27a', m: .7 }); g.e.light({ x: z.bx + tx, y: Y1 + ty + 1, z: 3 }, '#ffe27a', 60, 22, .8); g.wow('時鐘魔法！'); }
          b.lay = ss(.7, 1.1, e) * (1 - ss(2.3, 2.7, e)) * .8; if (ev === 1 && e > 1.15) { ev = 2; N.big(g, 'FRIENDS!', { c: 'ice', sec: 1.15, y: por ? '26%' : '17%' }); g.nova.face('happy'); N.conf(g, z.bx + tx + 1, Y1 - 1, 34); g.xcoin(z.bx + 2, Y1 + 2, 18); }
          if (ev === 2 && e >= 2.05) { ev = 3; jx = p.x - z.bx; jy = p.y; h.jumpTo(); }
          s = b.p && b.p.M && b.p.M.bd ? b.p.pt(C.sit[0], C.sit[1], C.sit[2], b.c, b.o) : [z.bx, Y1, 0];
          if (ev === 3) { u = clamp((e - 2.05) / .50, 0, 1); p.x = lerp(z.bx + jx, s[0], u); p.y = lerp(jy, s[1] - .44, u) + Math.sin(u * PI) * 1.7; p.z = 0; h.set(u < .3 ? 'jump' : u < .75 ? 'spin' : 'fall'); h.pit = u < .75 ? -clamp((u - .2) / .55, 0, 1) * 360 : 0; p.look = undefined; if (u >= 1) { ev = 4; h.pit = 0; b.ro = 1; g.kick = 1; z.kf = 1; N.big(g, 'GO!', { sec: .8, y: '17%' }); z.t4 = e; W.fx(g.e, 'star', { x: s[0], y: s[1], z: .3, s: 6, d: .5, rv: 1, a: 1.1 }); } }
          if (ev >= 4) { u = e - z.t4; b.ro = 1 - ss(.55, .8, u); z.vt = 15; z.Dt = por ? 13 : 16.5; w = u * u; tx = lerp(por ? -2.4 : -2.2, por ? 5.4 : 9.6, Math.pow(ss(.25, 1.55, u), 1.5)); ty = 1.3 + Math.sin(u * 2.4) * 1.3 * ss(.2, .8, u); mx = tx; my = ty; place(); p.x = s[0] + (z.v * dt); p.y = s[1] - .44; p.z = 0; h.set('ride'); p.look = undefined; h.pit = 0; if (u > 1.02 && ev === 4) { ev = 5; g.iris({ c: z.L.ir, a: .5, h: .05, b: .5, x: .80, y: .44 }, function () { g.skyOff(); h.big = 0; h.pit = h.roll = 0; p.z = 0; p.look = undefined; p.st = 'play'; g.nextG(z.k); }); } }
        } else {
          /* 一劍打爆：轉身衝過去 ➜ 大刀光 ➜ 一路爆炸往下掉 ➜ 星幣雨 */
          tx = por ? -2.6 : -2.4; ty = 1.4;
          if (ev === 0) { u = ss(0, .6, e); p.x = z.bx + lerp(jx, 3.2, u); p.y = Y1 + lerp(jy, 1.6, u); h.set('glide'); p.look = e > .45 ? -1.1 : undefined; if (e > .85) { ev = 1; z.ax = p.x - z.bx; z.ay = p.y; b.ro = 1; g.wow('一劍打爆！'); N.big(g, 'BREAK!', { c: 'fire', sec: .8, y: '26%' }); } }
          else if (ev === 1) { u = clamp((e - .85) / .42, 0, 1); p.look = undefined; p.dir = -1; p.x = z.bx + lerp(z.ax, -5.6, u * u); p.y = lerp(z.ay, Y1 + 1.4, u); h.set('spin'); h.pit = -u * 720; if (u > .55 && !z.hit) { z.hit = 1; b.ro = 0; b.hk = 1; g.stop = .12; g.ts = .32; g.tw(g, 'ts', 1, .55); g.e.shake(.30); W.fx(g.e, 'slash', { x: z.bx - 4.2, y: Y1 + 2.2, z: .8, s: 14, d: .55, r: .5, a: 1.3, g0: .7, g1: 1.05, ro: 38 }); W.fx(g.e, 'star', { x: z.bx - 3.8, y: Y1 + 2, z: .8, s: 12, d: .7, rv: .6, a: 1.2 }); } if (u >= 1) { ev = 2; z.t2 = e; h.pit = 0; } }
          if (ev === 2) { u = e - z.t2; p.dir = 1; p.x = z.bx + lerp(-5.6, 2.6, ss(.05, .9, u)); p.y = Y1 + 1.4 + Math.sin(ss(0, .9, u) * PI) * 1.6; h.set(u < .8 ? 'glide' : 'win'); p.look = u > .8 ? .7 : undefined; z.nx = (z.nx || 0) - dt; b.hk = Math.max(b.hk, .7 - u * .3); b.lay = ss(.1, .9, u); b.rot = -.5 * ss(.2, 1.5, u); tx = -2.4 - 5 * ss(.4, 1.7, u); ty = 1.4 - 8 * ss(.5, 1.7, u); mx = tx; my = ty; if (z.nx <= 0 && u < 1.35 && b.p && b.p.M && b.p.M.bd) { z.nx = .13; w = b.p.pt('bd', rnd(180, 560), rnd(390, 560), b.c, b.o); W.spr(g.e, 'brs', pick([7, 7, 7, 1]), { x: w[0], y: w[1], z: .4, s: rnd(4.2, 6.6), d: .62, r: rnd(0, 6), rv: rnd(-.6, .6), a: 1.2, g0: .22, g1: 1.1, out: .6 }); g.e.light({ x: w[0], y: w[1], z: 2.5 }, '#ffb060', 40, 16, .3); for (i = 0; i < 6; i++) g.e.p(w[0] + rnd(-.6, .6), w[1] + rnd(-.6, .6), rnd(0, .8), rnd(-3, 3), rnd(-1, 5), rnd(-1, 1), rnd(.6, 1.2), rnd(.3, .7), lin(pick(['#ff9a4a', '#ffd257', '#ff5a2a'])).multiplyScalar(1.4), 4, -1, 1.2); gb.add(w[0], w[1], 0, 8, 9, .34, { vy: 4 }); db.add(w[0], w[1], 0, 5, 8, .22, { vy: 4 }); } if (u > .55 && !z.gd) { z.gd = 1; N.big(g, 'GREAT!', { sec: 1.1, y: '36%' }); g.xcoin(p.x + 1, p.y + 1, 22); g.nova.face('happy'); } if (u > 1.75) { ev = 3; b.on = 0; p.look = undefined; p.st = 'play'; b.gone = 1; z.v = z.vt = 4; z.ph = 'o'; g.skyOut(); } }
          if (b.gone) b.on = 0;
        }
      }
    },
    /* 離開的時候：碎片繼續掉 */
    fly: function (g, z, dt) { if (z.db) z.db.up(dt); if (z.gb) z.gb.up(dt); if (W.sprUp) W.sprUp(g.e, dt); },
    end: function (g, z) { hide(z.b); g.hero.roll = 0; }
  };
  /* 點錯：牠一口咬過來，再掉進地宮 */
  var WR = P.wrong; P.wrong = function (sec) { var z = this.sky; if (z && z.m === M.chase && z.bite && z.ph === 'q') { z.bite(); sec = Math.max(sec === undefined ? .42 : sec, .50); } return WR.call(this, sec); };
})();
