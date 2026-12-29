/* review2/_test.js — 📝 前測／後測＋😊 動機 問卷 的 畫面（ES5；review2/_test_build.js 塞進 test.html）
 * 2026-12-27 老師（402 班 12/28）：test.html?f=re ＝ 前測的「聽、讀」重做 7 題（題目完全不同，_test_data.js reForm()）；不做問卷、打字、說；存 rooms/9班級/r2t2/號碼/re，舊的 pre 不動；老師看板送「前測」＝ 新的聽、讀＋舊的打字、說。
 * 網址：test.html?f=pre｜post（&ids=40201,40215&back=1 ＝ 從 短文 頁 自動 帶 過來，做完 回 短文 頁）
 * 順序：每 一個 人 ① 😊 問卷 ➜ ② 🎯 挑戰（A 聽 ➜ B 讀 ➜ C 打 ➜ D 說）➜ 下 一個 人。
 * 成績：g4gm_r2-pre／g4gm_r2-post（m:'g'，20 格 ＝ 每 格 5 分）；Firebase rooms/9班級/r2t2/號碼/pre｜post、問卷 rooms/9班級/r2q2/號碼/pre｜post（只有 5 碼）。 */
var $ = function (s) { return document.querySelector(s); };
function qp(k) { var m = new RegExp('[?&]' + k + '=([^&#]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }
 /* post2 ＝ 第二次後測（第二篇寫完；12 題全部沒考過、沒有問卷；存 r2t2/號碼/post2、成績代號最後是 -post2）*/
var F = qp('f') === 'post' ? 'post' : qp('f') === 'post2' ? 'post2' : qp('f') === 're' ? 're' : 'pre', RE = F === 're', P2 = F === 'post2', FN2 = P2 ? '第二次後測' : F === 'post' ? '後測' : '前測', BACK = qp('back') === '1', BK = qp('back');   /* back：1 ＝ 回 寫 短文、2 ＝ 回 大廳、3 ＝ 回 作品牆（第八十四次）*/
var FM = TD[F], ITEMS = FM.items, SVL = TSV.filter(function (x) { return !x.off && (F === 'post' || !x.po); });
var T = { ids: [], who: 0, mode: 1, sv: {}, si: 0, ii: 0, ans: [], pts: [], t0: 0, recBest: [], wr: [] };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function scr(id) { [].forEach.call(document.querySelectorAll('.scr'), function (s) { s.classList.toggle('on', s.id === id); }); window.scrollTo(0, 0); }
function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function okId(id) { return /^4\d{2}(0[1-9]|[12]\d|30)$/.test(id); }
function me() { return T.ids[T.who]; }
function tag() { return T.ids.length > 1 ? (T.who ? '🅱 ' : '🅰 ') + me() : '🙋 ' + me(); }
/* 聲音（網站 美式 女聲 預錄）*/
var AU = new Audio(), AUT = null;
function akey(s) { return String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase(); }
function say(s, cb) { clearTimeout(AUT); var k = STAUD[akey(s)]; if (!k) { if (cb) AUT = setTimeout(cb, 300); return; } AU.pause(); AU.src = 'st/' + k[0];
  var done = false, f = function () { if (done) return; done = true; clearTimeout(AUT); if (cb) cb(); }; AU.onended = f; AU.onerror = f; AUT = setTimeout(f, (k[1] + 1.5) * 1000);
  try { var p = AU.play(); if (p && p.catch) p.catch(f); } catch (e) { f(); } }
function say2(s, cb) { say(s, function () { setTimeout(function () { say(s, cb); }, 700); }); }
/* 中文 唸 題目（問卷；平板 沒有 中文 聲音 ＝ 按鈕 不 出現）*/
function zhOk() { return !!(window.speechSynthesis && window.SpeechSynthesisUtterance); }
function zhSay(t) { if (!zhOk()) return; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/\s+/g, '')); u.lang = 'zh-TW'; u.rate = 0.9; speechSynthesis.speak(u); } catch (e) {} }
/* 圖 */
function pic(w, c) { if (c) return '<span class="sw" style="background:' + (TCOL[w] || '#999') + '"></span>'; return '<span class="em">' + (TPIC[w] || '❓') + '</span>'; }
/* ── 開始 ── */
function boot() {
  var ids = qp('ids').split(',').filter(okId);
  $('#ttl').textContent = RE ? '📝 Review 2 前測：聽、讀' : P2 ? '🏆 Review 2 第二次後測' : F === 'pre' ? '📝 Review 2 前測（暖身 挑戰）' : '📝 Review 2 後測（進步 挑戰）';
  if (ids.length) { T.ids = ids; T.mode = ids.length; introGo(); return; }
  scr('home');
}
function start(mode) { T.mode = mode; var go = function () { var id = window.SCID && okId(SCID) ? SCID : ''; if (!id) { kpAsk(0); return; } T.ids = [id]; if (mode === 2) kpAsk(1); else introGo(); };
  if (typeof scGate === 'function') scGate(go); else go(); }
