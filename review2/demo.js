/* review2/demo.js — 🧭 評審體驗版（老師 2026-12-28 訊息 126 第 3 點：「教案：要做一個『評審不用登入就能體驗』的網頁」）。
 * demo.html 把真正的 Review 2 網頁放在框裡（iframe）；每一頁 <head> 最前面有一小段（_andika.js 放的 #r2demo）：框的外面是體驗頁 ＝ 先叫這裡的 install()。
 * install()：① 存東西的地方換成記憶體（不碰這台電腦原本的登入、紀錄）② 送出去的全部擋下：雲端資料庫換成假的、成績伺服器只回「收到」③ 示範錄音：沒有麥克風也能看到發音分析。
 * 評審按的、說的、寫的，關掉分頁就全部不見。學生平常打開的網頁（沒有框）完全不受影響。只寫 ES5。 */
(function () {
  var ID = '40230', CLS = '402', T = {}, LS = {}, SS = {}, MIC = 'sample', CH = null;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  /* ── 假的雲端資料庫（跟 Firebase 一樣的 GET／PUT／PATCH／DELETE）── */
  function seg(p) { return p.split('/').filter(function (x) { return x; }); }
  function get(p) { var o = T, s = seg(p), i; for (i = 0; i < s.length; i++) { if (o == null || typeof o !== 'object') return null; o = o[s[i]]; } return o === undefined ? null : o; }
  function set(p, v) { var s = seg(p), o = T, i; for (i = 0; i < s.length - 1; i++) { if (o[s[i]] == null || typeof o[s[i]] !== 'object') o[s[i]] = {}; o = o[s[i]]; } if (v === null || v === undefined) delete o[s[s.length - 1]]; else o[s[s.length - 1]] = v; }
  function cloud(url, m, body) { var u = url.split('?'), p = decodeURIComponent(u[0].replace(/^https?:\/\/[^\/]+/, '').replace(/\.json$/, '')), q = u[1] || '', v = null, o, x; try { v = body ? JSON.parse(body) : null; } catch (e) {}
    if (m === 'GET') { o = get(p); if (/shallow=true/.test(q) && o && typeof o === 'object') { x = {}; Object.keys(o).forEach(function (k) { x[k] = true; }); return x; }
      if (/limitToLast=1/.test(q) && o && typeof o === 'object') { x = {}; Object.keys(o).sort().slice(-1).forEach(function (k) { x[k] = o[k]; }); return x; } return o; }
    if (m === 'PUT') set(p, v); else if (m === 'PATCH') Object.keys(v || {}).forEach(function (k) { set(p + '/' + k, v[k]); }); else if (m === 'DELETE') { set(p, null); return null; } else if (m === 'POST') { x = 'd' + Date.now(); set(p + '/' + x, v); return { name: x }; } return v; }
  /* ── 假的 localStorage／sessionStorage ── */
  function store(o) { var a = { getItem: function (k) { k = String(k); return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }, setItem: function (k, v) { o[String(k)] = String(v); }, removeItem: function (k) { delete o[String(k)]; }, clear: function () { Object.keys(o).forEach(function (k) { delete o[k]; }); }, key: function (i) { return Object.keys(o)[i] || null; } }; Object.defineProperty(a, 'length', { get: function () { return Object.keys(o).length; } }); return a; }
  function def(w, k, v) { try { Object.defineProperty(w, k, { value: v, configurable: true, writable: true }); } catch (e) { try { w[k] = v; } catch (x) {} } }
  function fixed(w, k, v) { try { Object.defineProperty(w, k, { get: function () { return v; }, set: function () {}, configurable: true }); } catch (e) {} }

  function install(w) { CH = w;
    def(w, 'localStorage', store(LS)); def(w, 'sessionStorage', store(SS));
    fixed(w, 'LIVE_DB', 'https://demo.invalid/cloud'); fixed(w, 'SCORE_URL', 'https://demo.invalid/score');
    var of = w.fetch ? w.fetch.bind(w) : null, ans = function (o) { return Promise.resolve(new w.Response(JSON.stringify(o), { status: 200, headers: { 'Content-Type': 'application/json' } })); };
    w.fetch = function (u, o) { var url = typeof u === 'string' ? u : (u && u.url) || String(u), m = String((o && o.method) || (u && u.method) || 'GET').toUpperCase();
      if (/demo\.invalid\/score|script\.google|googleusercontent/.test(url)) return ans({ ok: 1, ret: 1, saved: true });
      if (/demo\.invalid\/cloud|firebasedatabase|firebaseio/.test(url)) return ans(cloud(url.replace('demo.invalid/cloud', 'demo.invalid'), m, o && o.body));
      if (/^https?:/.test(url) && url.indexOf(w.location.origin) !== 0) return Promise.reject(new Error('評審體驗版不連外面'));
      if (m !== 'GET') return ans({ ok: 1 }); return of(u, o); };
    try { w.navigator.sendBeacon = function () { return true; }; } catch (e) {}
    /* 登入列不用出現；連到 Review 2 以外的學習網頁 ＝ 先不去（那裡是真的網頁，要登入）*/
    w.addEventListener('click', function (e) { var a = e.target && e.target.closest ? e.target.closest('a[href]') : null, u; if (!a) return; try { u = new w.URL(a.href, w.location.href); } catch (x) { return; } if (u.origin === w.location.origin && !/\/review2\/[^\/]*$/.test(u.pathname)) { e.preventDefault(); e.stopPropagation(); if (window.R2DEMO.onout) window.R2DEMO.onout(); } }, true);
    /* 示範資料不可以被當成真的：老師頁的下載、列印先藏起來 */
    try { var st = w.document.createElement('style'); st.textContent = '[data-t="pr"],[data-t="rt"],[data-t="op"],[data-go="pr"],#wordb,#dc,.dl,#scbar,#scbarW,.scbye{display:none!important}'; (w.document.head || w.document.documentElement).appendChild(st); w.print = function () {}; } catch (e) {}
    w.__R2DEMO = 1; w.__QTSKIP = 1; /* 評審自己一個人看：不用演「全程安靜」 */ mic(w); w.addEventListener('load', function () { try { hook(w); } catch (e) {}
      /* 老師看的那一頁：「選班級」那一塊評審用不到，收起來 */ try { var c = /\/result\.html$/.test(w.location.pathname) && w.document.getElementById('cls'), q = w.document.querySelector('.top a[href="qr.html"]'); if (c) c.parentNode.style.display = 'none'; if (q) q.style.visibility = 'hidden'; } catch (e) {} }); }

  /* ── 🎤 示範錄音：打開麥克風 ＝ 給一條空的聲音線；按下錄音 ＝ 把那一句的示範聲音（稍微快、稍微高）放進去 ── */
  var AC = null, DST = null, LAST = [], GT = 0;
  function mic(w) { if (MIC !== 'sample') { try { delete w.__MICOK; } catch (e) {} return; }
    w.__MICOK = 1; fixed(w, 'SpeechRecognition', undefined); fixed(w, 'webkitSpeechRecognition', undefined); AC = DST = null;
    var C = w.AudioContext || w.webkitAudioContext; if (!C) return;
    var gum = function (o) { if (o && o.video) return Promise.reject(new Error('NoCamera')); if (!AC) { AC = new C(); DST = AC.createMediaStreamDestination(); } if (AC.resume) AC.resume(); return Promise.resolve(DST.stream.clone ? DST.stream.clone() : DST.stream); };
    try { if (!w.navigator.mediaDevices) fixed(w.navigator, 'mediaDevices', { getUserMedia: gum }); else w.navigator.mediaDevices.getUserMedia = gum; } catch (e) {} }
  function urls(w) { try { if (w.document.querySelector('#rec.on') && w.RC && w.lines && w.refKey) { var k = w.refKey(w.lines()[w.RC.li], w.RC.li); if (w.STAUD[k]) return ['st/' + w.STAUD[k][0]]; } if (w.T && w.ITEMS && w.akey && w.ITEMS[w.T.ii] && w.STAUD) { var a = w.STAUD[w.akey(w.ITEMS[w.T.ii].s)]; if (a) return ['st/' + a[0]]; } } catch (e) {} return LAST.slice(); }
  function hook(w) { var R = w.REC; if (!R || R.__demo) return; R.__demo = 1; var or = R.ref, os = R.start;
    R.ref = function (u, cb) { var t = Date.now(); if (t - GT > 60) LAST = []; GT = t; if (LAST.indexOf(u) < 0) LAST.push(u); return or.call(R, u, cb); };
    R.start = function () { var r = os.apply(R, arguments); if (MIC === 'sample') say(w, urls(w)); return r; }; }
  /* 打一句、說一句：第 1 次故意有一個字唸不清楚（中間那一小段倒過來放），評審才看得到「電腦找出要再練的字」；再錄一次就唸清楚 */
  var TRY = {};
  function blur(b) { var n = b.length, r = b.sampleRate, o = AC.createBuffer(1, n, r), x = b.getChannelData(0), y = o.getChannelData(0), i, mx = 0, a = 0, z = n - 1; for (i = 0; i < n; i++) { y[i] = x[i]; if (Math.abs(x[i]) > mx) mx = Math.abs(x[i]); } while (a < z && Math.abs(x[a]) < mx * .06) a++; while (z > a && Math.abs(x[z]) < mx * .06) z--;
    var p = Math.round(a + (z - a) * .2), q = Math.round(a + (z - a) * .47), f = Math.round(r * .012); for (i = p; i < q; i++) { var e = Math.min(1, (i - p) / f, (q - i) / f); y[i] = x[q - 1 - (i - p)] * .8 * e; } return o; }
  function say(w, L) { var st = null; try { st = w.document.querySelector('#rec.on'); } catch (e) {} var key = L.join('|'), first = !!st && L.length === 1 && !TRY[key]; if (st) TRY[key] = 1;
    if (!AC || !DST) return; Promise.all(L.map(function (u) { return w.fetch(new w.URL(u, w.location.href).href).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return new Promise(function (ok, no) { AC.decodeAudioData(b, ok, no); }); }); })).then(function (B) { var t = AC.currentTime + .35, g = AC.createGain(); g.gain.value = .9; g.connect(AC.destination);
      B.forEach(function (b) { var s = AC.createBufferSource(); s.buffer = first ? blur(b) : b; s.playbackRate.value = 1.05; s.connect(DST); s.connect(g); s.start(t); t += b.duration / 1.05 + .12; }); }, function () {}); }

  window.R2DEMO = { install: install, id: ID, cls: CLS,
    /* 換一個任務：從頭準備一份資料 */
    seed: function (t, ls, ss) { TRY = {}; T = clone(t || {}); Object.keys(LS).forEach(function (k) { delete LS[k]; }); Object.keys(SS).forEach(function (k) { delete SS[k]; }); var k; for (k in ls || {}) LS[k] = typeof ls[k] === 'string' ? ls[k] : JSON.stringify(ls[k]); for (k in ss || {}) SS[k] = String(ss[k]); },
    mic: function (m) { if (m) MIC = m; return MIC; }, get: get, child: function () { return CH; }, dump: function () { return { T: T, LS: LS, SS: SS }; } };
  /* 評審看很久沒有碰 ＝ 不要自動登出 */
  setInterval(function () { try { if (CH && CH.scAct) CH.scAct(); } catch (e) {} }, 20000);
})();
