/* world1/life.js — 《World One》突然出現的生物（老師 21 星空鯨魚、魟魚；24 光水母、金色錦鯉）
   天上飛的時候：錦鯉一群繞著主角游、水母往上飄（碰到 ＝ 星幣）、鯨魚躍出來、魟魚編隊飛過去；出題的時候就離開，不擋字
   地上跑的時候：三種新驚奇（wonder.js 的 W.SUP）whale 鯨魚躍出來、koi 錦鯉帶路、jelly 踩水母彈高高
   圖 ＝ h/life.webp（_life.py：左半顏色、右半形狀）；立體 ＝ h/swh、h/man（_cre.py）。放在 ride2.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, ss = W.ss, rnd = U.rnd, B = W.B, P = W.Game.prototype, PI = Math.PI, RD = W.RD, R2 = W.R2, H = W.SKYH, Y1 = H.Y1, X1 = H.X1, sin = Math.sin, cos = Math.cos;
  var LF = W.LIFE = { n: 0 };   /* 現在有幾隻在畫面裡（檢查用：走了要歸零）*/
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function NO() {}
  function tex() { var t = E3.tex(W.HDIR + 'life', 0); if (!t.w1) { t.w1 = 1; t.premultiplyAlpha = false; } return t; }

  /* ===== 一群會發光的魚／水母：一次畫完。每一隻 {x y z s ry rz ph 節拍 a 濃度 gl 多亮 w 擺多大} ===== */
  var KV = 'float s=.5-p.x,k=5.4*s-aQ.x,th=aQ.w*(.22+s)*cos(k);p.z+=aQ.w*(.08+s*s)*sin(k)*.20;p.x=.5-s*(1.-.42*th*th);p.y+=sin(9.*s-aQ.x*1.3+p.y*7.)*.030*s*s*aQ.w;vS=.86+.30*cos(th*1.7+.5);',
    JV = 'float h=1.-uv.y,k=.5+.5*sin(aQ.x);k*=k;float r=smoothstep(.03,.27,h),t=max(0.,h-.27)/.73;p.x*=1.-.20*k*r*(1.-.55*t);p.y+=.055*k*(1.-r)+(.10*k-.05)*t;p.x+=(sin(t*4.6-aQ.x*.85+p.x*2.6)*.13+sin(t*9.-aQ.x*1.3+p.x*7.)*.035)*pow(t,1.2)*aQ.w;p.z+=.30*sqrt(max(0.,1.-p.x*p.x*5.))*(1.-smoothstep(.1,.34,h));vS=.86+.34*k;';
  function School(g, kind, n) {
    var q = this, ge = kind ? new T.PlaneGeometry(1, 1.4375, 8, 24) : new T.PlaneGeometry(1, .5625, 24, 6), i; q.g = g; q.k = kind; q.L = []; q.at = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); q.at.setUsage(T.DynamicDrawUsage); ge.setAttribute('aQ', q.at);
    var m = q.mt = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { t: tex(), uK: V(1, 1, 1) }, vd: 'attribute vec4 aQ;varying vec3 vQ;varying float vS;', v: (kind ? JV : KV) + 'vQ=vec3(aQ.y,aQ.z,aQ.x);p=(instanceMatrix*vec4(p,1.)).xyz;wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec3 uK;varying vec3 vQ;varying float vS;' + W.DEC, f: 'vec2 q=vec2(vUv.x*.5,' + (kind ? '.71875*vUv.y' : '.71875+.28125*vUv.y') + ');vec3 c=w1D(texture2D(t,q).rgb);float a=max(texture2D(t,q+vec2(.5,0.)).r*' + (kind ? '.60' : '.94') + ',min(1.,max(c.r,max(c.g,c.b))));float n=texture2D(uN,vUv*vec2(1.7,1.1)+vec2(-uTm*.21,uTm*.13)+vQ.z*.01).r;c*=(' + (kind ? '1.22' : '.98') + '*vS+pow(n,4.)*' + (kind ? '2.4' : '1.7') + ')*(1.+vQ.y*1.6);gl_FragColor=vec4(c*uK*vQ.x,a*vQ.x);' }));
    q.m = new T.InstancedMesh(ge, m, n); q.m.frustumCulled = false; q.m.renderOrder = 8; q.m.count = 0; q.ob = new T.Object3D(); q.ob.rotation.order = 'YZX'; g.e.S.add(q.m); LF.n++; for (i = 0; i < n; i++) q.L.push({ x: 0, y: 0, z: 0, s: 1, ry: 0, rz: 0, ph: rnd(0, 6), a: 0, gl: 0, w: 1, i: i, hit: 0 });
  }
  /* 自己會發光：晚上、下雨天的顏色不會把牠們染色 */
  function lit(g, v) { var a = g.e.pp, b = g.pp0, K = function (n) { return b ? clamp(b.ex * b[n] / Math.max(.05, a.ex * a.tint[n]), 1, 2.4) : 1; }; v.set(K('r'), K('g'), K('b')); }
  School.prototype.draw = function () { var q = this, k = 0, o = q.ob, A = q.at.array; lit(q.g, q.mt.uniforms.uK.value); q.L.sort(function (a, b) { return a.z - b.z; }).forEach(function (f) { if (f.a < .01) return; o.position.set(f.x, f.y, f.z); o.rotation.set(0, f.ry, f.rz); o.scale.set(f.s, f.s * (f.fy || 1), f.s); o.updateMatrix(); q.m.setMatrixAt(k, o.matrix); A[k * 4] = f.ph; A[k * 4 + 1] = f.a; A[k * 4 + 2] = f.gl; A[k * 4 + 3] = f.w; k++; }); q.m.count = k; q.m.visible = k > 0; q.m.instanceMatrix.needsUpdate = true; q.at.needsUpdate = true; };
  School.prototype.kill = function () { var q = this; if (q.m.parent) { q.m.parent.remove(q.m); LF.n--; } q.m.geometry.dispose(); q.mt.dispose(); if (q.m.dispose) q.m.dispose(); };
  /* 碰到了嗎：碰到 ＝ 亮一下、送星幣 */
  School.prototype.touch = function (rx, ry) { var q = this, g = q.g, p = g.sky && g.sky.hd ? { x: g.sky.hd.x, y: g.sky.hd.y - .9, z: 0 } : g.p; q.L.forEach(function (f) { if (f.hit || f.a < .5 || Math.abs(f.z - (p.z || 0)) > 1.7 || Math.abs(f.x - p.x) > rx || Math.abs(f.y - p.y - .9) > ry) return; f.hit = 1; f.gl = 1.4; g.gain(3, { x: f.x, y: f.y }); g.e.glows({ x: f.x, y: f.y, z: f.z }, 14, 5, q.k ? '#9fe8ff' : '#ffe08a', .26, .7); W.fx(g.e, 'star', { x: f.x, y: f.y, z: f.z + .2, s: 3.4, d: .4, a: 1, rv: 1.4 }); g.xcoin(f.x, f.y, 3); }); };

  /* ===== 星空鯨魚、魟魚怎麼游 ===== */
  W.swimW = function (b, w, k) {
    b.root.rotation.z = .035 * k * sin(w + .4); b.head.rotation.z = -.05 * k * sin(w + 1); b.s1.rotation.z = .040 * k * sin(w - .5); b.s2.rotation.z = .060 * k * sin(w - 1); b.s3.rotation.z = .085 * k * sin(w - 1.5); b.s4.rotation.z = .115 * k * sin(w - 2); b.fl.rotation.z = .26 * k * sin(w - 2.7);
    [['L', 1], ['R', -1]].forEach(function (z) { var q = z[0], g = z[1]; b['fa' + q].rotation.set(g * (.34 + .26 * k * sin(w * .72)), -g * (.10 + .16 * k * sin(w * .72 + 1.2)), 0); b['fb' + q].rotation.x = g * (.10 + .24 * k * sin(w * .72 - .8)); b['ta' + q].rotation.x = g * .20 * k * sin(w - 3.3); });
  };
  W.swimM = function (b, w, k) { [['L', -1], ['R', 1]].forEach(function (z) { var q = z[0], g = z[1]; b['w1' + q].rotation.x = g * (.12 + .32 * k * sin(w)); b['w2' + q].rotation.x = g * (.04 + .34 * k * sin(w - .7)); b['w3' + q].rotation.x = g * (.02 + .38 * k * sin(w - 1.4)); }); b.root.rotation.z = .05 * k * sin(w - 1.2); for (var i = 1; i < 5; i++) { b['t' + i].rotation.z = .07 * sin(w * 1.1 - i * .7); b['t' + i].rotation.y = .06 * sin(w * .6 - i * .8); } };
  /* 身體旁邊的星光 */
  function dust(g, G, L, W_, n, s) { for (var i = 0; i < n; i++) { var a = V(rnd(-L * .6, L * .38), rnd(-W_ * .8, .1), rnd(-W_, W_)).applyMatrix4(G.matrixWorld); g.e.p(a.x, a.y, a.z, rnd(-.5, .5), rnd(-.5, .7), rnd(-.3, .3), rnd(.8, 1.8), rnd(.10, .34) * (s || 1), lin(pick(['#8fdcff', '#ffe6a8', '#ffffff', '#a99cff'])).multiplyScalar(1.4), 3, 0, .3); } }

  RD.swh = {
    n: '星空鯨魚', lv: 2.05, sy: .05, ps: 'surf', vw: 'back', lk: PI / 2 - .45, sd: -.26, hx: 1.1, big: 1, pp: ['swh'], mk: function (g) {
      var G = new T.Group(), A = R2.cre(g, 'swh', 2.0), w = 0; G.add(A);
      return { G: G, view: NO, up: function (dt, t, p) { if (!A.m) return; w += dt * (2.3 + (g.sky && g.sky.bo ? g.sky.bo * 3 : 0)); W.swimW(A.m.bn, w, 1); if (Math.random() < dt * 34) dust(g, G, 7, 1.1, 1, 1); } };
    }
  };
  RD.man = {
    n: '星空魟魚', lv: 1.0, sy: .20, ps: 'surf', vw: 'back', lk: PI / 2 - .35, sd: -.20, hx: .5, big: 1, pp: ['man'], mk: function (g) {
      var G = new T.Group(), I = new T.Group(), A = R2.cre(g, 'man', 2.0), w = 0, b = 0; G.add(I); I.add(A);
      return { G: G, view: function (v) { b = v; }, up: function (dt, t, p) { if (!A.m) return; w += dt * (g.sky && g.sky.ph === 'q' ? 3 : 4.4); W.swimM(A.m.bn, w, 1); I.rotation.x += ((b ? .10 : .30) - I.rotation.x) * Math.min(1, dt * 4); if (Math.random() < dt * 30) dust(g, G, 3.4, 1.0, 1, .8); } };
    }
  };
  RD.car.pp = ['car']; RD.jet.pp = ['jet']; RD.train.pp = ['loco', 'wagon']; RD.peg.pp = ['peg']; W.RIDES.push('swh', 'man');
  /* 下一個要坐的交通工具先下載 */
  var DV2 = P.dive; P.dive = function (why) { var q = RD[W.peek('ride', W.RIDES)]; if (q && q.pp) q.pp.forEach(function (n) { W.prop(n, NO); }); DV2.call(this, why); };

  /* ===== 出來的方法：每一種回傳 up(dt) ➜ false ＝ 走完了 ===== */
  function mkC(g, n, s) { var G = R2.cre(g, n, 2.1); G.scale.setScalar(s); G.rotation.order = 'YZX'; g.e.S.add(G); LF.n++; return G; }
  function rmC(g, G) { if (G.parent) { G.parent.remove(G); LF.n--; } }
  /* 沿著一條線走：身體朝前面 */
  var a0 = V(), a1 = V(), a2 = V();
  function along(G, f, u, roll) { f(u, a0); f(Math.min(1.02, u + .012), a1); a2.copy(a1).sub(a0); G.position.copy(a0); G.rotation.set(roll || 0, Math.atan2(-a2.z, a2.x), Math.atan2(a2.y, Math.sqrt(a2.x * a2.x + a2.z * a2.z))); }
  function splash(g, x, y, z, s) { var i; W.fx(g.e, 'star', { x: x, y: y, z: z + .4, s: 9 * s, d: .7, rv: .8, a: 1 }); g.e.glows({ x: x, y: y, z: z }, 34, 9 * s, '#9fdcff', .42, 1.1); for (i = 0; i < 26; i++) g.e.p(x + rnd(-2, 2) * s, y, z + rnd(-1, 1), rnd(-5, 5) * s, rnd(6, 15) * s, rnd(-2, 2), rnd(.9, 1.7), rnd(.16, .44) * s, lin(pick(['#bfeaff', '#ffffff', '#ffe6a8'])).multiplyScalar(1.4), pick([0, 3, 1]), 12, .2); }
  var VIS = W.VIS = {
    /* 大鯨魚躍出來，再落下去 */
    whale: function (g, z) {
      var G = mkC(g, 'swh', 1.45), t = 0, w = 0, bk = z.m.back, TM = 4.5, d = bk ? 1 : pick([1, 1, -1]), f = bk ? function (u, v) { v.set(X1 + lerp(-10, 7, u), Y1 - 9 + 11.5 * sin(PI * clamp(u, 0, 1)), lerp(-13, -42, u)); } : function (u, v) { v.set(z.bx + d * lerp(-17, 17, u), Y1 - 9.5 + 12.6 * sin(PI * clamp(u, 0, 1)), -11 - 3 * u); }, s0 = 0;
      return { up: function (dt) { var u; t += dt * (z.ph === 'f' || z.ph === 'i' ? 1 : 1.9); u = t / TM; w += dt * 3.2; if (G.m) W.swimW(G.m.bn, w, 1.25); along(G, f, u, d * .22 * sin(u * PI)); G.updateMatrixWorld(true); if (G.h) { dust(g, G, 7, 1.1, g.e.q > 1 ? 2 : 1, 1.6); } if (!s0 && u > .10) { s0 = 1; f(.10, a0); splash(g, a0.x, a0.y + 1.5, a0.z, 1.2); } return u < 1; }, kill: function () { rmC(g, G); } };
    },
    /* 三隻魟魚排成隊飛過去 */
    manta: function (g, z) {
      var L = [0, 1, 2].map(function (i) { var G = mkC(g, 'man', i ? 1.05 : 1.45); return { G: G, w: rnd(0, 6), dl: i * .22, oy: i === 1 ? 1.5 : i === 2 ? -1.4 : 0, oz: i ? -2.4 : 0 }; }), t = 0, bk = z.m.back, TM = 4.2, y0 = rnd(.4, 2.2);
      return { up: function (dt) { var live = 0; t += dt * (z.ph === 'f' || z.ph === 'i' ? 1 : 1.9); L.forEach(function (q) { var u = (t - q.dl) / TM, G = q.G; G.visible = u > 0 && u < 1; if (u < 1) live = 1; if (!G.visible) return; q.w += dt * 4.8; if (G.m) W.swimM(G.m.bn, q.w, 1.1); along(G, bk ? function (u, v) { v.set(X1 + lerp(-12, 13, u), Y1 + y0 + q.oy + 1.4 * sin(u * TAU), -8 + q.oz - 7 * u); } : function (u, v) { v.set(z.bx + lerp(-15, 16, u), Y1 + y0 + q.oy + 1.6 * sin(u * 5), -4.5 + q.oz - 5 * u); }, u, .55 + .25 * sin(u * 6)); G.updateMatrixWorld(true); if (Math.random() < dt * 24) dust(g, G, 3.4, 1, 1, 1.2); }); return !!live; }, kill: function () { L.forEach(function (q) { rmC(g, q.G); }); } };
    },
    /* 錦鯉：一群繞著主角轉圈，再一起往前衝 */
    koi: function (g, z) {
      var n = 9, q = new School(g, 0, n), t = 0, bk = z.m.back, TM = 3.5; q.L.forEach(function (f, i) { f.s = [2.4, 1.8, 2.1, 1.5, 1.9][i % 5]; f.dl = i * .21; f.k = [0, .5, -.45, .25, -.2, .6, -.6, .1, -.3][i % 9]; });
      return { up: function (dt) {
        var p = g.p, live = 0; t += dt * (z.ph === 'f' || z.ph === 'i' ? 1 : 2.2); q.L.forEach(function (f) {
          var u = (t - f.dl) / TM, e = clamp(u, 0, 1), a, x, y; if (u < 1) live = 1; f.ph += dt * (8 + f.gl * 6); f.gl *= Math.pow(.05, dt); f.a = clamp(u * 9, 0, 1) * clamp((1 - u) * 7, 0, 1) * (f.hit ? clamp(1 - (f.ht = (f.ht || 0) + dt) * 1.6, 0, 1) : 1); f.w = 1;
          if (bk) { a = f.i / n * TAU + t * 1.7; x = X1 + cos(a) * 3.0; y = Y1 + .8 + sin(a) * 2.3; f.z = lerp(-26, 5, e * e * .6 + e * .4) - f.i * .5; f.x = x; f.y = y; f.rz = a + PI / 2; f.ry = 0; f.fy = cos(a) > 0 ? 1 : -1; }
          else { var P0 = function (u, v) { var a = u * TAU * 1.35 + f.dl * 2; v.set(z.bx + lerp(-11, 13, u) + sin(a) * .6, lerp(p.y, Y1, .4) + 1.0 + f.k * 1.5 + (1.8 + .6 * f.k) * sin(a), 1.7 * cos(a) - .9 - Math.abs(f.k)); }; P0(e, a0); P0(Math.min(1.02, e + .02), a1); f.x = a0.x; f.y = a0.y; f.z = a0.z; f.rz = Math.atan2(a1.y - a0.y, a1.x - a0.x); f.ry = clamp(-(a1.z - a0.z) * 1.5, -.8, .8); }
          if (f.a > .3 && Math.random() < dt * 7) g.e.p(f.x - f.s * .5, f.y, f.z, -1, rnd(-.4, .4), 0, .8, rnd(.10, .26), lin('#ffd257').multiplyScalar(1.4), 3, 0, .6);
        }); q.touch(1.25, 1.15); q.draw(); return !!live; }, kill: function () { q.kill(); } };
    },
    /* 水母：從下面慢慢往上飄，主角從中間飛過去 */
    jelly: function (g, z) {
      var n = 9, q = new School(g, 1, n), t = 0, bk = z.m.back; q.L.forEach(function (f, i) { f.s = [2.4, 1.6, 2.0, 1.4, 1.8][i % 5]; f.w = 1; f.r = rnd(.35, .8); f.v = rnd(3.0, 4.2); if (bk) { f.x = X1 + rnd(-4, 4); f.y = Y1 + rnd(-1.4, 2.6); f.z = -16 - i * 4.2; } else { f.x = z.bx + 8 + i * 3.4; f.y = Y1 + [-1.2, 1.8, .2, 3, -.4][i % 5]; f.z = i % 3 === 2 ? -3.2 : rnd(-.5, .2); } });
      return { up: function (dt) { var live = 0; t += dt; q.L.forEach(function (f) { f.ph += dt * f.v; f.y += dt * f.r * (.4 + 1.1 * Math.max(0, cos(f.ph))); f.gl *= Math.pow(.1, dt); f.rz = .12 * sin(t * .8 + f.i); if (bk) { f.z += z.v * dt * (z.ph === 'f' ? 1 : 2); f.a = clamp((f.z + 40) / 12, 0, 1) * clamp((5.5 - f.z) / 3, 0, 1); if (f.z < 5.5) live = 1; } else { f.a = clamp((z.bx + 13 - f.x) / 2, 0, 1) * clamp((f.x - z.bx + 11) / 2, 0, 1); if (z.ph === 'q') { f.r = 9; f.out = Math.max(0, (f.out === undefined ? 1 : f.out) - dt * 1.4); f.a *= f.out; if (f.out > 0 && f.a > 0) live = 1; } else if (f.x > z.bx - 11) live = 1; } if (f.a > .3 && Math.random() < dt * 4) g.e.p(f.x + rnd(-.4, .4) * f.s, f.y - f.s * .5, f.z, 0, rnd(-.5, .1), 0, 1.2, rnd(.08, .22), lin(pick(['#8fe9ff', '#ff9cf0'])).multiplyScalar(1.4), 0, 0, .3); }); q.touch(1.3, 1.5); q.draw(); return !!live; }, kill: function () { q.kill(); } };
    }
  };
  /* 飛起來以後 .7 秒：請一種出來（一種一種輪；自己正在騎的那一種不用）；排完第一句再飛的時候：錦鯉或水母 */
  function visit(g, z, dt) {
    var L = z.lf = z.lf || [], k; L.slice().forEach(function (v) { if (v.up(dt) === false) { v.kill(); L.splice(L.indexOf(v), 1); } });
    if (z.nov || z.lv || z.ph !== 'f' || (g.cur && !g.cur.done)) { z.vt0 = 0; return; } z.vt0 = (z.vt0 || 0) + dt; if (z.vt0 < .7 || z.vd === z.fs + '|' + z.q) return; z.vd = z.fs + '|' + z.q; if (L.length) return;
    if (z.fs > 4.2) k = W.bag('vis', Object.keys(VIS), function (q) { return !(q === 'whale' && z.k === 'swh') && !(q === 'manta' && z.k === 'man') && !(z.land && (q === 'jelly' || q === 'koi')); /* z.land ＝ 花園、城市：水母、錦鯉不來 */ }); else k = W.bag('vis2', ['koi', 'jelly', '', 'koi', 'jelly'].map(function (a, i) { return a + '#' + i; })).split('#')[0]; if (k) L.push(VIS[k](g, z));
  }
  var ST2 = P.step; P.step = function (dt) { ST2.call(this, dt); var z = this.sky; if (z && this.dt) visit(this, z, this.dt); };
  var SO2 = P.skyOff; P.skyOff = function () { var z = this.sky; if (z && z.lf) { z.lf.forEach(function (v) { v.kill(); }); z.lf = null; } SO2.call(this); };

  /* ===== 地上的三種新驚奇 ===== */
  var SUP = W.SUP;
  SUP.whale = ['星空鯨魚來了！', 9.4, function (g, s) { s.G = mkC(g, 'swh', 1.5); s.n = 0; s.w = 0; s.u = -.04; s.x = g.p.x + 3; s.y = g.p.y; g.far(10.5, 2.5); }, function (g, s, dt) {
    var d = s.n ? -1 : 1, G = s.G, f = function (u, v) { v.set(s.x + d * lerp(-15, 17, u), s.y - 13 + 17.5 * sin(PI * clamp(u, 0, 1)), s.n ? -9 : -13); }; s.u += dt / 4.4; s.w += dt * 3.2; if (G.m) W.swimW(G.m.bn, s.w, 1.25); along(G, f, clamp(s.u, 0, 1), d * .28 * sin(s.u * PI)); G.updateMatrixWorld(true); G.visible = s.u > 0 && s.u < 1; if (G.visible && G.h) dust(g, G, 7, 1.1, g.e.q > 1 ? 2 : 1, 1.7);
    if (s.u > .24 && !s.a) { s.a = 1; f(.2, a0); splash(g, a0.x, a0.y + 2, a0.z, 1.3); } if (s.u > .5 && !s.b) { s.b = 1; g.xcoin(g.p.x + 3.5, g.p.y + 7, 11, 1); } if (s.u > 1.02 && !s.n) { s.n = 1; s.u = 0; s.a = s.b = 0; s.x = g.p.x + 4; s.y = g.p.y; }
  }, function (g, s) { rmC(g, s.G); g.far(); }];
  SUP.koi = ['金色錦鯉來了！', 8.5, function (g, s) { var q = s.S = new School(g, 0, 11); s.x = g.p.x - 9; s.y = g.p.y + 1; q.L.forEach(function (f, i) { f.s = [2.4, 1.8, 2.1, 1.5][i % 4]; f.dl = i * .34; }); }, function (g, s, dt) {
    var p = g.p, q = s.S, t = s.t; s.x += (p.x + 1.5 + 2.4 * Math.min(1, t / 3) - s.x) * Math.min(1, dt * 2.2); s.y += (p.y + 1.5 - s.y) * Math.min(1, dt * 3); s.gx = s.gx || [];
    q.L.forEach(function (f) { var a = t * 1.9 - f.dl * 1.7, x = s.x + 3.7 * cos(a), y = s.y + 1.25 * sin(a * 2) + .3, z = 1.9 * sin(a) - .5, dx = -sin(a) * 3.7, dy = 2.5 * cos(a * 2), dz = cos(a) * 1.9 * (Math.abs(sin(a)) < .3 ? .45 : 1); f.x = x; f.y = Math.max(y, g.O.top(x) + .8); f.z = z; f.ry = Math.atan2(-dz, dx); f.rz = Math.atan2(dy * .55, Math.sqrt(dx * dx + dz * dz)); f.ph += dt * 8.5; f.gl *= Math.pow(.05, dt); f.w = 1; f.a = clamp((t - f.dl * .3) * 2.5, 0, 1) * clamp((8.4 - t) * 2, 0, 1) * (f.hit ? clamp(1 - (f.ht = (f.ht || 0) + dt) * 1.6, 0, 1) : 1); if (f.a > .3 && Math.random() < dt * 5) g.e.p(f.x, f.y, f.z, 0, rnd(-.4, .4), 0, .8, rnd(.10, .24), lin('#ffd257').multiplyScalar(1.4), 3, 0, .6); }); q.touch(1.0, 1.1); q.draw();
  }, function (g, s) { s.S.kill(); }];
  SUP.jelly = ['踩水母，彈高高！', 12, function (g, s) {
    var q = s.S = new School(g, 1, 7), x = g.p.x + 5, y = g.O.top(x), i; if (y < -900) y = g.p.y; q.L.forEach(function (f, i) { var tx = x + i * 3.5, ty = g.O.top(tx); if (ty > -900) y = ty; f.s = 1.72; f.x = tx; f.y0 = y + 1.05 + (i % 2) * .55; f.y = f.y0 - 5; f.z = -.15; f.w = .8; f.sq = 0; f.off = tx > s.seg.b + 6 ? 1 : 0; }); g.tell('jump');
  }, function (g, s, dt) {
    var p = g.p, t = s.t; s.S.L.forEach(function (f) {
      f.ph += dt * 3.4; f.gl *= Math.pow(.08, dt); f.sq *= Math.pow(.02, dt); f.y += (f.y0 + .16 * sin(t * 1.6 + f.i) - f.y) * Math.min(1, dt * 3.4); f.fy = 1 - f.sq * .45; f.a = f.off ? 0 : clamp(t * 2 - f.i * .25, 0, 1) * clamp((11.8 - t) * 2, 0, 1); var top = f.y + f.s * (.62 - f.sq * .3);
      if (f.a > .5 && p.st === 'play' && p.vy < 1 && Math.abs(p.x - f.x) < 1.15 && p.y > top - .75 && p.y < top + .45) { p.vy = 20; p.on = 0; p.aj = 1; p.jh = 1; p.y = Math.max(p.y, top); f.sq = 1; f.gl = 1.3; g.hero.sq = -.25; g.hero.jumpTo(); g.gain(2, { x: f.x, y: top }); g.xcoin(f.x + .8, top + 3.2, f.n ? 2 : 6); f.n = 1; g.e.ring({ x: f.x, y: top, z: 0 }, 2.4, { c: '#9fe8ff', m: .4 }); g.e.glows({ x: f.x, y: top, z: 0 }, 16, 6, '#ff9cf0', .26, .7); }
    }); s.S.draw();
  }, function (g, s) { s.S.kill(); }];
})();
