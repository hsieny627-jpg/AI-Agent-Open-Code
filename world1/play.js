/* world1/play.js — 《World One》怎麼玩：跑、跳、滑翔、點英文字 ＝ 瞬間斬、排好句子 ➜ 星光橋一節一節長出來 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, ss = W.ss, S = W.sh, B = W.B, rnd = U.rnd;
  var RUN = 7.8, G1 = 34, JV = 13.4;
  function el(p, c, h) { var d = document.createElement('div'); d.className = c; if (h !== undefined) d.innerHTML = h; p.appendChild(d); return d; }
  function esc(s) { return String(s).replace(/’/g, '<i class="ap">’</i>'); }
  /* 一個英文字 ➜ 每一個字母的顏色：不發音 ＝ 灰（class gy），’ ＝ 紅（class ap）。位置表 W1GY 是 _build.js 照全站的發音資料做的 */
  W.gyM = function (w) { var k = String(w).replace(/[.,?!]/g, '').toLowerCase(); return (window.W1GY || {})[k] || ''; };
  function wd(w) { w = String(w); if (w.indexOf(' ') > 0) return w.split(' ').map(wd).join(' '); var m = W.gyM(w), h = '', i, c; if (!m) return esc(w); for (i = 0; i < w.length; i++) { c = esc(w.charAt(i)); h += m.charAt(i) === 'x' ? '<i class="gy">' + c + '</i>' : c; } return h.replace(/<\/i><i class="gy">/g, ''); }
  W.el = el; W.esc = esc; W.wd = wd;
  /* 單字的發音：遊戲自己的；沒有 ➜ 全站的單字錄音（老師選題目的時候才會下載 lesson/wsnd.js）*/
  W.wa = function (w) { var a = window.W1WA && W1WA[w], D = window.WPSND, k, q; if (a || !D) return a; k = String(w).replace(/[.,?!]/g, '').trim(); q = D.W[k] || D.W[k.toLowerCase()] || D.W[k.replace(/’/g, "'")] || D.W[k.replace(/’/g, "'").toLowerCase()]; return q ? D.D[q[0]] + q[1] + '.mp3' : null; };

  /* ===== 聲音：一個播放器；第一次手指碰到就解鎖；每次播放都有安全計時 ===== */
  var A = null, AT = 0, AN = 0; W.root = '../../';
  W.unlock = function () { if (A) return; A = new Audio(); A.preload = 'auto'; A.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='; var p = A.play(); if (p && p.catch) p.catch(function () { }); };
  W.say = function (u, cb, sec) { var id = ++AN, done = function () { if (id !== AN) return; AN++; clearTimeout(AT); if (cb) cb(); }; clearTimeout(AT); if (!u || !A || W.mute) { AT = setTimeout(done, W.mute || !A ? Math.min(900, (sec || 1) * 1000) : 50); return; } try { A.onended = done; A.onerror = done; A.src = W.root + u; var p = A.play(); if (p && p.catch) p.catch(function () { }); } catch (e) { } AT = setTimeout(done, ((sec || 2) + 1.6) * 1000); };
  /* 唸完一定會接下去：被別的聲音打斷、放不出來，都不可以卡住。
     2026-12-26 教訓：寶箱變身機甲，「SUPER ROBOT」的聲音插進來 ➜ 句子「唸完了」的通知不見 ➜ 學生卡在地宮出不去 */
  W.sayT = function (u, cb, sec) { var d = 0, t, f = function () { if (d) return; d = 1; clearTimeout(t); cb(); }; t = setTimeout(f, ((sec || 2) + 1.9) * 1000); W.say(u, f, sec); };
  /* 暫停／繼續：聲音也停住 */
  W.pause = function (v) { if (!A) return; try { if (v) { W.pzd = !A.paused && !A.ended; if (W.pzd) A.pause(); clearTimeout(AT); } else if (W.pzd) { W.pzd = 0; var p = A.play(); if (p && p.catch) p.catch(function () { }); } } catch (e) { } };
  W.hush = function () { AN++; clearTimeout(AT); if (A) try { A.pause(); } catch (e) { } };

  /* ===== 遊戲 ===== */
  W.Game = function (host, o) {
    var g = this; o = o || {}; g.o = o; g.host = host; W.style(); g.gl = el(host, 'w1gl'); g.ui = el(host, 'w1ui'); g.e = new E3.Eng(g.gl, { q: o.q, dpr: o.dpr, fd: .008, fog: '#a9cdf0' }); g.t = 0; g.ts = 1; g.tws = []; g.zone = 0; g.words = []; g.plates = []; g.coin = 0; g.got = []; g.in = { l: 0, r: 0, j: 0, jb: 0 }; g.D0 = 7.9; g.cam = { D: 7.9, h: 1.62, yaw: .16, lx: 2.3, ly: 1.52, fov: 46, x: 0, y: 0, vx: 0, k: 1, sp: 1 }; g.dead = 0; g.bot = o.bot || 0; g.stat = { ok: 0, miss: 0, first: 0, sen: [] };
    g.e.shadow(17, 0, 0, 1024); g.hero = new W.Hero(g.e, { who: o.who }); g.hero.onSword = function (a, b) { g.e.glows(a, 12, 3.4, g.hero.K.fx, .20, .40); g.e.ring(a, .85, { c: g.hero.K.fx, m: .24 }); g.e.light({ x: a.x, y: a.y, z: 1.4 }, g.hero.K.fx, 14, 8, .3); W.fx(g.e, 'star', { x: a.x, y: a.y, z: .2, s: 1.5, d: .30, rv: 2, a: .8 }); }; g.nova = new W.Nova(g.e); g.p = { x: 0, y: 0, vx: 0, vy: 0, dir: 1, on: 0, coy: 0, aj: 0, gl: 0, st: 'play', inv: 0, safe: [0, 0], lt: 0, idle: 0 };
    W.hud(g); g.coinM = null; g.last = 0;
    g._raf = function (t) { if (g.dead) return; requestAnimationFrame(g._raf); if (g.hold) return; var ms = g.last ? t - g.last : 16; g.last = t; g.e.tune(ms); var dt = Math.min(.05, ms / 1000) * (g.rate || 1); g.step(dt); g.draw(dt); };
  };
  var P = W.Game.prototype;
  P.start = function () { this.last = 0; requestAnimationFrame(this._raf); };
  P.kill = function () { this.dead = 1; W.hush(); this.e.kill(); this.host.innerHTML = ''; };
  /* 補間：物件的數字慢慢變 */
  P.tw = function (ob, k, to, sec, ez, cb) { var L = this.tws, i; for (i = L.length - 1; i >= 0; i--) if (L[i].o === ob && L[i].k === k) L.splice(i, 1); L.push({ o: ob, k: k, a: ob[k], b: to, t: 0, s: sec, e: ez || function (x) { return x * x * (3 - 2 * x); }, cb: cb }); };
  P.after = function (sec, f) { this.tws.push({ o: {}, k: 'x', a: 0, b: 1, t: 0, s: sec, e: function (x) { return x; }, cb: f }); };
  P.tween = function (dt) { var L = this.tws.slice(), g = this; L.forEach(function (w) { if (g.tws.indexOf(w) < 0) return; w.t += dt; var x = Math.min(1, w.t / w.s); w.o[w.k] = lerp(w.a, w.b, w.e(x)); if (x >= 1) { g.tws.splice(g.tws.indexOf(w), 1); if (w.cb) w.cb(); } }); };

  /* ===== 進一個地方 ===== */
  P.enter = function (zi) {
    var g = this, e = g.e, z = W.Z[zi], O; if (g.O) g.O.G.visible = false; g.zone = zi; g.words.forEach(function (w) { g.dropW(w); }); g.words = []; g.plates.forEach(function (q) { q.kill(); }); g.plates = []; g.tws = []; B.ring = B.zc = B.tw = B.side = B.drop = B.wa = 0; g.foes = []; g.cur = null; g.ts = 1; g.dq = []; g.mode = null; if (g.dyn) { g.dyn.parent.remove(g.dyn); g.dyn = null; } if (g.zend) { g.zend(); g.zend = null; }
    O = g.zs && g.zs[zi]; if (!O) { O = W.build(e, zi); (g.zs = g.zs || {})[zi] = O; } else { O.G.visible = true; W.env(e, z.env); } g.O = O; e.shadow(17, 0, 0, 1024);
    g.dyn = new T.Group(); O.G.add(g.dyn); var p = g.p, s = z.start || [0, 0]; p.x = s[0]; p.y = (O.top = topOf(O))(s[0]) + (s[1] || 0); p.vx = p.vy = 0; p.st = 'play'; p.on = 1; p.dir = 1; p.ju = p.sl = p.lt = p.gl = p.z = 0; p.d = null; g.hero.pit = g.hero.fl = g.hero.roll = 0; p.safe = [p.x, p.y]; B.px = p.x; B.py = p.y; g.cam.x = p.x; g.cam.y = p.y; g.cam.D = g.D0; g.cam.ly = 1.52; if (g.dial) g.dial.t = 9; g.e.C.init = 0; g.nova.x = p.x - 2; g.nova.y = p.y + 2.4;
    g.plats = (z.plats || []).map(function (q) { return new W.Plat(g, q); }); g.coins = new W.Coins(g, z.coins || []); g.st = (z.sta || []).map(function (q) { return Object.assign({ done: 0 }, q); }); (z.foes || []).forEach(function (q) { g.foes.push(new W.Foe(g, q)); }); g.trig = (z.trig || []).map(function (q) { return { x: q[0], f: q[1], on: 0 }; }); g.gate = z.gate ? new W.Gate(g, z.gate) : null; if (z.init) z.init(g); g.hudZone();
  };
  function e0(g) { return g.e; }
  function topOf(O) { return function (x) { var b = -1e9, i; for (i = 0; i < O.isles.length; i++) { var o = O.isles[i].userData.o; if (x >= o.x0 - .35 && x <= o.x1 + .35) b = Math.max(b, o.h(clamp(x, o.x0, o.x1))); } return b; }; }
  /* 腳下最高的地面（y ＝ 現在腳的高度；mx ＝ 最多可以踩上去幾公尺）*/
  P.ground = function (x, y, mx) { var g = this, b = -1e9, w = null, i, q, h; for (i = 0; i < g.O.isles.length; i++) { q = g.O.isles[i].userData.o; if (x >= q.x0 - .35 && x <= q.x1 + .35) { h = q.h(clamp(x, q.x0, q.x1)); if (h <= y + mx && h > b) { b = h; w = q; } } } for (i = 0; i < g.plats.length; i++) { q = g.plats[i]; if (q.on && Math.abs(x - q.x) <= q.w / 2 + .25 && q.y <= y + mx && q.y > b) { b = q.y; w = q; } } for (i = 0; i < g.plates.length; i++) { q = g.plates[i]; if (q.on && x >= q.x0 - .1 && x <= q.x1 + .1) { h = q.at(x); if (h <= y + mx && h > b) { b = h; w = q; } } } return b > -1e8 ? { y: b, w: w } : null; };

  /* ===== 主角的動作 ===== */
  /* 站好（過關、封面、示範結束）：空翻翻到一半就把它翻完、慢慢落地。以前停在一半 ➜ 回到首頁頭下腳上（老師 2026-12-25 截圖）*/
  P.calm = function (dt) {
    var g = this, p = g.p, h = g.hero, q; p.vx = 0; p.gl = 0; p.sl = 0; h.fl *= Math.pow(.001, dt); h.set(p.pose || 'win');
    if (p.ju > 0) { p.ju -= dt; h.pit = p.ju > 0 ? (1 - p.ju / .42) * 360 : 0; } else h.pit *= Math.pow(.0001, dt);
    if (p.on) { p.vy = 0; return; }
    p.vy = Math.max((p.vy || 0) - 26 * dt, -5.5); q = g.ground(p.x, p.y, .12); if (!q) { p.vy = 0; return; }
    if (p.vy <= 0 && p.y + p.vy * dt <= q.y) { p.y = q.y; p.on = 1; p.vy = 0; h.sq = .14; g.puff(p.x, p.y, 8); } else p.y += p.vy * dt;
  };
  P.move = function (dt) {
    var g = this, p = g.p, I = g.in, h = g.hero, z = g.O.z, gk = z.grav || 1, d = (I.r ? 1 : 0) - (I.l ? 1 : 0), gr, py = p.y, tv;
    if (I.jb > 0) I.jb -= dt; if (p.inv > 0) p.inv -= dt; if (p.lk > 0) { p.lk -= dt; d = 0; }
    if (p.st === 'dash') return g.dashUp(dt); if (p.st === 'resc') return g.rescUp(dt); if (p.st === 'show') { g.calm(dt); return; }
    if (d) p.dir = d; p.gl = 0;
    if (I.j && !p.on && p.vy < 1.5 && p.jh > .16) p.gl = 1; if (I.j) p.jh = (p.jh || 0) + dt; else p.jh = 0;
    tv = d * RUN * (p.gl ? 1.16 : 1) * (z.run || 1); var ac = d ? (p.on ? 52 : 34) : (p.on ? 60 : 12); p.vx += clamp(tv - p.vx, -ac * dt, ac * dt);
    if (I.jb > 0 && (p.on || p.coy > 0)) { p.vy = JV * Math.sqrt(gk) * (z.jv || 1); p.on = 0; p.coy = 0; I.jb = 0; p.jh = .001; h.sq = -.16; g.puff(p.x, p.y, 7); p.ju = 0; }
    else if (I.jb > 0 && p.aj > 0) { p.vy = JV * .92 * Math.sqrt(gk) * (z.jv || 1); p.aj = 0; I.jb = 0; p.jh = .001; p.ju = .42; g.e.ring({ x: p.x, y: p.y + .3, z: 0 }, 1.5, { c: h.K.fx, m: .4, rx: 1.3 }); g.e.glows({ x: p.x, y: p.y + .4, z: 0 }, 9, 2.6, h.K.fx, .3, .5); }
    if (!p.on) { var a = G1 * gk * (p.vy < 0 ? 1.12 : 1); if (p.vy > 4 && !I.j) a *= 1.9; if (p.ez > 0) { p.ez -= dt; a *= .32; } p.vy -= a * dt; if (p.gl) { if (p.vy < -1.6) p.vy += (-1.6 - p.vy) * Math.min(1, dt * 14); } if (p.vy < -22) p.vy = -22; p.coy -= dt; (z.wind || []).forEach(function (w) { if (p.x > w[0] && p.x < w[1] && p.y > w[2] && p.y < w[3]) { p.vy += ((p.gl ? 8.4 : 5) - p.vy) * Math.min(1, dt * 5); p.aj = 1; } }); }
    var nx = p.x + p.vx * dt; nx = clamp(nx, z.x0 === undefined ? -6 : z.x0, z.x1 === undefined ? z.len : z.x1);
    /* 撞到比較高的地 ➜ 自己爬上去（差不多高）或停住 */
    if (p.on) { gr = g.ground(nx, p.y, .62); if (gr && gr.y < p.y - .75) gr = null; if (gr) { p.y = gr.y; p.wk = gr.w; p.x = nx; if (gr.w.step) gr.w.step(p); if (gr.w.dx) { p.x += gr.w.dx; } } else { p.x = nx; p.on = 0; p.coy = .13; p.aj = 1; p.vy = Math.min(p.vy, 0); } p.safeT = (p.safeT || 0) + dt; if (gr && !gr.w.mv && !gr.w.frag && p.safeT > .25) { p.safeT = 0; var o = gr.w; if (o.x0 === undefined || (nx > o.x0 + 1.2 && nx < o.x1 - 1.2)) p.safe = [nx, gr.y]; } }
    else {
      var hit = null; g.O.isles.forEach(function (m) { var q = m.userData.o, ex = p.vx > 0 ? q.x0 - .45 : q.x1 + .45; if ((p.vx > 0 && p.x <= ex && nx > ex) || (p.vx < 0 && p.x >= ex && nx < ex)) { var t = q.h(p.vx > 0 ? q.x0 : q.x1); if (p.y < t - .05 && p.y > t - 7) hit = [ex, t]; } });
      if (!hit && p.vx) g.plats.forEach(function (q) { var ex = p.vx > 0 ? q.x - q.w / 2 - .30 : q.x + q.w / 2 + .30; if (q.on && ((p.vx > 0 && p.x <= ex + .1 && nx > ex) || (p.vx < 0 && p.x >= ex - .1 && nx < ex)) && p.y < q.y - .05 && p.y > q.y - 1.5 && p.vy < 6) hit = [ex, q.y]; });
      if (hit) { nx = hit[0]; if (hit[1] - p.y < 1.9 && p.vy < 6) { p.vy = Math.max(p.vy, 6 + (hit[1] - p.y) * 3.2); p.mnt = .3; } else p.vx = 0; }
      p.x = nx; var ny = p.y + p.vy * dt; if (p.vy <= 0) { gr = g.ground(p.x, py, .12); if (gr && ny <= gr.y) { ny = gr.y; p.on = 1; p.aj = 1; p.wk = gr.w; var im = clamp(-p.vy / 20, 0, 1); p.lt = im > .45 ? .16 : .05; h.sq = .10 + im * .16; g.puff(p.x, ny, 4 + im * 10); if (im > .8) g.e.shake(.10); p.vy = 0; p.safeT = 0; } } p.y = ny;
    }
    if (p.on) { p.vy = 0; p.coy = .13; }
    var fz = 0; if (!p.on) g.plats.forEach(function (q) { if (q.on && Math.abs(p.x - q.x) < q.w / 2 + .7 && p.y < q.y - .12 && p.y > q.y - q.w * .42 - 2.1) fz = q.w * .36 + .55; }); p.z = (p.z || 0) + (fz - (p.z || 0)) * Math.min(1, dt * 11);
    var lo = (z.low === undefined ? -13 : z.low); if (p.y < lo) return g.resc();
    /* 樣子 */
    p.lt -= dt; p.ju -= dt; p.sl = (p.sl || 0) - dt; if (p.sl > 0) { h.sk = 1 - p.sl / p.slm; h.set(h.wk === 'bow' ? 'shoot' : 'slash'); } else if (p.on) { if (Math.abs(p.vx) > .6) { h.set('run'); h.rk = clamp(Math.abs(p.vx) / RUN, .35, 1.1); h.ph = (h.ph + Math.abs(p.vx) * dt / lerp(2.75, 3.35, clamp((h.rk - .55) / .45, 0, 1))) % 1; var s2 = Math.floor(h.ph * 2); if (s2 !== p.sf) { p.sf = s2; g.puff(p.x - p.dir * .2, p.y, 2, 1); } } else h.set(p.lt > 0 ? 'land' : 'idle'); } else h.set(p.gl ? 'glide' : p.ju > 0 ? 'spin' : p.vy > 1 ? 'jump' : 'fall');
    if (p.ju > 0) h.pit = (1 - p.ju / .42) * 360; else h.pit *= Math.pow(.0001, dt); h.fl += ((p.gl ? .10 : 0) - h.fl) * Math.min(1, dt * 12);
    if (p.gl && Math.random() < dt * 26) g.e.p(p.x - p.dir * rnd(.3, .9), p.y + rnd(.6, 1.2), rnd(-.4, .4), -p.vx * .2, rnd(-.6, .2), 0, rnd(.4, .8), rnd(.12, .3), lin(h.K.fx).multiplyScalar(1.4), 0, 0, 1);
    if (p.gl && !p.gw) W.fx(g.e, 'feather', { x: p.x, y: p.y + 1.1, z: .3, s: 3.2, d: .85, rv: -2.4 * p.dir, fx: p.dir, a: .95, g0: .5, g1: 1.15, at: function (q) { q.x = p.x; q.y = p.y + 1.05; } }); p.gw = p.gl;
    p.idle = d || I.j ? 0 : p.idle + dt;
  };
  P.puff = function (x, y, n, small) { var c = lin(this.O.z.dust || '#e8d8c0').multiplyScalar(.8), i; for (i = 0; i < n; i++) this.e.p(x + rnd(-.25, .25), y + .06, rnd(-.25, .3), rnd(-1.4, 1.4) * (small ? .5 : 1), rnd(.2, 1), rnd(-.3, .3), rnd(.3, .6), rnd(.25, .5) * (small ? .6 : 1), c, 2, -.4, 2.5); };
  /* 掉下去：光球把主角接回來，馬上可以接著玩 */
  P.resc = function () { var p = this.p; p.st = 'resc'; p.rt = 0; p.ra = [p.x, p.y]; p.vx = p.vy = 0; this.nova.face('wow'); };
  P.rescUp = function (dt) { var g = this, p = g.p, k; p.rt += dt / .95; k = p.rt; k = k * k * (3 - 2 * k); p.x = lerp(p.ra[0], p.safe[0], k); p.y = lerp(p.ra[1], p.safe[1], k) + Math.sin(k * Math.PI) * 4.5; g.hero.set('spin'); g.hero.pit = 0; g.e.p(p.x + rnd(-.5, .5), p.y + .9 + rnd(-.5, .5), rnd(-.4, .4), 0, rnd(-1, 1), 0, .6, rnd(.2, .5), lin('#9fe8ff'), 0, 0, 1); if (p.rt >= 1) { p.st = 'play'; p.on = 0; p.vy = 0; p.inv = 1; p.x = p.safe[0]; p.y = p.safe[1] + .05; g.e.ring({ x: p.x, y: p.y + .9, z: 0 }, 2.2, { c: '#9fe8ff' }); W.fx(g.e, 'pillar', { x: p.x, y: p.y + 2.1, z: -.3, s: 5, d: .8, a: .8, hold: 1, ro: 9, dt: 1 }); } };

  /* ===== 瞬間斬：點一個字（或敵人）➜ 一道光衝過去 ===== */
  P.dash = function (tx, ty, f) { var g = this, p = g.p, dx = tx - p.x, dy = ty - .95 - p.y, L = Math.sqrt(dx * dx + dy * dy) || 1; if (p.st !== 'play' && p.st !== 'dash') return false; p.dir = dx >= 0 ? 1 : -1; var bk = Math.min(.85, L * .3); p.st = 'dash'; p.d = { a: [p.x, p.y], b: [tx - dx / L * bk, ty - .95 - dy / L * bk], t: 0, s: clamp(L / 46, .10, .24), f: f, c: [tx, ty] }; p.on = 0; g.hero.set('dash'); g.hero.pit = -Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI * .9; g.hero.fl = 1; g.e.ring({ x: p.x, y: p.y + .9, z: 0 }, 1.7, { c: g.hero.K.fx, m: .3 }); g.kick = 1; return true; };
  P.dashUp = function (dt) { var g = this, p = g.p, d = p.d, k, i; d.t += dt / d.s; k = Math.min(1, d.t); k = 1 - Math.pow(1 - k, 1.7); var x0 = p.x, y0 = p.y; p.x = lerp(d.a[0], d.b[0], k); p.y = lerp(d.a[1], d.b[1], k); p.vx = (p.x - x0) / Math.max(dt, .001); p.vy = 0; for (i = 0; i < 4; i++) { var q = i / 4; g.e.p(lerp(x0, p.x, q) + rnd(-.1, .1), lerp(y0, p.y, q) + rnd(.4, 1.3), rnd(-.3, .3), 0, 0, 0, rnd(.25, .5), rnd(.2, .55), lin(g.hero.K.fx).multiplyScalar(1.5), 0, 0, 1); } if (d.t >= 1) { p.st = 'play'; p.sl = p.slm = .40; g.hero.cn++; g.hero.pit = 0; p.vx = p.dir * 3.2; p.vy = clamp((g.cam.y + g.roof() + .5 - p.y) * 4, 1.6, 6.2); p.ez = .62; p.aj = 1; p.jh = 0; var f = d.f; p.d = null; g.stop = .055; g.arc(d.c[0] - p.dir * .7, d.c[1]); if (f) f(); } };

  P.arc = function (x, y, s) { var g = this; W.fxSlash(g.e, g.hero.mvN ? g.hero.mvN() : g.hero.cn, x, y, g.p.dir, (s || 2.1) * 1.75); if (g.hero.cn % 4 === 3 && !g.hero.wk) W.fx(g.e, 'bolt', { x: x, y: y + .3, z: .1, s: 3.4, d: .30, r: Math.random() * 6, a: .75, g0: .7, g1: 1.05 }); };
  /* ===== 站：把字照順序拿下來 ➜ 橋長出來 ===== */
  P.station = function (s) {
    var g = this, q = g.pick(s), i, L = [], n; if (!q) return; s.on = 1; s.q = q; g.cur = s; s.i = 0; s.miss = s.pm || 0; s.wr = s.pw || []; s.pm = 0; s.pw = null; s.t0 = g.t; g.p.idle = 0; if (q.tp) s.hear = q.how === 'hear' ? 1 : 0;
    if (q.ch) return W.CH.go(g, s, q);   /* 選一個（ask.js）*/
    q.t.forEach(function (w, i) { L.push({ w: w[q.rv ? 1 : 0], z: w[1], i: i }); }); q.d.forEach(function (w) { L.push({ w: w, i: -1 }); }); if (q.t.length > 0 && !q.rv && !q.d.some(function (w) { return /[.?]/.test(w); })) L.push({ w: q.t[q.t.length - 1][0] === '?' ? '.' : '?', i: -1 });
    for (i = L.length - 1; i > 0; i--) { n = Math.floor(Math.random() * (i + 1)); var t = L[i]; L[i] = L[n]; L[n] = t; }
    var pos = s.pos || g.spread(s, L); L.forEach(function (w, i) { g.addW(w.w, w.i, pos[i][0], pos[i][1], i * .07); }); g.slots(q, s); if (s.hear) { g.hear(q); } g.nova.face('happy'); g.bridge(s, q); };
  /* 橋：一個字一節（還沒答 ＝ 看不到）*/
  P.bridge = function (s, q) {
    var g = this; if (s.gap) { var x0 = s.gap[0], x1 = s.gap[1], y0 = s.gap[2], y1 = s.gap[3], fy = function (x) { var u = clamp((x - x0) / (x1 - x0), 0, 1); return lerp(y0, y1, u) + Math.sin(u * Math.PI) * (s.arc === undefined ? 1.0 : s.arc); }; W.lay(q.t, x0, x1, fy).forEach(function (k, i) { g.plates.push(new W.Plate(g, { x0: k.x0, x1: k.x1, f: fy, w: q.t[i], n: i, s: s, k: k })); }); }
    if (s.D) g.tw(g.cam, 'D', s.D, .9); g.nvT = (g.nvT || 0) + 1; g.H.nv.classList.remove('on'); if (s.onStart) s.onStart(g, s);
  };
  /* 字排在站的四周：兩排或三排，不會疊在一起 */
  P.spread = function (s, L) { var c = s.c, W0 = s.w || 11.4, rows = L.length > (s.bk ? 8 : 6) ? 3 : 2, rs = s.rs && rows > 2 ? s.rs : 1.95, R = [], i, y0 = s.y || 2.6, out = [], per = Math.ceil(L.length / rows); for (i = 0; i < L.length; i++) { var r = Math.floor(i / per), k = i % per, m = Math.min(per, L.length - r * per); out.push([c - W0 / 2 + W0 * (k + .5 + (r % 2 ? .22 : -.08)) / m + rnd(-.25, .25), (s.by === undefined ? this.O.top(s.x) : s.by) + y0 + r * rs + rnd(-.2, .2)]); } return out; };
  P.addW = function (w, i, x, y, dl) { var g = this, d = el(g.ui, 'wd en' + (/^[.?]$/.test(w) ? ' pn' : ''), '<b>' + wd(w) + '</b>'), q = { w: w, i: i, hx: x, hy: y, x: x, y: y, el: d, t0: g.t + (dl || 0), ph: rnd(0, 6), on: 1, sh: 0 }; q.m = new W.Orb(g, q); d.addEventListener('pointerdown', function (ev) { ev.preventDefault(); ev.stopPropagation(); W.unlock(); g.tap(q); }); g.words.push(q); return q; };
  P.dropW = function (q) { q.on = 0; if (q.el.parentNode) q.el.parentNode.removeChild(q.el); q.m.kill(); };
  P.need = function () { var s = this.cur; return s && s.q ? s.i : -1; };
  P.tap = function (q) { var g = this; if (!q.on || !g.cur || g.p.st === 'resc' || g.p.st === 'show') return; if (g.lockT > 0) return; if (g.cur.q && g.cur.q.ch && !W.CH.can(g, q)) return; if (!g.good(q)) return g.bad(q); if (g.p.st === 'dash') { g.cur.pend = (g.cur.pend || 0) + 1; q.on = 2; (g.dq = g.dq || []).push(q); return; } if (g.dash(q.x, q.y, function () { g.take(q); g.nextQ(); })) q.on = 2; };
  P.nextQ = function () { var g = this, q = (g.dq || []).shift(); if (!q) return; if (g.cur) g.cur.pend = (g.dq || []).length; g.dash(q.x, q.y, function () { g.take(q); g.nextQ(); }); };
  P.good = function (q) { var s = this.cur; if (s && s.q && s.q.ch) return q.on === 4 && q.o === 0; return s && s.q && s.i < s.q.t.length && s.q.t[s.i + (s.pend || 0)] && q.w === s.q.t[s.i + (s.pend || 0)][s.q.rv ? 1 : 0]; };
  P.take = function (q) {
    var g = this, s = g.cur; if (!s) return; var i = s.i, t = s.q.t[i]; s.i++; g.words.splice(g.words.indexOf(q), 1); var p = { x: q.x, y: q.y, z: q.z3 || 0 }; g.e.glows(p, 16, 5, '#ffe27a', .34, .7); g.e.sparks(p, 20, 8, '#ffd24a', .3); g.e.ring(p, 2.6, { c: '#fff0b0', m: .4 }); g.e.light({ x: p.x, y: p.y, z: p.z + 2 }, '#ffd97a', 22, 12, .4); W.fx(e0(g), 'star', { x: p.x, y: p.y, z: p.z + .3, s: 3.1, d: .42, r: .3, rv: .9, a: 1.05 }); g.shard(p); g.fly(q, i); g.dropW(q); if (s.q.ch) W.CH.took(g, s, i); else if (s.q.rv || /[a-z]/i.test(q.w)) W.say(W.wa(s.q.rv ? t[0] : q.w), null, .8);
    var pl = g.plates.filter(function (a) { return a.s === s && a.n === i; })[0]; if (pl) pl.grow(); s.hint = 0; s.t0 = g.t; if (s.onTake) s.onTake(g, s, i); if (s.i >= s.q.t.length) g.full(s);
  };
  P.bad = function (q) { var g = this, s = g.cur; q.sh = 1; s.miss++; g.stat.miss++; (s.wr = s.wr || []).push([s.i + (s.pend || 0), q.w]); if (s.q && s.q.ch) W.CH.bad(g, s, q); q.el.classList.remove('no'); void q.el.offsetWidth; q.el.classList.add('no'); g.e.ring({ x: q.x, y: q.y, z: .2 + (q.z3 || 0) }, 1.9, { c: '#ff8a5c', m: .35 }); g.blink(); g.nova.face('wow'); if (s.miss >= 2) s.hint = 1; };
  P.full = function (s) {
    var g = this; s.done = 1; g.words.slice().forEach(function (q) { g.e.glows({ x: q.x, y: q.y, z: q.z3 || 0 }, 5, 1.6, '#8fdcff', .25, .5); g.dropW(q); }); g.words = []; g.stat.ok++; if (!s.miss) g.stat.first++; g.stat.sen.push({ en: s.q.en, z: s.q.z, miss: s.miss, t: s.q.t, wr: s.wr || [], q: s.q }); g.nova.face('happy'); g.lit(s.q); g.after(.34, function () { W.sayT(s.q.a, function () { g.after(.5, function () { g.slotsOff(s); if (s.after) s.after(g, s); }); }, s.q.s); }); if (s.D) g.after(1.5, function () { g.tw(g.cam, 'D', g.D0, 1.3); }); if (s.onFull) s.onFull(g, s); g.e.pp.fl = Math.max(g.e.pp.fl, .22); g.ts = .28; g.tw(g, 'ts', 1, .24); g.e.shake(.16); W.fx(g.e, 'pillar', { x: g.p.x, y: g.p.y + 2.75, z: -.55, s: 6.4, d: 1.5, a: .95, g0: .9, g1: 1.02, hold: 1, ro: 9, dt: 1 }); g.hero.ckOn = 1; g.after(1.5, function () { g.hero.ckOn = 0; }); (g.dial = g.dial || new W.Dial(g)).go(g.p.x, g.p.y + 1.15, g.plates.filter(function (q) { return q.s === s; })); if (g.O.chime) g.O.chime(1.8);
  };
  /* 這一區的句子：從題庫拿，不重複 */
  P.pick = function () { if (this.demoQ) return this.demoQ; var g = this, b = W1BANK[g.o.g || 3][g.zone], u = g.used = g.used || {}, L; if (g.zone === 5) { g.b5 = g.b5 || b[Math.floor(Math.random() * b.length)]; g.i5 = g.i5 || 0; return g.b5[g.i5++ % g.b5.length]; } L = b.filter(function (q) { return !u[q.en]; }); if (!L.length) L = b; var q = L[Math.floor(Math.random() * L.length)]; u[q.en] = 1; return q; };

  /* ===== 每一格 ===== */
  P.step = function (dt0) {
    var g = this, p = g.p, e = g.e, h = g.hero, dt = dt0; if (g.stop > 0) { g.stop -= dt0; dt = dt0 * .06; } dt *= g.ts; g.dt = dt; g.t += dt; if (g.lockT > 0) g.lockT -= dt; if (g.bot) W.bot(g, dt); g.tween(dt); g.plats.forEach(function (q) { q.up(dt); }); g.plates.forEach(function (q) { q.up(dt); }); if (g.dial) g.dial.up(dt); if (g.arcs) g.arcs.up(dt); if (g.mode) g.mode(dt); else g.move(dt);
    /* 撞到字（跑過去、跳上去也算；操作示範的時候只能用手指點）*/
    if (p.st === 'play' && g.cur && !g.cur.bk && !g.cur.dun && !g.demoQ) g.words.forEach(function (q) { if (q.on !== 1 || g.t < q.t0 + .5) return; var dx = q.x - p.x, dy = q.y - p.y - .95; if (dx * dx + dy * dy < 1.15) { if (g.good(q)) { q.on = 2; g.stop = .05; p.sl = p.slm = .36; g.hero.cn++; g.arc(q.x - p.dir * .7, q.y); if (!p.on) { p.vy = 7; p.aj = 1; } g.take(q); } else if (!(q.bt > g.t)) { q.bt = g.t + 1.2; g.bad(q); } } });
    g.st.forEach(function (s) { if (!s.on && !s.done && p.x > s.x - (s.r || 5) && p.st === 'play') g.station(s); }); g.trig.forEach(function (q) { if (!q.on && p.x > q.x) { q.on = 1; q.f(g); } });
    var s = g.cur; if (s && !s.done && g.t - s.t0 > (s.q && s.q.ch ? 24 : 9)) s.hint = 1;
    g.coins.up(dt); g.foes.forEach(function (f) { f.up(dt); }); g.O.ups.forEach(function (f) { f(dt, g); }); if (g.gate) g.gate.up(dt); if (g.onTick) g.onTick(dt);
    /* 主角 */
    var ty = p.dir > 0 ? .86 : -.86; h.look += ((p.st === 'show' || p.st === 'dash' ? 0 : -13 * p.dir) - h.look) * Math.min(1, dt * 8); if (p.st === 'show' || p.look) ty = p.look === undefined ? .35 : p.look; h.yaw += (ty - h.yaw) * Math.min(1, dt * 16); h.sq *= Math.pow(.00001, dt); h.x = p.x; h.y = p.y; h.z = p.z || 0; h.root.visible = !(p.inv > 0 && p.st === 'play' && Math.floor(g.t * 14) % 2 && p.hurt); h.up(Math.max(dt, .0001), p.vx, p.vy); g.nova.up(dt, g);
    /* 世界彎的中心跟著主角 */
    B.px = p.x; B.py += ((p.on ? p.y : Math.min(B.py, p.y)) - B.py) * Math.min(1, dt * 4); W.bendUp(); S.uTm.value += dt * (g.frz > 0 ? .04 : 1); S.uHr.value.set(p.x, p.y, h.z, 0); W.lamp(e, p.x + 2, p.y, 17); g.camera(dt); W.fxUp(e, dt); e.step(dt); e.ppUp(dt0); g.hudUp(dt);
  };
  /* 答題的時候主角最高可以比鏡頭高多少：頭不可以躲到上面的句子格子後面 */
  P.roof = function () { var g = this, c = g.cam, e = g.e, asp = e.W / e.H, D = c.D * (asp < 1.25 ? Math.min(1.75, 1.25 / asp) : 1), b = g.H.sq ? g.H.sq.offsetTop + g.H.sq.offsetHeight : 0; return clamp(c.ly + 2 * D * Math.tan(c.fov * Math.PI / 360) * (.5 - (b + 14) / e.H) - 2.05, 1.2, 3.4); };
  P.camera = function (dt) { var g = this, c = g.cam, p = g.p, e = g.e, f = function (r) { return 1 - Math.exp(-dt * r); }; if (c.fn) return c.fn(dt, c); var asp = e.W / e.H, D = c.D * (asp < 1.25 ? Math.min(1.75, 1.25 / asp) : 1), up = g.cur && !g.cur.done ? g.roof() : 1.7, tx = p.x, ty = p.on ? (g.cur && !g.cur.done && p.y > c.y + up ? p.y - up : p.y) : p.y < c.y - .4 ? p.y : p.y > c.y + up ? p.y - up : c.y; c.vx += (p.dir * c.lx * (g.cur && !g.cur.done ? .25 : 1) - c.vx) * f(1.7); if (g.cur && !g.cur.done && g.cur.cc !== undefined) { tx = lerp(p.x, e.W / e.H < 1 ? g.cur.cp || g.cur.cc : g.cur.cc, .90); ty = g.cur.cy === undefined ? g.cur.gap[2] : g.cur.cy; } else if (g.cur && !g.cur.done && g.cur.c !== undefined) tx = lerp(p.x, g.cur.c, .55); c.x += (tx - c.x) * f(p.st === 'dash' ? 9 : 7); c.y += (ty - c.y) * f(p.on ? 4.2 : ty > c.y ? (g.cur && !g.cur.done ? 26 : 13) : 10); g.kick = (g.kick || 0) * Math.pow(.002, dt); var x = c.x + c.vx, sy = Math.sin(c.yaw), cy = Math.cos(c.yaw); e.look([x - sy * D, c.y + c.h + D * .085, cy * D], [x + sy * 1.2, c.y + c.ly + (c.up || 0), 0], c.fov + g.kick * 5, 1); e.pp.rad = Math.max(e.pp.rad, g.kick * .05); };
  P.draw = function (dt) { var g = this, x = g.p.x, i, q; for (i = 0; i < g.O.cull.length; i++) { q = g.O.cull[i]; var r = q.userData.x, v = Math.abs(B.ring) > .02 ? 62 : 46; q.visible = r[1] > x - v && r[0] < x + v; if (q.userData.grass && q.visible) q.geometry.instanceCount = Math.floor(q.geometry.userData.n * (g.e.q === 3 ? 1 : g.e.q === 2 ? .6 : .3)); } g.e.render(); g.labels(); };
  /* 字牌跟著 3D 的位置 */
  P.labels = function () {
    var g = this, e = g.e, W0 = e.W, H0 = e.H, L = [], top = g.topY || 150, it, i, k;
    var hx = g.hudR || 0, hb = g.hudB || 0, hy = hb + 38, zk = hx + '|' + hy + '|' + W0, zn = function (o) { return o.q.hz && o.q.hk === zk ? o.q.hz : 0; }, lf = function (o) { var z = zn(o); return hx && (z ? z === 1 : o.y < hb + o.h + 4) ? hx + o.w + 4 : o.w + 6; }, cy = function (o, y) { var z = zn(o), hy = hb + o.h + 4, top = (g.topY || 150) + o.h - 34; return clamp(y, z === 2 ? Math.max(top, hy) : top, Math.max(top, z === 1 ? hy - 1 : H0 - 26 - o.h)); };   /* hz ＝ 這個字住在左上角星幣的右邊（1）還是下面（2）：決定了就不換，不然會跳來跳去 */
    g.words.forEach(function (q) { if (q.on === 3) return; /* 睡著的選項：看不到、不佔位置 */ var s = e.scr(W.bend(V(q.x, q.y, .3 + (q.z3 || 0))), 0), a = clamp((g.t - q.t0) / .4, 0, 1), hw = (q.wd = q.wd || q.el.offsetWidth) / 2, hh = q.hh || 34, o = { q: q, a: a, w: hw, h: hh, x: 0, ix: s.x, iy: clamp(s.y, top + hh - 34, H0 - 26 - hh) }; o.y = cy(o, o.iy + (q.oy || 0) * .97); o.x = clamp(s.x + (q.ox || 0) * .97, lf(o), W0 - hw - 6); L.push(o); });
    /* 靠太近的字慢慢推開，一定不會疊在一起 */
    /* 2026-12-26：從上一格推開的位置接著推（不會抖）；一個頂到邊邊 ➜ 另一個多讓一點；推到沒有疊為止（以前只推 6 次，字多的時候 100 次有 1～11 次會疊到）*/
    var mx = function (o, d) { var x = o.x; o.x = clamp(x + d, lf(o), W0 - o.w - 6); return d - (o.x - x); }, my = function (o, d) { var y = o.y; o.y = cy(o, y + d); o.x = clamp(o.x, lf(o), W0 - o.w - 6); return d - (o.y - y); }, hit = 1;
    for (it = 0; it < 40 && hit; it++) for (hit = i = 0; i < L.length; i++) for (k = i + 1; k < L.length; k++) { var A = L[i], C = L[k], ox = A.w + C.w + 10 - Math.abs(A.x - C.x), oy = A.h + C.h + 8 - Math.abs(A.y - C.y), d, r; if (ox > 0 && oy > 0) { hit = 1; if (ox < oy * (it < 22 ? 1.6 : .5)) { d = (A.x <= C.x ? -1 : 1) * (ox * .5 + .4); r = mx(A, d); r = mx(C, -d - r); if (r) mx(A, -r); } else { d = (A.y <= C.y ? -1 : 1) * (oy * .5 + .4); r = my(A, d); r = my(C, -d - r); if (r) my(A, -r); } } }
    L.forEach(function (o) { var q = o.q; q.ox = o.x - o.ix; q.oy = o.y - o.iy; if (hit) q.hz = 0; else if (q.hk !== zk || !q.hz) { q.hz = o.y < hb + o.h + 4 ? 1 : 2; q.hk = zk; } });   /* 排不下 ➜ 重新選 */
    L.forEach(function (o) { var q = o.q, ht = !!(g.cur && g.cur.hint && g.good(q)); if (q.lx === undefined) { q.lx = o.x; q.ly = o.y; } q.lx += (o.x - q.lx) * .5; q.ly += (o.y - q.ly) * .5; q.sx = q.lx; q.sy = q.ly; q.el.style.transform = 'translate3d(' + (q.lx - o.w).toFixed(1) + 'px,' + (q.ly - o.h).toFixed(1) + 'px,0) scale(' + (Math.max(.01, U.back(o.a)) * (q.hot ? 1.08 : 1)).toFixed(3) + ')'; q.el.style.opacity = o.a > 0 ? 1 : 0; if (ht !== !!q.hot) { q.hot = ht; q.el.classList.toggle('hot', ht); } });
  };
  P.shard = function (p) { var i, c = lin('#ffe9a0'); for (i = 0; i < 12; i++) this.e.p(p.x + rnd(-.4, .4), p.y + rnd(-.4, .4), rnd(-.3, .3), rnd(-6, 6), rnd(-2, 7), rnd(-2, 3), rnd(.5, .9), rnd(.14, .34), c, 5, 14, .8); };
})();
