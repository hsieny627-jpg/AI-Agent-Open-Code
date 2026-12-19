/* dream/_write124.js — 2026-12-17 第一百二十四次：寫 短文 100% 照 Review 2（接 在 _write_build.js 的 WJS 後面，同 一個 <script>；只寫 ES5）。
 * ① 每 一頁「🎯 重點／➡ 下一步」＋一顆 大 按鈕 ② 沒 看過 🎬 看懂 短文 ＝ 先 去 看（how.html?back=1；量測 __DRHOWOK 跳過）
 * ③ 打字 以後 🎤 錄音：先 聽 ➜ 🗣 跟著 唸 ➜ 才 錄（review2/_rec.js：發音 90＋語調 10、語調 最低 60）；不能 錄音 的 平板 ＝ 跳過（量測 __DRNOREC／__DRFAKEREC）
 * ④ 做 一半 自動 存（localStorage drrun）⑤ 🏅 背（?rc=1）⑥ 🚀 第二篇（?adv=1，寫過 的 職業 不能 再 選）
 * ⑦ 👥 兩人 一台 平板（老師 事前 開 的：window.DRMODE 2）＝ 第一位 寫完＋錄完 ➜〔👥 換 第二位 同學〕登出 ➜ 第二位 登入 寫 自己 的；成績 各 算 各 的。
 * 紀錄：drst:號碼（寫完）、drstn:號碼（第 幾 篇）、drmy:號碼（短文 內容）、drrc:號碼（背）；Firebase rooms/9班/drd/號碼/時間（細節）、dra/號碼/句（最 高 分 的 錄音）。 */
