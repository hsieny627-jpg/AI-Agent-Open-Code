/* dream/_result_ui.js — 2026-12-18 第一百二十八次：📊 夢想 結果 頁 的 畫面（只寫 ES5；_result_build.js 接 在 統計 函式＋_result_calc.js 後面）。
 * 只有 登入 過 老師看板 的 電腦（localStorage t25ok）打得開；量測 window.__DROPEN。沒有 姓名（只有 班級＋號碼）。
 * 讀 Firebase rooms/9班/drt、drq（每 20 秒 再 讀 一次）；只 讀，不 寫。 */
var CLS = DRCLS, SEL = [], DT = {}, DQ = {}, TABN = 1, STOPS = [], ROWS = [], GOT = 0;
try { SEL = JSON.parse(localStorage.getItem('drrcls') || '[]') || []; } catch (e) { SEL = []; }
function $(q) { return document.getElementById(q); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function ok() { try { return !!window.__DROPEN || +localStorage.getItem('t25ok') > Date.now(); } catch (e) { return false; } }
function pv(p) { return p == null ? '' : p < 0.001 ? 'p < .001' : 'p = ' + p.toFixed(3).replace(/^0/, ''); }
function sg(v, u) { return v == null || isNaN(v) ? '—' : (v > 0 ? '＋' : v < 0 ? '－' : '') + f1(Math.abs(v)) + (u || ''); }
function col(v, max) { if (v == null) return '#5B6478'; var r = v / max * 100; return r >= 80 ? '#1F9D57' : r >= 60 ? '#C9A100' : '#C0392B'; }
var TABS = [[1, '① 📈 前測 ➜ 後測'], [2, '② 👂📖⌨️🎤 聽 讀 打 說'], [3, '③ 👤 每 一位'], [4, '④ 📝 每 一題'], [5, '⑤ 😊 問卷'], [6, '⑥ ❓ 怎麼 算'], [7, '⑦ ⬇ 下載 CSV']];
var PN = { A: ['👂', '聽'], B: ['📖', '讀'], C: ['⌨️', '打'], D: ['🎤', '說'] };
function clsUI() { var h = ''; [3, 4].forEach(function (g) { h += '<span class="gl">' + (g === 3 ? '三' : '四') + '年級</span>'; CLS[g].forEach(function (c) { h += '<button data-cls="' + c + '" class="' + (SEL.indexOf(c) >= 0 ? 'on' : '') + '">' + c + '<small>前測 ' + drForm(c + '01', 'pre') + ' 卷</small></button>'; }); });
  $('cls').innerHTML = h; }
function tabUI() { $('tabs').innerHTML = TABS.map(function (t) { return '<button data-tab="' + t[0] + '" class="' + (TABN === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join(''); }
function load() { STOPS.forEach(function (f) { f(); }); STOPS = []; DT = {}; DQ = {}; GOT = 0; var st = $('st');
  try { localStorage.setItem('drrcls', JSON.stringify(SEL)); } catch (e) {}
  if (!SEL.length) { st.textContent = '👆 先 點 一班（可以 點 好幾 班，合 起來 算）'; paint(); return; }
  if (!(window.LDB && LDB.on())) { st.textContent = '📶 雲端 資料庫 沒有 開（live/fb.js），讀不到'; paint(); return; }
  st.textContent = '📶 讀取 中…'; var per = {};
  SEL.forEach(function (c) { per[c] = {}; ['drt', 'drq'].forEach(function (k) { STOPS.push(LDB.poll('rooms/9' + c + '/' + k, 20000, function (v) { per[c][k] = v || {}; DT = {}; DQ = {};
    SEL.forEach(function (x) { var o = per[x] || {}, i; for (i in o.drt || {}) DT[i] = o.drt[i]; for (i in o.drq || {}) DQ[i] = o.drq[i]; });
    GOT = SEL.filter(function (x) { return per[x] && per[x].drt && per[x].drq; }).length; var d = new Date();
    st.textContent = GOT >= SEL.length ? '✅ ' + SEL.join('、') + ' 班 讀 好 了（' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2) + '；每 20 秒 自動 更新）' : '📶 讀取 中…'; paint(); })); }); }); }
function bar2(lab, a, b, max, unit) { var w = function (v) { return v == null ? 0 : Math.max(0, Math.min(100, v / max * 100)); };
  return '<div class="b2"><div class="bl">' + lab + '</div><div class="bt"><div class="br"><span>前測</span><i class="pa" style="width:' + w(a) + '%"></i><b>' + f1(a) + (unit || '') + '</b></div><div class="br"><span>後測</span><i class="pb" style="width:' + w(b) + '%"></i><b>' + f1(b) + (unit || '') + '</b></div></div><div class="bd ' + (b - a > 0 ? 'up' : b - a < 0 ? 'dn' : '') + '">' + (a == null || b == null ? '—' : sg(b - a)) + '</div></div>'; }
function few(n) { return '<div class="vd gy">⚠ 兩次 都 做 的 人 只有 <b>' + n + '</b> 位（不到 ' + DRMIN + ' 位）：<b>只 列 平均，不 算 檢定</b>。人 太 少 的 時候，檢定 的 結果 很 容易 是 碰巧，所以 這裡 不 給。</div>'; }
function testBox(o, unit) { if (!o.test) return few(o.n);
  var h = '<div class="vd ' + (o.p < 0.05 ? (o.md > 0 ? 'ok' : 'dn') : 'gy') + '">' + (o.p == null ? '每 一位 的 進步 都 一樣，算不出 檢定' : o.p < 0.05 ? (o.md > 0 ? '✅ 進步 達到 統計 顯著（' + pv(o.p) + '）：不 太 像 是 碰巧' : '⚠ 顯著 下降（' + pv(o.p) + '）') : '➖ 還 沒有 達到 統計 顯著（' + pv(o.p) + '）：這 個 差距 有 可能 是 碰巧') + '</div>';
  h += '<table class="tb"><tr><th>項目</th><th>數字</th><th>白話</th></tr>' +
    '<tr><td>成對 t 檢定</td><td>' + (o.t == null ? '—' : 't(' + o.df + ') = ' + f2(o.t) + '，' + pv(o.p)) + '</td><td>同 一批 人 前後 比；p 小於 .05 ＝ 不 太 像 碰巧</td></tr>' +
    '<tr><td>Wilcoxon 符號 等級</td><td>' + (o.wz == null ? '有 變化 的 人 不到 6 位，不 算' : 'z = ' + f2(o.wz) + '，' + pv(o.wp) + '（' + o.wn + ' 位 有 變化）') + '</td><td>不 假設 分數 是 常態 的 保險 檢定（常態 近似）</td></tr>' +
    '<tr><td>效果量 dz</td><td>' + (o.dz == null || !isFinite(o.dz) ? '—' : f2(o.dz) + '（' + sizeTxt(o.dz) + '）') + '</td><td>進步 平均 ÷ 進步 的 標準差；0.2 小、0.5 中、0.8 大 只是 慣用 的 參考 線</td></tr>' +
    '<tr><td>進步 的 95% 信賴 區間</td><td>' + (o.ci ? f1(o.ci[0]) + ' ～ ' + f1(o.ci[1]) + (unit || '') : '—') + '</td><td>區間 沒有 包含 0 ＝ 跟 上面 的 p 小於 .05 同 一件 事</td></tr></table>'; return h; }
function p1() { var o = drPair(ROWS, 'tot'), nPre = ROWS.filter(function (r) { return r.pre; }).length, nPost = ROWS.filter(function (r) { return r.post; }).length;
  var h = '<h2>① 📈 前測 ➜ 後測 <small>（100 分；只 算 兩次 都 做 的 人）</small></h2><div class="tiles"><div><b>' + nPre + '</b>📝 做 了 前測</div><div><b>' + nPost + '</b>📝 做 了 後測</div><div><b>' + o.n + '</b>👥 兩次 都 做（下面 只 算 這些 人）</div></div>';
  if (!o.n) return h + '<div class="vd gy">還 沒有 人 兩次 都 做。學生 做完 後測，這裡 會 自己 更新。</div>';
  h += '<div class="tiles"><div><b>' + f1(o.pre) + '</b>前測 平均</div><div><b>' + f1(o.post) + '</b>後測 平均</div><div><b class="' + (o.md > 0 ? 'up' : o.md < 0 ? 'dn' : '') + '">' + sg(o.md, ' 分') + '</b>平均 進步</div><div><b class="' + (o.md > 0 ? 'up' : o.md < 0 ? 'dn' : '') + '">' + (o.pct == null ? '—' : sg(o.pct, '%')) + '</b>進步 百分率（進步 ÷ 前測）</div></div>' +
    bar2('總分', o.pre, o.post, 100, ' 分');
  if (o.n >= 2) h += '<div class="cnt">📈 進步 <b class="up">' + o.up + '</b> 位　➖ 一樣 <b>' + o.same + '</b> 位　📉 退步 <b class="dn">' + o.down + '</b> 位</div>';
  return h + testBox(o, ' 分') + '<p class="nt">⚠ 沒有 對照 班：進步 裡面 包含「上課 學到 的」和「第二次 考 比較 熟」兩種，分不開。詳細 ➜〔⑥ ❓ 怎麼 算〕</p>'; }
function p2() { var h = '<h2>② 聽 讀 打 說 <small>（每 一部分 25 分；只 算 兩次 都 做 的 人）</small></h2>', any = 0;
  ['A', 'B', 'C', 'D'].forEach(function (k) { var o = drPair(ROWS, k); if (!o.n) return; any = 1;
    h += bar2(PN[k][0] + ' ' + PN[k][1] + '（' + o.n + ' 位）', o.pre, o.post, 25, '') + (o.test ? '<div class="mini">' + (o.t == null ? '' : 't(' + o.df + ') = ' + f2(o.t) + '，' + pv(o.p) + '，dz = ' + (isFinite(o.dz) ? f2(o.dz) : '—') + '（' + sizeTxt(o.dz) + '）') + '</div>' : ''); });
  if (!any) return h + '<div class="vd gy">還 沒有 人 兩次 都 做。</div>';
  var n = drPair(ROWS, 'tot').n; return h + (n < DRMIN ? few(n) : '') + '<p class="nt">🎤 說 ＝ 電腦 評分（發音 80％＋語調 20％）。平板 不能 錄音 的 人 沒有「說」的 分數，他 的 總分 用 聽＋讀＋打 換算。四 個 部分 各 做 一次 檢定 ＝ 4 次，其中 有 一個 剛好 顯著 的 機會 比較 大，請 以 ① 的 總分 為主。</p>'; }
/* 2026-12-19 第一百三十次（老師：只有 班級＋座號，為何 沒有 姓名？）：跟 Review 2 老師 專區 同 一個 做法 ➜ 這 台 電腦 登入 過 老師看板 ＝ 自動 有 姓名；
 * 沒有 ＝ 按〔👩‍🏫 顯示 姓名〕打 老師 密碼。姓名 只 在 這 台 電腦 的 記憶體，不 存、不 送 到 別 的 地方。量測：window.__DRNM = {40601:'王小明'} */
var NM = window.__DRNM || {};
function nmOf(id) { return NM[id] ? ' <span class="nm130">' + esc(NM[id]) + '</span>' : ''; }
function savedPw() { try { var p = sessionStorage.getItem('tpw'); if (p) return p; var o = JSON.parse(localStorage.getItem('tpw7') || 'null'); if (o && o.p && o.x > Date.now()) return o.p; } catch (e) {} return ''; }
function nmBtn() { var b = $('nmb'); if (!b) return; var on = Object.keys(NM).length > 0; b.classList.toggle('hot', on); b.textContent = on ? '✅ 姓名 已經 顯示' : '👩‍🏫 顯示 姓名'; }
function names(ask) { var p = savedPw(); if (!p && ask) p = prompt('👩‍🏫 老師 密碼（顯示 姓名 用；只 在 這 台 電腦）'); if (!p) return; var u = String(window.SCORE_URL || '').trim(); if (!u || !window.fetch) { if (ask) alert('成績 系統 沒有 設定'); return; }
  fetch(u, { method: 'POST', body: JSON.stringify({ a: 'pw', pw: p }) }).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok) { if (ask) alert('❌ 密碼 不對'); return; }
    NM = {}; (j.roster || []).forEach(function (x) { if (x && x[2]) NM[String(x[0]) + (x[1] < 10 ? '0' : '') + x[1]] = String(x[2]); }); nmBtn(); paint(); }, function () { if (ask) alert('📶 連不到 成績 系統'); }); }
