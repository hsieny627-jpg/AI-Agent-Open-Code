/* world1/ult2.js — 《World One》必殺大招第二批（老師 2026-12-26 訊息 50 的新圖 31～34）
   ③ 雷電猛虎、④ 火焰獅子：從魔法陣裡跳出來 ➜ 四隻腳真的跑 ➜ 撲過去 ➜ 怪獸打碎 ➜ 一路跑走
   ⑤ 奔馬巨浪：主角站在浪上面，五匹水馬和大浪一起衝過怪獸
   做法：一張圖切成 45 x 23 格，裡面放骨頭（背、頭、前腳、後腳、尾巴），每一格照骨頭彎。圖 ＝ h/ultt、ultl、ultw.webp（左半 ＝ 顏色、右半 ＝ 形狀）、h/mcir.webp（四個魔法陣）。
   五種大招抽籤輪流：全部出現過一次，才會再出現（deck.js）。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, eo = U.eo, ss = W.ss, rnd = U.rnd, P = W.Game.prototype, HD = '../../world1/h/', R = PI / 180;
  function pick(a) { return a[Math.random() * a.length | 0]; }
  function tex(n) { var t = E3.tex(HD + n, 0); if (!t.w1) { t.w1 = 1; t.premultiplyAlpha = false; } return t; }

  /* ===== 骨頭：[名字, 爸爸, 起點 x, y, 終點 x, y, 多粗, 前後（近的腳 +、遠的腳 -）]，座標 ＝ 圖上的 1024 x 512 ===== */
  var BN = {
    tiger: { t: 'ultt', gc: '#8fdcff', fl: [1.9, .3, .010], B: [['b', -1, 330, 205, 640, 200, 78, 0], ['h', 0, 385, 215, 330, 225, 80, 0], ['c', 0, 600, 205, 715, 190, 86, 0], ['k', 2, 745, 150, 880, 120, 78, .10], ['j', 3, 850, 172, 884, 228, 16, .10],
      ['f1', 2, 712, 262, 790, 332, 34, .26], ['f2', 5, 790, 332, 892, 402, 30, .28], ['g1', 2, 800, 248, 872, 288, 30, -.24], ['g2', 7, 872, 288, 968, 334, 30, -.26],
      ['r1', 1, 318, 250, 262, 335, 46, .22], ['r2', 9, 262, 335, 205, 385, 26, .24], ['r3', 10, 205, 385, 166, 462, 26, .24], ['s1', 1, 392, 300, 318, 372, 34, -.22], ['s2', 12, 318, 372, 262, 452, 28, -.24],
      ['t1', 1, 292, 178, 190, 232, 17, 0], ['t2', 14, 190, 232, 98, 228, 17, 0], ['t3', 15, 98, 228, 42, 158, 17, 0]] },
    lion: { t: 'ultl', gc: '#ffb04a', fl: [1.1, 1.5, .026], B: [['b', -1, 350, 265, 620, 262, 72, 0], ['h', 0, 400, 268, 340, 270, 70, 0], ['c', 0, 600, 265, 730, 255, 100, 0], ['k', 2, 762, 200, 880, 175, 104, .10], ['j', 3, 862, 226, 890, 268, 14, .10],
      ['f1', 2, 700, 330, 778, 392, 36, .26], ['f2', 5, 778, 392, 836, 446, 32, .28], ['g1', 2, 812, 318, 884, 352, 26, -.24], ['g2', 7, 884, 352, 958, 388, 26, -.26],
      ['r1', 1, 322, 292, 250, 378, 44, .22], ['r2', 9, 250, 378, 210, 424, 26, .24], ['r3', 10, 210, 424, 168, 472, 24, .24], ['s1', 1, 420, 322, 338, 388, 30, -.22], ['s2', 12, 338, 388, 288, 448, 24, -.24],
      ['t1', 1, 296, 246, 196, 302, 13, 0], ['t2', 14, 196, 302, 116, 272, 16, 0], ['t3', 15, 116, 272, 36, 222, 26, 0]] }
  };
  var NX = 44, NY = 22;
  function seg(px, py, b) { var x = b[4] - b[2], y = b[5] - b[3], k = clamp(((px - b[2]) * x + (py - b[3]) * y) / (x * x + y * y), 0, 1); x = b[2] + x * k - px; y = b[3] + y * k - py; return Math.max(0, Math.sqrt(x * x + y * y) - b[6]); }
  /* 會跑的光 ＝ 一張圖＋骨頭；gh ＝ 後面幾個殘影 */
  W.Spirit = function (e, k, gh) {
    var q = this, D = q.D = BN[k], n = (NX + 1) * (NY + 1), i, j, a, m, L, s, z, ix = [], uv = new Float32Array(n * 2); q.k = k; q.n = n; q.rx = new Float32Array(n); q.ry = new Float32Array(n); q.zz = new Float32Array(n); q.wi = new Uint8Array(n * 4); q.ww = new Float32Array(n * 4); q.M = D.B.map(function () { return [1, 0, 0, 1, 0, 0]; }); q.A = D.B.map(function () { return 0; }); q.id = {}; D.B.forEach(function (b, i) { q.id[b[0]] = i; });
    for (j = 0; j <= NY; j++) for (i = 0; i <= NX; i++) {
      a = j * (NX + 1) + i; q.rx[a] = i / NX * 1024; q.ry[a] = (1 - j / NY) * 512; uv[a * 2] = i / NX; uv[a * 2 + 1] = j / NY;
      L = D.B.map(function (b, k) { var d = seg(q.rx[a], q.ry[a], b); return [k, 1 / Math.pow(d + 9, 3.4)]; }).sort(function (x, y) { return y[1] - x[1]; }).slice(0, 4); s = L.reduce(function (x, y) { return x + y[1]; }, 0); z = 0; L.forEach(function (l, m) { q.wi[a * 4 + m] = l[0]; q.ww[a * 4 + m] = l[1] / s; z += D.B[l[0]][7] * l[1] / s; }); q.zz[a] = z;
    }
    var Q = []; for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) { a = j * (NX + 1) + i; Q.push([q.zz[a] + q.zz[a + 1] + q.zz[a + NX + 1] + q.zz[a + NX + 2], a]); } Q.sort(function (x, y) { return x[0] - y[0]; }); Q.forEach(function (o) { a = o[1]; ix.push(a, a + 1, a + NX + 2, a, a + NX + 2, a + NX + 1); });
    q.G = new T.Group(); q.G.visible = false; q.S = []; q.H = []; gh = gh === undefined ? 2 : gh;
    for (m = 0; m <= gh; m++) {
      var g = new T.BufferGeometry(), pos = new T.BufferAttribute(new Float32Array(n * 3), 3); pos.setUsage(T.DynamicDrawUsage); g.setAttribute('position', pos); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(ix); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n * 3), 3));
      var u = { t: tex(D.t), uA: 1, uF: new T.Vector3(D.fl[0], D.fl[1], D.fl[2]), uC: lin(D.gc), uPl: new T.Vector4(0, 0, 0, -9), uG: m };
      var mt = W.pm(W.shm({ tr: 1, side: T.DoubleSide, u: u, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uA,uG;uniform vec3 uF,uC;uniform vec4 uPl;', f: 'float pl=dot(vWp,uPl.xyz)-uPl.w;if(pl<0.)discard;float n=texture2D(uN,vUv*vec2(2.1,1.2)+vec2(uTm*uF.x*.5,-uTm*uF.y*.6)).r,n2=texture2D(uN,vUv*vec2(5.2,3.1)+vec2(uTm*uF.x,-uTm*uF.y*1.3)).g;vec2 q=clamp(vUv+vec2(-.6,1.)*(n-.5)*uF.z,.004,.996);vec3 c=texture2D(t,vec2(.002+q.x*.496,q.y)).rgb;float a=texture2D(t,vec2(.502+q.x*.496,q.y)).r,l=max(c.r,max(c.g,c.b));vec3 k=c*c*(.84+.42*n)+c*.10;k+=uC*pow(l,3.)*smoothstep(.42,.78,n2)*a*.85;k+=uC*exp(-pl*2.2)*a*1.5*step(-8.,uPl.w);float A=uA;if(uG>.5){k=uC*l*(.42+.3*n);a*=l;}gl_FragColor=vec4(k*A*1.16,a*A*(uG>.5?.35:.97));' })); mt.depthWrite = false;
      var o = new T.Mesh(g, mt); o.frustumCulled = false; o.renderOrder = 9 - m; q.G.add(o); q.S.push({ o: o, m: mt, p: pos });
    }
    e.S.add(q.G);
  };
  W.Spirit.prototype = {
    /* ph ＝ 跑到第幾步（0～1 一圈）、am ＝ 腳擺多大、o ＝ {roar 吼, up 撲起來} */
    pose: function (ph, am, o) {
      var q = this, A = q.A, id = q.id, f = function (d) { return (1 - Math.cos((ph + d) * TAU)) / 2; }, w = function (d) { return Math.sin((ph + d) * TAU); }, g = f(0) * am, set = function (k, d) { A[id[k]] = d * R; }; o = o || {}; var ro = o.roar || 0, up = o.up || 0;
      set('b', -4 * w(.08) * am); set('h', -13 * g + 2 * am); set('c', 9 * g - 3 * am - 8 * up); set('k', -8 * g - 10 * ro - 6 * up + 2 * w(.2) * am); set('j', 13 * ro + 6 * g);
      set('f1', 74 * f(0) * am - 26 * up); set('f2', (54 * f(.10) + 16 * Math.max(0, w(-.05))) * am - 16 * up); set('g1', 70 * f(-.10) * am - 20 * up); set('g2', (50 * f(0) + 16 * Math.max(0, w(-.15))) * am - 12 * up);
      set('r1', -66 * f(.05) * am); set('r2', (22 * f(.02) - 12 * w(.1)) * am); set('r3', -26 * f(-.02) * am); set('s1', -58 * f(-.06) * am); set('s2', (-6 * f(-.05) + 10 * w(0)) * am);
      set('t1', 11 * w(.25) * am + 5); set('t2', 13 * w(.10) * am); set('t3', 16 * w(-.05) * am);
    },
    /* s ＝ 身體多長（公尺）；cl ＝ 從哪一個平面跳出來（魔法陣）*/
    up: function (dt, s, a, cl) {
      var q = this, B = q.D.B, M = q.M, i, b, p, c, n, m, x, y, u, X, Y, k = s / 1024, P0 = q.S[0].p.array, ox = 512, oy = 262, j; q.G.visible = a > .002; q.t = (q.t || 0) + dt;
      for (i = 0; i < B.length; i++) { b = B[i]; c = Math.cos(q.A[i]); n = Math.sin(q.A[i]); m = [c, n, -n, c, b[2] - b[2] * c + b[3] * n, b[3] - b[2] * n - b[3] * c]; if (b[1] >= 0) { p = M[b[1]]; m = [p[0] * m[0] + p[2] * m[1], p[1] * m[0] + p[3] * m[1], p[0] * m[2] + p[2] * m[3], p[1] * m[2] + p[3] * m[3], p[0] * m[4] + p[2] * m[5] + p[4], p[1] * m[4] + p[3] * m[5] + p[5]]; } M[i] = m; }
      for (i = 0; i < q.n; i++) { x = q.rx[i]; y = q.ry[i]; X = Y = 0; for (j = 0; j < 4; j++) { u = q.ww[i * 4 + j]; if (u < .004) continue; m = M[q.wi[i * 4 + j]]; X += u * (m[0] * x + m[2] * y + m[4]); Y += u * (m[1] * x + m[3] * y + m[5]); } P0[i * 3] = (X - ox) * k; P0[i * 3 + 1] = -(Y - oy) * k; P0[i * 3 + 2] = q.zz[i] * s * .22; }
      q.S[0].p.needsUpdate = true; q.G.updateMatrixWorld(true);
      /* 殘影 ＝ 剛剛那幾格的樣子（留在原地）*/
      if (q.S.length > 1) { q.H.unshift({ p: new Float32Array(P0), m: q.G.matrixWorld.clone(), t: q.t }); if (q.H.length > 14) q.H.pop(); var iv = new T.Matrix4().copy(q.G.matrixWorld).invert(); q.S.forEach(function (S, z) { if (!z) return; var h = null, w; for (w = 0; w < q.H.length; w++) if (q.t - q.H[w].t >= z * .055) { h = q.H[w]; break; } S.o.visible = !!h; if (!h) return; S.p.array.set(h.p); S.p.needsUpdate = true; S.o.matrixAutoUpdate = false; S.o.matrix.multiplyMatrices(iv, h.m); }); }
      q.S.forEach(function (S, z) { S.m.uniforms.uA.value = a * (z ? .75 / z : 1); if (cl) S.m.uniforms.uPl.value.set(cl[0], cl[1], cl[2], cl[3]); else S.m.uniforms.uPl.value.set(0, 0, 0, -9); });
    },
    off: function () { this.G.visible = false; this.H = []; }
  };

  /* ===== 魔法陣：0 金色太陽、1 冰雪、2 紫色閃電、3 綠葉；立著（ry ＝ 面向哪裡）或躺在地上（lay）===== */
  W.MC = ['#ffd257', '#9fe8ff', '#c08cff', '#8cf0a0'];
  W.Circle = function (e, n) {
    var q = this; q.m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { t: tex('mcir'), uC: new T.Vector2(n % 2, n < 2 ? 1 : 0), uA: 0, uO: 0, uR: 0 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec2 uC;uniform float uA,uO,uR;vec3 cr(vec2 z,float r){float c=cos(r),s=sin(r);z=mat2(c,s,-s,c)*z;z=clamp(z*.5+.5,.003,.997);return texture2D(t,(uC+z)*.5).rgb;}', f: 'vec2 z=vUv*2.-1.;float d=length(z);if(d>1.)discard;vec3 c=d<.545?cr(z,-uR*1.6):cr(z,uR);float sw=smoothstep(uO+.02,uO-.10,d);float rim=exp(-pow((d-uO)*13.,2.))*step(uO,.99);float l=max(c.r,max(c.g,c.b));c=c*c*1.25+c*.35;c+=c*(.5+.5*sin(uTm*9.-d*14.))*.35;c=c*sw+(c+.25)*rim*1.4;float a=clamp(l*sw+rim*.6,0.,1.);gl_FragColor=vec4(c*uA*1.25,a*uA*.72);' })); q.m.depthWrite = false;
    q.o = new T.Mesh(new T.PlaneGeometry(2, 2), q.m); q.o.frustumCulled = false; q.o.renderOrder = 7; q.o.visible = false; e.S.add(q.o); q.n = n;
  };
  /* W.mc(g, 第幾個, {x, y, z, s 半徑, d 幾秒, ry, lay, a, at(圓, 0～1)}) ➜ 自己打開、轉、收掉 */
  W.mc = function (g, n, o) {
    var L = g.mcL = g.mcL || [], q = null, i; for (i = 0; i < L.length; i++) if (!L[i].on && L[i].n === n) q = L[i]; if (!q) { q = new W.Circle(g.e, n); L.push(q); } q.on = 1; var t = 0, D = o.d || 1.4, u = q.m.uniforms, r0 = rnd(0, 6);
    (g.fly1 = g.fly1 || []).push(function (dt) { t += dt; if (o.at) o.at(o, t); var k = t / D; if (k >= 1 || o.off) { q.on = 0; q.o.visible = false; return 0; } var a = Math.min(1, t / .10) * (1 - ss(D - .30, D, t)), z = (o.s || 2) * (U.back ? lerp(.35, 1, U.back(clamp(t / .38, 0, 1))) : 1) * (1 + .25 * ss(D - .30, D, t)); q.o.visible = true; q.o.position.set(o.x, o.y, o.z || 0); if (o.lay) q.o.rotation.set(-PI / 2, 0, 0); else q.o.rotation.set(0, o.ry || 0, 0); q.o.scale.setScalar(z); u.uA.value = a * (o.a || 1); u.uO.value = clamp(t / .34, 0, 1) * 1.12; u.uR.value = r0 + t * (o.rv || 1.5); return 1; });
    return o;
  };

  /* ===== 奔馬巨浪：一張大浪＋五匹馬（馬自己上下跑、浪自己流）===== */
  W.Wave = function (e) {
    var q = this, g = new T.PlaneGeometry(2, 1, 52, 26); q.G = new T.Group(); q.G.visible = false; q.S = [];
    [[-2.5, .80, 1.7, -1.7], [0, 1, 0, 0], [1.7, .74, 3.4, -4.6]].forEach(function (z, i) {
      var m = W.pm(W.shm({ tr: 1, side: T.DoubleSide, u: { t: tex('ultw'), uA: 1, uH: z[2] }, vd: 'uniform float uH;', v: 'float T0=uTm+uH;vec2 I=vec2(uv.x*1024.,(1.-uv.y)*512.);vec2 O=vec2(0.);' +
        'vec2 C[5];C[0]=vec2(320.,310.);C[1]=vec2(505.,262.);C[2]=vec2(615.,318.);C[3]=vec2(745.,262.);C[4]=vec2(880.,318.);for(int i=0;i<5;i++){vec2 d=I-C[i];float w=exp(-dot(d*vec2(1.,1.25),d*vec2(1.,1.25))/11500.);float a=T0*13.+float(i)*1.9;float r=sin(a)*.20;O+=w*(vec2(-d.y,d.x)*r+vec2(0.,-1.)*(cos(a+.7)*15.));}' +
        'float wv=smoothstep(300.,60.,I.x)+smoothstep(400.,500.,I.y)*.6;O+=wv*vec2(sin(T0*5.+I.y*.022)*9.,cos(T0*6.+I.x*.016)*10.);p.xy+=vec2(O.x,-O.y)/512.;wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uA,uH;', f: 'float n=texture2D(uN,vUv*vec2(1.6,1.1)+vec2(-uTm*.9,uH)).r,n2=texture2D(uN,vUv*vec2(4.5,2.8)+vec2(-uTm*1.5,uTm*.3)).g;float fl=smoothstep(.34,.08,vUv.x)+smoothstep(.20,.02,vUv.y);vec2 q=clamp(vUv+vec2(1.,.6)*(n-.5)*.030*fl,.004,.996);vec3 c=texture2D(t,vec2(.002+q.x*.496,q.y)).rgb;float a=texture2D(t,vec2(.502+q.x*.496,q.y)).r,l=dot(c,vec3(.3,.59,.11));vec3 k=c*c*(.98+.30*n)+c*.06;k+=vec3(.55,1.,1.)*smoothstep(.52,.80,n2)*l*.55*a;gl_FragColor=vec4(k*uA*1.10,a*uA*.97);' })); m.depthWrite = false;
      var o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = i === 0 ? 7 : i === 1 ? 9 : 40; o.position.set(z[3] / 5.4, (z[1] - 1) * .34, z[0] / 5.4); o.scale.setScalar(z[1]); q.G.add(o); q.S.push(m);
    }); e.S.add(q.G);
  };

  /* ===== 大招的流程 ===== */
  var HTN = { tiger: 1.62, lion: 1.86, wave: 1.96 }, NM = { tiger: '雷電猛虎！', lion: '火焰獅子！', wave: '奔馬巨浪！' };
  W.ULTS = ['dragon', 'phx', 'tiger', 'lion', 'wave'];
  /* 位階愈高，大招愈多（老師 12/26 訊息 68）：精銳戰士有冰鳥、星際戰士有金龍；最少三種 */
  W.ultOK = function (g) { var i = W.RK && g.rkI !== undefined ? g.rkI : 9; return function (k) { return k === 'dragon' ? i >= 3 : k === 'phx' ? i >= 2 : true; }; };
  var UL0 = P.ult; P.ult = function (b, f) {
    var g = this, k = g.forceU || W.bag('ult', W.ULTS, W.ultOK(g)), fu = g.forceU; if (k === 'dragon' || k === 'phx') { g.forceU = k; UL0.call(g, b, f); g.forceU = fu; return; }
    var p = g.p, e = g.e, c = b.core(), x0 = p.x, y0 = p.y, gp = g.cur && g.cur.gap, by = gp ? gp[2] : p.y, hx = (gp ? gp[0] : p.x) - 3.2, hy = by + 1.9, t = 0, hit = 0, u = g.U = g.U || {}, D0 = g.cam.D, yw = g.cam.yaw, HT = HTN[k], q, wv = k === 'wave', lion = k === 'lion', col = wv ? '#9ff4ff' : lion ? '#ffb04a' : '#9fdcff', C = V(hx - 2.3, by + 1.9, -1.3), ry = PI / 2 - .62, nr = [Math.sin(ry), 0, Math.cos(ry)], cl = [nr[0], 0, nr[2], nr[0] * C.x + nr[2] * C.z];
    p.st = 'mode'; p.on = 0; p.vx = p.vy = 0; p.dir = 1; g.hero.pit = 0; g.hero.fl = 0; g.hero.sq = 0; g.hero.ckOn = 0; g.tw(g.cam, 'D', D0 * (wv ? 1.22 : 1.12), .6); g.tw(g.cam, 'yaw', yw + .14, 1.0); g.wow(NM[k]);
    if (wv) { q = u.w = u.w || new W.Wave(e); W.mc(g, 1, { x: hx - 2.4, y: by + .35, z: .2, s: 3.0, d: 1.2, lay: 1, a: 1.2 }); } else { q = u[k] = u[k] || new W.Spirit(e, k); q.H = []; W.mc(g, lion ? 0 : 2, { x: C.x, y: C.y, z: C.z, s: 2.5, d: 1.35, ry: ry, rv: 2.4, a: 1.15 }); }
    var ro = 0; g.mode = function (dt) {
      t += dt; var m;
      if (wv) { /* 主角站在浪上面 */
        var z = u.wp, hv = hx - 2.4; if (!hit && !u.on) { m = eo(clamp(t / .40, 0, 1)); p.x = lerp(x0, hv, m); p.y = lerp(y0, by + 2.7, m) + Math.sin(t * 6) * .12 * m; g.hero.set(t < .3 ? 'jump' : 'glide'); if (z && z.x - .6 > hv - .25) { u.on = 1; u.x1 = p.x; u.y1 = p.y; u.t1 = t; g.hero.sq = .16; } }
        else if (!hit && t < HT - .22) { m = clamp((t - u.t1) / .16, 0, 1); p.x = lerp(u.x1, z.x - .6, m); p.y = lerp(u.y1, z.y + 2.05, m) + Math.sin(t * 7) * .10; g.hero.set('surf'); }
        else if (!hit) { m = clamp((t - HT + .22) / .22, 0, 1); if (!u.hx0) u.hx0 = [p.x, p.y]; g.hero.set('dash'); p.x = lerp(u.hx0[0], c.x - 1.5, m * m); p.y = lerp(u.hx0[1], c.y - .75, m); g.kick = 1; }
      } else { m = eo(clamp(t / .34, 0, 1)); if (t < HT - .22) { p.x = lerp(x0, hx, m); p.y = lerp(y0, hy, m) + Math.sin(t * 3) * .10; g.hero.set('glide'); } else if (!hit) { m = clamp((t - HT + .22) / .22, 0, 1); m = m * m; g.hero.set('dash'); p.x = lerp(hx, c.x - 1.5, m); p.y = lerp(hy, c.y - .75, m); g.kick = 1; } }
      if (t >= HT && !hit) { hit = 1; u.hx0 = 0; g.mode = null; p.st = 'play'; p.sl = p.slm = .42; g.hero.cn = 0; p.vx = 2; p.vy = 5; p.ez = .7; p.aj = 1; f(k); g.tw(g.cam, 'yaw', yw, 1.6); boomFx(); }
    };
    function boomFx() { var i; if (k === 'tiger') for (i = 0; i < 4; i++) g.after(i * .07, function () { W.fx(e, 'bolt', { x: c.x + rnd(-1.8, 1.8), y: c.y + rnd(.6, 2.4), z: rnd(-.6, 1), s: rnd(5, 7.4), d: .30, a: 1.25, r: rnd(-.4, .4), g0: .9, g1: 1.1 }); }); else if (lion) { W.fx(e, 'pillar', { x: c.x, y: c.y + 1.6, z: -.4, s: 9.6, d: 1.0, a: 1.15, hold: 1, c: '#ff8a2a' }); e.ring({ x: c.x, y: c.y, z: .4 }, 5.2, { c: '#ff9a3a', m: .6 }); for (i = 0; i < 40; i++) e.p(c.x + rnd(-1.4, 1.4), c.y + rnd(-1.4, 1.2), rnd(-.8, 1), rnd(-5, 5), rnd(2, 9), rnd(-1, 2), rnd(.7, 1.5), rnd(.14, .42), lin(pick(['#ff8a2a', '#ffc24a', '#ff5a2a'])).multiplyScalar(1.8), 4, 4, .6); } else for (i = 0; i < 70; i++) e.p(c.x + rnd(-2.4, 1.6), c.y + rnd(-1.8, 1.6), rnd(-1, 1.6), rnd(-3, 9), rnd(2, 10), rnd(-1, 3), rnd(.7, 1.4), rnd(.12, .40), lin(i % 3 ? '#e4feff' : '#8fe8f0').multiplyScalar(1.1), i % 4 ? 0 : 6, 13, .3); }
    u.t = 0; u.wp = null; u.on = 0; g.uc = lin(col);
    /* 光自己的時間（主角落地以後還會繼續跑走）*/
    u.f = function (dt) {
      u.t += dt; var s = u.t, a, i, x, y, z, r, o = q.G, up, d;
      if (wv) {
        d = s < HT ? Math.pow(clamp(s / HT, 0, 1), 1.02) : 1 + (s - HT) * 1.05; x = lerp(hx - 9.2, c.x - 4.2, d); y = by + 1.75 + Math.sin(s * 5) * .10; r = 5.4; a = clamp(s / .18, 0, 1) * (1 - ss(HT + .62, HT + 1.0, s)); o.visible = a > .01; o.position.set(x, y, .5); o.scale.set(r, r, r); o.rotation.set(0, .16, 0); q.S.forEach(function (m) { m.uniforms.uA.value = a; }); u.wp = u.wp || V(); u.wp.set(x - 2.4, y + .10, .5);
        for (i = 0; i < 9; i++) e.p(x + rnd(-5, 5), y - 2.1 + rnd(-.2, .5), rnd(-1.2, 2.2), rnd(1, 8), rnd(1.2, 6), rnd(-.5, 1), rnd(.5, 1.0), rnd(.08, .30), lin(i % 3 ? '#f0ffff' : '#a0eef4').multiplyScalar(1.05), i % 5 ? 0 : 6, 12, .3); if (s > HT + 1.05) { o.visible = false; u.f = null; } return;
      }
      /* 獅子先吼一聲；然後跳出來、跑、撲 */
      var S0 = lion ? .66 : .34, J = clamp((s - .10) / (S0 - .10), 0, 1), run = clamp((s - S0) / (HT - S0), 0, 1), L = lion ? 7.0 : 7.2, ph;
      if (s <= HT) { var a0 = V(C.x + .3, C.y - .1, C.z + .1), a1 = V(hx + (lion ? -.5 : .3), by + 1.62, .8), a2 = V(c.x - 1.0, c.y + .45, 1.9); if (s < S0) { o.position.lerpVectors(a0, a1, J * J * (3 - 2 * J)); o.position.y += Math.sin(J * PI) * .55; } else { r = run * run * .55 + run * .45; o.position.lerpVectors(a1, a2, r); up = ss(.70, 1, run); o.position.y += Math.sin(up * PI) * 1.0; } } else { z = s - HT; o.position.x += dt * (13 + z * 16); o.position.y += dt * (1.5 + z * 9); o.position.z += dt * 1.2; }
      up = s < HT ? ss(.68, .95, run) : 1 - ss(HT, HT + .30, s) * .7; d = lion ? ss(.16, .30, s) * (1 - ss(.56, .70, s)) : ss(HT - .45, HT - .2, s) * .8; ph = (s - S0) * 2.7 + .04; q.pose(s < S0 ? .06 * J : ph, s < S0 ? .30 : lerp(.92, .30, up), { roar: d, up: up });
      r = L * lerp(.46, 1, eo(clamp(s / S0, 0, 1))) * (s > HT ? 1 + (s - HT) * .5 : 1); a = clamp((s - .08) / .12, 0, 1) * (1 - ss(HT + .32, HT + .72, s)); o.rotation.set(0, -.20 - .14 * run, .10 + .24 * up - .10 * Math.sin(ph * TAU) * (1 - up)); q.up(dt, r, a, s < S0 + .22 ? cl : null);
      if (lion && s > .22 && ro < 3 && s > .22 + ro * .14) { ro++; e.ring({ x: o.position.x + 1.6, y: o.position.y + .7, z: o.position.z + .3 }, 2.6 + ro * .9, { c: '#ffb04a', m: .5 }); g.kick = .6; }
      x = o.position.x; y = o.position.y; z = o.position.z; for (i = 0; i < 5; i++) e.p(x + rnd(-L * .5, L * .4), y + rnd(-1.2, .9), z + rnd(-.4, .5), rnd(-4, -.5), lion ? rnd(.6, 3.4) : rnd(-1.6, 1.6), rnd(-.3, .5), rnd(.35, .9), rnd(.10, .34), lin(lion ? pick(['#ff8a2a', '#ffc24a', '#ff5a2a']) : pick(['#8fd4ff', '#d8f2ff', '#5ab4ff'])).multiplyScalar(1.6), lion ? 4 : i % 2 ? 1 : 3, lion ? -.6 : 0, 1);
      if (!lion && s > S0 && Math.random() < dt * 11) W.fx(e, 'bolt', { x: x + rnd(-2, 2), y: y + rnd(-1.3, .4), z: z + .3, s: rnd(1.6, 3), d: .16, a: .9, r: rnd(-1.6, 1.6), g0: .9, g1: 1.05 });
      if (s > HT + .75) { q.off(); u.f = null; }
    };
  };
  var EN0 = P.enter; P.enter = function (z) { var g = this, u = g.U, r; if (u) { if (u.tiger) u.tiger.off(); if (u.lion) u.lion.off(); if (u.w) u.w.G.visible = false; } r = EN0.call(this, z); ['ultt', 'ultl', 'ultw', 'mcir'].forEach(function (n) { tex(n); }); return r; };
})();
