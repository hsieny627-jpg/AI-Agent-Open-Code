/* world1/hero.js — 《World One》主角：真的 3D 會動的人（關節一節一節接起來；跑、跳、滑翔、瞬間斬、騎乘、勝利）＋光圍巾＋刀光
   模型 ＝ vs/a3/o/w1_hero.bin（零件表在計畫檔第四節）；檔案還沒來的時候先用方塊人代替。臉朝 +z；往右走 ＝ 轉 90 度。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, ss = W.ss, S = W.sh, D = Math.PI / 180;

  /* 調色盤材質：L ＝ [[u0,u1,'深','亮',金屬,粗糙,發光], …]；uv.y ＝ 暗角；rim ＝ 邊緣光 */
  W.pal = null;
  W.palMat = function (L, o) {
    o = o || {}; var n = 256, a = U.mk(n, 2), b = U.mk(n, 2), c = U.mk(n, 2), x = a.getContext('2d'), y = b.getContext('2d'), z = c.getContext('2d'); x.fillStyle = '#888'; x.fillRect(0, 0, n, 2); y.fillStyle = 'rgb(255,128,0)'; y.fillRect(0, 0, n, 2); z.fillStyle = '#000'; z.fillRect(0, 0, n, 2);
    L.forEach(function (q) { var p = Math.floor((q[0] - .012) * n), w = Math.ceil((q[1] + .012) * n) - p, g = x.createLinearGradient(q[0] * n, 0, q[1] * n, 0); g.addColorStop(0, q[2]); g.addColorStop(1, q[3]); x.fillStyle = g; x.fillRect(p, 0, w, 2); y.fillStyle = 'rgb(255,' + Math.round(q[5] * 255) + ',' + Math.round(q[4] * 255) + ')'; y.fillRect(p, 0, w, 2); if (q[6]) { z.fillStyle = g; z.fillRect(p, 0, w, 2); } });
    var tx = function (c, s) { var t = new T.CanvasTexture(c); t.magFilter = T.LinearFilter; t.minFilter = T.LinearFilter; t.generateMipmaps = false; if (s) t.colorSpace = T.SRGBColorSpace; return t; };
    var m = new T.MeshStandardMaterial({ map: tx(a, 1), roughnessMap: tx(b), metalnessMap: null, emissiveMap: tx(c, 1), emissive: new T.Color(1, 1, 1), emissiveIntensity: o.ei === undefined ? 2.2 : o.ei, roughness: 1, metalness: 1, envMapIntensity: o.env || 1.15 }); m.metalnessMap = m.roughnessMap;
    var u = m.userData.u = { uRm: { value: lin(o.rim || '#bfe6ff') }, uRk: { value: o.rk === undefined ? .9 : o.rk }, uHt: { value: 0 }, uHc: { value: lin('#ffffff') }, uDs: { value: 0 } }; m.userData.key = 'pal';
    m.onBeforeCompile = function (h) { for (var k in u) h.uniforms[k] = u[k]; h.vertexShader = 'varying float vAo;varying vec3 vPo;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo=uv.y;vPo=position;'); h.fragmentShader = 'uniform vec3 uRm,uHc;uniform float uRk,uHt,uDs;varying float vAo;varying vec3 vPo;\n' + h.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nfloat ao=mix(.34,1.,smoothstep(0.,1.,vAo));diffuseColor.rgb*=ao;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{float f=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),3.);totalEmissiveRadiance+=uRm*f*uRk*ao;totalEmissiveRadiance+=uHc*uHt*(.35+f*1.6);}'); if (!m.userData.nb) W.patch(h); };
    return m;
  };
  /* 主角的配色（男生藍、女生紅、金、黑…以後給學生選）*/
  W.SK = {
    a: { n: '蒼藍', main: ['#16305e', '#3f78e6'], sec: ['#0b0d18', '#262c42'], gold: '#ffc95a', lite: ['#cfd8ea', '#ffffff'], acc: ['#ff5a1f', '#ffa23c'], glow: ['#2bd2ff', '#b8f6ff'], sc: ['#ff4a1c', '#ffc23c'], fx: '#3fd8ff' },
    b: { n: '緋紅', main: ['#5a0f22', '#e63a4e'], sec: ['#100b12', '#34263a'], gold: '#ffd27a', lite: ['#e6dbe0', '#ffffff'], acc: ['#8a3cff', '#d08cff'], glow: ['#ffb52a', '#fff0b0'], sc: ['#7a2cff', '#ff7ae0'], fx: '#ffb83c' },
    c: { n: '翡翠', main: ['#0c3b34', '#25b487'], sec: ['#0a1012', '#24343a'], gold: '#ffe08a', lite: ['#dfeae4', '#ffffff'], acc: ['#ffb300', '#ffe25a'], glow: ['#5cffb0', '#e2ffe9'], sc: ['#ffd200', '#fff2a0'], fx: '#5cffb0' },
    d: { n: '暗影', main: ['#15131f', '#4a4666'], sec: ['#07070c', '#1c1a28'], gold: '#e9b8ff', lite: ['#a9a4c4', '#efeaff'], acc: ['#ff2d78', '#ff8ab4'], glow: ['#c05cff', '#f0d2ff'], sc: ['#ff2d78', '#c05cff'], fx: '#c86cff' }
  };
  W.skinMat = function (k) { var s = W.SK[k] || W.SK.a; return W.palMat([[.02, .42, s.main[0], s.main[1], .55, .34], [.46, .60, s.sec[0], s.sec[1], .60, .48], [.63, .67, s.gold, s.gold, .95, .24], [.70, .74, s.lite[0], s.lite[1], .35, .32], [.77, .87, s.acc[0], s.acc[1], .45, .36], [.90, .99, s.glow[0], s.glow[1], 0, .4, 1]], { rim: '#a9d8ff', rk: .55 }); };

  /* 跑步的一圈：[什麼時候, 大腿往前幾度, 膝蓋彎幾度, 腳踝] */
  var RUN = [[0, 34, 16, 6], [.10, 14, 36, 12], [.24, -14, 20, -4], [.37, -30, 14, -34], [.50, -20, 70, -28], [.64, 18, 112, -8], [.78, 56, 92, 4], [.90, 54, 42, 6]];
  function cyc(k, p) { p = ((p % 1) + 1) % 1; var n = RUN.length, i = 0; while (i < n - 1 && RUN[i + 1][0] <= p) i++; var a = RUN[i], b = RUN[(i + 1) % n], z = RUN[(i + n - 1) % n], c = RUN[(i + 2) % n], t0 = a[0], t1 = i === n - 1 ? 1 : b[0], h = t1 - t0, t = (p - t0) / h, tz = a[0] - z[0]; if (tz <= 0) tz += 1; var tc = c[0] - (b[0]); if (tc <= 0) tc += 1; var m0 = (b[k] - z[k]) / (h + tz) * h, m1 = (c[k] - a[k]) / (h + tc) * h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * b[k] + (t3 - t2) * m1; }
  var CH = ['hy', 'hx', 'hr', 'hz', 'tx', 'ty', 'tz', 'nx', 'ny', 'aLx', 'aLz', 'aLy', 'eL', 'aRx', 'aRz', 'aRy', 'eR', 'lLx', 'lLz', 'kL', 'fL', 'lRx', 'lRz', 'kR', 'fR', 'wg', 'wf', 'bl'];
  /* 每一種動作的樣子（度）；手腳：正 ＝ 往後、負 ＝ 往前；膝蓋正 ＝ 彎；手肘負 ＝ 彎 */
  var PO = {
    idle: function (t) { var b = Math.sin(t * 2.1); return { hy: -.015 + b * .008, tx: 2 + b * 1.2, nx: -2 - b, ny: Math.sin(t * .7) * 10, aLx: 4 + b * 2, aLz: 13, eL: -24, aRx: 2 - b * 2, aRz: -15, eR: -30, lLx: -7, lLz: 7, kL: 10, fL: -3, lRx: 5, lRz: -7, kR: 8, fR: -8, wg: .12, wf: b * 3 }; },
    run: function (t, h) { var p = h.ph, c = Math.cos(p * TAU), s = Math.sin(p * TAU), k = h.rk; return { hy: -.045 + .055 * Math.cos((p - .46) * 2 * TAU) * k, hx: 7 + 9 * k, hr: -9 * c, hz: 3 * s, tx: 5 + 5 * k, ty: 17 * c, tz: -4 * s, nx: -9 - 6 * k, ny: -8 * c, aLx: (48 * c) - 6, aLz: 12, aLy: -10, eL: -92 + 22 * c, aRx: (-48 * c) - 6, aRz: -12, aRy: 10, eR: -92 - 22 * c, lLx: -cyc(1, p) * k, lLz: 2, kL: cyc(2, p) * lerp(.6, 1, k), fL: -cyc(3, p), lRx: -cyc(1, p + .5) * k, lRz: -2, kR: cyc(2, p + .5) * lerp(.6, 1, k), fR: -cyc(3, p + .5), wg: .06 + .10 * k, wf: 5 * s }; },
    jump: function (t, h) { return { hy: .02, hx: -4, tx: -4, nx: -10, ty: -12, aLx: 38, aLz: 26, eL: -36, aRx: -148, aRz: -16, eR: -22, lLx: -74, lLz: 4, kL: 92, fL: 22, lRx: 16, lRz: -4, kR: 24, fR: 38, wg: .55, wf: -14 }; },
    spin: function (t, h) { return { hy: 0, hx: 24, tx: 34, nx: 22, aLx: -52, aLz: 14, eL: -98, aRx: -52, aRz: -14, eR: -98, lLx: -108, lLz: 5, kL: 122, fL: 20, lRx: -96, lRz: -5, kR: 116, fR: 20, wg: 0, wf: 0 }; },
    fall: function (t) { var s = Math.sin(t * 13) * 4; return { hy: 0, hx: 7, tx: 7, nx: -4, aLx: -20 + s, aLz: 78, eL: -30, aRx: -20 - s, aRz: -78, eR: -30, lLx: -36, lLz: 8, kL: 52, fL: 26, lRx: 6, lRz: -8, kR: 36, fR: 34, wg: .7, wf: -8 + s }; },
    glide: function (t) { var s = Math.sin(t * 2.6); return { hy: 0, hx: 58 + s * 3, tx: 6, nx: -50, aLx: 12 + s * 3, aLz: 72 + s * 4, eL: -10, aRx: 12 - s * 3, aRz: -72 + s * 4, eR: -10, lLx: 10 + s * 4, lLz: 7, kL: 14, fL: 44, lRx: 15 - s * 4, lRz: -7, kR: 24, fR: 44, wg: 1, wf: s * 7 }; },
    dash: function (t) { return { hy: 0, hx: 72, tx: 4, nx: -56, ty: 24, aLx: 52, aLz: 24, eL: -18, aRx: 62, aRz: -42, eR: -16, lLx: 6, lLz: 5, kL: 10, fL: 48, lRx: 22, lRz: -5, kR: 40, fR: 48, wg: .85, wf: 24, bl: 1 }; },
    /* 斬：k ＝ 0 舉起 ➜ .35 揮到底 ➜ 1 收 */
    slash: function (t, h) { var k = h.sk, a = ss(0, .22, k), b = ss(.18, .46, k); return { hy: -.05 * b, hx: 6 + 16 * b, tx: -6 * a + 24 * b, ty: 50 * a - 108 * b, nx: -8, ny: -28 * a + 60 * b, aLx: 34 * b, aLz: 30, eL: -44, aRx: -156 * a + 118 * b, aRz: -30 * a - 22 * b, aRy: 36 * b, eR: -52 * a + 40 * b, lLx: -34, lLz: 8, kL: 44, fL: -6, lRx: 24, lRz: -8, kR: 20, fR: 26, wg: .5, wf: 10, bl: 1 }; },
    land: function (t, h) { return { hy: -.27, hx: 24, tx: 20, nx: -20, aLx: 34, aLz: 40, eL: -34, aRx: 30, aRz: -40, eR: -34, lLx: -74, lLz: 12, kL: 100, fL: -30, lRx: -46, lRz: -12, kR: 98, fR: -48, wg: .5, wf: 10 }; },
    ride: function (t, h) { var s = Math.sin(h.ph * TAU); return { hy: .03 * s, hx: 16 + 4 * s, tx: 16, nx: -22 - 3 * s, aLx: -58, aLz: 12, eL: -34, aRx: -62, aRz: -12, eR: -28, lLx: -62, lLz: 40, kL: 82, fL: 8, lRx: -62, lRz: -40, kR: 82, fR: 8, wg: .55, wf: 6 * s }; },
    win: function (t) { var b = Math.sin(t * 2.2); return { hy: -.01, hx: -4, tx: -9, ty: 12, nx: -14, ny: -10, aLx: 14, aLz: 34, eL: -84, aRx: -170, aRz: -12 + b * 2, eR: -8, lLx: -11, lLz: 13, kL: 8, fL: 2, lRx: 9, lRz: -13, kR: 5, fR: -8, wg: 1, wf: b * 6, bl: 1 }; },
    hurt: function () { return { hy: 0, hx: -22, tx: -14, nx: 22, aLx: -46, aLz: 48, eL: -38, aRx: -46, aRz: -48, eR: -38, lLx: -42, lLz: 8, kL: 40, fL: 10, lRx: -24, lRz: -8, kR: 52, fR: 10, wg: .3 }; }
  };

  /* 光圍巾：一節一節被風帶著跑（真的有慣性）*/
  function Scarf(e, c1, c2, n, sg, w) {
    var P = [], Q = [], i, g = new T.BufferGeometry(), ar = new T.BufferAttribute(new Float32Array(n * 6), 3).setUsage(T.DynamicDrawUsage), uv = [], I = [], m;
    for (i = 0; i < n; i++) { P.push(V()); Q.push(V()); uv.push(0, i / (n - 1), 1, i / (n - 1)); if (i < n - 1) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    g.setAttribute('position', ar); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(I);
    m = W.shm({ tr: 1, side: T.DoubleSide, dw: true, u: { c1: lin(c1), c2: lin(c2), uK: 1 }, v: 'wp=vec4(p,1.);', fd: 'uniform vec3 c1,c2;uniform float uK;', f: 'float y=vUv.y,x=abs(vUv.x-.5)*2.;float n=texture2D(uN,vec2(vUv.x*.6,y*.7-uTm*.5)).b;vec3 c=mix(c1,c2,smoothstep(.1,1.,y+(n-.5)*.5));c*=.55+.75*n+.25*(1.-x);c+=c2*smoothstep(.72,1.,x)*.55;float a=smoothstep(1.,.72,y+(n-.5)*.35);if(a<.04)discard;gl_FragColor=vec4(w1F(c*(uAm*.5+uSc*.75)+c*.30*uK,vD),a);' });
    var o = new T.Mesh(g, m), me = this; o.frustumCulled = false; o.renderOrder = 8; e.S.add(o); this.o = o; this.init = 0; this.w = w; this.m = m;
    this.up = function (a, dt, vx, vy, cam, t, ph) { var k, i, st = 2; if (!me.init) { for (i = 0; i < n; i++) { P[i].copy(a); P[i].x -= i * sg * .5; Q[i].copy(P[i]); } me.init = 1; } dt = Math.min(dt, .034) / st; for (k = 0; k < st; k++) { P[0].copy(a); for (i = 1; i < n; i++) { var p = P[i], q = Q[i], x = p.x, y = p.y, z = p.z, f = i / n, wx = -vx * .55 - 1.2, gu = Math.sin(t * 7 + i * .9 + ph) * 5.5 * f, dr = Math.pow(.04, dt); p.x += (p.x - q.x) * dr + (wx * 9 + gu * .4) * dt * dt * 6; p.y += (p.y - q.y) * dr + (-5.5 - vy * .8 + gu * 2.4) * dt * dt * 6; p.z += (p.z - q.z) * dr + Math.sin(t * 5 + i * .7 + ph * 2) * 5 * f * dt * dt * 6; q.set(x, y, z); } for (var r = 0; r < 3; r++) for (i = 1; i < n; i++) { var u = P[i - 1], v = P[i], dx = v.x - u.x, dy = v.y - u.y, dz = v.z - u.z, l = Math.sqrt(dx * dx + dy * dy + dz * dz) || .001, d = (l - sg) / l; if (i === 1) { v.x -= dx * d; v.y -= dy * d; v.z -= dz * d; } else { d *= .5; v.x -= dx * d; v.y -= dy * d; v.z -= dz * d; u.x += dx * d; u.y += dy * d; u.z += dz * d; } } } var A = ar.array, tg = V(), sd = V(), vw = V(); for (i = 0; i < n; i++) { tg.subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]); vw.subVectors(cam, P[i]); sd.crossVectors(tg, vw).normalize(); var ww = me.w * (.45 + .75 * Math.sin(Math.min(1, i / (n - 1) * 1.15) * 2.4)) * (1 + .12 * Math.sin(t * 6 + i)); A[i * 6] = P[i].x + sd.x * ww; A[i * 6 + 1] = P[i].y + sd.y * ww; A[i * 6 + 2] = P[i].z + sd.z * ww; A[i * 6 + 3] = P[i].x - sd.x * ww; A[i * 6 + 4] = P[i].y - sd.y * ww; A[i * 6 + 5] = P[i].z - sd.z * ww; } ar.needsUpdate = true; };
    this.jump = function (dx, dy) { for (var i = 0; i < n; i++) { P[i].x += dx; P[i].y += dy; Q[i].x += dx; Q[i].y += dy; } };
  }
  W.Scarf = Scarf;
  /* 刀光：刀尖、刀根每一格留下來的帶子 */
  function Trail(e, c1, c2, n) {
    var g = new T.BufferGeometry(), ar = new T.BufferAttribute(new Float32Array(n * 6), 3).setUsage(T.DynamicDrawUsage), uv = [], I = [], i, H = [], m = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c1), c2: lin(c2), uA: 0 }, v: 'wp=vec4(p,1.);', fd: 'uniform vec3 c1,c2;uniform float uA;', f: 'float y=vUv.y,x=vUv.x;float n=texture2D(uN,vec2(x*.7,y*1.3-uTm*2.)).b;float a=pow(1.-y,1.5)*smoothstep(0.,.35,x)*(.35+n*1.2);vec3 c=mix(c1,c2,smoothstep(.55,1.,x));c=mix(c,vec3(1.),smoothstep(.86,1.,x)*(1.-y));gl_FragColor=vec4(c*a*uA*2.2,0.);' });
    for (i = 0; i < n; i++) { uv.push(0, i / (n - 1), 1, i / (n - 1)); if (i < n - 1) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } g.setAttribute('position', ar); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(I);
    var o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 36; e.S.add(o); this.m = m; this.o = o;
    this.up = function (a, b, on, dt) { var u = m.uniforms.uA; u.value += ((on ? 1 : 0) - u.value) * Math.min(1, dt * (on ? 30 : 7)); o.visible = u.value > .02; H.unshift([a.x, a.y, a.z, b.x, b.y, b.z]); if (H.length > n) H.length = n; if (!on && u.value < .02) H.length = 1; for (i = 0; i < n; i++) ar.array.set(H[Math.min(i, H.length - 1)], i * 6); ar.needsUpdate = true; };
  }
  W.Trail = Trail;
  /* 噴射火焰（往 -y 噴）*/
  W.flame = function (c, d) { var m = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c), c2: lin(d), uA: 1 }, vd: 'varying float vF;', v: 'wp=modelMatrix*vec4(p,1.);vec3 nn=normalize(mat3(modelMatrix)*normal);vF=abs(dot(nn,normalize(cameraPosition-wp.xyz)));', fd: 'uniform vec3 c1,c2;uniform float uA;varying float vF;', f: 'float y=vUv.y,n=texture2D(uN,vec2(vUv.x*2.,y*.7+uTm*2.6)).b*.6+texture2D(uN,vec2(vUv.x*4.+.3,y*1.3+uTm*4.4)).g*.4;float k=1.-y;float f=pow(vF,1.3);float a=smoothstep(1.,.1,k+(n-.5)*.55)*(f*1.5+.08);vec3 q=mix(c2,c1,smoothstep(.15,.7,f*(1.-k*.6)));q=mix(q,vec3(1.),smoothstep(.55,1.,f*(1.-k))*.9);gl_FragColor=vec4(q*a*uA*1.9,0.);' }), o = new T.Mesh(new T.CylinderGeometry(1, .16, 1, 16, 5, true).translate(0, -.5, 0), m); o.renderOrder = 34; o.frustumCulled = false; return o; };

  /* 方塊人（模型檔還沒來的時候用）*/
  function dummy(m) { var b = function (w, h, d, x, y, z, u) { var g = new T.BoxGeometry(w, h, d, 2, 2, 2).translate(x, y, z), q = g.attributes.uv, i; for (i = 0; i < q.count; i++) q.setXY(i, u, 1); return g; }, s = function (r, x, y, z, u) { var g = new T.SphereGeometry(r, 14, 10).translate(x, y, z), q = g.attributes.uv, i; for (i = 0; i < q.count; i++) q.setXY(i, u, 1); return g; }; return [b(.30, .18, .20, 0, 0, 0, .3), b(.40, .40, .26, 0, .18, 0, .3), s(.155, 0, .14, .01, .3), s(.155, 0, .14, .01, .3), b(.11, .27, .11, 0, -.13, 0, .5), b(.20, .16, .22, .05, .03, 0, .3), b(.13, .30, .14, 0, -.15, 0, .72), b(.15, .42, .17, 0, -.2, 0, .5), b(.17, .38, .19, 0, -.18, 0, .3), b(.17, .12, .32, 0, 0, .05, .72), b(.26, .24, .10, 0, 0, -.04, .5), b(.7, .09, .02, .38, 0, 0, .95), b(.045, .22, .045, 0, 0, 0, .65), b(.05, .92, .015, 0, .58, 0, .95)]; }

  /* ===== 主角 ===== */
  W.Hero = function (e, o) {
    o = o || {}; var h = this, sk = W.SK[o.skin] ? o.skin : 'a', K = W.SK[sk], m = W.skinMat(sk), g = function (p, x, y, z) { var q = new T.Group(); q.position.set(x, y, z); if (p) p.add(q); return q; };
    h.e = e; h.mat = m; h.K = K; h.root = g(null, 0, 0, 0); e.S.add(h.root); h.x = h.y = h.z = 0; h.yaw = 1.25; h.ph = 0; h.rk = 1; h.sk = 1; h.t = 0; h.st = 'idle'; h.w = { idle: 1 }; h.sq = 0; h.roll = 0; h.pit = 0;
    var J = h.J = {}; J.hip = g(h.root, 0, .9, 0); J.to = g(J.hip, 0, .12, 0); J.hd = g(J.to, 0, .42, 0); [['L', 1], ['R', -1]].forEach(function (s) { var d = s[1], k = s[0]; J['a' + k] = g(J.to, .235 * d, .355, -.01); J['s' + k] = g(J.to, .235 * d, .355, -.01); J['e' + k] = g(J['a' + k], 0, -.27, 0); J['h' + k] = g(J['e' + k], 0, -.27, .01); J['l' + k] = g(J.hip, .105 * d, -.04, 0); J['k' + k] = g(J['l' + k], 0, -.42, 0); J['f' + k] = g(J['k' + k], 0, -.38, 0); });
    J.bk = g(J.to, 0, .28, -.13); J.wL = []; J.wR = []; [1, -1].forEach(function (d) { for (var i = 0; i < 3; i++) (d > 0 ? J.wL : J.wR).push(g(J.bk, .07 * d, .085 - i * .035, -.065)); });
    J.sw = g(J.hR, 0, 0, 0); J.sw.rotation.x = 90 * D; J.nk = g(J.to, 0, .36, -.10); J.tip = g(J.sw, 0, 1.05, 0); J.bs = g(J.sw, 0, .16, 0);
    h.parts = []; var put = function (geo, j, mir) { var q = new T.Mesh(geo, h.mat); if (mir) q.scale.x = -1; q.castShadow = true; q.receiveShadow = false; q.frustumCulled = false; j.add(q); h.parts.push(q); return q; };
    h.dress = function (G) { h.parts.forEach(function (q) { q.parent.remove(q); }); h.parts = []; h.G = G; put(G[0], J.hip); put(G[1], J.to); h.hp = put(G[o.head === 'b' ? 3 : 2], J.hd); ['L', 'R'].forEach(function (k, i) { put(G[4], J['a' + k], i); put(G[5], J['s' + k], i); put(G[6], J['e' + k], i); put(G[7], J['l' + k], i); put(G[8], J['k' + k], i); put(G[9], J['f' + k], i); }); put(G[10], J.bk); J.wL.forEach(function (q) { put(G[11], q); }); J.wR.forEach(function (q) { put(G[11], q, 1); }); put(G[12], J.sw); h.blade = put(G[13], J.sw); h.blade.castShadow = false; h.blade.scale.y = .001; };
    h.dress(dummy()); E3.obj('w1_hero', function (G) { if (G.length >= 14) { h.dress(G); h.real = 1; } });
    h.s1 = new Scarf(e, K.sc[0], K.sc[1], 13, .115, .085); h.s2 = new Scarf(e, K.sc[0], K.sc[1], 11, .11, .065); h.tr = new Trail(e, K.fx, '#ffffff', 16); h.f1 = W.flame('#ffffff', K.fx); h.f2 = W.flame('#ffffff', K.fx); [h.f1, h.f2].forEach(function (f, i) { J.bk.add(f); f.position.set(i ? -.07 : .07, -.12, -.057); f.scale.set(.05, .01, .05); });
    h.fl = 0; h.pose = {}; CH.forEach(function (c) { h.pose[c] = 0; });
  };
  var HP = W.Hero.prototype;
  HP.set = function (s, imm) { this.st = s; if (imm) { this.w = {}; this.w[s] = 1; } };
  HP.at = function (j, out) { this.J[j].updateWorldMatrix(true, false); return (out || V()).setFromMatrixPosition(this.J[j].matrixWorld); };
  /* 每一格：x,y,z 位置；vx,vy 速度；dir 面向 */
  HP.up = function (dt, vx, vy) {
    var h = this, J = h.J, P = h.pose, k, s = 0, sp = h.st === 'dash' || h.st === 'slash' ? 26 : h.st === 'land' ? 20 : 11, w = h.w, c; h.t += dt; if (!(h.st in w)) w[h.st] = 0; for (k in w) { w[k] += ((k === h.st ? 1 : 0) - w[k]) * (1 - Math.exp(-dt * sp)); if (w[k] < .004 && k !== h.st) delete w[k]; else s += w[k]; }
    for (c = 0; c < CH.length; c++) P[CH[c]] = 0; for (k in w) { var q = PO[k](h.t, h), a = w[k] / s; for (c in q) P[c] += q[c] * a; }
    if (h.look) { P.ny += h.look; }
    h.root.position.set(h.x, h.y, h.z); h.root.rotation.set(0, h.yaw, 0, 'YXZ'); h.root.rotation.z = 0; var sq = h.sq; h.root.scale.set(1 + sq * .5, 1 - sq, 1 + sq * .5); if (h.big) h.root.scale.multiplyScalar(h.big);
    J.hip.position.y = .9 + P.hy; J.hip.rotation.set((P.hx + h.pit) * D, P.hr * D, (P.hz + h.roll) * D); J.to.rotation.set(P.tx * D, P.ty * D, P.tz * D); J.hd.rotation.set(P.nx * D, P.ny * D, 0);
    J.aL.rotation.set(P.aLx * D, P.aLy * D, P.aLz * D); J.aR.rotation.set(P.aRx * D, P.aRy * D, P.aRz * D); J.sL.rotation.set(P.aLx * .32 * D, P.aLy * .3 * D, P.aLz * .42 * D); J.sR.rotation.set(P.aRx * .32 * D, P.aRy * .3 * D, P.aRz * .42 * D); J.eL.rotation.x = P.eL * D; J.eR.rotation.x = P.eR * D; J.lL.rotation.set(P.lLx * D, 0, P.lLz * D); J.lR.rotation.set(P.lRx * D, 0, P.lRz * D); J.kL.rotation.x = P.kL * D; J.kR.rotation.x = P.kR * D; J.fL.rotation.x = P.fL * D; J.fR.rotation.x = P.fR * D;
    for (c = 0; c < 3; c++) { var sp2 = P.wg, up = lerp(-66 + c * 7, 30 - c * 27, sp2) + P.wf * (1 - c * .2), bk = lerp(66, 20 + c * 7, sp2), sc = lerp(.42, 1.55 - c * .25, sp2); J.wL[c].rotation.set(0, bk * D, up * D, 'YZX'); J.wR[c].rotation.set(0, -bk * D, -up * D, 'YZX'); J.wL[c].scale.set(sc, 1 + sp2 * .5, 1); J.wR[c].scale.copy(J.wL[c].scale); }
    h.blade.scale.y = Math.max(.001, P.bl); h.blade.visible = P.bl > .03; h.f1.scale.set(.055, .02 + h.fl * (.55 + .12 * Math.sin(h.t * 60)), .055); h.f2.scale.copy(h.f1.scale); h.f1.visible = h.f2.visible = h.fl > .02;
    h.root.updateMatrixWorld(true); var n = h.at('nk'), cam = h.e.cam[0].position; h.s1.up(n, dt, vx || 0, vy || 0, cam, h.t, 0); n.z += .05; h.s2.up(n, dt, vx || 0, vy || 0, cam, h.t, 2.1); h.tr.up(h.at('bs'), h.at('tip'), P.bl > .5 && (h.st === 'slash' || h.st === 'dash'), dt);
  };
  /* 換顏色、換頭盔 */
  HP.skin = function (k, head) { var h = this, K = W.SK[k] || W.SK.a, m = W.skinMat(k); h.K = K; h.mat = m; h.parts.forEach(function (q) { q.material = m; }); [h.s1, h.s2].forEach(function (s) { s.m.uniforms.c1.value.copy(lin(K.sc[0])); s.m.uniforms.c2.value.copy(lin(K.sc[1])); }); h.tr.m.uniforms.c1.value.copy(lin(K.fx)); [h.f1, h.f2].forEach(function (f) { f.material.uniforms.c2.value.copy(lin(K.fx)); }); if (head && h.G && h.hp) h.hp.geometry = h.G[head === 'b' ? 3 : 2]; };
  W.poses = PO;
})();
