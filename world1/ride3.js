/* world1/ride3.js — 《World One》時光大砲（老師 2026-12-26 訊息 64「請用心參照我提供的這兩部影片」：從大砲射到下一個地方）
   老師的星空大砲從地面升起來 ➜ 主角跳起來翻一圈，鑽進砲管 ➜ THREE! TWO! ONE!（每數一下，老師的金色時鐘亮一圈）
   ➜ FIRE! ➜ BOOM! 變成老師畫的彗星射出去 ➜ 時光隧道 ➜ 下一個地方。
   W.RD.shot ＝ 彗星（主角在裡面飛，天上也可以坐）；輪到 shot 的時候，P.nextLap（走到大門）、P.trip（離開地宮）改走 blast()。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, P = W.Game.prototype, PI = Math.PI, DG = PI / 180, RD = W.RD, N = W.RN, X = V(1, 0, 0);
  function NO() { }

  /* 老師的圖貼在一片板子上：q ＝ 圖的哪一塊 [左, 下, 寬, 高]；cut ＝ 剪成圓的（只用右半邊照鏡子，才不會剪到尾巴）；wv ＝ 尾巴會飄 */
  function Pic(par, n, q, w, h, o) {
    o = o || {}; var m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { t: W.shT(n), uQ: new T.Vector4(q[0], q[1], q[2], q[3]), uA: o.a === undefined ? 1 : o.a, uWv: o.wv || 0, uCt: o.cut ? 1 : 0, uB: 1, uDk: o.dk || 1.15 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec4 uQ;uniform float uA,uWv,uCt,uB,uDk;',
      f: 'vec2 q=vUv;if(uCt>.5)q.x=.5+abs(q.x-.5);if(uWv>0.){float n=texture2D(uN,vec2(q.x*1.3+uTm*1.7,q.y*.8+uTm*.2)).r-.5;q.y+=n*uWv*smoothstep(.74,.15,q.x);q.x+=(texture2D(uN,vec2(q.x*.7+uTm*1.1,q.y*1.6)).g-.5)*uWv*.5*smoothstep(.70,.3,q.x);}q=clamp(q,.004,.996);vec3 c=texture2D(t,uQ.xy+q*uQ.zw).rgb;vec2 b=min(vUv,1.-vUv);float ed=smoothstep(0.,.04,b.x)*smoothstep(0.,.05,b.y);if(uCt>.5)ed*=smoothstep(.5,.40,length(vUv-.5));c*=c*.40+.62;float lu=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*uA*ed*1.35*uB,clamp(lu*uDk,0.,1.)*min(uA,1.)*ed*.86);' }));   /* uDk ＝ 先把後面壓多暗（背景很亮的時候才看得到金色）*/
    var s = new T.Mesh(new T.PlaneGeometry(w, h, o.wv ? 24 : 1, 1), m); s.frustumCulled = false; s.renderOrder = o.ro === undefined ? 7 : o.ro; par.add(s); s.u = m.uniforms; return s;
  }

  /* ===== 彗星 ===== */
  RD.shot = {
    n: '', sy: 0, ps: 'dash', vw: 'side', lv: 1.1, hx: 1.6, pp: ['cannon'], mk: function (g) {
      var G = new T.Group(), k = +W.bag('shf', ['0', '1']), A = new T.Group(), B = new T.Group(), c, s1, s2, fl, me, lx = null, ly = 0, an = 0, cx = k ? .821 : .80, hw = .178;
      c = Pic(A, 'comet', [0, k ? 0 : .5, 1, .5], 9.6, 3.75, { wv: .16, dk: 1.7 }); c.position.set(-(cx - .5) * 9.6, .9, -.62);
      s1 = Pic(A, 'comet', [cx - hw, k ? 0 : .5, hw * 2, .5], 3.5, 3.75, { cut: 1, ro: 8, a: .8, dk: 1.7 }); s1.position.set(0, .9, -.60);
      s2 = Pic(B, 'comet', [cx - hw, k ? 0 : .5, hw * 2, .5], 4.0, 4.0, { cut: 1, ro: 7, dk: 1.7 }); s2.position.set(1.1, 1.0, 0); s2.rotation.order = 'YXZ'; s2.rotation.y = -PI / 2;
      fl = [[-.55, 1.5, .62], [-.55, 1.5, -.62], [-.55, .35, .72], [-.55, .35, -.72]].map(function (q, i) { return W.R2.flame(B, q[0], q[1], q[2], 2.2, .15, i % 2 ? '#ff9a2a' : '#2f9dff', '#fff6da'); });
      G.add(A); G.add(B); B.visible = false;
      return me = { G: G, fd: 1, view: function (v) { A.visible = !v; B.visible = !!v; me.b = v; }, up: function (dt, t, p) {
        var f = me.fd < 1 ? clamp(1 - (1 - me.fd) * 3.4, 0, 1) : 1, d, i, q; if (me.fd < 1 && !me.br) { me.br = 1; g.e.ring({ x: p[0], y: p[1] + .9, z: 0 }, 3.4, { c: '#bff2ff', m: .5 }); for (i = 0; i < 26; i++) { q = rnd(0, TAU); g.e.p(p[0], p[1] + .9, 0, Math.cos(q) * rnd(3, 9), Math.sin(q) * rnd(2, 8), rnd(-1, 2), rnd(.5, 1), rnd(.16, .5), lin(i % 2 ? '#ffd97a' : '#8fe2ff').multiplyScalar(1.6), 3, 5, 1.2); } }
        c.u.uA.value = f * (.94 + .06 * Math.sin(t * 23)); s1.u.uA.value = .8 * f; s1.rotation.z -= dt * 2.6; s2.u.uA.value = f; s2.rotation.z -= dt * 2.0; s1.scale.setScalar(1 + .04 * Math.sin(t * 17)); fl.forEach(function (o, i) { o.scale.x = (1.9 + .5 * Math.sin(t * 33 + i * 2)) * f; });
        /* 往下掉、往上飛的時候，彗星跟著斜 */
        if (!me.man && !g.sky && lx !== null && dt > .001) { var vx = (p[0] - lx) / dt, vy = (p[1] - ly) / dt, sp = Math.sqrt(vx * vx + vy * vy), w = me.b || sp < 3 || sp > 200 ? 0 : clamp(Math.atan2(vy, Math.max(.5, vx)), -.95, .95); an += (w - an) * Math.min(1, dt * 14); G.rotation.z = an; } lx = p[0]; ly = p[1]; me.an = g.sky || me.man ? 0 : an;
        /* 斜的時候，星星的中心還是要對準主角的身體 */
        q = me.man ? me.mp || 0 : me.an; d = me.man ? me.yw0 || 0 : 0; i = .9 * G.scale.x; G.position.x += i * Math.sin(q) * Math.cos(d); G.position.y += i * (1 - Math.cos(q)); G.position.z -= i * Math.sin(q) * Math.sin(d);
        if (f < .1) return; G.updateMatrixWorld(true); d = V(1, 0, 0).transformDirection(G.matrixWorld); for (i = 0; i < 3; i++) { q = -rnd(.3, me.b ? 2 : 6.5); g.e.p(p[0] + d.x * q + rnd(-.3, .3), p[1] + .9 + d.y * q + rnd(-.55, .55), p[2] + d.z * q + rnd(-.4, .3), -d.x * rnd(3, 9), -d.y * rnd(3, 9) + rnd(-.6, .6), -d.z * rnd(3, 9), rnd(.35, .8), rnd(.12, .38), lin(['#ffd97a', '#8fe2ff', '#ffffff'][i]).multiplyScalar(1.6), i === 2 ? 0 : 3, 0, 1); }
      } };
    }
  };
  /* 主角在彗星裡：整個人往前平平的飛 */
  var RU = P.rideUp; P.rideUp = function (dt, x, y, z, on) { RU.call(this, dt, x, y, z, on); var g = this, r = g.rd, h = g.hero, a; if (!r || r.k !== 'shot' || !on) return; h.noG = 2; if (h.tr && h.tr.cut) h.tr.cut(); /* 飛著的時候不留殘影、刀尖不拉線 */ g.p.look = r.bk ? PI : r.yw === undefined ? PI / 2 - .22 : r.yw; a = r.man ? r.pi || 0 : (r.an || 0) / DG; h.pit = (g.sky ? h.pit : 0) + (r.bk ? 26 : 28) - a; };

  /* ===== 大砲：升起來 ➜ 鑽進去 ➜ 3 2 1 ➜ 發射 ===== */
  function blast(g, o) {
    var p = g.p, h = g.hero, e = g.e, c = g.cam, por = e.W < e.H, x0 = p.x, gy = o.gy, S = por ? 1.32 : 1.5, far = !o.vault && W.bag('shv', ['up', 'far']) === 'far', yw = far ? 1.12 : -.42, A1 = far ? .56 : .84, gt = o.gate, GY = gy + (gt ? .60 : 0), pt = .10, pw = .10, rc = 0, sq = 0, t = 0, tt = 0, ph = 0, n = 0, em = 1.7, wait = 0, rise = 0,
      G = new T.Group(), m = null, hd = null, gun = null, rg = [], M = V(), dv = V(), bx, bz = gt ? -2.0 : far ? -1.6 : -2.2, com = null, ds = 0, sp = 0, lk = V(), cp = V(), q0 = 0, a0 = V(), a1 = V(), jm = null, fin = 0, fv = 46, WY = por ? '80%' : '82%';
    bx = gt ? gt.x + .35 - 1.05 * S : x0 + 1.5 - S * (-.3225 + 2.9 * Math.cos(yw)); G.position.set(bx, gy - 6, bz); G.visible = false; G.rotation.y = yw; G.scale.setScalar(S); e.S.add(G); W.shT('clk'); W.shT('comet'); W.shT('brs');
    W.prop('cannon', function (q) { if (fin) return; m = W.propMesh(e, q, W.PK.blue, { em: 1.7 }); hd = q.h; G.add(m); gun = m.pt.gun; [0, 1, 2].forEach(function (i) { var r = Pic(gun, 'clk', [0, 0, .75, 1], 1, 1, { a: 0, ro: 9, dk: 3.2 }); r.u.uB.value = 1.9; r.position.set(hd.mz[0] - hd.pv[0] + .30 + i * .82, hd.mz[1] - hd.pv[1], 0); r.rotation.order = 'YXZ'; r.rotation.y = PI / 2; r.k = 0; r.s = 2.0 + i * .75; r.scale.setScalar(.01); rg.push(r); }); });
    function dir() { return dv.set(Math.cos(pt) * Math.cos(yw), Math.sin(pt), -Math.cos(pt) * Math.sin(yw)); }
    function muz(q) { if (!gun) return q.set(x0 + 1.5, gy + 2.4, 0); gun.updateWorldMatrix(true, false); return q.set(hd.mz[0] - hd.pv[0], hd.mz[1] - hd.pv[1], 0).applyMatrix4(gun.matrixWorld); }
    function suck(k, r) { var i, a, b, q; for (i = 0; i < k; i++) { a = rnd(0, TAU); b = rnd(-1, 1); q = r * rnd(.7, 1.2); var X1 = Math.cos(a) * q, Y1 = b * q * .8, Z1 = Math.sin(a) * q * .6 + .4, L = rnd(.28, .5); e.p(M.x + X1, M.y + Y1, M.z + Z1, -X1 / L, -Y1 / L, -Z1 / L, L, rnd(.12, .34), lin(i % 3 ? '#8fe2ff' : '#ffe27a').multiplyScalar(1.7), i % 2 ? 1 : 0, 0, 0); } }
    function smoke(k) { for (var i = 0; i < k; i++) e.p(bx + rnd(-2.6, 3.4), GY + .15, bz + rnd(-1.6, 2.4), rnd(-3, 3), rnd(.5, 2.2), rnd(-.5, 1.6), rnd(.7, 1.3), rnd(.7, 1.6), lin(g.O.z && g.O.z.dust || '#dff0ff').multiplyScalar(.62), 2, -.2, 1.8); }
    g.nvT = (g.nvT || 0) + 1; if (g.H.nv) g.H.nv.classList.remove('on'); g.wow('時光大砲！'); W.mc && W.mc(g, 1, { x: bx, y: GY + .08, z: bz, s: 3.0 * S / 1.5, d: 2.4, lay: 1, a: 1.0 });
    /* 鏡頭：先看主角和大砲 ➜ 數 3 2 1 慢慢靠近砲口（從下面往上看）➜ 發射以後抬頭追彗星 */
    c.fn = function (dt) {
      dt = dt || 0; var D = (por ? 13.6 : 10.4), k = ph < 2 ? 0 : ph === 2 ? ss(0, 1.5, t) : 1, K = Math.min(1, dt * (ph >= 3 ? 9 : 5)); muz(M);
      q0 = bx + 1.6 * S / 1.5; a0.set(q0 - 1.0, gy + 2.3, D); a1.set(q0 + (por ? -.2 : .3), gy + (por ? 3.1 : 2.75), 0); if (k > 0) { a0.lerp(V(q0 - (far ? 2.6 : 1.7), gy + 1.05, D * (far ? 1.0 : 1.08)), k); a1.lerp(V(q0 + (por ? .1 : .7), gy + (por ? 4.6 : 4.15), -1), k); }
      if (com) { a1.set(com.x, com.y + .9, com.z); fv += ((far ? 40 : 56) - fv) * Math.min(1, dt * 5); }
      if (!c.b0) { c.b0 = 1; cp.copy(a0); lk.copy(a1); } cp.lerp(a0, K); lk.lerp(a1, K); e.look([cp.x, cp.y, cp.z], [lk.x, lk.y, lk.z], fv, 1); if (com) e.pp.rad = Math.max(e.pp.rad, .05);
    }; c.b0 = 0; e.C.init = 0; c.fn(0);
    g.mode = function (dt) {
      var i, u, k, q; tt += dt; t += dt; g.nova.x += (x0 - 2.6 - g.nova.x) * Math.min(1, dt * 3); if (W.sprUp) W.sprUp(e, dt);
      if (!m && ph < 3) { wait += dt; if (wait > 2.6) { ph = 3; t = .6; } }   /* 圖沒有下載下來 ➜ 不等了，直接變成彗星 */
      /* 時光大門縮成一顆星 ➜ 大砲從那裡升起來 */
      if (gt && gt.r1 && gt.r1.visible) { k = ss(.04, .46, tt); u = Math.max(.001, 1 - k); gt.r1.scale.setScalar(u); gt.pt.scale.setScalar(u); gt.r1.rotation.z -= dt * 16 * k; gt.r1.em.value = 1.6 + 4 * k; if (k > .5) { M.set(gt.x + .35, gy + gt.C, -2); suck(4, 2.6); } if (k >= .99) { gt.r1.visible = gt.pt.visible = false; W.fx(e, 'star', { x: gt.x + .35, y: gy + gt.C, z: -1.6, s: 8, d: .5, a: 1.2, rv: 2, c: '#8fe2ff' }); e.ring({ x: gt.x + .35, y: gy + gt.C, z: -1.8 }, 4.4, { c: '#ffe27a', m: .5 }); } }
      rise += m && (!gt || tt > .40) ? dt : 0; G.visible = rise > 0; k = U.back(clamp(rise / .50, 0, 1)); G.position.y = GY - 5.4 * S / 1.5 * (1 - k); if (rise > 0 && rise < .45) smoke(2); if (rise > 0 && !G.pl) { G.pl = 1; W.fx(e, 'pillar', { x: bx, y: GY + 3, z: bz - 1.2, s: 9, d: .8, a: .85, hold: 1, ro: 3, dt: 1, c: '#58c8ff' }); }
      pt += (pw - pt) * Math.min(1, dt * 13); rc *= Math.pow(.0016, dt); sq *= Math.pow(.004, dt); if (gun) { gun.rotation.z = pt; q = hd.pv; gun.position.set(q[0] - Math.cos(pt) * rc * .55, q[1] - Math.sin(pt) * rc * .55, 0); gun.scale.set(1 - sq * .16, 1 + sq * .13, 1 + sq * .13); m.em.value += (em - m.em.value) * Math.min(1, dt * 7); } muz(M); dir();
      rg.forEach(function (r, i) { r.k += ((r.on ? 1 : 0) - r.k) * Math.min(1, dt * 12); r.rotation.z += dt * (i % 2 ? -1.6 : 1.6) * (1 + sq * 5); r.scale.setScalar(Math.max(.01, r.s * (r.on ? U.back(clamp((tt - r.on) / .26, 0, 1)) : .01) * (com ? 1 + ds * .05 : 1))); r.u.uA.value = r.k * (com ? Math.max(0, 1 - ds * .055) : 1) * 1.15; });
      if (ph === 0) { h.set('win'); p.look = .45; p.y = gy; if (m && rise > .52) { ph = 1; t = 0; jm = [M.x + dv.x * .15, M.y - .55, M.z]; g.puff(p.x, gy, 12); e.ring({ x: p.x, y: gy + .15, z: 0 }, 2.4, { c: h.K.fx, m: .4 }); } }
      else if (ph === 1) {   /* 跳起來翻一圈 ➜ 被時鐘吸進砲管 */
        u = clamp(t / .66, 0, 1); k = u * u * (3 - 2 * u); p.x = lerp(x0, jm[0], k) + Math.sin(u * PI) * .9; p.y = lerp(gy, jm[1], k) + Math.sin(u * PI) * 2.5; p.z = lerp(0, jm[2], k); h.pit = -360 * ss(.12, .80, u); h.big = lerp(1, .42, ss(.55, 1, u)); h.set(u < .3 ? 'jump' : 'fall'); p.look = undefined; if (u > .4) suck(2, 1.7);
        if (u >= 1) { ph = 2; t = 0; n = 0; h.pit = 0; h.big = .02; rc = .5; sq = 1; W.fx(e, 'star', { x: M.x, y: M.y, z: M.z + .3, s: 5, d: .35, a: 1.15, rv: 2, c: '#8fe2ff' }); e.ring({ x: M.x, y: M.y, z: M.z }, 2.6, { c: '#bff2ff', m: .35 }); }
      } else if (ph === 2) {   /* 3、2、1：砲管一格一格抬起來，時鐘一圈一圈亮 */
        p.x = M.x; p.y = M.y - .9; p.z = M.z; h.big = .02; k = Math.floor(t / .60); if (k >= n && n < 3) { n++; pw = lerp(.10, A1, n / 3); sq = .8; em = 1.7 + n * 1.1; if (rg[n - 1]) rg[n - 1].on = tt; N.big(g, ['THREE!', 'TWO!', 'ONE!'][n - 1], { c: ['ice', 'gold', 'fire'][n - 1], sec: .44, y: WY }); e.ring({ x: M.x + dv.x, y: M.y + dv.y, z: M.z + dv.z }, 2 + n * .5, { c: '#ffe27a', m: .35 }); } suck(n + 1, 2.2);
        if (t > 1.84) { ph = 3; t = 0; N.big(g, 'FIRE!', { c: 'fire', sec: .42, y: WY }); sq = -1.2; em = 7; }
      } else if (ph === 3) {   /* 往後縮、吸最後一口氣 ➜ 砰！ */
        p.x = M.x; p.y = M.y - .9; p.z = M.z; h.big = .02; if (m) { rc = .9 * ss(0, .5, t); sq = -1.1 * ss(0, .5, t); suck(6, 2.8); }
        if (t > .56) {
          ph = 4; t = 0; rc = 1.7; sq = 1.4; dir(); q = a0.copy(M).addScaledVector(dv, .5); W.spr(e, 'brs', 1, { x: q.x, y: q.y, z: q.z + .5, s: por ? 8 : 9.5, d: .42, a: 1.2, g0: .35, g1: 1.15, dt: 0, ro: 41 }); W.spr(e, 'brs', 7, { x: q.x - dv.x * .6, y: q.y - dv.y * .6, z: q.z + .2, s: por ? 7 : 8, d: .7, a: 1, g0: .3, g1: 1.2, dt: 1, ro: 12, rv: .5 }); W.fx(e, 'star', { x: q.x, y: q.y, z: q.z + .6, s: 13, d: .5, a: 1.2, rv: 1.4, c: '#fff0b8' }); e.ring({ x: M.x, y: M.y, z: M.z }, 8, { c: '#ffe9a8', m: .7 }); e.shake && e.shake(.32); e.glows({ x: M.x, y: M.y, z: M.z }, 40, 11, '#ffd97a', .35, .8); smoke(26);
          for (i = 0; i < 34; i++) e.p(M.x, M.y, M.z, dv.x * rnd(4, 26) + rnd(-3, 3), dv.y * rnd(4, 26) + rnd(-3, 3), dv.z * rnd(4, 26) + rnd(-2, 2), rnd(.4, 1), rnd(.2, .7), lin(i % 3 ? '#ffb84a' : '#8fe2ff').multiplyScalar(1.7), i % 2 ? 4 : 1, 2, 1.4); N.big(g, 'BOOM!', { c: 'gold', sec: .62, y: WY });
          h.big = 0; h.jumpTo(); com = g.ride('shot'); com.man = 1; com.yw = PI / 2 - .22 + yw * .72; com.pi = pt / DG; com.mp = pt; com.yw0 = yw; com.G.rotation.order = 'YZX'; com.G.rotation.set(0, yw, pt); if (g.rideView) g.rideView(0); if (far) com.view(1); ds = .6; sp = 10; a1.copy(M); com.o0 = V(M.x, M.y, M.z);
        }
      }
      if (ph === 4) {
        sp += dt * (far ? 70 : 42); ds += sp * dt; q = com.o0; com.G.scale.setScalar(clamp(.45 + t * 3.4, 0, 1)); h.big = clamp(.45 + t * 3.4, 0, 1); com.G.rotation.set(0, yw, pt); g.rideUp(dt, q.x + dv.x * ds, q.y + dv.y * ds - .9 * h.big, q.z + dv.z * ds, 1); com.G.rotation.set(0, yw, pt);
        if (!fin && t > (far ? .74 : .58)) { fin = 1; g.iris({ a: .40, b: .5, c: far ? 'white' : 'blue' }, function () { e.S.remove(G); c.fn = null; h.big = 0; h.pit = h.roll = 0; p.z = 0; p.look = undefined; com.man = 0; com.yw = undefined; com.G.rotation.order = 'XYZ'; com.G.rotation.set(0, 0, 0); com.G.scale.setScalar(1); o.done(); g.tun('shot'); }); }
      }
    };
  }
  /* 走到時光大門 */
  var OK = function (k) { return k === 'door' || (!!RD[k] && k !== 'lift'); };
  var NL = P.nextLap; P.nextLap = function () {
    var g = this, p = g.p, G; if (g.trp || g.away()) return; if (W.peek('ride', W.RIDES, OK) !== 'shot') return NL.call(g); W.bag('ride', W.RIDES, OK); G = g.gate;
    g.relax(); g.trp = 1; p.st = 'mode'; p.vx = p.vy = 0; p.dir = 1; p.sl = p.ju = 0; p.y = g.O.top(p.x); g.hero.pit = 0; g.hero.sw = 0; g.nova.face('happy'); g.preNext(); if (G) { W.fx(g.e, 'star', { x: G.x + .35, y: p.y + 2.3, z: -1.4, s: 7, d: .7, rv: 1, a: 1.1 }); g.e.ring({ x: G.x + .35, y: p.y + 2.3, z: -1.4 }, 4, { c: '#9fe8ff', m: .6 }); }
    blast(g, { gy: p.y, gate: G && G.r1 ? G : null, done: function () { g.stow(); } });
  };
  /* 離開地宮 */
  var TR = P.trip; P.trip = function () {
    var g = this, p = g.p, O = g.vt; if (!O || W.peek('ride', W.RIDES) !== 'shot') return TR.call(g); W.bag('ride', W.RIDES);
    g.trp = 1; g.vk = null; p.st = 'mode'; p.vx = p.vy = 0; p.on = 0; p.dir = 1; p.sl = p.ju = 0; g.hero.pit = 0; g.relax(); g.hero.sw = 0; g.nova.face('happy'); blast(g, { gy: p.y, vault: 1, done: function () { O.G.visible = false; O.light(0); } });
  };
  /* 走路的時候先下載等一下要坐的 */
  var NG = P.nextG; P.nextG = function (k, o) { var g = this; NG.call(g, k, o); g.after(5, function () { var q = RD[W.peek('ride', W.RIDES)]; if (q && q.pp) q.pp.forEach(function (n) { W.prop(n, NO); }); if (q === RD.shot) ['clk', 'comet', 'brs'].forEach(W.shT); }); };
  var ST = P.step; P.step = function (dt) { var h = this.hero; if (h.noG) h.noG--; return ST.call(this, dt); };
  W.RIDES.push('shot'); W.R2.Pic = Pic;
})();
