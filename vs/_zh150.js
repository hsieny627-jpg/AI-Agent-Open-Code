/* vs/_zh150.js — 左右對戰「再做一次類似題」：題目每一個英文字正下方一定有中文
 * 2026-12-24 第一百五十次 第 10 點（老師）：「按下去之後，題目的每一個英文單字正下方呈現中文意思。目的是幫助低成就學生、沒有把握的學生…」
 * 2026-12-25 老師更正：「題目必須強制呈現：每一個英文單字正下方，呈現那一個英文單字的中文意思。因此，請刪除：呈現[中文]的切換按鈕」
 * ➜ 🔁 再挑戰（剛剛錯的句型）、🔁 上次錯的類似題 ＝ 中文一直都在，沒有按鈕。每一題都要有（查不到 ＝ 量測失敗，補下面的 W、P）。
 * 中文先用這一題自己的逐字中文（ag／gl，老師審過的），題目裡多出來的字才查下面兩張表（只放意思固定的字）。
 * 空格（＿＿）不寫中文；片語少一個字（help ＿＿ ＝ 自便、How ＿＿ ＝ 幾歲）＝ 那個字和空格一起放中文。選項不放。
 * 只用 iOS 14 看得懂的寫法。 */
var VSZH = (function () {
  /* 兩個字以上、合起來才是一個意思 */
  var P = { "don't be": '別', 'how old': '幾歲', 'years old': '歲', 'year old': '歲', 'living room': '客廳', 'dining room': '飯廳', 'good morning': '早安', 'good afternoon': '午安', 'thank you': '謝謝', 'help yourself': '自便', 'come in': '進來', 'trick or treat': '不給糖就搗蛋', 'magic tricks': '魔術', 'trick or treating': '要糖果', 'potato chips': '洋芋片', 'instant noodles': '泡麵', 'ice cream': '冰淇淋', 'video games': '電動', 'mobile games': '手遊', 'mario kart': '瑪利歐賽車', 'pokémon cards': '寶可夢卡', 'pokemon cards': '寶可夢卡', 'yo yo': '溜溜球', 'amusement park': '遊樂園' };
  var W = {}, add = function (t) { t.split('|').forEach(function (x) { var i = x.indexOf('='); W[x.slice(0, i)] = x.slice(i + 1); }); };
  add('oh=噢|i=我|you=你|he=他|she=她|it=它|we=我們|they=他們|my=我的|your=你的|his=他的|her=她的|am=是|is=是|are=是|what=什麼|who=誰|where=哪裡|name=名字|in=在|not=不是|yes=是的|no=不|have=有|like=喜歡|likes=喜歡|can=會|please=請|hi=嗨|hello=哈囉|to=|which=哪一個|question=問題|tea=茶|time=時間');
  add("don't=沒有|isn't=不是|aren't=不是|can't=不會|doesn't=沒有|let's=讓我們|how=如何|old=老的|years=年|year=年|this=這|him=他|go=去|play=玩|stay=待在|home=家|chat=聊天|ok=好|welcome=歡迎|help=幫忙|good=好|come=來|does=");
  add('bake=烤|collect=收集|listen=聽|whose=誰的|visit=去看|read=閱讀|ride=騎|speak=說|eat=吃|be=是|youtube=YouTube|switch=Switch|games=遊戲');
  add('kitchen=廚房|bathroom=浴室|bedroom=臥室|cat=貓|dog=狗|bird=鳥|fish=魚|rabbit=兔子|turtle=烏龜|pet=寵物|hamster=倉鼠');
  add('mom=媽媽|mother=媽媽|dad=爸爸|father=爸爸|brother=哥哥|sister=姊姊|grandma=奶奶|grandmother=奶奶|grandpa=爺爺|grandfather=爺爺|uncle=叔叔|aunt=阿姨|nephew=姪子|niece=姪女');
  add('doctor=醫生|nurse=護理師|teacher=老師|cook=廚師|farmer=農夫|student=學生|tall=高的|short=矮的|strong=強壯的|thin=瘦的|tired=疲累的|angry=生氣的|happy=快樂的|sad=難過的');
  /* Review 1（喜歡做的事）*/
  add('basketball=籃球|badminton=羽毛球|soccer=足球|baseball=棒球|dodgeball=躲避球|bike=腳踏車|camping=露營|piano=鋼琴|drums=鼓|guitar=吉他|taekwondo=跆拳道|english=英文|crafts=手工藝|outside=外面|tag=鬼抓人|videos=影片|tv=電視|minecraft=當個創世神|roblox=機器磚塊|beyblade=戰鬥陀螺|music=音樂|comics=漫畫|snacks=點心|toys=玩具|shopping=買東西|cakes=蛋糕|stickers=貼紙|code=程式|lego=樂高|grandparents=爺爺奶奶|friends=朋友|park=公園|with=和');
  add('one=一|two=二|three=三|four=四|five=五|six=六|seven=七|eight=八|nine=九|ten=十|eleven=十一|twelve=十二');
  var BE = { m: '是', s: '是', re: '是' }, ANI = /^(cat|dog|bird|rabbit|turtle|pet|hamster)$/, MAN = /^(doctor|nurse|teacher|cook|farmer|student)$/, ROOM = /^(kitchen|bathroom|bedroom|living|dining)$/;
  var nrm = function (t) { return String(t).replace(/’/g, "'").toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9'é]+$/g, ''); };
  /* 這一題自己的逐字中文：單字、片語、縮寫合起來（He ＋ ’s ＝ He’s 他是）*/
  function own(q) { var M = {}, L = q.gl ? [].concat.apply([], q.gl.map(function (l) { return l.t; })) : q.ag || [];
    for (var i = 0; i < L.length; i++) { var a = L[i]; if (!a || !a[0] || !/[A-Za-z]/.test(a[0])) continue; var w = String(a[0]), z = String(a[1] || ''); M[nrm(w)] = z;
      for (var j = i + 1; j < L.length && L[j] && /^['’]/.test(String(L[j][0] || '')); j++) { w += L[j][0]; z += L[j][1] || ''; M[nrm(w)] = z; } }
    /* 同一題裡，同一個字有兩種中文（a bird 一隻、a fish 一條）➜ 記住「這個字＋下一個字」，以前一律用最後一個 ＝ 「一條 鳥」*/
    for (var g = 0; g + 1 < L.length; g++) { var a1 = L[g], a2 = L[g + 1]; if (a1 && a2 && /[A-Za-z]/.test(a1[0] || '') && /^[A-Za-z]/.test(a2[0] || '') && M[nrm(a1[0])] !== String(a1[1] || '')) M['\u0002' + nrm(a1[0]) + ' ' + nrm(a2[0])] = String(a1[1] || ''); }
    return M; }
  /* 一個字的中文；undefined ＝ 查不到。first ＝ 句子的第一個字 */
  function zhOf(w, nx, M, first) { var k = nrm(w), n = nrm(nx || ''), z = Object.prototype.hasOwnProperty.call(M, k) && (M[k] || k === 'to' || k === 'the') ? M[k] : undefined;
    if (M['\u0002' + k + ' ' + n]) return M['\u0002' + k + ' ' + n].replace(/[。？！，]/g, '');
    if (/^['’](m|s|re)$/i.test(w)) return '是';
    if (k === 'do' && /^(you|they|we)$/.test(n)) return first ? '嗎' : '';   /* 問句開頭的 Do ＝ 嗎；What do you… 的 do 不翻；Yes, I do. 的 do ＝ 有 */
    if (k === 'does') return first ? '嗎' : '';
    if (k === 'the') return ROOM.test(n) ? '這間' : z !== undefined ? z : api.C && api.X && api.X.the ? api.X.the : /^(piano|drums|guitar|park)$/.test(n) ? '' : '這';
    if (k === 'a' || k === 'an') return z || (n === 'fish' ? '一條' : ANI.test(n) ? '一隻' : MAN.test(n) ? '一位' : '一個');
    if (z !== undefined) return z.replace(/[。？！，]/g, '');
    var m0 = api.C && api.X && /^([a-z]+)'(m|s|re)$/.exec(k); if (m0 && api.X[m0[1]] && !api.X[k]) return api.X[m0[1]] + BE[m0[2]];   /* 3D 闖關 25 題：It’s ＝ 牠是、Where’s ＝ 在哪裡是（跟一人一台同一份）*/
    if (api.X && Object.prototype.hasOwnProperty.call(api.X, k)) return api.X[k];   /* 期末主題：題庫自己的逐字中文（加密，平板上才有）*/
    if (Object.prototype.hasOwnProperty.call(W, k)) return W[k];
    if (/s$/.test(k) && Object.prototype.hasOwnProperty.call(W, k.slice(0, -1))) return W[k.slice(0, -1)];   /* doctors ＝ doctor */
    var m = /^([a-z]+)'(m|s|re)$/.exec(k); if (m) { if (M[m[1]]) return M[m[1]] + BE[m[2]]; if (W[m[1]]) return W[m[1]] + BE[m[2]]; if (/^[A-Z]/.test(w)) return String(w).split(/['’]/)[0] + ' 是'; }
    return undefined; }
  var NAME = /^(Ken|Alan|Wendy|Mike|Emma|Amy|Leo|Mia|Max|Coco|Nina|Rosa|Olivia|Vivian|Brian|Simon|Tina|Ben|Lily|Ricky|Anna|Tom|Kate|Eric|Cindy|Jason|Peter|Helen|David|Jenny|Sam|Lucy|Andy|Judy|Kevin|Nick|Zoe|Ella|Jack|Ruby|Oscar|Ivy|Iris|Owen|Hana|Luke|Lisa)$/;
  var SKIP = ['vask', 'vpic', 'vlsn', 'qic', 'vem', 'f2nm', 'f2pt', 'f2z', 'f2w'], hasC = function (e, L) { return e.classList && L.some(function (c) { return e.classList.contains(c); }); };
  var own_ = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  /* 片語（collect Pokémon cards ＝ 收集 寶可夢卡）拆成一個字一個字；段數對不上 ＝ 不拆 */
  function split(G, z) { var R = [], Z = String(z).replace(/[。？！，]/g, '').split(/\s+/), i = 0; while (i < G.length) { var ph = i + 1 < G.length && nrm(G[i].w) + ' ' + nrm(G[i + 1].w), k = ph && own_(P, ph) ? 2 : 1; R.push([k, /^(to|the)$/.test(nrm(G[i].w)) ? '' : null]); i += k; }
    if (R.filter(function (x) { return x[1] === null; }).length !== Z.length || R.length < 2) return null; R.forEach(function (x) { if (x[1] === null) x[1] = Z.shift(); }); return R; }
  /* 把 hs（一個或好幾個元素：上面的提示句、題目）裡的英文字包成〔字／中文〕兩層；回傳 false ＝ 有字查不到，什麼都不改（查不到的字在 VSZH.miss）*/
  /* 同一個字在不同句子裡的中文（期末題庫的 CX，跟 g3mid/_fin2ui.js zhAt 同一份）：一次問好幾個人的 you ＝ 你們、No＋東西 的 No ＝ 沒有 */
  function cxz(T, i, gap, tail) { var C = api.C; if (!C || T[i].bl) return; var K = [], at = 0, ap = 0, pu = function (s) { (String(s).match(/[.,?!]/g) || []).forEach(function (x) { K.push(x); }); },
      sp = function (w) { var m = /^([a-z]+)('(?:s|m|re))$/.exec(nrm(w)); return m ? [m[1], m[2]] : [nrm(w)]; };   /* 題庫的寫法 ＝ it 's time（縮寫拆開）*/
    for (var j = Math.max(0, i - 2); j < T.length && j <= i + 2; j++) { if (j > Math.max(0, i - 2)) pu(gap(T[j - 1], T[j])); if (j === i) at = K.length; if (T[j].bl) K.push('＿'); else { var y = sp(T[j].w); K.push.apply(K, y); if (j === i) ap = y.length - 1; } } if (j === T.length) pu(tail(T[j - 1]));
    var look = function (at) { var k = function (n) { return K[at + n] || ''; }, a = k(0), c = [k(-2) + ' ' + k(-1) + '>' + a + ' ' + k(1) + ' ' + k(2), a + ' ' + k(1) + ' ' + k(2), a + ' ' + k(1), k(-1) + '>' + a];
      for (var z = 0; z < 4; z++) { if (own_(C, c[z])) return C[c[z]]; var w = c[z].replace(/＿/g, '___'); /* 題庫把空格寫成 ___ */ if (own_(C, w)) return C[w]; } }, v = look(at), v2; if (v === undefined || !ap) return v; v2 = look(at + 1); return v + (v2 === undefined ? '是' : v2); }
  function mark(hs, q) { hs = [].concat(hs).filter(Boolean); api.miss = '';
    var M = own(q), LN = [[]], n = 0, d = document.createElement('div'); d.innerHTML = String((q.ot || q.o || [''])[0]); var ANS = (d.textContent.match(/[A-Za-z][A-Za-zé’']*/g) || []); if (ANS.length > 3 || /[\u4e00-\u9fff]/.test(d.textContent)) ANS = [];
    /* 一行一行收：文字、空格 */
    var brk = function () { if (LN[LN.length - 1].length) LN.push([]); };
    var walk = function (e) { for (var c = e.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3) { LN[LN.length - 1].push({ n: c }); continue; } if (c.nodeType !== 1) continue; var t = c.tagName.toLowerCase();
        if (t === 'br') { brk(); continue; } if (/^(svg|small|button)$/.test(t) || hasC(c, SKIP)) continue; if (t === 'u' || hasC(c, ['blk', 'vbl'])) { LN[LN.length - 1].push({ b: c }); continue; }
        if (t === 'b' && /^[AB]$/.test(c.textContent.trim())) continue; if (t === 'div' || t === 'p') { brk(); walk(c); brk(); } else walk(c); } };
    hs.forEach(function (h) { brk(); walk(h); });
    var JOB = [];
    for (var li = 0; li < LN.length; li++) { var L = LN[li], T = [];
      L.forEach(function (pc, pi) { if (pc.b) { (ANS.length ? ANS : ['\u0001']).forEach(function (w) { T.push({ w: w, p: pi, bl: 1 }); }); return; } var s = pc.n.nodeValue, re = /[A-Za-z][A-Za-zé’']*|['’](?:s|m|re)(?![A-Za-z])/g, m; while ((m = re.exec(s))) T.push({ w: m[0], p: pi, a: m.index, z: m.index + m[0].length }); });
      /* 兩個字中間的文字（有句點、逗號 ＝ 不是同一個片語）*/
      var gap = function (x, y) { if (x.p === y.p) return x.bl ? '' : L[x.p].n.nodeValue.slice(x.z, y.a); var g = x.bl ? '' : L[x.p].n.nodeValue.slice(x.z); for (var k = x.p + 1; k < y.p; k++) g += L[k].n ? L[k].n.nodeValue : ''; return g + (y.bl ? '' : L[y.p].n.nodeValue.slice(0, y.a)); };
      var tail = function (x) { var g = x.bl ? '' : L[x.p].n.nodeValue.slice(x.z); for (var k = x.p + 1; k < L.length; k++) g += L[k].n ? L[k].n.nodeValue : ''; return g; };
      for (var i = 0; i < T.length;) { var hit = null, cz = cxz(T, i, gap, tail); if (cz !== undefined) hit = [1, cz];
        for (var pass = 0; pass < 2 && !hit; pass++) { var z1 = undefined;
          if (pass) { if (T[i].bl) break; z1 = zhOf(T[i].w, T[i + 1] && !T[i + 1].bl && T[i + 1].w, M, !i || /[.?!]/.test(gap(T[i - 1], T[i]))); if (z1 !== undefined) break; }   /* 先查固定片語 ➜ 一個字一個字 ➜ 這一題自己的片語 */
          for (var len = 4; len > 1 && !hit; len--) { if (i + len > T.length) continue; var G = T.slice(i, i + len); if (G.every(function (x) { return x.bl; })) continue; var bad = false; for (var k = 1; k < len; k++) if (/[.?!,\u4e00-\u9fff]/.test(gap(G[k - 1], G[k]))) bad = true; if (bad) continue;
            var ph = G.map(function (x) { return nrm(x.w); }).join(' '), mix = G.some(function (x) { return x.bl; }), z = own_(P, ph) ? (own_(M, ph) && M[ph] || P[ph]) : (pass || mix) && own_(M, ph) && M[ph] ? M[ph] : !mix && api.X && own_(api.X, ph) ? api.X[ph] : undefined; if (z !== undefined) { hit = [len, z]; var U = split(G, z); if (pass && !mix && U) hit = [len, z, U]; } } }
        if (!hit) { if (T[i].bl) { i++; continue; } var w = T[i].w, z2 = zhOf(w, T[i + 1] && !T[i + 1].bl && T[i + 1].w, M, !i || /[.?!]/.test(gap(T[i - 1], T[i])));
          if (/^an?$/i.test(w) && T[i + 1] && T[i + 1].bl && /^一[^個]$/.test(z2 || '')) z2 = api.C ? '一個' : z2 === '一條' ? '一隻' : z2;   /* 空格前面的 a：一棵、一條 ＝ 看中文就知道答案 ➜ 換成每一個選項都能用的 */
          if (z2 === undefined && (NAME.test(w) || (/^[A-Z][a-z]+$/.test(w) && i > 0 && !/[.?!]\s*$/.test(gap(T[i - 1], T[i]))))) z2 = w;   /* 句子中間大寫開頭、字典裡沒有的字 ＝ 人名 */
          if (z2 === undefined) { api.miss = w; return false; } hit = [1, z2]; }
        var A = T[i], B = T[i + hit[0] - 1], ed = B.bl ? { p: B.p } : { p: B.p, z: B.z }, nx = B.bl ? L[B.p + 1] : L[B.p], pu = nx && nx.n ? /^(?:[.,?!:]+[”"]?|[”"])/.exec(nx.n.nodeValue.slice(B.bl ? 0 : B.z)) : null;   /* 2027-01-02：冒號、引號跟著那個字走（以前「Victor :」「Amy! ”」多空一格）*/
        if (pu) ed = { p: B.bl ? B.p + 1 : B.p, z: (B.bl ? 0 : B.z) + pu[0].length };
        if (hit[2]) { for (var u = 0, at = i; u < hit[2].length; u++) { var ux = hit[2][u], ua = T[at], ub = T[at + ux[0] - 1], last = u === hit[2].length - 1; JOB.push([L, ua, last ? ed : { p: ub.p, z: ub.z }, ux[1]]); at += ux[0]; } } else JOB.push([L, A, ed, String(hit[1]).replace(/[。？！，]/g, '')]); if (!A.bl && A.a > 0 && /[“"]/.test(L[A.p].n.nodeValue.charAt(A.a - 1))) JOB[JOB.length - 1][1] = { p: A.p, a: A.a - 1 }; n += hit[0]; i += hit[0]; } }
    if (!n) return false;
    /* 從最後面往前包（前面的位置才不會變）*/
    for (var j = JOB.length - 1; j >= 0; j--) { var J = JOB[j], r = document.createRange(), pa = J[0][J[1].p], pe = J[0][J[2].p]; if (J[1].bl) r.setStartBefore(pa.b); else r.setStart(pa.n, J[1].a); if (J[2].z == null) r.setEndAfter(pe.b); else r.setEnd(pe.n, J[2].z);
      var w1 = document.createElement('span'), b1 = document.createElement('b'), s1 = document.createElement('small'); w1.className = 'vzw'; b1.appendChild(r.extractContents()); s1.className = 'keepsp'; s1.textContent = J[3] || '\u00a0'; w1.appendChild(b1); w1.appendChild(s1); r.insertNode(w1); }
    api.n = n; return true; }
  var api = { mark: mark, own: own, zh: zhOf, miss: '', n: 0 }; return api;
})();
