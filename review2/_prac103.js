/* review2/_prac103.js — 2026-12-10 第一百零三次 ③（老師：練習量 丙 ＝ 練習 次數、練習 時間 兩個 都 畫）
 * result.html ④ 🏃 練習量 和 進步：
 *  ・資料 ＝ 成績 伺服器（a:'teacher'，老師 密碼；跟 review2/teacher.html 一樣 用 這 台 電腦 登入 過 老師看板 的 密碼 tpw／tpw7）。
 *  ・算 哪些 ＝ 題組 g4gm_r2-…（遊戲、25 題、句子 的 秘密、隨堂 練習、打字、錄音），不 算 前測／後測（pre post）、🪄 特效（fx）、作廢；⏸ 做 一半 ＝ 不 算 次數、時間 照 算（真的 練 了；跟 _calc.js secOf 一樣）。
 *  ・時間 範圍 ＝ 這 個 人 前測 做完 ➜ 後測 做完 之間（沒有 後測 ＝ 到 現在）。
 *  ・練習 次數 ＝ score/_calc.js counts()（太快 亂按 超過 一半 不 算；遊戲 不到 6 題 不 算）；練習 時間 ＝ secOf()（每 題 作答 秒數，太快 亂按 的 不 算）。兩個 都 跟 老師看板 一樣。
 *  ・相關 ＝ Pearson r（＋t 檢定 p）＋Spearman ρ（人數 少、有 極端 值 時 的 保險）；只 用 前後測 都 有 做、不是 410「上過 課」的 人（跟 ② 一樣）。
 *  只寫 ES5。 */
var PR = { st: '', rows: null };
var PRMT = { '題目': 'q', '遊戲': 'g', '記憶配對': 'mem', '看字卡': 'v', '聽完字卡': 'l', '現場任務': 'lv' };
function prPw() { try { var p = sessionStorage.getItem('tpw'); if (p) return p; var o = JSON.parse(localStorage.getItem('tpw7') || 'null'); if (o && o.p && o.x > Date.now()) return o.p; } catch (e) {} return ''; }
function prCnt(r) { if (r.m === 'v' || r.pt) return false; if (r.m === 'mem' || r.m === 'l' || r.m === 'lv') return true; if (r.m === 'g' && r.n < 6) return false; return r.n > 0 && (r.fast || 0) * 2 <= r.n; }
function prSec(r) { if (r.m === 'l' || r.m === 'lv') return 0; if (r.m === 'mem' || r.m === 'v') return r.sec || 0; if ((r.fast || 0) * 2 > r.n) return 0; var s = 0; (r.qs || []).forEach(function (q) { if (!q[3]) s += +q[2] || 0; }); return s; }
function prParse(j) { var C = {}; (j.cols || []).forEach(function (k, i) { C[k] = i; }); var out = [];
  (j.rows || []).forEach(function (r) { var c = function (k) { return r[C[k]]; }, set = String(c('題組') || '');
    if (!/^g4gm_r2-/.test(set) || /^g4gm_r2-(pre|post|fx)$/.test(set)) return;
    var x = c('作廢'); if (x === true || /^(TRUE|✔|v|作廢)$/i.test(String(x))) return;
    var id = String(c('5碼')).replace(/\D/g, ''); while (id.length < 5 && id.length) id = '0' + id; if (!id) return;
    var qs = []; try { qs = JSON.parse(c('每題') || '[]') || []; } catch (e) { qs = []; }
    var t = typeof r[0] === 'number' ? r[0] : Date.parse(r[0]);
    out.push({ id: id, t: t, set: set, m: PRMT[c('玩法')] || 'q', n: +c('題數') || 0, fast: +c('秒按') || 0, sec: +c('秒數') || 0, qs: qs, pt: /⏸/.test(String(c('題組名稱') || '')) }); });
  return out; }
