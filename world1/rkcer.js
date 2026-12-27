/* world1/rkcer.js — 升階典禮（老師 2026-12-27 訊息 89）：到了那個 ⚡ 就自動演，六個完全不同，愈高階愈隆重
   老師原話：「以最用心、最隆重、最莊重、最慎重、最震撼、最尊榮的方式，自動為學生進行升階典禮」「光度和亮度必須最輕微且最柔和。嚴禁：頻繁閃爍。嚴禁：刺眼強光。」「唯有戰神能夠被加冕戰神專屬的皇冠」
   ・六個地方 ＝ 老師的畫（world1/sky/sk_<代號>_0 1 2.webp，前後三層）：2 月光神殿、3 巨龍火山、4 星空、5 雲端王國、6 風暴鐘城、7 太空競技場
   ・順序：看風景 ➜ 轉身跪下敬禮 ➜ 送武器 ➜ 戰袍一片一片飛過來穿上 ➜ 翅膀 ➜ 盾牌 ➜ 皇冠（只有戰神）➜ 專屬技能 ➜ 新的勳章、名字、真的努力數字、下一階還差多少
   ・每一樣都有大字英文＋正下方中文＋英文語音（wa/rc_*.mp3）
   🔒 光：沒有白閃、沒有忽亮忽暗；全部的光都慢慢變（量測 listen/2026-12-27_RANK/_tools/light.js：一秒亮度變多少、閃幾次）
   🔒 演的時候遊戲停住，時間不倒數；一次最多演一個（升好幾階 ➜ 只演最高的）
   RK.cer(D, 第幾階, {done}) ➜ 開始了回 1；回 0 ＝ 現在不能演（rank.js 會改用寫字的升階）
   放在 rank.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, el = W.el, S = W.sh, B = W.B, RK = W.RK, RG = W.RG, L = RK.L, N = RK.N, R = Math.PI / 180, PI = Math.PI, sin = Math.sin, cos = Math.cos, LY = 5;
  if (!RG) return;
  function io(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function so(x) { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); }
  function eo(x) { return 1 - Math.pow(1 - clamp(x, 0, 1), 3); }
  function hot(c, k) { return lin(c).multiplyScalar(k); }
  function pick(A) { return A[Math.floor(Math.random() * A.length)]; }

  /* ===== 大字的中文 ===== */
  if (W.TTD) { W.TTD['RANK UP!'] = ['位階', '上升']; RG.forEach(function (q) { if (q.we) W.TTD[q.we] = q.wz; if (q.re) W.TTD[q.re] = q.rz; if (q.fe) W.TTD[q.fe] = q.fz; if (q.cr) W.TTD[q.cr] = q.cz; }); W.TTD['EAGLE SHIELD'] = ['神鷹', '盾']; }

  /* ===== 六個地方 =====
     m ＝ 畫的主角在哪裡 [x, y]（0～1，左上角算起）、o ＝ 正面的鏡頭看哪裡；li ＝ [主光色, 強, 天光, 地光, 強, 邊光色]；f ＝ 地板石頭的顏色；r ＝ 石台多大；ho ＝ 背後的大光環是哪一個；dr ＝ 空中飄的東西 [顏色…, 種類, 一秒幾個, 往下多快] */
  var PL = {
    1: { n: 'moon', m: [.645, .27], o: [.36, .45], li: ['#dfe8ff', 2.5, '#7c92cc', '#1a2140', 1.05, '#ffb46a'], f: '#1b2438', r: 3.3, ho: 1, dr: [['#ff8a7a', '#ffb0a0', '#dfe9ff'], 5, 9, -.55] },
    2: { n: 'volc', m: [.685, .38], o: [.30, .42], li: ['#ffd9b8', 2.6, '#c46a50', '#4c160a', 1.05, '#ff9a4a'], f: '#2a1512', r: 3.5, ho: 5, dr: [['#ff8a3c', '#ffc46a', '#ff5a2a'], 0, 16, .75] },
    3: { n: 'stage4', m: [.635, .38], o: [.28, .42], li: ['#e6ecff', 2.5, '#8c9cf0', '#1c2060', 1.05, '#8fe8ff'], f: '#161c40', r: 3.7, ho: 3, dr: [['#bcd6ff', '#ffffff', '#b8a8ff'], 3, 16, -.10] },
    4: { n: 'cloud', br: .73, m: [.655, .40], o: [.42, .47], li: ['#fff0d8', 2.6, '#ffdccb', '#c79aa6', 1.05, '#fff0c0'], f: '#8a6a58', r: 3.9, ho: 6, dr: [['#ffe6a8', '#ffffff', '#ffd0d8'], 5, 10, -.40] },
    5: { n: 'stage5', br: .92, m: [.455, .42], o: [.72, .42], li: ['#e8f0ff', 2.4, '#90a4c8', '#24304c', 1.0, '#9fd8ff'], f: '#20293a', r: 4.1, ho: 4, dr: [['#9fd8ff', '#ffffff', '#ffe6a8'], 0, 13, .35] },
    6: { n: 'colo', m: [.50, .40], o: [.50, .42], li: ['#fff6e6', 2.8, '#9fb4f0', '#3c3a5c', 1.08, '#ffd97a'], f: '#33324e', r: 4.6, ho: 7, dr: [['#ffe6a0', '#ffffff', '#9fd4ff'], 3, 18, -.16] }
  };
  /* 畫只讀一次；快要升階的時候先讀（RK.cerPre）*/
  var TX = {};
  function tex(n) { var t = TX[n]; if (t) return t; t = TX[n] = new T.Texture(); t.colorSpace = T.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = T.LinearFilter; t.wrapS = T.MirroredRepeatWrapping; t.wrapT = T.ClampToEdgeWrapping; if (/[12]$/.test(n)) t.premultiplyAlpha = true; var im = new Image(); im.onload = function () { if (!im.w1p) { t.image = im; t.needsUpdate = true; t.ok = 1; } }; im.onerror = function () { E3.fail = (E3.fail || 0) + 1; t.ok = 1; }; im.src = W.root + 'world1/sky/sk_' + n + '.webp'; return t; }
  RK.cerPre = function (i, m) { var q = PL[i]; if (!q || RK.cerPre[i]) return; RK.cerPre[i] = 1; [0, 1, 2].forEach(function (k) { tex(q.n + '_' + k); }); if (W.rgPre) W.rgPre(i, m); if (W.moAdd) W.moAdd('../ft/mf.bin', function () { }); };

  /* ===== 背景：老師的畫三層。b ＝ {x, y 看畫的哪裡, z 放大}；遠的動得少、近的動得多 ===== */
  function Sky(e, q) {
    var me = this, u = { tA: { value: tex(q.n + '_0') }, tB: { value: tex(q.n + '_1') }, tC: { value: tex(q.n + '_2') }, a: { value: new T.Vector4() }, b: { value: new T.Vector4() }, c: { value: new T.Vector4() }, uA: { value: 0 }, uBl: { value: 0 }, uG: { value: new T.Vector4(.5, .5, 1.4, 0) }, uGc: { value: lin('#ffffff') } };
    me.u = u; me.b = { x: q.m[0], y: q.m[1], z: 1.1, x0: q.m[0], y0: q.m[1], bl: 0, k: 0 };
    me.gl = 'uniform sampler2D tA,tB,tC;uniform vec4 a,b,c;uniform float uBl;vec4 lay(sampler2D t,vec4 s,vec2 v,float r){vec2 p=(v-.5)*s.xy+s.zw;if(r<.0004)return texture2D(t,p);vec4 o=texture2D(t,p)*.24;for(int i=0;i<8;i++){float h=float(i)*.7854;o+=texture2D(t,p+vec2(cos(h),sin(h)*2.3)*r*(mod(float(i),2.)>.5?1.:.55))*.095;}return o;}vec3 sky(vec2 v,float r){vec3 k=lay(tA,a,v,r).rgb;vec4 q=lay(tB,b,v,r);k=k*(1.-q.a)+q.rgb;q=lay(tC,c,v,r*1.25);return k*(1.-q.a)+q.rgb;}';
    var m = me.m = new T.ShaderMaterial({ depthTest: false, depthWrite: false, fog: false, toneMapped: false, uniforms: u, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99998,1.);}', fragmentShader: 'precision highp float;varying vec2 v;uniform float uA;uniform vec4 uG;uniform vec3 uGc;' + W.inv({ ex: 1, sat: 1.04, con: 1.03 }) + me.gl + 'void main(){vec3 k=sky(v,uBl);vec2 q=(v-uG.xy)*vec2(uG.z,1.);k+=uGc*exp(-dot(q,q)*7.)*uG.w*(1.-k*.7);k*=1.-.42*smoothstep(.42,1.05,length((v-.5)*vec2(1.,.86)));gl_FragColor=vec4(w1I(clamp(k*uA,0.,1.)),1.);}' }); m.userData.nb = 1;
    me.o = new T.Mesh(new T.PlaneGeometry(2, 2), m); me.o.frustumCulled = false; me.o.renderOrder = -200; e.S.add(me.o);
    me.up = function () {
      var z = me.b, as = e.W / e.H, ia = 2048 / 878, D = [[u.a, .55], [u.b, .82], [u.c, 1.18]]; D.forEach(function (d) { var zm = 1 + (z.z - 1) * d[1], sx = Math.min(1, as / ia) / zm, sy = Math.min(1, ia / as) / zm, x = z.x0 + (z.x - z.x0) * d[1], y = 1 - (z.y0 + (z.y - z.y0) * d[1]); d[0].value.set(sx, sy, clamp(x, sx / 2, 1 - sx / 2), clamp(y, sy / 2, 1 - sy / 2)); }); u.uBl.value = e.q > 1 ? z.bl : 0; u.uG.value.z = as;
    };
    me.kill = function () { e.S.remove(me.o); m.dispose(); };
  }

  /* ===== 石台：會反光的深色石頭，鑲金線；主角的倒影 ＝ 把鏡頭上下顛倒再拍一次（只拍主角，一半大小）===== */
  function Floor(e, q, sky) {
    var me = this, r = q.r, G = me.G = new T.Group(), rt = null, vc = new T.PerspectiveCamera(), M = new T.Matrix4(), on = e.q > 1, f0 = lin(q.f), kc = hot(q.li[0], .55 + q.li[1] * .16), old = new T.Color(), ck = new T.Color();
    vc.layers.set(LY); var u = { uR: { value: null }, uM: { value: M }, uRd: r, uF: f0, uK: kc, uGd: hot('#ffcf6a', 1), uL: { value: W.kd }, uHz: { value: .5 }, uOn: on ? 1 : 0, uAl: { value: 0 }, uFt: { value: new T.Vector3(0, 0, 1) }, uC: { value: lin(L[1].c) }, uP: { value: 0 }, uRs: { value: new T.Vector2(1, 1) } }, k; for (k in sky.u) u[k] = sky.u[k];
    var m = me.m = W.shm({ tr: 1, dw: true, u: u, vd: 'uniform mat4 uM;varying vec4 vR;', v: 'wp=modelMatrix*vec4(p,1.);vR=uM*wp;', fd: 'uniform sampler2D uR;uniform float uRd,uHz,uOn,uAl,uP,uA;uniform vec3 uF,uK,uGd,uL,uFt,uC;uniform vec2 uRs;varying vec4 vR;' + W.inv({ ex: 1, sat: 1.04, con: 1.03 }) + sky.gl + 'float ln(vec2 p,vec2 A,vec2 C,float w,float t){vec2 d=C-A;float s=abs((p.x-A.x)*d.y-(p.y-A.y)*d.x)/length(d);return smoothstep(t+w,t,s);}',
      f: 'vec2 q=vWp.xz/uRd;float d=length(q),an=atan(q.x,q.y),w=max(fwidth(d)*1.3,.0012);if(d>1.)discard;float n=texture2D(uN,vWp.xz*.11).r,n2=texture2D(uN,vWp.xz*.43+.3).g,ve=pow(1.-abs(n*2.-1.+(n2-.5)*.7),12.);vec3 st=uF*(.42+.75*n2)+(uF*1.6+.05)*ve*.55;' +
        'float g=smoothstep(.022+w,.022,abs(d-.972))+smoothstep(.0035+w,.0035,abs(d-.905))+smoothstep(.0035+w,.0035,abs(d-.62))+smoothstep(.003+w,.003,abs(d-.30));float t=abs(fract(an/6.28318*36.)-.5);g+=smoothstep(.12,.08,t)*step(.914,d)*step(d,.945);' +
        'float a8=abs(mod(an+3.14159/8.,6.28318/8.)-3.14159/8.),a16=abs(mod(an,6.28318/16.)-3.14159/16.);vec2 p8=d*vec2(cos(a8),sin(a8)),pg=d*vec2(cos(a16),sin(a16));g+=ln(p8,vec2(.62,0.),.30*vec2(.92388,.38268),w,.0035)*step(.30,d)*step(d,.62);g+=ln(pg,vec2(.905,0.),.66*vec2(.98079,.19509),w,.0028)*step(.655,d)*step(d,.905);g+=ln(p8,vec2(.30,0.),.12*vec2(.92388,.38268),w,.003)*step(.12,d)*step(d,.30);g=clamp(g,0.,1.);' +
        'vec3 v=normalize(cameraPosition-vWp);float fr=mix(.40,.95,pow(1.-clamp(v.y,0.,1.),3.));vec2 sc=gl_FragCoord.xy/uRs,wb=(vec2(n2,n)-.5)*.012;vec3 bg=w1I(clamp(sky(vec2(sc.x,clamp(2.*uHz-sc.y,0.,1.))+wb,.006)*uA,0.,1.));vec4 rf=vec4(0.);if(uOn>.5)rf=texture2D(uR,vR.xy/vR.w+wb*.55);vec3 re=rf.rgb+bg*(1.-rf.a);' +
        'vec3 hv=normalize(v+uL);float sp=pow(max(hv.y,0.),60.)*.35;vec3 c=st*uK*.72*(1.-fr*.45)+re*fr*.80;c=mix(c,uGd*uGd*uK*.42+uGd*(sp*2.2)+re*uGd*.75,g*.90);float fd=length((vWp.xz-uFt.xy)*vec2(1.,1.25));c*=1.-.50*exp(-fd*fd*5.)*uFt.z;c+=uC*(exp(-fd*fd*.9)*.10+g*exp(-pow((d-uP*1.1)*7.,2.))*.42*step(.001,uP)*(1.-uP));c+=sp*uK*.4*(1.-g);gl_FragColor=vec4(c,smoothstep(1.,1.-w*2.,d)*uAl);' }); m.extensions.derivatives = true;
    var o = me.o = new T.Mesh(new T.CircleGeometry(r, 72).rotateX(-PI / 2), m); o.frustumCulled = false; o.renderOrder = -50; G.add(o);
    /* 邊邊的金色矮牆＋會發亮的小水晶（慢慢上下飄，光柔柔的，不閃）*/
    var pr = [[0, -.55], [.01, 0], [.015, .035], [.035, .055], [.075, .055], [.095, .035], [.10, -.03], [.20, -.06], [.21, -.12], [.30, -.16], [.30, -.55]].map(function (z) { return new T.Vector2(r + z[0], z[1]); }), lg = new T.LatheGeometry(pr, 96), mg = me.mg = W.shm({ side: T.DoubleSide, u: { uL: { value: W.kd }, uK: kc, uA2: hot(q.li[2], .30), uGd: { value: new T.Color(1.0, .74, .36) } }, vd: 'varying vec3 vN;', v: 'wp=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);', fd: 'uniform vec3 uL,uK,uA2,uGd;varying vec3 vN;', f: 'vec3 n=normalize(vN),v=normalize(cameraPosition-vWp);if(dot(n,v)<0.)n=-n;float a=atan(vWp.x,vWp.z),t=smoothstep(.0,.05,abs(fract(a/6.28318*24.)-.5)-.035);vec3 w=reflect(-v,n);float e=smoothstep(-.35,.75,w.y+.12*sin(a*24.));vec3 k=mix(uA2*.28,uA2*2.9+uK*.10,e);k+=uK*(pow(max(dot(w,uL),0.),14.)*1.5+max(dot(n,uL),0.)*.20);k+=uA2*1.2*pow(1.-max(dot(n,v),0.),4.);vec3 c=uGd*k;c*=.35+.65*t;c*=smoothstep(-.60,.0,vWp.y);gl_FragColor=vec4(c,1.);' }), wl = new T.Mesh(lg, mg); wl.frustumCulled = false; wl.renderOrder = -49; G.add(wl);
    var nc = 14 + 2 * q.i, P = [], C = [], I = [], X = [], oc = new T.OctahedronGeometry(1, 0), op = oc.attributes.position, j, i, s0; for (j = 0; j < nc; j++) { var an = (j + .5) / nc * TAU, big = j % 2 ? .7 : 1; s0 = P.length / 3; for (i = 0; i < op.count; i++) { P.push(op.getX(i) * .055 * big, op.getY(i) * .15 * big, op.getZ(i) * .055 * big); C.push(sin(an) * (r + .09), .42 + .06 * q.i * (j % 2 ? 0 : 1), cos(an) * (r + .09), j * 1.7); X.push(op.getY(i)); I.push(s0 + i); } }
    var cg = new T.BufferGeometry(); cg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); cg.setAttribute('aC', new T.Float32BufferAttribute(C, 4)); cg.setAttribute('aY', new T.Float32BufferAttribute(X, 1)); cg.setIndex(I); var mc = me.mc = W.shm({ u: { uC: u.uC, uAl: u.uAl }, vd: 'uniform float uAl;attribute vec4 aC;attribute float aY;varying float vY;varying vec3 vL;', v: 'float h=uTm*.5+aC.w;vec3 k=vec3(p.x*cos(h)-p.z*sin(h),p.y,p.x*sin(h)+p.z*cos(h));vY=aY;vL=k;float nr=smoothstep(3.4,5.2,distance(cameraPosition,aC.xyz));wp=modelMatrix*vec4(k*uAl*nr+aC.xyz+vec3(0.,sin(uTm*.8+aC.w)*.035,0.),1.);', fd: 'uniform vec3 uC;uniform float uAl;varying float vY;varying vec3 vL;', f: 'vec3 n=normalize(cross(dFdx(vWp),dFdy(vWp)));float d=.5+.5*n.y,f=.5+.5*n.x;vec3 v=normalize(cameraPosition-vWp);float fr=pow(1.-abs(dot(n,v)),2.);vec3 c=uC*(.22+.85*d*f)+vec3(.9,.95,1.)*fr*.55+uC*.55*smoothstep(.75,.0,abs(vY));gl_FragColor=vec4(c,1.);' }); mc.extensions.derivatives = true; var cr = new T.Mesh(cg, mc); cr.frustumCulled = false; G.add(cr);
    var gp = [], go = [], gi = []; for (j = 0; j < nc; j++) { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (z) { gp.push(C[j * op.count * 4], C[j * op.count * 4 + 1], C[j * op.count * 4 + 2]); go.push(z[0] * .5 + .5, z[1] * .5 + .5); }); gi.push(j * 4, j * 4 + 1, j * 4 + 2, j * 4 + 1, j * 4 + 3, j * 4 + 2); } var gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(gp, 3)); gg.setAttribute('uv', new T.Float32BufferAttribute(go, 2)); gg.setIndex(gi);
    var gm = W.pm(W.shm({ add: 1, tr: 1, u: { uC: u.uC, uAl: u.uAl }, v: 'wp=modelMatrix*vec4(p,1.);', v2: 'mv.xy+=(uv-.5)*.86;', fd: 'uniform vec3 uC;uniform float uAl;', f: 'float r=length(vUv-.5)*2.,a=pow(max(0.,1.-r),2.2)*.34*uAl*smoothstep(3.4,5.4,vD);gl_FragColor=vec4(uC*a,a*.3);' })); gm.depthWrite = false; var gl = new T.Mesh(gg, gm); gl.frustumCulled = false; gl.renderOrder = 2; G.add(gl);
    /* 從天上照下來的一道柔光 */
    var sg = new T.CylinderGeometry(1.0, 1.75, 8, 40, 1, true).translate(0, 4, 0), sm = me.sm = W.pm(W.shm({ add: 1, tr: 1, side: T.BackSide, u: { uC: { value: hot(q.li[0], 1) }, uA: { value: 0 } }, vd: 'varying float vF;', v: 'wp=modelMatrix*vec4(p,1.);vec3 nn=normalize(vec3(p.x,0.,p.z));vF=abs(dot(nn,normalize(cameraPosition-wp.xyz)));', fd: 'uniform vec3 uC;uniform float uA;varying float vF;', f: 'float n=texture2D(uN,vec2(vUv.x*3.,vUv.y*.25+uTm*.02)).r,a=pow(vF,3.4)*1.25*smoothstep(0.,.16,vUv.y)*smoothstep(1.,.35,vUv.y)*(.55+.6*n)*uA;gl_FragColor=vec4(uC*a,a*.35);' })); sm.depthWrite = false; var so2 = new T.Mesh(sg, sm); so2.frustumCulled = false; so2.renderOrder = 1; G.add(so2); e.S.add(G);

    /* 倒影 */
    if (on) o.onBeforeRender = function (rd, sc, cam) {
      if (me.busy || cam === vc) return; m.uniforms.uOn.value = e.q > 1 ? 1 : 0; if (e.q < 2) return;   /* 電腦太慢 ➜ 不畫倒影 */ me.busy = 1; var w = Math.max(64, Math.round(e.pw * .5)), h = Math.max(64, Math.round(e.ph * .5)); if (!rt || rt.width !== w || rt.height !== h) { if (rt) rt.dispose(); rt = me.rt = new T.WebGLRenderTarget(w, h, { type: e.rt.texture.type, depthBuffer: true, stencilBuffer: true, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false }); u.uR.value = rt.texture; m.uniforms.uR.value = rt.texture; }
      var p = V().setFromMatrixPosition(cam.matrixWorld), z = V(0, 0, -1).transformDirection(cam.matrixWorld), y = V(0, 1, 0).transformDirection(cam.matrixWorld); vc.position.set(p.x, -p.y, p.z); vc.up.set(-y.x, y.y, -y.z); vc.lookAt(p.x + z.x, -(p.y + z.y), p.z + z.z); vc.updateMatrix(); vc.updateMatrixWorld(true); vc.projectionMatrix.copy(cam.projectionMatrix); vc.projectionMatrix.elements[9] *= -1;   /* 畫面往上移過 ➜ 倒影要反過來移 */ vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert(); vc.matrixWorldInverse.copy(vc.matrixWorld).invert();
      M.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
      var bk = sc.background, au = rd.shadowMap.autoUpdate, ca = rd.getClearAlpha(), tg = rd.getRenderTarget(), ac = rd.autoClear; rd.getClearColor(old); sc.background = null; rd.shadowMap.autoUpdate = false; rd.autoClear = false; rd.setClearColor(ck.setRGB(0, 0, 0), 0); rd.setRenderTarget(rt); rd.state.buffers.depth.setMask(true); rd.clear(true, true, true); rd.render(sc, vc); sc.background = bk; rd.shadowMap.autoUpdate = au; rd.autoClear = ac; rd.setClearColor(old, ca); rd.setRenderTarget(tg); me.busy = 0;
    };
    /* 直放的平板鏡頭比較遠 ➜ 石台放大，前面才不會看到石台的邊 */
    me.up = function (cam) { var kz = e.W < e.H ? q.kz || 2.1 : 1; if (me.kz !== kz) { me.kz = kz; G.scale.set(kz, 1, kz); so2.scale.set(1 / kz, 1, 1 / kz); m.uniforms.uRd.value = r * kz; } u.uRs.value.set(e.pw, e.ph); var l = V(0, 0, -1).transformDirection(cam.matrixWorld), v = V(cam.position.x + l.x * 1000, cam.position.y, cam.position.z + l.z * 1000).project(cam); u.uHz.value = v.y * .5 + .5; };
    me.u = u; me.kill = function () { e.S.remove(G); [o, wl, cr, so2, gl].forEach(function (x) { x.geometry.dispose(); x.material.dispose(); }); if (rt) rt.dispose(); };
  }

  /* ===== 一條一條慢慢長出來的光線（星座連成劍、雷電）===== s ＝ [[x0,y0,x1,y1,從幾秒,到幾秒,多粗]…]、n ＝ [[x,y,第幾秒,多大]…] 亮點 */
  function Lines(e, s, n, c) {
    var me = this, P = [], A = [], Q = [], I = [], k; s.forEach(function (q) { var dx = q[2] - q[0], dy = q[3] - q[1], l = Math.sqrt(dx * dx + dy * dy) || 1, w = q[6] || .05, nx = -dy / l * w, ny = dx / l * w; k = P.length / 3; P.push(q[0] - nx, q[1] - ny, 0, q[0] + nx, q[1] + ny, 0, q[2] - nx, q[3] - ny, 0, q[2] + nx, q[3] + ny, 0); A.push(0, 0, 0, 1, 1, 0, 1, 1); for (var i = 0; i < 4; i++) Q.push(q[4], q[5], 0); I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); });
    n.forEach(function (q) { k = P.length / 3; var w = q[3]; P.push(q[0] - w, q[1] - w, .01, q[0] + w, q[1] - w, .01, q[0] - w, q[1] + w, .01, q[0] + w, q[1] + w, .01); A.push(0, 0, 1, 0, 0, 1, 1, 1); for (var i = 0; i < 4; i++) Q.push(q[2], q[2] + .35, 1); I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); });
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(A, 2)); g.setAttribute('aQ', new T.Float32BufferAttribute(Q, 3)); g.setIndex(I); me.k = { value: 0 }; me.a = { value: 1 };
    var m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { uK: me.k, uA: me.a, uC: lin(c) }, vd: 'attribute vec3 aQ;varying vec3 vQ;', v: 'vQ=aQ;wp=modelMatrix*vec4(p,1.);', fd: 'uniform float uK,uA;uniform vec3 uC;varying vec3 vQ;', f: 'float a;if(vQ.z>.5){vec2 q=(vUv-.5)*2.;float r=length(q),s=max(0.,1.-abs(q.x*q.y)*26.)*max(0.,1.-r);a=(exp(-r*r*9.)*.9+s*s*.5)*smoothstep(vQ.x,vQ.y,uK);}else{float t=mix(vQ.x,vQ.y,vUv.x),y=abs(vUv.y-.5)*2.;a=(pow(1.-y,3.)*.8+pow(1.-y,1.2)*.16)*smoothstep(0.,.10,uK-t)*(1.+.7*exp(-pow((uK-t)*6.,2.)));}gl_FragColor=vec4(mix(uC,vec3(1.),clamp(a*.55,0.,.6))*a*uA,a*uA*.5);' })); m.depthWrite = false; me.m = m; me.o = new T.Mesh(g, m); me.o.frustumCulled = false; me.o.renderOrder = 1; e.S.add(me.o); me.kill = function () { e.S.remove(me.o); g.dispose(); m.dispose(); };
  }

  /* ===== 姿勢 ===== 每根骨頭 [x, y, z] 度（'YXZ'）；T ＝ 腰往下多少公尺 */
  var KN = { T: [0, -.435, 0], ulL: [-92, 8, 3], llL: [92, 0, 0], ulR: [4, -5, -3], llR: [88, 0, 0], ftR: [34, 0, 0], toR: [-52, 0, 0], spine: [7, 0, 0], chest: [6, 0, 0], uchest: [4, 0, 0], neck: [14, 0, 0], head: [16, 0, 0], uaL: [-30, 0, -72], laL: [0, -58, 0], haL: [0, 0, 12], uaR: [-18, 12, 70], laR: [0, 124, -6], haR: [0, 18, 0] };
  function mix(a, b) { return Object.assign({}, a, b); }
  var PO = {
    kn: KN,
    ku: mix(KN, { spine: [-2, 0, 0], chest: [-2, 0, 0], uchest: [-3, 0, 0], neck: [-8, 0, 0], head: [-14, 0, 0] }),
    kr: mix(KN, { spine: [-3, 0, 0], chest: [-3, 0, 0], uchest: [-4, 0, 0], neck: [-10, 0, 0], head: [-14, 0, 0], uaL: [-72, 0, -52], laL: [0, -34, 0], haL: [60, 0, 0], uaR: [-72, 0, 52], laR: [0, 34, 0], haR: [60, 0, 0] }),
    /* 打開雙手，等戰袍飛過來 */
    op: { T: [0, -.012, 0], ulL: [-2, 8, 7], llL: [3, 0, 0], ulR: [3, -10, -7], llR: [3, 0, 0], spine: [-2, 0, 0], chest: [-3, 0, 0], uchest: [-4, 0, 0], neck: [-3, 0, 0], head: [-6, 0, 0], uaL: [6, 0, -46], laL: [0, -16, 0], haL: [0, 0, -6], uaR: [6, 0, 46], laR: [0, 16, 0], haR: [0, 0, 6] },
    /* 浮在空中 */
    fl: { T: [0, 0, 0], ulL: [-16, 4, 5], llL: [34, 0, 0], ftL: [30, 0, 0], ulR: [6, -4, -4], llR: [16, 0, 0], ftR: [36, 0, 0], spine: [-3, 0, 0], chest: [-5, 0, 0], uchest: [-5, 0, 0], head: [-3, 0, 0], uaL: [8, 0, -40], laL: [0, -22, 0], uaR: [8, 0, 40], laR: [0, 22, 0] }
  };
  /* 主角的姿勢一個接一個：go(姿勢 或 {clip,f0,f1,d}, 幾秒換過去) */
  function Pose(h) {
    var me = this, BN = W.moBones(), nb = BN.length, Q0 = [], Q1 = [], QN = [], T0 = V(), T1 = V(), TN = V(), i, E = new T.Euler(), q = new T.Quaternion(), cur = null, t = 9, d = 1, ct = 0, has = 0; for (i = 0; i < nb; i++) { Q0.push(new T.Quaternion()); Q1.push(new T.Quaternion()); QN.push(new T.Quaternion()); }
    me.br = 1;
    me.go = function (p, sec) { for (i = 0; i < nb; i++) Q0[i].copy(QN[i]); T0.copy(TN); cur = p; t = 0; d = has ? Math.max(.001, sec) : .001; ct = 0; has = 1; };
    me.pose = function (r, w) {
      var k, f, dt = me.dt || 0; if (!cur) return; t += dt; ct += dt; k = so(t / d);
      if (cur.clip && W.moClip(cur.clip)) { f = cur.f1 === undefined ? cur.f0 : lerp(cur.f0, cur.f1, cur.e ? cur.e(ct / cur.d) : io(ct / cur.d)); r.clip(cur.clip, cur.lp ? cur.f0 + ct * 30 : f, 1); for (i = 0; i < nb; i++) { Q1[i].set(r.q[i].x, r.q[i].y, r.q[i].z, r.q[i].w).normalize(); r.q[i].x = r.q[i].y = r.q[i].z = r.q[i].w = 0; } T1.copy(r.T); r.T.set(0, 0, 0); if (cur.o) ov(cur.o); }
      else { for (i = 0; i < nb; i++) { f = cur[BN[i]]; if (f) f.isQuaternion ? Q1[i].copy(f) : Q1[i].setFromEuler(E.set(f[0] * R, f[1] * R, f[2] * R, 'YXZ')); else Q1[i].set(0, 0, 0, 1); } f = cur.T || [0, 0, 0]; T1.set(f[0], f[1], f[2]); }
      for (i = 0; i < nb; i++) { QN[i].copy(Q0[i]).slerp(Q1[i], k); r.q[i].x += QN[i].x * w; r.q[i].y += QN[i].y * w; r.q[i].z += QN[i].z * w; r.q[i].w += QN[i].w * w; } TN.copy(T0).lerp(T1, k); r.T.addScaledVector(TN, w);
    };
    function ov(o) { for (i = 0; i < nb; i++) { var z = o[BN[i]]; if (z) z.isQuaternion ? Q1[i].copy(z) : Q1[i].setFromEuler(E.set(z[0] * R, z[1] * R, z[2] * R, 'YXZ')); } }
  }
  /* 手放到哪裡 ➜ 上手臂和前臂怎麼轉：s 1 左手、-1 右手；p 手腕的位置（公尺，站直、面向 +z）；e 手肘往哪邊；tw 前臂轉幾度 */
  function ik(s, p, e, tw) {
    var a = .257, b = .250, d = V(p[0] - s * .169, p[1] - 1.436, p[2] + .041), c = Math.min(d.length(), a + b - .003), u = d.normalize(), k = (a * a + c * c - b * b) / (2 * a * c), g = Math.sqrt(Math.max(0, 1 - k * k)), n = V(e[0], e[1], e[2]), D, F, X, Y, Z; n.addScaledVector(u, -n.dot(u)).normalize(); D = u.clone().multiplyScalar(k).addScaledVector(n, g); F = u.clone().multiplyScalar(c).addScaledVector(D, -a).normalize(); Z = F.clone().addScaledVector(D, -F.dot(D)).normalize(); X = D.clone().multiplyScalar(s); Y = Z.clone().cross(X);
    return [new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, Z)), new T.Quaternion().setFromAxisAngle(V(0, 1, 0), -s * Math.acos(clamp(F.dot(D), -1, 1))).multiply(new T.Quaternion().setFromAxisAngle(V(1, 0, 0), (tw || 0) * R))];
  }
  /* 站姿＋兩隻手放哪裡 */
  var LG = { T: [0, -.012, 0], ulL: [-2, 8, 7], llL: [3, 0, 0], ulR: [3, -10, -7], llR: [3, 0, 0], spine: [-1, 0, 0], chest: [-2, 0, 0], uchest: [-3, 0, 0], neck: [0, 0, 0], head: [-3, 0, 0] };
  function hands(o, l, r) { var q = Object.assign({}, o), z; if (l) { z = ik(1, l[0], l[1], l[2]); q.uaL = z[0]; q.laL = z[1]; } if (r) { z = ik(-1, r[0], r[1], r[2]); q.uaR = z[0]; q.laR = z[1]; } return q; }
  /* 每一階最後的樣子都不一樣（光的大小、鏡頭以外，站的姿勢也不同）*/
  var HIP = [[.265, 1.00, .03], [1, .05, -.55], -40], END = {
    1: { T: [0, -.24, 0], ulL: [-52, 22, 6], llL: [66, 0, 0], ulR: [20, -26, -12], llR: [26, 0, 0], ftR: [-14, 0, 0], spine: [4, -10, 0], chest: [2, -6, 0], head: [-4, 10, 0], uaR: [-10, 0, -20], laR: [0, 10, 0], uaL: [-10, 0, 20], laL: [0, -10, 0] },   /* 弓箭步，雙刀舉成 V */
    2: hands(LG, HIP, [[-.47, 1.25, .12], [-.6, -.9, -.3], -50]),   /* 長槍立在身邊，左手叉腰 */
    4: hands(Object.assign({}, LG, { uaR: [0, 0, -62], laR: [0, 10, -14] }), [[.22, 1.22, .34], [1, -.7, -.1], -30], null),   /* 舉盾、劍高高橫在頭上 */
    5: hands(LG, HIP, [[-.45, 1.32, .22], [-.7, -1, -.2], -60]),   /* 雷霆鎚立在身邊 */
    6: hands(Object.assign({}, LG, { head: [-1, 0, 0] }), [[.055, 1.13, .285], [1, -.25, .05], -70], [[-.045, 1.10, .27], [-1, -.25, .05], -70])   /* 神劍插在地上，雙手放在劍柄 */
  };


  /* ===== 武器、盾牌朝哪裡（典禮、位階頁一起用）===== wq：這個東西的 +y 朝 u、+z 朝 f ➜ 它自己要轉幾度 */
  var a1 = new T.Quaternion(), a2 = new T.Quaternion(), a3 = V(), a4 = V(), ax = V(), ay = V(), az = V(), aM = new T.Matrix4(), YV = V(0, 1, 0);
  function wq(o, u, f) { o.parent.updateWorldMatrix(true, false); o.parent.matrixWorld.decompose(a3, a2, a4); ay.set(u[0], u[1], u[2]).normalize(); az.set(f[0], f[1], f[2]); az.addScaledVector(ay, -az.dot(ay)).normalize(); ax.crossVectors(ay, az); a1.setFromRotationMatrix(aM.makeBasis(ax, ay, az)); a2.invert(); return a1.premultiply(a2); }
  function aimW(h, gr, AM) { if (!AM || !h.swd) return; var m0 = h.swd, ry = ((W.WP[gr.wk] || {}).ry || 0) * R; if ((m0.wk || null) !== (gr.wk || null) || !h.swF) return; [m0, m0.m2].forEach(function (o, j) { var z = AM.l[j]; if (!o || !z || !o.parent) return; wq(o, z.u, z.f || [0, 0, 1]); o.quaternion.setFromAxisAngle(YV, ry).slerp(a1, AM.k); o.position.copy(ay).multiplyScalar((z.of || 0) * AM.k).applyQuaternion(a2); }); }
  function aimS(h, SF) { if (!SF) return; var g = h.shG, r = h.rig, c, y; if (!g || g.parent !== r.B.laL) return; if (!SF.g) { SF.g = g; SF.q = g.quaternion.clone(); SF.p = g.position.clone(); } y = h.yaw + SF.a; wq(g, [sin(y) * -.10, 1, cos(y) * -.10], [sin(y), .10, cos(y)]); g.quaternion.copy(a1).multiply(a1.setFromAxisAngle(V(0, 0, 1), (1 - SF.k) * 2.6)); c = V(r.B.haL.position.x * .52, 0, 0); ax.copy(az).multiplyScalar(.10 + (1 - SF.k) * .5); ax.y += (1 - SF.k) * 1.1; ax.x += (1 - SF.k) * 1.15 * cos(h.yaw); g.position.copy(c).add(ax.applyQuaternion(a2)); g.scale.setScalar(Math.max(.01, SF.s)); }
  /* ===== 位階頁：第 k 階（0～6）站好的樣子 ＝ 典禮最後的姿勢；臉、武器都看得到 ===== */
  var ST = {
    0: hands(LG, HIP, [[-.38, .90, .20], [-1, -.3, -.5], 0]),                                                              /* 左手叉腰，劍斜斜朝下 */
    1: END[1], 2: END[2],
    3: hands(PO.fl, null, [[-.43, 1.36, .22], [-.7, -1, -.2], -50]),                                                      /* 浮在空中，劍舉高 */
    4: hands(LG, [[.22, 1.22, .34], [1, -.7, -.1], -30], [[-.42, 1.30, .22], [-.7, -1, -.2], -50]),                       /* 舉盾，太陽劍直直舉高 */
    5: END[5], 6: END[6]
  }, SA = { 0: [{ u: [-.86, -.62, .20] }], 1: [{ u: [-.42, 1, .06] }, { u: [.42, 1, .06] }], 2: [{ u: [-.05, 1, .02], of: -.46 }], 3: [{ u: [-.20, 1, .06] }], 4: [{ u: [-.10, 1, .04] }], 5: [{ u: [-.07, 1, .02], of: -.36 }], 6: [{ u: [0, -1, .04], of: 0 }] };
  RK.Stand = function (h) {
    var me = this, ps = new Pose(h), AM = null, SF = null, n = 0, os = Object.prototype.hasOwnProperty.call(h, 'onSword') ? h.onSword : undefined, fi = h.fi; h.onSword = null; if (!W.moClip('swu')) W.moAdd('../ft/mf.bin', function () { });
    /* 換下一階、關掉以前：武器、盾牌放回原來的方向 */
    var W0 = []; function sb() { if (SF && SF.g) { SF.g.quaternion.copy(SF.q); SF.g.position.copy(SF.p); SF.g.scale.setScalar(1); } SF = null; W0.forEach(function (z) { z[0].quaternion.copy(z[1]); z[0].position.copy(z[2]); }); W0 = []; h.swOn = -1; }
    function kp(o) { if (o && !W0.some(function (z) { return z[0] === o; })) W0.push([o, o.quaternion.clone(), o.position.clone()]); }
    me.go = function (k) { sb(); me.k = k; ps.go(ST[k], n++ ? .5 : .001); h.fi = ps; h.set('ft', 1); h.swF = 1; h.wgF = k > 2 ? 1 : 0; h.fist = 1; h.air = k === 3 ? 1 : 0; me.up1 = k === 3 ? .24 : 0; AM = SA[k] ? { l: SA[k], k: 1 } : null; SF = RG[k].sh ? { a: 0, k: 1, s: 1.04 } : null; };
    me.pre = function (dt) { ps.dt = dt; };                                                                     /* h.up() 以前 */
    me.up = function () { if (!AM && !SF) return; if (h.swd) { kp(h.swd); kp(h.swd.m2); } h.root.updateMatrixWorld(true); aimW(h, RG[me.k], AM); aimS(h, SF); };   /* h.up() 以後 */
    me.out = function () { sb(); h.fi = fi; h.fist = 0; h.air = 0; if (os === undefined) delete h.onSword; else h.onSword = os; };
  };

  /* ===== 夥伴 ===== x z 站在哪裡、ry 面向、s 大小、up 多高 */
  function Pet(D, k, o) {
    var me = this, K = W.PETS[k], G = me.G = new T.Group(), I = new T.Group(); me.k = k; me.o = o; me.t = rnd(0, 9); me.f = 0; me.a = 0; me.run = o.run || 0; me.sc = { k: 0 }; me.A = W.R2.cre({ e: D.e }, k, K.em * (o.em || .9), function (m) { me.m = m; m.traverse(function (x) { x.castShadow = false; if (!(x.material && x.material.defines && x.material.defines.OUTL)) x.layers.enable(LY); else if (o.nol) x.visible = false; }); }); me.A.scale.setScalar(K.s * (o.s || 1)); I.add(me.A); G.add(I); D.e.S.add(G); G.position.set(o.x, (o.y || 0) + (K.up ? .55 : 0), o.z); G.rotation.y = o.ry || 0; G.visible = false; me.I = I;
    me.up = function (dt) { var s = me.sc.k; me.t += dt; me.a += dt * 8; me.f += dt * (K.up ? 6.4 : 4.6); G.visible = s > .01 && !!me.m && !me.hide; if (!G.visible) return; G.scale.setScalar(Math.max(.01, s)); if (k === 'phx') { W.flap(me.m.bn, me.f, .75, me.t); I.rotation.z = o.tilt === undefined ? -.40 : o.tilt; } else { W.gallop(me.m.bn, me.a, me.f, me.run, me.t, 0); if (W.petFold && !me.run) W.petFold(me.m.bn, o.fold === undefined ? .55 : o.fold, me.a, me.t); if (me.bow && me.m.bn.neck1) { me.m.bn.neck1.rotation.z -= .42 * me.bow; me.m.bn.head.rotation.z -= .20 * me.bow; } } };
    me.kill = function () { D.e.S.remove(G); };
  }

  /* ===== 樣子 ===== */
  var CSS = '.w1ui.rcO>*:not(.rcX){visibility:hidden!important}.rcX{position:absolute;left:0;top:0;right:0;bottom:0;z-index:41;color:#fff;font-weight:900;overflow:hidden;touch-action:manipulation}.rcX .rcV{position:absolute;left:0;top:0;right:0;bottom:0;background:#05070f;pointer-events:none}' +
    '.rcX .rcT{position:absolute;left:0;right:0;top:calc(4.2*var(--u));display:flex;justify-content:center;pointer-events:none;opacity:0}.rcX .rcT .tt{animation:none}.rcX .rcT .rkM{margin-right:calc(1.6*var(--u));align-self:center}' +
    '.rcX .rcP{position:absolute;right:calc(3*var(--u));top:50%;width:52%;-webkit-transform:translateY(-50%);transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:calc(1.5*var(--u));opacity:0;visibility:hidden}.rcX .rcP.on{visibility:visible}.rcX .rcP>.rcN{-webkit-filter:drop-shadow(0 0 calc(1*var(--u)) rgba(5,10,36,.9));filter:drop-shadow(0 0 calc(1*var(--u)) rgba(5,10,36,.9))}' +
    '.rcX .rcI{box-sizing:border-box;width:100%;max-width:calc(56*var(--u));padding:calc(1.5*var(--u)) calc(2.4*var(--u));border-radius:calc(2*var(--u));background:linear-gradient(180deg,rgba(18,34,86,.88),rgba(7,13,42,.92));border:calc(.28*var(--u)) solid #d9a94f}.rcX .rcI p{margin:0;display:flex;align-items:baseline;justify-content:center;gap:calc(.7*var(--u));font-size:max(22px,calc(3.1*var(--u)));line-height:1.3;color:#fff;white-space:nowrap}.rcX .rcI p b{color:#ffe13a;font-size:1.36em;line-height:1;font-variant-numeric:tabular-nums}.rcX .rcI p+p{margin-top:calc(.7*var(--u))}.rcX .rcI p.s{color:#cfdcff}' +
    '.rcX .rcG{min-width:calc(34*var(--u));height:calc(8*var(--u));min-height:58px;border-radius:calc(4.4*var(--u));border:calc(.4*var(--u)) solid #7c4a0c;font:inherit;font-weight:900;font-size:max(26px,calc(4.4*var(--u)));line-height:1;color:#2a1703;background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);box-shadow:0 calc(.5*var(--u)) 0 #6d420c;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}' +
    '@media(orientation:portrait){.rcX .rcT{top:calc(7*var(--u))}.rcX .rcP{right:0;left:0;margin:0 auto;width:calc(94*var(--u));top:auto;bottom:calc(5*var(--u));-webkit-transform:none;transform:none}.rcX .rcI{max-width:none}}';
  function css() { if (document.getElementById('w1rccss')) return; RK.css(); var s = document.createElement('style'); s.id = 'w1rccss'; s.textContent = CSS; document.head.appendChild(s); }

  /* ============================================================ 典禮 ============================================================ */
  RK.cer = function (D, i, o) {
    var e = D.e, h = RK.hero(D), u = D.ui, q = PL[i], gr = RG[i]; o = o || {}; if (!q || !gr || !h || !h.rig || !h.dress || !h.robeUp || D._rk || D._menu || D._how || D._pz || D._end || D._cg || (D.b && D.b.nohalo)) return 0;
    css(); q.i = i; W.hush(); if (D.relax) D.relax(); var g1 = !!D.hero, pt0 = u.clientWidth < u.clientHeight, m = RK.male(D), st0 = h.st, w0 = Object.assign({}, h.w), fi0 = h.fi, s0 = RK.snap(e), pos = ['x', 'y', 'z', 'yaw', 'pit', 'roll', 'look', 'fl', 'big', 'sq', 'ckOn', 'swF', 'wgF', 'lx', 'air', 'fist', 'noHo', 'noSh'].map(function (k) { return [k, h[k]]; }), v0 = h.root.visible, pd0 = D.pause;
    var os0 = Object.prototype.hasOwnProperty.call(h, 'onSword') ? h.onSword : undefined; h.onSword = null;   /* 拿起武器的那一下閃光：典禮裡不放（老師：嚴禁刺眼強光）*/
    var me = { t: 0, i: i, Q: [], TW: [], P: [], X: [], hx: 0, hy: 0, hz: 0 }, pv = Math.max(0, i - 1), rot = me.rot = new T.Group(), ps = new Pose(h);
    if (g1) D.hold = 1; else D.pause = 1; D.last = 0; D._rk = me;

    /* 舞台 */
    e.S.children.forEach(function (x) { if (!x.isLight && x !== h.root && !(h.robe && h.robe.cp && x === h.robe.cp.o) && x.type !== 'Object3D') x.visible = false; }); if (D.bdy) D.bdy.visible = false; if (B) { B.ring = B.zc = B.tw = B.side = B.drop = B.wa = 0; B.px = B.py = 0; if (W.bendUp) W.bendUp(); }
    var li = q.li; S.uGy.value = 0; e.pp.ex = 1; e.pp.sat = 1.04; e.pp.con = 1.03; e.pp.vig = 0; e.pp.ca = e.pp.rad = e.pp.fl = 0; e.pp.bloom = .34; e.pp.tint.copy(lin('#ffffff')); e.pp.lift.copy(lin('#000000')); e.key.color.copy(lin(li[0])); e.key.intensity = li[1]; e.hem.color.copy(lin(li[2])); e.hem.groundColor.copy(lin(li[3])); e.hem.intensity = li[4]; S.uSc.value.set(.98, .745, .404); S.uAm.value.set(.095, .215, .444);   /* 主角身上的光：三個遊戲都一樣 */ if (S.uFg) S.uFg.value.w = 0; if (e.S.fog) e.S.fog.density = 0; if (W.rim) { W.rim.color.copy(lin(li[5])); W.rim.intensity = 2.8; }
    /* 光跟著鏡頭換邊：主光永遠從鏡頭的左上方來 */
    function light(a) { W.kd = V(-.55 * cos(a) + .60 * sin(a), .60, .55 * sin(a) + .60 * cos(a)).normalize(); W.rd = V(.60 * cos(a) - .70 * sin(a), .42, -.60 * sin(a) - .70 * cos(a)).normalize(); S.uSn.value.copy(W.kd); if (W.lamp) W.lamp(e, 0, .9, 6); }
    if (!W.moClip('swu')) W.moAdd('../ft/mf.bin', function () { });
    light(PI); var sky = new Sky(e, q), fl = new Floor(e, q, sky); fl.u.uC.value.copy(lin(L[i].c)); me.fl = fl; me.sky = sky; fl.u.uL.value = W.kd; fl.mg.uniforms.uL.value = W.kd;
    e.S.children.forEach(function (x) { if (x.isLight) x.layers.enable(LY); });
    function tag(x) { if (x) x.traverse(function (y) { if (!(y.material && y.material.defines && y.material.defines.OUTL)) y.layers.enable(LY); }); }
    var halo = null; if (W.Halo) { halo = new W.Halo(e, q.ho, 0); halo.o.visible = false; me.X.push(halo); }

    /* 主角：先穿以前的那一身，背對鏡頭看風景 */
    if (h.rkN !== pv && h.rkN !== i) h.dress(pv); h.own = gr; h.dsR = h.rig; h.dsW = h.who; h.noHo = 1; h.noSh = 0; h.pit = h.roll = h.look = h.fl = h.sq = h.big = h.ckOn = h.swF = h.wgF = h.lx = h.air = h.fist = 0; h.root.visible = true; h.x = h.y = h.z = 0; h.yaw = 0; h.yo = undefined; h.ln = 0; h.fi = ps; h.set('ft', 1); if (h.tr) h.tr.cut(); if (h.rig.hs !== undefined && h.jumpTo) h.jumpTo(); if (h.robe && h.robe.cp) h.robe.cp.init = 0;
    ps.go({ clip: 'hero', f0: 0, lp: 1 }, .001); tag(h.root); if (h.robe && h.robe.cp) tag(h.robe.cp.o);

    /* 畫面上的字 */
    u.classList.add('rcO'); var X = me.d = el(u, 'rcX', '<div class="rcV"></div>'), vl = X.firstChild; ['pointerdown', 'pointermove', 'pointerup'].forEach(function (z) { X.addEventListener(z, function (ev) { ev.stopPropagation(); if (z === 'pointerdown') W.unlock(); }); });
    function txt(en, zh, c, sec, au, bd) { var pt = u.clientWidth < u.clientHeight, d = el(X, 'rcT', (bd === undefined ? '' : RK.badge(bd, 9)) + W.TT(en, { c: c, zh: zh, h: Math.min(5.4, (pt ? 86 : 74) / W.TTw(en)) })); tw(0, .5, function (k) { d.style.opacity = k; d.style.transform = 'translateY(' + ((1 - k) * 14).toFixed(1) + 'px)'; }, eo); at(sec, function () { tw(0, .45, function (k) { d.style.opacity = 1 - k; }); }); at(sec + .5, function () { if (d.parentNode) d.parentNode.removeChild(d); }); if (au) say(au); me.txt = en; return d; }
    function say(f) { if (!W.__MUTE) W.say('world1/wa/' + f + '.mp3', null, 1.8); }

    /* 時間表：at（幾秒以後做）、tw（從現在起慢慢變）；ld(…) ＝ 還沒下載完就等一下（最多 6 秒）*/
    function at(s, f) { me.Q.push({ t: me.t + s, f: f }); } function tw(s, d, f, z) { me.TW.push({ t: me.t + s, d: Math.max(.001, d), f: f, z: z || io }); }
    var wait = 0, wt = 0; function need(ok, f) { if (ok()) return f(); wait++; me.P.push({ up: function () { if (ok() || wt > 6) { wait--; this.off = 1; f(); } } }); }

    /* 鏡頭 ＝ 主角在圓心：a 從哪個角度看（0 正面、180 背後）、d 多遠、y 鏡頭多高、l 看多高、f 視角、s 主角往左（＋）、v 主角往上（＋）；bx by bz ＝ 看畫的哪裡、放大；bl 糊多少 */
    var cs = null; function cam(p, z, sec) { cs = { a: p, b: Object.assign({}, p, z), t: me.t, d: sec }; me.cut = 1; }
    function cv(k) { var x = clamp((me.t - cs.t) / cs.d, 0, 1); x = x < 1 ? 1 - Math.pow(1 - x, 1.7) : 1; var a = cs.a[k], b = cs.b[k]; a = a === undefined ? (k === 's' || k === 'v' || k === 'bl' ? 0 : b) : a; b = b === undefined ? a : b; return lerp(a, b, x); }
    /* 直放：最後一頁把整個畫面往上移（鏡頭不動），下面才放得下名字 */
    function vo(k) { var c = e.cam[0]; if (k) c.setViewOffset(1000, 1000, 0, k * 500, 1000, 1000); else if (c.view && c.view.enabled) c.clearViewOffset(); }
    function camUp() {
      var pt = e.W / e.H < 1, a = cv('a') * R, d = cv('d') * (pt ? cs.a.pd || 1.42 : 1), f = cv('f'), y = cv('y'), l = cv('l'), hh = d * Math.tan(f * R / 2), s = (pt ? cs.b.ps === undefined ? 0 : cs.b.ps : cv('s')) * hh * e.W / e.H, v = pt ? 0 : cv('v') * hh, cx = me.hx * (cs.a.fo === undefined ? 1 : cs.a.fo), cz = me.hz, rx = cos(a), rz = -sin(a);
      if (me.cd) { e.look(me.cd[0], me.cd[1], me.cd[2], 1); light(a); fl.u.uL.value = W.kd; fl.mg.uniforms.uL.value = W.kd; e.camUp(.0001, 0); vo(0); fl.up(e.cam[0]); return; }   /* 拍戰士卡：鏡頭自己給 */
      if (pt) { y = l + (y - l) * 1.2 + (cs.b.pv ? .75 : 0); } e.look([cx + sin(a) * d + rx * s, y - v, cz + cos(a) * d + rz * s], [cx + rx * s, l - v, cz + rz * s], f, 1); light(a); fl.u.uL.value = W.kd; fl.mg.uniforms.uL.value = W.kd; e.camUp(.0001, 0); vo(pt ? cs.b.pv || 0 : 0); fl.up(e.cam[0]);
      var b = sky.b; b.x0 = cs.a.bx; b.y0 = cs.a.by; b.x = cv('bx') + (pt ? 0 : 0); b.y = cv('by'); b.z = cv('bz'); b.bl = cv('bl'); sky.up();
    }
    me.cam = cam;

    /* ===== 送武器 ===== 從天上（p0 ➜ p1）慢慢飄下來，停在手的上面 ➜ 握在手上 */
    function weapon(from, sec, o2) {
      var ws = null, w = { k: 0, g: 0 }, k = gr.wk; o2 = o2 || {}; need(function () { return ws; }, function () { }); h.wpn(k, function (mm) { ws = [mm].concat(mm.m2 ? [mm.m2] : []); });
      need(function () { return ws; }, function () {
        if (!ws) return; ws.forEach(function (x, j) { if (x.parent) x.parent.remove(x); e.S.add(x); x.position.set(0, 0, 0); x.rotation.set(0, 0, 0); x.scale.setScalar(1); x.visible = true; x.bm.uniforms.uP.value = 1; tag(x); x.jj = j; }); me.ws = ws; w.t = 0;
        var a = V(), c = V(), qa = new T.Quaternion(), qb = new T.Quaternion(), qc = new T.Quaternion(), sc = V(), Mx = new T.Matrix4(), ry = (W.WP[k].ry || 0) * R; h.hL();
        var P = { up: function (dt) {
          w.t += dt; ws.forEach(function (x, j) {
            var s = ws.length > 1 ? (j ? 1 : -1) : 0, kk = so(w.t / sec), f = from[Math.min(j, from.length - 1)], tx = s ? s * .42 : -.40, ty = o2.y || 1.72, tz = .34, z = w.t * (o2.spin === undefined ? 1.1 : o2.spin) * (s || 1); if (typeof f === 'function') f = f(w.t, x); if (o2.raw) a.set(f[0], f[1] + sin(w.t * 1.8 + j) * .025, f[2]); else a.set(lerp(f[0], tx, kk), lerp(f[1], ty, eo(w.t / sec)) + sin(w.t * 1.8 + j) * .025, lerp(f[2], tz, kk));
            qa.setFromEuler(new T.Euler(0, z, (o2.up ? 0 : PI) + s * lerp(.75, .10, kk), 'YXZ'));   /* 劍尖朝下，慢慢轉 */
            if (w.g > 0) { var J = j ? h.J.swL : h.J.sw; J.updateWorldMatrix(true, false); Mx.copy(J.matrixWorld).decompose(c, qb, sc); qb.multiply(qc.setFromEuler(new T.Euler(0, ry, 0))); a.lerp(c, so(w.g)); qa.slerp(qb, so(w.g)); } x.position.copy(a); x.quaternion.copy(qa);
          }); if (w.g >= 1) { P.off = 1; h.arm(k); h.swF = 1; h.armUp(.2, 1); tag(h.root); } } }; me.P.push(P);
        me.grip = function (s) { tw(0, s, function (x) { w.g = x; }, function (x) { return x; }); };
      });
    }
    /* ===== 戰袍 ===== */
    var RC = null; function robe(sec) { h.robeUp(W.rgRobe(i, m), function (c) { RC = c; tag(h.root); if (h.robe && h.robe.cp) tag(h.robe.cp.o); tw(0, sec, function (k) { c.set(k * 1.15); }, function (x) { return x; }); if (h.robe && h.robe.cp) at(sec * .62, function () { tw(0, 1.1, function (k) { c.cape(k); }); }); }); }
    /* 一圈慢慢散開的光（地上的金線跟著亮過去）*/
    function wave(sec) { tw(0, sec || 1.5, function (k) { fl.u.uP.value = k; }, function (x) { return x; }); }
    function glow(n, y, c, sp) { e.glows({ x: me.hx, y: me.hy + y, z: me.hz + .2 }, e.q > 1 ? n : Math.round(n / 2), sp || 2.2, c || L[i].c, .22, 1.3); }
    function mist(sec) { tw(0, sec, function (k) { sky.u.uG.value.w = sin(k * PI) * .16; }, function (x) { return x; }); sky.u.uGc.value.copy(lin(L[i].c)); }
    function pet(k, o3, sec) { if (!W.R2 || !W.R2.cre || !W.PETS) return null; o3.nol = i === 6;   /* 戰神典禮四隻一起來 ➜ 不畫描邊，舊平板才跑得動 */ var p = new Pet(D, k, o3); me.X.push(p); PT.push(p); tw(0, sec || .9, function (x) { p.sc.k = eo(x); }); return p; }

    /* 武器指向哪裡（最後的樣子）：[右手的 {u 刀尖方向, f 刀面朝哪裡, of 手握在刀身的哪裡（公尺）}, 左手的]；慢慢轉過去 */
    var PT = [], AM = null, SF = null;
    function aim(l, sec) { AM = { l: l, k: 0 }; tw(0, sec || .9, function (k) { if (AM) AM.k = k; }, so); }
    function aimUp() { aimW(h, gr, AM); }
    /* 盾牌：正面朝向鏡頭、直直的，離手臂一點點 */
    function shUp() { aimS(h, SF); }

    /* ===== 時間表 ===== */
    var c = 0; function seg(d) { var a = c; c += d; return a; }
    var MX = q.m[0], MY = q.m[1], OX = q.o[0], OY = q.o[1], big = i === 6;
    tw(0, 1.5, function (k) { vl.style.opacity = 1 - k; sky.u.uA.value = (q.br || 1) * (.45 + .55 * k); }); tw(.1, 1.0, function (k) { fl.u.uAl.value = k; }); tw(.4, 2.0, function (k) { fl.sm.uniforms.uA.value = k * (.10 + .012 * i); });
    /* 1 背對鏡頭看風景 */
    var s = seg(big ? 4.0 : 2.5); cam(big ? { a: 186, d: 9.0, y: 3.5, l: 1.6, f: 40, bx: MX, by: MY - .02, bz: 1.02 } : { a: 188, d: 5.6, y: 1.25, l: 1.30, f: 40, s: .16, bx: MX, by: MY + .02, bz: 1.04 }, big ? { a: 180, d: 5.0, y: 1.45, l: 1.35, by: MY + .02, bz: 1.12 } : { a: 180, d: 4.5, y: 1.35, bz: 1.12 }, big ? 4.0 : 2.7);
    at(s + .35, function () { txt('RANK UP!', W.TTD ? W.TTD['RANK UP!'] : ['位階', '上升'], 'gold', (big ? 2.7 : 1.5), 'rc_up'); });
    /* 2 轉身、跪下敬禮 */
    s = seg(1.9); at(s, function () { cam({ a: -26, d: 4.0, y: 1.05, l: .92, f: 38, bx: OX, by: OY, bz: 1.18, bl: .0025 }, { a: -12, d: 3.3, y: .95, l: .84, bz: 1.24 }, 2.0); h.yaw = -.55; h.yo = -.55; tw(0, .9, function (k) { h.yaw = lerp(-.55, -.12, k); }); h.fist = 1; ps.go(KN, 1.05); wave(1.6); });

    /* 3 武器 */
    var wd = big ? 3.6 : i === 4 ? 3.7 : 3.1; s = seg(wd); at(s, function () { GIFT[i](s, wd); }); at(s + .95, function () { txt(gr.we, gr.wz, L[i].tt, wd - 1.5, 'rc_w' + i); });
    /* 握住、站起來、舉起武器 */
    at(s + wd - 1.35, function () { if (me.grip) me.grip(.62); h.fist = 1; ps.go({ clip: 'swu', f0: 6, f1: 56, d: 1.25 }, .62); glow(18, 1.6); wave(1.5); });
    /* 4 戰袍 */
    var ad = 2.7 + (big ? .8 : 0) + (gr.rb > 2 ? .3 : 0); s = seg(ad); at(s, function () { cam({ a: i === 2 ? 20 : 34, d: 4.4, y: 1.15, l: 1.02, f: 38, bx: MX - .10, by: MY + .04, bz: 1.20, bl: .002 }, { a: i === 2 ? -10 : -30, d: i === 2 ? 4.2 : 3.8, y: 1.05, l: 1.06, bx: MX + .04, bz: 1.28 }, ad + .1); h.swF = 0; h.fist = 0; if (!gr.sh) h.rgSh(0); ps.go(PO.op, .55); robe(ad - .75); mist(ad); }); at(s + .30, function () { txt(gr.re, gr.rz, L[i].tt, ad - .9, 'rc_a' + i); }); at(s + ad - .55, function () { glow(26, 1.0); wave(1.4); });
    /* 5 翅膀：從背後看，慢慢張開 */
    if (gr.fw && i < 6) { s = seg(2.5); at(s, function () { cam({ a: 206, d: 5.0, y: 1.55, l: 1.60, f: 40, bx: MX, by: MY, bz: 1.10 }, { a: 176, d: 5.8, y: 1.35, l: 1.76, bz: 1.04 }, 2.6); h.fly(gr.fw); tag(h.root); h.wgF = 0; tw(.25, 1.5, function (k) { h.wgF = k; }, so); if (i === 3) { h.air = 1; ps.go(PO.fl, 1.2); tw(.5, 1.6, function (k) { me.hy = .34 * k; }, so); } glow(20, 1.3); mist(2.4); }); at(s + .35, function () { txt(gr.fe, gr.fz, L[i].tt, 1.6, 'rc_f' + i); }); }
    /* 6 盾牌（第 5 階）*/
    if (gr.sh) { s = seg(2.2); at(s, function () { cam({ a: 30, d: 3.6, y: 1.25, l: 1.12, f: 38, bx: OX, by: OY, bz: 1.22, bl: .002 }, { a: 12, d: 3.2, y: 1.15, bz: 1.28 }, 2.3); h.wgF = .55; h.swF = 0; ps.go(hands(LG, [[.235, 1.22, .36], [1, -.7, -.1], -30], [[-.30, .98, .12], [-1, -.4, -.4], 0]), .8); h.rgSh(gr.sh); SF = { a: .10, k: 0, s: 0 }; need(function () { return h.shG; }, function () { if (!h.shG) return; tag(h.shG); tw(.05, 1.25, function (k) { SF.k = k; }, so); tw(.05, .5, function (k) { SF.s = 1.04 * k; }, eo); }); }); at(s + .35, function () { txt('EAGLE SHIELD', ['神鷹', '盾'], L[i].tt, 1.35, 'rc_s' + i); }); at(s + 1.15, function () { glow(16, 1.2); }); }
    /* 6-2 戰神：跪下、皇冠慢慢戴上 ➜ 站起來、六翼一對一對打開、太陽一樣的神環升起來 */
    if (big) {
      s = seg(4.2); at(s, function () { cam({ a: -20, d: 3.0, y: 1.25, l: 1.05, f: 34, bx: MX, by: MY - .10, bz: 1.30, bl: .003 }, { a: 8, d: 2.25, y: 1.32, l: 1.20, bz: 1.40 }, 4.2); h.swF = 0; ps.go(PO.kn, .9); (me.pets || []).forEach(function (p) { tw(.2, 1.2, function (k) { p.bow = k; }); }); }); at(s + 1.15, function () { ps.go(PO.ku, 1.6); txt(gr.cr, gr.cz, 'gold', 2.3, 'rc_c' + i); tw(.2, 2.0, function (k) { if (RC) RC.crown(k); }, so); }); at(s + 3.3, function () { glow(26, 1.35, '#ffe6a0', 1.6); wave(1.8); });
      s = seg(3.4); at(s, function () { cam({ a: 204, d: 5.2, y: 1.7, l: 1.45, f: 42, bx: MX, by: MY, bz: 1.08 }, { a: 178, d: 6.2, y: 1.45, l: 1.55, bz: 1.02 }, 3.5); h.fly(gr.fw); tag(h.root); h.wgF = 0; ps.go(PO.op, 1.1); tw(.5, 2.1, function (k) { h.wgF = k; }, so); (me.pets || []).forEach(function (p) { tw(.6, 1.2, function (k) { p.bow = 1 - k; }); }); mist(3.2); }); at(s + .6, function () { txt(gr.fe, gr.fz, 'gold', 2.2, 'rc_f' + i); }); at(s + 1.5, function () { h.noHo = 0; });
    }
    /* 7 專屬技能 */
    var kd = big ? 3.6 : 2.9; s = seg(kd); at(s, function () { SKILL[i](kd); var k = gr.sk, n = W.NM && W.NM[k]; if (n) { txt(W.nmEn(k), n.j ? [W.nmZh(k).replace(/ /g, '')] : n.t.map(function (z) { return z[1]; }), W.TTN[k], kd - .9); if (!W.__MUTE) W.nmSay(k, m); } });
    /* 8 新的位階 */
    s = seg(0); at(s, function () { final(); }); me.end = s;

    function final() {
      me.fin = 1; PT.forEach(function (p) { p.hide = 1; }); if (RC) RC.done(); h.dressed(i); h.noHo = 0; tag(h.root); cam({ a: -14, d: 4.7, y: .95, l: 1.12, f: 38, s: .50, pv: .47, pd: 1.72, bx: MX + .13, by: MY + .03, bz: 1.20, bl: .0012 }, { a: 8, d: 4.35, y: 1.05, l: 1.10, bx: MX + .16, bz: 1.26 }, 9); h.yaw = .30; me.hz = me.hx = 0; FIN[i](); glow(30, 1.2); wave(2.0);
      if (halo) { halo.on = 1; tw(.2, 2.2, function (k) { halo.k = k; }); }
      RK.got(D, i); if (RK.keep) RK.keep(D); var lf = RK.save && D.rkLv ? RK.life() : null, pt = RK.tot(D), nx = L[i + 1], w = u.clientWidth, pu = w / Math.min(w * .0098, u.clientHeight * .013), por = w < u.clientHeight, wd2 = por ? 90 : pu * .52 - 4;
      var d = el(X, 'rcP', RK.badge(i, por ? 24 : 21) + '<div class="rcN">' + RK.nameH(D, i, 4.4, wd2, por ? 11 : 9.6, '!') + '</div><div class="rcI">' + (lf && lf.n > 9 ? '<p>一共答對 <b>' + RK.num(lf.n) + '</b> 個字，練習 <b>' + Math.max(1, lf.days) + '</b> 天</p>' : '<p>一共 <b>' + RK.num(pt) + '</b> 能量</p>') + (nx ? '<p class="s">下一階 ' + nx.z + '：還差 <b>' + RK.num(Math.max(1, nx.m - pt)) + '</b></p>' : '<p class="s">最高的位階，全心全意的努力！</p>') + '</div><button class="rcG">▶ 繼續</button>'); d.classList.add('on'); tw(.25, .8, function (k) { d.style.opacity = k; }, eo); var bd = d.querySelector('.rkM'); tw(.25, 1.0, function (k) { bd.style.transform = 'scale(' + (1.5 - .5 * k).toFixed(3) + ')'; }, eo); at(.9, function () { say('rk' + (big && !m ? 'g' : i)); });
      d.querySelector('.rcG').onclick = function () { if (me.t < s + .8) return; W.unlock(); me.out(); }; me.pn = d; at(o.auto || 25, function () { me.out(); });
    }

    /* ===== 每一階怎麼送武器 ===== */
    var up1 = { a: 24, d: 4.6, y: .62, l: 1.42, f: 40, bx: MX, by: MY + .02, bz: 1.10 }, up2 = { a: 8, d: 4.7, y: .80, l: 1.55, bz: 1.16 };
    var GIFT = {
      1: function (s, d) { cam(up1, up2, d); ps.go(PO.kr, .9); weapon([0, 1].map(function (j) { return function (t) { var k = so(t / (d - 1.5)), s = j ? 1 : -1, a = k * PI; return [s * (lerp(.35, .42, k) + sin(a) * 1.5) * (1 - 0 * k) * (k < .5 ? 1 : 1), lerp(4.5, 1.72, k) + sin(a) * .5, lerp(-9, .34, k)]; }; }), d - 1.5, { spin: .8, raw: 1 }); },
      2: function (s, d) { cam(Object.assign({}, up1, { a: -26, d: 5.6, l: 1.72 }), Object.assign({}, up2, { a: -8, d: 4.9, l: 1.52 }), d); ps.go(PO.kr, .9); var p = pet('phx', { x: 4.2, y: 3.4, z: -4.2, ry: PI + .5, s: 1.65, tilt: .1, em: .8 }, .4); if (p) { tw(0, d - 1.5, function (k) { var a = k * 1.25 * PI; p.G.position.set(lerp(4.6, .55, k) + sin(a) * 1.2 * (1 - k), lerp(4.0, 2.22, k), lerp(-4.6, -1.05, k)); p.G.rotation.y = lerp(PI + .5, PI + .12, k); }, so); at(d - .6, function () { tw(0, 2.4, function (k) { p.G.position.set(lerp(.55, -1.42, k), lerp(2.22, 1.50, k), lerp(-1.05, -1.45, k)); p.G.rotation.y = lerp(PI + .12, -.45 + TAU, k); p.sc.k = 1 - .26 * k; }, so); }); me.phx = p; } weapon([function (t) { return p && p.G.visible ? [p.G.position.x, p.G.position.y - .62, p.G.position.z + .15] : [3, 4, -4]; }], d - 1.5, { spin: .35 }); },
      3: function (s, d) { cam(Object.assign({}, up1, { a: 14, d: 5.2, l: 1.7 }), up2, d); ps.go(PO.kr, .9); var K = 1.02, A = [[0, 1.75], [-.15, 1.35], [-.15, -.50], [-.72, -.58], [-.52, -.80], [-.08, -.78], [-.08, -1.30], [0, -1.52], [.08, -1.30], [.08, -.78], [.52, -.80], [.72, -.58], [.15, -.50], [.15, 1.35], [0, 1.75]], sg = [], nd = [], n = A.length - 1, j; for (j = 0; j < n; j++) sg.push([A[j][0] * K, A[j][1] * K, A[j + 1][0] * K, A[j + 1][1] * K, j / n * 1.05, (j + 1) / n * 1.05, .042]); for (j = 0; j < n; j++) nd.push([A[j][0] * K, A[j][1] * K, j / n * 1.05 - .1, .17 + .07 * (j % 3)]); var ln = new Lines(e, sg, nd, '#a8c8ff'); ln.o.position.set(0, 2.72, -2.3); me.X.push(ln); tw(0, 1.3, function (k) { ln.k.value = k * 1.5; }, function (x) { return x; }); tw(1.15, .9, function (k) { ln.a.value = 1 - k; ln.o.scale.setScalar(1 - .45 * k); ln.o.position.set(0, lerp(2.72, 2.0, k), lerp(-2.3, .2, k)); }); at(.85, function () { weapon([[0, 2.72, -2.3]], d - 2.35, { spin: .9 }); }); },
      4: function (s, d) { cam(Object.assign({}, up1, { a: -20, d: 6.2, l: 2.05, y: .75 }), Object.assign({}, up2, { a: -4, d: 5.0, l: 1.72 }), d); ps.go(PO.kr, .9); var g = null, tg = d - 1.75; if (W.LongDragon) { g = new W.LongDragon(e); g.path([[9, 5.5, -9], [5.5, 4.4, -5], [2.4, 3.6, -2.2], [-1.2, 3.1, -2.6], [-2.9, 2.9, -.6], [-1.6, 2.75, 1.2], [.5, 2.62, 1.0], [2.6, 3.0, -.6], [1.6, 3.7, -3.0], [-2.4, 4.6, -4.2], [-6, 6.4, -6], [-11, 9, -10]], 9.5); var ta = 0, L1 = g.L, sh = .50; me.P.push({ up: function (dt) { ta += dt; var k = ta < tg ? sh * eo(ta / tg) * L1 + 0 : sh * L1 + (ta - tg) * (ta - tg) * 1.6 + (ta - tg) * .9; g.up(Math.min(k, L1 + 12), me.t, Math.min(1, ta / .6) * (k > L1 ? clamp(1 - (k - L1) / 10, 0, 1) : 1) * .92); if (k > L1 + 11) { this.off = 1; g.o.visible = false; } } }); me.X.push({ kill: function () { e.S.remove(g.o); g.g.dispose(); g.m.dispose(); } }); } weapon([function (t) { return g && g.hd && t < tg ? [g.hd.x - .1, g.hd.y - .45, g.hd.z + .1] : [.2, 2.3, .9]; }], d - 1.5, { spin: .5 }); },
      5: function (s, d) { cam(Object.assign({}, up1, { a: 18, d: 6.2, l: 2.05, bx: .62 }), Object.assign({}, up2, { a: 2, d: 5.0, l: 1.70, bx: .58 }), d); ps.go(PO.kr, .9); weapon([[0, 6.4, -2.2]], d - 1.5, { spin: .55, y: 1.36, up: 1 }); vine(1.9, .75); },
      6: function (s, d) { me.pets = [['tig', -2.15, .25, -.10], ['kir', 2.15, .25, PI + .10], ['gdr', -2.85, -1.75, -.25], ['phx', 2.75, -1.85, PI + .25]].map(function (z, j) { return pet(z[0], { x: z[1], z: z[2], ry: z[3], s: 1.05, fold: .5, tilt: -.38, em: .85 }, .9 + j * .15); }).filter(Boolean); cam(Object.assign({}, up1, { a: 0, d: 6.4, y: 1.0, l: 1.75, f: 42 }), Object.assign({}, up2, { a: 0, d: 4.4, y: .95, l: 1.3 }), d); ps.go(PO.kr, .9); weapon([[0, 6.2, -3.0]], d - 1.5, { spin: .7 }); mist(d); }
    };
    /* 雷電：慢慢長出來的光紋（不閃）*/
    function vine(sec, al) {
      var sg = [], nd = [], sd = 7, rr = function () { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, br = function (x, y, a, n, t, w) { var j, nx, ny, l; for (j = 0; j < n; j++) { l = .32 + rr() * .30; a += (rr() - .5) * 1.1; nx = x + cos(a) * l; ny = y + sin(a) * l; sg.push([x, y, nx, ny, t, t + .10, w]); t += .10; x = nx; y = ny; if (w > .03 && rr() < .38) br(x, y, a + (rr() < .5 ? .7 : -.7), Math.floor(n * .45), t, w * .62); } };
      br(-4.6, 4.6, -.55, 11, 0, .055); br(4.6, 4.8, PI + .60, 11, .15, .055); br(-3.6, 1.2, .25, 7, .5, .04); br(3.8, 1.5, PI - .25, 7, .6, .04); var ln = new Lines(e, sg, nd, '#9fdcff'); ln.o.position.set(0, .2, -3.2); ln.a.value = 0; me.X.push(ln); tw(0, sec * .8, function (k) { ln.k.value = k * 2.2; ln.a.value = al * Math.min(1, k * 2.5); }, function (x) { return x; }); tw(sec, 1.4, function (k) { ln.a.value = al * (1 - k); });
    }

    /* ===== 每一階的專屬技能（正式的名字，W.RG[階].sk）===== */
    var SK1 = { a: -24, d: 5.4, y: .85, l: 1.25, f: 42, bx: MX, by: MY + .02, bz: 1.08 }, SK2 = { a: -8, d: 4.9, y: .95, bz: 1.14 };
    function strike(sec) { h.wgF = i > 2 && i < 6 ? .8 : h.wgF; h.swF = 1; ps.go({ clip: 's3', f0: 0, f1: 22, d: sec || .75, e: eo }, .25); }
    /* 會跑的光（老虎、獅子）：從右後方跑出來，繞過主角背後，到左前方大吼 ➜ 慢慢散掉（不擋住主角）*/
    function spirit(k, sz, sec) { if (!W.Spirit) return; var sp = new W.Spirit(e, k, 1), t = 0, f = pt0 ? .55 : 1, C = new T.CatmullRomCurve3([[5.2, -2.7], [2.8, -2.5], [.9, -2.15], [-.75, -1.6], [-1.45, -1.35], [-2.9, -.9], [-6.0, -.4]].map(function (z) { return V(z[0] * f, .95, z[1]); })); me.X.push({ kill: function () { e.S.remove(sp.G); } }); me.P.push({ up: function (dt) { t += dt; var x = t / sec, y, p, n; if (x >= 1) { this.off = 1; sp.G.visible = false; return; } y = 2 * x - 1; y = .5 + .5 * (.35 * y + .65 * y * y * y) + .08 * sin(x * PI); p = C.getPoint(clamp(y, 0, 1)); n = C.getTangent(clamp(y, 0, 1)); sp.G.position.set(p.x, p.y + sin(t * 7) * .05, p.z); sp.G.rotation.y = Math.atan2(-n.z, n.x); sp.pose((t * 1.7) % 1, .95, {}); sp.up(dt, sz, Math.min(1, x * 6, (1 - x) * 4) * .80); } }); }
    var SKILL = {
      1: function (d) { cam(SK1, SK2, d); strike(.7); me.tig = pet('tig', { x: -1.95, z: -.55, ry: -.35, s: 1.15, fold: .4 }, .7); [0, 1, 2].forEach(function (j) { at(.38 + j * .16, function () { W.fx(e, 'slash', { x: .55 + j * .42, y: 1.55 - j * .08, z: .5, s: 2.7, d: 1.05, r: -.95, fx: -1, sy: .62, a: .40, c: '#ffd9a0', g0: .9, g1: 1.06, hold: 1 }); }); }); at(.5, function () { wave(1.5); }); },
      2: function (d) { cam(Object.assign({}, SK1, { a: 22 }), Object.assign({}, SK2, { a: 6 }), d); strike(.8); spirit('lion', 3.4, d - .3); },
      3: function (d) { cam(Object.assign({}, SK1, { a: -30, l: 1.7 }), Object.assign({}, SK2, { a: -16, l: 1.6 }), d); pet('tig', { x: -1.85, z: -.5, ry: -.30, s: 1.15, fold: .15 }, .7); ps.go({ clip: 'swu', f0: 20, f1: 58, d: .9 }, .5); [[-4.5, 7, -7, .1], [-1, 8.2, -9, .45], [3.4, 7.6, -8, .75], [-3, 8, -8, 1.1], [1.4, 8.6, -10, 1.4]].forEach(function (z) { at(z[3], function () { W.spr(e, 'comet', 0, { x: z[0], y: z[1], z: z[2], s: 4.6, sx: 1.25, sy: .42, r: -.62, d: 1.7, a: .62, c: '#cfe2ff', ca: .4, g0: 1, g1: 1, in: .18, out: .4, dt: 1, ro: 2, at: function (p, x) { p.x = z[0] + x * 6.4; p.y = z[1] - x * 4.55; } }); }); }); },
      4: function (d) { cam(Object.assign({}, SK1, { a: 20, d: 6.4, l: 1.7 }), Object.assign({}, SK2, { a: 4, d: 5.8, l: 1.65 }), d); ps.go({ clip: 'swu', f0: 14, f1: 58, d: .9 }, .5); h.wgF = 1; if (!W.LongDragon) return; var g = new W.LongDragon(e), P0 = [], j, a; for (j = 0; j < 22; j++) { a = j * .62 - .6; P0.push([sin(a) * (2.1 + j * .03), .3 + j * .20, cos(a) * (1.7 + j * .03) - .2]); } P0.push([3, 7, -4], [7, 10, -8]); g.path(P0, 8.5); var ta = 0; me.P.push({ up: function (dt) { ta += dt; var k = 1.5 + ta * 5.6; g.up(k, me.t, Math.min(1, ta / .5) * clamp((g.L + 6 - k) / 6, 0, 1) * .9); if (k > g.L + 6) { this.off = 1; g.o.visible = false; } } }); me.X.push({ kill: function () { e.S.remove(g.o); g.g.dispose(); g.m.dispose(); } }); },
      5: function (d) { cam(SK1, SK2, d); pet('kir', { x: 2.05, z: .30, ry: PI + .22, s: .98, fold: .4 }, .7); strike(.8); spirit('tiger', 3.4, d - .3); vine(1.5, .55); },
      6: function (d) { cam({ a: -16, d: 7.6, y: .95, l: 2.2, f: 44, bx: MX, by: MY, bz: 1.02 }, { a: 4, d: 6.8, y: 1.05, l: 2.1, bz: 1.08 }, d); h.swF = 1; h.wgF = 1; ps.go({ clip: 'swu', f0: 10, f1: 60, d: 1.2 }, .6); var k = { k: 0 }; W.spr(e, 'tsw', 0, { x: 0, y: 6.8, z: -2.4, s: 5.6, d: d + 1.2, a: .70, g0: 1, g1: 1, in: .22, out: .25, dt: 1, ro: 1, at: function (p, x) { var y = so(clamp(x * (d + 1.2) / (d - .8), 0, 1)); p.y = lerp(7.4, 3.35, y); } }); at(1.0, function () { W.spr(e, 'cir', 0, { x: 0, y: .05, z: 0, lay: 1, s: 7.2, d: d, a: .55, c: '#ffe6a0', ca: .5, g0: .5, g1: 1.02, rv: .35, dt: 1, ro: 3, in: .3, out: .5 }); wave(2.2); }); }
    };
    /* ===== 最後的樣子 ===== */
    var FIN = {
      1: function () { h.swF = 1; h.fist = 1; ps.go(END[1], .5); aim([{ u: [-.42, 1, .06] }, { u: [.42, 1, .06] }]); },
      2: function () { h.swF = 1; h.fist = 1; ps.go(END[2], .5); aim([{ u: [-.05, 1, .02], of: -.46 }]); },
      3: function () { h.swF = 1; h.wgF = 1; h.air = 1; h.fist = 1; ps.go(PO.fl, .6); tw(0, 1.2, function (k) { me.hy = lerp(me.hy, .32, k); }); },
      4: function () { h.swF = 1; h.wgF = 1; h.fist = 1; ps.go(END[4], .5); aim([{ u: [.96, .26, .10] }]); if (SF) { SF.k = 1; SF.a = 0; SF.s = 1.04; } },
      5: function () { h.swF = 1; h.wgF = 1; h.fist = 1; ps.go(END[5], .5); aim([{ u: [-.07, 1, .02], of: -.36 }]); },
      6: function () { h.swF = 1; h.wgF = 1; h.fist = 1; ps.go(END[6], .5); aim([{ u: [0, -1, .04], of: 0 }]); }
    };
    if (!FIN[i]) FIN[i] = FIN[1];

    /* ===== 每一格 ===== */
    var dr = q.dr, da = 0; me.up = function (dt) {
      var j, z, k; if (me.dead) return; me.P.forEach(function (p) { if (!p.off && wait && p.up.length === 0) p.up(); }); if (wait > 0) { wt += dt; } else wt = 0; var td = wait > 0 && wt < 6 ? 0 : dt; me.t += td;
      me.Q.sort(function (a, b) { return a.t - b.t; }); while (me.Q.length && me.Q[0].t <= me.t) { z = me.Q.shift(); z.f(); if (me.dead) return; }
      for (j = 0; j < me.TW.length; j++) { z = me.TW[j]; if (me.t < z.t) continue; k = clamp((me.t - z.t) / z.d, 0, 1); z.f(z.z(k)); if (k >= 1) z.off = 1; } me.TW = me.TW.filter(function (x) { return !x.off; });
      S.uTm.value += dt; ps.dt = td; h.x = me.hx; h.y = me.hy + (h.air ? sin(me.t * 1.5) * .035 : 0); h.z = me.hz; h.up(Math.max(dt, .0001), 0, 0); h.root.visible = true; if (AM || SF) { h.root.updateMatrixWorld(true); aimUp(); shUp(); } fl.u.uFt.value.set(me.hx, me.hz, 1 - clamp(me.hy * 1.2, 0, .6));
      me.P.forEach(function (p) { if (!p.off && p.up.length) p.up(td); }); me.P = me.P.filter(function (p) { return !p.off; }); me.X.forEach(function (p) { if (p instanceof Pet) p.up(dt); });
      camUp(); if (halo) { halo.o.visible = !!halo.on && halo.k > .01; if (halo.o.visible) { var c0 = e.cam[0], b = V(me.hx, me.hy + 1.38, me.hz), f = b.clone().sub(c0.position).normalize(); z = 3.5 + .1 * i; halo.t += dt; halo.o.position.copy(b).addScaledVector(f, 1.7); halo.o.quaternion.copy(c0.quaternion); halo.o.rotateZ(halo.t * .05); halo.o.scale.set(z, z, 1); halo.m.uniforms.uA.value = .30 * halo.k; } }
      /* 空中飄的光點、花瓣、羽毛（慢慢的）*/
      da += dt * dr[2] * (e.q > 1 ? 1 : .5); while (da > 1) { da--; e.p(rnd(-4.5, 4.5), dr[3] < 0 ? rnd(2.4, 4.6) : rnd(-.3, 1.4), rnd(-4, 2.0), rnd(-.25, .25), dr[3] * rnd(.7, 1.3), rnd(-.15, .15), rnd(3.2, 5.5), dr[1] === 5 ? rnd(.10, .17) : rnd(.05, .13), hot(pick(dr[0]), dr[1] === 5 ? .85 : 1.05), dr[1], 0, .05); }
      W.fxUp(e, dt); W.sprUp(e, dt); e.step(Math.max(dt, .0001)); e.pp.bloom = .34; e.pp.fl = 0;
    };
    me.out = function () {
      if (me.dead) return; me.dead = 1; if (SF && SF.g) { SF.g.quaternion.copy(SF.q); SF.g.position.copy(SF.p); SF.g.scale.setScalar(1); } D._rk = null; u.classList.remove('rcO'); if (X.parentNode) X.parentNode.removeChild(X); W.hush(); (me.ws || []).forEach(function (x) { if (x.parent === e.S) e.S.remove(x); }); me.X.forEach(function (x) { if (x.kill) x.kill(); }); sky.kill(); fl.kill(); vo(0); if (RC) RC.done(); (e.fxL || []).forEach(function (x) { if (x.q) { x.q = null; x.o.visible = false; } });
      pos.forEach(function (p) { h[p[0]] = p[1]; }); h.fi = fi0; h.st = st0; h.w = w0; h.root.visible = v0; h.yo = undefined; if (os0 === undefined) delete h.onSword; else h.onSword = os0; h.dress(i); if (h.tr) h.tr.cut(); if (h.jumpTo) h.jumpTo(); if (h.robe && h.robe.cp) h.robe.cp.init = 0; RK.back(e, s0); if (h.robe && h.robe.cp) h.robe.cp.o.visible = h.root.visible; D.last = 0; if (g1) D.hold = 0; else D.pause = pd0 || 0; if (g1 && W.lamp) W.lamp(e, h.x, h.y, 17); RK.got(D, i); if (D.rkGo) D.rkGo(i); if (o.done && !me.quit) o.done();
    };
    me.skip = function (t) { while (me.t < t && !me.dead) me.up(1 / 60); };   /* 量測、拍照 */
    me.len = me.end; me.up(.0001); var last = 0; me.raf = function (t) { if (D._rk !== me || D.dead || me.dead) return; requestAnimationFrame(me.raf); var dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t; me.up(dt); if (!me.dead) e.render(); }; if (!W.manual) requestAnimationFrame(me.raf); return me;
  };
  /* 任務結束的頒獎典禮（fin3.js）也用同一套：背景、石台、姿勢、武器朝哪裡、夥伴 */
  RK.C = { Sky: Sky, Floor: Floor, Lines: Lines, Pose: Pose, hands: hands, PO: PO, KN: KN, LG: LG, HIP: HIP, END: END, ST: ST, SA: SA, aimW: aimW, aimS: aimS, Pet: Pet, tex: tex, io: io, so: so, eo: eo, css: css };
})();
