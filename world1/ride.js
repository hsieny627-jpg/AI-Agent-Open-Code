/* world1/ride.js — 《World One》老師的交通工具（2026-12-25 訊息 49 新圖 09～14；立體 ＝ world1/_ride.py）
   W.RD 每一種：n 名字、ps 主角的姿勢、sy／sx 主角站的地方離原點多遠、lk 從旁邊看的時候身體轉幾度、lkb 從背後看、vw 進隧道從哪裡看、mk(g) ➜ { G, up, view(從背後看嗎), kill }。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, rnd = U.rnd, S = W.sh, P = W.Game.prototype, PI = Math.PI, RD = W.RD;
  function load(g, name, K, em, cb) { var G = new T.Group(); G.name = name; W.prop(name, function (p) { var m = W.propMesh(g.e, p, W.PK[K || 'gold'], { em: em || 1.6 }); G.add(m); G.m = m; G.h = p.h; if (cb) cb(m, p.h); }); return G; }
  var IM = {}; function img(n) { var t = IM[n]; if (t) return t; t = IM[n] = new T.TextureLoader().load(W.HDIR + n + '.webp', undefined, undefined, function () { E3.fail = (E3.fail || 0) + 1; }); t.colorSpace = T.NoColorSpace; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.anisotropy = 4; return t; }
  /* 會發光的一圈、一點（輪子、噴射口外面的光）*/
  var HM = {}; function halo(c, kd) { var k = c + kd; return HM[k] = HM[k] || W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c) }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1;', f: kd ? 'float r=length(vUv-.5)*2.;float a=exp(-pow((r-.72)*9.,2.))*.75+exp(-pow((r-.72)*3.4,2.))*.30;a*=smoothstep(1.,.86,r);gl_FragColor=vec4(c1*a*(.86+.14*sin(uTm*9.)),0.);' : 'float r=length(vUv-.5)*2.;float a=exp(-r*r*7.)*1.2*smoothstep(1.,.7,r);gl_FragColor=vec4(c1*a*(.85+.15*sin(uTm*13.)),0.);' }); }
  function disc(par, c, kd, r, x, y, z) { var o = new T.Mesh(new T.PlaneGeometry(2, 2), halo(c, kd)); o.scale.setScalar(r); o.position.set(x, y, z); o.renderOrder = 9; o.frustumCulled = false; par.add(o); return o; }
  /* 噴射的火：從噴射口往後（往 dx 那一邊）*/
  function jet(g, x, y, z, dx, dz, n, c) { for (var i = 0; i < n; i++) g.e.p(x + rnd(-.05, .05), y + rnd(-.05, .05), z + rnd(-.05, .05), dx * rnd(.7, 1.3), rnd(-.3, .3), dz * rnd(.7, 1.3), rnd(.16, .42), rnd(.16, .42), lin(i % 2 ? c : '#eaffff').multiplyScalar(1.5), 0, 0, 1.4); }

  /* ===== 天空重機 ===== */
  RD.bike = {
    n: '天空重機', lv: .54, sy: 0, ps: 'bike', vw: 'back', lk: 1.30, mk: function (g) {
      var G = new T.Group(), A, B, b = 0; A = load(g, 'bike', 'blue', 1.7, function (m, h) { h.parts.forEach(function (q) { if (q.k === 'wr' || q.k === 'wf') { disc(m, '#48dcff', 1, .56, q.p[0], q.p[1], .02); } }); }); B = load(g, 'bikeb', 'blue', 1.7, function (m, h) { h.ex.concat(h.pod).forEach(function (q, i) { disc(m, '#48dcff', 0, i < 2 ? .22 : .17, q[0], q[1], q[2] + .1); }); }); G.add(A, B); B.visible = false; B.rotation.y = -PI / 2;
      return { G: G, view: function (v) { b = v; A.visible = !v; B.visible = !!v; }, up: function (dt, t, p) {
        var m = A.m, h; if (!b && m) { m.pt.wr.rotation.z -= dt * 21; m.pt.wf.rotation.z -= dt * 21; h = A.h; var c = Math.cos(G.rotation.z), s = Math.sin(G.rotation.z), k = G.scale.x; [[h.ex, 2], [[h.ex[0], h.ex[1], -h.ex[2]], 1]].forEach(function (q) { jet(g, p[0] + (q[0][0] * c - q[0][1] * s) * k, p[1] + (q[0][0] * s + q[0][1] * c) * k, p[2] + q[0][2] * k, -9, 0, q[1], '#48dcff'); }); }
        else if (b && B.h) { h = B.h; k = G.scale.x; h.ex.forEach(function (q) { jet(g, p[0] + q[0] * k, p[1] + q[1] * k, p[2] + q[2] * k, 0, 8, 2, '#48dcff'); }); }
      } };
    }
  };
  /* ===== 星星飛板 ===== */
  RD.board = {
    n: '星星飛板', sy: .02, ps: 'surf', vw: 'back', lk: .12, lkb: PI / 2 + .1, mk: function (g) {
      var G = new T.Group(), A = load(g, 'board', 'blue', 1.7, function (m, h) { [1, -1].forEach(function (k) { disc(m, '#48dcff', 0, .24, h.ex[0] - .05, h.ex[1], h.ex[2] * k).rotation.y = PI / 2; disc(m, '#48dcff', 0, .20, h.ex[0] - .05, h.ex[1], h.ex[2] * k); }); }), b = 0; G.add(A);
      return { G: G, view: function (v) { b = v; }, up: function (dt, t, p) { var m = A.m, h = A.h, k = G.scale.x, c, s; if (!m) return; m.pt.gz.rotation.z -= dt * 7; m.pt.gx.rotation.x += dt * 5; m.pt.gy.rotation.y += dt * 4; G.rotation.z = Math.sin(t * 1.9) * .035; c = Math.cos(G.rotation.z); s = Math.sin(G.rotation.z); [1, -1].forEach(function (q) { var x = h.ex[0], y = h.ex[1], z = h.ex[2] * q; if (b) jet(g, p[0] + z * k, p[1] + y * k, p[2] - x * k, 0, 8, 2, '#48dcff'); else jet(g, p[0] + (x * c - y * s) * k, p[1] + (x * s + y * c) * k, p[2] + z * k, -8, 0, 2, '#48dcff'); }); } };
    }
  };
  /* ===== 機械鯨魚：尾巴上下擺、鰭划水、齒輪轉、圓頂發光 ===== */
  RD.whale = {
    n: '機械鯨魚', hx: .6, lv: .66, sy: 0, ps: 'ride', vw: 'back', lk: 1.32, big: 1, mk: function (g) {
      var G = new T.Group(), D, A = load(g, 'whale', 'blue', 1.7, function (m, h) { [1, -1].forEach(function (k) { disc(m, '#48dcff', 0, .34, h.eye[0], h.eye[1], h.eye[2] * k + .06 * k); }); D = disc(m, '#ffd79a', 0, .95, h.dome[0], h.dome[1] + .12, .1); }), b = 0; G.add(A);
      return { G: G, view: function (v) { b = v; if (D) D.rotation.y = v ? -PI / 2 : 0; }, up: function (dt, t, p) {
        var m = A.m, q = Math.sin(t * 4.2), k = G.scale.x; if (!m) return; m.pt.tail.rotation.z = .10 + q * .30; m.pt.fl.rotation.x = .10 + Math.sin(t * 2.6) * .22; m.pt.fr.rotation.x = -.10 - Math.sin(t * 2.6) * .22; m.pt.fl.rotation.z = m.pt.fr.rotation.z = Math.sin(t * 2.6 + 1.2) * .16; m.pt.g1.rotation.z -= dt * 2.6; m.pt.g2.rotation.z += dt * 1.7; G.rotation.z = Math.cos(t * 4.2) * .022;
        /* 頭頂噴出來的星星水、尾巴後面的泡泡 */
        var bx = -1.9, c = Math.cos(G.rotation.z), i; if (Math.random() < .7) { i = rnd(-.7, .7); if (b) g.e.p(p[0] + i, p[1] + .9 + q * .3, p[2] + 2.2, 0, rnd(-.3, .3), 5, rnd(.5, 1), rnd(.10, .30), lin('#8fe9ff').multiplyScalar(1.4), Math.random() < .5 ? 6 : 3, 0, 1); else g.e.p(p[0] + bx * k, p[1] + .9 + q * .3, p[2] + i, -5, rnd(-.4, .4), 0, rnd(.5, 1), rnd(.10, .30), lin('#8fe9ff').multiplyScalar(1.4), Math.random() < .5 ? 6 : 3, 0, 1); }
        if ((t % 2.6) < .55) for (i = 0; i < 2; i++) { var hx0 = 1.70 * k; if (b) g.e.p(p[0], p[1] + 1.05, p[2] - hx0, rnd(-.8, .8), rnd(3.4, 5.4), rnd(-.3, .3), rnd(.5, .9), rnd(.10, .24), lin('#dffaff').multiplyScalar(1.4), i ? 3 : 0, 7, .6); else g.e.p(p[0] + hx0 * c, p[1] + 1.05, p[2], rnd(-1.6, 0), rnd(3.4, 5.4), rnd(-.5, .5), rnd(.5, .9), rnd(.10, .24), lin('#dffaff').multiplyScalar(1.4), i ? 3 : 0, 7, .6); }
      } };
    }
  };
  /* ===== 水晶滑翔翼：雙手抓著橫桿，翅膀輕輕拍 ===== */
  RD.glide = {
    n: '水晶滑翔翼', sy: 0, ps: 'hang', vw: 'back', lk: 1.30, mk: function (g) {
      var G = new T.Group(), A = load(g, 'glide', 'blue', 2.0), b = 0; G.add(A);
      return { G: G, view: function (v) { b = v; }, up: function (dt, t, p) {
        var m = A.m, q = Math.sin(t * 2.7), k = G.scale.x, i, a; if (!m) return; m.pt.wr.rotation.x = -.02 - q * .15; m.pt.wl.rotation.x = .02 + q * .15; m.pt.tail.rotation.z = q * .10; m.pt.g1.rotation.z -= dt * 3; m.pt.g3.rotation.z += dt * 3; m.pt.g2.rotation.x += dt * 1.9; m.pt.ring.rotation.x -= dt * 3.4; G.rotation.z = Math.sin(t * 1.6) * .05;
        /* 翅膀尖端拉出來的兩條光 */
        for (i = -1; i < 2; i += 2) { a = 1.62; if (b) g.e.p(p[0] + i * a * k, p[1] + (2.95 + q * i * 0 + q * .22) * k, p[2] + 1.0, 0, 0, 7, rnd(.35, .6), rnd(.10, .24), lin(i > 0 ? '#7fe4ff' : '#8fa4ff').multiplyScalar(1.5), 0, 0, .4); else g.e.p(p[0] - .9 * k, p[1] + (2.95 + q * .22) * k, p[2] + i * a * k, -7, 0, 0, rnd(.35, .6), rnd(.10, .24), lin(i > 0 ? '#7fe4ff' : '#8fa4ff').multiplyScalar(1.5), 0, 0, .4); }
      } };
    }
  };
  /* ===== 魔毯（老師的圖）：整張毯子像波浪一樣動，流蘇會垂下來 ===== */
  RD.carpet.mk = function (g) {
    var G = new T.Group(), tx = img('rug'), ge = new T.PlaneGeometry(3.55, 2.63, 44, 18).rotateX(-PI / 2), m = W.shm({ side: T.DoubleSide, u: { t: tx }, vd: 'varying vec3 vN;', v: 'float x=p.x,z=p.z;float a=x*1.55-uTm*5.2,k=.34+.26*abs(x)/1.45;p.y+=sin(a)*.085*k*2.+sin(z*3.1+uTm*3.4+x)*.022;float e1=max(abs(x)-1.46,0.),e2=max(abs(z)-1.02,0.);p.y-=(e1*e1*1.9+e2*e2*2.6)*(1.+.35*sin(uTm*6.+x*5.+z*7.));float d=cos(a)*.085*k*2.*1.55;vN=normalize(mat3(modelMatrix)*normalize(vec3(-d+e1*2.4*sign(x),1.,-cos(z*3.1+uTm*3.4+x)*.068+e2*3.*sign(z))));wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;varying vec3 vN;', f: 'vec4 q=texture2D(t,vUv);if(q.a<.5)discard;vec3 N=normalize(vN);vec3 E=normalize(cameraPosition-vWp);float bk=dot(N,E)<0.?1.:0.;if(bk>.5)N=-N;vec3 c=pow(q.rgb,vec3(1.9))*1.5;float g=smoothstep(.12,.34,q.r-q.b*.62),cy=smoothstep(.34,.55,q.b-q.r)*smoothstep(.55,.75,q.g),d=dot(N,normalize(vec3(-.4,.85,.45)))*.5+.5;float s=pow(max(dot(reflect(-E,N),normalize(vec3(-.3,.7,.6))),0.),9.);c*=mix(.42,1.28,d);c+=vec3(1.,.78,.36)*g*(s*1.3+.08)+vec3(.35,.45,1.)*(1.-g)*pow(1.-abs(dot(N,E)),3.)*.4;c+=q.rgb*cy*(1.1+.5*sin(uTm*4.+vWp.x*2.));c=mix(c,c*vec3(.34,.36,.62),bk*(1.-g*.6));gl_FragColor=vec4(c,1.);' }), o = new T.Mesh(ge, m); o.frustumCulled = false; o.castShadow = true; G.add(o);
    return { G: G, up: function (dt, t, p) { G.rotation.z = Math.sin(t * 1.7) * .05; G.rotation.x = Math.sin(t * 1.3 + 1) * .05; if (Math.random() < dt * 40) g.e.p(p[0] + rnd(-1.6, 1.6), p[1] + rnd(-.15, .05), p[2] + rnd(-1.1, 1.1), rnd(-.5, .5), rnd(-1.6, -.4), 0, rnd(.5, 1.1), rnd(.10, .26), lin(Math.random() < .6 ? '#ffd257' : '#9fd8ff').multiplyScalar(1.3), 3, 0, 1); } };
  };

  /* ===== 星星電梯（老師的圖）：彎彎的玻璃外殼、兩扇會滑開的門、裡面看得到控制台 ===== */
  var LS = .00375, LX = 355, LY = 1062, LK = null;
  function liftM(tx, kd) { return W.shm({ tr: 1, side: T.DoubleSide, u: { t: tx, uGw: 1, uGa: kd === 2 ? .34 : 1 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uGw,uGa;', f: 'vec4 q=texture2D(t,vUv);if(q.a<.03)discard;q.a*=mix(uGa,1.,smoothstep(.34,.72,q.a));vec3 c=pow(q.rgb,vec3(1.9))*1.42;float cy=smoothstep(.16,.36,q.b-q.r)*smoothstep(.62,.80,q.g),au=smoothstep(.16,.32,q.r-q.b);c+=q.rgb*cy*(.75+.45*sin(uTm*4.+vWp.y*1.4))*uGw;float w=vWp.x*.55+vWp.y*.8-uTm*2.2,sw=pow(max(0.,sin(w)),26.);c+=(vec3(1.,.86,.5)*au*.9+vec3(.75,.95,1.)*(1.-q.a)*1.4)*sw;' + (kd === 1 ? 'c*=.92;' : '') + 'float a=max(q.a,(1.-q.a)*sw*.5*step(.03,q.a));gl_FragColor=vec4(c,a);' }); }
  /* 彎的一片：圖的 x0～x1、y0～y1；R(y) ＝ 多圓、H(y) ＝ 圖上半寬；uv(x, y) */
  function bent(x0, x1, y0, y1, nx, ny, R, H, uv, zf) { var P0 = [], U0 = [], I = [], i, j, x, y, h; for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) { x = lerp(x0, x1, i / nx); y = lerp(y0, y1, j / ny); h = clamp((x - LX) / H(y), -1, 1); P0.push((x - LX) * LS, (LY - y) * LS, (zf ? zf(x, y) : R(y) * Math.sqrt(1 - h * h)) * LS); uv(x, y, U0); } for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var a = j * (nx + 1) + i; I.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); } var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P0, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U0, 2)); g.setIndex(I); return g; }
  function ip(L) { return function (y) { var i; if (y <= L[0][0]) return L[0][1]; for (i = 1; i < L.length; i++) if (y <= L[i][0]) return lerp(L[i - 1][1], L[i][1], (y - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; }; }
  function liftG() {
    if (LK) return LK; var u1 = function (x, y, U0) { U0.push(x / 710 * 564 / 1024, 1 - y / 1290); }, u2 = function (x, y, U0) { U0.push((576 + clamp((x - 207) / 296, 0, 1) * 440) / 1024, 1 - (2 + clamp((y - 440) / 656, 0, 1) * 962) / 1024); }, RT = ip([[70, 60], [180, 120], [240, 170], [300, 230], [345, 285], [385, 300], [395, 332], [440, 332], [448, 318]]), HT = ip([[70, 132], [180, 134], [200, 218], [240, 218], [300, 288], [345, 302], [385, 308], [395, 334], [448, 334]]), RB = ip([[1088, 326], [1094, 334], [1150, 334], [1162, 312], [1174, 264], [1240, 264], [1252, 278], [1290, 262]]), c300 = function () { return 300; }, c320 = function () { return 322; }, c334 = function () { return 336; };
    return LK = { top: bent(18, 692, 66, 450, 22, 22, RT, HT, u1), base: bent(18, 692, 1088, 1290, 22, 14, RB, function (y) { return RB(y) + 2; }, u1), sl: bent(18, 186, 448, 1090, 8, 4, c320, c334, u1), sr: bent(524, 692, 448, 1090, 8, 4, c320, c334, u1), dl: bent(184, 355, 446, 1092, 8, 4, c300, c320, u1), dr: bent(355, 526, 446, 1092, 8, 4, c300, c320, u1), inn: bent(207, 503, 440, 1096, 8, 12, null, c320, u2, function (x, y) { var h = (x - LX) / 320, z = -190 * Math.sqrt(1 - h * h); return y > 1000 ? lerp(z, 250 * Math.sqrt(1 - h * h), (y - 1000) / 96) : z; }) };
  }
  RD.lift = {
    n: '星星電梯', sy: 0, ps: 'idle', vw: 'side', lk: .30, upw: 1, mk: function (g) {
      var G = new T.Group(), tx = img('lift'), K = liftG(), mF = liftM(tx), mI = liftM(tx, 1), mD = liftM(tx, 2), q = {}, c, r; Object.keys(K).forEach(function (k) { var o = q[k] = new T.Mesh(K[k], k === 'inn' ? mI : k === 'dl' || k === 'dr' ? mD : mF); o.frustumCulled = false; o.material.depthWrite = false; o.renderOrder = k === 'inn' ? 2 : k === 'dl' || k === 'dr' ? 39 : k === 'sl' || k === 'sr' ? 40 : 41; G.add(o); });
      /* 兩條纜繩一直連到天上 */
      c = W.shm({ side: T.DoubleSide, v: 'wp=modelMatrix*vec4(p,1.);', f: 'float s=.5+.5*sin(vWp.y*42.+vUv.x*5.);float e=1.-pow(abs(vUv.x-.5)*2.,2.);gl_FragColor=vec4(mix(vec3(.10,.08,.07),vec3(.85,.62,.28),s*e),1.);' }); [-1, 1].forEach(function (s) { var o = new T.Mesh(new T.PlaneGeometry(.05, 26), c); o.position.set(s * .355, (LY - 110) * LS + 13, .1); o.frustumCulled = false; G.add(o); }); disc(G, '#48dcff', 0, 1.5, 0, (LY - 1205) * LS - .1, .5).scale.y = .55;
      return r = { G: G, op: 0, to: 0, view: NO, door: function (v) { r.to = v; }, up: function (dt, t, p) {
        r.op += clamp(r.to - r.op, -dt * 3.6, dt * 3.6); var o = r.op * r.op * (3 - 2 * r.op); q.dl.rotation.y = -o * .72; q.dr.rotation.y = o * .72; if (Math.random() < .8 && r.go) for (var i = 0; i < 2; i++) g.e.p(p[0] + rnd(-1, 1), p[1] - .9, p[2] + rnd(-.4, 1), rnd(-.4, .4), -rnd(5, 9), 0, rnd(.25, .5), rnd(.14, .34), lin(i ? '#48dcff' : '#ffe9a8').multiplyScalar(1.5), 0, 0, .6);
      } };
    }
  };
  function NO() { }
  /* 坐電梯離開：從上面降下來 ➜ 門打開 ➜ 主角跑進去 ➜ 門關起來 ➜ 往上衝 */
  var TR0 = P.trip; P.trip = function () {
    var g = this, p = g.p, O = g.vt, c = g.cam; if (W.peek('ride', W.RIDES) !== 'lift' || !O) return TR0.call(g); W.bag('ride', W.RIDES);
    var t = 0, ph = 0, Y0 = p.y, Y = Y0 + .80, x0 = p.x, x1 = x0 + 2.7, r, h = 0, v = 0;   /* 電梯的底座比地板低 .86 公尺 ➜ 停高一點，主角跳進去 */ g.trp = 1; g.vk = null; p.st = 'mode'; p.vx = p.vy = 0; p.on = 0; p.dir = 1; p.sl = p.ju = 0; g.hero.pit = 0; g.relax(); g.hero.sw = 0; g.nova.face('happy'); g.wow('星星電梯！'); r = g.ride('lift');
    g.mode = function (dt) {
      t += dt; if (ph === 0) { var u = clamp(t / .62, 0, 1); g.rideUp(dt, x1, Y + 13 * Math.pow(1 - u, 2.2), -.2, 0); g.hero.set('win'); if (u >= 1) { ph = 1; t = 0; O.drip(x1, 0, 1.6); O.wave(x1, Y + 1, 1.4); g.puff(x1, Y0, 16); W.fx(g.e, 'star', { x: x1, y: Y + 1.6, z: 1.4, s: 5.4, d: .5, a: 1.1 }); r.door(1); } }
      else if (ph === 1) { g.rideUp(dt, x1, Y + Math.exp(-t * 9) * Math.sin(t * 34) * .10, -.2, 0); var w = clamp((t - .16) / .46, 0, 1); p.x = lerp(x0, x1, w); p.z = lerp(0, -.1, w); p.y = lerp(Y0, Y, w) + Math.sin(w * PI) * .55; if (w > 0 && w < 1) g.hero.set(w < .62 ? 'jump' : 'fall'); else { g.hero.set(w >= 1 ? 'win' : 'idle'); if (w >= 1) { p.y = Y; p.look = .30; } } if (t > .74) r.door(0); if (t > 1.10) { ph = 2; t = 0; r.go = 1; O.wave(x1, Y + 1.4, 1.5); O.drip(x1, 0, 1.8); W.fx(g.e, 'pillar', { x: x1, y: Y + 3, z: -.6, s: 9, d: .9, a: 1, hold: 1, ro: 9 }); } }
      else { v += dt * 26; h += v * dt; g.rideUp(dt, x1, Y + h, -.2, 0); p.x = x1; p.y = Y + h; p.look = .30; g.hero.set('win'); if (ph === 2 && h > 3.4) { ph = 3; g.iris({ a: .46, x: .5, y: .92 }, function () { O.G.visible = false; O.light(0); c.fn = null; g.hero.big = 0; p.z = 0; g.hero.roll = g.hero.pit = 0; g.tun('lift'); }); } }
    };
    c.fn = function () { var e = g.e, a = e.W / e.H, D = 11.2 * (a < 1.25 ? Math.min(1.75, 1.25 / a) : 1), q = U.ss ? 0 : 0, k = clamp(ph === 0 ? t / .6 : 1, 0, 1), x = lerp(x0 + .6, x0 + 1.7, k * k * (3 - 2 * k)), y = h * .80; e.look([x - .12 * D, Y + 1.9 + D * .06 + y, D * .987], [x, Y + 1.75 + y * 1.06, 0], 46, 1); };
  };
  /* 到了：電梯開門，主角飛出去，電梯自己往上升走 */
  P.liftOut = function (r) {
    var g = this, p = g.p, x = p.x, y = p.y, t = 0, v = 0; r.go = 0; r.op = 0; r.door(1); r.G.rotation.set(0, 0, 0); g.e.S.add(r.G); W.fx(g.e, 'star', { x: x, y: y + 1.2, z: .4, s: 5.6, d: .6, a: 1.2 }); (g.fly1 = g.fly1 || []).push(function (dt) { t += dt; if (g.sky) x += g.sky.v * dt * (t < 1.1 ? .96 : .7); if (t > .95) { r.door(0); r.go = 1; v += dt * 15; y += v * dt; } r.t += dt; r.G.position.set(x, y, -.5); r.up(dt, r.t, [x, y, -.5]); if (t > 2.4 || !g.sky) { g.e.S.remove(r.G); return false; } return true; });
  };
  W.RIDES.push('bike', 'board', 'whale', 'glide', 'lift');

  /* 從旁邊看、從背後看：換成對的那一個 */
  var RI0 = P.ride; P.ride = function (k) { var r = RI0.call(this, k); r.bk = 0; if (r.view) r.view(0); return r; };
  P.rideView = function (b) { var r = this.rd; if (!r) return; r.bk = b ? 1 : 0; if (r.view) r.view(r.bk); };
  var RU0 = P.rideUp; P.rideUp = function (dt, x, y, z, on) { var g = this, r = g.rd, p = g.p, q; RU0.call(g, dt, x, y, z, on); if (!r) return; q = r.q; if (on) { if (q.sx) p.x = x + (r.bk ? 0 : q.sx); if (q.sz && r.bk) p.z = z + q.sz; if (q.lk !== undefined) p.look = r.bk ? (q.lkb === undefined ? PI : q.lkb) : q.lk; } };
})();
