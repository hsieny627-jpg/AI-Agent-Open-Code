/* world1/power.js — 打怪獸的 ⚡ 能量＋大招的名字題（老師 2026-12-26 訊息 57～59、61～63）
   規則只有一條：照順序點英文字，點得愈快 ⚡ 愈多。
   ・點對：第一個字 6 秒內 ＋30、11 秒內 ＋20、更慢 ＋10；其他的字 3 秒內 ＋30、6 秒內 ＋20、更慢 ＋10。點錯 －10（不會少於 0）
   ・⚡ 愈多，招式愈強（少：拳腳；中：能量彈、武器；多：夥伴、換地方）；⚡ 滿 100 ＝ 點出大招的名字 ➜ 放大招（用掉 100）
   ・沒有滿：最後一下用武器或夥伴重重打一下，也會打倒；最後一隻怪獸一定補滿 ➜ 每一局至少放一次大招
   ・加起來的 ⚡ ＝ 分數（D.pt）
   🔒 出名字題的時候：主角在後面蓄力，畫面不震、不閃 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, clamp = U.clamp, lerp = U.lerp, el = W.el, P = W.Duel.prototype, GM = W.FGM;
  var BOLT = '<svg viewBox="0 0 60 80"><path d="M37 3L7 46H27L20 77L54 30H33Z" fill="#ffe13a" stroke="#4a2402" stroke-width="6" stroke-linejoin="round"/></svg>';
  W.BOLT = BOLT;
  var CSS = '.fd .en0{position:absolute;left:calc(1.2*var(--u));top:calc(9.2*var(--u));height:calc(4.6*var(--u));z-index:7;pointer-events:none;display:flex;align-items:center;transition:opacity .2s}.fd .en0 .bo{width:calc(4*var(--u));height:calc(5.2*var(--u));flex:none;position:relative;z-index:2}.fd .en0 .bo svg{width:100%;height:100%;display:block}.fd .en0 .ba{position:relative;width:calc(24*var(--u));height:calc(2.8*var(--u));margin-left:calc(-1.2*var(--u));border-radius:calc(1.4*var(--u));background:#050a1e;border:calc(.3*var(--u)) solid #fff3cf;overflow:hidden}.fd .en0 .ba i{position:absolute;left:0;top:0;right:0;bottom:0;transform-origin:0 50%;background:linear-gradient(180deg,#fffbe0,#ffd83a 45%,#ff9a12)}.fd .en0.full .ba{border-color:#fff;box-shadow:0 0 calc(1.6*var(--u)) calc(.5*var(--u)) rgba(255,214,60,.95)}.fd .en0 b{margin-left:calc(1*var(--u));font-size:max(22px,calc(3.6*var(--u)));line-height:1;color:#ffe13a;min-width:2ch;text-shadow:0 2px 0 #1a0c00,0 0 calc(.7*var(--u)) #1a0c00,0 0 calc(.4*var(--u)) #1a0c00}.fd .en0 u{position:absolute;left:100%;margin-left:calc(1*var(--u));top:50%;text-decoration:none;white-space:nowrap;font-size:max(22px,calc(3.4*var(--u)));line-height:1;font-weight:900;color:#fff;opacity:0;-webkit-transform-origin:0 50%;transform-origin:0 50%;text-shadow:0 2px 0 #1a0c00,0 0 calc(.7*var(--u)) #1a0c00,0 0 calc(.4*var(--u)) #1a0c00}.fd .en0 u.m{color:#ff9c8c}' +
    '.fd .orb{position:absolute;left:0;top:0;width:calc(4.4*var(--u));height:calc(4.4*var(--u));margin:calc(-2.2*var(--u)) 0 0 calc(-2.2*var(--u));z-index:9;pointer-events:none;border-radius:50%;background:radial-gradient(circle,#fff 18%,#ffe13a 42%,rgba(255,150,20,.55) 62%,rgba(255,150,20,0) 72%)}' +
    /* 5 個地方：走到第幾個 */
    '.fd .jn{position:absolute;right:calc(1.4*var(--u));top:calc(9.5*var(--u));z-index:7;pointer-events:none;display:flex;align-items:center;gap:calc(1.1*var(--u));transition:opacity .2s}.fd .jn i{width:calc(2.6*var(--u));height:calc(2.6*var(--u));border-radius:50%;background:#0a1536;border:calc(.36*var(--u)) solid #c9d8ff;box-shadow:0 0 0 calc(.2*var(--u)) rgba(5,10,30,.7)}.fd .jn i.ok{background:#ffd23c;border-color:#fff}.fd .jn i.on{width:calc(3.6*var(--u));height:calc(3.6*var(--u));border-color:#fff;background:#3fd8ff}.fd .jn i.bs{width:calc(4*var(--u));height:calc(4*var(--u));border-radius:calc(.9*var(--u));transform:rotate(45deg) scale(.8);background:#7a0f22;border-color:#ff9c8c}.fd .jn i.bs.on{background:#ff2a45;border-color:#fff}' +
    '.fd.mn .en0,.fd.mn .jn,.fd.dm .jn{visibility:hidden}.fd.ci .en0,.fd.ci .jn,.fd.ul .en0,.fd.ul .jn{opacity:0}.fd.nq .pz{z-index:33}.fd.nq .en0{z-index:31;opacity:1}.fd.nq .sq,.fd.nq .ht{opacity:0}.fd.nq .jn{z-index:31}.fd.dm .nmQ{z-index:26}.fd.dm .en0{top:calc(9.4*var(--u))}.fd.dm .nmQ h4{display:none}.fd.dm .nmQ .nmw{bottom:calc(11.2*var(--u))}.hw.fdh .cp .bo2,.hwe .bo2{display:inline-block;width:.8em;height:1.05em;vertical-align:-.16em;margin:0 .08em}.hw.fdh .cp .bo2 svg,.hwe .bo2 svg{width:100%;height:100%;display:block}.fd .en0.lk .ba{box-shadow:0 0 0 calc(.5*var(--u)) #35f0ff,0 0 calc(3*var(--u)) calc(.8*var(--u)) rgba(60,235,255,.95)}.fd .sq{top:calc(14.3*var(--u))}' +
    /* 結束頁：⚡ 分數、這一局放過的大招 */
    '.w1e .nmU{display:flex;flex-wrap:wrap;justify-content:center;gap:calc(1.2*var(--u));margin:0 0 calc(1.2*var(--u))}.w1e .nmU button{display:flex;align-items:center;gap:calc(1*var(--u));padding:calc(.7*var(--u)) calc(1.6*var(--u)) calc(.7*var(--u)) calc(.8*var(--u));border-radius:calc(1.8*var(--u));border:calc(.3*var(--u)) solid #ffe08a;background:linear-gradient(180deg,#1b3a8c,#0b1a4c);color:#fff;font:inherit;text-align:left;touch-action:manipulation}.w1e .nmU .nmP{width:calc(7*var(--u));height:calc(7*var(--u));border-radius:calc(.9*var(--u))}.w1e .nmU b{display:block;font-size:max(22px,calc(3.2*var(--u)));line-height:1.15}.w1e .nmU em{display:block;font-style:normal;font-weight:900;color:#ffe13a;font-size:max(22px,calc(3.2*var(--u)));line-height:1.2}.w1e .cn .bo2{display:inline-block;width:.7em;height:.95em;vertical-align:-.12em;margin-right:.12em}.w1e .cn .bo2 svg{width:100%;height:100%;display:block}' +
    '@media(orientation:portrait){.fd .en0{top:calc(9.6*var(--u))}.fd .jn{top:calc(10.2*var(--u))}.fd .sq{top:calc(16*var(--u))}}';
  function css() { if (document.getElementById('w1pwcss')) return; var s = document.createElement('style'); s.id = 'w1pwcss'; s.textContent = CSS; document.head.appendChild(s); }

  /* ===== 能量條 ===== */
  function zero(D) { D.en = D.pt = D.enS = D.ptS = D.enV = D.ptV = 0; D.popT = null; D.nmU = []; }
  function bar(D) { var H = D.H, d = H.en; if (d) return d; css(); if (D.en === undefined) zero(D); d = H.en = el(D.ui, 'en0', '<div class="bo">' + BOLT + '</div><div class="ba"><i></i></div><b>0</b><u></u>'); d.f = d.querySelector('.ba i'); d.n = d.querySelector('b'); d.p = d.querySelector('u'); H.jn = el(D.ui, 'jn'); D.orbs = []; return d; }
  function draw(D) { var d = bar(D); d.f.style.transform = 'scaleX(' + clamp(D.enS / 100, 0, 1).toFixed(3) + ')'; d.n.textContent = Math.round(D.ptS); d.classList.toggle('full', D.enS >= 99.5); }
  function dots(D) { var j = bar(D) && D.H.jn, m = D.o.max || 5, s = '', i; if (m > 8) { j.innerHTML = ''; return; } for (i = 1; i <= m; i++) s += '<i class="' + (i === m ? 'bs ' : '') + (i < D.round ? 'ok' : i === D.round ? 'on' : '') + '"></i>'; j.innerHTML = s; }
  /* 右邊跳出來的字：SUPER! ＋30 */
  function pop(D, t, bad) { var p = bar(D).p; p.innerHTML = t.split(' ').map(W.wd).join(' '); p.className = bad ? 'm' : ''; D.popT = D.rt; }
  function up(D, dt) {
    if (!D.H.en) return; var k = 1 - Math.exp(-dt * 12), d = D.H.en, i, q, x; if (Math.abs(D.enS - D.enV) > .2 || Math.abs(D.ptS - D.ptV) > .4 || D.enS !== D.enS0) { D.enS = Math.abs(D.enS - D.enV) < .3 ? D.enV : lerp(D.enS, D.enV, k); D.ptS = Math.abs(D.ptS - D.ptV) < .5 ? D.ptV : lerp(D.ptS, D.ptV, k); D.enS0 = D.enS; draw(D); }
    if (D.popT !== null) { x = D.rt - D.popT; if (x > 1.1) { d.p.style.opacity = 0; D.popT = null; } else { d.p.style.opacity = x < .85 ? 1 : (1.1 - x) * 4; d.p.style.transform = 'translateY(-50%) scale(' + (x < .16 ? 1.7 - 4.4 * x : 1).toFixed(3) + ')'; } }
    for (i = D.orbs.length - 1; i >= 0; i--) { q = D.orbs[i]; q.t += dt; x = q.t / .46; if (x >= 1) { if (q.el.parentNode) q.el.parentNode.removeChild(q.el); D.orbs.splice(i, 1); D.enV = D.en; D.ptV = D.pt; continue; } x = x * x * (3 - 2 * x); var a = lerp(q.a[0], q.c[0], x), b = lerp(q.a[1], q.c[1], x), c = lerp(q.c[0], q.b[0], x), e = lerp(q.c[1], q.b[1], x); q.el.style.transform = 'translate3d(' + lerp(a, c, x).toFixed(1) + 'px,' + lerp(b, e, x).toFixed(1) + 'px,0) scale(' + (1.25 - .55 * x).toFixed(2) + ')'; }
  }
  /* 點對的字卡變成一顆光：飛過主角 ➜ 飛進能量條 */
  function orb(D, from) { var d = bar(D), u = D.ui.getBoundingClientRect(), a = from.getBoundingClientRect(), b = d.firstChild.getBoundingClientRect(), s = D.e.scr(V(D.A.x, D.A.y + 1.1, 0), 0); D.orbs.push({ el: el(D.ui, 'orb'), t: 0, a: [a.left - u.left + a.width / 2, a.top - u.top + a.height / 2], c: [s.x, s.y], b: [b.left - u.left + b.width / 2, b.top - u.top + b.height / 2] }); up(D, 0); }
  P.gain = function (from, sec, s1, s2) { var D = this, n = D._how || sec <= s1 ? 30 : sec <= s2 ? 20 : 10; D.en = Math.min(100, D.en + n); D.pt += n; pop(D, (n === 30 ? 'SUPER!' : n === 20 ? 'NICE!' : 'GOOD!') + ' +' + n); if (from) orb(D, from); else { D.enV = D.en; D.ptV = D.pt; } return n; };
  P.lose = function () { var D = this; D.en = Math.max(0, D.en - 10); D.pt = Math.max(0, D.pt - 10); D.enV = D.en; D.ptV = D.pt; pop(D, '−10', 1); };

  /* ===== 接到打怪獸 ===== */
  var FR = P.fresh; P.fresh = function () { var D = this; FR.call(D); if (W._nm) W._nm.kill(); D.ui.classList.remove('nq'); zero(D); bar(D); D.orbs.splice(0).forEach(function (q) { if (q.el.parentNode) q.el.parentNode.removeChild(q.el); }); D.H.en.p.style.opacity = 0; draw(D); };
  var AK = P.ask; P.ask = function (q) { AK.call(this, q); this.tT = this.rt; };
  var TP = P.tap; P.tap = function (c) { var D = this, k = D.i; if (D.mode === 'ask' && !c.off && c.w === D.q.t[k][0]) { bar(D); D.gain(c.el, D.rt - D.tT, k ? 3 : 6, k ? 6 : 11); D.tT = D.rt; } return TP.call(D, c); };
  var BD = P.bad; P.bad = function (c) { this.lose(); this.tT = this.rt; return BD.call(this, c); };
  /* ⚡ 愈多，招式愈強 */
  var LO = ['str', 'flr', 'bls'], MI = ['vol', 'vly', 'wpn', 'fly'], HI = ['wpn', 'xsl', 'pet', 'brk'];
  var AC = P.act; P.act = function (i, n, fin) { var D = this, m = D.o.mv, t = D.en < 40 ? 'a' : D.en < 75 ? 'b' : 'c'; if (!m && n - 1 - i > 2) D.o.mv = W.bag('fg' + t, (t === 'a' ? LO : t === 'b' ? MI : HI).filter(function (k) { return GM[k]; })); AC.call(D, i, n, fin); D.o.mv = m; };
  var NX = P.next; P.next = function () { NX.call(this); if (this.mode !== 'end') dots(this); };
  /* 最後點句點、問號：⚡ 滿了 ➜ 大招；沒滿 ➜ 重重一下 */
  var UL = P.ult; P.ult = function (fin) {
    var D = this, last = D.o.max && D.round >= D.o.max; if (D.o.ult || D.en >= 100) return UL.call(D, fin);
    if (last) { D.mode = 'ult'; D.pop0 = 1; D.en = D.enV = 100; D.big('POWER UP!', 'gold', .75, 1.1); W.spr(D.e, 'cir', 0, { x: D.A.x, y: .03, z: 0, lay: 1, s: 4.6, d: 1.1, a: 1.1, g0: .2, g1: 1.05, rv: 4, dt: 1, ro: 3 }); return D.at(.95, function () { UL.call(D, fin); }); }
    D.mode = 'ult'; if (D.air) D.air = 0; var k = W.bag('fhv', ['wpn', 'pet', 'xsl'].filter(function (x) { return GM[x]; })), did = 0, go = function () { if (did || D.mode !== 'ult') return; did = 1; GM[k](D, function () { D.ko(fin); }); }; if (D.B.lie || D.B.c.n === 'gu') { D.rise(D.B, go); D.at(1.3, go); } else go();
  };
  /* 名字題：主角蓄力，⚡ 滿滿地等學生點出名字 */
  P.nameQ = function (k, cb) {
    var D = this, A = D.A, h = A.b.h, m = !!(W.WHO[h && h.who] || {}).male, how = !!D._how, L = Object.keys(W.FULT); D.mode = 'name'; D.air = 0; if (D.nmU.indexOf(k) < 0) D.nmU.push(k); if (D.B.lie) D.rise(D.B); D.clearCards(); D.ui.classList.add('nq'); D.tw(D.st.u.uDk, 'value', .42, .25); A.play('chg', { f: 0, sp: .9, bt: .2, rm: 0, lp: 1 });
    /* 鏡頭：橫的 ➜ 主角站在題目旁邊；直的 ➜ 主角站在題目和字卡中間 */
    D.shot = function (dt, c) { var pt = D.e.W / D.e.H < 1, k = 1 - Math.exp(-dt * 6), x = A.x + A.s * (pt ? .1 : 1.50); c.x += (x - c.x) * k; c.lx += (x - c.lx) * k; c.y += ((pt ? 1.0 : .95) - c.y) * k; c.ly += ((pt ? 1.22 : .98) - c.ly) * k; c.z += ((pt ? 5.4 : 3.9) - c.z) * k; };
    D.chT = [W.spr(D.e, 'cir', 0, { x: A.x, y: .03, z: 0, lay: 1, s: 4.4, d: 600, a: 1, g0: 1, g1: 1, rv: 1.6, dt: 1, ro: 3 }), W.spr(D.e, 'aura', 1, { x: A.x, y: 1.0, z: -.3, s: 2.9, sx: .66, d: 600, a: .8, c: '#ffd257', ca: .5, g0: 1, g1: 1, wv: .05, wy: .8, dt: 1, ro: 4 })];
    W.nmGo(D.ui, k, { m: m, pool: L, lv: how ? 0 : undefined, demo: how, noshow: how, ty: how ? 'a' : undefined, ok: function (e, ms) { D.gain(null, ms / 1000, 4, 8); }, bad: function () { D.lose(); } }, function () { D.ui.classList.remove('nq'); (D.chT || []).forEach(function (s) { if (s && s.q) s.q.off = 1; }); D.chT = null; D.en = D.enV = 0; D.shot = null; D.mode = 'ult'; cb(); });
  };
  /* 自己玩的測試、示範 */
  var ST = P.step; P.step = function (dt) { var D = this, q; ST.call(D, dt); up(D, dt); q = W._nm; if (D.bot && q && !D._how) { D.nT = (D.nT || 0) + dt; if (D.nT > (D.bot > 1 ? .8 : .35)) { D.nT = 0; if (q.kind === 'show') { if (D.bot === 1) q.out(); } else { var w = q.need(), L = q.cards.filter(function (c) { return !c.off && (D.bot > 2 && Math.random() < .25 ? c.w !== w : c.w === w); }); if (L.length) q.tap(L[0]); } } } };
  /* 結束頁 */
  P.cnHTML = function () { return '<span><i class="bo2">' + BOLT + '</i>能量</span><b>' + this.pt + '</b>'; };
  P.endMoves = function (g) { var D = this, m = g._end, L = m && m.querySelector('.ls'), d; if (!L || !D.nmU || !D.nmU.length) return; W.nmCss(); d = document.createElement('div'); d.className = 'nmU'; D.nmU.forEach(function (k) { var b = document.createElement('button'); b.innerHTML = W.NM[k].t.map(function (w) { return W.nmPic(w[2]); }).join('') + '<span><b class="en">' + W.NM[k].t.map(function (w) { return W.wd(w[0]); }).join(W.NM[k].j ? '' : ' ') + (W.NM[k].e ? '!' : '') + '</b><em class="keepsp">' + W.nmZh(k) + '</em></span>'; b.onclick = function (e) { e.stopPropagation(); W.unlock(); W.nmSay(k, 0); }; d.appendChild(b); }); L.insertBefore(d, L.firstChild); };
  W.pwState = function (D) { return { en: D.en, pt: D.pt, nm: W._nm ? W._nm.kind : '', nmU: D.nmU }; };
})();
