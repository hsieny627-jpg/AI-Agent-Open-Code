/* vs/_a3.js — 🆕 3D 對戰接進 ⚔️ 左右對戰（2026-12-27 第一百五十次，老師訊息 92 第 11 點「3D 遊戲暫時全部換進左右對戰」、訊息 104「明天請某些班級的全部學生試玩新的左右對戰 25 題闖關」）
 * 每答完 5 題 ➜ 一場 3D 對戰（約 22 秒，每一場換一種）➜ 再答 5 題 … 做到目標題數、時間到為止（老師 2026-12-28 訊息 131：「學生必須答完 5 題，才能進入 PK 戰鬥的遊戲畫面。」以前 3 題 ＝ AI 自己定的）。
 * 🔒 對戰的輸贏不算進 💯 正確率、⚡ 速度分數；答對幾題只決定「對戰開始的時候有多強」。
 * 🔒 絕對不可以卡住：3D 程式選到這個玩法才在背景下載；下載不到、平板跑不動、畫面停住 ➜ 自動跳過，繼續答題；老師結束、時間到、重新開始 ➜ 馬上收掉。
 * 引擎和 19 種對戰 ＝ vs/a3/（規格 vs/2026-12-24_第一百五十次_3D對戰_計畫.md）；試玩頁 ＝ listen/2026-12-24_A3/。只寫 iOS 14 看得懂的寫法。 */
