/* score/_verify_zone.js — 老師看板〔📊 成績專區〕（score/_zone_rt.js、score/_zone.js）的檢查（只印失敗的項目＋一行總結）
 * 假伺服器跑真的 Code.gs＋假資料（名單是「測試…」），絕對不送到真的成績表；Firebase 擋掉。
 * 每一個數字都用這個檔自己另外算一次再比（不用成績專區的程式算）。
 *   node score/_verify_zone.js                       全部螢幕、全部項目
 *   VP=1180x820 ONLY=num,text,ui,special,show,all,perf SHOT=資料夾 node score/_verify_zone.js
 * num 數字　text 全部題組（六百多組）的題目和選項都看得懂（沒有代號、沒有程式的字）　ui 每一顆按鈕、排版、字的大小、名字不外露　special 特別的情況　show 全班訂正　all 每一個題組都真的畫一次（成績專區、一位學生、全班訂正 4 步）　perf 資料很多的時候 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path');
const { make } = require('./_gas_stub.js'), SC = require('./_calc.js'), BANK = require('./_bank.js');
const URL0 = 'https://script.test/exec', PW = 'pw-zone', MIN = 6e4, H = 36e5, D = 24 * H, now = Date.now();
const VPS = (process.env.VP ? [process.env.VP] : ['1180x820', '1024x768', '1366x768', '1920x1080', '1280x720', '820x1180', '768x1024']).map(v => v.split('x').map(Number));
const ONLY = (process.env.ONLY || 'num,text,ui,special,show,all,perf').split(','), SHOT = process.env.SHOT || '';
let n = 0; const E = []; const ok = (c, m) => { n++; if (!c) E.push(m); };
const rnd = s => { let x = s; return () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; };
const SETA = 'g3gm_l34-x25', SETB = 'g3u1_1-1b', SETD = 'g3gm_g3m-x25', SETV = 'g3gm_vs-l3l', SETN = 'g3gm_dr-st', SETF = 'g3gm_g3f-x25';

/* ===== 假資料：SENT ＝ 我自己記的一份（拿來另外算）===== */
function seed() {
  const G = make({ TEACHER_PW: PW }), SENT = []; let u = 0;
  const rec = (id, set, qs, ago, o) => { o = o || {}; const t = now - ago, r = { id, set, name: (BANK[set] || {}).name || o.name || set, m: /gm_/.test(set) ? 'g' : 'q', raw: 100, src: o.src || 'school', dev: 'x', u: 'z' + (u++), t, qs, sec: 60 }; if (o.part) r.part = o.part;
    const j = G.post({ a: 'rec', r }); if (!j.ok && !j.me && !j.part) E.push('假資料送不進去 ' + id + ' ' + set + ' ' + JSON.stringify(j)); SENT.push({ id, cls: id.slice(0, 3), set, t, qs, pt: o.part ? qs.length : 0 }); };
  for (const [c, m] of [['304', 26], ['307', 24], ['311', 10], ['402', 5], ['410', 3]]) for (let s = 1; s <= m; s++) G.books['名單'].d.push([c, s, '測試' + c + '甲乙丙丁戊己庚辛壬癸'.charAt(s % 10) + s]);
  const Q = (set, idx, p, r) => idx.map(i => { const good = r() < p(i) ? 1 : 0, k = BANK[set] ? BANK[set].qs[i].o.length : 4, sel = good ? 0 : r() < .06 ? -1 : 1 + Math.floor(r() * (k - 1)); return [good, sel, sel === -1 ? 0 : 2 + Math.round(r() * 70) / 10, 0, .5, i]; });
  const seq = k => Array.from({ length: k }, (_, i) => i);
  /* 任務甲：304 班 24 位做了，有人做 2、3 次；307 班 20 位做 1 次 */
  for (let s = 1; s <= 24; s++) { const id = '304' + String(s).padStart(2, '0'), r = rnd(s * 77 + 5), ab = .3 + .65 * r(), p = i => [2, 7, 12].includes(i) ? ab * .45 : [4, 9].includes(i) ? ab * .8 : Math.min(.97, ab + .2);
    rec(id, SETD, Q(SETD, seq(25), p, r), 9 * D - s * MIN); if (s % 4) rec(id, SETB, Q(SETB, seq(5), p, r), 2 * D - s * MIN, { src: 'home' });
    const q1 = Q(SETA, seq(25), p, r); if (s === 11) q1.forEach(q => { q[3] = 1; q[2] = .4; }); if (s === 5) q1.splice(9); if (s === 7) q1.push([1, 0, 3, 0, .5, 2]);   /* 11 號按太快、5 號沒有做完、7 號同一題出現兩次（後面是訂正）*/
    rec(id, SETA, q1, 5 * H - s * MIN, s === 5 ? { part: 25 } : {}); if (s % 2 === 0) { const bad = q1.filter(q => !q[0]).map(q => q[5]).slice(0, 6); rec(id, SETA, Q(SETA, bad.concat(seq(40).slice(30, 40 - bad.length)), i => ab + .35, r), 3 * H - s * MIN, { src: 'home' }); } if (s % 6 === 0) rec(id, SETA, Q(SETA, seq(8), i => ab + .3, r), 1 * H - s * MIN); }
  for (let s = 1; s <= 20; s++) { const r = rnd(s * 31 + 9); rec('307' + String(s).padStart(2, '0'), SETA, Q(SETA, seq(25), i => .7, r), 26 * H - s * MIN); }
  /* 311：任務乙（只有 2 位）、沒有題目的任務、上鎖的期末題、左右對戰（題號不是 0、1、2…）、拖曳題、整句只對一部分、作廢 */
  rec('31101', SETB, [[1, 0, 3, 0, .5, 0], [0, 1, 3, 0, 0, 1], [1, 0, 3, 0, .5, 2], [0, 2, 3, 0, 0, 3], [1, 0, 3, 0, .5, 4]], 6 * D); rec('31102', SETB, [[1, 0, 3, 0, .5, 0], [1, 0, 3, 0, .5, 1], [1, 0, 3, 0, .5, 2], [1, 0, 3, 0, .5, 3], [1, 0, 3, 0, .5, 4]], 6 * D);
  rec('31103', SETN, [[1, 0, 3, 0, .5, 0], [0, 1, 3, 0, 0, 1], [1, 0, 3, 0, .5, 2]], 5 * D, { name: '測試 寫短文' });
  rec('31104', SETF, [[1, 0, 3, 0, .5, 0], [0, 1, 3, 0, 0, 1]], 4 * D, { name: '測試 期末' });
  const ix = BANK[SETV].ix; [5, 6, 7].forEach((s, j) => rec('3110' + s, SETV, ix.slice(5, 11).map((q, i) => { const g = (i + j) % 3 ? 1 : 0; return [g, g ? 0 : 1, 3, 0, .5, q]; }), 3 * D - s * MIN));
  const dt = BANK[SETD].qs.findIndex(q => q.dt && q.dt.length > 3); [5, 6, 7].forEach(s => rec('3110' + s, SETD, [[0, 1, 9, 0, 0, dt, '~1.2'], [1, 0, 3, 0, .5, 1], [0, 1, 3, 0, 0, 2]], 2 * D - s * MIN));
  rec('31108', SETA, [[0, 1, 9, 0, 0, 0, '~c3.5'], [1, 0, 3, 0, .5, 1]], 1 * D);
  rec('31109', SETA, [[0, 1, 3, 0, 0, 0]], 20 * H); { const R = G.books['紀錄'].d; R[R.length - 1][R[0].length - 1] = true; SENT.pop(); }
  /* 402：只有 1 位、做 9 次（折線圖的字不可以疊）*/
  for (let j = 0; j < 9; j++) { const r = rnd(j * 11 + 3); rec('40201', 'g4gm_l34-x25', Q('g4gm_l34-x25', seq(j ? 10 : 25), i => .4 + j * .06, r), (10 - j) * 5 * H); }
  return { G, SENT };
}
/* ===== 我自己算一次 ===== */
const band = v => v >= 80 ? 'hi' : v >= 60 ? 'mid' : 'lo', avg = a => a.reduce((x, y) => x + y, 0) / a.length;
const part = q => q[0] ? 1 : /^~c/.test(q[6] || '') ? +q[6].slice(2).split('.')[0] / +q[6].split('.')[1] : 0;
function first(qs) { const M = {}; qs.forEach(q => { if (!(q[5] in M)) M[q[5]] = q; }); return M; }
function mine(SENT, c, set, v) {
  const P = {}; SENT.filter(r => r.cls === c && r.set === set).sort((a, b) => a.t - b.t).forEach(r => (P[r.id] = P[r.id] || []).push(r)); const O = {};
  for (const id in P) { const L = P[id], done = L.filter(r => !r.pt), F = done[0] || L[0], use = v === 'first' ? [F] : L, M = {}; use.forEach(r => Object.assign(M, first(r.qs))); const qs = Object.values(M);
    /* 做一次 ＝ 跟別的分頁一樣（全部題目，訂正也算在題數裡面的就照伺服器）*/
    const acc = use.length === 1 ? Math.round(use[0].qs.reduce((s, q) => s + part(q), 0) / use[0].qs.length * 100) : qs.reduce((s, q) => s + part(q), 0) / qs.length * 100, fa = Math.round(F.qs.reduce((s, q) => s + part(q), 0) / F.qs.length * 100);
    O[id] = { M, qs, acc, first: fa, n: L.length, t0: L[0].t }; }
  return O;
}
const byQ = O => { const Q = {}; for (const id in O) O[id].qs.forEach(q => { const x = Q[q[5]] = Q[q[5]] || { i: q[5], n: 0, bad: 0, p: {} }; x.n++; if (!q[0]) x.bad++; x.p[q[1]] = (x.p[q[1]] || 0) + 1; }); return Object.values(Q).map(x => Object.assign(x, { rate: Math.round(x.bad / x.n * 100) })); };

