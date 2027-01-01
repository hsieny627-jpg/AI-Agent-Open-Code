/* vs/_sayvs.js — 口說題怎麼接在左右對戰裡（vs/_say_build.js 會讀這個檔；中間用「三個等號的註解」切成兩段）
 *   第 1 段放進 vs/_vs.js 的裡面（用得到 S、BK()、round()…）；第 2 段放在最前面：「電腦示範」（?demo=1）用錄音代替麥克風，老師不用說話就可以看完整個流程，量測也用它 */
/*＝＝＝*/
  /* 🎤 一回合口說：兩個人輪流，一個人說完、看到分析，才換另一個人（規則在 score/_say.js） */
  function sayQ(i) { var b = BK()[i], s = b.spk; return { ty: s.ty, en: b.say, az: s.az, zh: s.zh, gl: s.gl, au: s.au, fo: s.fo, pic: s.pic, qau: s.qau, qen: s.qen, ask: s.ask, it: s.it, md: s.md, hi: s.hi }; }
  function sayRound() { var c = S.cur, my = S; clearInterval(S.tk); c.T = 1e9; c.rev = 1; lsnOff(); document.body.classList.remove('lsn'); document.body.classList.add('sayq'); S.sn = (S.sn || 0) + 1; S.skq = [null, null]; scores();
    if (S.s5) [0, 1].forEach(function (k) { if (S.side[k] && !c.q[k]) { var h = $('#h' + k), w = c.q[1 - k]; h.className = 'syh ' + (k ? 'r' : 'l'); h.innerHTML = ''; SAY.cov(h, '<i>🤫</i><b>請安靜</b><span>' + esc(vno(1 - k)) + '再說一次' + (w && w.rd5 >= 0 ? '（剛剛平板聽不清楚）' : '') + '</span>'); } });
    var side = function (k) { var x = c.q[k]; return x ? { h: $('#h' + k), who: vno(k), q: sayQ(x.i) } : null; };
    var gem = function (k, ok) { var sd = S.side[k]; var hd = $('#h' + k + ' .syhd'), n5 = (S.r - 1) % 5 + 1, L = sd.a3.slice(-n5), g = $('#h' + k + ' .sygm'); if (hd && g) { g.innerHTML = [0, 1, 2, 3, 4].map(function (j) { return '<i class="' + (L[j] && L[j][1] ? 'g' : '') + (j === n5 - 1 && ok ? ' new' : '') + '">💎</i>'; }).join(''); SAY.fit($('#h' + k)); } };
    S.off = SAY.round({ sides: [side(0), side(1)], first: S.sn % 2 ? 0 : 1, dead: function () { return S !== my || !!S.over || S.cur !== c; },
      each: function (k, r) { var sd = S.side[k], x = c.q[k], ok = r.kind === 'ok'; if (S.s5) s5Each(k, r); else { if (r.kind !== 'na') { sd.n++; sd.ok += r.p / r.mx; sd.pt += r.p * 1000 / r.mx; sd.Q.push([ok ? 1 : 0, ok ? 0 : 1, r.p, 0, r.b / 10, oi(x.i)]); } S.skq[k] = ok ? [1, 0, 0, 0, r.b >= 10 ? .95 : r.b >= 9 ? .75 : .55] : null;
        if (!ok || r.hint) { sd.pend.push({ f: x.f, i: oi(x.i), r: S.r }); sd.W.push({ f: x.f, i: oi(x.i) }); } (sd.a3 = sd.a3 || []).push([x.i, ok ? 1 : 0]); } scores();
        /* 💎 說對一題 ＝ 一顆能量石（按了提示也有）；5 題以後 PK，能量石越多，一開始的武器越強（_vs.js a3war 的 p5）*/
        gem(k, ok); },
      gem: function (k) { gem(k, false); }, redo: function (k, r) { if (S.s5) s5Redo(k, r); },
      done: function () { strike(function () { document.body.classList.remove('sayq'); if (S.s5) { s5Next(); return; } if (a3due()) { a3war(round); return; } round(); }); } }); }
  function sayTry() { var g = VSTRY.g, two = VSTRY.two || !VSTRY.one, demo = /[?&]demo=1/.test(location.search), BK2 = '<a class="vbig" href="../listen/' + (/[?&]tp=sayc/.test(location.search) ? '2027-01-01_SAYC' : '2026-12-29_SAY') + '/index.html">⬅ 回試玩頁</a>'; VSTRY.two = two; CRP = { room: '0' + g + '99', t: 0, tg: 0, vn: 25, vm: 'e', pm: 'a3' }; T = 15000;
    if (!VSA3.only(VSTRY.m + (VSTRY.one && /^me_/.test(VSTRY.m) ? '_1' : ''))) { cover('⚠️ 沒有這一種遊戲', '', BK2); return; } var HK0 = /[?&]tp=sayc/.test(location.search), TK0 = HK0 ? 'sayc' : /[?&]tp=sayb/.test(location.search) ? 'sayb' : 'say', BA0 = TK0 === 'sayb' || /[?&]lv=b/.test(location.search);
    if (NW()) VSTP.start({ pm: VSTRY.m, tr: 1, say: HK0 ? '〔高階〕' : BA0 ? '〔基礎〕' : '〔進階〕', war: 1 }); else VSTRY.bar(); VSA3.load(); cover('⏳ 準備題目…');
    var HM = /[?&]h=1/.test(location.search);   /* lv=b ＝ 基礎（三年級也有）；h=1 ＝ 從口說首頁來的（動畫看過了 ➜ 不再放一次封面和說明）*/ loadTopic(TK0, function () { if (!TOPIC || TOPIC.k !== TK0) { cover('📶 題目沒有下載好', '請按下面的按鈕，再試一次', BK2); return; }
      if (BA0) { TOPIC.md = 'b'; BK().forEach(function (b) { if (b.spk && b.spk.it) b.spk.md = 'b'; }); }
      if (HK0) { SAYH.art(TOPIC.art); var h1 = (/[?&]hk=(h[1-5])/.exec(location.search) || [])[1]; if (h1) { TOPIC.seq = [h1, h1, h1, h1, h1]; if (demo) window.__QTSKIP = 1; } }   /* 〔高階〕預覽（listen/2027-01-01_SAYC/）；hk=h3 ＝ 5 題都是同一種任務；看電腦玩一種任務 ＝ 給老師快快看，不放規則動畫（〔5 種各 1 題〕、自己說 ＝ 照舊會放）*/
      cover('<span class="vih">🎤 說對英文，就出招！</span>', demo ? '👀 電腦示範：<b>電腦的聲音</b>' : '不用登入，不記成績', '<button id="vtg" class="vbig">▶ 開始</button>');
      $('#vtg').onclick = function () { unlockAU(); SAY.unlock(); if (REC.wake) REC.wake(); var mk = function (id) { return { id: id, n: 0, ok: 0, pt: 0, lr: 0, Q: [], pend: [], seen: [], W: [], b: null, rn: 1, redo: [] }; };
        if (!two) document.body.classList.add('one1'); S = { vm: 'e', side: [mk('t1'), two ? mk('t2') : null], r: 0, F: famBag(), bag: [], t0: Date.now(), over: 0, max: 0 }; BM.v = 0; BM.show = 0; document.body.classList.add('playing'); $('#vmode').textContent = demo ? '👀 電腦示範（電腦的聲音）' : '🎤 口說（試玩，不記成績）'; $('#vcv').hidden = true; scores();
        var U = {}; BK().forEach(function (b) { if (b.spk) U[b.spk.au] = 1; }); SAY.warm(Object.keys(U)); var wake = function () { unlockAU(); SAY.unlock(); if (REC.wake) REC.wake(); };
        (HM ? function (f) { f(); } : SAY.guide)(function () { wake(); QUIET.play({ kind: 'say', rule: TOPIC.md, who: two ? [vno(0), vno(1)] : [''], tap: wake, done: function () { wake(); REC.open(function (e) { if (e) { cover('🎤 這台平板現在不能錄音', '沒有麥克風，或是剛剛沒有點〔允許〕', BK2); return; } round(); }); } }); }, TOPIC.md); }; if (HM) $('#vtg').click(); }); }

  /* ═══ 🎤 口說 5 題（say5）＝ 正式的現場任務，列入成績（老師 2026-12-30 訊息 162～165；題目 vs/_say5.js、分數 score/_say.js pts、分析 score/_sayan.js）═══
     一題滿分 ＝ r.mx（基礎 20、進階 30；老師 2027-01-01 訊息 188），5 題 100／150 分；兩個人每一題同一種題型、字不一樣、答案也不一樣。平板聽不清楚 3 次 ＝ 先不算，5 題以後換一個字補說一次。
     5 題說完 ➜ PK 一場（輸贏不算成績）➜ 成績頁。網頁重新整理 ➜ 同一個號碼再登入，從剛剛那一題接著說。 */
  function s5On() { return !!(TOPIC && /^say[5bc]$/.test(TOPIC.k)); }
  function s5Lv() { var m = TOPIC && TOPIC.md; return m === 'b' ? '〔基礎〕' : m === 'h' ? '〔高階〕' : '〔進階〕'; }
  function s5B() { return !!(TOPIC && TOPIC.md === 'b'); }   /* 〔基礎〕：直接告訴學生說哪一句 */
  function s5q(i) { return BK()[i] && BK()[i].spk ? sayQ(i) : null; }
  function s5Tot(sd) { return SAYAN.sum(sd.an).tot; }
  /* 送給成績系統的一題：正確率 ＝ 說對幾題，總分 ＝ 5 題加起來換算成 100 分（不用改伺服器：score/_calc.js s100、cpart 剛好算出每一題是滿分的幾成）。
     q[0] 1 ＝ 自己說對；0 ＝ 按了提示說對；q[1] 1 ＝ 說的不是這一句、-1 ＝ 沒有說。「~c幾分.滿分的六成」*/
  function s5Item(r, id) { var p = r.p, M = r.mx || 20, c = M * .6, sec = r.kind === 'zero' ? 10 : Math.min(60, r.wt || 0); return r.kind === 'ok' && p >= c ? [1, 0, sec, 0, (p - c) / (M - c), id] : p > 0 ? [0, r.kind === 'ok' ? 0 : 1, sec, 0, 0, id, '~c' + p + '.' + c] : [0, -1, sec, 0, 0, id]; }
  function s5Each(k, r) { var sd = S.side[k], x = S.cur.q[k], id = oi(x.i), ok = r.kind === 'ok', na = r.kind === 'na', q = s5q(x.i), rd = x.rd5, j; if (r.al != null && q.hi) q = SAYH.alt(q, r.al);
    for (j = 0; j < sd.a3.length; j++) if (rd != null && sd.a3[j][0] === rd) break; sd.a3[j] = [x.i, ok ? 1 : 0];
    S.skq = S.skq || [null, null]; S.skq[k] = ok ? [1, 0, r.wt || 0, 0, r.b >= 10 ? .95 : r.b >= 9 ? .75 : .55] : null;
    if (na && rd == null) { sd.na.push({ f: x.f, i: x.i }); s5Keep(); return; }
    if (!na) { sd.n++; sd.ok += r.p / r.mx; sd.pt += r.p * 1000 / r.mx; if (ok) sd.hit++; sd.Q.push(s5Item(r, id)); if (!ok) sd.W.push({ f: x.f, i: id }); }
    sd.an.push(SAYAN.pack(r, x.i, x.f, q)); sd.rs[sd.an.length - 1] = r; s5Pub(); s5Cloud(sd); s5Keep(); }
  /* 說錯的那一題重新說過了（老師訊息 184）：記在同一筆；說對 ＝ 加 5 分（老師 2027-01-01 訊息 188），成績、排行榜、雲端一起改 */
  function s5Redo(k, r) { var sd = S && S.side[k], j = -1, x, n = 0, d; if (!sd) return; for (x in sd.rs) if (sd.rs[x] === r) j = +x; if (j < 0 || !sd.an[j]) return; sd.an[j].rd = r.rd; d = r.p - (+sd.an[j].p || 0);
    if (d > 0) { for (x = 0; x < j; x++) if (sd.an[x].k !== 'na') n++; sd.an[j].p = r.p; if (sd.Q[n]) sd.Q[n] = s5Item(r, sd.Q[n][5]); sd.ok += d / r.mx; sd.pt += d * 1000 / r.mx; scores(); s5Pub(); } s5Cloud(sd); s5Keep(); }
  function s5Next() { if (!S || S.over) return; if (S.r < 5) { round(); return; } var L = [0, 1].map(function (k) { var sd = S.side[k]; return sd && sd.na.length ? sd.na.shift() : null; });
    if (L[0] || L[1]) { s5Again(L); return; } if (a3due()) { a3war(s5End); return; } s5End(); }
  /* 補說：同一種題型，換一個字（剛剛已經聽過正確的說法 ➜ 不可以出同一句）*/
  function s5Again(L) { var it = [null, null]; [0, 1].forEach(function (k) { if (!L[k]) return; it[k] = pickFor(k, L[k].f, [L[k].i], k && L[0] && L[0].f === L[1].f ? it[0] : null); S.side[k].seen.push(oi(it[k])); });
    S.cur = { f: '', t0: Date.now(), T: 1e9, q: [0, 1].map(function (k) { return L[k] ? { i: it[k], f: L[k].f, ord: [0], pick: null, ms: null, t0: Date.now(), wt: 0, rd5: L[k].i } : null; }) }; sayRound(); }
  function s5Pub() { if (TRY()) return; var D = DB(); if (!D || !CRP) return; S.side.forEach(function (sd) { if (!sd) return; var A = SAYAN.sum(sd.an), o = { n: sd.an.length, ok: sd.hit, s: A.pc, gp: A.tot, lr: 0, g: 'vs' };   /* s ＝ 換算成 100 分（名次、進步、班級平均），gp ＝ 真的分數（大螢幕寫這個）*/  if (sd.b) { o.b0 = sd.b[1]; o.b1 = sd.b[1]; }
    if (typeof XLV !== 'undefined' && D === LDB) XLV.prog(CRP.room, CRP.t, sd.id, dvOf(o)); else D.set('rooms/' + CRP.room + '/crp/' + sd.id, Object.assign(o, { t: CRP.t })); }); }
  /* 每說完一題就把分析存到雲端（只給老師看板；沒有聲音、沒有聽到的整句話、沒有姓名）。成績還是走原本的成績系統 */
  function s5Cloud(sd, fin) { if (TRY() || !sd.an.length) return; var D = DB(); if (!D) return; try { D.set('rooms/9' + String(sd.id).slice(0, 3) + '/' + TOPIC.k + '/' + sd.id + '/' + S.t0, { t: S.t0, c: CRP.t || 0, sc: s5Tot(sd), mx: SAYAN.sum(sd.an).mx, n: sd.n, g: TG(), fin: fin || sd.an.length >= 5 ? 1 : 0, q: sd.an }); } catch (e) { } }
  function s5Keep() { if (TRY() || !live() || !S || S.over || S.sent) return; var o = { t: CRP.t, m: CRP.room, r: S.r, t0: S.t0, sn: S.sn || 0, at: Date.now(), sd: {} }; S.side.forEach(function (sd) { if (sd) o.sd[sd.id] = { n: sd.n, ok: sd.ok, pt: sd.pt, hit: sd.hit, Q: sd.Q, W: sd.W, an: sd.an, na: sd.na, a3: sd.a3, seen: sd.seen, a3w: sd.a3w || 0 }; }); LS.s('s5run', o); }
  function s5Back() { var o = live() && !TRY() ? LS.g('s5run', null) : null, got = 0; if (!o || o.t !== CRP.t || o.m !== CRP.room || Date.now() - o.at > 40 * 6e4) return 0; S.side.forEach(function (sd) { var x = sd && o.sd[sd.id], j; if (!x) return; got++; for (j in x) sd[j] = x[j]; }); if (!got) return 0; S.r = o.r; S.t0 = o.t0; S.sn = o.sn;
    /* 這一題只有一個人說完就重新整理 ➜ 還沒說的那個人，最後補說 */
    S.side.forEach(function (sd) { if (!sd) return; for (var j = 0; j < S.r; j++) { var f = TOPIC.seq[j]; if (!sd.an.some(function (a) { return a.f === f; }) && !sd.na.some(function (a) { return a.f === f; })) sd.na.push({ f: f, i: -1 }); } }); return got; }
  /* 說完 5 題、時間到、老師按結束 ➜ 麥克風馬上關掉（保護學生；iPad 關了麥克風，正確說法的聲音也比較大聲）。下一場 s5Begin 會再打開 */
  function s5Mic() { try { REC.close(); } catch (e) { } }
  function s5Send() { if (!S || S.sent || TRY()) return false; S.sent = 1; s5Mic(); LS.s('s5run', null); var any = false;
    S.side.forEach(function (sd) { if (!sd) return; s5Cloud(sd, 1); s5Mem(sd); if (!sd.Q.length) return; any = true; var T = Math.round(SAYAN.sum(sd.an).pc), rec = { id: sd.id, set: setKey(), name: '⚔️ 左右 對戰｜' + TOPIC.nm, m: 'q', qs: sd.Q, raw: T, fix: 0, mp: 0, mw: 0, sec: Math.round((Date.now() - S.t0) / 1000), src: 'school', dev: typeof SCDEV !== 'undefined' ? SCDEV : '', lc: 1, u: sd.id + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: Date.now() };
      if (sd.an.length < 5) rec.part = 5; rset(sd);
      try { if (typeof scQAdd === 'function' && typeof SCON !== 'undefined' && SCON) scQAdd(rec); } catch (e) { } if (window.__VSREC) window.__VSREC.push(rec); });
    if (any) window.__XSENT = 1; return any; }
  function s5End() { if (!S || S.over) return; s5Send(); S.over = 1; s5View(''); }
  /* 時間到、老師按結束：說到一半的那一題不算，說完的都送出去 */
  function s5Off() { clearTimeout(S5T); var b = $('#s5pk'); if (b) b.parentNode.removeChild(b); try { SAY.stop(); if (S && S.off) S.off(); if (typeof QUIET !== 'undefined' && QUIET.stop) QUIET.stop(); } catch (e) { } a3stop(); document.body.classList.remove('sayq'); }
  function s5Stop(msg) { if (!S || S.over) return false; s5Off(); var did = s5Send(); S.over = 1; $('#vcv').hidden = true; s5View(msg); return did; }
  var S5T = 0;
  /* 最下面有〔再 PK 一場〕或老師的訊息 ➜ 成績頁往上讓，不蓋住字 */
  function s5Room(on) { document.body.classList.toggle('s5p', !!on); [0, 1].forEach(function (k) { var h = $('#h' + k); if (h && /syxe/.test(h.className)) SAYAN.fit(h); }); }
  /* 有人正在看某一題的分析 ➜〔再 PK 一場〕先收起來（才不會蓋住〔⬅ 回我的成績〕，也不會打斷同學）*/
  function s5One() { document.body.classList.toggle('s5one', !!document.querySelector('#h0 .synx,#h1 .synx')); }
  function s5View(msg) { document.body.classList.toggle('s5p', !!msg); clearInterval(S.tk); clearTimeout(S5T); stopSay(); lsnOff(); document.body.classList.remove('lsn'); document.body.classList.add('sayq'); var o = $('#vmsg'); if (o) { o.innerHTML = msg || ''; o.hidden = !msg; }
    [0, 1].forEach(function (k) { var sd = S.side[k], h = $('#h' + k), cls = 'syh ' + (k ? 'r' : 'l'); if (!h) return; if (!sd) { h.innerHTML = ''; h.className = 'vh off'; return; } sd.rs = sd.rs || {};
      var up = sd.b && !TRY() ? SAYAN.up(sd.an, sd.b[1]) : 0, back = function (e) { SAYAN.end(h, cls, { who: vno(k), L: sd.an, Q: s5q, open: one, up: up, at: e ? 'r' : '' }); s5One(); }, one = function (j) { var a = sd.an[j], q = s5q(a.i); if (a.al != null && q.hi) q = SAYH.alt(q, a.al); SAY.show(h, cls, vno(k) + '　第 ' + (j + 1) + ' 題', q, sd.rs[j] || SAYAN.un(a)); var g = h.querySelector('.sytb'), b = document.createElement('button'); if (!g) { g = document.createElement('div'); g.className = 'sytb'; (h.querySelector('.syfo') || h).appendChild(g); } h.classList.add('rv', 'sytd'); b.type = 'button'; b.className = 'synx'; b.innerHTML = '⬅ 回我的成績'; b.onclick = back; g.appendChild(b);
        var B = h.querySelector('.sypb'), w = h.querySelector('.syws'); if (B && w) { B.className = 'sypb'; B.innerHTML = '<button type="button">🔁<span> 再聽</span></button>'; B.querySelector('button').onclick = function () { var bk = h._dk.hear(); SAY.pl({ bar: B, list: [{ el: w, q: q, au: q.au }], dead: function () { return !document.body.contains(w); }, cb: bk }); }; } SAY.fit(h); h._dk.auto(['s', 'g1', 't']); s5One(); }; back(); });
    /* 還有時間 ➜ 想再 PK 一場可以按（先讓學生看 12 秒自己的分析；PK 輸贏一樣不算成績）*/
    var old = $('#s5pk'); if (old) old.parentNode.removeChild(old); if (!msg && live() && A3ON() && !STK()) S5T = setTimeout(function () { if (!S || !S.over || a3left() < A3MIN || $('#s5pk')) return; var b = document.createElement('button'); b.id = 's5pk'; b.type = 'button'; b.innerHTML = '⚔️ 再 PK 一場'; document.body.appendChild(b); s5Room(1);
      b.onclick = function () { b.parentNode.removeChild(b); if (!S || a3left() < A3MIN) return; stopSay(); S.over = 0; a3war(function () { if (!S) return; S.over = 1; s5View(''); }); }; }, window.__SAYFAST ? 300 : 12000); }
  /* 🔁 每一回合換單字（老師 2026-12-31 訊息 175 第 4 點：「每5題 為一回合 口說題型。每一回合題目的 問答句型 和 所有句型 必須更換單字」）：
     這位學生以前每一回合說過哪幾題（這一台平板記的＋雲端的 ➜ 換一台平板也知道）。同一種句型，用過的單字先不出；全部用過了 ➜ 最久以前用的先出。同一回合裡面的 5 題，也盡量用不同的單字 */
  function s5w(i) { var q = BK()[i]; return q ? q.wk || '' : ''; }
  function s5New(k, f, L) { var sd = S.side[k], O = (sd.old || []).filter(function (i) { return BK()[i] && BK()[i].f === f; }).map(s5w), U = sd.seen.map(s5w), n, X = [], not = function (M) { return L.filter(function (i) { return M.indexOf(s5w(i)) < 0; }); };
    for (n = 0; n <= O.length && !X.length; n++) X = not(O.slice(n)); if (X.length) L = X; X = not(U); return X.length ? X : L; }
  function s5Old() { var my = S, D = TRY() ? null : DB(), M = LS.g('s5old', {}) || {}; S.side.forEach(function (sd) { if (!sd) return; sd.old = SAYAN.arr(M[TG() + TOPIC.k + sd.id]).slice(); if (!D || !D.get) return;
      try { D.get('rooms/9' + String(sd.id).slice(0, 3) + '/' + TOPIC.k + '/' + sd.id).then(function (v) { if (S !== my || !v || typeof v !== 'object') return; var L = []; Object.keys(v).map(function (t) { return v[t]; }).filter(function (x) { return x && x.q && x.g === TG() && x.t !== S.t0; }).sort(function (a, b) { return a.t - b.t; })
        .forEach(function (x) { SAYAN.arr(x.q).forEach(function (o) { if (o) L.push(+o.i); }); }); sd.old = L.concat(sd.old.filter(function (i) { return L.indexOf(i) < 0; })); }, function () { }); } catch (e) { } }); }
  function s5Mem(sd) { var M = LS.g('s5old', {}) || {}, k = TG() + TOPIC.k + sd.id; M[k] = SAYAN.arr(M[k]).concat(sd.an.map(function (a) { return a.i; })).slice(-60); LS.s('s5old', M); }
  /* 登入以後 ➜ 怎麼算分 ➜ 三步動畫 ➜ 安靜、規則動畫（兩個人都按〔我會用心做到〕）➜ 打開麥克風 ➜ 第 1 題 */
  function s5Begin(vm, A, B) { var mk = function (id) { if (!id) return null; var v = rget(id); return { id: id, n: 0, ok: 0, pt: 0, hit: 0, lr: 0, Q: [], pend: [], seen: [], W: [], b: null, rn: v.n + 1, redo: [], an: [], na: [], a3: [], rs: {} }; };
    S = { vm: vm, s5: 1, side: [mk(A), mk(B)], r: 0, F: famBag(), bag: [], t0: Date.now(), over: 0, max: 0 }; var my = S, two = !!B; S.side.forEach(function (sd) { if (sd) base(sd.id, function (b) { sd.b = b; }); }); var back = s5Back(); s5Old(); BM.v = 0; BM.show = 0; beamOn();
    S.side.forEach(function (sd) { if (!sd || typeof scFetch !== 'function' || typeof SCON === 'undefined' || !SCON) return; try { scFetch('a=rpg&id=' + sd.id, null, 5000).then(function (j) { var e = j && j.ok && j.v && j.v.st && j.v.st.eq; if (e && (e.h || e.p)) sd.eq = { h: e.h || '', p: e.p || '' }; }, function () { }); } catch (x) { } });
    document.body.classList.toggle('one1', !two); document.body.classList.add('playing'); document.body.classList.add('s5'); $('#vmode').textContent = '🎤 口說' + s5Lv() + '5 題' + (A3ON() && !STK() ? '・⚔️ 3D 對戰' : ''); if (NW()) VSTP.start({ pm: pmNow(), say: s5Lv(), war: A3ON() && !STK() }); scores();
    var U = {}; BK().forEach(function (b) { if (b.spk) U[b.spk.au] = 1; }); SAY.warm(Object.keys(U)); var wake = function () { unlockAU(); SAY.unlock(); if (REC.wake) REC.wake(); }, on = function () { return S === my && !S.over; };
    var mic = function () { REC.open(function (e) { if (!on()) return; if (e) { cover('🎤 這台平板現在不能錄音', 'iPad 跳出視窗的時候，要點〔允許〕<br>按〔再試一次〕；還是不行，請舉手找老師', '<button id="vmic" class="vbig">🔁 再試一次</button>'); $('#vmic').onclick = function () { wake(); if (e === 'deny' || window.__S5RL) { S = null; location.reload(); return; } $('#vcv').hidden = true; mic(); }; return; } $('#vcv').hidden = true; if (!back) { S.t0 = Date.now(); s5Pub(); } s5Next(); }); };
    if (TOPIC.art) SAYH.art(TOPIC.art); var go = function () { SAY.guide(function () { if (!on()) return; wake(); QUIET.play({ kind: 'say', rule: TOPIC.md, who: two ? [vno(0), vno(1)] : [''], turn: 1, tap: wake, done: function () { if (!on()) return; wake(); mic(); } }); }, TOPIC.md, TG()); };
    /* 老師 2026-12-30 訊息 172、173：看不懂一整頁的字 ➜ 「怎麼算分」那一頁拿掉，規則都在動畫裡用圖演。只有重新整理、接著說的時候才有這一頁 */
    if (!back) { $('#vcv').hidden = true; go(); return; }
    cover('<span class="vih">🎤 說 5 句，滿分 ' + (s5B() ? 100 : TOPIC.md === 'h' ? 200 : 150) + ' 分</span>', S.side.filter(Boolean).map(function (sd) { return esc(seat(sd.id)) + (sd.an.length ? '：說完的 <b>' + sd.an.length + '</b> 題，都還在' : '：現在加入'); }).join('<br>'), '<button id="vok" class="vbig">▶ 接著說</button>');
    $('#vok').onclick = function () { $('#vcv').hidden = true; wake(); mic(); }; }
