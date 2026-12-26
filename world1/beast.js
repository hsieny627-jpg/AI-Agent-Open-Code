/* world1/beast.js — 老師的反派動物（2026-12-25「反派」資料夾的圖）：機械魔狼、機械暴龍、機械蠻牛
   側面的圖切成會動的零件（world1/tools/raid/beast.py ➜ rd/wolf rex bull .webp .json），用 crowd.js 的 W.Puppet 畫。
   W.beastPose(f, 名字, t, {run 0～1 跑, w 走, hk 被打 1➜0, at 攻擊幾秒了（－1 ＝ 沒有）, air 在空中, lay 倒下, roar 吼 0～1, ph 跑到第幾步}) ➜ 寫進 f.A（近的）、f.Z（遠的那兩隻腳）、f.D
   遠的腳 ＝ 同一張圖，畫在身體後面、暗一點 */
(function () {
  'use strict';
  var W = window.W1, PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, mx = Math.max, mn = Math.min;
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; } function lerp(a, b, k) { return a + (b - a) * k; } function io(k) { k = cl(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; } function sm(a, b, x) { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }
  /* s 一格幾公尺；ox oy 腳底；cx cy 身體中間；h 多高；sw 影子；far ＝ [往右, 往上] 遠的腳差多少；fr、bk ＝ 前腳、後腳的零件；pt ＝ 頭、手、腳在切圖的哪裡 */
  W.BOT.wolf = { n: '機械魔狼', img: 'wolf', W: 1024, H: 1024, s: 2.25 / 652, ox: 575, oy: 680, cx: 575, cy: 300, h: 1.95, sw: 2.0, far: [42, 12], fr: ['fu', 'fl', 'ff'], bk: ['hu', 'hm', 'hl', 'hf'], hl: 1, pt: { hd: ['hd', 120, 160], to: ['bd', 500, 290], hip: ['bd', 575, 300], hR: ['jw', 110, 245], hL: ['ff', 330, 650], fR: ['ff', 340, 660], fL: ['hf', 800, 660] } };
  W.BOT.rex = { n: '機械暴龍', img: 'rex', W: 1024, H: 1024, s: 3.05 / 640, ox: 560, oy: 674, cx: 560, cy: 300, h: 2.9, sw: 1.9, far: [34, 10], bk: ['hu', 'hm', 'hl', 'hf'], ar: ['au', 'al'], hl: 1, pt: { hd: ['hd', 130, 120], to: ['bd', 520, 270], hip: ['bd', 560, 300], hR: ['jw', 110, 260], hL: ['al', 335, 440], fR: ['hf', 600, 655], fL: ['hf', 560, 660] } };
  W.BOT.bull = { n: '機械蠻牛', img: 'bull', W: 1024, H: 1024, s: 2.35 / 660, ox: 555, oy: 687, cx: 555, cy: 320, h: 2.2, sw: 1.75, far: [40, 12], fr: ['fu', 'fl', 'fm', 'ff'], bk: ['hu', 'hm', 'hl', 'hf'], hl: 0, pt: { hd: ['hd', 130, 260], to: ['bd', 480, 320], hip: ['bd', 555, 320], hR: ['hd', 60, 60], hL: ['ff', 360, 660], fR: ['ff', 360, 670], fL: ['hf', 800, 670] } };
  /* 機械飛龍：wg ＝ 翅膀的零件（wa 上臂、wf 前臂、wm 紅色的膜、ws 小骨頭、w1～w4 四片光刃）；q.fly 0～1 ＝ 在天上（1 ＝ 停在空中拍翅膀）*/
  W.BOT.dragon = { n: '機械飛龍', img: 'dragon', W: 1024, H: 1024, s: 3.1 / 607, ox: 420, oy: 698, cx: 420, cy: 440, h: 3.0, sw: 2.0, far: [40, -6], fr: ['fu', 'fl', 'fh'], bk: ['hu', 'hm', 'hl', 'hf'], wg: ['wm', 'ws', 'wa', 'wf', 'w1', 'w2', 'w3', 'w4'], hl: 1, pt: { hd: ['hd', 90, 200], to: ['bd', 300, 440], hip: ['bd', 440, 470], hR: ['jw', 70, 258], hL: ['fh', 205, 650], fR: ['fh', 205, 672], fL: ['hf', 440, 690], cr: ['bd', 152, 470], wt: ['w2', 600, 214] } };
  /* 深海龍：身體 ＝ 一條會彎的長條（D.wv），頭、下巴、鰭 ＝ 一片一片；ox oy ＝ 胸口（整隻轉的中心）；沒有腳，不當橋上和擂台的對手 */
  W.BOT.levi = { n: '深海龍', img: 'levi', W: 2048, H: 1024, s: .0100, ox: 330, oy: 330, cx: 330, cy: 330, h: 3.0, sw: 0, far: [58, -26], fr: ['f1'], bk: ['f2'], wv: 1, pt: { hd: ['hd', 110, 180], ey: ['hd', 80, 181], ms: ['hd', 34, 214], jt: ['jw', 40, 262], cr: ['hd', 188, 96], ba: ['bd', 640, 270] } };
  W.BEASTS = ['wolf', 'rex', 'bull', 'dragon'];
  /* 一邊的翅膀：p 拍到哪裡（弧度）、k 拍多大力、o 張多開（－1 收起來～1 全開）、b 往下壓多少 */
  function wing(o, p, k, op, b) { var u = sin(p + .45 * sin(p)), v = sin(p - .75), e = (op + 1) / 2; o.wa = lerp(.42, -.16, e) + b * .8 + (u > 0 ? .50 : .34) * k * u; o.wf = lerp(.36, -.06, e) + b * .5 + .40 * k * v; o.wm = lerp(.16, 0, e) + .16 * k * v; o.ws = .16 * k * sin(p - 1.3); u = lerp(-.30, .17, e) + .13 * k * sin(p - 1.2); o.w1 = lerp(.34, -.12, e) - u * .9; o.w2 = lerp(.12, -.04, e) - u * .28; o.w3 = lerp(-.14, .04, e) + u * .34; o.w4 = lerp(-.34, .10, e) + u * .9; }
  function dragon(f, B, A, Z, D, t, q) {
    var r = q.run || 0, fl = mx(q.fly || 0, r), hk = q.hk || 0, at = q.at === undefined ? -1 : q.at, ro = q.roar || 0, ly = q.lay || 0, ai = q.air || 0, i0 = sin(t * 1.7), p = (q.ph === undefined ? t * lerp(.95, 1.5, r) : q.ph) * TAU, g = 1 - fl, e = 0, x = 0, y = 0, u, k = lerp(.10, 1, fl), op = lerp(-.25 + .22 * sin(t * 1.1), .55, fl), pw = fl > .02 ? p : t * 1.7, b = 0, n;
    y += -fl * (64 + 15 * sin(p - 1.0)) + 4 * i0 * g; A.bd = -.10 * fl * (1 - r) + .10 * r + .035 * sin(p - 1.2) * fl + .012 * i0 * g;
    /* 脖子像蛇一樣一節一節擺，嘴巴喘氣 */
    A.n1 = .05 * sin(t * 1.5) - A.bd * .6 - .05 * fl + .06 * sin(p - 1.6) * fl + hk * .20; A.n2 = .06 * sin(t * 1.5 - .7) + .05 * sin(p - 2.2) * fl + hk * .14; A.hd = .05 * sin(t * 1.5 - 1.5) - (A.n1 + A.n2) * .45 - .08 * r + hk * .06; A.jw = -.05 + .05 * sin(t * 2.3) - hk * .1;
    n = ['t1', 't2', 't3', 't4', 't5']; for (e = 0; e < 5; e++) A[n[e]] = (.035 + .022 * e) * sin(t * 1.9 - e * .8) + (.03 + .03 * e) * sin(p - 1.0 - e * .75) * fl + [-.16, -.10, .02, .06, .08][e] * fl * (1 - r * .5) + hk * .05;
    e = 0;
    A.fu = .04 * i0 + .34 * fl + .20 * r + .06 * sin(p - .6) * fl; A.fl = -.03 * i0 - .50 * fl - .25 * r + .08 * sin(p - 1.2) * fl; A.fh = .25 * fl + .12 * sin(p - 1.8) * fl; Z.fu = A.fu - .16 * g + .16 * fl; Z.fl = A.fl + .12 * g; Z.fh = A.fh;
    A.hu = -.02 * i0 + .42 * fl + .35 * r + .05 * sin(p - 1) * fl; A.hm = -.55 * fl - .30 * r; A.hl = .55 * fl + .2 * r + .08 * sin(p - 1.6) * fl; A.hf = .45 * fl; Z.hu = A.hu + .20 * g - .14 * fl; Z.hm = A.hm - .10 * g; Z.hl = A.hl - .08 * g; Z.hf = A.hf;
    if (hk) { x += hk * 40; A.bd += hk * .08; op = lerp(op, .9, hk); }
    /* 吼：脖子往後仰、嘴巴張到最大、翅膀四片光刃全部打開 */
    if (ro) { A.n1 += .02 * ro; A.n2 += .04 * ro; A.hd += .20 * ro; A.jw -= .46 * ro; A.bd += -.10 * ro * g + .010 * ro * sin(t * 46); op = lerp(op, 1.2, ro); k = lerp(k, .06, ro); b += .06 * ro; }
    /* 攻擊：翅膀往上舉、身體往後 ➜ 翅膀往下砍、頭往前咬 ➜ 收回來 */
    if (at >= 0) { e = at < .28 ? -io(at / .28) : at < .42 ? lerp(-1, 1, io((at - .28) / .14)) : 1 - sm(.42, .8, at); u = mx(0, e); x += at < .28 ? 50 * -e : -170 * u; y -= 26 * mx(0, -e); A.bd -= .10 * e; A.n1 -= (e < 0 ? .24 : .46) * e; A.n2 -= (e < 0 ? .20 : .24) * e; A.hd += (e < 0 ? .10 : .42) * e; A.jw -= .50 * (at < .28 ? io(at / .28) : at < .40 ? 1 : 0); A.fu += .9 * u - .3 * mx(0, -e); A.fl -= .3 * u; op = lerp(op, 1.2, Math.abs(e)); b += .62 * u - .16 * mx(0, -e); k = lerp(k, .05, Math.abs(e)); A.t1 -= .16 * e; A.t2 -= .12 * e; }
    if (ai) { A.fu = lerp(A.fu, .5 + .2 * sin(t * 9), ai); A.hu = lerp(A.hu, .1 + .2 * sin(t * 8), ai); A.n1 = lerp(A.n1, .3, ai); A.jw = -.3 * ai; op = lerp(op, .2, ai); b += .2 * ai * sin(t * 11); }
    wing(A, pw, k, op, b); wing(Z, pw - .28, k, op, b - .05);
    if (ly) { n = { fu: .75, fl: .55, fh: -.2, hu: .72, hm: -1.1, hl: 1.15, hf: -.75, n1: -.62, n2: -.42, hd: .62, jw: -.10, bd: -.02, wa: .62, wf: .50, w1: .5, w2: .2, w3: -.1, w4: -.3, t1: -.22, t2: -.14 }; for (e in n) { A[e] = lerp(A[e] || 0, n[e], ly); if (Z[e] !== undefined) Z[e] = lerp(Z[e], n[e] - .1, ly); } y = lerp(y, 142, ly); }
    D.bd = [x, y]; A.sh = A.fu * .30; if (!B.zs) { B.zs = {}; B.fr.concat(B.bk, B.wg).forEach(function (s) { B.zs[s] = 1; }); } for (e in A) if (Z[e] === undefined || !B.zs[e]) Z[e] = A[e];
  }

  /* 深海龍的身體：從胸口往兩邊一小段一小段接起來，每一段轉多少 th ➜ 像海浪一樣往後傳 */
  var LN = 46, LA = 120, LB = 1310, L0 = 372, LY = 345, LD = (LB - LA) / LN;
  function Wv() { this.n = 'bd'; this.nx = 44; this.th = []; this.cx = []; this.cy = []; }
  Wv.prototype.set = function (f) { var q = this, i, i0 = Math.round((L0 - LA) / LD), a; for (i = 0; i <= LN; i++) q.th[i] = f(LA + LD * i); q.cx[i0] = LA + LD * i0; q.cy[i0] = LY; for (i = i0 + 1; i <= LN; i++) { a = (q.th[i] + q.th[i - 1]) / 2; q.cx[i] = q.cx[i - 1] + cos(a) * LD; q.cy[i] = q.cy[i - 1] + sin(a) * LD; } for (i = i0 - 1; i >= 0; i--) { a = (q.th[i] + q.th[i + 1]) / 2; q.cx[i] = q.cx[i + 1] - cos(a) * LD; q.cy[i] = q.cy[i + 1] - sin(a) * LD; } };
  Wv.prototype.map = function (x, y) { var q = this, k = (x - LA) / LD, i = mx(0, mn(LN - 1, Math.floor(k))), u = k - i, a = lerp(q.th[i], q.th[i + 1], mx(0, mn(1, u))); return [lerp(q.cx[i], q.cx[i + 1], u) - sin(a) * (y - LY), lerp(q.cy[i], q.cy[i + 1], u) + cos(a) * (y - LY), a]; };
  Wv.prototype.at = function (x, y) { var w = this.map(x, y), c = cos(w[2]), s = sin(w[2]); return [c, s, -s, c, w[0] - c * x + s * y, w[1] - s * x - c * y]; };
  function levi(f, B, A, Z, D, t, q) {
    var r = q.run || 0, hk = q.hk || 0, at = q.at === undefined ? -1 : q.at, ro = q.roar || 0, ly = q.lay || 0, p = (q.ph === undefined ? t * lerp(.34, .62, r) : q.ph) * TAU, w = D.wv = D.wv || new Wv(), am = lerp(.62, 1.12, r) * (1 - .55 * ly), e = 0, op, x = 0, y = 13 * sin(p), u, bn = q.bend || 0, nk = 0;
    /* 咬：往後縮、嘴巴張到最大 ➜ 衝出去、咬下去 ➜ 慢慢收回來 */
    op = .10 + .07 * sin(t * 2.1); if (ro) op = lerp(op, 1.0, ro); if (at >= 0) { e = at < .34 ? -io(at / .34) : at < .48 ? lerp(-1, 1, io((at - .34) / .14)) : 1 - sm(.50, .80, at); op = at < .34 ? lerp(op, 1.12, io(at / .30)) : at < .44 ? 1.12 : at < .50 ? lerp(1.12, -.02, (at - .44) / .06) : lerp(-.02, op, sm(.62, .80, at)); u = mx(0, e); x += -210 * u + 95 * mx(0, -e); nk = .20 * mx(0, -e) - .16 * u; } op = lerp(op, .30, hk); op = lerp(op, .03, ly);
    w.set(function (x) { var u = (x - L0) / 900, k = u > 0 ? lerp(.06, .34, mn(1, u * 1.15)) : lerp(.06, .10, mn(1, -u * 4)); return am * k * sin(p - (x - L0) * TAU / 860) + bn * u * (u > 0 ? 1 : .6) + (u < 0 ? nk * mn(1, -u * 4.2) + .14 * ro * mn(1, -u * 4.2) - .22 * ly * mn(1, -u * 4) : .10 * mx(0, e) * u); });
    A.bd = .035 * sin(p + .7) + hk * .10 - .03 * mx(0, e); A.hd = -.05 * sin(p + .3) - nk * .8 + .05 * ro + .02 * ro * sin(t * 44) + hk * .16 + (q.hd || 0); A.jw = lerp(.52, -.16, op); x += hk * 60; y += ly * 30;
    A.f1 = .10 + .26 * sin(p - .9) * lerp(.6, 1, r) + .42 * mx(0, e) - .2 * ly; A.f2 = .05 + .26 * sin(p - 2.0) * lerp(.6, 1, r) + .2 * mx(0, e); Z.f1 = A.f1 + .22 * sin(p - 1.5) - .14; Z.f2 = A.f2 + .2 * sin(p - 2.7) - .12;
    D.bd = [x, y]; if (!B.zs) B.zs = { f1: 1, f2: 1 }; for (e in A) if (Z[e] === undefined || !B.zs[e]) Z[e] = A[e];
  }

  /* 一隻前腳：a ＝ 這隻腳走到哪裡（弧度）、k ＝ 跑多用力 */
  function fore(B, o, a, k, wk) {
    var f = B.fr, sw = mx(0, cos(a)), st = sin(a), am = lerp(.30, .74, k) * wk; o[f[0]] = (st * am + .06 * k) ; if (f.length === 3) { o[f[1]] = -(.95 * k + .5) * sw * wk + .16 * mx(0, -cos(a)) * wk; o[f[2]] = -.55 * sw * wk + .35 * mx(0, -st) * k * wk; } else { o[f[1]] = -(.75 * k + .4) * sw * wk; o[f[2]] = -(.55 * k + .3) * sw * wk; o[f[3]] = -.4 * sw * wk + .3 * mx(0, -st) * k * wk; }
  }
  function hind(B, o, a, k, wk) { var f = B.bk, sw = mx(0, cos(a)), st = sin(a), am = lerp(.28, .66, k) * wk; o[f[0]] = st * am + .05 * k; o[f[1]] = (-.62 * k - .25) * sw * wk + .30 * mx(0, -st) * k * wk; o[f[2]] = (.78 * k + .3) * sw * wk - .22 * mx(0, -st) * k * wk; o[f[3]] = -.25 * sw * wk + .55 * mx(0, -st) * k * wk; }
  W.beastPose = function (f, n, t, q) {
    var B = W.BOT[n], A = f.A = f.A || {}, Z = f.Z = f.Z || {}, D = f.D = f.D || {}, r = q.run || 0, w = q.w || 0, k = mx(r, w * .35), mv = mx(r, w) > .02 ? 1 : 0, p = (q.ph === undefined ? t * lerp(1.15, 2.35, r) : q.ph) * TAU, i0 = sin(t * 2.0), hk = q.hk || 0, at = q.at === undefined ? -1 : q.at, ro = q.roar || 0, ly = q.lay || 0, e, x = 0, y = 0, u;
    if (B.wv) return levi(f, B, A, Z, D, t, q); if (B.wg) return dragon(f, B, A, Z, D, t, q);
    var wk = mn(1, mx(r, w) * 3.2), iw = 1 - wk;
    if (mv) {
      if (n === 'rex') { hind(B, A, p, k, wk); hind(B, Z, p + PI, k, wk); A.bd = -.05 * r + .035 * sin(p * 2 + .4); y = -20 * k * Math.abs(sin(p + .5)); }
      else { /* 快跑：後腳兩隻一起蹬、前腳兩隻一起落地，中間飛起來一下 */ u = lerp(PI, .55, r); hind(B, A, p, k, wk); hind(B, Z, p + (r > .5 ? .45 : PI), k, wk); fore(B, A, p + u + PI * r, k, wk); fore(B, Z, p + u + PI * r + (r > .5 ? .5 : PI), k, wk); A.bd = (.085 * sin(p + 1.1)) * r + .015 * sin(p * 2) * w; y = -34 * r * mx(0, sin(p + 2.4)) - 6 * w * Math.abs(sin(p)); }
    } else { hind(B, A, 0, 0, 0); hind(B, Z, 0, 0, 0); if (B.fr) { fore(B, A, 0, 0, 0); fore(B, Z, 0, 0, 0); } A.bd = .010 * i0; y = 3 * i0; }
    if (n === 'rex') { Z.hu -= .20 * iw; Z.hm += .10 * iw; Z.hl += .10 * iw; } else { Z.hu += .17 * iw; Z.hm -= .07 * iw; Z.hl -= .10 * iw; Z.fu -= .13 * iw; Z.fl += .10 * iw; }
    /* 頭、脖子、嘴巴、尾巴 */
    A.nk = -A.bd * .7 + .03 * sin(t * 1.6) + (mv ? .06 * sin(p + 2.2) * k : 0) - hk * .32; A.hd = .035 * sin(t * 1.9 + .8) - A.nk * .4 + (mv ? .04 * sin(p + 3) * k : 0) + hk * -.10; A.jw = -.03 + .03 * sin(t * 2.4) + (r ? .05 * sin(p) : 0) + hk * .22; A.t1 = .07 * sin(t * 1.8) + (mv ? .14 * sin(p - .6) * k - .10 * r : 0) + hk * .12; A.t2 = .10 * sin(t * 1.8 - .7) + (mv ? .18 * sin(p - 1.4) * k : 0); A.t3 = .12 * sin(t * 1.8 - 1.4) + (mv ? .16 * sin(p - 2.1) * k : 0);
    if (n === 'bull') { A.t2 = .16 * sin(t * 2.6) + (mv ? .3 * sin(p - 1.4) * k : 0); A.nk += .16 * r; A.hd += .16 * r; delete A.jw; } if (B.ar) { A.au = .06 * i0 + (mv ? .2 * sin(p) : 0); A.al = .10 * sin(t * 2.2 + 1) + (mv ? .2 * sin(p + 1) : 0); Z.au = A.au + .25; Z.al = A.al - .1; }
    if (hk) { A.bd += hk * .10; x += hk * 34; }
    /* 吼：頭抬高、嘴巴張到最大、身體抖一下 */
    if (ro) { A.nk += -.20 * ro; A.hd += .10 * ro; if (n !== 'bull') A.jw -= .34 * ro; else { A.nk += .42 * ro * (.5 + .5 * sin(t * 9)); A.fu = (A.fu || 0) + .55 * ro * mx(0, sin(t * 9)); A.fl = (A.fl || 0) - 1.0 * ro * mx(0, sin(t * 9)); } A.bd += .012 * ro * sin(t * 46); }
    /* 攻擊：.0～.28 往後縮 ➜ .28～.42 衝出去 ➜ 慢慢收回來 */
    if (at >= 0) {
      e = at < .28 ? -io(at / .28) : at < .42 ? lerp(-1, 1, io((at - .28) / .14)) : 1 - sm(.42, .8, at); x += at < .28 ? 46 * -e : -150 * mx(0, e);
      if (n === 'wolf') { A.jw -= .55 * (at < .28 ? io(at / .28) : at < .40 ? 1 : 0); A.nk += .22 * e; A.hd += .12 * e; A.fu += 1.15 * mx(0, e) - .2 * mx(0, -e); A.fl -= .55 * mx(0, -e) + .2 * mx(0, e); A.ff += .4 * mx(0, e); Z.fu += .7 * mx(0, e); A.hu -= .32 * mx(0, e); A.hm += .28 * mx(0, e); A.bd += .10 * e; y -= 30 * mx(0, e); }
      else if (n === 'rex') { A.jw -= .50 * (at < .28 ? io(at / .28) : at < .40 ? 1 : 0); A.nk += .34 * e; A.hd += .10 * e; A.bd += .14 * e; A.t1 -= .28 * e; A.t2 -= .2 * e; A.au += .5 * mx(0, e); }
      else { A.nk += .30 * mx(0, -e) - .26 * mx(0, e); A.hd += .30 * mx(0, -e) - .30 * mx(0, e); A.bd += .05 * -e; A.hu -= .3 * mx(0, e); A.hm += .3 * mx(0, e); }
    }
    /* 被打到空中：腳垂著晃 */
    if (q.air) { u = q.air; if (B.fr) { A.fu = lerp(A.fu, .45 + .2 * sin(t * 9), u); A.fl = lerp(A.fl, -.8, u); Z.fu = lerp(Z.fu, .1 + .2 * sin(t * 9 + 1), u); Z.fl = lerp(Z.fl || 0, -.7, u); } A.hu = lerp(A.hu, -.35 + .2 * sin(t * 8), u); A.hm = lerp(A.hm, -.3, u); Z.hu = lerp(Z.hu, -.1 + .2 * sin(t * 8 + 1), u); Z.hm = lerp(Z.hm, -.2, u); A.nk = lerp(A.nk, -.35, u); A.jw = -.3 * u; }
    /* 倒下：腳收起來、身體趴在地上 */
    if (ly) { if (B.fr) { A.fu = lerp(A.fu, 1.15, ly); A.fl = lerp(A.fl, -1.9, ly); Z.fu = lerp(Z.fu, .95, ly); Z.fl = lerp(Z.fl || 0, -1.7, ly); } A.hu = lerp(A.hu, .95, ly); A.hm = lerp(A.hm, -.75, ly); A.hl = lerp(A.hl, 1.1, ly); Z.hu = lerp(Z.hu, .8, ly); Z.hm = lerp(Z.hm, -.7, ly); Z.hl = lerp(Z.hl || 0, 1.0, ly); A.nk = lerp(A.nk, .42, ly); A.hd = lerp(A.hd, .1, ly); y += (n === 'rex' ? 250 : 215) * ly; }
    D.bd = [x, y]; if (B.fr && B.fr[0]) A.sh = (A.fu || 0) * .22; if (!B.zs) { B.zs = {}; B.zo = {}; (B.fr || []).concat(B.bk, B.ar || []).forEach(function (s) { B.zs[s] = 1; }); } for (e in A) if (Z[e] === undefined || !B.zs[e]) Z[e] = A[e];
  };
  /* 畫：先畫遠的腳（暗），再畫整隻。o 跟 W.Puppet.draw 一樣（ox oy ＝ 切圖的哪一點放在 x y z）*/
  W.beastDraw = function (p, c, tx, o, B) {
    var A = o.A, ox = o.ox, oy = o.oy, r = o.r, g = o.g, b = o.b, h = o.h, f = o.f, a = o.a, k = o.dk === undefined ? .46 : o.dk, l = o.ol;
    if (l && !o.bx) { o.gr = o.og || 4; o.h = 5; o.f = 0; o.r = l[0]; o.g = l[1]; o.b = l[2]; o.a = l[3]; p.draw(c, tx, o); o.gr = 0; o.h = h; o.f = f; o.a = a; o.r = r; o.g = g; o.b = b; } if (!o.bx) { o.A = o.Z; o.on = B.zs; o.ox = ox + B.far[0]; o.oy = oy + B.far[1]; o.r = r * k; o.g = g * k; o.b = b * (k + .05); p.draw(c, tx, o); o.A = A; o.on = null; o.ox = ox; o.oy = oy; o.r = r; o.g = g; o.b = b; } p.draw(c, tx, o);
  };
})();

