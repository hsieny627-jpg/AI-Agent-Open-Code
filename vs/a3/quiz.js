/* vs/a3/quiz.js — 🎮 3D 闖關答題：上面和下面合成「一個畫面」（老師 2027-01-01 訊息 197、198：「3D 遊戲「上面和下面合成一個畫面」，先做《極速賽車》預覽：同意。」）
   整個平板 ＝ 一個 3D 世界；題目、選項、主角、手指都在同一個世界裡。這一支只管 3D（主角、對手、賽道、打中的效果），題目和選項是別的程式放在上面的。
   用法：var q = A3.Quiz({ host, g:'drive'｜'blade'｜'hoop'｜'snake'｜'siege'｜'gem'｜'light', who 主角代號, band:function(W,H){return {x,y,w,h}} 主角那一塊畫在哪裡 })
   🔒 只有 opt.quiz 的時候才會用到，原本的 ⚔️ 左右對戰完全不變。 */
(function (A3) {
  'use strict';
  var G = A3.P, O = {}, U = E3.U, V = U.V, clamp = U.clamp, lerp = U.lerp, CS = 0;
  ['fitC', 'size', 'areaC', 'areaS', 'words', 'lay', 'slots', 'begin', 'hudInit', 'botTick', 'tiles', 'hp', 'pop', 'bind', 'finish', 'cutin'].forEach(function (n) { O[n] = G[n]; });
  function css() { if (CS) return; CS = 1; var s = document.createElement('style'); s.textContent = '.a3.qz{background:none}.a3.qz .a3bd,.a3.qz .a3hn,.a3.qz .a3dn,.a3.qz .a3s,.a3.qz .a3h,.a3.qz .a3bg,.a3.qz .a3rn,.a3.qz .a3op,.a3.qz .a3gw,.a3.qz .a3km,.a3.qz .a3o{display:none!important}.a3.qz{pointer-events:none}.a3.qz .a3y{pointer-events:none}'; document.head.appendChild(s); }
  /* 用「主角那一塊」的大小算鏡頭，再把畫面往四周延伸到整個平板 */
  function band(g) { var e = g.e, W = g.cFW, H = g.cFH, b = g.opt.quiz.band ? g.opt.quiz.band(W, H) : null; g.bd = b || { x: 0, y: 0, w: W, h: H }; g.cSH = Math.round(g.bd.y + g.bd.h); }
  function inBand(g, f) { var e = g.e, W = e.W, H = e.H; e.W = g.bd.w; e.H = g.bd.h; try { f(); } finally { e.W = W; e.H = H; } }
  function cam(g) { var e = g.e; if (e.qzC) return; e.qzC = 1; var c0 = e.camUp; e.camUp = function (dt, k) { c0.call(e, dt, k); var c = e.cam[k || 0], b = g.bd; c.aspect = b.w / b.h; c.setViewOffset(b.w, b.h, -b.x, -b.y, e.W, e.H); c.updateProjectionMatrix(); }; }
  G.fitC = function () { O.fitC.call(this); var g = this; if (!g.opt.quiz) return; css(); g.R.classList.add('qz'); band(g); g.gl.style.height = '100%'; };
  G.size = function () { var g = this; if (!g.opt.quiz) return O.size.call(g); cam(g); g.W = g.e.W; g.H = g.e.H; g.hw = g.W; g.mx = g.W / 2; g.por = false; g.h1 = 0; g.u = Math.min(g.W, g.H * .8) / 100; g.fs = clamp(g.H * .07, 32, 64); g.sf = g.fs * .8; g.zf = g.sf * .7; g.cy0 = g.cSH; g.y1 = g.cFH; g.s.forEach(function (s) { s.cy0 = g.cSH; }); var st = g.R.style; st.setProperty('--h1', '48px'); st.setProperty('--mf', '30px'); };
  ['areaC', 'areaS', 'words', 'lay', 'slots', 'tiles', 'botTick', 'bind', 'cutin', 'finish'].forEach(function (n) { G[n] = function () { if (this.opt.quiz) return; return O[n].apply(this, arguments); }; });
  /* 每一種玩法自己的 size（算鏡頭）一律用那一塊的大小 */
  function wrapMode(id) { var m = A3.MODES[id]; if (!m || m.qzW) return m; m.qzW = 1; var s0 = m.size; m.size = function (g) { if (!g.opt.quiz) return s0 && s0.apply(this, arguments); var t = this, W = g.hw, H = g.H; g.hw = g.bd.w; g.H = g.bd.h; inBand(g, function () { if (s0) s0.call(t, g); }); g.hw = W; g.H = H; }; return m; }
  G.begin = function () { var g = this; if (!g.opt.quiz) return O.begin.call(g); g.phase = 'play'; g.pt = 0; g.left = g.sec = 1e9; if (g.opt.quiz.ready) g.opt.quiz.ready(g); };
  A3.Quiz = function (o) {
    var id = 'me_' + o.g + '_1', m = wrapMode(id); if (!m) return null; var say = [{ w: ['A'], g: [''], z: '' }];
    return A3.play({ host: o.host, mode: id, quiz: o, calm: 1, tut: 0, intro: 0, sec: 1e9, q: o.q, dpr: o.dpr, sides: [{ name: '', who: o.who || 'b24', say: say, pow: 1 }, { name: '', who: o.foe || 'b25', say: say, pow: 1 }] }); };
})(A3);
