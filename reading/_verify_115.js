/* reading/_verify_115.js — 第一百一十五次 第 8 點：教師 版 index.html（注音 切換＋每 個 字〔🔍〕）vs 學生 版 s.html（都 沒有，只 留〔中文〕）。三年級／四年級 ✕ 3 種 螢幕，只 印 失敗。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), path = require('path');
(async () => { const b = await chromium.launch(), F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) for (const g of [3, 4]) for (const f of ['index.html', 's.html']) {
    const T = vp.join('x') + ' ' + g + '年級 ' + f + '：', p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }), er = []; p.on('pageerror', e => er.push(e.message));
    await p.route(/script\.google|firebase|gstatic|googleapis/, r => r.abort());
    await p.goto('file://' + path.resolve(__dirname, f) + '?g=' + g + '&tab=all'); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => ({ md: document.querySelectorAll('#rsw [data-md]').length, zh: !!document.querySelector('#wzh'), z: [...document.querySelectorAll('.wpz')].filter(x => x.offsetParent).length, w: document.querySelectorAll('.wl .w').length }));
    ok(r.w > 10, T + '沒有 字 ' + r.w); ok(r.zh, T + '沒有〔中文〕');
    if (f === 'index.html') { ok(r.md === 4, T + '注音 切換 ' + r.md); ok(r.z >= r.w * 0.9, T + '〔🔍〕' + r.z + '／' + r.w);
      await p.evaluate(() => [...document.querySelectorAll('.wpz')].find(x => x.offsetParent).click()); await p.waitForTimeout(800);
      ok(await p.evaluate(() => { const w = document.getElementById('wpop'); return !!w && w.classList.contains('on'); }), T + '點〔🔍〕沒有 打開 秒懂 頁'); }
    else { ok(r.md === 0, T + '學生 版 還 有 注音 切換'); ok(r.z === 0, T + '學生 版 還 有〔🔍〕' + r.z); }
    ok(!er.length, T + er.join('|')); await p.close(); }
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('朗讀 教師 版／學生 版 量測 ' + n + ' 項，失敗 ' + F.length); process.exit(F.length ? 1 : 0); })();
