/* world1/foes.js — 擂台上的反派（老師 2026-12-25 給的「反派」資料夾）：一塊一塊的立體鎧甲穿在人的骨頭上 ➜ 真人的武術動作他們全部都會；披風是真的布（會飄、會跟著轉）
   W.SUITS[代號] ＝ 設定；立體檔 ＝ h/<代號>.bin c.webp m.webp、披風 h/<代號>k.webp（world1/_lord.py）；放在 duel.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, PI = Math.PI, ss = W.ss;
  function Q() { return new T.Quaternion(); } var qw = [], q1 = Q(), v1 = V(), v2 = V(), M1 = new T.Matrix4();
  function arms(J) { ['L', 'R'].forEach(function (s) { J['ua' + s] = ['torso', 'ua' + s, 'la' + s]; J['la' + s] = ['ua' + s, 'la' + s, 'ha' + s]; J['ha' + s] = ['la' + s, 'ha' + s]; J['ul' + s] = ['hips', 'ul' + s, 'll' + s]; J['ll' + s] = ['ul' + s, 'll' + s, 'ft' + s]; J['ft' + s] = ['ll' + s, 'ft' + s]; J['pd' + s] = ['torso']; J['ts' + s] = ['hips']; }); return J; }

  /* ===== 鎧甲 ===== h ＝ 主角（看不見，只借骨頭）；c ＝ W.SUITS 的設定 */
  W.Suit = function (h, c) {
    var me = this; me.h = h; me.c = c; me.ok = 0; me.J = c.J; me.K = { rim: c.rim }; me.hG = new T.Group(); me.hG.visible = false;
    W.prop(c.p, function (p) { var G = me.G = W.skinMesh(h.e, p, me.K, { em: c.em || 1.6, ec: c.ec ? { value: V(c.ec[0], c.ec[1], c.ec[2]) } : undefined, br: c.br || '1.55' }); G.visible = false; me.pt = G.pt; me.p0 = {}; me.rot = {}; me.pos = {}; me.L = p.h.parts.map(function (q) { me.p0[q.k] = V(q.p[0], q.p[1], q.p[2]); me.rot[q.k] = Q(); me.pos[q.k] = V(); return q.k; }); G.traverse(function (o) { var m = o.material; if (!m || !m.fragmentShader || m.defines.OUTL) return; m.fragmentShader = m.fragmentShader.replace('k*=1.-uDk*.75;', 'k*=1.-uDk*.75;float sK=(1.-step(.24,gl))*(1.-step(.03,me));k=mix(k,1.,sK*.72);k2=mix(k2,1.,sK*.72);'); m.needsUpdate = true; }); if (c.cape) me.cape = new W.Cape(me, c.cape); me.ok = 1; });
  };
  var SP = W.Suit.prototype;
  SP.bind = function () {
    var me = this, h = me.h, B = h.rig.c.hd.bones, q = [], x = [], ix = {}, J = me.J; B.forEach(function (b, i) { var a = Q().set(b[5], b[6], b[7], b[8]), p = V(b[2], b[3], b[4]); if (b[1] >= 0) { p.applyQuaternion(q[b[1]]).add(x[b[1]]); a.premultiply(q[b[1]]); } q.push(a); x.push(p); ix[b[0]] = i; if (!qw[i]) qw[i] = Q(); });
    me.rig = h.rig; me.ix = ix; me.B = B; me.ri = {}; me.C = {}; me.x0 = x[0].clone(); me.ky = me.p0.hips.y / x[0].y; h.root.add(me.G); h.root.add(me.hG);
    me.L.forEach(function (k) { var j = J[k]; if (!j[1]) return; me.ri[k] = q[ix[j[1]]].clone().invert(); me.C[k] = j[2] ? Q().setFromUnitVectors(v1.subVectors(me.p0[j[2]], me.p0[k]).normalize(), v2.subVectors(x[ix[J[j[2]][1]]], x[ix[j[1]]]).normalize()) : Q(); }); me.C.haL.copy(me.C.laL); me.C.haR.copy(me.C.laR);
  };
  /* 主角本人、劍、翅膀、沙漏都藏起來 */
  SP.hide = function () { var me = this, h = me.h, r = h.rig, J = h.J; r.O.forEach(function (o) { o.visible = false; }); r.tl.vis(false); ['sw', 'swL', 'bk'].forEach(function (k) { if (J[k] && J[k].parent !== me.hG) me.hG.add(J[k]); }); if (h.wings && h.wings.S) h.wings.S.forEach(function (s) { s.r.visible = false; }); if (h.gls && h.gls.g) h.gls.g.visible = false; };
  SP.up = function (dt) {
    var me = this, h = me.h, r = h.rig, G = me.G, c = me.c, L, i, B, J = me.J; if (!me.ok || !r) return; if (me.rig !== r) me.bind(); me.hide(); G.visible = true;
    L = r.L; B = me.B; for (i = 0; i < L.length; i++) { if (B[i][1] < 0) qw[i].copy(L[i].quaternion); else qw[i].multiplyQuaternions(qw[B[i][1]], L[i].quaternion); }
    var R = me.rot, X = me.pos, p0 = me.p0; me.L.forEach(function (k) { var j = J[k]; if (j[1]) R[k].copy(qw[me.ix[j[1]]]).multiply(me.ri[k]).multiply(me.C[k]); });
    /* 肩甲跟著手臂轉一點；裙甲：腿往前踢就跟著掀起來；前面的布跟著比較前面的那條腿 */
    var fw = { L: 0, R: 0 }; ['L', 'R'].forEach(function (s) { q1.copy(R.hips).invert().multiply(R['ul' + s]); fw[s] = -2 * q1.x * (q1.w < 0 ? -1 : 1); R['pd' + s].copy(R.torso).slerp(R['ua' + s], c.pd || .34); R['ts' + s].copy(R.hips).slerp(R['ul' + s], c.ts || .66); }); if (R.fc) { var s = fw.L > fw.R ? 'L' : 'R'; R.fc.copy(R.hips).slerp(R['ul' + s], clamp(fw[s] * .9, 0, .62)); }
    X.hips.copy(L[0].position).sub(me.x0).multiplyScalar(me.ky).add(p0.hips); me.L.forEach(function (k) { var j = J[k][0]; if (j) X[k].subVectors(p0[k], p0[j]).applyQuaternion(R[j]).add(X[j]); });
    /* 腳底貼地 */
    var lo = 9; if (!h.air) { ['L', 'R'].forEach(function (s) { [.18, -.10].forEach(function (z) { v1.set(0, -p0['ft' + s].y, z).applyQuaternion(R['ft' + s]).add(X['ft' + s]); lo = Math.min(lo, v1.y); }); }); } me.gr = (me.gr || 0) + ((h.air ? 0 : clamp(-lo, -.20, .24)) - (me.gr || 0)) * Math.min(1, dt * 22);
    me.L.forEach(function (k) { var o = me.pt[k]; o.quaternion.copy(R[k]); o.position.copy(X[k]); o.position.y += me.gr; }); G.ht.value *= Math.pow(.02, dt); G.ht.value = Math.max(G.ht.value, (h.fl || 0) * (c.fk || .30)); G.em.value = (c.em || 1.6) * (1 + .22 * Math.sin(h.t * 3)); h.root.updateMatrixWorld(true); if (me.cape) me.cape.up(dt, h.t);
  };
  SP.kill = function () { var me = this; if (me.G && me.G.parent) me.G.parent.remove(me.G); if (me.cape) me.cape.kill(); };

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
    var e0, me = this, su = me.su, h = su.h, c = me.c, NK = me.NK, NR = me.NR, P = me.P, sg = me.sg, hs = h.root.scale.y || 1, t1 = me.t1, t2 = me.t2, t3 = me.t3, W0 = me.W0, p0 = su.p0.torso, o = su.pt.torso, st = 3, d2 = Math.min(dt, .034) / st, i, k, r, s, q, n, it, back = me.nn = me.nn || V(); me.o.visible = h.root.visible; if (!h.root.visible) { me.init = 0; return; }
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
        if (it > 2) for (r = 1; r < NR; r++) for (k = 0; k < NK; k++) { q = P[r * NK + k]; for (i = 0; i < me.cap.length; i++) { var C = me.cap[i]; t2.subVectors(C.B, C.A); t3.subVectors(q.p, C.A); var u = clamp(t3.dot(t2) / (t2.lengthSq() || 1), 0, 1); t3.copy(C.A).addScaledVector(t2, u); t2.subVectors(q.p, t3); var dd = t2.length(), RR = lerp(C.r, C.s, u) * hs; if (dd < RR && dd > 1e-4) q.p.addScaledVector(t2, (RR - dd) / dd); } if (q.p.y < .02) q.p.y = .02; }
      }
    }
    var A = me.ps.array, N = me.nm.array; for (r = 0; r < NR; r++) for (k = 0; k < NK; k++) { i = r * NK + k; t1.subVectors(P[r * NK + Math.min(NK - 1, k + 1)].p, P[r * NK + Math.max(0, k - 1)].p); t2.subVectors(P[Math.min(NR - 1, r + 1) * NK + k].p, P[Math.max(0, r - 1) * NK + k].p); t3.crossVectors(t1, t2).normalize(); q = P[i].p; A[i * 3] = q.x; A[i * 3 + 1] = q.y; A[i * 3 + 2] = q.z; N[i * 3] = t3.x; N[i * 3 + 1] = t3.y; N[i * 3 + 2] = t3.z; } me.ps.needsUpdate = me.nm.needsUpdate = true; me.init = 1;
  };

  /* ===== 有哪些反派 ===== */
  var S = 1.96 / 854, X = function (x, y, z) { return [(x) * S, (949 - y) * S, (z - 1190) * S]; };
  W.SUITS = {
    lord2: { p: 'lord2', J: arms({ hips: ['', 'hips'], fc: ['hips'], ab: ['hips', 'spine'], torso: ['ab', 'uchest'], head: ['torso', 'head'] }), rim: '#ffc9a6', ec: [2.4, .10, .08], em: 1.5, br: '1.42', cape: { t: 'lord2k', top: [X(-112, 262, 1150), X(-88, 250, 1130), X(-62, 240, 1120), X(-32, 234, 1118), X(0, 232, 1118), X(32, 234, 1118), X(62, 240, 1120), X(88, 250, 1130), X(112, 262, 1150)], w: [.52, 1.02], len: 1.46, inn: [.25, .010, .014], uv: [.205, .795, .008, .994] } }
  };
  W.FOE.lord2 = { n: '黑甲霸主', c: '#ff3c4a', mk: function (D) { return new W.HB(D, D.o.who || 'b24', { foe: 1, suit: W.SUITS.lord2, big: 1.10, rim: '#ffb890', fx: '#ff2f3f' }); } };
})();
