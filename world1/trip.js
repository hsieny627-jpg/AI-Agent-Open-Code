/* world1/trip.js — 《World One》點錯 ➜ 掉進神祕地宮 ➜ 答對 ➜ 坐交通工具 ➜ 時光隧道 ➜ 下一個地方（老師 2026-12-25 訊息 45）
   老師的話：「學生如果答錯，必須掉入神秘的地宮…答對題目 得到驚奇之後，就可以 搭乘 奇幻魔毯 或 奇幻交通工具 或 神奇電梯 或 神祕通道 到…意想不到的奇幻聖地」
   每一次的顏色、房間、禮物、交通工具、隧道、轉場的形狀都從 W.bag 抽（全部輪完才會再出現）。
   🔒 題目出來以後（g.cur 還沒做完）這裡的動畫全部停，只有石頭很慢地動。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, S = W.sh, B = W.B, P = W.Game.prototype, PI = Math.PI, X0 = W.VAT.x, Y0 = W.VAT.y;
  var NO = function () { }, hx = function (h) { return V(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); };

  /* ===== 轉場：一個形狀從主角那裡長大、蓋住整個畫面 ➜ 換地方 ➜ 中間打開一個洞 ===== */
  function Iris(e) {
    var q = this, m = q.m = new T.ShaderMaterial({ uniforms: { uN: { value: E3.noise() }, uTm: S.uTm, uGy: S.uGy, t: { value: W.swirlT() }, k: { value: W.clockT() }, uP: { value: new T.Vector4(.5, .5, 0, 0) }, uQ: { value: new T.Vector4(1.3, 0, 0, 0) }, c1: { value: V() }, c2: { value: V() }, c3: { value: V() } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,-.9,1.);}',
      fragmentShader: 'precision highp float;uniform sampler2D uN,t,k;uniform float uTm;uniform vec4 uP,uQ;uniform vec3 c1,c2,c3;varying vec2 v;' + W.INV +
        'float shp(vec2 q){float r=length(q),a=atan(q.y,q.x);if(uQ.y<.5)return r;if(uQ.y<1.5)return r/(1.+.11*smoothstep(-.3,.3,sin(a*12.)));if(uQ.y<2.5){float b=abs(mod(a+1.5708+.6283,1.2566)-.6283);return r*(cos(b)+1.38*sin(b))*.80;}if(uQ.y<3.5){vec2 p=abs(q);return max(p.x*.866+p.y*.5,p.y)*1.08;}return r/(1.+.20*cos(a*6.));}' +
        'void main(){vec2 q=(v-uP.xy)*vec2(uQ.x,1.);float c=cos(uQ.w),s=sin(uQ.w);q=mat2(c,s,-s,c)*q;float R=shp(q),r=length(q),a=smoothstep(uP.z,uP.z-.006,R)*smoothstep(uP.w-.006,uP.w,R);if(a<.002)discard;vec3 col;' +
        'if(uQ.z<.5){float w=uTm*1.4+1.9/(r+.30);mat2 M=mat2(cos(w),sin(w),-sin(w),cos(w));vec3 x=texture2D(t,(M*q)*.40+.5).rgb;float l=dot(x,vec3(.35,.5,.15));col=mix(c1,c2,smoothstep(.08,.62,l));col=mix(col,c3,smoothstep(.55,.95,l));}' +
        'else if(uQ.z<1.5){float z=log(r+.0001)*.95-uTm*.9,n=floor(z),f=fract(z),rr=mix(.36,.97,f),an=atan(q.y,q.x)+uTm*.45*(mod(n,2.)*2.-1.);float g=texture2D(k,vec2(cos(an),sin(an))*rr*.5+.5).a;col=mix(mix(c1,c2,.30*f),mix(c2,c3,.55),clamp(g*1.15,0.,1.));}' +
        'else{float an=atan(q.y,q.x),n=texture2D(uN,vec2(an*.95,r*.10-uTm*.30)).r*.6+texture2D(uN,vec2(an*2.86,r*.05-uTm*.5)).g*.4;col=mix(c1,c2,smoothstep(.32,.70,n));col=mix(col,c3,exp(-r*4.5));}' +
        'float g=exp(-abs(R-uP.z)*24.)+(uP.w>.001?exp(-abs(R-uP.w)*24.):0.);col=mix(col,c3,clamp(g,0.,1.));gl_FragColor=vec4(w1I(min(col,1.)),a);}', transparent: true, depthTest: false, depthWrite: false, toneMapped: false }); m.userData.nb = 1;
    q.o = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.o.renderOrder = 200; q.o.frustumCulled = false; q.o.visible = false; e.S.add(q.o);
  }
  var IC = { blue: ['#0c1f66', '#3aa0ff', '#dff6ff'], gold: ['#7a3d08', '#ffb52e', '#fff6cf'], ice: ['#6fb8dc', '#cdeefc', '#ffffff'], violet: ['#2a1766', '#9a6bff', '#f2e6ff'], aqua: ['#0b5a66', '#38d6c8', '#eafff8'], rose: ['#6b1650', '#ff6ab0', '#fff0f7'], white: ['#cfe6fb', '#ffffff', '#ffffff'] };
  /* o ＝ {x, y 螢幕 0～1（沒寫 ＝ 主角）, c 顏色, a 關上幾秒, h 停幾秒, b 打開幾秒, sh, kd}；f ＝ 全部蓋住的那一刻 */
  P.iris = function (o, f) {
    var g = this, q = g.irs = g.irs || new Iris(g.e), u = q.m.uniforms, c = IC[o.c] || IC[W.bag('irc', ['blue', 'gold', 'violet', 'aqua', 'rose'])], s = g.scrP(); q.f = f; q.t = 0; q.T = [o.a || .34, o.h === undefined ? .06 : o.h, o.b || .46]; q.x = o.x === undefined ? s[0] : o.x; q.y = o.y === undefined ? s[1] : o.y; q.fo = o.x === undefined; q.sp = rnd(-1.6, 1.6);
    u.uQ.value.set(g.e.W / g.e.H, o.sh === undefined ? +W.bag('irs', ['0', '1', '2', '3', '4']) : o.sh, o.kd === undefined ? +W.bag('irk', ['0', '1', '2']) : o.kd, rnd(-.3, .3)); u.c1.value.copy(hx(c[0])); u.c2.value.copy(hx(c[1])); u.c3.value.copy(hx(c[2])); q.o.visible = true; q.on = 1;
  };
  P.scrP = function () { var g = this, s = g.e.scr(W.bend(V(g.p.x, g.p.y + 1, g.p.z || 0)), 0); return [clamp(s.x / g.e.W, .06, .94), clamp(1 - s.y / g.e.H, .06, .94)]; };
  P.irUp = function (dt) {
    var g = this, q = g.irs, u, A, z, s; if (!q || !q.on) return; q.t += dt; u = q.m.uniforms; A = q.T; u.uQ.value.x = g.e.W / g.e.H; u.uQ.value.w += q.sp * dt; z = 1.5 * Math.max(1, g.e.W / g.e.H) + .2;
    if (q.t < A[0]) { if (q.fo) { s = g.scrP(); q.x = s[0]; q.y = s[1]; } z *= Math.pow(q.t / A[0], 1.7); u.uP.value.set(q.x, q.y, z, 0); return; }
    if (q.f) { var f = q.f; q.f = null; u.uP.value.set(q.x, q.y, 9, 0); f(); if (q.fo) { s = g.scrP(); q.x = s[0]; q.y = s[1]; } return; }
    if (q.t < A[0] + A[1]) return; s = (q.t - A[0] - A[1]) / A[2]; if (s >= 1) { q.on = 0; q.o.visible = false; return; } if (q.fo && s < .1) { A = g.scrP(); q.x = A[0]; q.y = A[1]; } u.uP.value.set(q.x, q.y, 9, .001 + z * s * s);
  };

  /* ===== 點錯 ➜ 腳下打開一個漩渦，掉進去 ===== */
  P.away = function () { var g = this; return !!(g.vk || g.trp || g.sky); };
  P.wrong = function (sec) { var g = this; if (g.demoQ || g._how || g._menu && 0 || !g.run || g.over || g.vk || g.trp) return; g.lockT = Math.max(g.lockT || 0, 9); g.after(sec === undefined ? .42 : sec, function () { g.dive('bad'); }); };
  P.dive = function (why) {
    var g = this, p = g.p, s = g.cur, t = 0, y0 = p.y, v = 0, vk; if (g.vk || g.trp || !g.run) return; if (g.sp) g.supEnd(); if (g.gi) { g.gi = 0; g.hero.big = 0; g.cam.ly = 1.52; } g.signs = []; g.lockT = 0;
    vk = g.vk = { why: why, n: g.hp <= 0 ? 2 : 1 }; if (s && !s.done && s.q) { vk.keep = s.q; vk.pm = s.miss; vk.pw = s.wr; } if (s && !s.done) g.dropSta(s); g.relax(); g.tip(''); p.st = 'mode'; p.vx = 0; p.on = 0; p.gl = 0; p.ju = p.sl = 0; g.hero.pit = 0; g.hero.set('fall'); g.nova.face('wow');
    if (why !== 'fall') { W.fx(g.e, 'clock', { x: p.x, y: p.y + .08, z: .1, s: 4.6, d: .9, rv: 7, a: 1.2, lay: 1, ro: 9 }); g.e.ring({ x: p.x, y: p.y + .1, z: 0 }, 2.6, { c: '#7fd8ff', m: .5 }); v = 3.2; }
    g.mode = function (dt) { t += dt; v = Math.max(-21, v - 34 * dt); p.vy = v; p.y += v * dt; g.hero.set('fall'); if (why !== 'fall') { g.hero.big = clamp(1 - (t - .12) * 1.1, .35, 1); g.hero.pit = -40 * Math.min(1, t * 2.4); } };
    g.iris({ c: W.VPAL[g.vNext()].ir || 'blue', a: .46, h: .02, b: .50, kd: 0 }, function () { g.vgo(); });
  };
  /* 下一個地宮長什麼樣子（先抽好）*/
  P.vNext = function () { return W.peek('vp', Object.keys(W.VPAL)); };
  var RN = { hall: '拱門長廊', organ: '石柱之海', helix: '螺旋之塔', gyro: '星環密室', glass: '沙漏密室', door: '千重之門', cube: '方塊密室', globe: '石頭星球', clock: '時鐘密室', gear: '齒輪密室', shard: '寒冰宮殿' };
  /* 共用：把現在的世界收起來 */
  P.stow = function () { var g = this; if (g.O) g.O.G.visible = false; g.plates.forEach(function (q) { q.kill(); }); g.plates = []; g.coins = { up: NO }; g.foes.forEach(function (f) { f.on = 0; f.G.visible = false; }); g.foes = []; g.plats = []; g.st = []; g.trig = []; g.gate = null; g.segs = []; if (g.xc) { g.xc.L.forEach(function (q) { q.on = 0; }); if (g.xc.m && g.xc.m.parent) g.xc.m.parent.remove(g.xc.m); g.xc = null; } g.mt = []; (g.chs || []).forEach(function (q) { q.t = 99; }); if (g.chUp) g.chUp(0); if (g.dyn) g.dyn.visible = false; ['ring', 'tw', 'side', 'drop', 'wa', 'zc'].forEach(function (k) { B[k] = 0; }); g.tws = g.tws.filter(function (w) { return w.o !== B && w.o !== g.cam; }); g.cam.yaw = .16; g.cam.fov = 46; g.cam.ly = 1.52; g.frz = 0; S.uGy.value = 0; if (g.gi) { g.gi = 0; g.hero.big = 0; } };
  P.vgo = function () {
    var g = this, p = g.p, O = g.vault(), c = g.cam, t = 0, ph = 0, k = 0, vs = Object.keys(W.VPAL), A = g.e.W / g.e.H < 1 ? -2.25 : -.54; g.stow(); g.look1({}); g.O = O; O.G.visible = true; if (g.nw) g.nw.off(); O.color(W.bag('vp', vs)); O.light(1); O.dk = +W.bag('vd', ['0', '1', '2', '3', '4']); O.u.uDc.value.set(.62, .60, .30, .6); O.gl = 0; if (O.pic(W.bag('vb', ['ice', 'plain', 'ice2']) !== 'plain')) O.dk = 0; O.snap('shaft'); O.ry(0); g.vq = O.pc ? W.bag('vi', W.VI) : W.bag('vq', W.VQ);
    p.x = X0 - 3.6; p.y = Y0 + 33; p.z = 0; p.vy = -17; p.dir = 1; p.look = undefined; B.px = p.x; B.py = Y0; g.hero.big = 0; g.hero.pit = 0; g.hero.jumpTo(); g.nova.x = p.x - 1.4; g.nova.y = p.y + 3;
    var cm = function (dt) { var e = g.e, D = e.W / e.H < 1.25 ? 10.6 * Math.min(1.75, 1.25 * e.H / e.W) : 10.6, sy = Math.sin(.16), cy = Math.cos(.16), x = X0 + A + .575, q = k * k * (3 - 2 * k), sw = Math.sin(t * 2.1) * .5 * (1 - q), hy = (p.y - Y0) * .82, hz = clamp((p.y - Y0 - 1) / 5, 0, 1); e.look([lerp(p.x + .7 + sw, x - sy * D, q), lerp(p.y + 6.6, Y0 + 1.62 + D * .085 + hy, q), lerp(3.4, cy * D, q)], [lerp(p.x + .1, lerp(x + sy * 1.2, p.x + 1.2, hz), q), lerp(p.y - 7, Y0 + 2.42 + hy, q), lerp(-1.1, 0, q)], lerp(66, 46, q), 1); g.e.pp.rad = Math.max(g.e.pp.rad, .035 * (1 - q)); }; c.fn = cm; g.e.C.init = 0; cm(0); g.after(.12, function () { g.title('神祕地宮', O.pc ? '寒冰宮殿' : RN[g.vq]); });
    g.mode = function (dt) {
      t += dt; if (ph === 0) { p.vy = Math.max(-24, p.vy - 16 * dt); p.y += p.vy * dt; g.hero.set('glide'); g.hero.pit = lerp(g.hero.pit, 58, Math.min(1, dt * 5)); if (p.y < Y0 + 10.5) { ph = 1; O.morph(g.vq, 1.15, .62, { hall: 'x', organ: 'c', helix: 'y', gyro: 'c', glass: 'y', door: 'c', cube: 'r', globe: 'c', clock: 'c', gear: 'x', shard: 'c' }[g.vq]); O.wave(X0 + 1, Y0 + 3, 1.7); } }
      else { k = Math.min(1, k + dt / .95); p.vy = lerp(p.vy, -5.2, Math.min(1, dt * 7)); p.y = Math.max(Y0, p.y + p.vy * dt); g.hero.pit *= Math.pow(.004, dt); g.hero.set(p.y > Y0 + .8 ? 'glide' : 'land'); }
      if (Math.random() < .6) g.e.p(p.x + rnd(-.7, .7), p.y + rnd(.2, 1.4), rnd(-.5, .3), 0, -p.vy * .4, 0, .6, rnd(.10, .28), lin(O.pal.ac).multiplyScalar(1.2), 0, 0, 1);
      if (ph === 1 && p.y <= Y0 && k >= 1) { c.fn = null; c.x = X0 + A; c.y = Y0; c.vx = .575; c.D = 10.6; c.up = .9; p.on = 1; p.vy = 0; p.lt = .16; p.st = 'play'; g.mode = null; g.after(.12, function () { g.ask(); }); }
      if (ph === 1 && p.y <= Y0 && !O.ld) { O.ld = 1; O.drip(p.x, 0, 1.3); g.hero.sq = .2; g.puff(p.x, Y0, 10); }
    }; O.ld = 0;
  };
  /* 出題：剛剛沒排對的那一句先出 */
  P.ask = function () {
    var g = this, k = g.vk, O = g.vt; if (!k) return; g.H.zn.classList.remove('on'); g.vs = { x: X0 - 3.6, r: 99, c: X0 + .3, w: 10.2, cc: X0 - .2, cp: X0 - 2.1, cy: Y0, by: Y0, y: 2.35, D: 10.6, up: .9, dun: 1, done: 0, keep: k.keep, pm: k.pm, pw: k.pw,
      onTake: function (g, s, i) { O.wave(g.p.x, g.p.y + 1, 1.1); O.drip(g.p.x, 0, .8); }, onFull: function () { g.vwow(); }, after: function () { if (!g.vk) return; if (--k.n > 0) { g.vq = O.pc ? W.bag('vi', W.VI) : W.bag('vq', W.VQ); O.morph(g.vq, 1.2, .6, 'r'); O.wave(X0, Y0 + 3, 1.4); O.gl = 0; g.after(1.0, function () { g.ask(); }); } else g.trip(); } }; k.keep = null; k.pm = 0; k.pw = null; g.station(g.vs);
  };
  /* 答對：光波推開 ➜ 石頭變成翅膀、鑽石、花、石頭龍… ➜ 禮物 */
  P.vwow = function () {
    var g = this, p = g.p, O = g.vt, k = g.vk, a = W.bag('va', W.VA); O.wave(p.x, p.y + 1, 1.5); O.drip(p.x, 0, 1.4); O.gl = .8; O.morph(a, 1.15, .55, a === 'wing' ? 'c' : 'r'); if (k.n <= 1) O.gild(1.6); if (g.hp <= 0) { g.hp = W.HPN; g.hpUI(); } g.nova.face('happy');
    g.after(.75, function () { var L = ['chest', 'coins', 'rain']; if (!g.vk) return; var f = W.bag('vg', L); if (f === 'chest') g.chest(p.x + 2.5, Y0, .5); else if (f === 'coins') { W.fx(g.e, 'pillar', { x: p.x + 2.2, y: Y0 + 3, z: -.3, s: 7, d: 1.1, a: 1, hold: 1, ro: 9, dt: 1 }); g.xcoin(p.x + 2.2, Y0 + .6, 22); } else for (var i = 0; i < 3; i++) g.after(i * .3, function () { g.xcoin(X0, Y0 + 7, 9, 1); }); });
  };

  /* ===== 交通工具 =====  mk(g) ➜ {G, up(dt, t)}；sy ＝ 站上去多高；ps ＝ 主角的姿勢；vw ＝ 隧道裡從後面看還是側面看 */
  function carpetT() {
    if (W._cpt) return W._cpt; var c = U.mk(1024, 640), x = c.getContext('2d'), i, k, g1, w = 1024, h = 640, au = function (a) { var g = x.createLinearGradient(0, 0, w, h); ['#fff0b4', '#e9b14a', '#a8691c', '#f3cf74', '#c08327', '#ffe9a0'].forEach(function (q, i) { g.addColorStop(i / 5, q); }); return g; }, t = W._cpt = new T.CanvasTexture(c), G0 = au();
    var draw = function (clk) {
      g1 = x.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, 620); g1.addColorStop(0, '#3a3fc4'); g1.addColorStop(.45, '#26208a'); g1.addColorStop(1, '#180f4c'); x.fillStyle = g1; x.fillRect(0, 0, w, h);
      /* 小花紋：一排一排的八角星 */
      x.fillStyle = 'rgba(255,205,110,.34)'; for (i = 0; i < 17; i++) for (k = 0; k < 11; k++) { var a = 60 + i * 58 + (k % 2) * 29, b = 62 + k * 54; if (Math.pow((a - w / 2) / 250, 2) + Math.pow((b - h / 2) / 215, 2) < 1) continue; x.save(); x.translate(a, b); for (var j = 0; j < 2; j++) { x.rotate(PI / 4); x.fillRect(-6, -6, 12, 12); } x.restore(); }
      /* 外框 */
      x.fillStyle = '#5a1246'; x.fillRect(0, 0, w, 62); x.fillRect(0, h - 62, w, 62); x.fillRect(0, 0, 62, h); x.fillRect(w - 62, 0, 62, h); x.fillStyle = G0; [[0, 0, w, 12], [0, h - 12, w, 12], [0, 0, 12, h], [w - 12, 0, 12, h], [54, 54, w - 108, 8], [54, h - 62, w - 108, 8], [54, 54, 8, h - 108], [w - 62, 54, 8, h - 108]].forEach(function (q) { x.fillRect(q[0], q[1], q[2], q[3]); });
      var mot = function (a, b, r) { x.save(); x.translate(a, b); x.beginPath(); for (var j = 0; j < 16; j++) { var z = j * PI / 8, R = j % 2 ? r * .46 : r; x.lineTo(Math.cos(z) * R, Math.sin(z) * R); } x.closePath(); x.fill(); x.restore(); }; for (i = 0; i < 21; i++) { mot(33 + i * 47.9, 33, 14); mot(33 + i * 47.9, h - 33, 14); } for (i = 1; i < 12; i++) { mot(33, 33 + i * 47.8, 14); mot(w - 33, 33 + i * 47.8, 14); }
      /* 四個角：四分之一的金色圓環 */
      x.strokeStyle = G0; [[62, 62], [w - 62, 62], [62, h - 62], [w - 62, h - 62]].forEach(function (q) { x.save(); x.beginPath(); x.rect(62, 62, w - 124, h - 124); x.clip(); [[150, 9], [124, 4], [92, 12], [58, 5]].forEach(function (z) { x.lineWidth = z[1]; x.beginPath(); x.arc(q[0], q[1], z[0], 0, TAU); x.stroke(); }); for (i = 0; i < 24; i++) { x.save(); x.translate(q[0], q[1]); x.rotate(i / 24 * TAU); x.fillRect(100, -4, 18, 8); x.restore(); } x.restore(); });
      /* 正中間：老師的金色時鐘 */
      x.save(); x.translate(w / 2, h / 2); g1 = x.createRadialGradient(0, 0, 10, 0, 0, 225); g1.addColorStop(0, '#4d63ff'); g1.addColorStop(.7, '#1d1a78'); g1.addColorStop(1, '#120c44'); x.fillStyle = g1; x.beginPath(); x.arc(0, 0, 214, 0, TAU); x.fill(); x.strokeStyle = G0; x.lineWidth = 12; x.stroke(); x.fillStyle = G0; for (i = 0; i < 36; i++) { x.rotate(TAU / 36); x.fillRect(214, -7, 22, 14); } if (clk) x.drawImage(clk, -205, -205, 410, 410); x.restore(); t.needsUpdate = true;
    }; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; draw(null); var k0 = W.clockT(), tr = 0, z = setInterval(function () { if (W.fxOK && k0.image) { clearInterval(z); draw(k0.image); } else if (++tr > 80) clearInterval(z); }, 200); return t;
  }
  var RD = W.RD = {
    carpet: { n: '魔毯', sy: .16, ps: 'idle', vw: 'back', mk: function (g) {
      var G = new T.Group(), A = 2.9, C = 1.8, ge = new T.PlaneGeometry(A, C, 36, 12).rotateX(-PI / 2), wv = 'float x=p.x,z=p.z;float a=x*1.55-uTm*5.2,k=.34+.26*abs(x)/1.45;p.y+=sin(a)*.085*k*2.+sin(z*3.1+uTm*3.4+x)*.022;', m = W.shm({ side: T.DoubleSide, u: { t: carpetT() }, vd: 'varying vec3 vN;', v: wv + 'float d=cos(a)*.085*k*2.*1.55;vN=normalize(mat3(modelMatrix)*normalize(vec3(-d,1.,-cos(z*3.1+uTm*3.4+x)*.068)));wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;varying vec3 vN;', f: 'vec3 N=normalize(vN);vec3 E=normalize(cameraPosition-vWp);if(dot(N,E)<0.)N=-N;vec3 c=texture2D(t,vUv).rgb;float g=smoothstep(.25,.62,c.r-c.b*.55),d=dot(N,normalize(vec3(-.4,.85,.45)))*.5+.5;float s=pow(max(dot(reflect(-E,N),normalize(vec3(-.3,.7,.6))),0.),9.);c*=mix(.34,1.25,d);c+=vec3(1.,.78,.36)*g*(s*1.6+.16)+vec3(.35,.45,1.)*(1.-g)*pow(1.-abs(dot(N,E)),3.)*.5;gl_FragColor=vec4(c,1.);' }), o = new T.Mesh(ge, m); o.frustumCulled = false; o.castShadow = true; G.add(o);
      /* 金色流蘇 */
      var L = [], UU = [], i, s, x, z, w = .026; for (s = -1; s < 2; s += 2) for (i = 0; i < 26; i++) { x = s * A / 2; z = -C / 2 + C * (i + .5) / 26; L.push(x, 0, z - w, x, 0, z + w, x + s * .26, 0, z + w * .3, x, 0, z - w, x + s * .26, 0, z + w * .3, x + s * .26, 0, z - w * .3); UU.push(0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0); } var fg = new T.BufferGeometry(); fg.setAttribute('position', new T.Float32BufferAttribute(L, 3)); fg.setAttribute('uv', new T.Float32BufferAttribute(UU, 2)); var f = new T.Mesh(fg, W.shm({ side: T.DoubleSide, v: wv + 'p.y-=uv.x*uv.x*(.10+.05*sin(uTm*6.+p.z*9.));wp=modelMatrix*vec4(p,1.);', f: 'gl_FragColor=vec4(mix(vec3(.62,.30,.05),vec3(1.5,1.05,.42),.35+.65*vUv.x),1.);' })); f.frustumCulled = false; G.add(f);
      return { G: G, up: function (dt, t, p) { G.rotation.z = Math.sin(t * 1.7) * .05; G.rotation.x = Math.sin(t * 1.3 + 1) * .05; if (Math.random() < dt * 40) g.e.p(p[0] + rnd(-1.5, 1.5), p[1] + rnd(-.15, .05), p[2] + rnd(-.9, .9), rnd(-.5, .5), rnd(-1.6, -.4), 0, rnd(.5, 1.1), rnd(.10, .26), lin(Math.random() < .6 ? '#ffd257' : '#9fd8ff').multiplyScalar(1.3), 3, 0, 1); } };
    } },
    coin: { n: '黃金星輪', sy: .30, ps: 'idle', vw: 'back', mk: function (g) {
      var G = new T.Group(), I = new T.Group(); G.add(I); W.prop('coin', function (p) { var m = W.propMesh(g.e, p, W.PK.gold, { em: 2.4 }), b = p.g.boundingSphere || (p.g.computeBoundingSphere(), p.g.boundingSphere); m.scale.setScalar(1.62 / b.radius); m.rotation.x = -PI / 2; I.add(m); I.em = m.em; });
      return { G: G, up: function (dt, t, p) { I.rotation.y += dt * 2.4; G.rotation.z = Math.sin(t * 2.1) * .05; for (var i = 0; i < 2; i++) { var a = rnd(0, TAU); g.e.p(p[0] + Math.cos(a) * 1.5, p[1] + .05, p[2] + Math.sin(a) * 1.5, 0, rnd(-3.4, -1), 0, rnd(.3, .7), rnd(.10, .28), lin(i ? '#8fe6ff' : '#ffd257').multiplyScalar(1.4), 0, 0, .4); } } };
    } },
    bub: { n: '彩虹泡泡', sy: .55, ps: 'fall', vw: 'back', grow: 1, mk: function (g) {
      var G = new T.Group(), m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { uA: 1 }, vd: 'varying vec3 vN,vO;', v: 'vec3 n0=normalize(p);p*=1.+.035*sin(p.y*3.1+uTm*4.)+.03*sin(p.x*4.+uTm*3.1);vO=n0;wp=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*n0);', fd: 'uniform float uA;varying vec3 vN,vO;', f: 'vec3 E=normalize(cameraPosition-vWp),N=normalize(vN);float d=abs(dot(N,E)),f=1.-d;float n=texture2D(uN,vO.xy*.32+vec2(uTm*.03,uTm*.02)+vO.z*.2).r;float h=f*2.1+n*1.5+vO.y*.5+uTm*.12;vec3 c=.5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));c=mix(c,vec3(1.),.22);float a=pow(f,2.2)*.95+.05;float s=pow(max(dot(N,normalize(vec3(-.45,.62,.62))),0.),60.)*1.5+pow(max(dot(N,normalize(vec3(.5,-.45,.6))),0.),30.)*.35;gl_FragColor=vec4((c*a*1.15+s)*uA,(a*.42+s*.5)*uA);' })), o = new T.Mesh(new T.SphereGeometry(1.55, 44, 30), m); o.position.y = 1.02; o.frustumCulled = false; o.renderOrder = 37; G.add(o);
      return { G: G, m: m, up: function (dt, t, p) { G.position.y += Math.sin(t * 2.3) * .0; if (Math.random() < dt * 14) g.e.p(p[0] + rnd(-1.3, 1.3), p[1] + rnd(-.6, .3), p[2] + rnd(-.6, .6), rnd(-.3, .3), rnd(-1.4, -.3), 0, rnd(.7, 1.3), rnd(.10, .24), lin('#dff4ff'), 6, 0, .6); } };
    } },
    drag: { n: '黃金光龍', sy: 0, ps: 'ride', vw: 'side', mk: function (g) {
      var G = new T.Group(), q = g.U && g.U.d || new W.LongDragon(g.e), s = 60, me; g.U = g.U || {}; g.U.d = q; q.o.visible = true; q.D = 14.5; q.L = 200;
      /* 身體 ＝ 一直往後拖的波浪 */
      q.pt = function (z, v) { var d = me.s - z, t = me.t; return v.set(me.p[0] + 2.5 - d * .95, me.p[1] - .42 + Math.sin(d * .62 - t * 3.4) * (.20 + .07 * d) + (d < 0 ? d * -.05 : 0), me.p[2] - .22 + Math.sin(d * .40 - t * 2.1) * .10 * d); };
      return me = { G: G, s: s, t: 0, p: [0, 0, 0], a: 0, up: function (dt, t, p) { me.p = p; me.t += dt; me.a = Math.min(1, me.a + dt * 4); me.s += dt * 6; q.up(me.s, me.t, me.a * (me.fd === undefined ? 1 : me.fd)); var z = q.hd; for (var i = 0; i < 2; i++) g.e.p(z.x - rnd(0, 9), z.y + rnd(-1, 1), z.z + rnd(-.5, .5), rnd(-4, -1), rnd(-.6, .6), 0, rnd(.4, .9), rnd(.12, .36), lin(i ? '#ffc94a' : '#fff0b8').multiplyScalar(1.3), i ? 0 : 3, 0, 1.2); }, kill: function () { q.o.visible = false; delete q.pt; } };
    } },
    wing: { n: '', sy: 0, ps: 'glide', vw: 'back', mk: function (g) { var G = new T.Group(); return { G: G, up: function (dt, t, p) { if (Math.random() < .8) g.e.p(p[0] + rnd(-.9, .9), p[1] + rnd(.2, 1.4), p[2] + rnd(-.4, .2), rnd(-.5, .5), rnd(-2.6, -.4), 0, .8, rnd(.12, .34), lin(g.hero.K.fx).multiplyScalar(1.4), 0, 0, 1); } }; } }
  };
  W.RIDES = ['carpet', 'coin', 'bub', 'drag', 'wing', 'tower', 'mirror', 'door'];
  P.ride = function (k) { var g = this, q = RD[k], r; if (g.rd) g.rideOff(); r = q.mk(g); r.k = k; r.q = q; r.t = 0; r.x = r.y = r.z = 0; g.e.S.add(r.G); g.rd = r; return r; };
  P.rideOff = function () { var g = this, r = g.rd; if (!r) return; g.rd = null; g.e.S.remove(r.G); if (r.kill) r.kill(); };
  /* 每一格：把交通工具放到位子上，主角站上去 */
  P.rideUp = function (dt, x, y, z, on) { var g = this, r = g.rd, p = g.p; if (!r) return; r.t += dt; r.x = x; r.y = y; r.z = z; r.G.position.set(x, y, z); r.up(dt, r.t, [x, y, z]); if (on) { p.x = x; p.y = y + r.q.sy; p.z = z; g.hero.set(r.q.ps); g.hero.air = 1; if (r.k === 'drag') p.y = y + .10 + Math.sin(2.5 * .62 - r.t * 3.4) * .05; } };

  /* ===== 離開地宮 ===== */
  P.trip = function () {
    var g = this, p = g.p, O = g.vt, c = g.cam, k = W.bag('ride', W.RIDES), t = 0, ph = 0, x0 = p.x, r, a = V(), b = V(), D0 = c.D; g.trp = 1; g.vk = null; p.st = 'mode'; p.vx = p.vy = 0; p.on = 0; p.dir = 1; p.sl = p.ju = 0; g.hero.pit = 0; g.relax(); g.hero.sw = 0; g.nova.face('happy');
    var out = function (o) { g.iris(o || { a: .42 }, function () { O.G.visible = false; O.light(0); c.fn = null; g.hero.big = 0; p.z = 0; g.hero.roll = g.hero.pit = 0; g.tun(k); }); };
    if (RD[k]) {
      if (RD[k].n) g.wow(RD[k].n + '！'); if (k === 'wing') { g.hero.fly(W.bag('fw', (W.FWL || Object.keys(W.FW)), function (q) { return q !== g.wgk; })); g.wgk = g.hero.fk; g.wow(W.FW[g.wgk].n + '！'); W.fx(g.e, 'feather', { x: p.x, y: p.y + 1, z: -.2, s: 6, d: 1, a: 1.1 }); W.fx(g.e, 'star', { x: p.x, y: p.y + 1.1, z: .2, s: 5.4, d: .5, a: 1.1, c: W.FW[g.wgk].c }); }
      r = g.ride(k); var gr = RD[k].grow, mid = k === 'wing', Tn = gr || mid ? .75 : 1.15, bx = x0 + (k === 'drag' ? .4 : 0), by = Y0 + (k === 'drag' ? .9 : RD[k].lv || .28);   /* lv ＝ 停在地面上多高（輪子、肚子不可以陷進地板）*/
      g.mode = function (dt) {
        t += dt; var q, u; if (ph === 0) {
          u = clamp(t / Tn, 0, 1); q = 1 - Math.pow(1 - u, 2.4); if (gr) { r.G.scale.setScalar(Math.max(.001, U.back(clamp(u * 1.3, 0, 1)))); g.rideUp(dt, x0, Y0 - RD[k].sy * (1 - q), 0, 0); g.hero.set(u > .5 ? 'fall' : 'idle'); p.y = Y0 + q * .02; }
          else if (mid) { g.rideUp(dt, x0, Y0, 0, 0); p.y = Y0 + Math.max(0, q - .3) * .5; g.hero.set(u > .35 ? 'glide' : 'land'); }
          else { a.set(lerp(bx + 15, bx, q), by + 6.5 * (1 - q) * (1 - q) + Math.sin(q * PI) * 1.6, -9 * (1 - q) * Math.cos(q * 2.4)); r.G.rotation.y = (1 - q) * 2.2; g.rideUp(dt, a.x, a.y, a.z, 0); var j = clamp((t - Tn + .34) / .40, 0, 1); g.hero.set(j > 0 && j < 1 ? 'jump' : j >= 1 ? RD[k].ps : 'win'); p.y = j > 0 ? Math.max(Y0, lerp(Y0, a.y + RD[k].sy, j) + Math.sin(j * PI) * .9) : Y0; p.x = lerp(x0, k === 'drag' ? bx : x0, j); }
          if (t > Tn + .06) { ph = 1; t = 0; b.set(r.x, r.y, r.z); O.wave(p.x, Y0, 1.2); O.drip(p.x, 0, 1.4); out({ a: .52 }); }
        } else { u = t; q = u * u; r.G.rotation.y = lerp(r.G.rotation.y, 0, Math.min(1, dt * 6)); g.rideUp(dt, b.x + 2.5 * u + (k === 'drag' ? 15 : 6.5) * q, b.y + (gr ? 3 : 2) * u + (k === 'drag' ? 7 : 12) * q, b.z + (k === 'drag' ? -3 * q : 1.6 * q), 1); if (gr) r.G.rotation.z = Math.sin(t * 5) * .1; }
      };
    } else if (k === 'tower') {
      g.wow('巨石升起來了！'); O.o.hx = p.x; O.morph('tower', .55, .5, 'y'); O.up1 = 0; g.mode = function (dt) { t += dt; g.hero.set(t < .55 ? 'win' : 'win'); if (t > .55) { O.up1 += dt; var h = Math.pow(O.up1, 2) * 11 + O.up1 * 1.5; p.y = Y0 + h; if (!ph && t > .95) { ph = 1; out({ a: .62, y: .86 }); } if (Math.random() < .8) g.e.p(p.x + rnd(-1.6, 1.6), p.y + rnd(-3, 0), rnd(-1.4, 1.4), 0, -6, 0, .6, rnd(.10, .26), lin(O.pal.ac).multiplyScalar(1.3), 1, 0, .4); } };
      c.fn = function () { var e = g.e, D = e.W / e.H < 1.25 ? 10.6 * Math.min(1.75, 1.25 * e.H / e.W) : 10.6, q = ss(.3, 1.3, t), x = lerp(X0 + (e.W / e.H < 1 ? -1.675 : .035), p.x + .6, q); e.look([x - .16 * D, Y0 + 1.62 + D * .085 + (p.y - Y0) * .72, D * .987], [x + .19, Y0 + 2.42 + (p.y - Y0) * .92, 0], 46 + 8 * q, 1); };
    } else if (k === 'mirror') {
      g.wow('倒影世界！'); g.mode = function (dt) { t += dt; if (t < .42) { p.y = Y0 + Math.sin(t / .42 * PI * .5) * 2.1; g.hero.set('jump'); } else { var u = t - .42; if (!ph) { ph = 1; g.hero.set('dash'); } g.hero.set('dash'); g.hero.pit = lerp(g.hero.pit, 96, Math.min(1, dt * 14)); p.y = Y0 + 2.1 - 26 * u * u; if (ph === 1 && p.y < Y0 + .3) { ph = 2; O.drip(p.x, 0, 1.9); O.wave(p.x, Y0, 1.4); W.fx(g.e, 'star', { x: p.x, y: Y0 + .2, z: .2, s: 6, d: .5, a: 1.1 }); g.e.glows({ x: p.x, y: Y0 + .2, z: 0 }, 26, 6, O.pal.hi, .3, .7); out({ a: .50, c: 'ice', kd: 2, sh: 0 }); } } };
    } else {
      g.wow('神祕通道！'); O.morph('pass', .9, .5, 'c'); O.gl = 1; var z0 = 0, xm = X0 + 1; g.mode = function (dt) { t += dt; p.look = PI - .02; if (t > .55) { z0 += (3 + t * 6) * dt; g.hero.set('run'); g.hero.rk = 1.1; g.hero.ph = (g.hero.ph + dt * 2.6) % 1; } else g.hero.set('win'); p.z = -z0; p.x = lerp(p.x, xm, Math.min(1, dt * 3.4)); if (!ph && z0 > 6.2) { ph = 1; out({ a: .50, c: 'white', kd: 2 }); } };
      c.fn = function () { var e = g.e, D = e.W / e.H < 1.25 ? 10.6 * Math.min(1.75, 1.25 * e.H / e.W) : 10.6, q = ss(.1, 1.2, t), x = X0 + (e.W / e.H < 1 ? -1.675 : .035); e.look([lerp(x - .16 * D, xm + .4, q), Y0 + lerp(1.62 + D * .085, 2.6, q), lerp(D * .987, p.z + 7.6, q)], [lerp(x + .19, xm, q), Y0 + lerp(2.42, 1.9, q), lerp(0, p.z - 8, q)], lerp(46, 58, q), 1); };
    }
  };

  /* ===== 時光隧道：整個畫面一支小程式，六種樣子 ===== */
  var TS = ['star', 'clock', 'water', 'aurora', 'cloud', 'crys'], TC = { star: ['#050a2c', '#2a5cff', '#bfeaff', '#ffd97a'], clock: ['#160b34', '#4a2a9c', '#ffbf45', '#fff3c4'], water: ['#033a55', '#1296b8', '#8ff4ff', '#ffffff'], aurora: ['#071a3c', '#18b48c', '#b06bff', '#eafff6'], cloud: ['#4f8fe0', '#a9d6ff', '#fff6ea', '#ffffff'], crys: ['#1b0f52', '#7a4dff', '#7ff0ff', '#ffffff'] };
  function Tun(g) {
    var q = this, m = q.m = new T.ShaderMaterial({ uniforms: { uN: { value: E3.noise() }, k: { value: W.clockT() }, uTm: { value: 0 }, uGy: S.uGy, uQ: { value: new T.Vector4(1.3, 0, .5, .52) }, uF: { value: 0 }, c1: { value: V() }, c2: { value: V() }, c3: { value: V() }, c4: { value: V() } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99999,1.);}',
      fragmentShader: 'precision highp float;uniform sampler2D uN,k;uniform float uTm,uF;uniform vec4 uQ;uniform vec3 c1,c2,c3,c4;varying vec2 v;' + W.INV + 'float h1(float n){return fract(sin(n*127.1)*43758.5);}' +
        'void main(){vec2 q=(v-uQ.zw)*vec2(uQ.x,1.);float r=length(q)+.0001,a=atan(q.y,q.x),z=.34/r,t=uTm,l=0.;vec3 c=mix(c2,c1,smoothstep(.0,.75,r));float tw=a+z*.35*sin(t*.35);' +
        /* 星光：一條一條拉長的光 */
        'if(uQ.y<.5){c=mix(c1*.6,c2,exp(-r*3.2));for(int i=0;i<4;i++){float fi=float(i),N=54.+fi*38.,s=floor(a/6.28318*N+fi*.37),b=h1(s+fi*91.);float f=fract(a/6.28318*N+fi*.37)-.5;float d=fract(z*(.16+.10*fi)+t*(1.1+.7*b)+b*7.);float w=smoothstep(.5,.0,abs(f)*(1.4+2.*b));float p=smoothstep(.0,.06,d)*pow(1.-d,3.5);c+=mix(c3,c4,step(.80,b))*w*p*step(.42,b)*smoothstep(.02,.26,r)*(.85+fi*.12);}c+=c3*exp(-r*r*70.)*.9;}' +
        /* 金色時鐘一圈套一圈往外跑 */
        'else if(uQ.y<1.5){c=mix(c2,c1,smoothstep(.0,.8,r));float y=log(r)*.88-t*1.05,n=floor(y),f=fract(y),rr=mix(.37,.97,f),b=a+t*.55*(mod(n,2.)*2.-1.)+n*1.3;float g1=texture2D(k,vec2(cos(b),sin(b))*rr*.5+.5).a;float n1=texture2D(uN,vec2(a*.95,z*.35+t*.5)).r;c+=c2*smoothstep(.45,.8,n1)*.5;c=mix(c,mix(c3,c4,.35+.5*f),clamp(g1*1.2,0.,1.)*smoothstep(.03,.12,r));c+=c4*exp(-r*r*60.)*.8;}' +
        /* 水：波光 */
        'else if(uQ.y<2.5){vec2 u=vec2(a*.955*2.,z*1.4+t*1.5);float n1=texture2D(uN,u*vec2(.30,.16)).r,n2=texture2D(uN,u*vec2(.62,.33)+n1*.35).g;float w=1.-abs(n2*2.-1.);w=pow(w,5.);c=mix(c1,c2,smoothstep(.2,.8,n1));c=mix(c,c3,w*.85);c=mix(c,c4,exp(-r*r*22.)*.9+pow(w,4.)*.5);c*=mix(1.,.55,smoothstep(.35,1.1,r));}' +
        /* 極光：彩色的帶子轉著往前 */
        'else if(uQ.y<3.5){float n1=texture2D(uN,vec2(a*.4775,z*.22+t*.32)).r;float b=a*2.+z*1.1+t*1.5+n1*5.;vec3 e=mix(c2,c3,.5+.5*sin(b*.5+t*.6));float w=pow(.5+.5*sin(b),2.2),w2=pow(.5+.5*sin(b*2.+1.7),7.);c=mix(c1,e,w*.85);c+=c4*w2*.42;c=mix(c,c4,exp(-r*r*30.)*.85);c*=mix(1.,.6,smoothstep(.4,1.2,r));}' +
        /* 雲洞：亮亮的出口 */
        'else if(uQ.y<4.5){vec2 u=vec2(a*.955,z*.85+t*1.15);float n1=texture2D(uN,u*vec2(.5,.20)).r*.55+texture2D(uN,u*vec2(1.,.45)+.3).g*.30+texture2D(uN,u*vec2(2.,.9)).b*.15;c=mix(c1,c2,smoothstep(.25,.55,n1));c=mix(c,c3,smoothstep(.46,.70,n1));c=mix(c,c4,clamp(exp(-r*r*9.)*1.1,0.,1.));}' +
        /* 水晶萬花筒 */
        'else{float s=6.28318/12.,b=abs(mod(a+t*.18+z*.10,s)-s*.5);vec2 u=vec2(cos(b),sin(b))*(log(r)*1.6-t*1.5);vec2 w=vec2(b*7.,log(r)*2.2-t*2.2);vec2 f=fract(w)-.5;float e1=abs(f.x+f.y)*.7,e2=abs(f.x-f.y)*.7,id=h1(floor(w.x)+floor(w.y)*7.+step(0.,f.x+f.y)*3.+step(0.,f.x-f.y)*5.);c=mix(mix(c1,c2,id),c3,pow(id,3.)*.8);float g1=smoothstep(.05,.0,min(min(e1,e2),.5-max(abs(f.x),abs(f.y))));c=mix(c,c4,g1*.75);c=mix(c,c4,exp(-r*r*26.)*.95);c*=mix(1.,.62,smoothstep(.4,1.2,r));}' +
        'c=mix(c,c4,uF);gl_FragColor=vec4(w1I(clamp(c,0.,1.)),1.);}', depthWrite: false, depthTest: false, toneMapped: false }); m.userData.nb = 1;
    q.G = new T.Group(); q.o = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.o.renderOrder = -99; q.o.frustumCulled = false; q.G.add(q.o); q.G.visible = false; g.e.S.add(q.G); q.ups = []; q.cull = []; q.isles = []; q.z = { dust: '#dff2ff', low: -9999, x0: -999, x1: 999, len: 999 }; q.top = function () { return -1e9; };
  }
  /* 主角身上的燈：從鏡頭那邊照過來 */
  P.stageLit = function (o) { var e = this.e; o = o || {}; W.kd = V(-.35, .62, .72).normalize(); W.rd = V(.55, .45, -.70).normalize(); e.key.color.copy(lin(o.k || '#fff6e6')); e.key.intensity = o.ki || 2.9; e.hem.color.copy(lin(o.h || '#cfe4ff')); e.hem.groundColor.copy(lin(o.g || '#7f86b0')); e.hem.intensity = o.hi || 1.15; if (W.rim) { W.rim.color.copy(lin(o.r || '#9fe0ff')); W.rim.intensity = o.ri || 3; } };
  var TX = 0, TY = 300;
  P.tun = function (k) {
    var g = this, p = g.p, c = g.cam, O = g.tn = g.tn || new Tun(g), s = W.bag('tn', TS), C = TC[s], t = 0, u = O.m.uniforms, side = RD[k] && RD[k].vw === 'side', upw = RD[k] && RD[k].upw, r = g.rd, SEC = 1.75, fin = 0; if (g.O !== O) g.O.G.visible = false; g.O = O; O.G.visible = true; g.stageLit({ r: C[2] }); u.uQ.value.set(g.e.W / g.e.H, TS.indexOf(s), side && !upw ? .90 : .5, upw ? 1.04 : side ? .56 : .55); u.c1.value.copy(hx(C[0])); u.c2.value.copy(hx(C[1])); u.c3.value.copy(hx(C[2])); u.c4.value.copy(hx(C[3])); u.uF.value = 0;
    if (!r && k !== 'wing') { /* 沒有交通工具 ➜ 自己飛 */ } p.x = TX; p.y = TY; p.z = 0; p.vx = side ? 6 : 0; p.vy = side ? 0 : -4; p.dir = 1; p.look = side ? undefined : PI; g.hero.yaw = side ? .86 : PI; B.px = TX; B.py = TY; g.hero.jumpTo(); g.nova.x = TX - 1.4; g.nova.y = TY + 2.4; p.st = 'mode'; p.on = 0;
    if (r) { r.G.rotation.set(0, side ? 0 : PI / 2, 0); r.G.scale.setScalar(1); if (g.rideView) g.rideView(!side); }
    var cm = function () { var e = g.e, por = e.W / e.H < 1, D = (por ? 9.0 : 7.0) - (r ? 0 : 1.7), a = Math.sin(t * 1.6) * .10; if (side) e.look([TX + .4 + a, TY + 1.5, D + 1.4], [TX + .4, TY + 1.15, 0], 48, 1); else e.look([TX + a * 4, TY + (r ? 2.9 : 1.9) + Math.sin(t * 2.3) * .15, D], [TX + a, TY + 1.15, -5], 54, 1); g.e.pp.rad = Math.max(g.e.pp.rad, .02); }; c.fn = cm; g.e.C.init = 0; cm();
    g.mode = function (dt) {
      t += dt; u.uTm.value += dt * (1 + t * .9); u.uQ.value.x = g.e.W / g.e.H; u.uF.value = ss(SEC - .35, SEC + .35, t) * .9; var bx = TX + Math.sin(t * 2.2) * (upw ? .12 : .5) + (upw ? .4 : side ? -1.2 : 0), by = TY + Math.sin(t * 3.1) * .22, i, a, q, col;
      if (r) g.rideUp(dt, bx, by, 0, 1); else { p.x = bx; p.y = by; g.hero.set('glide'); g.hero.air = 1; g.hero.pit = 4; } g.hero.roll = side ? 0 : -Math.cos(t * 2.2) * 7;
      for (i = 0; i < 3; i++) { a = rnd(0, TAU); q = rnd(2.4, 7); col = lin(C[i ? 2 : 3]).multiplyScalar(1.3); if (upw) g.e.p(TX + rnd(-8, 9), TY + 8, rnd(-7, 3), 0, -36, 0, .5, rnd(.10, .32), col, 1, 0, 0); else if (side) g.e.p(TX + 12, TY + rnd(-5, 7), rnd(-6, 3), -34, 0, 0, .8, rnd(.10, .30), col, 1, 0, 0); else g.e.p(TX + Math.cos(a) * q, TY + 1 + Math.sin(a) * q, -34, 0, 0, 46, 1, rnd(.10, .34), col, i ? 0 : 3, 0, 0); }
      if (t > .25 && !O.bd) { O.bd = 1; g.preNext && g.preNext(); } if (t > SEC && !fin) { fin = 1; g.iris({ c: 'white', a: .30, h: .05, b: .55, kd: 2, x: side && !upw ? .9 : .5, y: upw ? .96 : .55 }, function () { O.bd = 0; O.G.visible = false; c.fn = null; g.hero.roll = g.hero.pit = 0; p.look = undefined; p.z = 0; g.hero.air = 0; g.trp = 0; g.arrive(k); }); }
    };
  };

  /* ===== 到下一個地方 ===== */
  P.arrive = function (k) { var g = this; g.nextG(k); };
  /* o ＝ 剛剛還在同一個地方飛 ➜ 從那個位置接著降落（gen.js）*/
  P.nextG = function (k, o) {
    var g = this, p = g.p, hp = g.hp, r = g.rd, t = 0, TN = o ? 1.5 : 1.05, ax = -3.4, ay = 6, zi = g.nextZ ? g.nextZ() : g.zone; g.lap = (g.lap || 0) + 1; g.lapGo = 1; g.enter(zi); g.lapGo = 0; g.hp = hp; g.hpUI(); g.trp = 1; p.st = 'mode'; p.on = 0; if (!o) { if (W.Z[zi].pic && W.Z[zi].pic === g.lastPic) g.wow(W.bag('ld', ['登陸！', '衝下去！', '踩上去！', '繼續衝！'])); else g.title('WORLD 1', W.Z[zi].name); }
    var gx = p.x, gy = p.y, ld = 0; g.cam.x = gx; g.cam.y = gy; g.cam.vx = 2.2; g.hero.yaw = .86; if (r) { r.G.rotation.set(0, 0, 0); r.G.scale.setScalar(1); if (g.rideView) g.rideView(0); /* 隧道是從背後看的 ➜ 降落要轉回側面 */ }
    if (o) { ax = 2.2 + o.x; ay = Math.max(2.4, o.y + .6); g.cam.D = o.D; g.tw(g.cam, 'D', g.D0, 1.3); }
    p.x = gx + ax; p.y = gy + ay; g.nova.x = p.x - 2; g.nova.y = p.y + 2; g.hero.jumpTo();
    g.mode = function (dt) {
      t += dt; var q = clamp(t / TN, 0, 1), e1 = o ? q * q * (3 - 2 * q) : 1 - Math.pow(1 - q, 2.2), x = lerp(gx + ax, gx, e1), y = lerp(gy + ay, gy + .75, e1) + Math.sin(e1 * PI) * (o ? .9 : .5); p.vx = 3; p.vy = 0; if (!ld) { if (r) g.rideUp(dt, x, y, 0, 1); else { p.x = x; p.y = y; g.hero.set('glide'); } }
      if (q >= 1 && !ld) { ld = 1; g.mode = null; g.trp = 0; p.st = 'play'; p.z = 0; p.look = undefined; /* 2026-12-26：在奇幻的地方點錯 ➜ 地宮 ➜ 直接落到路上，主角會一直背對畫面 */ p.vy = 6.5; p.vx = 3; p.on = 0; p.aj = 1; g.hero.air = 0; if (r) { var s = 0, x1 = r.x, y1 = r.y; (g.fly1 = g.fly1 || []).push(function (dt) { if (g.rd !== r) return false; s += dt; g.rideUp(dt, x1 + 3 * s + 14 * s * s, y1 + 9 * s * s, -6 * s * s, 0); if (r.k === 'bub') { r.G.scale.setScalar(Math.max(.001, 1 + s * 1.2)); r.m.uniforms.uA.value = Math.max(0, 1 - s * 3.2); } if (r.fd !== undefined || r.k === 'drag') r.fd = Math.max(0, 1 - s); if (s > 1.3) { g.rideOff(); return false; } return true; }); } }
    };
  };
  /* 時間到的時候剛好不在平常的地面：站好（地宮、奇幻的地方都站得住）*/
  P.settle = function () { var g = this, p = g.p; g.mode = null; g.trp = 0; if (g.vk) { p.x = clamp(p.x, X0 - 5, X0 + 5); p.y = Y0; p.on = 1; p.vy = 0; p.st = 'play'; g.vk = null; } else if (g.sky && g.sky.settle) g.sky.settle(); };
  /* 時間到、離開：把這裡全部收乾淨 */
  P.home = function () { var g = this; g.vk = null; g.trp = 0; g.sky = null; if (g.vt) { g.vt.G.visible = false; g.vt.light(0); } if (g.tn) { g.tn.G.visible = false; g.tn.bd = 0; } g.rideOff(); if (g.cam.fn && !g._menu) g.cam.fn = null; g.hero.air = 0; g.hero.big = 0; g.hero.roll = 0; g.p.z = 0; g.p.look = undefined; if (g.irs && g.irs.f) { g.irs.on = 0; g.irs.o.visible = false; g.irs.f = null; } };

  /* 地宮多兩種樣子：電梯（主角腳下的石柱一直長高）、神祕通道（兩排門，盡頭是光）*/
  var LAY = W.VLAY; LAY.tower = function () { return { n: 225, f: function (i, t, o) { var l = Math.floor(i / 9), k = i % 9, u = (W.VTW && W.VTW.up1) || 0, h = Math.pow(u, 2) * 11 + u * 1.5, y = h - .62 - l * 1.24, a = l * .22; if (y < -1) { o.p.set(o.hx - X0 + ((k % 3) - 1) * 1.1, -.62, (Math.floor(k / 3) - 1) * 1.1); o.h = [1.06, 1.2, 1.06]; o.q.identity(); return; } var x = ((k % 3) - 1) * 1.1, z = (Math.floor(k / 3) - 1) * 1.1; o.p.set(o.hx - X0 + Math.cos(a) * x + Math.sin(a) * z, y, -Math.sin(a) * x + Math.cos(a) * z); o.h = [1.06, 1.2, 1.06]; o.q.setFromAxisAngle(YY, a); } }; }; var YY = V(0, 1, 0);
  LAY.pass = function () { var A = [], k, i, z; for (k = 0; k < 9; k++) { z = -3.2 - k * 2.7; for (i = 0; i < 5; i++) { A.push([1 - 2.7, 5.6 * (i + .5) / 5, z, 1.0, 1.07, 1.1, 0, 0, 0]); A.push([1 + 2.7, 5.6 * (i + .5) / 5, z, 1.0, 1.07, 1.1, 0, 0, 0]); } for (i = 0; i < 7; i++) { var a = PI * (i + .5) / 7; A.push([1 + Math.cos(a) * 2.7, 5.6 + Math.sin(a) * 2.7, z, 1.0, 1.16, 1.1, 0, 0, a]); } } for (k = 0; k < 20; k++) A.push([1, .06, -1.6 - k * 1.3, 3.0, .12, 1.1, 0, 0, 0]); return A; };

  /* ===== 接進每一格 ===== */
  var SP0 = P.step; P.step = function (dt) { var g = this; W.VTW = g.vt; SP0.call(g, dt); g.irUp(Math.min(dt, .05)); var h = g.trp || g.sky ? 1 : 0; if (h !== (g._pdh || 0)) { g._pdh = h; /* 一開始在封面 ➜ 不可以把按鈕打開 */ g.H.pad.style.display = g.H.j.style.display = h ? 'none' : ''; if (h) { g.in.l = g.in.r = g.in.j = 0; g.H.zn.classList.remove('on'); } } };   /* 坐交通工具、在奇幻的地方：不用左右和跳的按鈕 */
  var EN0 = P.enter; P.enter = function (z) { var g = this, r = g.rd; if (!g.lapGo) g.home(); else { g.vk = null; g.sky = null; if (g.vt) { g.vt.G.visible = false; g.vt.light(0); } if (g.tn) g.tn.G.visible = false; } EN0.call(g, z); if (g.dyn) g.dyn.visible = true; if (r && g.lapGo) g.rd = r; };
})();
