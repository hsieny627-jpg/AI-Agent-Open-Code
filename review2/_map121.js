/* review2/_map121.js — 2026-12-16 第一百二十一次：🗺 任務 地圖（R2M）。只寫 ES5。放 在 大廳 index.html、how.html、story.html。
 * 老師：「幫助 學生 秒懂 任務 進行 的 整體 地圖：現在 要 點 什麼、現在 要 學 什麼。做完 現在 的 任務，立刻 解鎖 下一個 任務 的 按鈕。」
 * 一步 一步：（🧪 pp 班 才 有：📝 前測）➜ ① 🎬 看懂 短文 ➜ ② ✍️ 寫 短文 ➜ ③ 🏅 背 短文 ➜ ④ 🎮 複習＋25 題 ➜ ⑤ 😊 問卷 ➜ ⑥ 🚀 進階 第二篇
 * 「做完 了 沒」全部 從 原本 就 有 的 紀錄 算（不 另外 存 一份）：
 *   how ＝ r2how_seen 或 已經 寫過 短文；st ＝ r2st:號碼（Firebase r2d/號碼）；rc ＝ r2rc:號碼.d1 或 按 了〔⏭ 下次 再 背〕或 沒有 麥克風；
 *   x25 ＝ r2x:號碼（Firebase r2x）；q ＝ rt 班 r2rt:號碼（Firebase r2rt）／pp 班 r2t2:post:號碼；adv ＝ 送出 第 2 篇（r2stn:號碼 ≧ 2；Firebase r2d 有 2 筆）。
 * ➜ 12/16 已經 寫完 短文 的 學生（410）不用 重來，地圖 直接 停 在 他 的 下一步。
 * 老師 電腦（t25ok）／量測（__R2OPEN）＝ 全部 解鎖、大廳 原本 的 按鈕 都 留著。 */
