/* vs/a3/quiz.js — 🎮 3D 闖關答題：上面和下面合成「一個畫面」（老師 2027-01-01 訊息 197、198：「3D 遊戲「上面和下面合成一個畫面」，先做《極速賽車》預覽：同意。」）
   整個平板 ＝ 一個 3D 世界；題目、選項、主角、手指都在同一個世界裡。這一支只管 3D（主角、對手、賽道、水晶、打中的效果），題目和選項的字是別的程式（g3mid/x25.js）放在上面的。
   用法：A3.Quiz({ host, g:'drive'｜'blade'｜'hoop'｜'snake'｜'siege'｜'gem'｜'light'｜'vault', who 主角代號, band:function(W,H){return {x,y,w,h}} 主角那一塊畫在哪裡, ready:function(Z){} })
   Z.set([{x,y,w,h}…])  選項放在哪裡（螢幕上的點）➜ 3D 世界在同一個地方放光門／水晶／籃框／寶箱
   Z.finger(on,x,y)     手指在哪裡；Z.aim(i) 現在對準第幾個；Z.hold(k) 按住多久（0～1）
   Z.hit(i,cb) 答對｜Z.no(i,cb) 答錯｜Z.pick(i,cb) 選了一個（還沒全部選完）｜Z.fin(cb) 這一關做完，發大招｜Z.clear() 收掉選項｜Z.sleep(1) 先不要畫（答對頁、答錯頁蓋住的時候）
   🔒 只有 opt.quiz 的時候才會用到，原本的 ⚔️ 左右對戰完全不變。作答的時候鏡頭不動、畫面不晃。 */
