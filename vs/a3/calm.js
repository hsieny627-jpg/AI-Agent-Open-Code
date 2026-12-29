/* vs/a3/calm.js — 🔒「好好作答」的版面（2026-12-27 老師訊息 121、122：「眼花撩亂，畫面跳來跳去……我已經點了正確單字，還是沒有反應，非常氣餒」）
   上面 ＝ 對戰畫面（3D），下面 ＝ 作答區。玩法檔寫了 calm: {…} 就會用這一種。
   🔒 點一下就算：不用畫勾、不用按住、不用拖；點對 ➜ 那一刻就變金色、飛進格子；點錯 ➜ 變紅，告訴學生先找哪一個。
   🔒 作答區是不透明的，字牌排得整整齊齊、完全不動；3D 的東西永遠不會跑進作答區。
   🔒 鏡頭不動、不震、不閃、沒有慢動作；排好一整句才演一次大招；一次只演一個大招（另一邊的排隊）。
   🔒 被打倒（K.O.）也可以繼續作答。
   玩法檔要給：calm: { s3 第三句說明, busy(g) 還在演嗎, full(g, s) 開始演大招, word(g, s, 第幾個字, 一共幾個)｜可以不給 } */
(function (A3) {
  'use strict';
  var G = A3.P, el = A3.U.el, meas = A3.U.meas, O = {}, CS = 0;
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  ['size', 'words', 'lay', 'tiles', 'dn', 'mv', 'up', 'botTick', 'cap', 'skPos', 'no', 'slow', 'sim', 'vsTick', 'cutin', 'finish', 'clear', 'clearLeft', 'flyW', 'hp', 'slots', 'val'].forEach(function (n) { O[n] = G[n]; });

  function css() { if (CS) return; CS = 1; var s = document.createElement('style'); s.textContent = [
    '.a3bd{position:absolute;left:0;top:var(--sh);bottom:0;width:50%;background:linear-gradient(#171c52,#0d1036);border-top:6px solid var(--c)}.a3bd.r{left:50%;border-left:4px solid #05040f}.a3bd.l{border-right:4px solid #05040f}',
    /* 格子放在作答區最上面 */
    '.a3.cl .a3s{top:calc(var(--sh) + 14px)}.a3.cl .a3s .in{padding:0;background:none;border-color:transparent;border-width:0;box-shadow:none}.a3.cl .a3s .in.full{background:none;box-shadow:none}.a3.cl .a3s .tk.nx b{animation:none;border-color:#fff;background:rgba(255,255,255,.26)}.a3.cl .a3s .tk.pp b{animation:none}',
    /* 字牌：白底深色字，像按鍵 */
    '.a3q{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:.3em;background:#fff;color:#15103a;font-weight:700;line-height:1;white-space:pre;box-shadow:0 .13em 0 var(--c);padding-bottom:.06em}.a3q u{text-decoration:none;color:#c81230}.a3q.p{font-size:1.2em}',
    '.a3q.hot{background:#fff3b0;box-shadow:0 .13em 0 var(--c),0 0 0 .1em #FFE13A}.a3q.no{background:#ffc4ca;color:#8f0f22;box-shadow:0 .13em 0 #ff4d61}.a3q.ok{background:#FFE13A;box-shadow:none;opacity:0;transition:opacity .22s}',
    /* 點錯的時候說一句 */
    '.a3hn{position:absolute;left:0;width:50%;text-align:center;font-size:var(--hz);line-height:1.3;white-space:nowrap;color:#ffd0d5}.a3hn.r{left:50%}.a3hn b{color:#fff;background:#d3263c;border-radius:.3em;padding:0 .35em}',
    /* 排好一句：整句中文 */
    '.a3dn{position:absolute;left:0;width:50%;display:flex;align-items:center;justify-content:center;text-align:center;color:#FFE13A;font-size:var(--le);line-height:1.3;padding:0 12px}.a3dn.r{left:50%}.a3dn i{font-style:normal;color:#5dff9b;margin-right:.35em}',
    '.a3.cl .a3h .nm{font-size:calc(var(--h1)*.36)}.a3.cl .a3h .ko{font-size:calc(var(--h1)*.36);visibility:hidden}.a3.cl .a3h .ko.on{visibility:visible}',
    '.a3.cl .a3w{text-shadow:none;color:#15103a;background:#FFE13A;border-radius:.3em;padding:0 .25em}',
    '.a3.cl .a3e{top:var(--sh);bottom:0;padding-top:14px;justify-content:center;background:#0d1036}.a3.cl .a3e .rk{animation:none;text-shadow:none;font-size:min(calc(var(--h1)*1.15),calc(var(--hwx)/7.2))}.a3.cl .a3e .li{box-shadow:none}',
    /* 一個人（一人一台平板）：作答區整個寬度都是他的 */
    '.a3.cl.so .a3bd.l{width:100%;border-right:0}.a3.cl.so .a3bd.r,.a3.cl.so .a3hn.r,.a3.cl.so .a3dn.r{display:none}.a3.cl.so .a3hn,.a3.cl.so .a3dn{width:100%}.a3.cl.so .a3h.l{align-items:flex-start;padding-top:6px;box-sizing:content-box}.a3.cl.so .a3h.l .nm{justify-content:flex-start;min-height:1.15em}.a3.cl.so .a3h.l .nm span:first-child{display:none}.a3.cl.so .a3h.l .ko{display:inline;font-size:calc(var(--h1)*.42);color:#7dffb0}.a3.cl.so .a3e{padding-top:14px;background:#0d1036}.a3.cl.so .a3e .rk{text-shadow:none}.a3.cl.so .a3e .li2{max-width:1500px;display:grid;grid-template-columns:1fr 1fr;column-gap:44px}.a3.cl.so .a3e .li2 p{min-width:0}',
    '.a3.cl .a3k{height:calc(var(--sh) - var(--h1));top:var(--h1);display:flex;align-items:center;justify-content:center;font-size:calc(var(--h1)*1.5);animation:a3kc 1.2s linear forwards}@keyframes a3kc{0%{opacity:0}10%{opacity:1}80%{opacity:1}100%{opacity:0}}'
  ].join(''); document.head.appendChild(s); }

  /* ===== 大小：對戰畫面、作答區 ===== */
  G.fitC = function () { css(); var g = this, b = g.R.getBoundingClientRect(); g.cFW = Math.max(320, Math.round(b.width)); g.cFH = Math.max(300, Math.round(b.height)); g.cPo = g.cFH > g.cFW ? 1 : 0; g.cSm = !g.cPo && g.cFH <= 640 ? 1 : 0; /* 老師的電腦（畫面放大 175%，很矮）：對戰畫面小一點，字才放得大 */ g.cSH = Math.round(g.cFH * (g.cPo ? .42 : g.cSm ? .35 : .47)); g.gl.style.height = g.cSH + 'px'; g.R.classList.add('cl'); if (!g.cB) { g.cB = el('a3y'); g.R.insertBefore(g.cB, g.yT); g.cBd = [el('a3bd l', g.cB), el('a3bd r', g.cB)]; g.cHn = [el('a3hn', g.cB), el('a3hn r', g.cB)]; g.cDn = [el('a3dn', g.cB), el('a3dn r', g.cB)]; g.cQ = []; } };
  G.size = function () { if (!this.calm) return O.size.call(this); var g = this, st = g.R.style, v = function (n, x) { st.setProperty(n, x + 'px'); }; g.W = g.e.W; g.H = g.e.H; g.mx = g.W / 2; g.hw = g.solo ? g.W : g.W / 2; g.por = false; var hw = g.solo ? Math.max(g.W / 2, Math.min(g.W * .74, g.cFH)) : g.hw; /* 一個人：字大一點，但是不要大到放不下 */ g.u = Math.min(hw, g.cFH * .8) / 100; g.h1 = clamp(g.cFH * .072, 48, 80);
    g.fs = clamp(Math.min(hw * (g.cPo ? .118 : .098), g.cFH * .07), 32, 84); g.sf = clamp(Math.min(hw * (g.cPo ? .094 : .08), g.cFH * .057), 29, 66); g.zf = clamp(g.sf * .68, 23, 42); if (g.cSm) { g.h1 = 44; g.fs = clamp(Math.min(hw * .08, g.cFH * .088), 26, 60); g.sf = clamp(Math.min(hw * .06, g.cFH * .062), 22, 44); g.zf = clamp(g.sf * .72, 18, 32); } g.R.classList.toggle('po', !!g.cPo);
    v('--h1', g.h1); v('--sh', g.cSH); v('--hwx', g.hw); v('--mf', clamp(Math.min(g.W * .034, g.cFH * .048), 26, 56)); v('--hz', g.cTp()); v('--eb', 14); v('--le', clamp(Math.min(hw * .078, g.cFH * .056), 27, 54)); v('--lz', clamp(Math.min(hw * .05, g.cFH * .036), 22, 36)); v('--ct', g.cSH); v('--ch', 0); g.s.forEach(function (s) { g.slots(s); }); g.areaC(); };
  G.cTp = function () { return this.cSm ? 20 : clamp(this.zf * 1.1, 26, 42); };
  G.areaC = function () { var g = this; g.y1 = g.cFH - (g.cSm ? 10 : 16); g.s.forEach(function (s) { g.areaS(s); }); g.y0 = g.s[0].cy0; var c = g.e.C; /* 記住鏡頭現在的位置：作答的時候一直停在這裡，大招也不可以移動它 */ if (c && c.p) g.cHo = [c.p.clone(), c.l.clone(), c.fov]; };
  G.areaS = function (s) { var g = this, i = s.sl && s.sl.firstChild, a = g.cSH + 14 + (i ? i.offsetHeight : 0) + (g.cSm ? 3 : 8), h = g.cTp() * 1.35, e = g.cDn[s.k]; g.cHn[s.k].style.top = a + 'px'; s.cy0 = a + h + 4; e.style.top = s.cy0 + 'px'; e.style.height = (g.y1 - s.cy0) + 'px'; };
  /* 格子：先縮小一點點；英文不到 27 像素還放不下 ➜ 排成兩行（字太小看不清楚）*/
  G.slots = function (s) { var g = this; if (!g.calm) return O.slots.call(g, s); O.slots.call(g, s); var n = s.sl.firstChild, f = g.sf, z = g.zf, set = function () { n.style.setProperty('--sf', f + 'px'); n.style.setProperty('--zf', z + 'px'); }, W = g.hw - 22; n.style.flexWrap = 'nowrap'; n.style.maxWidth = ''; set(); while (n.offsetWidth > W && f > (g.cSm ? 20 : 27)) { f *= .95; z = Math.max(g.cSm ? 16 : 20, z * .96); set(); } if (n.offsetWidth > W) { f = Math.max(g.cSm ? 20 : 27, g.sf * .86); z = Math.max(g.cSm ? 16 : 21, g.zf * .88); n.style.flexWrap = 'wrap'; n.style.justifyContent = 'center'; n.style.maxWidth = W + 'px'; set(); while (n.offsetHeight > f * 1.32 * 2.2 + z * 1.25 * 2.2 && f > 20) { f *= .95; z = Math.max(18, z * .96); set(); }
    /* 句子排成兩行 ➜ 作答區會變矮：格子再縮一點，下面的字牌才夠大（2026-12-29：1024×690 的 iPad，神龍的字只剩 10 像素）*/ if (g.mode.me && !g.cSm) while (g.cFH - 16 - (g.cSH + 26 + n.offsetHeight + g.cTp() * 1.35) < Math.max(178, g.cFH * .25) && f > 23) { f *= .95; z = Math.max(18, z * .96); set(); } } if (g.y1) g.areaS(s); };

  /* ===== 字牌 ===== */
  G.tip = function (s, h) { this.cHn[s.k].innerHTML = h || ''; };
  G.words = function (s) { var g = this; if (!g.calm) return O.words.call(g, s); g.clear(s); g.slots(s); s.idle = 0; s.bad = 0; g.tip(s); g.cDn[s.k].innerHTML = ''; g.pack(s, 1).forEach(function (o) { var p = /^[.?!,]$/.test(o.t), d = el('a3q en' + (s.k ? ' r' : ''), g.yT, '<span' + (p ? ' style="font-size:1.35em"' : '') + '>' + o.t.replace('’', '<u>’</u>') + '</span>'); s.tiles.push({ s: s, t: o.t, i: o.i, el: d, y: d, p: p, w: 0, h: 0, pd: 0, x: 0, yy: 0, k: 1, t0: g.t }); }); g.lay(s); if (g.mode.calm.word) g.mode.calm.word(g, s, 0, g.sen(s).n); };
  G.clear = function (s) { O.clear.call(this, s); if (this.calm) { var L = this.yT.querySelectorAll(s.k ? '.a3q.r' : '.a3q:not(.r)'); [].forEach.call(L, function (e) { e.parentNode.removeChild(e); }); } };
  /* 一排一排、置中、不重疊；字太多就縮小一點 */
  G.lay = function (s) { var g = this; if (!g.calm) return O.lay.call(g, s); var L = s.tiles.filter(function (q) { return !q.dead; }), W = g.solo ? Math.min(g.W - 30, g.cFH * 1.3) : g.hw - 30, Ha = g.y1 - s.cy0, f = g.fs, R = [], i, n, lim, sum, gp, rg, h; if (!L.length) return;
    var fill = function (w) { var r = [[]], x = 0; L.forEach(function (q) { if (x && x + q.w > w) { r.push([]); x = 0; } r[r.length - 1].push(q); x += q.w + gp; }); return r; };
    for (i = 0; i < 22; i++) { gp = f * .36 * (g.aG || 1); rg = f * .34 * (g.aR || g.aG || 1); h = f * 1.62; sum = 0; var mw = 0; L.forEach(function (q) { q.w = Math.max(meas(q.t, q.p ? f * 1.35 : f) + f * .95, f * 1.7); mw = Math.max(mw, q.w); sum += q.w + gp; }); R = fill(W); n = R.length; if (n * h + (n - 1) * rg <= Ha && mw <= W) break; f *= .95; }
    for (lim = Math.max(sum / n * .8, 60); lim < W; lim += 6) { var r2 = fill(lim); if (r2.length <= n) { R = r2; break; } }
    var y = s.cy0 + (Ha - (n * h + (n - 1) * rg)) / 2 + h / 2, x0 = s.k ? g.hw : 0; R.forEach(function (r) { var tw = r.reduce(function (a, q) { return a + q.w; }, 0) + gp * (r.length - 1), x = x0 + (g.hw - tw) / 2; r.forEach(function (q) { q.h = h; q.x = q.hx = x + q.w / 2; q.yy = q.hy = y; var t = q.el.style; t.left = x.toFixed(1) + 'px'; t.top = (y - h / 2).toFixed(1) + 'px'; t.width = q.w.toFixed(1) + 'px'; t.height = h.toFixed(1) + 'px'; t.fontSize = f.toFixed(1) + 'px'; x += q.w + gp; }); y += h + rg; }); };
  /* 想了很久、或同一個字點錯兩次 ➜ 正確的那一張框起來（不閃、不動）*/
  G.tiles = function (dt) { var g = this; if (!g.calm) return O.tiles.call(g, dt); g.s.forEach(function (s) { var n = !s.bot && (s.idle > 7 || s.bad > 1) ? g.need(s) : null, dn = 0; s.tiles.forEach(function (q) { var h = !!(n && !dn && !q.dead && q.t === n.t); if (h) dn = 1; if (h !== !!q.hot) { q.hot = h; q.el.classList.toggle('hot', h); } }); }); };

  /* ===== 點一下就算 ===== */
  G.dn = function (s, x, y) { var g = this; if (!g.calm) return O.dn.call(g, s, x, y); if (g.phase !== 'play' && g.phase !== 'tut') return; var q = null, bd = 1e9; s.tiles.forEach(function (z) { if (z.dead) return; var a = Math.max(0, Math.abs(x - z.x) - z.w / 2), b = Math.max(0, Math.abs(y - z.yy) - z.h / 2), d = Math.sqrt(a * a + b * b); if (d < bd) { bd = d; q = z; } }); if (q && bd <= 12) g.pickC(s, q); };
  G.mv = function (s, x, y) { if (!this.calm) O.mv.call(this, s, x, y); };
  G.up = function (s) { if (!this.calm) O.up.call(this, s); };
  G.pickC = function (s, q) { var g = this, n = g.need(s), r; if (!n) return; s.idle = 0; if (q.t !== n.t) { s.miss = (s.miss || 0) + 1; s.bad = (s.bad || 0) + 1; g.no(q); g.tip(s, '先找 <b>' + (n.g || n.t) + '</b>'); return; }
    s.bad = 0; g.tip(s); q.hot = 0; q.el.classList.remove('hot', 'no'); q.el.classList.add('ok'); var e = q.el; setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 260); r = g.take(s, q, q.x, q.yy); if (r && g.mode.calm.word) g.mode.calm.word(g, s, s.wi, g.sen(s).n); if (r === 2) { s.fullT = g.t; g.cQ.push(s); } };
  G.no = function (q) { if (!this.calm) return O.no.call(this, q); q.el.classList.add('no'); clearTimeout(q.nt); q.nt = setTimeout(function () { q.el.classList.remove('no'); }, 650); };
  /* 排好一句：上面的格子全部亮著，下面寫整句中文 */
  G.cutin = function (s, S) { if (!this.calm) return O.cutin.call(this, s, S); this.hp(s); if (s.wi >= S.n) this.cDn[s.k].innerHTML = '<span><i>✔</i>' + S.z + '</span>'; };
  /* 剩下的牌馬上收掉（不然會跟中文疊在一起）*/
  G.clearLeft = function (s) { if (!this.calm) return O.clearLeft.call(this, s); s.tiles.forEach(function (q) { q.dead = 1; if (q.el.parentNode) q.el.parentNode.removeChild(q.el); }); s.tiles = []; };
  /* 點對的字：原來的大小，直接滑進格子（不放大，不蓋到旁邊的字）*/
  G.flyW = function (s, i, x, y) { var g = this; if (!g.calm) return O.flyW.call(g, s, i, x, y); var b = el('a3w', g.yF), p = g.slotXY(s, i), t = g.sen(s).T[i].t, n = g.fs, z = s.tk[i], w = meas(t, n) + n * .5, h = n * 1.3, k = p[2] / 1.32 / n; b.textContent = t; b.style.fontSize = n + 'px'; b.style.transform = 'translate3d(' + (x - w / 2) + 'px,' + (y - h / 2) + 'px,0)'; s.tk.forEach(function (q, j) { q.classList.toggle('nx', j === s.wi); }); b.offsetWidth; b.style.transition = 'transform .24s ease-out'; b.style.transform = 'translate3d(' + (p[0] - w / 2) + 'px,' + (p[1] - h / 2) + 'px,0) scale(' + k + ')'; setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); z.classList.add('on'); }, 240); };
  /* 名字旁邊：排好幾句（比 K.O. 幾次更看得懂）*/
  G.hp = function (s) { O.hp.call(this, s); if (!this.calm || !s.hd) return; var k = s.hd.querySelector('.ko'); k.textContent = s.done ? '排好 ' + s.done + ' 句' : ''; k.classList.toggle('on', s.done > 0); };
  G.slow = function (t, k) { if (!this.calm) O.slow.call(this, t, k); };
  /* 換地方：對戰畫面慢慢變暗 ➜ 換場景 ➜ 慢慢亮起來（不閃、鏡頭不衝）；fn 裡面換場景、設好鏡頭 */
  G.fadeC = function (fn) { var g = this, d = g.cFd; if (!d) { d = g.cFd = el('a3fd', g.cB); d.style.cssText = 'position:absolute;left:0;right:0;top:0;background:#070614;opacity:0;pointer-events:none;transition:opacity .28s linear'; } d.style.height = g.cSH + 'px'; d.style.opacity = 1; g.after(.32, function () { fn(); g.holdC(); d.style.opacity = 0; }); };
  /* 記住鏡頭現在看的地方 ＝ 作答的時候一直停在這裡 */
  G.holdC = function () { var c = this.e.C; if (c && c.p) { this.cHo = [c.p.clone(), c.l.clone(), c.fov]; c.init = 0; } };

  /* ===== 時間：不震、不閃；大招一個一個演 ===== */
  G.sim = function (dt) { var g = this; O.sim.call(g, dt); if (!g.calm) return; var e = g.e, h = g.cHo, on = g.phase === 'play' || g.phase === 'tut'; if (g.cQ.length && on && !g.mode.calm.busy(g)) g.mode.calm.full(g, g.cQ.shift()); /* 大招可能會動鏡頭 ➜ 最後才把鏡頭放回去 */ e.CV.forEach(function (c) { if (c) c.sh = 0; }); e.pp.fl = 0; e.pp.ca = 0; if (h && !(g.mode.views > 1) && !g.mode.one && on) { e.C.p.copy(h[0]); e.C.l.copy(h[1]); e.C.fov = h[2]; e.C.sp = 1; e.C.ro = 0; } };
  /* 🔒 誰贏 ＝ 排好比較多句的人（一樣多 ➜ 看下一句放了幾個字 ➜ 再看血量或公尺）*/
  G.val = function (s) { var g = this; if (!g.calm) return O.val.call(g, s); /* 賽車（自己的操作）：跑得比較遠的人贏。每放對一個字就往前衝，所以還是看放對幾個字 */ if (g.opt.act && g.mode.far) return s.dist || 0; return s.done * 1000 + s.wi * 10 + Math.min(9, g.mode.val ? g.mode.val(g, s) / 1000 : s.hp * .05); };
  G.finish = function () { var g = this; if (g.calm && g.phase !== 'end') { /* 還在排隊的大招 ＝ 直接算，不可以白白排好一句 */ g.cQ.forEach(function (s) { if (g.solo) return; var t = g.s[1 - s.k]; g.hit(t, 26, [0, 0], { num: '' }); }); g.cQ = []; g.cHn.concat(g.cDn).forEach(function (x) { x.innerHTML = ''; }); } O.finish.call(g); };
  G.endC = function () { var g = this; [].forEach.call(g.R.querySelectorAll('.a3e'), function (x) { var l = x.querySelector('.li'), k = x.querySelector('.rk'), f = parseFloat(getComputedStyle(k).fontSize), i = 0, pb = parseFloat(getComputedStyle(x).paddingBottom) || 0, over = function () { var b = x.getBoundingClientRect(), e = x.lastElementChild.getBoundingClientRect(); return k.getBoundingClientRect().top < b.top + 8 || e.bottom > b.bottom - pb + 1; };
    if (l && g.solo && !g.cPo && l.children.length > 3) { l.classList.add('li2'); [].forEach.call(l.children, function (p) { var f = 1, i; for (i = 0; i < 14 && p.scrollWidth > p.clientWidth + 1; i++) { f *= .94; p.style.fontSize = f + 'em'; p.firstChild.style.fontSize = 'calc(var(--le)*' + f + ')'; } }); }
    /* 放不下 ➜ 大字先縮小一點，再不夠就只留最近排好的句子 */ while (over() && i++ < 6) { f *= .93; k.style.fontSize = f + 'px'; } while (l && l.children.length > 1 && over()) l.removeChild(l.children[0]); }); };
  G.vsTick = function (dt) { O.vsTick.call(this, dt); if (this.calm) this.yT.style.opacity = this.phase === 'play' ? 1 : 0; };

  /* ===== 說明、示範 ===== */
  G.cap = function (n, h) { var g = this; if (!g.calm) return O.cap.call(g, n, h); if (g.cp) g.cp.parentNode.removeChild(g.cp); g.cp = null; if (!h) return; g.cp = el('a3m', g.yM, '<div class="cp" style="animation:none">' + (n ? '<i>' + n + '</i>' : '') + '<span>' + h + '</span></div>'); g.cy = g.h1 + (g.cSH - g.h1) * .12; g.cp.style.top = Math.round(g.cy) + 'px'; };
  G.skPos = function () { var g = this, b = g.skB; if (!g.calm) return O.skPos.call(g); if (!b) return; b.style.left = Math.round(g.mx - (b.offsetWidth || 200) / 2) + 'px'; b.style.top = Math.round(g.cSH - (b.offsetHeight || 64) - 12) + 'px'; };
  G.botTick = function (s, dt) { var g = this; if (!g.calm) return O.botTick.call(g, s, dt); if (s.F.on || s.hold) return; var n = g.need(s), q, x, y; if (!n) return; s.bt = (s.bt === undefined ? 1 : s.bt) - dt * (s.tut ? 1 : .6 + s.bot * .8); if (s.bt > 0) return; s.bt = s.tut ? .35 : rnd(.6, 1.4); q = s.tiles.filter(function (z) { return !z.dead && z.t === n.t; })[0]; if (!q) return; x = q.x + q.w * .1; y = q.yy + q.h * .12; g.finger(s, [[x + 40, y + 60, 0], [x, y, 0], [x, y, 1], [x, y, 0]], s.tut ? .9 : .4); };
  A3.CALM = 1;
})(A3);
