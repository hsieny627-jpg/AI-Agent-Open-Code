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

  /* 披風 W.Cape ＝ cape.js（戰袍也用）*/

  /* ===== 有哪些反派 ===== */
  var S = 1.96 / 854, X = function (x, y, z) { return [(x) * S, (949 - y) * S, (z - 1190) * S]; };
  W.SUITS = {
    lord2: { p: 'lord2', J: arms({ hips: ['', 'hips'], fc: ['hips'], ab: ['hips', 'spine'], torso: ['ab', 'uchest'], head: ['torso', 'head'] }), rim: '#ffc9a6', ec: [2.4, .10, .08], em: 1.5, br: '1.42', cape: { t: 'lord2k', top: [X(-112, 262, 1150), X(-88, 250, 1130), X(-62, 240, 1120), X(-32, 234, 1118), X(0, 232, 1118), X(32, 234, 1118), X(62, 240, 1120), X(88, 250, 1130), X(112, 262, 1150)], w: [.52, 1.02], len: 1.46, inn: [.25, .010, .014], uv: [.205, .795, .008, .994] } }
  };
  W.FOE.lord2 = { n: '黑甲霸主', c: '#ff3c4a', mk: function (D) { return new W.HB(D, D.o.who || 'b24', { foe: 1, suit: W.SUITS.lord2, big: 1.10, rim: '#ffb890', fx: '#ff2f3f' }); } };
})();
