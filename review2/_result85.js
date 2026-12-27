/* review2/_result85.js — 📊 老師 秒懂 分析（第八十五次 老師 第 6 點）：前測、後測、問卷 一 完成 就 自動 更新（每 15 秒 看 一次 雲端）。
 * 算 什麼（只 用 前後 都 有 做 的 人 ＝ 成對 比較）：
 *  ① 成績：同 一批 12 題（舊 的 19 題 前測 只 取 這 12 題，`TD.keep`）➜ 平均、進步 分數、進步 百分率 ＝ (後−前)÷前、
 *     成對 t 檢定（雙尾 p）、Wilcoxon 符號 等級 檢定（人數 少、分數 不 常態 時 的 保險；n ≧ 10 用 常態 近似）、效果量 Cohen dz ＝ 差 的 平均 ÷ 差 的 標準差（Lakens 2013）。
 *  ② 問卷：6 題 核心 動機（反向 題 先 轉）每 人 平均 ➜ 前後 一樣 算；Cronbach α。
 * 只寫 ES5。 */
var CL = ['400', '402', '406', '409', '410'], SEL = JSON.parse(localStorage.getItem('r2rcls') || '["402"]'), DT = {}, DQ = {}, STOPS = [];
/* 第八十八次（老師：每 一班 重新 前後測 甲＋錄音 80／20）：VER 'new' ＝ 重新 一輪（r2t2／r2q2）、'old' ＝ 舊版（r2t／r2q，只 給 老師 看）。
 * AFTER ＝ 上過 Review 2 才 做 前測 的 班（老師：410 已經 寫過 短文、幾乎 都 沒 前測）：預設 不 算進 進步 分析（前測 已經 不 是 起點），只 看 現在 程度、標 出來。*/
var VER = localStorage.getItem('r2rver') === 'old' ? 'old' : 'new', AFTER = ['410'], INCA = localStorage.getItem('r2rinca') === '1';
function KT() { return VER === 'old' ? 'r2t' : 'r2t2'; } function KQ() { return VER === 'old' ? 'r2q' : 'r2q2'; }
function isA(i) { return VER === 'new' && !INCA && AFTER.indexOf(String(i).slice(0, 3)) >= 0; }
function verUI() { var e = $('ver'); if (!e) { e = document.createElement('div'); e.id = 'ver'; e.className = 'ver'; $('cls').parentNode.insertBefore(e, $('st')); }
  e.innerHTML = '<button class="' + (VER === 'new' ? 'on' : '') + '" onclick="setVer(\'new\')">🆕 重新 一輪（錄音 80／20）</button><button class="' + (VER === 'old' ? 'on' : '') + '" onclick="setVer(\'old\')">📦 舊版（錄音 70／30，只 給 老師 看）</button>' +
    (VER === 'new' ? '<button class="' + (INCA ? 'on' : '') + '" onclick="setInca()">' + (INCA ? '✅' : '⬜') + ' 410（上過 課 才 前測）也 算進 進步</button>' : '') +
    '<div class="sm">' + (VER === 'new' ? '📌 410 班 上過 Review 2 才 做 前測：前測 已經 不 是「起點」，預設 不 算進 進步，只 在 表 裡 標 <b>⚠ 上過 課</b>。' : '📦 舊版 只 存 錄音 總分（70／30），不能 改算 80／20，所以 不 跟 新的 一起 算。') + '</div>'; }
