/* world1/cape.js — 披風：真的布，會飄、會跟著轉、不會穿過腿（從 foes.js 搬出來，反派和位階戰袍共用）
   W.Cape(su, c)：su ＝ 誰的身體（骨頭在哪裡）；me.fl ＝ 1 ➜ 地面 ＝ 主角腳下（戰袍用；反派的地面 ＝ 0）。放在 rig.js 後面，foes.js、robe.js 前面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, clamp = U.clamp, lerp = U.lerp;

  /* ===== 披風：NK 直排 ✕ NR 橫排的布 ===== c ＝ {t 圖, top [[x,y,z]…]（立體檔的座標，跟著胸口）, w [每一排多寬], len 多長, inn 裡面的顏色, uv [左上x, 右上x, 左下x, 右下x]} */
  W.Cape = function (su, c) {
    var me = this, h = su.h, NK = c.top.length, NR = 13, n = NK * NR, I = [], uv = [], r, k, P = me.P = []; me.su = su; me.c = c; me.NK = NK; me.NR = NR; me.sg = c.len / (NR - 1); me.init = 0;
    for (r = 0; r < NR; r++) for (k = 0; k < NK; k++) { var f = k / (NK - 1), v = r / (NR - 1), a = lerp(c.uv[0], c.uv[2], v), b = lerp(c.uv[1], c.uv[3], v); P.push({ p: V(), q: V() }); uv.push(lerp(b, a, f), lerp(.012, .995, v)); if (r < NR - 1 && k < NK - 1) { var i = r * NK + k; I.push(i, i + 1, i + NK, i + 1, i + NK + 1, i + NK); } }
    var g = me.g = new T.BufferGeometry(); me.ps = new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage); me.nm = new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage); g.setAttribute('position', me.ps); g.setAttribute('normal', me.nm); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('aX', new T.BufferAttribute(new Uint8Array(n * 2), 2, true)); g.setIndex(I);
    var m1 = new T.DataTexture(new Uint8Array([40, 70, 0, 255]), 1, 1); m1.needsUpdate = true; var tx = new T.TextureLoader().load(W.HDIR + c.t + '.webp'); tx.flipY = false; tx.colorSpace = T.NoColorSpace; tx.anisotropy = 4; tx.premultiplyAlpha = false;
    var m = me.m = W.toon(0, { c: tx, m: m1, n: W.flatN() }, su.K, { at: '.42', br: c.br || '1.05', ht: su.G.ht }); m.fragmentShader = m.fragmentShader.replace('#ifdef EVIL', 'if(!gl_FrontFacing)a=vec3(' + c.inn.map(function (z) { return z.toFixed(3); }).join(',') + ')*(.50+c.r*1.3);\nelse a=mix(vec3(dot(a,vec3(.34))),a,.75+.9*smoothstep(.06,.22,c.r-c.b))*mix(vec3(.72,.80,1.06),vec3(1.5,1.3,1.05),smoothstep(.06,.22,c.r-c.b));\n#ifdef EVIL'); var o = me.o = new T.Mesh(g, m); o.frustumCulled = false; o.castShadow = true; h.e.S.add(o); me.t1 = V(); me.t2 = V(); me.t3 = V(); me.W0 = c.top.map(function () { return V(); });
    me.cap = [['hips', 'torso', .20, .23], ['torso', 'head', .22, .12], ['ulL', 'llL', .125, .10], ['llL', 'ftL', .10, .085], ['ulR', 'llR', .125, .10], ['llR', 'ftR', .10, .085]].map(function (q) { return { a: q[0], b: q[1], r: q[2], s: q[3], A: V(), B: V() }; });
  };
  var CP = W.Cape.prototype; CP.kill = function () { this.su.h.e.S.remove(this.o); this.g.dispose(); };
  CP.up = function (dt, t) {
    var e0, me = this, su = me.su, h = su.h, c = me.c, NK = me.NK, NR = me.NR, P = me.P, sg = me.sg, hs = h.root.scale.y || 1, t1 = me.t1, t2 = me.t2, t3 = me.t3, W0 = me.W0, p0 = su.p0.torso, o = su.pt.torso, st = 3, d2 = Math.min(dt, .034) / st, i, k, r, s, q, n, it, back = me.nn = me.nn || V(), fy = (me.fl ? h.y || 0 : 0) + .02; me.o.visible = h.root.visible; if (!h.root.visible) { me.init = 0; return; }
    c.top.forEach(function (z, i) { W0[i].set(z[0] - p0.x, z[1] - p0.y, z[2] - p0.z).applyMatrix4(o.matrixWorld); }); back.set(0, 0, -1).transformDirection(o.matrixWorld); me.cap.forEach(function (q) { q.A.setFromMatrixPosition(su.pt[q.a].matrixWorld); q.B.setFromMatrixPosition(su.pt[q.b].matrixWorld); }); k = NK >> 1; if (me.init) { t1.subVectors(W0[k], P[k].p); e0 = t1.length(); var mxs = .10 * hs; if (e0 > mxs) { t1.multiplyScalar(1 - mxs / e0); for (i = 0; i < P.length; i++) { P[i].p.add(t1); P[i].q.add(t1); } } }
    if (!me.init) for (r = 0; r < NR; r++) for (k = 0; k < NK; k++) { q = P[r * NK + k]; q.p.copy(W0[k]).addScaledVector(back, r * sg * .16 * hs); q.p.y -= r * sg * .97 * hs; q.q.copy(q.p); }
    for (s = 0; s < st; s++) {
      var dr = Math.pow(.10, d2); for (r = 1; r < NR; r++) for (k = 0; k < NK; k++) { q = P[r * NK + k]; t1.copy(q.p); var f = r / (NR - 1), gu = Math.sin(t * 2.7 - r * .55 + k * .5) + .6 * Math.sin(t * 4.3 - r * .8 - k * .7); q.p.x += (q.p.x - q.q.x) * dr + (back.x * (1.6 + gu * 1.1) * f + (c.wd || 0) * f) * d2 * d2 * 4; q.p.y += (q.p.y - q.q.y) * dr + (-10.5 + gu * .5) * d2 * d2 * 1.5; q.p.z += (q.p.z - q.q.z) * dr + back.z * (1.6 + gu * 1.1) * f * d2 * d2 * 4; q.q.copy(t1); }
      for (it = 0; it < 5; it++) {
        for (k = 0; k < NK; k++) P[k].p.copy(W0[k]);
        for (r = 1; r < NR; r++) for (k = 0; k < NK; k++) {
          q = P[r * NK + k]; n = P[(r - 1) * NK + k]; t2.subVectors(q.p, n.p); var ln = t2.length() || .001, e = (ln - sg * hs) / ln; if (r === 1) q.p.addScaledVector(t2, -e); else { q.p.addScaledVector(t2, -e * .55); n.p.addScaledVector(t2, e * .45); }
          if (r > 1) { n = P[(r - 2) * NK + k]; t2.subVectors(q.p, n.p); ln = t2.length() || .001; var mn = sg * hs * 1.80; if (ln < mn) q.p.addScaledVector(t2, (mn - ln) / ln * .28); }
          if (k) { n = P[r * NK + k - 1]; t2.subVectors(q.p, n.p); ln = t2.length() || .001; var rw = lerp(c.w[0], c.w[1], r / (NR - 1)) / (NK - 1) * hs; e = (ln - rw) / ln * .48; q.p.addScaledVector(t2, -e); n.p.addScaledVector(t2, e); }
        }
        if (it > 2) for (r = 1; r < NR; r++) for (k = 0; k < NK; k++) { q = P[r * NK + k]; for (i = 0; i < me.cap.length; i++) { var C = me.cap[i]; t2.subVectors(C.B, C.A); t3.subVectors(q.p, C.A); var u = clamp(t3.dot(t2) / (t2.lengthSq() || 1), 0, 1); t3.copy(C.A).addScaledVector(t2, u); t2.subVectors(q.p, t3); var dd = t2.length(), RR = lerp(C.r, C.s, u) * hs; if (dd < RR && dd > 1e-4) q.p.addScaledVector(t2, (RR - dd) / dd); } if (q.p.y < fy) q.p.y = fy; }
      }
    }
    var A = me.ps.array, N = me.nm.array; for (r = 0; r < NR; r++) for (k = 0; k < NK; k++) { i = r * NK + k; t1.subVectors(P[r * NK + Math.min(NK - 1, k + 1)].p, P[r * NK + Math.max(0, k - 1)].p); t2.subVectors(P[Math.min(NR - 1, r + 1) * NK + k].p, P[Math.max(0, r - 1) * NK + k].p); t3.crossVectors(t1, t2).normalize(); q = P[i].p; A[i * 3] = q.x; A[i * 3 + 1] = q.y; A[i * 3 + 2] = q.z; N[i * 3] = t3.x; N[i * 3 + 1] = t3.y; N[i * 3 + 2] = t3.z; } me.ps.needsUpdate = me.nm.needsUpdate = true; me.init = 1;
  };
})();
