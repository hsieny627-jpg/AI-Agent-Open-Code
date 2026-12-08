/* words/_verify_hub83.js — 2026-12-08 第八十三次：總首頁 四年級 ➜ 🐾 Review 2 資料夾（review2/index.html）。只 印 失敗 項。 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), ROOT = path.join(__dirname, '..'), E = []; let n = 0;
(async () => { const br = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/^https?:\/\//, r => r.abort());
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + path.join(ROOT, 'index.html')); await p.waitForTimeout(500);
    await p.click('.hf-gb[data-g="g4"]'); await p.waitForTimeout(300);
    const fd = await p.evaluate(() => { const f = [...document.querySelectorAll('.hf-fd')].find(x => /Review 2/.test(x.querySelector('button').textContent)); if (!f) return null; f.querySelector('button').click(); return true; });
    await p.waitForTimeout(400);
    n++; const r = await p.evaluate(() => { const a = document.querySelector('.hf-fd a[href="review2/index.html"]'); if (!a) return null; a.scrollIntoView(); const b = a.getBoundingClientRect(); return { t: a.textContent, vis: b.width > 0 && b.height > 0, h: b.height, fs: parseFloat(getComputedStyle(a).fontSize), in: b.left >= -1 && b.right <= innerWidth + 1, ox: document.documentElement.scrollWidth - innerWidth }; });
    if (!fd || !r || !r.vis || !r.in || r.ox > 1 || r.h < 44 || r.fs < 18) E.push(tag + ' 四年級 ➜ Review 2 資料夾 ➜ 連結 不對 ' + JSON.stringify({ fd, r }));
    n++; if (errs.length) E.push(tag + ' JS 錯誤：' + errs.slice(0, 2).join(' | ')); await ctx.close(); }
  n++; if (!fs.existsSync(path.join(ROOT, 'review2', 'index.html'))) E.push('review2/index.html 不 存在');
  await br.close(); E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' 總首頁 Review 2：' + n + ' 項，' + E.length + ' 個失敗'); process.exit(E.length ? 1 : 0); })();
