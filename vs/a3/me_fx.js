/* vs/a3/me_fx.js — 「我就是主角」各種玩法共用的特效：光束、水晶、魔法陣、盾牌、箭。放在 me.js 後面、me_玩法.js 前面。
   🔒 全部細細的、小小的，不可以蓋住主角和對手；沒有滿版的顏色 */
(function (A3) {
  'use strict';
  var ME = A3.ME; if (!ME) return; var W = window.W1, T = window.THREE, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, eo = ME.eo, io = ME.io, lit = ME.lit, YV = V(0, 1, 0), t0 = V(), t1 = V();

  /* ===== 光束：一根光管，從 a 到 b（從哪一個鏡頭看都一樣）===== */
  var CG = null;
  ME.Beam = function (g, c1, c2) { var q = this, m = q.m = W.shm({ nb: 1, add: 1, tr: 1, side: T.FrontSide, u: { c1: lin(c1), c2: lin(c2 || '#ffffff'), uA: 0, uL: 1 }, vd: 'varying vec3 vN;', v: 'wp=modelMatrix*vec4(p,1.);vN=mat3(modelMatrix)*vec3(normal.x,0.,normal.z);', fd: 'uniform vec3 c1,c2;uniform float uA,uL;varying vec3 vN;', f: 'vec3 E=normalize(cameraPosition-vWp);float d=abs(dot(normalize(vN),E)),y=vUv.y*uL;float n=texture2D(uN,vec2(vUv.x*2.,y*.16-uTm*2.6)).r;float co=smoothstep(.74,.97,d),bo=smoothstep(.10,.85,d)*(.30+.85*n);float en=smoothstep(0.,.22,y)*smoothstep(0.,.18,uL-y);gl_FragColor=vec4((c1*bo+c2*co)*uA*en,0.);' }); q.o = new T.Mesh(CG || (CG = new T.CylinderGeometry(1, 1, 1, 20, 1, true)), m); q.o.frustumCulled = false; q.o.renderOrder = 36; q.o.visible = false; g.e.S.add(q.o); };
  ME.Beam.prototype.set = function (a, b, r, A) { var o = this.o, L; if (!(A > .01)) { o.visible = false; return; } t0.subVectors(b, a); L = t0.length() || .01; o.quaternion.setFromUnitVectors(YV, t0.multiplyScalar(1 / L)); o.position.addVectors(a, b).multiplyScalar(.5); o.scale.set(r, L, r); o.visible = true; this.m.uniforms.uA.value = A; this.m.uniforms.uL.value = L; };

  /* ===== 水晶（一面一面的，會折光）===== */
  var GO = {};
  function geo(k) { var q = GO[k]; if (q) return q; if (k === 'shard') { q = new T.OctahedronGeometry(1, 0); q.scale(.36, .36, 1); } else if (k === 'spike') { q = new T.ConeGeometry(.5, 1, 6, 1).toNonIndexed(); q.translate(0, .5, 0); q.computeVertexNormals(); } else { q = new T.IcosahedronGeometry(1, 0); } return GO[k] = q; }
  ME.crysM = function (c) { return W.shm({ nb: 1, side: T.FrontSide, u: { c1: lin(c), uA: 1 }, vd: 'varying vec3 vN;', v: 'wp=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);', fd: 'uniform vec3 c1;uniform float uA;varying vec3 vN;', f: 'vec3 N=normalize(vN),E=normalize(cameraPosition-vWp);float l=.5+.5*dot(N,normalize(vec3(.35,.8,.45))),fr=1.-abs(dot(N,E));float s=smoothstep(.80,1.,dot(reflect(-E,N),normalize(vec3(.3,.9,.4))));vec3 c=mix(c1*.28,mix(c1,vec3(1.),.45),l*l)+c1*fr*fr*.9+vec3(1.)*s*.8;gl_FragColor=vec4(c*uA,1.);' }); };
  ME.crys = function (g, k, c) { var m = new T.Mesh(geo(k), ME.crysM(c)); m.frustumCulled = false; g.e.S.add(m); return m; };
  ME.kill = function (g, m) { g.e.S.remove(m); if (m.material && m.material.dispose) m.material.dispose(); };

  /* 一樣東西從 a 飛到 b：h ＝ 拋多高、w ＝ 往旁邊繞多遠、sp ＝ 自己轉、tail ＝ 後面的光點 */
  ME.fly = function (g, m, a, b, t, o) { var e = g.e, la = a.clone(); o = o || {}; m.position.copy(a); g.anim(0, t, function (z) { var y = o.ez ? z * (.3 + .7 * z) : z; m.position.lerpVectors(a, b, y); if (o.h) m.position.y += o.h * 4 * z * (1 - z); if (o.w) m.position.x += o.w * 4 * z * (1 - z); t0.subVectors(m.position, la); if (t0.lengthSq() > 1e-6 && !o.ball) m.quaternion.setFromUnitVectors(t1.set(0, 0, 1), t0.normalize()); if (o.sp) m.rotateZ(o.sp * z); if (o.s) m.scale.setScalar(o.s * (o.g ? lerp(1, o.g, z) : 1)); la.copy(m.position); if (o.c && Math.random() < .85) e.p(m.position.x + rnd(-.06, .06), m.position.y + rnd(-.06, .06), m.position.z, 0, rnd(-.2, .3), 0, rnd(.25, .4), rnd(.08, .16) * (o.s ? clamp(o.s * 4, 1, 2.4) : 1), lit(o.c, 1.3), 0, 0, 1); }, function () { if (!o.keep) ME.kill(g, m); if (o.hit) o.hit(b); }); return m; };

  /* 碎掉：小水晶往外飛、掉下去 */
  ME.shatter = function (g, p, c, n, v) { var e = g.e, i, a; for (i = 0; i < n; i++) { a = rnd(0, TAU); e.p(p.x, p.y, p.z, Math.cos(a) * rnd(.6, 1) * v, rnd(-.2, 1) * v, Math.sin(a) * rnd(.3, .8) * v, rnd(.4, .8), rnd(.07, .17), i % 3 ? lit(c, 1.5) : lit('#ffffff', 1.5), 5, 7, 1.2); } };

  /* ===== 盾牌：打錯的時候，對手擋下來（灰白色，一下子就不見）===== */
  var SG = null;
  ME.block = function (g, f) { var o = f.fo, e = g.e, m, q; if (!o || !o.on || o.act) return; m = W.shm({ nb: 1, add: 1, tr: 1, side: T.DoubleSide, u: { uA: 0 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uA;', f: 'vec2 q=(vUv-.5)*2.;float r=length(q);if(r>1.)discard;vec2 h=q*4.6,s=vec2(1.,1.732);vec2 a=mod(h,s)-s*.5,b=mod(h-s*.5,s)-s*.5;vec2 z=abs(dot(a,a)<dot(b,b)?a:b);float t=max(dot(z,normalize(s)),z.x);float k=smoothstep(.40,.49,t)*.55+smoothstep(.80,.96,r)*smoothstep(1.,.97,r)*.9+.05;gl_FragColor=vec4(vec3(.78,.86,1.)*k*uA*smoothstep(1.,.5,r*.6),0.);' }); q = new T.Mesh(SG || (SG = new T.PlaneGeometry(2, 2)), m); q.position.copy(o.at(0, 1.2, .55)); q.frustumCulled = false; q.renderOrder = 33; e.S.add(q);  g.anim(0, .42, function (z) { q.scale.setScalar(.62 + .16 * eo(z * 3)); m.uniforms.uA.value = z < .15 ? z / .15 : 1 - (z - .15) / .85; }, function () { ME.kill(g, q); }); for (var i = 0; i < 7; i++) e.p(q.position.x + rnd(-.2, .2), q.position.y + rnd(-.2, .2), q.position.z, rnd(-2, 2), rnd(-1, 2), f.d * rnd(.5, 1.5), rnd(.2, .4), .07, lit('#dbe6ff', 1.2), 1, 8, 2); };

  /* ===== 直立的魔法陣（主角面前）===== n ＝ 哪一張圖 */
  ME.Ring = function (g, f, n, r) { var q = this; q.f = f; q.c = new ME.Circle(g, n); q.r = r || .6; q.k = 1; q.w = .95; q.rt = .16; q.u = 1.42; q.sp = 1; };
  ME.Ring.prototype.up = function (dt) { var q = this, o = q.c.o, p = q.f.at(q.rt, q.u, q.w); o.position.copy(p); o.rotation.z += dt * .8 * q.sp; o.scale.setScalar(q.r * q.k); q.c.up(dt); };

  /* 點錯：對手的盾牌擋下來 */
  var P0 = A3.P.pickC; A3.P.pickC = function (s, q) { var g = this, n = g.need(s), bad = g.mode.me && s.f && n && q && !q.dead && q.t !== n.t && g.phase === 'play', r = P0.apply(g, arguments); if (bad) { ME.block(g, s.f); if (g.mode.miss) g.mode.miss(g, s, q); } return r; };
})(A3);
