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
