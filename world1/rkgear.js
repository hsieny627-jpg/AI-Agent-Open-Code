/* world1/rkgear.js — 每一階「自己的裝備」：武器、戰袍、翅膀、盾牌、神環、專屬技能（老師 2026-12-27 訊息 89）
   老師原話：「每升一階的武器和技能，絕對要和之前低的一階有很明顯的差距」「唯有戰神能夠披上戰神專屬的戰袍；唯有戰神能夠被加冕戰神專屬的皇冠」
   ・武器 rw2 rw3 rw4 rw5 rw7（老師 47 號圖；做法 world1/_rankw.py）、第 6 階 ＝ 雷神鎚 ham（09 號圖）
   ・翅膀 rg4～rg7、神環 ho1～ho7（老師 46、50 號圖；做法 world1/tools/rank/wings.py）
   ・戰袍 rb2～rb7（老師 42～45 號圖；做法 world1/_robe.py；robe.js 穿脫）。42、43 號（戰袍＋皇冠）只有第 7 階
   ・h.dress(第幾階 0～6)：全部換上；換主角（wear）以後自動再穿一次。h.arm(null)、h.fly(null) ＝ 回到自己的武器、翅膀
   寶箱、奇幻地方的武器翅膀 ＝ 借一下的驚喜，每個人都有（W.WPL、W.FWL）；自己的（own:1）不會從寶箱出來
   放在 gear.js、cape.js、robe.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, rnd = U.rnd, D = Math.PI / 180, HP = W.Hero.prototype, WP = W.WP, FW = W.FW;
  function lit(c, k) { return lin(c).multiplyScalar(k); }
  function spray(g, x, y, n, C, k, v, gr) { for (var i = 0; i < n; i++) { var a = rnd(0, TAU), q = rnd(.3, 1) * v; g.e.p(x, y, rnd(-.2, .5), Math.cos(a) * q, Math.sin(a) * q + (gr < 0 ? 2 : 1), rnd(-1, 1.5), rnd(.4, .8), rnd(.14, .36), lit(C[i % C.length], 1.25), k, gr, 1); } }
  function X(g, x, y, c, s) { var d = (g.p && g.p.dir) || 1; W.fx(g.e, 'slash', { x: x, y: y, z: .3, s: s, d: .34, r: -.8, fx: -d, sy: .7, a: 1.05, g0: .8, g1: 1.12, c: c }); g.after(.08, function () { W.fx(g.e, 'slash', { x: x, y: y, z: .4, s: s, d: .34, r: .8, fx: d, sy: .7, a: 1.05, g0: .8, g1: 1.12, c: c }); }); }

  /* ===== 武器 ===== e 英文、zh 每個英文字的中文；其他欄位看 gear.js */
  WP.ham.own = 1; WP.ham.e = 'THUNDER HAMMER'; WP.ham.zh = ['雷霆', '鎚'];
  Object.assign(WP, {
    rw2: { n: '銀刃雙刀', e: 'TWIN BLADES', zh: ['雙', '刀'], own: 1, dual: 1, c: ['#9db8e8', '#ffffff'], fx: '#dfe9ff', mv: [2, 1, 3], au: .34, ry: 180, bk: [.46, .15, 40], hit: function (g, x, y) { X(g, x, y, '#e6efff', 4.6); spray(g, x, y, 14, ['#dfe9ff', '#ffffff'], 3, 7, 6); } },
    rw3: { n: '鳳凰長槍', e: 'PHOENIX SPEAR', zh: ['鳳凰', '長槍'], own: 1, c: ['#ff7a1c', '#ffe9b0'], fx: '#ff9a3c', mv: [2, 0], au: .36, bk: [.62, .16, 26], hit: function (g, x, y) { W.fx(g.e, 'star', { x: x, y: y, z: .3, s: 6.0, d: .42, sy: .36, a: 1.05, c: '#ffb45a' }); W.fx(g.e, 'feather', { x: x, y: y + .3, z: .1, s: 4.6, d: .7, a: .9 }); spray(g, x, y, 22, ['#ff7a1c', '#ffc46a', '#fff0c8'], 4, 5, -4); } },
    rw4: { n: '蓮花星劍', e: 'LOTUS SWORD', zh: ['蓮花', '劍'], own: 1, c: ['#7fb0ff', '#ffffff'], fx: '#bcd6ff', mv: [2, 3], au: .40, bk: [.50, .16, 33], hit: function (g, x, y) { for (var i = 0; i < 8; i++) { var a = i / 8 * TAU; g.e.p(x, y, .3, Math.cos(a) * 4.2, Math.sin(a) * 4.2, .5, .8, .52, lit('#dfeaff', 1.2), 5, 1.5, .6); } W.fx(g.e, 'star', { x: x, y: y, z: .2, s: 4.8, d: .5, r: .39, a: 1.0, c: '#cfe2ff' }); g.e.ring({ x: x, y: y, z: .2 }, 2.4, { c: '#cfe2ff', m: .34 }); } },
    rw5: { n: '太陽神劍', e: 'SUN SWORD', zh: ['太陽', '劍'], own: 1, c: ['#ffa81c', '#fff4c8'], fx: '#ffc84a', mv: [0, 2, 3], au: .85, bk: [.66, .18, 34], hit: function (g, x, y) { W.fx(g.e, 'star', { x: x, y: y, z: .2, s: 5.2, d: .46, rv: 1.1, a: 1.05, c: '#ffc84a' }); W.fx(g.e, 'pillar', { x: x, y: y + .9, z: -.1, s: 4.8, d: .6, a: .8, c: '#ffd87a' }); g.e.ring({ x: x, y: y, z: .2 }, 3.0, { c: '#ffd87a', m: .4 }); spray(g, x, y, 26, ['#ffb020', '#ffe08a', '#ffffff'], 0, 6, -5); } },
    rw7: { n: '水晶神劍', e: 'CRYSTAL SWORD', zh: ['水晶', '劍'], own: 1, c: ['#3fb0ff', '#f2fcff'], fx: '#7fd4ff', mv: [0, 2, 3, 1], au: .95, bk: [.66, .18, 34], hit: function (g, x, y) { X(g, x, y, '#8fdcff', 6.2); W.fx(g.e, 'star', { x: x, y: y, z: .2, s: 6.4, d: .5, rv: .8, a: 1.0, c: '#a8e6ff' }); W.fx(g.e, 'pillar', { x: x, y: y + 1.1, z: -.1, s: 5.6, d: .7, a: .8, c: '#8fdcff' }); g.e.ring({ x: x, y: y, z: .2 }, 3.6, { c: '#ffe6a0', m: .46 }); spray(g, x, y, 26, ['#8fdcff', '#ffffff', '#ffe6a0'], 5, 8, 4); } }
  });
  W.WPL = ['ham', 'sun', 'ice', 'scy', 'spr', 'bow'].filter(function (k) { return !WP[k].own; });

  /* ===== 翅膀 ===== L ＝ 一邊有幾片：[大小, 往下轉幾度, 拍的時候慢多少]；fd ＝ 在地上收起來的樣子 [往後收多少, 翹起來多少, 大小]（尖端不可以插進地裡）*/
  Object.assign(FW, {
    rg4: { n: '銀色羽翼', e: 'SILVER WINGS', zh: ['銀色', '翅膀'], own: 1, fd: [.86, .04, .70], s: [0, 1.44, -.36, 1.13], c: '#cfe0ff', c2: '#ffffff', f: 'c=c*c*(.90+.24*n)+c*.24;c+=vec3(.75,.88,1.1)*w*l*.16*a;' },
    rg5: { n: '黃金羽翼', e: 'GOLDEN WINGS', zh: ['黃金', '翅膀'], own: 1, fd: [.90, .10, .62], s: [0, 1.81, -.78, 1.04], c: '#ffd257', c2: '#fff0b8', f: 'c=c*c*(1.10+.25*n)+c*.26;c+=vec3(1.,.74,.30)*w*l*.42*a;' },
    rg6: { n: '水晶神翼', e: 'CRYSTAL WINGS', zh: ['水晶', '翅膀'], own: 1, fd: [.90, .06, .66], s: [0, 1.66, -.57, 1.16], c: '#6fc4ff', c2: '#e8fbff', f: 'c=c*c*(1.05+.40*n)+c*.30;c+=vec3(.45,.80,1.15)*w*l*.45*a;' },
    rg7: { n: '戰神六翼', e: 'SIX WINGS', zh: ['六', '翼'], own: 1, fd: [.86, .20, .66], s: [0, 1.57, -.94, 1.23], L: [[1.08, -9, 0], [.86, 36, .8], [.66, 78, 1.6]], c: '#ffe6a0', c2: '#ffffff', f: 'c=c*c*(.80+.20*n)+c*.22;c+=(.5+.5*cos(6.28*(vUv.x*.7-uTm*.10+vec3(0.,.33,.67))))*w*l*.16*a;' }
  });
  W.FWL = ['gold', 'fly', 'volt', 'gem'];
  /* 搭飛翼、天上長出翅膀的時候張開的是自己的 ➜ 大字寫自己的名字；寶箱開出翅膀 ➜ 已經有自己的翅膀了，改成武器 */
  if (W.TTC) [['rg4', 'steel'], ['rg5', 'gold'], ['rg6', 'ice'], ['rg7', 'gold']].forEach(function (z) { var q = FW[z[0]]; W.TTD[q.e + '!'] = W.TTD[q.e] = q.zh; if (!W.TTC[q.n + '！']) W.TTC[q.n + '！'] = [q.e + '!', z[1]]; });
  if (W.Game && W.Game.prototype.giveF) { var GF = W.Game.prototype.giveF; W.Game.prototype.giveF = function (k, x, y) { var o = this.hero && this.hero.own; if (o && o.fw && this.giveW && this.bgW) return this.giveW(this.forceW || this.bgW.take(), x, y); return GF.apply(this, arguments); }; }

  /* ===== 每一階自己有什麼 ===== wk 武器、fw 翅膀、rb 戰袍、sh 盾牌、ho 神環（背後一直看得到）、pet 夥伴永遠跟著、sk 專屬技能（代號 ＝ nm.js 的大招） */
  var RG = W.RG = [
    { wk: null, fw: null, rb: 0, sk: 'fireball', we: 'STEEL SWORD', wz: ['鋼', '劍'], re: '', rz: null },
    { wk: 'rw2', fw: null, rb: 2, sk: 'claws', re: 'SILVER ARMOR', rz: ['銀色', '鎧甲'] },
    { wk: 'rw3', fw: null, rb: 3, sk: 'flion', re: 'RED ARMOR', rz: ['紅色', '鎧甲'] },
    { wk: 'rw4', fw: 'rg4', rb: 4, sk: 'comet', re: 'STAR ARMOR', rz: ['星際', '鎧甲'] },
    { wk: 'rw5', fw: 'rg5', rb: 5, sh: 'shd2', pet: 1, sk: 'dragon', re: 'SKY ARMOR', rz: ['天空', '鎧甲'] },
    { wk: 'ham', fw: 'rg6', rb: 6, pet: 1, sk: 'ltiger', re: 'THUNDER ARMOR', rz: ['雷霆', '鎧甲'] },
    { wk: 'rw7', fw: 'rg7', rb: 7, ho: 7, pet: 1, sk: 'sword', re: 'HOLY ARMOR', rz: ['神聖', '戰袍'], cr: 'GOLDEN CROWN', cz: ['黃金', '皇冠'] }
  ];
  RG.forEach(function (q) { if (q.wk) { q.we = WP[q.wk].e; q.wz = WP[q.wk].zh; } if (q.fw) { q.fe = FW[q.fw].e; q.fz = FW[q.fw].zh; } });
  function male(h) { return !!(W.WHO[h.who] || {}).male; }
  W.rgRobe = function (i, m) { return RG[i] && RG[i].rb ? 'rb' + RG[i].rb + (m ? 'm' : 'w') : 0; };
  /* 先下載（封面、規則動畫的時候）*/
  W.rgPre = function (i, m) { var q = RG[i]; if (!q) return; if (q.wk) W.prop(q.wk, function () { }); if (q.fw) E3.tex(W.HDIR + 'wg_' + q.fw, 0); if (q.sh) W.prop(q.sh, function () { }); if (q.rb && W.robeLoad) W.robeLoad(W.rgRobe(i, m), function () { }); };

  /* 自己的武器、翅膀 ＝ 平常的武器、翅膀 */
  var AR = HP.arm; HP.arm = function (k, cb) { var o = this.own; return AR.call(this, k || (o && o.wk) || null, cb); };
  var FL = HP.fly; HP.fly = function (k) { var o = this.own; return FL.call(this, (o && o.fw) || k || null); };

  /* ===== 盾牌：戴在左手前臂外側 ===== */
  function shield(h, k) {
    if (h.shK === k && h.shR === h.rig) return; h.shK = k; h.shR = h.rig; if (h.shG && h.shG.parent) h.shG.parent.remove(h.shG); h.shG = null; if (!k) return; var r = h.rig;
    W.prop(k, function (p) { if (h.shK !== k || h.rig !== r || h.shG) return; var G = h.shG = new T.Group(), m = W.propMesh(h.e, p, W.PK.gold, { em: 1.1 }); m.scale.setScalar(.50); G.add(m); G.position.set(.10, .085, .01); G.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 0, -1), V(-1, 0, 0), V(0, 1, 0)));   /* 骨頭放平 ＝ 雙手平舉：前臂朝 +x、外側 ＝ +y ➜ 手放下來的時候盾牌正正的朝外面 */ r.B.laL.add(G); m.traverse(function (o) { o.frustumCulled = false; }); });
  }
  /* ===== 神環：背後一圈（柔和、慢慢轉，不閃）===== */
  var HT = {}; function hoT(i) { var t = HT[i]; if (t) return t; t = HT[i] = new T.TextureLoader().load(W.HDIR.replace(/h\/$/, 'rk/') + 'ho' + i + '.webp', undefined, undefined, function () { E3.fail = (E3.fail || 0) + 1; }); t.colorSpace = T.NoColorSpace; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; return t; }
  W.Halo = function (e, i, ro) {
    var me = this, m = me.m = W.pm(W.shm({ add: 1, tr: 1, side: T.DoubleSide, u: { t: hoT(i), uA: 0 }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uA;', f: 'vec3 c=texture2D(t,vUv).rgb;c=c*c*.55+c*.62;gl_FragColor=vec4(c*uA*1.15,clamp(max(c.r,max(c.g,c.b))*1.1,0.,1.)*uA*.62);' })); m.depthWrite = false; me.o = new T.Mesh(new T.PlaneGeometry(1, 1), m); me.o.frustumCulled = false; me.o.renderOrder = ro || 2; me.o.visible = false; e.S.add(me.o); me.e = e; me.k = 0; me.t = 0;
    me.kill = function () { e.S.remove(me.o); m.dispose(); };
  };
  function halo(h, dt) {
    var q = h.own, on = q && q.ho && !h.noHo && h.root.visible && h.rig && h.rig.O[0].visible, s = h.hoM, b, c, z; if (!on) { if (s) { s.k = 0; s.o.visible = false; } return; } if (!s) s = h.hoM = new W.Halo(h.e, q.ho); if (!h.e.cam || !h.e.cam[0]) return;
    s.k = Math.min(1, s.k + dt * 1.2); s.t += dt; b = h.at('bk'); c = h.e.cam[0]; z = 1.75 * (.7 + .3 * s.k) * (h.big || 1); s.o.position.copy(b).sub(c.position).normalize().multiplyScalar(.42 * (h.big || 1)).add(b); s.o.position.y += .26 * (h.big || 1); s.o.quaternion.copy(c.quaternion); s.o.rotateZ(s.t * .10); s.o.scale.set(z, z, 1); s.m.uniforms.uA.value = .62 * s.k; s.o.visible = true;
  }

  HP.rgSh = function (k) { shield(this, k); };
  /* 典禮已經一樣一樣穿好了 ➜ 只記下來是第幾階 */
  HP.dressed = function (i) { this.rkN = i; this.own = RG[i]; this.dsR = this.rig; this.dsW = this.who; };
  /* ===== 換上第 i 階的全部裝備 ===== */
  HP.dress = function (i) { var h = this; i = i === undefined || i === null ? null : clamp(i | 0, 0, RG.length - 1); h.rkN = i; h.own = i === null ? null : RG[i]; h.dsR = null; put(h); };
  function put(h) {
    if (!h.rig || h.own === undefined || (h.dsR === h.rig && h.dsW === h.who)) return; h.dsR = h.rig; h.dsW = h.who; var q = h.own; if (h.robeOn) h.robeOn(q ? W.rgRobe(h.rkN, male(h)) : 0); h.arm(null); h.fly(null); shield(h, q && q.sh);
  }
  var UP = HP.up; HP.up = function (dt, vx, vy) { if (this.own !== undefined && this.rig && this.dsR !== this.rig) put(this); UP.apply(this, arguments); if (this.shG) this.shG.visible = !!(this.rig && this.rig.O[0].visible) && !this.noSh; if (this.own || this.hoM) halo(this, dt); };
})();
