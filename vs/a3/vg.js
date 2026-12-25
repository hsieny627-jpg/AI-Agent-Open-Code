/* vs/a3/vg.js — 戰甲（第一百五十次；左右對戰「機甲組裝」）。模型 ＝ o/vg.bin（tools/sculpt.py vg）
   C.vg(g, gs, {k:0 左｜1 右, sc, x, y, z, ry}) ➜ 骨架＋8 組裝甲，一組一組裝上去；會走動作、噴射、出拳、拿大劍、被打、炸開、再組回來。 */
(function () {
  'use strict';
  var C = A3.C, U = E3.U, T = window.THREE, V = U.V, lin = U.lin, rnd = U.rnd, clamp = U.clamp, lerp = U.lerp, ss = U.ss, eo = U.eo, ei = U.ei, TAU = U.TAU;
  /* 顏色：sk 前半 ＝ 深色骨架、後半 ＝ 主色裝甲；ho ＝ 第二色裝甲 */
  C.VP = [
    { sk: ['#05070b', '#10151c', '#232b36', '#04113a', '#0c2a78', '#2f63c4'], ho: ['#343e4e', '#7f8da2', '#c3cfde'], hg: 0, hc: '#000000', go: '#aebfd6', bo: ['#3a4454', '#8e9cb0'], mo: ['#0a1a4a', '#2a6ae0'], ey: ['#16c4ff', '#5fe6ff', '#eaffff'], sh: '#020409', sm: .55, sr: .40, ei: 2.2, env: 1.0, rc: '#8fd0ff', rk: .07 },
    { sk: ['#070606', '#151113', '#2a2326', '#2c0306', '#6e0a0d', '#b83022'], ho: ['#0d0e12', '#2a2d35', '#6e7480'], hg: 0, hc: '#000000', go: '#eab552', bo: ['#3c3430', '#a08c78'], mo: ['#3a0406', '#c8201a'], ey: ['#ff7a10', '#ffb040', '#fff2d8'], sh: '#060203', sm: .55, sr: .40, ei: 2.2, env: 1.0, rc: '#ffc08a', rk: .07 }
  ];
  /* 鋼板：一面一個顏色（微微不同）、細的刻線、刮痕；不會有一塊一塊的髒污，看起來才不像黏土 */
  var PNV = 'vec3 aN=abs(vNq);vec2 p0=aN.x>max(aN.y,aN.z)?vOq.zy:(aN.y>aN.z?vOq.xz:vOq.xy);float g0=texture2D(uN,p0*2.3+vNq.xy*.37).g,g1=texture2D(uN,p0*.55+vNq.yz*.61).r,gQ=.36+.18*g0+.16*g1;vec2 pq=p0*2.6+vNq.xy*1.7;float ry=floor(pq.y),h1=fract(sin(ry*12.99+2.1)*43758.5),X=pq.x*(.5+.4*h1)+h1*7.,bx=floor(X+.5),by=floor(pq.y+.5),h2=fract(sin(bx*78.2+ry*37.7)*43758.5),h3=fract(sin(by*91.7+floor(X*.8)*17.3)*43758.5);vec2 fw=fwidth(pq)*vec2(.5+.4*h1,1.)*.9+.005;float ar=step(.16,vMapUv.x)*step(vMapUv.x,.61),pl=max(smoothstep(fw.x*1.7,fw.x*.4,abs(X-bx))*step(.60,h2),smoothstep(fw.y*1.7,fw.y*.4,abs(pq.y-by))*step(.55,h3))*smoothstep(34.,14.,vViewPosition.z)*ar;float sA=texture2D(uN,vec2(p0.x*.42+p0.y*.30,p0.y*4.6-p0.x*1.7)).r,sB=texture2D(uN,vec2(p0.x*3.9+p0.y*2.3,p0.y*.33-p0.x*.21)).r,sC=max(smoothstep(.68,.92,sA),smoothstep(.74,.95,sB))*step(vMapUv.x,.76)*smoothstep(26.,8.,vViewPosition.z),tn=fract(sin(dot(floor(vNq*7.+.5),vec3(12.7,78.2,37.7)))*43758.5);diffuseColor.rgb*=(.72+.55*gQ)*(1.-.60*pl)*(.86+.26*tn*ar);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.36,.40),sC*.18);diffuseColor.rgb*=1.-.97*smoothstep(0.,.42,uHt);';
  function plate(b, u) { var m = C.skin(b, u, 0), f0 = m.onBeforeCompile; m.onBeforeCompile = function (h) { f0(h); h.vertexShader = 'varying vec3 vNq;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvNq=normal;'); h.uniforms.uHt = u.uHt; h.fragmentShader = 'varying vec3 vNq;\nuniform float uHt;\n' + h.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n' + PNV).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat hq=uHt*(.74+.50*g1);totalEmissiveRadiance+=vec3(1.,.07+.46*hq,.015+.22*hq*hq)*hq*hq*2.1;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*(.62+.9*gQ)+pl*.3-.14*sC,.16,1.);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);vec3 r1=cross(sY,normal),r2=cross(normal,sX);float dt=dot(sX,r1),hB=-(pl*.006+sC*.003);vec2 dH=vec2(dFdx(hB),dFdy(hB));normal=normalize(abs(dt)*normal-sign(dt)*(dH.x*r1+dH.y*r2));}'); }; m.clearcoat = .16; m.clearcoatRoughness = .38; m.customProgramCacheKey = function () { return 'vgp'; }; return m; }
  /* 同一組顏色只畫一次貼圖，8 組裝甲共用（每一組自己燒紅、自己消散）*/
  function mat(P, u) { var b = P._t, m = plate(b ? new T.MeshPhysicalMaterial({ map: b.map, emissiveMap: b.emissiveMap, emissive: new T.Color(1, 1, 1), emissiveIntensity: b.emissiveIntensity, metalnessMap: b.metalnessMap, roughnessMap: b.roughnessMap, metalness: 1, roughness: 1, envMapIntensity: b.envMapIntensity }) : C.pal(P), u); if (!b) P._t = m; return m; }
  C.vgm = function (P) { var u = mku(P); return { m: mat(P, u), u: u }; };                                        /* 同一種鋼板材質，換別的顏色（機械手臂、後面的機甲）*/
  function mku(P) { return { uRc: { value: lin(P.rc) }, uRk: { value: P.rk }, uDi: { value: 0 }, uDc: { value: lin('#ffb060') }, uPu: { value: new T.Vector4(-99, -99, -99, -99) }, uT: { value: 0 }, uFl: { value: 0 }, uHt: { value: 0 } }; }

  /* 動作：每個關節的角度（右、左）；lx 往前彎、tw 轉腰、lz 歪、hd 頭[點頭,轉頭] */
  var Z = C.VZ = {
    idle: { sR: [-.08, 0, .15], eR: -.34, sL: [-.04, 0, .15], eL: -.30, hR: [-.07, .06], kR: .15, hL: [.10, .06], kL: .10, lx: .03, tw: -.06, lz: 0, hd: [0, .10] },
    ready: { sR: [-.62, 0, .34], eR: -1.42, sL: [-.98, 0, .24], eL: -1.20, hR: [.26, .12], kR: .42, hL: [-.42, .10], kL: .62, lx: .17, tw: -.34, lz: 0, hd: [-.08, .26] },
    wind: { sR: [.72, 0, .42], eR: -1.86, sL: [-1.22, 0, .10], eL: -.72, hR: [.42, .12], kR: .62, hL: [-.72, .08], kL: 1.02, lx: .16, tw: -.86, lz: 0, hd: [-.06, .66] },
    punch: { sR: [-1.66, 0, .04], eR: -.05, sL: [.60, 0, .40], eL: -1.70, hR: [-.98, .06], kR: 1.02, hL: [.58, .10], kL: .30, lx: .40, tw: .62, lz: 0, hd: [-.30, -.44] },
    dash: { sR: [.70, 0, .46], eR: -.95, sL: [.66, 0, .50], eL: -.80, hR: [.34, .05], kR: .66, hL: [.66, .05], kL: .78, lx: .78, tw: -.30, lz: 0, hd: [-.62, .22] },
    raise: { sR: [-2.95, 0, -.10], eR: -.42, sL: [-2.82, 0, -.34], eL: -.62, hR: [.20, .10], kR: .30, hL: [-.55, .10], kL: .95, lx: -.22, tw: -.10, lz: 0, hd: [.10, .06] },
    slash: { sR: [-.88, 0, -.22], eR: -.12, sL: [-.96, 0, -.52], eL: -.34, hR: [-1.02, .10], kR: 1.16, hL: [.46, .10], kL: .52, lx: .62, tw: .22, lz: 0, hd: [-.34, -.10] },
    crouch: { sR: [.62, 0, .34], eR: -1.70, sL: [-.70, 0, .30], eL: -1.10, hR: [-1.10, .16], kR: 1.72, hL: [-.72, .16], kL: 1.70, lx: .56, tw: -.62, lz: 0, hd: [-.42, .46] },
    upper: { sR: [-2.72, 0, .02], eR: -.34, sL: [.46, 0, .42], eL: -1.50, hR: [-.86, .06], kR: 1.20, hL: [.42, .08], kL: .30, lx: -.24, tw: .56, lz: 0, hd: [-.34, -.40] },
    stomp: { sR: [.20, 0, .52], eR: -1.10, sL: [-.60, 0, .46], eL: -1.0, hR: [-1.45, .08], kR: 1.60, hL: [.06, .06], kL: .14, lx: .04, tw: -.10, lz: -.06, hd: [0, .10] },
    fire: { sR: [-1.52, 0, .05], eR: -.06, sL: [-.62, 0, .34], eL: -1.30, hR: [-.40, .12], kR: .52, hL: [.34, .10], kL: .40, lx: .10, tw: .34, lz: 0, hd: [-.04, -.30] },
    chest: { sR: [.46, 0, .72], eR: -1.05, sL: [.46, 0, .72], eL: -1.05, hR: [-.22, .12], kR: .40, hL: [.24, .12], kL: .34, lx: -.14, tw: 0, lz: 0, hd: [.12, 0] },
    hurt: { sR: [-.70, 0, .92], eR: -.60, sL: [-.52, 0, .96], eL: -.44, hR: [-.34, .12], kR: .74, hL: [-.10, .12], kL: .60, lx: -.42, tw: .30, lz: .10, hd: [-.42, .20] },
    win: { sR: [-2.92, 0, .16], eR: -.22, sL: [.12, 0, .56], eL: -1.62, hR: [-.10, .10], kR: .16, hL: [.10, .10], kL: .12, lx: -.10, tw: .10, lz: 0, hd: [-.22, 0] },
    kneel: { sR: [-.42, 0, .14], eR: -.72, sL: [-.30, 0, .10], eL: -.40, hR: [-1.52, .12], kR: 1.58, hL: [.02, .10], kL: 1.52, lx: .56, tw: .10, lz: 0, hd: [.52, 0] }
  };
  var KS = ['sR', 'eR', 'sL', 'eL', 'hR', 'kR', 'hL', 'kL', 'lx', 'tw', 'lz', 'hd'];
  function cp(p) { var o = {}; KS.forEach(function (k) { o[k] = p[k].slice ? p[k].slice() : p[k]; }); return o; }

  C.vg = function (g, gs, o) {
    var e = g.e, P = C.VP[o.k], U0 = mku(P), m0 = mat(P, U0), G = new T.Group(), J = {}, AR = [], all = [], i;
    /* 還沒裝的裝甲 ＝ 藍色全像；下一組會亮 */
    var hs = 'float s=.5+.5*sin(vP.y*30.-uT*6.),f=pow(vF,1.6);float b=smoothstep(.06,.0,abs(fract(vP.y*.42-uT*.55)-.5));gl_FragColor=vec4(uC*(f*1.35+.07+.07*s+b*.55)*uA,0.);', hv = 'varying float vF;varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;vec4 mv=modelViewMatrix*vec4(position,1.);vF=1.-abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}', HM = [0, 1].map(function () { var m = E3.fxm(hs, { c: o.hc || '#48c8ff', vs: hv, f0: 'varying float vF;varying vec3 vP;' }); m.side = T.FrontSide; return m; });
    function piv(n, par, x, y, z, mir) { var q = new T.Group(); q.A = [x, y, z]; q.position.set(x - par.A[0], y - par.A[1], z - par.A[2]); q.p0 = q.position.clone(); if (mir) q.scale.x = -1; par.add(q); J[n] = q; return q; }
    function put(i, q, m, ro) { var M = new T.Mesh(gs[i], m); M.position.set(-q.A[0], -q.A[1], -q.A[2]); M.p0 = M.position.clone(); M.castShadow = M.receiveShadow = ro === undefined; if (ro !== undefined) M.renderOrder = ro; M.frustumCulled = false; q.add(M); return M; }
    G.A = [0, 0, 0]; var R = piv('R', G, 0, 1.5, 0), B = piv('B', R, 0, 1.55, 0), HD = piv('HD', B, 0, 2.52, .01), MB = piv('MB', B, 0, 1.55, 0, 1), ML = piv('ML', R, 0, 1.5, 0, 1);
    [['R', B, R], ['L', MB, ML]].forEach(function (k) { var n = k[0], S = piv('s' + n, k[1], .665, 2.30, -.02), E = piv('e' + n, S, .80, 1.785, -.04), H = piv('h' + n, k[2], .245, 1.50, 0), K = piv('k' + n, H, .30, .82, .03); piv('p' + n, k[1], .62, 2.34, -.02); piv('f' + n, E, .868, 1.245, .045); piv('n' + n, k[1], .222, 1.735, -.515); all.push(put(1, S, m0), put(2, E, m0), put(3, H, m0), put(4, K, m0)); });
    all.push(put(0, B, m0));
    [[[9, 'hR', 1, .1, .6], [10, 'kR', .9, -.1, 1]], [[9, 'hL', 1, .1, .6], [10, 'kL', .9, -.1, 1]], [[6, 'B', 0, -.3, 1.3]], [[5, 'B', 0, .15, 1.5]], [[7, 'pR', 1.2, .6, 0], [8, 'eR', 1.3, -.2, .3]], [[7, 'pL', 1.2, .6, 0], [8, 'eL', 1.3, -.2, .3]], [[12, 'B', 0, .5, -1.6]], [[11, 'HD', 0, 1.3, .15]]].forEach(function (L) { var u = mku(P), m = mat(P, u); AR.push({ u: u, m: m, on: 0, k: 0, ht: 0, dl: 0, L: L.map(function (q) { var a = put(q[0], J[q[1]], m), h = put(q[0], J[q[1]], HM[0], 7); a.visible = false; return { a: a, h: h, d: V(q[2], q[3], q[4]), j: J[q[1]], r: V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)), c: null }; }) }); });
    AR.forEach(function (q) { q.L.forEach(function (p) { p.a.geometry.computeBoundingBox(); p.c = p.a.geometry.boundingBox.getCenter(V()); if (p.a.geometry === gs[6]) p.c.z = .16; if (p.a.geometry === gs[5]) p.c.z = .24; }); });
    /* 胸口的核心：會流動的能量；裝得愈多愈亮 */
    var CR = E3.fxm('vec2 q=(vUv-.5)*2.;float r=length(q),a=atan(q.y,q.x);float n=texture2D(uN,vec2(a*.318+.32/(r+.22)-uT*.6,r*.6-uT*.35)).r*.62+texture2D(uN,vec2(a*.637-uT*.45,r*1.4+uT*.5)).b*.5;float h=n*(1.25-r*.6)+smoothstep(.62,.0,r)*(.35+.75*uK);vec3 c=mix(uD*.55,uC,smoothstep(.34,.86,h));c=mix(c,vec3(1.35),smoothstep(.95,1.45,h));gl_FragColor=vec4(c*(.75+.9*uK)*uA,1.);', { c: P.ey[1], d: P.ey[0], nb: 1 }), CM = new T.Mesh(new T.CircleGeometry(.116, 6), CR); CM.position.set(0, .615, .132); CM.renderOrder = 6; J.B.add(CM);
    /* 電漿大劍（拿在右手）*/
    var SW = new T.Group(), SG = new T.Group(), hl = new T.Mesh(gs[13], m0); hl.castShadow = true; hl.frustumCulled = false; SG.add(hl); SW.add(SG); SG.rotation.x = Math.PI / 2; J.fR.add(SW); SW.visible = false;
    var bl = E3.fxm('float x=abs(vUv.x-.5)*2.,y=vUv.y;float n=texture2D(uN,vec2(vUv.x*.6,y*.9-uT*2.4)).b*.6+texture2D(uN,vec2(vUv.x*1.7+.4,y*2.1-uT*4.2)).g*.4;float w=mix(.50,.40,y)*smoothstep(1.02,.90,y+x*.10);float k=smoothstep(w,w*.35,x+(n-.5)*.16);float g=exp(-pow(max(0.,x-w*.5)*3.4,2.))*smoothstep(1.,.86,y)*smoothstep(0.,.05,y);vec3 c=mix(uD*1.4,uC*1.5,k);c=mix(c,vec3(1.7),smoothstep(.55,1.,k*(.6+.7*n))*step(x,w*.62));float a=max(k,g*.42)*step(y,uK);gl_FragColor=vec4(c*a*uA,a*uA*.55);', { c: P.ey[1], d: P.ey[0], nb: 1 }); bl.blending = T.CustomBlending; bl.blendSrc = T.OneFactor; bl.blendDst = T.OneMinusSrcAlphaFactor;
    [0, 1].forEach(function (i) { var q = new T.Mesh(new T.PlaneGeometry(i ? .34 : .62, 2.55), bl); q.position.y = .34 + 1.275; q.rotation.y = i * Math.PI / 2; q.renderOrder = 39; q.frustumCulled = false; SG.add(q); });
    /* 飛出去的拳頭 */
    var FG = new T.Group(), FM = new T.Group(), f1 = new T.Mesh(gs[2], m0), f2 = new T.Mesh(gs[8], AR[4].m); [f1, f2].forEach(function (q) { q.position.set(-.86, -1.42, 0); q.frustumCulled = false; q.castShadow = true; FM.add(q); }); FM.rotation.x = -Math.PI / 2; FG.add(FM); FG.visible = false; e.S.add(FG); e.S.add(G);
    var fl = [0, 1, 2].map(function () { return C.flame(g, P.ey[2], P.ey[0]); });
    var M = { g: G, J: J, A: AR, m0: m0, u0: U0, P: P, k: o.k, sc: o.sc || 1.8, x: o.x || 0, y: o.y || 0, z: o.z || 0, ry: o.ry || 0, rx: 0, rz: 0, lift: 0, eye: 1, fl: 0, nx: [], c: cp(Z.idle), T: Z.idle, rt: 7, Q: [], bk: 0, jet: 0, jt: 0, sw: 0, sa: Math.PI / 2, air: 0, jx: 0, jv: 0, hol: 1, fist: 0, sg: 1 };
    M.pose = function (n, rt) { M.T = typeof n === 'string' ? Z[n] : n; M.rt = rt || 9; };
    /* 一連串動作：[[秒, 動作, 多快], …]（世界時間，慢動作時跟著慢）*/
    M.act = function (L) { M.Q = L.map(function (q) { return { t: q[0], n: q[1], r: q[2] }; }); };
    M.jolt = function (k) { M.jv += k; };
    /* 一組裝甲從外面飛過來裝好（dl ＝ 等幾秒）；裝好時 cb(世界位置) */
    M.put = function (i, dl, cb) { var a = AR[i]; if (a.on) return; a.on = 1; a.k = 0; a.dl = dl || 0; a.ht = 1.6; a.cb = cb; a.ld = 0; };
    M.at = function (i) { var p = AR[i].L[0]; G.updateMatrixWorld(true); return p.j.localToWorld(V().copy(p.c).sub(V(p.j.A[0], p.j.A[1], p.j.A[2]))); };
    M.w = function (n, x, y, z) { G.updateMatrixWorld(true); return J[n].localToWorld(V(x || 0, y || 0, z || 0)); };
    M.mid = function (k) { return V(M.x, M.y + (k === undefined ? 2.1 : k) * M.sc, M.z); };
    M.core = function () { return M.w('B', 0, .615, .30); };
    /* 打完：裝甲過熱彈開 */
    M.eject = function () { AR.forEach(function (a, i) { if (!a.on) return; a.on = 2; a.k = 0; a.dl = i * .03; a.ht = 0; }); };
    M.clear = function () { AR.forEach(function (a) { a.on = 0; a.k = 0; a.ht = 0; a.u.uDi.value = 0; }); };
    M.full = function () { AR.forEach(function (a) { a.on = 1; a.k = 1; a.ld = 1; a.ht = 0; a.dl = 0; a.u.uDi.value = 0; }); };
    M.n = function () { return AR.filter(function (a) { return a.on === 1; }).length; };
    /* 炸開（v ＝ 0 完整 ➜ 1 全部飛散）；倒過來放 ＝ 組回來 */
    var BO = [['sR', 1.5, 1.1, .5], ['sL', 1.4, 1.4, .3], ['hR', .9, .5, .9], ['hL', 1.0, .7, .5], ['HD', .3, 2.0, .5], ['pR', 1.9, 1.9, -.2], ['pL', 1.7, 2.1, .2], ['kR', .5, .4, .8], ['kL', .6, .2, .7], ['eR', .8, .5, .6], ['eL', .7, .9, .4]];
    M.brk = function (v) { M.bk = v; };
    M.show = function (v) { G.visible = !!v; };
    var tm = V(), sc3 = V();
    M.up = function (dt) {
      var t = e.t, c = M.c, q, k, i, r, a, ex, b = M.bk;
      while (M.Q.length) { M.Q[0].t -= dt; if (M.Q[0].t > 0) break; q = M.Q.shift(); M.pose(q.n, q.r); }
      r = 1 - Math.exp(-dt * M.rt); KS.forEach(function (n) { var z = M.T[n], y = c[n]; if (y.length) for (var i = 0; i < y.length; i++) y[i] += (z[i] - y[i]) * r; else c[n] += (z - y) * r; });
      M.jv += (-M.jx * 210 - M.jv * 15) * dt; M.jx += M.jv * dt; M.fl = Math.max(0, M.fl - dt * 3.4);
      var br = Math.sin(t * 1.7 + o.k * 2) * (1 - b), gd = Math.max(.68 * Math.cos(c.hR[0]) + .70 * Math.cos(c.hR[0] + c.kR), .68 * Math.cos(c.hL[0]) + .70 * Math.cos(c.hL[0] + c.kL)) + .12;
      G.position.set(M.x, M.y, M.z); G.scale.setScalar(M.sc); G.rotation.y = M.ry; R.position.y = (M.air ? 1.5 : Math.min(1.5, gd)) + M.lift + br * .006 - Math.abs(M.jx) * .10; R.rotation.set(M.rx, 0, M.rz);
      B.rotation.set(c.lx + M.jx * -.55 + br * .012, c.tw, c.lz); HD.rotation.set(c.hd[0] - M.jx * .4, c.hd[1], 0);
      [['R', 1], ['L', -1]].forEach(function (w) { var n = w[0], s = c['s' + n], h = c['h' + n]; J['s' + n].rotation.set(s[0] + br * .02 + M.jx * .5, s[1], s[2] + br * .012); J['p' + n].rotation.set(s[0] * .30, 0, Math.min(.5, s[2] * .5 + Math.max(0, -s[0] - 1.2) * .30)); J['e' + n].rotation.x = c['e' + n] - br * .02; J['h' + n].rotation.set(h[0] - (w[1] > 0 ? 0 : 0), 0, h[1]); J['k' + n].rotation.x = c['k' + n]; });
      /* 炸開 */
      if (b > 0 || M._b) { M._b = b; var z = b * (2 - b), y = -b * b * 1.5; BO.forEach(function (w, i) { var j = J[w[0]]; j.position.set(j.p0.x + w[1] * z, j.p0.y + w[2] * z + y * (j === J.HD ? 1 : .7), j.p0.z + w[3] * z); if (b > 0) { j.rotation.x += z * (3 + i % 3 * 1.7) * (i % 2 ? -1 : 1); j.rotation.z += z * (2 + i % 4) * (i % 3 ? 1 : -1); } }); B.position.y = B.p0.y - b * .75; B.rotation.x += b * .8; R.position.y -= b * .25; }
      U0.uT.value = t; U0.uFl.value = M.fl; CR.uniforms.uT.value = t; CR.uniforms.uK.value += ((M.cg === undefined ? M.n() / 8 : M.cg) - CR.uniforms.uK.value) * Math.min(1, dt * 6); CR.uniforms.uA.value = M.eye; CM.visible = b < .05 && M.eye > .02; m0.emissiveIntensity = P.ei * M.eye * (.84 + .16 * Math.sin(t * 3.3));
      for (i = 0; i < 8; i++) { a = AR[i]; a.u.uT.value = t; if (a.dl > 0) { a.dl -= dt; k = 0; } else if (a.on) { a.k = Math.min(1, a.k + dt / (a.on === 2 ? .62 : .30)); k = a.k; }
        if (a.on === 1) { ex = a.dl > 0 ? 1.35 : 1 - ei(k); a.u.uDi.value = a.dl > 0 ? 1 : ss(.55, 0, k); if (k >= 1 && !a.ld) { a.ld = 1; a.ht = 1.7; M.jolt(i === 6 ? 1.6 : 2.6); if (a.cb) a.cb(M.at(i), i); } } else if (a.on === 2) { ex = a.dl > 0 ? 0 : eo(k) * 1.15; a.u.uDi.value = ss(.35, 1, k); if (k >= 1) { a.on = 0; a.u.uDi.value = 0; } } else ex = 0;
        a.ht = Math.max(0, a.ht - dt * (a.ld ? 1.5 : .2)); a.u.uHt.value = a.on === 1 ? Math.min(1, a.ht / 1.7) : 0; if (a.on === 2) { a.u.uRc.value.copy(lin(o.hc || '#9fdcff')); a.u.uFl.value = .12 + .30 * k; a.u.uRk.value = .5; } else { a.u.uRc.value.copy(U0.uRc.value); a.u.uFl.value = M.fl; a.u.uRk.value = P.rk; } a.m.emissiveIntensity = m0.emissiveIntensity * (a.on === 2 ? .3 : 1);
        a.L.forEach(function (p) { p.a.visible = !!a.on && !(a.on === 1 && a.dl > 0) && !(M.fist && p.a.geometry === gs[8] && p.j === (M.fist > 0 ? J.eR : J.eL)); p.a.position.copy(p.a.p0).addScaledVector(p.d, ex * .62); if (ex > .001) { p.a.rotation.set(p.r.x * ex * .5, p.r.y * ex * .7, p.r.z * ex * .5); if (a.on === 2) p.a.position.y -= k * k * .8; } else p.a.rotation.set(0, 0, 0); p.h.visible = !a.on && M.hol > .02 && b < .01; p.h.material = HM[M.nx.indexOf(i) >= 0 ? 1 : 0]; }); }
      HM[0].uniforms.uT.value = HM[1].uniforms.uT.value = t; HM[0].uniforms.uA.value = .30 * M.hol; HM[1].uniforms.uA.value = (1.05 + .55 * Math.sin(t * 7)) * M.hol;
      all[1].visible = !(M.fist > 0); all[5].visible = !(M.fist < 0);
      SW.visible = M.sw > .01; SG.rotation.x = M.sa; bl.uniforms.uK.value = eo(clamp(M.sw, 0, 1)); bl.uniforms.uA.value = 1; bl.uniforms.uT.value = t;
      /* 噴射火（背包兩個、需要時手肘一個）*/
      M.jt += ((M.jet || 0) - M.jt) * (1 - Math.exp(-dt * 12)); if (M.jt > .02 && AR[6].on) { var bq = tm.set(0, -1, -.42); ['nR', 'nL'].forEach(function (n, i) { var A0 = M.w(n, 0, 0, 0), D = V().copy(bq).applyQuaternion(J.B.getWorldQuaternion(new T.Quaternion())).normalize(); fl[i].aim(A0, V().copy(A0).addScaledVector(D, (1.1 + .25 * Math.sin(t * 60 + i)) * M.sc * M.jt), .20 * M.sc * (.6 + .4 * M.jt)); fl[i].v(1, Math.min(1, M.jt * 1.3)); }); } else { fl[0].v(0, 0); fl[1].v(0, 0); }
    };
    /* 火箭拳：side 1 右｜-1 左；飛到 to ➜ hit() ➜ 飛回來 */
    M.shoot = function (side, to, hit, sec) { var n = side > 0 ? 'eR' : 'eL', a = M.w(n, side > 0 ? .06 : .06, -.36, .03), S = sec || .30, L = V(), D = V(), st = 0; M.fist = side; f2.material = AR[side > 0 ? 4 : 5].m; f2.visible = AR[side > 0 ? 4 : 5].on === 1; FM.scale.x = side; FG.visible = true; FG.scale.setScalar(M.sc * 1.12);
      var put = function (p, d, bk) { FG.position.copy(p); FG.lookAt(tm.copy(p).add(d)); FG.rotateZ(e.t * 9 * (bk ? 0 : 1)); var q = V().copy(d).multiplyScalar(-1); fl[2].aim(V().copy(p).addScaledVector(q, .42 * M.sc), V().copy(p).addScaledVector(q, 2.2 * M.sc), .17 * M.sc); fl[2].v(1, bk ? .5 : 1); };
      g.anim('fist' + o.k, S, function (v) { L.lerpVectors(a, to, ei(v)); L.y += Math.sin(v * Math.PI) * .5; D.copy(to).sub(a).normalize(); put(L, D, 0); if (Math.random() < .8) e.p(L.x, L.y, L.z, rnd(-1, 1), rnd(-.5, 1), rnd(-1, 1), .5, .5, lin('#6a7078').multiplyScalar(.5), 2, 0, 2); }, function () { if (hit) hit(to); var b = V().copy(to); g.anim('fisb' + o.k, S * 1.25, function (v) { var h = M.w(n, .06, -.36, .03); L.lerpVectors(b, h, U.ss(0, 1, v)); L.y += Math.sin(v * Math.PI) * .7; put(L, D, 1); }, function () { M.fist = 0; FG.visible = false; fl[2].v(0, 0); M.jolt(1.6); if (hit) e.sparks(M.w(n, .06, -.2, 0), 10, 3, '#ffd890', .05); }, 1); }, 1); };
    M.stopFist = function () { M.fist = 0; FG.visible = false; fl[2].v(0, 0); g.stopA('fist' + o.k); g.stopA('fisb' + o.k); };
    M.home = function () { M.x = o.x; M.y = o.y || 0; M.z = o.z || 0; M.ry = o.ry || 0; M.rx = M.rz = M.lift = M.jet = M.sw = M.air = M.bk = 0; M.eye = 1; M.Q = []; };
    M.sg = SG; M.o = o; return M;
  };
})();
