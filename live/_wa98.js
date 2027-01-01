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
  if (mx) c.push(set, 'g' + mx[1] + 'gm_' + mx[2]); else if (m) c.push(set, 'g' + m[1] + 'gm_' + m[3], 'g*r1_' + m[3]); else c.push(set, String(set).replace(/^g\d/, 'g*'));
  if (/^g[34]gm_vs-f2[a-eg]$/.test(set)) return set;   /* 2026-12-25 第一百五十次：⚔️ 左右對戰的期末主題 ＝ 也是加密的，用 vs/f2vs.js 換成題目 */
  if (F2SET(set)) return set;   /* 期末〔新版〕：題庫 加密，大螢幕 自己 解開（waF2）*/
  for (var i = 0; i < c.length; i++) if (QBF[c[i]]) return c[i]; return ''; }
/* 期末〔新版〕題庫 ＝ 這台 電腦 存 的 鑰匙 解開 g3mid/fin2enc.js ➜ g3mid/f2bank.js 換 成 一樣 的 格式 */
function waF2(k, cb) { var K = typeof F2 !== 'undefined' && F2.ok() && F2.saved(), mv = /^g([34])gm_vs-f2([a-eg])$/.exec(k); if (!K) { cb(null); return; }
  if (mv) { F2.dec(K, mv[2] === 'g' ? (mv[1] === '4' ? window.FIN2X4 : window.FIN2X3) : mv[1] === '4' ? window.FIN2E4 : window.FIN2E).then(function (B) { var b = F2VS.bank(B, '../g3mid/'); b.name = '⚔️ 左右對戰｜' + F2VS.nm(+mv[1], mv[2]); WA98.B[k] = b; cb(b); }, function () { cb(null); }); return; } var EN = /-g50$/.test(k) ? (/^g4/.test(k) ? window.FIN2X4 : window.FIN2X3) : /^g4/.test(k) ? window.FIN2E4 : window.FIN2E; if (!EN) { cb(null); return; }
  if (/-g50$/.test(k) && !window.F2ART && WA98.art !== 2) { (WA98.aq = WA98.aq || []).push([k, cb]); if (WA98.art) return; WA98.art = 1; var sa = document.createElement('script'); sa.src = '../vs/f2art.js'; sa.onload = sa.onerror = function () { var L = WA98.aq; WA98.art = 2; WA98.aq = []; L.forEach(function (x) { waBank(x[0], x[1]); }); }; document.head.appendChild(sa); return; }   /* 圖還沒有到 ➜ 全部先排隊（以前第二個人自己先做好，圖是空的）*/   /* 一格漫畫（形容詞、人物）的圖：第一次看這一種錯題才載入 */
    /* g50 ＝ 🎮 3D 闖關 25 題 */
  F2.dec(K, EN).then(function (B) { var b = F2BK(B, '../g3mid/'), nm = f2nm(k); if (nm) b.name += '｜' + nm; WA98.B[k] = b; cb(b); }, function () { cb(null); }); }
function waBank(k, cb) { if (WA98.B[k]) { cb(WA98.B[k]); return; } if (F2SET(k) || /^g[34]gm_vs-f2[a-eg]$/.test(k)) { waF2(k, cb); return; } var f = QBF[k]; if (!f) { cb(null); return; }
  fetch(BASE + 'live/qb/' + f + '.json').then(function (r) { return r.json(); }).then(function (j) { WA98.B[k] = j; cb(j); }, function () { cb(null); }); }
/* 全班 這 一場 的 作答 ➜ 每 一題：幾 人 答、幾 人 錯、每 個 選項 幾 人 */
function waAgg(v, t0) { var S = {}, ids = Object.keys(v || {}), X = typeof CRS !== 'undefined' && CRS.old && CRS.old.t === t0 ? CRS.old.o : null;   /* X ＝ 開始以前就有的作答（_cr_host.js crOld）；拿不到 ＝ 照舊看時間 */
  ids.forEach(function (id) { var pk = '', R = v[id] || {}, recs = Object.keys(R).filter(function (u) { var r = R[u]; return r && r.k && r.q && (X ? !X[id + '/' + u] : +r.at >= t0 - 60000); }).map(function (u) { return R[u]; })
      .sort(function (a, b) { return a.at - b.at; }), seen = {};
    recs.forEach(function (r) { var key = waKey(r.k); if (!key) return; (r.q || []).forEach(function (x) { if (!x || x.length < 3) return; var k = key + '#' + x[0], two = pk === k; pk = two ? '' : k; if (seen[k]) { if (two && seen[k] === 2 && !x[2]) { seen[k] = 1; S[k].w++; S[k].p[x[1]] = (S[k].p[x[1]] || 0) + 1; } return; } seen[k] = x[2] ? 2 : 1;   /* 🔢 排 順序 一組 ＝ 連著 兩筆：後 半 錯 ＝ 這 一題 錯 */
      var s = S[k] = S[k] || { k: key, qi: +x[0], n: 0, w: 0, p: {}, nm: r.k }; s.n++; if (!x[2]) { s.w++; s.p[x[1]] = (s.p[x[1]] || 0) + 1; } }); }); });
  return Object.keys(S).map(function (k) { return S[k]; }).filter(function (s) { return s.w > 0; })
    .sort(function (a, b) { return b.w - a.w || b.w / b.n - a.w / a.n || (a.k < b.k ? -1 : 1) || a.qi - b.qi; }); }
/* 圖 的 選項（四年級 第三、四課：r_bath_I ＝ 我 在 浴室）➜ 看得懂 的 字 */
var WAPIC = { bath: '🛁 浴室', kit: '🍳 廚房', bed: '🛏️ 臥室', din: '🍽️ 飯廳', liv: '🛋️ 客廳' }, WAWHO = { I: '我', B: '他', G: '她', mom: '媽媽', dad: '爸爸', gma: '奶奶', gpa: '爺爺' };
function waO(t) { t = String(t == null ? '' : t); var m = /^r_([a-z]+)_([A-Za-z]+)$/.exec(t); if (m && WAPIC[m[1]]) return WAPIC[m[1]] + '（' + (WAWHO[m[2]] || m[2]) + '）';
  m = /^r_([a-z]+)$/.exec(t); if (m && WAPIC[m[1]]) return WAPIC[m[1]]; return t; }
