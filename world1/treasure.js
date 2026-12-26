/* 🌍 World One — ① 出發以前選一樣寶物（能力）② 連續答對 ➜ GOOD! GREAT! SUPER! WONDERFUL! 疊上去
   寶物的圖 ＝ 老師畫的（world1/tr/，切圖程式 tools/tre_up.py、tre_cut.py）。一次出現 3 樣、點一樣就出發；抽籤，每一局都不一樣。
   能力：star 星幣 ✖2、heart 答對一句補 1 格血、time 多 1 分鐘、egg 一開始就騎夥伴、shoe 跳 3 次、shd 點錯 3 次不扣血、crown ⚡ 滿得快、lamp 打開才知道。
   網址：?tr=0 不選、?tr=1 要選、?tr=star,egg,lamp 指定這三樣（量測、拍照的 man=1 預設不選）。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, PI = Math.PI, eo = U.eo, rnd = U.rnd, P = W.Game.prototype, N = W.RN;
  /* w ＝ 英文字和正下方的中文；t ＝ 能力一句話；a ＝ 語音；n ＝ 幾種顏色的圖；c ＝ 光的顏色；m ＝ 後面的魔法陣（ft/cir.webp 第幾格）*/
  var TR = W.TR = {
    star: { w: [['star', '星星']], t: '星幣 ✖2', a: 't_star', s: .8, n: 2, c: ['#8fa8ff', '#ff9a3a'], m: [2, 0] },
    heart: { w: [['heart', '愛心']], t: '答對一句補 1 格血', a: 't_heart', s: .7, n: 2, c: ['#ff6a5a', '#4ad8ff'], m: [0, 1] },
    time: { w: [['more', '更多'], ['time', '時間']], t: '多 1 分鐘', a: 't_time', s: .9, n: 2, c: ['#7a9cff', '#4affa0'], m: [7, 3] },
    egg: { w: [['dragon', '龍'], ['egg', '蛋']], t: '騎上夥伴出發', a: 't_egg', s: 1.3, n: 3, c: ['#ffb43a', '#6ad8ff', '#d86aff'], m: [0, 1, 2] },
    shoe: { w: [['magic', '魔法'], ['shoes', '鞋子']], t: '可以跳 3 次', a: 't_shoe', s: 1.3, n: 2, c: ['#ffe27a', '#b07aff'], m: [0, 2] },
    shd: { w: [['shield', '盾牌']], t: '點錯 3 次不扣血', a: 't_shd', s: .8, n: 2, c: ['#6ac8ff', '#5aff8a'], m: [7, 4] },
    crown: { w: [['crown', '皇冠']], t: '<q>⚡</q>滿得更快', a: 't_crown', s: .8, n: 2, c: ['#ffe27a', '#ff8a3a'], m: [5, 0] },
    lamp: { w: [['magic', '魔法'], ['lamp', '燈']], t: '打開才知道！', a: 't_lamp', s: 1.2, n: 2, c: ['#8fa8ff', '#5affc8'], m: [1, 3] }
  }, KS = Object.keys(TR);
  [['heart', '.x...'], ['more', '...x'], ['time', '...x'], ['shoes', '...x.'], ['shield', '..x...'], ['choose', '.....x'], ['one', '..x']].forEach(function (a) { window.W1GY = window.W1GY || {}; if (!window.W1GY[a[0]]) window.W1GY[a[0]] = a[1]; });
  KS.forEach(function (k) { var q = TR[k]; q.en = q.w.map(function (w) { return w[0]; }).join(' '); q.zh = q.w.map(function (w) { return w[1]; }).join(' '); N.VO[q.en.toUpperCase() + '!'] = [q.a, q.zh + '！', q.s]; });

  function css() {
    if (document.getElementById('w1tre')) return; var s = document.createElement('style'); s.id = 'w1tre';
    s.textContent = '.w1ui .trs{position:absolute;left:0;top:0;width:100%;height:100%;z-index:7;touch-action:none}.w1ui .trs .trti{position:absolute;left:50%;top:calc(2*var(--u));transform:translateX(-50%);display:flex;gap:calc(1.8*var(--u));white-space:nowrap;padding:calc(.8*var(--u)) calc(3.4*var(--u)) calc(1*var(--u));border-radius:calc(2.6*var(--u));background:linear-gradient(180deg,rgba(28,52,126,.95),rgba(11,22,64,.95));border:calc(.42*var(--u)) solid #e0b25a;box-shadow:0 0 0 calc(.2*var(--u)) #6d420c,0 calc(.6*var(--u)) calc(2*var(--u)) rgba(0,0,0,.4);animation:w1trt .4s cubic-bezier(.2,1.5,.4,1) both}@keyframes w1trt{from{opacity:0;transform:translateX(-50%) scale(.6)}}' +
      '.w1ui .trs .cw{display:inline-flex;flex-direction:column;align-items:center}.w1ui .trs .cw b{font-family:Andika,sans-serif;font-weight:700;color:#fff;line-height:1.12}.w1ui .trs .cw em{font-style:normal;color:#ffe27a;line-height:1.2}.w1ui .trs .trti b{font-size:calc(6.4*var(--u))}.w1ui .trs .trti em{font-size:calc(3.6*var(--u))}' +
      '.w1ui .trsn{position:absolute;left:50%;bottom:calc(10*var(--u));z-index:8;-webkit-transform:translateX(-50%);transform:translateX(-50%);white-space:nowrap;padding:calc(.5*var(--u)) calc(2*var(--u));border-radius:calc(1.8*var(--u));background:rgba(9,18,54,.9);color:#fff;font-weight:900;font-size:max(24px,calc(3.2*var(--u)));line-height:1.3}.w1ui .trsn q{quotes:none}.w1ui .trs .tc{position:absolute;margin:0;padding:0;border:0;background:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;transform:translateX(-50%);touch-action:none;-webkit-tap-highlight-color:transparent;font:inherit;transition:opacity .25s,transform .25s}.w1ui .trs .tc.off{opacity:0;transform:translateX(-50%) translateY(calc(3*var(--u)));pointer-events:none}.w1ui .trs .cd{display:flex;gap:calc(1*var(--u));white-space:nowrap;padding:calc(.7*var(--u)) calc(1.3*var(--u)) calc(.9*var(--u));border-radius:calc(2*var(--u));background:linear-gradient(180deg,rgba(28,52,126,.96),rgba(11,22,64,.96));border:calc(.36*var(--u)) solid #e0b25a;box-shadow:0 0 0 calc(.16*var(--u)) #6d420c,0 0 calc(2.2*var(--u)) var(--gc,rgba(120,180,255,.7))}.w1ui .trs .cd b{font-size:calc(4*var(--u))}.w1ui .trs .cd em{font-size:calc(3.1*var(--u))}@media (orientation:landscape) and (max-aspect-ratio:14/10){.w1ui .trs .cd b{font-size:calc(3.65*var(--u))}.w1ui .trs .cd{padding-left:calc(1.1*var(--u));padding-right:calc(1.1*var(--u))}}@media (orientation:portrait){.w1ui .trs .cd b{font-size:calc(5*var(--u))}.w1ui .trs .cd em{font-size:calc(3.6*var(--u))}}' +
      '.w1ui .trs .ab{margin-top:calc(.9*var(--u));white-space:nowrap;font-size:calc(2.8*var(--u));line-height:1.15;font-weight:700;color:#2a1204;padding:calc(.7*var(--u)) calc(1.5*var(--u));border-radius:calc(1.5*var(--u));background:linear-gradient(180deg,#fff0b0,#ffce4a);box-shadow:0 calc(.35*var(--u)) 0 #a8680c}@media (orientation:portrait){.w1ui .trs .ab{font-size:calc(3.3*var(--u))}}.w1ui .trs .ab q{quotes:none;display:inline-block;margin-right:calc(.6*var(--u));padding:calc(.15*var(--u)) calc(.35*var(--u));border-radius:calc(.8*var(--u));background:#14225a}.w1ui .trs .hn{position:absolute;width:calc(9*var(--u));height:calc(9*var(--u));transform:translate(-20%,0);transition:left .45s ease-in-out,top .45s ease-in-out;pointer-events:none;animation:w1trh .9s ease-in-out infinite alternate}@keyframes w1trh{to{margin-top:calc(-1.6*var(--u))}}.w1ui .trs .hn svg{display:block;width:100%;height:100%}' +
      '.w1ui .pw .trh{position:relative;overflow:visible;padding:0;width:calc(6.6*var(--u));height:calc(6.6*var(--u));border-radius:50%;border:calc(.36*var(--u)) solid #e0b25a;background:radial-gradient(circle,#2a4aa8,#0b1640);box-shadow:0 0 calc(1.2*var(--u)) rgba(255,214,110,.55)}.w1ui .pw .trh img{display:block;width:118%;height:118%;margin:-9%}.w1ui .pw .trh b{position:absolute;right:calc(-1.6*var(--u));bottom:calc(-.7*var(--u));font-size:calc(3.4*var(--u));line-height:1;color:#fff;text-shadow:0 0 calc(.6*var(--u)) #0a1030,0 calc(.2*var(--u)) 0 #0a1030,calc(.2*var(--u)) 0 0 #0a1030,calc(-.2*var(--u)) 0 0 #0a1030}.w1ui .pw .trh.pu{animation:w1trp .5s ease-out}@keyframes w1trp{0%{transform:scale(1)}35%{transform:scale(1.5)}100%{transform:none}}' +
      /* 連續答對：新的字最大、在最上面，以前的疊在下面 */
      '.w1ui .cbt{position:absolute;right:calc(2.4*var(--u));top:calc(20*var(--u));z-index:8;pointer-events:none;display:flex;flex-direction:column;align-items:flex-end;transition:opacity .22s,transform .22s}.w1ui .cbt.out{opacity:0;transform:translateY(calc(-3*var(--u)))}.w1ui .cbt .od{opacity:.86}.w1ui .cbt .nw{text-align:right;transform-origin:100% 50%;animation:w1cbt .26s ease-out both}@keyframes w1cbt{from{opacity:0;transform:scale(1.3)}}@media (orientation:portrait){.w1ui .cbt{right:auto;left:50%;top:calc(34*var(--u));align-items:center;margin-left:calc(-30*var(--u));width:calc(60*var(--u))}.w1ui .cbt .nw{text-align:center;transform-origin:50% 50%}}';
    document.head.appendChild(s);
  }
  function cols(L) { return L.map(function (w) { return '<span class="cw"><b>' + W.wd(w[0]) + '</b><em class="keepsp">' + w[1] + '</em></span>'; }).join(''); }

  /* ===== 一樣寶物：會浮、會擺、後面有魔法陣和光柱 ===== */
  var PT = {}, PG = null, CG = null;
  function tex(k) { var t = PT[k], im; if (t) return t; t = PT[k] = new T.Texture(); t.colorSpace = T.NoColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; im = new Image(); im.onload = function () { t.image = im; t.needsUpdate = true; t.ok = 1; }; im.onerror = function () { E3.fail = (E3.fail || 0) + 1; t.ok = 2; }; im.src = W.root + 'world1/tr/' + k + '.webp'; return t; }
  /* 晚上整個畫面變暗：寶物會自己發光，要跟白天一樣亮 */
  function nightK(g) { var a = g.pp0, b = g.e.pp, f = function (x) { return clamp(Math.pow(x, .9), .8, 3); }; if (!a || !a.ex) return new T.Vector3(1, 1, 1); return new T.Vector3(f(a.ex * a.r / (b.ex * b.tint.r)), f(a.ex * a.g / (b.ex * b.tint.g)), f(a.ex * a.b / (b.ex * b.tint.b))); }
  function Gem(g, k, v) {
    var q = this, d = TR[k]; q.g = g; q.k = k; q.v = v; q.c = d.c[v]; q.s = 0; q.x = q.y = 0; q.z = -.5; q.fl = 0; q.ph = rnd(0, 6); q.a = 1; q.t = tex(k + v); PG = PG || new T.PlaneGeometry(1, 1);
    q.m = W.shm({ tr: 1, nb: 1, side: T.DoubleSide, u: { tP: { value: q.t }, uA: 1, uF: 0, uPh: q.ph, uC: lin(q.c), uL: nightK(g) }, v: 'wp=modelMatrix*vec4(p,1.);', fd: W.INV + 'uniform sampler2D tP;uniform float uA,uF,uPh;uniform vec3 uC,uL;', f: 'vec4 q=texture2D(tP,vUv);float al=q.a*uA;if(al<.004)discard;float sw=smoothstep(.13,0.,abs(vUv.x*.8+vUv.y*.6-mod(uTm*.55+uPh,3.2)+.6));vec3 c=q.rgb+vec3(.30)*sw*q.a;c=mix(c,vec3(1.),uF);gl_FragColor=vec4(w1I(clamp(c,0.,1.))*uL*(1.+uF*1.6),al);' }); q.m.depthTest = false;
    q.o = new T.Mesh(PG, q.m); q.o.frustumCulled = false; q.o.renderOrder = 42; q.o.visible = false; g.e.S.add(q.o);
    /* 光柱 */
    q.bm = W.pm(W.shm({ add: 1, tr: 1, nb: 1, side: T.DoubleSide, u: { uA: 0, uC: lin(q.c) }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uA;uniform vec3 uC;', f: 'float x=abs(vUv.x-.5)*2.,n=texture2D(uN,vec2(vUv.x*.9,vUv.y*.35-uTm*.35)).r;float a=pow(max(0.,1.-x),1.7)*(.35+.9*n)*smoothstep(0.,.12,vUv.y)*pow(1.-vUv.y,.7);gl_FragColor=vec4(uC*a*1.5*uA+vec3(.5)*pow(max(0.,1.-x*1.8),4.)*uA*(1.-vUv.y),clamp(a*uA,0.,1.));' })); q.bm.depthTest = false; q.b = new T.Mesh(PG, q.bm); q.b.frustumCulled = false; q.b.renderOrder = 40; g.e.S.add(q.b);
    q.r = W.spr(g.e, 'cir', d.m[v], { x: 0, y: -999, z: -.7, s: 1, d: 600, g0: 1, g1: 1, a: 0, in: 0, rv: .5, ro: 41 });
  }
  Gem.prototype.up = function (dt, T0) { var q = this, w = Math.sin(T0 * 1.5 + q.ph), s = Math.max(.001, q.s) * (1 + q.fl * .25); q.fl *= Math.pow(.004, dt); q.o.visible = q.s > .01 && !!q.t.ok; q.o.position.set(q.x, q.y + w * .05 * q.s, q.z); q.o.scale.set(s, s, 1); q.o.rotation.set(0, q.spin || w * .32, w * .03, 'YXZ'); q.m.uniforms.uA.value = q.a; q.m.uniforms.uF.value = clamp(q.fl, 0, 1); q.r.q.x = q.x; q.r.q.y = q.y; q.r.q.z = q.z - .1; q.r.q.s = q.s * 1.42; q.r.q.a = q.s > .01 ? (q.ra === undefined ? .8 : q.ra) * q.a : 0; q.b.position.set(q.x, q.y + q.s * .55, q.z - .2); q.b.scale.set(q.s * 1.15, q.s * 2.7, 1); q.bm.uniforms.uA.value = (q.ba || 0) * q.a; };
  Gem.prototype.kill = function () { var q = this; q.g.e.S.remove(q.o); q.g.e.S.remove(q.b); if (q.r.q) q.r.q.off = 1; };

  function pick3(g) { var F = String(g.o.tr || '').split(',').filter(function (k) { return !!TR[k]; }), L = [], i; for (i = 0; i < 3; i++) L.push(F[i] || W.bag('trz', KS, function (k) { return L.indexOf(k) < 0 && F.indexOf(k) < 0; })); return L.map(function (k) { return [k, Math.floor(rnd(0, TR[k].n - .001))]; }); }

  /* ===== 選寶物 ===== */
  P.treasure = function (cb) {
    css(); var g = this, p = g.p, h = g.hero, e = g.e, D = g.H, por = e.W < e.H, L = g.trL || pick3(g), G = L.map(function (a) { return new Gem(g, a[0], a[1]); }), t = 0, ph = 'in', ck = 0, cd = 1, sel = null, u, B = [], hn = null, hi = 0, ht = 0, lamp = null, sp = 0, sn = 0, dead = 0;
    var SX = por ? [.19, .5, .81] : [.375, .617, .86], SY = por ? .365 : .40, R = por ? Math.min(e.W * .155, e.H * .115) : Math.min(e.W * .112, e.H * .175);
    g.trL = null; g.run = 0; p.st = 'mode'; p.vx = p.vy = 0; g.relax(); D.pad.style.display = D.j.style.display = D.pz.style.display = D.co.style.display = 'none'; if (D.en) D.en.style.visibility = 'hidden'; D.nv.classList.remove('on'); g.tip('');
    u = W.el(g.ui, 'trs', '<div class="trti">' + cols([['Choose', '選'], ['one!', '一個！']]) + '</div>');
    G.forEach(function (q, i) { var d = document.createElement('button'), a = TR[q.k]; d.type = 'button'; d.className = 'tc off'; d.style.left = SX[i] * 100 + '%'; d.style.top = (SY * e.H - R * 1.05) / e.H * 100 + '%'; d.style.width = (por ? 31 : 23.6) + '%'; d.style.paddingTop = (R * 2.12).toFixed(0) + 'px'; d.style.setProperty('--gc', q.c); d.innerHTML = '<span class="cd">' + cols(a.w) + '</span><span class="ab">' + a.t + '</span>'; d.addEventListener('pointerdown', function (ev) { ev.preventDefault(); ev.stopPropagation(); W.unlock(); choose(i); }); u.appendChild(d); B.push(d); });
    var poseB = function () { var c = g.cam, as = e.W / e.H, DD = c.D * (as < 1.25 ? Math.min(1.75, 1.25 / as) : 1), a = c.yaw; return [p.x + 2.6 - Math.sin(a) * DD, p.y + c.h + DD * .085, Math.cos(a) * DD, p.x + 2.6 + Math.sin(a) * 1.2, p.y + c.ly, 0, c.fov]; };
    var poseA = function () { var D0 = por ? 11.4 : 8.0, f = 42, hh = D0 * Math.tan(f * PI / 360), hw = hh * e.W / e.H, x = p.x + (por ? 0 : .72 * hw), y = p.y + (por ? .84 : .84) * hh; return [x, y + .7, D0, x, y, 0, f]; };
    g.cam.fn = function (dt) { ck = clamp(ck + dt * cd / .75, 0, 1); var k = ck * ck * (3 - 2 * ck), A = poseA(), C = poseB(), q = A.map(function (v, i) { return lerp(C[i], v, k); }); e.look([q[0], q[1], q[2]], [q[3], q[4], q[5]], q[6], 1); };
    function kill() { if (dead) return; dead = 1; G.forEach(function (q) { q.kill(); }); if (lamp) lamp.kill(); if (u.parentNode) u.parentNode.removeChild(u); g._trs = null; }
    g._trs = { kill: function () { kill(); g.mode = null; g.cam.fn = null; }, G: G, B: B, L: L, choose: function (i) { choose(i); }, ph: function () { return ph; } };
    function choose(i) {
      if (ph !== 'on') return; ph = 'go'; t = 0; sel = G[i]; if (hn && hn.parentNode) hn.parentNode.removeChild(hn); u.firstChild.style.display = 'none'; B.forEach(function (b) { b.classList.add('off'); }); sel.fl = 1.2; sel.x0 = sel.x; sel.y0 = sel.y; sel.s0 = sel.s;
      G.forEach(function (q) { if (q === sel) return; g.e.glows({ x: q.x, y: q.y, z: q.z }, 16, 4, q.c, .3, .6); g.e.sparks({ x: q.x, y: q.y, z: q.z }, 14, 6, q.c, .24); }); N.big(g, TR[sel.k].en.toUpperCase() + '!', { sec: 1.35, y: por ? '56%' : '80%' }); g.nova.face('happy');
    }
    function grab() { /* 寶物飛進主角身體裡 ➜ 發光、換成能力 */
      var k = sel.k; g.tr = k; g.trv = sel.v; g.trN = k === 'shd' ? 3 : 0; h.fl = .9; h.sq = -.18; h.set('win'); e.ring({ x: p.x, y: p.y + 1.1, z: .2 }, 4.2, { c: sel.c, m: .55 }); e.ring({ x: p.x, y: p.y + .1, z: 0 }, 3.4, { c: '#ffe27a', m: .6, rx: 1.35 }); e.sparks({ x: p.x, y: p.y + 1.1, z: .3 }, 40, 9, sel.c, .3); e.glows({ x: p.x, y: p.y + 1.1, z: .2 }, 20, 5, sel.c, .4, .8); e.light({ x: p.x, y: p.y + 1.2, z: 2 }, sel.c, 26, 14, .6); W.fx(e, 'star', { x: p.x, y: p.y + 1.1, z: .4, s: 7, d: .6, rv: 1, a: 1.1 }); if (sel === lamp) { var li = W.el(g.ui, 'trsn', '<span>' + TR[k].t + '</span>'); setTimeout(function () { if (li.parentNode) li.parentNode.removeChild(li); }, 1900); }   /* 選的時候卡片已經寫了能力；只有神燈變出來的那一樣要再寫一次 */
      if (k === 'time') g.left += 60; if (k === 'egg') g.trE = 1; sel.s = 0;
    }
    g.mode = function (dt) {
      t += dt; var i, q, a, b, k; N.camUp(g); p.vx = p.vy = 0; p.look = .38; h.fl *= Math.pow(.01, dt); if (W.sprUp) W.sprUp(e, dt);
      if (ph === 'in') { if (t > 4 || G.every(function (q) { return !!q.t.ok; }) && t > .1) { if (!sn) { sn = 1; t = .1; } } else return h.set('idle'); if (t > 1.15) { ph = 'on'; t = 0; W.say('world1/wa/choose.mp3', null, .9); } }
      G.forEach(function (q, i) {
        a = N.ray(g, SX[i] * e.W, SY * e.H, q.z); b = N.ray(g, SX[i] * e.W + R, SY * e.H, q.z);
        if (ph === 'in' || ph === 'on') { k = ph === 'on' ? 1 : clamp((t - .15 - i * .20) / .42, 0, 1); q.s = Math.abs(b[0] - a[0]) * 2 * (k > 0 ? Math.min(1, .5 + k) : 0); q.x = a[0]; q.y = a[1] + (1 - k) * (1 - k) * 5.5; q.ba = k; if (k >= 1 && !q.dn) { q.dn = 1; q.fl = .9; B[i].classList.remove('off'); e.ring({ x: q.x, y: q.y, z: q.z }, 3.0, { c: q.c, m: .5 }); e.glows({ x: q.x, y: q.y, z: q.z }, 12, 4, q.c, .3, .6); } if (ph === 'on' && Math.random() < dt * 5) e.p(q.x + rnd(-.8, .8) * q.s, q.y - q.s * .5, q.z, 0, rnd(.5, 1.4), 0, rnd(.6, 1.2), rnd(.08, .2), lin(q.c).multiplyScalar(1.3), 0, -.3, .4); }
        else if (q !== sel) { q.s *= Math.pow(.00002, dt); q.ba = 0; }
        q.up(dt, g.t);
      });
      if (ph === 'on') { h.set('idle'); if (t > 2.6 && W.HAND) { if (!hn) { hn = W.el(u, 'hn', W.HAND); hi = -1; ht = t - 2; } if (t > ht + 1.2) { ht = t; hi = (hi + 1) % 3; hn.style.left = SX[hi] * 100 + '%'; hn.style.top = (SY * 100) + '%'; } } if (g.bot && t > .8) choose(Math.floor(rnd(0, 2.99))); return; }
      if (ph === 'go') {
        q = sel; a = N.ray(g, (por ? .5 : .60) * e.W, (por ? .32 : .40) * e.H, q.z); b = N.ray(g, (por ? .5 : .60) * e.W + R * 1.55, (por ? .32 : .40) * e.H, q.z); k = eo(clamp(t / .32, 0, 1));
        if (t < 1.25) { q.x = lerp(q.x0, a[0], k); q.y = lerp(q.y0, a[1], k); q.s = lerp(q.s0, Math.abs(b[0] - a[0]) * 2, k); q.ba = 1 - k * .3; q.x1 = q.x; q.y1 = q.y; q.s1 = q.s; h.set('idle'); if (Math.random() < dt * 30) e.p(q.x + rnd(-1, 1) * q.s * .6, q.y + rnd(-1, 1) * q.s * .5, q.z, rnd(-1, 1), rnd(.4, 2), 0, rnd(.4, .9), rnd(.1, .26), lin(q.c).multiplyScalar(1.4), rnd(0, 1) < .3 ? 3 : 0, 0, .5); }
        else if (q.k === 'lamp' && !lamp) { /* 神燈：打開 ➜ 寶物一直換 ➜ 停下來的那一個就是你的 */
          ph = 'lamp'; t = 0; sp = 0; for (i = 0; i < 18; i++) e.p(q.x + rnd(-.4, .4), q.y + rnd(0, .8), q.z + .1, rnd(-1.4, 1.4), rnd(.8, 3), 0, rnd(.7, 1.3), rnd(.5, 1.1), lin(q.c).multiplyScalar(.8), 2, -.4, .8); q.fl = 1; k = KS.filter(function (k) { return k !== 'lamp' && !G.some(function (x) { return x.k === k; }); }); k = g.o.trl && TR[g.o.trl] ? g.o.trl : k[Math.floor(rnd(0, k.length - .001))]; lamp = new Gem(g, k, Math.floor(rnd(0, TR[k].n - .001))); KS.forEach(function (x) { if (x !== 'lamp') tex(x + '0'); });
        } else { k = clamp((t - 1.25) / .34, 0, 1); q.x = lerp(q.x1, p.x, k * k); q.y = lerp(q.y1, p.y + 1.1, k * k) + Math.sin(k * PI) * .8; q.s = lerp(q.s1, .5, k * k); q.ba = 0; q.ra = 1 - k; q.spin = k * 9; h.set(k > .5 ? 'win' : 'idle'); if (k >= 1) { grab(); ph = 'end'; t = 0; } }
      } else if (ph === 'lamp') {
        q = sel; q.s = lerp(q.s1, q.s1 * .62, eo(clamp(t / .3, 0, 1))); q.y = q.y1 - q.s1 * .56 * eo(clamp(t / .3, 0, 1)); q.ba = 0; q.ra = .4; q.up(0, g.t); lamp.x = q.x1 + q.s1 * .10; lamp.y = q.y1 + q.s1 * .18; lamp.s = q.s1 * .76 * eo(clamp((t - .15) / .25, 0, 1)); a = Math.min(11, Math.floor(eo(clamp((t - .15) / 1.5, 0, 1)) * 12)); if (a !== sp) { sp = a; lamp.fl = .35; } k = KS.filter(function (x) { return x !== 'lamp'; }); lamp.m.uniforms.tP.value = a >= 11 ? lamp.t : (tex(k[a % k.length] + '0').ok === 1 ? tex(k[a % k.length] + '0') : lamp.t); lamp.ba = .8; lamp.up(dt, g.t);
        if (t > 1.75) { lamp.fl = 1; e.ring({ x: lamp.x, y: lamp.y, z: lamp.z }, 4, { c: lamp.c, m: .5 }); q.s = 0; q.up(0, g.t); sel = lamp; G.push(lamp); sel.x0 = sel.x; sel.y0 = sel.y; sel.s0 = sel.s; N.big(g, TR[sel.k].en.toUpperCase() + '!', { sec: 1.35, y: por ? '56%' : '80%' }); ph = 'go'; t = 0; }
      } else if (ph === 'end') {
        h.set(t < .9 ? 'win' : 'idle'); if (t > .75 && cd > 0) { cd = -1; } if (t > 1.6) { kill(); g.mode = null; g.cam.fn = null; g.cam.x = p.x; g.cam.y = p.y; g.cam.vx = 2.6; p.st = 'play'; p.look = undefined; D.pad.style.display = D.j.style.display = D.pz.style.display = D.co.style.display = ''; if (D.en) D.en.style.visibility = ''; g.run = 1; g.clockUI(); g.pwUI(); cb(); }
      }
    };
  };
  /* 開始一局：鏡頭看完世界 ➜ 選寶物 ➜ 出發 */
  var BG = P.begin; P.begin = function () { var g = this; g.tr = null; g.trN = 0; g.trE = 0; g.cbo = 0; if (g._trs) g._trs.kill(); g.trs = g.o.tr === '0' || g.o.tr === undefined ? 0 : 1; if (g.trs) { css(); g.trL = pick3(g); g.trL.forEach(function (a) { tex(a[0] + a[1]); }); } return BG.apply(g, arguments); };
  var TE = P.teach; P.teach = function () { var g = this, a = arguments; if (g.trs && !g._how) { g.trs = 0; return g.treasure(function () { TE.apply(g, a); }); } return TE.apply(g, a); };
  var EN = P.enter; P.enter = function (z) { var g = this; if (g._trs) { g._trs.kill(); if (g.H.en) g.H.en.style.visibility = ''; } if (!g.lapGo) { g.tr = null; g.trN = 0; } if (g._cb && g._cb.parentNode) g._cb.parentNode.removeChild(g._cb); g._cb = null; return EN.call(g, z); };

  /* ===== 能力 ===== */
  /* 左邊的小圖：現在帶著哪一樣寶物 */
  var PU = P.pwUI; P.pwUI = function () { var g = this, d, q; PU.call(g); d = g.H.pw; if (!d) return; q = d.querySelector('.trh'); if (!g.tr) { if (q) d.removeChild(q); return; } if (!q) { css(); q = document.createElement('div'); q.className = 'trh'; q.innerHTML = '<img alt="" src="' + W.root + 'world1/tr/' + g.tr + g.trv + '.webp"><b></b>'; d.appendChild(q); g.hudW = 0; } var n = g.tr === 'shd' ? String(g.trN) : g.tr === 'star' ? '✖2' : ''; if (q.n !== n) { q.n = n; q.lastChild.textContent = n; } };
  function pulse(g) { var q = g.H.pw && g.H.pw.querySelector('.trh'); if (!q) return; q.classList.remove('pu'); void q.offsetWidth; q.classList.add('pu'); }
  /* 盾牌：點錯 3 次不扣血 */
  var DM = P.dmg; P.dmg = function (n) { var g = this, p = g.p, bs = g.mcb || g.mnt && g.mnt.boss; if (!(g.tr === 'shd' && g.trN > 0 && n > 0) || g.hp === undefined || p.st === 'show' || g.vk || g.gi > 0 && !bs || g.shd && g.shield) return DM.call(g, n); g.trN--; pulse(g); g.pwUI(); W.fx(g.e, 'clock', { x: p.x, y: p.y + 1.1, z: .5, s: 4.6, d: .6, rv: 3, a: 1.1, ro: 9 }); g.e.ring({ x: p.x, y: p.y + 1.1, z: .3 }, 3.2, { c: TR.shd.c[g.trv] || '#6ac8ff', m: .45 }); g.e.sparks({ x: p.x, y: p.y + 1.1, z: .4 }, 26, 8, '#bff2ff', .26); g.pop('擋住了！', p.x, p.y + 2.2, 'big'); if (!g.trN) g.after(.8, function () { if (g.tr === 'shd' && !g.trN) { g.tr = null; g.pwUI(); } }); };
  /* 星星：星幣兩倍 */
  var GA = P.gain; P.gain = function (n, q) { return GA.call(this, this.tr === 'star' && n > 0 && !this._pyn ? n * 2 : n, q); };
  var PY = P.pay; P.pay = function (n) { var g = this, r; if (g.tr !== 'star') return PY.call(g, n); g._pyn = 1; r = PY.call(g, n * 2); g._pyn = 0; return r; };
  /* 皇冠：⚡ 滿得更快 */
  if (W.EN) { var GN = W.EN.gain; W.EN.gain = function (D, from, sec, s1, s2) { var n = GN.apply(this, arguments); if (D && D.tr === 'crown') { D.en = Math.min(100, D.en + n * .7); if (!from) D.enV = D.en; } return n; }; }
  /* 魔法鞋子：在空中可以再跳一次；龍蛋：一出發夥伴就變大、讓主角騎 */
  var MV = P.move; P.move = function (dt) {
    var g = this, p = g.p, a = p.aj; MV.call(g, dt); if (p.on) p.aj = 1; /* 站在地上 ➜ 一定可以再跳一次（剛出發、還沒有落地過的時候以前不行）*/ if (g.tr === 'shoe') { if (p.on) g.ajx = 1; else if (a > 0 && !p.aj && p.vy > 0 && g.ajx) { g.ajx = 0; p.aj = 1; } else if (a > 0 && !p.aj && p.vy > 0) { pulse(g); W.fx(g.e, 'feather', { x: p.x, y: p.y + .8, z: -.2, s: 3.6, d: .6, a: 1 }); g.e.ring({ x: p.x, y: p.y, z: 0 }, 2.4, { c: TR.shoe.c[g.trv] || '#ffe27a', m: .4, rx: 1.35 }); } }
    if (g.trE && p.st === 'play' && p.on) { g.trE += dt; if (g.trE > 1.25) { if (g.mount && g.mount(14)) { g.trE = 0; pulse(g); W.fx(g.e, 'star', { x: p.x, y: p.y + 1.2, z: .4, s: 8, d: .7, rv: 1.2, a: 1.2 }); } else if (g.trE > 5) g.trE = 0; } }
  };

  /* ===== 連續答對 ➜ 一句 GOOD!、兩句 GREAT!、三句 SUPER!、四句 WONDERFUL!（星幣雨），再從頭疊 ===== */
  var CB = ['GOOD!', 'GREAT!', 'SUPER!', 'WONDERFUL!'], CC = ['ice', 'gold', 'fire', 'violet'], CN = [5, 10, 15, 20]; W.CBN = CN;
  function tower(g, n) {
    css(); var d = g._cb, i, b; if (d && d.parentNode) d.parentNode.removeChild(d); d = g._cb = W.el(g.ui, 'cbt', ''); for (i = n - 1; i >= 0; i--) { b = W.el(d, i === n - 1 ? 'nw' : 'od', W.TT(CB[i], { c: CC[i], h: i === n - 1 ? 5 : 2.8, nz: i === n - 1 ? 0 : 1 })); }
    W.say('world1/wa/' + N.VO[CB[n - 1]][0] + '.mp3', null, N.VO[CB[n - 1]][2]); g.after(1.25 + n * .12, function () { if (g._cb !== d) return; d.classList.add('out'); g._cb = null; setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 260); });
  }
  W.cbTower = tower;
  var SO = P.slotsOff; P.slotsOff = function (s) {
    var g = this, r = SO.apply(g, arguments), p = g.p; if (!s || !s.done || s.cbd || g.demoQ || g._how || !g.run || g.over) return r; s.cbd = 1;
    if (g.tr === 'heart' && !g.vk && g.heal && g.heal(1)) { pulse(g); g.e.glows({ x: p.x, y: p.y + 1.1, z: .2 }, 18, 4, '#ff6a5a', .35, .8); g.e.ring({ x: p.x, y: p.y + 1, z: .2 }, 2.6, { c: '#ff8a7a', m: .45 }); }
    if (s.miss) { g.cbo = 0; return r; } if (g.vk) return r; g.cbo = (g.cbo || 0) % 4 + 1; if (g.sky || g.trp || p.st === 'show') return r;   /* 天上自己有大字 ➜ 只算連續幾句 */
    tower(g, g.cbo); g.gain(CN[g.cbo - 1], { x: p.x, y: p.y + 1.6 }); if (g.cbo === 4) { g.xcoin(p.x, p.y + 6, 26, 1); W.fx(g.e, 'star', { x: p.x, y: p.y + 1.4, z: .3, s: 8, d: .8, rv: 1, a: 1.1 }); }
    return r;
  };
  var BA = P.bad; P.bad = function (q) { this.cbo = 0; return BA.call(this, q); };
})();
