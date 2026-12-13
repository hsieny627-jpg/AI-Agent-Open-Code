/* hope/_verify.js — 第一百一十六次：🌟 希望 力量（兒童 希望 量表）量測：iPad 橫／直、教室 大螢幕 ✕ 一人／兩人；只 印 失敗＋一行 總結。
 * Firebase 用 假 的（攔 LIVE_DB 的 PUT），絕對 不 連 真的。 */
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) for (const N of [1, 2]) {
    const T = vp.join('x') + ' ' + N + '人：', p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }), er = [], put = []; p.on('pageerror', e => er.push(e.message));
    await p.route(/fonts\.googleapis|gstatic/, r => r.abort());
    await p.route('**/live/fb.js', r => r.fulfill({ body: 'window.LIVE_DB="https://fake.db";', contentType: 'text/javascript' }));
    await p.route('https://fake.db/**', r => { if (r.request().method() === 'PUT') put.push([r.request().url(), r.request().postData()]); r.fulfill({ body: 'null', contentType: 'application/json' }); });
    await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?live=0406'); await p.waitForTimeout(500);
    ok(await p.isVisible('.scn'), T + '秒懂 動畫'); ok((await p.$$('.ctl button')).length === 4, T + '暫停／再一次／慢／下一幕');
    for (let i = 0; i < 4; i++) await p.click('#nx'); await p.waitForTimeout(200);
    ok(await p.isVisible('#m2'), T + '一人／兩人 選擇'); await p.click(N === 1 ? '#m1' : '#m2'); await p.waitForTimeout(200);
    const pads = await p.$$('.pad'); ok(pads.length === N, T + '半邊 數 ' + pads.length);
    const ids = ['40612', '40613'];
    for (let k = 0; k < N; k++) { for (const c of ids[k]) await pads[k].$eval('[data-k="' + c + '"]', e => e.click()); await pads[k].$eval('[data-k="ok"]', e => e.click()); }
    await p.waitForTimeout(200);
    const geo = await p.evaluate(() => { const o = [...document.querySelectorAll('.opt,.q')].map(e => e.getBoundingClientRect()); return { over: o.filter(r => r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.left < -1).length, small: [...document.querySelectorAll('.opt')].filter(e => e.getBoundingClientRect().height < 56).length, n: document.querySelectorAll('.opt').length, fs: Math.min(...[...document.querySelectorAll('.q b')].map(e => parseFloat(getComputedStyle(e).fontSize))) }; });
    ok(geo.n === 6 * N, T + '選項 ' + geo.n); ok(!geo.over, T + '超出 畫面 ' + geo.over); ok(!geo.small, T + '選項 < 56px：' + geo.small); ok(geo.fs >= 24, T + '題目 字 ' + geo.fs);
    const want = [[4, 5, 3, 6, 2, 4], [6, 6, 6, 6, 6, 6]];
    for (let q = 0; q < 6; q++) for (let k = 0; k < N; k++) { await pads[k].$eval('.opt[data-v="' + want[k][q] + '"]', e => e.click()); await p.waitForTimeout(k === N - 1 ? 450 : 60);
      if (q === 0 && k === N - 1) { ok(!(await pads[0].$('.opt.hit')), T + '選了 以後 不 留 痕跡（旁邊 看不到）'); } }
    await p.waitForTimeout(2200);
    const res = await p.evaluate(() => [...document.querySelectorAll('.rb .t em')].map(e => e.textContent));
    ok(res.length === 2 * N, T + '結果 兩 條 ✕ ' + N); ok(res[0] === '9／18' && res[1] === '15／18', T + '左邊 動力 9 方法 15：' + res.slice(0, 2));
    if (N === 2) ok(res[2] === '18／18' && res[3] === '18／18', T + '右邊 18 18');
    const txt = await p.textContent('#app'); ok(!/低|不好|差|缺點/.test(txt), T + '結果 有 負面 字');
    ok(put.length === N && put.every(x => /rooms\/9406\/hope\/4061[23]\/[0-9]+\.json/.test(x[0])), T + '送 Firebase ' + put.map(x => x[0]).join(' '));
    ok(put.length && JSON.parse(put[0][1]).it.join() === want[0].join(), T + '送 的 答案');
    ok(await p.evaluate(() => [...document.querySelectorAll('.done')].every(e => /收到/.test(e.textContent))), T + '✅ 老師 收到 了');
    ok(!er.length, T + er.join('|')); await p.close(); }
  { const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); await p.route(/fonts\.googleapis|gstatic|fb\.js/, r => r.abort());
    await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?live=0406'); await p.evaluate(() => __HOPE.go(1));
    for (const c of '30412') await p.click('[data-k="' + c + '"]'); await p.click('[data-k="ok"]'); ok(/班級 不對/.test(await p.textContent('.msg')), '別班 號碼 沒 擋'); await p.close(); }
  { const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); await p.route(/fb\.js/, r => r.fulfill({ body: '', contentType: 'text/javascript' }));
    await p.goto('file://' + path.resolve(__dirname, 'teacher.html')); ok(/只有 老師/.test(await p.textContent('body')), '老師 頁 沒 鎖');
    await p.evaluate(() => { window.__HOPET = 1; __HOPEDRAW({ '304': { '30412': { 1: { t: 1, id: '30412', it: [4, 5, 3, 6, 2, 4], a: 9, p: 15, s: 24, n: 2 } } } }); });
    ok(await p.$$eval('table tr', a => a.length) === 3, '老師 表 1 人＋平均'); ok(/Snyder/.test(await p.textContent('body')), '老師 頁 有 出處'); await p.close(); }
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('🌟 希望 力量 量測 ' + n + ' 項，失敗 ' + F.length); process.exit(F.length ? 1 : 0); })();
