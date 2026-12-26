/* world1/stage.js — 格鬥擂台的場景、特效圖、大字（老師 2026-12-26 訊息 52～54）
   W.Stage：老師的 16 張風景（ft/st01～16.webp）用「哪裡近、哪裡遠」（ft/std.png，_stage.py 做的）撐成立體的，主角站在畫裡的石頭平台上；鏡頭移動時前後會錯開
   W.spr：老師的特效圖（魔法陣、爆炸、光環、彗星、時鐘、神劍、水馬、銀河；黑底 ➜ 直接加光）
   W.LT：格鬥遊戲的大字（FIGHT!、K.O.、數字），一筆一筆自己畫的，不是字型 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, ss = W.ss, rnd = U.rnd, S = W.sh, D = PI / 180;
  W.FT = '../../world1/ft/';
  /* ===== 場景 ===== 參考鏡頭跟 _stage.py 一樣：地平線 47%、高 1.65 公尺 */
  var PW = 2048, PH = 878, YH = .47, FP = 1010, HR = 1.65, NX = 168, NY = 72, CZ = 4.3, ZB = -.95, OB = 17, FR = 9, DM = null, DW = [];
  function depth(cb) { if (DM) return cb(); DW.push(cb); if (DW.length > 1) return; var i = new Image(); i.onload = function () { var c = U.mk(NX, NY * 16), x = c.getContext('2d'), d, k; x.drawImage(i, 0, 0); d = x.getImageData(0, 0, NX, NY * 16).data; DM = new Uint8Array(NX * NY * 16); for (k = 0; k < DM.length; k++) DM[k] = d[k * 4]; DW.forEach(function (f) { f(); }); DW = []; }; i.onerror = function () { E3.fail = (E3.fail || 0) + 1; }; i.src = W.FT + 'std.png'; }
  /* 每一張風景的燈光：[太陽的顏色, 太陽多亮, 天空的顏色, 天空多亮, 太陽在左 －1／右 1, 名字] */
  W.STL = [0,
    ['#fff4dc', 1.22, '#a9cdf0', .84, 1, '晨光古門'], ['#fff2dc', 1.18, '#a6d0ea', .84, -1, '水晶王城'], ['#ffe6bb', 1.22, '#c9c6c4', .84, 1, '暮光之谷'], ['#fdf6e4', 1.18, '#a9cfe6', .84, 1, '天空鎖鏈'],
    ['#fff0c8', 1.10, '#93bdb4', .78, 1, '螢光古樹'], ['#fff0d2', 1.20, '#a5cbe4', .84, 1, '碧海神殿'], ['#ffe5c0', 1.22, '#b9c1d6', .84, 1, '落日海灣'], ['#fffaf0', 1.26, '#9fccf2', .88, -1, '蒼藍海城'],
    ['#ffdfae', 1.20, '#cdb9a2', .82, 1, '楓紅仙谷'], ['#eef4ff', 1.16, '#a9cdf2', .92, -1, '冰雪聖門'], ['#ffdca4', 1.24, '#cfb08c', .82, 1, '黃金峽谷'], ['#ffd69c', 1.22, '#cfa98a', .82, 1, '夕照楓橋'],
    ['#ffcf98', 1.20, '#c9a596', .80, -1, '晚霞石城'], ['#eef3ff', 1.16, '#b0cbee', .92, 1, '霜晶聖殿'], ['#ffe9c4', 1.26, '#c8bda6', .84, -1, '赤岩綠洲'], ['#ffe6f2', 1.18, '#c3b2e0', .88, 1, '紫櫻聖谷']];
  var OFF = { 2: 1.0, 4: 1.2, 5: .9, 6: 1.35, 7: 1.0, 8: .5, 15: -.25 };
  W.Stage = function (e) {
    var q = this, X = 9, YT = 3, YB = 12; q.e = e; q.n = 0; q.TX = {}; q.G = new T.Group(); e.S.add(q.G); var nx = NX + X * 2, ny = NY + YT + YB, uv = new Float32Array(nx * ny * 2), I = [], i, j, k = 0; q.nx = nx; q.ny = ny; q.P = new Float32Array(nx * ny * 3); q.UV = uv;
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { uv[k++] = (i - X + .5) / NX + (i < X ? (i - X) * .040 : i >= NX + X ? (i - NX - X + 1) * .040 : 0); var v = (j - YT + .5) / NY; if (j < YT) v += (j - YT) * .26;  uv[k++] = v; if (i && j) { var a = j * nx + i; I.push(a - nx - 1, a - 1, a, a - nx - 1, a, a - nx); } }
    q.X = X; q.YT = YT; q.g = new T.BufferGeometry(); q.g.setAttribute('position', new T.BufferAttribute(q.P, 3)); q.g.setAttribute('uv', new T.BufferAttribute(uv, 2)); q.g.setIndex(I);
    var u = q.u = { t: { value: null }, t2: { value: null }, uM: { value: 0 }, uN: { value: E3.noise() }, uTm: S.uTm, uGy: S.uGy, uDk: { value: 0 }, uTi: { value: new T.Vector4(1, 1, 1, 0) }, uBl: { value: 0 }, uLc: { value: V() }, uLp: { value: new T.Vector4(0, 0, 0, 4) }, uSq: { value: new T.Vector4(1, 1, 0, 0) } };
    var m = q.m = new T.ShaderMaterial({ uniforms: u, side: T.DoubleSide, toneMapped: false, vertexShader: 'varying vec2 vUv;varying vec3 vWp;void main(){vUv=uv;vWp=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: q.fs() }); m.userData.nb = 1; q.o = new T.Mesh(q.g, m); q.o.frustumCulled = false; q.o.renderOrder = -50; q.G.add(q.o);
    /* 近的東西（樹、柱子、欄杆）另外一層：鏡頭升高、左右移的時候，邊邊不會拉成長條 */
    q.g2 = new T.BufferGeometry(); q.P2 = new Float32Array(nx * ny * 3); q.I2 = new Uint16Array(I.length); q.g2.setAttribute('position', new T.BufferAttribute(q.P2, 3)); q.g2.setAttribute('uv', q.g.attributes.uv); q.g2.setIndex(new T.BufferAttribute(q.I2, 1)); q.I = I; q.A2 = new Float32Array(nx * ny); q.g2.setAttribute('aA', new T.BufferAttribute(q.A2, 1)); q.o2 = new T.Mesh(q.g2, q.m2 = new T.ShaderMaterial({ uniforms: u, side: T.DoubleSide, toneMapped: false, transparent: true, depthWrite: false, vertexShader: 'attribute float aA;varying float vA;varying vec2 vUv;varying vec3 vWp;void main(){vUv=uv;vWp=position;vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: q.fs().replace('void main(){', 'varying float vA;void main(){').replace('w1I(clamp(c,0.,1.)),1.)', 'w1I(clamp(c,0.,1.)),smoothstep(0.,.75,vA))') })); q.m2.userData.nb = 1; q.o2.frustumCulled = false; q.o2.renderOrder = -49; q.G.add(q.o2);
    /* 腳下的影子（真的影子落在地上）*/
    q.sh = new T.Mesh(new T.PlaneGeometry(24, 9).rotateX(-PI / 2), new T.ShadowMaterial({ color: '#0a0f22', opacity: .74, transparent: true, depthWrite: false })); q.sh.position.set(0, .006, -.2); q.sh.receiveShadow = true; q.sh.renderOrder = -40; q.G.add(q.sh); if (e.q < 2) q.sh.visible = false;
    /* 沒有真影子的平板（慢的）＋貼近腳底那一圈：兩個軟軟的圓影 */
    q.bl = [0, 1].map(function () { var o = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), W.shm({ tr: 1, nb: 1, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uA;', u: { uA: .5 }, f: 'float r=length(vUv-.5)*2.;gl_FragColor=vec4(vec3(.02,.03,.08),smoothstep(1.,.15,r)*uA);' })); o.renderOrder = -39; o.position.y = .010; q.G.add(o); return o; });
  };
  var P = W.Stage.prototype;
  P.fs = function () { return 'precision highp float;varying vec2 vUv;varying vec3 vWp;uniform sampler2D t,uN;uniform float uTm,uDk,uBl;uniform vec4 uTi,uLp;uniform vec3 uLc;' + (W.INV || W.inv({})) + 'void main(){vec2 q=vec2(vUv.x,1.-vUv.y);vec3 c;if(uBl>.05){float r=uBl*.0022;c=(texture2D(t,q,uBl).rgb*2.+texture2D(t,q+vec2(r,r*1.6),uBl).rgb+texture2D(t,q+vec2(-r,r*1.6),uBl).rgb+texture2D(t,q+vec2(r,-r*1.6),uBl).rgb+texture2D(t,q-vec2(r,r*1.6),uBl).rgb)/6.;}else c=texture2D(t,q).rgb;' +
    /* 招式的光照亮石頭 */
    'float d=distance(vWp,uLp.xyz);c+=c*uLc*smoothstep(uLp.w,0.,d);c*=1.-.55*smoothstep(.75,3.4,vWp.z);c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*uTi.rgb,uTi.a);c*=1.-uDk;gl_FragColor=vec4(w1I(clamp(c,0.,1.)),1.);}'; };
  /* 先下載（不切換）*/
  P.pre = function (n, cb) {
    var q = this, x = q.TX[n]; if (x) { if (x.ok) { if (cb) cb(); } else if (cb) x.w.push(cb); return; } x = q.TX[n] = { w: cb ? [cb] : [], ok: 0, k: Date.now() }; var i = new Image(), t = x.t = new T.Texture(); t.colorSpace = T.NoColorSpace; t.wrapS = t.wrapT = T.MirroredRepeatWrapping; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter;
    i.onload = function () { t.image = i; t.needsUpdate = true; depth(function () { try { q.e.R.initTexture(t); } catch (e) { } x.ok = 1; x.w.forEach(function (f) { f(); }); x.w = []; }); }; i.onerror = function () { E3.fail = (E3.fail || 0) + 1; x.bad = 1; }; i.src = W.FT + 'st' + (n < 10 ? '0' : '') + n + '.webp';
  };
  /* 只留最近的 3 張在顯示卡裡（WebGL2 才收得下不是 2 次方的圖）*/
  P.trim = function (keep) { var q = this, L = Object.keys(q.TX).filter(function (k) { return +k !== q.n && +k !== keep && q.TX[k].ok; }); L.sort(function (a, b) { return q.TX[a].k - q.TX[b].k; }); while (L.length > 1) { var k = L.shift(); q.TX[k].t.dispose(); delete q.TX[k]; } };
  P.show = function (n) {
    var q = this, x = q.TX[n]; if (!x || !x.ok) { q.pre(n, function () { q.show(n); }); return; } q.n = n; x.k = Date.now(); q.u.t.value = x.t; var a = (n - 1) * NX * NY, nx = q.nx, ny = q.ny, i, j, k = 0, P = q.P, UV = q.UV;
    /* 兩個人打鬥的地方（z ≧ ZB）只有平平的地面：畫裡前面的草叢、石頭攤平在地上，才不會擋到人；站著的東西至少在 OB 公尺後面 */
    var du = (OFF[n] || 0) * FP / CZ / PW, N = nx * ny, DN = q.DN = q.DN || new Float32Array(N), DF = q.DF = q.DF || new Float32Array(N), TM = q.TM = q.TM || new Float32Array(N), Q = q.P2, r, m, c, d; for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var u = UV[k * 2], v = UV[k * 2 + 1], uu = u < 0 ? -u : u > 1 ? 2 - u : u, gi = clamp(Math.floor(uu * NX), 0, NX - 1), gj = clamp(j - q.YT, 0, NY - 1), inv = DM[a + gj * NX + gi] / 255 / 2.2, g = Math.max(0, (v - YH) * PH / (HR * FP)), gr = 0; if (g > .1 && inv > g * .84 && inv < g * 1.25 || j >= NY + q.YT) { inv = g; gr = 1; } d = 1 / clamp(inv, 1 / 64, 1.5);
      if (!gr) { if (g > 0 && CZ - 1 / g > ZB) d = 1 / g; else d = Math.max(d, OB); } DN[k++] = d;
    }
    /* 後面那一層 ＝ 附近最遠的（近的東西的邊邊後面有東西接著）*/
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { m = 0; for (r = -FR; r <= FR; r++) { c = i + r; if (c >= 0 && c < nx) m = Math.max(m, DN[j * nx + c]); } TM[j * nx + i] = m; }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { m = 0; for (r = -FR; r <= FR; r++) { c = j + r; if (c >= 0 && c < ny) m = Math.max(m, TM[c * nx + i]); } k = j * nx + i; DF[k] = DN[k] < OB ? DN[k] : m; }
    /* 平地接到後面站著的東西：從下往上，一排最多往後 1.28 倍 ➜ 不會有一條橫的接縫 */
    for (j = NY + q.YT - 2; j >= 0; j--) for (i = 0; i < nx; i++) { k = j * nx + i; DN[k] = Math.min(DN[k], DN[k + nx] * 1.28); DF[k] = Math.min(DF[k], DF[k + nx] * 1.28); }
    for (k = 0, j = 0; j < ny; j++) for (i = 0; i < nx; i++, k++) {
      var u1 = UV[k * 2], v1 = UV[k * 2 + 1], X = (u1 - .5 + du) * PW / FP, Y = (v1 - YH) * PH / FP;
      if (j >= NY + q.YT) { var tt = (j - NY - q.YT + 1) * .5, pp = tt % 3, d0 = HR * FP / ((1 - .5 / NY - YH) * PH); if (pp > 1.5) pp = 3 - pp; d = d0 + pp; UV[k * 2 + 1] = YH + HR * FP / (PH * d); P[k * 3] = Q[k * 3] = X * d; P[k * 3 + 1] = Q[k * 3 + 1] = 0; P[k * 3 + 2] = Q[k * 3 + 2] = CZ - d0 + tt; DF[k] = DN[k] = d; continue; }
      d = DF[k]; P[k * 3] = X * d; P[k * 3 + 1] = HR - Y * d; P[k * 3 + 2] = CZ - d; d = DN[k]; Q[k * 3] = X * d; Q[k * 3 + 1] = HR - Y * d; Q[k * 3 + 2] = CZ - d;
    }
    /* 近的那一層：東西本身不透明，往外一格慢慢變透明（不會看到方方的邊）*/
    var A2 = q.A2, y, dm; for (k = 0; k < N; k++) A2[k] = DN[k] < DF[k] * .93 ? 1 : 0; for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { k = j * nx + i; if (A2[k] === 1) continue; dm = 1e9; for (y = -1; y < 2; y++) for (r = -1; r < 2; r++) { c = (j + y) * nx + i + r; if (j + y >= 0 && j + y < ny && i + r >= 0 && i + r < nx && A2[c] === 1) dm = Math.min(dm, DN[c]); } if (dm < 1e8) { A2[k] = .001; X = (UV[k * 2] - .5 + du) * PW / FP; Y = (UV[k * 2 + 1] - YH) * PH / FP; Q[k * 3] = X * dm; Q[k * 3 + 1] = HR - Y * dm; Q[k * 3 + 2] = CZ - dm; } }
    for (c = 0, k = 0; k < q.I.length; k += 3) { var i0 = q.I[k], i1 = q.I[k + 1], i2 = q.I[k + 2]; if (A2[i0] > 0 && A2[i1] > 0 && A2[i2] > 0 && A2[i0] + A2[i1] + A2[i2] > .9) { q.I2[c++] = i0; q.I2[c++] = i1; q.I2[c++] = i2; } } q.g2.attributes.aA.needsUpdate = true; q.g2.setDrawRange(0, c); q.g2.index.needsUpdate = q.g2.attributes.position.needsUpdate = true;
    q.g.attributes.position.needsUpdate = q.g.attributes.uv.needsUpdate = true; q.light(n); q.trim();
  };
  P.light = function (n) {
    var L = W.STL[n], e = this.e, c = lin(L[0]).multiplyScalar(L[1]), a = lin(L[2]).multiplyScalar(L[3]), s = L[4]; S.uSc.value.set(c.r, c.g, c.b); S.uAm.value.set(a.r, a.g, a.b); W.kd = V(s * -.42, .72, .62).normalize(); W.rd = V(s * .62, .42, -.66).normalize(); S.uSn.value.copy(V(s * -.40, .55, .74).normalize()); S.uFg.value.w = 0; e.fog(L[2], 0);
    e.key.color.copy(lin(L[0])); e.key.intensity = 2.8; e.hem.color.copy(lin(L[2])); e.hem.groundColor.copy(lin('#8a84a0')); e.hem.intensity = 1.1; if (!W.rim) { W.rim = new T.DirectionalLight('#ffffff', 2); W.rim.castShadow = false; e.S.add(W.rim, W.rim.target); } W.rim.color.copy(lin('#d8ecff')); W.rim.intensity = 2.6;
  };
  /* 一閃：照亮附近的石頭 */
  P.flash = function (p, c, k, r) { var u = this.u, q = lin(c).multiplyScalar(k || 1); u.uLc.value.set(q.r, q.g, q.b); u.uLp.value.set(p.x, p.y, p.z || 0, r || 4); };
  P.up = function (dt, F) { var q = this, u = q.u; u.uLc.value.multiplyScalar(Math.pow(.004, dt)); q.bl.forEach(function (o, i) { var f = F[i]; o.visible = !!f && !f.gone && !(f.b && f.b.nosh); if (!o.visible) return; var h = Math.max(0, f.y), k = 1 / (1 + h * .75), w = (f.lie ? 2.1 : 1.05) * (f.big || 1) * (1 + h * .22); o.position.x = f.x; o.position.z = f.z || 0; o.scale.set(w * 1.15, 1, w * .75); o.material.uniforms.uA.value = .86 * k; }); };
  P.kill = function () { this.e.S.remove(this.G); var k; for (k in this.TX) this.TX[k].t.dispose(); };

  /* ===== 老師的特效圖 ===== 格子：[幾欄, 幾列]；W.spr(e, 'brs', 第幾格, {x y z s sx sy d r rv a g0 g1 lay in out c ca ro at ry}) */
  var SH = { brs: [4, 4], cir: [4, 2], aura: [4, 1], comet: [1, 2], clk: [1, 1], tsw: [1, 1], tsw2: [1, 1], hors: [1, 1], gal: [1, 1], gal2: [1, 1] }, ST = {}, PG = null;
  W.shT = function (n) { var t = ST[n]; if (t) return t; t = ST[n] = new T.Texture(); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; var i = new Image(); i.onload = function () { t.image = i; t.needsUpdate = true; t.ok = 1; }; i.onerror = function () { E3.fail = (E3.fail || 0) + 1; }; i.src = W.FT + n + '.webp'; return t; };
  function mk(e) {
    var u = { t: null, uQ: new T.Vector4(0, 0, 1, 1), uA: 0, uC: new T.Vector4(1, 1, 1, 0), uW: new T.Vector4(0, 0, 0, 0), uE: new T.Vector2(.02, .02) }, m = W.pm(W.shm({ add: 1, tr: 1, nb: 1, side: T.DoubleSide, u: u, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec4 uQ,uC,uW;uniform vec2 uE;uniform float uA;',
      f: 'vec2 q=vUv;if(uW.x>0.){float n=texture2D(uN,q*uW.y+vec2(uTm*uW.z,-uTm*uW.w)).r-.5;q+=vec2(n,n*.7)*uW.x;}q=clamp(q,.004,.996);vec3 c=texture2D(t,uQ.xy+q*uQ.zw).rgb;vec2 b=min(vUv,1.-vUv);float ed=smoothstep(0.,uE.x,b.x)*smoothstep(0.,uE.y,b.y);float lu=max(c.r,max(c.g,c.b));c=mix(c,uC.rgb*lu*1.25+vec3(smoothstep(.62,1.,lu)*.55),uC.a);c*=c*.40+.62;lu=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*uA*ed*1.35,clamp(lu*1.15,0.,1.)*min(uA,1.)*ed*.82);' })); m.depthTest = false;
    if (!PG) PG = new T.PlaneGeometry(1, 1); var o = new T.Mesh(PG, m); o.frustumCulled = false; o.visible = false; e.S.add(o); return { o: o, m: m, q: null, t: 0 };
  }
  W.spr = function (e, n, c, q) {
    var L = e.spL = e.spL || [], s = null, i, h = SH[n], u; for (i = 0; i < L.length; i++) if (!L[i].q) { s = L[i]; break; } if (!s) { if (L.length >= 44) { s = L.shift(); L.push(s); } else { s = mk(e); L.push(s); } }
    s.q = q; s.t = 0; u = s.m.uniforms; u.t.value = W.shT(n); u.uQ.value.set((c % h[0]) / h[0], 1 - (Math.floor(c / h[0]) + 1) / h[1], 1 / h[0], 1 / h[1]); if (q.c) { var k = lin(q.c); u.uC.value.set(k.r, k.g, k.b, q.ca === undefined ? .85 : q.ca); } else u.uC.value.w = 0; u.uW.value.set(q.wv || 0, q.wf || 1.4, q.wx || 0, q.wy || 0); var ed = q.ed === undefined ? .03 : q.ed; u.uE.value.set(ed, ed); s.m.depthTest = !!q.dt; s.o.renderOrder = q.ro === undefined ? 40 : q.ro; s.o.visible = false; return s;
  };
  W.sprUp = function (e, dt) {
    var L = e.spL, cam = e.cam[0]; if (!L) return; L.forEach(function (s) {
      var q = s.q, o = s.o, x, g, z, k; if (!q) return; s.t += dt; x = s.t / (q.d || .5); if (x >= 1 || q.off) { s.q = null; o.visible = false; if (q.end) q.end(); return; } if (q.at) q.at(q, x, dt); g = lerp(q.g0 === undefined ? .5 : q.g0, q.g1 === undefined ? 1.1 : q.g1, 1 - Math.pow(1 - x, q.gp || 2.6)); z = (q.s || 2) * g; k = (q.r || 0) + (q.rv || 0) * s.t;
      o.visible = true; o.position.set(q.x, q.y, q.z || 0); if (q.lay) o.rotation.set(-PI / 2, 0, k); else if (q.ry !== undefined) o.rotation.set(q.rx || 0, q.ry, k, 'YXZ'); else { o.quaternion.copy(cam.quaternion); if (k) o.rotateZ(k); } o.scale.set(z * (q.sx || 1), z * (q.sy || 1), 1);
      s.m.uniforms.uA.value = (q.a === undefined ? 1 : q.a) * Math.min(1, x / Math.max(.001, q.in === undefined ? .08 : q.in)) * Math.min(1, (1 - x) / (q.out === undefined ? .7 : q.out)); });
  };

  /* ===== 大字：一筆一筆自己畫 ===== 一個字 12 寬 ✕ 16 高，筆畫 4 粗 */
  var GL = {
    A: [12, 'M2 16V5.4L5.4 2H6.6L10 5.4V16M2 10H10'], B: [12, 'M2 2H7.4L9.6 3.8V6.2L7.6 8H2M7.6 8L10 10V12.2L8 14H2V2'], C: [12, 'M11.4 2H5L2 5V11L5 14H11.4'], D: [12, 'M2 2H7L10 5V11L7 14H2V2'], E: [11, 'M10.6 2H2V14H10.6M2 8H9.4'], F: [11, 'M10.6 2H2V16M2 8.4H9.2'], G: [12, 'M11.2 2H5L2 5V11L5 14H10V8.6H6.4'], H: [12, 'M2 0V16M10 0V16M2 8H10'], I: [4, 'M2 0V16'], J: [10, 'M8 0V11L5.4 14H.6'], K: [12, 'M2 0V16M10.8 -.6L3.4 8L11.2 16.6'], L: [10, 'M2 0V14H9.8'], M: [15, 'M2 16V2L7.5 9.6L13 2V16'], N: [12, 'M2 16V2.2L10 13.8V0'], O: [12, 'M5 2H7L10 5V11L7 14H5L2 11V5Z'], P: [12, 'M2 16V2H7.6L10 4.2V7.4L7.6 9.6H2'], Q: [12, 'M5 2H7L10 5V11L7 14H5L2 11V5ZM6.6 10L11.4 16'], R: [12, 'M2 16V2H7.6L10 4.2V6.8L7.6 9H2M6.4 9L10.6 16.4'], S: [11, 'M10.4 2H4.2L2 4V6L4.2 8H7L9 10V12L7 14H.8'], T: [11, 'M0 2H11M5.5 2V16'], U: [12, 'M2 0V11L5 14H7L10 11V0'], V: [12, 'M1.6 -.4L6 14.4L10.4 -.4'], W: [16, 'M1.8 -.4L4.8 14L8 4L11.2 14L14.2 -.4'], X: [12, 'M1.4 -.4L10.6 16.4M10.6 -.4L1.4 16.4'], Y: [12, 'M1.4 -.4L6 8.4L10.6 -.4M6 8V16'], Z: [11, 'M.4 2H9L2 14H10.8'],
    0: [12, 'M5 2H7L10 5V11L7 14H5L2 11V5Z'], 1: [8, 'M.8 4.4L5 1.6V16'], 2: [11, 'M.8 2H7L9 4V6.2L2 14H10.6'], 3: [11, 'M.8 2H7L9 3.8V6.2L7 8H3.4M7 8L9 9.8V12.2L7 14H.8'], 4: [12, 'M8.4 16V1.4L1.8 10.4H11.6'], 5: [11, 'M10 2H2.4V7.4H7L9 9.4V12L7 14H.8'], 6: [11, 'M9.6 2H4.8L2 5V11.6L4.4 14H6.8L9 12V9.6L7 7.8H2'], 7: [11, 'M.4 2H9.4L4.4 16.4'], 8: [11, 'M4.2 2H6.8L8.8 3.8V6.2L6.8 8H4.2L2.2 6.2V3.8ZM4.2 8L2 10V12L4.2 14H6.8L9 12V10L6.8 8'], 9: [11, 'M1.4 14H6.2L9 11V4.4L6.6 2H4.2L2 4V6.4L4 8.2H9'],
    '!': [4, 'M2 0V9.6M2 12V16'], '.': [4, 'M2 12V16'], '?': [11, 'M.8 2H7L9 4V6.2L5.4 9V10.4M5.4 12.4V16'], '-': [8, 'M0 8H8'], ' ': [6, ''], '’': [4, 'M2 0V4.4'], '+': [10, 'M0 8.6H10M5 3.6V13.6']
  }, ln = 0;
  /* 顏色：[上, 中上, 中下, 下, 立體邊, 外框] */
  var LC = { gold: ['#fffbe2', '#ffd84a', '#ff9d1c', '#ffdf84', '#8a3606', '#160a26'], fire: ['#fff3c8', '#ffb23a', '#f2421a', '#ff8a4a', '#6a0f0a', '#160a26'], ice: ['#ffffff', '#bfeeff', '#3aa6ff', '#a8e6ff', '#0d3a8a', '#0a1030'], steel: ['#ffffff', '#e6edf8', '#a9b8d4', '#f4f8ff', '#33405e', '#0a1030'], red: ['#ffe6dc', '#ff8a72', '#e01c34', '#ff6a5a', '#5a0414', '#160a26'], violet: ['#fbeaff', '#d9a2ff', '#8a3cff', '#cf9cff', '#34107a', '#120828'] };
  W.LTC = LC; var GR = ['#f4f5f8', '#c9ccd4', '#858994', '#b4b8c2'];   /* 不發音的字母：灰 */
  function geo(s, gap) { var x = 0, o = [], i, g, m = s.split(' ').map(function (w) { var k = W.gyM ? W.gyM(w) : ''; while (k.length < w.length) k += '.'; return k; }).join('.'); for (i = 0; i < s.length; i++) { g = GL[s[i]] || GL[' ']; o.push([x, g[1], m.charAt(i) === 'x' ? 1 : 0]); x += g[0] + gap; } return { L: o, w: x - gap }; }
  /* 一行大字 ➜ SVG；o ＝ {c 顏色, sk 斜度, gap, ex 立體邊多厚} */
  W.LT = function (s, o) {
    o = o || {}; var q = geo(String(s).toUpperCase(), o.gap === undefined ? 1.6 : o.gap), c = LC[o.c || 'gold']; q.L.gy = o.gy && q.L.some(function (l) { return l[2]; }) ? 1 : 0;   /* 老師 12/26 訊息 68：遊戲進行中、封面 ➜ 不發音的字母用原本的顏色；o.gy ＝ 1 才用灰色（秒懂動畫、題目）*/
    var id = 'w1lt' + (++ln), sk = o.sk === undefined ? 10 : o.sk, ex = o.ex === undefined ? 1.5 : o.ex, tn = Math.tan(sk * D), pad = 4, w = q.w + pad * 2 + 16 * tn + ex, h = 16 + pad * 2 + ex, d = q.L.map(function (l) { return '<path transform="translate(' + l[0].toFixed(2) + ' 0)" d="' + l[1] + '"/>'; }).join(''), g = function (st, sw, dx, dy) { return '<g transform="translate(' + dx + ' ' + dy + ')" stroke="' + st + '" stroke-width="' + sw + '">' + d + '</g>'; };
    return '<svg class="lt" viewBox="0 0 ' + w.toFixed(2) + ' ' + h.toFixed(2) + '" style="--lw:' + (w / h).toFixed(3) + '"><defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="16"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".47" stop-color="' + c[1] + '"/><stop offset=".53" stop-color="' + c[2] + '"/><stop offset="1" stop-color="' + c[3] + '"/></linearGradient>' + (q.L.gy ? '<linearGradient id="' + id + 'g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="16"><stop offset="0" stop-color="' + GR[0] + '"/><stop offset=".47" stop-color="' + GR[1] + '"/><stop offset=".53" stop-color="' + GR[2] + '"/><stop offset="1" stop-color="' + GR[3] + '"/></linearGradient>' : '') + '</defs><g fill="none" stroke-linejoin="miter" stroke-miterlimit="3" transform="translate(' + (pad + 16 * tn).toFixed(2) + ' ' + pad + ') skewX(' + -sk + ')">' + g(c[5], 9, 0, 0) + g(c[5], 9, ex, ex) + g(c[4], 5.6, ex, ex) + g(c[4], 5.6, ex * .5, ex * .5) + g('#ffffff', 5.8, 0, 0) + g('url(#' + id + ')', 4.2, 0, 0) + (q.L.gy ? '<g stroke="url(#' + id + 'g)" stroke-width="4.2">' + q.L.map(function (l) { return l[2] ? '<path transform="translate(' + l[0].toFixed(2) + ' 0)" d="' + l[1] + '"/>' : ''; }).join('') + '</g>' : '') + '</g></svg>';
  };
  /* 同樣的大字畫在畫布上（3D 裡用）*/
  W.LTcv = function (x, s, px, py, h, o) { o = o || {}; var q = geo(String(s).toUpperCase(), 1.6), c = LC[o.c || 'gold'], k = h / 16, sk = Math.tan((o.sk === undefined ? 10 : o.sk) * D), dr = function (st, sw, dx, dy) { x.strokeStyle = st; x.lineWidth = sw; q.L.forEach(function (l) { x.save(); x.translate(l[0] + dx, dy); x.stroke(new Path2D(l[1])); x.restore(); }); }, g; x.save(); x.translate(px, py); x.transform(1, 0, -sk, 1, 0, 0); x.scale(k, k); x.lineJoin = 'miter'; x.miterLimit = 3; g = x.createLinearGradient(0, 0, 0, 16); g.addColorStop(0, c[0]); g.addColorStop(.47, c[1]); g.addColorStop(.53, c[2]); g.addColorStop(1, c[3]); dr(c[5], 8.6, 0, 0); dr(c[4], 5.4, 1.2, 1.2); dr('#fff', 5.6, 0, 0); dr(g, 4.2, 0, 0); x.restore(); return q.w * k; };
})();
