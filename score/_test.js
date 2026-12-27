/* score/_test.js — 成績紀錄的規則和 Apps Script（用 _gas_stub.js 跑真的 Code.gs），只印失敗項和一行總結
 *   node score/_test.js
 */
const SC = require('./_calc.js'), { make } = require('./_gas_stub.js');
let n = 0, bad = 0;
const eq = (a, b, m) => { n++; const A = JSON.stringify(a), B = JSON.stringify(b); if (A !== B) { bad++; console.log('✗ ' + m + '：得到 ' + A + '，應該 ' + B); } };
const ok = (c, m) => { n++; if (!c) { bad++; console.log('✗ ' + m); } };
/* 時間：2026-10-07（星期三）台灣 10:00 */
const NOW = Date.parse('2026-10-07T10:00:00+08:00'), MON = Date.parse('2026-10-05T00:00:00+08:00');
eq(SC.weekStart(NOW), MON, '本週從星期一 00:00（台灣）開始');
eq(SC.weekStart(MON - 1), MON - 7 * 864e5, '星期日 23:59 是上一週');
/* 登入防呆 */
eq(SC.checkId('30405').cls, '304', '30405 ＝ 304 班'); eq(SC.checkId('30405').seat, 5, '30405 ＝ 5 號');
eq(SC.checkId('30505').err, 'cls', '沒有 305 班'); eq(SC.checkId('30400').err, 'seat', '座號 00 不行'); eq(SC.checkId('30441').err, 'seat', '座號 41 不行');
eq(SC.checkId('3040').err, 'len', '要 5 碼'); eq(SC.checkId('40205', 3).err, 'grade', '三年級網站擋四年級'); eq(SC.checkId('41005').g, 4, '410 班');
/* 課後班 400（使用者 2026-10-09 E9～E11）：四年級、座號 01～30、不放進班際比較 */
eq(SC.checkId('40001').g, 4, '40001 ＝ 四年級課後班'); eq(SC.checkId('40030').cls, '400', '40030 可以'); eq(SC.checkId('40031').err, 'seat', '課後班 31 號擋下來');
eq(SC.checkId('40019', 3).err, 'grade', '三年級網站擋課後班 400（只有四年級）'); eq(SC.checkId('39001').err, 'cls', '沒有 390 班');
eq(SC.cname('400'), '400 課後班', '400 叫「課後班」'); eq(SC.cname('402'), '402 班', '402 班');
ok(SC.classes([{ id: '40001', cls: '400', acc: 90, s: 80, count: 1, prog: null }], 4, null).every(x => x.cls !== '400'), '班際比較沒有課後班');
{ const v = SC.view([{ id: '40001', cls: '400', g: 4, set: 'g4u1_1-1b', m: 'q', acc: 80, s: 70, n: 5, ok: 4, fast: 0, raw: 3000, t: NOW, u: 'x', qs: [] }], { id: '40001', set: 'g4u1_1-1b', u: 'y' }, NOW, true);
  ok(v && !v.err && v.delta === null, '課後班學生看自己的成績不會壞（沒有 delta）'); }
eq(SC.checkId('30430').seat, 30, '座號 30 可以'); eq(SC.checkId('30431').err, 'seat', '座號 31 擋下來（01～30，使用者 2026-10-09）');
/* 2026-10-12 D 第 4 件：練習時間、天天練、班際平均每一個人、每一班都有最強的一項 */
{ const q = (ok, sec) => [ok, 0, sec, 0, 1, 0];
  const R = [{ id: '30401', cls: '304', g: 3, set: 'g3u1_a', m: 'q', acc: 40, s: 30, n: 5, ok: 2, fast: 0, t: NOW - 864e5, u: 'a', qs: [q(1, 8), q(1, 8), q(0, 8), q(0, 8), q(0, 8)] },
    { id: '30401', cls: '304', g: 3, set: 'g3u1_a', m: 'q', acc: 80, s: 70, n: 5, ok: 4, fast: 0, t: NOW, u: 'b', qs: [q(1, 6), q(1, 6), q(1, 6), q(1, 6), q(0, 6)] },
    { id: '30701', cls: '307', g: 3, set: 'g3u1_a', m: 'q', acc: 100, s: 90, n: 5, ok: 5, fast: 3, t: NOW, u: 'c', qs: [q(1, 1), q(1, 1), q(1, 1), q(1, 2), q(1, 2)] },
    { id: '30702', cls: '307', g: 3, set: 'g3gm_g6', m: 'mem', acc: null, s: null, n: 0, ok: 0, fast: 0, sec: 90, t: NOW, u: 'd', qs: [] }];
  const P = SC.students(R), a = P.filter(p => p.id === '30401')[0], b = P.filter(p => p.id === '30701')[0], m = P.filter(p => p.id === '30702')[0];
  eq([a.count, a.sec, a.days, a.prog], [2, 70, 2, 40], '小華：對 2 題也算 ＋1（F4）、練習時間 70 秒、練了 2 天、進步 ＋40');
  eq(b.count, 0, '太快亂按超過一半（5 題按了 3 題）不算練習次數');
  eq(m.sec, 90, '記憶配對的練習時間 ＝ 整場秒數');
  const C = SC.classes(P, 3, { '304': 25, '307': 2 }), c4 = C.filter(c => c.cls === '304')[0], c7 = C.filter(c => c.cls === '307')[0];
  eq([c4.cntP, c7.cntP, c7.secP], [0.1, 0.5, 45], '班際平均每一個人：除以全班人數（304 班 25 人練 2 次 ＝ 0.1、307 班 2 人練 1 次 ＝ 0.5；307 班太快亂按那一次不算時間 ＝ 90 秒 ÷ 2）');
  eq(SC.secOf(R[2]), 0, '太快亂按超過一半：這一次的練習時間不算（D8）');
  eq(SC.secOf({ m: 'q', n: 5, fast: 1, qs: [q(1, 8), q(1, 8), [1, 0, 0.5, 1, 1, 0], q(1, 8), q(1, 8)] }), 32, '只有一題太快亂按：那一題的秒數不算');
  const A = SC.clsAwards(C);
  eq(Object.keys(A.rk), ['sec', 'acc', 'prog'], '班級三種：最認真練習的班、成績最優的班、進步最多的班（❤ 最用心的班 2026-10-16 C5 第 3 題 A 拿掉）');
  eq([A.rk.sec.map(x => x.cls), A.rk.prog.map(x => x.cls)], [['307', '304'], ['304']], '最認真練習的班 ＝ 平均每一個人練習時間；進步最多只有進步的班');
  ok(!A.best['311'], '沒有人做的班沒有獎');
  const v2 = SC.view(R, { id: '30401' }, NOW, true, { '304': 25 });
  eq([v2.me.sec, v2.me.days, v2.me.pf, v2.me.pt, v2.cls1.prog, v2.crk.prog.rk], [70, 2, 40, 80, '304', 1], '學生拿到：練習時間、天數、進步從 40 分到 80 分、班級名次');
  ok(v2.top.sec && v2.rk.sec, '學生也有 ⏱ 練習時間榜');
  /* 第一次進榜或名次上升才演（rk0 ＝ 這一次以前的名次） */
  const v3 = SC.view(R, { id: '30401', u: 'b' }, NOW, true, { '304': 25 });
  eq([v3.rk.sec.cls, v3.rk0.sec.cls, v3.rk.prog.cls, v3.rk0.prog.cls], [1, null, 1, null], '小華這一次：最認真練習 第一次進榜（這一次以前 答錯的 都 還沒 改對 ＝ B 0% 不上榜；這一次 改對了 ＝ 上榜，2026-10-21）、進步最多 第一次進榜');
  /* 上週的練習時間（比上週多 練習 N 分鐘） */
  const LW = R.concat([{ id: '30401', cls: '304', g: 3, set: 'g3u1_b', m: 'q', acc: 60, s: 50, n: 5, ok: 3, fast: 0, t: MON - 864e5, u: 'e', qs: [q(1, 4), q(1, 4), q(1, 4), q(0, 4), q(0, 4)] }]);
  eq(SC.view(LW, { id: '30401' }, NOW, true).me.secPrev, 20, '上週練了 20 秒（這週 70 秒 ➜ 比上週多）'); }
/* 2/3 門檻：5 題對 4 題才算；6 題對 4 題算 */
ok(SC.counts(2, 5, 'q', 0) && SC.counts(0, 5, 'q', 2) && !SC.counts(5, 5, 'q', 3) && !SC.counts(0, 0, 'q', 0), '練習次數做完就算（F4）；太快亂按超過一半不算'); eq(SC.need(5), 4, '5 題要對 4 題');
/* 總分百分制：答對 60 ＋ 速度 40（Q1-A） */
eq(SC.s100([[1, 0, 1, 0, 1], [1, 0, 1, 0, 1], [1, 0, 1, 0, 1], [1, 0, 1, 0, 1], [1, 0, 1, 0, 1]]), 100, '全對又最快 ＝ 100');
/* 2026-10-26 第二十八次：📝 25／50 題 挑戰 ＝ 答對 一題 4／2 分（跟 速度 無關；沒 做完 的 題目 算 0 分）*/
eq(SC.xN('g3gm_g3m-x25'), 25, '三年級 25 題'); eq(SC.xN('g4gm_mt-x50'), 50, '四年級 50 題'); eq(SC.xN('g3gm_g3m-q1'), 0, '一般 遊戲 不是 挑戰');
{ const q = (ok) => [ok, ok ? 0 : 1, 3, 0, ok ? .2 : 0, 0],   /* 答錯 的 第 5 格 一定 是 0（🔓 解碼 任務 除外 ＝ 放對 幾成）*/ mk = (set, a, b) => SC.clean({ id: set[1] === '3' ? '30401' : '40201', set, m: 'g', qs: Array.from({ length: a }, (_, i) => q(i < b ? 1 : 0)), t: Date.now() }, Date.now());
  eq(mk('g3gm_g3m-x25', 25, 21).s, 84, '25 題 答對 21 ＝ 84 分'); eq(mk('g4gm_mt-x50', 50, 47).s, 94, '50 題 答對 47 ＝ 94 分'); eq(mk('g3gm_g3m-x25', 10, 10).s, 40, '25 題 只 做 10 題 全對 ＝ 40 分');
  /* 2026-11-01 第三十八次 第 7 點：現場任務（lc:1）＝ 正確率；回家 h25 照舊 答對 ✕ 4 */
  eq(SC.clean({ id: '30401', set: 'g3gm_g3m-x25', m: 'g', lc: 1, qs: Array.from({ length: 10 }, (_, i) => i < 9 ? [1, 0, 3, 0, .5, i] : [0, 1, 3, 0, 0, i]), t: Date.now() }, Date.now()).s, 90, '現場任務 25 題 只 答 10 題 對 9 題 ＝ 90 分（正確率）');
  eq(SC.clean({ id: '30401', set: 'g3gm_g3m-h25', m: 'g', lc: 1, qs: Array.from({ length: 10 }, (_, i) => [1, 0, 3, 0, .5, i]), t: Date.now() }, Date.now()).s, 40, '🏠 h25 不 用 正確率（10 題 對 10 題 ＝ 40）');
  eq(SC.clean({ id: '30401', set: 'g3gm_g3m-x25', m: 'g', qs: Array.from({ length: 25 }, (_, i) => i ? q(1) : [0, 1, 9, 0, .75, 180]), t: Date.now() }, Date.now()).s, 99, '2026-10-29 🔓 解碼 任務 放對 3／4 ＝ 那一題 拿 3 分（24 題 對 ＋ 0.75 ＝ 99 分）');
  eq(SC.xN('g3gm_g3m-n25'), 25, '新 25 題'); eq(SC.xN('g4gm_mt-n50'), 50, '新 50 題');
  eq(mk('g3gm_g3m-x50', 50, 50).acc, 100, '正確率 照舊'); }