function p3() { var h = '<h2>③ 👤 每 一位 <small>（班級＋號碼' + (Object.keys(NM).length ? '＋姓名' : '；要 看 姓名 ＝ 按 最上面〔👩‍🏫 顯示 姓名〕') + '；👆 點 一列 ＝ 這 一位 的 秒懂 報告）</small></h2>';
  if (!ROWS.length) return h + '<div class="vd gy">這 幾 班 還 沒有 資料。</div>';
  h += '<div class="tw"><table class="tb" id="t3"><tr><th>號碼</th><th>前測<br>卷</th><th>前測</th><th>後測</th><th>進步</th><th>👂 聽</th><th>📖 讀</th><th>⌨️ 打</th><th>🎤 說</th><th>😊 動機<br>（1～4）</th></tr>';
  ROWS.forEach(function (r) { var a = r.pre, b = r.post, d = r.both ? b.tot - a.tot : null, pt = function (k) { return (a && a[k] != null ? f1(a[k]) : '—') + ' ➜ ' + (b && b[k] != null ? f1(b[k]) : '—'); };
    h += '<tr data-stu="' + r.id + '"><td><b class="cid">' + r.cls + '</b>' + r.id.slice(3) + nmOf(r.id) + '</td><td>' + (a || b ? r.fa : '—') + '</td><td>' + (a ? '<b class="bd2" style="background:' + col(a.tot, 100) + '">' + f1(a.tot) + '</b>' : '<span class="gyt">沒 做</span>') + '</td><td>' + (b ? '<b class="bd2" style="background:' + col(b.tot, 100) + '">' + f1(b.tot) + '</b>' : '<span class="gyt">沒 做</span>') + '</td><td class="' + (d > 0 ? 'up' : d < 0 ? 'dn' : '') + '">' + (d == null ? '—' : sg(d)) + '</td><td>' + pt('A') + '</td><td>' + pt('B') + '</td><td>' + pt('C') + '</td><td>' + pt('D') + '</td><td>' + (r.ma == null ? '—' : f2(r.ma)) + ' ➜ ' + (r.mb == null ? '—' : f2(r.mb)) + '</td></tr>'; });
  return h + '</table></div>'; }