var KP = '', KW = 0;
function kpAsk(w) { KW = w; KP = ''; $('#kd').textContent = ''; $('#kmsg').textContent = w ? '👥 第二位 同學：打 自己 的 班級＋座號（5 碼）' : '🙋 打 你 的 班級＋座號（5 碼，例 40201）'; $('#kov').classList.add('on'); }
function kpKey(k) { if (k === 'del') KP = KP.slice(0, -1); else if (k === 'ok') return kpOk(); else if (KP.length < 5) KP += k; $('#kd').textContent = KP; }
function kpOk() { if (!okId(KP)) { $('#kmsg').textContent = '❌ 5 碼：班級（例 402）＋座號（01～30）'; return; }
  if (KW && KP === T.ids[0]) { $('#kmsg').textContent = '❌ 這 是 第一位 同學 的 號碼'; return; }
  $('#kov').classList.remove('on'); if (KW) { T.ids = [T.ids[0], KP]; introGo(); } else { T.ids = [KP]; if (T.mode === 2) kpAsk(1); else introGo(); } }
/* ── 第八十四次：做過 的 不 再 做（這 台 平板 或 Firebase）── */
function tDone(id, cb) { try { if (localStorage.getItem('r2t2:' + F + ':' + id)) { cb(1); return; } } catch (e) {}
  if (!(/^\d{5}$/.test(id) && window.LDB && LDB.on())) { cb(0); return; } var fin = 0, t = setTimeout(function () { if (!fin) { fin = 1; cb(0); } }, 2500);
  LDB.get('rooms/9' + id.slice(0, 3) + '/r2t2/' + id + '/' + F).then(function (v) { if (fin) return; fin = 1; clearTimeout(t);
    if (v) try { localStorage.setItem('r2t2:' + F + ':' + id, JSON.stringify(v)); } catch (e) {} cb(v ? 1 : 0); }, function () { if (fin) return; fin = 1; clearTimeout(t); cb(0); }); }
function backGo() { if (BK === '1') location.replace('story.html?pre=1&res=1'); else if (BK === '2') location.replace('index.html'); else if (BK === '3') location.replace('wall.html?my=1'); else location.href = P2 ? 'index.html' : F === 'post' ? 'wall.html?my=1' : 'story.html'; }
/* 重做聽、讀：一定要先有「前測」（打字、說用舊的分數）；雲端說沒有 ➜ 帶去做完整的前測；網路問不到 ➜ 照樣做 */
function reFirst(cb) { var n = T.ids.length, no = []; T.ids.forEach(function (id) { var one = function (none) { if (none) no.push(id); if (--n) return; if (no.length) { location.replace('test.html?f=pre&back=' + (BK || '2') + '&ids=' + no.join(',')); return; } cb(); };
    var h = null; try { h = localStorage.getItem('r2t2:pre:' + id); } catch (e) {} if (h || !(window.LDB && LDB.on())) return one(0); var fin = 0, t = setTimeout(function () { if (!fin) { fin = 1; one(0); } }, 2500);
    LDB.get('rooms/9' + id.slice(0, 3) + '/r2t2/' + id).then(function (v) { if (fin) return; fin = 1; clearTimeout(t); if (v && v.pre) try { localStorage.setItem('r2t2:pre:' + id, JSON.stringify(v.pre)); } catch (e) {} one(!(v && v.pre)); }, function () { if (fin) return; fin = 1; clearTimeout(t); one(0); }); }); }
function introGo() { if (T.__ck) return introGo0(); if (RE && !T.__rf) { T.__rf = 1; return reFirst(introGo); } var ids = T.ids, left = [], k = 0;
  ids.forEach(function (id) { tDone(id, function (d) { if (!d) left.push(id); if (++k < ids.length) return; T.__ck = 1;
    if (!left.length) { scr('done'); $('#dwho').textContent = ids.join(' ＋ '); $('#dsc').textContent = '✅'; $('#dbars').innerHTML = '';
      $('#dmsg').innerHTML = RE ? '✅ 聽、讀已經做過了，不用再做！' : P2 ? '✅ 第二次後測已經做過了，不用再做！' : '✅ 已經 做過 ' + (F === 'pre' ? '前測' : '後測') + '＋問卷 了，不用 再 做！'; $('#dnext').innerHTML = BK === '1' ? '✍️ 開始 寫 寵物 短文 ➜' : BK === '3' ? '📱 看 班級 動態牆 ➜' : '🏠 回 Review 2'; T.who = 9; return; }
    left.sort(function (x, y) { return ids.indexOf(x) - ids.indexOf(y); }); T.ids = left; T.mode = left.length; introGo0(); }); }); }
