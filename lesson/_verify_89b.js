/* lesson/_verify_89b.js — 第八十九次（第二個 對話）🔁 第 2 次 以後 10 題（score/_round.js）量測。只 印 失敗＋一行 總結
 *   node lesson/_verify_89b.js g3l34 g4l34 g3l3 g4l3 review2
 * 第 1 次 25 題、沒有 紫色 橫幅；做完（錯 2 題）➜ 第 2 次 10 題、橫幅、前面 ＝ 上次 錯 的 那 一型（🔁 標籤）、結束 頁「上一次 ➜ 這一次」放得下、成績 名稱「第 2 次 10 題」；第 3 次 也 10 題 */
const { chromium } = require('playwright'), path = require('path');
const SITES = process.argv.slice(2).length ? process.argv.slice(2) : ['g3l34', 'g4l34', 'g3l3', 'g4l3', 'review2'];
let n = 0, fails = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('✗ ' + m); } };
(async () => { const b = await chromium.launch();
  for (const site of SITES) for (const [W, H] of [[1024, 768], [820, 1180], [1920, 1080]]) { const tag = site + ' ' + W + 'x' + H;
    const p = await b.newPage({ viewport: { width: W, height: H } }), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', r => /googleapis|gstatic|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCORE_TEST_OFF = 1; window.__L34REC = []; try { localStorage.clear(); } catch (e) {} });
    await p.goto('file://' + path.resolve(__dirname, '..', site, 'index.html')); await p.waitForTimeout(300);
    const r1 = await p.evaluate(() => { window.__L34.startGame(); const g = window.__L34.g; return { n: g.Q.length, rn: g.rn, ban: !!document.querySelector('.rndb') }; });
    ok(r1.n === 25 && r1.rn === 1 && !r1.ban, tag + ' 第 1 次 ' + JSON.stringify(r1));
    const e1 = await p.evaluate(() => { const g = window.__L34.g; g.wrong = [0, 1]; g.ok = 23; g.res = g.Q.map((_, i) => i > 1 ? 1 : 0); g.k = g.Q.length - 1; window.__L34.fin(); return { h: !!document.querySelector('#end .rndh'), wt: [g.Q[0][0], g.Q[1][0]] }; });
    ok(!e1.h, tag + ' 第 1 次 結束 頁 不該 有 第 N 次');
    await p.evaluate(() => window.__L34.startGame()); await p.waitForTimeout(150);
    const r2 = await p.evaluate(() => { const g = window.__L34.g; return { n: g.Q.length, rn: g.rn, ban: !!document.querySelector('.rndb'), re: g.Q.filter(x => x[2]).map(x => x[0]) }; });
    ok(r2.n === 10 && r2.rn === 2 && r2.ban, tag + ' 第 2 次 ' + JSON.stringify(r2));
    ok(r2.re.length >= 1 && r2.re.every(t => e1.wt.indexOf(t) >= 0), tag + ' 第 2 次 前面 不是 上次 錯 的 那 一型 ' + JSON.stringify(r2.re) + ' vs ' + e1.wt);
    await p.waitForFunction(() => /第 1 ／ 10 題/.test(document.querySelector('#gno').textContent), null, { timeout: 6000 }).catch(() => ok(0, tag + ' 第 2 次 沒有 開始「第 1 ／ 10 題」'));
    const tg = await p.evaluate(() => !!document.querySelector('#qbox .rndt')); ok(tg, tag + ' 第 1 題 沒有「🔁 上次 錯 的 題型」');
    const e2 = await p.evaluate(() => { const g = window.__L34.g; g.wrong = [3]; g.ok = 9; g.k = 9; window.__L34.fin(); const h = document.querySelector('#end .rndh'); if (!h) return null; const r = h.getBoundingClientRect();
      return { t: h.textContent, in: r.left >= -1 && r.right <= innerWidth + 1, rec: window.__L34REC.slice() }; });
    ok(e2 && /第 2 次/.test(e2.t) && /上一次 92 分 ➜ 這一次 90 分/.test(e2.t.replace(/\s+/g, ' ')) && e2.in, tag + ' 第 2 次 結束 頁 ' + JSON.stringify(e2));
    await p.evaluate(() => window.__L34.startGame()); await p.waitForTimeout(150);
    const r3 = await p.evaluate(() => ({ n: window.__L34.g.Q.length, rn: window.__L34.g.rn })); ok(r3.n === 10 && r3.rn === 3, tag + ' 第 3 次 ' + JSON.stringify(r3));
    errs.forEach(e => ok(0, tag + ' 程式 錯誤：' + e)); await p.close(); }
  await b.close(); console.log((fails ? '❌' : '✅') + ' 第八十九次 lesson 第 2 次 10 題：' + n + ' 項，失敗 ' + fails); })();
