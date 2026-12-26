/* world1/sky2.js — 《World One》奇幻的地方：另外三種玩法（sky.js 的 W.SKYM）
   dive 飛進畫裡：從主角背後看，每答對一個字就往畫裡面衝一段
   star 連成星座：每個字是一顆星星，答對就連起來；整句連好 ➜ 冰晶鳳凰飛出來，載主角走
   eat  變身：主角變成黃金光龍，一個字一個字吃掉 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, S = W.sh, B = W.B, P = W.Game.prototype, PI = Math.PI, H = W.SKYH, X1 = H.X1, Y1 = H.Y1, M = W.SKYM, D2 = PI / 180;
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }

  /* ===== 從前面飛過來的星輪（飛進畫裡用）===== */
  var NC = 72;
  function Stream(g) { var q = this; q.g = g; q.L = []; q.ob = new T.Object3D(); for (var i = 0; i < NC; i++) q.L.push({ on: 0 }); W.prop('coin', function (p) { W.coinMat = W.coinMat || W.propMat(p, W.PK.gold, { side: T.FrontSide, ns: 1, br: '2.35', em: { value: 2.4 } }); q.m = new T.InstancedMesh(p.g, W.coinMat, NC); q.m.frustumCulled = false; q.m.count = 0; if (g.dyn) g.dyn.add(q.m); }); }
  Stream.prototype.add = function (L) { var q = this, i = 0; L.forEach(function (a) { while (i < NC && q.L[i].on) i++; if (i >= NC) return; var o = q.L[i]; o.on = 1; o.s = 1; o.x = a[0]; o.y = a[1]; o.z = a[2]; o.p = i * .7; }); };
  Stream.prototype.up = function (dt, v) {
    var q = this, g = q.g, p = g.p, i, o, k = 0, dx, dy, d, b = q.ob, qz = g.sky && g.sky.ph === 'q' && g.cur && !g.cur.done; for (i = 0; i < NC; i++) {
      o = q.L[i]; if (!o.on) continue; if (qz && o.on === 1 && o.z > -16) { o.s -= dt * 5; if (o.s <= 0) { o.on = 0; continue; } }   /* 在看題目 ➜ 飛到前面的星輪收起來，不擋字 */ if (o.on === 1) { o.z += v * dt; dx = p.x - o.x; dy = p.y + .9 - o.y; if (o.z > -3.2 && o.z < 2 && dx * dx + dy * dy < 3.4) { o.on = 2; o.v = 6; } if (o.z > 8.5) o.on = 0; }
      if (o.on === 2) { o.v += dt * 60; dx = p.x - o.x; dy = p.y + .9 - o.y; d = Math.sqrt(dx * dx + dy * dy + o.z * o.z) || .01; var m = Math.min(d, o.v * dt); o.x += dx / d * m; o.y += dy / d * m; o.z -= o.z / d * m; if (d < .6) { o.on = 0; g.gain(1, o); continue; } }
      if (!o.on || !q.m) continue; d = q.cv && o.on === 1 ? q.cv(o.z) : null; b.position.set(o.x + (d ? d[0] : 0), o.y + (d ? d[1] : 0), o.z); b.rotation.set(0, Math.sin(g.t * 1.7 + o.p) * .6, -g.t * .6 - o.p); b.scale.setScalar(o.s); b.updateMatrix(); q.m.setMatrixAt(k++, b.matrix);
    } if (q.m) { q.m.count = k; q.m.visible = k > 0; q.m.instanceMatrix.needsUpdate = true; }
  };
  /* 一次一種隊形：z0 ＝ 多遠的地方開始 */
  function out(n, f) { var L = [], i; for (i = 0; i < n; i++) L.push(f(i / n, i)); return L; }
  var F3 = {
    ring: function (z) { return [0, 1, 2].reduce(function (L, k) { var cx = pick([-1.6, 0, 1.6]), cy = rnd(-.2, 1.6); return L.concat(out(9, function (u) { return [X1 + cx + Math.cos(u * TAU) * 1.35, Y1 + cy + Math.sin(u * TAU) * 1.35, z - k * 13]; })); }, []); },
    spiral: function (z) { return out(30, function (u, i) { var a = i * .48; return [X1 + Math.cos(a) * 2.2, Y1 + .7 + Math.sin(a) * 1.6, z - i * 1.4]; }); },
    heart: function (z) { return [0, 1].reduce(function (L, k) { return L.concat(out(18, function (u) { var a = u * TAU; return [X1 + 2.0 * Math.pow(Math.sin(a), 3), Y1 + .9 + (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * .125, z - k * 20]; })); }, []); },
    wave: function (z) { return out(30, function (u, i) { return [X1 + Math.sin(i * .30) * 3, Y1 + .5 + Math.sin(i * .19 + 1) * 1.1, z - i * 1.4]; }); },
    star: function (z) { return [0, 1].reduce(function (L, k) { return L.concat(out(20, function (u) { var c = Math.floor(u * 10), f = u * 10 - c, r0 = c % 2 ? .95 : 2.1, r1 = c % 2 ? 2.1 : .95, a0 = c / 10 * TAU + PI / 2, a1 = (c + 1) / 10 * TAU + PI / 2; return [X1 + lerp(Math.cos(a0) * r0, Math.cos(a1) * r1, f), Y1 + .8 + lerp(Math.sin(a0) * r0, Math.sin(a1) * r1, f), z - k * 20]; })); }, []); }
  };

  /* 從背後看：主角跟著手指，交通工具斜著轉彎 */
  function steerB(g, z, dt, hx, hy, sp) {
    var p = g.p, h = g.hero, r = g.rd, f = 1 - Math.exp(-dt * (sp || 6)), x0 = p.x, vx, ds = p.st === 'dash'; if (ds) g.dashUp(dt); else { p.x += (hx - p.x) * f; p.y += (hy - p.y) * f; }
    p.look = PI; vx = clamp((p.x - x0) / Math.max(dt, .001), -12, 12); z.ro = (z.ro || 0) + (clamp(vx * 5, -34, 34) - (z.ro || 0)) * Math.min(1, dt * 7); p.dir = 1; p.sl = (p.sl || 0) - (ds ? 0 : dt); h.roll = z.ro * .8; if (!ds) h.pit = r ? 0 : 0;
    if (r) { r.G.rotation.order = 'ZYX'; r.G.rotation.set(0, PI / 2, 0); g.rideUp(dt, p.x, p.y - r.q.sy, 0, !ds && p.sl <= 0); r.G.rotation.y = PI / 2; r.G.rotation.z += -z.ro * D2 + (z.rl || 0); if (r.q.back) r.q.back(r, z.ro); } if (ds) return;
    if (p.sl > 0) { h.sk = 1 - p.sl / p.slm; h.set(h.wk === 'bow' ? 'shoot' : 'slash'); } else if (!r) h.set('glide'); h.air = 1; p.vx = 0; p.vy = 0;
  }
  function backCam(g, z) { g.cam.fn = function (dt) { var e = g.e, D = e.W < e.H ? 11.6 : 8.6, p = g.p, k = Math.min(1, (dt || 0) * 5); z.kf *= Math.pow(.12, dt || 0); z.qx = (z.qx || 0) + ((p.x - X1) * .36 - (z.qx || 0)) * k; z.qy = (z.qy || 0) + (clamp(p.y - Y1 + 1.2, -1, 4) * .16 - (z.qy || 0)) * k; e.look([X1 + z.qx, Y1 + 2.5 + z.qy, D], [X1 + z.qx * .7, Y1 + 1.55 + z.qy * .8, -5], 50 + z.kf * 13, 1); if (z.kf > .05) e.pp.rad = Math.max(e.pp.rad, z.kf * .06); }; }
  function picB(g, z) { var x = g.p.x - X1, y = g.p.y - Y1 + 1.1; g.skp.view(z.ctr[0] + x * .018, z.ctr[1] + y * .014, x * .05, y * .04, z.cz, .84); }
  /* 風：一條一條從前面衝過來的光 */
  function wind(g, z, dt) { z.wn = (z.wn || 0) + dt * z.v * 1.5 * (g.e.q > 1 ? 1 : .5); var c = lin(z.L.li[5]).multiplyScalar(1.2); while (z.wn > 1) { z.wn -= 1; var a = rnd(0, TAU), r = rnd(2.6, 9); g.e.p(X1 + Math.cos(a) * r, Y1 + 1.6 + Math.sin(a) * r * .8, rnd(-34, -16), 0, 0, z.v * 1.5 + 6, 1.2, rnd(.05, .15), c, 1, 0, 0); } }

  W.SKYB = { steer: steerB, cam: backCam, pic: picB, wind: wind, Stream: Stream, F3: F3, out: out, glow: glow };   /* run2.js、run3.js 也用 */

  M.dive = {
    n: '飛進畫裡', back: 1, go: function (g, z) {
      var p = g.p, st = new Stream(g), por = g.e.W < g.e.H, free; z.cz = -.05; z.czT = .02; z.v = 34; z.vt = 22; z.ctr = [(z.fx - .5) * 4.6656, (z.fy - .5) * 2 * .5]; p.x = X1; p.y = Y1 - 5; p.z = 0; g.hero.yaw = PI; p.look = PI; z.hx = 0; z.hy = .05; backCam(g, z);
      free = function (sec) { z.ph = 'f'; z.ft = 0; z.fs = sec; z.vt = 22; var K = Object.keys(F3); st.add(F3[W.bag('f3', K)](-30)); if (sec > 4) g.after(1.9, function () { if (g.sky === z && z.ph === 'f') st.add(F3[W.bag('f3', K)](-46)); }); g.flyHint(); }; free(4.8);
      g.mode = function (dt) {
        z.t += dt; z.ft += dt; z.bo = Math.max(0, z.bo - dt); z.v += (z.vt - z.v) * Math.min(1, dt * 2.4); z.cz += (z.czT - z.cz) * Math.min(1, dt * 2.8); picB(g, z); st.up(dt, z.v); wind(g, z, dt); H.amb(g, z, dt * .5);
        var tx = z.hx, ty = z.hy; if (z.ph === 'f' && z.fid !== undefined && z.dr) { tx = clamp(z.fx1, -3.8, 3.8); ty = clamp(z.fy1, -1.7, 2.6); } else if (z.ph === 'f') { if (g.in.l || g.in.r) { z.kx = clamp((z.kx || 0) + ((g.in.r ? 1 : 0) - (g.in.l ? 1 : 0)) * 8 * dt, -3.8, 3.8); tx = z.kx; } if (g.in.j) ty = 2; } else { tx = 0; ty = por ? -2.0 : -1.75; } steerB(g, z, dt, X1 + tx, Y1 + ty + Math.sin(z.t * 1.7) * .08, z.ph === 'f' ? 7 : 5);
        if (z.ph === 'f' && z.ft > z.fs) { z.ph = 'q'; z.vt = 5; z.fid = undefined; z.kx = 0; H.ask(g, z, { c: X1, w: por ? 7.2 : 9.4, by: Y1, y: por ? 1.0 : 1.0, rs: 1.42, onTake: function (g, s) { z.czT += .30 / s.q.t.length; z.kf = 1; z.v = 30; }, onFull: function () { z.rl = 0; g.tw(z, 'rl', -TAU, .8, null, function () { z.rl = 0; }); st.add(F3.ring(-14)); z.vt = 16; }, after: function () { if (g.sky !== z) return; if (--z.q > 0) free(3.2); else g.skyOut(); } }); }
      };
    },
    out: function (g, z, dt, t, w) { var e = ss(.05, 1.15, t), p = g.p; if (z.x0 === undefined) { z.x0 = p.x; z.y0 = p.y; } g.hero.big = lerp(1, .22, e * e); steerB(g, z, dt, lerp(z.x0, w[0], e), lerp(z.y0, w[1] - .3, e), 14); if (g.rd) g.rd.G.scale.setScalar(lerp(1, .22, e * e)); z.v += dt * 50; wind(g, z, dt); }
  };

  /* ===== 連成星座 ===== */
  function glow(g, w, h, f, u) { var m = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: u, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1,c2;uniform float uK,uA,uL;', f: f }), o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.frustumCulled = false; o.renderOrder = 9; g.dyn.add(o); return o; }
  function Node(g, x, y) { var o = glow(g, 3.4, 3.4, 'vec2 q=(vUv-.5)*2.;float r=length(q),a=atan(q.y,q.x);float s=exp(-abs(q.x)*22.)*exp(-abs(q.y)*3.4)+exp(-abs(q.y)*22.)*exp(-abs(q.x)*3.4);float d=exp(-r*r*46.)*1.6+exp(-r*5.)*.55;float t=.85+.15*sin(uTm*3.+uL);float rg=smoothstep(.02,.0,abs(r-.30))*step(.5,fract(a*1.2732+uTm*.12));gl_FragColor=vec4((mix(c1,c2,exp(-r*9.))*(s+d)*t+c1*rg*.8)*uA*smoothstep(1.,.6,r),0.);', { c1: lin('#6fd8ff'), c2: lin('#ffffff'), uK: 1, uA: 0, uL: rnd(0, 6) }); o.position.set(x, y, -.15); g.tw(o.material.uniforms.uA, 'value', 1, .3); return o; }
  function Link(g, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || .1, o = glow(g, 1, 1, 'float y=abs(vUv.y-.5)*2.,x=vUv.x;float on=smoothstep(uK+.02,uK,x);float n=texture2D(uN,vec2(x*uL*.14-uTm*.35,.3)).r;float core=smoothstep(.13,.02,y),halo=exp(-y*y*7.)*(.28+.5*n);float fl=pow(.5+.5*sin(x*uL*3.2-uTm*8.),10.)*exp(-y*y*22.);vec3 c=c1*halo+mix(c1,c2,.7)*core*.95+c2*fl*.9;c+=c2*exp(-pow((x-uK)*uL*1.6,2.))*exp(-y*y*5.)*step(uK,.995)*1.6;gl_FragColor=vec4(c*on*uA,0.);', { c1: lin('#3fb8ff'), c2: lin('#e8fbff'), uK: 0, uA: 1, uL: L }); o.scale.set(L, .85, 1); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -.2); o.rotation.z = Math.atan2(dy, dx); g.tw(o.material.uniforms.uK, 'value', 1.02, .28); return o; }
  M.star = {
    n: '星座', go: function (g, z) {
      var p = g.p, por = g.e.W < g.e.H, u = g.skp.u.uTi.value, free, N = [], K = []; u.set(.50, .60, 1.05, .82); z.sk = []; for (var i = 0; i < 26; i++) z.sk.push([rnd(-9, 10), rnd(-1, 6), rnd(.10, .30), rnd(0, 6)]); z.pan = .16; z.ph = 'f'; z.D = 8.7; p.x = X1 - 8; p.y = Y1 + 2.4; H.sideCam(g, z);
      free = function (sec) { z.ph = 'f'; z.ft = 0; z.fs = sec; z.vt = 9; g.coins = new W.Coins(g, H.coins(z.bx + 9, Y1 + .4), .84); g.flyHint(); }; free(3.2);
      g.mode = function (dt) {
        z.t += dt; z.ft += dt; z.v += (z.vt - z.v) * Math.min(1, dt * 2.2); z.bx += z.v * dt; p.x += z.v * dt; z.D += ((z.ph === 'f' ? 8.7 : 10.6) - z.D) * Math.min(1, dt * 2.2); z.pan = Math.min(.95, z.pan + dt * (.004 + z.v * .0075)); H.pic(g, z, dt); H.amb(g, z, dt * .5); B.px = z.bx;
        z.sk.forEach(function (s) { if (Math.random() < dt * 1.4) g.e.p(z.bx + s[0], Y1 + s[1], -3, -z.v * .3, 0, 0, 1.0, s[2] * 1.6, lin('#dff2ff'), 3, 0, 0); });
        var hx, hy; if (z.ph === 'f' && z.fid !== undefined && z.dr) { hx = clamp(z.fx1, -4.4, 4.2); hy = clamp(z.fy1, -2, 3.3); } else { hx = z.ph === 'f' ? -2.3 : por ? -2.2 : -3.6; hy = .1 + Math.sin(z.t * 1.6) * .16; if (g.in.r && z.ph === 'f') hx = 2; if (g.in.j && z.ph === 'f') hy = 3; } H.steer(g, z, dt, z.bx + hx, Y1 + hy, z.ph === 'f' ? 6.5 : 4); if (z.px && z.pu) z.pu(dt);
        if (z.ph === 'f' && z.ft > z.fs) { z.ph = 'w'; z.vt = 0; z.fid = undefined; }
        if (z.ph === 'w' && z.v < 1.2) {
          z.ph = 'q'; z.last = null; H.ask(g, z, {
            onTake: function (g, s) { var a = g.tq; N.push(Node(g, a[0], a[1])); if (z.last) K.push(Link(g, z.last, a)); z.last = a; },
            onFull: function () { N.concat(K).forEach(function (o, i) { var m = o.material.uniforms.uA; g.after(.05 * i, function () { g.tw(m, 'value', 2.4, .2, null, function () { g.tw(m, 'value', 1.2, .5); }); }); }); },
            after: function () { if (g.sky !== z) return; if (--z.q > 0) { N.concat(K).forEach(function (o) { g.tw(o.material.uniforms.uA, 'value', 0, .5); }); N = []; K = []; free(2.8); } else M.star.rise(g, z, N, K); }
          });
        }
      };
    },
    /* 星座變成冰晶鳳凰，飛過來載主角 */
    rise: function (g, z, N, K) {
      var u = g.U = g.U || {}, q = u.p = u.p || new W.IcePhx(g.e), o = q.o, cx = 0, cy = 0, t = 0; N.forEach(function (n) { cx += n.position.x / N.length; cy += n.position.y / N.length; }); g.wow('冰晶鳳凰！'); u.f = null; o.visible = true; z.px = q; N.concat(K).forEach(function (n) { g.tw(n.material.uniforms.uA, 'value', 0, .7); }); W.fx(g.e, 'star', { x: cx, y: cy, z: 0, s: 9, d: .6, rv: 1, a: 1.2 }); g.e.ring({ x: cx, y: cy, z: 0 }, 5, { c: '#9fe8ff', m: .6 }); g.e.glows({ x: cx, y: cy, z: 0 }, 40, 9, '#bfefff', .3, .9);
      z.pu = function (dt) { t += dt; var a = eo(clamp(t / .6, 0, 1)), b = ss(.55, 1.15, t), s = lerp(.5, 4.0, a); if (z.lv) return; o.position.set(lerp(cx, g.p.x + .1, b), lerp(cy, g.p.y - .1, b) + Math.sin(t * 6) * .08, lerp(-.8, -.55, b)); o.scale.setScalar(s * lerp(1, .78, b)); o.rotation.set(-.05, .22, 0); q.m.uniforms.uF.value = .05 + .40 * Math.sin(t * 8); q.m.uniforms.uB.value = .22 + .28 * Math.cos(t * 8); q.m.uniforms.uA.value = clamp(t / .2, 0, 1); for (var i = 0; i < 2; i++) g.e.p(o.position.x + rnd(-s, s) * .8, o.position.y + rnd(-.4, .4) * s, -.4, -2, rnd(-2, 0), 0, .8, rnd(.12, .34), lin('#9fe8ff'), 0, 0, .6); };
      g.after(1.35, function () { if (g.sky === z) { if (g.rd) { var r = g.rd; g.rd = null; g.e.S.remove(r.G); if (r.kill) r.kill(); } g.skyOut(); } });
    },
    fly: function (g, z, dt, t) { var q = z.px, o; if (!q) return; o = q.o; var k = g.hero.big || 1; o.position.set(g.p.x, g.p.y + .35 * k, -.55); o.scale.setScalar(3.1 * k); q.m.uniforms.uF.value = .05 + .45 * Math.sin(t * 11); q.m.uniforms.uB.value = .2 + .3 * Math.cos(t * 11); },
    end: function (g, z) { if (z.px) z.px.o.visible = false; }
  };

  /* ===== 變成黃金光龍 ===== */
  M.eat = {
    n: '變身', side: 1, go: function (g, z) {
      var p = g.p, por = g.e.W < g.e.H, u = g.U = g.U || {}, q = u.d = u.d || new W.LongDragon(g.e), hd = z.hd = { x: X1 - 2.6, y: Y1 + .9, a: 0, v: 9 }, tr = [], ST = .15, S0 = 0, acc = 0, free, i, DL = z.DL = 11.5; u.f = null; z.dg = q; z.pan = .10; z.ph = 'i'; z.D = 8.7; p.x = X1 - 8; p.y = Y1 + 1.6; H.sideCam(g, z);
      var push = function (x, y) { var L = tr[tr.length - 1], dx, dy, d; if (!L) { tr.push([x, y]); return; } dx = x - L[0]; dy = y - L[1]; d = Math.sqrt(dx * dx + dy * dy); while (d >= ST) { L = [L[0] + dx / d * ST, L[1] + dy / d * ST]; tr.push(L); if (tr.length > 180) { tr.shift(); S0 += ST; } dx = x - L[0]; dy = y - L[1]; d = Math.sqrt(dx * dx + dy * dy); } acc = d; };
      var len = function () { return S0 + (tr.length - 1) * ST + acc; }, warp = function (x) { for (i = 0; i < tr.length; i++) tr[i][0] += x; };
      q.pt = function (s, v) { var n = tr.length, k = (s - S0) / ST, j = Math.floor(k), a, b, f, Z = -(len() - s) * .11; if (n < 2) return v.set(hd.x, hd.y, 0); if (k <= 0) return v.set(tr[0][0] + (tr[1][0] - tr[0][0]) * k, tr[0][1] + (tr[1][1] - tr[0][1]) * k, Z); if (j >= n - 1) { a = tr[n - 2]; b = tr[n - 1]; f = k - (n - 1); return v.set(b[0] + (b[0] - a[0]) * f, b[1] + (b[1] - a[1]) * f, Z); } a = tr[j]; b = tr[j + 1]; f = k - j; return v.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Z); }; q.D = DL; q.L = 999; q.pl = 1;
      /* 往一個地方飛：轉彎有限度，才會像真的龍 */
      var go = function (dt, tx, ty, v, w) { var da = Math.atan2(ty - hd.y, tx - hd.x) - hd.a; da -= TAU * Math.round(da / TAU); hd.a += clamp(da, -w * dt, w * dt); hd.v += (v - hd.v) * Math.min(1, dt * 7); hd.x += Math.cos(hd.a) * hd.v * dt; hd.y += Math.sin(hd.a) * hd.v * dt; };
      free = function (sec) { z.ph = 'f'; z.ft = 0; z.fs = sec; z.vt = 10; g.coins = new W.Coins(g, H.coins(z.bx + 9, Y1 + .6).concat(sec > 4 ? H.coins(z.bx + 28, Y1 + .6) : []), .84); g.flyHint(); };
      z.vt = 7; if (g.rd) { var r0 = g.rd, s0 = 0; g.rd = null; (g.fly1 = g.fly1 || []).push(function (dt) { s0 += dt; r0.t += dt; var P3 = [X1 - 3 + 8 * s0 + 14 * s0 * s0, Y1 - .2 + 8 * s0 * s0, -4 * s0]; r0.G.position.set(P3[0], P3[1], P3[2]); r0.up(dt, r0.t, P3); if (s0 > 1.3) { g.e.S.remove(r0.G); if (r0.kill) r0.kill(); return false; } return true; }); }
      z.dash = function (x, y, f) { z.eq = { x: x, y: y, f: f, t: 0 }; p.st = 'dash'; return true; }; z.chg = 0;
      g.mode = function (dt) {
        z.t += dt; z.ft = (z.ft || 0) + dt; z.v += (z.vt - z.v) * Math.min(1, dt * 2.2); var mv = z.v * dt, hx, hy, x0 = hd.x, y0 = hd.y, c; z.bx += mv; z.D += ((z.ph === 'q' ? 10.6 : 8.7) - z.D) * Math.min(1, dt * 2.2); z.pan = Math.min(.96, z.pan + dt * (.004 + z.v * .0062)); H.pic(g, z, dt); H.amb(g, z, dt * .7); B.px = z.bx;
        if (z.ph === 'i') { /* 變身：時鐘法陣 ➜ 一道光 ➜ 龍 */
          p.x += mv; p.x += (z.bx - 2.6 - p.x) * Math.min(1, dt * 5); p.y += (Y1 + .3 - p.y) * Math.min(1, dt * 5); g.hero.set('win'); g.hero.air = 1; g.hero.ckOn = 1; if (!z.chg && z.t > .55) { z.chg = 1; g.wow('變身！'); W.fx(g.e, 'clock', { x: p.x, y: p.y + 1, z: -.6, s: 9, d: 1.1, rv: 6, a: 1.2, ro: 9 }); } if (z.chg === 1 && z.t > 1.15) { z.chg = 2; W.fx(g.e, 'star', { x: p.x, y: p.y + 1, z: .4, s: 11, d: .7, rv: 1, a: 1.3 }); W.fx(g.e, 'pillar', { x: p.x, y: p.y + 1.2, z: -.6, s: 11, d: 1, a: 1.1, hold: 1, ro: 6 }); g.e.glows({ x: p.x, y: p.y + 1, z: 0 }, 46, 10, '#ffd257', .34, .9); g.e.ring({ x: p.x, y: p.y + 1, z: 0 }, 5, { c: '#ffe27a', m: .6 }); g.kick = 1; z.kf = 1; g.hero.big = .02; g.hero.ckOn = 0; hd.x = p.x; hd.y = p.y + .9; hd.a = 0; tr = []; S0 = 0; for (i = 0; i < 90; i++) tr.push([hd.x - (90 - i) * ST, hd.y + Math.sin(i * .09) * .5]); q.o.visible = true; z.da = 0; free(4.6); } return;
        }
        z.da = Math.min(1, (z.da || 0) + dt * 5); p.dir = 1; g.hero.set('glide'); g.hero.big = .02; g.hero.air = 1;
        if (z.lv) return;
        if (z.eq) { c = z.eq; c.t += dt; go(dt, c.x, c.y, 25, 13 + c.t * 70); if (Math.pow(hd.x - c.x, 2) + Math.pow(hd.y - c.y, 2) < 1.1 || c.t > .85) { z.eq = null; p.st = 'play'; g.stop = .05; z.kf = .5; W.fx(g.e, 'star', { x: c.x, y: c.y, z: .3, s: 5, d: .4, rv: 1.2, a: 1.1 }); c.f(); } }
        else if (z.ph === 'f' || z.ph === 'w') { if (z.fid !== undefined && z.dr && z.ph === 'f') { hx = clamp(z.fx1, -4.2, 4.4); hy = clamp(z.fy1 + .9, -1.4, 4.2); } else { hx = z.ph === 'w' ? -.6 : 1.3; hy = .9 + Math.sin(z.t * 1.9) * .9; if (g.in.r) hx = 3; if (g.in.j) hy = 3.6; } hd.x += mv; hd.x += (z.bx + hx - hd.x) * (1 - Math.exp(-dt * 5)); hd.y += (Y1 + hy - hd.y) * (1 - Math.exp(-dt * 5)); hd.a = Math.atan2(hd.y - y0, hd.x - x0); hd.v = Math.max(5, z.v); }
        else { c = [z.bx + (por ? -1.0 : -2.7), Y1 + (por ? -.9 : .75)]; hx = Math.atan2(hd.y - c[1], hd.x - c[0]) - .75; hy = por ? 1.5 : 1.85; go(dt, c[0] + Math.cos(hx) * hy, c[1] + Math.sin(hx) * hy, 5.4, 7); }
        push(hd.x, hd.y); q.up(len(), z.t, z.da); p.x = hd.x - .4; p.y = hd.y - .9; p.vx = z.v; p.vy = 0; if (Math.random() < .8) g.e.p(hd.x - rnd(0, 6), hd.y + rnd(-1, 1), rnd(-.6, .4), rnd(-3, 0), rnd(-.6, .6), 0, rnd(.4, .9), rnd(.12, .34), lin(pick(['#ffc94a', '#fff0b8'])).multiplyScalar(1.3), pick([0, 3]), 0, 1.2);
        if (z.ph === 'f' && z.ft > z.fs) { z.ph = 'w'; z.vt = 0; z.fid = undefined; }
        if (z.ph === 'w' && z.v < 1.2) { z.ph = 'q'; H.ask(g, z, { onFull: function () { g.xcoin(hd.x, hd.y, 16); }, after: function () { if (g.sky !== z) return; if (--z.q > 0) free(3.4); else g.skyOut(); } }); }
      };
      z.go = go; z.push = function () { push(hd.x, hd.y); }; z.len = len;
    },
    out: function (g, z, dt, t, w) { var hd = z.hd, q = z.dg, e = ss(.2, 1.15, t), c = clamp(t / .5, 0, 1); hd.D0 = hd.D0 || q.D; z.go(dt, w[0], w[1], lerp(9, 17, c), 9 + t * 26); if (Math.pow(hd.x - w[0], 2) + Math.pow(hd.y - w[1], 2) < .5) hd.v = 2; q.D = lerp(hd.D0, 2.6, e * e); z.push(); q.up(z.len(), z.t, 1 - ss(1.1, 1.35, t)); g.p.x = hd.x - .4; g.p.y = hd.y - .9; },
    end: function (g, z) { var q = z.dg; if (q) { q.o.visible = false; q.pl = 0; delete q.pt; } g.hero.big = 0; }
  };
  var TK0 = P.take; P.take = function (q) { this.tq = [q.x, q.y]; return TK0.call(this, q); };
  var DS0 = P.dash; P.dash = function (x, y, f) { var z = this.sky; if (z && z.dash && !z.lv) return z.dash(x, y, f); return DS0.call(this, x, y, f); };
  var DV0 = P.dive; P.dive = function (why) { var g = this, z = g.sky; if (z && z.dg) { z.dg.o.visible = false; g.hero.big = 0; W.fx(g.e, 'star', { x: g.p.x + .4, y: g.p.y + .9, z: .3, s: 7, d: .5, rv: 1, a: 1.1 }); g.hero.jumpTo(); } if (z && z.m.back) { g.p.look = undefined; g.hero.roll = 0; } DV0.call(g, why); };
})();
