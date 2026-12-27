/* world1/gear.js — 《World One》裝備：老師 2026-12-25 訊息 44 的新圖
   六把武器（09、10；做法 world1/_weap.py ➜ h/ham sun ice scy spr bow .bin c m）、四對翅膀（11；h/wg_*.webp）、時光寶箱（h/chest）
   hero.arm('ham') ＝ 換武器（平常背在背上，出招拿在手上；弓 ＝ 拉弓射箭）；hero.fly('gold') ＝ 換翅膀；null ＝ 換回原本的 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, D = Math.PI / 180, HP = W.Hero.prototype, P = W.Game.prototype, NO = function () { };
  function lit(c, k) { return lin(c).multiplyScalar(k); }
  var YY = V(0, 1, 0), ZZ = V(0, 0, 1), q2 = new T.Quaternion();
  /* 每一把武器：n 名字、c 外圍的光、fx 刀光、mv 出哪幾招（0 天頂劈 1 轉身踢 2 一閃 3 昇龍斬）、au 光圈多寬、ry 轉幾度（刀口朝前）、bk 背在背上 [往下多少, 離背多遠, 斜幾度]、hit 打中的時候 */
  var WP = W.WP = {
    ham: { n: '雷神鎚', c: ['#3fa8ff', '#eefaff'], fx: '#63c2ff', mv: [0, 3], au: .55, bk: [.62, .30, 32], hit: function (g, x, y, s) { for (var i = 0; i < 3; i++) W.fx(g.e, 'bolt', { x: x + (i - 1) * 1.1, y: y + 1.5, z: .2, s: 4.6 + rnd(0, 1.4), d: .34, r: -.75 + rnd(-.3, .3), a: 1.15, c: '#8fd4ff' }); g.e.ring({ x: x, y: y - .3, z: .2 }, 2.6, { c: '#8fd4ff', m: .34 }); spray(g, x, y, 16, ['#8fd4ff', '#ffffff'], 1, 9, 14); } },
    sun: { n: '太陽巨劍', c: ['#ff7a14', '#ffe08a'], fx: '#ff9a34', mv: [0, 2, 3], au: 1, bk: [.70, .17, 34], hit: function (g, x, y, s) { W.fx(g.e, 'star', { x: x, y: y, z: .2, s: 4.4, d: .42, rv: 1.2, a: 1.15, c: '#ff9a34' }); W.fx(g.e, 'pillar', { x: x, y: y + .7, z: -.1, s: 4.2, d: .6, a: .9, c: '#ff8a24' }); spray(g, x, y, 26, ['#ff7a14', '#ffd257', '#fff0b8'], 0, 5, -5); } },
    ice: { n: '冰霜槍劍', c: ['#62d6ff', '#ffffff'], fx: '#a8ecff', mv: [2, 3, 0], au: .9, bk: [.52, .17, 34], hit: function (g, x, y, s) { W.fx(g.e, 'star', { x: x, y: y, z: .2, s: 4.8, d: .5, r: .4, a: 1.1, c: '#bff2ff' }); for (var i = 0; i < 16; i++) { var a = i / 16 * TAU; g.e.p(x, y, .3, Math.cos(a) * rnd(5, 9), Math.sin(a) * rnd(5, 9), rnd(-1, 2), rnd(.5, .9), rnd(.16, .34), lit('#d8f8ff', 1.1), 5, 6, .8); } g.e.ring({ x: x, y: y, z: .2 }, 2.2, { c: '#d8f8ff', m: .3 }); } },
    scy: { n: '機械鐮刀', c: ['#ff2436', '#ffc2b0'], fx: '#ff5a60', mv: [2, 3], au: .3, ry: 180, bk: [.74, .15, 30], hit: function (g, x, y, s) { var d = g.p.dir; W.fx(g.e, 'slash', { x: x, y: y, z: .3, s: 5.4, d: .36, r: -.9, fx: -d, sy: .7, a: 1.15, g0: .8, g1: 1.15, c: '#ff3a48' }); g.after(.07, function () { W.fx(g.e, 'slash', { x: x, y: y, z: .4, s: 5.4, d: .36, r: .9, fx: d, sy: .7, a: 1.15, g0: .8, g1: 1.15, c: '#ff8a70' }); }); spray(g, x, y, 14, ['#ff4a50', '#ffd0c0'], 1, 8, 10); } },
    spr: { n: '虛空長槍', c: ['#9a36ff', '#f0d8ff'], fx: '#b46cff', mv: [2, 0], au: .5, bk: [.62, .14, 28], hit: function (g, x, y, s) { W.fx(g.e, 'clock', { x: x, y: y, z: 0, s: 3.6, d: .55, rv: 5, a: 1, c: '#a24dff' }); W.fx(g.e, 'star', { x: x, y: y, z: .3, s: 6.4, d: .4, sy: .34, a: 1.2, c: '#d8a8ff' }); for (var i = 0; i < 18; i++) { var a = i / 18 * TAU; g.e.p(x + Math.cos(a) * 1.9, y + Math.sin(a) * 1.9, .3, -Math.cos(a) * 6 - Math.sin(a) * 4, -Math.sin(a) * 6 + Math.cos(a) * 4, 0, .32, rnd(.16, .36), lit(i % 2 ? '#b46cff' : '#f0d8ff', 1.3), 0, 0, 0); } } },
    bow: { n: '星光弓', c: ['#7a5cff', '#fff2c0'], fx: '#ffe08a', L: 1, au: 0, bk: [0, .14, 24], hit: function (g, x, y, s) { W.fx(g.e, 'star', { x: x, y: y, z: .2, s: 5.2, d: .45, rv: 1.4, a: 1.2, c: '#ffe6a0' }); W.fx(g.e, 'star', { x: x, y: y, z: .25, s: 3, d: .5, r: .78, rv: -1, a: 1.1, c: '#b49cff' }); g.e.ring({ x: x, y: y, z: .2 }, 2.4, { c: '#ffe6a0', m: .32 }); spray(g, x, y, 20, ['#ffe08a', '#c9b8ff', '#ffffff'], 3, 7, 5); } }
  };
  function spray(g, x, y, n, C, k, v, gr) { for (var i = 0; i < n; i++) { var a = rnd(0, TAU), q = rnd(.3, 1) * v; g.e.p(x, y, rnd(-.2, .5), Math.cos(a) * q, Math.sin(a) * q + (gr < 0 ? 2 : 1), rnd(-1, 1.5), rnd(.4, .8), rnd(.14, .38), lit(C[i % C.length], 1.35), k, gr, 1); } }

  /* ===== 換武器 ===== */
  HP.mvN = function () { var q = WP[this.wk], m = q && q.mv; return m ? m[this.cn % m.length] : this.cn % 4; };
  HP.arm = function (k, cb) {
    var h = this; h.wk = WP[k] ? k : null; if (!h.rig) return; var use = function (m, tip, bs) { if (h.swd !== m) { if (h.swd.parent) h.swd.parent.remove(h.swd); if (h.swd.m2 && h.swd.m2.parent) h.swd.m2.parent.remove(h.swd.m2); h.swd = m; } h.J.tip.position.set(tip[0], tip[1], tip[2] || 0); h.J.bs.position.set(bs[0], bs[1], bs[2] || 0); h.swOn = -1; h.sg = 0; h.tr.cut(); if (cb) cb(); };
    if (!h.wk) { var c = h.rig.c.sw.h; return use(h.sw0, [0, c.tip[1], 0], [0, c.bs[1], 0]); }
    var a = WP[k].ry ? -1 : 1; h.wpn(k, function (m, p) { if (h.wk !== k) return; use(m, [p.h.tip[0] * a, p.h.tip[1]], [p.h.bs[0] * a, p.h.bs[1]]); });
  };
  /* 做好這一把武器（還沒拿在手上）：m.m2 ＝ 雙刀的第二把 */
  HP.wpn = function (k, cb) { var h = this, q = WP[k], A = h.arms = h.arms || {}; W.prop(k, function (p) { if (!h.rig || h.arms !== A) return; var K = Object.assign({}, h.rig.K, { glow: q.c, fx: q.fx }), m = A[k] = A[k] || W.Sword(h.rig, p, K, { au: q.au }); m.wk = k; if (q.dual && !m.m2) { m.m2 = W.Sword(h.rig, p, K, { au: q.au }); m.m2.wk = k; } if (k === 'bow' && !m.st) string(m, p.h.st); cb(m, p); }); };
  var WR0 = HP.wear; HP.wear = function (who) { this.arms = null; this.wgs = null; WR0.call(this, who); };
  /* 左手的掛點 */
  HP.hL = function () { var J = this.J; if (!J.swL) { J.swL = new T.Group(); J.swL.position.set(.082, -.030, .012); J.swL.rotation.set(90 * D, 0, 0); this.rig.B.haL.add(J.swL); } return J.swL; };
  /* 每一格：武器在手上還是背上 */
  HP.armUp = function (dt, on) {
    var h = this, q = WP[h.wk], J = h.J, m = h.swd, s, k; if (!q || m.wk !== h.wk) return false; if (on !== h.swOn) { h.swOn = on; h.sg = on ? 0 : .3; if (on) { h.hL(); (q.L ? J.swL : J.sw).add(m); if (m.m2) { J.swL.add(m.m2); m.m2.position.set(0, 0, 0); m.m2.rotation.set(0, (q.ry || 0) * D, 0); } m.position.set(0, 0, 0); m.rotation.set(0, (q.ry || 0) * D, 0); if (h.onSword) h.onSword(h.at('bk'), h.at('tip')); } else { J.bk.add(m); if (m.m2) J.bk.add(m.m2); } }
    /* 背在背上：稍微轉向鏡頭（不然只看得到薄薄的側面）*/
    if (!on) { var th = -.95 * Math.sin(h.yaw), z = q.bk[2] * D, c = q.bk[0] * .8; m.rotation.set(0, th, z); m.position.set(Math.sin(z) * c * Math.cos(th), -Math.cos(z) * c + .06, -Math.sin(z) * c * Math.sin(th) - q.bk[1] - .10 * Math.abs(Math.sin(th))); if (m.m2) { m.m2.quaternion.setFromAxisAngle(YY, th).multiply(q2.setFromAxisAngle(ZZ, -z)).multiply(q2.setFromAxisAngle(YY, Math.PI)); m.m2.position.set(-Math.sin(z) * c * Math.cos(th), m.position.y, Math.sin(z) * c * Math.sin(th) - q.bk[1] - .05 - .10 * Math.abs(Math.sin(th))); } }
    h.sg = Math.min(1, h.sg + dt * 8); s = h.sg * (on ? h.wsc || 1 : .80); k = 1 + .22 * Math.sin(h.sg * Math.PI); m.visible = true; m.scale.set(s, s * k, s); m.bm.uniforms.uP.value = on ? 1 + (1 - h.sg) * 2.5 : .7; if (m.m2) { m.m2.scale.copy(m.scale); m.m2.bm.uniforms.uP.value = m.bm.uniforms.uP.value; } if (m.st) m.st(h.st === 'shoot' || h.st === 'ft' && h.fi && h.fi.bow ? h.pull || 0 : 0, h.arrow); return true;
  };

  /* ===== 弓：弦會拉開、箭是光做的 ===== */
  function arrowM(c) { return W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c || '#ffe08a'), c2: lin('#ffffff'), uA: 1 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1,c2;uniform float uA;', f: 'float y=abs(vUv.y-.5)*2.,x=vUv.x;float w=x>.86?(1.-x)/.14*.95:.14+.10*smoothstep(.0,.86,x);float k=pow(max(0.,1.-y/max(w,.02)),1.2)*smoothstep(0.,.35,x),h=pow(max(0.,1.-y),3.)*.5*smoothstep(0.,.6,x)*smoothstep(1.,.86,x);gl_FragColor=vec4((mix(c1,c2,k)*k*1.5+c1*h)*uA,clamp(k,0.,1.)*uA*.8);' })); }
  W.arrowM = arrowM;
  function string(m, st) {
    var sx = st[0], sy = st[1], mt = W.pm(W.shm({ add: 1, tr: 1, u: { c: lin('#fff0c0') }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c;', f: 'gl_FragColor=vec4(c*1.3,.9);' })), G = new T.PlaneGeometry(.014, 1), a = new T.Mesh(G, mt), b = new T.Mesh(G, mt), w = new T.Mesh(new T.PlaneGeometry(1.15, .20), arrowM()), w2 = new T.Mesh(w.geometry, w.material); mt.side = T.DoubleSide; if (m.pt.str) m.pt.str.visible = false; [a, b, w, w2].forEach(function (o) { o.frustumCulled = false; o.renderOrder = 37; m.add(o); }); w2.rotation.x = Math.PI / 2;
    m.st = function (pull, ar) { var nx = sx - pull * .52; [[a, sy], [b, -sy]].forEach(function (z) { var o = z[0], y = z[1], dx = nx - sx, L = Math.sqrt(dx * dx + y * y); o.position.set((sx + nx) / 2, y / 2, 0); o.scale.y = L; o.rotation.z = Math.atan2(dx, y) * (y > 0 ? 1 : 1); }); w.visible = w2.visible = !!ar; w.position.set(nx + .56, 0, 0); w2.position.copy(w.position); };
  }
  /* 射箭 ＝ 站在原地拉弓（.15 秒）➜ 放開 ➜ 光箭飛過去 */
  var DS0 = P.dash; P.dash = function (tx, ty, f) {
    var g = this, p = g.p, h = g.hero, dx = tx - p.x, dy = ty - 1.25 - p.y, L = Math.sqrt(dx * dx + dy * dy) || 1; if (h.wk !== 'bow' || !h.swd || h.swd.wk !== 'bow') return DS0.call(g, tx, ty, f); if (p.st !== 'play' && p.st !== 'dash') return false;
    p.dir = dx >= 0 ? 1 : -1; p.st = 'dash'; p.d = { bow: 1, t: 0, dr: .15, s: clamp(L / 62, .06, .20), f: f, c: [tx, ty], y0: p.y }; p.vx = 0; p.sl = 0; h.pit = 0; h.bk = 0; h.set('shoot'); h.lx = clamp(-Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI * .5, -26, 18); return true;
  };
  var DU0 = P.dashUp; P.dashUp = function (dt) {
    var g = this, p = g.p, d = p.d, h = g.hero, k, a, m; if (!d.bow) return DU0.call(g, dt); d.t += dt; h.set('shoot'); p.vx = 0; p.vy = 0; if (!p.on) p.y += dt * .8;
    if (d.t < d.dr) { k = d.t / d.dr; h.bk = .46 * k; h.pull = eo(k); h.arrow = 1; if (Math.random() < .8) { a = h.at('haL'); g.e.p(a.x + rnd(-.5, .5), a.y + rnd(-.5, .5), a.z, 0, 0, 0, .25, rnd(.1, .26), lit('#ffe08a', 1.3), 3, 0, 0); } return; }
    if (!d.a) { h.arrow = 0; h.pull = 0; a = V().setFromMatrixPosition((h.J.swL || h.J.hL).matrixWorld); d.a = a; m = g.arM = g.arM || (function () { var o = new T.Group(), q = arrowM(); [0, 1].forEach(function (i) { var z = new T.Mesh(new T.PlaneGeometry(2.1, .42), q); z.rotation.x = i * Math.PI / 2; z.frustumCulled = false; z.renderOrder = 38; o.add(z); }); g.e.S.add(o); return o; })(); m.visible = true; m.rotation.z = Math.atan2(d.c[1] - a.y, d.c[0] - a.x); g.e.ring({ x: a.x, y: a.y, z: a.z }, 1.3, { c: '#ffe08a', m: .22 }); W.fx(g.e, 'star', { x: a.x, y: a.y, z: a.z + .1, s: 2.2, d: .25, a: 1, c: '#ffe6a0' }); }
    k = clamp((d.t - d.dr) / d.s, 0, 1); h.bk = .46 + .2 * k; m = g.arM; m.position.set(lerp(d.a.x, d.c[0], k), lerp(d.a.y, d.c[1], k), lerp(d.a.z, .2, k)); for (a = 0; a < 4; a++) g.e.p(m.position.x + rnd(-.8, .1) * Math.cos(m.rotation.z), m.position.y + rnd(-.8, .1) * Math.sin(m.rotation.z), m.position.z, rnd(-.6, .6), rnd(-.6, .6), 0, rnd(.3, .6), rnd(.12, .34), lit(a % 2 ? '#ffe08a' : '#b49cff', 1.4), a % 2 ? 3 : 0, 0, 1);
    if (k >= 1) { m.visible = false; p.st = 'play'; p.sl = p.slm = .30; h.cn++; p.vx = 0; p.vy = p.on ? 0 : 3.4; p.aj = 1; p.jh = 0; var f = d.f; p.d = null; g.stop = .05; h.lx = 0; g.arc(d.c[0], d.c[1]); if (f) f(); }
  };
  /* 刀光 ＋ 那一把武器自己的特效 */
  var AR0 = P.arc; P.arc = function (x, y, s) { var g = this, q = WP[g.hero.wk]; if (!q || !q.L) AR0.call(g, x, y, s); if (q && q.hit) q.hit(g, x, y, s || 2.1); };

  /* ===== 四對翅膀 ===== s ＝ [最裡面 x, 最外面 x, 最下面 y, 最上面 y]（公尺，根部 ＝ 0,0）*/
  var FW = W.FW = {
    gold: { n: '黃金羽翼', s: [.04, 1.52, -.54, 1.13], c: '#ffd257', c2: '#fff0b8', f: 'c=c*c*(1.05+.25*n)+c*.22;c+=vec3(1.,.74,.30)*w*l*.55*a;' },
    fly: { n: '冰晶蝶翼', s: [.02, 1.36, -.88, .95], c: '#8fe2ff', c2: '#ffffff', f: 'c=c*c*(.95+.5*n)+c*.24;c+=vec3(.5,.85,1.1)*w*l*.7;' },
    volt: { n: '雷電之翼', s: [.05, 1.60, -.83, 1.01], c: '#5ab8ff', c2: '#ffe45a', f: 'float z=.72+.55*step(.5,fract(sin(floor(uTm*17.)*12.7)*43.7))+.5*smoothstep(.55,.8,n);c=(c*c*1.2+c*.35)*z;' },
    gem: { n: '彩虹水晶翼', s: [.05, 1.54, -.71, 1.05], c: '#ff8ae0', c2: '#8ffff0', f: 'c=c*c*(1.0+.35*n)+c*.24;c+=(.5+.5*cos(6.28*(vUv.x*.8-uTm*.35+vec3(0.,.33,.67))))*w*l*.8*a;' }
  };
  W.FWings = function (h, k) {
    var me = this, q = FW[k], s = q.s, t = E3.tex(W.HDIR + 'wg_' + k, 0); t.premultiplyAlpha = false; var m = me.m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { t: t, uA: 0, uF: 0 }, vd: 'uniform float uF;', v: 'float d=uv.x;p.z-=d*d*(.16+uF);p.y-=d*d*uF*.30;wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uA;', f: 'vec2 q=vec2(clamp(vUv.x,.004,.996)*.5,clamp(vUv.y,.004,.996));vec3 c=texture2D(t,q).rgb;float a=texture2D(t,q+vec2(.5,0.)).r,n=texture2D(uN,vec2(vUv.x*1.3-uTm*.30,vUv.y*.9)).r,l=dot(c,vec3(.3,.59,.11)),w=pow(.5+.5*sin(vUv.x*9.+vUv.y*4.-uTm*4.5),8.);' + q.f + 'gl_FragColor=vec4(c*uA*1.12,a*uA*.96);' })); m.depthWrite = false;
    var g = new T.PlaneGeometry(1, 1, 10, 6), A = g.attributes.position, i; for (i = 0; i < A.count; i++) A.setXYZ(i, lerp(s[0], s[1], A.getX(i) + .5), lerp(s[2], s[3], A.getY(i) + .5), 0); me.S = [1, -1].map(function (d) { var r = new T.Group(), u = new T.Group(), L = q.L || [[1, 0, 0]]; r.position.set(.055 * d, .10, -.150); r.scale.x = d; h.rig.B.uchest.add(r); r.add(u); return { r: r, u: u, d: d, L: L.map(function (z, i) { var o = new T.Mesh(g, m); o.position.z = .012 * i; o.position.y = -.05 * i; o.rotation.z = -z[1] * D; o.scale.setScalar(z[0]); u.add(o); o.frustumCulled = false; o.renderOrder = 12 - i; return { o: o, z: z }; }) }; }); me.o = 0; me.t = 0;
    /* o ＝ 張開多少（地上也看得到：收在背後）；f ＝ 拍 */
    me.up = function (dt, o, f, pw) { var v = 1; me.t += dt; me.o += (v - me.o) * Math.min(1, dt * 5); var F = q.fd || [1.02, -.42, .80], sc = lerp(F[2], q.fd ? 1 : 1.12, o) * me.o * (me.k || 1), b = o > .4 ? f * 1.5 : .05 * Math.sin(me.t * 2.2) + f * .4; m.uniforms.uA.value = Math.min(1, me.o * 1.2); m.uniforms.uF.value = .22 * (1 - o) - b * .5; me.S.forEach(function (s) { s.u.rotation.set(-.12 * (1 - o), lerp(F[0], .16, o) - b * .3, lerp(F[1], .04, o) + b); s.u.scale.setScalar(Math.max(.001, sc)); if (s.L.length > 1) s.L.forEach(function (z) { var a = lerp(.62, 1, o); z.o.rotation.z = -z.z[1] * a * D + Math.sin(me.t * 1.9 - z.z[2]) * (.035 + .05 * o); }); }); };
    me.show = function (v) { me.S.forEach(function (s) { s.r.visible = v; }); }; me.kill = function () { me.S.forEach(function (s) { h.rig.B.uchest.remove(s.r); }); };
  };
  HP.fly = function (k) { var h = this; h.fk = FW[k] ? k : null; if (!h.rig) return; var A = h.wgs = h.wgs || {}; if (h.wings !== h.wg0) h.wings.show(false); else h.wings.S.forEach(function (s) { s.r.visible = false; }); if (!h.fk) { h.wings = h.wg0; return; } var w = h.wings = A[k] = A[k] || new W.FWings(h, k); w.show(true); w.o = 0; };

  /* ===== 時光寶箱：星空面板、金框、星星齒輪鎖 ===== */
  W.Chest = function (g, sc) { var q = this; q.G = new T.Group(); q.k = 0; q.G.scale.setScalar(sc || 1); W.prop('chest', function (p) { var m = q.m = W.propMesh(g.e, p, W.PK.gold, { em: 1.2 }), a = {}; p.h.parts.forEach(function (z) { a[z.k] = z.p; }); m.pt.lid.add(m.pt.lock); m.pt.lock.position.set(a.lock[0] - a.lid[0], a.lock[1] - a.lid[1], a.lock[2] - a.lid[2]); q.G.add(m); q.open(q.k); }); };
  W.Chest.prototype.open = function (k) { var q = this; q.k = k; if (!q.m) return; q.m.pt.lid.rotation.x = -1.95 * k; q.m.pt.lock.rotation.z = -k * 7; q.m.em.value = 1.2 + k * 2.2; };
  W.Chest.prototype.kill = NO;

  /* ===== 寶箱裡面的東西 ===== 還沒拿過的先出（記在這台平板）*/
  function bag(n, L) { var k = 'w1_bag_' + n, b = null, r; try { b = JSON.parse(localStorage.getItem(k)); } catch (e) { b = null; } if (!b || !b.length) { b = L.slice(); for (r = b.length - 1; r > 0; r--) { var j = Math.floor(Math.random() * (r + 1)), t = b[r]; b[r] = b[j]; b[j] = t; } } return { top: function () { return b[0]; }, take: function () { var v = b.shift(); try { localStorage.setItem(k, JSON.stringify(b)); } catch (e) { } return v; } }; }
  P.gearPre = function () { var g = this, a = g.bgW = bag('w', W.WPL || Object.keys(WP)), b = g.bgF = bag('f', W.FWL || Object.keys(FW)); W.prop('chest', NO); W.prop(a.top(), NO); E3.tex(W.HDIR + 'wg_' + b.top(), 0); };
  /* 武器：從寶箱裡轉著升起來 ➜ 飛到主角手上 */
  P.giveW = function (k, x, y) {
    var g = this, q = WP[k]; W.prop(k, function (p) {
      var m = W.propMesh(g.e, p, W.PK.gold, { em: 1.8 }), G = new T.Group(), t = 0, mid = p.h.tip[1] * .5, a = V(); m.position.y = -mid; G.add(m); g.e.S.add(G); g.wow(q.n + '！'); W.fx(g.e, 'clock', { x: x, y: y + 1.9, z: -.6, s: 5, d: 1.2, rv: 1.6, a: 1, hold: 1, ro: 6, c: q.fx });
      (g.fly1 = g.fly1 || []).push(function (dt) { t += dt; var u = clamp(t / .75, 0, 1), v = clamp((t - .80) / .24, 0, 1), s = U.back(clamp(t / .35, 0, 1)) * 1.12; v = v * v; a.set(x, y + .7 + 1.7 * eo(u) + Math.sin(t * 5) * .04, .5); a.lerp(g.hero.at('bk'), v); G.position.copy(a); G.rotation.y = t * 7 + (1 - u) * 5; G.rotation.z = lerp(.0, .6, v); G.scale.setScalar(Math.max(.001, s * lerp(1, .8, v))); if (Math.random() < .8) g.e.p(a.x + rnd(-.5, .5), a.y + rnd(-.8, .8), a.z, 0, rnd(-.5, .5), 0, .5, rnd(.12, .32), lit(q.fx, 1.4), 3, 0, 1); if (v >= 1) { g.e.S.remove(G); g.arm(k); return false; } return true; });
    });
  };
  P.arm = function (k) { var g = this, h = g.hero, q0 = WP[k], q = q0 || WP[(h.own || {}).wk], K = W.WHO[h.who]; g.el = q0 ? { k: k } : null; h.K = q ? Object.assign({}, K, { fx: q.fx, glow: q.c }) : K; h.tr.m.uniforms.c1.value.copy(lin(h.K.fx)); h.cB = lin(h.K.glow[0]).multiplyScalar(1.5); g.e.tint = q ? lin(q.fx) : null; h.arm(k); if (q0) { var p = g.p; g.e.ring({ x: p.x, y: p.y + 1, z: .3 }, 2.8, { c: q.fx, m: .55 }); W.fx(g.e, 'star', { x: p.x, y: p.y + 1.1, z: .3, s: 4.4, d: .45, rv: 1.4, a: 1.1, c: q.fx }); } };
  P.giveF = function (k, x, y) { var g = this, p = g.p, q = FW[k], i, L = [], t = 0; g.wow(q.n + '！'); for (i = 0; i < 26; i++) L.push([x + rnd(-.5, .5), y + rnd(.5, 1), rnd(-3, 3), rnd(3, 7)]); (g.fly1 = g.fly1 || []).push(function (dt) { t += dt; var u = clamp(t / .9, 0, 1), a = g.hero.at('bk'); L.forEach(function (z, i) { z[2] *= 1 - dt; z[3] -= dt * 5; z[0] += z[2] * dt; z[1] += z[3] * dt; z[0] = lerp(z[0], a.x, u * u * .3); z[1] = lerp(z[1], a.y, u * u * .3); g.e.p(z[0], z[1], .3, 0, 0, 0, .3, rnd(.14, .34), lit(i % 2 ? q.c : q.c2, 1.4), i % 3 ? 0 : 3, 0, 1); }); if (u < 1) return true; g.hero.fly(k); g.wgk = k; g.e.ring(a, 3.2, { c: q.c, m: .6 }); W.fx(g.e, 'star', { x: a.x, y: a.y, z: a.z + .2, s: 5.4, d: .55, a: 1.15, c: q.c }); W.fx(g.e, 'feather', { x: a.x, y: a.y, z: -.2, s: 5, d: .8, a: 1 }); if (p.st === 'play') { p.vy = Math.max(p.vy, 9); p.on = 0; p.aj = 1; } return false; }); };
  var SP0 = P.step; P.step = function (dt) { var g = this; SP0.call(g, dt); if (g.fly1 && g.fly1.length) g.fly1 = g.fly1.filter(function (f) { return f(g.dt); }); if (g.hero.st === 'shoot' && g.p.st === 'play') g.hero.bk = .60 + .40 * (g.hero.sk || 0); };
  var EN0 = P.enter; P.enter = function (z) { var g = this; g.fly1 = []; if (g.arM) g.arM.visible = false; EN0.call(g, z); g.gearPre(); };
})();
