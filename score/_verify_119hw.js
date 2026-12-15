/* score/_verify_119hw.js — 2026-12-15 第一百一十九次 D：✍️ 筆畫 時間、👩‍🏫 老師 改判（假 伺服器 跑 真的 Code.gs，絕不 送到 真的 成績表）
 *   node score/_verify_119hw.js   只印 失敗 和 一行 總結 */
const SC = require('./_calc.js'), { make } = require('./_gas_stub.js');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('✗ ' + m); } };
const K = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const sk = '*A:0z7Uea,7UfU@0A52/a:Kh@03';   /* 兩 筆 的 A（有 時間）＋一 筆 的 a */
ok(SC.SKRE.test(sk), '有 @ 時間 的 筆畫 收得 進去');
ok(SC.SKRE.test('*A:0z7Uea,7UfU/a:Kh'), '舊 的（沒有 時間）也 收');
ok(!SC.SKRE.test('*A:0z@!!'), '亂寫 的 不收');
const G = make({ TEACHER_PW: 'pw-test' }), now = Date.now();
const q = (o, why, e) => [o, o ? 0 : 1, 6, 0, o ? .5 : 0, 0, why || null, e || null];
const r = { id: '30405', set: 'g3gm_g3m-g25', name: 'x', raw: 3000, src: 'school', dev: 'abc', u: 'hwA', t: now, m: 'q', lc: 1,
  qs: [q(1), q(0, '~line', sk), q(1), q(0), q(1)] };
const v = G.post({ a: 'rec', r }); ok(v && !v.err, '送 一筆 有 筆畫 的 成績（' + JSON.stringify(v && v.err) + '）');
const row = SC.fromRow(G.books['紀錄'].d[1]); ok(row.qs[1][7] === sk, '筆畫＋時間 存 在 第 8 格');
const s0 = row.s, a0 = row.acc;
ok(G.post({ a: 'hwfix', pw: 'nope', u: 'hwA', q: 1, v: 1 }).err === 'pw', '沒 密碼 不能 改判');
ok(G.post({ a: 'hwfix', pw: 'pw-test', u: 'hwA', q: 0, v: 0 }).err === 'bad', '沒有 筆畫 的 題 不能 改判');
const f = G.post({ a: 'hwfix', pw: 'pw-test', u: 'hwA', q: 1, v: 1, why: '📏 頂天 立地 其實 對' });
ok(f.ok && f.hwfix.length === 1 && f.hwfix[0].c === 0 && f.hwfix[0].v === 1, '改判 存 進「改判」分頁（原本 電腦 判 錯）');
const T = G.post({ a: 'teacher', pw: 'pw-test' }); ok(T.hwfix && T.hwfix.length === 1, '老師看板 拿得到 改判 清單');
const R = SC.hwFix(T.rows.map(SC.fromRow).filter(x => x.id), T.hwfix).filter(x => x.u === 'hwA')[0];
ok(R.acc === 80 && a0 === 60, '正確率 60 ➜ 80（' + a0 + ' ➜ ' + R.acc + '）');
ok(R.s > s0 && R.tf && R.tf[1] === 1, '分數 跟著 變高、標記 老師 改判（' + s0 + ' ➜ ' + R.s + '）');
const V = G.get({ a: 'view', id: '30405', set: 'g3gm_g3m-g25' }); ok(V && V.me && V.me.acc === 80, '學生 平板 拿到 的 也 是 改判 後 的 正確率（' + (V && V.me && V.me.acc) + '）');
const f2 = G.post({ a: 'hwfix', pw: 'pw-test', u: 'hwA', q: 1, v: 0, why: '❌ 真的 寫錯' });
ok(f2.ok && f2.hwfix[1].c === 0, '再 改判 一次：電腦判 還是 記 原本 的（錯）');
const R2 = SC.hwFix(G.post({ a: 'teacher', pw: 'pw-test' }).rows.map(SC.fromRow).filter(x => x.id), f2.hwfix).filter(x => x.u === 'hwA')[0];
ok(R2.acc === 60 && R2.s === s0, '最後 一次 算：改回 錯 ＝ 分數 回到 原本');
/* 25 題 闖關（xN）分母 照 25 */
const X = { id: '30406', set: 'g3gm_g3m-x25', m: 'q', n: 5, qs: [q(1), q(0, '~draw', sk), q(1), q(1), q(1)], u: 'x1', s: 16, acc: 80, ok: 4 };
SC.hwFix([X], [{ u: 'x1', q: 1, v: 1, t: 1 }]); ok(X.s === 20 && X.acc === 100, '25 題 闖關 改判：答對 5 ÷ 25 ✕ 100 ＝ 20（' + X.s + '）');
console.log((bad ? '❌ ' : '✅ ') + '改判／筆畫 時間 ' + n + ' 項，失敗 ' + bad);
process.exit(bad ? 1 : 0);
