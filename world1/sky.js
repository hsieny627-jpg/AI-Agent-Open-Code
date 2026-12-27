/* world1/sky.js — 《World One》奇幻的地方（老師 2026-12-25 訊息 45、49）
   老師的話：「到…天空 或 地底 或 海裡 或 城市 或 其他星球 或 外太空 或 銀河系等 意想不到的奇幻聖地…在天空或神秘聖地 飛翔 滑翔翼 或 游泳 或 遨遊虛幻太空」
   圖 ＝ 老師給的 01～08 奇幻場景＋stage2～5（world1/_sky.py 切成三層：最遠、中間、最近，各自有遠近）。
   一次去哪裡、左右翻不翻、什麼天色、怎麼玩、坐什麼，全部從 W.bag 抽，輪完才會再出現。
   怎麼玩（W.SKYM）：fly 手指帶著飛、dive 飛進畫裡穿光圈、star 把星星連成星座、eat 變成黃金光龍吃字。
   🔒 題目出來以後畫面只有慢慢飄，不震、不擋字；點錯一樣掉進神祕地宮。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, S = W.sh, B = W.B, P = W.Game.prototype, PI = Math.PI, X1 = 0, Y1 = 900, NO = function () { };
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function hx(h) { return V(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); }

  /* ===== 每一個地方 =====
     fo ＝ 畫裡最重要的東西在哪裡（左下角 0,0、右上角 1,1）；li ＝ 主角身上的光 [主光, 多亮, 天光, 地光, 多亮, 邊光]；ef ＝ 畫裡面會動的東西（1 水 2 岩漿 3 極光 4 霓虹 5 銀河 6 水晶 7 瀑布）；am ＝ 飄的東西；ir ＝ 轉場顏色 */
  var PL = W.SKYP = {
    sea: { n: '深海宮殿', fo: [.632, .60], li: ['#e6fdff', 2.6, '#8fe6ee', '#0e5876', 1.10, '#8ff4ff'], ef: 1, am: 'bub', ir: 'aqua', wa: 1 },
    neon: { n: '霓虹天空城', fo: [.632, .60], li: ['#ece4ff', 2.4, '#8f8cff', '#2c1e6c', 1.05, '#ff7af0'], ef: 4, am: 'lane', ir: 'violet' },
    crys: { n: '水晶地下世界', fo: [.632, .62], li: ['#ffe6ff', 2.4, '#b79cff', '#2a1c54', 1.0, '#ff9cf0'], ef: 6, am: 'glint', ir: 'violet' },
    cloud: { n: '雲端王國', fo: [.650, .62], li: ['#fff0d8', 2.9, '#ffdccb', '#c79aa6', 1.10, '#fff0c0'], ef: 7, am: 'cloud', ir: 'rose' },
    gala: { n: '銀河之心', fo: [.688, .55], li: ['#e4ecff', 2.5, '#7a90e0', '#161a48', 1.0, '#7ff4ff'], ef: 5, am: 'star', ir: 'blue' },
    volc: { n: '巨龍火山', fo: [.650, .56], li: ['#ffd9b8', 2.7, '#c46a50', '#4c160a', 1.05, '#ff9a4a'], ef: 2, am: 'ember', ir: 'gold' },
    gard: { n: '巨人花園', fo: [.640, .70], li: ['#fff6dc', 2.9, '#dcf0c4', '#5e7c3e', 1.10, '#fff3b0'], ef: 7, am: 'poll', ir: 'gold' },
    auro: { n: '極光冰原', fo: [.640, .62], li: ['#e4f6ff', 2.6, '#8fd4e8', '#1e4060', 1.05, '#8fffd0'], ef: 3, am: 'snow', ir: 'ice' },
    crys3: { n: '玫瑰水晶洞', fo: [.656, .62], li: ['#ffeadc', 2.5, '#d8a4e8', '#3a2050', 1.0, '#ffb0d8'], ef: 6, am: 'glint', ir: 'rose' },
    volc2: { n: '黑曜龍門', fo: [.650, .56], li: ['#ffdcc0', 2.5, '#7c88a8', '#4c1a0c', 1.0, '#ff9a4a'], ef: 2, am: 'ember', ir: 'blue' },
    stage2: { n: '雷光峽谷', fo: [.62, .55], li: ['#ffe8d0', 2.7, '#e0a890', '#6a2c1c', 1.05, '#8fd4ff'], ef: 0, am: 'ember', ir: 'gold' },
    stage3: { n: '黃金草原', fo: [.60, .55], li: ['#fff2cc', 2.9, '#ffe2a0', '#7c6420', 1.10, '#fff0b0'], ef: 0, am: 'poll', ir: 'gold' },
    stage4: { n: '星空水晶島', fo: [.60, .58], li: ['#e6ecff', 2.5, '#8c9cf0', '#1c2060', 1.05, '#8fe8ff'], ef: 3, am: 'star', ir: 'violet' },
    stage5: { n: '風暴鐘城', fo: [.60, .58], li: ['#e8f0ff', 2.5, '#90a4c8', '#24304c', 1.0, '#9fd8ff'], ef: 0, am: 'cloud', ir: 'blue' },
    /* 老師 2026-12-26 訊息 50 的新圖（15～20）*/
    cast: { n: '夕陽城堡', fo: [.36, .66], li: ['#ffdcae', 2.8, '#c9a08c', '#3c2a24', 1.05, '#ffb45a'], ef: 0, am: 'poll', ir: 'gold' },
    stad: { n: '天空體育場', fo: [.50, .38], li: ['#e6f0ff', 2.6, '#7fa4f0', '#18245c', 1.05, '#7ff0ff'], ef: 4, am: 'lane', ir: 'blue' },
    moon: { n: '月光神殿', fo: [.65, .72], li: ['#dfe8ff', 2.5, '#7c92cc', '#1a2140', 1.05, '#ffb46a'], ef: 0, am: 'leaf', ir: 'blue' },
    moon2: { n: '楓月山城', fo: [.64, .62], li: ['#dfe8ff', 2.5, '#7c92cc', '#1a2140', 1.05, '#ffb46a'], ef: 0, am: 'leaf', ir: 'rose' },
    colo: { n: '太空競技場', fo: [.50, .48], li: ['#fff6e6', 2.9, '#9fb4f0', '#3c3a5c', 1.10, '#ffd97a'], ef: 0, am: 'star', ir: 'white' },
    base: { n: '機甲基地', fo: [.50, .58], li: ['#ffe8c8', 2.6, '#7890a8', '#2a2420', 1.0, '#ffd08a'], ef: 0, am: 'spark', ir: 'gold' },
    sanc: { n: '光之聖殿', fo: [.565, .45], li: ['#fff2cc', 2.8, '#cfd8b0', '#4c5c3c', 1.08, '#fff0b0'], ef: 7, am: 'poll', ir: 'gold' },
    ice: { n: '寒冰地宮', fo: [.60, .55], li: ['#dff2ff', 2.4, '#7fb4dc', '#12304c', 1.0, '#8fe8ff'], ef: 0, am: 'snow', ir: 'ice' }
  };
  var LIST = W.SKYL = ['sea', 'neon', 'crys', 'cloud', 'gala', 'volc', 'gard', 'auro', 'crys3', 'volc2', 'stage2', 'stage3', 'stage4', 'stage5', 'cast', 'stad', 'moon', 'moon2', 'colo', 'base', 'sanc'];   /* ice ＝ 地宮用 */
  /* 天色：[紅, 綠, 藍, 多濃]；同一張畫每一次看起來不一樣 */
  var TONE = { a: [1, 1, 1, 0], gold: [1.16, 1.02, .78, .75], night: [.62, .72, 1.12, .70], rose: [1.12, .88, 1.06, .75], jade: [.82, 1.08, 1.0, .75] };

  /* ===== 三層有遠有近的畫 ===== */
  var GX = 96, GY = 42;
  function grid(cv) {
    var pos = [], ix = [], id = {}, i, j, a, b, bit = function (x, y) { if (!cv) return 1; x = x < 0 ? -1 - x : x > GX - 1 ? 2 * GX - 1 - x : x; y = y < 0 ? -1 - y : y > GY - 1 ? 2 * GY - 1 - y : y; var n = (GY - 1 - y) * GX + x; return parseInt(cv.charAt(n >> 2), 16) >> (3 - (n & 3)) & 1; }, vt = function (x, y) { var k = x + ',' + y; if (id[k] === undefined) { id[k] = pos.length / 3; pos.push(x / GX, y / GY, 0); } return id[k]; };
    for (j = -3; j < GY + 3; j++) for (i = -18; i < GX + 18; i++) { if (!bit(i, j)) continue; a = vt(i, j); b = vt(i + 1, j); ix.push(a, b, vt(i + 1, j + 1), a, vt(i + 1, j + 1), vt(i, j + 1)); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(ix); return g;
  }
  var VS = 'uniform sampler2D uD;uniform vec4 uP,uZ;uniform vec3 uK;uniform float uLy;varying vec2 vU;varying float vW;vec2 mir(vec2 u){u=abs(u);return 1.-abs(1.-u);}void main(){vec2 u=position.xy,m=mir(u);vec3 D=texture2D(uD,m).rgb;float iz=mix(.42,1.55,dot(D,uK));vec2 q=(u-.5)*vec2(4.6656,2.);q.x*=uZ.w;vec2 s=(q-uP.xy-uP.zw*(iz-1.));float w=1.-uZ.x*iz;vW=w;w=max(w,.03);s/=w;vU=m;gl_Position=vec4(s.x/(uZ.y*uZ.z),s.y/uZ.y,uLy<.5?.99999:uLy<1.5?.9999:.9995,1.);}';
  /* W.INV 要等第一個地方做好才有 ➜ 用的時候才組起來 */
  var FS = function () { return 'precision highp float;uniform sampler2D t,uN;uniform float uTm,uE,uA,uLy;uniform vec4 uTi,w1Sd,w1Se,uMn;uniform vec3 uS1,uS2,uS3;varying vec2 vU;varying float vW;' + W.INV + 'void main(){vec2 u=vU;float tm=uTm;if(uE>.5&&uE<1.5)u+=vec2(sin(u.y*38.+tm*1.7),cos(u.x*52.+tm*1.4))*vec2(.0008,.0015);vec4 x=texture2D(t,u);float al=uLy<.5?1.:x.a*smoothstep(.02,.30,vW);if(al<.004)discard;vec3 k=uLy<.5?x.rgb:x.rgb/max(x.a,.004);float mx=max(k.r,max(k.g,k.b)),mn=min(k.r,min(k.g,k.b)),sa=mx-mn,lu=dot(k,vec3(.3,.59,.11));' +
    'if(uE<.5){}else if(uE<1.5){float n=texture2D(uN,u*vec2(2.6,.9)+vec2(tm*.021,tm*.013)).r,n2=texture2D(uN,u*vec2(5.,2.4)+vec2(-tm*.03,tm*.02)+n*.1).g,w=1.-abs(n2*2.-1.);w=pow(w,7.);k*=.92+.22*n;k+=vec3(.5,1.,.95)*w*(uLy>1.5?.20*smoothstep(.55,.05,u.y):.09*smoothstep(.3,.9,u.y));}' +
    'else if(uE<2.5){float h=smoothstep(.30,.62,k.r-k.b)*smoothstep(.45,.8,k.r),n=texture2D(uN,u*vec2(5.,2.6)+vec2(0.,tm*.09)).r;k+=k*h*(n*1.1-.30);}' +
    'else if(uE<3.5){float h=smoothstep(.02,.20,max(k.g-k.r,0.))*smoothstep(.50,.70,u.y)*step(uLy,.5),n=texture2D(uN,vec2(u.x*3.+tm*.040,u.y*.5-tm*.012)).r;k*=1.+h*(n*1.7-.66);}' +
    'else if(uE<4.5){float h=smoothstep(.30,.62,sa)*smoothstep(.45,.9,mx);k+=k*h*(.22*sin(tm*2.2+u.x*26.+u.y*14.)+.14);}' +
    'else if(uE<5.5){float h=smoothstep(.10,.35,k.g-k.r)*smoothstep(.35,.7,mx);k+=k*h*(.28+.30*sin(tm*1.6));float n=texture2D(uN,u*vec2(23.,10.)+tm*.02).b;k+=k*smoothstep(.55,.95,lu)*(n-.4)*.9*step(uLy,.5);}' +
    'else if(uE<6.5){float h=smoothstep(.16,.42,sa)*smoothstep(.35,.75,mx),g=pow(.5+.5*sin(u.x*34.+u.y*21.-tm*1.5),22.);k+=mix(k,vec3(1.),.5)*h*g*.50;}' +
    'else{float h=smoothstep(-.03,.05,k.b-k.r)*smoothstep(.62,.84,lu)*step(.5,uLy),n=texture2D(uN,vec2(u.x*52.,u.y*2.6+tm*.60)).r;k+=(n-.46)*.55*h;}' +
    'k=mix(k,k*uTi.rgb,uTi.a);if(w1Sd.z>0.){float q=mix(w1Se.w,w1Sd.w,smoothstep(w1Sd.z*.80,w1Sd.z+4.,distance(gl_FragCoord.xy,w1Sd.xy)));vec2 md=(vU-uMn.xy)*vec2(2.3328,1.);float r=length(md);vec3 s;if(uLy<.5){float n=texture2D(uN,md*1.9+.31).r*.62+texture2D(uN,md*4.6).g*.38,cl=texture2D(uN,vec2(vU.x*1.5+uTm*.004,vU.y*3.2)).r;s=mix(uS1,uS2,smoothstep(.12,.98,vU.y+.10*(cl-.5)));s+=uS1*(lu-.45)*.28;s+=uS3*(exp(-max(r-uMn.z,0.)*4.2)*.62+exp(-max(r-uMn.z,0.)*17.)*.30);float mo=smoothstep(uMn.z+.0035,uMn.z-.0035,r);s=mix(s,uS3*(.80+.26*smoothstep(.30,.66,n)-.10*smoothstep(.5,1.,r/uMn.z)),mo);}else{vec2 dm=normalize(uMn.xy-vU+vec2(.0001))*vec2(.43,1.);float e1=clamp(x.a-texture2D(t,u+dm*.0042).a,0.,1.)*x.a,hz=uLy<1.5?.26*smoothstep(1.25,.0,r):.0;s=mix(vec3(.018,.022,.05),uS1,hz)+uS3*e1*(uLy<1.5?.85:.55);}k=mix(k,s,q);}gl_FragColor=vec4(w1I(clamp(k,0.,1.))*al*uA,al*uA);}'; };
  W.SkyPic = function (e) {
    var q = this; q.e = e; q.G = new T.Group(); q.G.visible = false; e.S.add(q.G); q.n = null; q.ok = 0; q.u = { uTm: S.uTm, uGy: S.uGy, uN: { value: E3.noise() }, uD: { value: null }, uP: { value: new T.Vector4(0, 0, 0, 0) }, uZ: { value: new T.Vector4(0, .84, 1.33, 1) }, uE: { value: 0 }, uTi: { value: new T.Vector4(1, 1, 1, 0) }, uA: { value: 1 }, w1Sd: S.w1Sd, w1Se: S.w1Se, uMn: { value: new T.Vector4(.62, .66, .25, 0) }, uS1: { value: V(.2, .4, 1) }, uS2: { value: V(.02, .05, .3) }, uS3: { value: V(.9, .95, 1) } };
    q.L = [0, 1, 2].map(function (i) { var u = { t: { value: null }, uLy: { value: i }, uK: { value: V(i === 0 ? 1 : 0, i === 1 ? 1 : 0, i === 2 ? 1 : 0) } }, k, m, o; for (k in q.u) u[k] = q.u[k]; m = new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS(), transparent: i > 0, depthWrite: false, toneMapped: false, side: T.DoubleSide });   /* 左右翻面的時候三角形會反過來，兩面都要畫（2026-12-26：以前翻面 ＝ 整張背景不見，變灰色）*/ m.userData.nb = 1; if (i) { m.blending = T.CustomBlending; m.blendSrc = T.OneFactor; m.blendDst = T.OneMinusSrcAlphaFactor; m.blendSrcAlpha = T.OneFactor; m.blendDstAlpha = T.OneMinusSrcAlphaFactor; } o = new T.Mesh(new T.BufferGeometry(), m); o.frustumCulled = false; o.renderOrder = -99 + i; q.G.add(o); return o; });
  };
  W.SkyPic.prototype = {
    /* 先下載下一張（一次一張圖送進顯示卡，不會卡一下）*/
    load: function (n, cb) {
      var q = this, c = 0, D = W.SKYDIR || '../../world1/sky/'; if (q.n === n) { if (cb && q.ok) cb(); return; } q.free(); q.n = n; q.ok = 0; q.T = [];
      ['d', '0', '1', '2'].forEach(function (k, i) {
        var im = new Image(), t = new T.Texture(); t.colorSpace = T.NoColorSpace; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; if (i === 0) { t.generateMipmaps = false; t.minFilter = t.magFilter = T.LinearFilter; } else { t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 2; t.premultiplyAlpha = i > 1; } q.T.push(t);
        im.onload = function () { if (q.n !== n) return; t.image = im; t.needsUpdate = true; setTimeout(function () { if (q.n !== n) return; try { q.e.R.initTexture(t); } catch (e) { } if (++c === 4) { q.ok = 1; q.set(); if (cb) cb(); } }, 60 * i); }; im.onerror = function () { E3.fail = (E3.fail || 0) + 1; q.bad = 1; }; im.src = D + 'sk_' + n + '_' + k + '.webp';
      });
    },
    set: function () { var q = this, C = W.SKYC && W.SKYC[q.n]; if (q.inv !== W.INV) { q.inv = W.INV; q.L.forEach(function (o) { o.material.fragmentShader = FS(); o.material.needsUpdate = true; }); } q.u.uD.value = q.T[0]; q.L.forEach(function (o, i) { o.material.uniforms.t.value = q.T[i + 1]; o.geometry.dispose(); o.geometry = grid(i && C ? C[i - 1] : null); }); q.u.uE.value = PL[q.n].ef || 0; },
    free: function () { var q = this; (q.T || []).forEach(function (t) { t.dispose(); t.image = null; }); q.T = []; q.n = null; q.ok = 0; q.G.visible = false; },
    /* 畫的哪裡在螢幕中間：x、y ＝ －1～1；cz ＝ 往畫裡面走多深 */
    view: function (x, y, px, py, cz, hv) { var u = this.u; u.uP.value.set(x, y, px, py); u.uZ.value.x = cz || 0; u.uZ.value.y = hv || .84; u.uZ.value.z = this.e.W / this.e.H; }
  };
  /* 畫裡面的一點 ➜ 螢幕上的位置（0～1）*/
  W.SkyPic.prototype.at = function (fx, fy, iz) { var u = this.u, a = u.uP.value, z = u.uZ.value, x = (fx - .5) * 4.6656, y = (fy - .5) * 2, w = 1 - z.x * iz; x = (x - a.x - a.z * (iz - 1)) / w / (z.y * z.z); y = (y - a.y - a.w * (iz - 1)) / w / z.y; return [x * .5 + .5, y * .5 + .5]; };

  /* ===== 先準備好下一個地方 ===== */
  P.skyPre = function () { var g = this; if (!W.SKYC) return; g.skp = g.skp || new W.SkyPic(g.e); if (!g.sky) g.skp.load(W.peek('sp', LIST)); };
  P.skyOK = function () { var g = this; return !!(g.skp && g.skp.ok); };

  /* 飄的東西：從前面飄過來 */
  var AM = {
    bub: function (g, x, y, v) { g.e.p(x + rnd(-6, 8), y - 4.6, rnd(-4, 2), rnd(-.3, .3) - v * .15, rnd(1.4, 3.4), 0, rnd(1.6, 2.6), rnd(.06, .26), lin('#dffcff').multiplyScalar(.9), 6, -.4, .2); },
    lane: function (g, x, y, v) { g.e.p(x + 11, y + rnd(-4, 5.4), rnd(-9, -1), -rnd(16, 34), 0, 0, 1.1, rnd(.10, .24), lin(pick(['#7ff4ff', '#ff8af0', '#ffe27a'])).multiplyScalar(1.6), 1, 0, 0); },
    glint: function (g, x, y, v) { g.e.p(x + rnd(-7, 9), y + rnd(-3.6, 5.4), rnd(-5, 1.4), -.5 - v * .2, rnd(-.2, .5), 0, rnd(.9, 1.8), rnd(.14, .42), lin(pick(['#ff9cf0', '#c9a0ff', '#8ff4ff', '#ffffff'])).multiplyScalar(1.4), 3, 0, 0); },
    cloud: function (g, x, y, v) { g.e.p(x + 11, y + rnd(-4.4, -1.4), rnd(-7, 1.6), -rnd(3, 7) - v * .4, rnd(-.1, .2), 0, 3.0, rnd(1.6, 3.4), lin('#ffe9dc').multiplyScalar(.34), 2, 0, 0); if (Math.random() < .3) g.e.p(x + rnd(-6, 9), y + 5, rnd(-3, 1), -1.4 - v * .2, -rnd(.6, 1.6), 0, 2.4, rnd(.10, .22), lin(pick(['#ffb8d0', '#fff0c0'])).multiplyScalar(1.1), 3, 0, 0); },
    star: function (g, x, y, v) { g.e.p(x + 11, y + rnd(-4, 5.4), rnd(-9, 0), -rnd(5, 15) - v, 0, 0, 1.6, rnd(.08, .30), lin(pick(['#bfeaff', '#ffffff', '#ffd97a', '#c9a0ff'])).multiplyScalar(1.5), pick([0, 3, 3]), 0, 0); },
    ember: function (g, x, y, v) { g.e.p(x + rnd(-6, 9), y - 4.4, rnd(-5, 1.6), rnd(-1.4, .4) - v * .15, rnd(1.6, 4.2), 0, rnd(1.4, 2.4), rnd(.08, .24), lin(pick(['#ff8a2a', '#ffc24a', '#ff5a2a'])).multiplyScalar(1.8), 4, -.2, .2); },
    poll: function (g, x, y, v) { g.e.p(x + rnd(-6, 9), y + rnd(-4, 4), rnd(-4, 1.6), rnd(-.8, .2) - v * .2, rnd(-.1, .7), 0, rnd(1.8, 3), rnd(.10, .30), lin(pick(['#fff3b0', '#ffe27a', '#d8ffb0'])).multiplyScalar(1.1), pick([0, 0, 3]), 0, .1); },
    leaf: function (g, x, y, v) { g.e.p(x + rnd(-5, 11), y + 5.4, rnd(-5, 2), -rnd(.8, 2.6) - v * .25, -rnd(.8, 1.9), 0, 3.8, rnd(.12, .30), lin(pick(['#e23a22', '#ff7a2e', '#c4261c'])).multiplyScalar(1.15), 5, 0, 0); if (Math.random() < .25) g.e.p(x + rnd(-6, 9), y + rnd(-4, 3), rnd(-4, 1), -.4 - v * .2, rnd(.1, .5), 0, 2.4, rnd(.12, .26), lin('#ffc06a').multiplyScalar(1.2), 0, 0, 0); },
    spark: function (g, x, y, v) { g.e.p(x + rnd(-6, 10), y + rnd(1, 5.4), rnd(-6, 0), rnd(-1.6, .6) - v * .2, -rnd(.6, 2.4), 0, rnd(.8, 1.5), rnd(.06, .16), lin(pick(['#ffd08a', '#fff3cc', '#7fe8ff'])).multiplyScalar(1.7), 1, 3, .3); },
    snow: function (g, x, y, v) { g.e.p(x + rnd(-5, 11), y + 5.6, rnd(-5, 2), -rnd(.6, 2) - v * .2, -rnd(1, 2.4), 0, 3.6, rnd(.08, .24), lin('#eafcff').multiplyScalar(.95), 7, 0, 0); }
  };

  /* ===== 星輪排成的形狀（一次一種）===== u ＝ 0～1 ➜ [x, y] */
  var FM = {
    wave: function (u) { return [u * 17, Math.sin(u * TAU * 1.5) * 1.7 + .8]; }, arc: function (u) { return [u * 15, Math.sin(u * PI) * 3.2 - .6]; }, helix: function (u, i) { return [u * 16, Math.sin(u * TAU * 1.5 + (i % 2) * PI) * 1.6 + .8]; },
    star: function (u) { var a = u * TAU, k = Math.floor(u * 10), f = u * 10 - k, r0 = k % 2 ? 1.15 : 2.6, r1 = k % 2 ? 2.6 : 1.15, a0 = k / 10 * TAU + PI / 2, a1 = (k + 1) / 10 * TAU + PI / 2; return [7 + lerp(Math.cos(a0) * r0, Math.cos(a1) * r1, f), .8 + lerp(Math.sin(a0) * r0, Math.sin(a1) * r1, f)]; },
    heart: function (u) { var a = u * TAU; return [7 + 2.4 * Math.pow(Math.sin(a), 3), 1.0 + (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * .155]; }, loop: function (u) { var a = u * TAU - PI / 2; return [7 + Math.cos(a) * 2.5, .9 + Math.sin(a) * 2.5]; }, zig: function (u) { var k = u * 4, f = Math.abs((k % 2) - 1); return [u * 17, f * 3.6 - 1.0]; }, bolt: function (u) { return [u * 15 + (u > .5 ? -2 : 0), 3.2 - u * 5 + (u > .5 ? 1.6 : 0)]; }
  };
  var FN = { wave: 16, arc: 14, helix: 20, star: 20, heart: 18, loop: 14, zig: 17, bolt: 14 };   /* 一個形狀幾個星輪：看得出形狀、不會疊在一起 */
  function coins(x, y) { var f = W.bag('fm', Object.keys(FM)), L = [], i, q, n = FN[f]; for (i = 0; i < n; i++) { q = FM[f](i / n, i); L.push([x + q[0], y + q[1]]); } return L; }

  /* ===== 加速光圈：飛過去 ➜ 衝一下 ===== */
  function Ring(g, x, y, par) {
    var q = this; q.x = x; q.y = y; q.on = 1; q.t = 0; q.G = new T.Group(); q.G.position.set(x, y, 0); var m = q.m = W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { c1: lin('#ffb52e'), c2: lin('#fff6cf'), uA: 1 }, vd: 'varying vec3 vN;', v: 'wp=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);', fd: 'uniform vec3 c1,c2;uniform float uA;varying vec3 vN;', f: 'vec3 E=normalize(cameraPosition-vWp);float f=1.-abs(dot(normalize(vN),E));float s=pow(.5+.5*sin(vUv.x*6.2832*8.-uTm*9.),4.);vec3 c=mix(c1,c2,f*.6+s*.5)*(.75+.9*s);gl_FragColor=vec4(c*uA,.6*uA);' });
    [[1.5, .085], [1.22, .035]].forEach(function (r, i) { var o = new T.Mesh(new T.TorusGeometry(r[0], r[1], 8, 56), m); o.frustumCulled = false; o.renderOrder = 11; q.G.add(o); }); q.G.rotation.y = -(PI / 2 - .55);   /* 轉向鏡頭：從右邊飛過來的時候看得到中間的洞 */ par.add(q.G);
  }
  Ring.prototype.up = function (dt, g) { var q = this, p = g.p, d; q.t += dt; q.G.children[1].rotation.z -= dt * 2; if (q.on === 1 && Math.abs(p.x - q.x) < .6 && Math.abs(p.y + .9 - q.y) < 1.6) { q.on = 2; q.t = 0; g.sky.bo = 1; g.gain(3, q); W.fx(g.e, 'star', { x: q.x, y: q.y, z: .2, s: 5, d: .45, rv: 1.2, a: 1.1 }); g.e.ring({ x: q.x, y: q.y, z: 0 }, 3, { c: '#ffe27a', m: .4 }); } if (q.on === 2) { d = 1 + q.t * 3; q.G.scale.setScalar(d); q.m.uniforms.uA.value = Math.max(0, 1 - q.t * 2.6); if (q.t > .4) { q.on = 0; q.G.visible = false; } } };

  /* ===== 到了：哪裡、怎麼玩、什麼天色 ===== */
  var stage = null;
  function Stage(g) { var q = this; q.G = new T.Group(); q.ups = []; q.cull = []; q.isles = []; q.z = { dust: '#ffffff', low: -9999, x0: -9999, x1: 9999, len: 9999 }; q.top = function () { return -1e9; }; g.e.S.add(q.G); }
  P.skyIn = function (k, o) {
    var g = this, p = g.p, c = g.cam, q = g.skp, n = W.bag('sp', LIST), L, z, M, r, lf = k === 'lift' && g.rd; if (lf) { g.rd = null; k = 'tower'; } if (q.n !== n) n = q.n; L = PL[n]; o = o || {}; M = W.bag('sm', Object.keys(W.SKYM), function (m) { return !(k === 'drag' && (m === 'dive' || m === 'eat' || W.SKYM[m].foot || W.SKYM[m].nd)); }); g.H.zn.classList.remove('on');
    g.stow(); g.look1({}); g.dkO = g.O; g.O = g.skS = g.skS || new Stage(g); g.O.G.visible = true; g.dyn = new T.Group(); g.O.G.add(g.dyn); q.G.visible = true; q.u.uZ.value.w = o.fl !== undefined ? o.fl : +W.bag('sf', ['1', '-1']); r = TONE[W.bag('st', Object.keys(TONE))]; q.u.uTi.value.set(r[0], r[1], r[2], r[3]); q.u.uA.value = 1; q.u.uE.value = L.ef || 0; r = L.li; g.stageLit({ k: r[0], ki: r[1], h: r[2], g: r[3], hi: r[4], r: r[5] });
    z = g.sky = { n: n, L: L, M: M, m: W.SKYM[M], t: 0, bx: X1, v: 0, vt: 9, tx: -2.8, ty: 0, bo: 0, q: o.n || 1, pan: 0, pt: 0, cz: 0, cx: 0, cy: 0, kf: 0, fx: q.u.uZ.value.w > 0 ? L.fo[0] : 1 - L.fo[0], fy: L.fo[1], rings: [], am: 0, k: k };
    g.trp = 0; p.st = 'play'; p.on = 0; p.vx = p.vy = 0; p.dir = 1; p.z = 0; p.sl = p.ju = 0; p.look = undefined; B.px = X1; B.py = Y1; g.hero.pit = g.hero.roll = 0; g.hero.big = 0; g.hero.yaw = .86; g.hero.air = 1; g.hero.jumpTo(); g.foes = []; g.coins = { up: NO };
    if (W.SKYM[M].foot) { g.hero.fly && g.hero.fly(null); } else if (!g.rd && M !== 'eat' && (k === 'tower' || k === 'mirror' || k === 'door' || !k)) { /* 沒有交通工具 ➜ 長出翅膀 */ var w = W.bag('fw', (W.FWL || Object.keys(W.FW)), function (x) { return x !== g.wgk; }); g.hero.fly(w); g.wgk = w; }
    if (g.rideView) g.rideView(z.m.back); z.m.go(g, z); r = g._ww; if (!(r && r.parentNode && /^ww/.test(r.className))) g.title('', L.n);   /* 一次只出一個大字：有玩法的名字 ➜ 不再寫地方的名字 */ g.e.C.init = 0; c.fn(0); if (lf) g.liftOut(lf);
  };
  P.skyOff = function () { var g = this, z = g.sky; if (!z) return; g.sky = null; if (z.m.end) z.m.end(g, z); if (g.el && g.hero.arm && g.hero.wk !== g.el.k) g.hero.arm(g.el.k); /* 寶箱給的武器：玩法裡換成弓或盾牌 ➜ 結束拿回來 */ if (g.skp) g.skp.G.visible = false; if (g.skS) { g.skS.G.visible = false; if (z.dy || g.dyn) { var d = g.dyn; if (d && d.parent === g.skS.G) { g.skS.G.remove(d); g.dyn = null; } } } g.cam.fn = null; g.hero.air = 0; g.hero.roll = 0; g.hero.big = 0; g.p.look = undefined; if (g.rd) { g.rd.G.rotation.order = 'XYZ'; } if (g._fh) { g._fh.parentNode && g._fh.parentNode.removeChild(g._fh); g._fh = null; } g.skpN = 1; };

  /* 手指在哪裡 ➜ 遊戲裡的位置 */
  P.toW = function (x, y) { var g = this, c = g.e.cam[0], v = V(x / g.e.W * 2 - 1, 1 - y / g.e.H * 2, .5).unproject(c), o = c.position, d = v.sub(o), k = -o.z / d.z; return [o.x + d.x * k, o.y + d.y * k]; };
  /* 手指拖著飛：第一次有手指示範 */
  P.tch = function (ty, e) { var g = this, z = g.sky, w; if (!z) return false; if (ty === 'd') { z.fid = e.pointerId; } if (z.fid !== e.pointerId) return true; if (ty === 'u') { z.fid = undefined; return true; } w = g.toW(e.clientX, e.clientY); z.fx1 = w[0] - z.bx; z.fy1 = w[1] - Y1 - .9; z.dr = 1; if (g._fh) { g._fh.classList.add('off'); try { localStorage.setItem('w1_fly', String((+localStorage.getItem('w1_fly') || 0) + 1)); } catch (x) { } var d = g._fh; g._fh = null; setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 500); } return true; };
  W.fhCss = function () { if (!document.getElementById('w1fh')) { var s = document.createElement('style'); s.id = 'w1fh'; s.textContent = '.w1ui .fh{position:absolute;left:50%;bottom:calc(5*var(--u));transform:translateX(-50%);z-index:8;pointer-events:none;display:flex;align-items:center;gap:calc(3.4*var(--u));padding:calc(1*var(--u)) calc(3*var(--u));border-radius:calc(2.4*var(--u));background:linear-gradient(180deg,rgba(28,52,126,.94),rgba(11,22,64,.94));border:3px solid #e0b25a;color:#fff;font-size:calc(5*var(--u));white-space:nowrap;transition:opacity .4s}.w1ui .fh.off{opacity:0}.w1ui .fh.fhr{left:63%}@media (orientation:portrait){.w1ui .fh.fhr{left:54%}}.w1ui .fh.fhb{bottom:auto;top:calc(3*var(--u));left:56%}@media (orientation:portrait){.w1ui .fh.fhb{top:calc(24*var(--u));left:50%}}.w1ui .fh i{display:block;width:calc(7*var(--u));height:calc(8.8*var(--u));animation:w1fh 1.6s ease-in-out infinite}.w1ui .fh i svg{width:100%;height:100%;display:block}@keyframes w1fh{0%,100%{transform:translate(calc(-2.4*var(--u)),calc(1*var(--u)))}25%{transform:translate(0,calc(-2*var(--u)))}50%{transform:translate(calc(2.4*var(--u)),calc(1*var(--u)))}75%{transform:translate(0,calc(-2*var(--u)))}}'; document.head.appendChild(s); } };
  P.flyHint = function () { var g = this, n = 0, d; if (g._fh) return; try { n = +localStorage.getItem('w1_fly') || 0; } catch (e) { } if (n >= 2 && !W.FHA) return; W.style(); W.fhCss(); d = g._fh = W.el(g.ui, 'fh', '<i>' + (W.HAND || '') + '</i><b>手指按住，帶著主角飛！</b>'); };

  /* ===== 共用：側面看的飛行 ===== */
  function dist(g, D) { var a = g.e.W / g.e.H; return (D || 10.6) * (a < 1.25 ? Math.min(1.75, 1.25 / a) : 1); }
  function sideCam(g, z) { var s = 0; g.cam.D = 10.6; z.D = z.D || 10.6; g.cam.fn = function (dt) { var e = g.e, D = dist(g, z.D), x = z.bx + z.cx + (e.W < e.H ? -1.0 : .5), y = Y1 + z.cy; s += dt; z.kf *= Math.pow(.12, dt); e.look([x - .16 * D, y + 1.0 + D * .085, D * .987], [x + .19, y + 1.55, 0], 46 + z.kf * 9, 1); if (z.kf > .05) e.pp.rad = Math.max(e.pp.rad, z.kf * .05); }; }
  /* 畫跟著主角走：pt ＝ 走到畫的哪裡（0 ＝ 最左、1 ＝ 最右）*/
  function pic(g, z, dt) { var q = g.skp, a = g.e.W / g.e.H, hv = .84, X = Math.max(.12, 2.3328 - hv * a) * .86, x = z.ctr ? z.ctr[0] : lerp(-X, X, z.pan), sx = clamp((g.p.x - z.bx) * .012, -.08, .08), sy = clamp((g.p.y - Y1) * .016, -.07, .09); z.sx = (z.sx || 0) + (sx - (z.sx || 0)) * Math.min(1, dt * 2); z.sy = (z.sy || 0) + (sy - (z.sy || 0)) * Math.min(1, dt * 2); q.view(x + z.sx, (z.ctr ? z.ctr[1] : 0) + z.sy, x * .72 + z.sx * 1.4, z.sy * .9, z.cz, hv); return x; }
  /* 主角跟著手指（或回到左邊）；交通工具在腳下 */
  function steer(g, z, dt, hx, hy, sp) {
    var p = g.p, h = g.hero, f = 1 - Math.exp(-dt * (sp || 5)), x0 = p.x, y0 = p.y, r = g.rd; if (p.st === 'dash') { p.look = undefined; g.dashUp(dt); if (r) g.rideUp(dt, p.x, p.y - r.q.sy, 0, 0); return; }
    if (r && r.q.hx && !(z.fid !== undefined && z.dr) && !z.lv) hx += r.q.hx * (z.ph === 'f' ? 1 : .7);   /* 長的車子：主角往右一點，車尾才看得到 */
    p.x += (hx - p.x) * f; p.y += (hy - p.y) * f; var vy = (p.y - y0) / Math.max(dt, .001), vx = (p.x - x0) / Math.max(dt, .001); z.ti = (z.ti || 0) + (clamp(vy * 3.2, -24, 24) - (z.ti || 0)) * Math.min(1, dt * 8); h.pit = -z.ti * (r ? .55 : 1); h.fl *= Math.pow(.001, dt); p.vx = z.v + vx; p.vy = vy; p.dir = 1;
    p.sl = (p.sl || 0) - dt; if (p.sl > 0) p.look = undefined; if (r) { r.G.rotation.order = 'ZYX'; r.G.rotation.set(0, r.q.sd || 0, 0); g.rideUp(dt, p.x - (p.sl <= 0 && r.q.sx || 0), p.y - r.q.sy, 0, p.sl <= 0); r.G.rotation.y = r.q.sd || 0; r.G.rotation.z += z.ti * .8 * PI / 180 + (z.rl || 0); } if (p.sl > 0) { h.sk = 1 - p.sl / p.slm; h.set(h.wk === 'bow' ? 'shoot' : 'slash'); } else if (!r) h.set('glide'); h.air = 1;
  }
  function amb(g, z, dt) { z.am -= dt * (z.L.am === 'cloud' ? 5 : 15) * (g.e.q > 1 ? 1 : .5); while (z.am < 0) { z.am += 1; AM[z.L.am || 'star'](g, z.bx, Y1, z.v); } }
  /* 出一題；字在主角右邊 */
  function ask(g, z, o) { var por = g.e.W < g.e.H, s = { x: z.bx, r: 99, c: z.bx + (por ? .1 : 1.7), w: por ? 7.6 : 9.4, by: Y1, y: por ? 1.6 : .55, rs: 1.95, up: .9, dun: 1, done: 0, keep: g.skK && g.skK.q, pm: g.skK && g.skK.pm, pw: g.skK && g.skK.pw, D: 0 }, k; g.skK = null; for (k in o) s[k] = o[k]; z.s = s; g.H.zn.classList.remove('on'); if (g._fh) { g._fh.classList.add('off'); } g.station(s); return s; }
  W.SKYH = { AM: AM, dist: dist, sideCam: sideCam, pic: pic, steer: steer, amb: amb, ask: ask, X1: X1, Y1: Y1, coins: coins, Ring: Ring };

  /* ===== 離開：飛進畫裡最重要的地方 ➜ 下一段路 ===== */
  P.skyOut = function () {
    var g = this, z = g.sky; if (!z || z.lv) return; var p = g.p, t = 0, x0 = p.x, y0 = p.y, q = g.skp, fin = 0, a = q.u.uP.value.x, b = q.u.uP.value.y, c1 = [(z.fx - .5) * 4.6656, (z.fy - .5) * 2], cz0 = z.cz, k1 = z.m.back ? .60 : .52; z.lv = 1; a -= z.sx || 0; b -= z.sy || 0; if (z.m.back) { a = z.ctr[0]; b = z.ctr[1]; } g.wow(pick(['出發！', '衝刺！', '飛進去！'])); g.nova.face('happy');
    g.mode = function (dt) {
      t += dt; var k = clamp(t / 1.25, 0, 1), s, w, u = k * k * (3 - 2 * k), e1 = ss(.1, 1.2, t); z.t += dt; z.cz = lerp(cz0, k1, k * k); z.ctr = [lerp(a, c1[0], u), lerp(b, c1[1], u)]; pic(g, z, dt);
      s = q.at(z.fx, z.fy, .95); w = g.toW(clamp(s[0], .04, .96) * g.e.W, (1 - clamp(s[1], .04, .96)) * g.e.H); if (z.m.out) z.m.out(g, z, dt, t, w); else { steer(g, z, dt, lerp(x0, w[0], e1), lerp(y0, w[1] - .5, e1) + Math.sin(e1 * PI) * 1.2, 12); g.hero.big = lerp(1, .34, e1 * e1); if (g.rd) g.rd.G.scale.setScalar(lerp(1, .34, e1 * e1)); if (z.m.fly) z.m.fly(g, z, dt, t); } amb(g, z, dt);
      if (t > .72 && !fin) { fin = 1; g.iris({ c: z.L.ir, a: .52, h: .05, b: .5, x: clamp(s[0], .1, .9), y: clamp(s[1], .1, .9) }, function () { var r = g.rd; g.skyOff(); if (r) { r.G.scale.setScalar(1); r.G.rotation.order = 'XYZ'; r.G.rotation.set(0, 0, 0); } g.hero.big = 0; g.hero.pit = 0; g.nextG(z.k); }); }
    };
  };

  /* ===== 怎麼玩 ===== */
  W.SKYM = {
    /* ① 手指帶著飛：接星輪、穿光圈 ➜ 停下來排一句話 ➜ 再飛 */
    fly: {
      n: '自由飛翔', go: function (g, z) {
        var free = function (sec) { var L, i, n = 26; z.ph = 'f'; z.ft = 0; z.fs = sec; z.vt = 10; L = coins(z.bx + 9, Y1 + .4, n).concat(coins(z.bx + 28, Y1 + .4, n)); g.coins = new W.Coins(g, L, .84); z.rings.push(new Ring(g, z.bx + 25.5, Y1 + rnd(0, 2.4), g.dyn)); if (sec > 5) z.rings.push(new Ring(g, z.bx + 47, Y1 + rnd(0, 2.4), g.dyn)); g.flyHint(); }, home = function () { z.tx = g.e.W < g.e.H ? -2.2 : z.ph === 'f' ? -2.3 : -3.5; z.ty = .1; };
        z.ph = 'f'; home(); g.p.x = z.bx - 8; g.p.y = Y1 + 2.2; z.D = 8.7; sideCam(g, z); free(5.4); z.pan = .10;
        g.mode = function (dt) {
          z.t += dt; z.ft += dt; z.bo = Math.max(0, z.bo - dt * .8); z.v += (z.vt * (1 + z.bo * .9) - z.v) * Math.min(1, dt * 2.2); z.bx += z.v * dt; g.p.x += z.v * dt; if (g.p.d) { var pd = g.p.d; [pd.a, pd.b, pd.c].forEach(function (o) { if (o) { if (o.isVector3) o.x += z.v * dt; else o[0] += z.v * dt; } }); } z.D += ((z.ph === 'f' ? 8.7 : 10.6) - z.D) * Math.min(1, dt * 2.2); if (z.bo > .6) z.kf = Math.max(z.kf, z.bo * .8);
          z.pan = Math.min(.96, z.pan + dt * (.004 + z.v * .0062)); pic(g, z, dt); amb(g, z, dt); z.rings.forEach(function (r) { r.up(dt, g); }); B.px = z.bx;
          var hx, hy, q; if (z.ph === 'f' && z.fid !== undefined && z.dr) { hx = clamp(z.fx1, -4.4, 4.2); hy = clamp(z.fy1, -2.0, 3.3); } else { hx = z.tx; hy = z.ty + Math.sin(z.t * 1.6) * .16; } if (z.ph === 'f' && g.in) { if (g.in.l || g.in.r || g.in.j) { z.kx = clamp((z.kx || hx) + ((g.in.r ? 1 : 0) - (g.in.l ? 1 : 0)) * 8 * dt, -5, 4.6); hx = z.kx; if (g.in.j) hy = 3.2; } } steer(g, z, dt, z.bx + hx, Y1 + hy, z.ph === 'f' ? 6.5 : 4);
          /* 飛過去碰到對的字也算 */
          if (z.ph === 'q' && g.p.st === 'play' && g.cur && !g.cur.done) g.words.forEach(function (w) { if (w.on === 1 && g.t > w.t0 + .5 && Math.abs(w.x - g.p.x) < 1 && Math.abs(w.y - g.p.y - .9) < 1.1 && g.good(w)) g.tap(w); });
          if (z.ph === 'f' && z.ft > z.fs) { z.ph = 'w'; z.vt = 0; z.fid = undefined; z.kx = undefined; home(); }
          if (z.ph === 'w' && z.v < 1.2) { z.ph = 'q'; ask(g, z, { onFull: function () { z.rl = 0; g.tw(z, 'rl', TAU, .9, null, function () { z.rl = 0; }); g.xcoin(g.p.x + 2, g.p.y + 1, 16); }, after: function () { if (g.sky !== z) return; if (--z.q > 0) free(3.6); else g.skyOut(); } }); }
        };
      }
    }
  };

  /* ===== 接進遊戲 ===== */
  /* 地宮、終點 ➜ 奇幻的地方 ➜ 下一段路（剛剛才從奇幻的地方來 ➜ 直接回地面）*/
  P.arrive = function (k) { var g = this; if (g.skyOK() && !g.skpN) g.skyIn(k, { n: g.lpN || 1 }); else { g.skpN = 0; g.nextG(k); } g.lpN = 1; };
  var ST0 = P.stow; P.stow = function () { var g = this; g.skyOff(); ST0.call(g); };
  var HM0 = P.home; P.home = function () { var g = this; g.skyOff(); g.skpN = 0; g.skK = null; HM0.call(g); };
  var DV0 = P.dive; P.dive = function (why) { var g = this, z = g.sky, r = g.rd; if (z) { g.fid = undefined; if (r) { var s = 0, x = r.x, y = r.y; g.rd = null; (g.fly1 = g.fly1 || []).push(function (dt) { s += dt; r.t += dt; r.G.position.set(x + 4 * s, y + 10 * s * s, -4 * s); r.up(dt, r.t, [x + 4 * s, y + 10 * s * s, -4 * s]); if (r.k === 'drag') r.fd = Math.max(0, 1 - s * 1.6); if (s > .9) { g.e.S.remove(r.G); if (r.kill) r.kill(); return false; } return true; }); } } DV0.call(g, why); };
  var NG0 = P.nextG; P.nextG = function (k, o) { var g = this; g.skpN = 0; NG0.call(g, k, o); g.skyPre(); };
  var EN0 = P.enter; P.enter = function (z) { EN0.call(this, z); if (!this._menu) this.skyPre(); };
  if (W.fixed && W.fixed.sky) W.SKYNOW = 1;
})();
