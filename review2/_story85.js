/* review2/_story85.js — 第八十五次（2026-12-08，老師）：放在 _story80.js 後面、_resume.js 前面（同名 函式 ＝ 換掉）。只寫 ES5。
 * ① 兩人 一台：**每 個 人 都 錄 6 句**（第 n 句：一個 人 錄完 ➜ 另 一個 人 錄 同 一句；奇數 句 🅰 先、偶數 句 🅱 先）。打字 照舊 各 3 句。
 * ② 門檻：**每 個 人 錄音 平均 ≧ 80** 才 解鎖 📸 寵物 真實 照片＋🪄 3D 特效；不到 ➜〔🎤 再 錄 最低 那 一句〕或〔📮 先 送出 作品（沒有 照片 和 特效）〕（老師 選 A）。
 * ③ 老師 專區 的 資料：每 個 人 每 一句 最 高 分 的 錄音（8 kHz、去掉 前後 沒 聲音、最長 7 秒）存 Firebase rooms/9班級/r2a/號碼/句；
 *    打字＋錄音 每 一句 的 分數 和 原因 存 rooms/9班級/r2d/號碼/時間（home:1 ＝ 課後 時間 完成）。
 * ④ 寵物 圖 ＝ 真的 照片（review2/ph/，Wikimedia Commons 可以 合法 使用 的 照片，照片 上 一定 有 出處）。 */
