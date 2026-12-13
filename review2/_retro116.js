/* review2/_retro116.js — 2026-12-13 第一百一十六次（老師 Q3 甲）
 * result.html ⑧：
 *  ① 🔁 回顧 問卷（retro.html，Howard 1980 then-test）：rooms/9班/r2rt/號碼 {b:以前, a:現在}；反向 題 5−分；每 題＋總平均 成對 t、Wilcoxon、dz。
 *  ② 🆚 第一次 vs 最近 一次：成績 伺服器（老師 密碼，PR 同 一套）題組 g4gm_r2-x25（25 題）、-ty（打字）、-sp（錄音）每 人 最早 一筆 vs 最晚 一筆（要 2 筆 以上）。
 *  ③ 📄 一鍵 Word 報告：HTML 存成 .doc（Word 直接 打得開），內容 ＝ 前後測（② 那 一套）＋回顧 問卷＋第一次 vs 最近＋每 一位 的 長條 圖。
 *  只寫 ES5。 */
var RTD = {}, FL = { rows: null };
var FLSET = [['g4gm_r2-x25', '🏁 25 題 闖關'], ['g4gm_r2-ty', '⌨️ 打字'], ['g4gm_r2-sp', '🎤 錄音 發音']];
function rtItems() { return (window.TSV || []).filter(function (x) { return !x.off && !x.po; }); }
function rtVal(x, v) { v = +v; if (!v) return null; return x.rev ? 5 - v : v; }
function rtCalc() { var its = rtItems(), ids = Object.keys(RTD).sort(), per = [], rows = [];
  its.forEach(function (x) { var b = [], a = []; ids.forEach(function (i) { var r = RTD[i] || {}, u = rtVal(x, (r.b || {})[x.k]), w = rtVal(x, (r.a || {})[x.k]); if (u != null && w != null) { b.push(u); a.push(w); } }); per.push({ x: x, o: paired(b, a) }); });
  ids.forEach(function (i) { var r = RTD[i] || {}, b = [], a = []; its.forEach(function (x) { var u = rtVal(x, (r.b || {})[x.k]), w = rtVal(x, (r.a || {})[x.k]); if (u != null && w != null) { b.push(u); a.push(w); } }); if (b.length) rows.push({ id: i, b: avg(b), a: avg(a) }); });
  var T = paired(rows.map(function (r) { return r.b; }), rows.map(function (r) { return r.a; })); return { per: per, rows: rows, T: T }; }
function rtBar(v, mx, c) { return '<span class="rtb" style="display:inline-block;height:18px;width:' + Math.max(2, Math.round(v / mx * 160)) + 'px;background:' + c + ';border-radius:4px;vertical-align:middle"></span> ' + f1(v); }
function rtLine(o, unit) { if (!o || o.n < 2) return '<span class="gy">人數 不夠（要 2 人 以上）</span>'; return '平均 ' + f1(o.pre) + ' ➜ <b>' + f1(o.post) + '</b> ' + unit + '（' + (o.md > 0 ? '+' : '') + f2(o.md) + '）　' + sigTxt(o) + '　效果量 dz ＝ ' + (o.dz === Infinity ? '∞' : f2(o.dz)) + '（' + sizeTxt(o.dz) + '）'; }
function rtPaint() { var e = $('rt'); if (!e) return; var R = rtCalc(), h = '';
  h += '<h3>① 🔁 回顧 問卷：學生 覺得「以前 ➜ 現在」（1～4 分，反向 題 已 轉）</h3>';
  if (!R.rows.length) { h += '<div class="vd">還 沒有 學生 做 回顧 問卷。網址：<b>https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/retro.html</b>（要 先 在 老師 專區 把 這 班 開 成〔🔁 作品＋回顧 問卷〕）</div>'; }
  else { h += '<div class="vd"><div class="big">' + R.rows.length + ' 位 做 了</div>' + rtLine(R.T, '分') + '</div><div class="tbw"><table class="prt"><thead><tr><th>題目</th><th>⏪ 以前</th><th>⏩ 現在</th><th>結果</th></tr></thead><tbody>';
    R.per.forEach(function (p) { var o = p.o; h += '<tr><td style="text-align:left">' + esc(p.x.t) + (p.x.rev ? ' <span class="pp">反向</span>' : '') + '</td><td>' + (o.n ? rtBar(o.pre || 0, 4, '#7F8CC9') : '—') + '</td><td>' + (o.n ? rtBar(o.post || 0, 4, '#2BCB6C') : '—') + '</td><td>' + (o.n >= 2 && o.p != null ? (o.p < 0.05 && o.md > 0 ? '✅ 顯著' : '➖') + ' dz ' + (o.dz === Infinity ? '∞' : f2(o.dz)) : '—') + '</td></tr>'; });
    h += '</tbody></table></div><div class="note">⚠ 回顧 問卷 是「現在 回想 以前」，學生 可能 想 讓 老師 高興 而 把 以前 打 低（Howard 1980 提醒），所以 要 跟 ② 真的 成績 一起 看。</div>'; }
  e.innerHTML = h; flPaint(); }
