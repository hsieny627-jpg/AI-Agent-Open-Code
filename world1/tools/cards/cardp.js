({
 setup: `
  var A = D.A, B = D.B, e = D.e, h = H; D.mode = 'menu'; D.busy = 1; D.que = []; D.tl = []; D.tws = []; if (B) { B.gone = 1; B.x = 60; D.hide && D.hide(B); } D.pause = 0; D.hold = 0; D.trs = []; D.tz = null;
  (e.spL || []).forEach(function (s) { if (s && s.q) s.q.off = 1; });   A.gone = 0; A.s = A.yw = 1; A.x = q.x || 0; A.y = q.y || 0; A.z = q.z || 0; A.vx = A.vy = 0; A.air = q.air ? 1 : 0; A.g = 0; A.lie = 0; A.tw = q.tw || 0; h.pit = q.pit || 0; h.roll = q.roll || 0; h.look = q.look || 0; h.ckOn = q.ck ? 1 : 0;
  D.rkI = k; D.rkW = q.wg === 'gold' ? 'fly' : q.wg || 'fly'; D._rkG = -1; h.arm(q.wp || null); h.fly(q.wg || null); h.wgF = q.wo === undefined ? (q.wg ? 1 : 0) : q.wo; h.swF = q.sw ? 1 : 0; A.play(q.clip, { f: q.f, sp: 0, bt: 0, rm: 0 }); A.c.sp = 0;
  if (window._bd) { e.S.remove(_bd.o); _bd = null; } D.st.G.visible = !q.gala; if (q.gala) { _bd = W.RK.sky(e); } D.st.show(q.st); D.st.u.uDk.value = q.dk || 0; D.shot = function (dt, c) { var a = q.cam; c.x = a[0]; c.y = a[1]; c.z = a[2]; c.lx = a[3]; c.ly = a[4]; c.fov = a[5]; };
  for (var i = 0; i < 6; i++) D.step(1 / 60);
 `,
 shoot: `
  var A = D.A, e = D.e, h = H, i; h.gOn = 0; h.noG = 2; for (i = 0; i < 46; i++) { A.x = q.x || 0; A.y = q.y || 0; A.vx = A.vy = 0; A.c.f = q.f; h.noG = 2; D.st.u.uDk.value = q.dk || 0; D.step(1 / 60); }
  D.st.u.uDk.value = q.dk || 0; e.pp.sat = q.sat || 1.1; e.pp.bloom = q.bl || .7; e.pp.ex = q.ex || 1; e.pp.vig = .22; if (q.fx) (new Function('D', 'H', 'W', 'e', 'A', q.fx))(D, h, W, e, A);
  var post = function () { if (!q.wg && h.wings) { if (h.wings.show) h.wings.show(false); else h.wings.S.forEach(function (z) { z.r.visible = false; }); }
   if (q.pet && _pt && _pt.m) { W.gallop(_pt.m.bn, 1.2, 0, 0, 2, 0); if (W.petFold) W.petFold(_pt.m.bn, 1, 1.2, 2); }
   if (q.mech && window._mc && _mc.ok) { _mc.on = 1; _mc.a = 1.3; _mc.done = 1; _mc.hv = 0; if (_mc.rig !== h.rig) _mc.bind(); _mc.G.visible = true; _mc.wo = .8; _mc.up(1 / 60); var M = q.mech; if (_mc.G.parent !== e.S) e.S.add(_mc.G); _mc.G.position.set(M[0], M[1], M[2]); _mc.G.rotation.set(0, h.yaw, 0); _mc.G.scale.setScalar(M[3]); } else if (window._mc && _mc.G) _mc.G.visible = false; };
  for (i = 0; i < (q.n || 8); i++) { A.x = q.x || 0; A.y = q.y || 0; A.c.f = q.f + (q.df || 0) * i; h.noG = 2; D.step(1 / 60); } D.st.u.uDk.value = q.dk || 0; for (i = 0; i < 30; i++) post(); var gl = function () { if (!q.gala) return; var u = _bd.m.uniforms; u.uA.value = 1; u.uS.value.set(.75 / 2.333 * 1.02, 1.0, -.21, .02); u.uP.value.set(.5, .55, .75); u.uG.value.set(.52, .30, 1.0); D.st.G.visible = false; }; gl(); e.render(); post(); gl(); e.render();
 `,
 /* 神獸夥伴、機甲：另外放進場景 */
 pet: `
  var c = W.PETS[q.pet], e = D.e; if (window._pt) e.S.remove(_pt.G); _pt = { G: new THREE.Group(), k: q.pet }; var a = W.R2.cre(D, q.pet, c.em, function (m) { _pt.m = m; }); a.scale.setScalar(c.s * 1.02); _pt.G.add(a); e.S.add(_pt.G); var P = q.pp; _pt.G.position.set(P[0], P[1], P[2]); _pt.G.rotation.y = P[3]; _pt.G.scale.setScalar(P[4]);
 `,
 mech: `
  var e = D.e, h = H; if (!window._mc) { _mc = new W.Mecha(h); } _mc.hero = function () { }; _mc.hv = 0; _mc.wpn = '';
 `,
 0: { st: 1, clip: 's4', f: 5, tw: -.85, sw: 1, dk: .22, cam: [.05, .80, 4.3, 0, 1.0, 34], fx: "W.spr(e,'cir',4,{x:A.x,y:.03,z:0,lay:1,s:2.6,d:600,in:0,out:0,a:.8,c:'#a9c4f4',ca:.6,g0:1,g1:1,dt:1,ro:3});" },
 1: { st: 15, clip: 's3', f: 5, tw: -.80, x: -.12, sw: 1, dk: .30, cam: [.05, .66, 4.6, .12, 1.02, 36], fx: "W.fx(e,'slash',{x:.75,y:.72,z:.5,s:2.6,d:.6,r:-1.2,a:.95,c:'#ffb45a',ro:9});W.fx(e,'slash',{x:.1,y:1.3,z:-.6,s:3.6,d:.6,r:1.7,a:.85,c:'#ffd9a0',ro:1});W.fx(e,'slash',{x:-.3,y:1.1,z:-.7,s:3.6,d:.6,r:3.4,a:.75,c:'#ffb45a',ro:1});W.spr(e,'cir',1,{x:A.x,y:.03,z:0,lay:1,s:2.9,d:600,in:0,out:0,a:.8,c:'#ff9a4a',ca:.5,g0:1,g1:1,dt:1,ro:3});" },
 2: { st: 13, clip: 's3', f: 16, tw: -.80, x: .1, wp: 'sun', sw: 1, dk: .46, cam: [0, .60, 4.6, 0, 1.36, 38], fx: "W.spr(e,'cir',1,{x:A.x,y:.03,z:0,lay:1,s:3.2,d:600,in:0,out:0,a:.95,c:'#ff4a5a',ca:.6,g0:1,g1:1,dt:1,ro:3});W.spr(e,'aura',0,{x:A.x,y:1.05,z:-.4,s:3.3,sx:.72,d:600,in:0,out:0,a:.75,c:'#ff5a3a',ca:.9,g0:1,g1:1,wv:.05,wy:.8,dt:1,ro:2});" },
 3: { st: 14, clip: 's4', f: 10, y: .55, air: 1, tw: -.80, x: .05, wg: q3, sw: 1, dk: .44, cam: [0, .72, 5.0, 0, 1.74, 38], fx: "W.spr(e,'cir',3,{x:A.x,y:.03,z:0,lay:1,s:3.4,d:600,in:0,out:0,a:.95,c:'#6ad0ff',ca:.4,g0:1,g1:1,dt:1,ro:3});W.spr(e,'aura',2,{x:A.x,y:1.5,z:-.6,s:3.8,sx:.72,d:600,in:0,out:0,a:.6,c:'#7ac8ff',ca:.5,g0:1,g1:1,wv:.05,wy:.8,dt:1,ro:1});" },
 4: { st: 9, clip: 's3', f: 16, tw: -.80, x: .34, wg: 'gold', sw: 1, dk: .36, pet: 'tig', pp: [-.62, 0, 1.15, -1.05, .74], cam: [0, .64, 5.4, 0, 1.44, 38], fx: "W.spr(e,'cir',0,{x:.1,y:.03,z:0,lay:1,s:4.0,d:600,in:0,out:0,a:.95,c:'#ffd257',ca:.35,g0:1,g1:1,dt:1,ro:3});" },
 5: { st: 8, clip: 's3', f: 22, tw: -.80, x: -.62, z: .5, sw: 1, dk: .34, bl: .42, ex: .92, wp: 'spr', mech: [.42, 0, -1.5, 1.95], cam: [0, .52, 5.9, .05, 1.92, 40], fx: "W.spr(e,'cir',3,{x:0,y:.03,z:-.5,lay:1,s:4.8,d:600,in:0,out:0,a:.95,c:'#45d6f0',ca:.4,g0:1,g1:1,dt:1,ro:3});W.spr(e,'aura',0,{x:.42,y:2.2,z:-2.4,s:6.2,sx:.72,d:600,in:0,out:0,a:.6,c:'#45d6f0',ca:.6,g0:1,g1:1,wv:.05,wy:.8,dt:1,ro:1});" },
 6: { st: 16, clip: 's3', f: 16, y: .55, air: 1, tw: -.80, x: .08, wg: 'gold', sw: 1, gala: 1, cam: [0, .70, 5.5, 0, 1.90, 38], fx: "W.spr(e,'clk',0,{x:A.x-.05,y:2.0,z:-.9,s:3.7,sx:1.333,d:600,in:0,out:0,a:.95,g0:1,g1:1,rv:.2,dt:1,ro:1});W.spr(e,'aura',1,{x:A.x,y:1.6,z:-.5,s:4.0,sx:.72,d:600,in:0,out:0,a:.85,c:'#c08cff',ca:.35,g0:1,g1:1,wv:.05,wy:.7,dt:1,ro:2});W.spr(e,'cir',0,{x:A.x,y:.03,z:0,lay:1,s:4.4,d:600,in:0,out:0,a:.95,c:'#c08cff',ca:.35,g0:1,g1:1,dt:1,ro:3});" }
})
