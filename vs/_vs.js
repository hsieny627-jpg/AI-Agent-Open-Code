/* vs/_vs.js — ⚔️ 左右 對戰 平板（2026-11-14 第五十四次；規格 vs/CLAUDE.md）
 * 兩人 一台 iPad：左半 ＝ 坐 左邊 的 人、右半 ＝ 坐 右邊 的 人。一回合 兩邊 同時 出 題，兩個 人 都 答完（或 15 秒 到）才 一起 公布。
 * 模式（老師 大螢幕 選，rooms/0班/cr 的 vm）：e 戊 各自 闖關 PK（同 句型、只 換 一個 字、正確 答案 不一樣）／b 乙 同 一題 選項 位置 不同／c 丙 乙＋防抄（按了 只 顯示 🔒）。
 * 分數：💯 正確率 ＝ 答對 ÷ 答了；⚡ 遊戲 百分制 ＝ 每題 答錯 0、答對 600＋速度 最多 300＋⚡ 比 對方 先 答對 100 ➜ 總分 ÷（題數 ✕ 1000）✕ 100。
 * 換 字 再 考：答錯 的 句型，隔 至少 1 回合 換 一個 字 再 考 一次（🔁），答對 ＝ ✨ 學會 了（成績 fix）。
 * 📈 進步：跟「最近 3 次 的 平均」比（伺服器 view 的 set.h；還沒 部署 ＝ 這台 平板 記 的）。
 * 測試 開關：window.__VSLIVE（假 資料庫）、__VSFAST（時間 變短）。只 用 iOS 14 Safari 看得懂 的 寫法（沒有 ?.、??）。 */
