/* teacher/board.js — 老師看板新版（總清單 2-16、2-17；老師 2026-12-31 訊息 190 第 10 點：「幫助老師一秒看見、一秒搜尋、一秒點選、一秒進入畫面的老師看板」）
 * ＝ 預覽：網址 teacher/index.html?new=1 才下載（score/_build.js 最後那一小段）；沒有 ?new=1 ＝ 現在的看板，一個字都沒變。
 * 只讀老師看板本來就拿得到的成績（ALL），不寫雲端、不改分數、不用重新部署。只記在這台電腦：zkrc（最近用過的功能）、zkcl（上次看的班）。
 * 每一頁：第一頁 home ➜ 最近一次 last（現場任務 live｜在家學習 home ✕ 個人 me｜班級 cls｜同年級的班 gr ✕ 最認真 eff｜進步 up）、一位學生 stu、更多功能 more、以前就有的功能 pane。
 * 🔒 名字只出現在：個人（先蓋住，按了才看）、一位學生、搜尋。班級、同年級的畫面永遠沒有學生的名字和號碼，可以投影。
 * 🔒 400 課後班不跟別班比。🔒 進步只跟自己比、只比同一個主題。規格 score/CLAUDE.md「2027-01-02 老師看板新版」；量測 score/_verify_board.js。
 * 用到 score/_teacher.js 的：ALL DATA F NM RCLS SIZES SC SQ PW TAB GOL draw load post person sOpen sTasks esc nm ccol zHero hEqI znRecs zsIs zsK $ $$ */