function qLab(x) { return x.type === 'lw' ? '🎧 聽 職業 ➜ 選 照片：<span class="en">' + esc(x.au) + '</span>' : x.type === 'ls' ? '🎧 聽 整句 ➜ 選 圖：<span class="en">' + esc(x.au) + '</span>' : x.type === 'rd' ? '📖 讀 短文：<span class="en">' + esc(x.q) + '</span>' : x.type === 'wz' ? '⌨️ 看 中文 打 整句：<span class="en">' + esc(x.ans) + '</span>' : '🎤 錄音：<span class="en">' + esc(x.s) + '</span>'; }
function p4() { var S = drItems(DT), h = '<h2>④ 📝 每 一題 <small>（A 卷、B 卷 分開；選擇題 ＝ 答對 的 人 ％，打字、錄音 ＝ 平均 得分 ％）</small></h2>';
  ['A', 'B'].forEach(function (f) { h += '<h3>' + f + ' 卷 <small>（前測 做 ' + f + ' 卷 的 班：' + (f === 'A' ? TFORMA.join('、') : '其他 班') + '；後測 做 ' + f + ' 卷 的 班：' + (f === 'A' ? '其他 班' : TFORMA.join('、')) + '）</small></h3><div class="tw"><table class="tb t4" data-form="' + f + '"><tr><th>題</th><th>配分</th><th>題目</th><th>前測 答對率</th><th>後測 答對率</th></tr>';
    S[f].forEach(function (o, j) { var x = TD[f].items[j], c = function (ph) { var v = o[ph]; return v.n ? '<b class="bd2" style="background:' + col(v.r, 100) + '">' + Math.round(v.r) + '%</b><small>' + v.n + ' 位</small>' : '<span class="gyt">—</span>'; };
      h += '<tr><td>' + (j + 1) + '</td><td>' + x.pts + '</td><td class="l">' + qLab(x) + '</td><td>' + c('pre') + '</td><td>' + c('post') + '</td></tr>'; }); h += '</table></div>'; });
  return h + '<p class="nt">⚠ 同 一班 前測、後測 做 的 是 不同 的 卷（防 背 答案），所以 同 一題 的「前測」和「後測」是 <b>不同 班 的 學生</b>，不能 直接 當成 進步；這 張 表 用 來 看「哪 一題 最 難」。</p>'; }
