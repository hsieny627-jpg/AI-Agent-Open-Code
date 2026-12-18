/* 截圖 result.html 每 一位 的 秒懂 報告（假 資料）：node review2/_shot_r.js 輸出資料夾 */
const { chromium } = require('playwright'); const path = require('path'); const OUT = process.argv[2] || '.';
(async () => { const b = await chromium.launch();
  for (const vp of [[1180, 820], [820, 1180]]) { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); await p.route(/^https?:/, r => r.abort());
    await p.goto('file://' + path.join(__dirname, 'result.html')); await p.waitForTimeout(500);
    await p.evaluate(() => { const D = 864e5, T0 = Date.parse('2026-12-01T09:00:00+08:00'); STOPS.forEach(f => f()); STOPS = []; DT = {}; DQ = {};
      for (let k = 1; k <= 14; k++) { const i = '402' + (k < 10 ? '0' : '') + k;
        DT[i] = { pre: { v: 20, ans: TD.pre.items.map((_, j) => (j + k) % 3 ? 0.4 : 1), t: T0 }, post: { v: 20, ans: TD.pre.items.map((_, j) => (j + k) % 5 ? 1 : 0.5), t: T0 + 5 * D } };
        DQ[i] = { pre: { a: { int: 2, eff: 2 + k % 2, rd: 2, sp: 2, wr: 3, per: 2, anx: 3, sel: 2 }, t: T0 }, post: { a: { int: 3 + k % 2, eff: 4, rd: 3, sp: 3, wr: 4, per: 3, anx: 2, sel: 3 }, o: 'x', t: T0 + 5 * D } }; }
      paint(); R123.tab('tb'); }); await p.waitForTimeout(600);
    await p.click('#tb tbody tr:nth-child(3)'); await p.waitForTimeout(600); await p.evaluate(() => U127.play(1)); await p.waitForTimeout(1800);
    for (const y of [0, 700, 1400, 2100]) { await p.evaluate(y => { document.getElementById('u127').scrollTop = y; }, y); await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, 'R' + y + '_' + vp[0] + '.png') }); }
    await p.close(); }
  await b.close(); })();
