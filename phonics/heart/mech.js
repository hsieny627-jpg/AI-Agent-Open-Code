/* ⛔ 2026-12-25 沒有使用：老師說機械戰神「很突兀、很奇怪、很醜陋、很難看」➜ 換成每一格正上方的小圓燈（lamp.js）。檔案留著，網頁不載入。 */
/* phonics/heart/mech.js — 機械戰神：三個分開的零件（頭 ＝ 前面的子音、心 ＝ 母音、腳 ＝ 後面的子音），2026-12-25 老師訊息 11
 * 由左到右橫著飛，跟英文字同一個方向；每一個零件站在自己那個字母的正上方。三個零件的樣子完全不一樣：
 *   頭：尖尖的頭盔、金色 V 形角、發光的眼睛　心：圓圓的能量爐、中間一顆很大的紅心　腳：兩條腿、噴火
 * HM.make(e, {h, c, f 顏色}) ➜ {g, P:{h,c,f}, kill()}；P[k] ＝ {g, on(v), pop(), at(x,y,s), step(dt), gone(v)}（on 0 ＝ 還沒裝上，只有發光的外框） */
(function () {
  'use strict';
  var U = E3.U, T = window.THREE, V = U.V, lin = U.lin, TAU = U.TAU, clamp = U.clamp, C = window.A3.C, HM = window.HM = {}, GEO = null; HM.YW = .78;
  function rot(g, o) { if (o.rx) g.rotateX(o.rx); if (o.ry) g.rotateY(o.ry); if (o.rz) g.rotateZ(o.rz); return g; }
  function b(w, h, d, x, y, z, o) { o = o || {}; return rot(C.rbox(w, h, d, o.r || .04), o).translate(x, y, z); }
  function cx(r1, r2, l, x, y, z, n) { return new T.CylinderGeometry(r1, r2, l, n || 26).rotateZ(Math.PI / 2).translate(x, y, z || 0); }   /* 橫的圓柱（r1 ＝ 左邊、r2 ＝ 右邊）*/
  function cz(r1, r2, l, x, y, z, n) { return new T.CylinderGeometry(r1, r2, l, n || 26).rotateX(Math.PI / 2).translate(x, y, z); }
  function tx(R, r, x, y, z) { return new T.TorusGeometry(R, r, 8, 30).rotateY(Math.PI / 2).translate(x, y, z || 0); }
  function tz(R, r, x, y, z) { return new T.TorusGeometry(R, r, 10, 40).translate(x, y, z); }
  function pl(p, d, bv, o) { o = o || {}; var s = new T.Shape(); p.forEach(function (q, i) { s[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); var g = new T.ExtrudeGeometry(s, { depth: Math.max(.01, d - bv * 2), bevelEnabled: bv > 0, bevelThickness: bv, bevelSize: bv, bevelOffset: -bv, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -(d - bv * 2) / 2); rot(g, o); return g.translate(o.x || 0, o.y || 0, o.z || 0); }
  function flip(g, ax) { var q = (g.index ? g.toNonIndexed() : g.clone()), p = q.attributes.position, n = q.attributes.normal, u = q.attributes.uv, i, k; for (i = 0; i < p.count; i++) { if (ax === 'z') { p.setZ(i, -p.getZ(i)); n.setZ(i, -n.getZ(i)); } else { p.setY(i, -p.getY(i)); n.setY(i, -n.getY(i)); } } for (i = 0; i < p.count; i += 3) { [p, n].forEach(function (a) { var x = a.getX(i), y = a.getY(i), z = a.getZ(i); a.setXYZ(i, a.getX(i + 2), a.getY(i + 2), a.getZ(i + 2)); a.setXYZ(i + 2, x, y, z); }); k = [u.getX(i), u.getY(i)]; u.setXY(i, u.getX(i + 2), u.getY(i + 2)); u.setXY(i + 2, k[0], k[1]); } return q; }
  function two(L, ax) { var o = []; L.forEach(function (g) { o.push(g, flip(g, ax)); }); return o; }
  /* 材質代號：a 主色裝甲、w 白裝甲、d 深色骨架、g 金色、l 發光線、e 眼睛／引擎 */
  function build() {
    var H = { a: [], w: [], d: [], g: [], l: [], e: [] }, K = { a: [], w: [], d: [], g: [], l: [], e: [] }, F = { a: [], w: [], d: [], g: [], l: [], e: [] };
    /* ── 頭（往左前方看；YW ＝ 轉多少，脖子接頭另外做、不跟著轉）── */
    H.a.push(pl([[-.44, .20], [-.44, .56], [-.14, .80], [.34, .78], [.66, .50], [.72, .04], [.54, -.34], [.10, -.46], [-.24, -.30]], .92, .13));
    H.a.push(pl([[-.70, .40], [-.60, .66], [-.36, .84], [.10, 1.02], [.62, .92], [.50, .72], [-.10, .74], [-.44, .50]], .26, .05));   /* 頭頂的稜 */
    H.a.push.apply(H.a, two([pl([[-.52, .10], [-.10, .20], [.22, .02], [.20, -.36], [.02, -.74], [-.26, -.86], [-.42, -.56]], .17, .05, { z: .47, ry: -.16 })], 'z'));   /* 兩邊的護頰 */
    H.w.push(pl([[-.78, .30], [-.68, .52], [-.44, .66], [-.30, .40], [-.52, .26]], .98, .055), pl([[-.66, -.10], [-.50, -.06], [-.30, -.20], [-.34, -.52], [-.60, -.60], [-.80, -.44], [-.78, -.22]], .52, .06), pl([[-.74, .16], [-.60, .20], [-.60, -.14], [-.82, -.20]], .15, .035));   /* 眉、面罩、鼻梁 */
    H.a.push(pl([[-.82, -.52], [-.56, -.60], [-.40, -.56], [-.44, -.84], [-.74, -.82]], .30, .045));   /* 下巴 */
    H.d.push(b(.62, .46, .80, -.30, .06, 0, { r: .08 })); [-.24, -.33, -.42].forEach(function (y, i) { H.d.push(b(.07, .032, .30 - i * .03, -.795 + i * .012, y, 0, { r: .01, rz: -.12 })); });
    H.d.push.apply(H.d, two([cz(.27, .29, .16, .26, .04, .52)], 'z'));
    H.g.push.apply(H.g, two([pl([[-.02, -.05], [.16, -.10], [1.30, .92], [1.42, 1.18], [.90, .92], [.10, .24]], .075, .026, { x: -.70, y: .50, z: .10, rx: .78, ry: -.30 }), pl([[0, -.03], [.14, -.06], [.98, .36], [.62, .36], [.08, .10]], .06, .02, { x: -.70, y: .46, z: .12, rx: 1.02, ry: -.34 }), tz(.245, .038, .26, .04, .60), pl([[-.05, -.06], [.12, -.08], [.92, .26], [.74, .34], [.02, .14]], .07, .022, { x: .28, y: .06, z: .62 })], 'z')); H.g.push(b(.14, .20, .20, -.78, .50, 0, { r: .04, rz: .3 }), pl([[-.86, -.60], [-.80, -.56], [-.72, -.80], [-.80, -.80]], .16, .02));
    H.e.push.apply(H.e, two([pl([[-.72, .17], [-.50, .27], [-.30, .25], [-.36, .09], [-.62, .055]], .30, .025, { z: .27, ry: -.12 }), cz(.105, .105, .05, .26, .04, .62, 20)], 'z')); H.l.push(b(.05, .09, .10, -.86, .50, 0, { r: .02, rz: .3 })); H.l.push.apply(H.l, two([b(.40, .032, .02, .40, .56, .47, { r: .008, rz: -.62 }), b(.30, .03, .02, -.16, -.40, .60, { r: .008, rz: -1.05, ry: -.16 })], 'z'));
    ['a', 'w', 'd', 'g', 'e', 'l'].forEach(function (k) { H[k].forEach(function (g) { g.rotateY(HM.YW); }); });
    H.d.push(cx(.25, .25, .44, .66, -.08), cx(.31, .31, .10, .60, -.08)); H.g.push(tx(.33, .048, .80, -.08)); H.l.push(tx(.27, .034, .90, -.08));
    /* ── 心（胸口＋能量爐；左邊寬是肩膀、右邊窄是腰）── */
    K.d.push(pl([[-.80, .34], [-.70, .78], [-.40, .98], [.02, .92], [.52, .62], [.80, .30], [.80, -.30], [.52, -.62], [.02, -.92], [-.40, -.98], [-.70, -.78], [-.80, -.34]], .80, .10), cx(.26, .26, 1.96, 0, 0));
    K.a.push.apply(K.a, two([pl([[-.84, .40], [-.76, .84], [-.42, 1.06], [.06, 1.00], [.60, .68], [.84, .38], [.62, .44], [.36, .62], [.0, .78], [-.36, .76], [-.60, .56]], .98, .085), pl([[-.88, .84], [-.78, 1.10], [-.42, 1.25], [.14, 1.21], [.44, 1.01], [.26, .86], [-.30, .89], [-.62, .77]], .92, .09)], 'y'));   /* 胸甲、肩甲 */
    K.w.push.apply(K.w, two([pl([[-.72, 1.04], [-.44, 1.18], [.12, 1.14], [.32, 1.01], [.06, .98], [-.40, 1.02]], 1.00, .04), pl([[-.96, .17], [-.76, .36], [-.62, .20], [-.74, .0], [-.96, 0]], .72, .05), pl([[.96, .17], [.76, .34], [.64, .18], [.74, 0], [.96, 0]], .66, .05), pl([[.22, .74], [.74, .44], [.90, .52], [.92, .66], [.36, .92]], .60, .05)], 'y'));
    var i, a; for (i = 0; i < 12; i++) { a = i / 12 * TAU; K[i % 3 ? 'd' : 'g'].push(b(.13, .10, .12, Math.cos(a) * .695, Math.sin(a) * .695, .48, { rz: a, r: .02 })); }
    K.g.push(tz(.60, .05, 0, 0, .47), tx(.31, .045, -.90, 0), tx(.31, .045, .90, 0)); K.w.push(tz(.545, .028, 0, 0, .52)); K.d.push(cz(.56, .56, .06, 0, 0, .40, 40)); K.g.push.apply(K.g, two([pl([[-.10, .02], [.62, .10], [.84, .30], [.10, .16]], .07, .022, { x: -.62, y: 1.12, z: .50 })], 'y'));
    K.l.push(tx(.275, .035, -.98, 0), tx(.275, .035, .98, 0), tz(.505, .014, 0, 0, .47)); K.l.push.apply(K.l, two([b(.46, .035, .02, -.30, .95, .475, { r: .008 }), b(.42, .035, .02, .36, .80, .505, { r: .008, rz: -.54 }), b(.05, .14, .30, .44, 1.0, .10, { r: .02, rz: -.5 })], 'y'));
    var hs = new T.Shape(); hs.moveTo(0, -.40); hs.bezierCurveTo(-.16, -.26, -.46, -.06, -.46, .16); hs.bezierCurveTo(-.46, .38, -.16, .46, 0, .22); hs.bezierCurveTo(.16, .46, .46, .38, .46, .16); hs.bezierCurveTo(.46, -.06, .16, -.26, 0, -.40); K.e.push(new T.ExtrudeGeometry(hs, { depth: .05, bevelEnabled: true, bevelThickness: .17, bevelSize: .15, bevelOffset: -.14, bevelSegments: 6, curveSegments: 18 }).scale(1.02, 1.02, 1).translate(0, -.02, .50));
    /* ── 腳（兩條腿＋大靴子，鞋底噴火）── */
    F.d.push(pl([[-.92, .30], [-.60, .50], [-.34, .50], [-.24, .2], [-.24, -.2], [-.34, -.50], [-.60, -.50], [-.92, -.30]], .62, .07)); F.g.push(tx(.31, .045, -.92, 0)); F.l.push(tx(.275, .035, -.99, 0));
    F.a.push(pl([[-.80, .22], [-.64, .62], [-.30, .64], [-.12, .32], [-.12, -.32], [-.30, -.64], [-.64, -.62], [-.80, -.22], [-.62, 0]], .74, .06)); F.w.push(pl([[-.62, .12], [-.40, .20], [-.26, 0], [-.40, -.20], [-.62, -.12]], .86, .04));
    var L = function (y, z, s) { var rz = s * .05, o = function (p, d, bv, zz) { return pl(p, d, bv, { rz: rz, x: -.02, y: y, z: z + (zz || 0) }); }, m = function (g) { return g.rotateZ(rz).translate(-.02, y, z); };
      F.d.push(m(cx(.17, .20, .50, -.08, 0)), m(cx(.22, .22, .10, -.14, 0)), m(cx(.17, .17, .30, .72, 0)), m(cx(.24, .32, .14, 1.27, 0, .04)));
      F.w.push(o([[.02, .24], [.26, .18], [.34, 0], [.26, -.18], [.02, -.24], [-.10, 0]], .74, .06)); F.g.push(o([[.10, .10], [.24, .07], [.28, 0], [.24, -.07], [.10, -.10], [.04, 0]], .84, .03));   /* 膝蓋 */
      F.a.push(o([[.22, .24], [.40, .36], [.70, .30], [.76, .16], [.76, -.16], [.70, -.30], [.40, -.36], [.22, -.24]], .60, .08), o([[.28, s * .32], [.70, s * .34], [.92, s * .64], [.44, s * .52]], .12, .035));   /* 小腿、尾翼 */
      F.w.push(o([[.42, .15], [.66, .12], [.68, -.12], [.42, -.15]], .10, .03, .31)); F.l.push(m(b(.05, .20, .02, .54, 0, .375, { r: .008 })));
      F.a.push(m(b(.36, .74, .86, .98, 0, .12, { r: .11 }))); F.w.push(m(b(.26, .60, .30, .99, 0, .50, { r: .10 })), m(b(.10, .80, .96, 1.18, 0, .12, { r: .045 }))); F.g.push(m(b(.055, .78, .94, 1.095, 0, .13, { r: .02 })), m(tx(.33, .04, 1.33, 0, .04))); F.l.push(m(b(.03, .34, .02, .92, 0, .655, { r: .008 }))); F.e.push(m(cx(.25, .25, .03, 1.335, 0, .04))); };   /* 靴子：鞋頭朝我們 */
    L(.50, .04, 1); L(-.50, -.04, -1);
    var O = {}; [['h', H, -.02], ['c', K, 0], ['f', F, -.20]].forEach(function (q) { O[q[0]] = {}; Object.keys(q[1]).forEach(function (k) { var g = q[1][k]; if (!g.length) return; g = C.merge(g).translate(q[2], 0, 0); if (/[awd]/.test(k)) C.puv(g, k === 'd' ? .55 : .42); O[q[0]][k] = g; }); O[q[0]].all = C.merge(Object.keys(O[q[0]]).map(function (k) { return O[q[0]][k]; })); });
    return O;
  }
  var HOLO = 'float f=pow(1.-clamp(vF,0.,1.),1.7);float s=.55+.45*sin(vY*46.-uT*5.);vec3 c=mix(uC,uD,f);gl_FragColor=vec4(c*(f*1.15*s+.10)*uA,0.);';
  function holo(c) { var m = E3.fxm(HOLO, { c: c, d: '#ffffff', vs: 'varying vec2 vUv;varying float vF,vY;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.);vY=position.y;vF=abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}', f0: 'varying float vF,vY;' }); m.side = T.FrontSide; return m; }
  HM.COL = { h: '#1f7bff', c: '#ff2742', f: '#1f7bff' };
  HM.make = function (e, col) {
    if (!GEO) GEO = build(); col = col || HM.COL; var G = new T.Group(), P = {}, M = { g: G, P: P, col: col }; e.S.add(G);
    ['h', 'c', 'f'].forEach(function (k) {
      var g = new T.Group(), s = new T.Group(), q = GEO[k], mt = { a: C.hull(col[k], { metal: .62, rough: .5, env: 1.15 }), w: C.hull('#b9c6e2', { metal: .5, rough: .52, env: 1.0 }), d: C.hull('#2a3450', { metal: .8, rough: .6, env: 1.0 }), g: C.metal('#f2a52e', .24), l: C.glow(k === 'c' ? '#ff5a6e' : '#59c8ff', 1.6), e: k === 'c' ? new T.MeshPhysicalMaterial({ color: lin('#e3001f'), emissive: lin('#ff0a2c'), emissiveIntensity: .3, roughness: .3, metalness: 0, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.5 }) : C.glow(k === 'h' ? '#7df3ff' : '#ffd9a0', k === 'h' ? 2.6 : 2.2) }, c0 = {};
      Object.keys(mt).forEach(function (z) { if (q[z]) { var m = new T.Mesh(q[z], mt[z]); m.frustumCulled = false; s.add(m); } c0[z] = (z === 'l' || z === 'e' && k !== 'c') ? mt[z].color.clone() : null; });
      var hm = holo(k === 'c' ? '#ff4a64' : '#3f9dff'), ho = new T.Mesh(q.all, hm); ho.frustumCulled = false; ho.renderOrder = 12; g.add(s, ho); G.add(g);
      var p = P[k] = { g: g, s: s, h: ho, k: 0, to: 0, pp: 0, has: 1, ha: 1, x: 0, y: 0, sc: 1, off: 0, mt: mt };
      p.on = function (v) { if (v && !p.to) p.pp = 1; p.to = v ? 1 : 0; }; p.pop = function () { p.pp = 1; };
      p.step = function (dt, al, t) {
        p.k += (p.to - p.k) * Math.min(1, dt * (p.to ? 5.2 : 7)); if (Math.abs(p.to - p.k) < .004) p.k = p.to; p.pp = Math.max(0, p.pp - dt * 1.7); p.ha += ((p.has ? 1 : 0) - p.ha) * Math.min(1, dt * 7); var a = al * p.ha, k1 = 1 - p.k, vis = a > .02; g.visible = vis; if (!vis) return;
        var dx = k === 'h' ? -1.5 : k === 'f' ? 1.5 : 0, dy = k === 'c' ? 1.7 : 0; s.visible = p.k > .03; s.position.set(dx * k1, dy * k1, k1 * 1.6); s.rotation.set(0, 0, (k === 'h' ? .5 : k === 'f' ? -.5 : 0) * k1); s.scale.setScalar((1 + .09 * p.pp) * Math.min(1, .25 + p.k * .8));
        ho.visible = k1 > .02 || p.pp > .3; hm.uniforms.uT.value = t; hm.uniforms.uA.value = a * (k1 * (.95 + p.pp * 2.2) + p.pp * .35 * p.k); ho.scale.setScalar(1 + .10 * p.pp * p.k); g.scale.setScalar(p.sc * (.6 + .4 * a));
        var f = (.55 + .45 * p.k + p.pp * 1.5) * (1 - .8 * (p.dim || 0)), bt = k === 'c' ? 1 + .5 * Math.pow(Math.max(0, Math.sin(t * 4.2)), 6) : 1; mt.a.emissive.copy(mt.a.color); mt.a.emissiveIntensity = .05 + p.pp * .55; mt.w.emissive.setRGB(1, 1, 1); mt.w.emissiveIntensity = p.pp * .3; if (c0.l) mt.l.color.copy(c0.l).multiplyScalar(f); if (k === 'c') { mt.e.emissiveIntensity = (.26 + p.pp * 1.7) * bt * bt * (1 - .8 * (p.dim || 0)); s.children.forEach(function (m) { if (m.material === mt.e) m.scale.setScalar(1 + (bt - 1) * .10 + p.pp * .12); }); } else if (c0.e) mt.e.color.copy(c0.e).multiplyScalar(f);
      };
    });
    M.kill = function () { e.S.remove(G); ['h', 'c', 'f'].forEach(function (k) { Object.keys(P[k].mt).forEach(function (z) { P[k].mt[z].dispose(); }); P[k].h.material.dispose(); }); };
    return M;
  };
})();