async function open(br, vp, G) {
  const sv = await require('../tools/serve.js').serve(), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }), tag = vp.join('x') + '　';
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__GLFAST = 1; }, URL0);
  await ctx.route(/firebasedatabase\.app|firebaseio\.com|googleapis|gstatic/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams), b = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q); await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }); });
  const p = await ctx.newPage(); p.on('pageerror', x => E.push(tag + 'JS 例外：' + x.message)); await p.goto(sv.url.replace(/\/$/, '') + '/teacher/index.html'); await p.fill('#pw', PW); await p.click('#go'); await p.waitForSelector('#tabs button[data-t="u"]', { state: 'visible' });
  p.zn = async () => { await p.click('#tabs button[data-t="u"]'); await p.waitForTimeout(120); };
  p.cl = async q => { await p.evaluate(s => { const e = document.querySelector(s); if (!e) throw new Error('沒有這顆按鈕 ' + s); e.click(); }, q); await p.waitForTimeout(90); };
  p.go2 = async (c, k) => { await p.evaluate(([c2, k2]) => { ZN.c = c2; ZN.k = k2; ZN.list = 0; ZN.v = 'now'; ZN.pm = ''; ZN.dq = ''; ZN.all = 0; ZN.s = 'acc'; ZN.ms = 0; draw(); }, [c, k]); await p.waitForTimeout(90); };
  p.end = async () => { await ctx.close(); sv.close(); }; p.tag = tag; return p;
}
/* 畫面上看到的（文字、格子） */
const SEE = () => { const T = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : '', A = q => [...document.querySelectorAll(q)];
  return { big: T(document.querySelector('#zn1 .zn-big b')), who: T(document.querySelector('#zn1 .zn-big p')), dots: ['hi', 'mid', 'lo'].map(k => A('#zn1 .zn-ds u.' + k).length), oth: A('#zn1 .zn-ot button').map(b => [b.getAttribute('data-znc'), parseInt(T(b.querySelector('b'))), parseInt(T(b.querySelector('small'))), b.classList.contains('me')]),
    miss: T(document.querySelector('[data-znms]')), do: A('#zn2 [data-zndo]').map(b => [b.getAttribute('data-zndo'), parseInt(T(b.querySelector('b')))]), say: T(document.querySelector('#zn2 .zn-say')),
    top: A('#zn3 .zn-w').map(w => [w.getAttribute('data-znq'), parseInt(T(w.querySelector('.r b'))), T(w.querySelector('.r span')), T(w.querySelector('.zn-no')), T(w.querySelector('.zn-ok'))]), mix: A('#zn3 .zn-mx>div').map(d => [T(d.querySelector('p')), parseInt(T(d.querySelector(':scope>b')))]),
    cols: A('#zn4 thead button').map(b => [+T(b) - 1, b.className]), rows: A('#zn4 tbody tr').map(tr => ({ id: tr.querySelector('[data-znp]').getAttribute('data-znp'), v: T(tr.querySelector('em')), ic: T(tr.querySelector('.c0 i')), cells: [...tr.querySelectorAll('td')].map(td => td.className + (td.textContent ? '|' + td.textContent : '')) })),
    pg: A('#zn5 .zn-pg button').map(b => [b.getAttribute('data-znp'), T(b.querySelector(':scope>b')), T(b.querySelector('em'))]), pt: T(document.querySelector('#zn5 .zn-pt')), task: T(document.querySelector('.zn-now b')), view: T(document.querySelector('.zn-v.on')) }; };