function introGo0() {
  var two = T.ids.length > 1;
  $('#iwho').textContent = two ? '👥 ' + T.ids[0] + ' ＋ ' + T.ids[1] : '🙋 ' + T.ids[0];
  /* 從任務地圖來的（前一頁已經說過要做什麼）、自己一台 ➜ 少一頁，直接公平動畫 ➜ 題目 */
  if (RE && !two && BK) { T.who = 0; personGo(); return; }
  if (RE) { document.querySelector('#intro h1').textContent = '📝 前測：聽、讀'; $('#igo').setAttribute('onclick', 'personGo()');
    $('#isteps').innerHTML = '<div class="ist"><b>全部是新題目，只有 7 題</b>（約 3 分鐘）</div><div class="ist"><span class="n">🎧</span> 聽 ➜ 選圖（4 題）</div><div class="ist"><span class="n">📖</span> 讀短文 ➜ 回答（3 題）</div><div class="ist"><span class="n">✅</span> 打字、說：上次做過了，不用再做</div>' + (two ? '<div class="ist two">👥 兩個人輪流：🅰 ' + T.ids[0] + ' 先做完，再把平板交給 🅱 ' + T.ids[1] + '</div>' : '');
    T.who = 0; $('#igo').textContent = two ? '👉 開始（🅰 ' + T.ids[0] + ' 先）' : '👉 開始'; scr('intro'); return; }
  if (P2) { document.querySelector('#intro h1').textContent = '🏆 第二次後測'; $('#igo').setAttribute('onclick', 'personGo()');
    $('#isteps').innerHTML = '<div class="ist"><b>第二篇寫完了！看看自己又進步多少</b>（12 題新題目，約 7 分鐘）</div><div class="ist"><span class="n">🎧</span> 聽 4 題　<span class="n">📖</span> 讀 3 題</div><div class="ist"><span class="n">⌨️</span> 打 3 句　<span class="n">🎤</span> 說 2 句</div><div class="ist"><span class="n">✅</span> 沒有問卷，直接開始</div>' + (two ? '<div class="ist two">👥 兩個人輪流：🅰 ' + T.ids[0] + ' 先做完，再把平板交給 🅱 ' + T.ids[1] + '</div>' : '');
    T.who = 0; $('#igo').textContent = two ? '👉 開始（🅰 ' + T.ids[0] + ' 先）' : '👉 開始'; scr('intro'); return; }
  $('#isteps').innerHTML = (F === 'pre' ? '<div class="ist"><b>開始 學 Review 2 以前，先 做 兩件 小事</b>（約 6 分鐘）</div>' : '<div class="ist"><b>' + (BK === '3' ? '短文 寫完 了！' : 'Review 2 學完 了！') + '看看 自己 進步 多少</b>（約 12 分鐘）</div>') +
    '<div class="ist"><span class="n">①</span> 😊 我 的 英文 心情（' + SVL.length + ' 題）<small>沒有 對 錯，照 真心 選</small></div>' +
    '<div class="ist"><span class="n">②</span> 🎯 ' + (F === 'pre' ? '暖身' : '進步') + ' 挑戰（🎧 聽 ➜ 📖 讀 ➜ ⌨️ 打 ➜ 🎤 說）<small>' + (F === 'pre' ? '看看 你 現在 會 多少；不會 的 猜 一個 就好，' : '') + '老師 用來 看 你 進步 多少</small></div>' +
    (two ? '<div class="ist two">👥 兩個 人 <b>輪流</b>：🅰 ' + T.ids[0] + ' 先 做 完，再 把 平板 交給 🅱 ' + T.ids[1] + '（另一位 先 不要 看、不要 說 答案 喔）</div>' : '');
  T.who = 0; $('#igo').textContent = two ? '👉 開始（🅰 ' + T.ids[0] + ' 先）' : '👉 開始'; scr('intro');
}
function personGo(q1) { if (q1 !== 1 && window.QUIET) { QUIET.once(function () { personGo(1); }, { kind: 'both' }); return; }   /* 🤫 老師 2026-12-29 訊息 143：前後測有聽力題、也要用英文說 ➜ 先演「全程安靜」；時間從按了以後才開始算 */
  T.sv = {}; T.si = 0; T.ii = 0; T.ans = []; T.pts = []; T.recBest = []; T.wr = []; T.t0 = Date.now(); T.svd = 0; $('#swho').textContent = tag();
  pLoad(function (o, qd) {
    if (RE || P2) { if (o && +o.ii > 0) { T.ii = Math.min(+o.ii || 0, ITEMS.length - 1); T.ans = pArr(o.ans, T.ii); T.pts = pArr(o.pts, T.ii); T.wr = pArr(o.wr, T.ii); T.t0 = Date.now() - (+o.el || 0); } T.svd = 1; fair(P2 ? 'post' : 'pre', function () { if (T.ii > 0) pToast('💾 接著上次：第 ' + (T.ii + 1) + ' 題'); itGo(); }); return; }
    if (qd || (o && o.svd)) { T.svd = 1;   /* 😊 問卷 做過 了 ＝ 不 再 問 */
      if (o && (+o.ii > 0 || o.st === 't')) { T.ii = Math.min(+o.ii || 0, ITEMS.length - 1); T.ans = pArr(o.ans, T.ii); T.pts = pArr(o.pts, T.ii); T.wr = pArr(o.wr, T.ii); T.t0 = Date.now() - (+o.el || 0);
        fair(F, function () { pToast('💾 接著 上次：🎯 挑戰 第 ' + (T.ii + 1) + ' 題'); itGo(); }); return; }
      pToast('✅ 😊 問卷 已經 做過 了 ➜ 直接 🎯 挑戰'); tIntro(); return; }
    if (o && +o.si > 0) { T.sv = o.sv || {}; T.si = Math.min(+o.si, SVL.length - 1); }
    fair('sv', function () { if (T.si > 0) pToast('💾 接著 上次：😊 問卷 第 ' + (T.si + 1) + ' 題'); svGo(); }); }); }
/* ── 第一百五十次（老師：「在前測、後測、動機問卷之前，請以秒懂動畫告訴學生：為求成績公平，請務必由作答學生自己一個人作答，另外一位同學嚴禁提示任何答案」）── review2/_fair.js；動畫的時間不算作答時間 */
function fair(k, go) { if (typeof FAIR === 'undefined') { go(); return; } var s = Date.now(), n = T.who ? 0 : 1;
  FAIR.show({ k: k, a: tag(), b: T.ids.length > 1 ? (n ? '🅱 ' : '🅰 ') + T.ids[n] : '', go: function () { T.t0 += Date.now() - s; go(); } }); }
