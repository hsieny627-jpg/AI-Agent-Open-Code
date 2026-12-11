/* dream/_verify_preview.js — 第一百零五次 B 預覽 頁 量測（只 印 失敗）*/
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'); let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('❌ ' + m); } };
(async () => { /* 第一百零五次：GitHub Pages 不給 底線 開頭 的 檔案 ➜ 頁面 不可以 引用 _xxx.js（本機 file:// 會 過、網站 上 會 壞）*/
  const html = fs.readFileSync(path.join(__dirname, '..', 'listen/2026-12-11_B/index.html'), 'utf8'); ok(!/src="[^"]*\/_[^"]*"/.test(html), '引用 了 底線 開頭 的 檔案（網站 上 404）');
  const b = await chromium.launch();
  for (const [w, h] of [[820, 1180], [1024, 768], [1920, 1080]]) { const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, '..', 'listen/2026-12-11_B/index.html')); await p.waitForTimeout(300);
    for (const m of ['A', 'B']) { await p.evaluate(m => mode(m), m);
      for (let i = 0; i < 25; i++) { await p.evaluate(() => { cur = DREAM[Math.floor(Math.random() * DREAM.length)]; show(); });
        const r = await p.evaluate(() => ({ ox: document.documentElement.scrollWidth - innerWidth, s: sent(cur), rl: [...document.querySelectorAll('.reel span')].map(x => x.scrollWidth - x.clientWidth > 2 ? x.textContent : '').filter(Boolean) }));
        ok(r.ox <= 1, w + ' 超出 ' + r.ox); ok(!r.rl.length, w + ' 轉輪 字 超出 ' + r.rl); ok(/^I/.test(r.s) && /\.$/.test(r.s) && !/ a [aeiou]/i.test(r.s), '句子 ' + r.s); } }
    const bt = await p.evaluate(() => Math.min(...[...document.querySelectorAll('button')].map(x => x.getBoundingClientRect().height))); ok(bt >= 60, w + ' 按鈕 太小 ' + bt);
    ok(!errs.length, w + ' JS 錯誤 ' + errs); await p.close(); }
  await b.close(); console.log(fail ? '❌ ' + fail + ' 項 失敗' : '✅ 0 失敗'); process.exit(fail ? 1 : 0); })();
