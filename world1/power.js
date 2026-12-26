/* world1/power.js — 打怪獸的 ⚡ 能量＋大招的名字題（老師 2026-12-26 訊息 57～59、61～63）
   規則只有一條：照順序點英文字，點得愈快 ⚡ 愈多。
   ・點對：第一個字 6 秒內 ＋30、11 秒內 ＋20、更慢 ＋10；其他的字 3 秒內 ＋30、6 秒內 ＋20、更慢 ＋10。點錯 －10（不會少於 0）
   ・⚡ 愈多，招式愈強（少：拳腳；中：能量彈、武器；多：夥伴、換地方）；⚡ 滿 100 ＝ 點出大招的名字 ➜ 放大招（用掉一半，留 50）
   ・沒有滿：最後一下用武器或夥伴重重打一下，也會打倒；最後一隻怪獸一定補滿 ➜ 每一局至少放一次大招
   ・加起來的 ⚡ ＝ 分數（D.pt）
   🔒 出名字題的時候：主角在後面蓄力，畫面不震、不閃 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, clamp = U.clamp, lerp = U.lerp, el = W.el, P = W.Duel.prototype, GM = W.FGM, EN = W.EN, zero = EN.zero, draw = EN.draw, up = EN.up;
  var CSS = '.fd .en0{top:calc(9.2*var(--u))}' +
    /* 5 個地方：走到第幾個 */
    '.fd .jn{position:absolute;right:calc(1.4*var(--u));top:calc(9.5*var(--u));z-index:7;pointer-events:none;display:flex;align-items:center;gap:calc(1.1*var(--u));transition:opacity .2s}.fd .jn i{width:calc(2.6*var(--u));height:calc(2.6*var(--u));border-radius:50%;background:#0a1536;border:calc(.36*var(--u)) solid #c9d8ff;box-shadow:0 0 0 calc(.2*var(--u)) rgba(5,10,30,.7)}.fd .jn i.ok{background:#ffd23c;border-color:#fff}.fd .jn i.on{width:calc(3.6*var(--u));height:calc(3.6*var(--u));border-color:#fff;background:#3fd8ff}.fd .jn i.bs{width:calc(4*var(--u));height:calc(4*var(--u));border-radius:calc(.9*var(--u));transform:rotate(45deg) scale(.8);background:#7a0f22;border-color:#ff9c8c}.fd .jn i.bs.on{background:#ff2a45;border-color:#fff}' +
    '.fd.mn .en0,.fd.mn .jn,.fd.dm .jn{visibility:hidden}.fd.ci .en0,.fd.ci .jn,.fd.ul .en0,.fd.ul .jn{opacity:0}.fd.nq .pz{z-index:33}.fd.nq .en0{z-index:31;opacity:1}.fd.nq .sq,.fd.nq .ht{opacity:0}.fd.nq .jn{z-index:31}.fd.dm .nmQ{z-index:26}.fd.dm .en0{top:calc(9.4*var(--u))}.fd.dm .nmQ h4{display:none}.fd.dm .nmQ .nmw{bottom:calc(11.2*var(--u))}.hw.fdh .cp .bo2,.hwe .bo2{display:inline-block;width:.8em;height:1.05em;vertical-align:-.16em;margin:0 .08em}.hw.fdh .cp .bo2 svg,.hwe .bo2 svg{width:100%;height:100%;display:block}.fd .en0.lk .ba{box-shadow:0 0 0 calc(.5*var(--u)) #35f0ff,0 0 calc(3*var(--u)) calc(.8*var(--u)) rgba(60,235,255,.95)}.fd .sq{top:calc(14.3*var(--u))}' +
    '@media(orientation:portrait){.fd .en0{top:calc(9.6*var(--u))}.fd .jn{top:calc(10.2*var(--u))}.fd .sq{top:calc(16*var(--u))}}';
  function css() { if (document.getElementById('w1pwcss')) return; EN.css(); var s = document.createElement('style'); s.id = 'w1pwcss'; s.textContent = CSS; document.head.appendChild(s); }
  W.pwCss = css;
  function bar(D) { css(); var d = EN.bar(D); if (!D.H.jn) D.H.jn = el(D.ui, 'jn'); return d; }
  function dots(D) { var j = bar(D) && D.H.jn, m = D.o.max || 5, s = '', i; if (m > 8) { j.innerHTML = ''; return; } for (i = 1; i <= m; i++) s += '<i class="' + (i === m ? 'bs ' : '') + (i < D.round ? 'ok' : i === D.round ? 'on' : '') + '"></i>'; j.innerHTML = s; }
  P.gain = function (from, sec, s1, s2) { return EN.gain(this, from, sec, s1, s2); };
  P.lose = function () { EN.lose(this); };

  /* ===== 接到打怪獸 ===== */
  var FR = P.fresh; P.fresh = function () { var D = this; FR.call(D); if (W._nm) W._nm.kill(); D.ui.classList.remove('nq'); zero(D); bar(D); EN.clear(D); };
  var AK = P.ask; P.ask = function (q) { AK.call(this, q); this.tT = this.rt; };
  var TP = P.tap; P.tap = function (c) { var D = this, k = D.i; if (D.mode === 'ask' && !c.off && c.w === D.q.t[k][0]) { bar(D); D.gain(c.el, D.rt - D.tT, k ? 3 : 6, k ? 6 : 11); D.tT = D.rt; } return TP.call(D, c); };
  var BD = P.bad; P.bad = function (c) { this.lose(); this.tT = this.rt; return BD.call(this, c); };
  /* ⚡ 愈多，招式愈強 */
  var LO = ['str', 'flr', 'bls'], MI = ['vol', 'vly', 'wpn', 'fly'], HI = ['wpn', 'xsl', 'pet', 'brk'];
  var AC = P.act; P.act = function (i, n, fin) { var D = this, m = D.o.mv, t = D.en < 40 ? 'a' : D.en < 75 ? 'b' : 'c'; if (!m && n - 1 - i > 2) D.o.mv = W.bag('fg' + t, D.mvL ? D.mvL(t) : (t === 'a' ? LO : t === 'b' ? MI : HI).filter(function (k) { return GM[k]; })); AC.call(D, i, n, fin); D.o.mv = m; };
  var NX = P.next; P.next = function () { NX.call(this); if (this.mode !== 'end') dots(this); };
  /* 最後點句點、問號：⚡ 滿了 ➜ 大招；沒滿 ➜ 重重一下 */
  var UL = P.ult; P.ult = function (fin) {
    var D = this, last = !W.RK && D.o.max && D.round >= D.o.max; if (D.o.ult || D.en >= 100) return UL.call(D, fin);
    if (last) { D.mode = 'ult'; D.pop0 = 1; D.en = D.enV = 100; D.big('POWER UP!', 'gold', .75, 1.1); W.spr(D.e, 'cir', 0, { x: D.A.x, y: .03, z: 0, lay: 1, s: 4.6, d: 1.1, a: 1.1, g0: .2, g1: 1.05, rv: 4, dt: 1, ro: 3 }); return D.at(.95, function () { UL.call(D, fin); }); }
    D.mode = 'ult'; if (D.air) D.air = 0; var k = W.bag('fhv', D.hvL ? D.hvL() : ['wpn', 'pet', 'xsl'].filter(function (x) { return GM[x]; })), did = 0, go = function () { if (did || D.mode !== 'ult') return; did = 1; GM[k](D, function () { D.ko(fin); }); }; if (D.B.lie || D.B.c.n === 'gu') { D.rise(D.B, go); D.at(1.3, go); } else go();
  };
  /* 名字題：主角蓄力，⚡ 滿滿地等學生點出名字 */
  P.nameQ = function (k, cb) {
    var D = this, A = D.A, h = A.b.h, m = !!(W.WHO[h && h.who] || {}).male, how = !!D._how, L = Object.keys(W.FULT); D.mode = 'name'; D.air = 0; if (D.nmU.indexOf(k) < 0) D.nmU.push(k); if (D.B.lie) D.rise(D.B); D.clearCards(); D.ui.classList.add('nq'); D.tw(D.st.u.uDk, 'value', .42, .25); A.play('chg', { f: 0, sp: .9, bt: .2, rm: 0, lp: 1 });
    /* 鏡頭：橫的 ➜ 主角站在題目旁邊；直的 ➜ 主角站在題目和字卡中間 */
    D.shot = function (dt, c) { var pt = D.e.W / D.e.H < 1, k = 1 - Math.exp(-dt * 6), x = A.x + A.s * (pt ? .1 : 1.50); c.x += (x - c.x) * k; c.lx += (x - c.lx) * k; c.y += ((pt ? 1.0 : .95) - c.y) * k; c.ly += ((pt ? 1.22 : .98) - c.ly) * k; c.z += ((pt ? 5.4 : 3.9) - c.z) * k; };
    D.chT = [W.spr(D.e, 'cir', 0, { x: A.x, y: .03, z: 0, lay: 1, s: 4.4, d: 600, a: 1, g0: 1, g1: 1, rv: 1.6, dt: 1, ro: 3 }), W.spr(D.e, 'aura', 1, { x: A.x, y: 1.0, z: -.3, s: 2.9, sx: .66, d: 600, a: .8, c: '#ffd257', ca: .5, g0: 1, g1: 1, wv: .05, wy: .8, dt: 1, ro: 4 })];
    /* 等光點飛進去、能量條真的滿了，才出題（老師 12/26 訊息 68：以前早了半秒，看起來沒有滿）*/
    var qt = 0, go1 = function () { if (D.mode !== 'name') return; if (!EN.isFull(D) && (qt += .06) < 1.2) return D.at(.06, go1); W.nmGo(D.ui, k, { m: m, pool: L, lv: how ? 0 : undefined, demo: how, noshow: how, ty: how ? 'a' : undefined, ok: function (e, ms, i) { D.gain(null, ms / 1000, i ? 3 : 6, i ? 6 : 11); }, bad: function () { D.lose(); } }, function () { D.ui.classList.remove('nq'); (D.chT || []).forEach(function (s) { if (s && s.q) s.q.off = 1; }); D.chT = null; D.en = D.enV = 50; D.shot = null; D.mode = 'ult'; cb(); }); }; go1();
  };
  /* 自己玩的測試、示範 */
  var ST = P.step; P.step = function (dt) { var D = this, q; ST.call(D, dt); up(D, dt); q = W._nm; if (D.bot && q && !D._how) { D.nT = (D.nT || 0) + dt; if (D.nT > (D.bot > 1 ? .8 : .35)) { D.nT = 0; if (q.kind === 'show') { if (D.bot === 1) q.out(); } else { var w = q.need(), L = q.cards.filter(function (c) { return !c.off && (D.bot > 2 && Math.random() < .25 ? c.w !== w : c.w === w); }); if (L.length) q.tap(L[0]); } } } };
  /* 結束頁 */
  P.cnHTML = function () { return EN.html(this); };
  P.endMoves = function (g) { EN.used(this, g); };
  W.pwState = function (D) { return { en: D.en, pt: D.pt, nm: W._nm ? W._nm.kind : '', nmU: D.nmU }; };
})();
