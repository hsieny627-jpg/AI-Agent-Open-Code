/* review2/_say_ok.js — ✏️ 自己打的一句話：自動審查是不是正面、正向（老師 2026-12-26 訊息 72：「請您分析並自動審查：學生打字呈現的話語是否正面、正向，不是髒話或負面或攻擊別人或罵別人的話」）。只寫 ES5。
 * 全部在平板上檢查，學生打的字不會送給外面的網站或 AI。
 * 🔒 做法：不是找「不可以說的字」，是**只有「安全的單字」才能通過**（review2/last/_words.js；window.R2LAST.W ＝ {小寫字:[寫法, 中文, 種類]}）。
 *   ① 每一個字都要在表裡（自己的名字、寵物名字、自己的寵物也可以；別人的名字不行 ➜ 不能拿來說別人）
 *   ② not、never、don’t、leave…：只放行固定的安慰、保證（Don’t worry. / I will never leave you.）
 *   ③ sad、angry、cry…：只放行安慰、感謝的句子（When I’m sad, you make me happy.）
 *   ④ 一定要有一個溫暖的字（love、thank、happy、best、always…）
 *   ⑤ 吃牠、叫牠走開、說牠是別的動物 ➜ 不通過
 * check() ➜ {st:'ok' 通過｜'fix' 請改｜'ask' 先給老師看, msg, text 整理好的句子, n 幾個字}
 * 誠實說：電腦檢查的是「有沒有不好的話」，文法不能保證 100% 對，老師專區看得到每一句。 */
