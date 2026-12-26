/* world1/super.js — 擂台的大招（老師 2026-12-26 訊息 54：先出現主角特寫和大招的名字，背景變黑白，再放大招）
   每一種 ＝ W.FULT[代號] ＝ {go(D, 做完)}；名字 ＝ nm.js 的 W.NM[同一個代號]（英文大字＋每個字正下方的中文）；圖全部是老師給的（ft/） */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, ss = W.ss, rnd = U.rnd, S = W.sh, P = W.Duel.prototype, F = W.FULT = {};
  function hot(c, k) { return lin(c).multiplyScalar(k || 1.5); }
  function eo(x) { return 1 - Math.pow(1 - x, 3); } function li(x) { return x; } function ei(x) { return x * x; }

  /* ===== 主角特寫：手伸向鏡頭，後面是斜斜的色塊和大招的名字 ===== */
  function board(D, name, c1, c2) {
    var q = D.bd, e = D.e, asp = e.W / e.H, cw = asp > 1 ? 1280 : Math.round(1280 * asp), ch = asp > 1 ? Math.round(1280 / asp) : 1280, x, i;
    if (!q) { q = D.bd = {}; q.m = new T.ShaderMaterial({ uniforms: { t: { value: null }, uGy: { value: 0 }, uTm: S.uTm, uN: { value: E3.noise() } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'precision highp float;varying vec2 vUv;uniform sampler2D t,uN;uniform float uTm;' + W.INV + 'void main(){vec3 c=texture2D(t,vUv).rgb;float s=texture2D(uN,vec2((vUv.x+vUv.y*.45)*.30-uTm*2.1,(vUv.y-vUv.x*.45)*11.)).r,w=smoothstep(.97,.90,min(c.r,min(c.g,c.b)));c+=smoothstep(.60,.80,s)*.26*w;gl_FragColor=vec4(w1I(clamp(c,0.,1.)),1.);}', toneMapped: false, depthWrite: false }); q.m.userData.nb = 1; q.o = new T.Mesh(new T.PlaneGeometry(1, 1), q.m); q.o.renderOrder = -30; q.o.visible = false; q.o.frustumCulled = false; e.S.add(q.o); }
    if (!q.cv || q.cv.width !== cw || q.cv.height !== ch) { if (q.t) q.t.dispose(); q.cv = U.mk(cw, ch); q.t = new T.CanvasTexture(q.cv); q.t.colorSpace = T.NoColorSpace; q.t.generateMipmaps = false; q.t.minFilter = T.LinearFilter; q.m.uniforms.t.value = q.t; }
    x = q.cv.getContext('2d'); var g = x.createLinearGradient(0, ch, cw, 0), R = Math.max(cw, ch), u = Math.min(cw, ch) / 100; g.addColorStop(0, c1[0]); g.addColorStop(.5, c1[1]); g.addColorStop(1, c1[2]); x.fillStyle = g; x.fillRect(0, 0, cw, ch); x.save(); x.translate(cw / 2, ch / 2); x.rotate(-.42); [[-.40, .13, c2[0], .85], [-.235, .018, '#ffffff', 1], [-.18, .20, c2[1], .55], [.20, .03, '#ffffff', 1], [.26, .10, c2[0], .8]].forEach(function (b) { x.globalAlpha = b[3]; x.fillStyle = b[2]; x.fillRect(-R, b[0] * R, R * 2, b[1] * R); }); x.restore();
    x.save(); x.fillStyle = 'rgba(8,12,34,.20)'; for (i = 0; i < 60; i++) { x.beginPath(); x.arc((i % 15) * R / 14 + (Math.floor(i / 15) % 2) * R / 28, ch - Math.floor(i / 15) * u * 4.4 - u * 2, u * (1.7 - Math.floor(i / 15) * .38), 0, TAU); x.fill(); } x.restore();
    q.t.needsUpdate = true; return q;
  }
  /* 名字：左下角一行，小而清楚（老師 12/26 訊息 68：不佔版面、不灰色），每個英文字正下方是中文；放在主角前面 ➜ 翅膀、背上的武器不會擋到 */
  var CSS = '.fdcn{position:absolute;left:5.5%;bottom:10%;z-index:8;pointer-events:none;-webkit-animation:fdcn .28s cubic-bezier(.2,.9,.3,1) both;animation:fdcn .28s cubic-bezier(.2,.9,.3,1) both}.fdcn.pt{left:8%;top:5.5%;bottom:auto}@-webkit-keyframes fdcn{0%{opacity:0;-webkit-transform:translateX(-60%)}}@keyframes fdcn{0%{opacity:0;transform:translateX(-60%)}}';
  function css() { if (document.getElementById('w1spcss')) return; var s = document.createElement('style'); s.id = 'w1spcss'; s.textContent = CSS; document.head.appendChild(s); }
  P.nmOff = function () { [].slice.call(this.ui.querySelectorAll('.fdcn')).forEach(function (d) { d.parentNode.removeChild(d); }); };
  P.nmOn = function (name, pt) { css(); this.nmOff(); var q0 = W.NM[name], en = W.nmEn(name), d = document.createElement('div'); d.className = 'fdcn' + (pt ? ' pt' : ''); d.innerHTML = W.TT(en, { c: W.TTN[name], h: Math.min(pt ? 8.4 : 8.0, (pt ? 80 : 46) / W.TTw(en)), zh: q0.j ? [W.nmZh(name).replace(/ /g, '')] : q0.t.map(function (o) { return o[1]; }) }); this.ui.appendChild(d); };
  P.cutin = function (name, c1, c2, cb) {
    var D = this, A = D.A, B = D.B, e = D.e, q = board(D, name, c1, c2), t = 0, asp = e.W / e.H, pt = asp < 1, sec = 1.25, gy = D.gyT; D.mg = null; D.tws = D.tws.filter(function (w) { return w.o !== A && w.o !== B; }); A.stopSpin(); A.s = 1; A.yw = 1; A.air = 1; A.g = 0; A.vy = 0; A.vx = 0; A.y = 0; A.z = 0; A.gon = 0; A.play('bls', { f: 13, to: 37, sp: 1.25, bt: .001, rm: 0 }); A.tw = -1.16; B.gone = 1; q.o.visible = true; D.H.cd.classList.add('off'); D.ui.classList.add('ci'); D.gyT = 0; S.uGy.value = 0; e.pp.fl = .30; e.pp.flc = lin('#ffffff'); (e.spL || []).forEach(function (z) { if (z.q) z.q.off = 1; });
    D.shot = function (dt, c) { t += dt; var k = clamp(t / sec, 0, 1), cam = e.cam[0], z = (pt ? 2.05 : 1.72) - .16 * k, h = 2 * Math.tan(23 * PI / 180) * (z + 2.4) * 1.08; c.x = A.x + (pt ? .20 : .06) + .10 * k; c.y = 1.24; c.z = z; c.lx = A.x + (pt ? .02 : -.34) + .06 * k; c.ly = pt ? 1.38 : 1.31; c.fov = 46; q.o.quaternion.copy(cam.quaternion); q.o.position.copy(cam.position).addScaledVector(V(0, 0, -1).applyQuaternion(cam.quaternion), z + 2.4); q.o.scale.set(h * asp, h, 1); var p = A.at('hR'); e.light({ x: p.x, y: p.y, z: p.z + .3 }, A.b.fx, 5 + 4 * k, 2.6, .10); if (k > .30 && D.t > (D.ct || 0)) { D.ct = D.t + .035; W.spr(e, 'brs', 11, { x: p.x, y: p.y, z: p.z + .06, s: .26 + k * .24, d: .12, r: rnd(0, 6), a: .85, c: A.b.fx, ca: .55, g0: .9, g1: 1.1, out: .5 }); } };
    D.nmOn(name, pt); W.nmSay(name, W.WHO[A.b.h.who].male); D.st.G.visible = false; D.camUp(.0001); e.camUp(1 / 60, 0); D.camUp(.0001); D.at(sec, function () { D.nmOff(); D.st.G.visible = true; q.o.visible = false; D.ct = 0; A.tw = 0; A.air = 0; A.x = -1.55; A.idle(0); B.gone = 0; B.stopSpin(); B.s = -1; B.yw = -1; B.x = 1.30; B.y = 0; B.z = 0; B.air = 0; B.g = 0; B.vx = B.vy = 0; B.lie = 0; B.idle(0); D.air = 0; D.shot = null; D.ui.classList.remove('ci'); D.ui.classList.add('ul'); D.gyT = gy > .5 ? 0 : gy; D.camSnap(); e.pp.fl = .35; cb(); });
  };
  /* 天空暗下來、變黑白 */
  function dark(D, k, gy, sec) { D.tw(D.st.u.uDk, 'value', k, sec || .25); D.gyT = gy || 0; }
  function light(D, sec) { D.tw(D.st.u.uDk, 'value', 0, sec || .5); D.gyT = 0; }
  /* 大爆炸：[中間的爆炸, 外面那一圈, 顏色（沒有寫 ＝ 圖原來的顏色）]，每一種大招自己的 */
  var BM = { gold: [7, 1], water: [6, 12, '#7fe6ff'], time: [0, 8, '#c9a0ff'], blue: [11, 12, '#8fd0ff'], fire: [1, 7], dark: [0, 3, '#b98aff'] };
  function boom(D, x, y, k, c, n) { var e = D.e, b = BM[n || 'gold']; W.spr(e, 'brs', b[0], { x: x, y: y, z: .4, s: 4.6 * k, d: .70, a: 1.25, c: b[2], ca: b[2] ? .35 : 0, g0: .22, g1: 1.15, in: .02, out: .8 }); W.spr(e, 'brs', b[1], { x: x, y: y, z: .2, s: 6.2 * k, d: .80, a: 1, c: b[2], ca: b[2] ? .35 : 0, g0: .2, g1: 1.2, r: rnd(0, 6), rv: .4, in: .02, out: .8 }); W.spr(e, 'brs', 13, { x: x, y: y, z: .5, s: 5.0 * k, d: .26, a: 1.2, c: b[2], ca: b[2] ? .6 : 0, g0: .5, g1: 1.2, in: .02 }); D.slamFx(x, 1.5 * k, c); e.pp.fl = .5; e.pp.flc = lin('#fff3d0'); e.shake(.16); D.kick = 1.6; }

  /* 1 神劍天降：巨大的神劍從天上刺下來 */
  F.sword = { n: 'sword', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#0b1a5a', '#2a6bff', '#9fe6ff'], ['#ffd257', '#ff9d1c', '#1f54d8'], function () {
      dark(D, .42, .75); A.play('cmd', { f: 12, sp: 1.6, bt: .10, rm: 0 }); W.spr(e, 'cir', 5, { x: B.x, y: .03, z: 0, lay: 1, s: 5.4, d: 1.9, a: 1.1, g0: .2, g1: 1, gp: 5, rv: 1.6, out: .25, dt: 1, ro: 3 }); W.spr(e, 'cir', 0, { x: B.x, y: 4.6, z: -.6, s: 4.6, sy: .34, d: 1.5, a: 1, g0: .2, g1: 1, gp: 5, out: .3 }); B.play('rg', { f: 5, to: 9, sp: .6, bt: .2, rm: 0 }); D.shot = function (dt, c) { var k = 1 - Math.exp(-dt * 5); c.x += (B.x - .9 - c.x) * k; c.lx += (B.x - .35 - c.lx) * k; c.z += (6.4 - c.z) * k; c.y += (.95 - c.y) * k; c.ly += (1.9 - c.ly) * k; };
      D.at(.62, function () { W.spr(e, 'tsw', 0, { x: B.x, y: 9, z: .1, s: 6.4, sx: 1.35, sy: .86, d: 1.05, a: 1.25, g0: 1, g1: 1, in: .02, out: .4, at: function (q, x) { var k = Math.min(1, x / .20); q.y = lerp(10.5, 2.55, k * k); } }); });
      D.at(.83, function () { var i; D.hit({ x: B.x, y: 1.1, z: .4 }, 3, { c: '#ffd257', re: 'rg', kb: 0, n: 5 }); boom(D, B.x, 1.1, 1, '#ffd257'); for (i = 0; i < 5; i++) (function (i) { D.at(.08 + i * .07, function () { D.hit({ x: B.x + rnd(-.3, .3), y: rnd(.6, 1.6), z: .3 }, 1.4, { c: '#ffd257', re: 'rg', kb: 0, n: 3 }); D.stop = .01; }); })(i); D.at(.50, function () { light(D); D.shot = null; done(); }); });
    });
  } };

  /* 2 時光停止：只有主角會動，一瞬間打了好幾下，時間恢復才全部爆開 */
  F.clock = { n: 'clock', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#1a1040', '#5a3cc8', '#c9a0ff'], ['#ffd257', '#6fd0ff', '#5a2ac0'], function () {
      dark(D, .30, 1, .15); B.hold = 1; var x0 = B.x, i, n = 6; W.spr(e, 'clk', 0, { x: x0, y: 1.7, z: -1.8, s: 6.6, sx: 1.333, d: 2.1, a: 1.0, g0: .5, g1: 1, gp: 6, rv: -2.4, dt: 1, ro: 2, out: .2 }); W.spr(e, 'clk', 0, { x: x0, y: .03, z: 0, lay: 1, s: 5.4, sx: 1.333, d: 2.1, a: .9, g0: .4, g1: 1, rv: 2.0, ro: 3, out: .2, dt: 1 }); A.play('dash', { bt: .04, rm: 0 }); A.gon = 1;
      for (i = 0; i < n; i++) (function (i) { D.at(.16 + i * .15, function () { var s = i % 2 ? -1 : 1, y = [0, .5, .1, .9, .2, 1.2][i]; A.air = 1; A.g = 0; A.s = s; A.play(['crs', 'sdk', 'rhk', 'bsk', 'crc', 'tor'][i], { f: 4, sp: 1.6, bt: .02, rm: 0 }); A.x = x0 - s * 2.4; A.y = y; D.tw(A, 'x', x0 + s * 1.5, .13, eo); W.fx(e, 'slash', { c: '#9fe6ff', x: x0, y: 1.0 + y * .4, z: .5, s: 3.4, d: .30, r: rnd(-1.2, 1.2), fx: s, a: 1.2, g0: .8, g1: 1.15 }); e.sparks({ x: x0, y: 1 + y * .4, z: .4 }, 10, 5, '#bff2ff', .12); D.kick = .4; }); })(i);
      D.at(.16 + n * .15 + .10, function () { A.s = 1; A.x = x0 - 1.9; A.y = 0; A.air = 0; A.gon = 0; A.play('cmd', { f: 30, sp: .8, bt: .04, rm: 0 }); D.at(.34, function () { B.hold = 0; D.gyT = 0; for (var i = 0; i < 8; i++) (function (i) { D.at(i * .045, function () { D.hit({ x: x0 + rnd(-.35, .35), y: rnd(.5, 1.7), z: .3 }, 1.5, { c: '#c9a0ff', re: i % 2 ? 'rh' : 'rg', kb: 0, n: 2 }); D.stop = .008; }); })(i); D.at(.40, function () { boom(D, x0, 1.1, .9, '#b98aff', 'time'); light(D); done(); }); }); });
    });
  } };

  /* 3 銀河光束：天空變成銀河，一道超大的光束 */
  F.beam = { n: 'beam', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#070a2c', '#2436a8', '#7ad8ff'], ['#ff7ae0', '#3aa0ff', '#1a2a9c'], function () {
      dark(D, .86, .2); var g = W.spr(e, 'gal', 0, { x: 0, y: 2.2, z: -3.4, s: 17, d: 2.7, a: .95, g0: 1, g1: 1.12, rv: .06, dt: 1, ro: 2, in: .12, out: .18, ed: .3 }); A.x = Math.min(A.x, B.x - 3.1); A.play('bls', { f: 0, to: 20, sp: .8, bt: .1, rm: 0 }); var c = '#59b8ff', o = W.spr(e, 'brs', 11, { x: A.x, y: 1.3, z: .3, s: 1.9, d: .85, a: 1.2, g0: .08, g1: 1, gp: 1, rv: 9, out: .1, at: function (z) { var p = A.at('hR'); z.x = p.x; z.y = p.y; z.z = p.z; } }); W.spr(e, 'aura', 0, { x: A.x, y: 1.15, z: -.2, s: 3.1, sx: .62, d: 2.0, a: 1, g0: .8, g1: 1.1, wv: .06, wy: .9, out: .2 }); W.spr(e, 'cir', 7, { x: A.x, y: .03, z: 0, lay: 1, s: 4.6, d: 2.2, a: 1.1, g0: .2, g1: 1, gp: 5, rv: 3, dt: 1, ro: 3, out: .2 });
      D.shot = function (dt, c) { var k = 1 - Math.exp(-dt * 5); c.x += ((A.x + B.x) / 2 - .3 - c.x) * k; c.lx += ((A.x + B.x) / 2 - c.lx) * k; c.z += (5.6 - c.z) * k; c.y += (.9 - c.y) * k; c.ly += (1.15 - c.ly) * k; };
      D.tick = function (dt) { if (D.t > tE) { D.tick = null; return; } var p = A.at('hR'), i; for (i = 0; i < 3; i++) { var a = rnd(0, TAU), r = rnd(1, 2.2); e.p(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, .2, -Math.cos(a) * r * 3, -Math.sin(a) * r * 3, 0, .32, rnd(.1, .26), hot(c, 1.7), 0, 0, 0); } }; var tE = D.t + .8;
      D.at(.85, function () { A.play('bls', { f: 21, sp: 1.8, bt: .04, rm: 0 }); D.at(.12, function () { var p = A.at('hR'); W.spr(e, 'brs', 1, { x: p.x + .3, y: p.y, z: .3, s: 3.6, d: .4, a: 1.1, c: c, ca: .5, g0: .2, g1: 1.1 }); e.shake(.10); D.beamAt(A, B, 1.0, '#4aa8ff', '#ffffff', 1.9, 11, function () { boom(D, B.x, 1.2, 1, '#7fd0ff', 'blue'); light(D, .7); D.shot = null; done(); }); }); });
    });
  } };

  /* 4 水神天馬：五匹水馬衝過去 */
  F.horse = { n: 'horse', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#062a4a', '#0f8ac8', '#a6f4ff'], ['#ffffff', '#35d0e8', '#0a5aa0'], function () {
      dark(D, .30, .55); A.play('cmd', { f: 8, sp: 1.5, bt: .1, rm: 0 }); W.spr(e, 'cir', 1, { x: A.x, y: .03, z: 0, lay: 1, s: 5, d: 1.9, a: 1.1, g0: .2, g1: 1, gp: 5, rv: 2, dt: 1, ro: 3, out: .25 }); D.shot = function (dt, c) { var k = 1 - Math.exp(-dt * 5); c.x += (B.x - 1.2 - c.x) * k; c.lx += (B.x - .8 - c.lx) * k; c.z += (6.2 - c.z) * k; c.y += (1.1 - c.y) * k; c.ly += (1.5 - c.ly) * k; };
      D.at(.72, function () { var hitN = 0; W.spr(e, 'hors', 0, { x: -7, y: 1.75, z: .2, s: 7.6, sx: 1, sy: .53, d: 1.25, a: 1.25, g0: 1, g1: 1.08, in: .05, out: .15, wv: .012, wy: .6, at: function (q, x, dt) { q.x = lerp(A.x - 7.5, B.x + 9, x); q.y = 1.75 + .10 * Math.sin(x * 26); var hx = q.x + 2.6; for (var i = 0; i < 4; i++) e.p(hx - rnd(0, 5), rnd(.05, .7), rnd(-.4, .5), rnd(-3, 5), rnd(1, 4.5), rnd(-1, 1), rnd(.4, .9), rnd(.10, .34), hot('#a6ecff', 1.2), 0, 9, .6); D.st.flash({ x: hx, y: 0, z: 0 }, '#6fdcff', 1, 5); if (hx > B.x - .3 && hitN < 9 && D.t > (q.nt || 0)) { q.nt = D.t + .05; hitN++; D.hit({ x: B.x + rnd(-.2, .3), y: rnd(.6, 1.6), z: .3 }, 1.6, { c: '#8fe6ff', re: 'rg', kb: 2.2, n: 2 }); D.stop = .008; if (hitN === 1) { W.spr(e, 'brs', 6, { x: B.x, y: 1.6, z: .3, s: 5, d: .8, a: 1.2, g0: .3, g1: 1.15 }); e.shake(.12); } if (hitN === 9) { boom(D, B.x, 1.2, .9, '#7fdcff', 'water'); light(D, .7); D.shot = null; done(); } } } }); });
    });
  } };

  /* 5 流星火雨 */
  F.comet = { n: 'comet', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#3a0a10', '#d8431a', '#ffd257'], ['#ffe27a', '#ff7a1c', '#a81c10'], function () {
      dark(D, .45, .5); A.play('cmd', { f: 8, sp: 1.35, bt: .1, rm: 0 }); W.spr(e, 'cir', 0, { x: B.x, y: 5.4, z: -1.6, s: 6.4, sy: .40, d: 2.2, a: 1.1, g0: .2, g1: 1, gp: 5, out: .2 }); D.shot = function (dt, c) { var k = 1 - Math.exp(-dt * 5); c.x += (B.x - .9 - c.x) * k; c.lx += (B.x - .5 - c.lx) * k; c.z += (6.5 - c.z) * k; c.y += (1.0 - c.y) * k; c.ly += (1.9 - c.ly) * k; }; var n = 7, i;
      for (i = 0; i < n; i++) (function (i) { var tx = B.x + (i === n - 1 ? 0 : rnd(-1.3, 1.1)), a = -.92; D.at(.72 + i * .13 + (i === n - 1 ? .10 : 0), function () { var k = i === n - 1 ? 1.7 : 1; W.spr(e, 'comet', 0, { x: 0, y: 9, z: rnd(-.4, .4), s: 4.6 * k, sy: .42, d: .30, a: 1.3, g0: 1, g1: 1, r: a, in: .02, out: .06, at: function (q, x) { q.x = lerp(tx - 5.2, tx - .9 * k, x); q.y = lerp(7.4, .9 * k, x); } }); D.at(.28, function () { D.hit({ x: lerp(tx, B.x, .6), y: .9, z: .3 }, 1.8, { c: '#ffb347', re: i % 2 ? 'rh' : 'rg', kb: 0, n: 3 }); D.stop = .012; W.spr(e, 'brs', 7, { x: tx, y: .8 * k, z: .3, s: 2.7 * k, d: .5, a: 1.15, g0: .25, g1: 1.1 }); D.slamFx(tx, .7 * k, '#ff9d3c'); if (i === n - 1) { boom(D, B.x, 1.1, 1.05, '#ff9d3c', 'fire'); D.at(.12, function () { light(D, .7); D.shot = null; done(); }); } }); }); })(i);
    });
  } };

  /* 6 星空黑洞：吸進去 ➜ 爆出來 */
  F.hole = { n: 'hole', go: function (D, done) {
    var A = D.A, B = D.B, e = D.e; D.cutin(this.n, ['#0a0618', '#3a1a78', '#b07aff'], ['#ff8ad0', '#7a3cff', '#2a0f66'], function () {
      dark(D, .55, .45); var bx = B.x; A.play('ups', { f: 3, to: 14, sp: .8, bt: .1, rm: 0 }); W.spr(e, 'brs', 3, { x: bx, y: 2.5, z: -.2, s: 5.2, d: 1.75, a: 1.25, g0: .1, g1: 1, gp: 4, rv: -3.4, out: .1 }); W.spr(e, 'brs', 0, { x: bx, y: 2.5, z: -.5, s: 6.6, d: 1.7, a: .7, g0: .1, g1: 1, gp: 4, rv: 1.6, out: .12 }); D.shot = function (dt, c) { var k = 1 - Math.exp(-dt * 5); c.x += (bx - .9 - c.x) * k; c.lx += (bx - .5 - c.lx) * k; c.z += (6.3 - c.z) * k; c.y += (1.1 - c.y) * k; c.ly += (1.8 - c.ly) * k; };
      B.play('la', { f: 0, sp: 1, bt: .2, rm: 0 }); B.air = 1; B.g = 0; B.vy = 0; B.wp = -4; D.tw(B, 'y', 1.5, .9, ei); var tE = D.t + 1.6; D.tick = function () { if (D.t > tE) { D.tick = null; return; } for (var i = 0; i < 3; i++) { var a = rnd(0, TAU), r = rnd(2, 3.6), cs = Math.cos(a), sn = Math.sin(a); e.p(bx + cs * r, 2.5 + sn * r, rnd(-.4, .4), -cs * 5 - sn * 3, -sn * 5 + cs * 3, 0, rnd(.35, .55), rnd(.10, .30), hot(Math.random() < .5 ? '#b98aff' : '#ff9ae0', 1.6), 0, 0, 0); } }; for (var i = 0; i < 8; i++) (function (i) { D.at(.55 + i * .11, function () { D.hit({ x: bx + rnd(-.3, .3), y: B.y + rnd(.6, 1.3), z: .3 }, 1, { c: '#c9a0ff', re: null, kb: 0, n: 2 }); D.stop = .008; }); })(i); D.at(.95, function () { D.tw(B, 'big', .35, .55, ei); });
      D.at(1.62, function () { B.big = B.b.big; B.stopSpin(); B.y = .6; boom(D, bx, 2.0, 1.05, '#b98aff', 'dark'); D.at(.10, function () { B.air = 0; light(D, .7); D.shot = null; done(); }); });
    });
  } };
  W.FSX = { dark: dark, light: light, boom: boom, hot: hot };   /* super2.js 用 */
})();
