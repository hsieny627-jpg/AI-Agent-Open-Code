/* sentences/_verify_toc74.js — 2026-12-06 第七十四次：共用 引擎 📑 目次 改 了（有 tg 才 分 群組）➜ 沒有 tg 的 網站 目次 要 跟 以前 一樣（格子 排列、點 了 跳 過去）
 *   node sentences/_verify_toc74.js   只 印 失敗 */
const fs = require('fs'), path = require('path'), { chromium } = require('/opt/node22/lib/node_modules/playwright');
const R = path.join(__dirname, '..'); let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const pages = ['sentences/unit1.html', 'sentences/unit2.html', 'G3 - L1 + L2/unit1.html', 'G3 - L1 + L2/unit2.html', 'g3l34/teach/index.html', 'g4l34/teach/index.html', 'g3-review/u1.html', 'g4-review/u2.html'].concat(fs.readdirSync(path.join(R, 'g34')).filter(f => /\.html$/.test(f)).map(f => 'g34/' + f));
(async () => { const br = await chromium.launch();
  for (const vp of [{ width: 1024, height: 768 }, { width: 820, height: 1180 }]) for (const pg of pages) { const f = path.join(R, pg); if (!fs.existsSync(f)) continue;
    const p = await br.newPage({ viewport: vp }), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + f); await p.waitForTimeout(700);
    if (!(await p.$('#tocBtn'))) { await p.close(); continue; }
    const vis = await p.$eval('#tocBtn', e => e.offsetParent !== null).catch(() => false); if (!vis) { await p.close(); continue; }
    await p.click('#tocBtn'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { const g = document.querySelector('#tocG'), t = [...document.querySelectorAll('#toc .ti')]; return { grid: getComputedStyle(g).display, grp: document.querySelector('#toc').classList.contains('grp'), n: t.length, cur: t.filter(x => x.classList.contains('cur')).length }; });
    ok(r.n > 0 && r.cur === 1, vp.width + ' ' + pg + '：目次 格子 ' + r.n + '、現在 ' + r.cur);
    ok(r.grp || r.grid === 'grid', vp.width + ' ' + pg + '：沒有 tg 的 目次 不是 格子 排列（' + r.grid + '）');
    if (r.n > 1) { await p.click('#toc .ti[data-n="1"]'); await p.waitForTimeout(400); ok(!(await p.$eval('#toc', e => e.classList.contains('on'))), vp.width + ' ' + pg + '：點 了 目次 沒有 關 起來'); }
    ok(!errs.length, vp.width + ' ' + pg + '：JS 例外 ' + errs.join(' | ')); await p.close(); }
  await br.close(); bad.forEach(m => console.log('✗ ' + m)); console.log((bad.length ? '❌' : '✅') + ' 第七十四次 共用 目次：' + n + ' 項，' + bad.length + ' 個 失敗'); })();
