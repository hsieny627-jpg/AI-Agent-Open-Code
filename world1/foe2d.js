/* world1/foe2d.js — 老師的三種黑紅機器人（訊息 52 的圖）放進「個人打怪獸」的擂台：圖切成一塊一塊、有轉軸，會走、會砍、被打會往後仰、K.O. 會整隻炸開
   W.FOE.bld 刀鋒機兵、W.FOE.eye 飛天魔眼、W.FOE.tnk 重砲戰車；圖 ＝ rd/bots.webp、bots.json；放在 duel.js、crowd.js 後面
   W.DB ＝ 發條巨龍（只有「全班一起打怪獸」的平板用；rd/drg.webp、drg.json）*/
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, clamp = U.clamp, lerp = U.lerp, PI = Math.PI, rnd = U.rnd, TAU = U.TAU;
  function dot() { var c = U.mk(64, 64), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 31); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c; }
  function crowd(e, n) { var K = e._cut = e._cut || {}; if (K[n]) return K[n]; var c = K[n] = new W.Crowd(e, { ro: 1, dt: 1 }), r = W.root + 'world1/rd/'; c.a = c.t(r + n + '.webp'); c.d = c.t(dot()); c.P = null; fetch(r + n + '.json').then(function (q) { return q.json(); }).then(function (j) { c.P = j; }, function () { E3.fail = (E3.fail || 0) + 1; }); return c; }
  function PB(D, k, o) { var b = this; o = o || {}; b.du = D; b.D = null; b.k = k; b.B = W.BOT[k]; b.big = o.big || 1; b.sc = o.sc || 1; b.fx = '#ff3c2c'; b.c = crowd(D.e, 'bots'); b.pf = o.pf || [0, .05, 2.3, 26, .02]; b.t = rnd(0, 9); b.A = {}; b.lay = 0; b.hk = 0; b.at0 = -1; b.ko = 0; b.ex = 0; b.red = o.red || 0; }
  PB.prototype = {
    ready: function () { var b = this; if (b.c.P && !b.p) b.p = new W.Puppet(b.c.P, b.k); return !!(b.p && b.c.ready()); },
    reset: function () { var b = this; b.ex = b.ko = b.lay = b.hk = 0; b.bx = null; b.at0 = -1; },
    act: function (n) { var b = this; if (/^(rh|rg|la|lf|lc)$/.test(n)) b.hk = 1; if (/^(bsk|crs|rhk|sdk|slm|bls|jab|hok|upc|chg)$/.test(n)) b.at0 = 0; if (n === 'gd') b.ko = 0; },
    up: function (dt, f) {
      var b = this, D = b.du, c = b.c, B = b.B, n = f.c.n, t, air = f.air || /^(la|lf|lc)$/.test(n), ly = f.lie || n === 'dn' ? 1 : n === 'gu' ? 1 - clamp(f.c.f / 22, 0, 1) : 0, m = c.e.cam[0].matrixWorld.elements, l; b.f = f; b.t += dt; t = b.t; b.hk = Math.max(0, b.hk - dt * 3); if (b.at0 >= 0) { b.at0 += dt; if (b.at0 > .8) b.at0 = -1; } b.lay += (ly - b.lay) * Math.min(1, dt * 14); if (D.mode === 'intro') { b.ex = 0; b.bx = null; b.lay = 0; }
      c.L.length = 0; l = Math.sqrt(m[0] * m[0] + m[2] * m[2]) || 1; c.R.set(m[0] / l, 0, m[2] / l); c.U.set(0, 1, 0); if (f.gone || !b.p) { c.end(); return; }
      /* K.O.：飛出去 .42 秒 ➜ 整隻炸開 */
      if (D.mode === 'ko' && !b.ex) { b.ko += dt; if (b.ko > .20) b.boom(); } if (D.mode !== 'ko' && D.mode !== 'win') b.ko = 0;
      if (b.ex) { b.ex += dt; for (var k in b.bx) { var q = b.bx[k]; q[0] += q[4] * dt; q[1] += q[5] * dt; q[5] -= 1300 * dt; q[2] += q[6] * dt; q[3] = 1 - clamp((b.ex - .55) / .5, 0, 1); } if (b.ex > 1.1) { c.end(); return; } }
      W.botPose(b, b.k, t, /^(walk|run|sprint)$/.test(n), b.hk, b.at0, air); var s = B.s * b.sc, cy = (B.oy - B.cy) * s, fl = B.fly && !air && !ly ? B.fly * .62 + Math.sin(t * 2) * .10 : 0; b.fy = b.fy === undefined ? fl : b.fy + (fl - b.fy) * Math.min(1, dt * 8);
      b.o = { x: f.x, y: f.y + lerp(cy, B.h * b.sc * .24, b.lay) + b.fy, z: f.z, s: s, ox: B.cx, oy: B.cy + (b.oy2 || 0), rot: -f.s * (f.pit + 0) + f.s * 1.42 * b.lay, sg: -f.yw * Math.cos(f.tw) || .02, A: b.A, D: b.k === 'tnk' ? b.D : null, bx: b.ex ? b.bx : null, a: 1, f: f.fl * .75, r: b.red ? 1.24 : 1.06, g: b.red ? .97 : 1.06, b: b.red ? .97 : 1.12, h: -1, TW: 2048, TH: 1024 };
      if (!b.ex) c.add(-9, shd, b, f); c.add(0, body, b); c.go2 = 1; c.end();
    },
    at: function (n) { var b = this, q = b.B.pt[n] || b.B.pt.to, r; if (!b.p || !b.o) return V(b.f ? b.f.x : 0, 1, 0); if (n === 'hip') return V(b.o.x, b.o.y - b.fy, b.o.z) /* 飄的那一點點不算 ➜ 想答案的時候鏡頭不會上下動 */; b.p.S = null; b.p.M = {}; b.p.mat(q[0], b.A, null); r = b.p.pt(q[0], q[1], q[2], b.c, b.o); return V(r[0], r[1], r[2]); },
    boom: function () { var b = this, D = b.du, f = b.f, x = f.x, y = b.o.y, e = D.e, s = D.A.s, i; b.ex = .001; b.bx = {}; b.p.L.forEach(function (p) { var a = rnd(-.8, 1.2), v = rnd(260, 900); b.bx[p.n] = [0, 0, 0, 1, -Math.cos(a) * v * s, Math.sin(a) * v + rnd(150, 520), rnd(-9, 9)]; }); W.spr(e, 'brs', 7, { x: x, y: y, z: .4, s: 4.6, d: .6, a: 1.2, g0: .3, g1: 1.15, out: .5 }); W.spr(e, 'brs', 1, { x: x, y: y, z: .5, s: 3.8, d: .5, a: 1, g0: .2, g1: 1.3, out: .5 }); e.sparks({ x: x, y: y, z: .4 }, 26, 7, '#ffb45a', .16, { x: s * .6, y: .4 }); e.light({ x: x, y: y, z: 1.4 }, '#ff9a3c', 30, 9, .4); for (i = 0; i < 8; i++) D.dust(x + rnd(-.8, .8), 1.2); D.kick = Math.max(D.kick, 1); },
    kill: function () { }
  };
  function shd(b, f) { var c = this, w = b.B.sw * b.sc * (.85 + .3 * b.lay) / (1 + f.y * .35); c.quad(c.d, 0, 0, 1, 1, f.x, .012, f.z, w, 0, 0, 0, 0, -w * .34, .02, .02, .05, .66, 0, 0, 0); }
  function body(b) { b.p.draw(this, this.a, b.o); }
  W.PB = PB;

  /* ===== 發條巨龍 ===== 比人大很多，浮在空中；打倒牠要全班一起 ➜ 平板上每排好一句只會打痛牠，全班打贏那一刻才會炸開 */
  function DB(D, o) { var b = this; o = o || {}; b.du = D; b.big = 1.35; b.fx = '#ffb84a'; b.c = crowd(D.e, 'drg'); b.pf = [0, .0, 3.4, 30, .0]; b.t = rnd(0, 9); b.s = o.s || .0027; b.d = { t: b.t, f: 0, dn: 0, jaw: .32, jT: .32, hr: 0, hT: 0, kt: 0, ks: 1, rage: 0, A: {}, S: {}, D: {} }; b.fy = 1.62; b.at0 = -1; b.ex = 0; b.fire = 0; }
  DB.prototype = {
    ready: function () { var b = this; if (b.c.P && !b.p) b.p = new W.Puppet(b.c.P, 'drg'); return !!(b.p && b.c.ready()); },
    act: function (n) { var b = this; if (/^(rh|rg|la|lf|lc)$/.test(n)) { b.d.f = 1; b.d.hT = .16; b.hk = .3; } if (/^(bsk|crs|rhk|sdk|slm|bls|jab|hok|upc|chg)$/.test(n)) b.at0 = 0; },
    up: function (dt, f) {
      var b = this, D = b.du, c = b.c, d = b.d, m = c.e.cam[0].matrixWorld.elements, l, q; b.f = f; c.L.length = 0; if (f.gone || !b.p) { c.end(); return; } b.t += dt; d.t += dt * (1 + d.rage * .3); d.f *= Math.pow(.0006, dt); if (b.hk > 0) { b.hk -= dt; if (b.hk <= 0) d.hT = 0; }
      if (b.at0 >= 0) { b.at0 += dt; d.hT = b.at0 < .22 ? .18 : -.10; d.jT = b.at0 < .22 ? .3 : -.14; b.fire = b.at0 > .16 && b.at0 < .62 ? 1 : 0; if (b.at0 > .8) { b.at0 = -1; d.hT = 0; d.jT = .32; b.fire = 0; } }
      l = Math.sqrt(m[0] * m[0] + m[2] * m[2]) || 1; c.R.set(m[0] / l, 0, m[2] / l); c.U.set(0, 1, 0); if (b.ex) { b.ex += dt; for (var k in b.bx) { q = b.bx[k]; q[0] += q[4] * dt; q[1] += q[5] * dt; q[5] -= 620 * dt; q[2] += q[6] * dt; q[3] = 1 - clamp((b.ex - .9) / .7, 0, 1); } if (b.ex > 1.7) { c.end(); return; } }
      W.drgPose(d, dt); b.o = { x: f.x + .55, y: Math.max(b.fy * .5, b.fy + f.y * .45 - (f.lie ? .45 : 0)) + d.by * .34, z: f.z - .25, s: b.s, ox: 760, oy: 400, rot: f.s * f.pit * .12, sg: 1, A: d.A, S: d.S, D: d.D, bx: b.ex ? b.bx : null, a: 1, f: Math.max(d.f * .7, f.fl * .6), r: 1 + d.rage * .2, g: 1 - d.rage * .2, b: 1 - d.rage * .24, TW: 2048, TH: 1024 };
      if (!b.ex) c.add(-9, shd2, b, f); c.add(0, body2, b); c.end();
    },
    at: function (n) { var b = this, q = ({ hd: ['hd', 430, 250], to: ['bd', 633, 460], hip: ['bd', 740, 520], hR: ['jw', 420, 385], hL: ['ff', 480, 560], fR: ['bn', 900, 700], fL: ['ff', 480, 640] })[n] || ['bd', 633, 460], r; if (!b.p || !b.o) return V(b.f ? b.f.x : 0, 1.5, 0); if (n === 'hip') return V(b.o.x, b.o.y - b.d.by * .34, b.o.z); b.p.S = b.d.S; b.p.M = {}; b.p.mat(q[0], b.d.A, b.d.D); r = b.p.pt(q[0], q[1], q[2], b.c, b.o); return V(r[0], r[1], r[2]); },
    boom: function () { var b = this, D = b.du, e = D.e, x = b.o.x, y = b.o.y; if (b.ex) return; b.ex = .001; b.bx = {}; b.p.L.forEach(function (p) { var a = rnd(0, TAU), v = rnd(260, 760); b.bx[p.n] = [0, 0, 0, 1, Math.cos(a) * v + 120, Math.sin(a) * v * .6 + rnd(180, 460), rnd(-5, 5)]; }); [[7, 5.6], [1, 4.8], [14, 5.2], [5, 4.6], [2, 4.2]].forEach(function (q, i) { D.at(i * .07, function () { W.spr(e, 'brs', q[0], { x: x + rnd(-.6, .6), y: y + rnd(-.3, .4), z: .5, s: q[1], d: .8 + i * .1, a: 1.2, g0: .2, g1: 1.2, out: .5 }); }); }); e.sparks({ x: x, y: y, z: .4 }, 40, 9, '#ffd070', .2, { x: 0, y: .5 }); e.light({ x: x, y: y, z: 1.6 }, '#ffd070', 60, 14, .9); D.kick = 1; },
    kill: function () { }
  };
  function shd2(b, f) { var c = this; c.quad(c.d, 0, 0, 1, 1, f.x + .6, .012, f.z - .2, 1.7, 0, 0, 0, 0, -.55, .02, .02, .05, .55, 0, 0, 0); }
  function body2(b) { var c = this, d = b.d, o = b.o, R = c.R, Up = c.U; b.p.draw(c, c.a, o); if (b.ex) return; [[467, 253, .22, 1], [366, 257, .16, .9], [633, 482, .17, .7]].forEach(function (E, i) { var q = b.p.pt(i < 2 ? 'hd' : 'bd', E[0], E[1], c, o), w = E[2] * (1 + d.rage * .3); glow(c, q, w, d.rage ? [1.7, .3, .14] : [1.3, .85, .35], (.34 + .06 * Math.sin(b.t * 9)) * E[3]); }); if (b.fire) { var q = b.p.pt('jw', 420, 385, c, o); glow(c, q, .55, [1.7, .55, .15], 1); glow(c, q, .28, [1.8, 1.5, .8], 1); } }
  function glow(c, q, w, k, a) { c.quad(c.d, 0, 0, 1, 1, q[0], q[1], q[2] + .04, c.R.x * w, 0, c.R.z * w, 0, w, 0, k[0], k[1], k[2], a, 1, 0, 0); }
  W.DB = DB;
  W.FOE.bld = { n: '刀鋒機兵', c: '#ff4a3a', mk: function (D) { return new PB(D, 'bld', { sc: .98, big: 1.12, pf: [0, .04, 2.3, 22, .02] }); } };
  W.FOE.eye = { n: '飛天魔眼', c: '#ff4a3a', mk: function (D) { return new PB(D, 'eye', { sc: 1.06, big: 1.0, pf: [0, .0, 2.3, 30, .0] }); } };
  W.FOE.tnk = { n: '重砲戰車', c: '#ff4a3a', mk: function (D) { return new PB(D, 'tnk', { sc: 1.0, big: 1.15, pf: [0, .02, 2.3, 28, .0] }); } };
})();
