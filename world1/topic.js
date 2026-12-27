/* world1/topic.js — World One 用老師選的題目（老師訊息 42、68；計畫 world1/2026-12-27_全部題目_計畫.md）
   題目 ＝ ⚔️ 左右對戰的主題檔 vs/t/{3|4}_{主題}.js，在平板上直接讀、直接轉換（⚔️ 改了，遊戲自動跟著改）。
   三種玩法：S 排句子（照順序點字）、D 解碼（英文寫好了，照順序點中文）、C 選一個（3 題一組）。
   這一段是轉換：瀏覽器和 node（world1/_verify_topic.js）用同一份，不可以碰 document。 */
(function () {
  'use strict';
  var W = window.W1 = window.W1 || {}, TP = W.TP = {};
  var HAN = '\\u3400-\\u9fff', isH = new RegExp('[' + HAN + ']');
  function nz(s) { return String(s === undefined || s === null ? '' : s).replace(/['‘’]/g, '’').replace(/[\s\u00a0]+/g, ' ').trim(); }
  function tx(h) { return nz(String(h || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, '’').replace(/&amp;/g, '&')); }
  /* 說明文字：兩個中文字中間不空格（老師第三十五次） */
  function nosp(s) { return nz(s).replace(new RegExp('([' + HAN + '：，。？！、（）「」｜]) +(?=[' + HAN + '：，。？！、（）「」｜])', 'g'), '$1'); }
  /* 整句中文：詞和詞空一格（老師第三十八次）＝ ⚔️ 重做題目的時候就空好了（score/_zsp.js 的 sen）；這裡只整理 */
  function spz(z) { return nz(z); }
  /* 語音檔：主題檔寫的路徑從 vs/ 算 ➜ 改成從網站最上面算 */
  function path(p) { if (!p) return ''; p = String(p); try { p = decodeURI(p); } catch (e) { } var a = ('vs/' + p).split('/'), o = []; a.forEach(function (x) { if (x === '..') o.pop(); else if (x && x !== '.') o.push(x); }); return o.join('/'); }
  function sec(t) { return Math.min(6, .45 + nz(t).length * .068); }
  function aud(a, t) { if (!a) return null; if (typeof a === 'string') return [path(a), sec(t)]; return a[0] ? [path(a[0]), +a[1] || sec(t)] : null; }

  /* ===== 逐字中文 ===== */
  var SUF = /^(n?’)(s|m|re|t|ll|d|ve)([.,?!]*)$/, PRO = /^(I|You|He|She|It|We|They)$/i;
  function zh1(z) { return nz(nz(z).replace(/（[^）]*）/g, '')) || nz(z); }   /* 它（牠）➜ 它；（名字）照舊 */
  /* [[英文, 中文]…] ➜ 縮寫合成一格：I ＋ ’m ＝ I’m 我是 */
  function pairs(L) {
    var o = []; (L || []).forEach(function (x) { var e = nz(x[0]), z = nz(x[1]), p = o[o.length - 1]; if (!e) return; if (SUF.test(e) && p && !/[.?!,]$/.test(p[0])) { z = zh1(z); p[1] = PRO.test(p[0]) ? zh1(p[1]) + z : zh1(p[1]) + (z ? ' ' + z : ''); p[0] += e; return; } if (/^[.?!,]+$/.test(e) && p) { p[0] += e; if (/嗎/.test(z)) p[2] = 1; return; } o.push([e, z]); }); return o;
  }
  /* 一句英文 ➜ 一格一格：最後的 . ? 自己一格；Yes, 的逗號、中間的 Hi! 留在字上 */
  function split(en) {
    var o = [], W0 = nz(en).split(' '); W0.forEach(function (w, i) { var m = /^(.*[A-Za-z0-9’])([.?])$/.exec(w); if (m) { o.push(m[1]); o.push(m[2]); } else o.push(w); }); return o;
  }
  var low = function (s) { return nz(s).toLowerCase().replace(/[.,?!“”"]/g, ''); };
  /* 一格一格 ＋ 逐字中文 ➜ [[英文, 中文]…]；片語（years old、living room）照題庫合成一格。對不上 ➜ null */
  function align(en, ag, z) {
    var T = split(en), P = pairs(ag), o = [], i = 0, j = 0, n, a, k, quiz = /嗎/.test(z || '') && !P.some(function (x) { return x[1] === '嗎'; });   /* Do ＝ 嗎 的句子，問號下面就不再寫一次 */
    while (i < T.length) {
      if (/^[.?]$/.test(T[i])) { o.push([T[i], T[i] === '?' ? (quiz ? '嗎？' : '？') : '。']); i++; continue; }
      if (j >= P.length) return null; a = low(P[j][0]).split(' '); n = a.length; for (k = 0; k < n; k++) if (low(T[i + k] || '') !== a[k]) return null;
      o.push([T.slice(i, i + n).join(' '), zh1(P[j][1])]); i += n; j++;
    }
    return j === P.length ? fill(o, z) : null;
  }
  /* 題庫沒有寫中文的字（play in the park）➜ 併成一塊，中文 ＝ 整句中文拿掉其他的字。to、a、the 本來就不翻 */
  function fill(o, z) {
    var a = -1, b = -1, r; o.forEach(function (x, i) { if (!x[1] && !/^(to|a|an|the)$/i.test(x[0])) { if (a < 0) a = i; b = i; } }); if (a < 0) return o;
    r = nz(z).replace(/[。？！]$/, ''); o.forEach(function (x, i) { if (x[1] && (i < a || i > b) && !/^[.?]$/.test(x[0])) r = r.replace(x[1], ''); }); r = nz(r.replace(/^[，、 ]+|[，、 ]+$/g, '')); if (!r) return null;
    return o.slice(0, a).concat([[o.slice(a, b + 1).map(function (x) { return x[0]; }).join(' '), r]], o.slice(b + 1));
  }

  /* ===== 哪一些題目可以排句子 ===== */
  function isSen(s) { s = nz(s); return /^[A-Z“"]/.test(s) && /[.?!]$/.test(s) && (s.match(/[A-Za-z’]+/g) || []).length >= 2 && !isH.test(s); }
  function mode(k, q, ask, a0) {
    var t = q.t, all = tx(t), m; if (q.dg) return 'D'; if (!isSen(a0) || q.gl && q.gl.length > 1 && !q.gl.some(function (g) { return low(lineEn(g)) === low(a0) && 0; }) && /class="vdl"/.test(t)) return 'C';
    if (/class="(vdl|vps)"/.test(t)) return 'C'; if (/回答/.test(ask) || /看 ?圖 ?回答/.test(ask)) return 'C';
    if (/_rx\d$/.test(k)) return 'zh'; if (/class="vseQ"/.test(t)) return 'turn';
    if (/聽/.test(ask) && /class="vlsn"/.test(t)) return /句子/.test(ask) ? 'hear' : 'C';
    if (/看 ?中文|照 ?中文/.test(ask)) return 'zh';
    if (/看 ?圖/.test(ask) && /句/.test(ask) || /英文 完全 正確/.test(ask)) return 'pic';
    if (/_sg(1|2|4|10)$/.test(k)) { if (/的回答？|回答「|答「|在回答|不可以怎麼/.test(all)) return 'C'; if (/^(.+?[.?!]) ?(→|➜) ?/.test(all) || /改成問句|的問句|等於？/.test(all)) return 'turn'; if (/英文是？|哪一句|___/.test(all)) return 'zh'; }
    return 'C';
  }
  function lineEn(g) { return pairs(g.t).map(function (x) { return x[0]; }).join(' '); }
  /* 變身的題目：原本的句子、要變成什麼 */
  function turn(q) {
    var m = /class="vseQ"><b>([\s\S]*?)<\/b>/.exec(q.t), s, r; if (m) return [tx(m[1]), /變成問句/.test(q.t) ? '變成問句' : '變回來']; s = tx(q.t); m = /^["“]?(.+?[.?!])["”]? ?(?:→|➜) ?(.+)$/.exec(s); if (m) return [nz(m[1]), nosp(m[2])];
    m = /^["“]?(.+?[.?!])["”]? ?(改成問句是？|的問句？|等於？)$/.exec(s); if (m) return [nz(m[1]), /問句/.test(m[2]) ? '變成問句' : '＝ ？']; return null;
  }

  /* 多出來的字：只可以是正確的英文 */
  var CON = {}; 'I’m You’re He’s She’s It’s We’re They’re What’s Who’s Where’s How’s That’s Let’s isn’t aren’t don’t doesn’t can’t'.split(' ').forEach(function (w) { CON[w.toLowerCase()] = w; });
  function okWord(w, own) {
    var b = w.replace(/[,!]$/, ''), l = b.toLowerCase(); if (!b || /[^A-Za-z’ ]/.test(b)) return false; if (/^i(’|$)/.test(b)) return false; if (/’/.test(b)) return !!CON[l]; if (own[b]) return true; var D = window.WPSND && window.WPSND.W; if (!D) return true; return l.split(' ').every(function (x) { return D[x]; }) && (/^[a-z]/.test(b) || !!own[b] || /^(I|You|He|She|It|We|They|My|Your|His|Her|Our|Their|Is|Are|Am|Do|Does|Can|What|Who|Where|How|Yes|No|This|That|The|A|An)$/.test(b));
  }
  /* 一樣意思的兩種寫法不可以一起出現（I’m ＝ I ＋ am）；題目就是在考縮寫的時候才可以（from ＝ 1） */
  var BE = { m: 'am', s: 'is', re: 'are' };
  function same(w, t) { var l = w.toLowerCase(), T = t.map(function (x) { return x[0].toLowerCase(); }), m = /^(.+)’(s|m|re)$/.exec(l), i; if (m && T.indexOf(m[1]) >= 0) return true; for (i = 0; i < T.length; i++) { m = /^(.+)’(s|m|re)$/.exec(T[i]); if (m && (m[1] === l || BE[m[2]] === l)) return true; } return false; }
  /* 錯的選項也照片語切：the dining room 是一塊，不可以拆成 the、dining、room */
  function chunks(s, CH) { var W0 = split(s), o = [], i = 0, n, w; while (i < W0.length) { for (n = 4; n > 1; n--) { w = W0.slice(i, i + n).join(' '); if (i + n <= W0.length && CH[low(w)]) break; } if (n > 1) { o.push(W0.slice(i, i + n).join(' ')); i += n; } else o.push(W0[i++]); } return o; }

  /* ===== 題目的樣子 ===== 說明（一行）＋題目的 HTML。⚔️ 畫面才有的字（中間的大喇叭、左邊右邊、兩台）換掉；沒有說明的題目補一行 */
  var ASK = [[/聽中間的大喇叭/, '聽'], [/^⚔️ 切成兩台/, '✂️ 切成兩塊'], [/（其他兩個母音字母一起唸（都紅））/, '（兩個母音字母一起唸）'], [/^\S+ 選一個字放進空格$/, '✏️ 選對的字，放進空格'], [/^⚔️ (?=[AB] )/, '💬 '], [/^(\S+ )?(?:第.課|第.冊|閱讀)｜/, '$1']];
  /* 最外層沒有包起來的字 ➜ <span class="vtx">（空格、小圖示跟字放一起）；<br> 拿掉（換行用版面排）*/
  function wrap(h) {
    var o = '', run = '', dep = 0, at = 0, re = /<(\/?)([a-zA-Z0-9]+)([^>]*)>|[^<]+/g, m, flush = function () { if (/\S/.test(run.replace(/<[^>]+>/g, '')) || /class="(blk|vbl)"/.test(run)) o += '<span class="vtx">' + run.trim() + '</span>'; run = ''; };
    while ((m = re.exec(h))) {
      if (!m[2]) { if (dep && !at) o += m[0]; else run += m[0]; continue; } if (/^br$/i.test(m[2])) { if (dep) { if (at) run += ' '; else o += m[0]; } else flush(); continue; }
      if (m[1]) { dep--; if (at) run += m[0]; else o += m[0]; continue; }
      if (!dep) { at = /^(u|b|i|s|em|strong)$/i.test(m[2]) || /class="(blk|vbl|qic s)/.test(m[3]) ? 1 : 0; if (!at) flush(); } if (at) run += m[0]; else o += m[0]; if (!/\/$/.test(m[3])) dep++;
    } flush(); return o;
  }
  TP.face = function (r) {
    var h = String(r.t || '').replace(/<div class="vask">[\s\S]*?<\/div>/, '').replace(/<div class="vlsn">[\s\S]*?<\/div>/g, ''), ask = r.ask || '', z = nosp(r.z), sm = tx((/<small>([\s\S]*?)<\/small>/.exec(h) || [])[1] || ''), cut = function () { h = h.replace(/(<br>)?<small>[\s\S]*?<\/small>/, ''); }, m, keep = function (t) { return z && nosp(t).replace(/[。？！]$/, '') === z.replace(/[。？！]$/, '') ? r.z : nosp(t); };
    ASK.forEach(function (a) { ask = ask.replace(a[0], a[1]); });
    if (/中文 ?是 ?哪一個/.test(sm)) { ask = '👀 看英文 ➜ 選中文意思'; cut(); }
    else if (/哪一個 ?字 ?錯了/.test(sm)) { ask = '🔍 哪一個字錯了？'; m = /（([\s\S]*)）/.exec(sm); cut(); if (m) h += '<small>' + keep(m[1]) + '</small>'; }
    else if (/^句尾是/.test(sm)) { ask = '👀 看句尾：是句點還是問號？'; cut(); }
    else if (/在回答哪一題/.test(sm)) { ask = '💬 這一句在回答哪一題？'; cut(); }
    else if (/^東西 (➜|→)/.test(sm)) { ask = '✏️ 東西 ➜ I like ___　　動作 ➜ I like to ___'; cut(); h = h.replace(/[「」]/g, ''); }
    else if (!ask && r.o && r.o.length === 2 && /^(He|She)$/.test(r.ot[0]) && /^(He|She)$/.test(r.ot[1])) ask = '👀 他還是她？選 He 或 She';
    else if (!ask && /class="blk"/.test(h)) ask = '✏️ 選對的字，放進空格';
    else if (!ask && /class="qz"/.test(h)) ask = '👀 看中文 ➜ 選英文';
    else if (!ask && /class="qen"/.test(h) && /class="opic"/.test((r.o || [])[0] || '')) ask = '👀 看英文 ➜ 選對的圖';
    else if (!ask && /＝ ?[?？]\s*$/.test(tx(h))) { ask = '🧩 選一樣的'; h = h.replace(/＝ ?[?？]\s*$/, '＝ <u class="vbl"></u>'); }
    h = h.replace(/<div class="vqq" style="font-size:\.8em;text-align:left">/, '<div class="vps">').replace(/(<u class="(?:blk|vbl)"><\/u>|<span class="blk">[^<]*<\/span>)\s+(?=[.,?!’'])/g, '$1');
    h = h.replace(/(<div class="vseZ">)([^<]*)(<\/div>)/, function (a, b, c, e) { return b + keep(c) + e; }).replace(/(<small>(?:<span class="qic s">[\s\S]*?<\/span>)?)([^<]*)(<\/small>)/, function (a, b, c, e) { return b + keep(c) + e; }).replace(/(<div class="vqq">)([^<]*)(<\/div>)/g, function (a, b, c, e) { return b + (isH.test(c) ? keep(c) : c) + e; });
    return { ask: ask, h: wrap(h) };
  };

  function item(d, q) {
    var k = d.g + '_' + d.k, ot = (q.ot && q.ot.length ? q.ot : q.o).map(nz), a0 = nz(q.dg ? '' : ot[0]), ask = tx((/<div class="vask">([\s\S]*?)<\/div>/.exec(q.t) || [])[1] || ''), m = mode(k, q, ask, a0), r = { i: q.i, k: k, f: q.f || '', m: m, ask: nosp(ask), en: nz(q.ae), z: spz(q.az) }, g, t, T, i;
    if (m === 'D') { r.m = 'D'; r.t = q.dg.w.map(function (w, j) { return [nz(w[0]), nz(q.dg.ans[j])]; }); r.d = q.dg.pool.map(nz); r.t.forEach(function (x) { var j = r.d.indexOf(x[1]); if (j >= 0) r.d.splice(j, 1); }); r.a = aud(q.gl && q.gl[0] && q.gl[0].au || q.au, q.ae); r.rv = 1; return r; }
    if (m !== 'C') {
      g = null; (q.gl || []).forEach(function (x) { if (!g && low(lineEn(x)) === low(a0)) g = x; }); r.en = a0; t = align(a0, g ? g.t : q.ag, r.z);
      if (t && t.length <= 8) {
        r.m = 'S'; r.how = m; r.t = t; r.a = aud(g && g.au || q.au, a0); r.wr = ot.slice(1);
        if (!/[。？！]$/.test(r.z)) r.z += /\?$/.test(a0) ? '？' : '。';
        if (m === 'turn') { T = turn(q); if (!T) r.bad = '變身題看不懂'; r.from = T; }
        if (m === 'pic' || /_rx\d$/.test(k)) { i = /<div class="(?:vpic|vword)"[^>]*>([\s\S]*?)<\/div>/.exec(q.t) || /<span class="qic[^"]*">([\s\S]*?)<\/span>(?=<)/.exec(q.t); r.pic = i ? i[1] : ''; if (!r.pic) r.bad = '圖不見了'; }
        return r;
      }
      r.m = 'C'; r.why = t ? '太長' : '逐字中文對不上';
    }
    r.m = 'C'; r.t = q.t; r.o = q.o.slice(); r.ot = ot; r.ls = q.ls ? 1 : 0; r.pk = q.pk || '';
    g = q.gl || [{ au: q.au, t: q.ag }]; r.al = g.map(function (x) { return { a: aud(x.au, lineEn(x)), t: pairs(x.t) }; });
    r.a = null; r.al.forEach(function (x) { if (!r.a && x.a && low(x.t.map(function (y) { return y[0]; }).join(' ')) === low(a0)) r.a = x.a; });
    var two = r.ls && r.al.length === 2 && /兩個/.test(r.ask), dl = r.al.length === 2 && /class="vdl"|vseP/.test(q.t) || /聽問題/.test(r.ask);
    if (two) r.two = 1;
    r.q = r.ls ? two ? [r.al[0].a, r.al[1].a] : [aud(q.au, q.ae)] : [];                       /* 一開始要唸的 */
    if (!r.a) r.a = aud(q.au, q.ae); if (r.ls && dl && r.al[1] && r.al[1].a) r.a = r.al[1].a;   /* 答對以後要唸的 */
    r.lb = label(r); g = TP.face(r); r.ask = g.ask; r.h = g.h; return r;
  }
  /* 橋上寫的字：短的答案；太長的、中文、圖 ➜ 英文本身，也太長 ➜ 空的（遊戲寫 GOOD!） */
  function label(r) { var a = nz(r.ot[0]).replace(/[.?!,]$/, ''), e = nz(r.en).replace(/[.?!,]$/, ''); if (/^[A-Za-z0-9’ ]{1,14}$/.test(a)) return a; if (/^[A-Za-z0-9’ ]{1,14}$/.test(e)) return e; return ''; }

  /* ===== 一整個主題 ===== */
  TP.conv = function (d) {
    var L = d.qs.filter(function (q) { return !q.hw; }).map(function (q) { return item(d, q); }), own = {}, S = L.filter(function (r) { return r.m === 'S'; }), F0 = {}, FN = {}, CH = {}, bare = function (w) { return w.replace(/[,!]$/, ''); };   /* 只差一個逗號、驚嘆號的不可以一起出現 */
    d.qs.forEach(function (q) { (q.gl || [{ t: q.ag }]).forEach(function (g) { pairs(g.t).forEach(function (x) { var l = low(x[0]); if (/ /.test(l)) CH[l] = 1; }); }); });
    S.forEach(function (r) { r.t.forEach(function (w, i) { var b = bare(w[0]); if (/[A-Za-z]/.test(b)) { own[b] = 1; if (!/（名字）/.test(w[1])) (i && !/^[A-Z]/.test(b) ? FN : i ? {} : F0)[b] = w[1]; } }); });
    S.forEach(function (r) {
      var has = {}, D = [], cut = r.how === 'turn' && /縮寫|拆開/.test(r.from && r.from[1]), full = r.from ? split(r.from[0]).map(bare) : [], put = function (w, ok) {
        w = bare(w); if (/^(Yes|No)$/.test(w)) w += ','; var l = bare(w).toLowerCase(); if (has[l] || !okWord(w, own) || !ok && same(w, r.t)) return; has[l] = 1; D.push(w);
      };
      r.t.forEach(function (w) { has[bare(w[0]).toLowerCase()] = 1; });
      if (cut) full.forEach(function (w) { if (!/^[.?]$/.test(w) && r.t.every(function (x) { return low(x[0]) !== low(w); })) put(w, 1); });          /* 考縮寫：多給沒有縮寫的寫法 */
      r.wr.forEach(function (o) { chunks(o, CH).forEach(function (w) { if (w && !/^[.?]$/.test(w)) put(w); }); });
      /* 不夠 2 個 ➜ 從這個主題別的句子借（圖的題目不借：圖上可能剛好也對；意思一樣的不借）*/
      if (D.length < 2 && r.how !== 'pic') { var zs = r.t.map(function (w) { return zh1(w[1]); }), lend = function (P, n, k) { var c = Object.keys(P).filter(function (w) { return zs.indexOf(zh1(P[w])) < 0 && !/^(years old|name)$/.test(w); }), i; for (i = 0; i < c.length && D.length < n; i++) put(c[(i * k + r.i) % c.length]); }; lend(F0, 1, 7); lend(FN, 2, 5); lend(F0, 2, 3); }
      if (D.length < 2 && !/^turn$/.test(r.how)) ['are', 'is', 'am'].forEach(function (w) { if (D.length < 2) put(w, 1); });          /* 還是不夠：放一個 be 動詞（I’m is short 一定是錯的）*/
      r.d = D.slice(0, r.t.length > 6 ? 2 : 3);
    });
    return { g: d.g, k: d.k, nm: d.nm, sec: d.sec, seq: d.seq || 0, bag: d.bag, L: L, hw: d.qs.length - L.length };
  };
  /* ===== 正確答案在句子裡的哪裡 ===== 遊戲的答案板、錯題頁、檢查程式都用這一份
     回傳 { L: [每一句 { all 整句都是, k: [每一格 0 不是｜1 整格｜[從, 到] 這一格裡的幾個字母], v: [母音的格] }], one 找到了嗎, ltr 只有字母, zh 答案是中文, tile 上面要不要另外寫答案 } */
  var NUM = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
  function sq(s) { return nz(s).toLowerCase().replace(/[^a-z0-9’.,?!é]/g, ''); }
  /* 題目裡的空格前後各是什麼（字母，沒有空白）；沒有空格 ➜ null */
  function gapOf(h) {
    var s = String(h || '').replace(/<small>[\s\S]*?<\/small>/g, '').replace(/<div class="vse[ZP]">[\s\S]*?<\/div>/g, '').replace(/<b class="goq">[\s\S]*?<\/b>|<u class="(?:blk|vbl)"><\/u>|<span class="blk">[^<]*<\/span>/g, ' \u25a2 ').replace(/<div class="([AB])"><b>\1<\/b>/g, '<div>').replace(/<i>＋<\/i>/g, ''), m;
    s = tx(s).replace(/_{2,}|＿+/g, '\u25a2').replace(/[(（]問[^)）]*[)）]/g, ''); m = s.split('\u25a2'); return m.length === 2 ? [sq(m[0]), sq(m[1])] : null;
  }
  TP.mark = function (r) {
    var A = r.al || [], a1 = nz(r.ot[0]), a0 = a1.replace(/ ?[(（]問[^)）]*[)）]$/, '').replace(/^[^A-Za-z0-9’.?,!\u3105-\u312f\u3400-\u9fff]+/, '').replace(/([a-z])[GB]$/, '$1'), a = low(a0), M = { L: A.map(function (x) { return { all: 0, k: x.t.map(function () { return 0; }) }; }), one: 0, ltr: 0, zh: isH.test(a0) ? 1 : 0, tile: 0, pic: 0 }, map = [], S = '', html = r.o[0], P = (html.match(/data-p="(\d+)"/g) || []).map(function (x) { return +x.replace(/\D/g, ''); }), last = A.length - 1, g, f, i, n, j, w, c;
    function hitAt(p, len) {   /* 從第 p 個字母開始的 len 個字母 ＝ 答案 */
      var by = {}; for (var q = p; q < p + len; q++) { var m = map[q]; if (!m) return; var key = m[0] + ',' + m[1]; (by[key] = by[key] || [m[0], m[1], m[2], m[2] + 1])[3] = m[2] + 1; }
      Object.keys(by).forEach(function (key) { var b = by[key], tt = A[b[0]].t[b[1]][0], s = tt.slice(0, b[2]), e = tt.slice(b[3]); M.L[b[0]].k[b[1]] = !/[A-Za-z0-9]/.test(s) && !/[A-Za-z0-9’]/.test(e) && /[A-Za-z0-9]/.test(tt.slice(b[2], b[3])) ? 1 : [b[2], b[3]]; }); M.L.forEach(function (l) { if (l.k.length > 1 && l.k.every(function (k) { return k === 1; })) { l.all = 1; l.k = l.k.map(function () { return 0; }); } }); M.one = 1;
    }
    A.forEach(function (x, n) { x.t.forEach(function (w, j) { for (var c = 0; c < w[0].length; c++) if (sq(w[0].charAt(c))) { map.push([n, j, c]); S += w[0].charAt(c).toLowerCase(); } }); });
    /* 自然發音：母音（唸得出來的）標出來 */
    if (/有幾個母音/.test(r.ask)) { M.L[0].v = A[0].t.map(function (w, i) { return w[1] && (/[aeiou]/.test(w[0]) || w[0] === 'y' && i || /ㄜ/.test(w[1])) ? 1 : 0; }); M.tile = 1; return M; }
    if (/class="(vzy|gok)"/.test(html)) M.tile = 1;
    if (/切在哪裡/.test(r.ask)) { M.tile = 1; return M; }
    if (P.length && last >= 0 && P.length < A[last].t.length) { P.forEach(function (p) { M.L[last].k[p] = 1; }); M.one = 1; return M; }
    if (/哪一個字錯了/.test(r.ask)) {   /* 錯的字 ➜ 改成哪一個 */
      f = tx(r.h.replace(/<small>[\s\S]*?<\/small>/, '')).split(' ').map(low); w = []; A[0].t.forEach(function (x, j) { x[0].split(' ').forEach(function (y) { w.push([low(y), j]); }); }); if (w.length === f.length) w.forEach(function (y, i) { if (y[0] !== f[i]) { M.L[0].k[y[1]] = 1; M.one = 1; } }); if (!M.one) { M.L[0].all = M.one = 1; } return M;
    }
    if (/class="(vpo|opic)"/.test(html) || /^[\u2600-\u27bf\ud83c-\ud83e]/.test(tx(html)) && !isH.test(tx(html)) && !/[A-Za-z]{2}/.test(tx(html))) M.pic = 1;
    if (M.zh || /class="opic"/.test(html)) { M.one = M.zh = 1; return M; }
    if (/vh4f/.test(r.h)) { g = r.h.split(/<span class="vh4f">/); i = sq(tx(g[0])).length; n = sq(tx(g[1].split('</span>')[0])).length; if (n) hitAt(i, n); return M; }   /* 框起來的字母 */
    if (M.pic && /^(👧|👦)/.test(a1)) A[0].t.forEach(function (w, j) { if (new RegExp(/^👧/.test(a1) ? '^She\\b' : '^He\\b').test(w[0])) M.L[0].k[j] = /’/.test(w[0]) ? [0, w[0].indexOf('’')] : 1; });
    if (/換/.test(r.ask) && A.length === 2) { A[1].t.forEach(function (w, j) { if (w[0] !== (A[0].t[j] || [''])[0]) { M.L[1].k[j] = 1; M.one = 1; } }); if (M.one) return M; }
    /* 有空格 ➜ 把答案放回去，對得上就是那裡 */
    g = gapOf(r.h); f = sq(a0); if (g && f) {
      if (f.length > g[0].length + g[1].length && g[0].length + g[1].length > 2 && f.slice(0, g[0].length) === g[0] && f.slice(f.length - g[1].length) === g[1]) f = f.slice(g[0].length, f.length - g[1].length);
      i = S.indexOf(g[0].slice(-24) + f + g[1].slice(0, 24)); n = Math.min(24, g[0].length); if (i < 0 && g[0].length > 1) { i = S.indexOf(g[0].slice(-24) + f); } if (i < 0 && g[1].length > 1) { i = S.indexOf(f + g[1].slice(0, 24)); n = 0; } if (i >= 0) { hitAt(i + n, f.length); if (A.length === 1 && A[0].t.length === 1 && M.L[0].k[0] !== 1) M.ltr = 1; return M; }
    }
    /* 整句、一格、連著的好幾格 */
    A.forEach(function (x, n) { if (M.one) return; var all = x.t.map(function (w) { return low(w[0]); }); if (all.join(' ') === a || all.length > 1 && all.join('') === a) { M.one = 1; if (all.length === 1) M.L[n].k[0] = 1; else M.L[n].all = 1; } });
    var m2 = /唸 ?([^ ？?]+)[？?]?$/.exec(r.ask); if (!M.one) A.forEach(function (x, n) { x.t.forEach(function (w, j) { if (M.one || low(w[0]) !== a || m2 && w[1] !== m2[1]) return; M.L[n].k[j] = 1; M.one = 1; }); });
    if (M.one) return M;
    c = a.replace(/[ _＿]+$/, '').split(' '); if (/^\d+$/.test(a) && NUM[+a]) c = [NUM[+a]];
    A.forEach(function (x, n) { if (M.one) return; var all = x.t.map(function (w) { return low(w[0]); }); for (j = 0; j < all.length; j++) for (i = 1; j + i <= all.length && i <= c.length; i++) if (all.slice(j, j + i).join(' ') === c.join(' ')) { while (i--) M.L[n].k[j + i] = 1; M.one = 1; return; } });
    if (M.one) return M;
    /* 一格裡的一個字、幾個字母（She ＝ She’s 的前面；字首、字尾） */
    w = A.length === 1 && A[0].t.length === 1 ? A[0].t[0][0] : ''; f = c.join(' ');
    if (w && /開頭|字首|第一個/.test(r.ask)) { f = /^([a-z])\1$/.test(a) ? a.charAt(0) : a; if (w.toLowerCase().indexOf(f) === 0) { M.L[0].k[0] = [0, f.length]; M.one = M.ltr = 1; return M; } }
    if (w && /字尾|最後/.test(r.ask) && w.toLowerCase().slice(-f.length) === f) { M.L[0].k[0] = [w.length - f.length, w.length]; M.one = M.ltr = 1; return M; }
    A.forEach(function (x, n) { x.t.forEach(function (w, j) { if (M.one || !f) return; var l = w[0].toLowerCase(), p = -1, ok; while ((p = l.indexOf(f, p + 1)) >= 0) { ok = f.length < 3 && x.t.length === 1 && A.length === 1 && l.indexOf(' ') < 0 || (/^’/.test(f) || !/[a-z]/.test(l.charAt(p - 1))) && !/[a-z]/.test(l.charAt(p + f.length)); if (ok) { M.L[n].k[j] = [p, p + f.length]; M.one = 1; if (x.t.length === 1 && A.length === 1) M.ltr = 1; return; } } }); });
    if (!M.one) M.tile = 1; return M;
  };
  TP.u = { nz: nz, tx: tx, nosp: nosp, spz: spz, path: path, pairs: pairs, split: split, align: align, okWord: okWord, low: low, zh1: zh1 };
})();
