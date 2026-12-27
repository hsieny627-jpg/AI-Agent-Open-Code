/* world1/fin.js — 每次任務結束的 4 個步驟（老師 2026-12-26 訊息 69）
   ① 班級平均：這一班 ➜ 其他班 ➜ 照高低排（立體水晶柱，高度 ＝ 分數，從 0 開始畫）
   ② 錯最多的 5 句 ➜ 一句一句看（最多人點錯的字掉下去、正確的字亮黃色、為什麼、唸兩次）➜「必須牢記的 3 個重點」表格
   ③ 全班前 10 名頒獎典禮（fintop.js）④ 進步之星（finp.js）；兩場都有〔⏩ 直接看結果〕＝ 前 5 名
   老師原話：「錯題分析、成績分析、進步分析，以及各班的作答分析，對於老師和學生是最重要且最關鍵」
   資料 D ＝ {g 3|4, cls '304', n 全班幾個人, avg 平均, others:[{c,a}], wrong:[{q:{en,z,t,a,s}, n 幾個人錯, m 幾個人答, wr:[[第幾格, 點錯的字, 幾個人]]}],
             top:[{rk,s,nm,who,k,pt}], prog:[{rk,s,nm,who,k,up,ln}]}
   W.Fin(host, D, {step 從第幾步開始, done()})。放在 finp.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, el = W.el, RK = W.RK, C = RK.C, R = Math.PI / 180, sin = Math.sin, cos = Math.cos, LY = 5, F = W._finp, io = F.io, so = F.so, eo = F.eo, li = F.li, hot = F.hot;

  /* ============================================================ 音樂（全部 Scott Buckley，CC BY 4.0；[代號, 曲名, 高潮在第幾秒, 全長]）============================================================ */
  W.FINMU = { top: [['pomp', 'Pomp and Celebration', 27.1, 47.4], ['legion', 'Legionnaire', 26.2, 51.1], ['light', 'Light in Dark Places', 24.5, 64.6], ['wonder', 'Age Of Wonder', 24.6, 55.6], ['unknown', 'Into The Unknown', 25.0, 53.8], ['jubilee', 'Jubilee', 27.0, 62.8], ['helios', 'Helios', 25.8, 54.4], ['flight', 'The Miracle Of Flight', 25.0, 52.6], ['clarion', 'Clarion', 24.6, 58.4], ['sun', 'Race The Sun', 26.4, 55.4], ['inflect', 'Inflection', 25.9, 54.9], ['discover', 'Discovery', 26.9, 55.9], ['soar', 'Soar', 26.4, 55.4], ['inbound', 'Inbound', 24.3, 53.5], ['jade', 'Jade', 27.6, 54.7]],
    pro: [['glow', 'Glow', 23.2, 50.2], ['moonlt', 'Moonlight', 23.5, 50.5], ['resolut', 'Resolutions', 23.2, 50.1], ['midsom', 'Midsommar', 22.3, 49.6], ['lumin', 'Luminance', 24.1, 51.1], ['home', 'Homeward', 22.4, 49.7], ['solst', 'Solstice', 23.6, 50.6], ['newyear', 'A New Year', 22.2, 49.1], ['grow', 'Growing Up', 22.9, 57.8], ['child', 'Childhood', 23.1, 60.4], ['life', 'Life Is', 22.9, 49.9], ['air', 'Air', 22.9, 64.2], ['wander', 'Wanderlust', 22.2, 49.2], ['there', 'There Was A Time', 22.6, 50.0], ['journey', 'Journeys', 23.5, 50.5]] };
  W.finMuUrl = function (k) { return (W.HDIR || '../../world1/h/').replace(/h\/$/, 'mu/') + k + '.mp3'; };
  /* 一個播放器：load 先下載、play(從第幾秒)、stop(幾秒內慢慢變小聲) */
  W.FinMu = function () {
    var me = this, A = me.A = new Audio(), fd = 0, v0 = .85; A.preload = 'auto'; me.k = null; me.on = 1; try { me.on = localStorage.getItem('w1_fmu') === '0' ? 0 : 1; } catch (e) { }
    me.load = function (m) { me.k = m[0]; me.m = m; clearInterval(fd); try { A.pause(); A.src = W.finMuUrl(m[0]); A.load(); } catch (e) { } };
    me.ready = function () { return !me.k || A.readyState >= 3 || !!A.error; };
    /* 平板第一次手指碰到才可以放聲音 ➜ 每一顆按鈕都先叫這個 */
    me.open = function () { if (me.op || me.k) return; try { A.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='; var p = A.play(); if (p && p.then) p.then(function () { me.op = 1; }, function () { }); } catch (e) { } };
    me.pre = function (k) { try { var a = me.pa = new Audio(); a.preload = 'auto'; a.src = W.finMuUrl(k); a.load(); } catch (e) { } };
    me.duck = function (s) { if (!me.on || A.paused) return; clearInterval(me.dk); var n = 0; A.volume = v0 * .5; me.dk = setInterval(function () { n += .1; if (n < s) return; A.volume = Math.min(me.on ? v0 : 0, A.volume + .06); if (A.volume >= v0 - .01 || !me.on) clearInterval(me.dk); }, 100); };
    me.play = function (s, up) { clearInterval(fd); clearInterval(me.dk); A.volume = me.on ? v0 : 0; if (up && me.on) { var n = 0; A.volume = .02; me.dk = setInterval(function () { n++; A.volume = me.on ? v0 * Math.min(1, n / up / 20) : 0; if (n >= up * 20) clearInterval(me.dk); }, 50); } try { if (Math.abs(A.currentTime - s) > .05) A.currentTime = s; var p = A.play(); if (p && p.then) p.then(function () { me.bk = 0; if (me.onBlock) me.onBlock(); }, function (x) { if (x && x.name === 'NotAllowedError') { me.bk = 1; if (me.onBlock) me.onBlock(); } }); } catch (e) { } };
    me.stop = function (s) { clearInterval(fd); clearInterval(me.dk); var v = A.volume, n = 0, N = Math.max(1, Math.round((s === undefined ? 1.2 : s) * 20)); fd = setInterval(function () { n++; A.volume = Math.max(0, v * (1 - n / N)); if (n >= N) { clearInterval(fd); try { A.pause(); } catch (e) { } } }, 50); };
    me.vol = function (on) { me.on = on; try { localStorage.setItem('w1_fmu', on ? '1' : '0'); } catch (e) { } A.volume = on ? v0 : 0; };
    /* 音樂現在到第幾秒（沒在播 ＝ null）：動畫照音樂走，高潮才對得上 */
    me.now = function () { return A.paused || A.error || !A.currentTime ? null : A.currentTime; };
  };

  /* 第 1 名出場以前要幾秒（看有幾個人）：10 個人約 26 秒、進步之星 5 個人約 22 秒；老師第五十七次「節奏更緊湊」➜ 前 10 名約 37 秒、進步之星約 29 秒 */
  W.finLead = function (kd, n) { return kd === 'top' ? 3.3 + Math.max(0, n - 3) * 1.25 + (n > 2 ? 14 : n > 1 ? 7.4 : 3) : 3.0 + (n - 1) * 3.95 + 4.3; };

  /* 班級顏色 ＝ 老師看板（score/_teacher.js CCOL）*/
  var CLS = { 3: ['304', '307', '311'], 4: ['402', '406', '409', '410', '400'] }, CCOL = { 3: ['#FFD400', '#FF6FB5', '#3DDC84'], 4: ['#FFD400', '#4DA3FF', '#FF6FB5', '#3DDC84', '#FF8A1F'] };
  function ccol(c) { var g = String(c).charAt(0) === '3' ? 3 : 4, i = CLS[g].indexOf(String(c)); return i < 0 ? '#C9A0FF' : CCOL[g][i]; }

  /* ============================================================ ① 水晶柱 ============================================================ */
  var US = 2.9 / 100;   /* 1 分 ＝ 2.9 公分高（從 0 開始，不誇大差距）*/
  W.FinTower = function (st, c) {
    var me = this, e = st.e, q = st.q, r = .56, P = [], N = [], X = [], Y = [], j, k, pr = [[r + .16, 0, 1], [r + .16, .06, 1], [r + .11, .10, 1], [r + .09, .17, 1], [r + .02, .20, 1], [r, .20, 0], [r * .93, 1, 0], [r * .72, 2, 0], [0, 2, 0]]; me.h = 0; me.x = 0; me.z = 0;
    /* y：0～0.2 ＝ 金色底座（公尺）；1 ＝ 柱子的肩膀、2 ＝ 最上面 */
    for (j = 0; j < 6; j++) { var a0 = (j - .5) / 6 * TAU, a1 = (j + .5) / 6 * TAU; for (k = 0; k < pr.length - 1; k++) { var A = pr[k], Z = pr[k + 1], yA = A[1] < 1 ? A[1] : 1 + A[1], yZ = Z[1] < 1 ? Z[1] : 1 + Z[1], c4 = [[A, a0], [Z, a0], [Z, a1], [A, a1]].map(function (z) { return [sin(z[1]) * z[0][0], z[0][1], cos(z[1]) * z[0][0], z[0][2]]; }), am = (a0 + a1) / 2, sl = Math.atan2(A[0] - Z[0], Math.max(.001, yZ - yA)), n = A[1] === Z[1] ? [0, 1, 0] : A[1] === 1 ? [sin(am) * .72, .69, cos(am) * .72] : [sin(am) * cos(sl), sin(sl), cos(am) * cos(sl)]; [0, 1, 2, 0, 2, 3].forEach(function (w) { var v = c4[w]; P.push(v[0], v[1], v[2]); N.push(n[0], n[1], n[2]); X.push(w === 0 || w === 1 ? 0 : 1, A[2]); }); } }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(X, 2));
    var u = me.u = { uH: { value: 0 }, uC: lin(ccol(c)), uL: { value: W.kd }, uKc: hot(q.li[0], .55 + q.li[1] * .16), uSk: hot(q.li[2], .6), uG: { value: 0 } }, m = me.m = W.shm({ side: T.DoubleSide, u: u, vd: 'uniform float uH;varying vec3 vN,vO;', v: 'vec3 q=p;float h=max(uH,.21);if(p.y>1.5)q.y=h;else if(p.y>.5)q.y=max(.2,h-.13);vO=q;vN=normalize(mat3(modelMatrix)*normal);wp=modelMatrix*vec4(q,1.);', fd: W.GOLD + 'uniform vec3 uC,uL,uKc,uSk;uniform float uH,uG;varying vec3 vN,vO;' + W.inv({ ex: 1, sat: 1.05, con: 1.03 }),
      f: 'if(vWp.y<-.004)discard;vec3 N=normalize(vN),E=normalize(cameraPosition-vWp);if(dot(N,E)<0.)N=-N;float am=mod(atan(vO.x,vO.z)+.5236,1.0472)-.5236,ed=(.5236-abs(am))*length(vO.xz),ew=fwidth(ed);' +
        'if(vUv.y>.5){vec3 tx=normalize(cross(vec3(0.,1.,0.),N)+vec3(1e-4,0.,0.));if(abs(N.y)<.95)N=normalize(N+tx*sin(am)*.5);vec3 gd=w1Gold(N,E,uL,.3);gd*=gd*.42+.52;gl_FragColor=vec4(gd*uKc*.62+uKc*vec3(1.,.84,.5)*smoothstep(.010+ew,.002,ed)*.25,1.);return;}' +
        /* 水晶：裡面有斜斜的切面、邊邊亮、愈上面愈亮 */
        'float y=vO.y/max(uH,.3),d=dot(N,uL)*.5+.5,fr=pow(1.-abs(dot(N,E)),2.4);vec3 rd=refract(-E,N,.72);vec2 p1=vec2(vO.x*1.3+vO.z*.9+rd.x*.9,vO.y*.62+rd.y*.6);float f1=abs(fract(p1.y*1.25+p1.x*1.1)-.5)*2.,f2=abs(fract(p1.y*.8-p1.x*1.45+.37)-.5)*2.;float n=texture2D(uN,p1*.21).r,n2=texture2D(uN,p1*.6+.3).g;' +
        'vec3 dk=uC*uC*.32,c=mix(dk,uC,clamp(.16+.52*d*y+.42*f1*f2+.30*(n-.5),0.,1.));c+=mix(uC,vec3(1.),.45)*(pow(f1,14.)*.55+pow(f2,18.)*.45)*(.35+.65*n2);c+=(uC*.55+.45)*fr*.62+uSk*fr*.35;vec3 hv=normalize(E+uL);c+=vec3(1.)*pow(max(dot(N,hv),0.),70.)*.8;' +
        'c+=mix(uC,vec3(1.),.7)*(smoothstep(.012+ew,.002,ed)*.55+exp(-ed*ed*500.)*.14);float tp=step(.85,N.y)+step(.6,N.y)*step(N.y,.8);c+=mix(uC,vec3(1.),.55)*min(tp,1.)*.34;' +
        /* 每 10 分一條細線（像尺）*/
        'float s=vO.y/' + US.toFixed(4) + '/10.,sw=fwidth(s);float ln=smoothstep(.010+sw,.010,abs(fract(s+.5)-.5))*step(.6,s)*step(vO.y,uH-.16)*(1.-smoothstep(.2,.5,abs(N.y)));c=mix(c,vec3(1.),ln*.30);c+=uC*uG*(.10+.22*y);c*=mix(vec3(1.),uKc,.35);gl_FragColor=vec4(w1I(clamp(c,0.,1.)),1.);' });
    m.extensions.derivatives = true; var o = me.o = new T.Mesh(g, m); o.frustumCulled = false; o.layers.enable(LY); e.S.add(o);
    var bl = new T.Mesh(new T.PlaneGeometry(3.0, 2.6).rotateX(-Math.PI / 2), W.shm({ add: 1, tr: 1, u: { uC: hot(ccol(c), 1), uG: u.uG }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 uC;uniform float uG;', f: 'float d=length(vUv-.5)*2.;gl_FragColor=vec4(uC*pow(max(0.,1.-d),1.8)*(.10+.34*uG),0.);' })); bl.position.y = .012; bl.renderOrder = -30; e.S.add(bl); st.X.push(me); me.on = 0;
    me.up = function () { u.uL.value = W.kd; u.uH.value = me.h; o.visible = bl.visible = !!me.on; o.position.set(me.x, 0, me.z); bl.position.x = me.x; bl.position.z = me.z; }; me.up(); me.kill = function () { e.S.remove(o); e.S.remove(bl); g.dispose(); m.dispose(); bl.geometry.dispose(); bl.material.dispose(); };
  };

  /* ============================================================ 樣子 ============================================================ */
  /* 大小：--u ＝ 畫面單位；字卡、公式全部用 em，只改 font-size 就整個一起放大縮小（fit） */
  var CSS = '.fi .en .gy{color:#9aa3bd;font-style:normal}.fi .en .ap{color:#ff5a5a;font-style:normal}' +
    /* ① 班級平均 */
    '.fi .faT,.fi .faS{position:absolute;left:0;right:0;top:calc(2*var(--u));display:flex;justify-content:center;opacity:0;pointer-events:none;white-space:nowrap}.fi .faT{gap:calc(2.2*var(--u));font-size:calc(8.4*var(--u))}.fi .faS>div{padding:calc(.7*var(--u)) calc(3.6*var(--u)) calc(.9*var(--u));border-radius:calc(2.4*var(--u));background:rgba(8,14,46,.92);border:calc(.34*var(--u)) solid #f0bd52;font-size:calc(6.4*var(--u));line-height:1.2;text-align:center}.fi .faS b{color:#ffd84a;font-size:1.2em;padding:0 .08em}.fi .faS p{margin:0;font-size:calc(2.9*var(--u));line-height:1.25;color:#cfdcff;font-weight:700}' +
    '.fi .faN,.fi .faB,.fi .faR{position:absolute;left:0;top:0;white-space:nowrap;opacity:0;will-change:transform;text-align:center}.fi .faN{font-size:calc(9.6*var(--u));line-height:1;color:#fff;text-shadow:0 0 .08em #0a1230,0 0 .16em #0a1230,0 0 .34em rgba(8,14,46,.95),0 0 .60em rgba(8,14,46,.80);font-variant-numeric:tabular-nums}.fi .faB i{font-style:normal;display:inline-block;padding:.10em .42em .12em;border-radius:.42em;background:rgba(8,14,46,.74)}.fi .faN b{font-size:.42em;margin-left:.1em}.fi .faB{font-size:calc(5.8*var(--u));line-height:1.1;text-shadow:0 0 .12em #0a1230,0 .05em .2em rgba(0,0,0,.9)}.fi .faR{width:calc(11.4*var(--u));height:calc(11.4*var(--u));border-radius:50%;background:rgba(7,12,40,.92);box-shadow:0 0 0 calc(.36*var(--u)) #f0bd52}.fi .faR>s{position:absolute;left:-12%;top:-10%;width:124%;height:118%;background:center/100% 100% no-repeat}' +
    '.fi .fwait{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(2.2*var(--u));background:radial-gradient(120% 90% at 50% 20%,#17306e,#060b26);font-size:calc(8.6*var(--u))}.fi .fwait .fbr{width:calc(52*var(--u));max-width:80vw}.fi .fwait .fbr s{background:#ffc93a;transition:width .2s}.fi .fwait p{margin:0;font-size:calc(3.8*var(--u));color:#dbe6ff}' +
    /* 右下角的按鈕 */
    '.fi .fnB{position:absolute;right:calc(2*var(--u));bottom:calc(2*var(--u));display:flex;align-items:center;gap:calc(1.4*var(--u));z-index:20}.fi .fnB button{font:inherit;font-weight:900;border-radius:calc(4.2*var(--u));cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;line-height:1;white-space:nowrap}.fi .fnB .m{height:calc(8*var(--u));min-height:52px;padding:0 calc(3.4*var(--u));font-size:max(22px,calc(4.1*var(--u)));color:#2a1703;border:calc(.4*var(--u)) solid #7c4a0c;background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);box-shadow:0 calc(.45*var(--u)) 0 #6d420c,0 0 calc(2.4*var(--u)) rgba(255,205,90,.45)}.fi .fnB .s{height:calc(6.8*var(--u));min-height:46px;padding:0 calc(2.6*var(--u));font-size:max(20px,calc(3.4*var(--u)));color:#fff;border:calc(.3*var(--u)) solid rgba(255,255,255,.75);background:rgba(8,16,52,.82)}' +
    '.fi .fnM{position:absolute;left:calc(1.6*var(--u));bottom:calc(1.6*var(--u));z-index:20;display:flex;align-items:center;gap:calc(1*var(--u));font-size:max(12px,calc(1.75*var(--u)));line-height:1.3;color:rgba(255,255,255,.9);text-shadow:0 0 4px #000,0 0 4px #000,0 0 6px #000;font-weight:700;white-space:nowrap}.fi .fnM button.bk{width:auto;border-radius:calc(3.2*var(--u));padding:0 calc(2*var(--u));background:#ffc93a;color:#2a1703}.fi .fnM button{font:inherit;font-size:max(20px,calc(3.4*var(--u)));line-height:1;color:#fff;background:rgba(8,16,52,.7);border:1px solid rgba(255,255,255,.55);border-radius:50%;width:calc(6.4*var(--u));height:calc(6.4*var(--u));min-width:44px;min-height:44px;padding:0;cursor:pointer;touch-action:manipulation}' +
    /* ② 共用的底、標題 */
    '.fi .fw{position:absolute;left:0;top:0;right:0;bottom:0;background:radial-gradient(130% 95% at 50% 0,rgba(26,60,140,.96),rgba(6,12,40,.98));display:flex;flex-direction:column;align-items:center;padding:calc(2*var(--u)) calc(2.6*var(--u)) calc(11.6*var(--u));box-sizing:border-box;opacity:0}.fi .fwT{flex:none;font-size:calc(7.4*var(--u));line-height:1.15;white-space:nowrap}.fi .fwL{flex:1 1 auto;min-height:0;width:100%;max-width:calc(122*var(--u));display:flex;flex-direction:column;justify-content:center;gap:calc(1.2*var(--u))}' +
    /* 句子：每個英文字正下方是中文 */
    '.fi .fsn{display:flex;align-items:flex-start;gap:0 .34em;font-size:calc(5.4*var(--u));white-space:nowrap}.fi .fk{display:flex;flex-direction:column;align-items:center}.fi .fk b{display:block;font-size:1em;line-height:1.22;color:#fff;white-space:pre}.fi .fk u{display:block;text-decoration:none;font-size:.60em;line-height:1.25;color:#ffe6a0}.fi .fk mark{display:inline-block;line-height:1.14;background:#FFE13A;color:#17103c;border-radius:.18em;padding:0 .14em;margin:.02em -.04em .06em}.fi .fk mark .gy{color:#8a7a2a}.fi .fk mark .ap{color:#d3122e}' +
    /* 幾個人排錯：長條從 0 開始 */
    '.fi .fbr{display:block;position:relative;height:calc(3*var(--u));border-radius:calc(1.5*var(--u));background:rgba(255,255,255,.14);overflow:hidden}.fi .fbr s{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:calc(1.5*var(--u));background:#ff8b5c}' +
    /* 清單 */
    '.fi .fwR{display:flex;align-items:center;gap:calc(1.6*var(--u));padding:calc(.5*var(--u)) calc(1.8*var(--u)) calc(.6*var(--u)) calc(1.4*var(--u));border-radius:calc(2*var(--u));background:rgba(255,255,255,.075);border:calc(.22*var(--u)) solid rgba(170,200,255,.32);cursor:pointer;opacity:0}.fi .fwR>b{flex:none;width:calc(5.4*var(--u));text-align:center;font-size:calc(6*var(--u));color:#ffd84a;line-height:1}.fi .fwR .fww{flex:1 1 auto;min-width:0}.fi .fwQ{flex:none;width:calc(34*var(--u))}.fi .fwQ p{margin:calc(.3*var(--u)) 0 0;font-size:calc(3.3*var(--u));line-height:1.2;color:#fff;white-space:nowrap;text-align:right}.fi .fwQ p b{font-size:1.3em;color:#ffd9c8}' +
    /* 一句一頁 */
    '.fi .fzH{flex:none;width:100%;display:flex;align-items:center;justify-content:space-between;font-size:calc(4*var(--u));line-height:1.2;white-space:nowrap}.fi .fzH .hd{flex:0 0 calc(20*var(--u));font-size:calc(6.2*var(--u))}.fi .fzH p{flex:0 0 calc(20*var(--u));margin:0;color:#dbe6ff;text-align:right}.fi .fzH p b{color:#ffb79a;font-size:1.4em}.fi .fzH p i{font-style:normal;font-size:.8em}.fi .fzZ{flex:1 1 0;min-width:0;text-align:center;font-size:calc(7.4*var(--u));line-height:1.2;color:#ffe6a0;white-space:nowrap}' +
    '.fi .fzS{flex:none;width:100%;position:relative;display:flex;align-items:flex-start;justify-content:center;margin-top:calc(6*var(--u));gap:0 .16em;font-size:calc(10.6*var(--u));white-space:nowrap}.fi .fzc{position:relative;display:flex;flex-direction:column;align-items:center}.fi .fzb{position:relative;box-sizing:border-box;min-width:.95em;height:1.46em;padding:0 .19em;display:flex;align-items:center;justify-content:center;border-radius:.21em;border:.038em dashed rgba(190,212,255,.62);line-height:1;white-space:pre;transition:transform .14s}.fi .fzb b{opacity:0;color:#fff;font-weight:700}.fi .fzc.pn{margin-left:-.14em}.fi .fzc.pn .fzb{min-width:.48em;padding:0 .10em}.fi .fzc>u{display:block;text-decoration:none;margin-top:.16em;font-size:.46em;line-height:1.2;color:#ffe6a0;min-height:1.2em}.fi .fzc.on .fzb{border:.038em solid rgba(150,186,255,.75);background:rgba(20,42,112,.92)}.fi .fzc.on .fzb b{opacity:1}.fi .fzc.ky .fzb{background:#FFE13A;border-color:#f0a11c;box-shadow:0 0 .32em rgba(255,225,58,.5)}.fi .fzc.ky .fzb b{color:#17103c}.fi .fzc.ky .fzb .gy{color:#8a7a2a}.fi .fzc.ky .fzb .ap{color:#d3122e}.fi .fzc.lt .fzb{transform:scale(1.10)}.fi .fzc.lt>u{color:#fff}' +
    '.fi .fzX,.fi .fzY{position:absolute;left:50%;opacity:0;pointer-events:none;white-space:nowrap}.fi .fzX{top:.73em}.fi .fzX b{display:block;font-size:calc(5*var(--u));line-height:1.1;font-weight:700;color:#ffd4d4;background:#8c1228;border-radius:calc(1.3*var(--u));padding:calc(.45*var(--u)) calc(1.4*var(--u))}.fi .fzY{bottom:calc(100% + .5*var(--u));font-size:calc(3.4*var(--u));line-height:1.2;color:#ffc4c4;transform:translateX(-50%)}' +
    /* 為什麼（公式）*/
    '.fi .fzK{flex:1 1 auto;min-height:0;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(1.4*var(--u));opacity:0}.fi .fkt .en{font-family:Andika,"Noto Sans TC",sans-serif;font-weight:700}.fi .fkt .gy{color:#b9a96a}.fi .fkt{flex:none;font-size:calc(6.4*var(--u));line-height:1.2;color:#ffd84a;white-space:nowrap}.fi .fr{flex:none;font-size:calc(5*var(--u));display:flex;flex-direction:column;align-items:center;gap:.42em;white-space:nowrap}.fi .fr.rw{flex-direction:row;gap:.6em}.fi .fr.cl>div{flex-direction:column}.fi .fr>div{display:flex;align-items:center;justify-content:center;gap:.36em}.fi .fc{display:inline-flex;flex-direction:column;align-items:center;padding:.10em .40em .14em;border-radius:.34em;background:rgba(255,255,255,.13)}.fi .fc b{font-size:1.12em;line-height:1.2;color:#fff;white-space:pre}.fi .fc u{text-decoration:none;font-size:.62em;line-height:1.2;color:#ffe6a0}.fi .fc.y{background:#FFE13A}.fi .fc.y b{color:#17103c}.fi .fc.y u{color:#5a3b04}.fi .fc.y .gy{color:#8a7a2a}.fi .fc.y .ap{color:#d3122e}.fi .fg{display:inline-flex;align-items:center;gap:.22em;padding:.22em .34em;border-radius:.5em;border:.07em solid rgba(170,200,255,.35);opacity:.72}.fi .fg.y{opacity:1;border:.10em solid #FFE13A;background:rgba(255,225,58,.10)}.fi .fr em{font-style:normal;color:#ffd84a;line-height:1}' +
    /* 3 個重點：表格，一列一個 */
    '.fi .fvR{flex:0 0 auto;display:flex;align-items:stretch;border-radius:calc(2.2*var(--u));background:rgba(255,255,255,.075);border:calc(.26*var(--u)) solid rgba(255,214,120,.55);opacity:0;overflow:hidden;cursor:pointer}.fi .fvR>b{flex:none;width:calc(8.6*var(--u));display:flex;align-items:center;justify-content:center;font-size:calc(6.6*var(--u));line-height:1;color:#2a1703;background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c)}.fi .fvL{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:calc(.5*var(--u));padding:calc(.7*var(--u)) calc(2*var(--u)) calc(.9*var(--u))}.fi .fvL .fkt{line-height:1.15}.fi .fvL .fr{align-items:flex-start}.fi .fvE{flex:0 0 45%;min-width:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:calc(.9*var(--u));padding:calc(1*var(--u)) calc(2*var(--u));background:rgba(0,0,0,.18);border-left:calc(.24*var(--u)) solid rgba(255,214,120,.35)}.fi .fvE .fvq{display:flex;align-items:center;gap:calc(1.2*var(--u))}.fi .fvE .fbr{flex:1 1 auto;height:calc(2.2*var(--u))}.fi .fvE p{flex:none;margin:0;font-size:calc(3*var(--u));line-height:1.2;color:#ffd9c8;white-space:nowrap}' +
    '@media(orientation:portrait){.fi .fwR{flex-wrap:wrap;padding-top:calc(1*var(--u));padding-bottom:calc(1.2*var(--u))}.fi .fwR .fww{flex:0 0 calc(100% - 7*var(--u))}.fi .fwQ{width:100%;padding-left:calc(7*var(--u));box-sizing:border-box}.fi .fvR{flex-wrap:wrap}.fi .fvL{flex:0 0 calc(100% - 8.6*var(--u));box-sizing:border-box}.fi .fvE{flex:0 0 100%;border-left:0;border-top:calc(.24*var(--u)) solid rgba(255,214,120,.35)}}';
  /* 放得下的最大字：b ＝ 最大幾個 u、w h ＝ 可以用的寬高（像素）*/
  function fit(d, b, w, h) { var i, k = b, a = d.firstElementChild, z = d.lastElementChild, x; for (i = 0; i < 40; i++) { d.style.fontSize = 'calc(' + k.toFixed(2) + '*var(--u))'; x = a ? z.offsetLeft + z.offsetWidth - a.offsetLeft : d.scrollWidth; if (getComputedStyle(d).flexDirection === 'column') { x = 0; [].forEach.call(d.children, function (c) { x = Math.max(x, c.scrollWidth); }); } if (x <= w + .6 && (!h || d.offsetHeight <= h + .6)) break; k *= .965; } return k; }

  /* 一行字：放不下自己這一格 ➜ 縮小 */
  function fit1(d, k, w) { for (var i = 0; i < 40; i++) { d.style.fontSize = 'calc(' + k.toFixed(2) + '*var(--u))'; if (w ? d.offsetWidth <= w : d.scrollWidth <= d.clientWidth + 1) break; k *= .96; } }

  /* ============================================================ ② 為什麼：由答錯的字自動找重點（只用正確的英文，中文用這一句自己的中文）============================================================ */
  function low(w) { return String(w).toLowerCase().replace(/[’']/g, '\'').replace(/[.,?!]/g, ''); }
  function zhOf(t) { return t ? String(t[1] || '').replace(/嗎？$|[？。]$/, '') : ''; }
  var BE = { am: 1, is: 1, are: 1 }, SC = { 'i\'m': ['I', 'am', '我', '我是'], 'you\'re': ['You', 'are', '你', '你是'], 'he\'s': ['He', 'is', '他', '他是'], 'she\'s': ['She', 'is', '她', '她是'] }, PR = { i: ['I', '我'], you: ['You', '你'], he: ['He', '他'], she: ['She', '她'] }, ZD = null;
  /* 單字的中文：先看題庫 */
  function dict(w) { if (!ZD) { ZD = {}; var B = window.W1BANK || {}, g, k, add = function (q) { if (q.t) q.t.forEach(function (x) { var a = low(x[0]), z = zhOf(x); if (a && z && !ZD[a]) ZD[a] = z; }); }; for (g in B) for (k in B[g]) B[g][k].forEach(function (x) { if (Array.isArray(x)) x.forEach(add); else add(x); }); } return ZD[low(w)] || ''; }
  function ch(e, z, y) { return '<span class="fc' + (y ? ' y' : '') + '"><b class="en">' + W.wd(e) + '</b><u>' + (z || '&nbsp;') + '</u></span>'; }
  function gp(a, y) { return '<span class="fg' + (y ? ' y' : '') + '">' + a + '</span>'; }
  function fr(L) { return '<div class="fr">' + L.map(function (a) { return '<div>' + a + '</div>'; }).join('') + '</div>'; }
  /* 比較用的那個字：I 和 I’m、You’re、He’s、She’s 一定大寫開頭（不可以出現 i’m），其他用小寫 */
  function pf(x) { var a = low(x), s = SC[a]; return s ? s[0] + a.slice(s[0].length).replace('\'', '’') : a === 'i' ? 'I' : a; }
  var AR = '<em>➜</em>', PL = '<em>＋</em>';
  /* q 句子、i 第幾格、x 點錯的字 ➜ {id 哪一種重點, t 一句話, v 公式（一句一頁用，可以兩行）, s 公式（表格用，一行）} */
  W.finKey = function (q, i, x) {
    var t = q.t, n = t.length, L = t.map(function (w) { return low(w[0]); }), isQ = t[n - 1][0] === '?', r = L[i], X = low(x || ''), tk = t[i][0].replace(/[.,?!]/g, ''), z = zhOf(t[i]), j;
    function E(w) { return '<span class="en">' + W.wd(w) + '</span>'; }
    function c(k, y, e) { return ch(e || t[k][0].replace(/[,]/g, ''), zhOf(t[k]), y); }
    function K(id, T, v, s) { return { id: id, t: T, v: fr(v), s: fr(s || v) }; }
    function be(s) { return [gp(ch('I', '我') + ch('am', '是', s === 'am'), s === 'am') + gp(ch('You', '你') + ch('are', '是', s === 'are'), s === 'are') + gp(ch('He', '他') + ch('She', '她') + ch('is', '是', s === 'is'), s === 'is')]; }
    if (r === '') return isQ ? K('end?', '問句最後面，寫 ?', [c(n - 2) + ch('?', '問號', 1)]) : K('end.', '不是問句，最後面寫 .', [c(n - 2) + ch('.', '句點', 1)]);
    if (BE[r]) {
      var k = isQ ? i + 1 : i - 1, S = PR[L[k]], yr = L[k] === 'your' || L[k] === 'my';
      if (!BE[X] && isQ && !i) return K('qbe', '問句：' + E(tk) + ' 放最前面', [ch(S ? S[0] : t[1][0], zhOf(t[1])) + ch(r, z, 1) + c(2) + ch('.', ''), AR + ch(tk, z, 1) + c(1) + c(2) + ch('?', '嗎')], [ch(tk, z, 1) + c(1) + c(2) + ch('?', '嗎')]);
      if (yr) return K('be:' + r, zhOf(t[k]) + zhOf(t[k + 1]) + ' ＝ ' + (/mom|mother|sister|aunt|grandma/.test(L[k + 1]) ? E('she') : E('he')) + ' ➜ 用 ' + E('is'), be('is'), [c(k) + c(k + 1) + '<em>➜</em>' + ch('is', '是', 1)]);
      return K('be:' + r, (S ? E(S[0]) + ' ' : '') + '用 ' + E(r), be(r), S ? [ch(S[0], S[1]) + ch(r, z, 1)] : be(r));
    }
    if (SC[r]) { var s = SC[r]; return K('sc:' + r, s[3] + ' ＝ ' + E(tk), [ch(s[0], s[2]) + PL + ch(s[1], '是') + AR + ch(tk, s[3], 1)]); }
    if (r === 'where') return K('where', E('Where') + ' 放最前面', [ch('Where', '在哪裡', 1) + PL + t.slice(1, n - 1).map(function (w, k) { return c(k + 1); }).join('') + ch('?', '')]);
    if (r === 'do') return K('do', '問句：' + E('Do') + ' 放最前面', [ch('You', '你') + t.slice(2, n - 1).map(function (w, k) { return c(k + 2); }).join('') + ch('.', ''), AR + ch('Do', '嗎', 1) + ch('you', '你') + t.slice(2, n - 1).map(function (w, k) { return c(k + 2); }).join('') + ch('?', '')], [ch('Do', '嗎', 1) + ch('you', '你') + c(2) + '<em>…</em>' + ch('?', '')]);
    if (r === 'have') return K('have', zhOf(t[i - 1]) + ' ' + z + ' ＝ ' + E(t[i - 1][0] + ' have'), [c(i - 1) + c(i, 1) + PL + c(i + 1) + c(i + 2)]);
    if (r === 'a' || r === 'an') return K('a', z + ' ➜ ' + E(r), [c(i, 1) + PL + c(i + 1)]);
    if (r === 'in' || r === 'the') { j = L.indexOf('in'); return K('inthe', r === 'in' ? '在 ' + zhOf(t[j + 2]) + ' ＝ ' + E('in the ' + t[j + 2][0]) : '房間前面要加 ' + E('the'), [c(j, r === 'in') + c(j + 1, r === 'the') + c(j + 2)]); }
    if (r === 'not') return K('not', z + ' ＝ ' + E('not'), [c(i - 1) + c(i, 1)]);
    if (r === 'yes' || r === 'no') return K('yn', '是的 ＝ ' + E('Yes') + '，不 ＝ ' + E('No'), [ch('Yes', '是的', r === 'yes') + ch('No', '不', r === 'no')]);
    if (PR[r]) return K('pr:' + r, PR[r][1] + ' ＝ ' + E(PR[r][0]), [['i', 'you', 'he', 'she'].map(function (k) { return ch(PR[k][0], PR[k][1], k === r); }).join('')]);
    var zx = X && X !== r ? dict(X) : ''; return K('w:' + r, z + ' ＝ ' + E(tk), [ch(tk, z, 1) + (zx ? ch(pf(x), zx) : '')]);
  };
  /* 每一句最多人點錯的那一格 */
  function worst(w) { return (w.wr || []).slice().sort(function (a, z) { return z[2] - a[2]; })[0] || [0, '', 0]; }
  /* 3 個重點：照排錯的人數；一樣的重點只算一次，不到 3 個才用重複的例句補 */
  W.finKeys = function (L) { var A = L.map(function (w) { var b = worst(w); return { w: w, b: b, k: W.finKey(w.q, b[0], b[1]) }; }), S = {}, O = [], D = []; A.forEach(function (a) { if (S[a.k.id]) D.push(a); else { S[a.k.id] = 1; O.push(a); } }); return O.concat(D).slice(0, 3); };

  /* 句子：每個英文字正下方是中文；句點、問號緊緊靠著最後一個字母；y ＝ 哪一格亮黃色 */
  function sen(t, y) { var h = '', j, wy = function (j) { var a = W.wd(t[j][0]); return j === y ? '<mark>' + a + '</mark>' : a; }; for (j = 0; j < t.length; j++) { var p = t[j + 1] && /^[.?!]$/.test(t[j + 1][0]); h += '<span class="fk"><b class="en">' + wy(j) + (p ? wy(j + 1) : '') + '</b><u>' + (zhOf(t[j]) || '&nbsp;') + (p && /^嗎/.test(t[j + 1][1]) ? '嗎' : '') + '</u></span>'; if (p) j++; } return '<div class="fsn">' + h + '</div>'; }

  /* ============================================================ 四個步驟 ============================================================ */
  W.Fin = function (host, D, o) {
    o = o || {}; var me = this, st = me.st = new W.FinStage(host, { q: o.q, dpr: o.dpr }), e = st.e, ui = st.ui, mu = me.mu = o.mu || new W.FinMu(), X = null, sub = null; W.finCss('w1fncss', CSS); if (W.TTcss) W.TTcss(); me.D = D; me.step = 0; me.sub = ''; mu.open(); me.mk = {};
    var kick = '<span style="color:' + ccol(D.cls) + '">' + D.cls + '</span> 班', BX = el(ui, 'fnB'), MX = el(ui, 'fnM'), NW = Math.min(5, D.wrong.length); MX.style.display = 'none';
    function say(k) { mu.duck(1.7); W.say('world1/wa/' + k + '.mp3', null, 1.6); }
    /* 右下角的按鈕：[[字, 做什麼, 1 ＝ 大的（主要）]…]；鍵盤 Enter、空白鍵、→ ＝ 大的那一顆 */
    function btn(L) { BX.innerHTML = ''; me.main = null; L.forEach(function (b) { if (!b) return; var d = document.createElement('button'); d.type = 'button'; d.className = b[2] ? 'm' : 's'; d.textContent = b[0]; d.onclick = function () { W.unlock(); mu.open(); b[1](); }; BX.appendChild(d); if (b[2]) me.main = d; }); ui.appendChild(BX); }
    me.key = function (ev) { if (!/^(Enter| |ArrowRight|PageDown)$/.test(ev.key) || !me.main || ev.repeat) return; ev.preventDefault(); me.main.click(); }; window.addEventListener('keydown', me.key);
    function clear() { W.hush(); me.tk = (me.tk || 0) + 1; st.clearX(); st.pause = 0; st.flat = 0; st.sync = null; if (X && X.parentNode) X.parentNode.removeChild(X); X = null; if (sub && sub.kill) sub.kill(); sub = null; [].slice.call(ui.querySelectorAll('.ftX')).forEach(function (d) { d.parentNode.removeChild(d); }); me.resize = null; MX.style.display = 'none'; BX.innerHTML = ''; me.main = null; }
    function at(s, f) { st.at(s, f); } function tw(s, d, f, z) { st.tw(s, d, f, z); }
    /* 先在背後下載（第 2 步講解錯題的時候就下載好，典禮一按就開始）：這一場的地方、出場、結尾、音樂、戰士、裝備、卡片 */
    me.sy = {}; function sty(kd) { return me.sy[kd] || (me.sy[kd] = (o.sty && o.sty[kd]) || (kd === 'top' ? W.finSty() : { pl: W.finPick('ppl', W.FINPRO.pl) })); }
    function prep(kd) { var R = (kd === 'top' ? D.top : D.prog) || []; if (!R.length) return; pick(kd); st.pre(sty(kd).pl); R.slice(0, kd === 'top' ? 3 : 5).forEach(function (r) { W.rgPre(r.k, !!(W.WHO[r.who] || {}).male); W.rigLoad(r.who, function () { }); }); R.slice(0, 10).forEach(function (r) { W.finCardT('c' + r.who.slice(1) + '_' + r.k); }); }
    /* 音樂：這一場用哪一首（全部輪過一次才會再出現）；先在背後下載 */
    function pick(kd) { if (me.mk[kd]) return me.mk[kd]; var L = W.FINMU[kd], k = (o.muK && o.muK[kd]) || W.finPick('mu' + kd, L.map(function (x) { return x[0]; })), m = L.filter(function (x) { return x[0] === k; })[0] || L[0]; me.mk[kd] = m; mu.pre(m[0]); return m; }

    /* ===== ① 班級平均 ===== */
    me.avg = function () {
      clear(); me.step = 1; me.sub = ''; mu.stop(.6); st.place(o.apl || W.finPick('apl', ['auro', 'neon', 'stage4', 'colo', 'stad', 'crys3']), 11); st.drK = .8; X = el(ui, 'ftX'); X.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0';
      var q = st.q, all = [{ c: D.cls, a: D.avg, me: 1 }].concat((D.others || []).map(function (x) { return { c: x.c, a: x.a }; })), n = all.length, m = all[0], asp = e.W / e.H, tl = asp < 1, sp = clamp((.74 * 2 * (tl ? 17 : 13.2) * Math.tan(17 * R) * asp - 1.1) / Math.max(1, n - 1), n > 3 ? 1.86 : 2.35, 2.75), W0 = n * sp + 1.1, D0 = Math.max(tl ? 17 : 13.2, W0 / asp / 2 / Math.tan(17 * R)), LK = (tl ? 1.75 : 2.12) * D0 / 13.2, ord = all.slice().sort(function (a, b) { return b.a - a.a || (b.me ? 1 : 0) - (a.me ? 1 : 0); });
      all.forEach(function (x) { x.t = new W.FinTower(st, x.c); x.N = el(X, 'faN', '0<b>分</b>'); x.B = el(X, 'faB', '<span style="color:' + ccol(x.c) + '"><i>' + x.c + ' 班</i></span>'); x.R = el(X, 'faR', '<s></s>'); x.na = x.ba = x.ra = 0; }); ord.forEach(function (x, i) { x.rk = i && ord[i - 1].a === x.a ? ord[i - 1].rk : i + 1; x.tx = (i - (n - 1) / 2) * sp; x.R.firstChild.style.backgroundImage = 'url(' + W.finWreath(x.rk) + ')'; });
      var ti = el(X, 'faT', '<span class="hd wt">' + kick + '</span><span class="hd gd">班級平均</span>'); st.dk = 1; st.dim(0, 0, .9); st.cam({ p: [2.2, 1.9, D0 + 2.6], l: [0, LK - .1, 0], f: 34, bx: q.o[0] + .03, by: q.o[1] - .02, bz: 1.02, bl: .001 }, { p: [0, 2.0, D0], l: [0, LK - .18, 0], bx: q.o[0] }, 2.2, so); tw(.2, .7, function (k) { ti.style.opacity = k; }, eo);
      function put(d, x, y, a, s) { d.style.opacity = a; d.style.transform = 'translate(' + (x - d.offsetWidth / 2).toFixed(1) + 'px,' + y.toFixed(1) + 'px)' + (s ? ' scale(' + s.toFixed(3) + ')' : ''); }
      st.tick = function () { var u = W.finU(st), fb = ui.querySelector('.fnB'), lim = (fb ? fb.offsetTop : e.H) - .7 * u, sx = n > 1 ? Math.abs(st.scr(sp, 0, .72).x - st.scr(0, 0, .72).x) : 1e4, mb = 1, mn = 1; all.forEach(function (x) { mb = Math.max(mb, x.B.offsetWidth); mn = Math.max(mn, x.N.offsetWidth); }); mb = Math.min(1, sx * .96 / mb); mn = Math.min(1, sx * .98 / mn); all.forEach(function (x) { var a = st.scr(x.t.x, x.t.h + .16, x.t.z), b = st.scr(x.t.x, 0, x.t.z + .72), r = st.scr(x.t.x, 1.2, x.t.z + .5); put(x.N, a.x, a.y - 10.4 * u, x.na, mn); put(x.B, b.x, Math.min(b.y + u, lim - x.B.offsetHeight * (1 + mb) / 2), x.ba, mb); put(x.R, r.x, r.y - 5.7 * u, x.ra, x.rs || 1); }); };
      function grow(x, s, d) { at(s, function () { x.t.on = 1; tw(0, .5, function (k) { x.ba = k; }); tw(0, .4, function (k) { x.na = k; }); tw(0, d, function (k) { x.t.h = x.a * US * k; x.N.firstChild.nodeValue = Math.round(x.a * k); }, so); tw(d, .6, function (k) { x.t.u.uG.value = x.me ? k : k * .3; }); at(d * .92, function () { st.fl.u.uC.value.copy(lin(ccol(x.c))); st.wave(ccol(x.c), 1.6); st.glow(x.t.x, x.a * US + .2, x.t.z, 18, ccol(x.c), 1.5, .22, 1.2); }); }); }
      var t = .9; grow(m, t, 1.7); t += 2.5;
      if (n > 1) {
        var R0 = all.slice(1).sort(function (a, b) { return a.c < b.c ? -1 : 1; }), Q = R0.slice(); Q.splice(Math.floor((n - 1) / 2), 0, m); Q.forEach(function (x, i) { x.sx = (i - (n - 1) / 2) * sp; }); R0.forEach(function (x) { x.t.x = x.sx; }); if (Math.abs(m.sx) > .01) tw(t - .5, .9, function (k) { m.t.x = m.sx * k; }, so); R0.forEach(function (x, i) { grow(x, t + .3 + i * .22, 1.4); }); t += 2.5 + R0.length * .22;
        /* 照高低排 */
        at(t, function () { all.forEach(function (x) { var a = x.t.x; tw(0, 1.3, function (k) { x.t.x = lerp(a, x.tx, k); x.t.z = Math.sin(k * Math.PI) * (x.tx > a ? -.9 : x.tx < a ? .9 : 0); }, so); }); }); t += 1.4;
        ord.forEach(function (x, i) { tw(t + i * .12, .5, function (k) { x.ra = k; x.rs = lerp(1.5, 1, k); }, eo); }); at(t, function () { m.t.u.uG.value = 1; st.wave(ccol(m.c), 2); }); t += .8;
      }
      var up = ord[0].a - m.a, tie = ord.filter(function (x) { return x.rk === 1; }), tx = n === 1 ? '第一個完成這個任務的班級！' : m.rk === 1 ? (tie.length > 1 ? tie.map(function (x) { return x.c; }).join('、') + ' 班並列<b>第 1 名</b>！' : D.cls + ' 班<b>第 1 名</b>！') : '再多 <b>' + up + ' 分</b>，就追上第 1 名！', S = el(X, 'faS', '<div>' + tx + '<p>平均 ＝ 全班第一次就排對的句子（滿分 100）</p></div>'); fit1(S.firstChild, 6.4, S.clientWidth - 4 * W.finU(st));
      tw(t, .35, function (k) { ti.style.opacity = 1 - k; }); tw(t + .2, .6, function (k) { S.style.opacity = k; S.style.transform = 'translateY(' + ((1 - k) * -16).toFixed(1) + 'px)'; }, eo); var nx = NW ? ['▶ 錯最多的 ' + NW + ' 句', me.wrong] : ['▶ 前 10 名頒獎典禮', function () { me.top(); }];
      at(t + .5, function () { me.sub = 'end'; btn([['🔁 再看一次', me.avg], [nx[0], nx[1], 1]]); }); btn([nx]); me.all = all;
    };

    /* ===== ② 錯最多的 5 句 ===== */
    function panel(h) { if (X && X.parentNode) X.parentNode.removeChild(X); st.flat = 1; X = el(ui, 'fw', h); ui.appendChild(BX); return X; }
    function fade(d, s, t, y) { tw(s, t || .5, function (k) { d.style.opacity = k; d.style.transform = 'translateY(' + ((1 - k) * (y === undefined ? 14 : y)).toFixed(1) + 'px)'; }, eo); }
    function bar1(s, w, d) { tw(s, .9, function (k) { d.style.width = (w.n / Math.max(1, w.m) * 100 * k).toFixed(1) + '%'; }, eo); }
    me.L = D.wrong.slice(0, 5);
    me.wrong = function () {
      clear(); me.step = 2; me.sub = 'list'; mu.stop(.6); prep('top'); var L = me.L; if (!st.q) st.place('auro', 11); st.dk = .9; st.vl.style.opacity = .9; st.cam({ p: [0, 1.75, 9.8], l: [0, 2, 0], f: 34, bl: .001 }, {}, .01);
      panel('<div class="fwT hd wt">錯最多的 ' + L.length + ' 句</div><div class="fwL">' + L.map(function (w, i) { return '<div class="fwR"><b class="hd">' + (i + 1) + '</b><div class="fww">' + sen(w.q.t) + '</div><div class="fwQ"><i class="fbr"><s></s></i><p><b>' + w.n + '</b> 人排錯（' + w.m + ' 人答）</p></div></div>'; }).join('') + '</div>'); fade(X, 0, .4, 0);
      var G = [].slice.call(X.querySelectorAll('.fwR')), BL = X.querySelector('.fwL'), H = BL.clientHeight, u = W.finU(st), b = 7, k = 7; G.forEach(function (d) { var f = d.querySelector('.fsn'); k = Math.min(k, fit(f, b, d.querySelector('.fww').clientWidth)); });
      for (; k > 3; k *= .97) { G.forEach(function (d) { d.querySelector('.fsn').style.fontSize = 'calc(' + k.toFixed(2) + '*var(--u))'; }); if (BL.scrollHeight <= H + 1) break; }
      G.forEach(function (d, i) { fade(d, .25 + i * .16, .5); bar1(.55 + i * .16, L[i], d.querySelector('s')); d.onclick = function () { W.unlock(); mu.open(); me.one(i); }; });
      btn([['⏩ 直接看重點', me.keys], ['▶ 看第 1 句', function () { me.one(0); }, 1]]);
    };
    me.one = function (i) {
      W.hush(); st.cl(); me.step = 2; me.sub = 'one'; me.i = i; var L = me.L, w = L[i], q = w.q, b = worst(w), k = W.finKey(q, b[0], b[1]), n = q.t.length, my = me.tk = (me.tk || 0) + 1, u = W.finU(st);
      panel('<div class="fzH"><div class="hd gd">第 ' + (i + 1) + ' 句</div><div class="fzZ keepsp">' + q.z.replace(/ /g, '&nbsp;') + '</div><p><b>' + w.n + '</b> 人排錯<br><i>' + w.m + ' 人答</i></p></div><div class="fzS">' + q.t.map(function (t) { var p = /^[.?!]$/.test(t[0]); return '<div class="fzc' + (p ? ' pn' : '') + '"><div class="fzb"><b class="en">' + W.wd(t[0]) + '</b></div><u>' + (p ? (/^嗎/.test(t[1]) ? '嗎' : '') : t[1]) + '</u></div>'; }).join('') + '</div><div class="fzK"><div class="fkt hd">' + k.t + '</div>' + k.v + '</div>');
      fade(X, 0, .3, 0); var S = X.querySelector('.fzS'), Cc = [].slice.call(S.children), K = X.querySelector('.fzK'), FR = K.querySelector('.fr'), KT = K.querySelector('.fkt'), ky = Cc[b[0]], g, x, y, iw = X.clientWidth - 5.4 * u, H;
      fit1(X.querySelector('.fzZ'), 7.4); fit(S, 10.6, iw); fit(KT, 6.4, iw); H = K.clientHeight - KT.offsetHeight - 1.6 * u; var mf = e.W < e.H ? 8.8 : 6; g = fit(FR, mf, iw, H);
      if (FR.children.length > 1) { FR.classList.add('rw'); if (fit(FR, mf, iw, H) < g) { FR.classList.remove('rw'); fit(FR, mf, iw, H); } }
      else if (e.W < e.H && [].every.call(FR.firstElementChild.children, function (c) { return /^fg/.test(c.className); })) { FR.classList.add('cl'); if (fit(FR, mf, iw, H) < g) { FR.classList.remove('cl'); fit(FR, mf, iw, H); } }   /* 直放 ➜ 一組一行，字才會大 */
      Cc.forEach(function (c, j) { if (j < b[0]) c.classList.add('on'); });
      if (b[1]) { x = el(ky, 'fzX', '<b class="en">✖ ' + W.wd(b[1]) + '</b>'); y = el(ky, 'fzY', b[2] + ' 個人點'); tw(.5, .5, function (z) { x.style.opacity = y.style.opacity = z; x.style.transform = 'translate(-50%,-50%) translateY(' + ((1 - z) * -5 * u).toFixed(1) + 'px)'; }, eo); tw(2.1, .6, function (z) { x.style.opacity = y.style.opacity = 1 - z; x.style.transform = 'translate(-50%,-50%) translateY(' + (z * z * 12 * u).toFixed(1) + 'px) rotate(' + (z * 9).toFixed(1) + 'deg)'; }, li); }
      var t0 = b[1] ? 2.45 : .6; at(t0, function () { ky.classList.add('on', 'ky'); var bx = ky.querySelector('.fzb'); bx.style.transition = 'none'; tw(0, .55, function (z) { bx.style.transform = z >= 1 ? '' : 'translateY(' + ((1 - z) * -46).toFixed(1) + 'px) scale(' + lerp(1.35, 1, z).toFixed(3) + ')'; if (z >= 1) bx.style.transition = ''; }, eo); });
      for (g = b[0] + 1; g < n; g++) (function (g) { at(t0 + .55 + (g - b[0]) * .16, function () { Cc[g].classList.add('on'); }); })(g); var t1 = t0 + .8 + (n - b[0]) * .16; fade(K, t1, .6); at(t1 + .9, function () { read(2); });
      function lit(j) { Cc.forEach(function (c, g) { c.classList.toggle('lt', g === j); }); }
      function read(t) { if (me.tk !== my) return; var sec = q.s || 1.4, a = q.t.map(function (z) { return /^[.?!]$/.test(z[0]) ? .3 : 1 + z[0].length * .32; }), sum = a.reduce(function (p, z) { return p + z; }, 0), s = .09, id = me.rd = (me.rd || 0) + 1; a.forEach(function (z, j) { setTimeout(function () { if (me.tk === my && me.rd === id) lit(j); }, s * 1000); s += sec * z / sum; }); W.say(q.a, function () { if (me.tk !== my || me.rd !== id) return; lit(-1); if (t > 1) setTimeout(function () { if (me.tk === my && me.rd === id) read(t - 1); }, 500); else me.sub = 'oneend'; }, sec); }
      me.read = function () { read(1); }; btn([i ? ['◀ 上一句', function () { me.one(i - 1); }] : null, ['🔊 再聽', me.read], i < L.length - 1 ? ['▶ 第 ' + (i + 2) + ' 句', function () { me.one(i + 1); }, 1] : ['▶ 必須牢記的重點', me.keys, 1]]);
    };
    me.keys = function () {
      W.hush(); st.cl(); me.tk = (me.tk || 0) + 1; me.step = 2; me.sub = 'keys'; prep('top'); var K = W.finKeys(me.L), u = W.finU(st), g; panel('<div class="fwT hd gd">必須牢記的 ' + K.length + ' 個重點</div><div class="fwL">' + K.map(function (a, i) { return '<div class="fvR"><b class="hd">' + (i + 1) + '</b><div class="fvL"><div class="fkt hd">' + a.k.t + '</div>' + a.k.s + '</div><div class="fvE">' + sen(a.w.q.t, a.b[0]) + '<div class="fvq"><i class="fbr"><s></s></i><p>' + a.w.n + ' 人排錯</p></div></div></div>'; }).join('') + '</div>');
      fade(X, 0, .3, 0); var G = [].slice.call(X.querySelectorAll('.fvR')), BL = X.querySelector('.fwL'), H = BL.clientHeight, ks = 1; function all(z) { G.forEach(function (d) { var l = d.querySelector('.fvL').clientWidth - 4 * u, r = d.querySelector('.fvE').clientWidth - 4 * u; fit(d.querySelector('.fkt'), 5.4 * z, l); fit(d.querySelector('.fr'), 4.6 * z, l); fit(d.querySelector('.fsn'), 6 * z, r); }); } all(1);
      for (g = 0; g < 24 && BL.scrollHeight > H + 1; g++) { ks *= .965; all(ks); }
      G.forEach(function (d, i) { fade(d, .3 + i * .7, .6); bar1(.8 + i * .7, K[i].w, d.querySelector('s')); d.onclick = function () { W.unlock(); mu.open(); W.say(K[i].w.q.a, null, K[i].w.q.s); }; });
      btn([['◀ 上一步', function () { me.one(me.L.length - 1); }], ['▶ 前 10 名頒獎典禮', function () { me.top(); }, 1]]);
    };

    /* ===== ③ ④ 兩場典禮 ===== */
    function credit(m) { MX.style.display = ''; MX.innerHTML = '<button type="button"></button><span>♪ “' + m[1] + '”<br>by Scott Buckley – CC BY 4.0（有剪輯）</span>'; var b = MX.firstChild, f = function () { b.className = mu.bk ? 'bk' : ''; b.textContent = mu.bk ? '🔇 點這裡開音樂' : mu.on ? '🔊' : '🔇'; b.setAttribute('aria-label', mu.on ? '音樂 開' : '音樂 關'); }; f(); mu.onBlock = f; b.onclick = function () { W.unlock(); if (mu.bk) { mu.vol(1); mu.play(clamp(st.t - st.syn0 + (me.n0 || 0), 0, m[3] - 1)); } else mu.vol(mu.on ? 0 : 1); f(); }; ui.appendChild(MX); ui.appendChild(BX); }
    function show(kd, res) {
      clear(); me.step = kd === 'top' ? 3 : 4; me.sub = res ? 'res' : 'full'; var rows = (kd === 'top' ? D.top : D.prog) || [], again = function () { me.mk[kd] = null; me.sy[kd] = null; show(kd, 0); }, next = kd === 'top' ? ['▶ 進步之星', function () { me.pro(); }, 1] : ['✔ 完成', function () { me.out(); }, 1];
      if (!rows.length) { mu.stop(.6); if (!st.q) st.place('auro', 11); panel('<div class="fwL" style="align-items:center;gap:calc(3*var(--u))"><div class="fwT hd gd">' + (kd === 'top' ? '還沒有人完成這個任務' : '第一次做這個任務') + '</div><div class="fwT hd wt" style="font-size:calc(5.6*var(--u))">' + (kd === 'top' ? '下一次，換你站上頒獎台！' : '下一次，就看得到進步之星！') + '</div></div>'); fade(X, 0, .4, 0); btn([next]); return; }
      var m = pick(kd), f = kd === 'top' ? W.finTop : W.finPro, lead = m[2] - W.finLead(kd, rows.length), n0 = res ? Math.max(0, m[2] - .7) : lead > 2.6 ? lead : 0, wx = 0, wm = 1, wi = 0, wd; me.n0 = n0; mu.load(m); credit(m);
      sub = f(st, { kick: kick, n: D.n, rows: rows }, { mu: { c: res ? m[2] : m[2] - n0, d: m[3] - n0 }, sty: sty(kd), result: res, say: say, max: 12, wait: function () { return mu.ready(); }, onStart: function (s) { clearInterval(wi); if (wx) st.tw(0, .5, function (k) { wx.style.opacity = 1 - k; if (k >= 1 && wx.parentNode) wx.parentNode.removeChild(wx); }); mu.play(n0, n0 ? (res ? .5 : 1.4) : 0); if (kd === 'top') st.at(8, function () { prep('pro'); }); st.syn0 = s.t0; st.sync = function () { var a = mu.now(); return a === null ? null : a - n0; }; }, onEnd: function () { me.sub = 'end'; st.sync = null; btn([['🔁 再看一次', again], next]); } }); me.run = sub; me.resize = function () { if (sub && sub.resize) sub.resize(); };
      /* 還在下載 ➜ 寫「準備中」＋長條，不可以一片黑 */
      wd = 0; wi = setInterval(function () { if (!sub || sub.on || st.dead) { clearInterval(wi); return; } var n = E3.pend() + (mu.ready() ? 0 : 1); wm = Math.max(wm, n); if (!wx && ++wd > 3) { wx = el(ui, 'ftX fwait', '<div class="hd gd">' + (kd === 'top' ? '前 10 名頒獎典禮' : '進步之星') + '</div><i class="fbr"><s></s></i><p>準備中…</p>'); } if (wx) wx.querySelector('s').style.width = ((1 - n / wm) * 100).toFixed(0) + '%'; }, 120);
      btn(res ? [next] : [['⏩ 直接看結果', function () { show(kd, 1); }]]);
    }
    me.top = function (r) { show('top', r ? 1 : 0); }; me.pro = function (r) { show('pro', r ? 1 : 0); };
    me.out = function () { mu.stop(1.5); W.hush(); me.sub = 'out'; if (o.done) o.done(); };
    me.kill = function () { window.removeEventListener('keydown', me.key); window.removeEventListener('resize', me.rs); mu.stop(.3); clear(); st.kill(); };
    /* 換方向、改大小：清單、一句、重點 ➜ 重排；典禮自己有 resize */
    me.rs = function () { clearTimeout(me.rt); me.rt = setTimeout(function () { if (st.dead) return; if (me.resize) me.resize(); else if (me.step === 2) { if (me.sub === 'list') me.wrong(); else if (me.sub === 'keys') me.keys(); else me.one(me.i); } else if (me.step === 1) me.avg(); }, 120); }; window.addEventListener('resize', me.rs);
    me.go = function (s, r) { if (s === 2) me.wrong(); else if (s === 3) me.top(r); else if (s === 4) me.pro(r); else me.avg(); }; me.go(o.step || 1, o.result);
  };
  W.finCcol = ccol;
})();
