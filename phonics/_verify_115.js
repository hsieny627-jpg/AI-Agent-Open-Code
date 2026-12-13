/* phonics/_verify_115.js — 第一百一十五次：44 音 秒懂 動畫 第 1 段 子母子：開頭 子音 ＝ 🙂 頭、母音 ＝ ❤ 心、結尾 子音 ＝ 🦶 腳（三種 螢幕）。只 印 失敗。 */
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), F = []; let n = 0;
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } });
    await p.goto('file://' + path.resolve(__dirname, 'sounds.html') + '#ani'); await p.waitForTimeout(1500);
    await p.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /全部 展示/.test(e.textContent) && e.offsetParent); x && x.click(); }); await p.waitForTimeout(2500);
    const r = await p.evaluate(() => [...document.querySelectorAll('.hhs .wrow')].filter(x => x.offsetParent).map(w => [...w.querySelectorAll('.bx')].map(x => (getComputedStyle(x, '::before').content || '').replace(/"/g, '').split(' ').pop()).join('')));
    n++; if (!r.some(s => s === '頭心腳')) F.push(vp.join('x') + ' 沒有 頭心腳（bat）：' + r.join('｜'));
    n++; if (!r.some(s => s === '頭心')) F.push(vp.join('x') + ' be 應該 是 頭心：' + r.join('｜')); await p.close(); }
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('🦶 腳 量測 ' + n + ' 項，失敗 ' + F.length); process.exit(F.length ? 1 : 0); })();
