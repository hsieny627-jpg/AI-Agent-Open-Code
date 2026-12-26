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
    var u = { uGy: S.uGy, uK: { value: new T.Vector4(1, 1, 1, 0) } }, sm = '', sn = '', NT = 10 /* 最多幾張圖 */; for (i = 0; i < NT; i++) { u['t' + i] = { value: blank() }; sn += (i ? ',t' : 't') + i; sm += (i ? 'else ' : '') + (i < NT - 1 ? 'if(k<' + (i + .5) + ')' : '') + 'x=texture2D(t' + i + ',vUv);'; } c.u = u;
    c.m = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthTest: !!o.dt, polygonOffset: !!o.dt, polygonOffsetFactor: -1, polygonOffsetUnits: -4000, side: T.DoubleSide, toneMapped: false, vertexShader: 'attribute vec4 aC,aD;varying vec2 vUv;varying vec4 vC,vD;void main(){vUv=uv;vC=aC;vD=aD;gl_Position=projectionMatrix*viewMatrix*vec4(' + (o.bend ? 'w1P(position)' : 'position') + ',1.);}',
      fragmentShader: 'precision highp float;varying vec2 vUv;varying vec4 vC,vD;uniform sampler2D ' + sn + ';uniform vec4 uK;' + W.INV +
        'vec3 hu(vec3 c,float a){a*=6.2831853;const vec3 k=vec3(.57735);float s=sin(a),q=cos(a);return c*q+cross(k,c)*s+k*dot(k,c)*(1.-q);}' +
        'void main(){float k=vD.x;vec4 x;' + sm +
        'if(vD.y>.5){vec3 c=x.rgb*x.a*vC.rgb;if(vD.z>.003)c=mix(c,vec3(1.75),smoothstep(.62,1.,x.a)*vD.z);c*=c*.40+.62;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*vC.a*1.35,clamp(l*1.15,0.,1.)*min(vC.a,1.)*.82);return;}' +
        'if(x.a<.012)discard;vec3 c=x.rgb;if(vD.z>4.5){float a=x.a*vC.a;gl_FragColor=vec4(w1I(clamp(vC.rgb,0.,1.))*a*1.25,a*.72);return;}' +   /* 5 ＝ 只有一種顏色（身體外面那一圈光）*/
        /* 換衣服、頭髮的顏色：皮膚（橘色、不太深）和金色不換 */
        'if(vD.z>.003&&vD.z<1.5){float w=smoothstep(.0,.09,c.b-c.r);vec3 h=hu(c,vD.z);c=mix(c,clamp(h*1.06,0.,1.),w);}else if(vD.z<-.5){c=pow(c,vec3(.74))*1.04;}' +   /* －1 ＝ 黑色的機器人：暗的地方亮一點，看得清楚 */
        /* 2～3 ＝ 發光的地方（很鮮豔的紅、藍）換成別的顏色，金屬不換 */
        'if(vD.z>1.5){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),s0=(mx-mn)/max(mx,.08),w=max(smoothstep(.34,.58,s0)*smoothstep(.30,.52,mx),smoothstep(.12,.28,s0)*smoothstep(.55,.78,mx)*step(c.r,c.b));vec3 h=hu(c,vD.z-2.);float l=dot(h,vec3(.3,.59,.11));h=mix(vec3(l),h,1.0+.9*step(c.r,c.b));c=mix(c,clamp(h*1.08,0.,1.),w);}' +
        'c*=vC.rgb*uK.rgb;c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),uK.a);c=mix(c,vD.w>0.?vec3(1.):vec3(1.,.16,.12),min(abs(vD.w),1.)*.85);float a=x.a*vC.a;gl_FragColor=vec4(w1I(clamp(c,0.,1.))*(1.+max(0.,abs(vD.w)-.4)*1.4)*a,a);}' });
    c.m.blending = T.CustomBlending; c.m.blendSrc = T.OneFactor; c.m.blendDst = T.OneMinusSrcAlphaFactor; c.m.userData.nb = o.bend ? 0 : 1; c.o = new T.Mesh(g, c.m); c.o.frustumCulled = false; c.o.renderOrder = o.ro === undefined ? 10 : o.ro; e.S.add(c.o); c.L = []; c.R = new T.Vector3(1, 0, 0); c.U = new T.Vector3(0, 1, 0); g.setDrawRange(0, 0);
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
  /* 四個角自己給（身體會彎的怪獸）：X ＝ 左下、右下、右上、左上 */
  P.quad4 = function (t, u0, v0, u1, v1, X, r, g, b, a, ad, h, f) { var c = this, A = c.A, k = c.n * 4 * FL, i; if (c.n >= MAX) return; c.n++; for (i = 0; i < 4; i++) { A[k] = X[i * 3]; A[k + 1] = X[i * 3 + 1]; A[k + 2] = X[i * 3 + 2]; A[k + 3] = i === 0 || i === 3 ? u0 : u1; A[k + 4] = i < 2 ? 1 - v1 : 1 - v0; A[k + 5] = r; A[k + 6] = g; A[k + 7] = b; A[k + 8] = a; A[k + 9] = t; A[k + 10] = ad || 0; A[k + 11] = h || 0; A[k + 12] = f || 0; k += FL; } };
  P.end = function () { var c = this, L = c.L, i; c.n = 0; L.sort(function (p, q) { return p.z - q.z || p.i - q.i; }); for (i = 0; i < L.length; i++) L[i].f.call(c, L[i].a, L[i].b); c.ib.updateRange.offset = 0; c.ib.updateRange.count = c.n * 4 * FL; c.ib.needsUpdate = true; c.g.setDrawRange(0, c.n * 6); };
  P.kill = function () { this.e.S.remove(this.o); this.g.dispose(); this.m.dispose(); this.TX.forEach(function (t) { t.dispose(); }); };

  /* ===== 機器人（老師的圖切成一片一片，有轉軸）===== rd/bots.webp、bots.json；o.a ＝ {零件: 轉多少（弧度）}、o.d ＝ {零件: [往右, 往上]}（切圖的格子） */
  W.Puppet = function (J, k) { var q = this, s = J[k]; q.k = J.k; q.w = s.w; q.h = s.h; q.L = s.p.map(function (p) { return { n: p[0], up: p[1], px: p[2][0], py: p[2][1], x: p[3][0], y: p[3][1], r: p[4] }; }); q.N = {}; q.L.forEach(function (p) { q.N[p.n] = p; }); q.M = {}; };
  /* 三種機器人（老師的圖）：一格幾公尺、腳底在切圖哪裡、身體中間、多高、影子多寬、飄多高；點 ＝ 頭、手、腳在切圖的哪裡 */
  W.BOT = { bld: { s: 2.35 / 740, ox: 390, oy: 748, cx: 420, cy: 330, h: 2.3, sw: 1.1, pt: { hd: ['hd', 318, 118], to: ['bd', 380, 250], hip: ['bd', 450, 360], hR: ['anl', 200, 400], hL: ['af', 180, 400], fR: ['lfl', 300, 690], fL: ['lnl', 570, 735] } },
    eye: { s: 1.75 / 640, ox: 330, oy: 640, cx: 290, cy: 330, h: 1.7, sw: .9, fly: 1.15, pt: { hd: ['bd', 150, 330], to: ['bd', 280, 330], hip: ['bd', 330, 380], hR: ['w1', 380, 90], hL: ['f1', 300, 100], fR: ['bd', 250, 540], fL: ['bd', 420, 500] } },
    tnk: { s: 2.15 / 740, ox: 385, oy: 712, cx: 420, cy: 420, h: 2.1, sw: 1.35, pt: { hd: ['hd', 300, 195], to: ['bd', 420, 300], hip: ['bd', 420, 420], hR: ['cn', 60, 75], hL: ['an', 300, 440], fR: ['tr', 180, 690], fL: ['tr', 600, 690] } } };
  /* 機器人的姿勢：t 時間、run 跑、hk 被打（1➜0）、at 攻擊幾秒了（－1 ＝ 沒有）、air 在空中（手腳垂著晃）➜ 寫進 f.A f.D f.oy2 */
  W.botPose = function (f, k, t, run, hk, at, air) {
    var A = f.A = f.A || {}, s = Math.sin, PI = Math.PI, io = function (k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }, lerp = function (a, b, k) { return a + (b - a) * k; }, p = run ? t * 11 : 0;
    if (k === 'bld') { var c = s(p), d = s(p + PI), i0 = s(t * 2.2); A.lnu = run ? c * .55 + .08 : i0 * .02; A.lnl = run ? Math.max(0, -s(p + .9)) * -.75 : -i0 * .02; A.lfu = run ? d * .55 + .08 : -i0 * .02; A.lfl = run ? Math.max(0, -s(p + PI + .9)) * -.75 : 0; A.bd = (run ? -.12 : i0 * .015) + hk * .35; f.oy2 = run ? Math.abs(c) * -22 : i0 * 4; A.hd = -A.bd * .6 + s(t * 1.3) * .05; A.wu = s(t * 7) * .05 - .04; A.wl = -s(t * 7) * .06; A.wf = A.wu; A.wg = A.wl; A.anu = run ? -d * .3 : i0 * .05; A.anl = run ? -d * .5 - .2 : i0 * .06; A.af = run ? -c * .5 : -i0 * .05; if (at >= 0) { var q = at < .3 ? -io(at / .3) * 1.5 : at < .42 ? lerp(-1.5, 1.1, (at - .3) / .12) : lerp(1.1, 0, Math.min(1, (at - .42) / .38)); A.anl = q; A.anu = q * .4; A.bd = q * .16; A.af = q * .5; } if (air) { A.lnu = .5 + s(t * 6) * .15; A.lnl = -.5; A.lfu = .3 + s(t * 6 + 1) * .15; A.lfl = -.4; A.anu = -.6 + s(t * 7) * .2; A.anl = -.5; A.af = -.7 + s(t * 7 + 1) * .2; A.hd = .3; } }
    else if (k === 'eye') { var w = s(t * 15); A.w1 = w * .16; A.w2 = w * .13 + .03; A.w3 = s(t * 5) * .04; A.w4 = -w * .14; A.w5 = -w * .18; A.f1 = w * .12; A.bd = s(t * 1.7) * .06 + hk * .4 + (run ? -.16 : 0) + (at >= 0 && at < .5 ? -.25 * s(at / .5 * PI) : 0); f.oy2 = 0; }
    else { A.cn = s(t * 1.1) * .03; A.bd = s(t * 2.1) * .012 + hk * .10; A.hd = s(t * 1.4) * .06; A.an = s(t * 1.8) * .05; f.D = { cn: [at >= 0 && at < .5 ? 42 * (1 - at / .5) : 0, 0], bd: [run ? s(t * 40) * 2 : 0, run ? s(t * 47) * 3 : 0] }; f.oy2 = 0; if (air) { A.cn = .12; A.hd = .2; } }
  };
  /* 發條巨龍的姿勢（大螢幕、平板一起用）：d ＝ {t, dn 掉下來, f 被打, jaw jT 嘴巴, hr hT 頭, kt ks 鑰匙, rage 生氣} ➜ 寫進 d.A d.S d.by */
  W.drgPose = function (d, dt) {
    var A = d.A, S = d.S, s = Math.sin, t = d.t, F = t * (d.dn ? 1.2 : 4.1), w = s(F), k = d.dn ? .25 : 1; d.jaw += (d.jT - d.jaw) * Math.min(1, dt * 9); d.hr += (d.hT - d.hr) * Math.min(1, dt * 7);
    A.w1 = -.06 - .15 * w * k + (d.dn ? .34 : 0); A.w2 = -.02 - .19 * s(F - .8) * k + (d.dn ? .30 : 0); S.w2 = [1, 1 - .10 * (1 + s(F - .3)) * k, .15]; A.wl = .06 + .21 * w * k - (d.dn ? .40 : 0); S.wl = [1, 1 - .10 * (1 + w) * k, -.2]; d.by = d.dn ? 0 : -.19 * w;
    A.bd = .018 * s(t * 1.2) + d.f * .035; A.hd = -A.bd + d.hr + .045 * s(t * 1.35) - d.f * .10; A.jw = d.jaw + .03 * s(t * 2.3); A.t1 = .07 * s(t * 1.7) - (d.tw || 0) * .5; A.t2 = .17 * s(t * 1.7 - .8) - (d.tw || 0) * .9; A.ff = .08 * s(t * 1.5 + 1) + (d.cl || 0) * .9; A.fu = .06 * s(t * 1.6) + (d.cl2 || 0) * .7; A.fl = .09 * s(t * 1.6 - .5) - (d.cl2 || 0) * .5; A.bn = .05 * s(t * 1.4); A.bf = .05 * s(t * 1.4 + .7);
    d.kt += dt * (d.dn ? .4 : 2.4 + d.rage * 2.2) * d.ks; S.ky = [Math.cos(d.kt), 1, .29];
  };
  /* 算每一片在哪裡：[a b c d e f]（切圖的格子，y 往下）*/
  W.Puppet.prototype.mat = function (n, A, D) { var q = this, p = q.N[n], m = q.M[n], r, c, s, dx = 0, dy = 0; if (m) return m; r = A[n] || 0; c = Math.cos(r); s = Math.sin(r); if (D && D[n]) { dx = D[n][0]; dy = D[n][1]; } m = [c, s, -s, c, 0, 0]; if (q.S && q.S[n]) { var z = q.S[n], cz = Math.cos(z[2] || 0), sz = Math.sin(z[2] || 0), a = cz * cz * z[0] + sz * sz * z[1], b = cz * sz * (z[0] - z[1]), d = sz * sz * z[0] + cz * cz * z[1]; m = [c * a - s * b, s * a + c * b, c * b - s * d, s * b + c * d, 0, 0]; } m[4] = p.px - m[0] * p.px - m[2] * p.py + dx; m[5] = p.py - m[1] * p.px - m[3] * p.py + dy; if (p.up) { var u = q.mat(p.up, A, D), wv = D && D.wv; if (wv && p.up === wv.n) { var a4 = wv.at(p.px, p.py); u = [u[0] * a4[0] + u[2] * a4[1], u[1] * a4[0] + u[3] * a4[1], u[0] * a4[2] + u[2] * a4[3], u[1] * a4[2] + u[3] * a4[3], u[0] * a4[4] + u[2] * a4[5] + u[4], u[1] * a4[4] + u[3] * a4[5] + u[5]]; } m = [u[0] * m[0] + u[2] * m[1], u[1] * m[0] + u[3] * m[1], u[0] * m[2] + u[2] * m[3], u[1] * m[2] + u[3] * m[3], u[0] * m[4] + u[2] * m[5] + u[4], u[1] * m[4] + u[3] * m[5] + u[5]]; } q.M[n] = m; return m; };
  /* 切圖上的一點，現在在世界的哪裡（畫完以後才可以問）*/
  W.Puppet.prototype.pt = function (n, x, y, c, o) { var m = this.M[n], wv = o.D && o.D.wv; if (wv && n === wv.n) { var a4 = wv.map(x, y); x = a4[0]; y = a4[1]; } var X = m[0] * x + m[2] * y + m[4] - o.ox, Y = -(m[1] * x + m[3] * y + m[5] - o.oy), cr, sr, t; if (o.rot) { cr = Math.cos(o.rot); sr = Math.sin(o.rot); t = X * cr - Y * sr; Y = X * sr + Y * cr; X = t; } X *= o.s * (o.sg !== undefined ? o.sg : o.fl ? -1 : 1); Y *= o.s; return [o.x + c.R.x * X + c.U.x * Y, o.y + c.R.y * X + c.U.y * Y, o.z + c.R.z * X + c.U.z * Y]; };
  /* 會彎的長身體（深海龍）：一片切成很多直條，每一條跟著 D.wv 彎 */
  function strip(q, c, t, o, p, m, s, sg, cr, sr) {
    var wv = o.D.wv, n = wv.nx, K = q.k, W0 = p.r[2] / K, H0 = p.r[3] / K, gr = o.gr || 0, R = c.R, Up = c.U, u0 = p.r[0] / o.TW, u1 = (p.r[0] + p.r[2]) / o.TW, v0 = p.r[1] / o.TH, v1 = (p.r[1] + p.r[3]) / o.TH, L = [], j, k, x, a, X, Y, tx; if (o.a !== undefined && o.a <= .01) return;
    for (j = 0; j <= n; j++) for (k = 0; k < 2; k++) { x = p.x - gr + (W0 + gr * 2) * j / n; a = wv.map(x, k ? p.y + H0 + gr : p.y - gr); X = m[0] * a[0] + m[2] * a[1] + m[4] - o.ox; Y = -(m[1] * a[0] + m[3] * a[1] + m[5] - o.oy); if (o.rot) { tx = X * cr - Y * sr; Y = X * sr + Y * cr; X = tx; } X *= s * sg; Y *= s; L.push(o.x + R.x * X + Up.x * Y, o.y + R.y * X + Up.y * Y, o.z + R.z * X + Up.z * Y); }
    for (j = 0; j < n; j++) { k = j * 6; c.quad4(t, u0 + (u1 - u0) * j / n, v0, u0 + (u1 - u0) * (j + 1) / n, v1, [L[k + 3], L[k + 4], L[k + 5], L[k + 9], L[k + 10], L[k + 11], L[k + 6], L[k + 7], L[k + 8], L[k], L[k + 1], L[k + 2]], o.r === undefined ? 1 : o.r, o.g === undefined ? 1 : o.g, o.b === undefined ? 1 : o.b, o.a === undefined ? 1 : o.a, 0, o.h || 0, o.f || 0); }
  }
  /* c ＝ W.Crowd、t ＝ 第幾張圖、o ＝ {x y z（腳底）, s 一格幾公尺, fl 1 ＝ 面向右（圖是面向左的）, rot 整隻轉, ox oy 腳底在切圖的哪裡, A D, a 透明, f 閃, r g b, bx 飛散 {零件: [x,y,轉, 透明]}, on 只畫這些零件 {名字: 1} , TW TH 圖多大} */
  W.Puppet.prototype.draw = function (c, t, o) {
    var q = this, R = c.R, Up = c.U, s = o.s, sg = o.sg !== undefined ? o.sg : o.fl ? -1 : 1, i, p, m, K = q.k, cr = Math.cos(o.rot || 0), sr = Math.sin(o.rot || 0); q.M = {}; q.S = o.S;
    for (i = 0; i < q.L.length; i++) {
      p = q.L[i]; if (o.on && !o.on[p.n]) continue; m = q.mat(p.n, o.A || {}, o.D); if (o.D && o.D.wv && p.n === o.D.wv.n) { strip(q, c, t, o, p, m, s, sg, cr, sr); continue; } var w = p.r[2] / K / 2, h = p.r[3] / K / 2, cx = p.x + w, cy = p.y + h; if (o.gr) { w += o.gr; h += o.gr; } var X = m[0] * cx + m[2] * cy + m[4] - o.ox, Y = -(m[1] * cx + m[3] * cy + m[5] - o.oy), ax = m[0] * w, ay = -m[1] * w, bx = -m[2] * h, by = m[3] * h, a = o.a === undefined ? 1 : o.a, B = o.bx && o.bx[p.n], tx, ty;
      /* 整隻轉 */
      if (o.rot) { tx = X * cr - Y * sr; ty = X * sr + Y * cr; X = tx; Y = ty; tx = ax * cr - ay * sr; ty = ax * sr + ay * cr; ax = tx; ay = ty; tx = bx * cr - by * sr; ty = bx * sr + by * cr; bx = tx; by = ty; }
      if (B) { X += B[0]; Y += B[1]; var bc = Math.cos(B[2]), bs = Math.sin(B[2]); tx = ax * bc - ay * bs; ty = ax * bs + ay * bc; ax = tx; ay = ty; tx = bx * bc - by * bs; ty = bx * bs + by * bc; bx = tx; by = ty; a *= B[3]; } if (a <= .01) continue;
      X *= s * sg; Y *= s; ax *= s * sg; ay *= s; bx *= s * sg; by *= s;
      c.quad(t, p.r[0] / o.TW, p.r[1] / o.TH, (p.r[0] + p.r[2]) / o.TW, (p.r[1] + p.r[3]) / o.TH, o.x + R.x * X + Up.x * Y, o.y + R.y * X + Up.y * Y, o.z + R.z * X + Up.z * Y, R.x * ax + Up.x * ay, R.y * ax + Up.y * ay, R.z * ax + Up.z * ay, R.x * bx + Up.x * by, R.y * bx + Up.y * by, R.z * bx + Up.z * by, o.r === undefined ? 1 : o.r, o.g === undefined ? 1 : o.g, o.b === undefined ? 1 : o.b, a, 0, o.h || 0, o.f || 0);
    }
  };
})();