function prLoad(ask) { var p = prPw(); if (!p && ask) { p = prompt('👩‍🏫 老師 密碼（讀 練習 紀錄 用；只 在 這 台 電腦）') || ''; if (p) try { sessionStorage.setItem('tpw', p); } catch (e) {} }
  if (!p) { PR.st = 'need'; prPaint(); return; } var u = String(window.SCORE_URL || '').trim(); if (!u) { PR.st = 'nourl'; prPaint(); return; }
  PR.st = 'load'; prPaint();
  fetch(u, { method: 'POST', body: JSON.stringify({ a: 'teacher', pw: p }) }).then(function (r) { return r.json(); }).then(function (j) {
    if (!j || j.err === 'pw') { try { sessionStorage.removeItem('tpw'); } catch (e) {} PR.st = 'pw'; prPaint(); return; }
    if (j.err) { PR.st = 'net'; prPaint(); return; } PR.rows = prParse(j); PR.at = Date.now(); PR.st = 'ok'; prPaint(); }, function () { PR.st = 'net'; prPaint(); }); }
/* 每 一位：前測 ➜ 後測 之間 的 次數、秒數 */
function prOf(i) { var d = DT[i] || {}, a = d.pre && d.pre.t, b = d.post && d.post.t ? d.post.t : Date.now(), o = { n: 0, s: 0, all: 0 }; if (!PR.rows) return o;
  PR.rows.forEach(function (r) { if (r.id !== i) return; if (prCnt(r)) o.all++; if (!a || r.t < a || r.t > b) return; if (prCnt(r)) o.n++; o.s += prSec(r); }); o.min = Math.round(o.s / 6) / 10; return o; }
function prRank(a) { var s = a.map(function (v, i) { return [v, i]; }).sort(function (x, y) { return x[0] - y[0]; }), r = []; for (var i = 0; i < s.length;) { var j = i; while (j + 1 < s.length && s[j + 1][0] === s[i][0]) j++; for (var k = i; k <= j; k++) r[s[k][1]] = (i + j) / 2 + 1; i = j + 1; } return r; }
function prR(x, y) { var n = x.length; if (n < 3) return null; var mx = avg(x), my = avg(y), sxy = 0, sxx = 0, syy = 0; for (var i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) * (x[i] - mx); syy += (y[i] - my) * (y[i] - my); } if (!sxx || !syy) return null; return sxy / Math.sqrt(sxx * syy); }
function prStat(x, y) { var n = x.length, r = prR(x, y), rho = prR(prRank(x), prRank(y)), p = null; if (r != null && n > 2) { var t = Math.abs(r) >= 1 ? 99 : r * Math.sqrt((n - 2) / (1 - r * r)); p = pT(Math.abs(t), n - 2); } return { n: n, r: r, rho: rho, p: p }; }
function prSize(r) { if (r == null) return '—'; var a = Math.abs(r); return a >= 0.5 ? '大' : a >= 0.3 ? '中' : a >= 0.1 ? '小' : '幾乎 沒有'; }
function prSay(S, what) { if (S.n < 3 || S.r == null) return '<div class="vd gy">前後測 都 做、也 有 練習 紀錄 的 人 還 不 到 3 位（或 大家 一樣 多），先 不 算。</div>';
  var pos = S.r > 0, sz = prSize(S.r), sig = S.p != null && S.p < 0.05;
  var line = Math.abs(S.r) < 0.1 ? '看 不 出 關係：' + what + ' 多 或 少，進步 差不多。' : pos ? '✅ ' + what + ' 愈 多 的 人，進步 <b>也 愈 多</b>（' + sz + ' 的 相關）。' : '⚠ ' + what + ' 愈 多 的 人，進步 反而 比較 少（' + sz + ' 的 相關）。';
  return '<div class="vd"><div class="big">' + line + '</div>相關 係數 r ＝ <b>' + f2(S.r) + '</b>（Spearman ρ ＝ ' + f2(S.rho) + '）　' + (S.p == null ? '' : 'p ＝ ' + (S.p < 0.001 ? '< 0.001' : f2(S.p)) + '　') + (sig ? '<span class="ok">✔ 不太 可能 是 巧合（p < 0.05）</span>' : '<span class="gy">人數 還 少 或 關係 弱，可能 是 巧合（p ≧ 0.05）</span>') + '　<span class="sm">' + S.n + ' 人</span></div>'; }
