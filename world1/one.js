/* world1/one.js — 一人一台：World One 的一種玩法，自己變成一個遊戲（老師 2026-12-24 訊息 6「一人平板模式至少 20 種」、訊息 56、58、62～66）
   W.one(g, 'race') ➜ 封面（後面就是真的遊戲在跑）➜ 怎麼玩（第一次一定看）➜ ROUND 1‧2‧3（每一關換地方、換交通工具，各 2 句）
   ➜ BOSS! 斷橋前面的大怪獸：第一句 ➜ 連砍三刀、牠把橋打碎；第二句 ➜ ⚡ 滿了先點英文名字再放大招 ➜ YOU WIN! ➜ 錯題分析
   三關裡點錯 ➜ 神祕地宮 ➜ 排對 ➜ 回到同一種玩法接著做。打大怪獸點錯 ➜ 牠反擊、扣 1 格血、留在原地；血扣完才去地宮。
   沒有倒數、沒有「遊戲結束」。🔒 一定要最後載入（在 treasure.js 後面）；規格 world1/CLAUDE.md「一個玩法自己一個遊戲」。 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, V = U.V, el = W.el, SV = W.SV, P = W.Game.prototype, B = W.B, N = W.RN, M = W.SKYM, RD = W.RD, H = W.SKYH, X1 = H.X1, Y1 = H.Y1, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, NO = function () { };
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem('w1_' + k) || ''; if (v === null) localStorage.removeItem('w1_' + k); else localStorage.setItem('w1_' + k, v); } catch (e) { return ''; } return v; };
  /* 不發音的字母（灰色）：唸字母名字的母音後面那個 e、a */
  [['race', '...x'], ['maze', '...x'], ['chase', '....x'], ['dive', '...x'], ['shadow', '.....x'], ['high', '..xx'], ['light', '..xx.'], ['ride', '...x'], ['one', '..x']].forEach(function (a) { window.W1GY = window.W1GY || {}; if (!window.W1GY[a[0]]) window.W1GY[a[0]] = a[1]; });
  Object.assign(N.VO, { 'ROUND 1': ['round1', '第 一 關', 1.0], 'ROUND 2': ['round2', '第 二 關', 1.0], 'ROUND 3': ['round3', '第 三 關', 1.1], 'BOSS!': ['boss', '大 魔王！', .8] });

  /* ===== 14 種 ===== n 英文名字、z 中文、c 字的顏色、w 要做什麼、h 手指怎麼動、k 示範的手勢、no 最後不要再遇到同一隻怪獸 */
  var ONE = W.ONE = {
    race: { n: 'WOLF RACE', z: '跟機械魔狼賽跑', c: 'ice', w: '比機械魔狼<b>先跑到大門</b>！', h: '<b>點一下</b>，跳！', k: 'hop', no: 'wolf' },
    gear: { n: 'GIANT GEAR', z: '時鐘巨輪滾過來', c: 'gold', w: '巨輪滾過來了，<b>快跑</b>！', h: '<b>點一下</b>，跳！', k: 'hop' },
    herd: { n: 'WILD BULLS', z: '蠻牛狂奔', c: 'fire', w: '跳到<b>蠻牛背上</b>往前衝！', h: '<b>點一下</b>，跳！', k: 'hop', no: 'bull' },
    ball: { n: 'LIGHT BALL', z: '變成光球', c: 'steel', w: '變成光球，<b>撞碎石頭</b>！', h: '手指<b>左右滑</b>，撞碎石頭', k: 'lr' },
    drg: { n: 'DRAGON RIDE', z: '在光龍背上跑', c: 'gold', w: '光龍載你<b>飛上天空</b>！', h: '<b>點一下</b>，跳！', k: 'hop', no: 'dragon' },
    beat: { n: '1-2-3 JUMP!', z: '節拍方塊', c: 'violet', w: '跟著 1、2、3 <b>跳方塊</b>！', h: '跟著 1、2、3，<b>點一下</b>', k: 'beat' },
    maze: { n: 'SKY MAZE', z: '天空迷宮', c: 'ice', w: '迷宮從頭頂看，<b>跑去拿字</b>！', h: '<b>點哪裡</b>，就跑到哪裡', k: 'maze' },
    shadow: { n: 'SHADOW WORLD', z: '影子世界', c: 'violet', w: '光不見了，<b>把光找回來</b>！', h: '<b>點一下</b>，跳！', k: 'hop', no: 'rex' },
    hunt: { n: 'STAR HUNT', z: '聽英文找星星', c: 'gold', w: '5 顆星星<b>躲進窗戶</b>裡了！', h: '5 顆星星<b>躲進窗戶</b>裡了！', k: 'hunt', per: 5, nr: 2 },
    chase: { n: 'DRAGON CHASE', z: '大怪獸追來了', c: 'red', w: '大怪獸追來了，<b>快逃</b>！', h: '<b>按住</b>，帶著主角躲開', k: 'fol', no: 'dragon' },
    fly: { n: 'FLY HIGH!', z: '自由飛翔', c: 'ice', w: '飛上天空，<b>接住星輪</b>！', h: '<b>按住</b>，帶著主角飛', k: 'fol' },
    dive: { n: 'DIVE IN!', z: '飛進畫裡', c: 'violet', w: '穿過光圈，<b>飛進畫裡</b>！', h: '<b>按住</b>，穿過光圈', k: 'cir' },
    star: { n: 'STAR MAP', z: '連成星座', c: 'steel', w: '把字連成<b>星座</b>！', h: '<b>按住</b>，帶著主角飛', k: 'fol' },
    roam: { n: 'RUN AROUND!', z: '四面八方自由跑', c: 'ice', w: '跑遍整個地方，<b>點亮 5 盞燈</b>！', h: '<b>按住拖</b>，就往那裡跑！', k: 'joy' },
    lock: { n: 'LOCK ON!', z: '鎖定連射，打下戰艦', c: 'violet', w: '戰艦來了，<b>鎖定、發射</b>！', h: '<b>滑過去</b>鎖定，<b>放開</b>發射！', k: 'lk', e: 2.6 },
    guard: { n: 'SHIELD UP!', z: '舉盾擋下巨人的拳頭', c: 'gold', w: '巨人打過來了，<b>舉起神盾</b>！', h: '<b>點一下</b>，舉起神盾！', k: 'sh', no: 'titan' },
    eat: { n: 'GOLDEN DRAGON', z: '變成黃金光龍', c: 'fire', w: '變成<b>黃金光龍</b>！', h: '<b>按住</b>，帶著光龍飛', k: 'fol', no: 'dragon' }
  };

  /* ===== 樣子 ===== */
  var CHK = '<svg viewBox="0 0 48 48"><path d="M12 25l9 9 16-19" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var MON = '<svg viewBox="0 0 48 48"><path d="M8 3L16 12H32L40 3L42 19L46 26L38 45H10L2 26L6 19Z" fill="#2a1030" stroke="#ffd06a" stroke-width="3" stroke-linejoin="round"/><path d="M10 21L21 26L19 31L12 28ZM38 21L27 26L29 31L36 28Z" fill="#ff5a3a"/><path d="M14 36L18 33L21 37L24 33L27 37L30 33L34 36" fill="none" stroke="#fff3cf" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  var CSS = '.w1ui.o1c .rnb,.w1ui.o1c .ww,.w1ui.o1c .wn,.w1ui.o1c .zn,.w1ui.o1c .pp,.w1ui.o1c .nv,.w1ui.o1c .fh,.w1ui.o1c .hst,.w1ui.o1c .co{display:none!important}' +
    '.w1m.o1 h1{width:100%}.w1m.o1 .o1t{display:flex;justify-content:center;align-items:center}.w1m.o1 .o1t svg{display:block;flex:none;-webkit-filter:drop-shadow(0 calc(.7*var(--u)) calc(1*var(--u)) rgba(6,14,46,.55));filter:drop-shadow(0 calc(.7*var(--u)) calc(1*var(--u)) rgba(6,14,46,.55))}.w1m.o1 h1 small{letter-spacing:.14em;text-indent:.14em;font-size:calc(4.6*var(--u))}.w1m.o1 #w1g{display:none}.w1m.o1 .o1k{display:flex;gap:calc(1.6*var(--u));align-items:center;justify-content:center}.w1m.o1 .o1k .pk{position:static}@media (min-aspect-ratio:11/10){.w1m.o1 .o1k{position:absolute;left:calc(2.4*var(--u));bottom:calc(2.4*var(--u));flex-direction:column;align-items:stretch}}@media (max-aspect-ratio:10/11){.w1m.o1 .o1t{flex-direction:column}.w1m.o1 h1 small{font-size:calc(5.6*var(--u))}}' +
    /* 左上角：第幾關 */
    '.w1ui .o1p{gap:calc(.6*var(--u));top:calc(8.9*var(--u))}.w1ui .o1p i{display:flex;align-items:center;justify-content:center;width:calc(4.7*var(--u));height:calc(4.7*var(--u));border-radius:50%;font-style:normal;font-size:calc(3.1*var(--u));line-height:1;color:#cfdcff;background:rgba(9,18,52,.86);border:calc(.32*var(--u)) solid #7f8fc4;text-shadow:none}.w1ui .o1p i.on{color:#2a1703;background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);border-color:#fff7d8;box-shadow:0 0 calc(1.2*var(--u)) rgba(255,205,90,.9)}.w1ui .o1p i.ok{color:#fff;background:#17a34a;border-color:#d8ffe4}.w1ui .o1p i svg{width:78%;height:78%}.w1ui .o1p i.bo{width:calc(5.6*var(--u));height:calc(5.6*var(--u));border-radius:0;background:none;border:0;opacity:.62}.w1ui .o1p i.bo.on{opacity:1;box-shadow:none;-webkit-filter:drop-shadow(0 0 calc(.8*var(--u)) #ff6a3a);filter:drop-shadow(0 0 calc(.8*var(--u)) #ff6a3a)}.w1ui .o1p i.bo svg{width:100%;height:100%}.w1ui .o1p i.bo.ok{opacity:1;border-radius:50%;width:calc(4.7*var(--u));height:calc(4.7*var(--u));background:#17a34a;border:calc(.32*var(--u)) solid #d8ffe4}.w1ui .o1p i.bo.ok svg{width:78%;height:78%}' +
    /* 怎麼玩：說明和按鈕排成一排，不蓋住主角 */
    '.w1ui .hw.o1h .bx{left:calc(.8*var(--u));right:calc(.8*var(--u));bottom:calc(.8*var(--u))}@media (min-aspect-ratio:11/10){.w1ui .hw.o1h .bx{flex-direction:row;justify-content:center;gap:calc(1.6*var(--u))}.w1ui .hw.o1h .cp{height:calc(8.6*var(--u));font-size:calc(4.2*var(--u))}.w1ui .hw.o1h .cp .n{width:calc(7*var(--u));height:calc(7*var(--u));font-size:calc(4.2*var(--u))}.w1ui .hw.o1h .ct{gap:calc(.8*var(--u))}.w1ui .hw.o1h .ct button{min-width:0;padding:0 calc(1.5*var(--u))}}.w1m.hwe.o1e .rl .mo{display:block;width:calc(7*var(--u));height:calc(7*var(--u));flex:none}.w1m.hwe.o1e .rl .mo svg{width:100%;height:100%}.w1p.o1q .pk{min-width:calc(34*var(--u))}';
  function css() { if (document.getElementById('w1o1')) return; var s = document.createElement('style'); s.id = 'w1o1'; s.textContent = CSS; document.head.appendChild(s); }
  /* 名字：一個字一塊，太長就縮小 */
  function title(O) { return '<div class="o1t">' + O.n.split(' ').map(function (w) { return W.LT(w, { c: O.c }); }).join('') + '</div><small>' + O.z + '</small>'; }
  function fit(g, h1) { var d = h1.querySelector('.o1t'), L = [].slice.call(d.children), w0 = g.ui.clientWidth, h0 = g.ui.clientHeight, por = w0 < h0, u = Math.min(w0 * .0098, h0 * .013), A = L.map(function (s) { return parseFloat(s.style.getPropertyValue('--lw')) || 3; }), gap = por ? 0 : 3, hh = por ? 17 : 15.5, k = por ? Math.min(1, 94 / (Math.max.apply(null, A) * hh)) : Math.min(1, (w0 / u * .94 - gap * (A.length - 1)) / (A.reduce(function (a, b) { return a + b; }, 0) * hh)); L.forEach(function (s, i) { s.style.width = 'calc(' + (A[i] * hh * k).toFixed(2) + '*var(--u))'; s.style.height = 'calc(' + (hh * k).toFixed(2) + '*var(--u))'; s.style.marginLeft = !por && i ? 'calc(' + gap + '*var(--u))' : 0; }); }

  /* ===== 交通工具：會自己走一套離開動畫的（電梯、大砲、翅膀）不用 ===== */
  function okR(k) { return !!RD[k] && k !== 'lift' && k !== 'shot' && k !== 'wing'; }
  function rideK() { return W.bag('ride', W.RIDES, okR); }
  function rideP() { var q = RD[W.peek('ride', W.RIDES, okR)]; if (q && q.pp) q.pp.forEach(function (n) { W.prop(n, NO); }); }
  function quiet(g, f) { var L = ['tell', 'title', 'wow'], o = L.map(function (k) { return g.hasOwnProperty(k) ? g[k] : undefined; }); L.forEach(function (k) { g[k] = NO; }); f(); L.forEach(function (k, i) { if (o[i] === undefined) delete g[k]; else g[k] = o[i]; }); }

  /* ===== 自動的手指：示範、封面後面用 ===== */
  function Auto(g, k, h) { var q = this; q.g = g; q.k = k; q.h = h; q.ph = ''; q.t = 0; q.n = 0; q.j = 0; q.dn = 0; q.ut = 0; q.nx = .6; q.x = g.e.W * .7; q.y = g.e.H * .6; q.ox = 0; q.oy = .8; q.c = null; }
  Auto.prototype = {
    ev: function (k) { this.g.tch(k, { pointerId: 99, clientX: this.x, clientY: this.y }); },
    tap: function () { this.ev('d'); this.ut = .11; if (this.h) this.h.tap(); },
    off: function () { if (this.dn) { this.dn = 0; this.ev('u'); if (this.h) this.h.dn(0); } if (this.ut > 0) { this.ut = 0; this.ev('u'); } },
    go: function (sec) { var q = this; if (q.h) q.h.go(function () { return [q.x, q.y]; }, sec || .4); },
    up: function (dt) {
      var q = this, g = q.g, z = g.sky, p = g.p, w = g.e.W, h = g.e.H, por = w < h, k = q.k, L, c, s, tx, ty;
      if (!z || z.lv) { q.dn = 0; q.ut = 0; return; } if (z.ph !== q.ph) { q.ph = z.ph; q.t = 0; q.n = 0; q.st = 0; if (z.ph === 'f' && k !== 'hunt') { q.sz(k); q.go(); } } q.t += dt; if (q.ut > 0 && (q.ut -= dt) <= 0) q.ev('u'); if (z.ph !== 'f') { q.off(); return; }
      if (k === 'hop') {
        L = g.coins && g.coins.L; if (L !== q.c) { q.c = L; q.j = 0; } if (!(p.on || z.M === 'herd' && !(p.hop > 0))) return;
        if (L && q.j * 13 + 4 < L.length) { if (p.x > L[q.j * 13 + 4].x - .8) { q.j++; q.nx = 1.2; q.tap(); } } else if ((q.nx -= dt) < 0) { q.nx = 1.5; q.tap(); }
      } else if (k === 'sh') { if (z.a && z.a.f && !z.a.tp && z.a.t > .62 && z.a !== q.c) { q.c = z.a; q.tap(); }
      } else if (k === 'beat') { if (q.n < 6 && q.t > (q.n + 1) * .66 - .10) { q.n++; q.tap(); } }
      else if (k === 'maze') { L = por ? [[.30, .45], [.72, .52], [.45, .74], [.70, .36]] : [[.36, .42], [.66, .50], [.44, .76], [.62, .36]]; if (q.n < L.length) { if (!q.st && q.t > .15 + q.n * 1.4) { q.st = 1; q.x = L[q.n][0] * w; q.y = L[q.n][1] * h; q.go(.4); } if (q.st && q.t > .62 + q.n * 1.4) { q.st = 0; q.n++; q.tap(); } } }
      else if (k === 'joy') { /* 四面八方自由跑：左下角按住，往最近的燈那邊拖 */
        if (q.t < .45 || !z.near8) return; if (!q.dn) { q.dn = 1; q.ev('d'); if (q.h) q.h.dn(1); q.px = q.x; q.py = q.y; } c = z.near8(); if (!c) return; s = z.w.at(c.x, c.z); tx = Math.atan2(s[0] - X1, -s[1]); ty = Math.min(w, h) * .085; s = 1 - Math.exp(-dt * 7); q.x += (q.px + Math.sin(tx) * ty - q.x) * s; q.y += (q.py - Math.cos(tx) * ty - q.y) * s; q.ev('m');
      } else if (k === 'lk') { /* 鎖定連射：按住，一台一台滑過去，全部鎖定以後放開 */
        if (!z.live) return; L = z.live().filter(function (o) { return !o.lk; }).map(function (o) { var a = g.e.scr(V(o.x, o.y, o.z), 0); return [a.x, a.y]; }); c = function (a) { return Math.hypot(a[0] - q.x, a[1] - q.y); };
        if (!q.dn) { if (z.wt > 1.25 && z.wt < 3 && L.length > 3) { s = L.sort(function (a, b) { return a[0] - b[0]; })[0]; q.x = Math.max(20, s[0] - w * .06); q.y = s[1] + h * .05; q.dn = 1; q.nx = .16; q.ev('d'); q.go(.12); if (q.h) q.h.dn(1); } return; }
        if (L.length) { s = L.sort(function (a, b) { return c(a) - c(b); })[0]; tx = c(s) || 1; ty = Math.min(tx, dt * Math.max(w, h) * .95); q.x += (s[0] - q.x) / tx * ty; q.y += (s[1] - q.y) / tx * ty; q.nx = .16; q.ev('m'); } else if ((q.nx -= dt) < 0) { q.dn = 0; q.ev('u'); if (q.h) q.h.dn(0); }
      } else if (k !== 'hunt') {
        if (k === 'lr') { c = (z.rk && z.rk.L || []).filter(function (r) { return !r.wq && r.z < -3; }).sort(function (a, b) { return b.z - a.z; })[0]; tx = c ? clamp(c.x, -2.4, 2.4) : Math.sin(q.t * 2) * 1.8; ty = -.4; }
        else if (k === 'cir') { tx = Math.cos(q.t * 2.1 - 1.6) * 2.6; ty = .9 + Math.sin(q.t * 2.1 - 1.6) * 1.5; }
        else { c = (g.coins && g.coins.L || []).filter(function (c) { return c.on === 1 && c.x > p.x + .7; }).sort(function (a, b) { return a.x - b.x; })[0]; tx = z.M === 'chase' ? (por ? .9 : 1.7) : por ? -.4 : .5; ty = c && c.x < p.x + 9 ? c.y - Y1 : .9 + Math.sin(q.t * 2) * 1.3; if (z.pl) z.pl.forEach(function (o) { if (o.on && o.x > p.x - .4 && o.x < p.x + 4 && o.y0 !== undefined) ty = (o.y0 + o.y1) / 2 - Y1; }); }
        s = 1 - Math.exp(-dt * 6); q.ox += (tx - q.ox) * s; q.oy += (ty - q.oy) * s; q.sz(k); if (!q.dn && q.t > .42) { q.dn = 1; q.ev('d'); if (q.h) q.h.dn(1); } if (q.dn) q.ev('m');
      }
    },
    /* 手指現在放在螢幕的哪裡 */
    sz: function (k) { var q = this, g = q.g, z = g.sky, s, por = g.e.W < g.e.H; if (k === 'lk') { if (!q.dn) { q.x = g.e.W * .30; q.y = g.e.H * .56; } return; } if (k === 'hop' || k === 'beat' || k === 'sh') { q.x = g.e.W * (por ? .66 : .72); q.y = g.e.H * (por ? .60 : .58); return; } if (k === 'maze') return; if (k === 'joy') { if (!q.dn) { q.x = g.e.W * (por ? .26 : .22); q.y = g.e.H * (por ? .74 : .70); } return; } s = g.e.scr(W.bend(V(z.bx + q.ox, Y1 + q.oy, 0)), 0); q.x = clamp(s.x, 12, g.e.W - 12); q.y = clamp(s.y, 12, g.e.H - 12); }
  };

  /* ===== 進到這種玩法（封面、示範用：不坐交通工具，用翅膀）===== */
  function clean(g) { var s = g.cur, p = g.p; if (s && !s.done) g.dropSta(s); else g.slotsOff(); g.words.slice().forEach(function (w) { g.dropW(w); }); g.words = []; g.dq = []; g.cur = null; g.mode = null; g.trp = 0; g.vk = null; g.lockT = 0; g.stop = 0; g.ts = 1; p.d = null; p.sl = p.ju = 0; p.st = 'play'; g.skpN = 0; g.hero.big = 0; g.hero.pit = g.hero.roll = 0; g.H.nv.classList.remove('on'); if (g._rb && g._rb.parentNode) g._rb.parentNode.removeChild(g._rb); g._rb = null; if (g._ww && g._ww.parentNode) g._ww.parentNode.removeChild(g._ww); }
  function fake(g) { if (!g._fh) { g._fh = document.createElement('div'); g._fhk = 0; } }   /* 示範、封面：不要跳出「按這裡」的提示牌 */
  function into(g) { clean(g); g.nova.go = null; if (g.sky) g.skyOff(); g.rideOff(); g.cam.fn = null; g.cam.up = 0; fake(g); g.skyIn('door', { n: 1 }); fake(g); }
  function attract(g) { var q = g.one; q.att = 1; q.cut = 0; q.at = 0; g.demoQ = null; W.mute = 1; g.ui.classList.add('o1c'); q.au = new Auto(g, ONE[q.m].k, null); into(g); }
  function attUp(g, dt) {
    var q = g.one, z = g.sky, lim; if (!z || q.cut) return; if (z.ph === 'f0') z.ph = 'f1'; if (z.ph === 'i') return; q.at += dt; lim = (z.fs || (q.m === 'maze' ? 5.4 : 2.3)) - .35; if (z.ph === 'f' && z.ft > lim) z.ft = lim;
    if (q.at > (q.m === 'beat' ? 5.4 : 7.5)) { q.cut = 1; g.iris({ a: .40, h: .03, b: .45 }, function () { if (q.att) attract(g); }); }
  }

  /* ===== 封面 ===== */
  function cover(g) {
    var q = g.one, O = ONE[q.m], m, k, b; css(); W.hush(); g.hold = 0; g.last = 0; g.rate = 1; g.run = 0; g.over = 0; g.onTick = null; g._how = null; g.demoQ = null; g.o.gen = 0; q.boss = q.fin = q.win = 0; if (g.H.bb) g.bossOff(); g.H.pz.style.display = g.H.co.style.display = 'none'; clean(g); g.enter(W.ORDER[0]); W.menu(g); m = g._menu; m.classList.add('o1'); m.querySelector('h1').innerHTML = title(O); fit(g, m.querySelector('h1'));
    m.querySelector('.go').innerHTML = '▶ 開始'; m.querySelector('.go').onclick = function () { off(g); if (LS('o_' + q.m) !== '1' && g.o.how !== 0) how(g, 0); else start(g); };
    b = m.querySelector('.hq'); k = el(b.parentNode, 'o1k', ''); k.appendChild(b); b.onclick = function () { off(g); how(g, 1); }; if (g.o.list !== 0) { b = document.createElement('button'); b.className = 'pk'; b.textContent = '其他遊戲'; b.onclick = function () { quit(g); }; k.appendChild(b); }
    attract(g);
  }
  function off(g) { W.unlock(); W.mute = 0; var m = g._menu; if (m && m.parentNode) m.parentNode.removeChild(m); g._menu = null; g.ui.classList.remove('o1c'); }
  function quit(g) { if (g.o.quit) return g.o.quit(g); location.href = 'index.html?g=' + g.o.g; }
  W.one = function (g, m) { var q = g.one = { m: ONE[m] ? m : 'race', r: 0, k: 0, sh: -1 }, O = ONE[q.m], s = M[q.m]; q.per = O.per || 2; q.nr = O.nr || 3; W.fixed.sm = q.m; if (q.m === 'dive' || q.m === 'eat' || s.foot || s.nd) W.RIDES = W.RIDES.filter(function (k) { return k !== 'drag'; }); g.stat = { ok: 0, miss: 0, first: 0, sen: [] }; g.coin = g.coin || 0; g.used = {}; cover(g); return g; };

  /* ===== 怎麼玩 ===== 真的玩一次：手勢 ➜ 看中文、照順序點 ➜「換你了！」*/
  function how(g, sk) {
    var q = g.one, O = ONE[q.m], hunt = q.m === 'hunt', R, S, r, cp, t = 0, st = 0, wd = null, wt = 0, pt = 0, s0 = null, fin = 0, skip = sk || LS('o_' + q.m) === '1'; css(); W.howCss();
    var BO = '<i class="bo2">' + (W.BOLT || '⚡') + '</i>', Q = W1BANK[3][4].filter(function (x) { return x.en === 'I am strong.'; })[0] || W1BANK[3][4][0]; Q = Object.assign({}, Q, { d: [Q.d[0]] });
    var I = { pz: '<svg viewBox="0 0 100 100"><path d="M24 14h18v72H24zM58 14h18v72H58z" fill="currentColor"/></svg>', go: '<svg viewBox="0 0 100 100"><path d="M24 10L88 50L24 90Z" fill="currentColor"/></svg>', sl: '<svg viewBox="0 0 100 100"><path d="M50 8L10 50L50 92ZM90 8L50 50L90 92Z" fill="currentColor"/></svg>', ok: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#17a34a" stroke="#fff" stroke-width="3"/><path d="M13 25l8 8 14-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>', no: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#d3122e" stroke="#fff" stroke-width="3"/><path d="M15 15l18 18M33 15L15 33" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>' };
    R = g._how = el(g.ui, 'hw o1h', '<div class="tg">先看怎麼玩</div>' + (skip ? '<button class="kp">跳過</button>' : '') + '<div class="bx"><div class="cp"></div><div class="ct"><button data-k="p"></button><button data-k="r">' + SV.re + '再播一次</button><button data-k="s">' + I.sl + '慢速</button></div></div>'); cp = R.querySelector('.cp');
    ['pointerdown', 'pointermove', 'pointerup'].forEach(function (k) { R.addEventListener(k, function (e) { e.stopPropagation(); if (k === 'pointerdown') W.unlock(); }); });
    var pb = R.querySelector('[data-k="p"]'), sb = R.querySelector('[data-k="s"]'), pz = function (v) { g.hold = v ? 1 : 0; g.last = 0; pb.innerHTML = v ? I.go + '繼續' : I.pz + '暫停'; pb.classList.toggle('on', !!v); W.pause(v ? 1 : 0); };
    pz(0); pb.onclick = function () { pz(!g.hold); }; sb.onclick = function () { g.rate = g.rate === .6 ? 1 : .6; sb.classList.toggle('on', g.rate === .6); }; R.querySelector('[data-k="r"]').onclick = function () { pz(0); go(); }; if (skip) R.querySelector('.kp').onclick = function () { pz(0); out(); };
    r = new W.Hand(R, 'r', g);
    function cap(n, h) { var bx = cp.parentNode, f, i; cp.style.fontSize = ''; cp.innerHTML = '<span class="n">' + n + '</span><span>' + h + '</span>'; for (i = 0; i < 6 && wide(bx); i++) { f = parseFloat(getComputedStyle(cp).fontSize); cp.style.fontSize = (f * .93).toFixed(1) + 'px'; } cp.classList.remove('in'); void cp.offsetWidth; cp.classList.add('in'); R.n = n; }
    function wide(bx) { var a = bx.getBoundingClientRect(), b = bx.firstChild.getBoundingClientRect(), c = bx.lastChild.lastChild.getBoundingClientRect(); return b.left < a.left - 1 || c.right > a.right + 1; }   /* 這一排放不下 */
    function mid(d, fy) { var b = d.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height * fy]; }
    function go() {
      if (S) { S.parentNode.removeChild(S); S = null; } W.hush(); W.mute = 0; q.att = 0; q.dm = 1; fin = 0; st = 0; t = 0; wd = null; s0 = null; g.ui.classList.remove('o1c'); R.classList.remove('nd'); g.demoQ = hunt ? null : Q; r.a = 0; r.f = null; r.hold = 0; r.sz = .55; r.d.style.opacity = r.r.style.opacity = 0; q.au = new Auto(g, O.k, r); into(g); cap(1, O.w); g.onTick = tick;
    }
    function tick(dt) {
      var z = g.sky, s = g.cur, c, w; t += dt; r.up(dt); if (fin || !z) return;
      if (st === 0) { if (z.ph === 'f' && t > .9) { st = 1; t = 0; if (O.h !== O.w) cap(1, O.h); } }
      else if (st === 1) { if (s && z.ph === 'q' && g.words.length && g.words.every(function (x) { return g.t > x.t0 + .4; })) { st = 2; t = 0; pt = 0; s0 = s; if (hunt) cap(2, '<b>聽英文</b>，點對的窗戶！'); else { cap(2, '先看<b>上面的中文</b>'); c = g.H.sq && g.H.sq.L && g.H.sq.L[0].lastChild; w = null; r.go(function () { return w || (w = c ? mid(c, 1.12) : [g.e.W / 2, g.e.H * .2]); }, .5); } } }
      else if (st === 2) { if (hunt) { if (t > 1.5) { st = 3; t = 0; } } else { if (t > .55 && !pt) { pt = 1; r.tap(); g.blink(); } if (t > 1.05 && pt === 1) { pt = 2; r.tap(); } if (t > 1.5) { st = 3; t = 0; cap(3, '<b>正確 ＋ 快</b> ＝ ' + BO + ' 多！'); } } }
      else if (st === 3) {
        if (s0.done) { st = 4; t = 0; r.off(); return; }
        if (!wd && g.p.st === 'play') { wd = g.words.filter(function (x) { return x.on === 1 && g.good(x); })[0]; if (!wd) return; w = wd; c = Math.min(16, g.e.H * .02); r.go(function () { if (w.win) { var a = g.e.scr(W.bend(V(w.win.x, w.win.y, -.3)), 0); return [a.x, a.y]; } return [w.sx, w.sy + c]; }, .5); wt = t; }
        if (wd && t > wt + .62) { r.tap(); g.tap(wd); wd = null; wt = t; }
      } else if (st === 4) { if (s0.o1 && t > .5 && (pt = pt > 9 ? pt + dt : 10) > 10 + (O.e || 0)) end(); }   /* O.e ＝ 排好以後多看幾秒 */
    }
    function end() {
      fin = 1; LS('o_' + q.m, '1'); R.classList.add('nd'); R.n = 0; W.mute = 1; g.ui.classList.add('o1c'); q.au = null; S = el(g.ui, 'w1m hwe o1e', '<h2>換你了！</h2><div class="rl"><div>' + I.ok + '<span><b>正確 ＋ 快</b> ＝ ' + BO + ' 多，滿 100 <b>放大招</b></span></div><div>' + I.no + '<span>點錯 ＝ 掉進<b>地宮</b>，再排一次</span></div><div><i class="mo">' + MON + '</i><span>過 ' + q.nr + ' 關 ➜ <b>打大怪獸</b></span></div></div><button class="go">▶ 開始</button><button class="pk">再看一次</button>');
      S.addEventListener('pointerdown', function (e) { e.stopPropagation(); W.unlock(); }); S.querySelector('.go').onclick = out; S.querySelector('.pk').onclick = function () { g.hold = 0; g.last = 0; go(); }; if (hunt) { W.hush(); g.hold = 1; }
    }
    function out() { g.hold = 0; g.last = 0; g.rate = 1; if (S) S.parentNode.removeChild(S); S = null; if (R.parentNode) R.parentNode.removeChild(R); g._how = null; g.onTick = null; g.demoQ = null; q.dm = 0; W.hush(); start(g); }
    go();
  }

  /* ===== 開始 ➜ 時光隧道 ➜ 第一關 ===== */
  function start(g) {
    var q = g.one; q.att = q.dm = 0; q.au = null; W.mute = 0; W.hush(); g.ui.classList.remove('o1c'); g.demoQ = null; q.r = q.k = 0; q.sh = -1; q.boss = q.fin = q.win = q.b1 = q.wt = 0; q.bk = null; q.ps = '';
    g.iris({ a: .42 }, function () {
      var H1 = g.H, p = g.p, k; clean(g); g.lap = undefined; quiet(g, function () { g.enter(W.ORDER[0]); g.begin(); }); g.cam.fn = null; g.onTick = null; g._fd = 1; g.left = 1e6; g.run = 1; g.over = 0; H1.pz.style.display = H1.co.style.display = ''; H1.pad.style.display = H1.j.style.display = 'none';
      p.look = undefined; p.z = 0; g.trp = 1; p.st = 'mode'; tour(g);
    });
  }
  /* 坐下一種交通工具穿過時光隧道 */
  function tour(g) { var k = rideK(), p = g.p; g.trp = 1; g.cam.fn = null; g.hero.big = 0; p.z = 0; g.hero.roll = g.hero.pit = 0; p.look = undefined; if (g.rd) g.rideOff(); g.stow(); g.skyPre(); g.ride(k); g.tun(k); g.after(3, rideP); }

  var TN0 = P.tun; P.tun = function (k) { var g = this, q = g.one, r = TN0.call(g, k); if (q && !q.att && !q.dm && !q.boss && q.r < q.nr && q.sh !== q.r) { q.sh = q.r; g.after(.22, function () { if (g.trp) N.big(g, 'ROUND ' + (q.r + 1), { c: ['ice', 'gold', 'fire'][q.r] || 'gold', sec: 1.15, y: '32%' }); }); } return r; };
  var PN0 = P.preNext; P.preNext = function () {   /* 只有最後一關才要先做地面（打大怪獸的地方）；大怪獸先選好 */
    var g = this, q = g.one, k; if (!q) return PN0.call(g); if (!q.fin && !q.boss) return; if (!q.bk) { q.bk = W.fixed.bk || W.bag('obk', W.BKS, function (k) { return k !== ONE[q.m].no; }); k = W.BK[q.bk].pup; if (k) W.beastC(g.e, k, { ro: 1, dt: 1, bend: 1, id: 'w1' }); else W.prop(q.bk, NO); } k = W.fixed.bk; W.fixed.bk = q.bk; PN0.call(g); if (k === undefined) delete W.fixed.bk; else W.fixed.bk = k;
  };
  /* 到了：還有題目 ➜ 進到這種玩法；三關都過了 ➜ 大怪獸 */
  var AR0 = P.arrive; P.arrive = function (k) {
    var g = this, q = g.one; if (!q || q.att || q.dm) return AR0.call(g, k); if (q.k >= q.per || (q.m === 'hunt' && q.vk)) { q.r++; q.k = 0; } q.vk = 0; if (q.r >= q.nr) return boss(g, k);
    if (!g.skyOK() && (q.wt = (q.wt || 0) + 1) < 9) { g.trp = 1; return g.tun(k); }   /* 畫還沒下載好 ➜ 隧道再飛一下 */
    q.wt = 0; g.skpN = 0; q.fin = q.r === q.nr - 1 ? 1 : 0; g.wow = NO; g.title = function (a, b) { P.title.call(g, 'ROUND ' + (q.r + 1), b); }; g.skyIn(k, { n: Math.max(1, q.per - q.k) }); delete g.wow; delete g.title;
  };
  var NG0 = P.nextG; P.nextG = function (k, o) {
    var g = this, q = g.one; if (!q) return NG0.call(g, k, o); if (q.att || q.dm) { q.dm = 0; attract(g); return; } if (q.boss) return NG0.call(g, k, o);
    q.r++; q.k = 0; if (q.r >= q.nr) return boss(g, k); tour(g);
  };
  function boss(g, k) { var q = g.one; q.boss = 1; q.r = q.nr; quiet(g, function () { NG0.call(g, k); }); prog(g); N.big(g, 'BOSS!', { c: 'fire', sec: 1.0, y: '36%' }); }
  /* 打大怪獸的地方：直接落在斷橋前面，沒有小怪、沒有驚奇 */
  var EN0 = P.enter; P.enter = function (zi) {
    var g = this, q = g.one, p = g.p, s; EN0.call(g, zi); if (!q || !q.boss || !g.lapGo) return; s = g.st.filter(function (x) { return x.bk; })[0]; if (!s) return; g.foes.forEach(function (f) { f.on = 0; f.G.visible = false; }); g.foes = []; g.trig = []; g.segs = []; g.hid = []; g.st = [s];
    p.x = s.x - 1.4; p.y = g.O.top(p.x); p.safe = [p.x, p.y]; B.px = p.x; B.py = p.y; g.cam.x = p.x; g.cam.y = p.y; g.nova.x = p.x - 2; g.nova.y = p.y + 2.4; s.last = 1; s.b2 = q.b1; s.after = function () { win(g); };
  };
  /* 打大怪獸點錯：只有反擊，留在原地接著排（血扣完才去地宮）*/
  var WR0 = P.wrong; P.wrong = function (sec) { var g = this, q = g.one; if (q && q.boss && !g.vk && g.run && !g.over && !g.demoQ) { g.lockT = g.hp > 0 ? .3 : 2; return; } return WR0.call(g, sec); };
  var DV0 = P.dive; P.dive = function (why) { var g = this, q = g.one; if (q) { q.vk = 1; g.after(1.1, function () { if (g.vk && !g.sky) g.skyPre(); }); } return DV0.call(g, why); };   /* 在地宮的時候先下載下一張畫 */
  var SO0 = P.slotsOff; P.slotsOff = function (s) { var q = this.one; if (q && s && s.done && !s.o1) { s.o1 = 1; if (q.boss) s.cbd = 1; /* 打大怪獸的時候不疊 GOOD! GREAT!，字會太多 */ if (!q.att && !q.dm) q.k++; } return SO0.apply(this, arguments); };

  /* ===== 大怪獸要打兩句：第一句 ➜ 連砍三刀，牠生氣，把橋打碎 ===== */
  var FU0 = P.full; P.full = function (s) {
    var g = this, q = g.one, b = s.bs, p = g.p, c, i, hit, gi; if (!q || !q.boss || s.b2 || !b || b.st === 'off' || b.st === 'die') return FU0.call(g, s);
    s.b2 = 1; s.done = 1; g.lockT = 99; g.words.slice().forEach(function (w) { g.dropW(w); }); g.words = []; c = b.core(); g.stat.ok++; if (!s.miss) g.stat.first++; g.stat.sen.push({ en: s.q.en, z: s.q.z, miss: s.miss, t: s.q.t, wr: s.wr || [], q: s.q }); g.nova.face('happy');
    hit = function () {
      for (i = 0; i < 3; i++) (function (i) { g.after(i * .11, function () { if (g.cur !== s) return; W.fx(g.e, 'slash', { x: c.x - .6 + i * .3, y: c.y + .2, z: c.z + 1.8 + i * .1, s: 5.4 + i * 1.2, d: .30, r: [-.8, .7, 0][i], fx: i === 1 ? -1 : 1, a: 1.2, g0: .85, g1: 1.15, ro: 12, c: g.hero.K.fx }); g.e.sparks({ x: c.x - .8, y: c.y, z: 1 }, 14, 8, '#ffe27a', .28); b.hit(i === 2 ? 1 : 0); }); })(i);
      g.bossUp(99); g.duel = s.gap[0] - (g.e.W / g.e.H < 1 ? 3.6 : 4.7); g.after(.4, function () { g.lit(s.q); W.sayT(s.q.a, function () { g.after(.3, function () { if (g.cur !== s) return; g.slotsOff(s); rage(); }); }, s.q.s); });
    };
    p.st = 'play'; if (!g.dash(c.x - 1.6, c.y + .3, hit)) hit(); else if (p.d) { p.d.s = .24; if (p.d.b) p.d.b = [c.x - 1.6, c.y - .65]; }
    /* 牠生氣了：一拳把橋打碎 ➜ 再排一句 */
    function rage() {
      var w = 0; g.cur = s; if (!g.duel) g.duel = s.gap[0] - 4.7; g.fly1 = g.fly1 || []; g.fly1.push(function (dt) { if (g.cur !== s || g.vk) return false; w += dt; if (p.x > s.gap[0] - 1 && w < 1.6) return true; if (p.x > s.gap[0] - 1) { p.x = s.gap[0] - 2; p.y = g.O.top(p.x); p.vx = p.vy = 0; } N.big(g, 'LOOK OUT!', { c: 'fire', sec: .95, y: '34%' }); if (b.st !== 'idle') { b.st = 'idle'; b.k = 1; } b.counter(smash); return false; });
    }
    function smash() {
      var L = g.plates.filter(function (x) { return x.s === s; }), db = new N.Debris(g, 90), gb = new N.Debris(g, 40, 'gear'), t = 0, a = s.gap; if (g.cur !== s) return; for (i = 0; i < 9; i++) { var x = lerp(a[0], a[1], (i + .5) / 9), y = lerp(a[2], a[3], (i + .5) / 9) + .8; (i % 2 ? gb : db).add(x, y, 0, i % 2 ? 6 : 9, 6, .24, { vy: 3.2 }); g.e.sparks({ x: x, y: y, z: .4 }, 12, 7, '#9fd8ff', .3); }
      L.forEach(function (x) { x.kill(); }); g.plates = g.plates.filter(function (x) { return x.s !== s; }); g.e.shake(.26); g.e.ring({ x: (a[0] + a[1]) / 2, y: a[2] + .6, z: .3 }, 6, { c: b.K.sc, m: .5 }); p.hu = .3; g.fly1.push(function (dt) { t += dt; db.up(dt); gb.up(dt); if (t < 2.4) return true; [db, gb].forEach(function (d) { if (d.o && d.o.parent) d.o.parent.remove(d.o); }); return false; });
      g.after(1.0, function () { if (g.cur !== s || g.vk) return; var bk = s.bk; q.b1 = 1; gi = g.gi; s.done = s.o1 = s.cbd = 0; s.ck = undefined; s.keep = null; s.bk = 0; g.gi = 0; g.duel = 0; g.lockT = 0; g.station(s); s.bk = bk; g.gi = gi; s.bs = g.bs = b; g.boss(b, s.q.t.length); });
    }
  };

  /* ===== 贏了 ===== */
  function win(g) { var q = g.one, a = LS('seen'), t = g.tell; q.win = 1; g.run = 0; g.over = 1; prog(g); g.plates.forEach(function (a) { a.sw = 0; if (a.sg) a.sg.visible = false; });   /* 橋上的英文字先收起來，才不會跟 YOU WIN! 疊在一起 */ g.tell = NO; g.clear(); if (t === P.tell || t === undefined) delete g.tell; else g.tell = t; if (g.hasOwnProperty('tell') && g.tell === NO) delete g.tell; if (a !== '1') LS('seen', null); N.big(g, 'YOU WIN!', { sec: 1.7, y: g.e.W < g.e.H ? '30%' : '28%' }); }
  var CT0 = W.cert; W.cert = function (g) { var r = CT0(g), d; if (g.one && g._end) { g._end.classList.add('o1f'); d = g._end.querySelector('.ft .pk'); if (d) d.textContent = '其他遊戲'; g.out = function (again) { if (again) start(g); else quit(g); }; } return r; };
  /* 左上角：①②③ 大怪獸 */
  function prog(g) {
    var q = g.one, d = g.H.tm, s = [q.r, q.boss || 0, q.win || 0].join(), i, h = ''; css(); if (!d || !d.classList.contains('o1p')) { if (d && d.parentNode) d.parentNode.removeChild(d); d = g.H.tm = el(g.ui, 'tm o1p', ''); g.hudW = 0; q.ps = ''; } if (q.ps === s) return; q.ps = s;
    for (i = 0; i < q.nr; i++) h += '<i class="' + (i < q.r || q.boss ? 'ok">' + CHK : (i === q.r ? 'on">' : '">') + (i + 1)) + '</i>'; d.innerHTML = h + '<i class="bo' + (q.win ? ' ok">' + CHK : (q.boss ? ' on">' : '">') + MON) + '</i>';
  }
  var CU0 = P.clockUI; P.clockUI = function () { if (!this.one) return CU0.call(this); prog(this); };
  var OP0 = P.onPause; P.onPause = function () {
    var g = this, q = g.one, m, b, c; if (!q) return OP0.call(g); if (g._menu || g._how || q.att) return; OP0.call(g); m = g.ui.querySelector('.w1p'); if (!m || m.classList.contains('o1q')) return; m.classList.add('o1q'); b = m.querySelector('.pk'); b.onclick = function () { m.querySelector('.go').onclick(); g.tip(''); if (W._nm) W._nm.kill(); cover(g); };
    if (g.o.list !== 0) { c = document.createElement('button'); c.className = 'pk'; c.textContent = '其他遊戲'; c.onclick = function () { quit(g); }; b.parentNode.insertBefore(c, b.nextSibling); }
  };
  var ST0 = P.step; P.step = function (dt) {
    var g = this, q = g.one; if (q && (q.att || q.dm)) fake(g); if (q && q.au && !g.hold) q.au.up(Math.min(dt, .05) * (g.ts === undefined ? 1 : g.ts)); ST0.call(g, dt); if (!q) return; if (q.att) attUp(g, Math.min(dt, .05));
    if (g.H.pad.style.display !== 'none') g.H.pad.style.display = 'none'; if (g.H.j.style.display !== 'none') g.H.j.style.display = 'none';
  };
  W.oneState = function (g) { var q = g.one; return { m: q.m, r: q.r, k: q.k, boss: q.boss || 0, win: q.win || 0, b1: q.b1 || 0, sky: g.sky ? g.sky.ph : '', vk: !!g.vk, trp: !!g.trp, end: !!g._end, how: !!g._how, menu: !!g._menu }; };
  W.oneGo = { start: start, how: how, cover: cover };
})();