(function () {
  'use strict';
  var D = document, H = D.documentElement, IC = '../icon3d/', TD = (function () { var s = D.querySelector('script[src*="board.js"]'), m = s && /^(.*)board\.js/.exec(s.getAttribute('src')); return m ? m[1] : ''; })();
  var S = { pg: 'home', c: '', k: 'live', i: 0, w: 'cls', m: 'eff', id: '', see: 0, q: '' }, HIS = [], BOX = null, CA = {}, LS = {}, HS = {}, AN = null, NOANIM = false, WAIT = null;
  var HGO = (function () { var m = /[?&]go=last/.test(location.search), c = (/[?&]cls=([0-9]{3})/.exec(location.search) || [])[1]; return m && c ? { c: c, t0: +((/[?&]t0=([0-9]+)/.exec(location.search) || [])[1] || 0), n: 0 } : null; })();
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } return null; }
  function im(n, c) { return '<img src="' + IC + n + '.webp" alt=""' + (c ? ' class="' + c + '"' : '') + '>'; }
  function gOf(c) { return +String(c).charAt(0); }
  function cn(c) { return c === '400' ? '400 課後班' : c + ' 班'; }
  function rnd(v) { return v == null ? null : Math.round(v); }
  function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function mn(s) { s = Math.round((s || 0) / 60); return s < 1 ? '不到 1' : String(s); }
  /* ══ 時間 ══ */
  var WK = '日一二三四五六', DAY = 864e5, TZ = 288e5;
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function dOf(t) { var d = new Date(t + TZ); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + WK.charAt(d.getUTCDay()) + '）'; }
  function hm(t) { var d = new Date(t + TZ); return d.getUTCHours() + ':' + p2(d.getUTCMinutes()); }
  function day0(t) { return Math.floor((t + TZ) / DAY) * DAY - TZ; }
  var MS = {}, MO = {};
  function isSch(d, c) { var k = c + d; return k in MS ? MS[k] : (MS[k] = !SC.xmOut(d + 10 * 36e5, c)); }
  function outAt(d, c) { var k = c + d; return MO[k] || (MO[k] = outAt0(d, c)); }
  function outAt0(d, c) { for (var m = 12 * 60; m < 18 * 60; m += 10) if (SC.offF(d + m * 6e4, c)) return d + m * 6e4; return d + 16 * 36e5; }
  /* 在家學習的「一次」＝ 從放學到下一次上學（早上 8 點）：老師的放學時間照 score/_calc.js offF，12/25、1/1 放假 */
  function per(t, c) {
    if (!SC.xmOut(t, c)) return null; var d = day0(t), i = 0, a, b;
    while (i++ < 30 && !(isSch(d, c) && outAt(d, c) <= t)) d -= DAY; a = outAt(d, c); b = d + DAY; i = 0; while (i++ < 30 && !isSch(b, c)) b += DAY; return { a: a, b: b + 8 * 36e5 };
  }
  function perL(p) { var now = DATA.now, e = now < p.b; return dOf(p.a) + '放學 ～ ' + (e ? '現在' : dOf(p.b) + '早上'); }
  /* ══ 名字：拿掉圖示和字中間的空格 ══ */
  function cln(s) { return String(s || '').replace(/[\ud800-\udbff][\udc00-\udfff]|[\u2190-\u21ff\u2300-\u23ff\u2600-\u27bf\u2b00-\u2bff\ufe0f\u200d\u20e3]/g, '').replace(/([\u3000-\u9fff\uff00-\uffef])\s+(?=[\u3000-\u9fff\uff00-\uffef])/g, '$1').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
  function tn(s) { var a = String(s || '').split('｜').map(cln).filter(Boolean), t = a[0] || '', m = a[1] || ''; if (!m || m === t) return t; return m.replace(/^[三四]年級\s*/, '') + (/對戰|遊戲|複習|發音/.test(t) && m.indexOf(t) < 0 ? '（' + t.replace(/^[三四]年級\s*/, '') + '）' : ''); }
  /* ══ 資料 ══ */
  function recs(c) { return CA[c] || (CA[c] = znRecs(c)); }
  function ids(R) { var M = {}; R.forEach(function (r) { M[r.id] = 1; }); return Object.keys(M); }
  /* 現場任務的「一次」：同一班、同一個主題，中間沒有隔 20 分鐘以上；上課時間 3 個人以上（其他時間 4 個人以上）才算全班一起做 */
  function liveS(c) {
    if (LS[c]) return LS[c]; var by = {}, out = [];
    recs(c).forEach(function (r) { if (r.src === 'home') return; var a = by[r.set] = by[r.set] || [], z = a[a.length - 1]; if (z && r.t - z.t1 <= 12e5) { z.R.push(r); z.t1 = r.t; } else a.push({ c: c, k: 'live', set: r.set, name: tn(r.name || r.set), t0: r.t, t1: r.t, R: [r] }); });
    Object.keys(by).forEach(function (k) { by[k].forEach(function (s) { s.n = ids(s.R).length; if (s.n >= (SC.xmOut(s.t0, c) ? 4 : 3)) { s.key = k; s.R.forEach(function (r) { r.zkl = 1; (r.zk0 || r).zkl = 1; }); out.push(s); } }); });
    return (LS[c] = out.sort(function (a, b) { return b.t1 - a.t1; }));
  }
  function homeS(c) {
    if (HS[c]) return HS[c]; var L = {}, M = {}; liveS(c).forEach(function (s) { s.R.forEach(function (r) { L[r.u || r.id + r.t] = 1; }); });
    ALL.forEach(function (r) { if (r.cls !== c || r.x || /^g\d(td|lv)_/.test(r.set) || (r.src !== 'home' && L[r.u || r.id + r.t])) return; var p = per(r.t, c); if (!p) return; var k = p.a, o = M[k] = M[k] || { c: c, k: 'home', a: p.a, b: p.b, t1: 0, R: [], name: '' }; o.R.push(zsRec(r)); if (r.t > o.t1) o.t1 = r.t; });
    return (HS[c] = Object.keys(M).map(function (k) { var o = M[k]; o.R.sort(function (a, b) { return a.t - b.t; }); o.M = mets(o); o.n = o.M.length; return o; }).filter(function (o) { return o.n; }).sort(function (a, b) { return b.a - a.a; }));
  }
  /* 一個人在這一次做了多少（認真）：時間 60（做的時間或題數，比較多的那一個）＋題數 30＋看完才按 5＋錯了會改 5；跟自己班最認真的前 10% 比。
     老師定的「最認真」＝ 時間 60＋天數 30＋兩個好習慣各 5；「一次」只有一天，天數換成題數（AI 的做法，老師還沒有同意）*/
  function mets(s) {
    if (s.M) return s.M; var by = {}, hm1 = s.k === 'home'; s.R.forEach(function (r) { (by[r.id] = by[r.id] || []).push(r); });
    var L = Object.keys(by).map(function (id) {
      var R = by[id], sec = 0, q = 0, d = SC.dili(SC.students(R)[0] || {}), A = [], P = [], sets = {};
      R.forEach(function (r) { sec += SC.secOf(r); if (r.qs && r.qs.length) q += Math.max(0, (+r.n || 0) - (+r.fast || 0)); if (r.acc != null && r.qs && r.qs.length >= 5) sets[r.set] = r; });
      Object.keys(sets).forEach(function (k) { var r = sets[k], m = zsIs(k) ? zsK(k) : 1; A.push(r.acc * m); var B = recs(s.c).filter(function (x) { return x.id === id && x.set === k && x.t < (hm1 ? s.a : s.t0) && x.qs.length >= 5; }).slice(-3); if (B.length) P.push([avg(B.map(function (x) { return x.acc * m; })), r.acc * m]); });
      var o = { id: id, sec: sec, q: q, a: d.a, b: d.b, W: d.W, ha: d.a != null && d.a >= 90, hb: d.a != null && (d.W < 5 || d.b >= 90), acc: avg(A), bf: null, nw: null, d: null };
      if (P.length) { o.bf = rnd(avg(P.map(function (x) { return x[0]; }))); o.nw = rnd(avg(P.map(function (x) { return x[1]; }))); o.d = o.nw - o.bf; } return o;
    }).filter(function (o) { return o.sec > 0 || o.q > 0; });
    var top = function (f, lo) { var a = L.map(f).sort(function (x, y) { return y - x; }).slice(0, Math.max(1, Math.ceil(L.length * .1))); return Math.max(lo, avg(a) || 0); }, tT = top(function (o) { return o.sec; }, hm1 ? 600 : 1), tQ = top(function (o) { return o.q; }, hm1 ? 20 : 1);
    L.forEach(function (o) { var rt = Math.min(1, o.sec / tT), rq = Math.min(1, o.q / tQ); o.eff = Math.round(60 * Math.max(rt, rq) + 30 * rq + (o.ha ? 5 : 0) + (o.hb ? 5 : 0)); });
    L.sort(function (x, y) { return y.eff - x.eff || y.q - x.q || y.sec - x.sec || (x.id < y.id ? -1 : 1); }); L.forEach(function (o, i) { o.rk = i && L[i - 1].eff === o.eff ? L[i - 1].rk : i + 1; });
    return (s.M = L);
  }
  /* 全班合起來 */
  function sum(s) {
    if (s.S) return s.S; var L = mets(s), P = L.filter(function (o) { return o.d != null; }), sz = Math.max(+SIZES[s.c] || (RCLS[s.c] || []).length || L.length, L.length);
    return (s.S = { n: L.length, sz: sz, eff: rnd(avg(L.map(function (o) { return o.eff; }))), sec: avg(L.map(function (o) { return o.sec; })) || 0, q: avg(L.map(function (o) { return o.q; })) || 0, ha: L.length ? L.filter(function (o) { return o.ha; }).length / L.length : 0, hb: L.length ? L.filter(function (o) { return o.hb; }).length / L.length : 0,
      acc: rnd(avg(L.filter(function (o) { return o.acc != null; }).map(function (o) { return o.acc; }))), per: L.reduce(function (t, o) { return t + o.sec; }, 0) / 60 / sz, pc: L.length / sz * 100,
      np: P.length, bf: rnd(avg(P.map(function (o) { return o.bf; }))), nw: rnd(avg(P.map(function (o) { return o.nw; }))), up: P.filter(function (o) { return o.d >= 5; }).length, eq: P.filter(function (o) { return o.d > -5 && o.d < 5; }).length, dn: P.filter(function (o) { return o.d <= -5; }).length, fst: L.length - P.length });
  }
  function sess(k, c) { return k === 'home' ? homeS(c) : liveS(c); }
  function cur() { return sess(S.k, S.c)[S.i] || null; }
  /* 同年級的每一班（400 不比）：現場任務 ＝ 同一個主題最近一次；在家學習 ＝ 同一段時間 */
  function grade(s) {
    return (SC.CLASSES[gOf(s.c)] || []).filter(function (c) { return !SC.AFTER[c]; }).map(function (c) {
      var x = c === s.c ? s : s.k === 'home' ? homeS(c).filter(function (o) { return o.a === s.a; })[0] : liveS(c).filter(function (o) { return o.key === s.key; })[0]; return { c: c, s: x || null, S: x ? sum(x) : null };
    });
  }
  function best(g) { var b = null; (SC.CLASSES[g] || []).forEach(function (c) { var x = liveS(c)[0] || homeS(c)[0]; if (x && (!b || x.t1 > b.t1)) b = x; }); return b ? b.c : SC.CLASSES[g][0]; }
  /* ══ 全部的功能（跟現在的看板一樣多，一個都沒有少） ══ */
  var FN = {
    s: ['find', '找成績', '搜尋 姓名 座號 任務'], h: ['compass', '每個人的|歷程', '歷程 學習 紀錄'], p: ['stud', '個人', '學生 個人 名次 燈號'], k: ['bell', '要關心的|學生', '關心 紅燈 提醒'],
    b: ['cup', '個人|排行榜', '排行 名次 第一名'], c: ['school', '班級|排行榜', '排行 班級 頒獎'], v: ['scale', '班級|總平均', '平均 班級'], z: ['star', '進步之星', '進步 星星'],
    q: ['mic', '口說、|字母錄音', '口說 錄音 字母 聲音'], y: ['pencil', '書寫作答', '書寫 手寫 打字 字母'], d: ['phone', '我的夢想', '夢想 短文 作文'], j: ['robot', '職業單字|成績', '職業 單字 工作'], n: ['tree', '聖誕|創意卡', '聖誕 卡片'], x: ['medal', '比賽練習', '比賽 拼字 朗讀'],
    u: ['chart', '成績專區', '成績 每一題 分析'], w: ['wrong', '錯題分析', '錯題 錯誤 哪裡錯'],
    l: ['lock', '開放、上鎖', '開放 上鎖 鎖 開關 時間'], r: ['gift', '全班獎勵', '獎勵 金幣 加倍'], g: ['books', '課堂複習', '複習 課堂'], QR: ['phone', '現場任務|QR', 'qr 掃描 加入'],
    e: ['letter', '學生回饋', '回饋 問卷 意見'], f: ['heart', '最受歡迎', '喜歡 受歡迎 遊戲'], m: ['family', '給家長', '家長 週報 列印'],
    XL: ['dl', '下載 Excel', 'excel 下載 試算表'], ZI: ['tools', '字變大 A＋', '字 放大 大小'], ZO: ['tools', '字變小 A－', '字 縮小 大小'], R2: ['film', 'Review 2', 'review 影片'], LV: ['bolt', '現場任務|大螢幕', '現場 任務 大螢幕 開始'], OUT: ['home', '登出', '登出 離開']
  };
  /* 名字裡的 | ＝ 格子太窄的時候從這裡換行（不會把一個詞切開） */
  function fnm(k, w) { return FN[k][1].split('|').join(w === undefined ? '<wbr>' : w); }
  var GP = [['看一個學生', 'shpk'], ['排行榜', 'bcvz'], ['學生和家長', 'efm'], ['作品、口說、比賽', 'qydjnx'], ['上課用', ['LV', 'QR', 'l', 'r', 'g', 'R2']], ['成績、工具', ['u', 'w', 'XL', 'ZI', 'ZO', 'OUT']]];
  function rcf() { var a = ls('zkrc') || [], o = []; a.concat(['s', 'z', 'l']).forEach(function (k) { if (FN[k] && 'uw'.indexOf(k) < 0 && o.indexOf(k) < 0 && o.length < 3) o.push(k); }); return o; }
  function red() { var b = D.getElementById('kbdg'); return b && !b.hidden ? +b.textContent || 0 : 0; }
  /* ══ 換頁 ══ */
  function snap() { var o = {}; for (var k in S) o[k] = S[k]; return o; }
  function go(pg, o, rep) { if (!rep) HIS.push(snap()); S.pg = pg; for (var k in o || {}) S[k] = o[k]; if (pg !== 'home') S.q = ''; if (HIS.length > 40) HIS.shift(); paint(); }
  function back() { var o = HIS.pop() || { pg: 'home' }; for (var k in o) S[k] = o[k]; S.pg = o.pg; paint(); }
  function home0() { HIS = []; S.pg = 'home'; S.q = ''; paint(); }
  function grade0(g) { if (F.g !== g) { var b = D.querySelector('#fg button[data-g="' + g + '"]'); if (b) b.click(); } }
  function setC(c) { S.c = c; ls('zkcl', c); grade0(gOf(c)); }
  function fit() { var w = innerWidth, h = innerHeight, v = h > w * 1.02; H.style.setProperty('--u', (v ? Math.min(w / 76, h / 95) : Math.min(w / 108, h / 46.6)).toFixed(3) + 'px'); if (BOX) BOX.classList.toggle('zkv', v); return v; }
  function stop() { if (AN) { AN.off = 1; AN = null; } }
  function paint() {
    if (!BOX) return; stop(); fit(); var pn = S.pg === 'pane'; H.classList.toggle('zkfull', !pn); H.classList.toggle('zkp', pn); if (!pn) H.classList.remove('zkt'); H.classList.add('zkr'); BOX.hidden = false;
    BOX.innerHTML = '<div class="zkpg zkpg-' + S.pg + '">' + ({ home: pHome, last: pLast, stu: pStu, more: pMore, pane: pPane }[S.pg] || pHome)() + '</div>';
    if (S.pg === 'last') { nmFit(); stage(); } if (S.pg === 'home' && S.q) find(); if (S.pg === 'home' && !HIS.length && matchMedia('(hover:hover) and (pointer:fine)').matches) { var i = BOX.querySelector('#zkq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
  }
  /* ══ 第一頁 ══ */
  function chips(all) { return '<span class="zkcs">' + (SC.CLASSES[F.g] || []).map(function (c) { return '<button class="zkc' + (c === S.c ? ' zkon' : '') + '" style="--c:' + ccol(c) + '" data-zk="c:' + c + '">' + c + '</button>'; }).join('') + '</span>'; }
  function gsw() { return '<span class="zkgr">' + [3, 4].map(function (g) { return '<button data-zk="g:' + g + '"' + (F.g === g ? ' class="zkon"' : '') + '>' + (g === 3 ? '三' : '四') + '年級</button>'; }).join('') + '</span>'; }
  function info(k) {
    var s = sess(k, S.c)[0]; if (!s) return '<p class="zkno">' + cn(S.c) + (k === 'live' ? '還沒有現場任務的成績。' : '還沒有在家學習的成績。') + '</p>'; var m = sum(s), T = '<span class="zktag" style="--c:' + ccol(S.c) + '">' + S.c + '</span> ';
    return k === 'live' ? '<p>' + T + dOf(s.t0) + hm(s.t0) + '</p><p class="zknm">' + esc(s.name) + '</p><p>' + m.n + ' 人做了・平均 <i>' + (m.acc == null ? '—' : m.acc + ' 分') + '</i></p>' : '<p>' + T + perL(s) + '</p><p class="zknm">' + m.n + '／' + m.sz + ' 人在家練習</p><p>平均每人 <i>' + mn(m.sec) + ' 分鐘</i>・<i>' + rnd(m.q) + ' 題</i></p>';
  }
  function big(k, t) {
    return '<div class="zkC ' + (k === 'live' ? 'zk1' : 'zk2') + '" role="button" tabindex="0" data-zk="l:' + k + ':cls"><div class="zkCh"><span class="zkI">' + im(k === 'live' ? 'bolt' : 'home') + '</span><div class="zkCt"><small>最近一次</small><b>' + t + '</b></div></div><div class="zkCi">' + info(k) + '</div>' +
      '<div class="zkCb"><button data-zk="l:' + k + ':me">' + im('stud') + '個人</button><button data-zk="l:' + k + ':cls">' + im('school') + '班級</button><button data-zk="l:' + k + ':gr">' + im('flag') + '同年級</button></div></div>';
  }
  function pHome() {
    var n = red();
    return '<div class="zktop"><a class="zkb zksq" href="../index.html" title="回到總首頁" aria-label="回到總首頁">' + im('home') + '</a><b class="zktt">老師看板</b>' + gsw() + chips() + '<span class="zksp"></span><button class="zkb zksq" data-zk="rf" title="重新整理" aria-label="重新整理">' + im('reload') + '</button><a class="zkb zkgo" href="../live/host.html" target="_blank" rel="noopener">' + im('bolt') + '現場任務</a></div>' +
      '<label class="zkfd">' + im('find') + '<input id="zkq" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="找學生、班級、任務、功能（例：' + S.c + '、' + S.c + '12、進步）" aria-label="搜尋" value="' + esc(S.q) + '"><button class="zkx" data-zk="qx" aria-label="清除"' + (S.q ? '' : ' hidden') + '>✕</button></label>' +
      '<div class="zkbd" id="zkbd">' + hBody(n) + '</div>';
  }
  function hBody(n) {
    return '<div class="zkcd">' + big('live', '現場任務') + big('home', '在家學習') +
      '<div class="zkC zk3" role="button" tabindex="0" data-zk="f:u"><span class="zkI">' + im('chart') + '</span><div class="zkCt"><small>每一題的分數</small><b>成績專區</b></div></div>' +
      '<div class="zkC zk4" role="button" tabindex="0" data-zk="f:w"><span class="zkI">' + im('wrong') + '</span><div class="zkCt"><small>哪裡錯最多</small><b>錯題分析</b></div></div></div>' +
      '<div class="zkrw"><em>最近用過</em>' + rcf().map(fbt).join('') + '<button class="zkf zkmo" data-zk="more">' + im('folder') + '<span>更多功能</span>' + (n ? '<i class="zkrd" title="要關心的學生">' + n + '</i>' : '') + '</button></div>';
  }
  function fbt(k) { var f = FN[k]; return '<button class="zkf" data-zk="f:' + k + '">' + im(f[0]) + '<span>' + fnm(k, '') + '</span></button>'; }
  /* ══ 搜尋 ══ */
  var STK = null;
  function seats(c) { var M = {}; (RCLS[c] || []).forEach(function (id) { M[id] = 1; }); ALL.forEach(function (r) { if (r.cls === c && !r.x) M[r.id] = (M[r.id] || 0) + 1; }); return Object.keys(M).sort().map(function (id) { return [id, M[id]]; }); }
  function stBt(id, off) { var c = id.slice(0, 3); return '<button style="--c:' + ccol(c) + '" data-zk="st:' + id + '"' + (off ? ' class="zkoff"' : '') + '><b>' + id.slice(3) + '</b><span>' + (esc(nm(id)) || '—') + '</span></button>'; }
  function find() {
    var b = BOX.querySelector('#zkbd'), x = BOX.querySelector('.zkx'), q = S.q.replace(/[０-９]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 65248); }).replace(/^\s+|\s+$/g, ''); if (!b) return; if (x) x.hidden = !S.q; if (!q) { b.innerHTML = hBody(red()); return; }
    var all = SC.CLASSES[3].concat(SC.CLASSES[4]), h = '', m = /^([34]\d\d)\s*(\d{0,2})/.exec(q), c = m && all.indexOf(m[1]) >= 0 ? m[1] : '';
    if (c) {
      var L = seats(c), ex = m[2] ? L.filter(function (z) { return m[2].length === 2 ? z[0].slice(3) === m[2] : z[0].slice(3).indexOf(m[2]) === 0 || +z[0].slice(3) === +m[2]; }) : L;
      h = '<div class="zkfh"><span class="zktag" style="--c:' + ccol(c) + ';font-size:1.2em">' + cn(c) + '</span><button class="zkb" data-zk="cl:' + c + ':live">' + im('bolt') + '最近一次現場任務</button><button class="zkb" data-zk="cl:' + c + ':home">' + im('home') + '最近一次在家學習</button><button class="zkb" data-zk="cl:' + c + ':u">' + im('chart') + '成績專區</button></div>' +
        (ex.length ? '<div class="zkst">' + ex.map(function (z) { return stBt(z[0], z[1] < 2); }).join('') + '</div>' : '<div class="zkno1">' + im('find') + '<b>' + cn(c) + '沒有 ' + esc(m[2]) + ' 號</b></div>');
    } else {
      var w = cln(q).toLowerCase(), st = [], M = {}, num = /^\d{1,2}$/.test(q); Object.keys(NM).forEach(function (id) { M[id] = 1; }); ALL.forEach(function (r) { if (!r.x) M[r.id] = 1; });
      Object.keys(M).sort().forEach(function (id) { if (num ? id.slice(0, 3) === S.c && +id.slice(3) === +q : /^\d{3,5}$/.test(q) ? id.indexOf(q) === 0 : w && cln(nm(id)).toLowerCase().indexOf(w) >= 0) st.push(id); });
      var fs = Object.keys(FN).filter(function (k) { return !num && w && (fnm(k, '') + ' ' + FN[k][2]).toLowerCase().indexOf(w) >= 0; }), tk = [];
      if (!num && w) { if (!STK) { STK = sTasks(ALL); STK.forEach(function (o) { o.zw = o.R[0].src !== 'home' && o.P.length >= 3 ? 1 : 0; }); STK.sort(function (a, b) { return b.zw - a.zw || b.t1 - a.t1; }); } STK.some(function (o) { if (all.indexOf(o.cls) >= 0 && (tn(o.name || o.set) + ' ' + cln(o.name)).toLowerCase().indexOf(w) >= 0 && !tk.some(function (y) { return y.cls === o.cls && y.set === o.set; })) tk.push(o); return tk.length >= 8; }); }
      if (st.length) h += '<div class="zkfh">' + '學生</div><div class="zkst">' + st.slice(0, 20).map(function (id) { return stBt(id).replace('<b>' + id.slice(3), '<b>' + id); }).join('') + '</div>';
      if (fs.length) h += '<div class="zkfh">功能</div><div class="zkrs">' + fs.slice(0, 6).map(function (k) { return '<button data-zk="f:' + k + '">' + im(FN[k][0]) + '<span>' + fnm(k, '') + '</span></button>'; }).join('') + '</div>';
      if (tk.length) h += '<div class="zkfh">任務</div><div class="zkrs">' + tk.map(function (o, i) { return '<button data-zk="tk:' + i + '"><em class="zktag" style="--c:' + ccol(o.cls) + '">' + o.cls + '</em><span>' + esc(tn(o.name || o.set)) + '</span><em>' + (o.R[0].src === 'home' ? '在家' : '上課') + '・' + dOf(o.t1) + '・' + o.P.length + ' 人</em></button>'; }).join('') + '</div>';
      FTK = tk; if (!h) h = '<div class="zkno1">' + im('find') + '<b>找不到「' + esc(q) + '」</b>可以打：班級 304、號碼 30412、名字、任務的名字</div>';
    }
    b.innerHTML = '<div class="zkfr">' + h + '</div>';
  }
  var FTK = [];
  /* ══ 更多功能 ══ */
  function bk(t, ic) { return '<button class="zkb zksq" data-zk="bk" aria-label="上一頁" title="上一頁">⬅</button><b class="zktt" style="display:inline-flex;align-items:center;gap:.3em">' + (ic ? im(ic).replace('<img', '<img style="width:1.35em;height:1.35em"') : '') + t + '</b>'; }
  function pMore() {
    var n = red();
    return '<div class="zkhd">' + bk('更多功能', 'folder') + '<span class="zksp" style="flex:1"></span>' + gsw() + '</div><div class="zkg">' + GP.map(function (g, i) {
      var L = typeof g[1] === 'string' ? g[1].split('') : g[1]; return '<div class="zkG zkg' + (i + 1) + '"><em>' + g[0] + '</em><div>' + L.map(function (k) { return '<button data-zk="f:' + k + '">' + im(FN[k][0]) + '<span>' + fnm(k) + '</span>' + (k === 'k' && n ? '<i class="zkrd">' + n + '</i>' : '') + '</button>'; }).join('') + '</div></div>';
    }).join('') + '</div>';
  }
  /* ══ 以前就有的功能 ══ */
  function pPane() { var f = FN[S.t] || FN.s, tl = 'pbcwkyrfgm'.indexOf(S.t) >= 0; return '<div class="zkhd"><button class="zkb" data-zk="bk">⬅ 看板首頁</button><b class="zktt" style="display:inline-flex;align-items:center;gap:.3em">' + im(f[0]).replace('<img', '<img style="width:1.35em;height:1.35em"') + fnm(S.t, '') + '</b><span style="flex:1"></span>' + (tl ? '<button class="zkb" data-zk="tl">' + im('chart') + '全班數字</button>' : '') + gsw() + '</div>'; }
  var KP = null;
  function setP(v) { F.p = v; var e = D.getElementById('fp'); if (e) e.value = v; }
  function perAll() { if (KP == null) KP = F.p; setP('all'); }
  function perBack() { if (KP != null) { setP(KP); KP = null; } }
  function fn(k) {
    var c = function (id) { var b = D.getElementById(id); if (b) b.click(); };
    if (k === 'QR') return c('lvqr'); if (k === 'XL') return c('dl'); if (k === 'ZI') { c('zi'); return say('看板裡面的字變大了'); } if (k === 'ZO') { c('zo'); return say('看板裡面的字變小了'); } if (k === 'LV') { window.open('../live/host.html', '_blank', 'noopener'); return; } if (k === 'R2') { window.open('../review2/teacher.html', '_blank', 'noopener'); return; }
    if (k === 'OUT') { c('out'); off(); return; }
    var a = (ls('zkrc') || []).filter(function (x) { return x !== k; }); if ('uw'.indexOf(k) < 0) { a.unshift(k); ls('zkrc', a.slice(0, 6)); }
    HIS.push(snap()); S.pg = 'pane'; S.t = k; F.cls = S.c && 'pw'.indexOf(k) >= 0 ? S.c : ''; if (k === 'u') { ZN.c = S.c; ZN.k = ''; } if (k === 'w') perAll(); else perBack(); clsSel(); TAB = k; [].forEach.call(D.querySelectorAll('#tabs button'), function (x) { x.classList.toggle('on', x.getAttribute('data-t') === k); }); paint(); draw(); scrollTo(0, 0);
  }
  function say(t) { var e = D.createElement('div'); e.className = 'zkb'; e.style.cssText = 'position:fixed;left:50%;bottom:calc(var(--u)*3);transform:translateX(-50%);z-index:99;background:#FFD54A;color:#1B1400;border-color:#fff'; e.textContent = t; BOX.appendChild(e); setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 1800); }
  /* ══ 最近一次 ══ */
  function seg(a, v, k, cl) { return '<span class="zkseg' + (cl || '') + '">' + a.map(function (x) { return '<button data-zk="' + k + ':' + x[0] + '"' + (x[0] === v ? ' class="zkon"' : '') + '>' + im(x[1]) + x[2] + '</button>'; }).join('') + '</span>'; }
  function pLast() {
    var L = sess(S.k, S.c), s = L[S.i]; if (!s && L.length) { S.i = 0; s = L[0]; }
    var it = s ? (S.k === 'live' ? '<span>' + dOf(s.t0) + hm(s.t0) + '</span><b>' + esc(s.name) + '</b><span>' + sum(s).n + ' 人</span>' : '<b>' + perL(s) + '</b><span>' + sum(s).n + '／' + sum(s).sz + ' 人在家練習</span>') : '<b>' + cn(S.c) + '還沒有成績</b>';
    return '<div class="zkhd"><button class="zkb zksq" data-zk="bk" aria-label="上一頁" title="上一頁">⬅</button>' + seg([['live', 'bolt', '現場任務'], ['home', 'home', '在家學習']], S.k, 'k', ' zks2') + chips() + '<span style="flex:1"></span>' + seg([['eff', 'fire', '最認真'], ['up', 'rocket', '進步']], S.m, 'm') + '</div>' +
      '<div class="zkif"><button class="zkb zksq zkpv0" data-zk="i:1" aria-label="以前那一次" title="以前那一次"' + (S.i + 1 < L.length ? '' : ' disabled') + '>◀</button><div class="zkit">' + (s && S.i === 0 ? '<span class="zktag" style="--c:#FFE08A;color:#2A1A00">最近一次</span>' : '') + it + '</div><button class="zkb zksq" data-zk="i:-1" aria-label="比較近的一次" title="比較近的一次"' + (S.i > 0 ? '' : ' disabled') + '>▶</button>' +
      (s && S.k === 'live' ? '<button class="zkb" data-zk="all">' + im('memo') + '成績表</button>' : '') + '<button class="zkb" data-zk="how">怎麼算？</button><button class="zkb" data-zk="re">' + im('reload') + '再播一次</button></div>' +
      '<div class="zkmn"><div class="zkrl">' + [['me', 'stud', '個人'], ['cls', 'school', '班級'], ['gr', 'flag', '同年級']].map(function (x) { return '<button data-zk="w:' + x[0] + '"' + (S.w === x[0] ? ' class="zkon"' : '') + '>' + im(x[1]) + '<span>' + x[2] + '</span></button>'; }).join('') + '</div><div class="zksg" id="zksg"></div></div>';
  }
  function nmFit() { var b = BOX.querySelector('.zkit b'), z = 2.25; if (!b) return; while (b.scrollWidth > b.clientWidth && z > 1.8) { z -= .09; b.style.fontSize = 'calc(var(--u)*' + z.toFixed(2) + ')'; } if (b.scrollWidth > b.clientWidth) b.textContent = b.textContent.replace(/（[^（]*）$/, ''); }
  function stage() {
    stop(); var e = BOX.querySelector('#zksg'), s = cur(); if (!e) return; e.className = 'zksg'; e.innerHTML = '';
    if (!s) { e.innerHTML = '<div class="zklo">' + im(S.k === 'live' ? 'bolt' : 'home') + '<b>' + cn(S.c) + (S.k === 'live' ? '還沒有現場任務的成績' : '還沒有在家學習的成績') + '</b>點上面別的班看看</div>'; return; }
    if (S.w === 'me' && !S.see) { e.innerHTML = '<div class="zklo">' + im('lock') + '<b>這一頁有學生的名字，請不要投影</b><button class="zkb zkgo" data-zk="see">' + im('eyes') + '看名字</button></div>'; return; }
    var v = { me: { eff: vMe, up: vMeUp }, cls: { eff: vCore, up: vDots }, gr: { eff: vRace, up: vRock } }[S.w][S.m]; v(e, s);
  }
  function U() { return parseFloat(getComputedStyle(H).getPropertyValue('--u')) || 10; }
  /* 一個畫布，一格一格畫：f(c, 寬, 高, 過了幾毫秒)；演完就停，不浪費電腦 */
  function film(e, ms, f, done) {
    var cv = D.createElement('canvas'), w = e.clientWidth, h = e.clientHeight, r = Math.min(2, Math.max(1, window.devicePixelRatio || 1)), me = { off: 0 }, t0 = 0, fin = 0; cv.width = Math.round(w * r); cv.height = Math.round(h * r); var bg0 = e.querySelector('.zkbg'); e.insertBefore(cv, bg0 ? bg0.nextSibling : e.firstChild); var c = cv.getContext('2d'); AN = me;
    var dr = function (t) { c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, h); f(c, w, h, t); }, end = function () { if (fin) return; fin = 1; dr(ms); e.classList.add('zkdn'); if (done) done(); }; me.end = function () { me.off = 1; end(); }; me.at = function (t) { me.off = 1; dr(t); };
    if (nomo()) { end(); return me; }
    (function go1(n) { if (me.off) return; if (!t0 && n) t0 = n; var t = n ? n - t0 : 0; if (t >= ms) { end(); return; } dr(t); requestAnimationFrame(go1); })(0); return me;
  }
  function ez(t) { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3); }
  function eio(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function nomo() { return NOANIM || matchMedia('(prefers-reduced-motion:reduce)').matches; }
  function rl(el, to, ms, d, fr, cb) { if (!el) return; var a = AN, t0 = 0, b = fr || 0, done = function () { el.firstChild.nodeValue = to; if (cb) cb(); }; if (nomo()) { done(); return; } (function go1(n) { if (!t0 && n) t0 = n; var t = n ? (n - t0 - d) / ms : 0; if (t >= 1 || (a && a.off) || !D.body.contains(el)) { done(); return; } el.firstChild.nodeValue = Math.round(b + (to - b) * ez(t)); requestAnimationFrame(go1); })(0); }
  function rgba(h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function glow(c, x, y, r, h, a) { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(h, a)); g.addColorStop(.4, rgba(h, a * .35)); g.addColorStop(1, rgba(h, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  var PX = {}; function pic(u, cb) { var o = PX[u]; if (!o) { o = PX[u] = new Image(); o.src = u; } if (o.complete && o.naturalWidth) cb(); else { o.addEventListener('load', cb); o.addEventListener('error', cb); } return o; }
  function pics(L, cb) { var n = L.length, a = AN, ok = 0, go1 = function () { if (!ok && --n <= 0) { ok = 1; cb(); } }; if (!n) return cb(); L.forEach(function (u) { var one = 0; pic(u, function () { if (!one) { one = 1; go1(); } }); }); setTimeout(function () { if (!ok) { ok = 1; cb(); } }, 4000); }

  /* ── 班級・最認真：四件事的光流進能量圈 ── */
  function vCore(e, s) {
    var m = sum(s), u = U(), W = e.clientWidth, Hh = e.clientHeight, v = BOX.classList.contains('zkv'), hm1 = s.k === 'home', R = v ? Math.min(W * .3, Hh * .2) : Math.min(Hh * .4, W * .2, u * 21), cx = v ? W / 2 : R + u * 4.5, cy = v ? R + u * 4 : Hh / 2, val = hm1 ? rnd(m.pc) : m.eff;
    var bx = v ? { l: u * 1.5, t: cy + R + u * 3.5, r: u * 1.5, b: u * 1.5 } : { l: cx + R + u * 5, t: Math.max(u * 1.2, (Hh - u * 34) / 2), r: u * 1.4, b: Math.max(u * 1.2, (Hh - u * 34) / 2) };
    var T = mets(s).reduce(function (a, o) { return [Math.max(a[0], o.sec), Math.max(a[1], o.q)]; }, [1, 1]), I = [['timer', hm1 ? '平均練習' : '平均認真作答', mn(m.sec), '分鐘', m.sec / T[0] * 100, '#4DD8FF', '最久的 ' + mn(T[0]) + ' 分鐘'], ['note', '平均做了', rnd(m.q), '題', m.q / T[1] * 100, '#FFD54A', '最多的 ' + T[1] + ' 題'], ['eyes', '看完題目才按', rnd(m.ha * m.n), '／' + m.n + ' 人', m.ha * 100, '#6CFFB9', '90% 以上都有看完'], ['pencil', '答錯了會改', rnd(m.hb * m.n), '／' + m.n + ' 人', m.hb * 100, '#FF8FC7', '90% 以上都改對了']];
    e.innerHTML = '<div class="zkbg" style="background-image:radial-gradient(circle at ' + (cx / W * 100).toFixed(1) + '% ' + (cy / Hh * 100).toFixed(1) + '%,#12508A,#050716 62%);opacity:1"></div><div class="zkco" style="left:' + cx + 'px;top:' + cy + 'px;--u:' + (R / 13).toFixed(2) + 'px"><b><span style="all:unset">0</span><u>' + (hm1 ? '%' : '分') + '</u></b><span>' + (hm1 ? '全班有練習的人' : '全班的認真度') + '</span></div>' +
      '<div class="zk4i" style="left:' + bx.l + 'px;top:' + bx.t + 'px;right:' + bx.r + 'px;bottom:' + bx.b + 'px">' + I.map(function (x, i) { return '<div style="--c:' + x[5] + ';--d:' + (i * .22) + 's"><p>' + im(x[0]) + x[1] + '</p><b>' + x[2] + '<u>' + x[3] + '</u></b><i></i><small>' + x[6] + '</small></div>'; }).join('') + '</div>';
    var C = [].slice.call(e.querySelectorAll('.zk4i>div')), q = C.map(function (b) { var r = b.getBoundingClientRect(), o = e.getBoundingClientRect(); return [v ? r.left - o.left + r.width / 2 : r.left - o.left, v ? r.top - o.top : r.top - o.top + r.height / 2]; }), num = e.querySelector('.zkco b span');
    setTimeout(function () { C.forEach(function (b, i) { b.style.setProperty('--w', Math.max(3, Math.min(100, I[i][4])).toFixed(1) + '%'); }); }, nomo() ? 0 : 60); if (nomo()) C.forEach(function (b, i) { b.style.setProperty('--w', Math.max(3, Math.min(100, I[i][4])).toFixed(1) + '%'); });
    film(e, 3200, function (c, w, h, t) {
      var p = ez((t - 350) / 2300), k = val / 100 * p, a0 = -Math.PI / 2, i, n, A; c.lineCap = 'round';
      c.globalCompositeOperation = 'lighter'; glow(c, cx, cy, R * (1.5 + .25 * p), '#1E9BFF', .34 + .2 * p);
      for (i = 0; i < 72; i++) { A = a0 + i / 72 * Math.PI * 2; n = i / 72 <= k; c.strokeStyle = n ? 'rgba(150,235,255,.95)' : 'rgba(120,150,230,.28)'; c.lineWidth = u * (n ? .34 : .24); c.beginPath(); c.moveTo(cx + Math.cos(A) * R * 1.12, cy + Math.sin(A) * R * 1.12); c.lineTo(cx + Math.cos(A) * R * (n ? 1.2 : 1.17), cy + Math.sin(A) * R * (n ? 1.2 : 1.17)); c.stroke(); }
      c.globalCompositeOperation = 'source-over'; c.strokeStyle = 'rgba(70,95,180,.38)'; c.lineWidth = R * .17; c.beginPath(); c.arc(cx, cy, R * .93, 0, 7); c.stroke();
      var N = 90, hu = function (z) { return 'hsl(' + (192 + z * 62 - (z > .78 ? (z - .78) * 950 : 0)) + ',100%,' + (58 + z * 6) + '%)'; }; for (i = 0; i < N * k; i++) { c.strokeStyle = hu(i / N); c.lineWidth = R * .17; c.lineCap = i === 0 ? 'round' : 'butt'; c.beginPath(); c.arc(cx, cy, R * .93, a0 + i / N * Math.PI * 2, a0 + Math.min(k, (i + 1.15) / N) * Math.PI * 2); c.stroke(); }
      if (k > .01) { A = a0 + k * Math.PI * 2; c.globalCompositeOperation = 'lighter'; glow(c, cx + Math.cos(A) * R * .93, cy + Math.sin(A) * R * .93, R * .34, '#FFFFFF', .95); }
      c.globalCompositeOperation = 'lighter'; q.forEach(function (z, j) { var tt = (t - 120 - j * 220) / 1900; if (tt <= 0 || tt >= 1.35) return; for (i = 0; i < 16; i++) { var f = tt * 1.5 - i * .035; if (f < 0 || f > 1) continue; var g = eio(f), dx = cx - z[0], dy = cy - z[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ex = cx - dx / L * R * .95, ey = cy - dy / L * R * .95, mx = (z[0] + ex) / 2, my = (z[1] + ey) / 2 + (j % 2 ? 1 : -1) * u * 3, x = (1 - g) * (1 - g) * z[0] + 2 * (1 - g) * g * mx + g * g * ex, y = (1 - g) * (1 - g) * z[1] + 2 * (1 - g) * g * my + g * g * ey; glow(c, x, y, u * (1.5 - i * .07), I[j][5], .85 - i * .045); } });
      if (p > .96) { n = (t - 2550) / 650; if (n > 0 && n < 1) { c.strokeStyle = 'rgba(190,240,255,' + (.7 * (1 - n)) + ')'; c.lineWidth = u * .5 * (1 - n) + .5; c.beginPath(); c.arc(cx, cy, R * (1.1 + n * .5), 0, 7); c.stroke(); } }
    }); rl(num, val, 2300, 350);
  }
  /* ── 班級・進步：一個光點 ＝ 一位學生，從「以前」飛到「這一次」（沒有名字） ── */
  function vDots(e, s) {
    var m = sum(s), u = U(), W = e.clientWidth, Hh = e.clientHeight, v = BOX.classList.contains('zkv'), P = mets(s).filter(function (o) { return o.d != null; }).sort(function (a, b) { return a.bf - b.bf || a.nw - b.nw; });
    if (!P.length) { e.innerHTML = '<div class="zklo">' + im('rocket') + '<b>第一次做這個主題，還不能比</b>下一次再做同一個主題，就看得到進步多少</div>'; return; }
    var rw = v ? W - u * 3 : u * 27, d = m.nw - m.bf, col = function (x) { return x >= 5 ? '#6CFFB9' : x <= -5 ? '#FFB25E' : '#8FC7FF'; };
    e.innerHTML = '<div class="zkbg" style="background-image:url(../deco/bg/auro_t.jpg);opacity:.3"></div><div class="zkpr" style="' + (v ? 'left:' + u * 1.5 + 'px;right:' + u * 1.5 + 'px;bottom:' + u * 1.2 + 'px;height:' + u * 28.6 + 'px' : 'right:' + u * 1.4 + 'px;top:0;bottom:0;width:' + rw + 'px') + '"><div class="zkpb"><span><b>' + m.bf + '</b>以前平均</span><em>➜</em><span><b class="zkn2">' + m.bf + '</b>這一次</span></div><div class="zkpd" style="color:' + col(d) + '">' + (d > 0 ? '＋' : d < 0 ? '－' : '') + '<span style="all:unset">' + Math.abs(d) + '</span><u>' + (d >= 5 ? '分，進步了' : d <= -5 ? '分，再加油' : '分，差不多') + '</u></div><div class="zkp3"><p style="--c:#6CFFB9"><i></i>進步 5 分以上<b>' + m.up + ' 人</b></p><p style="--c:#8FC7FF"><i></i>跟以前差不多<b>' + m.eq + ' 人</b></p><p style="--c:#FFB25E"><i></i>這一次低一點<b>' + m.dn + ' 人</b></p>' + (m.fst ? '<p style="--c:#AEB8EE"><i></i>第一次做，還不能比<b>' + m.fst + ' 人</b></p>' : '') + '</div></div>';
    var mx = Math.max(100, Math.max.apply(0, P.map(function (o) { return Math.max(o.bf, o.nw); }))), lo = Math.max(0, Math.floor((Math.min.apply(0, P.map(function (o) { return Math.min(o.bf, o.nw); })) - 8) / 20) * 20), L = u * 6, Rr = v ? W - u * 2 : W - rw - u * 4, T = u * 2.6, B = v ? Hh - u * 32.6 : Hh - u * 2.6, Y = function (q) { return B - (q - lo) / (mx - lo) * (B - T); }, X = function (i) { return L + u * 1.5 + (P.length < 2 ? .5 : i / (P.length - 1)) * (Rr - L - u * 3); };
    film(e, 3000, function (c, w, h, t) {
      c.font = '700 ' + u * 1.7 + 'px Andika,sans-serif'; c.textAlign = 'right'; c.textBaseline = 'middle'; for (var g = lo; g <= mx; g += 20) { c.strokeStyle = 'rgba(150,170,255,.22)'; c.lineWidth = 1; c.beginPath(); c.moveTo(L, Y(g)); c.lineTo(Rr, Y(g)); c.stroke(); c.fillStyle = '#AEB8EE'; c.fillText(g, L - u * .8, Y(g)); }
      c.globalCompositeOperation = 'lighter'; P.forEach(function (o, i) {
        var p = eio((t - 450 - i * 32) / 1300), x = X(i), a = Y(o.bf), y = a + (Y(o.nw) - a) * p, k = col(o.d), ap = ez(t / 400); glow(c, x, a, u * .9, '#FFFFFF', .22 * ap);
        if (Math.abs(a - y) > 1) { var q = c.createLinearGradient(0, a, 0, y); q.addColorStop(0, rgba(k, 0)); q.addColorStop(1, rgba(k, .85)); c.strokeStyle = q; c.lineWidth = u * .5; c.beginPath(); c.moveTo(x, a); c.lineTo(x, y); c.stroke(); } glow(c, x, y, u * 1.9, k, ap); c.fillStyle = 'rgba(255,255,255,' + ap + ')'; c.beginPath(); c.arc(x, y, u * .42, 0, 7); c.fill();
      });
    }); rl(e.querySelector('.zkn2'), m.nw, 1600, 450, m.bf, function () { e.querySelector('.zkpd').classList.add('zksh'); });   /* 從「以前平均」跑到「這一次」，跑完才寫進步幾分 */
  }
  /* ── 同年級・最認真：一班一台 3D 跑車 ── */
  var CC = { '#FFD400': 'y', '#4DA3FF': 'b', '#FF6FB5': 'p', '#3DDC84': 'g', '#FF8A1F': 'o' };
  function vRace(e, s) {
    var G = grade(s), hm1 = s.k === 'home', u = U(), W = e.clientWidth, Hh = e.clientHeight, one = s.c === '400';
    if (one) { e.innerHTML = '<div class="zklo">' + im('flag') + '<b>400 課後班不跟別班比</b>人數和上課時間都不一樣</div>'; return; }
    var V = G.map(function (g) { return !g.S ? null : hm1 ? Math.round(g.S.per * 10) / 10 : g.S.eff; }), M = Math.max.apply(0, V.map(function (x) { return x || 0; })) || 1, n = G.length, top = u * 7.5, lh = (Hh - top - u * .8) / n, ch = Math.min(lh * .84, u * 9), cw = ch * 656 / 197, x0 = u * 11.5, xe = W - cw - u * (hm1 ? 14.4 : 11.5), fx = G.map(function (g, i) { return V[i] == null ? 0 : hm1 ? V[i] / M * .97 : V[i] / 100; }), mxv = Math.max.apply(0, V.map(function (x) { return x == null ? -1 : x; })), win = function (i) { return mxv > 0 && V[i] === mxv; };
    e.innerHTML = G.map(function (g, i) {
      var y = top + lh * i; return '<div class="zkLn" style="--c:' + ccol(g.c) + ';left:' + u * 1.2 + 'px;top:' + y + 'px;height:' + lh + 'px"><span class="zkpl">' + g.c + ' 班</span></div>' + (g.S ? '<div class="zkLn zknu" data-n="' + i + '" style="top:' + y + 'px;height:' + lh + 'px;left:' + (x0 + fx[i] * (xe - x0) + cw + u * .9) + 'px;transition-delay:' + (win(i) ? .35 : .05 * i) + 's"><span class="zkpi" style="--c:' + ccol(g.c) + '">' + (win(i) ? im('crown') : '') + '<b>' + V[i] + '</b><small>' + (hm1 ? '分鐘' : '分') + '</small></span></div>' : '<div class="zkLn" style="top:' + y + 'px;height:' + lh + 'px;left:' + (x0 + cw + u * 1.5) + 'px"><small style="font-size:' + u * 2 + 'px">' + (hm1 ? '這段時間沒有人練習' : '還沒玩過這個主題') + '</small></div>');
    }).join('') + '<div class="zkLn" style="left:0;right:0;top:' + u * .8 + 'px;height:' + u * 4 + 'px;justify-content:center;gap:' + u * 1.2 + 'px;text-shadow:0 0 ' + u + 'px #000"><b>哪一班最認真？</b><small style="font-size:' + u * 1.95 + 'px">' + (hm1 ? '平均一個人在家練習幾分鐘' : '全班的認真度（同一個主題，各班最近一次）') + '</small></div>';
    var P = G.map(function (g) { return TD + 'b/car_' + (CC[ccol(g.c)] || 'o') + '.webp'; }), bg = '../deco/bg/neon.jpg', wh = TD + 'b/wheel.webp', me = AN = { off: 0 }, sd = G.map(function (g, i) { return [1.7 + i * 1.31 % 2, .55 + i * .37 % .5]; });
    pics(P.concat([bg, wh]), function () {
      if (me.off) return; var DUR = 4300;
      film(e, DUR, function (c, w, h, t) {
        var v = t < DUR - 900 ? 1 : Math.max(0, (DUR - t) / 900), run = t / 1000, I = PX[bg], sh = top + u * 1.2, go1 = ez(t / 700); if (v < 1) run = (DUR - 900) / 1000 + (.9 - Math.pow(Math.max(0, DUR - t) / 900, 2) * .45 - .45); c.fillStyle = '#05060F'; c.fillRect(0, 0, w, h);
        if (I && I.naturalWidth) { var sw = Math.max(w, sh * 2.1), ih = sw * .75, off = (run * u * 2.4) % sw; c.globalAlpha = .8; for (var k = 0; k < 2; k++) c.drawImage(I, 0, 0, I.naturalWidth, I.naturalHeight, k * sw - off, sh - ih * .74, sw + 1, ih); c.globalAlpha = 1; }
        var g = c.createLinearGradient(0, 0, 0, sh); g.addColorStop(0, 'rgba(5,6,15,.55)'); g.addColorStop(1, 'rgba(5,6,15,.25)'); c.fillStyle = g; c.fillRect(0, 0, w, sh); g = c.createLinearGradient(0, sh, 0, h); g.addColorStop(0, '#1A1E3A'); g.addColorStop(.12, '#12152B'); g.addColorStop(1, '#0A0C1B'); c.fillStyle = g; c.fillRect(0, sh, w, h - sh); c.fillStyle = 'rgba(120,200,255,.9)'; c.fillRect(0, sh - u * .12, w, u * .24);
        for (var i = 1; i < n; i++) { var ly = top + lh * i; c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = u * .28; c.setLineDash([u * 3.4, u * 2.6]); c.lineDashOffset = run * u * 62; c.beginPath(); c.moveTo(0, ly); c.lineTo(w, ly); c.stroke(); c.setLineDash([]); }
        G.forEach(function (gg, i) {
          var y = top + lh * (i + .5), hs = gg.S, wv = hs ? Math.sin(t / 1000 * sd[i][0] * 1.9 + i * 2.1) * .11 * v * go1 + Math.sin(t / 1000 * 3.3 + i) * .035 * v * go1 : 0, p = hs ? Math.max(0, fx[i] * eio(t / (DUR - 250)) * (1) + wv * eio(t / 900) * (1 - eio((t - DUR + 1500) / 1400))) : 0, x = x0 + p * (xe - x0), cy = y - ch * .5 + (hs ? Math.sin(t / 47 + i) * u * .05 * v : 0), cc = ccol(gg.c), car = PX[P[i]], spd = hs ? v * go1 : 0; c.globalAlpha = hs ? 1 : .35;
          c.fillStyle = 'rgba(0,0,0,.55)'; c.beginPath(); c.ellipse(x + cw * .5, cy + ch * .96, cw * .47, ch * .1, 0, 0, 7); c.fill();
          if (spd > .02) { c.globalCompositeOperation = 'lighter'; var tl = u * 24 * spd, q = c.createLinearGradient(x - tl, 0, x + cw * .1, 0); q.addColorStop(0, rgba(cc, 0)); q.addColorStop(1, rgba(cc, .55 * spd)); c.fillStyle = q; c.beginPath(); c.moveTo(x + cw * .1, cy + ch * .32); c.lineTo(x - tl, cy + ch * .5); c.lineTo(x + cw * .1, cy + ch * .74); c.fill(); for (k = 0; k < 7; k++) { var zx = ((k * 173 + i * 71 - run * u * 95 * (1 + k % 3 * .25)) % (w + u * 20) + (w + u * 20)) % (w + u * 20) - u * 10; c.fillStyle = 'rgba(190,215,255,' + .2 * spd + ')'; c.fillRect(zx, cy + ch * (.08 + k * .135), u * (3 + k % 3 * 2), u * .12); } c.globalCompositeOperation = 'source-over'; }
          if (hs) { c.globalCompositeOperation = 'lighter'; q = c.createLinearGradient(x + cw * .95, 0, x + cw * .95 + u * 9, 0); q.addColorStop(0, 'rgba(215,240,255,.42)'); q.addColorStop(1, 'rgba(215,240,255,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(x + cw * .95, cy + ch * .5); c.lineTo(x + cw * .95 + u * 9, cy + ch * .3); c.lineTo(x + cw * .95 + u * 9, cy + ch * 1.02); c.fill(); c.globalCompositeOperation = 'source-over'; }
          if (car && car.naturalWidth) c.drawImage(car, x, cy, cw, ch); var wi = PX[wh]; if (wi && wi.naturalWidth && hs) [.1997, .7851].forEach(function (z) { c.save(); c.translate(x + cw * z, cy + ch * .7208); c.rotate(run * 17); var d = cw * .1311; c.drawImage(wi, -d / 2, -d / 2, d, d); c.restore(); }); c.globalAlpha = 1;
          if (win(i) && t > DUR - 420) { c.globalCompositeOperation = 'lighter'; glow(c, x + cw * .5, cy + ch * .5, cw * .62, cc, .4 * Math.min(1, (t - DUR + 420) / 400)); c.globalCompositeOperation = 'source-over'; }
        });
      });
    });
  }
  /* ── 同年級・進步：一班一艘火箭，從「以前」飛到「這一次」 ── */
  function vRock(e, s) {
    var G = grade(s), hm0 = s.k === 'home', u = U(), W = e.clientWidth, Hh = e.clientHeight; if (s.c === '400') return vRace(e, s);
    var O = G.filter(function (g) { return g.S && g.S.np; }); if (!O.length) { e.innerHTML = '<div class="zklo">' + im('rocket') + '<b>各班都是第一次做，還不能比</b>下一次再做同一個主題，就看得到哪一班進步最多</div>'; return; }
    var v = BOX.classList.contains('zkv'), n = G.length, B = Hh - u * (v ? 8.4 : 5.6), T = u * (v ? 12.8 : 10), cw = W / n, ox = v ? 0 : u * 5.4, rh = Math.min(u * 10, Hh * .3), rw = rh * 123 / 260, mx = Math.max.apply(0, O.map(function (g) { return Math.max(g.S.bf, g.S.nw); })), mi = Math.min.apply(0, O.map(function (g) { return Math.min(g.S.bf, g.S.nw); })), sp = Math.max(12, mx - mi), Y = function (q) { return B - rh * .35 - (q - mi) / sp * (B - T - rh * .85); }, d = function (g) { return g.S.nw - g.S.bf; }, mxd = Math.max.apply(0, O.map(d)), win = function (g) { return mxd > 0 && d(g) === mxd; };
    e.innerHTML = '<div class="zkbg" style="background-image:url(../deco/bg/gala.jpg);opacity:.5"></div><div class="zkLn" style="left:0;right:0;top:' + u * .8 + 'px;height:' + u * 4 + 'px;justify-content:center;gap:' + u * 1.2 + 'px;text-shadow:0 0 ' + u + 'px #000"><b>哪一班進步最多？</b><small style="font-size:' + u * 1.95 + 'px">跟自己班以前比（同一個主題）</small></div>' + G.map(function (g, i) {
      var cx = cw * (i + .5) - ox, c = ccol(g.c), ok = g.S && g.S.np; return '<div class="zkLn" style="--c:' + c + ';left:' + cw * i + 'px;width:' + cw + 'px;bottom:' + u * .9 + 'px;justify-content:center;gap:' + u * (v ? .4 : .8) + 'px' + (v ? ';flex-direction:column' : '') + '"><span class="zkpl">' + g.c + ' 班</span><small style="font-size:' + u * 1.95 + 'px">' + (ok ? g.S.bf + ' ➜ ' + g.S.nw + ' 分' : g.S ? '第一次做，還不能比' : hm0 ? '沒有人練習' : '還沒玩過') + '</small></div>' +
        (ok ? '<div class="zkLn zknu" style="' + (v ? 'left:' + cw * i + 'px;width:' + cw + 'px;justify-content:center;top:' + (Y(g.S.nw) - rh * .5 - u * 5.9) : 'left:' + (cx + rw * .75 + u * .6) + 'px;top:' + (Math.min(Y(g.S.nw), Y(g.S.bf)) - u * 3.2)) + 'px;transition-delay:' + (win(g) ? .3 : 0) + 's"><span class="zkpi" style="--c:' + c + '">' + (win(g) ? im('crown') : '') + '<b style="font-size:' + u * (v ? 4 : 4.6) + 'px">' + (d(g) > 0 ? '＋' : d(g) < 0 ? '－' : '') + Math.abs(d(g)) + '</b><small>分</small></span></div>' : '');
    }).join('');
    if (!v) [].forEach.call(e.querySelectorAll('.zknu'), function (o) { var r = o.offsetLeft + o.offsetWidth - (W - u * .9); if (r > 0) o.style.left = o.offsetLeft - r + 'px'; });   /* 最右邊那一班的牌子不可以超出畫面 */
    var rk = TD + 'b/rocket.webp', me = AN = { off: 0 }; pics([rk], function () {
      if (me.off) return; var DUR = 3600; film(e, DUR, function (c, w, h, t) {
        G.forEach(function (g, i) {
          if (!g.S || !g.S.np) return; var cx = cw * (i + .5) - ox, cc = ccol(g.c), a = Y(g.S.bf), b = Y(g.S.nw), p = eio((t - 500 - i * 110) / 2100), sh = t < 900 ? Math.sin(t / 23 + i) * u * .12 : Math.sin(t / 60 + i) * u * .05, y = a + (b - a) * p, fl = t < 400 ? t / 400 : p < 1 ? 1 : Math.max(.35, 1 - (t - 2700) / 900), R = PX[rk];
          c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = u * .18; c.setLineDash([u * .8, u * .7]); c.beginPath(); c.moveTo(cx - rw * 1.5, a); c.lineTo(cx + rw * 1.5, a); c.stroke(); c.setLineDash([]);
          c.globalCompositeOperation = 'lighter'; var bt = y + rh * .36, ed = Math.max(bt + u * 2, a + rh * .5), q = c.createLinearGradient(0, bt, 0, ed + u * 2); q.addColorStop(0, rgba(cc, .8 * fl)); q.addColorStop(1, rgba(cc, 0)); c.fillStyle = q; c.beginPath(); c.moveTo(cx - rw * .2, bt); c.lineTo(cx + rw * .2, bt); c.lineTo(cx + rw * .62, ed + u * 2); c.lineTo(cx - rw * .62, ed + u * 2); c.fill();
          for (var k = 0; k < 14; k++) { var f = (t / 420 + k / 14 + i * .13) % 1, r = u * (1.5 - f) * (.5 + .5 * fl); glow(c, cx + Math.sin(k * 7.1 + t / 90) * u * .5 * f, bt + f * u * 5 * fl, Math.max(.5, r), k % 2 ? '#FFB04A' : '#FFF1B8', (1 - f) * .75 * fl); }
          glow(c, cx, y, rh * .7, cc, .32); c.globalCompositeOperation = 'source-over'; if (R && R.naturalWidth) c.drawImage(R, cx - rw / 2 + sh, y - rh * .5, rw, rh);
          if (g.S && g.S.np && win(g) && t > DUR - 500) { c.globalCompositeOperation = 'lighter'; glow(c, cx, y, rh, '#FFF3C0', .3 * Math.min(1, (t - DUR + 500) / 450)); c.globalCompositeOperation = 'source-over'; }
        });
      });
    });
  }
  /* ── 個人 ── */
  function face(id, cl) { var q = DATA.eqs && DATA.eqs[id], ok = q && /^[bg]\d{2}$/.test(q[0] || ''), n = +id.slice(3) || 1, d = (n % 2 ? 'b' : 'g') + p2(1 + (n * 7 + gOf(id)) % 40); return '<img class="zkph' + (cl || '') + '" src="' + (ok ? hEqI(q[0]) : '../rpg/chars/' + d + '.jpg') + '" alt="" loading="lazy">'; }
  function nmx(id) { return '<span style="color:' + ccol(id.slice(0, 3)) + '">' + id.slice(3) + '</span> ' + (esc(nm(id)) || '號'); }
  function vMe(e, s) {
    var L = mets(s), A = L.slice(0, 5), B = L.slice(5), v = BOX.classList.contains('zkv'), n = Math.max(v ? 7 : 8, Math.ceil(B.length / (v ? 3 : 2)));
    e.innerHTML = '<div class="zkP"><div class="zkP5">' + A.map(function (o, i) { return '<button class="zkpw" data-zk="st:' + o.id + '" style="--w:' + Math.max(8, o.eff) + '%;--d:' + (i * .13) + 's"><i><em></em></i>' + (o.rk < 4 ? im('m' + o.rk, 'zkmd') : '<span class="zkrk">' + o.rk + '</span>') + face(o.id) + '<span class="zkpn"><b>' + nmx(o.id) + '</b><small>' + mn(o.sec) + ' 分鐘・' + o.q + ' 題</small></span><span class="zkpv">' + o.eff + '</span></button>'; }).join('') + '</div>' +
      (B.length ? '<div class="zkPr" style="--n:' + n + '">' + B.map(function (o) { return '<button data-zk="st:' + o.id + '"><em>' + o.rk + '</em><span>' + nmx(o.id) + '</span><b>' + o.eff + '</b></button>'; }).join('') + '</div>' : '') + '</div>';
  }
  function vMeUp(e, s) {
    var L = mets(s), P = L.filter(function (o) { return o.d != null; }).sort(function (a, b) { return b.d - a.d || b.nw - a.nw || (a.id < b.id ? -1 : 1); }), A = P.filter(function (o) { return o.d >= 5; }).slice(0, 5), v = BOX.classList.contains('zkv'), F1 = L.filter(function (o) { return o.d == null; });
    if (!P.length) { e.innerHTML = '<div class="zklo">' + im('rocket') + '<b>大家都是第一次做這個主題，還不能比</b>下一次再做同一個主題，就看得到進步多少</div>'; return; }
    var mi = A.length ? Math.min.apply(0, A.map(function (o) { return o.bf; })) : 0, mx = A.length ? Math.max.apply(0, A.map(function (o) { return o.nw; })) : 1, sp = Math.max(20, mx - mi), pc = function (q) { return 27 + (q - mi) / sp * 42; }, bt = function (o, t) { return '<button data-zk="st:' + o.id + '">' + nmx(o.id) + (t ? ' <b>' + t + '</b>' : '') + '</button>'; };
    var X = P.filter(function (o) { return o.d >= 5 && A.indexOf(o) < 0; }), E = P.filter(function (o) { return o.d > -5 && o.d < 5; }), Z = P.filter(function (o) { return o.d <= -5; }), gp = function (c, t, Q, f) { return Q.length ? '<div style="--c:' + c + '"><p><em>' + t + ' ' + Q.length + ' 人</em>' + Q.map(function (o) { return bt(o, f ? f(o) : ''); }).join('') + '</p></div>' : ''; }, sg = function (o) { return (o.d > 0 ? '＋' : o.d < 0 ? '－' : '') + Math.abs(o.d); };
    e.innerHTML = '<div class="zkP">' + (A.length ? '<div class="zkR5">' + A.map(function (o, i) { var a = pc(o.bf), b = pc(o.nw); return '<button class="zkrc" data-zk="st:' + o.id + '" style="--a:' + a.toFixed(1) + '%;--h:' + (b - a).toFixed(1) + '%;--d:' + (i * .15) + 's"><span class="zkrb"></span><span class="zkrh">' + face(o.id) + '</span><span class="zkrd2">＋' + o.d + '</span><span class="zkrn"><em style="color:' + ccol(o.id.slice(0, 3)) + '">' + o.id.slice(3) + '</em><span>' + (esc(nm(o.id)) || '號') + '</span><small>' + o.bf + ' ➜ ' + o.nw + '</small></span></button>'; }).join('') + '</div>' : '') +
      '<div class="zkgp">' + gp('#6CFFB9', A.length ? '也進步了' : '進步了', X, sg) + gp('#8FC7FF', '跟以前差不多', E, sg) + gp('#FFB25E', '這一次低一點，可以幫他', Z, sg) + gp('#AEB8EE', '第一次做，還不能比', F1) + '</div></div>'; var q = e.querySelector('.zkgp'), z = 1; while (q.scrollHeight > q.clientHeight + 1 && z > .8) { z -= .04; q.style.setProperty('--z', z.toFixed(2)); }
  }
  /* ══ 一位學生 ══ */
  function half(k) {
    var id = S.id, c = id.slice(0, 3), L = sess(k, c), s = null, o = null, i; for (i = 0; i < L.length; i++) { o = mets(L[i]).filter(function (x) { return x.id === id; })[0]; if (o) { s = L[i]; break; } }
    var h = '<div class="zkH' + (k === 'home' ? ' zkh2' : '') + '"><div class="zkHt">' + im(k === 'live' ? 'bolt' : 'home') + '最近一次' + (k === 'live' ? '現場任務' : '在家學習') + (s ? '<small>' + (k === 'live' ? dOf(s.t0) + hm(s.t0) : dOf(s.a) + '放學以後') + '</small>' : '') + '</div>';
    if (!s) return h + '<div class="zkno1">' + im(k === 'live' ? 'bolt' : 'home') + '<b>還沒有' + (k === 'live' ? '現場任務' : '在家學習') + '的成績</b></div></div>';
    var nmz = k === 'live' ? s.name : s.R.filter(function (r) { return r.id === id; }).map(function (r) { return tn(r.name || r.set); }).filter(function (x, j, a) { return a.indexOf(x) === j; }).join('、'), C = 2 * Math.PI * 50, col = o.eff >= 80 ? '#6CFFB9' : o.eff >= 60 ? '#FFD54A' : '#FFB25E';
    return h + '<p class="zkHn">' + esc(nmz) + '</p><div class="zkH2"><div><em>認真</em><span class="zkrg"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="' + col + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (C * o.eff / 100).toFixed(1) + ' 400" transform="rotate(-90 60 60)"/></svg><b>' + o.eff + '</b></span><small>全班第 ' + o.rk + ' 名（' + mets(s).length + ' 人）</small></div>' +
      '<div><em>進步（跟自己比）</em>' + (o.d == null ? '<span class="zkup zkn1">第一次做<br>還不能比</span>' : '<span class="zkup ' + (o.d >= 5 ? 'zkgn' : o.d <= -5 ? 'zkor' : 'zkbl') + '">' + (o.d > 0 ? '＋' : o.d < 0 ? '－' : '') + Math.abs(o.d) + '</span><small>以前 ' + o.bf + ' ➜ 這一次 ' + o.nw + '</small>') + '</div></div>' +
      '<div class="zkH5"><span><b>' + (o.acc == null ? '—' : rnd(o.acc) + '<u>分</u>') + '</b>平均</span><span><b>' + o.q + '<u>題</u></b>做了</span><span><b>' + mn(o.sec) + '<u>分</u></b>時間</span><span><b>' + (o.a == null ? '—' : o.a + '<u>%</u>') + '</b>看完才按</span><span><b>' + (o.a == null ? '—' : !o.W ? '沒有錯' : o.b + '<u>%</u>') + '</b>錯了會改</span></div></div>';
  }
  function pStu() {
    var id = S.id, c = id.slice(0, 3), A = seats(c).map(function (x) { return x[0]; }), i = A.indexOf(id), nb = function (j, t) { return '<button class="zkb" data-zk="sn:' + (A[j] || '') + '"' + (A[j] ? '' : ' disabled') + '>' + (A[j] ? (t < 0 ? '◀ ' : '') + A[j].slice(3) + ' 號' + (t > 0 ? ' ▶' : '') : t < 0 ? '◀' : '▶') + '</button>'; };
    return '<div class="zkhd"><button class="zkb zksq" data-zk="bk" aria-label="上一頁" title="上一頁">⬅</button><span class="zkwho">' + face(id) + '<span class="zktag" style="--c:' + ccol(c) + '">' + id + '</span><b>' + (esc(nm(id)) || '') + '</b></span><span style="flex:1"></span>' + nb(i - 1, -1) + nb(i + 1, 1) + '<button class="zkb zkgo" data-zk="pr">' + im('compass') + '全部的紀錄</button></div><div class="zktwo">' + half('live') + half('home') + '</div>';
  }
  /* ══ 怎麼算 ══ */
  function how() {
    var hm1 = S.k === 'home', h; if (S.m === 'up') h = '<h4>' + im('rocket').replace('<img', '<img style="width:1.5em"') + '進步怎麼算？<button class="zkb" data-zk="hx">✕ 關閉</button></h4><p>這一次的分數 － <b style="color:#FFE08A">自己以前</b>的平均（最近 3 次）</p><p class="zkft">・只比同一個主題，只跟自己比。' + (S.w === 'gr' ? '每一班也是跟自己班以前比。' : '') + '<br>・多 5 分以上 ＝ 進步；差 5 分以內 ＝ 差不多。<br>・第一次做這個主題 ＝ 還不能比。</p>';
    else if (hm1 && S.w === 'gr') h = '<h4>' + im('fire').replace('<img', '<img style="width:1.5em"') + '哪一班最認真？怎麼算？<button class="zkb" data-zk="hx">✕ 關閉</button></h4><p>全班在家練習的時間加起來 ÷ 全班人數 ＝ 平均一個人幾分鐘</p><p class="zkft">・沒有練習的人也算進去（算 0 分鐘）。<br>・只算放學以後到早上 8 點、六日、放假。<br>・400 課後班不跟別班比。</p>';
    else h = '<h4>' + im('fire').replace('<img', '<img style="width:1.5em"') + '認真度怎麼算？（滿分 100）<button class="zkb" data-zk="hx">✕ 關閉</button></h4><div class="zkhq">' + [['timer', '練習的時間', 60, '#4DD8FF'], ['note', '做了幾題', 30, '#FFD54A'], ['eyes', '看完題目才按（90% 以上）', 5, '#6CFFB9'], ['pencil', '答錯了會改（90% 以上）', 5, '#FF8FC7']].map(function (x) { return '<div>' + im(x[0]) + '<span>' + x[1] + '</span><i style="--w:' + Math.max(6, x[2] / 60 * 100) + '%;--c:' + x[3] + '"></i><b>' + x[2] + ' 分</b></div>'; }).join('') + '</div><p class="zkft">・時間、題數：跟全班最認真的前 10% 一樣多 ＝ 滿分。做得快、題數多的人，時間也算滿。<br>・太快亂按的題目不算。' + (S.w === 'gr' ? '<br>・一班的分數 ＝ 全班平均；每一班都看同一個主題的最近一次。400 課後班不跟別班比。' : hm1 && S.w === 'cls' ? '<br>・中間的大圈 ＝ 全班有幾 % 的人在家練習了。' : '') + '</p>';
    var e = D.createElement('div'); e.className = 'zkhow'; e.innerHTML = '<div class="zkhw">' + h + '</div>'; BOX.appendChild(e);
  }
  function hx() { var e = BOX.querySelector('.zkhow'); if (e) e.parentNode.removeChild(e); }
  /* ══ 更新、現場任務結束直接過來（?go=last&cls=409&t0=…） ══ */
  function rf(b) { if (b) { b.disabled = true; b.style.opacity = .5; } post({ a: 'teacher', pw: PW }).then(function (j) { if (j && !j.err) { load(j); say('更新好了'); } }, function () { if (b) b.disabled = false; say('連不到，請檢查網路'); }); }
  function hgo() {
    if (!HGO) return false; var s = liveS(HGO.c).filter(function (x) { return !HGO.t0 || x.t1 >= HGO.t0 - 6e4; })[0]; grade0(gOf(HGO.c)); S.c = HGO.c;
    if (s) { HIS = [{ pg: 'home' }]; S.pg = 'last'; S.k = 'live'; S.i = liveS(HGO.c).indexOf(s); S.w = 'cls'; S.m = 'eff'; HGO = null; paint(); return true; }
    if (HGO.n++ < 5) { clearTimeout(WAIT); WAIT = setTimeout(function () { if (HGO) post({ a: 'teacher', pw: PW }).then(load); }, 6000); paint(); say(cn(HGO.c) + '的成績還在路上…'); return true; } HGO = null; paint(); return true;
  }
  function fresh() {   /* 新的成績進來了 */
    CA = {}; LS = {}; HS = {}; STK = null; if (!DATA) return; var g = S.c ? gOf(S.c) : 0;
    if (!S.c) { var z = null; [3, 4].forEach(function (q) { (SC.CLASSES[q] || []).forEach(function (c) { var x = liveS(c)[0]; if (x && (!z || x.t1 > z.t1)) z = x; }); }); S.c = z ? z.c : ls('zkcl') || '304'; if ((SC.CLASSES[gOf(S.c)] || []).indexOf(S.c) < 0) S.c = '304'; g = gOf(S.c); }
    if (F.g !== g) grade0(g); if (hgo()) return; paint();
  }
  function off() { stop(); BOX.hidden = true; H.classList.remove('zkfull', 'zkp', 'zkt'); HIS = []; S.pg = 'home'; S.see = 0; S.c = ''; }
  /* ══ 按鈕 ══ */
  function hit(k, b) {
    var a = k.split(':'), x = a[0], v = a[1];
    if (x === 'g') { grade0(+v); S.c = best(+v); S.i = 0; ls('zkcl', S.c); if (S.pg === 'pane') { paint(); return; } return paint(); }
    if (x === 'c') { setC(v); S.i = 0; return paint(); }
    if (x === 'l') return go('last', { k: v, w: a[2], m: 'eff', i: 0 });
    if (x === 'cl') { setC(v); if (a[2] === 'u') return fn('u'); return go('last', { k: a[2], w: 'cls', m: 'eff', i: 0 }); }
    if (x === 'k') { S.k = v; S.i = 0; return paint(); } if (x === 'w') { S.w = v; return paint(); } if (x === 'm') { S.m = v; return paint(); } if (x === 'i') { S.i = Math.max(0, S.i + +v); return paint(); }
    if (x === 'see') { S.see = 1; return stage(); } if (x === 're') return stage(); if (x === 'how') return how(); if (x === 'hx') return hx();
    if (x === 'st') { var c = v.slice(0, 3); grade0(gOf(c)); return go('stu', { id: v, c: c, i: 0 }); } if (x === 'sn') { S.id = v; return paint(); }
    if (x === 'pr') { perAll(); person(S.id); return; }
    if (x === 'all') { var s = cur(), T = sTasks(ALL.filter(function (r) { return r.cls === s.c && r.set === s.set; })), o = T.filter(function (y) { return y.t1 >= s.t0 && y.t0 <= s.t1 && y.R[0].src !== 'home'; })[0]; if (o) { SQ.T = SQ.T || {}; SQ.T[o.k] = o; sOpen(o.k); } return; }
    if (x === 'tk') { var t = FTK[+v]; if (t) { var w = t.R[0].src === 'home' ? [] : liveS(t.cls), j = -1; w.some(function (y, n) { if (y.set === t.set && y.t0 <= t.t1 && y.t1 >= t.t0) { j = n; return true; } return false; }); if (j >= 0) { setC(t.cls); go('last', { k: 'live', w: 'cls', m: 'eff', i: j }); } else { SQ.T = SQ.T || {}; SQ.T[t.k] = t; sOpen(t.k); } } return; }
    if (x === 'f') return fn(v); if (x === 'more') return go('more'); if (x === 'bk') return S.pg === 'pane' ? home0() : back(); if (x === 'tl') { H.classList.toggle('zkt'); return; } if (x === 'rf') return rf(b);
    if (x === 'qx') { S.q = ''; var i = BOX.querySelector('#zkq'); i.value = ''; i.focus(); return find(); }
  }
  function init() {
    BOX = D.createElement('div'); BOX.id = 'zk'; BOX.hidden = true; D.body.appendChild(BOX);
    BOX.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-zk]'); if (e.target.classList && e.target.classList.contains('zkhow')) return hx(); if (!b || b.disabled) return; e.preventDefault(); e.stopPropagation(); hit(b.getAttribute('data-zk'), b); });
    BOX.addEventListener('keydown', function (e) { var b = e.target; if ((e.key === 'Enter' || e.key === ' ') && b.getAttribute && b.getAttribute('role') === 'button') { e.preventDefault(); hit(b.getAttribute('data-zk'), b); } else if (e.key === 'Enter' && b.id === 'zkq') { var o = BOX.querySelector('#zkbd .zkst button,#zkbd .zkrs button'); if (o && S.q) hit(o.getAttribute('data-zk'), o); } else if (e.key === 'Escape' && b.id === 'zkq') hit('qx'); });
    BOX.addEventListener('input', function (e) { if (e.target.id === 'zkq') { S.q = e.target.value; find(); } });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && BOX.querySelector('.zkhow')) hx(); });
    var tm = 0, lw = 0, lh = 0; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(function () { if (!BOX.hidden && (innerWidth !== lw || Math.abs(innerHeight - lh) > 90 || D.activeElement.id !== 'zkq')) { lw = innerWidth; lh = innerHeight; paint(); } }, 160); });
    var old = window.load; window.load = function (j) { if (window.GOL) window.GOL = null; old(j); fresh(); }; if (window.GOL) { window.GOL.done = 1; clearTimeout(window.GOL.tm); window.GOL = null; var md = D.getElementById('modal'); if (md) md.classList.remove('on'); }
    fit(); if (DATA) fresh(); else H.classList.add('zkr');
    window.ZKB = { S: S, go: go, hit: hit, sess: sess, mets: mets, sum: sum, grade: grade, per: per, tn: tn, FN: FN, GP: GP, end: function () { if (AN && AN.end) AN.end(); }, at: function (t) { if (AN && AN.at) AN.at(t); }, still: function (x) { NOANIM = !!x; } };
  }
  init();
})();
