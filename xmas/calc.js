/* xmas/calc.js — 🎄 前測／後測／問卷的計算（XC）。只有算，沒有畫面；node 也能跑（xmas/_verify_r.js 用標準答案核對）。
 * D ＝ { 班: { q: xmq, w: xmw, h: xmh, s: xmqs（老師聽錄音 0～4 分）} }；opt ＝ { cls: [班…], fast: 1 ＝ 不算「不到 1 分鐘就做完」的 } */
(function (root) {
  function num(x) { return typeof x === 'number' && isFinite(x); }
  function avg(a) { a = a.filter(num); return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : null; }
  function sd(a) { a = a.filter(num); var m = avg(a), n = a.length; return n < 2 ? null : Math.sqrt(a.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / (n - 1)); }
  /* ── t 分配（不完全 Beta 函數，連分數）── */
  function lgam(z) { var g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7], a = 0.99999999999980993, i; if (z < .5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z); z -= 1; for (i = 0; i < 8; i++) a += g[i] / (z + i + 1); var t = z + 7.5; return .5 * Math.log(2 * Math.PI) + (z + .5) * Math.log(t) - t + Math.log(a); }
  function fix(x) { return Math.abs(x) < 1e-30 ? 1e-30 : x; }
  function bcf(a, b, x) { var c = 1, d = 1 / fix(1 - (a + b) * x / (a + 1)), h = d, m, e; for (m = 1; m <= 300; m++) { var n = 2 * m, k = m * (b - m) * x / ((a - 1 + n) * (a + n)); d = 1 / fix(1 + k * d); c = fix(1 + k / c); h *= d * c; k = -(a + m) * (a + b + m) * x / ((a + n) * (a + 1 + n)); d = 1 / fix(1 + k * d); c = fix(1 + k / c); e = d * c; h *= e; if (Math.abs(e - 1) < 3e-13) break; } return h; }
  function ibeta(x, a, b) { if (x <= 0) return 0; if (x >= 1) return 1; var t = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? t * bcf(a, b, x) / a : 1 - t * bcf(b, a, 1 - x) / b; }
  function pT(t, df) { return ibeta(df / (df + t * t), df / 2, .5); }
  function tq(df) { var lo = 0, hi = 60, i, m; for (i = 0; i < 90; i++) { m = (lo + hi) / 2; if (pT(m, df) > .05) lo = m; else hi = m; } return (lo + hi) / 2; }
  function erfc(x) { var z = Math.abs(x), t = 1 / (1 + .5 * z), r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (.37409196 + t * (.09678418 + t * (-.18628806 + t * (.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-.82215223 + t * .17087277))))))))); return x >= 0 ? r : 2 - r; }
  /* 成對：前、後（同一個人）。t 檢定、95% 信賴區間、Cohen’s dz、Wilcoxon（同分給平均等級、變異數校正、連續校正） */
  function paired(a, b) {
    var d = [], i, j, k; for (i = 0; i < a.length; i++) if (num(a[i]) && num(b[i])) d.push(Math.round((b[i] - a[i]) * 1e6) / 1e6); var n = d.length, A = a.filter(function (x, i) { return num(x) && num(b[i]); }), B = b.filter(function (x, i) { return num(x) && num(a[i]); });
    var o = { n: n, pre: avg(A), post: avg(B), sa: sd(A), sb: sd(B), md: avg(d), s: sd(d), up: d.filter(function (x) { return x > 0; }).length, eq: d.filter(function (x) { return !x; }).length }; o.dn = n - o.up - o.eq;
    if (n < 3 || !o.s) return o; o.t = o.md / (o.s / Math.sqrt(n)); o.df = n - 1; o.p = pT(Math.abs(o.t), n - 1); o.dz = o.md / o.s; var h = tq(n - 1) * o.s / Math.sqrt(n); o.lo = o.md - h; o.hi = o.md + h;
    var z = d.filter(Boolean).map(function (v) { return { v: v, a: Math.abs(v) }; }).sort(function (x, y) { return x.a - y.a; }), w = 0, tie = 0, m = z.length; for (i = 0; i < m; i = j) { j = i; while (j < m && z[j].a === z[i].a) j++; for (k = i; k < j; k++) z[k].r = (i + j + 1) / 2; tie += Math.pow(j - i, 3) - (j - i); } z.forEach(function (x) { if (x.v > 0) w += x.r; });
    if (m >= 6) { var mu = m * (m + 1) / 4, sg = Math.sqrt(m * (m + 1) * (2 * m + 1) / 24 - tie / 48); o.wz = Math.max(0, Math.abs(w - mu) - .5) / sg; o.wp = Math.min(1, erfc(o.wz / Math.SQRT2)); o.wn = m; } return o;
  }
  function alpha(R) { var k = R.length && R[0].length; if (R.length < 5 || k < 2) return null; var v = function (a) { var s = sd(a); return s * s; }, sv = 0, j; for (j = 0; j < k; j++) sv += v(R.map(function (r) { return r[j]; })); var t = v(R.map(function (r) { return r.reduce(function (s, x) { return s + x; }, 0); })); return t > 0 ? k / (k - 1) * (1 - sv / t) : null; }
  function size(d) { d = Math.abs(d); return d >= .8 ? '大' : d >= .5 ? '中' : d >= .2 ? '小' : '很小'; }
  function pt(p) { return p == null ? '—' : p < .001 ? '< .001' : '= ' + p.toFixed(3).replace(/^0/, ''); }

  function calc(D, T, opt) {
    opt = opt || {}; var CL = opt.cls || Object.keys(D), P = [], pre = 0, post = 0, quick = 0, SEC = ['l', 'r', 'u', 'c', 'w'], MAXS = {}, W = { n: 0, home: 0, who: 0, sc: [], h: 0, m: 0, sec: 0, cnt: [0, 0, 0, 0] }, O = [], LK = {}, lkn = 0; T.A.forEach(function (x) { MAXS[x.t] = (MAXS[x.t] || 0) + x.pt; });
    function ok(r) { return r && Array.isArray(r.s) && r.s.length === T.A.length; }
    function sum(r, t) { var v = 0; T[r.f === 'B' ? 'B' : 'A'].forEach(function (x, j) { if (!t || x.t === t) v += r.s[j] * x.pt; }); return v; }
    CL.forEach(function (c) { var d = D[c] || {}, q = d.q || {}, w = d.w || {}, h = d.h || {}, s = d.s || {}, L = {}; Object.keys(q).concat(Object.keys(w)).forEach(function (n) { if (/^\d\d$/.test(n) && n !== '00') L[n] = 1; });
      Object.keys(L).sort().forEach(function (n) { var x = q[n] || {}, a = ok(x.pre) ? x.pre : null, b = ok(x.post) ? x.post : null, o = { id: c + n, c: c, n: n, a: a, b: b, k: 0, rs: s[n] || {} };
        Object.keys(w[n] || {}).forEach(function (i) { var y = w[n][i]; if (!y || !y.ok) return; o.k++; W.n++; if (y.out) W.home++; if (num(y.sc)) W.sc.push(y.sc); W.sec += +y.sec || 0; Object.keys(h[i] || {}).forEach(function (u) { W.h += +h[i][u].h || 0; if (h[i][u].p != null) W.m++; }); }); if (o.k) W.who++;
        if (a) pre++; if (b) post++; if (b) { if ((b.lk || []).length) lkn++; (b.lk || []).forEach(function (k) { LK[k] = (LK[k] || 0) + 1; }); if (b.o) O.push({ id: o.id, t: String(b.o).slice(0, 300) }); }
        if (a && b) { o.q = (+a.sec || 999) < 60 || (+b.sec || 999) < 60; if (o.q) quick++; o.x = sum(a); o.y = sum(b); } P.push(o); }); });
    var G = P.filter(function (o) { return o.a && o.b && !(opt.fast && o.q); }), n = G.length, g = function (f) { return G.map(f); }, R = { P: P, G: G, n: n, pre: pre, post: post, quick: quick, W: W, O: O, cls: CL };
    G.forEach(function (o) { W.cnt[Math.min(3, o.k)]++; }); W.sc = avg(W.sc);
    R.T = paired(g(function (o) { return o.x; }), g(function (o) { return o.y; }));
    R.S = SEC.map(function (t) { return { k: t, o: paired(g(function (o) { return sum(o.a, t) / MAXS[t] * 100; }), g(function (o) { return sum(o.b, t) / MAXS[t] * 100; })) }; });
    /* 每一題（同一個位置 ＝ 平行題）：答對率、難度 P、鑑別度（前測總分高 27% − 低 27%） */
    var z = G.slice().sort(function (p, q) { return p.x - q.x; }), k27 = Math.max(1, Math.round(n * .27)), lo = z.slice(0, k27), hi = z.slice(-k27), at = function (L, w, j) { var v = avg(L.map(function (o) { return o[w].s[j]; })); return v == null ? null : v * 100; };
    R.I = T.A.map(function (x, j) { return { t: x.t, a: at(G, 'a', j), b: at(G, 'b', j), D: n >= 8 ? (at(hi, 'a', j) - at(lo, 'a', j)) / 100 : null, qa: x, qb: T.B[j] }; });
    /* 前測低／中／高分組（27%／46%／27%） */
    R.H = n >= 8 ? [['前測低分組', lo], ['前測中間組', z.slice(k27, n - k27)], ['前測高分組', hi]].map(function (r) { return { t: r[0], n: r[1].length, a: avg(r[1].map(function (o) { return o.x; })), b: avg(r[1].map(function (o) { return o.y; })) }; }) : [];
    R.F = ['A', 'B'].map(function (f) { var L = P.filter(function (o) { return o.a && (o.a.f === 'B' ? 'B' : 'A') === f; }).map(function (o) { return sum(o.a); }); return { f: f, n: L.length, m: avg(L), s: sd(L) }; });
    R.ra = alpha(g(function (o) { return o.a.s; })); R.rb = alpha(g(function (o) { return o.b.s; }));
    /* 分數分布（每 10 分一格；100 分放最後一格） */
    R.B = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var f = function (k) { return G.filter(function (o) { return Math.min(9, Math.floor(o[k] / 10 + 1e-9)) === i; }).length; }; return { t: i === 9 ? '90～100' : i * 10 + '～' + (i * 10 + 9), a: f('x'), b: f('y') }; });
    /* 問卷：1～4 分；反向題 5 − 分 */
    var core = T.Q.filter(function (q) { return !q.po; }), val = function (r, q) { var v = r && r.q && +r.q[q.k]; return v >= 1 && v <= 4 ? (q.rev ? 5 - v : v) : null; }, QG = G.filter(function (o) { return core.every(function (q) { return val(o.a, q) != null && val(o.b, q) != null; }); });
    R.Q = core.map(function (q) { return { q: q, o: paired(G.map(function (o) { return val(o.a, q); }), G.map(function (o) { return val(o.b, q); })) }; });
    var tot = function (w) { return QG.map(function (o) { return avg(core.map(function (q) { return val(o[w], q); })); }); }; R.QT = paired(tot('a'), tot('b')); R.qa = alpha(QG.map(function (o) { return core.map(function (q) { return val(o.a, q); }); })); R.qb = alpha(QG.map(function (o) { return core.map(function (q) { return val(o.b, q); }); }));
    var PB = P.filter(function (o) { return o.b; }); R.PO = T.Q.filter(function (q) { return q.po; }).map(function (q) { var v = PB.map(function (o) { return val(o.b, q); }).filter(num); return { q: q, n: v.length, ag: v.length ? v.filter(function (x) { return x >= 3; }).length / v.length * 100 : null, m: avg(v) }; });
    R.L = T.LIKE.map(function (l) { return { t: l[1], n: LK[l[0]] || 0, p: lkn ? (LK[l[0]] || 0) / lkn * 100 : 0 }; }).sort(function (a, b) { return b.n - a.n; }); R.lkn = lkn;
    R.K = [0, 1, 2, 3].map(function (k) { var L = G.filter(function (o) { return Math.min(3, o.k) === k; }); return { k: k, n: L.length, md: avg(L.map(function (o) { return o.y - o.x; })) }; });
    var SG = G.filter(function (o) { return num(o.rs.pre) && num(o.rs.post); }); R.SP = paired(SG.map(function (o) { return o.rs.pre; }), SG.map(function (o) { return o.rs.post; }));
    return R;
  }
  var XC = { calc: calc, paired: paired, alpha: alpha, avg: avg, sd: sd, pT: pT, size: size, pt: pt, num: num };
  if (typeof module !== 'undefined' && module.exports) module.exports = XC; else root.XC = XC;
})(typeof window !== 'undefined' ? window : this);
