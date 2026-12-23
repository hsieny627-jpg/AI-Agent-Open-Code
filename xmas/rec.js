/* 由 xmas/_build.js 產生（review2/_rec.js）*/
/* review2/_rec.js — 🎤 錄音 ＋ 發音／語調 計分（2026-12-07 第八十次；只寫 ES5，iPad iOS 14 也 能 跑）
 * 老師：「聆聽 該句 正確 發音 之後 進行 錄音；發音 70%＋語調 30% ＝ 該句 總分（百分制）」。2026-12-08 第八十五次 老師 改：發音 80%＋語調 20%。2026-12-17 第一百二十二次 老師 選 乙：發音 90%＋語調 10%、語調 最低 60（前測／後測 傳 w20 ＝ 維持 80／20）。
 * ● 錄音 只 在 平板 上 分析，聲音 檔 不 存、不 上傳。
 * ● 發音：① 聲音 特徵 比對（MFCC＋DTW；跟 網站 的 正確 發音 比，平板 自己 算）
 *         ② 平板 有 語音 辨識（webkitSpeechRecognition：iPad Safari、Chrome）＝ 再 看 每 個 字 有沒有 被 聽 出來（辨識 由 Apple／Google 服務 做）
 *         有 ② ➜ 發音 ＝ 字 60％＋聲音 40％；沒有 ② ➜ 只 用 ①。
 * ● 語調：音高 曲線（半音、對齊 DTW 路徑）跟 正確 發音 的 相關 ＋ 句尾 方向（直述句 往 下）。
 * ● 校正（review2/_verify_rec.js）：網站 女聲 ＝ 標準；男聲 同 一句 ＝ 高分、男聲 別 句 ＝ 低分。數字 在 CAL。
 * 用法：REC.open(cb) ➜ REC.start(onLevel, onAuto) ➜ REC.stop() ➜ REC.score(錄音, 標準 網址, {words, skip}) */
