/* 從 review2/_fx3d.js 複製（_build.js） */
/* review2/_fx3d.js — 🪄 寵物 3D 特效 動畫（第八十五次 重做：老師「太 幼稚、千篇一律、都 是 轉圈圈」➜ 最 帥、最 酷、最 震撼；18 種，每 一種 動法 都 不 一樣）
 * 網站 自己 用 畫布 算 3D（透視：遠 的 小、近 的 大、照 遠近 排序），不是 外面 的 AI、不 送 學生 資料 出去。只寫 ES5。
 * FX3.play(容器, {pet:'🐶', img:'ph/dog_1.jpg', name:'Lucky', col:'#8D5524', k:特效 號碼, seed:作品 亂數}) ➜ 回傳 stop()
 * 同 一種 特效，每 個 作品 也 不 一樣：seed 決定 配色（3 套）、鏡頭 角度、速度、粒子 方向。
 * 品質 規則（第八十一次 照舊）：寵物 照片 完全 不 透明、寵物 保護 區（前面 的 粒子 在 寵物 一圈 裡 變 淡）、名字／特效 名稱 有 深色 圓角 底。 */
var FX3 = (function () {
  var LIST = [['💥', '星塵 衝擊波', 0], ['🔥', '烈焰 爆發', 80], ['⚡', '雷霆 降臨', 81], ['🌊', '深海 龍捲', 82], ['🌌', '曲速 穿越', 83], ['🐉', '神龍 騰空', 84],
    ['💎', '水晶 結界', 85], ['☀️', '天神 聖光', 86], ['☄️', '流星 轟炸', 87], ['🕳️', '黑洞 引力', 88], ['🛡️', '能量 護盾', 89], ['🌋', '熔岩 裂地', 90],
    ['🧊', '極地 冰封', 91], ['🌠', '極光 天幕', 92], ['🔮', '符文 魔法陣', 93], ['💫', '超新星 爆發', 94], ['🪐', '星環 行星', 96], ['👑', '傳說 覺醒', 98]];
  /* 每 種 特效 3 套 配色（seed 挑）：[亮, 主, 深] */
  var PAL = [[['#FFFFFF', '#7FDBFF', '#3D5AFE'], ['#FFFFFF', '#FF7AE6', '#7C4DFF'], ['#FFFFFF', '#FFE680', '#FF6D00']],
    [['#FFF4B8', '#FF8A1A', '#D50000'], ['#E0F7FF', '#40C4FF', '#2962FF'], ['#F3E5FF', '#B388FF', '#6200EA']],
    [['#FFFFFF', '#FFE34A', '#2979FF'], ['#FFFFFF', '#B388FF', '#651FFF'], ['#FFFFFF', '#69F0AE', '#00BFA5']],
    [['#E8FBFF', '#4FC3F7', '#0A3D91'], ['#E0FFF4', '#1DE9B6', '#00695C'], ['#EDE7FF', '#7C4DFF', '#1A237E']],
    [['#FFFFFF', '#80D8FF', '#1A237E'], ['#FFFFFF', '#FF80AB', '#4A148C'], ['#FFFFFF', '#FFD180', '#BF360C']],
    [['#FFF2B3', '#36E08A', '#0A5F3A'], ['#FFE0B2', '#FF6D00', '#8E1600'], ['#E1F5FE', '#29B6F6', '#01579B']],
    [['#FFFFFF', '#8FF2FF', '#5E35B1'], ['#FFFFFF', '#FF8AD8', '#AD1457'], ['#FFFFFF', '#B9F6CA', '#00796B']],
    [['#FFFFFF', '#FFD54A', '#FF8F00'], ['#FFFFFF', '#FFF59D', '#F9A825'], ['#FFFFFF', '#FFE0B2', '#E65100']],
    [['#FFFFFF', '#FFAB40', '#DD2C00'], ['#FFFFFF', '#84FFFF', '#0091EA'], ['#FFFFFF', '#EA80FC', '#6A1B9A']],
    [['#FFFFFF', '#B388FF', '#12005E'], ['#FFFFFF', '#FF9E80', '#3E0000'], ['#FFFFFF', '#80DEEA', '#002F3D']],
    [['#FFFFFF', '#18FFFF', '#0050A0'], ['#FFFFFF', '#76FF03', '#1B5E20'], ['#FFFFFF', '#FF4081', '#880E4F']],
    [['#FFF59D', '#FF6D00', '#3E0A00'], ['#FFECB3', '#FF3D00', '#2A0000'], ['#FFF9C4', '#FFAB00', '#4E2600']],
    [['#FFFFFF', '#B3E5FC', '#01579B'], ['#FFFFFF', '#E1F5FE', '#4FC3F7'], ['#FFFFFF', '#CE93D8', '#4A148C']],
    [['#E0FFF4', '#64FFDA', '#7C4DFF'], ['#FFF0FA', '#FF80AB', '#00E5FF'], ['#F1FFE0', '#B2FF59', '#00B0FF']],
    [['#FFFFFF', '#EA80FC', '#4A148C'], ['#FFFFFF', '#FFD740', '#BF360C'], ['#FFFFFF', '#64FFDA', '#004D40']],
    [['#FFFFFF', '#FFD180', '#FF1744'], ['#FFFFFF', '#80D8FF', '#651FFF'], ['#FFFFFF', '#FF80AB', '#AA00FF']],
    [['#FFFFFF', '#FFE0B2', '#5D4037'], ['#FFFFFF', '#B2EBF2', '#006064'], ['#FFFFFF', '#F8BBD0', '#4A148C']],
    [['#FFFFFF', '#FFD54A', '#FF6D00'], ['#FFFFFF', '#FFD54A', '#7C4DFF'], ['#FFFFFF', '#FFD54A', '#00B8D4']]];
  function unlocked(sc) { var n = 0; for (var i = 0; i < LIST.length; i++) if (sc >= LIST[i][2]) n = i + 1; return Math.max(1, n); }
  var IMG = {};
  function play(host, o) {
    o = o || {}; var k = Math.max(0, Math.min(LIST.length - 1, o.k || 0)), sd = (o.seed || 1) >>> 0, C = PAL[k][sd % 3];
    var cv = document.createElement('canvas'), x = cv.getContext('2d'), stop = false, t0 = 0, P = [], FX = [], flash = 0, shake = 0, punch = 0;
    host.innerHTML = ''; host.appendChild(cv); cv.className = 'r2f3c';
    var W = 0, H = 0, DPR = Math.min(2, window.devicePixelRatio || 1);
    function size() { var r = host.getBoundingClientRect(); W = r.width || 400; H = r.height || 400; cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + 'px'; cv.style.height = H + 'px'; x.setTransform(DPR, 0, 0, DPR, 0, 0); }
    size(); var RS = function () { size(); }; window.addEventListener('resize', RS);
    var img = null; if (o.img) { img = IMG[o.img]; if (!img) { img = new Image(); img.src = o.img; IMG[o.img] = img; } }
    var rr = function (i) { var v = Math.sin((sd + 1) * 9301 + i * 49297) * 233280; return v - Math.floor(v); };
    var tilt = 0.18 + rr(1) * 0.32, spd = 0.8 + rr(2) * 0.45, dir = rr(3) > 0.5 ? 1 : -1;
    var yaw = 0, pitch = tilt, FOC = 560;
    /* 3D ➜ 畫面（鏡頭 先 繞 y 轉 yaw，再 往 下 看 pitch）*/
    function pj(px, py, pz) { var c = Math.cos(yaw), s = Math.sin(yaw), X = px * c - pz * s, Z1 = px * s + pz * c, cp = Math.cos(pitch), sp = Math.sin(pitch), Y = py * cp - Z1 * sp, Z = py * sp + Z1 * cp + 520, sc = FOC / Math.max(40, Z), u = Math.min(W, H) / 600;
      return { x: W / 2 + X * sc * u, y: H * 0.52 + Y * sc * u, s: sc * u, z: Z }; }
    function R(a, b) { return a + Math.random() * (b - a); }
    function add(p) { P.push(p); if (P.length > 1100) P.shift(); }
    var PR = function () { return Math.min(W, H) * 0.25; };   /* 寵物 半徑 */
    /* ── 各 種 特效 的 產生 ── */
    function emit(t, dt) {
      var i, a;
      switch (k) {
        case 0: if (Math.random() < .03) ring(C[1], 12); for (i = 0; i < 3; i++) { a = R(0, 6.283); add({ x: Math.cos(a) * 40, y: R(-40, 40), z: Math.sin(a) * 40, vx: Math.cos(a) * R(3, 7), vy: R(-1.5, 1.5), vz: Math.sin(a) * R(3, 7), r: R(1.5, 3.5), c: C[i % 2], l: R(1, 2), tr: 1 }); } break;
        case 1: for (i = 0; i < 6; i++) { a = R(0, 6.283); var rd = R(150, 230); add({ x: Math.cos(a) * rd, y: 170, z: Math.sin(a) * rd, vx: -Math.cos(a) * .6, vy: R(-6, -3.5), vz: -Math.sin(a) * .6, r: R(8, 18), c: C[i % 3], l: R(.8, 1.4), fire: 1 }); }
          if (Math.random() < .25) add({ x: R(-200, 200), y: 160, z: R(-200, 200), vx: R(-1, 1), vy: R(-8, -5), vz: R(-1, 1), r: 2, c: '#FFF4B8', l: 2.2, tr: 1 }); break;
        case 2: if (Math.random() < .05) bolt(); for (i = 0; i < 2; i++) add({ x: R(-300, 300), y: R(-260, -200), z: R(-250, 250), vx: 0, vy: R(10, 16), vz: 0, r: 1.2, c: '#BFD3FF', l: .6, tr: 1, rain: 1 }); break;
        case 3: for (i = 0; i < 5; i++) { var h = R(0, 1); add({ ang: R(0, 6.283), hy: 170 - h * 420, rad: 30 + h * 210, vy: -2.4, r: R(2, 6), c: C[i % 3], l: R(2, 3), tor: 1 }); } break;
        case 4: for (i = 0; i < 9; i++) { a = R(0, 6.283); var d = R(60, 420); add({ x: Math.cos(a) * d, y: Math.sin(a) * d * .7, z: 1200, vx: 0, vy: 0, vz: -R(28, 46), r: R(1.2, 2.6), c: C[i % 3], l: 3, tr: 1, warp: 1 }); } break;
        case 5: break;
        case 6: if (t < 3.5 && Math.random() < .5) { var th = R(0, 6.283), ph = R(.2, 1.5); add({ th: th, ph: ph, rd: 600, r: R(8, 16), c: C[i % 3 || 1], l: 99, shard: 1 }); } if (Math.random() < .3) add({ x: R(-260, 260), y: R(-260, 160), z: R(-260, 260), vx: 0, vy: -.4, vz: 0, r: R(1.5, 3), c: C[0], l: 2, tr: 1 }); break;
        case 7: for (i = 0; i < 3; i++) add({ x: R(-300, 300), y: -340, z: R(-260, 260), vx: R(-.2, .2), vy: R(1.2, 2.6), vz: 0, r: R(2, 4), c: C[i % 2], l: R(3, 4), tr: 1 }); break;
        case 8: if (Math.random() < .09) { var sx = R(-360, 100), sz = R(-250, 250); add({ x: sx, y: -420, z: sz, vx: R(7, 10), vy: R(11, 15), vz: 0, r: R(6, 11), c: C[1], l: 3, met: 1 }); } break;
        case 9: for (i = 0; i < 6; i++) { a = R(0, 6.283); var dd = R(200, 380); add({ ang: a, rad: dd, hy: R(-12, 12), r: R(1.5, 3.5), c: C[i % 3], l: 6, bh: 1 }); } break;
        case 10: if (Math.random() < .08) { var hit = [R(-1, 1), R(-1, .6), R(-1, 1)], m = Math.sqrt(hit[0] * hit[0] + hit[1] * hit[1] + hit[2] * hit[2]) || 1; FX.push({ hit: [hit[0] / m * 230, hit[1] / m * 230, hit[2] / m * 230], l: .9 }); shake = 4; } break;
        case 11: for (i = 0; i < 3; i++) { a = R(0, 6.283); var r2 = R(40, 260); add({ x: Math.cos(a) * r2, y: 170, z: Math.sin(a) * r2, vx: R(-1.5, 1.5), vy: R(-13, -7), vz: R(-1.5, 1.5), g: .35, r: R(4, 9), c: C[i % 3], l: 3, fire: 1 }); } break;
        case 12: for (i = 0; i < 5; i++) add({ x: -420, y: R(-280, 160), z: R(-260, 260), vx: R(10, 18), vy: R(-.5, 1.5), vz: R(-1, 1), r: R(1.5, 3.5), c: '#FFFFFF', l: 2, tr: 1 }); if (t < 4 && Math.random() < .2) { a = R(0, 6.283); var r3 = R(170, 280); FX.push({ spike: [Math.cos(a) * r3, Math.sin(a) * r3], h: R(110, 230), g: 0, l: 99 }); } break;
        case 13: if (Math.random() < .5) add({ x: R(-300, 300), y: R(-280, 150), z: R(-300, 300), vx: 0, vy: -.3, vz: 0, r: R(1, 2.4), c: '#FFFFFF', l: 3, tr: 1 }); break;
        case 14: if (Math.random() < .4) { a = R(0, 6.283); add({ x: Math.cos(a) * 190, y: 150, z: Math.sin(a) * 190, vx: 0, vy: R(-3, -1.5), vz: 0, r: R(2, 4), c: C[1], l: 3, tr: 1, rune: 1, ch: 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ'.charAt(Math.floor(R(0, 12))) }); } break;
        case 15: if (Math.random() < .018 || t < .15) { nova(); } break;
        case 16: if (Math.random() < .5) add({ x: R(-500, 500), y: R(-350, 350), z: R(200, 700), vx: 0, vy: 0, vz: 0, r: R(.6, 1.6), c: '#FFFFFF', l: 4, tr: 1 }); break;
        case 17: if (Math.random() < .03) bolt(); if (Math.random() < .02) ring(C[1], 14); for (i = 0; i < 2; i++) add({ x: R(-280, 280), y: -340, z: R(-240, 240), vx: 0, vy: R(1.5, 3), vz: 0, r: R(2, 4), c: i ? C[0] : C[1], l: 3.5, tr: 1 }); break;
      }
    }
    function ring(c, sp) { FX.push({ ring: 1, r: 30, sp: sp, c: c, l: 1.2 }); punch = 1; }
    function nova() { FX.push({ nova: 1, r: 20, l: 2 }); flash = .9; shake = 16; punch = 1.4; for (var b = 0; b < 220; b++) { var a = R(0, 6.283), e = R(-1, 1), q = Math.sqrt(1 - e * e), v = R(6, 15); add({ x: 0, y: 0, z: 0, vx: Math.cos(a) * q * v, vy: e * v, vz: Math.sin(a) * q * v, r: R(2, 5), c: C[b % 3], l: R(.8, 1.6), tr: 1 }); } }
    function bolt() { var pts = [], sx = R(-260, 260), sz = R(-160, 160), y = -420, tx = R(-1, 1) * 120; while (y < 150) { pts.push([sx + R(-40, 40), y, sz + R(-40, 40)]); y += R(28, 55); sx += (tx - sx) * .25; sz *= .75; } pts.push([tx, 160, 0]); FX.push({ bolt: pts, l: .32 }); flash = .65; shake = 10; punch = 1; }
    var last = 0, dragon = [];
    function frame(ts) {
      if (stop) return; if (!t0) { t0 = ts; last = ts; } var t = (ts - t0) / 1000, dt = Math.min(.05, (ts - last) / 1000); last = ts; var f60 = dt * 60;
      var intro = Math.min(1, t / 1.2), ease = 1 - Math.pow(1 - intro, 3);
      /* 鏡頭：每 種 不 一樣（不 是 全部 轉圈）*/
      if (k === 4) { yaw = Math.sin(t * .3) * .15; pitch = .05; }
      else if (k === 8 || k === 2 || k === 12) { yaw = dir * (.35 + Math.sin(t * .4) * .2); pitch = tilt; }
      else if (k === 13 || k === 7) { yaw = Math.sin(t * .25) * .3; pitch = -.08 + Math.sin(t * .3) * .05; }
      else if (k === 16 || k === 9) { yaw = dir * t * .18 * spd; pitch = .42; }
      else if (k === 15 || k === 0) { yaw = Math.sin(t * .35) * .25; pitch = tilt * .6; }
      else { yaw = dir * (t * .16 * spd + Math.sin(t * .5) * .3); pitch = tilt; }
      /* 背景 */
      var bg = x.createRadialGradient(W / 2, H * .5, 10, W / 2, H * .5, Math.max(W, H) * .8);
      bg.addColorStop(0, C[2] + '66'); bg.addColorStop(.5, '#070A1C'); bg.addColorStop(1, '#010208'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
      x.save(); if (shake > 0) { x.translate(R(-shake, shake), R(-shake, shake)); shake *= Math.pow(.86, f60); if (shake < .3) shake = 0; }
      x.globalCompositeOperation = 'lighter';
      /* 地面：不同 特效 不同 地面 */
      ground(t, ease);
      /* 開場：光 被 吸 進 中心 ➜ 1.2 秒 爆開 */
      if (t < 1.2) for (var c2 = 0; c2 < 7; c2++) { var a3 = R(0, 6.283), d3 = (1.2 - t) * 500; add({ x: Math.cos(a3) * d3, y: R(-220, 120), z: Math.sin(a3) * d3, vx: -Math.cos(a3) * 7, vy: 0, vz: -Math.sin(a3) * 7, r: 2.5, c: C[1], l: .35, tr: 1 }); }
      if (t >= 1.2 && t - dt < 1.2) { flash = 1; shake = 15; punch = 1.3; ring(C[0], 16); for (var b = 0; b < 170; b++) { var a4 = R(0, 6.283), e = R(-1, 1); add({ x: 0, y: 0, z: 0, vx: Math.cos(a4) * R(4, 12), vy: e * 8, vz: Math.sin(a4) * R(4, 12), r: R(2, 6), c: C[b % 3], l: R(.6, 1.3), tr: 1 }); } }
      if (t > 1) emit(t, dt);
      /* 背景 大 東西（在 寵物 後面）*/
      backFX(t, ease);
      /* 粒子 */
      var D = [], i, p, px, py, pz;
      for (i = P.length - 1; i >= 0; i--) { p = P[i]; p.l -= dt; if (p.l <= 0) { P.splice(i, 1); continue; }
        if (p.tor) { p.hy += p.vy * f60; p.ang += .1 * f60; p.rad = 30 + (170 - p.hy) / 420 * 210; px = Math.cos(p.ang) * p.rad; pz = Math.sin(p.ang) * p.rad; py = p.hy; }
        else if (p.bh) { p.rad -= (1.2 + 260 / p.rad) * f60; p.ang += (.02 + 3 / p.rad) * f60; if (p.rad < 26) { P.splice(i, 1); continue; } px = Math.cos(p.ang) * p.rad; pz = Math.sin(p.ang) * p.rad; py = p.hy * (p.rad / 200); }
        else if (p.shard) { p.rd += (250 - p.rd) * .06 * f60; px = Math.sin(p.ph) * Math.cos(p.th) * p.rd; py = -Math.cos(p.ph) * p.rd + 40; pz = Math.sin(p.ph) * Math.sin(p.th) * p.rd; }
        else { p.x += p.vx * f60; p.y += p.vy * f60; p.z += p.vz * f60; if (p.g) p.vy += p.g * f60; if (!p.warp && !p.met && !p.rain) { p.vx *= Math.pow(.975, f60); p.vz *= Math.pow(.975, f60); }
          if (p.met && p.y > 160) { P.splice(i, 1); impact(p.x, p.z); continue; } px = p.x; py = p.y; pz = p.z; }
        var q = pj(px, py, pz); if (q.z < 60) continue; D.push([q, p]); }
      D.sort(function (a, b) { return b[0].z - a[0].z; });
      var cx = W / 2, cy = H * .52, pr = PR();
      var drawP = function (q, p, front) { var al = Math.min(1, p.l * 1.6); if (front) { var dx = q.x - cx, dy = q.y - cy, dd = Math.sqrt(dx * dx + dy * dy); if (dd < pr * 1.08) al *= Math.max(.12, (dd / (pr * 1.08)) * (dd / (pr * 1.08))); }
        x.globalAlpha = al; var r = Math.max(.6, p.r * q.s);
        if (p.rune) { x.fillStyle = p.c; x.font = 'bold ' + Math.round(r * 7) + 'px serif'; x.fillText(p.ch, q.x, q.y); return; }
        if (p.shard) { x.fillStyle = p.c; x.beginPath(); x.moveTo(q.x, q.y - r * 1.6); x.lineTo(q.x + r * .7, q.y); x.lineTo(q.x, q.y + r * 1.6); x.lineTo(q.x - r * .7, q.y); x.closePath(); x.fill(); return; }
        if (p.tr || p.met || p.fire) { var bq = pj(px0(p) - p.vx * (p.warp ? 2.5 : 3), py0(p) - p.vy * 3, pz0(p) - p.vz * (p.warp ? 2.5 : 3)); if (p.met) bq = pj(p.x - p.vx * 9, p.y - p.vy * 9, p.z);
          var gr = x.createLinearGradient(bq.x, bq.y, q.x, q.y); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, p.c); x.strokeStyle = gr; x.lineWidth = r * (p.met ? 1.6 : p.fire ? 1.3 : 1); x.lineCap = 'round'; x.beginPath(); x.moveTo(bq.x, bq.y); x.lineTo(q.x, q.y); x.stroke(); }
        x.fillStyle = p.c; x.beginPath(); x.arc(q.x, q.y, r, 0, 6.283); x.fill(); };
      for (i = 0; i < D.length; i++) if (D[i][0].z >= 520) drawP(D[i][0], D[i][1], false);
      /* 寵物 照片（不 透明）*/
      x.globalCompositeOperation = 'source-over'; pet(t, ease); x.globalCompositeOperation = 'lighter';
      for (i = 0; i < D.length; i++) if (D[i][0].z < 520) drawP(D[i][0], D[i][1], true);
      frontFX(t, ease, dt);
      x.globalCompositeOperation = 'source-over';
      if (flash > 0) { x.globalAlpha = Math.min(1, flash) * .7; x.fillStyle = k === 2 || k === 17 ? '#E8F0FF' : C[0]; x.fillRect(-20, -20, W + 40, H + 40); flash -= dt * 2.4; }
      x.restore(); x.globalAlpha = 1; punch = Math.max(0, punch - dt * 2.2);
      /* 字 */
      var fs = Math.max(18, Math.min(W, H) * .07); x.font = '900 ' + fs + 'px Andika, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (o.name) { var tw = x.measureText(o.name).width; x.fillStyle = 'rgba(4,6,18,.78)'; rrect(W / 2 - tw / 2 - 18, H * .9 - fs * .72, tw + 36, fs * 1.44, fs * .5); x.fill(); x.fillStyle = '#FFFFFF'; x.fillText(o.name, W / 2, H * .9); }
      var nm = LIST[k][0] + ' ' + LIST[k][1], f2 = Math.max(15, fs * .62); x.font = '900 ' + f2 + 'px sans-serif'; var t2 = x.measureText(nm).width; x.fillStyle = 'rgba(4,6,18,.78)'; rrect(W / 2 - t2 / 2 - 14, 8, t2 + 28, f2 * 1.5, f2 * .5); x.fill(); x.fillStyle = C[1]; x.fillText(nm, W / 2, 8 + f2 * .76);
      requestAnimationFrame(frame);
    }
    function px0(p) { return p.x; } function py0(p) { return p.y; } function pz0(p) { return p.z; }
    function rrect(a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
    function impact(ix, iz) { shake = 9; punch = .7; FX.push({ ring: 1, at: [ix, iz], r: 10, sp: 9, c: C[1], l: .7 }); for (var b = 0; b < 26; b++) { var a = R(0, 6.283); add({ x: ix, y: 160, z: iz, vx: Math.cos(a) * R(2, 6), vy: R(-7, -2), vz: Math.sin(a) * R(2, 6), g: .3, r: R(2, 4), c: C[b % 3], l: R(.5, 1), tr: 1 }); } }
    function poly(pts, close) { x.beginPath(); for (var i = 0; i < pts.length; i++) { var q = pj(pts[i][0], pts[i][1], pts[i][2]); if (i) x.lineTo(q.x, q.y); else x.moveTo(q.x, q.y); } if (close) x.closePath(); }
    function ground(t, e) {
      var i, a, rr2;
      if (k === 4 || k === 13 || k === 16) return;
      if (k === 11) { /* 裂縫 發光 */ for (i = 0; i < 9; i++) { a = i / 9 * 6.283 + rr(i) * .4; var pts = [[0, 170, 0]], r0 = 0; while (r0 < 330 * e) { r0 += 30 + rr(i * 7 + r0) * 30; var aa = a + (rr(i + r0) - .5) * .5; pts.push([Math.cos(aa) * r0, 170, Math.sin(aa) * r0]); }
          x.strokeStyle = C[1]; x.lineWidth = 4 + Math.sin(t * 6 + i) * 1.5; x.shadowColor = C[1]; x.shadowBlur = 22; x.globalAlpha = .9; poly(pts); x.stroke(); } x.shadowBlur = 0; return; }
      var n = k === 14 ? 4 : 2;
      for (var ring = 0; ring < n; ring++) { rr2 = (180 + ring * 60) * e; var yy = k === 14 ? 170 - ring * 120 : 170, rot = t * (ring % 2 ? -.5 : .5) * (k === 14 ? 1.5 : .6);
        x.strokeStyle = ring % 2 ? C[1] : C[0]; x.globalAlpha = k === 14 ? .75 : .45; x.lineWidth = k === 14 ? 3 : 2; x.shadowColor = C[1]; x.shadowBlur = 14;
        var pts2 = []; for (a = 0; a <= 72; a++) { var an = a / 72 * 6.283 + rot; pts2.push([Math.cos(an) * rr2, yy, Math.sin(an) * rr2]); } poly(pts2); x.stroke();
        if (k === 14) { var sides = 5 + ring, star = []; for (a = 0; a <= sides; a++) { var an2 = a * 2 / sides * 6.283 + rot; star.push([Math.cos(an2) * rr2, yy, Math.sin(an2) * rr2]); } poly(star); x.stroke(); } }
      x.shadowBlur = 0; }
    function backFX(t, e) {
      var i, a;
      if (k === 7 || k === 17) { /* 天上 光柱 */ for (i = 0; i < 7; i++) { a = -.5 + i / 6; var w = 30 + Math.sin(t * 2 + i) * 14, xx = W / 2 + a * W * .9, g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C[1] + 'AA'); g.addColorStop(1, 'rgba(0,0,0,0)');
          x.globalAlpha = .35 * e; x.fillStyle = g; x.beginPath(); x.moveTo(W / 2 + a * 80 - 10, -10); x.lineTo(xx - w, H); x.lineTo(xx + w, H); x.lineTo(W / 2 + a * 80 + 10, -10); x.fill(); } }
      if (k === 13) { /* 極光 簾幕（3D 彎曲）*/ for (var band = 0; band < 3; band++) { x.globalAlpha = .28; var col = C[band % 3], g2;
          for (i = 0; i < 60; i++) { var u = i / 59, xx2 = (u - .5) * 1100, zz = 300 + band * 120 + Math.sin(u * 7 + t * (1 + band * .3)) * 120, top = pj(xx2, -380 + Math.sin(u * 5 + t) * 40, zz), bot = pj(xx2, -60 + band * 30, zz);
            g2 = x.createLinearGradient(0, top.y, 0, bot.y); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(.6, col); g2.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g2; x.fillRect(top.x, top.y, Math.max(2, 1100 / 59 * top.s * 1.3), bot.y - top.y); } } }
      if (k === 9) { /* 黑洞 吸積盤 */ var q = pj(0, 0, 0), rg = x.createRadialGradient(q.x, q.y, PR() * .9, q.x, q.y, PR() * 2.4); rg.addColorStop(0, C[1] + 'CC'); rg.addColorStop(.4, C[2] + '55'); rg.addColorStop(1, 'rgba(0,0,0,0)'); x.globalAlpha = .9; x.fillStyle = rg; x.beginPath(); x.arc(q.x, q.y, PR() * 2.4, 0, 6.283); x.fill(); }
      if (k === 16) { /* 行星 環（後 半 圈）*/ planetRing(t, true); }
      if (k === 5) dragonDraw(t, true);
      if (k === 10) shield(t, true);
      if (k === 6) crystal(t, true);
      if (k === 12) spikes(true);
    }
    function frontFX(t, e, dt) {
      var i;
      for (i = FX.length - 1; i >= 0; i--) { var f = FX[i]; f.l -= dt; if (f.l <= 0) { FX.splice(i, 1); continue; }
        if (f.ring) { f.r += f.sp * dt * 60; var c0 = f.at || [0, 0], pts = []; for (var a = 0; a <= 60; a++) { var an = a / 60 * 6.283; pts.push([c0[0] + Math.cos(an) * f.r, f.at ? 160 : 0, c0[1] + Math.sin(an) * f.r]); }
          x.globalAlpha = Math.min(1, f.l * 1.4); x.strokeStyle = f.c; x.lineWidth = 6 * Math.min(1, f.l * 1.4); x.shadowColor = f.c; x.shadowBlur = 24; poly(pts); x.stroke(); x.shadowBlur = 0; }
        else if (f.bolt) { x.globalAlpha = Math.min(1, f.l * 4); x.strokeStyle = '#FFFFFF'; x.shadowColor = C[1]; x.shadowBlur = 30; x.lineWidth = 5; x.lineJoin = 'round'; poly(f.bolt); x.stroke(); x.lineWidth = 12; x.strokeStyle = C[1]; x.globalAlpha *= .35; poly(f.bolt); x.stroke(); x.shadowBlur = 0; }
        else if (f.nova) { f.r += 900 * dt; var q = pj(0, 0, 0), rad = f.r * q.s; x.globalAlpha = Math.max(0, f.l / 2); x.strokeStyle = C[1]; x.lineWidth = 18 * f.l; x.shadowColor = C[2]; x.shadowBlur = 40; x.beginPath(); x.ellipse(q.x, q.y, rad, rad * .35, 0, 0, 6.283); x.stroke();
          x.lineWidth = 6 * f.l; x.beginPath(); x.arc(q.x, q.y, rad * .8, 0, 6.283); x.stroke(); x.shadowBlur = 0; }
        else if (f.hit) { var q2 = pj(f.hit[0], f.hit[1], f.hit[2]); x.globalAlpha = f.l; x.strokeStyle = C[0]; x.lineWidth = 3; x.shadowColor = C[1]; x.shadowBlur = 20; for (var rr3 = 0; rr3 < 3; rr3++) { x.beginPath(); x.arc(q2.x, q2.y, (1 - f.l) * 90 * q2.s * (1 + rr3 * .4), 0, 6.283); x.stroke(); } x.shadowBlur = 0; } }
      if (k === 16) planetRing(t, false);
      if (k === 5) dragonDraw(t, false);
      if (k === 10) shield(t, false);
      if (k === 6) crystal(t, false);
      if (k === 12) spikes(false);
      if (k === 4) { /* 曲速 中心 光 */ var g = x.createRadialGradient(W / 2, H * .52, 0, W / 2, H * .52, Math.min(W, H) * .6); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, C[1] + '33'); x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0, 0, W, H); }
    }
    function planetRing(t, back) { var n = 140, i; x.lineWidth = 3; for (var b = 0; b < 3; b++) { var rad = 250 + b * 26; for (i = 0; i < n; i++) { var a = i / n * 6.283 + t * .2, z = Math.sin(a) * rad; if ((z > 0) !== back) continue; var q = pj(Math.cos(a) * rad, 0, z), q2 = pj(Math.cos(a + 6.283 / n) * rad, 0, Math.sin(a + 6.283 / n) * rad);
        x.globalAlpha = .5 + .2 * Math.sin(i * .7 + b); x.strokeStyle = C[b % 3]; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q2.x, q2.y); x.stroke(); } }
      var ma = t * .9, mq = pj(Math.cos(ma) * 340, -30, Math.sin(ma) * 340); if ((Math.sin(ma) > 0) === back) { x.globalAlpha = 1; var g = x.createRadialGradient(mq.x - 6 * mq.s, mq.y - 6 * mq.s, 2, mq.x, mq.y, 28 * mq.s); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, C[2]); x.fillStyle = g; x.beginPath(); x.arc(mq.x, mq.y, 28 * mq.s, 0, 6.283); x.fill(); } }
    function dragonDraw(t, back) { var seg = 46, i, pts = []; for (i = 0; i < seg; i++) { var u = t * 1.4 * spd - i * .13; pts.push([Math.cos(u) * (230 + Math.sin(u * 2) * 40), Math.sin(u * 1.7) * 140 - 40, Math.sin(u) * (230 + Math.sin(u * 2) * 40)]); }
      for (i = seg - 1; i > 0; i--) { var q = pj(pts[i][0], pts[i][1], pts[i][2]), q2 = pj(pts[i - 1][0], pts[i - 1][1], pts[i - 1][2]); if ((q.z >= 520) !== back) continue; var w = (1 - i / seg) * 26 + 6;
        x.globalAlpha = .95; x.strokeStyle = i % 4 < 2 ? C[1] : C[2]; x.lineWidth = w * q.s; x.lineCap = 'round'; x.shadowColor = C[1]; x.shadowBlur = 16; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q2.x, q2.y); x.stroke();
        if (i % 5 === 0) { x.fillStyle = C[0]; x.beginPath(); x.moveTo(q.x, q.y - w * q.s * .9); x.lineTo(q.x + 8 * q.s, q.y - w * q.s * 1.8); x.lineTo(q.x - 8 * q.s, q.y - w * q.s * .9); x.fill(); } }
      var hq = pj(pts[0][0], pts[0][1], pts[0][2]); if ((hq.z >= 520) === back) { x.globalAlpha = 1; x.fillStyle = C[0]; x.beginPath(); x.arc(hq.x, hq.y, 22 * hq.s, 0, 6.283); x.fill(); x.fillStyle = '#FF1744'; x.beginPath(); x.arc(hq.x + 6 * hq.s, hq.y - 5 * hq.s, 5 * hq.s, 0, 6.283); x.fill();
        if (Math.random() < .5) add({ x: pts[0][0], y: pts[0][1], z: pts[0][2], vx: R(-2, 2), vy: R(-2, 2), vz: R(-2, 2), r: R(4, 9), c: C[1], l: .6, fire: 1 }); } x.shadowBlur = 0; }
    function shield(t, back) { var rad = 235, i, j, pul = 1 + Math.sin(t * 3) * .02; x.lineWidth = 1.6; x.strokeStyle = C[1];
      for (i = 1; i < 9; i++) { var ph = i / 9 * 3.1416, pts = [], vis = 0; for (j = 0; j <= 48; j++) { var th = j / 48 * 6.283 + t * .2; var p = [Math.sin(ph) * Math.cos(th) * rad * pul, -Math.cos(ph) * rad * pul + 20, Math.sin(ph) * Math.sin(th) * rad * pul]; pts.push(p); }
        for (j = 0; j < 48; j++) { var q = pj(pts[j][0], pts[j][1], pts[j][2]), q2 = pj(pts[j + 1][0], pts[j + 1][1], pts[j + 1][2]); if ((q.z >= 520) !== back) continue; x.globalAlpha = back ? .22 : .5; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q2.x, q2.y); x.stroke(); } }
      for (j = 0; j < 12; j++) { var th2 = j / 12 * 6.283 + t * .2, pp = []; for (i = 0; i <= 24; i++) { var ph2 = i / 24 * 3.1416; pp.push([Math.sin(ph2) * Math.cos(th2) * rad, -Math.cos(ph2) * rad + 20, Math.sin(ph2) * Math.sin(th2) * rad]); }
        for (i = 0; i < 24; i++) { var a1 = pj(pp[i][0], pp[i][1], pp[i][2]), a2 = pj(pp[i + 1][0], pp[i + 1][1], pp[i + 1][2]); if ((a1.z >= 520) !== back) continue; x.globalAlpha = back ? .18 : .4; x.beginPath(); x.moveTo(a1.x, a1.y); x.lineTo(a2.x, a2.y); x.stroke(); } } }
    function crystal(t, back) { var i, n = 8; for (i = 0; i < n; i++) { var a = i / n * 6.283 + t * .15, r = 260, h = 150 + rr(i) * 140, b0 = [Math.cos(a) * r, 170, Math.sin(a) * r], top = [Math.cos(a) * r * .92, 170 - h * Math.min(1, t / 2), Math.sin(a) * r * .92];
        var q = pj(b0[0], b0[1], b0[2]); if ((q.z >= 520) !== back) continue; var w = 26, s1 = [b0[0] - Math.sin(a) * w, 170, b0[2] + Math.cos(a) * w], s2 = [b0[0] + Math.sin(a) * w, 170, b0[2] - Math.cos(a) * w];
        x.globalAlpha = .55; x.fillStyle = C[1]; poly([s1, top, s2], true); x.fill(); x.globalAlpha = .9; x.strokeStyle = C[0]; x.lineWidth = 2; poly([s1, top, s2], true); x.stroke(); } }
    function spikes(back) { for (var i = 0; i < FX.length; i++) { var f = FX[i]; if (!f.spike) continue; f.g = Math.min(1, f.g + .06); var b = [f.spike[0], 170, f.spike[1]], q = pj(b[0], b[1], b[2]); if ((q.z >= 520) !== back) continue;
        var w = 24, a = Math.atan2(b[2], b[0]), s1 = [b[0] - Math.sin(a) * w, 170, b[2] + Math.cos(a) * w], s2 = [b[0] + Math.sin(a) * w, 170, b[2] - Math.cos(a) * w], top = [b[0] * .9, 170 - f.h * f.g, b[2] * .9];
        x.globalAlpha = .6; x.fillStyle = C[1]; poly([s1, top, s2], true); x.fill(); x.globalAlpha = 1; x.strokeStyle = '#FFFFFF'; x.lineWidth = 1.5; poly([s1, top, s2], true); x.stroke(); } }
    function pet(t, e) { var pr = PR() * (1 + punch * .06) * (.6 + .4 * e), cx = W / 2, cy = H * .52 + Math.sin(t * 1.6) * 6, sq = Math.cos(Math.sin(t * .5) * .35);   /* 照片 輕輕 左右 轉（3D 感）*/
      x.globalAlpha = 1; x.save(); x.shadowColor = C[1]; x.shadowBlur = 40 + punch * 40; x.fillStyle = C[1]; x.beginPath(); x.ellipse(cx, cy, pr * sq + 6, pr + 6, 0, 0, 6.283); x.fill(); x.restore();
      if (img && img.complete && img.naturalWidth) { x.save(); x.beginPath(); x.ellipse(cx, cy, pr * sq, pr, 0, 0, 6.283); x.clip(); x.globalAlpha = 1; x.drawImage(img, cx - pr * sq, cy - pr, pr * 2 * sq, pr * 2);
          var sh = x.createLinearGradient(cx - pr, cy - pr, cx + pr, cy + pr); sh.addColorStop(0, 'rgba(255,255,255,' + (.18 + .1 * Math.sin(t * 2)) + ')'); sh.addColorStop(.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.25)'); x.fillStyle = sh; x.fillRect(cx - pr, cy - pr, pr * 2, pr * 2); x.restore(); }
      else { x.globalAlpha = 1; x.fillStyle = '#FFFFFF'; x.font = Math.round(pr * 1.3) + 'px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.pet || '🐾', cx, cy); }
      x.lineWidth = 4; x.strokeStyle = C[0]; x.beginPath(); x.ellipse(cx, cy, pr * sq, pr, 0, 0, 6.283); x.stroke();
      if (k === 17) { x.font = Math.round(pr * .55) + 'px sans-serif'; x.textAlign = 'center'; x.fillStyle = '#FFFFFF'; x.fillText('👑', cx, cy - pr - pr * .22); } }
    requestAnimationFrame(frame);
    return function () { stop = true; window.removeEventListener('resize', RS); };
  }
  return { LIST: LIST, unlocked: unlocked, play: play };
})();
