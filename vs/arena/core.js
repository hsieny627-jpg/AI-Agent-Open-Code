/* vs/arena/core.js — ⚔️ 左右對戰「即時對戰」引擎（第一百四十五次）
   兩個人一台平板：左半手指控左邊、右半手指控右邊（多點觸控）；沒有聲音；iOS 14 Safari 看得懂的寫法（不用 ?. ??）。
   每一種玩法一個檔（m_*.js）用 ARENA.def(代號, 物件) 登記。規格 ＝ vs/CLAUDE.md 最上面「第一百四十五次」。
   英文融進玩法：剛剛那幾題的句子拆成字，要「照句子的順序」拿到字 ＝ 出招；湊完一句 ＝ 大招。
   🔒 拿錯順序只是拿不起來，畫面上永遠不會出現錯的英文句子。 */
var ARENA = (function () {
  'use strict';
  var TAU = Math.PI * 2, MODES = {}, ORD = [], IMG = {}, BASE = '', SPR = {}, FONT = 'Andika,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
  function def(id, o) { o.id = id; MODES[id] = o; ORD.push(id); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function dist(a, b, c, d) { var x = a - c, y = b - d; return Math.sqrt(x * x + y * y); }
  function eo(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function back(t) { t = clamp(t, 0, 1); var c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function img(n) { if (!IMG[n]) { var i = new Image(); i.src = BASE + n + '.webp'; IMG[n] = i; } return IMG[n]; }
  function cv(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function rgba(h, a) { return 'rgba(' + parseInt(h.substr(1, 2), 16) + ',' + parseInt(h.substr(3, 2), 16) + ',' + parseInt(h.substr(5, 2), 16) + ',' + a + ')'; }
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  /* 光暈：先畫好一張，之後只是貼圖（快）*/
  function glowSp(col) { var k = 'g' + col; if (!SPR[k]) { var c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, rgba(col, 1)); g.addColorStop(.25, rgba(col, .55)); g.addColorStop(.6, rgba(col, .14)); g.addColorStop(1, rgba(col, 0)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); SPR[k] = c; } return SPR[k]; }
  function spr(key, w, h, dpr, fn) { key = key + '|' + dpr; if (!SPR[key]) { var c = cv(w * dpr, h * dpr), x = c.getContext('2d'); x.scale(dpr, dpr); fn(x, w, h); c.lw = w; c.lh = h; SPR[key] = c; } return SPR[key]; }

  function Game(opt) {
    var g = this; g.opt = opt; g.id = opt.mode; g.mode = MODES[opt.mode]; g.host = opt.host; g.sec = opt.sec || 15; g.dead = false; g.stat = { minfs: 99, out: 0, n: 0, sum: 0, worst: 0 };
    g.cv = document.createElement('canvas'); g.cv.className = 'arcv'; g.cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none;-webkit-user-select:none;user-select:none'; g.host.appendChild(g.cv); g.c = g.cv.getContext('2d');
    g.dprMax = Math.min(window.devicePixelRatio || 1, 1.5); g.q = 1;
    g.s = [0, 1].map(function (k) { var o = opt.sides[k] || {}, say = (o.say && o.say.length ? o.say : [{ w: ['I', 'am', 'happy.'], g: ['我', '很', '開心。'], z: '我 很 開心。' }]);
      return { k: k, d: k ? -1 : 1, name: o.name || (k ? '右邊' : '左邊'), hero: o.hero || (k ? 'b20' : 'b11'), pet: o.pet || (k ? 'p21' : 'p18'), col: k ? '#ff7a1a' : '#1fd2ff', col2: k ? '#ffd23c' : '#8effff', pow: Math.floor(clamp(o.pow || 0, 0, 3)), bot: o.bot || 0, say: say, si: 0, wi: 0, idle: 0, done: 0, hp: 100, ko: 0, score: 0, hurt: 0, popw: 0, hpS: 100, wt: 0, inp: { on: 0, id: null, x: 0, y: 0, px: 0, py: 0, sx: 0, sy: 0 } }; });
    g.phase = 'intro'; g.pt = 0; g.t = 0; g.left = g.sec; g.P = []; g.RG = []; g.TX = []; g.BO = []; g.sh = 0; g.fl = 0; g.flc = '#ffffff'; g.slowT = 0; g.slowF = 1; g.cut = []; g.ready = false;
    img(g.s[0].hero); img(g.s[1].hero); img(g.s[0].pet); img(g.s[1].pet); (g.mode.imgs || []).forEach(img);
    g._rs = function () { g.size(true); }; window.addEventListener('resize', g._rs);
    g.size(false); g.bind(); g.mode.init(g); g.s.forEach(function (s) { if (g.mode.words) g.mode.words(g, s); });
    g.last = 0; g._f = function (ts) { g.frame(ts); }; g.raf = requestAnimationFrame(g._f);
  }
  var G = Game.prototype;
  G.size = function (re) { var g = this, r = g.host.getBoundingClientRect(); g.W = Math.max(320, Math.round(r.width)); g.H = Math.max(320, Math.round(r.height)); g.dpr = Math.max(1, g.dprMax * g.q); if (g.q < 1) g.dpr = Math.max(.75, g.dprMax * g.q);
    g.cv.width = Math.round(g.W * g.dpr); g.cv.height = Math.round(g.H * g.dpr); g.hw = g.W / 2; g.u = Math.min(g.hw, g.H * .8) / 100; g.fs = clamp(Math.min(g.hw * .062, g.H * .045), 25, 46);
    g.hud1 = clamp(g.H * .075, 54, 84); g.hud2 = g.fs * 2.35 + 8; g.y0 = g.hud1 + g.hud2 + 14; g.bgc = null; for (var k in SPR) if (k.charAt(0) !== 'g') delete SPR[k];
    if (re) { g.mode.init(g); g.s.forEach(function (s) { if (g.mode.words) g.mode.words(g, s); }); } };
  G.bind = function () { var g = this, map = {}; function pos(e) { var r = g.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    g._d = function (e) { if (g.phase !== 'play' && g.phase !== 'intro') return; e.preventDefault(); var p = pos(e), k = p[0] < g.hw ? 0 : 1, s = g.s[k], i = s.inp; if (s.bot || i.on) return; map[e.pointerId] = k; i.on = 1; i.id = e.pointerId; i.x = i.px = i.sx = p[0]; i.y = i.py = i.sy = p[1]; i.t = g.t; try { g.cv.setPointerCapture(e.pointerId); } catch (x) { } if (g.phase === 'play' && g.mode.down) g.mode.down(g, s, i); };
    g._m = function (e) { var k = map[e.pointerId]; if (k === undefined) return; e.preventDefault(); var p = pos(e), s = g.s[k], i = s.inp; i.px = i.x; i.py = i.y; i.x = p[0]; i.y = p[1]; if (g.phase === 'play' && g.mode.move) g.mode.move(g, s, i); };
    g._u = function (e) { var k = map[e.pointerId]; if (k === undefined) return; delete map[e.pointerId]; var s = g.s[k], i = s.inp; i.on = 0; if (g.phase === 'play' && g.mode.up) g.mode.up(g, s, i); };
    g.cv.addEventListener('pointerdown', g._d); g.cv.addEventListener('pointermove', g._m); g.cv.addEventListener('pointerup', g._u); g.cv.addEventListener('pointercancel', g._u);
    g._ts = function (e) { e.preventDefault(); }; g.cv.addEventListener('touchstart', g._ts, { passive: false }); g.cv.addEventListener('touchmove', g._ts, { passive: false }); };
  G.stop = function () { this.dead = true; cancelAnimationFrame(this.raf); window.removeEventListener('resize', this._rs); if (this.cv.parentNode) this.cv.parentNode.removeChild(this.cv); };

  /* ===== 字 ===== */
  G.sen = function (s) { return s.say[s.si % s.say.length]; };
  G.need = function (s) { return this.sen(s).w[s.wi]; };
  /* 拿到第 i 個字：對的順序 ＝ 1（湊完一句 ＝ 2）；不對 ＝ 0（只是拿不起來）*/
  G.take = function (s, i, x, y) { var g = this, S = g.sen(s); if (g.phase !== 'play') return 0; if (i !== s.wi && !(i >= 0 && S.w[i] === S.w[s.wi])) { if (g.t - (s.nt || -9) > .5) { s.nt = g.t; g.ring(x, y, '#ffffff', g.u * 9, .3); } s.miss = (s.miss || 0) + 1; return 0; }
    s.wi++; s.idle = 0; s.popw = 1; s.got = (s.got || 0) + 1; g.burst(x, y, '#ffd84a', 16, 260); g.ring(x, y, '#ffd84a', g.u * 16, .4); g.fly(s, x, y, S.w[s.wi - 1], s.wi - 1);
    if (s.wi >= S.w.length) { s.done++; s.full = S; s.ultT = g.t; g.cut.push({ k: s.k, S: S, t: 0 }); g.slow(.55, .12); g.flash(s.col, .5); return 2; } return 1; };
  G.nextSen = function (s) { s.si++; s.wi = 0; s.idle = 0; if (this.mode.words) this.mode.words(this, s); };
  G.fly = function (s, x, y, w, i) { this.FL = this.FL || []; this.FL.push({ s: s, x: x, y: y, w: w, i: i, t: 0 }); };
  G.hint = function (s) { return s.idle > 3; };
  /* 迷惑字：同一回別句的字（一樣的字不放）*/
  G.decoy = function (s, n) { var S = this.sen(s), out = [], all = []; s.say.forEach(function (o) { o.w.forEach(function (w) { if (S.w.indexOf(w) < 0 && all.indexOf(w) < 0) all.push(w); }); }); all = shuf(all); while (out.length < n && all.length) out.push(all.pop()); return out; };

  /* ===== 特效 ===== */
  G.burst = function (x, y, col, n, v, gr) { var g = this; n = Math.round(n * (g.q < 1 ? .5 : 1)); for (var i = 0; i < n && g.P.length < 420; i++) { var a = Math.random() * TAU, q = v * (.25 + Math.random() * .9); g.P.push({ x: x, y: y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, l: 0, m: rnd(.25, .8), r: rnd(3, 9) * g.u / 4.2, c: col, g: gr || 0 }); } };
  G.puff = function (x, y, vx, vy, col, r, m) { if (this.P.length < 420) this.P.push({ x: x, y: y, vx: vx, vy: vy, l: 0, m: m || .4, r: r, c: col, g: 0 }); };
  G.ring = function (x, y, col, r, m) { this.RG.push({ x: x, y: y, c: col, r: r, l: 0, m: m || .45 }); };
  G.text = function (t, x, y, col, fs, m) { this.TX.push({ t: t, x: x, y: y, c: col, f: fs, l: 0, m: m || .8 }); };
  G.bolt = function (x1, y1, x2, y2, col, m) { this.BO.push({ a: x1, b: y1, c: x2, d: y2, k: col, l: 0, m: m || .25 }); };
  G.shake = function (v) { this.sh = Math.max(this.sh, v); };
  G.flash = function (c, a) { this.flc = c; this.fl = Math.max(this.fl, a); };
  G.slow = function (t, f) { this.slowT = t; this.slowF = f; };
  G.boom = function (x, y, col, p) { var g = this; g.burst(x, y, col, 14 + 16 * p, 220 + 220 * p); g.burst(x, y, '#ffffff', 6 + 5 * p, 160 + 120 * p); g.ring(x, y, col, g.u * (14 + 18 * p), .5); g.ring(x, y, '#ffffff', g.u * (8 + 10 * p), .3); g.shake(5 + 9 * p); };
  /* 打到對方：t ＝ 被打的那一邊 */
  G.hit = function (t, d, x, y, col) { var g = this, o = g.s[1 - t.k]; if (g.phase !== 'play' || t.koT > 0) return; d *= 1 + .12 * o.pow; if (t.shield > 0) { t.shield--; g.ring(x, y, t.col2, g.u * 26, .5); g.text('擋住！', x, y, '#ffffff', g.fs * 1.1); return; }
    t.hp -= d; t.hurt = 1; g.boom(x, y, col || o.col, clamp(d / 22, .15, 1.2)); g.text('−' + Math.max(1, Math.round(d)), x + rnd(-20, 20), y - g.u * 6, '#ffffff', g.fs * (1 + clamp(d / 22, 0, 1)));
    if (t.hp <= 0) { t.hp = 0; t.koT = 1.15; o.ko++; g.slow(.7, .2); g.flash('#ffffff', .85); g.shake(26); g.text('K.O.', t.k ? g.hw * 1.5 : g.hw * .5, g.y0 + (g.H - g.y0) * .35, '#ffd23c', g.fs * 3.2, 1.3); if (g.mode.ko) g.mode.ko(g, t); } };

  /* ===== 畫圖小工具 ===== */
  G.glow = function (x, y, r, col, a) { var c = this.c; c.globalAlpha = a === undefined ? 1 : clamp(a, 0, 1); c.drawImage(glowSp(col), x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; };
  G.add = function (f) { var c = this.c; c.globalCompositeOperation = 'lighter'; f(); c.globalCompositeOperation = 'source-over'; };
  G.T = function (t, x, y, fs, col, al, st) { var g = this, c = g.c; c.font = '700 ' + fs + 'px ' + FONT; c.textAlign = al || 'center'; c.textBaseline = 'middle'; if (st !== 0) { c.lineWidth = Math.max(3, fs * .16); c.strokeStyle = st || 'rgba(6,4,28,.9)'; c.lineJoin = 'round'; c.strokeText(t, x, y); } c.fillStyle = col; c.fillText(t, x, y); if (fs < g.stat.minfs) { g.stat.minfs = fs; g.stat.mint = t; } };
  G.tw = function (t, fs) { this.c.font = '700 ' + fs + 'px ' + FONT; return this.c.measureText(t).width; };
  /* 戰士、神獸：貼圖＋呼吸、傾斜、受傷變白、殘影 */
  G.pic = function (n, x, y, h, o) { var g = this, i = img(n), c = g.c; if (!i.width) return; o = o || {}; var w = h * i.width / i.height; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale((o.flip ? -1 : 1) * (o.sx || 1), o.sy || 1); if (o.a !== undefined) c.globalAlpha = o.a; var ay = o.foot ? -h : -h / 2; c.drawImage(i, -w / 2, ay, w, h); if (o.white > .05) { c.globalAlpha = o.white * .8; c.globalCompositeOperation = 'lighter'; c.drawImage(i, -w / 2, ay, w, h); c.drawImage(i, -w / 2, ay, w, h); c.globalCompositeOperation = 'source-over'; } c.restore(); };
  G.aura = function (n, col) { var i = img(n), k = 'x' + n + col; if (!i.width) return null; if (!SPR[k]) { var p = 40, c = cv(i.width + p * 2, i.height + p * 2), x = c.getContext('2d'); x.shadowColor = col; x.shadowBlur = 26; x.drawImage(i, p, p); x.drawImage(i, p, p); x.globalCompositeOperation = 'source-atop'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); c.p = p; c.ih = i.height; SPR[k] = c; } return SPR[k]; };
  G.picGlow = function (n, x, y, h, col, a, o) { var g = this, c = g.c, s = g.aura(n, col); if (!s) return; o = o || {}; var q = h / s.ih; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale((o.flip ? -1 : 1) * q * (o.sx || 1), q * (o.sy || 1)); c.globalAlpha = clamp(a, 0, 1); c.globalCompositeOperation = 'lighter'; c.drawImage(s, -s.width / 2, (o.foot ? -s.ih : -s.ih / 2) - s.p); c.restore(); };
  /* 哪一隻神獸原本朝左（要翻面才會朝右）*/
  G.faceL = { p25: 1 };
  G.beast = function (n, x, y, h, dir, o) { o = o || {}; o.flip = (dir < 0) !== !!this.faceL[n]; this.pic(n, x, y, h, o); };
  G.beastGlow = function (n, x, y, h, dir, col, a, o) { o = o || {}; o.flip = (dir < 0) !== !!this.faceL[n]; this.picGlow(n, x, y, h, col, a, o); };
  /* 字牌：深色底、亮框（先畫好再貼）*/
  G.chip = function (t, col, fs) { var g = this; fs = Math.round(fs || g.fs * 1.12); var w = g.tw(t, fs) + fs * 1.1, h = fs * 1.75; return spr('c' + t + col + fs, w + 24, h + 24, g.dpr, function (x) { x.shadowColor = col; x.shadowBlur = 14; rr(x, 12, 12, w, h, h * .32); x.fillStyle = '#0b0a2c'; x.fill(); x.shadowBlur = 0; var gr = x.createLinearGradient(0, 12, 0, 12 + h); gr.addColorStop(0, rgba(col, .5)); gr.addColorStop(.5, rgba(col, .16)); gr.addColorStop(1, rgba(col, .34)); x.fillStyle = gr; x.fill(); x.lineWidth = 3; x.strokeStyle = col; x.stroke(); x.font = '700 ' + fs + 'px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(t, 12 + w / 2, 12 + h * .54); }); };
  G.word = function (t, x, y, col, o) { var g = this, c = g.c, s; o = o || {}; s = g.chip(t, col, o.fs); if ((o.fs || g.fs) < g.stat.minfs) { g.stat.minfs = o.fs || g.fs; g.stat.mint = t; } var k = o.k || 1; if (o.hot) { k *= 1 + .1 * Math.sin(g.t * 9); g.add(function () { g.glow(x, y, s.lw * .75 * k, '#ffd84a', .75); }); } c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(k, k); if (o.a !== undefined) c.globalAlpha = o.a; c.drawImage(s, -s.lw / 2, -s.lh / 2, s.lw, s.lh); if (o.hot) { c.globalAlpha = 1; rr(c, -s.lw / 2 + 7, -s.lh / 2 + 7, s.lw - 14, s.lh - 14, (s.lh - 14) * .34); c.lineWidth = 4; c.strokeStyle = '#ffd84a'; c.stroke(); } c.restore(); return s; };
  G.chw = function (t, fs) { var s = this.chip(t, '#ffffff', fs); return [s.lw - 24, s.lh - 24]; };

  /* ===== 背景：畫好一張 ===== */
  G.bg = function (fn) { var g = this; if (!g.bgc) { var d = Math.min(1, g.dpr); g.bgc = cv(g.W * d, g.H * d); var x = g.bgc.getContext('2d'); x.scale(d, d); fn(x, g.W, g.H); } g.c.drawImage(g.bgc, 0, 0, g.W, g.H); };
  G.space = function (x, W, H, a, b, d) { var gr = x.createLinearGradient(0, 0, 0, H), i; gr.addColorStop(0, a); gr.addColorStop(.6, b); gr.addColorStop(1, d); x.fillStyle = gr; x.fillRect(0, 0, W, H); for (i = 0; i < 9; i++) { var px = Math.random() * W, py = Math.random() * H, r = rnd(.15, .4) * Math.max(W, H), q = x.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, i % 2 ? 'rgba(255,120,60,.13)' : 'rgba(40,180,255,.14)'); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.fillRect(0, 0, W, H); } for (i = 0; i < 150; i++) { x.fillStyle = 'rgba(255,255,255,' + rnd(.15, .9) + ')'; var z = rnd(.6, 2.1); x.fillRect(Math.random() * W, Math.random() * H, z, z); } };
  G.midline = function (a) { var g = this, c = g.c; g.add(function () { var gr = c.createLinearGradient(g.hw - 14, 0, g.hw + 14, 0); gr.addColorStop(0, 'rgba(31,210,255,0)'); gr.addColorStop(.48, 'rgba(31,210,255,' + (a || .7) + ')'); gr.addColorStop(.52, 'rgba(255,122,26,' + (a || .7) + ')'); gr.addColorStop(1, 'rgba(255,122,26,0)'); c.fillStyle = gr; c.fillRect(g.hw - 14, g.y0 - 6, 28, g.H - g.y0 + 6); }); };

  /* ===== 主迴圈 ===== */
  G.frame = function (ts) { var g = this; if (g.dead) return; g.raf = requestAnimationFrame(g._f); if (!g.last) { g.last = ts; return; } var real = (ts - g.last) / 1000; g.last = ts; var t0 = performance.now(), dt = Math.min(real, .05);
    if (g.phase === 'play' && !document.hidden) { g.stat.n++; g.stat.sum += real; if (real > g.stat.worst) g.stat.worst = real; if (g.stat.n === 45 && g.stat.sum / 45 > .026 && g.q === 1 && !g.opt.noq) { g.q = .67; g.dpr = Math.max(.75, g.dprMax * g.q); g.cv.width = Math.round(g.W * g.dpr); g.cv.height = Math.round(g.H * g.dpr); } }
    g.pt += dt; var w = dt; if (g.slowT > 0) { g.slowT -= dt; w = dt * g.slowF; }
    if (g.phase === 'intro') { g.t += dt * .5; if (g.pt > (g.opt.intro || 2.4)) { g.phase = 'play'; g.pt = 0; g.t = 0; if (g.mode.start) g.mode.start(g); } }
    else if (g.phase === 'play') { g.t += w; g.left -= dt; g.s.forEach(function (s) { s.idle += w; if (s.koT > 0) { s.koT -= dt; if (s.koT <= 0) s.hp = 100; } if (s.wi >= g.sen(s).w.length && g.t - s.ultT > .25) g.nextSen(s); if (s.bot && g.mode.bot && !(s.koT > 0)) g.mode.bot(g, s, w); }); g.mode.tick(g, w); if (g.left <= 0) { g.left = 0; g.finish(); } }
    else if (g.phase === 'end') { g.t += dt * .35; if (g.pt > (g.opt.endT || 3.2) && !g.sent) { g.sent = 1; if (g.opt.onEnd) g.opt.onEnd(g.res); } }
    g.fxTick(w, dt); g.draw(); g.stat.cpu = (g.stat.cpu || 0) + (performance.now() - t0); g.stat.f = (g.stat.f || 0) + 1; };
  G.val = function (s) { return this.mode.val ? this.mode.val(this, s) : s.ko * 1000 + s.hp; };
  G.finish = function () { var g = this, a = g.val(g.s[0]), b = g.val(g.s[1]); g.phase = 'end'; g.pt = 0; g.res = { win: Math.abs(a - b) < .5 ? -1 : a > b ? 0 : 1, done: [g.s[0].done, g.s[1].done], got: [g.s[0].got || 0, g.s[1].got || 0], ko: [g.s[0].ko, g.s[1].ko], stat: g.stat }; g.flash('#ffffff', .8); g.shake(16); for (var i = 0; i < 6; i++) g.burst(rnd(0, g.W), rnd(g.y0, g.H), g.res.win === 1 ? '#ff7a1a' : '#1fd2ff', 14, 420); };
  G.fxTick = function (w, dt) { var g = this, i, p; for (i = g.P.length - 1; i >= 0; i--) { p = g.P[i]; p.l += w; if (p.l > p.m) { g.P[i] = g.P[g.P.length - 1]; g.P.pop(); continue; } p.x += p.vx * w; p.y += p.vy * w; p.vy += p.g * w; p.vx *= 1 - 1.8 * w; p.vy *= 1 - 1.8 * w; }
    [g.RG, g.TX, g.BO].forEach(function (A) { for (var j = A.length - 1; j >= 0; j--) { A[j].l += A === g.TX ? dt : w; if (A[j].l > A[j].m) A.splice(j, 1); } });
    for (i = g.cut.length - 1; i >= 0; i--) { g.cut[i].t += dt; if (g.cut[i].t > 1.3) g.cut.splice(i, 1); }
    if (g.FL) for (i = g.FL.length - 1; i >= 0; i--) { g.FL[i].t += dt * 2.6; if (g.FL[i].t >= 1) g.FL.splice(i, 1); }
    g.sh *= Math.pow(.004, dt); if (g.sh < .3) g.sh = 0; g.fl = Math.max(0, g.fl - dt * 2.4); g.s.forEach(function (s) { s.hurt = Math.max(0, s.hurt - dt * 3); s.popw = Math.max(0, s.popw - dt * 3); s.hpS += (s.hp - s.hpS) * Math.min(1, dt * 5); }); };
  G.fxDraw = function () { var g = this, c = g.c, i, p, k; c.globalCompositeOperation = 'lighter'; for (i = 0; i < g.P.length; i++) { p = g.P[i]; k = 1 - p.l / p.m; c.globalAlpha = k; var r = p.r * (.6 + k); c.drawImage(glowSp(p.c), p.x - r * 2, p.y - r * 2, r * 4, r * 4); } c.globalAlpha = 1;
    g.RG.forEach(function (o) { var q = o.l / o.m; c.globalAlpha = 1 - q; c.lineWidth = Math.max(1, (1 - q) * g.u * 2.6); c.strokeStyle = o.c; c.beginPath(); c.arc(o.x, o.y, Math.max(1, o.r * eo(q)), 0, TAU); c.stroke(); }); c.globalAlpha = 1;
    g.BO.forEach(function (o) { var n = 9, a = 1 - o.l / o.m, L = dist(o.a, o.b, o.c, o.d), nx = -(o.d - o.b) / (L || 1), ny = (o.c - o.a) / (L || 1), pts = [[o.a, o.b]], q; for (q = 1; q < n; q++) { var f = q / n, z = rnd(-1, 1) * L * .07; pts.push([lerp(o.a, o.c, f) + nx * z, lerp(o.b, o.d, f) + ny * z]); } pts.push([o.c, o.d]); [[g.u * 4, rgba(o.k, a * .35)], [g.u * 1.8, rgba(o.k, a * .9)], [g.u * .8, 'rgba(255,255,255,' + a + ')']].forEach(function (z) { c.lineWidth = z[0]; c.strokeStyle = z[1]; c.lineJoin = 'round'; c.beginPath(); pts.forEach(function (p, j) { if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }); });
    c.globalCompositeOperation = 'source-over'; g.TX.forEach(function (o) { var q = o.l / o.m, z = back(Math.min(1, q * 5)); c.globalAlpha = q > .7 ? (1 - q) / .3 : 1; g.T(o.t, o.x, o.y - q * g.u * 12, Math.max(22, o.f * z), o.c); }); c.globalAlpha = 1; };
  G.draw = function () { var g = this, c = g.c; c.setTransform(g.dpr, 0, 0, g.dpr, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.save(); if (g.sh) c.translate(rnd(-g.sh, g.sh), rnd(-g.sh, g.sh)); g.mode.draw(g, c); g.fxDraw(); c.restore();
    if (g.fl > 0) { c.globalAlpha = g.fl * .7; c.fillStyle = g.flc; c.fillRect(0, 0, g.W, g.H); c.globalAlpha = 1; }
    g.hud(c); g.cutDraw(c); if (g.phase === 'intro') g.intro(c); else if (g.phase === 'play' && g.pt < .9) { var z = g.pt / .9; c.globalAlpha = 1 - Math.pow(z, 4); g.T('GO!', g.hw, g.H * .52, g.fs * 4.2 * (1 + z * .5), '#fff'); c.globalAlpha = 1; } if (g.phase === 'end') g.outro(c); };
  /* 上面：頭像、血條（或分數）、倒數；下面一條 ＝ 這一句（中文在下，英文拿到才亮）*/
  G.hud = function (c) { var g = this, h = g.hud1; g.s.forEach(function (s) { var d = s.d, ox = s.k ? g.W : 0, r = h * .43, px = ox + d * (r + 8), py = h * .53, bx = ox + d * (r * 2 + 18), ex = g.hw - d * (h * .62), bw = Math.abs(ex - bx);
      c.fillStyle = 'rgba(5,4,26,.72)'; c.fillRect(s.k ? g.hw : 0, 0, g.hw, h + 4);
      c.save(); c.beginPath(); c.arc(px, py, r, 0, TAU); c.fillStyle = '#12103c'; c.fill(); c.clip(); g.pic(s.hero, px, py + r * 1.55, r * 5, { flip: s.k }); c.restore(); c.lineWidth = 3; c.strokeStyle = s.col; c.beginPath(); c.arc(px, py, r, 0, TAU); c.stroke();
      var x0 = Math.min(bx, ex), by = h * .5, bh = h * .34;
      var two = false; if (g.mode.hud === 'num') { var v = g.mode.show(g, s); two = g.tw(v, h * .56) + g.tw(s.name, Math.max(20, h * .27)) + r * 2 + h * .72 + 34 > g.hw; g.T(v, g.hw - d * h * .72, two ? h * .68 : h * .56, h * (two ? .46 : .56), '#fff', s.k ? 'left' : 'right'); }
      else { rr(c, x0, by, bw, bh, 7); c.fillStyle = '#1c1748'; c.fill(); var z = clamp(s.hpS / 100, 0, 1), q = clamp(s.hp / 100, 0, 1); if (z > .01) { rr(c, s.k ? x0 : x0 + bw * (1 - z), by, bw * z, bh, 7); c.fillStyle = '#fff'; c.fill(); } if (q > .01) { rr(c, s.k ? x0 : x0 + bw * (1 - q), by, bw * q, bh, 7); var gr = c.createLinearGradient(0, by, 0, by + bh); gr.addColorStop(0, s.col2); gr.addColorStop(1, s.col); c.fillStyle = q < .3 && Math.sin(g.t * 14) > 0 ? '#ff3b4e' : gr; c.fill(); } rr(c, x0, by, bw, bh, 7); c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke(); g.T('K.O. ' + s.ko, s.k ? x0 + 6 : x0 + bw - 6, by - h * .2, Math.max(20, h * .27), s.ko ? '#ffd23c' : 'rgba(255,255,255,.5)', s.k ? 'left' : 'right'); }
      g.T(s.name, s.k ? g.W - r * 2 - 20 : r * 2 + 20, g.mode.hud === 'num' ? (two ? h * .22 : h * .55) : by - h * .2, Math.max(20, h * .27), s.col2, s.k ? 'right' : 'left');
      g.slots(c, s, h + 8); });
    var tr = h * .5; c.beginPath(); c.arc(g.hw, h * .56, tr, 0, TAU); c.fillStyle = '#0c0a30'; c.fill(); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.25)'; c.stroke(); c.beginPath(); c.arc(g.hw, h * .56, tr, -TAU / 4, -TAU / 4 + TAU * clamp(g.left / g.sec, 0, 1)); c.strokeStyle = g.left < 5 ? '#ff3b4e' : '#ffd23c'; c.stroke(); g.T(String(Math.ceil(g.left)), g.hw, h * .59, h * (g.left < 5 ? .62 : .54), g.left < 5 ? '#ff6b78' : '#fff'); };
  G.slotBox = function (s, y) { var g = this, S = g.sen(s), fs = g.fs, zf = Math.max(21, fs * .78), gap = 8, tot, ws, max = g.hw - 20, i; for (i = 0; i < 8; i++) { ws = S.w.map(function (w, j) { return Math.max(g.tw(w, fs), g.tw(S.g[j] || '', zf)) + fs * .55; }); tot = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (ws.length - 1); if (tot <= max) break; fs *= .93; zf = Math.max(19, zf * .95); gap = 5; } return { ws: ws, tot: tot, fs: fs, zf: zf, gap: gap, x: (s.k ? g.hw : 0) + (g.hw - tot) / 2, y: y }; };
  G.slots = function (c, s, y) { var g = this, S = g.sen(s), b = g.slotBox(s, y), x = b.x, eh = b.fs * 1.36, H2 = b.fs * 2.35; c.fillStyle = 'rgba(5,4,26,.6)'; rr(c, b.x - 6, y - 4, b.tot + 12, H2 + 6, 12); c.fill();
    S.w.forEach(function (w, i) { var on = i < s.wi, nx = i === s.wi, bw = b.ws[i], hot = nx && g.hint(s); rr(c, x, y, bw, eh, 9); c.fillStyle = on ? '#ffcf33' : 'rgba(255,255,255,.1)'; c.fill(); c.lineWidth = nx ? 4 : 2; c.strokeStyle = nx ? (Math.sin(g.t * 7) > 0 ? '#fff' : s.col) : on ? '#fff3b0' : 'rgba(255,255,255,.35)'; if (nx) { c.stroke(); } else c.stroke();
      var fl = g.FL && g.FL.some(function (f) { return f.s === s && f.i === i; }); if (on && fl) { } else if (on) { var k = i === s.wi - 1 ? 1 + s.popw * .35 : 1; g.T(w, x + bw / 2, y + eh * .54, b.fs * k, '#1b1036', 'center', 0); } else if (hot) { c.globalAlpha = .85; g.T(w, x + bw / 2, y + eh * .54, b.fs, '#ffe680'); c.globalAlpha = 1; }
      g.T(S.g[i] || '', x + bw / 2, y + eh + b.zf * .66, b.zf, on ? '#ffe680' : '#fff'); x += bw + b.gap; });
    if (g.FL) g.FL.forEach(function (f) { if (f.s !== s || f.i >= S.w.length) return; var tx = b.x, j; for (j = 0; j < f.i; j++) tx += b.ws[j] + b.gap; tx += b.ws[f.i] / 2; var q = eo(f.t); g.T(f.w, lerp(f.x, tx, q), lerp(f.y, y + eh / 2, q) - Math.sin(q * Math.PI) * 40, g.fs * (1.5 - .5 * q), '#ffe680'); }); };
  /* 大招：自己那一半斜斜衝進來一條，念出整句 */
  G.cutDraw = function (c) { var g = this; g.cut.forEach(function (o) { var s = g.s[o.k], a = o.t < .18 ? o.t / .18 : o.t > 1 ? 1 - (o.t - 1) / .3 : 1, x0 = s.k ? g.hw : 0, h = clamp(g.H * .2, 130, 230), y = g.y0 + (g.H - g.y0) * .1, sl = (1 - eo(Math.min(1, o.t * 5))) * g.hw * -s.d; if (a <= 0) return; c.save(); c.beginPath(); c.rect(x0, 0, g.hw, g.H); c.clip(); c.globalAlpha = a; c.translate(sl, 0);
      var gr = c.createLinearGradient(x0, 0, x0 + g.hw, 0); gr.addColorStop(s.k ? 1 : 0, s.col); gr.addColorStop(s.k ? 0 : 1, '#1a0f4a'); c.beginPath(); c.moveTo(x0, y + 24); c.lineTo(x0 + g.hw, y - 12); c.lineTo(x0 + g.hw, y + h - 24); c.lineTo(x0, y + h + 12); c.closePath(); c.fillStyle = gr; c.fill(); c.lineWidth = 5; c.strokeStyle = '#fff'; c.stroke();
      c.save(); c.clip(); g.add(function () { c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 3; for (var i = 0; i < 12; i++) { var ly = y + (i * 37 + o.t * 900) % h, lx = x0 + ((i * 131 + o.t * 1500 * s.d) % g.hw + g.hw) % g.hw; c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx + 120, ly - 9); c.stroke(); } }); g.pic(s.hero, s.k ? x0 + g.hw * .86 : x0 + g.hw * .14, y + h * 1.62, h * 2.9, { flip: s.k }); c.restore();
      var en = o.S.w.join(' '), mx = g.hw * .66, f = g.fs * 1.7, tx = s.k ? x0 + g.hw * .36 : x0 + g.hw * .64; while (g.tw(en, f) > mx && f > 24) f *= .94; g.T(en, tx, y + h * .4, f, '#fff'); var zf = Math.max(24, g.fs * 1.05); while (g.tw(o.S.z, zf) > mx && zf > 22) zf *= .95; g.T(o.S.z, tx, y + h * .4 + f * .62 + zf * .7, zf, '#ffe680'); c.restore(); }); };
  /* 開場：VS ＋ 怎麼玩（一句）*/
  G.intro = function (c) { var g = this, t = g.pt, m = g.mode; c.fillStyle = 'rgba(6,4,30,' + (.82 - .5 * clamp((t - (g.opt.intro || 2.4) + .3) / .3, 0, 1)) + ')'; c.fillRect(0, 0, g.W, g.H); var q = eo(t / .45), hh = Math.min(g.H * .52, g.hw * 1.05), by = g.H * .62;
    g.s.forEach(function (s) { var x = s.k ? lerp(g.W + g.hw * .5, g.hw * 1.5, q) : lerp(-g.hw * .5, g.hw * .5, q); g.add(function () { g.glow(x, by - hh * .45, hh * .8, s.col, .55); }); g.picGlow(s.hero, x, by, hh, s.col, .7, { flip: s.k, foot: 1 }); g.pic(s.hero, x, by, hh, { flip: s.k, foot: 1 }); g.T(s.name, x, by + g.fs * 1.1, g.fs * 1.5, s.col2);
      for (var i = 0; i < 3; i++) { var ox = x + (i - 1) * g.fs * 1.7, oy = by + g.fs * 2.9, on = i < Math.floor(s.pow) && t > .6 + i * .2; c.beginPath(); c.arc(ox, oy, g.fs * .55, 0, TAU); c.fillStyle = on ? '#ffd23c' : 'rgba(255,255,255,.15)'; c.fill(); c.lineWidth = 3; c.strokeStyle = on ? '#fff' : 'rgba(255,255,255,.4)'; c.stroke(); if (on) g.add(function () { g.glow(ox, oy, g.fs * 1.4, '#ffd23c', .6); }); } });
    if (t > .35) { var v = back((t - .35) / .3); g.T('VS', g.hw, by - hh * .45, g.fs * 3.4 * v, '#fff', 'center', '#ff2d55'); } g.T(m.name, g.hw, g.H * .07 + g.fs * .4, g.fs * 2, '#ffd23c'); if (t > .5) { c.globalAlpha = clamp((t - .5) / .25, 0, 1); var f = g.fs * 1.3; while (g.tw(m.how, f) > g.W * .92 && f > 22) f *= .95; g.T(m.how, g.hw, by + g.fs * 5.1, f, '#fff'); g.T('照 句子 的 順序 拿 字　湊完 一句 ＝ 大招！', g.hw, by + g.fs * 6.9, Math.min(f, g.fs * 1.15), '#ffe680'); c.globalAlpha = 1; } };
  G.outro = function (c) { var g = this, t = g.pt, w = g.res.win, hh = Math.min(g.H * .44, g.hw * .95), by = g.H * .66; c.fillStyle = 'rgba(6,4,30,' + clamp(t * 2.4, 0, .86) + ')'; c.fillRect(0, 0, g.W, g.H); if (t < .3) return; var q = back((t - .3) / .4);
    g.s.forEach(function (s) { var W = w === s.k || w < 0, x = s.k ? g.hw * 1.5 : g.hw * .5, h = hh * (W ? 1 : .62) * q; if (W) { g.add(function () { g.glow(x, by - h * .5, h * .95, s.col, .8); c.save(); c.translate(x, by - h * .55); c.rotate(t * .4); for (var i = 0; i < 12; i++) { c.rotate(TAU / 12); c.fillStyle = rgba(s.col2, .16); c.beginPath(); c.moveTo(0, 0); c.lineTo(-h * .09, -h); c.lineTo(h * .09, -h); c.closePath(); c.fill(); } c.restore(); }); g.beastGlow(s.pet, x - s.d * h * .3, by - h * .55, h * .62, s.d, s.col, .5); g.beast(s.pet, x - s.d * h * .3, by - h * .55, h * .62, s.d); } g.pic(s.hero, x, by, h, { flip: s.k, foot: 1, a: W ? 1 : .55 });
      g.T(w < 0 ? '平手！' : W ? 'WIN!' : '下一場 追回來', x, g.hud1 + g.fs * 1.9, w < 0 ? g.fs * 2 : W ? g.fs * 2.8 : g.fs * 1.3, W ? '#ffd23c' : '#d6d2ff'); g.T('湊出 ' + s.done + ' 句', x, by + g.fs * 1.4, g.fs * 1.5, '#fff'); }); };

  /* 手指軌跡 */
  G.trail = function (c, pts, col, w) { if (pts.length < 2) return; var g = this; c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; for (var z = 0; z < 2; z++) for (var i = 1; i < pts.length; i++) { var k = i / pts.length; c.globalAlpha = k * (z ? 1 : .5); c.lineWidth = w * k * (z ? .45 : 1.5); c.strokeStyle = z ? '#ffffff' : col; c.beginPath(); c.moveTo(pts[i - 1][0], pts[i - 1][1]); c.lineTo(pts[i][0], pts[i][1]); c.stroke(); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; };
  /* 在自己的範圍放字：互相不重疊 */
  G.place = function (list, x0, y0, x1, y1, pad) { var g = this, out = []; list.forEach(function (it) { var s = g.chw(it.w), w = s[0] + (pad || 14), h = s[1] + (pad || 14), best = null, bd = -1e9, n; for (n = 0; n < 40; n++) { var x = rnd(x0 + w / 2, Math.max(x0 + w / 2 + 1, x1 - w / 2)), y = rnd(y0 + h / 2, Math.max(y0 + h / 2 + 1, y1 - h / 2)), d = 9999; out.forEach(function (o) { var dx = Math.abs(o.x - x) - (o.bw + w) / 2, dy = Math.abs(o.y - y) - (o.bh + h) / 2; d = Math.min(d, Math.max(dx, dy)); }); if (d > bd) { bd = d; best = [x, y]; } if (d > 26 && n > 8) break; } it.x = best[0]; it.y = best[1]; it.bw = w; it.bh = h; out.push(it); }); return out; };
  G.items = function (s, dec) { var S = this.sen(s), a = S.w.map(function (w, i) { return { i: i, w: w }; }); this.decoy(s, dec || 0).forEach(function (w) { a.push({ i: -1, w: w }); }); return a; };
  G.inBox = function (it, x, y, m) { return Math.abs(x - it.x) < it.bw / 2 + (m || 0) && Math.abs(y - it.y) < it.bh / 2 + (m || 0); };
  G.segD = function (ax, ay, bx, by, x, y) { var dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = l ? clamp(((x - ax) * dx + (y - ay) * dy) / l, 0, 1) : 0; return dist(x, y, ax + dx * t, ay + dy * t); };

  return { def: def, MODES: MODES, ORD: ORD, U: { rnd: rnd, clamp: clamp, lerp: lerp, dist: dist, eo: eo, back: back, shuf: shuf, rr: rr, rgba: rgba, TAU: TAU, cv: cv, img: img, spr: spr, glowSp: glowSp },
    base: function (b) { BASE = b; }, preload: function (a) { a.forEach(img); }, play: function (o) { return new Game(o); } };
})();
if (typeof module !== 'undefined') module.exports = ARENA;
