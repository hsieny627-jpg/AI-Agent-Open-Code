/* score/_zone_say_rt.js — 老師看板〔📊 成績專區〕的「🎤 口說 5 題」（老師 2026-12-30 訊息 162、164：每一位學生的成績＋各項量化、質性詳細分析，完整列入成績專區）
 * 選到這個任務，五塊變成：① 全班平均 ② 5 種問答句，哪一種最難 ③ 全班說得怎麼樣（6 個數字、最常沒說清楚的字、先練什麼）④ 每一位學生 ⑤ 進步多少。
 * 分數 ＝ 老師看板本來就有的成績（〔基礎〕一題 20 分、5 題 100 分；〔進階〕一題 30 分、5 題 150 分，老師 2027-01-01 訊息 188；以前的〔進階〕滿分 100 ➜ 照比例換成 150）；說話的分析 ＝ 雲端 rooms/9班/say5（只讀；🔒 沒有聲音、沒有電腦聽到的話、沒有姓名）。
 * 點一位學生 ＝ 跟學生平板看到的同一張成績卡（SAYAN.end、SAY.show）。🔒 ①②③ 沒有學生名字，可以投影；④⑤ 請不要投影。
 * 用到 _zone_rt.js 的 zn…、_teacher.js 的 $ esc ccol；score/_say.js SAY、score/_sayan.js SAYAN。樣式 score/_zone_say.js；量測 score/_verify_zonesay.js */
