/* world1/lock.js — 《World One》奇幻的地方：鎖定連射 LOCK ON!（老師 2026-12-26 訊息 78、79、83「比影片中的遊戲更好玩」升級計畫第 3 種）
   戰艦 ＝ 老師的「龍頭戰艦」（反派資料夾 ship.jpg 四個方向 ➜ _ship.py ➜ h/ship：張嘴、砲塔、翅膀、小砲塔都是分開的）
   ① 戰艦從頭上飛過去（看得到船底和四個引擎），轉過來張嘴大吼
   ② 小龍艇飛出來：手指滑過去 ＝ 一個一個套上金色鎖定圈，放開 ➜ 光箭一起飛出去
   ③ 出題：字在左右兩邊；點對一個字 ＝ 那個字變成鎖定圈，飛過去鎖住戰艦的一個地方；整句排好 ➜ FIRE! 全部一起射，鎖住的地方一個一個爆掉
   ④ 還有一句 ➜ 再來一次；最後一句 ➜ 打中嘴裡的紫色能量，整艘炸開 SUPER!
   點錯 ➜ 戰艦射出紫光 ➜ 掉進地宮（跟別的玩法一樣）
   🔒 看題目的時候：畫面不震、鏡頭不動、字在左右兩邊不會被蓋住；想很久 ➜ 戰艦射一次、主角自己躲開，第三次才扣一格血 */
