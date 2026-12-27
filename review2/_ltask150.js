/* review2/_ltask150.js — 💛 最後一句的任務（老師 2026-12-27 訊息 92）。放在 _last150.js 後面。只寫 ES5。
 * 老師原話：「點一句想對寵物說的話 ➜ 邀請學生必須看完這一句的故事並且事先以秒懂動畫提醒學生：看完這個故事之後有：自我測驗。➜ 看完故事的測驗 ➜ 錄音。不用打字，系統必須給予用心程度的評分」
 *   「最後一句以後，請加任務〔1. 學生必須從這個任務當中，學習與運用 100% 正確、道地、最基本、最活用的英文單字和英文句子。2. 必須在 5 分鐘之內完成。〕：甲 為什麼選這一句 + 乙 心情救生卡 = 丙 兩個都要……並且給予學生〔用心程度〕的評分」
 * 一個人的順序：點一句 ➜ 📢 提醒 ➜ 🎬 故事（不能跳過）➜ 📝 小測驗 3 題 ➜ 🎤 說給牠聽 ➜ 💬 為什麼選這一句（點感覺 ➜ 排句子 ➜ 說）➜ ❤ 心情逆轉勝（舊名：心情救生卡；先看 _why150.js 的「為什麼要做」動畫 ➜ 點心情 ➜ 點方法 ➜ 排句子 ➜ 說）➜ 💛 用心程度。兩人一台 ＝ 一個人整串做完，換另一個人。
 * 用心程度 100 分（AI 定的，提醒動畫先跟學生說清楚）：
 *   看完故事 20｜小測驗 30（一題 10：第一次就對 10、改對 6）｜排句子 20（一句 10：沒點錯 10、點錯 1～2 次 8、3 次以上 6）｜說出整句 30（一句 10：整句說完 10、只說一部分 5）
 *   自己打的句子沒有故事 ➜「自己想一句話」50（代替故事＋小測驗）。平板不能錄音 ➜ 其他 70 分換算成 100。
 * 進度 ST.lx[第幾個人] ＝ {k 第幾句或 't', v 看完故事, q [每一題點了幾次才對], f 感覺, fe 排錯幾次, m 心情, a 方法, ae 排錯幾次, r [三次錄音：1 整句｜2 一部分｜-1 沒有麥克風], t0 開始的時間, d 1 全部做完, sc 分數}（_resume.js 會存、會接著做）
 * 存：rooms/9班/r2lx/號碼（最新一張卡）、r2d 的 ls.x（每一篇）、錄音 r2a/號碼/8（為什麼）9（救生卡）、成績 g4gm_r2-eff。題目和句子：last/_task.js ➜ last/task.js。
 * 量測：window.__LASTFAST ＝ 不等時間。檢查：node review2/_verify_last.js PART=task。 */
