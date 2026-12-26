/* world1/bout.js — 打怪獸（個人）：封面 ➜ 怎麼玩（秒懂動畫）➜ 5 回合 ➜ 錯題分析；暫停、時光倒流
   老師 2026-12-26 訊息 52～54。🔒 第一次一定看完「怎麼玩」，第二次可以跳過；有暫停、再播一次、慢速（全站規則）
   沒有「遊戲結束」：5 格血都扣完 ➜ 時光倒流，血補滿，再繼續。錯的句子下一局先出來（跟 World One 共用同一張清單） */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, rnd = U.rnd, el = W.el, SV = W.SV, S = W.sh, P = W.Duel.prototype, GP = W.Game.prototype;
  var LS = function (k, v) { try { if (v === undefined) return localStorage['w1_' + k]; localStorage['w1_' + k] = v; } catch (e) { return ''; } };
  function btn(p, c, h) { var b = document.createElement('button'); b.className = c; b.innerHTML = h; p.appendChild(b); return b; }
  var IC = { pz: '<svg viewBox="0 0 100 100"><path d="M24 14h18v72H24zM58 14h18v72H58z" fill="currentColor"/></svg>', go: '<svg viewBox="0 0 100 100"><path d="M24 10L88 50L24 90Z" fill="currentColor"/></svg>', sl: '<svg viewBox="0 0 100 100"><path d="M50 8L10 50L50 92ZM90 8L50 50L90 92Z" fill="currentColor"/></svg>', ok: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#17a34a" stroke="#fff" stroke-width="3"/><path d="M13 25l8 8 14-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>', no: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#d3122e" stroke="#fff" stroke-width="3"/><path d="M15 15l18 18M33 15L15 33" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>' };
  var CSS = '.fd.mn .hb,.fd.mn .sq,.fd.mn .ht,.fd.mn .pz,.fd.mn .wcs,.fd.dm .hb,.fd.dm .pz,.fd.dm .ht{visibility:hidden}.fd.dm .wcs{bottom:calc(11.6*var(--u))}' +
    '.fdm{padding:calc(2*var(--u)) calc(2.4*var(--u)) calc(2.4*var(--u));background:linear-gradient(180deg,rgba(6,14,46,.62),rgba(6,14,46,0) 36%,rgba(6,14,46,0) 52%,rgba(6,14,46,.80))}.fdm h1{margin:0;display:flex;flex-wrap:wrap;justify-content:center;line-height:1}.w1m.fdm h1 svg{display:block;height:calc(11.4*var(--u));width:auto;max-width:94vw}.w1m.fdm h1 svg+svg{margin-left:calc(-1.2*var(--u))}.w1m.fdm h1 small{flex:none;margin:calc(-.4*var(--u)) 30% 0;letter-spacing:.5em;text-indent:.5em;white-space:nowrap}.w1m.fdm .bx{margin-left:0;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:calc(1.6*var(--u)) calc(3*var(--u))}.w1m.fdm .col{display:flex;flex-direction:column;align-items:center;gap:calc(1.8*var(--u))}.w1m.fdm .col .go{min-width:calc(52*var(--u))}.w1m.fdm .pk{min-width:calc(16*var(--u))}.w1m.fdm .hc{width:calc(17*var(--u));height:calc(21.4*var(--u))}' +
    '.fdh{position:absolute;left:0;top:0;right:0;bottom:0;z-index:28;overflow:hidden}.fdh.nd .cp,.fdh.nd .ct{visibility:hidden}.hw.fdh .cp{position:absolute;left:50%;top:calc(.7*var(--u));-webkit-transform:translateX(-50%);transform:translateX(-50%);height:calc(8.4*var(--u))}.hw.fdh .cp.in{animation:fdhin .3s ease-out}@keyframes fdhin{0%{-webkit-transform:translateX(-50%) scale(.86);transform:translateX(-50%) scale(.86)}60%{-webkit-transform:translateX(-50%) scale(1.05);transform:translateX(-50%) scale(1.05)}100%{-webkit-transform:translateX(-50%);transform:translateX(-50%)}}.hw.fdh .ct{position:absolute;left:0;right:0;bottom:calc(1.6*var(--u));justify-content:center}.hw.fdh .ct button{height:calc(7.6*var(--u));min-height:52px;font-size:max(20px,calc(3.2*var(--u)))}.hw.fdh .ct .kp2{background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);color:#2a1703;border-color:#fff7d8}' +
    '@media(orientation:portrait){.w1m.fdm h1{flex-direction:column;align-items:center}.w1m.fdm h1 svg{height:calc(15*var(--u))}.w1m.fdm h1 svg+svg{margin:calc(-2.2*var(--u)) 0 0}.w1m.fdm .pk{min-width:calc(22*var(--u))}.w1m.fdm .hc{width:calc(24*var(--u));height:calc(29*var(--u))}.w1m.fdm .bx{flex-direction:column;align-items:center}.fd.dm .wcs{bottom:calc(15*var(--u))}.hw.fdh .ct{bottom:calc(3*var(--u))}}';
  function css() { W.menuCss(); W.howCss(); if (document.getElementById('w1btcss')) return; var s = document.createElement('style'); s.id = 'w1btcss'; s.textContent = CSS; document.head.appendChild(s); }

  /* ===== 換主角 ===== */
  P.who = function (k) { var D = this, b = D.A.b; D.o.who = k; b.h.skin(k); b.fx = W.WHO[k].fx; D.fc0 = 0; };
  /* ===== 新的一局 ===== */
  P.fresh = function () { var D = this, L, h = D.A.b.h, k; D.mode = 'load'; h.swF = h.wgF = h.lx = h.pull = h.arrow = 0; if (h.wk) h.arm(null); D.A.gone = D.A.gon = 0; D.A.b.fx = W.WHO[h.who].fx; for (k in D.pets || {}) D.pets[k].on = 0; (D.e.spL || []).forEach(function (s) { if (s.q) s.q.off = 1; }); D.st.u.uDk.value = 0; D.gyT = 0; D.ts = D.tsT = 1; D.stop = 0; D.tl = []; D.tws = []; D.que = []; D.bigs = []; D.H.bg.innerHTML = ''; D.busy = 1; D.freeze(0); D.air = 0; D.round = 0; D.hp = 5; D.best = 0; D.stat = { ok: 0, miss: 0, first: 0, sen: [] }; D.shot = null; D.bm = D.tk = null; D.beam && D.beam.set(V(), V(1, 0, 0), .01, 0); D.used = {}; L = GP.redoLoad.call(D); D.redo = D.all.filter(function (q) { return L.indexOf(q.en) >= 0; }); };
  var PQ = P.pickQ; P.pickQ = function () { var D = this, q; if (!D.o.q0 && D.redo && D.redo.length) { q = D.redo.shift(); (D.used = D.used || {})[q.en] = 1; return q; } return PQ.call(D); };
  var HT = P.hits; P.hits = function (n) { HT.call(this, n); this.best = Math.max(this.best || 0, this.combo); };

  /* ===== 封面 ===== 主角和怪獸面對面站著，鏡頭慢慢移動 */
  P.cover = function () {
    css(); var D = this, u = D.ui, m, gr = /^[34]$/.test(D.o.g) && !D._gs ? String(D.o.g) : LS('g') || '3', wh = D.o.who, go; D._gs = 1; D.fresh(); D.mode = 'menu'; u.classList.add('mn'); u.classList.remove('dm'); D.setG(gr); D.o.q0 = ''; D.o.mv = D.o.mv0 || '';
    var ns = D.o.stage || +W.bag('fst', D.stL()), fk = D.o.foe || W.bag('ffo', D.foL()); D.st.pre(ns, function () { D.foe(fk, function () { if (D.mode !== 'menu') return; D.face0(fk, ns); }); });
    m = D._menu = el(u, 'w1m fdm', '<h1>' + W.LT('MONSTER', { c: 'gold' }) + W.LT('BATTLE', { c: 'fire' }) + '<small>打怪獸</small></h1><div class="bx"><div class="rw" id="fdS"></div><div class="col"><div class="rw" id="fdG"></div><button class="go">▶ 開始</button></div></div>');
    m.addEventListener('pointerdown', function (e) { e.stopPropagation(); W.unlock(); });
    [['3', '三年級'], ['4', '四年級']].forEach(function (q) { var b = btn(m.querySelector('#fdG'), 'pk' + (gr === q[0] ? ' on' : ''), q[1]); b.onclick = function () { gr = q[0]; LS('g', gr); D.setG(gr); [].forEach.call(m.querySelectorAll('#fdG .pk'), function (x) { x.classList.toggle('on', x === b); }); }; }); btn(m.querySelector('#fdG'), 'pk hx', '怎麼玩');
    W.HEROES.forEach(function (q) { var k = q[0], b = btn(m.querySelector('#fdS'), 'hc' + (wh === k ? ' on' : ''), '<i style="background-image:url(' + W.root + 'world1/h/' + k + 'p.webp)"></i><b>' + q[1] + '</b>'); b.setAttribute('aria-label', q[1]); b.onclick = function () { if (wh === k) return; wh = k; LS('who', k); D.who(k); W.spr(D.e, 'cir', 1, { x: D.A.x, y: .03, z: 0, lay: 1, s: 4, d: .9, a: 1.1, c: W.WHO[k].fx, ca: .6, g0: .2, g1: 1.05, rv: 4, dt: 1, ro: 3 }); [].forEach.call(m.querySelectorAll('.hc'), function (x) { x.classList.toggle('on', x === b); }); }; });
    go = function (f) { return function () { W.unlock(); if (!D.B || !D.A.b.ready()) return; if (m.parentNode) m.parentNode.removeChild(m); D._menu = null; f(); }; };
    m.querySelector('.go').onclick = go(function () { if (D.o.how === 0) D.play(); else if (LS('fhow') !== '1') D.how(); else if (ruleOK(D)) rules(D, 1, function () { D.play(); }); else D.play(); }); m.querySelector('.hx').onclick = go(function () { D.how(); });
  };
  P.stL = function () { var L = [], i; for (i = 1; i <= 16; i++) L.push(String(i)); return this.o.stages || L; };
  P.foL = function () { return this.o.foes || Object.keys(W.FOE); };
  P.setG = function (g) { var D = this, b = W1BANK[g], L = []; D.o.g = +g; if (D.o.qs) return; Object.keys(b).forEach(function (z) { b[z].forEach(function (q) { (q.length ? q : [q]).forEach(function (x) { if (!L.some(function (y) { return y.en === x.en; })) L.push(x); }); }); }); D.all = L; D.used = {}; L = GP.redoLoad.call(D); D.redo = D.all.filter(function (q) { return L.indexOf(q.en) >= 0; }); };
  /* 封面的站法 */
  P.face0 = function (fk, ns) { var D = this, A = D.A, t = 0, F = W.Fig; if (D.B && D.B.b !== D.nf[1]) D.hide(D.B); D.B = new F(D, -1, D.nf[1]); D.B.gone = 0; A.stopSpin(); A.s = A.yw = 1; A.gone = A.gon = 0; A.x = -1.18; A.y = A.z = 0; A.vx = A.vy = 0; A.air = 0; A.lie = 0; A.play('ready', { bt: 0, rm: 0, lp: 1 }); A.b.h.swF = 1; D.B.x = 1.18; D.B.idle(0); D.st.show(ns); D.shot = function (dt, c) { t += dt; var a = e2(D) < 1, z = a ? 6.4 : 5.5, k = 1 - Math.exp(-dt * 5), x = Math.sin(t * .28) * .55; c.x += (x - c.x) * k; c.y += ((a ? 1.0 : .96) - c.y) * k; c.z += (z - c.z) * k; c.lx += (x * .35 - c.lx) * k; c.ly += ((a ? .66 : .62) - c.ly) * k; c.fov += (42 - c.fov) * k; }; for (var i = 0; i < 40; i++) D.shot(.05, D.cam); t = 0; D.coverOK = 1; };
  function e2(D) { return D.e.W / D.e.H; }

  /* 開始打：封面像玻璃一樣碎開 */
  P.play = function () { var D = this; D.fresh(); D.o.q0 = D.o.q00 || ''; D.o.max = D.o.max0 || 5; D.ui.classList.remove('dm'); D.glass1 = 1; D.next(); };

  /* ===== 暫停 ===== 最下面是動作素材的署名（授權規定要寫）*/
  P.onPause = function () {
    var D = this, m; if (D.pause || D.mode === 'menu' || D._how || D.mode === 'end' || D.mode === 'load') return; css(); D.pause = 1; W.hush(); m = D._pz = el(D.ui, 'w1m w1c w1p', '<h2>暫停</h2><button class="go">▶ 繼續打</button><button class="pk">回首頁</button><p>Motion data: Open Motion Project by ACCAD/The Ohio State University (CC BY 3.0)</p>'); m.addEventListener('pointerdown', function (e) { e.stopPropagation(); W.unlock(); });
    var out = function () { if (m.parentNode) m.parentNode.removeChild(m); D._pz = null; D.last = 0; D.pause = 0; }; m.querySelector('.go').onclick = out; m.querySelector('.pk').onclick = function () { out(); D.home(); };
  };
  P.home = function () { var D = this; if (D.H.sq) { D.H.sq.parentNode.removeChild(D.H.sq); D.H.sq = null; } D.clearCards(); D.ui.classList.remove('ul', 'ci'); D.st.u.uDk.value = 0; D.gyT = 0; D.cover(); };

  /* ===== 5 格血扣完 ➜ 時光倒流 ===== 大時鐘往回轉，血一格一格補滿 */
  var HU = P.hurt; P.hurt = function () { HU.call(this); if (this.hp <= 0) this.back = 1; };
  P.rewind = function (cb) {
    var D = this, A = D.A, e = D.e, i; D.back = 0; D.stat.back = (D.stat.back || 0) + 1; D.gyT = .9; D.big('REWIND!', 'ice', 1.3, 1.15); W.spr(e, 'clk', 0, { x: A.x, y: 1.25, z: -.8, s: 4.4, sx: 1.333, d: 1.9, a: 1.1, g0: .4, g1: 1, gp: 8, ro: 2, dt: 1, out: .15, at: function (q, x, dt) { q.r = (q.r || 0) + dt * 9; } }); W.spr(e, 'cir', 1, { x: A.x, y: .03, z: 0, lay: 1, s: 4, d: 1.8, a: 1.1, g0: .2, g1: 1, gp: 8, rv: -5, dt: 1, ro: 3 });
    for (i = 1; i <= 5; i++) (function (i) { D.at(.25 + i * .22, function () { D.hp = i; D.hpMe(); e.ring({ x: A.x, y: .1 + i * .3, z: 0 }, 1.4, { c: '#8ff0ff', m: .3 }); }); })(i); D.at(1.75, function () { D.gyT = 0; cb(); });
  };
  var PU = P.step; P.step = function (dt) { var D = this; PU.call(D, dt); if (D.back && D.mode === 'ask' && !D.busy) { D.busy = 1; D.mode = 'cnt'; D.rewind(function () { D.mode = 'ask'; D.busy = 0; if (D.que.length) D.pump(); }); } if (D._how) D._how.up(dt); };

  /* ===== 結束 ➜ 錯題分析（跟 World One 同一頁：第一次沒排對的句子，每一句聽兩次才解鎖）===== */
  P.onEnd0 = function () {
    var D = this; css(); D.ui.classList.add('mn'); D.H.sq && D.H.sq.parentNode && D.H.sq.parentNode.removeChild(D.H.sq); D.H.sq = null; D.shot = null; D.pause = 1;
    var g = D._cg = { stat: D.stat, ui: D.ui, coin: 0, cn: D.cnHTML ? D.cnHTML() : '<span>最高連擊</span><b>' + (D.best || 0) + '</b>', o: { g: D.o.g, set: D.o.set }, H: { co: { style: {} } }, redoSave: GP.redoSave, redoLoad: GP.redoLoad, out: function (again) { D._cg = null; D.pause = 0; D.last = 0; if (again) { D.rkKeep = 1; D.play(); } else D.home(); }, onEnd: D.o.onDone };
    W.cert(g); if (D.endMoves) D.endMoves(g);
  };

  /* ===== 怎麼玩（真的擂台＋一隻手示範）===== 一幕一件事：① 看中文 ② 照順序點英文字，正確＋快 ＝ ⚡ 多 ③ ⚡ 滿 100（手先指能量條）➜ 點出大招的名字 ➜ ⚡ 用掉，從 0 再開始 */
  /* 規則動畫（rules.js）：⚡ 怎麼來、滿了（full）、用完、位階。看過怎麼玩、還沒看過規則的人 ➜ 按〔開始〕先看一次 */
  function ruleOK(D) { return W.rules && W.RK && D.o.rules !== 0 && !W.rulesSeen(); }
  function rules(D, full, cb) { W.hush(); D.ui.classList.add('mn'); D.pause = 1; return W.rules(D.ui, { who: D.o.who, set: 'ft', full: full, done: function () { D.pause = 0; D.last = 0; cb(); } }); }
  P.how = function () {
    css(); var D = this, R, cp, r, end = null, si = -1, t = 0, skip = LS('fhow') === '1', q0 = W1BANK[3][4].filter(function (q) { return q.en === 'I am strong.'; })[0], me, wd = null, pb, sb, all0 = D.all, ult0 = D.o.ult, BO = '<i class="bo2">' + W.BOLT + '</i>';
    R = el(D.ui, 'hw fdh', '<div class="cp"></div><div class="ct"><button data-k="p"></button><button data-k="r">' + SV.re + '再播一次</button><button data-k="s">' + IC.sl + '慢速</button>' + (skip ? '<button class="kp2" data-k="k">跳過</button>' : '') + '</div>'); cp = R.querySelector('.cp'); ['pointerdown', 'pointermove', 'pointerup'].forEach(function (k) { R.addEventListener(k, function (e) { e.stopPropagation(); if (k === 'pointerdown') W.unlock(); }); });
    pb = R.querySelector('[data-k="p"]'); sb = R.querySelector('[data-k="s"]'); function pz(v) { D.pause = v ? 1 : 0; D.last = 0; pb.innerHTML = v ? IC.go + '繼續' : IC.pz + '暫停'; pb.classList.toggle('on', !!v); W.pause(v ? 1 : 0); } pz(0);
    pb.onclick = function () { pz(!D.pause); }; sb.onclick = function () { D.rate = D.rate === .55 ? 1 : .55; sb.classList.toggle('on', D.rate === .55); }; R.querySelector('[data-k="r"]').onclick = function () { pz(0); start(); }; if (skip) R.querySelector('.kp2').onclick = function () { pz(0); if (W._nm) W._nm.kill(); ruleOK(D) ? rule(1) : out(); };
    r = new W.Hand(R, 'r', { ui: D.ui, get t() { return D.rt; } }); r.sz = .55;
    function cap(n, h) { cp.innerHTML = '<span class="n">' + n + '</span><span>' + h + '</span>'; cp.classList.remove('in'); void cp.offsetWidth; cp.classList.add('in'); me.n = n; }
    function mid(d, fx, fy) { var b = d.getBoundingClientRect(), a = D.ui.getBoundingClientRect(); return [b.left - a.left + b.width * (fx === undefined ? .5 : fx), b.top - a.top + b.height * (fy === undefined ? .5 : fy)]; }
    function card() { var w = D.q.t[D.i][0]; return D.wc.filter(function (c) { return !c.off && c.w === w; })[0]; }
    function tapNext() { if (!wd) { if (D.mode !== 'ask' || D.busy || D.que.length) return; wd = card(); var ce = wd.el; r.go(function () { return mid(ce, .5, .62); }, .42); t = 0; } else if (t > .56) { r.tap(); var c = wd; wd = null; D.tap(c); return 1; } }
    var ST = [
      [function () { cap(1, '看<b>中文</b>'); }, function () { if (D.mode !== 'ask' || !D.H.sq) { t = 0; return 0; } if (!me.g) { me.g = 1; t = 0; r.go(function () { return mid(D.H.sq.L[0].querySelector('.z'), .5, .7); }, .45); } if (t > .6 && !me.a) { me.a = 1; r.tap(); } if (t > 1.05 && me.a === 1) { me.a = 2; r.tap(); } return t > 1.5; }],
      [function () { cap(2, '照順序點：<b>正確 ＋ 快</b> ＝ ' + BO + ' 多！'); wd = null; }, function () { if (D.mode === 'name') return 1; tapNext(); return 0; }],
      [function () { wd = null; me.b = me.f = 0; }, function () { var q = W._nm, c; if (D.mode !== 'name') { if (!me.b) { me.b = 1; r.off(); cap(4, W.RK ? BO + ' 大招用掉<b>一半</b>' : BO + ' 用掉了，<b>從 0 再開始</b>'); } return D.mode === 'win'; }
        /* 能量條真的滿了（光點飛進去、整條亮起來）才說滿了；手先指給學生看 */
        if (!me.f) { if (!W.EN.isFull(D) && t < 2) return 0; me.f = 1; t = 0; cap(3, BO + ' <b>滿 100</b>，可以放大招！'); var ba = D.H.en.querySelector('.ba'); D.H.en.classList.add('lk'); r.go(function () { return mid(ba, .92, .8); }, .4); return 0; }
        if (me.f === 1) { if (t > .5 && !me.t1) { me.t1 = 1; r.tap(); } if (t < 1.5 || !q) return 0; me.f = 2; me.t1 = 0; t = .4; D.H.en.classList.remove('lk'); cap(3, '點出<b>大招的名字</b>'); return 0; }
        if (!q || t < 1) return 0; if (!wd) { c = q.cards.filter(function (x) { return !x.off && x.w === q.need(); })[0]; if (!c) return 0; wd = c; r.go(function () { return mid(c.el, .5, .62); }, .42); t = 1; } else if (t > 1.56) { r.tap(); c = wd; wd = null; t = .7; q.tap(c); } return 0; }],
      [function () { me.c = 0; }, function () { if (t > 1.5 && !end && !me.ru) rule(); return 0; }]
    ];
    function next() { si++; t = 0; if (ST[si]) ST[si][0](); }
    function start() { if (end) { end.parentNode.removeChild(end); end = null; } R.classList.remove('nd'); W.hush(); D.fresh(); D.ui.classList.remove('mn', 'ul', 'ci'); D.ui.classList.add('dm'); D.all = [Object.assign({}, q0, { d: [q0.d[0]] })]; D.redo = []; D.o.q0 = ''; D.o.max = 99; D.o.mv = 'str'; D.o.ult = 'sword'; r.a = 0; r.f = null; r.hold = 0; r.d.style.opacity = r.r.style.opacity = 0; me.a = me.b = me.g = me.f = me.t1 = 0; D.H.en && D.H.en.classList.remove('lk'); si = -1; next(); D.H.sq && D.H.sq.parentNode.removeChild(D.H.sq); D.H.sq = null; D.clearCards(); D.next(); }
    /* 「滿 100 放大招」上面已經真的放過一次 ➜ full 0。按〔跳過〕的人（q ＝ 1）：還沒看過規則 ➜ 先看一次，看完直接開始 */
    function rule(q) { if (!W.rules || !W.RK || D.o.rules === 0) return fin(); r.off(); R.classList.add('nd'); me.ru = rules(D, q ? 1 : 0, function () { me.ru = null; if (q) out(); else fin(); }); }
    function fin() { LS('fhow', '1'); D.tl = []; R.classList.add('nd'); D.ui.classList.add('mn'); end = el(D.ui, 'w1m hwe', '<h2>換你了！</h2><div class="rl"><div>' + IC.ok + '<span><b>正確 ＋ 快</b> ＝ ' + BO + ' 多，招式更強</span></div><div>' + IC.no + '<span>點錯 ＝ ' + BO + ' 變少，<b>怪獸反擊</b></span></div></div><button class="go">▶ 開始</button><button class="pk">再看一次</button>'); end.addEventListener('pointerdown', function (e) { e.stopPropagation(); W.unlock(); }); end.querySelector('.go').onclick = out; end.querySelector('.pk').onclick = start; }
    function out() { if (end) end.parentNode.removeChild(end); if (R.parentNode) R.parentNode.removeChild(R); D._how = null; D.rate = 1; D.all = all0; D.o.mv = D.o.mv0 || ''; D.o.ult = ult0; if (W._nm) W._nm.kill(); W.hush(); D.ui.classList.remove('dm', 'ul', 'ci'); D.setG(D.o.g); D.play(); }
    me = D._how = { n: 0, up: function (dt) { t += dt; r.up(dt); if (ST[si] && ST[si][1]()) next(); }, out: out, get end() { return end; } }; start();
  };
  /* 自己玩的測試、量測用 */
  W.boutState = function (D) { return { mode: D.mode, round: D.round, i: D.i, busy: D.busy, hp: D.hp, how: D._how ? D._how.n : 0, menu: !!D._menu, end: !!D._cg }; };
})();
