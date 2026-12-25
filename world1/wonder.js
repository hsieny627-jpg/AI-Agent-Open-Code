/* world1/wonder.js — 《World One》隨時有驚奇（老師 2026-12-25 訊息 42）
   ① 時間倒數；過一次星門 ＝ 同一個地方換一種天色（晨光 ➜ 黃昏 ➜ 星夜 ➜ 極光），怪獸也換一種
   ② 橋做好以後，字和標點飄在橋上：飛起來點 ＝ 唸＋加分，照順序點 ＝ 加倍；其中一個字裡藏著寶箱
   ③ 寶箱：加分、補血、火焰／冰晶／雷電／星河之劍、時光護盾、變巨人
   ④ 掉下去、血扣完 ➜ 神祕地宮：答對才飛得回去，有時候是神祕通道
   ⑤ 12 種驚奇，每一局順序不一樣；🔒 看題目、點字的時候不會出現
   題目：上一局、這一局第一次沒排對的句子，隔一題再出（W.end 存在這台平板）。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, B = W.B, S = W.sh, rnd = U.rnd, el = W.el, P = W.Game.prototype;
  var pickR = function (L) { return L[Math.floor(Math.random() * L.length)]; }, shuf = function (L) { L = L.slice(); for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; };
  var LS = function (k) { try { return localStorage['w1_' + k]; } catch (e) { return ''; } };

  /* ===== 畫面上的字 ===== */
  var CSS = '.w1ui .ww{position:absolute;left:50%;top:22%;z-index:8;pointer-events:none;transform:translateX(-50%);white-space:nowrap;font-size:calc(8.6*var(--u));line-height:1.2;letter-spacing:.05em;color:#ffe27a;text-shadow:0 .015em 0 #fff6cf,0 .035em 0 #c98a22,0 .065em 0 #8a5410,0 .09em 0 #4a2a05,0 0 calc(2.6*var(--u)) rgba(8,20,70,.95),0 0 calc(1*var(--u)) rgba(8,20,70,.9);animation:w1ww 1.7s cubic-bezier(.2,.9,.3,1) both}@keyframes w1ww{0%{opacity:0;transform:translateX(-50%) scale(1.9)}14%{opacity:1;transform:translateX(-50%) scale(.96)}22%{transform:translateX(-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translateX(-50%) translateY(calc(-3*var(--u)))}}' +
    '.w1ui .pw{position:absolute;left:calc(1.2*var(--u));top:calc(20.4*var(--u));z-index:4;display:flex;flex-direction:column;gap:calc(.7*var(--u))}.w1ui .pw div{position:relative;overflow:hidden;font-size:calc(3*var(--u));line-height:1;padding:calc(.8*var(--u)) calc(1.4*var(--u)) calc(1.3*var(--u));border-radius:calc(1.2*var(--u));background:rgba(9,18,50,.82);border:2px solid #e0b25a;color:#fff}.w1ui .pw u{position:absolute;left:0;bottom:0;height:calc(.7*var(--u));background:#ffd23c}';
  function css() { if (document.getElementById('w1w')) return; var s = document.createElement('style'); s.id = 'w1w'; s.textContent = CSS; document.head.appendChild(s); }
  P.wow = function (t) { var g = this, d; css(); if (g._ww && g._ww.parentNode) g._ww.parentNode.removeChild(g._ww); d = g._ww = el(g.ui, 'ww', t); d.style.top = Math.max(g.ui.clientHeight * .21, (g.topY || 0) + 6) + 'px'; setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 1750); };
  P.veil = function (c, a, f, b) { var g = this, w = g.H.wh; w.style.background = c; w.style.transition = 'opacity ' + a + 's'; w.style.opacity = 1; g.after(a + .04, function () { if (f) f(); w.style.transition = 'opacity ' + (b || .6) + 's'; w.style.opacity = 0; setTimeout(function () { w.style.background = '#fff'; }, (b || .6) * 1000 + 60); }); };

  /* ===== 天色：過一次星門換一種（只改最後一步的顏色＋星星、極光，不重新做場景）===== */
  var LAP = [{ n: '晨光浮島' }, { n: '黃昏浮島', ex: .90, sat: 1.05, r: 1.14, g: .84, b: .70 }, { n: '星夜浮島', ex: .62, sat: .98, r: .62, g: .74, b: 1.18, st: 1 }, { n: '極光浮島', ex: .58, sat: 1.04, r: .55, g: .82, b: 1.10, st: 1, au: 1 }];
  function stars(g) {
    if (g.O.sk) return g.O.sk; var m = new T.ShaderMaterial({ uniforms: { uN: { value: E3.noise() }, uTm: S.uTm, uA: { value: 0 }, uU: { value: 0 }, uV: { value: new T.Vector3(1.33, 0, 0) } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999985,1.);}',
      fragmentShader: 'precision highp float;uniform sampler2D uN;uniform float uA,uU,uTm;uniform vec3 uV;varying vec2 v;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}void main(){vec2 p=vec2((v.x-.5)*uV.x,v.y)+uV.yz;float s=0.;for(int i=0;i<3;i++){float fi=float(i),k=15.+fi*fi*6.+fi*9.;vec2 q=p*k,c=floor(q)+fi*37.,f=fract(q)-.5;float r=h(c+5.),a=h(c+19.7);vec2 o=vec2(h(c+1.3),h(c+8.1))-.5;float d=length(f-o*.7);s+=step(.62,r)*(smoothstep(.05+.05*a,0.,d)+.25*smoothstep(.22,0.,d)*a)*(.6+.4*sin(uTm*(1.+3.*a)+a*40.))*(1.25-.3*fi);}float up=smoothstep(.34,.66,v.y);vec3 c=vec3(.82,.92,1.2)*s*up;if(uU>0.){float x=p.x*1.35,n=texture2D(uN,vec2(x*.13+uTm*.010,.31)).r,m=texture2D(uN,vec2(x*.42-uTm*.017,.72)).g,w=texture2D(uN,vec2(x*2.1+uTm*.02,.15)).b;for(int i=0;i<2;i++){float fi=float(i),y0=.56+.11*fi+.24*(n-.5)*(1.-.5*fi)+.045*sin(x*(2.4+fi)+uTm*.22+fi*2.),y=v.y-y0,k=smoothstep(0.,.018,y)*exp(-max(y,0.)*(5.+3.*fi))*(.30+1.2*(fi<.5?m:w));c+=mix(vec3(.10,1.05,.62),vec3(.62,.25,1.15),clamp(y*4.2,0.,1.))*k*(.55+.75*w)*uU*(1.15-.4*fi);}}gl_FragColor=vec4(c*uA,0.);}', transparent: true, depthWrite: false, toneMapped: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor }), o = new T.Mesh(new T.PlaneGeometry(2, 2), m); m.userData.nb = 1; o.renderOrder = -98.5; o.frustumCulled = false; o.visible = false; g.O.G.add(o); return g.O.sk = { o: o, u: m.uniforms };
  }
  P.look1 = function (L) { var g = this, d = g.pp0, pp = g.e.pp, k; if (!d) d = g.pp0 = { ex: pp.ex, sat: pp.sat, vig: pp.vig, r: pp.tint.r, g: pp.tint.g, b: pp.tint.b }; pp.ex = d.ex * (L.ex || 1); pp.sat = d.sat * (L.sat || 1); pp.vig = d.vig; pp.tint.setRGB(d.r * (L.r || 1), d.g * (L.g || 1), d.b * (L.b || 1)); g.day = null; k = stars(g); k.u.uA.value = L.st ? 2.2 : 0; k.u.uU.value = L.au ? 1 : 0; k.o.visible = !!L.st; };

  /* ===== 時間 ===== */
  P.clockUI = function () { var g = this, d = g.H.tm, t = Math.max(0, Math.ceil(g.left)), s = Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); if (!d) d = g.H.tm = el(g.ui, 'tm', W.CLK + '<b></b>'); if (g.tmS !== s) { g.tmS = s; d.lastChild.textContent = s; d.classList.toggle('hu', t <= 30); } };
  /* 時間到：讓學生把這一句做完（最多再 25 秒）*/
  P.timeUp = function () {
    var g = this, s = g.cur; if (g.over) return; if (g.left > -25 && (g.vk || (s && !s.done) || g.t < (g.sayT || 0))) return; g.over = 1; if (s && !s.done && s.q) { g.stat.sen.push({ en: s.q.en, z: s.q.z, t: s.q.t, q: s.q, miss: Math.max(1, s.miss), wr: s.wr || [] }); g.dropSta(s); } if (g.vk) g.climb(1); g.supEnd(); g.wow('時間到！'); CL0.call(g);
  };
  var CL0 = P.clear;
  P.clear = function () { var g = this; g.supEnd(); if (g.run && g.left > 25 && !g.over) return g.nextLap(); g.over = 1; CL0.call(g); };
  P.nextLap = function () {
    var g = this, p = g.p; g.relax(); p.st = 'show'; p.pose = 'win'; p.look = .4; g.tell('great'); W.fx(g.e, 'pillar', { x: p.x, y: p.y + 2.6, z: -.4, s: 8, d: 1.3, a: 1, hold: 1, ro: 9, dt: 1 });
    g.after(1.0, function () { g.veil('#e8f6ff', .4, function () { var hp = g.hp; g.lap++; g.lapGo = 1; g.enter(g.zone); g.lapGo = 0; g.hp = hp; g.hpUI(); p.look = undefined; p.st = 'play'; g.title('WORLD 1', LAP[g.lap % LAP.length].n); }, .9); });
  };

  /* ===== 出哪一題 ===== */
  function findQ(g, en) { var r = null, b = g.o.Q ? { a: g.o.Q } : W1BANK[g.o.g || 3]; Object.keys(b).forEach(function (z) { b[z].forEach(function (x) { [].concat(x).forEach(function (y) { if (y.en === en) r = y; }); }); }); return r; }
  P.pick = function (s) {
    var g = this, u = g.used = g.used || {}, R = g.redo = g.redo || [], L, q, i, b; if (g.demoQ) return g.demoQ; if (s && s.keep) { q = s.keep; s.keep = null; return q; } g.nq = (g.nq || 0) + 1;
    /* 沒排對的：地宮、魔王一定先出；其他的站隔一題出一次 */
    L = R.filter(function (r) { return g.nq - r.n >= 2 || (s && (s.dun || s.last)); }); if (L.length && (s && (s.dun || s.last) || !g.wasR)) { i = L[0]; R.splice(R.indexOf(i), 1); g.wasR = 1; u[i.q.en] = 1; return i.q; } g.wasR = 0;
    b = g.o.Q || W1BANK[g.o.g || 3][1 + (g.lap || 0) % 4]; L = b.filter(function (q) { return !u[q.en]; }); if (!L.length && !g.o.Q) for (i = 1; i < 5; i++) L = L.concat(W1BANK[g.o.g || 3][i].filter(function (q) { return !u[q.en]; })); if (!L.length) { g.used = u = {}; L = b; } if (s && s.dun) { q = L.filter(function (q) { return q.t.length <= 5; }); if (q.length) L = q; } q = pickR(L); u[q.en] = 1; return q;
  };
  /* 排完一句（P.lit ＝ 開始唸整句）：記下來哪些要再出 */
  var LT0 = P.lit; P.lit = function (q) { var g = this, s = g.cur; LT0.call(g, q); g.sayT = g.t + .4 + (q.s || 1.5) + .5; if (g.demoQ || !g.redo) return; g.redo = g.redo.filter(function (r) { return r.q.en !== q.en; }); if (s && s.miss) g.redo.push({ q: q, n: g.nq }); };

  /* ===== 開始一局 ===== */
  var BG0 = P.begin; P.begin = function () { var g = this; BG0.call(g); g.left = g.o.sec || 300; g.run = 1; g.over = 0; g.nq = 0; g.wasR = 0; g.kc = 0; g.deck = []; g.vo = shuf([0, 1, 2, 3]); g.vo.splice(g.vo.indexOf(0), 1); g.vo.unshift(0); g.nb = 0; g.vi = 0; g.redo = g.redoLoad().map(function (en) { var q = findQ(g, en); return q && { q: q, n: -9 }; }).filter(Boolean); css(); if (g.arm) { g.arm(null); g.hero.fly(null); g.wgk = null; } (g.st || []).forEach(function (s) { if (s.bk) s.va = g.vo[g.nb++ % 4]; }); };
  var EN0 = P.enter; P.enter = function (zi) {
    var g = this, z = W.Z[zi], old = LS('seen') === '1', L; if (g.vk) { g.vk.O.G.visible = true; g.vt.G.visible = false; g.O = g.vk.O; g.vk = null; } g.mode = null; if (!g.lapGo) { g.lap = 0; g.run = 0; g.over = 0; } g.supEnd && g.sp && g.supEnd(); (g.chs || []).forEach(function (q) { q.t = 99; }); g.chUp && g.chUp(0); g.signs = []; g.frz = 0; S.uGy.value = 0; if (g.gi) { g.gi = 0; g.hero.big = 0; } g.shd = 0; if (g.shM) g.shM.visible = false; if (g.xc) { g.xc = null; } g.mt = []; if (g.pp0) g.look1(LAP[0]);
    EN0.call(g, zi); if (g._how) return; L = LAP[g.lap % LAP.length]; g.look1(L);
    g.st = g.st.filter(function (s) { return !(s.lap > g.lap); }); if (g.st.some(function (s) { return s.lap; })) g.plats = g.plats.filter(function (q) { if (q.bx > 34 && q.bx < 44) { q.G.parent.remove(q.G); return false; } return true; }); if (g.run) g.st.forEach(function (s) { if (s.bk) s.va = g.vo[g.nb++ % 4]; });
    g.segs = (z.seg || []).map(function (q) { return { a: q[0], b: q[1], on: 0 }; }); if (!g.lap && !old && g.segs[0]) g.segs[0].on = 1; if (!g.vt) setTimeout(function () { if (!g.dead) vault(g); }, 6000);
  };

  /* ===== 橋上的字：飛起來點 ===== */
  P.hitSign = function (x, y) {
    var g = this, p = g.p, b = null, m = 1e9; if (g._how || (p.st !== 'play' && p.st !== 'dash') || (g.cur && !g.cur.done) || !g.plates.length) return 0;
    g.plates.forEach(function (q) { if (!q.on || q.got || !q.sg.visible || !q.s.done || Math.abs(q.sx - p.x) > 17) return; var c = g.e.scr(W.bend(V(q.sx, q.sy, -.95)), 0), r = g.e.scr(W.bend(V(q.sx + q.wm / 2, q.sy, -.95)), 0), k = Math.abs(r.x - c.x) / (q.wm / 2), hw = Math.max(36, Math.abs(r.x - c.x) + 16), hh = Math.max(38, k * q.F * .82 + 10), dx = Math.abs(x - c.x) / hw, dy = Math.abs(y - c.y) / hh; if (dx < 1 && dy < 1 && dx + dy < m) { m = dx + dy; b = q; } });
    if (!b) return 0; b.got = 1; g.signs.push(b); if (p.st === 'play') g.signGo(); return 1;
  };
  P.signGo = function () { var g = this, q = g.signs.shift(); if (!q) return; if (!g.dash(q.sx, q.sy, function () { g.signHit(q); g.signGo(); })) q.got = 0; };
  P.signHit = function (q) {
    var g = this, s = q.s, w = q.w[0], pn = /^[.?!]$/.test(w), n = s.q.t.length, v = pn ? 30 : 10; if ((s.bn || 0) === q.n && q.n) v *= 2; s.bn = q.n + 1; s.bc = (s.bc || 0) + 1; q.lm.uniforms.uG.value = 1; q.pu = 1; q.sT = .55;
    W.fx(g.e, 'star', { x: q.sx, y: q.sy, z: -.2, s: 3.6, d: .4, rv: 1, a: 1 }); g.e.glows({ x: q.sx, y: q.sy, z: 0 }, 14, 4, '#ffd75a', .3, .6); g.pop('+' + g.pay(v), q.sx, q.sy + .8, pn ? 'big' : ''); if (/[a-z]/i.test(w) && g.t > (g.sayT || 0)) W.say(window.W1WA && W1WA[w], null, .8);
    if (q.n === s.ck) { s.ck = -1; g.chest(q.sx + g.p.dir * .4, q.sy + .1, 0); } if (s.bc === n) g.after(.35, function () { g.wow('整句都點到！ ＋' + g.pay(30)); W.fx(g.e, 'clock', { x: g.p.x, y: g.p.y + 1.1, z: -1.4, s: 7, d: 1.0, rv: .8, a: 1, ro: 6 }); });
  };

  /* ===== 寶箱（樣子在 gear.js 的 W.Chest）：跳出來 ➜ 鎖轉開 ➜ 蓋子打開 ➜ 裡面的東西飛出來 ===== */
  P.chest = function (x, y, z, f) { var g = this, q = new W.Chest(g, .01); q.t = 0; q.x = x; q.y = y; q.z = z || .3; q.f = f; g.e.S.add(q.G); (g.chs = g.chs || []).push(q); g.e.ring({ x: x, y: y + .4, z: q.z }, 2.4, { c: '#ffe27a', m: .4 }); W.fx(g.e, 'clock', { x: x, y: y + .4, z: -.7, s: 4.6, d: 1.5, rv: 1.1, a: .9, hold: 1, ro: 6 }); return q; };
  P.chUp = function (dt) {
    var g = this; if (!g.chs || !g.chs.length) return; g.chs = g.chs.filter(function (q) {
      q.t += dt; var t = q.t, k = eo(clamp((t - .40) / .34, 0, 1)), s = 1.32 * Math.max(.001, U.back(clamp(t / .30, 0, 1))) * (1 - ss(1.75, 2.05, t)); if (t > 2.1) { g.e.S.remove(q.G); return false; } q.G.scale.setScalar(Math.max(.001, s)); q.G.position.set(q.x, q.y + .35 * eo(clamp(t / .4, 0, 1)) + Math.sin(t * 5) * .04, q.z); q.G.rotation.y = -.42 + (1 - clamp(t / .4, 0, 1)) * 5; q.open(k);
      if (t > .52 && !q.o) { q.o = 1; W.fx(g.e, 'pillar', { x: q.x, y: q.y + 2.4, z: q.z - .3, s: 5.4, d: 1.1, a: 1, hold: 1, ro: 9 }); W.fx(g.e, 'star', { x: q.x, y: q.y + 1, z: q.z, s: 4.6, d: .5, rv: 1, a: 1.1 }); for (var i = 0; i < 30; i++) g.e.p(q.x + rnd(-.4, .4), q.y + .8, q.z, rnd(-4, 4), rnd(4, 11), rnd(-1, 2), rnd(.7, 1.4), rnd(.14, .36), lin(i % 3 ? '#ffd75a' : '#9ff2ff'), i % 3 ? 3 : 0, 11, .6); if (q.f) q.f(q); else g.reward(q.x, q.y); } return true;
    });
  };

  /* ===== 寶箱裡面 ===== */
  P.shield = function (v) { var g = this, p = g.p, m = g.shM; g.shd = v; if (!m) { m = g.shM = new T.Mesh(new T.SphereGeometry(1, 28, 18), W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin('#39b8ff'), c2: lin('#d8fbff'), uA: 1 }, vd: 'varying vec3 vN,vO;', v: 'vO=p;wp=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);', fd: 'uniform vec3 c1,c2;uniform float uA;varying vec3 vN,vO;', f: 'vec3 E=normalize(cameraPosition-vWp);float f=1.-abs(dot(normalize(vN),E)),a=atan(vO.z,vO.x),g=max(smoothstep(.06,.0,abs(fract(a*2.546)-.5)),smoothstep(.10,.0,abs(fract(vO.y*3.+uTm*.25)-.5)))*.35;float k=pow(f,2.4)*1.1+g*(.25+f)+.05;gl_FragColor=vec4(mix(c1,c2,pow(f,4.))*k*uA,k*.6*uA);' }))); m.renderOrder = 36; m.frustumCulled = false; g.e.S.add(m); } m.visible = !!v; if (!v) { g.e.ring({ x: p.x, y: p.y + 1, z: .3 }, 3, { c: '#9fe8ff', m: .45 }); g.e.sparks({ x: p.x, y: p.y + 1, z: .4 }, 40, 9, '#bff2ff', .34); } };
  P.giant = function (sec) { var g = this, h = g.hero; g.gi = g.gin = sec; h.big = h.big || 1; g.tw(h, 'big', 2.6, .55, U.back); if (!g.cur || g.cur.done) g.tw(g.cam, 'D', 13.4, .8); g.tw(g.cam, 'ly', 2.7, .8); };
  P.small = function () { var g = this, h = g.hero; g.gi = 0; g.tw(h, 'big', 1, .4, null, function () { h.big = 0; }); g.tw(g.cam, 'ly', 1.52, .6); if (!g.cur || g.cur.done) g.tw(g.cam, 'D', g.D0, .8); };
  P.reward = function (x, y) {
    var g = this, L = ['pt'], k; if (!g.el) L = ['wp']; else if (!g.wgk) L = ['wg']; else L.push('wp', 'wp', 'wg'); if (g.hp < 3) L = ['hp']; else if (g.hp < W.HPN) L.push('hp');  if (!g.shd) L.push('shd', 'shd'); if (!g.gi) L.push('big', 'big'); L = L.filter(function (q) { return q !== g.lastR; }); k = g.forceR || pickR(L); g.lastR = k;
    if (k === 'hp') { g.heal(2); g.wow('補血！'); } else if (k === 'wp') g.giveW(g.forceW || g.bgW.take(), x, y); else if (k === 'wg') g.giveF(g.forceF || g.bgF.take(), x, y); else if (k === 'shd') { g.shield(1); g.wow('時光護盾'); } else if (k === 'big') { g.giant(10); g.wow('變巨人！'); } else g.wow('＋' + g.pay(50)); g.nova.face('happy');
  };
  var PAY0 = P.pay; P.pay = function (n) { return PAY0.call(this, n * (this.el ? 2 : 1)); };
  /* 左邊：現在有哪些能力、還剩多久 */
  P.pwUI = function () { var g = this, d = g.H.pw, L = [], k; if (g.el) L.push([W.WP[g.el.k].n + ' ✕2', 1]); if (g.wgk) L.push([W.FW[g.wgk].n, 1]); if (g.shd) L.push(['時光護盾', 1]); if (g.gi > 0) L.push(['巨人', g.gi / g.gin]); k = L.map(function (q) { return q[0]; }).join('|'); if (!d) d = g.H.pw = el(g.ui, 'pw', ''); if (d.k !== k) { d.k = k; d.innerHTML = L.map(function (q) { return '<div>' + q[0] + '<u></u></div>'; }).join(''); } L.forEach(function (q, i) { d.children[i].lastChild.style.width = (q[1] * 100).toFixed(1) + '%'; }); };

  /* ===== 小怪：3 秒內連續打倒 ➜ 連擊；第 3 隻 ＝ 大招（畫面上全部打倒）===== */
  var FD0 = W.Foe.prototype.die; W.Foe.prototype.die = function (b) {
    var f = this, g = f.g, p = g.p; if (f.gold && f.gold < 2) { f.gold = 2; f.m.ht.value = 1.6; f.jp = .7; g.gain(6, { x: f.x, y: f.y + .8 }); g.pop('+' + g.pay(20), f.x, f.y + 1.6, ''); W.fx(g.e, 'star', { x: f.x, y: f.y + .6, z: .3, s: 3.4, d: .4, a: 1 }); g.arc(f.x, f.y + .6, 1.9); return; }
    FD0.call(f, b); if (f.gold) { if (f.ch) f.ch.G.visible = false; g.chest(f.x, f.y + .5, 0); g.supEnd(); return; } if (f.nc) return; g.kc = g.t - (g.kt === undefined ? -9 : g.kt) < 3.4 ? (g.kc || 0) + 1 : 1; g.kt = g.t; if (g.kc === 2) g.pop('2 連擊', f.x, f.y + 1.7, ''); if (g.kc >= 3) { g.kc = 0; g.pop('3 連擊！ +' + g.pay(10), f.x, f.y + 2, 'big'); g.nova3(f.x, f.y); } else if (g.el) g.foes.forEach(function (o) { if (o.on && !o.gold && Math.abs(o.x - f.x) < 7) { o.nc = 1; W.fx(g.e, 'bolt', { x: (o.x + f.x) / 2, y: f.y + .8, z: .3, s: 5, d: .3, r: rnd(0, 6), a: 1 }); g.after(.12, function () { if (o.on) o.die(0); }); } });
  };
  P.nova3 = function (x, y) { var g = this, p = g.p, i; g.ts = .32; g.tw(g, 'ts', 1, .55); g.e.shake(.22); W.fx(g.e, 'clock', { x: p.x, y: p.y + 1.2, z: -1.2, s: 13, d: 1.0, rv: 1.4, a: 1.2, ro: 6 }); W.fx(g.e, 'star', { x: x, y: y + .6, z: .4, s: 9, d: .6, rv: 1, a: 1.2 }); for (i = 0; i < 3; i++) W.fx(g.e, 'slash', { x: x + rnd(-1, 1), y: y + 1 + rnd(-.6, .8), z: .4, s: 7, d: .4, r: rnd(-1, 1), fx: i % 2 ? 1 : -1, a: 1.1 }); g.foes.forEach(function (o) { if (o.on && !o.gold && Math.abs(o.x - p.x) < 15) { o.nc = 1; g.after(.10 + Math.abs(o.x - x) * .02, function () { if (o.on) o.die(0); }); } }); };
  var HU0 = P.hurt; P.hurt = function (x) { var g = this; if (g.p.inv > 0 || g.gi > 0 || g.vk) return; if (g.shd) { g.p.inv = 1; g.shield(0); return; } HU0.call(g, x); g.dmg(1); };

  /* ===== 神祕地宮：老師第 4 關的星空 ===== */
  var VX = 0, VY = -60;
  function vault(g) {
    if (g.vt) return g.vt; var e = g.e, G = new T.Group(), O = g.vt = { G: G, ups: [], cull: [], z: { dust: '#bfd0ff', low: -400, x0: VX - 6.6, x1: VX + 6.6, len: 30 }, isles: [{ userData: { o: { x0: VX - 7.6, x1: VX + 7.6, h: function () { return VY; } } } }], top: function () { return VY; } }, f, keep = g.O;
    var m = O.m = new T.ShaderMaterial({ uniforms: { tA: { value: W.btx('v4') }, uN: { value: E3.noise() }, uTm: S.uTm, uO: { value: new T.Vector4(1, 1, 0, 0) } }, vertexShader: 'uniform vec4 uO;varying vec2 vUv;varying vec2 vS;void main(){vS=uv;vUv=(uv-.5)*uO.xy+uO.zw;gl_Position=vec4(position.xy,.99999,1.);}', fragmentShader: 'precision highp float;uniform sampler2D tA,uN;uniform float uTm;varying vec2 vUv,vS;' + W.INV + 'void main(){vec3 c=texture2D(tA,vUv).rgb;float l=dot(c,vec3(.3,.59,.11)),n=texture2D(uN,vUv*vec2(5.,2.4)+vec2(uTm*.02,uTm*.011)).r;c+=c*smoothstep(.62,.95,l)*(n-.45)*.5;c*=mix(.62,1.,smoothstep(.0,.55,vS.y))*vec3(.94,.96,1.04);gl_FragColor=vec4(w1I(min(c,1.)),1.);}', depthWrite: false, toneMapped: false }); m.userData.nb = 1; var b = new T.Mesh(new T.PlaneGeometry(2, 2), m); b.renderOrder = -99; b.frustumCulled = false; G.add(b);
    f = W.plat(15.6); f.position.set(VX, VY, 0); G.add(f); var p1 = W.puffs([[-6, VY - 1.6, 2.4, 2.8, .7], [-2, VY - 2.2, 2.8, 3.4, .75], [3, VY - 2.0, 2.6, 3.2, .75], [7, VY - 1.5, 2.2, 2.8, .7]], { c1: '#2a2f6e', c2: '#a9a8f0', ro: 6 }); G.add(p1);
    W.prop('crys', function (p) { [[-6.5, -1.7, 1.05, .3], [-5.0, -2.5, .72, -.2]].forEach(function (q) { var c = W.propMesh(e, p, W.PK.blue); c.position.set(VX + q[0], VY - .04, q[1]); c.scale.setScalar(q[2]); c.rotation.y = q[3]; c.em.value = 2.2; G.add(c); }); });
    g.O = O; var d = g.dyn; g.dyn = null; O.gt = new W.Gate(g, VX + 2.9); g.O = keep; g.dyn = d; O.gt.G.position.z = -2.4; O.sl = new T.Mesh(new T.PlaneGeometry(2, 2), W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { t: W.clockT(), c2: lin('#ffb92e'), uA: 1 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec3 c2;uniform float uA;', f: 'vec2 q=(vUv-.5)*2.;float r=length(q),a=uTm*.25;if(r>1.)discard;mat2 M=mat2(cos(a),sin(a),-sin(a),cos(a));float k=texture2D(t,(M*q)*.5+.5).a;float al=k*.95+smoothstep(1.,.2,r)*.10;gl_FragColor=vec4(c2*(k*1.25+.12)*uA,al*uA*.85);' }))); O.sl.scale.setScalar(2.35); O.sl.position.set(VX + 3.25, VY + 3.55, -2.1); O.sl.renderOrder = 6; G.add(O.sl); G.visible = false; e.S.add(G);
    O.ups.push(function (dt) { var A = e.W / e.H, PA = 2.333, z = .92; m.uniforms.uO.value.set(Math.min(1, A / PA) * z, z, clamp(.600 + (g.cam.x - VX) * .006, .3, .7), .54 + clamp((g.cam.y - VY) * .012, -.02, .06)); O.gt.vis(dt, O.open ? 1 : .35); O.sl.material.uniforms.uA.value += ((O.open ? 0 : 1) - O.sl.material.uniforms.uA.value) * Math.min(1, dt * 5); O.sl.scale.setScalar(2.35 * (O.open ? 1.6 - .6 * O.sl.material.uniforms.uA.value : 1)); if (Math.random() < dt * 9) e.p(rnd(-8, 8), VY + rnd(-1, 7), rnd(-3, 1), rnd(-.2, .2), rnd(.2, .7), 0, rnd(1.4, 2.6), rnd(.06, .18), lin(Math.random() < .5 ? '#9fe8ff' : '#e0c8ff'), 0, 0, .3); }); return O;
  }
  P.dropSta = function (s) { var g = this; g.words.slice().forEach(function (q) { g.dropW(q); }); g.words = []; g.dq = []; if (s.bs) { s.bs.kill(); s.bs = g.bs = null; g.bossOff(); g.storm(0, .3); } g.plates = g.plates.filter(function (q) { if (q.s === s) { q.kill(); return false; } return true; }); if (g.H.sq) { g.H.sq.parentNode.removeChild(g.H.sq); g.H.sq = null; g.topY = 0; } g.duel = 0; g.lockT = 0; g.cur = null; g.cam.up = 0; };
  P.onZero = function () { var g = this; if (!g.run || g.over || g.vk) return; g.after(.45, function () { if (!g.vk && !g.over) g.dive('hp'); }); };
  var RS0 = P.resc; P.resc = function () { var g = this; if (g._how || g.demoQ || g.vk || !g.run || g.over) return RS0.call(g); if (g.hp > 0) { g.hp--; g.hpUI(); } g.dive('fall'); };
  /* 掉進去 */
  P.dive = function (why) {
    var g = this, p = g.p, s = g.cur, k, t = 0, ph = 0; if (g.vk) return; if (g.sp) g.supEnd(); if (g.gi) { g.gi = 0; g.hero.big = 0; g.cam.ly = 1.52; } if (s && !s.done) { s.keep = s.q; s.pm = s.miss; s.pw = s.wr; s.on = 0; g.dropSta(s); } g.signs = [];
    k = g.vk = { O: g.O, B: [B.ring, B.tw, B.side, B.drop, B.wa, B.zc], x: p.safe[0], y: p.safe[1], coins: g.coins, foes: g.foes, plats: g.plats, plates: g.plates, st: g.st, trig: g.trig, gate: g.gate, why: why, n: g.hp <= 0 ? 2 : 1 };
    g.relax(); g.tip(''); p.st = 'mode'; p.vx = 0; p.vy = 0; p.on = 0; p.gl = 0; p.ju = p.sl = 0; g.hero.pit = 0; g.hero.set('fall'); g.nova.face('wow'); g.veil('#0a1236', .30, function () { g.inVault(); ph = 1; t = 0; }, .55);
    g.mode = function (dt) { t += dt; if (!ph) { p.vy = Math.max(-19, p.vy - 30 * dt); p.y += p.vy * dt; g.hero.set('fall'); return; } g.hero.set(p.y > VY + 1.1 ? 'glide' : 'land'); p.vy = -5.2; p.y = Math.max(VY, p.y - (p.y > VY + 3 ? 11 : 6.5) * dt); if (Math.random() < .6) g.e.p(p.x + rnd(-.7, .7), p.y + rnd(.8, 1.8), rnd(-.4, .2), 0, rnd(.5, 2), 0, .7, rnd(.12, .3), lin('#9fe8ff'), 0, 0, 1); if (p.y <= VY) { p.on = 1; p.vy = 0; p.lt = .16; p.st = 'play'; g.mode = null; g.hero.sq = .2; g.puff(p.x, VY, 12); g.ask(); } };
  };
  P.inVault = function () { var g = this, p = g.p, O = vault(g), k = g.vk; k.O.G.visible = false; g.O = O; O.G.visible = true; O.open = 0; g.coins = { up: function () { } }; g.foes = []; g.plats = []; g.plates = []; g.st = []; g.trig = []; g.gate = null; B.ring = B.tw = B.side = B.drop = B.wa = B.zc = 0; g.tws = g.tws.filter(function (w) { return w.o !== B; }); p.x = VX - 3.6; p.y = VY + 9; p.dir = 1; B.px = p.x; B.py = VY; g.cam.x = VX - 1; g.cam.y = VY; g.cam.vx = 0; g.cam.D = 10.6; g.cam.up = .9; g.e.C.init = 0; g.nova.x = p.x - 1.6; g.nova.y = VY + 6; g.hero.jumpTo(); g.wow('神祕地宮'); };
  P.ask = function () { var g = this; g.vs = { x: VX - 3.6, r: 99, c: VX + .3, w: 10.2, cc: VX - .2, cp: VX - 2.1, cy: VY, by: VY, y: 2.35, D: 10.6, up: .9, dun: 1, done: 0, after: function () { var k = g.vk; if (!k) return; if (--k.n > 0) g.after(.35, function () { g.ask(); }); else g.climb(); } }; g.station(g.vs); };
  /* 答對了：長出光翅膀飛回去；有時候門打開 ＝ 神祕通道，從前面冒出來 */
  P.climb = function (now) {
    var g = this, p = g.p, k = g.vk, O = g.vt, to = null, t = 0, ph = 0, sec; if (!k) return; if (!now) { L0(); } else back();
    function L0() {
      var a = null, st = 1e9; k.st.forEach(function (s) { if (!s.done) st = Math.min(st, s.x); }); k.O.isles.forEach(function (m) { var q = m.userData.o; if (q.x0 > k.x + 1 && (a === null || q.x0 < a)) a = q.x0; }); if (a !== null && a + 2 < st - 5 && (g.forceP || Math.random() < .45)) to = a + 2.4; if (k.why === 'hp' || g.hp <= 0) { g.hp = W.HPN; g.hpUI(); }
      O.open = 1; O.gt.on = 0; W.fx(g.e, 'star', { x: VX + 3.25, y: VY + 3.5, z: -1.6, s: 8, d: .7, rv: .8, a: 1.1 }); g.e.light({ x: VX + 3, y: VY + 3, z: 1 }, '#9fe8ff', 40, 22, .8); p.st = 'mode'; p.on = 0; p.vx = 0; p.dir = 1; g.wow(to === null ? '飛回去！' : '神祕通道！'); g.nova.face('happy'); g.hero.sw = 0;
      var x0 = p.x, y0 = p.y; g.mode = function (dt) {
        t += dt; if (ph) return; if (to === null) { g.hero.set('glide'); p.vy = 4 + t * 26; p.y += p.vy * dt * Math.min(1, t * 3); p.x += (VX + 1 - p.x) * dt * .8; if (Math.random() < .8) g.e.p(p.x + rnd(-.8, .8), p.y + rnd(0, 1.4), rnd(-.4, .2), 0, rnd(-3, 0), 0, .8, rnd(.14, .36), lin(g.hero.K.fx).multiplyScalar(1.4), 0, 0, 1); if (!sec) { sec = 1; W.fx(g.e, 'pillar', { x: p.x, y: VY + 3.4, z: -.4, s: 8, d: 1.2, a: 1, hold: 1, ro: 9, dt: 1 }); } if (t > .85) { ph = 1; g.veil('#dff4ff', .26, function () { back(); up(); }, .5); } }
        else { var q = clamp(t / .75, 0, 1); q = q * q; g.hero.set('dash'); p.x = lerp(x0, VX + 3.2, q); p.y = lerp(y0, VY + 2.7, q); g.hero.big = Math.max(.12, 1 - q * .88); p.z = lerp(0, -2, q); if (q >= 1) { ph = 1; g.veil('#ffe9a8', .24, function () { g.hero.big = 0; p.z = 0; back(); pop(); }, .5); } }
      };
    }
    function back() { var q = k.B; if (g.H.sq) { g.H.sq.parentNode.removeChild(g.H.sq); g.H.sq = null; g.topY = 0; } g.cur = null; O.G.visible = false; g.O = k.O; g.O.G.visible = true; g.coins = k.coins; g.foes = k.foes; g.plats = k.plats; g.plates = k.plates; g.st = k.st; g.trig = k.trig; g.gate = k.gate; B.ring = q[0]; B.tw = q[1]; B.side = q[2]; B.drop = q[3]; B.wa = q[4]; B.zc = q[5]; g.vk = null; g.cam.up = 0; g.cam.D = g.D0; g.cam.vx = 2.2; p.x = to === null ? k.x : to; p.y = to === null ? k.y - 5 : g.O.top(to) + 1.2; B.px = p.x; B.py = k.y; g.cam.x = p.x; g.cam.y = to === null ? k.y : g.O.top(to); g.e.C.init = 0; g.nova.x = p.x - 2; g.nova.y = p.y + 3; g.hero.jumpTo(); if (now) { p.y = k.y; p.on = 1; g.mode = null; p.st = 'play'; } }
    function up() { t = 0; var y = k.y; p.st = 'mode'; g.mode = function (dt) { t += dt; g.hero.set('glide'); p.vy = 15 - t * 17; p.y += p.vy * dt; if (Math.random() < .8) g.e.p(p.x + rnd(-.7, .7), p.y + rnd(0, 1.4), rnd(-.4, .2), 0, rnd(-3, 0), 0, .7, rnd(.14, .34), lin(g.hero.K.fx).multiplyScalar(1.4), 0, 0, 1); if (p.vy < 0 && p.y < y + 2.2) land(); }; }
    function pop() { var x = p.x, y = p.y; g.portal(x, y + .6); g.xcoin(x + 1, y + 1.6, 12); p.st = 'mode'; t = 0; g.hero.big = .2; g.mode = function (dt) { t += dt; g.hero.big = Math.min(1, .2 + t * 3); g.hero.set('jump'); if (t > .3) { g.hero.big = 0; land(); p.vy = 9; } }; }
    function land() { g.mode = null; p.st = 'play'; p.on = 0; p.vy = 1; p.aj = 1; p.inv = 1.2; p.jh = 0; }
  };
  P.portal = function (x, y) { var g = this; W.fx(g.e, 'clock', { x: x, y: y + .6, z: -.5, s: 5.6, d: 1.3, rv: 2, a: 1.1, hold: 1, ro: 6 }); W.fx(g.e, 'star', { x: x, y: y + .6, z: -.3, s: 5, d: .6, rv: 1, a: 1 }); g.e.ring({ x: x, y: y + .6, z: 0 }, 3, { c: '#ffe27a', m: .5 }); };
  /* 臨時多出來的星輪：從一點噴出來、從天上掉下來 */
  P.xcoin = function (x, y, n, sky) { var g = this, c = g.xc, i, q, k = 0; if (!c) { c = g.xc = new W.Coins(g, [[0, -999, 48, 0]]); c.L.forEach(function (q) { q.on = 0; }); } for (i = 0; i < c.L.length && k < n; i++) { q = c.L[i]; if (q.on) continue; k++; q.on = 1; q.v = 4; q.x = x + (sky ? rnd(-9, 12) : rnd(-.4, .4)); q.y = y + (sky ? rnd(0, 6) : 0); q.vx = sky ? 0 : rnd(-1.5, 6); q.vy = sky ? rnd(-3, 0) : rnd(5, 11); q.fr = 1; q.lf = 0; } };
  P.xcUp = function (dt) { var g = this, c = g.xc; if (!c) return; c.L.forEach(function (q) { if (q.on !== 1) return; q.lf += dt; if (q.fr) { q.vy -= 17 * dt; if (q.vy < -10) q.vy = -10; q.x += q.vx * dt; q.y += q.vy * dt; var y = g.O.top(q.x) + .75; if (q.y < y && y > -900) { if (q.vy < -3) { q.vy *= -.42; q.vx *= .6; q.y = y; } else { q.y = y; q.fr = 0; } } if (q.y < -30) q.on = 0; } if (q.lf > 9) q.on = 0; }); c.up(dt); };

  /* ===== 12 種驚奇：[名字, 幾秒, 開始, 每一格, 結束] ===== */
  /* k ＝ 哪一種彎、v ＝ 彎多少、D ＝ 鏡頭拉多遠、ly ＝ 往上看多少 */
  function warp(k, v, D, ly) { return [function (g, s) { s.b0 = B[k]; g.tw(B, k, v, 1.5); g.far(D, ly); }, null, function (g, s) { g.tw(B, k, s.b0 || 0, 1.2); g.far(); }]; }
  P.far = function (D, ly) { var g = this; g.tw(g.cam, 'D', D || g.D0, 1.3); g.tw(g.cam, 'ly', ly === undefined ? 1.52 : ly, 1.3); };
  var SUP = W.SUP = {
    ring: ['世界捲起來了！', 8].concat(warp('ring', -.110, 14.5, 3.5)), ball: ['變成小星球！', 8].concat(warp('ring', .096, 14.5, .9)), spin: ['世界在旋轉！', 8].concat(warp('tw', .15, 11.5, 2.2)),
    wave: ['大地在跳舞！', 8, function (g) { B.wk = .46; g.tw(B, 'wa', 1.9, 1); g.far(11, 2.2); }, function (g, s, dt) { B.wp += dt * 4.6; }, function (g) { g.tw(B, 'wa', 0, .9); g.far(); }],
    night: ['流星雨！', 9, function (g, s) { var k = stars(g), L = LAP[g.lap % 4], n = LAP[2], d = g.pp0, pp = g.e.pp; k.o.visible = true; g.tw(k.u.uA, 'value', 2.2, .8); if (!L.st) { g.tw(pp, 'ex', d.ex * n.ex, .8); g.tw(pp.tint, 'r', d.r * n.r, .8); g.tw(pp.tint, 'g', d.g * n.g, .8); g.tw(pp.tint, 'b', d.b * n.b, .8); } s.m = .5; }, function (g, s, dt) { s.m -= dt; if (s.m < 0 && g.mt.length < 14) { s.m = rnd(.09, .24); g.mt.push({ x: g.p.x + rnd(0, 19), y: g.p.y + rnd(8.5, 11.5), z: rnd(-5, .4), v: rnd(10, 16), k: rnd(.8, 1.5) }); } }, function (g) { g.tone(1); }],
    rain: ['星輪雨！', 7, function (g, s) { s.m = 0; }, function (g, s, dt) { s.m -= dt; if (s.m < 0) { s.m = .40; g.xcoin(g.p.x + 3.5, g.p.y + 7.2, 8, 1); } }],
    stop: ['時間停住了！', 6, function (g) { g.frz = 1; g.tw(S.uGy, 'value', .94, .35); W.fx(g.e, 'clock', { x: g.p.x, y: g.p.y + 1.2, z: -1.6, s: 12, d: 1.4, rv: .5, a: 1.1, ro: 6 }); g.xcoin(g.p.x + 5, g.p.y + 2.5, 14); }, function (g, s, dt) { var p = g.p; if (Math.abs(p.vx) > 3 && Math.random() < dt * 50) g.e.p(p.x + rnd(-.4, .2), p.y + rnd(.1, 1.8), rnd(-.3, .3), 0, 0, 0, .55, rnd(.14, .34), lin(g.hero.K.fx).multiplyScalar(1.4), 0, 0, .4); }, function (g) { g.frz = 0; g.tw(S.uGy, 'value', 0, .6); }],
    giant: ['變巨人！', 9, function (g, s) { g.giant(8.5); }, null, function (g) { if (g.gi > 0) g.small(); }],
    turbo: ['超級加速！', 6, function (g) { g.O.z.run = 1.6; g.tw(g.cam, 'fov', 57, .5); }, function (g, s, dt) { var p = g.p, i; if (Math.abs(p.vx) > 5) { g.e.pp.rad = Math.max(g.e.pp.rad, .018); for (i = 0; i < 3; i++) g.e.p(p.x - p.dir * rnd(.2, 1.2), p.y + rnd(.1, 1.8), rnd(-.4, .3), -p.vx * .3, rnd(-.4, .4), 0, rnd(.3, .6), rnd(.16, .5), lin(g.hero.K.fx).multiplyScalar(1.5), 0, 0, 1); } if (Math.random() < dt * 40) g.e.p(g.p.x + rnd(-1, 9), g.p.y + rnd(.2, 4), rnd(-2, 1), -14 * g.p.dir, 0, 0, .35, rnd(.05, .14), lin('#dff6ff'), 1, 0, 0); }, function (g) { g.O.z.run = 0; g.tw(g.cam, 'fov', 46, .6); }],
    moon: ['月球重力！', 8, function (g) { g.O.z.grav = .30; g.O.z.jv = 1.75; }, function (g, s, dt) { if (Math.random() < dt * 8) g.e.p(g.p.x + rnd(-6, 10), g.p.y + rnd(0, 5), rnd(-2, 1), 0, rnd(.3, .9), 0, 2, rnd(.08, .2), lin('#cfe4ff'), 0, 0, .2); }, function (g) { g.O.z.grav = 0; g.O.z.jv = 0; }],
    gold: ['抓住黃金甲蟲！', 14, function (g, s) { var f = s.f = new W.Foe(g, ['bug', g.p.x + 4.8, -99, 999, 0, 5.6, { gold: 1 }]); f.dir = 1; f.yw = Math.PI - .42; f.end = s.seg.b + 9; f.ch = new W.Chest(g, .56); f.ch.G.position.set(-.05, .92, 0); f.N.add(f.ch.G); g.foes.push(f); }, function (g, s, dt) { var f = s.f, p = g.p, d = f.x - p.x; if (!f.on) return; f.jp = Math.max(0, (f.jp || 0) - dt); f.sp = f.jp > 0 ? 13 : d < 3.4 ? 9.4 : d < 5 ? 7.6 : d < 9 ? 5.4 : 2; f.dir = 1; if (Math.random() < dt * 26) g.e.p(f.x + rnd(-.5, .3), f.y + rnd(.4, 1.3), rnd(-.2, .4), -1, rnd(.3, 1.6), 0, .6, rnd(.10, .26), lin('#ffd75a'), 3, 0, 1); if (f.x > f.end || g.O.top(f.x) < -900) s.t = 99; }, function (g, s) { var f = s.f; if (f.on) { f.on = 0; f.G.visible = false; W.fx(g.e, 'star', { x: f.x, y: f.y + .6, z: .2, s: 4, d: .5, a: .9 }); } }],
    lift: ['跳上光柱！', 11, function (g, s) { s.x = g.p.x + 8; s.y = g.O.top(s.x); s.m = 0; }, function (g, s, dt) { var p = g.p, i; s.m -= dt; if (s.m < 0) { s.m = .55; W.fx(g.e, 'pillar', { x: s.x, y: s.y + 3.9, z: -.2, s: 9, d: .9, a: .95, hold: 1, ro: 9, dt: 1 }); } for (i = 0; i < 2; i++) g.e.p(s.x + rnd(-.9, .9), s.y, rnd(-.6, .6), 0, rnd(5, 11), 0, rnd(.6, 1), rnd(.12, .34), lin('#9fe8ff'), 0, 0, .2); if (!s.up && Math.abs(p.x - s.x) < 1.1 && p.st === 'play') { s.up = 1; p.vy = 23; p.on = 0; p.aj = 1; p.jh = 1; g.hero.sq = -.25; g.e.ring({ x: p.x, y: p.y + .3, z: 0 }, 3, { c: '#9fe8ff', m: .5 }); W.fx(g.e, 'feather', { x: p.x, y: p.y + 1, z: .3, s: 4.6, d: .9, rv: 2, a: 1 }); for (i = 0; i < 12; i++) { g.xcoin(s.x + 1.6 + i * 1.15, s.y + 6.6 - Math.pow(i - 3, 2) * .055, 1); } g.xc.L.forEach(function (q) { if (q.on === 1 && q.lf === 0) { q.vx = 0; q.vy = 0; q.fr = 0; } }); s.t = Math.min(s.t, 6); } if (p.x > s.x + 16 && s.up) s.t = 99; }]
  };
  /* 顏色變回這一種天色 */
  P.tone = function (sec) { var g = this, L = LAP[g.lap % 4], d = g.pp0, pp = g.e.pp, k = stars(g); g.tw(pp, 'ex', d.ex * (L.ex || 1), sec); g.tw(pp, 'sat', d.sat * (L.sat || 1), sec); g.tw(pp.tint, 'r', d.r * (L.r || 1), sec); g.tw(pp.tint, 'g', d.g * (L.g || 1), sec); g.tw(pp.tint, 'b', d.b * (L.b || 1), sec); g.tw(k.u.uA, 'value', L.st ? 2.2 : 0, sec, null, function () { k.o.visible = !!L.st; }); };
  P.supGo = function (k, seg) { var g = this, q = SUP[k]; if (g.sp) g.supEnd(); g.sp = { k: k, q: q, t: 0, seg: seg }; g.wow(q[0]); if (Math.random() < .6) g.tell('wow'); g.nova.face('wow'); q[2](g, g.sp); };
  P.supEnd = function () { var g = this, s = g.sp; if (!s) return; g.sp = null; if (s.q[4]) s.q[4](g, s); };
  P.supUp = function (dt) {
    var g = this, p = g.p, s = g.sp, i; if (s) { s.t += dt; if (s.q[3]) s.q[3](g, s, dt); if (g.sp && (s.t > s.q[1] || p.x > s.seg.b || (g.cur && !g.cur.done) || g.over)) g.supEnd(); }
    else if (g.run && !g.over && !g.vk && p.st === 'play' && p.on && !(g.cur && !g.cur.done) && g.segs) g.segs.forEach(function (q) { if (q.on || g.sp || p.x < q.a || p.x > q.b - 6) return; q.on = 1; if (!g.deck || !g.deck.length) g.deck = shuf(Object.keys(SUP)); g.supGo(g.o.sup || g.deck.pop(), q); });
    /* 流星：拖著光尾巴掉下來，落地變成星輪 */
    if (g.mt && g.mt.length) g.mt = g.mt.filter(function (m) { var x0 = m.x, y0 = m.y, j; m.x -= m.v * .72 * dt; m.y -= m.v * .70 * dt; for (j = 0; j < 5; j++) g.e.p(lerp(x0, m.x, j / 5), lerp(y0, m.y, j / 5), m.z, m.v * .10, m.v * .10, 0, rnd(.4, .95), rnd(.18, .52) * m.k, lin(j % 2 ? '#bfe6ff' : '#fff2cf').multiplyScalar(1.5), 0, 0, .4); g.e.p(m.x, m.y, m.z, 0, 0, 0, .10, 1.5 * m.k, lin('#ffffff'), 3, 0, 0); var y = g.O.top(m.x); if (m.y < y + .3 || m.y < -8) { if (y > -900) { g.e.sparks({ x: m.x, y: y + .3, z: m.z }, 16, 6, '#bfe6ff', .26); g.e.ring({ x: m.x, y: y + .3, z: 0 }, 1.4, { c: '#bfe6ff', m: .3 }); g.xcoin(m.x, y + .8, 1); } return false; } return true; });
  };

  /* ===== 每一格 ===== */
  var ST0 = P.station; P.station = function (s) { var g = this, d = g._ww; if (d && d.parentNode) d.parentNode.removeChild(d); if (g.sp) g.supEnd(); if (g.gi > 0) g.small(); if (s.last && g.lap === undefined) s.last = 0; ST0.call(g, s); if (!s.dun && s.ck === undefined) s.ck = -2; };
  var SP0 = P.step; P.step = function (dt) {
    var g = this, p = g.p, v = g.H.co.style.display !== 'none' && !g._how, now = Date.now(), re = g.last && g._nw ? Math.min(1, (now - g._nw) / 1000) : dt; g._nw = now;
    if (v !== g.hv) { g.hv = v; ['hp', 'tm', 'pw'].forEach(function (k) { if (g.H[k]) g.H[k].style.display = v ? '' : 'none'; }); } if (v && g.H.tm && g.cur && !g.cur.done && g.hudW !== g.e.W + '|' + g.e.H) { g.hudW = g.e.W + '|' + g.e.H; g.hudR = g.H.hp.offsetLeft + g.H.hp.offsetWidth + 6; g.hudB = g.H.tm.offsetTop + g.H.tm.offsetHeight; }
    if (v && g.run && !g.over) { g.left -= re; g.clockUI(); if (g.left <= 0) g.timeUp(); if (g.gi > 0) { g.gi -= dt; if (g.gi <= 0) g.small(); else g.foes.forEach(function (f) { if (f.on && !f.gold && Math.abs(f.x - p.x) < 1.7 && f.y - p.y < 4) f.die(0); }); } g.pwUI(); }
    SP0.call(g, dt); dt = g.dt; if (g.shd && g.shM) { g.shM.position.set(p.x, p.y + 1.02, p.z || 0); g.shM.scale.setScalar(1.28 * (g.hero.big || 1)); } g.supUp(dt); g.xcUp(dt); g.chUp(dt);
    /* 寶箱藏在哪個字裡：整句排好的那一刻才決定 */
    g.plates.forEach(function (q) { var s = q.s; if (s && s.ck === -2 && s.done) { var n = s.q.t.length - 1; s.ck = Math.floor(Math.random() * n); } });
  };
})();
