/* world1/duel.js — 格鬥擂台「個人打怪獸」（老師 2026-12-26 訊息 52～54：照老師剪的影片的打法做；角色、招式、畫面全部是老師的圖）
   一句英文 ＝ 一回合：點對一個字 ＝ 打出一招（拳、腳、能量、打上天、空中連打、重重打回地上）；最後點句點、問號 ＝ 大招 ➜ K.O.；點錯 ＝ 怪獸反擊，扣 1 格血
   🔒 想答案的時候：畫面不震、不閃、招式不蓋字（字在最下面、句子在最上面，位置固定）；在空中 ➜ 時間停住等學生
   需要：stage.js、hero.js、rig.js、fx.js、gun.js（光束）、mech.js（機甲） */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, ss = W.ss, rnd = U.rnd, S = W.sh, B0 = W.B, el = W.el, esc = W.esc, D2 = PI / 180;
  function NO() {} function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function hot(c, k) { return lin(c).multiplyScalar(k || 1.5); }
  function eo(x) { return 1 - Math.pow(1 - x, 3); } function io(x) { return x * x * (3 - 2 * x); } function li(x) { return x; }

  /* ===== 一招一招：[從第幾格開始, 多快, 打到的時候手腳在前面幾公尺（量出來的）, 對手的反應, 打退多少, 多重, 哪裡打到] ===== */
  var MV = W.FMV = {
    jab: [2, 1.7, .91, 'rh', .5, 1, 'hL'], crs: [1, 1.6, .90, 'rh', .8, 1.4, 'hR'], hok: [3, 1.7, .80, 'rh', .7, 1.5, 'hR'], bfs: [0, 1.4, .76, 'rh', .6, 1.2, 'hL'], upc: [2, 1.4, .64, 'la', .8, 2.2, 'hR'],
    sdk: [8, 2.0, 1.06, 'rg', 2.0, 2.2, 'fL'], rhk: [1, 1.4, 1.02, 'rh', 1.4, 2, 'fR'], bsk: [8, 2.0, .96, 'rg', 2.6, 2.4, 'fR'], crc: [10, 2.0, .98, 'rh', 1.4, 2, 'fR'], dbl: [6, 1.8, 1.10, 'rg', 1.0, 1.6, 'fL', 24], cap: [8, 2.0, 1.10, 'rh', 1.8, 2.2, 'fR'], axe: [10, 2.0, 1.0, 'rh', .8, 2.4, 'fL']
  };

  /* ===== 站在擂台上的人 ===== s ＝ 1 左邊（面向右）、－1 右邊（面向左）；身體 b 可以是主角、機甲、怪獸 */
  function Fig(D, s, b) { var f = this; f.D = D; f.s = s; f.b = b; f.x = -s * 1.35; f.y = 0; f.z = 0; f.vx = f.vy = 0; f.g = 0; f.air = 0; f.pit = f.rol = f.tw = 0; f.wp = f.wr = f.wt = 0; f.fr = .0005; f.big = b.big || 1; f.c = { n: 'gd', f: rnd(0, 40), sp: 1, lp: 1, len: 48, rm: 0, ev: [] }; f.p = null; f.bl = 1; f.bt = .1; f.lie = 0; f.fl = 0; f.gon = 0; f.hold = 0; f.yw = s; b.f = f; }
  var FP = Fig.prototype, tv = V();
  FP.play = function (n, o) { var f = this, c = W.moClip(n); o = o || {}; if (!c) return; f.p = f.c; f.bl = 0; f.bt = o.bt === undefined ? .08 : o.bt; f.c = { n: n, f: o.f || 0, sp: o.sp === undefined ? 1 : o.sp, lp: o.lp === undefined ? c[2] : o.lp, len: c[1], rm: o.rm === undefined ? 1 : o.rm, ev: (o.ev || []).slice(), nx: o.nx, to: o.to }; f.b.act && f.b.act(n, o); return f; };
  FP.idle = function (bt) { this.play('gd', { bt: bt === undefined ? .16 : bt, f: rnd(0, 40), rm: 0 }); this.air = 0; this.lie = 0; };
  FP.up = function (dt) {
    var f = this, c = f.c, f0 = c.f, f1, w = 0; if (f.bl < 1) f.bl = Math.min(1, f.bl + dt / Math.max(.001, f.bt)); if (!f.hold) c.f += dt * 30 * c.sp; f1 = c.f; if (c.lp) { if (c.f >= c.len) { c.f -= c.len; w = 1; } } else if (c.f >= (c.to || c.len - 1)) { c.f = c.to || c.len - 1; f1 = c.f; }
    if (c.rm && !w) f.x += f.s * c.rm * f.big * (W.moZ(c.n, c.f) - W.moZ(c.n, f0));
    while (c.ev.length && f1 >= c.ev[0][0]) { var e = c.ev.shift(); e[1](f); if (f.c !== c) break; }
    if (f.c === c && !c.lp && c.nx && c.f >= (c.to || c.len - 1)) { var nx = c.nx; c.nx = null; if (typeof nx === 'function') nx(f); else if (nx === 'gd') f.idle(); else f.play(nx); }
    f.x += f.vx * dt; f.vx *= Math.pow(f.fr, dt); if (f.air) { f.vy -= f.g * dt; f.y += f.vy * dt; if (f.y <= 0 && f.vy < 0 && f.g) { f.y = 0; f.air = 0; f.g = 0; f.vy = 0; var l = f.onLand; f.onLand = null; if (l) l(f); } } f.pit += f.wp * dt; f.rol += f.wr * dt; f.tw += f.wt * dt; f.fl *= Math.pow(.00002, dt); var XW = f.out ? 9 : 2.75; if (Math.abs(f.x) > XW) { f.x = clamp(f.x, -XW, XW); f.vx *= -.25; } f.yw += (f.s - f.yw) * Math.min(1, dt * 20); f.b.up(dt, f);
  };
  /* 骨頭擺成什麼樣子（hero.js 每一格會叫）*/
  FP.pose = function (r, w) { var f = this, k = f.p && f.bl < 1 ? io(f.bl) : 1; if (k < 1) r.clip(f.p.n, f.p.f, w * (1 - k)); r.clip(f.c.n, f.c.f, w * k); r.T.z = 0; if (f.s < 0) r.flip(); };
  FP.at = function (n) { return this.b.at(this.s < 0 && /[LR]$/.test(n) ? n.slice(0, -1) + (n.slice(-1) === 'L' ? 'R' : 'L') : n); };
  FP.stopSpin = function () { this.wp = this.wr = this.wt = 0; this.pit = this.rol = this.tw = 0; };
  FP.fly = function (vx, vy, g) { var f = this; f.air = 1; f.vx = vx; f.vy = vy; f.g = g; f.fr = 1; };

  /* ===== 身體：主角（W.Hero）、機甲（主角的骨架換成機甲）===== */
  var MJ = { hd: 'head', hR: 'haR', hL: 'haL', fR: 'ftR', fL: 'ftL', to: 'torso', hip: 'hips' };
  function HB(D, who, o) { var b = this; o = o || {}; b.D = D; b.o = o; b.big = o.big || 1; b.h = o.h || new W.Hero(D.e, { who: who }); b.h.set('ft', 1); b.fx = o.fx || b.h.K.fx; b.ok = 0; }
  HB.prototype = {
    ready: function () { var h = this.h; return !!(h.real && (!this.o.mech || (h.mc && h.mc.ok)) && (!this.o.suit || (h.su && h.su.ok))); },
    up: function (dt, f) {
      var b = this, h = b.h, o = b.o; h.fi = f; h.x = f.x; h.y = f.y + (f.lie ? 0 : 0); h.z = f.z; h.yaw = f.yw * 1.30 + f.tw; h.pit = f.pit; h.roll = f.rol * f.s; h.air = f.air || f.lie || 0; h.big = f.big; h.fl = f.fl; h.gOn = f.gon; h.gN = 2; h.fist = 1; if (h.st !== 'ft' && !f.own) h.set('ft', 1);
      if (o.mech && h.real) { if (!h.mc) { h.mecha(1); } if (h.mc.ok && h.mc.on && h.mc.a < 1.25) h.mc.a = 1.25; if (h.mc.G && !b.tint) { b.tint = 1; b.paint(h.mc.G); } if (h.mc.G) h.mc.G.ht.value = Math.max(h.mc.G.ht.value, f.fl * .9); }
      if (!o.foe && h.rig && b.cr !== h.rig) { b.cr = h.rig; h.rig.O.forEach(function (x) { var m = x.material; if (m && m.defines && !m.defines.OUTL && m.defines.KIND !== 1 && m.defines.KIND !== 3) { m.defines.CTR = m.defines.KIND === 0 ? '.9' : '.45'; m.needsUpdate = true; } }); if (h.rig.tl.m) { h.rig.tl.m.defines.CTR = '.9'; h.rig.tl.m.needsUpdate = true; } }
      if (o.suit && h.real && !h.su) h.su = new W.Suit(h, o.suit); h.up(Math.max(dt, .0001), 0, 0); if (o.foe && h.gls) h.gls.g.visible = false; h.root.visible = !f.gone && !!h.real; if (h.su) h.su.up(Math.max(dt, .0001));
    },
    /* 黑紅色的機甲：盔甲變暗、發光的地方變紅 */
    paint: function (G) { var o = this.o; G.traverse(function (m) { if (!m.material || !m.material.uniforms || !m.material.defines) return; m.material.defines.EVIL = 1; m.material.needsUpdate = true; if (o.ec && m.material.uniforms.uEc) m.material.uniforms.uEc.value = V(o.ec[0], o.ec[1], o.ec[2]); if (o.rim && m.material.uniforms.uRm) m.material.uniforms.uRm.value = lin(o.rim); }); },
    at: function (n) { var h = this.h, m = this.o.suit ? h.su : h.mc, k = MJ[n]; if (m && m.ok && k && m.pt[k] && (this.o.suit ? m.rig : this.o.mech && m.on)) { m.pt[k].updateWorldMatrix(true, false); return V().setFromMatrixPosition(m.pt[k].matrixWorld); } return h.at(n); }, kill: function () { var h = this.h; h.root.visible = false; h.e.S.remove(h.root); if (h.su) h.su.kill(); ['gls', 'ck', 'gho'].forEach(function (k) { if (h[k] && h[k].kill) h[k].kill(); }); h.e.S.remove(h.tr.o); }
  };
  W.HB = HB; W.Fig = Fig;
  /* 可以出場的怪獸；之後的怪獸（黑甲霸主…）在 foes.js 加進來 */
  W.FOE = { mecha: { n: '暗影機甲', c: '#ff3c5a', mk: function (D) { return new HB(D, D.o.who || 'b24', { foe: 1, mech: 1, big: 1.0, ec: [1.7, .16, .22], rim: '#ff6a7a', fx: '#ff3c5a' }); } } };

  /* ===== 擂台 ===== o ＝ {g 年級, who 主角, qs 題目, onEnd} */
  W.Duel = function (host, o) {
    var D = this; o = o || {}; D.o = o; D.host = host; W.style(); css(); D.gl = el(host, 'w1gl'); D.ui = el(host, 'w1ui fd'); D.e = new E3.Eng(D.gl, { q: o.q, dpr: o.dpr, fd: 0, fog: '#a9cdf0' }); var e = D.e, k; for (k in B0) if (/^(ring|tw|side|drop|wa|zc)$/.test(k)) B0[k] = 0; W.bendUp(); D.pp = { bloom: 1.05, ex: 1, sat: 1.06, con: 1.03, vig: .24 }; for (k in D.pp) e.pp[k] = D.pp[k]; e.pp.tint = lin('#ffffff'); e.pp.lift = lin('#000000'); W.INV = W.inv({ ex: 1, sat: 1.06, con: 1.03 });
    D.t = D.rt = 0; D.ts = D.tsT = 1; D.stop = 0; D.tl = []; D.tws = []; D.que = []; D.busy = 1; D.hold = 0; D.combo = 0; D.kick = 0; D.st = new W.Stage(e); D.cam = { x: 0, y: 1.3, z: 6, lx: 0, ly: 1, fov: 42 }; D.shot = null; D.round = 0; D.hp = 5; D.fhp = 1; D.stat = { ok: 0, miss: 0, first: 0, sen: [] }; D.dead = 0; D.sent = 0; D.mode = 'load';
    e.shadow(4.6, 0, 0, 1024); D.beam = new W.Beam({ e: e }, '#ffb52e', '#ffffff'); hud(D); W.moAdd('../ft/mf.bin', function () { D.moOK = 1; }); D.A = new Fig(D, 1, new HB(D, o.who || 'b24')); var b = W1BANK[o.g || 3], L = []; Object.keys(b).forEach(function (z) { b[z].forEach(function (q) { (q.length ? q : [q]).forEach(function (x) { if (!L.some(function (y) { return y.en === x.en; })) L.push(x); }); }); }); D.all = o.qs || L;
    D._raf = function (t) { if (D.dead) return; requestAnimationFrame(D._raf); if (D.pause) { D.last = 0; return; } var ms = D.last ? t - D.last : 16; D.last = t; e.tune(ms); D.step(Math.min(.05, ms / 1000) * (D.rate || 1)); e.render(); };
  };
  var P = W.Duel.prototype;
  P.start = function () { this.last = 0; requestAnimationFrame(this._raf); };
  P.kill = function () { this.dead = 1; W.hush(); this.st.kill(); this.e.kill(); this.host.innerHTML = ''; };
  /* 時間軸：打鬥的時間（停格、慢動作會一起慢）*/
  P.at = function (sec, f, keep) { this.tl.push({ t: this.t + sec, f: f, k: keep }); };
  P.tw = function (ob, k, to, sec, ez, cb) { var L = this.tws, i; for (i = L.length - 1; i >= 0; i--) if (L[i].o === ob && L[i].k === k) L.splice(i, 1); L.push({ o: ob, k: k, a: ob[k], b: to, t: 0, s: sec, e: ez || io, cb: cb }); };
  P.step = function (dt0) {
    var D = this, e = D.e, dt = dt0, i, w, x, L; D.rt += dt0; D.ts += (D.tsT - D.ts) * Math.min(1, dt0 * 14); if (D.stop > 0) { D.stop -= dt0; dt *= .05; } dt *= D.ts; D.dt = dt; D.t += dt; S.uTm.value += Math.max(dt, dt0 * .25);
    L = D.tl.filter(function (q) { return q.t <= D.t; }); if (L.length) { D.tl = D.tl.filter(function (q) { return q.t > D.t; }); L.sort(function (a, b) { return a.t - b.t; }).forEach(function (q) { q.f(); }); }
    for (i = 0, L = D.tws.slice(); i < L.length; i++) { w = L[i]; if (D.tws.indexOf(w) < 0) continue; w.t += dt; x = Math.min(1, w.t / w.s); w.o[w.k] = lerp(w.a, w.b, w.e(x)); if (x >= 1) { D.tws.splice(D.tws.indexOf(w), 1); if (w.cb) w.cb(); } }
    if (D.mg) { x = D.mg.t.x - D.mg.f.s * D.mg.r - D.mg.f.x; D.mg.f.x += clamp(x, -15 * dt, 15 * dt); if (D.mg.air) D.mg.f.y += clamp(D.mg.t.y - .38 - D.mg.f.y, -10 * dt, 10 * dt); }
    if (D.tick) D.tick(dt, dt0); if (D.bot) D.botUp(dt0); D.A.up(dt); if (D.B) D.B.up(dt); D.st.up(dt0, [D.A, D.B]); if (D.shard) D.shard.up(dt0);
    D.camUp(dt0); W.lamp(e, (D.A.x + (D.B ? D.B.x : 0)) / 2, 0, 5); W.fxUp(e, dt); W.sprUp(e, dt); e.step(Math.max(dt, .0001)); e.ppUp(dt0); D.hudUp(dt0);
  };
  /* 鏡頭：兩個人都看得到；打中往前推一點點 */
  /* 想答案的時候：身體呼吸、飄的那一點點不算 ➜ 鏡頭完全不動 */
  P.still = function (i, y) { var D = this, h = D._hy || (D._hy = [y, y]); if (D.mode === 'ask' && !D.busy && Math.abs(y - h[i]) < .14) return h[i]; return h[i] = y; };
  P.camUp = function (dt) {
    var D = this, e = D.e, c = D.cam, A = D.A, B = D.B || A, asp = e.W / e.H, k = 1 - Math.exp(-dt * 7), pt = asp < 1, fov = pt ? 52 : 42, tn = Math.tan(fov * D2 / 2), hw = tn * asp, dx = Math.abs(A.x - B.x), dy = 0, ya = D.still(0, A.b.at('hip').y), yb = D.still(1, B.b.at('hip').y), bk = B.b.bk ? B.b.bk * (B.yw > 0 ? -1 : 1) : 0, mx = (A.x + B.x + bk) / 2, fo = D.fo || .5, my = Math.max(.08, Math.max(ya, .8) * (1 - fo) + Math.max(yb, .8) * fo - 1.0), y0 = D.fy0 || .29, y1 = D.fy1 || .87, H, z = Math.max((Math.max(0, Math.abs(ya - yb) - .42) + 2.40) / ((y1 - y0) * 2 * tn), ((dx + Math.abs(bk)) / 2 + (pt ? .85 : 1.25)) / hw, pt ? 5.6 : 5.0); D.fo = (D.fo || .5) + (.5 - (D.fo || .5)) * Math.min(1, dt * 2.2); D.kick *= Math.pow(.004, dt); z = Math.min(z, 8.2); mx = clamp(mx, -1.15, 1.15);
    if (D.shot) { D.shot(dt, c); } else { c.x += (mx - c.x) * k; c.z += (z - c.z) * k; c.lx += (mx - c.lx) * k; H = c.z * 2 * tn; k = 1 - Math.exp(-dt * (my > .4 ? 11 : 7)); var ty = my + 1.02 + ((y0 + y1) / 2 - .5) * H; c.ly += (ty - c.ly) * k; c.y += (Math.max(.55, ty - .02 - (my > .4 ? .25 : 0)) - c.y) * k; c.fov += (fov - c.fov) * k; }
    e.look([c.x, c.y, c.z - D.kick * .5], [c.lx, c.ly, 0], c.fov - D.kick * 2, 1);
  };
  P.camSnap = function () { var D = this, s = D.shot; D.shot = null; for (var i = 0; i < 40; i++) D.camUp(.1); D.shot = s; };

  /* ===== 打中 ===== p ＝ 打到的點；k ＝ 多重 1～3；o ＝ {c 顏色, re 反應, kb 打退, n 算幾下} */
  P.hit = function (p, k, o) {
    var D = this, e = D.e, B = o.to || D.B, A = B === D.B ? D.A : D.B, s = A.s, c = o.c || A.b.fx, i; D.stop = Math.max(D.stop, .035 + k * .022); D.kick = Math.max(D.kick, k * .32); B.fl = Math.max(B.fl, .28 + k * .12);
    W.spr(e, 'brs', k > 1.9 ? 13 : 2, { x: p.x, y: p.y, z: .45, s: .9 + k * .62, d: .26 + k * .05, r: rnd(0, TAU), rv: rnd(-1, 1), a: 1.15, c: o.c, ca: o.c ? .6 : 0, g0: .45, g1: 1.15, in: .02, out: .75 }); if (k > 1.6) W.spr(e, 'brs', 12, { x: p.x, y: p.y, z: .3, s: 1.2 + k * .7, d: .34, a: .9, c: c, ca: .7, g0: .2, g1: 1.3, in: .02, out: .8 });
    e.sparks({ x: p.x, y: p.y, z: .4 }, Math.round(8 + k * 9), 4 + k * 2.2, c, .10 + k * .04, { x: s * .8, y: .25 }); e.glows({ x: p.x, y: p.y, z: .3 }, 5, 1.6 + k, c, .18, .35); e.light({ x: p.x, y: p.y, z: 1.2 }, c, 8 + k * 5, 7, .22); D.st.flash({ x: p.x, y: .2, z: 0 }, c, .5 + k * .35, 3 + k);
    if (o.re) { B.play(o.re, { f: o.re === 'la' ? rnd(0, 60) : 3, sp: o.rs || 1.3, bt: .04, nx: o.re === 'rh' || o.re === 'rg' ? 'gd' : null, rm: 0 }); B.vx = s * (o.kb || .5); B.fr = .002; } if (B === D.B) D.hits(o.n || 1); for (i = 0; i < k * 2; i++) D.dust(B.x + rnd(-.3, .3), .5);
  };
  P.dust = function (x, k, vx) { this.e.p(x, .08, rnd(-.3, .4), (vx || 0) + rnd(-.8, .8), rnd(.2, .8) * k, rnd(-.2, .3), rnd(.4, .9), rnd(.35, .8) * k, lin('#d9d2cc').multiplyScalar(.55), 2, -.3, 2.4); };
  /* 重重落地：尖尖的水花塵土＋地上一圈＋裂開 */
  P.slamFx = function (x, k, c) { var D = this, e = D.e, i, a; k = k || 1; W.spr(e, 'brs', 6, { x: x, y: .62 * k, z: .2, s: 3.0 * k, sy: .8, d: .55, a: 1.05, g0: .35, g1: 1.1, in: .02, out: .6 }); W.spr(e, 'cir', 5, { x: x, y: .03, z: 0, lay: 1, s: 4.2 * k, d: .6, a: .9, c: c || '#ffd9a0', ca: .6, g0: .2, g1: 1.15, rv: 2, dt: 1, ro: 3 }); e.shock({ x: x, y: .02, z: 0 }, 2.8 * k, { c: c || '#fff1d0', m: .5 }); e.crack({ x: x, z: 0 }, 1.3 * k, { c: c || '#ffb347', d: '#ff6a2a' }); e.rocks({ x: x, y: 0, z: 0 }, Math.round(12 * k), 4.6 * k, .075 * k); for (i = 0; i < 14 * k; i++) { a = rnd(0, TAU); e.p(x + Math.cos(a) * .3, .1, Math.sin(a) * .2, Math.cos(a) * rnd(1.4, 4) * k, rnd(.4, 1.8), Math.sin(a) * 1.2, rnd(.5, 1.1), rnd(.5, 1.2) * k, lin('#d9d2cc').multiplyScalar(.6), 2, -.2, 2.4); } e.light({ x: x, y: .5, z: 1.2 }, c || '#ffd9a0', 22 * k, 9, .4); D.st.flash({ x: x, y: 0, z: 0 }, c || '#ffd9a0', 1.3 * k, 4.4); D.kick = Math.max(D.kick, .9 * k); };
  /* 衝過去：留下殘影和一條光 */
  P.dash = function (f, x, sec, y) { var D = this, e = D.e, x0 = f.x, y0 = f.y, s = Math.sign(x - x0) || f.s, i; f.vx = 0; f.gon = 1; if (Math.abs(x - x0) > .35) { f.play(W.moClip('dash') ? 'dash' : 'gd', { bt: .04, rm: 0 }); W.spr(e, 'comet', f.s > 0 ? 0 : 1, { x: x0, y: y0 + 1.0, z: -.1, s: 2.2, sx: 1.5 * s, sy: .55, d: .22, a: .55, c: f.b.fx, ca: .8, g0: .9, g1: 1, at: function (q, k) { q.x = f.x - s * 1.0; q.y = f.y + 1.0; } }); } D.tw(f, 'x', x, sec, eo); if (y !== undefined) D.tw(f, 'y', y, sec, eo); for (i = 0; i < 5; i++) D.dust(x0, .6, -s * 1.6); D.at(sec, function () { f.gon = 0; }); };

  /* ===== 招式 ===== 每一招最後叫 fin()；時間都是打鬥的時間 */
  /* 一下一下打：L ＝ [招式名字, …] */
  P.cross = function (cb, air) {
    var D = this, A = D.A, B = D.B, s = A.s, x = B.x + s * 1.35, e = D.e; if (!(s * B.x > 1.25)) return cb(); A.play('dash', { bt: .04, rm: 0 }); A.gon = 1; A.vx = 0; D.tw(A, 'x', x, .17, li); D.tw(A, 'z', .55, .08, eo, function () { D.tw(A, 'z', 0, .08); }); W.spr(e, 'comet', s > 0 ? 0 : 1, { x: A.x, y: A.y + 1, z: .3, s: 2.6, sx: 1.6 * s, sy: .6, d: .26, a: .8, c: A.b.fx, ca: .75, g0: .9, g1: 1, at: function (q) { q.x = A.x - s * 1.0; q.y = A.y + 1; } });
    D.at(.17, function () { A.s = -s; B.s = s; A.gon = 0; D.dust(A.x, .8, s); D.dust(A.x, .8, s); cb(); });
  };
  P.string = function (L, fin, o) {
    var D = this, A = D.A, B = D.B, i = 0; o = o || {}; function one() {
      var n = L[i++], m = MV[n], last = i >= L.length, x = B.x - A.s * m[2] * A.big, d = Math.abs(x - A.x), sec = clamp(d / 15, .02, .17); if (d > .12) D.dash(A, x, sec, o.air ? B.y - .38 : undefined);
      D.at(d > .12 ? sec : 0, function () { var h = (W.moClip(n)[4] - m[0]) / 30 / m[1]; B.vx *= .15; D.mg = { f: A, t: B, r: m[2] * A.big, air: o.air }; A.play(n, { f: m[0], sp: m[1], bt: .05, rm: 0, nx: o.air ? null : 'gd' }); D.trail(A, m[6], h + .10); D.at(h, function () { D.mg = null; var p = A.at(m[6]); p.x += (B.x - A.s * .12 - p.x) * .45; D.hit(p, m[5], { re: o.air ? 'lc' : m[3] === 'la' ? 'rh' : m[3], kb: o.air ? .25 : m[4] * (last ? 1.25 : .55), rs: 1.4 }); if (o.air) { B.vy = .5; } var w = last ? .16 : .11, h2 = m[7] ? (m[7] - W.moClip(n)[4]) / 30 / m[1] : 0; if (h2) D.at(h2, function () { D.hit(A.at(m[6]), 1.9, { re: o.air ? 'lc' : 'rh', kb: o.air ? .25 : 1.2, rs: 1.4 }); }); D.at(w + h2, function () { if (last) fin(); else one(); }); }); });
    } D.cross(one, o.air);
  };
  /* 手腳劃過去的光 */
  P.trail = function (f, part, sec) { var D = this, e = D.e, t = 0, c = hot(f.b.fx, 1.5), p0 = null; D.trs = D.trs || []; D.trs.push({ t: sec, f: function (dt) { var p = f.at(part), i, n, x; if (p0) { n = 4; for (i = 0; i < n; i++) { x = i / n; e.p(lerp(p0.x, p.x, x), lerp(p0.y, p.y, x), lerp(p0.z, p.z, x) + .02, 0, 0, 0, .20, .20, c, 0, 0, 0); } } p0 = p; } }); };
  /* 能量光束：手掌推出去，穿過整個畫面 */
  P.beamAt = function (A, B, sec, c1, c2, w, n, fin) {
    var D = this, e = D.e, t = 0, k = 0, hitT = 0, s = A.s; D.beam.m.uniforms.c1.value.copy(lin(c1)); D.beam.m.uniforms.c2.value.copy(lin(c2)); D.bm = function (dt) {
      t += dt; var p = A.at('hR'), a = Math.min(1, t / .06) * Math.min(1, Math.max(0, sec - t) / .10), q = V(p.x + s * (Math.min(1, t / .10) * 11), p.y - .02, .1); p.x += s * .12; p.z = .1; D.beam.set(p, q, w * (1 + .08 * Math.sin(t * 60)), a * 1.15); if (t < sec) { hitT -= dt; if (t > .06 && hitT <= 0 && k < n) { hitT = (sec - .1) / n; k++; D.hit({ x: B.x - s * .1, y: p.y + rnd(-.12, .12), z: .3 }, 1.5, { c: c1, re: 'rg', kb: 1.5, rs: 1 }); } for (var i = 0; i < 3; i++) e.p(p.x + s * rnd(0, 5), p.y + rnd(-.2, .2), .2, s * rnd(4, 10), rnd(-1, 1), 0, rnd(.2, .4), rnd(.06, .16), hot(c1, 1.8), 1, 0, 0); e.light(p, c1, 14, 7, .1); D.st.flash({ x: p.x + s * 2, y: 0, z: 0 }, c1, .8, 4); } else { D.beam.set(p, q, .1, 0); D.bm = null; if (fin) fin(); }
    };
  };
  var GS = [['jab', 'crs', 'rhk'], ['hok', 'bfs', 'sdk'], ['crs', 'bsk'], ['jab', 'dbl', 'crc'], ['bfs', 'crs', 'cap'], ['jab', 'hok', 'bsk'], ['rhk', 'crc'], ['crs', 'hok', 'sdk']], AS = [['rhk', 'crc'], ['jab', 'crs', 'rhk'], ['dbl', 'crc'], ['hok', 'bfs', 'rhk']];
  W.FGS = GS;
  var GM = {
    /* 拳腳連打 */
    str: function (D, fin) { D.string(GS[+W.bag('fgs', GS.map(function (q, i) { return String(i); }))], fin); },
    /* 連續快拳 */
    flr: function (D, fin) { var A = D.A, B = D.B, i; D.dash(A, B.x - A.s * .92 * A.big, .14); D.at(.14, function () { A.play('flr', { sp: 1.9, bt: .05, rm: 0 }); for (i = 0; i < 7; i++) (function (i) { D.at(.05 + i * .065, function () { var p = A.at(i % 2 ? 'hR' : 'hL'); D.hit(p, .8, { re: 'rh', kb: .12, rs: 2.2 }); D.stop = .012; }); })(i); D.at(.54, function () { D.string(['bsk'], fin); }); }); },
    /* 手掌推出能量光束 */
    bls: function (D, fin) { var A = D.A, B = D.B, e = D.e, c = A.b.fx; D.dash(A, clamp(B.x - A.s * 2.7, -3.2, 3.2), .16); D.at(.16, function () { A.play('bls', { f: 4, sp: 1.7, bt: .08, rm: 0 }); var q = W.spr(e, 'aura', 0, { x: A.x, y: .95, z: -.2, s: 2.5, sx: .62, d: .6, a: .8, c: c, ca: .75, g0: .8, g1: 1.1, wv: .05, wy: .8 }), o = W.spr(e, 'brs', 11, { x: A.x, y: 1.3, z: .3, s: .9, d: .46, a: 1.1, c: c, ca: .7, g0: .15, g1: 1, rv: 6, at: function (z) { var p = A.at('hR'); z.x = p.x; z.y = p.y; z.z = .3; } }); D.at(.44, function () { var p = A.at('hR'); W.spr(e, 'brs', 12, { x: p.x + A.s * .2, y: p.y, z: .3, s: 1.7, d: .3, a: 1.2, c: c, ca: .7, g0: .2, g1: 1.2 }); D.kick = 1; D.beamAt(A, B, .52, c, '#ffffff', .62, 5, function () { B.vx = A.s * 4; A.idle(.2); fin(); }); }); }); },
    /* 抓住 ➜ 電 ➜ 爆開 */
    vol: function (D, fin) { var A = D.A, B = D.B, e = D.e, c = A.b.fx, i; D.dash(A, B.x - A.s * .95 * A.big, .15); D.at(.15, function () { A.play('chg', { f: 20, sp: 1, bt: .08, rm: 0 }); B.play('rg', { f: 5, to: 8, sp: 1, bt: .05, rm: 0 }); B.y = 0; D.tw(B, 'y', .32, .2); B.air = 1; B.g = 0; B.vy = 0; for (i = 0; i < 5; i++) (function (i) { D.at(.08 + i * .10, function () { D.hit({ x: B.x + rnd(-.15, .15), y: B.y + rnd(.7, 1.5), z: .2 }, .9, { c: c, kb: 0 }); D.stop = .015; W.fx(e, 'bolt', { c: c, x: B.x + rnd(-.3, .3), y: B.y + rnd(.6, 1.4), z: .3, s: rnd(1.4, 2.4), d: .16, r: rnd(0, 6), a: 1.2, g0: .8, g1: 1.05, ro: 41 }); W.spr(e, 'aura', 1, { x: B.x, y: B.y + .95, z: .15, s: 2.4, sx: .6, d: .16, a: .9, c: c, ca: .8, g0: 1, g1: 1.05, wv: .06, wy: 2 }); }); })(i); D.at(.62, function () { A.play('crs', { f: 3, sp: 1.6, bt: .05, rm: 0, nx: 'gd' }); D.at(.10, function () { B.air = 0; B.y = 0; var p = V(B.x, 1.15, .3); D.hit(p, 2.6, { c: c, re: 'rg', kb: 4.6, rs: .9 }); W.spr(e, 'brs', 1, { x: p.x + A.s * .5, y: 1.2, z: .1, s: 3.4, d: .4, a: 1.1, c: c, ca: .7, g0: .3, g1: 1.15, r: rnd(0, 6) }); D.at(.18, fin); }); }); }); }
  };
  W.FGM = GM;
  /* 打上天 ➜ 時間停住，兩個人停在空中 */
  P.launch = function (fin) {
    var D = this, A = D.A, B = D.B, e = D.e, k = W.bag('fln', ['upc', 'cap', 'ups']); D.air = 1;
    var up = function (p) { D.hit(p, 2.4, { re: 'la', kb: .3 }); W.spr(e, 'brs', 5, { x: B.x, y: 1.5, z: -.1, s: 2.2, sy: 1.7, d: .5, a: .8, c: A.b.fx, ca: .6, g0: .6, g1: 1.1 }); B.fly(A.s * .55, 8.6, 14); B.wp = -1.2; D.slamFx(B.x, .45, A.b.fx); D.at(.32, function () { B.g = 0; B.vy = .12; B.vx = .06 * A.s; B.wp = 0; B.pit = 0; D.airUp(function () { fin(); }); }); };
    if (k === 'ups') { D.dash(A, B.x - A.s * 1.05 * A.big, .15); D.at(.15, function () { A.play('ups', { f: 4, sp: 1.6, bt: .06, rm: 0 }); D.at(.16, function () { W.spr(e, 'cir', 1, { x: B.x, y: .03, z: 0, lay: 1, s: 3, d: .6, a: 1.1, c: A.b.fx, ca: .6, g0: .3, g1: 1.05, rv: 4, dt: 1, ro: 3 }); W.fx(e, 'pillar', { c: A.b.fx, x: B.x, y: 1.6, z: 0, s: 4.6, sx: .55, d: .5, a: 1, hold: 1 }); up(V(B.x, 1.0, .3)); }); }); return; }
    var m = MV[k]; D.dash(A, B.x - A.s * m[2] * A.big, .15); D.at(.15, function () { var h = (W.moClip(k)[4] - m[0]) / 30 / m[1]; A.play(k, { f: m[0], sp: m[1], bt: .05, rm: 0 }); D.trail(A, m[6], h + .2); D.at(h, function () { up(A.at(m[6])); if (k === 'upc') { A.fly(A.s * .2, 4.4, 16); } }); });
  };
  /* 主角追上去 */
  P.airUp = function (cb) { var D = this, A = D.A, B = D.B; A.g = 0; A.vy = 0; A.vx = 0; A.air = 1; D.dash(A, B.x - A.s * 1.15, .16, B.y - .38); D.at(.16, function () { A.vy = 0; A.g = 0; A.play('jump', { f: 13, to: 14, sp: 1, bt: .10, rm: 0 }); cb(); }); };
  P.airStr = function (fin) { var D = this, A = D.A, B = D.B, k = W.bag('fas', ['s0', 's1', 's2', 's3', 'tor', 'flr']); A.air = 1; A.g = 0; A.vy = 0; if (k[0] === 's') return D.string(AS[+k[1]], function () { A.play('jump', { f: 13, to: 14, bt: .12, rm: 0 }); B.play('la', { f: rnd(0, 50), sp: .6, bt: .15, rm: 0 }); fin(); }, { air: 1 }); D.dash(A, B.x - A.s * .95, .10, B.y - .38); D.at(.10, function () { var i, n = k === 'tor' ? 4 : 7, dt = k === 'tor' ? .11 : .062; A.play(k, { sp: 1.6, bt: .05, rm: 0 }); if (k === 'tor') A.wt = 17; for (i = 0; i < n; i++) (function (i) { D.at(.05 + i * dt, function () { D.hit({ x: B.x - A.s * .15, y: B.y + rnd(.9, 1.3), z: .3 }, k === 'tor' ? 1.3 : .8, { re: 'lc', kb: .12, rs: 1.8 }); D.stop = k === 'tor' ? .03 : .012; }); })(i); D.at(.08 + n * dt, function () { A.wt = 0; A.tw = 0; A.play('jump', { f: 13, to: 14, bt: .12, rm: 0 }); B.play('la', { f: 10, sp: .6, bt: .15, rm: 0 }); fin(); }); }); };
  /* 重重打回地上 */
  P.slam = function (fin) {
    var D = this, A = D.A, B = D.B, e = D.e, k = W.bag('fsl', ['axe', 'slm', 'fkk']); D.air = 0; var hitDown = function () { D.hit({ x: B.x, y: B.y + 1.1, z: .3 }, 2.8, { re: 'la', kb: 0 }); D.fo = 1; B.play('lf', { bt: .05, rm: 0 }); B.fly(A.s * 1.6, -15, 10); B.pit = 0; B.onLand = function () { B.fr = .002; B.vx = A.s * 1.4; B.lie = 1; B.play('dn', { f: 3, sp: 1.6, bt: .03, rm: 0 }); D.slamFx(B.x, 1.05, A.b.fx); D.hits(1); D.at(.30, function () { D.rise(B); }); }; A.fly(-A.s * .5, 0, 22); A.play('jump', { f: 16, to: 21, sp: .7, bt: .12, rm: 0 }); A.onLand = function () { A.fr = .0005; A.vx = 0; A.play('hln', { f: 0, sp: 1.6, bt: .05, rm: 0, nx: 'gd' }); D.dust(A.x, 1); D.dust(A.x, 1); }; D.at(.42, fin); };
    if (k === 'axe') { D.dash(A, B.x - A.s * 1.0, .14, B.y + .55); D.at(.14, function () { A.play('axe', { f: 12, sp: 2.2, bt: .06, rm: 0 }); D.trail(A, 'fL', .3); D.at(.21, hitDown); }); } else if (k === 'slm') { D.dash(A, B.x - A.s * .55, .14, B.y + .85); D.at(.14, function () { A.play('slm', { f: 4, sp: 1.3, bt: .08, rm: 0 }); D.at(.20, hitDown); }); } else { D.dash(A, B.x - A.s * 1.5, .16, B.y + 1.5); D.at(.16, function () { A.play('fkk', { bt: .08, rm: 0 }); A.gon = 1; D.tw(A, 'x', B.x - A.s * .7, .16, li); D.tw(A, 'y', B.y + .35, .16, li); D.at(.16, function () { A.gon = 0; hitDown(); }); }); }
  };
  /* 爬起來。已經在爬 ➜ 不重新爬，只記下「爬起來以後要做的事」（不然點得很快的學生會停住）*/
  P.rise = function (f, cb) { if (f.rz && f.c.n === 'gu') { if (cb) f.rz.push(cb); return; } f.rz = cb ? [cb] : []; f.lie = 0; f.stopSpin(); f.play('gu', { f: 0, sp: 1.9, bt: .22, rm: 0, nx: function () { var L = f.rz || []; f.rz = null; f.idle(); L.forEach(function (c) { c(); }); } }); };

  /* ===== 照順序點對一個字 ➜ 選一招 ===== i ＝ 第幾個字、n ＝ 一共幾個（最後一個是標點）*/
  P.act = function (i, n, fin) {
    var D = this, left = n - 1 - i; if (left === 0) return D.ult(fin); D.hpFoe(1 - .62 * (i + 1) / (n - 1));
    if (D.air) return left === 1 ? D.slam(fin) : D.airStr(fin);
    if (left === 1) return D.launch(function () { D.airStr(function () { D.slam(fin); }); });
    if (left === 2) return D.launch(fin);
    GM[D.o.mv && GM[D.o.mv] ? D.o.mv : W.bag('fgm', Object.keys(GM))](D, fin);
  };

  /* ===== 出題 ===== */
  P.ask = function (q) { var D = this; D.q = q; D.i = 0; D.n = q.t.length; D.miss = 0; D.wr = []; D.que = []; D.t0 = D.rt; D.cards(q); D.mode = 'ask'; D.busy = 0; D.hintT = D.rt + 9; };
  P.tap = function (c) {
    var D = this, k; if (D.mode !== 'ask' || c.off) return; k = D.i; if (c.w !== D.q.t[k][0]) return D.bad(c); c.off = 1; c.el.classList.add('go'); D.i++; D.stat.ok++; if (!D.miss) D.stat.first++; D.fill(k, c); W.say(W1WA[c.w], null, .8); D.que.push(k); D.hintT = D.rt + 9; D.hint(0); if (D.i >= D.n) { D.mode = 'fin'; } D.pump();
  };
  P.pump = function () { var D = this, k; if (D.busy || !D.que.length) return; k = D.que.shift(); D.busy = 1; D.freeze(0); D.act(k, D.n, function () { D.busy = 0; if (D.que.length) D.pump(); else if (D.air && D.mode === 'ask') D.freeze(1); }); };
  /* 在空中等學生：時間停住（背景變黑白、大時鐘慢慢轉）*/
  P.freeze = function (v) { var D = this, e = D.e; if (v === D.hold) return; D.hold = v; D.tsT = v ? .035 : 1; if (!v) D.ts = 1; D.gyT = v ? .82 : 0; if (v) { var mx = (D.A.x + D.B.x) / 2, my = (D.A.y + D.B.y) / 2 + .9; D.clk = W.spr(e, 'clk', 0, { x: mx, y: my, z: -1.6, s: 5.2, sx: 1.333, d: 600, a: .80, g0: 1, g1: 1, ro: 2, in: 0, dt: 1, at: function (q, x, dt) { q.r = -D.rt * .10; q.x = (D.A.x + D.B.x) / 2; } }); } else { if (D.clk && D.clk.q) D.clk.q.off = 1; D.clk = null; e.ring({ x: (D.A.x + D.B.x) / 2, y: 1.6, z: 0 }, 3, { c: '#ffe9b0', m: .4 }); } };
  /* 點錯：怪獸反擊，扣一格血 */
  P.bad = function (c) {
    var D = this, A = D.A, B = D.B, e = D.e, n; c.el.classList.remove('no'); void c.el.offsetWidth; c.el.classList.add('no'); setTimeout(function () { c.el.classList.remove('no'); }, 900); D.miss++; D.stat.miss++; D.wr.push([D.i, c.w]); if (D.miss >= 2) D.hint(1); if (D.busy || D.que.length) return; D.busy = 1; D.freeze(0); D.combo = 0; D.hits(0); D.mode = 'cnt';
    var done = function () { D.mode = 'ask'; D.busy = 0; if (D.que.length) D.pump(); };
    if (D.air) { D.air = 0; B.stopSpin(); B.play('slm', { f: 4, sp: 1.4, bt: .08, rm: 0 }); D.dash(B, A.x - B.s * .6, .16, A.y + .5); D.at(.26, function () { D.hit({ x: A.x, y: A.y + 1.1, z: .3 }, 2, { to: A, re: 'la', kb: 0, c: B.b.fx }); D.hurt(); A.fly(-A.s * 1.6, -11, 10); A.onLand = function () { A.fr = .002; A.lie = 1; A.play('dn', { f: 3, sp: 1.6, bt: .03, rm: 0 }); D.slamFx(A.x, .7, B.b.fx); D.at(.26, function () { D.rise(A, done); }); }; B.fly(0, 1, 15); B.play('jump', { f: 16, to: 21, sp: .7, bt: .12, rm: 0 }); B.onLand = function () { B.idle(); B.fr = .0005; B.vx = 0; }; }); return; }
    if (B.b.atk) return B.b.atk(D, done);   /* 機械動物有自己的攻擊（beast.js）*/
    n = W.bag('fct', ['bsk', 'crs', 'rhk', 'sdk']); var m = MV[n], x = A.x - B.s * m[2] * B.big; D.dash(B, x, .18); D.at(.18, function () { var h = (W.moClip(n)[4] - m[0]) / 30 / m[1]; B.play(n, { f: m[0], sp: m[1], bt: .05, rm: 0, nx: 'gd' }); D.trail(B, m[6], h + .1); D.at(h, function () { D.hit(B.at(m[6]), 1.8, { to: A, re: m[3], kb: 3.2, rs: 1, c: B.b.fx }); D.hurt(); D.at(.55, done); }); });
  };
  P.hurt = function () { var D = this; D.hp = Math.max(0, D.hp - 1); D.hpMe(); };

  /* ===== 大招（ult 在 super.js 也可以再加）===== */
  W.FULT = W.FULT || {};
  P.ult = function (fin) { var D = this, L = Object.keys(W.FULT), k = D.o.ult && W.FULT[D.o.ult] ? D.o.ult : W.bag('ful', L); D.mode = 'ult'; if (D.air) { D.air = 0; } D.nameQ(k, function () { W.FULT[k].go(D, function () { D.ko(fin); }); }); };
  P.nameQ = function (k, cb) { cb(); };   /* 名字題：power.js */
  /* K.O.：放慢，怪獸慢慢飛走 */
  P.ko = function (fin) {
    var D = this, A = D.A, B = D.B, e = D.e; D.hpFoe(0); D.mode = 'ko'; B.stopSpin(); B.play('la', { f: 6, sp: .7, bt: .06, rm: 0 }); B.fly(A.s * 3.4, 4.6, 7.4); B.wp = -1.6; D.ts = D.tsT = .30; D.at(.07, function () { D.big('K.O.', 'red', 1.25, 1.6); D.hits(0); }); D.at(.38, function () { D.tsT = 1; });
    B.onLand = function () { B.stopSpin(); B.lie = 1; B.fr = .002; B.vx = A.s * 1.2; B.play('dn', { f: 3, sp: 1.4, bt: .04, rm: 0 }); D.slamFx(B.x, .8, A.b.fx); }; D.at(1.25, function () { D.win(fin); });
  };
  /* 勝利：腳下魔法陣、金色光柱，高舉大劍；唸整句 */
  P.win = function (fin) {
    var D = this, A = D.A, e = D.e, h = A.b.h, q = D.q; D.mode = 'win'; A.air = 0; A.g = 0; if (A.y > .02) D.tw(A, 'y', 0, .12); A.play('swu', { f: 0, sp: 1, bt: .22, rm: 0 }); if (h) { h.swF = 1; } W.spr(e, 'cir', 0, { x: A.x, y: .03, z: 0, lay: 1, s: 5.2, d: 3.4, a: 1, g0: .3, g1: 1, gp: 6, rv: .7, out: .2, dt: 1, ro: 3 }); W.fx(e, 'pillar', { c: '#ffd257', x: A.x, y: 2.5, z: -.55, s: 7.0, sx: .42, d: 3.2, a: .62, hold: 1, ro: 5, dt: 1 }); e.light({ x: A.x, y: 2, z: 1.4 }, '#ffd257', 26, 10, 1.6); D.st.flash({ x: A.x, y: 0, z: 0 }, '#ffd257', 1.4, 4.6);
    var x0 = D.cam.x, t = 0; D.shot = function (dt, c) { t += dt; var k = 1 - Math.exp(-dt * 4), pt = e.W / e.H < 1; c.x += (A.x + .9 - c.x) * k; c.lx += (A.x + .25 - c.lx) * k; c.y += (.86 - c.y) * k; c.ly += (1.28 - c.ly) * k; c.z += ((pt ? 5 : 4.2) - c.z) * k; }; D.ui.classList.remove('ul'); D.clearCards(); D.lit(q); D.stat.sen.push({ en: q.en, z: q.z, miss: D.miss, t: q.t, sec: D.rt - D.t0, wr: D.wr, q: q }); D.at(3.1, function () { if (h) h.swF = 0; D.shot = null; fin && fin(); D.next(); });
  };

  /* ===== 一回合一回合 ===== */
  P.next = function () {
    var D = this, r = D.round++, q; if (D.o.max && r >= D.o.max) return D.end(); q = D.pickQ(); var ns = D.o.stage || +W.bag('fst', D.o.stages || ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16']), fk = D.o.foe || W.bag('ffo', Object.keys(W.FOE)); D.st.pre(ns, function () { D.foe(fk, function () { D.intro(ns, q); }); });
  };
  P.pickQ = function () { var D = this, L = D.all.filter(function (q) { return !(D.used = D.used || {})[q.en]; }); if (!L.length) { D.used = {}; L = D.all; } var q = D.o.q0 ? L.filter(function (x) { return x.en === D.o.q0; })[0] || pick(L) : pick(L); D.used[q.en] = 1; return q; };
  P.foe = function (k, cb) { var D = this, F = D.fs = D.fs || {}, b = F[k]; if (!b) b = F[k] = W.FOE[k].mk(D); D.nf = [k, b]; var w = function () { if (b.ready()) return cb(); b.up(.001, b.f); setTimeout(w, 60); }; if (!b.f) new Fig(D, -1, b); b.f.gone = 1; b.up(.001, b.f); w(); };
  P.hide = function (f) { if (!f) return; f.gone = 1; f.b.up(.001, f); };   /* 換下一隻以前，前一隻要真的收起來 */
  P.intro = function (ns, q) {
    var D = this, A = D.A, e = D.e, k = D.nf[0], F = W.FOE[k], go = function () {
      if (D.B && D.B.b !== D.nf[1]) D.hide(D.B); D.B = new Fig(D, -1, D.nf[1]); D.B.gone = 0; D.fhp = D.fhs = 1; D.air = 0; D.hold = 0; D.gyT = 0; S.uGy.value = 0; D.ts = D.tsT = 1; D.tl = []; D.tws = []; A.stopSpin(); A.s = A.yw = 1; A.big = A.b.big; A.x = -1.45; A.y = 0; A.z = 0; A.vx = A.vy = 0; A.air = 0; A.lie = 0; A.idle(0); D.B.x = 1.45; D.B.idle(0); D.st.show(ns); D.hudFoe(F, k); D.camSnap(); if (!D.fc0) { D.fc0 = 1; D.face(A, 'l', D.B); } D.face(D.B, 'r', A); D.mode = 'intro'; if (D.H.sq) { D.H.sq.parentNode.removeChild(D.H.sq); D.H.sq = null; } D.ui.classList.remove('ul', 'mn'); D.combo = 0; D.hits(0); D.hpMe(); D.hpFoe(1);
      D.st.u.uDk.value = 0; var c = D.cam, t = 0; c.x = -.9; c.z = 3.1; c.y = .7; c.ly = 1.15; c.lx = -.9; D.shot = function (dt, c) { t += dt; var k = 1 - Math.exp(-dt * 3.4); if (t < .75) { c.x += (.95 - c.x) * k * 1.3; c.lx = c.x + .15; } else { D.shot = null; } }; D.big('ROUND ' + D.round, 'steel', .95, 1); D.at(1.0, function () { D.big('FIGHT!', 'fire', .50, 1.5); D.kick = 1; }); D.at(1.58, function () { D.slots(q); }); D.at(1.66, function () { D.ask(q); });
    }; if ((D.round === 1 && !D.glass1) || !D.st.n) go(); else { D.glass1 = 0; D.glass(go); }
  };
  P.end = function () { var D = this; D.mode = 'end'; if (D.onEnd0) D.onEnd0(); else if (D.o.onEnd) D.o.onEnd(D.stat); };

  /* ===== 世界像玻璃一樣碎開 ➜ 後面是另一個地方 =====（把現在的畫面拍下來，切成一片一片飛走）*/
  function Glass(e) { var q = this, R = [0, .16, .36, .62, 1.0, 1.7], A = 14, P = [], C = [], I = [], UV = [], i, j, n = 0; for (i = 0; i < R.length - 1; i++) for (j = 0; j < A; j++) { var a0 = (j + (i % 2 ? .5 : 0)) / A * TAU, a1 = (j + 1 + (i % 2 ? .5 : 0)) / A * TAU, jt = function (r, a) { var s = Math.sin(a * 7.3 + r * 31) * .06 * (r > .1 ? 1 : 0); return [Math.cos(a + s) * r * (1 + s), Math.sin(a + s) * r * (1 + s)]; }, p = [jt(R[i], a0), jt(R[i + 1], a0), jt(R[i + 1], a1), jt(R[i], a1)], cx = (p[0][0] + p[1][0] + p[2][0] + p[3][0]) / 4, cy = (p[0][1] + p[1][1] + p[2][1] + p[3][1]) / 4, rd = [rnd(-1, 1), rnd(-1, 1), rnd(0, 1)]; p.forEach(function (v) { P.push(v[0], v[1], 0); C.push(cx, cy, rd[0], rd[2]); }); I.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('aC', new T.Float32BufferAttribute(C, 4)); g.setIndex(I); q.cv = U.mk(1024, 1024); q.t = new T.CanvasTexture(q.cv); q.t.colorSpace = T.NoColorSpace; q.t.generateMipmaps = false; q.t.minFilter = T.LinearFilter;
    q.u = { t: { value: q.t }, uK: { value: 0 }, uGy: { value: 0 }, uP: { value: new T.Vector4(0, 0, 1, 1) } }; q.m = new T.ShaderMaterial({ uniforms: q.u, transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, toneMapped: false, vertexShader: 'attribute vec4 aC;uniform float uK;uniform vec4 uP;varying vec2 vS;varying float vL,vE;void main(){vec2 c=aC.xy;vec3 p=vec3(position.xy-c,0.);float k=max(0.,uK-aC.w*.22),a=k*k*(2.6+aC.w*4.)*sign(aC.z+.01),b=k*(3.+aC.w*5.)*aC.z;p*=1.-smoothstep(.9,1.5,k);float ca=cos(b),sa=sin(b);p=vec3(p.x*ca,p.y,p.x*sa);ca=cos(a);sa=sin(a);p=vec3(p.x*ca-p.y*sa,p.x*sa+p.y*ca,p.z);vec2 d=normalize(c+vec2(.0001,.0))*(k*k*(1.6+aC.w*2.));d.y-=k*k*k*1.7;vec2 w=c+p.xy*(1.+k*.5)+d;vec2 s0=position.xy;vS=(s0*2.*uP.zz*vec2(1./uP.w,1.)+uP.xy)*.5+.5;vL=.75+.5*abs(sa)+k*.3;vE=uK;gl_Position=vec4(w*2.*uP.z*vec2(1./uP.w,1.)+uP.xy,0.,1.);}', fragmentShader: 'precision highp float;uniform sampler2D t;varying vec2 vS;varying float vL,vE;' + W.INV + 'void main(){vec3 c=w1I(texture2D(t,clamp(vS,0.,1.)).rgb);gl_FragColor=vec4(c*mix(1.,vL,step(.001,vE)),1.);}' }); q.o = new T.Mesh(g, q.m); q.o.frustumCulled = false; q.o.renderOrder = 300; q.o.visible = false; e.S.add(q.o); q.e = e;
    /* 裂痕 */
    var s = '<svg viewBox="-100 -100 200 200" preserveAspectRatio="none">', k; for (j = 0; j < A; j++) { var a = j / A * TAU; s += '<path d="M0 0'; for (i = 1; i < R.length; i++) { k = a + (i % 2 ? .5 : 0) / A * TAU; s += 'L' + (Math.cos(k) * R[i] * 100).toFixed(1) + ' ' + (Math.sin(k) * R[i] * 100).toFixed(1); } s += '"/>'; } q.svg = s + '</svg>'; }
  P.glass = function (cb) {
    var D = this, e = D.e, q = D.shard = D.shard || new Glass(e), x = q.cv.getContext('2d'), t = 0, st = 0, p; e.render(); x.drawImage(e.cv, 0, 0, 1024, 1024); q.t.needsUpdate = true; p = D.hitP || { x: .5, y: .5 }; q.u.uP.value.set(p.x * 2 - 1, 1 - p.y * 2, 1.25, e.W / e.H); q.u.uK.value = 0; q.o.visible = true; cb(); if (D.cr) D.cr.parentNode.removeChild(D.cr); D.cr = null;
    q.up = function (dt) { t += dt; q.u.uK.value = t < .10 ? 0 : (t - .10) * 1.75; if (t > 1.05) { q.o.visible = false; q.up = NO; } }; e.pp.fl = .5; e.pp.flc = lin('#dff4ff');
  };
  /* 用很重的一招把世界打碎，換地方繼續打（同一句裡面）*/
  P.brk = function (fin) {
    var D = this, A = D.A, B = D.B, e = D.e, ns = +W.bag('fst', D.o.stages || ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16']); if (!(D.st.TX[ns] && D.st.TX[ns].ok)) { D.st.pre(ns); return D.string(['crs', 'bsk'], fin); }
    D.string(['hok', 'bsk'], function () {
      var c = A.b.fx; B.play('la', { f: 8, sp: 1, bt: .05, rm: 0 }); B.fly(A.s * 9, 2.6, 3); B.wp = -5; W.spr(e, 'brs', 7, { x: B.x, y: 1.2, z: .3, s: 3.2, d: .4, a: 1.1, g0: .3, g1: 1.1 }); D.at(.16, function () {
        var s = e.scr(V(B.x, B.y + 1, 0), 0); D.hitP = { x: clamp(s.x / e.W, .2, .8), y: clamp(s.y / e.H, .25, .7) }; D.glass(function () { D.st.show(ns); B.stopSpin(); A.s = A.yw = 1; B.s = B.yw = -1; B.x = 1.0; B.y = 5.2; B.vx = 0; B.fly(.4, -6, 12); B.play('lf', { bt: 0, rm: 0 }); A.x = -1.9; A.y = 0; A.idle(0); D.camSnap(); B.onLand = function () { B.lie = 1; B.fr = .002; B.play('dn', { f: 3, sp: 1.6, bt: .03, rm: 0 }); D.slamFx(B.x, 1, c); D.hits(1); D.at(.24, function () { D.rise(B); D.at(.34, fin); }); }; });
      });
    });
  };
  GM.brk = function (D, fin) { D.brk(fin); };

  /* ===== 畫面上的東西 ===== */
  var CSS = '.fd{--c1:#3fd8ff;--c2:#ff3c5a}.fd .hb{position:absolute;top:calc(1*var(--u));width:calc(50% - 6.4*var(--u));height:calc(7*var(--u));z-index:6;pointer-events:none}.fd .hb.l{left:calc(1*var(--u))}.fd .hb.r{right:calc(1*var(--u))}.fd .hb .pt{position:absolute;top:0;width:calc(7*var(--u));height:calc(7*var(--u));background:#0a1230;-webkit-clip-path:polygon(18% 0,100% 0,82% 100%,0 100%);clip-path:polygon(18% 0,100% 0,82% 100%,0 100%)}.fd .hb .pt canvas{position:absolute;left:4%;top:4%;width:92%;height:92%;-webkit-clip-path:inherit;clip-path:inherit}.fd .hb.l .pt{left:0;background:linear-gradient(120deg,#fff,var(--c1) 60%)}.fd .hb.r .pt{right:0;-webkit-clip-path:polygon(0 0,82% 0,100% 100%,18% 100%);clip-path:polygon(0 0,82% 0,100% 100%,18% 100%);background:linear-gradient(240deg,#fff,var(--c2) 60%)}' +
    '.fd .hb .bx{position:absolute;top:calc(2.9*var(--u));height:calc(3*var(--u));background:#050a1e;-webkit-clip-path:polygon(0 0,100% 0,calc(100% - 1.1*var(--u)) 100%,calc(-1.1*var(--u)) 100%);clip-path:polygon(0 0,100% 0,calc(100% - 1.1*var(--u)) 100%,calc(-1.1*var(--u)) 100%)}.fd .hb.l .bx{left:calc(6.4*var(--u));right:0}.fd .hb.r .bx{right:calc(6.4*var(--u));left:0;-webkit-clip-path:polygon(0 0,100% 0,calc(100% + 1.1*var(--u)) 100%,calc(1.1*var(--u)) 100%);clip-path:polygon(0 0,100% 0,calc(100% + 1.1*var(--u)) 100%,calc(1.1*var(--u)) 100%)}.fd .hb .bx i,.fd .hb .bx u{position:absolute;top:calc(.32*var(--u));bottom:calc(.32*var(--u));left:0;right:0;transform-origin:0 50%}.fd .hb.l .bx i,.fd .hb.l .bx u{transform-origin:100% 50%}.fd .hb .bx u{background:#e01c34;transition:transform .55s .22s cubic-bezier(.3,0,.3,1)}.fd .hb .bx i{background:linear-gradient(180deg,#fff3b8,#ffc93a 45%,#ff9312);transition:transform .12s}.fd .hb.l .bx i{background:linear-gradient(180deg,#e2fbff,#4fd9ff 45%,#148cf2)}.fd .hb.l .bx s{position:absolute;top:0;bottom:0;width:calc(.5*var(--u));background:#050a1e;margin-left:calc(-.25*var(--u))}.fd .hb b{position:absolute;top:calc(-.1*var(--u));font-size:max(17px,calc(2.3*var(--u)));line-height:1.2;white-space:nowrap;color:#fff;text-shadow:0 2px 0 #0a1230,0 0 calc(.8*var(--u)) #0a1230,0 0 calc(.4*var(--u)) #0a1230}.fd .hb.l b{left:calc(7.2*var(--u))}.fd .hb.r b{right:calc(7.2*var(--u))}' +
    '.fd .pz{left:50%;right:auto;margin-left:calc(-4.4*var(--u));top:calc(.6*var(--u));width:calc(8.8*var(--u));height:calc(8.8*var(--u));min-width:60px;min-height:60px}.fd .sq{top:calc(10*var(--u));z-index:7}.fd .sq .q{position:absolute;left:0;right:0;bottom:calc(100% + .2*var(--u));text-align:center}.fd .fz{white-space:nowrap}' +
    '.fd .ht{position:absolute;left:calc(1.2*var(--u));top:37%;z-index:3;pointer-events:none;opacity:0;transition:opacity .25s;display:flex;flex-direction:column;align-items:flex-start}.fd .ht.on{opacity:1}.fd .ht svg{height:calc(12*var(--u));width:auto;display:block}.fd .ht svg+svg{height:calc(5.6*var(--u));margin:calc(-1.5*var(--u)) 0 0 calc(.6*var(--u))}.fd .ht.p{animation:fdht .16s}@keyframes fdht{0%{transform:scale(1.5)}100%{transform:none}}' +
    '.fd.ci .hb,.fd.ci .sq,.fd.ci .ht,.fd.ci .pz,.fd.ul .sq{opacity:0}.fd .sq{transition:opacity .2s}.fd .bg{position:absolute;left:50%;top:50%;z-index:9;pointer-events:none;width:0;height:0}.fd .bg svg{position:absolute;left:0;top:0;height:calc(20*var(--u));width:calc(20*var(--u)*var(--lw));margin:calc(-10*var(--u)) 0 0 calc(-10*var(--u)*var(--lw));max-width:none}' +
    '.fd .wcs{position:absolute;left:0;right:0;bottom:calc(1.4*var(--u));z-index:8;display:flex;flex-wrap:wrap;justify-content:center;gap:calc(1.2*var(--u)) calc(1.4*var(--u));padding:0 calc(1.5*var(--u));pointer-events:none}.fd .wc{pointer-events:auto;height:max(74px,calc(8.6*var(--u)));min-width:max(84px,calc(9*var(--u)));padding:0 calc(2*var(--u)) calc(.5*var(--u));display:flex;align-items:center;justify-content:center;font-size:max(38px,calc(4.7*var(--u)));line-height:1;white-space:pre;border-radius:calc(1.6*var(--u));background:linear-gradient(180deg,#fffdf4,#ffe9b0 52%,#f7c65c);color:#1b1036;border:calc(.36*var(--u)) solid #fff;box-shadow:0 0 0 calc(.26*var(--u)) #6d420c,0 calc(.7*var(--u)) 0 calc(.2*var(--u)) #3c2206,0 calc(1.2*var(--u)) calc(1.8*var(--u)) rgba(0,0,0,.45);cursor:pointer;touch-action:none;transition:opacity .16s}.fd .wc .ap{color:#d3122e}.fd .wc .gy{color:#918a7a}.fd .wc.pn{font-size:max(52px,calc(6.4*var(--u)));padding-bottom:calc(1.6*var(--u))}.fd .wc.go{opacity:0;pointer-events:none;transform:translateY(calc(-3*var(--u))) scale(1.15);transition:.16s}.fd .wc.no{animation:w1no .4s;background:linear-gradient(180deg,#ffd9d2,#ff9c8c)}.fd .wc.hi{box-shadow:0 0 0 calc(.5*var(--u)) #35f0ff,0 0 calc(3*var(--u)) calc(.8*var(--u)) rgba(60,235,255,.95)}.fd .wcs.off{opacity:0;pointer-events:none}.fd .wcs.off .wc{pointer-events:none}' +
    '@media(orientation:portrait){.fd .sq{top:calc(11*var(--u))}.fd .wcs{bottom:calc(3*var(--u));gap:calc(2*var(--u))}}';
  function css() { if (document.getElementById('w1fdcss')) return; var s = document.createElement('style'); s.id = 'w1fdcss'; s.textContent = CSS; document.head.appendChild(s); }
  function hud(D) {
    var u = D.ui, H = D.H = {}, i; H.l = el(u, 'hb l', '<div class="pt"></div><div class="bx"><u></u><i></i></div><b></b>'); H.r = el(u, 'hb r', '<div class="pt"></div><div class="bx"><u></u><i></i></div><b></b>'); for (i = 1; i < 5; i++) { var s = document.createElement('s'); s.style.left = i * 20 + '%'; H.l.querySelector('.bx').appendChild(s); } H.pz = el(u, 'pz', '<i></i><i></i>'); H.ht = el(u, 'ht'); H.bg = el(u, 'bg'); H.cd = el(u, 'wcs off'); H.pz.addEventListener('pointerdown', function (e) { e.stopPropagation(); e.preventDefault(); if (D.onPause) D.onPause(); }); u.addEventListener('pointerdown', function (e) { W.unlock(); e.preventDefault(); });
  }
  P.hudFoe = function (F, k) { var D = this, H = D.H; H.r.querySelector('b').textContent = F.n; H.l.querySelector('b').textContent = D.A.b.h.K.n; D.ui.style.setProperty('--c2', F.c || '#ff3c5a'); D.ui.style.setProperty('--c1', D.A.b.fx); };
  P.hpMe = function () { var D = this, b = D.H.l, k = D.hp / 5; b.querySelector('i').style.transform = b.querySelector('u').style.transform = 'scaleX(' + k + ')'; };
  P.hpFoe = function (v) { var D = this, b = D.H.r; D.fhp = v; b.querySelector('i').style.transform = b.querySelector('u').style.transform = 'scaleX(' + v + ')'; };
  /* 連擊數字 */
  P.hits = function (n) { var D = this, h = D.H.ht; if (!n) { h.classList.remove('on'); D.combo = 0; return; } D.combo += n; D.htT = D.rt + 2.2; h.innerHTML = W.LT(D.combo, { c: D.combo > 19 ? 'fire' : 'gold' }) + W.LT(D.combo > 1 ? 'HITS' : 'HIT', { c: 'steel', ex: 1 }); h.classList.add('on'); h.classList.remove('p'); void h.offsetWidth; D.hitsAt(); h.classList.add('p'); };
  /* 連擊數字放在句子的左邊；句子太長 ➜ 放在句子下面（不會蓋到主角的臉、不會蓋到字）*/
  P.hitsAt = function () { var D = this, h = D.H.ht, q = D.H.sq && D.H.sq.getBoundingClientRect(), U0 = D.ui.getBoundingClientRect(), hb = D.H.l.getBoundingClientRect(); if (!q) return; var y0 = (D.H.en ? D.H.en.getBoundingClientRect() : hb).bottom - U0.top + 4, w = h.offsetLeft + h.offsetWidth + 4; h.style.top = (w < q.left - U0.left ? y0 : q.bottom - U0.top + 4).toFixed(0) + 'px'; };
  /* 畫面中間的大字：從很大衝進來 ➜ 停一下 ➜ 變大散掉 */
  P.big = function (s, c, sec, k, y) { var D = this, d = D.H.bg, o = document.createElement('div'), t0 = D.rt, u; o.innerHTML = W.LT(s, { c: c }); d.style.top = y || '46%'; d.appendChild(o); D.bigs = D.bigs || []; u = parseFloat(getComputedStyle(D.ui).fontSize); var g = o.firstChild, w = g.getBoundingClientRect().width, fit = Math.min(1, D.ui.clientWidth * .92 / Math.max(1, w * k)); D.bigs.push(function () { var t = D.rt - t0, z = t < .14 ? lerp(3.4, 1, eo(t / .14)) : t < sec ? 1 + .05 * (t - .14) : 1.05 + (t - sec) * 5, a = t < .14 ? t / .14 : t < sec ? 1 : 1 - (t - sec) / .18; if (t > sec && a <= 0) { if (o.parentNode) d.removeChild(o); return 0; } o.style.transform = 'scale(' + (z * k * fit).toFixed(3) + ')'; o.style.opacity = a.toFixed(3); return 1; }); D.bigs[D.bigs.length - 1](); };
  P.hudUp = function (dt) { var D = this; if (D.bigs) D.bigs = D.bigs.filter(function (f) { return f(); }); if (D.combo && D.rt > D.htT && !D.hold) D.hits(0); if (D.trs) D.trs = D.trs.filter(function (q) { q.t -= D.dt; if (D.dt > .002) q.f(D.dt); return q.t > 0; }); if (D.bm) D.bm(D.dt); S.uGy.value += ((D.gyT || 0) - S.uGy.value) * Math.min(1, dt * 9); if (D.mode === 'ask' && !D.busy && D.rt > D.hintT) { D.hintT = 9e9; D.hint(1); } };
  /* 句子格子（最上面）：每一格下面是中文 */
  P.slots = function (q) { var D = this, H = D.H; if (H.sq) H.sq.parentNode.removeChild(H.sq); var d = H.sq = el(D.ui, 'sq'); d.L = q.t.map(function (w, i) { var pn = /^[.?]$/.test(w[0]); return el(d, 'sl' + (pn ? ' p' : '') + (i ? '' : ' nx'), '<div class="e en"><s>' + esc(w[0]) + '</s></div><div class="z">' + w[1] + '</div>'); }); var k = el(d, 'hr', W.SV.spk); k.addEventListener('pointerdown', function (e) { e.stopPropagation(); e.preventDefault(); W.unlock(); W.say(q.a, null, q.s); }); };
  P.fill = function (i, c) { var L = this.H.sq.L, b = L[i]; b.querySelector('.e').innerHTML = W.wd(c.w); b.classList.add('ok'); b.classList.remove('nx'); if (L[i + 1]) L[i + 1].classList.add('nx'); };
  P.cards = function (q) { var D = this, d = D.H.cd, L = q.t.map(function (w) { return w[0]; }).concat(q.d), e = q.t[q.t.length - 1][0], i, j, x; L.push(e === '.' ? '?' : '.'); for (i = L.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); x = L[i]; L[i] = L[j]; L[j] = x; } d.innerHTML = ''; D.wc = L.map(function (w) { var c = { w: w, off: 0 }; c.el = el(d, 'wc en' + (/^[.?]$/.test(w) ? ' pn' : ''), W.wd(w)); c.el.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); W.unlock(); D.tap(c); }); return c; }); d.classList.remove('off'); D.meas(); };
  /* 句子下面到字卡上面 ＝ 打鬥看得到的地方 */
  P.meas = function () { var D = this, h = D.ui.clientHeight || 1, a = D.H.sq && D.H.sq.getBoundingClientRect(), b = D.H.cd.getBoundingClientRect(), t = D.ui.getBoundingClientRect().top; D.fy0 = a ? clamp((a.bottom - t) / h, .1, .45) : .29; D.fy1 = b.height ? clamp((b.top - t) / h, .55, .95) : .87; };
  P.clearCards = function () { this.H.cd.classList.add('off'); };
  P.hint = function (v) { var D = this, w = D.q && D.q.t[D.i], n = 0; (D.wc || []).forEach(function (c) { var y = v && w && !c.off && c.w === w[0] && !n; if (y) n = 1; c.el.classList.toggle('hi', !!y); }); };
  P.lit = function (q) { var D = this, d = D.H.sq, T0 = q.s || 1.4, n = q.t.map(function (w) { return /^[.?]$/.test(w[0]) ? .3 : 1 + w[0].length * .32; }), sum = n.reduce(function (a, b) { return a + b; }, 0), t = .30; W.say(q.a, null, q.s); q.t.forEach(function (w, i) { D.at(t, function () { d.L.forEach(function (c, j) { c.classList.toggle('lt', j === i); }); }); t += T0 * n[i] / sum; }); D.at(t + .2, function () { d.L.forEach(function (c) { c.classList.remove('lt'); }); }); el(d, 'fz', q.z.replace(/ /g, '&nbsp;')).classList.add('keepsp'); };
  /* 頭像：拍 3D 的臉 */
  P.face = function (f, side, ot) { var D = this, e = D.e, c = U.mk(160, 160), x = c.getContext('2d'), C = e.C, sv = { p: C.p.clone(), l: C.l.clone(), f: C.fov, s: C.sp }, hd, sg = D.shard && D.shard.o.visible, k = f.big, g = ot && ot.gone, pf = f.b.pf || [.50, .04, .78, 30], i; for (i = 0; i < 3; i++) f.up(.02); if (ot) { ot.gone = 1; ot.b.up(.001, ot); } hd = f.b.at('hd'); if (sg) D.shard.o.visible = false; C.init = 0; e.look([hd.x + f.s * pf[0] * k, hd.y + pf[1] * k, hd.z + pf[2] * k], [hd.x + f.s * .02, hd.y + (pf[4] === undefined ? .07 : pf[4]) * k, hd.z], pf[3], 1); e.render(); var w = Math.min(e.cv.width, e.cv.height); x.drawImage(e.cv, (e.cv.width - w) / 2, (e.cv.height - w) / 2, w, w, 0, 0, 160, 160); if (sg) D.shard.o.visible = true; C.p.copy(sv.p); C.l.copy(sv.l); C.fov = sv.f; C.sp = sv.s; C.init = 0; if (ot) { ot.gone = g; ot.b.up(.001, ot); } var d = D.H[side].querySelector('.pt'); d.innerHTML = ''; d.appendChild(c); };

  /* 測試用：自己玩 */
  P.botUp = function (dt) { var D = this; if (D.mode !== 'ask' || D.que.length) return; D.bT = (D.bT || 0) + dt; if (D.bT < (D.bot > 1 ? .75 : .30)) return; D.bT = 0; var w = D.q.t[D.i][0], L = D.wc.filter(function (c) { return !c.off; }); if (D.bot > 2 && Math.random() < .25) { L = L.filter(function (c) { return c.w !== w; }); if (L.length) return D.tap(pick(L)); } D.tap(L.filter(function (c) { return c.w === w; })[0]); };
})();
