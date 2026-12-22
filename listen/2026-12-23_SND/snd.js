/* listen/2026-12-23_SND/snd.js — 🎤 一個字母的聲音：錄音分析（老師第一百四十二次 第 3-(6) 點；預覽頁用）。只寫 ES5（iPad iOS 14 也能跑）。
   SND.ana(樣本, 取樣率) ➜ 切掉安靜、算 4 件事用的數字；SND.judge(字母, 分析, 老師分析) ➜ {lv 3 很標準／2 很接近／1 再試一次／0 沒聽到, it:[4 件事], why, extra:[多出來那一段 秒,秒]}
   4 件事：① 像不像 ② 喉嚨有沒有震動 ③ 後面有沒有多一個 ㄜ ④ 長短。全部在平板裡算，聲音不傳出去。門檻用 _calib.js 量過（結果寫在預覽頁第 4 頁）。 */
var SND = (function () {
  var SR = 16000, N = 512, HOP = 160;
  function resamp(x, sr) { if (sr === SR) return x; var r = sr / SR, n = Math.floor(x.length / r), o = new Float32Array(n), i, a, b, j, s;
    for (i = 0; i < n; i++) { a = i * r; if (r > 1) { b = Math.min(x.length, a + r); s = 0; var c = 0; for (j = Math.floor(a); j < b; j++) { s += x[j]; c++; } o[i] = s / (c || 1); } else { j = Math.floor(a); o[i] = x[j] + (x[Math.min(x.length - 1, j + 1)] - x[j]) * (a - j); } } return o; }
  var COS = [], SIN = [], WIN = [], REV = [], MF = null;
  (function () { var i, j, b; for (i = 0; i < N; i++) { COS[i] = Math.cos(2 * Math.PI * i / N); SIN[i] = Math.sin(2 * Math.PI * i / N); WIN[i] = .54 - .46 * Math.cos(2 * Math.PI * i / (N - 1)); j = 0; for (b = 0; b < 9; b++) if (i >> b & 1) j |= 1 << (8 - b); REV[i] = j; } })();
  function spec(x, at) { var re = new Float32Array(N), im = new Float32Array(N), i, s, h, k, t, u, a, b; for (i = 0; i < N; i++) re[REV[i]] = (x[at + i] || 0) * WIN[i];
    for (s = 2; s <= N; s *= 2) { h = s / 2; t = N / s; for (i = 0; i < N; i += s) for (k = 0; k < h; k++) { a = COS[k * t] * re[i + k + h] + SIN[k * t] * im[i + k + h]; b = COS[k * t] * im[i + k + h] - SIN[k * t] * re[i + k + h]; re[i + k + h] = re[i + k] - a; im[i + k + h] = im[i + k] - b; re[i + k] += a; im[i + k] += b; } }
    var p = new Float32Array(N / 2); for (i = 0; i < N / 2; i++) p[i] = re[i] * re[i] + im[i] * im[i]; return p; }
  function mel() { if (MF) return MF; var m = function (f) { return 2595 * Math.log(1 + f / 700) / Math.LN10; }, im = function (z) { return 700 * (Math.pow(10, z / 2595) - 1); }, L = 22, lo = m(100), hi = m(7800), c = [], i, k; for (i = 0; i < L + 2; i++) c.push(im(lo + (hi - lo) * i / (L + 1)) / SR * N); MF = [];
    for (i = 1; i <= L; i++) { var f = []; for (k = Math.floor(c[i - 1]); k <= Math.ceil(c[i + 1]) && k < N / 2; k++) { var w = k < c[i] ? (k - c[i - 1]) / (c[i] - c[i - 1]) : (c[i + 1] - k) / (c[i + 1] - c[i]); if (w > 0) f.push([k, w]); } MF.push(f); } return MF; }
  /* 週期性（喉嚨震動）：80～420 Hz 自相關，回 0～1 */
  function per(x, at) { var L = 480, i, k, e = 0, best = 0, m = 0; for (i = 0; i < L; i++) m += x[at + i] || 0; m /= L; for (i = 0; i < L; i++) { var v = (x[at + i] || 0) - m; e += v * v; } if (e < 1e-7) return 0;
    for (k = 38; k <= 200; k += 1) { var s = 0, e2 = 0, e1 = 0; for (i = 0; i < L; i += 2) { var a = (x[at + i] || 0) - m, b = (x[at + i + k] || 0) - m; s += a * b; e1 += a * a; e2 += b * b; } var r = s / Math.sqrt(e1 * e2 + 1e-12); if (r > best) best = r; } return best; }
  function ana(raw, sr, noise) { var x = resamp(raw, sr), n = Math.floor((x.length - N) / HOP), F = [], i, j, k, pk = 0; if (n < 4) return { ok: 0, F: [], dur: 0 };
    var hp = new Float32Array(x.length), py = 0, px = 0; for (i = 0; i < x.length; i++) { py = .985 * (py + x[i] - px); px = x[i]; hp[i] = py; } x = hp;
    for (i = 0; i < n; i++) { var at = i * HOP, p = spec(x, at), tot = 1e-9, lo = 0, hi = 0, mid = 0, cz = 0; for (k = 2; k < N / 2; k++) { var f = k * SR / N; tot += p[k]; cz += p[k] * f; if (f < 450) lo += p[k]; else if (f < 2600) mid += p[k]; else if (f > 3400) hi += p[k]; }
      F.push({ e: Math.sqrt(tot / N / N * 4), lo: lo / tot, mid: mid / tot, hi: hi / tot, cz: cz / tot, p: p, at: at }); if (F[i].e > pk) pk = F[i].e; }
    var es = F.map(function (f) { return f.e; }).sort(function (a, b) { return a - b; }), nf = noise === undefined ? es[Math.floor(es.length * .12)] : noise, th = Math.max(pk * .07, nf * 2.6, 1e-4), a0 = 0, a1 = n - 1;
    /* 最大聲那一段往兩邊長（中間停不到 0.09 秒 ＝ 同一段） */
    var pi = 0; for (i = 0; i < n; i++) if (F[i].e === pk) pi = i; var gap = 0; a0 = pi; for (i = pi; i >= 0; i--) { if (F[i].e > th) { a0 = i; gap = 0; } else if (++gap > 9) break; } gap = 0; a1 = pi; for (i = pi; i < n; i++) { if (F[i].e > th) { a1 = i; gap = 0; } else if (++gap > 18) break; }
    var A = F.slice(a0, a1 + 1), M = mel(); A.forEach(function (f) { f.v = per(x, f.at); var c = [], L = M.map(function (b) { var s = 1e-9; b.forEach(function (w) { s += f.p[w[0]] * w[1]; }); return Math.log(s); }); for (k = 1; k <= 12; k++) { var s = 0; for (j = 0; j < L.length; j++) s += L[j] * Math.cos(Math.PI * k * (j + .5) / L.length); c.push(s); } f.c = c; f.p = null; });
    return { ok: pk > Math.max(.0022, nf * 3.2) && A.length >= 2, F: A, dur: A.length * HOP / SR, pk: pk, nf: nf, snr: pk / (nf + 1e-9), t0: a0 * HOP / SR, x: x, n: x.length / SR }; }
  /* DTW 距離（倒頻譜；減掉平均 ＝ 不同平板、不同人差比較少） */
  function dist(A, B) { var a = A.F, b = B.F, n = a.length, m = b.length, i, j, k, D = []; if (!n || !m) return 99; for (i = 0; i <= n; i++) { D[i] = []; for (j = 0; j <= m; j++) D[i][j] = 1e9; } D[0][0] = 0;
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) { var s = 0; for (k = 0; k < 12; k++) { var d = a[i - 1].c[k] - b[j - 1].c[k]; s += d * d * (k < 1 ? .5 : 1); } D[i][j] = Math.sqrt(s) + Math.min(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1]); } return D[n][m] / (n + m); }
  /* 每一個字母要什麼：v ＝ 喉嚨要不要震動、ln ＝ 長短（秒，最短～最長）、st ＝ 能不能拉長 */
  var W = { b: { v: 1, ln: [.02, .2] }, p: { v: 0, ln: [.02, .26] }, s: { v: 0, ln: [.15, 2.5], st: 1 }, m: { v: 1, ln: [.15, 2.5], st: 1 } };
  /* 一格是哪一種：h 氣流嘶嘶（s f sh）、V 母音（ㄜ 這種）、N 鼻音或悶悶的震動（m b 開頭）、. 沒有震動的氣 */
  function kind(f, soft) { if (f.hi > .38 && f.lo < .45) return 'h'; if (f.v > .52) return f.mid > .33 ? 'V' : 'N'; if (soft && f.v > .36 && f.lo > .6) return 'N'; return '.'; }
  function judge(L, A, refs) { var w = W[L]; if (!A || !A.ok) return { lv: 0, why: 'quiet', it: [] };
    var K = A.F.map(function (f) { return kind(f, L === 'm'); }), n = K.length, i, r = 0, best = 0, end = 0, nv = 0, nh = 0; for (i = 0; i < n; i++) { if (K[i] === 'V' || K[i] === 'N') nv++; if (K[i] === 'h') nh++; }
    /* 後面的母音：找最長的一段 V（中間可以斷 1 格） */
    var g = 0; for (i = 0; i < n; i++) { if (K[i] === 'V') { r += 1 + g; g = 0; if (r > best) { best = r; end = i; } } else if (r && g < 1) g++; else { r = 0; g = 0; } }
    var vs = best * HOP / SR, x0 = (end - best + 1) * HOP / SR, lim = L === 'b' ? .115 : L === 'm' ? .11 : L === 'p' ? .1 : .06, extra = vs > lim;
    var body = extra ? K.slice(0, Math.max(1, end - best + 1)) : K, bn = body.length, bh = 0, bv = 0; body.forEach(function (k) { if (k === 'h') bh++; if (k === 'V' || k === 'N') bv++; });
    var hz = 0, hn = 0; for (i = 0; i < bn; i++) if (A.F[i].hi > .3) { hn++; if (A.F[i].v > .52) hz++; }
    var voiced = L === 's' ? (hn ? hz / hn > .4 : bv / bn > .5) : L === 'p' ? bv * HOP / SR > .025 : bv > 0 || extra;
    var is; /* 是不是這一種聲音 */
    if (L === 's') is = bh / bn > .6; else if (L === 'm') { var nn = 0; body.forEach(function (k) { if (k === 'N') nn++; }); is = nn * HOP / SR > .1 && nn / bn > .5; } else is = bh / bn < .5 && bn * HOP / SR < .3;
    var bd = bn * HOP / SR, len = bd >= w.ln[0] && bd <= w.ln[1], vok = voiced === !!w.v;
    var it = [{ k: 'is', ok: is }, { k: 'v', ok: vok }, { k: 'x', ok: !extra }, { k: 'len', ok: len }], bad = it.filter(function (o) { return !o.ok; });
    return { lv: !bad.length ? 3 : bad.length === 1 && is ? 2 : 1, it: it, why: bad.length ? bad[0].k : '', extra: extra ? [x0, x0 + vs] : null, dur: A.dur, K: K.join(''), voiced: voiced }; }
  return { ana: ana, judge: judge, kind: kind, W: W, dist: dist, SR: SR, HOP: HOP / SR };
})();
if (typeof module !== 'undefined') module.exports = SND;
