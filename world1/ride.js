/* world1/ride.js — 《World One》老師的交通工具（2026-12-25 訊息 49 新圖 09～14；立體 ＝ world1/_ride.py）
   W.RD 每一種：n 名字、ps 主角的姿勢、sy／sx 主角站的地方離原點多遠、lk 從旁邊看的時候身體轉幾度、lkb 從背後看、vw 進隧道從哪裡看、mk(g) ➜ { G, up, view(從背後看嗎), kill }。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, rnd = U.rnd, S = W.sh, P = W.Game.prototype, PI = Math.PI, RD = W.RD;
  function load(g, name, K, em, cb) { var G = new T.Group(); G.name = name; W.prop(name, function (p) { var m = W.propMesh(g.e, p, W.PK[K || 'gold'], { em: em || 1.6 }); G.add(m); G.m = m; G.h = p.h; if (cb) cb(m, p.h); }); return G; }
  /* 會發光的一圈、一點（輪子、噴射口外面的光）*/
  var HM = {}; function halo(c, kd) { var k = c + kd; return HM[k] = HM[k] || W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin(c) }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1;', f: kd ? 'float r=length(vUv-.5)*2.;float a=exp(-pow((r-.72)*9.,2.))*.75+exp(-pow((r-.72)*3.4,2.))*.30;a*=smoothstep(1.,.86,r);gl_FragColor=vec4(c1*a*(.86+.14*sin(uTm*9.)),0.);' : 'float r=length(vUv-.5)*2.;float a=exp(-r*r*7.)*1.2*smoothstep(1.,.7,r);gl_FragColor=vec4(c1*a*(.85+.15*sin(uTm*13.)),0.);' }); }
  function disc(par, c, kd, r, x, y, z) { var o = new T.Mesh(new T.PlaneGeometry(2, 2), halo(c, kd)); o.scale.setScalar(r); o.position.set(x, y, z); o.renderOrder = 9; o.frustumCulled = false; par.add(o); return o; }
  /* 噴射的火：從噴射口往後（往 dx 那一邊）*/
  function jet(g, x, y, z, dx, dz, n, c) { for (var i = 0; i < n; i++) g.e.p(x + rnd(-.05, .05), y + rnd(-.05, .05), z + rnd(-.05, .05), dx * rnd(.7, 1.3), rnd(-.3, .3), dz * rnd(.7, 1.3), rnd(.16, .42), rnd(.16, .42), lin(i % 2 ? c : '#eaffff').multiplyScalar(1.5), 0, 0, 1.4); }

  /* ===== 天空重機 ===== */
  RD.bike = {
    n: '天空重機', sy: 0, ps: 'bike', vw: 'back', lk: 1.30, mk: function (g) {
      var G = new T.Group(), A, B, b = 0; A = load(g, 'bike', 'blue', 1.7, function (m, h) { h.parts.forEach(function (q) { if (q.k === 'wr' || q.k === 'wf') { disc(m, '#48dcff', 1, .56, q.p[0], q.p[1], .02); } }); }); B = load(g, 'bikeb', 'blue', 1.7, function (m, h) { h.ex.concat(h.pod).forEach(function (q, i) { disc(m, '#48dcff', 0, i < 2 ? .22 : .17, q[0], q[1], q[2] + .1); }); }); G.add(A, B); B.visible = false; B.rotation.y = -PI / 2;
      return { G: G, view: function (v) { b = v; A.visible = !v; B.visible = !!v; }, up: function (dt, t, p) {
        var m = A.m, h; if (!b && m) { m.pt.wr.rotation.z -= dt * 21; m.pt.wf.rotation.z -= dt * 21; h = A.h; var c = Math.cos(G.rotation.z), s = Math.sin(G.rotation.z), k = G.scale.x; [[h.ex, 2], [[h.ex[0], h.ex[1], -h.ex[2]], 1]].forEach(function (q) { jet(g, p[0] + (q[0][0] * c - q[0][1] * s) * k, p[1] + (q[0][0] * s + q[0][1] * c) * k, p[2] + q[0][2] * k, -9, 0, q[1], '#48dcff'); }); }
        else if (b && B.h) { h = B.h; k = G.scale.x; h.ex.forEach(function (q) { jet(g, p[0] + q[0] * k, p[1] + q[1] * k, p[2] + q[2] * k, 0, 8, 2, '#48dcff'); }); }
      } };
    }
  };
  /* ===== 星星飛板 ===== */
  RD.board = {
    n: '星星飛板', sy: .02, ps: 'surf', vw: 'back', lk: .12, lkb: PI / 2 + .1, mk: function (g) {
      var G = new T.Group(), A = load(g, 'board', 'blue', 1.7, function (m, h) { [1, -1].forEach(function (k) { disc(m, '#48dcff', 0, .24, h.ex[0] - .05, h.ex[1], h.ex[2] * k).rotation.y = PI / 2; disc(m, '#48dcff', 0, .20, h.ex[0] - .05, h.ex[1], h.ex[2] * k); }); }), b = 0; G.add(A);
      return { G: G, view: function (v) { b = v; }, up: function (dt, t, p) { var m = A.m, h = A.h, k = G.scale.x, c, s; if (!m) return; m.pt.gz.rotation.z -= dt * 7; m.pt.gx.rotation.x += dt * 5; m.pt.gy.rotation.y += dt * 4; G.rotation.z = Math.sin(t * 1.9) * .035; c = Math.cos(G.rotation.z); s = Math.sin(G.rotation.z); [1, -1].forEach(function (q) { var x = h.ex[0], y = h.ex[1], z = h.ex[2] * q; if (b) jet(g, p[0] + z * k, p[1] + y * k, p[2] - x * k, 0, 8, 2, '#48dcff'); else jet(g, p[0] + (x * c - y * s) * k, p[1] + (x * s + y * c) * k, p[2] + z * k, -8, 0, 2, '#48dcff'); }); } };
    }
  };
  W.RIDES.push('bike', 'board');

  /* 從旁邊看、從背後看：換成對的那一個 */
  var RI0 = P.ride; P.ride = function (k) { var r = RI0.call(this, k); r.bk = 0; if (r.view) r.view(0); return r; };
  P.rideView = function (b) { var r = this.rd; if (!r) return; r.bk = b ? 1 : 0; if (r.view) r.view(r.bk); };
  var RU0 = P.rideUp; P.rideUp = function (dt, x, y, z, on) { var g = this, r = g.rd, p = g.p, q; RU0.call(g, dt, x, y, z, on); if (!r) return; q = r.q; if (on) { if (q.sx) p.x = x + (r.bk ? 0 : q.sx); if (q.sz && r.bk) p.z = z + q.sz; if (q.lk !== undefined) p.look = r.bk ? (q.lkb === undefined ? PI : q.lkb) : q.lk; } };
})();