var VS = (function () {
  var T = window.__VSFAST ? 4000 : 15000;               /* 一題 15 秒（第五十五次 第 4 點：老師 大螢幕 先 選 10／12／15／20 秒 ＝ cfg.qs）*/
  var TOPIC = null;   /* 第五十五次 第 7 點：任何 一個 主題（vs/t/年級_主題.js）；null ＝ ⚔️ 左右 對戰 專用 題 */
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var LS = { g: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, s: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  /* 第五十五次 第 1～3 點：刪「戊」「丙」「・防抄」；乙（同 一題・位置 不同）刪除 ➜ 舊 的 b 當 c */
  var MODE = { e: '🎯 各自 闖關 PK', c: '🔒 同 一題' };
  var S = null;    /* 這一場 */
  var CRP = null;  /* {room, t} */
  var gr = function () { return CRP ? +String(CRP.room).charAt(1) : 3; };
  /* 第九十三次 H：老師 選 別的 年級 的 題目（cfg.tg）➜ 題目 從 那 一個 年級 拿；成績 ＝ 自己 年級＋「vs-o主題」（老師看板 bankOf 換回 那 一個 年級 的 題庫）*/
  var TG = function () { return CRP && (CRP.tg === 3 || CRP.tg === 4) ? CRP.tg : gr(); };
  var setKey = function () { return 'g' + gr() + 'gm_vs-' + (TG() !== gr() ? 'o' : '') + (TOPIC ? TOPIC.k : 'q1'); };
  var BK = function () { return TOPIC ? TOPIC.B : VSBANK[TG()]; };
  var A0 = function (i) { var q = BK()[i]; return (q.ot || q.o)[0]; };   /* 正確 答案（比較 用）*/
  var OT = function (q, j) { return (q.ot || q.o)[j]; };
  var DB = function () { if (typeof VSTRY !== 'undefined' && VSTRY.m) return null; return window.__VSLIVE || (typeof LDB !== 'undefined' && LDB.on && LDB.on() ? LDB : null); };
  var seat = function (id) { return id ? String(id).slice(0, 3) + ' 班 ' + (+String(id).slice(3)) + ' 號' : ''; };

  /* ── 聲音：預錄 語音（VSAUD：英文 ➜ [檔案, 秒]）；一次 唸 一句，唸到 哪 亮到 哪；平板 擋 聲音 也 不會 卡住（安全 計時）── */
  var AU = null, AUtok = 0;
  /* 🔊 iPad 的聲音一定要在「手指點的那一刻」先打開一次；聽力題倒數 3 秒以後才唸，不先打開就會沒有聲音（2026-12-29）*/
  var ULK = 0, SIL0 = (function () { var n = 400, s = 'RIFF', w = function (v, k) { for (var i = 0; i < k; i++) s += String.fromCharCode(v >> 8 * i & 255); }; w(36 + n, 4); s += 'WAVEfmt '; w(16, 4); w(1, 2); w(1, 2); w(8000, 4); w(8000, 4); w(1, 2); w(8, 2); s += 'data'; w(n, 4); while (n--) s += String.fromCharCode(128); try { return 'data:audio/wav;base64,' + btoa(s); } catch (e) { return ''; } })();
  function unlockAU() { if (ULK || window.__VSFAST) return; try { if (!AU) AU = new Audio(); ULK = 1; if (AU.src && !AU.paused && !AU.ended) return; AU.src = SIL0; var p = AU.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') ULK = 0; }); } catch (e) { ULK = 0; } }
  try { ['touchend', 'pointerup', 'click'].forEach(function (k) { document.addEventListener(k, unlockAU, true); }); } catch (e) { }
  function akey(s) { return String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase(); }
  function say(text, spans, cb, au) {
    /* 2026-12-25 第一百五十次：au ＝ 好幾個檔（對話兩句、聽 3 個字）➜ 一個一個接著唸 */
    if (au && au.push && au[0] && au[0].push) { var LA = au; (function nx(i) { if (i >= LA.length) { cb(); return; } say(text, [], function () { var tk = AUtok; setTimeout(function () { if (tk === AUtok) nx(i + 1); }, window.__VSFAST ? 20 : 420); }, LA[i]); })(0); return; }
    var a = au ? (au.push ? au : [au, Math.max(1, String(text).split(/\s+/).length * .42)]) : VSAUD[akey(text)], my = ++AUtok, done = false, fin = function () { if (done) return; done = true; clearInterval(iv); spans.forEach(function (x) { x.classList.remove('rd'); }); if (my === AUtok) cb(); };
    if (window.__VSMUTE || !a) { setTimeout(fin, window.__VSFAST ? 80 : 900); return; }
    var dur = Math.max(.6, +a[1] || 1.2), t0 = Date.now(), iv = setInterval(function () {
      var k = Math.min(spans.length - 1, Math.floor((Date.now() - t0) / 1000 / dur * spans.length));
      spans.forEach(function (x, i) { x.classList.toggle('rd', i === k); });
    }, 90);
    try { if (!AU) AU = new Audio(); AU.onended = function () { setTimeout(fin, 150); }; AU.onloadedmetadata = function () { if (AU.duration > 0 && isFinite(AU.duration)) dur = AU.duration; }; AU.src = a[0]; var p = AU.play(); if (p && p.catch) p.catch(function () { }); } catch (e) { }
    setTimeout(fin, dur * 1000 + 1200);   /* 平板 擋 聲音 ＝ 照樣 往下 走 */
  }
  /* 第九十二次：第 幾 次（這 台 平板 記：同 一天、同 一個 主題、同 一個 人）*/
  var RMAX = 10, day = function () { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function rkey(id) { return 'vsr_' + setKey() + '_' + id; }
  function rget(id) { var v = LS.g(rkey(id), null); if (!v || v.d !== day()) return { d: day(), n: 0, w: [] }; v.w = v.w || []; return v; }
  function rset(sd) { if ((sd.n || 0) < 5) return; var v = rget(sd.id); v.n = Math.max(v.n, sd.rn); v.w = sd.W.slice(0, 20); LS.s(rkey(sd.id), v); }   /* 2026-12-10 第九十九次：304 班 老師 重新 按 開始／改 設定 ➜ 剛 開始 的 那一場（答 不到 5 題）不 算 1 次（以前 會 變成「第 2 次」）*/
  /* 2026-12-10 第一百零一次（老師 1 甲、2 乙）：現場任務 ＝ 大螢幕 選 一回 目標 10／15／20／25 題（cfg.vn）；做完 目標 不 結束，繼續 出 題 到 時間 到，全部 算 正確率。第 2 次 以後 目標 最多 10 題（上次 錯 的 類似 題 先 出）。*/
  function live() { return !!CRP.t; }
  function goal() { var g = CRP.vn || 10; return S && S.max ? Math.min(S.max, g) : g; }
  function lim() { var a = S && S.max || 0, b = TOPIC && TOPIC.max || 0; return a && b ? Math.min(a, b) : a || b; }
  function stopSay() { AUtok++; try { if (AU) AU.pause(); } catch (e) { } }

  /* ── 出題 ── */
  function famBag() { var F = {}; BK().forEach(function (q, i) { if (q.vi === undefined) (F[q.f] = F[q.f] || []).push(i); }); return F; }
  function pickFam() {
    /* 2026-12-25 第一百五十次（🎰 拼音拉霸機）：五關由易到難，一回 10／15／20／25 題 ＝ 每一關 2／3／4／5 題 */
    /* 2026-12-28（🏁 母音 25 題 次第闖關）：照順序、由易到難；一回 10／15／20／25 題都從第一個家族走到最後的複習；一格有好幾種 ＝ 隨機一種 */
    if (TOPIC && TOPIC.sqp) { var gl0 = (live() ? goal() : lim()) || 10, sq0 = TOPIC.seq[Math.min(TOPIC.seq.length - 1, Math.floor(((S.r - 1) % gl0) * TOPIC.seq.length / gl0))]; if (typeof sq0 === 'string') return sq0;
      /* 一格有好幾種 ➜ 這一場出得最少的家族先出（10 題也會遇到大部分的家族）*/
      var fc = S.fc = S.fc || {}, fk = function (x) { return parseInt(x, 10) || x; }, mn = Math.min.apply(null, sq0.map(function (x) { return fc[fk(x)] || 0; })), sqL = sq0.filter(function (x) { return (fc[fk(x)] || 0) === mn; }), sq1 = sqL[Math.floor(Math.random() * sqL.length)]; fc[fk(sq1)] = (fc[fk(sq1)] || 0) + 1; return sq1; }
    if (TOPIC && TOPIC.sq5) return TOPIC.seq[Math.floor((S.r - 1) / Math.max(1, Math.round((live() ? goal() : lim() || 10) / TOPIC.seq.length))) % TOPIC.seq.length];
    if (TOPIC && TOPIC.seq) return TOPIC.seq[(S.r - 1) % TOPIC.seq.length];   /* 第七十八次：照 學習 順序（g3l3）*/
    if (!S.bag.length) { S.bag = TOPIC && TOPIC.bag ? spread(TOPIC.bag.filter(function (x) { return S.F[x]; })) : shuf(Object.keys(S.F)); if (S.bag[0] === S.lastF && S.bag.length > 1) S.bag.push(S.bag.shift()); }
    return S.bag.shift();
  }
  /* 期末 5 個主題：每一大題出幾成照考卷（bag），同一大題盡量不連著 */
  function spread(B) { var b = shuf(B), t, n, bad = 1e9, best = b; for (t = 0; t < 40; t++) { b = shuf(B); n = 0; for (var i = 1; i < b.length; i++) if (b[i] === b[i - 1]) n++; if (n < bad) { bad = n; best = b; } if (!n) break; } return best.slice(); }
  /* g ＝ 同一種小題（例：同一個考點）：再挑戰的時候先找同一種的另一題 */
  function pickItem(f, not, avoidAns, g) { var F0 = S.F[f], G0 = g ? F0.filter(function (i) { return BK()[i].g === g && not.indexOf(i) < 0; }) : []; if (G0.length) F0 = G0; var L = F0.filter(function (i) { return not.indexOf(i) < 0 && (!avoidAns || A0(i) !== avoidAns); }); if (!L.length) L = F0.filter(function (i) { return not.indexOf(i) < 0; }); if (!L.length) L = F0;
    /* 2026-12-28：這一場兩邊都還沒出過的題目先出（以前只避開最近 6 題 ➜ 25 題裡偶爾重複）*/
    var SN = [].concat.apply([], S.side.map(function (sd) { return sd ? sd.seen : []; })), N0 = L.filter(function (i) { return SN.indexOf(i) < 0; }); if (N0.length) L = N0; return L[Math.floor(Math.random() * L.length)]; }
  /* 2026-12-29（老師訊息 92 第 10 點：乙 換別種題目）：類似題的每個英文字下面有中文 ➜「看英文，選中文」會直接看到答案。
     ① 同一種題型裡換成別種題目 ② 整個主題都是這一種 ➜ 同一題反過來：看中文，選英文 ③ 都不行 ➜ 同一句的別種題目。成績還是記原本那一題（vi、i）*/
  function pln(x) { return String(x == null ? '' : x).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function zhk(x) { return pln(x).replace(/[^\u3400-\u9fff]/g, ''); }
  function isEZ(q) { return !!(q && q.html && q.o && q.o.length > 1 && !q.ls && !q.dg && !q.hw && !/^ph/.test(TOPIC && TOPIC.k || '') && /[A-Za-z]{2}/.test(pln(q.q)) && q.o.every(function (x) { x = pln(x); return zhk(x) && !/[A-Za-z]{2}/.test(x); }) && zhSame(q.o[0], q.az)); }
  /* 正確答案就是那一句的中文（「句尾是 ? 還是 .」這種題不算）*/ function zhSame(a, b) { a = zhk(a); b = zhk(b); if (!b) return true; var n = 0; a.split('').forEach(function (c) { if (b.indexOf(c) >= 0) n++; }); return n * 2 > Math.min(a.length, b.length); }
  function flip(i) { var B = BK(), q = B[i]; if (q.fl !== undefined) return q.fl; q.fl = -1; if (!q.say || !q.az || !q.ag || !q.ag.length) return -1; var M = {}; B.forEach(function (x) { if (isEZ(x) && x.say && !M[zhk(x.o[0])]) M[zhk(x.o[0])] = x.say; });
    var en = q.o.map(function (x, j) { return j ? M[zhk(x)] : q.say; }); if (!en.every(Boolean) || en.some(function (x, j) { return en.indexOf(x) !== j; })) return -1;
    var zh = q.ag.length === 1 ? q.ag[0][1] : q.az, n = {}; for (var a in q) n[a] = q[a]; n.vi = i; n.i = q.i != null ? q.i : i; n.q = '<span class="qz">' + esc(zh) + '</span><br><small>英文 是 哪 一個？</small>'; n.o = en; n.ot = en; n.h = en.map(function (x, j) { return j ? zh + ' ＝ ' + en[0] : ''; }); B.push(n); q.fl = B.length - 1; return q.fl; }
  function noEZ(i, not) { var B = BK(), q = B[i]; if (!isEZ(q)) return i; not = not.concat([i]); var rnd = function (L) { return L[Math.floor(Math.random() * L.length)]; }, good = function (j) { return not.indexOf(j) < 0 && !isEZ(B[j]) && !B[j].ls && !B[j].dg && !B[j].hw && B[j].vi === undefined; };
    var L = (S.F[q.f] || []).filter(good), G = L.filter(function (j) { return q.g && B[j].g === q.g; }); if (L.length > 3) return rnd(G.length ? G : L);
    var f = flip(i); if (f >= 0) return f; if (L.length) return rnd(L); var all = []; B.forEach(function (x, j) { if (good(j)) all.push(j); }); var sm = all.filter(function (j) { return q.say && B[j].say === q.say; }); return all.length ? rnd(sm.length ? sm : all) : i; }
  function oi(i) { var q = BK()[i]; return q && q.vi !== undefined ? q.vi : i; }
  function derange(n, base) { for (var t = 0; t < 60; t++) { var p = shuf(base); if (p.every(function (v, i) { return v !== base[i]; })) return p; } return base.slice(1).concat(base[0]); }
  /* 🔒 兩個人的題目一定不同（老師 2026-12-29 訊息 140：「兩人題目 [嚴禁相同]，兩人題目 必須完全不同, 100% 避免互抄答案 的嚴重作弊情形。」）：
     不同題、題目的字（或聲音、圖）不同、句子不同、正確答案不同；題型也盡量不同。量測 vs/_verify_pair.js（每一個主題都量）*/
  function nk(x) { return pln(x).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'\u3105-\u312f\u4e00-\u9fff]+/g, ' ').trim(); }
  function qk(i) { var q = BK()[i]; if (!q.k3) { var a = (q.ot || q.o || [])[0], hw = q.hw && (q.hw.l || q.hw.ch || JSON.stringify(q.hw)); q.k3 = [oi(i), String(q.q || '').replace(/\s+/g, ' ') + (q.ls ? '|' + (q.au ? JSON.stringify(q.au) : q.say || '') : '') + (hw ? '|' + hw : '') + (q.dg ? '|' + (q.say || '') : ''), nk(q.say || (q.ag || []).map(function (x) { return x[0]; }).join(' ')), hw ? 'hw' + hw : nk(a) || String(a || '')]; if (q.dg && !q.k3[3]) q.k3[3] = 'dg' + q.k3[2]; } return q.k3; }
  function okPair(a, b) { if (a == null || b == null) return true; var fa = (BK()[a] || {}).fx, fb = (BK()[b] || {}).fx; if (fa && fb && fa.indexOf(0) === fb.indexOf(0)) return false;   /* 順序固定的題（①②③）：答案的號碼也不可以一樣 */ var x = qk(a), y = qk(b); if (x[0] === y[0] || x[1] === y[1]) return false; if (x[3] === y[3]) return two2(a, b); return !x[2] || x[2] !== y[2]; }
  /* 看對面的答案就猜得到自己的答案（2027-01-01）：同一張圖、同一種職業、兩個正確答案裡有同一個重點字（No, he isn’t. He’s a nurse. ↔ a nurse）➜ 找得到別題就不配在一起；題目很少的主題找不到 ➜ 照舊 */
  var KSW = {}; 'the are isn aren don doesn does did can have has had yes not you your his her she they how old year years who what where when name for and with like likes this that there from play make watch collect listen chat visit'.split(' ').forEach(function (x) { KSW[x] = 1; });
  function pkey(q) { if (q.jp) return 'j' + String(q.jp[0]).replace(/_[mf]$/, ''); if (q.cue || q.cuet) return 'c' + pln(q.cue || '') + '|' + (q.cuet || ''); var m = String(q.q || '').match(/<svg[\s\S]*<\/svg>|<img[^>]*>/); return m ? m[0] : ''; }
  function kws(q) { var o = q.ot || q.o || []; if (q.ls || q.hw || q.dg || o.length < 3) return []; return (String(pln(o[0] || '')).toLowerCase().match(/[a-z]{3,}|\d+/g) || []).filter(function (w) { return !KSW[w]; }); }
  function k5(i) { var q = BK()[i]; return q.k5 || (q.k5 = [pkey(q), kws(q)]); }
  function ok2(a, b) { if (a == null || b == null) return true; var x = k5(a), y = k5(b); return !(x[0] && x[0] === y[0]) && !x[1].some(function (w) { return y[1].indexOf(w) >= 0; }); }
  /* 只有兩個選項、而且兩邊的選項一樣（⭕ 一樣／❌ 不一樣）：正確答案、位置都用抽的 ➜ 如果每次都相反，看別人的再反著選就會對 */
  function two2(a, b) { var f = function (i) { var q = BK()[i]; return q.k4 || (q.k4 = (q.ot || q.o || []).slice().sort().join('|')); }, q = BK()[a]; return !!(!q.hw && q.o && q.o.length === 2 && f(a) === f(b)); }   /* 用手指寫的題不算（要寫的字母一定不同）*/
  function kd(i) { var q = BK()[i]; return q.f + '|' + (q.g || pln(q.cue || '')); }
  /* 出一題給 k：f 題型、not 不要這幾題、o 另一邊的題目、g 再挑戰的時候先找同一種小題。聽力題一定配聽力題（公平、不互相干擾：老師 2026-12-29 訊息 141）*/
  function aun(i) { var a = BK()[i].au; return Array.isArray(a) ? a.length : String(a || '').split(',').length; }
  function lsk(i, o) { return o == null || !!BK()[i].ls === !!BK()[o].ls && (!BK()[i].ls || aun(i) === aun(o)); }   /* 聽力配聽力，而且一次唸的句數一樣（一句配一句、一問一答配一問一答）*/
  function pickFor(k, f, not, o, g) { var B = BK(), F0 = S.F[f] || [], sd = S.side[k], os = S.side[1 - k], L = F0.filter(function (i) { return not.indexOf(i) < 0 && okPair(o, i) && lsk(i, o); }), M, SN, w; if (!L.length) L = F0.filter(function (i) { return okPair(o, i) && lsk(i, o); }); if (!L.length) L = F0.filter(function (i) { return okPair(o, i); }); if (!L.length) L = F0.slice();
    var some = function (P) { var X = L.filter(P); if (X.length) L = X; return X.length; }, rec = function (n) { return sd.seen.slice(-n).concat(os ? os.seen.slice(-n) : []); };
    if (o == null && os) some(function (i) { return F0.some(function (j) { return j !== i && lsk(j, i) && okPair(i, j); }); }); else if (o != null && !(g && L.some(function (i) { return B[i].g === g; }) && !L.some(function (i) { return B[i].g === g && ok2(o, i); }))) some(function (i) { return ok2(o, i); });   /* 先出的人：挑一題「同一種題型裡，找得到另一題可以給對面」的 */
    if (g) { M = rec(4); some(function (i) { return B[i].g === g && M.indexOf(i) < 0; }); } else if (o != null && !B[o].hw && (B[o].o || []).length === 2) { var eq = Math.random() < .5; some(function (i) { return two2(o, i) && (qk(i)[3] === qk(o)[3]) === eq; }); }   /* 兩個選項 ➜ 答案跟對面一樣、不一樣各一半（丟銅板），看對面猜不出來 */ else if (o != null) some(function (i) { return kd(i) !== kd(o); });
    SN = sd.seen.concat(os ? os.seen : []); if (!some(function (i) { return SN.indexOf(i) < 0; })) for (w = 6; w > 0; w--) { M = rec(w); if (some(function (i) { return M.indexOf(i) < 0; })) break; }   /* 這一場兩邊都沒出過的先出；剛剛出過的（包括對面的）不馬上再出 */
    if (S.s5) L = s5New(k, f, L);   /* 🎤 口說 5 題：每一回合換單字（_sayvs.js）*/
    return L[Math.floor(Math.random() * L.length)]; }
  /* 最後再檢查一次：還是撞題 ➜ 同一種題型裡換一題 ➜ 整個主題裡找 */
  function mate(o, i, f, k, kp) { var G2 = okPair(o, i) && lsk(i, o); if (G2 && (kp || ok2(o, i))) return i;   /* kp ＝ 再挑戰的題，已經晚兩回了，不再換 */ var B = BK(), q = B[i] || {}, rn = S.side[k].seen.slice(-6), go = function (L) { L = L.filter(function (j) { return B[j].vi === undefined && okPair(o, j) && !B[j].off; }); var M = L.filter(function (j) { return rn.indexOf(j) < 0; }); if (M.length) L = M; return L.length ? L[Math.floor(Math.random() * L.length)] : -1; }, all = B.map(function (x, j) { return j; }), r = go((S.F[f] || []).filter(function (j) { return lsk(j, o) && ok2(o, j); }));
    if (r < 0) r = go(all.filter(function (j) { return S.F[B[j].f] && lsk(j, o) && ok2(o, j) && !!B[j].dg === !!B[o].dg && !!B[j].hw === !!B[o].hw && (!TOPIC || !TOPIC.seq || B[j].f === f); })); if (r >= 0) return r; if (G2) return i; r = go((S.F[f] || []).filter(function (j) { return lsk(j, o); }));
    var ty = function (x) { return String(x).replace(/^\d+/, ''); }, dh = function (j) { return !!B[j].dg === !!B[o].dg && !!B[j].hw === !!B[o].hw; };
    /* 一邊是聽力、一邊不是（同一種題型裡兩種都有）➜ 換成跟對面一樣的那一種 */ if (r < 0) r = go(all.filter(function (j) { return lsk(j, o) && dh(j) && ty(B[j].f) === ty(f); })); if (r < 0) r = go(all.filter(function (j) { return lsk(j, o) && dh(j); })); if (r < 0 && okPair(o, i)) return i;
    if (r < 0) r = go(all.filter(function (j) { return !!B[j].ls === !!q.ls && ty(B[j].f) === ty(f) && !!B[j].dg === !!q.dg && !!B[j].hw === !!q.hw; }));
    if (r < 0) r = go(all.filter(function (j) { return !!B[j].ls === !!q.ls && !!B[j].dg === !!q.dg && !!B[j].hw === !!q.hw; })); if (r < 0) r = go(all); return r < 0 ? i : r; }
  /* 右邊的題型：跟左邊不同（照學習順序的主題 ➜ 同一關，題目不同）；左邊是聽力 ➜ 右邊也是同一種聽力（一樣難，才公平）。每一種題型，兩個人出的次數差不多 */
  function pickFam2(f, o) { if (TOPIC && TOPIC.seq) return f; var B = BK(), l = !!(o != null && B[o].ls), ks = Object.keys(S.F).filter(function (x) { return S.F[x].some(function (i) { return !!B[i].ls === l; }); }); if (l || ks.length < 2) return ks.indexOf(f) >= 0 ? f : ks[0] || f; var C = S.nf || [{}, {}], sc = function (x) { return (C[0][x] || 0) - (C[1][x] || 0); }, L = shuf(ks.filter(function (x) { return x !== f; })).sort(function (a, b) { return sc(b) - sc(a); }); return ks.indexOf(f) >= 0 && sc(f) - sc(L[0]) > 2 ? f : L[0]; }   /* 左邊出過、右邊還沒出的題型先出 ➜ 一場下來兩個人每一種題型一樣多（差不到 3 題）*/
  function round() { if (S && skOn()) skArena(S); if (S && MVON()) MV12.pre(S);
    if (!S || S.over) return; S.r++; if (A3ON() && VSA3.ok()) VSA3.warm(); var two = !!(S.side[0] && S.side[1]), fq = TOPIC && TOPIC.seq ? pickFam() : null, fs = [null, null], items = [null, null], rc = [false, false], rd = [false, false], f;
    /* 每個人出自己的題：① 上次錯的類似題（2026-12-09 第九十二次 老師 1 甲：第 2 次以後 10 題，錯幾題先出幾題）② 剛剛錯的，隔 2 題換一題再考 ③ 新的題目 */
    [0, 1].forEach(function (k) { var sd = S.side[k], o = items[1 - k], j, w; if (!sd) return;
      /* 可以配對面那一題嗎（題目、句子、答案不同，聽力配聽力）*/ var fit = function (x) { var L = (S.F[x.f] || []).filter(function (i) { return i !== x.i && lsk(i, o) && okPair(o, i); }); if (!L.length) return false; var g = x.i >= 0 && (BK()[x.i] || {}).g, H = g ? L.filter(function (i) { return BK()[i].g === g; }) : L; if ((H.length ? H : L).some(function (i) { return ok2(o, i); })) return true; x.w2 = (x.w2 || 0) + 1; return x.w2 > 2; };
      sd.redo = (sd.redo || []).filter(function (x) { return S.F[x.f]; }); for (j = 0; j < sd.redo.length; j++) if (fit(sd.redo[j])) { w = sd.redo.splice(j, 1)[0]; rd[k] = true; fs[k] = w.f; items[k] = pickFor(k, w.f, [w.i], o, (BK()[w.i] || {}).g); return; }
      for (j = 0; j < sd.pend.length; j++) if (S.r - sd.pend[j].r >= 2 && S.F[sd.pend[j].f] && fit(sd.pend[j])) { w = sd.pend.splice(j, 1)[0]; rc[k] = true; fs[k] = w.f; items[k] = pickFor(k, w.f, [w.i], o, (BK()[w.i] || {}).g); return; }
      fs[k] = fq || (o == null ? pickFam() : pickFam2(fs[0], o)); if (o != null && !fit({ f: fs[k], i: -1 }) && fit({ f: fs[0], i: -1 })) fs[k] = fs[0]; items[k] = pickFor(k, fs[k], [], o); });
    f = fs[0] || fs[1]; S.lastF = f;
    [0, 1].forEach(function (k) { if (items[k] == null || !(rc[k] || rd[k]) || !isEZ(BK()[items[k]])) return; var o = items[1 - k]; items[k] = noEZ(items[k], (o != null ? [o] : []).concat(S.side[k].seen.slice(-6))); });
    if (two) { items[1] = mate(items[0], items[1], fs[1], 1, rc[1] || rd[1]); S.nf = S.nf || [{}, {}]; [0, 1].forEach(function (k) { var x = (BK()[items[k]] || {}).f; S.nf[k][x] = (S.nf[k][x] || 0) + 1; }); }
    var nO = function (i) { return BK()[i].o.length; }, base = function (n) { var b = []; for (var j = 0; j < n; j++) b.push(j); return b; };
    /* nx ＝ 正確答案不可以放的位置 */ var nxo = function (i) { var q = i != null && BK()[i]; return q && q.nx != null ? q.nx : -1; }, ordL, ordR, tr = 0;
    /* fx ＝ 選項的順序固定（①②③）➜ 對面避開它的位置 */ var FX = [0, 1].map(function (k) { return items[k] != null && (BK()[items[k]] || {}).fx || null; }), far = two && !two2(items[0], items[1]);
    if (FX[0]) ordL = FX[0].slice(); else do { ordL = shuf(base(nO(items[0] != null ? items[0] : items[1]))); } while (ordL.length > 1 && (ordL.indexOf(0) === nxo(items[0]) || far && FX[1] && ordL.indexOf(0) === FX[1].indexOf(0)) && ++tr < 60);
    tr = 0; if (FX[1]) ordR = FX[1].slice(); else do { ordR = shuf(base(nO(items[1] != null ? items[1] : items[0]))); } while (ordR.length > 1 && (ordR.indexOf(0) === nxo(items[1]) || far && ordR.indexOf(0) === ordL.indexOf(0)) && ++tr < 90);   /* 正確答案的位置（A B C D、顏色）也不同 ➜ 照抄位置也沒有用 */
    S.cur = { f: f, t0: Date.now(), q: [0, 1].map(function (k) { return S.side[k] ? { i: items[k], f: BK()[items[k]] ? BK()[items[k]].f : f, ord: ((BK()[items[k]] || {}).fx || (k ? ordR : ordL)).slice(), pick: null, ms: null, rc: rc[k], rd: rd[k], t0: Date.now(), wt: 0 } : null; }) };
    S.cur.T = T; if (!window.__VSFAST) items.forEach(function (i) { var qq = i != null && BK()[i]; if (qq && qq.ts) S.cur.T = Math.max(S.cur.T, qq.ts * 1000); });
    document.body.classList.toggle('lsn', items.some(function (i, k) { return S.side[k] && i != null && BK()[i].ls; }));
    var pm = curPM(); S.cur.pmr = pm; [0, 1].forEach(function (k) { var c = S.cur.q[k]; if (c && pm && !(BK()[c.i] || {}).dg && !(BK()[c.i] || {}).hw) c.pm = fitPM(pm, BK()[c.i]); });
    [0, 1].forEach(function (k) { if (S.side[k]) S.side[k].seen.push(oi(items[k])); draw(k); });
    scores(); document.body.classList.toggle('vfin', isFin() && !!(S.side[0] && S.side[1])); var vbt = $('#vbt'); if (vbt) vbt.textContent = isFin() ? '👑 決勝 時刻：最後 3 題 能量 ✖2' : A3ON() && VSA3.on() && a3left() > A3MIN ? '⚔️ 再答 ' + (A3N - (S.r - 1) % A3N) + ' 題 ➜ PK 對戰！' : '⚡ 能量 光束：答對 把 光球 推 向 對方';
    clearInterval(S.tk); S.tk = setInterval(tick, 100); tick();
    listen(); if (FR() && !S.cur.wait) fing([0, 1]);
    if (TRY()) VSTRY.bot(S, tap, function () { return S && S.cur; });
  }
  /* 🎧 聽力題（老師 2026-12-29 訊息 141、142：「左右兩邊 聽力題目 務必 100%不同…最公平、最公正， 100% 避免爭議, 並且 100% 不互相干擾聽力」）
     一次只有一個人聽：① 倒數 3 秒（輪到誰，誰那一半整片亮起來：「5 號 準備聽！」3 2 1；另一半蓋起來：「請安靜」）
     ② 唸兩次（聲波往那一邊跑、聲音條會動、「第 1 次」「第 2 次」）➜ ③ 馬上選（自己的時間從唸完開始）➜ ④ 換對方，一模一樣的四步。
     第 1 題左邊先、第 2 題右邊先、第 3 題左邊先…（只數聽力題）；兩個人題型一樣、唸的次數一樣、秒數一樣；兩個人都答完才一起公布。
     按大喇叭 ＝ 再聽一次（只有自己的時間裡可以按，時間繼續走）。量測 vs/_verify_turn.js */
  function vstT(k, h) { var s = $('#vst' + k); if (s) s.innerHTML = h; }
  function vno(k) { return TRY() ? VSTRY.name(k) : +String(S.side[k] && S.side[k].id || '').slice(3) + ' 號'; }
  function cov(k, h) { var e = $('#h' + k), c = e && e.querySelector('.vcov'); if (!h) { if (c) c.parentNode.removeChild(c); return; } if (!e) return; if (!c) { c = document.createElement('div'); c.className = 'vcov'; e.appendChild(c); } c.innerHTML = h; }
  /* 中間的大喇叭旁邊：現在播哪一邊（m：play 正在播放、pick 換你選、'' 收起來；n ＝ 第幾次）*/
  function strip(k, m, n) { var a = $('#vsda'), b = $('#vsdb'), w = $('#vwav'); if (!a) return; a.hidden = !m; b.hidden = w.hidden = m !== 'play'; [0, 1].forEach(function (j) { var h = $('#h' + j); if (h) h.classList.toggle('lact', !!m && j === k); }); if (!m) return; a.className = b.className = w.className = (k ? 'r ' : 'l ') + m;
    a.innerHTML = m === 'play' ? '<i>👂</i><b>' + vno(k) + '</b><u><s></s><s></s><s></s><s></s><s></s></u>' : '<i>👆</i><b>' + vno(k) + '</b><em>選答案</em>'; b.innerHTML = '<b>第 ' + n + ' 次</b><u><s class="on"></s><s' + (n > 1 ? ' class="on"' : '') + '></s></u>'; }
  function lsnOff() { var p = $('#vspk'); if (p) { p.hidden = true; p.className = ''; } strip(0, ''); cov(0, ''); cov(1, ''); [].forEach.call(document.querySelectorAll('.vcd'), function (e) { e.parentNode.removeChild(e); }); }
  function listen() { var c = S.cur, sp = $('#vspk'), L = [0, 1].filter(function (k) { return c.q[k]; }), two = L.length > 1, slow = window.__VSFAST && !window.__VSLSNSLOW, isL = function (k) { return !!BK()[c.q[k].i].ls; }; if (!L.some(isL)) return; S.ln = (S.ln || 0) + 1; if (two && S.ln % 2 === 0) L.reverse(); c.wait = 1; c.ord = L.slice();
    var dead = function () { return !S || S.cur !== c || c.rev || S.over; }, quiet = function (o, k, t, nx) { cov(o, '<i>🤫</i><b>請安靜</b><span>' + vno(k) + t + '</span>' + (nx ? '<small>等一下換你</small>' : '')); };
    L.forEach(function (k) { c.q[k].wt = 1; [].forEach.call(document.querySelectorAll('#h' + k + ' .vb'), function (x) { x.classList.add('wait'); }); });
    /* 倒數 3 秒：輪到的那一半整片亮起來 */
    var count = function (k, done) { var h = $('#h' + k), e = document.createElement('div'), n = 3; e.className = 'vcd ' + (k ? 'r' : 'l'); e.innerHTML = '<div class="vch"><i></i><i></i><i></i></div><b>' + vno(k) + '</b><span>👂 準備聽！</span><div class="vcn"></div>'; h.appendChild(e);
      (function step() { if (dead()) { if (e.parentNode) e.parentNode.removeChild(e); return; } if (!n) { e.parentNode.removeChild(e); done(); return; } e.querySelector('.vcn').innerHTML = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/><circle class="go" cx="50" cy="50" r="45"/></svg><em>' + n + '</em>'; c.cd = n; n--; setTimeout(step, slow ? 15 : 1000); })(); };
    var play = function (j) { if (dead()) return; c.turn = -1; if (j >= L.length) { c.wait = 0; lsnOff(); return; } var k = L[j], q = BK()[c.q[k].i], n = 0, o = 1 - k; c.turn = k; c.wait = 1; c.cd = 0; sp.hidden = true; strip(k, ''); if (two) cov(k, '');
      var open = function () { var x = c.q[k]; sp.classList.remove('play'); x.wt = 0; x.t0 = Date.now(); c.wait = 0; [].forEach.call(document.querySelectorAll('#h' + k + ' .vb'), function (y) { y.classList.remove('wait'); }); if (two) { strip(k, 'pick'); quiet(o, k, '在作答', !j); } vstT(k, q.hw ? '✍️ 寫 你 聽到 的 字母 ➜〔✅ 寫好了〕' : isL(k) ? '👆 選 你 聽到 的' : '👆 換你選答案'); };
      if (!isL(k)) { if (FR()) fing([k], open); else open(); return; }
      var go = function () { if (dead()) return; c.cd = 0; if (two) quiet(o, k, '在聽', !j); sp.hidden = false; sp.className = (two ? k ? 'r ' : 'l ' : '') + 'play'; vstT(k, two ? '👂 正在播放 ' + vno(k) + ' 的題目' : '👂 仔細聽（唸兩次）');
        (function one() { if (dead()) return; if (two) strip(k, 'play', n + 1); say(q.say, [], function () { if (dead()) return; n++; if (n < 2) { setTimeout(one, 600); return; } if (FR()) fing([k], open); else open(); }, q.au); })(); };
      if (two) { quiet(o, k, '要聽了', !j); count(k, go); } else go(); };
    /* 這一邊答完（或時間到）➜ 換另一邊聽 */
    c.next = function (k) { var j = L.indexOf(k); if (!two || j < 0 || c['nx' + k]) return; c['nx' + k] = 1; c.wait = 1; stopSay(); strip(k, ''); setTimeout(function () { if (j + 1 < L.length) play(j + 1); }, slow ? 20 : 700); };
    if (two) quiet(1 - L[0], L[0], isL(L[0]) ? '要聽了' : '在作答', 1);
    setTimeout(function () { play(0); }, slow ? 50 : two ? 250 : 500); }
  /* 🖐 前面的觸控螢幕（不用平板）：題目出來 ➜ 全班先用手指比 1、2、3（大螢幕倒數）➜ 兩位選手才可以點（2027-01-02）。
     倒數幾秒：短文、表格 8 秒，聽力題聽完 3 秒，其他 5 秒。老師不要 ➜ 開始頁〔🖐 全班先比手指：關〕*/
  function FR() { return !!(TRY() && VSTRY.fr); }
  function fing(ks, done) { var c = S.cur, e = $('#vfing'), n = window.__VSFAST ? 1 : Math.max.apply(null, ks.map(function (k) { var q = BK()[c.q[k].i]; return q.ls ? 3 : /f2ps|f2tb/.test(q.q) ? 8 : 5; }));
    if (VSTRY.fg === 0) { if (done) done(); return; }
    if (!e) { e = document.createElement('div'); e.id = 'vfing'; document.body.appendChild(e); }
    ks.forEach(function (k) { c.q[k].wt = 1; vstT(k, '✋ 選手等一下'); [].forEach.call(document.querySelectorAll('#h' + k + ' .vb'), function (x) { x.classList.add('wait'); }); });
    (function step() { if (!S || S.cur !== c || c.rev || S.over) { e.className = ''; return; }
      if (n) { e.className = 'on'; e.innerHTML = '<i>🖐</i><b>全班比手指</b><em>' + n + '</em>'; n--; setTimeout(step, window.__VSFAST ? 40 : 1000); return; }
      e.className = 'on go'; e.innerHTML = '<i>👆</i><b>選手，點！</b>'; setTimeout(function () { if (/go/.test(e.className)) e.className = ''; }, 1400);
      if (done) { done(); return; }
      ks.forEach(function (k) { c.q[k].wt = 0; c.q[k].t0 = Date.now(); vstT(k, '👆 選一個答案'); [].forEach.call(document.querySelectorAll('#h' + k + ' .vb'), function (x) { x.classList.remove('wait'); }); }); })(); }
  function TT() { return S && S.cur && S.cur.T || T; }
  /* 每一邊算自己的時間（聽力題唸完才開始）；兩邊都答了或時間到 ➜ 一起公布 */
  function tick() { if (!S || !S.cur || S.cur.rev) return; var now = Date.now(), mx = 0, op = 0, no = 0; [0, 1].forEach(function (k) { var x = S.cur.q[k], b = $('#h' + k + ' .vtb i'), l; if (!x) return; l = x.wt ? TT() : Math.max(0, TT() - (now - x.t0)); if (b) b.style.width = (l / TT() * 100) + '%'; if (x.pick != null) return; no = 1; if (l > 0) { op = 1; if (S.cur.turn == null || S.cur.turn < 0 || S.cur.turn === k) mx = Math.max(mx, l); } else if (!x.out) { x.out = 1; if (S.cur.next) S.cur.next(k); [].forEach.call(document.querySelectorAll('#h' + k + ' .vb'), function (y) { y.disabled = true; y.classList.add('dim'); }); vstT(k, '⏰ 時間到，等對方…'); } });
    var sc = $('#vsec'); if (sc) sc.textContent = Math.ceil(mx / 1000); if (!op && no) reveal(); }
  function draw(k) {
    var h = $('#h' + k), sd = S.side[k]; if (!sd) { h.innerHTML = '<div class="vsolo">🙋 這 一邊 沒有 人<br><small>（一個 人 練習）</small></div>'; h.className = 'vh off'; return; }
    var c = S.cur.q[k], q = BK()[c.i];
    if (q.hw && window.VSHW) { h.className = 'vh hwq' + (q.ls ? ' lsk' : ''); h.innerHTML = '<div class="vtb"><i></i></div>' + (c.rc ? '<div class="vrc">🔁 再 挑戰：剛剛 錯 的</div>' : c.rd ? '<div class="vrc">🔁 上次 錯 的 類似 題</div>' : '') +
      '<div class="vq en rich">' + q.q + '</div><div class="vhw"><div class="vhwh"></div><div class="vhwb"><button class="er" type="button">🧽 擦掉</button><button class="go" type="button">✅ 寫好了</button></div></div><div class="vst" id="vst' + k + '">✍️ 聽完 再 寫</div>'; hwUI(k, q, c); return; }
    h.className = 'vh' + (q.ls ? ' lsk' : ''); h.innerHTML = '<div class="vtb"><i></i></div>' + (q.cue || q.cuet ? '' : '') + (c.rc ? '<div class="vrc">🔁 再 挑戰：剛剛 錯 的 句型</div>' : c.rd ? '<div class="vrc">🔁 上次 錯 的 類似 題</div>' : '') +
      (q.jp ? '<div class="vcue vjob"><img src="../jobpic/' + q.jp[0] + '.webp" alt=""><b class="keepsp">' + esc(q.jp[1]) + '</b></div>' : q.cue || q.cuet ? '<div class="vcue"><span class="vce">' + esc(q.cue) + '</span>' + (q.cuet ? '<span class="vct en">' + esc(q.cuet) + '</span>' : '') + '</div>' : '') +
      (c.pm === 'spot' || c.pm === 'train' ? '<div class="vpmq">' + PMS[c.pm][0] + ' ' + PMS[c.pm][3] + (c.pm === 'train' && q.az ? '<small>' + esc(q.az) + '</small>' : '') + '</div>' : '') + '<div class="vq en' + (q.gl ? ' rich' : '') + (c.pm === 'train' ? ' pmhide' : '') + '">' + (q.rt && (c.rc || c.rd) ? q.rt : q.html ? q.q : esc(q.q)).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>') + '</div>' +
      (q.dg ? dgHTML(k, q) : c.pm ? pmHTML(k, q, c) : '<div class="vo' + (q.pk ? ' ' + q.pk : '') + '">' + c.ord.map(function (oi, j) { return '<button class="vb en" data-s="' + k + '" data-o="' + oi + '"><em>' + (FR() ? '1234' : 'ABCD').charAt(j) + '</em>' + (q.html ? q.o[oi] : esc(q.o[oi])) + '<i class="vlk">🔒</i></button>'; }).join('') + '</div>') +
      '<div class="vst" id="vst' + k + '">' + (q.dg ? '👆 拖 中文 方塊 到 英文 字 下面（放錯 了 可以 再 拖、可以 互相 交換）' : c.pm ? PMS[c.pm][2] : '👆 選 一個 答案') + '</div>';
    if (c.pm) h.classList.add('pm', 'pm-' + c.pm);
    zhUI(k, q, c);
    if (q.dg) dgUI(k, q, c); else if (c.pm) pmUI(k, q, c);
    qfit(k);
  }
  /* 2026-12-25 第一百五十次：題目頁放不下（直的平板、長句子、短文）＝ 一階一階縮小：q1 選項 ➜ q2 題目 ➜ q3、q4 再小一點。以前選項第三行被下一格蓋住、短文的第 4 個選項看不到。量測 vs/_verify_q.js */
  function qfit(k) { var h = $('#h' + k); if (!h || !S || !S.side[k]) return; var o1 = document.body.classList.contains('one1'), Q = (o1 ? ['nz'] : []).concat(['q1', 'q2', 'q3', 'q4'], h.querySelector('.vspot,.vtrain,.vrsky,.varena,.vtf') ? ['q5', 'q6'] : []), over = function () { var sk = h.querySelector('.vrsky'), R = sk ? sk.querySelectorAll('.vrune') : [], z = R[R.length - 1]; if (R[1] && ((z.offsetTop - R[0].offsetTop) / (R.length - 1) < Math.max.apply(null, [].map.call(R, function (e) { return e.offsetHeight; })) || z.offsetTop + z.offsetHeight > sk.clientHeight + 1)) return true; if (o1) { var v = h.querySelector('.vq'); if (v && v.scrollHeight > v.clientHeight + 1) return true; } var ar = h.querySelector('.varena'), u = ar && ar.querySelector('.vduo'); if (ar && (ar.scrollHeight > ar.clientHeight + 1 || u && [].some.call(ar.querySelectorAll('.vorb'), function (b) { return b.offsetTop + b.offsetHeight > u.offsetTop + 1; }))) return true; var vo = NW() && h.querySelector('.vo'); return vo && vo.scrollHeight > vo.clientHeight + 1 || h.scrollHeight > h.clientHeight + 1 || h.scrollWidth > h.clientWidth + 1 || [].some.call(h.querySelectorAll('.vo .vb,.varena .vb'), function (b) { return b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1; }); };
    h.classList.remove('q5', 'q6'); Q.forEach(function (t) { h.classList.remove(t); }); if (FR() && frfit(h)) return; Q.forEach(function (t) { if (over()) h.classList.add(t); }); if (FR()) frfit(h, 1); }   /* 一人一台（one1）：先拿掉放大（nz），再照兩個人的順序縮 */
  /* 前面的觸控螢幕：題目和選項的字放到最大，坐在後面也看得到（題目不多換行、選項最多兩行、不超出格子、不碰到左上角的號碼）。
     m ＝ 1 ➜ 只調選項（題目太長，用 qfit 縮過以後）；題目放不下 ➜ 回 false */
  function frfit(h, m) { var v = h.querySelector('.vq'), vo = h.querySelector('.vo'), B = [].slice.call(h.querySelectorAll('.vo:not(.f2p) .vb')), z, f; if (!v || h.classList.contains('fb')) return true;
    var X = [].filter.call(v.querySelectorAll('*'), function (e) { return !e.closest('svg') && [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim() || n.nodeType === 1 && n.className === 'vbl'; }); });   /* 空格（底線）跟旁邊的字一起放大，才會在同一條線上 */
    X.forEach(function (e) { e.style.fontSize = ''; }); B.forEach(function (b) { b.style.fontSize = ''; });
    var Z = X.map(function (e) { return parseFloat(getComputedStyle(e).fontSize); }), rg = document.createRange(),
      rows = function (e) { var T = [], n = 0; if (e.nodeType === 3) rg.selectNode(e); else rg.selectNodeContents(e); [].forEach.call(rg.getClientRects(), function (r) { if (r.width > 2 && r.height > 6 && !T.some(function (t) { return Math.abs(t - (r.top + r.bottom) / 2) < r.height * .45; })) { T.push((r.top + r.bottom) / 2); n++; } }); return n; },
      tx = function (b) { var n = 0; [].forEach.call(b.childNodes, function (x) { if (!/^(EM|I)$/.test(x.nodeName)) n = Math.max(n, rows(x)); }); return n; },
      over = function (s) { return h.scrollHeight > h.clientHeight + 1 || h.scrollWidth > h.clientWidth + 1 || v.scrollWidth > v.clientWidth + 1 || v.scrollHeight > v.clientHeight + 1 || vo && vo.scrollHeight > vo.clientHeight + 1 || s && B.some(function (b) { var w = 0, hit = 0, e = b.querySelector('em').getBoundingClientRect(), f = parseFloat(getComputedStyle(b).fontSize);
        [].forEach.call(b.childNodes, function (x) { if (/^(EM|I)$/.test(x.nodeName)) return; rg.selectNode(x); [].forEach.call(rg.getClientRects(), function (r) { var y = (r.height - f) / 2, cx = (e.left + e.right) / 2, cy = (e.top + e.bottom) / 2, dx = Math.max(r.left - cx, 0, cx - r.right), dy = Math.max(r.top + y - cy, 0, cy - r.bottom + y); w = Math.max(w, r.width); if (r.width > 2 && dx * dx + dy * dy < e.width * e.width / 4) hit = 1; }); });
        return hit || w > b.clientWidth - 14 || b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1; }); },
      H1 = v.scrollHeight, set = function (k) { X.forEach(function (e, i) { e.style.fontSize = k === 1 ? '' : Z[i] * k + 'px'; }); }, big = function (f) { B.forEach(function (b) { b.style.fontSize = f ? f + 'px' : ''; }); };
    if (!m) { big(21); for (z = 1.9; z > .95; z -= .1) { set(z < 1.04 ? 1 : z); if (!over() && v.scrollHeight <= H1 * z * 1.04 && (z < 1.04 || !B[0] || B[0].offsetHeight > innerHeight * .15)) break; } if (z <= .95) { set(1); big(0); return false; } }
    for (f = Math.min(130, innerHeight * .13); B.length && f > 21; f -= 2) { big(f); if (!over(1) && B.every(function (b) { return tx(b) <= 2; })) break; }
    return true; }
  /* 2026-12-25 第一百五十次（老師）：🔁 類似題 ➜ 題目每一個英文字正下方一定有中文，沒有按鈕（vs/_zh150.js；選項不放）*/
  function zhUI(k, q, c) { if (!(c.rc || c.rd) || c.pm === 'train' || q.dg || q.hw || !window.VSZH || (TOPIC && /^ph/.test(TOPIC.k || ''))) return;   /* 自然發音只考聲音 ＝ 不放中文 */ var h = $('#h' + k), v = h.querySelector('.vq'); if (VSZH) VSZH.X = TOPIC && TOPIC.zx || null; if (v && VSZH.mark([h.querySelector('.vcue .vct'), v], q)) { h.classList.add('zhon'); if (VSZH.n > 14) h.classList.add('zhlong'); } }
  /* 2026-12-11 第一百零五次 D：✍️ 寫字 題（聽完 才 可以 寫；超出 格子 第一次 ＝ 再 寫 一次、不 算 錯）*/
  function hwUI(k, q, c) { var h = $('#h' + k), host = h.querySelector('.vhwh'), er = h.querySelector('.er'), go = h.querySelector('.go');
    var lock = function () { return !S || !S.cur || c.wt || c.out || S.cur.rev || c.pick != null; };
    var pad = new VSHW.Pad(host, { h: function () { var r = h.getBoundingClientRect(), used = 0; [].forEach.call(h.children, function (x) { if (!x.classList.contains('vhw') && getComputedStyle(x).position !== 'absolute') used += x.getBoundingClientRect().height + 10; });
      return Math.max(150, Math.min(r.height - used - 110, (r.width - 30) / 3.4 * 3.5)); }, lock: lock });
    c.pad = pad;
    er.onclick = function () { if (lock()) return; pad.clear(); };
    go.onclick = function () { if (lock()) return; if (pad.empty()) { $('#vst' + k).innerHTML = '✍️ 先 寫 一個 字母'; return; }
      var D = VSHW.decide(pad.strokes(), q.hw, c.out1);
      if (D.k === 'out') { c.out1 = 1; pad.clear(); $('#vst' + k).innerHTML = '⚠️ 超出 格子 了！再 寫 一次（不 算 錯）'; return; }
      var ok = D.k === 'ok'; c.my = ok ? q.hw : VSHW.why(D, q.hw); c.noh = 1; host.querySelector('.vpad').classList.add('lk'); er.disabled = go.disabled = true; tap(k, ok ? 0 : 1); }; }
  /* ══ 2026-12-10 第九十九次（老師：明天 8:20 三、四年級 用「⚔️ 5 種 新 遊戲 模式」＝ 第七十二次 E 計畫 的 5 種）══
     同 一套 題目、同 一套 計分（💯＋⚡）、同 一個 答錯頁；只 換「怎麼 作答」：
     🐉 魔龍 撈星（點 飄 的 星星）、🔍 找碴 大師（點 錯 的 字 ➜ 二選一 改 對）、🚂 句子 列車（點 兩節 車廂 交換 ➜ 開車）、⚡ 閃電 真假（⭕ 對／❌ 不對）、🎈 魔法 氣球（點 往上 飄 的 氣球）。
     大螢幕 cfg.pm：'' ＝ 原本 四選一、名字 ＝ 一種 玩法（A）、'auto' ＝ 每 一回合 自動 換（B）。題目 不 適合（例：沒有 英文 句子）＝ 自動 改 用 🐉。 */
  /* 2026-12-16 第一百二十次（老師 看完 預覽 頁 listen/2026-12-15_F「暫時 都 同意」）：
     🐉 ➜ 🐾 戰士 寵物（自己 在 戰神之路 選 的 戰士＋寵物；點 對 的 光球 ＝ 寵物 衝 過去 撈）、🎈 ➜ ☄️ 流星 符文（符文 劃過 星空，點 對 ＝ 戰士 放 魔法彈）、
     ⚡ 真假 兩步（選 ❌ 還 要 點 出 錯 的 字）、🔍 找碴 掃描 光、🚂 列車 一節 一節 亮＋正下方 中文（兩 人 都 答完 才 演 ＝ 不 洩 答案）。
     代號 dragon／balloon 不 改（大螢幕 舊 設定、成績 不 受 影響）。題目、計分（💯、⚡）一個 字 都 不 改。 */
  var PMS = { dragon: ['🐾', '戰士 寵物', '👆 點 對 的 光球 ➜ 寵物 衝 過去 撈', '點 對 的 光球'], spot: ['🔍', '找碴 掃描', '👆 ① 點 錯 的 字 ➜ ② 選 對 的', '這 一句 有 一個 字 錯 了！先 點 錯 的 字'],
    train: ['🚂', '句子 列車', '👆 點 兩節 車廂 ＝ 交換 ➜ 排好 按〔🚂 開車〕', '車廂 亂 了！排 成 對 的 句子'], tf: ['⚡', '真假 兩步', '👆 ① 對 嗎？⭕／❌ ➜ 選 ❌ 還 要 ② 點 出 錯 的 字', '這 個 答案 對 不 對？'], balloon: ['☄️', '流星 符文', '👆 符文 劃過 星空 ➜ 點 對 的', '點 對 的 符文'] };
  var PMORD = ['dragon', 'tf', 'spot', 'train', 'balloon'];
  function curPM() { var m = CRP && CRP.pm || window.__VSPM || ''; if (m === 'auto') return PMORD[(S.r - 1) % PMORD.length]; return PMS[m] ? m : ''; }
  var plain = function (h) { return String(h == null ? '' : h).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim(); };
  var oText = function (q, i) { return q.ot && q.ot[i] != null ? String(q.ot[i]) : plain(q.o[i]); };
  var nrm = function (t) { return String(t).replace(/’/g, "'").toLowerCase(); };
  /* 🔍 找碴：正確 答案 在 句子 裡（只 出現 一次）、錯 的 選項 跟 它 一樣 長 而且 只 差 一個 字 ＝ 把 那 一個 字 換 成 錯 的 放 進 句子 */
  function spotOf(q) { if (!q.say || q.ls || q.o.length < 2) return null; var s = String(q.say), a = oText(q, 0); if (!a || !/[A-Za-z]/.test(a)) return null;
    var re = new RegExp("(^|[^A-Za-z'’])(" + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]") + ")(?=$|[^A-Za-z'’])", 'i'), m = re.exec(s); if (!m || re.exec(s.slice(m.index + m[0].length))) return null;
    var at = m.index + m[1].length, pre = s.slice(0, at); if (pre && !/\s$/.test(pre)) return null;
    var ta = m[2].split(' '), w = []; for (var j = 1; j < q.o.length; j++) { var b = oText(q, j); if (!b || !/^[A-Za-z’'.,?! ]+$/.test(b)) continue; var tb = b.split(' '); if (tb.length !== ta.length) continue;
      var d = []; for (var x = 0; x < ta.length; x++) if (nrm(ta[x]).replace(/[.,?!]/g, '') !== nrm(tb[x]).replace(/[.,?!]/g, '')) d.push(x); if (d.length === 1) w.push({ j: j, x: d[0], bad: tb[d[0]].replace(/[.,?!]+$/, ''), ok: ta[d[0]].replace(/[.,?!]+$/, '') }); }
    if (!w.length) return null; return { s: s, at: at, a: m[2], pre: pre.split(' ').filter(Boolean).length, w: w }; }
  function trainOf(q) { if (!q.say || q.ls) return null; var W = String(q.say).replace(/\s+/g, ' ').trim().split(' '); if (W.length < 3 || W.length > 8) return null;
    if (W.some(function (x) { return !/[A-Za-z]/.test(x); })) return null; var seen = {}; if (W.some(function (x) { var k = nrm(x); if (seen[k]) return true; seen[k] = 1; return false; })) return null; return W; }
  function fitPM(pm, q) { if (!q) return ''; if (q.pma) return q.pma.indexOf(pm) >= 0 ? pm : q.pma[0] || '';   /* 期末主題：這一題可以用哪幾種玩法（圖、短文 ＝ 四選一）*/ if (pm === 'spot' && !spotOf(q)) return trainOf(q) ? 'train' : 'dragon'; if (pm === 'train' && !trainOf(q)) return spotOf(q) ? 'spot' : 'dragon'; if (pm === 'tf' && q.o.length < 2) return 'dragon'; return pm; }
  /* ⚡ 真假 第 2 步：錯 的 答案 跟 正確 答案 一樣 長、只 差 一個 字 ＝ 那 一個 字 的 位置；不是 ＝ -1（只 做 第 1 步）*/
  function tfDiff(q, j) { var a = oText(q, 0).split(' '), b = oText(q, j).split(' '); if (a.length !== b.length || !/^[A-Za-z’'.,?! ]+$/.test(oText(q, j))) return -1; var d = [];
    for (var x = 0; x < a.length; x++) if (nrm(a[x]).replace(/[.,?!]/g, '') !== nrm(b[x]).replace(/[.,?!]/g, '')) d.push(x); return d.length === 1 ? d[0] : -1; }
  /* 🚂 正下方 中文：從 逐字 中文（ag／gl）拿 */
  function glossOf(q) { var M = {}; (q.gl ? [].concat.apply([], q.gl.map(function (l) { return l.t; })) : q.ag || []).forEach(function (x) { if (x && x[0] && x[1]) M[nrm(String(x[0]).replace(/[.,?!]+$/, ''))] = x[1]; }); return M; }
  /* 自己 的 戰士、寵物（戰神之路 選 的；拿不到 ＝ 網站 的 預設 圖）*/
  var HDEF = [['b31', 'p07'], ['g57', 'p03']];
  function rimg(id) { return '../rpg/' + (/^s\d{4}$/.test(id) ? 'shop/' + id : (/^[bg]/.test(id) ? 'chars/' : /^w/.test(id) ? 'weapons/' : 'pets/') + id) + '.jpg'; }
  function heroOf(k) { var sd = S && S.side[k], e = sd && sd.eq || {}; return [rimg(e.h || HDEF[k][0]), rimg(e.p || HDEF[k][1])]; }
  function optBtn(k, q, oi, cls, extra) { return '<button class="vb en ' + cls + '" data-s="' + k + '" data-o="' + oi + '"' + (extra || '') + '><span class="vbt">' + (q.html ? q.o[oi] : esc(q.o[oi])) + '</span><i class="vlk">🔒</i></button>'; }
  function pmHTML(k, q, c) { var pm = c.pm, HI = heroOf(k);
    if (pm === 'dragon') return '<div class="varena">' + c.ord.map(function (oi, j) { return optBtn(k, q, oi, 'vorb s' + j, ' style="--d:-' + (j * .6).toFixed(1) + 's"'); }).join('') + '<div class="vduo"><img class="vhero" src="' + HI[0] + '" alt=""><img class="vpet" src="' + HI[1] + '" alt=""></div></div>';
    if (pm === 'balloon') return '<div class="vrsky">' + c.ord.map(function (oi, j) { return optBtn(k, q, oi, 'vrune r' + j, ' style="top:' + (4 + j * 17) + '%;--t:' + (9 + j * 1.3).toFixed(1) + 's;--d:-' + (j * 2.3 + Math.random() * 2).toFixed(1) + 's"'); }).join('') + '<img class="vcaster" src="' + HI[0] + '" alt=""></div>';
    if (pm === 'tf') { var wr = c.ord.filter(function (x) { return x !== 0; }), cand = Math.random() < .5 ? 0 : wr[Math.floor(Math.random() * wr.length)], w0 = wr[0]; c.tf = cand; c.tfbi = cand === 0 ? -1 : tfDiff(q, cand);
      var two = cand !== 0 && c.tfbi >= 0, card = two ? oText(q, cand).split(' ').map(function (t, x) { return '<span class="vtw' + (x === c.tfbi ? ' bad' : '') + '" data-x="' + x + '">' + esc(t) + '</span>'; }).join(' ') : (q.html ? q.o[cand] : esc(q.o[cand]));
      return '<div class="vtf"><div class="vtfc en">' + card + '</div><div class="vtfb"><button class="vb vyes" data-s="' + k + '" data-o="' + (cand === 0 ? 0 : cand) + '">⭕<small>對</small><i class="vlk">🔒</i></button>' +
        (two ? '<button class="vb vno vtf2" type="button">❌<small>不對</small><i class="vlk">🔒</i></button>' : '<button class="vb vno" data-s="' + k + '" data-o="' + (cand === 0 ? w0 : 0) + '">❌<small>不對</small><i class="vlk">🔒</i></button>') + '</div></div>'; }
    if (pm === 'spot') { var sp = spotOf(q), W = sp.w[Math.floor(Math.random() * sp.w.length)], b2 = oText(q, W.j); c.sp = { w: W.j };
      var S2 = sp.s.slice(0, sp.at) + b2 + sp.s.slice(sp.at + sp.a.length), bi = sp.pre + W.x;
      var html = S2.split(' ').filter(Boolean).map(function (t, x) { return '<button class="vsw' + (x === bi ? ' bad" data-x="1' : '') + '">' + esc(t) + '</button>'; }).join(' ');
      return '<div class="vspot"><div class="vsen en vscan">' + html + '</div><div class="vfix" hidden><div class="vfxq">② 要 換 成 哪 一個？</div>' + shuf([[0, W.ok], [W.j, W.bad]]).map(function (x) { return '<button class="vb en vfx" data-s="' + k + '" data-o="' + x[0] + '"><span class="vbt">' + esc(x[1]) + '</span><i class="vlk">🔒</i></button>'; }).join('') + '</div></div>'; }
    if (pm === 'train') { var W = trainOf(q), ord = derange(W.length, W.map(function (x, i) { return i; })), G = glossOf(q); c.tr = { W: W, o: ord, G: G };
      return '<div class="vtrain"><div class="vcars en">' + ord.map(function (wi, j) { return '<button class="vcar" data-j="' + j + '"><span>' + esc(W[wi]) + '</span><small class="keepsp">' + esc(G[nrm(W[wi].replace(/[.,?!]+$/, ''))] || '') + '</small></button>'; }).join('') + '<span class="vloco">🚂</span></div><button class="vb vgo" data-s="' + k + '" data-o="0">🚂 開車 ✔<i class="vlk">🔒</i></button></div>'; }
    return ''; }
  function pmUI(k, q, c) { var h = $('#h' + k), busy = function () { return !S || !S.cur || S.cur.rev || c.pick != null || c.wt || c.out; };
    if (c.pm === 'dragon') [].forEach.call(h.querySelectorAll('.vorb'), function (b) { b.addEventListener('click', function () { setTimeout(function () { if (c.pick == null || +b.getAttribute('data-o') !== c.pick) return; var pet = h.querySelector('.vpet'); if (!pet) return;
      var p = pet.getBoundingClientRect(), t = b.getBoundingClientRect(); pet.style.transform = 'translate(' + Math.round(t.left + t.width / 2 - p.left - p.width / 2) + 'px,' + Math.round(t.top + t.height / 2 - p.top - p.height / 2) + 'px) scale(1.25)'; }, 0); }); });
    if (c.pm === 'balloon') [].forEach.call(h.querySelectorAll('.vrune'), function (b) { b.addEventListener('click', function () { setTimeout(function () { if (c.pick == null || +b.getAttribute('data-o') !== c.pick) return; var sky = h.querySelector('.vrsky'), cs = h.querySelector('.vcaster'); if (!sky || !cs) return; sky.classList.add('lock');
      var r = sky.getBoundingClientRect(), c1 = cs.getBoundingClientRect(), t = b.getBoundingClientRect(), bo = document.createElement('i'); bo.className = 'vbolt';
      bo.style.left = (c1.left - r.left + c1.width / 2 - 11) + 'px'; bo.style.top = (c1.top - r.top) + 'px'; sky.appendChild(bo);
      requestAnimationFrame(function () { bo.style.left = (t.left - r.left + t.width / 2 - 11) + 'px'; bo.style.top = (t.top - r.top + t.height / 2 - 11) + 'px'; }); setTimeout(function () { bo.remove(); }, 800); }, 0); }); });
    if (c.pm === 'tf') { [].forEach.call(h.querySelectorAll('.vyes,.vno'), function (b) { b.addEventListener('click', function () { if (busy() || b.classList.contains('vtf2')) return; var y = b.classList.contains('vyes'); c.my = (y ? '⭕ 對：' : '❌ 不對：') + plain(q.o[c.tf]); if (!y && c.tf === 0) c.noh = 1; }); });
      var t2 = h.querySelector('.vtf2'); if (t2) t2.onclick = function () { if (busy() || c.tf2) return; c.tf2 = 1; var cd = h.querySelector('.vtfc'); cd.classList.add('pick', 'vscan'); [].forEach.call(h.querySelectorAll('.vtfb button'), function (x) { x.disabled = true; x.classList.add('dim'); });
        $('#vst' + k).innerHTML = '② 👆 點 出「錯 在 哪 一個 字」';
        [].forEach.call(cd.querySelectorAll('.vtw'), function (w) { w.onclick = function () { if (busy()) return; var hit = w.classList.contains('bad'); w.classList.add(hit ? 'hit' : 'miss');
          if (hit) { cd.classList.remove('vscan'); cd.classList.add('vflash'); } else c.my = '❌ 不對，但 點 了「' + w.textContent + '」（不是 錯 的 字）'; tap(k, hit ? 0 : c.tf); }; }); }; }
    if (c.pm === 'spot') { [].forEach.call(h.querySelectorAll('button.vsw'), function (b) { b.onclick = function () { if (busy() || h.querySelector('.vsw.hit')) return;
      if (b.getAttribute('data-x')) { b.classList.add('hit'); var sn = h.querySelector('.vsen'); sn.classList.remove('vscan'); sn.classList.add('vflash'); h.querySelector('.vfix').hidden = false; $('#vst' + k).innerHTML = '💥 找到 了！② 選 對 的 字'; }
      else { b.classList.add('miss'); c.my = b.textContent + '（不是 錯 的 字）'; tap(k, c.sp.w); } }; }); }
    if (c.pm === 'train') { var sel = null, cars = function () { return [].slice.call(h.querySelectorAll('.vcar')); };
      var put = function (e) { var wi = c.tr.o[+e.getAttribute('data-j')], w = c.tr.W[wi]; e.querySelector('span').textContent = w; e.querySelector('small').textContent = c.tr.G[nrm(w.replace(/[.,?!]+$/, ''))] || ''; };
      cars().forEach(function (b) { b.onclick = function () { if (busy()) return; if (sel == null) { sel = b; b.classList.add('sel'); return; } if (sel === b) { b.classList.remove('sel'); sel = null; return; }
        var a1 = +sel.getAttribute('data-j'), a2 = +b.getAttribute('data-j'), t = c.tr.o[a1]; c.tr.o[a1] = c.tr.o[a2]; c.tr.o[a2] = t; put(sel); put(b);
        sel.classList.remove('sel'); sel.classList.add('sw'); b.classList.add('sw'); var s1 = sel; setTimeout(function () { s1.classList.remove('sw'); b.classList.remove('sw'); }, 350); sel = null; }; });
      h.querySelector('.vgo').onclick = function (e) { e.stopPropagation(); if (busy()) return; var good = c.tr.o.every(function (wi, j) { return wi === j; }), wi1 = c.ord.filter(function (x) { return x !== 0; })[0];
        c.my = c.tr.o.map(function (wi) { return c.tr.W[wi]; }).join(' '); this.setAttribute('data-o', good ? 0 : wi1); tap(k, good ? 0 : wi1); }; } }
  /* 🚂 兩 人 都 答完 才 演（不 洩 答案 給 對方）：排 對 的 那 一邊 一節 一節 亮＋正下方 中文 ➜ 開走；回傳 要 多少 毫秒 */
  function trainShow(k) { var h = $('#h' + k), cs = [].slice.call(h.querySelectorAll('.vcar')), st = $('#vst' + k), W = S.cur.q[k].tr.W, i = 0, ms = window.__VSFAST ? 60 : 420;
    var box = h.querySelector('.vcars'); if (!box || !cs.length) return 0; box.classList.add('rd');
    (function one() { if (!S || !S.cur || S.cur.rev) return; if (i > 0) cs[i - 1].classList.remove('read'); if (i >= cs.length) { box.classList.add('done', 'go'); return; }
      cs[i].classList.add('read'); if (st) st.innerHTML = '🚂 ' + esc(W.slice(0, i + 1).join(' ')); i++; setTimeout(one, ms); })();
    return ms * (cs.length + 1) + (window.__VSFAST ? 50 : 700); }
  /* ── ⚡ 能量 光束 拔河、🔥 連對、👑 決勝（只 是 遊戲 感：不 乘 在 💯／⚡ 分數 上）── */
  function isFin() { if (!S) return false; if (live()) { if (!CRP.left) return false; var l = CRP.left - (Date.now() - (CRP.lat || 0)); return l > 0 && l <= 3 * (T + 3000); } var L = lim(); return !!L && S.r > L - 3; }
  function mult(sd) { var m = sd.st >= 5 ? 3 : sd.st >= 3 ? 2 : 1; return isFin() ? m * 2 : m; }
  function fxCan(k) { var h = $('#h' + k), c = h.querySelector('canvas.vhfx'); if (!c) { c = document.createElement('canvas'); c.className = 'vhfx'; h.appendChild(c); }
    var r = h.getBoundingClientRect(), d = window.devicePixelRatio || 1; if (c.width !== Math.round(r.width * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); } c._d = d; c._p = c._p || []; return c; }
  function burst(k, m) { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; var c = fxCan(k), W = c.width, H = c.height, n = 16 * m;
    for (var i = 0; i < n; i++) { var a = Math.random() * Math.PI * 2, v = (2 + Math.random() * 5) * c._d * (1 + m * .3); c._p.push({ x: W / 2, y: H * .4, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, h: m >= 3 ? 18 : m >= 2 ? 40 : 160 }); }
    if (c._run) return; c._run = 1; var g = c.getContext('2d');
    (function f() { g.clearRect(0, 0, c.width, c.height); c._p = c._p.filter(function (p) { p.x += p.vx; p.y += p.vy; p.vy += .08 * c._d; p.l -= .022; g.globalAlpha = Math.max(0, p.l); g.fillStyle = 'hsl(' + p.h + ',100%,62%)'; g.beginPath(); g.arc(p.x, p.y, 4 * c._d, 0, 7); g.fill(); return p.l > 0; });
      g.globalAlpha = 1; if (c._p.length && document.body.contains(c)) requestAnimationFrame(f); else c._run = 0; })(); }
  function ult(k, t) { var d = document.createElement('div'); d.className = 'vult'; d.textContent = t; $('#h' + k).appendChild(d); setTimeout(function () { d.remove(); }, 1400); }
  var BM = { v: 0, show: 0, on: 0 };
  function beamOn() { var both = !!(S && S.side[0] && S.side[1]); document.body.classList.toggle('vbm', both); if (!both || BM.on) return; BM.on = 1;
    var c = $('#vbeam canvas'), g = c && c.getContext('2d'), sh = 0; if (!g) return;
    (function f() { if (!document.body.classList.contains('vbm')) { BM.on = 0; return; } var r = c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      if (c.width !== Math.round(r.width * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
      BM.show += (BM.v - BM.show) * .08; sh += .06; var W = c.width, H = c.height, mid = W / 2 + BM.show * W * .38, y = H / 2, th = H * .34; g.clearRect(0, 0, W, H);
      var gl = g.createLinearGradient(W * .06, 0, mid, 0); gl.addColorStop(0, 'rgba(47,107,255,.15)'); gl.addColorStop(1, '#4F8BFF'); g.fillStyle = gl; g.fillRect(W * .06, y - th / 2, Math.max(0, mid - W * .06), th);
      var gr = g.createLinearGradient(mid, 0, W * .94, 0); gr.addColorStop(0, '#FF4F8B'); gr.addColorStop(1, 'rgba(255,79,139,.15)'); g.fillStyle = gr; g.fillRect(mid, y - th / 2, Math.max(0, W * .94 - mid), th);
      for (var i = 0; i < 5; i++) { var a = sh + i; g.strokeStyle = 'rgba(255,255,255,' + (.22 + .2 * Math.sin(a)) + ')'; g.lineWidth = 2 * d; g.beginPath(); g.moveTo(W * .06, y + Math.sin(a * 1.7) * th * .3); g.lineTo(W * .94, y + Math.cos(a) * th * .3); g.stroke(); }
      var rad = H * .46 * (1 + .08 * Math.sin(sh * 3)), gg = g.createRadialGradient(mid, y, 0, mid, y, rad); gg.addColorStop(0, '#fff'); gg.addColorStop(.35, '#FFE082'); gg.addColorStop(1, 'rgba(255,213,79,0)'); g.fillStyle = gg; g.beginPath(); g.arc(mid, y, rad, 0, 7); g.fill();
      requestAnimationFrame(f); })(); }
  /* 答對 ＝ 光球 往 對方 推（左邊 答對 ➜ 往 右、左邊 的 藍色 變 多）；連對、決勝 推 更 多；答錯 只 把 連對 歸零 */
  function energy(k, ok) { var sd = S.side[k]; if (!sd) return 0; if (!ok) { var lost = sd.st || 0; sd.st = 0; return -lost; } sd.st = (sd.st || 0) + 1; var m = mult(sd);
    if (S.side[1 - k]) BM.v = Math.max(-1, Math.min(1, BM.v + (k ? -1 : 1) * .12 * m)); return m; }
  /* 2026-12-03 第七十一次：🔓 拖曳 題（左右 各自 一塊：自己 的 英文 句子＋自己 的 中文 方塊）。
     拖 方塊 到 英文 字 正下方 的 空格；空格 裡 的 可以 拖 到 另 一格 互相 交換（🔒 永久 原則 7）、拖 出去 ＝ 拿 回來；點 一下 也 可以（放到 第一個 空格／拿 回來）。
     每 一個 手指 各自 拖（pointerId），兩 個 人 同時 拖 不 會 互相 干擾。 */
  function dgHTML(k, q) { var n = 0;
    return '<div class="vdg"><div class="vdw en">' + q.dg.w.map(function (w) { return '<span class="vdx' + (w[1] ? '' : ' pu') + '"><b>' + esc(w[0]) + '</b>' + (w[1] ? '<i class="vds" data-n="' + (n++) + '"></i>' : '') + '</span>'; }).join('') + '</div>' +
      '<div class="vdp">' + shuf(q.dg.pool.map(function (p, i) { return i; })).map(function (i) { return '<button class="vdc" data-p="' + i + '">' + esc(q.dg.pool[i]) + '</button>'; }).join('') + '</div>' +
      '<button class="vdok" disabled>✔ 確定</button></div>'; }
  function dgUI(k, q, c) { var h = $('#h' + k), slots = [].slice.call(h.querySelectorAll('.vds')), ok = h.querySelector('.vdok'), poolEl = h.querySelector('.vdp');
    var val = function (s) { return s._c ? q.dg.pool[+s._c.getAttribute('data-p')] : null; };
    var chk = function () { ok.disabled = slots.some(function (s) { return !s._c; }); };
    var put = function (s, chip) { if (s._c) { s._c.classList.remove('used'); } s._c = chip; s.textContent = chip ? chip.textContent : ''; s.classList.toggle('f', !!chip); if (chip) chip.classList.add('used'); };
    var free = function (s) { if (s._c) s._c.classList.remove('used'); s._c = null; s.textContent = ''; s.classList.remove('f'); };
    var busy = function () { return !S || !S.cur || S.cur.rev || c.pick != null || c.wt || c.out; };
    var drop = function (src, chip, x, y) { var el = document.elementFromPoint(x, y), t = el && el.closest ? el.closest('.vds') : null; if (t && !h.contains(t)) t = null;
      if (src === 'p') { if (t) put(t, chip); }
      else if (t && t !== src) { var o = src._c, o2 = t._c; src._c = null; t._c = null; put(t, o); if (o2) { put(src, o2); } else { src.textContent = ''; src.classList.remove('f'); } }
      else if (!t) free(src);
      chk(); };
    var start = function (e, src, chip) { if (busy() || !chip) return; e.preventDefault(); var x0 = e.clientX, y0 = e.clientY, pid = e.pointerId, g = null, moved = false;
      var mv = function (ev) { if (ev.pointerId !== pid) return; if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 8) { moved = true; g = document.createElement('div'); g.className = 'vdgh'; g.textContent = chip.textContent; document.body.appendChild(g); }
        if (g) { g.style.left = ev.clientX + 'px'; g.style.top = ev.clientY + 'px'; } };
      var up = function (ev) { if (ev.pointerId !== pid) return; document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
        if (g) g.remove(); if (busy()) return;
        if (moved) drop(src, chip, ev.clientX, ev.clientY);
        else if (src === 'p') { var e2 = slots.filter(function (s) { return !s._c; })[0]; if (e2) put(e2, chip); chk(); }
        else { free(src); chk(); } };
      document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up); };
    [].forEach.call(poolEl.children, function (b) { b.addEventListener('pointerdown', function (e) { if (!b.classList.contains('used')) start(e, 'p', b); }); });
    slots.forEach(function (s) { s.addEventListener('pointerdown', function (e) { start(e, s, s._c); }); });
    ok.onclick = function () { if (busy() || ok.disabled) return; var good = slots.every(function (s, i) { return val(s) === q.dg.ans[i]; });
      slots.forEach(function (s, i) { s.classList.add(val(s) === q.dg.ans[i] ? 'good' : 'bad'); }); c.my = slots.map(val).join(' ');
      ok.disabled = true; tap(k, good ? 0 : 1); }; }
  function tap(k, oi) {
    if (!S || !S.cur || S.cur.rev) return; var c = S.cur.q[k]; if (!c || c.pick != null || c.wt || c.out) return;
    c.pick = oi; c.ms = Date.now() - (c.t0 || S.cur.t0); var ok = oi === 0, b = $('#h' + k + ' [data-o="' + oi + '"]');
    [].forEach.call(document.querySelectorAll('#h' + k + ' .vb'), function (x) { x.disabled = true; x.classList.add('dim'); });
    if (!b) { $('#vst' + k).innerHTML = '🔒 已 作答（對方 看不到 你 放 什麼）'; }
    else if (S.vm === 'b') { b.classList.remove('dim'); b.classList.add(ok ? 'ok' : 'no'); $('#vst' + k).innerHTML = ok ? '✅ 答對 了！等 對方…' : '❌ 答錯 了，等 對方…'; }
    else { b.classList.remove('dim'); b.classList.add('lock'); $('#vst' + k).innerHTML = '🔒 已 作答（對方 看不到 你 選 什麼）'; }   /* 第五十五次 第 1 點：按了 ＝ 那一格 出現 大大 的 🔒（不 變色）*/
    if (S.cur.next) S.cur.next(k);
    if (S.cur.q.every(function (x) { return !x || x.pick != null; })) { var wt = 250; S.cur.q.forEach(function (x, j) { if (x && x.pm === 'train' && x.pick === 0 && x.tr) wt = Math.max(wt, trainShow(j)); }); setTimeout(reveal, wt); }   /* 第一百二十次：🚂 排 對 ＝ 先 一節 一節 亮 再 公布 */
  }
  function pts(k) { var c = S.cur.q[k]; if (!c || c.pick !== 0) return 0; var p = 600 + Math.round(300 * Math.max(0, TT() - c.ms) / TT());
    if (S.side[1 - k] ? S.cur.first === k + 1 : c.ms <= TT() / 3) p += 100; return p; }
  function reveal() {
    if (!S || !S.cur || S.cur.rev) return; S.cur.rev = 1; clearInterval(S.tk); lsnOff(); document.body.classList.remove('lsn');
    /* ⚡ 搶先 ＝ 答對，而且自己花的時間比較少（聽力題輪流播，所以比自己的秒數，才公平）*/ S.cur.first = [0, 1].filter(function (k) { var x = S.cur.q[k]; return x && x.pick === 0; }).sort(function (a, b) { return S.cur.q[a].ms - S.cur.q[b].ms; }).map(function (k) { return k + 1; })[0] || 0;
    var seq = [];
    [0, 1].forEach(function (k) { var sd = S.side[k], c = S.cur.q[k]; if (!sd) return; var q = BK()[c.i], ok = c.pick === 0, p = pts(k);
      sd.n++; if (ok) sd.ok++; sd.pt += p; if (c.rc && ok) sd.lr++;
      if (!ok) { sd.pend.push({ f: c.f, i: oi(c.i), r: S.r }); sd.W.push({ f: c.f, i: oi(c.i) }); }
      sd.Q.push([ok ? 1 : 0, c.pick == null ? -1 : q.rec1 && c.pick ? 1 : c.pick, Math.round((c.ms == null ? TT() : c.ms) / 100) / 10, c.ms != null && c.ms < 1000 ? 1 : 0, ok ? Math.round(Math.max(0, TT() - c.ms) / TT() * 1000) / 1000 : 0, q.i != null ? q.i : c.i]);
      (sd.a3 = sd.a3 || []).push([c.i, ok ? 1 : 0]);
      var em = energy(k, ok); fb(k, q, c, ok, p, em); seq.push([k, q, ok]); if (ok) { burst(k, em); if (sd.st === 3 || sd.st === 5) ult(k, sd.st === 5 ? '🔥 五連對！能量 ✖' + em : '🔥 三連對！能量 ✖' + em); } });
    pub(); scores(); keepRun();
    var go = function (i) { if (!S || S.over) return; if (i >= seq.length) { if (!S.cur.stk && skOn()) { S.cur.stk = 1; strike(function () { go(i); }); return; } if (live() && S.r === goal() && !S.gd) { S.gd = 1; goalPop(); }
      if (!live() && lim() && S.r >= lim()) { send(); endView('🏁 ' + lim() + ' 題 做完 了！成績 送 給 老師 了。<br>👀 請 看 大螢幕'); return; }
      if (TRY() && NW() && !VSTP.kind(pmNow()).match(/war/) && S.r >= (VSTRY.mv ? 8 : 5)) { setTimeout(function () { if (S && !S.over) VSTRY.end(null, cover, function () { $('#vcv').hidden = true; S.r = 0; S.mp = S.mw = S.hp = null; round(); }); }, window.__VSFAST ? 60 : 900); return; }   /* 試玩其他玩法：5 題就結束 */
      if (a3due()) { setTimeout(function () { if (S && !S.over) a3war(round); }, window.__VSFAST ? 60 : 700); return; }   /* 🆕 每 5 題 ➜ 一場 3D 對戰 */
      setTimeout(round, window.__VSFAST ? 100 : 900); return; }   /* 第七十次：一回 最多 10 題 */
      var k = seq[i][0], q = seq[i][1], nOf = function () { return seq[i][2] ? 1 : (RP2() ? 2 : 1); }, sp = [].slice.call(document.querySelectorAll('#h' + k + ' .vgl .w'));
      document.querySelectorAll('.vh').forEach(function (x) { x.classList.toggle('talk', x.id === 'h' + k); });
      /* ✂️ 音節的題目：答對答錯都演「切音節」（老師 2026-12-29 訊息 149 第 4 點；score/_sycut.js）*/ var sb = q.sy && window.SYCUT && document.querySelector('#h' + k + ' .sybx');
      if (sb) { var syn = function (j) { if (j >= nOf()) { go(i + 1); return; } SYCUT.play(sb, q.sy, function (a) { return new Promise(function (ok) { say('', [], ok, ['../phonics/au/' + a + '.mp3', .8]); }); }, function () { syn(j + 1); }, window.__VSFAST && !window.__VSSYC); }; syn(0); return; }
      var rep = function (j) { if (j >= nOf()) { go(i + 1); return; } if (q.gl) sayGL(q, k, function () { setTimeout(function () { rep(j + 1); }, 300); }); else say(q.say, sp, function () { setTimeout(function () { rep(j + 1); }, 300); }, q.au); }; rep(0); };
    setTimeout(function () { go(0); }, 500);
  }
  /* 答對頁／答錯頁（🔒 永久 原則 10：逐字 中文、整句 中文 詞 空 一格、唸到 哪 亮到 哪；答錯 預設 唸 一次（〔🔁 唸 2 次〕可以 開）、答對 唸 一次）*/
  function fb(k, q, c, ok, p, em) {
    var gl = q.sy && window.SYCUT ? '<div class="sybx"></div>' : q.gl ? glHTML(q) : '<div class="vgl en">' + q.ag.map(function (x) { return '<span class="w"><b>' + esc(x[0]) + '</b><small class="keepsp">' + esc(x[1]) + '</small></span>'; }).join('') + '</div><div class="vaz keepsp">' + esc(q.az) + '</div>';
    var h = $('#h' + k), RT = rightOf(q);
    h.className = 'vh fb ' + (ok ? 'good' : 'bad');
    h.innerHTML = ok ? '<div class="vfh">✅ 答對 了！<b>＋' + p + '</b>' + (S.cur.first === k + 1 && S.side[1 - k] ? '<i>⚡ 搶先！</i>' : '') + (c.rc ? '<i>✨ 學會 了！</i>' : '') + '</div>' + (S.side[1 - k] && em > 1 ? '<div class="vcombo">' + (S.side[k].st >= 3 ? '🔥 ' + S.side[k].st + ' 連對' : '👑 決勝') + '・能量 ✖' + em + '</div>' : '') + '<div class="vrgt">' + (RT[1] ? '<div class="vok">' + RT[0] + '</div>' + RT[1] : '') + gl + '</div>'
      : '<div class="vfh">' + (c.pick == null ? '⏰ 時間 到' : '❌ 再 想 一下') + (em <= -3 ? '<small class="vcz">🔥 連對 歸零（不 扣 分）</small>' : '') + '</div>' +
        (c.pick != null ? '<div class="vme vwrg en"><span>✖ 你 選 的</span><s>' + (c.my != null ? esc(c.my) : q.dg ? '' : q.html ? q.o[c.pick] : esc(q.o[c.pick])) + '</s></div>' : '') +
        '<div class="vrgt"><div class="vok">' + RT[0] + '</div>' + RT[1] + gl + '</div>' + (c.pick != null && q.h[c.pick] && !c.noh ? '<div class="vwhy' + (q.pas ? ' pas' : '') + '">💡 ' + esc(q.h[c.pick]).replace(/\u0001(\d)/g, '<b class="k$1">').replace(/\u0002/g, '</b>') + '</div>' : '') + '<div class="vnext">🔁 等一下 會 換 一個 字 再 考 一次 ' + RP2BTN() + '</div>';
    var sb = h.querySelector('.sybx'); if (sb) { var vy = h.querySelector('.vwhy'); if (vy) vy.parentNode.removeChild(vy); /* 動畫裡已經說了 */ SYCUT.still(sb, q.sy); }
    /* 2026-12-05 第七十二次 C2：答錯 的 關鍵字 紅底、正確 答案 的 關鍵字 金黃 底＋發光；預設 唸 1 次＋〔🔁 唸 2 次〕（score/_kw.js）*/
    if (q.hw && window.VSHW) { var bx = document.createElement('div'); bx.className = 'vhwok'; bx.appendChild(VSHW.letter(q.hw, Math.min(130, Math.max(80, innerHeight * .12)))); var at = h.querySelector('.vgls,.vgl'); if (at) at.parentNode.insertBefore(bx, at); }
    if (!ok && q.hw) { var me = h.querySelector('.vme'); if (me) { me.classList.remove('en'); me.innerHTML = '<span>✖ 你 寫 的</span><b class="vhwme">' + esc(c.my || '') + '</b>'; } var rb0 = h.querySelector('.rp2'); if (rb0) rb0.onclick = function () { var on = !RP2(); RP2(on); document.querySelectorAll('.rp2').forEach(function (x) { x.classList.toggle('on', on); }); }; }
    else if (!ok) { var VA = h.querySelector('.vans'), WR = /哪一個\s*字\s*錯/.test(plain(q.q)); var PV = TOPIC && /^ph/.test(TOPIC.k || '') && (VA || RT[2]); if (WR) fixAns(h, q); else if (TOPIC && /^phh4/.test(TOPIC.k || '')) { tileDiff(h); ltrDiff(h); PV = 1; } else if (PV) tileDiff(h); else if (VA) KWM(h.querySelector('.vme s'), VA.querySelectorAll('.w')); else { KWM(h.querySelector('.vme s'), h.querySelectorAll('.vgl .w')); onlyAns(h, q); }
      /* 排順序的題（期末四年級 A）：只標「位置不對」的那幾個 */
      if (q.sq && c.pick != null) { var OA = [].slice.call(h.querySelectorAll('.vme .f2oi')), OR = [].slice.call(h.querySelectorAll('.vgl .w b')); OA.forEach(function (e, i) { if (OR[i] && e.textContent.replace(/\s/g, '') !== OR[i].textContent.replace(/\s/g, '')) { e.classList.add('kwx'); OR[i].classList.add('kwok'); } }); }
      /* 2026-12-09 第八十九次 C 第二部分：② 🔍 關鍵 在 這裡（⚔️ 本來 就 會「換 一個 字 再 考 一次」＝ ③，所以 只 放 ②）*/
      if (window.W3 && !PV && !q.nk) { var ZG = {}; (q.gl ? [].concat.apply([], q.gl.map(function (l) { return l.t; })) : q.ag || []).forEach(function (x) { if (x && x[0]) ZG[String(x[0]).toLowerCase().replace(/’/g, "'")] = x[1]; });
        var w3 = W3.make(h, { tap: tapSay, cell: '.w', okSel: VA ? '.vans .kwok' : '.vgl .kwok', zh: function (w) { return ZG[String(w).toLowerCase().replace(/’/g, "'")] || ''; }, swap: false }); if (w3) w3.show(h.querySelector('.vwhy') || h.querySelector('.vrgt')); } var rb = h.querySelector('.rp2'); if (rb) rb.onclick = function () { var on = !RP2(); RP2(on); document.querySelectorAll('.rp2').forEach(function (x) { x.classList.toggle('on', on); }); }; }
    /* 2026-12-03 第七十一次：直立 iPad 半邊 放不下（對話 兩 行＋你 選 的＋💡）➜ 只有 放不下 時 才 縮小 一階、兩階 */
    ['t0', 'z2', 'nz', 't1', 't2', 't3'].forEach(function (t) { if (h.scrollHeight > h.clientHeight + 2) h.classList.add(t); });   /* 2026-12-25 第一百五十次：先縮「關鍵在這裡」（t0），黃色的正確答案最後才縮 */
  }
  /* 2026-12-25 第一百五十次：黃色那一塊一定看得到「正確的選項」：選項不在那一句裡（短文題、「這一句在回答哪一題」、字母題、圖片題）➜ 正確的選項放在最上面；找錯字的題 ➜ 標題寫「正確的句子」。回傳 [標題, 正確選項的 HTML] */
  function rightOf(q) { var K0 = '✔ 正確 答案', raw = q.html ? String(q.o[0]) : esc(q.o[0]), t = plain(raw), N = function (x) { return String(x || '').replace(/[’‘]/g, "'").toLowerCase().replace(/[^a-z0-9\u3105-\u312f\u4e00-\u9fff]/g, ''); };
    if (q.dg || q.hw) return [K0, '']; if (/哪一個\s*字\s*錯/.test(plain(q.q))) return [/沒錯/.test(t) ? '✔ 這一句 沒錯' : '✔ 正確 的 句子', ''];
    if (/<(svg|img)/.test(raw)) return [K0, '<div class="vans vanp">' + raw + '</div>'];
    var L = N((q.gl ? [].concat.apply([], q.gl.map(function (l) { return l.t; })) : q.ag || []).map(function (x) { return x[0]; }).join('')), me = N(t), ph = TOPIC && /^ph/.test(TOPIC.k || '');
    if (q.gl && q.gl.some(function (l) { return N(l.t.map(function (x) { return x[0]; }).join('')) === me; }) && L !== me) return [K0, '', 1];   /* 字母聲音題：第一行就是正確的字母 ➜ 不用再寫一次 */
    if (!me || (!q.ra && L === me) || (!ph && !q.ra && (L + '|' + N(q.ae) + '|' + N(q.az)).indexOf(me) >= 0)) return [K0, ''];
    var el = document.createElement('div'), C = null; el.innerHTML = raw; if (!ph && !q.ra && /[A-Za-z]/.test(t) && window.VSZH && VSZH.mark([el], { o: q.o, ot: q.ot })) C = [].map.call(el.querySelectorAll('.vzw'), function (z) { return [z.querySelector('b').textContent, z.querySelector('small').textContent]; });
    return [K0, '<div class="vans en">' + (C ? C.map(function (x) { return '<span class="w"><b>' + esc(x[0]) + '</b><small class="keepsp">' + esc(x[1]) + '</small></span>'; }).join('') : '<span class="w"><b>' + raw + '</b></span>') + '</div>']; }
  /* 自然發音：音標一格一格比，不一樣的那一格 ＝ 你選的紅框、正確的綠框 */
  function tileDiff(h) { var A = h.querySelectorAll('.vme s .zc,.vme s .zv'), B = h.querySelectorAll('.vans .zc,.vans .zv'); if (!A.length || A.length !== B.length) return; [].forEach.call(A, function (a, i) { if (a.textContent !== B[i].textContent) { a.classList.add('vdn'); B[i].classList.add('vdy'); } }); }
  /* 找錯字的題：只框「改好的那個字」（題目那一句沒有的字）*/
  function fixAns(h, q) { var nz = function (x) { return String(x || '').replace(/[’‘]/g, "'").toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, ''); }, T = plain(q.q).replace(/([.?!])/g, '$1 ').split(/\s+/).map(nz).filter(Boolean), O = T.join(' ').replace(/ '/g, "'").split(' ');
    var C = [].slice.call(h.querySelectorAll('.vgl .w b')), W = C.map(function (b) { return nz(b.textContent); }); C.forEach(function (b, i) { var w = W[i], j = i; if (!w) return; while (/^'/.test(W[j]) && j) { j--; w = W[j] + w; } if (/^'/.test(W[i + 1] || '')) w = w + W[i + 1]; if (w.split(' ').some(function (x) { return O.indexOf(x) < 0; })) b.classList.add('kwok'); }); var s = h.querySelector('.vme s'); if (s) s.innerHTML = '<span class="kwx">' + s.innerHTML + '</span>'; }
  /* 2026-12-25 第一百五十次：選項只是一個字（或一句話裡的一小段）➜ 只框正確選項的那幾個字，不要整句都框（一眼看出差在哪裡）*/
  function onlyAns(h, q) { var nz = function (x) { return String(x || '').replace(/[’‘]/g, "'").toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, ''); }, wd = function (x) { return String(x || '').split(/[\s,.?!]+/).map(nz).filter(Boolean); };
    var C = [].slice.call(h.querySelectorAll('.vgl .w')), R0 = wd(oText(q, 0)), A = C.map(function (e) { return wd((e.querySelector('b') || e).textContent); }), n = 0; A.forEach(function (a) { n += a.length; }); if (!R0.length || R0.length >= n) return;
    var J = A.map(function (a) { return a.join(' '); }); for (var i = 0; i < J.length; i++) if (/^'/.test(J[i]) && i) { var j = i - 1; while (j > 0 && /^'/.test(A[j].join(' '))) j--; var w = J[j] + J[i]; for (var m = j; m <= i; m++) J[m] = w; }
    var hit = C.map(function (e, i) { return A[i].some(function (w) { return R0.indexOf(w) >= 0; }) || R0.indexOf(J[i]) >= 0; }), K = C.map(function (e) { return e.querySelector('b.kwok'); });
    if (!K.some(function (b, i) { return b && hit[i]; })) return; K.forEach(function (b, i) { if (b && !hit[i]) b.classList.remove('kwok'); }); }
  /* 2026-12-03 第六十九次：一行 一句（對話 兩 行）；每 一個 英文 字 正下方 中文；? 下面「嗎」緊靠 前 一個 字；一行 一行 唸，唸到 哪 亮到 哪 */
  /* 老師 2026-12-30 訊息 169：一樣／不一樣的題目 ➜ 兩個字放在一起比；不同的音兩種顏色（藍、橘），一樣的 ＝ 綠；上面是注音，字下面是中文 */
  function cmpHTML(q) { var C = q.cmp, one = C.same && q.gl.length === 1; return '<div class="vgls vcmp' + (one ? ' one' : '') + (C.L.some(function (x) { return x[0].length > 4; }) ? ' f2lg' : '') + '">' + q.gl.map(function (l, j) { var x = C.L[j], r = x[2]; return '<div class="vgl en k' + r[2] + '"><em class="f2kt">' + (one ? '👀 看到 ＝ 🎧 聽到' : esc(x[4])) + '</em><em class="f2kz">' + (esc(x[5]).replace(/\^(.)/, '<sup>$1</sup>') || '&nbsp;') + '</em><span class="w"><b>' + esc(x[0].slice(0, r[0])) + '<u class="f2h k' + r[2] + '">' + esc(x[0].slice(r[0], r[1])) + '</u>' + esc(x[0].slice(r[1])) + '</b><small class="keepsp">' + esc(x[1]) + '</small></span></div>'; }).join('<div class="f2kx">' + (C.same ? '＝' : '≠') + '</div>') + '</div>'; }
  function glHTML(q) { if (q.cmp) return cmpHTML(q); var n = 0; q.gl.forEach(function (l) { n += l.t.length; });
    return '<div class="vgls' + (n > 9 ? ' long' : '') + (q.pas ? ' pas' : '') + '">' + q.gl.map(function (l) { return '<div class="vgl en' + (l.t[0] && l.t[0][4] != null ? ' vll' : '') + (l.t.some(function (x) { return /\bbk\b/.test(x[5] || ''); }) ? ' v2r' : '') + '">' + l.t.map(function (x) { if (x[4] != null) return (/\bbk\b/.test(x[5] || '') ? '<i class="vbk"></i>' : '') + '<span class="wl ' + (x[5] || '') + '" data-au="' + x[4] + '"><b>' + esc(x[0]) + '</b><small class="keepsp">' + esc(x[1]) + '</small></span>'; return '<span class="w' + (x[2] ? ' pu' : '') + (TOPIC && TOPIC.mix && /^[’']/.test(x[0]) ? ' ct' : '') + '"><b>' + (x[3] ? esc(x[0].slice(0, x[3][0])) + '<u class="f2h' + (x[3][2] ? ' k' + x[3][2] : '') + '">' + esc(x[0].slice(x[3][0], x[3][1])) + '</u>' + esc(x[0].slice(x[3][1])) : esc(x[0])) + '</b><small class="keepsp">' + esc(x[1]) + '</small></span>'; }).join('') + '</div>'; }).join('') + '</div>' + (q.wd ? '<div class="vgl en vwd"><span class="w"><b>' + esc(q.wd[0]) + '</b><small class="keepsp">' + esc(q.wd[1]) + '</small></span></div>' : '<div class="vaz keepsp">' + esc(q.az) + '</div>'); }
  /* 2026-12-25 第一百五十次（🎰 拼音拉霸機）：一個字母一個字母比 ➜ 你選的只紅「不一樣的字母」，正確答案同一格綠框 */
  function ltrDiff(h) { var V = h.querySelectorAll('.vll'), R = V.length ? V[V.length - 1].querySelectorAll('.wl') : [], s = h.querySelector('.vme s'), any = 0; if (!s) return;
    [].forEach.call(s.querySelectorAll('[data-p]'), function (e) { var r = R[+e.getAttribute('data-p')], b = r && r.querySelector('b'); if (!b || b.textContent === e.textContent) return; e.classList.add('kwx'); r.classList.add('lk'); any = 1; });
    if (!any && !s.querySelector('.vzy')) s.innerHTML = '<span class="kwx">' + s.innerHTML + '</span>'; }
  function sayGL(q, k, cb) { var rows = [].slice.call(document.querySelectorAll('#h' + k + ' .vgls .vgl'));
    var one = function (j) { if (j >= q.gl.length) { cb(); return; } var sp = rows[j] ? [].slice.call(rows[j].querySelectorAll('.w:not(.pu),.wl')) : [];
      say(q.gl[j].t.map(function (x) { return x[0]; }).join(' '), sp, function () { setTimeout(function () { one(j + 1); }, 200); }, q.gl[j].au); }; one(0); }
  function scores() { [0, 1].forEach(function (k) { var sd = S.side[k], e = $('#vp' + k); if (!e) return; if (!sd) { e.innerHTML = ''; return; }
    if (S.s5) { e.innerHTML = '<b>' + (k ? '👉 ' : '👈 ') + esc(seat(sd.id)) + '</b><span>🎤 說了 ' + sd.an.length + '／5 題</span>'; return; }
    e.innerHTML = '<b>' + (k ? '👉 ' : '👈 ') + (TRY() ? VSTRY.name(k) : NW() ? +String(sd.id).slice(3) + ' 號' : esc(seat(sd.id))) + '</b><span>💯 ' + acc(sd) + '</span><span>⚡ ' + gp(sd) + '</span>' + (sd.st >= 3 ? '<span class="vst3">🔥' + sd.st + '</span>' : ''); });
    var r = $('#vrnd'); if (r) r.textContent = S.s5 ? '第 ' + Math.max(1, S.r) + '／5 題' : !live() ? '第 ' + S.r + ' 題' : S.r <= goal() ? (NW() ? '第 ' + S.r + '／' + goal() + ' 題' : '🎯 第 ' + S.r + ' ／ ' + goal() + ' 題') : NW() ? '挑戰 第 ' + S.r + ' 題' : '🎯 ' + goal() + ' 題 ✔ ＋ 挑戰 第 ' + (S.r - goal()) + ' 題'; }
  function goalPop() { var d = document.createElement('div'); d.className = 'vgoal'; d.innerHTML = '<b>🎯 ' + goal() + ' 題 完成！</b><span>繼續 挑戰 到 時間 到 ⏱<br>每 一題 都 算 分 💯</span>'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, window.__VSFAST ? 300 : 2600); }
  function acc(sd) { return sd.n ? Math.round(sd.ok / sd.n * 1000) / 10 : 0; }
  function gp(sd) { return sd.n ? Math.round(sd.pt / (sd.n * 1000) * 1000) / 10 : 0; }
  /* 兩個人一台：dv ＝ 這台平板用哪一個號碼回報「鎖好了」（_xlive_rt.js myId）➜ 大螢幕才不會把另一個人寫成「還沒回應」*/
  function dvOf(o) { if (S.side[0] && S.side[1]) try { var v = JSON.parse(localStorage.getItem('score_last') || 'null'); if (v) o.dv = String(v); } catch (e) {} return o; }
  /* 大螢幕 即時 排行榜：crp/5碼（一個 人 一行；兩 人 一台 也 各 算 各 的，不 寫 搭檔 ＝ 不 是 一組）*/
  function pub() { if (TRY()) return; /* 🔒 試玩不寫任何資料 */ var D = DB(); if (!D || !CRP) return; S.side.forEach(function (sd) { if (!sd) return;
    var o = { n: sd.n, ok: sd.ok, s: acc(sd), gp: gp(sd), lr: sd.lr, g: 'vs' }; if (sd.b) { o.b0 = sd.b[0]; o.b1 = sd.b[1]; }
    if (typeof XLV !== 'undefined' && D === LDB) XLV.prog(CRP.room, CRP.t, sd.id, dvOf(o)); else D.set('rooms/' + CRP.room + '/crp/' + sd.id, Object.assign(o, { t: CRP.t })); }); }

  /* ── 📈 跟 自己 比：最近 3 次 的 平均 ── */
  /* 進步 ＝ 同一個主題，跟自己最近 3 次的平均比（伺服器只給同一個主題的）。2027-01-01 老師訊息 190 第 3 點問「跟哪一個主題、哪一次比」才發現：
     第一次玩這個主題（伺服器回答「沒有」）會拿這台平板上「別的主題」的紀錄來比 ➜ 現在第一次 ＝ 不比；伺服器連不到，才用這台平板記的同一個主題 */
  function base(id, cb) { if (TRY()) { cb(null); return; } var loc = LS.g('vs_h_' + setKey() + '_' + id, []), done = false, fin = function (h) { if (done) return; done = true; var L = (h && h.slice ? h : loc).slice(-3); cb(L.length ? [avg(L, 0), avg(L, 1)] : null); };
    if (typeof scFetch !== 'function' || typeof SCURL === 'undefined' || !SCURL) { fin(null); return; }
    setTimeout(function () { fin(null); }, 5000);
    scFetch('a=view&id=' + id + '&set=' + encodeURIComponent(setKey()), null, 5000).then(function (j) { fin(j && j.set && j.set.h); }, function () { fin(null); }); }
  function avg(L, i) { var s = 0; L.forEach(function (x) { s += +x[i] || 0; }); return Math.round(s / L.length * 10) / 10; }

  /* ── 送 成績（兩 個 人 各 一筆）── */
  function send() { if (!S || S.sent || TRY()) return false; S.sent = 1; LS.s('vsrun', null); var any = false;
    S.side.forEach(function (sd) { if (!sd || !sd.Q.length) return; any = true;
      var hk = 'vs_h_' + setKey() + '_' + sd.id; LS.s(hk, LS.g(hk, []).concat([[acc(sd), gp(sd)]]).slice(-10)); rset(sd);
      try { if (typeof scQAdd === 'function' && typeof SCON !== 'undefined' && SCON) scQAdd({ id: sd.id, set: setKey(), name: '⚔️ 左右 對戰｜' + (TOPIC ? TOPIC.nm : '⚔️ 左右 對戰 專用題') + '｜' + MODE[S.vm], m: sd.Q.length > 10 ? 'g' : 'q', qs: sd.Q, raw: gp(sd), fix: sd.lr, mp: 0, mw: 0,
        sec: Math.round((Date.now() - S.t0) / 1000), src: 'school', dev: typeof SCDEV !== 'undefined' ? SCDEV : '', lc: 1, u: sd.id + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: Date.now() }); } catch (e) { }
      if (window.__VSREC) window.__VSREC.push({ id: sd.id, set: setKey(), n: sd.Q.length, raw: gp(sd), fix: sd.lr }); });
    return any; }
  /* ══ 🆕 2026-12-27 第一百五十次：3D 對戰（vs/_a3.js；老師大螢幕選 cfg.pm ＝ 'a3'）══ 每 5 題一場；輸贏不算進成績；跑不動就自動跳過 */
  var A3MIN = 70000, A3N = 5;   /* 每 5 題一場（老師 2026-12-28 訊息 131；以前 3 題 ＝ AI 定的）*/
  var TRY = function () { return typeof VSTRY !== 'undefined' && !!VSTRY.m; };
  var A3PM = /^(a3|stk|me(_[a-z]+)?)$/;   /* 'stk' ＝ 只玩「答對就出招」，不玩 PK（老師 訊息 157）*/
  function STK() { return (CRP && CRP.pm || window.__VSPM) === 'stk'; }   /* 'me' ＝ 你就是主角 7 種（老師 2026-12-29 訊息 137）*/
  function A3ON() { return typeof VSA3 !== 'undefined' && A3PM.test(CRP && CRP.pm || window.__VSPM || ''); }
  function a3stop() { if (typeof VSA3 !== 'undefined') VSA3.stop(); var o = $('#vstk'); if (o) o.parentNode.removeChild(o); }
  function a3left() { if (!live() || !CRP.left) return 1e9; return CRP.left - (Date.now() - (CRP.lat || 0)); }
  function a3due() { return A3ON() && !STK() && VSA3.on() && S.r % A3N === 0 && a3left() > (window.__VSFAST ? 0 : A3MIN); }   /* 剩不到 70 秒 ＝ 不開新的對戰，專心答題 */
  /* ══ ⚔️ 答對就出招（老師 2026-12-29 訊息 149 第 2-(1) 點：「學生答對之後，可以操作畫面正上方的角色，施展最酷、最帥、最威猛、最震撼的招式……該題答對並且答對速度越快，遊戲分數越高, 招式越強」）══
   * 公布、唸完正確答案以後 ➜ 答對的人自己選一招（3 招，每一題不同）➜ 上面的戰士出招，打掉對手的血；愈快答對，威力愈大（1～5）；血掉光 ＝ 擊倒，下一題滿血再來。
   * 只影響對戰，不影響成績；兩個人都答錯 ＝ 沒有這一頁；一次大約 4～6 秒（沒有選 ➜ 3 秒後自動出招）。特效 ＝ rpg/_fx_rt.js 的 RPFX.attack：不用最亮的那一級（光不刺眼），只有被打到的戰士會動（畫面不晃）*/
  var SKM = [['s0702', 'FIRE', '火', 'DRAGON', '龍'], ['s0708', 'THUNDER', '雷', 'HAMMER', '鎚'], ['s0707', 'ICE', '冰', 'STORM', '風暴'], ['s0704', 'STAR', '星星', 'RAIN', '雨'], ['s0713', 'DARK', '黑暗', 'SLASH', '斬擊'], ['s0718', 'WIND', '風', 'ARROWS', '箭'], ['s0711', 'GALAXY', '銀河', 'BLAST', '爆破'], ['s0715', 'HOLY', '神聖', 'SPEAR', '長矛'], ['s0703', 'TIME', '時間', 'BREAK', '破碎'], ['s0705', 'SWORD', '劍', 'BEAM', '光束'], ['s0719', 'METEOR', '流星', 'CRASH', '撞擊'], ['s0709', 'PHOENIX', '鳳凰', 'CLAW', '爪']], SKB = [[], []], SKA = ['moon2', 'crys', 'colo', 'cast', 'auro', 'gala'];
  function skImg(id) { return '../rpg/shop/' + id + 'i.webp'; }
  /* 自己在 PK 選的主角（沒選過 ＝ 戰神之路的戰士）；去背大圖 */
  function skHero(k) { var sd = S && S.side[k], w = {}; try { w = VSA3.who(sd ? sd.id : '', sd && sd.eq || {}); } catch (e) {} return 'a3/h/' + (w.h || sd && sd.eq && sd.eq.h || HDEF[k][0]) + '.webp'; }
  function skArena(m) { if (!m.ar) { m.ar = SKA[Math.floor(Math.random() * SKA.length)]; m.arI = [0, 1, 2].map(function (i) { var g = new Image(); g.src = '../world1/sky/sk_' + m.ar + '_' + i + '.webp'; return g; }); SKM.forEach(function (x) { new Image().src = skImg(x[0]); }); [0, 1].forEach(function (k) { new Image().src = skHero(k); }); } return m.ar; }
  function skOn() { return A3ON() && !!window.RPFX && !(window.__VSFAST && !window.__VSSTK) && !(live() && a3left() < 9000); }
  function skCss() { if (document.getElementById('vstkc')) return; var e = document.createElement('style'); e.id = 'vstkc'; e.textContent = '#vstk{position:fixed;left:0;right:0;top:0;bottom:0;z-index:6000;background:#04050f;display:flex;flex-direction:column;color:#fff;font-weight:900;text-align:center;overflow:hidden;animation:vskin .25s both}@keyframes vskin{from{opacity:0}to{opacity:1}}#vstk *{box-sizing:border-box}.vska{position:relative;flex:1 1 auto;min-height:0;overflow:hidden;background:radial-gradient(ellipse at 50% 100%,#6b3aa0 0,#1b1f5c 45%,#04050f)}.vskl{position:absolute;left:-6%;top:-6%;width:112%;height:112%;object-fit:cover;object-position:50% 100%;animation:vskpx 9s ease-in-out infinite alternate}.vskl.b{animation-duration:7s;animation-name:vskpy}.vskl.c{animation:none}@keyframes vskpx{to{transform:translateX(1.6%)}}@keyframes vskpy{to{transform:translateX(-1.8%)}}.vska:after{content:"";position:absolute;left:0;right:0;bottom:0;height:26%;background:linear-gradient(rgba(4,5,15,0),rgba(4,5,15,.8));z-index:0}' +
    '.vskh{position:absolute;bottom:-3%;height:88%;z-index:1;transition:transform .5s,filter .5s,opacity .5s}.vskh.l{left:2%}.vskh.r{right:2%}.vskh img{display:block;height:100%;width:auto;max-width:44vw;object-fit:contain;object-position:50% 100%;-webkit-filter:drop-shadow(0 0 12px rgba(120,180,255,.8));filter:drop-shadow(0 0 12px rgba(120,180,255,.8));animation:vskbr 2.6s ease-in-out infinite alternate;transform-origin:50% 100%}.vskh.r img{-webkit-filter:drop-shadow(0 0 12px rgba(255,140,200,.8));filter:drop-shadow(0 0 12px rgba(255,140,200,.8))}@keyframes vskbr{to{transform:scale(1.012,1.022)}}.vskh.go{transform:translateX(5%) scale(1.06)}.vskh.r.go{transform:translateX(-5%) scale(1.06)}.vskh.vskd{animation:vskdm .55s both}.vskh.r.vskd{animation-name:vskdr}@keyframes vskdm{25%{transform:translateX(-26px) rotate(-3deg)}55%{transform:translateX(10px)}}@keyframes vskdr{25%{transform:translateX(26px) rotate(3deg)}55%{transform:translateX(-10px)}}.vskh.ko{transform:rotate(-16deg) translateY(24%);filter:grayscale(1) brightness(.7);opacity:.75}.vskh.r.ko{transform:rotate(16deg) translateY(24%)}' +
    '.vskb{position:absolute;top:10px;width:42%;z-index:3;display:flex;align-items:center;font-size:clamp(20px,3.2vh,32px);text-shadow:0 2px 0 #000}.vskb.l{left:2%}.vskb.r{right:2%;flex-direction:row-reverse}.vskb u{flex:1 1 auto;height:clamp(20px,3.6vh,34px);margin:0 12px;border-radius:5px;background:rgba(10,12,40,.85);border:3px solid #FFD54A;overflow:hidden;display:block;text-decoration:none;transform:skewX(-20deg);box-shadow:0 0 12px rgba(255,213,74,.4)}.vskb.r u{transform:skewX(20deg)}.vskb u i{display:block;height:100%;width:100%;background:linear-gradient(#FFF1A8,#FFB020 45%,#F0540C);transition:width .7s}.vskb.r u i{margin-left:auto}.vskv{position:absolute;left:44%;right:44%;top:4px;z-index:3;font-size:clamp(28px,5vh,50px);font-style:italic;line-height:1.1;color:#FFD54A;text-shadow:0 3px 0 #7a1b00,0 0 16px rgba(255,120,30,.7)}' +
    '.vskt{position:absolute;left:0;right:0;top:13%;z-index:7;display:flex;justify-content:center;pointer-events:none}.vskt span{display:inline-flex;flex-direction:column;margin:0 .2em;font-size:clamp(40px,min(11vh,8.4vw),104px);line-height:1.02;font-style:italic;text-shadow:0 4px 0 #1a0b3a,3px 0 0 #1a0b3a,-3px 0 0 #1a0b3a,0 0 26px var(--c,#fff);animation:vskpop .4s cubic-bezier(.2,1.5,.4,1) both}.vskt small{font-size:.32em;line-height:1.3;color:#FFE9A8;font-style:normal}.vskt.k span{font-size:clamp(70px,min(20vh,15vw),190px);color:#FFD54A}.vskt.k small{font-size:.2em}@keyframes vskpop{from{transform:scale(2.4);opacity:0}to{transform:none;opacity:1}}.vskf{position:absolute;z-index:5;pointer-events:none;mix-blend-mode:screen;opacity:0;-webkit-mask-image:radial-gradient(closest-side,#000 52%,transparent 97%);mask-image:radial-gradient(closest-side,#000 52%,transparent 97%)}' +
    '.vskx{position:absolute;left:0;right:0;top:9%;height:82%;z-index:8;overflow:hidden;-webkit-clip-path:polygon(0 12%,100% 0,100% 88%,0 100%);clip-path:polygon(0 12%,100% 0,100% 88%,0 100%);animation:vskxi .82s both}.vskx.r{animation-name:vskxj}@keyframes vskxi{0%{transform:translateX(-101%)}20%{transform:none}84%{transform:translateX(1.5%)}100%{transform:translateX(101%)}}@keyframes vskxj{0%{transform:translateX(101%)}20%{transform:none}84%{transform:translateX(-1.5%)}100%{transform:translateX(-101%)}}.vskx .b{position:absolute;left:-30%;top:0;bottom:0;width:170%;background:repeating-linear-gradient(97deg,rgba(255,255,255,.2) 0,rgba(255,255,255,.2) 5px,transparent 5px,transparent 46px,rgba(0,0,0,.22) 46px,rgba(0,0,0,.22) 58px,transparent 58px,transparent 120px);animation:vskst .82s linear both}@keyframes vskst{to{transform:translateX(9%)}}.vskx .w{position:absolute;top:-16%;height:132%;width:auto;mix-blend-mode:screen;opacity:.95;-webkit-mask-image:radial-gradient(closest-side,#000 60%,transparent 99%);mask-image:radial-gradient(closest-side,#000 60%,transparent 99%)}.vskx.l .w{right:-3%}.vskx.r .w{left:-3%}.vskx .h{position:absolute;top:2%;height:205%;width:auto;-webkit-filter:drop-shadow(0 0 16px rgba(255,255,255,.7));filter:drop-shadow(0 0 16px rgba(255,255,255,.7))}.vskx.l .h{left:-1%}.vskx.r .h{right:-1%}.vskx .n{position:absolute;left:0;right:0;bottom:13%;display:flex;justify-content:center;font-style:italic;font-size:clamp(48px,min(17vh,9vw),130px);line-height:1;text-shadow:0 5px 0 #14082e,4px 0 0 #14082e,-4px 0 0 #14082e,0 -3px 0 #14082e,0 0 30px rgba(0,0,0,.8)}.vskx .n span{display:inline-flex;flex-direction:column;margin:0 .16em}.vskx .n small{font-size:.3em;line-height:1.3;font-style:normal;color:#FFE9A8}.vskx .mx{position:absolute;left:0;right:0;top:13%;font-size:clamp(24px,4.6vh,46px);color:#FFE13A;font-style:italic;text-shadow:0 3px 0 #14082e,0 0 12px #000}' +
    '.vskp{flex:0 0 auto;display:flex;min-height:42%}.vskp>div{flex:1 1 0;min-width:0;padding:6px 8px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(#0d1c52,#070d2b)}.vskp>div:last-child{background:linear-gradient(#481540,#1f0820);border-left:4px solid #04050f}.vskp p{margin:0 0 6px;font-size:clamp(21px,min(3.5vh,3vw),34px);line-height:1.25}.vskp p b{color:#FFE13A}.vskw{display:inline-flex;vertical-align:middle;margin-left:8px}.vskw i{width:clamp(18px,3vh,30px);height:clamp(16px,2.6vh,26px);border-radius:4px;margin:0 2px;background:rgba(255,255,255,.16);transform:skewX(-18deg)}.vskw i.g{background:linear-gradient(#FFF1A8,#FF8A1E);box-shadow:0 0 10px rgba(255,160,50,.8)}' +
    '.vskm{display:flex;width:100%;justify-content:center}.vskm button{position:relative;overflow:hidden;flex:1 1 0;min-width:0;max-width:260px;min-height:clamp(118px,31vh,320px);margin:0 5px;padding:0 2px 6px;border:3px solid rgba(255,255,255,.9);border-radius:16px;background:#060818;color:#fff;font:inherit;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}.vskm .im{position:absolute;left:-12%;right:-12%;top:-5%;height:80%;background-size:cover;background-position:50% 40%}.vskm .gr{position:absolute;left:0;right:0;bottom:0;height:74%;background:linear-gradient(rgba(6,8,24,0),rgba(6,8,24,.82) 42%,#060818)}.vskm em{position:relative;font-style:normal;display:block}.vskm button span{display:block;font-size:clamp(20px,min(4.2vh,2.7vw),40px);line-height:1.02;font-style:italic;text-shadow:0 2px 0 #000,0 0 12px var(--c)}.vskm button small{display:block;font-size:clamp(18px,min(2.9vh,2.1vw),28px);line-height:1.12;font-weight:800;color:#FFE9A8}.vskm button.on{border-color:#FFE13A;box-shadow:0 0 0 4px #FFE13A,0 0 26px var(--c)}.vskm button.no{opacity:.22}.vskz{font-size:clamp(24px,4vh,40px);line-height:1.35;color:#BFC9FF}' +
    '@media (orientation:portrait){.vskp{min-height:38%}.vskh{height:auto;width:47vw}.vskh img{width:100%;height:auto;max-width:none}.vskx{top:24%;height:46%}.vskm{flex-direction:column;align-items:center}.vskm button{flex:0 0 auto;width:97%;max-width:none;min-height:88px;margin:4px 0;padding:0 0 0 25%;flex-direction:row;justify-content:center;align-items:center}.vskm .im{left:0;right:auto;top:0;width:40%;height:100%}.vskm .gr{top:0;height:100%;background:linear-gradient(90deg,rgba(6,8,24,0) 12%,rgba(6,8,24,.9) 42%,#060818)}.vskx .n{font-size:8.6vw}.vskt span{font-size:8.2vw}.vskm button em{margin:0 5px}.vskm button span{font-size:clamp(20px,2.85vw,30px)}.vskm button small{font-size:clamp(18px,2.5vw,24px)}}'; document.head.appendChild(e); }
  /* 12 種招式各有自己的大特效（整個舞台那麼大；威力 1～5 ＝ 愈大、愈多）。只用一張畫布；最亮的白光 ≦ 0.18，不閃爍 */
  var SKK = ['dragon', 'hammer', 'ice', 'rain', 'slash', 'wind', 'orb', 'lance', 'wave', 'laser', 'meteor', 'claw'], SPC = {};
  function skSp(col) { if (SPC[col]) return SPC[col]; var s = document.createElement('canvas'), q, r, n = parseInt(col.slice(1), 16), f = function (a) { return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }; s.width = s.height = 64; q = s.getContext('2d'); r = q.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, f(1)); r.addColorStop(.32, f(.62)); r.addColorStop(1, f(0)); q.fillStyle = r; q.fillRect(0, 0, 64, 64); return SPC[col] = s; }
  function bigfx(A, kind, C, F, T, pw, onHit, onEnd) { var c = document.createElement('canvas'), W = c.width = A.clientWidth, H = c.height = A.clientHeight, g = c.getContext('2d'), t0 = 0, lt = 0, ht = 0, P = [], d = T.x > F.x ? 1 : -1, k = .62 + pw * .14, CH = 260, FL = 620, BM = 760 + pw * 70, gd = H * .93, rn = [], i, dead = 0; for (i = 0; i < 80; i++) rn.push(Math.random());
    c.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;z-index:4;pointer-events:none'; A.appendChild(c);
    var G = function (x, y, z, col, a) { if (z <= 0 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(skSp(col), x - z, y - z, z * 2, z * 2); }, L = function (x, y, x2, y2, w, col, a) { g.globalAlpha = Math.min(1, a); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); }, mx = function (a, b, u) { return a + (b - a) * u; }, cl = function (u) { return u < 0 ? 0 : u > 1 ? 1 : u; },
      pt = function (x, y, n, sp, z, gv) { for (var j = 0; j < n && P.length < 260; j++) { var a = Math.random() * 6.283, v = sp * (.3 + Math.random() * .7); P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: .5 + Math.random() * .6, a: 0, z: z * (.5 + Math.random()), c: C[j % 3], gv: gv || 0 }); } }, ST = function (x, y, z, ro) { g.beginPath(); for (var j = 0; j < 10; j++) { var q = j % 2 ? z * .45 : z, a = ro + j * .628; g[j ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); },
      bolt = function (x, y, x2, y2, w, a) { g.globalAlpha = a; [[C[2], w * 2.4], [C[0], w]].forEach(function (s) { g.strokeStyle = s[0]; g.lineWidth = s[1]; g.beginPath(); g.moveTo(x, y); for (var j = 1; j < 9; j++) g.lineTo(mx(x, x2, j / 9) + (Math.random() - .5) * 70 * k, mx(y, y2, j / 9)); g.lineTo(x2, y2); g.stroke(); }); },
      cres = function (x, y, z, ro, w, a) { g.save(); g.translate(x, y); g.rotate(ro); g.globalAlpha = a; g.fillStyle = C[1]; g.shadowColor = C[2]; g.beginPath(); g.arc(0, 0, z, -1.15, 1.15); g.arc(-w, 0, z * .96, 1.05, -1.05, true); g.closePath(); g.fill(); g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, z, -.95, .95); g.arc(-w * .45, 0, z * .985, .9, -.9, true); g.closePath(); g.fill(); g.restore(); },
      rr = function (x, y, w, h, q) { g.beginPath(); g.moveTo(x + q, y); g.arcTo(x + w, y, x + w, y + h, q); g.arcTo(x + w, y + h, x, y + h, q); g.arcTo(x, y + h, x, y, q); g.arcTo(x, y, x + w, y, q); g.closePath(); g.fill(); };
    /* u ＝ 飛過去 0～1，v ＝ 打中以後 0～1，f ＝ 淡出 */
    var K = { dragon: function (u, v, f) { var N = 40, hd = null; for (var j = N; j >= 0; j--) { var s = u * 1.12 + v * .5 - j * .021; if (s < 0) continue; var x = mx(F.x, T.x, s), y = mx(F.y, T.y, Math.min(1, s)) + Math.sin(s * 11) * H * .17 * (1 - Math.min(1, s) * .55), z = (N - j) * 1.35 * k + 8; G(x, y, z * 1.8, C[2], .26 * f); G(x, y, z * 1.15, C[1], .3 * f); G(x, y, z * .5, C[0], .42 * f); if (!j) hd = [x, y, z]; if (j % 6 === 0 && Math.random() < .5) pt(x, y, 1, 120, 12, -160); }
      },
      hammer: function (u, v, f) { G(mx(T.x - d * W * .1, T.x, u), mx(-H * .25, T.y, u * u), H * .3 * k, C[1], .5 * f); if (v > 0) for (var j = 0; j < 2 + pw; j++) if (Math.random() < .75) bolt(T.x + (rn[j] - .5) * W * .34, -10, T.x + (rn[j + 9] - .5) * W * .2, gd, 3 + pw, f); },
      ice: function (u, v, f) { var n = 8 + pw * 2; for (var j = 0; j < n; j++) { var s = cl((u * 1.25 - j / n) * 4), x = mx(F.x, T.x + d * W * .08, j / (n - 1)), h = H * (.16 + .62 * j / n) * k * s, w = 16 + 26 * k * (j / n); if (s <= 0) continue; var q = g.createLinearGradient(0, gd - h, 0, gd); q.addColorStop(0, '#FFFFFF'); q.addColorStop(.5, C[1]); q.addColorStop(1, C[2]); g.globalAlpha = .92 * f; g.fillStyle = q; g.beginPath(); g.moveTo(x - w, gd); g.lineTo(x + d * w * .5 + (rn[j] - .5) * 20, gd - h); g.lineTo(x + w, gd); g.closePath(); g.fill(); g.globalAlpha = .5 * f; g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(x - w * .2, gd); g.lineTo(x + d * w * .5 + (rn[j] - .5) * 20, gd - h); g.lineTo(x + w * .15, gd); g.closePath(); g.fill(); if (s < 1) pt(x, gd - h, 2, 200, 9, 300); } },
      rain: function (u, v, f) { var n = 10 + pw * 5; for (var j = 0; j < n; j++) { var s = cl((u + v * 1.1 - j / n * .95) * 2.6); if (s <= 0 || s >= 1) { if (s >= 1 && !rn['h' + j]) { rn['h' + j] = 1; pt(T.x + (rn[j] - .5) * W * .26, T.y + (rn[j + 30] - .3) * H * .5, 6, 260, 12, 200); } continue; } var ex = T.x + (rn[j] - .5) * W * .26, ey = T.y + (rn[j + 30] - .3) * H * .5, x = mx(ex - d * W * .42, ex, s), y = mx(-60, ey, s), z = (14 + rn[j + 12] * 18) * k; L(x - d * W * .11, y - H * .22, x, y, z * .45, C[1], .32 * f); G(x, y, z * 1.9, C[1], .45 * f); L(x - z * 1.9, y, x + z * 1.9, y, 3, C[0], f); L(x, y - z * 1.9, x, y + z * 1.9, 3, C[0], f); G(x, y, z * .7, '#FFFFFF', f); } },
      slash: function (u, v, f) { var n = 3 + pw; for (var j = 0; j < n; j++) { var s = cl((u * .8 + v - j * .12) * 3.2); if (s <= 0) continue; var a = s < .35 ? s / .35 : 1 - (s - .35) / .65; var zz = H * (.3 + j * .04) * k * (.7 + s * .5); cres(T.x - d * zz * .8, T.y + (rn[j] - .5) * H * .2, zz, (d > 0 ? 0 : Math.PI) + (rn[j + 5] - .5) * 2.1, H * .15 * k, a * f); } G(mx(F.x, T.x, u), T.y, H * .4 * k, C[2], .5 * (1 - v) * f); },
      wind: function (u, v, f) { var x0 = mx(F.x, T.x, u), n = 15; for (var j = 0; j < n; j++) { var q = j / n, y = gd - q * H * .88, w = (24 + q * q * W * .17) * k, ro = (u + v) * 26 + j * .7; g.globalAlpha = (.35 + .5 * Math.abs(Math.sin(ro))) * f; g.strokeStyle = C[j % 2]; g.lineWidth = 7 * k + q * 9; g.beginPath(); g.ellipse(x0 + Math.sin(ro * .5) * 16, y, w, w * .24, 0, ro % 6.28, ro % 6.28 + 4.6); g.stroke(); } for (var a = 0; a < 6 + pw * 4; a++) { var s = ((u + v) * 2.2 + rn[a]) % 1, ax = mx(F.x, T.x + d * 40, s), ay = H * (.15 + rn[a + 20] * .7); L(ax - d * 70 * k, ay, ax, ay, 5, C[0], .8 * f); g.fillStyle = C[0]; g.beginPath(); g.moveTo(ax + d * 22, ay); g.lineTo(ax - d * 6, ay - 11); g.lineTo(ax - d * 6, ay + 11); g.closePath(); g.fill(); } },
      orb: function (u, v, f) { var x = mx(F.x, T.x, u * u), y = mx(F.y, T.y, u) - Math.sin(u * 3.14) * H * .16, z = H * (.12 + .16 * u) * k * (v > 0 ? Math.max(0, 1 + v * 2.2) : 1), a = v > 0 ? (1 - v) * .42 : 1; G(x, y, z * 2.1, C[2], .75 * a * f); G(x, y, z * 1.4, C[1], .7 * a * f); for (var r = 0; r < 3; r++) for (var j = 0; j < 15; j++) { var q = j / 15, an = r * 2.094 + q * 4.2 - (u + v) * 13; G(x + Math.cos(an) * z * 1.55 * q, y + Math.sin(an) * z * .8 * q, 5 + (1 - q) * 15 * k, C[0], .9 * a * f); } G(x, y, z * .6, '#FFFFFF', .85 * a * f); },
      lance: function (u, v, f) { var n = 4 + pw * 2; for (var j = 0; j < n; j++) { var s = cl((u * 1.05 + v * .8 - j / n * .8) * 3), y0 = H * (.02 + .9 * rn[j]), x0 = F.x - d * W * .2, ty = T.y + (rn[j + 7] - .5) * H * .34; if (s <= 0 || s >= 1 && v > .7) continue; var x = mx(x0, T.x + d * 20, s), y = mx(y0, ty, s), bx = mx(x0, T.x, Math.max(0, s - .42)), by = mx(y0, ty, Math.max(0, s - .42)); g.lineCap = 'round'; L(bx, by, x, y, 20 * k, C[2], .45 * f); L(bx, by, x, y, 11 * k, C[1], .9 * f); L(bx, by, x, y, 4 * k, '#FFFFFF', f); G(x, y, 30 * k, C[0], .5 * (1 - cl(s * 1.6 - .8)) * f); } if (v > 0) { var q = g.createLinearGradient(T.x - W * .1, 0, T.x + W * .1, 0); q.addColorStop(0, 'rgba(255,240,160,0)'); q.addColorStop(.5, C[1]); q.addColorStop(1, 'rgba(255,240,160,0)'); g.globalAlpha = .7 * (1 - v) * f; g.fillStyle = q; g.fillRect(T.x - W * .1, 0, W * .2, H); } },
      wave: function (u, v, f) { var n = 3 + pw; for (var j = 0; j < n; j++) { var s = cl(u * 1.2 + v * .6 - j * .1); if (s <= 0) continue; var x = mx(F.x, T.x, Math.min(1, s)), z = H * (.1 + .3 * s) * k, a = (1 - v) * f, ro = (u + v) * 7 * (j % 2 ? -1 : 1); g.globalAlpha = .85 * a; g.strokeStyle = C[j % 2]; g.lineWidth = 7; g.beginPath(); g.arc(x, T.y, z, 0, 7); g.stroke(); for (var b = 0; b < 12; b++) L(x + Math.cos(ro + b * .5236) * z * .82, T.y + Math.sin(ro + b * .5236) * z * .82, x + Math.cos(ro + b * .5236) * z, T.y + Math.sin(ro + b * .5236) * z, 5, C[1], a); L(x, T.y, x + Math.cos(ro * 2) * z * .7, T.y + Math.sin(ro * 2) * z * .7, 8, C[0], a); } },
      laser: function (u, v, f) { var x2 = mx(F.x, T.x + d * W * .05, cl(u * 2)), w = H * .15 * k * (v > 0 ? 1 - v * .9 : Math.min(1, u * 3)), y2 = mx(F.y, T.y, cl(u * 2)), t = u + v; g.lineCap = 'round'; L(F.x, F.y, x2, y2, w * 2.1, C[2], .35 * f); L(F.x, F.y, x2, y2, w * 1.4, C[1], .7 * f); L(F.x, F.y, x2, y2, w * .62, '#FFFFFF', .95 * f); for (var r = 0; r < 2; r++) { g.globalAlpha = .9 * f; g.strokeStyle = r ? C[2] : C[1]; g.lineWidth = 6 * k; g.beginPath(); for (var j = 0; j <= 40; j++) { var q = j / 40, x = mx(F.x, x2, q), y = mx(F.y, y2, q) + Math.sin(q * 16 - t * 30 + r * 3.14) * w * 1.25; g[j ? 'lineTo' : 'moveTo'](x, y); } g.stroke(); } G(F.x, F.y, w * 1.9, C[1], .6 * f); G(x2, y2, w * 2.2, C[1], .55 * f); if (Math.random() < .8) pt(x2, y2, 2, 340, 13, 0); },
      meteor: function (u, v, f) { var e = u * u, sx = T.x - d * W * .62, sy = -H * .35, x = mx(sx, T.x, e), y = mx(sy, T.y, e), z = H * (.12 + .08 * e) * k, j, b; if (v < .14) { for (j = 26; j >= 0; j--) { var s = e - j * .022; if (s < -.2) continue; G(mx(sx, T.x, s) + (rn[j] - .5) * z * .7, mx(sy, T.y, s) + (rn[j + 9] - .5) * z * .7, z * (2 - j * .055), j < 6 ? C[0] : j < 15 ? C[1] : C[2], (.3 - j * .009) * f); } g.globalCompositeOperation = 'source-over'; var q = g.createRadialGradient(x + d * z * .4, y + z * .4, z * .08, x, y, z); q.addColorStop(0, C[0]); q.addColorStop(.3, C[1]); q.addColorStop(.72, '#33163f'); q.addColorStop(1, '#12071c'); g.globalAlpha = f * (1 - v * 6); g.fillStyle = q; g.beginPath(); for (j = 0; j < 13; j++) { var a = j * .4833 + u * 5, zz = z * (.84 + rn[j] * .26); g[j ? 'lineTo' : 'moveTo'](x + Math.cos(a) * zz, y + Math.sin(a) * zz); } g.closePath(); g.fill(); for (j = 0; j < 4; j++) { a = j * 1.57 + u * 5; L(x + Math.cos(a) * z * .15, y + Math.sin(a) * z * .15, x + Math.cos(a + .5) * z * .8, y + Math.sin(a + .5) * z * .8, 4 * k, C[1], f * (1 - v * 6)); } g.globalCompositeOperation = 'lighter'; }
        if (v > 0) for (j = 0; j < 7 + pw; j++) { var cx = T.x + (rn[j] - .5) * W * .4, h = H * (.28 + rn[j + 9] * .6) * k * Math.sin(Math.min(1, v * 1.5) * 3.1416); for (b = 0; b < 8; b++) G(cx + (rn[j + b] - .5) * 26, gd - h * b / 8, (34 - b * 3.4) * k, C[b < 1 ? 0 : b < 5 ? 1 : 2], .26 * f); } },
      claw: function (u, v, f) { var s = cl(u * .5 + v * 1.4), n = 3 + (pw > 3 ? 1 : 0); for (var j = 0; j < n; j++) { var q = cl(s * 2.2 - j * .1), a = q < .6 ? 1 : 1 - (s - .3) * 1.3, o = (j - (n - 1) / 2) * W * .06 * k, x1 = T.x - d * W * .13 * k + o, y1 = T.y - H * .42 * k, x2 = mx(x1, x1 + d * W * .2 * k, q), y2 = mx(y1, T.y + H * .42 * k, q); if (q <= 0 || a <= 0) continue; g.globalAlpha = a * f; [[C[2], 38], [C[1], 24], [C[0], 9]].forEach(function (m) { g.fillStyle = m[0]; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(mx(x1, x2, .5) + m[1] * k, mx(y1, y2, .5), x2, y2); g.quadraticCurveTo(mx(x1, x2, .5) - m[1] * k, mx(y1, y2, .5), x1, y1); g.fill(); }); if (q < 1) pt(x2, y2, 2, 220, 12, 100); } G(mx(F.x, T.x, u), mx(F.y, T.y, u), H * .24 * k, C[1], .8 * (1 - cl(v * 3)) * f); } };
    (function fr() { if (dead) return; if (!A.parentNode || !document.body.contains(A)) { dead = 1; return; } var now = Date.now(); if (!t0) { t0 = lt = now; } var t = now - t0, dt = Math.min(50, now - lt) / 1000, u = cl((t - CH) / FL), v = cl((t - CH - FL) / BM), f = v > .62 ? 1 - (v - .62) / .38 : 1; lt = now; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.lineJoin = 'round';
      /* 舞台變暗，招式更亮 */ g.globalAlpha = .42 * Math.min(1, t / 260) * f; g.fillStyle = '#050720'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
      if (t < CH + 160) { var q = cl(t / CH); for (var j = 0; j < 16 + pw * 5; j++) { var s = (q * 1.7 + rn[j]) % 1, a = rn[j + 20] * 6.283 + q * 2, z = (1 - s) * H * .42; G(F.x + Math.cos(a) * z, F.y + Math.sin(a) * z, 7 + s * 13 * k, C[j % 3], s * (t < CH ? 1 : 1 - (t - CH) / 160)); } G(F.x, F.y, H * .3 * q * k, C[1], .6 * (t < CH ? 1 : 1 - (t - CH) / 160)); G(F.x, F.y, H * .1 * q * k, '#FFFFFF', .7 * (t < CH ? 1 : 1 - (t - CH) / 160)); }
      if (t >= CH) { if (kind === 'ice') g.globalCompositeOperation = 'source-over'; K[kind](u, v, f); g.globalCompositeOperation = 'lighter'; }
      if (v > 0) { if (!ht) { ht = 1; pt(T.x, T.y, 34 + pw * 16, 420 + pw * 90, 17 * k, 260); if (onHit) onHit(); } var e = 1 - Math.pow(1 - v, 3); for (var r = 0; r < 2 + Math.ceil(pw / 2); r++) { var e2 = cl(e * 1.25 - r * .1); g.globalAlpha = (1 - e2) * .95; g.strokeStyle = C[r % 3]; g.lineWidth = (18 - r * 2) * k * (1 - e2) + 2; g.beginPath(); g.arc(T.x, T.y, Math.max(1, e2 * W * (.2 + r * .07) * k), 0, 7); g.stroke(); } for (var b = 0; b < 14 + pw * 5; b++) { var an = rn[b] * 6.283, l0 = e * W * .3 * k, l1 = l0 * (.45 + rn[b + 10] * .4); L(T.x + Math.cos(an) * l1, T.y + Math.sin(an) * l1, T.x + Math.cos(an) * l0, T.y + Math.sin(an) * l0, 5 * k, C[b % 2], (1 - v) * .9); } G(T.x, T.y, H * .5 * k * (1 - v * .4), C[1], (1 - v) * .42); g.globalAlpha = Math.max(0, .18 - v * .5); g.fillStyle = C[1]; g.fillRect(0, 0, W, H); }
      for (var m = P.length - 1; m >= 0; m--) { var o = P[m]; o.a += dt; if (o.a > o.l) { P.splice(m, 1); continue; } o.vy += o.gv * dt; o.vx *= 1 - 1.6 * dt; o.x += o.vx * dt; o.y += o.vy * dt; G(o.x, o.y, o.z * (1.3 - o.a / o.l), o.c, (1 - o.a / o.l) * Math.min(1, o.a * 7)); }
      if (v >= 1) { dead = 1; if (c.parentNode) c.parentNode.removeChild(c); if (onEnd) onEnd(); return; } requestAnimationFrame(fr); })(); return { hit: CH + FL, ms: CH + FL + BM }; }
  if (window.__VSFXT) window.__VSFXT(bigfx, SKK, SKM);
  /* 💬 遊戲結束的問卷（老師 2026-12-29 訊息 149、153；12/30 訊息 166；12/31 訊息 175 ➜ 15 秒版 fbq/q.js quick）*/
  var FBK = [], FST = 0;
  function fbLoad(cb, no) { if (window.FBQ) { cb(); return; } var L = ['opts', 'q'], i = 0; (function nx() { if (i >= L.length) { cb(); return; } var s = document.createElement('script'); s.src = '../fbq/' + L[i++] + '.js'; s.onload = nx; s.onerror = no; document.head.appendChild(s); })(); }
  function fbList() { var k = FBK.filter(function (x) { return /^me_/.test(x); }), tp = CRP && CRP.tp || TOPIC && TOPIC.k || ''; return /^say/.test(tp) ? [/^say[5ab]$/.test(tp) ? tp : 'me_say'] : k.length ? k : [FST ? 'me_stk' : 'me_vs']; }
  function fbWho() { return S && S.side ? [0, 1].filter(function (k) { return S.side[k]; }).map(vno) : null; }
/* 💬 問卷 15 秒（老師 2026-12-31 訊息 175）：時間到 ➜ 平板鎖住 ➜ 大螢幕寫 cr.fb ＝ { e：全班一起上鎖的時間（雲端的時鐘）} ➜ 問卷自己出現（左右兩邊同時填）➜ 時間到、或老師按〔停止問卷〕（cr.fbx）➜ 全班同時上鎖。
   * FO ＝ 雲端的時鐘比這一台快幾毫秒（問雲端現在幾點）；問不到 ➜ 從問卷出現開始自己算 5＋15 秒 */
  var FS = { on: 0, t: 0, busy: 0, of: null };
  if (/[?&]live=/.test(location.search)) (function () {
    var room = (/[?&]live=(\w+)/.exec(location.search) || [])[1], c = (/(\d{3})$/.exec(room) || [])[1] || '', id = 'x'; try { id = String(JSON.parse(localStorage.getItem('score_last') || '"x"')); } catch (e) {}
    function U(p) { return window.LIVE_DB + '/rooms/' + room + '/' + p + '.json'; } function J(r) { return r.json(); }
    function RN() { return window.XEND && XEND.now ? XEND.now() : Date.now(); }   /* 真的時鐘（老師上鎖過，網頁自己的時鐘會慢）*/
    function clock() { if (!window.LIVE_DB || !window.fetch) return; var a = RN(), b, ok = function (n) { return typeof n === 'number' && n > 1e12; }; fetch(U('ts/' + id), { method: 'PUT', body: '{".sv":"timestamp"}' }).then(J).then(function (n) { b = RN(); if (ok(n)) { FS.of = n - (a + b) / 2; return; } return fetch(U('ts/' + id), { cache: 'no-store' }).then(J).then(function (m) { if (ok(m)) FS.of = m - (a + b) / 2; }); }).catch(function () {}); }
    setTimeout(clock, 3000);
    function start(v, L) { var t0 = RN(), gone = 0; try { gone = +sessionStorage.getItem('vfb') === v.t; } catch (e) {} if (gone) { FS.on = 2; return; } FS.on = 1; FS.t = v.t;
      fbLoad(function () { if (FS.on !== 1 || !L.parentNode) return; FBQ.open({ list: fbList(), who: fbWho(), base: '../', root: L, cls: c, g: +c.charAt(0) || 0, db: window.LIVE_DB, hold: 1, end: function () { return v.fb.e && FS.of != null ? v.fb.e - RN() - FS.of : t0 + 23600 - RN(); }, full: function () { fetch(U('fbd/' + id), { method: 'PUT', body: String(v.t) }).catch(function () {}); }, onlock: function () { FS.on = 2; try { sessionStorage.setItem('vfb', v.t); } catch (e) {} } }); }, function () { FS.on = 0; }); }
    setInterval(function () { var L = document.getElementById('xendL'); if (!L) { FS.on = 0; if (window.FBQ && FBQ.st()) FBQ.close(); return; } if (FS.on === 2 || FS.busy || !window.LIVE_DB) return; FS.busy = 1;
      fetch(U('cr'), { cache: 'no-store' }).then(J).then(function (v) { FS.busy = 0; if (!v) return; if (FS.on === 1) { if (!v.on || v.fbx || v.t !== FS.t) { var q = window.FBQ && FBQ.st(); if (q && q.lock) q.lock(); FS.on = 2; } return; } if (v.on && v.fin === 1 && v.fb && !v.fbx) start(v, L); }, function () { FS.busy = 0; }); }, 500);
  })();
  /* ⚡ 一個畫面 12 種招式（總清單 2-18）＝ 預覽：網址 mv=12（答題）｜mv=all（12 招一次看完）才下載 vs/mv12.js；老師說「可以」才換進正式的 */
  function MVON() { return !!(window.MV12 && TRY() && VSTRY.mv); }
  function mvGo(P, fin, cb, all) { var my = S; stopSay(); skCss(); FST = 1; skArena(my); P.forEach(function (p) { var c = S.cur && S.cur.q[p.k]; p.rb = !!(c && (c.rc || c.rd)); });
    MV12.go({ S: my, P: P, fin: fin, all: all, one: document.body.classList.contains('one1'), M: SKM, nm: function (k) { return S.side[k] ? vno(k) : '電腦'; }, hero: skHero, hf: function (k) { return heroOf(k)[0]; }, ar: my.arI.map(function (g) { return !all && g.complete && !g.naturalWidth ? '' : g.src; }), alive: function () { return S === my && !S.over; }, done: cb }); }
  function mvLoad(cb) { if (!VSTRY.mv) { cb(); return; } var e = document.createElement('script'); e.src = 'mv12.js'; e.onload = function () { (VSTRY.mv === 'all' ? mvAll : cb)(); }; e.onerror = function () { cover('📶 網路斷了，請重新整理'); }; document.head.appendChild(e); }
  function mvAll() { var mk = function (id) { return { id: id, Q: [], eq: {} }; }; S = { side: [mk('t1'), mk('t2')], over: 0 }; $('#vcv').hidden = true; MV12.pre({ mp: [99, 99] }); mvGo([0, 1].map(function (k) { return { k: k, sd: S.side[k], ok: !k, v: 1, pw: 5, sec: 0, mv: null }; }), false, function () { location.href = VSTRY.back; }, 1); }
  /* W ＝ PK 贏的那一邊 ➜ 最後一擊：最大威力，一招打倒 */
  function strike(cb, W) { var fin = W >= 0, my = S, end = 0, P = [0, 1].map(function (k) { if (fin) return { k: k, sd: S.side[k], ok: k === W, v: 1, pw: k === W ? 5 : 0, sec: 0, mv: null }; var sd = S.side[k], q = S.skq ? sd && S.skq[k] : sd && sd.Q[sd.Q.length - 1], c = S.cur && S.cur.q[k], ok = !!(q && q[0] && c); return { k: k, sd: sd, ok: ok, v: ok ? q[4] : 0, pw: ok ? Math.min(5, 1 + Math.floor(q[4] * 5)) : 0, sec: q ? q[2] : 0, mv: null }; }), G = P.filter(function (p) { return p.ok; });
    if (!G.length || !skOn()) { cb(); return; } if (MVON()) { mvGo(P, fin, cb); return; } stopSay(); skCss(); FST = 1; S.hp = S.hp || [100, 100]; S.hp = S.hp.map(function (h) { return h <= 0 ? 100 : h; }); S.kos = S.kos || [0, 0]; var say = document.body.classList.contains('sayq') || !!(TOPIC && TOPIC.k === 'say');
    var nm = function (k) { return S.side[k] ? vno(k) : '電腦'; }, D = document.createElement('div'); D.id = 'vstk';
    var row = function (p) { if (!p.ok) return '<div><div class="vskz">' + (p.sd ? fin ? '🛡 下一場<br>換你贏回來！' : '🛡 下一題答對<br>換你出招！' : '🤖') + '</div></div>'; var B = SKB[p.k]; if (B.length < 3) { B = SKM.map(function (x, i) { return i; }).sort(function () { return Math.random() - .5; }); SKB[p.k] = B; } p.op = window.__VSM ? window.__VSM[p.k] : B.splice(0, 3); var w = ''; for (var i = 1; i <= 5; i++) w += '<i class="' + (i <= p.pw ? 'g' : '') + '"></i>';
      return '<div data-k="' + p.k + '"><p>' + (NW() ? (fin ? '🏆 你贏了！<b class="stp1">👆 點最後一招！</b>' : '<b class="stp1">👆 點一招！</b>' + (say ? '說得愈清楚，愈強' : p.sec + ' 秒答對')) : fin ? '🏆 <b>PK 贏了！</b>選最後一擊' : say ? '🎤 說得愈清楚，招式愈強' : '⚡ <b>' + p.sec + ' 秒</b>答對') + '　威力<span class="vskw">' + w + '</span></p><div class="vskm">' + p.op.map(function (m) { var x = SKM[m], C = RPFX.EL[RPFX.wInfo(x[0]).e].c; return '<button type="button" data-m="' + m + '" style="--c:' + C[1] + '"><i class="im" style="background-image:url(' + skImg(x[0]) + ')"></i><i class="gr"></i><em><span>' + x[1] + '</span><small>' + x[2] + '</small></em><em><span>' + x[3] + '</span><small>' + x[4] + '</small></em></button>'; }).join('') + '</div></div>'; };
    D.innerHTML = '<div class="vska">' + (skArena(my), my.arI.map(function (g, i) { return g.complete && g.naturalWidth ? '<img class="vskl ' + 'abc'.charAt(i) + '" src="' + g.src + '" alt="">' : ''; }).join('')) + '<div class="vskv">VS</div>' + ['l', 'r'].map(function (c, k) { return '<div class="vskb ' + c + '"><b>' + esc(nm(k)) + '</b><u><i style="width:' + S.hp[k] + '%"></i></u></div><div class="vskh ' + c + '"><img src="' + skHero(k) + '" data-f="' + heroOf(k)[0] + '" onerror="this.onerror=null;this.src=this.getAttribute(\'data-f\')" alt=""></div>'; }).join('') + '</div><div class="vskp">' + row(P[0]) + row(P[1]) + '</div>'; document.body.appendChild(D);
    var A = D.querySelector('.vska'), H = D.querySelectorAll('.vskh'), HB = D.querySelectorAll('.vskb u i'), alive = function () { return S === my && !S.over && !end && D.parentNode; }, out = function () { if (end) return; end = 1; clearTimeout(tm); if (D.parentNode) D.parentNode.removeChild(D); if (S === my && !S.over) cb(); }, tm = 0, going = 0;
    var go = function () { if (going || !alive()) return; going = 1; clearTimeout(tm); var L = G.slice().sort(function (a, b) { return b.v - a.v; }), i = 0; (function nx() { if (!alive()) { out(); return; } if (i >= L.length) { setTimeout(out, 500); return; } hit(L[i++], nx); })(); };
    var pick = function (p, m) { if (p.mv != null) return; p.mv = m; [].forEach.call(D.querySelectorAll('[data-k="' + p.k + '"] button'), function (b) { b.className = +b.getAttribute('data-m') === m ? 'on' : 'no'; }); if (G.every(function (x) { return x.mv != null; })) setTimeout(go, 180); };
    G.forEach(function (p) { [].forEach.call(D.querySelectorAll('[data-k="' + p.k + '"] button'), function (b) { b.onclick = function () { pick(p, +b.getAttribute('data-m')); }; }); });
    tm = setTimeout(function () { G.forEach(function (p) { if (p.mv == null) pick(p, p.op[0]); }); }, 3200); setTimeout(out, 15000);
    /* 一招：特寫（威力 3 以上）➜ 武器飛過去 ➜ 大特效 ➜ 對手被打退 */
    function hit(p, nx) { var o = 1 - p.k, x = SKM[p.mv], C = RPFX.EL[RPFX.wInfo(x[0]).e].c, H0 = H[p.k], he = H0.querySelector('img'), te = H[o], dm = fin ? 100 : [0, 14, 20, 28, 38, 50][p.pw], nmh = '<span>' + x[1] + '<small>' + x[2] + '</small></span><span>' + x[3] + '<small>' + x[4] + '</small></span>', go2 = function () { if (!alive()) { nx(); return; } var F = RPFX.pos(A, he), T = RPFX.pos(A, te), d = T.x > F.x ? 1 : -1, t = document.createElement('div'), f = document.createElement('img'), ht = A.clientHeight, kd = SKK[p.mv], up = /hammer|meteor|rain/.test(kd), sz = ht * (.62 + p.pw * .06), tr = function (z, q) { return 'translate(-50%,-50%) scale(' + z * d + ',' + z + ') rotate(' + q + 'deg)'; };
        F.y = Math.min(F.y, ht * .55); T.y = Math.min(T.y, ht * .55); t.className = 'vskt'; t.style.setProperty('--c', C[1]); t.innerHTML = nmh; A.appendChild(t); f.className = 'vskf'; f.src = skImg(x[0]); f.alt = ''; f.style.cssText = 'width:' + sz + 'px;left:' + (up ? T.x - d * A.clientWidth * (kd === 'hammer' ? .1 : .42) : F.x) + 'px;top:' + (up ? -ht * .25 : F.y) + 'px;transform:' + tr(.5, kd === 'hammer' ? -80 : -14); A.appendChild(f); H0.classList.add('go');
        var R = bigfx(A, kd, C, F, T, p.pw, function () { f.style.transition = 'transform .5s ease-out,opacity .5s'; f.style.transform = tr(1.75, kd === 'hammer' ? 24 : 18); f.style.opacity = 0; if (!D.parentNode) return; S.hp[o] = Math.max(0, S.hp[o] - dm); HB[o].style.width = S.hp[o] + '%'; te.classList.add('vskd'); setTimeout(function () { te.classList.remove('vskd'); if (S.hp[o] <= 0) te.classList.add('ko'); }, 520); if (S.hp[o] <= 0) { S.kos[p.k]++; t.className = 'vskt k'; t.innerHTML = '<span>K.O.!<small>' + esc(nm(p.k)) + ' 擊倒 ' + S.kos[p.k] + ' 次</small></span>'; } }, function () { H0.classList.remove('go'); setTimeout(function () { [t, f].forEach(function (q) { if (q.parentNode) q.parentNode.removeChild(q); }); nx(); }, S.hp[o] <= 0 ? 750 : 60); });
        setTimeout(function () { f.style.transition = 'transform .62s cubic-bezier(.5,0,.8,.45),left .62s cubic-bezier(.5,0,.8,.45),top .62s cubic-bezier(.5,0,.8,.45),opacity .16s'; f.style.opacity = 1; f.style.left = T.x + 'px'; f.style.top = T.y + 'px'; f.style.transform = tr(1.12, kd === 'hammer' ? 20 : 10); }, R.hit - 620); };
      if (p.pw < 3) { go2(); return; } var c = document.createElement('div'); c.className = 'vskx ' + (p.k ? 'r' : 'l'); c.style.background = 'radial-gradient(ellipse at ' + (p.k ? 72 : 28) + '% 60%,' + C[1] + ' 0,' + C[2] + ' 34%,#070313 82%)'; c.innerHTML = '<div class="b"></div><img class="w" src="' + skImg(x[0]) + '" alt=""><img class="h" src="' + he.src + '" alt="">' + (p.pw >= 5 ? '<div class="mx">MAX POWER 最大威力</div>' : '') + '<div class="n">' + nmh + '</div>'; A.appendChild(c); setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); go2(); }, 830); } }
  function a3war(next) { if (skOn()) skArena(S); var my = S, tk = TOPIC ? TOPIC.k : '', g = TG(), go = function () { if (S !== my || S.over) return; next(); };
    var side = function (k, ban) { var sd = S.side[k], L = (sd && sd.a3 || []).slice(-A3N), say = [], seen = {}, add = function (o) { if (o && !seen[o.z] && !(ban && ban[o.w.join(' ')])) { seen[o.z] = 1; say.push(o); } };   /* ban ＝ 左邊的句子：兩個人 PK 的句子也不同（老師 2026-12-29 訊息 140）*/
      /* 答錯的句子先出，再出答對的；不夠 3 句 ➜ 前面答過的 ➜ 這個年級學過的 */
      L.filter(function (x) { return !x[1]; }).concat(L.filter(function (x) { return x[1]; })).concat((sd && sd.a3 || []).slice(0, -A3N).reverse()).some(function (x) { VSA3.lines(BK()[x[0]], tk).forEach(add); return say.length >= 5; });
      if (say.length < 3) { var wd = L.map(function (x) { var q = BK()[x[0]] || {}; return [(q.o || [])[0], q.say, q.wd && q.wd[0], q.h].join(' ').replace(/<[^>]+>/g, ' '); }).join(' '); VSA3.fall(g, wd).some(function (o) { add(o); return say.length >= 3; }); } VSA3.used(say, g);
      var ok5 = L.filter(function (x) { return x[1]; }).length; return { sd: sd, pow: Math.round(ok5 * 3 / A3N), p5: Math.max(0, ok5 - 2), say: say }; };   /* 答對幾題 ＝ 開場的武器有多強（只影響對戰，不影響成績）*/
    var A = [side(0)], bn = {}; A[0].say.forEach(function (o) { bn[o.w.join(' ')] = 1; }); A.push(side(1, bn)); var run = function (ok) { if (S !== my || S.over) return; if (!ok) { go(); return; } stopSay();
      if (!A[1].sd) { if (A[1].say.length < 3) A[1].say = A[0].say.slice(1).concat(A[0].say[0]); A[1].pow = Math.max(1, A[0].pow); }
      [0, 1].forEach(function (j) { $('#h' + j).classList.remove('talk'); });
      var P = A.map(function (a, k) { var w = a.sd ? VSA3.who(a.sd.id, a.sd.eq) : { h: '', p: '' }; return { p5: a.p5, name: TRY() ? VSTRY.name(k) : a.sd ? (+String(a.sd.id).slice(3)) + ' 號' : '電腦', id: a.sd ? a.sd.id : '', hero: w.h, pet: w.p, pow: a.pow, say: a.say, bot: a.sd && !(TRY() && k && !VSTRY.two) ? (window.__VSA3BOT || 0) : .62 }; });
      VSA3.pick(P, function (P) { if (S !== my || S.over) return; VSA3.play({ sides: P, one: !A[1].sd, done: function (r) { if (S !== my) return; try { var md = VSA3.st().mode; if (md && FBK.indexOf(md) < 0) FBK.push(md); } catch (e) {} if (r) { my.a3n = (my.a3n || 0) + 1; if (r.win >= 0 && my.side[r.win]) my.side[r.win].a3w = (my.side[r.win].a3w || 0) + 1; } var nx2 = function () { if (S !== my || S.over) return; if (TRY()) { VSTRY.end(r, cover, function (pk) { if (pk === 2) { VSTRY.re(); return; } $('#vcv').hidden = true; if (pk) a3war(next); else go(); }); return; } go(); }; if (r && r.win >= 0 && S.side[r.win] && !S.over) strike(nx2, r.win); else nx2(); } }); }); };
    if (VSA3.ok()) { run(true); return; }
    /* 還在下載 ➜ 最多等 6 秒，還沒好就先繼續答題 */
    var dn = 0, one = function (ok) { if (dn) return; dn = 1; var o = document.getElementById('va3w'); if (o) o.parentNode.removeChild(o); run(ok); }, d = document.createElement('div'); d.id = 'va3w'; d.innerHTML = '<b>⚔️ 3D 對戰</b><span>準備戰場…</span>'; document.body.appendChild(d); VSA3.load(function (ok) { one(ok); }); setTimeout(function () { one(false); }, window.__VSFAST ? 1500 : 6000); }
  function endView(msg) { if (!S) return; S.over = 1; clearInterval(S.tk); stopSay(); lsnOff(); a3stop();
    var who = S.side.filter(Boolean), win = who.length === 2 ? (gp(who[0]) === gp(who[1]) ? -1 : gp(who[0]) > gp(who[1]) ? 0 : 1) : null;
    [0, 1].forEach(function (k) { var sd = S.side[k], h = $('#h' + k); if (!sd) { h.innerHTML = ''; h.className = 'vh off'; return; }
      var pr = sd.b && sd.n >= 5 ? Math.round(((acc(sd) - sd.b[0]) + (gp(sd) - sd.b[1])) / 2 * 10) / 10 : null;
      h.className = 'vh endh'; h.innerHTML = (sd.rn >= 2 ? '<div class="vrn">🔁 第 ' + sd.rn + ' 次 挑戰（10 題）</div>' : '') + '<div class="vet">' + (win === k ? '🏆 這 一場 PK 你 贏 了！' : win === -1 ? '🤝 平手！' : '🏁 完成！') + '</div>' + (S.a3n ? '<div class="va3r">⚔️ 3D 對戰 贏 <b>' + (sd.a3w || 0) + '</b> 場<small>（不算進成績）</small></div>' : '') +
        '<div class="vee"><span>💯 正確率</span><b>' + acc(sd) + '</b><small>答 ' + sd.n + ' 題・答對 ' + sd.ok + ' 題</small></div>' +
        '<div class="vee"><span>⚡ 正確＋速度</span><b>' + gp(sd) + '</b></div>' +
        '<div class="vee"><span>✨ 學會 了</span><b>' + sd.lr + '</b><small>錯 了 以後 換 字 再 考 答對</small></div>' +
        '<div class="vee"><span>📈 跟 最近 的 自己 比</span><b>' + (pr == null ? '—' : (pr > 0 ? '＋' : '') + pr) + '</b><small>' + (sd.b ? (sd.n < 5 ? '答 滿 5 題 才 比' : pr > 0 ? '你 比 自己 更 強 了！' : '下 一次 再 超越 自己！') : '第一次，下 一次 開始 跟 自己 比') + '</small></div>'; });
    var o = $('#vmsg'); o.innerHTML = msg || ''; o.hidden = !msg;
    /* 2026-12-17 第一百二十四次：⚔️ 結束 頁 ＝ 兩邊 各自 的 錯題（正確 答案）每 一題 聽 3 次（一台 平板 一個 喇叭 ➜ 先 左邊 再 右邊，一題 一題 輪流 唸；●●●）。
       平板 上 沒有〔再 一次〕（老師 在 大螢幕 重新 開始）➜ 沒有 東西 要 鎖，只 自動 連 播＋亮燈（score/_l3.js）*/
    if (typeof L3 !== 'undefined') { var its = [], esc3 = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }, first = null;
      [0, 1].forEach(function (k) { var sd = S.side[k], h = $('#h' + k), seen = {}; if (!sd || !sd.W || !sd.W.length) return; var bx = document.createElement('div'); bx.className = 'vl3 keepsp'; bx.innerHTML = '<div class="vl3t">🎧 錯題：每 一題 聽 3 次</div>'; h.appendChild(bx); if (!first) first = bx;
        sd.W.forEach(function (w) { if (seen[w.i]) return; seen[w.i] = 1; var q = BK()[w.i]; if (!q || !(q.say || q.au)) return; var r = document.createElement('div'); r.className = 'vl3r'; r.innerHTML = '<b class="en">' + esc3(q.say || '🔊') + '</b>'; bx.appendChild(r);
          its.push({ el: r, ms: 9000, say: function (d) { say(q.say || '', [], d, q.au); } }); }); });
      if (its.length) { var nt = document.createElement('div'); first.appendChild(nt); L3.run({ host: $('#h0').parentNode, items: its, note: nt, stop: stopSay, scroll: true, alive: function () { return !!(S && S.over); } }); } } }

  /* ── 登入：左 ➜ 右（自己 的 5 碼＋密碼；一樣 的 號碼 不行；要 是 這 一班）── */
  function cover(t, sub, btn) { var o = $('#vcv'); o.classList.remove('i1', 'i2', 'i3'); o.innerHTML = '<div class="vci">' + t + '</div>' + (sub ? '<div class="vcs">' + sub + '</div>' : '') + (btn || ''); o.hidden = false; }
  var LH = null;   /* 2026-12-23 第一百四十五次：老師 重新 開始／改 設定 ＝ 登入 畫面 重 來，舊 的 按鈕 監聽 一定 先 拿掉（以前 會 疊 兩 個 ➜ 按 一次 登入 跳 兩 次）*/
  function login(after) {
    if (LH) { document.removeEventListener('click', LH); LH = null; }
    var room = CRP.room, cls = String(room).slice(1);
    var need = function (cb) { if (typeof SCON === 'undefined' || !SCON || typeof scLogin !== 'function') { cb(window.__VSID || null); return; } scLogin(function () { if (SCH && SCH.close) SCH.close(); cb(SCID); }); };
    var A = null;
    var sgl = CRP.duo === 1;   /* 大螢幕先選了「一個人一台」➜ 只登入一次（總清單 1-3）；沒有選 ＝ 照以前 */
    var stepA = function () { if (sgl) { cover('🙋 一個人一台', '打自己的班級號碼', '<button id="vgoA" class="vbig">🔑 登入</button>'); return; } cover('👈 坐 <b>左邊</b> 的 人 先 登入', '打 自己 的 班級號碼', '<button id="vgoA" class="vbig">🔑 左邊 登入</button>'); };
    var stepB = function () { cover('👉 換 坐 <b>右邊</b> 的 人 登入', '左邊：' + esc(seat(A)) + ' ✅', '<button id="vgoB" class="vbig">🔑 右邊 登入</button><button id="vsolo" class="vghost">🙋 今天 只有 我 一個 人</button>'); };
    document.addEventListener('click', LH = function h(e) { var t = e.target.closest && e.target.closest('#vgoA,#vgoB,#vsolo'); if (!t) return;
      if (t.id === 'vgoA') { need(function (id) { if (!id) { stepA(); return; } if (String(id).slice(0, 3) !== cls) { cover('⚠️ 這 是 ' + esc(cls) + ' 班 的 對戰', '請 打 自己 的 號碼（' + esc(seat(id)) + ' 不是 這 一班）', '<button id="vgoA" class="vbig">🔑 再 登入 一次</button>'); return; } A = id; if (sgl) { document.removeEventListener('click', h); after(A, null); return; } stepB(); }); }
      else if (t.id === 'vgoB') { need(function (id) { if (typeof SCID !== 'undefined') SCID = A; if (!id || id === A) { cover('⚠️ 兩個 人 要 不一樣', '右邊 的 人 請 打 <b>自己</b> 的 號碼', '<button id="vgoB" class="vbig">🔑 右邊 登入</button><button id="vsolo" class="vghost">🙋 今天 只有 我 一個 人</button>'); return; }
        if (String(id).slice(0, 3) !== cls) { cover('⚠️ 這 是 ' + esc(cls) + ' 班 的 對戰', esc(seat(id)) + ' 不是 這 一班', '<button id="vgoB" class="vbig">🔑 右邊 登入</button>'); return; }
        document.removeEventListener('click', h); after(A, id); }); }
      else { document.removeEventListener('click', h); after(A, null); } });
    if (window.__VSIDS) { var P = window.__VSIDS; setTimeout(function () { after(P[0], P[1] || null); }, 10); return; }
    stepA(); }
  /* 新的說明頁、上面固定一條（vs/_step.js；2027-01-01 老師訊息 188 以後放進正式版）*/
  function NW() { return typeof VSTP !== 'undefined'; }
  function pmNow() { var p = CRP && CRP.pm || window.__VSPM || 'four'; return A3ON() && VSA3.me() && !/^me/.test(p) ? 'me' : p; }
  function introN(done) { var two = S.side[0] && S.side[1], L = [two ? '👈👉 兩個人的題目不一樣' : '🙋 一個人玩' + (A3ON() && !STK() ? '，對手是電腦' : ''), '⏱ 一題 ' + Math.round(T / 1000) + ' 秒', '⚡ 答對又快，分數高']; if (live()) L.push('🎯 目標 ' + goal() + ' 題');
    if (S.max) S.side.filter(Boolean).forEach(function (sd) { var n = sd.redo.length; if (sd.rn >= 2) L.push(esc(seat(sd.id)) + '：第 ' + sd.rn + ' 次' + (n ? '，先考上次錯的 ' + n + ' 題' : '，都是新的題目')); }); VSTP.intro(pmNow(), L, done); }
  function intro(vm, done) { if (NW()) { introN(done); return; }
    var L = [['👈👉', '左半邊 ＝ 坐 <b>左邊</b> 的 人；右半邊 ＝ 坐 <b>右邊</b> 的 人'],
      S && S.side[0] && S.side[1] ? ['🎯', '兩邊 的 題目 <b>不一樣</b>、正確 答案 也 不一樣 ➜ 看 別人 的 沒有 用'] : null,
      ['⏱', '一題 <b>' + Math.round(T / 1000) + ' 秒</b>' + (TOPIC && TOPIC.mix && !TOPIC.sqp ? '（讀短文、看表格比較久）' : '') + (TOPIC ? '・主題：' + TOPIC.nm : '')],
      ['🏆', '💯 正確率 ＋ ⚡ 答對 又 快 分數 高（答錯 0 分）'],
      ['🔁', '答錯 的 句型 等一下 換 一個 字 再 考 ➜ 答對 ＝ ✨ 學會 了'],
      S && S.max ? ['🔟', S.side.filter(Boolean).map(function (sd) { var n = sd.redo.length; return esc(seat(sd.id)) + '：第 <b>' + sd.rn + '</b> 次' + (sd.rn >= 2 ? (n ? ' ➜ 前 <b>' + n + '</b> 題 ＝ 上次 錯 的 類似 題' : ' ➜ 上次 全對，都 是 新 題') : ''); }).join('<br>') + '<br>這 一場 目標 <b>' + goal() + ' 題</b>'] : null,
      live() ? ['🎯', '目標 <b>' + goal() + ' 題</b>；做完 <b>不 停</b>，繼續 挑戰 到 <b>時間 到</b>（每 一題 都 算 💯 正確率）'] : null,
      ['📈', '排行榜 只 比 <b>自己</b>：跟 最近 的 自己 比，進步 最多 的 上 大螢幕']];
    /* 有聽力題 ➜ 聽力的規則不寫在這裡：按〔開始〕以後，「全程安靜」動畫會演（score/_quiet.js；老師 2026-12-29 訊息 143）*/
    /* 第一百一十八次：老師 選 了 玩法 ＝ 先 演 那 一種 的 秒懂 動畫（vs/_pmdemo.js） */
    var pmk = CRP && CRP.pm || window.__VSPM || '', pmh; if (A3ON() && VSA3.me()) pmk = 'me'; pmh = typeof VSPMD !== 'undefined' && VSPMD[pmk] ? '<div class="vpmd">' + VSPMD[pmk] + '</div>' : '';
    if (A3ON()) L = [S && !S.side[1] && VSA3.me() ? ['🙋', '今天只有你一個人：整個畫面都是你的主角，對手 ＝ 電腦'] : L[0], L[1], L[2], L[5], live() ? ['🎯', '目標 <b>' + goal() + ' 題</b>；做完還有時間，就繼續答題、繼續對戰'] : null];
    L = L.filter(Boolean); cover('<span class="vih">⚔️ 左右 對戰：' + MODE[vm] + '</span>', pmh + '<ol class="vil">' + L.map(function (x) { return '<li><i>' + x[0] + '</i><span>' + x[1] + '</span></li>'; }).join('') + '</ol>', '<button id="vok" class="vbig" disabled>✅ 我們 懂 了，開始！</button>');
    var b = $('#vok'), V = $('#vcv'), fitI = function () { if (!document.body.contains(b)) { window.removeEventListener('resize', fitI); return; } V.classList.remove('i1', 'i2', 'i3'); var X = document.getElementById('xlvT'), Y = X && X.getBoundingClientRect(); V.style.paddingBottom = Y && Y.height && Y.top > window.innerHeight * .6 && window.innerHeight > 640 ? Math.ceil(window.innerHeight - Y.top) + 10 + 'px' : ''; ['i1', 'i2', 'i3'].some(function (c) { if (V.scrollHeight <= V.clientHeight + 1) return true; V.classList.add(c); return false; }); };   /* 說明比較長（聽力、第 2 次）或平板直放 ➜ 字和間隔縮一點，〔開始〕一定看得到 */
    fitI(); setTimeout(fitI, 700); window.addEventListener('resize', fitI); setTimeout(function () { b.disabled = false; }, window.__VSFAST ? 50 : 3000);
    b.onclick = function () { if (b.disabled) return; $('#vcv').hidden = true; done(); };
  }
  /* 🔁 接著做（2026-12-29）：網頁自己重新整理（舊平板記憶體不夠）、學生不小心按到 ➜ 同一場任務、同一個號碼再登入 ＝ 從剛剛那一題繼續，答過的題、分數都還在 */
  function keepRun() { if (TRY() || !live() || !S || S.over || S.sent) return; var o = { t: CRP.t, m: CRP.room, k: TOPIC ? TOPIC.k : '', r: S.r, t0: S.t0, gd: S.gd || 0, nf: S.nf, ln: S.ln || 0, a3n: S.a3n || 0, at: Date.now(), sd: {} };
    S.side.forEach(function (sd) { if (sd && sd.n) o.sd[sd.id] = { n: sd.n, ok: sd.ok, pt: sd.pt, lr: sd.lr, Q: sd.Q, pend: sd.pend, seen: sd.seen.slice(-60), W: sd.W, a3: (sd.a3 || []).slice(-20), a3w: sd.a3w || 0, redo: sd.redo, st: sd.st || 0 }; }); LS.s('vsrun', o); }
  function backRun() { var o = live() && !TRY() ? LS.g('vsrun', null) : null, got = 0, j; if (!o || o.t !== CRP.t || o.m !== CRP.room || o.k !== (TOPIC ? TOPIC.k : '') || Date.now() - o.at > 40 * 6e4) return; S.side.forEach(function (sd) { var x = sd && o.sd[sd.id]; if (!x) return; got++; for (j in x) sd[j] = x[j]; }); if (got) { S.r = o.r; S.t0 = o.t0; S.gd = o.gd; S.nf = o.nf || S.nf; S.ln = o.ln; S.a3n = o.a3n; S.back = 1; } }
  function begin(vm, A, B) {
    var mk = function (id) { if (!id) return null; var v = rget(id); return { id: id, n: 0, ok: 0, pt: 0, lr: 0, Q: [], pend: [], seen: [], W: [], b: null, rn: v.n + 1, redo: v.w.slice(0, RMAX) }; };
    S = { vm: vm, side: [mk(A), mk(B)], r: 0, F: famBag(), bag: [], t0: Date.now(), over: 0 };
    S.max = S.side.some(function (sd) { return sd && sd.rn >= 2; }) ? RMAX : 0;
    S.side.forEach(function (sd) { if (sd) base(sd.id, function (b) { sd.b = b; }); });
    backRun(); BM.v = 0; BM.show = 0; beamOn();
    /* 第一百二十次：自己 在 戰神之路 選 的 戰士、寵物（拿不到 ＝ 預設 圖）*/
    S.side.forEach(function (sd) { if (!sd || TRY() || typeof scFetch !== 'function' || typeof SCON === 'undefined' || !SCON) return; try { scFetch('a=rpg&id=' + sd.id, null, 5000).then(function (j) { var e = j && j.ok && j.v && j.v.st && j.v.st.eq; if (e && (e.h || e.p)) sd.eq = { h: e.h || '', p: e.p || '' }; }, function () { }); } catch (x) { } });
    document.body.classList.toggle('one1', !B && (CRP.duo === 1 || A3ON() && VSA3.me())); if (NW()) VSTP.start({ pm: pmNow() });   /* 你就是主角、這台平板只有一個人 ➜ 題目也用整個畫面 */
    document.body.classList.add('playing'); document.body.classList.toggle('lsn', !!(TOPIC && TOPIC.ls)); $('#vmode').textContent = MODE[vm] + (CRP && CRP.pm ? '・' + (CRP.pm === 'auto' ? '🔀 每 回合 換 玩法' : A3ON() ? '⚔️ 3D 對戰' : PMS[CRP.pm][0] + ' ' + PMS[CRP.pm][1]) : '') + (TOPIC ? '・' + TOPIC.nm : '') + '・' + Math.round(T / 1000) + ' 秒';
    if (S.back) { cover('🔁 接著做', S.side.filter(Boolean).map(function (sd) { return esc(seat(sd.id)) + (sd.n ? '：剛剛答過 <b>' + sd.n + '</b> 題，都還在' : '：現在加入'); }).join('<br>') + '<br>從第 <b>' + (S.r + 1) + '</b> 題繼續', '<button id="vok" class="vbig">▶ 接著做</button>'); $('#vok').onclick = function () { $('#vcv').hidden = true; scores(); pub(); round(); }; return; }
    /* 有聽力題 ➜ 先演「全程安靜」動畫，每一位學生自己按〔我會用心做到〕才開始（老師 2026-12-29 訊息 143，🔒 永久）*/
    var go1 = function () { S.t0 = Date.now(); scores(); pub(); round(); }, hasL = Object.keys(S.F).some(function (f) { return S.F[f].some(function (i) { return BK()[i].ls; }); });
    intro(vm, function () { if (!hasL || typeof QUIET === 'undefined') return go1(); QUIET.play({ who: S.side.filter(Boolean).map(function (sd) { return (+String(sd.id).slice(3)) + ' 號'; }), tap: unlockAU, done: function () { if (S && !S.over) go1(); } }); });
  }
  /* ── 現場任務：rooms/0班/cr（set 'vs'）── */
  /* 2027-01-01：老師再開一場 ➜ 上一場的成績頁先收乾淨（以前留在登入頁後面，隱約看得到上一場的分數）*/
  function wipe() { [0, 1].forEach(function (k) { var h = $('#h' + k), p = $('#vp' + k); if (h) { h.innerHTML = ''; h.className = 'vh'; } if (p) p.innerHTML = ''; }); var m = $('#vmsg'); if (m) { m.innerHTML = ''; m.hidden = true; } $('#vrnd').innerHTML = '⚔️ 左右 對戰'; $('#vmode').textContent = ''; document.body.classList.remove('playing', 's5p', 's5one', 'sayq'); if (NW()) VSTP.stop(); }
  function crOn(v) { if (typeof XLV !== 'undefined') try { XLV.cfg(v); } catch (e) { }
    if (v && +v.left > 0) { CRP.left = +v.left; CRP.lat = Date.now(); }   /* 第一百二十次：👑 決勝 ＝ 最後 3 題 的 時間 */
    if (!v || !v.on || v.set !== 'vs' || Date.now() - (+v.t || 0) > 4 * 36e5) { if (S && !S.over && S.s5) s5Stop('✅ 老師結束了，成績送給老師了。<br>👀 請看大螢幕'); else if (S && !S.over) { send(); endView('✅ 老師 結束 了，成績 送 給 老師 了。<br>👀 請 看 大螢幕'); } else if (!S) cover('⏳ 等 老師 開始 ⚔️ 左右 對戰…'); return; }
    if (v.t !== CRP.t) { var sy = /^say/.test(v.tp || ''); if (S && S.s5) { s5Off(); if (!S.over) s5Send(); S = null; }
      /* 🎤 口說的主題有自己的網頁 vs/say.html（多了錄音、聽寫、分析）➜ 換過去；換回別的主題 ➜ 換回來 */
      if (sy !== (typeof SAY !== 'undefined')) { if (S && !S.over) send(); S = null; location.replace((sy ? 'say' : 'index') + '.html' + location.search); return; }
      CRP.t = v.t; CRP.tg = +v.tg || 0; CRP.vn = [10, 15, 20, 25].indexOf(+v.vn) >= 0 ? +v.vn : 10; CRP.vm = 'e'; CRP.duo = +v.duo || 0; CRP.pm = PMS[v.pm] || v.pm === 'auto' || A3PM.test(v.pm || '') ? v.pm : ''; a3stop(); if (S && !S.over) { send(); } S = null; wipe();
      if (A3ON() && !STK()) { if (VSA3.use(CRP.pm)) VSA3.load(); else { cover('⏳ 換新的遊戲，等一下…'); setTimeout(function () { location.reload(); }, window.__VSFAST ? 60 : 1500); return; } }   /* 🆕 3D 對戰：登入的時候就在背景下載；老師換成另一套 ➜ 這一頁重新打開（剛剛的成績先送出）*/
     
      T = window.__VSFAST ? 4000 : Math.max(5, Math.min(60, +v.qs || 15)) * 1000;
      loadTopic(v.tp || '', function () { if (sy && !TOPIC) { cover('📶 題目沒有下載好', '請按下面的按鈕，再試一次', '<button id="vrl" class="vbig">🔁 再試一次</button>'); $('#vrl').onclick = function () { location.reload(); }; return; }
        login(function (A, B) { (sy ? s5Begin : begin)('e', A, B); }); }); } }   /* 老師 2026-12-29 訊息 140：兩個人的題目一定不同（以前的〔同 一題〕作廢）*/
  /* 主題 題目：vs/t/年級_主題.js ➜ VST(資料)；載入 失敗 ＝ 用 專用 題 */
  function loadTopic(tp, cb) { TOPIC = null; if (!tp) { cb(); return; } var done = false, fin = function () { if (done) return; done = true; cb(); };
    window.VST = function (d) { if (window.VSZH) { VSZH.X = d.zx || null; VSZH.C = d.cx || null; } TOPIC = { k: d.k, nm: d.nm, seq: d.seq || 0, sq5: d.sq5 || 0, sqp: d.sqp || 0, bag: d.bag, mix: d.mix, md: d.md, zx: d.zx, art: d.art, B: d.qs.map(function (q) { return { f: q.f || 't', html: 1, cue: '', q: q.t, o: q.o, ot: q.ot, h: q.h, ag: q.ag, az: q.az, say: q.ae, au: q.au, i: q.i, gl: q.gl, pk: q.pk, rec1: q.rec1, fx: q.fx, nx: q.nx, ls: q.ls, dg: q.dg, hw: q.hw, g: q.g, ts: q.ts, ra: q.ra, pma: q.pma, rt: q.rt, nk: q.nk, sq: q.sq, wd: q.wd, sy: q.sy, cmp: q.cmp, pas: q.pas }; }), ls: d.ls, max: d.max };
      if (d.tmin && (!window.__VSFAST || window.__VSTMIN)) T = Math.max(T, d.tmin * 1000);   /* 第七十一次：拖曳、短文 一題 至少 幾 秒（老師 選 的 比較 短 也 一樣）*/
      var st = document.getElementById('vstcss'); if (!st) { st = document.createElement('style'); st.id = 'vstcss'; document.head.appendChild(st); } st.textContent = d.css || ''; fin(); };
    if (/^f2[a-eg]$/.test(tp)) { f2Topic(tp, cb); return; }
    cover('⏳ 載入 題目…'); var sc = document.createElement('script'); sc.src = 't/' + TG() + '_' + tp + '.js'; sc.onerror = fin; document.head.appendChild(sc); setTimeout(fin, 8000); }
  /* 2026-12-25 第一百五十次：🏁 期末〔新版〕5 個主題（f2a～f2e）。題庫加密 ➜ 老師在大螢幕按〔開始〕才把鑰匙放進 rooms/0班/k2（3 小時內）➜ 平板解開 ➜ vs/f2vs.js 換成左右對戰的題目 */
  /* f2g ＝ 🎮 3D 闖關 25 題的題庫（g3mid/fin2x3.js、fin2x4.js）*/
  function f2Topic(tp, cb) { var g4 = TG() === 4, gx = tp === 'f2g', my = CRP && CRP.t, tries = 0, L = ['../g3mid/' + (gx ? (g4 ? 'fin2x4.js' : 'fin2x3.js') : g4 ? 'fin2enc4.js' : 'fin2enc.js'), '../g3mid/fin2rt.js', 'f2vs.js', 'f2art.js'].concat(g4 ? ['f2hw.js'] : []);   /* f2hw.js ＝ 四線格寫字板（vs/_hwvs.js）*/
    var on = function () { return !CRP || CRP.t === my; }; cover('🔑 正在打開期末題目…', '老師的電腦要開著');
    var key = function () { if (!on()) return; var D = DB(); (window.__F2KEY || TRY() ? Promise.resolve({ k: window.__F2KEY || F2.saved(), t: Date.now() }) : D && D.get ? D.get('rooms/' + CRP.room + '/k2') : Promise.reject(0)).then(function (v) { if (!v || !v.k || Date.now() - (+v.t || 0) > 3 * 36e5) throw 0; return F2.dec(v.k, gx ? (g4 ? window.FIN2X4 : window.FIN2X3) : g4 ? window.FIN2E4 : window.FIN2E); })
      .then(function (B) { if (!on()) return; window.VST(F2VS(B, tp.slice(2), '../g3mid/', window.F2ART)); cb(); }, function () { if (!on()) return; if (TRY()) { cover('🔑 先打通關密語', '這台電腦還沒打過通關密語', '<a class="vbig" href="../g3mid/x25go.html">👉 去打通關密語</a>'); return; } if (tries++ < 60) { if (tries === 5) cover('🔑 還沒拿到題目…', '請老師在大螢幕按〔⏹ 結束〕，再按一次〔▶ 開始〕'); setTimeout(key, 3000); } }); };
    (function nx(i) { if (!on()) return; if (i >= L.length) { key(); return; } if (document.querySelector('script[data-f2="' + L[i] + '"]')) { nx(i + 1); return; } var s = document.createElement('script'); s.src = L[i]; s.setAttribute('data-f2', L[i]); s.onload = function () { nx(i + 1); }; s.onerror = function () { if (s.parentNode) s.parentNode.removeChild(s); setTimeout(function () { nx(i); }, 2000); }; document.head.appendChild(s); })(0); }
  /* 2026-12-09 第九十四次：答錯頁 點 一個 英文 字 ＝ 唸 那 個 字（另外 一個 播放器；正在 唸 的 先 停，原本 的 流程 有 保險 計時 照樣 往下 走）*/
  var TAU = null;
  function tapSay(w) { try { if (AU) AU.pause(); } catch (x) { } try { speechSynthesis.cancel(); } catch (x) { } var a = VSAUD[akey(w)];
    if (a) { try { TAU = TAU || new Audio(); TAU.onended = null; TAU.src = a[0]; var p = TAU.play(); if (p && p.catch) p.catch(function () { }); } catch (x) { } return; }
    try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = .8; speechSynthesis.speak(u); } catch (x) { } }
  /* 點一個字母 ＝ 唸那個字母在這個字裡的聲音（one 的 o 有兩個聲音 ＝ 接著唸）*/
  function tapAu(L) { var F = String(L || '').split(',').filter(Boolean); if (!F.length) return; try { if (AU) AU.pause(); } catch (x) { } try { TAU = TAU || new Audio(); var n = 0; TAU.onended = function () { n++; if (n < F.length) { TAU.src = F[n]; var q = TAU.play(); if (q && q.catch) q.catch(function () { }); } else TAU.onended = null; }; TAU.src = F[0]; var p = TAU.play(); if (p && p.catch) p.catch(function () { }); } catch (x) { } }
  /* 試玩（vs/_try.js）：先答 5 題 ➜ PK；不登入、不送成績 */
  /* 🏫 教室前面的觸控螢幕：兩位學生上台 PK（不用平板；規格 vs/_try.js 最上面）*/
  function frGo() { var g = VSTRY.g, mk = function (k) { return { id: 't' + (k + 1), n: 0, ok: 0, pt: 0, lr: 0, Q: [], pend: [], seen: VSTRY.seen[k].slice(), W: [], b: null, rn: 1, redo: [] }; },
      on = function () { S = { vm: 'e', side: [mk(0), mk(1)], r: 0, F: famBag(), bag: [], t0: Date.now(), over: 0, max: 0 }; BM.v = 0; BM.show = 0; beamOn(); document.body.classList.add('playing'); $('#vmode').textContent = '不記成績'; $('#vcv').hidden = true; scores(); round(); },
      /* 第一組 ➜ 先看怎麼玩；每一組 ➜ 先演「全程安靜」，兩位都按〔我會用心做到〕才開始（老師 2026-12-29 訊息 143，🔒 永久）*/
      hush = function () { if (typeof QUIET === 'undefined') { on(); return; } QUIET.play({ who: ['👈 左邊', '右邊 👉'], tap: unlockAU, done: on }); },
      rule = function () { if (VSTRY.rl || !NW() || window.__VSFAST) { hush(); return; } VSTRY.rl = 1; $('#vcv').hidden = true; VSTP.intro('me', (VSTRY.fg === 0 ? [] : ['🖐 全班先比手指 ➜ 選手再點']).concat(['👈👉 兩個人的題目不一樣', '⏱ 一題 ' + Math.round(T / 1000) + ' 秒', '⚡ 答對又快，分數高']), hush); },
      full = function () { var d = document.documentElement; if (window.__VSFAST || document.fullscreenElement || !d.requestFullscreen) { rule(); return; } var go1 = 0, go = function () { if (!go1) { go1 = 1; setTimeout(rule, 350); } }; try { d.requestFullscreen().then(go, go); } catch (e) { go(); } setTimeout(go, 900); },
      ask = function () { cover('<span class="vih">👈 左邊一位　右邊一位 👉</span>', '每人答 5 題 ➜ PK 對戰！', '<button id="vtg" class="vbig">▶ 開始</button><button id="vtfg" class="vghost">🖐 全班先比手指：' + (VSTRY.fg === 0 ? '關' : '開') + '</button>'); $('#vtg').onclick = full; $('#vtfg').onclick = function () { VSTRY.fg = VSTRY.fg === 0 ? 1 : 0; try { localStorage.setItem('vsfg', VSTRY.fg); } catch (e) { } ask(); }; };
    CRP = { room: '0' + g + '99', t: 0, tg: g, vn: 25, vm: 'e', pm: 'me' }; T = window.__VSFAST ? 4000 : 20000; VSTRY.bar(); VSA3.use('me'); VSA3.load();
    /* 換兩位同學：分數從 0 開始；前面兩組出過的題目先不出（題庫快用完 ➜ 只避開最近 20 題）*/
    document.body.classList.add('frpk'); VSTRY.re = function () { [0, 1].forEach(function (k) { $('#h' + k).innerHTML = ''; }); VSTRY.seen = S.side.map(function (sd) { return sd.seen.slice(sd.seen.length > BK().length * .4 ? -10 : 0); }); ask(); };
    loadTopic(VSTRY.tp, ask); }
  function tryGo() { var g = VSTRY.g, om = NW() && /^(stk|four|dragon|tf|spot|train|balloon|auto)$/.test(VSTRY.m) ? VSTRY.m : ''; CRP = { room: '0' + g + '99', t: 0, tg: 0, vn: 25, vm: 'e', pm: om === 'four' ? '' : om || 'a3' }; T = window.__VSFAST ? 4000 : 15000; if (!om && !VSA3.only(VSTRY.m + (VSTRY.one ? '_1' : ''))) { cover('⚠️ 沒有這一種遊戲', '', '<a class="vbig" href="../listen/2026-12-28_ACT/index.html">⬅ 回試玩頁</a>'); return; } if (NW()) VSTP.start({ pm: om || VSTRY.m, tr: 1 }); else VSTRY.bar(); if (!om) VSA3.load();
    var on = function () { var mk = function (id) { return { id: id, n: 0, ok: 0, pt: 0, lr: 0, Q: [], pend: [], seen: [], W: [], b: null, rn: 1, redo: [] }; }; if (VSTRY.one) document.body.classList.add('one1'); S = { vm: 'e', side: [mk('t1'), VSTRY.one ? null : mk('t2')], r: 0, F: famBag(), bag: [], t0: Date.now(), over: 0, max: 0 }; BM.v = 0; BM.show = 0; beamOn(); document.body.classList.add('playing'); $('#vmode').textContent = '試玩（不記成績）'; $('#vcv').hidden = true; };
    if (VSTRY.now) { on(); cover('⏳ 準備戰場…'); var L = VSA3.fall(g); S.side.forEach(function (sd) { if (sd) sd.a3 = []; }); VSA3.load(function () { if (S) { $('#vcv').hidden = true; a3war(round); } }); return; }
    if (NW()) { VSTP.first({ pm: om || VSTRY.m, go: function () { on(); scores(); round(); } }); return; }
    cover('<span class="vih">先答 5 題 ➜ 再 PK！</span>', VSTRY.one ? '一個人玩，對手 ＝ 電腦' : VSTRY.two ? '左邊、右邊各一個人' : '你坐左邊，右邊 ＝ 電腦', '<button id="vtg" class="vbig">▶ 開始</button>'); $('#vtg').onclick = function () { on(); scores(); round(); }; }
  function init() {
    try { document.fonts.load('700 40px Andika').then(function () { if (S && S.cur && !S.cur.rev) { qfit(0); qfit(1); } }); } catch (e) {} /* 英文字體先下載；晚到 ➜ 題目再量一次大小（2027-01-01）*/
    document.addEventListener('click', function (e) { var tl = e.target.closest && e.target.closest('.vh.fb .vgl .wl'); if (tl) { tapAu(tl.getAttribute('data-au')); tl.classList.add('tap'); setTimeout(function () { tl.classList.remove('tap'); }, 800); return; }
      var tw = e.target.closest && e.target.closest('.vh.fb .vgl .w'); if (tw && !tw.classList.contains('pu') && !e.target.closest('button')) { var tb = tw.querySelector('b'), w = tb ? tb.textContent.trim().replace(/[.,!?]+$/, '').replace(/^[①-⑩👀🎧\s]+/u, '') : '';
        if (/^['’]/.test(w) && tw.previousElementSibling && tw.previousElementSibling.querySelector('b')) w = tw.previousElementSibling.querySelector('b').textContent.trim() + w;
        if (/[A-Za-z]/.test(w)) { tapSay(w); tw.classList.add('tap'); setTimeout(function () { tw.classList.remove('tap'); }, 800); } return; }
      var b = e.target.closest && e.target.closest('.vb'); if (b && !b.classList.contains('vgo') && !b.classList.contains('vtf2')) tap(+b.getAttribute('data-s'), +b.getAttribute('data-o'));
      if (e.target.closest && e.target.closest('#vspk') && S && S.cur && !S.cur.rev && !S.cur.wait) { var vk = S.cur.turn >= 0 ? S.cur.turn : S.cur.q[0] ? 0 : 1, vx = S.cur.q[vk], q = vx && !vx.wt && vx.pick == null && !vx.out && BK()[vx.i]; if (q && q.ls) say(q.say, [], function () { }, q.au); } });
    if (TRY() && VSTRY.fr && VSTRY.tp) { frGo(); return; }
    if (TRY()) { mvLoad(tryGo); return; }
    var m = /[?&]live=(\d{4})/.exec(location.search); if (!m) { cover('⚔️ 左右 對戰 只 在〔⚡ 現場任務〕開', '請 從 現場任務 進來', '<a class="vbig" href="../live/index.html">⚡ 去 現場任務</a>'); return; }
    CRP = { room: m[1], t: 0 }; var D = DB(); if (!D) { cover('📶 現場任務 還沒 開'); return; }
    cover('⏳ 等 老師 開始 ⚔️ 左右 對戰…'); D.poll('rooms/' + CRP.room + '/cr', 900, crOn); }
  window.xForce = function () { if (!S || S.over) return false; if (S.s5) return s5Stop('⏰ 時間到！成績送給老師了。<br>👀 請看大螢幕：排行榜和頒獎典禮'); var did = send(); endView('⏰ 時間 到！成績 送 給 老師 了。<br>👀 請 看 大螢幕：排行榜 和 頒獎 典禮'); return did; };
  return { _mvgo: mvGo, _ez: { is: isEZ, no: noEZ }, okPair: okPair, init: init, tap: tap, st: function () { return S; }, bk: function () { return BK(); }, T: function () { return T; }, topic: function () { return TOPIC && TOPIC.k; }, _round: round, _s5item: typeof s5Item === 'function' ? s5Item : null, _seq: function () { return !!(TOPIC && TOPIC.seq); }, _show: function (k, i, m) { var q = BK()[i], o = q.o.map(function (x, j) { return j; }); S.cur.rev = 0; S.cur.q[k] = { i: i, f: q.f, ord: q.fx ? q.fx.slice() : shuf(o), pick: null, ms: null, rd: 1, pm: m && !q.dg && !q.hw ? fitPM(m, q) : '' }; draw(k); return $('#h' + k); }, _load: function (tp, cb) { loadTopic(tp, cb); }, _reveal: reveal, _draw: draw, _bm: function () { return BM.v; }, _fin: function () { return isFin(); }, _fit: function (pm) { var B = BK(), n = 0; for (var i = 0; i < B.length; i++) if (!B[i].dg && fitPM(pm, B[i]) === pm) n++; return [n, B.length]; } };
})();