/* ② 第一次 vs 最近 一次 */
function flParse(j) { var C = {}; (j.cols || []).forEach(function (k, i) { C[k] = i; }); var out = [];
  (j.rows || []).forEach(function (r) { var c = function (k) { return r[C[k]]; }, set = String(c('題組') || ''); if (!FLSET.some(function (s) { return s[0] === set; })) return;
    var x = c('作廢'); if (x === true || /^(TRUE|✔|v|作廢)$/i.test(String(x))) return; if (/⏸/.test(String(c('題組名稱') || ''))) return;
    var id = String(c('5碼')).replace(/\D/g, ''); while (id.length < 5 && id.length) id = '0' + id; if (!id) return;
    var sc = +c('總分百分制'); if (!(sc >= 0) || c('總分百分制') === '' || c('總分百分制') == null) sc = +c('正確率'); if (!(sc >= 0)) return; if (sc <= 1 && sc > 0 && String(c('正確率')).indexOf('.') >= 0) sc *= 100;
    out.push({ id: id, t: typeof r[0] === 'number' ? r[0] : Date.parse(r[0]), set: set, s: sc }); }); return out; }
function flLoad(ask) { var p = prPw(); if (!p && ask) { p = prompt('👩‍🏫 老師 密碼（只 在 這 台 電腦）') || ''; if (p) try { sessionStorage.setItem('tpw', p); } catch (e) {} }
  if (!p) { FL.st = 'need'; flPaint(); return; } var u = String(window.SCORE_URL || '').trim(); if (!u) { FL.st = 'nourl'; flPaint(); return; }
  if (window.__FLJ) { FL.rows = flParse(window.__FLJ); FL.st = 'ok'; flPaint(); return; }
  FL.st = 'load'; flPaint();
  fetch(u, { method: 'POST', body: JSON.stringify({ a: 'teacher', pw: p }) }).then(function (r) { return r.json(); }).then(function (j) { if (!j || j.err) { FL.st = j && j.err === 'pw' ? 'pw' : 'net'; flPaint(); return; } FL.rows = flParse(j); FL.st = 'ok'; flPaint(); }, function () { FL.st = 'net'; flPaint(); }); }
function flCalc() { var cls = (window.SEL || []).slice(), out = []; if (!FL.rows) return out;
  FLSET.forEach(function (S) { var by = {}; FL.rows.forEach(function (r) { if (r.set !== S[0] || cls.indexOf(r.id.slice(0, 3)) < 0) return; (by[r.id] = by[r.id] || []).push(r); });
    var who = [], f = [], l = []; Object.keys(by).sort().forEach(function (i) { var L = by[i].sort(function (a, b) { return a.t - b.t; }); if (L.length < 2) return; who.push({ id: i, f: L[0].s, l: L[L.length - 1].s, n: L.length }); f.push(L[0].s); l.push(L[L.length - 1].s); });
    out.push({ k: S[0], nm: S[1], who: who, o: paired(f, l) }); }); return out; }