eq(SC.s100([[1, 0, 10, 0, 1 / 3], [1, 0, 10, 0, 1 / 3], [1, 0, 10, 0, 1 / 3], [1, 0, 10, 0, 1 / 3], [1, 0, 10, 0, 1 / 3]]), 73.3, '全對但每題剩 1/3 時間 ＝ 60＋13.3');
eq(SC.s100([[0, 1, 1, 1, 0], [0, 2, 1, 1, 0], [1, 0, 1, 1, .9], [1, 0, 1, 1, .9], [0, 3, 1, 1, 0]]), 38.4, '亂猜對 2 題 ＝ 24＋14.4');
/* 第一百一十九次：整句 打字 大寫＋句點 各 一格（I am tall. 打 i am tall ＝ 3／5）*/
eq(SC.s100([[0, 1, 9, 0, .6, 0, '~c3.5']]), 36, '一題 i am tall ＝ 60 ✕ 3／5 ＝ 36');
eq(SC.s100([[0, 1, 9, 0, .6, 0, '~c3.5'], [1, 0, 1, 0, 1]]), 68, '部分 給分＋全對 一題 ＝ 18＋50');
eq(SC.s100([[0, 1, 9, 0, 0, 0, '~x3.5']]), 0, '格式 不對 的 ~ 不給分');
/* 個人：每一組取最近一次再平均；次數一天最多 3；進步 ＝ 最近一次 − 上一次 */
let u = 0;
const rec = (id, set, ok5, t, o) => Object.assign({ t: t, id: id, g: +id[0], cls: id.slice(0, 3), seat: +id.slice(3), set: set, name: '', n: 5, ok: ok5, acc: ok5 * 20, s: ok5 * 12,
  raw: ok5 * 600, fast: 0, src: 'school', dev: 'd', u: 'u' + (u++), qs: [0, 1, 2, 3, 4].map(i => [i < ok5 ? 1 : 0, i < ok5 ? 0 : 1, 3, 0, i < ok5 ? .5 : 0]), x: false }, o || {});
const H = 36e5, R = [
  rec('30405', 'g3u1_1-1b', 3, MON + H), rec('30405', 'g3u1_1-1b', 4, MON + 2 * H), rec('30405', 'g3u1_1-1b', 5, MON + 3 * H), rec('30405', 'g3u1_1-1b', 5, MON + 4 * H), rec('30405', 'g3u1_1-1b', 5, MON + 5 * H),
  rec('30405', 'g3u1_2b', 4, MON + 6 * H),
  rec('30407', 'g3u1_1-1b', 5, MON + H), rec('30407', 'g3u1_1-1b', 5, MON + 30 * H),
  rec('30409', 'g3u1_1-1b', 2, MON + H), rec('30409', 'g3u1_1-1b', 5, MON + 2 * H, { fast: 3 }),
  rec('31101', 'g3u1_1-1b', 3, MON + H), rec('31101', 'g3u1_1-1b', 5, MON + 2 * H), rec('31101', 'g3u1_2b', 2, MON + H), rec('31101', 'g3u1_2b', 3, MON + 2 * H),
  rec('30701', 'g3u1_1-1b', 4, MON + H), rec('30701', 'g3u1_1-1b', 4, MON + 2 * H, { x: true })
];
const P = {}; SC.students(R).forEach(p => { P[p.id] = p; });
eq(P['30405'].acc, 90, '個人正確率 ＝ 每組最近一次（100、80）的平均');
eq(P['30405'].count, 4, '同一組一天最多算 3 次（4 次算 3）＋另一組 1 次；對 3 題那次不算');
eq([P['30405'].prog, P['30405'].keep], [null, true], '保持 100 不算進平均（另一組只做 1 次）➜ 沒有進步數字、🔥 保持滿分');
eq(P['30407'].keep, true, '上次 100、這次 100 ＝ 🔥 保持滿分'); eq(P['30407'].prog, null, '保持滿分沒有進步數字');
eq(P['30409'].prog, null, '秒按超過一半的那一次不拿來比');
eq(P['30701'].acc, 80, '作廢的不算');
eq(P['31101'].prog, 30, '進步 ＝ 每組（最近一次 − 上一次）的平均：(+40 ＋ +20) ÷ 2');
/* 排名：同分同名次；正確率同分比總分 */
const rk = SC.rank([{ id: 'a', acc: 90, s: 50 }, { id: 'b', acc: 90, s: 60 }, { id: 'c', acc: 90, s: 60 }, { id: 'd', acc: 80, s: 99 }], 'acc');
eq(rk.map(x => x.id + x.rk), ['b1', 'c1', 'a3', 'd4'], '同分比總分，總分也同 ＝ 同名次');
/* ── Apps Script（真的 Code.gs） ── */
const G = make({ TEACHER_PW: 'pw-test' });
eq(G.get({}).app, 'score', 'doGet 有回應');
const body = (id, set, ok5, extra) => ({ a: 'rec', r: Object.assign({ id, set, name: 'x', raw: 3000, src: 'school', dev: 'abc', u: id + set + ok5 + (extra && extra.k || ''), t: Date.now(),
  qs: [0, 1, 2, 3, 4].map(i => [i < ok5 ? 1 : 0, i < ok5 ? 0 : 2, 4.2, 0, i < ok5 ? .6 : 0]) }, extra || {}) });
let v = G.post(body('30405', 'g3u1_1-1b', 4));
ok(v.saved && !v.dup, '存了一筆'); eq(G.books['紀錄'].d.length, 2, '紀錄表多一列');
v = G.post(body('30405', 'g3u1_1-1b', 4)); ok(v.dup, '同一個編號再送一次不會重複存（沒網路補送）'); eq(G.books['紀錄'].d.length, 2, '重複的沒有存');
eq(G.books['紀錄'].d[1][SC.CI['總分百分制']], 67.2, '伺服器自己算總分百分制（對 4 題 48 ＋ 速度 4 ✕ 8 ✕ 0.6 ＝ 19.2）');
eq(G.post({ a: 'rec', r: { id: '30505', set: 'g3u1_1-1b', qs: [[1, 0, 1, 0, 1]] } }).err, 'bad', '沒有這一班 ➜ 不存');
eq(G.post({ a: 'rec', r: { id: '30405', set: 'x<script>', qs: [[1, 0, 1, 0, 1]] } }).err, 'bad', '題組代號不對 ➜ 不存');
for (let s = 1; s <= 12; s++) G.post(body('304' + String(s + 10).padStart(2, '0'), 'g3u1_1-1b', s % 2 ? 5 : 4));
G.post(body('30701', 'g3u1_1-1b', 3)); G.post(body('40205', 'g4u1_1-1b', 5));
/* 2026-10-12 D 第 7 件：〔🔒 開關〕 */
{ eq(G.post({ a: 'lock', pw: 'wrong', cls: ['304'], keys: ['g3rv_u1-t0-0'], on: true }).err, 'pw', '〔🔒 開關〕要老師密碼');
  const L1 = G.post({ a: 'lock', pw: 'pw-test', cls: ['304', '307'], keys: ['g3rv_u1-t0-0', 'g3rv_gm-g3', 'g4rv_u1-t0-0', 'x<b>'], on: true }).locks;
  eq(L1, { '304': ['g3rv_gm-g3', 'g3rv_u1-t0-0'], '307': ['g3rv_gm-g3', 'g3rv_u1-t0-0'] }, '鎖 304、307 兩班；別的年級、亂寫的代號不收');
  eq(G.post({ a: 'lock', pw: 'pw-test', cls: ['307'], keys: ['g3rv_gm-g3'], on: false }).locks['307'], ['g3rv_u1-t0-0'], '307 班開一個，其他照舊');
  const an = G.get({ a: 'locks', g: '3' }); eq(an.any, ['g3rv_gm-g3', 'g3rv_u1-t0-0'], '沒登入：只知道任何一班鎖了哪些主題');
  ok(!/30[47]/.test(JSON.stringify(an)), '沒登入拿到的不寫哪幾班（D6 第 13 題）');
  eq([G.get({ a: 'tasks', id: '30405' }).locks, G.get({ a: 'tasks', id: '30701' }).locks, G.get({ a: 'tasks', id: '31101' }).locks], [['g3rv_gm-g3', 'g3rv_u1-t0-0'], ['g3rv_u1-t0-0'], []], '登入了：只拿自己班的');
  eq(G.post({ a: 'teacher', pw: 'pw-test' }).locks['304'].length, 2, '老師看板拿得到全部');
  G.post({ a: 'lock', pw: 'pw-test', cls: ['304', '307'], keys: ['g3rv_u1-t0-0', 'g3rv_gm-g3'], on: false }); eq(G.get({ a: 'locks', g: '3' }).any, [], '全部開'); }
/* 2026-10-17 第八次 第 10 題 甲＋乙：〔🔒 開關〕的開放時間（LOCKT） */
{ const H = 36e5, now = Date.now();
  eq(G.post({ a: 'lockt', pw: 'wrong', cls: ['304'], keys: ['g3rv_u1-t0-0'], from: now, to: now + H }).err, 'pw', '開放時間要老師密碼');
  let r = G.post({ a: 'lockt', pw: 'pw-test', cls: ['304'], keys: ['g3rv_u1-t0-0'], from: now - H, to: now + H });
  eq(r.lockt['304']['g3rv_u1-t0-0'], [now - H, now + H], '存好 304 的開放時間');
  eq(G.get({ a: 'tasks', id: '30405' }).locks, [], '在時間裡 ＝ 開著');
  G.post({ a: 'lockt', pw: 'pw-test', cls: ['304'], keys: ['g3rv_u1-t0-0'], from: now + H, to: now + 2 * H });
  eq(G.get({ a: 'tasks', id: '30405' }).locks, ['g3rv_u1-t0-0'], '還沒到 ＝ 鎖住');
  eq(G.get({ a: 'locks', g: '3' }).any, ['g3rv_u1-t0-0'], '沒登入也知道鎖住');
  eq(G.get({ a: 'tasks', id: '30701' }).locks, [], '別班不受影響');
  G.post({ a: 'lockt', pw: 'pw-test', cls: ['304'], keys: ['g3rv_u1-t0-0'], from: now - 2 * H, to: now - H });
  eq(G.get({ a: 'tasks', id: '30405' }).locks, ['g3rv_u1-t0-0'], '過了 ＝ 鎖住（結束了）');
  r = G.post({ a: 'lock', pw: 'pw-test', cls: ['304'], keys: ['g3rv_u1-t0-0'], on: false });
  ok(!r.lockt['304'], '按 🔓 ＝ 時間拿掉');
  eq(G.get({ a: 'tasks', id: '30405' }).locks, [], '時間拿掉以後 ＝ 開著');
  G.post({ a: 'lock', pw: 'pw-test', cls: ['304'], keys: ['g3rv_gm-g3'], on: true });
  r = G.post({ a: 'lockt', pw: 'pw-test', cls: ['304'], keys: ['g3rv_gm-g3'], from: now - H, to: now + H });
  ok(!r.locks['304'] && r.lockt['304']['g3rv_gm-g3'], '一直鎖的主題設定時間 ＝ 改成照時間開');
  r = G.post({ a: 'lockt', pw: 'pw-test', cls: ['304'], keys: ['g3rv_gm-g3'], from: null, to: null });
  ok(!r.lockt['304'], 'from 空白 ＝ 拿掉時間');
  eq(SC.lktClean({ '304': { 'g4rv_x': [1, 2], 'g3rv_a': [5, 3], 'g3rv_b': [1, 9] }, '999': { 'g3rv_c': [1, 2] } }), { '304': { 'g3rv_b': [1, 9] } }, '讀不懂的、別的年級、時間反過來的 都丟掉'); }