function setVer(v) { VER = v; localStorage.setItem('r2rver', v); verUI(); qa(); load(); }
function setInca() { INCA = !INCA; localStorage.setItem('r2rinca', INCA ? '1' : '0'); verUI(); paint(); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function $(q) { return document.getElementById(q); }
function clsUI() { $('cls').innerHTML = CL.map(function (c) { return '<button class="' + (SEL.indexOf(c) >= 0 ? 'on' : '') + '" onclick="tog(\'' + c + '\')">' + c + '</button>'; }).join('') + '<input id="cx" placeholder="別 班（例 403）" onchange="if(/^4\\d\\d$/.test(this.value)){CL.push(this.value);tog(this.value)}">'; }
function tog(c) { var i = SEL.indexOf(c); if (i >= 0) SEL.splice(i, 1); else SEL.push(c); localStorage.setItem('r2rcls', JSON.stringify(SEL)); clsUI(); load(); }
function load() { var st = $('st'); STOPS.forEach(function (f) { f(); }); STOPS = []; DT = {}; DQ = {};
  if (!LDB.on()) { st.textContent = '📶 雲端 資料庫 沒有 設定（現場任務 的 Firebase），讀不到'; return; }
  if (!SEL.length) { paint(); st.textContent = '👆 選 一個 班'; return; }
  var got = {}; SEL.forEach(function (c) { [KT(), KQ()].forEach(function (k) { STOPS.push(LDB.poll('rooms/9' + c + '/' + k, 15000, function (v) { got[c + k] = v || {};
    DT = {}; DQ = {}; SEL.forEach(function (c2) { Object.assign(DT, got[c2 + KT()] || {}); Object.assign(DQ, got[c2 + KQ()] || {}); }); Object.keys(DT).forEach(function (i) { DT[i] = reMix(DT[i]); });
    paint(); st.innerHTML = '✅ 自動 更新 中（每 15 秒）：' + Object.keys(DT).length + ' 人 有 測驗、' + Object.keys(DQ).length + ' 人 有 問卷・' + new Date().toLocaleTimeString(); })); }); }); }
/* 2026-12-27（老師訊息 89、91）：402 班前測的「聽、讀」重做 7 題（12/24 大部分兩人一台；題目完全不同）。前測 ＝ 重做的聽、讀＋第一次的打字、說；第一次的聽、讀留著比較 */
function reMix(v) { if (!v || !v.pre || !v.re || !v.re.ans) return v; var p = v.pre, a = p.v === 12 || p.v === 20 ? (p.ans || []).slice() : TD.keep.map(function (k) { return (p.ans || [])[k]; }), j; for (j = 0; j < 7; j++) a[j] = v.re.ans[j]; return { pre: Object.assign({}, p, { v: 20, ans: a, re: 1 }), post: v.post, post2: v.post2, pre0: p, re: v.re }; }
function reBox() { var L = Object.keys(DT).filter(function (i) { return DT[i].re && DT[i].pre0; }).sort(), a = [], b = []; if (!L.length) return ''; L.forEach(function (i) { var x = core(DT[i].pre0), y = core(DT[i].pre); a.push(x.A + x.B); b.push(y.A + y.B); });
  var one = function (t, w) { return '<tr><td>' + t + '</td><td>' + f1(avg(L.map(function (i) { return w(core(DT[i].pre0)); }))) + '</td><td>' + f1(avg(L.map(function (i) { return w(core(DT[i].pre)); }))) + '</td></tr>'; };
  return '<div class="rebx"><b>📝 前測的聽、讀：' + L.length + ' 人重做過（每人一台、新題目）</b><table><tr><th></th><th>第一次</th><th>重做</th></tr>' + one('🎧 聽（25 分）', function (c) { return c.A; }) + one('📖 讀（25 分）', function (c) { return c.B; }) + one('聽＋讀（50 分）', function (c) { return c.A + c.B; }) + '</table><div class="sm">這一頁的「前測」＝ 重做的聽、讀＋第一次的打字、說。還沒重做的人，照第一次的分數。</div></div>'; }
/* ── 統計 ── */
function avg(a) { a = a.filter(function (x) { return x != null && !isNaN(x); }); return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : null; }
function sd(a) { var m = avg(a), n = a.length; if (n < 2) return null; return Math.sqrt(a.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / (n - 1)); }
function f1(x) { return x == null || isNaN(x) ? '—' : (Math.round(x * 10) / 10); }
function f2(x) { return x == null || isNaN(x) ? '—' : x.toFixed(2); }
function lgam(z) { var g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z); z -= 1; var a = 0.99999999999980993, t = z + 7.5; for (var i = 0; i < 8; i++) a += g[i] / (z + i + 1); return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(a); }
function betacf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap, m, h; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; h = d;
  for (m = 1; m <= 200; m++) { var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c;
    aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; var del = d * c; h *= del; if (Math.abs(del - 1) < 3e-12) break; } return h; }
