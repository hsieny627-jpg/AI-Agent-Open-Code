/* xmas/test.js — 前測／後測／學習動機問卷（test.html?t=pre 或 ?t=post）。題目在 tdata.js。
 * 順序：登入 ➜ 說明 ➜ 😊 問卷 ➜ 13 題 ➜ 🎤 說 ➜ 送出。後測最後：前 ➜ 後、錯題。做到一半離開，下次接著做。
 * 👥 兩人一台平板：前測、後測每個人自己做，先問「現在是誰做？」，做完換另一位（不會改掉做卡片那一頁的兩人登入）。
 * 存：rooms/9班/xmq/號/pre|post（分數、作答、問卷）、xmqa/號/pre|post（錄音）。沒有姓名。訪客（000）不存。沒有網路 ➜ 留在這台，之後自動補送。 */
(function () {
  var V = XV, T = XT, X = XD, $ = V.$, esc = V.esc, tk = V.tk, view, PH = /[?&]t=post/.test(location.search) ? 'post' : 'pre', ME = get('me'), R = null, DONE = false, PR = null; if (ME && ME.n2) { PR = ME; ME = null; }
  function get(k) { try { return JSON.parse(localStorage.getItem('xm_' + k)); } catch (e) { return null; } } function put(k, v) { try { if (v == null) localStorage.removeItem('xm_' + k); else localStorage.setItem('xm_' + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function $$(s, e) { return [].slice.call((e || document).querySelectorAll(s)); }
  function toast(t, ms) { var e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(function () { e.className = ''; }, ms || 2600); }
  function id() { return ME.c + '-' + ME.n; } function key() { return 'q_' + id() + '-' + PH; } function rm() { return 'rooms/9' + ME.c; } function guest() { return ME.c === '000'; }
  function save() { put(key(), R); }
  function hd() { $('#ttl').textContent = PH === 'pre' ? '📝 前測' : '📝 後測'; $('#who').innerHTML = ME ? (guest() ? '👀 試做' : '👤 ' + ME.c + ' 班 ' + ME.n + ' 號') : PR ? '👥 ' + PR.c + ' 班 ' + PR.n + '、' + PR.n2 + ' 號' : '🔑 登入'; }
  function page(h, c) { XS.stop(); if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {} view.innerHTML = '<div class="pgt ' + (c || '') + '">' + h + '</div>'; view.scrollTop = 0; view.onclick = null; return view.firstChild; }
  /* 中文唸出來（這台有中文語音才有按鈕）*/
  var ZV = null; function zv() { try { var L = speechSynthesis.getVoices(); ZV = L.filter(function (v) { return /zh.TW/i.test(v.lang); })[0] || null; } catch (e) {} } if (window.speechSynthesis) { zv(); try { speechSynthesis.onvoiceschanged = zv; } catch (e) {} }
  function zb() { return ZV ? '<button class="btn lite zhb" data-zs="1" aria-label="唸題目">🔊</button>' : ''; } function zs(t) { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.voice = ZV; u.lang = 'zh-TW'; u.rate = .95; speechSynthesis.speak(u); } catch (e) {} }
  function mix(a, s) { var o = a.map(function (_, i) { return i; }), i, j, t; for (i = o.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; j = Math.floor(s / 233280 * (i + 1)); t = o[i]; o[i] = o[j]; o[j] = t; } return o; }

  function login(cb) {
    var c = ME && !guest() ? ME.c : null, m = document.createElement('div'); m.className = 'ov'; m.innerHTML = '<div class="box"><h2>🔑 你是哪一班、幾號？</h2><div class="cls">' + ['3', '4'].map(function (g) { return '<div><b>' + (g === '3' ? '三' : '四') + '年級</b>' + X.CLS[g].map(function (k) { return '<button class="btn c" data-c="' + k + '">' + (k === '400' ? '400 課後班' : k) + '</button>'; }).join('') + '</div>'; }).join('') + '</div><div class="nos"></div><button class="btn lite gst">👀 老師試做（不會存）</button></div>'; document.body.appendChild(m);
    function nos() { $$('.c', m).forEach(function (b) { b.classList.toggle('on', b.dataset.c === c); }); $('.nos', m).innerHTML = c ? Array.apply(0, Array(30)).map(function (_, i) { var n = ('0' + (i + 1)).slice(-2); return '<button class="btn n" data-n="' + n + '">' + n + '</button>'; }).join('') : '<p class="hint">👆 先選班級</p>'; }
    nos(); m.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.c) { c = b.dataset.c; nos(); } else if (b.dataset.n) done({ c: c, n: b.dataset.n }); else done({ c: '000', n: '00' }); };
    function done(v) { PR = null; ME = v; put('me', v); m.remove(); hd(); cb(); }
  }
  /* 👥 兩人一台平板：現在輪到誰做 */
  function pick2() {
    ME = null; hd(); var nm = PH === 'pre' ? '前測' : '後測', p = page('<h2 style="font-size:2rem">👥 現在是誰做' + nm + '？</h2><p class="hint">一個人做完，再換另一位。每個人都自己做。</p><div class="w2">' + [PR.n, PR.n2].map(function (n) { var q = get('q_' + PR.c + '-' + n + '-' + PH), d = q && q.sent; return '<button class="btn big' + (d ? '' : ' go') + '" data-n="' + n + '"><span>' + (d ? '✅' : '👤') + '</span><b>' + +n + ' 號</b><small>' + (d ? '做完了' : '我來做') + '</small></button>'; }).join('') + '</div><p style="margin-top:1rem"><button class="btn lite mk2b">' + (PH === 'pre' ? '🎁 去做卡片' : '🎄 回聖誕創意卡') + '</button> <button class="btn lite ot">🔑 我們不是這兩號</button></p>');
    p.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.n) { ME = { c: PR.c, n: b.dataset.n }; hd(); begin(); } else if (b.classList.contains('mk2b')) location.href = 'index.html'; else login(begin); };
  }
  function other() { if (PR) pick2(); else login(begin); }
  function begin() {
    DONE = false; R = get(key()); if (guest()) R = null; if (R && R.sent) { did(); return; }
    var back = R && R.i > 0; R = R || { f: T.form(ME.n, PH), i: 0, a: [], q: {}, sec: 0, sd: Math.floor(Math.random() * 9e4) + 1 };
    if (back || guest() || !LDB.on()) { intro(back); return; }
    page('<p class="ask">⏳ 準備中……</p>'); var ok = false, go = function (v) { if (ok) return; ok = true; if (v && v.tot != null) { put(key(), { sent: 1 }); did(); } else intro(); }; LDB.get(rm() + '/xmq/' + ME.n + '/' + PH).then(go, function () { go(null); }); setTimeout(function () { go(null); }, 3000);
  }
  function did() { var p = page('<p class="ask">✅ ' + ME.c + ' 班 ' + ME.n + ' 號，你已經做過' + (PH === 'pre' ? '前測' : '後測') + '了！</p>' + ends(), ''); wire(p); }
  function ends() { return (PH === 'pre' ? '<button class="btn go big mk">🎁 開始做我的卡片</button>' : '<button class="btn go big mk">🎄 回聖誕創意卡</button>') + '<p><button class="btn ot">' + (PR ? '👥 換 ' + +(PR.n === ME.n ? PR.n2 : PR.n) + ' 號做' : '👥 換下一位同學') + '</button></p>'; }
  function wire(p) { $('.mk', p).onclick = function () { location.href = 'index.html'; }; $('.ot', p).onclick = other; }
  function intro(back) {
    var p = page('<h2 style="font-size:2rem">' + (PH === 'pre' ? '🎄 做卡片以前，先看看你會多少！' : '🌟 做完卡片了，看看你學會多少！') + '</h2><ul class="pt"><li><span>😊</span>先選 9 個心情，再做 13 題，最後說一句英文</li><li><span>🤔</span>不會的題目，按「我不知道」，沒有關係</li><li><span>💛</span>這不是考試，不算你的成績。自己做，不看別人的</li></ul><button class="btn go big st">' + (back ? '▶ 接著做' : '▶ 開始') + '</button><p style="margin-top:1rem"><button class="btn lite ot">我不是 ' + (guest() ? '老師' : ME.c + ' 班 ' + ME.n + ' 號') + '</button></p>');
    $('.st', p).onclick = function () { XS.unlock(); next(); }; $('.ot', p).onclick = other;
  }
  function qs() { return T.Q.filter(function (x) { return PH === 'post' || !x.po; }); }
  function all() { return qs().length + (PH === 'post' ? 1 : 0) + 14; }
  function bar() { return '<div class="bar"><i style="width:' + Math.round(R.i / all() * 100) + '%"></i></div>'; }
  var t0 = 0;
  function next() { var n = qs().length, i = R.i, k = PH === 'post' ? 1 : 0; t0 = Date.now(); save(); if (i < n) feel(i); else if (k && i === n) like(); else if (i < n + k + 13) quiz(i - n - k); else if (i === n + k + 13) speak(); else finish(); }
  function fwd() { R.sec += Math.min(120, Math.round((Date.now() - t0) / 1000)); R.i++; next(); } function prev() { if (R.i > 0) { R.i--; next(); } }
  var pv = function () { return R.i ? '<button class="btn lite pv">⬅ 上一題</button>' : '<span></span>'; };

  function feel(i) {
    var x = qs()[i], F = [[4, '😄', '非常同意'], [3, '🙂', '同意'], [2, '😕', '不同意'], [1, '😣', '非常不同意']], p = page(bar() + '<p class="sec0">😊 <b>心情</b>　' + (i + 1) + '／' + qs().length + '　沒有對錯，選最像你的</p><p class="ask">' + x.t + zb() + '</p><div class="fc">' + F.map(function (f) { return '<button class="op' + (R.q[x.k] === f[0] ? ' on' : '') + '" data-v="' + f[0] + '"><span>' + f[1] + '</span>' + f[2] + '</button>'; }).join('') + '</div><div class="ftb">' + pv() + '<span></span></div>', 'q');
    var lk = false; p.onclick = function (e) { var b = e.target.closest('button'); if (!b || lk) return; if (b.dataset.zs) { zs(x.t); return; } if (b.classList.contains('pv')) { prev(); return; } if (b.dataset.v) { lk = true; R.q[x.k] = +b.dataset.v; $$('.op', p).forEach(function (o) { o.classList.toggle('on', o === b); }); XS.ting(); setTimeout(fwd, 320); } };
  }
  function like() {
    R.lk = R.lk || []; var p = page(bar() + '<p class="ask">💛 你最喜歡哪些活動？（最多選 3 個）</p><div class="lk">' + T.LIKE.map(function (q) { return '<button class="op' + (R.lk.indexOf(q[0]) >= 0 ? ' on' : '') + '" data-k="' + q[0] + '">' + q[1] + '</button>'; }).join('') + '</div><p class="ask" style="margin-top:1rem">✏️ 你想用英文祝福誰？為什麼？</p><textarea class="ta" maxlength="120" placeholder="例：我想祝福奶奶，因為她每天煮飯給我吃。（不要寫名字）"></textarea><div class="ftb">' + pv() + '<button class="btn go nx">下一題 ➡</button></div>', 'q'); $('.ta', p).value = R.o || '';
    p.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; R.o = $('.ta', p).value.trim(); if (b.dataset.k) { var i = R.lk.indexOf(b.dataset.k); if (i >= 0) R.lk.splice(i, 1); else if (R.lk.length < 3) R.lk.push(b.dataset.k); else { toast('最多選 3 個'); return; } b.classList.toggle('on', i < 0); XS.ting(); save(); } else if (b.classList.contains('pv')) prev(); else fwd(); };
  }
  function opt(o) { var k = o.slice(0, 2), v = o.slice(2); if (k === 'p:') return ['', '<img src="th/' + v + '.jpg" alt="">']; if (k === 'f:') { var w = X.WD.filter(function (q) { return q[0] === v; })[0]; return ['fg', '<svg viewBox="0 0 30 20">' + w.fl + '</svg>' + esc(w.en) + '<small>' + w.zh + '</small>']; } return ['', esc(v)]; }
  function card(f) { var c = T.CARD[f]; return '<div class="lt"><p>' + c.t + '</p>' + c.b.map(function (s) { return '<p>' + s + '</p>'; }).join('') + '<p class="e">' + c.f + '</p></div>'; }
  function quiz(j) {
    var x = T[R.f][j], S = T.SEC[x.t], h = bar() + '<p class="sec0">' + S[0] + ' <b>' + S[1] + '</b>　第 ' + (j + 1) + ' 題／13 題</p>', a = R.a[j], nx = function () { return '<div class="ftb">' + pv() + '<button class="btn lite dk' + (a === '?' ? ' on' : '') + '">🤔 我不知道</button><button class="btn go nx">下一題 ➡</button></div>'; }, p;
    if (x.t === 'w') {
      p = page(h + '<p class="ask">' + x.q + '</p><p class="wz">' + x.z + '</p><input class="wi" type="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" maxlength="40" placeholder="在這裡打英文">' + nx(), 'q');
      var I = $('.wi', p); I.value = a && a !== '?' ? a : ''; I.oninput = function () { R.a[j] = I.value; save(); }; I.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); ok(); } }; setTimeout(function () { try { I.focus({ preventScroll: true }); } catch (e) {} }, 80);
      var ok = function () { if (!I.value.trim()) { toast('寫一寫，或按「我不知道」'); return; } R.a[j] = I.value.trim(); I.blur(); fwd(); };
      p.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.classList.contains('pv')) prev(); else if (b.classList.contains('dk')) { R.a[j] = '?'; I.blur(); fwd(); } else ok(); }; return;
    }
    var od = mix(x.o, R.sd + j * 97), O = '<div class="opts">' + od.map(function (i) { var o = opt(x.o[i]); return '<button class="op ' + o[0] + (a === i ? ' on' : '') + '" data-i="' + i + '">' + o[1] + '</button>'; }).join('') + '</div>', q = '<p class="ask">' + x.q + zb() + '</p>';
    p = page(h + (x.t === 'r' ? '<div class="two">' + card(R.f) + '<div>' + q + O + '</div></div>' : q + (x.au ? '<button class="btn big au0">🔊 聽</button>' : '') + O) + nx(), 'q');
    var say = function () { var b = $('.au0', p); if (b) b.classList.add('on'); XS.say(x.au, { rate: 1, end: function () { if (b) b.classList.remove('on'); } }); }; if (x.au) setTimeout(function () { if (view.firstChild === p) say(); }, 350);
    p.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.zs) { XS.stop(); zs(x.q); return; } if (b.classList.contains('au0')) { say(); return; } if (b.classList.contains('pv')) { prev(); return; } if (b.classList.contains('nx')) { if (R.a[j] == null) { toast('選一個，或按「我不知道」'); return; } fwd(); return; } R.a[j] = b.dataset.i != null ? +b.dataset.i : '?'; $$('.op,.dk', p).forEach(function (o) { o.classList.toggle('on', o === b); }); save(); };
  }
  var REC = null;
  function speak() {
    XR.max(12000); var p = page(bar() + '<p class="sec0">🎤 <b>說</b>　最後一關！</p><p class="ask">' + T.SAY + '</p><div class="rb"></div><div class="ftb">' + pv() + '<button class="btn lite dk">🙅 我還不會說</button><button class="btn go nx" hidden>✅ 送出</button></div>', 'q'), b = $('.rb', p), fail = 0;
    function idle() { $('.nx', p).hidden = !REC; b.innerHTML = REC ? '<p><button class="btn big pl">▶ 聽自己的聲音</button> <button class="btn ag">🔁 再錄一次</button></p>' : '<button class="mic0"><span>🎤</span>按一下<br>開始說</button>'; }
    function rec() { XR.open(function (e) { if (view.firstChild !== p) return; if (e) { b.innerHTML = '<p class="ask">🎤 這台平板的麥克風打不開</p><p class="hint">按「允許」再試一次；還是不行，請按下面的按鈕。</p><p><button class="btn ag">🔁 再試一次</button> <button class="btn nm">麥克風壞了 ➡</button></p>'; return; } b.innerHTML = '<div class="rec0"><span class="rd0"></span><b>錄音中……請說！</b><div class="lv">' + Array(17).join('<i></i>') + '</div><button class="btn go hg">⏹ 說完了</button></div>'; var L = $$('.lv i', b), fin = false, st = function () { if (fin) return; fin = true; var r = XR.stop(); if (view.firstChild !== p) return; if (r.silent || r.sec < .35) { fail++; toast('🤫 沒有聽到聲音，靠近平板再說一次！', 3400); idle(); return; } REC = r; idle(); XS.ting(2); }; $('.hg', b).onclick = st; XR.start(function (v) { L.forEach(function (e, i) { e.style.transform = 'scaleY(' + (.12 + .88 * Math.min(1, v * (.6 + .8 * Math.abs(Math.sin(i * 2.1 + Date.now() / 90))))) + ')'; }); }, st); }); }
    idle(); p.onclick = function (e) { var k = e.target.closest('button'); if (!k || XR.rec()) return; var c = k.classList; if (c.contains('mic0') || c.contains('ag')) { REC = null; rec(); } else if (c.contains('pl')) XS.play(REC.url, { dur: REC.sec }); else if (c.contains('pv')) prev(); else if (c.contains('nx')) { R.sp = 'y'; fwd(); } else if (c.contains('dk')) { REC = null; R.sp = 'n'; fwd(); } else if (c.contains('nm')) { REC = null; R.sp = 'x'; fwd(); } };
  }
  /* 算分 */
  function score() { var s = [], sec = {}, tot = 0; T[R.f].forEach(function (x, j) { var a = R.a[j], v = 0; if (x.t === 'w') { var c = T.cells(x.an, a === '?' ? '' : a); v = Math.round(c.got / c.all * 100) / 100; } else v = a === 0 ? 1 : 0; s.push(v); sec[x.t] = (sec[x.t] || 0) + v * x.pt; tot += v * x.pt; }); return { s: s, sec: sec, tot: Math.round(tot * 10) / 10 }; }
  function finish() {
    if (DONE) return; DONE = true; var r = score(), o = { f: R.f, s: r.s, a: R.a, q: R.q, sec: R.sec, tot: r.tot, sp: R.sp || 'n', t: Date.now(), v: 1 }; if (PH === 'post') { o.lk = R.lk || []; o.o = R.o || ''; }
    if (!guest()) { var Q = get('pq') || []; Q.push({ p: rm() + '/xmq/' + ME.n + '/' + PH, v: o }); put('pq', Q); put(key(), { sent: 1, tot: r.tot, s: r.s, f: R.f }); if (REC && REC.url) { var au = { url: REC.url, sec: Math.round(REC.sec * 10) / 10 }; LDB.must('PUT', rm() + '/xmqa/' + ME.n + '/' + PH, au, 8); } flush(); } REC = null;
    if (PH === 'pre') { var p = page('<p style="font-size:5rem;margin:0">🎉</p><p class="ask">前測完成，謝謝你認真做！</p><p class="hint net0">' + (guest() ? '（老師試做，沒有存）' : '⏳ 傳給老師……') + '</p>' + ends()); wire(p); XS.ting(3); } else after(r);
  }
  function flush() { var Q = get('pq') || []; if (!Q.length || !LDB.on()) return; var x = Q[0]; LDB.must('PUT', x.p, x.v, 5).then(function (ok) { var e = $('.net0'); if (!ok) { if (e) e.textContent = '📶 網路不穩，先存在這台平板，等一下會自動再送。'; clearTimeout(flush.t); flush.t = setTimeout(flush, 15000); return; } var q = (get('pq') || []).filter(function (y) { return y.p !== x.p || y.v.t !== x.v.t; }); put('pq', q); if (e) e.textContent = '✅ 老師收到了'; if (q.length) flush(); }); }
  function after(r) {
    page('<p class="ask">⏳ 看看你進步多少……</p>'); var f = R.f, a = R.a, loc = get('q_' + id() + '-pre'), ok = false, go = function (v) { if (ok) return; ok = true; show(v); };
    if (guest() || !LDB.on()) go(null); else { LDB.get(rm() + '/xmq/' + ME.n + '/pre').then(go, function () { go(null); }); setTimeout(function () { go(null); }, 3500); }
    function show(b) {
      if (!b || b.tot == null) b = loc && loc.tot != null ? loc : null; var ps = {}, mx = {}; T[f].forEach(function (x) { mx[x.t] = (mx[x.t] || 0) + x.pt; }); if (b) T[b.f].forEach(function (x, j) { ps[x.t] = (ps[x.t] || 0) + (b.s[j] || 0) * x.pt; });
      var d = b ? Math.round(r.tot - b.tot) : 0, W = T[f].map(function (x, j) { return [x, j]; }).filter(function (q) { return r.s[q[1]] < 1; });
      var p = page('<p class="ask">🎉 後測完成！</p><p class="hint net0">' + (guest() ? '（老師試做，沒有存）' : '⏳ 傳給老師……') + '</p><div class="sc2">' + (b ? '<div>以前<b style="color:#b9c8ec">' + Math.round(b.tot) + '</b></div><em>➜</em>' : '') + '<div>現在<b>' + Math.round(r.tot) + '</b></div></div>' + (b ? '<p class="up">' + (d > 0 ? '📈 你進步了 ' + d + ' 分！' : d === 0 ? '💛 你一直很穩，繼續加油！' : '💛 謝謝你認真做完，再看看下面這幾題！') + '</p>' : '') + '<div class="sk">' + ['l', 'r', 'u', 'c', 'w'].map(function (k) { var m = mx[k], x1 = b ? (ps[k] || 0) / m * 100 : 0, x2 = (r.sec[k] || 0) / m * 100; return '<div><span>' + T.SEC[k].join(' ') + '</span><span class="t">' + (b ? '<i class="a" style="width:' + x1 + '%"></i>' : '') + '<i class="b" style="width:' + x2 + '%' + (b ? '' : ';top:0;height:100%') + '"></i></span><span>' + (b ? Math.round(x1) + ' ➜ ' : '') + Math.round(x2) + '%</span></div>'; }).join('') + '</div>' + (W.length ? '<p class="ask">📒 再看一次這 ' + W.length + ' 題（按 🔊 聽）</p>' + W.map(function (q) { var x = q[0], y = a[q[1]], t = x.t === 'w' ? wn(x, y) : y === '?' ? '你選了：我不知道' : '你選了：' + sel(x.o[y]); return '<div class="wr" data-j="' + q[1] + '"><p class="q0">' + (x.t === 'w' ? '看中文，寫英文：' + x.z : x.q) + '</p><p class="y">' + t + '</p><div>' + tk(x.w) + ' <button class="btn sy" aria-label="聽">🔊</button></div><p class="z">' + x.z + '</p></div>'; }).join('') : '<p class="ask">💯 全部答對，太棒了！</p>') + ends(), 'q'); wire(p); XS.ting(3); if (!guest() && !(get('pq') || []).length) $('.net0', p).textContent = '✅ 老師收到了'; else flush();
      p.addEventListener('click', function (e) { if (e.target.closest('.wpz')) return; var h = e.target.closest('.wr'); if (!h) return; var g = e.target.closest('.tk[data-w]'), w = T[f][+h.dataset.j].w; if (g) { XS.say(g.dataset.w); return; } if (e.target.closest('.sy')) V.say(h, w); });
    }
  }
  function sel(o) { var k = o.slice(0, 2), v = o.slice(2); if (k === 'p:') { var q = X.by(v[0] === 'h' ? X.H : X.D, v.slice(2)); return q[1]; } if (k === 'f:') { var w = X.WD.filter(function (z) { return z[0] === v; })[0]; return w.zh; } return esc(v); }
  function wn(x, y) { if (y === '?' || !y) return '你選了：我不知道'; var c = T.cells(x.an, y); return '你寫的：' + esc(y) + (c.ok < c.n ? '' : !c.cap && !c.dot ? '（開頭要大寫，最後要有標點）' : !c.cap ? '（開頭第一個字母要大寫）' : !c.dot ? '（最後要有標點 ! ）' : '（多了別的字）'); }

  window.XTEST = { r: function () { return R; }, me: function () { return ME; }, next: next, begin: begin, flush: flush };
  document.addEventListener('DOMContentLoaded', init); if (document.readyState !== 'loading') init();
  function init() { if (view) return; view = $('#v'); hd(); $('#who').onclick = other; LDB.onBad(function (b) { $('#net').hidden = !b; }); addEventListener('online', flush); flush(); if (PR) pick2(); else if (ME && !guest()) begin(); else login(begin); }
})();