/*＝＝＝*/
/* 🤖 電腦示範（?demo=1）：麥克風換成「電腦放的錄音」。每一次輪到人說的時候，照順序演：說得好 ➜ 說得慢 ➜ 按提示 ➜ 說錯句子再說一次 ➜ 都沒有說 */
var SAYDEMO = (function () { if (!/[?&]demo=1/.test(location.search) || /[?&]live=/.test(location.search) && !window.__VSLIVE) return null;   /* 🔒 現場任務（列入成績）不可以用電腦示範 */
  var AC = null, OUT = null, N = 0, BUF = {}, LOG = [], PLAN = (/[?&]plan=([a-z]+)/.exec(location.search) || [])[1] || 'gshwgzgngs', T = [];
  function ctx() { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createMediaStreamDestination(); /* 教室的小聲音 */ var n = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = n.getChannelData(0), i, s; for (i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * .004; s = AC.createBufferSource(); s.buffer = n; s.loop = true; s.connect(OUT); s.start(); } if (AC.state !== 'running') AC.resume(); return AC; }
  function get(u, cb) { if (BUF[u]) { cb(BUF[u]); return; } fetch(u).then(function (r) { return r.arrayBuffer(); }).then(function (a) { ctx().decodeAudioData(a, function (b) { BUF[u] = b; cb(b); }); }); }
  function put(u, rate, gain, wait, loud, soft) { T.push(setTimeout(function () { get(u, function (b) { var s = AC.createBufferSource(), g = AC.createGain(), v = AC.createGain(); s.buffer = b; s.playbackRate.value = rate; if (!b._r) { var d = b.getChannelData(0), i, m = 0, q = 0, n = 0; for (i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i])); for (i = 0; i < d.length; i++) if (Math.abs(d[i]) > m * .05) { q += d[i] * d[i]; n++; } b._r = Math.sqrt(q / Math.max(1, n)); var E = [], j; for (i = 0; i + 4096 <= d.length; i += 1024) { for (q = 0, j = i; j < i + 4096; j++) q += d[j] * d[j]; E.push(Math.sqrt(q / 4096)); } b._p = b._r; for (i = 0; i + 8 < E.length; i++) b._p = Math.max(b._p, Math.min(E[i], E[i + 4], E[i + 8])); } g.gain.value = gain / (soft ? b._p : b._r); v.gain.value = loud === false ? 0 : .8; s.connect(g); g.connect(OUT); g.connect(v); v.connect(AC.destination); s.start(); }); }, wait)); }
  try { var md = navigator.mediaDevices || (navigator.mediaDevices = {}); md.getUserMedia = function () { ctx(); return Promise.resolve(OUT.stream.clone ? OUT.stream.clone() : OUT.stream); }; } catch (e) { }
  window.SpeechRecognition = window.webkitSpeechRecognition = undefined; window.__MICOK = 1;
  return { log: LOG, wake: ctx, hello: function () { if (window.__NOHELLO) return; put('../g3mid/audio/w/739d89a07634.mp3', 1, .05, window.__SAYFAST ? 200 : 900); }, speak: function (q, h, st) { T.forEach(clearTimeout); T = []; if (!st.again && !st.hint && !st.re && !st.redo) { st.act = PLAN.charAt(N++ % PLAN.length); LOG.push(st.act); } var a = st.act, w = window.__SAYFAST ? 200 : 1300; if (st.redo) a = a === 'x' || a === 'k' ? a : 'g';   /* 重新說：說對了（x ＝ 還是說錯、k ＝ 一直沒有說）*/
      if (a === 'z' || a === 'k') return; if (a === 'h' && !st.hint) { T.push(setTimeout(function () { var b = h.querySelector('.syhb'); if (b) { if (q.md === 'b') { st.re = 1; st.act = 'g'; } b.click(); } }, w + 600)); return; } if (a === 'n') { put(q.au, .92, .0026, w); return; }   /* n ＝ 很遠的聲音（旁邊的同學）*/
      if (a === 't' && !st.again && q.hi && q.hi.trap) { put(q.hi.trap[0].au, 1.08, .05, w); return; } if (a === 'o' && q.hi && q.hi.alt) { put(q.hi.alt[0].au, 1.08, .05, w); return; }   /* t ＝ 第一次照著唸（陷阱），再說一次才說對；o ＝ 說另一句也算對的 */
      if (a === 'x' || a === 'w' && !st.again) { put(q.fo[st.again || 0], 1.08, .05, w); return; } if (a === 'q') { put(q.au, 1.1, .0114, w, true, 1); return; }   /* x ＝ 每一次都說錯、q ＝ 太小聲 */ put(q.au, a === 's' ? .78 : 1.1, .05, w); } }; })();