function flPaint() { var e = $('fl'); if (!e) return; var h = '<h3>② 🆚 第一次 vs 最近 一次（同 一個 人、做 過 2 次 以上）</h3>';
  if (FL.st !== 'ok') { var m = { need: '🔑 要 老師 密碼 才 讀得到（登入 過 老師看板 就 不用 再 打）', pw: '❌ 密碼 不對', nourl: '成績 系統 沒有 設定', net: '📶 連不上 成績 系統', load: '📶 讀取 中…' }[FL.st] || '📶 讀取 中…'; e.innerHTML = h + '<div class="vd">' + m + '</div><button class="dl prb" onclick="flLoad(1)">🔑 讀 成績</button>'; return; }
  flCalc().forEach(function (G) { h += '<div class="vd"><div class="big">' + G.nm + '：' + G.who.length + ' 位</div>' + rtLine(G.o, '分') + '</div>'; });
  h += '<div class="note">一位 學生 做 了 好幾 次，拿 <b>第一次</b> 和 <b>最近 一次</b> 比；只 做 1 次 的 不 算。⚠ 沒有 對照組、也 可能 是 題目 做 熟 了，只 能 說「有 進步」。</div>'; e.innerHTML = h; }
/* ③ 一鍵 Word 報告 */
function rtWord() { var R = rtCalc(), F = flCalc(), cls = (window.SEL || []).join('、'), C = (window.__R || {}).C || {}, d = new Date();
  var st = 'body{font-family:"標楷體","DFKai-SB","Microsoft JhengHei",sans-serif;font-size:14pt}h1{font-size:22pt}h2{font-size:17pt;color:#1C3C8C;border-bottom:2px solid #1C3C8C}table{border-collapse:collapse;margin:6pt 0}td,th{border:1px solid #888;padding:3pt 7pt;font-size:12pt}th{background:#E8EEFF}.b{display:inline-block;height:10pt}';
  var bar = function (v, c) { return '<span class="b" style="width:' + Math.max(2, Math.round((v || 0) * 1.6)) + 'pt;background:' + c + '">&nbsp;</span> ' + f1(v); };
  var line = function (o) { return !o || o.n < 2 ? '人數 不夠（要 2 人 以上）' : 'n ＝ ' + o.n + '，平均 ' + f1(o.pre) + ' ➜ ' + f1(o.post) + '（差 ' + (o.md > 0 ? '+' : '') + f2(o.md) + '）' + (o.t != null ? '，t(' + o.df + ') ＝ ' + f2(o.t) : '') + (o.p != null ? '，p ＝ ' + (o.p < 0.001 ? '< .001' : f2(o.p)) : '') + (o.wp != null ? '，Wilcoxon p ＝ ' + f2(o.wp) : '') + '，dz ＝ ' + (o.dz === Infinity ? '∞' : f2(o.dz)) + '（' + sizeTxt(o.dz) + '）'; };
  var h = '<h1>Review 2「About My Pet」學習 成效 報告</h1><p>班級：' + esc(cls || '（沒有 選）') + '　產生 時間：' + d.toLocaleString() + '</p>';
  var pp = Object.keys(C).filter(function (i) { return C[i].pre && C[i].post && !(window.isA && isA(i)); }).sort(), T = paired(pp.map(function (i) { return C[i].pre.tot; }), pp.map(function (i) { return C[i].post.tot; }));
  h += '<h2>一、前測 ➜ 後測（同構 平行 題，100 分）</h2><p>' + line(T) + '</p>';
  if (pp.length) { h += '<table><tr><th>號碼</th><th>前測</th><th>後測</th><th>進步</th></tr>' + pp.map(function (i) { var a = C[i].pre.tot, b = C[i].post.tot; return '<tr><td>' + esc(i) + '</td><td>' + bar(a, '#9AA6D8') + '</td><td>' + bar(b, '#2BCB6C') + '</td><td>' + (b - a > 0 ? '+' : '') + f1(b - a) + '</td></tr>'; }).join('') + '</table>'; }
  h += '<h2>二、第一次 vs 最近 一次</h2>'; if (!FL.rows) h += '<p>（沒有 讀到 成績：請 先 在 頁面 上 按〔🔑 讀 成績〕）</p>';
  F.forEach(function (G) { h += '<h3>' + G.nm.replace(/^\S+ /, '') + '</h3><p>' + line(G.o) + '</p>'; if (G.who.length) h += '<table><tr><th>號碼</th><th>第一次</th><th>最近 一次</th><th>次數</th></tr>' + G.who.map(function (w) { return '<tr><td>' + esc(w.id) + '</td><td>' + bar(w.f, '#9AA6D8') + '</td><td>' + bar(w.l, '#2BCB6C') + '</td><td>' + w.n + '</td></tr>'; }).join('') + '</table>'; });
  h += '<h2>三、回顧 問卷（以前 ➜ 現在，1～4 分）</h2><p>總平均：' + line(R.T) + '</p>';
  if (R.rows.length) { h += '<table><tr><th>題目</th><th>以前</th><th>現在</th><th>dz</th></tr>' + R.per.map(function (p) { return '<tr><td>' + esc(p.x.t) + (p.x.rev ? '（反向）' : '') + '</td><td>' + f2(p.o.pre) + '</td><td>' + f2(p.o.post) + '</td><td>' + (p.o.dz == null ? '—' : p.o.dz === Infinity ? '∞' : f2(p.o.dz)) + '</td></tr>'; }).join('') + '</table>';
    h += '<table><tr><th>號碼</th><th>以前</th><th>現在</th></tr>' + R.rows.map(function (r) { return '<tr><td>' + esc(r.id) + '</td><td>' + bar(r.b * 25, '#9AA6D8') + '</td><td>' + bar(r.a * 25, '#2BCB6C') + '</td></tr>'; }).join('') + '</table><p>（長條 ＝ 分數 ✕ 25，4 分 ＝ 滿）</p>'; }
  h += '<h2>四、方法 與 限制</h2><p>成對 t 檢定 與 Wilcoxon 符號 等級 檢定（Wilcoxon, 1945, https://doi.org/10.2307/3001968）；效果量 Cohen dz（Lakens, 2013, https://doi.org/10.3389/fpsyg.2013.00863）；回顧 問卷 ＝ then-test（Howard, 1980, Evaluation Review 4(1) 93–106, https://doi.org/10.1177/0193841X8000400105（沒有 打開 原文 核對））。'
    + '沒有 對照組，只 能 說「學生 有 進步」，不能 說 一定 是 這 個 單元 造成；回顧 問卷 可能 有「讓 老師 高興」的 偏誤，要 和 真實 成績 一起 看。報告 只 有 班級＋號碼，沒有 姓名。</p>';
  var doc = '﻿<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Review 2 報告</title><style>' + st + '</style></head><body>' + h + '</body></html>';
  window.__RTDOC = doc; if (window.__RTNODL) return doc;
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([doc], { type: 'application/msword' })); a.download = 'Review2_報告_' + (cls || '全部').replace(/、/g, '_') + '.doc'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500); return doc; }
/* 跟 班級 一起 讀 r2rt（換 班 ＝ load 重新 讀）*/
var RS = [];
function rtStart() { RS.forEach(function (f) { try { f(); } catch (e) {} }); RS = []; RTD = {}; var got = {};
  if (window.__RTNOFB || !window.LDB || !LDB.on() || !(SEL || []).length) { rtPaint(); return; }
  SEL.forEach(function (c) { RS.push(LDB.poll('rooms/9' + c + '/r2rt', 15000, function (v) { got[c] = v || {}; RTD = {}; SEL.forEach(function (c2) { var g = got[c2] || {}; Object.keys(g).forEach(function (k) { RTD[k] = g[k]; }); }); rtPaint(); })); }); rtPaint(); }
(function () { var l0 = window.load; if (typeof l0 === 'function') window.load = function () { var r = l0.apply(this, arguments); rtStart(); return r; }; })();
(function () { var p0 = window.paint; if (typeof p0 === 'function') window.paint = function () { var r = p0.apply(this, arguments); try { rtPaint(); } catch (e) {} return r; }; })();
setTimeout(function () { flLoad(0); rtStart(); }, 400);