/* 散佈 圖：每 一點 ＝ 一位（x ＝ 練習、y ＝ 進步 分數），虛線 ＝ 趨勢 線 */
function prDots(P, xl, unit) { var W = 620, H = 400, L = 70, R = 24, T = 20, B = 64, xs = P.map(function (p) { return p[1]; }), ys = P.map(function (p) { return p[2]; });
  var x1 = Math.max(1, Math.max.apply(null, xs)), y0 = Math.min(0, Math.min.apply(null, ys)), y1 = Math.max(10, Math.max.apply(null, ys)); y0 = Math.floor(y0 / 10) * 10; y1 = Math.ceil(y1 / 10) * 10;
  var X = function (v) { return L + v / x1 * (W - L - R); }, Y = function (v) { return T + (y1 - v) / (y1 - y0) * (H - T - B); }, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="prs" role="img" aria-label="' + xl + ' 和 進步 的 散佈 圖">';
  for (var g = y0; g <= y1; g += 10) s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(g) + '" y2="' + Y(g) + '" stroke="' + (g === 0 ? '#BFD3FF' : '#2A3870') + '" stroke-width="' + (g === 0 ? 2 : 1) + '"/><text x="' + (L - 8) + '" y="' + (Y(g) + 6) + '" text-anchor="end" font-size="17" fill="#BFD3FF">' + (g > 0 ? '+' : '') + g + '</text>';
  for (var k = 0; k <= 4; k++) { var v = Math.round(x1 * k / 4 * 10) / 10; s += '<text x="' + X(v) + '" y="' + (H - B + 24) + '" text-anchor="middle" font-size="17" fill="#BFD3FF">' + v + '</text>'; }
  s += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#FFD54A">' + xl + '（' + unit + '）➜</text><text x="18" y="' + ((T + H - B) / 2) + '" font-size="19" font-weight="800" fill="#FFD54A" transform="rotate(-90 18 ' + ((T + H - B) / 2) + ')" text-anchor="middle">進步（分）➜</text>';
  if (P.length >= 3) { var mx = avg(xs), my = avg(ys), sxy = 0, sxx = 0; P.forEach(function (p) { sxy += (p[1] - mx) * (p[2] - my); sxx += (p[1] - mx) * (p[1] - mx); }); if (sxx) { var b = sxy / sxx, a = my - b * mx; s += '<line x1="' + X(0) + '" y1="' + Y(a) + '" x2="' + X(x1) + '" y2="' + Y(a + b * x1) + '" stroke="#FFD54A" stroke-width="3" stroke-dasharray="10 8" class="prl"/>'; } }
  P.forEach(function (p, i) { var c = p[2] > 0 ? '#2BCB6C' : p[2] < 0 ? '#FF6B6B' : '#BFD3FF'; s += '<circle cx="' + X(p[1]) + '" cy="' + Y(p[2]) + '" r="11" fill="' + c + '" stroke="#0E1533" stroke-width="2" class="prd" style="animation-delay:' + (i * 0.05).toFixed(2) + 's"><title>' + esc(p[0]) + '：' + xl + ' ' + p[1] + ' ' + unit + '、進步 ' + (p[2] > 0 ? '+' : '') + f1(p[2]) + ' 分</title></circle>'; });
  return s + '</svg>'; }