function faces(v) { return v == null ? '—' : f2(v); }
function p5() { var S = drSurvey(ROWS), h = '<h2>⑤ 😊 問卷 <small>（四點 量表 1～4，分數 愈 高 愈 正向；反向 題 已經 轉 成 5 − 分）</small></h2>';
  if (!S.na && !S.nb) return h + '<div class="vd gy">這 幾 班 還 沒有 問卷。</div>';
  var m = S.mot; h += '<div class="tiles"><div><b>' + S.na + '</b>前測 問卷（核心 題 全 答）</div><div><b>' + S.nb + '</b>後測 問卷</div><div><b>' + m.n + '</b>兩次 都 答</div></div>';
  if (m.n) h += bar2('😊 動機 平均（核心 ' + drCoreSv().length + ' 題）', m.pre, m.post, 4, '') + (m.n >= 2 ? testBox(m, '') : few(m.n));
  h += '<div class="tw"><table class="tb" id="t5"><tr><th>題目</th><th>人數</th><th>前測</th><th>後測</th><th>變化</th></tr>';
  S.items.forEach(function (x) { var d = x.pre == null || x.post == null ? null : x.post - x.pre;
    h += '<tr><td class="l">' + esc(x.t) + (x.rev ? ' <span class="tg">反向 題（已 轉）</span>' : '') + (x.po ? ' <span class="tg b">只有 後測 問</span>' : '') + '</td><td>' + x.n + '</td><td>' + (x.po ? '—' : faces(x.pre)) + '</td><td>' + faces(x.post) + '</td><td class="' + (d > 0 ? 'up' : d < 0 ? 'dn' : '') + '">' + (d == null ? '—' : sg(Math.round(d * 100) / 100)) + '</td></tr>'; });
  h += '</table></div><div class="vd gy">🧪 Cronbach α（核心 ' + drCoreSv().length + ' 題 一致 不 一致）：前測 <b id="alA">' + (S.alA == null ? '人數 不到 ' + DRMIN + ' 位，不 算' : f2(S.alA)) + '</b>　後測 <b id="alB">' + (S.alB == null ? '人數 不到 ' + DRMIN + ' 位，不 算' : f2(S.alB)) + '</b></div>';
  return h + '<p class="nt">問卷 是 學生 自己 填 的 感覺，不 是 能力；有 些 學生 會 想 讓 老師 開心 而 填 高 一點。每 一題 的 變化 只 列 平均、不 另外 做 檢定（題數 多，一題 一題 檢定 容易 碰巧 顯著）。</p>'; }
