/* world1/roam.js — 《World One》四面八方自由跑（老師 2026-12-26 訊息 68「360 度全方位的行動方式在遊戲場景中四處遨遊和走動」、70「甲 要」、77 的 52～55 號圖）
   手指往哪裡拖，主角就往哪裡跑；鏡頭跟著轉 ➜ 點亮 5 盞燈（數英文 ONE! TWO!…）➜ 英文字圍在主角四周，點對一個 ➜ 往那個方向衝過去斬，整個世界跟著轉
   ➜ 第二次：機械甲蟲從四面八方衝過來，HIT 6 ROBOTS! ➜ 再一句 ➜ 拱門打開，跑進去。
   做法：主角和鏡頭不動，整個世界繞著主角轉、往後移（WR ＝ 世界；S ＝ 主角在世界的哪裡、鏡頭朝哪裡）➜ 原本的特效、字、地宮都不用改。
   圖 ＝ 老師的全景、八樣東西、地板（_w360.py ➜ w360/地方_a _p _f .webp；PT ＝ 每一樣在圖的哪裡，工具寫的）。
   🔒 看題目的時候：鏡頭不動、畫面不震、字在螢幕上的位置不動、沒有敵人。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, B = W.B, P = W.Game.prototype, PI = Math.PI, H = W.SKYH, M = W.SKYM, N = W.RN, X1 = H.X1, Y1 = H.Y1, Y0 = Y1 - 2.10, kf = N.kf;
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function wrap(a) { while (a > PI) a -= TAU; while (a < -PI) a += TAU; return a; }
  function near(a, b) { return a + wrap(b - a); }   /* 跟 b 同一個方向、離 a 最近的角度 */

  /* ===== 圖在哪裡 ===== */
  var PT = {
    sea: /*PT:sea*/0/*PT:sea*/, mead: /*PT:mead*/0/*PT:mead*/, nite: /*PT:nite*/0/*PT:nite*/, city: /*PT:city*/0/*PT:city*/
  };
  /* ===== 四個地方 =====
     r1 ＝ 全景圖最下面是原圖的第幾列（往上 346 列）；base ＝ 地面和遠景的交界在第幾列；cx ＝ 一開始正前方看到原圖的第幾格；rb ＝ 從幾公尺開始換成畫裡的地面；tl ＝ 地板一塊幾公尺、mx ＝ 兩種角度混多少（石板 0）；gt ＝ 遠處地面的顏色
     tp ＝ 天空最上面的顏色；t2 ＝ 背面那一半的顏色；hz ＝ 遠的東西蒙上什麼顏色；ca ＝ 水光；fly ＝ 燈浮在空中多高；lc ＝ 燈光顏色
     far／in ＝ 遠處一圈、裡面散著的東西 [名字, 高幾公尺, 幾個, 左右搖, 擋路的半徑] */
  var PL = W.W360 = {
    sea: { n: '深海宮殿', li: W.SKYP.sea.li, am: 'bub', ir: 'aqua', r1: 426, base: 380, cx: 520, rb: [16, 27], tl: 7.5, mx: .8, gt: [.86, 1.0, 1.0], tp: '#0b5fae', t2: [.80, .86, 1.10], hz: '#6fd0d8', hk: .85, ca: [.34, .62, .56], fly: 1.25, lh: 1.75, lc: '#ffc65a', ah: 5.9,
      far: [['coral', 4.8, 8, .02], ['fan', 4.2, 7, .03], ['col', 7.4, 9, 0], ['crys', 4.4, 6, 0], ['weed', 4.2, 9, .16]], in: [['col', 5.4, 4, 0, .75], ['coral', 2.5, 4, .02], ['fan', 2.2, 4, .04], ['clam', 1.9, 2, 0, .9], ['weed', 1.9, 7, .18], ['crys', 2.2, 3, 0, .9]] },
    mead: { n: '天空花園', li: W.SKYP.cast.li, am: 'poll', ir: 'gold', r1: 470, base: 440, cx: 704, rb: [27, 37], tl: 8, mx: .85, gt: [1, 1, 1], tp: '#e8c9b8', t2: [1.02, .92, 1.04], hz: '#f3dcc0', hk: .55, ca: [0, 0, 0], fly: 0, lh: 3.1, lc: '#ffd27a', ah: 5.6,
      far: [['tree', 8.2, 8, .03], ['blos', 7.4, 8, .04], ['col', 6.4, 6, 0], ['rose', 2.6, 8, .02], ['wall', 2.6, 6, 0]], in: [['tree', 6.2, 3, .03, .7], ['blos', 5.6, 3, .04, .5], ['col', 4.6, 3, 0, .7], ['rose', 1.6, 6, .03], ['wall', 1.7, 2, 0, 1.1]] },
    nite: { n: '魔法森林', li: W.SKYP.stage4.li, am: 'star', ir: 'violet', r1: 426, base: 378, cx: 900, rb: [16, 27], tl: 8, mx: .85, gt: [.9, .98, 1.05], tp: '#0a1238', t2: [.94, .92, 1.10], hz: '#22488a', hk: .8, ca: [0, 0, 0], fly: 0, lh: 2.7, lc: '#8fe8ff', ah: 5.6,
      far: [['tree', 8.6, 9, .03], ['will', 7.6, 7, .05], ['crys', 5.0, 7, 0], ['mush', 4.6, 6, 0], ['rock', 3.6, 6, 0]], in: [['tree', 6.4, 3, .03, .7], ['will', 5.6, 2, .06, .5], ['mush', 2.7, 5, 0, .5], ['crys', 2.3, 4, 0, .9], ['fern', 1.5, 6, .06], ['rock', 1.9, 3, 0, 1.1]] },
    city: { n: '黃金之城', li: W.SKYP.cast.li, am: 'spark', ir: 'gold', r1: 412, base: 368, cx: 692, rb: [18, 29], tl: 9, mx: 0, gt: [1, .98, .95], tp: '#e9b98c', t2: [1.02, .93, .98], hz: '#efc79c', hk: .6, ca: [0, 0, 0], fly: 0, lh: 3.7, lc: '#ffcf7a', ah: 6.4,
      far: [['tree', 6.4, 8, .02], ['clok', 7.4, 6, 0], ['gear', 5.4, 6, 0], ['lion', 5.0, 6, 0], ['plan', 2.2, 8, 0]], in: [['foun', 4.4, 1, 0, 2.1], ['tree', 3.9, 4, .02, .7], ['clok', 5.0, 2, 0, .6], ['lion', 3.0, 2, 0, 1.3], ['gear', 2.6, 2, 0, 1.2], ['plan', 1.3, 5, 0, .9]] }
  }, KEYS = Object.keys(PL).filter(function (k) { return PT[k]; });
  Object.assign(W.TTD, { 'LIGHT 5 LAMPS!': ['點亮', '五盞', '燈'], 'HIT 6 ROBOTS!': ['打倒', '六隻', '機器人'], 'SKY GARDEN': ['天空', '花園'], 'MAGIC FOREST': ['魔法', '森林'], 'GOLDEN CITY': ['金色的', '城市'] });
  Object.assign(W.TTC, { '天空花園': ['SKY GARDEN', 'gold'], '魔法森林': ['MAGIC FOREST', 'violet'], '黃金之城': ['GOLDEN CITY', 'gold'] });
  Object.assign(N.VO, { 'LIGHT 5 LAMPS!': ['lamps5', '點亮 五盞 燈！', 1.7], 'HIT 6 ROBOTS!': ['robots6', '打倒 六隻 機器人！', 1.7] });
  var NUM = ['ONE!', 'TWO!', 'THREE!', 'FOUR!', 'FIVE!', 'SIX!'];

  /* ===== 先下載好三張圖 ===== */
  var TX = { n: '', ok: 0, T: {} };
  function dir() { return (W.SKYDIR || '../../world1/sky/').replace(/sky\/$/, 'w360/'); }
  function free() { Object.keys(TX.T).forEach(function (k) { TX.T[k].dispose(); TX.T[k].image = null; }); TX = { n: '', ok: 0, T: {} }; }
  function load(g, n) {
    if (TX.n === n) return; free(); var X = TX, c = 0; X.n = n;
    ['a', 'p', 'f'].forEach(function (k, i) {
      var im = new Image(), t = X.T[k] = new T.Texture(); t.colorSpace = T.NoColorSpace; t.wrapS = k === 'p' ? T.ClampToEdgeWrapping : T.RepeatWrapping; t.wrapT = k === 'f' ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = k === 'f' ? 8 : 2;
      im.onload = function () { if (TX !== X) return; t.image = im; t.needsUpdate = true; setTimeout(function () { if (TX !== X) return; try { g.e.R.initTexture(t); } catch (e) { } if (++c === 3) X.ok = 1; }, 70 * i); }; im.onerror = function () { E3.fail = (E3.fail || 0) + 1; }; im.src = dir() + n + '_' + k + '.webp';
    });
  }
  var ALL = function () { return Object.keys(M); };
  var PR0 = P.skyPre; P.skyPre = function () { var g = this; PR0.call(g); if (!g.sky && KEYS.length && W.peek('sm', ALL()) === 'roam') load(g, W.peek('w360', KEYS)); };
  var OK0 = P.skyOK; P.skyOK = function () { return OK0.call(this) && (W.peek('sm', ALL()) !== 'roam' || !!TX.ok); };

  /* ===== 世界：地面、遠景（圓筒）、東西、影子、光 ===== */
  var R0 = 40, HZ = 352, REP = 2, MPP = TAU * R0 / (REP * 1408), RM = 19.5;   /* 全景一張 ＝ 半圈，兩張 ＝ 一圈（背面那一半顏色不一樣）*/
  function polar(L, n) { var p = [], u = [], ix = [], i, j, a; L.forEach(function (r, k) { for (i = 0; i <= n; i++) { a = i / n * TAU; p.push(Math.sin(a) * r[0], r[1], -Math.cos(a) * r[0]); u.push(i / n * REP, r[1]); } if (k) for (i = 0; i < n; i++) { j = (k - 1) * (n + 1) + i; ix.push(j, j + 1, j + n + 1, j + 1, j + n + 2, j + n + 1); } }); var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; }
  function hx(h) { return V(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); }
  function mesh(ge, m, ro, par) { var o = new T.Mesh(ge, m); o.frustumCulled = false; o.renderOrder = ro; par.add(o); return o; }
  function inst(n, A) { var g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); A.forEach(function (a) { var b = new T.InstancedBufferAttribute(new Float32Array(n * a[1]), a[1]); b.setUsage(T.DynamicDrawUsage); g.setAttribute(a[0], b); }); g.instanceCount = 0; return g; }

  function World(g, k) {
    var q = this, D = q.D = PL[k], A = q.A = PT[k], t = TX.T, WV = q.wv = new T.Vector4(0, 0, 0, 0); q.g = g; q.k = k; q.G = new T.Group(); g.dyn.add(q.G); q.S = { x: 0, z: 0, th: 0, c: 1, s: 0 }; q.it = []; q.bl = []; q.gl = []; q.u0 = D.cx / 1408;
    var uW = new T.Vector4(346, D.r1, HZ, (D.base - HZ) * R0), sea = D.ca[0] > 0;
    q.fm = W.shm({ nb: 1, side: T.DoubleSide, u: { tA: t.a, tF: t.f, uW: uW, uT: new T.Vector4(D.tl, D.mx, D.rb[0], D.rb[1]), uWv: { value: WV }, uGt: V(D.gt[0], D.gt[1], D.gt[2]), uCa: V(D.ca[0], D.ca[1], D.ca[2]), uU0: q.u0 }, vd: 'varying vec2 vO;varying float vA;', v: 'vO=p.xz;vA=uv.x;wp=modelMatrix*vec4(p,1.);',
      fd: W.INV + 'uniform sampler2D tA,tF;uniform vec4 uW,uT,uWv,uHr;uniform vec3 uGt,uCa;uniform float uU0;varying vec2 vO;varying float vA;',
      f: 'float r=length(vO);vec2 w=vO/uT.x;vec3 k=texture2D(tF,w).rgb;' + (D.mx ? 'float n=texture2D(uN,vO*.017).r;k=mix(k,texture2D(tF,mat2(.76,.65,-.65,.76)*w*.61+.31).rgb,uT.y*smoothstep(.34,.66,n));' : '') + 'k*=mix(vec3(1.),uGt,smoothstep(4.,uT.w,r));float row=uW.z+uW.w/max(r,1.);vec3 q=texture2D(tA,vec2(vA+uU0,clamp((uW.y-row)/uW.x,.003,.997))).rgb;k=mix(k,q,smoothstep(uT.z,uT.w,r));' +
        (sea ? 'float c1=texture2D(uN,vO*.075+vec2(uTm*.020,uTm*.013)).r,c2=texture2D(uN,vO*.118+vec2(-uTm*.024,uTm*.017)+c1*.10).g,cw=pow(1.-abs(c2*2.-1.),6.);k=k*(.90+.14*c1)+uCa*cw*(.35+.65*smoothstep(30.,6.,vD))*.62;' : '') +
        'float s=smoothstep(.78,.06,length((vWp.xz-uHr.xz)*vec2(1.,1.15)))*clamp(1.-(uHr.y-vWp.y)*.30,0.,1.);k*=1.-.46*s;float d=abs(length(vO-uWv.xy)-uWv.z);vec3 em=vec3(1.,.80,.42)*uWv.w*(smoothstep(2.4,0.,d)*.30+smoothstep(.30,0.,d)*.75);gl_FragColor=vec4(w1I(clamp(k,0.,1.))+em,1.);' });
    q.fl = mesh(polar([[0, 0], [7, 0], [14, 0], [20, 0], [26, 0], [32, 0], [R0, 0]], 96), q.fm, -90, q.G); q.fl.receiveShadow = false;
    q.wm = W.shm({ nb: 1, dw: false, side: T.DoubleSide, u: { tA: t.a, uW: uW, uB: new T.Vector3(D.base, MPP, q.u0), uTp: hx(D.tp), uT2: V(D.t2[0], D.t2[1], D.t2[2]), uCa: V(D.ca[0], D.ca[1], D.ca[2]) }, vd: 'varying vec2 vA;', v: 'vA=vec2(uv.x,p.y);wp=modelMatrix*vec4(p,1.);', fd: W.INV + 'uniform sampler2D tA;uniform vec4 uW;uniform vec3 uB,uTp,uT2,uCa;varying vec2 vA;',
      f: 'float v=(uW.y-(uB.x-vA.y/uB.y))/uW.x;vec2 u=vec2(vA.x+uB.z,min(v,.996));' + (sea ? 'u+=vec2(sin(v*30.+uTm*1.5),cos(vA.x*60.+uTm*1.2))*vec2(.0005,.0014);' : '') + 'vec3 k=texture2D(tA,u).rgb;k=mix(k,uTp,smoothstep(.90,1.14,v));' +
        (sea ? 'float a1=texture2D(uN,vec2(vA.x*4.3+v*.35+uTm*.006,.31)).r,a2=texture2D(uN,vec2(vA.x*9.1+v*.62-uTm*.010,.72)).g;float ry=pow(clamp(a1*a2*2.6,0.,1.),2.2)*smoothstep(.25,.95,v)*(1.-smoothstep(1.1,2.2,v)*.6);k+=vec3(.42,.80,.86)*ry*.55;' : '') + 'k*=mix(vec3(1.),uT2,.5-.5*cos(vA.x*' + (TAU / REP).toFixed(5) + '));gl_FragColor=vec4(w1I(clamp(k,0.,1.)),1.);' });
    q.wm.depthTest = false; q.wl = mesh(polar([[R0, 0], [R0, 34], [R0 * .62, 56], [0, 64]], 96), q.wm, -99, q.G);
    /* 東西：一張一張面向鏡頭；遠的先畫 */
    var n = 150; q.ig = inst(n, [['aP', 4], ['aR', 4], ['aQ', 4], ['aK', 2]]); q.im = W.shm({ nb: 1, tr: 1, dw: true, side: T.DoubleSide, u: { tP: t.p, uHz: hx(D.hz), uHk: D.hk }, vd: 'attribute vec4 aP,aR,aQ;attribute vec2 aK;varying vec4 vQ;varying vec2 vT;', v: 'vec2 q=vec2(p.x*.5,p.y*.5+.5);wp=vec4(aP.xyz,1.);float sw=sin(uTm*1.15+aQ.z)*.7+sin(uTm*2.3+aQ.z*1.7)*.3;wp.x+=q.x*aQ.x+sw*aQ.y*aP.w*q.y*q.y;wp.y+=q.y*aP.w;vT=aR.xy+vec2(q.x+.5,q.y)*aR.zw;vQ=vec4(aQ.w,aK.x,aK.y,q.y);',
      fd: W.INV + 'uniform sampler2D tP;uniform vec3 uHz;uniform float uHk;varying vec4 vQ;varying vec2 vT;', f: 'vec4 x=texture2D(tP,vT);float a=x.a*vQ.y;if(a<.04)discard;vec3 k=x.rgb;float g=dot(k,vec3(.3,.59,.11)),L=vQ.x;if(L<0.)k=mix(k,vec3(g)*vec3(.52,.66,.92),-L*.72)*(1.+L*.34);k*=.90+.10*smoothstep(0.,.35,vQ.w);k=mix(k,uHz,clamp((vD-13.)*.021,0.,.62)*uHk);vec3 em=L>0.?k*k*vec3(1.5,1.12,.62)*L*(.75+.25*sin(uTm*3.+vQ.z)):vec3(0.);gl_FragColor=vec4(w1I(clamp(k,0.,1.))+em,a);' });
    q.io = mesh(q.ig, q.im, 2, g.dyn); q.n = n;
    /* 地上的影子 */
    q.bg = inst(n + 30, [['aP', 4], ['aK', 2]]); q.bm = W.shm({ nb: 1, tr: 1, dw: false, side: T.DoubleSide, vd: 'attribute vec4 aP;attribute vec2 aK;varying float vK;', v: 'wp=vec4(aP.x+p.x*aP.w,aP.y,aP.z-p.y*aP.w*.62,1.);vK=aK.x;', fd: 'varying float vK;', f: 'float r=length(vUv-.5)*2.;float a=smoothstep(1.,.12,r);gl_FragColor=vec4(.01,.03,.07,a*a*vK);' }); q.bo = mesh(q.bg, q.bm, -80, g.dyn);
    /* 光：0 一團光、1 地上的光、2 往上的光柱 */
    q.gg = inst(70, [['aP', 4], ['aC', 4]]); q.gm = W.shm({ nb: 1, add: 1, tr: 1, side: T.DoubleSide, vd: 'attribute vec4 aP,aC;varying vec4 vC;', v: 'wp=vec4(aP.xyz,1.);if(aC.w<.5)wp.xy+=p.xy*aP.w;else if(aC.w<1.5)wp.xz+=vec2(p.x,-p.y)*aP.w;else{wp.x+=p.x*aP.w;wp.y+=(p.y*.5+.5)*14.;}vC=aC;', fd: 'varying vec4 vC;', f: 'vec2 q=(vUv-.5)*2.;float a;if(vC.w<1.5){float r=length(q);a=exp(-r*r*3.4)-.034;a+=vC.w>.5?smoothstep(.05,0.,abs(r-.80))*.5:0.;}else a=exp(-q.x*q.x*4.)*pow(1.-vUv.y,1.5)*(.75+.25*sin(vUv.y*24.-uTm*5.));if(a<=0.)discard;gl_FragColor=vec4(vC.rgb*a,0.);' }); q.go = mesh(q.gg, q.gm, 9, g.dyn);
    q.tmp = [0, 0];
  }
  World.prototype = {
    /* 世界的位置 ➜ 畫面裡的位置（主角在 X1, 0）*/
    at: function (x, z, o) { var S = this.S, a = x - S.x, b = z - S.z; o = o || this.tmp; o[0] = X1 + a * S.c + b * S.s; o[1] = -a * S.s + b * S.c; return o; },
    add: function (n, x, z, h, o) { var A = this.A, r = A.p[n], q = Object.assign({ n: n, x: x, z: z, y: 0, h: h, w: h * r[2] / r[3], sw: 0, ph: rnd(0, 9), li: 0, pu: 0, a: 1, on: 1, u: [r[0] / A.S, 1 - (r[1] + r[3]) / A.S, r[2] / A.S, r[3] / A.S], sh: .42 }, o || {}); this.it.push(q); return q; },
    turn: function () { var S = this.S; S.c = Math.cos(S.th); S.s = Math.sin(S.th); this.G.rotation.y = S.th; this.G.position.set(X1 - (S.x * S.c + S.z * S.s), Y0, S.x * S.s - S.z * S.c); },
    draw: function (dt) {
      var q = this, L = q.L = q.L || [], i, k = 0, a = q.ig.attributes, b = q.bg.attributes, c = q.gg.attributes, o, s, bn = 0, wv = q.wv, d; q.turn(); L.length = 0;
      for (i = 0; i < q.it.length; i++) { o = q.it[i]; o.pu *= Math.pow(.08, dt); if (!o.on) continue; s = q.at(o.x, o.z); o.sx = s[0]; o.sz = s[1]; if (wv.w > .02) { d = Math.sqrt((o.x - wv.x) * (o.x - wv.x) + (o.z - wv.y) * (o.z - wv.y)) - wv.z; if (Math.abs(d) < 1.6) o.pu = 1; } if (o.sz < 5.6 && o.sz > -72) L.push(o); }
      L.sort(function (x, y) { return x.sz - y.sz; }); if (L.length > q.n) L.splice(0, L.length - q.n);
      for (i = 0; i < L.length; i++) { o = L[i]; k = i; d = o.a; if (o.sz > .5) d *= clamp((5.4 - o.sz) / 2, 0, 1) * (Math.abs(o.sx - X1) < o.w * .5 + 1.1 ? .26 : 1); a.aP.array.set([o.sx, Y0 + o.y, o.sz, o.h], k * 4); a.aR.array.set(o.u, k * 4); a.aQ.array.set([o.fl ? -o.w : o.w, o.sw, o.ph, o.li + (o.li < 0 ? 0 : o.pu * .55)], k * 4); a.aK.array[k * 2] = d; a.aK.array[k * 2 + 1] = o.ph; if (o.sh > 0 && o.sz > -46) { b.aP.array.set([o.sx, Y0 + .016, o.sz - .1, o.w * (o.sr || .46)], bn * 4); b.aK.array[bn * 2] = o.sh * d; bn++; } }
      q.bl.forEach(function (o) { if (bn < q.n + 29) { b.aP.array.set([o[0], Y0 + .02, o[1], o[2]], bn * 4); b.aK.array[bn * 2] = o[3]; bn++; } }); q.bl.length = 0;
      k = 0; q.gl.forEach(function (o) { if (k < 69) { c.aP.array.set([o[0], o[1], o[2], o[3]], k * 4); c.aC.array.set([o[4].r * o[5], o[4].g * o[5], o[4].b * o[5], o[6] || 0], k * 4); k++; } }); q.gl.length = 0;
      [[q.ig, L.length], [q.bg, bn], [q.gg, k]].forEach(function (r) { r[0].instanceCount = r[1]; Object.keys(r[0].attributes).forEach(function (n) { if (r[0].attributes[n].isInstancedBufferAttribute) r[0].attributes[n].needsUpdate = true; }); }); q.go.visible = k > 0;
    }
  };

  /* ===== 拱門：老師的圖剪下來、做出厚度；門洞裡是時光漩渦 ===== */
  function Arch(w, x, z, ry) {
    var q = this, D = w.D, A = w.A, r = A.p.arch, h = D.ah, wd = h * r[2] / r[3], th = .46, p = [], u = [], k = [], ix = [], S = A.S, uv = function (a, b) { return [(r[0] + a * r[2]) / S, 1 - (r[1] + (1 - b) * r[3]) / S]; }, pt = function (a, b, zz, kk) { var t = uv(a, b); p.push((a - .5) * wd, b * h, zz); u.push(t[0], t[1]); k.push(kk); return p.length / 3 - 1; }, i;
    [th, -th].forEach(function (zz, j) { var a = pt(0, 0, zz, j ? .74 : 1), b = pt(1, 0, zz, j ? .74 : 1), c = pt(1, 1, zz, j ? .74 : 1), d = pt(0, 1, zz, j ? .74 : 1); ix.push(a, b, c, a, c, d); });
    A.arch.forEach(function (L) { var ar = 0; for (i = 0; i < L.length; i++) { var a = L[i], b = L[(i + 1) % L.length]; ar += a[0] * b[1] - b[0] * a[1]; } var sg = ar > 0 ? 1 : -1; for (i = 0; i < L.length; i++) { var a1 = L[i], b1 = L[(i + 1) % L.length], dx = (b1[0] - a1[0]) * wd, dy = (b1[1] - a1[1]) * h, l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l * sg * .045 / wd, ny = dx / l * sg * .045 / h, lt = .46 + .34 * Math.max(0, -dx / l * sg) + .10 * Math.abs(dy / l), n0 = p.length / 3; [[a1, th], [b1, th], [b1, -th], [a1, -th]].forEach(function (c) { var t = uv(clamp(c[0][0] + nx, .004, .996), clamp(c[0][1] + ny, .004, .996)); p.push((c[0][0] - .5) * wd, c[0][1] * h, c[1]); u.push(t[0], t[1]); k.push(lt + 2); }); ix.push(n0, n0 + 1, n0 + 2, n0, n0 + 2, n0 + 3); } });
    var ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(p, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); ge.setAttribute('aK', new T.Float32BufferAttribute(k, 1)); ge.setIndex(ix);
    q.m = W.shm({ nb: 1, side: T.DoubleSide, u: { tP: TX.T.p, uHz: hx(D.hz), uHk: D.hk, uL: 0 }, vd: 'attribute float aK;varying float vK;varying vec3 vO;', v: 'vO=p;vK=aK;wp=modelMatrix*vec4(p,1.);', fd: W.INV + 'uniform sampler2D tP;uniform vec3 uHz;uniform float uHk,uL;varying float vK;varying vec3 vO;', f: 'vec4 x=texture2D(tP,vUv);float s=step(1.5,vK);if(s<.5&&x.a<.5)discard;vec3 k=x.rgb*(vK-2.*s);k=mix(k,uHz,clamp((vD-13.)*.021,0.,.62)*uHk);gl_FragColor=vec4(w1I(clamp(k,0.,1.))+k*k*vec3(1.4,1.,.5)*uL,1.);' });
    q.G = new T.Group(); q.G.position.set(x, 0, z); q.G.rotation.y = ry; w.G.add(q.G); q.o = mesh(ge, q.m, 0, q.G); q.x = x; q.z = z; q.wd = wd; q.h = h; q.k = 0; q.kt = 0;
    /* 門洞 */
    var sp = new T.Shape(); A.open.forEach(function (c, i) { sp[i ? 'lineTo' : 'moveTo']((c[0] - .5) * wd, c[1] * h); }); var og = new T.ShapeGeometry(sp), a = og.attributes.position, bb; og.computeBoundingBox(); bb = og.boundingBox; q.cy = (bb.min.y + bb.max.y) / 2; q.ow = bb.max.x - bb.min.x; q.oh = bb.max.y - bb.min.y;
    q.pm = W.shm({ nb: 1, tr: 1, dw: false, side: T.DoubleSide, u: { t: W.swirlT(), uC: new T.Vector3((bb.min.x + bb.max.x) / 2, q.cy, Math.max(q.ow, q.oh) * .56), uA: 0, c2: lin(D.lc) }, vd: 'varying vec3 vO;', v: 'vO=p;wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform vec3 uC,c2;uniform float uA;varying vec3 vO;', f: 'vec2 q=(vO.xy-uC.xy)/uC.z;float r=length(q);float a=uTm*(.35+.8*uA)+(1.-r)*(1.-r)*2.;mat2 M=mat2(cos(a),sin(a),-sin(a),cos(a));vec3 c=texture2D(t,(M*q)*.47+.5).rgb;float b=uTm*.5;M=mat2(cos(b),sin(b),-sin(b),cos(b));vec3 d=texture2D(t,(M*q*.74)*.47+.5).rgb;c=pow(max(c,d*.85),vec3(2.))*(1.1+1.1*uA);c+=c2*smoothstep(.55,1.05,r)*.35*uA+vec3(.8,.92,1.2)*exp(-r*r*7.)*uA*1.3;gl_FragColor=vec4(c,.16+.84*smoothstep(0.,.35,uA));' });
    q.po = mesh(og, q.pm, 1, q.G); q.w = w;
  }
  Arch.prototype.up = function (dt) { var q = this, s, w = q.w; q.k += (q.kt - q.k) * kf(dt, 2.2); q.pm.uniforms.uA.value = q.k; q.m.uniforms.uL.value = q.k * .22; if (q.k > .04) { s = w.at(q.x, q.z); w.gl.push([s[0], Y0 + q.cy, s[1], 5.2, lin(w.D.lc), .42 * q.k, 0]); w.gl.push([s[0], Y0 + .03, s[1] + .4, 4.4, lin(w.D.lc), .40 * q.k, 1]); } };

  /* ===== 星幣（世界的位置）===== */
  function Coin3(w) { var q = this; q.w = w; q.L = []; q.ob = new T.Object3D(); W.prop('coin', function (p) { W.coinMat = W.coinMat || W.propMat(p, W.PK.gold, { side: T.FrontSide, br: '2.35', em: { value: 2.4 }, ns: 1 }); q.m = new T.InstancedMesh(p.g, W.coinMat, 70); q.m.frustumCulled = false; q.m.count = 0; w.g.dyn.add(q.m); }); }
  Coin3.prototype.row = function (a, b, n) { for (var i = 0; i < n; i++) { var u = (i + 1) / (n + 1); this.L.push({ x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), y: 1.0, p: i * .5, on: 1 }); } if (this.L.length > 70) this.L.splice(0, this.L.length - 70); };
  Coin3.prototype.up = function (dt) {
    var q = this, w = q.w, g = w.g, k = 0, o = q.ob; q.L = q.L.filter(function (c) { return c.on; }); q.L.forEach(function (c) {
      var s = w.at(c.x, c.z), dx = X1 - s[0], dz = -s[1], d = Math.sqrt(dx * dx + dz * dz), S = w.S, v; if (c.on === 1 && d < 2.5) c.on = 2; if (c.on === 2) { c.v = (c.v || 9) + dt * 60; v = Math.min(1, c.v * dt / Math.max(d, .01)); c.x += (S.x - c.x) * v; c.z += (S.z - c.z) * v; if (d < .75) { c.on = 0; g.gain(1, { x: X1, y: Y0 + 1 }); return; } }
      if (!q.m || s[1] > 6 || k >= 70) return; o.position.set(s[0], Y0 + c.y + Math.sin(g.t * 2.4 + c.p) * .07, s[1]); o.rotation.y = g.t * 2.6 + c.p; o.scale.setScalar(.92); o.updateMatrix(); q.m.setMatrixAt(k++, o.matrix); if (s[1] > -24) w.bl.push([s[0], s[1], .34, .26]);
    }); if (q.m) { q.m.count = k; q.m.visible = k > 0; q.m.instanceMatrix.needsUpdate = true; }
  };

  /* ===== 機械甲蟲、魟魚：從四面八方衝過來 ===== */
  function Bot(w, k, x, z, v) { var f = this; f.w = w; f.k = k; f.x = x; f.z = z; f.v = v; f.f = new W.Foe(w.g, [k, X1, X1, X1, 0]); f.on = 1; f.t = rnd(0, 9); f.s = 0; f.yw = 0; f.f.G.scale.setScalar(.01); }
  Bot.prototype.up = function (dt) {
    var q = this, f = q.f, w = q.w, S = w.S, s, d, dx, dz, yw, bug = q.k === 'bug', i; q.t += dt;
    if (!q.on) { s = w.at(q.x, q.z); f.G.position.set(s[0], Y0 + (bug ? 0 : 1.1), s[1]); if (f.br) { f.fly(dt); return true; } f.G.visible = false; if (f.G.parent) f.G.parent.remove(f.G); return false; }
    dx = S.x - q.x; dz = S.z - q.z; d = Math.sqrt(dx * dx + dz * dz) || 1; if (d > 1.5) { q.x += dx / d * q.v * dt; q.z += dz / d * q.v * dt; } q.d = d; s = w.at(q.x, q.z); dx = X1 - s[0]; dz = -s[1]; q.s = Math.min(1, q.s + dt * 2.4); yw = Math.atan2(dz, -dx); f.yw = near(f.yw, yw); f.yw += (yw - f.yw + TAU * Math.round((f.yw - yw) / TAU)) * Math.min(1, dt * 7); f.N.rotation.y = f.yw; f.G.scale.setScalar(1.12 * U.back(q.s)); f.G.position.set(s[0], Y0 + (bug ? -.02 : 1.15 + Math.sin(q.t * 2.2) * .16), s[1]); w.bl.push([s[0], s[1], bug ? .95 : .8, .42 * q.s]);
    if (f.m) f.m.em.value = 1.5 + .5 * Math.sin(q.t * 5); if (bug && f.L) { f.ph += q.v * dt * 4.6; for (i = 0; i < f.L.length; i++) { var l = f.L[i], a = Math.sin(f.ph + l.p), c = Math.max(0, Math.cos(f.ph + l.p)); l.r.rotation.set(-l.d * f.tilt, 0, a * .26); l.r.position.y = l.y + c * .07; } f.bd.position.y = Math.sin(f.ph * 2) * .016 + .01; } else if (!bug && f.w) { a = Math.sin(q.t * 6.4); f.w[0].rotation.x = -.16 - a * .42; f.w[1].rotation.x = .16 + a * .42; f.tl.rotation.set(0, Math.sin(q.t * 3.1) * .22, Math.cos(q.t * 6.4) * .16); }
    return true;
  };
  /* 打倒：電光、零件飛開 */
  Bot.prototype.die = function () { var q = this, w = q.w, g = w.g, e = g.e, s = w.at(q.x, q.z), y = Y0 + (q.k === 'bug' ? .7 : 1.15), i; if (!q.on) return; q.on = 0; q.f.yw = q.f.N.rotation.y; q.f.brk(s[0] > X1 ? 1 : -1); W.fx(e, 'bolt', { x: s[0], y: y, z: s[1] + .2, s: 4.6, d: .36, r: rnd(0, 6), a: 1.1, g0: .6, g1: 1.05 }); W.fx(e, 'star', { x: s[0], y: y, z: s[1] + .3, s: 4.0, d: .42, rv: 1.2, a: 1 }); for (i = 0; i < 14; i++) e.p(s[0] + rnd(-.3, .3), y + rnd(-.3, .3), s[1] + rnd(-.2, .3), rnd(-6, 6), rnd(0, 8), rnd(-4, 3), rnd(.5, 1), rnd(.16, .36), lin(i % 3 ? '#6b5836' : '#ff6fae'), 5, 15, .8); g.gain(3, { x: s[0], y: y }); };

  /* ===== 樣子：搖桿、五個小圖示 ===== */
  var LMP = '<svg viewBox="0 0 40 48"><path d="M20 2v6" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M7 22C7 12 13 8 20 8s13 4 13 14z" fill="currentColor"/><path class="f" d="M11 25h18l-2.6 13H13.6z"/><path d="M12 41h16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>', BOT = '<svg viewBox="0 0 40 48"><path d="M12 9L8 3M28 9l4-6" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M20 8c9 0 14 7 14 17s-5 17-14 17S6 35 6 25 11 8 20 8z" fill="currentColor"/><path class="f" d="M20 14v25M8 25h24" stroke="#1a2350" stroke-width="3" fill="none"/><path d="M5 18L1 14M5 27H0M7 35l-4 4M35 18l4-4M35 27h5M33 35l4 4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  function css() { if (document.getElementById('w1rm')) return; var s = document.createElement('style'); s.id = 'w1rm'; s.textContent = '.w1ui .rmj{position:absolute;left:0;top:0;z-index:6;width:calc(17*var(--u));height:calc(17*var(--u));margin:calc(-8.5*var(--u)) 0 0 calc(-8.5*var(--u));border-radius:50%;border:calc(.42*var(--u)) solid rgba(255,246,216,.62);background:rgba(8,20,62,.24);pointer-events:none;opacity:0;transition:opacity .16s}.w1ui .rmj.on{opacity:1}.w1ui .rmj b{position:absolute;left:50%;top:50%;width:calc(7.6*var(--u));height:calc(7.6*var(--u));margin:calc(-3.8*var(--u)) 0 0 calc(-3.8*var(--u));border-radius:50%;background:radial-gradient(circle at 40% 34%,#fffbe6,#ffd75a 46%,#d98a1a);border:calc(.3*var(--u)) solid #fff6d8;box-shadow:0 calc(.3*var(--u)) calc(1*var(--u)) rgba(6,14,46,.55)}' +
    '.w1ui .rmc{position:absolute;left:50%;top:calc(2.2*var(--u));transform:translateX(-50%);z-index:5;display:flex;gap:calc(1.1*var(--u));padding:calc(.9*var(--u)) calc(1.6*var(--u));border-radius:calc(2*var(--u));background:rgba(9,18,52,.80);border:calc(.28*var(--u)) solid #e0b25a;pointer-events:none;transition:opacity .3s;opacity:0}.w1ui .rmc.on{opacity:1}.w1ui .rmc i{display:block;width:calc(4.4*var(--u));height:calc(5.3*var(--u));color:#6f7fb4}.w1ui .rmc i svg{display:block;width:100%;height:100%}.w1ui .rmc i .f{fill:#2a3766}.w1ui .rmc i.ok{color:#ffd75a;-webkit-filter:drop-shadow(0 0 calc(.7*var(--u)) rgba(255,205,90,.95));filter:drop-shadow(0 0 calc(.7*var(--u)) rgba(255,205,90,.95));animation:w1rmc .4s cubic-bezier(.2,1.6,.4,1) both}.w1ui .rmc i.ok .f{fill:#fff7d2}@keyframes w1rmc{0%{transform:scale(1.9)}100%{transform:scale(1)}}@media (orientation:portrait){.w1ui .rmc{top:calc(26*var(--u))}}'; document.head.appendChild(s); }

  /* ===== 玩法 ===== */
  M.roam = {
    n: '四面八方自由跑', foot: 1, back: 1, nd: 1,
    go: function (g, z) {
      var e = g.e, p = g.p, h = g.hero, k = W.bag('w360', KEYS), D = PL[k], por = e.W < e.H, i, t = 0, ev = 0, cn = null, SV; if (TX.n !== k) load(g, k);
      css(); N.off(g); g.skp.G.visible = false; z.L = { n: D.n, li: D.li, am: D.am, ir: D.ir, fo: [.5, .5], ef: 0 }; z.wk = k; var L = D.li; g.stageLit({ k: L[0], ki: L[1], h: L[2], g: L[3], hi: L[4], r: L[5] });
      var w = z.w = new World(g, k), S = w.S, C3 = z.c3 = new Coin3(w), ar, lamps = [], solid = [], bots = [], CM = z.cm = { x: X1, y: Y0 + 7, z: 9, lx: X1, ly: Y0 + 10.5, lz: -20, f: 58 }, C1 = {}, WH = 0, HX = [0, 0], goal = '', cnt = 0, mx = 0, tw = 0, arrow, js = z.js = W.el(g.ui, 'rmj', '<b></b>'), hud = z.hud = W.el(g.ui, 'rmc', ''), A0, cool = 0, wv = 0, sF = 0, au = 0, lit = lin(D.lc), cool2 = 0;
      z.cz = 0; z.v = z.vt = 0; z.ph = 'i'; z.D = 9; p.x = X1; p.y = Y0 + 11; p.z = 0; p.on = 0; p.vy = -2; p.look = PI; h.yaw = PI; h.air = 1; h.big = 0; h.pit = h.roll = 0; if (h.arm) h.arm(null); S.x = 0; S.z = 9; S.th = 0; S.ps = 0; S.v = 0;

      /* 拱門在北邊；五盞燈一圈；其他東西躲開它們 */
      A0 = rnd(-.42, .42); ar = z.ar = new Arch(w, Math.sin(A0) * 16.5, -Math.cos(A0) * 16.5, -A0);
      var spots = [[ar.x, ar.z, 4.4], [0, 9, 3.4]], a0 = A0 + rnd(.78, 1.0), okp = function (x, z0, r) { return spots.every(function (q) { return Math.pow(x - q[0], 2) + Math.pow(z0 - q[1], 2) > Math.pow(r + q[2], 2); }); };
      for (i = 0; i < 5; i++) { var a = a0 + i * (TAU - 1.7) / 4 + rnd(-.12, .12), r = (i % 2 ? 12.6 : 9.6) + rnd(-1, 1.2), l = w.add('lamp', Math.sin(a) * r, -Math.cos(a) * r, D.lh, { li: -1, y: D.fly, sh: .34, sr: .5, sw: 0 }); l.lp = 1; l.i = i; lamps.push(l); spots.push([l.x, l.z, 2.0]); }
      D.in.forEach(function (o) { for (var j = 0, n = 0; j < 60 && n < o[2]; j++) { var a = rnd(0, TAU), r = Math.sqrt(rnd(.05, 1)) * 18.5, x = Math.sin(a) * r, y = -Math.cos(a) * r, s = rnd(.82, 1.16), rr = o[1] * .30; if (o[0] === 'foun') { x = rnd(-1, 1); y = rnd(-4, -2); } if (!okp(x, y, rr)) continue; n++; w.add(o[0], x, y, o[1] * s, { sw: o[3], fl: Math.random() < .5 }); spots.push([x, y, rr]); if (o[4]) solid.push([x, y, o[4] * s + .35]); } });
      D.far.forEach(function (o, m) { for (var j = 0; j < o[2]; j++) { var a = (j + m / D.far.length + rnd(-.14, .14)) / o[2] * TAU, r = rnd(22.5, 30), da = Math.abs(wrap(a - A0)); if (da < .20) continue; w.add(o[0], Math.sin(a) * r, -Math.cos(a) * r, o[1] * rnd(.8, 1.2), { sw: o[3], fl: Math.random() < .5 }); } });
      [-1, 1].forEach(function (d) { solid.push([ar.x + Math.cos(-A0) * d * ar.wd * .38, ar.z - Math.sin(-A0) * d * ar.wd * .38, 1.1]); });
      /* 腳邊的箭頭：指向最近的燈 */
      var sp = new T.Shape(); sp.moveTo(0, .62); sp.lineTo(-.50, -.22); sp.lineTo(0, .06); sp.lineTo(.50, -.22); sp.closePath(); arrow = mesh(new T.ShapeGeometry(sp).rotateX(-PI / 2), W.shm({ nb: 1, add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin('#ffd75a'), uA: 0 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 c1;uniform float uA;', f: 'gl_FragColor=vec4(c1*uA*1.5,0.);' }), 10, g.dyn);

      /* 鏡頭：直的、橫的不一樣 */
      function c1() { por = e.W < e.H; var q = por ? { x: X1, y: Y0 + 3.3, z: 9.2, lx: X1, ly: Y0 + 2.35, lz: -6, f: 55 } : { x: X1, y: Y0 + 2.9, z: 6.5, lx: X1, ly: Y0 + 1.85, lz: -6, f: 54 }, n; for (n in q) C1[n] = q[n]; }
      function cam(o, dt, r) { var q = kf(dt, r); ['x', 'y', 'z', 'lx', 'ly', 'lz', 'f'].forEach(function (n) { CM[n] += (o[n] - CM[n]) * q; }); }
      c1(); WH = e.W * 1e4 + e.H; g.cam.fn = function (dt) { dt = dt || 0; z.kf *= Math.pow(.12, dt); g.cam.D = CM.z - ZW; e.look([CM.x, CM.y, CM.z], [CM.lx, CM.ly, CM.lz], CM.f + z.kf * 8, 1); if (z.kf > .05) e.pp.rad = Math.max(e.pp.rad, z.kf * .045); };
      N.big(g, 'LIGHT 5 LAMPS!', { sec: 1.7, y: por ? '34%' : '27%' });

      /* ----- 目標：燈、機械甲蟲 ----- */
      function setGoal(n, m) { goal = n; cnt = 0; mx = m; var s = ''; for (var i = 0; i < m; i++) s += '<i>' + (n === 'lamp' ? LMP : BOT) + '</i>'; hud.innerHTML = s; hud.classList.add('on'); }
      function count() { var d = hud.children[cnt]; cnt++; if (d) d.classList.add('ok'); N.big(g, NUM[cnt - 1], { c: goal === 'lamp' ? 'gold' : 'ice', sec: .62, y: por ? '36%' : '25%' }); }
      function light(o, q) { var s = w.at(o.x, o.z), y = Y0 + o.y + o.h * .62; o.li = 0; o.lt = 0; o.pu = 1; if (!q) { count(); g.gain(5, { x: X1, y: Y0 + 1.6 }); W.fx(e, 'star', { x: s[0], y: y, z: s[1] + .2, s: 5.6, d: .5, rv: 1.1, a: 1.1, c: D.lc }); e.ring({ x: s[0], y: y, z: s[1] }, 3.4, { c: D.lc, m: .5 }); e.light({ x: s[0], y: y, z: s[1] + 1 }, D.lc, 40, 14, .5); e.sparks({ x: s[0], y: y, z: s[1] }, 22, 7, D.lc, .3); z.kf = Math.max(z.kf, .35); } g.nova.face('happy'); }
      function nearest() { var b = null, d = 1e9; lamps.forEach(function (o) { if (o.li < 0) { var q = Math.pow(o.x - S.x, 2) + Math.pow(o.z - S.z, 2); if (q < d) { d = q; b = o; } } }); if (goal === 'bot') bots.forEach(function (f) { if (f.on && f.d < d) { d = f.d; b = f; } }); return b; }
      function free(sec, gl) {
        z.ph = 'f'; z.ft = 0; z.fs = sec; tw = 0; z.jd = null; z.tg = null; g.mvT = 0; if (gl === 'lamp') { setGoal('lamp', 5); var o = lamps.slice().sort(function (a, b) { return a.i - b.i; }), c = [S.x, S.z]; o.forEach(function (q) { C3.row(c, [q.x, q.z], 5); c = [q.x, q.z]; }); for (var i = 0; i < 2; i++) spawn(); } else { setGoal('bot', 6); N.big(g, 'HIT 6 ROBOTS!', { c: 'fire', sec: 1.5, y: por ? '34%' : '27%' }); for (i = 0; i < 6; i++) (function (i) { g.after(.2 + i * .34, function () { if (g.sky === z && z.ph === 'f') spawn(i / 6 * TAU + .4); }); })(i); }
        N.hint(g, 'roam', '手指往哪裡拖，就往哪裡跑！');
      }
      function spawn(a) { a = S.th + (a === undefined ? rnd(.6, 5.6) : a); var r = goal === 'bot' ? 9.5 : 13, x = S.x + Math.sin(a) * r, y = S.z - Math.cos(a) * r, l = Math.sqrt(x * x + y * y); if (l > 21) { x *= 21 / l; y *= 21 / l; } bots.push(new Bot(w, bots.length % 3 === 2 ? 'fly' : 'bug', x, y, goal === 'bot' ? rnd(2.4, 3.2) : 2.0)); }

      /* ----- 手指 ----- 按住拖 ＝ 搖桿；點一下地上 ＝ 跑到那裡 */
      z.hand = function (ty, ev) {
        var j = z.jd, R = 8.5 * Math.min(e.W * .0098, e.H * .013), l; if (ty === 'd') { if (z.ph !== 'f' || j) return; z.jd = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, x1: ev.clientX, y1: ev.clientY, t: g.t }; z.tg = null; return; }
        if (!j || j.id !== ev.pointerId) return; if (ty === 'm') { j.x1 = ev.clientX; j.y1 = ev.clientY; l = Math.sqrt(Math.pow(j.x1 - j.x, 2) + Math.pow(j.y1 - j.y, 2)); if (l > 9 && !j.mv) { j.mv = 1; g.mvT = (g.mvT || 0) + 1; if (g._fh) N.hintOff(g); js.style.transform = 'translate(' + j.x + 'px,' + j.y + 'px)'; js.classList.add('on'); } if (j.mv) { j.m = clamp(l / R, .3, 1); j.a = Math.atan2(j.x1 - j.x, -(j.y1 - j.y)); l = Math.min(l, R * .92); js.firstChild.style.transform = 'translate(' + (Math.sin(j.a) * l).toFixed(1) + 'px,' + (-Math.cos(j.a) * l).toFixed(1) + 'px)'; if (Math.sqrt(Math.pow(j.x1 - j.x, 2) + Math.pow(j.y1 - j.y, 2)) > R * 1.7) { l = R * 1.7; j.x = j.x1 - Math.sin(j.a) * l; j.y = j.y1 + Math.cos(j.a) * l; js.style.transform = 'translate(' + j.x + 'px,' + j.y + 'px)'; } } return; }
        z.jd = null; js.classList.remove('on'); if (!j.mv && g.t - j.t < .45 && z.ph === 'f') { var q = ground(j.x, j.y); if (q) { z.tg = q; if (g._fh) N.hintOff(g); var s = w.at(q[0], q[1]); e.ring({ x: s[0], y: Y0 + .06, z: s[1] }, 1.5, { c: '#ffe27a', m: .45, rx: -PI / 2 + .3 }); } }
      };
      /* 螢幕上的一點 ➜ 地上的哪裡 */
      function ground(sx, sy) { N.camUp(g); var c = e.cam[0], v = V(sx / e.W * 2 - 1, 1 - sy / e.H * 2, .5).unproject(c), o = c.position, d = v.sub(o), t; if (d.y > -.02) d.y = -.02; t = (Y0 - o.y) / d.y; t = Math.min(t, 26 / Math.sqrt(d.x * d.x + d.z * d.z)); var x = o.x + d.x * t - X1, y = o.z + d.z * t; return [S.x + x * S.c - y * S.s, S.z + x * S.s + y * S.c]; }
      function want() {
        var j = z.jd, q, s; if (j && j.mv) return [j.a, j.m]; if (au) { q = nearest(); if (q) { s = w.at(q.x, q.z); return [Math.atan2(s[0] - X1, -s[1]), 1]; } return null; }
        if (z.tg) { s = w.at(z.tg[0], z.tg[1]); if (Math.pow(s[0] - X1, 2) + s[1] * s[1] < .36) { z.tg = null; return null; } return [Math.atan2(s[0] - X1, -s[1]), 1]; }
        if (g.in.l || g.in.r || g.in.j) return [g.in.j ? (g.in.r ? .8 : g.in.l ? -.8 : 0) : g.in.r ? 1.5 : -1.5, 1]; return null;
      }
      /* 主角在世界裡跑：速度、轉身、鏡頭慢慢跟著轉、不會跑出去、不會穿過柱子 */
      function run(dt, q) {
        var a, v = S.v, r, i, dx, dy, d; if (q) { a = S.th + q[0]; S.ps = near(S.ps, a); a = near(S.ps, a); S.ps += clamp(a - S.ps, -dt * 13, dt * 13); S.ps += wrap(S.th + q[0] - S.ps) * kf(dt, 9); S.v += ((q[2] || 8.4) * q[1] - S.v) * kf(dt, 7); a = q[0]; S.th += (Math.sin(a) * 1.72 + (Math.abs(a) > 2.3 ? (a > 0 ? .7 : -.7) : 0)) * q[1] * dt * (q[3] || 1); } else S.v *= Math.pow(.0006, dt);
        S.x += Math.sin(S.ps) * S.v * dt; S.z -= Math.cos(S.ps) * S.v * dt; for (i = 0; i < solid.length; i++) { dx = S.x - solid[i][0]; dy = S.z - solid[i][1]; r = solid[i][2]; d = Math.sqrt(dx * dx + dy * dy); if (d < r) { d = d || .01; S.x = solid[i][0] + dx / d * r; S.z = solid[i][1] + dy / d * r; } } r = Math.sqrt(S.x * S.x + S.z * S.z); if (r > RM) { S.x *= RM / r; S.z *= RM / r; }
      }
      /* 主角的樣子 */
      function body(dt) {
        var v = S.v; p.x = X1; p.z = 0; p.dir = 1; p.vx = 0; p.vy = 0; if (p.on) p.y = Y0; h.fl *= Math.pow(.0005, dt); p.look = near(h.yaw, PI - (S.ps - S.th)); p.sl = (p.sl || 0) - dt; if (p.sl > 0) { h.sk = 1 - p.sl / p.slm; h.set(h.wk === 'bow' ? 'shoot' : 'slash'); return; }
        if (v > .7) { h.set('run'); h.rk = clamp(v / 10, .40, 1.1); h.ph = (h.ph + Math.min(v, 11.5) * dt / lerp(2.75, 3.35, clamp((h.rk - .55) / .45, 0, 1))) % 1; sF += v * dt; if (sF > .9) { sF = 0; puff(2); } } else h.set('idle');
      }
      /* 世界往後走的速度（飄的東西、沙要跟著世界走）*/
      function rv() { var x = Math.sin(S.ps) * S.v, y = -Math.cos(S.ps) * S.v; HX[0] = -(x * S.c + y * S.s); HX[1] = -(-x * S.s + y * S.c); return HX; }
      function puff(n) { var q = rv(), i, c = lin(D.hz).multiplyScalar(.42); for (i = 0; i < n; i++) e.p(X1 + rnd(-.25, .25), Y0 + .10, rnd(-.1, .3), q[0] * .8 + rnd(-.6, .6), rnd(.4, 1.5), q[1] * .8 + rnd(-.4, .6), rnd(.35, .7), rnd(.35, .8), c, 2, -.3, 1); }
      function amb(dt) { z.am -= dt * (e.q > 1 ? 20 : 9); var q = rv(), c; while (z.am < 0) { z.am += 1; c = D.am; var x = X1 + rnd(-11, 11), y = Y0 + rnd(.2, 6.4), zz = rnd(-19, 1); if (c === 'bub') e.p(x, y, zz, q[0] + rnd(-.2, .2), rnd(.7, 2.0), q[1], rnd(1.2, 2.2), rnd(.05, .20), lin('#dffcff').multiplyScalar(.9), 6, -.2, 0); else if (c === 'star') e.p(x, y, zz, q[0] + rnd(-.3, .3), rnd(-.1, .4), q[1], rnd(1.2, 2.4), rnd(.08, .24), lin(pick(['#9fefff', '#c9a0ff', '#ffffff'])).multiplyScalar(1.4), pick([0, 3]), 0, 0); else if (c === 'poll') e.p(x, y, zz, q[0] + rnd(-.8, 0), rnd(-.5, .2), q[1], rnd(1.4, 2.4), rnd(.09, .24), lin(pick(['#fff3c0', '#ffc2d6', '#ffe08a'])).multiplyScalar(1.05), pick([0, 5]), 0, 0); else e.p(x, y, zz, q[0] + rnd(-.3, .3), rnd(-.3, .4), q[1], rnd(1.2, 2.2), rnd(.05, .16), lin(pick(['#ffe0a0', '#fff6d8'])).multiplyScalar(1.4), pick([0, 3]), 0, 0); } }

      /* ----- 字圍在主角四周 ----- sp ＝ 在螢幕上的哪裡（不會動）、al ＝ 往哪個方向衝 */
      var ZW = -2.6, RQ = [];
      function lay() {
        var L = g.words.filter(function (q) { return q.rm; }), n = RQ.length, top = (g.topY || e.H * .26) + 40, cx = .5, cy, ry, rx, i; if (!n) return; por = e.W < e.H; cy = por ? .60 : .665; rx = por ? .335 : .375; ry = Math.max(.16, cy - (top + 6) / e.H); if (por) ry = Math.min(ry, .27);
        L.forEach(function (q) { var u = n > 1 ? RQ[q.rm - 1] / (n - 1) : .5, a = lerp(1.09, -.09, u) * PI, zg = n > 5 && RQ[q.rm - 1] % 2 ? .84 : 1; q.sp = [cx + Math.cos(a) * rx * (zg < 1 ? .80 : 1), cy - Math.sin(a) * ry * zg]; q.al = lerp(-1.75, 1.75, u); q.ox = q.oy = q.hz = q.wd = 0; });
      }
      function ray(sx, sy, zz) { var c = e.cam[0], v = V(sx / e.W * 2 - 1, 1 - sy / e.H * 2, .5).unproject(c), o = c.position, d = v.sub(o), t = (zz - o.z) / d.z; return [o.x + d.x * t, o.y + d.y * t]; }
      function hold() { if (z.ph !== 'q' || !g.words.length) return; N.camUp(g); g.words.forEach(function (q) { if (q.rm && q.sp && !q.fy) { var r = ray(q.sp[0] * e.W, q.sp[1] * e.H, ZW); q.hx = r[0]; q.hy = r[1]; q.z3 = ZW; } }); }
      function ask() {
        z.ph = 'q'; z.tg = null; z.jd = null; js.classList.remove('on'); hud.classList.remove('on'); if (g._fh) N.hintOff(g, 1); S.v = 0; var n0 = g.words.length; H.ask(g, z, { rm: 1, onFull: full, after: function () { if (g.sky !== z) return; z.q--; if (z.q > 0) { ar.kt = .45; free(9, 'bot'); } else { z.ph = 'x'; t = 0; ev = 0; ar.kt = 1; } } });
        RQ = []; g.words.slice(n0).forEach(function (q, i) { q.rm = i + 1; RQ.push(i); }); RQ.sort(function () { return Math.random() - .5; }); lay(); hold(); g.words.forEach(function (q) { q.lx = undefined; });
      }
      function full() { wv = 1; w.wv.set(S.x, S.z, 0, 1); lamps.forEach(function (o) { o.pu = 1.6; }); g.xcoin(X1 + 1, Y0 + 2, 16); }
      /* 點對：轉向那個字 ➜ 衝過去（世界往後飛）➜ 斬；鏡頭跟著轉到那個方向 */
      z.dash = function (x, y, f) { var q = g.words.filter(function (o) { return o.x === x && o.y === y; })[0], al = q && q.al !== undefined ? q.al : 0, a = S.th + al, L = 6.4, nx, ny, r; if (q) { q.fy = 1; q.nc = 1; } nx = S.x + Math.sin(a) * L; ny = S.z - Math.cos(a) * L; r = Math.sqrt(nx * nx + ny * ny); if (r > 17) { nx *= 17 / r; ny *= 17 / r; } p.st = 'dash'; z.dd = { t: 0, d: .30, f: f, q: q, a: a, x0: S.x, z0: S.z, x1: nx, z1: ny, hx: q ? q.hx : x, hy: q ? q.hy : y }; z.t1 = near(S.th, S.th + al * .80); S.ps = near(S.ps, a); S.ps = a; h.fl = 1; h.cn = (h.cn || 0) + 1; g.kick = 1; z.kf = Math.max(z.kf, .5); e.ring({ x: X1, y: Y0 + 1, z: 0 }, 1.8, { c: h.K.fx, m: .3 }); return true; };
      function dashUp(dt) {
        var d = z.dd, k, i, q = d.q, ax, ay; d.t += dt / d.d; k = Math.min(1, d.t); k = 1 - Math.pow(1 - k, 1.8); var ox = S.x, oy = S.z; S.x = lerp(d.x0, d.x1, k); S.z = lerp(d.z0, d.z1, k); ax = Math.sin(wrap(d.a - S.th)); ay = -Math.cos(wrap(d.a - S.th)); if (q) { q.hx = lerp(d.hx, X1 + ax * 1.0, k); q.hy = lerp(d.hy, Y0 + 1.35, k); q.z3 = lerp(ZW, ay * 1.0, k); }
        h.set('dash'); p.on = 1; p.y = Y0 + .12; p.look = near(h.yaw, PI - (d.a - S.th)); h.yaw = p.look; for (i = 0; i < 5; i++) e.p(X1 - ax * rnd(0, 1.6) + rnd(-.2, .2), Y0 + rnd(.4, 1.6), -ay * rnd(0, 1.6), -ax * 14, 0, -ay * 14, rnd(.2, .4), rnd(.2, .5), lin(h.K.fx).multiplyScalar(1.5), i % 2 ? 1 : 0, 0, 1);
        if (d.t >= 1) { z.dd = null; p.st = 'play'; p.sl = p.slm = .36; p.y = Y0; g.stop = .055; z.v3 = [ax, ay]; W.fxSlash(e, h.cn, X1 + ax * 1.1, Y0 + 1.35, ax >= 0 ? 1 : -1, 3.9); puff(8); d.f(); }
      }

      /* 點錯：腳下的漩渦把主角吸進去（接著掉進地宮）*/
      z.miss = function () { if (z.ms) return; z.ms = .001; var o = z.hole = mesh(new T.CircleGeometry(1, 48).rotateX(-PI / 2), W.shm({ nb: 1, tr: 1, dw: false, side: T.DoubleSide, u: { t: W.swirlT(), uA: 0 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uA;', f: 'vec2 q=(vUv-.5)*2.;float r=length(q);float a=uTm*3.2+(1.-r)*3.;mat2 M=mat2(cos(a),sin(a),-sin(a),cos(a));vec3 c=texture2D(t,(M*q)*.48+.5).rgb;c=pow(c,vec3(2.2))*1.5*smoothstep(.0,.8,r);gl_FragColor=vec4(c,smoothstep(1.,.82,r)*uA);' }), -70, g.dyn); o.position.set(X1, Y0 + .03, 0); e.shake(.22); W.fx(e, 'star', { x: X1, y: Y0 + .5, z: .2, s: 6, d: .5, rv: 1, a: 1, c: '#b58aff' }); };

      /* ----- 每一格 ----- */
      g.mode = function (dt) {
        var q, s, o, i, u, c; z.t += dt; t += dt; cool -= dt; if (WH !== e.W * 1e4 + e.H) { WH = e.W * 1e4 + e.H; c1(); if (z.ph === 'q') { for (i in C1) CM[i] = C1[i]; g.cam.fn(0); lay(); } }
        if (z.au !== undefined) au = z.au;
        if (z.ph === 'i') {   /* 從天上飛下來：先看到整座宮殿 ➜ 落地 */
          if (!TX.ok) t = Math.min(t, .2); u = clamp((t - .25) / 1.05, 0, 1); S.th = (1 - eo(clamp(t / 1.7, 0, 1))) * -.55; S.ps = S.th; if (ev === 0) { p.y = Y0 + 11 * (1 - u * u); h.set(u < .8 ? 'fall' : 'jump'); p.on = 0; p.look = near(h.yaw, PI); if (u >= 1) { ev = 1; p.on = 1; p.y = Y0; h.air = 0; h.sq = .22; h.set('land'); e.shake(.16); z.kf = .8; e.ring({ x: X1, y: Y0 + .08, z: 0 }, 4.6, { c: D.lc, m: .55, rx: -PI / 2 + .35 }); W.fx(e, 'star', { x: X1, y: Y0 + .5, z: .2, s: 6, d: .5, rv: 1.2, a: 1, c: D.lc }); puff(18); w.wv.set(S.x, S.z, 0, .8); wv = 1; } }
          cam(ev ? C1 : { x: X1, y: Y0 + lerp(6.4, 3.2, u), z: por ? 10.5 : 8.4, lx: X1, ly: Y0 + lerp(10.6, 2.4, u * u), lz: -14, f: 58 }, dt, ev ? 5.5 : 6); if (ev && t > 1.85) { z.t1 = S.th; free(14, 'lamp'); }
        } else cam(C1, dt, 4);
        if (z.ph === 'f') {
          z.ft += dt; q = want(); run(dt, q); body(dt); if (q) tw = 0; else tw += dt;
          lamps.forEach(function (o) { if (o.li < 0 && goal === 'lamp' && Math.pow(o.x - S.x, 2) + Math.pow(o.z - S.z, 2) < 5.3) light(o); });
          /* 甲蟲靠近 ➜ 自動一刀（一次可以打倒好幾隻）*/
          if (cool < 0) { c = bots.filter(function (f) { return f.on && f.s > .6 && f.d < 2.7; }); if (c.length) { cool = .34; s = w.at(c[0].x, c[0].z); u = Math.atan2(s[0] - X1, -s[1]); S.ps = near(S.ps, S.th + u); h.cn = (h.cn || 0) + 1; p.sl = p.slm = .34; g.stop = .05; W.fxSlash(e, h.cn, X1 + Math.sin(u) * 1.2, Y0 + 1.1, u >= 0 ? 1 : -1, 4.4); c.forEach(function (f) { f.die(); if (goal === 'bot' && cnt < mx) count(); }); e.shake(.06); } }
          if (goal === 'lamp' && bots.filter(function (f) { return f.on; }).length < 2 && (cool2 -= dt) < 0 && z.ft < z.fs - 3) { cool2 = 1.6; spawn(); }
          if (cnt >= mx && !z.dn) { z.dn = .001; z.ft = Math.max(z.ft, z.fs - 1.0); if (goal === 'lamp') { ar.kt = .22; } g.after(.25, function () { if (g.sky === z && z.ph === 'f') N.big(g, 'GREAT!', { sec: .8, y: por ? '36%' : '25%' }); }); w.wv.set(S.x, S.z, 0, .9); wv = 1; }
          if (z.ft > z.fs) { /* 時間到：剩下的燈自己亮、剩下的甲蟲飛走 */ z.dn = 0; lamps.forEach(function (o, i) { if (o.li < 0) g.after(i * .07, function () { light(o, 1); }); }); bots.forEach(function (f, i) { if (f.on) g.after(.05 * i, function () { f.die(); }); }); z.ph = 'w'; t = 0; z.tg = z.jd = null; js.classList.remove('on'); hud.classList.remove('on'); if (g._fh) N.hintOff(g, 1); /* 轉向場地中間，前面才有地方 */ z.t1 = S.x * S.x + S.z * S.z > 36 ? near(S.th, Math.atan2(-S.x, S.z)) : S.th; if (goal === 'lamp') ar.kt = .22; }
        } else if (z.ph === 'w') { run(dt, null); S.ps = near(S.th, S.ps); S.ps += (S.th - S.ps) * kf(dt, 6); body(dt); if (t > .75 && Math.abs(z.t1 - S.th) < .06) ask(); }
        else if (z.ph === 'q') { if (z.dd) dashUp(dt); else { S.v = 0; if (p.sl <= 0) { S.ps = near(S.th, S.ps); S.ps += (S.th - S.ps) * kf(dt, 7); } if (z.ms) { z.ms += dt; z.hole.scale.setScalar(3.1 * ss(0, .3, z.ms)); z.hole.material.uniforms.uA.value = ss(0, .2, z.ms); h.set('hurt'); } else body(dt); } }
        else if (z.ph === 'x') {   /* 拱門打開 ➜ 轉過去 ➜ 跑進去 */
          s = w.at(ar.x, ar.z); u = Math.atan2(s[0] - X1, -s[1]); q = Math.sqrt(Math.pow(s[0] - X1, 2) + s[1] * s[1]);
          if (ev === 0) { ev = 1; z.t1 = near(S.th, S.th + u); lamps.forEach(function (o) { var a = w.at(o.x, o.z), b = w.at(ar.x, ar.z, [0, 0]), i, y = Y0 + o.y + o.h * .6; for (i = 0; i < 16; i++) { var v = rnd(.6, 1.1); e.p(a[0], y, a[1], (b[0] - a[0]) / v, (Y0 + ar.cy - y) / v + rnd(-1, 1), (b[1] - a[1]) / v, v, rnd(.3, .7), lit.clone().multiplyScalar(1.6), 0, 0, 0); } }); }
          if (ev === 1 && t > .75) { ev = 2; N.big(g, 'GO!', { sec: .7, y: por ? '36%' : '26%' }); C3.row([S.x, S.z], [ar.x, ar.z], 9); }
          if (ev < 2) { run(dt, null); S.ps = near(S.th, S.ps); S.ps += (S.th - S.ps) * kf(dt, 6); body(dt); } else if (ev === 2) { z.t1 = null; run(dt, [u, 1, 11.5, 1.5]); body(dt); if (q < 4.6 || t > 5) { ev = 3; z.jt = 0; z.jx = S.x; z.jz = S.z; p.on = 0; h.sq = -.16; puff(8); z.kf = 1; } }
          else { z.jt += dt / .62; u = Math.min(1, z.jt); S.x = lerp(z.jx, ar.x, u); S.z = lerp(z.jz, ar.z, u); p.y = Y0 + Math.sin(u * PI * .62) * 1.7; h.big = lerp(1, .22, u * u); h.set(u < .3 ? 'jump' : 'spin'); if (u >= .3) h.pit = (h.pit + dt * 820) % 360; p.look = near(h.yaw, PI); if (u > .62 && ev === 3) { ev = 4; W.fx(e, 'clock', { x: X1, y: Y0 + ar.cy, z: -1, s: 7, d: .8, rv: 5, a: 1.1, ro: 9 }); c = e.scr(V(X1, Y0 + 1.6, -1), 0); N.leave(g, z, { x: clamp(c.x / e.W, .1, .9), y: clamp(1 - c.y / e.H, .1, .9) }); } }
        }
        /* 鏡頭轉到要去的方向（跑的時候由手指決定）*/
        if (z.ph !== 'f' && z.ph !== 'i' && z.t1 !== null && z.t1 !== undefined) S.th += (near(S.th, z.t1) - S.th) * kf(dt, z.ph === 'q' ? 7.5 : 4.5);
        /* 燈：亮了以後有光；還沒亮的有一道光柱 */
        lamps.forEach(function (o) { o.y = D.fly ? D.fly + Math.sin(z.t * 1.4 + o.ph) * .14 : 0; var a = w.at(o.x, o.z); if (o.li >= 0) { o.li = Math.min(1, o.li + dt * 3); w.gl.push([a[0], Y0 + o.y + o.h * (D.fly ? .66 : .80), a[1] + .1, 2.3 + .15 * Math.sin(z.t * 3 + o.ph), lit, .34 * o.li + o.pu * .3, 0]); w.gl.push([a[0], Y0 + .03, a[1], 2.7, lit, .36 * o.li, 1]); } else if (goal === 'lamp' && z.ph === 'f') { u = .5 + .5 * Math.sin(z.t * 4 + o.ph); w.gl.push([a[0], Y0, a[1], .55, lit, .34 + .16 * u, 2]); w.gl.push([a[0], Y0 + .03, a[1], 1.5 + .2 * u, lit, .30, 1]); } });
        if (wv) { w.wv.z += dt * 24; w.wv.w = Math.max(0, w.wv.w - dt * .62); if (w.wv.z > 44) { wv = 0; w.wv.w = 0; } }
        /* 箭頭 */
        o = z.ph === 'f' ? nearest() : null; c = arrow.material.uniforms.uA; c.value += ((o ? .85 + .15 * Math.sin(z.t * 6) : 0) - c.value) * kf(dt, 9); if (o) { s = w.at(o.x, o.z); u = Math.atan2(s[0] - X1, -s[1]); q = 1.5 + .12 * Math.sin(z.t * 6); arrow.position.set(X1 + Math.sin(u) * q, Y0 + .05, -Math.cos(u) * q); arrow.rotation.y = -u; } arrow.visible = c.value > .02;
        bots = bots.filter(function (f) { return f.up(dt); }); C3.up(dt); ar.up(dt); amb(dt); B.px = X1; w.draw(dt); if (z.ph === 'q') hold();
      };
      z.st8 = function () { return { ph: z.ph, k: k, cnt: cnt, mx: mx, goal: goal, S: [+S.x.toFixed(2), +S.z.toFixed(2), +S.th.toFixed(2)], bots: bots.filter(function (f) { return f.on; }).length, coins: C3.L.length, ar: +ar.k.toFixed(2), ok: TX.ok, it: w.it.length }; }; z.lamps = lamps; z.near8 = nearest;
      c1(); w.turn();
    },
    end: function (g, z) { [z.js, z.hud].forEach(function (d) { if (d && d.parentNode) d.parentNode.removeChild(d); }); g.hero.big = 0; g.hero.pit = 0; g.hero.fl = 0; g.p.z = 0; g.p.look = undefined; g.cam.D = 10.6; setTimeout(function () { if (!g.sky || g.sky.M !== 'roam') { free(); if (!g.sky) g.skyPre(); } }, 900); }
  };

  /* 字的位置：先隨便放，ask() 會照螢幕排好 */
  var SP0 = P.spread; P.spread = function (s, L) { if (!s.rm) return SP0.call(this, s, L); return L.map(function (q, i) { return [X1 + i * .01, Y0 + 2 + i * .01]; }); };
  /* 字在主角前後（z3）➜ 光環也放在那裡 */
  var OU0 = W.Orb.prototype.up; W.Orb.prototype.up = function (dt) { OU0.call(this, dt); if (this.q.z3 !== undefined) this.G.position.z = this.q.z3; };
  /* 手指 */
  var TC0 = P.tch; P.tch = function (ty, ev) { var g = this, z = g.sky; if (z && z.M === 'roam' && z.hand) { z.hand(ty, ev); return true; } return TC0.call(g, ty, ev); };
  var BD0 = P.bad; P.bad = function (q) { var g = this, z = g.sky; if (z && z.M === 'roam' && z.ph === 'q' && z.miss && !g.demoQ) z.miss(); return BD0.call(g, q); };
  W._roam = { PT: PT, KEYS: KEYS, load: load, st: function () { return TX; } };
})();