/* 🎤 口說題（2027-01-01，老師訊息 175「錯題分析：對學生和老師是最重要的」；總清單 1-4）：每一題的題目文字都一樣（看著句子，用英文說）➜ 一定要寫出「是哪一句」：一個英文字一欄，中文在正下方；唸到哪個字，那個字放大發光 */
function waSp(s) { return !!(s && s.q && s.q.ag && s.q.ag.length && /_vs-say/.test(s.k || '')); }
function waAg(q, c) { var N = q.ag.length; return '<span class="wa98ag ' + c + '">' + q.ag.map(function (x, k) { return '<span' + (/^[’']/.test(x[0]) ? ' class="wa98ct"' : /^[?？!！]$/.test(x[0]) ? ' class="wa98qt"' : '') + '><b>' + LV.esc(x[0]) + '</b><i>' + (x[1] ? LV.esc(x[1]) : '&nbsp;') + '</i></span>' + (/[.?!]$/.test(x[0]) && k < N - 1 && /^[A-Z]/.test(q.ag[k + 1][0]) ? '<em class="wa98br"></em>' : ''); }).join('') + '</span>'; }
function waZl(z) { return (String(z || '').match(/[^。？！]+[。？！]?/g) || []).map(function (x) { return '<span>' + LV.esc(x.trim()) + '</span>'; }).join(' '); }
function waHi(el, q) { clearInterval(WA98.hi); [].forEach.call(document.querySelectorAll('#wa98 .hi'), function (x) { x.classList.remove('hi'); }); if (!el || !q.au) return; var W = [].slice.call(el.children).filter(function (x) { return x.tagName === 'SPAN'; }), at = [], tl = 0, last = -1; q.ag.forEach(function (x) { at.push(tl); tl += String(x[0]).length + 1; });
  WA98.hi = setInterval(function () { if (!document.body.contains(el)) { clearInterval(WA98.hi); return; } var A = LV.AE, j = -1; if (A && !A.paused && !A.ended && isFinite(A.duration) && A.duration && String(A.src).split('/').pop() === String(q.au).split('/').pop()) { var p = Math.min(.999, Math.max(0, (A.currentTime - .05) / Math.max(.3, A.duration - .15))) * tl; for (j = W.length - 1; j > 0; j--) if (p >= at[j]) break; }
    if (j === last) return; last = j; W.forEach(function (w, k) { w.classList.toggle('hi', k === j); }); }, 50); }
function waSay3(s) { var z = s.p['-1'] || 0; return '<div class="waspb"><span class="y">✅ 說對了 <b>' + (s.n - s.w) + '</b> 人</span><span class="o">🟠 還不太像 <b>' + (s.w - z) + '</b> 人</span><span class="z">🤐 沒有說 <b>' + z + '</b> 人</span></div>'; }
/* ══ 🎮 3D 闖關 25 題（2027-01-02）：全班錯題分析 ＝ 一個畫面看得完：✖ 最多人選的（小、暗、紅）➜ ✔ 正確答案（最大、整塊黃）➜ 下面整句，字正下方中文；圖的題目放圖。資料 ＝ q.x5（g3mid/f2bank.js F2BKX）══ */
function wx5Z(z) { return String(z || '').trim().split(/\s+/).map(function (w) { return '<span>' + LV.esc(w) + '</span>'; }).join(' '); }   /* 一個詞一格：換行的時候不會把一個詞切成兩半 */
function wx5Ws(s) { return Object.keys(s.p).filter(function (p) { return +p > 0; }).sort(function (a, b) { return s.p[b] - s.p[a]; }); }
function wx5Q(q) { var t = q.x5.t; return t === 'A' ? '🔊 聽 3 個字：第一個字母是哪一個？' : t === 'B' ? '🔊 聽 3 個字：哪一個開頭不一樣？' : t === 'C' ? '🔊 聽對話，選對的圖' : t === 'D' ? '🔊 聽 4 句，排圖的順序' : t === 'E' ? '💬 選對的句子' : t === 'F' ? '✏️ 看圖，拼出單字' : t === 'N' ? '🔊 聽 3 個字：第 ' + (q.x5.k + 1) + ' 個字是哪一個？' : t === 'T' ? '🔊 聽 3 個字：哪一個是 ' + q.x5.g + '？' : String(q.q).replace(/^🔎 讀線索 ➜ /, '🔎 '); }
function wx5W(w, c, d) { var e = LV.esc, t = w[0]; d = d || 0; return '<span class="wx5w ' + (c || '') + '"><i class="em">' + (w[2] || '') + '</i><b>' + (d < 0 ? e(t) : e(t.slice(0, d)) + '<u>' + e(t.charAt(d)) + '</u>' + e(t.slice(d + 1))) + '</b><small>' + e(w[1]) + '</small></span>'; }
function wx5Df(a, b) { for (var i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) return Math.min(i, a.length - 1); return 0; }   /* 兩個字第一個不一樣的字母在第幾個 */
function wx5Body(s) { var q = s.q, x = q.x5, e = LV.esc, ws = wx5Ws(s), bad = ws.length ? +ws[0] : 0, late = s.p['-1'] || 0;
  var c = function (i, h) { return '<div class="wx5c ' + (i ? 'bad' : 'ok') + '"><em>' + (i ? '✖ ' + s.p[i] + ' 人選' : '✔ 正確答案') + '</em>' + h + '</div>'; }, two = function (f) { return '<div class="wx5r">' + (bad ? c(bad, f(bad)) + '<span class="wx5a">➜</span>' : '') + c(0, f(0)) + '</div>'; }, ag = q.ag && q.ag.length ? '<div class="wx5s">' + (q.au ? '<button class="wa98s" data-was="a">🔊</button>' : '') + waAg(q, 'wx5ag') + '</div>' + (q.az ? '<div class="wx5z">' + wx5Z(q.az) + '</div>' : '') : '', h = '';
  if (x.t === 'A') h = two(function (i) { return '<b class="lt">' + e(q.o[i]) + '</b>'; }) + '<div class="wx5r">' + (q.au ? '<button class="wa98s" data-was="a">🔊</button>' : '') + x.w.map(function (w) { return wx5W(w, 'f'); }).join('') + '</div>';
  else if (x.t === 'B') h = '<div class="wx5r">' + (q.au ? '<button class="wa98s" data-was="a">🔊</button>' : '') + x.w.map(function (w, k) { var i = q.o.indexOf(w[0]); return '<div class="wx5c ' + (k === 2 ? 'ok' : i === bad && bad ? 'bad' : 'no') + '">' + (k === 2 ? '<em>✔ 正確答案</em>' : i === bad && bad ? '<em>✖ ' + s.p[i] + ' 人選</em>' : '') + wx5W(w, k === 2 ? 'd' : 'f') + '</div>'; }).join('') + '</div><div class="wx5z">' + e(q.az) + '</div>';
  else if (x.t === 'N' || x.t === 'T') { var W0 = x.w.map(function (w) { return w[0]; }), R0 = W0[x.k], B0 = bad ? q.o[bad] : '', at = bad ? W0.indexOf(B0) : -1, NO = '①②③';   /* 四年級：三個字照聽到的順序排；正確 ＝ 黃色，最多人選的 ＝ 紅色；不一樣的那個字母換顏色 */
    h = '<div class="wx5r">' + (q.au ? '<button class="wa98s" data-was="a">🔊</button>' : '') + (bad && at < 0 ? c(bad, wx5W(x.ow[bad], 'd', wx5Df(B0, R0))) + '<span class="wx5a">➜</span>' : '') + x.w.map(function (w, k) { var y = k === x.k, b = k === at, n = x.t === 'N' ? NO.charAt(k) + ' ' : ''; return '<div class="wx5c ' + (y ? 'ok' : b ? 'bad' : 'no') + '">' + (y ? '<em>' + n + '✔ 正確答案</em>' : b ? '<em>' + n + '✖ ' + s.p[bad] + ' 人選</em>' : n ? '<em>' + n + '</em>' : '') + wx5W(w, y || b ? 'd' : '', y ? (bad ? wx5Df(R0, B0) : -1) : b ? wx5Df(B0, R0) : -1) + '</div>'; }).join('') + '</div>'; }
  else if (x.t === 'C') h = two(function (i) { return '<span class="im">' + x.im[i] + '</span><small>' + e(x.nm[i]) + '</small>'; }) + ag;
  else if (x.t === 'D') h = '<div class="wx5r d">' + x.ln.map(function (l, k) { return '<div class="wx5c ok"><em>' + (k + 1) + '</em><span class="im">' + l[0] + '</span><b class="ln">' + e(l[1]) + '</b><small>' + wx5Z(l[2]) + '</small></div>'; }).join('') + '</div>';
  else if (x.t === 'F') h = '<div class="wx5r">' + (x.im ? '<span class="im big">' + x.im + '</span>' : '') + c(0, '<b>' + e(q.o[0]) + '</b><small>' + e(x.zw) + '</small>') + '</div>' + ag;
  else h = two(function (i) { return '<b>' + e(q.o[i]) + '</b>' + (x.oz && x.oz[i] ? '<small>' + e(x.oz[i]) + '</small>' : ''); }) + ag;
  return '<div class="wa98card wx5" id="wx5"><div class="wx5h"><span class="wa98rk">' + (['🥇', '🥈', '🥉'][WA98.i] || '🔎') + ' 第 ' + (WA98.i + 1) + ' 名</span><span class="wa98w">❌ ' + s.w + ' 人答錯<small>（' + s.n + ' 人作答' + (late ? '，' + late + ' 人時間到' : '') + '）</small></span><span class="wx5q">' + e(wx5Q(q)) + '</span></div>' + h + '</div>'; }
function wx5Fit() { var o = document.getElementById('wx5'), b = o && o.parentNode; if (!o) return; for (var f = Math.min(b.clientHeight / 8.6, b.clientWidth / 23), k = 0; k < 34; k++, f *= .96) { o.style.fontSize = f + 'px'; if (o.scrollHeight <= o.clientHeight + 1 && o.scrollWidth <= o.clientWidth + 1 && b.scrollHeight <= b.clientHeight + 1) break; }
  var t = o.querySelector('.wx5q'), h = o.querySelector('.wx5h'), z = .72; h.style.fontSize = ''; while (t && t.scrollWidth > t.clientWidth + 1 && z > .36) { z -= .03; h.style.fontSize = z + 'em'; } }   /* 上面那一排：題目太長 ➜ 那一排縮小，不切掉 */
/* 前 5 名清單：句子太長 ➜ 那一行的字縮小，不切掉 */
function wx5Ln() { [].forEach.call(document.querySelectorAll('.wago .wa98ag.wagot'), function (t) { var L = t.children, B = t.querySelectorAll('b,i'), k = 1; if (!L.length) return; [].forEach.call(B, function (x) { x.style.fontSize = ''; }); var S = [].map.call(B, function (x) { return parseFloat(getComputedStyle(x).fontSize); }), ov = function () { return L[L.length - 1].getBoundingClientRect().right > t.getBoundingClientRect().right + .5; }; while (ov() && k > .8) { k -= .04; [].forEach.call(B, function (x, i) { x.style.fontSize = S[i] * k + 'px'; }); } for (var g = 0; ov() && L.length > 3 && g < 9; g++) { t.removeChild(L[g ? 1 : 0]); if (!g) { var d = document.createElement('span'); d.innerHTML = '<b style="font-size:' + S[0] * k + 'px">…</b><i>&nbsp;</i>'; t.insertBefore(d, t.firstChild); } } }); }   /* 還是太長 ➜ 前面幾個字換成 … */
addEventListener('resize', function () { wx5Fit(); if (document.querySelector('.wagov')) wx5Ln(); });
/* 前 5 名清單的那一行：單字題 ＝ 三個字；排順序 ＝ 四張小圖；其他 ＝ 最後一、兩句（字正下方中文）*/
function wx5Line(q) { var x = q.x5; if (x.t === 'D') return '<span class="wagot wx5l"><b>排順序</b>' + x.ln.map(function (l, k) { return '<span class="im"><em>' + (k + 1) + '</em>' + l[0] + '</span>'; }).join('') + '</span>'; var A = q.ag, n = 0, i = A.length, cut = 0; if (!/[ABNT]/.test(x.t)) { while (i > 0) { i--; n += A[i][0].length + 1; if (i > 0 && /[.?!]$/.test(A[i - 1][0]) && /^[A-Z]/.test(A[i][0])) { if (n > 30) break; cut = i; } } if (n <= 30) cut = 0; } return waAg({ ag: A.slice(cut) }, 'wagot'); }
/* 要記住的 3 件事：0 ＝ 照原本的做法（句子、短文、人物卡）*/
function wx5Pair(s) { var q = s.q, x = q.x5, ws = wx5Ws(s), i = ws.length ? +ws[0] : 0, o = { q: '', ae: q.ae || '', au: q.au || '', al: '', say: '', n: s.w, g: '', gz: '', b: '', bz: '' };
  if (x.t === 'A') { o.g = q.o[0]; o.b = i ? q.o[i] : ''; o.q = '👂 聽 3 個字：第一個字母 ＝ ？'; return o; }
  if (x.t === 'B') { var d = x.w[2], a = x.w.filter(function (w, k) { return k < 2 && w[0] === q.o[i]; })[0] || x.w[0], m = function (w, k) { return [w[0], w[1], [0, 1, k], w[3], '', '']; }; o.c = { same: 0, fs: 1, L: [m(a, 1), m(d, 2)] }; o.g = a[0] + ' ≠ ' + d[0]; return o; }
  if (x.t === 'N' || x.t === 'T') { var r0 = x.w[x.k], b0 = i ? x.ow[i] : x.w[x.k ? 0 : 1], mm = function (w, v, k) { var j = wx5Df(w[0], v[0]); return [w[0], w[1], [j, j + 1, k], w[3], '', '']; }; o.c = { same: 0, L: [mm(b0, r0, 1), mm(r0, b0, 2)] }; o.g = b0[0] + ' ≠ ' + r0[0]; return o; }   /* 四年級：選錯的字 ≠ 正確的字 */
  if (x.t === 'R') { o.g = q.o[0]; o.gz = x.oz[0]; if (i) { o.b = q.o[i]; o.bz = x.oz[i]; } return o; }
  if (x.t === 'C') { if (!x.e3) return null; o.g = x.e3[0][0]; o.gz = x.e3[0][1]; if (i) { o.b = x.e3[i][0]; o.bz = x.e3[i][1]; } return o; }
  if (x.t === 'D') return null; if (x.t === 'F') { o.g = q.o[0]; o.gz = x.zw; return o; } return 0; }
function waLsn(q) { return !!(q.al || (q.au && /🎧|聽/.test(String(q.q || '')))); }
function waOpen() { if (!waCan()) return; var c = waCfg(); WA98.busy = 1; waShell('<div class="wa98m">⏳ 讀取 全班 的 作答…</div>');
  var done = function (v) { WA98.busy = 0; var L = waAgg(v, +c.t).slice(0, 3); WA98.i = 0; WA98.L = [];
    if (!L.length) { waShell('<div class="wa98m">🎉 這一次 全班 沒有 答錯 的 題目<br><small>（或是 平板 還 在 送：等 5 秒 再 按 一次〔🔄 重新 整理〕）</small></div>'); return; }
    var k = 0; L.forEach(function (s) { waBank(s.k, function (b) { s.q = b && b.qs && b.qs[b.ix ? b.ix.indexOf(s.qi) : s.qi]; s.bn = b && b.name; if (++k < L.length) return;
      WA98.L = L.filter(function (x) { return x.q; }); if (!WA98.L.length) { waShell('<div class="wa98m">找不到 題目（題庫 還 沒 更新）</div>'); return; } waDraw(1); }); }); };
  if (typeof LDB === 'undefined' || !LDB.on()) { done({}); return; }
  LDB.get('rooms/' + H.code + '/crw').then(done, function () { done({}); }); }
function waShell(body) { var o = document.getElementById('wa98'); if (!o) { o = document.createElement('div'); o.id = 'wa98'; document.body.appendChild(o); }
  o.innerHTML = '<div class="wa98h"><span>🔍 錯題 分析：這 一次 全班 錯 最多 的 前 3 題</span><span class="wa98t" id="wa98t"></span><button class="ghost hsay'+(H.say?'':' off')+'">'+sayTx()+'</button><button id="wa98r" class="ghost">🔄 重新 整理</button><button id="wa98x" class="ghost">✖ 關閉</button></div><div class="wa98c" id="wa98c">' + body + '</div><div class="wa98nav" id="wa98n"></div>';
  o.classList.add('on'); o.classList.toggle('wag', !!WAG.on); }
function waDraw(auto) { var L = WA98.L, s = L[WA98.i]; if (!s) return; var q = s.q, esc = LV.esc; if (q.x5) { waDraw5(s, auto); return; }
  var rk = ['🥇', '🥈', '🥉'];
  var tabs = L.map(function (x, i) { return '<button class="wa98tb' + (i === WA98.i ? ' on' : '') + '" data-wai="' + i + '">第 ' + (i + 1) + ' 名</button>'; }).join('');
  var ws = Object.keys(s.p).filter(function (p) { return +p > 0; }), mx = ws.sort(function (a, b) { return s.p[b] - s.p[a]; })[0], known = ws.length > 0;
  var opts = (q.o || []).map(function (o, i) { var c = i === 0 ? s.n - s.w : (s.p[i] || 0), pc = s.n ? Math.round(c / s.n * 100) : 0, top = known && String(i) === String(mx);
    return '<div class="wa98o' + (i === 0 ? ' ok' : top ? ' bad' : '') + '"><span class="wa98m1">' + (i === 0 ? '✅' : top ? '👥' : '') + '</span><span class="wa98ot">' + esc(waO(o)) + (top ? '<small>最 多 人 選 的 錯 答案</small>' : '') + '</span>' +
      (known || i === 0 ? '<span class="wa98br"><span class="wa98bar"><i style="width:' + pc + '%"></i></span><b class="wa98pc">' + pc + '%（' + c + ' 人）</b></span>' : '') + '</div>'; }).join('');
  var nt = s.p['-1'] ? '<div class="wa98nt">⏰ 時間 到 沒 作答：' + s.p['-1'] + ' 人</div>' : '';
  var ans = q.cmp ? waCmp(q.cmp) : q.ae ? '<div class="wa98a"><div class="wa98al">✅ 正確 答案</div><div class="wa98ag">' + (q.ag && q.ag.length ? q.ag.map(function (x) { return '<span' + (/^[’']/.test(x[0]) ? ' class="wa98ct"' : '') + '><b>' + esc(x[0]) + '</b><i>' + (x[1] ? esc(x[1]) : '&nbsp;') + '</i></span>'; }).join('') : '<span><b>' + esc(q.ae) + '</b></span>') + '</div>' + (q.az ? '<div class="wa98az">' + esc(q.az) + '</div>' : '') + '</div>' : '';
  document.getElementById('wa98t').innerHTML = tabs; var sp = waSp(s);
  document.getElementById('wa98c').innerHTML = '<div class="wa98card' + (sp ? ' waspc' : '') + '"><div class="wa98top"><span class="wa98rk">' + (rk[WA98.i] || '🔎') + ' 第 ' + (WA98.i + 1) + ' 名</span><span class="wa98w">' + (sp ? '🎤 ' + s.w + ' 人 沒說對<small>（' + s.n + ' 人 說，' : '❌ ' + s.w + ' 人 答錯<small>（' + s.n + ' 人 作答，') + Math.round(s.w / s.n * 100) + '%）</small></span><span class="wa98g">' + esc(String(s.bn || '').replace(/^.*｜/, '')) + '</span></div>' +
    (sp ? '<div class="waspm">' + (q.au ? '<button class="wa98s" data-was="a">🔊</button>' : '') + waAg(q, 'waspg') + '</div>' + (q.az ? '<div class="wa98az waspz">' + esc(q.az) + '</div>' : '') + waSay3(s) + '</div>' :
    '<div class="wa98q">' + (q.au || q.al ? '<button class="wa98s" data-was="q">🔊</button>' : '') + esc(q.cmp ? waO(q.q).replace(/？.*$/, '？') : waO(q.q)) + (q.show ? '<b class="wa98sh">' + esc(q.show) + '</b>' : '') + '</div>' +
    (known ? '' : '<div class="wa98nt">（這 個 遊戲 只 記 對 錯，沒有 記 選 了 哪 一個）</div>') + (q.cmp ? '' : '<div class="wa98os">' + opts + '</div>') + nt +
    '<div class="wa98ex">' + ans + (q.h ? '<div class="wa98h2">💡 為什麼：' + esc(q.h) + '</div>' : '') + '</div></div>');
  if (sp) waHi(document.querySelector('.waspg'), q);
  document.getElementById('wa98n').innerHTML = '<button class="ghost" data-wan="-1"' + (WA98.i ? '' : ' disabled') + '>◀ 上 一題</button>' + (q.au ? '<button class="big wa98s2" data-was="a">🔊 唸 正確 答案</button>' : '') + '<button class="big go" data-wan="1"' + (WA98.i < L.length - 1 ? '' : ' disabled') + '>下 一題 ▶</button>';
  if (auto && q.au && H.say) setTimeout(function () { if (WA98.L[WA98.i] === s && document.getElementById('wa98')) LV.say(q.au, q.ae, 1); }, 900); }
function waDraw5(s, auto) { var L = WA98.L, q = s.q; document.getElementById('wa98t').innerHTML = L.map(function (x, i) { return '<button class="wa98tb' + (i === WA98.i ? ' on' : '') + '" data-wai="' + i + '">第 ' + (i + 1) + ' 名</button>'; }).join(''); document.getElementById('wa98c').innerHTML = wx5Body(s);
  document.getElementById('wa98n').innerHTML = '<button class="ghost" data-wan="-1"' + (WA98.i ? '' : ' disabled') + '>◀ 上 一題</button><button class="big go" data-wan="1"' + (WA98.i < L.length - 1 ? '' : ' disabled') + '>下 一題 ▶</button>'; wx5Fit(); setTimeout(wx5Fit, 60); var a = document.querySelector('.wx5ag'); if (a) waHi(a, q);
  if (auto && q.au && H.say) setTimeout(function () { if (WA98.L[WA98.i] === s && document.getElementById('wa98')) LV.say(q.au, q.ae, 1); }, 900); }
/* 老師 2026-12-30 訊息 169：兩個字放在一起比，不同的字首音用兩種顏色（藍、橘）；一樣的 ＝ 同一種綠色；上面是注音，🔊 ＝ 聽這個字 */
function waCmp(c) { var e = LV.esc, one = function (x, i) { var r = x[2] || [0, 1, 1], k = 'k' + r[2]; return '<div class="wacd ' + k + '"><span class="wact">' + e(x[4] || '') + '</span><span class="wacz">' + (x[5] ? e(x[5]).replace(/\^(.)/, '<sup>$1</sup>') : '&nbsp;') + '</span><b class="wacw">' + e(x[0].slice(0, r[0])) + '<u>' + e(x[0].slice(r[0], r[1])) + '</u>' + e(x[0].slice(r[1])) + '</b><i>' + e(x[1] || '') + '</i>' + (x[3] ? '<button class="wacs" data-wac="' + i + '">🔊 聽</button>' : '') + '</div>'; };
  return '<div class="wac"><div class="wacr">' + one(c.L[0], 0) + '<div class="wacm ' + (c.same ? 'y' : 'n') + '"><b>' + (c.same ? '⭕' : '❌') + '</b><span>' + (c.same ? '一樣' : '不一樣') + '</span></div>' + one(c.L[1], 1) + '</div></div>'; }
document.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('[data-wac]') : null; if (!b) return; var s = WA98.L[WA98.i], x = s && s.q && s.q.cmp && s.q.cmp.L[+b.getAttribute('data-wac')]; if (!x) return; e.stopPropagation(); var d = b.parentNode; d.classList.add('on'); LV.say(x[3], x[0], 1, function () { d.classList.remove('on'); }); }, true);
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
function waAvgPage() { var c = waCfg(), K = typeof crK === 'function' ? crK() : 1, g = String(H.cls).charAt(0), A = (typeof crRows === 'function' ? crRows() : []).filter(function (x) { return x.n > 0 && !x.few; }).map(function (x) { return x.s; });
  var me = A.length ? Math.round(A.reduce(function (x, y) { return x + y; }, 0) / A.length * 10) / 10 : null;
  waShell('<div class="wa98m">⏳ 讀取 各 班 的 平均…</div>'); waTtl('🏫 班級 平均'); var rr0 = document.getElementById('wa98r'); if (rr0) rr0.style.display = 'none'; var hs0 = document.querySelector('#wa98 .hsay'); if (hs0) hs0.style.display = 'none';   /* 這一頁不唸答案；位置讓給「🔒 幾台鎖好了」*/ document.getElementById('wa98t').innerHTML = '<span class="wagst">① 🏫 班級 平均 ➜ ② 🔍 錯題 分析 ➜ ③ 🏆 頒獎 典禮</span><span class="crlk"></span>'; waHd1();
  var draw = function (M) { if (!WAG.on) return; var prev = M[H.cls] ? +M[H.cls].a : null, L = caIn(H.cls) ? (CLS[g] || []).filter(caIn) : [];
    var rows = L.map(function (k) { var v = String(k) === String(H.cls) ? me : (M[k] ? +M[k].a : null);
      return '<div class="wagr' + (String(k) === String(H.cls) ? ' me' : '') + (v == null ? ' no' : '') + '" style="--cc:' + clsCol(k) + '"><b>' + LV.esc(k) + ' 班</b><span class="wagbt"><i data-w="' + (v == null ? 0 : Math.max(2, Math.min(100, v))) + '"></i></span><strong>' + (v == null ? '還沒玩過' : Math.round(v * K * 10) / 10 + ' 分') + '</strong></div>'; }).join('');
    var one = me == null ? '這 一場 還 沒有 人 答 滿 5 題' : prev != null && me > prev ? '🚀 ' + LV.esc(H.cls) + ' 班 比 上一次 進步 ' + Math.round((me - prev) * K * 10) / 10 + ' 分！' : '🏁 ' + LV.esc(H.cls) + ' 班 加油，下一次 再 往上！';
    document.getElementById('wa98c').innerHTML = '<div class="wagav"><div class="wagring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="wgbg"/><circle cx="60" cy="60" r="52" class="wgfg" id="wagfg" pathLength="100" stroke-dasharray="0 100"/></svg><div class="wagnum"><small>本班 這一次</small><b id="wagn">0</b><small>分' + (K > 1 ? '（滿分 ' + K * 100 + '）' : '') + '</small></div></div>' +
      '<div class="wagside"><div class="wagone">' + one + '</div>' + (L.length ? '<div class="wagsub">同一個主題才比：<b>' + LV.esc(crTN(c)) + '</b><br>每一班最近一次的平均（算答滿 5 題的人）</div><div class="wagbars">' + rows + '</div>' : '<div class="wagsub"><b>' + LV.esc(crTN(c)) + '</b><br>算答滿 5 題的人</div>') + '</div></div>';
    document.getElementById('wa98n').innerHTML = '<span class="wagct" id="wagct"></span><button class="big go" id="wagnx">▶ 下一步：🔍 錯題 分析</button>';
    var t0 = Date.now(), D = 1400, tgt = me || 0; (function tick() { if (!WAG.on || !document.getElementById('wagn')) return; var p = Math.min(1, (Date.now() - t0) / D), v = Math.round(tgt * p * (2 - p) * 10) / 10;
      document.getElementById('wagn').textContent = Math.round(v * K * 10) / 10; document.getElementById('wagfg').setAttribute('stroke-dasharray', (tgt * p * (2 - p)) + ' 100'); if (p < 1) requestAnimationFrame(tick); })();
    setTimeout(function () { [].forEach.call(document.querySelectorAll('.wagbt i'), function (e, i) { setTimeout(function () { e.style.width = e.getAttribute('data-w') + '%'; }, i * 220); }); }, 300);
    var n = window.__WAGFAST ? 3 : 10; (function cd() { var e = document.getElementById('wagct'); if (!WAG.on || !e) return; if (n <= 0) { waGate2(); return; } e.textContent = n + ' 秒 後 自己 往下'; n--; WAG.T = setTimeout(cd, 1000); })(); };
  if (typeof caLoad === 'function') caLoad(crTK(c), draw); else draw({}); }
/* ② 前 5 題 長條 總覽 */
function waGate2() { if (!WAG.on) return; clearTimeout(WAG.T); var c = waCfg(); waShell('<div class="wa98m">⏳ 讀取 全班 的 作答…</div>');
  var done = function (v) { if (!WAG.on) return; var L = waAgg(v, +c.t).slice(0, 5), k = 0; WAG.L = [];
    if (!L.length) { waGateDone('🎉 這一次 全班 沒有 答錯 的 題目'); return; }
    L.forEach(function (s) { waBank(s.k, function (b) { s.q = b && b.qs && b.qs[b.ix ? b.ix.indexOf(s.qi) : s.qi]; s.bn = b && b.name; if (++k < L.length) return;
      WAG.L = L.filter(function (x) { return x.q; }); WA98.L = WAG.L.slice(0, 3); WA98.i = 0; if (!WAG.L.length) { waGateDone('找不到 題目（題庫 還 沒 更新）'); return; } waOver(); }); }); };
  if (typeof LDB === 'undefined' || !LDB.on()) { done({}); return; }
  LDB.get('rooms/' + H.code + '/crw').then(done, function () { done({}); }); }
function waIco(q) { return waLsn(q) ? '👂' : q.pic || /r_/.test(String((q.o || [])[0])) ? '🖼' : q.dc || q.t ? '🧩' : '📝'; }
function waOver() { waTtl('🔍 錯題 分析：這 一次 全班 錯 最多 的 前 5 名'); var rr = document.getElementById('wa98r'); if (rr) rr.style.display = ''; var L = WAG.L, mx = Math.max.apply(null, L.map(function (s) { return s.w; }));
  document.getElementById('wa98t').innerHTML = '<span class="wagst">② 📊 全班 錯題 前 ' + L.length + ' 名（點 一題 ＝ 看 答案）</span>'; waHd1();
  document.getElementById('wa98c').innerHTML = '<div class="wagov">' + L.map(function (s, i) { var sp = waSp(s); return '<button class="wago' + (i < 3 ? ' must' : '') + (sp || s.q.x5 ? ' sp' : '') + (WAG.seen[i] ? ' seen' : '') + '" data-wagi="' + i + '"><span class="wagoi">' + (sp ? '🎤' : waIco(s.q)) + '</span>' + (s.q.x5 ? wx5Line(s.q) : sp ? waAg(s.q, 'wagot') : '<span class="wagot">' + LV.esc(waO(s.q.q)).slice(0, 60) + '</span>') +
    '<span class="wagob"><i data-w="' + Math.max(4, s.w / mx * 100) + '"></i><b>' + s.w + (sp ? ' 人 沒說對 ／ ' + s.n + ' 人 說' : ' 人 錯 ／ ' + s.n + ' 人 答') + '</b></span><span class="wagok">' + (WAG.seen[i] ? '✔ 看過' : i < 3 ? '👀 一定 要 看' : '想 看 再 點') + '</span></button>'; }).join('') + '</div>';
  if (L.some(function (s) { return s.q.x5; })) wx5Ln();
  setTimeout(function () { [].forEach.call(document.querySelectorAll('.wagob i'), function (e, i) { setTimeout(function () { e.style.width = e.getAttribute('data-w') + '%'; }, i * 250); }); }, 200);
  waNav(); }
function waNeed() { var n = Math.min(3, WAG.L.length), k = 0; for (var i = 0; i < n; i++) if (WAG.seen[i]) k++; return n - k; }
function waNav(cur) { var need = waNeed(), nx = cur == null ? 0 : cur + 1, h = '';
  if (cur != null) h += '<button class="ghost" id="wagov">📊 回 總覽</button>' + (WAG.L[cur].q.au ? '<button class="big wa98s2" data-was="a">🔊 唸 正確 答案</button>' : '');
  if (nx < Math.min(3, WAG.L.length)) h += '<button class="big go" id="wagq" data-wagi="' + nx + '"' + (cur != null && !WAG.seen[cur] ? ' disabled' : '') + '>' + (cur == null ? '▶ 開始 看 第 1 題' : '▶ 下一題（第 ' + (nx + 1) + ' 題）') + '</button>';
  if (!need && wr3(WAG.L).length) h += '<button class="big go wr3b" id="wr3o">📌 今天 全班 要 記住 的 ' + wr3(WAG.L).length + ' 件 事 ➜</button>';
  h += '<button class="big wagaw' + (need ? ' off' : '') + '" id="wagaw"' + (need ? ' disabled' : '') + '>' + (need ? '🔒 先 看完 ' + need + ' 題 才 頒獎' : '🏆 下一步：頒獎 典禮') + '</button>';
  document.getElementById('wa98n').innerHTML = h; }
function waGateDone(msg) { document.getElementById('wa98c').innerHTML = '<div class="wa98m">' + msg + '</div>'; document.getElementById('wa98n').innerHTML = '<button class="big wagaw" id="wagaw">🏆 下一步：頒獎 典禮</button>'; }
function waShowQ(i) { WA98.L = WAG.L; WA98.i = i; waDraw(0); document.getElementById('wa98t').innerHTML = '<span class="wagst">② 🔍 第 ' + (i + 1) + ' 題' + (i < 3 ? ' ／ ' + Math.min(3, WAG.L.length) : '') + '</span>'; waHd1(); waNav(i);
  var s = WAG.L[i], q = s.q, ok = function () { if (!WAG.on || WA98.i !== i) return; WAG.seen[i] = 1; waNav(i); };
  if (q.au && H.say) setTimeout(function () { if (WAG.on && WA98.i === i) LV.say(q.au, q.ae, 1, ok); }, 700); else setTimeout(ok, window.__WAGFAST ? 300 : 6000);
  setTimeout(ok, window.__WAGFAST ? 400 : 15000); }
document.addEventListener('click', function (e) { var t = e.target; if (!t.closest || !WAG.on) return;
  var w = t.closest('[data-wai]'); if (w) { e.stopPropagation(); waShowQ(+w.getAttribute('data-wai')); return; }
  if (t.closest('[data-wan]')) { e.stopPropagation(); return; }
  if (t.closest('#wagnx')) { waGate2(); return; }
  if (t.closest('#wr3o')) { try { LV.stopSay(); } catch (x) {} wr3Page(); return; }
  var b = t.closest('[data-wagi]'); if (b && !b.disabled) { waShowQ(+b.getAttribute('data-wagi')); return; }
  if (t.closest('#wagov')) { try { LV.stopSay(); } catch (x) {} waOver(); return; }
  b = t.closest('#wagaw'); if (b && !b.disabled) { waGateEnd(); return; }
  if (t.closest('#wa98x')) { waGateEnd(); return; } }, true);
/* ══ 2026-12-22 第一百四十五次（優化 計畫 第三節 (2) 最後 1 頁）：📌 今天 全班 要 記住 的 3 件 事 ══
 *   前 5 題 ➜ 每 一題「最多 人 選 的 錯 答案」跟「正確 答案」只 差 哪 一個 字 ➜「✖ She ＝ 她 ➜ ✔ He ＝ 他」；一樣 的 一對 合 成 一張，最多 3 張。
 *   一張 一張 出來、唸 正確 的 句子（🔊 開 的 時候）。存 起來 ➜ 下一節 課 選 這 一班，設定 頁 出現〔📌 上一次 要 記住 的 3 件 事〕：先 想 ➜ 點 一下 才 公布（自己 想 出來 比 再 看 一次 記得 久）。
 *   期末〔新版〕（f2…）的 題目 不 可以 上 雲端 ➜ 只 記 在 這台 電腦。沒有 學生 資料。 */
var WR3 = { L: [], T: 0, M: {}, i: -1, rv: 0 };
function wr3Z(t) { return String(t || '').replace(/[\s。？！，,.?!]/g, ''); }
function wr3Zh(w) { var k = String(w).replace(/’/g, "'").toLowerCase(), C = {}, r = ''; for (var b in WA98.B) ((WA98.B[b] || {}).qs || []).forEach(function (q) { (q.ag || []).forEach(function (x) { if (String(x[0]).replace(/[.,?!]/g, '').replace(/’/g, "'").toLowerCase() === k) { var z = wr3Z(x[1]); if (z && !/^（/.test(z)) C[z] = (C[z] || 0) + 1; } }); });
  for (var z in C) if (!r || C[z] > C[r]) r = z; return r; }   /* 最 多 題 用 的 那 一個 中文 */
/* 中文 詞 ➜ 英文（從 同 一份 題庫 的 逐字 中文 倒 過來 查；縮寫 尾巴 ’s 不 算）*/
function wr3En(z) { for (var b in WA98.B) { var Q = (WA98.B[b] || {}).qs || []; for (var i = 0; i < Q.length; i++) { var A = Q[i].ag || []; for (var j = 0; j < A.length; j++) if (wr3Z(String(A[j][1]).replace(/（[^）]*）/g, '')) === z && /^[A-Za-z]+[.,?!]?$/.test(A[j][0])) return String(A[j][0]).replace(/[.,?!]/g, ''); } } return ''; }
function wr3W(t) { return String(t || '').match(/[A-Za-z0-9]+(?:[’'][A-Za-z]+)?/g) || []; }
/* 英文 字 ➜ 中文：先 查 字表；縮寫 查 不到 ＝ 前面 的 字＋是（She’s ＝ 她是）*/
function wr3Zh2(w) { var z = wr3Zh(w), m; if (!z && (m = /^([A-Za-z]+)[’'](s|m|re)$/.exec(w))) { z = wr3Zh(m[1]); if (z && { m: /^i$/i, s: /^(he|she|it|who|what|that|this|how)$/i, re: /^(you|we|they)$/i }[m[2]].test(m[1])) z += '是'; else z = ''; } return /[＝：:]/.test(z) || z.length > 9 ? '' : z; }
/* 老師 2026-12-23：嚴禁 wrong input ➜ ✖ 那 一邊 只 放「真的 有 這個 字」的（有 中文 的 字、自然發音 的 字、字母）；錯 的 英文（don’t can、My’m、拼錯 的 字）一律 不 放，只 放 正確 答案 */
function wr3Pair(s) { if (waSp(s)) return { sp: 1, q: '', ae: s.q.ae || '', au: s.q.au || '', az: s.q.az || '', ag: s.q.ag, al: '', say: '', n: s.w, g: s.q.ae || '', gz: '', b: '', bz: '' };   /* 🎤 口說：給中文，想一想英文怎麼說 ➜ 公布整句（字正下方中文）*/
  if (s.q.x5) { var p5 = wx5Pair(s); if (p5 !== 0) return p5; }
  var q = s.q, ph = /_(ph|vs-ph|vs-hw|la|lw|lf|az)|[-_](az|hw)/.test(s.k || ''), cln = function (t) { t = waO(t); return /^(❌|✖|（?(答錯|拼錯|放錯|沒 ?答對))/.test(t) && !/一樣|Same|Different|True|False/.test(t) ? '' : String(t).replace(/（[^（）]*(答錯|拼錯|沒 ?對|錯 ?了)[^（）]*）/g, '').trim(); };
  var ws = Object.keys(s.p).filter(function (p) { return +p > 0; }).sort(function (a, b) { return s.p[b] - s.p[a]; }), r = cln((q.o || [])[0]), w = ws.length ? cln(q.o[ws[0]]) : '', en = /^[A-Za-z0-9’' .,?!]+$/, o = { q: waO(q.q), ae: q.ae || '', au: q.au || '', al: q.al || '', say: q.say || '', n: s.w, gz: '', bz: '' }, m;
  if (q.cmp) { o.c = q.cmp; o.q = ''; o.b = ''; o.g = q.cmp.L[0][0] + (q.cmp.same ? ' ＝ ' : ' ≠ ') + q.cmp.L[1][0]; return o; }   /* 一樣／不一樣 ➜ 兩個字並排比，兩種顏色 */
  if ((/^\s*📋/.test(o.q) && !q.sec) || q.sec === 'D' || q.nc || !r) return null;   /* 期末〔新版〕：看 表格 可以 比；🔢 排 順序 沒有 一對 */ if ((m = /改成\s*([A-Za-z’']+)\s*$/.exec(r))) { r = m[1]; w = (/錯在\s*([A-Za-z’']+)/.exec((q.o || [])[0]) || [])[1] || ''; }
  if (en.test(r) && (!w || en.test(w))) { var R = wr3W(r), W = wr3W(w), a = 0, z = 0, one = R.length < 2 && W.length < 2;
    if (!one && w) { while (a < R.length && a < W.length && R[a].toLowerCase() === W[a].toLowerCase()) a++; while (z < R.length - a && z < W.length - a && R[R.length - 1 - z].toLowerCase() === W[W.length - 1 - z].toLowerCase()) z++;
      R = R.slice(a, R.length - z); W = W.slice(a, W.length - z); if (R.length !== 1 || W.length !== 1) { R = [r]; W = []; } }   /* 只 差 一個 字 才 比 那 一個 字；差 很多 ＝ 放 整句 正確 的 */
    else if (!one) R = [r]; else { R = [r]; W = w ? [w] : []; }
    o.g = R.join(' '); var z1 = R.map(wr3Zh2), z2 = W.map(wr3Zh2); o.gz = o.g !== r || R.length === 1 ? (z1.every(Boolean) ? z1.join('') : '') : '';
    if (W.length === R.length && W.length && W.length < 3 && (z2.every(Boolean) || (one && (ph || W[0].length < 3)))) { o.b = W.join(' '); o.bz = z2.every(Boolean) ? z2.join('') : ''; } else o.b = '';
    if (!o.gz && q.az && one && wr3W(q.ae).length === 1 && wr3W(q.ae)[0].toLowerCase() === o.g.toLowerCase() && String(q.az).length <= 9 && !/[＝：:]/.test(q.az)) o.gz = String(q.az); }
  else { /* 中文 選項 ➜ 也 只 留 不 一樣 的 那 一個 詞，再 換 回 英文（她 很 強壯。／他 很 強壯。 ➜ She ＝ 她、He ＝ 他）*/
    var cw = function (t) { return String(t).replace(/（[^）]*）/g, '').split(/\s+/).map(wr3Z).filter(Boolean); }, Rz = cw(r), Wz = cw(w), i0 = 0, j0 = 0; while (i0 < Rz.length && i0 < Wz.length && Rz[i0] === Wz[i0]) i0++; while (j0 < Rz.length - i0 && j0 < Wz.length - i0 && Rz[Rz.length - 1 - j0] === Wz[Wz.length - 1 - j0]) j0++;
    Rz = Rz.slice(i0, Rz.length - j0); Wz = Wz.slice(i0, Wz.length - j0); var rz = Rz.join(''), wz = Wz.join(''), ge = '', be = wz ? wr3En(wz) : '', eq = wr3W(q.q);
    (q.ag || []).forEach(function (x) { if (!ge && rz && wr3Z(x[1]) === rz) ge = String(x[0]).replace(/[.,?!]/g, ''); }); if (!ge && eq.length === 1 && String(q.q).length < 24) ge = eq[0];
    if (rz && ge && !/^[’']/.test(ge)) { o.g = ge; o.gz = rz; o.b = be; o.bz = be ? wz : ''; } else { o.g = r; o.b = String(w).length > 26 ? '' : w; } }
  if (!o.g || o.g.length > 48) return null;
  /* 問 的 那 一句：不 可以 先 看到 答案；聽力 ＝ 👂 */
  var has = function (t) { return new RegExp('(^|[^A-Za-z’])' + o.g.replace(/[^A-Za-z0-9 ]/g, '.') + '(?![A-Za-z’])', 'i').test(t); }, kq = String(o.q).split(/　|🧩|🔓/).map(function (x) { return x.trim(); }).filter(function (x) { return x && !has(x); });
  if (!o.gz) { o.q = /一樣|Same|Different/.test(o.g) ? String(o.q).replace(/[🔊👯🎧]/gu, '').trim() : /聽|🎧|🔊|👂/.test(o.q) && (o.al || o.au) ? '👂 聽 一聽 ＝ ？' : kq[0] || (q.az && !has(q.az) ? q.az : '正確 的 是 哪 一個？'); o.q = String(o.q).slice(0, 60); } else o.q = '';
  return o; }
function wr3Card(o, i) { if (o.sp) return '<button class="wr3c wr3sp' + (WR3.rv ? ' hid' : '') + '" data-wr3="' + i + '"><span class="wr3n">' + (i + 1) + '</span><span class="wr3q"><i class="wr3sq">🎤 用 英文 怎麼 說？</i><b class="wr3sz">' + waZl(o.az) + '</b></span><span class="wr3r">' + waAg(o, 'wr3g wr3ag') + '</span>' + (o.au ? '<span class="wr3s">🔊 再 聽 一次</span>' : '') + '<span class="wr3h">👆 想 好 了 ➜ 點 一下</span></button>';
  var e = LV.esc, ab = function (x) { return '<b>' + e(x) + '</b>'; }, big = function (x) { return String(x).length > 24 ? ' xl' : String(x).length > 9 ? ' lg' : ''; };
  if (o.c) { var one = function (x) { var r = x[2]; return '<span class="wr3k k' + r[2] + '"><i>' + (x[5] ? e(x[5]).replace(/\^(.)/, '<sup>$1</sup>') : '&nbsp;') + '</i><b>' + e(x[0].slice(0, r[0])) + '<u>' + e(x[0].slice(r[0], r[1])) + '</u>' + e(x[0].slice(r[1])) + '</b><em>' + e(x[1] || '') + '</em></span>'; };
    return '<button class="wr3c wr3cc' + (WR3.rv ? ' hid' : '') + '" data-wr3="' + i + '"><span class="wr3n">' + (i + 1) + '</span><span class="wr3q">' + (WR3.rv ? '先 想 一想：' : '') + (o.c.fs ? '這兩個字的開頭一樣嗎？' : '這兩個字 一樣嗎？') + '</span><span class="wr3r">' + one(o.c.L[0]) + '<span class="wr3a">' + (o.c.same ? '＝' : '≠') + '</span>' + one(o.c.L[1]) + '</span><span class="wr3s">🔊 ' + (o.c.same ? '一樣' : '不一樣') + '</span><span class="wr3h">👆 想 好 了 ➜ 點 一下</span></button>'; }
  var bl = o.ae && wr3W(o.ae).length > 1 && o.gz && o.gz === o.bz ? String(o.ae).replace(new RegExp('(^|[^A-Za-z])' + o.g.replace(/[^A-Za-z0-9 ]/g, '.') + '(?![A-Za-z])'), '$1＿＿＿') : '';   /* am／is／are 中文 都 是「是」➜ 問 句子 裡 要 填 哪 一個 */
  var ask = bl && bl !== o.ae ? e(bl) : o.gz ? '<b class="zh">' + e(o.gz) + '</b> ＝ ？' : e(o.q);
  return '<button class="wr3c' + (WR3.rv ? ' hid' : '') + '" data-wr3="' + i + '"><span class="wr3n">' + (i + 1) + '</span><span class="wr3q">' + (WR3.rv ? '先 想 一想：' : '') + ask + '</span><span class="wr3r">' +
    (o.b ? '<span class="wr3x' + big(o.b) + '"><i>✖</i>' + ab(o.b) + (o.bz ? '<em>' + e(o.bz) + '</em>' : '') + '</span><span class="wr3a">➜</span>' : '') + '<span class="wr3g' + big(o.g) + '"><i>✔</i>' + ab(o.g) + (o.gz ? '<em>' + e(o.gz) + '</em>' : '') + '</span></span>' +
    (o.ae && wr3W(o.ae).length > 1 && wr3W(o.ae).join() !== wr3W(o.g).join() ? '<span class="wr3s">' + (o.au ? '🔊 ' : '') + e(o.ae) + '</span>' : o.au ? '<span class="wr3s">🔊 再 聽 一次</span>' : '') + '<span class="wr3h">👆 想 好 了 ➜ 點 一下</span></button>'; }
function wr3(L) { var K = {}, out = []; (L || []).forEach(function (s) { var o = s.q ? wr3Pair(s) : null; if (!o) return; var k = o.g.toLowerCase(), k2 = (o.b || '').toLowerCase(); if (!K[k] && K[k2] && K[k2].b.toLowerCase() === k) k = k2;   /* 同 一個 答案、同 一對 ＝ 只 出 一張 */ if (K[k]) { K[k].n += o.n; return; } K[k] = o; out.push(o); }); return out.slice(0, 3); }
function wr3Say(o, cb) { if (o.sp) { var hc = document.querySelectorAll('.wr3c')[WR3.L.indexOf(o)]; if (hc) waHi(hc.querySelector('.wr3ag'), o); }
  if (o.c && H.say && o.c.L[0][3] && o.c.L[1][3]) { LV.say(o.c.L[0][3], o.c.L[0][0], 1, function () { LV.say(o.c.L[1][3], o.c.L[1][0], 1, cb); }); return; } if (H.say && (o.au || o.al)) LV.say(o.au || o.al, o.ae || o.say || '', 1, cb); else if (cb) setTimeout(cb, 900); }
function wr3Page() { WR3.L = wr3(WAG.L); WR3.rv = 0; wr3Draw(); wr3Save();
  var i = 0, go = function () { var c = document.querySelectorAll('.wr3c'); if (!WAG.on || !c.length || i >= c.length) { [].forEach.call(c, function (x) { x.classList.remove('sp'); }); return; } [].forEach.call(c, function (x, j) { x.classList.toggle('sp', j === i); }); c[i].classList.add('in'); var o = WR3.L[i++]; var d = 0, nx = function () { if (d) return; d = 1; clearTimeout(WR3.T); setTimeout(go, 350); }; WR3.T = setTimeout(nx, window.__WAGFAST ? 300 : 7000); setTimeout(function () { wr3Say(o, nx); }, 450); }; go(); }
function waTtl(t) { var e = document.querySelector('.wa98h>span'); if (e) e.textContent = t; }
/* 上面只留一個標題：右邊那一格寫了「② …」➜ 左邊的大標題收起來 */
function waHd1() { var o = document.getElementById('wa98'); if (o) o.classList.toggle('wag1', !!document.querySelector('#wa98t .wagst')); }
function wr3Draw() { document.getElementById('wa98t').innerHTML = ''; waHd1(); waTtl(WR3.rv ? '📌 上一次 全班 要 記住 的 ' + WR3.L.length + ' 件 事：先 想，再 點 一下' : '📌 今天 全班 要 記住 的 ' + WR3.L.length + ' 件 事'); [].forEach.call(document.querySelectorAll('#wa98r'), function (x) { x.style.display = 'none'; });
  document.getElementById('wa98c').innerHTML = '<div class="wr3">' + WR3.L.map(wr3Card).join('') + '</div>';
  document.getElementById('wa98n').innerHTML = WR3.rv ? '<button class="big go" id="wr3cl">✔ 複習 好 了</button>' : '<button class="ghost" id="wagov">📊 回 總覽</button><button class="big wagaw" id="wagaw">🏆 下一步：頒獎 典禮</button>'; wr3Fit(); }
/* 兩個字並排比：字太長（umbrella、window）➜ 那一張卡的兩個字一起縮小，不跑出卡片 */
function wr3Fit() { [].forEach.call(document.querySelectorAll('.wr3cc'), function (c) { var K = c.querySelectorAll('.wr3k'), B = c.querySelectorAll('.wr3k b'), k = 0, ov = function () { var r = c.getBoundingClientRect(); return [].some.call(K, function (x) { var y = x.getBoundingClientRect(); return y.width && (y.right > r.right - 6 || y.left < r.left + 6); }); }; [].forEach.call(B, function (b) { b.style.removeProperty('font-size'); }); if (!B.length) return; var f = parseFloat(getComputedStyle(B[0]).fontSize); while (ov() && k++ < 12) { f *= .94; [].forEach.call(B, function (b) { b.style.setProperty('font-size', f + 'px', 'important'); }); } }); }
/* 存 起來（一班 一份，只 留 最近 一次）*/
function wr3Save() { var c = waCfg(), d = { t: Date.now(), nm: String(typeof crName === 'function' && CRS.cfg ? crName() : '').slice(0, 40), L: WR3.L }; if (!WR3.L.length || !H.cls) return; WR3.M[H.cls] = d; try { localStorage.setItem('cr_rm3_' + H.cls, JSON.stringify(d)); } catch (e) {}
  if (!/^f2[a-egr]/.test((c && c.set) || '') && typeof LDB !== 'undefined' && LDB.on()) LDB.must('PUT', 'rooms/' + H.code + '/rm3', d, 3); }
/* 設定 頁：選 了 班 ➜ 有 上一次 的 才 出現；今天 剛 做 的（3 小時 內）不 出現 */
function wr3Box() { var k = H.cls; if (!k) return ''; if (!(k in WR3.M)) { var d = null; try { d = JSON.parse(localStorage.getItem('cr_rm3_' + k) || 'null'); } catch (e) {} WR3.M[k] = d; if (typeof LDB !== 'undefined' && LDB.on()) LDB.get('rooms/0' + k + '/rm3').then(function (v) { if (v && v.L && v.L.length && (!WR3.M[k] || v.t > WR3.M[k].t)) { WR3.M[k] = v; if (H.cls === k) wr3Put(); } }, function () {}); }
  var m = WR3.M[k]; if (!m || !m.L || !m.L.length || (Date.now() - m.t < 3 * 36e5 && !window.__WR3NOW)) return ''; var t = new Date(m.t + 288e5);
  return '<button class="wr3go" data-wr3go="1"><b>📌 上課 先 複習 1 分鐘</b><span>' + LV.esc(k) + ' 班 上一次（' + (t.getUTCMonth() + 1) + ' 月 ' + t.getUTCDate() + ' 日' + (m.nm ? '，' + LV.esc(m.nm) : '') + '）全班 最多 人 錯 的 ' + m.L.length + ' 件 事 ➜</span></button>'; }
function wr3Put() { var o = document.getElementById('wr3box'); if (o) o.innerHTML = wr3Box(); }
document.addEventListener('click', function (e) { var t = e.target; if (!t.closest) return;
  if (t.closest('[data-wr3go]')) { var m = WR3.M[H.cls]; if (!m) return; waShell(''); WR3.L = m.L; WR3.rv = 1; wr3Draw(); return; }
  if (t.closest('#wr3cl')) { waClose(); return; }
  var b = t.closest('[data-wr3]'); if (b) { b.classList.remove('hid'); b.classList.add('in'); try { LV.stopSay(); } catch (x) {} wr3Say(WR3.L[+b.getAttribute('data-wr3')]); } });
