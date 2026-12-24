/* vs/f2vs.js — 🏁 期末〔新版〕三、四年級各 5 個主題 ➜ ⚔️ 左右對戰的題目（2026-12-25 第一百五十次；規格 vs/CLAUDE.md 最上面）
 * 這個檔沒有題目：題目在加密的 g3mid/fin2enc.js、fin2enc4.js，老師在 ⚡ 現場任務開始，平板才拿得到鑰匙。
 * F2VS(解開的題庫 B, 主題 'a'～'e'｜'*' 全部, 'g3mid 資料夾', 圖) ➜ { k, nm, bag 出題的比例, css, qs }；F2VS.bank(…) ➜ 老師看板、大螢幕錯題分析用的題庫 { name, qs, ix }。
 * 第幾題 i（成績記這個，固定，不可以改）：
 *   一般 ＝ 題庫的 id；三、四年級 D 大題（聽 4 個排順序 ➜ 一個一個聽、4 張圖選 1）＝ 300 ＋ 第幾組 ✕ 4 ＋ 第幾個；四年級 F 大題（一句兩格）＝ 600 ＋ 第幾句 ✕ 2 ＋ 第幾格。
 * 選項只有正確的英文；拼字題的選項只放「缺的那幾個字母」，不放拼錯的整個字。只寫 ES5（iPad iOS 14）。 */
