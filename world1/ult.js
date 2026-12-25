/* world1/ult.js — 《World One》必殺大招（老師 2026-12-25 訊息 44 的新圖 07 黃金光龍、08 冰晶鳳凰）
   點對最後的句點、問號 ➜ 大招飛出來，把怪獸打碎。兩種輪流：
   ① 黃金光龍：從時鐘法陣飛出來 ➜ 繞怪獸一圈（真的繞到後面去）➜ 穿過胸口
   ② 冰晶鳳凰：從主角背後展翅飛起來 ➜ 衝過去把怪獸凍住 ➜ 碎開
   圖 ＝ h/ultd.webp（上半 ＝ 顏色、下半 ＝ 形狀）、h/ultp.webp（左半 ＝ 顏色、右半 ＝ 形狀）。一個大招只畫 1 次。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, TAU = U.TAU, eo = U.eo, ss = W.ss, rnd = U.rnd, P = W.Game.prototype, HD = '../../world1/h/';
  function tex(n) { var t = E3.tex(HD + n, 0); if (!t.w1) { t.w1 = 1; t.premultiplyAlpha = false; } return t; }
  W.ultPre = function () { tex('ultd'); tex('ultp'); };

  /* ===== 黃金光龍：一條會轉彎的光帶，照著一條看不見的路走（頭在前面，尾巴跟著）===== */
  var N = 96, M = 5;
  W.LongDragon = function (e) {
    var q = this, g = q.g = new T.BufferGeometry(), n = (N + 1) * (M + 1), u = new Float32Array(n * 2), ix = [], i, j, a; q.pos = new Float32Array(n * 3); q.len = new Float32Array(n);
    for (i = 0; i <= N; i++) for (j = 0; j <= M; j++) { a = i * (M + 1) + j; u[a * 2] = i / N; u[a * 2 + 1] = j / M; if (i && j) ix.push(a - M - 2, a - 1, a, a - M - 2, a, a - M - 1); }
    g.setAttribute('position', new T.BufferAttribute(q.pos, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.setAttribute('aL', new T.BufferAttribute(q.len, 1)); g.setIndex(ix);
    q.m = W.pm(W.shm({ tr: 1, side: T.DoubleSide, u: { t: tex('ultd'), uA: 1 }, vd: 'attribute float aL;varying float vL;', v: 'wp=vec4(p,1.);vL=aL;', fd: 'uniform sampler2D t;uniform float uA;varying float vL;', f: 'if(vL<0.)discard;vec3 c=texture2D(t,vec2(vUv.x,.502+vUv.y*.496)).rgb;float a=texture2D(t,vec2(vUv.x,.002+vUv.y*.496)).r;float n=texture2D(uN,vec2(vUv.x*2.4-uTm*1.7,vUv.y*.7)).r,w=pow(.5+.5*sin(vUv.x*22.-uTm*17.),6.);float l=dot(c,vec3(.3,.59,.11));c=c*c*c*(.95+.35*n)+c*c*.40+c*.05;c+=vec3(1.,.66,.22)*w*l*.85*a;c+=vec3(1.3,.9,.4)*exp(-vL*1.6)*a;gl_FragColor=vec4(c*uA*1.12,a*uA);' })); q.m.depthWrite = false;
    q.o = new T.Mesh(g, q.m); q.o.frustumCulled = false; q.o.renderOrder = 8; q.o.visible = false; e.S.add(q.o);
  };
  W.LongDragon.prototype = {
    /* L ＝ 全部的點；len ＝ 龍有多長 */
    path: function (L, len) { var q = this, c = new T.CatmullRomCurve3(L.map(function (p) { return V(p[0], p[1], p[2]); }), false, 'catmullrom', .5), i; c.arcLengthDivisions = 260; q.c = c; q.L = c.getLength(); q.D = len; q.P = []; for (i = 0; i <= 300; i++) q.P.push(c.getPointAt(i / 300)); q.o.visible = true; },
    pt: function (s, v) { var q = this, k = s / q.L * 300, P = q.P, i; if (k <= 0) return v.copy(P[1]).sub(P[0]).multiplyScalar(k).add(P[0]); if (k >= 300) return v.copy(P[300]).sub(P[299]).multiplyScalar(k - 300).add(P[300]); i = Math.floor(k); return v.copy(P[i]).lerp(P[Math.min(300, i + 1)], k - i); },
    /* s ＝ 頭走了多遠 */
    up: function (s, t, a) {
      var q = this, i, j, k, h = q.D / 3.78 / 2, A = V(), B = V(), C = V(), D = V(), N0 = V(), Y = V(0, 1, 0), p = q.pos, x; q.m.uniforms.uA.value = a; q.hd = q.pt(s, V());
      for (i = 0; i <= N; i++) {
        x = s - (1 - i / N) * q.D; q.pt(x, A); q.pt(x + .18, B); q.pt(x - .18, C); B.sub(C).normalize(); D.copy(Y).addScaledVector(B, -Y.dot(B)); /* pl ＝ 在同一個平面上繞圈（變身成龍的時候），身體不會扭成一條帶子 */ if (q.pl) N0.set(-B.y, B.x, 0).normalize(); else if (i === 0) N0.copy(D).normalize(); else { N0.addScaledVector(B, -N0.dot(B)).normalize(); if (D.lengthSq() > .02) N0.lerp(D.normalize(), .10).normalize(); }
        A.addScaledVector(N0, Math.sin(x * .85 - t * 9) * .26 * (1 - i / N * .75)); for (j = 0; j <= M; j++) { k = i * (M + 1) + j; p[k * 3] = A.x + N0.x * h * (j / M * 2 - 1); p[k * 3 + 1] = A.y + N0.y * h * (j / M * 2 - 1); p[k * 3 + 2] = A.z + N0.z * h * (j / M * 2 - 1); q.len[k] = x; }
      }
      q.g.attributes.position.needsUpdate = q.g.attributes.aL.needsUpdate = true;
    }
  };

  /* ===== 冰晶鳳凰：一張會拍翅膀的光（翅膀照肩膀轉、尾羽飄）===== */
  W.IcePhx = function (e) {
    var q = this, g = new T.PlaneGeometry(2, 1.2216, 28, 16); q.m = W.pm(W.shm({ tr: 1, side: T.DoubleSide, u: { t: tex('ultp'), uA: 1, uF: 0, uB: 0 }, vd: 'uniform float uF,uB;', v: 'float s=sign(p.x),d=max(abs(p.x)-.13,0.),k=smoothstep(0.,.55,d),a=uF*(.35+.65*k),b=uB;float c=cos(a),n=sin(a);if(d>0.){float y=p.y+.02;p.y=-.02+y*c+d*n;p.x=s*(.13+d*c-y*n);p.z+=d*sin(b*(.5+.5*k));p.x-=s*d*(1.-cos(b))*.8;}float w=max(-.08-p.y,0.)*step(abs(position.x),.42);p.x+=sin(uTm*6.+p.y*7.)*w*.16;p.z-=w*.35;wp=modelMatrix*vec4(p,1.);', fd: 'uniform sampler2D t;uniform float uA;', f: 'vec3 c=texture2D(t,vec2(.002+vUv.x*.496,vUv.y)).rgb;float a=texture2D(t,vec2(.502+vUv.x*.496,vUv.y)).r;float n=texture2D(uN,vUv*vec2(1.2,.8)+vec2(0.,-uTm*.5)).r,l=dot(c,vec3(.3,.59,.11));c=c*c*(.85+.45*n)+c*.14;c+=vec3(.45,.85,1.2)*smoothstep(.55,.8,n)*l*a*.7;gl_FragColor=vec4(c*uA*1.10,a*uA*.94);' })); q.m.depthWrite = false;
    q.o = new T.Mesh(g, q.m); q.o.frustumCulled = false; q.o.renderOrder = 8; q.o.visible = false; e.S.add(q.o);
  };

  /* ===== 大招的流程：f ＝ 打中的那一刻要做的事 ===== */
  var KD = ['dragon', 'phx'];
  P.ult = function (b, f) {
    var g = this, p = g.p, e = g.e, c = b.core(), k = g.forceU || KD[(g.un = g.un === undefined ? (Math.random() < .5 ? 0 : 1) : g.un + 1) % 2], x0 = p.x, y0 = p.y, by = g.cur && g.cur.gap ? g.cur.gap[2] : p.y, hx = (g.cur && g.cur.gap ? g.cur.gap[0] : p.x) - 3.2, hy = by + 1.9, t = 0, hit = 0, u = g.U = g.U || {}, D0 = g.cam.D, yw = g.cam.yaw, q;
    p.st = 'mode'; p.on = 0; p.vx = p.vy = 0; p.dir = 1; g.hero.pit = 0; g.hero.fl = 0; g.hero.sq = 0; g.hero.ckOn = 1; g.tw(g.cam, 'D', D0 * 1.10, .7); g.tw(g.cam, 'yaw', yw + .13, 1.0); g.wow(k === 'dragon' ? '黃金光龍！' : '冰晶鳳凰！');
    if (k === 'dragon') {
      q = u.d = u.d || new W.LongDragon(e); q.path([[hx - 2.6, hy + .7, -1.6], [hx - .4, hy + 1.9, -.6], [hx + 2.4, hy + 2.1, 1.6], [c.x - 1.4, c.y + 1.2, 3.6], [c.x + 1.8, c.y + .7, 3.2], [c.x + 3.6, c.y + .7, .2], [c.x + 1.9, c.y + .9, -3.4], [c.x - 1.8, c.y + .9, -3.4], [c.x - 3.6, c.y + .3, .2], [c.x - 1.9, c.y - .5, 3.3], [c.x + .1, c.y, 1.7], [c.x + 2.4, c.y + 1.5, -1.4], [c.x + 5.6, c.y + 4.6, -4.6], [c.x + 10, c.y + 11, -9]], 12.5);
      W.fx(e, 'clock', { x: hx - 2.4, y: hy + .8, z: -1.7, s: 6.4, d: 1.7, rv: 2.2, a: 1.1, hold: 1, ro: 6 });
    } else { q = u.p = u.p || new W.IcePhx(e); q.o.visible = true; W.fx(e, 'pillar', { x: hx - .4, y: hy + 1.2, z: -1.8, s: 9, d: 1.3, a: .9, hold: 1, ro: 6 }); }
    var SL = k === 'dragon' ? .80 : 1, HT = k === 'dragon' ? 1.55 : 1.42, sh = k === 'dragon' ? q.L * .70 : 0, col = lin(k === 'dragon' ? '#ffd257' : '#9fe8ff');
    g.mode = function (dt) {
      t += dt; var m = eo(clamp(t / .34, 0, 1)); if (t < HT - .22) { p.x = lerp(x0, hx, m); p.y = lerp(y0, hy, m) + Math.sin(t * 3) * .10; g.hero.set('glide'); }
      /* 主角跟著一起衝過去，同一刻砍下去 */
      else if (!hit) { m = clamp((t - HT + .22) / .22, 0, 1); m = m * m; g.hero.set('dash'); p.x = lerp(hx, c.x - 1.5, m); p.y = lerp(hy, c.y - .75, m); g.kick = 1; }
      if (t >= HT && !hit) { hit = 1; g.mode = null; p.st = 'play'; p.sl = p.slm = .42; g.hero.cn = 0; p.vx = 2; p.vy = 5; p.ez = .7; p.aj = 1; f(k); g.tw(g.cam, 'yaw', yw, 1.6); g.after(1.0, function () { g.hero.ckOn = 0; }); }
    };
    /* 光龍、鳳凰自己的時間（主角落地以後還會繼續飛走）*/
    u.f = function (dt) {
      u.t += dt; var s, a, r, i, z; if (k === 'dragon') {
        s = u.t < HT ? Math.pow(u.t / HT, 1.25) * sh : sh + (u.t - HT) * 34; a = clamp(u.t / .15, 0, 1) * (1 - ss(HT + .75, HT + 1.15, u.t)); q.up(s, u.t, a); for (i = 0; i < 3; i++) { z = q.hd; e.p(z.x + rnd(-.9, .5), z.y + rnd(-.7, .7), z.z + rnd(-.4, .5), rnd(-2, 1), rnd(-1.5, 1.5), rnd(-.5, .8), rnd(.4, .9), rnd(.14, .42), lin(i ? '#ffc94a' : '#fff0b8').multiplyScalar(1.3), i ? 0 : 3, 0, 1.4); } if (u.t > HT + 1.2) { q.o.visible = false; u.f = null; }
      } else {
        r = q.o; var g1 = eo(clamp(u.t / .55, 0, 1)), d = clamp((u.t - .92) / (HT - .92), 0, 1); d = d * d; z = u.t > HT ? (u.t - HT) : 0; r.position.set(lerp(lerp(hx - .4, hx - .2, g1), c.x, d) + z * 5, lerp(lerp(hy - 1.5, hy + 2.7, g1), c.y + .3, d) + z * 9, lerp(-1.9, 1.7, d) - z * 6); s = lerp(.4, 4.6, g1) * lerp(1, .92, d); r.scale.setScalar(s); r.rotation.set(-.10 + .42 * d, .18 + .30 * d, -.10 * d);
        q.m.uniforms.uF.value = .05 + .42 * Math.sin(u.t * 8.2) * (1 - .6 * d); q.m.uniforms.uB.value = .25 + .30 * Math.cos(u.t * 8.2) - .75 * d; a = clamp(u.t / .22, 0, 1) * (1 - ss(HT + .10, HT + .50, u.t)); q.m.uniforms.uA.value = a; for (i = 0; i < 4; i++) e.p(r.position.x + rnd(-s, s) * .9, r.position.y + rnd(-.4, .5) * s, r.position.z + rnd(-.3, .3), rnd(-1, 1), rnd(-2.4, -.3), 0, rnd(.5, 1.1), rnd(.12, .36), lin(i % 2 ? '#9fe8ff' : '#e8fbff').multiplyScalar(1.2), i % 3 ? 0 : 3, 1, .8); if (u.t > HT + .55) { r.visible = false; u.f = null; }
      }
    }; u.t = 0; g.uc = col;
  };
  var SP0 = P.step; P.step = function (dt) { var g = this; SP0.call(g, dt); if (g.U && g.U.f) g.U.f(g.dt); };
  var EN0 = P.enter; P.enter = function (z) { var g = this, u = g.U; if (u) { u.f = null; if (u.d) u.d.o.visible = false; if (u.p) u.p.o.visible = false; } g.cam.yaw = .16; EN0.call(g, z); W.ultPre(); };
})();