function p6() { return '<h2>⑥ ❓ 怎麼 算 的＋誠實 說明</h2><div class="how">' +
  '<div><b>誰 算 進去</b>只 算 <u>前測、後測 兩次 都 做</u> 的 人（成對 比較）；只 做 一次 的 人 列 在〔③ 每 一位〕，不 算 進 進步。</div>' +
  '<div><b>分數</b>12 題 100 分：👂 聽 25、📖 讀 25、⌨️ 打 25、🎤 說 25。平板 不能 錄音 ＝ 用 聽＋讀＋打 換算 成 100 分。</div>' +
  '<div><b>A 卷／B 卷</b>' + TFORMA.join('、') + ' 班 前測 A 卷、後測 B 卷；其他 班 對調。兩 份 題型、配分 一樣、答案 不 重複。<u>兩 份 的 難度 沒有 用 統計 校正 過</u>，所以 一班 單獨 看 的 進步 可能 混 了「兩 份 卷 難度 不同」；兩種 順序 的 班 合 起來 看 比較 公平。</div>' +
  '<div><b>進步 百分率</b>（後測 平均 − 前測 平均）÷ 前測 平均。前測 很 低 的 時候 這個 數字 會 很 大，請 一起 看「進步 幾 分」。</div>' +
  '<div><b>成對 t 檢定</b>每 一位 的 進步（後 − 前）平均 ÷（進步 的 標準差 ÷ √人數）。p 小於 .05 ＝ 如果 其實 沒有 進步，很 難 碰巧 出現 這麼 大 的 差距。</div>' +
  '<div><b>Wilcoxon 符號 等級 檢定</b>把 進步 的 大小 排 名次 再 比，不 需要 分數 是 常態 分布；有 變化 的 人 6 位 以上 才 算（常態 近似＋連續 校正）。</div>' +
  '<div><b>效果量 dz</b>進步 平均 ÷ 進步 的 標準差。它 說 的 是「進步 有 多 大」，p 說 的 是「像 不 像 碰巧」，兩個 不 一樣。</div>' +
  '<div><b>人數 門檻</b>兩次 都 做 的 人 不到 ' + DRMIN + ' 位 ＝ 不 算 任何 檢定、不 算 α，只 列 平均。</div>' +
  '<div><b>問卷</b>四點 量表（1～4）；反向 題 先 轉（5 − 分）；動機 平均 ＝ 核心 題 的 平均（至少 答 一半 才 算）。Cronbach α ＝ 這 幾 題 是 不 是 量 同 一件 事。</div>' +
  '<div class="warn"><b>⚠ 這 個 結果 不能 證明 什麼</b>① 沒有 對照 班，所以 不能 說 進步「都 是」這 個 單元 造成 的（第二次 考 比較 熟、同 時間 上 的 其他 課 也 會 讓 分數 變 高）。② 人數 少 的 時候，結果 換 一班 可能 不 一樣。③ 🎤 說 的 分數 是 電腦 評 的，跟 老師 耳朵 聽 的 不 一定 一樣。④ 這裡 的 數字 只 能 說「這 幾 班 這 一次」的 情形。</div></div>'; }
