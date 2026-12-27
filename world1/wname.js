/* world1/wname.js — World One 的 ⚡ 能量＋大招的英文名字（老師 2026-12-26 訊息 57～59、61～63）
   放在所有大招（ult.js ult2.js gun.js mech.js mount.js）的後面；要先載入 nm.js、energy.js。規則跟打怪獸（power.js）一樣：
   ・照順序點英文字，點得愈快 ⚡ 愈多；點錯 －10
   ・⚡ 滿 100 ＝ 最後先點出大招的英文名字（第一次先看秒懂動畫）➜ 放大招，⚡ 用掉一半（留 50 才走得到下一個地方；rank.js 的規則）；沒有滿 ＝ 衝過去連砍三刀，也打得倒
   ・騎夥伴、機甲、星砲的那幾座橋：最後一定有大招（一樣先點出名字）
   ・加起來的 ⚡ ＝ 分數，寫在最後一頁；用過的大招也列出來，點一下會唸
   ・以前畫面上的中文招式名字 ➜ 全部換成立體英文大字＋中文意思＋唸一次
   🔒 出名字題的時候：時間停住、畫面不震、其他的字和按鈕收起來 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, rnd = U.rnd, TAU = U.TAU, el = W.el, EN = W.EN, P = W.Game.prototype;
  var UK = { dragon: 'dragon', phx: 'icebird', tiger: 'ltiger', lion: 'flion', wave: 'horse', fire: 'fireball', claw: 'claws', comet: 'comet', sword: 'sword' }, PK = { tig: 'claws', gdr: 'dpower', kir: 'light', phx: 'fireball' }, ALL = ['dragon', 'icebird', 'ltiger', 'flion', 'horse', 'claws', 'dpower', 'light', 'fireball', 'comet', 'sword', 'cannon', 'laser', 'robot'];
  /* 以前的中文 ➜ 大招代號 */
  var OLD = { '黃金光龍！': 'dragon', '冰晶鳳凰！': 'icebird', '雷電猛虎！': 'ltiger', '火焰獅子！': 'flion', '奔馬巨浪！': 'horse', '星光三連斬！': 'claws', '星河吐息！': 'dpower', '萬雷齊發！': 'light', '烈焰流星！': 'fireball', '星砲，全力發射！': 'cannon', '星砲 出動！': 'cannon', '光槍，全力發射！': 'laser', '變身！英雄機甲！': 'robot', '變身機甲！': 'robot', '英雄機甲！': 'robot' };
  var CSS = '.w1ui .en0{top:calc(19.8*var(--u))}.w1ui .en0 .ba{width:calc(11.4*var(--u))}.w1ui .en0 b{margin-left:calc(.7*var(--u))}.w1ui .en0 u{left:calc(3.6*var(--u));margin:0;font-size:max(20px,calc(2.7*var(--u)))}.w1ui:not(.nmq) .en0.po b{opacity:0}.w1ui .pw{top:calc(25.8*var(--u))}' +
    '.w1ui .wn{position:absolute;left:50%;z-index:8;pointer-events:none;-webkit-transform:translateX(-50%);transform:translateX(-50%);animation:w1wn 1.8s ease-out both}@keyframes w1wn{0%{opacity:0;transform:translateX(-50%) translateY(calc(1.2*var(--u)))}11%{opacity:1;transform:translateX(-50%)}84%{opacity:1;transform:translateX(-50%)}100%{opacity:0;transform:translateX(-50%) translateY(calc(-1.6*var(--u)))}}.w1ui .wn .tt{animation:w1tt .3s cubic-bezier(.2,.8,.3,1) both}' +
    /* 出名字題：左上角只留 ⚡，其他的收起來 */
    '.w1ui.nmq .en0{top:calc(1.6*var(--u));z-index:33}.w1ui.nmq .co,.w1ui.nmq .hp,.w1ui.nmq .tm,.w1ui.nmq .pw,.w1ui.nmq .bb,.w1ui.nmq .sq,.w1ui.nmq .nv,.w1ui.nmq .pad,.w1ui.nmq .jp,.w1ui.nmq .wn,.w1ui.nmq .ww{opacity:0;pointer-events:none}.w1ui.nmq .pad *{pointer-events:none}.w1ui.nmq .pz{z-index:33}.w1ui.nmq .en0 u{left:100%;margin-left:calc(1*var(--u));font-size:max(22px,calc(3.4*var(--u)))}' +
    /* 最後一頁：⚡ 分數、星幣 */
    '.w1e .cn .c2{display:flex;flex-direction:column;align-items:flex-end;gap:calc(.4*var(--u))}.w1e .cn .c2 div{display:flex;align-items:center;gap:calc(.7*var(--u))}.w1e .cn .c2 .s{font-size:calc(3.6*var(--u))}.w1e .cn .c2 .s svg{width:calc(4.6*var(--u));height:calc(4.6*var(--u))}';
  function css() { if (document.getElementById('w1wncss')) return; EN.css(); var s = document.createElement('style'); s.id = 'w1wncss'; s.textContent = CSS; document.head.appendChild(s); }
  function male(g) { return !!(W.WHO[g.hero && g.hero.who] || {}).male; }
  function live(g) { return !g.demoQ && !g._how; }

  /* ===== 大招的英文大字：掉下來＋唸一次 ===== */
  P.wowN = function (k, quiet) {
    var g = this, pt = g.ui.clientWidth < g.ui.clientHeight, en = W.nmEn(k), d; css(); if (g._ww && g._ww.parentNode) g._ww.parentNode.removeChild(g._ww); d = g._ww = el(g.ui, 'wn', W.TT(en, { c: W.TTN[k], zh: W.NM[k].j ? [W.nmZh(k).replace(/ /g, '')] : W.NM[k].t.map(function (w) { return w[1]; }), h: Math.min(5.6, (pt ? 84 : 54) / W.TTw(en)), ln: pt ? 0 : 1 })); d.style.top = Math.max(g.ui.clientHeight * (pt ? .17 : .20), (g.topY || 0) + 6) + 'px'; setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 1800);
    g.nmT = g.rt || 0; if (quiet) return; var w = (g.sayT || 0) - g.t, f = function () { W.nmSay(k, male(g)); }; if (w > 0 && w < 6) g.after(w, f); else f();   /* 正在唸句子 ➜ 等句子唸完再唸大招的名字 */
  };
  var WW = P.wow; P.wow = function (t) { var k = OLD[t]; if (!k) return WW.call(this, t); if (t === '光槍，全力發射！' && this.nmK) k = this.nmK; this.wowN(k); };
  /* 剛唸完大招的名字，夥伴不要馬上插話 */
  var TL = P.tell; P.tell = function (k, cb) { if (k === 'wow' && this.nmT !== undefined && (this.rt || 0) - this.nmT < 2) return; return TL.call(this, k, cb); };

  /* ===== ⚡ 能量 ===== */
  function fresh(g) { css(); if (W._nm) W._nm.kill(); g.ui.classList.remove('nmq'); g.nmA = 0; g.nmK = null; EN.zero(g); EN.clear(g); g.tT = g.rt = g.rt || 0; }
  var BG = P.begin; P.begin = function () { this.ulN = 0; var r = BG.apply(this, arguments); fresh(this); return r; };
  var EN0 = P.enter; P.enter = function (z) { var g = this; if (!g.lapGo && (g.H.en || W._nm)) fresh(g); return EN0.call(g, z); };
  var SL = P.slots; P.slots = function () { this.tT = (this.rt || 0) + .6; return SL.apply(this, arguments); };
  var TK = P.take; P.take = function (q) { var g = this, s = g.cur, n = s ? s.i : 0; if (s && s.q) { css(); EN.bar(g); EN.gain(g, q.el, Math.max(0, (g.rt || 0) - (g.tT || 0)), n && !s.q.ch ? 3 : 6, n && !s.q.ch ? 6 : 11); /* 選一個：每一題都要讀題目，都用第一個字的秒數 */ g.tT = g.rt || 0; } return TK.call(g, q); };
  var BD = P.bad; P.bad = function (q) { var g = this; if (live(g)) { EN.bar(g); EN.lose(g); g.tT = g.rt || 0; } return BD.call(g, q); };

  /* ===== 最後一擊 ===== */
  /* 單數次 ＝ 這一階自己專屬的大招，雙數次 ＝ 這一階以前學會的抽一個（老師 12/27 訊息 89；每一階的大招 ＝ ult3.js 的 W.ULTO）*/
  function pickU(g) { var s = g.cur, r = g.rkI, k = g.forceU || (s && s.uk), own = r === undefined ? null : W.ULTO[r], ok = W.ultOK(g); if (!k) k = own && !((g.ulN || 0) % 2) ? own : W.bag('ult', W.ULTS, function (x) { return ok(x) && x !== own; }); if (s) s.uk = k; return k; }
  /* 這一座橋會用哪一招：[大招代號, 一定有嗎（夥伴、機甲、星砲）, ult.js 的招式] */
  function which(g) {
    var s = g.cur, c = s && s.cn && s.cn.on && s.cn.m, k; if (g.mnt && g.mnt.boss && g.pet && g.pet.mt && !g.forceU) return [PK[g.pet.k], 1]; if (!g.forceU && c) return ['cannon', 1]; if (!g.forceU && W.gunOn && W.gunOn(g)) return [W.bag('nmr', ['laser', 'robot']), 1];
    k = pickU(g); return [UK[k], 0, k];
  }
  var UL = P.ult; P.ult = function (b, f) {
    var g = this, q, fu = g.forceU, go; if (!live(g)) return UL.call(g, b, f); q = which(g); go = function () { g.lockT = 2; if (q[2]) g.forceU = q[2]; UL.call(g, b, f); g.forceU = fu; g.nmK = null; };
    EN.bar(g); if (!q[1] && g.en < 100 && !fu) return cut3(g, b, f); g.nmK = q[0]; if (q[2]) g.ulN = (g.ulN || 0) + 1; if (g.nmU.indexOf(q[0]) < 0) g.nmU.push(q[0]); g.nameQ(q[0], function () { if (!q[1] || g.en >= 100) g.en = g.enV = 50; go(); });
  };
  /* 沒有滿：衝過去，左右上連砍三刀（見習戰士只有一刀，升上銀刃劍士才有三刀）*/
  function cut3(g, b, f) {
    var c = b.core(), p = g.p, x = c.x - 1.6, y = c.y + .3, i, N = W.RK && !W.RK.can(g, 'triple') ? 1 : 3, hit = function () { g.hero.cn = 0; for (i = 0; i < N; i++) (function (i) { g.after(i * .10, function () { W.fx(g.e, 'slash', { x: c.x - .6 + i * .3, y: c.y + .2, z: c.z + 1.8 + i * .1, s: 5.4 + i * 1.2, d: .30, r: [-.8, .7, 0][i], fx: i === 1 ? -1 : 1, a: 1.2, g0: .85, g1: 1.15, ro: 12, c: g.hero.K.fx }); g.e.sparks({ x: c.x - .8, y: c.y, z: 1 }, 14, 8, '#ffe27a', .28); g.kick = .8; if (i < N - 1) b.hit(0); else f('cut'); }); })(i); };
    p.st = 'play'; g.lockT = 2; if (!g.dash(x, y, hit)) return hit(); if (p.d) { p.d.s = .24; if (p.d.b) p.d.b = [x, y - .95]; } g.kick = 1.4;
  }

  /* ===== 名字題：主角集中能量，等學生點出名字 ===== */
  P.nameQ = function (k, cb) {
    var g = this, p = g.p, h = g.hero, t = 0, nx = 0, ck = h.ckOn, fr = !g.mnt && !g.mcn, s = g.cur, c0 = s && s.cc, c1 = s && s.cp, as = g.e.W / g.e.H; g.nmA = 1;
    /* 鏡頭：橫的 ➜ 主角站在題目左邊（看得到他在集中能量）；直的 ➜ 主角在正中間 */
    if (s && c0 !== undefined) { s.cc = p.x + .78 * g.cam.D * Math.tan(g.cam.fov * Math.PI / 360) * as; s.cp = p.x; } css(); g.ui.classList.add('nmq'); g.relax(); p.st = 'mode'; p.vx = p.vy = 0; p.d = null; p.dir = 1; if (fr) h.ckOn = 1; if (g._ww && g._ww.parentNode) g._ww.parentNode.removeChild(g._ww);
    g.mode = function (dt) {
      var i, a, r, y = p.y + (g.mcn ? 2 : g.mnt ? 1.6 : 1.05); t += dt; if (fr) h.set('idle'); for (i = 0; i < 3; i++) { a = rnd(0, TAU); r = rnd(1.2, 2.4); g.e.p(p.x + Math.cos(a) * r, y + Math.sin(a) * r, rnd(-.3, .5), -Math.cos(a) * r * 2.4, -Math.sin(a) * r * 2.4, 0, .40, rnd(.12, .34), lin(i ? '#ffd257' : '#8fe2ff').multiplyScalar(1.4), i % 3 ? 0 : 3, 0, 0); }
      if (t > nx) { nx = t + .9; g.e.ring({ x: p.x, y: p.y + .1, z: 0 }, 3.2, { c: '#ffd257', m: .6 }); }
    };
    W.nmGo(g.ui, k, { m: male(g), pool: ALL, ok: function (e, ms, i) { EN.gain(g, null, ms / 1000, i ? 3 : 6, i ? 6 : 11); }, bad: function () { EN.lose(g); } }, function () { g.nmA = 0; g.ui.classList.remove('nmq'); g.mode = null; if (fr) h.ckOn = ck; if (s && c0 !== undefined) { s.cc = c0; s.cp = c1; } p.st = 'play'; cb(); });
  };

  /* ===== 每一格 ===== */
  var ST = P.station; P.station = function (s) {
    ST.call(this, s); if (!s.bk || !live(this)) return; var g = this;   /* 先下載這一招的圖 */
    g.after(1.2, function () { if (g.cur !== s || s.done) return; var L = s.bw === 'pet' ? [PK[g.petk]] : s.bw === 'cannon' ? ['cannon'] : s.bw === 'mech' ? ['robot', 'laser'] : [UK[pickU(g)]]; L.forEach(function (k) { if (k) W.nmPre(k); }); if (W.ult3Pre) W.ult3Pre(s.uk); });
  };
  var SP = P.step; P.step = function (dt) {
    var g = this, q = W._nm, d; g.rt = (g.rt || 0) + dt; SP.call(g, dt); d = g.H.en; if (!d) return; EN.up(g, dt); var v = g.H.hp && g.H.hp.style.display !== 'none' || (g._how && g._how.n === 3); if (v !== g.enO) { g.enO = v; d.style.display = v ? '' : 'none'; g.hudW = 0; }
    if (g.bot && q) { g.nT = (g.nT || 0) + dt; if (g.nT > .7) { g.nT = 0; if (q.kind === 'show') q.out(); else { var w = q.need(), L = q.cards.filter(function (c) { return !c.off && c.w === w; }); if (L.length) q.tap(L[0]); } } }
  };
  var KL = P.kill; P.kill = function () { if (W._nm) W._nm.kill(); return KL.apply(this, arguments); };

  /* ===== 最後一頁 ===== */
  var CT = W.cert; W.cert = function (g) { var on = g.H && g.H.en && g.p && !g.A; css(); if (on) g.cn = '<div class="c2"><div>' + EN.html(g) + '</div><div class="s">' + W.star() + '<b>' + g.coin + '</b></div></div>'; var r = CT(g); if (on) EN.used(g, g); return r; };
  W.wnState = function (g) { return { en: g.en, pt: g.pt, nm: W._nm ? W._nm.kind : '', nmU: g.nmU }; };
})();
