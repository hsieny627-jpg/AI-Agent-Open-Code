/* review2/_resume.js — 2026-12-08 第八十四次（老師：Review 2 做 一半 要 自動 存、下次 接著 做）
 * ✍️ 寫 短文：選好 單字、每 打完 一句、每 錄完 一句 ＝ 存 一次（這 台 平板＋Firebase rooms/9班級/r2s/號碼）。
 * 下次 同 一個 人（兩人 一台 ＝ 同 兩個 人）登入 ➜ 問〔▶ 接著 做〕〔🔄 重新 開始〕。送出 作品（sendAll）＝ 清掉。
 * 🏁 老師 選 丙：送出 作品 以後 按〔🖼 放上 作品牆〕＝ 還 沒 做 後測 的 人 自動 去 後測＋問卷，做完 回 作品牆。 只寫 ES5。 */
(function () {
  function okId(id) { return /^4\d{2}(0[1-9]|[12]\d|30)$/.test(String(id || '')); }
  function real() { return ST.ids && ST.ids.length && ST.ids.every(okId); }
  function lk() { return 'r2s:' + ST.ids.slice().sort().join('+'); }
  function fbp(ids) { ids = ids || ST.ids; return window.LDB && LDB.on() && okId(ids[0]) ? 'rooms/9' + ids[0].slice(0, 3) + '/r2s/' + ids.slice().sort().join('_') : ''; }
  function arr(x, n) { var a = []; for (var i = 0; i < n; i++) a[i] = x && x[i] != null ? x[i] : null; return a; }
  function nums(x, n) { var a = arr(x, n); for (var i = 0; i < n; i++) if (a[i] == null) a[i] = 0; return a; }
  function slim(s) { if (!s) return null; var o = {}; for (var k in s) if (k !== 'url' && typeof s[k] !== 'function') o[k] = s[k]; return o; }
  var SKIP = 0;
  function snap(stg) { if (SKIP || !real() || !ST.ch || !ST.ch.pet) return;
    var o = { v: 1, mode: ST.mode, ids: ST.ids, ch: ST.ch, stg: stg, li: ST.li, miss: ST.miss, mt: ST.mt, el: Date.now() - (ST.t0 || Date.now()),
      ty: { a: TY.a, lt: TY.lt, ln: TY.ln, sc: TY.sc }, ra: RC.a, rb: (RC.best || []).map(slim), rl: RC.li, rbp: (RC.bp || []).map(function (a) { return (a || []).map(slim); }), si: RC.si || 0, nomic: RC.nomic ? 1 : 0, ls: ST.ls || null, lr: ST.lr || null, lx: ST.lx || null, sec: ST.sec || 0, seed: ST.seed || 1, t: Date.now() };
    try { localStorage.setItem(lk(), JSON.stringify(o)); } catch (e) {}
    var p = fbp(); if (p) try { LDB.set(p, JSON.parse(JSON.stringify(o))); } catch (e) {} }
  function clear() { try { localStorage.removeItem(lk()); } catch (e) {} var p = fbp(); if (p) try { LDB.del(p); } catch (e) {} }
  window.R2RES = { snap: snap, clear: clear };

  /* 存 的 時機 */
  var _ty = window.typeGo; window.typeGo = function () { var r = _ty.apply(this, arguments); snap('type'); return r; };
  var _ln = window.lineNext; window.lineNext = function () { var r = _ln.apply(this, arguments); if (!document.querySelector('#rec.on')) snap('type'); return r; };
  var _rg = window.recGo; window.recGo = function () { var r = _rg.apply(this, arguments); snap('rec'); return r; };
  var _rs = window.recShow; if (_rs) window.recShow = function () { var r = _rs.apply(this, arguments); snap('rec'); return r; };
  var _rn = window.recNext; window.recNext = function () { var r = _rn.apply(this, arguments); snap(document.querySelector('#rec.on') ? 'rec' : 'art'); return r; };
  var _sa = window.sendAll; window.sendAll = function () { var r = _sa.apply(this, arguments); clear(); return r; };

  /* 接著 做 */
  function restore(o) { SKIP = 1; ST.mode = o.mode; ST.ids = o.ids; ST.ch = o.ch; ST.__r = 1; ST.__g = 1; ST.li = +o.li || 0; ST.miss = +o.miss || 0; ST.mt = nums(o.mt, 7);
    ST.t0 = Date.now() - (+o.el || 0); var ty = o.ty || {}; TY.a = nums(ty.a, 7); TY.lt = nums(ty.lt, 7); TY.ln = nums(ty.ln, 7); TY.sc = arr(ty.sc, 7);
    RC.a = nums(o.ra, 7); ST.ls = arr(o.ls, 2); ST.lr = nums(o.lr, 2); ST.lx = arr(o.lx, 2); ST.sec = +o.sec || 0; ST.seed = +o.seed || 1; HN = {}; if (o.nomic) RC.nomic = 1;
    var bp = o.rbp ? [arr(o.rbp[0], 7), arr(o.rbp[1], 7)] : [arr(null, 7), arr(null, 7)];
    if (!o.rbp && o.rb) { var ob = arr(o.rb, 7); for (var q = 1; q <= 6; q++) if (ob[q]) bp[ST.mode === 2 ? (+RC.a[q] || 0) : 0][q] = ob[q]; }
    if (o.stg === 'type') { if (window.R85) R85.resume(bp, null);   /* 第一百五十次：上次錄好的句子也要拿回來（以前接著打字，前面錄的會不見，最後要重錄）*/ SKIP = 0; scr('type'); lineGo(); return; }
    SKIP = 0; scr('rec'); $('#rwho').textContent = whoTxt(); var L = lines(); RC.refs = {};
    for (var n = 1; n <= 6; n++) (function (n) { var k = refKey(L[n], n); if (STAUD[k]) REC.ref('st/' + STAUD[k][0], function (f) { RC.refs[n] = f; }); })(n);
    /* 第八十五次：每 人 錄 6 句。舊 的 存檔（各 3 句）＝ 照 原本 誰 錄 的 放 回去，沒 錄 的 句子 接著 錄 */
    if (window.R85) R85.resume(bp, null); else { RC.best = arr(o.rb, 7); RC.li = Math.max(1, Math.min(6, +o.rl || 1)); }
    if (o.stg === 'art') { artGo(); return; }
    if (!REC.supported()) { recNo('這 台 平板 不能 錄音'); return; } recLine(); }
  function where(o) { var n = function (x) { return '第 ' + x + ' 句'; };
    if (o.stg === 'type') return '⌨️ 打字 打到 <b>' + (+o.li ? n(+o.li) : '📌 標題') + '</b>';   /* 第一百五十次：跟打字那一頁上面的號碼一樣（標題不算第 1 句）*/
    if (o.stg === 'rec') return window.IL133 ? '⌨️ 打到 <b>' + n(+o.li || 1) + '</b> ✅<br>🎤 接著 錄 <b>' + n(+o.li || 1) + '</b>' : '⌨️ 7 句 都 打好 了 ✅<br>🎤 錄音 錄到 <b>' + n(+o.rl || 1) + '</b>' + (+o.mode === 2 ? '（兩個 人 都 要 錄 6 句）' : '');
    if (window.LS150 && LS150.left(o)) return '⌨️ 打字 ✅　🎤 錄音 ✅<br>💛 接著 最後 一句：<b>對 寵物 說 的 話</b>';
    return '⌨️ 打字 ✅　🎤 錄音 ✅<br>🎨 只 差 畫 寵物 圖！'; }
  function ask(o, go, fresh) { var d = document.createElement('div'); d.id = 'r2res';
    d.setAttribute('style', 'position:fixed;inset:0;z-index:60;background:rgba(5,8,20,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center');
    d.innerHTML = '<div style="font-size:clamp(34px,6vh,54px);font-weight:900;color:#FFE38A">💾 上次 做到 一半！</div>' +
      '<div style="font-size:clamp(22px,3.4vh,32px);font-weight:900;color:#fff">' + esc(o.mode === 2 ? '👥 ' + o.ids[0] + ' ＋ ' + o.ids[1] : '🙋 ' + o.ids[0] + (o.mate ? '（上次和 ' + o.mate + ' 一起寫的，今天自己接著寫）' : '')) + '</div>' +
      '<div style="width:min(100%,720px);background:#FFF8E1;color:#2A1A00;border-radius:24px;padding:16px 20px;font-size:clamp(24px,3.6vh,34px);font-weight:900;line-height:1.5">🐾 ' + esc(o.ch.pet ? String(o.ch.pet) : '') + '　' + where(o) + '</div>' +
      '<button class="big b3" id="r2rgo">▶ 接著 做</button><button class="big b4" id="r2rnew" style="min-height:64px">🔄 重新 開始（剛剛 的 不要 了）</button>';
    document.body.appendChild(d);
    d.querySelector('#r2rgo').onclick = function () { d.parentNode.removeChild(d); go(); };
    d.querySelector('#r2rnew').onclick = function () { d.parentNode.removeChild(d); fresh(); }; }
  var _pk = window.pickGo;
  function good(o) { return o && o.v === 1 && o.ch && o.ch.pet && o.ids && o.ids.slice().sort().join('+') === ST.ids.slice().sort().join('+') && Date.now() - (+o.t || 0) < 21 * 864e5 && (!window.R2M || !R2M.fresh || R2M.fresh(ST.ids, +o.t)); }
  /* 2026-12-26 第一百五十次（402 班彩排）：上次兩個人一起寫到一半，今天第二位沒來（或在家）➜ 自己一台也可以接著寫。兩個人的那一份還留著，第二位下次也可以自己接著寫。 */
  function mine(o, id) { var i = o && o.ids ? o.ids.indexOf(id) : -1; if (i < 0 || +o.mode !== 2) return null; var c = JSON.parse(JSON.stringify(o)); c.mate = o.ids[1 - i]; c.mode = 1; c.ids = [id];
    c.rbp = [o.rbp ? o.rbp[i] || null : null]; if (!o.rbp && o.rb) { c.rbp = [arr(o.rb, 7).map(function (b, n) { return b && (+(o.ra || [])[n] || 0) === i ? b : null; })]; } c.rb = arr(c.rbp[0], 7); c.ra = [0, 0, 0, 0, 0, 0, 0]; c.ls = [o.ls ? o.ls[i] || null : null]; c.lr = [o.lr ? +o.lr[i] || 0 : 0]; c.lx = [o.lx ? o.lx[i] || null : null]; if (c.stg !== 'type') { var n = +c.li || 1; if (c.rbp[0] && c.rbp[0][n] && n < 6) { c.stg = 'type'; c.li = n + 1; } } return c; }
  function findMine(id, cb) { var best = null, take = function (o) { var c = mine(o, id); if (c && good(c) && (!best || +c.t > +best.t)) best = c; };
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^r2s:/.test(k) && k.indexOf('+') > 0 && k.indexOf(id) > 0) take(JSON.parse(localStorage.getItem(k) || 'null')); } } catch (e) {}
    if (best || !(window.LDB && LDB.on() && window.fetch)) return cb(best);
    fetch(window.LIVE_DB + '/rooms/9' + id.slice(0, 3) + '/r2s.json?shallow=true', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { var K = Object.keys(v || {}).filter(function (x) { return x !== id && x.split('_').indexOf(id) >= 0; }), n = K.length; if (!n) return cb(null);
      K.forEach(function (x) { LDB.get('rooms/9' + id.slice(0, 3) + '/r2s/' + x).then(function (o) { take(o); if (!--n) cb(best); }, function () { if (!--n) cb(best); }); }); }, function () { cb(null); }); }
  /* 這 台 平板 有 存 ＝ 馬上 問；沒有 ＝ 先 照常 到 選 單字，背後 查 Firebase（別 台 平板 存 的），查到 而且 還 在 選 單字 ＝ 再 問（不用 等）*/
  window.pickGo = function () { var me = this, a = arguments, inner = function () { return _pk.apply(me, a); };
    if (ST.__rs || !real()) return inner(); ST.__rs = 1; var o = null; try { o = JSON.parse(localStorage.getItem(lk()) || 'null'); } catch (e) {}
    if (o) { if (!good(o)) { clear(); return inner(); } ask(o, function () { restore(o); }, function () { clear(); inner(); }); return; }
    /* 2026-12-26 第一百五十次（402 班彩排抓到的）：換了一台平板 ➜ 雲端的回答比「規則動畫」早到，那時候還沒到選單字的畫面 ➜ 以前就不問了，學生從頭寫。
     * 現在：大廳已經知道「上次寫到一半」＝ 先拿那一份、先問（不演規則、不先選單字）；大廳不知道的（直接打開這一頁）＝ 等到選單字的畫面再問。 */
    var p = fbp(), ids = ST.ids.slice(), adv = /[?&]adv=1/.test(location.search);
    var find = function (cb) { var alone = function () { if (ST.mode !== 1 || ids.length !== 1 || adv) return cb(null); findMine(ids[0], cb); }; if (p) LDB.get(p).then(function (v) { if (good(v)) cb(v); else alone(); }, alone); else alone(); };
    var again = function (v) { restore(v); if (v.mate) snap(v.stg); }, anew = function (v) { if (!v.mate) clear(); };
    if (window.R2M && R2M.half && R2M.half(ST.ids)) { var over = 0, w8 = function (x) { if (typeof r2Wait === 'function') r2Wait(x); }, end = function (v) { if (over) return; over = 1; w8(0); if (v) ask(v, function () { again(v); }, function () { anew(v); inner(); }); else inner(); };
      w8(1); setTimeout(function () { end(null); }, 6000); find(end); return; }
    var r = inner(); find(function (v) { if (!v) return; var n = 0, tm = setInterval(function () { if (ids.join() !== ST.ids.join() || ++n > 600) return clearInterval(tm); if (!document.querySelector('#pick.on')) return; clearInterval(tm); if (!document.getElementById('r2res')) ask(v, function () { again(v); }, function () { anew(v); }); }, 300); });
    return r; };

  /* 🏁 丙：送出 作品 ➜〔🖼 放上 作品牆〕＝ 還 沒 做 後測 的 人 先 做 後測＋問卷 */
  function postDone(id, cb) { try { if (localStorage.getItem('r2t2:post:' + id)) { cb(1); return; } } catch (e) {}
    if (!(window.LDB && LDB.on())) { cb(0); return; } var fin = 0, t = setTimeout(function () { if (!fin) { fin = 1; cb(0); } }, 2500);
    LDB.get('rooms/9' + id.slice(0, 3) + '/r2t2/' + id + '/post').then(function (v) { if (fin) return; fin = 1; clearTimeout(t);
      if (v) try { localStorage.setItem('r2t2:post:' + id, JSON.stringify(v)); } catch (e) {} cb(v ? 1 : 0); }, function () { if (fin) return; fin = 1; clearTimeout(t); cb(0); }); }
  window.r2Wall = function () { if (window.R2TOFF) { scr('wall'); return; }   /* 第九十八次：後測 先 隱藏（_toff.js）*/ var ids = (ST.ids || []).filter(okId), need = [], k = 0;
    if (!ids.length) { scr('wall'); return; } if (typeof r2Wait === 'function') r2Wait(1);
    var wait = [];   /* 第八十五次（老師）：還 要 25 題 闖關 至少 玩 一次 才 做 後測 */
    ids.forEach(function (id) { postDone(id, function (d) { var fin = function () { if (++k < ids.length) return; if (typeof r2Wait === 'function') r2Wait(0);
      if (!need.length) { scr('wall'); return; }   /* 第一百五十次：動態牆是另一頁（wall.html），左上角寫著〔🗺 下一個任務〕➜ 不再另外跳提示 */
      need.sort(function (x, y) { return ids.indexOf(x) - ids.indexOf(y); }); location.href = 'test.html?f=post&back=3&ids=' + need.join(','); };
      if (d) return fin(); if (!window.R2X) { need.push(id); return fin(); }
      R2X.has(id, function (x) { if (x) need.push(id); else wait.push(id); fin(); }); }); }); };
})();
