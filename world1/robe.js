/* world1/robe.js — 位階戰袍（老師的 42～45 號圖做成的立體戰袍）：換上／脫下；主角的頭、臉、頭髮、手都照舊，全部動作都能用
   檔案：world1/rb/<名字>.bin（形狀、綁在哪根骨頭）、c.webp（顏色）、m.webp（金屬、亮度、發光）、k.webp（披風，缺口透明）；做法 world1/_robe.py。放在 cape.js 後面（要用 W.Cape）。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, HP = W.Hero.prototype, RB = {}, DIR = W.HDIR.replace(/h\/$/, 'rb/');
  function pic(u, f) { var i = new Image(); i.onload = function () { var t = new T.Texture(i); t.colorSpace = T.NoColorSpace; t.anisotropy = 4; t.premultiplyAlpha = false; t.flipY = false; t.needsUpdate = true; f(t); }; i.onerror = function () { E3.fail = (E3.fail || 0) + 1; }; i.src = u; }
  /* 讀檔（同一件只讀一次）。d.g ＝ 形狀用哪一件的、d.t ＝ 顏色用哪一件的（沒寫 ＝ 自己的）；沒有披風 ➜ 不讀 k */
  function load(n, cb) {
    var c = RB[n], d = W.ROBES[n]; if (c) { if (c.ok) cb(c); else c.w.push(cb); return; } c = RB[n] = { w: [cb], t: {} }; var TX = ['c', 'm'].concat(d.cape ? ['k'] : []), k = TX.length + 1, fin = function () { if (--k) return; c.ok = 1; c.w.forEach(function (f) { f(c); }); c.w = []; };
    TX.forEach(function (q) { pic(DIR + (d.t || n) + q + '.webp', function (t) { c.t[q] = t; fin(); }); });
    fetch(DIR + (d.g || n) + '.bin').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) {
      var l = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, l))), a = 4 + l, m = h.n, g = new T.BufferGeometry(), u = new Uint16Array(b.slice(a, a + m * 6)), P = new Float32Array(m * 3), i; for (i = 0; i < m * 3; i++) P[i] = h.lo[i % 3] + u[i] / 65535 * h.sz[i % 3]; a += m * 6;
      g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(b.slice(a, a + m * 4)), 2, true)); a += m * 4; g.setAttribute('normal', new T.BufferAttribute(new Int8Array(b.slice(a, a + m * 4)), 4, true)); a += m * 4; g.setAttribute('skinIndex', new T.BufferAttribute(new Uint8Array(b.slice(a, a + m * 4)), 4)); a += m * 4; g.setAttribute('skinWeight', new T.BufferAttribute(new Uint8Array(b.slice(a, a + m * 4)), 4, true)); a += m * 4; g.setAttribute('aX', new T.BufferAttribute(new Uint8Array(b.slice(a, a + m * 2)), 2, true)); a += m * 2; g.setIndex(new T.BufferAttribute(new Uint16Array(b.slice(a, a + h.t * 6)), 1)); parts(g, P, m); c.g = g; c.h = h; fin(); }).catch(function () { E3.fail = (E3.fail || 0) + 1; });
  }
  W.robeLoad = load;
  /* 一塊一塊分開（升階典禮：鎧甲一片一片飛過來裝上去）：點連在一起的 ＝ 同一塊。aP ＝ [這一塊的中心 x y z, 先後]：0～.8 鎧甲（腳先、頭最後）、1 皇冠、2 貼身的布（由下往上換）*/
  function parts(g, P, m) {
    var U = new Int32Array(m), I = g.index.array, M = new Map(), i, k, r, c, C = {}, A = new Float32Array(m * 4), f = function (x) { while (U[x] !== x) x = U[x] = U[U[x]]; return x; }; for (i = 0; i < m; i++) U[i] = i;
    for (i = 0; i < m; i++) { k = Math.round((P[i * 3] + 2) * 2e3) * 1e8 + Math.round((P[i * 3 + 1] + 1) * 2e3) * 1e4 + Math.round((P[i * 3 + 2] + 2) * 2e3); r = M.get(k); if (r === undefined) M.set(k, i); else U[f(i)] = f(r); } for (i = 0; i < I.length; i += 3) { U[f(I[i])] = f(I[i + 1]); U[f(I[i + 1])] = f(I[i + 2]); }
    for (i = 0; i < m; i++) { r = f(i); c = C[r] = C[r] || { n: 0, a: [9, 9, 9], b: [-9, -9, -9] }; c.n++; for (k = 0; k < 3; k++) { c.a[k] = Math.min(c.a[k], P[i * 3 + k]); c.b[k] = Math.max(c.b[k], P[i * 3 + k]); } }
    for (i = 0; i < m; i++) { c = C[f(i)]; if (!c.o) { c.o = [0, 1, 2].map(function (q) { return (c.a[q] + c.b[q]) / 2; }); k = c.b[1] - c.a[1]; c.w = c.o[1] > 1.70 ? 1 : k > .32 && c.n > 500 ? 2 : Math.max(0, Math.min(.8, (c.o[1] - .05) / 1.62 * .8)); } A[i * 4] = c.o[0]; A[i * 4 + 1] = c.o[1]; A[i * 4 + 2] = c.o[2]; A[i * 4 + 3] = c.w; }
    g.setAttribute('aP', new T.BufferAttribute(A, 4));
  }
  /* 飛過來裝上去：uBd 0 ➜ 1.15 ＝ 還沒有 ➜ 全部裝好；uCr ＝ 皇冠（0 沒有 ➜ 1 戴好）。平常 9 和 1 */
  var BV = 'attribute vec4 aP;uniform float uBd,uCr;varying vec2 vBd;\n', BC = 'vBd=vec2(1.,-9.);if(aP.w>1.9)vBd.y=position.y;else{float bk=aP.w>.99?uCr:clamp((uBd-aP.w)/.32,0.,1.),be=1.-pow(1.-bk,3.);if(bk<.999){vec3 bc=aP.xyz,bq=transformed-bc;if(aP.w>.99)transformed.y+=(1.-be)*.80;else{vec3 bd=normalize(vec3(bc.x,(bc.y-1.05)*.45,bc.z*1.3+.04));float ba=(1.-be)*3.4,bs=sin(ba),bo=cos(ba);bq=bq*bo+cross(bd,bq)*bs+bd*dot(bd,bq)*(1.-bo);transformed=bc+bq*smoothstep(0.,.35,bk)+bd*(1.-be)*1.15;}}vBd.x=bk;}';
  function bld(m, u) { m.uniforms.uBd = u[0]; m.uniforms.uCr = u[1]; m.vertexShader = m.vertexShader.replace('attribute vec2 aX;', 'attribute vec2 aX;' + BV).replace('transformed.x+=uMs;', 'transformed.x+=uMs;' + BC); m.fragmentShader = m.fragmentShader.replace('uniform sampler2D tC;', 'uniform float uBd;varying vec2 vBd;uniform sampler2D tC;').replace('void main(){', 'void main(){if(vBd.x<.004||vBd.y>uBd*2.2)discard;').replace(/\}$/, 'float bG=(1.-vBd.x)*.42+(vBd.y>-8.?exp(-pow((uBd*2.2-vBd.y)*13.,2.))*step(uBd,.82):0.);gl_FragColor.rgb+=vec3(1.,.80,.42)*bG*.50;}'); return m; }
  /* 舊的衣服：由下往上不見 */
  function old(o, u) { var a = o.material, m = new T.ShaderMaterial({ uniforms: Object.assign({}, a.uniforms, { uOC: u }), defines: Object.assign({}, a.defines), vertexShader: a.vertexShader.replace('attribute vec2 aX;', 'attribute vec2 aX;varying float vOC;').replace('transformed.x+=uMs;', 'transformed.x+=uMs;vOC=position.y;'), fragmentShader: a.fragmentShader.replace('uniform sampler2D tC;', 'uniform float uOC;varying float vOC;uniform sampler2D tC;').replace('void main(){', 'void main(){if(vOC<uOC)discard;'), side: a.side, toneMapped: false }), q = new T.SkinnedMesh(o.geometry, m); m.extensions.derivatives = true; m.userData.nb = 1; q.frustumCulled = false; q.castShadow = false; return q; }
  /* 每一件：br 亮度、cape 披風（top 掛在哪裡、w 上面和下面多寬、len 多長、inn 裡面的顏色）*/
  var K1 = .002742 / 2.6, X = function (u, y, z) { return [(u - 386) * K1, (1790 - y) * K1, (222 - z) * K1]; };
  var TOP = function (d, z) { return [[-140, 22, 0], [-112, 10, 6], [-80, 4, 10], [-42, 0, 12], [0, -1, 12], [42, 0, 12], [80, 4, 10], [112, 10, 6], [140, 22, 0]].map(function (q) { return X(386 + q[0] * d, 430 + q[1], z + q[2]); }); };
  var STAR = function (d, z, o) { return Object.assign({ top: TOP(d, z), w: [.31, .62], len: .98, inn: [.030, .055, .16], uv: [0, 1, 0, 1] }, o); };
  W.ROBES = {
    /* 第 2 階：原本的衣服 ＋ 銀色的肩甲、護手、護膝（add ＝ 加在衣服外面，衣服不換）*/
    rb2m: { t: 'rb4m', br: '1.30', add: 1 }, rb2w: { t: 'rb4w', br: '1.30', add: 1 },
    /* 第 3 階：赤銅色的鎧甲、深紅色的布和短披風。第 5 階：天藍色的鎧甲、白色的布和披風。第 6 階：黑藍色的鎧甲、金色的線、紫色的長披風（老師給了新圖就換掉）*/
    rb3m: { br: '1.24', cape: STAR(1, 328, { w: [.30, .52], len: .74, inn: [.12, .012, .016] }) }, rb3w: { br: '1.24', cape: STAR(.94, 324, { w: [.29, .52], len: .74, inn: [.12, .012, .016] }) },
    rb5m: { br: '1.26', cape: STAR(1, 328, { w: [.32, .72], len: 1.06, inn: [.20, .34, .62] }) }, rb5w: { br: '1.26', cape: STAR(.94, 324, { w: [.31, .72], len: 1.05, inn: [.20, .34, .62] }) },
    rb6m: { br: '1.30', cape: STAR(1.04, 334, { w: [.34, .80], len: 1.09, inn: [.10, .03, .16] }) }, rb6w: { br: '1.30', cape: STAR(.98, 330, { w: [.33, .80], len: 1.08, inn: [.10, .03, .16] }) },
    rb4m: { br: '1.30', cape: { top: TOP(1, 328), w: [.31, .62], len: .98, inn: [.030, .055, .16], uv: [0, 1, 0, 1] } },
    rb4w: { br: '1.30', cape: { top: TOP(.94, 324), w: [.30, .62], len: .97, inn: [.050, .045, .17], uv: [0, 1, 0, 1] } },
    rb7m: { br: '1.34', cape: { top: [X(236, 452, 330), X(268, 440, 338), X(304, 434, 342), X(344, 430, 344), X(386, 429, 344), X(428, 430, 344), X(468, 434, 342), X(504, 440, 338), X(536, 452, 330)], w: [.33, .70], len: 1.12, inn: [.035, .060, .18], uv: [0, 1, 0, 1] } },
    rb7w: { br: '1.34', cape: { top: [X(246, 452, 326), X(274, 440, 332), X(306, 434, 336), X(344, 430, 338), X(386, 429, 338), X(428, 430, 338), X(466, 434, 336), X(498, 440, 332), X(526, 452, 326)], w: [.31, .70], len: 1.10, hip: 1.24, inn: [.045, .085, .24], uv: [0, 1, 0, 1] } }
  };
  function Robe(h, n, c) {
    var me = this, r = h.rig, o = W.ROBES[n], tx = { c: c.t.c, m: c.t.m, n: W.flatN() }, op = { ht: r.ht, hc: r.hc, dk: r.dk, em: r.em, rm: r.rm, br: o.br }; me.h = h; me.n = n; me.r = r; me.L = []; me.bu = [{ value: 9 }, { value: 1 }]; me.uf = { value: 9 };
    if (o.add) { [0].concat(h.e.q > 1 ? [1] : []).forEach(function (ol) { var m = bld(W.toon(0, tx, r.K, ol ? Object.assign({}, op, { ol: 1 }) : op), me.bu), q = new T.SkinnedMesh(c.g, m); q.frustumCulled = false; q.castShadow = !ol; q.visible = r.O[0].visible; r.r.add(q); q.bind(r.sk, new T.Matrix4()); r.O.push(q); me.L.push([-1, null, q]); }); return; }
    r.O.forEach(function (s, i) { if (s.geometry !== r.c.G.cloth) return; var ol = !!s.material.defines.OUTL, m = bld(W.toon(0, tx, r.K, ol ? Object.assign({}, op, { ol: 1 }) : op), me.bu), q = new T.SkinnedMesh(c.g, m); q.frustumCulled = false; q.castShadow = !ol; q.visible = s.visible; r.r.add(q); q.bind(r.sk, new T.Matrix4()); r.r.remove(s); r.O[i] = q; me.L.push([i, s, q]); if (!ol) { me.m0 = r.mC; r.mC = m; } });
    if (!r.tl.v0) { r.tl.v0 = r.tl.vis; r.tl.vis = function (v) { r.tl.v0(v && !(h.robe && !W.ROBES[h.robe.n].add)); }; } r.tl.v0(false);
    if (o.cape) {
      /* 披風：掛在上背那根骨頭（把骨頭「縫衣服那一刻」的位置反算回去 ➜ 掛的地方可以直接寫公尺）*/
      var B = r.B, k = r.L.indexOf(B.uchest), a = me.an = new T.Object3D(); a.matrixAutoUpdate = false; a.matrix.copy(r.sk.boneInverses[k]); B.uchest.add(a); a.updateMatrixWorld(true);
      var su = { h: h, K: r.K, G: { ht: r.ht }, p0: { torso: V() }, pt: { torso: a, tb: B.uchest, hips: B.hips, head: B.head, ulL: B.ulL, llL: B.llL, ftL: B.ftL, ulR: B.ulR, llR: B.llR, ftR: B.ftR } }, cp = me.cp = new W.Cape(su, Object.assign({ t: '../rb/' + n + 'k' }, o.cape)), m1 = new T.DataTexture(new Uint8Array([20, 60, 0, 255]), 1, 1); m1.needsUpdate = true;
      cp.fl = 1; cp.cap = [['hips', 'tb', .185, .132], ['ulL', 'llL', .135, .10], ['llL', 'ftL', .10, .085], ['ulR', 'llR', .135, .10], ['llR', 'ftR', .10, .085]].map(function (q, i) { var k = i && i % 2 ? o.cape.hip || 1 : 1; return { a: q[0], b: q[1], r: q[2] * k, s: q[3] * k, A: V(), B: V() }; });
      var m = W.toon(0, { c: c.t.k, m: m1, n: W.flatN() }, r.K, { at: '.42', br: o.cbr || '1.30', ht: r.ht, hc: r.hc, rm: r.rm }), z = o.cape.inn; m.fragmentShader = m.fragmentShader.replace('#ifdef EVIL', 'if(!gl_FrontFacing)a=vec3(' + z.map(function (q) { return q.toFixed(3); }).join(',') + ')*(.72+.5*c.g);\n#ifdef EVIL').replace('uniform sampler2D tC;', 'uniform float uUf;uniform sampler2D tC;').replace('void main(){', 'void main(){if(vUv.y>uUf)discard;'); m.uniforms.uUf = me.uf; cp.o.material = cp.m = m;
    }
  }
  Robe.prototype.off = function () { var me = this, r = me.r; me.L.forEach(function (q) { if (q[0] < 0) { r.r.remove(q[2]); r.O.splice(r.O.indexOf(q[2]), 1); return; } q[1].visible = q[2].visible; r.r.remove(q[2]); r.r.add(q[1]); r.O[q[0]] = q[1]; }); if (me.m0) r.mC = me.m0; if (me.cp) me.cp.kill(); if (me.an && me.an.parent) me.an.parent.remove(me.an); me.dead = 1; };
  Robe.prototype.up = function (dt) { var me = this, v = me.L[0] && me.L[0][2].visible; if (!me.cp) return; if (v && !me.noC) me.cp.up(dt, me.h.t || 0); else me.cp.init = 0; if (!v || me.noC) me.cp.o.visible = false; };
  /* 換上：h.robeOn('rb7m')；脫下：h.robeOn(0)。身體還沒讀好 ➜ 讀好再穿 */
  HP.robeOn = function (n, cb) {
    var h = this; if (h.rbN === n && (h.robe || !n)) { if (cb) cb(); return; } h.rbN = n; if (h.robe) { h.robe.off(); h.robe = null; h.rig.tl.vis(true); }
    if (!n) { if (cb) cb(); return; } var go = function () { load(n, function (c) { if (h.rbN !== n || h.robe) return; h.robe = new Robe(h, n, c); if (cb) cb(); }); }; if (h.rig) go(); else { var k = 0, t = setInterval(function () { if (h.rig || ++k > 400) { clearInterval(t); if (h.rig) go(); } }, 60); }
  };
  /* 升階典禮：舊的衣服還穿著，新的戰袍一片一片飛過來。cb(c)：c.set(k) 0 ➜ 1.15、c.cape(k) 披風放下來 0 ➜ 1、c.crown(k) 皇冠 0 ➜ 1、c.done() 收乾淨 */
  HP.robeUp = function (n, cb) {
    var h = this; load(n, function () {
      var r = h.rig, a = W.ROBES[n].add, u = { value: -9 }, L = [], q, t0 = h.robe && !W.ROBES[h.robe.n].add; if (!a) L = (h.robe ? h.robe.L.map(function (z) { return z[2]; }) : []).concat(r.O.filter(function (o) { return o.geometry === r.c.G.cloth; })).map(function (o) { return old(o, u); });
      h.robeOn(n, function () {
        q = h.robe; q.bu[0].value = 0; q.bu[1].value = 0; q.noC = 1; q.uf.value = 0; L.forEach(function (o) { r.r.add(o); o.bind(r.sk, new T.Matrix4()); }); if (!a && !t0) r.tl.v0(true);
        cb({ set: function (k) { q.bu[0].value = k; u.value = (k - .26) * 2.25; L.forEach(function (o) { o.visible = u.value < 1.92; });   /* 舊的已經全部不見 ➜ 不要再畫 */
          if (!a && k > .42 && !t0) { t0 = 1; r.tl.v0(false); } }, cape: function (k) { q.noC = 0; q.uf.value = k; }, crown: function (k) { q.bu[1].value = k; }, done: function () { q.bu[0].value = 9; q.bu[1].value = 1; q.uf.value = 9; q.noC = 0; if (!a) r.tl.v0(false); L.forEach(function (o) { r.r.remove(o); o.material.dispose(); }); L = []; } });
      });
    });
  };
  var up0 = HP.up; HP.up = function (dt, vx, vy) { up0.apply(this, arguments); if (this.robe) this.robe.up(dt); };
})();
