/* world1/crowd.js — 一次畫一大群（老師 2026-12-26 訊息 55、60：全班一起打怪獸）
   W.Crowd(e)：全部的主角、機器人、影子、光、號碼牌，都放進同一個「大方塊清單」，一次畫完 ➜ 28 個主角＋40 隻機器人也不會卡
   c.t(圖的網址或畫布) ➜ 第幾張圖（最多 8 張）；每一格先 c.go()，再一直 c.q(…)，最後 c.end()
   c.q(圖, u0,v0,u1,v1, x,y,z, 右邊的向量 rx,ry,rz, 上面的向量 ux,uy,uz, {r g b a h f ad}, sortZ)：四個角 ＝ 中心 ± 右 ± 上；ad 0 ＝ 一般、1 ＝ 加光；h ＝ 換顏色（0～1，皮膚不換）；f ＝ 閃白／閃紅 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, lin = U.lin, MAX = 2600, FL = 13;
  W.Crowd = function (e, o) {
    var c = this, i, ix = new Uint16Array(MAX * 6), g = c.g = new T.BufferGeometry(), S = W.sh; o = o || {}; c.e = e; c.n = 0; c.A = new Float32Array(MAX * 4 * FL); c.TX = []; for (i = 0; i < MAX; i++) { var a = i * 4, b = i * 6; ix[b] = a; ix[b + 1] = a + 1; ix[b + 2] = a + 2; ix[b + 3] = a; ix[b + 4] = a + 2; ix[b + 5] = a + 3; }
    c.ib = new T.InterleavedBuffer(c.A, FL); c.ib.setUsage(T.DynamicDrawUsage); g.setAttribute('position', new T.InterleavedBufferAttribute(c.ib, 3, 0)); g.setAttribute('uv', new T.InterleavedBufferAttribute(c.ib, 2, 3)); g.setAttribute('aC', new T.InterleavedBufferAttribute(c.ib, 4, 5)); g.setAttribute('aD', new T.InterleavedBufferAttribute(c.ib, 4, 9)); g.setIndex(new T.BufferAttribute(ix, 1));
    var u = { uGy: S.uGy, uK: { value: new T.Vector4(1, 1, 1, 0) } }, sm = ''; for (i = 0; i < 8; i++) { u['t' + i] = { value: blank() }; sm += (i ? 'else ' : '') + (i < 7 ? 'if(k<' + (i + .5) + ')' : '') + 'x=texture2D(t' + i + ',vUv);'; } c.u = u;
    c.m = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide, toneMapped: false, vertexShader: 'attribute vec4 aC,aD;varying vec2 vUv;varying vec4 vC,vD;void main(){vUv=uv;vC=aC;vD=aD;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: 'precision highp float;varying vec2 vUv;varying vec4 vC,vD;uniform sampler2D t0,t1,t2,t3,t4,t5,t6,t7;uniform vec4 uK;' + W.INV +
        'vec3 hu(vec3 c,float a){a*=6.2831853;const vec3 k=vec3(.57735);float s=sin(a),q=cos(a);return c*q+cross(k,c)*s+k*dot(k,c)*(1.-q);}' +
        'void main(){float k=vD.x;vec4 x;' + sm +
        'if(vD.y>.5){vec3 c=x.rgb*x.a*vC.rgb;c*=c*.40+.62;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*vC.a*1.35,clamp(l*1.15,0.,1.)*min(vC.a,1.)*.82);return;}' +
        'if(x.a<.012)discard;vec3 c=x.rgb;' +
        /* 換衣服、頭髮的顏色：皮膚（橘色、不太深）和金色不換 */
        'if(vD.z>.003){float w=smoothstep(.0,.09,c.b-c.r);vec3 h=hu(c,vD.z);c=mix(c,clamp(h*1.06,0.,1.),w);}else if(vD.z<-.5){c=pow(c,vec3(.74))*1.04;}' +   /* －1 ＝ 黑色的機器人：暗的地方亮一點，看得清楚 */
        'c*=vC.rgb*uK.rgb;c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),uK.a);c=mix(c,vD.w>0.?vec3(1.):vec3(1.,.16,.12),min(abs(vD.w),1.)*.85);float a=x.a*vC.a;gl_FragColor=vec4(w1I(clamp(c,0.,1.))*(1.+max(0.,abs(vD.w)-.4)*1.4)*a,a);}' });
    c.m.blending = T.CustomBlending; c.m.blendSrc = T.OneFactor; c.m.blendDst = T.OneMinusSrcAlphaFactor; c.m.userData.nb = 1; c.o = new T.Mesh(g, c.m); c.o.frustumCulled = false; c.o.renderOrder = o.ro === undefined ? 10 : o.ro; e.S.add(c.o); c.L = []; c.R = new T.Vector3(1, 0, 0); c.U = new T.Vector3(0, 1, 0); g.setDrawRange(0, 0);
  };
  var BL = null; function blank() { if (!BL) { BL = new T.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1, T.RGBAFormat); BL.needsUpdate = true; } return BL; }
  var P = W.Crowd.prototype;
  P.t = function (src, o) {
    var c = this, k = c.TX.length, t = new T.Texture(); o = o || {}; t.colorSpace = o.srgb ? T.SRGBColorSpace : T.NoColorSpace; t.premultiplyAlpha = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; c.TX.push(t); c.u['t' + k].value = t; t.ok = 0;
    if (src.getContext) { t.image = src; t.needsUpdate = true; t.ok = 1; return k; } var i = new Image(); i.onload = function () { t.image = i; t.needsUpdate = true; t.ok = 1; try { c.e.R.initTexture(t); } catch (e) { } }; i.onerror = function () { E3.fail = (E3.fail || 0) + 1; }; i.src = src; return k;
  };
  P.ready = function () { return this.TX.every(function (t) { return t.ok; }); };
  /* 每一格開始：鏡頭的右邊、上面 */
  P.go = function () { var m = this.e.cam[0].matrixWorld.elements; this.R.set(m[0], m[1], m[2]); this.U.set(m[4], m[5], m[6]); this.L.length = 0; };
  /* 加一群（一個角色 ＝ 一群）：f(加方塊的函式) 會照順序畫；z ＝ 腳在哪裡（愈小 ＝ 愈後面，先畫）*/
  P.add = function (z, f, a, b) { this.L.push({ z: z, f: f, a: a, b: b, i: this.L.length }); };
  P.quad = function (t, u0, v0, u1, v1, x, y, z, rx, ry, rz, ux, uy, uz, r, g, b, a, ad, h, f) {
    var c = this, A = c.A, k = c.n * 4 * FL, i; if (c.n >= MAX) return; c.n++;
    for (i = 0; i < 4; i++) { var sx = i === 0 || i === 3 ? -1 : 1, sy = i < 2 ? -1 : 1; A[k] = x + rx * sx + ux * sy; A[k + 1] = y + ry * sx + uy * sy; A[k + 2] = z + rz * sx + uz * sy; A[k + 3] = sx < 0 ? u0 : u1; A[k + 4] = sy < 0 ? 1 - v1 : 1 - v0; A[k + 5] = r; A[k + 6] = g; A[k + 7] = b; A[k + 8] = a; A[k + 9] = t; A[k + 10] = ad || 0; A[k + 11] = h || 0; A[k + 12] = f || 0; k += FL; }
  };
  P.end = function () { var c = this, L = c.L, i; c.n = 0; L.sort(function (p, q) { return p.z - q.z || p.i - q.i; }); for (i = 0; i < L.length; i++) L[i].f.call(c, L[i].a, L[i].b); c.ib.updateRange.offset = 0; c.ib.updateRange.count = c.n * 4 * FL; c.ib.needsUpdate = true; c.g.setDrawRange(0, c.n * 6); };
  P.kill = function () { this.e.S.remove(this.o); this.g.dispose(); this.m.dispose(); this.TX.forEach(function (t) { t.dispose(); }); };

  /* ===== 機器人（老師的圖切成一片一片，有轉軸）===== rd/bots.webp、bots.json；o.a ＝ {零件: 轉多少（弧度）}、o.d ＝ {零件: [往右, 往上]}（切圖的格子） */
  W.Puppet = function (J, k) { var q = this, s = J[k]; q.k = J.k; q.w = s.w; q.h = s.h; q.L = s.p.map(function (p) { return { n: p[0], up: p[1], px: p[2][0], py: p[2][1], x: p[3][0], y: p[3][1], r: p[4] }; }); q.N = {}; q.L.forEach(function (p) { q.N[p.n] = p; }); q.M = {}; };
  /* 算每一片在哪裡：[a b c d e f]（切圖的格子，y 往下）*/
  W.Puppet.prototype.mat = function (n, A, D) { var q = this, p = q.N[n], m = q.M[n], r, c, s, dx = 0, dy = 0; if (m) return m; r = A[n] || 0; c = Math.cos(r); s = Math.sin(r); if (D && D[n]) { dx = D[n][0]; dy = D[n][1]; } m = [c, s, -s, c, p.px - c * p.px + s * p.py + dx, p.py - s * p.px - c * p.py + dy]; if (p.up) { var u = q.mat(p.up, A, D); m = [u[0] * m[0] + u[2] * m[1], u[1] * m[0] + u[3] * m[1], u[0] * m[2] + u[2] * m[3], u[1] * m[2] + u[3] * m[3], u[0] * m[4] + u[2] * m[5] + u[4], u[1] * m[4] + u[3] * m[5] + u[5]]; } q.M[n] = m; return m; };
  /* c ＝ W.Crowd、t ＝ 第幾張圖、o ＝ {x y z（腳底）, s 一格幾公尺, fl 1 ＝ 面向右（圖是面向左的）, rot 整隻轉, ox oy 腳底在切圖的哪裡, A D, a 透明, f 閃, r g b, bx 飛散 {零件: [x,y,轉, 透明]} , TW TH 圖多大} */
  W.Puppet.prototype.draw = function (c, t, o) {
    var q = this, R = c.R, Up = c.U, s = o.s, sg = o.fl ? -1 : 1, i, p, m, K = q.k, cr = Math.cos(o.rot || 0), sr = Math.sin(o.rot || 0); q.M = {};
    for (i = 0; i < q.L.length; i++) {
      p = q.L[i]; m = q.mat(p.n, o.A || {}, o.D); var w = p.r[2] / K / 2, h = p.r[3] / K / 2, cx = p.x + w, cy = p.y + h, X = m[0] * cx + m[2] * cy + m[4] - o.ox, Y = -(m[1] * cx + m[3] * cy + m[5] - o.oy), ax = m[0] * w, ay = -m[1] * w, bx = -m[2] * h, by = m[3] * h, a = o.a === undefined ? 1 : o.a, B = o.bx && o.bx[p.n], tx, ty;
      /* 整隻轉 */
      if (o.rot) { tx = X * cr - Y * sr; ty = X * sr + Y * cr; X = tx; Y = ty; tx = ax * cr - ay * sr; ty = ax * sr + ay * cr; ax = tx; ay = ty; tx = bx * cr - by * sr; ty = bx * sr + by * cr; bx = tx; by = ty; }
      if (B) { X += B[0]; Y += B[1]; var bc = Math.cos(B[2]), bs = Math.sin(B[2]); tx = ax * bc - ay * bs; ty = ax * bs + ay * bc; ax = tx; ay = ty; tx = bx * bc - by * bs; ty = bx * bs + by * bc; bx = tx; by = ty; a *= B[3]; } if (a <= .01) continue;
      X *= s * sg; Y *= s; ax *= s * sg; ay *= s; bx *= s * sg; by *= s;
      c.quad(t, p.r[0] / o.TW, p.r[1] / o.TH, (p.r[0] + p.r[2]) / o.TW, (p.r[1] + p.r[3]) / o.TH, o.x + R.x * X + Up.x * Y, o.y + R.y * X + Up.y * Y, o.z + R.z * X + Up.z * Y, R.x * ax + Up.x * ay, R.y * ax + Up.y * ay, R.z * ax + Up.z * ay, R.x * bx + Up.x * by, R.y * bx + Up.y * by, R.z * bx + Up.z * by, o.r === undefined ? 1 : o.r, o.g === undefined ? 1 : o.g, o.b === undefined ? 1 : o.b, a, 0, o.h || 0, o.f || 0);
    }
  };
})();
