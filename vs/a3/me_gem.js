/* vs/a3/me_gem.js — 💎 水晶連線（我就是主角）：手指在下面連哪裡，主角的手就在空中畫一樣的線；連到對的字 ➜ 水晶從法陣射出去；連完一句 ➜ 畫一個圓 ➜ 大招（三種輪流），水晶換一種顏色 */
(function (A3) {
  'use strict';
  var ME = A3.ME; if (!ME || !ME.Beam) return; var W = window.W1, T = window.THREE, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, eo = ME.eo, io = ME.io, lit = ME.lit;
  var LV = [['冰晶', ''], ['紫晶', '#a98bff'], ['翡翠', '#4dffb0'], ['紅寶石', '#ff6a9a'], ['黃金水晶', '#ffd24a'], ['星鑽', '#c8f4ff']], CW = 384, CH = 240, PW = 1.52, PH = .95;

  /* ===== 空中的水晶圖：跟下面作答區一模一樣的位置，手指畫什麼，空中就出現什麼 ===== */
  function Holo(g, f) { var q = this, c = q.cv = document.createElement('canvas'); c.width = CW; c.height = CH; q.c = c.getContext('2d'); q.g = g; q.f = f; q.t = new T.CanvasTexture(c); q.t.colorSpace = T.SRGBColorSpace; q.t.generateMipmaps = false; q.t.minFilter = T.LinearFilter; q.m = W.shm({ nb: 1, add: 1, tr: 1, side: T.DoubleSide, u: { t: q.t, uA: 0, uF: f.d > 0 ? 0 : 1 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uA,uF;', f: 'vec2 u=vUv;if(uF>.5)u.x=1.-u.x;vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*uA*1.25,0.);' }); q.o = new T.Mesh(new T.PlaneGeometry(PW, PH), q.m); q.o.frustumCulled = false; q.o.renderOrder = 33; g.e.S.add(q.o); q.a = 0; q.n = 0; }
  Holo.prototype.pt = function (x, y) { var g = this.g, s = this.f.s, x0 = s.k ? g.hw : 0; return [clamp((x - x0) / g.hw, .02, .98), clamp((y - s.cy0) / (g.y1 - s.cy0), .02, .98)]; };
  /* 作答區的一點 ➜ 空中的位置 */
  Holo.prototype.at = function (x, y) { var p = this.pt(x, y); return this.f.at(.22 + (p[0] - .5) * PW, 1.44 - (p[1] - .5) * PH, 1.02); };
  Holo.prototype.up = function (dt) {
    var q = this, g = q.g, f = q.f, s = f.s, A = s.A || {}, c = q.c, on = g.need(s) && !f.act && !f.lie || A.end && g.t - A.end < .35, i, p, a, me = q, col = f.fx, L; q.a += ((on ? 1 : 0) - q.a) * ME.kf(dt, 10); q.o.position.copy(f.at(.22, 1.44, 1.02)); q.o.visible = q.a > .02; q.m.uniforms.uA.value = q.a; if (!q.o.visible || (++q.n & 1)) return;
    var hexa = function (x, y, r, w, st, fl) { c.beginPath(); for (i = 0; i < 6; i++) { a = i / 6 * TAU; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); if (fl) { c.fillStyle = fl; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = w; c.stroke(); } };
    c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, CW, CH); c.lineCap = c.lineJoin = 'round';
    s.tiles.forEach(function (z) { if (z.dead) return; p = me.pt(z.x, z.yy); c.globalAlpha = .55; hexa(p[0] * CW, p[1] * CH, 15, 3, col, 'rgba(255,255,255,.10)'); });
    L = (A.L || []).map(function (z) { p = me.pt(z[0], z[1]); return [p[0] * CW, p[1] * CH]; }); if (L.length > 1) [[22, .22], [11, .55], [4, 1]].forEach(function (w, j) { c.globalAlpha = w[1]; c.strokeStyle = j < 2 ? col : '#fff'; c.lineWidth = w[0]; c.beginPath(); L.forEach(function (z, i) { c[i ? 'lineTo' : 'moveTo'](z[0], z[1]); }); c.stroke(); });
    (A.N || []).forEach(function (z) { p = me.pt(z[0], z[1]); c.globalAlpha = 1; hexa(p[0] * CW, p[1] * CH, 19, 4, '#fff', col); }); c.globalAlpha = 1; q.t.needsUpdate = true;
  };

  /* 一顆水晶從空中射向對手 */
  function shard(g, f, from, o) { var o1 = f.fo, m = ME.crys(g, 'shard', f.fx); o = o || {}; ME.fly(g, m, from, o1.at(rnd(-.1, .1), 1.2 + rnd(-.12, .12), .12), o.t || .24, { s: o.s || .30, sp: 7, c: f.fx, ez: 1, hit: o.hit }); return m; }
  function hit(g, f, p, k, dmg, t) { var o = f.fo; ME.spark(g, p, f.fx, k); ME.shatter(g, p, f.fx, 6 + Math.round(6 * k), 2.6); o.hurt(k); if (dmg) g.hit(o.s, dmg, ME.wp(f), { v: f.k, num: t || 0 }); }

  /* 大招一：七顆水晶從法陣旁邊冒出來，從四面八方飛過去打中對手 */
  function fan(g, f, done) { var o = f.fo, R = f.rg, N = 7, L = [], i; f.play('chg', { f: 0, sp: 1.6, bt: .1, lp: 1 });
    for (i = 0; i < N; i++) (function (i) { var a = i / N * TAU + .4, c = Math.cos(a), n = Math.sin(a), m = ME.crys(g, 'shard', f.fx), p = f.at(.16 + c * .92, 1.46 + n * .80, 1.0); m.position.copy(p); m.rotation.set(-Math.PI / 2, 0, 0); m.scale.setScalar(.001); L.push(m); g.after(.03 * i, function () { ME.spark(g, p, f.fx, .4); g.anim(0, .16, function (z) { m.scale.setScalar(.27 * eo(z)); m.rotation.z = z * 3; }); });
      g.after(.44 + i * .065, function () { if (i === 0) f.play('bls', { f: 4, sp: 1.2, bt: .06, nx: 'gd' }); ME.fly(g, m, p, o.at(rnd(-.12, .12), 1.2 + rnd(-.2, .2), .12), .30, { s: .34, sp: 6, c: f.fx, ez: 1, h: n * .85, w: f.d * -c * 1.15, hit: function (b) { hit(g, f, b, .9, 5); if (i === N - 1 && !o.lie) { ME.shatter(g, b, f.fx, 18, 3.6); o.launch(1.15); } } }); }); })(i);
    g.anim('ut' + f.k, .44, function (z) { R.k = 1 + .22 * io(z); R.sp = 1 + 9 * z; }); g.after(1.25, function () { back(g, f, done); }); }
  /* 大招二：水晶從地上一根一根長出來，一直長到對手腳下 */
  function spikes(g, f, done) { var o = f.fo, i, N = 6; f.play('crh', { f: 0, sp: 1.6, bt: .08, nx: 'gd' }); for (i = 0; i < N; i++) (function (i) { g.after(.20 + i * .07, function () { var k = i / (N - 1), h = lerp(.45, 1.5, k), j, L = [], P = f.at(lerp(.25, .15, k), 0, lerp(.9, ME.Z * 2 - .1, k)); P.x = lerp(P.x, o.h.x, k); P.y = 0; for (j = 0; j < 3; j++) { var m = ME.crys(g, 'spike', f.fx), a = j / 3 * TAU + i; m.position.set(P.x + (j ? Math.cos(a) * .20 : 0), 0, P.z + (j ? Math.sin(a) * .20 : 0)); m.rotation.set(rnd(-.22, .22) + (j ? Math.sin(a) * .35 : 0), rnd(0, 3), rnd(-.22, .22) - (j ? Math.cos(a) * .35 : 0)); m.hh = h * (j ? .55 : 1); m.ww = .34 * (j ? .7 : 1) * (.7 + k * .5); L.push(m); } ME.shatter(g, V(P.x, .1, P.z), f.fx, 5, 2.2); g.anim(0, .13, function (z) { L.forEach(function (m) { m.scale.set(m.ww, m.hh * eo(z), m.ww); }); }, function () { if (i === N - 1) { hit(g, f, o.at(0, 1.0, .1), 1.6, 34); if (!o.lie) o.launch(1.3); } g.anim(0, .5, function (z) { }, function () { L.forEach(function (m) { ME.shatter(g, V(m.position.x, m.hh * .5, m.position.z), f.fx, 4, 1.8); ME.kill(g, m); }); }); }); }); })(i); g.after(1.05, function () { back(g, f, done); }); }
  /* 大招三：天上掉下來一顆大水晶 */
  function meteor(g, f, done) { var o = f.fo, m = ME.crys(g, 'shard', f.fx), a = o.at(1.1, 5.4, 2.4), b = o.at(0, .62, .42); m.scale.setScalar(.01); f.play('swu', { f: 0, to: 34, sp: 1.3, bt: .1, nx: 'gd' }); g.after(.32, function () { ME.fly(g, m, a, b, .32, { s: .72, sp: 4, c: f.fx, ez: 1, hit: function (p) { hit(g, f, o.at(0, 1.1, .1), 1.8, 34); ME.shatter(g, V(p.x, .5, p.z), f.fx, 26, 4.2); g.e.ring({ x: p.x, y: .05, z: p.z }, 1.7, { c: f.fx, m: .4 }); if (!o.lie) o.launch(1.25); } }); }); g.after(1.0, function () { back(g, f, done); }); }
  function back(g, f, done) { var R = f.rg, k = R.k; g.anim('ut' + f.k, .22, function (z) { R.k = lerp(k, 1, z); R.sp = 1; }, function () { f.act = 0; f.stand(.2); if (f.lv < 5) f.weapon(f.lv + 1, 1); done(); }); }
  var ULT = [fan, spikes, meteor];

  ME.def('me_gem', { name: '💎 水晶連線', act: 'link', place: 'sea', dk0: .50, ug: 'ring', bare: 1, s3: '連完一句 ➜ <u>畫一個圓</u>，發大招！',
    lvl: function (g, f, n, show) { var q = LV[n]; f.lv = n; f.fx = q[1] || f.h.K.fx; f.fx2 = '#ffffff'; if (show) { g.pop(q[0], f.at(.55, 2.02, 0), { v: f.k, c: '#ffffff', nc: f.fx, m: 1.5, fs: Math.max(24, g.fs * .62) }); ME.spark(g, f.at(.16, 1.42, .95), f.fx, .9); } },
    stage2: function (g) { g.F.forEach(function (f, i) { f.ho = new Holo(g, f); f.rg = new ME.Ring(g, f, i ? 0 : 1, .74); f.rg.rt = .22; f.rg.u = 1.44; f.rg.w = 1.04; f.ptr = new ME.Beam(g, '#ffffff'); }); },
    hit1: function (g, s, q) { var f = s.f, n = f.nc = (f.nc || 0) + 1, p = f.ho.at(q.x, q.yy), k = Math.min(3, s.cmb || 1); g.anim('lg' + f.k, .3, function (z) { f.fw = .16 * Math.sin(z * Math.PI); f.R.kick = Math.sin(z * Math.PI); }, function () { f.fw = 0; f.R.kick = 0; }); shard(g, f, p, { s: .30, hit: function (b) { hit(g, f, b, .8, 6, q.t); } }); if (k > 1) for (var i = 1; i < k; i++) (function (i) { g.after(i * .06, function () { shard(g, f, V(p.x + rnd(-.25, .25), p.y + rnd(-.2, .25), p.z), { s: .19, t: .26, hit: function (b) { ME.shatter(g, b, f.fx, 4, 2); } }); }); })(i); },
    tick2: function (g, dt) { g.F.forEach(function (f) { var s = f.s, t = s.T, p, a = f.R, b = f.L, on = t && t.on && !f.act && !f.lie; f.ho.up(dt); f.rg.c.ta = f.act ? .42 : s.ul ? .7 : g.need(s) ? .30 : .14; f.rg.up(dt); if (f.act) { a.tw = b.tw = 0; f.ptr.set(p = f.at(0, 0, 0), p, 0, 0); return; }
      p = on ? f.ho.pt(t.x, t.y) : null; if (p) { f.hx = p[0] - .5; f.hy = .5 - p[1]; f.hd = .3; } else f.hd = (f.hd || 0) - dt; if (f.lie) { a.tw = b.tw = 0; } else { a.nh = b.nh = 1; a.tw = 1; b.tw = .85; var x = f.hd > 0 ? f.hx : .06 * Math.sin(g.t * 1.3 + f.k), y = f.hd > 0 ? f.hy : .04 * Math.sin(g.t * 1.9), k = a.kick || 0; a.tp = V(-(.20 + x * .52), 1.42 + y * .56, .40 + .06 * k); a.tz = V(0, 1, 0); b.tp = V(.30, 1.24 + .02 * Math.sin(g.t * 1.6), .36); b.tz = V(0, 1, 0); f.lk = f.hd > 0 ? -f.hx * 22 : 0; }
      /* 手掌 ➜ 空中的水晶圖：一條細細的光，指到手指碰的地方 */
      if (p && f.on) { f.ptr.m.uniforms.c1.value.copy(lin(f.fx)); f.ptr.set(f.h.at('hR'), f.ho.at(t.x, t.y), .028, .75); } else f.ptr.set(p = f.at(0, 0, 0), p, 0, 0); }); g.dkT = g.F.some(function (f) { return f.act; }) ? .62 : 0; },
    ult: function (g, s, f, done) { f.act = 1; f.R.tw = f.L.tw = 0; f.lie = 0; ULT[((s.done || 1) - 1) % 3](g, f, done); },
    reset2: function (g) { g.F.forEach(function (f) { f.rg.k = 1; if (f.bm) f.bm.o.visible = false; }); } });
})(A3);
