/* world1/tire.js — World One：⚡ 用完 ＝ 不能動（老師 2026-12-26 訊息 69：「如果學生完全沒有能量，就無法移動，也沒有任何能力，這個時候最容易受到攻擊」）
   規則（要跟開始以前的秒懂動畫一樣）：
   ・跑、跳、飛會用掉 ⚡（RUN 一秒、JUMP 一次）；想答案、站著、天上、地宮、坐交通工具、騎夥伴、變身的時候不扣
   ・⚡ 0 ➜ 主角蹲下、世界變灰、左右和跳的按鈕變暗，不能走、不能打；三隻機械怪從兩邊慢慢圍過來 ➜ 馬上出一句「充電題」
   ・點對一個字 ➜ 那個字變成光飛進 ⚡，怪獸退後一步；整句排好 ➜ POWER UP!，一圈光把怪獸全部打倒，站起來繼續跑
   ・太慢（WAIT 秒都沒有答對一個字）➜ 一隻撲過來，扣一格血；點錯 ➜ 跟以前一樣扣血、掉進地宮
   ・一局剛開始 ⚡ ＝ 0 ➜ 先答一句才能出發（這一次沒有怪獸，也不寫 NO ENERGY!）
   ・⚡ 只有「能不能動」；成績和位階看一共得到的 ⚡（D.pt），走路不會扣成績
   🔒 想答案的時候畫面不震、怪獸不蓋住字（字都在上面，怪獸在地上）
   量測、拍照（man=1）平常關掉，網址加 tire=1 才開。放在 rank.js 後面、one.js 前面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, S = W.sh, RK = W.RK, EN = W.EN, P = W.Game.prototype;
  var C = W.TIRE = { run: 5, jump: 3, wait: 18, again: 14, near: 7 };

  /* 現在是不是「自己在地上跑」（只有這個時候才會用掉 ⚡）*/
  function walk(g) { var p = g.p; return !!(g.run && !g.over && !g._how && !g.demoQ && !g._menu && !g.away() && !(g.cur && !g.cur.done) && !g.nmA && p.st === 'play' && !g.mode && !(g.gi > 0) && !g.mnt && !g.mcn && !g.duel); }
  /* 前面幾公尺以內就有題目、大門 ➜ 讓學生走到那裡 */
  function ahead(g, m) { var x = g.p.x; return (g.st || []).some(function (s) { var d = s.x - (s.r || 5) - x; return !s.on && !s.done && d > -1 && d < m; }) || !!(g.gate && !g.gate.on && g.gate.x - x > -1 && g.gate.x - x < m + 2); }
  function pads(g, v) { g.H.pad.classList.toggle('zz', !!v); g.H.j.classList.toggle('zz', !!v); }
  function nudge(g) { var k = g.tz, d = g.H.en; if (g.t < (k.nd || 0)) return; k.nd = g.t + .9; if (d) { d.classList.remove('nd'); void d.offsetWidth; d.classList.add('nd'); } if (g.cur && g.cur.chg) g.cur.hint = 1; }

  /* ===== 三隻機械怪慢慢圍過來 ===== */
  function foes(g) {
    var k = g.tz, p = g.p, O = g.O, L = k.L = g.foes.filter(function (f) { return f.on && !f.gold && Math.abs(f.x - p.x) < 7; }).slice(0, 3), i, d, x, R = [[1, 2.5], [-1, 2.3], [1, 3.8]];
    for (i = 0; i < 3; i++) { d = R[i][0]; x = p.x + d * rnd(8.5, 10.5); var h = O.top(p.x + d * R[i][1]), h2 = O.top(x), gd = h > -900 && Math.abs(h - p.y) < 1.4 && h2 > -900 && Math.abs(h2 - p.y) < 3 && O.top((x + p.x) / 2) > -900, f = L[i]; if (!f) { f = new W.Foe(g, [gd && i !== 2 ? 'bug' : 'fly', x, -1e9, 1e9, p.y + .72, 0]); g.foes.push(f); L[i] = f; } else if (f.k === 'fly') f.by = f.y; f.tz = { d: L[i].x < p.x ? -1 : 1, r: R[i][1], pu: 0, q: 0, i: i, by: p.y + .72 }; f.a = -1e9; f.b = 1e9; f.sp = 0; f.nc = 1; }
    var n = [0, 0]; L.forEach(function (f) { var j = f.tz.d > 0 ? 0 : 1; f.tz.r = (j ? 2.1 : 2.4) + 1.35 * n[j]++; });
  }
  function foeUp(g, dt) {
    var k = g.tz, p = g.p, L = k.L, a, i; if (!L || !L.length) return; if (k.st === 2 && !g.lockT) { k.at -= dt; if (k.at <= 0) { a = L.filter(function (f) { return f.on; })[0]; k.at = C.again; if (a) a.tz.q = .001; } }
    L.forEach(function (f) {
      if (!f.on || !f.tz) return; var z = f.tz, x, v, o = 0; z.pu = Math.max(0, z.pu - dt * .22); x = p.x + z.d * (z.r + z.pu + .22 * Math.sin(g.t * 1.6 + z.i * 2));
      if (z.q) { z.q += dt; if (z.q < .45) o = .7 * z.q / .45; else if (z.q < .60) o = lerp(.7, -z.r + .72, (z.q - .45) / .15); else o = lerp(-z.r + .72, 0, clamp((z.q - .60) / .5, 0, 1)); if (z.q > .60 && !z.h) { z.h = 1; bite(g, f); } if (z.q > 1.1) { z.q = 0; z.h = 0; } if (f.m) f.m.em.value = 1.5 + (z.q && z.q < .62 ? 7 * z.q / .45 : 0); /* 撲過來以前眼睛、裂縫先發亮 */ }
      v = z.q ? 1e3 : clamp((x - f.x) * 1.7, -2.7, 2.7); v = z.q ? (x + z.d * o - f.x) : v * dt; f.x += v; f.dir = -z.d; f.sp = 0; f.ph += Math.abs(v) * 4.6; if (f.k !== 'bug') f.by += (z.by - f.by) * Math.min(1, dt * 1.6); f.G.position.x = f.x;
    });
  }
  /* 被咬一下：扣一格血；畫面不震 */
  function bite(g, f) { var p = g.p, k = g.tz; if (k.st !== 2 || g.away()) return; W.fx(g.e, 'bolt', { x: p.x, y: p.y + .9, z: .3, s: 3.6, d: .28, r: rnd(0, 6), a: 1, ro: 9 }); g.e.sparks({ x: p.x, y: p.y + .9, z: .4 }, 18, 6, '#ff8a5c', .26); p.hu = .42; g.dmg(1); }

  /* ===== ⚡ 0 ===== */
  function tire(g) {
    var k = g.tz, first = !k.n, p = g.p; k.n++; k.st = 1; k.at = C.wait; k.L = []; g.relax(); g.tip(''); g.H.nv.classList.remove('on'); if (g.sp) g.supEnd(); p.vx = 0; p.gl = 0; pads(g, 1); if (g._rkU) RK.drop(g); if (g._cb) { if (g._cb.parentNode) g._cb.parentNode.removeChild(g._cb); g._cb = null; }   /* GOOD! 還在 ➜ 收掉，兩個大字不可以疊在一起 */
    if (!first) { g.wow('沒有能量！'); W.say('world1/wa/noen.mp3', null, 1.1); g.tw(S.uGy, 'value', .62, .7); g.nova.face('wow'); foes(g); g.e.ring({ x: p.x, y: p.y + .1, z: 0 }, 2.2, { c: '#7f8fb8', m: .6 }); }
    g.after(first ? .20 : 1.30, function () { if (k.st === 1 && !g.over && !g.away()) ask(g, first); });
  }
  function ask(g, first) {
    var k = g.tz, p = g.p, m = p.y, i, h; for (i = -1; i < 10; i++) { h = g.O.top(p.x + i); if (h > -900 && h < p.y + 5) m = Math.max(m, h); } h = clamp(m - p.y - .4, 0, 1.7); k.st = 2; g.tw(g.cam, 'up', .9, .9);
    g.station({ x: p.x, r: 99, c: p.x + (first ? 3.9 : 2.8), w: first ? 10.2 : 9.2, cc: p.x + (first ? 3.4 : 2.3), cp: p.x + 1.5,   /* 有怪獸的時候鏡頭往左一點，左邊那一隻才看得到 */
      cy: p.y + h * .55, by: p.y + h, y: 2.35, D: 10.6, dun: 1, chg: 1, done: 0, first: first ? 1 : 0,
      onTake: function (g) { k.at = Math.max(k.at, C.wait * .7); (k.L || []).forEach(function (f) { if (f.tz) f.tz.pu = Math.min(3.2, f.tz.pu + 1.5); }); g.e.ring({ x: p.x, y: p.y + .1, z: 0 }, 2.6, { c: '#ffd257', m: .45 }); g.e.glows({ x: p.x, y: p.y + .9, z: .2 }, 10, 2.6, '#ffe27a', .3, .6); },
      onFull: function (g) { go(g); }, after: function (g) { g.tw(g.cam, 'up', 0, 1.2); } });
  }
  /* 充滿 ➜ 站起來：顏色回來、一圈光把怪獸全部打倒 */
  function go(g) {
    var k = g.tz, p = g.p, L = k.L || [], n = k.n; k.st = 0; k.L = []; pads(g, 0); g.tw(S.uGy, 'value', 0, .5); p.lt = 0; p.inv = Math.max(p.inv, 1.2); p.hurt = 0; g.e.ring({ x: p.x, y: p.y + .2, z: 0 }, 7, { c: '#ffe27a', m: .55, rx: 1.35 }); g.after(.30, function () { if (g.H.sq) g.wow('充滿能量！'); });   /* 整句中文先出來，大字才會放在它下面 */ g.nova.face('happy');
    L.forEach(function (f, i) { f.tz = 0; g.after(.10 + .12 * i, function () { if (f.on) f.die(0); }); }); return n;
  }
  function end(g) { var k = g.tz; if (!k || !k.st) return; k.st = 0; pads(g, 0); g.tws = g.tws.filter(function (w) { return w.o !== S.uGy; }); S.uGy.value = 0; (k.L || []).forEach(function (f) { f.tz = 0; if (f.on) { f.on = 0; f.G.visible = false; } }); k.L = []; }

  /* ===== 接進 World One ===== */
  function fresh(g) { var o = g.o.tire; end(g); g.tz = { use: o === undefined ? 1 : +o ? 1 : 0, st: 0, n: 0, L: [] }; }
  var BG = P.begin; P.begin = function () { var r; fresh(this); r = BG.apply(this, arguments); EN.bar(this); RK.zero(this); this.tz.n = 0; if (this.hlo) this.hlo.o.visible = false; return r; };
  var ET = P.enter; P.enter = function (z) { var g = this, r; end(g); r = ET.apply(g, arguments); if (!g.lapGo && g.H.en) { RK.zero(g); if (g.tz) g.tz.n = 0; } g.hudW = 0; return r; };
  var DV = P.dive; P.dive = function () { end(this); return DV.apply(this, arguments); };
  var ST = P.station; P.station = function (s) { var g = this, k = g.tz; if (k && k.st && !s.chg && !s.dun) return; if (g._rkU) RK.drop(g); return ST.call(g, s); };   /* 沒有 ⚡ 的時候不開始別的題目 */
  var MV = P.move; P.move = function (dt) {
    var g = this, p = g.p, I = g.in, k = g.tz, c, jb, a, d, lo; if (!k || !k.use || g._how) return MV.call(g, dt);
    if (k.st) { if (I.l || I.r || I.jb > 0) nudge(g); a = [I.l, I.r, I.j]; I.l = I.r = I.j = 0; I.jb = 0; p.inv = Math.max(p.inv, .15); p.hurt = 0; if (p.on) p.lt = .12; MV.call(g, dt); I.l = a[0]; I.r = a[1]; I.j = a[2]; if (p.on) { p.dir = 1; if (g.hero.st === 'land') g.hero.ts = Math.min(g.hero.ts, .05); } return; }
    c = walk(g); jb = I.jb > 0; MV.call(g, dt); if (!c || p.st !== 'play') return;
    d = Math.abs(p.vx) > 2 ? C.run * dt : 0; if (jb && I.jb === 0) d += C.jump; lo = !p.on || !p.wk || p.wk.mv || p.wk.frag || ahead(g, C.near) ? 1 : 0;
    if (d || lo) { g.en = Math.max(lo, g.en - d); g.enV = Math.max(g.orbs && g.orbs.length ? 0 : lo, g.enV - d); }   /* 快到題目了、還在空中 ➜ 留最後 1 ⚡，讓學生走得到 */
    if (g.en <= 0) tire(g);
  };
  /* 沒有 ⚡ ➜ 點字不用衝過去：字自己變成光飛進主角 */
  var TP = P.tap; P.tap = function (q) { var g = this, s = g.cur; if (!s || !s.chg || s.done) return TP.call(g, q); if (q.on !== 1 || g.lockT > 0 || g.p.st !== 'play') return; if (!g.good(q)) return g.bad(q); q.on = 2; g.take(q); };
  var HF = P.hitFoe; P.hitFoe = function (x, y) { if (this.tz && this.tz.st) { return 0; } return HF.call(this, x, y); };
  var HS = P.hitSign; P.hitSign = function (x, y) { if (this.tz && this.tz.st) return 0; return HS.call(this, x, y); };

  /* ===== 位階：升上去的時候當場拿到那一階的東西 ===== */
  P.rkCalm = function () { var g = this, k = g.tz; return walk(g) && !(k && k.st) && !(g._ww && g._ww.parentNode) && !g._cb && g.t > (g.sayT || 0) && !ahead(g, 12); };
  P.rkGo = function (i, jump) {
    var g = this, p = g.p, e = g.e, c = RK.L[i].c, j, n = 0, at = function (q) { q.x = p.x; q.y = p.y + 2.75; };
    W.fx(e, 'pillar', { x: p.x, y: p.y + 2.75, z: -.55, s: 6.4, d: 1.6, a: .8, g0: .9, g1: 1.02, hold: 1, ro: 9, dt: 1, c: c, at: at }); e.ring({ x: p.x, y: p.y + .1, z: 0 }, 3.4, { c: c, m: .6 }); g.nova.face('happy');
    for (j = i - jump + 1; j <= i; j++) (function (j) { g.after(.35 + .55 * n++, function () { give(g, j); }); })(j);
  };
  function give(g, j) {
    var p = g.p, q = g.pet; if (g.over || g.away() || !g.run) { g.rkL = (g.rkL || []).concat(j); return; }
    if (j === 2 && !g.el) g.giveW(g.forceW || g.bgW.take(), p.x + .9, p.y); else if (j === 3 && !g.wgk) g.giveF(g.forceF || g.bgF.take(), p.x, p.y); else if (j === 4 && q && q.on) { g.e.ring({ x: q.x, y: q.y + .4, z: 0 }, 3, { c: '#ffd257', m: .6 }); W.fx(g.e, 'star', { x: q.x, y: q.y + .7, z: .2, s: 4.6, d: .6, rv: 1, a: .9 }); q.cast(); } else if (j === 5 && !g.sp && !(g.gi > 0)) g.supGo('mech', { a: p.x, b: p.x + 70 }); else if (j === 6) W.fx(g.e, 'star', { x: p.x, y: p.y + 1.3, z: .3, s: 5.4, d: .7, rv: .8, a: .9 });
  }
  /* 升階的字還在 ➜ 武器、翅膀的名字不另外寫；別的大字等它走了再出來 */
  var WO = P.wow; P.wow = function (t) { var g = this, n = String(t).replace(/！$/, ''), k; if (!g._rkU) return WO.call(g, t); for (k in W.WP) if (W.WP[k].n === n) return; for (k in W.FW) if (W.FW[k].n === n) return; g.after(Math.max(.05, g.rkT + .1), function () { if (!(g.cur && !g.cur.done) && !g.away() && !g.over) WO.call(g, t); }); };
  /* 戰神：背後一圈金色的時鐘神環（柔和）*/
  function halo(g, dt) {
    var on = g.rkI >= 6 && !g._menu && !g._how && !g.mcn && !g.mnt && !(g.gi > 0) && g.hero.root.visible, s = g.hlo, e = g.e, h = g.hero, b, z; if (!on) { if (s) { s.o.visible = false; g.hlK = 0; } return; }
    if (!s) { s = g.hlo = W.spr(e, 'clk', 0, { x: 0, y: 0, z: 0, d: 9e5 }); e.spL.splice(e.spL.indexOf(s), 1); s.m.depthTest = true; s.o.renderOrder = 2; } g.hlK = Math.min(1, (g.hlK || 0) + dt * 1.4); g.hlT = (g.hlT || 0) + dt; b = h.at('bk'); z = 2.05 * (.6 + .4 * g.hlK);
    s.o.visible = true; s.o.position.set(b.x, b.y + .10, (h.z || 0) - .46); s.o.quaternion.copy(e.cam[0].quaternion); s.o.rotateZ(g.hlT * .16); s.o.scale.set(z * 1.333, z, 1); s.m.uniforms.uA.value = .50 * g.hlK;
  }

  /* ===== 每一格 ===== */
  var SP = P.step; P.step = function (dt) {
    var g = this, k = g.tz, b, d; SP.call(g, dt); if (!k || g.dead) return; if (k.st && (g.over || !g.run || g.trp || g.vk || g.sky)) end(g); if (k.L && k.L.length) foeUp(g, g.dt || 0); d = g.H.en; b = g.H.rk; if (!d || !b) return;
    if (b._d !== d.style.display) b._d = b.style.display = d.style.display; if (b._v !== d.style.visibility) { b._v = b.style.visibility = d.style.visibility; } g.rkLow = k.use && g.run && !g.over; RK.up(g, dt); halo(g, dt);
    if (g.rkL && g.rkL.length && g.rkCalm() && !g._rkU) { b = g.rkL.shift(); give(g, b); }
  };
  W.tireState = function (g) { var k = g.tz || {}; return { use: k.use, st: k.st, n: k.n, en: g.en, pt: g.pt, rk: g.rkI, L: (k.L || []).filter(function (f) { return f.on; }).length, gy: S.uGy.value, zz: g.H.pad.classList.contains('zz') }; };
})();