function ibeta(x, a, b) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; }
function pT(t, df) { return ibeta(df / (df + t * t), df / 2, 0.5); }   /* 雙尾 */
function tq(df) { var lo = 0, hi = 50; for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (pT(m, df) > 0.05) lo = m; else hi = m; } return (lo + hi) / 2; }   /* 95% 的 t 臨界 值 */
function ncdf(z) { var t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }
function paired(pre, post) { var d = [], i; for (i = 0; i < pre.length; i++) d.push(post[i] - pre[i]); var n = d.length; if (n < 2) return { n: n };
  var md = avg(d), s = sd(d), mp = avg(pre), mq = avg(post), o = { n: n, pre: mp, post: mq, md: md, sdd: s, pct: mp ? md / mp * 100 : null, up: d.filter(function (v) { return v > 0; }).length, same: d.filter(function (v) { return v === 0; }).length };
  if (s > 0) { o.t = md / (s / Math.sqrt(n)); o.df = n - 1; o.p = pT(Math.abs(o.t), n - 1); o.dz = md / s; var h = tq(n - 1) * s / Math.sqrt(n); o.ci = [md - h, md + h]; } else if (md !== 0) { o.p = 0; o.dz = Infinity; }
  /* Wilcoxon 符號 等級（不 算 0；同分 給 平均 等級；常態 近似＋連續 校正）*/
  var nz = d.filter(function (v) { return v !== 0; }).map(function (v) { return { v: v, a: Math.abs(v) }; }).sort(function (a, b) { return a.a - b.a; }), r = 0;
  for (i = 0; i < nz.length;) { var j = i; while (j < nz.length && nz[j].a === nz[i].a) j++; for (var q = i; q < j; q++) nz[q].r = (i + j + 1) / 2; i = j; }
  nz.forEach(function (x) { if (x.v > 0) r += x.r; }); var m = nz.length; if (m >= 6) { var mu = m * (m + 1) / 4, sg = Math.sqrt(m * (m + 1) * (2 * m + 1) / 24), z = (Math.abs(r - mu) - 0.5) / sg; o.wz = z; o.wp = 2 * (1 - ncdf(z)); o.wn = m; }
  return o; }
function sizeTxt(dz) { if (dz == null || isNaN(dz)) return '—'; var a = Math.abs(dz); return a >= 0.8 ? '大' : a >= 0.5 ? '中' : a >= 0.2 ? '小' : '很 小'; }
function sigTxt(o) { if (o.n < 2 || o.p == null) return '<span class="gy">人數 不夠（要 2 人 以上 前後 都 做）</span>';
  return o.p < 0.05 ? (o.md > 0 ? '<span class="ok">✅ 進步 達到 統計 顯著（p ' + (o.p < 0.001 ? '< .001' : '= ' + o.p.toFixed(3).replace(/^0/, '')) + '）</span>' : '<span class="dn">⚠ 顯著 下降（p = ' + o.p.toFixed(3).replace(/^0/, '') + '）</span>') : '<span class="gy">➖ 還 沒有 達到 統計 顯著（p = ' + o.p.toFixed(3).replace(/^0/, '') + '）</span>'; }
/* ── 12 題 核心 分數（舊 19 題 紀錄 用 TD.keep 對 回 同 一批 題）── */
function core(r) { if (!r) return null; var ans = r.ans || [], P = { A: 0, B: 0, C: 0, D: 0 }, ds = 0, ok = 0;
  TD.pre.items.forEach(function (x, j) { var v = r.v === 12 || r.v === 20 ? ans[j] : ans[TD.keep[j]]; if (v == null || v < 0) { if (x.p === 'D') ds++; return; } ok = 1; P[x.p] += v * x.pts; });
  if (!ok) return null; var tot = P.A + P.B + P.C + P.D; if (ds >= 2) tot = (P.A + P.B + P.C) * 100 / 75; else if (ds === 1) tot = (P.A + P.B + P.C) * 100 / 75 * 0.75 + P.D * 2;
  return { A: P.A, B: P.B, C: P.C, D: ds >= 2 ? null : P.D, tot: Math.round(tot * 10) / 10, old: r.v !== 12 && r.v !== 20 }; }
function svv(x, a) { var v = a[x.k]; return v == null ? null : (x.rev ? 5 - v : v); }
var CORE = TSV.filter(function (x) { return !x.po && !x.off; });
function mot(a) { var v = CORE.map(function (x) { return svv(x, a || {}); }).filter(function (v) { return v != null; }); return v.length >= Math.ceil(CORE.length / 2) ? avg(v) : null; }
function alpha(rows) { var k = rows.length ? rows[0].length : 0; if (rows.length < 3 || k < 2) return null; var vr = function (a) { var s = sd(a); return s * s; }, sv = 0;
  for (var j = 0; j < k; j++) sv += vr(rows.map(function (r) { return r[j]; })); var tv = vr(rows.map(function (r) { return r.reduce(function (s, x) { return s + x; }, 0); })); return tv > 0 ? k / (k - 1) * (1 - sv / tv) : null; }
