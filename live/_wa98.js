/* live/_wa98.js — 2026-12-10 第九十八次（老師：每一次 ⚡ 現場任務 結束、看完 頒獎 典禮 ➜ 多〔🔍 錯題 分析〕；
 *   按 下去 ＝ 學生 和 老師 立刻 在 大螢幕 看到 這一次 任務 全班 錯 最多 的 前 3 題 與 解析）
 *   資料：平板 送 成績 時 同時 寫 rooms/0班/crw/5碼/編號 ＝ {k 題組, q [[第幾題, 選了 第幾個, 對錯]], at}（score/_client.js scCrw）
 *   這 一場 ＝ at ≧ 開始 時間 − 1 分鐘；每 個 人 每 一題 只 算 第一次 作答（跟 老師看板 一樣）。
 *   排名 ＝ 答錯 的 人數 多 的 在 前，一樣 ＝ 答錯 的 比例 高 的 在 前。
 *   題目、選項、解析 ＝ score/_bank.js（老師看板 同一份）➜ live/qb/檔名.json（只 下載 要 用 的 那 幾 個 題組）。
 *   按鈕 放 在：個人 頒獎 典禮 看完（#awb2）、進步 之星 看完（#vsgx）、班級 頒獎 典禮（#cacer 的 .cabar）。只寫 ES5。 */
var WA98 = { L: [], i: 0, B: {}, busy: 0 };
function waCfg() { return (typeof CRS !== 'undefined' && (CRS.cfg || CRS.lastX)) || null; }
function waCan() { var c = waCfg(); return !!(c && c.t && typeof H !== 'undefined' && H.code); }
function waBtn() { return '<button class="big go wa98b" data-wa98="1">🔍 錯題 分析 ➜</button>'; }
/* 題組 代號 ➜ 題庫 檔（跟 老師看板 bankOf 同 一個 規則）*/
function waKey(set) {
  var mo = /^g([34])gm_vs-o(.+)$/.exec(set); if (mo) return waKey('g' + (mo[1] === '3' ? 4 : 3) + 'gm_vs-' + mo[2]);
  var c = [], mx = /^g(\d)gm_vs-x([a-z0-9]+-[a-z0-9]+)(?:_[a-z0-9]+)?$/.exec(set), m = /^g(\d)gm_vs-([sr])(.+)$/.exec(set);
  if (mx) c.push('g' + mx[1] + 'gm_' + mx[2]); else if (m) c.push('g' + m[1] + 'gm_' + m[3], 'g*r1_' + m[3]); else c.push(set, String(set).replace(/^g\d/, 'g*'));
  for (var i = 0; i < c.length; i++) if (QBF[c[i]]) return c[i]; return ''; }
function waBank(k, cb) { if (WA98.B[k]) { cb(WA98.B[k]); return; } var f = QBF[k]; if (!f) { cb(null); return; }
  fetch(BASE + 'live/qb/' + f + '.json').then(function (r) { return r.json(); }).then(function (j) { WA98.B[k] = j; cb(j); }, function () { cb(null); }); }
/* 全班 這 一場 的 作答 ➜ 每 一題：幾 人 答、幾 人 錯、每 個 選項 幾 人 */
function waAgg(v, t0) { var S = {}, ids = Object.keys(v || {});
  ids.forEach(function (id) { var R = v[id] || {}, recs = Object.keys(R).map(function (u) { return R[u]; }).filter(function (r) { return r && r.k && r.q && +r.at >= t0 - 60000; })
      .sort(function (a, b) { return a.at - b.at; }), seen = {};
    recs.forEach(function (r) { var key = waKey(r.k); if (!key) return; (r.q || []).forEach(function (x) { if (!x || x.length < 3) return; var k = key + '#' + x[0]; if (seen[k]) return; seen[k] = 1;
      var s = S[k] = S[k] || { k: key, qi: +x[0], n: 0, w: 0, p: {}, nm: r.k }; s.n++; if (!x[2]) { s.w++; s.p[x[1]] = (s.p[x[1]] || 0) + 1; } }); }); });
  return Object.keys(S).map(function (k) { return S[k]; }).filter(function (s) { return s.w > 0; })
    .sort(function (a, b) { return b.w - a.w || b.w / b.n - a.w / a.n || (a.k < b.k ? -1 : 1) || a.qi - b.qi; }); }