var ZSB = null, ZSF = {}, ZSD = {}, ZSA = null;
function zsIs(k) { return /^g(4gm_vs-say[5b]|3gm_vs-sayb|3gm_vs-osay[5b]|4gm_vs-osayb)$/.test(k || ''); }
/* 這一份題目是幾年級的（o ＝ 選了別的年級的題目）；兩個年級的題目不一樣，換班的時候一定要跟著換 */
function zsG(k) { var m = /^g([34])gm_vs-(o?)/.exec(k || (ZNC && ZNC.k) || ''), g = m ? +m[1] : 4; return m && m[2] ? 7 - g : g; }
/* 〔基礎〕（直接給句子；老師 2026-12-30 訊息 166）和原本的 5 題 ＝ 同一份題目，雲端的地方不一樣 */
function zsT(k) { return /-o?sayb$/.test(k || (ZNC && ZNC.k) || '') ? 'sayb' : 'say5'; }
function zsB() { return zsT() === 'sayb'; }
function zsD(c) { return ZSD[c + zsT()]; }
/* 這個任務一題滿分幾分、換成 100 分的幾倍；那一筆紀錄自己的滿分（名字有〔進階〕＝ 2027-01-01 以後的新算法） */
function zsM(k) { return zsT(k) === 'sayb' ? 20 : 30; }
function zsK(k) { return zsM(k) / 20; }
function zsRM(r) { return zsT(r.set) === 'sayb' ? 20 : /〔進階〕/.test(r.name || '') || r.qs.some(function (q) { return /^~c\d+\.18$/.test(q[6] || ''); }) ? 30 : 20; }
/* 正式成績的一題 ➜ 幾分（M ＝ 一題滿分）。q[0] 1 ＝ 自己說對、q[1] 0 ＝ 按了提示說對 */
function zsP(q, M) { var m = /^~c(\d+)\.\d+$/.exec(q[6] || ''); return q[0] ? Math.round(M * (.6 + .4 * (+q[4] || 0))) : m ? +m[1] : 0; }
function zsOk(q) { return !!q[0] || q[1] === 0; }
/* 這個任務的「分數」＝ 5 題加起來（不是對幾題）➜ 換一份給成績專區用，原本的紀錄不動。acc ＝ 換算成 100 分；畫面上寫的分數 ＝ acc ✖ ZNS */
function zsRec(r) {
  if (!zsIs(r.set) || r.zs) return r; if (r.zsc) return r.zsc; var M = zsRM(r), p = r.qs.map(function (q) { return zsP(q, M); }), s = 0, o = {}, k; p.forEach(function (v) { s += v; }); for (k in r) o[k] = r[k];
  o.zs = p; o.zm = M; o.zt = Math.round(s / p.length * 5); o.acc = Math.round(s / p.length / M * 1e4) / 100; o.qs = r.qs.map(function (q, i) { var y = zsOk(q); return [y ? 1 : 0, q[1], q[2], q[3], q[4], q[5]].concat(y ? [] : ['~c' + p[i] + '.' + M]); }); Object.defineProperty(r, 'zsc', { value: o }); return o;
}
/* 題目檔＋雲端的分析：讀好了只重畫 ②③④ */
function zsLoad(c, again, k) {
  var tp = zsT(k), gr = zsG(k); ZSB = ZSF[gr] || null; var D = ZSD[c + tp], U = String(window.LIVE_DB || '').replace(/[/]+$/, ''); if (D && !again && (D.st === 'wait' || Date.now() - D.at < 45000)) return; var my = ZSD[c + tp] = { st: 'wait', at: Date.now(), v: D && D.v || null };
  var done = function (st, v) { my.st = st; my.at = Date.now(); if (v) my.v = v; if (ZNC && ZNC.say && ZNC.c === c && zsT() === tp && document.getElementById('zn4')) [2, 3, 4].forEach(znRe); }, go = function () { fetch(U + '/rooms/9' + c + '/' + tp + '.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { done('ok', v || {}); }).catch(function () { done('err'); }); };
  if (ZSB) { go(); return; } var o = window.VST, s = document.createElement('script'); window.VST = function (d) { ZSF[d.g] = d; if (zsG() === d.g) ZSB = d; window.VST = o; }; s.src = '../vs/t/' + (gr === 3 ? '3_sayb' : '4_say5') + '.js'; s.onload = go; s.onerror = function () { window.VST = o; done('err'); }; document.head.appendChild(s);
}
function zsQ(i) { var b = ZSB && ZSB.qs[i], s = b && b.spk; return s ? { ty: s.ty, en: b.ae, az: s.az, zh: s.zh, gl: s.gl, au: s.au, pic: s.pic, qau: s.qau, qen: s.qen, ask: s.ask, it: s.it, md: zsB() ? 'b' : undefined } : null; }
/* 成績 ↔ 雲端那一次：題目一模一樣，時間最近 */
function zsRun(id, r) {
  var D = zsD(id.slice(0, 3)), M = D && D.v && D.v[id], ks = function (L) { return L.map(Number).sort(function (a, b) { return a - b; }).join(); }, key = ks(r.qs.map(function (q) { return q[5]; })), b = null; if (!M) return null;
  Object.keys(M).forEach(function (t) { var x = M[t], L = SAYAN.arr(x && x.q); if (ks(L.filter(function (o) { return o.k !== 'na'; }).map(function (o) { return o.i; })) !== key) return; if (!b || Math.abs(x.t - r.t) < Math.abs(b.t - r.t)) b = { t: x.t, L: L }; }); return b;
}
/* 一位學生的 5 題；雲端沒有 ➜ 只有分數（lite） */
function zsL(id, r) { var R = zsRun(id, r), M = r.zm || 20; return R ? R.L : r.qs.map(function (q, j) { var p = r.zs[j], b = ZSB && ZSB.qs[q[5]], y = zsOk(q), h = y && p <= 10 ? 1 : 0; return { i: +q[5], f: b ? b.f : 'q' + (j + 1), k: y ? 'ok' : p ? 'off' : 'zero', p: p, b: y && !h ? p * 10 / M : p, h: h, x: M, lite: 1 }; }); }
/* 那一題的分數，寫成這個任務的滿分 */
function zsV(o, k) { return Math.round((+o.p || 0) * zsM(k) / (+o.x || 20)); }
function zsAll(Z) { return Z.st.map(function (s) { var L = zsL(s.id, s.r); return { id: s.id, acc: s.acc, lv: s.lv, pt: s.pt, L: L, lite: !L.length || !!L[0].lite }; }); }
function zsPc(a, b) { return b ? Math.round(a / b * 100) : null; }
var ZSK = [['a', '自己說對'], ['b', '按了提示說對'], ['c', '說的不是這一句'], ['d', '10 秒沒有說'], ['e', '平板聽不清楚，不算']];
function zsLg(C) { return '<div class="zs-lg">' + ZSK.filter(function (x) { return !C || C[x[0]]; }).map(function (x) { return '<span><i class="' + x[0] + '"></i>' + (zsB() ? { a: '說對了', c: '快要對了' }[x[0]] || x[1] : x[1]) + '</span>'; }).join('') + '</div>'; }
function zsNo(Z, i, t) { var D = zsD(Z.c) || {}, e = D.st === 'err'; return znBlk(i, znHd(i, t, '') + '<p class="zn-say">' + (e ? '📶 現在讀不到說話的分析，只看得到分數。' : D.st === 'ok' ? '這一次只有分數，沒有說話的分析（平板那時候沒有連上雲端）。' : '⏳ 正在讀說話的分析…') + '</p>' + (e ? '<button class="zn-go" data-zsre="1">🔁 再讀一次</button>' : '')); }
/* ② 5 種問答句，哪一種最難 */
function zs2(Z) {
  if (!ZSB) return zsNo(Z, 2, '5 種問答句，哪一種最難'); var A = zsAll(Z), C = {}, F = ZSB.s5.map(function (x, j) { var L = [], c = {}, s = 0, n = 0; A.forEach(function (a) { a.L.forEach(function (o) { if (o.f === 'q' + (j + 1)) L.push(o); }); }); L.forEach(function (o) { var v = SAYAN.lv(o); c[v] = (c[v] || 0) + 1; C[v] = 1; if (o.k !== 'na') { s += (+o.p || 0) * zsM() / (+o.x || 20); n++; } }); return { j: j, t: x[0], s: x[1], c: c, a: n ? s / n : null }; });
  var G = F.filter(function (f) { return f.a != null; }).sort(function (a, b) { return a.a - b.a || a.j - b.j; }), w = G[0], bad = w && w.a < zsM() * .8;
  return znBlk(2, znHd(2, '5 種問答句，哪一種最難', '') + '<p class="zn-say">👉 ' + (!w ? '還沒有人說完一題。' : bad ? '最難的是第 <b>' + (w.j + 1) + '</b> 題，平均 <b>' + Math.round(w.a) + '</b> 分。全班先再練這一種。' : '5 種問答句，全班都說得很好！') + '</p>' + F.map(function (f) { var on = bad && f === w; return '<div class="zs-f' + (on ? ' w' : '') + '"><b class="zn-rk">' + (f.j + 1) + '</b><div class="q"><p>' + esc(f.t) + (on ? '<em>👈 最難</em>' : '') + '</p><p class="en">' + esc(f.s) + '</p></div><div class="zs-ba">' + ZSK.map(function (x) { return f.c[x[0]] ? '<u class="' + x[0] + '" style="flex:' + f.c[x[0]] + '">' + f.c[x[0]] + '</u>' : ''; }).join('') + '</div><div class="r">' + (f.a == null ? '—' : '<b data-to="' + Math.round(f.a) + '">' + Math.round(f.a) + '</b><span>／' + zsM() + ' 分</span>') + '</div></div>'; }).join('') + zsLg(C) + '<p class="zn-sub">格子裡的數字 ＝ 有幾位學生。' + (zsB() ? '說對 ＝ 分數 ✖ 2，一題最多 20 分。' : '沒有按提示就說對 ＝ 分數 ✖ 3，一題最多 30 分。') + '說錯以後，再說一次說對 ＝ ＋5 分。' + '</p>');
}
/* ③ 全班說得怎麼樣：6 個數字、最常沒說清楚的字、先練什麼（教法是 AI 的建議） */
var ZST = [['✅', '說對整句', '老師一個字一個字帶著說，全班跟著說，再說整句。', '說對整句'], ['👄', '發音', '「最常沒說清楚的字」每個字慢慢說 3 次，再說整句。', '發音'], ['🎵', '語調', '放一次錄音，全班用手指在空中畫聲音的高低，再跟著說。', '語調'], ['📢', '聲音夠大', '提醒全班：請靠近平板收音孔，大聲說。', '聲音大一點'], ['👍', '速度剛好', '跟著錄音一起說，錄音說完，自己也剛好說完。', '速度'], ['⭐', '沒有按提示', '不看提示，全班把 5 種句型再說一次。', '不按提示，自己說']];
function zs3(Z) {
  var L = [], who = 0; zsAll(Z).forEach(function (a) { if (a.lite) return; who++; L = L.concat(a.L); }); if (!L.length || !ZSB) return zsNo(Z, 3, '全班說得怎麼樣'); var S = SAYAN.sum(L), V = [[zsPc(S.ok, S.n), S.ok + '／' + S.n + ' 題'], [S.pr, '分'], [S.it, '分'], [zsPc(S.loud, S.ok), S.loud + '／' + S.ok + ' 句'], [zsPc(S.spd, S.ok), S.spd + '／' + S.ok + ' 句'], [zsPc(S.self, S.n), S.self + '／' + S.n + ' 題']], lo = -1, W = {}, N = {}, cw = function (w) { return String(w).replace(/[.,?!]/g, ''); };
  var ZT = zsB() ? ZST.slice(0, 5) : ZST; V = V.slice(0, ZT.length);   /* 〔基礎〕沒有提示這一項 */
  V.forEach(function (v, i) { if (v[0] != null && v[0] < 90 && (lo < 0 || v[0] < V[lo][0])) lo = i; });
  L.forEach(function (o) { var q = zsQ(o.i); if (o.k !== 'ok' || !q) return; var one = {}; q.gl.forEach(function (g) { var w = cw(g[0]); if (one[w]) return; one[w] = g[1] || ''; N[w] = (N[w] || 0) + 1; }); SAYAN.weak([o], zsQ).forEach(function (x) { var y = W[x[0]] = W[x[0]] || { w: x[0], n: 0, q: q, z: one[x[0]] || '' }; y.n++; }); });
  var X = Object.keys(W).map(function (w) { return W[w]; }).filter(function (x) { return x.n > 1; }).sort(function (a, b) { return b.n / (N[b.w] + 3) - a.n / (N[a.w] + 3) || b.n - a.n; }).slice(0, 5);   /* 比率高的在前面；只說過兩三次的字往後排 */
  return znBlk(3, znHd(3, '全班說得怎麼樣', who + ' 位學生說的 ' + S.n + ' 題加起來') + '<p class="zn-say">👉 ' + (lo < 0 ? ZT.length + ' 項都很好！可以練新的句子。' : '先練「<b>' + ZST[lo][3] + '</b>」：' + ZST[lo][2]) + '</p><div class="zs-3' + (X.length ? '' : ' one') + '"><div class="zs-m">' + ZT.map(function (t, i) { var v = V[i][0], u = i === 1 || i === 2; return '<div class="' + (i === lo ? 'w' : '') + '"><h4>' + t[0] + ' ' + t[1] + (i === lo ? '<em>👈 先練</em>' : '') + '</h4><p>' + (v == null ? '—' : '<b data-to="' + v + '">' + v + '</b><span>' + (u ? '分' : '%') + '</span>' + (u ? '' : '<small>' + V[i][1] + '</small>')) + '</p><i class="zn-t"><u class="' + znB(v) + '" style="--w:' + (v || 0) + '%;transition-delay:' + (i * .1).toFixed(1) + 's"></u></i></div>'; }).join('') + '</div>' +
    (X.length ? '<div class="zs-w"><h3>最常沒說清楚的字</h3>' + X.map(function (x, i) { return '<div><button data-zsau="' + esc(x.q.au) + '" aria-label="聽整句">🔊</button><p><b>' + esc(x.w) + '</b><small>' + esc(x.z) + '</small></p><i class="zn-t"><u class="lo" style="--w:' + Math.round(x.n / N[x.w] * 100) + '%;transition-delay:' + (i * .12).toFixed(2) + 's"></u></i><span>' + N[x.w] + ' 次裡面 <b>' + x.n + '</b> 次</span></div>'; }).join('') + '<p class="zn-sub">按 🔊 ＝ 聽有這個字的整句。</p></div>' : '') + '</div>');
}
/* ④ 每一位學生 */
function zs4(Z) {
  var A = zsAll(Z).sort(function (a, b) { return ZN.s === 'seat' ? (a.id < b.id ? -1 : 1) : b.acc - a.acc || (a.id < b.id ? -1 : 1); }), C = {}, D = zsD(Z.c) || {}, rows = A.map(function (a) {
    var S = a.lite ? null : SAYAN.sum(a.L), N = a.lite || !ZSB ? null : SAYAN.next(a.L, zsQ), M = {}; a.L.forEach(function (o) { M[o.f] = o; }); return '<button class="zs-r" data-znp="' + a.id + '"><span class="n">' + znNm(a.id) + (a.pt ? '<i>⏸</i>' : '') + '</span><b class="t ' + a.lv + '">' + znR(a.acc) + '</b>' + [1, 2, 3, 4, 5].map(function (j) { var o = M['q' + j], v = o ? SAYAN.lv(o) : 'z'; if (o) C[v] = 1; return '<i class="q ' + v + '">' + (!o ? '' : v === 'e' ? '—' : zsV(o)) + '</i>'; }).join('') + '<span class="m">' + (S && S.ok ? '👄 ' + S.pr + '　🎵 ' + S.it + '　✅ ' + S.ok + '／' + S.n + ' 句' : '') + '</span><span class="x">' + (N ? '🎯 ' + esc(N[0]) : '') + '</span></button>';
  }).join('');
  return znBlk(4, znHd(4, '每一位學生', '🔒 有學生名字，請不要投影。點一位 ＝ 看這位學生每一句說得怎麼樣') + '<div class="zn-sw"><button data-zns="acc" class="' + (ZN.s === 'acc' ? 'on' : '') + '">⬇ 分數高 ➜ 低</button><button data-zns="seat" class="' + (ZN.s === 'seat' ? 'on' : '') + '">🔢 照座號</button></div><div class="zs-r hd"><span class="n">學生</span><b class="t">總分</b>' + [1, 2, 3, 4, 5].map(function (j) { return '<i class="q"><s>第 </s>' + j + '<s> 題</s></i>'; }).join('') + '<span class="m">👄 發音　🎵 語調　✅ 說對幾句</span><span class="x">🎯 下一次先練</span></div>' + rows + zsLg(C) + (Z.st.some(function (x) { return x.r.zm !== zsM(); }) ? '<p class="zn-sub">1/1 以前說的，滿分是 ' + Z.st.filter(function (x) { return x.r.zm !== zsM(); })[0].r.zm * 5 + ' 分 ➜ 這裡照比例換成滿分 ' + zsM() * 5 + ' 分。</p>' : '') + (A.some(function (a) { return a.pt; }) ? '<p class="zn-sub">⏸ ＝ 時間到，沒有說完 5 題（照說過的題目算分）。</p>' : '') + (D.st === 'err' ? '<button class="zn-go" data-zsre="1">📶 說話的分析沒有讀到，再讀一次</button>' : ''));
}
/* 一位學生：左邊 ＝ 成績卡，右邊 ＝ 那一題的分析（跟學生平板看到的一樣）；j ＝ 第幾次 */
function zsPer(id, j) {
  var Z = ZNC, A = Z && Z.P[id]; if (!A) return; var D = znDone(A); if (j == null) j = A.indexOf(D[D.length - 1]); var r = A[j], L = zsL(id, r), lite = !ZSB || !L.length || L[0].lite, d = znR(r.acc) - znR(Z.avg), F = A.length > 1 ? A.map(function (x, k) { return '<button data-zsat="' + k + '" class="' + (k === j ? 'on' : '') + '">第 ' + (k + 1) + ' 次　' + znR(x.acc) + ' 分</button>'; }).join('') : '';
  $('#mbox').innerHTML = '<div class="zn zn-per"><button class="x" id="mx">✕ 關閉</button><h2><span style="color:' + ccol(id.slice(0, 3)) + '">' + esc(id.slice(0, 3)) + '</span> ' + znNm(id) + '<span class="zs-tt ' + znB(r.acc) + '">' + znR(r.acc) + ' 分</span></h2><p class="zn-sub">🎤 口說' + (zsB() ? '〔基礎〕' : '〔進階〕') + '5 題（滿分 ' + zsM() * 5 + ' 分）　' + dt(r.t) + '　' + (d >= 5 ? '比全班平均高 ' + d + ' 分' : d <= -5 ? '比全班平均低 ' + -d + ' 分' : '跟全班平均差不多') + (r.pt ? '　⏸ 只說到第 ' + r.pt + ' 題' : '') + (r.zm !== zsM() ? '<br>這一次的滿分是 ' + r.zm * 5 + ' 分，拿到 ' + r.zt + ' 分 ➜ 換成滿分 ' + zsM() * 5 + ' 分 ＝ ' + znR(r.acc) + ' 分' : '') + '<br>👀 這一頁只有這位學生的成績，可以給這位學生自己看。</p>' + (F ? '<div class="zn-sw">' + F + '</div>' : '') + '</div>' +
    (lite ? '<div class="zn"><p class="zn-say">這一次只有分數，沒有說話的分析。</p>' + r.qs.map(function (q, k) { var o = qOf(r.set + '#' + q[5]); return '<div class="zn-qr ' + (q[0] ? 'ok' : 'no') + '"><b>' + (q[0] ? '✔' : '✖') + '</b><div><p>' + (o ? esc(qText(o.q)) : '') + '</p><p class="zn-a"><span class="zn-ok">✔ ' + esc(o ? optTxt(o.q, 0) : '') + '</span></p></div><i>' + r.zs[k] + '／' + r.zm + ' 分</i></div>'; }).join('') + '</div>' : '<div class="zs-two"><div id="zsA"></div><div id="zsB"></div></div>') + '<div class="zn"><button class="zn-go" data-znh="' + id + '">📈 看從最早到現在的全部成績</button></div>';
  $('#modal').classList.add('on'); $('#modal').scrollTop = 0; if (lite) return; var h = $('#zsB'), one = function (k) { var q = zsQ(L[k].i); SAY.show(h, 'syh r', '第 ' + (k + 1) + ' 題', q, SAYAN.un(L[k])); var B = h.querySelector('.sypb'), w = h.querySelector('.syws'); if (B && w) { B.className = 'sypb'; B.innerHTML = '<button type="button">🔁 聽正確的說法</button>'; B.querySelector('button').onclick = function () { var bk = h._dk.hear(); SAY.pl({ bar: B, list: [{ el: w, q: q, au: q.au }], dead: function () { return !document.body.contains(w); }, cb: bk }); }; } h.classList.add('rv', 'sytd'); SAY.fit(h); h._dk.auto(['s', 'g1', 't']); [].forEach.call(document.querySelectorAll('#zsA .syxr'), function (b, i) { b.classList.toggle('sel', i === k); }); }, lo = 0;
  L.forEach(function (o, k) { if ((+o.p || 0) < (+L[lo].p || 0) && o.k !== 'na') lo = k; }); SAYAN.end($('#zsA'), 'syh l', { who: (+id.slice(3)) + ' 號', L: L, Q: zsQ, open: one, flat: 1 }); one(lo);
}
document.addEventListener('click', function (e) {
  var c = function (q) { return e.target.closest && e.target.closest(q); }, b;
  if ((b = c('[data-zsat]'))) { zsPer($('#mbox [data-znh]').getAttribute('data-znh'), +b.getAttribute('data-zsat')); return; }
  if ((b = c('[data-zsau]'))) { if (ZSA) ZSA.pause(); ZSA = new Audio(b.getAttribute('data-zsau')); ZSA.play().catch(function () { }); return; }
  if (c('[data-zsre]') && ZNC) { zsLoad(ZNC.c, 1);[2, 3, 4].forEach(znRe); }
});