var F2VS = (function () {
  var NO = '①②③④⑤', TN = { a: 0, b: 1, c: 2, d: 3, e: 4 };
  var RG = { 3: ['A～C 大題', 'A～D 大題', 'A～F 大題', '整張 A～H', 'E～H 大題（閱讀）'], 4: ['A～C 大題', 'A～E 大題', 'A～F 大題', '整張 A～H', 'F～H 大題（閱讀）'] };
  /* 三年級每一大題出幾成（跟一人一台的 25 題一樣；四年級的在加密題庫裡 NSEC）*/
  var SEC3 = { a: [['A', 8], ['B', 8], ['C', 9]], b: [['A', 4], ['B', 4], ['C', 5], ['D', 12]], c: [['A', 2], ['B', 2], ['C', 3], ['D', 6], ['E', 6], ['F', 6]], d: [['A', 2], ['B', 2], ['C', 3], ['D', 6], ['E', 3], ['F', 3], ['G', 3], ['H', 3]], e: [['E', 7], ['F', 6], ['G', 6], ['H', 6]] };
  /* 一題最少幾秒（老師選的比較短也一樣）：讀短文、看表格要比較久 */
  var TS3 = { A: 0, B: 0, C: 0, D: 0, E: 20, F: 15, G: 40, H: 25 }, TS4 = { A: 15, B: 0, C: 0, D: 0, E: 25, F: 20, G: 20, H: 35 };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var ap = function (s) { return String(s == null ? '' : s).replace(/'/g, '’'); };
  var nk = function (s) { return String(s).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase(); };
  var N = function (s) { return String(s).replace(/[’‘]/g, "'").replace(/\s+/g, ''); };
  var BL = '<u class="vbl"></u>', SAY = '<div class="vlsn">🔊 🔊</div>', ask = function (t) { return '<div class="vask">' + t + '</div>'; };
  var SAME = '<span class="f2sd">⭕ <b>Same</b></span>', DIFF = '<span class="f2sd">❌ <b>Different</b></span>';
  /* 老師看板的圖 ➜ 看得懂的字 */
  var AZ = { tall: '高的', short: '矮的', strong: '強壯的', thin: '瘦的', tired: '疲累的', angry: '生氣的', happy: '快樂的', sad: '難過的' };
  var RM = { bed: '臥室', bath: '浴室', kit: '廚房', din: '飯廳', liv: '客廳' }, PT = { dog: '狗', cat: '貓', bird: '鳥', fish: '魚', rabbit: '兔子', turtle: '烏龜', pig: '豬' }, CZ = { orange: '橘色', black: '黑色', white: '白色', brown: '棕色', blue: '藍色', yellow: '黃色', red: '紅色', green: '綠色', gray: '灰色' };
  /* 圖的中文、缺字母怎麼切、片語：跟題目有關 ➜ 放在加密的題庫裡（B.VS），這個檔不可以寫 */
  var EX = {}, CH = {}, CAT = {}, CWZ = {}, PX = null;
  function pz(k) { k = String(k); var m = /^([a-z]+)([BG])$/.exec(k); if (m && AZ[m[1]]) return AZ[m[1]] + (m[2] === 'B' ? '男生' : '女生'); m = /^([A-Za-z]+?)([BG])?$/.exec(k); if (m && EX[m[1]]) return EX[m[1]] + (m[2] ? (m[2] === 'B' ? '（男生）' : '（女生）') : '');
    var a = k.split('_'); return a[0] === 'r' ? RM[a[1]] || k : a[0] === 't' ? RM[a[1]] + '（一家人）' : a[0] === 'hh' ? PT[a[1]] + '＋' + PT[a[2]] : a[0] === 'c' ? CZ[a[2]] + '的' + PT[a[1]] : PT[a[1]] || k; }
  var VO = /[aeiou]/;

  function make(B, th, base, art) {
    var V = B.VS || {}; EX = V.EX || {}; CH = V.CH || {}; CAT = V.CAT || {}; CWZ = V.CWZ || {}; PX = V.PX ? new RegExp(V.PX, 'g') : null;
    var g4 = B.gr === 4, g = g4 ? 4 : 3, AU = B.AU || {}, E = B.ERR || {}, P = B.P || [], TB = B.T || [], W = B.W || {}, A = {}, k, out = [], ad = g4 ? 'f4/' : 'f2/';
    for (k in (art || {})) A[k] = art[k]; for (k in (B.ART || {})) A[k] = B.ART[k];
    var SX = g4 ? B.NSEC : SEC3, sec = th === '*' ? [] : SX[th] || SX.a, on = {}; sec.forEach(function (s) { on[s[0]] = 1; });
    function pic(x) { return '<span class="f2pc">' + (A[x] || '') + '</span>'; }
    function au(v, t) { var y = nk(t), c = AU[(v === 'm' ? 'm:' : '') + y] || AU['m:' + y] || AU[y]; return c ? [base + 'audio/' + ad + c[0], +c[1] || 1.2] : null; }
    function sa(x) { return x[2] ? [base + x[2], .95] : au(x[0], x[1]); }
    function sl(q) { return (q.sl || []).map(sa).filter(Boolean); }
    /* 舌頭、嘴唇、喉嚨這種嘴型句子不寫（老師第七十七次、第七十八次：刪）*/
    function err(q, n) { var t = (q.e || [])[n] ? E[q.e[n]] || '' : ''; return /舌|唇|牙|嘴|喉|吹氣|震動/.test(t) ? '' : t; }
    /* 開頭的音是哪幾個字母（標出來）*/
    function f1(w) { return [0, /^(sh|ch|th|ph|wh)/i.test(w) ? 2 : 1]; }
    /* 兩個字哪裡不一樣（標出來）；off ＝ 前面的 👀、🎧 佔幾格 */
    function df(a, b, off) { var i = 0, j = 0, n = Math.min(a.length, b.length); while (i < n && a.charAt(i) === b.charAt(i)) i++; while (j < n - i && a.charAt(a.length - 1 - j) === b.charAt(b.length - 1 - j)) j++; return [off + i, off + a.length - j]; }
    /* 整題的逐字中文 ➜ 一句一行（照每一句的字數切）；Are you…? 的 ? 下面寫「嗎」*/
    function cut(ag, L) { var o = [], i = 0; L.forEach(function (s) { var w = N(s), x = '', t = []; while (i < ag.length && x.length < w.length) { x += N(ag[i][0]); t.push([ap(ag[i][0]), ag[i][1] || '']); i++; } if (x !== w) make.bad.push(s + ' ≠ ' + x);
        var z = t[t.length - 1]; if (z && /^(Are|Is|Am)\b/.test(s) && /\?$/.test(z[0])) { z[0] = z[0].slice(0, -1); t.push(['?', '嗎', 1]); } o.push(t); }); return o; }
    function lines(q, S) { var C = cut(q.ag, S.map(function (x) { return x[1]; })); return S.map(function (x, i) { return { au: au(x[0], x[1]), t: C[i] }; }); }
    function add(q, o) { if (th !== '*' && !on[q.sec]) return; o.f = q.sec; o.g = q.fam; o.s = q.sec; if (o.i == null) o.i = q.id; var ts = (g4 ? TS4 : TS3)[q.sec]; if (ts) o.ts = ts; o.az = o.az != null ? o.az : q.zh || ''; o.ae = o.ae || q.en || ''; o.ag = o.ag || [].concat.apply([], o.gl.map(function (l) { return l.t.map(function (x) { return [x[0], x[1]]; }); }));
      o.h = o.h || o.o.map(function (x, j) { return j ? o.why || '' : ''; }); delete o.why; if (!o.ot) o.ot = o.o.slice(); if (!o.au && o.ls) o.au = sl(q); if (!o.au && o.gl[0] && o.gl[0].au) o.au = o.gl[0].au; o.t = '<div class="f2q f2q' + q.sec + '">' + o.t + '</div>'; out.push(o); }
    function dlg(L) { return '<div class="vdl">' + L.map(function (l) { return '<div>' + (l[0] ? '<b class="f2nm">' + esc(l[0]) + ':</b>' : '') + '<span>' + esc(ap(l[1])).replace(/_{2,}/g, BL) + '</span></div>'; }).join('') + '</div>'; }
    var nD = 0, nF = 0;
    B.Q.forEach(function (q) { var s = q.sec, S = q.say || [];
      /* 一個一個聽 ➜ 4 張圖選 1（考卷：聽 4 個排順序）*/
      if (s === 'D') { var d = nD++; q.ln.forEach(function (l, j) { var ks = [l.k].concat(q.ln.filter(function (y, m) { return m !== j; }).map(function (y) { return y.k; })), t = 0, i; for (i = 0; i < j; i++) t += toksN(q.ln[i]); var n = toksN(l), ag = q.ag.slice(t, t + n), qq = { ag: ag };
          add(q, { i: 300 + d * 4 + j, t: ask('🎧 聽 ➜ 選<b>對的圖</b>') + SAY, o: ks.map(pic), ot: ks.map(pz), ls: 1, pk: 'f2p', pma: [], gl: lines(qq, l.say), ag: ag, az: l.z, ae: l.say.map(function (x) { return x[1]; }).join(' '), au: l.say.map(sa).filter(Boolean), why: E.kw && !g4 ? E.kw : '' }); }); return; }
      if (s === 'C') { add(q, { t: ask('🎧 聽 ➜ 選<b>對的圖</b>') + SAY, o: q.o.map(pic), ot: q.o.map(pz), ls: 1, pk: q.o.length === 2 ? 'f2p f2p2' : 'f2p', pma: [], gl: lines(q, S), why: err(q, 0) }); return; }
      if (!g4) {
        if (s === 'A') { add(q, { t: ask('🎧 聽 ➜ 選<b>第一個字母</b>') + SAY, o: q.o.map(esc), ls: 1, pk: 'f2l', ra: 1, pma: ['dragon', 'balloon'], gl: [{ au: sa(q.sl[0]), t: [[q.w, (q.ag[0] || [])[1] || '', 0, f1(q.w)]] }], az: '', ae: q.w, why: err(q, 0) }); return; }
        if (s === 'B') { add(q, { t: ask('🎧 聽兩個字 ➜ <b>開頭的音</b>一樣嗎？') + SAY, o: q.o.map(function (x) { return x === 'same' ? SAME : DIFF; }), ot: q.o.map(function (x) { return x === 'same' ? '⭕ Same 一樣' : '❌ Different 不一樣'; }), ls: 1, pk: 'f2s', ra: 1, pma: [], nk: 1, gl: [{ au: sa(q.sl[0]), t: [[q.a, q.ag[0][1], 0, f1(q.a)]] }, { au: sa(q.sl[1]), t: [[q.b, q.ag[1][1], 0, f1(q.b)]] }], az: '', ae: q.a + ' / ' + q.b, why: err(q, 0) }); return; }
        if (s === 'E') { add(q, { t: dlg(q.ln), o: q.o.map(function (x) { return esc(ap(x)); }), ot: q.o.map(ap), pk: 'f2t', pma: ['dragon', 'balloon'], gl: lines(q, S), h: ['', err(q, 0), err(q, 1)] }); return; }
        if (s === 'F') { var M = [], w = q.w, i, C = [], good, mk = function (a) { return M.length === 2 && M[1] - M[0] > 1 ? a[0] + ' … ' + a[1] : a.join(''); }; for (i = 0; i < w.length; i++) if (q.m.charAt(i) === '_') M.push(i); var R = M.map(function (p) { return w.charAt(p); }); good = mk(R);
          var X = q.x || [], put = function (p, c) { var a = R.slice(); a[p] = c; return a; }, CA = {}, push = function (a) { var v = mk(a); if (v !== good && C.indexOf(v) < 0) { C.push(v); CA[v] = a; } },
            /* 說明照「選錯的是哪一個字母」：子音選錯不可以寫成母音選錯 */
            tip = function (v) { var a = CA[v], d = 0, t = err(q, 0); while (d < R.length - 1 && a[d] === R[d]) d++; return (q.e || [])[0] === 'vw' && !VO.test(R[d]) ? '子音字母選錯：慢慢唸，聽' + (M[d] === 0 ? '開頭' : M[d] === w.length - 1 ? '最後' : '中間') + '的聲音' : t; };
          X.forEach(function (c) { var p = -1; R.forEach(function (r, j) { if (p < 0 && VO.test(r) === VO.test(c) && r !== c) p = j; }); if (p < 0) p = R[0] === c ? 1 : 0; push(put(p, c)); });
          if (C.length < 3 && X.length > 1) push([X[0], X[1]]); if (C.length < 3) X.forEach(function (c) { R.forEach(function (r, j) { if (C.length < 3) push(put(j, c)); }); });
          C = C.slice(0, 3); var bx = '<span class="f2w">' + w.split('').map(function (c, j) { return M.indexOf(j) >= 0 ? '<u class="f2b"></u>' : esc(c); }).join('') + '</span>';
          add(q, { t: ask('✏️ 看圖 ➜ 缺哪幾個<b>字母</b>？') + '<div class="f2row">' + pic(q.k) + '<div>' + bx + '<div class="f2z keepsp">' + esc(q.zw) + '</div></div></div>', o: [good].concat(C).map(esc), pk: 'f2l', ra: 1, pma: ['dragon', 'balloon'], gl: [{ au: sa(q.sl[0]), t: [[w, q.zw]] }], az: '', ae: w, h: [''].concat(C.map(tip)) }); return; }
        if (s === 'G') { var p = P[q.p], ev = p.ln[q.ev], QQ = '</div><div class="vqq f2qq">' + esc(ap(q.q)).replace(/_{2,}/g, BL) + '</div>', TT = '<div class="f2pt">' + p.ic + ' ' + esc(ap(p.t)) + '</div>', LR = function (I) { return I.map(function (j, m) { var l = p.ln[j], same = m && p.ln[I[m - 1]][0] === l[0]; return '<div>' + (same ? '' : '<b class="f2nm">' + esc(l[0]) + ':</b>') + '<span>' + esc(ap(l[1])) + '</span></div>'; }).join(''); };
          add(q, { t: '<div class="f2ps">' + TT + LR(p.ln.map(function (x, j) { return j; })) + QQ, rt: '<div class="f2ps f2ps2">' + LR(keyL(p.ln, q)) + QQ,
            o: q.o.map(function (x) { return esc(ap(x)); }), ot: q.o.map(ap), pk: 'f2t', pma: [], gl: [{ au: au('', q.en), t: cut(q.ag, [q.en])[0] }], h: ['', 1, 1].map(function (x) { return x ? (ev ? '看' + ev[0] + '說的：' + ap(ev[1]) : err(q, 0)) : ''; }) }); return; }
        if (s === 'H') { var Z = TB[q.p]; add(q, { t: '<table class="f2tb"><tr>' + Z.h.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' + Z.r.map(function (r) { return '<tr><td><b class="f2nm">' + esc(r[0]) + '</b></td>' + r.slice(2).map(function (c) { return '<td>' + (/^#/.test(c) ? '<b class="f2n">' + c.slice(1) + '</b>' : pic(A[c + r[1]] ? c + r[1] : c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table><div class="vqq f2qq">' + esc(ap(q.q)).replace(/_{2,}/g, BL) + '</div>',
            o: q.o.map(function (x) { return esc(ap(x)); }), ot: q.o.map(ap), pk: 'f2t', pma: [], gl: [{ au: au('', q.en), t: cut(q.ag, [q.en])[0] }], h: ['', 1, 1].map(function (x) { return x ? '找' + Z.r[q.r][0] + '那一行' : ''; }) }); return; }
      } else {
        if (s === 'A') { var L = q.ln.map(function (l) { return l.t; }), PM = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], wr = PM.slice(1), r0 = q.id % 5, pk3 = [wr[r0], wr[(r0 + 2) % 5], wr[(r0 + 3) % 5]], sq = function (o) { return o.map(function (x) { return L[x]; }); };
          var OO = [PM[0]].concat(pk3).map(sq); add(q, { t: ask('🎧 聽 3 個字 ➜ 選<b>對的順序</b>') + SAY, o: OO.map(function (x) { return '<span class="f2o3">' + x.map(function (y, j) { return '<span class="f2oi"><i>' + NO.charAt(j) + '</i> ' + esc(y) + '</span>'; }).join('') + '</span>'; }), ot: OO.map(function (x) { return x.join(' ➜ '); }), ls: 1, pk: 'f2o', pma: [], gl: q.ln.map(function (l, j) { return { au: sa(l.say[0]), t: [[NO.charAt(j) + ' ' + l.t, l.z]] }; }), az: '', ae: L.join(', '), why: err(q, 0), nk: 1, sq: 1 }); return; }
        if (s === 'B') { var zz = {}; q.ag.forEach(function (x) { zz[nk(x[0])] = x[1]; }); add(q, { t: ask('👀 看到的字、🎧 聽到的字 ➜ <b>一樣嗎？</b>') + '<div class="vword f2see">' + esc(q.w) + '</div>' + SAY, o: q.o.map(function (x) { return x === 'same' ? SAME : DIFF; }), ot: q.o.map(function (x) { return x === 'same' ? '⭕ Same 一樣' : '❌ Different 不一樣'; }), ls: 1, pk: 'f2s', ra: 1, nk: 1, pma: [], au: [au('', q.a)].filter(Boolean),
            gl: q.same ? [{ au: au('', q.w), t: [[q.w, zz[nk(q.w)] || (W[q.w] || [''])[0]]] }] : [{ au: au('', q.w), t: [['👀 ' + q.w, zz[nk(q.w)] || (W[q.w] || [''])[0], 0, df(q.w, q.a, 3)]] }, { au: au('', q.a), t: [['🎧 ' + q.a, zz[nk(q.a)] || (W[q.a] || [''])[0], 0, df(q.a, q.w, 3)]] }], az: '', ae: q.same ? q.w : q.w + ' / ' + q.a, why: err(q, 0) }); return; }
        if (s === 'E') { add(q, { hw: q.want, t: ask('🎧 聽 ➜ 寫<b>第一個字母</b>（小寫）') + (B.NL && B.NL.E && B.NL.E.hl ? '<div class="f2hl">' + B.NL.E.hl.split('').map(function (c) { return '<b>' + c + '</b>'; }).join('') + '</div>' : '') + SAY, o: [esc(q.want), '❌'], ot: [q.want, '❌ 寫錯了'], ls: 1, gl: [{ au: sa(q.sl[0]), t: [[q.w, (q.ag[0] || [])[1] || '']] }], az: '', ae: q.w, why: err(q, 0) }); return; }
        if (s === 'F') { var fk = nF++; q.bl.forEach(function (bw, j) { var ot0 = q.bl[1 - j], tx = q.tx, ch = CH[bw], part = ch && (fk + j) % 2, hole = part ? '<span class="f2w">' + esc(ch[0]) + '<u class="f2b f2b' + ch[1].length + '"></u>' + esc(ch[2]) + '</span>' : BL, seg = j ? esc(ap(tx[0])) + esc(ot0) + esc(ap(tx[1])) + hole + esc(ap(tx[2])) : esc(ap(tx[0])) + hole + esc(ap(tx[1])) + esc(ot0) + esc(ap(tx[2]));
            var ca = CAT.room.indexOf(bw) >= 0 ? CAT.room : CAT.pet, oth = ca.filter(function (x) { return x !== bw; }), a0 = (q.id * 2 + j) % oth.length, ops = part ? [ch[1]].concat(ch[3]) : [bw, oth[a0], oth[(a0 + 1) % oth.length], oth[(a0 + 2) % oth.length]];
            add(q, { i: 600 + fk * 2 + j, t: ask(part ? '✏️ 看圖 ➜ 缺哪幾個<b>字母</b>？' : '👀 看圖 ➜ 選<b>對的字</b>') + '<div class="f2row">' + pic(q.k) + '<div class="f2sn">' + seg.replace(/\. /, '.<br>') + '</div></div>', o: ops.map(esc), pk: part ? 'f2l f2l3' : 'f2t', ra: part ? 1 : 0, pma: ['dragon', 'balloon'], gl: [{ au: sa(q.sl[0]), t: cut(q.ag, [q.en])[0].map(function (x) { return part && nk(x[0]).replace(/[.?!,]/g, '') === bw ? [x[0], x[1], 0, [ch[0].length, ch[0].length + ch[1].length]] : x; }) }], why: part ? bw + ' ＝ ' + CWZ[bw] : err(q, 0) }); }); return; }
        if (s === 'G') { add(q, { t: (q.k ? '<div class="vpic">' + pic(q.k) + '</div>' : '') + dlg(q.ln), o: q.o.map(function (x) { return esc(ap(x)); }), ot: q.o.map(ap), pk: 'f2t', pma: ['dragon', 'balloon'], gl: lines(q, S), h: ['', err(q, 0), err(q, 1)] }); return; }
        if (s === 'H') { add(q, { t: '<div class="f2ps">' + q.ln.map(function (l) { return '<div>' + esc(ap(l)) + '</div>'; }).join('') + '</div><div class="vqq f2qq">' + esc(ap(q.q)) + '</div>', o: q.o.map(pic), ot: q.o.map(pz), pk: 'f2p f2p3', pma: [], gl: lines({ ag: q.ag.slice(0, q.ag.length - toksC(q.q)) }, S), why: q.tip || '' }); return; }
      } });
    /* 短文的重點句：答案在哪一句＋兩個錯的選項在哪一句，最多 3 句（字太多 ＝ 2 句）、照原本的順序 */
    function keyL(L, q) { var I = q.ev != null && L[q.ev] ? [q.ev] : [], hit = function (o, l) { var a = nk(o).replace(/[.?!,]/g, ''); return nk(l[0]) === a || (' ' + nk(l[1]).replace(/[.?!,]/g, '') + ' ').indexOf(' ' + a + ' ') >= 0; }; (I.length ? q.o.slice(1) : q.o).forEach(function (o) { for (var j = 0; j < L.length && I.length < 3; j++) if (I.indexOf(j) < 0 && hit(o, L[j])) { I.push(j); break; } }); for (var j = 0; I.length < 2 && j < L.length; j++) if (I.indexOf(j) < 0) I.push(j); if (I.length > 2 && I.reduce(function (a, j) { return a + String(L[j][1]).split(' ').length; }, 0) > 17) I.pop(); return I.sort(function (a, b) { return a - b; }); }
    function toksN(l) { return l.say.reduce(function (a, x) { return a + toksC(x[1]); }, 0); }
    /* 一句有幾格逐字中文（縮寫拆兩格；living room 這種片語一格）*/
    function toksC(s) { var n = 0; nk(s).replace(PX || /look at/g, function (x) { return B.PH || x === 'look at' ? x.replace(/ /g, '_') : x; }).split(' ').forEach(function (w) { n += /^[a-z]+'(s|m|re)[.,?!]*$/.test(w) && !/^let's/.test(w) ? 2 : 1; }); return n; }
    var zx = {}; B.Q.forEach(function (q) { (q.ag || []).forEach(function (x) { var w = nk(x[0]).replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, ''), z = String(x[1] || '').replace(/[。？！，]/g, ''); w = w.replace(/-/g, ' ').replace(/[.?!,]/g, ''); if (w && z && !zx[w]) zx[w] = z; }); }); for (k in W) if (W[k] && W[k][0] && !zx[nk(k)]) zx[nk(k)] = W[k][0];
    var bag = []; sec.forEach(function (x) { for (var i = 0; i < x[1]; i++) bag.push(x[0]); });
    return { k: 'f2' + th, nm: make.nm(g, th), bag: bag, mix: 1, zx: zx, css: CSS + (typeof window !== 'undefined' && (window.F2ARTCSS || '') + (window.F2HWCSS || '') || ''), qs: out };
  }
  make.bad = [];
  make.nm = function (g, th) { var t = TN[th] || 0; return '🏁 期末主題' + NO.charAt(t) + ' 考卷 ' + RG[g][t]; };
  /* 老師看板、大螢幕錯題分析：同一批題目，題號 ＝ ix */
  make.bank = function (B, base) { var D = make(B, '*', base, {}), g4 = B.gr === 4, T = function (h) { return String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<u class="(vbl|f2b[^"]*)"><\/u>/g, '＿＿').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/🔊 🔊/g, '').replace(/\s+/g, ' ').trim(); };
    return { name: '⚔️ 左右對戰｜🏁 ' + (g4 ? '四' : '三') + '年級 期末〔新版〕', ix: D.qs.map(function (q) { return q.i; }), qs: D.qs.map(function (q) { return { k: 'g', kn: '⚔️ 左右對戰｜🏁 期末〔新版〕', q: T(q.t) + (q.ls && !q.hw ? '（聽到：' + ap(q.ae) + '）' : ''), o: q.ot.map(T), h: q.h.filter(Boolean)[0] || '', ae: ap(q.ae), ag: q.ag, az: q.az, au: (q.au && q.au[0] && q.au[0].push ? q.au.map(function (x) { return x[0]; }) : q.au ? [q.au[0]] : []).join('|') }; }) }; };
  /* 樣式（全部 f2 開頭，不跟別的撞名）*/
  var CSS = '.f2q{width:100%}.vo.f2l .vb{font-size:clamp(46px,9vh,92px);padding:4px 8px;text-align:center;line-height:1.05}.vo.f2l3 .vb{font-size:clamp(38px,7vh,70px)}.vo.f2s .vb{text-align:center;padding:8px}.vo.f2l .vb em,.vo.f2s .vb em,.vo.f2p .vb em{top:8px;left:8px;transform:none;z-index:1}' +
    '.f2sd{font-size:clamp(34px,6vh,60px);display:inline-flex;flex-direction:column;align-items:center;line-height:1.1}.f2sd b{font-size:.62em}.vh.fb .f2sd{flex-direction:row;gap:.3em;font-size:1em}.vh.fb .f2sd b{font-size:1em}' +
    '.vo.f2p .vb{padding:6px;display:flex;align-items:center;justify-content:center;background:#fff}.vo.f2p .vb:nth-child(n){background:#fff;border:5px solid #E21B3C}.vo.f2p .vb:nth-child(2){border-color:#1368CE}.vo.f2p .vb:nth-child(3){border-color:#D89E00}.vo.f2p .vb:nth-child(4){border-color:#26890C}.vo.f2p .vb em{background:#1B1640;color:#fff}.vo.f2p .f2pc{width:100%;height:100%;display:flex;align-items:center;justify-content:center;min-height:0}.vo.f2p .f2pc svg{width:100%;height:100%;max-height:26vh}.vo.f2p3{grid-template-columns:1fr 1fr 1fr}.vo.f2p3 .f2pc svg{max-height:19vh}.vo.f2p .vb.lock{background:#5A5A7A!important}' +
    '.vo.f2t{grid-template-columns:1fr;grid-auto-rows:1fr}.vo.f2t .vb{min-height:60px;font-size:clamp(22px,3.5vh,38px)}.vo.f2o{grid-template-columns:1fr;grid-auto-rows:1fr}.vo.f2o .vb{min-height:56px;font-size:clamp(22px,3.4vh,34px)}.f2o3{display:inline-flex;flex-wrap:wrap;gap:0 .9em}.f2oi{white-space:nowrap}.f2o3 i{font-style:normal;font-size:.62em;opacity:.85}' +
    '.f2row{display:flex;align-items:center;justify-content:center;gap:clamp(8px,1.4vw,18px)}.f2row .f2pc svg,.vpic .f2pc svg{height:clamp(96px,18vh,190px);width:auto;border-radius:12px;display:block}.vh.pm .f2row .f2pc svg,.vh.pm .vpic .f2pc svg{height:clamp(60px,10.5vh,120px)}.vh.pm .f2sn{line-height:1.3}.f2sn{text-align:left;font-size:clamp(19px,2.9vh,30px);line-height:1.5}.f2w{letter-spacing:.06em;font-weight:900;font-size:1.5em;white-space:nowrap}.f2sn .f2w{font-size:1.05em}.vq u.f2b{display:inline-block;min-width:.82em;width:.82em;height:1.02em;border:3px dashed #E0245E;border-radius:.16em;margin:0 .05em;vertical-align:-.16em}.vq u.f2b2{width:1.5em}.vq u.f2b3{width:2.1em}.f2z{font-family:system-ui,"PingFang TC",sans-serif;font-size:clamp(20px,2.8vh,30px);color:#5B4BB7;font-weight:900}' +
    '.f2see{font-size:clamp(44px,8vh,80px);line-height:1.1}.f2hl{display:flex;justify-content:center;gap:10px}.f2hl b{border:3px solid #7C5CFF;border-radius:12px;padding:0 12px;font-size:clamp(22px,3.4vh,34px)}' +
    '.f2ps{text-align:left;font-size:clamp(17px,2.55vh,27px);line-height:1.28;background:#F4F1FF;border-radius:14px;padding:6px 12px}.f2pt{text-align:center;font-weight:900;color:#5B4BB7}.f2nm{color:#0B5FA8;margin-right:.35em}.f2ps2{font-size:clamp(18px,2.7vh,28px)}.f2ps2>div{margin-bottom:2px}.f2ps2 .f2nm{vertical-align:top}.vgl .w b .f2h{color:#D1123F;text-decoration:underline;text-decoration-thickness:.09em;text-underline-offset:.12em}.f2qq{margin-top:6px;font-size:clamp(20px,3vh,32px)}' +
    '.f2tb{width:100%;border-collapse:separate;border-spacing:4px;font-size:clamp(19px,2.7vh,28px)}.f2tb th{background:#5B4BB7;color:#fff;border-radius:10px;padding:2px 6px}.f2tb td{background:#F4F1FF;border-radius:10px;text-align:center;padding:2px 6px}.f2tb .f2pc svg{height:clamp(44px,6.9vh,88px);width:auto;display:block;margin:0 auto}.f2n{font-size:clamp(30px,5vh,54px)}' +
    '@media (orientation:portrait){.f2row{flex-direction:column;gap:4px}.f2sn{text-align:center}.f2row .f2pc svg,.vpic .f2pc svg{height:clamp(90px,12.5vh,170px)}.vh.pm .f2row .f2pc svg,.vh.pm .vpic .f2pc svg{height:clamp(80px,9.5vh,130px)}.f2hl{gap:4px}.f2hl b{padding:0 7px;font-size:22px}.f2ps{font-size:clamp(17px,1.9vh,24px)}.vo.f2t .vb,.vo.f2o .vb{font-size:clamp(20px,2.6vh,34px);padding-left:44px}.vo.f2l .vb{font-size:clamp(38px,5.4vh,72px);padding:4px 2px}.vo.f2l3 .vb{font-size:clamp(34px,5vh,60px)}.f2tb{font-size:clamp(17px,1.9vh,24px);border-spacing:2px}.f2tb td,.f2tb th{padding:2px 3px}.f2tb .f2pc svg{height:clamp(40px,5vh,80px)}.f2sd{font-size:clamp(28px,4vh,48px)}.vo.f2p3{grid-template-columns:1fr;grid-template-rows:repeat(3,1fr)}.vo.f2p3 .f2pc svg{max-height:16vh}.vo.f2p2{grid-template-columns:1fr;grid-template-rows:1fr 1fr}}' +
    '.vh.fb .vanp .f2pc svg{height:clamp(84px,16vh,170px)!important;width:auto}.vh.fb .vme s .f2pc svg{height:clamp(56px,9vh,96px);width:auto;border-radius:10px;filter:grayscale(.55) brightness(.8)}.vh.fb.t2 .vanp .f2pc svg{height:clamp(54px,9vh,90px)!important}';
  return make;
})();
if (typeof module !== 'undefined' && module.exports) module.exports = F2VS;