function p7() { return '<h2>⑦ ⬇ 下載 CSV</h2><p class="nt">一位 一列（班級＋號碼；下載 的 檔 不 放 姓名）：前後測 總分、聽 讀 打 說、問卷 每 一題 原始 分數（反向 題 沒 轉）。Excel 可以 直接 打開。</p><button id="dl" class="big">⬇ 下載 CSV（' + ROWS.length + ' 位）</button>'; }
function csvText() { return drCsv(ROWS).map(function (r) { return r.map(function (v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\r\n'); }
function paint() { ROWS = drRows(DT, DQ); tabUI(); $('pane').innerHTML = !SEL.length ? '<div class="vd gy">👆 先 在 上面 點 一班。</div>' : [p1, p2, p3, p4, p5, p6, p7][TABN - 1](); }
/* ③ 點 一列 ＝ 📋 這 一位 的 秒懂 報告（5 段 一段 一段 出來）*/
function stu(id) { var r = ROWS.filter(function (x) { return x.id === id; })[0]; if (!r) return; var a = r.pre, b = r.post, FAST = !!window.__FAST128, P = ['A', 'B', 'C', 'D'];
  var h = '<button class="x" id="ux">✕</button><h2>📋 ' + r.cls + ' 班 ' + r.id.slice(3) + ' 號' + nmOf(r.id) + '</h2>';
  h += '<div class="us"><h4>① 總分：前測 ➜ 後測</h4>' + (a || b ? bar2('100 分', a ? a.tot : null, b ? b.tot : null, 100, ' 分') : '') + '<div class="say">' + (r.both ? (b.tot > a.tot ? '📈 進步 了 <b class="up">' + f1(b.tot - a.tot) + '</b> 分' : b.tot < a.tot ? '後測 比 前測 少 ' + f1(a.tot - b.tot) + ' 分（兩 份 卷 不同，差 幾 分 是 正常 的）' : '前後 一樣 分') : a ? '只 做 了 前測，還 沒 做 後測' : b ? '只 做 了 後測，沒有 前測 可以 比' : '前測、後測 都 還 沒 做') + '</div></div>';
  h += '<div class="us"><h4>② 👂 聽　📖 讀　⌨️ 打　🎤 說 <small>（每 一項 25 分）</small></h4>' + (a || b ? P.map(function (k) { return bar2(PN[k][0] + ' ' + PN[k][1], a ? a[k] : null, b ? b[k] : null, 25, ''); }).join('') : '<div class="say">還 沒有 分數</div>') + '</div>';
  h += '<div class="us"><h4>③ 😊 問卷 <small>（1～4，愈 高 愈 正向）</small></h4>' + (r.qa || r.qb ? '<table class="tb"><tr><th>題目</th><th>前測</th><th>後測</th></tr>' + TSV.map(function (x) { var va = r.qa ? drSv(x, r.qa) : null, vb = r.qb ? drSv(x, r.qb) : null; if (va == null && vb == null) return ''; return '<tr><td class="l">' + esc(x.t) + (x.rev ? ' <span class="tg">反向 題（已 轉）</span>' : '') + '</td><td>' + (va == null ? '—' : va) + '</td><td>' + (vb == null ? '—' : vb) + '</td></tr>'; }).join('') + '</table>' : '<div class="say">還 沒 填 問卷</div>') + '</div>';
  var L = b || a, best = null, low = null; if (L) P.forEach(function (k) { if (L[k] == null) return; if (best == null || L[k] > L[best]) best = k; if (low == null || L[k] < L[low]) low = k; });
  var TIP = { A: '多 聽 幾 次 職業 單字 和 整句 的 語音', B: '讀 三句 短文 時，先 找 職業、地點、國家 三個 重點', C: '打字 時 注意 大寫 開頭、空格、句點', D: '先 聽 ➜ 跟著 唸 ➜ 再 錄，聲音 大 一點' };
  h += '<div class="us"><h4>④ 👍 做得 好　🎯 下次 更 好</h4>' + (best ? '<div class="say">👍 最 好 的 一項：<b class="up">' + PN[best][0] + ' ' + PN[best][1] + '（' + f1(L[best]) + '／25）</b></div>' + (low && low !== best ? '<div class="say">🎯 可以 再 加強：<b>' + PN[low][0] + ' ' + PN[low][1] + '（' + f1(L[low]) + '／25）</b> ➜ ' + TIP[low] + '</div>' : '') : '<div class="say">還 沒有 分數</div>') + '</div>';
  h += '<div class="us"><h4>⑤ 這 個 分數 公平 嗎？</h4><div class="say sm">前測 做 <b>' + r.fa + ' 卷</b>、後測 做 <b>' + r.fb + ' 卷</b>（兩 份 題型、配分 一樣，答案 不同 ＝ 不能 背 答案）。🎤 說 ＝ 電腦 評分（發音 80％＋語調 20％）。' + ((a && a.ds >= 2) || (b && b.ds >= 2) ? '⚠ 有 一次 平板 不能 錄音：那 一次 的 總分 ＝ 聽＋讀＋打 換算。' : '') + '一次 考試 的 分數 會 有 幾 分 的 上下，請 看 整體 的 方向。</div></div>';
  h += '<div class="ub"><button id="uprint" class="big">🖨 列印 給 家長</button><button id="ux2" class="big g">✕ 關閉</button></div>';
  var u = $('u128'); u.innerHTML = '<div class="dg">' + h + '</div>'; u.className = 'on'; u.scrollTop = 0;
  [].forEach.call(u.querySelectorAll('.us'), function (e, i) { setTimeout(function () { e.className = 'us go'; }, FAST ? 0 : 150 + i * 650); }); }
function init() { if (!ok()) { document.body.innerHTML = '<div class="lockp"><div style="font-size:110px">🔒</div><b>只有 登入 過 老師看板 的 電腦 打得開</b><a href="../teacher/index.html">👩‍🏫 去 老師看板 登入</a></div>'; return; }
  SEL = SEL.filter(function (c) { return CLS[3].concat(CLS[4]).indexOf(c) >= 0; }); clsUI(); tabUI(); load();
  document.addEventListener('click', function (e) { var t = e.target, c = function (q) { return t.closest && t.closest(q); }, b;
    if ((b = c('[data-cls]'))) { var k = b.getAttribute('data-cls'), i = SEL.indexOf(k); if (i >= 0) SEL.splice(i, 1); else SEL.push(k); SEL.sort(); clsUI(); load(); return; }
    if ((b = c('[data-tab]'))) { TABN = +b.getAttribute('data-tab'); paint(); return; }
    if (c('#ux') || c('#ux2')) { $('u128').className = ''; return; }
    if (c('#uprint')) { window.print(); return; }
    if (c('#dl')) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csvText()], { type: 'text/csv' })); a.download = 'dream_' + SEL.join('_') + '.csv'; document.body.appendChild(a); a.click(); a.remove(); return; }
    if ((b = c('tr[data-stu]'))) stu(b.getAttribute('data-stu')); }); }
window.DRR = { rows: function () { return ROWS; }, csv: csvText, tab: function (n) { TABN = n; paint(); }, stu: stu };
init();
nmBtn(); if (!window.__DRNM) names(0);   /* 這 台 登入 過 老師看板 ＝ 自動 顯示 姓名 */