v = G.get({ a: 'view', id: '30405', set: 'g3u1_1-1b' });
ok(v.boards && v.top.acc.cls.length >= 10 && v.top.acc.cls.every(x => x.rk <= 10), '學生只看得到前 10 名');
ok(v.top.acc.grade.every(x => x.id[0] === '3'), '全年級榜只有三年級');
ok(v.rk.acc.cls === null || v.rk.acc.cls <= 10, '自己不在前 10 名 ➜ 沒有名次數字');
eq(Object.keys(v).sort(), ['boards', 'caw', 'classes', 'cls', 'cls1', 'crk', 'cut', 'g', 'id', 'keep', 'me', 'mycls', 'rk', 'set', 'tiers', 'top', 'week'], '學生看得到的只有這些（沒有別人的名次；crk ＝ 自己班的名次；tiers ＝ 排行榜上的人的 ⚔ 戰力階級）');
ok(Object.keys(v.tiers || {}).every(function (id) { return JSON.stringify(v.top || []).indexOf(id) >= 0 || id === v.id; }), 'tiers 只有 排行榜 上 出現 的 人');
ok(v.set.others.length <= 10 && v.set.others.every(x => typeof x === 'number'), '作答中名次只拿到別人前 10 個分數（沒有 5 碼）');
eq(v.classes.map(c => c.cls), ['304', '307', '311'], '班級長條 ＝ 同年級三班');
eq(G.post({ a: 'teacher', pw: 'wrong' }).err, 'pw', '老師密碼錯 ➜ 拒絕');
const T = G.post({ a: 'teacher', pw: 'pw-test' }); ok(T.ok && T.rows.length === 15, '老師密碼對 ➜ 全部紀錄（' + (T.rows && T.rows.length) + '）');
eq(G.post({ a: 'set', pw: 'pw-test', boards: false }).boards, true, '〔🏆 學生排行榜 開／關〕刪掉了（2026-10-17 C9 第 9 題 B）：舊的看板按了也不會關');
v = G.get({ a: 'view', id: '30405', set: 'g3u1_1-1b' }); ok(v.boards && v.top, '學生平板永遠看得到排行榜');
const uu = G.books['紀錄'].d[1][SC.CI['編號']]; eq(G.post({ a: 'void', pw: 'pw-test', u: uu, v: true }).ok, true, '老師作廢一筆');
eq(SC.fromRow(G.books['紀錄'].d[1]).x, true, '作廢那一筆打勾了');
eq(G.post({ a: 'void', pw: 'nope', u: uu, v: false }).err, 'pw', '沒密碼不能作廢');
eq(G.get({ a: 'who', id: '30405' }).name, null, '名單開關預設關 ➜ 不給名字');
/* 2026-10-09 名單：只給老師（要密碼）；學生端就算 ROSTER 開著也拿不到姓名（Q4） */
G.P.ROSTER = 'on'; G.books['名單'].d.push(['304', 5, '測試'], ['304班', '06', ' 王小明 '], [307, 1, '李大華'], ['304', 31, '座號超過'], ['305', 2, '沒有這班'], ['304', 7, ''], ['', '', '']);
eq(G.get({ a: 'who', id: '30405' }).name, null, '學生端拿不到姓名（ROSTER 開著也一樣）');
ok(JSON.stringify(G.get({ a: 'view', id: '30405', set: 'g3u1_1-1b' })).indexOf('測試') < 0, '學生看排行榜也拿不到姓名');
eq(G.post({ a: 'teacher', pw: 'wrong' }).roster, undefined, '密碼錯 ➜ 沒有名單');
eq(G.post({ a: 'teacher', pw: 'pw-test' }).roster, [['304', 5, '測試'], ['304', 6, '王小明'], ['307', 1, '李大華']], '老師拿到名單（304班／06／前後空白都讀得懂；座號 31、沒有的班、空白姓名不收）');
const noPw = make({}); eq(noPw.post({ a: 'teacher', pw: '' }).err, 'pw', '沒設定密碼 ➜ 看板打不開');

/* ══ 2026-10-08 對話 D：遊戲、Review 1 也記成績 ══ */
eq(SC.COLS[SC.COLS.length - 1], '作廢', '「作廢」還是最後一欄（老師在試算表打 TRUE）');
ok(!SC.counts(5, 5, 'g', 0) && SC.counts(4, 6, 'g', 0) && SC.counts(1, 6, 'g', 3) && !SC.counts(6, 6, 'g', 4), '遊戲練習次數 ＋1：第一次作答 ≧ 6 題、太快亂按不超過一半');
ok(SC.counts(0, 0, 'mem'), '🃏 記憶配對：玩完整場就算 1 次');
eq(['g3u1_1-1b', 'g4gm_g1', 'g3r1_i1_1', 'g4r1_rv2', 'g3x_1'].map(k => SC.cat(k).t), ['📝 複習題', '🎮 遊戲', '📘 Review 1', '📘 Review 1', ''], '題組代號 ➜ 類別');
const GQ = (n, okN, extra) => Array.from({ length: n }, (_, i) => [i < okN ? 1 : 0, i < okN ? 0 : 2, 3, 0, i < okN ? .8 : 0, i]);
const G2 = make({ TEACHER_PW: 'pw' });
const grec = (id, set, n, okN, o) => G2.post({ a: 'rec', r: Object.assign({ id, set, name: 'g', m: 'g', raw: 99999, fix: 2, src: 'school', dev: 'd', u: id + set + n + okN + Math.random(), t: Date.now(), qs: GQ(n, okN) }, o || {}) });
v = grec('30405', 'g3gm_g1', 30, 27);
ok(v.saved && v.gtop && v.gtop.list.length === 1 && v.gtop.rk === 1, '遊戲送出去 ➜ 回傳這個遊戲本班前 10 名（' + JSON.stringify(v.gtop) + '）');
let row = SC.fromRow(G2.books['紀錄'].d[1]);
eq([row.m, row.n, row.ok, row.acc, row.fix, row.raw], ['g', 30, 27, 90, 2, 99999], '遊戲一筆：30 題第一次作答、對 27 題、90 分、訂正成功 2、原始分數照存（驚喜卡的大分數不算進成績）');
eq(G2.books['紀錄'].d[1][SC.CI['類別']], '🎮 遊戲', '試算表「類別」欄 ＝ 🎮 遊戲');
eq(row.s, SC.s100(GQ(30, 27)), '遊戲的總分 ＝ 答對 60 ＋ 速度 40（跟複習題同一個算法）');
eq(grec('30405', 'g3gm_g1', 11, 11, { m: 'q' }).err, 'bad', '題目（不是遊戲）超過 10 題 ➜ 不存');
eq(grec('30405', 'g4gm_g1', 12, 12).err, 'bad', '題組的年級跟登入的年級不一樣 ➜ 不存');
v = G2.post({ a: 'rec', r: { id: '30405', set: 'g3gm_g6', name: 'm', m: 'mem', mp: 13, mw: 5, sec: 180, raw: 4000, src: 'school', dev: 'd', u: 'mem1', t: Date.now(), qs: [[1, 0, 1, 0, 1]] } });
ok(v.saved && !v.gtop, '🃏 記憶配對存得進去（沒有前 10 名）');
const mrow = G2.books['紀錄'].d[G2.books['紀錄'].d.length - 1], mr = SC.fromRow(mrow);
eq([mr.m, mr.acc, mr.s, mr.mp, mr.mw, mr.sec, mr.qs.length, mrow[SC.CI['正確率']]], ['mem', null, null, 13, 5, 180, 0, ''], '記憶配對：沒有正確率、總分（試算表空白），只有配完幾對、翻錯幾次、用幾秒');
grec('30406', 'g3gm_g1', 20, 20); grec('30406', 'g3gm_g1', 20, 10); grec('30407', 'g3gm_g1', 15, 9);
v = G2.get({ a: 'view', id: '30407', set: 'g3gm_g1', gt: '1' });
eq(v.gtop.list.map(x => x.id + ':' + x.rk + ':' + x.acc), ['30406:1:100', '30405:2:90', '30407:3:60'], '這個遊戲本班前 10 名：每個人最好的一次，正確率高的在前');
let PS = {}; SC.students(G2.books['紀錄'].d.slice(1).map(SC.fromRow)).forEach(p => { PS[p.id] = p; });
eq([PS['30405'].acc, PS['30405'].count, PS['30405'].fix], [90, 2, 2], '個人：記憶配對不算進正確率；遊戲 1 次＋記憶配對 1 次 ＝ 2 次；訂正成功加起來');
eq(PS['30406'].acc, 50, '個人：同一個遊戲取最近一次（20 題對 10 題 ＝ 50）');
const QQ = SC.questions(G2.books['紀錄'].d.slice(1).map(SC.fromRow).filter(r => r.set === 'g3gm_g1'));
ok(QQ.some(q => q.k === 'g3gm_g1#29' && q.bad > 0), '錯題用「題庫第幾題」當鑰匙（遊戲的題目順序每次都不一樣）');
for (let d = 0; d < 4; d++) grec('31101', 'g3r1_i1_1', 12, 12);
eq(SC.students(G2.books['紀錄'].d.slice(1).map(SC.fromRow)).filter(p => p.id === '31101')[0].count, 3, '同一個遊戲一天最多算 3 次');
eq(grec('40205', 'g4r1_i1_1', 12, 12).saved, true, 'Review 1 遊戲三、四年級共用：成績算在登入的年級（g4r1_…）');
ok(G2.post({ a: 'rec', r: { id: '30405', set: 'g3r1_rv1', name: 'rv', m: 'q', raw: 3000, src: 'school', dev: 'd', u: 'rv1', t: Date.now(), qs: GQ(4, 3) } }).saved, 'Review 1 頁的 📝 複習存得進去（g3r1_rv1）');
eq(SC.pick(G2.books['紀錄'].d.slice(1).map(SC.fromRow), { g: 3, cat: 'game' }).length, 5, '老師看板「類別」篩選：🎮 遊戲');
const T2 = G2.post({ a: 'void', pw: 'pw', u: 'mem1', v: true }); ok(T2.ok && SC.fromRow(G2.books['紀錄'].d.filter(r => r[SC.CI['編號']] === 'mem1')[0]).x, '作廢打勾在最後一欄（新的欄位）');

