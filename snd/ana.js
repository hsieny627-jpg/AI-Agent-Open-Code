/* snd/ana.js — 🎤 一個字母的聲音：全部在平板裡算，聲音不傳給別人判斷。只寫 ES5（iPad iOS 14）。
 *   AN.to16(聲音, 取樣率) ➜ 16 kHz；AN.env(聲音) ➜ 畫圖用的大小聲；AN.run(聲音, 字母, 老師的聲音) ➜ 切掉安靜、是不是這個聲音、後面有沒有多 ㄜ
 *   AN.tip(字母, 結果) ➜ 給學生的一句話（沒把握就不說）。
 * 「像哪一個字母」用 snd/model.js 的小模型（真人錄音訓練，見 snd/CLAUDE.md）；沒有模型也能用（只切頭尾、不判斷）。
 * 🔒 電腦的判斷只當提醒，不當成績；老師聽過的才算。不寫嘴型句子（舌頭、嘴唇、喉嚨、吹氣）。 */
var AN = (function () {
  'use strict';
  var SR = 16000, WIN = 400, HOP = 160, NF = 512, NM = 40, A = {};
  /* ── 換成 16 kHz（先濾掉太高的聲音，s、f 才不會變成雜音）── */
  A.to16 = function (x, sr) { if (sr === SR) return x instanceof Float32Array ? x : new Float32Array(x); var r = sr / SR, k = Math.max(1, r), K = Math.ceil(k * 8), n = Math.floor(x.length / r), o = new Float32Array(n), i, j; for (i = 0; i < n; i++) { var c = i * r, a = Math.ceil(c - K), b = Math.floor(c + K), s = 0, w = 0; if (a < 0) a = 0; if (b > x.length - 1) b = x.length - 1; for (j = a; j <= b; j++) { var d = (j - c) / k, h = .5 + .5 * Math.cos(Math.PI * d / 8), q = Math.abs(d) < 1e-6 ? 1 : Math.sin(Math.PI * d * .94) / (Math.PI * d * .94); q *= h; s += x[j] * q; w += q; } o[i] = w ? s / w : 0; } return o; };
  /* ── 一格 10 毫秒：40 條高低音的能量（跟訓練時算的一模一樣）── */
  var COS = [], SIN = [], REV = [], HAN = [], FB = null;
  (function () { var i, j, b; for (i = 0; i < NF; i++) { COS[i] = Math.cos(2 * Math.PI * i / NF); SIN[i] = Math.sin(2 * Math.PI * i / NF); j = 0; for (b = 0; b < 9; b++) if (i >> b & 1) j |= 1 << (8 - b); REV[i] = j; } for (i = 0; i < WIN; i++) HAN[i] = .5 - .5 * Math.cos(2 * Math.PI * i / WIN); })();
  function bank() { if (FB) return FB; var m = function (f) { return 2595 * Math.log(1 + f / 700) / Math.LN10; }, im = function (z) { return 700 * (Math.pow(10, z / 2595) - 1); }, lo = m(80), hi = m(7600), c = [], i, k; for (i = 0; i < NM + 2; i++) c.push(im(lo + (hi - lo) * i / (NM + 1)) / SR * NF); FB = [];
    for (i = 0; i < NM; i++) { var f = [], s = 0; for (k = 0; k <= NF / 2; k++) { var w = 0; if (c[i] < k && k <= c[i + 1]) w = (k - c[i]) / (c[i + 1] - c[i]); else if (c[i + 1] < k && k < c[i + 2]) w = (c[i + 2] - k) / (c[i + 2] - c[i + 1]); if (w > 0) { f.push([k, w]); s += w; } } if (!f.length) { f.push([Math.round(c[i + 1]), 1]); s = 1; } f.forEach(function (q) { q[1] /= s; }); FB.push(f); } return FB; }
  function pow(x, at) { var re = new Float64Array(NF), im = new Float64Array(NF), i, s, h, k, t, a, b; for (i = 0; i < WIN; i++) re[REV[i]] = (x[at + i] || 0) * HAN[i]; for (s = 2; s <= NF; s *= 2) { h = s / 2; t = NF / s; for (i = 0; i < NF; i += s) for (k = 0; k < h; k++) { var c = COS[k * t], d = SIN[k * t], p = i + k, q = p + h; a = c * re[q] + d * im[q]; b = c * im[q] - d * re[q]; re[q] = re[p] - a; im[q] = im[p] - b; re[p] += a; im[p] += b; } } var o = new Float64Array(NF / 2 + 1); for (i = 0; i <= NF / 2; i++) o[i] = re[i] * re[i] + im[i] * im[i]; return o; }
  function mel(x) { var n = 1 + Math.floor((x.length - WIN) / HOP), F = bank(), o = [], i; for (i = 0; i < n; i++) { var p = pow(x, i * HOP); o.push(F.map(function (f) { var s = 0, j; for (j = 0; j < f.length; j++) s += p[f[j][0]] * f[j][1]; return s; })); } return o; }
  A.mel = mel;
  /* ── 大小聲（畫圖、切頭尾）── */
  function rms(x) { var n = Math.max(1, Math.floor(x.length / HOP)), o = [], i, j, py = 0, px = 0, h = new Float32Array(x.length); for (i = 0; i < x.length; i++) { py = .985 * (py + x[i] - px); px = x[i]; h[i] = py; } for (i = 0; i < n; i++) { var s = 0; for (j = i * HOP; j < (i + 1) * HOP && j < h.length; j++) s += h[j] * h[j]; o.push(Math.sqrt(s / HOP)); } return o; }
  function cut(E, nf) { var n = E.length, pk = 0, pi = 0, i, g = 0; for (i = 0; i < n; i++) if (E[i] > pk) { pk = E[i]; pi = i; } var th = Math.max(pk * .06, nf * 2.4, 1e-4), a = pi, b = pi; for (i = pi; i >= 0; i--) { if (E[i] > th) { a = i; g = 0; } else if (++g > 9) break; } g = 0; for (i = pi; i < n; i++) { if (E[i] > th) { b = i; g = 0; } else if (++g > 16) break; } return { a: a, b: b, pk: pk, th: th }; }
  function shape(E, c) { return E.slice(c.a, c.b + 1).map(function (v) { return Math.min(1, Math.sqrt(v / c.pk)); }); }
  A.env = function (x) { var E = rms(x), c = cut(E, 0); return { e: shape(E, c), dur: (c.b - c.a + 1) * HOP / SR }; };

  /* ── 小模型：每一格是 40 種音的哪一種 ── */
  var M = null, PH = 'SIL AA AE AH AO AW AY B CH D DH EH ER EY F G HH IH IY JH K L M N NG OW OY P R S SH T TH UH UW V W Y Z ZH'.split(' '), PI = {}; PH.forEach(function (p, i) { PI[p] = i; });
  function net() { if (M || typeof window === 'undefined' && !A._m) return M; var S = A._m || window.SNDM; if (!S) return null; var b = typeof atob === 'function' ? atob(S.d) : Buffer.from(S.d, 'base64').toString('binary'), p = 0; M = { L: S.L.map(function (l) { var n = l.o * l.i * l.k, w = new Float32Array(n), i; for (i = 0; i < l.o; i++) for (var j = 0; j < l.i * l.k; j++) { var v = b.charCodeAt(p++); w[i * l.i * l.k + j] = (v > 127 ? v - 256 : v) * l.s[i]; } return { o: l.o, i: l.i, k: l.k, d: l.d, r: l.r, w: w, b: l.b }; }), pr: S.pr, cal: S.cal || null }; return M; }
  /* X[t][c] ➜ 捲積 ➜ Y[t][c]（前後補 0）*/
  function conv(X, l) { var T = X.length, Y = new Array(T), h = (l.k - 1) / 2, t, o, j, c; for (t = 0; t < T; t++) { var y = new Float32Array(l.o); for (o = 0; o < l.o; o++) { var s = l.b[o], q = o * l.i * l.k; for (j = 0; j < l.k; j++) { var u = X[t + (j - h) * l.d]; if (u) for (c = 0; c < l.i; c++) s += u[c] * l.w[q + c * l.k + j]; } y[o] = s; } Y[t] = y; } return Y; }
  function relu(X) { X.forEach(function (x) { for (var i = 0; i < x.length; i++) if (x[i] < 0) x[i] = 0; }); return X; }
  function add(X, Y) { return X.map(function (x, t) { var y = Y[t], o = new Float32Array(x.length), i; for (i = 0; i < x.length; i++) o[i] = x[i] + y[i]; return o; }); }
  /* 每一格的 log 機率（扣掉平常出現的機會，罕見的音才不會被壓下去）*/
  A.post = function (P) { var m = net(); if (!m) return null; var e = P.map(function (f) { var s = 0, i; for (i = 0; i < NM; i++) s += f[i]; return s / NM; }), r = e.slice().sort(function (a, b) { return a - b; })[e.length > 1 ? Math.floor(e.length * .95) : 0] || 1e-9, X = P.map(function (f) { var o = new Float32Array(NM), i; for (i = 0; i < NM; i++) o[i] = Math.log(f[i] / r + 1e-6) / 2.5 + 2; return o; }); return A.netX(X, m.pr); };
  A.netX = function (X, pr) { var L = net().L, k, Y; for (k = 0; k < L.length; k++) { Y = conv(X, L[k]); if (k < L.length - 1) { Y = relu(Y); if (L[k].r) Y = add(X, Y); } X = Y; }   /* r ＝ 加回上一層 */
    return X.map(function (x) { var mx = -1e9, s = 0, i, o = new Float32Array(x.length); for (i = 0; i < x.length; i++) if (x[i] > mx) mx = x[i]; for (i = 0; i < x.length; i++) s += Math.exp(x[i] - mx); s = mx + Math.log(s); for (i = 0; i < x.length; i++) o[i] = x[i] - s - (pr ? pr[i] : 0); return o; }); };
  A.PH = PH;

  /* ── 26 個字母：聲音、字母的名字。一格可以有好幾種寫法（老師的標準也接受）── */
  var SND = { a: ['AE'], b: ['B'], c: ['K'], d: ['D'], e: ['EH'], f: ['F'], g: ['G'], h: ['HH'], i: ['IH'], j: ['JH'], k: ['K'], l: ['L'], m: ['M'], n: ['N'], o: ['AA/AO'], p: ['P'], q: ['K', 'W/UW/UH'], r: ['R/ER'], s: ['S'], t: ['T'], u: ['AH'], v: ['V'], w: ['W/UW'], x: ['K', 'S'], y: ['Y/IY'], z: ['Z'] };
  var NAM = { a: ['EY'], b: ['B', 'IY'], c: ['S', 'IY'], d: ['D', 'IY'], e: ['IY'], f: ['EH', 'F'], g: ['JH', 'IY'], h: ['EY', 'CH'], i: ['AY'], j: ['JH', 'EY'], k: ['K', 'EY'], l: ['EH', 'L'], m: ['EH', 'M'], n: ['EH', 'N'], o: ['OW'], p: ['P', 'IY'], q: ['K', 'Y', 'UW'], r: ['AA', 'R/ER'], s: ['EH', 'S'], t: ['T', 'IY'], u: ['Y', 'UW'], v: ['V', 'IY'], w: ['D', 'AH', 'B', 'L', 'UW'], x: ['EH', 'K', 'S'], y: ['W', 'AY'], z: ['Z', 'IY'] };
  var VOW = 'aeiou', SCH = 'AH/ER/UH/AA/AO/OW';
  A.SND = SND; A.NAM = NAM;
  /* 照順序對齊：安靜 ➜ 音 1 ➜ 音 2… ➜ 安靜；回 平均一格幾分＋每個音從哪一格到哪一格（mn ＝ 每個音至少幾格）*/
  function align(P, seq, mn) { var T = P.length, S = [['SIL']].concat(seq.map(function (s) { return s.split('/'); }), [['SIL']]), n = S.length, I = S.map(function (s) { return s.map(function (p) { return PI[p]; }); }), D = [], B = [], t, s; for (t = 0; t < T; t++) { D[t] = new Float64Array(n).fill(-1e9); B[t] = new Int8Array(n); for (s = 0; s < n; s++) { var e = -1e9; I[s].forEach(function (i) { if (P[t][i] > e) e = P[t][i]; }); if (e < -7) e = -7; if (!t) { if (s <= 1) D[t][s] = e; continue; } var a = D[t - 1][s], b = s ? D[t - 1][s - 1] : -1e9; B[t][s] = b > a ? 1 : 0; D[t][s] = Math.max(a, b) + e; } }
    s = D[T - 1][n - 1] > D[T - 1][n - 2] ? n - 1 : n - 2; var sc = D[T - 1][s], R = S.map(function () { return [T, -1]; }); for (t = T - 1; t >= 0; t--) { R[s][0] = Math.min(R[s][0], t); R[s][1] = Math.max(R[s][1], t); if (B[t][s]) s--; } for (s = 1; s < n - 1; s++) if (R[s][1] - R[s][0] + 1 < (mn || 1)) sc -= 6; return { s: sc / T, R: R.slice(1, -1) }; }
  A.align = align;

  A.run = function (x, L, sx) { var E = rms(x), so = E.slice().sort(function (a, b) { return a - b; }), nf = so[Math.floor(so.length * .15)] || 0, c = cut(E, nf), n = c.b - c.a + 1, R = { ok: c.pk > Math.max(.0016, nf * 2.6) && n >= 2 ? 1 : 0, t0: c.a * HOP / SR, dur: n * HOP / SR, e: [], lv: 0, extra: null }; if (!R.ok) return R; R.e = shape(E, c);
    if (!net()) return R; var a = Math.max(0, c.a - 40), b = Math.min(E.length, Math.max(c.b + 40, a + 158)), y = new Float32Array(Math.max((b - a) * HOP, 160 * HOP) + WIN); y.set(x.subarray(a * HOP, Math.min(x.length, a * HOP + y.length))); var P = mel(y), Q = A.post(P), f0 = Math.max(0, c.a - a - 3), f1 = Math.min(Q.length, c.b - a + 4), W = Q.slice(f0, f1); R.W = W.length; var H = A.hyp(W); if (A.DBG) R.H = H; return A.judge(H, L, R, f0 - (c.a - a)); };
  /* 跟每一個字母比（c、k 同一個聲音，算一個）：s ＝ 那個聲音、x ＝ 後面多 ㄜ、n ＝ 字母的名字；每格平均幾分 */
  var LET = 'abcdefghijlmnopqrstuvwxyz'.split('');
  A.hyp = function (W) { var H = {}; LET.concat('k').forEach(function (l) { var h = H[l] = { n: align(W, NAM[l], 3).s }, p; if (l === 'k') return; h.s = align(W, SND[l]).s; h.x = -99; if (VOW.indexOf(l) < 0 && 'ywr'.indexOf(l) < 0) { p = align(W, SND[l].concat(SCH), 3); h.x = p.s; h.X = p.R; } }); return H; };
  /* 判斷：先把分數換成「25 個聲音各佔幾成」（每個字母的偏移用小朋友的真錄音校正，見 snd/CLAUDE.md），題目那一個佔幾成 ＝ R.p
     R.lv 3 像｜2 沒把握｜1 可能說錯；R.w 'name' 說成字母的名字、'other' 很有把握是別的聲音（R.g）；R.extra 多出來的 ㄜ 從幾秒到幾秒。每個字母自己的門檻（cal.lo hi nm fa xs xd）＝ 老師和網站的標準聲音一定不會被說錯 */
  A.judge = function (H, L, R, off) { var C = A.CFG, cal = net().cal || { T: 1, b: {} }, my = function (k, f) { var v = (cal[k] || {})[L]; return v === undefined ? C[f] : v; }, l = L === 'k' ? 'c' : L, U = {}, mx = -1e9, s = 0, gp = 0, g = '', h = H[l]; LET.forEach(function (q) { U[q] = cal.T * Math.max(H[q].s, H[q].x) + (cal.b[q] || 0); if (U[q] > mx) mx = U[q]; }); LET.forEach(function (q) { s += Math.exp(U[q] - mx); }); LET.forEach(function (q) { U[q] = Math.exp(U[q] - mx) / s; if (q !== l && U[q] > gp) { gp = U[q]; g = q; } });
    R.p = U[l]; R.gp = gp; R.g0 = g; R.r = R.p / my('lo', 'lo'); R.lv = R.p > my('hi', 'hi') ? 3 : R.p > my('lo', 'lo') ? 2 : 1; if (H[L].n - Math.max(h.s, h.x) > my('nm', 'nm')) { R.lv = 1; R.w = 'name'; return R; } if (R.lv === 1) { R.g = g; if (R.p < my('fa', 'far') && gp > C.gp) R.w = 'other'; }
    if (h.X && !R.w) { var q = h.X[h.X.length - 1], d = (q[1] - q[0] + 1) * HOP / SR; if (h.x - h.s > my('xs', 'ex') && d >= my('xd', 'exd')) { R.extra = [Math.max(0, (q[0] + (off || 0)) * HOP / SR), Math.min(R.dur, Math.max(0, (q[1] + 1 + (off || 0)) * HOP / SR))]; if (R.lv === 3) R.lv = 2; } } return R; };
  A.CFG = { hi: .45, lo: .05, far: .02, gp: .7, nm: .5, ex: .4, exd: .1, star: .45 };

  /* 給學生的一句話：有把握才說。[顏色, 內容] */
  function big(l) { return '<span class="en">' + l.toUpperCase() + l + '</span>'; }
  A.tip = function (L, R) { if (R.w === 'name') return ['w', '<i>這是字母的名字，</i><i>再聽一次老師的聲音</i>']; if (R.extra) return ['w', '<i>後面多了「ㄜ」，</i><i>說短一點</i>']; if (R.w === 'other' && R.g) return ['w', '<i>聽起來像 ' + big(R.g) + '，</i><i>這一題要 ' + big(L) + '</i>']; if (R.lv === 3 && R.p > A.CFG.star) return ['g', '<i>🌟 很像老師！</i>']; return null; };   /* 🌟 要很有把握才給（給錯比沒給更糟）*/
  return A;
})();
if (typeof module !== 'undefined' && module.exports) module.exports = AN;
