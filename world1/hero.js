/* world1/hero.js — 《World One》主角：真的 3D 會動的人（關節一節一節接起來；跑、跳、滑翔、瞬間斬、騎乘、勝利）＋光圍巾＋刀光
   主角的身體和動作在 rig.js，形狀和貼圖 ＝ world1/h/b24*（老師選的時光鍊金術士；做法在 world1/CLAUDE.md）。臉朝 +z。 */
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
  /* 刀光：刀尖、刀根每一格留下來的帶子；兩格中間再補 7 段圓滑的彎（出招很快也沒有折角）*/
  /* 光的混色：先把後面的畫面壓暗、再加上光的顏色 ➜ 天空很亮的時候，藍光還是藍的（不會變成一片白）*/
  W.pm = function (m) { m.blending = T.CustomBlending; m.blendSrc = T.OneFactor; m.blendDst = T.OneMinusSrcAlphaFactor; return m; };
  function Trail(e, c1, c2, n) {
    var SB = 7, N = (n - 1) * SB + 1, g = new T.BufferGeometry(), ar = new T.BufferAttribute(new Float32Array(N * 6), 3).setUsage(T.DynamicDrawUsage), uv = [], I = [], i, H = [], m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c1), c2: lin(c2), uA: 0, uE: 1 }, v: 'wp=vec4(p,1.);', fd: 'uniform vec3 c1,c2;uniform float uA,uE;', f: 'float y=min(1.,vUv.y/max(uE,.01)),x=vUv.x;float n=texture2D(uN,vec2(x*2.6,y*.35-uTm*.8)).b,n2=texture2D(uN,vec2(x*7.,y*.5-uTm*1.3)).g;float ed=smoothstep(.80,.985,x);float a=pow(1.-y,1.35)*(pow(x,3.2)*(.08+.95*n*n2*1.7)+ed*1.15);a*=smoothstep(0.,.12,1.-y-(1.-n)*.45*y);vec3 c=mix(c1,c2,smoothstep(.45,1.,x));c=mix(c,vec3(1.),ed*(1.-y)*.9);float al=clamp(a*1.25,0.,1.)*uA;gl_FragColor=vec4(mix(c1*c1,c,smoothstep(.0,.75,a))*al*1.45,al*.62);' }));
    for (i = 0; i < N; i++) { uv.push(0, i / (N - 1), 1, i / (N - 1)); if (i < N - 1) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } g.setAttribute('position', ar); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(I);
    var o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 36; e.S.add(o); this.m = m; this.o = o;
    this.cut = function () { H.length = 0; };
    this.up = function (a, b, on, dt) {
      var u = m.uniforms.uA, A = ar.array, L, k, q, t, c; u.value += ((on ? 1 : 0) - u.value) * Math.min(1, dt * (on ? 30 : 7)); o.visible = u.value > .02; H.unshift([a.x, a.y, a.z, b.x, b.y, b.z]); if (H.length > n) H.length = n; if (!on && u.value < .02) H.length = 1; if (!o.visible) return; L = H.length - 1; m.uniforms.uE.value = Math.max(.02, L / (n - 1));
      for (i = 0; i < N; i++) { k = Math.min(L, Math.floor(i / SB)); t = k >= L ? 0 : i / SB - k; var p0 = H[Math.max(0, k - 1)], p1 = H[k], p2 = H[Math.min(L, k + 1)], p3 = H[Math.min(L, k + 2)], t2 = t * t, t3 = t2 * t; for (c = 0; c < 6; c++) { q = .5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t3); A[i * 6 + c] = q; } } ar.needsUpdate = true; };
  }
  W.Trail = Trail;
  /* 噴射火焰（往 -y 噴）*/
  W.flame = function (c, d) { var m = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c), c2: lin(d), uA: 1 }, vd: 'varying float vF;', v: 'wp=modelMatrix*vec4(p,1.);vec3 nn=normalize(mat3(modelMatrix)*normal);vF=abs(dot(nn,normalize(cameraPosition-wp.xyz)));', fd: 'uniform vec3 c1,c2;uniform float uA;varying float vF;', f: 'float y=vUv.y,n=texture2D(uN,vec2(vUv.x*2.,y*.7+uTm*2.6)).b*.6+texture2D(uN,vec2(vUv.x*4.+.3,y*1.3+uTm*4.4)).g*.4;float k=1.-y;float f=pow(vF,1.3);float a=smoothstep(1.,.1,k+(n-.5)*.55)*(f*1.5+.08);vec3 q=mix(c2,c1,smoothstep(.15,.7,f*(1.-k*.6)));q=mix(q,vec3(1.),smoothstep(.55,1.,f*(1.-k))*.9);gl_FragColor=vec4(q*a*uA*1.9,0.);' }), o = new T.Mesh(new T.CylinderGeometry(1, .16, 1, 16, 5, true).translate(0, -.5, 0), m); o.renderOrder = 34; o.frustumCulled = false; return o; };

  /* ===== 老師選的主角：world1/h/<名字>.bin（8 塊零件）＋ .webp（貼圖）；用 world1/_hero_pic.py 做 ===== */
  /* 封面可以選的主角：[代號, 名字]（只有一位的時候不出現選單）*/
  W.HEROES = [['b24', '藍光巨劍'], ['b25', '金色光劍']];
  W.WHO = {
    b24: { n: '時光鍊金術士', male: 1, main: ['#14284f', '#3f6fd6'], sec: ['#0b0e1c', '#2a3350'], gold: '#ffcf73', lite: ['#c9d8f0', '#ffffff'], acc: ['#2a6bff', '#8fd8ff'], glow: ['#1fb4ff', '#d8fbff'], fx: '#46d2ff', f2: '#ffd27a', rim: '#8fd8ff' },
    b25: { n: '時光鍊金術士', sw: 'sw25', gl: 'astro', gfx: 1, main: ['#f4ead2', '#5f8fc4'], sec: ['#1c2740', '#3a4a6c'], gold: '#ffcf73', lite: ['#fff6e2', '#ffffff'], acc: ['#ffb43a', '#ffe9a6'], glow: ['#ffb52e', '#fff3c4'], fx: '#ffc64a', f2: '#8fe0ff', rim: '#ffe3a8' },
    /* 新主角（2027-01-02；總清單 1-10）：照老師的八方向圖做的，做法 ＝ world1/_hero8/；28～31 ＝ 同一個人換衣服和頭髮的顏色（等老師另外兩張圖）。現在只有預覽頁用得到，不在 W.HEROES 裡 */
    b26: { n: '藍騎士', en: 'Ice', zh: '冰', male: 1, main: ['#14284f', '#3f6fd6'], sec: ['#0b0e1c', '#2a3350'], gold: '#ffcf73', lite: ['#c9d8f0', '#ffffff'], acc: ['#2a6bff', '#8fd8ff'], glow: ['#1f9bff', '#dff3ff'], fx: '#3fb4ff', f2: '#ffd27a', rim: '#8fd8ff' },
    b27: { n: '白衣女戰士', en: 'Star', zh: '星星', sw: 'sw25_v', gl: 'astro', main: ['#f4ead2', '#5f8fc4'], sec: ['#1c2740', '#3a4a6c'], gold: '#ffcf73', lite: ['#fff6e2', '#ffffff'], acc: ['#b98cff', '#eadbff'], glow: ['#a06bff', '#f3eaff'], fx: '#c49bff', f2: '#8fe0ff', rim: '#e6d2ff' },
    b30: { n: '綠騎士', en: 'Wind', zh: '風', male: 1, sw: 'sw24_g', main: ['#0e5a3c', '#3fbf8a'], sec: ['#1a1410', '#4a3a2a'], gold: '#ffcf73', lite: ['#fff6e2', '#ffffff'], acc: ['#1fd68a', '#b8ffe0'], glow: ['#16d98a', '#dcffef'], fx: '#43f0a8', f2: '#ffe27a', rim: '#a8ffd8' },
    b28: { n: '紅騎士', en: 'Fire', zh: '火', male: 1, sw: 'sw24_r', main: ['#7a1226', '#d6404f'], sec: ['#120c10', '#3a2a30'], gold: '#ffcf73', lite: ['#e8ecf6', '#ffffff'], acc: ['#ff4a3a', '#ffb39a'], glow: ['#ff4a2e', '#ffe6d6'], fx: '#ff6a4a', f2: '#ffd27a', rim: '#ffb8a0' },
    b29: { n: '黑衣女戰士', en: 'Sun', zh: '太陽', sw: 'sw25_y', gl: 'astro', gfx: 1, main: ['#1c1a24', '#4a4658'], sec: ['#0d0b14', '#2a2638'], gold: '#ffcf73', lite: ['#fff0d8', '#ffffff'], acc: ['#ffb43a', '#ffe9a6'], glow: ['#ffb52e', '#fff3c4'], fx: '#ffc64a', f2: '#ff8a6a', rim: '#ffe3a8' },
    b31: { n: '紫衣女戰士', en: 'Moon', zh: '月亮', sw: 'sw25_p', gl: 'astro', main: ['#4a1f86', '#9a5cff'], sec: ['#120c1e', '#332a4a'], gold: '#ffcf73', lite: ['#f6e8ff', '#ffffff'], acc: ['#ff5ac8', '#ffd0f0'], glow: ['#ff4fc0', '#ffe6f8'], fx: '#ff7ad6', f2: '#c49bff', rim: '#ffc0ec' }
  };
  W.HDIR = '../../world1/h/';
  /* 光羽毛翅膀的材質：金色骨架照原圖，羽毛會發光、光會流動；sw ＝ 1 ➜ 藍光換成金光（棕髮主角） */
  W.wingMat = function (t, K) {
    var m = new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: new T.Color(1, 1, 1), emissiveIntensity: .35, roughness: .42, metalness: .35, envMapIntensity: 1, transparent: true, depthWrite: false, alphaTest: .02, side: T.DoubleSide }), u = m.userData.u = { uTm: S.uTm, uSw: { value: K.sw ? 1 : 0 }, uPw: { value: 1 } }; m.userData.key = 'wing';
    m.onBeforeCompile = function (h) { for (var k in u) h.uniforms[k] = u[k]; h.fragmentShader = 'uniform float uTm,uSw,uPw;float wB;\n' + h.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nwB=smoothstep(.0,.25,diffuseColor.b-diffuseColor.r);if(uSw>.5)diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.bgr*vec3(1.,.92,.8),wB);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance*=0.;{vec3 q=diffuseColor.rgb;float w=.5+.5*sin(vMapUv.x*70.+vMapUv.y*40.-uTm*5.);totalEmissiveRadiance+=q*mix(.10,(.42+.55*w*w)*uPw,wB);}'); W.patch(h); }; return m;
  };
  W.uvBox = function (g, r) { var a = g.attributes.uv, i; for (i = 0; i < a.count; i++) a.setXY(i, lerp(r[0], r[2], a.getX(i)), lerp(r[1], r[3], a.getY(i))); return g; };
  /* 翅膀：上翅、下翅（會彎的薄片）＋三個會轉的齒輪。原點 ＝ 背上那一個大齒輪的中心 */
  W.Wings = function (h, c, K) {
    var me = this, w = c.info.wing, m = W.wingMat(c.tex, K), P = .0018, mk = function (n, nx, ny) { var b = w[n].box, g = new T.PlaneGeometry(1, 1, nx, ny), p = g.attributes.position, i; W.uvBox(g, w[n].uv); for (i = 0; i < p.count; i++) { var x = -(lerp(b[0], b[2], p.getX(i) + .5) - 1520.5) * P, y = -(lerp(b[3], b[1], p.getY(i) + .5) - 328) * P; p.setXYZ(i, x, y, -.55 * x * x - .10 * Math.abs(y) * Math.max(0, x)); } g.computeVertexNormals(); return g; }, disc = function (n, z) { var b = w[n].box, r = (b[2] - b[0]) / 2 * P, g = W.uvBox(new T.PlaneGeometry(r * 2, r * 2), w[n].uv), o = new T.Mesh(g, m), x = -((b[0] + b[2]) / 2 - 1520.5) * P, y = -((b[1] + b[3]) / 2 - 328) * P; o.position.set(x, y, -.55 * x * x + z); o.renderOrder = 13; return o; };
    var U1 = mk('up', 9, 5), D1 = mk('dn', 6, 3); me.m = m; me.S = [1, -1].map(function (d) { var r = new T.Group(), u = new T.Group(), v = new T.Group(); r.position.set(.080 * d, .085, -.150); r.scale.x = d; h.rig.B.uchest.add(r); r.add(u, v); [[U1, u], [D1, v]].forEach(function (q) { var o = new T.Mesh(q[0], m); o.renderOrder = 12; o.frustumCulled = false; q[1].add(o); }); var a = disc('g0', -.03), b = disc('g1', -.016), b2 = disc('g1', .016), k = disc('g2', -.016); r.add(a); u.add(b, b2, k); return { r: r, u: u, v: v, g: [a, b, b2, k], d: d }; });
    /* o ＝ 張開多少（0 收 ➜ 1 滑翔）、f ＝ 拍 */
    me.up = function (dt, o, f, pw) { m.userData.u.uPw.value = pw + (1 - o) * 2.2; me.S.forEach(function (s) { s.r.visible = o > .03; if (!s.r.visible) return; var sc = lerp(.10, 1.62, o); s.g[0].scale.setScalar(Math.min(1, o * 1.6)); s.u.rotation.set(0, lerp(.62, .10, o) + f * .10, lerp(.10, -.12, o) + f * .34); s.v.rotation.set(0, lerp(.80, .22, o), lerp(-.18, .16, o) + f * .22); s.u.scale.setScalar(sc); s.v.scale.setScalar(sc); s.g[0].rotation.z -= dt * (1.2 + 6 * o); s.g[1].rotation.z += dt * (.9 + 5 * o); s.g[2].rotation.z = s.g[1].rotation.z; s.g[3].rotation.z -= dt * (1.4 + 7 * o); }); };
  };
  /* 齒輪的形狀（真的 3D）*/
  W.gearGeo = function (r, n, t, hole, u) { var s = new T.Shape(), i, a, q = TAU / n; for (i = 0; i < n; i++) { a = i * q; [[0, r * .84], [.12, r], [.40, r], [.52, r * .84]].forEach(function (p, j) { var x = Math.cos(a + p[0] * q) * p[1], y = Math.sin(a + p[0] * q) * p[1]; if (!i && !j) s.moveTo(x, y); else s.lineTo(x, y); }); } s.closePath(); if (hole) for (i = 0; i < 4; i++) { var h = new T.Path(), a0 = i * TAU / 4 + .22, a1 = (i + 1) * TAU / 4 - .22; h.absarc(0, 0, r * .64, a0, a1, false); h.absarc(0, 0, r * .30, a1, a0, true); h.closePath(); s.holes.push(h); } var g = new T.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelThickness: t * .22, bevelSize: r * .03, bevelSegments: 1, curveSegments: 5 }).translate(0, 0, -t / 2), b = g.attributes.uv; for (i = 0; i < b.count; i++) b.setXY(i, u === undefined ? .65 : u, .9); return g; };
  /* 把一塊形狀的貼圖座標換成衣服貼圖裡的某一塊（gold 金、band 金邊、medal 徽章、leather 皮）*/
  function uvIn(g, r, f) { var a = g.attributes.position, n = a.count, u = new Float32Array(n * 2), i; for (i = 0; i < n; i++) { var q = f(a.getX(i), a.getY(i), a.getZ(i)); u[i * 2] = lerp(r[0], r[2], clamp(q[0], .03, .97)); u[i * 2 + 1] = lerp(r[1], r[3], clamp(q[1], .03, .97)); } g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.setAttribute('aX', new T.BufferAttribute(new Uint8Array(n * 2), 2, true)); return g; }
  function ext(P, d, b) { var s = new T.Shape(); P.forEach(function (p, i) { if (!i) s.moveTo(p[0], p[1]); else if (p.length === 4) s.quadraticCurveTo(p[2], p[3], p[0], p[1]); else s.lineTo(p[0], p[1]); }); s.closePath(); return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b * .8, bevelSegments: 2, curveSegments: 7 }).translate(0, 0, -d / 2); }
  var goldUV = function (R) { return function (g) { return uvIn(g, R.gold, function (x, y, z) { return [.5 + x * 3, .5 + y * 2.2 + z * 6]; }); }; };
  /* 描線那一層不要「護手下面那一片平平的圓盤」：它只有一面，從劍尖那邊看會變成一塊黑色的圓 */
  function noCap(g) {
    var ix = g.index, p = g.attributes.position, I = [], i, j, k, a = V(), b = V(), c = V(), q; if (!ix) return g; if (g.w1nc) return g.w1nc;
    var n0 = g.drawRange.start, n1 = Math.min(ix.count, n0 + g.drawRange.count);   /* 一把劍分成好幾個零件的，每個零件只有自己那一段 */
    for (i = n0; i < n1; i += 3) { a.fromBufferAttribute(p, ix.getX(i)); b.fromBufferAttribute(p, ix.getX(i + 1)); c.fromBufferAttribute(p, ix.getX(i + 2)); k = Math.max(Math.hypot(a.x, a.z), Math.hypot(b.x, b.z), Math.hypot(c.x, c.z)); if (k > .085 && k < .13) { b.sub(a); c.sub(a); b.cross(c); if (b.length() > 5e-4 && b.y / b.length() < -.98) continue; } for (j = 0; j < 3; j++) I.push(ix.getX(i + j)); }
    q = g.w1nc = new T.BufferGeometry(); for (k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(I); return q;
  }
  /* 巨劍（老師給的圖做成立體的，手在原點，劍往 +y）：外圍一層藍光，中間的能量一直往劍尖流 */
  W.Sword = function (rig, p0, K0, o) {
    o = o || {}; var K = K0 || rig.K, p = p0 || rig.c.sw, g = new T.Group(), em = { value: 1.6 }, U = { c1: { value: lin(K.glow[0]) }, c2: { value: lin(K.glow[1]) }, uP: { value: 1 } }, tx = { c: p.t.c, m: p.t.m, n: W.flatN() }, y1 = p.h.tip[1], y0 = p.h.bs[1], PT = W.propParts(p), pt = {}, add = function (m, ro, F) { var r = null; PT.forEach(function (q) { var o = new T.Mesh(F ? F(q.g) : q.g, m), G = pt[q.k]; if (!G) { G = pt[q.k] = new T.Group(); G.position.set(q.p[0], q.p[1], q.p[2]); g.add(G); } o.position.set(-q.p[0], -q.p[1], -q.p[2]); o.frustumCulled = false; o.renderOrder = ro || 0; G.add(o); r = r || o; }); return r; };
    g.em = em; g.blade = add(W.toon(0, tx, K, { em: em, side: T.FrontSide }), 5); g.blade.castShadow = true; if (rig.h.e.q > 1) add(W.toon(0, tx, K, { ol: 1 }), 5, noCap);
    var fm = g.bm = W.shm({ add: 1, tr: 1, side: T.FrontSide, u: { t: p.t.m, c1: U.c1, c2: U.c2, uP: U.uP }, vd: 'varying float vY;', v: 'vY=p.y;wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec3 c1,c2;uniform float uP;varying float vY;', f: 'float e=texture2D(t,vUv).b;if(e<.03)discard;float n=texture2D(uN,vec2(vUv.x*1.3,vY*.55-uTm*.75)).b,k=smoothstep(.52,.86,n)+pow(.5+.5*sin(vY*5.-uTm*7.),9.)*.55;gl_FragColor=vec4(mix(c1,c2,k)*e*(k*1.1+max(0.,uP-1.)*.7),0.);' }); fm.polygonOffset = true; fm.polygonOffsetFactor = -1; fm.polygonOffsetUnits = -4; add(fm, 6);
    /* 劍身外圍的光：兩片交叉 */
    var L = y1 - y0, am = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: U, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1,c2;uniform float uP;', f: 'float x=abs(vUv.x-.5)*2.,y=vUv.y;float n=texture2D(uN,vec2(vUv.x*.8,y*.9-uTm*1.5)).b,n2=texture2D(uN,vec2(vUv.x*1.7+.4,y*1.6-uTm*2.4)).g;float a=pow(max(0.,1.-x),1.6)*(.18+n*n2*1.5)*smoothstep(0.,.10,y)*smoothstep(1.,.86,y);gl_FragColor=vec4(mix(c1,c2,a*.6)*a*uP*.62,0.);' });
    var aw = o.au === undefined ? 1 : o.au; if (aw) [0, 1].forEach(function (k) { var o = new T.Mesh(new T.PlaneGeometry((k ? .40 : .78) * aw, L * 1.16).translate(0, y0 + L * .53, 0), am); o.rotation.y = k * Math.PI / 2; o.frustumCulled = false; o.renderOrder = 35; g.add(o); });
    g.g1 = { rotation: { z: 0 } }; g.pt = pt; return g;
  };
  /* 漂浮的沙漏（平常跟在身邊；出招 ➜ 爆出藍光變成光劍）*/
  W.Glass = function (h) {
    var rig = h.rig, me = this, g = new T.Group(); me.g = g; W.prop(h.K.gl || 'glass', function (p) { var m = W.propMesh(h.e, p, W.PK.gold, { em: 1.15 }); me.m = m; g.add(m); }); h.e.S.add(g); me.p = V(); me.v = V(); me.k = 1; me.t = 0; me.on = 1;
    me.up = function (dt, on) { me.t += dt; var b = h.big || 1, s = Math.sin(h.yaw), c = Math.cos(h.yaw), q = V(h.x - s * .46 * b + c * .40 * b, h.y + (1.40 + .05 * Math.sin(me.t * 2.1)) * b, h.z - c * .46 * b - s * .40 * b + .10), hm = h.st === 'idle' && h.ts > .15 && (h.w.idle || 0) > .55; me.hd = (me.hd || 0) + ((hm ? 1 : 0) - (me.hd || 0)) * Math.min(1, dt * 5); if (me.hd > .02) { var hp = h.at('hR').lerp(V().setFromMatrixPosition(rig.B.mi1R.matrixWorld), .8); hp.y += (.255 + .012 * Math.sin(me.t * 2.1)) * b; q.lerp(hp, me.hd); } if (!me.i || me.p.distanceTo(q) > 3) { me.i = 1; me.p.copy(q); } me.p.lerp(q, 1 - Math.exp(-dt * (7 + 12 * me.hd))); var ox = me.p.x - h.x, fy = me.p.y - h.y; if (me.hd < .5 && Math.abs(ox) < .44 * b && fy > 1.02 * b && fy < 2.2 * b) me.p.z = Math.min(me.p.z, h.z - .40 * b); if (h.petOn && me.hd < .5) on = 0;   /* 夥伴跟在後面的時候，沙漏先收起來，不要擋住夥伴；站著不動 ➜ 拿在手上 */ me.k += ((on ? 1 : 0) - me.k) * Math.min(1, dt * (on ? 6 : 26)); g.visible = me.k > .03; g.position.copy(me.p); g.scale.setScalar(Math.max(.001, me.k) * b * (1.02 - .14 * me.hd)); g.rotation.set(.10 * Math.sin(me.t * 1.3), Math.sin(me.t * .8) * .55 + .1, .12 + .10 * Math.sin(me.t * 1.7)); if (me.m) { me.m.em.value = 1.05 + .3 * Math.sin(me.t * 2.6); if (me.m.pt.a) { me.m.pt.a.rotation.z = me.t * .9; me.m.pt.b.rotation.z = -me.t * .35; } } };
    me.kill = function () { h.e.S.remove(g); };
  };
  /* 殘影：衝過去的時候，後面留下 2 個發光的影子（同一個身體、凍住的骨頭）；4 個會多 11 萬個三角形，慢的平板會卡 */
  W.Ghost = function (h, K) {
    var me = this, c = h.rig.c, sk0 = h.rig.sk, NG = 2, i = 0, t0 = 0, L = []; me.L = L;
    for (var k = 0; k < NG; k++) (function () {
      var sk = new T.Skeleton(sk0.bones, sk0.boneInverses), m = W.shm({ add: 1, tr: 1, side: T.FrontSide, u: { c1: lin(K.fx), c2: lin(K.glow[1]), uA: 0 }, vd: 'varying vec3 vN;\n#include <common>\n#include <skinning_pars_vertex>\n', v: '\n#include <skinbase_vertex>\nvec3 objectNormal=normal;\n#include <skinnormal_vertex>\nvec3 transformed=p;\n#include <skinning_vertex>\nwp=modelMatrix*vec4(transformed,1.);vN=normalize(mat3(modelMatrix)*objectNormal);', fd: 'uniform vec3 c1,c2;uniform float uA;varying vec3 vN;', f: 'vec3 E=normalize(cameraPosition-vWp);float f=pow(1.-abs(dot(normalize(vN),E)),1.4);gl_FragColor=vec4((c1*(.16+f*.9)+c2*f*f*.7)*uA,0.);' }), M = [], a = { a: 0, sk: sk, m: m };
      sk.update = function () { }; ['cloth', 'skin', 'hair', 'face'].forEach(function (n) { var s = new T.SkinnedMesh(c.G[n], m); s.frustumCulled = false; s.visible = false; s.renderOrder = 11; h.e.S.add(s); s.bind(sk, new T.Matrix4()); M.push(s); }); a.M = M; L.push(a);
    })();
    me.snap = function (v) { var a = L[i = (i + 1) % (h.gN || NG)]; a.sk.boneMatrices.set(sk0.boneMatrices.subarray(0, Math.min(sk0.boneMatrices.length, a.sk.boneMatrices.length))); if (a.sk.boneTexture) a.sk.boneTexture.needsUpdate = true; a.a = v || 1; };
    me.up = function (dt, on) { t0 -= dt; if (on && t0 <= 0 && h.e.q > 1) { t0 = .065; me.snap(1); } L.forEach(function (a) { a.a = Math.max(0, a.a - dt * 3.4); var v = a.a > .02; a.m.uniforms.uA.value = a.a * a.a * .85; a.M.forEach(function (s) { s.visible = v; }); }); };
    me.kill = function () { L.forEach(function (a) { a.M.forEach(function (s) { h.e.S.remove(s); }); a.sk.dispose(); a.m.dispose(); }); };
  };
  /* 時鐘法陣：出招的時候，時鐘的刻度和齒輪繞著身體轉 */
  /* 時鐘的圖：先用自己畫的，老師的金色時鐘讀好了就換上去（亮的地方 ＝ 不透明）*/
  W.clockT = function () { if (W._ct) return W._ct; W._ct = clockTex(); W.fxT(); return W._ct; };
  W.fxClock = function (i) { var c = U.mk(512, 512), x = c.getContext('2d'), d, k; x.drawImage(i, i.width / 3, 0, i.width / 3, i.height / 2, 0, 0, 512, 512); d = x.getImageData(0, 0, 512, 512); for (k = 0; k < d.data.length; k += 4) { d.data[k + 3] = Math.min(255, Math.max(d.data[k], d.data[k + 1], d.data[k + 2]) * 1.15); d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; } x.putImageData(d, 0, 0); if (W._ct) { W._ct.image = c; W._ct.needsUpdate = true; } };
  function clockTex() { var c = U.mk(512, 512), x = c.getContext('2d'), i, a, RN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; x.translate(256, 256); x.strokeStyle = x.fillStyle = '#fff'; var ring = function (r, w) { x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); }; ring(248, 5); ring(236, 2); ring(178, 3); ring(170, 7); for (i = 0; i < 60; i++) { a = i / 60 * TAU; x.save(); x.rotate(a); x.fillRect(-1.5 - (i % 5 ? 0 : 1.5), -234, i % 5 ? 3 : 6, i % 5 ? 9 : 17); x.restore(); } x.font = '700 40px Georgia,serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (i = 0; i < 12; i++) { x.save(); x.rotate(i / 12 * TAU); x.fillText(RN[i], 0, -197); x.restore(); } for (i = 0; i < 24; i++) { x.save(); x.rotate(i / 24 * TAU); x.fillRect(-8, -168, 16, 14); x.restore(); } var t = new T.CanvasTexture(c); t.generateMipmaps = true; return t; }
  W.Clock = function (h, K) {
    var me = this, t = W.clockT(), g = new T.Group(), mk = function (c, c2) { return W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { t: t, c1: lin(c), c2: lin(c2), uA: 0 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec3 c1,c2;uniform float uA;', f: 'vec4 q=texture2D(t,vUv);float r=length(vUv-.5)*2.;float k=q.a;vec3 c=mix(c1,c2,smoothstep(.62,.98,r));float a=(k+.06*smoothstep(.62,.80,r)*step(r,.97))*uA;if(a<.01)discard;gl_FragColor=vec4(c*a*1.15,0.);' }); }; me.m = [mk(K.fx, K.glow[1]), mk(K.f2, '#ffe9b0')]; me.o = [new T.Mesh(new T.PlaneGeometry(2, 2), me.m[0]), new T.Mesh(new T.PlaneGeometry(1.35, 1.35), me.m[1])]; me.o.forEach(function (o, i) { o.renderOrder = 30 + i; o.frustumCulled = false; g.add(o); }); h.e.S.add(g); me.a = 0; me.g = g; me.t = 0; me.gs = []; var gu = goldUV(h.rig.c.hd.px), gm = W.toon(0, { c: h.rig.c.t.c, m: h.rig.c.t.m, n: h.rig.c.t.n }, K, { side: T.DoubleSide }), gg = [gu(W.gearGeo(.11, 12, .026, 1)), gu(W.gearGeo(.075, 10, .022, 1))]; for (var i = 0; i < 5; i++) { var o = new T.Mesh(gg[i % 2], gm); o.frustumCulled = false; h.e.S.add(o); me.gs.push(o); }
    me.up = function (dt, on, x, y, z, s) { me.a += ((on ? 1 : 0) - me.a) * Math.min(1, dt * (on ? 16 : 4.5)); var v = me.a > .02, a = me.a; g.visible = v; me.gs.forEach(function (o) { o.visible = v; }); if (!v) return; me.t += dt * (1 + a * 3); g.position.set(x, y, z); var k = (.55 + .45 * a) * s; me.o[0].position.y = -1.0 * s + .03; me.o[0].rotation.set(-90 * D, 0, me.t * 1.6, 'XYZ'); me.o[0].scale.setScalar(k * 1.25); me.o[1].position.z = -.45; me.o[1].rotation.set(-.12, .30, -me.t * 2.6, 'XYZ'); me.o[1].scale.setScalar(k * 1.35); me.m[0].uniforms.uA.value = a * .75; me.m[1].uniforms.uA.value = a * .42; me.gs.forEach(function (o, i) { var q = me.t * 2.3 + i / 5 * TAU, r = k * (1.02 + .1 * Math.sin(i * 2.1)); o.position.set(x + Math.cos(q) * r, y - Math.sin(q) * r * .36 + Math.sin(me.t * 3 + i) * .06, z + Math.sin(q) * r * .9); o.rotation.set(me.t * 1.3 + i, me.t * 2.2 + i * 2, 0); o.scale.setScalar(a * s); }); };
    me.kill = function () { h.e.S.remove(g); me.gs.forEach(function (o) { h.e.S.remove(o); }); };
  };
  /* ===== 主角 ===== st：idle run jump spin fall glide dash slash land ride win hurt；ph 跑步的一圈、sk 揮劍揮到哪裡 0～1、cn 第幾招 */
  var BL = { idle: 0, run: 0, jump: 0, spin: 0, fall: 0, glide: 0, dash: 1, slash: 1, shoot: 1, land: 0, ride: 0, bike: 0, drive: 0, surf: 0, hang: 0, swim: 0, win: 1, hurt: 0, ft: 0 }, NG = { ride: 1, bike: 1, drive: 1, surf: 1, hang: 1, swim: 1, ft: 1 }, SPD = { dash: 30, slash: 34, shoot: 40, land: 24, spin: 22, hurt: 26, ft: 60 };
  W.Hero = function (e, o) {
    o = o || {}; var h = this; h.e = e; h.root = new T.Group(); e.S.add(h.root); h.x = h.y = h.z = 0; h.yaw = 1.25; h.ph = 0; h.rk = 1; h.sk = 1; h.cn = 0; h.t = 0; h.ts = 0; h.st = 'idle'; h.w = { idle: 1 }; h.tw = {}; h.sq = 0; h.roll = 0; h.pit = 0; h.look = 0; h.fl = 0; h.gr = 0; h.J = {}; h.fx = {}; h.bl = 0;
    h.who = W.WHO[o.who] ? o.who : 'b24'; h.K = W.WHO[h.who]; h.root.visible = false; h.tr = new Trail(e, h.K.fx, '#ffffff', 18); h.wear(h.who);
  };
  var HP = W.Hero.prototype;
  HP.wear = function (who) {
    var h = this, K = W.WHO[who]; h.who = who; h.K = K; h.e.gfx = K.gfx || 0; W.rigLoad(K.f || who, function (c) {
      if (h.who !== who) return; if (h.rig) { h.rig.kill(); h.ck.kill(); h.gls.kill(); h.gho.kill(); }
      h.rig = new W.Rig(h, c, K); h.wings = new W.Wings(h, { tex: c.t.w, info: { wing: c.hd.wing } }, K); h.wg0 = h.wings; h.ck = new W.Clock(h, K); h.swd = h.sw0 = W.Sword(h.rig); h.gls = new W.Glass(h); h.gho = new W.Ghost(h, K); h.swOn = -1; h.cW = lin('#ffffff'); h.cB = lin(K.glow[0]).multiplyScalar(1.5); h.tr.m.uniforms.c1.value.copy(lin(K.fx)); h.root.visible = true; h.real = 1; if (h.wk && h.arm) h.arm(h.wk); if (h.fk && h.fly) h.fly(h.fk); if (h.onReal) h.onReal();
    });
  };
  HP.set = function (s, imm) { if (s !== this.st || imm) this.ts = 0; this.st = s; if (imm) { this.w = {}; this.w[s] = 1; } };
  var v0 = V(); HP.at = function (j, out) { out = out || V(); var o = this.J[j]; if (!o) return out.set(this.x, this.y + 1.2, this.z); o.updateWorldMatrix(true, false); return out.setFromMatrixPosition(o.matrixWorld); };
  /* 每一種狀態 ➜ 哪一段動作的第幾格 */
  var ST = {
    idle: function (h, r, w) { r.clip('hero', h.t * 30, w); },
    run: function (h, r, w) { var k = clamp((h.rk - .55) / .45, 0, 1); r.clip('sprint', h.ph * 19, w * (.35 + .65 * k)); if (k < 1) r.clip('run', h.ph * 23, w * .65 * (1 - k)); },
    jump: function (h, r, w) { r.clip('jump', lerp(3.5, 13, 1 - Math.pow(1 - clamp(h.ts / .42, 0, 1), 1.6)), w); },
    spin: function (h, r, w) { r.clip('tuck', 0, w); },
    fall: function (h, r, w) { r.clip('jump', lerp(15, 22, clamp(h.ts / .5, 0, 1)), w); },
    glide: function (h, r, w) { r.clip('glide', h.t * 24, w); },
    dash: function (h, r, w) { r.clip('dash', 0, w); },
    shoot: function (h, r, w) { r.clip('bow', clamp(h.bk || 0, 0, 1) * 25, w); },
    slash: function (h, r, w) { var k = h.sk, n = h.mvN ? h.mvN() : h.cn % 4; if (n !== 1) return r.clip(n === 0 ? 's1' : n === 2 ? 's3' : 's4', k * 25, w); r.clip('s2', k < .16 ? lerp(5, 12, k / .16) : k < .5 ? lerp(12, 22, ss(.16, .5, k)) : lerp(22, 31, (k - .5) / .5), w); },
    land: function (h, r, w) { r.clip('jump', lerp(26.5, 34, clamp(h.ts / .32, 0, 1)), w); },
    ride: function (h, r, w) { r.clip('ride', 0, w); },
    bike: function (h, r, w) { r.clip('bike', h.t * 24, w); },
    drive: function (h, r, w) { r.clip('drive', h.t * 24, w); },
    surf: function (h, r, w) { r.clip('surf', h.t * 26, w); },
    hang: function (h, r, w) { r.clip('hang', h.t * 24, w); },
    swim: function (h, r, w) { r.clip('swim', h.t * 40, w); },
    win: function (h, r, w) { var f = h.ts * 30; r.clip('win', f < 78 ? f : 78 + 14 * (.5 - .5 * Math.cos((f - 78) * .05)), w); },
    hurt: function (h, r, w) { r.clip('hurt', 0, w); },
    /* 擂台（arena.js）：每一格的動作由 h.fi 決定 */
    ft: function (h, r, w) { if (h.fi) h.fi.pose(r, w); else r.clip('hero', h.t * 30, w); }
  };
  var AX = { idle: { aL: 9, eL: 16 }, glide: {} }, MT = { glide: 1, ride: 1, bike: 1, drive: 1, surf: 1, hang: 1, swim: 0, win: 1, slash: 2, dash: 2, hurt: 3, spin: 3 };
  HP.up = function (dt, vx, vy) {
    var h = this, r = h.rig, w = h.w, s = 0, k, sp = SPD[h.st] || 13; vx = vx || 0; vy = vy || 0; h.t += dt; h.ts += dt; if (!(h.st in w)) w[h.st] = 0; for (k in w) { w[k] += ((k === h.st ? 1 : 0) - w[k]) * (1 - Math.exp(-dt * sp)); if (w[k] < .01 && k !== h.st) delete w[k]; else s += w[k]; }
    h.root.position.set(h.x, h.y, h.z); h.root.rotation.set(0, h.yaw, 0); var sq = h.sq; h.root.scale.set(1 + sq * .45, 1 - sq, 1 + sq * .45); if (h.big) h.root.scale.multiplyScalar(h.big); if (!r) { h.root.updateMatrixWorld(true); return; }
    r.zero(); var bl = 0, gl = 0, up = 0, id = 0, rn = 0, dy = h.yaw - (h.yo === undefined ? h.yaw : h.yo); h.yo = h.yaw; for (k in w) { var a = w[k] / s; ST[k](h, r, a); bl += BL[k] * a; if (k === 'glide') gl += a; if (k === 'jump' || k === 'fall' || k === 'spin') up += a; if (k === 'idle') id = a; if (k === 'run') rn = a * clamp(h.rk, 0, 1); }
    h.ln = (h.ln || 0) + (clamp(dy / Math.max(dt, .004), -9, 9) * -1.6 - (h.ln || 0)) * Math.min(1, dt * 9); var br = Math.sin(h.t * 2.0), lk = h.look || 0;
    r.apply({ hips: [h.pit + (h.lx || 0) + rn * 9, 0, h.roll + h.ln], chest: [br * .8 + rn * 3, 0, 0], uchest: [br * 1.0 + rn * 4, lk * .25, 0], neck: [-br * .6 - rn * 6, lk * .35, 0], head: [-br * .6 + (h.nod || 0) - rn * 8, lk * .5, 0], uaL: [0, 0, 0], uaR: [0, 0, 0] });
    /* 手：拿劍 ＝ 握緊；平常 ＝ 自然微彎，跑步 ＝ 半握 */
    var hold = bl > .3 || h.fist ? 1 : 0; h.gp = (h.gp === undefined ? .4 : h.gp) + ((hold ? 1 : gl > .5 ? .16 : id > .5 ? .03 : .52) - (h.gp === undefined ? .4 : h.gp)) * Math.min(1, dt * 16); r.fingers('R', h.gp, 1); r.fingers('L', lerp(gl > .5 ? .12 : .50 - .16 * id + .02 * br, h.wk === 'bow' ? 1 : .62, bl), 1);
    /* 腳不要陷進地裡 */
    var B = r.B, gd = !(up > .4 || gl > .4 || h.st === 'dash' || h.st === 'hurt' || h.st === 'ride' || h.air); h.root.updateMatrixWorld(true); var lo = 9; ['L', 'R'].forEach(function (q) { lo = Math.min(lo, v0.setFromMatrixPosition(B['ft' + q].matrixWorld).y - h.y - .122, v0.setFromMatrixPosition(B['to' + q].matrixWorld).y - h.y - .034); }); lo /= h.root.scale.y; var gt = gd ? (lo < 0 || id > .6 || h.st === 'land' ? -lo : 0) : 0; h.gr += (clamp(gt, -.12, .16) - h.gr) * Math.min(1, dt * 22); r.r.position.y = h.gr; h.root.updateMatrixWorld(true);
    h.bl = bl; if (h.st !== h.trS) { h.trS = h.st; h.tr.cut(); } h.tr.up(h.at('bs'), h.at('tip'), bl > .5 && (h.st === 'slash' || h.st === 'dash') || h.swF > 1, dt);
    r.mouth(h.mt !== undefined ? h.mt : h.st === 'slash' && h.sk > .62 ? 3 : MT[h.st] || 0, h.e.cam && h.e.cam[0] && h.e.cam[0].position); r.ht.value = (h.fl || 0) * (h.st === 'dash' ? .62 : 1); r.hc.value.lerp(h.st === 'dash' ? h.cB : h.cW, Math.min(1, dt * 30)); r.hair(dt, 0, 0); r.tl.up(dt, h.t, -vx, -vy); if (r.pt) r.pt.up(dt, h.t, h.wx || 0, h.wy || 0);
    var on = bl > .3 || h.swF ? 1 : 0, J = h.J; if (h.armUp && h.armUp(dt, on)) h.gls.up(dt, !on && !NG[h.st]); else { if (on !== h.swOn) { h.swOn = on; if (on) { J.sw.add(h.swd); h.sg = 0; if (h.onSword) h.onSword(h.gls.p, h.at('tip')); } } h.sg = clamp((h.sg || 0) + dt * (on ? 7.5 : -7), 0, 1); var sg = h.sg; h.swd.visible = sg > .02; h.swd.scale.set(sg, sg * (1 + .25 * Math.sin(sg * Math.PI)), sg); h.swd.g1.rotation.z += dt * (on ? 9 : 1.2); if (h.swd.pt.r2) { var ga = h.swd.g1.rotation.z * .55; h.swd.pt.r2.rotation.set(0, ga, 0); h.swd.pt.r3.rotation.set(ga * 1.4 + .6, 0, .5); } h.swd.bm.uniforms.uP.value = 1 + (1 - sg) * 2.5; h.gls.up(dt, !on && !NG[h.st]); }
    var wg = clamp(gl + (h.w.win || 0) / s * .9 + (h.wgF || 0), 0, 1); h.wo = (h.wo || 0) + (wg - (h.wo || 0)) * Math.min(1, dt * (wg > (h.wo || 0) ? 13 : 9)); h.wings.up(dt, h.wo, Math.sin(h.t * (gl > .4 ? 3.1 : 2.3)) * (gl > .4 ? .16 : .05) - up * .12, .75 + h.wo * .8 + gl * .5);
    h.gho.up(dt, !h.noG && (h.gOn || h.st === 'dash' || (h.st === 'slash' && h.sk < .45))); h.ck.up(dt, h.st === 'slash' || h.st === 'dash' || h.st === 'win' || h.ckOn, h.x, h.y + 1.05 * (h.big || 1), h.z, h.big || 1);
  };
  HP.jumpTo = function () { if (this.rig) { this.rig.tl.jump(); if (this.rig.pt) this.rig.pt.jump(); this.rig.hs = null; } };
  HP.skin = function (who) { if (W.WHO[who] && who !== this.who) this.wear(who); };
})();
