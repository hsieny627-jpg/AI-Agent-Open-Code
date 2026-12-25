/* world1/raid.js — 全班一起打怪獸：教室大螢幕（老師 2026-12-26 訊息 55、56、58、60、63）
   W.Raid(host, {seats 座號, cls 班級, g})：全班的主角站在一起，頭上有座號；誰排好一句，他的主角就跳出來出招（r.hit(座號, 能量)）
   地方 1～4：打完一群機器人 ➜ 地面全部亮起來 ➜ 金色大門打開 ➜ 全班衝過去；第 5 個地方：發條巨龍（raiddrg.js）➜ 勝利：全班花了幾分幾秒
   規則在 raidcore.js；一大群一次畫完在 crowd.js；風景 ＝ stage.js（放大 3 倍）*/
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, rnd = U.rnd, eo = U.eo, S = W.sh, K = 3, RD = '../../world1/rd/', FT = '../../world1/ft/';
  var io = function (x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }, sm = function (a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  function el(p, c, h) { var d = document.createElement('div'); d.className = c; if (h) d.innerHTML = h; p.appendChild(d); return d; }

  /* ===== 小圖：號碼牌、影子、光點、光條、地磚、分數 ===== 畫在一張 1024×1024 */
  var UI = { bad: function (n) { n--; return [(n % 10) * 100 + 2, Math.floor(n / 10) * 70 + 2, 96, 66]; }, dot: [4, 300, 120, 120], ring: [134, 300, 120, 120], bar: [264, 304, 248, 24], bar2: [264, 340, 248, 60], tile: [520, 290, 240, 240], puff: [770, 300, 120, 120], 100: [4, 560, 240, 84], 150: [254, 560, 240, 84], 200: [504, 560, 240, 84], tri: [900, 300, 60, 60], star: [900, 370, 110, 110], cone: [4, 670, 250, 330] };
  function uiPic() {
    var c = U.mk(1024, 1024), x = c.getContext('2d'), i, r, g, q; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (i = 1; i <= 40; i++) { r = UI.bad(i); x.save(); x.translate(r[0], r[1]); g = x.createLinearGradient(0, 0, 0, 66); g.addColorStop(0, '#fff3b8'); g.addColorStop(.5, '#ffc93a'); g.addColorStop(1, '#b8741a'); x.fillStyle = '#3a1f04'; rr(x, 1, 1, 94, 64, 22); x.fill(); x.fillStyle = g; rr(x, 3, 3, 90, 60, 20); x.fill(); g = x.createLinearGradient(0, 8, 0, 58); g.addColorStop(0, '#2c55c4'); g.addColorStop(1, '#0b1a52'); x.fillStyle = g; rr(x, 9, 9, 78, 48, 15); x.fill(); x.font = '900 46px Arial,sans-serif'; x.lineWidth = 7; x.strokeStyle = '#050c2c'; x.lineJoin = 'round'; x.strokeText(i, 48, 35); x.fillStyle = '#fff'; x.fillText(i, 48, 35); x.restore(); }
    var rad = function (R, st) { x.save(); x.translate(R[0] + R[2] / 2, R[1] + R[3] / 2); var g = x.createRadialGradient(0, 0, 0, 0, 0, R[2] / 2 - 1); st.forEach(function (s) { g.addColorStop(s[0], 'rgba(255,255,255,' + s[1] + ')'); }); x.fillStyle = g; x.fillRect(-R[2] / 2, -R[3] / 2, R[2], R[3]); x.restore(); };
    rad(UI.dot, [[0, 1], [.22, .72], [.55, .22], [1, 0]]); rad(UI.ring, [[0, 0], [.62, 0], [.80, .9], [.88, 1], [.94, .35], [1, 0]]); rad(UI.puff, [[0, .85], [.45, .62], [.8, .2], [1, 0]]);
    [UI.bar, UI.bar2].forEach(function (R) { for (var i = 0; i < R[2]; i++) { var u = i / (R[2] - 1), a = Math.sin(u * PI); g = x.createLinearGradient(0, R[1], 0, R[1] + R[3]); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,' + (R === UI.bar ? Math.pow(a, .6) : u < .04 ? u / .04 : u > .97 ? (1 - u) / .03 : 1).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(R[0] + i, R[1], 1.2, R[3]); } });
    /* 地磚：六角形，亮的邊 */
    x.save(); q = UI.tile; x.translate(q[0] + 120, q[1] + 120); var hex = function (r) { x.beginPath(); for (var k = 0; k < 6; k++) x.lineTo(Math.cos(k * PI / 3) * r, Math.sin(k * PI / 3) * r); x.closePath(); }; g = x.createRadialGradient(0, 0, 10, 0, 0, 108); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,.55)'); hex(104); x.fillStyle = g; x.fill(); x.shadowColor = '#fff'; x.shadowBlur = 10; x.lineWidth = 6; x.strokeStyle = '#fff'; hex(100); x.stroke(); x.lineWidth = 2; x.globalAlpha = .7; hex(78); x.stroke(); hex(40); x.stroke(); x.restore();
    [100, 150, 200].forEach(function (n) { q = UI[n]; x.font = 'italic 900 70px Arial,sans-serif'; x.lineJoin = 'round'; x.lineWidth = 16; x.strokeStyle = '#2a0f04'; x.strokeText('+' + n, q[0] + 118, q[1] + 45); x.lineWidth = 7; x.strokeStyle = '#fff'; x.strokeText('+' + n, q[0] + 118, q[1] + 45); g = x.createLinearGradient(0, q[1] + 10, 0, q[1] + 76); g.addColorStop(0, '#fff6b0'); g.addColorStop(.5, n === 100 ? '#ffd23a' : n === 150 ? '#7dff9a' : '#ff9d2c'); g.addColorStop(1, n === 150 ? '#12a848' : '#f06a10'); x.fillStyle = g; x.fillText('+' + n, q[0] + 118, q[1] + 45); });
    x.save(); q = UI.star; x.translate(q[0] + 55, q[1] + 55); for (i = 0; i < 2; i++) { x.rotate(i * PI / 4); g = x.createRadialGradient(0, 0, 0, 0, 0, 54 - i * 20); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); for (var k = 0; k < 8; k++) { var r2 = k % 2 ? 6 : 54 - i * 20; x.lineTo(Math.cos(k * PI / 4) * r2, Math.sin(k * PI / 4) * r2); } x.fill(); } x.restore();
    /* 往上的光柱 */
    q = UI.cone; for (i = 0; i < q[2]; i++) { var a = Math.pow(Math.sin(i / (q[2] - 1) * PI), 1.6); g = x.createLinearGradient(0, q[1], 0, q[1] + q[3]); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.9, 'rgba(255,255,255,' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(q[0] + i, q[1], 1.2, q[3]); }
    return c;
  }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  /* 老師的特效圖拼成一張 2048 */
  var MX = { co: [0, 0, 1024, 400], co2: [0, 400, 1024, 400], hors: [1024, 0, 1024, 542], tsw: [1024, 544, 1024, 752], gal: [0, 804, 800, 800], au0: [1024, 1300, 256, 512], au1: [1280, 1300, 256, 512], au2: [1536, 1300, 256, 512], au3: [1792, 1300, 256, 512], clk: [0, 1606, 588, 441] };
  function mixPic(cb) { var c = U.mk(2048, 2048), x = c.getContext('2d'), L = [['comet', 0, 0, 1024, 800], ['hors', 1024, 0, 1024, 542], ['tsw2', 1024, 544, 1024, 752], ['gal', 0, 804, 800, 800], ['aura', 1024, 1300, 1024, 512], ['clk', 0, 1606, 588, 441]], n = L.length; x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 2048); L.forEach(function (q) { var i = new Image(); i.onload = function () { x.drawImage(i, q[1], q[2], q[3], q[4]); if (!--n) cb(c); }; i.onerror = function () { E3.fail = (E3.fail || 0) + 1; if (!--n) cb(c); }; i.src = FT + q[0] + '.webp'; }); }

  var HU = [0, .28, .55, .80, .12, .42, .68, .92];   /* 每個人的衣服、頭髮換一種顏色 */
  /* ===== 大螢幕 ===== */
  W.Raid = function (host, o) {
    var r = this; o = o || {}; r.o = o; r.host = host; W.style(); css(); r.gl = el(host, 'w1gl'); r.ui = el(host, 'w1ui rd'); var e = r.e = new E3.Eng(r.gl, { q: o.q, dpr: o.dpr, fd: 0, fog: '#a9cdf0' }), k; for (k in W.B) if (/^(ring|tw|side|drop|wa|zc)$/.test(k)) W.B[k] = 0; W.bendUp(); var pp = { bloom: 1.05, ex: 1, sat: 1.06, con: 1.03, vig: .20 }; for (k in pp) e.pp[k] = pp[k]; e.pp.tint = lin('#ffffff'); e.pp.lift = lin('#000000'); W.INV = W.inv({ ex: 1, sat: 1.06, con: 1.03 });
    r.t = r.rt = 0; r.ts = 1; r.tl = []; r.an = []; r.fx = []; r.kick = 0; r.shk = 0; r.dead = 0; r.mode = 'load'; r.seats = o.seats || []; r.st = new W.Stage(e); r.st.sh.visible = false; r.st.bl.forEach(function (b) { b.material.visible = false; }); [r.st.m, r.st.m2].forEach(function (m) { m.fragmentShader = m.fragmentShader.replace('smoothstep(.75,3.4,vWp.z)', 'smoothstep(7.,13.,vWp.z)*.8'); });
    var c = r.C = new W.Crowd(e, { ro: 20 }); r.x = { bot: c.t(RD + 'bots.webp') }; r.x.b24 = c.t(RD + 'b24s.webp'); r.x.b25 = c.t(RD + 'b25s.webp'); r.x.ui = c.t(uiPic()); r.x.brs = c.t(FT + 'brs.webp'); r.x.cir = c.t(FT + 'cir.webp'); mixPic(function (cv) { r.x.mix = c.t(cv); r.mixOK = 1; }); r.J = {}; ['bots', 'b24s', 'b25s'].forEach(function (n) { fetch(RD + n + '.json').then(function (q) { return q.json(); }).then(function (j) { r.J[n] = j; if (n === 'bots') r.P = { bld: new W.Puppet(j, 'bld'), eye: new W.Puppet(j, 'eye'), tnk: new W.Puppet(j, 'tnk') }; }, function () { E3.fail = (E3.fail || 0) + 1; }); });
    r.core = new W.RaidCore(r.seats, o); r.H = []; r.hs = {}; var n = r.seats.length, rows = n > 14 ? 3 : n > 6 ? 2 : 1, cols = Math.ceil(n / rows); r.seats.forEach(function (s, i) { var w = i % rows, q = Math.floor(i / rows), h = { s: s, who: (o.who && o.who[s]) || (s % 2 ? 'b24' : 'b25'), hue: HU[Math.floor(i / 2) % HU.length], x: -18 - i * .3, y: 0, z: 0, fl: 0, fr: 'id0', rot: 0, sc: 1, a: 1, f: 0, gh: [], ph: rnd(0, 9), que: [], busy: 0, en: 0, go: 0 }; h.hx = -1.7 - (cols - 1 - q) * Math.min(1.5, 8.3 / Math.max(1, cols - 1)) + (w % 2 ? -.45 : 0) + rnd(-.08, .08); h.hz = (rows < 2 ? .5 : lerp(rows < 3 ? -2.6 : -4.4, rows < 3 ? 2.8 : 4.4, w / (rows - 1))) + rnd(-.12, .12); h.z = h.hz; h.row = w; r.H.push(h); r.hs[s] = h; });
    r.F = []; r.TL = []; r.cam = { x: 0, y: 7.6, z: 15.6, lx: 0, ly: .95, fov: 39 }; hud(r); r.G0 = { e: e, dyn: new T.Group(), O: { top: function () { return 0; } }, t: 0, p: { x: 0, st: '' }, cam: {}, tw: function () { }, clear: function () { } }; e.S.add(r.G0.dyn); r.gt = new W.Gate(r.G0, 0); r.gt.G.position.set(8.4, 0, -4.4); r.gt.G.scale.setScalar(1.22); r.gt.G.visible = false; r.gk = 0;
    r._raf = function (t) { if (r.dead) return; requestAnimationFrame(r._raf); if (r.pause) { r.last = 0; return; } var ms = r.last ? t - r.last : 16; r.last = t; e.tune(ms); r.step(Math.min(.05, ms / 1000)); e.render(); };
  };
  var P = W.Raid.prototype;
  P.ready = function () { var r = this; return !!(r.mixOK && r.C.ready() && r.J.bots && r.J.b24s && r.J.b25s); };
  P.start = function () { this.last = 0; requestAnimationFrame(this._raf); };
  P.kill = function () { this.dead = 1; this.C.kill(); this.st.kill(); this.e.kill(); this.host.innerHTML = ''; };
  P.at = function (s, f) { this.tl.push({ t: this.t + s, f: f }); };
  /* 一段動作：f(0～1, 這一格幾秒) */
  P.anim = function (d, f, end) { this.an.push({ t: 0, d: d, f: f, e: end }); };
  /* 風景放大 3 倍（W.Stage 是照 2 個人的擂台做的）*/
  P.stage = function (n, cb) { var r = this, st = r.st; st.pre(n, function () { st.show(n); var i; for (i = 0; i < st.P.length; i++) { st.P[i] *= K; st.P2[i] *= K; } st.g.attributes.position.needsUpdate = st.g2.attributes.position.needsUpdate = true; r.sn = n; if (cb) cb(); }); };

  /* ===== 特效 ===== q ＝ {t 圖, u [x,y,w,h], TW TH, x y z, s 高幾公尺（寬照圖）, sx sy, d, g0 g1, r rv, a, c [r,g,b], lay 平躺, ad, vx vy vz g, in out, zs 排序用的 z} */
  P.spr = function (q) { q.k = 0; this.fx.push(q); return q; };
  P.brs = function (i, x, y, z, s, d, o) { return this.spr(Object.assign({ t: 'brs', u: [(i % 4) * 512, (i >> 2) * 512, 512, 512], W: 2048, x: x, y: y, z: z, s: s, d: d || .5, g0: .35, g1: 1.1, ad: 1, a: 1 }, o)); };
  P.cir = function (i, x, y, z, s, d, o) { return this.spr(Object.assign({ t: 'cir', u: [(i % 4) * 512, (i >> 2) * 512, 512, 512], W: 2048, HH: 1024, x: x, y: y, z: z, s: s, d: d || .9, g0: .5, g1: 1, rv: 1.2, lay: 1, ad: 1, a: .95, zs: z - 6 }, o)); };
  P.mx = function (k, x, y, z, s, d, o) { return this.spr(Object.assign({ t: 'mix', u: MX[k], W: 2048, x: x, y: y, z: z, s: s, d: d || .5, g0: 1, g1: 1, ad: 1, a: 1 }, o)); };
  P.uif = function (k, x, y, z, s, d, o) { return this.spr(Object.assign({ t: 'ui', u: UI[k], W: 1024, x: x, y: y, z: z, s: s, d: d || .5, g0: 1, g1: 1, ad: 1, a: 1 }, o)); };
  /* 一條光：從 a 到 b */
  P.line = function (x0, y0, z0, x1, y1, z1, w, d, c, o) { return this.spr(Object.assign({ t: 'ui', u: UI.bar2, W: 1024, x: x0, y: y0, z: z0, x1: x1, y1: y1, z1: z1, w: w, d: d, ln: 1, ad: 1, a: 1, c: c, in: .06, out: .4 }, o)); };
  P.sparks = function (x, y, z, n, c, v) { for (var i = 0; i < n; i++) { var a = rnd(0, TAU), s = rnd(.4, 1) * (v || 5); this.uif('dot', x, y, z, rnd(.10, .26), rnd(.35, .8), { c: c, vx: Math.cos(a) * s, vy: Math.sin(a) * s + 1.5, vz: rnd(-1, 1), g: 9, g1: .2, out: .5 }); } };
  P.puffs = function (x, y, z, n, s) { for (var i = 0; i < n; i++) this.uif('puff', x + rnd(-.4, .4), y + rnd(0, .4), z, rnd(.6, 1.2) * (s || 1), rnd(.5, .9), { ad: 0, a: .42, c: [.30, .27, .36], vx: rnd(-1.4, 1.4), vy: rnd(.4, 1.6), g0: .5, g1: 1.5, out: .8 }); };
  P.fxUp = function (dt) {
    var r = this, C = r.C, L = r.fx, i, q; r.fx = L.filter(function (q) { q.k += dt; if (q.vx) q.x += q.vx * dt; if (q.vy) { q.y += q.vy * dt; if (q.g) q.vy -= q.g * dt; } if (q.vz) q.z += q.vz * dt; return q.k < q.d && !q.off; });
    for (i = 0; i < r.fx.length; i++) { q = r.fx[i]; C.add(q.zs === undefined ? q.z + .25 : q.zs, drawFx, r, q); }
  };
  function drawFx(r, q) {
    var c = this, x = q.k / q.d, a = q.a * Math.min(1, x / (q.in === undefined ? .06 : q.in)) * Math.min(1, (1 - x) / (q.out === undefined ? .6 : q.out)), g = lerp(q.g0 === undefined ? 1 : q.g0, q.g1 === undefined ? 1 : q.g1, 1 - Math.pow(1 - x, 2.6)), u = q.u, hh = q.s * g / 2 * (q.sy || 1), w = q.s * g / 2 * u[2] / u[3] * (q.sx || 1), R = c.R, Up = c.U, cl = q.c || [1, 1, 1], TW = q.W, TH = q.HH || q.W, an = (q.r || 0) + (q.rv || 0) * q.k, cs = Math.cos(an), sn = Math.sin(an), t = r.x[q.t], X = q.x, Y = q.y, Z = q.z; if (t === undefined || a <= .004) return;
    if (q.ln) { var f = c.e.cam[0].matrixWorld.elements, dx = q.x1 - q.x, dy = q.y1 - q.y, dz = q.z1 - q.z, nx = dy * f[10] - dz * f[9], ny = dz * f[8] - dx * f[10], nz = dx * f[9] - dy * f[8], l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1, wd = q.w / 2 * (q.wv ? 1 + .18 * Math.sin(r.t * 60) : 1) / l; c.quad(t, u[0] / TW, u[1] / TH, (u[0] + u[2]) / TW, (u[1] + u[3]) / TH, (q.x + q.x1) / 2, (q.y + q.y1) / 2, (q.z + q.z1) / 2, dx / 2, dy / 2, dz / 2, nx * wd, ny * wd, nz * wd, cl[0], cl[1], cl[2], a, 1, 0, 0); return; }
    if (q.lay) { c.quad(t, u[0] / TW, u[1] / TH, (u[0] + u[2]) / TW, (u[1] + u[3]) / TH, X, Y + .02, Z, w * cs, 0, -w * sn, hh * sn, 0, -hh * cs, cl[0], cl[1], cl[2], a, q.ad ? 1 : 0, 0, 0); return; }
    c.quad(t, u[0] / TW, u[1] / TH, (u[0] + u[2]) / TW, (u[1] + u[3]) / TH, X, Y, Z, (R.x * cs + Up.x * sn) * w, (R.y * cs + Up.y * sn) * w, (R.z * cs + Up.z * sn) * w, (Up.x * cs - R.x * sn) * hh, (Up.y * cs - R.y * sn) * hh, (Up.z * cs - R.z * sn) * hh, cl[0], cl[1], cl[2], a, q.ad ? 1 : 0, 0, 0);
  }

  /* ===== 主角 ===== */
  function drawHero(r, h) { var c = this, j = r.J[h.who + 's'], i, g; for (i = 0; i < h.gh.length; i++) { g = h.gh[i]; pose(c, r, h, j, g[0], g[1], g[2], g[3], g[4], .55 * (1 - g[5] / .26), 1); } if (h.au !== undefined && h.a > .3) { var a = MX['au' + h.au], w = 1.35, y = 1.12; c.quad(r.x.mix, a[0] / 2048, a[1] / 2048, (a[0] + a[2]) / 2048, (a[1] + a[3]) / 2048, h.x + c.U.x * y, h.y + c.U.y * y, h.z + c.U.z * y, c.R.x * .70 * w, c.R.y * .70 * w, c.R.z * .70 * w, c.U.x * 1.32, c.U.y * 1.32, c.U.z * 1.32, 1, 1, 1, .55 + .18 * Math.sin(r.t * 11 + h.ph), 1, 0, 0); } pose(c, r, h, j, h.fr, h.x, h.y, h.z, h.rot, h.a, 0); }
  function pose(c, r, h, j, fr, x, y, z, rot, a, ad) {
    var F = j && j.f[fr]; if (!F || a <= .01) return; var k = h.sc / j.px, w = F[2] * k / 2, hh = F[3] * k / 2, X = (F[4] + F[2] / 2) * k * (h.fl ? -1 : 1), Y = -(F[5] + F[3] / 2) * k, cs = Math.cos(rot || 0), sn = Math.sin(rot || 0), R = c.R, Up = c.U, t; if (rot) { Y -= .92 * h.sc; t = X * cs - Y * sn; Y = X * sn + Y * cs + .92 * h.sc; X = t; }
    var u0 = F[0] / 2048, u1 = (F[0] + F[2]) / 2048; if (h.fl) { t = u0; u0 = u1; u1 = t; } var q = ad ? [.35, .75, 1.3] : [r.lt, r.lt, r.lt * 1.02];
    c.quad(r.x[h.who], u0, F[1] / 2048, u1, (F[1] + F[3]) / 2048, x + R.x * X + Up.x * Y, y + R.y * X + Up.y * Y, z + R.z * X + Up.z * Y, (R.x * cs + Up.x * sn) * w, (R.y * cs + Up.y * sn) * w, (R.z * cs + Up.z * sn) * w, (Up.x * cs - R.x * sn) * hh, (Up.y * cs - R.y * sn) * hh, (Up.z * cs - R.z * sn) * hh, q[0], q[1], q[2], a, ad, h.hue, ad ? 0 : h.f);
  }
  function drawBad(r, h) { var c = this, u = UI.bad(clamp(h.s, 1, 40)), w = .39 * (h.bs || 1), y = h.y + (h.by || 2.02), R = c.R, Up = c.U; c.quad(r.x.ui, u[0] / 1024, u[1] / 1024, (u[0] + u[2]) / 1024, (u[1] + u[3]) / 1024, h.x + Up.x * y - Up.x * h.y, h.y + Up.y * (y - h.y), h.z + Up.z * (y - h.y), R.x * w, R.y * w, R.z * w, Up.x * w * .69, Up.y * w * .69, Up.z * w * .69, 1, 1, 1, h.a, 0, 0, 0); }
  function drawSh(r, q) { var c = this, u = UI.dot, k = 1 / (1 + Math.max(0, q.y) * .5), w = (q.sw || .75) * (1 + q.y * .1); c.quad(r.x.ui, u[0] / 1024, u[1] / 1024, (u[0] + u[2]) / 1024, (u[1] + u[3]) / 1024, q.x, .03, q.z + .1, w, 0, 0, 0, 0, -w * .5, .02, .02, .06, .8 * k * (q.a === undefined ? 1 : q.a), 0, 0, 0); }
  /* 移動：d 秒到 (x, y, z)；o ＝ {arc 跳多高, fr 動作, ez, sp 轉幾圈, gh 殘影} */
  P.go = function (h, x, y, z, d, o, cb) { var r = this, x0 = h.x, y0 = h.y, z0 = h.z, r0 = 0; o = o || {}; if (o.fl !== undefined) h.fl = o.fl; else if (Math.abs(x - x0) > .3) h.fl = x < x0 ? 1 : 0; h.mv = (h.mv || 0) + 1; var id = h.mv; r.anim(d, function (k) { if (h.mv !== id) return; var e = (o.ez || io)(k); h.x = lerp(x0, x, e); h.z = lerp(z0, z, e); h.y = lerp(y0, y, e) + (o.arc || 0) * 4 * k * (1 - k); if (o.fr) h.fr = typeof o.fr === 'function' ? o.fr(k) : o.fr; if (o.sp) h.rot = o.sp * TAU * k; if (o.gh) h.gon = 1; }, function () { if (h.mv !== id) return; h.rot = 0; h.gon = 0; if (cb) cb(); }); };
  P.run = function (h, x, z, d, cb, sw) { var r = this, p = rnd(0, 8), sp = Math.abs(x - h.x) / d; this.go(h, x, 0, z, d, { ez: function (k) { return k; }, fr: function (k) { var n = Math.floor(p + k * d * clamp(sp * 1.9, 9, 17)); return sw ? 'sr' + n % 4 : 'rn' + n % 8; } }, cb); };
  P.home = function (h, d) { var r = this; r.go(h, h.hx, 0, h.hz, d || .5, { arc: 1.3, fl: 0, fr: function (k) { return k < .12 ? 'jp0' : k < .8 ? 'tk0' : 'jp1'; }, sp: 1 }, function () { h.busy = 0; h.fl = 0; h.au = undefined; r.next(h); }); };
  P.next = function (h) { var q = h.que.shift(); if (q) q(); };

  /* ===== 機器人 ===== k ＝ bld 刀鋒兵、eye 飛眼、tnk 砲車；big ＝ 兩個人一起打的大怪獸 */
  var BK = { bld: { s: 2.35 / 740, ox: 390, oy: 748, h: 2.3, sw: 1.1 }, eye: { s: 1.75 / 640, ox: 330, oy: 640, h: 1.7, sw: .9, fly: 1.15 }, tnk: { s: 2.15 / 740, ox: 385, oy: 712, h: 2.1, sw: 1.35 } };
  P.foe = function (k, x, z, big) { var f = { k: k, B: BK[k], x: x + 14, y: 0, z: z, hx: x, hz: z, sc: big ? 1.72 : 1, big: big, t: rnd(0, 9), A: {}, D: {}, f: 0, a: 1, on: 1, st: 'run', st0: 0, hp: 1, at: rnd(2, 9) }; this.F.push(f); return f; };
  P.foeUp = function (f, dt) {
    var r = this, A = f.A, t, s = Math.sin, B = f.B; f.t += dt; f.st0 += dt; t = f.t; f.f *= Math.pow(.0004, dt); f.rot = 0;
    if (f.ex) { f.ex += dt; for (var n in f.bx) { var b = f.bx[n]; b[0] += b[4] * dt; b[1] += b[5] * dt; b[5] -= 1500 * dt; b[2] += b[6] * dt; b[3] = 1 - sm(.5, 1, f.ex); } return f.ex < 1; }
    var run = f.st === 'run', p = t * (run ? 11 : 0); if (run) { f.x -= dt * (f.big ? 8 : 10); if (f.x <= f.hx) { f.x = f.hx; f.st = 'id'; f.st0 = 0; if (f.big) { r.shk = Math.max(r.shk, .16); r.puffs(f.x, .1, f.z, 6, 1.6); r.cir(4, f.x, 0, f.z, 5, .7); } } }
    if (f.st === 'hit' && f.st0 > .35) { f.st = 'id'; f.st0 = 0; } var hk = f.st === 'hit' ? 1 - f.st0 / .35 : 0, at = f.st === 'atk' ? f.st0 : -1; if (at > .8) { f.st = 'id'; f.st0 = 0; at = -1; }
    if (f.k === 'bld') { var c = s(p), d = s(p + PI), i0 = s(t * 2.2); A.lnu = run ? c * .55 + .08 : i0 * .02; A.lnl = run ? Math.max(0, -s(p + .9)) * -.75 : -i0 * .02; A.lfu = run ? d * .55 + .08 : -i0 * .02; A.lfl = run ? Math.max(0, -s(p + PI + .9)) * -.75 : 0; A.bd = (run ? -.12 : i0 * .015) + hk * .35; f.oy2 = run ? Math.abs(c) * -22 : i0 * 4; A.hd = -A.bd * .6 + s(t * 1.3) * .05; A.wu = s(t * 7) * .05 - .04; A.wl = -s(t * 7) * .06; A.wf = A.wu; A.wg = A.wl; A.anu = run ? -d * .3 : i0 * .05; A.anl = run ? -d * .5 - .2 : i0 * .06; A.af = run ? -c * .5 : -i0 * .05; if (at >= 0) { var q = at < .3 ? -io(at / .3) * 1.5 : at < .42 ? lerp(-1.5, 1.1, (at - .3) / .12) : lerp(1.1, 0, (at - .42) / .38); A.anl = q; A.anu = q * .4; A.bd = q * .16; A.af = q * .5; } }
    else if (f.k === 'eye') { var w = s(t * 15); A.w1 = w * .16; A.w2 = w * .13 + .03; A.w3 = s(t * 5) * .04; A.w4 = -w * .14; A.w5 = -w * .18; A.f1 = w * .12; A.bd = s(t * 1.7) * .06 + hk * .4 + (run ? -.16 : 0); f.oy2 = 0; }
    else { A.cn = s(t * 1.1) * .03; A.bd = s(t * 2.1) * .012 + hk * .10; A.hd = s(t * 1.4) * .06; A.an = s(t * 1.8) * .05; f.D = { cn: [at >= 0 && at < .5 ? 42 * (1 - at / .5) : 0, 0], bd: [run ? s(t * 40) * 2 : 0, run ? s(t * 47) * 3 : 0] }; f.oy2 = 0; }
    f.y = (B.fly ? (B.fly + s(t * 2) * .16) * (f.big ? 1.1 : 1) : 0) + (f.ly || 0); if (f.spin) f.rot = f.spin;
    /* 有時候攻擊一下（只是氣氛；不會寫誰答錯）*/
    if (f.st === 'id' && r.mode === 'fight') { f.at -= dt; if (f.at <= 0) { f.at = rnd(6, 14); r.foeAtk(f); } } return true;
  };
  P.foeAtk = function (f, h) {
    var r = this; h = h || r.H.filter(function (h) { return !h.busy && Math.abs(h.hz - f.z) < 2.6; })[0]; if (!h) return; f.st = 'atk'; f.st0 = 0; var gd = function () { if (h.busy) return; h.fr = 'gu0'; h.f = -.35; h.gdt = .5; r.spr({ t: 'ui', u: UI.ring, W: 1024, x: h.x + .5, y: 1, z: h.z + .2, s: 2.4, d: .4, g0: .6, g1: 1.1, ad: 1, a: .9, c: [.3, .8, 1.4], sx: .45 }); };
    if (f.k === 'eye') { r.uif('dot', f.x - .8 * f.sc, f.y + .75 * f.sc, f.z, 1.1, .4, { c: [1.6, .2, .15] }); r.at(.34, function () { if (!f.on) return; r.line(f.x - .8 * f.sc, f.y + .75 * f.sc, f.z, h.x + .5, 1, h.z, .22, .26, [1.7, .22, .16]); gd(); }); }
    else if (f.k === 'tnk') r.at(.06, function () { var x = f.x - 1.1 * f.sc, y = 1.78 * f.sc; r.brs(13, x, y, f.z, 1.5, .25); r.spr({ t: 'ui', u: UI.dot, W: 1024, x: x, y: y, z: f.z, s: .7, d: .42, ad: 1, a: 1, c: [1.8, .6, .2], vx: (h.x + .5 - x) / .42, vy: (1 - y) / .42, vz: (h.z - f.z) / .42, out: .05 }); r.at(.40, function () { r.brs(7, h.x + .6, 1, h.z, 1.7, .35, { a: .8 }); gd(); }); });
    else { r.at(.30, function () { if (!f.on) return; r.spr({ t: 'ui', u: UI.ring, W: 1024, x: f.x - 1.3 * f.sc, y: 1.2, z: f.z, s: 2.6, d: .25, g0: .5, g1: 1.3, ad: 1, a: 1, c: [1.7, .25, .2], sx: .4, vx: (h.x - f.x) * 2.2, vz: (h.z - f.z) * 2.2 }); }); r.at(.55, gd); }
  };
  function drawFoe(r, f) { var c = this, B = f.B, l = r.lt; r.P[f.k].draw(c, r.x.bot, { x: f.x, y: f.y, z: f.z, s: B.s * f.sc, ox: B.ox, oy: B.oy + (f.oy2 || 0), rot: f.rot, A: f.A, D: f.D, bx: f.ex ? f.bx : null, a: f.a, f: f.f, r: f.big ? 1.22 : 1.05, g: f.big ? .96 : 1.05, b: f.big ? .96 : 1.12, h: -1, TW: 2048, TH: 1024 }); }
  /* 爆炸：零件飛開 */
  P.boom = function (f, dir, k) {
    var r = this, B = f.B, y = f.y + B.h * f.sc * .5, L = r.P[f.k].L; if (!f.on) return; f.on = 0; f.ex = .001; f.f = 1; f.bx = {}; L.forEach(function (p) { var a = rnd(-.9, .9) + (dir > 0 ? 0 : PI), s = rnd(300, 1150); f.bx[p.n] = [0, 0, 0, 1, Math.cos(a) * s * (dir > 0 ? -1 : -1), Math.abs(Math.sin(a)) * s + rnd(200, 800), rnd(-9, 9)]; });
    r.brs(7, f.x, y, f.z, 4.2 * f.sc, .55, { zs: f.z + .3 }); r.brs(k === undefined ? 1 : k, f.x, y, f.z, 3.4 * f.sc, .42, { zs: f.z + .4, g1: 1.3 }); r.cir(4, f.x, 0, f.z, 5 * f.sc, .6, { a: .7 }); r.sparks(f.x, y, f.z + .2, f.big ? 16 : 8, [1.6, .9, .3], 7); r.puffs(f.x, y - .3, f.z, f.big ? 6 : 3, f.sc); r.st.flash(V(f.x, y, f.z), '#ffb45a', f.big ? 1.6 : 1, 12); r.shk = Math.max(r.shk, f.big ? .22 : .07); r.tile(f);
  };
  P.hurt = function (f) { f.f = 1; f.st = 'hit'; f.st0 = 0; };
  /* 打倒一隻 ➜ 那裡的地磚亮起來（整個地方亮了 ＝ 大門打開）*/
  P.tile = function (f) { var r = this; r.TL.push({ x: f.hx, z: f.hz, s: f.big ? 2.7 : 1.75, k: 0, c: f.big ? [1.25, .72, .2] : [.28, .75, 1.3] }); r.uif('cone', f.hx, 2.2, f.hz, 4.6, .8, { c: f.big ? [1.3, .8, .3] : [.4, .9, 1.4], sx: f.big ? 1.1 : .7, a: .8, zs: f.hz - .1 }); };
  function drawTile(r, q) { var c = this, u = UI.tile, w = q.s * .82 * eo(Math.min(1, q.k / .4)), a = Math.min(1, q.k / .25) * (.50 + .14 * Math.sin(r.t * 2 + q.x)) * (q.a === undefined ? 1 : q.a); c.quad(r.x.ui, u[0] / 1024, u[1] / 1024, (u[0] + u[2]) / 1024, (u[1] + u[3]) / 1024, q.x, .02, q.z, w, 0, 0, 0, 0, -w, q.c[0], q.c[1], q.c[2], a, 1, 0, 0); }

  /* ===== 每一格 ===== */
  P.step = function (dt0) {
    var r = this, e = r.e, dt = dt0 * r.ts, i, L, h, f; if (r.stop > 0) { r.stop -= dt0; dt *= .06; } r.rt += dt0; r.t += dt; S.uTm.value += dt; r.dt = dt; L = r.tl.filter(function (q) { return q.t <= r.t; }); if (L.length) { r.tl = r.tl.filter(function (q) { return q.t > r.t; }); L.sort(function (a, b) { return a.t - b.t; }).forEach(function (q) { q.f(); }); }
    L = r.an; r.an = []; L.forEach(function (q) { q.t += dt; var k = Math.min(1, q.t / q.d); q.f(k, dt); if (k < 1) r.an.push(q); else if (q.e) q.e(); });
    if (r.tick) r.tick(dt0, dt); var C = r.C; r.cama(dt0); e.C.init = 0; e.camUp(dt0, 0); e.cam[0].updateMatrixWorld(); C.go(); r.dk += ((r.dkT || 0) - r.dk) * Math.min(1, dt0 * 2.2); r.st.u.uDk.value = r.dk; r.lt = 1 - r.dk * .18;
    r.TL.forEach(function (q) { q.k += dt; C.add(-900, drawTile, r, q); });
    for (i = 0; i < r.H.length; i++) { h = r.H[i]; h.f *= Math.pow(.0006, dt); if (h.gdt > 0) { h.gdt -= dt; if (h.gdt <= 0 && !h.busy) h.fr = 'id0'; } if (!h.busy && !(h.gdt > 0) && !h.go) { h.fr = h.pz || 'id' + (Math.floor(r.t * 3.2 + h.ph) % 4 % 3); } h.gt = (h.gt || 0) + dt; if (h.gon && h.gt > .032) { h.gt = 0; h.gh.push([h.fr, h.x, h.y, h.z, h.rot, 0]); if (h.gh.length > 5) h.gh.shift(); } for (var g = h.gh.length - 1; g >= 0; g--) { h.gh[g][5] += dt; if (h.gh[g][5] > .25) h.gh.splice(g, 1); } if (h.a <= .01) continue; C.add(-500, drawSh, r, h); C.add(h.z, drawHero, r, h); C.add(h.z + 40, drawBad, r, h); }
    r.F = r.F.filter(function (f) { var ok = r.foeUp(f, dt); if (ok) { if (f.on) C.add(-500, drawSh, r, { x: f.x, y: f.y, z: f.z, sw: f.B.sw * f.sc }); C.add(f.z, drawFoe, r, f); } return ok; });
    if (r.boss) r.boss.up(dt); r.fxUp(dt); C.end(); r.st.up(dt0, []); if (r.gt.G.visible) { r.G0.t = r.t; r.gt.vis(dt, r.gk); } e.step(Math.max(dt, .0001)); e.ppUp(dt0); r.hudUp(dt0);
  };
  P.dk = 0; P.lt = 1;
  /* 鏡頭：慢慢飄；大爆炸輕輕震一下 */
  P.cama = function (dt) { var r = this, c = r.cam, e = r.e, as = e.W / e.H, k = 1 - Math.exp(-dt * 2.4), g = r.cg || { x: 0, y: 7.6, z: 15.6, lx: 0, ly: .95, fov: 39 }, n; for (n in g) c[n] += (g[n] - c[n]) * k; r.shk *= Math.pow(.004, dt); var s = r.shk, t = r.rt, fv = c.fov * (as < 1.6 ? Math.min(1.5, 1.6 / as) : 1), sx = Math.sin(t * .23) * .35; e.look([c.x + sx + s * Math.sin(t * 71), c.y + Math.sin(t * .31) * .12 + s * Math.sin(t * 83), c.z], [c.lx + sx * .4, c.ly + s * .6 * Math.sin(t * 61), 0], Math.min(66, fv), 1); };
  W.RaidUI = UI; W.RaidMX = MX; W.RaidEl = el;
  function css() { if (W.raidCss) W.raidCss(); } function hud(r) { if (r.hud) r.hud(); }
})();
