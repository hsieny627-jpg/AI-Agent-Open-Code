/* score/_zone_rt.js — 老師看板〔📊 成績專區〕（老師 2026-12-26 訊息 69：「幫助老師一秒看到並且一眼秒懂：每一位學生每一次任務、每一題作答詳細情形…每一位學生的進步幅度…每一班同樣題目任務的班級總平均…該班錯題前 5 名」）
 * 一頁五件事：① 全班平均＋別班 ② 接下來怎麼做 ③ 錯最多的 5 題＋最常搞混的字 ④ 每一位學生、每一題 ⑤ 進步。
 * 只讀老師看板本來就拿得到的成績（ALL），不改任何分數、不用改伺服器、不用重新部署。
 * 🔒 分數怎麼算：每一題只看他「最後一次」的答案（做一次 ＝ 跟別的分頁的正確率一樣）。為什麼：第 2 次以後會先出上一次錯的題目，題目比較難，直接比兩次的正確率會冤枉學生。
 * 🔒 顏色只有一套：🟢 80 以上、🟡 60～79、🔴 59 以下。🔒 學生名字：①②③ 預設看不到名字（可以投影），點了才出現；④⑤ 標「請不要投影」。
 * 規格 score/CLAUDE.md「2026-12-27 📊 成績專區」；量測 score/_verify_zone.js；樣式 score/_zone.js。
 * 用到 _teacher.js 的：ALL SC RCLS nm esc dt ccol qOf qText isLsn optTxt sbQ show qDetail QDR QDS $ $$ TAB draw HQ */
var ZN = { c: '', k: '', v: 'now', s: 'acc', f: '', list: 0, n: 6, all: 0, pm: '', dq: '', ms: 0 }, ZNC = null, ZNQ = null, ZNO = null;
try { ZN.c = localStorage.getItem('zn_c') || ''; } catch (e) { }
function znB(v) { return v == null ? 'na' : v >= 80 ? 'hi' : v >= 60 ? 'mid' : 'lo'; }
function znAvg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
/* 畫面上寫的分數：平常 ＝ 100 分；🎤 口說〔進階〕滿分 150 分 ➜ ZNS ＝ 1.5（score/_zone_say_rt.js zsK）；長條、圓點、顏色照舊看 100 分的 */
var ZNS = 1;
function znR(v, k) { return v == null ? '—' : Math.round(v * (k || ZNS)); }
function znT(a, b) { return a.t - b.t; }
/* 這一班有「每一題」的成績（作廢、看字卡、現場任務獎勵、今日任務不算；聖誕卡片有自己的分頁） */
function znRecs(c) { return ALL.filter(function (r) { return !r.x && r.cls === c && r.acc != null && r.qs && r.qs.length && !/^g\d(td|lv|v|l)_|^g\dgm_xm-/.test(r.set); }).map(zsRec).sort(znT); }   /* zsRec：🎤 口說 5 題的分數 ＝ 5 題加起來（score/_zone_say_rt.js）*/
function znTasks(R) {
  var M = {}; R.forEach(function (r) { var o = M[r.set] = M[r.set] || { k: r.set, name: '', t1: 0, R: [], h: 0 }; o.R.push(r); if (r.src === 'home') o.h++; if (r.t >= o.t1) { o.t1 = r.t; o.name = r.name || r.set; } });
  return Object.keys(M).map(function (k) { var o = M[k]; o.home = o.h * 2 > o.R.length; return o; }).sort(function (a, b) { return b.t1 - a.t1; });
}
function znBy(R) { var M = {}; R.forEach(function (r) { (M[r.id] = M[r.id] || []).push(r); }); return M; }
function znDone(L) { var D = L.filter(function (r) { return !r.pt; }); return D.length ? D : L; }
/* 整句的題目可以對一部分（"~c3.5" ＝ 對 3／5 格） */
function znPt(q) { if (q[0]) return 1; var m = /^~c(\d+)\.(\d+)$/.exec(q[6] || ''); return m && +m[2] ? Math.min(1, m[1] / m[2]) : 0; }
/* 一位學生現在的樣子：now ＝ 每一題看最後一次的答案；first ＝ 第一次做完的那一次。同一次裡面同一題出現兩次 ➜ 看前面那一次（後面是訂正） */
function znState(L, v) {
  var D = znDone(L), B = v === 'first' ? [D[0]] : L[0].zs ? [D[D.length - 1]] : L, M = {}, last = B[B.length - 1];
  B.forEach(function (r) { var S = {}; r.qs.forEach(function (q, j) { var i = q[5] == null ? j : +q[5]; if (!S[i]) { S[i] = 1; M[i] = q[5] == null ? q.slice(0, 5).concat([i], q.slice(6)) : q; } }); });
  var qs = Object.keys(M).map(function (i) { return M[i]; }), ok = qs.reduce(function (s, q) { return s + znPt(q); }, 0);
  return { id: last.id, cls: last.cls, set: last.set, M: M, qs: qs, acc: B.length === 1 ? last.acc : ok / qs.length * 100, one: B.length === 1, r: last, pt: B.length === 1 ? last.pt : 0, fast: last.qs.filter(function (q) { return q[3]; }).length * 2 > last.qs.length };
}
/* 跟別班比：每一位學生的第 1 次（大家都是第一次做，才公平） */
function znOthers(k) {
  var out = []; (SC.CLASSES[+k.charAt(1)] || []).forEach(function (c) { var P = znBy(znRecs(c).filter(function (r) { return r.set === k; })), a = Object.keys(P).map(function (id) { return znDone(P[id])[0].acc; }); if (a.length) out.push({ c: c, a: znAvg(a), n: a.length }); });
  return out.sort(function (a, b) { return b.a - a.a || (a.c < b.c ? -1 : 1); });
}
/* 進步：① 這個任務第 1 次 ➜ 現在 ② 沒有人做兩次 ➜ 做這個任務以前、自己最近 3 次任務的平均 ➜ 這個任務 */
function znProg(P, mode, RC, v) {
  var L = []; Object.keys(P).forEach(function (id) {
    var a, b; if (mode === 'same') { if (P[id].length < 2) return; a = znState(P[id], 'first').acc; b = znState(P[id], 'now').acc; }
    else { var t0 = P[id][0].t, B = RC.filter(function (r) { return r.id === id && r.t < t0 && !r.pt; }).slice(-3); if (!B.length) return; a = znAvg(B.map(function (r) { return r.acc; })); b = znState(P[id], v).acc; }
    L.push({ id: id, a: a, b: b, d: znR(b) - znR(a) });
  }); return L.sort(function (x, y) { return y.d - x.d || y.b - x.b || (x.id < y.id ? -1 : 1); });
}
function znCalc(RC, c, k, v) {
  ZNS = zsIs(k) ? zsK(k) : 1;
  var P = znBy(RC.filter(function (r) { return r.set === k; })), ids = Object.keys(P).sort(), Z = { c: c, k: k, v: v, P: P, ids: ids, RC: RC, say: zsIs(k) };
  Z.st = ids.map(function (id) { return znState(P[id], v); }); Z.by = {}; Z.st.forEach(function (s) { s.lv = znB(Math.round(s.acc)); Z.by[s.id] = s; }); Z.avg = znAvg(Z.st.map(function (s) { return s.acc; }));
  Z.miss = (RCLS[c] || []).filter(function (id) { return !P[id]; }).sort(); Z.re = ids.some(function (id) { return P[id].length > 1; });
  /* 每一題：幾成的人答對。只有一兩個人做到的題目不拿來下結論 */
  Z.Q = SC.questions(Z.st).map(function (x) { x.ok = 100 - x.rate; x.lv = znB(x.ok); return x; }); Z.QM = {}; Z.Q.forEach(function (x) { Z.QM[x.i] = x; }); var need = Math.min(3, ids.length); Z.QQ = Z.Q.filter(function (x) { return x.n >= need; }); if (Z.QQ.length < 3) Z.QQ = Z.Q;
  Z.nob = !Z.Q.some(function (x) { return qOf(x.k); }); Z.lock = Z.nob && /^g[34]gm_(g[34]f-[xng](25|50)|vs-f2[a-eg])$/.test(k);
  Z.oth = znOthers(k); Z.same = znProg(P, 'same'); Z.mode = Z.say ? 'same' : ZN.pm || (Z.same.length > 2 ? 'same' : 'own'); Z.pg = Z.mode === 'same' ? Z.same : znProg(P, 'own', RC, v); return Z;
}
function znSeat(id) { return '<b class="zn-st">' + (+id.slice(3)) + '</b>'; }
function znNm(id) { return znSeat(id) + (nm(id) ? '<span>' + esc(nm(id)) + '</span>' : ''); }
function znNo(x) { return '第 ' + (x.i + 1) + ' 題'; }
function znQT(x) { var o = qOf(x.k); return o ? (isLsn(o.q) ? '聽力題' + (o.q.k === 'listen' && o.q.q ? '：' + esc(o.q.q) : '') : esc(qText(o.q))) : '（看不到題目）'; }
function znBad(t) { return /答錯|放錯|寫錯|沒找對|沒答對|順序排錯/.test(String(t || '')); }
/* 最多人選的錯答案；拖曳題 ＝ 最多人放錯的字 */
function znMis(x) {
  var o = qOf(x.k), b = -9, v = 0; if (!o) return null; [1, 2, 3].forEach(function (i) { if ((x.p[i] || 0) > v && o.q.o && o.q.o[i] != null && !znBad(o.q.o[i])) { v = x.p[i]; b = i; } }); if (b > 0) return { t: optTxt(o.q, b), n: v, i: b };
  if (x.sl && o.q.dt) { var s = -1, m = 0; for (var i in x.sl) if (x.sl[i] > m && o.q.dt[+i]) { m = x.sl[i]; s = +i; } if (s >= 0) return { t: o.q.dt[s][0], n: m, drag: 1 }; } return null;
}
function znRight(x) { var o = qOf(x.k); return o && o.q.o ? optTxt(o.q, 0) : ''; }

