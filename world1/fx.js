/* world1/fx.js — 《World One》特效：老師給的六張圖（刀光、金色時鐘、星星爆炸、光柱、閃電、金羽毛）；圖 ＝ h/fx.webp（world1/tools/fx_atlas.py）
   W.fx(e, 種類, {x, y, z, s 大小（公尺）, d 幾秒, r 角度, rv 每秒轉多少, a 亮度, g0, g1 從多大變多大, fx ＝ -1 左右相反, sy 壓扁, lay 躺在地上}) */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, D = Math.PI / 180, K = { slash: 0, clock: 1, star: 2, pillar: 3, bolt: 4, feather: 5 }, TX = null, G = null, MX = 26;
  W.fxT = function () { if (TX) return TX; TX = new T.Texture(); TX.colorSpace = T.SRGBColorSpace; TX.generateMipmaps = true; TX.minFilter = T.LinearMipmapLinearFilter; var i = new Image(); i.onload = function () { TX.image = i; TX.needsUpdate = true; W.fxOK = 1; if (W.fxClock) W.fxClock(i); }; i.onerror = function () { E3.fail = (E3.fail || 0) + 1; }; i.src = W.HDIR + 'fx.webp'; return TX; };
  function make(e) {
    var u = { t: W.fxT(), uC: new T.Vector2(), uA: 0, uP: 9, uK: 0, uW: 0, uQ: new T.Vector4() }, m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: u, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec2 uC;uniform float uA,uP,uK,uW;uniform vec4 uQ;', f: 'vec2 q=clamp(vUv,.004,.996);vec3 c=texture2D(t,vec2((uC.x+q.x)/3.,(1.-uC.y+q.y)/2.)).rgb;float a=uA;' +
      'if(uK<.5){float d=q.x*.55+(1.-q.y)*.45;a*=smoothstep(uP,uP-.16,d)*smoothstep(uP-1.25,uP-.45,d);}else if(uK>2.5&&uK<3.5){float y=q.y;a*=smoothstep(uP,uP-.35,y);}' +
      'c=mix(c,c.bgr*vec3(1.08,.92,.62),uW);float lu=max(c.r,max(c.g,c.b));c=mix(c,uQ.rgb*lu*1.2+vec3(smoothstep(.55,1.,lu)*.6),uQ.a);c*=c*.35+.65;float l=clamp(max(c.r,max(c.g,c.b))*1.25,0.,1.)*min(a,1.);gl_FragColor=vec4(c*a*1.35,l*.80);' })); m.depthTest = false;
    if (!G) G = new T.PlaneGeometry(1, 1); var o = new T.Mesh(G, m); o.frustumCulled = false; o.visible = false; o.renderOrder = 38; e.S.add(o); return { o: o, m: m, t: 9, q: null };
  }
  W.fx = function (e, k, q) { var L = e.fxL = e.fxL || [], s = null, i, n = K[k]; for (i = 0; i < L.length; i++) if (!L[i].q) { s = L[i]; break; } if (!s) { if (L.length >= MX) { s = L[0]; L.push(L.shift()); } else { s = make(e); L.push(s); } } s.q = q; s.t = 0; s.k = n; s.m.depthTest = !!q.dt; s.m.uniforms.uC.value.set(n % 3, Math.floor(n / 3)); s.m.uniforms.uK.value = n; s.m.uniforms.uW.value = e.gfx && (n === 0 || n === 3 || n === 4) ? 1 : 0; var tq = q.c ? U.lin(q.c) : n === 1 || n === 5 ? null : e.tint; if (tq) s.m.uniforms.uQ.value.set(tq.r, tq.g, tq.b, n === 2 ? .7 : 1); else s.m.uniforms.uQ.value.w = 0; s.m.depthTest = !!q.dt; s.o.renderOrder = q.ro || 38; return s; };
  W.fxUp = function (e, dt) {
    var L = e.fxL, cam = e.cam && e.cam[0]; if (!L || !cam) return; L.forEach(function (s) {
      var q = s.q, o = s.o; if (!q) return; s.t += dt; var x = s.t / (q.d || .4); if (x >= 1 || q.off) { s.q = null; o.visible = false; return; } var g = U.lerp(q.g0 === undefined ? .55 : q.g0, q.g1 === undefined ? 1.1 : q.g1, 1 - Math.pow(1 - x, 2.6)), z = (q.s || 2) * g, r = (q.r || 0) + (q.rv || 0) * s.t; if (q.at) q.at(q);
      o.visible = true; o.position.set(q.x, q.y, q.z || 0); if (q.lay) o.rotation.set(-90 * D, 0, r); else { o.quaternion.copy(cam.quaternion); o.rotateZ(r * (q.fx || 1)); } o.scale.set(z * (q.fx || 1) * (q.sx || 1), z * (q.sy || 1), 1);
      s.m.uniforms.uA.value = (q.a || 1) * (q.hold ? Math.min(1, x / .12) * Math.min(1, (1 - x) / .25) : s.k === 0 ? 1 : Math.min(1, x / .06) * Math.pow(1 - x, 1.2)); s.m.uniforms.uP.value = s.k === 0 ? x * 2.1 : x < .35 ? x / .35 * 1.4 : 9; });
  };
  /* e.gfx ＝ 1：藍色的刀光、光柱、閃電換成金色（金髮少女）*/
  /* 四招的刀光：0 天頂劈 1 轉身踢 2 一閃 3 昇龍斬。x, y ＝ 刀光的中心，dir ＝ 面向哪邊 */
  W.fxSlash = function (e, n, x, y, dir, s) { var A = [[-1, 62, 1, 1], [-1, 30, 1, .62], [-1, 44, 1.25, .46], [1, 152, 1.1, 1]][n % 4], r = A[1] * D, f = A[0]; W.fx(e, 'slash', { x: x, y: y, z: .35, s: (s || 3.2) * A[2], d: .34, r: r * f, fx: f * dir, sy: A[3], g0: .86, g1: 1.12, a: 1.15 }); };
})();