var VSA3 = (function () {
  var KIT = ['three.min', 'eng', 'h/list', 'stages', 'game', 'calm', 'cast', 'kit', 'horde', 'solo', 'bots', 'deck', 'rex', 'roof', 'sky', 'jets', 'vg', 'k_fire', 'pick'],
    /* 🔒 只放改成「點一下就算、畫面不動」的（vs/a3/calm.js；老師訊息 121、122）。19 種全部改好了；2026-12-28 老師：「17 種 3D 對戰，請 放進 現場任務 左右對戰。」 */
    ORD = ['fish', 'hoop', 'light', 'kick', 'swing', 'hammer', 'beam', 'snake', 'gem', 'hockey', 'tower', 'gun', 'storm', 'dragon', 'top', 'cannon', 'race', 'siege', 'blade'],
    /* 「你就是主角」7 種（vs/a3/me*.js；主角、場景、武器 ＝ world1/）：老師 2026-12-29 訊息 137「以上這 7 種學習遊戲都可以套用在 : 所有的題目 以及 25 題闖關」➜ 現場任務 cfg.pm ＝ 'me'（7 種輪流）或 'me_race'…（只玩這一種）*/
    MEO = ['me_blade', 'me_gem', 'me_siege', 'me_light', 'me_hoop', 'me_snake', 'me_drive'], /* 2026-12-30（老師 訊息 162：「新的賽車…請放進左右對戰的 7 種輪流」）：輪流的賽車換成新的 me_drive；原本的 me_race 還可以在大螢幕單獨選。兩種寫在同一個檔 a3/me_race.js */ NEW = ['me_race', 'me_dv'], /* me_dv ＝ 一個畫面的賽車（2-21 預覽；選到才下載 a3/me_dv.js，不在 7 種輪流裡）*/ FL = function (m) { return m === 'me_drive' || m === 'me_dv' ? 'me_race' : m; }, WD = function (n) { return '../../world1/' + n; },
    MEK = ['three.min', WD('bend'), 'eng', WD('terr'), WD('fx'), WD('rig'), WD('hero'), function () { window.W1.Game = window.W1.Game || function () { }; window.W1.HDIR = '../world1/h/'; window.W1.RD = window.W1.RD || {}; window.W1.RIDES = window.W1.RIDES || []; }, WD('gear'), WD('ride2'), 'h/list', 'stages', 'game', 'calm', 'cast', 'kit', 'k_fire', 'm_race', 'acts', 'me', 'me_fx', 'me_pick'],
    EASY = ['hoop', 'fish'],   /* 第一場先出最容易懂的 */
    SEC = 22, st = 0, cbs = [], G = null, box = null, iv = 0, iv2 = 0, PK = null, cur = null, bad = 0, bag = [], ME = 0, BASE = '', BKY = 'vsa3bag';
  /* hr=1 ＝ 六位新主角的預覽頁（listen/2027-01-02_HERO/；總清單 1-10）；正式的左右對戰照舊，也不會下載新的檔 */
  function HR() { return typeof VSTRY !== 'undefined' && VSTRY.hr; }
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var clean = function (h) { return String(h == null ? '' : h).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); };
  /* 平板有沒有 3D（只量一次）*/
  function gl() { try { var c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); if (!g) return false; var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; } }
  /* 程式：一個一個照順序下載；每個最多試 2 次 */
  function load(cb) { if (cb) { if (st === 2 || st === -1) { cb(st === 2); return; } cbs.push(cb); } if (st) return; st = 1; if (!gl()) { fin(-1); return; }
    var L = ME ? MEK.concat(MEO.map(FL), /me_dv/.test(ORD.join()) ? ['me_dv'] : [], HR() ? ['me_pick2'] : []) : KIT.concat(ORD.map(function (m) { return 'm_' + m; }));
    (function nx(i, n) { if (i >= L.length) { try { E3.base(BASE + 'a3/'); if (typeof A3 !== 'undefined' && A3.MODES) ORD = ORD.filter(function (m) { return A3.MODES[m] && A3.MODES[m].calm; }); if (ME && !A3.ME) ORD = []; /* 🔒 只出「點一下就算、畫面不動」的（calm.js；老師訊息 121）*/ fin(ORD.length ? 2 : -1); } catch (e) { fin(-1); } return; }
      if (typeof L[i] === 'function') { L[i](); nx(i + 1, 0); return; }
      var s = document.createElement('script'); s.src = BASE + 'a3/' + L[i] + '.js'; s.onload = function () { nx(i + 1, 0); }; s.onerror = function () { if (s.parentNode) s.parentNode.removeChild(s); if (n < 1) setTimeout(function () { nx(i, n + 1); }, 900); else if (/^m_/.test(L[i]) || MEO.map(FL).indexOf(L[i]) >= 0) { ORD = ORD.filter(function (m) { return 'm_' + m !== L[i] && FL(m.replace(/_1$/, '')) !== L[i]; }); nx(i + 1, 0); } else fin(-1); }; document.head.appendChild(s); })(0, 0); }
  /* 只玩這一種（試玩）*/
  function only(m) { if (MEO.concat(NEW).indexOf(m.replace(/_1$/, '')) >= 0) { ME = 1; ORD = [m]; } else if (ORD.indexOf(m) >= 0) ORD = [m]; else return false; bag = []; return true; }
  /* 老師在大螢幕選的玩法：'a3' ＝ 19 種；'me' ＝ 7 種輪流；'me_race'… ＝ 只玩這一種。回傳 0 ＝ 這台平板已經載入另一套 ➜ 這一頁要重新打開 */
  function use(pm) { var k = /^me(_|$)/.test(pm) ? 1 : 0; if (st > 0 && k !== ME) return 0; if (!k) return 1; ME = 1; BKY = 'vsa3bagm'; EASY = ['me_drive', 'me_blade']; ORD = (MEO.concat(NEW).indexOf(pm) >= 0 ? [pm] : MEO.slice()).filter(function (m) { return st !== 2 || A3.MODES[m]; }); bag = []; return 1; }
  /* 🙋 一人一台（老師 2026-12-29 訊息 135）：7 種手勢輪流，整個畫面都是自己的主角；b ＝ 這個網頁到 vs/ 的路（期末新版用 ../vs/）*/
  function solo1(b) { ME = 1; BASE = b || ''; BKY = 'vsa3bag1'; ORD = MEO.map(function (m) { return m + '_1'; }); EASY = ['me_drive_1', 'me_blade_1']; bag = []; }
  function fin(v) { st = v; var L = cbs; cbs = []; L.forEach(function (f) { try { f(v === 2); } catch (e) { } }); }
  function on() { return st !== -1 && bad < 2; }
  /* 每一場換一種：全部輪過一次才會再出（這台平板記得上次玩到哪裡）*/
  function next() { if (!bag.length) { var o = []; try { o = JSON.parse(localStorage.getItem(BKY) || '[]').filter(function (m) { return ORD.indexOf(m) >= 0; }); } catch (e) { } if (!o.length) { o = shuf(ORD); var e = o.filter(function (m) { return EASY.indexOf(m) >= 0; })[0]; if (e) { o.splice(o.indexOf(e), 1); o.unshift(e); } } bag = o; } var m = bag.shift(); try { localStorage.setItem(BKY, JSON.stringify(bag)); } catch (e) { } return ORD.indexOf(m) >= 0 || !ORD.length ? m : next(); }

  /* 答題的時候，先在背景把下一場的圖、模型下載好（2026-12-29：一種 4～7 MB，全班同時開打才下載會等很久）。清單 ＝ vs/_a3pre.json（node vs/_a3pre.js 真的開每一種玩法記下來的），一個一個慢慢下載，不搶網路 */
  var PRE = {}/*PREX*/, wm = {}, wb = 0;
  function peek() { var m = next(); bag.unshift(m); try { localStorage.setItem(BKY, JSON.stringify(bag)); } catch (e) { } return m; }
  function warm() { if (st !== 2 || !ME || wb || !on() || !window.fetch) return; var m = String(peek() || '').replace(/_1$/, ''), L = (PRE.all || []).concat(PRE[FL(m)] || []).filter(function (u) { return !wm[u]; }); if (!L.length) return; wb = 1;
    (function nx(i) { if (i >= L.length || G) { wb = 0; return; } wm[L[i]] = 1; fetch(BASE + L[i]).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function () { nx(i + 1); }, function () { wm[L[i]] = 0; setTimeout(function () { nx(i + 1); }, 400); }); })(0); }

  /* ── 一題 ➜ 對戰裡照順序點的句子：{w:[英文字], g:[正下方的中文], z:整句中文}；不能用的題目（單字、字母）＝ null ── */
  function lines(q, tk) { var az = clean(q.az), out = [];
    if (/^ri\d_[16]$/.test(tk || '') && q.ag && q.ag.length === 1) return one([['I', '我'], ['like', '喜歡'], [clean(q.ag[0][0]) + '.', clean(q.ag[0][1])]], '我 喜歡 ' + clean(q.ag[0][1]) + '。');
    if (/^ra\d_[16]$/.test(tk || '') && q.ag && q.ag.length === 1) return one([['I', '我'], ['like', '喜歡'], ['to', ''], [clean(q.ag[0][0]) + '.', clean(q.ag[0][1])]], '我 喜歡 ' + clean(q.ag[0][1]) + '。');
    if (q.gl && q.gl.length > 1) { var a = []; q.gl.forEach(function (l) { a = a.concat(l.t); }); return one(a, az); }
    return one(q.gl ? q.gl[0].t : q.ag || [], az); }
  /* 兩句話的 ➜ 拆成一句一句；中文只有一句的 ➜ 只留最後那一句（中文說的是那一句）*/
  function one(t, z) { var w = [], g = [], out = [], zs, P = [], st = 0; z = String(z || '').replace(/^[（(]|[）)]$/g, '').trim();
    (t || []).forEach(function (x) { var en = clean(x[0]).replace(/'/g, '’'), zh = clean(x[1]), n = w.length - 1; if (!en) return;
      if (/^[.?!,]+$/.test(en)) { if (n >= 0) w[n] += en; return; } if (/^’/.test(en) && n >= 0) { w[n] += en; g[n] += zh; return; }
      if (/名字/.test(zh) && /^[（(]/.test(zh)) zh = en.replace(/[.,?!]+$/, '');   /* （名字）➜ 直接寫那個名字 */
      var p = en.split(' '), q = zh.split(' '); if (p.length > 1 && p.length === q.length) p.forEach(function (y, i) { w.push(y); g.push(q[i]); }); else { w.push(en); g.push(zh); } });
    w.forEach(function (x, i) { if (/[.?!]$/.test(x)) { P.push([w.slice(st, i + 1), g.slice(st, i + 1)]); st = i + 1; } }); if (st < w.length) return [];
    zs = (z.match(/[^。？！]+[。？！]+/g) || []).map(function (x) { return x.trim(); }); if (zs.length === 1 && P.length > 1) P = P.slice(-1); if (!P.length || zs.length !== P.length) return [];
    P.forEach(function (x, i) { if (good(x[0], x[1], zs[i])) out.push({ w: x[0], g: x[1], z: zs[i] }); }); return out; }
  function good(w, g, z) { var n = 0, all = w.join(' ').toLowerCase(), bd = 0; if (w.length < 2 || w.length > 6 || !/[\u4e00-\u9fff]/.test(z)) return false;
    var e = w[w.length - 1].slice(-1), k = z.slice(-1); if ((e === '?') !== (k === '？')) return false; if (/^是的/.test(z) !== /^yes\b/.test(all) || /^不，/.test(z) !== /^no\b/.test(all)) return false;   /* 中文說「是的／不」，英文就一定有 Yes／No */
    w.forEach(function (x, i) { n += 1 + (/’(?!$)/.test(x) ? 1 : 0) + (/[.,?!]$/.test(x) ? 1 : 0); if (x.length > 15 || !/^[A-Za-z][A-Za-z’ .?!,-]*$/.test(x) || (!g[i] && !/^(to|a|an|the)$/i.test(x))) bd = 1; });
    (z.match(/[A-Za-z]+/g) || []).forEach(function (x) { if (all.indexOf(x.toLowerCase()) < 0) bd = 1; });   /* 中文裡出現句子沒有的名字 ＝ 對不上，不用 */
    return !bd && n <= 7; }
  /* 自然發音、字母、單字的主題沒有整句 ➜ 用這個年級學過的句子 */
  var E = function (en, g, z) { return { w: en.split(' '), g: g.split('|'), z: z }; };
  var FALL = { 3: [E('I am tall.', '我|是|高的', '我 很 高。'), E('He is short.', '他|是|矮的', '他 很 矮。'), E('She is strong.', '她|是|強壯的', '她 很 強壯。'), E('You are thin.', '你|是|瘦的', '你 很 瘦。'), E('I’m happy.', '我是|開心的', '我 很 開心。'), E('Are you hungry?', '是|你|餓的', '你 餓 嗎？')],
    4: [E('He is my father.', '他|是|我的|爸爸', '他 是 我的 爸爸。'), E('She is a nurse.', '她|是|一位|護理師', '她 是 一位 護理師。'), E('I have a dog.', '我|有|一隻|狗', '我 有 一隻 狗。'), E('You have a cat.', '你|有|一隻|貓', '你 有 一隻 貓。'), E('Is she a teacher?', '是|她|一位|老師', '她 是 一位 老師 嗎？'), E('He is a doctor.', '他|是|一位|醫生', '他 是 一位 醫生。')] };
  /* 沒有整句的題目（字母、聲音、單字、看圖）➜ 用這個年級期末句型的句子（node vs/_build.js 放進來，逐字中文是網站定案的）；wd ＝ 剛剛 5 題的英文字：有這些字的句子先出，單字馬上用在句子裡 */
  var FX = {}/*FALLX*/, FN = { 3: [], 4: [] };
  function fall(g, wd) { g = g === 4 ? 4 : 3; var W = {}, L = (FX[g] || []).map(function (x) { return { w: x[0], g: x[1], z: x[2] }; }); if (L.length < 6) L = FALL[g]; (String(wd || '').toLowerCase().match(/[a-z’]+/g) || []).forEach(function (x) { if (x.length > 2) W[x] = 1; });
    var sc = function (o) { var n = 0; o.w.forEach(function (x) { if (W[x.toLowerCase().replace(/[.,?!]/g, '')]) n++; }); return n * 2 - (FN[g].indexOf(o.z + o.w[0]) >= 0 ? 3 : 0); };   /* 這一回已經用過的句子排後面 */
    L = shuf(L).map(function (o) { return [sc(o), o]; }).sort(function (a, b) { return b[0] - a[0]; }).map(function (x) { return x[1]; }); return L; }
  function used(L, g) { g = g === 4 ? 4 : 3; L.forEach(function (o) { FN[g].push(o.z + o.w[0]); }); if (FN[g].length > 40) FN[g] = FN[g].slice(-20); }

  /* ── 開打：o = {sides:[{name,hero,pet,pow,say,bot}…], done(結果 或 null)} ── */
  /* 🔒 PK 打到一半，網頁自己重新整理（舊平板記憶體不夠）➜ 第 1 次：這台畫質降一級；第 2 次：最省的畫質；第 3 次：這台今天不再開 PK，專心答題 */
  var RK = 'vsa3run', BK3 = 'vsa3bad';
  function day() { var d = new Date(); return d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function mark(on, m) { try { if (on) localStorage.setItem(RK, JSON.stringify({ t: Date.now(), m: m })); else localStorage.removeItem(RK); } catch (e) { } }
  (function () { try { var L = JSON.parse(localStorage.getItem(RK) || 'null'), B = JSON.parse(localStorage.getItem(BK3) || 'null'); if (!B || B.d !== day()) B = { d: day(), n: 0 }; localStorage.removeItem(RK); if (L && Date.now() - L.t < 10 * 6e4) { B.n++; localStorage.setItem(BK3, JSON.stringify(B)); var q = +(localStorage.a3q || 3); localStorage.a3q = B.n >= 2 ? 1 : Math.max(1, q - 1); } if (B.n >= 3) bad = 2; } catch (e) { } })();
  function play(o) { stop(); var over = 0, t0 = Date.now(), lt = -1, lt0 = Date.now(), m = next(); if (ME && o.one && A3.MODES[m + '_1']) m += '_1'; cur = m;   /* 這台平板只有一個人 ➜ 整個畫面都是自己的主角 */
    mark(1, m); var end = function (r, err) { if (over) return; over = 1; clearInterval(iv); iv = 0; mark(0); var s = G && G.stat; if (err || s && s.n > 20 && s.sum / s.n > (window.__VSA3SLOW || .095)) bad++; close(); o.done(r); };   /* 太慢（一秒不到 10 格）也算跑不動：連續兩場 ➜ 這台平板不再開 3D，專心答題 */
    box = document.createElement('div'); box.id = 'va3'; var h = document.createElement('div'); h.id = 'va3h'; box.appendChild(h); document.body.appendChild(box); document.body.classList.add('va3on');
    var M = A3.MODES[m] || {}; try { G = A3.play({ host: h, mode: m, act: M.me ? 1 : 0, sec: window.__VSA3SEC || (M.me ? M.sec : SEC), intro: 1.9, tut: window.__VSA3TUT, endT: 3.6, endPad: 24, sides: o.sides, onEnd: function (r) { setTimeout(function () { end(r); }, 0); } }); } catch (e) { G = null; setTimeout(function () { end(null, 1); }, 30); return; }
    /* 保險：畫面停住 8 秒（下載圖的時候 20 秒）、或整場超過 80 秒 ➜ 收掉，繼續答題 */
    iv = setInterval(function () { if (over || !G) return; var now = Date.now(), t = +G.t || 0; if (document.hidden) { lt0 = now; t0 += 1000; return; } if (t !== lt) { lt = t; lt0 = now; } if (now - lt0 > (window.__VSA3FRZ || (G.phase === 'load' ? 32000 : 8000))) end(null, 1); else if (now - t0 > (window.__VSA3MAX || 125000)) end(null, 1); }, 1000); }
  function close() { try { if (G) G.stop(); } catch (e) { } G = null; if (box && box.parentNode) box.parentNode.removeChild(box); box = null; document.body.classList.remove('va3on'); }
  function stop() { mark(0); clearInterval(iv); iv = 0; clearTimeout(iv2); try { if (PK) PK.stop(); } catch (e) { } PK = null; close(); }
  /* 戰士從哪裡來：① 戰神之路自己選的 ② 這台平板上次選的（一個號碼一份）③ 都沒有 ➜ 第一場以前先演「點一個，上場！」（vs/a3/pick.js；老師：學生沒有事先選戰士，要用秒懂動畫提示該怎麼做）*/
  function who(id, eq) { var I = {}, o = {}; try { I = E3.info(); } catch (e) { } try { o = JSON.parse(localStorage.getItem('vsa3h:' + id) || '{}') || {}; } catch (e) { } return { h: eq && I[eq.h] ? eq.h : I[o.h] ? o.h : '', p: eq && I[eq.p] ? eq.p : I[o.p] ? o.p : '' }; }
  function keep(id, h, p) { try { localStorage.setItem('vsa3h:' + id, JSON.stringify({ h: h, p: p })); } catch (e) { } }
  /* sides[k] ＝ {name,hero,pet,bot,id}；60 秒沒有人點 ➜ 電腦幫忙選，不可以卡住 */
  function pick(sides, done) { stop(); if (ME) return pickMe(sides, done); var over = 0, P = null, end = function () { if (over) return; over = 1; clearTimeout(iv2); try { if (P) P.stop(); } catch (e) { } close(); var B = A3.BASIC || { b: ['b31'], g: ['g57'], p: ['p01'] }, L = B.b.concat(B.g); sides.forEach(function (s) { if (!s.hero) s.hero = L[Math.floor(Math.random() * L.length)]; if (!s.pet) s.pet = B.p[Math.floor(Math.random() * B.p.length)]; if (s.id && !s.bot) keep(s.id, s.hero, s.pet); }); done(sides); };
    if (sides.every(function (s) { return s.hero && s.pet || s.bot; }) || typeof A3.pick !== 'function') { end(); return; }
    box = document.createElement('div'); box.id = 'va3'; var h = document.createElement('div'); h.id = 'va3h'; box.appendChild(h); document.body.appendChild(box); document.body.classList.add('va3on'); iv2 = setTimeout(end, window.__VSA3PICK || 60000);
    try { P = A3.pick({ host: h, base: 'a3/', sides: sides, done: end }); PK = P; } catch (e) { end(); } }
  /* 「我就是主角」：左右各選一位主角（vs/a3/me_pick.js）；一個號碼記一次，下一場不用再選 */
  function pickMe(sides, done) { var over = 0, P = null, end = function () { if (over) return; over = 1; clearTimeout(iv2); try { if (P) P.stop(); } catch (e) { } PK = null; close(); sides.forEach(function (s, k) { if (!s.who) s.who = HR() ? (k ? 'b28' : 'b26') : k ? 'b25' : 'b24'; if (s.id && !s.bot) try { localStorage.setItem('vsme:' + s.id, s.who); } catch (e) { } }); done(sides); };
    sides.forEach(function (s) { if (s.id && !s.bot && !s.who) try { var w = localStorage.getItem('vsme:' + s.id); if (/^b2[45]$/.test(w || '')) s.who = w; } catch (e) { } });
    if (typeof A3.pickMe !== 'function' || sides.every(function (s) { return s.who || s.bot; })) { sides.forEach(function (s, k) { if (!s.who) s.who = sides[1 - k].who === 'b25' ? 'b24' : 'b25'; }); end(); return; }
    box = document.createElement('div'); box.id = 'va3'; var h = document.createElement('div'); h.id = 'va3h'; box.appendChild(h); document.body.appendChild(box); document.body.classList.add('va3on'); iv2 = setTimeout(end, window.__VSA3PICK || 30000);
    try { P = (HR() && A3.pickMe2 || A3.pickMe)({ host: h, base: '../world1/h/', one: document.body.classList.contains('one1'), sides: sides, wait: window.__VSA3PICK || 15000, done: end }); PK = P; } catch (e) { end(); } }
  return { me: function () { return !!ME; }, nx: function () { return bag[0] || ''; }, load: load, warm: warm, _pre: function () { return { L: PRE, wm: wm }; }, use: use, solo1: solo1, only: only, on: on, ok: function () { return st === 2; }, play: play, pick: pick, stop: stop, lines: lines, fall: fall, used: used, who: who, st: function () { return { st: st, bad: bad, mode: cur, G: G, on: !!box }; }, _bag: function (L) { bag = L.slice(); }, ORD: function () { return ORD.slice(); } };
})();