async function num(p, SENT) {
  const t = p.tag + '數字 '; await p.zn(); await p.waitForTimeout(1300);
  for (const [c, set, v] of [['304', SETA, 'now'], ['304', SETA, 'first'], ['304', SETD, 'now'], ['304', SETB, 'now'], ['307', SETA, 'now'], ['311', SETB, 'now'], ['311', SETV, 'now'], ['311', SETD, 'now'], ['311', SETA, 'now']]) {
    await p.go2(c, set); if (v === 'first') await p.cl('[data-znv=first]'); await p.waitForTimeout(1050); const S = await p.evaluate(SEE), O = mine(SENT, c, set, v), ids = Object.keys(O), w = t + c + ' ' + set + ' ' + v + '：', A = avg(ids.map(i => O[i].acc));
    ok(+S.big === Math.round(A), w + '平均 ' + S.big + '，應該 ' + Math.round(A)); ok(S.who.startsWith(ids.length + ' 位做了'), w + '人數 ' + S.who); const B = k => ids.filter(i => band(Math.round(O[i].acc)) === k); ok(S.dots.join() === ['hi', 'mid', 'lo'].map(k => B(k).length).join(), w + '圓點 ' + S.dots);
    const other = ['304', '307', '311'].map(x => { const o = mine(SENT, x, set, 'first'), k = Object.keys(o); return k.length ? [x, avg(k.map(i => o[i].first)), k.length] : null; }).filter(Boolean).sort((a, b) => b[1] - a[1]); if (other.length > 1) ok(S.oth.map(x => x.slice(0, 3).join()).join(';') === other.map(x => [x[0], Math.round(x[1]), x[2]].join()).join(';'), w + '別班 ' + JSON.stringify(S.oth) + ' 應該 ' + JSON.stringify(other)); else ok(!S.oth.length, w + '沒有別班卻列了別班'); if (other.length > 1) ok(S.oth.filter(x => x[3]).map(x => x[0]).join() === c, w + '這一班沒有框起來');
    /* 題目：至少 3 個人做到（人少就看幾個人）才拿來下結論 */
    const Q = byQ(O), need = Math.min(3, ids.length); let QQ = Q.filter(x => x.n >= need); if (QQ.length < 3) QQ = Q; const qb = k => QQ.filter(x => band(100 - x.rate) === k).length;
    ok(JSON.stringify(S.do) === JSON.stringify([['q-lo', qb('lo')], ['q-mid', qb('mid')], ['q-hi', qb('hi')], ['s-lo', B('lo').length], ['s-mid', B('mid').length], ['s-hi', B('hi').length]]), w + '怎麼做 ' + JSON.stringify(S.do)); if (qb('lo')) ok(S.say.includes(qb('lo') + ' 題'), w + '那一句話 ' + S.say); if (B('lo').length) ok(S.say.includes(B('lo').length + ' 位'), w + '那一句話沒有說幾位 ' + S.say);
    const W = QQ.filter(x => x.bad).sort((a, b) => b.rate - a.rate || b.bad - a.bad); ok(S.top.length === Math.min(5, W.length), w + '錯最多的題數 ' + S.top.length); ok(S.top.map(x => x[1]).join() === W.slice(0, 5).map(x => x.rate).join(), w + '錯最多的 % ' + S.top.map(x => x[1]) + ' 應該 ' + W.slice(0, 5).map(x => x.rate));
    S.top.forEach(x => { const i = +x[0].split('#')[1], q = Q.find(y => y.i === i); ok(x[2] === '答錯（' + q.bad + '／' + q.n + '）', w + '第 ' + (i + 1) + ' 題 ' + x[2]); const b = BANK[set], j = b.ix ? b.ix.indexOf(i) : i; ok(x[4].includes(b.qs[j].o[0]) || b.qs[j].k === 'read', w + '第 ' + (i + 1) + ' 題的正確答案不對 ' + x[4]); });
    /* 大表：每一格 */
    ok(S.rows.length === ids.length, w + '大表人數'); ok(S.rows.every((r, k) => !k || O[S.rows[k - 1].id].acc >= O[r.id].acc - 1e-9), w + '大表沒有照分數排'); ok(S.cols.length === Math.min(25, Q.length), w + '大表題數 ' + S.cols.length); const rt = S.cols.map(x => Q.find(y => y.i === x[0]).rate); ok(rt.every((x, k) => !k || rt[k - 1] >= x), w + '大表的題目沒有照難 ➜ 容易排'); S.cols.forEach((x, k) => ok(x[1] === band(100 - rt[k]), w + '第 ' + (x[0] + 1) + ' 題的顏色'));
    let bad = 0; S.rows.forEach(r => { if (+r.v !== Math.round(O[r.id].acc)) bad++; r.cells.forEach((cell, k) => { const q = O[r.id].M[S.cols[k][0]], only = q && !q[0] && rt[k] <= 20, want = !q ? 'na' : q[0] ? 'ok' : only ? 'no on' : 'no'; if (cell.split('|')[0] !== want) bad++; if (q && !q[0] && !cell.split('|')[1]) bad++; }); }); ok(!bad, w + '大表有 ' + bad + ' 格不對'); n += S.rows.length * S.cols.length;
    /* 進步 */
    const S2 = v === 'now' && S.pg.length && /第 1 次 ➜ 現在/.test(await p.evaluate(() => (document.querySelector('#zn5 .zn-sw .on') || {}).textContent || '')); const N = mine(SENT, c, set, 'now');
    if (S2) { const L = Object.keys(N).filter(i => N[i].n > 1); ok(S.pg.length === L.length, w + '進步人數 ' + S.pg.length + ' 應該 ' + L.length); S.pg.forEach(x => { const o = N[x[0]], a = Math.round(o.first), b = Math.round(o.acc), d = b - a; ok(x[1] === (d > 0 ? '＋' + d : d < 0 ? '－' + -d : '0') && x[2] === a + ' ➜ ' + b, w + '進步 ' + x.join(' ') + ' 應該 ' + a + ' ➜ ' + b); }); }
  }
  /* 跟以前的任務比：以前最近 3 次任務的平均 */
  await p.go2('304', SETA); await p.cl('[data-znpm=own]'); const S = await p.evaluate(SEE), O = mine(SENT, '304', SETA, 'now'); let k = 0; for (const x of S.pg) { const id = x[0], B = SENT.filter(r => r.id === id && r.t < O[id].t0 && !r.pt).sort((a, b) => a.t - b.t).slice(-3).map(r => Math.round(r.qs.reduce((s, q) => s + part(q), 0) / r.qs.length * 100)); const a = Math.round(avg(B)), b = Math.round(O[id].acc); ok(x[2] === a + ' ➜ ' + b, t + '以前的任務 ' + id + ' ' + x[2] + ' 應該 ' + a + ' ➜ ' + b); k++; } ok(k === 24, t + '以前的任務人數 ' + k);
  /* 一位學生：每一題 */
  await p.cl('#zn4 [data-znp="30406"]'); await p.waitForTimeout(1050); const P = await p.evaluate(() => { const T = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; return { v: T(document.querySelector('#mbox .zn-big b')), p: T(document.querySelector('#mbox .zn-big p')), no: document.querySelectorAll('#mbox .zn-qr.no').length, ok: document.querySelectorAll('#mbox .zn-qr.ok').length, ch: [...document.querySelectorAll('#mbox .zn-ch button')].map(b => +b.textContent), li: [...document.querySelectorAll('#mbox li')].map(T) }; }), o6 = O['30406'], bad6 = o6.qs.filter(q => !q[0]).length;
  ok(+P.v === Math.round(o6.acc), t + '6 號 ' + P.v); ok(P.p === '答對 ' + (o6.qs.length - bad6) + '／' + o6.qs.length + ' 題', t + '6 號 ' + P.p); ok(P.no === bad6 && P.ok === o6.qs.length - bad6, t + '6 號每一題 ' + P.no + ' ' + P.ok); const R6 = SENT.filter(r => r.id === '30406' && r.set === SETA).sort((a, b) => a.t - b.t); ok(P.ch.join() === R6.map(r => Math.round(r.qs.reduce((s, q) => s + part(q), 0) / r.qs.length * 100)).join(), t + '6 號每一次 ' + P.ch); const w6 = first(R6[0].qs), fx = Object.values(w6).filter(q => !q[0]), now6 = fx.filter(q => o6.M[q[5]][0]).length; ok(P.li.some(x => x === '第 1 次錯 ' + fx.length + ' 題，現在會了 ' + now6 + ' 題'), t + '6 號那句話 ' + P.li.join('｜'));
  await p.cl('#mbox [data-znat="0"]'); ok(+(await p.evaluate(() => { document.querySelectorAll('#mbox [data-to]').forEach(d => { d.zt = 1e9; d.textContent = d.getAttribute('data-to'); }); return document.querySelector('#mbox .zn-big b').textContent; })) === P.ch[0], t + '點第 1 次看不到第 1 次的分數'); await p.cl('#mbox [data-znat="-1"]'); ok(await p.evaluate(() => document.querySelector('#mbox .zn-big b').getAttribute('data-to')) === String(Math.round(o6.acc)), t + '回到現在的成績'); await p.cl('#mx');
}
/* 最常搞混的字：直接試幾組 */
async function words(p) {
  const T = [['She’s tall.', 'He’s tall.', 'she|he'], ['He tall.', 'He’s tall.', '|’s'], ['Whose he?', 'Who’s he?', 'whose|who’s'], ['I is ten.', 'I am ten.', 'is|am'], ['This is a cat.', 'This is cat.', 'a|'], ['b', 'd', 'b|d'], ['👧 tall', '👦 tall', '👧|👦'], ['他 是 我的 爸爸。', '她 是 我的 爸爸。', '他|她'], ['她很高', '他很高', '她|他'], ['Is he a cook?', 'He is a cook.', null], ['I can’t swim.', 'I can swim.', 'n’t|'], ['Do you have a dog?', 'Does he have a cat?', null], ['in kitchen', 'in the kitchen', '|the']];
  const R = await p.evaluate(L => L.map(x => znDiff(x[0], x[1]).map(y => y.map(z => z.toLowerCase()).join('|'))), T); T.forEach((x, i) => { const g = R[i].join(';'); ok(x[2] == null ? !R[i].length || R[i].length <= 2 : g === x[2], p.tag + '搞混的字「' + x[0] + '」「' + x[1] + '」算成 ' + g); });
}
/* 全部題組：老師看得到的題目、選項沒有代號（r_bed_mom）、沒有 <b>、沒有 undefined */
async function text(p) {
  const R = await p.evaluate(() => { let n = 0; const L = [], bad = /<\/?[a-z]|\b(r|pt|px|jb|ic)_[a-z]+_?[a-zA-Z]*|undefined|NaN|\[object|&[a-z]+;/; for (const k in BANK) { const b = BANK[k]; if (!b.qs) continue; b.qs.forEach((q, j) => { if (!q) return; const i = b.ix ? b.ix[j] : j, T = [['題目', qText(q)]].concat((q.o || []).map((o, m) => ['選項' + m, optTxt(q, m)])); T.forEach(t => { n++; if (bad.test(String(t[1])) && !/^[aeiou]_e$/.test(String(t[1])) || String(t[1]) === '' || t[1] == null) L.push(k + '#' + i + ' ' + t[0] + '「' + String(t[1]).slice(0, 50) + '」'); }); }); } return [n, L.length, L.slice(0, 20)]; });
  n += R[0]; ok(!R[1], p.tag + '看不懂的題目或選項 ' + R[1] + ' 個：' + R[2].join('；'));
}
/* 排版：不超出、字夠大、字不疊、名字不外露 */
const LAY = () => { const O = []; const W = document.documentElement; if (W.scrollWidth > innerWidth + 1) O.push('整頁左右超出 ' + (W.scrollWidth - innerWidth));
  const root = document.querySelector('#modal.on #mbox .zn') || document.querySelector('#pane .zn'); if (!root) return ['沒有畫面']; const box = (document.querySelector('#modal.on #mbox') || document.querySelector('#pane')).getBoundingClientRect(), L = [], tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let x;
  while ((x = tw.nextNode())) { if (!x.nodeValue.trim()) continue; const e = x.parentElement, cs = getComputedStyle(e); if (cs.visibility === 'hidden' || !e.offsetParent && cs.position !== 'fixed') continue; const fs = parseFloat(cs.fontSize), g = e.closest('.zn-gw'); if (fs < (e.closest('thead') ? 17.5 : 18)) O.push('字太小 ' + fs.toFixed(1) + '「' + x.nodeValue.trim().slice(0, 14) + '」'); const r = document.createRange(); r.selectNodeContents(x); [...r.getClientRects()].forEach(q => { if (q.width < 2 || q.height < 2) return; if (!g && (q.right > box.right + 1 || q.left < box.left - 1)) O.push('字超出 「' + x.nodeValue.trim().slice(0, 14) + '」' + Math.round(q.right - box.right)); if (!g) L.push([q.left, q.top + q.height * .16, q.right, q.bottom - q.height * .16, x.nodeValue.trim().slice(0, 12), e]); }); }
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (a[5] === b[5]) continue; const w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]); if (w > 2 && h > 2 && !(a[5].closest('.zn-nav') || b[5].closest('.zn-nav'))) O.push('字疊在一起「' + a[4] + '」「' + b[4] + '」'); }
  [...root.querySelectorAll('button')].forEach(b => { if (!b.offsetParent) return; const r = b.getBoundingClientRect(); if (!b.closest('.zn-gw') && r.height < 45) O.push('按鈕太小 ' + Math.round(r.height) + '「' + b.textContent.trim().slice(0, 12) + '」'); if (b.scrollWidth > b.clientWidth + 2 && !b.closest('.zn-gw')) O.push('按鈕裡的字超出「' + b.textContent.trim().slice(0, 14) + '」'); });
  return [...new Set(O)].slice(0, 12); };
