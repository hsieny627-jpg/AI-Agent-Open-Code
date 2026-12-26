/* world1/rankft.js — 戰士位階＋「⚡ 用完就不能動」：個人打怪獸、全班一起打怪獸的學生平板（老師 2026-12-26 訊息 68、69）
   規則跟 World One 一樣（rank.js 最上面）：正確 ＋ 快 ＝ ⚡ 多；⚡ 一共愈多 ＝ 位階愈高 ＝ 招式、武器、翅膀、夥伴愈多
   打怪獸才有的：
   ・想答案的時候 ⚡ 每秒少一點點（C.dr）；滿 100 就停住不會少；空中（時間停住）、名字題、出招的時候不少
   ・⚡ 0 ➜ 主角跪下來、世界變灰、什麼招式都沒有 ➜ 怪獸身上的紅光慢慢變大（C.at 秒）➜ 打過來，扣一格血；點對一個字 ➜ 馬上站起來反擊
   ・一局剛開始 ⚡ ＝ 0，還沒有跪下，第一題多給幾秒（C.at1）
   ・最後一隻：⚡ ✖2（以前是免費補滿，跟「答對才有能量」不一樣）
   ・位階一直累加（rank.js），每一局都接著升
   ・升階：一隻打完、下一隻出來以前才演典禮，不打斷作答
   🔒 想答案的時候畫面不震、不閃：紅光是慢慢變大，不閃
   放在 rank.js、power.js 後面；全班一起打怪獸的平板 ➜ 全班打贏以後才演典禮（raidpad.js 用 W.rkRise）*/
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, el = W.el, P = W.Duel.prototype, GM = W.FGM, RK = W.RK, EN = W.EN;
  var C = W.FTE = { dr: 1, drPad: .5, at: 12, at1: 20 };
  /* 每一招、每一種大招（技能）要第幾階（0 ＝ 見習戰士）。每一階都有一個自己專屬的技能 ＝ rkgear.js 的 W.RG[階].sk ➜ 每一局第一次 ⚡ 滿一定放這一個；突然的驚喜（星砲、機甲、夥伴）每個人都有 */
  var MV = { str: 0, flr: 0, bls: 0, vol: 1, vly: 1, wpn: 1, xsl: 2, fly: 3, bow: 3, pet: 4, brk: 5 };
  var UV = { fireball: 0, horse: 0, claws: 1, light: 1, flion: 2, icebird: 2, comet: 3, clock: 3, dragon: 4, dpower: 4, cannon: 4, ltiger: 5, beam: 5, laser: 5, sword: 6, hole: 6, robot: 6 };
  W.UV = UV;
  W.TTD['FINAL ROUND'] = ['最後的', '關卡'];
  var CSS = '.en0 .x2{display:none;position:absolute;left:100%;top:50%;margin-left:calc(1.2*var(--u));padding:calc(.35*var(--u)) calc(1.1*var(--u));border-radius:calc(2*var(--u));background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);border:calc(.28*var(--u)) solid #7c4a0c;color:#2a1703;font-style:normal;font-weight:900;font-size:max(20px,calc(3.2*var(--u)));line-height:1;white-space:nowrap;-webkit-transform:translateY(-50%);transform:translateY(-50%)}.en0.dbl .x2{display:block}.en0.dbl u{margin-left:calc(9.6*var(--u))}.fd .rku{top:calc(9.6*var(--u))}.fd.nq .en0 .x2{display:none}@media(orientation:portrait){.fd .rku{top:calc(17*var(--u))}}';
  function css() { if (document.getElementById('w1rfcss')) return; var s = document.createElement('style'); s.id = 'w1rfcss'; s.textContent = CSS; document.head.appendChild(s); }
  function lv(D) { return D.rkI === undefined ? 6 : D.rkI; }

  /* ===== 照位階選招 ===== ⚡ 少 ➜ 比較基本的；⚡ 多 ➜ 這一階最強的 */
  P.mvL = function (t) { var r = lv(this), L = Object.keys(MV).filter(function (k) { return GM[k] && MV[k] <= r; }), M = t === 'a' ? L.filter(function (k) { return MV[k] <= Math.max(0, r - 2); }) : t === 'c' ? L.filter(function (k) { return MV[k] >= Math.min(4, Math.max(0, r - 1)); }) : L; return M.length ? M : L; };
  /* 打倒的最後一下（⚡ 沒滿的時候）*/
  P.hvL = function () { var r = lv(this); return (r < 1 ? ['flr', 'bls'] : r < 2 ? ['bls', 'vol', 'vly'] : r < 4 ? ['wpn', 'xsl', 'wpn'] : ['wpn', 'pet', 'xsl', 'bow']).filter(function (x) { return GM[x]; }); };
  /* 大招：第 1、3、5… 次 ＝ 這一階自己專屬的（rkgear.js 的 W.RG[階].sk），第 2、4、6… 次 ＝ 以前學會的抽一個（跟 World One 一樣）*/
  var UT = P.ult; P.ult = function (fin) {
    var D = this, r = lv(D), own = W.RG && W.RG[r] && W.RG[r].sk; if (D.o.ult || D.en < 100 || D._how || D.rkI === undefined || !own || !W.FULT[own]) return UT.call(D, fin);
    D.o.ult = (D.ulN || 0) % 2 ? W.bag('ful', Object.keys(W.FULT), function (k) { return (UV[k] || 0) <= r && k !== own; }) : own; D.ulN = (D.ulN || 0) + 1; if (W.fult2Pre) W.fult2Pre(D.o.ult); UT.call(D, fin); D.o.ult = undefined;
  };
  P.ulL = function () { var r = Math.max(lv(this), RK.of(RK.tot(this))); return function (k) { return (UV[k] || 0) <= r; }; };
  var AC = P.act; P.act = function (i, n, fin) { var D = this, k = D.rkN, m = D.o.mv; D.tzOff && D.tzOff(); if (k && !m && n - 1 - i > 2 && GM[k]) { D.rkN = ''; D.o.mv = k; AC.call(D, i, n, fin); D.o.mv = m; return; } return AC.call(D, i, n, fin); };

  /* ===== 主角身上一直看得到的東西 ＝ 這一階自己的武器、戰袍、翅膀、神環（rkgear.js）===== */
  function gear(D) { var A = D.A, h = A && A.b.h, r = lv(D); if (!h || !h.rig || !h.dress || A.b.o.mech || D.rkI === undefined) return; if (h.rkN !== r) h.dress(r); h.noHo = h.noSh = !!(D.mode === 'menu' || D._how || A.b.nohalo); }

  /* ===== ⚡ 用完 ===== tz.st：0 平常、1 沒有力氣（跪著）；tz.t ＝ ⚡ 0 以後過了幾秒 */
  function ask(D) { return D.mode === 'ask' && !D.busy && !D.que.length && !D.hold && !D._how && !W._nm; }
  function aura(D, k) {
    var z = D.tz, B = D.B; if (k <= 0 || !B || B.gone) { if (z.sp) { z.sp.forEach(function (s) { if (s && s.q) s.q.off = 1; }); z.sp = null; } return; }
    if (!z.sp) z.sp = [W.spr(D.e, 'cir', 0, { x: B.x, y: .03, z: 0, lay: 1, s: 3.6, d: 600, a: 0, c: '#ff3a2a', ca: .85, g0: 1, g1: 1, rv: 1.1, in: 0, out: 0, dt: 1, ro: 3, at: function (q) { q.x = B.x; q.a = z.k * .95; } }), W.spr(D.e, 'aura', 1, { x: B.x, y: 1.05, z: -.4, s: 3.2, sx: .8, d: 600, a: 0, c: '#ff3a2a', ca: .85, g0: 1, g1: 1, wv: .05, wy: .8, in: 0, out: 0, dt: 1, ro: 2, at: function (q) { q.x = B.x; q.y = B.y + 1.05; q.a = z.k * .75; } })];
    z.k = k;
  }
  function tired(D) { var z = D.tz, A = D.A; if (z.st) return; z.st = 1; z.t = 0; D.gyT = .55; if (D.rt - (z.tx || -99) > 7) { z.tx = D.rt; D.big('NO ENERGY!', 'steel', 1.05, 1.0, '34%'); W.say('world1/wa/noen.mp3', null, 1.1); } if (!D.air) A.play('gu', { f: 15, to: 15.5, sp: .1, bt: .30, rm: 0 }); D.e.ring({ x: A.x, y: .06, z: 0 }, 1.8, { c: '#7f8fb8', m: .6 }); }
  /* 點對了、怪獸要打過來了 ➜ 站起來 */
  P.tzOff = function () { var D = this, z = D.tz; if (!z) return; aura(D, 0); z.t = 0; if (!z.st) return; z.st = 0; if (!D.hold) D.gyT = 0; };
  var CT = P.counter; P.counter = function () { if (this.tzOff) this.tzOff(); return CT.call(this); };
  function tireUp(D, dt) {
    var z = D.tz, T, d; if (!z || !D.H.en) return; D.H.en.classList.toggle('low', D.mode === 'ask' && D.enV <= 20); if (!ask(D)) { if (D.mode !== 'ask') aura(D, 0); return; }
    if (D.en > 0) z.had = 1; else if (z.had && !z.st) tired(D);   /* 有過能量、又用完了 ➜ 跪下來 */
    if (D.en > 0 && D.en < 100) { d = (D.seat ? C.drPad : C.dr) * dt; D.en = Math.max(0, D.en - d); D.enV = D.orbs.length ? Math.max(0, D.enV - d) : D.en; if (D.en <= 0) tired(D); }
    if (D.en > 0) { z.t = 0; aura(D, 0); return; } z.t += dt; T = z.st || z.n ? C.at : C.at1; aura(D, clamp((z.t - T * .25) / (T * .75), 0, 1)); if (z.t >= T) { z.n++; D.stat.slow = (D.stat.slow || 0) + 1; D.counter(); }
  }

  /* ===== 接進打怪獸 ===== */
  W.rkNew = function (D) { css(); D.rkN = ''; D.ulN = 0; if (D.tz) aura(D, 0); D.tz = { st: 0, t: 0, n: 0, sp: null, had: 0 }; D.x2 = 0; if (D._rkU) RK.drop(D); RK.zero(D); D.H.en.classList.remove('dbl', 'low'); gear(D); };
  var FR = P.fresh; P.fresh = function () { var D = this, keep = D.rkKeep; D.rkKeep = 0; D.rk0 = keep ? RK.tot(D) : 0; FR.call(D); W.rkNew(D); };
  var GA = P.gain; P.gain = function (from, sec, s1, s2) { var D = this, n = GA.call(D, from, sec, s1, s2); if (D.x2 && !D._how) { D.en = Math.min(100, D.en + n); D.pt += n; if (!from) { D.enV = D.en; D.ptV = D.pt; } EN.pop(D, '+' + 2 * n); } return n; };
  var IT = P.intro; P.intro = function (ns, q) { var D = this; D.x2 = D.o.max > 1 && D.round >= D.o.max && !D._how ? 1 : 0; if (D.H.en) { if (D.x2 && !D.H.en.querySelector('.x2')) { var x = document.createElement('em'); x.className = 'x2'; x.textContent = '✖2'; D.H.en.appendChild(x); } D.H.en.classList.toggle('dbl', !!D.x2); } if (D.tz) { D.tz.st = 0; D.tz.t = 0; aura(D, 0); } return IT.call(D, ns, q); };

  /* ===== 升階 ===== 到了 ➜ 演典禮（rkcer.js），做完 ➜ cb；不用升 ➜ 回 0。
     沒有典禮程式的頁面 ➜ 只換裝備、寫名字 */
  W.rkRise = function (D, cb, sec) {
    var i, T = sec || 2.5; if (D._how || D.rkI === undefined || !D.round || D.mode === 'end') return 0; D.ptV = D.pt; RK.keep(D); i = RK.of(RK.tot(D)); if (i <= D.rkI) return 0;
    D.mode = 'rk'; D.busy = 1; if (D.H.sq) { D.H.sq.parentNode.removeChild(D.H.sq); D.H.sq = null; } D.clearCards(); D.hits(0); D.gyT = 0;
    var fin = function () { D.busy = 0; gear(D); cb(); }; if (RK.cer && RK.cer(D, i, { done: fin })) return 1; RK.promo(D, i, T); gear(D); D.at(T, fin); return 1;
  };
  var NX = P.next; P.next = function () { var D = this; if (W.rkRise(D, function () { NX.call(D); }, 2.5)) return; NX.call(D); };

  /* ===== 每一格 ===== */
  var ST = P.step; P.step = function (dt) { var D = this, b, d; ST.call(D, dt); if (D.dead) return; tireUp(D, dt); if (D.rkI !== undefined && D.H.en) RK.up(D, dt); gear(D); };
  W.rftState = function (D) { var z = D.tz || {}; return { rk: D.rkI, tot: RK.tot(D), en: D.en, st: z.st, t: z.t, k: z.sp ? z.k : 0, x2: D.x2, fk: D.A.b.h.fk, nx: D.rkN }; };
})();
