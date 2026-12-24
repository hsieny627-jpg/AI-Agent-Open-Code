/* vs/_zh150.js — 2026-12-25 第一百五十次 第 10 點（老師 2026-12-24）：
 * 「左右對戰：最下方，類似題再次作答。請您增加切換按鈕，按下去之後，題目的每一個英文單字正下方呈現中文意思。目的是幫助低成就學生、沒有把握的學生…」
 * ➜ 🔁 再挑戰（剛剛錯的句型）、🔁 上次錯的類似題 ＝ 多一顆〔中文〕：按了，題目裡每一個英文字的正下方出現中文；再按一次收起來；按過就記得（同一個學生、同一場）。
 * 中文先用這一題自己的逐字中文（ag／gl，老師審過的），題目裡多出來的字才查下面兩張表（只放意思固定的字）。
 * 🔒 有一個字查不到 ➜ 不放按鈕（不可以有的字有中文、有的字沒有）；選項本來就是中文的題目也不放（按了 ＝ 直接看到答案）；短文太長（超過 14 個字）不放。
 * 只用 iOS 14 看得懂的寫法。 */
var VSZH = (function () {
  /* 兩個字以上、合起來才是一個意思 */
  var P = { 'how old': '幾歲', 'years old': '歲', 'year old': '歲', 'living room': '客廳', 'dining room': '飯廳', 'good morning': '早安', 'good afternoon': '午安', 'thank you': '謝謝', 'help yourself': '自便', 'come in': '進來', 'trick or treat': '不給糖就搗蛋', 'magic tricks': '魔術', 'video games': '電動', 'mobile games': '手遊', 'mario kart': '瑪利歐賽車', 'pokémon cards': '寶可夢卡', 'amusement park': '遊樂園' };
  var W = {}, add = function (t) { t.split('|').forEach(function (x) { var i = x.indexOf('='); W[x.slice(0, i)] = x.slice(i + 1); }); };
  add('i=我|you=你|he=他|she=她|it=它|we=我們|they=他們|my=我的|your=你的|his=他的|her=她的|am=是|is=是|are=是|what=什麼|who=誰|where=哪裡|name=名字|in=在|not=不是|yes=是的|no=不|have=有|like=喜歡|likes=喜歡|can=會|please=請|hi=嗨|hello=哈囉|to=|which=哪一個|question=問題|tea=茶|time=時間');
  add("don't=沒有|isn't=不是|aren't=不是|can't=不會");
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
    return M; }
  /* 一個字的中文；undefined ＝ 查不到 */
  function zhOf(w, nx, M) { var k = nrm(w), n = nrm(nx || ''), z = Object.prototype.hasOwnProperty.call(M, k) && (M[k] || k === 'to' || k === 'the' || k === 'with') ? M[k] : undefined;
    if (k === 'do' && /^(you|they|we)$/.test(n)) return '嗎';   /* 問句開頭的 Do（Yes, I do. 的 do ＝ 有）*/
    if (k === 'the') return ROOM.test(n) ? '這間' : z !== undefined ? z : /^(piano|drums|guitar|park)$/.test(n) ? '' : '這';
    if (k === 'a' || k === 'an') return z || (n === 'fish' ? '一條' : ANI.test(n) ? '一隻' : MAN.test(n) ? '一位' : '一個');
    if (z !== undefined) return z.replace(/[。？！，]/g, '');
    if (Object.prototype.hasOwnProperty.call(W, k)) return W[k];
    var m = /^([a-z]+)'(m|s|re)$/.exec(k); if (m) { if (M[m[1]]) return M[m[1]] + BE[m[2]]; if (W[m[1]]) return W[m[1]] + BE[m[2]]; if (/^[A-Z]/.test(w)) return String(w).split(/['’]/)[0] + ' 是'; }
    return undefined; }
  var NAME = /^(Ken|Alan|Wendy|Mike|Emma|Amy|Leo|Mia|Max|Coco|Nina|Rosa|Olivia|Vivian|Brian|Simon|Tina|Ben|Lily|Ricky|Anna|Tom|Kate|Eric|Cindy|Jason|Peter|Helen|David|Jenny|Sam|Lucy|Andy|Judy|Kevin|Nick|Zoe|Ella|Jack|Ruby|Oscar|Ivy|Iris|Owen|Hana|Luke|Lisa)$/;
  /* 把 hs（一個或好幾個元素：上面的提示句、題目）裡的英文字包成〔字／中文〕兩層（中文先藏著）；回傳 false ＝ 有字查不到，什麼都不改 */
  function mark(hs, q) { hs = [].concat(hs).filter(Boolean); if (hs.some(function (h) { return /哪一個 字 錯/.test(h.textContent); })) return false;   /* 找錯字的題目：句子本來就有錯的英文，不放 */
    var M = own(q), T = [], n = 0, bad = false;
    var walk = function (e) { for (var c = e.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3) T.push(c); else if (c.nodeType === 1 && !/^(svg|small|button)$/i.test(c.tagName) && !(c.classList && (c.classList.contains('vask') || c.classList.contains('vpic') || c.classList.contains('vlsn') || c.classList.contains('qic') || c.classList.contains('vem')))) walk(c); } }; hs.forEach(walk);
    var out = []; T.forEach(function (t) { var s = t.nodeValue; if (!/[A-Za-z]/.test(s) || /^\s*[AB]\s*$/.test(s)) return;
      var tk = [], re = /[A-Za-z][A-Za-zé’']*/g, m; while ((m = re.exec(s))) tk.push([m[0], m.index, m.index + m[0].length]);
      var cs = [], i = 0; while (i < tk.length) { var hit = null; for (var len = 4; len > 1 && !hit; len--) { if (i + len > tk.length) continue; var g = tk.slice(i, i + len), ph = g.map(function (x) { return nrm(x[0]); }).join(' '), gap = s.slice(g[0][1], g[len - 1][2]); if (/[.?!,]/.test(gap)) continue; var z = Object.prototype.hasOwnProperty.call(M, ph) && M[ph] ? M[ph] : P[ph]; if (z !== undefined) hit = [len, z.replace(/[。？！，]/g, '')]; }
        if (!hit) { var zz = zhOf(tk[i][0], tk[i + 1] && tk[i + 1][0], M); if (zz === undefined && (NAME.test(tk[i][0]) || (/^[A-Z][a-z]+$/.test(tk[i][0]) && i > 0 && !/[.?!]\s*$/.test(s.slice(0, tk[i][1]))))) zz = tk[i][0];   /* 句子中間大寫開頭、字典裡沒有的字 ＝ 人名 */ if (zz === undefined) { bad = true; return; } hit = [1, zz]; }
        var a = tk[i][1], b = tk[i + hit[0] - 1][2], pu = /^[.,?!]+/.exec(s.slice(b)); if (pu) b += pu[0].length; cs.push([a, b, hit[1]]); n += hit[0]; i += hit[0]; }
      out.push([t, s, cs]); });
    if (bad || n < 2 || n > 14) return false;
    out.forEach(function (o) { var f = document.createDocumentFragment(), p = 0; o[2].forEach(function (c) { if (c[0] > p) f.appendChild(document.createTextNode(o[1].slice(p, c[0]))); var w = document.createElement('span'), b = document.createElement('b'), z = document.createElement('small'); w.className = 'vzw'; b.textContent = o[1].slice(c[0], c[1]); z.textContent = c[2] || '\u00a0'; z.className = 'keepsp'; w.appendChild(b); w.appendChild(z); f.appendChild(w); p = c[1]; });
      if (p < o[1].length) f.appendChild(document.createTextNode(o[1].slice(p))); o[0].parentNode.replaceChild(f, o[0]); });
    return true; }
  return { mark: mark, own: own, zh: zhOf };
})();