(function () {
  function rnd7() { return [null, null, null, null, null, null, null]; }
  function who2() { return ST.mode === 2 ? [0, 1] : [0]; }
  RC.bp = [rnd7(), rnd7()]; RC.aud = [[], []]; RC.steps = []; RC.si = 0; RC.who = 0;
  function steps() { var s = []; for (var n = 1; n <= 6; n++) { var o = ST.mode === 2 ? (n % 2 ? [0, 1] : [1, 0]) : [0]; o.forEach(function (p) { s.push({ n: n, p: p }); }); } return s; }
  function useStep(i) { RC.si = Math.max(0, Math.min(RC.steps.length - 1, i)); var x = RC.steps[RC.si]; RC.li = x.n; RC.who = x.p; RC.best = RC.bp[RC.who]; }
  function firstTodo() { for (var i = 0; i < RC.steps.length; i++) if (!RC.bp[RC.steps[i].p][RC.steps[i].n]) return i; return RC.steps.length - 1; }
  window.R85 = { steps: steps, useStep: useStep, firstTodo: firstTodo };
  function loadRefs() { var L = lines(); RC.refs = {}; for (var n = 1; n <= 6; n++) (function (n) { var k = refKey(L[n], n); if (STAUD[k]) REC.ref('st/' + STAUD[k][0], function (f) { RC.refs[n] = f; }); })(n); }
  window.recGo = function () { RC.bp = [rnd7(), rnd7()]; RC.aud = [[], []]; RC.steps = steps(); useStep(0); scr('rec'); $('#rwho').textContent = whoTxt(); loadRefs();
    if (!REC.supported()) { recNo('這 台 平板 不能 錄音'); return; } recLine(); };
  window.R85.resume = function (bp, si) { RC.steps = steps(); RC.bp = [bp && bp[0] ? bp[0] : rnd7(), bp && bp[1] ? bp[1] : rnd7()]; useStep(si == null ? firstTodo() : si); loadRefs(); };
  /* 進度：每 個 人 一排 6 格（分數）*/
  window.recProg = function () { return '<div class="r85p">' + who2().map(function (p) { var h = '<div class="r85r">' + badge(p).replace('class="ab', 'class="ab r85b'); for (var n = 1; n <= 6; n++) { var b = RC.bp[p][n], cur = p === RC.who && n === RC.li;
      h += '<span class="r85c' + (b ? (b.tot >= 80 ? ' ok' : ' lo') : '') + (cur ? ' cur' : '') + '">' + (b ? b.tot : cur ? '🎤' : n) + '</span>'; }
    var av = avg(RC.bp[p]); return h + '<span class="r85a' + (av != null && av >= 80 ? ' ok' : '') + '">平均 ' + (av == null ? '—' : av) + '</span></div>'; }).join('') + '</div>'; };
  function avg(a) { var s = 0, k = 0; for (var n = 1; n <= 6; n++) if (a[n]) { s += a[n].tot; k++; } return k ? Math.round(s / k) : null; }
  window.recLine = function () { var L = lines(), x = L[RC.li], w = RC.who; $('#rprog').innerHTML = recProg(); RC.heard = 0; HIDE.rev = 1;
    $('#rbox').innerHTML = '<div class="turn" id="rturn">👉 第 ' + RC.li + ' 句：輪到 ' + badge(w).replace(/<[^>]+>/g, '') + ' 錄音' + (ST.mode === 2 ? '<small>（等一下 換 ' + badge(1 - w).replace(/<[^>]+>/g, '') + ' 錄 同 一句；兩個 人 都 要 錄 6 句）</small>' : '') + '</div>' +
      '<div class="rsen">' + esc(x.en.replace(/'/g, '’')) + '</div><div class="tzh">' + esc(x.zh) + '</div>' +
      '<div class="rsteps"><span class="rs on" id="rs1">① 🔊 先 聽</span><span class="rs" id="rsS">② 🗣 跟著 唸</span><span class="rs" id="rs2">③ 🎤 錄音</span><span class="rs" id="rs3">④ 🤖 分數</span></div>' +
      '<div class="row2"><button class="big b4" id="rlis" onclick="recListen()">🔊 先 聽 正確 發音</button><button class="big" id="rgo" disabled onclick="recStart()">🎤 開始 錄音</button></div><div class="rres" id="rres"></div>';
    setTimeout(recListen, 300); };
  /* 錄音 檔：記住 最後 一次 錄 的 聲音 */
  var _stop = REC.stop; REC.stop = function (cb) { return _stop(function (rec) { RC.last = rec; cb(rec); }); };
  /* 8 kHz、8 bit、去掉 前後 沒 聲音、音量 拉齊、最長 7 秒 ➜ data:audio/wav（約 每 秒 8 KB）*/
  function enc(rec, mx) { mx = mx || 56000; if (!rec || !rec.pcm || !rec.pcm.length) return ''; var x = rec.pcm, sr = rec.sr || 48000, r = sr / 8000, n = Math.floor(x.length / r), y = new Float32Array(n), i, pk = 0;
    for (i = 0; i < n; i++) { var s = 0, a = Math.floor(i * r), b = Math.max(a + 1, Math.floor((i + 1) * r)); for (var j = a; j < b && j < x.length; j++) s += x[j]; y[i] = s / (b - a); if (Math.abs(y[i]) > pk) pk = Math.abs(y[i]); }
    if (pk < 1e-4) return ''; var th = pk * 0.06, st = 0, en = n - 1; while (st < n && Math.abs(y[st]) < th) st++; while (en > st && Math.abs(y[en]) < th) en--;
    st = Math.max(0, st - 1600); en = Math.min(n - 1, en + 2400); if (en - st > mx) en = st + mx; var m = en - st + 1, g = 0.9 / pk, buf = new Uint8Array(44 + m), v = new DataView(buf.buffer);
    var w = function (o, t) { for (var k = 0; k < t.length; k++) buf[o + k] = t.charCodeAt(k); };
    w(0, 'RIFF'); v.setUint32(4, 36 + m, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, m, true);
    for (i = 0; i < m; i++) buf[44 + i] = Math.max(0, Math.min(255, Math.round(128 + 127 * Math.max(-1, Math.min(1, y[st + i] * g)))));
    var bin = ''; for (i = 0; i < buf.length; i += 8192) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 8192)); return 'data:audio/wav;base64,' + btoa(bin); }
  window.R85.enc = enc;
  function okId(id) { return /^4\d{2}(0[1-9]|[12]\d|30)$/.test(String(id || '')); }
  function spDet(s) { var it = []; try { it = anaItems(s).map(function (q) { return [q.nm, q.st, q.st >= 3 ? q.good : q.fix]; }); } catch (e) {}
    return { it: it, tot: s.tot, pr: s.pron, in: s.inton, wm: s.wm, end: s.endOk ? 1 : 0, rate: s.rate ? +s.rate.toFixed(2) : null, weak: (s.words || []).filter(function (w) { return w.weak; }).map(function (w) { return w.w; }), miss: s.miss || [] }; }
  var _show = window.recShow;
  window.recShow = function (s) { var p = RC.who, n = RC.li; _show(s);
    if (s && !s.silent && RC.bp[p][n] === s) { var id = ST.ids[p], a = enc(RC.last); s.det = spDet(s);
      if (okId(id) && window.LDB && LDB.on() && a) try { LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2a/' + id + '/' + n, { a: a, s: s.tot, en: lines()[n].en, t: Date.now() }, 40);   /* 第一百五十次：網路斷一下 ＝ 自己再送（以前只送一次，斷掉那一句的聲音就不見）*/ } catch (e) {} }
    $('#rprog').innerHTML = recProg();
    var b = document.querySelector('#rres .big.b3'); if (b) b.textContent = RC.si < RC.steps.length - 1 ? '➡ 下 一個（第 ' + RC.steps[RC.si + 1].n + ' 句・' + badge(RC.steps[RC.si + 1].p).replace(/<[^>]+>/g, '') + '）' : '📸 看 我 的 寵物 照片 ➜'; };
  window.recNext = function () { if (RC.fix) { RC.fix = 0; artGo(); return; } if (RC.si < RC.steps.length - 1) { useStep(RC.si + 1); recLine(); } else { try { REC.close(); } catch (e) {} artGo(); } };
  window.fxFix = function (n, p) { RC.fix = 1; for (var i = 0; i < RC.steps.length; i++) if (RC.steps[i].n === n && RC.steps[i].p === (p || 0)) useStep(i); scr('rec'); recLine(); };
  /* 每 個 人 的 成績：打字 照舊（自己 打 的 句子）、發音 ＝ 自己 錄 的 6 句 */
  var _pc = window.persCalc;
  window.persCalc = function () { var P = _pc(); return P.map(function (p, i) { var a = RC.bp[i] || [], s = [], n; for (n = 1; n <= 6; n++) if (a[n]) s.push(a[n].tot); p.sp = avg(a); p.nsp = s.length; return p; }); };
  /* 門檻 */
  var _art = window.artGo;
  window.artGo = function () { try { REC.close(); } catch (e) {} var P = persCalc(), low = [];
    P.forEach(function (p, i) { if (p.sp == null || p.sp < 80 || p.nsp < 6) low.push(i); });
    if (!low.length) { ST.noimg = 0; return _art(); }
    ST.noimg = 1; scr('fx'); $('#fxwho').textContent = whoTxt(); $('#fxpick').innerHTML = ''; $('#fxst').innerHTML = ''; $('#fxok').hidden = true;
    $('#fxmsg').innerHTML = '<div class="r85g"><div class="r85gt">🔒 還 差 一點點！每 個 人 錄音 平均 <b>80 分</b> ➜ 解鎖 📸 寵物 照片＋🪄 3D 特效</div>' + low.map(function (i) { var a = RC.bp[i], w = 0, ws = 101, todo = 0;
        for (var n = 1; n <= 6; n++) { if (!a[n]) { if (!todo) todo = n; continue; } if (a[n].tot < ws) { ws = a[n].tot; w = n; } }
        var go = todo || w;
        return '<div class="r85gl">' + badge(i) + '<span class="r85m"><i style="width:' + Math.min(100, P[i].sp || 0) + '%"></i><b style="left:80%"></b></span><span>' + (todo ? '還有 第 ' + todo + ' 句 沒 錄' : '平均 <b>' + P[i].sp + '</b>，差 <b>' + (80 - P[i].sp) + '</b> 分') + '</span>' +
          (RC.nomic ? '' : '<button class="big b3" onclick="fxFix(' + go + ',' + i + ')">🎤 再 錄 第 ' + go + ' 句' + (todo ? '' : '（' + ws + ' 分）') + '</button>') + '</div>'; }).join('') +
      (RC.nomic ? '<div class="r85gt">🎤 這 台 平板 不能 錄音：換 一台 平板 再 錄，就 能 解鎖</div>' : '') +
      '<button class="big b4 r85send" onclick="R85.noImg()">📮 先 送出 作品（沒有 照片 和 特效；下次 再 挑戰）</button></div>'; };
  window.R85.noImg = function () { ST.noimg = 1; ST.fx = null; $('#mmgo').disabled = true; mmGo(); };
  /* 打字 提醒 的 種類，每 一句 記 下來（老師 看 質性 分析）*/
  var _tg = window.typeGo; window.typeGo = function () { TY.hn = []; return _tg.apply(this, arguments); };
  var _hint = window.hint; window.hint = function (k) { TY.hn = TY.hn || []; var o = TY.hn[ST.li] = TY.hn[ST.li] || {}; if (!(TY.hk === k && TY.hj === arguments[2])) o[k] = (o[k] || 0) + 1; return _hint.apply(this, arguments); };
  /* 送 作品 的 時候：每 個 人 一筆 詳細 資料（老師 專區）*/
  var _send = window.sendAll;
  window.sendAll = function (r) { _send(r); try { R85.detail(r); } catch (e) {} };
  window.R85.detail = function (r) { if (!(window.LDB && LDB.on())) return; var P = persCalc(), now = Date.now(), home = r2Home() ? 1 : 0;
    ST.ids.forEach(function (id, i) { if (!okId(id)) return; var ty = [], sp = [];
      for (var n = 0; n <= 6; n++) { if (TY.sc[n] && !(ST.mode === 2 && n === 0) && owner(TY.a, n) === i) { var q = TY.sc[n]; ty.push({ n: n, en: lines()[n].en, tot: q.tot, acc: q.acc, spd: q.spd, cpm: q.cpm, miss: ST.mt[n] || 0, h: (TY.hn && TY.hn[n]) || {} }); }
        var b = RC.bp[i] && RC.bp[i][n]; if (n && b) sp.push(Object.assign({ n: n, en: lines()[n].en }, b.det || spDet(b))); }
      var d = { t: now, home: home, mode: ST.mode, mate: ST.mode === 2 ? ST.ids[1 - i] : '', ch: ST.ch, st: r && r.tot, ok: ST.noimg ? 0 : 1, fx: ST.fx == null ? null : ST.fx, sec: ST.sec || 0,
        ty: { tot: P[i].ty, ln: ty }, sp: { tot: P[i].sp, ln: sp }, ls: window.LS150 ? LS150.of(i) : null, my: lines().map(function (x) { return x.en; }) };   /* my ＝ 7 句（換平板的時候，🏅 背、🎮 複習拿來用）*/
      LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2d/' + id + '/' + now.toString(36), JSON.parse(JSON.stringify(d)));
      try { localStorage.setItem('r2st:' + id, String(now)); } catch (e) {} }); };
  /* 🧩 句子 的 秘密：記 下 自己 的 短文（⑬ 我 的 短文 三色 秀、⑩ 記憶 翻牌 用）*/
  var _send2 = window.sendAll; window.sendAll = function (r) { _send2(r); try { var my = JSON.stringify(lines().map(function (x) { return x.en; })); ST.ids.forEach(function (id) { localStorage.setItem('r2my:' + id, my); }); localStorage.setItem('r2my:last', my); } catch (e) {} };
  /* 📸 寵物 照片（取代 畫 的 圖）：照片 由 作品 的 seed 決定（每 個 作品 不 一樣），顏色 ＝ 光暈＋外框 */
  var art0 = window.artSVG;   /* 還 沒有 真實 照片 的 寵物 ＝ 用 原本 網站 畫 的 圖 */
  window.artSVG = function (c, o) { o = o || {}; var L = (D.PH || {})[c.pet] || [], f = L.length ? L[(o.seed || 1) % L.length] : null;
    var col = D.COL[String(c.col).split(' ')[0]] || '#FFD54A', col2 = D.COL[String(c.col).split(' ').pop()] || col, lk = D.LK[c.lk] || '⭐', cn = D.CN[c.cn] || '✨';
    if (!f) return art0 ? art0(c, o) : '<div class="r85ph"><span class="r85e">' + pi(c.pet) + '</span></div>';
    return '<div class="r85ph" style="--c1:' + col + ';--c2:' + col2 + '"><img src="ph/' + f[0] + '" alt="' + esc(c.pet) + '" loading="lazy"><span class="r85n">' + esc(c.pnm || '') + '</span>' +
      '<span class="r85k r85l" title="likes">' + lk + '</span><span class="r85k r85c2" title="can">' + cn + '</span><a class="r85cr" href="' + esc(f[3]) + '" target="_blank" rel="noopener">📷 ' + esc(f[1]) + '・' + esc(f[2]) + '</a></div>'; };
  window.R85.locked = '<div class="r85ph r85lock"><span>🔒</span><small>錄音 平均 80 分 ➜ 解鎖 照片</small></div>';
})();
/* ── 第八十五次 老師 追加：打字 分數 ＝ 正確 80%＋速度 20%；每 一句 限時 1 分鐘（倒數；到 0 還 可以 打，但 花 愈 久 速度 分數 愈 低）──
 * 時間 從「輪到 你、可以 打」那 一刻 開始 算（TY.ready），到 打 對 為止。速度 ＝ 每 分鐘 打 幾 個 字母：8 個 以下 0 分、32 個 以上 100 分（中間 照 比例）。
 * 正確 ＝ 100 − 打錯 次數 ✕ 15。 */
(function () {
  var LIM = 60000;
  window.lineScore = function (li) { var acc = Math.max(0, 100 - 15 * (ST.mt[li] || 0)), ms = Math.max(1000, TY.lt[li] || 1000), cpm = (TY.ln[li] || 0) / (ms / 60000),
      spd = Math.round(Math.max(0, Math.min(1, (cpm - 8) / 24)) * 100);
    return { acc: acc, spd: spd, cpm: Math.round(cpm), sec: Math.round(ms / 1000), tot: Math.round(0.8 * acc + 0.2 * spd) }; };
  function bar() { var e = document.getElementById('r85t'); if (!e) { e = document.createElement('div'); e.id = 'r85t'; e.className = 'r85t'; var i = $('#inp'); i.parentNode.insertBefore(e, i); } return e; }
  function tick() { var e = bar(), I = $('#inp'); if (!document.querySelector('#type.on')) return;
    if (I.classList.contains('good')) { return; }
    if (I.disabled || !TY.ready || TY.ready < TY.l0) { e.className = 'r85t'; e.innerHTML = '<span class="r85tb"><i style="width:100%"></i></span><b>⏱ 60 秒</b>'; return; }
    var left = Math.ceil((LIM - (Date.now() - TY.ready)) / 1000);
    if (left > 0) { e.className = 'r85t' + (left <= 10 ? ' hot' : ''); e.innerHTML = '<span class="r85tb"><i style="width:' + (left / 60 * 100) + '%"></i></span><b>⏱ ' + left + ' 秒</b>'; }
    else { e.className = 'r85t over'; e.innerHTML = '<b>⏱ 時間 到！還 可以 繼續 打 ✍️</b><small>花 愈 久，這 一句 的 ⚡ 速度 分數 愈 低</small>'; } }
  var _lg = window.lineGo; window.lineGo = function () { TY.l0 = Date.now(); clearInterval(TY.tmr); var r = _lg.apply(this, arguments); TY.tmr = setInterval(tick, 250); tick(); return r; };
  /* 打 對 的 那 一刻：時間 改 從 TY.ready 算，重新 算 分數 */
  var _ot = window.onType; window.onType = function () { var li = ST.li, had = TY.sc[li]; var r = _ot.apply(this, arguments);
    if (!had && TY.sc[li]) { TY.lt[li] = Date.now() - (TY.ready || Date.now()); TY.sc[li] = lineScore(li); var q = TY.sc[li];
      $('#ttip').innerHTML = '🎉 打 對 了！這 一句 <b>' + q.tot + '</b> 分<small class="r85tf">（🎯 正確 ' + q.acc + ' ✕ 80% ＋ ⚡ 速度 ' + q.spd + ' ✕ 20%・花 ' + q.sec + ' 秒）</small>'; tick(); }
    return r; };
  /* 📜 規則 秒懂 動畫：打字 分數、1 分鐘 倒數（老師：一定 先 讓 學生 知道）*/
  var demo = '<span class="r85d"><span class="r85dt"><i></i></span><span class="r85dl">⏱ 60 ➜ 0 秒</span><span class="r85ds"><i></i></span><span class="r85dl">⚡ 速度 分數</span></span>';
  /* 第八十五次 老師：「規則 精簡，秒懂 精簡 動畫」➜ 一人 6 條、兩人 7 條，一條 一 行＋一個 小 動畫 */
  var bar = function (c1, t1, c2, t2) { return '<span class="r85d2"><span class="r85q ' + c1 + '">' + t1 + '</span><span class="r85q ' + c2 + '">' + t2 + '</span></span>'; };
  RULES.R.story = [
    ['⌨️', '打字 ＝ <b>🎯 正確 80%</b> ＋ <b>⚡ 速度 20%</b>', bar('a', '🎯 80%', 'b', '⚡ 20%') + '全部 打 對 才 能 下 一句'],
    ['⏱', '每 一句 <b>1 分鐘</b>', demo + '到 0 還 可以 打，但 <b>愈 久 分數 愈 低</b>'],
    ['🎤', '錄音 ＝ <b>🗣 發音 90%</b> ＋ <b>🎵 語調 10%</b>', bar('c', '🗣 90%', 'd', '🎵 10%') + '先 聽 ➜ 跟著 唸 ➜ 才 錄；6 句 都 要 錄'],
    ['🔓', '錄音 平均 <b>80 分 以上</b> ➜ 📸 照片＋🪄 3D 特效', '<span class="r85d"><span class="r85m"><i></i><b style="left:80%"></b></span> 🔓</span>不到 80 也 可以 送出 作品'],
    ['🪄', '分數 愈 高 ➜ <b>特效 愈 炫</b>', '<span class="r85st"><i>⭐</i><i>⭐</i><i>⭐</i><i>⭐</i><i>⭐</i></span>18 種、每 人 最多 5 個'],
    ['🏠', '回家 做 ➜ <b>⭐ 經驗值 🪙 金幣 ✖5</b>', '到 12/13（日）晚上 11:59']];
  if (Date.now() > Date.UTC(2026, 11, 13, 15, 59, 59)) RULES.R.story.pop();   /* 第一百四十九次：✖5 到 12/13 已經 結束 ➜ 不 再 寫 */
  RULES.R.story2 = [['👥', '打字：<b>🎲 當下 才 抽</b>，各 打 3 句｜錄音：<b>兩 人 都 錄 6 句、都 要 80</b>', '<span class="r85pp"><i>🅰</i><i>🅱</i></span>兩個 人 都 要 專心']];
  var st = document.createElement('style'); st.textContent =
    '.r85t{display:flex;align-items:center;gap:10px;justify-content:center;flex-wrap:wrap;font-size:24px;font-weight:900;color:#9BF5B8;margin:4px 0}.r85t small{display:block;width:100%;text-align:center;font-size:18px;color:#FFE38A}' +
    '.r85tb{width:min(52vw,420px);height:18px;border-radius:9px;background:#33407A;overflow:hidden}.r85tb i{display:block;height:100%;background:linear-gradient(90deg,#2BCB6C,#9BF5B8);transition:width .25s linear}' +
    '.r85t.hot{color:#FFD54A}.r85t.hot .r85tb i{background:linear-gradient(90deg,#FF8A1A,#FFD54A)}.r85t.over{color:#FF8DC0;flex-direction:column;gap:2px}.r85tf{display:block;font-size:.8em;color:#BFD3FF}' +
    '.r85d,.r85d2{display:inline-flex;align-items:center;gap:8px;margin:4px 8px 4px 0;vertical-align:middle;flex-wrap:wrap}.r85dt,.r85ds{width:120px;height:14px;border-radius:7px;background:#D9CFA8;overflow:hidden;display:inline-block}' +
    '.r85dt i{display:block;height:100%;width:100%;background:#2BCB6C;animation:r85dt 4s linear infinite}.r85ds i{display:block;height:100%;width:100%;background:#FF8A1A;animation:r85ds 4s linear infinite}' +
    '@keyframes r85dt{0%{width:100%}75%,100%{width:0}}@keyframes r85ds{0%,30%{width:100%}100%{width:25%}}.r85dl{font-size:15px;color:#6A5A2A}' +
    '.r85m i{animation:r85mi 3s ease-out infinite}@keyframes r85mi{0%{width:20%}70%,100%{width:86%}}.r85st i{display:inline-block;font-style:normal;font-size:20px;opacity:.2;animation:r85sti 3s infinite}.r85st i:nth-child(2){animation-delay:.3s}.r85st i:nth-child(3){animation-delay:.6s}.r85st i:nth-child(4){animation-delay:.9s}.r85st i:nth-child(5){animation-delay:1.2s}@keyframes r85sti{30%,80%{opacity:1;transform:scale(1.25)}}.r85st,.r85pp{margin-right:8px}.r85pp i{display:inline-block;font-style:normal;font-size:22px;animation:r85pi 1.6s infinite}.r85pp i+i{animation-delay:.8s}@keyframes r85pi{50%{transform:translateY(-6px) scale(1.2)}}' +
    '.r85q{display:inline-block;padding:2px 10px;border-radius:10px;color:#fff;font-weight:900;animation:r85qi 1.2s ease-out both}.r85q.a{background:#1E88E5;min-width:150px}.r85q.b{background:#FB8C00;min-width:40px;animation-delay:.4s}.r85q.c{background:#8E24AA;min-width:150px}.r85q.d{background:#00897B;min-width:40px;animation-delay:.4s}@keyframes r85qi{from{transform:scaleX(0);transform-origin:left}}' +
    '#rulesov .r85m{width:120px;height:16px}#rulesov .r85m b:after{top:-18px;font-size:13px;color:#12783C}#rulesov .r85m b{background:#12783C}';
  document.head.appendChild(st);
})();
/* 3D 特效 的 主角 ＝ 自己 作品 的 寵物 照片；seed 讓 每 個 作品 的 配色、鏡頭 都 不 一樣 */
(function () {
  window.R85.phUrl = function (c, seed) { var L = (D.PH || {})[c.pet] || []; return L.length ? 'ph/' + L[(seed || 1) % L.length][0] : ''; };
  window.fxSel = function (i) { FXS.k = i; [].forEach.call(document.querySelectorAll('.r2fb'), function (b, j) { b.classList.toggle('on', j === i); }); if (FXS.stop) FXS.stop();
    FXS.stop = FX3.play($('#fxst'), { pet: pi(ST.ch.pet), img: R85.phUrl(ST.ch, ST.seed), name: ST.ch.pnm, k: i, seed: ST.seed }); };
})();
