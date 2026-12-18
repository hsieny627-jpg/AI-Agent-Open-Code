/* dream/_result_calc.js — 2026-12-18 第一百二十八次：📊 夢想 結果 頁（dream/result.html）的 算法（只寫 ES5；網頁 和 量測 dream/_verify_129.js 用 同 一份）。
 * 統計 函式（avg、sd、paired〔成對 t、Wilcoxon、效果量 dz〕、alpha〔Cronbach α〕、sizeTxt…）不 在 這裡：_result_build.js 從 review2/_result85.js 原封不動 取 出來 接 在 前面
 *   ＝ Review 2 結果 頁 和 夢想 結果 頁 同 一份 統計 程式。
 * 資料（跟 dream/test.html 存 的 一樣）：
 *   DT[號碼] = { pre: {A,B,C,D,tot,ds,ans[12],sec,t}, post: {…} }   ← Firebase rooms/9班/drt
 *   DQ[號碼] = { pre: {a:{題:1～4}, o, t}, post: {…} }               ← Firebase rooms/9班/drq
 * 需要 先 有：TD = {A:{items}, B:{items}}、TSV（問卷 題目）、TFORMA（前測 做 A 卷 的 班）。
 * DRMIN ＝ 5：兩次 都 做 的 人 不到 5 位 ＝ 不 算 檢定（只 列 平均）。 */
var DRMIN = 5;
function drForm(id, ph) { var a = TFORMA.indexOf(String(id).slice(0, 3)) >= 0; return (ph === 'pre') === a ? 'A' : 'B'; }
function drCore(r) { if (!r || r.tot == null || isNaN(+r.tot)) return null; var n = function (v) { return v == null || isNaN(+v) ? null : +v; };
  return { A: n(r.A), B: n(r.B), C: n(r.C), D: n(r.D), tot: +r.tot, ds: +r.ds || 0, sec: +r.sec || 0, t: +r.t || 0 }; }
function drSv(x, a) { var v = a ? a[x.k] : null; v = v == null || isNaN(+v) ? null : +v; return v == null ? null : (x.rev ? 5 - v : v); }   /* 反向 題：5 − 分 */
function drCoreSv() { return TSV.filter(function (x) { return !x.po; }); }
function drMot(a) { var C = drCoreSv(), v = C.map(function (x) { return drSv(x, a); }).filter(function (v) { return v != null; }); return v.length >= Math.ceil(C.length / 2) ? avg(v) : null; }
/* 每 一位 一列（照 號碼 排）*/
function drRows(DT, DQ) { var ids = {}, k; for (k in DT || {}) ids[k] = 1; for (k in DQ || {}) ids[k] = 1;
  return Object.keys(ids).filter(function (i) { return /^[34][0-9]{4}$/.test(i); }).sort().map(function (id) { var t = (DT || {})[id] || {}, q = (DQ || {})[id] || {};
    var o = { id: id, cls: id.slice(0, 3), fa: drForm(id, 'pre'), fb: drForm(id, 'post'), pre: drCore(t.pre), post: drCore(t.post), qa: q.pre ? q.pre.a || {} : null, qb: q.post ? q.post.a || {} : null };
    o.ma = o.qa ? drMot(o.qa) : null; o.mb = o.qb ? drMot(o.qb) : null; o.both = !!(o.pre && o.post); return o; }); }
/* ① 總分、② 四 部分：只 用 兩次 都 做 的 人（成對）*/
function drPair(R, key) { var a = [], b = []; R.forEach(function (r) { if (!r.both) return; var x = r.pre[key], y = r.post[key]; if (x == null || y == null) return; a.push(x); b.push(y); });
  var o = a.length >= 2 ? paired(a, b) : { n: a.length }; if (a.length < 2 && a.length) { o.pre = avg(a); o.post = avg(b); o.md = o.post - o.pre; }
  o.test = o.n >= DRMIN; o.down = o.n >= 2 ? o.n - o.up - o.same : 0; return o; }
