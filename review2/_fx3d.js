/* review2/_fx3d.js — 🪄 寵物 3D 特效 動畫（2026-12-08 第八十一次 老師 第 3、4 點：「AI 生圖 改成 3D 最酷炫、最帥、最震撼 的 特效＋動畫；打字＋發音 分數 愈 高，高階 特效 解鎖 愈 多」）
 * 網站 自己 用 畫布 算 3D（鏡頭 繞著 寵物 轉、粒子 有 前後 遠近），不是 外面 的 AI、不 送 學生 資料 出去。只寫 ES5。
 * FX3.play(容器, {pet:'🐶', name:'Lucky', col:'#8D5524', k:特效 號碼}) ➜ 回傳 stop()
 * 特效（愈 後面 愈 高階）：0 星光 環繞、1 火焰 光環、2 雷霆 風暴、3 水龍捲、4 銀河 漩渦、5 神龍 盤旋、6 水晶 結界、7 黃金 神光 */
var FX3 = (function () {
  var LIST = [['✨', '星光 環繞', 0], ['🔥', '火焰 光環', 80], ['⚡', '雷霆 風暴', 85], ['🌊', '水龍捲', 88], ['🌌', '銀河 漩渦', 91], ['🐉', '神龍 盤旋', 94], ['💎', '水晶 結界', 96], ['👑', '黃金 神光', 98]];
  var PAL = [['#FFFFFF', '#FFE680', '#B57BFF'], ['#FFF4B8', '#FF8A1A', '#FF2A00'], ['#FFFFFF', '#FFE34A', '#3FA9FF'], ['#E8FBFF', '#4FC3F7', '#0A6CFF'], ['#FFFFFF', '#A07BFF', '#FF5FD2'], ['#FFF2B3', '#36E08A', '#0A8F5A'], ['#FFFFFF', '#8FF2FF', '#7A5CFF'], ['#FFFFFF', '#FFD54A', '#FF9800']];
  function unlocked(sc) { var n = 0; for (var i = 0; i < LIST.length; i++) if (sc >= LIST[i][2]) n = i + 1; return Math.max(1, n); }
  function play(host, o) {
    o = o || {}; var k = o.k || 0, C = PAL[k], cv = document.createElement('canvas'), x = cv.getContext('2d'), stop = false, t0 = 0, P = [], bolts = [], flash = 0, shake = 0;
    host.innerHTML = ''; host.appendChild(cv); cv.className = 'r2f3c';
    var W = 0, H = 0, DPR = Math.min(2, window.devicePixelRatio || 1);
    function size() { var r = host.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + 'px'; cv.style.height = H + 'px'; x.setTransform(DPR, 0, 0, DPR, 0, 0); }
    size(); var RS = function () { size(); }; window.addEventListener('resize', RS);
    var cam = 0, F = 520;
    /* 3D ➜ 畫面：鏡頭 繞 y 軸 轉 cam；z 愈 大 愈 遠 */
    function pj(px, py, pz) { var c = Math.cos(cam), s = Math.sin(cam), X = px * c - pz * s, Z = px * s + pz * c + 420, sc = F / Z, u = Math.min(W, H) / 560;
      return { x: W / 2 + X * sc * u, y: H * 0.56 + py * sc * u, s: sc * u, z: Z }; }
    function add(p) { P.push(p); if (P.length > 900) P.shift(); }
    function R(a, b) { return a + Math.random() * (b - a); }
    function emit(t) {
      var n = k === 7 ? 3 : k >= 6 ? 6 : 4;   /* 彩帶 少 一點，不 變成 一片 霧 */
      for (var i = 0; i < n; i++) {
        var a = R(0, 6.283);
        if (k === 0) add({ x: Math.cos(a) * 150, y: R(-200, 120), z: Math.sin(a) * 150, vx: 0, vy: R(-.4, -.1), vz: 0, orb: R(.6, 1.2), r: R(2, 5), c: C[R(0, 1) > .5 ? 1 : 2], l: R(2, 4), st: 1 });
        else if (k === 1) add({ x: Math.cos(a) * R(90, 170), y: 130, z: Math.sin(a) * R(90, 170), vx: 0, vy: R(-3.6, -2), vz: 0, r: R(6, 14), c: C[i % 3], l: R(.9, 1.6), fire: 1 });
        else if (k === 3) { var h = R(0, 1); add({ ang: a, hy: 140 - h * 360, rad: 40 + h * 170, vy: -1.6, r: R(3, 7), c: C[i % 3], l: R(2, 3), tor: 1 }); }
        else if (k === 4) { var arm = i % 2, d = R(30, 260); add({ ang: arm * 3.14 + d / 60 + R(-.25, .25), rad: d, hy: R(-8, 8), r: R(1.5, 4), c: C[i % 3], l: R(3, 5), gal: 1 }); }
        else if (k === 6) add({ x: R(-1, 1) * 210, y: R(-220, 140), z: R(-1, 1) * 210, vx: 0, vy: 0, vz: 0, r: R(3, 6), c: C[i % 3], l: R(1.5, 3), st: 1 });
        else if (k === 7) add({ x: R(-260, 260), y: -320, z: R(-200, 200), vx: R(-.3, .3), vy: R(1.5, 3.5), vz: 0, r: R(3, 7), c: ['#FFD54A', '#FFFFFF', '#FF9800', '#FF4D79', '#4FC3F7'][i % 5], l: R(2.5, 4), conf: 1, sp: R(0, 6) });
        else add({ x: Math.cos(a) * 150, y: R(-150, 120), z: Math.sin(a) * 150, vx: 0, vy: R(-1, -.3), vz: 0, r: R(2, 4), c: C[i % 3], l: R(1, 2), st: 1 });
      }
      if (k === 2 && Math.random() < .045) { bolt(); }
    }
    function bolt() { var pts = [], sx = R(-180, 180), sz = R(-120, 120), y = -340; while (y < 60) { pts.push([sx + R(-30, 30), y, sz + R(-30, 30)]); y += R(30, 60); sx *= .8; sz *= .8; } pts.push([0, 40, 0]); bolts.push({ p: pts, l: .35 }); flash = .55; shake = 8; }
    var last = 0;
    function frame(ts) {
      if (stop) return; if (!t0) { t0 = ts; last = ts; } var t = (ts - t0) / 1000, dt = Math.min(.05, (ts - last) / 1000); last = ts;
      var intro = Math.min(1, t / 1.1);
      cam = t * (k >= 5 ? .55 : .4) + .4 * Math.sin(t * .5);
      /* 背景 */
      var g = x.createRadialGradient(W / 2, H * .55, 10, W / 2, H * .55, Math.max(W, H) * .75);
      g.addColorStop(0, C[2] + '55'); g.addColorStop(.45, '#0B1026'); g.addColorStop(1, '#03040C'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.save(); if (shake > 0) { x.translate(R(-shake, shake), R(-shake, shake)); shake *= .88; if (shake < .3) shake = 0; }
      /* 地面 魔法陣（3D 橢圓、會 轉）*/
      for (var ring = 0; ring < 3; ring++) { x.beginPath(); var rr = 150 + ring * 55; for (var a = 0; a <= 64; a++) { var an = a / 64 * 6.283 + t * (ring % 2 ? -.6 : .6), q = pj(Math.cos(an) * rr * intro, 150, Math.sin(an) * rr * intro); if (a) x.lineTo(q.x, q.y); else x.moveTo(q.x, q.y); }
        x.strokeStyle = C[1]; x.globalAlpha = .55 - ring * .12; x.lineWidth = 3 - ring * .7; x.shadowColor = C[1]; x.shadowBlur = 16; x.stroke(); }
      for (var s = 0; s < 12; s++) { var an2 = s / 12 * 6.283 - t * .6, q2 = pj(Math.cos(an2) * 205 * intro, 150, Math.sin(an2) * 205 * intro); x.globalAlpha = .9; x.fillStyle = C[0]; x.beginPath(); x.arc(q2.x, q2.y, 3 * q2.s, 0, 6.283); x.fill(); }
      x.globalAlpha = 1; x.shadowBlur = 0;
      /* 開場：光 從 四面八方 吸 進來 ➜ 爆開 */
      if (t < 1.1) { for (var c2 = 0; c2 < 6; c2++) { var a3 = R(0, 6.283), d3 = (1.1 - t) * 420; add({ x: Math.cos(a3) * d3, y: R(-200, 100), z: Math.sin(a3) * d3, vx: -Math.cos(a3) * 6, vy: 0, vz: -Math.sin(a3) * 6, r: 3, c: C[1], l: .4, st: 1 }); } }
      if (t >= 1.1 && t - dt < 1.1) { flash = 1; shake = 14; for (var b = 0; b < 160; b++) { var a4 = R(0, 6.283), e = R(-1, 1); add({ x: 0, y: 0, z: 0, vx: Math.cos(a4) * R(4, 11), vy: e * 7, vz: Math.sin(a4) * R(4, 11), r: R(3, 7), c: C[b % 3], l: R(.6, 1.3), st: 1 }); } }
      if (t > .9) emit(t);
      /* 粒子：先 算 位置，照 遠近 排 */
      var D = [];
      for (var i = P.length - 1; i >= 0; i--) { var p = P[i]; p.l -= dt; if (p.l <= 0) { P.splice(i, 1); continue; }
        if (p.tor) { p.hy += p.vy; p.ang += .09; p.rad = 40 + (140 - p.hy) / 360 * 170; var px = Math.cos(p.ang) * p.rad, pz = Math.sin(p.ang) * p.rad, py = p.hy; }
        else if (p.gal) { p.ang += .012 * (300 / (p.rad + 40)); px = Math.cos(p.ang) * p.rad; pz = Math.sin(p.ang) * p.rad * .55; py = -40 + p.hy + Math.sin(p.ang) * p.rad * .3; }
        else { if (p.orb) { var a5 = Math.atan2(p.z, p.x) + .02 * p.orb, r5 = Math.sqrt(p.x * p.x + p.z * p.z); p.x = Math.cos(a5) * r5; p.z = Math.sin(a5) * r5; }
          if (p.conf) p.sp += .1; p.x += p.vx; p.y += p.vy; p.z += p.vz; p.vx *= .97; p.vz *= .97; px = p.x; py = p.y; pz = p.z; }
        var q3 = pj(px, py, pz); D.push([q3, p]); }
      /* 神龍：一條 3D 身體 繞 圈 */
      var dragon = [];
      if (k === 5 && t > .9) for (var j = 0; j < 34; j++) { var ta = t * 1.3 - j * .16, dr = 210; dragon.push([pj(Math.cos(ta) * dr, -40 + Math.sin(ta * 2) * 70 - j * 2, Math.sin(ta) * dr), j]); }
      var pet = pj(0, -10 + Math.sin(t * 2.2) * 10, 0);
      D.sort(function (a, b) { return b[0].z - a[0].z; });
      var behind = D.filter(function (d) { return d[0].z >= pet.z; }), front = D.filter(function (d) { return d[0].z < pet.z; });
      x.globalCompositeOperation = 'lighter'; behind.forEach(dot);
      dragon.filter(function (d) { return d[0].z >= pet.z; }).forEach(drg);
      if (k === 7 && t > .9) rays(t);
      if (k === 6 && t > .9) shell(t);
      x.globalCompositeOperation = 'source-over';
      /* 寵物（主角）*/
      var big = Math.min(W, H) * .34 * (t < 1.1 ? .2 + .8 * easeOutBack(intro) : 1) * (1 + .03 * Math.sin(t * 3));
      x.globalAlpha = 1; x.fillStyle = '#FFFFFF';   /* 寵物 一定 完全 不 透明：透明度、畫筆 顏色 都 不要 接 前面 的（彩色 emoji 會 跟著 畫筆 的 透明度 變 淡）*/
      x.save(); x.translate(pet.x, pet.y); x.scale(Math.cos(cam * .5) > 0 ? 1 : -1, 1);
      x.shadowColor = C[1]; x.shadowBlur = 40 + 20 * Math.sin(t * 4); x.font = big + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(o.pet || '🐾', 0, 0); x.restore();
      /* 寵物 的 顏色 蝴蝶結 光環 */
      PZ = [pet.x, pet.y, big * .62];   /* 主角 保護 區：前面 的 粒子 在 這 一圈 裡 變 很 淡，寵物 永遠 看得 清楚 */
      x.globalCompositeOperation = 'lighter'; front.forEach(dot); dragon.filter(function (d) { return d[0].z < pet.z; }).forEach(drg); PZ = null;
      bolts.forEach(function (bo) { bo.l -= dt; x.beginPath(); bo.p.forEach(function (pp, n) { var q = pj(pp[0], pp[1], pp[2]); if (n) x.lineTo(q.x, q.y); else x.moveTo(q.x, q.y); });
        x.strokeStyle = '#FFFFFF'; x.lineWidth = 4; x.shadowColor = C[2]; x.shadowBlur = 30; x.globalAlpha = Math.max(0, bo.l / .35); x.stroke(); x.lineWidth = 10; x.strokeStyle = C[1]; x.globalAlpha *= .35; x.stroke(); });
      bolts = bolts.filter(function (bo) { return bo.l > 0; }); x.globalAlpha = 1; x.shadowBlur = 0; x.globalCompositeOperation = 'source-over';
      x.restore();
      if (flash > 0) { x.fillStyle = 'rgba(255,255,255,' + flash + ')'; x.fillRect(0, 0, W, H); flash *= .86; if (flash < .02) flash = 0; }
      /* 名字 */
      if (t > 1.2) { var na = Math.min(1, (t - 1.2) / .6), u2 = Math.min(W, H);
        /* 名字、特效 名稱：深色 圓角 底，粒子 再 多 也 看得 清楚 */
        var lab = function (txt, font, col, cy) { x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; var tw = x.measureText(txt).width, ph = u2 * .1, pw = tw + u2 * .08;
          x.globalAlpha = na * .72; x.shadowBlur = 0; x.fillStyle = '#05071A'; x.beginPath(); if (x.roundRect) x.roundRect(W / 2 - pw / 2, cy - ph / 2, pw, ph, ph / 2); else x.rect(W / 2 - pw / 2, cy - ph / 2, pw, ph); x.fill();
          x.globalAlpha = na; x.fillStyle = col; x.shadowColor = C[1]; x.shadowBlur = 14; x.fillText(txt, W / 2, cy); x.shadowBlur = 0; };
        if (o.name) lab(o.name, '900 ' + Math.round(u2 * .075) + 'px Andika,sans-serif', '#fff', H * .92);
        lab(LIST[k][0] + ' ' + LIST[k][1].replace(/ /g, ''), '900 ' + Math.round(u2 * .05) + 'px "Noto Sans TC",sans-serif', C[1], H * .08); x.globalAlpha = 1; x.textBaseline = 'alphabetic'; }
      requestAnimationFrame(frame);
    }
    function easeOutBack(v) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2); }
    var PZ = null;
    function dot(d) { var q = d[0], p = d[1], r = Math.max(.6, p.r * q.s); x.globalAlpha = Math.min(1, p.l * 1.5);
      if (PZ) { var dd = Math.hypot(q.x - PZ[0], q.y - PZ[1]) / PZ[2]; if (dd < 1.25) { if (p.conf && dd < .9) return; x.globalAlpha *= Math.max(.08, (dd - .45) / .8); } }
      if (p.fire) { var gr = x.createRadialGradient(q.x, q.y, 0, q.x, q.y, r * 2.2); gr.addColorStop(0, C[0]); gr.addColorStop(.4, C[1]); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.beginPath(); x.arc(q.x, q.y, r * 2.2, 0, 6.283); x.fill(); return; }
      if (p.conf) { x.save(); x.globalCompositeOperation = 'source-over'; x.translate(q.x, q.y); x.rotate(p.sp); x.fillStyle = p.c; x.fillRect(-r, -r / 2, r * 2, r); x.restore(); return; }
      x.fillStyle = p.c; x.shadowColor = p.c; x.shadowBlur = r * 3; x.beginPath(); x.arc(q.x, q.y, r, 0, 6.283); x.fill(); x.shadowBlur = 0; }
    function drg(d) { var q = d[0], j = d[1], r = (34 - j) * .9 * q.s + 4; x.globalAlpha = .9; if (PZ) { var dz = Math.hypot(q.x - PZ[0], q.y - PZ[1]) / PZ[2]; if (dz < 1.25) x.globalAlpha *= Math.max(.12, (dz - .45) / .8); } x.fillStyle = j % 2 ? C[1] : C[2]; x.shadowColor = C[1]; x.shadowBlur = 18; x.beginPath(); x.arc(q.x, q.y, r, 0, 6.283); x.fill();
      if (j === 0) { x.globalCompositeOperation = 'source-over'; x.font = (r * 3) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('🐉', q.x, q.y); x.globalCompositeOperation = 'lighter'; } x.shadowBlur = 0; }
    function rays(t) { var c = pj(0, -10, 0); for (var i = 0; i < 14; i++) { var a = i / 14 * 6.283 + t * .3, L = Math.max(W, H); x.beginPath(); x.moveTo(c.x, c.y); x.lineTo(c.x + Math.cos(a - .06) * L, c.y + Math.sin(a - .06) * L); x.lineTo(c.x + Math.cos(a + .06) * L, c.y + Math.sin(a + .06) * L); x.closePath();
      x.fillStyle = 'rgba(255,213,74,' + (.10 + .06 * Math.sin(t * 3 + i)) + ')'; x.fill(); }
      var cr = pj(0, -150, 0); x.fillStyle = '#FFFFFF'; x.globalAlpha = 1; x.textBaseline = 'middle'; x.globalCompositeOperation = 'source-over'; x.font = Math.min(W, H) * .1 + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.fillText('👑', cr.x, cr.y + Math.sin(t * 2) * 6); x.globalCompositeOperation = 'lighter'; }
    function shell(t) { for (var i = 0; i < 18; i++) { var a = i / 18 * 6.283 + t * .5, e = Math.sin(i * 1.7) * .9, rr = 230, q = pj(Math.cos(a) * rr * Math.cos(e), -40 + Math.sin(e) * rr * .8, Math.sin(a) * rr * Math.cos(e)), s = 16 * q.s + 4;
      x.save(); x.translate(q.x, q.y); x.rotate(t + i); x.beginPath(); x.moveTo(0, -s * 1.6); x.lineTo(s, 0); x.lineTo(0, s * 1.6); x.lineTo(-s, 0); x.closePath(); x.fillStyle = 'rgba(143,242,255,.35)'; x.strokeStyle = '#E8FFFF'; x.lineWidth = 2; x.shadowColor = '#8FF2FF'; x.shadowBlur = 14; x.fill(); x.stroke(); x.restore(); } }
    requestAnimationFrame(frame);
    return function () { stop = true; window.removeEventListener('resize', RS); };
  }
  return { play: play, LIST: LIST, unlocked: unlocked };
})();