var SAYOK = (function () {
  var D = (typeof window !== 'undefined' && window.R2LAST && window.R2LAST.W) || {};
  var FIX = { im: 'I’m', ive: 'I’ve', ill: 'I’ll', id: 'I would', youre: 'you’re', youve: 'you’ve', youll: 'you’ll', dont: 'don’t', doesnt: 'doesn’t', didnt: 'didn’t', cant: 'can’t', wont: 'won’t', isnt: 'isn’t', arent: 'aren’t', thats: 'that’s', lets: 'let’s', hes: 'he’s', shes: 'she’s', theyre: 'they’re', well: 'well', u: 'you', ur: 'your', luv: 'love', thx: 'thanks', i: 'I', english: 'English', taiwan: 'Taiwan', bestfriend: 'best friend', goodboy: 'good boy', goodgirl: 'good girl', thankyou: 'thank you', iloveyou: 'I love you' };
  function low(w) { return String(w).toLowerCase().replace(/'/g, '’').replace(/^[^a-z]+|[^a-z]+$/g, ''); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function forms(p) { p = String(p || '').toLowerCase(); var L = [p, p + 's']; if (/y$/.test(p)) L.push(p.replace(/y$/, 'ies')); if (/(sh|x|s|ch)$/.test(p)) L.push(p + 'es'); if (p === 'mouse') L.push('mice'); return L; }
  function near(k) { if (k.length < 3) return ''; var best = '', bd = k.length > 5 ? 3 : 2; for (var w in D) { if (Math.abs(w.length - k.length) >= bd || w.charAt(0) !== k.charAt(0) && k.length < 6) continue; var d = dist(k, w, bd); if (d < bd) { bd = d; best = D[w][0]; } } return best; }
  function dist(a, b, mx) { var p = [], i, j, q; for (j = 0; j <= b.length; j++) p[j] = j; for (i = 1; i <= a.length; i++) { q = [i]; var m = i; for (j = 1; j <= b.length; j++) { q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)); if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) q[j] = Math.min(q[j], 1 + (p.pp ? p.pp[j - 2] : 9)); if (q[j] < m) m = q[j]; } if (m >= mx) return mx; q.pp = p; p = q; } return p[b.length]; }
  /* 一個字：在不在表裡、中文是什麼 */
  function one(w, c) { var k = low(w), nm = (c.names || []).filter(function (n) { return low(n) === k || low(n) + '’s' === k; })[0], pet = String(c.pet || '').toLowerCase();
    if (!k) return { ok: 1, zh: '' }; if (nm) return { ok: 1, zh: nm, nm: 1 }; if (forms(pet).indexOf(k) >= 0 || pet.split(' ').indexOf(k) >= 0) return { ok: 1, zh: k === pet || pet.indexOf(' ') < 0 ? c.petZh : '', pet: 1 };
    var d = D[k]; if (d && d[2].indexOf('Z') < 0) return { ok: 1, zh: d[1], c: d[2] }; if (d) return { ok: 0, zh: d[1], ani: 1 }; if (FIX[k]) return { ok: 0, sug: FIX[k], fx: 1 }; return { ok: 0, sug: near(k) }; }
  /* 小地方幫學生改好：大寫、’、句點、空格 */
  function tidy(t, c) { t = String(t || '').replace(/[“”"]/g, '').replace(/[‘']/g, '’').replace(/\s+/g, ' ').replace(/\s+([.,!?])/g, '$1').replace(/,(?=[^\s])/g, ', ').replace(/([.!?])(?=[A-Za-z])/g, '$1 ').replace(/([.!?,])[.!?,]+/g, '$1').trim(); if (!t) return '';
    var L = t.split(' ').map(function (w, i, A) { var k = low(w), f = FIX[k], n = (c.names || []).filter(function (x) { return low(x) === k; })[0]; if (k === 'its' && /^(ok|okay|good|great|so|fun|nice|not|time|a|my)$/.test(low(A[i + 1] || ''))) f = 'it’s'; if (k === 'well' && /^(be|always|play|go|have|never)$/.test(low(A[i + 1] || ''))) f = 'we’ll'; if (k === 'ok') f = 'okay'; if (f && k !== low(f) || k === 'i' || k === 'english' || k === 'taiwan') w = w.replace(/[A-Za-z’]+/, f); if (/^i’/i.test(w)) w = cap(w); if (n) w = w.replace(/[A-Za-z]+/, n); return w; }); t = L.join(' ');
    t = t.replace(/(^|[.!?] )([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); if (!/[.!?]$/.test(t)) t = t.replace(/,$/, '') + '.'; return t; }
  function look(t, c) { var A = String(t || '').trim().split(/\s+/).filter(Boolean), K = A.map(low); return A.map(function (w, i) { var o = one(w, c); return { w: w, ok: o.ok, zh: o.ok ? near2(K, i, o.zh) : '', sug: o.sug || '' }; }); }
  /* 同一個字，前後不同，中文就不同（Thank you for ＝ 不翻；here for you ＝ 陪；so much ＝ 這麼 多；are like ＝ 像）*/
  function near2(K, i, z) { var k = K[i], p = K[i - 1] || '', q = K[i + 1] || ''; if (k === 'for') return p === 'thanks' || p === 'you' && K[i - 2] === 'thank' ? '' : /^(here|there)$/.test(p) ? '陪' : '為'; if (k === 'so') return q === 'much' ? '這麼' : '好'; if (k === 'much' && p === 'so') return '多'; if (k === 'like' && /(^|’)(am|is|are|be|was|were|m|re|s)$/.test(p)) return '像'; if (k === 'that' && /^(hope|know|believe|think|tell|promise|wish|glad|happy|sure|remember|so)$/.test(p)) return ''; if (/^(make|makes|made|making)$/.test(k) && !/^(me|us|him|her|you|my|our|everyone|everything|everybody)$/.test(q)) return '做'; if ((k === 'be' || k === 'being') && q === 'with') return ''; return z; }
  var OKNEG = [/\bdon’t (you )?(worry|cry|give up|be (sad|afraid|scared|worried|nervous|shy|sorry|upset|angry|lonely))\b/g, /\bdon’t forget (that )?(i|me|we|you)\b/g, /\bnever (give up|forget you|forget how|leave you|stop (loving|playing|believing|smiling|dreaming)|hurt you|let you go)\b/g, /\b(you|we) (are|’re) (never|not) alone\b/g, /\b(you|we)’re (never|not) alone\b/g, /\bnot alone\b/g, /\bnever (be|feel) alone\b/g, /\bcan’t (wait to|stop (smiling|loving))\b/g, /\bcan’t live without you\b/g, /\bnever be sad\b/g, /\bi will not (leave|forget) you\b/g, /\bwon’t (leave|forget) you\b/g, /\bnever say goodbye\b/g, /\bnot (just|only) (my|a) pet\b/g, /\byou mean (the world|everything|so much|a lot) to (me|us)\b/g];
  var EM = '(sad|angry|mad|scared|afraid|worried|tired|sick|hurt|lonely|alone|nervous|upset|sorry)';
  var OKSAD = [new RegExp('\\b(when|if) (i|you|we)(’m| am|’re| are| feel| was| were|) ?(so |very |really )?(not )?' + EM + '( or ' + EM + ')?\\b', 'g'), /\b(when|if) (i|you) cry\b/g, /\bit’s (okay|fine) (to|if you) (cry|be sad|feel sad|be scared|be afraid)\b/g, /\bi(’m| am) sorry\b/g, /\bi was (so |very )?(sad|lonely|alone|scared|sick|tired)\b/g];
  var BADP = [/\b(eat|eats|eating|cook|cooking) (you|him|her|them|my|the|a)\b/, /\b(go|come|get|stay|keep) (away|off|out)\b/, /\b(leave|let) (me|us)\b/, /\bstop\b/, /\bgoodbye\b/, /\blose\b/, /\bgive you away\b/];
  function check(t, c) { var x = tidy(t, c), R = { st: 'fix', msg: '', text: x, n: 0 }; if (/[^A-Za-z .,!?’-]/.test(x)) { R.msg = '只能用英文字母和 <b>. , ! ’</b>。'; return R; }
    var W = x.split(' ').filter(Boolean), I = W.map(function (w) { return one(w, c); }), n = W.length; R.n = n; if (n < 2) { R.msg = '再多寫幾個字，例如 <b>I love you so much.</b>'; return R; } if (n > 18) { R.msg = '太長了，請短一點（18 個字以內）。'; return R; }
    var ani = W.filter(function (w, i) { return I[i].ani; }); if (ani.length) { R.msg = '<b>' + low(ani[0]) + '</b> 是別的動物。請說自己的 <b>' + (c.pet || 'pet') + '</b>。'; return R; }
    var bad = W.filter(function (w, i) { return !I[i].ok; }).map(low); if (bad.length) { R.st = 'ask'; R.msg = '電腦不認識 <b>' + bad.slice(0, 3).join('、') + '</b>。看看字母有沒有打錯，或換一個字。'; return R; }
    var s = x.toLowerCase().replace(/[.,!?]/g, ' ').replace(/\s+/g, ' ').trim(), has = function (k) { return I.some(function (o) { return o.c && o.c.indexOf(k) >= 0; }); };
    var left = s; OKNEG.forEach(function (r) { left = left.replace(r, ' '); }); OKSAD.forEach(function (r) { left = left.replace(r, ' '); });
    if (BADP.some(function (r) { return r.test(left); })) { R.msg = '這句話牠聽了會難過。換一句溫暖的話，例如 <b>I love you so much.</b>'; return R; }
    var rest = left.split(' ').filter(Boolean).map(function (w) { return { w: w, c: (D[w] || [])[2] || '' }; }), nx = rest.filter(function (o) { return o.c.indexOf('X') >= 0; })[0], ne = rest.filter(function (o) { return o.c.indexOf('E') >= 0; })[0];
    if (nx) { R.msg = '有 <b>' + nx.w + '</b>，請改成正面的說法。例如 <b>You are the best.</b>'; return R; }
    if (ne) { R.msg = '有 <b>' + ne.w + '</b>，請加上安慰或感謝的話。例如 <b>When I’m sad, you make me happy.</b>'; return R; }
    if (!has('P') && !OKNEG.some(function (r) { r.lastIndex = 0; return r.test(s); }) && !/\bi(’ll| will) be (here|there|with you)\b/.test(s)) { R.msg = '再加一個溫暖的字，例如 <b>love、thank you、happy、best friend</b>。'; return R; }
    if (/\b(sleep|sleeps|sleeping|bed)\b/.test(s)) { R.st = 'ask'; R.msg = '這一句請老師先看一下。'; return R; }
    R.st = 'ok'; return R; }
  return { check: check, look: look, fix: tidy, zh: function (w, c) { var o = one(w, c); return o.ok ? o.zh || '' : ''; }, near2: near2, _set: function (d) { D = d; } };
})();
if (typeof module !== 'undefined') module.exports = SAYOK;
