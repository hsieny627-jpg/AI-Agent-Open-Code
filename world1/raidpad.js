/* world1/raidpad.js — 全班一起打怪獸：學生的平板（老師 2026-12-26 訊息 55、56、58、63）
   跟「個人打怪獸」一樣的打法（照順序點英文字，愈快 ⚡ 愈多，⚡ 滿了點出大招的名字），不一樣的地方：
   ・一直有題目：排好一句 ＝ 打倒一隻，大螢幕上自己的主角同時出招；沒有扣血（點錯 ＝ 怪獸反擊、⚡ 少 10）
   ・上面寫現在跟誰一起打：跟 12 號 一起打！（永遠說「一起打」，不說誰慢、不說「救」）
   ・換地方、別人幫了你 ➜ 都等這一句排好才換，不會打斷想答案
   ・答錯的句子：隔兩句再出一次
   new W.Pad(host, {seat, who, g, link}) ； link ＝ {S: 大螢幕給的狀態（raidlink.js 的 padS）, hit(⚡, 大招代號)} */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, el = W.el, DP = W.Duel.prototype, EN = W.EN, PD = {};
  var CSS = '.fd.pdm .hb.l .bx,.fd.pdm .hb.l b,.fd.pdm .pz,.fd.pdm .jn,.fd.pdm .en0>b{display:none}.fd.pdm .en0 u{margin-left:calc(1*var(--u))}.fd.pdm .hb{width:calc(50% - 15.6*var(--u))}.fd.pdm.pw0 .hb.r{visibility:hidden}' +
    '.pdb{display:inline-flex;align-items:center;justify-content:center;min-width:2.05em;height:1.42em;padding:0 .25em;margin:0 .12em;border-radius:.42em;background:linear-gradient(180deg,#2c55c4,#0b1a52);border:.12em solid #ffc93a;color:#fff;font-style:normal;font-family:Arial,sans-serif;font-weight:900;line-height:1;vertical-align:middle}' +
    '.pdme{position:absolute;left:calc(9*var(--u));top:calc(1.5*var(--u));z-index:7;display:flex;align-items:center;gap:calc(1.2*var(--u));font-weight:900;line-height:1;color:#ffe13a;font-size:calc(4.9*var(--u));text-shadow:0 0 calc(.8*var(--u)) #06102e,0 2px 3px #000;font-variant-numeric:tabular-nums;pointer-events:none}.pdme .pdb{font-size:calc(4.3*var(--u))}.pdme.p b{animation:pdp .3s}@keyframes pdp{40%{transform:scale(1.35)}}' +
    '.pdmp{position:absolute;left:50%;top:calc(1.6*var(--u));transform:translateX(-50%);z-index:7;display:flex;align-items:center;pointer-events:none}.pdmp i{display:flex;align-items:center;justify-content:center;width:calc(4*var(--u));height:calc(4*var(--u));border-radius:50%;background:#101a44;border:calc(.35*var(--u)) solid #8e9cc6;font-style:normal;font-weight:900;font-size:calc(2.5*var(--u));color:#dbe4ff;flex:none}.pdmp i svg{width:74%;height:74%}.pdmp b{width:calc(1.3*var(--u));height:calc(.6*var(--u));background:#5a678f}.pdmp .d{background:#17a34a;border-color:#eafff0}.pdmp .n{background:linear-gradient(180deg,#ffe27a,#f0a11c);border-color:#fff;color:#2a1703;transform:scale(1.25);margin:0 calc(.5*var(--u));box-shadow:0 0 calc(1.6*var(--u)) #ffd45a}' +
    '.pdw{position:absolute;right:calc(1.4*var(--u));top:calc(9*var(--u));z-index:7;height:calc(5.2*var(--u));display:flex;align-items:center;padding:0 calc(1.6*var(--u));border-radius:calc(2.6*var(--u));background:rgba(6,14,48,.86);border:calc(.28*var(--u)) solid #8ff0a8;color:#fff;font-weight:900;font-size:max(20px,calc(3.2*var(--u)));line-height:1;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .2s}.pdw.on{opacity:1}.pdw.g{background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);border-color:#fff;color:#2a1703}.pdw.g b{color:#8a1500}.pdw b{margin-right:.35em;color:#ffe13a;font-variant-numeric:tabular-nums}' +
    '.pdc{position:absolute;left:0;right:0;top:0;bottom:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(2*var(--u));text-align:center;pointer-events:none;color:#fff;font-weight:900;font-size:calc(7*var(--u));line-height:1.25;text-shadow:0 0 calc(1.4*var(--u)) #06102e,0 calc(.4*var(--u)) calc(.8*var(--u)) #000;background:rgba(6,14,46,.34)}.pdc svg.ar{width:calc(13*var(--u));height:calc(13*var(--u));animation:pda 1.1s ease-in-out infinite}@keyframes pda{50%{transform:translateY(calc(-2*var(--u)))}}' +
    '.pdr{position:absolute;left:0;right:0;top:0;bottom:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(1.8*var(--u));background:rgba(5,10,34,.60);color:#fff;font-weight:900;text-align:center;animation:pdf .4s}@keyframes pdf{0%{opacity:0}}.pdr .lt{height:calc(13*var(--u));width:auto;overflow:visible}.pdr .bx2{display:flex;align-items:center;gap:calc(3*var(--u));padding:calc(2.4*var(--u)) calc(4*var(--u));border-radius:calc(3*var(--u));background:linear-gradient(180deg,#1c3f94,#0c1c56);border:calc(.5*var(--u)) solid #ffc93a;box-shadow:0 0 0 calc(.35*var(--u)) #5a3208}.pdr .rk{font-size:calc(5*var(--u));line-height:1.1}.pdr .rk p{margin:calc(1*var(--u)) 0 0;display:flex;align-items:baseline;justify-content:center;gap:calc(1.2*var(--u));font-size:calc(6*var(--u));line-height:1}.pdr .rk b{font-size:calc(15*var(--u));line-height:1;color:#ffe13a;font-variant-numeric:tabular-nums}.pdr .li{display:flex;flex-direction:column;gap:calc(1.1*var(--u));text-align:left}.pdr .li div{display:flex;align-items:center;gap:calc(1.4*var(--u));font-size:calc(4.6*var(--u));line-height:1.15}.pdr .li b{color:#ffe13a;font-size:calc(6*var(--u));min-width:2.2em;text-align:right;font-variant-numeric:tabular-nums}.pdr button{pointer-events:auto;font:inherit;font-weight:900;font-size:max(24px,calc(4.6*var(--u)));line-height:1;color:#2a1703;padding:calc(1.9*var(--u)) calc(5*var(--u));border-radius:calc(4.6*var(--u));border:calc(.4*var(--u)) solid #7c4a0c;background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);box-shadow:0 calc(.6*var(--u)) 0 #6d420c;touch-action:manipulation}' +
    '@media(orientation:portrait){.pdmp{top:calc(16.6*var(--u))}.fd.pdm .hb{width:calc(50% - 2*var(--u))}.pdw{top:calc(9.4*var(--u))}.fd.pdm .sq{top:calc(23.4*var(--u))}.pdr .bx2{flex-direction:column}}';
  function css() { if (document.getElementById('w1pdcss')) return; var s = document.createElement('style'); s.id = 'w1pdcss'; s.textContent = CSS; document.head.appendChild(s); }
  function bd(n) { return '<i class="pdb">' + n + '</i>'; }
  var OK = '<svg viewBox="0 0 48 48"><path d="M10 25l10 10 18-21" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>', DR = '<svg viewBox="0 0 64 64"><path d="M6 30L18 8l6 11 8-13 8 13 6-11 12 22-6 6 2 12-14 2-8 10-8-10-14-2 2-12z" fill="#1f9aa0" stroke="#4a2402" stroke-width="3.5" stroke-linejoin="round"/><circle cx="23" cy="32" r="6" fill="#ffe9a0" stroke="#4a2402" stroke-width="2.5"/><circle cx="41" cy="32" r="6" fill="#ffe9a0" stroke="#4a2402" stroke-width="2.5"/><path d="M24 46h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>';
  /* 往上看：大螢幕 */
  var UP = '<svg class="ar" viewBox="0 0 100 100"><rect x="14" y="8" width="72" height="44" rx="6" fill="#0b1a52" stroke="#ffd45a" stroke-width="6"/><path d="M50 94V64M34 78l16-17 16 17" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* 大怪獸（跟同伴一起打）＝ 大一號；魔王 ＝ 發條巨龍 */
  var FX = { bldB: ['bld', 1.24], eyeB: ['eye', 1.34], tnkB: ['tnk', 1.24] }, NM = { bld: '刀鋒機兵', eye: '飛天魔眼', tnk: '重砲戰車', drg: 'DRAGON' };

  W.Pad = function (host, o) {
    o = o || {}; var D = new W.Duel(host, { g: o.g || 3, who: o.who || 'b24', q: o.q, dpr: o.dpr, qs: o.qs }), k; W.pwCss(); css(); for (k in PD) D[k] = PD[k]; D.lk = o.link; D.seat = o.seat; D.plc = 0; D.again = []; D.evI = 0; D.po = o; D.ui.classList.add('pdm', 'pw0');
    var H = D.H; H.me = el(D.ui, 'pdme', bd(o.seat) + '<b>0</b>'); H.mp = el(D.ui, 'pdmp'); H.pw = el(D.ui, 'pdw'); return D;
  };
  /* 開始：第一次叫 */
  PD.go = function (cb) { var D = this, S = D.lk.S, n = S && S.st || 1; D.stat = { ok: 0, miss: 0, first: 0, sen: [] }; D.setG(D.o.g); D.redo = []; EN.zero(D); EN.bar(D); if (W.rkNew) W.rkNew(D); D.tellRk(0); D.hits(0); D.A.gone = 0; D.st.pre(n, function () { D.stand(n); D.first = 1; D.next(); if (cb) cb(); }); };
  /* 主角站好 */
  PD.stand = function (n) { var D = this, A = D.A; if (D.B) D.hide(D.B); D.tl = []; D.tws = []; D.air = 0; D.hold = 0; D.gyT = 0; D.ts = D.tsT = 1; A.stopSpin(); A.s = A.yw = 1; A.big = A.b.big; A.x = -1.45; A.y = A.z = 0; A.vx = A.vy = 0; A.air = 0; A.lie = 0; A.gone = 0; A.idle(0); D.st.show(n); D.camSnap(); if (!D.fc0) { D.fc0 = 1; D.H.l.querySelector('b').textContent = ''; D.face(A, 'l', null); } };
  /* ⚡ 條：全班一起打的時候，大約兩句放一次大招（分數照樣全部加）*/
  PD.gain = function (from, sec, s1, s2) { var D = this, e = D.en, n = EN.gain(D, from, sec, s1, s2); D.en = Math.min(100, e + n * .45); if (!from) D.enV = D.en; return n; };
  PD.hurt = function () { }; PD.freeze = function (v) { DP.freeze.call(this, v); };
  /* 上面的字 */
  PD.top = function () {
    var D = this, S = D.lk.S, H = D.H, i, h; if (!S) return; h = S.pt || 0; if (h !== D._pt) { D._pt = h; H.me.lastChild.textContent = h; H.me.classList.remove('p'); void H.me.offsetWidth; H.me.classList.add('p'); }
    h = S.p + '/' + S.n + S.m; if (h !== D._mp) { D._mp = h; h = ''; for (i = 1; i <= S.n; i++) h += (i > 1 ? '<b class="' + (i <= S.p ? 'd' : '') + '"></b>' : '') + '<i class="' + (i < S.p || S.m === 'win' ? 'd' : i === S.p ? 'n' : '') + '">' + (i < S.p || S.m === 'win' ? OK : i === S.n ? DR : i) + '</i>'; H.mp.innerHTML = h; }
    /* 加分：自己排好、跟同伴一起打倒、同學幫了忙 */
    if (S.ev && S.ev[0] !== D.evI) { D.evI = S.ev[0]; if (S.ev[1] !== 'boss' || D.rt - (D.wT0 || -9) > 1.4) D.tip(S.ev[1] === 'got' ? bd(S.ev[3][0]) + '號幫了你！排好這一句 ➜ <b>+' + S.ev[2] + '</b>' : '<b>+' + S.ev[2] + '</b>' + (S.ev[4] ? '<b>+' + S.ev[4] + '</b>' : '') + (S.ev[1] === 'help' ? '幫了' + bd(S.ev[3][0]) + '號！' : S.ev[3].length ? '跟' + bd(S.ev[3][0]) + '號 一起打倒！' : ''), S.ev[1] === 'got' ? 2.6 : 1.7); }
    if (D.wT !== undefined && D.rt > D.wT) { D.wT = undefined; D.who2(); }
    if (S.hp !== D._hp && D.aim && D.aim.k === 'boss') { D._hp = S.hp; D.hpFoe(Math.max(.02, S.hp)); }
  };
  PD.tip = function (h, s) { var w = this.H.pw; w.innerHTML = h; w.className = 'pdw on g'; this.wT = this.rt + s; this.wT0 = this.rt; };
  /* 現在跟誰一起打 */
  PD.who2 = function () { var D = this, a = D.aim, w = D.H.pw; if (D.wT !== undefined) return; if (a && (a.k === 'pair' || a.k === 'help') && a.w.length) { w.innerHTML = '跟' + bd(a.w[0]) + '號 一起打！'; w.className = 'pdw on'; } else if (a && a.k === 'boss') { w.innerHTML = '全班一起打！'; w.className = 'pdw on'; } else w.className = 'pdw'; };
  /* 中間的大字（等大螢幕的時候才有）*/
  PD.cen = function (h) { var D = this, d = D.H.pc; if (!h) { if (d && d.parentNode) d.parentNode.removeChild(d); D.H.pc = null; D._cn = ''; return; } if (D._cn === h) return; if (d && d.parentNode) d.parentNode.removeChild(d); D._cn = h; D.H.pc = el(D.ui, 'pdc', h); };
  /* 告訴大螢幕：我現在是第幾階（up ＝ 剛剛升上去的）*/
  PD.tellRk = function (up) { var D = this; if (D.lk.rank && D.rkI !== undefined) D.lk.rank(D.rkI, up ? 1 : 0); };

  /* ===== 一隻一隻 ===== */
  PD.next = function () {
    var D = this, S = D.lk.S; D.round++; D.clearCards(); if (!S || (S.m !== 'fight' && S.m !== 'boss' && S.m !== 'win')) return D.hold1(); if (S.m === 'win') return D.vic(); D.cen(''); if (S.p !== D.plc) return D.goto1(function () { D.mon(); }); if (S.k === 'wait') return D.hold1(); D.mon();
  };
  /* 等大螢幕：還沒開始、全班正在往下一個地方走 */
  PD.hold1 = function () { var D = this; D.mode = 'wait'; D.busy = 1; D.aim = null; D.who2(); if (D.H.sq) { D.H.sq.parentNode.removeChild(D.H.sq); D.H.sq = null; } if (D.st.n && !D.A.air) D.A.idle(.2); };
  PD.waitUp = function () { var D = this, S = D.lk.S; if (!S) return; if (S.m === 'win' || ((S.m === 'fight' || S.m === 'boss') && (S.k !== 'wait' || S.p !== D.plc))) { D.round--; return D.next(); } D.cen(S.m === 'how' ? UP + '<span>看大螢幕！</span>' : S.m === 'clear' || S.p !== D.plc || S.m === 'in' ? '<span>大門打開了！</span>' : ''); };
  /* 換地方：世界像玻璃一樣碎開 ➜ 後面是下一個地方 */
  PD.goto1 = function (cb) {
    var D = this, S = D.lk.S, p = S.p, n = S.st; D.plc = p; D.mode = 'go'; D.st.pre(n, function () { var f = function () { D.stand(n); D.big(p === S.n ? 'DRAGON' : 'GO!', p === S.n ? 'red' : 'fire', .62, 1.2); D.at(.62, cb); }; if (D.first && D.st.n === n) f(); else D.glass(f); D.first = 0; });
  };
  /* 下一隻怪獸：從天上落下來；題目馬上出來，不用等 */
  PD.mon = function () {
    var D = this, S = D.lk.S, A = D.A, a = D.aim = { k: S.k, w: (S.w || []).slice(), h: S.h }, k = a.k === 'boss' ? 'drg' : W.bag('pdf', ['bld', 'eye', 'tnk']) + (a.k === 'pair' ? 'B' : ''), q = D.pickQ(); D.mode = 'in';
    D.foe(k, function () {
      var B = D.B, same = B && B.b === D.nf[1] && k === 'drg' && !B.gone; if (B && !same) D.hide(B); B = D.B = D.nf[1].f; if (B.b.reset && !same) B.b.reset(); B.gone = 0; B.s = -1; D.air = 0; D.hold = 0; D.gyT = 0; D.ts = D.tsT = 1; D.shot = null; A.gone = 0; A.stopSpin(); A.s = 1; A.air = 0; A.g = 0; A.lie = 0; A.vx = A.vy = 0; if (Math.abs(A.x + 1.45) > .05 || A.y > .02) { D.tw(A, 'x', -1.45, .26); D.tw(A, 'y', 0, .2); } A.idle(.16);
      if (!same) { B.stopSpin(); B.lie = 0; B.vx = 0; B.x = k === 'drg' ? 1.5 : 1.45; B.out = 0; B.fr = .0005; B.idle(0); if (k === 'drg') { B.y = 0; B.air = 0; } else { B.y = 5.2; B.fly(0, -13, 14); B.onLand = function () { B.vx = 0; B.fr = .0005; B.idle(.1); W.spr(D.e, 'cir', 4, { x: B.x, y: .03, z: 0, lay: 1, s: 3.4, d: .5, a: .8, g0: .2, g1: 1.1, dt: 1, ro: 3 }); for (var i = 0; i < 5; i++) D.dust(B.x + rnd(-.7, .7), .9); }; } }
      D.ui.classList.remove('ul', 'mn', 'ci', 'pw0'); D.hudFoe({ n: NM[k.slice(0, 3)] || '', c: '#ff4a3a' }, k); D.hpFoe(k === 'drg' ? Math.max(.02, S.hp) : a.k === 'pair' && a.h ? .5 : 1); D.H.l.querySelector('b').textContent = ''; if (D._fk !== k) { D._fk = k; D.face(B, 'r', A); if (k === 'drg') B.y = 0; else B.y = 5.2; }
      D.who2(); D.pt0 = D.pt; D.slots(q); D.ask(q);
    });
  };
  PD.foe = function (k, cb) { var D = this, F = D.fs = D.fs || {}, b = F[k], x = FX[k]; if (!b) { b = F[k] = k === 'drg' ? new W.DB(D) : new W.PB(D, x ? x[0] : k, { sc: x ? x[1] : 1, big: x ? 1.2 : 1.1, pf: { b: [0, .04, 2.3, 22, .02], e: [0, 0, 2.3, 30, 0], t: [0, .02, 2.3, 28, 0] }[k[0]], red: x ? 1 : 0 }); } D.nf = [k, b]; if (!b.f) { new W.Fig(D, -1, b); b.f.gone = 1; } var w = function () { if (b.ready()) return cb(); b.up(.001, b.f); setTimeout(w, 60); }; w(); };
  /* 答錯的句子：隔兩句再出一次 */
  PD.pickQ = function () { var D = this, i, q; for (i = 0; i < D.again.length; i++) if (D.again[i].at <= D.round) { q = D.again.splice(i, 1)[0].q; return q; } return DP.pickQ.call(D); };
  PD.brk = function (fin) { this.string(['hok', 'bsk'], fin); };

  /* 排好了 ➜ 告訴大螢幕（⚡ 沒滿 ＝ 馬上；滿了 ＝ 點出大招的名字以後）*/
  PD.send = function (big) { var D = this; D.lk.hit(Math.max(0, D.pt - (D.pt0 || 0)), big || ''); };
  PD.ult = function (fin) { var D = this; if (D.en < 100) D.send(''); DP.ult.call(D, fin); };
  PD.nameQ = function (k, cb) { var D = this; DP.nameQ.call(D, k, function () { D.send(k); cb(); }); };
  PD.ko = function (fin) {
    var D = this, A = D.A, B = D.B, a = D.aim || { k: 'solo', w: [] }, h = a.k === 'pair' && !a.h; D.hits(0); D.ts = .45; D.tsT = 1; B.stopSpin(); if (D.miss) D.again.push({ q: D.q, at: D.round + 3 });
    if (a.k === 'boss') { D.mode = 'ko2'; B.b.act('la'); B.fl = 1; B.vx = A.s * 1.6; D.at(.22, function () { D.win(fin); }); }
    else if (h) { D.mode = 'ko2'; D.hpFoe(.5); B.out = 1; B.play('la', { f: 6, sp: .8, bt: .05, rm: 0 }); B.fly(A.s * 9, 4.2, 9); B.wp = -2.4; D.tip('打中了！換' + bd(a.w[0]) + '號', 1.6); D.at(.40, function () { B.gone = 1; D.win(fin); }); }
    else { D.hpFoe(0); D.mode = 'ko'; B.play('la', { f: 6, sp: .8, bt: .05, rm: 0 }); B.fly(A.s * 3.2, 4.2, 9); B.wp = -1.4; D.at(.50, function () { D.win(fin); }); }
  };
  /* 唸整句，字一個一個亮；唸完 ➜ 下一隻 */
  PD.win = function (fin) {
    var D = this, A = D.A, a = D.aim || {}, h = A.b.h, q = D.q, s = Math.max(1.25, (q.s || 1.4) + .45); if (D.mode === 'vic') return; if (D.mode === 'ko') D.at(.34, function () { if (D.mode === 'win' && D.B) D.B.gone = 1; }); D.mode = 'win'; A.air = 0; A.g = 0; if (A.y > .02) D.tw(A, 'y', 0, .12); var x1 = A.x; if (a.k === 'boss') { /* 巨龍還在 ➜ 主角跳回左邊，不擋到牠 */ x1 = -1.65; A.s = 1; A.stopSpin(); if (Math.abs(A.x - x1) > .1) D.tw(A, 'x', x1, .26); } A.play('swu', { f: 0, sp: 1.15, bt: .16, rm: 0, nx: 'gd' }); if (h) h.swF = 1; W.spr(D.e, 'cir', 0, { x: x1, y: .03, z: 0, lay: 1, s: 4.4, d: 1.5, a: 1, g0: .3, g1: 1, gp: 6, rv: .9, out: .3, dt: 1, ro: 3 });
    D.ui.classList.remove('ul'); D.clearCards(); D.lit(q);
    /* 只剩主角 ➜ 鏡頭看主角；巨龍還在 ➜ 鏡頭照舊，兩個都看得到 */
    D.shot = a.k === 'boss' ? null : function (dt, c) { var k = 1 - Math.exp(-dt * 5), pt = D.e.W / D.e.H < 1, x = clamp(A.x, -1.9, 1.9) + (A.x < 0 ? .7 : -.7); c.x += (x - c.x) * k; c.lx += (x - c.lx) * k; c.y += (.95 - c.y) * k; c.ly += (1.15 - c.ly) * k; c.z += ((pt ? 6.2 : 5) - c.z) * k; c.fov += ((pt ? 52 : 42) - c.fov) * k; }; D.stat.sen.push({ en: q.en, z: q.z, miss: D.miss, t: q.t, sec: D.rt - D.t0, wr: D.wr, q: q }); D.at(s, function () { if (h) h.swF = 0; if (fin) fin(); if (D.mode !== 'vic') D.next(); });
  };

  /* ===== 全班贏了 ===== */
  PD.vic = function () {
    var D = this, A = D.A, h = A.b.h, S = D.lk.S, i; D.mode = 'vic'; D.cen(''); D.busy = 1; D.que = []; D.freeze(0); D.clearCards(); D.hits(0); if (D.H.sq) { D.H.sq.parentNode.removeChild(D.H.sq); D.H.sq = null; } D.shot = null; D.aim = null; D.who2(); if (D.B && !D.B.gone && D.B.b.boom) { if (!D.B.b.o) D.B.b.up(.001, D.B); D.B.b.boom(); }
    D.top(); D.at(.55, function () { D.big('VICTORY!', 'gold', 2.0, 1); A.stopSpin(); A.play('swu', { f: 0, sp: .9, bt: .2, rm: 0 }); if (h) h.swF = 1; W.fx(D.e, 'pillar', { c: '#ffd257', x: A.x, y: 2.5, z: -.55, s: 7, sx: .42, d: 3, a: .62, hold: 1, ro: 5, dt: 1 }); W.spr(D.e, 'cir', 0, { x: A.x, y: .03, z: 0, lay: 1, s: 5.2, d: 3.4, a: 1, g0: .3, g1: 1, gp: 6, rv: .7, out: .2, dt: 1, ro: 3 }); });
    for (i = 0; i < 8; i++) D.at(.7 + i * .24, function () { W.spr(D.e, 'brs', [0, 1, 2, 8, 10, 13, 14][Math.floor(rnd(0, 7))], { x: rnd(-2.6, 2.8), y: rnd(1.9, 3.3), z: -.6, s: rnd(1.2, 2.2), d: rnd(.7, 1.1), a: .9, g0: .2, g1: 1.15, out: .5, dt: 1, ro: 3 }); }); /* 全班打贏了 ➜ 有升階的人，自己的平板演典禮；演完 ➜ 成績 */ D.at(3.0, function () { if (W.rkRise && W.rkRise(D, function () { D.mode = 'vic'; D.busy = 1; D.tellRk(1); D.res(); })) return; D.res(); });
  };
  PD.res = function () {
    var D = this, S = D.lk.S, n = D.stat.sen.length, w = D.stat.sen.filter(function (x) { return x.miss; }).length, d; if (D.H.pr) return; d = D.H.pr = el(D.ui, 'pdr', W.LT('VICTORY!', { c: 'gold' }) + '<div class="bx2"><div class="rk"><span>' + bd(D.seat) + '號</span><p>第<b>' + S.rk + '</b>名</p></div><div class="li"><div><b>' + S.pt + '</b>分</div><div><b>' + n + '</b>句排好了</div></div></div>'); d.addEventListener('pointerdown', function (e) { e.stopPropagation(); W.unlock(); });
    var b = document.createElement('button'); b.textContent = w ? '🔊 再聽一次 答錯的句子' : '▶ 完成'; d.appendChild(b); b.onclick = function () { if (d.parentNode) d.parentNode.removeChild(d); D.H.pr = null; if (w) D.onEnd0(); else D.done1(); };
  };
  PD.done1 = function () { var D = this; D.mode = 'done'; D.ui.classList.remove('mn'); D.cen('<span>✔ 完成！</span>'); if (D.po.onDone) D.po.onDone(D.stat); };
  PD.play = PD.home = function () { this.done1(); };
  /* 老師按了「再玩一次」➜ 平板自己從第 1 個地方開始 */
  PD.redo1 = function () { var D = this, g = D._cg; if (D._rk) { D._rk.quit = 1; D._rk.out(); } if (W._nm) W._nm.kill(); W.hush(); if (g) { D._cg = null; if (g._end && g._end.parentNode) g._end.parentNode.removeChild(g._end); } if (D.H.pr) { if (D.H.pr.parentNode) D.H.pr.parentNode.removeChild(D.H.pr); D.H.pr = null; } D.pause = 0; D.last = 0; D.ui.classList.remove('mn', 'nq', 'ul', 'ci'); D.ui.classList.add('pw0'); D.cen(''); D.aim = null; D.wT = undefined; D.who2(); D.que = []; D.busy = 1; D.shot = null; D.plc = 0; D.round = 0; D.again = []; D.evI = 0; D._pt = -1; EN.clear(D); D.go(); };

  /* ===== 每一格 ===== */
  PD.step = function (dt) {
    var D = this, S = D.lk.S; DP.step.call(D, dt); if (S && S.r && D.rn && S.r !== D.rn) { D.rn = S.r; return D.redo1(); } if (S && S.r) D.rn = S.r; D.top(); if (D.mode === 'wait') D.waitUp(); else if (S && S.m === 'win' && D.mode === 'ask' && !D.busy && !D.que.length) D.vic();
  };
})();