async function ui(p, br) {
  const t = p.tag + '畫面 ', lay = async m => { await p.evaluate(() => { document.querySelectorAll('.zn-b').forEach(b => b.classList.add('go')); document.querySelectorAll('.zn [data-to]').forEach(d => { d.zt = 1e9; d.textContent = d.getAttribute('data-to'); }); }); await p.waitForTimeout(60); const O = await p.evaluate(LAY); n += 20; O.forEach(x => E.push(t + m + '：' + x)); };
  await p.zn(); await p.go2('304', SETA); await lay('一打開'); if (p.viewportSize().width >= 1180) { const g = await p.evaluate(() => { const e = document.querySelector('.zn-gw'); return [document.querySelectorAll('#zn4 thead button').length, e.scrollWidth - e.clientWidth, document.querySelector('#zn4 td').offsetWidth]; }); ok(g[0] === 25 && g[1] <= 0 && g[2] >= 27, t + '25 題的大表要往右滑才看得完 ' + g); }
  /* ①②③ 一打開沒有學生名字（可以投影）；點了才有 */
  const leak = () => p.evaluate(() => ['#zn1', '#zn2', '#zn3'].filter(q => /測試/.test((document.querySelector(q) || {}).textContent || ''))); ok(!(await leak()).length, t + '一打開就看得到學生名字 ' + await leak()); await p.cl('[data-znms]'); ok((await leak()).join() === '#zn1', t + '還沒做：點了看不到名字'); await lay('還沒做打開'); await p.cl('[data-znms]'); ok(!(await leak()).length, t + '還沒做收不起來');
  for (const k of ['q-lo', 'q-mid', 'q-hi', 's-lo', 's-mid', 's-hi']) { const dis = await p.evaluate(q => document.querySelector('[data-zndo="' + q + '"]').disabled, k); if (dis) continue; await p.cl('[data-zndo="' + k + '"]'); const c = await p.evaluate(() => [document.querySelectorAll('#znDo [data-znq],#znDo [data-znp]').length, parseInt(document.querySelector('.zn-do .on b').textContent), document.querySelectorAll('.zn-do .on').length]); ok(c[0] === Math.min(c[1], 30) && c[2] === 1, t + k + ' 清單 ' + c); await lay(k); }
  await p.cl('.zn-do .on'); ok(await p.evaluate(() => !document.querySelector('#znDo').textContent), t + '再點一次沒有收起來');
  await p.cl('[data-zns=seat]'); const sid = await p.evaluate(() => [...document.querySelectorAll('#zn4 [data-znp]')].map(b => b.getAttribute('data-znp'))), qs = await p.evaluate(() => [...document.querySelectorAll('#zn4 thead button')].map(b => +b.textContent)); ok(sid.join() === sid.slice().sort().join() && qs.every((x, i) => !i || qs[i - 1] < x), t + '照座號：沒有照順序'); await lay('照座號'); await p.cl('[data-znall]'); ok(await p.evaluate(() => document.querySelectorAll('#zn4 thead button').length > 25), t + '看全部題目'); await lay('全部題目'); await p.cl('[data-znall]');
  await p.cl('[data-znpm=own]'); await lay('跟以前比'); await p.cl('[data-znv=first]'); ok(await p.evaluate(() => /第 1 次的成績/.test(document.querySelector('#zn1 .zn-big').textContent)), t + '第 1 次沒有寫清楚'); await lay('第 1 次');
  for (const k of ['1', '2', '3', '4', '5']) { await p.cl('[data-zngo="' + k + '"]'); await p.waitForTimeout(650); const y = await p.evaluate(q => { const r = document.querySelector('#zn' + q).getBoundingClientRect(), nav = document.querySelector('.zn-nav').getBoundingClientRect(), end = scrollY + innerHeight >= document.documentElement.scrollHeight - 3; return [Math.round(r.top - nav.bottom), end, nav.top]; }, k); ok((y[0] > -4 && y[0] < 60) || y[1] || (k === '2' && p.viewportSize().width >= 1500), t + '第 ' + k + ' 塊沒有捲到 ' + y); }
  await p.evaluate(() => scrollTo(0, 0)); await p.cl('[data-znlist]'); await lay('任務清單'); let c = await p.evaluate(() => document.querySelectorAll('.zn-tk').length); ok(c === 3, t + '任務清單 ' + c); await p.cl('[data-znf=H]'); c = await p.evaluate(() => [...document.querySelectorAll('.zn-tk')].map(b => b.getAttribute('data-znk')).join()); ok(c === SETB, t + '回家做的 ' + c); await p.cl('[data-znf=L]'); await p.cl('[data-znk="' + SETD + '"]'); ok(await p.evaluate(() => ZN.k) === SETD, t + '換任務沒有換'); await lay('換任務');
  await p.go2('304', SETA); await p.cl('#zn1 [data-znc="307"]'); ok(await p.evaluate(() => ZN.c + ZN.k) === '307' + SETA, t + '點別班沒有看那一班的同一個任務'); await lay('307'); await p.cl('.zn-c[data-znc="304"]');
  for (const id of ['30401', '30406', '30411', '30405']) { await p.go2('304', SETA); await p.cl('#zn4 [data-znp="' + id + '"]'); await lay('學生 ' + id); { const c = await p.evaluate(() => { const s = getComputedStyle(document.querySelector('.zn-per'), '::before'), m = document.querySelector('#modal'); return [s.position, s.backgroundColor, Math.round(parseFloat(s.width)) >= innerWidth - 20, Math.round(parseFloat(s.height)) >= innerHeight - 2, /測試/.test(m.textContent) && m.textContent.match(/測試/g).length]; }); ok(c[0] === 'fixed' && c[1] === 'rgb(5, 7, 13)' && c[2] && c[3] && c[4] === 1, t + '學生 ' + id + ' 的視窗後面看得到別人 ' + c); } if (id === '30411') ok(await p.evaluate(() => /按太快/.test(document.querySelector('#mbox').textContent)), t + '11 號沒有寫按太快'); if (id === '30405') ok(await p.evaluate(() => /只做到第 9 題/.test(document.querySelector('#mbox').textContent)), t + '5 號沒有寫只做到第幾題'); if (await p.$('#mbox [data-znok]')) { await p.cl('#mbox [data-znok]'); await lay('學生 ' + id + ' 答對的'); } await p.cl('#mx'); }
  await p.go2('402', 'g4gm_l34-x25'); await p.cl('#zn4 [data-znp="40201"]'); await p.evaluate(() => { document.querySelector('#modal').scrollTop = 1e6; }); await lay('做 9 次'); await p.cl('#mbox [data-znat="8"]'); await lay('第 9 次'); if (SHOT) await p.screenshot({ path: SHOT + '/nine_' + p.viewportSize().width + '.png' }); await p.cl('#mbox [data-znh]'); ok(await p.evaluate(() => TAB === 'h' && HQ.id === '40201' && !!document.querySelector('#hDet')), t + '全部成績沒有打開'); await p.zn(); ok(await p.evaluate(() => !!document.querySelector('.zn-c.on')), t + '回不來');
  /* 一題的詳解：數字跟大表一樣 */
  await p.go2('304', SETA); const w = await p.evaluate(() => { const b = document.querySelector('#zn3 .zn-w'); b.click(); return b.querySelector('.r span').textContent; }); await p.waitForTimeout(120); const dq = await p.evaluate(() => { const o = [...document.querySelectorAll('#mbox .opt')].map(x => +/（(\d+)）/.exec(x.textContent)[1]), late = /沒有作答：(\d+)/.exec(document.querySelector('#mbox').textContent); return [o, late ? +late[1] : 0]; }), m = /（(\d+)／(\d+)）/.exec(w); ok(dq[0].reduce((a, b) => a + b, 0) + dq[1] === +m[2] && +m[2] - dq[0][0] === +m[1], t + '詳解的數字跟清單不一樣 ' + w + ' ' + JSON.stringify(dq)); await p.cl('#mx');
  if (SHOT) { await p.evaluate(() => { document.querySelectorAll('.zn-b').forEach(b => znUp(b)); }); await p.waitForTimeout(2000); await p.screenshot({ path: SHOT + '/zone_' + p.viewportSize().width + '.png', fullPage: true }); }
}
async function special(p) {
  const t = p.tag + '特別 '; await p.zn(); await p.go2('410', ''); ok(await p.evaluate(() => /還沒有成績/.test(document.querySelector('#pane').textContent)), t + '沒有成績的班');
  await p.go2('311', SETN); let x = await p.evaluate(() => [document.querySelector('#zn3').textContent, document.querySelectorAll('#zn2 [data-zndo^=q]').length, document.querySelectorAll('#zn4 tbody tr').length]); ok(/沒有選擇題/.test(x[0]) && !x[1] && x[2] === 1, t + '沒有題目的任務 ' + x); await p.cl('#zn4 [data-znp]'); await p.cl('#mx');
  await p.go2('311', SETF); ok(await p.evaluate(() => /有上鎖/.test(document.querySelector('#zn3').textContent) && !!document.querySelector('#zn3 a[href*="tfin2"]')), t + '上鎖的題目');
  await p.go2('311', SETD); x = await p.evaluate(() => document.querySelector('#zn3 .zn-w').textContent.replace(/\s+/g, ' ')); ok(/放錯 3 次/.test(x) || /位選/.test(x), t + '拖曳題 ' + x);
  await p.go2('311', SETA); x = await p.evaluate(() => [document.querySelector('#zn1 .zn-big b').getAttribute('data-to'), document.querySelectorAll('#zn4 tbody tr').length]); ok(x[0] === '80' && x[1] === 1, t + '整句只對一部分、作廢的不算 ' + x);
  ok(await p.evaluate(() => { const A = ALL; ALL = []; let e = ''; try { ZN.c = ''; draw(); } catch (y) { e = y.message; } const r = document.querySelector('#pane').textContent; ALL = A; return !e && /還沒有成績/.test(r); }), t + '完全沒有資料的時候');
  /* 寫法：學生不寫「他」、不寫程式的字 */
  await p.go2('304', SETA); x = await p.evaluate(() => { const L = []; ['#zn1', '#zn2', '#zn4', '#zn5'].forEach(q => { const e = document.querySelector(q); if (/他|undefined|NaN|null|\[object/.test(e.textContent)) L.push(q + ' ' + /.{0,8}(他|undefined|NaN|null|\[object).{0,8}/.exec(e.textContent)[0]); }); return L; }); ok(!x.length, t + '不該有的字 ' + x);
}
async function show(p) {
  const t = p.tag + '全班訂正 '; await p.zn(); await p.go2('304', SETA); const L = await p.evaluate(() => document.querySelector('#zn3 .zn-go').getAttribute('data-znshow').split('|')); await p.cl('#zn3 .zn-go');
  for (let k = 0; k < L.length; k++) for (let s = 0; s < 4; s++) { await p.waitForTimeout(s === 2 ? 700 : 60); const x = await p.evaluate(() => { const S = document.querySelector('#show'), b = S.querySelector('.sb').getBoundingClientRect(); return [S.classList.contains('on'), SH.k, SH.st, (S.querySelector('.zn-cn') || {}).textContent, S.scrollHeight - S.clientHeight, Math.round(innerHeight - b.bottom), !!document.querySelector('#znNx'), /測試/.test(S.textContent), Math.round(S.querySelector('.sst').getBoundingClientRect().top)]; });
    ok(x[0] && x[1] === L[k] && x[2] === s, t + '第 ' + (k + 1) + ' 題第 ' + (s + 1) + ' 步 ' + x); ok(x[3] === '第 ' + (k + 1) + '／' + L.length + ' 題', t + '第幾題 ' + x[3]); ok(x[8] >= 0, t + '最上面被切掉 ' + x[8]); if (p.viewportSize().width > p.viewportSize().height) ok(x[4] <= 2 && x[5] >= 0, t + '第 ' + (k + 1) + ' 題第 ' + (s + 1) + ' 步超出螢幕 ' + x[4]); ok(x[6] === (s === 3 && k < L.length - 1), t + '下一題的按鈕 ' + k + s); ok(!x[7], t + '投影看得到名字'); if (s < 3) await p.cl('#sn'); else if (k < L.length - 1) await p.cl('#znNx'); }
  await p.cl('#sc'); ok(await p.evaluate(() => !document.querySelector('#show').classList.contains('on') && ZNQ === null), t + '結束沒有關掉');
  /* 別的分頁的全班訂正不可以受影響 */
  await p.cl('#zn3 .zn-w'); await p.cl('#sh'); ok(await p.evaluate(() => !document.querySelector('.zn-cn')), t + '單獨一題不應該有「第幾題」'); await p.cl('#sc');
}
/* 每一個題組都真的畫一次：8 位假學生亂答 ➜ 整頁、一位學生的視窗、全班訂正 4 步：沒有錯、沒有怪字、不超出 */
async function all(p) {
  const t = p.tag + '全部題組 '; await p.zn(); await p.evaluate('window.__LAY=' + LAY.toString()); const KEYS = await p.evaluate(() => Object.keys(BANK).filter(k => BANK[k].qs && BANK[k].qs.length && !/^g.(td|lv|v|l)_|^g.gm_xm-|^g.gm_(spl|splw|splm|rdc)-/.test(k)).map(k => k.replace(/^g\*/, 'g3')));
  for (let a = 0; a < KEYS.length; a += 25) { const R = await p.evaluate(async L => { const out = [], bad = /undefined|NaN|\[object|\bnull\b/, keep = ALL, base = ALL.filter(r => r.qs && r.qs.length)[0]; let n = 0, sd = 7; const rnd = () => (sd = (sd * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, say = (k, m) => { if (out.length < 12) out.push(k + ' ' + m); };
      for (const k of L) { try { const b = bankOf(k), c = k[1] === '3' ? '304' : '402', M = b.qs.length, P = []; for (let i = 0; i < Math.min(25, M); i++) { const x = M <= 25 ? i : Math.floor(rnd() * M); if (!P.includes(x)) P.push(x); }
          ALL = []; for (let s = 1; s <= 8; s++) { const qs = P.map(j => { const q = b.qs[j], g = rnd() < .55 ? 1 : 0, m = (q.o || []).length, r = [g, g ? 0 : rnd() < .08 || m < 2 ? -1 : 1 + Math.floor(rnd() * (m - 1)), 2 + Math.round(rnd() * 50) / 10, 0, .5, b.ix ? b.ix[j] : j]; if (!g && q.dt && q.dt.length > 2) r.push('~' + (rnd() < .5 ? '1' : '0.2')); return r; }), ok = qs.filter(q => q[0]).length; ALL.push(Object.assign({}, base, { id: c + '0' + s, cls: c, seat: s, set: k, name: b.name || k, qs, n: qs.length, ok, acc: Math.round(ok / qs.length * 100), src: 'school', x: false, pt: 0, t: Date.now() - s * 6e4, fast: 0 })); }
          TAB = 'u'; ZN.c = c; ZN.k = k; ZN.list = 0; ZN.v = 'now'; ZN.pm = ''; ZN.dq = ''; ZN.all = 0; ZN.ms = 0; draw(); document.querySelectorAll('.zn-b').forEach(z => z.classList.add('go')); let T = document.querySelector('#pane').textContent, y; n += 3; if ((y = bad.exec(T))) say(k, '整頁有怪字 ' + T.slice(Math.max(0, y.index - 20), y.index + 14)); if (!document.querySelector('#zn4 tbody tr')) say(k, '沒有大表'); y = window.__LAY(); if (y.length) say(k, '整頁 ' + y.slice(0, 3).join('；'));
          znPer(c + '01'); n += 2; T = document.querySelector('#mbox').textContent; if ((y = bad.exec(T))) say(k, '一位學生有怪字 ' + T.slice(Math.max(0, y.index - 20), y.index + 14)); y = window.__LAY(); if (y.length) say(k, '一位學生 ' + y.slice(0, 3).join('；')); document.querySelector('#modal').classList.remove('on');
          const W = document.querySelector('#zn3 .zn-go'); if (W) { const Q = W.getAttribute('data-znshow').split('|'); for (const q of Q.slice(0, 2)) for (let s = 0; s < 4; s++) { ZNQ = { L: Q, i: Q.indexOf(q) }; QDR = ZNC.st; QDS = true; show(q, s); n += 2; const S = document.querySelector('#show'); T = S.textContent; if ((y = bad.exec(T)) || /\b(r|pt|px)_[a-z]+/.test(T)) say(k, '投影第 ' + (s + 1) + ' 步有怪字 ' + T.slice(0, 60)); if (S.scrollWidth > S.clientWidth + 1) say(k, '投影第 ' + (s + 1) + ' 步左右超出'); if (S.querySelector('.sst').getBoundingClientRect().top < 0) say(k, '投影第 ' + (s + 1) + ' 步上面被切掉'); } document.querySelector('#sc').click(); }
        } catch (e) { say(k, '停住 ' + e.message); } } ALL = keep; return [n, out]; }, KEYS.slice(a, a + 25)); n += R[0]; R[1].forEach(x => E.push(t + x)); }
  ok(KEYS.length > 600, t + '只有 ' + KEYS.length + ' 組'); console.log('題組 ' + KEYS.length + ' 組都畫過了');
}
async function perf(br) {
  const { G } = seed(), R = G.books['紀錄'].d, base = R.slice(1); for (let k = 1; k <= 60; k++) base.forEach((r, i) => { const x = r.slice(); x[0] = new Date(now - 10 * D - k * D - i * 1e3).toISOString(); x[21] = 'p' + k + '_' + i; R.push(x); });
  const p = await open(br, [1180, 820], G); const m = await p.evaluate(() => { const T = []; TAB = 'u'; for (const c of ['304', '307']) { ZN.c = c; ZN.k = ''; const t0 = performance.now(); draw(); T.push(Math.round(performance.now() - t0)); } return [ALL.length, Math.max(...T)]; }); ok(m[1] < 1500, '資料很多（' + m[0] + ' 筆）的時候畫一次要 ' + m[1] + ' 毫秒'); console.log('資料 ' + m[0] + ' 筆，畫一次 ' + m[1] + ' 毫秒'); await p.end();
}
(async () => {
  const br = await chromium.launch(); const has = k => ONLY.includes(k);
  for (const vp of VPS) { const { G, SENT } = seed(), N0 = G.books['紀錄'].d.length, first1 = vp === VPS[0]; const p = await open(br, vp, G); try { if (has('num') && first1) { await num(p, SENT); await words(p); } if (has('text') && first1) await text(p); if (has('ui')) await ui(p, br); if (has('special') && first1) await special(p); if (has('show')) await show(p); if (has('all') && first1) await all(p); } catch (x) { E.push(p.tag + '檢查停住了：' + x.message.split('\n')[0]); } ok(G.books['紀錄'].d.length === N0, p.tag + '成績表被改到了'); await p.end(); }
  if (has('perf')) await perf(br); await br.close(); const U = [...new Set(E)]; U.slice(0, 60).forEach(x => console.log('✖ ' + x)); console.log('成績專區：' + n + ' 項，' + U.length + ' 失敗'); process.exit(U.length ? 1 : 0);
})();
