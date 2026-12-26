/* world1/moves.js — 擂台的更多招式（老師 2026-12-26 訊息 51 第 4 點、52～54）：老師給的六把武器、四隻夥伴、翅膀都上場
   wpn 換武器連斬、xsl 一閃亂舞、vly 後空翻＋連射能量彈、fly 展翅旋轉俯衝、pet 夥伴衝進來一起打。放在 duel.js、super.js 後面；圖沒下載完 ➜ 先用拳腳連打 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, PI = Math.PI, rnd = U.rnd, sin = Math.sin, P = W.Duel.prototype, GM = W.FGM, WP = W.WP, PT = W.PETS, R2 = W.R2, OK = {}, WL = ['ham', 'sun', 'ice', 'scy', 'spr', 'bow'], PL = W.PETL;
  function eo(x) { return 1 - Math.pow(1 - x, 3); } function ei(x) { return x * x; } function li(x) { return x; } function io(x) { return x * x * (3 - 2 * x); } function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function hot(c, k) { return lin(c).multiplyScalar(k || 1.5); }
  function need(k) { if (!k || OK[k]) return; OK[k] = 0; W.prop(k, function () { OK[k] = 1; }); }
  /* 武器自己的特效（gear.js）要的東西 */
  function sh(D) { return D.gs = D.gs || { e: D.e, p: { dir: 1 }, after: function (s, f) { D.at(s, f); } }; }
  function dark(D, v, sec) { D.tw(D.st.u.uDk, 'value', v, sec || .10); }

  /* ===== 換武器：拿出來 ➜ 連斬兩三下 ===== [動作, 從第幾格, 多快, 打到的那一格, 離多遠, 反應, 刀光的角度] */
  var SL = { a: ['s1', 1, 1.25, 8, 1.62, 'rg', -.9], b: ['s3', 0, 1.0, 5, 1.62, 'rh', .15], c: ['s4', 0, 1.0, 5, 1.40, 'rg', .9] }, SQ = [['b', 'a'], ['c', 'a'], ['b', 'c'], ['b', 'c', 'a']];
  GM.wpn = function (D, fin) {
    var A = D.A, B = D.B, h = A.b.h, e = D.e, own = h && h.own && h.own.wk, k = own || D.nxW, q = WP[k], L, g, f0, i = 0; if (own) need(own); /* 有位階 ➜ 一定用自己這一階的武器 */ if (!k || !OK[k] || !h || !h.arm || A.b.o.mech) return GM.str(D, fin); if (!own) { D.nxW = W.bag('fwp', WL); need(D.nxW); if (k === 'bow') return bow(D, fin); } L = SQ[+W.bag('fsq', ['0', '1', '2', '3'])]; g = sh(D); f0 = A.b.fx; A.b.fx = q.fx; h.arm(k); h.swF = 2;
    var p = A.at('hR'); W.spr(e, 'brs', 2, { x: p.x, y: p.y, z: .4, s: 2.4, d: .34, c: q.fx, ca: .6, a: 1.1, g0: .3, g1: 1.1, rv: 2 }); W.spr(e, 'cir', k === 'ice' ? 1 : k === 'spr' ? 2 : 0, { x: A.x, y: .03, z: 0, lay: 1, s: 3.0, d: .6, a: 1, c: q.fx, ca: .6, g0: .3, g1: 1.05, rv: 4, dt: 1, ro: 3 }); e.glows({ x: p.x, y: p.y, z: .3 }, 14, 4, q.fx, .3, .5); D.kick = Math.max(D.kick, .5);
    function one() {
      var m = SL[L[i++]], last = i >= L.length, x = B.x - A.s * m[4] * A.big, d = Math.abs(x - A.x), sec = clamp(d / 15, .03, .16); if (d > .12) D.dash(A, x, sec); D.at(sec, function () {
        A.play(m[0], { f: m[1], sp: m[2], bt: .05, rm: 0 }); D.at((m[3] - m[1]) / 30 / m[2], function () {
          var y = 1.18, s = A.s; g.p.dir = s; W.fx(e, 'slash', { x: B.x - s * .2, y: y, z: .4, s: 3.4, d: .30, r: s * m[6], fx: -s, a: 1.1, c: q.fx, g0: .85, g1: 1.15 }); D.hit({ x: B.x - s * .1, y: y, z: .3 }, last ? 3 : 2, { c: q.fx, re: m[5], kb: last ? 4.2 : .5, rs: 1.3, n: last ? 3 : 2 }); if (last) { q.hit(g, B.x, y, 1.5); e.shock({ x: B.x, y: .02, z: 0 }, 2.6, { c: q.fx, m: .5 }); }
          D.at(last ? .34 : .20, function () { if (!last) return one(); h.swF = 0; A.b.fx = f0; A.idle(.18); D.at(.10, function () { if (h.wk === k) h.arm(null); }); fin(); });
        });
      });
    } D.at(.16, function () { D.cross(one); });
  };

  /* ===== 星光弓：退後拉弓 ➜ 連射三箭 ➜ 往天上射一箭，光箭像下雨一樣落下來 ===== */
  function arw(D, a, b, T0, c, k, cb) { var e = D.e, r = Math.atan2(b.y - a.y, b.x - a.x); W.spr(e, 'comet', 0, { x: a.x, y: a.y, z: .25, s: 2.6 * k, sx: 1.2, sy: .42, r: r, d: T0 + .03, a: 1.3, c: c, ca: .6, g0: 1, g1: 1, in: 0, out: .08, at: function (q, x) { x = Math.min(1, x * (T0 + .03) / T0); q.x = lerp(a.x, b.x, x) - Math.cos(r) * 1.1 * k; q.y = lerp(a.y, b.y, x) - sin(r) * 1.1 * k; } }); D.at(T0, function () { cb && cb(); }); }
  GM.bow = function (D, fin) { var A = D.A, h = A.b.h; need('bow'); if (!OK.bow || !h || !h.arm || A.b.o.mech) return GM.wpn(D, fin); bow(D, fin); };
  function bow(D, fin) {
    var A = D.A, B = D.B, h = A.b.h, e = D.e, s = A.s, q = WP.bow, c = q.fx, f0 = A.b.fx, x0 = clamp(B.x - s * 3.7, -2.6, 2.6), i = 0, g = sh(D); A.b.fx = c; h.arm('bow'); h.swF = 1; if (Math.abs(B.x - x0) < 3) D.tw(B, 'x', clamp(x0 + s * 3.4, -2.6, 2.6), .28, eo); A.play('jump', { f: 6, to: 16, sp: 1.6, bt: .06, rm: 0 }); D.dust(A.x, 1, s); D.tw(A, 'x', x0, .24, eo); D.tw(A, 'y', .55, .12, eo, function () { D.tw(A, 'y', 0, .12, ei); });
    W.spr(e, 'cir', 3, { x: x0, y: .03, z: 0, lay: 1, s: 3.2, d: 1.5, a: 1, c: c, ca: .7, g0: .2, g1: 1, gp: 8, rv: 3, dt: 1, ro: 3 });
    function pull(sec, up) { var t = 0; A.play('bow', { f: 2, to: 11, sp: 9 / 30 / sec, bt: .05, rm: 0 }); h.arrow = 1; h.lx = up ? -34 : 0; D.tk = function (dt) { t += dt; h.pull = eo(clamp(t / sec, 0, 1)); var p = h.at('haL'), n; for (n = 0; n < 2; n++) e.p(p.x + rnd(-.5, .5), p.y + rnd(-.5, .5), p.z, 0, 0, 0, .22, rnd(.1, .26), hot(n ? c : '#b49cff', 1.3), 3, 0, 0); }; }
    function shot() { D.tk = null; h.pull = 0; h.arrow = 0; A.play('bow', { f: 14, to: 20, sp: 1.4, bt: .02, rm: 0 }); var p = h.at('haL'); p.x += s * .3; W.spr(e, 'brs', 13, { x: p.x, y: p.y, z: .3, s: 1.5, d: .2, a: 1.1, c: c, ca: .6, g0: .3, g1: 1.2 }); e.light(p, c, 14, 6, .1); return p; }
    function one() {
      pull(.12, 0); D.at(.13, function () { var p = shot(), y = [1.35, .85, 1.1][i]; arw(D, p, { x: B.x - s * .1, y: y }, .10, c, 1, function () { D.hit({ x: B.x - s * .1, y: y, z: .3 }, 1.4, { c: c, re: 'rh', kb: .2, rs: 1.6 }); D.stop = .02; }); i++; D.at(.10, i < 3 ? one : rain); });
    }
    function rain() {
      pull(.20, 1); dark(D, .5, .2); D.at(.22, function () {
        var p = shot(), X = B.x, n = 12, k; arw(D, p, { x: lerp(p.x, X, .7), y: 5.2 }, .16, c, 1.3); W.spr(e, 'cir', 3, { x: X, y: 3.15, z: -.1, rx: -1.05, ry: 0, s: 3.6, d: 1.05, a: 1.2, c: c, ca: .5, g0: .1, g1: 1, gp: 8, rv: 5 });
        for (k = 0; k < n; k++) (function (k) { D.at(.24 + k * .045, function () { var x = X + rnd(-.75, .75), y = k % 3 ? rnd(.5, 1.5) : .05; arw(D, { x: x - s * .5, y: 4.6 }, { x: x, y: y }, .11, k % 2 ? c : '#c9b8ff', 1, function () { if (k % 2 === 0) { D.hit({ x: B.x + rnd(-.2, .2), y: Math.max(.6, y), z: .3 }, 1.0, { c: c, re: 'rh', kb: .04, rs: 1.6 }); D.stop = .008; } W.spr(e, 'brs', 13, { x: x, y: y, z: .3, s: 1.2, d: .22, a: 1, c: c, ca: .4, g0: .3, g1: 1.2 }); if (y < .1) e.ring({ x: x, y: .04, z: 0 }, .8, { c: c, m: .2 }); }); }); })(k);
        D.at(.24 + n * .045 + .16, function () { dark(D, 0, .25); W.spr(e, 'brs', 13, { x: B.x, y: 1.1, z: .3, s: 4.2, d: .55, a: 1.2, c: c, ca: .25, g0: .3, g1: 1.15 }); q.hit(g, B.x, 1.1, 1.5); D.hit({ x: B.x, y: 1.1, z: .3 }, 3, { c: c, re: 'rg', kb: 3.6, rs: .9, n: 4 }); D.slamFx(B.x, .7, c); D.at(.32, function () { h.swF = 0; h.lx = 0; h.pull = 0; h.arrow = 0; A.b.fx = f0; A.idle(.2); D.at(.12, function () { if (h.wk === 'bow') h.arm(null); }); fin(); }); });
      });
    }
    D.at(.30, one);
  }

  /* ===== 一閃亂舞：主角變成一道光，從四面八方斬過去，最後在怪獸背後收刀 ===== */
  GM.xsl = function (D, fin) {
    var A = D.A, B = D.B, h = A.b.h, e = D.e, c = A.b.fx, s = A.s, i, n = 7; if (!h || A.b.o.mech) return GM.str(D, fin); h.swF = 2; A.play('s3', { f: 1, to: 1.5, sp: .2, bt: .10, rm: 0 }); D.dash(A, clamp(B.x - s * 2.1, -2.7, 2.7), .10); dark(D, .62);
    D.at(.30, function () { A.gone = 1; W.spr(e, 'brs', 12, { x: A.x, y: 1, z: .1, s: 2.4, d: .26, c: c, ca: .7, a: 1, g0: .3, g1: 1.2 }); });
    for (i = 0; i < n; i++) (function (i) { D.at(.34 + i * .072, function () {
      var a = [.25, -.6, 1.15, -1.3, .7, -.2, 1.5][i], y = 1.05 + rnd(-.2, .25), sd = i % 2 ? -1 : 1, x0 = B.x - Math.cos(a) * 3.2 * sd, y0 = y - sin(a) * 3.2 * sd; W.fx(e, 'slash', { x: B.x, y: y, z: .4, s: 3.3, d: .22, r: a, fx: sd, sy: .5, a: .95, c: c, g0: .9, g1: 1.1 }); W.spr(e, 'comet', 0, { x: x0, y: y0, z: .35, s: 2.6, sx: 1.8, sy: .42, r: a + (sd < 0 ? PI : 0), d: .15, a: 1.1, c: c, ca: .7, g0: 1, g1: 1, at: function (q, x) { q.x = lerp(x0, B.x + Math.cos(a) * 3.2 * sd, x); q.y = lerp(y0, y + sin(a) * 3.2 * sd, x); } });
      D.hit({ x: B.x + rnd(-.2, .2), y: y, z: .3 }, 1.0, { c: c, re: 'rh', kb: .05, rs: 2 }); D.stop = .012;
    }); })(i);
    D.at(.34 + n * .072 + .05, function () {
      A.gone = 0; if (h.tr) h.tr.cut(); A.x = clamp(B.x + s * 1.55, -2.7, 2.7); if (Math.abs(A.x - B.x) < 1.2) B.x = A.x - s * 1.3; A.y = 0; A.play('s3', { f: 6, to: 16, sp: .7, bt: 0, rm: 0 }); D.dust(A.x, 1, s); D.dust(A.x, 1, s); D.ts = D.tsT = .35; D.at(.10, function () { D.tsT = 1; });
      D.at(.20, function () { var p = { x: B.x, y: 1.15, z: .3 }; dark(D, 0, .2); [-.75, .75].forEach(function (r, j) { W.fx(e, 'slash', { x: B.x, y: 1.15, z: .4, s: 4.2, d: .40, r: r, fx: j ? 1 : -1, sy: .55, a: 1.1, c: c, g0: .8, g1: 1.15 }); }); B.s = s; D.hit(p, 3, { c: c, re: 'rg', kb: -3.4, rs: .9, n: 3 }); W.spr(e, 'brs', 7, { x: p.x, y: 1.1, z: .1, s: 3.4, d: .5, a: 1, c: c, ca: .5, g0: .3, g1: 1.15 }); D.slamFx(B.x, .5, c); });
      D.at(.52, function () { A.s = -s; h.swF = 0; A.idle(.16); fin(); });
    });
  };

  /* ===== 後空翻 ➜ 展開翅膀停在空中 ➜ 連射能量彈 ➜ 最後一顆大的 ===== */
  GM.vly = function (D, fin) {
    var A = D.A, B = D.B, h = A.b.h, e = D.e, c = A.b.fx, s = A.s, i, n = 7, x0 = clamp(A.x - s * .9, -2.6, 2.6); if (!h) return GM.str(D, fin); A.play('tuck', { bt: .06, rm: 0 }); A.air = 1; A.vx = A.vy = A.g = 0; A.gon = 1; D.dust(A.x, 1, -s); D.dust(A.x, 1, -s); D.tw(A, 'x', x0, .34, li); D.tw(A, 'y', 1.12, .34, eo); A.pit = 0; A.wp = -TAU / .34; if (Math.abs(B.x - x0) < 2.4) D.tw(B, 'x', clamp(x0 + s * 3.0, -2.6, 2.6), .3, eo);
    D.at(.34, function () {
      A.wp = 0; A.pit = 0; A.gon = 0; h.wgF = 1; A.play('bls', { f: 22, to: 34, sp: .5, bt: .08, rm: 0 }); W.spr(e, 'cir', 1, { x: A.x + s * .55, y: 2.1, z: .1, s: 2.3, sx: .42, d: 1.05, a: 1.05, c: c, ca: .6, g0: .2, g1: 1, gp: 8, rv: 5 });
      for (i = 0; i < n; i++) (function (i) { D.at(.08 + i * .085, function () { ball(D, A, B, c, i === n - 1 ? 1 : 0, i); }); })(i);
      D.at(.08 + n * .085 + .26, function () { h.wgF = 0; A.play('jump', { f: 16, to: 21, sp: .8, bt: .12, rm: 0 }); A.fly(s * .4, 0, 15); A.onLand = function () { A.vx = 0; A.fr = .0005; A.play('hln', { sp: 1.8, bt: .05, rm: 0, nx: 'gd' }); D.dust(A.x, 1); }; D.at(.20, fin); });
    });
  };
  function ball(D, A, B, c, big, i) {
    var e = D.e, p = A.at(i % 2 ? 'hL' : 'hR'), s = A.s, y1 = big ? 1.05 : rnd(.7, 1.6), T0 = big ? .20 : .15, x1 = B.x - s * .15, w = big ? 0 : rnd(-.5, .5); p.x += s * .1; W.spr(e, 'brs', 12, { x: p.x, y: p.y, z: .3, s: big ? 1.8 : .9, d: .18, a: 1, c: c, ca: .7, g0: .3, g1: 1.2 }); e.light(p, c, big ? 20 : 10, 6, .1);
    W.spr(e, 'comet', s > 0 ? 0 : 1, { x: p.x, y: p.y, z: .25, s: big ? 3.4 : 1.9, sx: 1.25, sy: big ? .8 : .62, d: T0 + .04, a: 1.25, c: '#2a55ff', ca: .75, g0: 1, g1: 1, in: 0, out: .1, at: function (q, k) { k = Math.min(1, k * (T0 + .04) / T0); q.x = lerp(p.x, x1, k) - s * (big ? .9 : .5); q.y = lerp(p.y, y1, k) + sin(k * PI) * w; } });
    W.spr(e, 'brs', 11, { x: p.x, y: p.y, z: .3, s: big ? 2.1 : 1.05, d: T0, a: 1.5, c: '#fff3b0', ca: .7, g0: .8, g1: 1.1, rv: 9, in: 0, out: .02, at: function (q, k) { q.x = lerp(p.x, x1, k); q.y = lerp(p.y, y1, k) + sin(k * PI) * w; for (var j = 0; j < 2; j++) e.p(q.x + rnd(-.1, .1), q.y + rnd(-.1, .1), .25, -s * rnd(0, 1.5), rnd(-.4, .4), 0, rnd(.18, .34), rnd(.10, .24) * (big ? 2 : 1), hot(j ? c : '#fff0a8', 1.5), 0, 0, 0); } });
    D.at(T0, function () { D.hit({ x: x1, y: y1, z: .3 }, big ? 3 : 1.1, { c: c, re: big ? 'rg' : 'rh', kb: big ? 4 : .25, rs: big ? 1 : 1.8, n: big ? 3 : 1 }); if (big) { W.spr(e, 'brs', 7, { x: x1, y: 1.05, z: .2, s: 3.6, d: .5, a: 1.05, c: c, ca: .5, g0: .3, g1: 1.15 }); D.slamFx(B.x, .6, c); } else D.stop = .01; });
  }

  /* ===== 展開翅膀飛上去、旋轉、像流星一樣俯衝下來 ===== */
  GM.fly = function (D, fin) {
    var A = D.A, B = D.B, h = A.b.h, e = D.e, c = A.b.fx, s = A.s; if (!h) return GM.str(D, fin); h.wgF = 1; A.air = 1; A.g = A.vx = A.vy = 0; A.gon = 1; A.play('ups', { f: 6, to: 20, sp: 1.3, bt: .08, rm: 0 }); W.spr(e, 'brs', 6, { x: A.x, y: .4, z: .1, s: 2.4, sy: .8, d: .4, a: .9, c: c, ca: .5, g0: .4, g1: 1.1 }); D.tw(A, 'x', clamp(B.x - s * 1.9, -2.7, 2.7), .34, io); D.tw(A, 'y', 1.22, .34, eo);
    D.at(.30, function () { A.wt = TAU / .20 * s; for (var i = 0; i < 26; i++) { var a = rnd(0, TAU); e.p(A.x + Math.cos(a) * .7, A.y + rnd(.2, 1.8), sin(a) * .5, -sin(a) * 3, rnd(-.4, 1.2), Math.cos(a) * 2, rnd(.3, .6), rnd(.12, .30), hot(pick([c, '#ffffff', '#ffd257']), 1.5), 0, 0, .6); } });
    D.at(.54, function () {
      A.wt = 0; A.tw = 0; A.play('fkk', { bt: .06, rm: 0 }); D.dkT = 1; var x0 = A.x, y0 = A.y, x1 = B.x - s * .55, t = 0; W.spr(e, 'comet', s > 0 ? 0 : 1, { x: x0, y: y0 + .8, z: .2, s: 3.4, sx: 1.4 * s, sy: .8, r: -s * .55, d: .24, a: 1.25, c: c, ca: .35, g0: 1, g1: 1, at: function (q) { q.x = A.x - s * .7; q.y = A.y + 1.35; } }); D.tw(A, 'x', x1, .20, ei); D.tw(A, 'y', .10, .20, ei);
      D.at(.20, function () { A.gon = 0; D.hit({ x: B.x - s * .1, y: 1.0, z: .3 }, 3, { c: c, re: 'rg', kb: 4.6, rs: .9, n: 4 }); D.slamFx(B.x - s * .3, 1.05, c); W.spr(e, 'brs', 13, { x: B.x, y: 1.0, z: .3, s: 3.8, d: .5, a: 1.2, c: c, ca: .3, g0: .3, g1: 1.15 }); A.y = 0; A.air = 0; A.vx = 0; A.play('hln', { f: 4, sp: 1.2, bt: .06, rm: 0, nx: 'gd' }); D.at(.16, function () { h.wgF = 0; }); D.at(.34, fin); });
    });
  };

  /* ===== 夥伴衝進來 ===== 星虎、麒麟 ＝ 從後面撲過去；火鳳凰 ＝ 從天上俯衝；銀河龍 ＝ 在主角頭上噴光 ===== */
  function petOf(D, k) { var L = D.pets = D.pets || {}, q = L[k]; if (q) return q; q = L[k] = { k: k, K: PT[k], a: 0, f: 0, t: 0, x: -9, y: 0, z: -.2, yw: 0, rz: 0, on: 0 }; var A = R2.cre(D, k, PT[k].em, function (m, h, G) { q.m = m; q.h = h; }); q.G = new THREE.Group(); q.G.add(A); A.scale.setScalar(PT[k].s * 1.22); q.G.visible = false; D.e.S.add(q.G); return q; }
  function petUp(D, dt) {
    var L = D.pets, k, q, m, e = D.e; if (!L) return; for (k in L) { q = L[k]; m = q.m; if (D.mode === 'ult' && q.on) { q.lv = (q.lv || 0) + dt; if (q.lv > .14) q.on = 0; } else q.lv = 0;   /* 放大招了：夥伴先離開（慢的平板才不會卡）*/ q.G.visible = !!(q.on && m); if (!q.on || !m) continue; q.t += dt; q.a += dt * 17; q.f += dt * 15; if (k === 'phx') { W.flap(m.bn, q.f, 1.05, q.t); } else W.gallop(m.bn, q.a, q.f, 1, q.t, 0); if (m.em) m.em.value = q.K.em * 1.35; q.G.position.set(q.x, q.y, q.z); q.G.rotation.set(0, q.yw, 0); q.G.children[0].rotation.z = q.rz + (k === 'phx' ? -.35 : 0);
      for (var i = 0; i < 3; i++) { var b = m.bn[k === 'phx' ? pick(['t5', 't4', 'w3L', 'w3R']) : pick(['t5', 't4', 'fcL', 'fcR', 'hdL', 'hdR'])], v = b.getWorldPosition(V()); e.p(v.x, v.y, v.z, rnd(-.6, .6), rnd(0, 1.2), rnd(-.3, .3), rnd(.3, .7), rnd(.12, .34), lin(pick(q.K.c)).multiplyScalar(1.4), k === 'phx' ? 4 : k === 'kir' ? 1 : pick([0, 3]), k === 'phx' ? -1.2 : .3, .8); } }
  }
  var ST0 = P.step; P.step = function (dt0) { ST0.call(this, dt0); petUp(this, this.dt); };
  var strike = W.Pet && W.Pet.prototype.strike;
  GM.pet = function (D, fin) {
    var A = D.A, B = D.B, e = D.e, k = D.nxP, s = A.s, q, y; if (!k || !OK[k]) return GM.str(D, fin); D.nxP = W.bag('fpt', PL); need(D.nxP); q = petOf(D, k); if (!q.m) return GM.str(D, fin); var c = q.K.c[0], me = { k: k, g: { e: e }, K: q.K };
    A.play('cmd', { f: 24, to: 50, sp: 1.7, bt: .10, rm: 0 }); var gx = clamp(B.x - s * (k === 'gdr' ? 3.3 : 2.5), -2.7, 2.7); if (Math.abs(B.x - A.x) < (k === 'gdr' ? 3.2 : 2.1)) D.tw(A, 'x', gx, .22, eo); else gx = A.x; if (Math.abs(B.x - gx) < 2.2) D.tw(B, 'x', clamp(gx + s * 2.5, -2.7, 2.7), .24, eo); W.spr(e, 'cir', { tig: 2, gdr: 5, kir: 1, phx: 0 }[k], { x: clamp(A.x - s * .4, -2.6, 2.6), y: .03, z: -.4, lay: 1, s: 4, d: .9, a: 1.05, g0: .2, g1: 1, gp: 8, rv: 4, dt: 1, ro: 3 });
    q.t = 0; q.rz = 0; q.yw = s > 0 ? -.10 : -(PI - .10); q.z = -.35;
    if (k === 'gdr') {
      q.z = -.75; q.x = gx - s * 4.4; q.y = 2.4; q.on = 1; D.tw(q, 'x', gx - s * .55, .40, eo); D.tw(q, 'y', .46, .40, eo); if (!D.bm2) D.bm2 = new W.Beam({ e: e }, q.K.c[1], '#ffffff'); D.at(.44, function () { var t = 0, n = 0, o = V(), p; D.kick = 1; D.st.flash({ x: B.x, y: 0, z: 0 }, c, 1.4, 5); D.tk = function (dt) { t += dt; o = q.m.bn.head.getWorldPosition(V()); o.x += s * .35; o.z = .1; p = V(o.x + s * Math.min(1, t / .10) * 9, 1.05, .1); var a = Math.min(1, t / .06) * clamp((.62 - t) / .12, 0, 1); D.bm2.set(o, p, .55, a * 1.2); if (t > .08 && n < 6 && t > .08 + n * .085) { n++; D.hit({ x: B.x, y: lerp(o.y, p.y, clamp((B.x - o.x) / (p.x - o.x), 0, 1)), z: .3 }, 1.5, { c: c, re: 'rg', kb: 1.1, rs: 1 }); } if (t > .62) { D.bm2.set(o, p, .1, 0); D.tk = null; } }; });
      D.at(1.10, function () { strike.call(me, B.x, 1.1, .8); D.hit({ x: B.x, y: 1.1, z: .3 }, 3, { c: c, re: 'rg', kb: 3.4, rs: .9, n: 3 }); A.idle(.2); D.tw(q, 'x', q.x - s * 1.5, .5, io); D.tw(q, 'y', 5.2, .5, ei, function () { q.on = 0; }); D.at(.30, fin); }); return;
    }
    y = k === 'phx' ? 2.5 : 0; q.x = A.x - s * 4.4; q.y = y; q.on = 1; var x1 = B.x - s * (k === 'phx' ? .4 : 1.0); D.tw(q, 'x', x1, .40, k === 'phx' ? ei : li); if (k === 'phx') { q.rz = -s * 0 - .35; D.tw(q, 'y', .55, .40, ei); } else { D.at(.20, function () { D.tw(q, 'y', .55, .12, eo); D.tw(q, 'rz', .28, .12, eo); }); } W.spr(e, 'comet', s > 0 ? 0 : 1, { x: q.x, y: 1, z: -.5, s: 3.2, sx: 1.7 * s, sy: .7, d: .42, a: .8, c: c, ca: .8, g0: .9, g1: 1, at: function (z) { z.x = q.x - s * 1.6; z.y = q.y + .9; } });
    D.at(.40, function () { strike.call(me, B.x, 1.1, .85); D.hit({ x: B.x - s * .1, y: 1.1, z: .3 }, 3, { c: c, re: 'rg', kb: 4.4, rs: .9, n: 5 }); D.slamFx(B.x, .6, c); D.kick = 1.1; D.tw(q, 'x', B.x + s * 6.5, .42, li, function () { q.on = 0; }); D.tw(q, 'y', k === 'phx' ? 3.4 : 1.5, .42, eo); D.tw(q, 'rz', k === 'phx' ? .5 : -.12, .3, li); A.idle(.2); D.at(.40, fin); });
  };
  /* 夥伴的光束（跟著打鬥的時間走）*/
  var TK = P.camUp; P.camUp = function (dt) { if (this.tk) this.tk(this.dt); TK.call(this, dt); };
  /* 先下載：第一題開始以後，一次一樣 */
  var AK0 = P.ask; P.ask = function (q) { var D = this; AK0.call(D, q); if (!D.nxW) { D.nxW = D.o.wp || W.bag('fwp', WL); D.nxP = D.o.pet || W.bag('fpt', PL); setTimeout(function () { need(D.nxP); }, 300); setTimeout(function () { need(D.nxW); }, 1500); } if (OK[D.nxP] && !(D.pets && D.pets[D.nxP])) petOf(D, D.nxP); };
  W.FOKS = OK;
})();