/* 圖 的 選項（四年級 第三、四課：r_bath_I ＝ 我 在 浴室）➜ 看得懂 的 字 */
var WAPIC = { bath: '🛁 浴室', kit: '🍳 廚房', bed: '🛏️ 臥室', din: '🍽️ 餐廳', liv: '🛋️ 客廳' }, WAWHO = { I: '我', B: '他', G: '她', mom: '媽媽', dad: '爸爸', gma: '奶奶', gpa: '爺爺' };
function waO(t) { t = String(t == null ? '' : t); var m = /^r_([a-z]+)_([A-Za-z]+)$/.exec(t); if (m && WAPIC[m[1]]) return WAPIC[m[1]] + '（' + (WAWHO[m[2]] || m[2]) + '）';
  m = /^r_([a-z]+)$/.exec(t); if (m && WAPIC[m[1]]) return WAPIC[m[1]]; return t; }
function waLsn(q) { return !!(q.al || (q.au && /🎧|聽/.test(String(q.q || '')))); }
function waOpen() { if (!waCan()) return; var c = waCfg(); WA98.busy = 1; waShell('<div class="wa98m">⏳ 讀取 全班 的 作答…</div>');
  var done = function (v) { WA98.busy = 0; var L = waAgg(v, +c.t).slice(0, 3); WA98.i = 0; WA98.L = [];
    if (!L.length) { waShell('<div class="wa98m">🎉 這一次 全班 沒有 答錯 的 題目<br><small>（或是 平板 還 在 送：等 5 秒 再 按 一次〔🔄 重新 整理〕）</small></div>'); return; }
    var k = 0; L.forEach(function (s) { waBank(s.k, function (b) { s.q = b && b.qs && b.qs[s.qi]; s.bn = b && b.name; if (++k < L.length) return;
      WA98.L = L.filter(function (x) { return x.q; }); if (!WA98.L.length) { waShell('<div class="wa98m">找不到 題目（題庫 還 沒 更新）</div>'); return; } waDraw(1); }); }); };
  if (typeof LDB === 'undefined' || !LDB.on()) { done({}); return; }
  LDB.get('rooms/' + H.code + '/crw').then(done, function () { done({}); }); }
function waShell(body) { var o = document.getElementById('wa98'); if (!o) { o = document.createElement('div'); o.id = 'wa98'; document.body.appendChild(o); }
  o.innerHTML = '<div class="wa98h"><span>🔍 錯題 分析：這 一次 全班 錯 最多 的 前 3 題</span><span class="wa98t" id="wa98t"></span><button class="ghost hsay'+(H.say?'':' off')+'">'+sayTx()+'</button><button id="wa98r" class="ghost">🔄 重新 整理</button><button id="wa98x" class="ghost">✖ 關閉</button></div><div class="wa98c" id="wa98c">' + body + '</div><div class="wa98nav" id="wa98n"></div>';
  o.classList.add('on'); }
