// 第一百一十七次：學生 先 打開 四年級 在家複習、之後 才 登入 ➜ 〔🐾 Review 2〕要 出現（假 Firebase：409 開）
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); let n = 0, f = 0; const ok = (c, m) => { n++; if (!c) { f++; console.log('✖', m); } };
  for (const vp of [{ width: 1180, height: 820 }, { width: 820, height: 1180 }]) {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.route(/firebasedatabase\.app/, r => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ 409: 'rt' }) }));
    await ctx.route(/script\.google/, r => r.fulfill({ body: '{}' }));
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file://' + path.resolve(__dirname, '../g4-review/index.html'));
    await p.waitForTimeout(1500);
    ok(await p.$eval('#gor2', e => e.hidden), vp.width + ' 沒 登入 ＝ 藏');
    await p.evaluate(() => localStorage.setItem('score_id_g4', '"40912"'));      // 在 這一頁 登入（不 重新 整理）
    await p.waitForTimeout(1600);
    ok(!(await p.$eval('#gor2', e => e.hidden)), vp.width + ' 409 登入 後 1.6 秒 ＝ 出現');
    const bx = await p.$eval('#gor2', e => { const r = e.getBoundingClientRect(); return r.right <= innerWidth + 1 && r.width > 100; });
    ok(bx, vp.width + ' 按鈕 在 畫面 內');
    await p.evaluate(() => localStorage.setItem('score_id_g4', '"40205"'));
    await p.waitForTimeout(1600);
    ok(await p.$eval('#gor2', e => e.hidden), vp.width + ' 402（沒 開）＝ 藏');
    await p.evaluate(() => localStorage.setItem('score_id_g4', 'null'));
    await p.waitForTimeout(1300);
    ok(await p.$eval('#gor2', e => e.hidden), vp.width + ' 登出 ＝ 藏');
    ok(!errs.length, vp.width + ' 頁面 錯誤 ' + errs.join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(`第一百一十七次 量測 ${n} 項，${f} 失敗`); process.exit(f ? 1 : 0);
})();