function prPaint() { var e = $('pr'); if (!e) return; var hd = '';
  if (PR.st !== 'ok') { var m = { '': '📶 讀取 中…', load: '📶 讀取 練習 紀錄 中…', need: '🔑 要 老師 密碼 才 讀得到 練習 紀錄（在 這 台 電腦 登入 過 老師看板 就 不用 再 打）', pw: '❌ 密碼 不對，請 再 打 一次', nourl: '成績 系統 沒有 設定', net: '📶 連不上 成績 系統，等 一下 再 試' }[PR.st];
    e.innerHTML = '<div class="vd">' + m + '</div>' + (PR.st === 'need' || PR.st === 'pw' || PR.st === 'net' ? '<button class="dl prb" onclick="prLoad(1)">🔑 讀 練習 紀錄</button>' : ''); return; }
  var C = (window.__R || {}).C || {}, ids = Object.keys(DT).filter(function (i) { return DT[i].pre && DT[i].post && !isA(i) && C[i] && C[i].pre && C[i].post; }).sort();
  var P = ids.map(function (i) { var o = prOf(i); return { id: i, n: o.n, min: o.min, d: Math.round((C[i].post.tot - C[i].pre.tot) * 10) / 10 }; });
  var Sn = prStat(P.map(function (p) { return p.n; }), P.map(function (p) { return p.d; })), Sm = prStat(P.map(function (p) { return p.min; }), P.map(function (p) { return p.d; }));
  var allIds = Object.keys(DT).filter(function (i) { return DT[i].pre; }), A = allIds.map(prOf), tn = A.reduce(function (s, o) { return s + o.n; }, 0), tm = A.reduce(function (s, o) { return s + o.min; }, 0);
  hd += '<div class="kpi"><div class="k"><b>' + (allIds.length ? f1(tn / allIds.length) : '—') + '</b><span>每 人 平均 練習 次數（前測 ➜ 後測 之間）</span></div><div class="k"><b>' + (allIds.length ? f1(tm / allIds.length) : '—') + '</b><span>每 人 平均 練習 時間（分鐘）</span></div><div class="k"><b>' + P.length + '</b><span>前後測 都 做 的 人（拿來 比）</span></div></div>';
  hd += '<div class="prg"><div><h3>① 🔁 練習 次數 和 進步</h3>' + prDots(P.map(function (p) { return [p.id, p.n, p.d]; }), '練習 次數', '次') + prSay(Sn, '練習 次數') + '</div>';
  hd += '<div><h3>② ⏱ 練習 時間 和 進步</h3>' + prDots(P.map(function (p) { return [p.id, p.min, p.d]; }), '練習 時間', '分鐘') + prSay(Sm, '練習 時間') + '</div></div>';
  hd += '<div class="note">🟢 進步　🔴 退步　⚪ 一樣；黃色 虛線 ＝ 趨勢（往 右上 ＝ 練 愈 多 進步 愈 多）。<br>👀 怎麼 看：一個 點 ＝ 一位 學生。只 算 這位 學生 <b>做 前測 那天 ➜ 做 後測 那天 中間</b> 練 了 幾次、幾分鐘（前測、後測 本身 不 算）。點 愈 靠 右上 ＝ 練 得 愈 多、進步 也 愈 多。<br>⚠ 這 兩張 圖 只 能 說「<b>練 得 多 的 人，通常 也 進步 得 多</b>」，還 不能 證明「<b>是 練習 讓 他 進步</b>」。例：小華 本來 就 很 認真，所以 他 練 得 多，上課 也 更 專心 ➜ 他 的 進步 可能 是 練習 和 上課 專心 一起 造成 的。<br>📚 相關 大小 的 門檻（0.1 小、0.3 中、0.5 大）：Cohen, J. (1988). <i>Statistical Power Analysis for the Behavioral Sciences</i> (2nd ed.). https://doi.org/10.4324/9780203771587 （教科書，沒有 核對 原文）</div>';
  hd += '<h3>每 一位（練習 次數 多 的 在 上面）</h3><div class="tbw"><table class="prt"><thead><tr><th>號碼</th><th>🔁 練習 次數</th><th>⏱ 練習 分鐘</th><th>🎯 進步（分）</th></tr></thead><tbody>' + P.slice().sort(function (a, b) { return b.n - a.n || b.min - a.min; }).map(function (p) { return '<tr><td>' + esc(p.id) + '</td><td>' + p.n + '</td><td>' + p.min + '</td><td class="' + (p.d > 0 ? 'ok' : p.d < 0 ? 'dn' : '') + '">' + (p.d > 0 ? '+' : '') + f1(p.d) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  hd += '<div class="sm">算 哪些：Review 2 的 遊戲、25 題 闖關、🧩 句子 的 秘密、📝 隨堂 練習、✍️ 打字、🎤 錄音（跟 老師看板 的「練習 次數」「練習 時間」一樣 算：太快 亂按 不 算）；不 算 前測／後測。只 算 前測 ➜ 後測 之間。　<button class="dl prb" onclick="prLoad(1)">🔄 重新 讀</button></div>';
  e.innerHTML = hd; window.__PR = { Sn: Sn, Sm: Sm, P: P }; }
(function () { var p0 = window.paint; if (typeof p0 === 'function') window.paint = function () { var r = p0.apply(this, arguments); try { prPaint(); } catch (e) {} return r; }; })();
setTimeout(function () { prLoad(0); }, 300);