function tGo() { fair(F, itGo); }
/* ── 第八十四次：做 一半 自動 存（每 選 一題 就 存；這 台 平板＋Firebase rooms/9班級/r2p2/號碼/pre｜post）──*/
function pArr(x, n) { var a = []; for (var i = 0; i < n; i++) a[i] = x && x[i] != null ? x[i] : null; return a; }
function pPath() { var id = me(); return /^\d{5}$/.test(id) && window.LDB && LDB.on() ? 'rooms/9' + id.slice(0, 3) + '/r2p2/' + id + '/' + F : ''; }
function pSave(st) { var id = me(); if (!okId(id)) return; var o = { si: T.si, sv: T.sv, svd: T.svd ? 1 : 0, ii: T.ii, ans: pArr(T.ans, T.ii), pts: pArr(T.pts, T.ii), wr: pArr(T.wr, T.ii), el: Date.now() - T.t0, st: st || '', t: Date.now() };
  try { localStorage.setItem('r2p2:' + F + ':' + id, JSON.stringify(o)); } catch (e) {} var p = pPath(); if (p) try { LDB.set(p, o); } catch (e) {} }
function pClear() { var id = me(); try { localStorage.removeItem('r2p2:' + F + ':' + id); } catch (e) {} var p = pPath(); if (p) try { LDB.del(p); } catch (e) {} }
function pLoad(cb) { var id = me(), o = null, q = null; try { o = JSON.parse(localStorage.getItem('r2p2:' + F + ':' + id) || 'null'); q = localStorage.getItem('r2q2:' + F + ':' + id); } catch (e) {}
  if (o || q || !pPath()) { cb(o, !!q); return; } var fin = 0, t = setTimeout(function () { if (!fin) { fin = 1; cb(null, false); } }, 2500);
  Promise.all([LDB.get(pPath()), LDB.get('rooms/9' + id.slice(0, 3) + '/r2q2/' + id + '/' + F)]).then(function (v) { if (fin) return; fin = 1; clearTimeout(t);
    if (v[1]) try { localStorage.setItem('r2q2:' + F + ':' + id, JSON.stringify(v[1])); } catch (e) {} cb(v[0] || null, !!v[1]); }, function () { if (fin) return; fin = 1; clearTimeout(t); cb(null, false); }); }
function pToast(t) { var d = document.createElement('div'); d.className = 'r2toast'; d.textContent = t;
  d.setAttribute('style', 'position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:70;background:#FFD54A;color:#2A1A00;font-size:clamp(20px,2.8vh,26px);font-weight:900;padding:10px 22px;border-radius:18px;box-shadow:0 6px 20px rgba(0,0,0,.4);max-width:92vw;text-align:center');
  document.body.appendChild(d); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 3200); }
/* ── ① 😊 問卷 ── */
var FACE = [[4, '😄', '非常 同意'], [3, '🙂', '同意'], [2, '😐', '不 同意'], [1, '😟', '非常 不 同意']];
function svGo() { var x = SVL[T.si]; scr('sv');
  $('#sprog').innerHTML = SVL.map(function (_, n) { return '<b class="' + (n < T.si ? 'done' : n === T.si ? 'now' : '') + '"></b>'; }).join('') + '<span>' + (T.si + 1) + '／' + SVL.length + '</span>';
  $('#sq').innerHTML = esc(x.t);
  $('#sfaces').innerHTML = FACE.map(function (f) { return '<button class="face' + (T.sv[x.k] === f[0] ? ' on' : '') + '" data-v="' + f[0] + '" onclick="svPick(' + f[0] + ')"><span>' + f[1] + '</span><b>' + f[2] + '</b></button>'; }).join('');
  $('#sback').disabled = T.si === 0; $('#szh').hidden = !zhOk(); }
function svPick(v) { var x = SVL[T.si]; T.sv[x.k] = v; [].forEach.call(document.querySelectorAll('.face'), function (b) { b.classList.toggle('on', +b.getAttribute('data-v') === v); });
  if (T.si < SVL.length - 1) { T.si++; pSave(); T.si--; } setTimeout(function () { if (T.si < SVL.length - 1) { T.si++; svGo(); } else openGo(); }, 350); }