(function () {
  'use strict';
  var T = THREE, W = window.W1; if (!W || !W.SKYM || !W.GD || !W.skinMesh || !W.Beam) return;
  var U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, P = W.Game.prototype, PI = Math.PI, H = W.SKYH, M = W.SKYM, N = W.RN, SB = W.SKYB, GD = W.GD, X1 = H.X1, Y1 = H.Y1, SC = 2.35, VI = '#9a5cff', NUM = ['ONE!', 'TWO!', 'THREE!', 'FOUR!', 'FIVE!', 'SIX!', 'SEVEN!', 'EIGHT!', 'NINE!', 'TEN!'];
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function kf(dt, r) { return 1 - Math.exp(-dt * r); }
  var v1 = V(), v2 = V(), v3 = V(), v4 = V(), m1 = new T.Matrix4(), m2 = new T.Matrix4(), q1 = new T.Quaternion(), eu = new T.Euler();
  Object.assign(N.VO, { 'LOCK ON!': ['lockon', '鎖定！', .9], 'BATTLESHIP!': ['bship', '戰艦！', 1.0] }); Object.assign(W.TTD, { 'LOCK ON!': ['鎖定*2'], 'BATTLESHIP!': ['戰艦'] });

  /* ===== 老師的龍頭戰艦 ===== 鎖定的地方（戰艦自己的公尺：x 左右、y 上、z 船頭）*/
  var AT = { t1: [0, 1.72, 2.65], t2: [0, 2.36, .35], t3: [0, 2.42, -7.35], gl: [2.15, 1.62, -3.26], gr: [-2.15, 1.62, -3.26], wl: [5.9, 0, -3.4], wr: [-5.9, 0, -3.4], core: [0, -.14, 8.7], h1: [2.0, .1, 2.2], h2: [-2.0, .1, 2.2], h3: [0, 4.3, -2.6], eL: [.63, 1.27, 7.95], ea: [1.13, .85, -10], eb: [-1.13, .85, -10], ec: [1.13, -.85, -10], ed: [-1.13, -.85, -10] };
  var BN = { t1: 't1', t2: 't2', t3: 't3', gl: 'gl', gr: 'gr', wl: 'wl', wr: 'wr', core: 'core', eL: 'head' };
  function add(g, o, ro, d) { var m = W.shm(Object.assign({ add: 1, tr: 1, side: T.DoubleSide, v: 'wp=modelMatrix*vec4(p,1.);' }, o)), s = new T.Mesh(d, m); s.frustumCulled = false; s.renderOrder = ro; return s; }
  function geo(P0, U0, I) { var G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(P0, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(U0, 2)); G.setIndex(I); return G; }
  function sun(m, v) { if (m && m.uniforms && m.uniforms.uSn) m.uniforms.uSn = v; }
  function Ship(g) {
    var q = this; q.sn = { value: V(.25, .45, .85).normalize() }; q.su = V().copy(q.sn.value); q.g = g; q.t = rnd(0, 9); q.G = new T.Group(); q.G.rotation.order = 'YXZ'; q.G.scale.setScalar(SC); q.G.visible = false; g.dyn.add(q.G); q.c = { x: 0, y: 0, z: -40, yw: 0, pt: 0, rl: 0 }; q.jw = q.jt = .25; q.hk = 0; q.fl = []; q.sm = []; q.gone = {}; q.ch = 0; q.ct = .5; q.ff = 1; q.sw = 1;
    W.prop('ship', function (p) { if (q.dead) return; var A = q.A = W.skinMesh(g.e, p, W.PK.dark, { em: 1.7, br: '1.70' }), k; q.p = p; A.children.forEach(function (o) { o.castShadow = false; sun(o.material, q.sn); }); q.G.add(A); q.b = A.pt; q.p0 = {}; for (k in q.b) q.p0[k] = q.b[k].position.clone(); q.ex(); q.ok = 1; if (q.on) q.on(p); });
  }
  /* 引擎的火、嘴裡的光、眼睛 */
  Ship.prototype.ex = function () {
    var q = this, g = q.g, P0 = [], U0 = [], I = [], n = 0, L = 5.2, w = .80;
    [AT.ea, AT.eb, AT.ec, AT.ed].forEach(function (c) { [0, 1].forEach(function (k) { var x = k ? 0 : w, y = k ? w : 0; P0.push(c[0] - x, c[1] - y, -10, c[0] + x, c[1] + y, -10, c[0] + x, c[1] + y, -10 - L, c[0] - x, c[1] - y, -10 - L); U0.push(0, 0, 1, 0, 1, 1, 0, 1); I.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; }); });
    q.fu = { uF: { value: 1 } }; q.b.body.add(add(g, { u: Object.assign({ c1: lin(VI), c2: lin('#f6e8ff') }, q.fu), vd: 'uniform float uF;', v: 'vec3 q=p;q.z=-10.-(-10.-p.z)*uF;wp=modelMatrix*vec4(q,1.);', fd: 'uniform vec3 c1,c2;', f: 'float x=abs(vUv.x-.5)*2.,y=vUv.y;float n=texture2D(uN,vec2(vUv.x*.6,y*.8-uTm*2.6)).r;float w=mix(1.,.30,y);float a=exp(-x*x*5./(w*w))*pow(1.-y,1.35)*(.65+.7*n);float k=exp(-x*x*22./(w*w))*pow(1.-y,2.);gl_FragColor=vec4((c1*a*1.5+c2*k*1.5)*smoothstep(1.,.8,x),0.);' }, 10, geo(P0, U0, I)));
    q.cu = { uG: { value: .5 } }; var o = add(g, { u: Object.assign({ c1: lin(VI), c2: lin('#ffffff') }, q.cu), fd: 'uniform vec3 c1,c2;uniform float uG;', f: 'vec2 q=(vUv-.5)*2.;float r=length(q),a=atan(q.y,q.x);float n=texture2D(uN,vec2(a*.35+uTm*.10,r*.5-uTm*.6)).r;float g=exp(-r*r*mix(26.,7.,clamp(uG,0.,1.4)/1.4))*(.45+1.35*uG);float ry=pow(max(0.,1.-r),1.6)*pow(n,2.)*1.5*uG;gl_FragColor=vec4((mix(c1,c2,exp(-r*r*30.))*g+c1*ry)*smoothstep(1.,.65,r),0.);' }, 12, new T.PlaneGeometry(6.4, 6.4)); o.position.set(0, 0, AT.core[2] + .35 - q.p0.core.z); q.b.core.add(o); q.gl = o;
    P0 = []; U0 = []; I = []; [1, -1].forEach(function (s, i) { var x = .66 * s, y = 1.27, z = 7.98, r = .62; P0.push(x - r, y - r, z - .22 * s, x + r, y - r, z + (s > 0 ? -.38 : .22) - (s > 0 ? 0 : .16), x + r, y + r, z - (s > 0 ? .38 : -.06), x - r, y + r, z - .22 * s); U0.push(0, 0, 1, 0, 1, 1, 0, 1); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
    q.eu = { uE: { value: 1 } }; o = add(g, { u: Object.assign({ c1: lin('#c07bff'), c2: lin('#ffffff') }, q.eu), fd: 'uniform vec3 c1,c2;uniform float uE;', f: 'vec2 q=(vUv-.5)*2.;float r=length(q*vec2(1.,1.9));float s=exp(-abs(q.y)*13.)*exp(-abs(q.x)*2.6)*.8+exp(-r*r*16.)*1.5+exp(-r*3.6)*.5;gl_FragColor=vec4(mix(c1,c2,exp(-r*r*40.))*s*uE*smoothstep(1.,.6,length(q)),0.);' }, 11, geo(P0, U0, I)); o.position.copy(q.p0.head).negate(); q.b.head.add(o);
  };
  Ship.prototype.at = function (k, o) { var q = this, b = q.b[BN[k] || 'body'], a = AT[k], z = q.p0[BN[k] || 'body']; o = o || V(); return o.set(a[0] - z.x, a[1] - z.y, a[2] - z.z).applyMatrix4(b.matrixWorld); };
  /* 一個地方被打掉：飛出去、轉、冒煙 */
  Ship.prototype.lose = function (k, pw) { var q = this, b = q.b[k], s = k === 'wl' || k === 'gl' ? 1 : k === 'wr' || k === 'gr' ? -1 : pick([1, -1]); if (!b || q.gone[k]) return; q.gone[k] = 1; q.fl.push({ b: b, t: 0, v: V(s * rnd(2.2, 4) * (pw || 1), rnd(2.6, 4.4), rnd(-1, 2.5)), w: V(rnd(-2, 2), rnd(-2, 2), -s * rnd(1.6, 3.4)) }); q.sm.push(k === 'wl' ? [2.9, 0, -3.3] : k === 'wr' ? [-2.9, 0, -3.3] : AT[k]); };
  Ship.prototype.up = function (dt) {
    var q = this, g = q.g, c = q.c, b = q.b, i, o, k; q.t += dt; q.hk *= Math.pow(.03, dt); if (!q.ok) return; q.G.visible = !q.off; if (q.off) return;
    q.sn.value.lerp(q.su, kf(dt, 4)).normalize(); q.jw += (q.jt - q.jw) * kf(dt, 7); q.ch += (q.ct - q.ch) * kf(dt, 6); k = q.sw; q.G.position.set(c.x + Math.sin(q.t * .52) * 1.1 * k, c.y + Math.sin(q.t * .83 + 1) * .55 * k, c.z); q.G.rotation.set(c.pt + Math.sin(q.t * .7) * .02 * k + Math.sin(q.t * 47) * .020 * q.hk, c.yw + Math.sin(q.t * .45 + 2) * .07 * k, c.rl + Math.sin(q.t * .6 + .5) * .03 * k + Math.sin(q.t * 39 + 1) * .035 * q.hk);
    b.jaw.rotation.x = lerp(-.36, .10, q.jw); b.head.rotation.x = lerp(.04, -.13, q.jw); b.core.scale.setScalar(1 + .04 * Math.sin(q.t * 9) * q.ch); q.cu.uG.value = q.ch * (1 + .08 * Math.sin(q.t * 11)); q.fu.uF.value = q.ff * (1 + .10 * Math.sin(q.t * 31)); q.eu.uE.value = .8 + .9 * q.ch;
    ['t1', 't2', 't3'].forEach(function (n, i) { if (!q.gone[n]) b[n].rotation.y = Math.sin(q.t * .6 + i * 2.1) * .16; });
    for (i = q.fl.length - 1; i >= 0; i--) { o = q.fl[i]; o.t += dt; o.v.y -= 5.5 * dt; o.b.position.addScaledVector(o.v, dt); o.b.rotation.x += o.w.x * dt; o.b.rotation.y += o.w.y * dt; o.b.rotation.z += o.w.z * dt; if (o.t > 1.5) o.b.scale.setScalar(Math.max(.001, 1 - (o.t - 1.5) / .4)); if (o.t > 1.95) { q.fl.splice(i, 1); continue; } if (Math.random() < dt * 40) { v1.setFromMatrixPosition(o.b.matrixWorld); g.e.p(v1.x + rnd(-1, 1), v1.y + rnd(-1, 1), v1.z, 0, rnd(0, 2), 0, rnd(.6, 1.1), rnd(1.2, 2.6), lin(pick(['#ff9a4a', '#6a5a80', '#4a4258'])).multiplyScalar(.9), 2, -.4, 1); } }
    q.G.updateMatrixWorld(true);
    q.sm.forEach(function (a) { if (Math.random() < dt * 9) { v1.set(a[0], a[1], a[2]).applyMatrix4(b.body.matrixWorld); g.e.p(v1.x + rnd(-.8, .8), v1.y, v1.z, rnd(-1, 1), rnd(2, 5), rnd(-1, 1), rnd(.9, 1.6), rnd(1.4, 3.0), lin(pick(['#3c3550', '#5a4a6a', '#a05aff'])).multiplyScalar(.7), 2, -.6, .8); } });
  };

  /* ===== 小龍艇（同一艘戰艦的龍頭，一次畫完）===== */
  var CT = [0, .30, 7.55];
  function Drones(g) { var q = this; q.g = g; q.L = []; q.sn = { value: V(.2, .55, .8).normalize() }; }
  Drones.prototype.mk = function (p) { var q = this, a = p.g.index.array, I = [], G = new T.BufferGeometry(), i; p.h.parts.forEach(function (o) { if (o.k === 'head' || o.k === 'jaw' || o.k === 'core') for (i = o.o; i < o.o + o.n; i++) I.push(a[i]); }); ['position', 'normal', 'uv', 'aX'].forEach(function (k) { G.setAttribute(k, p.g.attributes[k]); }); G.setIndex(I); q.em = { value: 2.6 }; q.m = new T.InstancedMesh(G, W.propMat(p, W.PK.dark, { side: T.FrontSide, br: '1.95', em: q.em }), 10); q.m.frustumCulled = false; q.m.castShadow = false; q.m.count = 0; sun(q.m.material, q.sn); q.g.dyn.add(q.m); };
  Drones.prototype.add = function (o) { this.L.push(Object.assign({ t: 0, st: 0, x: 0, y: 0, z: -60, s: .54, r: 0, ry: 0, rx: 0, ph: rnd(0, 6) }, o)); };
  Drones.prototype.up = function (dt) {
    var q = this, g = q.g, k = 0; q.L.forEach(function (o) {
      o.t += dt; o.fn(o, dt); if (o.off) return; eu.set(o.rx, o.ry, o.r, 'YXZ'); q1.setFromEuler(eu); m1.compose(v1.set(o.x, o.y, o.z), q1, v2.set(o.s, o.s, o.s)); m1.multiply(m2.makeTranslation(-CT[0], -CT[1], -CT[2])); if (q.m && k < 10) q.m.setMatrixAt(k++, m1);
      if (Math.random() < dt * 26) { v3.set(0, 0, -1.9 * o.s).applyQuaternion(q1); g.e.p(o.x + v3.x + rnd(-.1, .1), o.y + v3.y + rnd(-.1, .1), o.z + v3.z, v3.x * 3, v3.y * 3, v3.z * 3 - 3, .34, rnd(.35, .7), lin(VI).multiplyScalar(1.3), 0, 0, 1); }
    }); q.L = q.L.filter(function (o) { return !o.off; }); if (q.m) { q.m.count = k; q.m.visible = k > 0; q.m.instanceMatrix.needsUpdate = true; }
  };

  /* ===== 鎖定圈 ===== at(v) ➜ 現在在哪裡、回傳多大；k 0 ➜ 1 套上去 */
  var NL = 18;
  function Locks(g) {
    var q = this, G = new T.PlaneGeometry(2, 2); q.g = g; q.L = []; q.ob = new T.Object3D(); q.a = new T.InstancedBufferAttribute(new Float32Array(NL * 4), 4); q.a.setUsage(T.DynamicDrawUsage); G.setAttribute('aL', q.a);
    var m = W.shm({ tr: 1, side: T.DoubleSide, nb: 1, u: { c1: lin('#7fe4ff'), c2: lin('#ffd257') }, vd: 'attribute vec4 aL;varying vec4 vL;', v: 'vL=aL;wp=modelMatrix*instanceMatrix*vec4(p,1.);', fd: 'uniform vec3 c1,c2;varying vec4 vL;float bx(vec2 q,float s,float w){vec2 a=abs(q);float d=max(a.x,a.y);return smoothstep(w,w*.35,abs(d-s))*step(s*.46,min(a.x,a.y));}',
      f: 'vec2 q=(vUv-.5)*2.;float r=length(q),a=atan(q.y,q.x),k=vL.x,h=vL.z;float an=(1.-k)*2.4+vL.w;vec2 e=mat2(cos(an),sin(an),-sin(an),cos(an))*q;float s=mix(.68,.50,k);float br=bx(e,s,.055);float R=mix(.94,.80,k);float rg=smoothstep(.030,.012,abs(r-R))*smoothstep(-.1,.25,sin(a*3.+uTm*2.6+vL.w));float rg2=smoothstep(.016,.006,abs(r-R+.075))*step(.5,fract(a*5.093-uTm*.4));float tk=smoothstep(.030,.012,min(abs(q.x),abs(q.y)))*step(.20,r)*step(r,.34);float dt=smoothstep(.060,.035,r);float gl=exp(-abs(r-R)*13.)*.30+exp(-r*r*7.)*.10;float l=clamp(br+rg+rg2*.7+(tk+dt)*k,0.,1.);vec3 c=mix(c1,c2,k)*(1.15+1.6*h);c=mix(c,vec3(1.),h*.45);float dk=(smoothstep(.10,.0,abs(r-R))+bx(e,s,.15))*.40;float A=vL.y*smoothstep(1.,.97,r);gl_FragColor=vec4(mix(vec3(.02,.02,.06),c,clamp(l+gl*1.2,0.,1.)),clamp(max(l,dk)+gl,0.,1.)*A);' });
    m.depthTest = false; q.m = new T.InstancedMesh(G, m, NL); q.m.frustumCulled = false; q.m.renderOrder = 14; q.m.count = 0; g.dyn.add(q.m);
  }
  Locks.prototype.add = function (o) { var q = this; o.t = 0; o.k = o.k || 0; o.a = 1; o.h = 0; o.w = rnd(0, 6); o.d = o.d || .22; if (q.L.length >= NL) q.L.shift(); q.L.push(o); return o; };
  Locks.prototype.up = function (dt) {
    var q = this, c = q.g.e.cam[0], n = 0, A = q.a.array; q.L = q.L.filter(function (o) { return !(o.end && o.a <= 0); }); q.L.forEach(function (o) { var s; o.t += dt; if (o.k < 1) { o.k = Math.min(1, o.t / o.d); if (o.k >= 1) { o.h = 1; if (o.ok) o.ok(o); } } o.h *= Math.pow(.02, dt); if (o.end) o.a -= dt * 5; s = o.at(v1, o) * (1 + .16 * o.h) * (o.end ? 1 + (1 - o.a) * .6 : 1); q.ob.position.copy(v1); q.ob.quaternion.copy(c.quaternion); q.ob.scale.setScalar(Math.max(.001, s)); q.ob.updateMatrix(); q.m.setMatrixAt(n, q.ob.matrix); A[n * 4] = o.k; A[n * 4 + 1] = Math.max(0, o.a) * Math.min(1, o.t * 14); A[n * 4 + 2] = o.h; A[n * 4 + 3] = o.t * .35 + o.w * 0; n++; }); q.m.count = n; q.m.visible = n > 0; q.m.instanceMatrix.needsUpdate = true; q.a.needsUpdate = true;
  };

  /* ===== 光箭：從弓飛出去，先散開再彎過去打中 ===== */
  var NA = 18, SG = 18;
  function Arrows(g) {
    var q = this, n = NA * (SG + 1) * 2, U0 = new Float32Array(n * 2), I = [], G = q.G = new T.BufferGeometry(), i, j, a; q.g = g; q.L = []; q.P = new Float32Array(n * 3); q.K = new Float32Array(n * 2);
    for (i = 0; i < NA; i++) for (j = 0; j <= SG; j++) { a = (i * (SG + 1) + j) * 2; U0[a * 2] = 0; U0[a * 2 + 1] = j / SG; U0[a * 2 + 2] = 1; U0[a * 2 + 3] = j / SG; if (j < SG) I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    G.setAttribute('position', new T.BufferAttribute(q.P, 3).setUsage(T.DynamicDrawUsage)); G.setAttribute('uv', new T.BufferAttribute(U0, 2)); G.setAttribute('aK', new T.BufferAttribute(q.K, 2).setUsage(T.DynamicDrawUsage)); G.setIndex(I);
    q.o = add(g, { nb: 1, u: { c1: lin('#ffb52e'), c2: lin('#5fd0ff'), c3: lin('#ffffff') }, vd: 'attribute vec2 aK;varying vec2 vK;', v: 'vK=aK;wp=vec4(p,1.);', fd: 'uniform vec3 c1,c2,c3;varying vec2 vK;', f: 'float x=abs(vUv.x-.5)*2.,y=vUv.y;float n=texture2D(uN,vec2(vUv.x*.5,y*1.4-uTm*3.)).r;float h=exp(-x*x*4.5)*(.55+.7*n),k=smoothstep(.42,.05,x);float a=pow(y,1.7);vec3 c=mix(c1,c2,vK.y);gl_FragColor=vec4((c*h*2.1+c3*k*1.9*y)*a*vK.x*smoothstep(1.,.75,x)*smoothstep(1.,.965,y),0.);' }, 13, G); g.dyn.add(q.o);
  }
  Arrows.prototype.go = function (o) { var q = this; o.t = -(o.dl || 0); if (q.L.length >= NA) q.L.shift(); q.L.push(o); return o; };
  function bez(a, b, c, d, u, o) { var i = 1 - u, x = i * i * i, y = 3 * i * i * u, z = 3 * i * u * u, w = u * u * u; return o.set(a.x * x + b.x * y + c.x * z + d.x * w, a.y * x + b.y * y + c.y * z + d.y * w, a.z * x + b.z * y + c.z * z + d.z * w); }
  Arrows.prototype.up = function (dt) {
    var q = this, cam = q.g.e.cam[0].position, n = 0, P0 = q.P, K = q.K; q.L = q.L.filter(function (o) { return !o.dead; }); q.L.forEach(function (o) {
      var j, u0, u1, k, i, w, d; o.t += dt; if (o.t < 0) return; if (!o.a) { o.a = o.from(V()); o.b = o.a.clone().add(o.sp); if (o.st) o.st(o); } o.to(v4); k = Math.min(1, o.t / o.d); u1 = k * (.55 + .45 * k); if (o.t >= o.d && !o.hd) { o.hd = 1; if (o.hit) o.hit(v4.clone()); } u0 = Math.max(0, u1 - .46 * Math.min(1, k * 2.2)); if (o.t > o.d) { u0 = lerp(.54, 1, (o.t - o.d) / .18); if (u0 >= 1) { o.dead = 1; return; } }
      if (!o.c) { o.c = V(); } o.c.copy(v4).lerp(o.b, .30); o.c.y += o.up || 0;
      for (j = 0; j <= SG; j++) { bez(o.a, o.b, o.c, v4, lerp(u0, u1, j / SG), v1); if (!j) bez(o.a, o.b, o.c, v4, lerp(u0, u1, 1 / SG), v2).sub(v1); else v2.copy(v1).sub(v3); v3.copy(v1); d = q1; var cx = cam.x - v1.x, cy = cam.y - v1.y, cz = cam.z - v1.z, sx = v2.y * cz - v2.z * cy, sy = v2.z * cx - v2.x * cz, sz = v2.x * cy - v2.y * cx, l = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1; w = (o.w || 1) * (.20 + .0150 * Math.sqrt(cx * cx + cy * cy + cz * cz)) * lerp(.35, 1, j / SG) / l; i = (n * (SG + 1) + j) * 2; P0[i * 3] = v1.x - sx * w; P0[i * 3 + 1] = v1.y - sy * w; P0[i * 3 + 2] = v1.z - sz * w; P0[i * 3 + 3] = v1.x + sx * w; P0[i * 3 + 4] = v1.y + sy * w; P0[i * 3 + 5] = v1.z + sz * w; K[i * 2] = K[i * 2 + 2] = 1; K[i * 2 + 1] = K[i * 2 + 3] = o.co || 0; }
      if (o.t < o.d) q.g.e.p(v1.x, v1.y, v1.z, 0, 0, 0, .07, (o.w || 1) * (.55 + .030 * v1.distanceTo(cam)), lin(o.co ? '#bfeaff' : '#ffe9a8').multiplyScalar(1.6), 3, 0, 0); n++;
    }); q.G.setDrawRange(0, n * SG * 6); q.o.visible = n > 0; q.G.attributes.position.needsUpdate = true; q.G.attributes.aK.needsUpdate = true;
  };

  /* ===== 拉弓的姿勢（鏡頭在背後）===== 左手把弓推出去、右手往後拉；弓斜著拿，從背後兩邊都看得到；翅膀打開
     me.w ＝ 要瞄準的方向（世界）、me.k ＝ 拉多滿 0～1 */
  var IX = null, D2 = PI / 180, SL = V(.169, .143, -.037), SR = V(-.169, .143, -.037), AL = .257, BL = .250, XV = V(1, 0, 0), YV = V(0, 1, 0);
  function qe(x, y, z) { return new T.Quaternion().setFromEuler(new T.Euler(x * D2, y * D2, z * D2, 'YXZ')); }
  function ik(s, S, p, e) {
    var d = p.clone().sub(S), c = Math.min(d.length(), AL + BL - .003), u = d.normalize(), k = (AL * AL + c * c - BL * BL) / (2 * AL * c), n = e.clone().addScaledVector(u, -e.dot(u)).normalize(), A = u.clone().multiplyScalar(k).addScaledVector(n, Math.sqrt(Math.max(0, 1 - k * k))), F = u.clone().multiplyScalar(c).addScaledVector(A, -AL).normalize(), Z = F.clone().addScaledVector(A, -F.dot(A)).normalize(), X = A.clone().multiplyScalar(s), Y = Z.clone().cross(X);
    return [new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, Z)), new T.Quaternion().setFromAxisAngle(YV, -s * Math.acos(clamp(F.dot(A), -1, 1)))];
  }
  function Archer(h) {
    var me = this, Q = {}, a = V(0, .62, .78).normalize(), qt = new T.Quaternion(), qi = new T.Quaternion(), qr = new T.Quaternion(); me.bow = 1; me.k = 0; me.kt = 0; me.w = V(0, .62, -.78).normalize(); me.re = 0;
    me.up = function (dt) { me.k += (me.kt - me.k) * kf(dt, me.kt < me.k ? 26 : 9); me.re *= Math.pow(.004, dt); h.pull = me.k * .46; h.arrow = me.k > .12 ? 1 : 0; };
    me.pose = function (r, w) {
      var t = h.t, s = Math.sin(t * 1.9), c = Math.cos(t * 1.45), K, i, L, u, H1, S1, S2, dz; if (!IX) { K = W.moBones(); IX = {}; K.forEach(function (n, i) { IX[n] = i; }); }
      h.root.getWorldQuaternion(qr).invert(); v1.copy(me.w).applyQuaternion(qr); if (v1.z < .35) v1.z = .35; a.lerp(v1.normalize(), .25).normalize();
      Q = { hips: qe(15 + 2 * s, 0, 0), spine: qe(-5, -8, 0), chest: qe(-7 - me.k * 3, -9 - me.k * 3, 0), uchest: qe(-8 + me.re * 9, -9 - me.k * 3, 0), ulL: qe(-46 + 4 * s, 7, 6), llL: qe(74 - 5 * s, 0, 0), ftL: qe(34, 0, 0), ulR: qe(9 + 4 * c, -5, -6), llR: qe(30 - 6 * c, 0, 0), ftR: qe(42, 0, 0) };
      qt.copy(Q.hips).multiply(Q.spine).multiply(Q.chest).multiply(Q.uchest); qi.copy(qt).invert(); S1 = SL.clone().applyQuaternion(qt); S2 = SR.clone().applyQuaternion(qt);
      H1 = V(.02 + a.x * .40, S1.y + .05 + a.y * .44, 0); dz = .497 * .497 - Math.pow(H1.x - S1.x, 2) - Math.pow(H1.y - S1.y, 2); H1.z = S1.z + Math.sqrt(Math.max(.02, dz)); H1.addScaledVector(a, -.10 * me.re);
      L = ik(1, SL, H1.clone().applyQuaternion(qi), V(1, -.8, -.1)); Q.uaL = L[0]; Q.laL = L[1];
      /* 左手 ＝ 弓的方向：箭朝 a、弓的上面朝右上方 */
      u = V(-Math.sin(1.08), Math.cos(1.08), 0); u.addScaledVector(a, -u.dot(a)).normalize(); Q.haL = qt.clone().multiply(L[0]).multiply(L[1]).invert().multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(a, u.clone().cross(a), u)));
      H1.addScaledVector(a, -(.277 + .52 * me.k * .46 + .075) - .16 * me.re); L = ik(-1, SR, H1.applyQuaternion(qi), V(-1, .30, -.55)); Q.uaR = L[0]; Q.laR = L[1];
      Q.neck = qi.clone().multiply(qe(-9, a.x * 40, 0)); Q.neck.slerp(new T.Quaternion(), .45); Q.head = qt.clone().multiply(Q.neck).invert().multiply(qe(-17, a.x * 55, 4));
      for (K in IX) { u = Q[K]; i = r.q[IX[K]]; if (!u) { i.w += (i.w < 0 ? -w : w); continue; } dz = i.x * u.x + i.y * u.y + i.z * u.z + i.w * u.w < 0 ? -w : w; i.x += u.x * dz; i.y += u.y * dz; i.z += u.z * dz; i.w += u.w * dz; }
    };
  }

  /* 戰艦的碎片：船身的鐵板（同一張圖）*/
  var PG = null;
  function plates(g, n, p, sn) {
    var d = new N.Debris(g, n, 'gear'), i, A, U0; if (!PG) { PG = new T.BoxGeometry(1.7, 1, .13, 4, 1, 1); A = PG.attributes.position; U0 = PG.attributes.uv; for (i = 0; i < A.count; i++) { U0.setXY(i, (1392 + (A.getX(i) / 1.7 + .5) * 166) / 2048, (1714 + (A.getY(i) + .5) * 76) / 2048); A.setZ(i, A.getZ(i) + A.getX(i) * A.getX(i) * .30); } PG.computeVertexNormals(); }
    d.o.geometry = PG; d.o.material = W.propMat(p, W.PK.dark, { side: T.DoubleSide, br: '2.7' }); sun(d.o.material, sn); return d;
  }

  /* ===== 小龍艇排的隊形 ===== i 第幾台、n 幾台、t 秒 ➜ [x, y, 傾斜]（離主角左右、上下幾公尺）*/
  var FO = {
    v: function (i, n, t, w) { var k = i - (n - 1) / 2; return [k * w * .33, 5.7 - Math.abs(k) * 1.15 + Math.sin(t * 1.6 + i) * .25, -k * .12]; },
    ring: function (i, n, t, w) { var a = i / n * TAU + t * .75; return [Math.cos(a) * w * .74, 4.5 + Math.sin(a) * 2.4, -Math.cos(a) * .3]; },
    wave: function (i, n, t, w) { var x = lerp(-1, 1, i / (n - 1)); return [x * w * .92, 4.6 + Math.sin(t * 1.5 + i * 1.15) * 1.35, Math.cos(t * 1.5 + i * 1.15) * .35]; },
    two: function (i, n, t, w) { var k = i % 2, m = Math.floor(i / 2), h = (n - 1) / 4; return [(m - h + (k ? .5 : 0)) * w * .62 + Math.sin(t * 1.1 + k * PI) * w * .16, k ? 6.0 : 3.2, Math.cos(t * 1.1 + k * PI) * (k ? .3 : -.3)]; }
  };

  M.lock = {
    n: '鎖定連射', back: 1, nd: 1,
    go: function (g, z) {
      var p = g.p, h = g.hero, e = g.e, por = e.W < e.H, S = z.sp = new Ship(g), LK = z.lk = new Locks(g), AR = z.ar = new Arrows(g), DR = z.dn = new Drones(g), db = z.db = null, gb = z.gb = new N.Debris(g, 60, 'gear'), AC = z.ac = new Archer(h), bm = z.bm = new W.Beam(g, VI, '#ffffff'), t = 0, ev = 0, wv = 0, cnt = 0, lt = 0, first = 1, rec = 0, wr = 0, u = 0, ln = 0, HM = { x: X1, y: Y1 + 3.4, z: -41, yw: .16, pt: .04, rl: 0 }, HF = { y: Y1 + 19.5, z: -64 }, CM = { x: X1 - .8, y: Y1 + .5, z: 7.2, lx: X1, ly: Y1 + 3.6, lz: -12, f: 58 }, C1 = {}, WH = e.W * 1e4 + e.H, qi = [], sq = [], done = 0, hy = 0; z.C1 = C1; c1();
      z.nov = 1; S.on = function (q) { DR.mk(q); db = z.db = plates(g, 70, q, S.sn); }; if (S.ok) S.on(S.p);   /* 第二次玩：戰艦已經下載好了 */ N.off(g); z.cz = -.05; z.v = 26; z.vt = 26; z.ctr = [(z.fx - .5) * 4.6656, (z.fy - .5) * 2 * .5]; p.x = X1; p.y = Y1 - 4; p.z = 0; p.on = 0; p.look = PI; h.yaw = PI; h.air = 1; h.big = 0; h.fly(W.bag('fw', (W.FWL || Object.keys(W.FW)), function (x) { return x !== g.wgk; })); g.wgk = h.fk; h.arm('bow'); z.ph = 'i'; g.wow('鎖定連射！');
      g.cam.fn = function (dt) { dt = dt || 0; z.kf *= Math.pow(.12, dt); var o = g.one && g.one.att && !por ? 2.5 : 0; /* 封面：主角站左邊，不被選人的卡片擋住 */ e.look([CM.x + o, CM.y, CM.z], [CM.lx + o, CM.ly, CM.lz], CM.f + z.kf * 9, 1); if (z.kf > .05) e.pp.rad = Math.max(e.pp.rad, z.kf * .05); };
      function cam(o, dt, r) { var k = kf(dt, r); ['x', 'y', 'z', 'lx', 'ly', 'lz', 'f'].forEach(function (n) { CM[n] += (o[n] - CM[n]) * k; }); }
      function c1() { por = e.W < e.H; var q = por ? { x: X1, y: Y1 + 2.7, z: 12.4, lx: X1, ly: Y1 + 3.3, lz: -12, f: 52 } : { x: X1, y: Y1 + 1.9, z: 8.9, lx: X1, ly: Y1 + 2.85, lz: -12, f: 50 }, k; for (k in q) C1[k] = q[k]; HM.z = por ? -57 : -41; HM.x = X1 - (por ? 1.2 : 0); HM.y = Y1 + (por ? 7.2 : 3.5); HF.z = HM.z - 23; HF.y = Y1 + (por ? 21 : 19.5); HM.yw = por ? .36 : .20; hy = por ? -1.7 : -.75; }
      function TY() { return por ? '20%' : '12%'; }
      function turn() { c1(); for (var k in C1) CM[k] = C1[k]; if (z.ph === 'q' && z.s && !z.s.done) lay(); }
      function lay() { g.hudNow(); var o = {}, k, kk = z.kf, eye = function () { g.cam.fn(0); N.camUp(g); }; z.kf = 0; for (k in C1) { o[k] = CM[k]; CM[k] = C1[k]; } eye(); if (g.bbFit) g.bbFit(); GD.relay(g, z.s, .17 * e.H / (2 * C1.z * Math.tan(C1.f * PI / 360))); for (k in o) CM[k] = o[k]; z.kf = kk; eye(); }
      function boom(v, s, c) { W.fx(e, 'star', { x: v.x, y: v.y, z: v.z + 1, s: s * 2.0, d: .42, rv: 1.1, a: 1.1, ro: 12, dt: 1, c: c || '#ffd257' }); e.ring({ x: v.x, y: v.y, z: v.z + 1 }, s * 1.5, { c: c || '#ffd257', m: .5, a: .3 }); e.sparks({ x: v.x, y: v.y, z: v.z + 1 }, Math.round(12 + s * 2), 5 + s * 1.5, c || '#ffb24a', .10 * s); for (var i = 0; i < 8; i++) e.p(v.x + rnd(-.3, .3) * s, v.y + rnd(-.3, .3) * s, v.z + .5, rnd(-1, 1) * s, rnd(-.6, 1.2) * s, rnd(0, 1) * s, rnd(.35, .8), rnd(.3, .62) * s, lin(pick(['#ff9a3a', '#ffd98a', '#7a5aa8'])).multiplyScalar(1.1), i % 3 ? 4 : 2, -.4, 1.6); }
      var BW = function (o) { o = o || V(); return h.J.swL && h.st === 'ft' ? o.setFromMatrixPosition(h.J.swL.matrixWorld).addScaledVector(AC.w, .3) : o.set(p.x, p.y + 1.7, -.6); };
      var EB = add(g, { nb: 1, u: { c1: lin('#ffb93a'), c2: lin('#ffffff'), uK: 0 }, fd: 'uniform vec3 c1,c2;uniform float uK;', f: 'vec2 q=(vUv-.5)*2.;float r=length(q),a=atan(q.y,q.x);float n=texture2D(uN,vec2(a*.32+uTm*.16,r*.4-uTm*.6)).r;float s=max(0.,1.-abs(q.x*q.y)*38.)*pow(max(0.,1.-r),1.6);float g=exp(-r*r*mix(36.,15.,uK))*1.5+s*.9*uK+pow(max(0.,1.-r),2.)*pow(n,2.2)*1.3*uK;gl_FragColor=vec4(mix(c1,c2,exp(-r*r*40.))*g*(.25+.75*uK)*smoothstep(1.,.7,r),0.);' }, 14, new T.PlaneGeometry(2, 2)); EB.visible = false; g.dyn.add(EB); z.eb = EB;
      function eg(k) { EB.visible = k > .14; if (!EB.visible) return; BW(EB.position).addScaledVector(AC.w, .34); EB.quaternion.copy(e.cam[0].quaternion); EB.scale.setScalar(lerp(.20, .74, k) * (z.hold ? 1.5 : 1)); EB.material.uniforms.uK.value = k; }
      function shot(to, i, hit, o) { o = o || {}; var a = rnd(0, TAU), n = o.n || 6; a = (i + .5) / n * PI; AR.go({ dl: i * (o.gp === undefined ? .055 : o.gp), d: (o.d || .52) + rnd(0, .06), from: BW, sp: V(Math.cos(a) * (o.wd || 6.5), 1.5 + Math.sin(a) * (o.ht || 4.6), rnd(-4, -1)), up: o.up || 0, to: to, hit: hit, w: o.w || 1, co: o.co || 0, st: function (q) { AC.re = 1; e.sparks(q.a, 5, 6, '#ffe08a', .16); } }); }

      /* ② 小龍艇：從戰艦兩邊飛出來，排好隊形；鎖定 ➜ 光箭 */
      function wave() {
        var n = wv ? 6 : 5, k = W.fixed.lkf || W.bag('lkf', Object.keys(FO)), F = FO[k], w = por ? 5.2 : 8.4, zz = por ? -13 : -11.5, i; wv++; cnt = 0; ln = n; lt = 0; z.ft = 0; z.wt = 0; z.ph = 'f'; S.jt = .9; S.ct = 1.1; g.after(.7, function () { if (g.sky === z && z.ph === 'f') { S.jt = .30; S.ct = .5; } });
        for (i = 0; i < n; i++) (function (i) {
          var s = i % 2 ? 1 : -1, a = S.ok ? S.at(s > 0 ? 'gl' : 'gr') : V(X1, Y1 + 5, -40), sx = rnd(9, 13) * s, t0 = -i * .10; DR.add({
            i: i, x: a.x, y: a.y, z: a.z, s: .2, fn: function (o, dt) {
              var f, u, k; if (o.t + t0 < 0) { o.s = .001; return; } f = F(o.i, n, z.wt, w); f[0] += X1; f[1] += Y1;
              if (o.st === 0) { u = clamp((o.t + t0) / 1.0, 0, 1); k = u * u * (3 - 2 * u); o.x = lerp(a.x, f[0], k) + Math.sin(u * PI) * sx * (por ? .5 : 1); o.y = lerp(a.y, f[1], k) + Math.sin(u * PI) * 2.6; o.z = lerp(a.z, zz, k); o.s = lerp(.30, .54, u); o.r = -Math.cos(u * PI) * .7 * s; o.ry = s * .5 * Math.sin(u * PI); if (u >= 1) o.st = 1; }
              else if (o.st === 1 || o.st === 2) { u = kf(dt, 6); o.x += (f[0] - o.x) * u; o.y += (f[1] - o.y) * u; o.z += (zz - o.z) * u; o.r += (f[2] - o.r) * u; o.ry += ((X1 - o.x) * -.05 - o.ry) * u; o.rx = .10 + Math.sin(o.t * 2 + o.ph) * .06; }
              else if (o.st === 3) { o.vz = (o.vz || 0) + 60 * dt; o.z += o.vz * dt; o.y += dt * (6 + o.vz * .22); o.x += (o.x < X1 ? -1 : 1) * dt * (4 + o.vz * .3); o.r += dt * 4; if (o.z > 9) o.off = 1; }
            }
          });
        })(i);
      }
      function live() { return DR.L.filter(function (o) { return o.st < 2 && !o.off; }); }
      function lock(o) { if (o.lk || o.st > 1) return; N.hintOff(g); o.lk = ++cnt; lt = 0; if (first) { first = 0; N.big(g, 'LOCK ON!', { c: 'gold', sec: .8, y: TY() }); } o.ring = LK.add({ d: .20, at: function (v) { v.set(o.x, o.y, o.z); return 1.75; } }); W.fx(e, 'star', { x: o.x, y: o.y, z: o.z + 1, s: 2.8, d: .24, rv: 2, a: .7, ro: 10, c: '#7fe4ff' }); }
      function fire() {
        var L = DR.L.filter(function (o) { return o.lk && o.st < 2; }).sort(function (a, b) { return a.lk - b.lk; }), n = L.length, hs = 0; if (!n) return; cnt = 0; rec = .42; z.kf = Math.max(z.kf, .3);
        L.forEach(function (o, i) { o.st = 2; shot(function (v) { return v.set(o.x, o.y, o.z); }, i, function (v) { hs++; o.off = 1; o.ring.end = 1; boom(v, 2.1, i % 2 ? '#ffb24a' : '#c58aff'); gb.add(v.x, v.y, v.z, 3, 7, .13, { vz: 2 }); db.add(v.x, v.y, v.z, 4, 6, .20, { vz: 2 }); g.xcoin(v.x * .35 + X1 * .65, p.y + 2.2, 2); if (hs === n) { N.big(g, NUM[n - 1], { c: n >= 5 ? 'gold' : 'ice', sec: .7, y: TY() }); if (n >= 5) z.kf = .5; } }, { n: n, wd: 9.5, ht: 5.6, d: .48 }); });
      }
      /* 手指滑過去 ＝ 鎖定；放開 ＝ 發射 */
      function seg(px, py, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, k = l ? clamp(((px - a[0]) * dx + (py - a[1]) * dy) / l, 0, 1) : 0; return Math.hypot(px - a[0] - dx * k, py - a[1] - dy * k); }
      z.hand = function (ty, ev) {
        var c = [ev.clientX, ev.clientY], R = Math.max(40, Math.min(e.W, e.H) * .075), w, i, a; if (g._fh && ty === 'd' && z.ph === 'f') N.hintOff(g); if (ty === 'd') { z.fid = ev.pointerId; z.pp = c; } if (z.fid !== ev.pointerId) return;
        if (z.ph === 'f') { a = z.pp || c; live().forEach(function (o) { var s = e.scr(v1.set(o.x, o.y, o.z), 0); if ((o.st === 1 || o.t > .6) && seg(s.x, s.y, a, c) < R) lock(o); }); w = g.toW(c[0], c[1]); for (i = 0; i < 3; i++) e.p(w[0] + rnd(-.08, .08), w[1] + rnd(-.08, .08), .2, 0, 0, 0, rnd(.2, .45), rnd(.10, .30), lin(i ? '#7fe4ff' : '#ffffff').multiplyScalar(1.4), i ? 0 : 3, 0, 1); }
        z.pp = c; if (ty === 'u') { z.fid = undefined; if (z.ph === 'f') fire(); }
      };

      /* ③ 出題：一個字 ＝ 鎖住戰艦的一個地方 */
      function ask() {
        if (g._rb && g._rb.parentNode) g._rb.parentNode.removeChild(g._rb); g._rb = null; z.ph = 'q'; t = 0; u = 0; z.late = 0; z.vt = 7; z.fid = undefined; S.jt = .34; S.ct = .45; S.sw = .55; qi = []; sq = [];
        H.ask(g, z, { gd: 1, onFull: function () { z.ph = 'e'; t = 0; S.ct = .3; LK.L.forEach(function (o) { o.h = 1; }); }, after: function () { if (g.sky !== z) return; z.ph = 'x'; t = 0; ev = 0; done = 0; } });
        g.boss({ K: { n: '龍頭戰艦' } }, z.s.q.t.length); if (g.one && (g.one.att || g.one.dm)) g.bossOff(); g.words.slice(-z.s.gx.length).forEach(function (q, i) { q.gk = i; }); lay();
        var fin = z.q <= 1, n = z.s.q.t.length, A = (fin ? ['wl', 'wr', 't2', 't3', 't1', 'gl', 'gr', 'h1', 'h2'] : ['gl', 'gr', 't1', 't2', 'h1', 'h2', 't3']).filter(function (k) { return !S.gone[k]; }), i; for (i = 0; i < n - 1; i++) sq.push(A[i % A.length]); sq.push(fin ? 'core' : A[Math.min(n - 1, A.length - 1)] || 'h3'); z.sq = sq;
      }
      z.dash = function (x, y, f) {
        var s = z.s, i = qi.length, k = sq[Math.min(i, sq.length - 1)] || 'h3', dt = g.t - (z.tq || 0), pw = dt < 2.4 ? 1.12 : dt < 5 ? .92 : .72, o; z.tq = g.t; u = Math.max(0, u - .4); p.st = 'dash';
        o = LK.add({ d: .30, k: 0, pt: k, at: function (v, q) { var a = q.k, b = a * a * (3 - 2 * a); S.at(k, v); v.set(lerp(x, v.x, b), lerp(y, v.y, b), lerp(0, v.z, b)); return lerp(1.3, k === 'core' ? 5.2 : 4.6, b) * (S.off ? 0 : 1); }, ok: function () { S.at(k, v2); W.fx(e, 'star', { x: v2.x, y: v2.y, z: v2.z + 3, s: 6.5, d: .26, rv: 1.6, a: .65, ro: 12, c: '#ffe08a' }); } }); qi.push(o);
        for (i = 0; i < 6; i++) e.p(x + rnd(-.4, .4), y + rnd(-.4, .4), 0, rnd(-1, 1), rnd(0, 2), -14, .4, rnd(.2, .5), lin('#ffe08a').multiplyScalar(1.4), 3, 0, 1); if (s && s.i + (s.pend || 0) < s.q.t.length - 1) GD.tag(g, pw > 1 ? 'PERFECT!' : pw > .8 ? 'GREAT!' : 'GOOD!', pw > 1 ? 'gold' : 'ice'); if (g._gdt) g._gdt.style.top = por ? '34%' : '27%'; if (pw > 1) g.after(.3, function () { if (g.sky === z) g.xcoin(p.x, p.y + 2.4, 2); });
        g.after(.10, function () { if (p.st === 'dash') p.st = 'play'; f(); }); return true;
      };
      /* 想太久：戰艦射一次，主角自己翻身躲開；第三次才扣一格血 */
      function late() { z.late++; if (z.s && z.late >= 2) z.s.hint = 1; z.sh = { t: 0, s: pick([1, -1]) }; if (z.late >= 3 && !g.demoQ && !(g.one && (g.one.att || g.one.dm))) g.dmg(1); }
      /* 點錯：紫光打下來（接著掉進地宮）*/
      z.miss = function () { if (wr) return; wr = .001; S.jt = 1; S.ct = 2.2; };

      g.mode = function (dt) {
        var s = z.s, k, i, c = S.c, o, a, b; z.t += dt; t += dt; z.v += (z.vt - z.v) * kf(dt, 2.2); if (WH !== e.W * 1e4 + e.H) { WH = e.W * 1e4 + e.H; turn(); } SB.pic(g, z); H.amb(g, z, dt * .5); SB.wind(g, z, dt * (z.ph === 'q' ? .25 : 1)); if (db) db.up(dt); gb.up(dt); N.camUp(g);
        /* ① 從頭上飛過去 ➜ 轉過來 ➜ 大吼 */
        if (z.ph === 'i') {
          if (!S.ok) { t = Math.min(t, .55); } S.sw = 0;
          S.su.set(t < 2.6 ? .1 : .25, t < 2.6 ? -.62 : .45, .75); if (t < .55) { S.sn.value.copy(S.su); c.z = 60; c.y = Y1 + 15; c.x = X1 - 3; c.yw = PI; S.jt = .4; S.ff = 1.5; }
          else if (t < 2.35) { a = (t - .55) / 1.8; b = 1 - Math.pow(1 - a, 1.45); c.x = lerp(X1 - 3.5, X1 + 3, a); c.y = Y1 + lerp(14.6, 9.5, b); c.z = lerp(46, -64, b); c.yw = PI; c.pt = -.05; c.rl = Math.sin(a * PI) * -.10; if (ev < 1 && c.z < 14) { ev = 1; z.kf = .6; e.shake(.30); } }
          else { a = clamp((t - 2.35) / 1.55, 0, 1); b = a * a * (3 - 2 * a); c.x = lerp(X1 + 3, HM.x, b) + Math.sin(a * PI) * 13; c.y = lerp(Y1 + 9.5, HM.y, b) + Math.sin(a * PI) * 3; c.z = lerp(-64, HM.z, b) - Math.sin(a * PI) * 8; c.yw = lerp(PI, TAU + HM.yw, b); c.rl = Math.sin(a * PI) * .55; c.pt = lerp(-.05, HM.pt, b); S.ff = lerp(1.5, .8, a); S.sw = a > .98 ? .5 : 0; if (a >= 1 && ev < 2) { ev = 2; c.yw = HM.yw; S.jt = 1; S.ct = 1.7; e.shake(.24); z.kf = .8; N.big(g, 'BATTLESHIP!', { c: 'fire', sec: 1.0, y: TY() }); S.at('core', v2); e.ring({ x: v2.x, y: v2.y, z: v2.z + 2 }, 16, { c: VI, m: .7, a: .4 }); e.light({ x: v2.x, y: v2.y, z: v2.z + 6 }, VI, 90, 50, .7); } }
          if (t > 5.0 && ev === 2) { ev = 3; S.jt = .3; S.ct = .5; z.nw = g.one && g.one.dm ? 1 : 2; wave(); N.hint(g, 'lock', '手指滑過去，鎖定！', 1); }
          cam(t < 2.5 ? { x: X1 - .8, y: Y1 + .4, z: por ? 9.6 : 7.0, lx: X1, ly: Y1 + (t > .3 ? 6.2 : 3.6), lz: -12, f: por ? 62 : 58 } : C1, dt, t < 2.5 ? 3 : 2.6); h.fl = 0;
        } else cam(C1, dt, 3.6);
        if (z.ph !== 'i' && z.ph !== 'z') { a = z.ph === 'f' ? HF : HM; o = kf(dt, z.ph === 'q' ? 2.7 : 2.0); c.x += (HM.x - c.x) * o; c.y += (a.y - c.y) * o; c.z += (a.z - c.z) * o; c.yw += ((z.ph === 'f' ? Math.sin(z.t * .5) * .25 : HM.yw) - c.yw) * o; c.pt += (HM.pt - c.pt) * o; c.rl += ((S.gone.wl ? -.10 : 0) + (S.gone.wr ? .10 : 0) - c.rl) * o; S.sw += ((z.ph === 'q' ? .55 : 1) - S.sw) * o; }
        /* ② */
        if (z.ph === 'f') {
          z.ft += dt; z.wt += dt; lt += dt; o = DR.L.filter(function (q) { return q.lk && q.st < 2; }).length; a = live(); if (z.au && z.wt > 1.2 && (z.an = (z.an || 0) - dt) < 0) { z.an = .16; b = a.filter(function (q) { return !q.lk; })[0]; if (b) lock(b); }
          if (o && (o === a.length && lt > .32 || lt > 1.5 || z.wt > 6.2)) fire();
          if (z.wt > 6.4) a.forEach(function (q) { if (!q.lk && q.st === 1) q.st = 3; }); if (!DR.L.length && z.wt > 1 && (z.wq = (z.wq || 0) + dt) > .5) { z.wq = 0; if (--z.nw > 0 || g.one && g.one.att) wave(); else ask(); }
        }
        /* ③ */
        if (z.ph === 'q' && s && !s.done && !wr) { o = z.T || (z.late ? 14 : 12); if (!g.demoQ && !(g.lockT > 0) && p.st === 'play') u += dt / o; S.ct = .45 + 1.0 * u * u; S.jt = .34 + .5 * u * u; if (u >= 1) { u = 0; late(); } }
        if (z.sh) { o = z.sh; o.t += dt; S.at('core', v2); a = clamp(o.t / .12, 0, 1); bm.set(v2, v3.set(lerp(v2.x, p.x + o.s * 1.5, a), lerp(v2.y, p.y + 1.0, a), lerp(v2.z, 6, a)), 1.6 * (1 - ss(.30, .46, o.t)), 1 - ss(.30, .46, o.t)); z.rl2 = -o.s * TAU * eo(clamp(o.t / .55, 0, 1)); p.xo = -o.s * 1.3 * Math.sin(clamp(o.t / .6, 0, 1) * PI); if (o.t > .62) { z.sh = null; z.rl2 = 0; p.xo = 0; bm.set(v2, v2, 0, 0); S.ct = .45; } }
        /* 點錯 */
        if (wr) { wr += dt; S.at('core', v2); a = clamp((wr - .12) / .10, 0, 1); if (a > 0 && wr < .62) bm.set(v2, v3.set(lerp(v2.x, p.x, a), lerp(v2.y, p.y + 1, a), lerp(v2.z, 0, a)), 2.6, 1 - ss(.42, .60, wr)); else bm.set(v2, v2, 0, 0); if (wr > .22 && !z.wb) { z.wb = 1; W.fx(e, 'star', { x: p.x, y: p.y + 1, z: .4, s: 7, d: .5, rv: 1, a: 1, c: VI, ro: 12 }); e.shake(.22); e.sparks({ x: p.x, y: p.y + 1, z: .3 }, 24, 9, VI, .3); } }
        /* ④ FIRE! */
        if (z.ph === 'x') volley(dt); if (z.ph === 'z') last(dt);
        /* 主角（封面換人 ➜ 弓和翅膀要再拿一次）*/
        if (h.rig && (h.rig !== z.rg || h.wk !== 'bow')) { if (z.rg !== undefined || h.wk !== 'bow') { h.arm('bow'); h.fly(g.wgk); } z.rg = h.rig; }
        a = z.ph === 'f' && z.fid !== undefined ? clamp(((z.pp ? z.pp[0] : e.W / 2) / e.W - .5) * 2.4, -1.1, 1.1) : 0; k = z.ph === 'i' ? clamp(t / 1.2, 0, 1) : 1; p.x += (X1 + a + (p.xo || 0) - p.x) * kf(dt, p.xo ? 16 : 4); p.y = Y1 + lerp(-4, hy, eo(k)) + Math.sin(z.t * 1.7) * .10; p.z = 0; p.on = 0; p.vx = p.vy = 0; p.dir = 1; p.look = z.lk0 || PI; h.air = 1; h.fl *= Math.pow(.001, dt); z.ro = (z.ro || 0) + (-a * 14 - (z.ro || 0)) * kf(dt, 6); h.roll = z.ro + (z.rl2 || 0) * 57.3; h.pit = 0; if (p.sl > 0) p.sl -= dt;
        if (wr > .2 || z.win || z.ph === 'i' && t < 3.7) { h.swF = 0; h.fist = 0; h.wgF = 0; h.arrow = 0; EB.visible = false; h.set(wr > .2 ? 'hurt' : z.win ? 'win' : 'glide'); }
        else {
          o = z.fid !== undefined && z.ph === 'f' ? 1 : 0; b = z.ph === 'q' ? qi.length / Math.max(1, sq.length) : 0; AC.kt = z.hold ? 1 : rec > 0 ? 0 : z.ph === 'f' ? (o || cnt ? .50 + .5 * cnt / Math.max(1, ln) : .30) : z.ph === 'q' ? .32 + .68 * b : .3; rec -= dt; AC.up(dt); h.fi = AC; h.wsc = 1.28; h.swF = 1; h.fist = 1; h.wgF = 1; h.set('ft');
          v1.set(o ? (z.pp[0] / e.W - .5) * 1.1 : Math.sin(z.t * .7) * .06, .80, -1).normalize(); AC.w.lerp(v1, kf(dt, 9)).normalize();
          if (AC.k > .2) { BW(v2).addScaledVector(AC.w, .30); for (i = 0; i < 2; i++) if (Math.random() < AC.k * dt * 70) { a = rnd(0, TAU); k = rnd(.3, .9) * (.5 + AC.k * .6); e.p(v2.x + Math.cos(a) * k, v2.y + Math.sin(a) * k, v2.z, -Math.cos(a) * k * 3.4, -Math.sin(a) * k * 3.4, 0, .28, rnd(.08, .22), lin(i ? '#ffe08a' : '#b49cff').multiplyScalar(1.5), 0, 0, 0); } }
          eg(AC.k);
        }
        S.up(dt); DR.up(dt); LK.up(dt); AR.up(dt);
      };
      /* 光箭一枝一枝打在鎖住的地方 */
      function volley(dt) {
        var fin = z.q <= 1, n = qi.length;
        if (ev === 0) { ev = 1; z.hold = 1; z.vt = 26; N.big(g, 'FIRE!', { c: 'fire', sec: .8, y: TY() }); }
        if (z.hold && Math.random() < dt * 60) { a0(); }
        if (ev === 1 && t > .62) {
          ev = 2; z.hold = 0; rec = 1.2; z.kf = .9; e.shake(.20); qi.forEach(function (o, i) {
            var k = o.pt; [0, 1].forEach(function (j) { shot(function (v) { return S.at(k, v); }, i, j ? null : function (v) { hit(o, k, i, v, fin); }, { n: n, wd: j ? 11 : 7, ht: j ? 9 : 6, d: .62, gp: .15, w: j ? .8 : 1.25, co: j, up: 2 }); });
          });
        }
        if (ev === 2 && done >= n) { ev = 3; t = 0; }
        if (ev === 3 && t > .65) { if (fin) { z.ph = 'z'; t = 0; ev = 0; } else { ev = 9; z.q--; g.bossOff(); S.jt = 1; S.ct = 1.5; e.shake(.18); N.big(g, 'LOOK OUT!', { c: 'fire', sec: .8, y: TY() }); z.nw = 1; g.after(.55, function () { if (g.sky === z) wave(); }); } }
      }
      function a0() { var a = rnd(0, TAU), r = rnd(.8, 1.8), b = BW(v2); e.p(b.x + Math.cos(a) * r, b.y + Math.sin(a) * r, b.z, -Math.cos(a) * r * 3, -Math.sin(a) * r * 3, 0, .32, rnd(.12, .34), lin(pick(['#ffd257', '#7fe4ff'])).multiplyScalar(1.5), 0, 0, 0); }
      function hit(o, k, i, v, fin) { done++; o.end = 1; g.bossUp(i + 1); S.hk = Math.min(1.6, S.hk + .8); boom(v, k === 'core' ? 9 : 5.4, k === 'core' ? '#d9a2ff' : '#ffb24a'); e.shake(.10); gb.add(v.x, v.y, v.z, 4, 11, .42, { vz: 5, w: 3 }); db.add(v.x, v.y, v.z, 9, 10, .62, { vz: 5, w: 3 }); if (S.b[k]) { if (k !== 'core') S.lose(k); } else S.sm.push(AT[k]); g.xcoin(p.x + rnd(-1, 1), p.y + 2.2, 2); if (k === 'core') { S.ct = 2.6; S.jt = 1; } }
      /* 最後：一串爆炸 ➜ 往下沉 ➜ 整艘炸開 */
      function last(dt) {
        var c = S.c, a, i, L; if (ev < 2) { a = clamp(t / 1.9, 0, 1); c.rl += dt * .16; c.pt += dt * .06; c.y -= dt * 2.2 * a; c.yw += dt * .10; S.ct = 2 + Math.sin(t * 9) * .4; S.jt = 1; S.hk = Math.max(S.hk, .5); if ((z.zp = (z.zp || 0) - dt) < 0) { z.zp = lerp(.24, .09, a); v2.set(rnd(-2, 2), rnd(-1, 2.4), rnd(-9, 6)).applyMatrix4(S.b.body.matrixWorld); boom(v2, rnd(3, 5.4), pick(['#ffb24a', '#c58aff', '#ff8a4a'])); if (Math.random() < .5) { L = ['t1', 't2', 't3', 'gl', 'gr', 'wl', 'wr'].filter(function (k) { return !S.gone[k]; }); if (L.length) S.lose(pick(L), 1.3); } } }
        if (ev === 0 && t > .2) { ev = 1; g.bossOff(); }
        if (ev === 1 && t > 2.0) {
          ev = 2; z.t2 = t; S.at('h1', v2); v2.x = c.x; S.off = 1; S.G.visible = false; g.stop = .08; g.ts = .35; g.tw(g, 'ts', 1, .6); e.shake(.34); z.kf = 1; W.fx(e, 'star', { x: c.x, y: c.y + 2, z: c.z + 6, s: 58, d: .85, rv: .6, a: .85, ro: 12, c: '#ffd98a' }); W.fx(e, 'clock', { x: c.x, y: c.y + 2, z: c.z + 5, s: 34, d: 1.1, rv: 4, a: .55, ro: 9 }); [18, 30, 44].forEach(function (r, i) { g.after(i * .12, function () { if (g.sky === z) e.ring({ x: c.x, y: c.y + 2, z: c.z + 4 }, r, { c: i % 2 ? VI : '#ffd257', m: .9, a: .5 }); }); }); e.light({ x: c.x, y: c.y + 4, z: c.z + 14 }, '#ffd98a', 140, 70, 1); gb.add(c.x, c.y + 2, c.z + 4, 26, 26, .8, { vz: 12, w: 14, h: 6 }); db.add(c.x, c.y + 2, c.z + 4, 56, 25, 1.15, { vz: 13, w: 18, h: 7 }); for (i = 0; i < 10; i++) { v3.set(c.x + rnd(-16, 16), c.y + rnd(-4, 8), c.z + rnd(-4, 8)); boom(v3, rnd(5, 9), pick(['#ffb24a', '#c58aff'])); }
          N.big(g, 'SUPER!', { c: 'gold', sec: 1.2, y: por ? '32%' : '27%' }); g.xcoin(X1, p.y + 3, 22, 1); N.conf(g, X1, Y1 + 1, 40); g.nova.face('happy'); z.win = 1; z.lk0 = .30;
        }
        if (ev === 2 && t > z.t2 + 2.0) { ev = 3; g.skyOut(); }
      }
      z.st8 = function () { return { ph: z.ph, t: t, ev: ev, n: DR.L.length, lk: LK.L.length, ar: AR.L.length, cnt: cnt, ok: !!S.ok, sq: sq, u: u, c: S.c, gone: S.gone }; }; z.lkT = function (o) { lock(o); }; z.live = live; z.fire = fire;
    },
    out: function (g, z, dt, t, w) { var e = ss(.05, 1.15, t), p = g.p, h = g.hero; h.swF = h.wgF = h.fist = h.arrow = 0; z.eb.visible = false; if (z.x0 === undefined) { z.x0 = p.x; z.y0 = p.y; } h.big = lerp(1, .22, e * e); p.x = lerp(z.x0, w[0], e); p.y = lerp(z.y0, w[1] - .3, e); p.look = PI; h.roll = 0; h.air = 1; h.set('glide'); z.v += dt * 60; SB.wind(g, z, dt); z.gb.up(dt); if (z.db) z.db.up(dt); z.lk.up(dt); z.ar.up(dt); },
    end: function (g, z) { z.sp.dead = 1; if (z.bm) { z.bm.set(v1, v1, 0, 0); g.e.S.remove(z.bm.o); } g.bossOff(); var h = g.hero; h.roll = 0; h.big = 0; h.fi = null; h.wsc = 0; h.swF = h.wgF = h.fist = h.pull = h.arrow = 0; if (h.st === 'ft') h.set('glide'); if (h.arm) h.arm(null); g.p.look = undefined; if (g._gdt && g._gdt.parentNode) g._gdt.parentNode.removeChild(g._gdt); }
  };

  /* ===== 接進遊戲 ===== 先下載戰艦和弓；沒下載好不進來 */
  var RDY = {}; function ALL() { return Object.keys(M); }
  var PR0 = P.skyPre; P.skyPre = function () { PR0.call(this); if (!this.sky && W.peek('sm', ALL()) === 'lock') ['ship', 'bow'].forEach(function (n) { W.prop(n, function () { RDY[n] = 1; }); }); };
  var OK0 = P.skyOK; P.skyOK = function () { return OK0.call(this) && (W.peek('sm', ALL()) !== 'lock' || !!(RDY.ship && RDY.bow)); };
  var TC0 = P.tch; P.tch = function (ty, ev) { var g = this, z = g.sky; if (z && z.M === 'lock' && z.hand && !z.lv) { z.hand(ty, ev); return true; } return TC0.call(g, ty, ev); };
  var BD0 = P.bad; P.bad = function (q) { var g = this, z = g.sky; if (z && z.M === 'lock' && z.ph === 'q' && z.miss && !g.demoQ) z.miss(); return BD0.call(g, q); };
})();