/* ══ 老師派任務（2026-10-09 E）══ */
{ const H = 36e5, N = Date.parse('2026-10-09T10:00:00+08:00');
  const A = { id: 'a', items: ['g4gm_g1', 'g4u1_1-1b'], from: N - H, to: N + H }, Bf = { id: 'b', items: ['g4gm_g2'], from: N + 2 * H, to: N + 3 * H }, C = { id: 'c', items: ['g4gm_g3'], from: N - 3 * H, to: N - 2 * H };
  eq(SC.tkLock([], 'g4gm_g1', N).k, 'free', '沒有任務 ➜ 全部開放（E2-A）');
  eq(SC.tkLock([A], 'g4gm_g1', N).k, 'open', '任務裡、時段裡 ➜ 開');
  eq(SC.tkLock([A], 'g4gm_g5', N).k, 'off', '有任務正在進行，沒被指定的 ➜ 🔒');
  eq(SC.tkLock([Bf], 'g4gm_g5', N).k, 'free', '任務還沒開始：其他的照常開放');
  eq(SC.tkLock([Bf], 'g4gm_g2', N).k, 'soon', '任務裡的還沒到時間 ➜ 🔒 幾點開放');
  eq(SC.tkLock([C], 'g4gm_g3', N).k, 'end', '過了截止時間 ➜ 🔒 已經截止（老師刪掉或改期限才開）');
  eq(SC.tkLock([C], 'g4gm_g5', N).k, 'free', '只有截止的任務：其他的照常開放');
  eq(SC.tkLock([A, C], 'g4gm_g3', N).k, 'end', '截止的不會因為別的任務正在進行就開');
  eq(SC.tkLock([A, Object.assign({}, A, { id: 'h', to: N + 5 * H })], 'g4gm_g1', N).to, N + 5 * H, '同時有兩個任務都有它 ➜ 截止照晚的');
  eq(SC.tkLock([A], 'g4gm_g1', N + H + 1).k, 'end', '截止那一刻以後就不能開始');
  eq(SC.tkClean({ g: 4, cls: ['402', '304', '400'], items: ['g4gm_g1', 'g3gm_g1', 'x'], from: 2, to: 1 }, N), null, '截止比開始早 ➜ 不收');
  const t = SC.tkClean({ g: 4, name: '  回家作業 ', cls: ['402', '304', '400', '402'], items: ['g4gm_g1', 'g3gm_g1', 'g4gm_job-memory'], nm: { g4gm_g1: '⚡ 閃電' }, from: N, to: N + H }, N);
  eq([t.name, t.cls, t.items], ['回家作業', ['402', '400'], ['g4gm_g1', 'g4gm_job-memory']], '派任務：別的年級的班、別的年級的題目不收；課後班 400、職業單字收');
  const G3 = make({ TEACHER_PW: 'pw' });
  eq(G3.post({ a: 'task', pw: 'x', op: 'set', t }).err, 'pw', '派任務要老師密碼');
  let j = G3.post({ a: 'task', pw: 'pw', op: 'set', t: Object.assign({}, t, { id: 't1', from: Date.now() - H, to: Date.now() + H }) });
  ok(j.ok && j.tasks.length === 1 && G3.books['任務'].d.length === 2, '任務存進試算表「任務」分頁（一個任務一列）');
  G3.post({ a: 'task', pw: 'pw', op: 'set', t: Object.assign({}, t, { id: 't2', name: '課堂', cls: ['406'], from: Date.now() - H, to: Date.now() + H }) });
  j = G3.post({ a: 'task', pw: 'pw', op: 'set', t: Object.assign({}, t, { id: 't1', from: Date.now() - H, to: Date.now() + 2 * H }) });
  ok(j.tasks.length === 2 && j.tasks.filter(x => x.id === 't1')[0].to > Date.now() + 1.9 * H, '改時間 ＝ 同一個任務換掉（不會變兩個）');
  G3.post({ a: 'rec', r: { id: '40205', set: 'g4gm_g1', name: 'g', m: 'g', raw: 1, src: 'school', dev: 'd', u: 'tk1', t: Date.now(), qs: GQ(8, 8) } });
  let v2 = G3.get({ a: 'tasks', id: '40205' });
  ok(v2.ok && v2.now > 0 && v2.tasks.length === 1 && v2.tasks[0].id === 't1', '學生只拿到自己班的任務（402 沒有 406 的）');
  eq(v2.tasks[0].done, ['g4gm_g1'], '學生拿到「我做完了哪些」');
  ok(!JSON.stringify(v2).match(/姓名|roster/), '學生拿任務不會拿到名單');
  eq(G3.get({ a: 'tasks', id: '40001' }).tasks.length, 1, '課後班 400 也拿得到任務');
  eq(G3.get({ a: 'tasks', id: '30405' }).tasks.length, 0, '三年級拿不到四年級的任務');
  ok(G3.post({ a: 'teacher', pw: 'pw' }).tasks.length === 2, '老師看板拿得到全部任務');
  j = G3.post({ a: 'task', pw: 'pw', op: 'del', id: 't2' }); ok(j.ok && j.tasks.length === 1 && G3.books['任務'].d.length === 2, '刪掉任務（試算表那一列也清掉）');
  eq(G3.post({ a: 'task', pw: 'pw', op: 'set', t: { g: 4, cls: [], items: ['g4gm_g1'], from: 1, to: 2 } }).err, 'task', '沒有班級的任務不收');
}

/* ══ 以後的新題目、新遊戲（使用者第 9 題）：每一個有題目或遊戲的網頁都要接上成績系統 ══ */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const BANK = require('./_build.js'), SITES = require('./_sites.js');
const pages = [];
fs.readdirSync(ROOT).filter(d => fs.statSync(path.join(ROOT, d)).isDirectory() && !/^\.|node_modules/.test(d)).forEach(d =>
  fs.readdirSync(path.join(ROOT, d)).filter(f => /\.html$/.test(f)).forEach(f => pages.push(path.join(d, f))));