function svBack() { if (T.si > 0) { T.si--; svGo(); } }
function openGo() { scr('svo'); $('#sotxt').value = ''; }
function svDone() { var o = String($('#sotxt').value || '').slice(0, 200); saveSv(o); T.svd = 1; pSave('t'); tIntro(); }
function saveSv(o) { var id = me(), rec = { a: T.sv, o: o, n: SVL.length, t: Date.now() };
  try { localStorage.setItem('r2q2:' + F + ':' + id, JSON.stringify(rec)); } catch (e) {}
  if (/^\d{5}$/.test(id) && window.LDB && LDB.on()) LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2q2/' + id + '/' + F, rec); }
/* ── ② 🎯 挑戰 ── */
var PART = { A: ['🎧', 'Listen and choose.', '聽 ➜ 選 圖'], B: ['📖', 'Read and choose.', '讀 短文 ➜ 回答'], C: ['⌨️', 'Type it the right way.', '照 規則 打 句子（大寫、空格、句點）'], D: ['🎤', 'Read it out loud.', '大聲 唸 出 句子'] };
function tIntro() { scr('tin'); $('#tiwho').textContent = tag(); [].forEach.call(document.querySelectorAll('#tin i[data-p]'), function (e) { var k = e.getAttribute('data-p'); e.textContent = ITEMS.filter(function (x) { return x.p === k; }).length; }); }
function itGo() { var x = ITEMS[T.ii]; scr('tst'); $('#twho').textContent = tag();
  $('#tprog').innerHTML = ITEMS.map(function (it, n) { return '<b class="p' + it.p + (n < T.ii ? ' done' : n === T.ii ? ' now' : '') + '"></b>'; }).join('');
  var P = PART[x.p]; $('#thead').innerHTML = '<span class="pt">' + P[0] + ' ' + x.p + '</span> ' + P[1] + '<small>' + P[2] + '</small>';
  var b = $('#tbody'); b.className = 'tbody t-' + x.type; T.lock = 0;
  if (x.type === 'lw' || x.type === 'ls') {
    b.innerHTML = '<button class="spk" onclick="say(ITEMS[T.ii].au)">🔊 Listen again<small>再 聽 一次</small></button><div class="opts">' + optHTML(x, function (w) { return pic(w, x.c); }) + '</div>';
    setTimeout(function () { say2(x.au); }, 400);
  } else if (x.type === 'rd') {
    b.innerHTML = '<div class="story"><div class="st">' + esc(FM.story.t) + '</div>' + FM.story.s.map(esc).join(' ') + '</div><div class="q">' + esc(x.q) + '<small>' + esc(x.zh) + '</small></div><div class="opts' + (x.k === 'txt' ? ' txt' : '') + '">' +
      optHTML(x, function (w) { return x.k === 'txt' ? '<span class="tw">' + esc(w) + '</span>' : x.k === 'col' ? pic(w, 1) + '<span class="lb">' + esc(w) + '</span>' : pic(w) + '<span class="lb">' + esc(w) + '</span>'; }) + '</div>';
  } else if (x.type === 'wr') {
    b.innerHTML = '<div class="tiles">' + x.tiles.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</div><div class="q">✏️ 這些 字 照 順序，打 成 一個 <b>正確 的 句子</b><small>第一個 字母 大寫、字 和 字 中間 空 一格、最後 加 句點</small></div>' +
      '<input class="inp" id="winp" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" oninput="$(\'#wgo\').disabled=!this.value.trim()" placeholder="⌨️ 在 這裡 打"><button class="big b3" id="wgo" disabled onclick="wrGo()">✅ 打好 了</button>';
    setTimeout(function () { var i = $('#winp'); if (i) i.focus(); }, 250);
  } else spGo();
}
function optHTML(x, f) { var o = shuf(x.o); return o.map(function (w) { return '<button class="opt" data-w="' + esc(w) + '" onclick="pickOpt(this)">' + f(w) + '</button>'; }).join(''); }
function pickOpt(b) { if (T.lock) return; T.lock = 1; var x = ITEMS[T.ii], w = b.getAttribute('data-w'), ok = w === x.o[0]; b.classList.add('pk');
  AU.pause(); rec(ok ? x.pts : 0, ok ? 1 : 0, w); setTimeout(nextIt, 450); }
function rec(p, c, a) { T.pts[T.ii] = p; T.ans[T.ii] = c; T.wr[T.ii] = a; }
/* ⌨️ 書寫：5 個 小 檢查 各 1 分（第一個 字母 大寫、其他 大寫 對、空格 對、拼字＋撇號 對、句點）*/
function wrCheck(v, t) { v = String(v).replace(/[‘’`´]/g, "'").replace(/\s+$/, ''); t = t.replace(/[’]/g, "'");
  var tw = t.replace(/\.$/, '').split(' '), body = v.replace(/[.。]+$/, ''), vw = body.split(' ');
  var c1 = v.charAt(0) === t.charAt(0);
  var lw = body.replace(/\s+/g, '').toLowerCase() === tw.join('').toLowerCase();
  var sp = !/\s{2,}/.test(body) && !/^\s/.test(body) && vw.length === tw.length;
  var up = function (c) { return c !== c.toLowerCase(); }, cOther;
  if (vw.length === tw.length) cOther = vw.every(function (w, i) { for (var j = 0; j < w.length; j++) { var tc = j < tw[i].length ? tw[i].charAt(j) : 'a'; if ((i || j) && up(w.charAt(j)) !== up(tc)) return false; } return true; });
  else { var a = body.replace(/\s+/g, ''), b = tw.join(''); cOther = a.length === b.length; for (var i = 1; cOther && i < b.length; i++) if (up(a.charAt(i)) !== up(b.charAt(i))) cOther = false; }
  var dot = /\.$/.test(v);
  return { c1: c1, cap: cOther, space: sp, word: lw, dot: dot, pts: (c1 ? 1 : 0) + (cOther ? 1 : 0) + (sp ? 1 : 0) + (lw ? 1 : 0) + (dot ? 1 : 0) }; }
function wrGo() { if (T.lock) return; T.lock = 1; var x = ITEMS[T.ii], v = $('#winp').value, r = wrCheck(v, x.ans); rec(Math.round(r.pts / 5 * x.pts * 10) / 10, r.pts / 5, v); $('#winp').blur(); setTimeout(nextIt, 300); }
/* 🎤 口說：不 先 播 正確 發音；最多 錄 2 次，取 比較 好 的 */
var SP = { refs: {}, tries: 0, best: null, busy: 0 };
var FOIL = ['my name is ken.', 'his name is lucky.', 'she can swim.', "he's brown.", 'i have a dog.'];
function refOf(k, cb) { if (SP.refs[k]) { cb(SP.refs[k]); return; } var a = STAUD[k]; if (!a) { cb(null); return; } REC.ref('st/' + a[0], function (f) { SP.refs[k] = f; cb(f); }); }
function spGo() { var x = ITEMS[T.ii]; SP.tries = 0; SP.best = null; SP.busy = 0;
  $('#tbody').innerHTML = '<div class="spic">' + pic(x.pic) + '</div><div class="ssay">' + esc(x.s) + '</div><div class="q">🎤 按 下面 的 按鈕，<b>自己</b> 大聲 唸 一次<small>（這 一題 不 先 播 正確 發音；最多 錄 2 次，算 比較 好 的 那 一次）</small></div><div id="sres"></div>' +
    '<div class="row2"><button class="big b3" id="sgo" onclick="spStart()">🎤 開始 錄音</button><button class="big b4" id="snext" hidden onclick="spNext()">➡ 下 一題</button></div>';
  if (!REC.supported()) spNo('這 台 平板 不能 錄音'); else { refOf(akey(x.s), function () {}); FOIL.concat(ITEMS.filter(function (i) { return i.type === 'sp'; }).map(function (i) { return akey(i.s); })).forEach(function (k) { refOf(k, function () {}); }); } }
function spNo(why) { $('#sres').innerHTML = '<div class="rmsg">😶 ' + esc(why) + '<br><small>請 舉手 告訴 老師；可以 先 跳過，這 一題 不 算 分</small></div>'; $('#sgo').hidden = true; var n = $('#snext'); n.hidden = false; n.textContent = '⏭ 跳過 這 一題'; SP.skip = 1; }
function spStart() { if (SP.busy) return; SP.busy = 1; SP.skip = 0; $('#sgo').disabled = true; $('#sres').innerHTML = '<div class="rmsg">🎤 麥克風 打開 中…</div>';
  var m0 = Date.now();   /* 第一百五十次：看「點允許」動畫、點視窗的時間不算作答時間 */
  REC.open(function (e) { T.t0 += Date.now() - m0; if (e) { SP.busy = 0; spNo('麥克風 打不開'); return; }
    $('#sres').innerHTML = '<div class="recing"><span class="mic">🎤</span><span class="lvl"><i id="lvl"></i></span><button class="big b3" onclick="spStop()">⏹ 唸 好 了</button></div>';
    REC.start(function (v) { var l = document.getElementById('lvl'); if (l) l.style.width = Math.round(v * 100) + '%'; }, spStop); }); }
function spStop() { if (SP.busy !== 1) return; SP.busy = 2; $('#sres').innerHTML = '<div class="rmsg">🤖 聽 中…</div>';
  REC.stop(function (r) { var x = ITEMS[T.ii], k = akey(x.s); refOf(k, function (R) { var Fo = []; FOIL.concat(ITEMS.filter(function (i) { return i.type === 'sp' && i !== x; }).map(function (i) { return akey(i.s); })).forEach(function (f) { if (SP.refs[f] && f !== k) Fo.push(SP.refs[f]); });
    var s = REC.score(r, R, { text: x.s.replace(/[’]/g, "'"), foils: Fo, w20: 1 }); SP.busy = 0; $('#sgo').disabled = false;
    if (s.silent) { $('#sres').innerHTML = '<div class="rmsg">👂 沒有 聽到 聲音，靠近 平板 再 大聲 一點，再 錄 一次（不 算 次數）</div>'; return; }
    s.tot = Math.round(0.8 * s.pron + 0.2 * s.inton);   /* 第八十八次（老師：每 一班 重新 前後測＋前後測 也 80／20）：全網站 一把 尺 ＝ 發音 80％＋語調 20％ */
    SP.tries++; if (!SP.best || s.tot > SP.best.tot) SP.best = s;
    var st = s.tot >= 90 ? '🌟🌟🌟' : s.tot >= 75 ? '🌟🌟' : '🌟';
    $('#sres').innerHTML = '<div class="sdone">✅ 錄好 了 ' + st + '<small>發音 ' + s.pron + '・語調 ' + s.inton + ' ➜ ' + s.tot + ' 分</small></div>';
    var n = $('#snext'); n.hidden = false; n.textContent = '➡ 下 一題'; if (SP.tries >= 2) $('#sgo').hidden = true; else $('#sgo').textContent = '🎤 再 錄 一次（比較 好 的 算）'; }); }); }
function spNext() { var x = ITEMS[T.ii]; if (SP.skip || !SP.best) rec(null, null, 'skip'); else rec(Math.round(SP.best.tot / 100 * x.pts * 10) / 10, SP.best.tot / 100, SP.best.tot); nextIt(); }
function nextIt() { if (T.ii < ITEMS.length - 1) { T.ii++; pSave('t'); itGo(); } else { try { REC.close(); } catch (e) {} finish(); } }
/* ── 算分、送出 ── */
function sum() { var P = { A: 0, B: 0, C: 0, D: 0 }, dSkip = 0;
  ITEMS.forEach(function (x, i) { if (T.pts[i] == null) { if (x.p === 'D') dSkip++; return; } P[x.p] += T.pts[i]; });
  var tot = P.A + P.B + P.C + P.D;
  if (dSkip >= 2) tot = (P.A + P.B + P.C) * 100 / 75;   /* 平板 不能 錄音：用 A＋B＋C 換算 成 100 分（標 出來）*/
  else if (dSkip === 1) tot = (P.A + P.B + P.C) * 100 / 75 * 0.75 + P.D * 2;   /* 只 錄 一題：D ＝ 那 一題 ✕ 2 */
  Object.keys(P).forEach(function (k) { P[k] = Math.round(P[k] * 10) / 10; });
  return { A: P.A, B: P.B, C: P.C, D: dSkip >= 2 ? null : P.D, tot: Math.round(tot), dSkip: dSkip }; }
/* 前測總分 ＝ 新的聽、讀＋舊的打字、說（這台沒有舊的 ➜ 只用聽、讀換算）*/
function reTot(id, r) { var o = null; try { o = JSON.parse(localStorage.getItem('r2t2:pre:' + id) || 'null'); } catch (e) {} if (!o || o.C == null) return { tot: Math.round((r.A + r.B) * 2), old: 0 }; return { tot: Math.round(o.D == null ? (r.A + r.B + o.C) * 100 / 75 : r.A + r.B + o.C + o.D), old: 1 }; }
function reFinish() { var id = me(), r = sum(), sec = Math.round((Date.now() - T.t0) / 1000), m = reTot(id, r), A = Math.round((r.A + r.B) * 10) / 10,
    o = { v: 20, re: 1, A: r.A, B: r.B, tot: A, m: m.tot, ans: T.ans.map(function (v) { return v == null ? -1 : v; }), pk: T.wr.map(String), sec: sec, t: Date.now() };
  try { localStorage.setItem('r2t2:re:' + id, JSON.stringify(o)); } catch (e) {} pClear();
  if (/^\d{5}$/.test(id)) { if (window.LDB && LDB.on()) LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2t2/' + id + '/re', o, 40);
    if (typeof scQAdd === 'function' && typeof scLive === 'function' && scLive()) { var ok = Math.round(m.tot / 5), qs = []; for (var i = 0; i < 20; i++) qs.push([i < ok ? 1 : 0, 0, Math.round(sec / 20), 0, i < ok ? 1 : 0, i]);
      scQAdd({ id: id, set: 'g4gm_r2-pre', name: '📝 Review 2 前測（聽、讀重做' + (m.old ? '' : '，只有聽、讀') + '）', m: 'g', qs: qs, raw: m.tot, fix: 0, mp: 0, mw: 0, sec: sec, src: window.SCSRC, dev: window.SCDEV, u: id + F + Date.now().toString(36), t: Date.now() });
      if (typeof scFlush === 'function') try { scFlush(); } catch (e) {} } }
  scr('done'); $('#dwho').textContent = tag(); var op = null; try { op = JSON.parse(localStorage.getItem('r2t2:pre:' + id) || 'null'); } catch (e) {} op = m.old ? op : null;   /* 打字、說 ＝ 上次的分數：四項＋總分都寫出來，學生才能抄到學習單 */
  $('#dsc').innerHTML = op ? m.tot : '✅'; $('#dbars').innerHTML = [['🎧 聽', r.A], ['📖 讀', r.B]].concat(op ? [['⌨️ 打', op.C], ['🎤 說', op.D]] : []).map(function (p) { return '<div class="bar"><span>' + p[0] + '</span><span class="t"><i data-w="' + (p[1] == null ? 0 : Math.round(p[1] / 25 * 100)) + '"></i></span><b>' + (p[1] == null ? '—' : p[1] + '／25') + '</b></div>'; }).join('');
  setTimeout(function () { [].forEach.call(document.querySelectorAll('#dbars .t i[data-w]'), function (i) { i.style.width = i.getAttribute('data-w') + '%'; }); }, 150);
  $('#dmsg').innerHTML = '🚀 這是你<b>自己一個人</b>做的，最準！' + (op ? '<br>打字、說：用上次的分數。' : '') + '<br>等一下寫完短文，後測再看你進步多少。'; var last = T.who >= T.ids.length - 1; $('#dnext').innerHTML = last ? (BK === '1' ? '✍️ 開始寫短文 ➜' : '🗺 回任務地圖 ➜') : '👉 換 🅱 ' + T.ids[1] + ' 做'; }
function finish() { if (RE) return reFinish(); var id = me(), r = sum(), sec = Math.round((Date.now() - T.t0) / 1000);
  var rec2 = { v: 20, w: 80, A: r.A, B: r.B, C: r.C, D: r.D, tot: r.tot, ds: r.dSkip, ans: T.ans.map(function (v) { return v == null ? -1 : Math.round(v * 100) / 100; }), wr: T.wr.map(function (v, i) { return ITEMS[i].type === 'wr' ? String(v) : ''; }), sec: sec, t: Date.now() };
  try { localStorage.setItem('r2t2:' + F + ':' + id, JSON.stringify(rec2)); } catch (e) {} pClear();
  if (/^\d{5}$/.test(id)) {
    if (window.LDB && LDB.on()) LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2t2/' + id + '/' + F, rec2);
    if (typeof scQAdd === 'function' && typeof scLive === 'function' && scLive()) { var ok = Math.round(r.tot / 5), qs = []; for (var i = 0; i < 20; i++) qs.push([i < ok ? 1 : 0, 0, Math.round(sec / 20), 0, i < ok ? 1 : 0, i]);
      scQAdd({ id: id, set: 'g4gm_r2-' + F, name: P2 ? '🏆 Review 2 第二次後測' : F === 'pre' ? '📝 Review 2 前測' : '📝 Review 2 後測', m: 'g', qs: qs, raw: r.tot, fix: 0, mp: 0, mw: 0, sec: sec, src: window.SCSRC, dev: window.SCDEV, u: id + F + Date.now().toString(36), t: Date.now() });
      if (typeof scFlush === 'function') try { scFlush(); } catch (e) {} } }
  doneShow(r); }
function doneShow(r) { scr('done'); $('#dwho').textContent = tag(); var pre = null, p1 = null;
  if (P2) try { p1 = JSON.parse(localStorage.getItem('r2t2:post:' + me()) || 'null'); } catch (e) {}
  if (F === 'post' || P2) try { pre = JSON.parse(localStorage.getItem('r2t2:pre:' + me()) || 'null'); var re = JSON.parse(localStorage.getItem('r2t2:re:' + me()) || 'null'); if (pre && re) { pre.A = re.A; pre.B = re.B; pre.tot = reTot(me(), re).tot; } } catch (e) {}
  var p0 = pre; if (P2 && p1) pre = p1;   /* 第二次後測：灰色 ＝ 第一次後測 */
  $('#dsc').textContent = '0'; var n = 0, t = setInterval(function () { n = Math.min(r.tot, n + 2); $('#dsc').textContent = n; if (n >= r.tot) clearInterval(t); }, 25);
  var L = [['A', '🎧 聽', r.A, 25], ['B', '📖 讀', r.B, 25], ['C', '⌨️ 打', r.C, 25], ['D', '🎤 說', r.D, 25]];
  $('#dbars').innerHTML = L.map(function (p) { var pv = pre ? pre[p[0]] : null; return '<div class="bar"><span>' + p[1] + '</span><span class="t">' + (pv != null ? '<i class="pv" style="width:' + Math.round(pv / p[3] * 100) + '%"></i>' : '') + '<i data-w="' + (p[2] == null ? 0 : Math.round(p[2] / p[3] * 100)) + '"></i></span><b>' + (p[2] == null ? '—' : p[2] + '／' + p[3]) + '</b></div>'; }).join('') +
    (pre ? '<div class="leg"><i class="pv"></i> ' + (P2 && p1 ? '第一次後測' : '前測') + '　<i></i> ' + (P2 ? '第二次後測' : '後測') + '</div>' : '');
  setTimeout(function () { [].forEach.call(document.querySelectorAll('#dbars .t i[data-w]'), function (i) { i.style.width = i.getAttribute('data-w') + '%'; }); }, 150);
  var msg = F === 'pre' ? '🚀 這 是 你 的 <b>起點</b>！寫完、錄完 寵物 短文，後測 再 挑戰 一次，看 自己 進步 多少。'
    : pre ? (r.tot > pre.tot ? '🎉 比 前測 <b>進步 ' + (r.tot - pre.tot) + ' 分</b>！你 的 努力 看得見！' : r.tot === pre.tot ? '💪 跟 前測 一樣 穩！再 多 練 打字、錄音，下次 更 高。' : '🌱 這次 比 前測 少 一點 點 沒 關係，看看 哪 一 部分 可以 再 練。') : '🎉 完成 後測！老師 會 看 你 跟 前測 比 進步 多少。';
  if (P2) msg = (p0 || p1 ? '📈 ' + (p0 ? '前測 <b>' + p0.tot + '</b> ➜ ' : '') + (p1 ? '第一次後測 <b>' + p1.tot + '</b> ➜ ' : '') + '第二次後測 <b>' + r.tot + '</b><br>' : '') + (pre && r.tot > pre.tot ? '🎉 又<b>進步 ' + (r.tot - pre.tot) + ' 分</b>！你的努力看得見！' : pre && r.tot === pre.tot ? '💪 跟上一次一樣穩！' : '🎉 全部任務完成！你做得很用心！');
  if (r.dSkip >= 2) msg += '<br><small>（這 台 平板 不能 錄音：🎤 不 算，總分 用 聽、讀、打 換算）</small>';
  $('#dmsg').innerHTML = msg;
  var last = T.who >= T.ids.length - 1; $('#dnext').innerHTML = last ? (BACK ? '✍️ 開始 寫 寵物 短文 ➜' : BK === '3' ? '📱 看 班級 動態牆 ➜' : BK === '2' ? '🗺 回任務地圖 ➜' : '🎉 完成！回 Review 2') : '👉 換 🅱 ' + T.ids[1] + ' 做';
}
function dNext() { if (T.who < T.ids.length - 1) { T.who++; $('#hwho').textContent = '🅱 ' + me(); scr('hand'); return; }
  backGo(); }
addEventListener('load', boot);