(function (A3) {
  'use strict';
  var G = A3.P, O = {}, U = E3.U, T = window.THREE, W1 = window.W1, ME = A3.ME, V = U.V, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, lin = U.lin, CS = 0, KIT = {}, COL = ['#35e0ff', '#ffb938', '#d183ff', '#5dffa0', '#ff7fa8', '#8fb4ff', '#ffe36a', '#7dfff0', '#ff9a5a'];
  ['fitC', 'size', 'areaC', 'areaS', 'words', 'lay', 'slots', 'begin', 'hudInit', 'botTick', 'tiles', 'hp', 'pop', 'bind', 'finish', 'cutin', 'hit', 'frame'].forEach(function (n) { O[n] = G[n]; });
  function css() { if (CS) return; CS = 1; var s = document.createElement('style'); s.textContent = '.a3.qz{background:none;pointer-events:none}.a3.qz>.a3y:not(:first-child){display:none!important}.a3.qz .a3o{display:none!important}'; document.head.appendChild(s); }
  function ez(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  /* 用「主角那一塊」的大小算鏡頭，再把畫面往四周延伸到整個平板 */
  function band(g) { var W = g.cFW, H = g.cFH, b = g.opt.quiz.band ? g.opt.quiz.band(W, H) : null; g.bd = b || { x: 0, y: 0, w: W, h: H }; g.bd.y0 = g.bd.y; if (g.qz) g.qz.hq = 0; g.cSH = Math.round(g.bd.y + g.bd.h); }
  function inBand(g, f) { var e = g.e, W = e.W, H = e.H; e.W = g.bd.w; e.H = g.bd.h; try { f(); } finally { e.W = W; e.H = H; } }
  /* 題目的卡片到 z.hy 這一條線 ➜ 主角站低一點，頭不會被卡片擋住（整個畫面往下平移，手指照樣對得上）；hd ＝ 頭髮頂端在主角那一塊的幾成高 */
  function under(g, b, dt) { var z = g.qz, t, d; if (!z || !z.hy || !z.kit || z.kit.hd === undefined) return; t = Math.max(b.y0, Math.min(z.hy + 6 - z.kit.hd * b.h, b.y0 + b.h * .36)); d = t - b.y; if (Math.abs(d) > .3) { b.y += z.hq ? d * Math.min(1, dt * 7) : d; z.re = 1; } z.hq = 1; }
  function cam(g) { var e = g.e; if (e.qzC) return; e.qzC = 1; var c0 = e.camUp; e.camUp = function (dt, k) { c0.call(e, dt, k); var c = e.cam[k || 0], b = g.bd; under(g, b, dt); c.aspect = b.w / b.h; c.setViewOffset(b.w, b.h, -b.x, -b.y, e.W, e.H); c.updateProjectionMatrix(); }; }
  G.fitC = function () { O.fitC.call(this); var g = this; if (!g.opt.quiz) return; css(); g.R.classList.add('qz'); band(g); g.gl.style.height = '100%'; };
  G.size = function () { var g = this; if (!g.opt.quiz) return O.size.call(g); cam(g); g.W = g.e.W; g.H = g.e.H; g.hw = g.W; g.mx = g.W / 2; g.por = false; g.h1 = 0; g.u = Math.min(g.W, g.H * .8) / 100; g.fs = clamp(g.H * .07, 32, 64); g.sf = g.fs * .8; g.zf = g.sf * .7; g.cy0 = 0; g.y1 = g.H; g.s.forEach(function (s) { s.cy0 = 0; }); if (g.qz) g.qz.re = 1; };
  ['areaC', 'areaS', 'words', 'lay', 'slots', 'tiles', 'botTick', 'bind', 'cutin', 'finish', 'hp', 'pop'].forEach(function (n) { G[n] = function () { if (this.opt.quiz) return; return O[n].apply(this, arguments); }; });
  /* 對手不會沒有血、不會 K.O.（這裡沒有輸贏，只有答對、答錯）*/
  G.hit = function () { if (this.opt.quiz) return 1; return O.hit.apply(this, arguments); };
  /* 答對頁、答錯頁蓋住整個畫面的時候不用畫：平板比較涼，聲音和字的動畫比較順 */
  G.frame = function (ts) { var g = this; if (g.qz && g.qz.zz && !g.dead) { g.raf = requestAnimationFrame(g._f); g.last = ts; return; } return O.frame.call(g, ts); };
  G.begin = function () { var g = this; if (!g.opt.quiz) return O.begin.call(g); g.phase = 'play'; g.pt = 0; g.left = g.sec = 1e9; var z = g.qz = new Z(g); z.kit = KIT[g.opt.quiz.g] || {}; if (z.kit.init) z.kit.init(z, g, g.s[0]); if (g.opt.quiz.ready) g.opt.quiz.ready(z); };

  /* ══ 給題目程式用的開關 ══ */
  function Z(g) { this.g = g; this.P = []; this.o = []; this.t = 0; this.st = 0; this.ai = -1; this.hk = 0; this.n = 0; this.zz = 0; this.re = 0; }
  var ZP = Z.prototype;
  /* 螢幕上 px 個點 ＝ 在 z 那個深度是幾公尺 */
  ZP.px = function (x, y, z) { var a = this.g.e.wld(x, y, z, 0), b = this.g.e.wld(x + 20, y, z, 0); return Math.abs(a.x - b.x) / 20; };
  /* 🔒 特效的計時只管自己那一題：答對頁蓋住的時候 3D 停著，慢的平板 3D 的時間也走得慢 ➜ 上一題的「寶箱關起來、水晶收掉、盾牌放下」會晚到，不可以動到下一題的（2027-01-02；以前寶藏密室第 2 題，剛剛打開的那一個寶箱會不見）*/
  function aft(z, g, t, f) { var n = z.gen; g.after(t, function () { if (z.gen === n) f(); }); }
  ZP.set = function (P) { var z = this; z.gen = (z.gen || 0) + 1; z.P = P.slice(); z.st = 1; z.ai = -1; z.hk = 0; z.t0 = z.g.t; z.re = 0; if (z.kit.set) z.kit.set(z, z.g, z.g.s[0]); };
  ZP.head = function (y) { this.hy = y; };
  ZP.move = function (P) { this.P = P.slice(); this.re = 1; };
  ZP.finger = function (on, x, y) { var s = this.g.s[0], t = s.T = s.T || { V: [] }; if (on && !t.on) t.V = []; t.on = on ? 1 : 0; if (x !== undefined) { t.x = x; t.y = y; } if (on) { t.V.push([this.g.t, x, y]); if (t.V.length > 24) t.V.shift(); } };
  ZP.aim = function (i) { this.ai = i; };
  ZP.hold = function (k) { this.hk = k; };
  ZP.hit = function (i, cb) { var z = this; z.st = 2; z.n++; if (z.kit.hit) z.kit.hit(z, z.g, z.g.s[0], i); z.g.after(z.kit.ht || .9, function () { if (cb) cb(); }); };
  ZP.pick = function (i, cb) { var z = this; if (z.kit.pick) z.kit.pick(z, z.g, z.g.s[0], i); if (cb) z.g.after(.3, cb); };
  ZP.no = function (i, cb) { var z = this; z.st = 3; if (z.kit.no) z.kit.no(z, z.g, z.g.s[0], i); z.g.after(z.kit.nt || .8, function () { if (cb) cb(); }); };
  ZP.clear = function () { var z = this; z.st = 0; z.ai = -1; z.hk = 0; z.finger(0); if (z.kit.clear) z.kit.clear(z, z.g, z.g.s[0]); z.P = []; };
  ZP.fin = function (cb) { var z = this, g = z.g, s = g.s[0], f = s.f, d = 0, end = function () { if (d) return; d = 1; f.act = 0; if (cb) cb(); }; z.clear(); if (f.lie) { f.lie = 0; } if (!g.mode.ult || !f.on) { g.after(.2, end); return; } s.done = z.un = (z.un || 0) + 1; f.act = 1; try { g.mode.ult(g, s, f, function () { g.after(.35, end); }); } catch (e) { end(); } g.after(4.2, end, 1); };
  ZP.sleep = function (v) { this.zz = v ? 1 : 0; };
  ZP.at = function (i) { return this.kit.at ? this.kit.at(this, this.g, this.g.s[0], i) : null; };
  ZP.stop = function () { this.g.stop(); };

  /* ══ 每一種玩法：size 一律用主角那一塊算；tick 前後加自己的 ══ */
  function wrapMode(id) { var m = A3.MODES[id]; if (!m || m.qzW) return m; m.qzW = 1; var s0 = m.size, t0 = m.tick;
    m.size = function (g) { if (!g.opt.quiz) return s0 && s0.apply(this, arguments); var t = this, W = g.hw, H = g.H; g.hw = g.bd.w; g.H = g.bd.h; inBand(g, function () { if (s0) s0.call(t, g); }); g.hw = W; g.H = H; };
    m.tick = function (g, dt, w, e) { var z = g.qz; if (!g.opt.quiz || !z) return t0.apply(this, arguments); z.t += dt; g.s.forEach(function (q) { q.idle = 0; }); if (z.re && z.P.length) { z.re = 0; if (z.kit.re) z.kit.re(z, g, g.s[0]); } if (z.kit.pre) z.kit.pre(z, g, g.s[0], dt); t0.call(this, g, dt, w, e); g.rdy = 0; /* 停車只有這一格有用（acts.js 看到會以為在起跑線）*/ if (z.kit.up) z.kit.up(z, g, g.s[0], dt); };
    return m; }

  /* ── 會飄的水晶（刀、光、連字都用）：o ＝ {m 水晶, p 位置, h 多高, k 出現, hi 亮, off 消失} ── */
  function cz(g, d) { return g.F[0].h.z + (d || 0); }
  function crysSet(z, g, d, kind) { crysOff(z, g, 1); z.cd = d; z.o = z.P.map(function (P, i) { var c = COL[(P.c === undefined ? i : P.c) % COL.length], m = ME.crys(g, kind || 'shard', c), b; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); b = m.geometry.boundingBox; m.frustumCulled = false; var o = { m: m, c: c, u: Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z), lz: b.max.z - b.min.z > b.max.y - b.min.y, k: 0, hi: 0, r: rnd(0, 6), i: i, t: -i * .07 }; crysAt(z, g, o); m.scale.setScalar(.001); return o; }); }
  function crysAt(z, g, o) { var P = z.P[o.i], d = cz(g, z.cd); if (!P) return; o.p = g.e.wld(P.x, P.y, d, 0); o.s = P.h * z.px(P.x, P.y, d) / o.u; }
  function crysUp(z, g, dt) { z.o.forEach(function (o) { var m = o.m, on = z.ai === o.i && z.st === 1; o.t += dt; if (o.gone) { o.k -= dt * (o.gone === 2 ? 9 : 4); if (o.k <= 0) m.visible = false; } else o.k = Math.min(1, Math.max(0, o.t / .28)); o.hi += ((on ? 1 : z.hot === o.i ? 1.3 : 0) - o.hi) * Math.min(1, dt * 14); var k = ez(clamp(o.k, 0, 1)), sh = o.sh > 0 ? Math.sin(g.t * 60) * .05 * (o.sh = Math.max(0, o.sh - dt * 2)) : 0; m.position.copy(o.p); m.position.x += sh; m.position.y += Math.sin(g.t * 1.5 + o.r) * .022; m.rotation.set(o.lz ? Math.PI / 2 : 0, o.lz ? 0 : g.t * .5 + o.r, o.lz ? g.t * .5 + o.r : 0); m.scale.setScalar(Math.max(.001, o.s * k * (1 + .12 * o.hi))); m.material.uniforms.uA.value = .62 + .8 * o.hi; if (on && Math.random() < .35) g.e.p(o.p.x + rnd(-.16, .16), o.p.y + rnd(-.2, .2), o.p.z, 0, rnd(.1, .5), 0, .45, .07, lin(o.c).multiplyScalar(1.3), 3, 0, 1); }); }
  function crysOff(z, g, now) { (z.o || []).forEach(function (o) { if (now) { if (o.m) ME.kill(g, o.m); } else if (!o.gone) o.gone = 1; }); if (now) z.o = []; }
  function burst(g, p, c, k) { ME.shatter(g, p, c, Math.round(18 * k), 2.6 * k); ME.spark(g, p, c, .9 * k); g.e.ring({ x: p.x, y: p.y, z: p.z }, .8 * k, { c: c, m: .32 }); }
  function foeHit(g, k) { var f = g.F[0], o = f.fo; if (!o || !o.on) return; ME.spark(g, o.at(0, 1.2, .1), f.fx, k); o.hurt(k); }

  /* ① 🏎 極速賽車：按住 ＝ 往前開，手指左右 ＝ 換車道，開過去的光門 ＝ 選的答案；放開 ＝ 停下來慢慢想 */
  var GZ = -22;
  KIT.drive = { ht: .75, nt: .8,
    init: function (z, g, s) { z.lx = 1; z.gz = GZ; z.vz = 0; s.ln = g.mode.lanes(g, s); s.pow = 0; },
    set: function (z, g, s) { z.gz = GZ; z.in = 0; z.pass = 0; s.ln = g.mode.lanes(g, s); s.gt.forEach(function (q, i) { q.st = i < z.P.length ? 9 : 0; q.q = null; q.a = 0; q.k = 0; }); z.x0 = g.e.CV[0] ? g.e.CV[0].p.x : 0; this.re(z, g, s); },
    re: function (z, g, s) { z.P.forEach(function (P, i) { var q = s.gt[i], k = z.px(P.x, g.H * .45, GZ); q.fx = g.e.wld(P.x, g.H * .45, GZ, 0).x; q.fw = P.w * k; q.fh = P.h * k; }); },
    pre: function (z, g, s, dt) { g.s[1].dist = -1e6; var m = g.mode, tx = z.tx === undefined ? z.lx : z.tx, x0 = z.lx, go = z.st === 1 && z.hk > 0, i; z.lx += (tx - z.lx) * Math.min(1, dt * (go ? 11 : 6)); z.vx = lerp(z.vx || 0, (z.lx - x0) / Math.max(dt, .004), Math.min(1, dt * 12)); m.drive(g, s, clamp(z.lx, 0, 2), 0, 0, z.vx);
      g.rdy = z.st === 1 && !go && z.in > .6 ? 1 : 0; if (!z.st && !g.F[0].act) s.bo *= .96; z.in = Math.min(1.2, (z.in || 0) + dt);
      if (z.st === 1) { if (go && !z.pass) z.gz += s.sp * dt * .92; var e = ez(clamp(z.in / .6, 0, 1)), p = clamp(1 - z.gz / GZ, 0, 1), q = Math.pow(p, .8); for (i = 0; i < z.P.length; i++) { var G = s.gt[i]; G.st = 9; G.a = Math.min(1, e * 1.2); G.x = lerp(G.fx, z.x0 + s.ln[i], q); G.w = lerp(G.fw, 1.9, q); G.y = lerp(G.fh, 2.5, q); G.z = lerp(-95, z.gz, e); } if (z.gz > -.6 && !z.pass) { z.pass = 1; if (z.on) z.on(clamp(Math.round(z.lx), 0, z.P.length - 1)); } } },
    up: function (z, g, s) { if (z.st !== 1) return; var n = clamp(Math.round(z.lx), 0, z.P.length - 1); z.ai = n; for (var i = 0; i < z.P.length; i++) { var q = s.gt[i], on = i === n && z.in > .6; q.m.uniforms.uA.value = q.a * (on ? 1.5 : .62); q.p.visible = on; q.pm.uniforms.uE.value.set(z.x0 + s.px, q.x, -3.4, q.z); q.pm.uniforms.uL.value = Math.max(2, Math.abs(q.z) * .42); q.pm.uniforms.uA.value = on ? .9 : 0; } },
    at: function (z, g, s, i) { var q = s.gt[i]; if (!q || z.st !== 1 || !q.y) return null; var a = g.e.scr(V(q.o.position.x, q.o.position.y + q.y * .55, q.z), 0), b = g.e.scr(V(q.o.position.x, q.o.position.y + q.y, q.z), 0), c = g.e.scr(V(q.o.position.x, q.o.position.y, q.z), 0); return { x: a.x, y: a.y, h: Math.abs(c.y - b.y), on: z.ai === i, a: q.a }; },
    hit: function (z, g, s, i) { var m = g.mode, q = s.gt[i]; q.st = 2; q.t = 0; s.gt.forEach(function (o) { if (o !== q && o.st === 9) o.st = 3; }); aft(z, g, .10, function () { s.cmb = Math.min(3, z.n); m.pass(g, s, q, 1); s.bo = Math.min(95, s.bo + 46); ME.spark(g, V(q.x, 1.3, -1), g.F[0].fx, 1); }); },
    no: function (z, g, s, i) { var q = s.gt[i < 0 ? 0 : i]; if (i >= 0) { q.k = 1; q.st = 3; g.e.sparks(V(z.x0 + s.px, .8, -1.8), 18, 6, '#ffb0ba', .13, { x: 0, y: .3, z: .9 }); g.anim('wb0', .42, function (t) { s.wb = Math.sin(t * Math.PI * 4) * .30 * (1 - t); }, function () { s.wb = 0; }); } aft(z, g, .2, function () { s.gt.forEach(function (o) { if (o.st === 9) o.st = 3; }); }); },
    clear: function (z, g, s) { s.gt.forEach(function (q) { if (q.st === 9) q.st = 3; }); z.tx = 1; } };

  /* ② ⚔️ 劍氣對決：手指劃過去，劈開不一樣的那一顆水晶 */
  KIT.blade = { ht: 1, nt: .85,
    set: function (z, g) { crysSet(z, g, .35); }, re: function (z, g) { z.o.forEach(function (o) { crysAt(z, g, o); }); }, up: function (z, g, s, dt) { crysUp(z, g, dt); },
    hit: function (z, g, s, i) { var o = z.o[i]; s.cmb = Math.min(3, z.n); g.mode.hit1(g, s, { t: '' }); burst(g, o.p, o.c, 1.1); o.gone = 2; aft(z, g, .25, function () { crysOff(z, g); }); },
    no: function (z, g, s, i) { var o = z.o[i], f = g.F[0]; if (o) { o.sh = 1; g.mode.hit1(g, s, { t: '' }); aft(z, g, .12, function () { ME.block(g, f.fo); }); } aft(z, g, .45, function () { crysOff(z, g); }); },
    clear: function (z, g) { crysOff(z, g); } };

  /* ③ 🏀 空中灌籃：手指往上推，球飛進圖片下面的籃框 */
  KIT.hoop = { ht: 1.05, nt: .95, hd: .40,
    init: function (z, g) { var f = g.F[0]; z.d = f.h.z - 3.05; f.hp.forEach(function (h, i) { var p0 = h.p; h.p = function () { var q = z.P[i]; if (!q) return p0.call(h).add(V(0, 9, 0)); var v = g.e.wld(q.x, q.y, z.d, 0); v.y += Math.sin(g.t * 1.6 + i) * .015; return v; }; }); },
    pre: function (z, g, s) { var A = s.A = s.A || { st: 0 }, t = s.T; if (z.st === 1 && !z.fly) A.st = t && t.on ? 1 : 0; },
    up: function (z, g) { var f = g.F[0]; f.hp.forEach(function (h, i) { h.G.visible = !!z.P[i] && z.st > 0 && !f.act; if (z.ai === i && z.st === 1) h.k = Math.max(h.k, .8 + .3 * Math.sin(g.t * 8)); }); },
    thr: function (z, g, s, i, d) { z.fly = 1; s.A.F = { q: { ln: i }, d: d }; s.A.st = 2; aft(z, g, d + .1, function () { z.fly = 0; s.A.st = 0; }); },
    hit: function (z, g, s, i) { this.thr(z, g, s, i, .36); aft(z, g, .45, function () { s.cmb = Math.min(3, z.n); g.mode.hit1(g, s, { ln: i, t: '' }); }); },
    no: function (z, g, s, i) { if (i < 0) return; this.thr(z, g, s, i, .36); aft(z, g, .45, function () { g.mode.miss(g, s, { ln: i }); }); },
    clear: function (z, g, s) { z.fly = 0; if (s.A) s.A.st = 0; } };

  /* ④ 🐉 神龍：龍跟著手指飛，飛進去 ＝ 吃掉那一張圖 */
  KIT.snake = { ht: 1.1, nt: .9, hd: .36,
    pre: function (z, g, s) { var t = s.T, f = g.F[0], m, p; if (!t || !t.on || !f.on || f.act) { z.ox = z.oy = 0; return; } m = g.e.scr(f.dr.mouth(), 0); z.ox = clamp((z.ox || 0) + (t.x - m.x) * .22, -g.W, g.W); z.oy = clamp((z.oy || 0) + (t.y - m.y) * .22, -g.H, g.H); },
    pick: function (z, g, s, i) { var d = g.F[0].dr, p = d.mouth(); d.mo = 1; g.anim('mo0', .3, function () { d.mo = 1; }); ME.spark(g, p, g.F[0].fx, .9); g.e.ring({ x: p.x, y: p.y, z: p.z }, .8, { c: g.F[0].fx, m: .3 }); },
    hit: function (z, g, s) { s.cmb = 3; g.mode.hit1(g, s, { t: '' }); aft(z, g, .3, function () { foeHit(g, 1.2); }); },
    no: function (z, g, s) { g.F[0].sk = 1; } };

  /* ⑤ 🏹 彈弓攻城：往後拉、放開，光箭射中那一面盾 */
  KIT.siege = { ht: 1.05, nt: .95, hd: .29,
    init: function (z, g) { var t = g.F[0].tw_, top0 = t.top; z.d = g.F[0].h.z - 4.2; t.top = function () { var q = z.tg; return q ? g.e.wld(q.x, q.y, z.d, 0) : top0.call(t); }; },
    pre: function (z, g, s) { var A = s.A = s.A || { st: 0 }; if (z.st === 1) { A.st = z.pl ? 1 : 0; A.r = z.pl || [0, 0]; } },
    sh: function (z, g, s, i) { z.tg = z.P[i]; s.A.st = 2; aft(z, g, .4, function () { s.A.st = 0; }); },
    hit: function (z, g, s, i) { this.sh(z, g, s, i); var T = z.tg; /* 記住是哪一面盾：慢的平板，下一題射得快，上一題的「收起來」會晚到 */ aft(z, g, .32, function () { s.cmb = Math.min(3, z.n); g.mode.hit1(g, s, { t: '' }); if (T) burst(g, g.e.wld(T.x, T.y, z.d, 0), g.F[0].fx, 1.2); foeHit(g, 1); }); aft(z, g, .9, function () { if (z.tg === T) z.tg = null; }); },
    no: function (z, g, s, i) { if (i < 0) return; this.sh(z, g, s, i); var T = z.tg; aft(z, g, .32, function () { if (T) g.e.sparks(g.e.wld(T.x, T.y, z.d, 0), 18, 5, '#ffb0ba', .12, { x: 0, y: .4, z: .9 }); }); aft(z, g, .8, function () { if (z.tg === T) z.tg = null; }); },
    clear: function (z, g, s) { z.pl = null; if (s.A) s.A.st = 0; } };

  /* ⑥ 💎 水晶連字：手指照順序碰字母水晶，碰對一個 ➜ 一顆光飛出去 */
  KIT.gem = { ht: 1.05, nt: .85, hd: .31,
    init: function (z, g) { var f = g.F[0]; z.d = f.h.z + .25; f.ho.o.visible = false; f.ho.at = function (x, y) { return g.e.wld(x, y, z.d, 0); }; f.ho.pt = function (x, y) { return [clamp(x / g.W, 0, 1), clamp(y / g.H, 0, 1)]; }; },
    set: function (z, g) { crysSet(z, g, .25); }, re: function (z, g) { z.o.forEach(function (o) { crysAt(z, g, o); }); }, up: function (z, g, s, dt) { g.F[0].ho.o.visible = false; crysUp(z, g, dt); },
    pick: function (z, g, s, i) { var o = z.o[i], P = z.P[i]; if (!o) return; s.cmb = 1; g.mode.hit1(g, s, { t: '', x: P.x, yy: P.y }); ME.spark(g, o.p, o.c, .7); g.e.ring({ x: o.p.x, y: o.p.y, z: o.p.z }, .45, { c: o.c, m: .28 }); o.gone = 2; },
    hit: function (z, g, s) { s.cmb = 3; z.o.forEach(function (o) { if (!o.gone) o.gone = 1; }); var i, n = Math.min(5, z.P.length); for (i = 0; i < n; i++) (function (i) { aft(z, g, i * .08, function () { var P = z.P[i]; if (P) g.mode.hit1(g, s, { t: '', x: P.x, yy: P.y }); }); })(i); aft(z, g, .5, function () { foeHit(g, 1.5); }); },
    no: function (z, g, s, i) { if (z.o[i]) z.o[i].sh = 1; aft(z, g, .45, function () { crysOff(z, g); }); },
    clear: function (z, g) { crysOff(z, g); } };

  /* ⑦ 🔆 神殿光束：手指轉金色的光輪，光對準水晶，放開 ＝ 發射 */
  KIT.light = { ht: 1.05, nt: .9, hd: .41,
    init: function (z, g) { var f = g.F[0]; f.cy.forEach(function (m) { m.visible = false; }); z.b = [0, 1].map(function () { var b = new ME.Beam(g, f.fx); return b; }); z.bA = 0; },
    set: function (z, g) { crysSet(z, g, -1.2); }, re: function (z, g) { z.o.forEach(function (o) { crysAt(z, g, o); }); },
    pre: function (z, g, s) { var A = s.A = s.A || { a: 0 }; A.q = null; A.a = z.wa || 0; },
    up: function (z, g, s, dt) { var f = g.F[0], p = f.at(-.02, 1.36, .56), o = z.st === 1 && z.ai >= 0 ? z.o[z.ai] : null; f.cy.forEach(function (m) { m.visible = false; }); crysUp(z, g, dt); z.bA += ((o && z.hk ? 1 : 0) - z.bA) * Math.min(1, dt * 16); if (!z.zap) { if (o) z.b[0].set(p, o.m.position, .05, z.bA); else z.b[0].set(p, p, 0, 0); } },
    zip: function (z, g, i, ok) { var f = g.F[0], p = f.at(-.02, 1.36, .56), o = z.o[i], b0 = z.b[0], b1 = z.b[1], q = f.fo.at(0, 1.2, .1), N = V(); z.zap = 1; g.anim('zp', .42, function (t) { var w = t < .2 ? t / .2 : 1 - (t - .2) / .8; b0.set(p, o.p, .09 * w, w); if (ok) b1.set(o.p, q, .12 * w, w); }, function () { z.zap = 0; b0.set(N, N, 0, 0); b1.set(N, N, 0, 0); }); },
    hit: function (z, g, s, i) { var o = z.o[i]; this.zip(z, g, i, 1); aft(z, g, .10, function () { burst(g, o.p, o.c, 1.1); o.gone = 2; foeHit(g, 1.3); }); aft(z, g, .35, function () { crysOff(z, g); }); },
    no: function (z, g, s, i) { var o = z.o[i]; if (o) { this.zip(z, g, i, 0); o.sh = 1; g.e.sparks(o.p, 14, 4, '#ffb0ba', .11, { x: 0, y: .4, z: .9 }); } aft(z, g, .5, function () { crysOff(z, g); }); },
    clear: function (z, g) { crysOff(z, g); } };

  /* ⑧ 🗝 寶藏密室：按住不放，光圈轉滿 ➜ 寶箱打開 */
  var COIN = null;
  function coins(g, p, n) { if (!W1.prop) return; W1.prop('coin', function (c) { COIN = c; }); if (!COIN) return; for (var i = 0; i < n; i++) (function (i) { var m = W1.propMesh(g.e, COIN, W1.PK.gold, { em: 1.3 }), a = rnd(0, 6.28), v = rnd(.5, 1.5), u = rnd(2.4, 4.2), S = rnd(.20, .30), x = Math.cos(a) * v, y = Math.abs(Math.sin(a)) * v * .5 + .4; m.scale.setScalar(.001); g.e.S.add(m); g.after(i * .03, function () { g.anim(0, 1.05, function (t) { var k = t * 1.05; m.position.set(p.x + x * k, p.y + u * k - 5.4 * k * k, p.z + y * k); m.rotation.set(k * 9 + i, k * 7, 0); m.scale.setScalar(S * Math.min(1, t * 8) * (t > .85 ? (1 - t) / .15 + .001 : 1)); }, function () { g.e.S.remove(m); }); }); })(i); }
  KIT.vault = { ht: 1.25, nt: .95, hd: .31,
    init: function (z, g) { z.cs = []; if (W1.prop) W1.prop('coin', function (c) { COIN = c; }); },
    set: function (z, g) { z.d = g.F[0].h.z + .2; z.P.forEach(function (P, i) { var q = z.cs[i]; if (!q) { q = z.cs[i] = new W1.Chest(g, 1); g.e.S.add(q.G); } q.k0 = 0; q.op = 0; q.to = 0; q.out = 0; q.sh = 0; q.t = -i * .09; }); this.re(z, g); },
    re: function (z, g) { z.P.forEach(function (P, i) { var q = z.cs[i]; q.p = g.e.wld(P.x, P.y + P.h * .5, z.d, 0); var u = z.px(P.x, P.y, z.d); q.s = Math.min(P.h * u / 1.05, P.w * u / 1.5); }); },
    up: function (z, g, s, dt) { z.cs.forEach(function (q, i) { q.t += dt; var on = z.ai === i && z.st === 1, hk = on ? z.hk : 0, k; if (!q.p) return; if (q.out) q.k0 = Math.max(0, q.k0 - dt * 5); else q.k0 = clamp(q.t / .3, 0, 1); k = ez(q.k0); q.op += ((q.to || hk * .18) - q.op) * Math.min(1, dt * (q.to ? 13 : 9)); if (q.m) q.open(q.op); q.sh = Math.max(0, q.sh - dt * 2); var sh = (hk > .05 ? .012 + hk * .02 : 0) + q.sh * .05; q.G.visible = q.k0 > .01 && (z.st > 0 || q.out); q.G.position.set(q.p.x + Math.sin(g.t * 55 + i) * sh, q.p.y + (1 - k) * .7, q.p.z); q.G.rotation.y = (i - (z.P.length - 1) / 2) * -.22; q.G.scale.setScalar(Math.max(.001, q.s * (.3 + .7 * k) * (on ? 1.06 : 1))); if (hk > .1 && Math.random() < hk) g.e.p(q.p.x + rnd(-.3, .3), q.p.y + rnd(.3, .6) * q.s, q.p.z + .2, 0, rnd(.6, 1.6), 0, .5, .09, lin('#ffe27a').multiplyScalar(1.4), 3, 0, 1); }); },
    hit: function (z, g, s, i) { var q = z.cs[i], p = V(q.p.x, q.p.y + .45 * q.s, q.p.z); q.to = 1; aft(z, g, .12, function () { coins(g, p, 16); ME.spark(g, p, '#ffd75a', 1.3); g.e.ring({ x: p.x, y: p.y, z: p.z }, 1.1, { c: '#ffe27a', m: .4 }); g.mode.hit1(g, s, { t: '' }); }); z.cs.forEach(function (o, j) { if (j !== i) aft(z, g, .3, function () { o.out = 1; }); }); aft(z, g, 1.15, function () { q.out = 1; }); },
    no: function (z, g, s, i) { var q = z.cs[i]; if (q) { q.to = .32; q.sh = 1; g.e.smoke(V(q.p.x, q.p.y + .4 * q.s, q.p.z + .2), 5, 1.2, '#8a86a8', .5, .7); aft(z, g, .35, function () { q.to = .001; }); } aft(z, g, .6, function () { z.cs.forEach(function (o) { o.out = 1; }); }); },
    clear: function (z) { z.cs.forEach(function (o) { o.out = 1; }); } };

  function mk(id, from, o) { var b = A3.MODES[from], m = {}, k; if (A3.MODES[id] || !b) return; for (k in b) if (k !== 'qzW') m[k] = b[k]; for (k in o) m[k] = o[k]; m.id = id; A3.MODES[id] = m; }
  A3.Quiz = function (o) {
    /* 寶藏密室：主角和對手用劍氣對決的，換一個地方（草原），手指不會揮劍 */
    mk('me_vault_1', 'me_blade_1', { place: 'mead', stage: function (g, e) { ME.stage(g, e, 'mead'); }, tick2: function (g) { g.F.forEach(function (f) { f.h.swF = f.act ? 2 : 1; if (!f.act) f.R.tw = 0; }); g.dkT = g.F.some(function (f) { return f.act; }) ? .3 : 0; } });
    var id = 'me_' + o.g + '_1', m = wrapMode(id); if (!m) return null; var say = [{ w: ['A'], g: [''], z: '' }];
    /* 神龍：龍的嘴巴要真的飛到手指那裡 ➜ 手指的位置加上「還差多遠」 */
    if (o.g === 'snake' && !ME.fg0) { ME.fg0 = ME.finger; ME.finger = function (g, s) { var z = g.qz, t = s.T; if (!z || !g.opt.quiz || g.opt.quiz.g !== 'snake') return ME.fg0(g, s); if (!t || !t.on) return null; return [clamp(z.ox / (g.W * .22), -2.6, 2.6), clamp(-z.oy / (g.H * .26), -2.4, 2.4)]; }; }
    return A3.play({ host: o.host, mode: id, quiz: o, calm: 1, tut: 0, intro: 0, sec: 1e9, q: o.q, dpr: o.dpr, sides: [{ name: '', who: o.who || 'b24', say: say, pow: o.pow === undefined ? 1 : o.pow }, { name: '', who: o.foe || (o.who === 'b25' ? 'b24' : 'b25'), say: say, pow: 1 }] }); };
  A3.Quiz.KIT = KIT; A3.Quiz.COL = COL;
})(A3);
