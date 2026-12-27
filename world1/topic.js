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
  /* 整句中文：詞和詞空一格（老師第三十八次）。已經空好的照舊；沒有空的，用全站的詞表 ＋ 這一題自己的詞 */
  function spz(z, ag) {
    z = nz(z); if (new RegExp('[' + HAN + '] [' + HAN + ']').test(z)) return z; var D = {}, mx = 1, add = function (w) { if (w.length > 1) { D[w] = 1; mx = Math.max(mx, w.length); } };
    (window.ZSPW || []).forEach(add); (ag || []).forEach(function (a) { String(a[1] || '').split(new RegExp('[^' + HAN + ']+')).forEach(add); });
    return z.replace(new RegExp('[' + HAN + ']+', 'g'), function (r) { var out = [], i = 0, k, hit; while (i < r.length) { hit = 1; for (k = Math.min(mx, r.length - i); k > 1; k--) if (D[r.substr(i, k)]) { hit = k; break; } out.push(r.substr(i, hit)); i += hit; } return out.join(' '); });
  }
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

  function item(d, q) {
    var k = d.g + '_' + d.k, ot = (q.ot && q.ot.length ? q.ot : q.o).map(nz), a0 = nz(q.dg ? '' : ot[0]), ask = tx((/<div class="vask">([\s\S]*?)<\/div>/.exec(q.t) || [])[1] || ''), m = mode(k, q, ask, a0), r = { i: q.i, k: k, f: q.f || '', m: m, ask: nosp(ask), en: nz(q.ae), z: spz(q.az, q.ag) }, g, t, T, i;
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
    r.q = r.ls ? two ? [r.al[0].a, r.al[1].a] : [aud(q.au, q.ae)] : [];                       /* 一開始要唸的 */
    if (!r.a) r.a = aud(q.au, q.ae); if (r.ls && dl && r.al[1] && r.al[1].a) r.a = r.al[1].a;   /* 答對以後要唸的 */
    r.lb = label(r); return r;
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
  TP.u = { nz: nz, tx: tx, nosp: nosp, spz: spz, path: path, pairs: pairs, split: split, align: align, okWord: okWord, low: low, zh1: zh1 };
})();
