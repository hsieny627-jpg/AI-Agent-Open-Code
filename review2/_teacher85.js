/* review2/_teacher85.js — 🐾 Review 2 老師 專區 的 程式（_teacher_build.js 放進 teacher.html）。只寫 ES5。 */
var CL = ['400', '402', '406', '409', '410'], CLS = localStorage.getItem('r2tcls') || '402', W = {}, DD = {}, NM = {}, STOP = null;
function $(q) { return document.getElementById(q); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function avg(a) { a = a.filter(function (x) { return x != null && !isNaN(x); }); return a.length ? Math.round(a.reduce(function (s, x) { return s + x; }, 0) / a.length) : null; }
function cap(s) { return s.replace(/(^| )([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
function lines(c) { var b = c.sx === 'b'; return ['About My ' + cap(c.pet), 'My name is ' + c.nm + '.', 'I have a ' + c.pet + '.', (b ? 'His' : 'Her') + ' name is ' + c.pnm + '.', (b ? 'He’s ' : 'She’s ') + c.col + '.', (b ? 'He' : 'She') + ' likes ' + c.lk + '.', (b ? 'He' : 'She') + ' can ' + c.cn + '.']; }
function clsUI() { $('cls').innerHTML = CL.map(function (c) { return '<button class="' + (c === CLS ? 'on' : '') + '" onclick="pick(\'' + c + '\')">' + c + '</button>'; }).join(''); }
function pick(c) { CLS = c; localStorage.setItem('r2tcls', c); clsUI(); load(); }
/* 2026-12-10 第九十五次 老師（永久）：🌙 課後 時間 ＝ 週一、二、四 16:00～隔天 08:00；週三 12:40～隔天 08:00；週五 12:40～下週一 08:00（每 一班 一樣）。照 完成 的 時間 重新 算（舊 紀錄 也 一樣）*/
function r2Home(t, id) { var d = new Date((+t || 0) + 8 * 36e5), wd = d.getUTCDay(), m = d.getUTCHours() * 60 + d.getUTCMinutes(); if (wd === 0 || wd === 6 || m < 480) return true; if (wd === 2 && String(id).slice(0, 3) === '400') return m >= 1050;   /* 第一百三十一次：課後班 400 星期二 16:10～17:30 ＝ 在 學校 */ return m >= (wd === 3 || wd === 5 ? 760 : 960); }
function nm(id) { return NM[id] ? ' ' + esc(NM[id]) : ''; }
/* 姓名：老師看板 在 這 台 電腦 登入 過 ＝ 自動（sessionStorage tpw／localStorage tpw7）*/
function savedPw() { try { var p = sessionStorage.getItem('tpw'); if (p) return p; var o = JSON.parse(localStorage.getItem('tpw7') || 'null'); if (o && o.p && o.x > Date.now()) return o.p; } catch (e) {} return ''; }
function names(ask) { var p = savedPw(); if (!p && ask) p = prompt('👩‍🏫 老師 密碼（顯示 姓名 用；只 在 這 台 電腦）'); if (!p) return; var u = String(window.SCORE_URL || '').trim(); if (!u) { if (ask) alert('成績 系統 沒有 設定'); return; }
  fetch(u, { method: 'POST', body: JSON.stringify({ a: 'pw', pw: p }) }).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok) { if (ask) alert('❌ 密碼 不對'); return; }
    NM = {}; (j.roster || []).forEach(function (x) { if (x && x[2]) NM[String(x[0]) + (x[1] < 10 ? '0' : '') + x[1]] = String(x[2]); }); $('nmb').classList.add('hot'); $('nmb').textContent = '✅ 姓名'; paint(); }, function () { if (ask) alert('📶 連不到 成績 系統'); }); }
function load() { if (STOP) STOP.forEach(function (f) { f(); }); W = {}; DD = {}; $('st').textContent = '📶 讀取 ' + CLS + ' 班…';
  if (!LDB.on()) { $('st').textContent = '📶 雲端 資料庫 沒有 設定'; return; } var g1 = 0, g2 = 0;
  STOP = [LDB.poll('rooms/9' + CLS + '/r2', 20000, function (v) { W = v || {}; g1 = 1; if (g2) paint(); }), LDB.poll('rooms/9' + CLS + '/r2d', 20000, function (v) { DD = v || {}; g2 = 1; if (g1) paint(); })]; }
/* 每 個 人：全部 作品、全部 細節（照 時間）*/
function person(id) { var ws = Object.keys(W).filter(function (k) { return (W[k].m || []).indexOf(id) >= 0; }).map(function (k) { return W[k]; }).sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
  var ds = Object.keys(DD[id] || {}).map(function (k) { return DD[id][k]; }).sort(function (a, b) { return (b.t || 0) - (a.t || 0); }); return { ws: ws, ds: ds, d: ds[0] || null, home: ds.filter(function (d) { d._h = r2Home(d.t, id); return d._h; }) }; }
function cls(v) { return v == null ? '' : v >= 85 ? 'g' : v >= 70 ? 'y' : 'rd'; }
function paint() { var ids = {}, i; for (i = 1; i <= 30; i++) ids[CLS + (i < 10 ? '0' : '') + i] = 1; Object.keys(DD).forEach(function (id) { ids[id] = 1; }); Object.keys(W).forEach(function (k) { (W[k].m || []).forEach(function (id) { ids[id] = 1; }); });
  var L = Object.keys(ids).filter(function (id) { return id.slice(0, 3) === CLS; }).sort(), P = {}, done = 0, homeL = [], ty = [], sp = [], ok = 0;
  L.forEach(function (id) { var p = P[id] = person(id); if (p.ws.length || p.d) done++; if (p.home.length) homeL.push(id); if (p.d) { ty.push(p.d.ty && p.d.ty.tot); sp.push(p.d.sp && p.d.sp.tot); if (p.d.ok) ok++; } });
  var real = L.filter(function (id) { return P[id].ws.length || P[id].d || NM[id]; }).length || L.length;
  $('kp').innerHTML = '<div>✅ 完成 作品<b>' + done + '</b>／' + real + ' 人</div><div>🌙 課後 主動 完成<b>' + homeL.length + '</b>人</div><div>⌨️ 打字 平均<b>' + (avg(ty) == null ? '—' : avg(ty)) + '</b></div><div>🎤 發音 平均<b>' + (avg(sp) == null ? '—' : avg(sp)) + '</b></div><div>📸 解鎖 照片＋特效<b>' + ok + '</b>人</div>';
  $('home').innerHTML = '<h2>🌙 課後 時間 主動 完成 Review 2 作品</h2><div class="hrule"><span>週一、二、四　16:00 ➜ 隔天 08:00</span><span>週三　12:40 ➜ 隔天 08:00</span><span>週五　12:40 ➜ 下週一 08:00</span></div>' + (homeL.length ? homeL.map(function (id) { var h = P[id].home[0]; return '<span class="chip" onclick="open1(\'' + id + '\')">' + esc(id) + nm(id) + '　' + new Date(h.t).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit' }) + (P[id].home.length > 1 ? '（' + P[id].home.length + ' 次）' : '') + '</span>'; }).join('') : '（還 沒有）');
  $('grid').innerHTML = L.map(function (id) { var p = P[id], d = p.d, has = p.ws.length || d;
    return '<div class="seat' + (has ? '' : ' no') + '" onclick="open1(\'' + id + '\')"><span class="n">' + esc(id) + '<span class="nm">' + nm(id) + '</span></span>' +
      (has ? '<span>' + (d && d.ok === 0 ? '🔒 沒 解鎖 照片' : '✅ 作品 ' + p.ws.length + ' 個') + (p.home.length ? ' <span class="moon">🌙 課後</span>' : '') + '</span>' +
        '<span class="r"><span class="' + cls(d && d.ty && d.ty.tot) + '">⌨️ ' + (d && d.ty && d.ty.tot != null ? d.ty.tot : '—') + '</span><span class="' + cls(d && d.sp && d.sp.tot) + '">🎤 ' + (d && d.sp && d.sp.tot != null ? d.sp.tot : '—') + '</span>' + (d && d.mate ? '<span class="note">👥 ' + esc(d.mate) + '</span>' : '') + '</span>' : '<span class="note">還 沒 做</span>') + '</div>'; }).join('');
  /* 2026-12-10 第九十五次 老師：全部 作品（只有 老師 看得到 班級、號碼、中文 名字）＋老師 打 分數（學生 作品牆 不再 有） */
  var wk = Object.keys(W).sort(function (a, b) { return String((W[a].m || [])[0]).localeCompare(String((W[b].m || [])[0])); });
  $('gal').innerHTML = '<h2>🖼 全部 作品（' + wk.length + ' 個）<small>學生 的 作品牆 不 寫 班級、號碼、名字，而且 隨機 排；這裡 只有 老師 看得到</small></h2>' + (wk.length ? '<div class="gl">' + wk.map(function (k) { var w = W[k], L = lines(w.c || {});
    return '<div class="gw"><div class="gwh">' + (w.m || []).map(function (id) { return '<span class="gid">' + esc(id.slice(0, 3)) + ' 班 ' + esc(id.slice(3)) + ' 號' + (NM[id] ? ' ' + esc(NM[id]) : '') + '</span>'; }).join('') + '</div>' + photo(w) +
      '<div class="gws">' + L.map(function (x, i) { return i ? esc(x) : '<b>' + esc(x) + '</b>'; }).join('<br>') + '</div><div class="gwf">🤖 ' + (w.ai == null ? '—' : w.ai) + '　👩‍🏫 <span class="tsc">' + [60, 70, 80, 90, 100].map(function (v) { return '<button data-ts="' + k + '" data-v="' + v + '" class="' + (w.ts === v ? 'on' : '') + '">' + v + '</button>'; }).join('') + '</span></div></div>'; }).join('') + '</div>' : '<div class="q">還 沒有 作品</div>');
  $('st').textContent = '✅ ' + CLS + ' 班（每 20 秒 自動 更新）' + new Date().toLocaleTimeString(); window.__T = { P: P, home: homeL }; }
/* ── 質性 分析（照 數字 自動 寫，老師 可以 直接 抄 給 學生／家長）── */
var HN = { cap: '句首 第一個 字母 大寫', cap2: '名字、I 的 大寫', space: '字 和 字 中間 空 一格', dot: '句尾 句點', apos: '縮寫 撇號（He’s／She’s）', wrong: '拼字（看 著 句子 打）' };
function tyQual(t) { if (!t || !t.ln || !t.ln.length) return '（這 一次 沒有 打字 資料）'; var h = {}, acc = [], spd = [], sec = [], cpm = [];
  t.ln.forEach(function (l) { acc.push(l.acc); spd.push(l.spd); sec.push(l.sec); cpm.push(l.cpm); for (var k in (l.h || {})) h[k] = (h[k] || 0) + l.h[k]; });
  var good = [], need = []; if (avg(acc) >= 90) good.push('打字 很 準（正確 平均 ' + avg(acc) + '）'); if (avg(spd) >= 70) good.push('打字 速度 快（每 分鐘 約 ' + avg(cpm) + ' 個 字母）');
  Object.keys(h).sort(function (a, b) { return h[b] - h[a]; }).forEach(function (k) { if (h[k] >= (k === 'wrong' ? 3 : 1)) need.push(HN[k] + '（提醒 ' + h[k] + ' 次）'); });
  if (avg(spd) != null && avg(spd) < 40) need.push('速度 比較 慢（每 分鐘 約 ' + avg(cpm) + ' 個 字母）➜ 多 熟悉 iPad 鍵盤 位置');
  if (!good.length) good.push('每 一句 都 堅持 打到 100% 正確');
  return '<b>👍 做得 好：</b>' + good.join('；') + '<br><b>🎯 要 加強：</b>' + (need.length ? need.join('；') : '沒有 明顯 的 問題，可以 挑戰 打 更 快'); }
function spQual(s) { if (!s || !s.ln || !s.ln.length) return '（這 一次 沒有 錄音 資料）'; var asp = {}, weak = {}, end = 0;
  s.ln.forEach(function (l) { (l.it || []).forEach(function (q) { (asp[q[0]] = asp[q[0]] || { s: 0, n: 0, fix: q[2] }).s += q[1]; asp[q[0]].n++; if (q[1] < 3) asp[q[0]].fix = q[2]; }); (l.weak || []).forEach(function (w) { weak[w] = (weak[w] || 0) + 1; }); if (!l.end) end++; });
  var A = Object.keys(asp).map(function (k) { return [k, asp[k].s / asp[k].n, asp[k].fix]; }).sort(function (a, b) { return b[1] - a[1]; });
  var W2 = Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a]; }).slice(0, 5);
  return '<b>📊 五 項（★ 滿分 3）：</b>' + A.map(function (a) { return esc(a[0].replace(/ /g, '')) + ' <span class="st">' + a[1].toFixed(1) + '</span>'; }).join('、') +
    '<br><b>👍 做得 好：</b>' + (A.length ? esc(A[0][0].replace(/ /g, '')) + ' 最 好' : '—') + '（發音 平均 ' + avg(s.ln.map(function (l) { return l.pr; })) + '、語調 平均 ' + avg(s.ln.map(function (l) { return l.in; })) + '）' +
    '<br><b>🎯 要 加強：</b>' + (A.length && A[A.length - 1][1] < 2.8 ? esc(A[A.length - 1][0].replace(/ /g, '')) + ' ➜ ' + esc(A[A.length - 1][2]) : '沒有 明顯 的 弱點') + (W2.length ? '；常 不 清楚 的 字：<b>' + W2.map(esc).join('、') + '</b>' : '') + (end ? '；句尾 語調 ' + end + ' 句 還 不 對' : ''); }
function fxName(k) { return k != null && FXL[k] ? FXL[k][0] + ' ' + FXL[k][1] : '—'; }
function photo(w) { if (!w) return ''; var c = w.c || {}; if (w.ok === 0) return '<div class="ph"><div class="lk">🔒 錄音 平均 沒有 到 80<br>沒有 解鎖 照片</div></div>';
  var L = PH[c.pet] || [], f = L.length ? L[(w.sd || 1) % L.length] : null, col = COL[String(c.col).split(' ')[0]] || '#FFD54A';
  return f ? '<div class="ph" style="--c1:' + col + '"><img src="ph/' + f[0] + '" alt=""></div><div class="cr">📷 ' + esc(f[1]) + '・' + esc(f[2]) + '</div>' : ''; }
function open1(id) { var p = person(id), d = p.d, w = p.ws[0], h = '<h2>' + esc(id) + nm(id) + (d && d.mate ? '<small class="note">　👥 跟 ' + esc(d.mate) + nm(d.mate) + ' 一組</small>' : '') + '</h2>';
  if (!w && !d) { h += '<div class="q">還 沒有 完成 Review 2 作品。</div>'; $('dd').innerHTML = h; $('ov').classList.add('on'); return; }
  h += '<div class="two"><div>' + photo(w) + '</div><div><div class="sent">' + (w ? lines(w.c).map(function (s, i) { return i ? esc(s) : '<b>' + esc(s) + '</b>'; }).join('<br>') : '') + '</div>' +
    '<div class="q">🤖 小老師 ' + (w && w.ai != null ? w.ai : '—') + ' 分　🪄 特效：' + fxName(w && w.fx) + '　⏱ ' + (d ? Math.round((d.sec || 0) / 60) + ' 分鐘' : '—') + '<br>' +
    p.ds.map(function (x) { return '<span class="tag ' + (x._h ? 'h' : 'c') + '">' + (x._h ? '🌙 課後' : '🏫 上課') + ' ' + new Date(x.t).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + '</span>'; }).join('') + '</div></div></div>';
  if (d) { h += '<h3>⌨️ 打字 ' + (d.ty.tot == null ? '—' : d.ty.tot) + ' 分（正確 80%＋速度 20%）</h3><div class="q">' + tyQual(d.ty) + '</div><table><tr><th>句</th><th class="l">句子</th><th>分數</th><th>🎯 正確</th><th>⚡ 速度</th><th>秒</th><th>打錯</th><th>提醒</th></tr>' +
      (d.ty.ln || []).map(function (l) { return '<tr><td>' + l.n + '</td><td class="l">' + esc(l.en) + '</td><td class="' + cls(l.tot) + '">' + l.tot + '</td><td>' + l.acc + '</td><td>' + l.spd + '</td><td>' + (l.sec == null ? '—' : l.sec) + '</td><td>' + (l.miss || 0) + '</td><td class="l">' + Object.keys(l.h || {}).map(function (k) { return HN[k].split('（')[0] + '✕' + l.h[k]; }).join('、') + '</td></tr>'; }).join('') + '</table>';
    h += '<h3>🎤 發音＋語調 ' + (d.sp.tot == null ? '—' : d.sp.tot) + ' 分（12/17 起：發音 90%＋語調 10%；以前 80%＋20%）</h3><div class="q">' + spQual(d.sp) + '</div><table><tr><th>句</th><th class="l">句子</th><th>▶ 聽</th><th>總分</th><th>發音</th><th>語調</th><th class="l">不 清楚 的 字</th></tr>' +
      (d.sp.ln || []).map(function (l) { return '<tr><td>' + l.n + '</td><td class="l">' + esc(l.en) + '</td><td><button class="play" id="pa' + l.n + '" onclick="playA(\'' + id + '\',' + l.n + ')" disabled>⏳</button></td><td class="' + cls(l.tot) + '">' + l.tot + '</td><td>' + l.pr + '</td><td>' + l.in + '</td><td class="l">' + (l.weak || []).map(esc).join('、') + '</td></tr>'; }).join('') + '</table>'; }
  $('dd').innerHTML = h; $('ov').classList.add('on'); AUD = {};
  LDB.get('rooms/9' + id.slice(0, 3) + '/r2a/' + id).then(function (v) { AUD = v || {}; for (var n = 1; n <= 6; n++) { var b = $('pa' + n); if (b) { var a = AUD[n] || AUD[String(n)]; b.disabled = !a; b.textContent = a ? '▶' : '—'; } } }, function () {}); }
var AUD = {}, AP = new Audio();
function playA(id, n) { var a = AUD[n] || AUD[String(n)]; if (!a) return; AP.pause(); AP.src = a.a; AP.play(); }
function closeD() { $('ov').classList.remove('on'); AP.pause(); }
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeD(); });
document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-ts]'); if (!t) return; var k = t.getAttribute('data-ts'), v = +t.getAttribute('data-v'); LDB.patch('rooms/9' + CLS + '/r2/' + k, { ts: v }); if (W[k]) W[k].ts = v; [].forEach.call(document.querySelectorAll('[data-ts="' + k + '"]'), function (x) { x.classList.toggle('on', x === t); }); });
clsUI(); load(); names(0);
