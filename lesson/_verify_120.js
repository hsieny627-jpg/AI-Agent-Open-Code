/* lesson/_verify_120.js — 第一百二十次：✍️ 手寫 題 答錯頁「✍️ 你 寫 的」照 原樣 畫 回 學生 自己 的 筆畫（只 印 失敗＋一行 總結）
 *   node lesson/_verify_120.js
 *   g3l3/b1（單 一 條 四線格 q.hw）✕ 三種 螢幕：亂 寫 ➜ 答錯頁 有〔✍️ 你 寫 的〕畫布、畫布 有 紅色 筆畫、不 超出 畫面；答對 不 出現 */
const { chromium } = require('playwright');
const path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0;
const ok = (c, m) => { n++; if (!c) E.push(m); };
(async () => {
  const b = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const tag = vp.join('×');
    const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', r => /googleapis|gstatic|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCORE_TEST_OFF = 1; });
    await p.goto('file://' + path.join(ROOT, 'g3l3', 'b1', 'index.html')); await p.waitForTimeout(200);
    const ks = await p.evaluate(() => { const r = []; Object.keys(QB).forEach(k => (QB[k] || []).forEach((q, i) => { if (q && q.hw) r.push([k, i]); })); return r; });
    ok(ks.length > 0, tag + ' 找不到 手寫 題');
    for (const [k, i] of ks.slice(0, 2)) { const lab = tag + ' ' + k + i;
      await p.evaluate(x => { document.querySelector('#fbk').className = 'fbk'; window.__L34.startWith([x]); }, [k, i]);
      await p.waitForSelector('#hwpad canvas', { timeout: 3000 }).catch(() => {});
      const bx = await p.evaluate(() => { const r = document.querySelector('#hwpad canvas').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
      /* 在 中間 畫 一個 大 Z（不是 答案）*/
      const X = bx[0] + bx[2] * .2, Y = bx[1] + bx[3] * .3;
      await p.mouse.move(X, Y); await p.mouse.down(); await p.mouse.move(X + 80, Y, { steps: 6 }); await p.mouse.move(X, Y + bx[3] * .35, { steps: 6 }); await p.mouse.move(X + 80, Y + bx[3] * .35, { steps: 6 }); await p.mouse.up();
      await p.click('#okb'); await p.waitForTimeout(200);
      if (await p.$('#cdgo')) { await p.waitForTimeout(3200); await p.click('#cdgo').catch(() => {}); }
      await p.waitForSelector('#fbk.on', { timeout: 4000 }).catch(() => {});
      ok(/bad/.test(await p.getAttribute('#fbk', 'class') || ''), lab + ' 亂 寫 沒有 答錯頁');
      const r = await p.evaluate(() => { const c = document.querySelector('#fbk .hwmine canvas'); if (!c) return null; const R = c.getBoundingClientRect(), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let red = 0; for (let j = 0; j < d.length; j += 4) if (d[j] > 150 && d[j + 1] < 120 && d[j + 3] > 100) red++;
        const lab = document.querySelector('#fbk .hwmine span').getBoundingClientRect(); return { red, fit: R.left >= -1 && R.right <= innerWidth + 1, h: R.height, fs: parseFloat(getComputedStyle(document.querySelector('#fbk .hwmine')).fontSize) }; });
      ok(r, lab + ' 答錯頁 沒有〔✍️ 你 寫 的〕畫布'); if (!r) continue;
      ok(r.red > 50, lab + ' 畫布 上 沒有 紅色 筆畫 ' + (r && r.red));
      ok(r.fit, lab + ' 畫布 超出 畫面'); ok(r.h >= 60, lab + ' 畫布 太 小 ' + r.h); ok(r.fs >= 20, lab + ' 字 太 小 ' + r.fs);
    }
    ok(!errs.length, tag + ' 程式 錯誤 ' + errs[0]); await p.close(); }
  await b.close();
  E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項，' + E.length + ' 個 失敗');
  process.exit(E.length ? 1 : 0);
})();