function waDraw(auto) { var L = WA98.L, s = L[WA98.i]; if (!s) return; var q = s.q, esc = LV.esc;
  var rk = ['🥇', '🥈', '🥉'];
  var tabs = L.map(function (x, i) { return '<button class="wa98tb' + (i === WA98.i ? ' on' : '') + '" data-wai="' + i + '">第 ' + (i + 1) + ' 名</button>'; }).join('');
  var ws = Object.keys(s.p).filter(function (p) { return +p > 0; }), mx = ws.sort(function (a, b) { return s.p[b] - s.p[a]; })[0], known = ws.length > 0;
  var opts = (q.o || []).map(function (o, i) { var c = i === 0 ? s.n - s.w : (s.p[i] || 0), pc = s.n ? Math.round(c / s.n * 100) : 0, top = known && String(i) === String(mx);
    return '<div class="wa98o' + (i === 0 ? ' ok' : top ? ' bad' : '') + '"><span class="wa98m1">' + (i === 0 ? '✅' : top ? '👥' : '') + '</span><span class="wa98ot">' + esc(waO(o)) + (top ? '<small>最 多 人 選 的 錯 答案</small>' : '') + '</span>' +
      (known || i === 0 ? '<span class="wa98br"><span class="wa98bar"><i style="width:' + pc + '%"></i></span><b class="wa98pc">' + pc + '%（' + c + ' 人）</b></span>' : '') + '</div>'; }).join('');
  var nt = s.p['-1'] ? '<div class="wa98nt">⏰ 時間 到 沒 作答：' + s.p['-1'] + ' 人</div>' : '';
  var ans = q.ae ? '<div class="wa98a"><div class="wa98al">✅ 正確 答案</div><div class="wa98ag">' + (q.ag && q.ag.length ? q.ag.map(function (x) { return '<span' + (/^[’']/.test(x[0]) ? ' class="wa98ct"' : '') + '><b>' + esc(x[0]) + '</b><i>' + (x[1] ? esc(x[1]) : '&nbsp;') + '</i></span>'; }).join('') : '<span><b>' + esc(q.ae) + '</b></span>') + '</div>' + (q.az ? '<div class="wa98az">' + esc(q.az) + '</div>' : '') + '</div>' : '';
  document.getElementById('wa98t').innerHTML = tabs;
  document.getElementById('wa98c').innerHTML = '<div class="wa98card"><div class="wa98top"><span class="wa98rk">' + rk[WA98.i] + ' 第 ' + (WA98.i + 1) + ' 名</span><span class="wa98w">❌ ' + s.w + ' 人 答錯<small>（' + s.n + ' 人 作答，' + Math.round(s.w / s.n * 100) + '%）</small></span><span class="wa98g">' + esc(String(s.bn || '').replace(/^.*｜/, '')) + '</span></div>' +
    '<div class="wa98q">' + (q.au || q.al ? '<button class="wa98s" data-was="q">🔊</button>' : '') + esc(waO(q.q)) + (q.show ? '<b class="wa98sh">' + esc(q.show) + '</b>' : '') + '</div>' +
    (known ? '' : '<div class="wa98nt">（這 個 遊戲 只 記 對 錯，沒有 記 選 了 哪 一個）</div>') + '<div class="wa98os">' + opts + '</div>' + nt +
    '<div class="wa98ex">' + ans + (q.h ? '<div class="wa98h2">💡 為什麼：' + esc(q.h) + '</div>' : '') + '</div></div>' +
    '';
  document.getElementById('wa98n').innerHTML = '<button class="ghost" data-wan="-1"' + (WA98.i ? '' : ' disabled') + '>◀ 上 一題</button>' + (q.au ? '<button class="big wa98s2" data-was="a">🔊 唸 正確 答案</button>' : '') + '<button class="big go" data-wan="1"' + (WA98.i < L.length - 1 ? '' : ' disabled') + '>下 一題 ▶</button>';
  if (auto && q.au && H.say) setTimeout(function () { if (WA98.L[WA98.i] === s && document.getElementById('wa98')) LV.say(q.au, q.ae, 1); }, 900); }
function waClose() { var o = document.getElementById('wa98'); if (o) o.remove(); try { LV.stopSay(); } catch (e) {} }
document.addEventListener('click', function (e) { var t = e.target; if (!t.closest) return;
  if (t.closest('[data-wa98]')) { waOpen(); return; }
  if (t.closest('#wa98x')) { waClose(); return; }
  if (t.closest('#wa98r')) { waOpen(); return; }
  var b = t.closest('[data-wai]'); if (b) { WA98.i = +b.getAttribute('data-wai'); waDraw(1); return; }
  b = t.closest('[data-wan]'); if (b && !b.disabled) { WA98.i = Math.max(0, Math.min(WA98.L.length - 1, WA98.i + +b.getAttribute('data-wan'))); waDraw(1); return; }
  b = t.closest('[data-was]'); if (b) { var s = WA98.L[WA98.i]; if (!s) return; var q = s.q; if (b.getAttribute('data-was') === 'q' && q.al) LV.say(q.al, q.say || '', 1); else LV.say(q.au || q.al, q.ae || q.say || '', 1); } });
/* 按鈕：頒獎 典禮 看完 的 三個 地方 都 加（現場任務 的 課堂 任務；經典 搶答 本來 就 有〔📊 全班 錯題 分析〕）*/
setInterval(function () { if (!waCan()) return;
  [['#awb2', 'afterbegin'], ['#vsgx', 'afterbegin'], ['#cacer .cabar', 'afterbegin']].forEach(function (p) { var e = document.querySelector(p[0]); if (e && !e.querySelector('[data-wa98]') && e.offsetParent !== null) e.insertAdjacentHTML(p[1], waBtn()); }); }, 700);
/* ══ 2026-12-21 第一百四十三次（優化 計畫 第三節 (2)(3)(5)）：限時 任務 結束 的 順序 ══
 *   ⏹ 結束／⏰ 時間 到 ➜ ① 🏫 本班 總平均 🆚 別班（同 一個 任務；只 寫 班級、不 寫 名次；10 秒 自己 往下）
 *   ➜ ② 📊 全班 錯 最多 前 5 題 長條 ➜ 前 3 題 一題 一頁（正確 答案 唸完 才 亮〔▶ 下一題〕）
 *   ➜ ③ 三題 都 看完 才 亮 金色〔🏆 下一步：頒獎 典禮〕＝ 老師 按 了 才 頒獎。
 *   設定 頁〔⏭ 這一場 跳過 錯題 分析〕（預設 關，記 在 這台 電腦 cr_skipwa）。平板 一直 是 結束鎖（_xlive_rt.js XEND）。 */
var WAG = { on: 0 };
function waSkip() { try { return localStorage.getItem('cr_skipwa') === '1'; } catch (e) { return false; } }
function waSkipTx() { return waSkip() ? '⏭ 跳過 錯題 分析：開' : '🔍 結束 先 看 錯題 分析'; }
function waGate(done) { var c = waCfg(); if (!c || waSkip() || !waCan()) { done(); return; }
  WAG = { on: 1, seen: {}, done: done, L: [], T: 0 }; waAvgPage(); }
function waGateEnd() { var d = WAG.done; clearTimeout(WAG.T); WAG = { on: 0 }; waClose(); if (d) d(); }
/* ① 本班 總平均 🆚 別班 */
function waAvgPage() { var c = waCfg(), g = String(H.cls).charAt(0), A = (typeof crRows === 'function' ? crRows() : []).filter(function (x) { return x.n > 0 && !x.few; }).map(function (x) { return x.s; });
  var me = A.length ? Math.round(A.reduce(function (x, y) { return x + y; }, 0) / A.length * 10) / 10 : null;
  waShell('<div class="wa98m">⏳ 讀取 各 班 的 平均…</div>'); document.getElementById('wa98t').innerHTML = '<span class="wagst">① 🏫 班級 平均 ➜ ② 🔍 錯題 分析 ➜ ③ 🏆 頒獎 典禮</span><span class="crlk"></span>';
  var draw = function (M) { if (!WAG.on) return; var prev = M[H.cls] ? +M[H.cls].a : null, L = (CLS[g] || []).slice(); if (L.indexOf(String(H.cls)) < 0) L.push(String(H.cls));
    var rows = L.map(function (k) { var v = String(k) === String(H.cls) ? me : (M[k] ? +M[k].a : null);
      return '<div class="wagr' + (String(k) === String(H.cls) ? ' me' : '') + (v == null ? ' no' : '') + '" style="--cc:' + clsCol(k) + '"><b>' + LV.esc(k) + ' 班</b><span class="wagbt"><i data-w="' + (v == null ? 0 : Math.max(2, Math.min(100, v))) + '"></i></span><strong>' + (v == null ? '還沒 做' : v + ' 分') + '</strong></div>'; }).join('');
    var one = me == null ? '這 一場 還 沒有 人 答 滿 5 題' : prev != null && me > prev ? '🚀 ' + LV.esc(H.cls) + ' 班 比 上一次 進步 ' + Math.round((me - prev) * 10) / 10 + ' 分！' : '🏁 ' + LV.esc(H.cls) + ' 班 加油，下一次 再 往上！';
    document.getElementById('wa98c').innerHTML = '<div class="wagav"><div class="wagring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="wgbg"/><circle cx="60" cy="60" r="52" class="wgfg" id="wagfg" pathLength="100" stroke-dasharray="0 100"/></svg><div class="wagnum"><small>本班 這一次</small><b id="wagn">0</b><small>分</small></div></div>' +
      '<div class="wagside"><div class="wagone">' + one + '</div><div class="wagsub">同 一個 任務 · 各 班 最近 一次 的 平均（全部 答 滿 5 題 的 人）</div><div class="wagbars">' + rows + '</div></div></div>';
    document.getElementById('wa98n').innerHTML = '<span class="wagct" id="wagct"></span><button class="big go" id="wagnx">▶ 下一步：🔍 錯題 分析</button>';
    var t0 = Date.now(), D = 1400, tgt = me || 0; (function tick() { if (!WAG.on || !document.getElementById('wagn')) return; var p = Math.min(1, (Date.now() - t0) / D), v = Math.round(tgt * p * (2 - p) * 10) / 10;
      document.getElementById('wagn').textContent = v; document.getElementById('wagfg').setAttribute('stroke-dasharray', (tgt * p * (2 - p)) + ' 100'); if (p < 1) requestAnimationFrame(tick); })();
    setTimeout(function () { [].forEach.call(document.querySelectorAll('.wagbt i'), function (e, i) { setTimeout(function () { e.style.width = e.getAttribute('data-w') + '%'; }, i * 220); }); }, 300);
    var n = window.__WAGFAST ? 3 : 10; (function cd() { var e = document.getElementById('wagct'); if (!WAG.on || !e) return; if (n <= 0) { waGate2(); return; } e.textContent = n + ' 秒 後 自己 往下'; n--; WAG.T = setTimeout(cd, 1000); })(); };
  if (typeof caLoad === 'function') caLoad(c.set, draw); else draw({}); }
/* ② 前 5 題 長條 總覽 */
function waGate2() { if (!WAG.on) return; clearTimeout(WAG.T); var c = waCfg(); waShell('<div class="wa98m">⏳ 讀取 全班 的 作答…</div>');
  var done = function (v) { if (!WAG.on) return; var L = waAgg(v, +c.t).slice(0, 5), k = 0; WAG.L = [];
    if (!L.length) { waGateDone('🎉 這一次 全班 沒有 答錯 的 題目'); return; }
    L.forEach(function (s) { waBank(s.k, function (b) { s.q = b && b.qs && b.qs[s.qi]; s.bn = b && b.name; if (++k < L.length) return;
      WAG.L = L.filter(function (x) { return x.q; }); WA98.L = WAG.L.slice(0, 3); WA98.i = 0; if (!WAG.L.length) { waGateDone('找不到 題目（題庫 還 沒 更新）'); return; } waOver(); }); }); };
  if (typeof LDB === 'undefined' || !LDB.on()) { done({}); return; }
  LDB.get('rooms/' + H.code + '/crw').then(done, function () { done({}); }); }
function waIco(q) { return waLsn(q) ? '👂' : q.pic || /r_/.test(String((q.o || [])[0])) ? '🖼' : q.dc || q.t ? '🧩' : '📝'; }
function waOver() { var L = WAG.L, mx = Math.max.apply(null, L.map(function (s) { return s.w; }));
  document.getElementById('wa98t').innerHTML = '<span class="wagst">② 📊 全班 最 需要 加強 的 ' + L.length + ' 題（點 一條 ＝ 看 那 一題）</span>';
  document.getElementById('wa98c').innerHTML = '<div class="wagov">' + L.map(function (s, i) { return '<button class="wago' + (i < 3 ? ' must' : '') + (WAG.seen[i] ? ' seen' : '') + '" data-wagi="' + i + '"><span class="wagoi">' + waIco(s.q) + '</span><span class="wagot">' + LV.esc(waO(s.q.q)).slice(0, 60) + '</span>' +
    '<span class="wagob"><i data-w="' + Math.max(4, s.w / mx * 100) + '"></i><b>' + s.w + ' 人 錯 ／ ' + s.n + ' 人 答</b></span><span class="wagok">' + (WAG.seen[i] ? '✔ 看過' : i < 3 ? '👀 一定 要 看' : '想 看 再 點') + '</span></button>'; }).join('') + '</div>';
  setTimeout(function () { [].forEach.call(document.querySelectorAll('.wagob i'), function (e, i) { setTimeout(function () { e.style.width = e.getAttribute('data-w') + '%'; }, i * 250); }); }, 200);
  waNav(); }
function waNeed() { var n = Math.min(3, WAG.L.length), k = 0; for (var i = 0; i < n; i++) if (WAG.seen[i]) k++; return n - k; }
function waNav(cur) { var need = waNeed(), nx = cur == null ? 0 : cur + 1, h = '';
  if (cur != null) h += '<button class="ghost" id="wagov">📊 回 總覽</button>' + (WAG.L[cur].q.au ? '<button class="big wa98s2" data-was="a">🔊 唸 正確 答案</button>' : '');
  if (nx < Math.min(3, WAG.L.length)) h += '<button class="big go" id="wagq" data-wagi="' + nx + '"' + (cur != null && !WAG.seen[cur] ? ' disabled' : '') + '>' + (cur == null ? '▶ 開始 看 第 1 題' : '▶ 下一題（第 ' + (nx + 1) + ' 題）') + '</button>';
  h += '<button class="big wagaw' + (need ? ' off' : '') + '" id="wagaw"' + (need ? ' disabled' : '') + '>' + (need ? '🔒 先 看完 ' + need + ' 題 才 頒獎' : '🏆 下一步：頒獎 典禮') + '</button>';
  document.getElementById('wa98n').innerHTML = h; }
function waGateDone(msg) { document.getElementById('wa98c').innerHTML = '<div class="wa98m">' + msg + '</div>'; document.getElementById('wa98n').innerHTML = '<button class="big wagaw" id="wagaw">🏆 下一步：頒獎 典禮</button>'; }
function waShowQ(i) { WA98.L = WAG.L; WA98.i = i; waDraw(0); document.getElementById('wa98t').innerHTML = '<span class="wagst">② 🔍 第 ' + (i + 1) + ' 題 ／ ' + Math.min(3, WAG.L.length) + '</span>'; waNav(i);
  var s = WAG.L[i], q = s.q, ok = function () { if (!WAG.on || WA98.i !== i) return; WAG.seen[i] = 1; waNav(i); };
  if (q.au && H.say) setTimeout(function () { if (WAG.on && WA98.i === i) LV.say(q.au, q.ae, 1, ok); }, 700); else setTimeout(ok, window.__WAGFAST ? 300 : 6000);
  setTimeout(ok, window.__WAGFAST ? 400 : 15000); }
document.addEventListener('click', function (e) { var t = e.target; if (!t.closest || !WAG.on) return;
  var w = t.closest('[data-wai]'); if (w) { e.stopPropagation(); waShowQ(+w.getAttribute('data-wai')); return; }
  if (t.closest('[data-wan]')) { e.stopPropagation(); return; }
  if (t.closest('#wagnx')) { waGate2(); return; }
  var b = t.closest('[data-wagi]'); if (b && !b.disabled) { waShowQ(+b.getAttribute('data-wagi')); return; }
  if (t.closest('#wagov')) { try { LV.stopSay(); } catch (x) {} waOver(); return; }
  b = t.closest('#wagaw'); if (b && !b.disabled) { waGateEnd(); return; }
  if (t.closest('#wa98x')) { waGateEnd(); return; } }, true);
