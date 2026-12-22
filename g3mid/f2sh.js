/* g3mid/f2sh.js — 🏁 期末〔新版〕的「遊戲外殼」（第一百四十五次；老師 2026-12-21：甲、乙、丙 都要設計）
   1 甲 魔法對決：自己的戰士 vs 老師的反派　2 乙 射靶：魔法光砲打飛碟、靶子　3 丙 PS5 槍戰風格：第一人稱，對手是機器人
   🔒 外殼只畫「後面的戰場」和「按下答案以後的攻擊」；題目、選項、答錯頁、分數、成績 一個字都不改（關掉外殼 ＝ 素面版）。
   🔒 作答的時候戰場變暗，題目永遠在最亮的正中間；沒有聲音（現場任務平板的規則）。這個檔沒有任何題目。
   ⚡ 必殺時間：每一關最後，把剛剛那一句的字照順序打下來（單字 ＝ 照順序打字母）；拿錯順序只是打不中，畫面上不會出現錯的句子。
   iOS 14 Safari 看得懂的寫法（不用 ?. ??、不用 lookbehind）。規格 ＝ g3mid/CLAUDE.md「第一百四十五次 遊戲外殼」。 */
var F2SH = (function () {
  'use strict';
  var TAU = Math.PI * 2, BT = 8, M = 0, B = null, F = null, b, f, W = 0, H = 0, DB = 1, DF = 1, raf = 0, last = 0, T = 0, Q = 1, live = false, S = null, IM = {}, SP = {}, BASE = '../', U = 8, stat = { n: 0, sum: 0, worst: 0, minfs: 99, hit: 0 };
  var FONT = 'Andika,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
  var COL = { 1: ['#7de3ff', '#b48cff', '#ffd84a'], 2: ['#ffd84a', '#7dffcf', '#ff9a3c'], 3: ['#35f0ff', '#ff3d9a', '#ffc13d'] };
  var HERO = ['b11', 'g12', 'b14', 'g16', 'b18', 'g20', 'b20', 'g14', 'b12', 'g18', 'b17', 'g11'], PET = ['p18', 'p21', 'p26', 'p30', 'p16', 'p24', 'p28', 'p17'], FACEL = { p25: 1 };

  /* ===== 小工具 ===== */
  function rnd(a, z) { return a + Math.random() * (z - a); }
  function cl(v, a, z) { return v < a ? a : v > z ? z : v; }
  function lp(a, z, t) { return a + (z - a) * t; }
  function eo(t) { t = cl(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function ei(t) { t = cl(t, 0, 1); return t * t * t; }
  function bk(t) { t = cl(t, 0, 1); var c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function im(p) { if (!IM[p]) { var i = new Image(); i.src = BASE + p; IM[p] = i; } return IM[p]; }
  function cv(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function hx(h, a) { return 'rgba(' + parseInt(h.substr(1, 2), 16) + ',' + parseInt(h.substr(3, 2), 16) + ',' + parseInt(h.substr(5, 2), 16) + ',' + a + ')'; }
  function glowS(col) { var k = 'g' + col; if (!SP[k]) { var c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, hx(col, 1)); g.addColorStop(.22, hx(col, .6)); g.addColorStop(.55, hx(col, .16)); g.addColorStop(1, hx(col, 0)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); SP[k] = c; } return SP[k]; }
  function spr(key, w, h, fn) { if (!SP[key]) { var c = cv(w, h); fn(c.getContext('2d'), w, h); SP[key] = c; } return SP[key]; }
  function gl(c, x, y, r, col, a) { c.globalAlpha = a === undefined ? 1 : cl(a, 0, 1); c.drawImage(glowS(col), x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; }
  function add(c, fn) { c.globalCompositeOperation = 'lighter'; fn(); c.globalCompositeOperation = 'source-over'; }
  function poly(c, P) { c.beginPath(); for (var i = 0; i < P.length; i += 2) { if (i) c.lineTo(P[i], P[i + 1]); else c.moveTo(P[i], P[i + 1]); } c.closePath(); }
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, t, x, y, fs, col, al, a) { c.font = '700 ' + Math.round(fs) + 'px ' + FONT; c.textAlign = al || 'center'; c.textBaseline = 'middle'; c.globalAlpha = a === undefined ? 1 : cl(a, 0, 1); c.lineJoin = 'round'; c.lineWidth = Math.max(4, fs * .17); c.strokeStyle = 'rgba(5,4,26,.92)'; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); c.globalAlpha = 1; }
  function tw(c, t, fs) { c.font = '700 ' + Math.round(fs) + 'px ' + FONT; return c.measureText(t).width; }
  function pic(c, i, x, y, h, o) { if (!i || !i.width) return; o = o || {}; var w = h * i.width / i.height; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale((o.flip ? -1 : 1) * (o.sx || 1), o.sy || 1); if (o.a !== undefined) c.globalAlpha = cl(o.a, 0, 1); if (o.add) c.globalCompositeOperation = 'lighter'; c.drawImage(i, -w / 2, o.foot ? -h : -h / 2, w, h); c.restore(); }

  /* ===== 特效（畫在最上面那一張）===== */
  function burst(x, y, col, n, v, gr) { n = Math.round(n * (Q < 1 ? .55 : 1)); for (var i = 0; i < n && S.P.length < 360; i++) { var a = Math.random() * TAU, q = v * (.2 + Math.random()); S.P.push({ x: x, y: y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, l: 0, m: rnd(.3, .95), r: rnd(.35, 1.1) * U, c: col, g: gr === undefined ? 520 : gr }); } }
  function deb(x, y, cols, n, v) { for (var i = 0; i < n && S.D.length < 90; i++) { var a = Math.random() * TAU, q = v * (.3 + Math.random()); S.D.push({ x: x, y: y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - v * .35, l: 0, m: rnd(.6, 1.25), r: rnd(1.2, 4) * U, c: cols[i % cols.length], a: rnd(0, 6), w: rnd(-12, 12), k: 3 + Math.floor(Math.random() * 3) }); } }
  function ring(x, y, col, r, m, w) { S.RG.push({ x: x, y: y, c: col, r: r, l: 0, m: m || .5, w: w || 1 }); }
  function word(t, x, y, col, fs, m) { S.TX.push({ t: t, x: x, y: y, c: col, f: fs, l: 0, m: m || .9 }); }
  function bolt(x1, y1, x2, y2, col, m) { S.BO.push({ a: x1, b: y1, c: x2, d: y2, k: col, l: 0, m: m || .28 }); }
  function boom(x, y, p, cols) { cols = cols || ['#ffd84a', '#ff7a2a', '#ffffff']; S.BM.push({ x: x, y: y, p: p, l: 0, m: .62 + .2 * p, c: cols, o: [0, 1, 2, 3, 4, 5, 6].map(function () { return [rnd(-1, 1), rnd(-1, 1), rnd(.5, 1.1), rnd(0, .18)]; }) }); burst(x, y, cols[0], 22 + 26 * p, 300 + 380 * p); burst(x, y, cols[1], 14 + 18 * p, 220 + 300 * p); burst(x, y, '#ffffff', 10, 420 + 200 * p, 100); ring(x, y, cols[0], U * (16 + 22 * p), .55, 1.6); ring(x, y, '#ffffff', U * (9 + 14 * p), .35); S.sh = Math.max(S.sh, 5 + 12 * p); }
  function flash(c, a) { S.flc = c; S.fl = Math.max(S.fl, a); }
  function fxTick(d) {
    var i, o; for (i = S.P.length - 1; i >= 0; i--) { o = S.P[i]; o.l += d; if (o.l > o.m) { S.P.splice(i, 1); continue; } o.vy += o.g * d; o.vx *= 1 - 1.4 * d; o.x += o.vx * d; o.y += o.vy * d; }
    for (i = S.D.length - 1; i >= 0; i--) { o = S.D[i]; o.l += d; if (o.l > o.m) { S.D.splice(i, 1); continue; } o.vy += 1100 * d; o.x += o.vx * d; o.y += o.vy * d; o.a += o.w * d; }
    ['RG', 'TX', 'BO', 'BM'].forEach(function (k) { for (var j = S[k].length - 1; j >= 0; j--) { S[k][j].l += d; if (S[k][j].l > S[k][j].m) S[k].splice(j, 1); } });
    for (i = S.SH.length - 1; i >= 0; i--) { o = S.SH[i]; o.l += d; if (o.l < 0) continue; if (o.l >= o.m) { S.SH.splice(i, 1); if (o.done) o.done(); } }
    S.sh *= Math.pow(.02, d); if (S.sh < .3) S.sh = 0; S.fl = Math.max(0, S.fl - d * 3.2);
  }
  function shotP(o, k) { var u = 1 - k, x = u * u * o.a + 2 * u * k * o.cx + k * k * o.x, y = u * u * o.b + 2 * u * k * o.cy + k * k * o.y; return [x, y]; }
  /* 子彈：a,b 起點 ➜ x,y 終點（cx,cy 彎的中間點）*/
  function shoot(a, bb, x, y, col, m, o) { o = o || {}; o.a = a; o.b = bb; o.x = x; o.y = y; o.cx = o.cx === undefined ? (a + x) / 2 : o.cx; o.cy = o.cy === undefined ? (bb + y) / 2 : o.cy; o.c = col; o.m = m; o.l = -(o.d || 0); o.r = o.r || U * 1.5; S.SH.push(o); }
  function fxDraw(c) {
    var i, j, o, k, p, x, y;
    for (i = 0; i < S.D.length; i++) { o = S.D[i]; k = 1 - o.l / o.m; c.save(); c.translate(o.x, o.y); c.rotate(o.a); c.globalAlpha = Math.min(1, k * 2); c.fillStyle = o.c; c.beginPath(); for (j = 0; j < o.k; j++) { var an = j / o.k * TAU; c.lineTo(Math.cos(an) * o.r * (j % 2 ? .7 : 1), Math.sin(an) * o.r); } c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
    c.globalAlpha = 1;
    add(c, function () {
      for (i = 0; i < S.BM.length; i++) { o = S.BM[i]; k = o.l / o.m; var R0 = U * (13 + 19 * o.p); gl(c, o.x, o.y, R0 * 2.2 * eo(k * 1.6), o.c[1], (1 - k) * .75); for (j = 0; j < o.o.length; j++) { var z = o.o[j], q = cl((o.l - z[3]) / (o.m - z[3]), 0, 1), e = eo(q); if (q <= 0) continue; gl(c, o.x + z[0] * R0 * e, o.y + z[1] * R0 * e - R0 * .4 * q, R0 * z[2] * (.35 + e), j % 3 ? o.c[1] : o.c[0], (1 - q) * .95); } gl(c, o.x, o.y, R0 * (1.5 - k), '#ffffff', 1 - k * 2.6); }
      for (i = 0; i < S.RG.length; i++) { o = S.RG[i]; k = o.l / o.m; c.globalAlpha = 1 - k; c.strokeStyle = o.c; c.lineWidth = Math.max(1, U * 1.3 * o.w * (1 - k)); c.beginPath(); c.arc(o.x, o.y, Math.max(1, o.r * eo(k)), 0, TAU); c.stroke(); }
      c.globalAlpha = 1;
      for (i = 0; i < S.SH.length; i++) { o = S.SH[i]; if (o.l < 0) continue; k = o.l / o.m; if (o.ez) k = ei(k) * .6 + k * .4; for (j = 9; j >= 0; j--) { var kk = k - j * .035; if (kk < 0) continue; p = shotP(o, kk); gl(c, p[0], p[1], o.r * (j ? 2.1 - j * .16 : 3), j ? o.c : '#ffffff', j ? .7 - j * .06 : 1); } }
      for (i = 0; i < S.BO.length; i++) { o = S.BO[i]; k = 1 - o.l / o.m; for (j = 0; j < 2; j++) { c.strokeStyle = j ? '#ffffff' : o.k; c.lineWidth = (j ? .5 : 1.8) * U * k + 1; c.globalAlpha = k; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(o.a, o.b); for (var s = 1; s < 9; s++) { x = lp(o.a, o.c, s / 9); y = lp(o.b, o.d, s / 9); c.lineTo(x + rnd(-3, 3) * U, y + rnd(-1.5, 1.5) * U); } c.lineTo(o.c, o.d); c.stroke(); } gl(c, o.c, o.d, U * 9 * k, o.k, k); }
      c.globalAlpha = 1;
      for (i = 0; i < S.P.length; i++) { o = S.P[i]; k = 1 - o.l / o.m; gl(c, o.x, o.y, o.r * 2.1 * (k * .7 + .3), o.c, k * 1.2); }
    });
    for (i = 0; i < S.TX.length; i++) { o = S.TX[i]; k = o.l / o.m; txt(c, o.t, o.x, o.y - U * 3 * eo(k), o.f * (k < .18 ? bk(k / .18) : 1), o.c, 'center', k > .7 ? (1 - k) / .3 : 1); }
    if (S.fl > .01) { c.globalAlpha = cl(S.fl, 0, .9); c.fillStyle = S.flc; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
  }

  /* ===== 畫機器人、武器、靶子（先畫好一張，之後只是貼圖）===== */
  function plate(c, P, a, z, e) { var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, i; for (i = 0; i < P.length; i += 2) { x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]); y0 = Math.min(y0, P[i + 1]); y1 = Math.max(y1, P[i + 1]); } var g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(.45, z); g.addColorStop(1, '#0a0c18'); poly(c, P); c.fillStyle = g; c.fill(); c.lineWidth = 3; c.strokeStyle = '#05060f'; c.stroke(); c.save(); poly(c, P); c.clip(); c.lineWidth = 5; c.strokeStyle = e || 'rgba(255,255,255,.42)'; c.beginPath(); c.moveTo(P[0], P[1] + 2); c.lineTo(P[2], P[3] + 2); c.stroke(); c.restore(); }
  function lamp(c, x, y, r, col) { c.save(); c.shadowColor = col; c.shadowBlur = r * 2.6; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.shadowBlur = 0; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r * .5, 0, TAU); c.fill(); c.restore(); }
  function bar(c, P, col) { c.save(); c.shadowColor = col; c.shadowBlur = 16; poly(c, P); c.fillStyle = col; c.fill(); c.shadowBlur = 0; c.globalAlpha = .7; c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); c.restore(); }
  function mir(P) { var o = []; for (var i = 0; i < P.length; i += 2) o.push(500 - P[i], P[i + 1]); return o; }
  /* 機器人三型：0 突擊兵、1 重裝、2 懸浮刺客。畫布 500 × 620 */
  function mech(ty) {
    return spr('mech' + ty, 500, 620, function (c) {
      var A = [['#8fa3c8', '#3a4a72', '#ff3355'], ['#d9a45a', '#6a4420', '#ffb52e'], ['#b18cff', '#432a80', '#4dffd0']][ty], a = A[0], z = A[1], e = A[2], dk = '#2a3150', both = function (P, p, q, r) { plate(c, P, p, q, r); plate(c, mir(P), p, q, r); };
      if (ty === 2) { /* 懸浮：下半身 ＝ 噴射口 */
        c.save(); c.globalCompositeOperation = 'lighter'; gl(c, 250, 560, 120, '#4dffd0', .8); gl(c, 250, 520, 70, '#ffffff', .7); c.restore();
        plate(c, [205, 372, 295, 372, 330, 452, 278, 540, 222, 540, 170, 452], a, z); bar(c, [226, 512, 274, 512, 268, 538, 232, 538], e); both([168, 392, 200, 410, 176, 500, 128, 470], a, dk);
      } else {
        both([196, 372, 244, 376, 236, 470, 180, 466], dk, '#141a30'); both([166, 452, 240, 452, 236, 574, 172, 574], a, z); both([178, 470, 228, 470, 220, 520, 186, 520], z, dk); both([146, 570, 244, 566, 250, 612, 128, 612], a, dk); lampR(c, 204, 456, 12, e);
      }
      /* 腰、手臂 */
      plate(c, [188, 330, 312, 330, 296, 392, 204, 392], dk, '#10152a'); bar(c, [222, 352, 278, 352, 272, 366, 228, 366], e);
      both([74, 236, 128, 236, 122, 330, 84, 330], dk, '#141a30');
      if (ty === 1) { both([44, 316, 150, 316, 158, 440, 36, 440], a, z); both([60, 436, 92, 436, 90, 486, 62, 486], '#222a44', '#0a0c18'); both([102, 436, 134, 436, 132, 486, 104, 486], '#222a44', '#0a0c18'); lampR(c, 78, 486, 9, e); lampR(c, 118, 486, 9, e); }
      else if (ty === 2) { both([70, 318, 132, 318, 124, 380, 66, 396], a, z); both([60, 380, 116, 372, 40, 560, 26, 520], '#e8fff8', '#36c9a6', '#ffffff'); }
      else { both([62, 318, 136, 318, 142, 420, 56, 420], a, z); both([78, 416, 122, 416, 118, 474, 82, 474], '#222a44', '#0a0c18'); lampR(c, 100, 472, 13, e); }
      /* 胸甲 */
      plate(c, [146, 176, 354, 176, 392, 240, 330, 344, 170, 344, 108, 240], a, z); plate(c, [168, 190, 240, 190, 236, 262, 152, 246], z, dk); plate(c, [260, 190, 332, 190, 348, 246, 264, 262], z, dk);
      plate(c, [212, 252, 288, 252, 306, 286, 250, 330, 194, 286], dk, '#0c1020'); lamp(c, 250, 284, 21, e);
      c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 3;[[126, 244, 160, 262], [374, 244, 340, 262], [176, 318, 214, 318], [324, 318, 286, 318]].forEach(function (l) { c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); c.stroke(); });
      /* 肩甲 */
      if (ty === 1) { both([18, 128, 140, 120, 158, 232, 40, 252], a, z);[[48, 150], [86, 147], [122, 144], [54, 188], [92, 185], [128, 182]].forEach(function (p) { [p[0], 500 - p[0]].forEach(function (x) { c.fillStyle = '#0a0c18'; c.beginPath(); c.arc(x, p[1], 15, 0, TAU); c.fill(); lamp(c, x, p[1], 7, e); }); }); }
      else if (ty === 2) { both([26, 100, 142, 168, 150, 236, 72, 236], a, z); both([26, 100, 60, 120, 40, 40, 14, 20], '#e8fff8', '#36c9a6'); }
      else { both([48, 160, 146, 148, 156, 230, 62, 252], a, z); bar(c, [70, 214, 140, 202, 142, 214, 74, 228], e); bar(c, mir([70, 214, 140, 202, 142, 214, 74, 228]), e); }
      /* 頭 */
      plate(c, [222, 148, 278, 148, 290, 182, 210, 182], dk, '#0c1020');
      if (ty === 2) { plate(c, [250, 30, 306, 88, 292, 146, 250, 164, 208, 146, 194, 88], a, z); bar(c, [208, 98, 244, 112, 242, 126, 212, 116], e); bar(c, mir([208, 98, 244, 112, 242, 126, 212, 116]), e); plate(c, [240, 6, 260, 6, 262, 70, 250, 88, 238, 70], '#e8fff8', '#36c9a6'); }
      else { plate(c, [206, 62, 294, 62, 316, 104, 298, 156, 202, 156, 184, 104], a, z); plate(c, [196, 92, 304, 92, 296, 124, 204, 124], '#0a0c18', '#0a0c18'); bar(c, ty ? [208, 100, 292, 100, 286, 116, 214, 116] : [206, 98, 294, 98, 270, 118, 250, 108, 230, 118], e); plate(c, [226, 132, 274, 132, 266, 160, 234, 160], z, dk); both([184, 98, 198, 60, 190, 22, 172, 70], a, dk); if (!ty) plate(c, [242, 34, 258, 34, 264, 66, 236, 66], '#ff5a72', '#a01030'); }
    });
  }
  function lampR(c, x, y, r, col) { lamp(c, x, y, r, col); lamp(c, 500 - x, y, r, col); }
  /* 第一人稱光束槍（畫布 760 × 560，槍口在左上）*/
  function gun() {
    return spr('gun', 760, 560, function (c) {
      var e = '#35f0ff', k = '#ff3d9a';
      plate(c, [470, 380, 660, 330, 760, 420, 760, 560, 560, 560], '#39476e', '#141a30');                 /* 手甲 */
      plate(c, [520, 360, 640, 326, 690, 380, 560, 430], '#8fa3c8', '#3a4a72'); bar(c, [548, 384, 640, 356, 648, 366, 556, 396], k);
      plate(c, [430, 340, 520, 316, 560, 470, 480, 500], '#2a3150', '#0c1020');                          /* 握把 */
      plate(c, [96, 118, 150, 76, 640, 250, 690, 330, 560, 392, 420, 372], '#a9bbdf', '#3a4a72');         /* 槍身 */
      plate(c, [150, 76, 210, 58, 660, 214, 640, 250], '#dfe8ff', '#6f82ad');                              /* 上蓋 */
      plate(c, [230, 176, 470, 262, 470, 330, 300, 262], '#1b2342', '#0a0c18');                            /* 能量槽 */
      for (var i = 0; i < 5; i++) { var x = 262 + i * 40, y = 200 + i * 14.4; bar(c, [x, y, x + 24, y + 9, x + 34, y + 46, x + 14, y + 38], i % 2 ? k : e); }
      plate(c, [300, 60, 352, 48, 470, 92, 466, 142, 330, 96], '#4a5a88', '#1a2140'); bar(c, [318, 66, 344, 60, 350, 78, 326, 84], k); /* 瞄準器 */
      plate(c, [40, 96, 92, 62, 168, 88, 176, 132, 118, 166, 60, 146], '#5a6a98', '#1a2140');              /* 槍口 */
      c.save(); c.translate(76, 112); c.rotate(-.5); c.fillStyle = '#05060f'; c.beginPath(); c.ellipse(0, 0, 26, 36, 0, 0, TAU); c.fill(); c.restore(); lamp(c, 76, 112, 15, e);
      bar(c, [180, 112, 420, 196, 420, 204, 180, 120], e);
    });
  }
  /* 靶子（3 種）＋飛碟：畫布 320 × 320 */
  function target(ty) {
    return spr('tg' + ty, 340, 340, function (c) {
      var x = 170, y = 170, C = [['#ff3b4e', '#ffffff', '#ffd84a'], ['#2f8bff', '#eaffff', '#ffd84a'], ['#9b4dff', '#fff3ff', '#7dffcf']][ty % 3], i;
      if (ty < 3) {
        for (i = 0; i < 4; i++) { c.save(); c.translate(x, y); c.rotate(i * TAU / 4 + TAU / 8); plate(c, [-26, -164, 26, -164, 40, -120, -40, -120], '#ffe7a0', '#a86a14'); lamp(c, 0, -146, 8, C[2]); c.restore(); }
        var g = c.createLinearGradient(0, 30, 0, 310); g.addColorStop(0, '#fff2bf'); g.addColorStop(.5, '#d99a2b'); g.addColorStop(1, '#7a4a0a'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 134, 0, TAU); c.fill(); c.lineWidth = 4; c.strokeStyle = '#4a2a04'; c.stroke();
        [[118, 0], [92, 1], [66, 0], [40, 1], [20, 2]].forEach(function (r) { c.fillStyle = C[r[1]]; c.beginPath(); c.arc(x, y, r[0], 0, TAU); c.fill(); });
        c.save(); c.beginPath(); c.arc(x, y, 118, 0, TAU); c.clip(); var s = c.createLinearGradient(60, 40, 260, 300); s.addColorStop(0, 'rgba(255,255,255,.55)'); s.addColorStop(.35, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(0,0,30,.35)'); c.fillStyle = s; c.fillRect(0, 0, 340, 340); c.restore();
      } else {
        var d = c.createLinearGradient(0, 60, 0, 170); d.addColorStop(0, '#d8fbff'); d.addColorStop(1, '#2a9ec8'); c.fillStyle = d; c.beginPath(); c.arc(x, 158, 70, Math.PI, 0); c.fill(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.beginPath(); c.arc(x, 158, 56, Math.PI * 1.15, Math.PI * 1.45); c.stroke(); lamp(c, x, 134, 14, '#7dffcf');
        var m = c.createLinearGradient(0, 140, 0, 240); m.addColorStop(0, '#f2f6ff'); m.addColorStop(.45, '#8fa3d8'); m.addColorStop(1, '#26305c'); c.fillStyle = m; c.beginPath(); c.ellipse(x, 186, 158, 48, 0, 0, TAU); c.fill(); c.lineWidth = 4; c.strokeStyle = '#101632'; c.stroke(); c.fillStyle = '#1a2348'; c.beginPath(); c.ellipse(x, 208, 92, 22, 0, 0, TAU); c.fill(); lamp(c, x, 212, 17, '#ff9a3c');
        for (i = -3; i <= 3; i++) lamp(c, x + i * 42, 186 + 10 - Math.abs(i) * 6, 8, i % 2 ? '#ffd84a' : '#ff5ab0');
      }
    });
  }
  /* 光砲：砲管（直的，下面是轉軸）180 × 420；砲座 420 × 200 */
  function barrel() { return spr('brl', 200, 440, function (c) { var g = c.createLinearGradient(30, 0, 170, 0); g.addColorStop(0, '#2a3a78'); g.addColorStop(.3, '#cfe0ff'); g.addColorStop(.55, '#7d95d8'); g.addColorStop(1, '#141c46'); c.fillStyle = g; poly(c, [58, 60, 142, 60, 166, 400, 34, 400]); c.fill(); c.lineWidth = 4; c.strokeStyle = '#0a0e28'; c.stroke(); [[44, 48, 62], [40, 170, 74], [30, 300, 92]].forEach(function (r) { var q = c.createLinearGradient(20, 0, 180, 0); q.addColorStop(0, '#8a5a10'); q.addColorStop(.35, '#fff2bf'); q.addColorStop(.7, '#d99a2b'); q.addColorStop(1, '#5a3606'); c.fillStyle = q; rr(c, 100 - r[2] * .95, r[1], r[2] * 1.9, 34, 10); c.fill(); c.strokeStyle = '#4a2a04'; c.stroke(); }); for (var i = 0; i < 3; i++) bar(c, [88, 104 + i * 22, 112, 104 + i * 22, 112, 114 + i * 22, 88, 114 + i * 22], '#7dffcf'); bar(c, [84, 222, 116, 222, 124, 284, 76, 284], '#35d0ff'); c.fillStyle = '#05060f'; c.beginPath(); c.ellipse(100, 58, 44, 15, 0, 0, TAU); c.fill(); }); }
  function mount() { return spr('mnt', 460, 220, function (c) { plate(c, [60, 90, 400, 90, 450, 214, 10, 214], '#6f82c8', '#222c60'); plate(c, [110, 40, 350, 40, 390, 110, 70, 110], '#cfe0ff', '#4a5aa0'); lamp(c, 110, 160, 15, '#ffd84a'); lamp(c, 350, 160, 15, '#ffd84a'); bar(c, [160, 150, 300, 150, 292, 172, 168, 172], '#35d0ff'); var g = c.createRadialGradient(215, 40, 10, 230, 60, 80); g.addColorStop(0, '#fff2bf'); g.addColorStop(.5, '#d99a2b'); g.addColorStop(1, '#5a3606'); c.fillStyle = g; c.beginPath(); c.arc(230, 70, 62, 0, TAU); c.fill(); c.lineWidth = 4; c.strokeStyle = '#4a2a04'; c.stroke(); lamp(c, 230, 70, 22, '#35d0ff'); }); }
  /* 反派：老師給的卡片，只留裡面的畫，四邊慢慢變透明，融進戰場 */
  function fade(c, w, h, e, t, bt) { c.globalCompositeOperation = 'destination-in'; [[0, 0, w, 0, e, e], [0, 0, 0, h, t, bt]].forEach(function (q) { var g = c.createLinearGradient(q[0], q[1], q[2], q[3]); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(q[4] * .5, 'rgba(0,0,0,.45)'); g.addColorStop(q[4], '#000'); g.addColorStop(1 - q[5], '#000'); g.addColorStop(1 - q[5] * .5, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }); c.globalCompositeOperation = 'source-over'; }
  function foeS(n) { var i = im('g3mid/img/foe' + n + '.webp'); if (!i.width) return null; return spr('foe' + n, 380, 330, function (c, w, h) { c.drawImage(i, 24, 40, 372, 316, 0, 0, w, h); fade(c, w, h, .2, .1, .14); }); }
  function heroS(k) { var i = im('vs/fx/' + k + '.webp'); if (!i.width) return i; return spr('h' + k, i.width, i.height, function (c, w, h) { c.drawImage(i, 0, 0); fade(c, w, h, .07, .04, .03); }); }

  /* ===== 戰場背景 ===== */
  function cloud(c, x, y, w, col, a) { for (var i = 0; i < 9; i++) gl(c, x + rnd(-.5, .5) * w, y + rnd(-.12, .12) * w, w * rnd(.16, .34), col, a * rnd(.5, 1)); }
  function bg1() { return spr('bg1' + S.foe + W + 'x' + H, W, H, function (c) {
    var r = S.foe === 1, g = c.createLinearGradient(0, 0, 0, H), i; g.addColorStop(0, r ? '#170725' : '#050a2c'); g.addColorStop(.45, r ? '#5a1a5e' : '#1c2f86'); g.addColorStop(.7, r ? '#c2402e' : '#4a7fe0'); g.addColorStop(.72, '#140a22'); g.addColorStop(1, '#07040f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    add(c, function () { gl(c, W * .5, H * .3, H * .5, r ? '#ff7a4a' : '#7db8ff', .55); gl(c, W * .5, H * .3, H * .17, '#ffffff', .7); });
    c.fillStyle = r ? '#ffe3c2' : '#e8f4ff'; c.beginPath(); c.arc(W * .5, H * .3, H * .105, 0, TAU); c.fill(); c.globalAlpha = .13; c.fillStyle = '#5a1a5e'; [[-.03, -.02, .025], [.035, .03, .034], [-.01, .05, .018]].forEach(function (p) { c.beginPath(); c.arc(W * .5 + p[0] * H, H * .3 + p[1] * H, p[2] * H, 0, TAU); c.fill(); }); c.globalAlpha = 1;
    for (i = 0; i < 9; i++) cloud(c, rnd(0, W), rnd(H * .05, H * .55), W * .34, r ? '#3a0d3e' : '#0a1550', .5); for (i = 0; i < 5; i++) cloud(c, rnd(0, W), rnd(H * .5, H * .66), W * .3, r ? '#ff6a2a' : '#5aa0ff', .3);
    /* 城堡 */ var tow = function (x, w, h, z) { c.fillStyle = z; c.fillRect(x - w / 2, H * .72 - h, w, h + 6); poly(c, [x - w * .72, H * .72 - h, x + w * .72, H * .72 - h, x, H * .72 - h - w * 1.7]); c.fill(); c.fillStyle = r ? '#ffb347' : '#9fe0ff'; for (var j = 0; j < 3; j++) c.fillRect(x - w * .1, H * .72 - h * (.82 - j * .26), w * .2, w * .34); };
    [[.03, .06, .34], [.12, .045, .24], [.2, .06, .42], [.29, .04, .2], [.72, .045, .26], [.8, .06, .4], [.89, .045, .27], [.97, .06, .36]].forEach(function (p, j) { tow(W * p[0], H * p[1] * 1.5, H * p[2], j % 2 ? '#1a0a26' : '#120719'); }); c.fillStyle = '#120719'; c.fillRect(0, H * .66, W, H * .07);
    /* 石地板 */ g = c.createLinearGradient(0, H * .72, 0, H); g.addColorStop(0, r ? '#5a2434' : '#243a80'); g.addColorStop(.3, '#241126'); g.addColorStop(1, '#09040f'); c.fillStyle = g; c.fillRect(0, H * .72, W, H * .28); c.strokeStyle = r ? 'rgba(255,140,80,.35)' : 'rgba(120,190,255,.35)'; c.lineWidth = 2; for (i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(W / 2 + i * W * .045, H * .72); c.lineTo(W / 2 + i * W * .2, H); c.stroke(); } [.735, .765, .81, .88, .97].forEach(function (y) { c.beginPath(); c.moveTo(0, H * y); c.lineTo(W, H * y); c.stroke(); });
  }); }
  function bg2() { return spr('bg2' + W + 'x' + H, W, H, function (c) {
    var g = c.createLinearGradient(0, 0, 0, H), i; g.addColorStop(0, '#10206e'); g.addColorStop(.35, '#3b64d8'); g.addColorStop(.62, '#ff9a6a'); g.addColorStop(.8, '#ffd79a'); g.addColorStop(1, '#ff8a7a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; for (i = 0; i < 70; i++) { c.globalAlpha = rnd(.2, .9); c.fillRect(rnd(0, W), rnd(0, H * .4), 2, 2); } c.globalAlpha = 1;
    var pl = c.createRadialGradient(W * .74, H * .16, H * .02, W * .78, H * .22, H * .2); pl.addColorStop(0, '#fff0d0'); pl.addColorStop(.5, '#ff9ac0'); pl.addColorStop(1, '#5a3a9a'); c.fillStyle = pl; c.beginPath(); c.arc(W * .78, H * .22, H * .16, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,236,190,.75)'; c.lineWidth = H * .014; c.beginPath(); c.ellipse(W * .78, H * .22, H * .29, H * .055, -.32, 0, TAU); c.stroke();
    add(c, function () { gl(c, W * .4, H * .72, H * .6, '#ffb060', .6); });
    for (i = 0; i < 12; i++) cloud(c, rnd(0, W), rnd(H * .6, H * .95), W * .32, i % 2 ? '#ffffff' : '#ffc6b0', .55);
    /* 浮空島 */ [[.12, .4, .1], [.9, .58, .08], [.3, .24, .045], [.62, .5, .05]].forEach(function (p) { var x = W * p[0], y = H * p[1], s = H * p[2]; poly(c, [x - s * 1.3, y, x + s * 1.3, y, x + s * .7, y + s * .7, x + s * .15, y + s * 1.7, x - s * .4, y + s * .9, x - s * .9, y + s * .45]); var q = c.createLinearGradient(x - s, y, x + s, y + s * 1.6); q.addColorStop(0, '#b0785a'); q.addColorStop(1, '#4a2650'); c.fillStyle = q; c.fill(); c.fillStyle = '#4fd08a'; c.beginPath(); c.ellipse(x, y, s * 1.34, s * .2, 0, 0, TAU); c.fill(); [[-.5, .9], [.1, 1.3], [.6, .75]].forEach(function (k, j) { poly(c, [x + s * k[0] - s * .12, y, x + s * k[0], y - s * k[1], x + s * k[0] + s * .12, y]); c.fillStyle = ['#7dffe0', '#ffd6ff', '#a8c8ff'][j]; c.fill(); }); });
  }); }
  function bg3() { return spr('bg3' + W + 'x' + H, W, H, function (c) {
    var vy = H * .42, g = c.createLinearGradient(0, 0, 0, vy * 1.1), i; g.addColorStop(0, '#04031a'); g.addColorStop(.6, '#2a0f5a'); g.addColorStop(1, '#ff3d9a'); c.fillStyle = g; c.fillRect(0, 0, W, vy * 1.02); add(c, function () { gl(c, W / 2, vy, H * .5, '#ff5ab0', .7); gl(c, W / 2, vy, H * .2, '#ffe0f0', .6); }); c.fillStyle = '#fff'; for (i = 0; i < 60; i++) { c.globalAlpha = rnd(.15, .8); c.fillRect(rnd(0, W), rnd(0, vy * .7), 2, 2); } c.globalAlpha = 1;
    for (i = 0; i < 26; i++) { var x = W * (.2 + .6 * i / 25), h = rnd(.05, .26) * H * (1 - Math.abs(i - 12.5) / 22); c.fillStyle = i % 2 ? '#120a34' : '#1c0f48'; c.fillRect(x, vy - h, W * .03, h); c.fillStyle = i % 3 ? '#35f0ff' : '#ffc13d'; for (var j = 0; j < 5; j++) if (Math.random() < .6) c.fillRect(x + rnd(2, W * .022), vy - h + rnd(4, h - 4), 3, 3); }
    g = c.createLinearGradient(0, vy, 0, H); g.addColorStop(0, '#6a1f70'); g.addColorStop(.25, '#1a1040'); g.addColorStop(1, '#05040f'); c.fillStyle = g; c.fillRect(0, vy, W, H - vy);
  }); }
  /* 丙：往前跑的街道（兩邊大樓、地上光線）*/
  function street(c, z) {
    var vx = W / 2 + Math.sin(T * .6) * W * .008, vy = H * .42 + Math.sin(T * 7) * z * 2, K = Math.max(W, H) * .62, i, d, p = function (X, Y, dd) { return [vx + X / dd * K, vy + Y / dd * K]; }, off = S.run % 1.6, n = Q < 1 ? 6 : 9;
    add(c, function () { for (i = 14; i >= 0; i--) { d = .5 + i * .8 + (.8 - (S.run % .8)); var y = vy + .5 / d * K; if (y > H) continue; c.globalAlpha = cl(1.2 - d / 11, 0, .55); c.fillStyle = i % 2 ? '#35f0ff' : '#ff3d9a'; c.fillRect(0, y, W, Math.max(1, 5 / d)); } c.globalAlpha = .3; c.strokeStyle = '#35f0ff'; c.lineWidth = 2; for (i = -3; i <= 3; i++) { var a = p(i * .22, .5, 9), e = p(i * .22, .5, .5); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke(); } c.globalAlpha = 1; });
    for (i = n; i >= 0; i--) { d = .55 + i * 1.6 + (1.6 - off); var d2 = d + 1.35, id = Math.floor(S.run / 1.6) + i; for (var s = -1; s <= 1; s += 2) { var ht = 1.1 + ((id * 7 + (s > 0 ? 3 : 0)) % 5) * .32, A = p(s * .95, .5, d), E = p(s * .95, .5, d2), C0 = p(s * .95, -ht, d), D0 = p(s * .95, -ht, d2), fog = cl(1 - d / 13, 0, 1); poly(c, [A[0], A[1], E[0], E[1], D0[0], D0[1], C0[0], C0[1]]); c.fillStyle = 'rgb(' + Math.round(lp(120, 14, fog)) + ',' + Math.round(lp(36, 12, fog)) + ',' + Math.round(lp(120, 42, fog)) + ')'; c.fill(); var fr = p(s * 1.9, .5, d), ft = p(s * 1.9, -ht, d); if (i < n) { poly(c, [A[0], A[1], fr[0], fr[1], ft[0], ft[1], C0[0], C0[1]]); c.fillStyle = 'rgb(' + Math.round(lp(90, 9, fog)) + ',' + Math.round(lp(28, 8, fog)) + ',' + Math.round(lp(100, 28, fog)) + ')'; c.fill(); }
        add(c, function () { for (var j = 0; j < 4; j++) { var yy = -ht + .22 + j * (ht + .5) / 4.6, h1 = .07, P1 = p(s * .95, yy, d + .12), P2 = p(s * .95, yy, d2 - .12), P3 = p(s * .95, yy + h1, d2 - .12), P4 = p(s * .95, yy + h1, d + .12); c.globalAlpha = fog * .8 * ((id + j) % 4 ? 1 : .35 + .35 * Math.sin(T * 9 + id)); c.fillStyle = ['#35f0ff', '#ff3d9a', '#ffc13d', '#8a5bff'][(id + j + (s > 0 ? 2 : 0)) % 4]; poly(c, [P1[0], P1[1], P2[0], P2[1], P3[0], P3[1], P4[0], P4[1]]); c.fill(); } c.globalAlpha = 1; }); } }
  }

  /* ===== 每一種外殼的「主角、對手」位置（z：0 ＝ 作答中，1 ＝ 攻擊鏡頭）===== */
  function foeP() { var z = S.z, u = Math.min(W, H * 1.25); if (M === 1) return [lp(W - u * .135, W * .7, z), lp(H - u * .15, H * .46, z), lp(u * .25, H * .74, z)]; if (M === 2) return [lp(W - u * .11, W * .5 + Math.sin(T * 1.7) * W * .1, z), lp(H - u * .13, H * .32 + Math.sin(T * 2.3) * H * .035, z), lp(u * .17, H * .36, z)]; return [lp(W * .12, W * .5 + Math.sin(T * 1.4) * W * .05, z), lp(H - u * .158, H * .47, z), lp(u * .26, H * .62, z)]; }
  function heroP() { var z = S.z, u = Math.min(W, H * 1.25); return [lp(u * .11, W * .25, z), lp(H - U, H * .9, z), lp(u * .24, H * .62, z)]; }
  function muz() { if (M === 1) { var h = heroP(); return [h[0] + h[2] * .3, h[1] - h[2] * .55]; } if (M === 2) { var c = canP(), a = canA(); return [c[0] + Math.sin(a) * c[2] * 1.5, c[1] - Math.cos(a) * c[2] * 1.5]; } var g = gunP(); return [g[0] - g[2] * .4 + S.rec * U, g[1] - g[2] * .22]; }
  function canP() { var z = S.z, u = Math.min(W, H * 1.25); return [lp(u * .1, W * .5, z), lp(H - U * 3, H * .97, z), lp(u * .13, H * .24, z)]; }
  function canA() { var c = canP(), t = S.aim || foeP(); return cl(Math.atan2(t[0] - c[0], c[1] - t[1]), -1.25, 1.25); }
  function gunP() { var z = S.z, u = Math.min(W, H * 1.2), s = lp(u * .34, u * .62, z); return [lp(W - s * .42, W * .5 + s * .52, z) + Math.sin(T * 2) * 3, lp(H - s * .22, H - s * .3, z) + Math.cos(T * 3) * 3 + S.rec * U * 1.6, s]; }

  function drawWorld() {
    var c = b, z = S.z, fp, h, i, k; c.setTransform(DB, 0, 0, DB, 0, 0); var sx = S.sh ? rnd(-1, 1) * S.sh : 0, sy = S.sh ? rnd(-1, 1) * S.sh : 0; c.translate(sx, sy);
    if (S.zoom > 1.001) { c.translate(W / 2, H * .45); c.scale(S.zoom, S.zoom); c.translate(-W / 2, -H * .45); }
    var im0 = M === 1 ? bg1() : M === 2 ? bg2() : bg3(); c.drawImage(im0, -14, -14, W + 28, H + 28);
    if (M === 3) street(c, z);
    /* 飄的光點 */
    add(c, function () { for (i = 0; i < S.am.length; i++) { var a = S.am[i], y = (a[1] - T * a[2]) % 1; if (y < 0) y += 1; gl(c, a[0] * W + Math.sin(T + i) * 14, y * H, a[3], M === 1 ? (S.foe === 1 ? '#ff8a3c' : '#8fd0ff') : M === 2 ? '#fff0b0' : '#35f0ff', .5); } });
    if (z < .98) { c.fillStyle = 'rgba(4,5,24,' + (M === 2 ? .66 : .5) * (1 - z) + ')'; c.fillRect(-20, -20, W + 40, H + 40); }
    var gone = S.goneT > 0 || (M === 2 && S.bur), inn = eo(S.inT / .8);
    fp = foeP(); h = fp[2];
    if (M === 1) {
      /* 腳下的魔法陣 */ circle(c, heroP()[0], heroP()[1] - U, heroP()[2] * .52, '#7de3ff', 1); circle(c, fp[0], fp[1] + h * .47, h * .46, S.foe === 1 ? '#ff5a3c' : '#a46bff', -1);
      var fs = foeS(S.foe); if (fs && !gone) { var fy = fp[1] + Math.sin(T * 1.6) * h * .015 - (1 - inn) * h * .8; pic(c, fs, fp[0] + (S.ht > 0 ? rnd(-1, 1) * U * 1.6 : 0), fy, h, { a: inn }); if (S.ht > 0) pic(c, fs, fp[0], fy, h, { add: 1, a: S.ht * 2 }); }
      var hp = heroP(), hi = heroS(S.hero), lean = S.cast > 0 ? Math.sin(S.cast * Math.PI) * .1 : 0; add(c, function () { gl(c, hp[0], hp[1] - hp[2] * .5, hp[2] * .7, '#4aa0ff', .4 + .3 * S.cast); }); pic(c, hi, hp[0] + S.cast * U * 4, hp[1], hp[2] * (1 + Math.sin(T * 2.4) * .008), { foot: 1, rot: lean });
      if (S.cast > 0) add(c, function () { var m = muz(); c.save(); c.translate(m[0], m[1]); c.scale(.42, 1); mcirc(c, 0, 0, hp[2] * .34 * eo(S.cast * 2), '#7de3ff', T * 3); c.restore(); gl(c, m[0], m[1], hp[2] * .3 * S.cast, '#ffffff', .9); gl(c, m[0], m[1], hp[2] * .62 * S.cast, '#7de3ff', .8); });
    } else if (M === 2) {
      if (!gone) { k = S.ht > 0 ? 1 + S.ht * .3 : 1; pic(c, target(S.ty), fp[0], fp[1] - (1 - inn) * H * .5, h * k, { rot: S.ty < 3 ? T * .5 : Math.sin(T * 2) * .12 }); }
      var cp = canP(), an = canA(), rc = S.rec * cp[2] * .22; c.save(); c.translate(cp[0], cp[1] - cp[2] * .36); c.rotate(an); c.translate(0, rc); var bw = cp[2] * .62, bh = bw * 2.2; c.drawImage(barrel(), -bw / 2, -bh * .93, bw, bh); c.restore(); pic(c, mount(), cp[0], cp[1], cp[2] * .62, { foot: 1 }); if (S.rec > .5) add(c, function () { var m = muz(); gl(c, m[0], m[1], cp[2] * .7, '#ffd84a', S.rec); gl(c, m[0], m[1], cp[2] * .35, '#ffffff', S.rec); });
    } else {
      if (!gone) { var my = fp[1] + Math.sin(T * 3) * h * .012, mm = mech(S.ty % 3), jy = (1 - inn) * -H * .7; add(c, function () { gl(c, fp[0], fp[1] + h * .1, h * .62, ['#ff3355', '#ffb52e', '#4dffd0'][S.ty % 3], .32); }); c.globalAlpha = .5; c.fillStyle = '#02020c'; c.beginPath(); c.ellipse(fp[0], fp[1] + h * .5, h * .3, h * .045, 0, 0, TAU); c.fill(); c.globalAlpha = 1; pic(c, mm, fp[0] + (S.ht > 0 ? rnd(-1, 1) * U * 1.4 : 0), my + jy, h, { rot: S.ht > 0 ? rnd(-.04, .04) : 0 }); if (S.ht > 0) pic(c, mm, fp[0], my + jy, h, { add: 1, a: S.ht * 2 }); }
      var gp = gunP(), gi = gun(); c.save(); c.translate(gp[0], gp[1]); c.rotate(S.rec * .05); c.drawImage(gi, -gp[2] * .5, -gp[2] * .37, gp[2], gp[2] * 560 / 760); c.restore();
      if (S.rec > .35) add(c, function () { var m = muz(); gl(c, m[0], m[1], gp[2] * .34, '#35f0ff', S.rec); gl(c, m[0], m[1], gp[2] * .17, '#ffffff', 1); c.save(); c.translate(m[0], m[1]); c.rotate(rnd(0, 6)); c.globalAlpha = S.rec; c.fillStyle = '#bff8ff'; for (var j = 0; j < 5; j++) { c.rotate(TAU / 5); poly(c, [-U * .5, 0, 0, -gp[2] * .17, U * .5, 0]); c.fill(); } c.restore(); });
    }
    if (S.shield > 0) { add(c, function () { k = S.shield; gl(c, fp[0], fp[1], h * .8, '#5ab4ff', k * .7); c.globalAlpha = k; c.strokeStyle = '#bfe6ff'; c.lineWidth = U * .5; hex(c, fp[0], fp[1], h * .56); c.globalAlpha = k * .5; for (var a = 0; a < 6; a++) hex(c, fp[0] + Math.cos(a * TAU / 6) * h * .33, fp[1] + Math.sin(a * TAU / 6) * h * .33, h * .17); c.globalAlpha = 1; }); }
    if (S.bur && S.bur.ph < 2) { c.setTransform(DB, 0, 0, DB, 0, 0); c.fillStyle = 'rgba(4,5,24,' + (M === 2 ? .28 : .42) + ')'; c.fillRect(0, 0, W, H); }
    c.setTransform(DB, 0, 0, DB, 0, 0); if (!S.bur) hud(c, fp, h);
  }
  function hex(c, x, y, r) { c.beginPath(); for (var i = 0; i < 6; i++) c.lineTo(x + Math.cos(i * TAU / 6) * r, y + Math.sin(i * TAU / 6) * r); c.closePath(); c.stroke(); }
  function mcirc(c, x, y, r, col, a) { if (r < 2) return; c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = col; c.lineWidth = Math.max(2, r * .045); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, 0, r * .8, 0, TAU); c.stroke(); for (var k = 0; k < 2; k++) { c.beginPath(); for (var i = 0; i < 3; i++) { var q = i * TAU / 3 + k * Math.PI; c.lineTo(Math.cos(q) * r * .8, Math.sin(q) * r * .8); } c.closePath(); c.stroke(); } for (i = 0; i < 12; i++) { c.rotate(TAU / 12); c.fillStyle = col; c.fillRect(-r * .02, -r * .96, r * .05, r * .1); } c.restore(); }
  function circle(c, x, y, r, col, d) { add(c, function () { c.save(); c.translate(x, y); c.scale(1, .24); c.globalAlpha = .75; mcirc(c, 0, 0, r, col, T * .5 * d); c.restore(); gl(c, x, y, r * 1.1, col, .3); }); }
  /* 對手的血條（還要答對幾題）*/
  function hud(c, fp, h) { if (S.goneT > 0 || !S.max) return; var w = lp(Math.min(W * .2, 210), Math.min(W * .4, 460), S.z), x = cl(fp[0] - w / 2, 10, W - w - 10), y = S.z > .5 ? Math.max(fp[1] - h * (M === 3 ? .56 : .58), Math.max(122, H * .155)) : H - 24; var gap = 4, n = S.max, s = (w - gap * (n - 1)) / n, bh = lp(12, 22, S.z); c.globalAlpha = .9; c.fillStyle = 'rgba(4,5,24,.8)'; rr(c, x - 7, y - 7, w + 14, bh + 14, 9); c.fill(); c.globalAlpha = 1; for (var i = 0; i < n; i++) { c.fillStyle = i < S.hp ? COL[M][M === 3 ? 1 : 2] : 'rgba(255,255,255,.16)'; rr(c, x + i * (s + gap), y, s, bh, 4); c.fill(); } }

  /* ===== 攻擊鏡頭 ===== */
  function atkOn(on) { S.zt = on ? 1 : 0; document.body.classList[on ? 'add' : 'remove']('shatk'); }
  function after(d, fn) { var me = S; S.tm.push({ t: T + d, f: function () { if (S === me) fn(); } }); }
  /* 命中：p ＝ 按下去的地方；k ＝ 連對幾題（愈多招式愈強）*/
  function hit(p, k, cb) {
    var c0 = COL[M], v = S.var = (S.var + 1) % 5, pw = cl(.35 + k * .13, .35, 1.1), big = k >= 3; stat.hit++;
    ring(p[0], p[1], c0[0], U * 15, .4, 1.4); burst(p[0], p[1], c0[0], 20, 420); gl2(p); atkOn(true); S.aim = null;
    var hurt = function (q, last) { S.ht = .3; var fp = foeP(), x = fp[0] + rnd(-.12, .12) * fp[2], y = fp[1] + rnd(-.16, .1) * fp[2]; boom(x, y, q, M === 1 ? [['#7de3ff', '#4a7bff', '#fff'], ['#fff3a0', '#8f6bff', '#fff'], ['#ffd84a', '#ff5a2a', '#fff'], ['#eaffff', '#ffd84a', '#fff'], ['#ffd84a', '#ff9a3c', '#fff']][v] : M === 2 ? ['#ffe07a', '#ff7a2a', '#fff'] : ['#ffd84a', '#ff5a2a', '#fff']); if (last) { S.hp = Math.max(0, S.hp - 1); S.zoom = 1.12; } };
    var tag = function (t) { var fp = foeP(); word(t, fp[0], cl(fp[1] - fp[2] * .32, H * .16, H), c0[2], cl(H * .075, 44, 86), .95); };
    if (M === 1) { S.castT = .34; after(.3, function () { var m = muz(), fp = foeP(), i;
      if (v === 0) { S.beam = { t: 0, m: .42, c: '#7de3ff' }; S.sh = 9; after(.12, function () { hurt(pw * .7); }); after(.3, function () { hurt(pw, 1); tag(big ? '極光砲！' : '命中！'); }); }
      else if (v === 1) { for (i = 0; i < 5; i++) (function (j) { after(j * .07, function () { var q = foeP(); bolt(q[0] + rnd(-.5, .5) * q[2], -20, q[0] + rnd(-.25, .25) * q[2], q[1] + rnd(-.1, .3) * q[2], j % 2 ? '#b48cff' : '#fff3a0', .3); flash('#cfc0ff', .28); S.ht = .2; }); })(i); after(.36, function () { hurt(pw, 1); tag(big ? '雷神降臨！' : '命中！'); }); }
      else if (v === 2) { for (i = 0; i < (big ? 6 : 4); i++) shoot(fp[0] - W * .3 + rnd(-80, 80), -60, fp[0] + rnd(-.3, .3) * fp[2], fp[1] + rnd(-.25, .25) * fp[2], '#ff7a2a', .3, { d: i * .06, r: U * 2.6, ez: 1, done: i % 2 ? function () { hurt(pw * .5); } : null }); after(.55, function () { hurt(pw, 1); tag(big ? '流星雨！' : '命中！'); }); }
      else if (v === 3) { S.bl = { t: 0, m: .62, n: big ? 9 : 6 }; for (i = 0; i < 3; i++) after(.26 + i * .1, function () { S.ht = .25; var q = foeP(); burst(q[0], q[1], '#eaffff', 14, 420); S.sh = 8; }); after(.52, function () { hurt(pw, 1); tag(big ? '聖劍陣！' : '命中！'); }); }
      else { S.pet = PET[Math.floor(Math.random() * PET.length)]; S.petR = { t: 0, m: .6 }; after(.4, function () { hurt(pw, 1); tag(big ? '神獸衝擊！' : '命中！'); }); }
    }); }
    else if (M === 2) { after(.2, function () { var m = muz(), fp = foeP(), n = k >= 5 ? 12 : k >= 3 ? 5 : k >= 2 ? 3 : 1, i; S.rec = 1; S.sh = 6; ring(m[0], m[1], '#ffe07a', U * 12, .3, 1.4); for (i = 0; i < n; i++) { var last = i === n - 1, sp = n > 1 ? (i - (n - 1) / 2) / n * 2 : 0; shoot(m[0], m[1], fp[0], fp[1], i % 2 ? '#7dffcf' : '#ffd84a', .34, { d: i * .02, r: U * (n > 3 ? 1.1 : 1.9), cx: (m[0] + fp[0]) / 2 + sp * W * .38, cy: (m[1] + fp[1]) / 2 + Math.abs(sp) * H * .1, done: last ? function () { smash(foeP()); S.hp = Math.max(0, S.hp - 1); S.goneT = .5; S.zoom = 1.1; word(k >= 5 ? '飛彈齊發！' : k >= 3 ? '連環命中！' : '正中紅心！', W / 2, H * .3, '#ffd84a', cl(H * .08, 46, 92), .95); } : null }); } }); }
    else { S.aimT = .5; after(.16, function () { var n = big ? 9 : 6, i; for (i = 0; i < n; i++) (function (j) { after(j * .055, function () { S.rec = 1; var m = muz(), fp = foeP(), x = fp[0] + rnd(-.16, .16) * fp[2], y = fp[1] + rnd(-.24, .16) * fp[2]; S.tr.push({ a: m[0], b: m[1], x: x, y: y, l: 0, m: .1 }); S.ht = .14; burst(x, y, j % 2 ? '#ffd84a' : '#ffffff', 7, 420); S.mk = .16; S.sh = 5; }); })(i); after(n * .055 + .04, function () { var m = muz(), fp = foeP(); if (big) { S.rec = 1; shoot(m[0], m[1], fp[0], fp[1], '#ff3d9a', .15, { r: U * 2.4, done: fin }); } else fin(); function fin() { hurt(pw * 1.1, 1); var q = foeP(); deb(q[0], q[1], ['#8fa3c8', '#3a4a72', '#ff3355', '#dfe8ff'], 16, 620); S.goneT = .42; S.zoom = 1.14; flash('#ffe0b0', .4); tag(k >= 5 ? '火力全開！' : k >= 3 ? '連續擊破！' : '擊破！'); } }); }); }
    after(1.16, function () { atkOn(false); if (cb) cb(); });
  }
  function gl2(p) { S.BM.push({ x: p[0], y: p[1], p: .1, l: 0, m: .4, c: [COL[M][0], COL[M][1], '#fff'], o: [[0, 0, .7, 0]] }); }
  /* 靶子碎成 8 塊 */
  function smash(fp) { boom(fp[0], fp[1], .9, ['#ffe07a', '#ff7a2a', '#fff']); S.wd = { x: fp[0], y: fp[1], h: fp[2], t: 0, ty: S.ty }; deb(fp[0], fp[1], ['#ffd84a', '#ff3b4e', '#ffffff', '#d99a2b'], 18, 640); flash('#fff3c0', .45); }
  /* 沒打中：光彈被護盾擋下來（不扣血、不倒扣）*/
  function no(p, cb) { S.aim = null; if (!p) { setTimeout(cb, 60); return; } atkOn(true); var c0 = COL[M]; ring(p[0], p[1], '#9fb4d8', U * 10, .3); if (M === 1) S.castT = .2; after(.17, function () { var m = muz(), fp = foeP(); S.rec = 1; shoot(m[0], m[1], fp[0] - (M === 1 ? fp[2] * .4 : 0), fp[1], c0[0], .17, { done: function () { S.shield = 1; ring(fp[0], fp[1], '#bfe6ff', fp[2] * .6, .4); burst(m[0] * .3 + fp[0] * .7, fp[1], '#bfe6ff', 16, 380); word('被護盾擋住了', cl(fp[0], W * .3, W * .7), fp[1] + fp[2] * .16, '#dbeaff', cl(H * .055, 34, 60), .7); } }); }); after(.74, function () { atkOn(false); if (cb) cb(); }); }

  /* ===== ⚡ 必殺時間 ===== */
  /* L ＝ 這一關出現過的正確英文；tk(英文) ➜ [[每一格英文], [每一格正下方中文]]。挑 1 句（3～7 格）；沒有句子 ＝ 挑單字拆成字母 */
  function bLines(L, tk) {
    var sen = [], wd = [], sho = []; L.forEach(function (s) { (String(s).replace(/'/g, '’').match(/[^.?!]+[.?!]*/g) || []).forEach(function (x) { x = x.trim(); if (!x) return; if (/^[A-Za-z]{3,8}[.]?$/.test(x)) { wd.push(x.replace('.', '').toLowerCase()); return; } var k = tk(x); if (k[0].length >= 3 && k[0].length <= 7) sen.push({ w: k[0], z: k[1], t: x }); else if (k[0].length === 2 || k[0].length === 8) sho.push({ w: k[0], z: k[1], t: x }); }); });
    if (!sen.length && !wd.length) sen = sho;
    if (sen.length) { sen = shuf(sen); sen.sort(function (p, q) { return Math.min(5, q.w.length) - Math.min(5, p.w.length); }); return [sen[0]]; }
    var u = []; shuf(wd).forEach(function (w) { if (u.indexOf(w) < 0) u.push(w); }); if (!u.length) return []; u = u[0].length > 4 ? u.slice(0, 1) : [u[0]].concat(u.slice(1).filter(function (w) { return w.length <= 4; }).slice(0, 1)); return u.map(function (w) { return { w: w.split(''), z: tk(w)[1].join(''), t: w, one: 1 }; }); }
  function fin(L, tk, cb) {
    var A = bLines(L, tk); if (!A.length) { S.hp = 0; cb(); return; } var Z = S.bur = { A: A, i: 0, k: 0, left: BT, ph: 0, t: 0, idle: 0, C: [], cb: cb, got: 0 }; stat.fin = (stat.fin || 0) + 1; S.goneT = 0; S.inT = 0; if (M !== 1) S.ty = M === 2 ? 3 : 1; atkOn(true); F.style.pointerEvents = 'auto'; document.body.classList.add('shfin'); Z.z = A.map(function (a) { return a.z; }); carry();
  }
  function carry() { var Z = S.bur, a = Z.A[Z.i], n = a.w.length, i; Z.C = []; var idx = shuf(a.w.map(function (w, j) { return j; })), fs = Z.fs = cl(Math.min(W * .046, H * .072), 34, 82); stat.minfs = Math.min(stat.minfs, fs); for (i = 0; i < n; i++) Z.C.push({ j: idx[i], w: a.w[idx[i]], s: i, x: W / 2, y: H * .3, ph: rnd(0, 6), on: 1, b: 0, ty: i % 3 }); Z.k = 0; Z.idle = 0; }
  function carPos(o, n) { var Z = S.bur, y0 = H * .25, y1 = H * .66, cols = Math.min(n, W > H ? Math.min(4, Math.ceil(n / 2) + (n < 4 ? 1 : 0)) : Math.min(3, Math.ceil(n / 3) + (n > 2 ? 1 : 0))); if (n <= 3) cols = n; var rows = Math.ceil(n / cols), r = Math.floor(o.s / cols), inr = r === rows - 1 ? n - r * cols : cols, cx = (o.s % cols + .5) / inr, a = Math.min(W * .035, 30);
    return [W * (.08 + .84 * cx) + Math.sin(T * (M === 3 ? 2.2 : 1.5) + o.ph) * a, lp(y0, y1, rows === 1 ? .42 : (r + .5) / rows) + Math.cos(T * 1.8 + o.ph) * Math.min(H * .02, 16)]; }
  function bTick(d) {
    var Z = S.bur, i; Z.t += d; if (Z.ph === 0) { if (Z.t > 1.2) { Z.ph = 1; Z.t = 0; } } else if (Z.ph === 1) { Z.left -= d; Z.idle += d; if (Z.left <= 0) { Z.ph = 2; Z.t = 0; Z.to = 1; } } else if (Z.ph === 2) { if (!Z.ko && Z.t > (Z.to ? .9 : .45)) { Z.ko = 1; bKO(); } if (Z.ko && Z.t > (Z.to ? 2.5 : 2.05)) { var cb = Z.cb; S.bur = null; F.style.pointerEvents = 'none'; document.body.classList.remove('shfin'); atkOn(false); S.hp = 0; S.goneT = 9; cb(); return; } }
    var n = Z.C.length; for (i = 0; i < n; i++) { var o = Z.C[i], p = carPos(o, n), e = Z.ph === 0 ? eo((Z.t - .8) * 3 - i * .05) : 1; o.x = lp(W / 2, p[0], e); o.y = lp(H * .4, p[1], e); o.e = e; if (o.b > 0) o.b -= d; } }
  function need() { var Z = S.bur; return Z.A[Z.i].w[Z.k]; }
  function bTap(x, y) { var Z = S.bur; if (!Z || Z.ph !== 1) return; var best = null, bd = 1e9; Z.C.forEach(function (o) { if (!o.on) return; var dx = Math.abs(x - o.x), dy = Math.abs(y - o.y), q = Math.max(0, dx - o.hw) + Math.max(0, dy - o.hh); if (q < bd) { bd = q; best = o; } }); if (!best || bd > 34) return; S.aim = [best.x, best.y]; var m = muz();
    if (best.w !== need()) { best.b = .35; ring(best.x, best.y, '#bfe6ff', best.hw * 1.2, .35); S.rec = .6; return; }
    best.on = 0; Z.k++; Z.idle = 0; Z.got++; S.rec = 1; if (M === 1) S.castT = .16; var o = best, col = COL[M][0], done = function () { boom(o.x, o.y, .45, M === 1 ? ['#7de3ff', '#8f6bff', '#fff'] : ['#ffd84a', '#ff5a2a', '#fff']); if (M === 3) deb(o.x, o.y, ['#8fa3c8', '#3a4a72', '#ff3355'], 8, 460); if (M === 2) deb(o.x, o.y, ['#ffd84a', '#ff3b4e', '#fff'], 8, 460); }; if (M === 3) { S.tr.push({ a: m[0], b: m[1], x: o.x, y: o.y, l: 0, m: .12 }); S.mk = .2; S.mx = [o.x, o.y]; done(); } else shoot(m[0], m[1], o.x, o.y, col, .13, { r: U * 1.7, done: done });
    if (Z.k >= Z.A[Z.i].w.length) { if (Z.i < Z.A.length - 1) { after(.55, function () { if (S.bur === Z && Z.ph === 1) { Z.i++; carry(); } }); } else { Z.ph = 2; Z.t = 0; } } }
  function bKO() { var x = W / 2, y = H * .4, cols = M === 1 ? ['#7de3ff', '#8f6bff', '#fff'] : ['#ffd84a', '#ff5a2a', '#fff'], i; flash('#ffffff', .85); S.zoom = 1.3; S.hp = 0; S.goneT = 9; boom(x, y, 1.6, cols); for (i = 1; i < 6; i++) (function (j) { after(j * .13, function () { boom(x + rnd(-.24, .24) * W, y + rnd(-.18, .18) * H, .8, cols); }); })(i); deb(x, y, M === 1 ? ['#a46bff', '#ffd84a', '#fff'] : ['#8fa3c8', '#ffd84a', '#ff3355', '#fff'], 40, 900); after(.18, function () { word(M === 2 ? '全部擊落！' : 'K.O.', W / 2, H * .36, '#ffd84a', cl(H * (M === 2 ? .13 : .2), 70, 200), 1.5); }); }
  function chipW(c, o, fs) { var w = tw(c, o.w, fs); return [Math.max(fs * 1.6, w + fs * .9), fs * 1.55]; }
  function bDraw(c) {
    var Z = S.bur, fs = Z.fs, A = Z.A[Z.i], nd = Z.ph === 1 ? need() : null, i;
    Z.C.forEach(function (o) { if (!o.on) { return; } var q = chipW(c, o, fs), w = q[0] * o.e, h = q[1] * o.e, hot = o.w === nd && Z.idle > 2.6, s = hot ? 1 + .07 * Math.sin(T * 9) : 1, x = o.x + (o.b > 0 ? Math.sin(o.b * 60) * 7 : 0), y = o.y; o.hw = Math.max(44, w / 2); o.hh = Math.max(44, h * 1.1); if (o.e < .05) return;
      var ih = fs * (M === 3 ? 3.7 : 3) * o.e; if (M === 1) add(c, function () { c.save(); c.translate(x, y); mcirc(c, 0, 0, Math.max(w * .56, h * .9), o.ty === 0 ? '#7de3ff' : o.ty === 1 ? '#c79bff' : '#ffd84a', T * (o.s % 2 ? 1 : -1)); c.restore(); gl(c, x, y, w * .9, o.ty === 1 ? '#8f6bff' : '#3a8bff', .7); }); else if (M === 2) pic(c, target(o.s % 2 ? 3 : o.ty), x, y - h * .25, ih * 1.25, { rot: o.s % 2 ? Math.sin(T * 2 + o.ph) * .1 : 0 }); else pic(c, mech(o.ty), x, y - h * .1, ih * 1.25, {});
      if (hot) add(c, function () { gl(c, x, y, w * 1.1, '#ffd84a', .9); });
      c.save(); c.translate(x, y + (M === 1 ? 0 : h * .42)); c.scale(s, s); c.globalAlpha = cl(o.e * 1.4, 0, 1); rr(c, -w / 2, -h / 2, w, h, h * .28); var g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#1d2766'); g.addColorStop(1, '#070a2a'); c.fillStyle = g; c.fill(); c.lineWidth = 5; c.strokeStyle = hot ? '#ffd84a' : o.b > 0 ? '#bfe6ff' : COL[M][0]; c.stroke(); c.restore(); txt(c, o.w, x, y + (M === 1 ? 0 : h * .42) + fs * .04, fs * o.e * s, '#ffffff'); });
    /* 下面：已經打到的字＋正下方中文 */
    var bfs = cl(Math.min(W * .042, H * .056), 32, 56), zfs = Math.max(20, bfs * .56), gap = A.one ? bfs * .16 : bfs * .38, zz = Z.z[Z.i], ws = A.w.map(function (t, j) { var zt = zz && !A.one ? zz[j] || '' : ''; return Math.max(tw(c, t, bfs), zt ? tw(c, zt, zfs) : 0, bfs * .8); }), tot = ws.reduce(function (p, q) { return p + q + gap; }, -gap), k = Math.min(1, W * .94 / tot), x = W / 2 - tot * k / 2, y = H * (M === 1 ? .845 : .835), ph = bfs * k * (A.one ? 2.3 : 2.5);
    if (Z.ph > 0 || Z.t > .9) { c.globalAlpha = .82; c.fillStyle = '#060824'; rr(c, W / 2 - tot * k / 2 - 26, y - bfs * k * .95, tot * k + 52, ph, 20); c.fill(); c.globalAlpha = 1; c.lineWidth = 3; c.strokeStyle = COL[M][2]; c.stroke();
      A.w.forEach(function (t, j) { var ok = j < Z.k || Z.to, cx = x + ws[j] * k / 2; if (ok) { txt(c, t, cx, y, bfs * k, '#ffffff'); if (zz && !A.one && zz[j]) txt(c, zz[j], cx, y + bfs * k * .95, zfs * k, '#ffe08a'); } else { c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(cx - ws[j] * k * .4, y + bfs * k * .42, ws[j] * k * .8, 5); } x += (ws[j] + gap) * k; }); if (A.one && zz) txt(c, zz, W / 2, y + bfs * k * .95, zfs * k, '#ffe08a'); }
    /* 上面：標題、時間 */
    var tf = cl(H * .042, 26, 44); if (Z.ph === 0) { txt(c, '⚡ 必殺時間', W / 2, H * .4, cl(H * .13, 64, 140) * bk(Z.t * 2.4), '#ffd84a'); txt(c, A.one ? '照順序打下字母，拼出剛剛的字' : '照順序打下每一個字，說出剛剛那一句', W / 2, H * .56, cl(H * .042, 26, 46), '#ffffff', 'center', Z.t * 3 - .6); }
    else { txt(c, A.one ? '⚡ 照順序打下字母' : '⚡ 照順序打下每一個字', W / 2, H * .075, tf, '#ffd84a'); if (Z.ph === 1) { var bw = Math.min(W * .6, 640), q = cl(Z.left / BT, 0, 1); c.fillStyle = 'rgba(255,255,255,.2)'; rr(c, W / 2 - bw / 2, H * .115, bw, 12, 6); c.fill(); c.fillStyle = COL[M][0]; rr(c, W / 2 - bw / 2, H * .115, Math.max(12, bw * q), 12, 6); c.fill(); } }
  }

  /* ===== 主迴圈 ===== */
  function frame(ts) {
    if (!live) return; raf = requestAnimationFrame(frame); if (!last) { last = ts; return; } var d0 = (ts - last) / 1000, calm = S.z < .02 && !S.bur && !S.P.length && !S.BM.length && !S.SH.length; if (calm && d0 < .03) return; last = ts; var d = Math.min(d0, .05), i, c; if (document.hidden) return;
    if (!calm) { stat.n++; stat.sum += d0; if (d0 > stat.worst) stat.worst = d0; if (stat.n === 40 && stat.sum / 40 > .027 && Q === 1 && !window.__NOJIT) { Q = .6; size(); } }
    T += d; S.run += d * lp(.35, M === 3 && S.zt ? 2.4 : 1, S.z); S.inT += d; S.z += (S.zt - S.z) * Math.min(1, d * 13); if (Math.abs(S.zt - S.z) < .004) S.z = S.zt; S.zoom += (1 - S.zoom) * Math.min(1, d * 6); S.rec = Math.max(0, S.rec - d * 7); S.ht = Math.max(0, S.ht - d); S.shield = Math.max(0, S.shield - d * 1.9); if (S.castT > 0) { S.castT -= d; S.cast = Math.min(1, S.cast + d * 5); } else S.cast = Math.max(0, S.cast - d * 5); if (S.goneT > 0 && S.goneT < 9) { S.goneT -= d; if (S.goneT <= 0) { S.inT = 0; S.ty = (S.ty + 1) % (M === 2 ? 4 : 3); } }
    S.mk = Math.max(0, S.mk - d); for (i = S.tm.length - 1; i >= 0; i--) if (S.tm[i].t <= T) { var o = S.tm.splice(i, 1)[0]; o.f(); if (!live) return; }
    ['beam', 'bl', 'petR', 'wd'].forEach(function (k) { if (S[k]) { S[k].t += d; if (S[k].t > (S[k].m || .8)) S[k] = null; } }); for (i = S.tr.length - 1; i >= 0; i--) { S.tr[i].l += d; if (S.tr[i].l > S.tr[i].m) S.tr.splice(i, 1); }
    fxTick(d); if (S.bur) { bTick(d); if (!live) return; } drawWorld(); c = f; c.setTransform(DF, 0, 0, DF, 0, 0); c.clearRect(0, 0, W, H); if (S.z > .01 || S.P.length || S.RG.length || S.BM.length || S.TX.length || S.bur) front(c);
  }
  function front(c) {
    var fp = foeP(), m = muz(), k, i;
    if (S.beam) { k = S.beam.t / S.beam.m; var wd = Math.sin(Math.min(1, k * 1.15) * Math.PI) * U * 7, tx = fp[0], ty = fp[1]; add(c, function () { [['#2a5bff', 2.2, .5], ['#7de3ff', 1.1, .85], ['#ffffff', .42, 1]].forEach(function (q) { c.globalAlpha = q[2]; c.strokeStyle = q[0]; c.lineCap = 'round'; c.lineWidth = Math.max(1, wd * q[1]); c.beginPath(); c.moveTo(m[0], m[1]); c.lineTo(tx, ty); c.stroke(); }); c.globalAlpha = 1; gl(c, tx, ty, wd * 3.4, '#7de3ff', 1); gl(c, tx, ty, wd * 1.8, '#ffffff', 1); gl(c, m[0], m[1], wd * 2, '#ffffff', 1); }); if (Math.random() < .9) burst(tx, ty, '#bff3ff', 5, 520); }
    if (S.bl) { k = S.bl.t; add(c, function () { for (i = 0; i < S.bl.n; i++) { var a = (i / S.bl.n - .5) * 2.5 - Math.PI / 2, go = cl((k - .18 - i * .03) / .16, 0, 1), r = lp(fp[2] * .75, 0, ei(go)), al = cl(k * 7, 0, 1) * (go >= 1 ? 0 : 1), x = fp[0] + Math.cos(a) * r, y = fp[1] + Math.sin(a) * r; if (!al) continue; c.save(); c.translate(x, y); c.rotate(a - Math.PI / 2 + Math.PI); c.globalAlpha = al; var L = fp[2] * .42; gl(c, 0, 0, L * .5, '#ffd84a', .5 * al); c.globalAlpha = al; poly(c, [0, -L * .5, L * .055, -L * .36, L * .045, L * .3, -L * .045, L * .3, -L * .055, -L * .36]); c.fillStyle = '#fffbe0'; c.fill(); poly(c, [-L * .16, L * .28, L * .16, L * .28, L * .1, L * .34, -L * .1, L * .34]); c.fillStyle = '#ffd84a'; c.fill(); c.fillRect(-L * .025, L * .34, L * .05, L * .14); c.restore(); } }); }
    if (S.petR) { k = S.petR.t / S.petR.m; var x = lp(-W * .15, W * 1.15, ei(k) * .5 + k * .5), y = H * .5 - Math.sin(k * Math.PI) * H * .06, pi = im('vs/fx/' + S.pet + '.webp'), ph = H * .5; add(c, function () { for (i = 0; i < 9; i++) gl(c, x - i * ph * .16, y + Math.sin(T * 20 + i) * 10, ph * (.5 - i * .035), i % 2 ? '#ff9a3c' : '#ffd84a', .5 - i * .045); }); pic(c, pi, x, y, ph, { flip: !!FACEL[S.pet] }); }
    if (S.wd) { var o = S.wd, h = o.h; k = o.t / .8; for (i = 0; i < 8; i++) { var a2 = i / 8 * TAU, dd = eo(k) * h * 1.1; c.save(); c.globalAlpha = 1 - k; c.translate(o.x + Math.cos(a2 + .4) * dd, o.y + Math.sin(a2 + .4) * dd + k * k * h * 1.2); c.rotate(k * (i % 2 ? 5 : -5)); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, h * .5, a2, a2 + TAU / 8); c.closePath(); c.clip(); c.drawImage(target(o.ty), -h / 2, -h / 2, h, h); c.restore(); } }
    if (S.tr.length) add(c, function () { S.tr.forEach(function (t) { var q = t.l / t.m; [['#35f0ff', 1.4], ['#ffffff', .5]].forEach(function (z) { c.globalAlpha = 1 - q * .6; c.strokeStyle = z[0]; c.lineWidth = z[1] * U; c.lineCap = 'round'; c.beginPath(); c.moveTo(lp(t.a, t.x, cl(q * 1.4 - .4, 0, 1)), lp(t.b, t.y, cl(q * 1.4 - .4, 0, 1))); c.lineTo(lp(t.a, t.x, cl(q * 2, 0, 1)), lp(t.b, t.y, cl(q * 2, 0, 1))); c.stroke(); }); c.globalAlpha = 1; }); });
    if (S.bur) bDraw(c);
    if (M > 1 && S.z > .5 && (S.aim || !S.bur) && !(S.goneT > 0 && !S.bur)) { var A = S.bur && S.aim ? S.aim : fp, r = Math.min(W, H) * (S.bur ? .055 : lp(.16, .075, cl(S.z * 1.4 - .4, 0, 1))); c.strokeStyle = COL[M][0]; c.lineWidth = 4; c.globalAlpha = .95; for (i = 0; i < 4; i++) { var q = i * TAU / 4 + (M === 2 ? T : 0); c.beginPath(); c.arc(A[0], A[1], r, q + .3, q + TAU / 4 - .3); c.stroke(); c.beginPath(); c.moveTo(A[0] + Math.cos(q) * r * .55, A[1] + Math.sin(q) * r * .55); c.lineTo(A[0] + Math.cos(q) * r * 1.3, A[1] + Math.sin(q) * r * 1.3); c.stroke(); } c.globalAlpha = 1; if (S.mk > 0) { c.strokeStyle = '#fff'; c.lineWidth = 6; c.globalAlpha = S.mk * 5; for (i = 0; i < 4; i++) { q = i * TAU / 4 + TAU / 8; c.beginPath(); c.moveTo(A[0] + Math.cos(q) * r * .35, A[1] + Math.sin(q) * r * .35); c.lineTo(A[0] + Math.cos(q) * r * .85, A[1] + Math.sin(q) * r * .85); c.stroke(); } c.globalAlpha = 1; } }
    fxDraw(c);
  }
  function size() { W = Math.max(320, innerWidth); H = Math.max(320, innerHeight); U = Math.min(W, H * 1.2) / 110; var p = window.devicePixelRatio || 1; DB = Math.min(p, 1.25) * (Q < 1 ? .7 : 1); DF = Math.min(p, 1.5) * (Q < 1 ? .7 : 1); B.width = Math.round(W * DB); B.height = Math.round(H * DB); F.width = Math.round(W * DF); F.height = Math.round(H * DF); b = B.getContext('2d'); f = F.getContext('2d'); for (var k in SP) if (/^bg/.test(k)) delete SP[k]; }
  function css() { if (document.getElementById('f2shc')) return; var s = document.createElement('style'); s.id = 'f2shc'; s.textContent = '#shb,#shf{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;display:none;-webkit-user-select:none;user-select:none;touch-action:none}#shb{z-index:0}#shf{z-index:70}body.f2sh{background:#05061a!important}body.f2sh #shb,body.f2sh #shf{display:block}body.f2sh #game{position:relative;z-index:1}body.f2sh #stage,body.f2sh #how{transition:opacity .16s}body.shatk #stage,body.shatk #how{opacity:0;pointer-events:none}#fb.shw{opacity:0;pointer-events:none}body.shfin #game{opacity:0;pointer-events:none}body.f2sh #how{text-shadow:0 2px 6px #000}body.f2sh .boom,body.f2sh #gain{display:none!important}body.f2sh #go{background:radial-gradient(circle,rgba(10,14,50,.62),rgba(2,3,16,.9))}'; document.head.appendChild(s); }

  /* ===== 外面叫的 ===== */
  function start(m, base) { stop(); M = +m || 0; if (!M) return; if (base) BASE = base; css(); if (!B) { B = document.createElement('canvas'); B.id = 'shb'; document.body.insertBefore(B, document.body.firstChild); F = document.createElement('canvas'); F.id = 'shf'; document.body.appendChild(F); var tp = function (e) { if (!S || !S.bur) return; e.preventDefault(); var t = e.changedTouches ? e.changedTouches : [e]; for (var i = 0; i < t.length; i++) bTap(t[i].clientX, t[i].clientY); }; if (window.PointerEvent) F.addEventListener('pointerdown', tp); else { F.addEventListener('touchstart', tp, { passive: false }); F.addEventListener('mousedown', tp); } F.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false }); window.addEventListener('resize', function () { if (live) size(); }); }
    S = null; mk(1); size(); live = true; last = 0; document.body.classList.add('f2sh'); im('g3mid/img/foe1.webp'); im('g3mid/img/foe2.webp'); HERO.slice(0, 4).forEach(function (h) { im('vs/fx/' + h + '.webp'); }); PET.forEach(function (h) { im('vs/fx/' + h + '.webp'); }); raf = requestAnimationFrame(frame); }
  function mk(n, lv) { lv = lv || 0; S = { z: 0, zt: 0, run: 0, inT: 0, P: [], D: [], RG: [], TX: [], BO: [], BM: [], SH: [], tr: [], tm: [], sh: 0, fl: 0, flc: '#fff', zoom: 1, rec: 0, ht: 0, mk: 0, shield: 0, cast: 0, castT: 0, goneT: 0, max: n, hp: n, foe: lv % 2 ? 2 : 1, ty: lv % 3, hero: HERO[(lv + Math.floor(Math.random() * 3) * 4) % HERO.length], 'var': Math.floor(Math.random() * 5), am: [] }; for (var i = 0; i < 26; i++) S.am.push([Math.random(), Math.random(), rnd(.03, .1), rnd(4, 11)]); document.body.classList.remove('shatk', 'shfin'); if (F) F.style.pointerEvents = 'none'; }
  function sec(n, lv) { if (!live) return; var o = S && S.var; mk(n, lv); if (o !== undefined) S.var = o; im('vs/fx/' + S.hero + '.webp'); }
  function stop() { live = false; cancelAnimationFrame(raf); document.body.classList.remove('f2sh', 'shatk', 'shfin'); if (F) F.style.pointerEvents = 'none'; S = null; }
  return { start: start, stop: stop, sec: sec, hit: hit, no: no, fin: fin, on: function () { return live; }, calm: function () { if (S && !S.bur) atkOn(false); }, mode: function () { return M; }, st: function () { return S; }, stat: stat, tap: bTap, _s: { mech: mech, gun: gun, target: target, barrel: barrel, mount: mount } };
})();
