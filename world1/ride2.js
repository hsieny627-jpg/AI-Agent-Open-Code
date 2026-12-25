/* world1/ride2.js — 《World One》老師 2026-12-26 訊息 50 的新交通工具：敞篷超跑（26）、星空戰機（27）…（立體 ＝ world1/_ride2.py）
   座位 ＝ 原點：車子怎麼轉，主角都坐在位子上。戰機：點字 ＝ 兩道星光砲打過去（主角不離開座位）。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, rnd = U.rnd, S = W.sh, P = W.Game.prototype, PI = Math.PI, RD = W.RD, HIP = .93, R2 = W.R2 = {};
  function load(g, name, K, em, cb) { var G = new T.Group(); G.name = name; W.prop(name, function (p) { var m = W.propMesh(g.e, p, W.PK[K || 'gold'], { em: em || 1.6 }); G.add(m); G.m = m; G.h = p.h; if (cb) cb(m, p.h, G); }); return G; }   /* 下載過的 ➜ cb 會馬上執行，這時候還沒回傳 ➜ cb 裡面要用第三個參數 G，不可以用外面的變數 */
  /* 噴射的火：一個發光的圓錐，火往 -x */
  function flame(par, x, y, z, L, r, c1, c2) {
    var m = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c1 || '#2f9dff'), c2: lin(c2 || '#e8fbff'), uK: 1 }, vd: 'varying vec3 vN;uniform float uK;', v: 'float q=uv.y;p.x*=uK*(.88+.12*sin(uTm*47.+p.x*3.));wp=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);', fd: 'uniform vec3 c1,c2;varying vec3 vN;', f: 'float x=vUv.y;float n=texture2D(uN,vec2(vUv.x*1.2,x*.55-uTm*2.2)).r;vec3 E=normalize(cameraPosition-vWp);float f=abs(dot(normalize(vN),E));float a=pow(1.-x,1.5)*smoothstep(.02,.5,f)*(.55+.9*n);float d=.5+.5*sin(x*42.-uTm*30.);vec3 c=mix(c1,c2,pow(1.-x,2.4)*f)*(1.+.35*d*(1.-x));gl_FragColor=vec4(c*a*1.25,0.);' });
    var ge = new T.CylinderGeometry(.06, 1, 1, 18, 12, true); ge.rotateZ(PI / 2); ge.translate(-.5, 0, 0); var o = new T.Mesh(ge, m); o.position.set(x, y, z); o.scale.set(L, r, r); o.frustumCulled = false; o.renderOrder = 9; par.add(o); return o;
  }
  /* 圓的光（引擎口、輪子）*/
  function glow(par, c, r, x, y, z, ring) { var o = new T.Mesh(new T.PlaneGeometry(2, 2), W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c), uK: 1 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1;uniform float uK;', f: ring ? 'float r=length(vUv-.5)*2.;float a=exp(-pow((r-.74)*10.,2.))*.8+exp(-pow((r-.74)*3.6,2.))*.26;gl_FragColor=vec4(c1*a*uK*smoothstep(1.,.88,r),0.);' : 'float r=length(vUv-.5)*2.;float a=exp(-r*r*6.)*1.2*smoothstep(1.,.7,r);gl_FragColor=vec4(c1*a*uK*(.86+.14*sin(uTm*17.)),0.);' })); o.scale.setScalar(r); o.position.set(x, y, z); o.renderOrder = 9; o.frustumCulled = false; par.add(o); return o; }
  R2.flame = flame; R2.glow = glow; R2.load = load;
  /* 從 G 裡面的位置 ➜ 世界的位置、方向 */
  var a0 = V(), a1 = V(); function at(G, x, y, z) { return a0.set(x, y, z).applyMatrix4(G.matrixWorld); } function dirOf(G) { return a1.set(-1, 0, 0).transformDirection(G.matrixWorld); }
  function smoke(g, G, x, y, z, n, c, v, s) { var q = at(G, x, y, z), d = dirOf(G), i, X = q.x, Y = q.y, Z = q.z, k = v || 9; for (i = 0; i < n; i++) g.e.p(X + rnd(-.05, .05), Y + rnd(-.05, .05), Z + rnd(-.05, .05), d.x * k * rnd(.7, 1.3), d.y * k + rnd(-.3, .3), d.z * k * rnd(.7, 1.3), rnd(.18, .46), rnd(.14, .38) * (s || 1), lin(i % 2 ? c : '#eaffff').multiplyScalar(1.5), 0, 0, 1.4); }

  /* 光做的跑道：在車子前面一直長出來 */
  function road(par, y, w) {
    var ge = new T.PlaneGeometry(34, w, 68, 1); ge.rotateX(-PI / 2); var m = W.shm({ tr: 1, side: T.DoubleSide, u: { uA: 1 }, vd: 'uniform float uA;', v: 'float x=p.x-1.;p.y+=sin(x*.21-uTm*.9)*.10*smoothstep(1.5,9.,abs(x))+x*x*.0016*step(0.,x);wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uA;', f: 'float x=(vUv.x-.5)*34.,y=abs(vUv.y-.5)*2.;float fade=smoothstep(17.,9.,abs(x-1.))*smoothstep(-15.,-7.,x);float ed=smoothstep(.86,.93,y)*smoothstep(1.,.965,y),ed2=exp(-pow((y-.93)*9.,2.));float ch=smoothstep(.10,.0,abs(fract((x+abs(vUv.y-.5)*2.4)*.34+uTm*3.4)-.5)-.16)*smoothstep(.62,.40,y);float ln=smoothstep(.05,.02,abs(y-.70));vec3 h=.5+.5*cos(6.2832*(x*.035-uTm*.22+vec3(.62,.38,.12)));vec3 c=vec3(.03,.07,.22)*.9+h*(ed*1.7+ed2*.55+ln*.5)+vec3(.35,.85,1.)*ch*.62;float a=clamp(.46+ed+ed2*.4+ch*.34,0.,1.)*fade*uA;gl_FragColor=vec4(c*a/max(a,.001),a);' }); m.depthWrite = false;
    var o = new T.Mesh(ge, m); o.position.y = y; o.frustumCulled = false; o.renderOrder = 3; par.add(o); return o;
  }

  /* ===== 敞篷超跑：主角坐在裡面開；前面一直長出光的跑道 ===== */
  RD.car = {
    n: '星光超跑', lv: .46, sy: -HIP, ps: 'drive', vw: 'back', lk: PI / 2 - .30, sd: -.30, hx: 1.15, mk: function (g) {
      var G = new T.Group(), A, rr, fl = [], wh = [], sp = 0; RD.car.sy = -HIP; A = load(g, 'car', 'blue', 1.8, function (m, h, A) {
        A.position.set(-h.seat[0], -h.seat[1], 0); h.wl.forEach(function (x) { [1, -1].forEach(function (s) { wh.push(glow(m, '#48dcff', h.R * 1.22, x, h.R, s * 1.0, 1)); }); }); [-.34, .34].forEach(function (z) { fl.push(flame(m, h.ex[0], h.ex[1] - .10, z, 1.25, .11)); glow(m, '#7fe8ff', .22, h.ex[0] - .04, h.ex[1] - .10, z).rotation.y = PI / 2; });
        rr = road(m, -.02, 3.0); rr.position.x = -h.seat[0] * 0 + .4; var u = glow(m, '#38c8ff', 1.5, 0, .06, 0); u.rotation.x = -PI / 2; u.scale.set(2.5, 1.35, 1);
      }); G.add(A);
      return { G: G, view: function (v) { RD.car.sy = -HIP + (v ? .36 : 0); /* 從背後看：坐高一點，才看得到主角 */ }, up: function (dt, t, p) { var m = A.m, h = A.h, i; if (!m) return; sp += dt; ['w0l', 'w0r', 'w1l', 'w1r'].forEach(function (k) { m.pt[k].rotation.z -= dt * 24; }); fl.forEach(function (o, i) { o.scale.x = 1.15 + .35 * Math.sin(t * 31 + i * 2) + (g.sky && g.sky.bo ? g.sky.bo * 1.6 : 0); }); if (rr) rr.visible = !g.vk && !(g.trp && !g.tn0 && r0(g)); for (i = -1; i < 2; i += 2) smoke(g, A, h.ex[0] - .5, h.ex[1] - .1, i * .34, 1, '#48dcff', 9, .8); } };
    }
  };
  function r0(g) { return g.O === g.vt; }   /* 還在地宮裡：車子停在地板上，不用跑道 */

  /* ===== 星空戰機：點字 ＝ 星光砲 ===== */
  RD.jet = {
    n: '星空戰機', lv: 1.12, sy: -HIP, ps: 'drive', vw: 'back', lk: PI / 2 - .34, sd: -.34, hx: 1.3, big: 1, jet: 1, mk: function (g) {
      var G = new T.Group(), A, b = 0, fl = [], r; A = load(g, 'jet', 'blue', 1.7, function (m, h, A) { A.position.set(-h.seat[0], -h.seat[1], 0); [1, -1].forEach(function (s) { fl.push(flame(m, h.ex[0], h.ex[1], h.ex[2] * s, 2.4, .20)); glow(m, '#9feaff', .42, h.ex[0] - .06, h.ex[1], h.ex[2] * s).rotation.y = PI / 2; glow(m, '#48dcff', .20, h.wt[0], h.wt[1], h.wt[2] * s); }); }); G.add(A);
      return r = { G: G, A: A, view: function (v) { b = v; }, up: function (dt, t, p) { var h = A.h, i, k; if (!A.m) return; k = 1 + (g.sky && g.sky.bo ? g.sky.bo * .8 : 0); fl.forEach(function (o, i) { o.scale.x = (2.2 + .5 * Math.sin(t * 37 + i * 2)) * k; }); for (i = -1; i < 2; i += 2) { smoke(g, A, h.ex[0] - 1.2, h.ex[1], i * h.ex[2], 1, '#48dcff', 11, 1.2); if (!g.vk) { var q = at(A, h.wt[0], h.wt[1], h.wt[2] * i), d = dirOf(A); g.e.p(q.x, q.y, q.z, d.x * 7, d.y * 7, d.z * 7, .5, .16, lin('#9fe8ff').multiplyScalar(1.3), 0, 0, .3); } } } };
    }
  };
  /* 星光砲：兩道光從翅膀打到字 */
  function Bolt(g) { var o = this; o.m = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { uA: 0 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uA;', f: 'vec2 q=(vUv-.5)*2.;float c=exp(-q.y*q.y*60.)*smoothstep(-1.,.55,q.x)*smoothstep(1.,.86,q.x),h=exp(-q.y*q.y*7.)*smoothstep(-1.,.8,q.x)*smoothstep(1.,.8,q.x);vec2 s=vec2((q.x-.80)*3.4,q.y);float st=exp(-abs(s.x)*15.)*exp(-abs(s.y)*3.)+exp(-abs(s.y)*15.)*exp(-abs(s.x)*3.);gl_FragColor=vec4((vec3(1.,1.,1.)*c*1.5+vec3(.30,.78,1.)*h*.9+vec3(1.,.86,.5)*st*1.3)*uA,0.);' }); o.o = new T.Mesh(new T.PlaneGeometry(2.7, .95), o.m); o.o.frustumCulled = false; o.o.renderOrder = 12; o.o.visible = false; g.e.S.add(o.o); }
  var DS1 = P.dash; P.dash = function (tx, ty, f) {
    var g = this, z = g.sky, r = g.rd, p = g.p, h; if (!(z && r && r.q.jet && !z.lv && !z.dash && r.A.h)) return DS1.call(g, tx, ty, f); if (p.st !== 'play' && p.st !== 'dash') return false; h = r.A.h; g.jb = g.jb || [new Bolt(g), new Bolt(g)];
    p.st = 'dash'; p.d = { jet: 1, t: 0, s: .15, f: f, c: [tx, ty], a: [1, -1].map(function (s) { var q = at(r.A, .55, h.wt[1] - .02, s * .95).clone(); W.fx(g.e, 'star', { x: q.x, y: q.y, z: q.z + .05, s: 1.7, d: .16, a: 1.1, r: rnd(0, 1), rv: 0, c: '#8fe9ff', g0: .5, g1: 1.2 }); return q; }) }; z.rc = .12; return true;
  };
  var DU1 = P.dashUp; P.dashUp = function (dt) {
    var g = this, p = g.p, d = p.d, k, i, o, a, x, y, zz; if (!d || !d.jet) return DU1.call(g, dt); d.t += dt / d.s; k = Math.min(1, d.t); p.look = g.rd && g.rd.bk ? PI : g.rd ? g.rd.q.lk : undefined; g.hero.set('drive');
    for (i = 0; i < 2; i++) { o = g.jb[i]; a = d.a[i]; x = lerp(a.x, d.c[0], k); y = lerp(a.y, d.c[1], k); zz = lerp(a.z, .2, k); o.o.visible = k < 1; o.m.uniforms.uA.value = 1.15; o.o.position.set(x, y, zz); if (g.rd && g.rd.bk) { o.o.scale.set(.8, 1.1, 1); } else o.o.scale.set(1, 1, 1); o.o.rotation.set(0, 0, Math.atan2(d.c[1] - a.y, d.c[0] - a.x)); g.e.p(x, y, zz, 0, 0, 0, .25, .30, lin('#8fe9ff').multiplyScalar(1.3), 0, 0, 1); }
    if (k >= 1) { var f = d.f; p.st = 'play'; p.d = null; p.sl = 0; p.slm = .4; p.vx = p.vy = 0; g.hero.cn++; g.stop = .04; g.arc(d.c[0], d.c[1], 2.4); W.fx(g.e, 'star', { x: d.c[0], y: d.c[1], z: .3, s: 4.4, d: .32, a: 1.1, rv: 2 }); if (f) f(); }
  };
  var RU1 = P.rideUp; P.rideUp = function (dt, x, y, z, on) { var g = this, d = g.p.d; RU1.call(g, dt, x, y, z, on || (g.rd && g.rd.q.jet && d && d.jet ? 1 : 0)); };
  /* 戰機的彈跳：飛走、掉下去的時候把光收起來 */
  var RO1 = P.rideOff; P.rideOff = function () { if (this.jb) this.jb.forEach(function (b) { b.o.visible = false; }); RO1.call(this); };
  /* ===== 星空列車：主角在車頂上往火車頭跑；火車像龍一樣彎彎的往前飛 ===== */
  var LW = 3.19;   /* 一節車廂（連接的地方也算）多長 */
  RD.train = {
    n: '星空列車', lv: 1.62, sy: 0, ps: 'surf', vw: 'back', lk: PI / 2 - .25, big: 1, mk: function (g) {
      var G = new T.Group(), LO, WG = [], b = 0, D = 3.7, q = {}, pa = V(), pb = V(), be, r, k0; LO = load(g, 'loco', 'blue', 1.7, function (m, h) {
        var c = glow(m, '#fff2c0', .95, h.eye[0] + .12, h.eye[1], 0); c.rotation.y = PI / 2; glow(m, '#fff2c0', .55, h.eye[0] + .05, h.eye[1], .1); be = flame(m, h.eye[0] + .1, h.eye[1], 0, 5.5, .75, '#ffe9a8', '#fff8dc'); be.rotation.y = PI; [1, -1].forEach(function (s) { var o = glow(m, '#38c8ff', .5, h.hov[0], h.hov[1] - .04, .42 * s); o.scale.y = .16; });
      }); G.add(LO); for (k0 = 0; k0 < 6; k0++) (function (i) { var o = load(g, 'wagon', 'blue', 1.6, function (m, h) { [1, -1].forEach(function (s) { var a = glow(m, '#38c8ff', .46, h.hov[0] * s, h.hov[1] - .04, .5); a.scale.y = .15; }); }); WG.push(o); G.add(o); })(k0);
      /* 火車走的路：s ＝ 離主角多遠（前 ＝ 正）*/
      var path = function (s, t, v) { var w = Math.min(1, Math.abs(s) / 5), z; if (b) { z = Math.sin(s * .16 - t * 1.1) * 1.5 * w + (r.ro || 0) * s * s * .0016; return v.set(s, Math.sin(s * .3 - t * 1.7) * .34 * w, z); } z = s > 0 ? -.034 * s * s : -.02 * s * s; return v.set(s, Math.sin(s * .42 - t * 2.1) * .30 * w, z); };
      var put = function (o, s, a, c, t) { path(s - a, t, pa); path(s + c, t, pb); var dx = pb.x - pa.x, dy = pb.y - pa.y, dz = pb.z - pa.z, k = a / (a + c); o.position.set(lerp(pa.x, pb.x, k), lerp(pa.y, pb.y, k) - 1.545, lerp(pa.z, pb.z, k)); o.rotation.order = 'YZX'; o.rotation.set(0, -Math.atan2(dz, dx), Math.atan2(dy, Math.sqrt(dx * dx + dz * dz))); };
      return r = { G: G, ro: 0, D: 0, view: function (v) { b = v; D = v ? 3.7 + LW : 3.7 + LW * 3; }, up: function (dt, t, p) {
        var z = g.sky, run = z && !b && z.ph === 'f' && !z.lv, i; if (z && !b) { D += ((z.ph === 'f' ? 3.7 : 3.7) - D) * (1 - Math.exp(-dt * (z.ph === 'f' ? .42 : 2))); } r.run = run && D > 4.3; put(LO, D, 1.5, 1.9, t); for (i = 0; i < 6; i++) { var s = D - 3.625 - i * LW; put(WG[i], s, 1.2, 1.2, t); WG[i].visible = s > -8; }
        if (LO.h && Math.random() < .75) { var c = at(LO, LO.h.chim[0], LO.h.chim[1] + .05, 0), d = dirOf(LO); g.e.p(c.x, c.y, c.z, d.x * 3.4 + rnd(-.3, .3), rnd(.9, 2.2), d.z * 3.4, rnd(.8, 1.5), rnd(.34, .8), lin('#cfe6ff').multiplyScalar(.36), 2, -.4, .8); if (Math.random() < .6) g.e.p(c.x, c.y, c.z, d.x * 3 + rnd(-.8, .8), rnd(1.2, 3), d.z * 3 + rnd(-.4, .4), rnd(.7, 1.3), rnd(.12, .30), lin(Math.random() < .5 ? '#ffe27a' : '#9fe8ff').multiplyScalar(1.5), 3, 0, .8); }
      } };
    }, back: function (r, ro) { r.ro += (ro - r.ro) * .08; }
  };
  var RU2 = P.rideUp; P.rideUp = function (dt, x, y, z, on) { RU2.call(this, dt, x, y, z, on); var g = this, r = g.rd; if (on && r && r.k === 'train' && r.run) { g.hero.set('run'); g.p.look = PI / 2 - .35; } };
  /* ===== 四隻腳的動物怎麼動（飛馬…；骨頭名字看 world1/_cre.py）：a ＝ 跑的節拍、f ＝ 拍翅膀的節拍、k ＝ 0 站著…1 飛奔 ===== */
  W.gallop = function (b, a, f, k, t, lo) {   /* lo ＝ 1：翅膀拍小一點、低一點（看題目的時候不擋主角）*/
    var s = Math.sin, c = Math.cos, m = function (x, y) { return lerp(x, y, k); }, i, l0 = lerp(.34, .02, lo || 0), l1 = lerp(.52, .34, lo || 0), l2 = lerp(1, .7, lo || 0);
    [['L', 0, 2.6], ['R', -.7, 2.0]].forEach(function (z) {
      var q = z[0], p = a + z[1], u = Math.max(0, c(p)); b['fa' + q].rotation.z = m(0, .35 + .62 * s(p)); b['fb' + q].rotation.z = m(0, -.25 - 1.25 * u); b['fc' + q].rotation.z = m(0, -.2 - .7 * u);
      p = a + z[2]; u = Math.max(0, c(p)); b['ha' + q].rotation.z = m(0, -.12 + .50 * s(p)); b['hb' + q].rotation.z = m(0, -.20 - .55 * u); b['hc' + q].rotation.z = m(0, .10 + .75 * u); b['hd' + q].rotation.z = m(0, -.25 - .6 * u);
      if (b['w1' + q]) { var g = q === 'L' ? -1 : 1; b['w1' + q].rotation.set(g * m(.92 + .05 * s(t * 1.6), l0 + l1 * s(f)), -g * m(.42, .36 + .36 * s(f)), 0); b['w2' + q].rotation.x = g * m(.22 + .04 * s(t * 1.6 - .6), .10 + .34 * l2 * s(f - .8)); b['w3' + q].rotation.x = g * m(.12, .06 + .30 * l2 * s(f - 1.5)); b['w4' + q].rotation.x = g * m(.06, .04 + .24 * l2 * s(f - 2.1)); }
    });
    b.t1.rotation.z = m(.05, -.25 + .10 * s(a)); b.t2.rotation.z = m(.03 * s(t * 1.3), -.30 + .12 * s(a - .8)); b.t3.rotation.z = m(.05 * s(t * 1.3 - .7), -.42 + .16 * s(a - 1.5)); b.t4.rotation.z = m(.07 * s(t * 1.3 - 1.4), -.20 + .20 * s(a - 2.2)); b.t5.rotation.z = m(.09 * s(t * 1.3 - 2.1), .10 + .26 * s(a - 2.9)); for (i = 1; i < 5; i++) b['t' + i].rotation.y = .10 * s(t * 1.9 - i * .8);
    b.root.rotation.z = m(0, .05 * s(a + .6)); b.neck1.rotation.z = m(.03 * s(t * 1.1), -.10 - .06 * s(a + .9)); b.neck2.rotation.z = m(.04 * s(t * 1.1 - .5), -.06 * s(a + .6)); b.head.rotation.z = m(.05 * s(t * 1.1 - 1), .08 * s(a + .3));
  };
  function cre(g, name, em, cb) { var G = new T.Group(); G.name = name; W.prop(name, function (p) { var m = W.creMesh(g.e, p, W.PK.blue, { em: em || 1.8 }); G.add(m); G.m = m; G.h = p.h; if (cb) cb(m, p.h, G); }); return G; }   /* 下載過的 ➜ cb 會馬上執行，這時候還沒回傳 ➜ cb 裡面要用第三個參數 G，不可以用外面的變數 */
  R2.cre = cre;

  /* ===== 星光飛馬 ===== */
  RD.peg = {
    n: '星光飛馬', lv: 1.56, sy: -HIP + .06, ps: 'ride', vw: 'back', lk: PI / 2 - .30, sd: -.16, hx: .5, mk: function (g) {
      var G = new T.Group(), A, a = 0, f = 0, k = 0, lo = 0, hoof = [], st = 0; A = cre(g, 'peg', 1.9, function (m, h) { ['fcL', 'fcR', 'hdL', 'hdR'].forEach(function (q) { hoof.push(m.bn[q]); }); }); G.add(A);
      return { G: G, view: NO, up: function (dt, t, p) {
        var m = A.m, z = g.sky, w = g.O === g.vt && p[1] < W.VAT.y + 2.1 ? 0 : 1, sp = z && z.ph === 'q' ? .72 : 1 + (z && z.bo ? z.bo * .5 : 0), i, q; if (!m) return; k += clamp(w - k, -dt * 2.4, dt * 2.4); a += dt * 9.6 * sp; f += dt * 6.0 * sp; lo += ((z && z.ph === 'q' ? 1 : 0) - lo) * Math.min(1, dt * 3); W.gallop(m.bn, a, f, k * k * (3 - 2 * k), t, lo);
        st += dt * (g.e.q > 1 ? 46 : 22) * k; while (st > 1) { st -= 1; i = Math.floor(Math.random() * 4); q = hoof[i].getWorldPosition(a0); g.e.p(q.x, q.y - .1, q.z, rnd(-3, -.6) * Math.cos(G.rotation.y), rnd(-.9, .2), rnd(-.3, .3) + 3 * Math.sin(G.rotation.y), rnd(.5, 1.1), rnd(.10, .30), lin(pick(['#8fe9ff', '#ffffff', '#b8a8ff'])).multiplyScalar(1.4), pick([0, 3, 3]), 0, .6); }
        if (k > .6 && Math.random() < dt * 30) { q = m.bn.t5.getWorldPosition(a0); g.e.p(q.x, q.y, q.z, rnd(-4, -1) * Math.cos(G.rotation.y), rnd(-.4, .4), 3 * Math.sin(G.rotation.y), rnd(.6, 1.2), rnd(.14, .34), lin(pick(['#9fe8ff', '#ffffff'])).multiplyScalar(1.3), 3, 0, .5); }
      } };
    }
  };
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function NO() {}
  W.RIDES.push('car', 'jet', 'train', 'peg');
})();