var REC = (function () {
  var CAL = { LO: 0.5, HI: 0.9, M0: 50, MK: 500, K: 2 };   /* 沒有 對照 句：DTW 距離 ≦LO ＝ 100、≧HI ＝ 0；有 對照 句：40＋400 ×（對照 句 平均 距離 − 這 句 距離）÷ 對照 句 平均（_verify_rec.js 校正）*/
  var AC = null, ST = null, SRC = null, PROC = null, BUF = [], ON = false, LV = null, AUTO = null, T0 = 0, VO = 0, SIL = 0, MAXMS = 9000, SR = null, SRTXT = [], SRDONE = null, NOSR = false, REF = {};
  function ctx() { if (!AC) { var C = window.AudioContext || window.webkitAudioContext; AC = new C(); } if (AC.state === 'suspended' && AC.resume) AC.resume(); return AC; }
  function supported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext)); }
  function open(cb) {
    ctx(); if (ST) { cb(null); return; }
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (s) { ST = s; cb(null); }, function (e) { cb(e || 'no'); });
  }
  function close() { try { if (ST) ST.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} ST = null; }
  function start(onLevel, onAuto) {
    var a = ctx(); BUF = []; ON = true; LV = onLevel; AUTO = onAuto; T0 = Date.now(); VO = 0; SIL = 0; SRTXT = []; SRDONE = null;
    SRC = a.createMediaStreamSource(ST); PROC = (a.createScriptProcessor || a.createJavaScriptNode).call(a, 4096, 1, 1);
    PROC.onaudioprocess = function (e) {
      if (!ON) return; var x = e.inputBuffer.getChannelData(0), c = new Float32Array(x.length), s = 0, i; for (i = 0; i < x.length; i++) { c[i] = x[i]; s += x[i] * x[i]; } BUF.push(c);
      var r = Math.sqrt(s / x.length); if (LV) LV(Math.min(1, r * 12));
      var dt = x.length / a.sampleRate * 1000; if (r > 0.02) { VO += dt; SIL = 0; } else if (VO > 300) SIL += dt;
      if ((VO > 400 && SIL > 1300) || Date.now() - T0 > MAXMS) { if (AUTO) { var f = AUTO; AUTO = null; setTimeout(f, 0); } }
    };
    SRC.connect(PROC); PROC.connect(a.destination);
    srStart();
  }
  function srStart() {
    var C = window.SpeechRecognition || window.webkitSpeechRecognition; if (!C || NOSR) return;
    try {
      SR = new C(); SR.lang = 'en-US'; SR.interimResults = false; SR.maxAlternatives = 5; SR.continuous = false;
      SR.onresult = function (e) { for (var i = 0; i < e.results.length; i++) for (var j = 0; j < e.results[i].length; j++) SRTXT.push(String(e.results[i][j].transcript || '')); };
      SR.onerror = function (e) { var k = e && e.error; if (k === 'not-allowed' || k === 'service-not-allowed' || k === 'audio-capture' || k === 'network') NOSR = true; if (SRDONE) { var f = SRDONE; SRDONE = null; f(); } };
      SR.onend = function () { if (SRDONE) { var f = SRDONE; SRDONE = null; f(); } SR = null; };
      SR.start();
    } catch (e) { SR = null; }
  }
  /* 停 ➜ 等 辨識 結果（最多 1.6 秒）➜ cb({pcm, sr, txt:[…], srOk}) */
  function stop(cb) {
    ON = false; AUTO = null; try { SRC.disconnect(); PROC.disconnect(); } catch (e) {}
    var n = 0, i, k = 0; for (i = 0; i < BUF.length; i++) n += BUF[i].length; var pcm = new Float32Array(n); for (i = 0; i < BUF.length; i++) { pcm.set(BUF[i], k); k += BUF[i].length; }
    var out = { pcm: pcm, sr: ctx().sampleRate, txt: SRTXT, srOk: false }, done = false;
    function fin() { if (done) return; done = true; out.txt = SRTXT.slice(); out.srOk = out.txt.length > 0; cb(out); }
    if (SR) { SRDONE = fin; try { SR.stop(); } catch (e) { fin(); } setTimeout(fin, 1600); } else fin();
  }
  /* ── 聲音 特徵 ── */
  function resample(x, sr) { if (sr === 16000) return x; var r = sr / 16000, n = Math.floor(x.length / r), y = new Float32Array(n), i;
    for (i = 0; i < n; i++) { var p = i * r, a = Math.floor(p), f = p - a, s = 0, c = 0, w = Math.max(1, Math.floor(r)), j; for (j = 0; j < w && a + j < x.length; j++) { s += x[a + j]; c++; } y[i] = c ? s / c : 0; } return y; }
  var FFTN = 512, MEL = null, HAM = null;
  function melInit() {
    if (MEL) return; HAM = new Float32Array(400); var i; for (i = 0; i < 400; i++) HAM[i] = 0.54 - 0.46 * Math.cos(2 * Math.PI * i / 399);
    var nb = 26, lo = 80, hi = 7600, m = function (f) { return 2595 * Math.log(1 + f / 700) / Math.LN10; }, im = function (v) { return 700 * (Math.pow(10, v / 2595) - 1); }, pts = [], b;
    for (i = 0; i < nb + 2; i++) pts.push(Math.floor((FFTN + 1) * im(m(lo) + (m(hi) - m(lo)) * i / (nb + 1)) / 16000));
    MEL = []; for (b = 1; b <= nb; b++) { var w = new Float32Array(FFTN / 2 + 1); for (i = pts[b - 1]; i < pts[b]; i++) w[i] = (i - pts[b - 1]) / Math.max(1, pts[b] - pts[b - 1]); for (i = pts[b]; i <= pts[b + 1]; i++) w[i] = (pts[b + 1] - i) / Math.max(1, pts[b + 1] - pts[b]); MEL.push(w); }
  }
  function fft(re, im) { var n = re.length, i, j = 0, k, l, t; for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (l = 2; l <= n; l <<= 1) { var a = -2 * Math.PI / l, wr = Math.cos(a), wi = Math.sin(a); for (i = 0; i < n; i += l) { var cr = 1, ci = 0; for (k = 0; k < l / 2; k++) { var ur = re[i + k], ui = im[i + k], vr = re[i + k + l / 2] * cr - im[i + k + l / 2] * ci, vi = re[i + k + l / 2] * ci + im[i + k + l / 2] * cr;
      re[i + k] = ur + vr; im[i + k] = ui + vi; re[i + k + l / 2] = ur - vr; im[i + k + l / 2] = ui - vi; t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } } }
  function feat(x0, sr) {
    melInit(); var x = resample(x0, sr), H = 160, nf = Math.max(0, Math.floor((x.length - 640) / H)), E = [], i, j, mx = 0;
    for (i = 0; i < nf; i++) { var s = 0; for (j = 0; j < 400; j++) { var v = x[i * H + j]; s += v * v; } E.push(Math.sqrt(s / 400)); if (E[i] > mx) mx = E[i]; }
    if (!nf || mx < 0.004) return null;
    var thr = Math.max(mx * 0.06, 0.003), a = 0, b = nf - 1; while (a < nf && E[a] < thr) a++; while (b > a && E[b] < thr) b--; a = Math.max(0, a - 5); b = Math.min(nf - 1, b + 5);
    var M = [], F = [], re = new Float32Array(FFTN), im = new Float32Array(FFTN), pre = 0.97;
    for (i = a; i <= b; i++) {
      var o = i * H; for (j = 0; j < FFTN; j++) { re[j] = j < 400 ? (x[o + j] - pre * (o + j > 0 ? x[o + j - 1] : 0)) * HAM[j] : 0; im[j] = 0; } fft(re, im);
      var P = new Float32Array(FFTN / 2 + 1); for (j = 0; j <= FFTN / 2; j++) P[j] = (re[j] * re[j] + im[j] * im[j]) / FFTN;
      var L = [], q; for (q = 0; q < MEL.length; q++) { var w = MEL[q], z = 0; for (j = 0; j < w.length; j++) if (w[j]) z += w[j] * P[j]; L.push(Math.log(z + 1e-10)); }
      var c = new Float32Array(12); for (q = 1; q <= 12; q++) { var t = 0; for (j = 0; j < L.length; j++) t += L[j] * Math.cos(Math.PI * q * (j + 0.5) / L.length); c[q - 1] = t; } M.push(c);
      F.push(E[i] > thr * 1.5 ? pitch(x, o) : 0);
    }
    /* CMVN：每 一句 自己 減 平均、除 標準差（男生、女生、小朋友 的 聲音 才 比得 了）*/
    var n = M.length, mu = new Float32Array(12), sd = new Float32Array(12); for (i = 0; i < n; i++) for (j = 0; j < 12; j++) mu[j] += M[i][j] / n;
    for (i = 0; i < n; i++) for (j = 0; j < 12; j++) sd[j] += Math.pow(M[i][j] - mu[j], 2) / n; for (j = 0; j < 12; j++) sd[j] = Math.sqrt(sd[j]) || 1;
    for (i = 0; i < n; i++) for (j = 0; j < 12; j++) M[i][j] = (M[i][j] - mu[j]) / sd[j];
    M = post(M);
    var vd = 0; for (i = 0; i < F.length; i++) if (F[i]) vd++;
    return { M: M, F: F, n: n, dur: n / 100, vd: vd / 100, pk: mx };
  }
  /* 特徵 後處理：CFG.nc 個 倒頻譜＋（CFG.dl）變化量（delta：說話 的 人 不同，變化 比較 像）*/
  var CFG = { nc: 8, dl: 1, w: 1 };   /* 校正：8 個 倒頻譜＋變化量 ＝ 男聲／女聲 24 句 都 是「自己 那 一句 最 近」*/
  function post(M) { var n = M.length, out = [], i, j, K = 2;
    for (i = 0; i < n; i++) { var v = []; if (CFG.w) for (j = 0; j < CFG.nc; j++) v.push(M[i][j] * CFG.w);
      if (CFG.dl) for (j = 0; j < CFG.nc; j++) { var a = 0, b = 0, k; for (k = 1; k <= K; k++) { a += k * (M[Math.min(n - 1, i + k)][j] - M[Math.max(0, i - k)][j]); b += 2 * k * k; } v.push(a / b * CFG.dl); }
      out.push(v); } return out; }
  function pitch(x, o) { var N = 640, lo = 32, hi = 229, best = 0, bl = 0, e0 = 0, i, l; if (o + N + hi >= x.length) return 0;
    for (i = 0; i < N; i++) e0 += x[o + i] * x[o + i]; if (e0 <= 0) return 0;
    var R = []; for (l = lo; l <= hi; l++) { var s = 0, e1 = 0; for (i = 0; i < N; i++) { s += x[o + i] * x[o + i + l]; e1 += x[o + i + l] * x[o + i + l]; } var r = s / Math.sqrt(e0 * e1 + 1e-12); R.push(r); if (r > best) { best = r; bl = l; } }
    if (best < 0.5) return 0; var k = bl - lo, d = 0; if (k > 0 && k < R.length - 1) { var y0 = R[k - 1], y1 = R[k], y2 = R[k + 1], den = y0 - 2 * y1 + y2; if (den) d = 0.5 * (y0 - y2) / den; } return 16000 / (bl + d); }
  function dtw(A, B) {
    var n = A.length, m = B.length, D = new Float32Array((n + 1) * (m + 1)), i, j, W = m + 1; for (i = 0; i < D.length; i++) D[i] = 1e18; D[0] = 0;
    var dist = function (a, b) { var s = 0, L = a.length; for (var k = 0; k < L; k++) { var t = a[k] - b[k]; s += t * t; } return Math.sqrt(s / L); };
    var band = Math.max(Math.abs(n - m) + 10, Math.floor(Math.max(n, m) * 0.4));
    for (i = 1; i <= n; i++) { var c0 = Math.max(1, Math.floor(i * m / n) - band), c1 = Math.min(m, Math.floor(i * m / n) + band); for (j = c0; j <= c1; j++) { var d = dist(A[i - 1], B[j - 1]); D[i * W + j] = d + Math.min(D[(i - 1) * W + j], D[i * W + j - 1], D[(i - 1) * W + j - 1]); } }
    var P = [], L = 0; i = n; j = m; if (D[n * W + m] >= 1e17) return { d: 9, P: [] };
    while (i > 0 && j > 0) { P.push([i - 1, j - 1]); L++; var a = D[(i - 1) * W + j - 1], b = D[(i - 1) * W + j], c = D[i * W + j - 1]; if (a <= b && a <= c) { i--; j--; } else if (b <= c) i--; else j--; }
    return { d: D[n * W + m] / L, P: P.reverse() };
  }
  /* ── 標準 發音（網站 語音 mp3）── */
  function ref(url, cb) {
    if (REF[url]) { cb(REF[url]); return; }
    fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
      var a = ctx(), ok = function (buf) { var f = feat(buf.getChannelData(0), buf.sampleRate); REF[url] = f; cb(f); };
      var p = a.decodeAudioData(ab, ok, function () { cb(null); }); if (p && p.then) p.then(function () {}, function () {});
    }, function () { cb(null); });
  }
  /* ── 字 有沒有 被 聽 出來 ── */
  function toks(s) { return String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean); }
  function lev(a, b) { var m = [], i, j; for (i = 0; i <= a.length; i++) { m[i] = [i]; } for (j = 0; j <= b.length; j++) m[0][j] = j; for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; }
  var EXP = { "he's": ['he', 'is'], "she's": ['she', 'is'], "it's": ['it', 'is'], "i'm": ['i', 'am'] };
  function wordMatch(target, alts, skip) {
    var T = toks(target).filter(function (w) { return !skip || skip.indexOf(w) < 0; }); if (!T.length) return { s: 100, miss: [] };
    var best = { s: -1, miss: T };
    alts.forEach(function (al) { var H = toks(al), hs = {}; H.forEach(function (w) { hs[w] = 1; }); var got = 0, miss = [];
      T.forEach(function (w) { var ok = hs[w] || (EXP[w] && EXP[w].every(function (x) { return hs[x]; })) || (w.length > 3 && H.some(function (h) { return lev(w, h) <= 1; })); if (ok) got++; else miss.push(w); });
      var s = Math.round(got / T.length * 100); if (s > best.s) best = { s: s, miss: miss }; });
    return best.s < 0 ? { s: 0, miss: T } : best;
  }
  function slope(v) { var n = v.length; if (n < 3) return 0; var mx = (n - 1) / 2, my = 0, i; for (i = 0; i < n; i++) my += v[i] / n; var a = 0, b = 0; for (i = 0; i < n; i++) { a += (i - mx) * (v[i] - my); b += (i - mx) * (i - mx); } return a / b; }
  function corr(x, y) { var n = x.length, mx = 0, my = 0, i; for (i = 0; i < n; i++) { mx += x[i] / n; my += y[i] / n; } var a = 0, b = 0, c = 0; for (i = 0; i < n; i++) { a += (x[i] - mx) * (y[i] - my); b += Math.pow(x[i] - mx, 2); c += Math.pow(y[i] - my, 2); } return b && c ? a / Math.sqrt(b * c) : 0; }
  function semi(F) { var v = F.filter(function (f) { return f > 0; }).sort(function (a, b) { return a - b; }), md = v.length ? v[Math.floor(v.length / 2)] : 1; return F.map(function (f) { return f > 0 ? 12 * Math.log(f / md) / Math.LN2 : null; }); }
  /* 計分：rec ＝ stop() 的 結果；R ＝ ref() 的 特徵；o ＝ {text, skip:[自己 取 的 名字…]} */
  function score(rec, R, o) {
    o = o || {}; var S = feat(rec.pcm, rec.sr), out = { pron: 0, inton: 0, tot: 0, ac: 0, wm: null, miss: [], silent: false, end: 0 };
    if (!S || S.vd < 0.25) { out.silent = true; return out; }
    if (!R) { out.ac = 60; } else {
      var d = dtw(S.M, R.M), ac = 100 * (CAL.HI - d.d) / (CAL.HI - CAL.LO);
      /* 對照 句（同 一篇 的 別 句）：說 的 是 這 一句 ＝ 離 這 一句 比 離 別 句 近（說話 的 人 不同 也 一樣）*/
      var FO = (o.foils || []).filter(function (f) { return f && f !== R; });
      if (FO.length >= 2) { var dl = FO.map(function (f) { return dtw(S.M, f.M).d; }).sort(function (a, b) { return a - b; }), k3 = Math.min(CAL.K, dl.length), mu = 0, q; for (q = 0; q < k3; q++) mu += dl[q] / k3; out.m = (mu - d.d) / mu; ac = CAL.M0 + CAL.MK * out.m; }
      ac = Math.max(0, Math.min(100, ac));
      var rr = S.vd / Math.max(0.2, R.vd); if (rr < 0.45) ac *= rr / 0.45; if (rr > 2.6) ac *= 2.6 / rr; out.ac = Math.round(ac); out.d = d.d;
      /* 語調：DTW 對齊 以後 兩邊 都 有 音高 的 地方 */
      var sA = semi(S.F), sB = semi(R.F), xa = [], xb = []; d.P.forEach(function (p) { var a = sA[p[0]], b = sB[p[1]]; if (a != null && b != null) { xa.push(a); xb.push(b); } });
      if (xa.length >= 10) { var c = corr(xa, xb), k = Math.max(4, Math.floor(xa.length * 0.3)), ea = slope(xa.slice(-k)), eb = slope(xb.slice(-k));
        var dir = (eb < -0.02 ? (ea < -0.02 ? 1 : ea < 0.02 ? 0.5 : 0) : eb > 0.02 ? (ea > 0.02 ? 1 : ea > -0.02 ? 0.5 : 0) : 0.8);
        out.inton = Math.round(Math.max(0, Math.min(1, (c + 0.1) / 0.8)) * 60 + dir * 40); out.end = eb < -0.02 ? -1 : eb > 0.02 ? 1 : 0; out.endOk = dir >= 0.8; out.c = c; }
      else out.inton = 40;
      /* 給 學生 看 的 分析（秒懂 圖表）：① 高低 起伏 曲線（照 正確 發音 的 時間 分 40 格）② 每 個 字 清不清楚 ③ 速度 ④ 音量 */
      var NB = 40, cr = [], cs = [], cnt = []; for (var q = 0; q < NB; q++) { cr.push(0); cs.push(0); cnt.push(0); }
      d.P.forEach(function (p) { var a = sA[p[0]], b = sB[p[1]], k = Math.min(NB - 1, Math.floor(p[1] / R.n * NB)); if (a != null && b != null) { cr[k] += b; cs[k] += a; cnt[k]++; } });
      out.cv = { r: cr.map(function (v, k) { return cnt[k] ? +(v / cnt[k]).toFixed(2) : null; }), s: cs.map(function (v, k) { return cnt[k] ? +(cs[k] / cnt[k]).toFixed(2) : null; }) };
      var W = toks(o.text || ''), tl = 0; W.forEach(function (w) { tl += w.length + 1; }); var ws = W.map(function () { return [0, 0]; }), dd = function (a, b) { var t = 0; for (var z = 0; z < a.length; z++) t += (a[z] - b[z]) * (a[z] - b[z]); return Math.sqrt(t / a.length); };
      d.P.forEach(function (p) { var pos = p[1] / R.n * tl, acc = 0, k = 0; while (k < W.length - 1 && acc + W[k].length + 1 <= pos) { acc += W[k].length + 1; k++; } ws[k][0] += dd(S.M[p[0]], R.M[p[1]]); ws[k][1]++; });
      var wc = ws.map(function (x) { return x[1] ? x[0] / x[1] : 0; }), wm0 = wc.reduce(function (a, b) { return a + b; }, 0) / Math.max(1, wc.length);
      out.words = W.map(function (w, k) { return { w: w, c: wc[k], weak: wc[k] > wm0 * 1.18 && (!o.skip || o.skip.indexOf(w) < 0) }; });
      out.rate = S.vd / Math.max(0.2, R.vd);
    }
    if (rec.srOk) { var w = wordMatch(o.text || '', rec.txt, o.skip); out.wm = w.s; out.miss = w.miss; out.pron = Math.round(0.6 * w.s + 0.4 * out.ac); } else out.pron = out.ac;
    /* 字 沒 說 對，語調 也 不 算 數 */
    if (out.pron < 50) out.inton = Math.round(out.inton * out.pron / 50);
    out.vol = S.pk || 0;
    /* 老師（第八十次）：分數 一定 要 正向、不 偏低；只有 完全 錯（唸 別 句、亂 說）才 低。
       有 唸 這 一句（字 被 聽到 ≧ 50％，或 聲音 比對 ≧ 35）＝ 70～100；20～35 ＝ 55～70；更 低 ＝ 唸 了 別 的 句子。原始 分數 留在 raw。 */
    out.raw = { pron: out.pron, inton: out.inton };
    var lift = function (v) { return v >= 35 ? 70 + 30 * (v - 35) / 65 : v >= 20 ? 55 + 15 * (v - 20) / 15 : v * 2.75; };
    out.onTask = out.wm != null ? out.wm >= 50 : out.ac >= 35;
    out.pron = Math.round(out.wm != null ? (out.onTask ? 70 + 30 * (0.6 * out.wm + 0.4 * out.ac) / 100 : Math.min(69, lift(out.pron))) : lift(out.pron));
    out.inton = Math.round(out.onTask ? 70 + 0.3 * out.inton : out.inton * 0.6);
    /* 2026-12-17 第一百二十二次（老師 選 乙）：語調 20% ➜ 10%，而且 有 出聲 ＝ 語調 最低 60（o.w20 ＝ 前測／後測：同 一輪 要 用 同 一把 尺，維持 80／20、不 加 底）*/
    if (o.w20) { out.tot = Math.round(0.8 * out.pron + 0.2 * out.inton); return out; }
    out.inton = Math.max(60, out.inton);
    out.tot = Math.round(0.9 * out.pron + 0.1 * out.inton); return out;
  }
  /* 聽 自己：PCM ➜ WAV 網址 */
  function wav(rec) { var x = rec.pcm, sr = rec.sr, n = x.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), i, w = function (o, s) { for (var k = 0; k < s.length; k++) v.setUint8(o + k, s.charCodeAt(k)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
    for (i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); }
  function srGo() { SRTXT = []; SRDONE = null; srStart(); }
  function srEnd(cb) { var d = false; function f() { if (d) return; d = true; cb(SRTXT.slice()); } if (SR) { SRDONE = f; try { SR.stop(); } catch (e) { f(); } setTimeout(f, 1600); } else f(); }
  return { srGo: srGo, srEnd: srEnd, supported: supported, open: open, close: close, start: start, stop: stop, ref: ref, score: score, feat: feat, dtw: dtw, CFG: CFG, CAL: CAL, clear: function () { REF = {}; }, wordMatch: wordMatch, wav: wav, CAL: CAL, srOn: function () { return !!(window.SpeechRecognition || window.webkitSpeechRecognition) && !NOSR; } };
})();
