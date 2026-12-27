/* world1/fin3.js — 任務結束的立體舞台（老師 2026-12-26 訊息 69：每次任務結束的 4 個步驟）
   老師原話：「比之前已設計好的其他遊戲模式的頒獎典禮：還要更酷、更帥、更震撼、最優質、最有創意、最有質感、最頂級、最秒懂、最璀璨、最華麗、最尊榮、最有 World One 風格」
             「每一次頒獎典禮的風格和配樂必須完全不同」「學生名字旁邊務必呈現：戰士位階勳章」；訊息 89：「光度和亮度必須最輕微且最柔和。嚴禁：頻繁閃爍。嚴禁：刺眼強光」
   ・台上站的 ＝ 那位學生自己的戰士（他選的男生或女生，穿戴自己那一階的武器、戰袍、翅膀、盾牌）
   ・地方 ＝ 老師的畫（world1/sky/），石台、倒影、姿勢 ＝ 升階典禮那一套（rkcer.js 的 RK.C）
   W.FinStage(host, {q, dpr})：舞台、鏡頭、時間表；W.finTop(舞台, 資料, {…}) ＝ 前 10 名典禮。進步之星在 finp.js、四個步驟的流程在 fin.js
   放在 rkcer.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, S = W.sh, B = W.B, el = W.el, RK = W.RK, RG = W.RG, C = RK.C, R = Math.PI / 180, PI = Math.PI, sin = Math.sin, cos = Math.cos, LY = 5;
  function io(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); } function so(x) { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); } function eo(x) { return 1 - Math.pow(1 - clamp(x, 0, 1), 3); } function li(x) { return x; } function ei(x) { return x * x * x; }
  function hot(c, k) { return lin(c).multiplyScalar(k); }
  function pick(A) { return A[Math.floor(Math.random() * A.length)]; }
  function tag(x, no, sk) { if (x) x.traverse(function (y) { if (no || (sk && y.geometry && (y.geometry === sk.hair || y.geometry === sk.face || y.geometry === sk.skin))) y.layers.disable(LY); else if (!(y.material && y.material.defines && y.material.defines.OUTL)) y.layers.enable(LY); }); }

  /* ===== 地方 ===== n 哪一張畫、m 畫的主角在哪裡、o 正面看哪裡（0～1）、z 放大、br 亮度、li 光 [主光色, 強, 天光, 地光, 強, 邊光色]、f 地板石頭、c 主色、dr 空中飄的東西 [顏色, 種類, 一秒幾個, 往下多快] */
  var PL = W.FINPL = {
    stad: { n: 'stad', m: [.50, .50], o: [.50, .47], z: 1.06, li: ['#eef4ff', 2.6, '#86a4dc', '#1c2444', 1.05, '#8fe0ff'], f: '#1a2340', c: '#7fd4ff', dr: [['#9fe0ff', '#ffffff', '#ffe6a8'], 3, 14, -.12] },
    cast: { n: 'cast', m: [.42, .40], o: [.52, .42], z: 1.06, br: .92, li: ['#ffe2b4', 2.7, '#e8a878', '#4a2a1c', 1.05, '#ffc46a'], f: '#3a2618', c: '#ffc45a', dr: [['#ffd98a', '#fff0c8', '#ffb45a'], 0, 12, .30] },
    neon: { n: 'neon', m: [.63, .42], o: [.52, .45], z: 1.06, li: ['#f0e6ff', 2.5, '#8a78e8', '#1c1450', 1.05, '#6ff0ff'], f: '#1a1540', c: '#b48cff', dr: [['#6ff0ff', '#ff9ae8', '#c8b4ff'], 0, 14, .25] },
    volc2: { n: 'volc2', m: [.70, .38], o: [.55, .42], z: 1.06, li: ['#ffe0c4', 2.6, '#b8705a', '#4c160a', 1.05, '#ff9a4a'], f: '#2a1512', c: '#ff9a3c', dr: [['#ff8a3c', '#ffc46a', '#ff5a2a'], 0, 18, .75] },
    auro: { n: 'auro', m: [.72, .40], o: [.45, .42], z: 1.06, li: ['#e8fbff', 2.5, '#78c8e0', '#123a5a', 1.05, '#9affd8'], f: '#143048', c: '#8ff0ff', dr: [['#ffffff', '#c8f4ff', '#9affd8'], 7, 18, -.55] },
    crys3: { n: 'crys3', m: [.65, .42], o: [.55, .42], z: 1.06, li: ['#ffe8fb', 2.5, '#b078d8', '#2c1448', 1.05, '#ff9ae8'], f: '#26163c', c: '#ff9ae8', dr: [['#ff9ae8', '#e0b4ff', '#ffffff'], 3, 14, .12] },
    base: { n: 'base', m: [.50, .36], o: [.50, .40], z: 1.04, li: ['#ffeccc', 2.6, '#8a98b0', '#2a2c38', 1.05, '#8fd8ff'], f: '#22262f', c: '#ffd08a', dr: [['#ffe0a0', '#8fd8ff', '#ffffff'], 0, 12, .30] },
    stage5: { n: 'stage5', m: [.455, .42], o: [.62, .42], z: 1.06, br: .92, li: ['#eef4ff', 2.5, '#90a4c8', '#24304c', 1.0, '#9fd8ff'], f: '#20293a', c: '#9fd0ff', dr: [['#9fd8ff', '#ffffff', '#ffe6a8'], 0, 13, .35] },
    colo: { n: 'colo', m: [.50, .40], o: [.50, .42], z: 1.04, li: ['#fff6e6', 2.8, '#9fb4f0', '#3c3a5c', 1.08, '#ffd97a'], f: '#33324e', c: '#ffe08a', dr: [['#ffe6a0', '#ffffff', '#9fd4ff'], 3, 18, -.16] },
    stage4: { n: 'stage4', m: [.635, .38], o: [.45, .42], z: 1.06, li: ['#eef0ff', 2.5, '#8c9cf0', '#1c2060', 1.05, '#8fe8ff'], f: '#161c40', c: '#bcc8ff', dr: [['#bcd6ff', '#ffffff', '#b8a8ff'], 3, 16, -.10] },
    /* 進步之星：最溫暖、最安靜的地方 */
    moon2: { n: 'moon2', m: [.27, .30], o: [.42, .42], z: 1.04, li: ['#ffe6c4', 2.3, '#6a80b8', '#141c38', 1.0, '#ffb46a'], f: '#141d30', c: '#ffc06a', dr: [['#ffb0a0', '#ff8a7a', '#ffe0c0'], 5, 5, -.40] },
    sanc: { n: 'sanc', m: [.55, .50], o: [.52, .48], z: 1.04, li: ['#fff2d0', 2.4, '#a8b490', '#2c3020', 1.0, '#ffe6a0'], f: '#20281c', c: '#ffe6a0', dr: [['#fff4d0', '#ffffff', '#e8ffd0'], 5, 5, -.35] },
    cloud: { n: 'cloud', m: [.655, .40], o: [.46, .45], z: 1.04, br: .76, li: ['#fff0d8', 2.4, '#ffdccb', '#c79aa6', 1.0, '#fff0c0'], f: '#7a5a50', c: '#ffd9a0', dr: [['#ffe6a8', '#ffffff', '#ffd0d8'], 5, 6, -.35] },
    gard: { n: 'gard', m: [.63, .42], o: [.52, .46], z: 1.04, br: .80, li: ['#fff4d0', 2.3, '#b8d090', '#3c5024', 1.0, '#ffe08a'], f: '#2c3c1c', c: '#ffd98a', dr: [['#ffe6a0', '#ffffff', '#d8ff9a'], 0, 9, .28] },
    sea: { n: 'sea', m: [.63, .44], o: [.48, .45], z: 1.04, br: .84, li: ['#d8fbff', 2.3, '#58b8c8', '#0c3c50', 1.0, '#8ffff0'], f: '#0f3a48', c: '#8ff4ff', dr: [['#c8ffff', '#ffffff', '#9affe8'], 6, 8, .45] },
    stage3: { n: 'stage3', m: [.40, .42], o: [.52, .45], z: 1.04, br: .74, li: ['#fff0c8', 2.3, '#a8c4f0', '#7a6430', 1.0, '#ffe6a0'], f: '#5a4824', c: '#ffe08a', dr: [['#ffffff', '#fff4d0', '#ffe6a0'], 0, 9, .30] }
  };

  /* ===== 樣子 ===== */
  var CSS = '@font-face{font-family:W1H;src:url(' + (W.HDIR || '../../world1/h/').replace(/h\/$/, 'fi/') + 'w1h.woff2) format("woff2");font-weight:900}' +
    '.w1ui.fi{color:#fff;font-weight:900;overflow:hidden}.fi .fv{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;background:#05070f;opacity:0}.fi .hd{font-family:W1H,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;font-weight:900;line-height:1.08;white-space:nowrap}' +
    '.fi .gd{color:#ffd84a;text-shadow:0 .035em 0 #a85a08,0 .07em 0 #6a3404,0 0 .10em #1a0d02,0 .10em .22em rgba(0,0,0,.75)}.fi .wt{color:#fff;text-shadow:0 .05em 0 #20305c,0 0 .12em #0a1230,0 .08em .24em rgba(0,0,0,.8)}' +
    '.fi .fbo{font-style:normal;display:inline-block;width:.62em;height:.92em;margin-right:.12em;vertical-align:-.10em}.fi .fbo svg{width:100%;height:100%;display:block;overflow:visible}' +
    '.fi .fno{font-style:normal;display:inline-flex;align-items:center;justify-content:center;min-width:1.62em;height:1.32em;padding:0 .22em;box-sizing:border-box;border-radius:.34em;background:linear-gradient(180deg,#2c55c4,#0b1a52);border:.09em solid #ffc93a;color:#fff;line-height:1;font-variant-numeric:tabular-nums;text-shadow:none}';
  /* 名字：最寬 m 個中文字的寬度，太長（或英文名字）自己縮小 */
  W.finFit = function (d, m) { d.style.fontSize = ''; var w = d.getBoundingClientRect().width, z = d.offsetWidth ? w / d.offsetWidth : 1, em = parseFloat(getComputedStyle(d).fontSize); w = d.scrollWidth > d.offsetWidth ? d.scrollWidth : w / (z || 1); if (w > m * em) d.style.fontSize = Math.max(.42, m * em / w).toFixed(3) + 'em'; };
  W.finCss = function (id, s) { if (document.getElementById(id)) return; var d = document.createElement('style'); d.id = id; d.textContent = s; document.head.appendChild(d); };

  /* ============================================================ 舞台 ============================================================ */
  W.FinStage = function (host, o) {
    var me = this, k; o = o || {}; me.o = o; if (W.style) W.style(); RK.css(); W.finCss('w1ficss', CSS); me.host = host; me.gl = el(host, 'w1gl'); me.ui = el(host, 'w1ui fi'); me.vl = el(me.ui, 'fv');
    var e = me.e = new E3.Eng(me.gl, { q: o.q, dpr: o.dpr, fd: 0, fog: '#0a1230' }); for (k in B) if (/^(ring|tw|side|drop|wa|zc)$/.test(k)) B[k] = 0; B.px = B.py = 0; if (W.bendUp) W.bendUp();
    if (!W.rim || W.rim.e1 !== e) { W.rim = new T.DirectionalLight('#ffffff', 2.4); W.rim.e1 = e; W.rim.castShadow = false; e.S.add(W.rim, W.rim.target); } W.kd = V(-.55, .6, .6).normalize(); W.rd = V(.6, .42, -.7).normalize(); if (S.uFg) S.uFg.value.w = 0; S.uGy.value = 0; e.key.castShadow = false; e.R.shadowMap.enabled = false; e.key.target.position.set(0, 0, 0);   /* 不算影子：看不出差別，三個人一起站的時候少畫 20 萬個三角形 */
    me.t = 0; me.Q = []; me.TW = []; me.P = []; me.X = []; me.A = []; me.sh = 0; me.sv = 0; me.dk = 0; me.dead = 0; me.n = 0; if (!W.moClip('swu')) W.moAdd('../ft/mf.bin', function () { me.moOK = 1; }); else me.moOK = 1;
    var last = 0; me.raf = function (t) { if (me.dead) return; requestAnimationFrame(me.raf); if (me.pause) { last = 0; return; } var ms = last ? t - last : 16, d = Math.min(.4, ms / 1000), n, i; last = t; e.tune(ms);
      /* 有音樂 ➜ 照音樂走（電腦慢的時候一格走好幾小步，高潮的那一秒才對得上）*/
      if (me.sync) { var a = me.sync(); if (a !== null) d = clamp(d + clamp(a - (me.t - me.syn0), -.012, .20), 0, .45); } n = Math.max(1, Math.ceil(d / .05)); for (i = 0; i < n && !me.dead; i++) me.up(d / n); if (!me.dead && !me.flat) e.render(); }; if (!W.manual) requestAnimationFrame(me.raf);
  };
  var P = W.FinStage.prototype;
  /* 時間表：at（幾秒以後做）、tw（從現在起慢慢變）；gen ＝ 換節目以後，舊的時間表自動作廢 */
  P.at = function (s, f) { this.Q.push({ t: this.t + s, f: f }); };
  P.tw = function (s, d, f, z) { this.TW.push({ t: this.t + s, d: Math.max(.001, d), f: f, z: z || io }); };
  P.cl = function () { this.Q.length = 0; this.TW.length = 0; this.P.length = 0; };
  /* 換地方：畫三層＋會反光的石台 */
  P.place = function (k, r) {
    var me = this, e = me.e, q = me.q = Object.assign({ i: 3, r: r || 6.6, kz: 1 }, PL[k]), l = q.li; if (me.sky) { me.sky.kill(); me.fl.kill(); } me.pk = k;
    e.pp.ex = 1; e.pp.sat = 1.05; e.pp.con = 1.03; e.pp.vig = .12; e.pp.ca = e.pp.rad = e.pp.fl = 0; e.pp.bloom = .36; e.pp.tint.copy(lin('#ffffff')); e.pp.lift.copy(lin('#000000')); e.key.color.copy(lin(l[0])); e.key.intensity = l[1]; e.hem.color.copy(lin(l[2])); e.hem.groundColor.copy(lin(l[3])); e.hem.intensity = l[4]; W.rim.color.copy(lin(l[5])); S.uSc.value.set(.98, .745, .404); S.uAm.value.set(.095, .215, .444);
    me.sky = new C.Sky(e, q); me.fl = new C.Floor(e, q, me.sky); me.fl.u.uC.value.copy(lin(q.c)); me.fl.u.uAl.value = 1; me.fl.u.uFt.value.set(0, 0, 0); me.sky.u.uA.value = q.br || 1; e.S.children.forEach(function (x) { if (x.isLight) x.layers.enable(LY); }); me.light(0);
  };
  /* 開始以前，在黑幕後面先全部畫兩次（圖和材質先送到顯示卡）➜ 出場那一刻不會頓，也不會有一格是黑的。X ＝ 還要先畫的東西 [物件, 位置] */
  var CT = {};
  P.warm = function (X) {
    var me = this, e = me.e, B0 = [], n; ['brs', 'cir', 'comet', 'tsw'].forEach(function (k) { var t = W.shT(k); if (t.ok) e.R.initTexture(t); }); Object.keys(CT).forEach(function (k) { var t = CT[k]; if (t.version && t.image) e.R.initTexture(t); }); if (W.fxOK) e.R.initTexture(W.fxT());
    me.A.forEach(function (x) { B0.push([x.on, x.wg, x.sc]); x.on = 1; x.wg = 1; }); (X || []).forEach(function (z) { z[0].visible = true; if (z[1]) z[0].position.set(z[1][0], z[1][1], z[1][2]); });
    for (n = 0; n < 2; n++) { me.A.forEach(function (x) { x.up(.0001); }); me.X.forEach(function (x) { if (x.up) x.up(.0001); }); me.camUp(); e.render(); }
    me.A.forEach(function (x, i) { x.on = B0[i][0]; x.wg = B0[i][1]; x.sc = B0[i][2]; x.up(.0001); }); (X || []).forEach(function (z) { z[0].visible = false; });
  };
  P.placeOK = function () { var q = PL[this.pk]; return !!q && [0, 1, 2].every(function (i) { return C.tex(q.n + '_' + i).ok; }); };
  P.pre = function (k) { var q = PL[k]; [0, 1, 2].forEach(function (i) { C.tex(q.n + '_' + i); }); };
  P.light = function (a) { W.kd = V(-.55 * cos(a) + .60 * sin(a), .62, .55 * sin(a) + .60 * cos(a)).normalize(); W.rd = V(.60 * cos(a) - .70 * sin(a), .42, -.60 * sin(a) - .70 * cos(a)).normalize(); S.uSn.value.copy(W.kd); if (W.lamp) W.lamp(this.e, 0, .9, 6); this.fl.u.uL.value = W.kd; this.fl.mg.uniforms.uL.value = W.kd; };
  /* 鏡頭：{p 眼睛, l 看哪裡, f 視角, bx by bz 看畫的哪裡、放大, bl 糊多少}；cam(從, 到, 幾秒, 曲線) */
  P.cam = function (a, b, s, z) { this.cs = { a: a, b: Object.assign({}, a, b), t: this.t, d: Math.max(.001, s || .001), z: z || function (x) { return x < 1 ? 1 - Math.pow(1 - x, 1.7) : 1; } }; };
  /* 現在鏡頭在哪裡（接著往下移，不會跳）*/
  P.now = function () { var z = this.cs, x = z.z(clamp((this.t - z.t) / z.d, 0, 1)), a = z.a, b = z.b, r = {}; ['p', 'l'].forEach(function (n) { r[n] = [0, 1, 2].map(function (i) { return lerp(a[n][i], b[n][i], x); }); }); ['f', 'bx', 'by', 'bz', 'bl'].forEach(function (n) { var A = a[n] === undefined ? b[n] : a[n], Z = b[n] === undefined ? A : b[n]; if (A !== undefined) r[n] = lerp(A, Z, x); }); if (r.bl === undefined) r.bl = 0; return r; };
  P.camUp = function () {
    var me = this, e = me.e, c = me.cs, x, a, b, q = me.q, k, p, l, f; if (!c) return; x = c.z(clamp((me.t - c.t) / c.d, 0, 1)); a = c.a; b = c.b; function v(n, d) { var A = a[n] === undefined ? d : a[n], Z = b[n] === undefined ? A : b[n]; return lerp(A, Z, x); } function w(n) { return [0, 1, 2].map(function (i) { return lerp(a[n][i], b[n][i], x); }); }
    p = w('p'); l = w('l'); f = v('f', 38); e.look(p, l, f, 1); me.light(Math.atan2(p[0] - l[0], p[2] - l[2])); e.camUp(.0001, 0);
    /* 舞台往左（sh ＞ 0）或往上（sv ＞ 0）移：畫面整張平移，鏡頭不動 */
    var cm = e.cam[0]; if (Math.abs(me.sh) > .001 || Math.abs(me.sv) > .001) { cm.setViewOffset(1000, 1000, me.sh * 1000, me.sv * 1000, 1000, 1000); cm.aspect = e.W / e.H; cm.updateProjectionMatrix(); /* setViewOffset 會把寬高比改成 1 */ } else if (cm.view && cm.view.enabled) { cm.clearViewOffset(); cm.aspect = e.W / e.H; cm.updateProjectionMatrix(); } cm.updateMatrixWorld(true); me.fl.up(cm);
    k = me.sky.b; k.x0 = q.m[0]; k.y0 = q.m[1]; k.x = v('bx', q.o[0]); k.y = v('by', q.o[1]); k.z = v('bz', q.z || 1.06); k.bl = v('bl', 0); me.sky.up();
  };
  P.up = function (dt) {
    var me = this, e = me.e, j, z, k, q = me.q, d; if (me.dead || !q) return; me.t += dt; S.uTm.value += dt;
    me.Q.sort(function (a, b) { return a.t - b.t; }); while (me.Q.length && me.Q[0].t <= me.t) { z = me.Q.shift(); z.f(); if (me.dead) return; }
    for (j = 0; j < me.TW.length; j++) { z = me.TW[j]; if (me.t < z.t) continue; k = clamp((me.t - z.t) / z.d, 0, 1); z.f(z.z(k)); if (k >= 1) z.off = 1; } me.TW = me.TW.filter(function (x) { return !x.off; });
    me.A.forEach(function (a) { a.up(dt); }); me.P.forEach(function (p) { if (!p.off) p.up(dt); }); me.P = me.P.filter(function (p) { return !p.off; }); me.X.forEach(function (x) { if (x.up) x.up(dt); });
    if (me.tick) me.tick(dt); me.camUp();
    /* 空中慢慢飄的光點、花瓣、雪 */
    d = q.dr; me.n += dt * d[2] * (me.drK === undefined ? 1 : me.drK) * (e.q > 1 ? 1 : .5); while (me.n > 1) { me.n--; e.p(rnd(-6.5, 6.5), d[3] < 0 ? rnd(2.6, 6.0) : rnd(-.2, 1.6), rnd(-5, 3.0), rnd(-.25, .25), d[3] * rnd(.7, 1.3), rnd(-.15, .15), rnd(3.2, 5.5), d[1] === 5 ? rnd(.10, .18) : rnd(.05, .13), hot(pick(d[0]), d[1] === 5 ? .85 : 1.05), d[1], 0, .05); }
    W.fxUp(e, dt); W.sprUp(e, dt); e.step(Math.max(dt, .0001)); e.pp.bloom = .36; e.pp.fl = 0; e.C.sh = 0;
  };
  /* 整個畫面慢慢變暗、變亮（0～1；不是閃）*/
  P.dim = function (to, s, d) { var me = this, a = me.dk; me.tw(s || 0, d || .8, function (k) { me.dk = lerp(a, to, k); me.vl.style.opacity = me.dk.toFixed(3); }); };
  P.scr = function (x, y, z) { return this.e.scr(V(x, y, z)); };
  P.wave = function (c, s) { var u = this.fl.u; if (c) u.uC.value.copy(lin(c)); this.tw(0, s || 1.6, function (k) { u.uP.value = k; }, li); };
  P.glow = function (x, y, z, n, c, v, sz, lf) { this.e.glows({ x: x, y: y, z: z }, this.e.q > 1 ? n : Math.round(n / 2), v || 2.2, c, sz || .22, lf || 1.3); };
  P.clearX = function () { var me = this; me.cl(); me.X.forEach(function (x) { if (x.kill) x.kill(); }); me.X = []; me.A.forEach(function (a) { a.kill(); }); me.A = []; (me.e.fxL || []).forEach(function (x) { if (x.q) { x.q = null; x.o.visible = false; } }); (me.e.spL || []).forEach(function (x) { if (x.q) { x.q = null; x.o.visible = false; } }); me.tick = null; me.sh = me.sv = 0; me.dk = 0; me.vl.style.opacity = 0; };
  P.kill = function () { if (this.dead) return; this.clearX(); this.dead = 1; if (this.sky) { this.sky.kill(); this.fl.kill(); } this.e.kill(); if (this.gl.parentNode) this.gl.parentNode.removeChild(this.gl); if (this.ui.parentNode) this.ui.parentNode.removeChild(this.ui); };

  /* ============================================================ 台上的戰士（學生自己的那一位）============================================================
     q ＝ {who 'b24'|'b25', rk 0～6}；on ＝ 看得到；x y z yaw；sc ＝ 大小（出場的時候從光裡慢慢變大）*/
  W.FinAct = function (st, q) {
    var me = this, e = st.e, h = me.h = new W.Hero(e, { who: q.who }), rk = me.rk = clamp(q.rk | 0, 0, 6), gr = RG[rk], ps = null, wt = [C.ST[rk], .001], AM = null, SF = null; me.st = st; me.q = q; me.on = 0; me.x = me.y = me.z = me.yaw = 0; me.sc = 1; me.hy = 0; me.hv = 0; me.wg = 0;
    h.onSword = null; h.dress(rk); h.fist = 1; h.swF = 1; h.wgF = 0; st.A.push(me);
    /* 動作的資料還沒下載好 ➜ 先記下來 */
    function mk() { if (ps || !W.moBones()) return ps; ps = me.ps = new C.Pose(h); h.fi = ps; h.set('ft', 1); ps.go(wt[0], .001); return ps; }
    me.go = function (p, s) { if (mk()) ps.go(p, s); else wt = [p, s]; }; mk();
    /* 武器、盾牌、戰袍、翅膀全部下載好、穿上了，才算準備好（不可以先穿便服站出來，過一下才換衣服）*/
    var nd = 0, male = !!(W.WHO[q.who] || {}).male; function need(f) { nd++; var d = 0; f(function () { if (d) return; d = 1; nd--; }); } if (gr.wk) need(function (c) { W.prop(gr.wk, c); }); if (gr.sh) need(function (c) { W.prop(gr.sh, c); }); if (gr.rb && W.robeLoad) need(function (c) { W.robeLoad(W.rgRobe(rk, male), c); });
    me.ready = function () { return !!(ps && h.real && h.rig && h.dsR === h.rig && !nd && (!gr.rb || h.robe)); };
    /* 自己那一階的站姿：武器、盾牌朝對的方向 */
    me.stand = function (s) { me.go(C.ST[rk], s || .5); h.swF = 1; h.fist = 1; h.air = rk === 3 ? 1 : 0; var a = me.hv; st.tw(0, .9, function (k) { me.hv = lerp(a, rk === 3 ? .22 : 0, k); }); AM = C.SA[rk] ? { l: C.SA[rk], k: 0 } : null; if (AM) st.tw(.05, Math.max(.05, (s || .5)), function (k) { AM.k = k; }); if (gr.sh && !SF) { SF = { a: 0, k: 0, s: 1.04 }; st.tw(0, .9, function (k) { SF.k = k; }, so); } me.wings(rk > 2 ? 1 : 0, 1.1); };
    me.wings = function (to, s) { var a = me.wg; if (!gr.fw) return; st.tw(0, s || 1, function (k) { me.wg = lerp(a, to, k); }, so); };
    me.free = function () { AM = null; };
    me.up = function (dt) {
      if (!mk()) { h.up(Math.max(dt, .0001), 0, 0); h.root.visible = false; return; } ps.dt = dt; var v = me.on && h.real && h.rig, cp = h.robe && h.robe.cp; h.x = me.x; h.y = me.y + me.hy + (me.hv ? me.hv + sin(st.t * 1.5 + me.x) * .035 : 0); h.z = me.z; h.yaw = me.yaw; if (!v) { h.yo = undefined; } h.wgF = me.wg; h.big = me.sc === 1 ? 0 : me.sc; h.noHo = !v || me.nh; h.up(Math.max(dt, .0001), 0, 0); h.root.visible = !!v; if (me.noW && h.swd) { h.swd.visible = false; if (h.swd.m2) h.swd.m2.visible = false; } if (cp) { cp.o.visible = !!v; if (!v) cp.init = 0; }
      if (h.hoM && !v) h.hoM.o.visible = false; if (!v) { if (h.tr) h.tr.cut(); return; } if (me.tg !== h.rig || me.tr !== h.robe || me.ts !== h.swd || me.tw2 !== h.wings || me.tsh !== h.shG) { me.tg = h.rig; me.tr = h.robe; me.ts = h.swd; me.tw2 = h.wings; me.tsh = h.shG; me.rf = -1; }
      /* 倒影：看得到的才畫（0 腳的倒影都在畫面外面、1 只看得到腳和衣服、2 連頭都看得到）*/
      var rf = e.scr(V(me.x, .12 - h.y, me.z), 0).y > e.H * 1.02 ? 0 : e.scr(V(me.x, -1.3 - h.y, me.z), 0).y > e.H * 1.02 ? 1 : 2; if (rf !== me.rf) { me.rf = rf; tag(h.root, !rf, rf < 2 && h.rig.c.G); if (cp) tag(cp.o, !rf); }
      if (AM || SF) { h.root.updateMatrixWorld(true); C.aimW(h, gr, AM); C.aimS(h, SF); }
    };
    me.kill = function () { h.root.visible = false; e.S.remove(h.root); if (h.robe && h.robe.cp) e.S.remove(h.robe.cp.o); if (h.hoM) h.hoM.kill(); if (h.rig) { h.rig.kill(); if (h.ck) h.ck.kill(); if (h.gls) h.gls.kill(); if (h.gho) h.gho.kill(); } if (h.tr && h.tr.o) e.S.remove(h.tr.o); };
  };

  /* ============================================================ 頒獎台：六角石柱，金邊，正面一塊金色數字 ============================================================ */
  /* 正面的金色數字＋兩邊的桂冠葉子（自己畫的，不是圖檔）*/
  function numT(n) {
    var c = document.createElement('canvas'), x, i, k, sd; c.width = 512; c.height = 256; x = c.getContext('2d'); function gold(y0, y1) { var g = x.createLinearGradient(0, y0, 0, y1); [[0, '#fff6cf'], [.44, '#ffd257'], [.52, '#e08a12'], [.60, '#f0a11c'], [1, '#ffe49a']].forEach(function (z) { g.addColorStop(z[0], z[1]); }); return g; }
    x.lineJoin = x.lineCap = 'round'; for (sd = -1; sd < 2; sd += 2) { x.save(); x.translate(256, 132); x.scale(sd, 1); x.strokeStyle = '#d9962a'; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 112, .18 * PI, .5 * PI - .12); x.stroke(); x.beginPath(); x.arc(0, 0, 112, -.30 * PI, .20 * PI); x.stroke();
      for (i = 0; i < 7; i++) for (k = -1; k < 2; k += 2) { var a = lerp(.43, -.31, i / 6) * PI, q = lerp(1.08, .70, i / 6); x.save(); x.translate(cos(a) * 112, sin(a) * 112); x.rotate(a + k * .74); x.scale(q, q); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(15, -10, 15, -36, 0, -56); x.bezierCurveTo(-13, -34, -11, -12, 0, 0); x.fillStyle = gold(-56, 0); x.fill(); x.lineWidth = 2; x.strokeStyle = 'rgba(90,46,4,.8)'; x.stroke(); x.restore(); } x.restore(); }
    x.font = '900 178px "Inter Display",Inter,"Arial Black",Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineWidth = 20; x.strokeStyle = '#3a1c02'; x.strokeText(n, 256, 196); x.fillStyle = gold(62, 198); x.fillText(n, 256, 196); x.lineWidth = 2.5; x.strokeStyle = 'rgba(255,250,222,.85)'; x.strokeText(n, 256, 196); var t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.anisotropy = 4; return t;
  }
  /* 同一個桂冠數字，給名牌用（網頁的圖）*/
  var WR = {}; W.finWreath = function (n) { return WR[n] || (WR[n] = numT(n).image.toDataURL('image/png')); };
  W.FinPodium = function (st, L) {
    var me = this, e = st.e, G = me.G = new T.Group(), q = st.q, M = me.M = []; me.L = L; me.k = 0;
    L.forEach(function (p, i) {
      var r = p.r, h = p.h, pr = [[0, h], [r - .045, h], [r - .012, h - .014], [r, h - .034], [r, h - .062], [r - .014, h - .078], [r - .040, h - .084], [r - .040, .128], [r - .016, .118], [r + .004, .096], [r + .012, .066], [r + .048, .054], [r + .056, .040], [r + .056, 0]], P = [], N = [], X = [], j, k, a0, a1, s = 6;
      for (j = 0; j < s; j++) { a0 = (j - .5) / s * TAU; a1 = (j + .5) / s * TAU; for (k = 0; k < pr.length - 1; k++) { var A = pr[k], Z = pr[k + 1], c = [[A[0], A[1], a0], [Z[0], Z[1], a0], [Z[0], Z[1], a1], [A[0], A[1], a1]].map(function (z) { return V(sin(z[2]) * z[0], z[1], cos(z[2]) * z[0]); }), n = V().subVectors(c[1], c[0]).cross(V().subVectors(c[2], c[0])); if (n.lengthSq() < 1e-9) n = V(0, 1, 0); n.normalize(); if (k === 0) n.set(0, 1, 0); [0, 1, 2, 0, 2, 3].forEach(function (w) { P.push(c[w].x, c[w].y, c[w].z); N.push(n.x, n.y, n.z); var sd = w === 0 || w === 1 ? 0 : 1; X.push(sd, k); }); } }
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(X, 2));
      var m = W.shm({ side: T.DoubleSide, u: { uF: lin(q.f), uKc: hot(q.li[0], .55 + q.li[1] * .16), uSk: hot(q.li[2], .55), uL: { value: W.kd }, uC: { value: lin(q.c) }, uG: { value: 0 }, uR0: r, uH: h, tN: numT(p.n), uUp: { value: 0 }, uNs: p.ns || .72 }, vd: 'uniform float uUp;varying vec3 vN,vO;', v: 'vO=p;vN=normalize(mat3(modelMatrix)*normal);wp=modelMatrix*vec4(p,1.);', fd: W.GOLD + 'uniform vec3 uF,uKc,uSk,uL,uC;uniform float uG,uR0,uH,uNs;uniform sampler2D tN;varying vec3 vN,vO;' + W.inv({ ex: 1, sat: 1.05, con: 1.03 }),
        f: 'if(vWp.y<-.004)discard;vec3 N=normalize(vN),E=normalize(cameraPosition-vWp);if(dot(N,E)<0.)N=-N;float k=floor(vUv.y+.5);float gold=1.-step(abs(k-6.),.5)-step(k,.5);gold=clamp(gold,0.,1.);float am=mod(atan(vO.x,vO.z)+.5236,1.0472)-.5236;/* 平平的面也有一點弧度：反光從左到右慢慢變，像真的金屬 */vec3 tx=normalize(cross(vec3(0.,1.,0.),N)+vec3(1e-4,0.,0.));if(abs(N.y)<.95)N=normalize(N+tx*sin(am)*.62*sign(dot(tx,vec3(cos(atan(vO.x,vO.z)),0.,-sin(atan(vO.x,vO.z))))));vec3 c;' +
          'float n=texture2D(uN,vO.xz*.21+vO.y*.17).r,n2=texture2D(uN,vO.xy*.55+vO.z*.4+.3).g,ve=pow(1.-abs(n*2.-1.+(n2-.5)*.7),12.);float d=dot(N,uL)*.5+.5;' +
          'vec3 st=uF*(.55+.9*n2)*(.45+.95*d)+(uF*1.7+.06)*ve*.5;float fr=pow(1.-max(dot(N,E),0.),4.);st=st*uKc+uSk*(fr*.55+.10*max(N.y,0.));' +
          /* 上面一圈一圈的金線 */ 'float top=step(.5,N.y)*(1.-step(.5,k));float a=atan(vO.x,vO.z),hx=cos(mod(a+.5236,1.0472)-.5236)*length(vO.xz)/(uR0*.866);float w=fwidth(hx)*1.4;float gl=(smoothstep(.012+w,.012,abs(hx-.80))+smoothstep(.006+w,.006,abs(hx-.70))+smoothstep(.006+w,.006,abs(hx-.34)))*top;' +
          'vec3 gd=w1Gold(N,E,uL,.30);gd*=.80+.34*n2;gd*=gd*.42+.52;float ed=(.5236-abs(am))*length(vO.xz),ew=fwidth(ed);float eg=smoothstep(.010+ew,.002,ed);c=mix(st,gd*uKc*.60,clamp(gold+gl*.9,0.,1.));c+=uKc*vec3(1.,.84,.50)*eg*gold*(1.-top)*.30;c+=(uSk+uC*.12)*(eg*.34+exp(-ed*ed*900.)*.10)*(1.-gold)*(1.-top);c+=uC*top*exp(-hx*hx*2.2)*uG*.55;c+=uC*gl*uG*.5;' +
          /* 正面的金色數字 */ 'if(abs(am)<.5236&&vO.z>0.&&abs(vO.x)<uR0*.5&&gold<.5&&top<.5&&vO.z>uR0*.80){float s=min((uH-.21)*1.02,uNs);vec2 z=vec2(vO.x/(s*2.)+.5,(vO.y-(uH*.5+.022))/s+.5);if(z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.){vec4 t=texture2D(tN,z);t.rgb*=t.rgb;c=mix(c,t.rgb*1.05*(.85+.35*uG),t.a);}}gl_FragColor=vec4(c,1.);' });
      m.extensions.derivatives = true; var o = new T.Mesh(g, m); o.position.set(p.x, 0, p.z); o.receiveShadow = false; o.castShadow = false; o.layers.enable(LY); G.add(o); p.m = m; p.o = o; M.push(m);
      /* 腳下的影子、台子旁邊的影子 */
      var bl = new T.Mesh(new T.PlaneGeometry(r * 3.4, r * 3.0).rotateX(-PI / 2), W.shm({ tr: 1, v: 'wp=modelMatrix*vec4(p,1.);', f: 'float d=length(vUv-.5)*2.;gl_FragColor=vec4(0.,0.,0.,.62*pow(max(0.,1.-d),1.4));' })); bl.position.set(p.x, .006, p.z); bl.renderOrder = -40; G.add(bl); p.bl = bl; var f2 = p.sd = new T.Mesh(new T.PlaneGeometry(1.5, 1.1).rotateX(-PI / 2), W.shm({ tr: 1, u: { uA: { value: 0 } }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uA;', f: 'float d=length((vUv-.5)*vec2(2.,2.2));gl_FragColor=vec4(0.,0.,0.,uA*pow(max(0.,1.-d),1.3));' })); f2.position.set(p.x, h + .006, p.z); f2.renderOrder = -30; G.add(f2);
    });
    e.S.add(G); st.X.push(me);
    me.up = function () { M.forEach(function (m) { m.uniforms.uL.value = W.kd; }); L.forEach(function (p) { var a = p.act, h = a && a.on ? clamp(1 - (a.hy + a.hv) * .8, 0, 1) : 0; p.sd.material.uniforms.uA.value = .6 * h; var u = p.up === undefined ? 1 : p.up; p.o.position.y = -(1 - u) * (p.h + .02); p.o.visible = p.sd.visible = u > .004; p.bl.visible = u > .02; p.bl.material.opacity = 1; p.sd.position.y = p.h + .006 + p.o.position.y; }); };
    me.lit = function (i, to, s) { var u = L[i].m.uniforms.uG, a = u.value; st.tw(0, s || 1, function (k) { u.value = lerp(a, to, k); }); };
    me.kill = function () { e.S.remove(G); M.forEach(function (m) { m.uniforms.tN.value.dispose(); m.dispose(); }); G.traverse(function (x) { if (x.geometry) x.geometry.dispose(); }); };
  };

  /* ============================================================ 戰士卡（第 10～4 名）：立體的金框卡片，會轉 ============================================================ */
  function cardT(n) { var t = CT[n]; if (t) return t; t = CT[n] = new T.TextureLoader().load((W.HDIR || '').replace(/h\/$/, 'rk/') + n + '.webp', undefined, undefined, function () { E3.fail = (E3.fail || 0) + 1; CT[n].bad = 1; }); t.colorSpace = T.NoColorSpace; t.anisotropy = 4; return t; }
  W.finCardT = cardT;
  /* 這幾個人的卡片都下載好了嗎（沒有等 ➜ 卡片轉出來是黑的）*/
  W.finCards = function (R) { return R.map(function (r) { return cardT('c' + r.who.slice(1) + '_' + clamp(r.k | 0, 0, 6)); }).every(function (t) { return !!(t.image && (t.image.width || t.image.naturalWidth)) || t.bad; }); };
  W.FinCard = function (st, who, rk) {
    var me = this, e = st.e, w = 1.5, h = 2, d = .07, sh = new T.Shape(), r = .10, a = w / 2 + .06, b = h / 2 + .06, g, m, fm; me.G = new T.Group(); sh.moveTo(-a + r, -b); sh.lineTo(a - r, -b); sh.quadraticCurveTo(a, -b, a, -b + r); sh.lineTo(a, b - r); sh.quadraticCurveTo(a, b, a - r, b); sh.lineTo(-a + r, b); sh.quadraticCurveTo(-a, b, -a, b - r); sh.lineTo(-a, -b + r); sh.quadraticCurveTo(-a, -b, -a + r, -b);
    g = new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2, curveSegments: 5 }).translate(0, 0, -d / 2); fm = W.shm({ side: T.DoubleSide, u: { uL: { value: W.kd }, uC: lin(RK.L[rk].c) }, vd: 'varying vec3 vN,vO;', v: 'vO=p;vN=normalize(mat3(modelMatrix)*normal);wp=modelMatrix*vec4(p,1.);', fd: W.GOLD + 'uniform vec3 uL,uC;varying vec3 vN,vO;', f: 'vec3 N=normalize(vN),E=normalize(cameraPosition-vWp);if(dot(N,E)<0.)N=-N;vec3 c=w1Gold(N,E,uL,.4)*.72;float bk=step(vO.z,0.)*step(.6,abs(vN.z));vec2 q=abs(vO.xy)/vec2(.81,1.06);float in1=step(max(q.x,q.y),.92);float s=length(vO.xy);c=mix(c,vec3(.02,.03,.09)+uC*(.20*exp(-s*s*2.)+.35*smoothstep(.02,.0,abs(s-.42))),bk*in1);gl_FragColor=vec4(c,1.);' }); me.G.add(new T.Mesh(g, fm));
    m = me.m = W.shm({ u: { t: cardT('c' + who.slice(1) + '_' + rk), uS: { value: -1 } }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uS;' + W.inv({ ex: 1, sat: 1.05, con: 1.03 }), f: 'vec3 c=texture2D(t,vUv).rgb;c=c*(c*(c*.305306011+.682171111)+.012522878);float s=vUv.x*.8+vUv.y*.6-uS;c+=vec3(1.,.95,.8)*exp(-s*s*90.)*.20;gl_FragColor=vec4(w1I(c),1.);' }); var p = new T.Mesh(new T.PlaneGeometry(w, h), m); p.position.z = d / 2 + .034; me.G.add(p); tag(me.G); e.S.add(me.G); me.G.visible = false; st.X.push(me);
    me.up = function () { fm.uniforms.uL.value = W.kd; }; me.kill = function () { e.S.remove(me.G); g.dispose(); p.geometry.dispose(); fm.dispose(); m.dispose(); };
  };
})();