(function () {
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var me = function () { var id = window.SCID; if (!/^\d{5}$/.test(String(id || ''))) { try { id = JSON.parse(ls('score_id_g4') || '""'); } catch (e) { id = ls('score_id_g4') || ''; } } return /^4\d{4}$/.test(String(id || '')) ? String(id) : ''; };
  var tch = function () { try { if (window.__R2STU) return false; return !!window.__R2OPEN || +localStorage.getItem('t25ok') > Date.now(); } catch (e) { return false; } };
  var mic = function () { try { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); } catch (e) { return false; } };
  var pp = function () { return window.R2MODE === 'pp'; };
  var j = function (k) { try { return JSON.parse(ls(k) || '{}') || {}; } catch (e) { return {}; } };
  function st(id) { var s = {}; if (!id) return s;
    s.st = !!(ls('r2st:' + id) || ls('r2my:' + id));
    s.pre = (!!ls('r2t2:pre:' + id) || s.st) && !needRe(id);
    s.how = ls('r2how_seen') === '1' || s.st;
    s.rc = !!j('r2rc:' + id).d1 || !!ls('r2m_skip:' + id) || !mic();
    s.x25 = !!ls('r2x:' + id);
    s.q = !!(pp() ? ls('r2t2:post:' + id) : ls('r2rt:' + id));
    s.adv = +(ls('r2stn:' + id) || 0) >= 2;
    s.q2 = !!ls('r2t2:post2:' + id);
    s.my = !!ls('r2say:' + id);
    /* 2026-12-28（老師訊息 128）🎯 學習計畫單：a 寫了（或已經後測過）＝ 這一格完成；第一次後測、第二次後測那兩格，要連計畫單的後面兩段也寫完才算完成 */
    s.plan = !plOn(id) || !!ls('r2pl:a:' + id) || !!ls('r2t2:post:' + id); if (plDue(id) === 'b') s.q = false; if (plDue(id) === 'c') s.q2 = false;
    return s; }
  function plOn(id) { return !!(window.R2PLG && pp() && R2PLG.on(id)); }
  function plDue(id) { return plOn(id) ? R2PLG.due(id) : ''; }
  /* ══ 2026-12-24 第一百四十九次（老師：四年二班 主要 兩人 一台、少數 一人 一台；全部 自動 引導）══
   * 👥 老師 設「兩人 一台」的 班：登入 以後 馬上 問「第二位 同學 是 幾號？」（以前 到 寫 短文 才 問 ➜ 第二位 看完 教學 動畫 才 做 前測，前測 就 不準 了）。
   *   沒有 第二位 ＝〔🙋 我 自己 一台 平板〕。記 在 這 台 今天（localStorage r2pair ＝ {a,b,d}；b ＝ '' ＝ 自己 一台）。
   *   兩個 人 都 要 做完 才 算 做完 一格：前測／後測 ids=a,b 輪流；短文 不 再 問 第二位；🏅 背 一個 一個 來（secret.html&as=號碼）；25 題 兩個 人 輪流 答、各 記 一筆。 */
  /* ══ 2026-12-27 老師（訊息 89、91）：402 班「前測只重做聽、讀 7 題」（題目完全不同；test.html?f=re）、「寫完第一篇 ➜ 先後測，做完的人再寫第二篇」══
   * 老師沒有另外按 ＝ 照這裡的 DEF；老師在老師專區〔🔓 每 一班 開放〕③④ 按了 ＝ 照老師按的（rooms/9000/r2adv/班 ＝ 'q' 先後測｜'p' 先後測，25 題放最後｜'2' 先第二篇；rooms/9000/r2re/班 ＝ '0' 不重做｜時間（毫秒）＝ 那個時間以前做的前測要重做）。
   * 402：12/27 00:00 以前做的前測要重做（12/24 大部分兩人一台）；12/27 以後才第一次做前測的人（自己一台）不用。⚠ _open116.js 有一份一樣的 DEF（_verify_150r.js 會比）。 */
  /* 2026-12-28（老師訊息 127）：💬 說說我的想法（學生回饋 Review 2，mysay.html）＝ 第一次後測做完的下一步。老師專區⑤ 一班一班開：rooms/9000/r2sayon/班 ＝ '1'｜'0'；沒按過 ＝ 照 DEF.say（402 開）。_open116.js 有一份一樣的 DEF */
  var DEF = { adv: { '402': 'q' }, re: { '402': 1798300800000 }, say: { '402': 1 }, plan: { '402': 1 } };   /* plan ＝ 🎯 學習計畫單（數位）哪一班要寫；_plan128.js、_open116.js 有一份一樣的 */
  function sayConf() { if (window.__R2SY) return window.__R2SY; try { return JSON.parse(ls('r2sy') || '{}') || {}; } catch (e) { return {}; } }
  function sayOn(id) { var c = String(id || '').slice(0, 3), v = sayConf()[c]; return !!c && (v == null || v === '' ? !!DEF.say[c] : String(v) === '1'); }
  function reConf() { if (window.__R2RE) return window.__R2RE; try { return JSON.parse(ls('r2re') || '{}') || {}; } catch (e) { return {}; } }
  function reCut(id) { var c = String(id).slice(0, 3), v = reConf()[c]; return v == null || v === '' ? DEF.re[c] || 0 : +v || 0; }
  function needRe(id) { var c = pp() && id ? reCut(id) : 0, p; if (!c || ls('r2t2:re:' + id) || ls('r2t2:post:' + id)) return false; p = j('r2t2:pre:' + id); return !!p.t && p.t < c; }
  var day = function () { var d = new Date(Date.now() + 8 * 36e5); return d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate(); };
  function pairGet(id) { id = id || me(); var o = null; try { o = JSON.parse(ls('r2pair') || 'null'); } catch (e) { } return o && o.a === id && o.d === day() ? o : null; }
  function pairSet(id, b) { ls('r2pair', JSON.stringify({ a: id, b: b || '', d: day() })); }
  function pairClr() { try { localStorage.removeItem('r2pair'); } catch (e) { } }
  function ids(id) { id = id || me(); if (!id) return []; var o = !tch() && tmode0(id) === 2 ? pairGet(id) : null; return o && o.b ? [id, o.b] : [id]; }
  function needPair(id) { return !tch() && !!id && tmode0(id) === 2 && !pairGet(id); }
  function st2(id) { var I = ids(id), s = st(I[0]); s.how = s.how || half(I); if (I.length < 2) return s; var t = st(I[1]); ['st', 'pre', 'plan', 'rc', 'x25', 'q', 'my', 'adv', 'q2'].forEach(function (k) { s[k] = s[k] && t[k]; }); s.how = s.how || t.how; return s; }
  /* ══ 2026-12-26 第一百五十次（老師：402 班 12/28 早上 8:30 要用；用 402 班真的進度彩排抓到的）══
   * 換一台平板登入 ＝ 這台沒有紀錄。以前地圖馬上叫學生「先做前測」（其實做過了，按進去才說「已經做過」）；寫到一半的短文也要再看一次 3 分鐘的動畫。
   * 現在：登入、選好第二位以後，先問雲端「上次做到哪裡」（前測、後測、短文、背、25 題、寫到一半的短文），問到以前寫「🔎 正在找…」，最多 3 秒；同一個分頁問過 ＝ 不再等（背後更新）。 */
  var LD = {}, HALF = {}, HP = {};
  function pk(I) { return I.slice().sort().join('_'); }
  function ses(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
  /* 最後一次寫完短文的時間；草稿比「每一個人最後寫完的時間」都舊 ＝ 過期（例：自己一台寫到一半，後來跟同學一起寫完了）*/
  function doneAt(id) { return Math.max(+(ls('r2stt:' + id) || 0), +(ls('r2st:' + id) || 0)); }
  function fresh(I, t) { return !!t && !I.every(function (x) { return doneAt(x) > t; }); }
  function half(I) { I = I || ids(); if (!I.length) return false; var k = pk(I), t = Math.max(+HALF[k] || 0, +ses('r2hf:' + k) || 0), h = String(ses('r2half') || '').split('|'); if (h[0] === k) t = Math.max(t, +h[1] || 0); try { t = Math.max(t, +JSON.parse(ls('r2s:' + k.replace('_', '+')) || '{}').t || 0); } catch (e) { } return fresh(I, t) ? t : 0; }
  function busy(id) { if (tch() || !id || !window.LIVE_DB || !window.fetch) return false; var I = ids(id); for (var i = 0; i < I.length; i++) if (!LD[I[i]]) return true; return !LD['s:' + pk(I)]; }
  /* 問完（或 3 秒到了）才算知道 */
  function ask(k, n) { var left = n, fin = function () { if (LD[k]) return; LD[k] = 1; ses('r2ld:' + k, '1'); last = ''; if (document.getElementById('lobby')) render(); }; if (ses('r2ld:' + k)) LD[k] = 1; setTimeout(fin, 3000); return function () { if (--left <= 0) fin(); }; }
  /* 這一對（或自己一台）有沒有寫到一半的短文；自己一台 ＝ 上次兩個人一起寫到一半的也算（_resume.js 會問要不要自己接著寫）*/
  function syncHalf(id) { var I = ids(id), k = pk(I); if (!id || tch() || asked['s:' + k] || !window.LIVE_DB || !window.fetch) return; asked['s:' + k] = 1; var done = ask('s:' + k, 1);
    try { fetch(window.LIVE_DB + '/rooms/9' + id.slice(0, 3) + '/r2s.json?shallow=true', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { v = v || {}; var C = v[k] ? [k] : I.length === 1 ? Object.keys(v).filter(function (x) { return x.split('_').indexOf(I[0]) >= 0; }) : [], n = C.length; if (!n) return done();
      C.forEach(function (x) { fetch(window.LIVE_DB + '/rooms/9' + id.slice(0, 3) + '/r2s/' + x + '/t.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (t) { HALF[k] = Math.max(+HALF[k] || 0, +t || 0); ses('r2hf:' + k, String(HALF[k]));   /* 登入以後這一頁會重新整理一次 ➜ 要記在分頁裡 */ if (!--n) done(); }, function () { if (!--n) done(); }); }); }, done); } catch (e) { done(); } }
  function rcWho(id) { var I = ids(id); for (var i = 0; i < I.length; i++) if (!st(I[i]).rc) return I[i]; return I[0]; }
  function steps(id) { var L = [], Q2 = ids(id), ID2 = Q2.join(','), P2 = Q2.length > 1, rw = P2 ? rcWho(id) : '', hf = id && half(Q2) ? '接著上次寫的' : '', sd = hf && st2(id).st;
    var RQ = Q2.filter(needRe);
    if (pp()) L.push(RQ.length ? { k: 'pre', w: '自己一個人做，照自己會的答', ic: '📝', t: '前測：聽、讀', s: '新題目 7 題，約 3 分鐘', go: 'test.html?f=re&back=2&ids=' + RQ.join(',') } : { k: 'pre', w: '不會 沒關係，照 自己 會 的 答', ic: '📝', t: '前測', s: '先 看看 我 會 多少', go: 'test.html?f=pre&back=2&ids=' + ID2 });
    /* 2026-12-28（老師訊息 128：「登入後第一步必須以數位方式完成數位計畫學習單」）*/
    if (id && plOn(id)) L.push({ k: 'plan', w: '沒有對錯，選自己真的做得到的', ic: '🎯', t: '學習計畫單', s: '看分數 ➜ 訂目標 ➜ 選方法，約 3 分鐘', go: 'plan.html?back=1&ids=' + ID2 });
    L.push({ k: 'how', w: '看懂 6 句 的 意思：名字、顏色、喜歡 的 東西、會 做 的 事', ic: '🎬', t: '看懂 短文', s: '3 分鐘 學會 造句', go: 'how.html' });
    L.push({ k: 'st', w: '大寫 開頭、字 和 字 空 一格、句點；唸 清楚', ic: '✍️', t: '寫 我 的 短文', s: '打字＋錄音 ➜ 寵物 照片', go: 'story.html?pre=1', wt: sd ? '' : hf });
    L.push({ k: 'rc', w: '不 看 英文，看 照片 說 出 我 的 短文', ic: '🏅', t: '背 我 的 短文', s: '看 照片 說 出來', go: 'secret.html?g=13' + (P2 ? '&as=' + rw : ''), skip: 1, wt: P2 ? (rw === Q2[1] ? '🅱 ' : '🅰 ') + rw : '' });
    L.push({ k: 'x25', w: 'He／She、likes 的 s、can 後面 不 加 s', ic: '🎮', t: '複習＋25 題', s: '用 我 的 短文 複習 ➜ 闖關', go: 'how.html?my=1&to=25', wt: window.L34RUN && L34RUN() ? '從 第 ' + L34RUN() + ' 題 繼續' : '' });
    /* 2026-12-18 第一百二十五次（老師：先 進階，再 後測）：開 前後測 的 班（pp）＝ 🚀 第二篇 ➜ 😊 後測＋問卷（全部 學完 才 測，後測 才 量得到 進階 的 學習）；只 做 回顧 問卷 的 班 照舊 */
    var Q = pp() ? { k: 'q', w: '看看 自己 進步 多少', ic: '😊', t: '後測＋問卷', s: '看看 我 進步 多少', go: 'test.html?f=post&back=2&ids=' + ID2 }
      : { k: 'q', w: '說 出 自己 真的 的 感覺', ic: '😊', t: '問卷', s: '2 分鐘，沒有 對 錯', go: 'retro.html?back=1&id=' + id };
    var PB = Q2.filter(function (x) { return plDue(x) === 'b'; }), PC = Q2.filter(function (x) { return plDue(x) === 'c'; }), qd = function (x) { return !!ls('r2t2:post:' + x); };
    if (PB.length && Q2.every(qd)) Q = { k: 'q', w: '看分數，想一想哪個方法最有用', ic: '🎯', t: '我學會了嗎？', s: '看看自己進步多少，約 2 分鐘', go: 'plan.html?back=1&ids=' + PB.join(',') };
    var A = { k: 'adv', w: '用 新 的 字，再 寫 一篇 更 棒 的', ic: '🚀', t: '進階：第二篇', s: '換 新 寵物＋✨ 新 字', go: 'story.html?pre=1&adv=1', wt: sd ? hf : '' };
    /* 2026-12-18 第一百二十七次（老師：第 5 步 ＝ 進階：第二篇、第 6 步 才 是 問卷；每 一班 都 一樣）*/
    /* 2026-12-26 第一百五十次：老師可以一班一班決定（老師專區〔🔓 每 一班 開放〕③，rooms/9000/r2adv/班 ＝ 'q'）：先後測，第二篇給做完的人選做；沒設 ＝ 照舊 */
    /* 2026-12-27 老師（訊息 92）：「第二篇必須要做……第二篇要算[作業成績]。第二篇做完的學生，請務必做第二次完全不同題目的後測」
     *   先後測的班：第一篇 ➜ 背 ➜ 25 題 ➜ 第一次後測＋問卷 ➜ 🚀 第二篇（📒 作業成績，必做）➜ 🏆 第二次後測（test.html?f=post2）。
     *   'p' ＝ 時間不夠的時候：第一篇 ➜ 馬上第一次後測，背和 25 題放到最後（回家做）。 */
    var MY = id && sayOn(id) ? { k: 'my', w: '沒有對錯，說出真心話', ic: '💬', t: '說說我的想法', s: '老師想聽你說，約 6 分鐘', go: 'mysay.html?back=1&ids=' + ID2 } : null;
    if (advLast(id)) { A.t = '第二篇'; A.hw = 1; A.s = '📒 算作業成績，每個人都要寫'; A.w = '換一隻新的寵物，用新的字，自己寫、自己唸'; Q.t = pp() && Q.ic !== '🎯' ? '第一次後測＋問卷' : Q.t; L.push(Q); if (MY) L.push(MY); L.push(A);
      if (PC.length && Q2.every(function (x) { return !!ls('r2t2:post2:' + x); })) L.push({ k: 'q2', w: '這是計畫單的最後一步', ic: '🎯', t: '對自己說一句話', s: '約 1 分鐘', go: 'plan.html?back=1&ids=' + PC.join(',') });
      else if (pp()) L.push({ k: 'q2', w: '全部是新題目，自己一個人做', ic: '🏆', t: '第二次後測', s: '看看自己又進步多少，約 7 分鐘', go: 'test.html?f=post2&back=2&ids=' + ID2 });
      if (x25Last(id)) { var E = L.filter(function (x) { return x.k === 'rc' || x.k === 'x25'; }); L = L.filter(function (x) { return E.indexOf(x) < 0; }).concat(E); } } else { L.push(A); L.push(Q); if (MY) L.push(MY); }
    return L; }
  var PSEL = '';
  function pairHTML(id) { var c = id.slice(0, 3), me0 = id.slice(3), g = '', i;
    if (PSEL) return '<div class="mpr" id="r2pr"><div class="pq">👥 兩個 人 對 嗎？</div><div class="pw"><span class="pa">🅰 ' + id + '</span><b>＋</b><span class="pb">🅱 ' + c + PSEL + '</span></div><button type="button" class="gbig" id="r2prok">✅ 對，開始！</button><button type="button" class="sk" id="r2prno">🔄 不對，重 選</button></div>';
    for (i = 1; i <= 30; i++) { var n = (i < 10 ? '0' : '') + i; g += '<button type="button" data-seat="' + n + '"' + (n === me0 ? ' disabled' : '') + '>' + (n === me0 ? '🅰' : i) + '</button>'; }
    return '<div class="mpr" id="r2pr"><div class="pq">👥 第二位 同學 是 幾號？<small>🅰 ' + id + ' 已經 登入 ✔　➜　🅱 請 第二位 同學 點 自己 的 座號</small></div><div class="pgd">' + g + '</div><button type="button" class="solo" id="r2solo">🙋 沒有 第二位：我 自己 一台 平板</button></div>'; }
  function cur(L, s) { for (var i = 0; i < L.length; i++) if (!s[L[i].k]) return i; return L.length; }
  var CSS = '#r2map{width:min(100%,1000px);margin:8px auto;padding:12px 10px 14px;border-radius:26px;background:rgba(10,16,44,.82);border:3px solid #4C5FA5;color:#fff;font-family:inherit;text-align:center}' +
    '#r2map .mh{font-size:clamp(22px,3.2vh,30px);font-weight:900;color:#FFE38A;margin-bottom:8px}#r2map .mh small{font-size:.72em;color:#CFE0FF;font-weight:700}' +
    '.mrow{display:flex;align-items:stretch;justify-content:center;gap:4px}' +
    '.mst{position:relative;flex:1 1 0;min-width:0;border-radius:18px;border:3px solid #3A4780;background:#141C40;padding:8px 2px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;opacity:.55}' +
    '.mst .n{font-size:15px;font-weight:900;background:#3A4780;color:#fff;border-radius:999px;min-width:26px;line-height:26px}' +
    '.mst .i{font-size:clamp(28px,4.4vh,42px);line-height:1.1}.mst .t{font-size:clamp(16px,2.1vh,20px);font-weight:900;line-height:1.25}' +
    '.mst.dn{opacity:1;border-color:#2BCB6C;background:#0F3322}.mst.dn .n{background:#2BCB6C;color:#05301A}' +
    '.mst.now{opacity:1;border-color:#FFD54A;background:#3A2E0A;animation:mnow 1.1s ease-in-out infinite alternate;cursor:pointer}.mst.now .n{background:#FFD54A;color:#3A2600}' +
    '.mst.now:after{content:"👆";position:absolute;bottom:-30px;left:50%;margin-left:-16px;font-size:30px;animation:mhand .7s ease-in-out infinite alternate}' +
    '.mst.open{opacity:1;cursor:pointer}.mar{align-self:center;color:#7C8CC8;font-size:20px;font-weight:900;flex:0 0 auto}' +
    '.mgo{display:flex;flex-direction:column;align-items:center;gap:6px;margin-top:38px}' +
    '.mgo a.big{display:flex;align-items:center;justify-content:center;gap:12px;min-height:92px;width:min(100%,720px);border-radius:26px;text-decoration:none;font-weight:900;font-size:clamp(28px,4.2vh,42px);color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 8px 0 #9A6B00;padding:8px 20px;animation:mnow 1.1s ease-in-out infinite alternate}' +
    '.mgo .sb{font-size:clamp(20px,2.7vh,26px);font-weight:800;color:#CFE0FF}.mgo .sk{min-height:52px;border-radius:999px;border:2px solid #8FA4D8;background:transparent;color:#CFE0FF;font:inherit;font-size:19px;font-weight:800;padding:4px 20px;cursor:pointer}' +
    '.mmode{display:flex;gap:12px;justify-content:center;margin:2px 0 12px;flex-wrap:wrap}.mmode button{flex:1 1 300px;max-width:470px;min-height:76px;border-radius:20px;border:3px solid #4C5FA5;background:#141C40;color:#CFE0FF;font:inherit;font-size:clamp(22px,3vh,28px);font-weight:900;padding:6px 12px;cursor:pointer;line-height:1.25}.mmode button small{display:block;font-size:.72em;font-weight:800;opacity:.9}' +
    '.mmode button.on{border-color:#FFD54A;background:#3A2E0A;color:#FFE38A;box-shadow:0 0 18px rgba(255,213,74,.6)}.mmode button.on:before{content:"✔ "}.mmode.tk button{cursor:default}.mmode.tk button.off{opacity:.38;filter:grayscale(1)}.mmode.tk button.off:before{content:"🔒 "}.mtk{font-size:clamp(20px,2.6vh,24px);font-weight:900;color:#CFE0FF;margin:0 0 6px}.mwait{display:flex;flex-direction:column;align-items:center;gap:10px;padding:18px 8px 10px}.mwait .hg{font-size:clamp(70px,13vh,120px);line-height:1;animation:mwt 2.4s ease-in-out infinite}.mwait b{font-size:clamp(32px,5vh,50px);color:#FFE38A}.mwait em{font-style:normal;font-size:clamp(22px,3.2vh,30px);font-weight:800;color:#CFE0FF}@keyframes mwt{0%,40%{transform:rotate(0)}50%,90%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}' +
    '.mgd{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin:0 0 12px}.mgd .gs{display:inline-flex;align-items:center;gap:6px;min-height:52px;padding:4px 16px;border-radius:999px;border:3px solid #3A4780;background:#141C40;color:#8FA0D0;font-size:clamp(20px,2.7vh,26px);font-weight:900}.mgd .gs b{display:inline-block;min-width:30px;line-height:30px;border-radius:50%;background:#3A4780;color:#fff;font-size:18px}' +
    '.mgd .gs.now{border-color:#FFD54A;background:#3A2E0A;color:#FFE38A;animation:mnow 1.1s ease-in-out infinite alternate}.mgd .gs.now b{background:#FFD54A;color:#3A2600}.mgd .gs.dn{border-color:#2BCB6C;background:#0F3322;color:#9BF5B8}.mgd .gs.dn b{background:#2BCB6C;color:#05301A}.mgd .ga,.gdemo .ga{color:#7C8CC8;font-size:22px;font-weight:900}' +
    '.mg1{display:flex;flex-direction:column;align-items:center;gap:14px;padding:6px 0 4px}.mg1 .gq{font-size:clamp(30px,4.6vh,46px);font-weight:900;color:#FFE38A}.mg1 .gq small{display:block;font-size:.55em;color:#CFE0FF;font-weight:800}' +
    '.gbig{position:relative;min-height:110px;width:min(100%,640px);border:0;border-radius:28px;font:inherit;font-weight:900;font-size:clamp(34px,5.2vh,52px);color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 9px 0 #9A6B00;cursor:pointer;animation:mnow 1.1s ease-in-out infinite alternate}.gbig .gf{position:absolute;left:-64px;top:50%;margin-top:-30px;font-size:52px;animation:gfin .7s ease-in-out infinite alternate}' +
    '.gdemo{display:flex;align-items:center;gap:10px;font-size:clamp(22px,3vh,28px);font-weight:900;color:#CFE0FF}.gdemo span[class^=gd]{padding:4px 14px;border-radius:14px;background:#1C2650;border:2px solid #4C5FA5;animation:gdm 3.6s infinite}.gdemo .gd2{animation-delay:1.2s!important}.gdemo .gd3{animation-delay:2.4s!important}' +
    '.mmode.big{margin:0;width:100%}.mmode.big button{min-height:clamp(170px,26vh,240px);font-size:clamp(28px,4.2vh,40px);color:#fff;border-color:#FFD54A;background:#1C2650;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;animation:mnow 1.3s ease-in-out infinite alternate}.mmode.big button:nth-child(2){animation-delay:.65s}.mmode.big .gi{font-size:clamp(46px,8vh,76px);line-height:1}.mmode.big .gi i{font-style:normal;font-size:.6em;margin-left:4px}' +
    '.mwhy{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:10px auto 0;max-width:960px}.mwhy>div{background:#14204A;border:2px solid #4C5FA8;border-radius:16px;padding:10px 16px;font-size:22px;font-weight:800;color:#fff;line-height:1.4}.mwhy b{display:inline-block;color:#FFD24A;margin-right:10px}'+
    '.mchip{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;margin:0 0 10px}.mchip span{font-size:clamp(22px,3vh,28px);font-weight:900;color:#FFE38A;padding:4px 18px;border-radius:999px;border:3px solid #FFD54A;background:#3A2E0A}.mchip button{min-height:52px;border-radius:999px;border:2px solid #8FA4D8;background:transparent;color:#CFE0FF;font:inherit;font-size:20px;font-weight:800;padding:4px 18px;cursor:pointer}.g2n{color:#FFE38A!important;margin-bottom:8px}' +
    '@keyframes gfin{to{transform:translateX(14px)}}@keyframes gdm{0%,30%{border-color:#FFD54A;color:#FFE38A;transform:scale(1.1)}34%,100%{border-color:#4C5FA5;color:#CFE0FF;transform:none}}' +
    '.mall{font-size:clamp(26px,3.8vh,36px);font-weight:900;color:#9BF5B8}' +
    '.mmore{min-height:56px;margin:10px auto 0;display:block;border-radius:999px;border:2px solid #8FA4D8;background:#1C2650;color:#fff;font:inherit;font-size:20px;font-weight:900;padding:4px 24px;cursor:pointer}' +
    'body.r2fold #lobby .r2x,body.r2fold #goSS,body.r2fold #goT,body.r2fold #goS,body.r2fold #goG,body.r2fold #goR,body.r2fold #lnote{display:none!important}.mmore{opacity:.75;font-size:18px!important;min-height:48px!important}' +
    '#r2cheer{position:fixed;inset:0;z-index:96;background:rgba(5,8,20,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center;color:#fff;font-family:inherit}' +
    '#r2cheer .c1{font-size:clamp(34px,6vh,58px);font-weight:900;color:#9BF5B8;animation:mpop .6s both}#r2cheer .c2{font-size:clamp(24px,3.6vh,34px);font-weight:900;color:#FFE38A}' +
    '#r2cheer .lk{font-size:clamp(60px,12vh,110px);animation:munlock 1.4s .3s both}' +
    '#r2adv{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:60;background:#3A2E0A;border:3px solid #FFD54A;color:#FFE38A;border-radius:18px;padding:8px 18px;font-size:clamp(19px,2.6vh,24px);font-weight:900;text-align:center;max-width:94vw}' +
    '@keyframes mnow{to{box-shadow:0 0 24px rgba(255,213,74,.85);transform:scale(1.03)}}@keyframes mhand{to{transform:translateY(-8px)}}@keyframes mpop{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:none}}' +
    '@keyframes munlock{0%{transform:scale(.4) rotate(-20deg);opacity:0}50%{transform:scale(1.25) rotate(8deg);opacity:1}100%{transform:none}}' +
    '@media (max-width:900px){.mrow{flex-wrap:wrap;row-gap:38px}.mst{flex:1 1 28%}.mrow.n7 .mst{flex:1 1 18%}.mar{display:none}}';
  CSS += '.mpr{display:flex;flex-direction:column;align-items:center;gap:14px;padding:6px 0 4px}.mpr .pq{font-size:clamp(30px,4.6vh,46px);font-weight:900;color:#FFE38A}.mpr .pq small{display:block;font-size:.52em;color:#CFE0FF;font-weight:800;margin-top:4px}' +
    '.pgd{display:grid;grid-template-columns:repeat(10,1fr);gap:8px;width:min(100%,900px)}@media (max-width:900px){.pgd{grid-template-columns:repeat(6,1fr)}}.pgd button{min-height:64px;border-radius:16px;border:3px solid #4C5FA5;background:#1C2650;color:#fff;font:inherit;font-size:clamp(24px,3.4vh,32px);font-weight:900;cursor:pointer}.pgd button:disabled{opacity:.45;border-color:#2BCB6C}' +
    '.mpr .solo{min-height:64px;border-radius:999px;border:3px solid #8FA4D8;background:#141C40;color:#fff;font:inherit;font-size:clamp(22px,2.9vh,28px);font-weight:900;padding:6px 28px;cursor:pointer}.mpr .pw{display:flex;align-items:center;gap:14px;font-size:clamp(34px,5.4vh,54px);font-weight:900}.mpr .pw span{padding:8px 24px;border-radius:20px}.mpr .pa{background:#1E88E5;color:#fff}.mpr .pb{background:#D81B60;color:#fff}.g2n .sk{min-height:46px;border-radius:999px;border:2px solid #8FA4D8;background:transparent;color:#CFE0FF;font:inherit;font-size:19px;font-weight:800;padding:2px 16px;cursor:pointer}.mpr .sk{min-height:56px;border-radius:999px;border:2px solid #8FA4D8;background:transparent;color:#CFE0FF;font:inherit;font-size:21px;font-weight:800;padding:4px 24px;cursor:pointer}.mpr .gbig{margin-top:6px}';
  CSS += 'body.r2pq #lobby .ls0,body.r2pq #lobby .ls1,body.r2pq #r2map .mmode,body.r2pq #r2map .mtk{display:none!important}body.r2pq #lobby .lt0{margin:0;font-size:30px}';
  CSS += '.mhi{font-style:normal}@media (min-width:901px){.mrow.n9 .mhi{display:none}}.mhw{font-size:clamp(14px,1.9vh,18px);font-weight:900;background:#D81B60;color:#fff;border-radius:10px;padding:1px 6px;line-height:1.3;white-space:nowrap}';
  CSS += '.r2wl{display:flex;align-items:center;justify-content:center;gap:14px;min-height:92px;width:min(100%,760px);margin:14px auto;border-radius:26px;text-decoration:none;font-weight:900;font-size:clamp(26px,3.6vh,36px);line-height:1.2;color:#fff;background:#1C2650;border:3px solid #FF7DA8;padding:8px 22px;box-sizing:border-box}.r2wl .wi{font-size:1.3em}.r2wl small{display:block;font-size:.62em;font-weight:800;margin-top:2px}.r2wl.crd{min-height:78px;border-color:#FF9F5A;background:#3A2434;font-size:clamp(24px,3.2vh,32px)}.r2wl.scr{flex-direction:row!important;min-height:78px;border-color:#6FA8FF;background:#16305E;font:inherit;font-weight:900;font-size:clamp(24px,3.2vh,32px);line-height:1.2;cursor:pointer}.r2wl.hot{background:linear-gradient(135deg,#FF2D78,#FF8A3C);border-color:#fff;box-shadow:0 0 26px rgba(255,70,130,.6)}';
  var cssOn = 0; function css() { if (cssOn) return; cssOn = 1; var e = document.createElement('style'); e.textContent = CSS; document.head.appendChild(e); }
  function html(id) { var L = steps(id), s = st2(id), T = tch(), c = id ? cur(L, s) : 0, h = '', PR = ids(id);
    var md = mode();
    /* 2026-12-17 第一百二十四次（老師：406 學生 一直 問「現在 要 點 登入 嗎？」「現在 要 點 什麼？」「兩人 一台 的 選項 在 哪裡？」）
     * 學生 的 大廳 ＝ 一次 只 有 一步：① 🔑 登入 ➜ ② 🙋／👥 怎麼 用 平板（沒有 預先 選好，一定 要 自己 點）➜ ③ ▶ 做 任務。上面 一條 步驟 條，現在 這 一步 發亮。
     * 老師 電腦（tch）＝ 照舊 全部 看得到。② 選 過 ＝ sessionStorage r2mok ＝ 號碼（關掉 分頁、換 人 登入 ＝ 再 問 一次）。 */
    /* 2026-12-18 第一百二十六次（老師：學生 一 進來 先 一眼 看到「一人 一台／兩人 一台」，點 了 直接 出現 任務 地圖＋第一個 步驟）：① 👥 一人 還是 兩人 ➜ ② 🔑 登入（地圖 已經 看得到）➜ ③ ▶ 做 任務 */
    /* 2026-12-18 第一百二十七次（老師：學生 登入 以後 沒有 出現 截圖 的 畫面；一次 只 一個 主題 畫面）：
     * 還 沒 選 ＝ 只有 兩張 大卡；選 了 ＝ 跟 老師 截圖 一模一樣：上面 兩顆（選 的 那 顆 ✔ 發亮）＋ 🗺 地圖 ＋〔現在 做〕。步驟 條、〔🔁 換成〕拿掉（點 另 一顆 ＝ 換）。 */
    /* 2026-12-19 第一百三十次（老師：一人／兩人 ＝ 老師 事先 決定，學生 不能 選；沒 設定 的 班 ＝ 先 鎖住）：
     * 學生：上面 兩顆 只 亮 老師 決定 的 那 一顆（✔），另 一顆 變暗 🔒、點 了 沒 反應；還 沒 登入 ＝ 兩顆 都 暗；登入 了 但 老師 還沒 設 ＝「⏳ 請 等 老師 設定」，沒有 地圖。老師 電腦 ＝ 照舊 兩顆 都 能 點（自己 試）。 */
    var tmv = T ? md : tmode(id), bt = function (k, t1, t2) { return '<button type="button" data-md="' + k + '" class="' + (T ? (md === k ? 'on' : '') : (tmv === k ? 'on' : 'off')) + '"' + (T ? '' : ' aria-disabled="true"') + '>' + t1 + '<small>' + (!T && tmv === k ? (tmHome(id) ? '🏠 在家 ＝ 一人 一台' : k === 1 && tmode0(id) === 2 ? '今天 沒有 第二位' : PR.length > 1 ? '🅰 ' + PR[0] + '　🅱 ' + PR[1] : '老師 決定 的') : t2) + '</small></button>'; };
    h += (T ? '' : '<div class="mtk">一人 或 兩人：老師 決定' + (id ? '' : '（登入 以後 會 亮）') + '</div>') + '<div class="mmode' + (T ? '' : ' tk') + '" id="r2mmode">' + bt(1, '🙋 一人 一台 平板', '自己 寫 自己 的 短文') + bt(2, '👥 兩人 一台 平板', '兩個 人 一起 寫，各 算 各 的 分數') + '</div>' + (!T && id && tmode0(id) === 2 && pairGet(id) ? '<div class="sb g2n">' + (PR.length > 1 ? '👥 兩個 人 都 做完，才 解鎖 下一個。' : '🙋 今天 自己 一台 平板') + '　<button type="button" class="sk" id="r2prx">🔄 ' + (PR.length > 1 ? '換 第二位 同學' : '第二位 同學 來 了') + '</button></div>' : '');
    if (!T && id && !tmv) return h + '<div class="mwait" id="r2wait"><div class="hg">⏳</div><b>請 等 老師 設定</b><em>' + id.slice(0, 3) + ' 班：老師 還沒 決定「一人 一台」還是「兩人 一台」</em><em>老師 設定 好，這 一頁 會 自己 變。</em></div>';
    if (needPair(id)) return h + pairHTML(id);
    if (busy(id)) return h + '<div class="mwait" id="r2ld"><div class="hg">🔎</div><b>正在找' + (PR.length > 1 ? '你們' : '你') + '上次做到哪裡…</b></div>';
    h += '<div class="mh">🗺 我 的 任務 地圖　<small>' + (id ? '做完 一個 ➜ 🔓 解鎖 下一個' : '🔑 先 登入，才 知道 你 做到 哪裡') + '</small></div><div class="mrow' + (L.length > 9 ? ' nx' : '') + (L.length > 8 ? ' n9' : '') + (L.length > 6 ? ' n7' : '') + '">';
    for (var i = 0; i < L.length; i++) { var d = id && s[L[i].k], cls = d ? 'dn' + (T || L[i].k === 'how' || L[i].k === 'st' || L[i].k === 'x25' || L[i].k === 'rc' || L[i].k === 'my' || L[i].k === 'plan' ? ' open' : '') : (i === c && id ? 'now' : (T ? 'open' : ''));
      h += (i ? '<span class="mar">➜</span>' : '') + '<div class="mst ' + cls + '" data-mk="' + L[i].k + '" data-go="' + L[i].go + '"><span class="n">' + (d ? '✔' : (cls ? i + 1 : '🔒')) + '</span><span class="i">' + L[i].ic + '</span><span class="t">' + L[i].t.replace(/＋/g, '<wbr>＋').replace(/(\d) (?=題)/g, '$1&nbsp;') + '</span>' + (L[i].hw ? '<span class="mhw"><i class="mhi">📒 </i>作業成績</span>' : '') + '</div>'; }
    h += '</div><div class="mgo">';
    if (!id) h += T ? '<div class="sb">👆 按 上面 的〔🔑 登入〕</div>' : '<button type="button" class="gbig" id="r2glog"><span class="gf">👉</span>🔑 第一步：按 這裡 登入</button><div class="gdemo"><span class="gd1">🏫 班級</span><span class="ga">➜</span><span class="gd2">🪑 座號</span><span class="ga">➜</span><span class="gd3">✅</span></div><div class="sb">登入 以後，馬上 出現 你 的 第一個 任務。</div>';
    else if (c >= L.length) h += '<div class="mall">🏆 全部 完成！你 太 棒 了！</div><div class="sb">想 再 寫 一篇、再 玩 一次？點 上面 任何 一格。</div>';
    else { var n = L[c]; h += '<a class="big" id="r2mgo" href="' + n.go + '"><span>' + n.ic + '</span><span>現在 做：' + n.t + (n.wt ? ' <span style="display:inline-block;white-space:nowrap;font-size:.8em">（' + n.wt + '）</span>' : '') + ' ▶</span></a><div class="sb">' + n.s + '</div>' + (!tch() && n.w ? '<div class="mwhy"><div><b>🎯 重點</b>' + n.w + '</div>' + (L[c + 1] ? '<div><b>➡ 下一步</b>' + L[c + 1].ic + ' ' + L[c + 1].t + '</div>' : '') + '</div>' : '') + (n.skip ? '<button class="sk" id="r2msk">⏭ 下次 再 背（先 做 下一個）</button>' : ''); }
    h += '</div>' + scoreH(id) + statH(id) + cardH(id); var w = wallH(id, s); return w && WL.n < 3 ? w + h : h + w; }
  /* ❤️ 心情小卡 MOOD CARD（老師 2026-12-27；舊名 心情救生卡）：做過的人，地圖下面有自己的卡（card.html）；換一台平板 ➜ sync() 會問雲端 */
  function cardH(id) { return !tch() && ids(id).some(function (i) { return !!ls('r2lx:' + i); }) ? '<a class="r2wl crd" id="r2crd" href="card.html"><span class="wi">❤️</span><span>我的「心情小卡」 ▶<small>MOOD CARD｜難過的時候，打開它</small></span></a>' : ''; }   /* 還沒給滿 3 份 ＝ 在最上面；給滿了 ＝ 在〔現在做〕下面 */
  /* 📊 我的分數（老師 2026-12-27 訊息 102：學生如何得知自己前測和後測的分數？）：做過前測就有；點了 ＝ 跟學習單一樣的表格（_score150.js）*/
  function scoreI(id) { return !window.R2SC || !pp() || !id ? [] : ids(id).filter(function (i) { return R2SC.rows(i, needRe(i)).length; }); }
  function scoreH(id) { return scoreI(id).length ? '<button type="button" class="r2wl scr" id="r2scb"><span class="wi">📊</span><span>我的分數 ▶<small>前測、後測' + (advLast(id) && !plOn(id) ? '｜抄到學習單' : '') + '</small></span></button>' : ''; }
  /* 📊 我的成長報告（老師 2026-12-29 訊息 150：統計數據秒懂動畫）：前測、第一次後測都做完的人才有；stat.html 只看得到自己的分數＋全班的平均 */
  function statH(id) { return !tch() && id && ids(id).every(function (i) { return !!ls('r2t2:post:' + i); }) ? '<a class="r2wl scr" id="r2stat" href="stat.html?back=1&ids=' + ids(id).join(',') + '"><span class="wi">📈</span><span>我的成長報告 ▶<small>前測、後測的數字，在說什麼？</small></span></a>' : ''; }
  /* 📱 班級動態牆（2026-12-25 第一百五十次）：老師在老師專區〔📱 動態牆〕打開「同學互相給回饋」（rooms/9000/r2fb/班）➜ 寫完短文的學生，大廳最上面出現一顆大按鈕；
   * 還沒給滿 3 份 ＝「看 3 位同學的影片」；給滿了 ＝ 有新的信才寫「你收到 N 封信」。老師沒開 ＝ 什麼都沒有（大廳只留任務地圖）。 */
  var WL = { on: 0, n: 0, u: 0, t: 0, id: '' };
  function wallH(id, s) { if (tch() || !id || !s.st || !WL.on || WL.id !== ids(id).join('+')) return ''; var left = Math.max(0, 3 - WL.n);
    return left ? '<a class="r2wl hot" id="r2wl" href="wall.html?give=1"><span class="wi">📱</span><span>看同學的影片，給回饋 ▶<small>老師打開了！ ' + WL.n + '／3 位' + (WL.u ? '　📬 你收到 ' + WL.u + ' 封信' : '') + '</small></span></a>' : '<a class="r2wl" id="r2wl" href="wall.html' + (WL.u ? '?box=1' : '') + '"><span class="wi">' + (WL.u ? '📬' : '📱') + '</span><span>' + (WL.u ? '你收到 ' + WL.u + ' 封信 ▶' : '班級動態牆 ▶') + '</span></a>'; }
  function wallSync(id, cb) { if (tch() || !id || !window.LIVE_DB || !window.fetch || !st2(id).st) return; var I = ids(id), k = I.join('+'); if (WL.id === k && Date.now() - WL.t < 25000) return; WL.t = Date.now(); if (WL.id !== k) { WL.on = 0; WL.id = k; } var b = window.LIVE_DB + '/rooms/', c = id.slice(0, 3);
    try { fetch(b + '9000/r2fb/' + c + '.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { if (!v) { if (WL.on) { WL.on = 0; cb(); } return; } return fetch(b + '9' + c + '/r2f.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (F) { var n = 0, u = 0; F = F || {}; if (WL.id !== k) return;
      Object.keys(F).forEach(function (w) { var o = F[w] || {}, my = I.some(function (x) { return ('_' + w + '_').indexOf('_' + x + '_') >= 0; }), g = 0; Object.keys(o).forEach(function (x) { var q = o[x] || {}; if (!q.s) return; if (my && !q.x && q.r == null) u++; if ((q.m || [x]).some(function (y) { return I.indexOf(y) >= 0; })) g = 1; }); n += g; }); WL.on = 1; WL.n = n; WL.u = u; cb(); }); }, function () { }); } catch (e) { } }
  /* 2026-12-17 第一百二十三次（老師：復原 兩個 選項）：🙋 一人 一台／👥 兩人 一台，放 在 地圖 最 上面（沒 登入 也 看得到）。
   * 選 的 記 在 localStorage r2mode（預設 1）；從 地圖 去 寫 短文 ＝ sessionStorage r2mgo ➜ story.html 直接 用 這個 模式 開始（不 再 問 一次）。 */
  function tmConf() { if (window.__R2TM) return window.__R2TM; try { return JSON.parse(ls('r2tm') || '{}') || {}; } catch (e) { return {}; } }
  /* 2026-12-19 第一百三十一次（老師 選 甲）：老師 設「兩人 一台 平板」的 班，🏠 回家 時間 自動 變 一人 一台（學生 在家 一個 人 就 能 做完）。
   * 回家 時間 ＝ 週一、二、四 16:00 以後；週三、五 12:40 以後；早上 8:00 以前；週六、日 整天；課後班 400 星期二 到 17:30 才 算 回家。量測：window.__R2NOW ＝ 假 的 現在（毫秒）；只 給 __R2TM 沒 給 __R2NOW ＝ 當 上課 時間 */
  var atHome = function (id, K) { var t = window[K]; if (t == null) { if (window.__R2TM || window.__DRCONF) return false; t = Date.now(); } var d = new Date(+t + 8 * 36e5), wd = d.getUTCDay(), m = d.getUTCHours() * 60 + d.getUTCMinutes(); if (wd === 0 || wd === 6 || m < 480) return true; if (wd === 2 && String(id).slice(0, 3) === '400') return m >= 1050; return m >= (wd === 3 || wd === 5 ? 760 : 960); };
  function adConf() { if (window.__R2AD) return window.__R2AD; try { return JSON.parse(ls('r2ad') || '{}') || {}; } catch (e) { return {}; } }
  function advOf(id) { var c = String(id || '').slice(0, 3); return id ? String(adConf()[c] || DEF.adv[c] || '2') : '2'; }
  function advLast(id) { var v = advOf(id); return v === 'q' || v === 'p'; }
  function x25Last(id) { return advOf(id) === 'p'; }
  function tmode(id) { var m = tmode0(id); if (m === 2 && !tch()) { var o = pairGet(id); if (o && !o.b) return 1; } return m; }
  function tmode0(id) { var v = id ? String(tmConf()[id.slice(0, 3)] || '') : ''; if (v === '2' && atHome(id, '__R2NOW')) return 1; return v === '2' ? 2 : v === '1' ? 1 : 0; }
  function tmHome(id) { var v = id ? String(tmConf()[id.slice(0, 3)] || '') : ''; return v === '2' && atHome(id, '__R2NOW'); }
  function tmRefresh(cb) { if (!window.__R2RE && window.LIVE_DB && window.fetch) try { fetch(window.LIVE_DB + '/rooms/9000/r2re.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { var x = JSON.stringify(v || {}); if (x !== (ls('r2re') || '{}')) { ls('r2re', x); if (cb) cb(true); } }, function () { }); } catch (e) { }
    if (!window.__R2SY && window.LIVE_DB && window.fetch) try { fetch(window.LIVE_DB + '/rooms/9000/r2sayon.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { var x = JSON.stringify(v || {}); if (x !== (ls('r2sy') || '{}')) { ls('r2sy', x); if (cb) cb(true); } }, function () { }); } catch (e) { }
    if (!window.__R2AD && window.LIVE_DB && window.fetch) try { fetch(window.LIVE_DB + '/rooms/9000/r2adv.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { var x = JSON.stringify(v || {}); if (x !== (ls('r2ad') || '{}')) { ls('r2ad', x); if (cb) cb(true); } }, function () { }); } catch (e) { }
    if (window.__R2TM || !window.LIVE_DB || !window.fetch) return; try { fetch(window.LIVE_DB + '/rooms/9000/r2mode.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { var x = JSON.stringify(v || {}), ch = x !== (ls('r2tm') || '{}'); ls('r2tm', x); if (cb) cb(ch); }, function () { }); } catch (e) { } }
  function mode() { if (!tch()) return tmode(me()) || 1; return ls('r2mode') === '2' ? 2 : 1; }
  function mok(v) { try { if (v === undefined) return window.__R2MOK ? '1' : (sessionStorage.getItem('r2mok') || ''); sessionStorage.setItem('r2mok', v); } catch (e) { return window.__R2MOK ? '1' : ''; } }
  function go(k, url) { try { if (/story\.html/.test(url)) sessionStorage.setItem('r2mgo', String(mode())); } catch (e) { } if (/story\.html/.test(url)) ses('r2half', half() ? pk(ids()) + '|' + half() : null);   /* 寫到一半 ＝ 短文那一頁也不再叫他先看動畫（_story80.js r2HowOk）*/ if (k === 'x25' && window.L34RUN && L34RUN()) { var gr = document.getElementById('goR'); if (gr) { gr.click(); return; } }   /* 第一百五十次：25 題做到一半離開 ➜ 地圖的〔現在做〕接著做（以前一律從第 1 題重來）*/
    if (k === 'x25' && /index\.html$|\/$/.test(location.pathname) && ls('r2myrev:' + me())) { var b = document.getElementById('goG'); if (b) { b.click(); return; } } location.href = url; }
  var last = '';
  function render() { var at = document.querySelector('#lobby .r2x'); if (!at) return; css(); var id = me(), m = document.getElementById('r2map');
    if (!m) { m = document.createElement('div'); m.id = 'r2map'; at.parentNode.insertBefore(m, at);
      m.addEventListener('click', function (e) { var t = e.target, mdb = t.closest && t.closest('#r2mmode button'); if (mdb) { if (!tch()) return; ls('r2mode', mdb.getAttribute('data-md')); last = ''; render(); return; }
        var lg = t.closest && t.closest('#r2glog'); if (lg) { var sw = document.getElementById('scSwap'); if (sw) sw.click(); else if (typeof window.scLogin === 'function') window.scLogin(function () { /* 第一百四十九次：以前 沒有 關 登入 視窗 ➜ 按 ✅ 以後 一直 停 在「✅ 402 班 5 號」 */ try { SCH.close(); if (typeof scBar === 'function') scBar(); } catch (e) { }
          /* 第一百五十次：換了人 ＝ 這一頁要重新整理一次（照新號碼的班級看老師開放了沒）。以前等 1.5 秒才重新整理 ➜ 學生剛點好第二位的座號就被洗掉 ➜ 現在馬上 */ if (ID0 !== null && me() !== ID0 && !window.__R2OPEN) { location.reload(); return; } last = ''; render(); }); return; }
        var sb = t.closest && t.closest('.pgd button[data-seat]'); if (sb && !sb.disabled) { PSEL = sb.getAttribute('data-seat'); last = ''; render(); return; }
        if (t.closest && t.closest('#r2prno')) { PSEL = ''; last = ''; render(); return; }
        if (t.closest && t.closest('#r2prok')) { pairSet(me(), me().slice(0, 3) + PSEL); PSEL = ''; last = ''; sync(ids()[1]); syncHalf(me()); render(); return; }
        if (t.closest && t.closest('#r2solo')) { pairSet(me(), ''); PSEL = ''; last = ''; syncHalf(me()); render(); return; }
        if (t.closest && t.closest('#r2prx')) { pairClr(); PSEL = ''; last = ''; render(); return; }
        var sk = t.closest && t.closest('#r2msk'); if (sk) { ids().forEach(function (x) { ls('r2m_skip:' + x, '1'); }); last = ''; render(); return; }
        if (t.closest && t.closest('#r2scb')) { R2SC.show(scoreI(me()), needRe, advLast(me()), plOn(me())); return; }
        var b = t.closest && t.closest('#r2mgo'); if (b) { e.preventDefault(); var L = steps(me()), c = cur(L, st2(me())); go(L[c].k, L[c].go); return; }
        var s = t.closest && t.closest('.mst.now,.mst.open'); if (s) go(s.getAttribute('data-mk'), s.getAttribute('data-go')); });
      /* 2026-12-18 第一百二十七次（老師：老師 上課 版、學生 自學 精簡 版、25 題 闖關 等 按鈕 一律 暫時 先 隱藏，只 留 任務 地圖）：
       * 學生 ＝ 永遠 只有 地圖（沒有〔📦 其他 練習〕）；老師 電腦 ＝ 也 先 收起來，地圖 下面 一顆 小 的〔⚙ 老師 專用〕才 打開。 */
      var mb = document.createElement('button'); mb.className = 'mmore'; mb.id = 'r2more'; mb.textContent = '⚙ 老師 專用：顯示 其他 按鈕'; at.parentNode.insertBefore(mb, at);
      mb.onclick = function () { var f = document.body.classList.toggle('r2fold'); mb.textContent = f ? '⚙ 老師 專用：顯示 其他 按鈕' : '⬆ 收起來'; };
      /* 地圖 搬到 標題 正下方（上面 不 夾 別 的 按鈕）*/ var g0 = document.getElementById('goT'); if (g0 && g0.parentNode === m.parentNode) m.parentNode.insertBefore(m, g0); }
    var h = html(id); if (h !== last) { last = h; m.innerHTML = h; } document.body.classList.toggle('r2pq', !!id && needPair(id));
    var T = tch(), mb2 = document.getElementById('r2more');
    if (!render.init) { render.init = 1; document.body.classList.add('r2fold'); }
    if (T) mb2.style.display = ''; else { mb2.style.display = 'none'; document.body.classList.add('r2fold'); }
    cheer(id); hwTell(id); }
  /* 📒 事先告訴學生「第二篇要算作業成績」（老師 12/27）：還沒寫第二篇、前測做完的人，一人看一次（review2/_hw150.js）*/
  function hwDue(id) { if (!window.HWK || !id || tch() || !pp() || !advLast(id) || !tmode0(id) || needPair(id) || busy(id) || ids(id).some(function (x) { return !st(x).plan; })) return ''; var s = st2(id), k = 'r2hw1:' + pk(ids(id)); return !s.pre || s.adv || ls(k) ? '' : k; }
  function hwTell(id) { var k = hwDue(id); if (!k || document.getElementById('r2cheer') || document.getElementById('r2hwk') || document.getElementById('r2x85')) return; var ov = document.getElementById('scov'), mp = document.getElementById('r2map'); if ((ov && getComputedStyle(ov).display !== 'none') || !mp || !mp.offsetParent) return; HWK.show({ w: 1, go: function () { ls(k, '1'); } }); }
  /* 🎉 做完 一個 ➜ 🔓 下一個 解鎖 了（回到 大廳 那一刻 演 一次）*/
  function cheer(id) { var mp = document.getElementById('r2map'); if (!id || tch() || document.getElementById('r2cheer') || !mp || !mp.offsetParent) return;   /* 只 在 看得到 大廳 的 時候 演（25 題 的 結束 頁、錯題 總複習 不 蓋）*/ if (needPair(id) || !tmode0(id) || busy(id)) return; var L = steps(id), s = st2(id), c = cur(L, s), k = 'r2m_at:' + ids(id).join('+'), old = ls(k);
    if (old === null) { ls(k, String(c)); return; } if (L[c] && L[c].k === 'plan' && +old !== c) { ls(k, String(c)); return; }   /* 計畫單是後來才加的一格：寫完要說「學習計畫單做完了」*/ if (+old >= c) return; ls(k, String(c)); var d = L[+old] || L[c - 1], n = L[c];
    var o = document.createElement('div'); o.id = 'r2cheer';
    o.innerHTML = '<div class="c1">✅ ' + d.ic + ' ' + d.t + '　做完 了！</div><div class="lk">' + (n ? '🔓' : '🏆') + '</div>' + (n ? '<div class="c2">下一個 任務 解鎖 了：' + n.ic + ' ' + n.t + (n.hw ? '（📒 作業成績）' : '') + '</div><a class="big" id="r2cgo" href="' + n.go + '" style="display:flex;align-items:center;justify-content:center;min-height:88px;padding:8px 40px;border-radius:26px;text-decoration:none;font-weight:900;font-size:clamp(28px,4.2vh,40px);color:#3A2600;background:linear-gradient(#FFE07A,#F5B829)">' + n.ic + ' 現在 去 ▶</a>' : '<div class="c2">全部 任務 完成！</div>') + '<button class="sk" id="r2cno" style="min-height:56px;border-radius:999px;border:2px solid #8FA4D8;background:transparent;color:#CFE0FF;font:inherit;font-size:20px;font-weight:800;padding:4px 22px">🗺 看 地圖</button>';
    document.body.appendChild(o); document.getElementById('r2cno').onclick = function () { o.remove(); };
    var g = document.getElementById('r2cgo'); if (g) g.onclick = function (e) { e.preventDefault(); o.remove(); var w = hwDue(id); if (w) HWK.show({ w: 1, go: function () { ls(w, '1'); go(n.k, n.go); } }); else go(n.k, n.go); }; }   /* 按〔現在去〕以前，還沒看過「第二篇算作業成績」的人先看（2026-12-27：以前要到 25 題做完才看到）*/
  /* 這 台 沒有 紀錄 ➜ 問 Firebase（換 平板、12/16 在 學校 做 的）*/
  var asked = {};
  function sync(id) { if (!id || asked[id] || !window.LIVE_DB || !window.fetch) return; asked[id] = 1; var b = window.LIVE_DB + '/rooms/9' + id.slice(0, 3) + '/', done = ask(id, 10);
    var q = function (p, f) { try { fetch(b + p, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { try { f(v); } catch (e) { } done(); }, done); } catch (e) { done(); } };
    q('r2t2/' + id + '.json', function (v) { ['pre', 'post', 're', 'post2'].forEach(function (F) { if (v && v[F] && !ls('r2t2:' + F + ':' + id)) ls('r2t2:' + F + ':' + id, JSON.stringify(v[F])); }); });
    q('r2p2/' + id + '.json?shallow=true', function (v) { HP[id] = v || {}; });
    q('r2rc/' + id + '.json', function (v) { if (v && v.d1 && !j('r2rc:' + id).d1) ls('r2rc:' + id, JSON.stringify(v)); });
    /* 自己的短文（換平板的時候，🏅 背、🎮 複習、寵物都要用；以前會拿到這台平板上一位同學寫的）*/
    if (ls('r2my:' + id)) done(); else q('r2d/' + id + '.json?orderBy=%22$key%22&limitToLast=1', function (v) { var d = v && v[Object.keys(v)[0]], c = d && d.ch; if (!c || !c.pet) return; var h = c.sx === 'b' ? 'He' : 'She', cap = c.pet.replace(/(^| )[a-z]/g, function (x) { return x.toUpperCase(); });
      ls('r2my:' + id, JSON.stringify(d.my || ['About My ' + cap, 'My name is ' + c.nm + '.', 'I have a ' + c.pet + '.', (h === 'He' ? 'His' : 'Her') + ' name is ' + c.pnm + '.', h + '’s ' + c.col + '.', h + ' likes ' + c.lk + '.', h + ' can ' + c.cn + '.'])); });
    q('r2d/' + id + '.json?shallow=true', function (v) { if (v) { var n = Object.keys(v).length, tt = 0; Object.keys(v).forEach(function (x) { tt = Math.max(tt, parseInt(x, 36) || 0); }); ls('r2stt:' + id, String(tt)); if (!ls('r2st:' + id)) ls('r2st:' + id, '1'); if (n > +(ls('r2stn:' + id) || 0)) ls('r2stn:' + id, String(n)); } });
    q('r2x/' + id + '.json', function (v) { if (v && !ls('r2x:' + id)) ls('r2x:' + id, String(v)); });
    q('r2lx/' + id + '.json', function (v) { if (v && v.m && !ls('r2lx:' + id)) ls('r2lx:' + id, JSON.stringify(v)); });   /* ❤️ 心情小卡 */
    q('r2pl/' + id + '.json', function (v) { if (window.R2PLG) R2PLG.got(id, v); });   /* 🎯 學習計畫單 */
    q('r2say/' + id + '/t.json', function (v) { if (v && !ls('r2say:' + id)) ls('r2say:' + id, String(v)); });
    q('r2rt/' + id + '/t.json', function (v) { if (v && !ls('r2rt:' + id)) ls('r2rt:' + id, String(v)); }); }
  window.R2M = { needRe: needRe, DEF: DEF, st: st, st2: st2, ids: ids, needPair: needPair, advLast: advLast, x25Last: x25Last, half: half, fresh: fresh, busy: busy, hp: function (id, F) { return !!(HP[id] && HP[id][F || 'pre']) || !!ls('r2p2:' + (F || 'pre') + ':' + id); }, wait: function (id) { return !tch() && (!tmode0(id) || needPair(id) || busy(id)); }, pairGet: pairGet, pairSet: pairSet, steps: steps, cur: cur, me: me, render: render, sync: sync, tmode: tmode, mode: mode, tmRefresh: tmRefresh, done: function () { last = ''; } };
  var ID0 = null;
  function boot() { var P = location.pathname;
    if (document.getElementById('lobby')) { var id0 = me(), tk = 0; ID0 = id0; sync(me()); if (ids()[1]) sync(ids()[1]); if (me() && !needPair(me())) syncHalf(me()); render(); tmRefresh(function (ch) { if (ch) { last = ''; render(); } }); setInterval(function () { if (++tk % 4 === 0 && !tch()) tmRefresh(function (ch) { if (ch) { last = ''; render(); } }); /* 在 大廳 才 登入（或 換 人）＝ 重新 整理 一次：照 新 號碼 的 班級 看 老師 開放 了 沒 */ if (me() !== id0 && !window.__R2OPEN) { var ov = document.getElementById('scov'); if (!ov || getComputedStyle(ov).display === 'none') { id0 = me(); location.reload(); return; } } sync(me()); if (ids()[1]) sync(ids()[1]); if (me() && !needPair(me())) syncHalf(me()); wallSync(me(), function () { last = ''; render(); }); render(); }, 1500); wallSync(me(), function () { last = ''; render(); }); }
    if (/story\.html/.test(P)) { css();
      /* 第一百四十九次：大廳 已經 知道 第二位 ➜ 不 再 問 一次 */
      var pa0 = window.pairAsk; if (typeof pa0 === 'function') window.pairAsk = function () { var I = ids(); if (I.length > 1 && window.ST && ST.ids && ST.ids[0] === I[0]) { ST.ids = I.slice(); pickGo(); return; } return pa0.apply(this, arguments); };
      /* 大廳 已經 選 了 一人／兩人 ➜ 直接 開始（?res=1 ＝ 從 動畫 回來，自己 會 接；直接 開 story.html ＝ 照舊 看到 兩顆 按鈕）*/
      /* 第一百三十次：學生 直接 打開 story.html（沒有 經過 大廳）＝ 也 照 老師 決定 的；老師 還沒 設 ＝ 回 大廳 等 */
      try { var mg = sessionStorage.getItem('r2mgo'); sessionStorage.removeItem('r2mgo');
        if (!tch() && me()) { /* 第一百四十九次：一律 照 老師 決定＋這 台 今天 的 一對（以前 看完 🎬 動畫 帶 來 的 是「1」➜ 兩人 一台 的 班 變成 一個人 寫）*/ if (tmode(me())) mg = String(tmode(me())); var mg0 = mg; tmRefresh(function () { if (/[?&]res=1/.test(location.search)) return; var t = tmode(me()), hm = document.getElementById('home'); if (!t) location.replace('index.html'); else if (!mg0 && typeof window.start === 'function' && hm && /\bon\b/.test(hm.className) && !(window.ST && ST.__g)) window.start(t); }); }
        if (mg && !/[?&]res=1/.test(location.search)) { var tries = 0, tm = setInterval(function () { var hm = document.getElementById('home'); if (++tries > 40) return clearInterval(tm);
          if (typeof window.start !== 'function' || !hm || !/\bon\b/.test(hm.className)) return; if (window.ST && ST.__g) return clearInterval(tm); clearInterval(tm); window.start(mg === '2' ? 2 : 1); }, 250); } } catch (e) { }
      /* 送出 一篇 ＝ 數 一次（第 2 篇 ＝ 🚀 進階 完成）；評分 頁 加〔🗺 回 任務 地圖〕*/
      var s0 = window.sendAll; if (typeof s0 === 'function') window.sendAll = function () { var r = s0.apply(this, arguments);
        try { var ids = (window.ST && ST.ids) || [me()]; ids.forEach(function (id) { if (id) ls('r2stn:' + id, String(+(ls('r2stn:' + id) || 0) + 1)); });
          setTimeout(function () { var row = document.querySelector('#rate .row2'); if (!row || document.getElementById('r2mback')) return; var a = document.createElement('a'); a.id = 'r2mback'; a.href = 'index.html';
            a.setAttribute('style', 'display:flex;align-items:center;justify-content:center;min-height:76px;width:min(100%,720px);margin:12px auto;border-radius:22px;text-decoration:none;font-weight:900;font-size:clamp(24px,3.4vh,32px);color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 6px 0 #9A6B00');
            a.textContent = '🗺 回 任務 地圖 ➜ 🔓 下一個 任務'; row.parentNode.insertBefore(a, row.nextSibling); }, 600); } catch (e) { } return r; };
      /* 📒 開始寫第二篇以前再說一次（一人一次），看完才開始 */
      if (/[?&]adv=1/.test(location.search) && window.HWK && !tch() && advLast(me()) && typeof window.start === 'function' && !ls('r2hw2:' + pk(ids()))) { var st0 = window.start; window.start = function () { var A0 = arguments, T0 = this; if (window.ST) ST.__g = 1; window.start = st0; HWK.show({ w: 2, go: function () { ls('r2hw2:' + pk(ids()), '1'); st0.apply(T0, A0); } }); }; }
      if (/[?&]adv=1/.test(location.search)) { var d = document.createElement('div'); d.id = 'r2adv'; d.innerHTML = '🚀 進階：換 一隻 <b style="color:#fff">新 寵物</b>＋用 2 個 <b style="color:#fff">✨ 新 字</b>'; document.body.appendChild(d); setTimeout(function () { d.style.transition = 'opacity 1s'; d.style.opacity = '.0'; setTimeout(function () { d.remove(); }, 1100); }, 9000); } } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
