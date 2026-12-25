/* world1/how.js — 《World One》操作的秒懂動畫（按「開始冒險」以後、冒險以前）
   真的遊戲畫面＋兩隻手示範，4 步、約 17 秒：① 按住 ▶ 往前跑 ② 按一下 ＝ 跳、按住 ＝ 飛 ③ 看中文，照順序點英文字 ④ 橋長好，跑過去 ➜「換你了！」
   第一次一定看完；看過的人右上角有〔跳過〕。全部跟著遊戲自己的時鐘走 ➜ 暫停、慢速都停得住。示範的句子不是題目。 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, el = W.el, SV = W.SV, clamp = U.clamp, lerp = U.lerp;
  var LS = function (k, v) { try { if (v === undefined) return localStorage['w1_' + k]; localStorage['w1_' + k] = v; } catch (e) { return ''; } };
  /* 手：手指尖在 (47,7)／120 x 164 */
  var HP = 'M37 86L37 17A10 10 0 0 1 57 17L57 60C57 49 76 50 76 62C76 52 94 54 94 67C94 58 110 60 110 72L110 104C110 128 101 136 99 146L51 146C49 136 40 128 33 118L12 92C5 82 17 71 26 79L37 90Z';
  var HAND = '<svg viewBox="-8 -4 136 172"><defs><linearGradient id="w1h1" gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="104" y2="150"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3f7ff"/><stop offset="1" stop-color="#a9bdea"/></linearGradient><linearGradient id="w1h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3bd"/><stop offset=".45" stop-color="#f3b93e"/><stop offset="1" stop-color="#9a6219"/></linearGradient></defs><path d="' + HP + '" fill="#0d1a44" stroke="#0d1a44" stroke-width="10" stroke-linejoin="round"/><path d="' + HP + '" fill="url(#w1h1)"/><path d="M57 63V84M76 66V87M94 71V90" fill="none" stroke="#7f95cf" stroke-width="3.4" stroke-linecap="round"/><path d="M42 20Q42 13 47 13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="43" y="142" width="64" height="21" rx="6" fill="url(#w1h2)" stroke="#0d1a44" stroke-width="5"/><circle cx="75" cy="152.500" r="5.500" fill="#59d8ff" stroke="#0d1a44" stroke-width="3"/></svg>';
  W.HAND = HAND;
  var RING = '<svg viewBox="-60 -60 120 120"><circle r="50" fill="none" stroke="rgba(9,18,52,.55)" stroke-width="13"/><circle class="a" r="50" fill="none" stroke="#ffe13a" stroke-width="9" stroke-linecap="round" stroke-dasharray="314.200" transform="rotate(-90)"/></svg>';
  var CSS = '.w1ui .hw{position:absolute;left:0;top:0;right:0;bottom:0;z-index:28;overflow:hidden}.hw.nd .bx,.hw.nd .tg,.hw.nd .kp{visibility:hidden}.hw .tg{position:absolute;left:calc(1.2*var(--u));top:calc(1.2*var(--u));padding:calc(.9*var(--u)) calc(2.2*var(--u));border-radius:calc(4*var(--u));font-size:calc(3.6*var(--u));line-height:1.2;color:#fff3cf;background:linear-gradient(180deg,rgba(30,56,116,.94),rgba(9,18,50,.96));border:2px solid #e0b25a;box-shadow:0 calc(.4*var(--u)) calc(1.4*var(--u)) rgba(6,12,36,.45)}' +
    '.hw button,.hwe button{font:inherit;font-weight:900;cursor:pointer;touch-action:manipulation}.hw .kp{position:absolute;right:calc(1.2*var(--u));top:calc(1.2*var(--u));height:calc(7.6*var(--u));padding:0 calc(2.4*var(--u));border-radius:calc(3.8*var(--u));font-size:calc(3.8*var(--u));color:#2a1703;background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);border:3px solid #fff7d8;box-shadow:0 0 0 2px #a86c1a,0 calc(.5*var(--u)) calc(1.4*var(--u)) rgba(6,12,36,.5)}' +
    '.hw .bx{position:absolute;left:calc(30*var(--u));right:calc(18.6*var(--u));bottom:calc(1.4*var(--u));display:flex;flex-direction:column;align-items:center;gap:calc(1*var(--u))}.hw .cp{position:relative;display:flex;align-items:center;gap:calc(1.2*var(--u));height:calc(9.4*var(--u));padding:0 calc(2.2*var(--u)) 0 calc(.8*var(--u));border-radius:calc(4.7*var(--u));white-space:nowrap;font-size:calc(4.5*var(--u));line-height:1;color:#fff;background:linear-gradient(180deg,rgba(28,52,126,.97),rgba(11,22,64,.98));border:calc(.4*var(--u)) solid #e0b25a;box-shadow:0 0 0 calc(.2*var(--u)) #6d420c,0 calc(.6*var(--u)) calc(2*var(--u)) rgba(0,0,0,.45)}.hw .cp.in{animation:hwin .3s ease-out}@keyframes hwin{0%{transform:scale(.86)}60%{transform:scale(1.05)}100%{transform:none}}.hw .cp b{color:#ffe13a}.hw .cp .n{width:calc(7.8*var(--u));height:calc(7.8*var(--u));flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:calc(4.6*var(--u));color:#fff3cf;text-shadow:0 2px 0 #12204a;background:FR0 center/100% 100% no-repeat}.hw .cp .m{display:inline-flex;width:calc(7*var(--u));height:calc(7*var(--u));align-items:center;justify-content:center;vertical-align:middle;margin:0 calc(.5*var(--u));background:FR0 center/100% 100% no-repeat}.hw .cp .m.o{background-image:FR1}.hw .cp .m svg{width:42%;height:42%;display:block}' +
    '.hw .ct{display:flex;gap:calc(1.2*var(--u))}.hw .ct button{height:calc(7*var(--u));min-width:calc(14.4*var(--u));padding:0 calc(1.4*var(--u));display:flex;align-items:center;justify-content:center;gap:calc(.8*var(--u));border-radius:calc(3.5*var(--u));font-size:calc(3*var(--u));line-height:1;color:#ffeec2;background:linear-gradient(180deg,rgba(34,64,130,.96),rgba(9,18,52,.97));border:2px solid #d9a94f;white-space:nowrap}.hw .ct button.on{background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);color:#2a1703;border-color:#fff7d8}.hw .ct svg{width:calc(2.9*var(--u));height:calc(2.9*var(--u));display:block}' +
    '.hw .hd,.hw .hg{position:absolute;left:0;top:0;pointer-events:none;opacity:0;will-change:transform}.hw .hd{width:calc(15.5*var(--u));height:calc(19.6*var(--u));z-index:3;-webkit-transform-origin:40.4% 6.4%;transform-origin:40.4% 6.4%;-webkit-filter:drop-shadow(0 calc(.5*var(--u)) calc(.6*var(--u)) rgba(4,8,28,.55));filter:drop-shadow(0 calc(.5*var(--u)) calc(.6*var(--u)) rgba(4,8,28,.55))}.hw .hd svg{width:100%;height:100%;display:block}.hw .hg{width:calc(20*var(--u));height:calc(20*var(--u));z-index:2}.hw .hg svg{width:100%;height:100%;display:block}' +
    '.w1m.hwe{justify-content:center;gap:calc(2.6*var(--u));background:radial-gradient(90% 80% at 50% 45%,rgba(14,34,92,.55),rgba(5,10,34,.82));z-index:31}.w1m.hwe h2{margin:0;font-size:calc(9.6*var(--u));line-height:1.2;color:#ffdc78;text-shadow:0 .03em 0 #c98a22,0 .06em 0 #8a5410,0 .085em 0 #4a2a05,0 0 calc(3*var(--u)) rgba(8,20,70,.95)}.w1m.hwe p{margin:0;font-size:calc(4*var(--u));line-height:1.4;color:#fff;text-align:center;text-shadow:0 2px 4px #0b1f5a}.w1m.hwe .pk{min-width:calc(30*var(--u))}';
  var IC = { pz: '<svg viewBox="0 0 100 100"><path d="M24 14h18v72H24zM58 14h18v72H58z" fill="currentColor"/></svg>', go: '<svg viewBox="0 0 100 100"><path d="M24 10L88 50L24 90Z" fill="currentColor"/></svg>', sl: '<svg viewBox="0 0 100 100"><path d="M50 8L10 50L50 92ZM90 8L50 50L90 92Z" fill="currentColor"/></svg>' };
  function css() { if (document.getElementById('w1hw')) return; var s = document.createElement('style'); s.id = 'w1hw'; s.textContent = CSS.replace(/FR0/g, W.frame(0)).replace(/FR1/g, W.frame(1)); document.head.appendChild(s); }
  var ez = function (x) { return x * x * (3 - 2 * x); }, mid = function (d, fx, fy) { var r = d.getBoundingClientRect(); return [r.left + r.width * (fx === undefined ? .5 : fx), r.top + r.height * (fy === undefined ? .5 : fy)]; };

  /* 一隻手：go(目標) 慢慢移過去；dn(1) 按住（黃圈轉滿）；tap() 點一下 */
  function Hand(R, k, g) { this.g = g; this.k = k; this.d = el(R, 'hd', HAND.replace(/w1h/g, 'w1h' + k)); this.r = el(R, 'hg', RING); this.arc = this.r.querySelector('.a'); this.s = k === 'l' ? -1 : 1; this.x = 0; this.y = 0; this.a = 0; this.pr = 0; this.ht = 0; this.rt = 9; this.f = null; }
  Hand.prototype = {
    go: function (f, sec) { var q = f(), H = this.g.ui.clientHeight; if (this.a < .05) { this.x = this.s < 0 ? q[0] - 50 : this.g.ui.clientWidth * .92; this.y = H + 60; } this.f = f; this.ax = this.x; this.ay = this.y; this.t = 0; this.n = sec || .5; this.w = 1; },
    off: function () { var x = this.x, y = this.g.ui.clientHeight + 90; this.dn(0); this.f = function () { return [x, y]; }; this.ax = this.x; this.ay = this.y; this.t = 0; this.n = .4; this.w = 0; },
    dn: function (v) { if (v && !this.hold) { this.ht = 0; } this.hold = v; },
    tap: function () { this.tp = .17; this.rt = 0; },
    up: function (dt) {
      if (!this.f) return; this.t += dt; var k = ez(clamp(this.t / this.n, 0, 1)), q = this.f(); this.x = lerp(this.ax, q[0], k); this.y = lerp(this.ay, q[1], k); this.a += ((this.w ? 1 : 0) - this.a) * Math.min(1, dt * 14); if (this.tp > 0) this.tp -= dt; var P = this.hold || this.tp > 0 ? 1 : 0; this.pr += (P - this.pr) * Math.min(1, dt * 26); this.ht += dt; this.rt += dt;
      var u = this.d.offsetWidth, s = 1.10 - .20 * this.pr, wb = this.hold || P ? 0 : Math.sin(this.g.t * 5) * u * .03; this.d.style.opacity = this.a.toFixed(3); this.d.style.transform = 'translate3d(' + (this.x - u * .404).toFixed(1) + 'px,' + (this.y - u * 1.2647 * .064 + wb).toFixed(1) + 'px,0) rotate(' + (-20 * this.s) + 'deg) scale(' + (s * this.s).toFixed(3) + ',' + s.toFixed(3) + ')';
      var R = this.r.offsetWidth, on = this.hold, z = on ? .92 + .04 * Math.sin(this.ht * 9) : this.sz ? this.sz * (.5 + this.rt * 2.2) : .4 + this.rt * 1.9, al = on ? 1 : Math.max(0, 1 - this.rt / .42); this.r.style.opacity = (al * this.a).toFixed(3); if (on || al > 0) { this.arc.setAttribute('stroke-dashoffset', on ? (314.2 * (1 - clamp(this.ht / .55, 0, 1))).toFixed(1) : 0); var c = on && this.cf ? this.cf() : q; this.r.style.transform = 'translate3d(' + (c[0] - R / 2).toFixed(1) + 'px,' + (c[1] - R / 2).toFixed(1) + 'px,0) scale(' + z.toFixed(3) + ')'; }
    }
  };

  W.Hand = Hand; W.howCss = css;
  /* o.skip ＝ 1：看過了，可以跳過 */
  W.how = function (g, o) {
    o = o || {}; css(); var H = g.H, p = g.p, I = g.in, R, cp, L, r, S, si, t, bk = {}, zi = W.ORDER[0], fin = 0, skip = o.skip || LS('how') === '1', M = function (k) { return '<i class="m' + (k === 'up' ? ' o' : '') + '">' + SV[k] + '</i>'; };
    var Q = W1BANK[3][4].filter(function (q) { return q.en === 'I am strong.'; })[0] || W1BANK[3][4][0]; Q = Object.assign({}, Q, { d: [Q.d[0]] });
    R = g._how = el(g.ui, 'hw', '<div class="tg">先看怎麼玩</div>' + (skip ? '<button class="kp">跳過</button>' : '') + '<div class="bx"><div class="cp"></div><div class="ct"><button data-k="p"></button><button data-k="r">' + SV.re + '再播一次</button><button data-k="s">' + IC.sl + '慢速</button></div></div>'); cp = R.querySelector('.cp');
    ['pointerdown', 'pointermove', 'pointerup'].forEach(function (k) { R.addEventListener(k, function (e) { e.stopPropagation(); if (k === 'pointerdown') W.unlock(); }); });
    var pb = R.querySelector('[data-k="p"]'), sb = R.querySelector('[data-k="s"]'), pz = function (v) { g.hold = v ? 1 : 0; g.last = 0; pb.innerHTML = v ? IC.go + '繼續' : IC.pz + '暫停'; pb.classList.toggle('on', !!v); if (v) W.pause(1); else W.pause(0); };
    pz(0); pb.onclick = function () { pz(!g.hold); }; sb.onclick = function () { g.rate = g.rate === .6 ? 1 : .6; sb.classList.toggle('on', g.rate === .6); }; R.querySelector('[data-k="r"]').onclick = function () { pz(0); start(); }; if (skip) R.querySelector('.kp').onclick = function () { pz(0); out(); };
    L = new Hand(R, 'l', g); r = new Hand(R, 'r', g);
    function cap(n, h) { cp.innerHTML = '<span class="n">' + n + '</span><span>' + h + '</span>'; cp.classList.remove('in'); void cp.offsetWidth; cp.classList.add('in'); g._how.n = n; }
    function say(k) { W.say('world1/au/' + k + '.mp3', null, 1); }
    function key(k, v) { I[k] = v; if (k === 'j' && v) I.jb = .16; H[k].classList.toggle('dn', !!v); }
    function pos(k, fx, fy) { return function () { var w = g.ui.clientWidth, q = bk[k]; if (!q || q.w !== w) q = bk[k] = { w: w, p: mid(H[k], fx, fy), c: mid(H[k]) }; return q.p; }; }
    function ctr(h, k, f) { h.cf = function () { f(); return bk[k].c; }; h.sz = 0; }
    function put(x) { p.x = x; p.y = g.O.top(x); p.on = 1; p.vx = p.vy = 0; p.dir = 1; p.st = 'play'; p.safe = [p.x, p.y]; W.B.px = x; W.B.py = p.y; g.cam.x = x; g.cam.y = p.y; g.cam.vx = 2.2; g.e.C.init = 0; g.nova.x = x - 2; g.nova.y = p.y + 2.4; }
    var fr = pos('r', .56, .62), fj = pos('j', .76, .72), wd = null, wt = 0, k0 = 0;
    /* 每一步：[開始做什麼, 每一格做什麼（回傳 1 ＝ 下一步）] */
    var ST = [
      [function () { cap(1, '<b>按住</b>' + M('r') + '往前跑'); L.go(fr, .6); ctr(L, 'r', fr); }, function () { if (t > .72 && !I.r) { L.dn(1); key('r', 1); say('n03'); } return p.x > 11.4; }],
      [function () { cap(2, '<b>按一下</b>' + M('up') + '跳起來'); r.go(fj, .36); ctr(r, 'j', fj); k0 = 0; }, function () { if (!k0 && p.x > 14.5) { k0 = 1; r.tap(); key('j', 1); say('n04'); wt = t; } if (k0 === 1 && t > wt + .2) { k0 = 2; key('j', 0); } return k0 === 2 && p.on && t > wt + .5; }],
      [function () { cap(2, '<b>按住</b>' + M('up') + '飛過去'); k0 = 0; }, function () { if (!k0 && p.x > 32.1) { k0 = 1; r.dn(1); key('j', 1); say('n05'); } if (k0 === 1 && p.x > 44.6 && p.on) { k0 = 2; r.off(); key('j', 0); wt = t; } return k0 === 2 && t > wt + .45; }],
      [function () { g.white(.2, function () { g.plats = []; put(70.6); g.cam.vx = 1; }); }, function () { if (g.cur && !g._how.b) { g._how.b = 1; L.off(); key('r', 0); cap(3, '<b>石巨神</b>擋住了橋！'); } return H.sq && !I.r && t > .9 && g.words.every(function (q) { return g.t > q.t0 + .4; }); }],
      [function () { cap(3, '先看<b>上面的中文</b>'); var d = H.sq.L[0].lastChild, q = null; r.sz = .42; r.go(function () { return q || (q = mid(d, .5, 1.12)); }, .5); r.pt = 0; }, function () { if (t > .55 && !r.pt) { r.pt = 1; r.tap(); g.blink(); } if (t > 1.05 && r.pt === 1) { r.pt = 2; r.tap(); } return t > 1.5; }],
      [function () { cap(3, '<b>照順序</b>點英文字，打倒牠'); wd = null; }, function () {
        var s = g.cur; if (!s || s.done) return !g._how.w || t > g._how.w; if (!wd && p.st === 'play') { wd = g.words.filter(function (q) { return q.on === 1 && g.good(q); })[0]; if (!wd) return 0; var w = wd, y = g.e.H; r.sz = .55; r.go(function () { return [w.sx, w.sy + Math.min(16, y * .02)]; }, .5); wt = t; }
        if (wd && t > wt + .62) { r.tap(); g.tap(wd); wd = null; wt = t; if (s.i >= s.q.t.length - 1) g._how.w = t + 2.5; } return 0;
      }],
      [function () { r.off(); cap(4, '橋長好了，<b>跑過去！</b>'); L.go(fr, .45); ctr(L, 'r', fr); g._how.w = 0; }, function () { if (t > .55 && !I.r) { L.dn(1); key('r', 1); say('n03'); } if (H.sq && t > 1.2) g.slotsOff(); return p.x > 101.6; }],
      [function () { L.off(); key('r', 0); p.vx = 0; p.st = 'show'; p.pose = 'win'; p.look = .4; say('n12'); wt = 0; }, function () { if (t > .9 && !fin) { fin = 1; end(); } return 0; }]
    ];
    function next() { si++; t = 0; if (ST[si]) ST[si][0](); }
    function clean() { W.hush(); ['l', 'r', 'j'].forEach(function (k) { key(k, 0); }); I.jb = 0; if (H.sq) { H.sq.parentNode.removeChild(H.sq); H.sq = null; g.topY = 0; } H.nv.classList.remove('on'); p.look = undefined; }
    function start() {
      fin = 0; R.classList.remove('nd'); if (S) { S.parentNode.removeChild(S); S = null; } clean(); g.demoQ = Q; g.enter(zi); g.H.wh.style.opacity = 0; H.pad.style.display = H.j.style.display = ''; H.pz.style.display = H.co.style.display = 'none'; g.cam.fn = null; g.nova.go = null; g._how.w = g._how.b = 0;
      g.plats.forEach(function (q) { q.on = 0; g.dyn.remove(q.G); }); g.plats = []; g.foes.forEach(function (f) { f.G.visible = false; }); g.foes = []; g.trig = []; g.st = g.st.slice(0, 1); g.st[0].after = function () { g.tw(W.B, 'ring', -.030, 4.5); };
      L.a = r.a = 0; L.f = r.f = null; L.hold = r.hold = 0; L.d.style.opacity = r.d.style.opacity = L.r.style.opacity = r.r.style.opacity = 0; put(1); si = -1; next();
      g.onTick = function (dt) { t += dt; L.up(dt); r.up(dt); if (ST[si] && ST[si][1]()) next(); };
    }
    function end() { LS('how', '1'); R.classList.add('nd'); S = el(g.ui, 'w1m hwe', '<h2>換你了！</h2><button class="go">▶ 開始冒險</button><button class="pk">再看一次</button><p>點錯、掉下去 ➜ 掉進<b>神祕地宮</b>，少 1 格血！排對一句，才能飛出來。</p>'); S.addEventListener('pointerdown', function (e) { e.stopPropagation(); W.unlock(); }); S.querySelector('.go').onclick = out; S.querySelector('.pk').onclick = start; }
    function out() { W.howed = 1; if (S) S.parentNode.removeChild(S); R.parentNode.removeChild(R); g._how = null; g.onTick = null; g.demoQ = null; g.rate = 1; clean(); H.pad.style.display = H.j.style.display = 'none'; g.enter(zi); g.begin(); }
    start();
  };
})();