(function () {
  var TK = window.R2TASK, LS = window.LS150; if (!TK || !LS || !window.R2LAST) return;
  var K = LS.k, U = TK.U || {}, ms = K.ms, qa = K.qa, PT = { v: 20, q: 10, o: 10, r: 10 };
  function P() { return K.P(); }
  function pet() { return ST.ch.pet; }
  function pf() { return pet().replace(/ /g, '_'); }
  function key(o) { return o ? (o.t ? 't' : o.k) : null; }
  function lx(p) { if (!ST.lx) ST.lx = [null, null]; var o = ST.ls && ST.ls[p], x = ST.lx[p]; if (!o) return x || { q: [], r: [] };
    if (!x || (!x.d && x.k !== key(o))) x = ST.lx[p] = { k: key(o), t0: Date.now() }; if (!x.q) x.q = []; if (!x.r) x.r = []; return x; }
  function lid(p) { return String((ST.ids && ST.ids[p]) || ''); }

  /* ── 現在停在哪一步 ── */
  function stage(p) { var o = ST.ls && ST.ls[p], x; if (!o) return 'pick'; x = lx(p); if (x.d) return 'done';
    if (o.k) { if (!x.v) return 'story'; if (x.q.length < 3) return 'quiz'; }
    if (!x.r[0]) return 'r0'; if (x.f == null) return 'why'; if (x.fe == null) return 'o1'; if (!x.r[1]) return 'r1'; if (x.m == null) return 'mood'; if (x.a == null) return 'act'; if (x.ae == null) return 'o2'; if (!x.r[2]) return 'r2'; return 'score'; }
  var NM = { quiz: '小測驗', r0: '說給牠聽', why: '為什麼選這一句？', o1: '排成一句', r1: '說出來', mood: '心情逆轉勝', act: '心情逆轉勝', o2: '排成一句', r2: '說出來', score: '看我的用心程度' };
  /* fresh ＝ 學生剛剛按了〔我要說這一句〕；從存檔回來、還沒看故事 ➜ 停在點句子那一頁 */
  function run(fresh) { var p = P(), s = stage(p); K.stopSay();
    if (s === 'pick' || (s === 'story' && !fresh)) { K.pick(p); return; }
    if (s === 'story') { remind(function () { story(p); }); return; }
    if (s === 'r0' && ST.ls[p].t && fresh) { remind(function () { K.rec(); }); return; }
    if (s === 'r0') K.rec(); else if (s === 'quiz') quiz(); else if (s === 'why') choose('f'); else if (s === 'mood') { if (window.PWR) PWR.first(lid(p), { ph: K.phUrl ? K.phUrl() : '', go: function () { choose('m'); } }); else choose('m'); } else if (s === 'act') choose('a'); else if (s === 'o1') order(1); else if (s === 'o2') order(2); else if (s === 'r1') K.rec(job(1)); else if (s === 'r2') K.rec(job(2)); else if (s === 'score') score(); else K.leave(); }

  /* ── 畫面 ── */
  K.mk('ltrm', '<h2 id="ltrT"></h2><div class="ltR" id="ltR"></div><div class="ltM"><span>💛 用心程度</span><div class="ltb"><i id="ltbi"></i></div><b id="ltbn">0</b></div><div id="ltA"></div><button class="big b3" id="ltGo" disabled></button>');
  K.mk('ltqz', '<h2 id="ltqT"></h2><div class="ltQ" id="ltQ"></div><div class="ltO" id="ltO"></div><div class="ltX" id="ltX" hidden></div>');
  K.mk('ltch', '<h2 id="ltcT"></h2><div class="lsF"><div class="lspet" id="ltcP"></div><div class="lsFr" id="ltcF"></div></div><div class="ltG" id="ltG"></div><div class="lsB"><button class="big b3" id="ltcOk" disabled></button></div>');
  K.mk('ltod', '<h2 id="ltoT"></h2><div class="lsz keepsp ltz" id="ltoZ"></div><div class="ltS" id="ltS"></div><div class="ltK" id="ltK"></div><div class="ltn" id="ltoN"></div>');
  K.mk('ltsc', '<h2 id="ltsT"></h2><div class="ltsw"><div class="ltsn"><span class="ltsh">💛</span><b id="ltsN">0</b><small>分</small></div><div class="ltsr" id="ltsR"></div></div><div class="ltsm" id="ltsM"></div><button class="big b3" id="ltsGo"></button>');
  var $i = function (id) { return document.getElementById(id); };

  /* ── 📢 提醒：4 張卡一張一張亮，分數加進「用心程度」── */
  function remind(go) { var id = lid(P()), own = !!(ST.ls[P()] && ST.ls[P()].t), k = 'r2lrm:' + id + (own ? ':t' : ''), saw = 0; try { saw = localStorage.getItem(k); } catch (e) {} if (saw) { go(); return; }
    var C = own ? [['e', '✏️', '自己想一句話', '做到了！', 50]] : [['a', '🎬', '看完故事', '不能跳過，<br>大約 1 分鐘', 20], ['b', '📝', '3 題小測驗', '考剛剛的<br>故事和英文', 30]];
    C.push(['c', '🧩', '排 2 個句子', '照順序<br>點英文字', 20], ['d', '🎤', '說 3 次英文', '把整句說完', 30]);
    $i('ltrT').innerHTML = K.title(own ? '接下來還有 2 件事' : '看完故事，馬上有小測驗！');
    $i('ltR').innerHTML = C.map(function (c, i) { return '<div class="ltrc" data-c="' + i + '"><div class="ltv ltv-' + c[0] + '">' + SC[c[0]] + '</div><b>' + c[2] + '</b><small>' + c[3] + '</small><u>＋' + c[4] + '</u></div>'; }).join('');
    var b = $i('ltGo'); b.disabled = true; b.innerHTML = own ? '👌 懂了，開始 ➜' : '👌 懂了，看故事 ➜'; b.onclick = function () { ACTL.off(); try { localStorage.setItem(k, '1'); } catch (e) {} go(); };
    function play() { var sum = 0, B = $i('ltbi'), N = $i('ltbn'); qa('.ltrc', $i('ltR')).forEach(function (e) { e.className = 'ltrc'; }); B.style.transform = 'scaleX(0)'; N.textContent = '0';
      C.forEach(function (c, i) { ACTL.T(function () { qa('.ltrc', $i('ltR')).forEach(function (e, j) { e.className = 'ltrc' + (j < i ? ' ok' : j === i ? ' on' : ''); }); }, ms(500 + i * 2700)); ACTL.T(function () { sum += c[4]; B.style.transform = 'scaleX(' + sum / 100 + ')'; N.textContent = sum; }, ms(1900 + i * 2700)); });
      ACTL.T(function () { qa('.ltrc', $i('ltR')).forEach(function (e) { e.className = 'ltrc ok'; }); b.disabled = false; }, ms(700 + C.length * 2700)); }
    scr('ltrm'); ACTL.on($i('ltA'), play); play(); }
  /* 卡片裡的小動畫（只用 CSS）*/
  var SC = { a: '<i class="sc">🎬</i><em class="bar"><s></s></em>', b: '<em class="o">A</em><em class="o y">B</em><em class="o">C</em><i class="fg">👆</i>', c: '<em class="w w2">am</em><em class="w w1">I</em><em class="w w3">happy.</em>', d: '<i class="mc">🎤</i><em class="v"><s></s><s></s><s></s><s></s><s></s></em>', e: '<i class="sc">✏️</i><em class="w3">I …</em>' };

  function story(p) { var k = ST.ls[p].k, x = lx(p), end = function () { x.v = 1; K.snap(); quiz(); };
    if (!window.LSTORY || !window.R2LAST.S || !R2LAST.S[k] || K.seen(k)) { end(); return; }
    LSTORY.open(k, { pet: pet(), pnm: K.petName(), must: 1, seen: function () { x.v = 1; K.snap(); }, sel: end }); }

  /* ── 📝 小測驗：① 故事 ② 什麼時候說 ③ 英文空格；答錯 ＝ 正確答案最大最亮，再答一次 ── */
  var QN = 0, QT = 0, QL = 0;
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function quiz() { QN = lx(P()).q.length; QT = 0; ask(); scr('ltqz'); }
  function item() { var q = TK.Q[ST.ls[P()].k]; return QN === 0 ? { t: q[0][0], o: q[0][1], s: q[0][2] } : QN === 1 ? { t: '什麼時候，可以說這一句？', o: q[1], sen: 1 } : { o: q[2][1], gap: q[2][0] }; }
  function gapU(x, g, fill) { var hit = 0; return x.w.map(function (u) { var L = u[0].split(' '); return '<span class="lsw"><b>' + L.map(function (t) { var c = t.replace(/[.,!?]/g, ''); if (!hit && c === g) { hit = 1; return '<u' + (fill ? ' class="ltgf"' : ' class="ltgp"') + '>' + (fill ? esc(c) : '&nbsp;') + '</u>' + esc(t.slice(c.length)); } return '<u>' + esc(t) + '</u>'; }).join(' ') + '</b><i class="keepsp">' + (esc(u[1]) || '&nbsp;') + '</i></span>'; }).join(''); }
  /* 長句子斷在自然的地方：'~' 或逗號後面 */
  function brk(t) { return esc(t).replace(/~/g, '<wbr>').replace(/，/g, '，<wbr>'); }
  function opt(t, en) { var a = String(t).split('|'); return en ? '<b class="en">' + esc(a[0]) + '</b>' : '<em>' + a[0] + '</em><span>' + brk(a[1]) + '</span>'; }
  function ask() { var it = item(), x = LS.all[ST.ls[P()].k]; QL = 0; $i('ltqT').innerHTML = K.title('📝 小測驗 <span class="ltno">' + (QN + 1) + '／3</span>'); $i('ltX').hidden = true; $i('ltO').hidden = false; $i('ltQ').hidden = false;
    $i('ltQ').innerHTML = it.gap ? '<div class="ltsen">' + gapU(x, it.gap) + '</div><div class="ltq2">空格要放哪一個字？</div>' : (it.sen ? '<div class="ltsen sm">' + K.units(x.w) + '</div>' : '') + '<div class="ltq1">' + brk(it.t) + '</div>';
    $i('ltO').className = 'ltO' + (it.gap ? ' en' : ''); $i('ltO').innerHTML = shuf(it.o).map(function (t) { return '<button data-v="' + esc(t) + '">' + opt(t, it.gap) + '</button>'; }).join(''); }
  $i('ltO').addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (!b || QL) return; var it = item(), v = b.getAttribute('data-v'), ok = v === it.o[0]; QT++; QL = 1;
    if (ok) { b.className = 'ok'; var x = lx(P()); x.q.push(QT); QT = 0; K.snap(); var nx = function () { setTimeout(function () { if (!$i('ltqz').classList.contains('on')) return; if (x.q.length >= 3) { run(); return; } QN = x.q.length; ask(); }, ms(700)); };
      if (it.gap) { $i('ltQ').innerHTML = '<div class="ltsen">' + gapU(LS.all[ST.ls[P()].k], it.gap, 1) + '</div>'; K.saySen(ST.ls[P()].k, qa('.lsw u', $i('ltQ')), nx); } else nx(); return; }
    b.className = 'no'; setTimeout(function () { wrong(it, v); }, ms(450)); });
  function wrong(it, v) { var k = ST.ls[P()].k, x = LS.all[k], X = $i('ltX'); $i('ltO').hidden = true; $i('ltQ').hidden = true; X.hidden = false;
    var why = it.gap ? '<div class="ltsen">' + gapU(x, it.gap, 1) + '</div>' : it.s != null ? '<div class="ltwy">📖 ' + R2LAST.S[k].st[it.s].zh.map(function (t) { return esc(t.replace(/@P/g, K.petName())); }).join('<br>') + '</div>' : '<div class="ltwy"><b>' + esc(x.w.map(function (u) { return u[0]; }).join(' ')) + '</b><br><span class="keepsp">' + esc(x.zh) + '</span></div>';
    X.innerHTML = '<div class="ltxy"><small>✔ 正確答案</small>' + opt(it.o[0], it.gap) + '</div>' + why + '<div class="ltxn"><small>✖ 你選的</small>' + opt(v, it.gap) + '</div><button class="big b3" id="ltAg" disabled>👌 看懂了，再答一次</button>';
    var b = $i('ltAg'), free = function () { b.disabled = false; }; b.onclick = function () { K.stopSay(); ask(); };
    if (it.gap) { K.saySen(k, qa('.lsw u', X), free); setTimeout(free, ms(5200)); } else setTimeout(free, ms(2200)); }

  /* ── 甲、乙：點一個 ── */
  function per(w) { return w.replace(/\.$/, ''); }
  function wF(i) { return [['I', '我'], ['feel', '覺得'], i == null ? null : [TK.FEEL[i][0], TK.FEEL[i][1]], ['when', '當'], ['I’m', '我'], ['with', '和'], ['my', '我的'], [pet() + '.', pz(pet())]]; }
  function wM1(i) { return [['When', '當'], ['my', '我的'], [pet(), pz(pet())], ['and', '和'], ['I', '我'], ['are', ''], i == null ? null : [TK.MOOD[i][0] + ',', TK.MOOD[i][1]]]; }
  function wM2(i) { return [['we', '我們'], ['can', '可以']].concat(i == null ? [null] : TK.ACT[i].w, [['together.', '一起']]); }
  function line(w) { return '<div class="lsln">' + w.map(function (u) { return u ? K.units([u]) : '<span class="lsw lsu ltgu"><b><em></em></b><i>&nbsp;</i></span>'; }).join('') + '</div>'; }
  function zhF(i) { return '和 我的 ' + pz(pet()) + ' 在 一起，' + TK.FEEL[i][3] + '。'; }
  function zhM(m, a) { return '我 和 我的 ' + pz(pet()) + ' ' + TK.MOOD[m][3] + ' 的 時候，我們 可以 一起 ' + TK.ACT[a].zh + '。'; }
  function enF(i) { return wF(i).map(function (u) { return u[0]; }).join(' '); }
  function enM(m, a) { return wM1(m).concat(wM2(a)).map(function (u) { return u[0]; }).join(' '); }
  var CK = 'f', CS = null;
  var WHY = [['Why', '為什麼'], ['did', ''], ['you', '你'], ['choose', '選'], ['this', '這個'], ['sentence?', '句子']];
  function choose(k) { CK = k; CS = null; var x = lx(P()), T = k === 'f' ? '<span class="ltwh">' + K.units(WHY) + '</span>' : k === 'm' ? '❤️ 心情逆轉勝 <span class="ltno">1／2</span>　點一個不舒服的心情' : '❤️ 心情逆轉勝 <span class="ltno">2／2</span>　點一個好方法';
    $i('ltcT').innerHTML = K.title(T); K.petPic($i('ltcP'), k === 'f' ? .4 : .28); fr(); var L = k === 'f' ? TK.FEEL : k === 'm' ? TK.MOOD : TK.ACT;
    $i('ltG').className = 'ltG g-' + k; $i('ltG').innerHTML = L.map(function (o, i) { var ph = k === 'a'; return '<button data-i="' + i + '"><em>' + (ph ? o.ic : o[2]) + '</em><span class="ltw">' + K.units(ph ? o.w : [[o[0], o[1]]]) + '</span></button>'; }).join('');
    ok0(); scr('ltch'); if (k === 'f') K.playF('last/au/why.mp3', U.why || 2, qa('.ltwh u'), null); void x; }
  function ok0() { var b = $i('ltcOk'); b.disabled = CS == null; b.innerHTML = CS == null ? (CK === 'f' ? '👆 點一個你的感覺' : CK === 'm' ? '👆 點一個心情' : '👆 點一個方法') : '✅ 就是這個 ➜'; }
  function fr() { var x = lx(P()); $i('ltcF').innerHTML = CK === 'f' ? line(wF(CS)) : line(wM1(CK === 'm' ? CS : x.m)) + line(wM2(CK === 'a' ? CS : null)); }
  $i('ltG').addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button[data-i]'); if (!b) return; CS = +b.getAttribute('data-i'); qa('button', $i('ltG')).forEach(function (q) { q.className = q === b ? 'on' : ''; }); fr(); ok0(); K.stopSay();
    if (CK === 'a') { var A = TK.ACT[CS]; K.playF('last/au/ac_' + A.k + '.mp3', (U.ac || {})[A.k] || 2, qa('.lsln:last-child .lsw u', $i('ltcF')), null); return; }
    var w = CK === 'f' ? TK.FEEL[CS][0] : TK.MOOD[CS][0], f = K.wordUrl(w); if (f) K.playF(f[0], f[1], qa('.lsw u', b), null); });
  $i('ltcOk').onclick = function () { if (CS == null) return; var x = lx(P()); K.stopSay(); x[CK === 'f' ? 'f' : CK] = CS; K.snap(); run(); };

  /* ── 🧩 排成一句：照順序點 ── */
  var ON = 1, OI = 0, OE = 0, OW = 0, OC = [];
  function chunks(n) { var x = lx(P()), A; if (n === 1) return ['I feel', TK.FEEL[x.f][0], 'when I’m', 'with', 'my ' + pet() + '.']; A = TK.ACT[x.a]; return ['When my ' + pet() + ' and I', 'are ' + TK.MOOD[x.m][0] + ',', 'we can', A.w.map(function (u) { return u[0]; }).join(' '), 'together.']; }
  function order(n) { ON = n; OI = OE = OW = 0; OC = chunks(n); var x = lx(P()), I = OC.map(function (_, i) { return i; }), S, g = 0; do { S = shuf(I); } while (++g < 30 && S.every(function (v, i) { return v === i; }));
    $i('ltoT').innerHTML = K.title('🧩 照順序點，排成一句'); $i('ltoZ').textContent = n === 1 ? zhF(x.f) : zhM(x.m, x.a); $i('ltoN').innerHTML = ''; $i('ltod').classList.toggle('two', n === 2);
    $i('ltS').innerHTML = OC.map(function (t, i) { return '<span class="lts' + (i ? '' : ' nx') + '" style="min-width:' + Math.max(3, t.length * .5).toFixed(1) + 'em">' + (i ? '' : '1') + '</span>'; }).join('');
    $i('ltK').innerHTML = S.map(function (i) { return '<button data-i="' + i + '">' + esc(OC[i]) + '</button>'; }).join(''); scr('ltod'); }
  $i('ltK').addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button[data-i]'); if (!b || b.disabled || OI >= OC.length) return; var i = +b.getAttribute('data-i'), S = qa('.lts', $i('ltS'));
    if (OC[i] !== OC[OI]) { OE++; OW++; b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); if (OW >= 2) { qa('button', $i('ltK')).forEach(function (q) { q.classList.toggle('hint', +q.getAttribute('data-i') === OI); }); } return; }
    OW = 0; b.disabled = true; b.className = 'use'; qa('button', $i('ltK')).forEach(function (q) { q.classList.remove('hint'); q.classList.remove('bad'); }); S[OI].className = 'lts in'; S[OI].textContent = OC[OI]; OI++; if (S[OI]) { S[OI].className = 'lts nx'; S[OI].textContent = OI + 1; return; }
    var x = lx(P()); x[ON === 1 ? 'fe' : 'ae'] = OE; K.snap(); $i('ltoN').innerHTML = OE ? '✅ 排好了！' : '🌟 一次就排對！'; setTimeout(function () { if ($i('ltod').classList.contains('on')) run(); }, ms(1000)); });

  /* ── 🎤 說出來 ── */
  function job(n) { var x = lx(P()), p = pf();
    if (n === 1) { var f = TK.FEEL[x.f][0], u = 'fe_' + f + '_' + p, d = dur('fe', f); return { n: 1, key: 8, t: '🎤 告訴 ' + esc(K.petName()) + '：你的感覺', W: function (el) { el.innerHTML = line(wF(x.f)); }, zh: zhF(x.f), en: enF(x.f), add: { ls: 2 }, refs: ['last/au/' + u + '.mp3'], b0: .4, b1: .28,
      say: function (box, cb) { K.stopSay(); K.playF('last/au/' + u + '.mp3', d, qa('.lsw u', box), cb); } }; }
    var m = TK.MOOD[x.m][0], a = TK.ACT[x.a], u1 = 'mo_' + m + '_' + p, d1 = dur('mo', m), d2 = (U.ac || {})[a.k] || 2;
    return { n: 2, key: 9, t: '🎤 說出你們的好方法', W: function (el) { el.innerHTML = line(wM1(x.m)) + line(wM2(x.a)); }, zh: zhM(x.m, x.a), en: enM(x.m, x.a), add: { ls: 3 }, refs: ['last/au/' + u1 + '.mp3', 'last/au/ac_' + a.k + '.mp3'], b0: .28, b1: .15,
      say: function (box, cb) { K.stopSay(); var L = box.querySelectorAll('.lsln'); K.playF('last/au/' + u1 + '.mp3', d1, qa('.lsw u', L[0]), function () { K.playF('last/au/ac_' + a.k + '.mp3', d2, qa('.lsw u', L[1]), cb); }); } }; }
  function dur(k, w) { var T = U[k] && U[k][w], i = (U.pets || []).indexOf(pet()); return (T && T[i]) || 2.4; }
  /* _last150.js 錄好了會叫這個：第幾次、1 整句｜2 一部分｜-1 沒有麥克風 */
  function rec(n, v) { lx(P()).r[n] = v; }

  /* ── 💛 用心程度 ── */
  function calc(x, own) { var q = x.q || [], R = x.r || [], one = function (e) { return e === 0 ? 10 : e <= 2 ? 8 : 6; }, a = own ? 50 : (x.v ? PT.v : 0), b = 0, c = one(x.fe) + one(x.ae), d = 0, nomic = R.length > 0 && R.every(function (v) { return v === -1; });
    if (!own) q.forEach(function (n) { b += n === 1 ? 10 : 6; }); R.forEach(function (v) { d += v === 1 ? 10 : v === 2 ? 5 : 0; });
    return { a: a, b: b, c: c, d: nomic ? null : d, sc: nomic ? Math.round((a + b + c) / 70 * 100) : a + b + c + d }; }
  function word(n) { return n >= 95 ? '每一步都用心，太棒了！' : n >= 80 ? '很用心！' : n >= 65 ? '做完了！下次先看清楚再點，分數會更高。' : '做完了！下次把故事看仔細、整句說完，分數會更高。'; }
  function score() { var p = P(), x = lx(p), own = !!ST.ls[p].t, c = calc(x, own); x.sc = c.sc; x.sec = Math.round((Date.now() - (x.t0 || Date.now())) / 1000); x.d = 1; K.snap(); send(p, x, c);
    var L = own ? [['✏️', '自己想一句話', c.a, 50]] : [['🎬', '看完故事', c.a, 20], ['📝', '小測驗', c.b, 30]]; L.push(['🧩', '排句子', c.c, 20]); L.push(['🎤', '說出整句', c.d, 30]);
    $i('ltsT').innerHTML = K.title('💛 我的用心程度'); $i('ltsR').innerHTML = L.map(function (r) { return '<div class="ltsl"><em>' + r[0] + '</em><span>' + r[1] + '</span><div class="ltb"><i data-w="' + (r[2] == null ? 0 : r[2] / r[3]) + '"></i></div><b>' + (r[2] == null ? '—' : r[2] + '<small>／' + r[3] + '</small>') + '</b></div>'; }).join('');
    $i('ltsM').innerHTML = '<b>' + word(c.sc) + '</b><br>❤️ 你的「心情逆轉勝」卡收好了。心情不好的時候，在任務地圖打開它，聽聽自己說的話。' + (c.d == null ? '<br><small>（這台平板不能錄音：用其他 70 分換算）</small>' : '');
    var nx = LS.todo(), b = $i('ltsGo'); b.innerHTML = nx >= 0 ? '➡ 換 ' + esc(K.nmOf(nx)) + ' 選一句' : '📸 看 ' + esc(K.petName()) + ' 的照片 ➜'; b.onclick = function () { K.leave(); };
    scr('ltsc'); var N = $i('ltsN'), n = 0, w = window.__LASTFAST ? 1 : 26; N.textContent = '0'; (function f() { n = Math.min(c.sc, n + 2); N.textContent = n; if (n < c.sc) setTimeout(f, w); })(); setTimeout(function () { qa('.ltsr .ltb i').forEach(function (i) { i.style.transform = 'scaleX(' + i.getAttribute('data-w') + ')'; }); }, ms(200)); }
  function of(i) { var x = ST.lx && ST.lx[i]; if (!x || x.fe == null) return null; var o = { sc: x.sc == null ? null : x.sc, q: x.q || [], r: x.r || [], f: TK.FEEL[x.f][0], fe: x.fe, sec: x.sec || 0 }; if (x.ae != null) { o.m = TK.MOOD[x.m][0]; o.a = TK.ACT[x.a].k; o.ae = x.ae; o.e2 = enM(x.m, x.a); o.z2 = zhM(x.m, x.a); } o.e1 = enF(x.f); o.z1 = zhF(x.f); if (x.sc != null) { var c = calc(x, !!(ST.ls[i] && ST.ls[i].t)); o.p = [c.a, c.b, c.c, c.d]; } return o; }
  function send(p, x, c) { var id = lid(p); if (x.sent || !K.okId(id)) return; x.sent = 1; var o = of(p), l = ST.ls[p], now = Date.now(); o.t = now; o.pet = pet(); o.pnm = K.petName(); o.sd = ST.seed || 1; o.col = ST.ch.col; o.p = [c.a, c.b, c.c, c.d]; if (l.t) o.own = LS.en(l); else o.k = l.k; o.en = LS.en(l); o.adv = window.R2ADV ? 1 : 0;
    try { localStorage.setItem('r2lx:' + id, JSON.stringify(o)); } catch (e) {} if (window.LDB && LDB.on()) try { LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2lx/' + id, JSON.parse(JSON.stringify(o)), 40); } catch (e) {}
    if (typeof scQAdd === 'function' && typeof scLive === 'function' && scLive()) { var ok = Math.round(c.sc / 5), qs = [], i; for (i = 0; i < 20; i++) qs.push([i < ok ? 1 : 0, 0, Math.max(3, Math.min(60, Math.round(x.sec / 20))), 0, i < ok ? 1 : 0, i]);
      scQAdd({ id: id, set: 'g4gm_r2-eff', name: '💛 Review 2 用心程度', m: 'g', qs: qs, raw: c.sc, fix: 0, mp: 0, mw: 0, sec: x.sec, src: window.SCSRC, dev: window.SCDEV, u: id + 'eff' + now.toString(36), t: now }); if (typeof scFlush === 'function') try { scFlush(); } catch (e) {} } }

  window.LTASK = { run: run, done: function (p) { var x = ST.lx && ST.lx[p]; return !!(x && x.d); }, rec: rec, nextName: function () { return NM[stage(P())] || '下一步'; }, of: of, stage: stage, calc: calc, zhF: zhF, zhM: zhM, enF: enF, enM: enM, _: { chunks: chunks, item: item, job: job } };
})();
