/* g3mid/_x25.js — 🎮 期末 25 題闖關「一個畫面」：8 個大關 ＝ 8 種 3D 遊戲、8 種手勢（老師 2027-01-01 訊息 198 第 ② 件；設計 ＝ vs/2027-01-01_下一步_設計總表.md 第五節）
 * 改完跑 node g3mid/_x25_build.js ➜ g3mid/x25.js（用到才下載：_build.js 的 SHM 5）。規格 ＝ g3mid/CLAUDE.md「一個畫面」。
 * 這一支只管「畫面和手勢」：題目在加密題庫（fin2x3.js，q.x ＝ 1），3D 世界在 vs/a3/quiz.js，算分、答對頁、答錯頁、成績照舊（good、miss、OKV、#fb）。🔒 這裡不可以寫任何題目的字句。
 * 🔒 紅燈 ➜ 綠燈：聽力題一定先聽完一次，選項才打開（不可以沒有聽就亂點）。手指按錯地方 ➜ 一隻手示範正確的動作。平板跑不動 3D ➜ 自動換成圖片背景，手勢一樣。
 * 只寫 iOS 14 看得懂的寫法。 */
(function () {
  'use strict';
  var DC = document, X = { on: 0, z: null, q: null, P: [], el: [], pi: -1, dm: 0, op: 0, g: '', lk: 1, n: 0, ok: 0, who: '' }, PI = Math.PI;
  var HAND = '<svg viewBox="0 0 100 100"><path d="M24 8c6 0 10 4 11 10l5 28 1-6c1-5 5-8 10-7 4 1 6 4 6 8 2-3 5-5 9-4 5 1 7 5 6 10 2-2 5-3 8-2 5 2 6 6 5 11l-3 18c-3 14-12 22-26 22-13 0-20-5-27-15L14 62c-3-5-2-9 2-12 3-2 7-2 10 1L14 20C12 13 17 8 24 8z" fill="#fff" stroke="#10163f" stroke-width="5" stroke-linejoin="round"/></svg>';
  function el(t, c, h, p) { var e = DC.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; if (p) p.appendChild(e); return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lp(a, b, t) { return a + (b - a) * t; }
  function vp() { var W = innerWidth, H = innerHeight; return { W: W, H: H, sm: H < 560 && W > H, po: H > W * 1.02, hh: H < 560 && W > H ? 42 : 56 }; }
  /* 英文字正下方放中文：固定的短句（題目裡的句子用 n2W）*/
  function zw(L) { return L.map(function (p) { return '<span class="n2w"><b>' + p[0] + '</b><i>' + p[1] + '</i></span>'; }).join(''); }
  function ph(s) { return n2W(s); }
  var TM5 = [];
  function T(f, ms) { var id = QID, q = X.q, t = setTimeout(function () { if (X.on && id === QID && X.q === q) f(); }, ms * (window.__X25FAST || 1)); TM5.push(t); if (TM5.length > 80) TM5.splice(0, 40); return t; }
  function live() { return X.on && X.S && X.q && !X.lk && (X.dm || !BUSY); }

  /* ══ 3D 場景：一關一個；開不起來、太慢 ➜ 圖片背景（X.flat）══ */
  var BAND = { drive: [[0, 0, 1, 1]], blade: [[0, .10, 1, .86], [0, .24, 1, .7]], hoop: [[0, .2, 1, .8], [0, .32, 1, .68]], snake: [[0, .12, 1, .86], [0, .40, 1, .58]], siege: [[0, .2, 1, .8], [0, .34, 1, .66]], gem: [[0, .12, 1, .72], [0, .22, 1, .6]], light: [[.54, .12, .46, .88], [0, .5, 1, .5]], vault: [[.54, .04, .46, .72], [0, .46, 1, .44]] },
    BG = { drive: 'blade', blade: 'blade', hoop: 'hoop', snake: 'snake', siege: 'siege', gem: 'gem', light: 'light', vault: 'hoop' };
  var BAND4 = { light: [[0, .14, 1, .86], [0, .34, 1, .66]] };   /* 四年級：對話在最上面、光輪在正中間 */
  function band(g) { return function (W, H) { var B = (NB && NB.gr === 4 && BAND4[g]) || BAND[g], b = B[H > W * 1.02 && B[1] ? 1 : 0]; return { x: b[0] * W, y: b[1] * H, w: b[2] * W, h: b[3] * H }; }; }
  /* 平板跑得順不順（一關一筆）➜ 15 秒問卷一起送（fbq/q.js 的 p）：平均一秒畫幾張、最慢一張幾毫秒、算一張幾毫秒；中間的數字 9999 ＝ 跑不動，換成圖片背景。只記速度，不記是誰 */
  function perf(s, no) { if (!no && (!s || s.n < 40)) return; s = s && s.n ? s : { n: 0, sum: 1, worst: 0 }; try { var p = JSON.parse(sessionStorage.a3pf || '[]'); p.push([Math.round(s.n / (s.sum || 1)), no ? 9999 : Math.round(s.worst * 1000), Math.round((s.cpu || 0) / (s.f || 1))]); sessionStorage.a3pf = JSON.stringify(p.slice(-12)); } catch (e) { } }
  /* 🔒 3D 開著的時候，網頁自己重新整理（舊平板記憶體不夠；第 5、6 代只有 2 GB）➜ 第 1 次：畫質降一級；第 2 次：今天改用圖片背景（題目、手勢一樣）。學生自己重新整理、離開、切到別的 App ＝ 先收掉記號，不算（2027-01-02；跟左右對戰 _a3.js mark() 同一個道理）*/
  function run3(on) { try { if (on) localStorage.setItem('x25run', String(Date.now())); else localStorage.removeItem('x25run'); } catch (e) { } }
  (function () { try { var d = new Date(), y = d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(), t = +localStorage.getItem('x25run') || 0, B = JSON.parse(localStorage.getItem('x25bad') || 'null'); if (!B || B.d !== y) B = { d: y, n: 0 }; run3(0);
    if (t && Date.now() - t < 36e5) { B.n++; localStorage.setItem('x25bad', JSON.stringify(B)); localStorage.a3q = Math.max(1, +(localStorage.a3q || (Math.min(screen.width, screen.height) <= 768 ? 2 : 3)) - 1); } if (B.n >= 2) X.flat = 1; } catch (e) { } })();
  addEventListener('pagehide', function () { run3(0); }); DC.addEventListener('visibilitychange', function () { run3(!DC.hidden && X.g3 ? 1 : 0); });
  function kill(no) { run3(0); if (X.g3 || no) { perf(X.g3 && X.g3.stat, no); } if (X.g3) { try { X.g3.stop(); } catch (e) { } } X.g3 = X.z = null; cancelAnimationFrame(X.raf); }
  function js(u, cb) { var s = DC.createElement('script'); s.src = u; s.onload = function () { cb(1); }; s.onerror = function () { cb(0); }; DC.head.appendChild(s); }
  /* 平板跑不動 3D（一秒不到 11 張，看滿 4 秒；最慢的那一張不算：剛打開、離開再回來都會停一下）➜ 下一題就換成圖片背景（2027-01-02；以前要等到下一關） */
  function slow() { var s = X.g3 && X.g3.stat, t = s ? s.sum - s.worst : 0; return !!(s && s.n > 12 && t > 4 && t / (s.n - 1) > .09 && !window.__X25NOFLAT); }
  function scene(g, cb) {
    var sl = slow() && !X.flat; if (sl) X.flat = 1; kill(sl); X.g = g; var d = 0, tm = 0, k = ++X.n, host = X.host, end = function (z) { if (d || k !== X.n) return; d = 1; clearTimeout(tm); X.z = z; DC.body.classList.toggle('x5flat', !!z.flat); loop(); cb(); }, fl = function () { X.flat = 1; kill(1); host.innerHTML = ''; end(new Flat(g)); };
    host.innerHTML = ''; host.style.backgroundImage = 'linear-gradient(rgba(8,10,40,.66),rgba(8,10,40,.42)),url(../vs/a3/o/act/bg_' + BG[g] + '.jpg)';   /* 3D 還沒載入完 ➜ 先放暗一點的場地，不會閃一下整片橘色（2027-01-02）*/
    if (X.flat || window.__X25FLAT) { end(new Flat(g)); return; } run3(1); tm = setTimeout(fl, window.__X25WAIT || 26000);
    need(function (ok) { if (d || k !== X.n) return; if (!ok) { fl(); return; } try { X.g3 = A3.Quiz({ host: host, g: g, who: X.who || 'b24', dpr: X.dpr, band: band(g), ready: function (z) { if (k === X.n) end(z); } }); if (!X.g3) fl(); } catch (e) { fl(); } }); }
  function need(cb) { if (window.A3 && A3.Quiz) { cb(1); return; } var go = function () { if (typeof VSA3 === 'undefined') { cb(0); return; } VSA3.load(function (ok) { if (!ok) { cb(0); return; } if (window.A3 && A3.Quiz) { cb(1); return; } js('../vs/a3/quiz.js', cb); }); }; if (typeof VSA3 !== 'undefined') go(); else js('../vs/a3one.js', go); }
  /* 沒有 3D 的時候：同樣的開關，用圖片和 CSS 畫 */
  function Flat(g) { this.flat = 1; this.g = g; this.P = []; this.p = 0; this.lx = 1; this.hk = 0; this.ai = -1; this.t = Date.now(); }
  var FP = Flat.prototype; ['finger', 'move', 'sleep', 'clear', 'pick', 'head'].forEach(function (n) { FP[n] = function (a, cb) { if (typeof cb === 'function') setTimeout(cb, 200); }; });
  FP.set = function (P) { this.P = P; this.p = 0; this.hk = 0; this.ai = -1; }; FP.move = function (P) { this.P = P; };
  FP.aim = function (i) { this.ai = i; }; FP.hold = function (k) { this.hk = k; };
  FP.hit = FP.no = function (i, cb) { if (cb) setTimeout(cb, 700); }; FP.fin = function (cb) { setTimeout(cb, 900); };
  FP.at = function (i) { var P = this.P[i], v = vp(), e; if (!P) return null; e = this.p * this.p; return { x: lp(P.x, v.W * (.5 + (i - 1) * .30), e), y: lp(P.y, v.H * .60, e), h: lp(P.h, P.h * 1.5, e), on: Math.round(this.lx) === i, a: 1 }; };
  FP.step = function () { var n = Date.now(), dt = Math.min(.1, (n - this.t) / 1000); this.t = n; if (this.tx !== undefined) this.lx += (this.tx - this.lx) * Math.min(1, dt * 10); this.ai = this.g === 'drive' ? Math.round(this.lx) : this.ai; if (this.g === 'drive' && this.hk > 0 && this.p < 1) { this.p = Math.min(1, this.p + dt / 1.7); if (this.p >= 1 && this.on) this.on(cl(Math.round(this.lx), 0, 2)); } };
  function loop() { cancelAnimationFrame(X.raf); (function f() { if (!X.on || !X.z) return; X.raf = requestAnimationFrame(f); if (X.z.step) X.z.step(); if (X.K && X.K.tick && X.q && X.S) X.K.tick(); })(); }

  /* ══ 一題 ══ */
  function tell(h, c) { var t = X.tip; if (!t) return; t.innerHTML = h || ''; t.className = 'x5t' + (h ? ' on' : '') + (c ? ' ' + c : ''); }
  function ear(K, q) { return !!(K.ear || (K === KE && q && q.w)); }   /* 這一題要先聽嗎 */
  function start(K, q, st) { if (!X.flat && slow()) scene(X.g, function () { }); X.K = K; X.q = q; X.pi = -1; X.op = ear(K, q) ? 0 : 1; X.lk = 0; X.dn = null; X.tap = [0, 0, 0, 0, 0, 0, 0, 0, 0]; X.el = []; X.idle = 0; st.innerHTML = '';
    var S = X.S = el('div', 'x5 x5-' + K.g, '<svg class="x5l"></svg>', st); X.ln = S.firstChild; X.card = el('div', 'x5c', '', S); K.open(q, S); X.tip = el('div', 'x5t', '', S); X.hd = el('div', 'x5hd', '<i></i>' + HAND, S); S.classList.toggle('lock', !X.op); lay(); wire(st); if (X.z) { X.z.sleep(0); X.z.on = function (i) { pick(i); }; } }
  /* 現場任務剩下的時間（_xlive_rt.js 的 #xlvT）放進最上面那一排，不蓋住題號；離開遊戲放回去 */
  function tmr() { var t = DC.getElementById('xlvT'), h = $('#game .hud'); if (!t || !h) return; if (X.on) { if (t.parentNode !== h) h.insertBefore(t, $('#cmb')); } else if (t.parentNode === h) DC.body.appendChild(t); }
  function lay() { tmr(); if (!X.K || !X.S) return; var v = vp(); X.v = v; X.S.style.setProperty('--hh', v.hh + 'px'); X.S.classList.toggle('sm', v.sm); X.S.classList.toggle('po', v.po); X.P = X.K.lay(v); X.P.forEach(function (p, i) { var e = X.el[i]; if (!e || X.K.own) return; e.style.left = (p.x - p.w / 2) + 'px'; e.style.top = (p.y - p.h / 2) + 'px'; e.style.width = p.w + 'px'; e.style.height = p.h + 'px'; }); if (X.K.fit) X.K.fit(v); if (X.z) { X.z.head(X.K.hy ? X.K.hy(v) : 0); if (X.z.P && X.z.P.length === X.P.length && X.z.P.length && X.pd === X.q) X.z.move(X.K.pp ? X.K.pp(X.P) : X.P); else { X.z.set(X.K.pp ? X.K.pp(X.P) : X.P); X.pd = X.q; } } }
  function unlock() { if (X.op) return; X.op = 1; if (X.S) { X.S.classList.remove('lock'); X.S.classList.add('go'); } if (!X.dm) { X.it = Date.now(); idle(); } }
  /* 選好了：示範 ＝ 只演；真的 ＝ 照舊算分 */
  function pick(i, v) { if (X.lk || (!X.dm && BUSY)) return; if (X.dm) { X.lk = 1; X.pi = i; mark(i, 'ok'); X.z.hit(i, X.dmk); return; } X.lk = 1; X.pi = i; aim(-1); hand(0); if (X.K.val) { X.K.val(i, v); return; } var q = X.q, c = X.cs[i]; if (c === 0) { mark(i, 'ok'); good(X.el[i]); } else { mark(i, 'no'); R.pick = q.o[c]; miss(q.o[c]); } }
  function mark(i, c) { if (X.S) { X.S.classList.add('done'); } if (X.el[i]) X.el[i].classList.add(c); }
  function aim(i) { if (X.ai === i) return; X.ai = i; X.el.forEach(function (e, k) { e.classList.toggle('on', k === i); }); if (X.z) X.z.aim(i); if (X.K && X.K.aim) X.K.aim(i); }

  /* ── 手指 ── */
  function wire(st) { if (st._x5) return; st._x5 = 1; st.addEventListener('pointerdown', function (e) { if (!X.on || X.dm || (e.target.closest && e.target.closest('button'))) return; if (X.fid != null) return; X.fid = e.pointerId; if (e.cancelable) e.preventDefault(); dn(e.clientX, e.clientY); });
    DC.addEventListener('pointermove', function (e) { if (X.fid !== e.pointerId || X.dm) return; mv(e.clientX, e.clientY); });
    ['pointerup', 'pointercancel'].forEach(function (n) { DC.addEventListener(n, function (e) { if (X.fid !== e.pointerId) return; X.fid = null; if (!X.dm) up(e.clientX, e.clientY, n === 'pointercancel'); }); }); }
  function dn(x, y) { if (!live() || !X.K) return; X.it = Date.now(); if (!X.dm) hand(0); X.dn = { x: x, y: y, px: x, py: y, t: Date.now(), d: 0 }; if (!X.op) { no1(); return; } X.z.finger(1, x, y); if (X.K.dn) X.K.dn(x, y); }
  function mv(x, y) { var d = X.dn; if (!d || !live() || !X.op) return; X.it = Date.now(); var s = Math.abs(x - d.px) + Math.abs(y - d.py); d.d += s; X.z.finger(1, x, y); if (X.K.mv) X.K.mv(x, y, d.px, d.py); d.px = x; d.py = y; }
  function up(x, y, c) { var d = X.dn; X.dn = null; if (!d || !X.K) return; if (X.z) X.z.finger(0); if (!live() || !X.op) return; X.it = Date.now(); if (X.K.up) X.K.up(x, y, d, c); }
  function no1() { var c = X.card; c.classList.remove('sh'); void c.offsetWidth; c.classList.add('sh'); }   /* 還沒聽完：題目卡亮一下「先聽」*/
  function at(x, y, pad) { for (var i = 0; i < X.P.length; i++) { var p = X.P[i]; if (p && Math.abs(x - p.x) < p.w / 2 + (pad || 0) && Math.abs(y - p.y) < p.h / 2 + (pad || 0)) return i; } return -1; }
  /* 點一下（不是這一關的動作）➜ 手示範一次；同一個點了 3 次 ➜ 就算選它（不會卡住）*/
  function tapped(i) { if (i < 0) { show(0); return; } X.tap[i]++; if (X.tap[i] >= 3) { pick(i); return; } show(i); }

  /* ── 一隻手示範：path ＝ [[x, y, 按著], …]；real ＝ 真的操作（開場示範）── */
  function hand(on, x, y, d) { var h = X.hd; if (!h) return; h.style.opacity = on ? 1 : 0; if (!on) { clearInterval(X.hi); X.hi = 0; return; } h.style.transform = 'translate3d(' + (x - 20) + 'px,' + (y - 8) + 'px,0) scale(' + (d ? .9 : 1.06) + ')'; h.classList.toggle('dn', !!d); }
  function play(P, ms, real, cb) { clearInterval(X.hi); var t0 = Date.now(), L = [0], i, tot = 0, dwn = 0, q = X.q; ms = ms * (window.__X25FAST || 1); for (i = 1; i < P.length; i++) { tot += P[i][3] || Math.max(30, Math.sqrt(Math.pow(P[i][0] - P[i - 1][0], 2) + Math.pow(P[i][1] - P[i - 1][1], 2))); L.push(tot); }
    X.hi = setInterval(function () { if (!X.on || X.q !== q) { hand(0); return; } var k = cl((Date.now() - t0) / ms, 0, 1), s = k * tot, j = 1; while (j < L.length - 1 && L[j] < s) j++; var a = P[j - 1], b = P[j], f = cl((s - L[j - 1]) / Math.max(1, L[j] - L[j - 1]), 0, 1), x = lp(a[0], b[0], f), y = lp(a[1], b[1], f), d = a[2]; hand(1, x, y, d);
      if (real) { if (d && !dwn) { dwn = 1; dn(x, y); hand(1, x, y, d); } else if (d) mv(x, y); else if (dwn) { dwn = 0; up(x, y); } } if (k >= 1) { clearInterval(X.hi); X.hi = 0; if (real && dwn && X.K && X.K.g === 'drive') return;   /* 示範開車：手一直按著，開過光門才放開 */
      if (real && dwn) { dwn = 0; up(x, y); } setTimeout(function () { if (!X.hi) hand(0); }, real ? 60 : 200); if (cb) cb(); } }, 24); }
  function show(i) { if (X.hi || !live() || !X.op) return; var P = X.K.path(i < 0 ? 0 : i, 1); if (P) play(P, X.K.pms || 1300, 0); }
  /* 7 秒沒有動 ➜ 手示範一次動作（示範的是動作，不是答案：每次換一個選項）*/
  function idle() { clearInterval(X.ii); var q = X.q; X.ii = setInterval(function () { if (X.q !== q || !X.on || X.dm) { clearInterval(X.ii); return; } if (!live() || X.dn || Date.now() - X.it < 7000) return; X.it = Date.now(); X.hn = ((X.hn || 0) + 1) % Math.max(1, X.P.length); show(X.hn); }, 500); }

  /* ── 聽 ── L ＝ [[聲音, 英文]…]；on(i) 唸到第幾個；聽完第 1 次就打開，再自動唸第 2 次才開始倒數 ── */
  function listen(L, on, rounds, then) { var q = X.q, id = QID, r = 0, k = X.hk2 = (X.hk2 || 0) + 1, ok = function () { return X.on && k === X.hk2 && id === QID && X.q === q && !X.lk && (X.dm || !BUSY); }; if (!X.dm) tPause();
    (function go() { var i = 0; (function nx() { if (!ok()) return; if (i >= L.length) { on(-1); r++; if (then) { then(); then = null; } if (r < rounds) setTimeout(function () { if (ok()) go(); }, 900); else if (!X.dm) tGo(); return; } on(i); sayList([L[i]], function () { if (ok()) setTimeout(nx, 240); }); i++; })(); })(); }
  /* 三顆（或四顆）會亮的耳朵 */
  function ears(n) { var h = ''; for (var i = 0; i < n; i++) h += '<span class="x5e"><b>' + (i + 1) + '</b></span>'; return '<div class="x5es">' + h + '</div>'; }
  function lit(i) { [].forEach.call(X.S.querySelectorAll('.x5e'), function (e, k) { e.classList.toggle('on', k === i); if (i >= 0 && k < i) e.classList.add('hd'); }); if (i === -1) [].forEach.call(X.S.querySelectorAll('.x5e'), function (e) { e.classList.add('hd'); }); }
  function again(fn) { var b = el('button', 'x5a', '🔊'); b.type = 'button'; b.onclick = function () { if (live() && !X.dm) { X.it = Date.now(); fn(); } }; return b; }

  /* ══ 8 關 ══ */
  function row3(v, y, w, h, x0) { return [-1, 0, 1].map(function (k) { return { x: v.W * .5 + k * v.W * x0, y: y, w: w, h: h }; }); }
  function opts(q, S, f) { var o = shuf(q.o.map(function (x, i) { return i; })); if (q.nx != null && o[q.nx] === 0) { var j = (q.nx + 1 + Math.floor(Math.random() * (o.length - 1))) % o.length, t = o[j]; o[j] = 0; o[q.nx] = t; } if (X.dm && q.at != null) { o.splice(o.indexOf(0), 1); o.splice(q.at, 0, 0); } X.cs = o; X.el = o.map(function (c, i) { return el('div', 'x5o', f(q.o[c], i), S); }); }
  /* 選項最低的那一條線（主角的頭要在它的下面）*/
  function low() { return Math.max.apply(null, X.P.map(function (p) { return p.y + p.h / 2; })); }
  function cardBot() { var r = X.card.getBoundingClientRect(); return r.bottom; }
  function fitA(max, min, w, h) { var m = 99, L = X.el.map(function (e) { var f = fitF(e.firstChild, max, min, e.clientWidth - w, e.clientHeight * h); m = Math.min(m, f); return f; }); X.el.forEach(function (e, i) { e.firstChild.style.fontSize = Math.min(L[i], Math.round(m * 1.25)) + 'px'; }); }   /* 三個選項的字差不多大 */
  /* 一行放得下就一行（最小 28），放不下才換行；寬和高都量字本身，不是量框 */
  function fitF(e, max, min, w, h) { var f, r = document.createRange(), b; r.selectNodeContents(e); e.style.whiteSpace = 'nowrap'; for (f = max; f >= 28; f -= 2) { e.style.fontSize = f + 'px'; if (r.getBoundingClientRect().width <= w) return f; } e.style.whiteSpace = / /.test(e.textContent) ? 'normal' : 'nowrap'; for (f = max; f > min; f -= 2) { e.style.fontSize = f + 'px'; b = r.getBoundingClientRect(); if (b.width <= w && b.height - f * .55 <= h - 10) break; } return f; }
  function line(d) { X.ln.innerHTML = d || ''; }
  function dots(a, b, c) { return '<path d="M' + a[0].toFixed(0) + ' ' + a[1].toFixed(0) + 'L' + b[0].toFixed(0) + ' ' + b[1].toFixed(0) + '" class="da"/><circle cx="' + b[0].toFixed(0) + '" cy="' + b[1].toFixed(0) + '" r="' + (c || 13) + '" class="dt"/>'; }

  function numQ(n) { return '<span class="n2w x5nq"><b>word <em>' + n + '</em>?</b><i>第 ' + n + ' 個 字</i></span>'; }
  /* ① 🏎 極速光門（四年級 ＝ 聽 3 個字 ➜ 第幾個字是哪一個，光門上面是字）：聽 3 個字 ➜ 一樣的第一個字母是哪一個？按住手指 ＝ 往前開，左右 ＝ 換車道，放開 ＝ 停車想一想 */
  var KA = { g: 'drive', ear: 1, own: 1, pms: 2200,
    open: function (q, S) { var c = X.card; c.innerHTML = ears(q.w.length) + '<div class="x5q">' + (q.n == null ? zw([['First', '第一個'], ['letter?', '字母']]) : zw([['Which', '哪一個'], ['is', '是']]) + numQ(q.n + 1)) + '</div>'; if (q.n != null) { c.querySelectorAll('.x5e')[q.n].classList.add('ask'); S.classList.add('wd'); } X.lw = Math.max.apply(null, q.o.map(function (t) { return t.length; })); c.insertBefore(again(function () { KA.say(1); }), c.firstChild); opts(q, S, function (t) { return '<b>' + esc(t) + '</b>'; }); },
    say: function (n, then) { listen(X.q.w.map(function (w) { return gv(w); }), lit, n, then); },
    lay: function (v) { X.cb = cardBot(); return row3(v, v.po ? v.H * .42 : v.sm ? v.H * .52 : v.H * .47, v.W * (v.po ? .28 : .245), v.H * (v.po ? .24 : v.sm ? .44 : .36), .31); },
    tick: function () { var gp = 1e9, a0 = X.z.at(0), a1 = X.z.at(1); if (X.lw > 1 && a0 && a1) gp = (Math.abs(a1.x - a0.x) * .95 - 16) / (X.lw * .57 + (X.z.flat ? .62 : .1));   /* 字比較長 ➜ 隔壁的字不會碰在一起 */
      for (var i = 0; i < X.el.length; i++) { var a = X.z.at(i), e = X.el[i], f; if (!a) { if (!X.lk) e.style.opacity = 0; continue; } f = Math.min(gp, Math.max(X.v.sm ? 76 : 88, a.h * .56)); e.style.opacity = a.a === undefined ? 1 : a.a; e.style.fontSize = f.toFixed(0) + 'px'; e.style.transform = 'translate3d(' + (a.x - 100).toFixed(1) + 'px,' + Math.max(a.y - f * .62, X.cb + 2).toFixed(1) + 'px,0)'; e.classList.toggle('on', !!a.on && !X.lk && !!X.op); } },
    st: function (x) { var P = X.P; return x < P[1].x ? cl((x - P[0].x) / (P[1].x - P[0].x), 0, 1) : 1 + cl((x - P[1].x) / (P[2].x - P[1].x), 0, 1); },
    dn: function (x) { X.z.tx = KA.st(x); X.z.hold(1); }, mv: function (x) { X.z.tx = KA.st(x); }, up: function () { X.z.hold(0); },
    path: function (i) { var v = X.v, y = v.H * .84, x = X.P[i].x; return [[v.W * .5, y, 0], [v.W * .5, y, 1, 80], [x, y, 1], [x, y, 1, 420]]; } };

  /* ② ⚔️ 劍氣斬：聽 3 個字 ➜ 手指劃過去，劈開第一個聲音不一樣的那一顆 */
  var KB = { g: 'blade', ear: 1, pms: 900,
    open: function (q, S) { var c = X.card; c.innerHTML = q.t ? '<div class="x5q">' + zw([['Which', '哪'], ['one', '一個'], ['is', '是']]) + '</div><b class="x5bw">' + esc(q.t) + '</b><div class="x5q"><span class="x5qm">?</span></div>' : '<div class="x5q">' + zw([['Which', '哪'], ['one', '一個'], ['is', '是'], ['different?', '不一樣的']]) + '</div>'; c.insertBefore(again(function () { KB.say(1); }), c.firstChild); var o = shuf(q.w.map(function (x, i) { return i; })); if (X.dm) o = q.w.map(function (x, i) { return i; }); else if (q.nx != null) { var t = 0; while (o[q.nx] === q.x1 && t++ < 20) o = shuf(o); } X.cs = o.map(function (i) { return i === q.x1 ? 0 : i + 1; }); X.wo = o; X.el = o.map(function (w, i) { return el('div', 'x5o', '<b>' + (i + 1) + '</b><span class="x5w"><i></i><i></i><i></i></span>', S); }); },
    say: function (n, then) { var q = X.q; listen(X.wo.map(function (i) { return gv(q.w[i]); }), function (i) { X.el.forEach(function (e, k) { e.classList.toggle('sp', k === i); }); if (X.z) X.z.hot = i; }, n, then); },
    lay: function (v) { var w = v.W * (v.po ? .25 : .16), h = v.H * (v.po ? .24 : v.sm ? .46 : .38), y = v.po ? .46 : v.sm ? .62 : .58; X.ac = [0, 0, 0]; return [{ x: v.W * .17, y: v.H * y, w: w, h: h }, { x: v.W * .505, y: v.H * (y - (v.po ? .10 : v.sm ? .07 : .10)), w: w, h: h }, { x: v.W * .83, y: v.H * y, w: w, h: h }]; },
    dn: function (x, y) { X.ac = [0, 0, 0]; X.tr = [[x, y]]; X.ti = at(x, y, 6); },
    mv: function (x, y, px, py) { var s = Math.sqrt((x - px) * (x - px) + (y - py) * (y - py)), n = Math.max(1, Math.ceil(s / 8)), k, i, b = -1; X.tr.push([x, y]); if (X.tr.length > 14) X.tr.shift(); line('<path class="sl" d="M' + X.tr.map(function (p) { return p[0].toFixed(0) + ' ' + p[1].toFixed(0); }).join('L') + '"/>'); for (k = 1; k <= n; k++) { i = at(lp(px, x, k / n), lp(py, y, k / n), 4); if (i >= 0) X.ac[i] += s / n; } for (i = 0; i < 3; i++) if (X.ac[i] >= Math.max(54, X.P[i].w * .42)) b = i; aim(at(x, y, 4)); if (b >= 0) { X.dn = null; line(''); pick(b); } },
    up: function (x, y, d) { line(''); aim(-1); var i = X.ti; if (d.d < 20 && i >= 0) { X.tap[i]++; if (X.tap[i] >= 3) { pick(i); return; } if (X.tap[i] === 1) { var q = X.q; listen([gv(q.w[X.wo[i]])], function (k) { X.el[i].classList.toggle('sp', k === 0); }, 1); } else show(i); } else if (d.d < 20) show(0); },
    path: function (i) { var p = X.P[i], a = p.w * .8, b = p.h * .34, x0 = Math.max(14, p.x - a), x1 = Math.min(X.v.W - 14, p.x + a); return [[x0, p.y - b, 0], [x0, p.y - b, 1, 60], [x1, p.y + b, 1]]; } };

  /* ③ 🏀 空中灌籃：聽對話 ➜ 把球往上推，推向對的那一張圖 */
  function pics(q, S) { opts(q, S, function (k) { return '<span class="x5p">' + gcPic(k) + '</span>'; }); }
  function gap(v) { return v.sm ? 8 : 12; }
  var KC = { g: 'hoop', ear: 1, pms: 1000,
    open: function (q, S) { var c = X.card; c.innerHTML = '<div class="x5q">' + zw([['Which', '哪一張'], ['picture?', '圖片']]) + '</div>'; c.insertBefore(again(function () { KC.say(1); }), c.firstChild); pics(q, S); X.bl = el('div', 'x5b', '<i class="bb"></i><u>⬆</u>', S); },
    say: function (n, then) { listen(X.q.say, function (i) { X.card.classList.toggle('sp', i >= 0); }, n, then); },
    lay: function (v) { var y = cardBot() + gap(v), h = v.sm ? v.H * .38 : v.po ? v.W * .30 * .68 : Math.min(v.H * .30, v.W * .29 * .68), w = h / .68; X.by = v.H * (v.po ? .84 : .84); X.bx = v.W * (v.po ? .62 : .60); return row3(v, y + h / 2, w, h, Math.max(.315, (w + 14) / v.W)); },
    fit: function (v) { var s = v.sm ? 84 : 112; X.bl.style.cssText = 'left:' + (X.bx - s / 2) + 'px;top:' + (X.by - s / 2) + 'px;width:' + s + 'px;height:' + s + 'px'; },
    hy: low, pp: function (P) { var v = X.v; return P.map(function (p) { return { x: p.x, y: p.y + p.h / 2 + (v.sm ? 30 : 42), w: 100, h: 60 }; }); },
    tg: function (x, y) { var d = X.dn, dx = x - d.x, dy = y - d.y, i, b = 0; if (dy > -26) return -1; var tx = X.bx + dx * ((X.P[0].y - X.by) / dy); for (i = 1; i < X.P.length; i++) if (Math.abs(X.P[i].x - tx) < Math.abs(X.P[b].x - tx)) b = i; return b; },
    mv: function (x, y) { var d = X.dn, dx = cl(x - d.x, -90, 90), dy = cl(y - d.y, -70, 50), i = KC.tg(x, y); X.bl.style.transform = 'translate(' + dx * .55 + 'px,' + dy * .55 + 'px)'; aim(i); line(i < 0 ? '' : dots([X.bx + dx * .55, X.by + dy * .55 - 40], [X.P[i].x, X.P[i].y + X.P[i].h / 2 + 26])); },
    up: function (x, y, d) { var i = X.ai, s = Math.abs(x - d.x) + Math.abs(y - d.y); X.bl.style.transform = ''; line(''); if (i >= 0 && s >= 50) { X.bl.style.opacity = 0; pick(i); return; } aim(-1); if (d.d < 20) tapped(at(d.x, d.y, 4)); },
    path: function (i) { var p = X.P[i], a = [X.bx, X.by], dx = p.x - a[0], dy = p.y - a[1], k = (X.v.sm ? 130 : 190) / Math.sqrt(dx * dx + dy * dy); return [[a[0], a[1], 0], [a[0], a[1], 1, 90], [a[0] + dx * k, a[1] + dy * k, 1], [a[0] + dx * k, a[1] + dy * k, 1, 60]]; } };

  /* ④ 🐉 神龍出擊：聽 4 句 ➜ 照順序飛過去，吃掉 4 張圖 */
  var KD = { g: 'snake', ear: 1, pms: 1300,
    open: function (q, S) { var c = X.card, n = q.ln.length, o, t = 0; c.innerHTML = '<div class="x5es">' + q.ln.map(function (l, i) { return '<span class="x5e"><b>' + (i + 1) + '</b></span>'; }).join('') + '</div><div class="x5q">' + zw([['Listen.', '聽'], ['1 ➜ 2 ➜ 3 ➜ 4', '照順序']]) + '</div>'; c.insertBefore(again(function () { KD.say(1); }), c.firstChild);
      do { o = shuf(q.ln.map(function (l, i) { return i; })); } while (t++ < 60 && o.some(function (x, i) { return x === i || (q.bad && q.bad[x] === i); })); if (X.dm) o = q.or || o; X.cs = o; X.g4 = {}; X.cu = 0; X.el = o.map(function (x) { return el('div', 'x5o', '<span class="x5p">' + gcPic(q.ln[x].k) + '</span><u class="x5n"></u>', S); }); X.fb = el('button', 'x5f', '<b>🔥 OK!</b>', S); X.fb.type = 'button'; X.fb.onclick = function () { if (live() && KD.nx() < 0) KD.send(); }; },
    nx: function () { for (var i = 0; i < X.q.ln.length; i++) if (!Object.keys(X.g4).some(function (k) { return X.g4[k] === i + 1; })) return i; return -1; },
    say: function (n, then) { var c = KD.nx(); if (c < 0) c = 0; X.cu = c; lit2(c); listen(X.q.ln[c].say, function (i) { var e = X.S.querySelectorAll('.x5e')[c]; if (e) e.classList.toggle('on', i >= 0); }, 1, then); },
    lay: function (v) { var y = cardBot() + gap(v), i, L = [], w, h; if (v.po) { w = Math.min(v.W * .43, (v.H * .44) / 2 / .68); h = w * .68; for (i = 0; i < 4; i++) L.push({ x: v.W * (i % 2 ? .5 + .235 : .5 - .235), y: y + h / 2 + Math.floor(i / 2) * (h + 12), w: w, h: h }); return L; } w = Math.min(v.W * .232, v.H * (v.sm ? .42 : .32) / .68); h = w * .68; for (i = 0; i < 4; i++) L.push({ x: v.W * .5 + (i - 1.5) * (w + 12), y: y + h / 2, w: w, h: h }); return L; },
    hy: low, paint: function () { var n = KD.nx(); X.el.forEach(function (e, i) { var k = X.g4[X.cs[i]]; e.querySelector('.x5n').textContent = k || ''; e.classList.toggle('has', !!k); }); X.S.classList.toggle('full', n < 0); lit2(n); },
    eat: function (i) { if (X.g4[X.cs[i]] || X.lk) return; var c = KD.nx(); if (c < 0) return; X.g4[X.cs[i]] = c + 1; X.z.pick(i); KD.paint(); X.ei = -1; var n = KD.nx(); if (X.dm) { if (X.dmk2) X.dmk2(n); return; } if (n >= 0) T(function () { if (live() && KD.nx() === n) KD.say(1); }, 500); },
    dn: function (x, y) { X.ti = at(x, y); X.ei = -1; X.mp = [x, y]; X.mt = Date.now(); }, mv: function (x, y) { if (!X.mp || Math.abs(x - X.mp[0]) + Math.abs(y - X.mp[1]) > 9) { X.mp = [x, y]; X.mt = Date.now(); } var i = at(x, y, -6); if (i >= 0 && X.g4[X.cs[i]]) i = -1; aim(i); if (i !== X.ei) { X.ei = i; X.et = Date.now(); } },
    tick: function () { if (X.dn && X.ei >= 0 && X.dn.d > 24 && Date.now() - X.et > 300 && Date.now() - X.mt > 220 && live()) /* 手指停住才吃：直放的時候，往上滑會經過下面那一張 */ { var i = X.ei; aim(-1); KD.eat(i); } },
    up: function (x, y, d) { aim(-1); var i = at(x, y, -6); if (d.d < 20) { i = X.ti; if (i < 0) { show(0); return; } if (X.g4[X.cs[i]]) { delete X.g4[X.cs[i]]; KD.paint(); return; } X.tap[i]++; if (X.tap[i] >= 2) KD.eat(i); else show(i); return; } if (i >= 0) KD.eat(i); },
    send: function () { var q = X.q, g = X.g4, all = q.ln.every(function (l, i) { return g[i] === i + 1; }); X.lk = 1; X.pi = 0; X.S.classList.add('done'); R.pre = null; n2Fin(q, g, all ? X.card : null); },
    path: function (i) { var p = X.P[i], v = X.v, x0 = v.W * .46, y0 = v.H * .86; return [[x0, y0, 0], [x0, y0, 1, 60], [p.x, p.y, 1], [p.x, p.y, 1, 200]]; } };
  function lit2(n) { [].forEach.call(X.S.querySelectorAll('.x5e'), function (e, k) { e.classList.toggle('cur', k === n); e.classList.toggle('hd', n < 0 || k < n || Object.keys(X.g4 || {}).some(function (z) { return X.g4[z] === k + 1; })); }); }

  /* ⑤ 🏹 光之弓：讀對話 ➜ 手指往後拉、放開，射中對的那一句 */
  function talk(q) { return q.ln.map(function (l, i) { return '<div class="x5d' + (i % 2 ? ' r' : '') + '"><em>' + esc(l[0]) + '</em><span>' + ph(l[1]) + '</span></div>'; }).join(''); }
  /* 對話卡：題目和圖；字放不下一行才縮 */
  function tkCard(q) { X.card.className = 'x5c tk' + (q.k ? ' x5pc' : ''); X.card.innerHTML = (q.k ? '<span class="x5p">' + gcPic(q.k) + '</span>' : '') + '<div class="x5tk">' + talk(q) + '</div>'; }
  function tkFit(v) { var z = 1, tk = X.card.querySelector('.x5tk'); if (!tk) return; for (; z > .62; z -= .04) { tk.style.fontSize = (v.sm ? 31 : v.po ? 37 : 40) * z + 'px'; if (X.card.scrollWidth <= X.card.clientWidth + 1 && X.card.getBoundingClientRect().width <= v.W - 16) break; } }
  function blank(S, t) { [].forEach.call(S.querySelectorAll('.n2bk'), function (b) { b.textContent = t || ''; b.classList.toggle('on', !!t); }); }
  var KE = { g: 'siege', pms: 1400, hy: low,
    open: function (q, S) { if (q.w) { X.card.innerHTML = ears(q.w.length) + '<div class="x5q">' + zw([['First', '第一個'], ['letter?', '字母']]) + '</div>'; X.card.insertBefore(again(function () { KE.say(1); }), X.card.firstChild); S.classList.add('lt'); } else tkCard(q); opts(q, S, function (t) { return '<b>' + esc(t).replace(/'/g, '’') + '</b>'; }); X.bl = el('div', 'x5b bow', '<i></i><u>⬇</u>', S); },
    say: function (n, then) { listen(X.q.w.map(function (w) { return gv(w); }), lit, n, then); },
    aim: function (i) { blank(X.card, i >= 0 ? X.q.o[X.cs[i]].replace(/'/g, '’') : ''); },
    lay: function (v) { tkFit(v); var L = !!X.q.w, b = cardBot(), h = L ? (v.sm ? 84 : 116) : v.sm ? 62 : v.po ? 92 : 86, w = L ? Math.min(v.W * .24, 210) : v.W * (v.po ? .31 : .285), y = b + (v.sm ? 12 : 20) + h / 2; y = Math.max(y, v.H * (v.po ? .36 : .44)); X.bx = v.W * (v.po ? .6 : .60); X.by = v.H * (v.sm ? .76 : .74); return row3(v, y, w, h, v.po ? .325 : .315); },
    fit: function (v) { var s = v.sm ? 84 : 108; X.bl.style.cssText = 'left:' + (X.bx - s / 2) + 'px;top:' + (X.by - s / 2) + 'px;width:' + s + 'px;height:' + s + 'px'; if (X.q.w) X.el.forEach(function (e) { e.firstChild.style.fontSize = (v.sm ? 50 : 70) + 'px'; }); else fitA(v.sm ? 36 : 42, 24, 18, .96); },
    mv: function (x, y) { var d = X.dn, dx = d.x - x, dy = d.y - y, r = Math.sqrt(dx * dx + dy * dy), i, b = 0, c = Math.min(r, 110); X.bl.style.transform = r > 2 ? 'translate(' + (-dx / r * c * .6) + 'px,' + (-dy / r * c * .6) + 'px)' : ''; X.z.pl = [-dx, Math.max(0, -dy)]; if (r < 34 || dy > -14) { aim(-1); line(''); return; } var tx = X.bx + dx * ((X.P[0].y - X.by) / dy); for (i = 1; i < X.P.length; i++) if (Math.abs(X.P[i].x - tx) < Math.abs(X.P[b].x - tx)) b = i; aim(b); line(dots([X.bx - dx / r * c * .6, X.by - dy / r * c * .6], [X.P[b].x, X.P[b].y + X.P[b].h / 2 + 12])); },
    up: function (x, y, d, c) { var i = X.ai; X.bl.style.transform = ''; line(''); X.z.pl = null; if (i >= 0 && !c) { X.bl.style.opacity = 0; pick(i); return; } aim(-1); if (d.d < 20) tapped(at(d.x, d.y, 4)); },
    path: function (i) { var p = X.P[i], dx = p.x - X.bx, dy = p.y - X.by, k = (X.v.sm ? 84 : 120) / Math.sqrt(dx * dx + dy * dy); return [[X.bx, X.by, 0], [X.bx, X.by, 1, 90], [X.bx - dx * k, X.by - dy * k, 1], [X.bx - dx * k, X.by - dy * k, 1, 130]]; } };

  /* 提示句一行放不下 ➜ 先縮一點；還是不行 ➜ 一句一行 */
  function clFit(v) { var c = X.card.querySelector('.x5cl'), t = X.q.cl, s0 = v.sm ? 31 : v.po ? 37 : 38, two = 0, z, L; c.innerHTML = ph(t); for (;;) { for (z = s0; z >= s0 * .86; z--) { c.style.fontSize = z + 'px'; if (X.card.getBoundingClientRect().width <= v.W - 16 && X.card.scrollWidth <= X.card.clientWidth + 1) return; } L = t.replace(/([.?!]) (?=[A-Z_])/g, '$1\n').split('\n'); if (two || L.length < 2) return; two = 1; c.innerHTML = L.map(function (x) { return '<div>' + ph(x) + '</div>'; }).join(''); } }

  /* ⑥ 💎 水晶連字：看圖、讀句子 ➜ 手指照順序連字母水晶，放開 ＝ 送出（連錯可以再連一次）*/
  var KF = { g: 'gem', pms: 2400, hy: cardBot,
    open: function (q, S) { var T0 = q.w.split('').concat(q.x || []), o, t = 0; X.card.className = 'x5c x5pc sp'; X.card.innerHTML = '<span class="x5p">' + gcPic(q.k) + '</span><div class="x5sw"><div class="x5cl">' + ph(q.cl) + '</div><div class="x5s">' + q.w.split('').map(function () { return '<u></u>'; }).join('') + '</div></div>'; do { o = shuf(T0.map(function (c, i) { return i; })); } while (!X.dm && t++ < 30 && o.map(function (i) { return T0[i]; }).join('').indexOf(q.w) >= 0); if (X.dm && q.or) o = q.or; X.lt = o.map(function (i) { return T0[i]; }); X.sq = []; X.sl = 0; X.pm = 0; X.el = X.lt.map(function (c) { return el('div', 'x5o', '<b>' + c + '</b>', S); }); },
    lay: function (v) { clFit(v); var n = X.lt.length, s = (v.sm ? 78 : v.po ? 104 : 100) * (n > 9 ? .84 : 1), b = cardBot(), cy = (b + v.H) / 2 + (v.sm ? 2 : 4), ry = Math.min((v.H - b) / 2 - s * .56 - 4, v.po ? 210 : 150), rx = Math.min(v.W * (v.po ? .38 : .36), v.po ? 400 : 430), L = [], i, a; for (i = 0; i < n; i++) { a = -PI / 2 + (i + .5) / n * 2 * PI; L.push({ x: v.W / 2 + Math.cos(a) * rx * (1 - .10 * Math.abs(Math.sin(a))), y: cy + (Math.sin(a) < 0 ? -1 : 1) * Math.pow(Math.abs(Math.sin(a)), .7) * ry, w: s, h: s * 1.14 }); } L = KF.rows(v, L, s, b) || L; if (!X.pm) { X.pm = 1; if (!X.dm) KF.mix(L); } return L; },
    /* 卡片太高、字母太多 ➜ 圍成一圈會疊在一起 ➜ 改成上下兩排（兩邊往中間彎一點）*/
    rows: function (v, L, s, b) { var n = L.length, i, j, hit = 0, H, up = Math.ceil(n / 2), y1, y2, arc, O = []; for (i = 0; i < n; i++) for (j = 0; j < i; j++) if (Math.abs(L[i].x - L[j].x) < s + 4 && Math.abs(L[i].y - L[j].y) < s * 1.14 + 4) hit = 1; if (!hit) return null; var m1 = v.sm ? 6 : 14, room = v.H - b - m1 * 2; if (s * 1.14 * 2 + 8 > room) s = (room - 8) / 2.28; H = s * 1.14; y1 = b + m1 + H / 2; y2 = v.H - m1 - H / 2; arc = cl((y2 - y1 - H - 8) / 2, 0, v.po ? 60 : 30);
      [[up, y1, 1], [n - up, y2, -1]].forEach(function (R) { var k = R[0], d = Math.min((v.W - s - 30) / Math.max(1, k - 1), s * 1.9), t; for (i = 0; i < k; i++) { t = k > 1 ? 2 * i / (k - 1) - 1 : 0; O.push({ x: v.W / 2 + (i - (k - 1) / 2) * d, y: R[1] + R[2] * arc * t * t, w: s, h: H }); } }); return O; },
    /* 排位置：照對的順序連過去，手指不會碰到別的字母（試 80 種，挑最寬的）*/
    mix: function (P) { var w = X.q.w, best = -1, bl = null, t, r = P[0].w * .46; for (t = 0; t < 80 && best < r + 26; t++) { var o = shuf(X.lt.slice()), u = [], i, k, m = 999; if (o.join('').indexOf(w) >= 0) continue; for (i = 0; i < w.length; i++) for (k = 0; k < o.length; k++) if (o[k] === w[i] && u.indexOf(k) < 0) { u.push(k); break; } for (i = 1; i < u.length; i++) { var a = P[u[i - 1]], b = P[u[i]], dx = b.x - a.x, dy = b.y - a.y, q = dx * dx + dy * dy; for (k = 0; k < P.length; k++) if (k !== u[i - 1] && k !== u[i]) { var f = cl(((P[k].x - a.x) * dx + (P[k].y - a.y) * dy) / q, 0, 1); m = Math.min(m, Math.sqrt(Math.pow(P[k].x - a.x - dx * f, 2) + Math.pow(P[k].y - a.y - dy * f, 2))); } } if (m > best) { best = m; bl = o; } } if (bl) { X.lt = bl; X.el.forEach(function (e, i) { e.firstChild.textContent = bl[i]; }); } X.clr = best; },
    paint: function (x, y) { var S = X.S.querySelectorAll('.x5s u'), w = X.sq.map(function (i) { return X.lt[i]; }), i; for (i = 0; i < S.length; i++) { S[i].textContent = w[i] || ''; S[i].classList.toggle('f', !!w[i]); } X.el.forEach(function (e, k) { e.classList.toggle('on', X.sq.indexOf(k) >= 0); }); var p = X.sq.map(function (k) { return [X.P[k].x, X.P[k].y]; }); if (x !== undefined && p.length) p.push([x, y]); line(p.length > 1 ? '<path class="lk" d="M' + p.map(function (q) { return q[0].toFixed(0) + ' ' + q[1].toFixed(0); }).join('L') + '"/>' : ''); },
    near: function (x, y) { var r = X.P[0].w * .46, i, d; for (i = 0; i < X.P.length; i++) { d = Math.sqrt(Math.pow(x - X.P[i].x, 2) + Math.pow(y - X.P[i].y, 2)); if (d < r) return i; } return -1; },
    add: function (i) { var q = X.sq, n = q.length; if (i < 0 || q[n - 1] === i) return; if (n > 1 && q[n - 2] === i) { q.pop(); X.z.aim(i); return; } if (q.indexOf(i) >= 0 || n >= X.q.w.length) return; q.push(i); X.z.aim(i); },
    dn: function (x, y) { X.sq = []; KF.add(KF.near(x, y)); KF.paint(x, y); }, mv: function (x, y, px, py) { var s = Math.max(Math.abs(x - px), Math.abs(y - py)), n = Math.max(1, Math.ceil(s / 14)), k; for (k = 1; k <= n; k++) KF.add(KF.near(lp(px, x, k / n), lp(py, y, k / n))); KF.paint(x, y); },
    up: function (x, y, d, c) { var w = X.sq.map(function (i) { return X.lt[i]; }).join(''), q = X.q; X.z.aim(-1); if (c || w.length < q.w.length) { if (X.sq.length < 2 && d.d < 20) show(0); X.sq = []; KF.paint(); return; } if (w === q.w) { KF.paint(); pick(X.sq[0], w); return; } if (!X.sl && !X.dm) { X.sl = 1; X.S.classList.add('bad'); tell(zw([['Try', '再試'], ['again!', '一次']]), 'w'); X.lk = 1; T(function () { X.lk = 0; X.S.classList.remove('bad'); tell(''); X.sq = []; KF.paint(); }, 1100); return; } KF.paint(); pick(X.sq[0], w); },
    val: function (i, w) { var q = X.q; if (w === q.w) { X.sq.forEach(function (k, j) { setTimeout(function () { if (X.z) X.z.pick(k); }, j * 60); }); X.S.classList.add('done'); good(X.card); } else { X.S.classList.add('done', 'bad'); R.pick = w; miss(w); } },
    path: function (z) { var q = X.q, u = [], L = [], w = X.dm ? q.w : X.lt.slice(0, 3).join(''), i, k; for (i = 0; i < w.length; i++) { for (k = 0; k < X.lt.length; k++) if (X.lt[k] === w[i] && u.indexOf(k) < 0) { u.push(k); break; } } u.forEach(function (k, j) { var p = X.P[k]; if (!j) L.push([p.x, p.y, 0], [p.x, p.y, 1, 60]); else L.push([p.x, p.y, 1]); }); return L; } };

  /* ⑦ 🔆 神殿光束：讀聊天 ➜ 手指轉金色的光輪，光照到答案，放開 ＝ 發射 */
  /* Judy: “…” ＝ 左邊名字、右邊她說的話 */
  function said(t) { var m = /^(\w+|___): “(.+)”$/.exec(t); return m ? '<span class="n2w x5nm"><b' + (m[1] === '___' ? ' class="n2bk"' : '') + '>' + (m[1] === '___' ? '' : esc(m[1])) + '</b><i></i></span><span class="n2w x5co"><b>:</b><i></i></span>' + ph(m[2]) : ph(t); }
  function two(q, S, L) { X.card.className = 'x5c lf'; X.card.innerHTML = '<div class="x5pg">' + L + '</div>'; X.qs = el('div', 'x5c x5qq', '<div class="x5q">' + said(q.q) + '</div>', S); opts(q, S, function (t) { return '<b>' + esc(t).replace(/'/g, '’') + '</b>'; }); }
  function twoLay(v) { var c = X.card.style, q = X.qs.style, t = v.hh + 6, pg = X.card.firstChild, z, k; if (v.po) { c.cssText = 'left:10px;top:' + t + 'px;width:' + (v.W - 20) + 'px;height:' + (v.H * .5 - t) + 'px'; q.cssText = 'left:10px;top:' + (v.H * .5 + 8) + 'px;width:' + (v.W - 20) + 'px'; } else { c.cssText = 'left:10px;top:' + t + 'px;width:' + (v.W * .535 - 10) + 'px;height:' + (v.H - t - 10) + 'px'; q.cssText = 'left:' + (v.W * .535 + 10) + 'px;top:' + t + 'px;width:' + (v.W * .465 - 20) + 'px'; } pg.classList.remove('nt'); for (z = pg.querySelector('.x5rd') ? 1.5 : 1, k = 0; k < 30; k++) { if (v.sm && z < .8 && !pg.classList.contains('nt')) { pg.classList.add('nt'); z = .9; } pg.style.setProperty('--z', z.toFixed(3)); var hs = 0; [].forEach.call(pg.children, function (e) { hs += e.getBoundingClientRect().height; }); if (pg.children.length < 2 || (hs <= X.card.clientHeight - 12 && pg.scrollWidth <= pg.clientWidth + 1)) break; z *= .965; }   /* 量每一行加起來的高度，不量整個框；老師的電腦放不下 ➜ 先收起標題，字才夠大 */ return X.qs.getBoundingClientRect().bottom; }
  function chat(p) { var P = NB.P[p]; return '<div class="x5pt">' + P.ic + ' ' + ph(P.t) + '</div>' + P.ln.map(function (l) { return '<div class="x5m' + (l[0] === 'Teacher' ? ' te' : '') + '"><em>' + (l[3] || '') + '<s>' + esc(l[0]) + '</s></em><span>' + ph(l[1]) + '</span></div>'; }).join(''); }
  var KG = { g: 'light', pms: 1700, hy: low,
    open: function (q, S) { if (q.ln) { tkCard(q); S.classList.add('wide'); opts(q, S, function (t) { return '<b>' + esc(t).replace(/'/g, '’') + '</b>'; }); X.qs = X.card; } else two(q, S, chat(q.p)); X.wh = el('div', 'x5wh', '<img src="../vs/a3/o/act/wheel.webp" alt=""><i></i>', S); X.wa = PI / 2; },
    aim: function (i) { blank(X.qs, i >= 0 ? X.q.o[X.cs[i]].replace(/'/g, '’') : ''); },
    lay: function (v) { if (X.q.ln) return KG.lay4(v); var b = twoLay(v), cx = v.po ? .5 : .768, r = v.sm ? 62 : v.po ? 78 : 84, w = v.W * (v.po ? .29 : .148), h = v.sm ? 56 : 76, cy = v.H - r - (v.sm ? 12 : 20), y1 = b + (v.sm ? 8 : 16) + h / 2, y2 = y1 + (v.sm ? 34 : v.po ? 26 : 56); X.w3 = { x: v.W * cx, y: cy, r: r }; return [{ x: v.W * (cx - (v.po ? .335 : .156)), y: y2, w: w, h: h }, { x: v.W * cx, y: y1, w: w, h: h }, { x: v.W * (cx + (v.po ? .335 : .156)), y: y2, w: w, h: h }]; },
    lay4: function (v) { tkFit(v); var b = cardBot(), r = v.sm ? 62 : v.po ? 84 : 88, w = v.W * (v.po ? .31 : .30), h = v.sm ? 58 : v.po ? 88 : 82, y1 = b + (v.sm ? 10 : 20) + h / 2, y2 = y1 + (v.sm ? 30 : v.po ? 40 : 52); X.w3 = { x: v.W * .5, y: v.H - r - (v.sm ? 12 : 22), r: r }; return [{ x: v.W * (.5 - (v.po ? .33 : .325)), y: y2, w: w, h: h }, { x: v.W * .5, y: y1, w: w, h: h }, { x: v.W * (.5 + (v.po ? .33 : .325)), y: y2, w: w, h: h }]; },
    pp: function (P) { var v = X.v; return P.map(function (p) { return { x: p.x, y: p.y + p.h / 2 + (v.sm ? 22 : 40), w: 50, h: v.sm ? 46 : 78 }; }); },
    fit: function (v) { var w = X.w3; X.wh.style.cssText = 'left:' + (w.x - w.r) + 'px;top:' + (w.y - w.r) + 'px;width:' + w.r * 2 + 'px;height:' + w.r * 2 + 'px'; fitA(v.sm ? 36 : 44, 22, 18, .98); KG.turn(X.wa); },
    turn: function (a) { X.wa = a; X.wh.querySelector('img').style.transform = 'rotate(' + (a + PI / 2).toFixed(3) + 'rad)'; X.wh.lastChild.style.transform = 'rotate(' + (a + PI / 2).toFixed(3) + 'rad)'; if (X.z) X.z.wa = a; },
    ang: function (i) { var p = X.P[i], w = X.w3; return Math.atan2(p.y + p.h / 2 - w.y, p.x - w.x); },
    go: function (x, y) { var w = X.w3, a = Math.atan2(y - w.y, x - w.x), i, b = -1, m = .42, d; if (Math.abs(x - w.x) + Math.abs(y - w.y) < 16) return; KG.turn(a); for (i = 0; i < 3; i++) { d = Math.abs(Math.atan2(Math.sin(a - KG.ang(i)), Math.cos(a - KG.ang(i)))); if (d < m) { m = d; b = i; } } aim(b); var R0 = X.v.H; line(b < 0 ? '<path class="bm0" d="M' + w.x + ' ' + w.y + 'L' + (w.x + Math.cos(a) * R0 * .3) + ' ' + (w.y + Math.sin(a) * R0 * .3) + '"/>' : '<path class="bm" d="M' + w.x + ' ' + w.y + 'L' + X.P[b].x + ' ' + (X.P[b].y + X.P[b].h / 2) + '"/>'); X.z.hold(b < 0 ? 0 : 1); },
    dn: function (x, y) { X.ti = at(x, y, 4); X.wd = Math.sqrt(Math.pow(x - X.w3.x, 2) + Math.pow(y - X.w3.y, 2)) < X.w3.r * 1.5; if (X.wd) KG.go(x, y); }, mv: function (x, y) { if (X.wd) KG.go(x, y); },
    up: function (x, y, d, c) { var i = X.ai; line(''); X.z.hold(0); if (X.wd && i >= 0 && d.d > 24 && !c) { pick(i); return; } aim(-1); if (d.d < 20 || !X.wd) tapped(X.wd ? -1 : X.ti); },
    path: function (i) { var w = X.w3, b = KG.ang(i), a = PI / 2, L = [], k, r = w.r * .86, s = b - a; if (s < -PI) s += 2 * PI; if (s > PI) s -= 2 * PI; for (k = 0; k <= 12; k++) { var t = a + s * k / 12; L.push([w.x + Math.cos(t) * r, w.y + Math.sin(t) * r, 1]); } L.unshift([L[0][0], L[0][1], 0]); L.push([L[L.length - 1][0], L[L.length - 1][1], 1, 60]); return L; } };

  /* ⑧ 🗝 寶藏密室：看表格 ➜ 按住寶箱不放，光圈轉滿 ＝ 打開 */
  /* 人物卡：一個人一張（名字＋心情＋會做什麼）；圖只留中間的人，才夠大 */
  function face(k, g) { if (k.charAt(0) === '#') return '<b class="no">' + k.slice(1) + '</b>'; if (/^i[A-Z]/.test(k)) return gcPic(k); return gcPic(k + g).replace('viewBox="0 0 200 130"', 'viewBox="' + (/^(tall|short)$/.test(k) ? '40 0 130 122' : k === 'strong' ? '40 6 120 110' : '50 6 100 112') + '"'); }
  function table(t) { var A = NB.T[t]; return '<div class="x5cd n' + A.r.length + '">' + A.r.map(function (r) { var H = ''; for (var c = 2; c < r.length; c++) H += '<span class="x5kp"><i>' + A.h[c - 1] + '<small>' + esc(A.hz[c - 1].replace(/ /g, '')) + '</small></i><span class="x5p">' + face(r[c], r[1]) + '</span></span>'; return '<div class="x5kd"><b>' + esc(r[0]) + '</b><div>' + H + '</div></div>'; }).join('') + '</div>'; }
  function riddle(q) { return q.ln.map(function (t) { return '<div class="x5rd"><p>' + ph(t) + '</p></div>'; }).join(''); }
  var KH = { g: 'vault', pms: 1500, hy: function () { return X.qs.getBoundingClientRect().bottom; },
    open: function (q, S) { two(q, S, q.ln ? riddle(q) : table(q.p)); X.el.forEach(function (e) { e.insertAdjacentHTML('beforeend', '<svg class="x5r" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="44" class="g"/></svg>'); }); X.hp = 0; },
    aim: function (i) { blank(X.qs, i >= 0 ? X.q.o[X.cs[i]].replace(/'/g, '’') : ''); },
    lay: function (v) { var b = twoLay(v), cx = v.po ? .5 : .768, dx = v.po ? .32 : .154, w = v.W * (v.po ? .28 : .146), h = v.H * (v.sm ? .44 : v.po ? .24 : .36), y = Math.max(v.H - h / 2 - 10, b + 8 + h / 2);   /* 寶箱放最下面，中間留給主角 */ return [-1, 0, 1].map(function (k) { return { x: v.W * (cx + k * dx), y: y, w: w, h: h }; }); },
    pp: function (P) { return P.map(function (p) { var h = Math.min(p.w * .86, p.h * .6); return { x: p.x, y: p.y + p.h / 2 - h / 2 - 4, w: p.w * .96, h: h }; }); },
    fit: function (v) { fitA(v.sm ? 34 : 42, 20, 16, v.sm ? .345 : .29); },
    dn: function (x, y) { X.ti = at(x, y); aim(X.ti); X.ht = Date.now(); X.hp = 0; }, mv: function (x, y) { if (X.ti >= 0 && at(x, y, 24) !== X.ti) { X.ti = -1; aim(-1); KH.ring(-1, 0); X.z.hold(0); } },
    tick: function () { if (!X.dn || X.ti < 0 || X.lk) return; var k = cl((Date.now() - X.ht) / 900, 0, 1); KH.ring(X.ti, k); X.z.hold(k); if (k >= 1) { var i = X.ti; X.ti = -1; X.dn = null; pick(i); } },
    ring: function (i, k) { X.el.forEach(function (e, j) { var c = e.querySelector('.g'); if (c) c.style.strokeDashoffset = (276.5 * (1 - (j === i ? k : 0))).toFixed(1); }); },
    up: function (x, y, d) { var i = X.ti; X.ti = -1; KH.ring(-1, 0); X.z.hold(0); aim(-1); tapped(i); },
    path: function (i) { var p = X.P[i], y = p.y + p.h * .18; return [[p.x, y, 0], [p.x, y, 1, 70], [p.x, y + 1, 1, 900]]; } };

  var KT = { na: KA, gs: KB, nc: KC, nd: KD, ne: KE, nf: KF, ng: KG, nh: KH };
  /* 單字的聲音：題庫自己的（男聲、女聲裡比較清楚的那一個）➜ 沒有就用現成的慢速男聲 */
  function gv(w) { var k = akey(w), A = (NB && NB.AU) || {}; return [A['m:' + k] ? 'M1' : A[k] ? '' : (window.ENAUDM || {})[k] ? 'M1' : '', w]; }

  /* ══ 接上原本的出題（REN）和答對、答錯頁（FB）：只有題庫寫 x:1 的題目才用這裡 ══ */
  var OR = {}, OF = {};
  Object.keys(KT).forEach(function (id) { OR[id] = REN[id]; REN[id] = function (q, st) { if (!q.x25 || !X.on) { OR[id](q, st); return; } var K = KT[id]; $('#how').textContent = ''; X.dm = 0; if (id === 'nd') R.pre = function () { X.lk = 1; X.S.classList.add('done'); n2Fin(q, X.g4, null); }; start(K, q, st); if (ear(K, q)) setTimeout(function () { if (X.q === q && !X.lk) { tPause(); K.say(id === 'nd' ? 1 : 2, unlock); } }, 350); else { X.it = Date.now(); idle(); } setTimeout(function () { if (X.q === q && ear(K, q) && !X.lk) tPause(); }, 0); }; });
  function wcell(w, c, s, d) { var z = (NW[w] || ['', ''])[0], ic = (NW[w] || ['', ''])[1]; d = d || 0; return '<div class="x5wc ' + (c || '') + '">' + (s ? '<em>' + s + '</em>' : '') + '<span class="ic">' + ic + '</span><span class="gw"><b>' + (d < 0 ? esc(w) : esc(w.slice(0, d)) + '<u>' + esc(w[d] || '') + '</u>' + esc(w.slice(d + 1))) + '</b><i>' + esc(z) + '</i></span></div>'; }
  /* 兩個字第一個不一樣的字母在第幾個 */
  function dif(a, b) { for (var i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) return Math.min(i, a.length - 1); return 0; }
  function ssl(c) { var v = { a: 'ae', b: 'b', c: 'k', d: 'd', e: 'eh', f: 'f', g: 'g', h: 'h', i: 'ih', j: 'j', k: 'k', l: 'l', m: 'm', n: 'n', o: 'aa', p: 'p', q: 'kw', r: 'r', s: 's', t: 't', u: 'uh', v: 'v', w: 'w', y: 'y', z: 'z' }[c]; return v ? ['S', v] : null; }
  /* 照順序演：[要亮的東西, 聲音] */
  function act(box, alive, done, L) { var i = 0, off = function () { [].forEach.call(box.querySelectorAll('.x5hi'), function (e) { e.classList.remove('x5hi'); }); }; (function nx() { if (!alive()) return; off(); if (i >= L.length) { done(); return; } var s = L[i++], e = s[0] && box.querySelectorAll(s[0]); if (e) [].forEach.call(s[2] != null ? [e[s[2]]] : e, function (x) { if (x) x.classList.add('x5hi'); }); sayList([s[1]], function () { setTimeout(nx, 260); }); })(); }
  OF.na = FB.na; FB.na = function (q, p) { if (!q.x25) return OF.na(q, p); return q.n != null ? fbN(q, p) : fbL(q, p); };
  /* 四年級：第幾個字是哪一個／哪一個號碼唸的是這個字 ➜ 三張卡照號碼排，正確 ＝ 黃色，你選的 ＝ 紅色；不一樣的那個字母框起來 */
  function fb3(q, p, W, n) { var ok = W[n], sl = W.map(gv), NO = '①②③', pi = p == null ? -1 : W.indexOf(p), D = p != null && p !== ok ? dif(ok, p) : -1, f = function (e) { return W.map(function (w, i) { var y = i === n; return wcell(w, y ? 'c2 yes' : 'c1' + (i === pi ? ' no' : ''), NO[i] + (y ? (e ? ' ✔ 正確答案' : ' ✔') : i === pi && e ? ' ✖ 你選的' : ''), D >= 0 && (y || i === pi) ? (y ? D : dif(p, ok)) : -1); }).join(''); };
    return { body: '<div class="x5fx ok"><div class="x5ws gls" id="gls">' + f(0) + '</div></div>', say: ok, sl: sl, show: W.map(function (w, i) { return NO[i] + ' ' + w; }).join('　') + ' ➜ ' + NO[n] + ' ' + ok, you: '', nz: 1, rep: 1, no3: 1, nokw: 1, efb: function () { return { body: '<div class="x5fx">' + (p == null ? '<div class="x5late">⏰ 時間到</div>' : '') + '<div class="x5ws big gls" id="gls">' + (pi < 0 && p != null ? wcell(p, 'c1 no', '✖ 你選的', dif(p, ok)) : '') + f(1) + '</div></div>', sl: sl, zhs: q.zh, rep: 1, no3: 1, nokw: 1, dmr: dm(function (box, al, dn) { var o = pi < 0 && p != null ? 1 : 0, L = W.map(function (w, i) { return ['.x5wc', gv(w), i + o]; }), a = p != null && ssl(p[dif(p, ok)]), b = D >= 0 && ssl(ok[D]), me = o ? 0 : pi, Y = n + o; if (p != null) { L.push(['.x5wc', gv(p), me]); if (a) L.push(['.x5wc.no u', a]); } L.push(['.x5wc', gv(ok), Y]); if (b) L.push(['.x5wc.yes u', b]); L.push(['.x5wc', gv(ok), Y]); act(box, al, dn, L); }) }; } }; }
  function fbN(q, p) { return fb3(q, p, q.w, q.n); }
  function fbT(q, p) { var W = X.q === q && X.wo ? X.wo.map(function (i) { return q.w[i]; }) : q.w; return fb3(q, p, W, W.indexOf(q.t)); }
  function fbL(q, p) { var ok = q.o[0], W = q.w, sl = W.map(gv), S0 = ssl(ok), ws = W.map(function (w) { return wcell(w, 'c1'); }).join('');
    var b1 = '<div class="x5fx"><div class="x5ab">' + (p == null ? '<div class="x5no"><em>⏰ 時間到</em></div>' : '<div class="x5no"><em>✖ 你選的</em><b>' + esc(p) + '</b></div>') + '<div class="x5yes"><em>✔ 正確答案</em><b>' + esc(ok) + '</b></div></div><div class="x5ws gls" id="gls">' + ws + '</div></div>';
    return { body: '<div class="x5fx ok"><div class="x5yes"><b>' + esc(ok) + '</b></div><div class="x5ws gls" id="gls">' + ws + '</div></div>', say: W[0], sl: sl, show: W.join('　') + ' ➜ ' + ok, you: '', nz: 1, rep: 1, no3: 1, nokw: 1, efb: function () { return { body: b1, sl: sl, zhs: q.zh, rep: 1, no3: 1, nokw: 1, dmr: dm(function (box, al, dn) { var L = []; W.forEach(function (w, i) { L.push(['.x5wc', gv(w), i]); }); if (S0) L.push(['.x5yes,.x5wc u', S0]); if (p != null && ssl(p)) L.push(['.x5no', ssl(p)]); if (S0) L.push(['.x5yes,.x5wc u', S0]); W.forEach(function (w, i) { L.push(['.x5wc', gv(w), i]); }); act(box, al, dn, L); }) }; } }; }
  OF.ne = FB.ne; FB.ne = function (q, p) { return q.x25 && q.w ? fbL(q, p) : OF.ne(q, p); };
  OF.ng = FB.ng; FB.ng = function (q, p) { return q.x25 && q.ln ? OF.ne(q, p) : OF.ng(q, p); };
  /* 四年級謎語：線索一句一句（關鍵的字框起來）➜ 問句 ➜ 答案 */
  OF.nh = FB.nh; FB.nh = function (q, p) { if (!q.x25 || !q.ln) return OF.nh(q, p); var d = document.createElement('div'), H = q.hw || []; d.innerHTML = q.ln.map(function (s) { return gloss(s); }).join('').replace(/ id="gls"/g, '').replace('class="gls"', 'class="gls" id="gls"'); [].forEach.call(d.querySelectorAll('.gw b'), function (b) { if (H.some(function (h) { return b.textContent.replace(/[.,?!]/g, '').replace(/’/g, "'").toLowerCase().split(' ').indexOf(h.toLowerCase()) >= 0; })) b.classList.add('kwok'); });
    return { you: p ? n2YouX(p) : '', nokw: 1, body: '<div class="x5rf"><div class="n2ev">🔎 線索</div>' + d.innerHTML + '<div class="x5ra">' + gloss(q.q).replace(/ id="gls"/g, '') + '<span class="ar">➜</span><span class="gw x5ry"><b class="kwok">' + esc(q.o[0]) + '</b><i>' + esc(zhW(q.o[0])) + '</i></span></div></div>', say: q.en, sl: q.say, show: q.en + ' ' + q.q + ' ➜ ' + q.o[0], rep: 1 }; };
  function n2YouX(p) { return '<span class="kwx">' + esc(String(p).replace(/'/g, '’')) + '</span>'; }
  function zhW(w) { return (NB.PH && NB.PH[w]) || (NB.GL && NB.GL[w]) || (NW[w] || [''])[0] || ''; }
  OF.gs = FB.gs; FB.gs = function (q, p) { if (!q.x25) return OF.gs(q, p); if (q.t) return fbT(q, p); var W = q.w, x = q.x1, sl = W.map(gv), pi = p == null ? -1 : W.indexOf(p), f = function (e) { return W.map(function (w, i) { return wcell(w, i === x ? 'c2 yes' : 'c1' + (i === pi ? ' no' : ''), i === x ? (e ? '✔ 正確答案' : '✔ 不一樣') : i === pi && e ? '✖ 你選的' : ''); }).join(''); }, a = W[x === 0 ? 1 : 0][0], b = W[x][0];
    return { body: '<div class="x5fx ok"><div class="x5ws gls" id="gls">' + f(0) + '</div></div>', say: W[x], sl: sl, show: W.join('　') + ' ➜ ' + W[x], you: '', nz: 1, rep: 1, no3: 1, nokw: 1, efb: function () { return { body: '<div class="x5fx">' + (p == null ? '<div class="x5late">⏰ 時間到</div>' : '') + '<div class="x5ws big gls" id="gls">' + f(1) + '</div></div>', sl: sl, zhs: q.zh, rep: 1, no3: 1, nokw: 1, dmr: dm(function (box, al, dn) { var L = W.map(function (w, i) { return ['.x5wc', gv(w), i]; }); if (ssl(a)) L.push(['.x5wc.c1 u', ssl(a)]); if (ssl(b)) L.push(['.x5wc.c2 u', ssl(b)]); act(box, al, dn, L.concat(W.map(function (w, i) { return ['.x5wc', gv(w), i]; }))); }) }; } }; };
  function dm(f) { f.n = 1; return f; }
  /* 答案頁：一句話放得進一行，就不要斷在句子中間（How are ⏎ you?）➜ 從那一句的第一個字換行；I ’m 一起框起來 */
  function sbrk() { var b = $('#fbx'), on = R && R.q && R.q.x25; if (!b || !on) return; [].forEach.call(b.querySelectorAll('.x5br'), function (e) { e.parentNode.removeChild(e); });
    [].forEach.call(b.querySelectorAll('.gls'), function (g) { if (g.closest('.n2r') || g.classList.contains('x5ws')) return; var L = [].filter.call(g.children, function (e) { return e.classList.contains('gw') && e.querySelector('b'); }), S = [], c = [], W = g.clientWidth;
      L.forEach(function (e, i) { var t = e.querySelector('b').textContent.trim(), n = L[i + 1], k = e.querySelector('b.kwok'), m = n && n.classList.contains('ct') && n.querySelector('b.kwok'); c.push(e); if (/[.?!]["”’]?$/.test(t)) { S.push(c); c = []; } if (k && m) { k.classList.add('x5jl'); m.classList.add('x5jr'); } }); if (c.length) S.push(c);
      for (var i = 1; i < S.length; i++) { var a = S[i][0].getBoundingClientRect(), z = S[i][S[i].length - 1].getBoundingClientRect(), w = 0; if (z.top < a.top + 8) continue; S[i].forEach(function (e) { w += e.offsetWidth; }); w += (parseFloat(getComputedStyle(g).columnGap) || 0) * (S[i].length - 1); if (w > W) continue; var r = document.createElement('i'); r.className = 'x5br'; g.insertBefore(r, S[i][0]); } }); }
  if (window.fbFit) { var FF0 = window.fbFit; window.fbFit = function () { var b = $('#fbx'), on = !!(b && R && R.q && R.q.x25), N = ['x5p', 'f1', 'f2', 'f3'], k = 0, ov = function () { return b.scrollHeight > b.clientHeight + 2; }; if (!on) { if (b) b.classList.remove('x5p'); FF0(); return; } N.forEach(function (c) { b.classList.remove(c); }); sbrk(); while (ov() && k < 4) { b.classList.add(N[k++]); sbrk(); } }; }
  OF.nf = FB.nf; FB.nf = function (q, p) { if (!q.x25) return OF.nf(q, p); return { you: p ? '<span class="kwx">' + esc(p) + '</span>' : '', nokw: 1, body: '<div class="gcfb n2fb">' + gcPic(q.k) + '</div>' + n2Ga([q.en], { o: [q.w] }, ''), say: q.en, sl: [q.sl[0]], show: q.en }; };

  /* ══ 每一關開場：關卡名字 ➜ 3D 場景 ➜ 示範（第一次一定看完，第二次以後可以跳過）══ */
  function bar(h) { var b = $('#x5bar'); if (!b) { b = el('div', '', '', $('#game')); b.id = 'x5bar'; } b.innerHTML = h || ''; b.className = h ? 'on' : ''; return b; }
  function cap(i) { var b = $('#x5bar'); if (b) [].forEach.call(b.querySelectorAll('.st'), function (e, k) { e.classList.toggle('on', k === i); e.classList.toggle('hd', k < i); }); }
  function demo(sec, cb) { var D0 = NB.DM && NB.DM[sec], K = KT[NL[sec].id], key = 'x5dm_' + sec, seen = ls(key) === '1', over = 0; if (!D0 || window.__X25NODM) { cb(); return; }
    var q = D0.q, st = $('#stage'), fin = function () { if (over) return; over = 1; X.hk2 = (X.hk2 || 0) + 1; stopSay(); hand(0); ls(key, '1'); bar(''); X.dm = 0; X.lk = 1; X.q = null; if (X.z) X.z.clear(); st.innerHTML = ''; DC.body.classList.remove('x5demo'); cb(); };
    DC.body.classList.add('x5demo'); var b = bar('<span class="tg">▶ 示範</span>' + D0.st.map(function (s) { return '<span class="st">' + s + '</span>'; }).join('') + (seen ? '<button type="button" class="sk">跳過 ▶▶</button>' : '')), sk = b.querySelector('.sk'); if (sk) sk.onclick = fin;
    QID++; X.dm = 1; start(K, q, st); X.dm = 1; var D9 = X.q, go = function (f, ms) { setTimeout(function () { if (!over && X.on && X.q === D9) f(); }, ms * (window.__X25FAST || 1)); };
    var ai = X.cs.indexOf(0), doIt = function () { cap(D0.st.length - 1); tell(''); var ms = (K.pms || 1300) * 1.35; X.dmk = function () { go(fin, 700); }; play(K.path(ai < 0 ? 0 : ai), ms, 1); if (K.g === 'drive') go(function () { X.z.hold(1); }, ms * .5); }, think = function () { cap(1); if (D0.th) tell(D0.th, 't'); X.S.classList.add('think'); if (D0.hi != null) { var e = X.S.querySelectorAll(D0.hq || '.n2w'); [].concat(D0.hi).forEach(function (k) { if (e[k]) e[k].classList.add('x5hl'); }); } go(doIt, D0.tm || 2300); };
    if (K === KD) { var n = -1; X.dmk2 = function (m) { if (m < 0) { go(function () { X.S.classList.add('done'); X.z.hit(0, function () { go(fin, 300); }); }, 500); return; } go(one, 350); }; var one = function () { n = KD.nx(); cap(0); KD.say(1, function () { unlock(); cap(n ? 2 : 1); go(function () { cap(2); play(KD.path(X.cs.indexOf(n)), 1100, 1); }, n ? 250 : 900); }); }; go(one, 500); return; }
    cap(0); if (ear(K, q)) go(function () { K.say(1, function () { unlock(); go(think, 200); }); }, 500); else { if (D0.say) go(function () { sayList(D0.say, function () { if (!over && X.q === D9) go(think, 200); }); }, 500); else go(think, 1500); } }

  var goS0 = goSplash, rva0 = rvaGo;
  goSplash = function (done) { if (!X.on) { goS0(done); return; } var my = R, lv = R.lv, sec = R.qs[R.k].sec, t0 = Date.now(), K = KT[G.id]; X.got = X.sn = 0; $('#stage').innerHTML = ''; X.S = null; X.q = null;
    var o = $('#go'); o.className = 'x5go on'; o.innerHTML = '<div class="x5gw"><div class="x5lv">' + LVS.map(function (x, i) { return '<i class="' + (i < lv ? 'ok' : i === lv ? 'on' : '') + '">' + x.ic + '</i>'; }).join('') + '</div><div class="x5gi">' + G.ic + '</div><div class="x5gn">' + esc(G.nm) + '</div><div class="x5gh">' + esc(G.how) + '</div><div class="x5ld"><i></i></div></div>';
    scene(K.g, function () { if (R !== my || $('#game').hidden) return; setTimeout(function () { if (R !== my || $('#game').hidden) return; o.classList.add('bye'); setTimeout(function () { o.className = ''; o.innerHTML = ''; }, 330); demo(sec, done); }, Math.max(60, (window.__NOGO ? 80 : 1700) - (Date.now() - t0))); }); };
  rvaGo = function (id, done) { if (X.on) { done(); return; } rva0(id, done); };
  /* 選主角：只有第一次（記在這台平板、這個號碼）*/
  function who(cb) { var id = (typeof SCID !== 'undefined' && SCID) || '', k = 'vsme:' + id; X.who = ls(k) || ''; if (X.who || window.__X25WHO) { X.who = X.who || window.__X25WHO; cb(); return; } var o = $('#go'); o.className = 'x5go on'; o.innerHTML = '<div class="x5gw"><div class="x5pk">選你的主角</div><div class="x5hs"><button type="button" data-x5h="b24"><img src="../world1/h/b24p.webp" alt=""></button><button type="button" data-x5h="b25"><img src="../world1/h/b25p.webp" alt=""></button></div></div>';
    [].forEach.call(o.querySelectorAll('button'), function (b) { b.onclick = function () { if (X.who) return; X.who = b.getAttribute('data-x5h'); ls(k, X.who); b.classList.add('ok'); setTimeout(function () { o.className = ''; cb(); }, 420); }; }); }

  /* 答對頁、答錯頁蓋住的時候，3D 先停（平板不會熱，聲音順）*/
  function watch() { if (X.mo) return; X.mo = 1; setInterval(function () { if (!X.on || !X.z) return; var a = $('#fb'), b = $('#okv'), c = (a && a.classList.contains('on') && !a.classList.contains('shw')) || (b && b.classList.contains('on')); if (c !== X.zz) { X.zz = c; X.z.sleep(c ? 1 : 0); } }, 120); }
  addEventListener('resize', function () { if (X.on && X.S) setTimeout(lay, 180); });

  window.F2SH = {
    start: function () { X.on = 1; DC.body.classList.add('x25on'); if (!X.host) { X.host = el('div', '', ''); X.host.id = 'x5h'; $('#game').insertBefore(X.host, $('#game').firstChild); } VSLOCK.on(); watch(); tmr(); need(function () { }); },
    stop: function () { X.on = 0; tmr(); X.n++; X.hk2 = (X.hk2 || 0) + 1; clearInterval(X.ii); clearInterval(X.hi); kill(); if (X.host) X.host.innerHTML = ''; bar(''); X.S = X.q = X.K = null; DC.body.classList.remove('x25on', 'x5demo', 'x5flat'); var o = $('#go'); if (o) { o.className = ''; } VSLOCK.off(); },
    on: function () { return !!X.on; }, calm: function () { if (X.z) X.z.sleep(0); }, sec: function () { }, mode: function () { return 5; }, tap: function () { }, st: X, stat: {}, who: who,
    hit: function () { X.got++; X.sn++; if (X.z) X.z.hit(Math.max(0, X.pi)); },
    no: function () { X.sn++; if (X.z) X.z.no(X.pi); },
    /* 一關做完 ➜ 必殺技＋幾顆星（答對幾題，不是比別人）*/
    fin: function (L, tk, cb) { var st = $('#stage'), my = R, a = 0, n = 0, d = 0, end = function () { if (d) return; d = 1; if (R === my) { st.innerHTML = ''; cb(); } }; R.qs.forEach(function (q, k) { if (R.lvOf[k] === R.lv) { n++; if (R.res[k] === 1) a++; } }); X.S = X.q = null; X.zz = false; if (X.z) { X.z.sleep(0); } st.innerHTML = '<div class="x5fin"><b>' + (a === n ? 'PERFECT!' : a ? 'GREAT!' : 'KEEP GOING!') + '</b><span>' + new Array(a + 1).join('<i>★</i>') + new Array(n - a + 1).join('<i class="o">★</i>') + '</span></div>'; if (X.z) X.z.fin(function () { setTimeout(end, 250); }); setTimeout(end, 5200); }
  };
  window.X25 = { X: X, KT: KT, lay: lay, pick: pick, play: play, need: need };
  /* 開始以前先選主角 */
  var nG0 = nGo; nGo = function (msg) { if (!(SHM === 5) || XQUIET) { nG0(msg); return; } $('#lobby').hidden = true; $('#endv').hidden = true; $('#game').hidden = false; DC.body.classList.add('ing', 'x25on'); who(function () { nG0(msg); }); };
})();
