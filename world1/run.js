/* world1/run.js — 《World One》奇幻的地方：腳踏「光之路」的玩法（老師 2026-12-26 訊息 62、64、66）
   race 跟機械魔狼賽跑：點對一個字 ➜ 衝到牠前面；先跑到時光大門的贏 ➜ 騎著魔狼衝進大門
   W.RN ＝ 共用的東西：Road 光之路（踩過去，地面一塊一塊亮起來）、Bst 老師的機械動物、foot 主角在路上跑跳、big 英文大字、off 交通工具先飛走
   🔒 看題目的時候：慢慢跑、鏡頭不動、畫面不震、特效不蓋字；點對了才衝 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, S = W.sh, B = W.B, P = W.Game.prototype, PI = Math.PI, H = W.SKYH, M = W.SKYM, X1 = H.X1, Y1 = H.Y1;
  var YR = Y1 - 1.95;   /* 路有多高 */
  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  function kf(dt, r) { return 1 - Math.exp(-dt * r); }

  /* ===== 英文大字：上面英文、下面中文；跟著遊戲的時間走 ===== */
  var VO = { 'READY?': ['ready', '準備 好了 嗎？', .8], 'GO!': ['go', '出發！', .7], 'YOU WIN!': ['win', '你 贏了！', 1.1], 'THE WOLF WINS!': ['wolf', '魔狼 贏了！', 1.6], 'JUMP!': ['jump', '跳！', .7], 'RUN!': ['run', '跑！', .7], 'GOOD!': ['good', '很好！', .7], 'GREAT!': ['great', '很棒！', .8], 'SUPER!': ['super', '超級棒！', .9], 'WONDERFUL!': ['wonderful', '太棒了！', 1.1], 'BREAK!': ['break', '打破！', .9], 'LET’S GO!': ['letsgo', '走吧！', 1.0], 'ONE!': ['one', '一！', .6], 'TWO!': ['two', '二！', .6], 'THREE!': ['three', '三！', .6], 'FOUR!': ['four', '四！', .6], 'FIVE!': ['five', '五！', .6], 'SIX!': ['six', '六！', .6], 'SEVEN!': ['seven', '七！', .7], 'EIGHT!': ['eight', '八！', .6], 'NINE!': ['nine', '九！', .6], 'TEN!': ['ten', '十！', .6], 'DRAGON!': ['dragon', '龍！', .9], 'FIND 5 STARS!': ['stars5', '找 五顆 星星！', 1.6], 'WOW!': ['wow', '哇！', .9], 'LOOK OUT!': ['lookout', '小心！', .9], 'SWIM!': ['swim', '快 游！', .7], 'FLY!': ['fly', '快 飛！', .7], 'FASTER!': ['faster', '快 一點！', .8], 'FRIENDS!': ['friends', '變成 朋友 了！', .9], 'FIRE!': ['fire', '發射！', .8], 'BOOM!': ['boom', '砰！', .7] };
  function css() { if (document.getElementById('w1rn')) return; var s = document.createElement('style'); s.id = 'w1rn'; s.textContent = '.w1ui .rnb{position:absolute;left:50%;top:40%;z-index:9;pointer-events:none;text-align:center;white-space:nowrap;will-change:transform,opacity}'; document.head.appendChild(s); }
  function big(g, s, o) {
    css(); o = o || {}; if (g.H.zn) g.H.zn.classList.remove('on'); if (g._ww && g._ww.parentNode && g._ww.className === 'ww') g._ww.parentNode.removeChild(g._ww); /* 大字出來 ➜ 地方的名字先收起來，不會疊在一起 */ var v = VO[s] || [], d = W.el(g.ui, 'rnb', W.TT(s, { c: o.c || 'gold', h: Math.min(7.2, 44 / W.TTw(s)) })), t = 0, sec = o.sec || 1.1, sv = d.firstChild, fit;
    fit = Math.min(1, g.ui.clientWidth * (g.ui.clientWidth > g.ui.clientHeight ? .56 : .80) / Math.max(1, sv.getBoundingClientRect().width)); d.style.top = o.y || '30%'; if (g._rb && g._rb.parentNode) g._rb.parentNode.removeChild(g._rb);
    /* 不可以蓋到左上角的血和 ⚡：往右移，放不下才縮小 */
    var cw = g.ui.clientWidth, dx = 0, un = Math.min(cw * .0098, g.ui.clientHeight * .013), hr = Math.max(g.hudR || 0, 26 * un) + un, hb = Math.max(g.hudB || 0, 25 * un), rw = sv.getBoundingClientRect().width * fit * 1.06, tp = d.offsetTop - d.offsetHeight / 2 * fit; if (g.H.co && g.H.co.style.display !== 'none' && tp < hb && cw / 2 - rw / 2 < hr) { if (rw > cw - hr - un) { fit *= (cw - hr - un) / rw; rw = cw - hr - un; } dx = Math.min(hr + rw / 2 - cw / 2, cw / 2 - un - rw / 2); } g._rb = d; if (v[0]) W.say('world1/wa/' + v[0] + '.mp3', o.cb, v[2]);
    var f = function (dt) { t += dt; var k = t < .16 ? lerp(1.35, 1, eo(t / .16)) : 1, a = t < .16 ? t / .10 : t < sec ? 1 : 1 - (t - sec) / .22;   /* 不再從很大衝進來：小一點、柔和（老師 12/26 訊息 68）*/ if (a <= 0 && t > sec || g._rb !== d) { if (d.parentNode) d.parentNode.removeChild(d); if (g._rb === d) g._rb = null; return false; } d.style.transform = 'translate(-50%,-50%) translateX(' + dx.toFixed(1) + 'px) scale(' + (k * fit).toFixed(3) + ')'; d.style.opacity = clamp(a, 0, 1).toFixed(2); return true; };
    (g.fly1 = g.fly1 || []).push(f); f(0);
  }

  /* ===== 光之路：深色玻璃、金框、每一塊一個時鐘；主角踩過去，那一塊就亮起來 ===== */
  var RC = { sea: ['#0b3fb8', '#7fe9ff', '#ffd24a'], vio: ['#3a16a0', '#d9a2ff', '#ffd24a'], jade: ['#045a4c', '#7dffd0', '#ffe27a'], ruby: ['#7a1030', '#ffa0b0', '#ffd24a'], ice: ['#1f6fc0', '#dffaff', '#ffffff'] }, SHN = 12;
  function Road(g, o) {
    var q = this, L = o.L || 130, nx = 65, P0 = [], U0 = [], I = [], i, j, n = 0, c = RC[o.c || W.bag('rdc', Object.keys(RC))]; q.g = g; q.y = o.y === undefined ? YR : o.y; q.z0 = o.z0 === undefined ? -2.6 : o.z0; q.z1 = o.z1 === undefined ? 1.10 : o.z1; q.sh = []; for (i = 0; i < SHN; i++) q.sh.push(new T.Vector4(0, 0, 1, 0));
    var row = function (L0) { L0.forEach(function (r, k) { for (i = 0; i <= nx; i++) { P0.push((i / nx - .5) * L + (o.cx || 0), r[0], r[1]); U0.push(r[2], r[3]); } if (k) for (i = 0; i < nx; i++) { var a = n + (k - 1) * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, a + 1, b, b + 1); } }); n += L0.length * (nx + 1); };
    row([0, 1, 2, 3, 4].map(function (j) { return [0, lerp(q.z0, q.z1, j / 4), j / 4, 0]; })); row([[0, q.z1, 0, 2], [-.52, q.z1, 1, 2]]); row([[-.50, q.z1 - .02, 0, 3], [-2.6, q.z1 - .5, 1, 3]]);
    if (o.ax === 'z') for (i = 0; i < P0.length; i += 3) { j = P0[i]; P0[i] = P0[i + 2]; P0[i + 2] = -j; } var ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(P0, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(U0, 2)); ge.setIndex(I);
    q.m = W.shm({ tr: 1, dw: true, side: T.DoubleSide, u: { uBk: -1e6, uAx: o.ax === 'z' ? 1 : 0, uS: 0, uCv: new T.Vector2(o.cy || 0, o.cx2 || 0), tS: W.stripT(), tC: W.clockT(), c1: lin(c[0]), c2: lin(c[1]), c3: lin(c[2]), uZ: new T.Vector4(q.z0, q.z1, o.tw || 3.6, q.y), uX: 0, uL: 1, uFl: o.fl || 52, uSh: { value: q.sh } }, vd: 'uniform vec2 uCv;uniform float uAx;', v: 'wp=modelMatrix*vec4(p,1.);if(uAx>.5){float dz=max(0.,-wp.z-5.);wp.y-=uCv.x*dz*dz;wp.x+=uCv.y*dz*dz;}',
      fd: 'uniform float uBk,uAx,uS;uniform vec2 uCv;uniform sampler2D tS,tC;uniform vec3 c1,c2,c3;uniform vec4 uZ,uHr;uniform float uX,uL,uFl;uniform vec4 uSh[' + SHN + '];vec3 gs(vec2 q){vec3 s=texture2D(tS,vec2(q.x,clamp(q.y,.04,.96))).rgb;return pow(s,vec3(2.2))*vec3(1.75,1.58,1.36)*1.35;}',
      f: 'vec3 rp=vWp;vec2 hp=uHr.xz;if(uAx>.5){float dz=max(0.,-vWp.z-5.);rp=vec3(uS-vWp.z,vWp.y,vWp.x-uX-uCv.y*dz*dz);hp=vec2(uS-uHr.z,uHr.x-uX);}float al=smoothstep(uFl,uFl*.62,uAx>.5?-vWp.z:abs(vWp.x-uX));if(al<.01)discard;float bk=0.;if(uBk>-1e5){float jn=texture2D(uN,vec2(rp.z*.21,floor(rp.x*1.7)*.13)).r;float bd=rp.x-uBk-(jn-.5)*3.;if(bd<0.)discard;bk=smoothstep(1.1,0.,bd);}vec3 c;if(vUv.y>2.5){float n=texture2D(uN,vec2(rp.x*.11,uTm*.05)).r,n2=texture2D(uN,vec2(rp.x*.37+3.,uTm*.08)).g;float a=pow(1.-vUv.x,2.2)*(.18+.65*n*n2*1.8);gl_FragColor=vec4(c2*1.1,a*al);return;}' +
        'if(vUv.y>1.5){c=gs(vec2(rp.x/6.2,1.-vUv.x));float b=smoothstep(.10,.05,abs(vUv.x-.5));c=mix(c,c2*(1.2+.6*sin(rp.x*3.-uTm*6.)),b*.85);c*=1.-.35*vUv.x;c+=vec3(1.7,.72,.22)*bk*bk;gl_FragColor=vec4(w1F(c,vD*.5)+c2*(b*.95+.05)*w1K(),al);return;}' +
        'float w=uZ.y-uZ.x,z=rp.z,tw=uZ.z,tx=rp.x/tw,id=floor(tx),fx=(fract(tx)-.5)*tw,e=min(z-uZ.x,uZ.y-z),lw=.03+vD*.0016;vec2 h=vec2(fx,z-(uZ.x+uZ.y)*.5);float d=hp.x-(id+.5)*tw,lit=smoothstep(-tw*.60,-tw*.28,d)*exp(-max(d,0.)*.085)*uL;' +
        'float a0=uTm*.30*(mod(id,2.)<.5?1.:-1.);vec2 hq=mat2(cos(a0),sin(a0),-sin(a0),cos(a0))*h/(min(tw,w)*.98);float ln=texture2D(tC,hq+.5).a*step(length(hq),.5)*smoothstep(46.,14.,vD);float n=texture2D(uN,rp.xz*.13+vec2(uTm*.02,0.)).b;vec3 E=normalize(cameraPosition-vWp);float f=pow(1.-clamp(E.y,0.,1.),3.);' +
        'c=c1*(.30+.42*n)*(.72+.5*(z-uZ.x)/w)+c1*.30*smoothstep(.5,.05,length(hq));c+=(uSc*.12+vec3(.45,.68,1.)*.34)*f;vec3 lc=mix(c2,c3,lit);c+=lc*ln*(.40+1.45*lit)+lc*lit*(.12+.46*n)*(.55+.45*sin(uTm*5.+id));' +
        'float jt=smoothstep(lw+.05,lw,tw*.5-abs(fx));c=mix(c,gs(vec2(z/6.2,.5))*1.05+lc*lit*.5,jt);if(e<.24){c=gs(vec2(rp.x/6.2,e/.24));c+=lc*smoothstep(.05,.0,abs(e-.235))*1.4;}' +
        'float s=smoothstep(.70,.10,length((rp.xz-hp)*vec2(1.,1.25)))*clamp(1.-(uHr.y-uZ.w)*.40,0.,1.);c*=1.-.58*s;for(int i=0;i<' + SHN + ';i++){vec4 q=uSh[i];if(q.w>0.){float r=length((rp.xz-q.xy)*vec2(1./q.z,1.7/q.z));c*=1.-q.w*smoothstep(1.,.15,r);}}c+=vec3(1.7,.72,.22)*bk*bk*1.6;gl_FragColor=vec4(w1F(c,vD*.4)+(c3*ln*lit*1.25+c2*lit*.10+c2*smoothstep(.06,.0,abs(e-.12))*.85)*w1K(),al);' });
    q.o = new T.Mesh(ge, q.m); q.o.frustumCulled = false; q.o.renderOrder = 1; q.o.position.y = q.y; (g.dyn || g.e.S).add(q.o);
  }
  Road.prototype.up = function (x, sc) { this.o.position.x = x; this.m.uniforms.uX.value = x; if (sc !== undefined) this.m.uniforms.uS.value = sc; };
  Road.prototype.shade = function (i, x, z, r, a) { this.sh[i].set(x, z, r, a); };

  /* ===== 老師的機械動物，面向右邊跑 ===== */
  function body(b, c) { W.beastDraw(b.p, this, this.a, b.o, b.B); }
  function Bst(g, k, o) { var b = this; o = o || {}; b.g = g; b.k = k; b.B = W.BOT[k]; b.c = o.c || W.beastC(g.e, k, { ro: o.ro === undefined ? 3 : o.ro, dt: 1, bend: 1, id: 'rn' }); b.x = o.x || 0; b.y = o.y === undefined ? YR : o.y; b.z = o.z || 0; b.sc = o.sc || 1; b.run = b.w = 0; b.ph = rnd(0, 1); b.t = rnd(0, 9); b.q = {}; b.at = -1; b.lay = b.ro = b.air = b.hk = b.rot = 0; b.sg = -1; b.on = 1; b.h = o.h || 0; b.a = 1; b.ol = o.ol || null; b.og = 5; b.lu = o.lu || 1; b.i = o.i || 0; b.ft = 0; }
  Bst.prototype.ready = function () { var b = this; if (b.c.P && !b.p) b.p = b.c._pp = b.c._pp || new W.Puppet(b.c.P, b.k); return !!(b.p && b.c.ready()); };
  Bst.prototype.top = function () { return this.y + this.B.h * this.sc * (this.k === 'bull' ? .80 : .78); };
  Bst.prototype.up = function (dt, v) {
    var b = this, B0 = b.B, q = b.q, s = B0.s * b.sc, tr; b.t += dt; b.run += (clamp((v - 4.5) / 8, 0, 1) - b.run) * kf(dt, 7); b.w += (clamp(v / 3, 0, 1) - b.w) * kf(dt, 8); b.ph += dt * (v > .3 ? lerp(.95, 2.25, b.run) * clamp(v / 3.4, .5, 1) : 0) / Math.sqrt(b.sc); b.hk *= Math.pow(.002, dt); if (b.at >= 0) { b.at += dt; if (b.at > .8) b.at = -1; }
    q.run = b.run; q.w = b.w * (1 - b.run); q.hk = b.hk; q.at = b.at; q.air = b.air; q.lay = b.lay; q.roar = b.ro; q.ph = b.ph; W.beastPose(b, b.k, b.t, q); b.o = { x: b.x, y: b.y + (B0.oy - B0.cy) * s, z: b.z, s: s, ox: B0.cx, oy: B0.cy, rot: b.rot, sg: b.sg, A: b.A, Z: b.Z, D: b.D, a: b.a, f: 0, r: 1.24 * b.lu, g: 1.20 * b.lu, b: 1.24 * b.lu, h: b.h, ol: b.ol, og: b.og, TW: B0.W, TH: B0.H };
    if (v > 6 && b.y < YR + .2 && !b.air) { b.ft += dt * v; while (b.ft > 1.7) { b.ft -= 1.7; dust(b.g, b.x + rnd(-1, 1) * b.sc, b.y, b.z + .2, 2, b.sc); } }
  };
  Bst.prototype.put = function () { var b = this; if (b.on && b.p && b.o) b.c.add(b.z, body, b); };
  function herd(g, L) { if (!L.length) return; var c = L[0].c, m = g.e.cam[0].matrixWorld.elements, l = Math.sqrt(m[0] * m[0] + m[2] * m[2]) || 1; if (!L[0].ready()) { c.L.length = 0; c.end(); return; } c.L.length = 0; c.R.set(m[0] / l, 0, m[2] / l); c.U.set(0, 1, 0); L.forEach(function (b) { b.ready(); b.put(); }); c.end(); }
  function dust(g, x, y, z, n, k) { for (var i = 0; i < n; i++) g.e.p(x + rnd(-.2, .2), y + .08, z + rnd(-.3, .3), rnd(-2.4, .2), rnd(.4, 1.8), rnd(-.2, .5), rnd(.35, .7), rnd(.35, .8) * (k || 1), lin(i % 2 ? '#bfe6ff' : '#ffe6b0').multiplyScalar(.55), i % 3 ? 2 : 3, -.3, 2.2); }

  /* ===== 主角在路上跑、跳；點字的時候照平常那樣一閃過去，再落回路上 ===== */
  function foot(g, z, dt, hx, o) {
    var p = g.p, h = g.hero, f, v = z.v, y0 = p.y, yr; o = o || {}; yr = o.y === undefined ? YR : o.y; if (p.st === 'dash') { p.look = undefined; g.dashUp(dt); p.ld = 0; return; }
    p.look = o.look; f = kf(dt, o.k || 4); p.x += (z.bx + hx - p.x) * f; p.dir = 1; h.pit *= Math.pow(.0001, dt); h.fl *= Math.pow(.0005, dt); h.air = 0;
    if (p.on) { p.y = yr; p.vy = 0; if (g.in.jb > 0) { p.vy = 13; p.on = 0; p.aj = 1; g.in.jb = 0; h.sq = -.16; dust(g, p.x, yr, 0, 6); } }
    else { if (g.in.jb > 0 && p.aj > 0 && p.vy < 9) { p.vy = 11.6; p.aj = 0; g.in.jb = 0; p.ju = .42; g.e.ring({ x: p.x, y: p.y + .3, z: 0 }, 1.5, { c: h.K.fx, m: .4, rx: 1.3 }); } if (p.ez > 0) p.ez -= dt; p.vy -= 34 * dt * (p.ez > 0 ? .30 : g.in.j && p.vy > 0 ? .62 : 1); p.y += p.vy * dt; if (p.y <= yr && p.vy <= 0) { p.y = yr; p.on = 1; h.sq = .10 + clamp(-p.vy / 20, 0, 1) * .16; dust(g, p.x, yr, 0, p.vy < -9 ? 12 : 5); if (p.vy < -9) g.e.ring({ x: p.x, y: yr + .1, z: 0 }, 2.2, { c: h.K.fx, m: .4, rx: 1.35 }); p.vy = 0; } }
    if (g.in.jb > 0) g.in.jb -= dt; p.ju -= dt; p.sl = (p.sl || 0) - dt; p.vx = v; if (p.ju > 0) h.pit = (1 - p.ju / .42) * 360;
    if (p.sl > 0) { h.sk = 1 - p.sl / p.slm; h.set(h.wk === 'bow' ? 'shoot' : 'slash'); p.look = undefined; } else if (p.on) { if (v > .6) { h.set('run'); h.rk = clamp(v / 10, .40, 1.1); h.ph = (h.ph + Math.min(v, 11.5) * dt / lerp(2.75, 3.35, clamp((h.rk - .55) / .45, 0, 1))) % 1; if (v > 8 && Math.random() < dt * 14) dust(g, p.x - .3, yr, 0, 1, .7); } else h.set(o.stand || 'idle'); } else h.set(p.ju > 0 ? 'spin' : p.vy > 1 ? 'jump' : 'fall');
  }
  /* 世界往前走：路、畫、字、正在飛過去的主角一起動 */
  function adv(g, z, dt, r) {
    var mv, d = g.p.d; z.t += dt; z.v += (z.vt - z.v) * kf(dt, r || 2.6); mv = z.v * dt; z.bx += mv; g.p.x += mv; g.words.forEach(function (w) { w.hx += mv; }); if (d) [d.a, d.b, d.c].forEach(function (q) { if (q && typeof q[0] === 'number') q[0] += mv; });   /* 弓箭沒有 a、b；戰機的 a 是兩顆光 ➜ 只移動真的是位置的（2026-12-26 自動玩抓到：拿著星光弓被大怪獸追，遊戲會停住）*/
    if (z.s && z.s.c) z.s.c += mv; z.D += ((z.Dt || 10.6) - z.D) * kf(dt, 2.2); z.pan = Math.min(.95, z.pan + dt * (.003 + z.v * .0042)); H.pic(g, z, dt); H.amb(g, z, dt * .6); B.px = z.bx; if (z.road) z.road.up(z.bx); if (z.v > 9) { z.kf = Math.max(z.kf, clamp((z.v - 9) / 14, 0, .55)); line(g, z, dt); } }
  /* 衝的時候：一條一條往後飛的光 */
  function line(g, z, dt) { z.ln = (z.ln || 0) + dt * z.v * 2.2 * (g.e.q > 1 ? 1 : .5); while (z.ln > 1) { z.ln -= 1; g.e.p(z.bx + rnd(9, 13), YR + rnd(.3, 6), rnd(-3, 2), -z.v * .55, 0, 0, .8, rnd(.05, .13), lin(z.L.li[5]).multiplyScalar(1.2), 1, 0, 0); } }
  /* 路上的星輪：一排、一個拱（要跳）*/
  function trail(x, n) { var L = [], k, i; for (k = 0; k < n; k++) { for (i = 0; i < 4; i++) L.push([x + i * 1.2, YR + .95]); for (i = 0; i < 9; i++) L.push([x + 6 + i * 1.15, YR + 1.0 + Math.sin(i / 8 * PI) * 2.7]); x += 18.5; } return L; }
  /* 不需要交通工具的玩法：交通工具先自己飛走 */
  function off(g) { var r = g.rd, s = 0, a; if (!r) return; g.rd = null; a = [X1 - 2, Y1 + .4]; (g.fly1 = g.fly1 || []).push(function (dt) { s += dt; r.t += dt; var q = [a[0] + 9 * s + 15 * s * s, a[1] + 1.5 * s + 9 * s * s, -3 * s]; r.G.position.set(q[0], q[1], q[2]); r.up(dt, r.t, q); if (s > 1.3) { g.e.S.remove(r.G); if (r.kill) r.kill(); return false; } return true; }); }
  /* 往上跳進發光的地方 ➜ 下一段路 */
  function leave(g, z, o) { g.iris({ c: z.L.ir, a: .5, h: .05, b: .5, x: o.x, y: o.y }, function () { g.skyOff(); g.hero.big = 0; g.hero.pit = g.hero.roll = 0; g.p.z = 0; g.p.look = undefined; g.nextG(z.k); }); }
  function conf(g, x, y, n) { for (var i = 0; i < n; i++) g.e.p(x + rnd(-4, 4), y + rnd(1, 5), rnd(-1.4, 1.4), rnd(-3, 3), rnd(1, 7), rnd(-1, 1), rnd(1.4, 2.6), rnd(.14, .32), lin(pick(['#ffd257', '#7fe9ff', '#ff8ad0', '#9dff8a', '#ffffff'])).multiplyScalar(1.3), pick([3, 5, 0]), 6, .9); }

  /* ===== ① 跟機械魔狼賽跑 ===== */
  M.race = {
    n: '賽跑', foot: 1, go: function (g, z) {
      var p = g.p, h = g.hero, por = g.e.W < g.e.H, rd = z.road = new Road(g, { z0: -3.3 }), b = z.b = new Bst(g, 'wolf', { sc: 1.18, z: -1.75, ol: [1, .42, .25, .5] }), free, lead, HX = por ? -2.6 : -3.4, ev = 0, e = 0, x0 = 0, gt = null, win = 0, q0 = 0;
      off(g); z.wo = -8.5; z.wt = -.9; z.D = 9.4; z.Dt = 9.4; z.v = z.vt = 0; z.ph = 'i'; z.pan = .08; z.hx = -1.3; p.x = X1 - 1.3; p.y = Y1 + 5.4; p.vy = -4; p.on = 0; h.arm && h.wk && h.arm(null); H.sideCam(g, z); g.wow('跟機械魔狼賽跑！');
      free = function (sec) { z.ph = 'f'; z.ft = 0; z.fs = sec; z.vt = 11; z.Dt = 9.6; hint(g, 'jump', '點一下，跳！'); z.hx = por ? -1.4 : -1.9; g.coins = new W.Coins(g, trail(z.bx + 12, sec > 4 ? 2 : 1), .84); };
      lead = function () { return z.wo; };
      z.tap1 = function () { g.in.jb = .16; g.in.j = 1; };
      g.mode = function (dt) {
        adv(g, z, dt, z.ph === 'q' ? 3.4 : 2.6); if (!b.ready()) b.on = 0; else b.on = 1; e += dt;
        if (z.ph === 'i') { /* 主角跳下來、魔狼撲過來大吼 ➜ READY? ➜ GO! */
          z.wt = -2.7; z.wo += (z.wt - z.wo) * kf(dt, e < .35 ? 0 : 5.2); b.y = YR + (e > .35 && e < .95 ? Math.sin((e - .35) / .6 * PI) * 1.7 : 0); b.air = e > .35 && e < .9 ? 1 : 0; if (ev === 0 && e > .95) { ev = 1; dust(g, b.x, YR, -1.4, 18, 1.4); g.e.ring({ x: b.x, y: YR + .1, z: -1.4 }, 3.4, { c: '#ff8a5a', m: .5, rx: 1.35 }); g.e.shake(.16); } b.ro = ss(1.0, 1.15, e) * (1 - ss(1.7, 1.9, e)); if (ev === 1 && e > 1.25) { ev = 2; big(g, 'READY?', { c: 'ice', sec: .95 }); } if (ev === 2 && e > 2.45) { ev = 3; big(g, 'GO!', { sec: .8 }); free(4.4); g.kick = 1; }
        } else if (z.ph === 'f') { z.ft += dt; z.wt = -.6 + Math.sin(z.ft * 1.3) * .8; z.wo += (z.wt - z.wo) * kf(dt, 1.8); if (z.ft > z.fs) { z.ph = 'q'; z.vt = 3.5; z.Dt = 10.6; z.hx = HX; z.wt = -.2; q0 = g.t; g.in.j = 0; H.ask(g, z, { by: Y1, y: .78, rs: 1.46, c: z.bx + (por ? .1 : 1.5), w: por ? 7.4 : 9.6, onTake: function () { var s = g.t - q0; q0 = g.t; z.v = 19; z.wt = Math.max(-4.6, z.wt - (s < 3.2 ? 1.75 : s < 6 ? 1.35 : 1.0)); b.hk = .5; }, onFull: function () { z.vt = 13; z.Dt = 9.6; z.hx = por ? -1.2 : -1.6; z.sp = 1; if (z.wt > 0 && z.q <= 1) z.wt = Math.max(z.wt, 1.2); }, after: function () { if (g.sky !== z) return; z.sp = 0; if (--z.q > 0) free(3.2); else { z.ph = 'r'; x0 = z.bx + 25; gt = z.gt = new W.Gate({ e: g.e, t: g.t, O: { top: function () { return YR - .05; }, G: g.dyn }, dyn: g.dyn }, x0); z.vt = 17; win = z.wo <= 0; z.wt = win ? Math.min(z.wo, -1.5) : Math.max(z.wo, 1.5); } } }); } }
        else if (z.ph === 'q') { if (!z.sp) { z.wt = Math.min(2.5, z.wt + dt * .15); } z.wo += (z.wt - z.wo) * kf(dt, 2.4); }
        else if (z.ph === 'r') { z.vt = clamp((x0 - 1.1 - z.bx) * 2.4, 0, 17); if (z.v > z.vt) z.v = z.vt; z.hx = lerp(z.hx, .2, kf(dt, 3)); z.wo += (z.wt - z.wo) * kf(dt, 2.4); if (p.x > x0 - 1.6 || (!win && b.x > x0 - 1.6)) { z.ph = 'e'; e = 0; ev = 0; g.stop = .10; g.ts = .32; g.tw(g, 'ts', 1, .5); W.fx(g.e, 'star', { x: x0, y: YR + 1.4, z: .2, s: 9, d: .7, rv: 1, a: 1.2 }); g.e.ring({ x: x0, y: YR + 1.2, z: 0 }, 5, { c: win ? '#ffe27a' : '#ff9a7a', m: .6 }); conf(g, x0 - 1, YR, win ? 90 : 30); big(g, win ? 'YOU WIN!' : 'THE WOLF WINS!', { c: win ? 'gold' : 'fire', sec: 1.5 }); g.xcoin(p.x + 1, YR + 2, win ? 20 : 8); g.nova.face('happy'); } }
        else if (z.ph === 'e') { /* 魔狼趴下來 ➜ 主角跳上去 ➜ 一起跳進時光大門 */
          z.vt = 0; z.hx += (.2 - z.hx) * kf(dt, 5); var wx = -2.5, u; z.wt = wx - z.hx; z.wo += (z.wt - z.wo) * kf(dt, 3.2); if (e < 1.7) { b.z += (-1.3 - b.z) * kf(dt, 3); if (win) b.lay = ss(.7, 1.1, e) * .8; else b.ro = ss(.35, .55, e) * (1 - ss(1.2, 1.4, e)); p.pz = win ? 'win' : 'idle'; if (e > .5) p.look = .45; }
          if (e >= 1.7 && ev === 0) { ev = 1; g.wow('騎上魔狼！'); z.jx = p.x; z.jy = p.y; p.on = 0; p.st = 'mode'; h.sq = -.16; dust(g, p.x, YR, 0, 8); }
          if (ev >= 1) { b.lay = .8 * (1 - ss(1.95, 2.25, e)); b.z += (-.22 - b.z) * kf(dt, 9); u = clamp((e - 1.7) / .46, 0, 1); var ty = b.top() + z.ry; if (u < 1) { p.x = lerp(z.jx, b.x - .10, u); p.y = lerp(z.jy, ty, u) + Math.sin(u * PI) * 1.5; h.set(u < .55 ? 'jump' : 'fall'); p.look = u < .5 ? -1.2 : undefined; } }
          if (e > 2.3 && ev === 1) { ev = 2; z.lx = b.x; g.kick = 1; big(g, 'GO!', { sec: .7, y: '30%' }); }
          if (ev >= 2) { u = clamp((e - 2.3) / .85, 0, 1); var w2 = u * u, k = 1 - .80 * ss(.35, 1, u), sx = gt.x + .35, sy = YR + 3.5; b.run = 1; b.sc = 1.18 * k; b.x = lerp(z.lx, sx, ss(0, 1, u)); b.y = lerp(YR, sy - 1.2 * k, ss(.25, 1, u)) + Math.sin(ss(.2, 1, u) * PI) * .9; b.z = lerp(-.22, -1.75, w2); b.rot = .34 * Math.sin(ss(.2, .9, u) * PI); b.lay = 0; h.big = k; p.x = b.x - .10 * k; p.y = b.top() + z.ry * k; p.z = b.z + .05; h.set('ride'); p.look = undefined; if (u > .55 && ev === 2) { ev = 3; W.fx(g.e, 'clock', { x: sx, y: sy, z: -1.3, s: 7, d: .8, rv: 5, a: 1.1, ro: 9 }); var c = g.e.scr(W.bend(V(sx, sy, -2)), 0); leave(g, z, { x: clamp(c.x / g.e.W, .1, .9), y: clamp(1 - c.y / g.e.H, .1, .9) }); } if (u >= 1) b.on = 0; }
          else if (ev === 1 && e >= 2.16) { p.x = b.x - .10; p.y = b.top() + z.ry; p.z = b.z + .05; h.set('ride'); p.look = undefined; }
        }
        if (gt) gt.vis(dt, 1); if (z.ph !== 'e' || ev < 2) b.x = z.bx + z.hx + z.wo; b.up(dt, z.ph === 'e' ? Math.max(z.v, ev >= 2 ? 16 : 0) : z.ph === 'i' ? (e < .35 ? 0 : e < 1 ? 14 : 0) : z.v + 1); rd.shade(0, b.x, b.z, 2.1 * b.sc, clamp(.62 - (b.y - YR) * .3, 0, .62) * (b.on ? 1 : 0)); herd(g, [b]);
        if (ev < 1 || z.ph !== 'e') { foot(g, z, dt, z.hx, { stand: z.ph === 'e' ? p.pz : 'idle', look: z.ph === 'e' && e > .5 ? .45 : z.ph === 'i' && p.on ? .55 : undefined }); }
      };
      z.ry = -.42;
    },
    end: function (g, z) { herdOff(z.b); }
  };
  function herdOff(b) { if (b) { b.c.L.length = 0; b.c.end(); } }

  /* ===== 接進遊戲 ===== 手指點一下（不是點字）＝ 跳 */
  /* 手指：在路上跑的玩法 ＝ 點一下跳；從背後看的（m.drag）＝ 手指左右滑 */
  var TC0 = P.tch; P.tch = function (ty, e) { var g = this, z = g.sky; if (z && z.m.foot) { if (g._fh && ty === 'd' && z.ph === 'f') hintOff(g); if (z.m.drag) return TC0.call(g, ty, e); if (z.m.tapAt) { if (ty === 'd' && (z.ph === 'f' || z.m.tapAll)) z.m.tapAt(g, z, e.clientX, e.clientY); return true; } if (ty === 'd' && z.ph === 'f') { g.in.jb = .16; g.in.j = 1; } else if (ty === 'u') g.in.j = 0; return true; } return TC0.call(g, ty, e); };
  /* 第一、二次玩這種玩法：畫面下面一句話＋手指 */
  /* 提示牌碰到左上角的血、星幣 ➜ 往右移；放不下 ➜ 往下移 */
  function clear(g, d) { var r = 0, b = 0, cw = g.ui.clientWidth, w = d.offsetWidth, l, x; ['hp', 'en', 'co', 'tm', 'pw'].forEach(function (n) { var q = g.H[n]; if (q && q.offsetHeight) { x = q.offsetLeft + q.offsetWidth; if (x > cw * .6) return; r = Math.max(r, x); b = Math.max(b, q.offsetTop + q.offsetHeight); } }); l = d.offsetLeft - w / 2; if (!r || d.offsetTop > b + 2 || l > r + 10) return; if (r + 12 + w < cw - 8) d.style.left = r + 12 + w / 2 + 'px'; else d.style.top = b + 12 + 'px'; }
  function hint(g, k, t, up) { var n = 0; if (g._fh) return; try { n = +localStorage.getItem('w1_h_' + k) || 0; } catch (e) { } if (n >= 2 && !W.FHA) return; W.style(); W.fhCss(); g.H.nv.classList.remove('on'); g.nvT = (g.nvT || 0) + 1; g._fh = W.el(g.ui, 'fh' + (up || g.sky && g.sky.m.back ? ' fhb' : g.sky && g.sky.m.foot ? ' fhr' : ''), '<i>' + (W.HAND || '') + '</i><b>' + t + '</b>'); g._fhk = k; var d = g._fh; clear(g, d); g.after(6, function () { if (g._fh === d) hintOff(g, 1); }); }
  function hintOff(g, t) { var d = g._fh; if (!d) return; g._fh = null; d.classList.add('off'); if (!t && g._fhk) try { localStorage.setItem('w1_h_' + g._fhk, String((+localStorage.getItem('w1_h_' + g._fhk) || 0) + 1)); } catch (e) { } g._fhk = 0; setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 500); }
  W.RN = { Road: Road, Bst: Bst, foot: foot, adv: adv, big: big, off: off, herd: herd, herdOff: herdOff, dust: dust, trail: trail, leave: leave, conf: conf, line: line, hint: hint, hintOff: hintOff, YR: YR, VO: VO, kf: kf };
})();