/* ── 圖 ── */
function dumb(rows, max, lab) {   /* 每 一位：前 ● ➜ 後 ●（綠 ＝ 進步、紅 ＝ 退步）*/
  var H = 26 * rows.length + 40, W = 760, X = function (v) { return 90 + v / max * 640; }, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="dmb">';
  for (var g = 0; g <= 4; g++) { var gx = X(max * g / 4); s += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="' + (H - 8) + '" stroke="#2A3466"/><text x="' + gx + '" y="14" fill="#8FA4D8" font-size="13" text-anchor="middle">' + (max * g / 4) + '</text>'; }
  rows.forEach(function (r, i) { var y = 34 + i * 26, a = X(r[1]), b = X(r[2]), c = r[2] > r[1] ? '#2BCB6C' : r[2] < r[1] ? '#FF6B6B' : '#BFD3FF';
    s += '<text x="84" y="' + (y + 5) + '" fill="#fff" font-size="15" text-anchor="end">' + esc(r[0]) + '</text><line x1="' + a + '" y1="' + y + '" x2="' + b + '" y2="' + y + '" stroke="' + c + '" stroke-width="6" stroke-linecap="round"><animate attributeName="x2" from="' + a + '" to="' + b + '" dur="1s" fill="freeze"/></line>' +
      '<circle cx="' + a + '" cy="' + y + '" r="7" fill="#8FA4D8"/><circle cx="' + b + '" cy="' + y + '" r="8" fill="#FFD54A"><animate attributeName="cx" from="' + a + '" to="' + b + '" dur="1s" fill="freeze"/></circle><text x="' + (Math.max(a, b) + 14) + '" y="' + (y + 5) + '" fill="' + c + '" font-size="14">' + (r[2] - r[1] > 0 ? '+' : '') + f1(r[2] - r[1]) + (lab || '') + '</text>'; });
  return s + '</svg>'; }
function bars2(L, max) { return L.map(function (p) { return '<div>' + p[0] + '</div><div class="t"><i class="a" style="width:' + ((p[1] || 0) / max * 100) + '%"></i><i class="b" style="width:' + ((p[2] || 0) / max * 100) + '%"></i><span>' + f1(p[1]) + ' ➜ ' + f1(p[2]) + (p[3] ? '　' + p[3] : '') + '</span></div>'; }).join(''); }
function verdict(o, unit, what) { if (!o || o.n < 2) return '<div class="vd gy">前後 都 做 的 人 還 不 到 2 位，先 等 學生 做完 後測。</div>';
  return '<div class="vd"><div class="big">' + what + '：平均 <b>' + f1(o.pre) + '</b> ➜ <b>' + f1(o.post) + '</b>' + unit + '（' + (o.md >= 0 ? '+' : '') + f1(o.md) + '，進步 <b>' + (o.pct == null ? '—' : (o.pct >= 0 ? '+' : '') + f1(o.pct) + '%') + '</b>）</div>' +
    '<div>' + sigTxt(o) + '　效果量 dz = <b>' + (o.dz === Infinity ? '∞' : f2(o.dz)) + '</b>（' + sizeTxt(o.dz) + '）　' + o.up + '／' + o.n + ' 人 進步</div>' +
    '<div class="sm">成對 t(' + (o.df || '—') + ') = ' + f2(o.t) + '、95% 信賴 區間 [' + (o.ci ? f1(o.ci[0]) + ', ' + f1(o.ci[1]) : '—') + ']、Wilcoxon 符號 等級 ' + (o.wp == null ? '（不 為 0 的 人 要 6 位 以上 才 算）' : 'z = ' + f2(o.wz) + '、p = ' + o.wp.toFixed(3)) + '</div></div>'; }
function paint() {
  var ids = Object.keys(DT).sort(), both = ids.filter(function (i) { return DT[i].pre && DT[i].post && !isA(i); }), C = {}, old = 0;
  ids.forEach(function (i) { C[i] = { pre: core(DT[i].pre), post: core(DT[i].post), p2: core(DT[i].post2) }; if (C[i].pre && C[i].pre.old) old++; });
  both = both.filter(function (i) { return C[i].pre && C[i].post; });
  var T = paired(both.map(function (i) { return C[i].pre.tot; }), both.map(function (i) { return C[i].post.tot; }));
  $('v1').innerHTML = verdict(T, ' 分', '🎯 英文 成績（100 分）') + (old ? '<div class="sm">📌 有 ' + old + ' 人 的 前測 是 舊 的 19 題：只 取 跟 現在 一樣 的 12 題 來 算，前後 才 公平。</div>' : ''); if ($('re1')) $('re1').innerHTML = reBox();
  var parts = [['A', '🎧 聽'], ['B', '📖 讀'], ['C', '⌨️ 打'], ['D', '🎤 說']].map(function (p) { var a = [], b = []; both.forEach(function (i) { var x = C[i].pre[p[0]], y = C[i].post[p[0]]; if (x != null && y != null) { a.push(x); b.push(y); } });
    var o = paired(a, b); return [p[1] + '（25 分）', o.pre, o.post, o.n >= 2 && o.p != null ? (o.p < 0.05 && o.md > 0 ? '✅ 顯著' : '➖') + ' dz ' + (o.dz === Infinity ? '∞' : f2(o.dz)) : '']; });
  $('parts').innerHTML = '<div></div><div class="leg"><i style="background:#8FA4D8"></i>前測 <i style="background:#FFD54A"></i>後測</div>' + bars2(parts, 25);
  $('dmb').innerHTML = both.length ? dumb(both.map(function (i) { return [i, C[i].pre.tot, C[i].post.tot]; }).sort(function (a, b) { return (b[2] - b[1]) - (a[2] - a[1]); }), 100) : '<div class="gy">還 沒有 前後 都 做 的 人</div>';
  /* 2026-12-10 第九十五次 老師：號碼、數字 擠 在 一起（截圖）➜ 原因 ＝ 表頭 sticky top:64px 在 捲動 框 裡 蓋住 第一 列；改 兩層 表頭、班 和 號 分開、一列 一個 人 斑馬紋 */
  var h = '<thead><tr><th rowspan="2" class="g0">班</th><th rowspan="2" class="g0">號</th><th colspan="4" class="g1">🎯 英文 成績（100 分）</th><th colspan="3" class="g2">😊 學習 動機（1～4）</th></tr><tr><th class="g1">前測</th><th class="g1">後測</th><th class="g1">進步</th><th class="g1">進步 %</th><th class="g2">前</th><th class="g2">後</th><th class="g2">變化 %</th></tr></thead><tbody>';
  ids.concat(Object.keys(DQ)).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort().forEach(function (i) { var a = (C[i] || {}).pre, b = (C[i] || {}).post, d = a && b ? b.tot - a.tot : null, qa = mot(((DQ[i] || {}).pre || {}).a), qb = mot(((DQ[i] || {}).post || {}).a), dm = qa != null && qb != null ? qb - qa : null;
    h += '<tr' + (isA(i) ? ' class="aft"' : '') + '><td class="c0">' + esc(String(i).slice(0, 3)) + '</td><td class="c0 cn">' + esc(String(i).slice(3)) + (isA(i) ? '<small>⚠ 上過 課</small>' : '') + '</td><td>' + f1(a && a.tot) + '</td><td>' + f1(b && b.tot) + '</td><td class="' + (d > 0 ? 'up' : d < 0 ? 'dn' : '') + '">' + (d == null ? '—' : (d > 0 ? '+' : '') + f1(d)) + '</td><td>' + (d == null || !a.tot ? '—' : (d >= 0 ? '+' : '') + f1(d / a.tot * 100) + '%') + '</td><td>' + f2(qa) + '</td><td>' + f2(qb) + '</td><td class="' + (dm > 0 ? 'up' : dm < 0 ? 'dn' : '') + '">' + (dm == null ? '—' : (dm >= 0 ? '+' : '') + f1(dm / qa * 100) + '%') + '</td></tr>'; });
  $('tb').innerHTML = h + '</tbody>';
  /* 問卷 */
  var qi = Object.keys(DQ).filter(function (i) { return DQ[i].pre && DQ[i].post && !isA(i); }), mp = [], mq = [];
  qi.forEach(function (i) { var a = mot(DQ[i].pre.a), b = mot(DQ[i].post.a); if (a != null && b != null) { mp.push(a); mq.push(b); } });
  var M = paired(mp, mq); $('v2').innerHTML = verdict(M, '（1～4）', '😊 英語 學習 動機＋興趣（6 題 平均）');
  var it = CORE.map(function (x) { var a = [], b = []; qi.forEach(function (i) { var u = svv(x, DQ[i].pre.a || {}), v = svv(x, DQ[i].post.a || {}); if (u != null && v != null) { a.push(u); b.push(v); } }); var o = paired(a, b);
    return [esc(x.d) + (x.rev ? '（反向，已 轉）' : '') + '<br><small>' + esc(x.t) + '</small>', o.pre, o.post, o.n >= 2 ? ((o.pct >= 0 ? '+' : '') + f1(o.pct) + '%' + (o.p != null && o.p < 0.05 ? ' ✅' : '')) : '']; });
  var po = TSV.filter(function (x) { return x.po && !x.off; }).map(function (x) { var b = avg(Object.keys(DQ).filter(function (i) { return DQ[i].post; }).map(function (i) { return svv(x, DQ[i].post.a || {}); })); return [esc(x.d) + '（後測 才 問）<br><small>' + esc(x.t) + '</small>', null, b, b == null ? '' : '同意 以上 ' + Math.round(Object.keys(DQ).filter(function (i) { return DQ[i].post && (DQ[i].post.a || {})[x.k] >= 3; }).length / Math.max(1, Object.keys(DQ).filter(function (i) { return DQ[i].post && (DQ[i].post.a || {})[x.k] != null; }).length) * 100) + '%']; });
  $('sv').innerHTML = '<div></div><div class="leg"><i style="background:#8FA4D8"></i>前 <i style="background:#FFD54A"></i>後（4 ＝ 非常 同意）</div>' + bars2(it.concat(po), 4);
  $('dmb2').innerHTML = mp.length ? dumb(qi.filter(function (i) { return mot(DQ[i].pre.a) != null && mot(DQ[i].post.a) != null; }).map(function (i) { return [i, mot(DQ[i].pre.a), mot(DQ[i].post.a)]; }).sort(function (a, b) { return (b[2] - b[1]) - (a[2] - a[1]); }), 4) : '<div class="gy">還 沒有 前後 都 填 的 人</div>';
  var rw = function (f) { return Object.keys(DQ).filter(function (i) { return DQ[i][f]; }).map(function (i) { return CORE.map(function (x) { return svv(x, DQ[i][f].a || {}); }); }).filter(function (r) { return r.every(function (v) { return v != null; }); }); };
  var ap = alpha(rw('pre')), aq = alpha(rw('post'));
  $('alpha').innerHTML = '📐 問卷 信度 Cronbach α（6 題）：前 <b>' + (ap == null ? '—' : ap.toFixed(2)) + '</b>、後 <b>' + (aq == null ? '—' : aq.toFixed(2)) + '</b>　建議 範圍 0.70～0.95（Tavakol & Dennick 2011）；人數 少 於 20 只 供 參考';
  var op = []; Object.keys(DQ).forEach(function (i) { ['pre', 'post'].forEach(function (f) { if (DQ[i][f] && DQ[i][f].o) op.push((f === 'pre' ? '前' : '後') + '・' + esc(i) + '：' + esc(DQ[i][f].o)); }); });
  $('op').innerHTML = op.length ? op.join('<br>') : '（還 沒有）';
  if (window.P2) P2.paint(C);   /* 🏆 第二次後測（_post2.js）*/
  window.__R = { T: T, M: M, ap: ap, aq: aq, n: ids.length, C: C };
}
/* 題目 和 答案（老師：看不到 題目 和 答案）*/
function qa() { var lab = function (x) { var o = (x.o || []).slice(), a = o[0];
    if (x.type === 'lw') return '🎧 聽 一個 字「<b>' + esc(x.au) + '</b>」選 圖：' + o.map(esc).join('／') + ' ➜ ✅ <b>' + esc(a) + '</b>';
    if (x.type === 'ls') return '🎧 聽 句子「<b>' + esc(x.au) + '</b>」選 圖：' + o.map(esc).join('／') + ' ➜ ✅ <b>' + esc(a) + '</b>';
    if (x.type === 'rd') return '📖 ' + esc(x.q) + '（' + esc(x.zh) + '）：' + o.map(esc).join('／') + ' ➜ ✅ <b>' + esc(a) + '</b>';
    if (x.type === 'wr') return '⌨️ 照 規則 打：' + x.tiles.map(esc).join(' ') + ' ➜ ✅ <b>' + esc(x.ans) + '</b>（大寫、空格、句點 各 算 分）';
    return '🎤 唸 出 句子：<b>' + esc(x.s) + '</b>（' + (VER === 'old' ? '發音 70%＋語調 30%' : '發音 80%＋語調 20%') + '）'; };
  var h = ''; ['pre', 'post'].forEach(function (f) { var M = TD[f]; h += '<div class="qf"><h3>' + (f === 'pre' ? '📝 前測' : '📝 後測') + '（12 題，100 分）</h3><div class="qst">📖 短文：<b>' + esc(M.story.t) + '</b> ' + M.story.s.map(esc).join(' ') + '</div><ol>' +
    M.items.map(function (x) { return '<li><span class="pp">' + x.p + '・' + x.pts + ' 分</span> ' + lab(x) + '</li>'; }).join('') + '</ol></div>'; });
  if (TD.re && VER !== 'old') h += '<div class="qf"><h3>📝 前測的聽、讀：新題目（402 班重做；7 題，50 分）</h3><div class="qst">📖 短文：<b>' + esc(TD.re.story.t) + '</b> ' + TD.re.story.s.map(esc).join(' ') + '</div><ol>' + TD.re.items.map(function (x) { return '<li><span class="pp">' + x.p + '・' + x.pts + ' 分</span> ' + lab(x) + '</li>'; }).join('') + '</ol></div>';
  if (TD.post2 && VER !== 'old') h += '<div class="qf"><h3>🏆 第二次後測（寫完第二篇才做；12 題，100 分，題目完全不同）</h3><div class="qst">📖 短文：<b>' + esc(TD.post2.story.t) + '</b> ' + TD.post2.story.s.map(esc).join(' ') + '</div><ol>' + TD.post2.items.map(function (x) { return '<li><span class="pp">' + x.p + '・' + x.pts + ' 分</span> ' + lab(x) + '</li>'; }).join('') + '</ol></div>';
  h += '<div class="qf"><h3>😊 問卷（四點：😄 4 非常 同意、🙂 3 同意、😐 2 不 同意、😟 1 非常 不 同意）</h3><ol>' + TSV.filter(function (x) { return !x.off; }).map(function (x) { return '<li><b>' + esc(x.d) + '</b>' + (x.rev ? '（反向 題：分析 時 5 − 分數）' : '') + (x.po ? '（只有 後測 問）' : '') + '：' + esc(x.t) + '</li>'; }).join('') + '<li>✏️ 想 對 老師 說 的 話（可以 跳過）</li></ol></div>';
  $('qa').innerHTML = h; }
function csv() { var L = [['號碼', '前測(12題)', '後測(12題)', '進步', '進步%', '前A', '前B', '前C', '前D', '後A', '後B', '後C', '後D', '前動機', '後動機'].concat(TSV.filter(function (x) { return !x.off; }).map(function (x) { return '前_' + x.d; }), TSV.filter(function (x) { return !x.off; }).map(function (x) { return '後_' + x.d; }), ['前_想說', '後_想說', '練習次數(前測➜後測)', '練習分鐘(前測➜後測)', '第二次後測(12題)', '第二次A', '第二次B', '第二次C', '第二次D', '第二次後測－第一次後測'])];
  var C = (window.__R || {}).C || {}, ids = Object.keys(DT).concat(Object.keys(DQ)).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
  ids.forEach(function (i) { var a = (C[i] || {}).pre || {}, b = (C[i] || {}).post || {}, qa2 = (DQ[i] || {}).pre || {}, qb = (DQ[i] || {}).post || {}, d = a.tot != null && b.tot != null ? b.tot - a.tot : '';
    L.push([i, a.tot, b.tot, d, d === '' || !a.tot ? '' : Math.round(d / a.tot * 1000) / 10, a.A, a.B, a.C, a.D, b.A, b.B, b.C, b.D, mot(qa2.a), mot(qb.a)].concat(TSV.filter(function (x) { return !x.off; }).map(function (x) { return svv(x, qa2.a || {}); }), TSV.filter(function (x) { return !x.off; }).map(function (x) { return svv(x, qb.a || {}); }), [qa2.o || '', qb.o || ''], (function () { if (typeof prOf !== 'function' || !PR.rows || !DT[i] || !DT[i].pre) return ['', '']; var o = prOf(i); return [o.n, o.min]; })(), (function () { var c = (C[i] || {}).p2; return c ? [c.tot, c.A, c.B, c.C, c.D, b.tot == null ? '' : Math.round((c.tot - b.tot) * 10) / 10] : ['', '', '', '', '', '']; })())); });
  var s = '﻿' + L.map(function (r) { return r.map(function (v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\n');
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/csv' })); a.download = 'Review2_前後測_問卷_分析.csv'; document.body.appendChild(a); a.click(); a.remove(); return s; }
clsUI(); verUI(); qa(); load();
/* 2026-12-10 第九十五次 老師：⑦「怎麼 算、為什麼 可以 相信」看不懂 ➜ 6 幕 秒懂 動畫（一幕 一件 事；⏸ 暫停、🔁 再 一次、⬅ ➡）*/
(function () {
  var S = [
    ['① 同 一批 學生 比 自己', '<div class="hk"><div class="k"><div class="bar" style="--h:110px"></div>前測</div><div class="k"><div class="bar b" style="--h:160px"></div>後測</div></div>', '只 算 <b>前測、後測 都 有 做</b> 的 人：<br>每 一個 人 跟 <b>自己</b> 比（不是 跟 別人 比）'],
    ['② 進步 % 怎麼 算', '<div class="s hpop" style="font-size:34px">60 分 ➜ 75 分</div><div class="s hpop" style="animation-delay:1s">(75 − 60) ÷ 60 ＝ <b>+25%</b></div>', '進步 了 <b>多少</b> ÷ 原本 <b>幾 分</b>'],
    ['③ p ＜ .05 ＝ 不是 運氣', '<div class="hdots">' + new Array(24).join('<i></i>') + '<i></i></div>', '<b>大部分</b> 的 人 都 進步 ➜ 不太 可能 只是 運氣好<br><small>（p ＜ .05：如果 其實 沒 進步，看到 這 種 結果 的 機會 不到 5%）</small>'],
    ['④ 效果量 dz ＝ 進步 有 多 大', '<div class="hsz"><div class="hpop" style="width:50px;height:50px">小</div><div class="hpop" style="width:80px;height:80px;animation-delay:.6s">中</div><div class="hpop" style="width:120px;height:120px;font-size:28px;animation-delay:1.2s">大</div></div><div class="s">0.2 ＝ 小　0.5 ＝ 中　0.8 ＝ 大</div>', '一班 只有 25 人，p 不一定 顯著 ➜ <b>一起 看 效果量</b>'],
    ['⑤ 問卷 可不可靠：α', '<div class="hq"><span>我 喜歡 英文</span><span>英文 好玩</span><span>想 多 學</span></div><div class="s hpop" style="animation-delay:1s">α 0.70～0.95 ＝ <b>可靠</b></div>', '問 同 一件 事 的 題目，學生 回答 <b>一致</b> ＝ 問卷 可靠'],
    ['⑥ 誠實 說明', '<div class="s hpop" style="font-size:40px">✅ 學生 有 進步</div><div class="s hpop" style="animation-delay:1s;color:#FFB4B4">❓ 不能 說 一定 是 因為 這 一課</div>', '沒有 <b>對照組</b>（沒 上 這 課 的 班），也 可能 是 多 練習、題目 熟了']];
  var i = 0, tm = null, pa = false, E = function (q) { return document.getElementById(q); };
  function show(n) { i = (n + S.length) % S.length; var x = S[i]; E('hwst').innerHTML = '<h3>' + x[0] + '</h3>' + x[1] + '<div class="s">' + x[2] + '</div>'; E('hwn').textContent = (i + 1) + '／' + S.length; clearTimeout(tm); if (!pa && i < S.length - 1) tm = setTimeout(function () { show(i + 1); }, 7000); }
  if (!E('hwst')) return;
  E('hwp').onclick = function () { show(i - 1); }; E('hwx').onclick = function () { show(i + 1); }; E('hwr').onclick = function () { pa = false; E('hwpa').textContent = '⏸ 暫停'; show(0); };
  E('hwpa').onclick = function () { pa = !pa; this.textContent = pa ? '▶ 繼續' : '⏸ 暫停'; if (pa) clearTimeout(tm); else show(i); };
  window.HW95 = { show: show, n: S.length }; show(0);
})();