/* ④ 每 一題：A 卷、B 卷 分開；選擇題 ＝ 答對 的 比率、打字／錄音 ＝ 平均 得分 比率 */
function drItems(DT) { var S = { A: [], B: [] }; ['A', 'B'].forEach(function (f) { TD[f].items.forEach(function (x, j) { S[f][j] = { j: j, p: x.p, type: x.type, pre: { n: 0, s: 0 }, post: { n: 0, s: 0 } }; }); });
  Object.keys(DT || {}).forEach(function (id) { ['pre', 'post'].forEach(function (ph) { var r = DT[id][ph]; if (!r || !r.ans) return; var f = drForm(id, ph);
    S[f].forEach(function (o, j) { var v = r.ans[j]; if (v == null || isNaN(+v) || +v < 0) return; o[ph].n++; o[ph].s += Math.max(0, Math.min(1, +v)); }); }); });
  ['A', 'B'].forEach(function (f) { S[f].forEach(function (o) { ['pre', 'post'].forEach(function (ph) { o[ph].r = o[ph].n ? o[ph].s / o[ph].n * 100 : null; }); }); }); return S; }
/* ⑤ 問卷：每 題 前 ➜ 後（兩次 都 答 的 人）；po 的 題 只有 後測；動機 平均 成對 檢定；α（核心 題 全 答 的 人）*/
function drSurvey(R) { var out = { items: [], n: 0 }, C = drCoreSv();
  TSV.forEach(function (x) { var a = [], b = [], only = [];
    R.forEach(function (r) { var va = r.qa ? drSv(x, r.qa) : null, vb = r.qb ? drSv(x, r.qb) : null; if (vb != null) only.push(vb); if (va != null && vb != null) { a.push(va); b.push(vb); } });
    out.items.push({ k: x.k, d: x.d, t: x.t, rev: !!x.rev, po: !!x.po, n: x.po ? only.length : a.length, pre: x.po ? null : avg(a), post: x.po ? avg(only) : avg(b) }); });
  var ma = [], mb = []; R.forEach(function (r) { if (r.ma != null && r.mb != null) { ma.push(r.ma); mb.push(r.mb); } });
  out.n = ma.length; out.mot = ma.length >= 2 ? paired(ma, mb) : { n: ma.length, pre: avg(ma), post: avg(mb) }; out.mot.test = out.mot.n >= DRMIN;
  var full = function (key) { var rows = []; R.forEach(function (r) { var q = r[key]; if (!q) return; var v = C.map(function (x) { return drSv(x, q); }); if (v.every(function (y) { return y != null; })) rows.push(v); }); return rows; };
  var ra = full('qa'), rb = full('qb'); out.na = ra.length; out.nb = rb.length; out.alA = ra.length >= DRMIN ? alpha(ra) : null; out.alB = rb.length >= DRMIN ? alpha(rb) : null; return out; }
/* ⑦ CSV（二維 陣列；沒有 姓名）*/
function drCsv(R) { var P = ['A', 'B', 'C', 'D'], n1 = function (v) { return v == null || isNaN(v) ? '' : Math.round(v * 10) / 10; }, n2 = function (v) { return v == null || isNaN(v) ? '' : Math.round(v * 100) / 100; };
  var H = ['號碼', '班級', '前測卷', '後測卷', '前測', '後測', '進步'].concat(P.map(function (p) { return '前' + p; }), P.map(function (p) { return '後' + p; }), ['前動機(1-4)', '後動機(1-4)'],
    TSV.filter(function (x) { return !x.po; }).map(function (x) { return '前_' + x.k; }), TSV.map(function (x) { return '後_' + x.k; }));
  return [H].concat(R.map(function (r) { var a = r.pre || {}, b = r.post || {};
    return [r.id, r.cls, r.pre ? r.fa : '', r.post ? r.fb : '', n1(a.tot), n1(b.tot), r.both ? n1(b.tot - a.tot) : ''].concat(P.map(function (p) { return n1(a[p]); }), P.map(function (p) { return n1(b[p]); }), [n2(r.ma), n2(r.mb)],
      TSV.filter(function (x) { return !x.po; }).map(function (x) { return r.qa && r.qa[x.k] != null ? r.qa[x.k] : ''; }), TSV.map(function (x) { return r.qb && r.qb[x.k] != null ? r.qb[x.k] : ''; })); })); }
if (typeof module !== 'undefined') module.exports = {};