var MD = window.DRMODE === 2 ? 2 : 1, TCH = window.DRG ? DRG.tch() : true, S0 = window.DRG ? DRG.state() : {}, TRIAL = !!(S0.op && S0.op.trial);   /* TRIAL ＝ 老師 電腦 用 學生 號碼 試（那 一班 還 沒 開）➜ 不 寫進 Firebase */
var RCM = /[?&]rc=1/.test(location.search), ADV = /[?&]adv=1/.test(location.search);
function lsG(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsS(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
function ssG(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
function ssS(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
function myId() { return (typeof SCID !== 'undefined' && SCID && /^[34]\d{4}$/.test(String(SCID))) ? String(SCID) : ''; }
function myG() { var id = myId(); return id ? +id.charAt(0) : G; }
function lobby() { return (G === 3 ? 'g3/index.html' : 'index.html') + '?m=1'; }
function why(a, b) { $('#why').innerHTML = a ? '<div><b>🎯 重點</b>' + a + '</div>' + (b ? '<div><b>➡ 下一步</b>' + b + '</div>' : '') : ''; }
function done2() { try { return JSON.parse(ssG('dr2') || '[]') || []; } catch (e) { return []; } }
function chip() { var id = myId(), n = done2().length; $('#mdc').innerHTML = (MD === 2 ? '👥 兩人 一台 平板' : '🙋 一人 一台 平板') + (id ? '・' + (MD === 2 ? '第 ' + Math.min(2, n + 1) + ' 位 ' : '') + id : ''); }
var WHY = { pick: ['一步 一步 選 出 你 的 夢想：名字 ➜ 職業 ➜ 地點 ➜ 國家', '⌨️ 打字'], type: ['大寫 開頭、字 和 字 空 一格、最後 句點', '🎤 錄 這 一句'], rec: ['先 聽 ➜ 跟著 唸 ➜ 再 錄；唸 清楚、大聲', '⌨️ 打 下 一句'], rcs: ['每 一句 先 聽 2 次，再 不 看 英文 說 出來', '🎮 複習＋25 題'], first: ['先 看懂 三句 的 意思，再 寫', '✍️ 寫 我 的 短文'], hand: ['兩個 人 各 寫 各 的 夢想，分數 各 算 各 的', '✍️ 第二位 寫 短文'] };
function show(id) { ['pick', 'type', 'rec', 'rcs', 'first', 'hand'].forEach(function (x) { $('#' + x).classList.toggle('on', x === id); }); var w = WHY[id] || []; why(w[0], w[1]); chip(); try { window.scrollTo(0, 0); } catch (e) {} }
/* ── 做 一半 自動 存 ── */
function snap(stage) { if (RCM) return; var sec = []; for (var n = 0; n < NL; n++) sec.push(ST.t1[n] && ST.t0[n] ? ST.t1[n] - ST.t0[n] : 0);
  lsS('drrun', JSON.stringify({ t: Date.now(), id: myId(), g: G, adv: ADV ? 1 : 0, nm: ST.nm, j: ST.j ? ST.j.en : '', p: ST.j && ST.p ? ST.j.pl.indexOf(ST.p) : -1, c: ST.c ? ST.c[0] : '', stage: stage, line: ST.line, miss: ST.miss, sec: sec, sp: RC.best.map(function (b) { return b ? { tot: b.tot, pron: b.pron, inton: b.inton } : null; }), ri: RC.i })); }
function setPicks(r) { ST.nm = r.nm || ''; ST.j = null; ST.p = null; ST.c = null; DR.jobs.forEach(function (j) { if (j.en === r.j) ST.j = j; }); if (ST.j) { if (r.p >= 0 && ST.j.pl[r.p]) ST.p = ST.j.pl[r.p]; if (!ST.j.nc) DR.C.forEach(function (c) { if (c[0] === r.c) ST.c = c; }); ST.lk = ''; } }
function restore() { var r = null; try { r = JSON.parse(lsG('drrun') || 'null'); } catch (e) {}
  if (r && (Date.now() - r.t > 12 * 3600e3 || r.g !== G || !!r.adv !== ADV || (r.id && r.id !== myId()))) { r = null; }
  if (!r) { try { var p = JSON.parse(lsG('drpre') || 'null'); if (p && Date.now() - p.t < 3 * 3600e3 && p.g === G && !ADV) { setPicks(p); } } catch (e) {} return null; }
  setPicks(r); if (!r.id || !allDone()) return null;
  if (r.stage === 'type' || r.stage === 'rec') { ST.miss = r.miss || [0, 0, 0]; for (var n = 0; n < NL; n++) if (r.sec && r.sec[n]) { ST.t0[n] = 1; ST.t1[n] = 1 + r.sec[n]; } (r.sp || []).forEach(function (b, i) { RC.best[i] = b; }); return r; }
  return null; }
/* ── 寫過 的 職業（🚀 第二篇 不能 再 選 同 一個）── */
function myOld() { try { return JSON.parse(lsG('drmy:' + myId()) || 'null'); } catch (e) { return null; } }
var paint0 = paint;
paint = function () { paint0(); chip(); $('#advb').innerHTML = ADV ? '<div class="advb">🚀 第二篇：換 一個 <b style="color:#fff">新 的 夢想 職業</b>，再 寫 一篇 更 棒 的！</div>' : '';
  var o = ADV ? myOld() : null; if (o && ST.step === 1) [].forEach.call(document.querySelectorAll('#opt .card[data-j]'), function (b) { if (DR.jobs[+b.getAttribute('data-j')].en === o.j) { b.classList.add('used'); b.disabled = true; } });
  var g = $('#goType'); if (g) { g.innerHTML = '<span>⌨️ 選好 了！開始 打字 ▶</span>'; try { g.scrollIntoView({ block: 'nearest' }); } catch (e) {} } snap('pick'); };
var lineGo0 = lineGo; lineGo = function () { lineGo0(); snap('type'); };
function startType() { RC.ld = 0; RC.norec = 0; ST.line = 0; ST.miss = [0, 0, 0]; ST.t0 = [0, 0, 0]; ST.t1 = [0, 0, 0]; RC.best = [null, null, null]; RC.i = 0; ST.sent = 0; show('type'); lineGo(); }
/* ── 🎤 錄音（先 聽 ➜ 跟著 唸 ➜ 錄）── */
var RC = { i: 0, best: [null, null, null], refs: [null, null, null], aud: [null, null, null], try: 0 };
function audFiles(t) { var A = window.L3AUD || {}, m = A[akey(t)]; if (m) return [m]; var sp = /^(.*) (in [A-Z][A-Za-z ]+\.)$/.exec(String(t)); if (sp && A[akey(sp[1])] && A[akey(sp[2])]) return [A[akey(sp[1])], A[akey(sp[2])]]; return []; }
function durOf(t) { var d = 0; audFiles(t).forEach(function (m) { d += m[1] || 1.5; }); return d || 0; }
function refLoad(n, C) { var fl = audFiles(sent(n, C)), got = [], k = 0; if (!fl.length || !window.REC) return;
  fl.forEach(function (m, i) { REC.ref('audio/' + m[0], function (f) { got[i] = f; if (++k < fl.length) return; if (got.some(function (x) { return !x; })) return;
    if (got.length === 1) { RC.refs[n] = got[0]; return; } var a = got[0], b = got[1]; RC.refs[n] = { M: a.M.concat(b.M), F: [].slice.call(a.F).concat([].slice.call(b.F)), n: a.n + b.n, dur: a.dur + b.dur, vd: a.vd + b.vd, pk: Math.max(a.pk, b.pk) }; }); }); }
/* 唸 到 哪 亮 到 哪（一塊 一塊）*/
function sayHi(n, C, box, done) { var cs = box ? box.querySelectorAll('.ch') : [], t = sent(n, C), d = durOf(t) * 1000, tot = 0, tm = [], i; [].forEach.call(cs, function (c) { tot += c.querySelector('.e').textContent.length + 1; });
  var acc = 0; [].forEach.call(cs, function (c) { var at = d && tot ? acc / tot * d : 0; acc += c.querySelector('.e').textContent.length + 1; tm.push(setTimeout(function () { [].forEach.call(cs, function (x) { x.classList.remove('hi'); }); c.classList.add('hi'); }, at)); });
  var fin = 0, end = function () { if (fin) return; fin = 1; tm.forEach(clearTimeout); [].forEach.call(cs, function (x) { x.classList.remove('hi'); }); if (done) done(); };
  if (window.__DRFAST) { setTimeout(end, 30); return; } say(t, end); setTimeout(end, d + 4000); }
function enc(rec) { if (!rec || !rec.pcm || !rec.pcm.length) return ''; var x = rec.pcm, sr = rec.sr || 48000, r = sr / 8000, n = Math.floor(x.length / r), y = new Float32Array(n), i, pk = 0;
  for (i = 0; i < n; i++) { var s = 0, a = Math.floor(i * r), b = Math.max(a + 1, Math.floor((i + 1) * r)); for (var j = a; j < b && j < x.length; j++) s += x[j]; y[i] = s / (b - a); if (Math.abs(y[i]) > pk) pk = Math.abs(y[i]); }
  if (pk < 1e-4) return ''; var th = pk * 0.06, st = 0, en = n - 1; while (st < n && Math.abs(y[st]) < th) st++; while (en > st && Math.abs(y[en]) < th) en--;
  st = Math.max(0, st - 1600); en = Math.min(n - 1, en + 2400); if (en - st > 56000) en = st + 56000; var m = en - st + 1, g = 0.9 / pk, buf = new Uint8Array(44 + m), v = new DataView(buf.buffer);
  var w = function (o, t) { for (var k = 0; k < t.length; k++) buf[o + k] = t.charCodeAt(k); };
  w(0, 'RIFF'); v.setUint32(4, 36 + m, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, m, true);
  for (i = 0; i < m; i++) buf[44 + i] = Math.max(0, Math.min(255, Math.round(128 + 127 * Math.max(-1, Math.min(1, y[st + i] * g)))));
  var bin = ''; for (i = 0; i < buf.length; i += 8192) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 8192)); return 'data:audio/wav;base64,' + btoa(bin); }
function canRec() { if (window.__DRNOREC) return false; if (window.__DRFAKEREC) return true; return !!(window.REC && REC.supported()); }
function avgSp() { var s = 0, k = 0; RC.best.forEach(function (b) { if (b) { s += b.tot; k++; } }); return k ? Math.round(s / k) : null; }
/* 一句 的 錄音 畫面。o ＝ {box, C（短文）, n, hide（🏅 背：不 給 看 英文、不 先 聽）, next（下一步 按鈕 的 字）, done} */
function recUI(o) { var n = o.n, C = o.C, box = o.box, t = sent(n, C), ph = o.hide ? 3 : 1, tries = 0, heard = 0, NEED = 2;   /* 第一百三十三次（老師）：🏅 背 ＝ 這 一句 先 聽 至少 2 次，才 能 開始 錄音 */
  var nmSkip = audFiles(s1(C.nm)).length ? [] : [String(C.nm).toLowerCase()];
  function head() { return '<div class="rp">' + [0, 1, 2].map(function (k) { var b = RC.best[k]; return '<i class="' + (b ? 'ok' : k === n ? 'on' : '') + '">' + (b ? b.tot : k === n ? '🎤' : k + 1) + '</i>'; }).join('') + '</div>'; }
  function steps(p) { var L = o.hide ? [[0, '① 🔊 先 聽 2 次'], [3, '② 🎤 說 出來'], [4, '③ 🤖 分數']] : [[1, '① 🔊 先 聽'], [2, '② 🗣 跟著 唸'], [3, '③ 🎤 錄音'], [4, '④ 🤖 分數']]; return '<div class="rsteps">' + L.map(function (x) { return '<span class="' + (x[0] === p ? 'on' : x[0] < p ? 'ok' : '') + '">' + x[1] + '</span>'; }).join('') + '</div>'; }
  function body(p, btn, extra) { box.innerHTML = '<div class="cen' + (o.hide ? ' rcc' : '') + '">' + head() + '<div class="q1">' + (o.hide ? '🏅' : '🎤') + ' 第 ' + (n + 1) + ' 句（共 3 句）</div>' + steps(p) +
    (o.hide ? '<div class="rcrow"><img class="rcph' + (p === 4 ? ' sm' : '') + '" alt="" src="ph/' + C.j.ph[0] + '_w.jpg"><div class="rccol"><div class="rcz">' + esc(zh(n, C)) + '</div><div class="rce en" id="rce">' + (p === 4 ? esc(t) : '❓ ❓ ❓') + '</div>' + (p === 0 ? '<div class="rhc" id="rhc">' + [0, 1].map(function (k) { return '<i class="' + (k < heard ? 'ok' : '') + '">' + (k < heard ? '✔' : '👂') + '</i>'; }).join('') + '</div>' : '') + '</div></div>' : '<div class="tgt" id="rtg">' + chHTML(n, C) + '</div>') + (extra || '') + btn + '</div>'; }
  function p1() { body(1, '<button class="bigb" id="rb" disabled>🔊 先 聽…</button>'); sayHi(n, C, $('#rtg'), p2); }
  function p2() { body(2, '<button class="bigb" id="rb"><span class="hf">👉</span>🗣 跟著 唸 一次</button>'); $('#rb').onclick = function () { this.disabled = true; this.innerHTML = '🗣 一起 唸！'; sayHi(n, C, $('#rtg'), p3); }; }
  function p0() { var lk = heard < NEED; body(lk ? 0 : 3, '<button class="bigb" id="rhear"><span class="hf">👉</span>🔊 聽 第 ' + (heard + 1) + ' 次（共 ' + NEED + ' 次）</button><button class="bigb rlock" id="rb" disabled>🔒 🎤 先 聽 ' + NEED + ' 次，才 能 錄音</button>');
    $('#rhear').onclick = function () { var bt = this; bt.disabled = true; bt.innerHTML = '🔊 仔細 聽…'; sayHi(n, C, null, function () { heard++; if (heard >= NEED) p3(); else p0(); }); }; }
  function p3(msg) { if (o.hide && heard < NEED) { p0(); return; } body(3, '<button class="bigb" id="rb"><span class="hf">👉</span>🎤 開始 錄音</button>' + '<div class="rrow">' + (o.hide ? '<button class="secb" id="rlis">🔊 再 聽 一次</button><button class="secb" id="rpeek">👀 忘記 了：偷看 2 秒</button>' : '<button class="secb" id="rlis">🔊 再 聽 一次</button>') + (tries >= 2 ? '<button class="secb" id="rskip">⏭ 這 一句 先 跳過</button>' : '') + '</div>', msg ? '<div class="q2" style="color:#FFB4B4">' + msg + '</div>' : '');
    $('#rb').onclick = start; if ($('#rlis')) $('#rlis').onclick = function () { sayHi(n, C, $('#rtg') || null); }; if ($('#rpeek')) $('#rpeek').onclick = function () { var e = $('#rce'); e.textContent = t; setTimeout(function () { if ($('#rce') === e && !RC.shown) e.textContent = '❓ ❓ ❓'; }, 2000); };
    if ($('#rskip')) $('#rskip').onclick = function () { o.done(); }; }
  function start() { hush(); RC.shown = 0; if (window.__DRFAKEREC) { fin({ tot: +window.__DRFAKEREC, pron: +window.__DRFAKEREC, inton: +window.__DRFAKEREC }, null); return; }
    REC.open(function (err) { if (err) { recNo(o, '麥克風 打不開'); return; }
      body(3, '<button class="bigb" id="rb">⏹ 說完 了（按 這裡）</button>', '<div class="q2">🔴 錄音 中… 大聲 唸！</div><div class="lvl"><i id="rlv"></i></div>'); var stopped = 0;
      var stop = function () { if (stopped) return; stopped = 1; $('#rb').disabled = true; $('#rb').textContent = '🤖 算 分數…'; REC.stop(function (rec) { var foils = RC.refs.filter(function (f, k) { return f && k !== n; });
        var s = REC.score(rec, RC.refs[n], { text: t, skip: nmSkip, foils: foils }); fin(s, rec); }); };
      $('#rb').onclick = stop; REC.start(function (v) { var e = $('#rlv'); if (e) e.style.width = Math.round(v * 100) + '%'; }, stop); }); }
  function fin(s, rec) { tries++; if (s.silent) { p3('😶 沒有 聽到 聲音，再 錄 一次（靠近 平板、大聲 一點）'); return; }
    var old = RC.best[n]; if (!old || s.tot >= old.tot) { RC.best[n] = s; if (rec) RC.aud[n] = enc(rec); } RC.shown = 1; var b = RC.best[n];
    var tip = s.tot >= 90 ? '🌟 太 棒 了！唸得 又 清楚 又 好聽！' : s.tot >= 80 ? '👍 很 好！每 個 字 都 聽得 清楚。' : (s.miss && s.miss.length ? '💪 再 唸 清楚 這 幾 個 字：' + esc(s.miss.slice(0, 3).join('、')) : '💪 再 大聲 一點、慢 一點，會 更 高 分！');
    body(4, '<button class="bigb" id="rb"><span class="hf">👉</span>' + o.next + '</button><button class="secb" id="rre">🔁 再 錄 一次（留 最 高 分）</button>',
      '<div class="rsc"><span class="tot">' + s.tot + '</span><span class="pt">🗣 發音 ' + s.pron + '</span><span class="pt">🎵 語調 ' + s.inton + '</span>' + (b !== s ? '<span class="pt">🏆 最 高 ' + b.tot + '</span>' : '') + '</div><div class="q2">' + tip + '</div>');
    $('#rb').onclick = function () { o.done(); }; $('#rre').onclick = function () { o.hide ? p3() : p2(); }; if (!o.hide) snap('rec'); }
  if (o.hide) p0(); else p1(); }
function recNo(o, msg) { try { REC.close(); } catch (e) {} o.box.innerHTML = '<div class="cen"><div class="q1">🎤 ' + msg + '</div><div class="q2">沒關係！請 大聲 唸 給 同學 聽，再 按 下面 的 按鈕。</div><button class="bigb" id="rb"><span class="hf">👉</span>✅ 唸 好 了，繼續 ▶</button></div>'; $('#rb').onclick = function () { o.skipAll(); }; }
function recGo(from) { if (window.__DRSKIPREC) { recEnd(); return; } show('rec'); RC.i = from || 0; RC.refs = [null, null, null]; if (window.REC && !window.__DRFAKEREC && canRec()) for (var n = 0; n < NL; n++) refLoad(n, ST);
  if (!canRec()) { recNo({ box: $('#rec'), skipAll: recEnd }, '這 台 平板 不能 錄音'); return; } recLine(); }
/* 2026-12-19 第一百三十三次（老師：打完 一句，立刻 錄音 一句）：⌨️ 第 1 句 ➜ 🎤 第 1 句 ➜ ⌨️ 第 2 句 ➜ 🎤 第 2 句 ➜ ⌨️ 第 3 句 ➜ 🎤 第 3 句 ➜ 🎬 電影 */
function recOne(n) { if (window.__DRSKIPREC || RC.norec) { recNext(n); return; } show('rec'); why(WHY.rec[0], n < NL - 1 ? '⌨️ 打 第 ' + (n + 2) + ' 句' : '🎬 我 的 夢想 電影'); RC.i = n;
  if (!canRec()) { recNo({ box: $('#rec'), skipAll: function () { RC.norec = 1; recNext(n); } }, '這 台 平板 不能 錄音'); return; }
  if (window.REC && !window.__DRFAKEREC && !RC.ld) { RC.ld = 1; RC.refs = [null, null, null]; for (var k = 0; k < NL; k++) refLoad(k, ST); }
  snap('rec'); recUI({ box: $('#rec'), C: ST, n: n, next: n < NL - 1 ? '⌨️ 打 第 ' + (n + 2) + ' 句 ▶' : '🎬 看 我 的 夢想 電影 ▶', done: function () { recNext(n); }, skipAll: function () { RC.norec = 1; recNext(n); } }); }
function recNext(n) { if (n + 1 < NL) { ST.line = n + 1; show('type'); lineGo(); } else recEnd(); }
afterLine = function (n) { recOne(n); };
function recLine() { if (RC.i >= NL) { recEnd(); return; } snap('rec'); recUI({ box: $('#rec'), C: ST, n: RC.i, next: RC.i < NL - 1 ? '➡ 下 一句' : '🎬 看 我 的 夢想 電影 ▶', done: function () { RC.i++; recLine(); }, skipAll: recEnd }); }
function recEnd() { try { if (window.REC) REC.close(); } catch (e) {} ST.sp = avgSp(); var sc = scoreOf(); ST.ty = sc; ST.score = ST.sp == null ? sc : Math.round((sc + ST.sp) / 2); SEED = (Date.now() % 100000) + 1; sendScore(sc); saveMy(); lsS('drrun', null); reveal(); }
function finish() { ST.t1[NL - 1] = ST.t1[NL - 1] || Date.now(); recGo(0); }
/* ── 成績（各 算 各 的）── */
function sendSet(key, label, sc, sec) { try { if (typeof scQAdd === 'function' && typeof scLive === 'function' && scLive()) { var ok = Math.round(sc / 5), qs = [], g = myG();
  for (var i = 0; i < 20; i++) qs.push([i < ok ? 1 : 0, 0, Math.round(sec / 20), 0, i < ok ? 1 : 0, i]); scQAdd({ id: SCID, set: 'g' + g + 'gm_dr-' + key, name: '🌟 ' + (g === 4 ? '四' : '三') + '年級 我 的 夢想｜' + label, m: 'g', qs: qs, raw: sc, fix: 0, mp: 0, mw: 0, sec: Math.round(sec), src: SCSRC, dev: SCDEV, u: SCID + key + Date.now().toString(36), t: Date.now() }); if (typeof scFlush === 'function') scFlush(); } } catch (e) {} }
function sendScore(sc) { if (ST.sent) return; ST.sent = 1; var sec = 0; for (var n = 0; n < NL; n++) sec += Math.max(0, (ST.t1[n] || 0) - (ST.t0[n] || 0)) / 1000; sendSet('st', '寫 短文', sc, sec); if (ST.sp != null) sendSet('sp', '🎤 錄音', ST.sp, 60); }
function saveMy() { var id = myId(), now = Date.now(); if (!id) return; var n = +(lsG('drstn:' + id) || 0) + 1;
  var my = { t: now, g: G, nm: ST.nm, j: ST.j.en, p: ST.j.pl.indexOf(ST.p), c: ST.c ? ST.c[0] : '', ty: ST.ty, sp: ST.sp, n: n, md: MD, sd: SEED };
  lsS('drst:' + id, String(now)); lsS('drstn:' + id, String(n)); lsS('drmy:' + id, JSON.stringify(my)); var a = done2(); if (a.indexOf(id) < 0) { a.push(id); ssS('dr2', JSON.stringify(a)); }
  if ((TCH || TRIAL) && !window.__DRSAVE) return;   /* 老師 自己 試 ＝ 不 寫進 Firebase */
  try { if (window.LDB && LDB.on()) { var d = JSON.parse(JSON.stringify(my)); d.s = [0, 1, 2].map(function (k) { return sent(k, ST); }); d.sps = RC.best.map(function (b) { return b ? [b.tot, b.pron, b.inton] : null; }); d.miss = ST.miss;
    LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/drd/' + id + '/' + now.toString(36), d); RC.aud.forEach(function (au, k) { if (au && RC.best[k]) LDB.set('rooms/9' + id.slice(0, 3) + '/dra/' + id + '/' + k, { a: au, s: RC.best[k].tot, en: sent(k, ST), t: now }); }); } } catch (e) {} }
/* ── 🪄 3D 特效：打字＋錄音 合起來 算；最後 只 有 一顆 大 按鈕 ── */
function fxGo() { hush(); $('#lines').innerHTML = ''; $('#fxw').classList.add('on'); var sc = ST.score || 0, un = FX3.unlocked(sc);
  $('#fxl').innerHTML = FX3.LIST.map(function (x, i) { return '<button data-k="' + i + '"' + (i < un ? '' : ' disabled') + '>' + x[0] + ' ' + x[1] + (i < un ? '' : ' 🔒' + x[2]) + '</button>'; }).join('');
  [].forEach.call(document.querySelectorAll('#fxl button'), function (b) { b.onclick = function () { fxPlay(+b.getAttribute('data-k')); }; });
  var two = MD === 2 && done2().length < 2;
  $('#sbar').innerHTML = '<span class="res" style="background:rgba(0,0,0,.6);border-radius:16px;padding:6px 14px">🪄 ⌨️ 打字 ' + (ST.ty == null ? sc : ST.ty) + ' 分' + (ST.sp != null ? '＋🎤 錄音 ' + ST.sp + ' 分' : '') + ' ➜ 解鎖 ' + un + ' 種 特效（分數 愈 高 愈 多）</span>' +
    (two ? '<button class="pri" id="bTwo">👥 換 第二位 同學 ▶</button>' : '<button class="pri" id="bOut">🖼 把 特效 留 在 作品牆 ➜ 看 同學 的 夢想、給 ❤</button>') + '<button id="bAgain">🎬 再 看 一次</button>';
  $('#bAgain').onclick = reveal; if ($('#bOut')) $('#bOut').onclick = function () { location.href = 'wall.html?g=' + G; }; if ($('#bTwo')) $('#bTwo').onclick = handoff;
  fxPlay(Math.max(0, un - 1)); }
/* 第一百三十三次：學生 最後 選 的 特效 記 下來（🖼 作品牆 重播 同 一個）*/
var fxPlay0 = fxPlay; fxPlay = function (k) { fxPlay0(k); try { var id = myId(), m = JSON.parse(lsG('drmy:' + id) || 'null'); if (id && m && m.fx !== k) { m.fx = k; lsS('drmy:' + id, JSON.stringify(m));
  if (!((TCH || TRIAL) && !window.__DRSAVE) && window.LDB && LDB.on() && m.t) LDB.patch('rooms/9' + id.slice(0, 3) + '/drd/' + id + '/' + m.t.toString(36), { fx: k }); } } catch (e) {} };
/* ── 👥 換 第二位 ── */
function handoff() { stopShow(); var first = myId(); ST.nm = ''; ST.j = null; ST.p = null; ST.c = null; ST.lk = null; ST.sent = 0; ST.sp = null; ST.ty = null; ST.step = 0; RC.best = [null, null, null]; RC.aud = [null, null, null]; lsS('drrun', null); lsS('drpre', null);
  try { if (typeof scOut === 'function') scOut(); if (typeof scBar === 'function') scBar(); } catch (e) {}
  show('hand'); $('#hand').innerHTML = '<div class="cen"><div style="font-size:clamp(70px,12vh,110px);line-height:1">👥</div><div class="q1">換 第二位 同學！</div><div class="q2">第一位（' + esc(first) + '）寫 好 了 ✅<br>請 把 平板 交給 第二位 同學。</div><button class="bigb" id="hLog"><span class="hf">👉</span>🔑 第二位 同學 按 這裡 登入</button><div class="q2" id="hMsg"></div></div>';
  $('#hLog').onclick = function () { var go = function () { try { if (typeof SCH !== 'undefined' && SCH.close) SCH.close(); if (typeof scBar === 'function') scBar(); } catch (e) {} var id = myId();
      if (!id) return; if (done2().indexOf(id) >= 0) { $('#hMsg').textContent = '⚠ ' + id + ' 剛剛 已經 寫過 了，請 第二位 同學 登入 自己 的 號碼。'; try { scOut(); scBar(); } catch (e) {} return; } show('pick'); go0(); };
    if (window.__DRID2) { SCID = window.__DRID2; try { scPut('last', SCID); scPut('id_g' + String(SCID).charAt(0), SCID); scOk(); } catch (e) {} go(); return; } if (typeof scLogin === 'function') scLogin(go); }; }
function go0() { ST.step = 0; paint(); }
/* ── 🏅 背 我 的 短文（?rc=1）── */
function rcGo() { var my = myOld(), id = myId(); show('rcs'); var B = $('#rcs');
  if (!id || !my) { B.innerHTML = '<div class="cen"><div class="q1">🏅 先 寫 好 短文，才 能 背</div><a class="bigb" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="' + lobby() + '">🗺 回 任務 地圖</a></div>'; return; }
  var C = { nm: my.nm, j: null, p: null, c: null }; DR.jobs.forEach(function (j) { if (j.en === my.j) C.j = j; }); C.p = C.j.pl[my.p] || C.j.pl[0]; DR.C.forEach(function (c) { if (c[0] === my.c) C.c = c; }); if (!C.j.nc && !C.c) C.c = DR.C[0];
  RC.best = [null, null, null]; RC.refs = [null, null, null]; RC.i = 0; var fin = function (s) { lsS('drrc:' + id, JSON.stringify({ d1: Date.now(), s: s })); if (s != null) sendSet('rc', '🏅 背 短文', s, 60);
    B.innerHTML = '<div class="cen"><div style="font-size:clamp(70px,12vh,110px);line-height:1">🏅</div><div class="q1">背 好 了！' + (s != null ? '平均 ' + s + ' 分' : '') + '</div><div class="q2">' + [0, 1, 2].map(function (k) { return esc(sent(k, C)); }).join('<br>') + '</div><a class="bigb" id="rcOut" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="' + lobby() + '">🗺 回 任務 地圖 ➜ 🔓 下一個 任務</a></div>'; why('', ''); };
  if (!canRec()) { recNo({ box: B, skipAll: function () { fin(null); } }, '這 台 平板 不能 錄音'); return; }
  if (window.REC && !window.__DRFAKEREC) for (var n = 0; n < NL; n++) refLoad(n, C);
  B.innerHTML = '<div class="cen"><div class="q1">🏅 背 我 的 短文</div><img class="rcph" alt="" src="ph/' + C.j.ph[0] + '_w.jpg"><div class="q2">看 照片 和 中文，<b style="color:#FFE38A">不 看 英文</b>，說 出 你 的 三句。</div><button class="bigb" id="rcSt"><span class="hf">👉</span>🏅 開始 背 ▶</button></div>';
  var line = function () { if (RC.i >= NL) { try { REC.close(); } catch (e) {} fin(avgSp()); return; } recUI({ box: B, C: C, n: RC.i, hide: 1, next: RC.i < NL - 1 ? '➡ 下 一句' : '🏅 背 完 了 ▶', done: function () { RC.i++; line(); }, skipAll: function () { fin(avgSp()); } }); };
  $('#rcSt').onclick = line; }
/* ── 開始 ── */
function boot124() { var h = $('#home'); h.href = TCH ? h.href : lobby(); if (!TCH) h.textContent = '🗺 回 地圖';
  if (RCM) { rcGo(); return; }
  if (!TCH && !window.__DRHOWOK && lsG('drhow_seen') !== '1') { show('first'); $('#first').innerHTML = '<div class="cen"><div style="font-size:clamp(70px,12vh,110px);line-height:1">🎬</div><div class="q1">先 看懂 短文，再 寫</div><div class="q2">3 分鐘 動畫：三句 是 什麼 意思、怎麼 寫。</div><a class="bigb" id="goHow" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="how.html?g=' + G + '&back=1"><span class="hf">👉</span>▶ 先 看 🎬 看懂 短文</a></div>'; return; }
  var r = restore(); show('pick'); paint(); if (!r) { nextOpen(); return; }
  if (r.stage === 'type') { ST.line = Math.max(0, Math.min(NL - 1, r.line || 0)); show('type'); lineGo(); } else { RC.i = Math.max(0, Math.min(NL - 1, r.ri || 0)); ST.line = RC.i; recOne(RC.i); } }
window.DRW.rec = RC; window.DRW.recGo = recGo; window.DRW.handoff = handoff; window.DRW.snap = snap;
boot124();