let nG = 0, nT = 0, nR = 0;
pages.forEach(f => {
  const h = fs.readFileSync(path.join(ROOT, f), 'utf8'), game = /<section id="gend">/.test(h), tq = /id="tqGo"/.test(h), rv = /id="rvBtn"/.test(h);
  if (!game && !tq && !rv) return;
  nG += game; nT += tq; nR += rv;
  ok(/<script src="\.\.\/score\/url\.js"><\/script>/.test(h) && /\nSCH=\{/.test(h) && /function scEnd\(/.test(h), f + '：有題目或遊戲，卻沒有接上成績系統');
  if (game) { const M = JSON.parse(h.match(/var BANK=[\s\S]*?, META=(\[[\s\S]*?\]), SURP=/)[1]), tag = h.match(/var SCTAG="(\w+)"/)[1], g = +h.match(/var SCG=(\d)/)[1];
    M.forEach(m => ok(BANK[(g ? 'g' + g : 'g*') + tag + '_' + m.id], f + '：遊戲 ' + m.id + ' 在老師看板的題庫找不到')); }
  if (rv) ok(/var SCRV="r\d"/.test(h), f + '：Review 1 頁的 📝 複習沒有代號');
  /* 網頁裡的程式要能跑（2026-10-08 抓到：註解裡寫了 </script>，整段程式被切斷） */
  (h.match(/<script>[\s\S]*?<\/script>/g) || []).forEach((x, i) => { try { new (require('vm').Script)(x.slice(8, -9)); } catch (er) { ok(false, f + '：第 ' + (i + 1) + ' 段程式有語法錯誤：' + er.message); } });
});
ok(nG >= 5 && nT >= 8 && nR >= 2, '找得到全部的遊戲頁（' + nG + '）、複習題頁（' + nT + '）、Review 1 複習頁（' + nR + '）');
/* 2026-12-25 第一百五十次：⚔️ 左右對戰每一個主題的每一題 ➜ 成績記的「第幾題」（q.i）在老師看板題庫要對到同一題。
   以前 72 個主題對到別的題目、13 個主題沒有題目（老師看板錯題分析、現場任務「全班錯最多」都寫錯）➜ vs/_more.js 的 ix、vs/_build.js 的 MEMLB */
{ const VT = require('path').join(__dirname, '..', 'vs', 't'), LS = JSON.parse(require('fs').readFileSync(VT + '/list.json', 'utf8')), N = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[^a-z㐀-鿿ㄅ-ㄩ0-9]/g, '');
  const TEA = require('fs').readFileSync(require('path').join(__dirname, '..', 'teacher', 'index.html'), 'utf8'), i0 = TEA.indexOf('function bankOf(set){'), i1 = TEA.indexOf('function qOf(k){'), i2 = TEA.indexOf('\n', i1);
  ok(i0 > 0 && i1 > i0, '老師看板：找不到 bankOf／qOf'); const qOf = new Function('BANK', 'F2B4', 'F2BX', 'f2Ld', TEA.slice(i0, i1) + TEA.slice(i1, i2) + '\nreturn qOf;')(BANK, null, null, () => {});
  [3, 4].forEach(g => LS[g].forEach(tp => { if (tp.enc) return;   /* 期末〔新版〕＝ 加密，題目對照由 vs/_verify_f2.js 量 */
    const src = require('fs').readFileSync(VT + '/' + g + '_' + tp.k + '.js', 'utf8'), D = eval('(' + src.slice(src.indexOf('VST(') + 4, src.lastIndexOf(')')) + ')'); let bad = 0, ex = '';
    D.qs.forEach((q, j) => { const r = qOf('g' + g + 'gm_vs-' + tp.k + '#' + (q.i != null ? q.i : j)), x = r && r.q, A = [q.ot ? q.ot[0] : '', q.o[0], q.ae].map(N).filter(Boolean), B = x ? [x.o && x.o[0], x.ae, x.q].map(N).filter(Boolean) : [];
      if (!x || !A.some(a => B.some(z => z === a || (a.length > 2 && z.indexOf(a) >= 0) || (z.length > 2 && a.indexOf(z) >= 0)))) { bad++; if (!ex) ex = '第 ' + q.i + ' 題 ' + (q.ae || '') + ' ➜ ' + (x ? x.ae : '沒有題目'); } });
    ok(!bad, '⚔️ ' + g + ' 年級 ' + tp.k + '：老師看板題目對不上 ' + bad + ' 題（' + ex + '）'); })); }
/* 2026-12-27：整句中文（以前會寫成「你聽到哪一句」「他是誰他是我的哥哥」「🙋 句尾是 .」）＝ 每一個英文整句都要有中文、有標點、沒有題目的字、沒有代號 */
{ const BKZ = require('./_bank.js'); ok(BKZ.zmiss.length === 0, '整句中文還是空白的：' + BKZ.zmiss.slice(0, 5).map(x => x[0] + ' ' + x[2]).join('、')); ok(!BKZ.okZ('你聽到哪一句', 'She is my mother.') && !BKZ.okZ('🙋 句尾是 .', 'She is your mom.') && !BKZ.okZ('他是我的哥哥', 'He is my brother.') && BKZ.okZ('他是我的哥哥。', 'He is my brother.'), 'okZ 抓不到錯的整句中文');
  Object.keys(BKZ).forEach(k => (BKZ[k].qs || []).forEach((q, i) => { const e = String(q.ae || ''); if (/[.?!]$/.test(e) && / /.test(e) && !/_{2,}/.test(e)) ok(BKZ.okZ(String(q.az || ''), e), '整句中文不對：' + k + ' 第 ' + i + ' 題 ' + e + ' ⇒ ' + q.az); })); }
Object.keys(BANK).forEach(k => { const b = BANK[k]; if (!b.mem && !b.nq) ok(b.qs.length && b.qs.every(q => q.q && q.o && q.o.length >= 2 && q.o.length <= 4 && q.o.every(x => x)), '題庫 ' + k + '：每一題都要有題目和 2～4 個選項'); });

/* 2026-10-15 D 第 8 件：❤ 用心程度（D12 ① 小華 87 分）、👀 看字卡（D12 ②） */
{ eq(SC.care({ days: 3, count: 6, q: 100, fastQ: 5, W: 5, F: 4, sec: 48 * 60 }), { it: [15, 20, 16, 16, 20], tot: 87, raw: { days: 3, count: 6, q: 100, fq: 5, fp: 5, W: 5, F: 4, sec: 2880 } }, '小華：3 天 15＋6 次 20＋太快亂按 5% 16＋答錯 5 改對 4 16＋48 分鐘 20 ＝ 87');
  eq(SC.care({}).tot, 0, '這週 什麼都沒做 ＝ 0 分');
  eq(SC.care({ days: 1, count: 0, q: 0, sec: 900 }).it, [5, 0, 0, 0, 10], '只看字卡（沒有作答）：看完聽完、改對 ＝ 0；15 分鐘 ＝ 10 分');
  eq(SC.care({ days: 5, count: 9, q: 20, fastQ: 0, W: 0, F: 0, sec: 4000 }).tot, 100, '四項都滿、沒有答錯 ＝ 100');
  eq(SC.care({ days: 2, count: 1, q: 10, fastQ: 10, W: 3, F: 9, sec: 60 }).it, [10, 4, 0, 20, 1], '全部太快亂按 ＝ 0；改對不會超過答錯');
  const NOWs = NOW, q = (ok, sec, i) => [ok, ok ? 0 : 1, sec, 0, 1, i];
  const R = [{ id: '30412', cls: '304', g: 3, set: 'g3u1_a', m: 'q', acc: 60, s: 50, n: 5, ok: 3, fast: 0, t: NOWs - 864e5, u: 'a', qs: [q(1, 6, 0), q(0, 6, 1), q(0, 6, 2), q(1, 6, 3), q(1, 6, 4)] },
    { id: '30412', cls: '304', g: 3, set: 'g3u1_a', m: 'q', acc: 80, s: 70, n: 5, ok: 4, fast: 0, t: NOWs, u: 'b', qs: [q(1, 6, 0), q(1, 6, 1), q(0, 6, 2), q(1, 6, 3), q(1, 6, 4)] },
    { id: '30412', cls: '304', g: 3, set: 'g3gm_g1', m: 'g', acc: 75, s: 60, n: 8, ok: 6, fix: 1, fast: 0, t: NOWs, u: 'c', qs: [] },
    { id: '30412', cls: '304', g: 3, set: 'g3v_u1', m: 'v', acc: null, s: null, n: 0, ok: 0, fast: 0, sec: 600, t: NOWs, u: 'd', qs: [] }];
  const p = SC.students(R)[0];
  eq([p.W, p.F], [4, 2], '答錯的 改對了：題目 ＝ 同一題錯過又答對（第 2 題改對、第 3 題還沒）＋遊戲 ✨ 訂正成功（答錯 2 改對 1）');
  eq([p.sec, p.vsec, p.days, p.count, p.sets, p.all], [60 + 600, 600, 2, 3, 2, 3], '👀 看字卡 只加練習時間：不算天數、不算練習次數、不算一組');
  eq(SC.counts(0, 0, 'v', 0), false, '看字卡不算練習次數');
  ok(SC.rank([{ id: '1', care: 80, sec: 10 }, { id: '2', care: 80, sec: 99 }, { id: '3', care: 0, sec: 5 }], 'care').map(x => x.id).join() === '2,1', '📅 練習分數（老師看板排序）：同分比練習時間；0 分不上榜');
  const C = SC.classes(SC.students(R), 3, { '304': 2 }); eq(C.filter(c => c.cls === '304')[0].careP, Math.round(p.care / 2), '📅 練習分數 平均每一個人 ＝ 全班加起來 ÷ 全班人數（沒練 ＝ 0）');
  const v = SC.view(R, { id: '30412', set: 'g3u1_a', u: 'b' }, NOWs, true);
  ok(v.me.care && v.me.care.tot === p.care, '平板拿得到 📅 練習分數（愛心動畫用）');
  ok(!v.rk.care && !v.top.care && !v.rk0.care && v.rk.sec && v.rk0.sec, '❤ 最用心 不再是榮譽（C5 第 3 題 A）：平板拿不到它的名次；最認真練習 照舊');
  eq(SC.AW, ['sec', 'acc', 'prog'], '最高榮譽 3 種：最認真練習 照舊比分鐘（C5 第 2 題 A）、成績最優、進步最多');
  ok(SC.clean({ id: '30412', set: 'g3v_u1', m: 'v', sec: 99999 }, NOWs).sec === 3600, '看字卡一筆最多 1 小時');
  ok(SC.clean({ id: '30412', set: 'g3u1_a', m: 'v', sec: 60 }, NOWs) === null && SC.clean({ id: '30412', set: 'g3v_u1', m: 'q', qs: [[1, 0, 1, 0, 1, 0]] }, NOWs) === null, '看字卡只能用 g年級v_ 代號');
  eq(SC.cat('g4v_mo').t, '👀 看字卡', '類別：👀 看字卡');
}
/* 2026-10-16 C4 第 6 題 A、C5「1 乙」：🎧 聽完字卡（一站每一張都聽完 ＝ 一筆 m:'l'）算進 📅 練習（天數、練習次數），用小華（30412）對一次 */
{ const T0 = SC.weekStart(NOW) + 2 * 864e5 + 10 * 36e5;   /* 星期三 10:00 */
  const cl = (set, t, u) => SC.clean({ id: '30412', set, m: 'l', sec: 999, qs: [[1, 0, 1, 0, 1, 0]], t, u, src: 'home' }, T0 + 9e5);
  const a = cl('g3l_u1-t0-0', T0, 'l1');
  ok(a && a.m === 'l' && a.acc === null && a.s === null && a.n === 0 && a.sec === 0 && a.qs.length === 0, '聽完字卡：沒有正確率、總分、題目、秒數（時間已經在 👀 看字卡）');
  ok(SC.clean({ id: '30412', set: 'g3u1_a', m: 'l' }, T0) === null && SC.clean({ id: '30412', set: 'g3l_u1-t0-0', m: 'q', qs: [[1, 0, 1, 0, 1, 0]] }, T0) === null, '聽完字卡只能用 g年級l_ 代號');
  ok(SC.clean({ id: '40412', set: 'g3l_u1-t0-0', m: 'l' }, T0) === null, '聽完字卡：年級要對');
  eq(SC.cat('g3l_r1w-i1').t, '🎧 聽完字卡', '類別：🎧 聽完字卡');
  eq(SC.counts(0, 0, 'l', 0), true, '聽完字卡 算練習次數');
  /* 小華：星期一 只聽完「1 基礎」一站（沒有作答）；星期三 同一站聽完 4 輪（一天最多 3 次）＋做了 1 次題目 */
  const R2 = [cl('g3l_u1-t0-0', T0 - 2 * 864e5, 'm1'), cl('g3l_u1-t0-0', T0, 'w1'), cl('g3l_u1-t0-0', T0 + 6e4, 'w2'), cl('g3l_u1-t0-0', T0 + 12e4, 'w3'), cl('g3l_u1-t0-0', T0 + 18e4, 'w4'),
    SC.clean({ id: '30412', set: 'g3u1_1-1b', m: 'q', qs: [[1, 0, 5, 0, .6, 0], [1, 0, 5, 0, .6, 1], [1, 0, 5, 0, .6, 2], [1, 0, 5, 0, .6, 3], [0, 1, 5, 0, .6, 4]], t: T0 + 3e5, u: 'q1' }, T0 + 9e5)];
  const x = SC.students(R2)[0];
  eq([x.days, x.count, x.lc, x.acc], [2, 1 + 3 + 1, 5, 80], '小華：星期一 聽完 1 站 ＝ 練了 1 天、＋1 次；星期三 聽完 4 輪 只算 3 次＋題目 1 次；正確率只看題目（80）');
  eq(SC.care(x).it.slice(0, 2), [10, 20], '📅 練習分數：2 天 ＝ 10 分、5 次 ＝ 20 分（聽完字卡算進去）');
  const xs = SC.students(R2.filter(r => r.m === 'l'))[0];
  eq([xs.acc, xs.s, xs.prog, xs.sec], [null, null, null, 0], '只聽字卡：沒有正確率、總分、進步，也不加練習時間');
  ok(SC.toRow(R2[0])[SC.CI['題數']] === '' && SC.toRow(R2[0])[SC.CI['玩法']] === '聽完字卡' && SC.fromRow(SC.toRow(R2[0])).m === 'l', '試算表：玩法「聽完字卡」、題數空白、讀回來還是 l');
}
/* 🎄 聖誕卡片（2026-12-24 第一百四十六次）：非上課、12/31 23:59 以前、每人前 3 張 ＝ ✖5；教室（xm-live）、上課時間、過期 ＝ ✖1；今天金幣賺滿也照給 */
{ const TP = (m, d, h, i) => Date.UTC(m === 1 ? 2027 : 2026, m - 1, d, h - 8, i || 0), xm = (k, t, u) => SC.clean({ id: '30412', set: 'g3gm_xm-' + k, m: 'g', qs: Array.from({ length: 20 }, (_, i) => [i < 18 ? 1 : 0, i < 18 ? 0 : 1, 5, 0, .5, i]), t, u, lv: k === 'live' ? 1 : 0 }, t + 6e4), E = L => { const e = SC.rpEarn(L); return [e.xp, e.coin]; };
  const one = E([xm('card', TP(12, 24, 9, 30), 'a')]), out = E([xm('card', TP(12, 24, 20), 'a')]);
  eq(one, E([xm('live', TP(12, 24, 9, 30), 'a')]), '聖誕卡片：上課時間做 ＝ 跟教室現場一樣 ✖1'); eq(out[0] > one[0] && out[1] === one[1] * 5, true, '聖誕卡片：放學做 ＝ 金幣 ✖5 ' + one + ' ➜ ' + out);
  eq(E([xm('card', TP(12, 25, 9, 30), 'a')]), out, '聖誕卡片：12/25 放假早上 ＝ ✖5'); eq(E([xm('card', TP(12, 31, 23, 59), 'a')]), out, '聖誕卡片：12/31 23:59 ＝ ✖5'); eq(E([xm('card', TP(1, 1, 0, 1), 'a')]), one, '聖誕卡片：1/1 00:01 ＝ 沒有 ✖5');
  const L4 = [1, 2, 3, 4].map(k => xm('card', TP(12, 24, 17 + k), 'k' + k)), L3 = L4.slice(0, 3); eq(E(L4)[1] - E(L3)[1] <= one[1] && E(L3)[1] === out[1] * 3, true, '聖誕卡片：只有前 3 張 ✖5 ' + E(L3) + ' ' + E(L4));
  eq([SC.xmOut(TP(12, 29, 16, 30), '400'), SC.xmOut(TP(12, 29, 16, 30), '304')], [false, true], '課後班 400 星期二 16:30 ＝ 在學校'); }
/* 🦸 角色（2026-10-17 第八次）：經驗值、金幣從紀錄算；免費第一個 ★1；金幣不夠、等級不夠買不到；換裝；伺服器 */
{ const D = 864e5, T0 = Date.parse('2026-10-19T02:00:00Z');   /* 星期一 10:00 台灣 */
  const q = (set, t, u, oks, fast) => SC.clean({ id: '30412', set, m: 'q', qs: [0, 1, 2, 3, 4].map(i => [i < oks ? 1 : 0, i < oks ? 0 : 1, 5, fast ? 1 : 0, .5, i]), t, u }, t + 6e4);
  /* 小華：星期一 做 1 組（4 對）、星期二 同一組（5 對：改對 1 題、比上一次高）、星期三 太快亂按、星期四 聽完一站 */
  const R = [q('g3u1_1-1b', T0, 'a', 4), q('g3u1_1-1b', T0 + D, 'b', 5), q('g3u1_1-1a', T0 + 2 * D, 'c', 5, 1),
    SC.clean({ id: '30412', set: 'g3l_u1-t0-0', m: 'l', t: T0 + 3 * D, u: 'd' }, T0 + 3 * D + 6e4)];
  const E = SC.rpEarn(R);
  /* 經驗值：做完 3 次（太快亂按那一次不算次數）＝ a、b、d 各 10 ＝ 30；4 天各 ＋20 ＝ 80 ➜ 110 */
  eq(E.xp, 110, '經驗值：做完一次 ＋10（太快亂按不算）、每一天第一次 ＋20');
  /* 金幣：a 4；b 4（第一次就對）＋3（改對 1 題）＋10（比上一次高）＝ 17；c 太快亂按 0；d 聽字卡 0；4 天 ＞ 3 ＝ 寶箱 ＋60 ➜ 81 */
  eq([E.coin, E.chests], [81, 1], '金幣：答對 ＋1、改對 ＋3、進步 ＋10、太快亂按 0；這週練 3 天以上 寶箱 ＋60');
  const big = []; for (let i = 0; i < 40; i++) big.push(SC.clean({ id: '30412', set: 'g3gm_g1', m: 'g', n: 30, ok: 30, fix: 0, qs: Array.from({ length: 30 }, (_, j) => [1, 0, 3, 0, .5, j]), t: T0 + i * 6e4, u: 'g' + i }, T0 + 40 * 6e4));
  eq(SC.rpEarn(big).coin, 100, '一天最多 100 金幣');
  eq(SC.rpLv(0) + ',' + SC.rpLv(255) + ',' + SC.rpLv(256), '1,4,5', '等級：256 經驗值 ＝ Lv 5');
  let st = SC.rpClean({}), r = SC.rpBuy(R, st, 'b31', T0);
  ok(r.st && r.free && r.paid === 0, '第一個 ★1 英雄免費');
  r = SC.rpBuy(R, r.st, 'b32', T0); ok(r.st && r.paid === 50, '第二個 ★1 英雄 50 金幣'); st = r.st;
  eq(SC.rpBuy(R, st, 'b33', T0).err, 'coin', '金幣不夠買不到（81 − 50 ＝ 31 ＜ 50）');
  eq(SC.rpBuy(R, st, 'b17', T0).err, 'lv', '等級不夠買不到（★3 要 Lv 5）');
  ok(SC.rpOk('g29') && SC.rpOk('g31') && SC.rpStar('g31') === 5, '女 29 換好新圖、女 31 ★★★★★（2026-10-18 第九次）');
  /* 🏪 商城（2026-10-18 第九次）：價錢、等級照第幾排；只有上架的類買得到；同一個位置換著戴 */
  eq([SC.rpPrice('s0101'), SC.rpPrice('s0106'), SC.rpPrice('s0111'), SC.rpPrice('s0120')], [500, 1200, 2500, 5000], '商城價錢：第 1～4 排 500／1200／2500／5000');
  eq([SC.rpNeed('s0105'), SC.rpNeed('s0110'), SC.rpNeed('s0115'), SC.rpNeed('s0116')], [1, 5, 10, 20], '商城等級：Lv 1／5／10／20');
  eq(SC.rpOk('s1101') ? 1 : 0, 0, '沒有 第 11 類');
  /* 2026-10-23 第二十二次：女 11～21、舊寶物 下架（買過 的 照 用）；女 32～56；全班 獎勵 🪙 200 ⭐ 100 */
  ok(!SC.rpOk('g11') && !SC.rpOk('g21') && SC.rpOk('g10') && SC.rpOk('g22') && !SC.rpOk('t01') && !SC.rpOk('t10'), '下架：女 11～21、舊寶物 t01～t10');
  /* 2026-10-24 第二十三次：男 01～08 下架（選過 的 照 用）；男 31～36 ★ 基本 */
  ok(!SC.rpOk('b01') && !SC.rpOk('b08') && SC.rpOk('b31') && SC.rpOk('b36') && SC.rpStar('b31') === 1 && SC.rpStar('b36') === 1 && SC.rpStar('b37') === 2 && SC.rpStar('b44') === 2 && !SC.rpOk('b09') && !SC.rpOk('b16') && !SC.rpStar('b45'), '男 01～16 下架、男 31～36 ★ 基本、男 37～44 ★★ 稀有（第二十五次）');
  { const st0 = SC.rpClean({}); st0.own.h = ['b01']; st0.eq.h = 'b31'; ok(!SC.rpEquip(st0, 'b01').err, '選過 的 舊 基本 男戰士 還 可以 裝'); }
  ok(SC.rpStar('g32') === 2 && SC.rpStar('g41') === 2 && SC.rpStar('g42') === 3 && SC.rpStar('g51') === 3 && SC.rpStar('g52') === 4 && SC.rpStar('g56') === 4 && SC.rpStar('g57') === 1 && SC.rpStar('g66') === 1 && SC.rpOk('g57') && SC.rpOk('g66') && !SC.rpStar('g67') && !SC.rpOk('g01') && !SC.rpOk('g08') && SC.rpOk('g09'), '女 32～56 稀有度；女 57～66 ★ 基本、女 01～08 下架（第三十九次）');
  { const st0 = SC.rpClean({}); st0.own.h = ['g03']; st0.eq.h = 'g57'; ok(!SC.rpEquip(st0, 'g03').err, '選過 的 舊 基本 女戰士 還 可以 裝（第三十九次）'); }
  { const st0 = SC.rpClean({}); st0.own.h = ['g12']; st0.eq.h = 'b01'; ok(!SC.rpEquip(st0, 'g12').err, '買過 的 下架 女戰士 還 可以 裝'); }
  eq(SC.RPCW.pct + '/' + SC.RPCW.d1 + '/' + SC.RPCW.d2, '80/2/3', '全班 獎勵 8 成 練 2 天／全班 練 3 天（第二十五次）');
  eq([2, 3, 7].map(d => JSON.stringify(SC.cwAmt(1, d))).join(' ') + ' | ' + [2, 3, 7].map(d => JSON.stringify(SC.cwAmt(2, d))).join(' ') + ' | ' + JSON.stringify(SC.cwAmt(1, 1)) + JSON.stringify(SC.cwAmt(0, 7)),
    '{"c":150,"x":100} {"c":175,"x":110} {"c":275,"x":150} | null {"c":200,"x":120} {"c":400,"x":200} | nullnull', '全班 獎勵 照 天數 多給（基本 2 天 150～275、進階 3 天 200～400、練 1 天 ＝ 沒有）');
  { const nd = {}; for (let i = 1; i <= 30; i++) nd['402' + (i < 10 ? '0' : '') + i] = i <= 24 ? 2 : 0; const ids = Object.keys(nd);
    ok(SC.cwLv(nd, ids) === 1 && SC.cwLv(Object.assign({}, nd, { 40224: 1 }), ids) === 0 && SC.cwLv(Object.fromEntries(ids.map(k => [k, 3])), ids) === 2 && SC.cwLv({}, []) === 0, '30 人：24 人 練 2 天 ＝ 基本、23 人 ＝ 沒有、全班 3 天 ＝ 進階、名單 空 ＝ 沒有'); }
  { let x = SC.rpClean({}); x.ch = 1; const o = SC.rpOpen(x, .99, .5); ok(!o.err && o.r.c === 250 && o.r.x === 150 && !o.r.s && o.st.bc === 250 && o.st.bx === 150, '👑 冠軍 寶箱 ＝ 只有 🪙 250 ⭐ 150（第二十五次）'); }
  { let x = SC.rpCwq(SC.rpClean({}), SC.RPCQV, 5); ok(x.cq === SC.RPCQV && x.cqt === 5 && SC.rpClean(x).cq === SC.RPCQV && SC.rpCwq(SC.rpClean({}), 99).cq === 0, '🎯 全班獎勵 小測驗 記得住、版本 不對 不記'); }
  { const a = SC.rpView([], SC.rpClean({})), b = SC.rpView([], SC.rpCwq(SC.rpClean({}), SC.RPCQV, 5)), c = SC.rpView([], SC.rpCwq(SC.rpCwq(SC.rpClean({}), SC.RPCQV, 5), SC.RPCQV, 9));
    ok(b.coins - a.coins === 50 && b.xp - a.xp === 25 && c.coins === b.coins && c.xp === b.xp, '🎯 全班獎勵 3 題 答對 ＝ 🪙＋50 ⭐＋25、再答 一次 不會 再 給（第三十二次）'); }
  /* 2026-10-26 第二十九次 第 10 點：全班獎勵 只 算 非上課時間（台灣 19:00 ＝ UTC 11:00）；上課時間（台灣 9:00）不算；早上 上學 前（台灣 6:30）算 */
  { const t0 = Date.UTC(2026, 9, 12), mi = (id, d, h) => ({ t: t0 + d * 864e5 + h * 36e5, id, g: 4, cls: id.slice(0, 3), seat: +id.slice(3), set: 'g4u1_1-1b', m: '', n: 5, ok: 5, acc: 100, qs: [], fast: 0, sec: 60, x: false, u: id + d + 'h' + h });
    const nd = SC.cwDays([mi('40201', 0, 1), mi('40201', 1, 1), mi('40202', 0, 11), mi('40202', 1, -1.5), mi('40203', 5, 1), mi('40203', 6, 2)], t0 - 864e5, t0 + 7 * 864e5);
    ok(!nd['40201'] && nd['40202'] === 2 && nd['40203'] === 2, '全班 獎勵 天數：上課時間（星期一～五 9:00）不算、晚上 7 點／早上 6:30 算、週末 算 ' + JSON.stringify(nd)); }
  { const t0 = Date.UTC(2026, 9, 12), mk = (id, d) => ({ t: t0 + d * 864e5 + 11 * 36e5, id, g: 4, cls: id.slice(0, 3), seat: +id.slice(3), set: 'g4u1_1-1b', m: '', n: 5, ok: 5, acc: 100, qs: [], fast: 0, sec: 60, x: false, u: id + d });
    const rs = [0, 1, 2].map(d => mk('40201', d)).concat([0, 1].map(d => mk('40202', d)));
    ok(SC.cwOk(rs, ['40201', '40202'], t0, t0 + 7 * 864e5) === 1 && SC.cwOk(rs.concat([mk('40202', 3)]), ['40201', '40202'], t0, t0 + 7 * 864e5) === 2 && SC.cwOk(rs.slice(0, 3), ['40201', '40202'], t0, t0 + 7 * 864e5) === 0 && SC.cwOk(rs, [], t0, t0 + 7 * 864e5) === 0, '紀錄 算 天數：2 人 都 練 2 天 ＝ 基本、都 3 天 ＝ 進階、1 人 沒練 ＝ 沒有（名單 空 ＝ 不發）'); }   /* 2026-10-18 第十二次：10 類 全部 上架 */
  eq([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(c => SC.rpOk('s' + (c < 10 ? '0' : '') + c + '01') ? 1 : 0).join(''), '1111111111', '上架 ＝ 10 類 全部（第十二次）');
  eq(SC.rpBuy(R, st, 's0101', T0).err, 'coin', '金幣不夠買不到光環（31 ＜ 500）');
  { let x = SC.rpClean({ own: { t: ['t01'], s: ['s0101'] }, eq: { t: ['t01'] } }); x.bc = 0;
    const Rich = R.concat([]); const sr = SC.rpBuy(Rich, SC.rpBonus(x, { c: 500 }), 's0102', T0);
    ok(sr.st && sr.paid === 500 && sr.st.eq.s.au === 's0102' && sr.st.eq.t.indexOf('t01') < 0, '買了新光環 ➜ 自動戴上、舊的 ✨ 光環 拿下來（同一個位置）');
    let y = SC.rpEquip(sr.st, 't01', T0).st; ok(y.eq.t.indexOf('t01') >= 0 && !y.eq.s.au, '戴回舊的 ✨ 光環 ➜ 新光環拿下來');
    y = SC.rpEquip(y, 's0101', T0).st; ok(y.eq.s.au === 's0101' && y.eq.t.indexOf('t01') < 0, '換戴另一個新光環');
    y = SC.rpEquip(y, 's0101', T0).st; ok(!y.eq.s.au, '再點一下 ＝ 拿下來');
    eq(SC.rpEquip(y, 's0103', T0).err, 'own', '沒買的光環不能戴');
    ok(SC.rpKind('s0703') === 'w' && SC.rpKind('s0812') === 'p' && SC.rpStar('s0816') === 5, '魔法武器 ＝ 武器、新寵物 ＝ 寵物；第 4 排 ★★★★★'); }
  eq(SC.rpBuy(R, st, 'b32', T0).err, 'own', '買過的不能再買');
  r = SC.rpBuy(R, st, 'p03', T0 + 3 * D); ok(r.free && r.st.eq.p === 'p03', '第一隻 ★1 寵物免費，自動裝上'); st = r.st;
  eq(SC.rpEquip(st, 'b31', T0).st.eq.h, 'b31', '換回買過的英雄');
  eq(SC.rpEquip(st, 'b09', T0).err, 'own', '沒買過的不能裝');
  const V = SC.rpView(R, st); eq([V.coins, V.lv, V.petDays], [31, 3, 1], '平板看到：剩 31 金幣、Lv 3、寵物陪了 1 天（裝上以後練的那一天）');
  ok(V.power > 0 && SC.rpDmg(V.power) >= 10 && SC.rpDmg(99999) === 30, '戰力、合作打魔王傷害（最多 30）');
  /* 伺服器 */
  eq(G.get({ a: 'rpg', id: '3x' }).err !== undefined, true, '5 碼不對 ➜ 拒絕');
  const g0 = G.get({ a: 'rpg', id: '30405' }); ok(g0.ok && g0.v.lv >= 1 && !g0.v.st.eq.h, '伺服器：還沒有英雄');
  let pr = G.post({ a: 'rpg', id: '30405', op: 'buy', item: 'g57' }); ok(pr.ok && pr.free && pr.v.st.eq.h === 'g57', '伺服器：免費選第一個英雄、存進「角色」');
  ok(G.books['角色'] && G.books['角色'].d.filter(function (x) { return String(x[0]) === '30405'; }).length === 1 && /g57/.test(G.books['角色'].d.filter(function (x) { return String(x[0]) === '30405'; })[0][1]), '試算表「角色」30405 只有一列');   /* 2026-10-20 第十五次：別人（打怪、自動冠軍寶箱）也可能有一列 */
  eq(G.post({ a: 'rpg', id: '30405', op: 'buy', item: 'b30' }).err, 'lv', '伺服器：★5 等級不夠');
  /* ⚡ 現場任務 算練習（2026-10-18 C10 第 3 題 B） */
  { eq(SC.clean({ id: '30405', set: 'g3lv_live', m: 'lv', t: Date.now(), u: 'zz' }, Date.now()), null, '平板送不進現場任務的紀錄');
    const n0 = G.books['紀錄'].d.length, t0 = Date.now() - 6e5;
    eq(G.post({ a: 'rpgb', pw: 'wrong', room: '1234', t0: t0, list: [{ id: '30405', c: 3, x: 10 }] }).err, 'pw', '發獎勵要老師密碼');
    ok(G.post({ a: 'rpgb', pw: 'pw-test', room: '1234', t0: t0, list: [{ id: '30405', c: 3, x: 10 }, { id: '30406', c: 0, x: 10 }] }).ok, '發獎勵');
    G.post({ a: 'rpgb', pw: 'pw-test', room: '1234', t0: t0, list: [{ id: '30405', c: 3, x: 10 }] });
    eq(G.books['紀錄'].d.length - n0, 2, '一場 ＝ 每一個人 1 筆（同一場按兩次 不重記）');
    const all = G.post({ a: 'teacher', pw: 'pw-test' }), rs = all.rows.map(SC.fromRow).filter(r => r.m === 'lv');
    ok(rs.length === 2 && rs.every(r => r.acc == null && r.n === 0 && SC.cat(r.set).k === 'lv'), '紀錄：⚡ 現場任務、沒有正確率');
    const p6 = SC.students(rs.filter(r => r.id === '30406'))[0]; eq([p6.count, p6.days, p6.acc, p6.lvc], [1, 1, null, 1], '30406 只玩現場任務：練習次數 1、練了 1 天、正確率 沒有'); }
  const rv = G.post(body('30405', 'g3u1_2b', 5, { k: 'rpg' })); ok(rv.rpg && rv.rpg.gx >= 10 && rv.rpg.gc >= 5 && rv.rpg.h === 'g57', '做完一次：回傳這一次拿到的經驗值、金幣、我的英雄'); }
/* ══ 2026-10-20 第十五次：⚔ 戰力階級、10 月 31 號 下架 換品、👑 冠軍寶箱 自動 發 ══ */
{ eq([SC.rpTier(299), SC.rpTier(300), SC.rpTier(600), SC.rpTier(1000), SC.rpTier(1500), SC.rpTier(2200), SC.rpTier(99999)], [0, 1, 2, 3, 4, 5, 5], '戰力階級：300 青銅 600 白銀 1000 黃金 1500 鑽石 2200 傳說');
  const st0 = SC.rpClean({ own: { h: ['b30'], w: ['w29'], p: ['p26'], t: [], s: [] }, eq: { h: 'b30', w: 'w29', p: 'p26', t: [] } }), V0 = SC.rpView([], st0);
  ok(V0.power >= 1500 && V0.tier === SC.rpTier(V0.power) && V0.tmax === V0.tier, '★5 戰士＋★5 武器＋寵物 ＝ 鑽石以上');
  eq(V0.coins, V0.tier * 100, '每升一階 🪙＋100（沒練習也看得到）');
  const up = SC.rpTierUp([], st0), down = SC.rpClean(JSON.parse(JSON.stringify(up))); down.eq.w = ''; down.eq.p = '';
  const V1 = SC.rpView([], down); ok(V1.tier < V0.tier && V1.tmax === V0.tier && V1.coins === V0.tier * 100, '拿下裝備：階級變低，但 🪙 不會被收回（照最高到過的）');
  eq(SC.rpClean({ tr: 9 }).tr, 5, '階級最多 5');
  const E = SC.RPEND; ok(E.s0301 && E.s0804 && E.s0908 && !E.s0805 && !E.s0907, '10/31 下架：金龍 s0301、星空小龍 s0804、雷電翅膀 s0908；金色獅鷲 s0805、噴射翅膀 s0907 變回一般商品');
  eq(SC.rpBuy([], SC.rpClean({}), 's0805', Date.UTC(2026, 10, 2)).err !== 'end', true, '11 月以後 s0805 還買得到（不是 下架）');
  eq(SC.rpBuy([], SC.rpClean({}), 's0804', Date.UTC(2026, 10, 2)).err, 'end', '11 月以後 s0804 下架');
  /* 冠軍寶箱：上一週 練習時間 前 5 名 ➜ 打開 戰神之路（GET a=rpg）自動 拿到 1 個；同一週 不會 拿兩個；第 6 名 沒有 */
  const G2 = make({ TEACHER_PW: 'pw-test' }), wk = SC.weekStart(Date.now()) - 7 * 864e5 + 3 * 3600e3;
  ['31101', '31102', '31103', '31104', '31105', '31106'].forEach(function (id, i) { for (let k = 0; k <= 6 - i; k++) G2.post(body(id, 'g3u1_1-1b', 5, { k: 'c' + i + k, t: wk + k * 60e3 })); });
  const R1 = G2.get({ a: 'rpg', id: '31101' }), R1b = G2.get({ a: 'rpg', id: '31101' }), R6 = G2.get({ a: 'rpg', id: '31106' });
  ok(R1.ok && R1.v.ch === 1 && R1b.v.ch === 1, '上週第 1 名：自動 1 個 👑 寶箱（再打開 也 只有 1 個）');
  ok(R6.ok && R6.v.ch === 0, '上週第 6 名：沒有');
  ok(G2.books['角色'].d.some(function (x) { return String(x[0]) === '31101' && /ch\|/.test(x[1]); }), '寶箱 編號 記在 角色（同一週 不會 再 發）');
  const T = G2.post({ a: 'teacher', pw: 'pw-test' }); ok(T.tiers && typeof T.tiers === 'object', '老師看板 拿得到 tiers（排行榜 徽章）'); }
/* ══ 2026-10-21 第十六次 第 5、6 點＋老師再加 4 點：最認真練習 A＋B、⚔ 戰神稱號＋金幣加成、專屬寶物、每班冠軍、理解小考 ══ */
{ const D = SC.dili;
  eq([D({ q: 200, fastQ: 15, W: 20, F: 18 }).ok, D({ q: 200, fastQ: 15, W: 20, F: 18 }).a, D({ q: 200, fastQ: 15, W: 20, F: 18 }).b], [true, 92, 90], '小華 200 題、太快 15 ＝ A 92%；答錯 20、改對 18 ＝ B 90% ➜ ✅（老師的例子）');
  eq([D({ q: 200, fastQ: 30, W: 0, F: 0 }).ok, D({ q: 200, fastQ: 30 }).a], [false, 85], '小明 太快 30 ／ 200 ＝ 85% ➜ ❌');
  eq([D({ q: 100, fastQ: 0, W: 0 }).b, D({ q: 100, fastQ: 0, W: 0 }).ok], [100, true], '一題都沒錯 ＝ B 100% ✅');
  eq([D({ q: 100, fastQ: 0, W: 20, F: 17 }).ok, D({ q: 100, fastQ: 0, W: 20, F: 17 }).b], [false, 85], '答錯 20 改對 17 ＝ 85% ❌');
  eq([D({ q: 1000, fastQ: 104, W: 0 }).okA, D({ q: 1000, fastQ: 104, W: 0 }).a], [false, 89], '89.6% 不算 90%（寫 89%，不會 寫 90% 卻 沒 上榜）');
  eq(D({ q: 0, fastQ: 0 }).ok, false, '一題都沒作答（只看字卡、只玩現場任務）＝ 不上 最認真練習 榜');
  const P = [{ id: '30401', cls: '304', sec: 900, q: 50, fastQ: 10, W: 0, F: 0 }, { id: '30402', cls: '304', sec: 600, q: 50, fastQ: 0, W: 0, F: 0 }];
  eq(SC.rank(P, 'sec').map(x => x.id + ':' + x.rk), ['30402:1'], '最認真練習 榜：時間最多的 30401 太快 20% ➜ 不上榜，下一名 補上');
  /* ⚔ 稱號、加成 */
  eq(SC.RPTIER.map(x => x[1]), ['見習戰士', '精英戰士', '烈焰戰將', '雷霆戰神', '傳說戰神'], '五個階級 改名（老師 2026-10-20）');
  eq(SC.RPTB, [[0, 100], [5, 120], [10, 140], [15, 160], [20, 180], [25, 200]], '金幣 多 5～25%、一天最多 120～200（老師 2026-10-21）');
  const T0 = Date.UTC(2026, 9, 19, 2), d = 864e5, rq = (t, u) => ({ id: '30401', set: 'g3u1_a', m: 'q', n: 5, ok: 5, fast: 0, acc: 100, t: t, u: u, qs: [0, 1, 2, 3, 4].map(i => [1, 0, 4, 0, .5, i]) });
  const rsA = [rq(T0, 'a'), rq(T0 + 2 * d, 'b')];
  const stN = SC.rpClean({}), stT = SC.rpClean({ tr: 2, trt: [T0 + d, T0 + d] });
  const eN = SC.rpEarn(rsA, stN).coin, eT = SC.rpEarn(rsA, stT).coin;
  eq([eN, eT], [10, 11], '小華 星期一 5 題 🪙 5、星期二 升到 ★★、星期三 5 題 ➜ 5 ✖ 1.1 ＝ 5.5 ➜ 6（星期一 的 不補）');
  const big = []; for (let i = 0; i < 40; i++) big.push(Object.assign(rq(T0 + 3 * d, 'x' + i), { set: 'g3u1_' + i, qs: [0, 1, 2, 3, 4].map(k => [1, 0, 4, 0, .5, k]) }));
  eq([SC.rpEarn(big, stN).coin, SC.rpEarn(big, SC.rpClean({ tr: 5, trt: [1, 1, 1, 1, 1] })).coin], [100, 200], '一天最多：還沒有階級 100、★★★★★ 200');
  const st5 = SC.rpClean({ own: { h: ['b30'], w: ['w29'], p: ['p26'], t: [], s: [] }, eq: { h: 'b30', w: 'w29', p: 'p26', t: [] } });
  const up = SC.rpTierUp([], st5, 12345); ok(up.tr >= 4 && up.trt.length === up.tr && up.trt.every(x => x === 12345), '升階 ➜ 記下 時間（加成 從 這一刻 開始）');
  const old = SC.rpTierUp([], SC.rpClean({ tr: 2 }), 777); eq(old.trt, [777, 777], '以前 就 有 階級 的人：加成 從 新規則 開始（不補）');
  eq(SC.rpView([], SC.rpClean({ tr: 3, trt: [1, 1, 1] })).pct, 15, '★★★ 平板看得到「金幣多 15%」');
  /* 專屬寶物 */
  eq(Object.keys(SC.RPTX).length, 10, '每一階 2 樣 ＝ 10 樣專屬寶物');
  ok(Object.keys(SC.RPTX).every(id => SC.rpOk(id) && !SC.RPLIM[id] && !SC.RPEND[id]), '專屬寶物 都 上架、不是 限量／限時');
  const rich = SC.rpClean({ bc: 99999, bx: 99999 });
  eq(SC.rpBuy([], rich, 's0420', 1).err, 'tier', '還沒 ★★★★★ ➜ 大師名字框 買不到');
  ok(!SC.rpBuy([], SC.rpClean({ bc: 99999, bx: 99999, tr: 5 }), 's0420', 1).err, '★★★★★ 傳說戰神 ➜ 買得到');
  ok(!SC.rpBuy([], SC.rpClean({ bc: 99999, bx: 99999, tr: 1 }), 's0213', 1).err, '★ 見習戰士 ➜ 太陽神披風 買得到');
  /* 理解小考 */
  eq([SC.rpQuiz({}, SC.RPQV, 5).qz, SC.rpQuiz({}, 0, 5).qz], [SC.RPQV, 0], '答對 5 題 ＝ 記下 看懂了 這一版 規則');
  /* 每班 上週 冠軍、伺服器 */
  const G4 = make({ TEACHER_PW: 'pw4' }), wk = SC.weekStart(Date.now()) - 7 * 864e5 + 3 * 3600e3;
  for (let k = 0; k < 4; k++) G4.post(body('40201', 'g4u1_1-1b', 5, { k: 'm' + k, t: wk + k * 60e3 }));
  for (let k = 0; k < 6; k++) G4.post(body('40202', 'g4u1_1-1b', 5, { k: 'n' + k, t: wk + k * 60e3, qs: [0, 1, 2, 3, 4].map(i => [1, 0, 0.5, 1, .9]) }));
  for (let k = 0; k < 2; k++) G4.post(body('40601', 'g4u1_1-1b', 5, { k: 'o' + k, t: wk + k * 60e3 }));
  const pw = G4.post({ a: 'pw', pw: 'pw4' });
  ok(pw.ok && pw.champs['402'] && pw.champs['402'].ids.join() === '40201' && pw.champs['406'].ids.join() === '40601', '每班 上週 第 1 名：402 ＝ 40201（40202 時間多 但 全部 太快亂按 ➜ 不算）、406 ＝ 40601');
  ok(!pw.champs['409'], '沒有人練的班 沒有 冠軍');
  eq(G4.post({ a: 'pw', pw: 'x' }).err, 'pw', '冠軍名單 要 老師密碼');
  const q1 = G4.post({ a: 'rpg', id: '40201', op: 'qz', v: SC.RPQV }); ok(q1.ok && q1.v.qz === SC.RPQV, '學生 5 題 都 答對 ➜ 伺服器 記下來');
  const T4 = G4.post({ a: 'teacher', pw: 'pw4' }); ok(T4.quiz && T4.quiz['40201'] && !T4.quiz['40601'] && T4.rqv === SC.RPQV, '老師看板 看得到 誰 看懂了 規則');
  const v4 = G4.post(body('40201', 'g4u1_1-1b', 3, { k: 'now' })); ok(v4.me && v4.me.dl && v4.me.dl.a === 100 && v4.me.dl.b === 0, '學生平板 拿得到 自己的 A 100%、B 0%（這週 答錯 2 題 還沒 改對）');
}
/* 2026-11-03 第四十二次 第 5 點：做到 一半 ＝ 立刻 存（題組名稱 後面「｜⏸ 任務只完成到第 13／25 題」）；一樣 的 編號 ＝ 蓋過去；做完 ＝ 蓋掉；進度（換 平板 接著 做）*/
{ const G5 = make({ TEACHER_PW: 'pw5' }), q = k => Array.from({ length: k }, (_, i) => [1, 0, 3, 0, .5, i]), R = (k, part, prog) => ({ a: 'rec', r: { id: '40205', set: 'g4gm_mt-x25', name: '📝 四年級 複習｜📝 25 題 挑戰', m: 'g', qs: q(k), raw: 0, src: 'home', dev: 'abc', u: 'run1', t: Date.now(), part, prog } });
  const rows = () => G5.books['紀錄'].d.slice(1).filter(x => String(x[1]) === '40205');
  let a = G5.post(R(13, 25, '{"x":25,"Q":[1]}')); ok(a.saved && a.part, '做到 一半 送得 進去（part）');
  ok(rows().length === 1 && /｜⏸ 任務只完成到第 13／25 題$/.test(rows()[0][SC.CI['題組名稱']]), '老師 看得到「任務只完成到第 13／25 題」');
  const f0 = SC.fromRow(rows()[0]); ok(f0.pt === 13 && f0.ptot === 25 && f0.name === '📝 四年級 複習｜📝 25 題 挑戰', '讀回來 ＝ 13／25、名字 乾淨');
  ok(!SC.counts(f0.ok, f0.n, f0.m, f0.fast, f0.pt), '做到 一半 不 算 練習次數');
  a = G5.post(R(17, 25, '{"x":25,"Q":[2]}')); ok(rows().length === 1 && /第 17／25 題/.test(rows()[0][SC.CI['題組名稱']]), '再 送 一次（17 題）＝ 蓋過去、還是 一列');
  const pg = G5.post({ a: 'prog', id: '40205', set: 'g4gm_mt-x25' }); ok(pg.ok && pg.prog === '{"x":25,"Q":[2]}', '換 平板：拿得到 進度');
  a = G5.post(R(25, 0)); ok(a.saved && !a.part && rows().length === 1 && !/⏸/.test(rows()[0][SC.CI['題組名稱']]) && +rows()[0][SC.CI['題數']] === 25, '做完 ＝ 蓋掉 做到 一半 的（一列、25 題）');
  ok(G5.post({ a: 'prog', id: '40205', set: 'g4gm_mt-x25' }).prog === null, '做完 以後 進度 刪掉');
  a = G5.post(R(25, 0)); ok(a.dup && rows().length === 1, '做完 的 再 送 一次 ＝ 重複，不存');
  const b = G5.post(Object.assign(R(8, 25), {})); ok(b.dup && rows().length === 1, '做完 以後 舊 的「做到 一半」補送 也 不會 蓋掉'); n += 0; }
console.log((bad ? '✗ ' : '✓ ') + '成績紀錄規則＋Apps Script 量了 ' + n + ' 項，失敗 ' + bad + ' 項');
process.exit(bad ? 1 : 0);