/* ===== 最常搞混的字：錯的答案和正確答案，一個字一個字比 ===== */
function znTk(t) {
  var L = []; String(t || '').replace(/[\u200d\ufe0f]/g, '').replace(/['‘]/g, '’').split(/\s+/).forEach(function (w) { w = w.replace(/^[“”"「『（(]+|[.,?!。，？！、；;：:”"」』）)]+$/g, ''); if (!w) return; var m = /^([A-Za-z]+?)(n’t|’(?:s|m|re|ll|ve|d))$/i.exec(w); if (m) L.push(m[1] === 'ca' ? 'can' : m[1], m[2].toLowerCase()); else L.push(w); });
  return L.length === 1 && /^[\u4e00-\u9fff]{2,}$/.test(L[0]) ? L[0].split('') : L;
}
function znLow(w) { return w.toLowerCase(); }
function znDiff(no, ok) {
  var A = znTk(no), B = znTk(ok), n = A.length, m = B.length, L = [], i, j, O = []; if (!n || !m || n > 24 || m > 24) return [];
  for (i = 0; i <= n; i++) { L.push([]); for (j = 0; j <= m; j++) L[i][j] = 0; } for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = znLow(A[i]) === znLow(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  if (!L[0][0] && !(n === 1 && m === 1)) return []; var a = [], b = [], R = [], cut = function () { if (a.length || b.length) R.push([a, b]); a = []; b = []; }; i = j = 0; while (i < n || j < m) { if (i < n && j < m && znLow(A[i]) === znLow(B[j])) { cut(); i++; j++; } else if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) a.push(A[i++]); else b.push(B[j++]); } cut(); if (R.length > 2) return [];
  R.forEach(function (x) { var p = x[0], q = x[1], J = function (z) { return z.length === 2 && /^(n’t|’)/.test(z[1]) ? [z[0] + z[1]] : z; }; if (p.length !== q.length) { p = J(p); q = J(q); } if (p.length === q.length && p.length < 3) p.forEach(function (w, k) { O.push([w, q[k]]); }); else if (!p.length && q.length === 1) O.push(['', q[0]]); else if (!q.length && p.length === 1) O.push([p[0], '']); }); return O.length > 2 ? [] : O;
}
/* recs ＝ 要看哪些答案；一起算 ➜ [{a,b,n,q:{第幾題}}]，次數多的在前 */
function znMix(recs) {
  var M = {}; recs.forEach(function (r) { r.qs.forEach(function (q) { if (q[0] || !(q[1] > 0)) return; var o = qOf(r.set + '#' + q[5]); if (!o || !o.q.o || o.q.k === 'read' && !o.q.o[q[1]] || o.q.o[q[1]] == null || znBad(o.q.o[q[1]]) || /^[⭕❌]/.test(o.q.o[0])) return;
    znDiff(picT(o.q.o[q[1]], 1), picT(o.q.o[0], 1)).forEach(function (p) { var K = [znLow(p[0]), znLow(p[1])], k = p[0] && p[1] ? K.slice().sort().join('|') : K.join('|'), x = M[k] = M[k] || { a: p[1], b: p[0], n: 0, q: {}, miss: !p[0], more: !p[1] }; x.n++; x.q[q[5]] = (x.q[q[5]] || 0) + 1; }); }); });
  return Object.keys(M).map(function (k) { return M[k]; }).sort(function (x, y) { return y.n - x.n; });
}
function znW(w) { return /^[A-Z][a-z’]+$/.test(w) && !/^(Ken|Emma|Amy|Jim|Bill|Ricky|Andy|Mr|Mrs|Ms)/.test(w) ? w.toLowerCase() : w; }
function znMixT(x) { return x.miss ? '<b>漏掉</b><u>' + esc(znW(x.a)) + '</u>' : x.more ? '<b>多了</b><u>' + esc(znW(x.b)) + '</u>' : '<u>' + esc(znW(x.a)) + '</u><i>⇄</i><u>' + esc(znW(x.b)) + '</u>'; }

/* ===== 畫面 ===== */
function znHd(n, t, sub) { return '<h2><b class="zn-n">' + n + '</b><span>' + t + '</span><button class="zn-re" data-znre="1">🔁 再播一次</button></h2>' + (sub ? '<p class="zn-sub">' + sub + '</p>' : ''); }
function znCard(o, on) { var P = znBy(o.R), I = Object.keys(P), a = znAvg(I.map(function (id) { return znState(P[id], 'now').acc; })); return '<button class="zn-tk' + (on ? ' on' : '') + '" data-znk="' + esc(o.k) + '"><b>' + (o.home ? '🏠' : '⚡') + ' ' + esc(o.name) + '</b><span>' + dt(o.t1).split(' ')[0] + '　' + I.length + ' 位　平均 <em class="' + znB(Math.round(a)) + '">' + znR(a, zsIs(o.k) ? zsK(o.k) : 1) + '</em> 分</span></button>'; }
function znBlk(i, h) { return '<section class="zn-b" id="zn' + i + '">' + h + '</section>'; }
function zn1(Z) {
  var h = znHd(1, '全班平均', ''), row = function (lv, ic, t) { var L = Z.st.filter(function (s) { return s.lv === lv; }); return '<div class="zn-dr"><span>' + ic + ' ' + t + '</span><i class="zn-ds">' + L.map(function (s, i) { return '<u class="' + lv + '" style="animation-delay:' + (.25 + i * .05).toFixed(2) + 's"></u>'; }).join('') + '</i><b>' + L.length + ' 位</b></div>'; };
  h += '<div class="zn-2"><div class="zn-big ' + znB(Math.round(Z.avg)) + '"><b data-to="' + znR(Z.avg) + '">' + znR(Z.avg) + '</b><i>分</i><p>' + Z.st.length + ' 位做了' + (Z.re ? '<br>' + (Z.v === 'first' ? '第 1 次的成績' : '現在的成績') : '') + '</p></div><div class="zn-dd">' + row('hi', '🟢', znR(80) + ' 分以上') + row('mid', '🟡', znR(60) + '～' + (znR(80) - 1) + ' 分') + row('lo', '🔴', znR(60) - 1 + ' 分以下') + '<p class="zn-sub">一個圓點 ＝ 一位學生</p></div></div>';
  if (Z.miss.length) h += '<div class="zn-ms"><button data-znms="1" aria-expanded="' + (ZN.ms ? 'true' : 'false') + '">⚪ 還沒做：' + Z.miss.length + ' 位　' + (ZN.ms ? '▲ 收起來' : '▼ 看是誰') + '</button>' + (ZN.ms ? Z.miss.map(function (id) { return '<span class="zn-p">' + znNm(id) + '</span>'; }).join('') : '') + '</div>';
  h += Z.oth.length > 1 ? '<h3>跟別班比（大家都算第 1 次）</h3><div class="zn-ot">' + Z.oth.map(function (o, i) { return '<button data-znc="' + o.c + '" class="' + (o.c === Z.c ? 'me' : '') + '"><span style="color:' + ccol(o.c) + '">' + esc(SC.cname(o.c)) + '</span><i class="zn-t"><u style="background:' + ccol(o.c) + ';--w:' + Math.round(o.a) + '%;transition-delay:' + (i * .12).toFixed(2) + 's"></u></i><b>' + znR(o.a) + ' 分</b><small>' + o.n + ' 位</small></button>'; }).join('') + '</div><p class="zn-sub">點一班 ＝ 看那一班</p>' : '<p class="zn-sub">別班還沒做過這個任務。</p>';
  return znBlk(1, h);
}
var ZND = { q: { lo: ['全班再教一次', '不到 6 成的人答對'], mid: ['兩人一組再練', '6～8 成的人答對'], hi: ['已經學會', '8 成以上的人答對'] }, s: { lo: ['老師個別教', '59 分以下'], mid: ['再做一次', '60～79 分'], hi: ['學會了', '80 分以上'] } };
function zn2(Z) {
  var G = { q: { lo: [], mid: [], hi: [] }, s: { lo: [], mid: [], hi: [] } }; Z.QQ.slice().sort(function (a, b) { return a.ok - b.ok || a.i - b.i; }).forEach(function (x) { G.q[x.lv].push(x); }); Z.st.slice().sort(function (a, b) { return a.acc - b.acc || (a.id < b.id ? -1 : 1); }).forEach(function (x) { G.s[x.lv].push(x); }); Z.G = G;
  var a = Z.nob ? 0 : G.q.lo.length, b = G.s.lo.length, m = Z.nob ? 0 : G.q.mid.length, say = a && b ? '先教全班這 <b>' + a + ' 題</b>，再個別教 <b>' + b + ' 位</b>。' : a ? '先教全班這 <b>' + a + ' 題</b>。' : b ? (Z.nob ? '' : '沒有要全班重教的題目，') + '個別教 <b>' + b + ' 位</b>就好。' : m ? '沒有要重教的題目，兩人一組再練 <b>' + m + ' 題</b>。' : '全班都學會了！可以教新的。';
  if (ZN.dq && (!G[ZN.dq.charAt(0)][ZN.dq.slice(2)].length || Z.nob && ZN.dq.charAt(0) === 'q')) ZN.dq = '';   /* 預設都不打開（學生的名字要點了才看得到，投影才安全）*/
  var td = function (t, lv) { var n = G[t][lv].length; return '<button class="' + lv + (ZN.dq === t + '-' + lv ? ' on' : '') + '" data-zndo="' + t + '-' + lv + '"' + (n ? '' : ' disabled') + '><b>' + n + '<small> ' + (t === 'q' ? '題' : '位') + '</small></b><span>' + ZND[t][lv][0] + '</span><i>' + ZND[t][lv][1] + '</i></button>'; };
  return znBlk(2, znHd(2, '接下來怎麼做', '') + '<p class="zn-say">👉 ' + say + '</p><p class="zn-sub">很多人都錯 ➜ 全班再教一次。只有幾位錯 ➜ 個別教。點一格 ＝ 看是哪幾題、哪幾位。</p><div class="zn-do">' + (Z.nob ? '' : '<h4>題目</h4>' + td('q', 'lo') + td('q', 'mid') + td('q', 'hi')) + '<h4>學生</h4>' + td('s', 'lo') + td('s', 'mid') + td('s', 'hi') + '</div><div id="znDo">' + znDo(Z) + '</div>');
}
function znDo(Z) {
  if (!ZN.dq) return ''; var t = ZN.dq.charAt(0), lv = ZN.dq.slice(2), L = Z.G[t][lv], h = '<h3>' + (lv === 'lo' ? '🔴' : lv === 'mid' ? '🟡' : '🟢') + ' ' + ZND[t][lv][0] + '：' + L.length + (t === 'q' ? ' 題' : ' 位') + '</h3>';
  if (t === 'q') return h + (lv !== 'hi' && L.length ? '<button class="zn-go" data-znshow="' + L.slice(0, 10).map(function (x) { return x.k; }).join('|') + '">📺 全班一起訂正' + (L.length > 1 ? '這 ' + Math.min(10, L.length) + ' 題' : '這一題') + '</button>' : '') + '<div class="zn-ql">' + L.slice(0, 30).map(function (x) { return '<button data-znq="' + x.k + '"><b>' + znNo(x) + '</b><span>' + znQT(x) + '</span><em class="' + x.lv + '">答對 ' + x.ok + '%</em></button>'; }).join('') + '</div>';
  return h + '<p class="zn-sub">🔒 有學生名字，請不要投影</p><div class="zn-sl">' + L.map(function (s) { return '<button data-znp="' + s.id + '">' + znNm(s.id) + '<em class="' + s.lv + '">' + znR(s.acc) + '</em>' + (s.fast ? '<i>⚡ 按太快</i>' : '') + '</button>'; }).join('') + '</div>';
}
function zn3(Z) {
  if (Z.nob) return znBlk(3, znHd(3, '錯最多的 5 題', '') + '<p class="zn-say">' + (Z.lock ? '🔒 期末新版的題目有上鎖。這台電腦要先打過通關密語，才看得到題目：<a href="../g3mid/tfin2.html" target="_blank" rel="noopener">打開老師專用頁 ↗</a>' : '這個任務沒有選擇題（例如打字、錄音），所以只看分數。') + '</p>');
  var L = Z.QQ.filter(function (x) { return x.bad > 0; }).slice(0, 5), X = znMix(Z.st).filter(function (x) { return x.n > 1; }).slice(0, 4), mx = X.length ? X[0].n : 1; Z.W5 = L; Z.X = X; if (!L.length) return znBlk(3, znHd(3, '錯最多的 5 題', '') + '<p class="zn-say">🎉 沒有人答錯。</p>');
  return znBlk(3, znHd(3, '錯最多的 ' + L.length + ' 題', '點一題 ＝ 看每一個答案有幾個人選') + '<div class="zn-3' + (X.length ? '' : ' one') + '"><div><div class="zn-w5">' + L.map(function (x, i) {
    var m = znMis(x), r = znRight(x), o = qOf(x.k); return '<div class="zn-w" role="button" tabindex="0" data-znq="' + x.k + '" style="animation-delay:' + (i * .12).toFixed(2) + 's"><b class="zn-rk">' + (i + 1) + '</b><div class="q"><p>' + (o ? sbQ(o.q, x.k) + ' ' : '') + znQT(x) + '</p>' + (m || r ? '<p class="zn-a">' + (m ? '<span class="zn-no">✖ ' + esc(m.t) + '<small>（' + (m.drag ? '放錯 ' + m.n + ' 次' : m.n + ' 位選') + '）</small></span>' : '') + (r ? '<span class="zn-ok">✔ ' + esc(r) + '</span>' : '') + '</p>' : '') + '</div><div class="r"><b><u data-to="' + x.rate + '">' + x.rate + '</u>%</b><span>答錯（' + x.bad + '／' + x.n + '）</span><i class="zn-t"><u style="--w:' + x.rate + '%;transition-delay:' + (i * .12).toFixed(2) + 's"></u></i></div></div>';
  }).join('') + '</div><button class="zn-go" data-znshow="' + L.map(function (x) { return x.k; }).join('|') + '">📺 全班一起訂正這 ' + L.length + ' 題</button></div>' +
    (X.length ? '<div><h3>全班最常搞混的字</h3><div class="zn-mx">' + X.map(function (x, i) { return '<div><p>' + znMixT(x) + '</p><i class="zn-t"><u style="--w:' + Math.round(x.n / mx * 100) + '%;transition-delay:' + (i * .12).toFixed(2) + 's"></u></i><b>' + x.n + ' 次</b><span>' + Object.keys(x.q).sort(function (p, q) { return x.q[q] - x.q[p] || p - q; }).slice(0, 3).map(function (q) { return '<button data-znq="' + Z.k + '#' + q + '">第 ' + (+q + 1) + ' 題</button>'; }).join('') + '</span></div>'; }).join('') + '</div></div>' : '') + '</div>');
}
function znCols(Z) { var L = Z.Q.slice().sort(function (a, b) { return b.n - a.n || a.i - b.i; }), M = 25; if (!ZN.all && L.length > M) L = L.slice(0, M); return L.sort(function (a, b) { return ZN.s === 'seat' ? a.i - b.i : a.ok - b.ok || a.i - b.i; }); }
function zn4(Z) {
  var C = znCols(Z), S = Z.st.slice().sort(function (a, b) { return ZN.s === 'seat' ? (a.id < b.id ? -1 : 1) : b.acc - a.acc || (a.id < b.id ? -1 : 1); }), h = znHd(4, '每一位學生、每一題', '🔒 有學生名字，請不要投影'), tot = 0;
  h += '<div class="zn-sw"><button data-zns="acc" class="' + (ZN.s === 'acc' ? 'on' : '') + '">⬇ 分數高 ➜ 低</button><button data-zns="seat" class="' + (ZN.s === 'seat' ? 'on' : '') + '">🔢 照座號</button>' + (Z.Q.length > 25 ? '<button data-znall="1">' + (ZN.all ? '只看最多人做的 25 題' : '看全部 ' + Z.Q.length + ' 題') + '</button>' : '') + '</div>';
  h += '<div class="zn-gw"><table class="zn-g" style="--n:' + C.length + '"><thead><tr><th class="c0">' + (ZN.s === 'seat' ? '第幾題 ➜' : '難 ➜ 容易') + '</th>' + C.map(function (x) { return '<th><button class="' + x.lv + '" data-znq="' + x.k + '" aria-label="' + znNo(x) + '，' + x.ok + '% 的人答對">' + (x.i + 1) + '</button></th>'; }).join('') + '</tr></thead><tbody>' + S.map(function (s) {
    return '<tr><th class="c0"><button data-znp="' + s.id + '">' + znNm(s.id) + '<i>' + (s.fast ? '⚡' : '') + (s.pt ? '⏸' : '') + '</i><em class="' + s.lv + '">' + znR(s.acc) + '</em></button></th>' + C.map(function (x, j) { var q = s.M[x.i], only = q && !q[0] && x.lv === 'hi'; if (only) tot++; return '<td class="' + (!q ? 'na' : q[0] ? 'ok' : only ? 'no on' : 'no') + '" style="animation-delay:' + (j * .03).toFixed(2) + 's">' + (!q || q[0] ? '' : q[1] === -1 && !+q[2] ? '⏰' : '✖') + '</td>'; }).join('') + '</tr>';
  }).join('') + '</tbody></table></div><div class="zn-lg"><span><i class="ok"></i>答對</span><span><i class="no">✖</i>答錯</span>' + (tot ? '<span><i class="no on">✖</i>大家都會，只有這一位錯 ➜ 個別教</span>' : '') + (S.some(function (s) { return C.some(function (x) { return !s.M[x.i]; }); }) ? '<span><i class="na"></i>沒有做到這一題</span>' : '') + (S.some(function (s) { return s.fast; }) ? '<span>⚡ 按太快，可能沒有看題目</span>' : '') + (S.some(function (s) { return s.pt; }) ? '<span>⏸ 沒有做完</span>' : '') + '</div><p class="zn-sub">上面的號碼 ＝ 第幾題，點一下看題目。點名字 ＝ 看這位學生每一題選什麼。</p>'; return znBlk(4, h);
}
function znPM(D) { return D > 0 ? '＋' + D : D < 0 ? '－' + -D : '0'; }
function zn5(Z) {
  var L = Z.pg, up = L.filter(function (x) { return x.d > 0; }).length, dn = L.filter(function (x) { return x.d < 0; }).length, a = znAvg(L.map(function (x) { return x.a; })), b = znAvg(L.map(function (x) { return x.b; })), D = L.length ? znR(b) - znR(a) : 0, S = Z.mode === 'same', h = znHd(5, '進步多少', '🔒 有學生名字，請不要投影');
  if (!Z.say) h += '<div class="zn-sw"><button data-znpm="same" class="' + (S ? 'on' : '') + '"' + (Z.same.length ? '' : ' disabled') + '>這個任務：第 1 次 ➜ 現在</button><button data-znpm="own" class="' + (S ? '' : 'on') + '">跟自己以前的任務比</button></div>';
  if (!L.length) return znBlk(5, h + '<p class="zn-say">' + (S ? '還沒有人做第 2 次。' : '這是第一個任務，還沒有以前的成績可以比。') + '</p>');
  h += '<div class="zn-pt"><span class="' + znB(Math.round(a)) + '">' + znR(a) + '</span><i>➜</i><span class="' + znB(Math.round(b)) + '">' + znR(b) + '</span><b class="' + (D > 0 ? 'zn-up' : D < 0 ? 'zn-dn' : '') + '">' + (D ? znPM(D) + ' 分' : '一樣') + '</b><p>' + L.length + ' 位：進步 ' + up + ' 位　一樣 ' + (L.length - up - dn) + ' 位　退步 ' + dn + ' 位</p></div>';
  h += '<div class="zn-pg">' + L.map(function (x, i) { var l = Math.min(x.a, x.b), w = Math.abs(x.b - x.a), dl = Math.min(i * .05, 1.5).toFixed(2); return '<button data-znp="' + x.id + '"><span class="w">' + znNm(x.id) + '</span><i class="k"><u class="ln ' + (x.d < 0 ? 'dn' : 'up') + '" style="left:' + l.toFixed(1) + '%;--w:' + w.toFixed(1) + '%;transition-delay:' + dl + 's' + (x.d < 0 ? ';transform-origin:right' : '') + '"></u><u class="d0" style="left:' + x.a.toFixed(1) + '%"></u><u class="d1 ' + znB(Math.round(x.b)) + '" style="--a:' + x.a.toFixed(1) + '%;--b:' + x.b.toFixed(1) + '%;transition-delay:' + dl + 's"></u></i><b class="' + (x.d > 0 ? 'zn-up' : x.d < 0 ? 'zn-dn' : '') + '">' + znPM(x.d) + '</b><em>' + znR(x.a) + ' ➜ ' + znR(x.b) + '</em></button>'; }).join('') + '</div><p class="zn-sub">空心圓 ＝ ' + (S ? '第 1 次' : '以前最近 3 次任務的平均') + '，實心圓 ＝ ' + (S ? '現在' : '這個任務') + '。最左邊 0 分，最右邊 ' + znR(100) + ' 分。</p>';
  return znBlk(5, h);
}
function paneZN() {
  var CC = (SC.CLASSES[3] || []).concat(SC.CLASSES[4] || []), h = '<div class="zn">'; if (CC.indexOf(ZN.c) < 0) { var last = null; ALL.forEach(function (r) { if (!r.x && r.acc != null && r.qs && r.qs.length && (!last || r.t > last.t)) last = r; }); ZN.c = last ? last.cls : CC[0]; ZN.k = ''; }
  h += '<div class="zn-r"><h2>班級</h2>' + CC.map(function (c) { return '<button data-znc="' + c + '" class="zn-c' + (c === ZN.c ? ' on' : '') + '" style="--c:' + ccol(c) + '">' + esc(SC.cname(c).replace(/ 班$/, '')) + '</button>'; }).join('') + '</div>';
  var RC = znRecs(ZN.c), T = znTasks(RC), o = T.filter(function (x) { return x.k === ZN.k; })[0]; ZNC = null; if (!T.length) return h + '<p class="zn-say">' + esc(SC.cname(ZN.c)) + '還沒有成績。</p></div>'; if (!o) { o = T[0]; ZN.k = o.k; }
  var Z = ZNC = znCalc(RC, ZN.c, ZN.k, ZN.v); if (!Z.re && ZN.v === 'first') { ZN.v = 'now'; Z = ZNC = znCalc(RC, ZN.c, ZN.k, 'now'); }
  h += '<div class="zn-r"><h2>任務</h2><button class="zn-now" data-znlist="1" aria-expanded="' + (ZN.list ? 'true' : 'false') + '"><b>' + (o.home ? '🏠' : '⚡') + ' ' + esc(o.name) + '</b><span>' + dt(o.t1) + '</span><em>' + (ZN.list ? '▲ 收起來' : '▼ 換一個') + '</em></button>' + (Z.re ? [['now', '現在'], ['first', '第 1 次']].map(function (x) { return '<button data-znv="' + x[0] + '" class="zn-v' + (ZN.v === x[0] ? ' on' : '') + '">' + x[1] + '</button>'; }).join('') : '') + '</div>';
  if (ZN.list) { var F0 = T.filter(function (x) { return !ZN.f || (ZN.f === 'H') === x.home; }); h += '<div class="zn-ls"><div class="zn-sw">' + [['', '全部'], ['L', '⚡ 上課做的'], ['H', '🏠 回家做的']].map(function (x) { return '<button data-znf="' + x[0] + '" class="' + (ZN.f === x[0] ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div><div class="zn-tks">' + F0.slice(0, ZN.n).map(function (x) { return znCard(x, x.k === ZN.k); }).join('') + '</div>' + (F0.length > ZN.n ? '<button class="zn-mo" data-znmore="1">⬇ 再看 ' + Math.min(6, F0.length - ZN.n) + ' 個（還有 ' + (F0.length - ZN.n) + ' 個）</button>' : F0.length ? '' : '<p class="zn-say">沒有這一種任務。</p>') + '</div>'; }
  if (Z.say) zsLoad(Z.c, 0, Z.k);
  h += '<div class="zn-nav">' + [['1', '① 平均'], ['2', Z.say ? '② 哪一種難' : '② 怎麼做'], ['3', Z.say ? '③ 說得怎麼樣' : '③ 錯最多'], ['4', '④ 每一位'], ['5', '⑤ 進步']].map(function (x) { return '<button data-zngo="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
  setTimeout(znSee, 30); return h + '<div class="zn-co">' + zn1(Z) + (Z.say ? zs2 : zn2)(Z) + '</div>' + (Z.say ? zs3(Z) + zs4(Z) : zn3(Z) + zn4(Z)) + zn5(Z) + '<p class="zn-sub">' + (Z.say ? '分數 ＝ 5 題加起來，一題最多 ' + zsM(Z.k) + ' 分，滿分 ' + zsM(Z.k) * 5 + ' 分。' + (Z.re ? '「現在」＝ 最後一次。' : '') : '分數 ＝ 每一題第一次作答就答對的比率，滿分 100。' + (Z.re ? '「現在」＝ 每一題看最後一次的答案。' : '')) + '</p></div>';
}
/* 看得到那一塊才開始演 */
function znUp(b) { b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); [].forEach.call(b.querySelectorAll('[data-to]'), function (d) { var to = +d.getAttribute('data-to'), t0 = Date.now(), my = d.zt = (d.zt || 0) + 1; if (!(to >= 0)) return; (function f() { if (d.zt !== my || !document.body.contains(d)) return; var k = Math.min(1, (Date.now() - t0) / 900); k = 1 - Math.pow(1 - k, 3); d.textContent = Math.round(to * k); if (k < 1) setTimeout(f, 30); })(); }); }
/* 大表：量一下畫面多寬，格子剛好放得下就不用往右滑（一格 27～46 寬） */
function znFit() { var g = document.querySelector('#zn4 .zn-gw'), t = g && g.querySelector('.zn-g'), c = t && t.querySelector('tbody .c0'), n = t ? +t.style.getPropertyValue('--n') : 0; if (!c || !n) return; var w = (g.clientWidth - 5 - c.offsetWidth - 4 * (n + 2)) / n; t.style.setProperty('--w', Math.max(27, Math.min(46, Math.floor(w * 10) / 10)) + 'px'); }
window.addEventListener('resize', function () { if (znOn()) znFit(); });
/* 2026-12-28 第一百五十次（老師訊息 94 第 5 點 甲）：老師看板一打開 ＝ 同一頁：上面〔🔎 找成績〕，往下是成績專區。
   按成績專區裡面的按鈕只重畫這一塊（上面的搜尋不動、畫面不會跳）；重新整理有新成績才重算。 */
function znOn() { return TAB === 'u' || TAB === 's'; }
function znIn(b) { b.innerHTML = '<h1 class="zn-top">📊 成績專區</h1>' + paneZN(); }
function znPut(old) { var b = $('#znbox'); if (!b) return; var t = DATA.now + '|' + ALL.length; if (old && old !== b && old.firstChild && old.zt0 === t) { b.parentNode.replaceChild(old, b); return; } b.zt0 = t; setTimeout(function () { if (document.body.contains(b) && !b.firstChild) znIn(b); }, 60); }
function znDraw() { var b = TAB === 's' && $('#znbox'); if (b) znIn(b); else draw(); }
function znSee() { znFit(); if (ZNO) { ZNO.disconnect(); ZNO = null; } var L = [].slice.call(document.querySelectorAll('#pane .zn-b')).filter(function (b) { return !b.classList.contains('go'); }); if (!('IntersectionObserver' in window)) { L.forEach(znUp); return; } ZNO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !e.target.classList.contains('go')) znUp(e.target); }); }, { rootMargin: '0px 0px -12% 0px' }); L.forEach(function (b) { ZNO.observe(b); }); }
/* 只換一塊，不會跳回最上面 */
function znRe(i) { var f = (ZNC && ZNC.say ? { 1: zn1, 2: zs2, 3: zs3, 4: zs4, 5: zn5 } : { 1: zn1, 4: zn4, 5: zn5 })[i], o = document.getElementById('zn' + i), Z = ZNC; if (!o || !Z) return; if (i === 5) { Z.mode = Z.say ? 'same' : ZN.pm || Z.mode; Z.pg = Z.mode === 'same' ? Z.same : znProg(Z.P, 'own', Z.RC, Z.v); } var d = document.createElement('div'); d.innerHTML = f(Z); o.parentNode.replaceChild(d.firstChild, o); if (i === 1) { o = document.getElementById('zn1'); o.classList.add('go'); } else znSee(); }

/* ===== 一位學生：每一次、每一題（j ＝ 第幾次；沒給 ＝ 現在，每一題看最後一次） ===== */
function znPer(id, j) {
  var Z = ZNC; if (!Z || !Z.P[id]) return; if (Z.say) { zsPer(id); return; } var A = Z.P[id], n = A.length, all = j == null, s = all ? znState(A, 'now') : znState([A[j]], 'now'), f = znState(A, 'first'), av = Math.round(znAvg(Z.ids.map(function (x) { return znState(Z.P[x], 'now').acc; }))), v = Math.round(s.acc), d = v - av, say = [];
  if (all) { say.push(d >= 5 ? '比全班平均高 ' + d + ' 分' : d <= -5 ? '比全班平均低 ' + -d + ' 分' : '跟全班平均差不多'); if (n > 1) { var D = v - Math.round(f.acc), W = f.qs.filter(function (q) { return !q[0]; }), fx = W.filter(function (q) { return s.M[q[5]] && s.M[q[5]][0]; }).length; say.push('第 1 次 ' + znR(f.acc) + ' 分 ➜ 現在 ' + v + ' 分' + (D ? '，' + (D > 0 ? '進步 ' + D : '退步 ' + -D) + ' 分' : '')); if (W.length) say.push('第 1 次錯 ' + W.length + ' 題，現在會了 ' + (fx ? '<b>' + fx + ' 題</b>' : '0 題')); } }
  else say.push('這是第 ' + (j + 1) + ' 次的成績'); var L0 = all ? A[n - 1] : A[j], fs = L0.qs.filter(function (q) { return q[3]; }).length; if (fs * 2 > L0.qs.length) say.push('⚡ 有 ' + fs + ' 題按太快，可能沒有看題目'); if (L0.pt) say.push('⏸ 只做到第 ' + L0.pt + ' 題');
  var MX = znMix([s]).filter(function (x) { return x.n > 1; }).slice(0, 2); if (MX.length) say.push('最常搞混：' + MX.map(function (x) { return '<span class="zn-mt">' + znMixT(x) + '</span>（' + x.n + ' 次）'; }).join('　'));
  var row = function (q) { var ix = +q[5], key = Z.k + '#' + ix, o = qOf(key), y = o && !q[0] && q[1] > 0 && o.q.o[q[1]] != null && !znBad(o.q.o[q[1]]) ? optTxt(o.q, q[1]) : '', late = !q[0] && q[1] === -1; return '<div class="zn-qr ' + (q[0] ? 'ok' : 'no') + '"><b>' + (q[0] ? '✔' : '✖') + '</b><div><p>' + (o ? sbQ(o.q, key) + ' ' : '') + '<small>第 ' + (ix + 1) + ' 題</small> ' + znQT({ k: key, i: ix }) + '</p>' + (q[0] ? '' : '<p class="zn-a">' + (y ? '<span class="zn-no">✖ 選了 ' + esc(y) + '</span>' : late ? '<span class="zn-no">⏰ 時間到，沒有答</span>' : '') + (o && o.q.o ? '<span class="zn-ok">✔ ' + esc(optTxt(o.q, 0)) + '</span>' : '') + '</p>') + '</div><i>' + (+q[2] ? q[2] + ' 秒' : '') + '</i></div>'; };
  var no = [], ok = []; s.qs.slice().sort(function (a, b) { return a[5] - b[5]; }).forEach(function (q) { (q[0] ? ok : no).push(row(q)); }); var H = 232, X = function (k) { return 7 + 86 * k / Math.max(1, n - 1); }, Y = function (a) { return 32 + (H - 134) * (1 - a / 100); };
  var ch = n > 1 ? '<h3>這個任務做了 ' + n + ' 次（點一個圓 ＝ 看那一次）</h3>' + (all ? '' : '<button class="zn-mo" data-znat="-1">⬅ 回到現在的成績</button>') + '<div class="zn-ch" style="height:' + H + 'px"><svg viewBox="0 0 100 ' + H + '" preserveAspectRatio="none"><polyline points="' + A.map(function (x, k) { return X(k).toFixed(1) + ',' + Y(x.acc).toFixed(1); }).join(' ') + '"/></svg>' + A.map(function (x, k) { return '<button data-znat="' + k + '" class="' + znB(x.acc) + (k === j ? ' on' : '') + '" style="left:' + X(k).toFixed(1) + '%;top:' + Y(x.acc).toFixed(1) + 'px">' + znR(x.acc) + '</button>' + (n > 7 && k % Math.ceil(n / 7) && k !== n - 1 ? '' : '<span style="left:' + X(k).toFixed(1) + '%">第 ' + (k + 1) + ' 次<small>' + dt(x.t).split(' ')[0] + '<br>' + x.qs.length + ' 題</small></span>'); }).join('') + '</div>' : '';
  $('#mbox').innerHTML = '<div class="zn zn-per"><button class="x" id="mx">✕ 關閉</button><h2><span style="color:' + ccol(id.slice(0, 3)) + '">' + esc(id.slice(0, 3)) + '</span> ' + znNm(id) + '</h2><p class="zn-sub">' + esc(L0.name || Z.k) + '</p><p class="zn-sub">👀 這一頁只有這位學生的成績，可以給這位學生自己看。</p><div class="zn-ph"><div class="zn-big ' + znB(v) + '"><b data-to="' + v + '">' + v + '</b><i>分</i><p>答對 ' + ok.length + '／' + s.qs.length + ' 題</p></div><ul>' + say.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
    '<h3>' + (no.length ? '✖ ' + (all && n > 1 ? '現在還不會' : '答錯') + ' ' + no.length + ' 題' : '🎉 全部答對') + '</h3>' + no.join('') + (ok.length && no.length ? '<button class="zn-mo" data-znok="1">✔ 看答對的 ' + ok.length + ' 題</button><div hidden id="znOk">' + ok.join('') + '</div>' : ok.join('')) + ch + '<button class="zn-go" data-znh="' + id + '">📈 看從最早到現在的全部成績</button></div>'; $('#modal').classList.add('on'); $('#modal').scrollTop = 0; znUp($('#mbox .zn'));
}
/* ===== 全班一起訂正：一題接一題（用本來的投影畫面） ===== */
function znShow(L) { if (!L.length || !ZNC) return; QDR = ZNC.st; QDS = true; ZNQ = { L: L, i: 0 }; SH = null; show(L[0], 0); }
var znShow0 = show; show = function (k, st) { znShow0(k, st); if (!ZNQ || ZNQ.L[ZNQ.i] !== k) return; var s = document.querySelector('#show .sst'), x = document.getElementById('sc'); if (s && ZNQ.L.length > 1) s.insertAdjacentHTML('afterbegin', '<span class="zn-cn">第 ' + (ZNQ.i + 1) + '／' + ZNQ.L.length + ' 題</span>'); if (x && st === 3 && ZNQ.i < ZNQ.L.length - 1) { var n = document.createElement('button'); n.id = 'znNx'; n.textContent = '▶ 下一題'; x.parentNode.insertBefore(n, x); } };
document.addEventListener('keydown', function (e) { if (znOn() && (e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('zn-w')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('click', function (e) {
  var c = function (q) { return e.target.closest && e.target.closest(q); }, b, x; if (c('#sc')) { ZNQ = null; return; } if (c('#znNx')) { if (ZNQ) { ZNQ.i++; SH = null; show(ZNQ.L[ZNQ.i], 0); } return; }
  if ((b = c('[data-znat]'))) { x = +b.getAttribute('data-znat'); znPer($('#mbox [data-znh]').getAttribute('data-znh'), x < 0 ? null : x); return; }
  if ((b = c('[data-znok]'))) { $('#znOk').hidden = false; b.hidden = true; return; }
  if ((b = c('[data-znh]'))) { var id = b.getAttribute('data-znh'); $('#modal').classList.remove('on'); HQ.g = +id.charAt(0); HQ.c = id.slice(0, 3); HQ.id = id; $('#tabs button[data-t="h"]').click(); setTimeout(function () { var d = $('#hDet'); if (d) d.scrollIntoView({ block: 'start' }); }, 60); return; }
  if (c('[data-zjump]')) { x = $('#znbox'); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (!znOn() || !c('#pane')) return;
  if ((b = c('[data-znc]'))) { x = !!b.closest('.zn-ot'); ZN.c = b.getAttribute('data-znc'); if (!x) ZN.k = ''; ZN.list = 0; ZN.v = 'now'; ZN.pm = ''; ZN.dq = ''; ZN.all = 0; ZN.ms = 0; try { localStorage.setItem('zn_c', ZN.c); } catch (y) { } znDraw(); return; }
  if (c('[data-znlist]')) { ZN.list = ZN.list ? 0 : 1; ZN.n = 6; znDraw(); return; }
  if ((b = c('[data-znf]'))) { ZN.f = b.getAttribute('data-znf'); ZN.n = 6; znDraw(); return; } if (c('[data-znmore]')) { ZN.n += 6; znDraw(); return; }
  if ((b = c('[data-znk]'))) { ZN.k = b.getAttribute('data-znk'); ZN.list = 0; ZN.v = 'now'; ZN.pm = ''; ZN.dq = ''; ZN.all = 0; ZN.ms = 0; znDraw(); return; }
  if ((b = c('[data-znv]'))) { ZN.v = b.getAttribute('data-znv'); ZN.dq = ''; znDraw(); return; }
  if ((b = c('[data-zngo]'))) { x = $('#zn' + b.getAttribute('data-zngo')); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if ((b = c('[data-znre]'))) { znUp(b.closest('.zn-b')); return; } if (c('[data-znms]')) { ZN.ms = ZN.ms ? 0 : 1; znRe(1); return; }
  if ((b = c('[data-zndo]'))) { x = b.getAttribute('data-zndo'); ZN.dq = ZN.dq === x ? '' : x; $$('#zn2 [data-zndo]').forEach(function (y) { y.classList.toggle('on', y === b && !!ZN.dq); }); $('#znDo').innerHTML = znDo(ZNC); return; }
  if ((b = c('[data-zns]'))) { ZN.s = b.getAttribute('data-zns'); znRe(4); return; } if (c('[data-znall]')) { ZN.all = ZN.all ? 0 : 1; znRe(4); return; } if ((b = c('[data-znpm]'))) { ZN.pm = b.getAttribute('data-znpm'); znRe(5); return; }
  if ((b = c('[data-znshow]'))) { znShow(b.getAttribute('data-znshow').split('|').filter(function (k) { return qOf(k); })); return; }
  if ((b = c('[data-znp]'))) { znPer(b.getAttribute('data-znp')); return; }
  if ((b = c('[data-znq]'))) { x = b.getAttribute('data-znq'); if (!qOf(x)) return; ZNQ = null; QDR = ZNC.st; QDS = true; qDetail(x); }
});
