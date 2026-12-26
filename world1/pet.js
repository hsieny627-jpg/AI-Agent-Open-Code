/* world1/pet.js — 《World One》夥伴（老師 2026-12-25 給的 03 天翼星虎、04 銀河龍、05 雷電麒麟、06 火鳳凰）
   封面選一隻 ➜ 站在主角旁邊；冒險的時候跟著跑，腳下沒有路就飛；主角打倒怪獸 ➜ 夥伴接著打下一隻；排好一句 ➜ 夥伴放自己的大招；打石巨神 ➜ 每點對一個字一起出手；天上可以騎
   看題目的時候：站在主角後面，不出招、不動來動去（字永遠在最上面）
   立體檔 h/tig gdr kir phx（world1/_cre.py）、頭像 h/petp.webp。放在 gun.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, rnd = U.rnd, P = W.Game.prototype, PI = Math.PI, RD = W.RD, R2 = W.R2, HIP = .93, sin = Math.sin, a0 = V(), b0 = V();
  /* n 名字、c 顏色、s 跟著跑的時候多大、gap 離主角多遠、z 站多後面、up ＝ 飛在主角上面多高、h 頭多高、at 排好一句的大招 */
  var PT = W.PETS = {
    tig: { n: '天翼星虎', c: ['#c79bff', '#5fe0ff', '#ffb0e0'], s: .80, gap: 2.0, z: -1.15, lv: 1.19, em: 1.9 },
    gdr: { n: '銀河龍', c: ['#8fb0ff', '#c47bff', '#5fe8ff'], s: .68, gap: 2.2, z: -1.25, lv: .98, em: 1.9 },
    kir: { n: '雷電麒麟', c: ['#6fe6ff', '#ffe27a', '#ffffff'], s: .76, gap: 2.1, z: -1.15, lv: 1.40, em: 2.2 },
    phx: { n: '火鳳凰', c: ['#ffb23c', '#ff5a2a', '#ffe27a'], s: .60, gap: 1.5, z: -.95, lv: 1.15, up: 1.55, em: 1.1 }
  }, PL = W.PETL = ['tig', 'gdr', 'kir', 'phx'];
  function NO() {}
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem('w1_' + k); localStorage.setItem('w1_' + k, v); } catch (e) { } return null; }

  /* ===== 鳥怎麼飛（火鳳凰）：f ＝ 拍翅膀的節拍、k ＝ 拍多大、t ＝ 時間 ===== */
  W.flap = function (b, f, k, t) {
    ['L', 'R'].forEach(function (q) { var g = q === 'L' ? -1 : 1; b['w1' + q].rotation.set(g * (.14 + .60 * k * sin(f)), -g * (.05 + .10 * sin(f)), 0); b['w2' + q].rotation.x = g * (.08 + .30 * k * sin(f - .8)); b['w3' + q].rotation.x = g * (.04 + .28 * k * sin(f - 1.5)); b['w4' + q].rotation.x = g * (.02 + .22 * k * sin(f - 2.1)); b['la' + q].rotation.z = -1.15 + .05 * sin(f); b['lb' + q].rotation.z = -.5; b['lc' + q].rotation.z = -.6; });
    b.neck1.rotation.z = .10 + .04 * sin(f + 2); b.neck2.rotation.z = .03 * sin(f + 1.6); b.head.rotation.z = .24 - .06 * sin(f + 2); for (var i = 1; i < 6; i++) { b['t' + i].rotation.z = .09 * sin(t * 2.6 - i * .85) - .02; b['t' + i].rotation.y = .06 * sin(t * 1.7 - i * .7); }
  };
  /* 在地上：翅膀收起來一半（g ＝ 1 在地上、0 在飛）*/
  var fold = W.petFold = function (b, g, a, t) { if (!b.w1L || g < .01) return; ['L', 'R'].forEach(function (q) { var s = q === 'L' ? -1 : 1, r = b['w1' + q].rotation; r.x = lerp(r.x, s * (.98 + .07 * sin(a * 2) + .04 * sin(t * 1.6)), g); r.y = lerp(r.y, -s * .52, g); r = b['w2' + q].rotation; r.x = lerp(r.x, s * (.24 + .04 * sin(a * 2 - .7)), g); r = b['w3' + q].rotation; r.x = lerp(r.x, s * .12, g); r = b['w4' + q].rotation; r.x = lerp(r.x, s * .06, g); }); };

  /* ===== 夥伴 ===== */
  W.Pet = function (g, k) {
    var q = this, K = PT[k]; q.g = g; q.k = k; q.K = K; q.G = new T.Group(); q.I = new T.Group(); q.G.add(q.I); q.A = R2.cre(g, k, K.em, function (m, h) { q.m = m; q.h = h; m.children.forEach(function (o) { o.castShadow = false; }); });   /* 跟著跑的夥伴：影子用一塊軟軟的圓影（少 1 萬 1 千～1 萬 5 千個三角形）*/ q.bl = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), W.shm({ tr: 1, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uA;', u: { uA: .5 }, f: 'float r=length(vUv-.5)*2.;gl_FragColor=vec4(vec3(.02,.03,.08),smoothstep(1.,.12,r)*uA);' })); q.bl.material.polygonOffset = true; q.bl.material.polygonOffsetFactor = -3; q.bl.material.polygonOffsetUnits = -7600; q.bl.renderOrder = 2; q.bl.frustumCulled = false; q.bl.visible = false; g.e.S.add(q.bl); q.I.add(q.A); q.A.scale.setScalar(K.s); q.G.visible = false; g.e.S.add(q.G);
    q.x = g.p.x - K.gap; q.y = g.p.y; q.z = K.z; q.vx = 0; q.yw = -.3; q.a = q.f = q.t = 0; q.kr = 0; q.gr = 1; q.ap = 0; q.on = 0; q.rl = 0; q.pt = 0; q.at = null;
  };
  var PP = W.Pet.prototype;
  PP.kill = function () { var q = this; q.g.e.S.remove(q.G); q.g.e.S.remove(q.bl); q.g.hero.petOn = 0; q.dead = 1; };
  /* 嘴巴、胸口在哪裡（大招從這裡出去）*/
  PP.mouth = function (v) { var q = this, b = q.m && q.m.bn.head; if (!b) return v.set(q.x, q.y + 1, q.z); b.getWorldPosition(v); v.x += (Math.cos(q.yw) >= 0 ? 1 : -1) * .3 * q.K.s; return v; };
  /* 出現：腳下一圈魔法陣，從光裡面跳出來 */
  PP.show = function (big) {
    var q = this, g = q.g, p = g.p, K = q.K, c = K.c; q.on = 1; q.hop = 0; q.x = p.x - (p.dir || 1) * K.gap; q.vx = 0; q.y = p.y + (K.up || 0); q.z = K.z; q.yw = (p.dir || 1) > 0 ? -.3 : -(PI - .3); q.at = null;
    if (big) { W.mc(g, PL.indexOf(q.k) % 3, { x: q.x, y: q.y + (K.up ? -.2 : .04), z: q.z, s: 2.5, d: 1.3, lay: 1, rv: 1.6, a: 1 }); g.e.glows({ x: q.x, y: q.y + .8, z: q.z + .3 }, 26, 5, c[0], .34, .8); g.e.ring({ x: q.x, y: q.y + .7, z: q.z + .2 }, 2.4, { c: c[1], m: .5 }); W.fx(g.e, 'star', { x: q.x, y: q.y + .9, z: q.z + .4, s: 4.2, d: .5, rv: 1.1, a: 1 }); }
    else { g.e.glows({ x: q.x, y: q.y + .7, z: q.z + .3 }, 14, 3.5, c[0], .28, .6); }
  };
  PP.hide = function () { var q = this, g = q.g; if (!q.on) return; q.on = 0; q.at = null; if (q.G.visible && q.ap > .4) g.e.glows({ x: q.x, y: q.y + .7, z: q.z + .3 }, 10, 3, q.K.c[0], .26, .5); };
  /* 現在可不可以看到夥伴：坐交通工具、在天上、教學示範的時候先收起來 */
  PP.want = function () { var g = this.g, p = g.p; return !(g.trp || g.sky || g._how || g.rd || p.st === 'mode' || p.st === 'resc'); };
  PP.up = function (dt) {
    var q = this, g = q.g, p = g.p, K = q.K, m = q.m, b, want, tx, ty, gd, fly, sp, i, w; if (!m || q.dead) return; q.t += dt; b = m.bn; want = q.want();
    if (want !== !!q.on) { if (!want) q.hide(); else if (p.on || g._menu) q.show(q.t > 2 && !g._menu ? 0 : 1); }
    q.ap += ((q.on ? 1 : 0) - q.ap) * Math.min(1, dt * (q.on ? 9 : 16)); if (g.sky || g.trp || g._how) q.ap = 0; q.G.visible = q.ap > .03; q.bl.visible = false; g.hero.petOn = q.ap > .3; if (!q.G.visible) return;
    var d = p.dir || 1, quiz = g.cur && !g.cur.done && !g.sky, still = Math.abs(p.vx || 0) < .6 && p.on; q.rl = Math.max(0, q.rl - dt);
    if (q.at) q.atUp(dt);
    else {
      w = clamp((Math.abs(p.vx || 0) - 1) / 5, 0, 1); q.sd = (q.sd || 0) + (w - (q.sd || 0)) * Math.min(1, dt * 4); tx = p.x - d * K.gap * lerp(1, .52, q.sd);   /* 跑起來 ➜ 跟主角並排跑 */ if (g._menu) tx = p.x - (g.e.W / g.e.H < 1.1 ? .98 : K.up ? 1.55 : 1.62); else if (still && Math.abs(q.x - p.x) > 1.15 && Math.abs(q.x - p.x) < 3.0) tx = q.x;   /* 主角停下來 ➜ 夥伴也停，不要晃來晃去 */
      if (Math.abs(tx - q.x) > 15 || Math.abs(p.y - q.y) > 16) { q.x = tx; q.y = p.y + (K.up || 0); q.vx = 0; g.e.glows({ x: q.x, y: q.y + .7, z: q.z + .3 }, 12, 3.5, K.c[0], .28, .6); }
      q.vx += ((tx - q.x) * 34 - (q.vx - (still || g._menu ? 0 : p.vx || 0)) * 10.5) * dt; q.vx = clamp(q.vx, -28, 28); q.x += q.vx * dt; i = 0;
      gd = g._menu ? { y: p.y } : g.ground(q.x, Math.max(q.y, p.y) + .4, .5); fly = !!K.up || !gd || gd.y < p.y - 1.5 || (!p.on && p.y > gd.y + 1.1); q.fl = fly;
      ty = K.up ? p.y + (g._menu ? .60 : K.up) + .16 * sin(q.t * 2.1) : fly ? p.y + .12 + .12 * sin(q.t * 2.4) : gd.y; if (fly && !p.on && !g._menu) q.y += clamp(p.vy || 0, -14, 22) * .86 * dt; q.y += (ty - q.y) * Math.min(1, dt * (gd && q.y < gd.y && p.y > gd.y - .3 ? 26 : fly ? 6.5 : 15)); q.gr += ((fly ? 0 : 1) - q.gr) * Math.min(1, dt * 7); if (gd && q.y > gd.y - .3 && q.y < gd.y + 5) { i = 1 / (1 + Math.max(0, q.y - gd.y - (K.up || 0)) * .8); q.bl.visible = true; q.bl.position.set(q.x, gd.y + .025, q.z); q.bl.scale.set(2.5 * K.s * (2 - i), 1, 1.15 * K.s * (2 - i)); q.bl.material.uniforms.uA.value = .52 * i * q.ap * (K.up ? .7 : 1); }
      q.z += ((g._menu ? (g.e.W / g.e.H < 1.1 ? -1.15 : -.35) : K.z - (quiz ? .25 : 0)) - q.z) * Math.min(1, dt * 4); w = Math.abs(q.vx) > 1.6 ? (q.vx > 0 ? 1 : -1) : d; w = w > 0 ? -.30 : -(PI - .30); if (g._menu) w = K.up ? -.50 : -.60; q.yw += (w - q.yw) * Math.min(1, dt * 8);
    }
    /* 身體怎麼動 */
    sp = Math.abs(q.vx); i = clamp(Math.max(sp / 5.5, q.fl || q.at ? 1 : 0), 0, 1); q.kr += (i - q.kr) * Math.min(1, dt * 8); i = q.kr * q.kr * (3 - 2 * q.kr); q.a += dt * (6.2 + sp * .62); q.f += dt * (q.at ? 13 : K.up ? 7.4 : 6.6);
    if (q.k === 'phx') { W.flap(b, q.f, .85 + .25 * clamp(sp / 9, 0, 1), q.t); q.I.rotation.z = -.40 - clamp(sp * .012, 0, .16) + q.pt; q.I.position.y = -.05 * sin(q.f + .5); }
    else { W.gallop(b, q.a, q.f, i, q.t, 0); fold(b, q.gr * (q.at ? 0 : 1), q.a, q.t); q.I.rotation.z = q.pt + (q.fl && !q.at ? clamp((q.py === undefined ? 0 : (q.y - q.py) / Math.max(dt, .001)) * .035, -.4, .4) : 0); }
    q.py = q.y; q.pt *= Math.exp(-dt * 6); if (m.em) m.em.value = K.em * (1 + .10 * sin(q.t * 3) + 1.4 * q.rl);
    q.G.position.set(q.x, q.y, q.z); q.G.rotation.y = q.yw; i = q.ap * (q.ap > .98 ? 1 : 1 + .25 * sin(q.ap * PI)); q.G.scale.setScalar(Math.max(.001, i)); q.trail(dt, sp);
  };
  /* 跑的時候腳下、尾巴留下的光 */
  PP.trail = function (dt, sp) {
    var q = this, g = q.g, K = q.K, c = K.c, b = q.m.bn, n, v; if (g.e.q < 1) return; n = (q.at ? 60 : sp > 3 ? 20 : q.fl ? 12 : 3) * (g.e.q > 1 ? 1 : .5); if (Math.random() > dt * n) return;
    v = b[q.k === 'phx' ? pick(['t5', 't4', 'w3L', 'w3R']) : q.gr > .5 ? pick(['fcL', 'fcR', 'hdL', 'hdR']) : pick(['t5', 't4', 'fcL', 'hdR'])].getWorldPosition(a0); g.e.p(v.x, v.y, v.z, -q.vx * .1 + rnd(-.6, .6), rnd(.1, 1.1), rnd(-.2, .4), rnd(.4, .9), rnd(.10, .28), lin(pick(c)).multiplyScalar(1.3), q.k === 'phx' ? 4 : q.k === 'kir' ? 1 : pick([0, 3]), q.k === 'phx' ? -1.2 : .3, .8);
  };
  /* ===== 出招：撲過去（星虎、麒麟、鳳凰）或原地噴光（銀河龍）；到了那一刻叫 f() ===== */
  PP.atk = function (x, y, f) { var q = this; if (!q.on || q.at || q.ap < .8 ) return false; q.at = { t: 0, x0: q.x, y0: q.y, z0: q.z, x: x, y: y, f: f, h: 0, d: x >= q.x ? 1 : -1 }; q.rl = 1; return true; };
  PP.atUp = function (dt) {
    var q = this, g = q.g, a = q.at, d = q.k === 'gdr' ? .30 : .24, u, e; a.t += dt; u = clamp(a.t / d, 0, 1); e = u * u * (3 - 2 * u); q.fl = true; q.gr += (0 - q.gr) * Math.min(1, dt * 14); q.yw += ((a.d > 0 ? -.12 : -(PI - .12)) - q.yw) * Math.min(1, dt * 16);
    if (q.k === 'gdr') { q.y += ((a.y0 + .55) - q.y) * Math.min(1, dt * 8); q.vx = 0; q.pt = lerp(q.pt, .16, Math.min(1, dt * 12)); }
    else { q.x = lerp(a.x0, a.x - a.d * .9, e); q.y = lerp(a.y0, a.y - (q.K.up ? .1 : .75), e) + sin(u * PI) * .9; q.z = lerp(a.z0, -.45, e); q.vx = a.d * 14; q.pt = lerp(.35, -.35, u); }
    if (u >= 1 && !a.h) { a.h = 1; q.strike(a.x, a.y, 1); if (a.f) a.f(); }
    if (a.t > d + (q.k === 'gdr' ? .34 : .16)) { q.at = null; q.vx *= .3; }
    if (q.k === 'gdr') { if (!q.bm) q.bm = new W.Beam(g, q.K.c[1], '#ffffff'); if (u > .55) { q.mouth(a0); b0.set(a.x, a.y, 0); var w = clamp((a.t - d * .55) / .10, 0, 1) * clamp((d + .34 - a.t) / .14, 0, 1); q.bm.set(a0, b0, .26 * w, 1.1 * w); } }
  };
  /* 打到的那一刻：每一隻不一樣 */
  PP.strike = function (x, y, s) {
    var q = this, g = q.g, e = g.e, c = q.K.c, i; s = s || 1;
    if (q.k === 'tig') { for (i = -1; i < 2; i++) W.fx(e, 'slash', { x: x + i * .34 * s, y: y + i * .12, z: .35, s: 3.9 * s, d: .34, r: -.75 + i * .10, fx: i ? 0 : 1, a: 1.05, g0: .85, g1: 1.15, dt: .04 * (i + 1) }); }
    else if (q.k === 'kir') { W.fx(e, 'bolt', { x: x, y: y + 1.5 * s, z: .3, s: 5.4 * s, d: .34, r: rnd(-.3, .3), a: 1.25, g0: .9, g1: 1.05 }); W.fx(e, 'bolt', { x: x + .3, y: y + .2, z: .35, s: 3.2 * s, d: .40, r: rnd(1.2, 1.9), a: 1.0, dt: .05 }); for (i = 0; i < 16; i++) e.p(x, y, .2, rnd(-8, 8), rnd(-2, 9), rnd(-1, 2), rnd(.2, .5), rnd(.10, .2), lin(pick(c)).multiplyScalar(1.6), 1, 6, .8); }
    else if (q.k === 'phx') { W.fx(e, 'feather', { x: x, y: y, z: .3, s: 4.4 * s, d: .5, rv: 1.6, a: 1.1, g0: .7, g1: 1.15 }); for (i = 0; i < 20; i++) e.p(x + rnd(-.4, .4), y + rnd(-.4, .4), rnd(-.2, .3), rnd(-4, 4), rnd(0, 6), rnd(-1, 1.5), rnd(.4, .9), rnd(.3, .7), lin(pick(c)).multiplyScalar(1.2), 4, -2, 1.4); }
    else { W.fx(e, 'clock', { x: x, y: y, z: .1, s: 3.6 * s, d: .5, rv: 2.4, a: .8 }); for (i = 0; i < 18; i++) e.p(x, y, .2, rnd(-6, 6), rnd(-4, 7), rnd(-1, 2), rnd(.4, .9), rnd(.12, .32), lin(pick(c)).multiplyScalar(1.5), pick([0, 3]), 1, 1); }
    W.fx(e, 'star', { x: x, y: y, z: .4, s: 3.4 * s, d: .42, rv: 1.2, a: 1.05 }); e.ring({ x: x, y: y, z: .2 }, 2.4 * s, { c: c[0], m: .4 }); e.light({ x: x, y: y, z: 2 }, c[0], 20, 11, .35);
  };
  /* 排好一句 ➜ 夥伴的大招：腳下魔法陣，跳到主角前面，連打三下 */
  PP.cast = function () {
    var q = this, g = q.g, p = g.p, x = p.x, y = p.y, d = p.dir || 1, n = 0; if (!q.on || q.ap < .8 || q.at || g.sky || g.trp) return false; W.mc(g, PL.indexOf(q.k) % 3, { x: q.x, y: q.y + (q.K.up ? -.4 : .04), z: q.z, s: 2.2, d: .9, lay: 1, rv: 2, a: 1 }); q.rl = 1.4;
    q.atk(x + d * 3.6, y + 2.6, function () { [[4.9, 3.7], [6.1, 2.3]].forEach(function (o, i) { g.after(.13 * (i + 1), function () { if (g.sky || g.trp) return; q.strike(x + d * o[0], y + o[1], 1.15); n++; }); }); }); return true;
  };

  /* ===== 接進遊戲 ===== */
  P.petSet = function (k, big) { var g = this; if (!PT[k]) k = PL[0]; if (g.pet && g.pet.k === k) return g.pet; if (g.pet) g.pet.kill(); g.petk = k; g.pet = new W.Pet(g, k); if (big) g.pet.t = 0; RD.pet.lv = PT[k].lv; RD.pet.pp = [k]; return g.pet; };
  var ST0 = P.step; P.step = function (dt) { var g = this; ST0.call(g, dt); if (g.pet && !g.hold) { g.pet.up(Math.min(dt, .05) * (g.ts === undefined ? 1 : Math.max(.35, g.ts))); var q = g.pet; if (q.bm && !g.mnt && (!q.at || !q.on || q.ap < .5)) q.bm.o.visible = false; /* 銀河龍噴光噴到一半被大招打斷 ➜ 光線要收掉（以前會留一條細線）*/ } };
  var BG0 = P.begin; P.begin = function () { var g = this, r = BG0.apply(g, arguments); if (!g.pet && g.o.pet !== 0) g.petSet(PT[g.o.pet] ? g.o.pet : PT[LS('pet')] ? LS('pet') : pick(PL), 1); return r; };   /* 沒有經過封面（測試）也要有夥伴 */
  var EN0 = P.enter; P.enter = function (z) { var g = this, r = EN0.call(g, z), q = g.pet; if (q) { q.at = null; q.x = g.p.x - q.K.gap; q.y = g.p.y + (q.K.up || 0); q.vx = 0; } return r; };
  /* 主角打倒一隻 ➜ 旁邊還有 ➜ 夥伴接著打（夥伴打倒的不會再接下去）*/
  var FD0 = W.Foe.prototype.die; W.Foe.prototype.die = function (b) {
    var f = this, g = f.g, q = g.pet, was = f.on; FD0.call(f, b); if (!was || !q || q.kl || f.gold || !q.on) return; if (q.mt) { q.strike(f.x, f.y + (f.k === 'bug' ? .55 : 0), .9); return; }
    var n = null, m = 7.5; g.foes.forEach(function (o) { var d = Math.abs(o.x - f.x); if (o.on && !o.gold && d < m && Math.abs(o.y - f.y) < 4) { m = d; n = o; } }); if (!n) return;
    g.after(.16, function () { if (!n.on) return; q.atk(n.x, n.y + (n.k === 'bug' ? .55 : 0), function () { if (!n.on) return; q.kl = 1; try { n.die(0); } finally { q.kl = 0; } }); });
  };
  /* 排好一句（打石巨神的時候不搶主角的大招）*/
  var FU0 = P.full; P.full = function (s) { var g = this, r = FU0.call(g, s), q = g.pet; if (q && !q.mt && !(s && s.bs) && !g.sky && !g.vk) g.after(.55, function () { if (g.p.st === 'play' && !g.trp && !g.sky) q.cast(); }); return r; };
  /* 打石巨神：每點對一個字，夥伴也一起出手 */
  var WV0 = P.wave; P.wave = function (x, y, b, f) { var g = this, q = g.pet, r = WV0.apply(g, arguments); if (q && q.on && !q.mt && b && b.core) g.after(.12, function () { var c = b.core(); q.rl = 1; if (q.k === 'gdr') { q.atk(c.x, c.y, NO); return; } g.after(.10, function () { q.strike(c.x + rnd(-.7, .7), c.y + rnd(-.5, .7), 1.1); }); }); return r; };

  /* ===== 天上騎著飛 ===== */
  RD.pet = {
    n: '夥伴', lv: 1.2, sy: -HIP + .06, ps: 'ride', vw: 'back', lk: PI / 2 - .30, sd: -.16, hx: .5, mk: function (g) {
      var k0 = g.petk || PL[0], K = PT[k0], G = new T.Group(), I = new T.Group(), A, a = 0, f = 0, k = 0, lo = 0, st = 0, hoof = []; G.add(I); RD.pet.n = K.n; RD.pet.lv = K.lv;
      A = R2.cre(g, k0, K.em + .1, function (m, h, A) { A.position.set(-h.seat[0], -h.seat[1] + (k0 === 'phx' ? .10 : 0), 0); hoof = (k0 === 'phx' ? ['t5', 't4', 'w4L', 'w4R'] : ['fcL', 'fcR', 'hdL', 'hdR']).map(function (n) { return m.bn[n]; }); }); I.add(A);
      return { G: G, view: NO, up: function (dt, t, p) {
        var m = A.m, z = g.sky, w = g.O === g.vt && p[1] < W.VAT.y + 2.1 ? 0 : 1, sp = z && z.ph === 'q' ? .72 : 1 + (z && z.bo ? z.bo * .5 : 0), i, q; if (!m) return; k += clamp(w - k, -dt * 2.4, dt * 2.4); a += dt * 9.2 * sp; f += dt * 6.0 * sp; lo += ((z && z.ph === 'q' ? 1 : 0) - lo) * Math.min(1, dt * 3);
        if (k0 === 'phx') { W.flap(m.bn, f, lerp(.95, .6, lo), t); I.rotation.z = -.26; } else W.gallop(m.bn, a, f, k * k * (3 - 2 * k), t, lo); if (m.em) m.em.value = K.em * (1.05 + .12 * sin(t * 3));
        st += dt * (g.e.q > 1 ? 50 : 24) * k; while (st > 1) { st -= 1; i = Math.floor(Math.random() * 4); q = hoof[i].getWorldPosition(a0); g.e.p(q.x, q.y - .05, q.z, rnd(-3, -.6) * Math.cos(G.rotation.y), rnd(-.9, .3), rnd(-.3, .3) + 3 * sin(G.rotation.y), rnd(.5, 1.1), rnd(.12, .32) * (k0 === 'phx' ? 1.8 : 1), lin(pick(K.c)).multiplyScalar(1.35), k0 === 'phx' ? 4 : k0 === 'kir' ? pick([1, 3]) : pick([0, 3, 3]), 0, .6); }
      } };
    }
  }; RD.pet.pp = [PL[0]]; W.RIDES.push('pet');

  /* ===== 封面：選一隻夥伴 ===== */
  var MN0 = W.menu; W.menu = function (g) {
    var r = MN0.call(W, g), m = g._menu, k = PT[g.o.pet] ? g.o.pet : PT[LS('pet')] ? LS('pet') : pick(PL), R; if (!m) return r; css();
    R = document.createElement('div'); R.className = 'rw pe'; R.innerHTML = '<span>夥伴</span>'; PL.forEach(function (n, i) { var b = document.createElement('button'); b.className = 'pb' + (n === k ? ' on' : ''); b.setAttribute('aria-label', PT[n].n); b.innerHTML = '<i style="background-image:url(' + W.root + 'world1/h/petp.webp);background-position:' + (i * 100 / 3) + '% 0"></i><b>' + PT[n].n + '</b>'; b.onclick = function () { if (g.petk === n) return; LS('pet', n); g.petSet(n, 1); [].forEach.call(R.querySelectorAll('.pb'), function (x) { x.classList.toggle('on', x === b); }); }; R.appendChild(b); });
    m.querySelector('.bx').insertBefore(R, m.querySelector('.go')); g.petSet(k, 1); return r;
  };
  var CS = 0; function css() {
    if (CS) return; CS = 1; var s = document.createElement('style'); s.textContent = '.w1m .pe{flex-wrap:nowrap;gap:calc(1.1*var(--u))}.w1m .pe span{display:none}.w1m .pb{width:calc(10.9*var(--u));padding:0;border:0;background:none;display:block}.w1m .pb i{display:block;width:calc(8.8*var(--u));height:calc(8.8*var(--u));margin:0 auto;border-radius:50%;border:3px solid rgba(160,210,255,.65);background-size:400% 100%;background-color:#10245c;box-sizing:border-box}.w1m .pb b{display:block;font-size:calc(2.75*var(--u));line-height:1.2;margin-top:calc(.35*var(--u));color:#fff3cf;text-shadow:0 0 4px #0a1536,0 0 4px #0a1536,0 2px 3px #0a1536;white-space:nowrap}.w1m .pb.on i{border-color:#ffe27a;box-shadow:0 0 0 3px #ffb52a,0 0 calc(2.4*var(--u)) rgba(255,205,70,.9)}.w1m .pb.on b{color:#ffe27a}' +
      '.w1m .hc{height:calc(18.6*var(--u))}.w1m .bx{gap:calc(1.35*var(--u))}.w1m .bx .go{height:calc(10.6*var(--u))}.w1m #w1g .pk{height:calc(7.2*var(--u))}@media (max-aspect-ratio:10/11){.w1m .pb{width:calc(15.5*var(--u))}.w1m .pb i{width:calc(12.4*var(--u));height:calc(12.4*var(--u))}.w1m .pb b{font-size:calc(3.7*var(--u))}}'; document.head.appendChild(s);
  }
})();
