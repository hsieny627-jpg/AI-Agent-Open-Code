/* world1/guard.js — 《World One》奇幻的地方：舉起神盾，擋下石巨神的拳頭（老師 2026-12-26 訊息 78、79「比影片中的遊戲更好玩」）
   從主角背後看，巨人在正前方。點對下一個英文字 ＝ 舉盾擋住一拳（愈快光圈愈大）；最後點句點、問號 ＝ 擋下雙拳 ➜ 把神盾丟出去，打碎牠胸口的時鐘。
   盾牌 ＝ 老師的 48 號圖（_shield.py ➜ h/shd1～3）；巨人 ＝ 老師的石巨神（_beast.py titan2：正面圖放大、手換成石頭拳頭）。
   🔒 看題目的時候：畫面不震、鏡頭不動、字在左右兩邊不會被蓋住；腳下的光圈慢慢縮小 ＝ 還有多少時間；太慢 ＝ 自己舉盾、往後滑一點，不會扣血（同一個字第三次才扣一格）。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, B = W.B, P = W.Game.prototype, PI = Math.PI, H = W.SKYH, M = W.SKYM, N = W.RN, SB = W.SKYB, X1 = H.X1, Y1 = H.Y1, Y0 = Y1 - 2.10, NO = function () { };
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function kf(dt, r) { return 1 - Math.exp(-dt * r); }
  function eu(x, y, z) { return new T.Quaternion().setFromEuler(new T.Euler(x, y || 0, z || 0)); }
  Object.assign(W.TTD, { 'SHIELD UP!': ['盾牌', '舉起來'], 'BLOCK THE FIST!': ['擋住', '', '拳頭'], 'THROW IT!': ['丟出', '它'] }); Object.assign(W.TTC, { '舉起神盾！': ['SHIELD UP!', 'gold'], '丟出神盾！': ['THROW IT!', 'gold'] });

  /* 主角頂住盾牌：兩腳張開蹲穩、左手橫在前面、右手頂住。寫的是「大腿、小腿、手臂往哪個方向」（人面向 +z、左手 +x）*/
  var IX = null, PO = null, OV = ['hips', 'ulL', 'llL', 'ftL', 'ulR', 'llR', 'ftR', 'uaL', 'laL', 'haL', 'uaR', 'laR', 'haR'];
  function mkPose(r) {
    var K = W.moBones(), D3 = function (a) { return V(a[0], a[1], a[2]).normalize(); }, B = r.B, o = {}, two = function (a, b, rest, u, f, up) { var R0 = D3(rest), P = up.clone().invert(), qw = new T.Quaternion().setFromUnitVectors(R0, D3(u)), ql = P.clone().multiply(qw), q2 = new T.Quaternion().setFromUnitVectors(R0, D3(f)); o[a] = ql; o[b] = qw.clone().invert().multiply(q2); return q2; }, hp = new T.Quaternion().setFromEuler(new T.Euler(.17, 0, 0)), I = new T.Quaternion(), e, L1, L2;
    IX = {}; OV.forEach(function (k) { IX[k] = K.indexOf(k); }); o.hips = hp;
    e = two('ulL', 'llL', [0, -1, 0], [.52, -.76, .46], [.20, -.95, -.30], hp); o.ftL = e.clone().invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(0, .42, 0)));
    e = two('ulR', 'llR', [0, -1, 0], [-.60, -.80, .20], [-.30, -.88, -.42], hp); o.ftR = e.clone().invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(0, -.70, 0)));
    two('uaL', 'laL', [1, 0, 0], [.34, -.28, .90], [-.60, .36, .70], I); o.haL = I.clone(); two('uaR', 'laR', [-1, 0, 0], [-.46, -.58, .67], [.42, .50, .76], I); o.haR = I.clone();
    L1 = B.llL.userData.p0.length(); L2 = B.ftL.userData.p0.length(); o.dy = -(L1 * (1 - D3([.52, -.76, .46]).y * -1) + L2 * (1 - D3([.20, -.95, -.30]).y * -1)); return o;
  }
  var FI = { pose: function (r, w) {
    var sv = {}, ty = r.T.y, tx = r.T.x, tz = r.T.z; PO = PO || mkPose(r); OV.forEach(function (n) { sv[n] = r.q[IX[n]].clone(); }); r.clip('jump', 28.8, w); r.T.set(tx, ty + PO.dy * w, tz);
    OV.forEach(function (n) { var q = r.q[IX[n]], t = PO[n], g; q.copy(sv[n]); g = q.x * t.x + q.y * t.y + q.z * t.z + q.w * t.w < 0 ? -w : w; q.x += t.x * g; q.y += t.y * g; q.z += t.z * g; q.w += t.w * g; });
  } }, TH = { k: 0, pose: function (r, w) { r.clip('s3', clamp(TH.k, 0, 1) * 25, w); } };

  /* 三面神盾：c 外面的光、c2 裡面的光 */
  var SH = W.SHD = { shd1: { n: '羅盤神盾', c: '#ffc24a', c2: '#7fd8ff' }, shd2: { n: '白鷹神盾', c: '#ffe2a0', c2: '#8fb8ff' }, shd3: { n: '蓮花神盾', c: '#7fdcff', c2: '#c9b0ff' } };

  /* ===== 石巨神（正面）===== 關節：x 負 ＝ 手往前抬；右手 z 負、左手 z 正 ＝ 往外張開 */
  var S0 = 4.55, FT = [-10.6, -10.8], HT = [0, 0];
  var ARM = {   /* [上臂 x y z, 前臂 x y z]；寫的是左手（畫面右邊），右手自動左右相反 */
    gd: [-.46, -.10, .52, -1.50, 0, -.42], up: [-.62, .10, 1.22, -2.05, 0, -.10], ov: [-2.62, 0, .34, -.62, 0, -.18], op: [-.30, 0, 1.12, -.95, 0, 0], fl: [-1.70, 0, 1.25, -.55, 0, 0], dn: [-.18, 0, .30, -.35, 0, -.10], hd: [-2.30, 0, .46, -.75, 0, -.52]
  };
  function pose(b, J, dt) { b.front(J, dt); }
  Object.defineProperty(W.BK, 'titan2', { enumerable: false, value: Object.assign({}, W.BK.titan, { s: S0, yaw: 0, puff: null, back: null, em: 1.7, mid: 2.4, pose: pose, br: '1.52' }) });

  function Giant(g, va) {
    var b = new W.Beast(g, 'titan2', { va: va }), K = b.K; K.pose = pose; b.bd = { x: 0, y: 0, z: 0, hx: 0, hy: 0, ty: 0, tx: 0 }; b.q = { x: .06, y: 0, hx: .05, hy: 0, r: 5 }; b.kz = b.kv = 0; b.y0 = Y0 - 10.35; b.z0 = -10.4; b.rise = 1; b.low = 0; b.lw = 0; b.t = rnd(0, 9);
    b.arm = { R: { s: 'gd', t: 0, k: 1 }, L: { s: 'gd', t: 0, k: 1 } }; b.G.position.set(X1, b.y0, b.z0); b.cp = V(); b.fp = { R: V(), L: V() }; b.eye = V();
    b.core = function () { var c = b.cp; return { x: c.x, y: c.y, z: c.z }; };
    b.front = front; b.ready = function () { if (b.ok) return 1; if (!b.J) return 0; ['R', 'L'].forEach(function (a) { var J = b.J, s = a === 'R' ? -1 : 1, f = J['fa' + a].userData.p0, h = J['ha' + a].userData.p0, q = b.arm[a], n = V(s * .196, -.981, 0).multiplyScalar(.62); q.v0 = f.clone().add(h).add(n); q.l0 = q.v0.length(); q.v0.normalize(); q.qu = pq(a, 'gd', 0); q.qf = pq(a, 'gd', 1); q.fr = n; }); b.ok = 1; return 1; };
    return b;
  }
  var PQ = {};
  function pq(a, k, i) { var n = a + k + i, q, s, r; if (PQ[n]) return PQ[n]; q = ARM[k]; s = a === 'R' ? -1 : 1; r = i * 3; return PQ[n] = eu(q[r], q[r + 1] * s, q[r + 2] * s); }
  var m4 = new T.Matrix4(), va = V(), qa = new T.Quaternion(), qI = new T.Quaternion();
  /* 手臂伸直，拳頭剛好打到 (x,y,z)：手臂會跟著放大（愈靠近鏡頭愈大）*/
  function aim(b, a, x, y, z) { var q = b.arm[a], ua = b.J['ua' + a]; m4.copy(b.J.torso.matrixWorld).invert(); va.set(x, y, z).applyMatrix4(m4).sub(ua.position); q.rk = clamp(va.length() / q.l0, .8, 2.6); q.qa = q.qa || new T.Quaternion(); q.qa.setFromUnitVectors(q.v0, va.normalize()); }
  function front(J, dt) {
    var b = this, q = b.q, d = b.bd, k, br = Math.sin(b.t * 1.45), f; if (!b.ready()) return; f = kf(dt, q.r || 6);
    d.tx += (q.x - d.tx) * f; d.ty += (q.y - d.ty) * f; d.hx += (q.hx - d.hx) * f; d.hy += (q.hy - d.hy) * f; b.kv += (-b.kz * 90 - b.kv * 11) * dt; b.kz += b.kv * dt; b.lw += (b.low - b.lw) * kf(dt, 3.4);
    b.G.position.set(X1, b.y0 - 14 * (1 - b.rise) - 1.5 * b.lw, b.z0 + b.kz); b.N.rotation.y = 0;
    J.pelvis.position.y = J.pelvis.userData.p0.y + br * .010; J.pelvis.rotation.set(0, d.ty * .25, 0); J.torso.rotation.set(d.tx + .016 * br - .16 * b.hx, d.ty + .05 * b.lw * Math.sin(b.t * 2.6), .05 * b.lw * Math.sin(b.t * 2.6 + 1)); J.head.rotation.set(d.hx - .02 * br - .20 * b.hx, d.hy - d.ty * .7, .20 * b.lw + .10 * b.lw * Math.sin(b.t * 2.6 + .6)); J.thL.rotation.set(-.06, 0, .10); J.thR.rotation.set(-.02, 0, -.10);
    J.fa.rotation.y = b.t * .5; J.fb.rotation.y = -b.t * .4; J.fa.position.y = J.fa.userData.p0.y + .03 * Math.sin(b.t * 1.9) + b.hx * .12; J.fb.position.y = J.fb.userData.p0.y + .03 * Math.cos(b.t * 1.6) + b.hx * .12; J.clock.rotation.z -= dt * (.2 + b.sp); J.gear.rotation.z += dt * (1.1 + b.sp);
    b.G.updateMatrixWorld(true);
    ['R', 'L'].forEach(function (a) {
      var A = b.arm[a], ua = J['ua' + a], fa = J['fa' + a], n = A.s, r = 7, sc = 1, tr = 0, qu, qf; A.t += dt;
      if (n === 'go') { k = clamp(A.t / A.d, 0, 1); k = k * k * (2.2 - 1.2 * k); aim(b, a, A.x, A.y, A.z); ua.quaternion.copy(A.q0).slerp(A.qa, k); fa.quaternion.copy(A.f0).slerp(qI, Math.min(1, k * 1.25)); A.k = lerp(A.k0, A.rk, k); ua.scale.setScalar(A.k); J['ha' + a].quaternion.copy(qI); return; }
      if (n === 'pt') { aim(b, a, A.x, A.y, A.z); k = kf(dt, 24); A.cu = A.cu || ua.quaternion.clone(); A.cf = A.cf || fa.quaternion.clone(); A.cu.slerp(A.qa, k); A.cf.slerp(qI, k); ua.quaternion.copy(A.cu); fa.quaternion.copy(A.cf); A.k += (.86 - A.k) * k; ua.scale.setScalar(A.k); if (!A.fly && A.t > .9) Giant.set(b, a, 'gd'); return; }
      if (n === 'ht') { aim(b, a, A.x + Math.sin(b.t * 88) * .035, A.y + Math.cos(b.t * 97) * .03, A.z); ua.quaternion.copy(A.qa); fa.quaternion.copy(qI); A.k = A.rk; ua.scale.setScalar(A.k); J['ha' + a].quaternion.copy(qI); if (A.t > (A.hd || .11)) { Giant.set(b, a, 'bk'); if (A.f) { k = A.f; A.f = null; k(a); } } return; }
      if (n === 'bk') { k = A.t; qu = k < .20 ? 'fl' : 'gd'; r = k < .20 ? 15 : 6.5; if (A.t > .62) { A.s = 'gd'; A.t = 0; } n = qu; } if (n === 'up' || n === 'ov' || n === 'hd') { sc = 1.10; r = 6.5; tr = (A.u || 0); } if (n === 'st') { n = 'dn'; r = 5; }
      qu = pq(a, n, 0); qf = pq(a, n, 1); k = kf(dt, r); A.qu = A.cu || (A.cu = qu.clone()); A.cu.slerp(qu, k); A.cf = A.cf || qf.clone(); A.cf.slerp(qf, k); A.k += (sc - A.k) * k; ua.quaternion.copy(A.cu); fa.quaternion.copy(A.cf); if (tr > .35) { tr = (tr - .35) * .030; ua.rotation.x += Math.sin(b.t * 47) * tr; ua.rotation.z += Math.cos(b.t * 41) * tr; } else if (n === 'gd') { ua.rotation.x += .035 * Math.sin(b.t * 1.45 + (a === 'R' ? 1 : 0)); } ua.scale.setScalar(A.k); if (!A.fly) J['ha' + a].quaternion.copy(qI);
    });
    b.G.updateMatrixWorld(true); b.cp.set(0, 0, .16).applyMatrix4(J.clock.matrixWorld); b.eye.set(0, .245, .34).applyMatrix4(J.head.matrixWorld); ['R', 'L'].forEach(function (a) { if (b.arm[a].fly) flyFist(b, a, dt); else b.fp[a].copy(b.arm[a].fr).applyMatrix4(J['ha' + a].matrixWorld); });
    b.bt = (b.bt || 0) - dt; if (b.bt < 0 && b.rise > .9 && b.st === 'idle') { b.bt = rnd(.5, 1.3) * (b.lw > .3 ? .35 : 1); W.fx(b.g.e, 'bolt', { x: b.cp.x + rnd(-2.6, 2.6), y: b.cp.y + rnd(-1.6, 3), z: b.cp.z - 2.6, s: rnd(3.6, 6), d: rnd(.22, .4), r: rnd(0, 6), a: .7, g0: .7, g1: 1.05, ro: -1, dt: 1, c: b.K.sc }); }
  }
  /* 火箭飛拳：拳頭離開手臂飛過來（s 0）➜ 頂在盾上（1）➜ 彈回去打中胸口（2）➜ 回到手上（3）*/
  var vb = V(), vc = V(), vd = V(), qb = new T.Quaternion(), qc = new T.Quaternion(), qd = new T.Quaternion(), ve = V(), ZF = V(0, 0, 1);
  function flyFist(b, a, dt) {
    var A = b.arm[a], F = A.fly, J = b.J, ha = J['ha' + a], fa = J['fa' + a], k, wsc, n; if (!F) return; if (!F.n) F.n = A.fr.clone().normalize(); n = F.n; F.t += dt; fa.matrixWorld.decompose(vb, qb, vc); wsc = vc.x; F.sc = F.sc || b.K.s * 1.12; ve.copy(A.fr).multiplyScalar(1).add(ha.userData.p0).applyMatrix4(fa.matrixWorld);   /* ve ＝ 拳頭在手上的時候，最前面在哪裡 */
    if (F.s === 0) { k = clamp(F.t / F.d, 0, 1); vd.lerpVectors(F.a, F.b, k * k * (1.6 - .6 * k)); F.w += dt * 22; } else if (F.s === 1) { vd.copy(F.b); vd.x += Math.sin(b.t * 90) * .04; vd.y += Math.cos(b.t * 101) * .035; F.w += dt * 9; if (F.t > F.h) { F.s = 2; F.t = 0; } }
    else if (F.s === 2) { k = clamp(F.t / .20, 0, 1); vd.lerpVectors(F.b, b.cp, k); vd.y += Math.sin(k * PI) * 1.3; F.w -= dt * 30; if (k >= 1) { F.s = 3; F.t = 0; F.a.copy(vd); if (F.hit) F.hit(vd); } } else { k = clamp(F.t / .50, 0, 1); k = k * k * (3 - 2 * k); vd.lerpVectors(F.a, ve, k); vd.y -= Math.sin(k * PI) * 1.6; F.w *= Math.pow(.02, dt); if (k >= 1) { A.fly = null; ha.position.copy(ha.userData.p0); ha.quaternion.identity(); ha.scale.setScalar(1); return; } }
    va.copy(F.b).sub(F.s === 3 ? F.a : F.o).normalize(); qc.setFromUnitVectors(n, va).multiply(qd.setFromAxisAngle(n, F.w)); if (F.s === 3) qc.slerp(qb, k); wsc = F.s === 3 ? lerp(F.sc, wsc, k) : F.sc; vc.copy(A.fr).multiplyScalar(wsc).applyQuaternion(qc); vb.copy(vd).sub(vc); ha.position.copy(vb.applyMatrix4(m4.copy(fa.matrixWorld).invert())); ha.quaternion.copy(qb.invert().multiply(qc)); fa.matrixWorld.decompose(vb, qd, vc); ha.scale.setScalar(wsc / vc.x); ha.updateMatrixWorld(true); b.fp[a].copy(vd);
    if (F.s !== 1) { var e = b.g.e, c = lin(b.K.sc), i; for (i = 0; i < 3; i++) e.p(vd.x + rnd(-.9, .9), vd.y + rnd(-.9, .9), vd.z - (F.s === 0 ? 1.8 : -1.2), 0, 0, F.s === 0 ? -6 : 3, rnd(.25, .5), rnd(.4, 1.1), i ? c.clone().multiplyScalar(1.3) : lin('#ffffff').multiplyScalar(1.4), i ? 0 : 1, 0, 1.4); }
  }
  /* 出拳：a ＝ 哪一手；sec 秒打到 */
  Giant.off = function (b, a) { var A = b.arm[a], h = b.J['ha' + a]; if (A.fly) { A.fly = null; h.position.copy(h.userData.p0); h.quaternion.identity(); h.scale.setScalar(1); } };
  Giant.go = function (b, a, x, y, z, sec) { Giant.off(b, a); var A = b.arm[a], J = b.J; A.s = 'go'; A.t = 0; A.d = sec; A.x = x; A.y = y; A.z = z; A.k0 = A.k; A.q0 = J['ua' + a].quaternion.clone(); A.f0 = J['fa' + a].quaternion.clone(); };
  Giant.set = function (b, a, s) { var A = b.arm[a]; if (A.s === s) return; if (A.s === 'go' || A.s === 'ht' || s === 'bk' || s === 'pt') { A.cu = b.J['ua' + a].quaternion.clone(); A.cf = b.J['fa' + a].quaternion.clone(); } A.s = s; A.t = 0; A.u = 0; };

  /* ===== 主角的盾牌：平常背在背上（看得到老師畫的正面），擋的時候拿到前面 ===== */
  var v1 = V(), v2 = V(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), QY = new T.Quaternion().setFromAxisAngle(V(0, 1, 0), PI), one3 = V(1, 1, 1), ob = new T.Object3D();
  function Shd(g, k) {
    var q = this; q.g = g; q.k = k; q.G = new T.Group(); q.G.visible = false; q.md = 'off'; q.t = 0; q.sp = 0; q.sc = 1; (g.dyn || g.e.S).add(q.G); q.p = V(); q.r = new T.Quaternion(); q.vz = 0;
    W.prop(k, function (p) { q.h = p.h.h; q.pr = p; q.em = { value: 1.2 }; [W.propMat(p, W.PK.gold, { side: T.FrontSide, br: '1.60', em: q.em }), W.propMat(p, W.PK.gold, { ol: 1 })].forEach(function (m) { var o = new T.Mesh(p.g, m); o.frustumCulled = false; q.G.add(o); }); if (q.on) q.on(p); });
  }
  Shd.prototype.to = function (m) { this.md = m; this.t = 0; };
  Shd.prototype.up = function (dt) {
    var q = this, g = q.g, h = g.hero, J = h.J, k, s = h.big || 1; q.t += dt; if (q.md === 'off' || !h.rig) { q.G.visible = false; return; } q.G.visible = true;
    if (q.md === 'bk') { J.bk.matrixWorld.decompose(v1, q1, v2); q1.multiply(QY); v2.set(0, -.08, .215).applyQuaternion(q1).multiplyScalar(s); v1.add(v2); k = kf(dt, 15); }
    else if (q.md === 'hd') { v1.setFromMatrixPosition(h.rig.B.haL.matrixWorld); v2.setFromMatrixPosition(h.rig.B.haR.matrixWorld); v1.add(v2).multiplyScalar(.5); v1.x = lerp(v1.x, g.p.x, .6); v1.y += .04; v1.z -= .16; v1.z += q.vz; q1.setFromAxisAngle(va.set(1, 0, 0), -.10).multiply(QY); k = kf(dt, 30); }
    else if (q.md === 'th') { v1.setFromMatrixPosition(h.rig.B.haR.matrixWorld); q1.setFromEuler(new T.Euler(-.35, .25, .3 + q.t * 2, 'YXZ')); v1.z += .10; k = kf(dt, 20); }
    else if (q.md === 'fly') { q.path(q, dt); q.G.position.copy(q.p); q.G.quaternion.copy(q.r); q.G.scale.setScalar(q.sc * s); return; }
    q.vz *= Math.pow(.002, dt); if (q.snap) { k = 1; q.snap = 0; } q.p.lerp(v1, k); q.r.slerp(q1, k); q.sc += (1 - q.sc) * k; q.G.position.copy(q.p); q.G.quaternion.copy(q.r); q.G.scale.setScalar(q.sc * s);
  };

  /* ===== 擋住的那一刻：老師的神盾變成一面很大的金色光盾，外面一圈防護罩 ===== */
  function Holo(g, S) {
    var q = this; q.g = g; q.t = 9; q.G = new T.Group(); q.G.visible = false; g.dyn.add(q.G); q.u = { uA: { value: 0 }, uT: { value: 0 }, c1: { value: lin(SH[S.k].c) }, c2: { value: lin(SH[S.k].c2) } };
    var mk = function (p) { var m = W.shm({ add: 1, tr: 1, side: T.FrontSide, u: { tC: { value: p.t.c }, uA: q.u.uA, uT: q.u.uT, c1: q.u.c1, c2: q.u.c2 }, vd: 'varying vec3 vN;varying vec3 vO;', v: 'vO=p;wp=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);', fd: 'uniform sampler2D tC;uniform float uA,uT;uniform vec3 c1,c2;varying vec3 vN,vO;', f: 'vec3 k=texture2D(tC,vUv).rgb;float l=dot(k,vec3(.3,.59,.11));vec3 E=normalize(cameraPosition-vWp);float f=pow(1.-abs(dot(normalize(vN),E)),2.);float s=smoothstep(.10,.0,abs(fract(vO.y*.55-uT*1.6)-.5))*.5;vec3 c=mix(c1,k*1.2,.38)*(.10+1.15*l*l)+c2*f*.7+c1*s*(.25+l);gl_FragColor=vec4(c*uA,0.);' }), o = new T.Mesh(p.g, m); o.frustumCulled = false; o.renderOrder = 12; q.S = new T.Group(); q.S.add(o); q.S.position.z = -.78; q.G.add(q.S); q.k = 1 / p.h.h; };
    if (S.pr) mk(S.pr); else S.on = mk;
    /* 防護罩：半圓球，六角形的格子，從打到的地方一圈一圈散開 */
    q.dm = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { uA: q.u.uA, uT: q.u.uT, c1: q.u.c1, c2: q.u.c2 }, vd: 'varying vec3 vN,vO;', v: 'vO=p;wp=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);', fd: 'uniform float uA,uT;uniform vec3 c1,c2;varying vec3 vN,vO;float hx(vec2 p){vec2 s=vec2(1.,1.7320508);vec4 h=floor(vec4(p,p-vec2(.5,1.))/s.xyxy)+.5;vec4 d=vec4(p-h.xy*s,p-(h.zw+.5)*s);vec2 q=dot(d.xy,d.xy)<dot(d.zw,d.zw)?d.xy:d.zw;q=abs(q);return max(dot(q,s*.5),q.x);}', f: 'vec3 E=normalize(cameraPosition-vWp);float f=pow(1.-abs(dot(normalize(vN),E)),2.4);float d=acos(clamp(-vO.z,-1.,1.));vec2 q=vO.xy*4.6;float h=smoothstep(.40,.49,hx(q));float w=exp(-pow((d-uT*3.4)*4.2,2.))*smoothstep(.02,.22,uT);float n=texture2D(uN,vO.xy*.8+uTm*.05).r;vec3 c=c2*(f*.55+h*(.08+1.3*w)+w*.32)+c1*(w*w*.7+f*f*.7)+c1*h*exp(-d*3.2)*.55*n;gl_FragColor=vec4(c*uA*smoothstep(1.62,1.25,d),0.);' });
    var o = q.D = new T.Mesh(new T.SphereGeometry(1, 40, 26), q.dm); o.frustumCulled = false; o.renderOrder = 11; o.position.z = .75; q.G.add(o);
  }
  /* pw ＝ 多漂亮（0.4 太慢 … 1 剛好 … 1.7 最後的雙拳）*/
  Holo.prototype.go = function (x, y, z, pw, sec) { var q = this; q.t = 0; q.pw = pw; q.sec = sec || .62; q.G.position.set(x, y, z); q.G.visible = true; q.u.uT.value = 0; };
  Holo.prototype.up = function (dt) { var q = this, k, s; if (q.t > q.sec) { if (q.G.visible) q.G.visible = false; return; } q.t += dt; k = clamp(q.t / q.sec, 0, 1); q.u.uT.value = q.t; q.u.uA.value = (1 - ss(.45, 1, k)) * Math.min(1, q.pw * 1.05); s = lerp(.62, 1, eo(Math.min(1, k * 3.4))) + .10 * k; if (q.S) q.S.scale.setScalar(q.k * (2.0 + 1.5 * q.pw) * s); q.D.scale.setScalar((1.70 + .62 * q.pw) * s); };

  /* ===== 腳下的光圈：慢慢縮小 ＝ 拳頭快來了；影子愈來愈大 ===== */
  function Aim(g) { var q = this; q.u = { uU: { value: 0 }, uA: { value: 0 }, c1: { value: lin('#7fe4ff') }, c2: { value: lin('#ff6a3a') } }; q.o = new T.Mesh(new T.PlaneGeometry(6.4, 6.4), W.shm({ tr: 1, side: T.DoubleSide, u: q.u, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uU,uA;uniform vec3 c1,c2;', f: 'vec2 q=(vUv-.5)*2.;float r=length(q),a=atan(q.y,q.x);vec3 c=mix(c1,c2,smoothstep(.35,.9,uU));float R=mix(.94,.25,uU);float rg=smoothstep(.030,.010,abs(r-R)),gl=exp(-abs(r-R)*16.)*.55;float tk=step(.5,fract(a*3.8197+uTm*.25))*smoothstep(.05,.03,abs(r-R-.055))*.8;float in0=smoothstep(.012,.004,abs(r-.235))*.75;float s=smoothstep(.10+.34*uU,.0,r)*(.30+.45*uU);float l=clamp(rg+gl+tk+in0,0.,1.);gl_FragColor=vec4(mix(vec3(.01,.012,.03),c*1.25,l/(l+s+.001)),clamp(l+s,0.,1.)*uA*smoothstep(1.,.96,r));' })); q.o.rotation.x = -PI / 2; q.o.position.set(X1, Y0 + .035, 0); q.o.frustumCulled = false; q.o.renderOrder = 3; g.dyn.add(q.o); }

  /* ===== 地上的裂痕（打一次多一點）===== */
  var CK = null;
  function ckT() { if (CK) return CK; var c = document.createElement('canvas'), x = c.getContext('2d'), i, j, a, r, px, py, n, seed = 7, R = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; c.width = c.height = 512; x.translate(256, 256); x.lineCap = 'round'; x.lineJoin = 'round'; for (i = 0; i < 17; i++) { a = i / 17 * TAU + R() * .3; r = 10; px = Math.cos(a) * r; py = Math.sin(a) * r; n = 5 + Math.floor(R() * 5); for (j = 0; j < n; j++) { a += (R() - .5) * .8; r = 14 + R() * 30; var w = 9 * (1 - j / n) + 1.4, qx = px + Math.cos(a) * r, qy = py + Math.sin(a) * r; x.strokeStyle = 'rgba(255,255,255,1)'; x.lineWidth = w; x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); if (R() < .45) { x.lineWidth = w * .5; x.beginPath(); x.moveTo(qx, qy); x.lineTo(qx + Math.cos(a + .9) * r * .8, qy + Math.sin(a + .9) * r * .8); x.stroke(); } px = qx; py = qy; } } CK = new T.CanvasTexture(c); CK.colorSpace = T.NoColorSpace; return CK; }
  function Crack(g, c) { var q = this; q.a = 0; q.h = 0; q.u = { tK: { value: ckT() }, uA: { value: 0 }, uH: { value: 0 }, c1: { value: lin(c) } }; q.o = new T.Mesh(new T.PlaneGeometry(5.4, 5.4), W.shm({ tr: 1, side: T.DoubleSide, u: q.u, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D tK;uniform float uA,uH;uniform vec3 c1;', f: 'vec2 q=(vUv-.5)*2.;float r=length(q);float k=texture2D(tK,vUv).r*smoothstep(uA*1.05+.02,uA*.85,r)*smoothstep(.02,.10,r);gl_FragColor=vec4(mix(vec3(.01,.01,.03),c1*1.5,clamp(uH,0.,1.)),k*.80);' })); q.o.rotation.set(-PI / 2, 0, rnd(0, 6)); q.o.position.set(X1, Y0 + .022, -.1); q.o.frustumCulled = false; q.o.renderOrder = 2; q.o.visible = false; g.dyn.add(q.o); }
  Crack.prototype.add = function (n) { this.a = Math.min(1, this.a + n); this.h = 1.4; this.o.visible = true; };
  Crack.prototype.up = function (dt) { var q = this; q.h *= Math.pow(.10, dt); q.u.uH.value = q.h; q.u.uA.value += (q.a - q.u.uA.value) * kf(dt, 16); };

  /* ===== 眼睛的光束 ===== */
  function Beam(g, c) { var q = this, G = new T.BufferGeometry(); q.g = g; G.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 0, 1, -.5, 0, 1, 0, -.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1], 3)); G.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1], 2)); G.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]); q.m = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c), uA: 0, uL: 1 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1;uniform float uA,uL;', f: 'float x=abs(vUv.x-.5)*2.;float n=texture2D(uN,vec2(vUv.x*.6,vUv.y*uL*.12-uTm*2.6)).r;float a=exp(-x*x*22.)*1.5+exp(-x*x*5.)*(.35+.65*n);gl_FragColor=vec4(mix(c1,vec3(1.),exp(-x*x*30.))*a*uA*smoothstep(1.,.7,x)*1.5,0.);' }); q.o = new T.Mesh(G, q.m); q.o.frustumCulled = false; q.o.renderOrder = 12; q.o.visible = false; g.dyn.add(q.o); }
  Beam.prototype.at = function (a, b, w, al) { var o = this.o, d = v2.copy(b).sub(a), l = d.length(); o.visible = al > .01; o.position.copy(a); o.quaternion.setFromUnitVectors(v1.set(0, 0, 1), d.normalize()); o.scale.set(w, w, l); this.m.uniforms.uL.value = l; this.m.uniforms.uA.value = al; };

  /* 畫面中間的小字：PERFECT! GREAT!（不出聲，讓單字的英文唸完）*/
  function tag(g, t, c) { if (g.one && g.one.att) return; W.style(); var d = W.el(g.ui, 'gdt', W.TT(t, { c: c, h: 4.6, z: 2.5 })), s = 0; if (g._gdt && g._gdt.parentNode) g._gdt.parentNode.removeChild(g._gdt); g._gdt = d; css(); (g.fly1 = g.fly1 || []).push(function (dt) { s += dt; var k = s < .12 ? lerp(.6, 1.08, s / .12) : 1; if (s > .78 || g._gdt !== d) { if (d.parentNode) d.parentNode.removeChild(d); return false; } d.style.transform = 'translate(-50%,-50%) translateY(' + (-14 * s).toFixed(1) + 'px) scale(' + k.toFixed(3) + ')'; d.style.opacity = clamp((.78 - s) / .2, 0, 1).toFixed(2); return true; }); }
  function css() { if (document.getElementById('w1gd')) return; var s = document.createElement('style'); s.id = 'w1gd'; s.textContent = '.w1ui .gdt{position:absolute;left:50%;top:57%;z-index:7;pointer-events:none;white-space:nowrap}@media (orientation:portrait){.w1ui .gdt{top:50%}}'; document.head.appendChild(s); }

  /* 字：左右兩邊各一排，中間留給巨人和主角；右邊那一排從牠的名字和血條的下面開始（hh ＝ 字的一半高＋空一點）*/
  function cols(g, n, hh) {
    var H = g.e.H, por = g.e.W < H, nl = Math.floor(n / 2), nr = n - nl, d = g.H.bb, tp = d ? (d.offsetTop + d.offsetHeight + hh + 12) / H : 0, R = [], i;
    var col = function (m, x, a, b) { for (i = 0; i < m; i++) R.push([x + (i % 2 ? .012 : -.008), m > 1 ? lerp(a, b, i / (m - 1)) : (a + b) / 2]); };
    if (por) { col(nl, .165, .40, .90); col(nr, .835, Math.max(.36, tp), .90); } else { i = nl > 3 ? .43 : .50; var hb = ((g.hudB || 0) + hh + 12) / H; if (hb > i && (.89 - hb) * H > (nl - 1) * (2 * hh - 12)) i = hb; /* 左邊那一排從血、時間、翅膀名字的下面開始；放不下 ➜ relay 把第一個字移到右邊 */ col(nl, .125, i, .89); col(nr, .875, Math.max(nr > 4 ? .30 : .36, tp), .89); } return R;
  }
  var SP0 = P.spread; P.spread = function (s, L) {
    if (!s.gd) return SP0.call(this, s, L); var g = this, R = cols(g, L.length, 44); N.camUp(g); s.gx = L.map(function (w, i) { return i; }).sort(function () { return Math.random() - .5; }); s.sp = R; return s.gx.map(function (k) { return g.toW(R[k][0] * g.e.W, R[k][1] * g.e.H); });
  };
  /* 名字和血條出來以後、平板轉方向以後：字照真的大小再排一次 */
  function relay(g, s, bob) {   /* bob ＝ 字會上下飄多少（像素）*/
    var L = g.words.filter(function (q) { return q.gk !== undefined && q.on; }), h = 0, R; if (!L.length || !s || !s.gx) return; L.forEach(function (q) { h = Math.max(h, q.el.offsetHeight); }); R = s.sp = cols(g, s.gx.length, h / 2 + 10 + bob);
    L.forEach(function (q) { var k = R[s.gx[q.gk]], w = q.el.offsetWidth / 2, o; if (k[0] < .5 && k[1] * g.e.H - h / 2 - bob < (g.hudB || 0) + 2 && k[0] * g.e.W - w < (g.hudR || 0) + 4) k[0] = ((g.hudR || 0) + w + 14) / g.e.W; o = g.toW(k[0] * g.e.W, k[1] * g.e.H); q.x = q.hx = o[0]; q.y = q.hy = o[1]; q.ox = q.oy = q.hz = q.wd = 0; });
  }

  W.GD = { cols: cols, relay: relay, tag: tag };   /* lock.js 也用 */
  var KS = ['R', 'L', 'E', 'F'];
  M.guard = {
    n: '舉盾擋拳頭', foot: 1, back: 1, nd: 1, tapAt: function (g, z) { if (z.tap) z.tap(); },
    go: function (g, z) {
      var p = g.p, h = g.hero, e = g.e, por = e.W < e.H, sk = W.fixed.shd || W.bag('shd', Object.keys(SH)), b = z.b = Giant(g, W.fixed.gv !== undefined ? W.fixed.gv : W.bag('gva', [0, 1, 2, 3])), rd = z.road = new N.Road(g, { ax: 'z', y: Y0, z0: -3.5, z1: 3.5, cx: .1, L: 16.6, fl: 84, tw: 4.15 }), S = z.sh = new Shd(g, sk), HL = z.ho = new Holo(g, S), AI = z.ai = new Aim(g), CR = z.cr = new Crack(g, b.K.sc), db = z.db = new N.Debris(g, 110), gb = z.gb = new N.Debris(g, 50, 'gear'), bm = z.bm = new Beam(g, b.K.sc), b2 = z.b2 = new Beam(g, SH[sk].c), ev = 0, t = 0, a = null, jp = null, wr = null, ex = null, last = '', seq = [], hs = 0, ps = 0, tq = 0, mst, sg = 0, CM = z.cm = { x: X1 - 1.4, y: Y0 + .75, z: 5.6, lx: X1, ly: Y1 + 3.2, lz: -9, f: 58 }, C1 = {}, WH = e.W * 1e4 + e.H; z.C1 = C1; c1();
      N.off(g); g.look1 && 0; z.cz = -.05; z.v = z.vt = 0; z.D = z.Dt = 9; z.ctr = [(z.fx - .5) * 4.6656, (z.fy - .5) * 2 * .5]; p.x = X1; p.y = Y0; p.z = 0; p.on = 1; p.look = PI; h.yaw = PI; h.air = 0; h.arm(null); h.big = 1; z.ph = 'i'; z.a = null; b.G.visible = true; b.st = 'idle'; b.rise = 0; css();
      g.wow('舉起神盾！');
      /* 巨人腰上的雲 */
      mst = z.mst = W.puffs([[-7, -1.2, -7.6, 3.6, .92], [-3.4, -2.0, -7.0, 3.4, .95], [3.4, -2.0, -7.0, 3.5, .95], [7, -1.1, -7.6, 3.7, .92], [0, -2.6, -6.8, 3.2, .95], [-10.5, -.6, -8.4, 3.8, .85], [10.6, -.5, -8.4, 3.9, .85], [-5.2, -.2, -12.6, 4.2, .8], [5.4, -.1, -12.6, 4.4, .8]], { c1: b.K.pc[0], c2: b.K.pc[1], ro: 0 }); mst.position.set(X1, Y0 - .4, 0); mst.material.uniforms.uFa.value = 0; g.dyn.add(mst);
      g.cam.fn = function (dt) { dt = dt || 0; z.kf *= Math.pow(.12, dt); e.look([CM.x, CM.y, CM.z], [CM.lx, CM.ly, CM.lz], CM.f + z.kf * 9, 1); if (z.kf > .05) e.pp.rad = Math.max(e.pp.rad, z.kf * .05); };
      function cam(o, dt, r) { var k = kf(dt, r); ['x', 'y', 'z', 'lx', 'ly', 'lz', 'f'].forEach(function (n) { CM[n] += (o[n] - CM[n]) * k; }); }
      function c1() { por = e.W < e.H; var q = por ? { x: X1, y: Y1 + 2.9, z: 12.6, lx: X1, ly: Y1 + 1.75, lz: -5, f: 52 } : g.one && g.one.att ? { x: X1 + 1.4, y: Y1 + 3.75, z: 11.5, lx: X1 + 2.6, ly: Y1 + 4.22, lz: -5, f: 54 } /* 封面：右邊是選主角的卡片 ➜ 巨人和主角站左邊 */ : { x: X1, y: Y1 + 2.35, z: 9.0, lx: X1, ly: Y1 + 1.62, lz: -5, f: 50 }, k; for (k in q) C1[k] = q[k]; }
      /* 平板轉方向：鏡頭和字馬上照新的方向排好 */
      function turn() { c1(); if (z.ph !== 'q' || !z.s || z.s.done) return; for (var k in C1) CM[k] = C1[k]; lay(); }
      /* 照鏡頭最後停的地方排字（鏡頭可能還在走）*/
      function lay() { g.hudNow(); var o = {}, k, kk = z.kf, eye = function () { g.cam.fn(0); N.camUp(g); }; z.kf = 0;   /* 照鏡頭停好的樣子算 */ for (k in C1) { o[k] = CM[k]; CM[k] = C1[k]; } eye(); if (g.bbFit) g.bbFit(); relay(g, z.s, .17 * e.H / (2 * C1.z * Math.tan(C1.f * PI / 360))); for (k in o) CM[k] = o[k]; z.kf = kk; eye(); }
      var SP = function () { return v1.set(p.x, Y0 + 1.30, -.95); };

      /* 下一招：右拳、左拳、眼睛的光、丟石頭、雙拳；不會連續兩次一樣；最後一個字一定是雙拳 */
      function next() { var s = z.s, k, L; if (!s || s.done) return; if (s.i >= s.q.t.length - 1) k = 'B'; else if (!last) k = pick(['R', 'L']); else { if (!seq.length) { seq = KS.slice(); seq.sort(function () { return Math.random() - .5; }); } L = seq.filter(function (q) { return q !== last; }); k = L[0] || 'R'; seq.splice(seq.indexOf(k), 1); } if (W.fixed.ga && k !== 'B') k = W.fixed.ga; last = k; a = z.a = { k: k, u: 0, t: 0, n: a && a.i === s.i ? a.n : 0, i: s.i }; wind(k); }
      function wind(k) { var q = b.q; q.r = 5; if (k === 'R' || k === 'L' || k === 'F') { var hd = k === 'F' ? (a && a.h || pick(['R', 'L'])) : k, d = hd === 'R' ? -1 : 1, o = hd === 'R' ? 'L' : 'R'; if (a) a.h = hd; if (k === 'F') { q.r = 6; } Giant.set(b, hd, 'up'); if (b.arm[o].s !== 'bk') Giant.set(b, o, 'gd'); q.x = .02; q.y = .46 * d; q.hx = .10; q.hy = .12 * d; } else if (k === 'B') { Giant.set(b, 'R', 'ov'); Giant.set(b, 'L', 'ov'); q.x = -.16; q.y = 0; q.hx = .22; q.hy = 0; } else if (k === 'E') { Giant.set(b, 'R', 'op'); Giant.set(b, 'L', 'op'); q.x = -.10; q.y = 0; q.hx = .02; q.hy = 0; } }
      /* 打過來：k ＝ 哪一招；f ＝ 打到的時候做什麼 */
      function strike(k, f, far) {
        var y = Y0 + (far ? .35 : 1.42), q = b.q, d = .15, zz = far ? -.2 : -1.55; q.r = 13; b.em.value = 6; j0();
        if (k === 'R' || k === 'L') { var s = k === 'R' ? 1 : -1; q.x = .30; q.y = .30 * s; q.hx = .12; q.hy = -.10 * s; Giant.go(b, k, p.x - .05 * s, y, zz, d); }
        else if (k === 'B') { q.x = .42; q.y = 0; q.hx = .06; d = .20; Giant.go(b, 'R', p.x - .92, y + .15, zz, d); Giant.go(b, 'L', p.x + .92, y + .15, zz, d); }
        else if (k === 'E') { d = .17; q.x = .12; q.hx = .24; } else { d = .30; var n = a && a.h || pick(['R', 'L']), A = b.arm[n]; q.x = .16; q.y = n === 'R' ? .16 : -.16; Giant.off(b, n); A.x = p.x; A.y = y; A.z = zz; Giant.set(b, n, 'pt'); }
        jp = { k: k, t: 0, d: d, f: f, h: n || '', far: far || 0 };
      }
      function j0() { if (jp) { var o = jp; jp = null; o.f(o); } }   /* 上一拳還沒打到 ➜ 馬上算打到 */
      /* 擋住了 */
      function block(j, pw) {
        var c = SP().clone(), i; g.stop = pw > 1.3 ? .10 : .055; z.kf = Math.max(z.kf, pw > 1.3 ? .5 : .12); S.vz = .16; S.em && (S.em.value = 4, g.tw(S.em, 'value', 1.2, .5)); HL.go(p.x, Y0 + 1.22, -.35, pw, pw > 1.3 ? 1.05 : .66); W.fx(e, 'star', { x: c.x, y: c.y, z: -2.0, s: 5.4 + 4.6 * pw, d: .34, rv: 1.4, a: .62, ro: 8, dt: 1, c: SH[sk].c }); g.after(.09 + .05 * pw, function () { if (g.sky !== z) return; e.ring({ x: c.x, y: c.y, z: -2.3 }, 3.6 + 2.8 * pw, { c: SH[sk].c2, m: .62, a: .26 }); }); e.light({ x: c.x, y: c.y + .3, z: -2.4 }, SH[sk].c, 52 * pw, 18, .4); e.sparks({ x: c.x, y: c.y, z: -1.5 }, Math.round(14 + 14 * pw), 8, SH[sk].c, .26); for (i = 0; i < 10; i++) e.p(p.x + rnd(-.6, .6), Y0 + .08, rnd(-.4, .5), rnd(-3, 3), rnd(.3, 1.6), rnd(-1, 3), rnd(.35, .7), rnd(.4, .9), lin('#cfe2ff').multiplyScalar(.42), 2, -.3, 2);
        hs = .42; ps = Math.max(ps, .10 + .10 * pw); b.kv -= 9 * pw; b.hv += 7 * pw; b.em.value = 7; b.sp = 12;
        if (j.k === 'R' || j.k === 'L' || j.k === 'B') { (j.k === 'B' ? ['R', 'L'] : [j.k]).forEach(function (n) { var A = b.arm[n], f = b.fp[n]; if (A.s === 'go') { A.s = 'ht'; A.t = 0; A.hd = .09 + .07 * pw; A.f = function (n) { var f = b.fp[n]; db.add(f.x, f.y, f.z, Math.round(5 + 6 * pw), 6, .24, { vy: 3.4, vz: -5 }); }; } db.add(f.x, f.y, f.z, Math.round(4 + 4 * pw), 5, .18, { vy: 2.4, vz: -2 }); }); b.q.x = -.14; b.q.y = 0; b.q.hx = -.10; b.q.r = 12; }
        else if (j.k === 'E') { ex = { t: -.16, d: .30, k: 'E' }; b.q.x = -.10; b.q.r = 10; } else { var F = b.arm[j.h] && b.arm[j.h].fly; if (F) { F.s = 1; F.t = 0; F.h = .14; F.hit = function () { self(b.K.sc); }; } b.q.x = -.06; b.q.r = 10; }
      }
      /* 自己的招式打中自己的胸口 */
      function self(c0) { var c = b.cp; W.fx(e, 'star', { x: c.x, y: c.y + .3, z: c.z + .8, s: 9, d: .42, rv: 1.2, a: 1.1, ro: 9, dt: 1, c: c0 }); e.sparks({ x: c.x, y: c.y + .3, z: c.z + .9 }, 26, 10, c0, .36); db.add(c.x, c.y, c.z + .6, 12, 7, .30, { vz: 4, w: 2 }); b.hv += 12; b.kv -= 7; b.em.value = 8; }
      /* 太慢：自己舉盾，往後滑一點 */
      function late() { var q = a; q.n++; if (z.s && q.n >= 2) z.s.hint = 1; strike(q.k, function (j) { block(j, .45); ps = .85; if (q.n >= 3 && !g.demoQ && !(g.one && (g.one.att || g.one.dm))) { g.dmg(1); } q.u = 0; q.t = -.7; q.w = 1; }); }
      z.dash = function (x, y, f) {
        if (!z.a && !a) next(); var s = z.s, k = a ? a.k : pick(['R', 'L']), dt = g.t - tq, pw = dt < 2.4 ? 1.12 : dt < 5 ? .92 : .72, fin = s && s.i + (s.pend || 0) >= s.q.t.length - 1; if (a && a.go) k = last === 'R' ? 'L' : 'R';   /* 點得很快 ➜ 左右連打 */ if (fin) { k = 'B'; pw = 1.65; } if (a && a.w) wind(k);
        last = k; if (a) a.go = 1; p.st = 'dash'; tq = g.t; for (var i = 0; i < 9; i++) (function (i) { g.after(i * .012, function () { var u = i / 8; e.p(lerp(x, p.x, u), lerp(y, Y0 + 1.3, u), lerp(0, -.7, u), 0, 0, 0, .34, .55, lin('#ffe08a').multiplyScalar(1.5), 3, 0, 1); }); })(i);
        strike(k, function (j) { block(j, pw); if (!fin) tag(g, pw > 1 ? 'PERFECT!' : pw > .8 ? 'GREAT!' : 'GOOD!', pw > 1 ? 'gold' : 'ice'); if (pw > 1 && !fin) g.after(.34, function () { if (g.sky === z) g.xcoin(p.x, Y0 + 2.5, 2); }); p.st = 'play'; if (fin) CR.add(.75); f(); if (z.s && !z.s.done) { a = z.a = null; z.nx = .30; } }); return true;
      };
      /* 點錯：沒有舉盾 ➜ 拳頭打在地上，地板裂開（接著掉進地宮）*/
      z.miss = function () { if (wr) return; wr = { t: 0 }; var k = pick(['R', 'L']); a = z.a = null; z.nx = 9; strike(k, function () { CR.add(1); g.e.shake(.30); W.fx(e, 'star', { x: p.x, y: Y0 + .5, z: .2, s: 9, d: .5, rv: 1, a: 1.1, c: b.K.sc, ro: 12 }); e.ring({ x: p.x, y: Y0 + .3, z: 0 }, 6, { c: b.K.sc, m: .5, rx: 1.2 }); db.add(p.x, Y0 + .2, -.3, 34, 8, .26, { vy: 6, w: 3 }); hs = 0; p.hu = .5; }, 1); };

      /* 出題以前練 2～3 拳：點一下 ＝ 舉盾（圈圈縮小的時候），擋得準 ＝ 星幣；沒點 ＝ 自己舉盾、往後滑一點 */
      var WT = .92; z.tap = function () { if (z.ph !== 'f' || !a || !a.f || a.tp || a.t < .22) return; a.tp = 1; hs = Math.max(hs, WT - a.t + .40); S.vz = .10; W.fx(e, 'star', { x: p.x, y: Y0 + 1.3, z: -1.2, s: 3.2, d: .26, rv: 2, a: .8, ro: 8, dt: 1, c: SH[sk].c }); };
      function free(sec) { z.ph = 'f'; z.ft = 0; z.fs = sec; z.vd = sec + '|' + z.q; a = z.a = null; last = ''; z.nx = .35; ev = 0; Giant.set(b, 'R', 'gd'); Giant.set(b, 'L', 'gd'); b.q = { x: .06, y: 0, hx: .06, hy: 0, r: 5 }; }
      function ask() {
        z.ph = 'q'; z.nx = .1; tq = g.t + .6; a = z.a = null; last = ''; seq = [];
        H.ask(g, z, { gd: 1, onTake: function (g, s) { if (g.H.bb) g.bossUp(s.i); }, onFull: function () { stun(); }, after: function () { if (g.sky !== z) return; z.ph = 'x'; t = 0; ev = 0; g.wow('丟出神盾！'); } }); g.boss(b, z.s.q.t.length); if (g.one && (g.one.att || g.one.dm)) g.bossOff();
        g.words.slice(-z.s.gx.length).forEach(function (q, i) { q.gk = i; }); lay();
      }
      function stun() { z.ph = 'e'; t = 0; a = z.a = null; b.low = 1; b.em.value = 8; Giant.set(b, 'R', 'fl'); Giant.set(b, 'L', 'fl'); g.after(.42, function () { if (g.sky === z) { Giant.set(b, 'R', 'st'); Giant.set(b, 'L', 'st'); } }); b.q = { x: .05, y: .06, hx: .20, hy: .10, r: 4 }; db.add(b.cp.x, b.cp.y, b.cp.z, 40, 8, .34, { w: 4, h: 4, vz: 3 }); b.J && b.J.fa && (b.fz = 1); if (z.kfx) z.kfx(); }

      g.mode = function (dt) {
        var i, k, u, c, s = z.s, o; z.t += dt; t += dt; SB.pic(g, z); H.amb(g, z, dt * .6); rd.up(X1, 0); db.up(dt); gb.up(dt); CR.up(dt); HL.up(dt); if (WH !== e.W * 1e4 + e.H) { WH = e.W * 1e4 + e.H; turn(); } if (z.ph === 'q') N.camUp(g);
        /* 出場 */
        if (z.ph === 'i') {
          if (!b.ready()) { t = Math.min(t, .30); }
          if (t > .45 && ev === 0) { ev = 1; S.to('fly'); S.sc = .4; S.t0 = 0; S.path = function (q, dt) { q.t0 += dt / .62; var u = Math.min(1, q.t0), e1 = 1 - Math.pow(1 - u, 2.4); v2.setFromMatrixPosition(h.J.bk.matrixWorld); q.p.set(lerp(X1 + 5.5, v2.x, e1), lerp(Y0 + 7.5, v2.y - .05, e1), lerp(2.4, v2.z + .34, e1)); q.r.setFromEuler(new T.Euler(0, (1 - e1) * 15, (1 - e1) * 3)); q.sc = lerp(1.7, 1, e1); if (Math.random() < .8) g.e.p(q.p.x + rnd(-.3, .3), q.p.y + rnd(-.3, .3), q.p.z, 0, 0, 0, rnd(.3, .6), rnd(.2, .5), lin(SH[sk].c).multiplyScalar(1.4), pick([0, 3]), 0, 1); if (u >= 1) { q.to('bk'); q.snap = 1; z.kf = .5; W.fx(e, 'star', { x: q.p.x, y: q.p.y, z: q.p.z + .3, s: 4.4, d: .4, rv: 1.4, a: 1.1, ro: 12, c: SH[sk].c }); e.ring({ x: q.p.x, y: q.p.y, z: q.p.z }, 2.4, { c: SH[sk].c, m: .4 }); e.light({ x: X1, y: Y0 + 1.3, z: 2 }, SH[sk].c, 36, 12, .4); } }; }
          if (t > .75 && ev === 1) { ev = 2; z.t1 = t; e.shake(.14); }
          if (ev >= 2) { u = clamp((t - z.t1) / 1.35, 0, 1); b.rise = eo(u); mst.material.uniforms.uFa.value = ss(0, .5, u); if (u < 1) for (i = 0; i < 3; i++) { k = rnd(-4.5, 4.5); e.p(X1 + k, Y0 + rnd(-.6, .4), -8, rnd(-2, 2), rnd(2, 7), rnd(0, 3), rnd(.6, 1.2), rnd(.3, .9), lin(b.K.dust).multiplyScalar(.8), 5, 9, .6); } }
          if (ev === 2 && t > z.t1 + 1.05) { ev = 3; Giant.set(b, 'R', 'op'); Giant.set(b, 'L', 'op'); b.q = { x: -.20, y: 0, hx: -.26, hy: 0, r: 9 }; b.em.value = 8; b.sp = 12; e.shake(.26); z.kf = 1; for (i = 0; i < 3; i++) W.fx(e, 'bolt', { x: X1 + rnd(-5, 5), y: Y1 + rnd(3, 8), z: -13, s: rnd(7, 11), d: .5, r: rnd(0, 6), a: 1, g0: .7, g1: 1.05, ro: -1, dt: 1, c: b.K.sc }); e.light({ x: X1, y: Y1 + 5, z: -6 }, b.K.sc, 80, 40, .6); db.add(X1 - 3, Y0, -8, 16, 8, .4, { vy: 9, w: 3 }); db.add(X1 + 3, Y0, -8, 16, 8, .4, { vy: 9, w: 3 }); }
          if (ev === 3 && t > z.t1 + 1.9) { ev = 0; free(3.3); N.hint(g, 'guard', '點一下，舉起神盾！'); }
          cam(ev >= 3 || z.ph === 'f' ? C1 : { x: X1 - 1.2, y: Y0 + 1.15, z: por ? 7.4 : 5.4, lx: X1 + .1, ly: Y1 + 2.0 + 1.2 * b.rise, lz: -9, f: 60 }, dt, ev >= 3 ? 2.6 : 3.2);
        } else if (z.ph !== 'x') cam(C1, dt, 3.6);
        /* 示範：巨人打、主角擋（封面、出題以前）*/
        if (z.ph === 'f') {
          z.ft += dt; if (!jp && !a && z.ft < z.fs && (z.nx -= dt) < 0) { k = last === 'R' ? 'L' : 'R'; last = k; a = z.a = { k: k, u: 0, t: 0, f: 1, n: 0 }; wind(k); }
          if (a && a.f && !a.go) { a.t += dt; a.u = clamp(a.t / WT, 0, 1); if (a.t > WT) { a.go = 1; strike(a.k, function (j) { var tp = a && a.tp; block(j, tp ? 1.12 : .5); if (tp) { tag(g, 'PERFECT!', 'gold'); z.nb = (z.nb || 0) + 1; g.after(.34, function () { if (g.sky === z) g.xcoin(p.x, Y0 + 2.5, 3); }); } else ps = .75; a = z.a = null; z.nx = .40; }); } }
          if (z.ft > z.fs && !jp && !a) ask();
        }
        /* 出題：一個字一招 */
        if (z.ph === 'q' && s && !s.done) {
          if (!a && !jp && !wr && (z.nx -= dt) < 0) next();
          if (a && !a.go && !jp) { a.t += dt; if (a.w && a.t > 0) { a.w = 0; wind(a.k); } o = z.T || (a.n ? 15 : 12); if (!g.demoQ && !(g.lockT > 0)) a.u = clamp(a.t / o, 0, 1); b.arm.R.u = b.arm.L.u = a.u; if (a.u >= 1 && p.st === 'play') late(); }
        }
        /* 光圈 */
        c = (z.ph === 'q' || z.ph === 'f') && a && !a.go && !jp && !a.tp ? 1 : 0; AI.u.uA.value += (c - AI.u.uA.value) * kf(dt, 10); if (a) AI.u.uU.value = a.u; AI.o.position.x = p.x;
        /* 拳頭飛過來 */
        if (jp) {
          jp.t += dt; u = clamp(jp.t / jp.d, 0, 1); if (!jp.far) { hs = .3; }
          if (jp.k === 'E') { v2.copy(b.eye); bm.at(v2.clone(), V(lerp(b.eye.x, p.x, u), lerp(b.eye.y, Y0 + 1.35, u), lerp(b.eye.z, -.95, u)), 1.5, 1); }
          if (jp.k === 'F' && !b.arm[jp.h].fly) { o = b.fp[jp.h]; b.arm[jp.h].fly = { s: 0, t: 0, d: jp.d - .02, w: 0, h: .14, o: o.clone(), a: o.clone(), b: V(p.x, Y0 + 1.42, -1.75) }; W.fx(e, 'star', { x: o.x, y: o.y, z: o.z, s: 6, d: .26, rv: 2, a: 1, ro: 9, dt: 1, c: b.K.sc }); }
          if (jp.t >= jp.d) { o = jp; jp = null; o.f(o); }
        } else if (a && a.k === 'F' && !a.go && Math.random() < dt * 30) { o = b.fp[a.h]; e.p(o.x + rnd(-1.6, 1.6), o.y + rnd(-1.6, 1.6), o.z + rnd(0, 1), 0, rnd(.4, 2), 0, .5, rnd(.2, .5), lin(b.K.sc).multiplyScalar(1.5), 1, 0, 0); } else if (a && a.k === 'E' && !a.go) { b.em.value = Math.max(b.em.value, 2.4 + 3 * a.u); if (Math.random() < dt * 26) { k = rnd(0, TAU); e.p(b.eye.x + Math.cos(k) * 2.2, b.eye.y + Math.sin(k) * 1.6, b.eye.z + .6, -Math.cos(k) * 4, -Math.sin(k) * 3, 0, .5, rnd(.14, .34), lin(b.K.sc).multiplyScalar(1.5), 0, 0, 0); } }
        /* 彈回去：光束、石頭打在巨人身上 */
        if (ex) {
          ex.t += dt; u = clamp(ex.t / ex.d, 0, 1); c = b.cp; if (ex.t < 0) { bm.at(b.eye, SP().clone(), 1.7, 1); if (Math.random() < .7) e.sparks(SP(), 3, 7, b.K.sc, .24); } else if (ex.k === 'E') { bm.at(b.eye, SP().clone(), 1.5 * (1 - u), 1 - u); b2.at(SP().clone(), V(lerp(p.x, c.x + .8, Math.min(1, u * 1.6)), lerp(Y0 + 1.35, c.y + .6, Math.min(1, u * 1.6)), lerp(-.95, c.z + .4, Math.min(1, u * 1.6))), 1.3, u < .8 ? 1 : (1 - u) * 5); }
          if (u >= 1) { bm.at(b.eye, SP().clone(), 1, 0); b2.at(b.eye, SP().clone(), 1, 0); self(b.K.sc); ex = null; }
        }
        /* 雙拳擋下來 ➜ 丟盾牌 ➜ 時鐘碎開 */
        if ((z.ph === 'e' || z.ph === 'x' && ev < 3) && b.lw > .4) { /* 牠暈了：頭上一圈電光、眼睛忽明忽暗（一秒兩次，不刺眼）*/ b.em.value = 2.2 + 1.5 * Math.sin(t * 12.5); if ((z.zp = (z.zp || 0) - dt) < 0) { z.zp = .13; k = t * 5 + rnd(-.5, .5); v2.setFromMatrixPosition(b.J.head.matrixWorld); W.fx(e, 'bolt', { x: v2.x + Math.cos(k) * 2.6, y: v2.y + 2.7 + Math.sin(k) * .9, z: v2.z + 2.2, s: rnd(3.2, 4.6), d: .26, r: rnd(0, 6), a: .9, g0: .75, g1: 1.05, ro: 8, dt: 1, c: b.K.sc }); } }
        if (z.ph === 'e' && Math.random() < dt * 16) { c = b.cp; e.p(c.x + rnd(-3, 3), c.y + rnd(-1, 5), c.z + rnd(-.4, .8), rnd(-1, 1), rnd(-1, 1), rnd(0, 2), rnd(.7, 1.3), rnd(.14, .4), lin(b.K.dust), 5, 12, .3); }
        if (z.ph === 'x') throwIt(dt);
        /* 主角 */
        ps *= Math.pow(.03, dt); p.z += (ps * 1.5 - p.z) * kf(dt, 16); if (z.ph !== 'x' || ev < 8) { p.x += (X1 - p.x) * kf(dt, 6); p.y = Y0; } p.on = 1; p.dir = 1; p.vx = p.vy = 0; p.look = PI; h.air = 0; h.fl *= Math.pow(.0005, dt); hs -= dt; sg = Math.max(0, sg - dt);
        if (wr) { wr.t += dt; h.set('hurt'); if (S.md !== 'fly') S.md = 'bk'; } else if (z.ph === 'x') { } else if (hs > 0) { h.fi = FI; h.set('ft'); h.pit = -14 * ps; if (S.md === 'bk') S.to('hd'); } else { h.set('idle'); h.pit = 0; if (S.md === 'hd') S.to('bk'); } if (p.hu > 0) p.hu -= dt;
        h.G && 0; S.up(dt); b.up(dt);
      };
      function throwIt(dt) {
        var u, c = b.cp, fin, k, i; fin = z.q <= 1;
        if (ev === 0) { ev = 1; sg = 0; h.fi = TH; } if (ev < 3) { TH.k = t < .30 ? .34 * ss(0, .30, t) : lerp(.34, 1, clamp((t - .30) / .40, 0, 1)); h.set('ft'); h.pit = 0; }
        if (t < .30 && S.md === 'bk') { S.to('th'); } if (ev === 1 && t > .42) { ev = 2; S.to('fly'); S.s0 = S.p.clone(); S.q0 = S.r.clone(); S.t0 = 0; z.kf = .6; e.ring({ x: S.p.x, y: S.p.y, z: S.p.z }, 2.6, { c: SH[sk].c, m: .4 }); S.path = function (q, dt) { q.t0 += dt / .62; var v = Math.min(1, q.t0), w = v * v * (1.5 - .5 * v), n = b.cp; q.p.set(lerp(q.s0.x, n.x, w) + Math.sin(v * PI) * 1.9, lerp(q.s0.y, n.y, w) + Math.sin(v * PI) * 1.1, lerp(q.s0.z, n.z + .7, w)); q.r.setFromEuler(new T.Euler(-.35 - .3 * Math.sin(v * PI), 0, v * 26, 'YXZ')); q.sc = lerp(1, 3.4, w); for (var i = 0; i < 3; i++) e.p(q.p.x + rnd(-.5, .5) * q.sc, q.p.y + rnd(-.5, .5) * q.sc, q.p.z + rnd(0, .6), 0, 0, 0, rnd(.3, .55), rnd(.2, .6), lin(i ? SH[sk].c : '#ffffff').multiplyScalar(1.4), i ? 0 : 3, 0, 1); if (v >= 1 && ev === 2) { ev = 3; z.t2 = t; smash(); } }; }
        if (ev === 2) cam({ x: X1 + 1.3, y: Y1 + 1.7, z: por ? 10.6 : 8.2, lx: X1 + .1, ly: Y1 + 1.55, lz: -8, f: por ? 50 : 47 }, dt, 5); else if (ev >= 3) cam(C1, dt, 2.4);
        if (ev === 3 && t > z.t2 + .16) { ev = 4; S.t0 = 0; S.s0 = S.p.clone(); S.path = function (q, dt) { q.t0 += dt / .52; var v = Math.min(1, q.t0), w = eo(v); v2.setFromMatrixPosition(h.J.bk.matrixWorld); q.p.set(lerp(q.s0.x, v2.x, w) - Math.sin(v * PI) * 2.4, lerp(q.s0.y, v2.y - .05, w) + Math.sin(v * PI) * 1.2, lerp(q.s0.z, v2.z + .34, w)); q.r.setFromEuler(new T.Euler(0, 0, (1 - w) * 18, 'YXZ')); q.sc = lerp(3.4, 1, w); if (v >= 1) { q.to('bk'); q.snap = 1; W.fx(e, 'star', { x: q.p.x, y: q.p.y, z: q.p.z + .3, s: 3.6, d: .35, rv: 1.4, a: 1, ro: 12, c: SH[sk].c }); } }; h.set('land'); }
        if (ev >= 4 && ev < 7) h.set(t > z.t2 + .9 && fin ? 'win' : 'idle');
        if (ev === 4 && t > z.t2 + .34) { if (fin) { ev = 6; boom(); } else { ev = 5; b.low = 0; } }
        if (ev === 5 && t > z.t2 + 1.0) { ev = 9; z.q--; angry(); }
        if (ev === 6 && t > z.t2 + 2.1) { ev = 7; g.skyOut(); }
      }
      /* 神盾打中胸口的時鐘 */
      function smash() { var c = b.cp; g.stop = .10; g.ts = .30; g.tw(g, 'ts', 1, .5); e.shake(.30); z.kf = 1; b.hv += 22; b.kv -= 16; b.em.value = 10; b.sp = 26; W.fx(e, 'star', { x: c.x, y: c.y, z: c.z + 1, s: 17, d: .7, rv: .9, a: 1.25, ro: 12, c: SH[sk].c }); W.fx(e, 'clock', { x: c.x, y: c.y, z: c.z + .6, s: 8, d: .8, rv: 5, a: 1.1, ro: 9 }); e.ring({ x: c.x, y: c.y, z: c.z + .6 }, 9, { c: SH[sk].c, m: .6 }); e.light({ x: c.x, y: c.y, z: c.z + 4 }, SH[sk].c, 90, 36, .7); e.sparks({ x: c.x, y: c.y, z: c.z + 1 }, 50, 13, SH[sk].c, .42); gb.add(c.x, c.y, c.z + .5, 26, 9, .42, { vz: 4 }); db.add(c.x, c.y, c.z + .4, 26, 10, .42, { vz: 4, w: 2, h: 2 }); g.bossUp(99); }
      /* 整個炸開 */
      function boom() { var c = b.cp; b.K.mid = 1.6; b.die(); g.bossOff(); e.shake(.36); g.ts = .45; g.tw(g, 'ts', 1, .7); for (var i = 0; i < 5; i++) db.add(c.x + rnd(-3, 3), c.y + rnd(-4, 3), c.z, 16, 12, .6, { vz: 4, vy: 7 }); W.fx(e, 'pillar', { x: c.x, y: c.y + 1, z: c.z, s: 20, d: 1.3, a: 1, hold: 1, ro: 9, c: b.K.sc }); N.big(g, 'SUPER!', { sec: 1.3, y: '40%' }); g.xcoin(p.x, Y0 + 2.4, 20); N.conf(g, X1, Y0 + 1, 50); g.nova.face('happy'); g.tw(mst.material.uniforms.uFa, 'value', 0, 1.2); }
      /* 還有一句 ➜ 牠生氣了：裂縫變成紅色，站起來再打 */
      function angry() { var c = V(1.9, .26, .06), o = b.ec.value; b.K.sc = '#ff8a4a'; ['x', 'y', 'z'].forEach(function (n) { g.tw(o, n, c[n], .5); }); b.em.value = 8; Giant.set(b, 'R', 'op'); Giant.set(b, 'L', 'op'); b.q = { x: -.18, y: 0, hx: -.24, hy: 0, r: 8 }; z.ph = 'g'; z.nx = 9; e.shake(.20); z.kf = .8; g.bossOff(); e.light({ x: X1, y: Y1 + 5, z: -6 }, '#ff7a3a', 80, 40, .6); g.after(.95, function () { if (g.sky === z) free(2.2); }); }
      z.st8 = function () { return { ph: z.ph, a: a ? { k: a.k, u: a.u, n: a.n, go: a.go || 0 } : null, jp: jp ? jp.k : '', ev: ev, wr: !!wr, sh: S.md, low: b.low, st: b.st }; };
    },
    out: function (g, z, dt, t, w) {
      var e = ss(.10, 1.15, t), p = g.p, k = lerp(1, .20, e * e), h = g.hero; if (z.x0 === undefined) { z.x0 = p.x; z.y0 = p.y; h.set('jump'); } p.look = PI; p.x = lerp(z.x0, w[0], e); p.y = lerp(z.y0, w[1] - .9 * k, e) + Math.sin(e * PI) * 2.0; p.z = 0; p.on = 0; h.big = k; h.set(t < .22 ? 'jump' : 'spin'); if (t >= .22) h.pit = (h.pit + dt * 800) % 360; z.sh.up(dt); z.b.up(dt); z.db.up(dt); z.gb.up(dt); z.cr.up(dt); z.ho.up(dt); z.ai.u.uA.value = 0; for (var i = 0; i < 2; i++) g.e.p(p.x + rnd(-.3, .3), p.y + .9 * k + rnd(-.3, .3), 0, 0, 0, 0, .5, rnd(.2, .5) * k, lin(i ? '#7fe4ff' : '#ffd257').multiplyScalar(1.5), 0, 0, 1);
    },
    end: function (g, z) { if (g.H.bb) g.bossOff(); if (z.b) z.b.kill(); if (z.sh) z.sh.G.visible = false; g.hero.big = 0; g.hero.pit = 0; g.hero.fi = null; g.p.z = 0; g.p.look = undefined; g.hero.fl = 0; if (g._gdt && g._gdt.parentNode) g._gdt.parentNode.removeChild(g._gdt); }
  };
  /* 點錯 ➜ 拳頭打下來 */
  var BD0 = P.bad; P.bad = function (q) { var g = this, z = g.sky; if (z && z.M === 'guard' && z.ph === 'q' && z.miss && !g.demoQ) z.miss(); return BD0.call(g, q); };
})();
