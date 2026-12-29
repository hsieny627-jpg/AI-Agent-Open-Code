/* vs/a3/me_race.js — 🏍 極速賽車（我就是主角）：自己騎在天空重機上，手指左右滑，自己就壓車過彎；按愈久、放開衝得愈快；排好一句 ➜ 往上劃 ➜ 大招（三種輪流）
   賽道、路牌、名次、超車全部用 m_race.js 的，只把車子換成「主角＋重機」、鏡頭拉近。 */
(function (A3) {
  'use strict';
  var ME = A3.ME, R = A3.MODES.race, W = window.W1; if (!ME || !R || !W.propMesh) return; var T = window.THREE, U = E3.U, C = A3.C, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, io = ME.io, SC = 1.06, FV = 58;
  var LV = [['藍色流星', '#48dcff'], ['紫電', '#c79bff'], ['翠風', '#7dffb4'], ['烈焰', '#ff8a4a'], ['黃金', '#ffd24a'], ['銀河', '#ff8ae0']];
  /* 主角：坐在重機上（跟著重機一起壓車）*/
  function rider(g, s) {
    var f = s.f = new ME.Fig(g, s, s.who || (s.k ? 'b25' : 'b24')), D = new T.Group(); f.d = 1; f.x = f.z = 0; f.base = 'bike'; f.ci = { ta: 0 }; f.fx = LV[0][1]; f.fx2 = '#ffffff'; f.h.swF = 0;
    f.at = function (r, u, w) { var p = s.C ? s.C.G.position : V(); return V(p.x + r, p.y + u, p.z - w); };
    return { x: 0, hx: 0, y: 0, H: { g: D }, P: null, up: function (w) { if (f.rdy && !f.on) { f.on = 1; f.h.swF = 0; f.h.fist = 1; f.stand(0); f.weapon(clamp(s.pow0 || 0, 0, 5)); } if (!f.on) return; f.lk = clamp(-(s.rl || 0) * 40, -22, 22); f.pt = f.act ? 7 : 4 + 9 * clamp((s.sp - 46) / 70, 0, 1); f.tick(w); }, win: function () { f.R.nh = 0; f.R.tw = 1; f.R.tp = V(-.24, 1.92, .06); f.R.tz = V(-.12, 1, .1); f.h.swF = 1; }, lose: function () { } };
  }
  /* 天空重機（老師的圖）*/
  function bike(g, s, dress) {
    var e = g.e, G = new T.Group(), ok = ME.hold(), mw = new T.MeshBasicMaterial({ color: '#ffffff' }), K, fl = [[-.171, .64, .50, .105, .55], [.171, .64, .50, .105, .55], [-.37, .37, .10, .075, .40], [.37, .37, .10, .075, .40]].map(function (a) { var j = C.jet(g, s.col2, s.fd); j.position.set(a[0], a[1], a[2]); j.r0 = a[3]; j.k0 = a[4]; j.a0 = a; G.add(j); return j; });
    W.prop('bikeb', function (p) { var m = W.propMesh(e, p, s.k ? W.PK.gold : W.PK.blue, { em: 1.05 }), h = p.h; m.traverse(function (o) { o.frustumCulled = false; }); G.add(m); h.ex.concat(h.pod).forEach(function (q, i) { if (fl[i]) fl[i].position.set(q[0], q[1], q[2] + .04); }); ok(); });
    G.add(s.f.h.root); K = dress(g, s, G, fl, mw, SC, { ux: 1.15, uz: 2.3, cs: [1.15, 1.25, 2.7], cp: [0, .95, .7], rw: .07 }); K.rx = .46; K.ry = .62; K.rz = .7; K.sx = .22; K.sz = .75; return K;
  }
  function paint(s, c) { var K = s.C, i, u; for (i = 0; i < K.fl.length; i++) K.fl[i].material.uniforms.uC.value.copy(lin(c)); K.rb.forEach(function (r) { r.m.uniforms.uC.value.copy(lin(c)); }); u = K.cm.uniforms.uC; if (u) u.value.copy(lin(c)); u = K.um.uniforms.uC; if (u) u.value.copy(lin(c)); }

  /* 看得到對手（2026-12-29）：以前對手在 34 公尺以外，小到看不見。現在：他在我前面 ➜ 就在我眼前，愈近愈大，可以真的超過去；並排的時候在我旁邊；被我甩開 ➜ 下面寫「▼ 12 號 8 公尺」*/
  function cx(g, s) { return (s.C ? s.C.G.position.x : 0) - (s.px || 0); }
  function rival(g, k) { var s = g.s[k], o = g.s[1 - k], G = o.C && o.C.G, q = (g._sh || []).filter(function (a) { return a[0] === G; })[0]; if (!q || g.phase === 'end') { s.rz = null; return; }
    var ks = 1 - Math.exp(-clamp(g.t - (s.rT1 || 0), 0, 1) * 7), r = (o.dist || 0) - (s.dist || 0), t = r >= 0 ? -(.4 + 18 * (1 - Math.exp(-r / 42))) : Math.min(1.5, -r * .22), z, x, a, w; s.rz = s.rz === undefined || s.rz === null ? t : s.rz + (t - s.rz) * ks; s.rT1 = g.t; z = s.rz; a = clamp(1 - (Math.abs(z) - 2.2) / 4, 0, 1); x = (o.px || 0) * .8; w = x - (s.px || 0); if (Math.abs(w) < 2) x = lerp(x, (s.px || 0) + (w > .05 || w >= -.05 && (s.px || 0) <= 0 ? 2 : -2), a);
    s.rx = s.rx === undefined ? x : s.rx + (x - s.rx) * ks; x = cx(g, s) + s.rx; q[1] += x - G.position.x; G.position.x = x; q[3] += z - G.position.z; G.position.z = z; G.visible = !(r < -16); s.rgx = x; s.rgy = G.position.y; s.rr = r; if (!G.visible) q[4] = 1; }
  function tags(g) { if (g.mode.one !== undefined && g.mode.one && !g.s[1].C) return; g.s.forEach(function (s) { var o = g.s[1 - s.k], G = o.C && o.C.G; if (G) G.visible = true; if (g.mode.one && s.k) return; var t = s.rTg, r = Math.round(s.rr || 0), on = g.phase === 'play' && s.rz !== null && s.rz !== undefined, p; if (!t) { if (!on) return; t = s.rTg = document.createElement('div'); t.className = 'a3op'; t.style.color = '#fff'; t.style.background = o.k ? 'rgba(190,74,14,.86)' : 'rgba(20,96,190,.86)'; g.yF.appendChild(t); }
      if (!on) { t.style.opacity = 0; return; } if (g.t - (s.rT0 || -9) > .22) { s.rT0 = g.t; p = (r < -16 ? '▼ ' : r > 1 ? '▲ ' : '') + (o.name || '對手') + (Math.abs(r) > 1 ? ' ' + Math.abs(r) + ' 公尺' : ''); if (t.textContent !== p) { t.textContent = p; s.rW = t.offsetWidth; } }
      var x0 = !g.mode.one && s.k ? g.hw : 0, W1 = g.mode.one ? g.W : g.hw, y; if (r < -16) { p = { x: s.k && !g.mode.one ? x0 + W1 : x0 }; if (s.rkE && s.rkE.offsetHeight) y = s.rkE.offsetTop + s.rkE.offsetHeight + 6; else y = g.h1 * 1.62 + 12; /* 放在「第 1 名」下面，不疊在一起 */ } else { p = g.e.scr(V(s.rgx, s.rgy + 1.75, s.rz), s.k); y = clamp(p.y - t.offsetHeight, g.h1 + 6, (g.cSH || g.H * .45) - t.offsetHeight - 6); } t.style.opacity = 1; t.style.transform = 'translate3d(' + clamp(p.x - (s.rW || 80) / 2, x0 + 4, x0 + W1 - (s.rW || 80) - 4).toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)'; }); }
  if (!document.getElementById('a3opc')) { var st = document.createElement('style'); st.id = 'a3opc'; st.textContent = '.a3op{position:absolute;left:0;top:0;padding:1px 9px;border-radius:12px;font-weight:900;font-size:clamp(16px,2.5vh,24px);line-height:1.35;white-space:nowrap;pointer-events:none;opacity:0}'; document.head.appendChild(st); }

  var o = {}, k; for (k in R) o[k] = R[k];
  o.me = 1; o.name = '🏍 極速賽車'; o.act = 'steer'; o.ug = 'up'; o.ugT = '手指<u>往上劃</u>，超級加速！'; o.sec = 30; o.nx = 4.2; o.maxLoad = 30; o.steps = R.steps; o.igo = .42; o.czE = 3.6; o.fxk = .42; o.tnk = .42; o.gw = 1.75; o.gh = 2.3; o.gdim = .42; o.gzW = 16.5; o.jh = .85; o.rpk = .28;
  o.czF = function (a) { return clamp(4.7 / a, 3.5, 5.6); };
  o.mkM = rider; o.mkCar = bike;
  /* 三條車道：離中間不要太遠，自己一直整個人看得到 */
  o.lanes = function (g, s) { var h = g.cz * Math.tan(FV * Math.PI / 360) * g.asp, w = Math.min(2.6, h * .56); return [-w, 0, w]; };
  o.lvl = function (g, f, n, show) { var q = LV[n], s = f.s; f.lv = n; f.fx = q[1]; f.fx2 = '#ffffff'; if (s.C) paint(s, f.fx); if (show) { g.pop(q[0], f.at(1.0, 2.25, 0), { v: f.k, c: '#ffffff', nc: f.fx, m: 1.5, fs: Math.max(24, g.fs * .62) }); ME.spark(g, f.at(0, .8, 0), f.fx, 1); } };
  o.cs = [.46, .35, .42];
  o.stage = function (g, e) { W.INV = W.inv({ ex: 1.02, sat: 1.16, con: 1.07 }); R.stage.call(this, g, e); W.INV = W.inv({ ex: 1.02, sat: 1.16, con: 1.07 }); ME.sun(e, [-.42, .62, .66]); e.pp.bloom = .6; g.F = g.s.map(function (s) { return s.f; }); g.F[0].fo = g.F[1]; g.F[1].fo = g.F[0]; W.fxT();
    /* 左右兩個畫面裡，對手的位置不一樣：骨架要跟著重新算一次，不然看不到人 */
    if (this.one) e.pv1 = 1; var pv = e.preView; e.preView = function (k) { pv.call(e, k); g.F.forEach(function (f) { if (!f.sks) { if (!f.on) return; f.sks = []; f.h.root.traverse(function (z) { if (z.skeleton && f.sks.indexOf(z.skeleton) < 0) f.sks.push(z.skeleton); }); } f.sks.forEach(function (z) { z.frame = -1; }); }); rival(g, k); };
    /* 畫完兩邊以後，把對手放回他自己的賽道（不然下一個動作的位置會跑掉）*/ var rd0 = e.render; e.render = function () { rd0.call(e); if (g._sh) { g._sh.forEach(function (q) { q[0].position.x -= q[1]; q[0].position.y -= q[2]; q[0].position.z -= q[3]; }); g._sh = null; } tags(g); }; };
  o.calm = { s3: '排好一句 ➜ <u>往上劃</u>，超級加速！', busy: function () { return 0; }, full: function (g, s) { ME.full(g, s); }, word: R.calm.word };
  /* 大招：飛越斷橋、光之隧道、彗星衝刺（輪流）*/
  o.ult = function (g, s, f, done) { var m = this, n = (s.done || 1) - 1, e = g.e; f.act = 1; if (n % 3 === 2) { s.ub = 1; s.ut = 'comet'; s.u0 = g.t; s.C.cn.visible = true; for (var i = 0; i < 6; i++) g.after(.1 + i * .2, function () { e.ring(V(s.C.G.position.x, 1.1, -3.4), 1.7, { c: f.fx, m: .4 }).o.layers.set(1 + s.k); }); g.after(1.5, function () { if (s.ut === 'comet' && s.ub) m.endU(g, s); }); } else { s.un = n % 3 + s.k; R.ult.call(m, g, s); } var t0 = g.t, chk = function () { if (s.ub || g.t - t0 < 1.2) { if (g.t - t0 < 4) { g.after(.1, chk, 1); return; } } f.act = 0; if (f.lv < 5) f.weapon(f.lv + 1, 1); done(); }; g.after(.6, chk, 1); };
  o.tick = function (g, dt, w, e) { W.sh.uTm.value = e.t; e.pp.fl = 0; e.pp.ca = 0; e.CV.forEach(function (c) { if (c) c.sh = 0; }); R.tick.call(this, g, dt, w, e); if (W.fxUp) W.fxUp(e, w); g.s.forEach(function (s) { if (s.ub && s.ut === 'comet') { var u = g.t - s.u0; s.rl = TAU * io(clamp((u - .25) / .7, 0, 1)) * (s.k ? -1 : 1); s.py = .5 * Math.sin(clamp(u / 1.4, 0, 1) * Math.PI); s.px *= .9; } else if (s.ub) s.px *= .93; }); };
  o.reset = function (g) { R.reset.call(this, g); g.F.forEach(function (f) { f.act = 0; f.lie = 0; f.R.tw = 0; f.h.swF = 0; f.stand(.1); f.weapon(clamp(f.s.pow0 || 0, 0, 5)); f.s.ul = null; }); };
  /* 「+36 公尺」小一點、跟在自己的車旁邊；「超車！」在自己那一半的正上方，不擋到對手 */
  o.popAt = function (g, t, k) { var s = g.s[k], p, x0 = !this.one && k ? g.hw : 0, W1 = this.one ? g.W : g.hw; if (/公尺/.test(t)) { p = g.e.scr(V(s.C.G.position.x + 1.2, s.C.G.position.y + 1.1, 0), k); return { x: p.x, y: p.y, k: .56 }; } if (t === '超車！') return { x: x0 + W1 / 2, y: g.h1 + (g.cSH || 300) * .30, k: .9 }; return null; };
  A3.def('me_race', o);
  /* 🙋 一人一台：整個畫面都是自己的重機（me.js 的 on1）*/ var p1 = {}; for (k in o) p1[k] = o[k]; p1.one = 1; p1.views = 1; A3.def('me_race_1', p1);
})(A3);