/* ===== 個人打怪獸（擂台 duel.js）的對手：W.FOE.wolf rex bull ===== */
(function () {
  'use strict';
  var W = window.W1; if (!window.E3 || !E3.U || !E3.U.V) return;
  var U = E3.U, V = U.V, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, PI = Math.PI;
  function dot() { var c = U.mk(64, 64), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 31); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c; }
  /* 一種動物一個大方塊清單（全部的零件一次畫完）*/
  W.beastC = function (e, k, o) { var K = e._bst = e._bst || {}, id = k + ((o && o.id) || ''); if (K[id]) return K[id]; var c = K[id] = new W.Crowd(e, o || { ro: 1, dt: 1 }), r = W.root + 'world1/rd/' + (o && o.hi || W.BOT[k].img); c.a = c.t(r + '.webp'); c.d = c.t(dot()); c.P = null; fetch(r + '.json').then(function (q) { return q.json(); }).then(function (j) { c.P = j; }, function () { E3.fail = (E3.fail || 0) + 1; }); return c; };
  if (!W.FOE) return;   /* World One 只要上面那些 */
  /* 脖子前面 ＝ 主角打得到的地方（ax）；身體往後面長出去 */
  var O = { wolf: { ol: [1, .42, .18, .55], sc: .80, ax: 235, to: ['bd', 290, 330], big: 1.12, fx: '#ff4a2c', hot: '#ffb45a', pf: [0, .02, 2.3, 23, .0] }, rex: { ol: [1, .30, .24, .55], sc: .74, ax: 250, to: ['bd', 380, 300], big: 1.25, fx: '#ff3a3a', hot: '#ff9a7a', pf: [0, .02, 2.3, 24, .0] }, bull: { ol: [.35, .78, 1, .55], sc: .84, ax: 215, to: ['bd', 290, 330], big: 1.18, fx: '#4ab8ff', hot: '#bfe8ff', pf: [0, .10, 2.3, 27, .06] }, dragon: { ol: [1, .34, .24, .55], sc: .80, ax: 120, to: ['bd', 230, 430], big: 1.3, fx: '#ff3a3a', hot: '#ffb27a', pf: [0, .02, 2.3, 24, .0] } };
  function BB(D, k) { var b = this, o = O[k]; b.du = D; b.k = k; b.B = W.BOT[k]; b.O = o; b.big = o.big; b.sc = o.sc; b.fx = o.fx; b.c = W.beastC(D.e, k); b.pf = o.pf; b.t = rnd(0, 9); b.S = b.B.s * b.sc; b.nosh = 1; b.bk = Math.max(0, ({ wolf: 1000, rex: 960, bull: 920, dragon: 900 }[k] - o.ax) * b.S - .55); b.q = {}; b.reset(); }
  BB.prototype = {
    ready: function () { var b = this; if (b.c.P && !b.p) b.p = new W.Puppet(b.c.P, b.k); return !!(b.p && b.c.ready()); },
    reset: function () { var b = this; b.ex = b.ko = b.lay = b.hk = b.run = b.ai = b.ph = b.it = b.ro = 0; b.rT = 0; b.bx = null; b.at0 = -1; b.xo = b.yo = b.fl = b.flT = 0; },
    act: function (n) { var b = this; if (/^(rh|rg|la|lf|lc)$/.test(n)) b.hk = 1; if (/^(bsk|crs|rhk|sdk|slm|bls|jab|hok|upc|chg)$/.test(n)) b.at0 = 0; if (n === 'gd') b.ko = 0; },
    up: function (dt, f) {
      var b = this, D = b.du, c = b.c, B = b.B, n = f.c.n, q = b.q, s = b.S, m = c.e.cam[0].matrixWorld.elements, air = f.air || /^(la|lf|lc)$/.test(n) ? 1 : 0, ly = f.lie || n === 'dn' ? 1 : n === 'gu' ? 1 - clamp(f.c.f / 22, 0, 1) : 0, rn = /^(walk|run|sprint|dash)$/.test(n) ? 1 : 0, l, sg, k, z;
      b.f = f; b.t += dt; b.hk = Math.max(0, b.hk - dt * 3); if (b.at0 >= 0) { b.at0 += dt; if (b.at0 > .8) b.at0 = -1; } b.rT = Math.max(0, b.rT - dt);
      /* 出場：從右邊衝進來 ➜ 大吼一聲（飛龍 ＝ 從天上飛下來落地）*/
      if (B.wg && D.mode === 'intro') { if (!b.it) { b.reset(); b.fl = 1; } b.it += dt; z = clamp(b.it / .74, 0, 1); b.xo = 5.2 * Math.pow(1 - z, 1.5); b.yo = 3.6 * Math.pow(1 - z, 1.8); b.flT = z < .86 ? 1 : 0; rn = z < .5 ? 1 : 0; if (b.it > .74 && b.it - dt <= .74) { b.rT = .85; D.dust(f.x - .5, 1.6); D.dust(f.x + .9, 1.6); D.dust(f.x + 1.6, 1.4); D.kick = Math.max(D.kick, .7); } }
      else if (D.mode === 'intro') { if (!b.it) b.reset(); b.it += dt; z = b.it; b.xo = 3.6 * Math.pow(1 - clamp(z / .66, 0, 1), 1.6); if (z < .56) rn = 1; if (z > .62 && z - dt <= .62) { b.rT = .85; D.dust(f.x - .4, 1.4); D.dust(f.x + .6, 1.4); } } else { b.it = 0; b.xo *= Math.pow(.001, dt); if (B.wg) b.yo += ((b.flT && D.mode !== 'ko' ? .75 : 0) - b.yo) * Math.min(1, dt * 7); }
      b.lay += (ly - b.lay) * Math.min(1, dt * 14); b.ai += (air - b.ai) * Math.min(1, dt * 10); b.run += (rn - b.run) * Math.min(1, dt * 14); b.fl += ((B.wg && (b.flT || rn) ? 1 : 0) - b.fl) * Math.min(1, dt * 9); b.ph += dt * (B.wg ? 1.7 : lerp(1.2, 2.6, b.run)); b.ro += ((b.rT > .12 ? 1 : 0) - b.ro) * Math.min(1, dt * 11);
      c.L.length = 0; l = Math.sqrt(m[0] * m[0] + m[2] * m[2]) || 1; c.R.set(m[0] / l, 0, m[2] / l); c.U.set(0, 1, 0); if (f.gone || !b.p) { c.end(); return; }
      if (D.mode === 'ko' && !b.ex) { b.ko += dt; if (b.ko > .20) b.boom(); } if (D.mode !== 'ko' && D.mode !== 'win') b.ko = 0;
      if (b.ex) { b.ex += dt; for (k in b.bx) { z = b.bx[k]; z[0] += z[4] * dt; z[1] += z[5] * dt; z[5] -= 1500 * dt; z[2] += z[6] * dt; z[3] = 1 - clamp((b.ex - .55) / .5, 0, 1); } if (b.ex > 1.1) { c.end(); return; } }
      q.run = b.run; q.w = 0; q.hk = b.hk; q.at = b.at0; q.air = b.ai * (1 - b.lay); q.lay = b.lay; q.roar = b.ro; q.ph = b.ph; q.fly = b.fl * (1 - b.lay); W.beastPose(b, b.k, b.t, q); sg = -f.yw * Math.cos(f.tw) || .02;
      b.o = { x: f.x + (B.cx - b.O.ax) * s * sg + b.xo, y: f.y + (B.oy - B.cy) * s + (b.yo || 0), z: f.z, s: s, ox: B.cx, oy: B.cy, rot: -f.s * f.pit * .8, sg: sg, A: b.A, Z: b.Z, D: b.D, bx: b.ex ? b.bx : null, a: 1, f: f.fl * .7, r: 1.28, g: 1.24, b: 1.26, h: 0, ol: b.O.ol, og: 5, TW: B.W, TH: B.H };
      if (!b.ex) c.add(-9, shd, b, f); c.add(0, body, b); c.end();
    },
    at: function (n) { var b = this, B = b.B, q = n === 'to' ? b.O.to : B.pt[n] || b.O.to, r; if (!b.p || !b.o) return V(b.f ? b.f.x : 0, 1, 0); if (n === 'hip') return V(b.f.x, b.f.y + (B.oy - B.cy) * b.S * .92, b.f.z); b.p.S = null; b.p.M = {}; b.p.mat(q[0], b.A, b.D); r = b.p.pt(q[0], q[1], q[2], b.c, b.o); return V(r[0], r[1], r[2]); },
    boom: function () { var b = this, D = b.du, x = b.o.x, y = b.o.y, e = D.e, s = D.A.s, i, bl = b.k === 'bull'; b.ex = .001; b.bx = {}; b.p.L.forEach(function (p) { var a = rnd(-.8, 1.2), v = rnd(320, 1050); b.bx[p.n] = [0, 0, 0, 1, -Math.cos(a) * v * s, Math.sin(a) * v + rnd(150, 560), rnd(-8, 8)]; }); W.spr(e, 'brs', 7, { x: x, y: y, z: .4, s: 5.4, d: .6, a: 1.2, g0: .3, g1: 1.15, out: .5 }); W.spr(e, 'brs', bl ? 12 : 1, { x: x, y: y, z: .5, s: 4.6, d: .5, a: 1, g0: .2, g1: 1.3, out: .5 }); e.sparks({ x: x, y: y, z: .4 }, 34, 8, b.O.hot, .17, { x: s * .6, y: .4 }); e.light({ x: x, y: y, z: 1.4 }, b.O.hot, 34, 10, .4); for (i = 0; i < 10; i++) D.dust(x + rnd(-1.4, 1.4), 1.3); D.kick = Math.max(D.kick, 1); },
    /* 點錯 ➜ 反擊：每一種動物都不一樣（打鬥的時間；最後一定叫 done）*/
    atk: function (D, done) {
      var b = this, A = D.A, B = D.B, e = D.e, s = B.s, k = b.k, c = b.fx, x, i;
      var fly = function (vy) { A.fly(-A.s * 1.9, vy, 17); A.wp = 2.2; A.onLand = function () { A.stopSpin(); A.fr = .002; A.lie = 1; A.play('dn', { f: 3, sp: 1.6, bt: .03, rm: 0 }); D.slamFx(A.x, .6, c); D.at(.22, function () { D.rise(A, done); }); }; };
      if (k === 'wolf') { /* 蹲低 ➜ 撲過來 ➜ 三道爪痕 */
        b.at0 = 0; D.at(.17, function () { x = A.x - s * .78; B.play('gd', { bt: .05, rm: 0 }); b.at0 = .17; B.fly((x - B.x) / .30, 3.3, 22); B.gon = 1; W.spr(e, 'comet', s > 0 ? 0 : 1, { x: B.x, y: 1.0, z: -.1, s: 2.6, sx: 1.7 * s, sy: .7, d: .3, a: .7, c: c, ca: .8, g0: .9, g1: 1, at: function (q) { q.x = B.x - s * 1.4; q.y = B.y + 1.0; } }); B.onLand = function () { B.vx = 0; B.fr = .0005; B.gon = 0; D.dust(B.x, 1.2); D.dust(B.x + .8, 1.2); };
          D.at(.24, function () { for (i = -1; i < 2; i++) W.fx(e, 'slash', { c: c, x: A.x + s * -.1, y: 1.22 + i * .26, z: .5, s: 2.1, sx: s, d: .34, r: s * -.55, a: 1.1, g0: .5, g1: 1.1, ro: 41 }); D.hit({ x: A.x, y: 1.2, z: .3 }, 2.2, { to: A, re: 'rg', kb: 3.4, rs: 1, c: c }); D.hurt(); D.at(.58, done); }); }); return;
      }
      if (k === 'rex') { /* 大吼（一圈一圈的聲波）➜ 往前一咬 */
        b.rT = .46; D.at(.10, function () { var p = b.at('hR'); for (i = 0; i < 3; i++) (function (i) { D.at(i * .09, function () { W.spr(e, 'brs', 12, { x: p.x + s * .5, y: p.y, z: .2, s: 2.0 + i * .5, d: .42, a: .75, c: c, ca: .8, g0: .15, g1: 1.3, out: .7 }); }); })(i); D.kick = Math.max(D.kick, .5); A.play('rh', { f: 3, sp: .8, bt: .06, rm: 0, nx: 'gd' }); A.vx = s * 1.2; });
        D.at(.44, function () { b.at0 = .10; x = A.x - s * 1.0; D.tw(B, 'x', x, .20, function (q) { return q * q; }); B.gon = 1; D.at(.24, function () { B.gon = 0; W.spr(e, 'brs', 13, { x: A.x, y: 1.25, z: .5, s: 2.7, d: .3, a: 1.2, c: c, ca: .4, g0: .4, g1: 1.15, out: .7 }); D.slamFx(B.x, .5, c); D.hit({ x: A.x, y: 1.3, z: .3 }, 2.6, { to: A, re: 'rg', kb: 3.6, rs: 1, c: c }); D.hurt(); D.at(.62, done); }); }); return;
      }
      if (k === 'dragon') { /* 拍翅膀飛起來 ➜ 從天上往下噴火 ➜ 主角被火焰推飛 */
        b.flT = 1; b.rT = .34; D.dust(B.x - .4, 1.3); D.dust(B.x + .7, 1.3); D.at(.30, function () { var p = b.at('hR'); W.spr(e, 'brs', 11, { x: p.x, y: p.y, z: .4, s: 1.5, d: .30, a: 1.1, c: '#ff7a3a', ca: .8, g0: .2, g1: 1, rv: 6, at: function (q) { var p = b.at('hR'); q.x = p.x + s * .15; q.y = p.y; } }); });
        D.at(.54, function () { var t = 0, n = 0, hit = 0, sec = .62; b.at0 = .16; D.beam.m.uniforms.c1.value.copy(U.lin('#ff4a1e')); D.beam.m.uniforms.c2.value.copy(U.lin('#fff0b8')); A.play('rh', { f: 3, sp: .7, bt: .06, rm: 0, nx: 'gd' });
          D.bm = function (dt) { t += dt; if (t < sec - .12) b.at0 = Math.min(b.at0, .40); var p = b.at('hR'), a = Math.min(1, t / .06) * Math.min(1, Math.max(0, sec - t) / .12), dx = A.x + s * .9 - p.x, dy = -p.y + .25, u = Math.min(1, t / .09), q = V(p.x + dx * u * 1.35, p.y + dy * u * 1.35, .12); p.z = .12; if (q.y < .06) q.y = .06; D.beam.set(p, q, .95 * (1 + .1 * Math.sin(t * 55)), a * 1.2); if (t >= sec) { D.beam.set(p, q, .1, 0); D.bm = null; return; }
            for (var i = 0; i < 4; i++) { u = rnd(0, 1); e.p(p.x + dx * u, p.y + dy * u + rnd(-.15, .15), .25, s * rnd(2, 6), rnd(-1, 1.5), 0, rnd(.25, .5), rnd(.12, .34), U.lin(u < .5 ? '#ffb24a' : '#ff5a2a').multiplyScalar(1.7), 4, -1.5, .5); } e.light({ x: A.x, y: .9, z: 1.2 }, '#ff7a3a', 16, 8, .1); if (t > .08 && t < .40 && t - n > .10) { /* 飛出去以後不可以再打，不然會停在半空中 */ n = t; D.hit({ x: A.x, y: 1.1 + rnd(-.2, .3), z: .3 }, 1.4, { to: A, re: 'rg', kb: 1.6, rs: 1.2, c: '#ff7a3a' }); if (!hit) { hit = 1; D.hurt(); } } };
          D.at(.44, function () { W.spr(e, 'brs', 7, { x: A.x, y: 1.0, z: .5, s: 3.4, d: .42, a: 1.15, g0: .3, g1: 1.15, out: .5 }); D.hit({ x: A.x, y: 1.1, z: .3 }, 2.2, { to: A, re: 'la', kb: 0, c: '#ff7a3a' }); fly(4.8); }); D.at(.62, function () { b.flT = 0; D.at(.30, function () { D.dust(B.x - .4, 1.2); D.dust(B.x + .7, 1.2); }); }); }); return;
      }
      /* 蠻牛：前腳刨地兩下（藍色電光）➜ 低頭衝過來 ➜ 主角被撞飛 */
      b.rT = .40; for (i = 0; i < 3; i++) (function (i) { D.at(.06 + i * .11, function () { var p = b.at('fR'); W.fx(e, 'bolt', { c: c, x: p.x + rnd(-.3, .3), y: .5, z: .3, s: 1.3, d: .14, r: rnd(0, 6), a: 1.1, g0: .8, g1: 1.05, ro: 41 }); D.dust(p.x, 1.3, -s * 2); D.dust(p.x, 1.1, -s * 2.6); }); })(i);
      D.at(.38, function () { x = A.x - s * .35; B.play('dash', { bt: .05, rm: 0 }); B.gon = 1; b.at0 = -1; b.run = 1; W.spr(e, 'comet', s > 0 ? 0 : 1, { x: B.x, y: 1.0, z: -.1, s: 3.0, sx: 1.7 * s, sy: .8, d: .34, a: .9, c: c, ca: .85, g0: .9, g1: 1, at: function (q) { q.x = B.x - s * 1.6; q.y = 1.05; } }); D.tw(B, 'x', x, .22, function (q) { return q * q; }); D.at(.18, function () { W.spr(e, 'brs', 11, { x: A.x, y: 1.2, z: .5, s: 2.4, d: .34, a: 1.1, c: c, ca: .3, g0: .3, g1: 1.2, rv: 5 }); D.hit({ x: A.x, y: 1.2, z: .3 }, 2.6, { to: A, re: 'la', kb: 0, c: c }); D.hurt(); fly(5.4); }); D.at(.30, function () { B.idle(.12); B.gon = 0; B.vx = 0; D.dust(B.x, 1.4, s * 2); D.dust(B.x, 1.4, s * 2.4); }); });
    },
    kill: function () { }
  };
  function shd(b, f) { var c = this, k = 1 / (1 + f.y * .35), w = (b.B.cx * 1.9) * b.S * .46 * k; c.quad(c.d, 0, 0, 1, 1, b.o.x, .012, f.z, w, 0, 0, 0, 0, -.42 * k, .02, .02, .05, .62 * k, 0, 0, 0); c.quad(c.d, 0, 0, 1, 1, b.o.x, .013, f.z, w * .72, 0, 0, 0, 0, -.24 * k, .02, .02, .05, .45 * k, 0, 0, 0); }
  function body(b) { W.beastDraw(b.p, this, this.a, b.o, b.B); }
  W.BB = BB;
  W.BEASTS.forEach(function (k) { W.FOE[k] = { n: W.BOT[k].n, c: O[k].fx, mk: function (D) { return new BB(D, k); } }; });
})();
