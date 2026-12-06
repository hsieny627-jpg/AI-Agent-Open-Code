/* g3mid/_verify_74.js — 2026-12-06 第七十四次 老師 7-(2)：8 號 要 寫 N 卻 寫 Mn，被 判 對
 *   做法：M（m、E、P）的 標準 寫法 做 很多 種「手指 寫 歪」的 樣子；電腦 覺得 最 像 M 的，要 寫 N 時 一定 判錯（也 看「只 看 形狀」那 一條 路）。
 *   node g3mid/_verify_74.js [舊版 _hw.js 的 路徑]   只 印 失敗 */
const { HW } = require(process.argv[2] || './_hw.js'); let n = 0; const bad = {}; let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const kid = v => { const sx = .6 + rnd() * .9, sl = (rnd() - .5) * .5, dx = rnd() * 2; return v.map(s => s.map(([x, y]) => [dx + x * sx + (1.5 - y) * sl + (rnd() - .5) * .18, y + (rnd() - .5) * .18])); };
for (const [w, x] of [['N', 'M'], ['n', 'm'], ['F', 'E'], ['R', 'P']]) HW.T[x].forEach(v => { for (let k = 0; k < 60; k++) { const s = kid(v);
  for (const np of [0, 1]) { const r = HW.rank(s, np); if (!r.length || r[0].ch !== x) continue; n++; if (HW.judge(s, w, np).ok) bad[x + '→' + w] = (bad[x + '→' + w] || 0) + 1; } } });
Object.keys(bad).forEach(k => console.log('✗ 寫 ' + k.split('→')[0] + '（要 寫 ' + k.split('→')[1] + '）判 對：' + bad[k] + ' 次'));
console.log((Object.keys(bad).length ? '❌' : '✅') + ' 第七十四次 M／N 這種 像 但 不同 的 字母：' + n + ' 項，' + Object.values(bad).reduce((a, b) => a + b, 0) + ' 個 失敗');
