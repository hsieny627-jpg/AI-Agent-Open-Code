/* lesson/_verify_100.js — 2026-12-11 第一百次：秒懂 動畫〔▶ 自動 播放〕量測（只印 失敗 項＋一行 總結）
 * g3l34 g4l34 g3l3 g4l3 review2 ✕ 學生 版／目次 版 ✕ 三種 螢幕：按鈕 在、≧ 56px、字 ≧ 18px、不 超出 畫面、不 跟 別 的 按鈕 重疊；
 * 開了 ＝ 自己 往下 翻 3 頁；暫停 ＝ 停住；再 按 ＝ 關掉 不 翻；最後 一頁 不 自己 進 25 題；重新 打開 還 記得。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
(async () => { const br = await chromium.launch();
  for (const d of ['g3l34', 'g4l34', 'g3l3', 'g4l3', 'review2']) for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) for (const md of ['S', 'T']) { const tag = d + ' ' + vp.join('×') + ' ' + md;
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true }); await ctx.route(/firebase|script\.google/, r => r.abort());
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCNOJIT = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); }; });
    await p.goto('file://' + path.join(ROOT, d, 'index.html') + '?home=1');
    await p.evaluate(md => { if (md === 'S') document.getElementById('goS').click(); else playMode('T', 0); }, md); await p.waitForTimeout(300);
    const L = await p.evaluate(() => { const b = document.getElementById('cAuto'), r = b.getBoundingClientRect(), out = [];
      if (r.height < 56) out.push('太 矮 ' + r.height); if (parseFloat(getComputedStyle(b).fontSize) < 18) out.push('字 太小'); if (r.left < 0 || r.right > innerWidth + 1) out.push('超出 左右');
      document.querySelectorAll('.ctl button').forEach(x => { if (x === b || x.hidden) return; const q = x.getBoundingClientRect(); if (q.left < r.right - 2 && q.right > r.left + 2 && q.top < r.bottom - 2 && q.bottom > r.top + 2) out.push('蓋住 ' + x.id); });
      return { out, t: b.textContent }; });
    ok(!L.out.length && /自動/.test(L.t), tag + ' 按鈕 ' + JSON.stringify(L));
    const n0 = await p.evaluate(() => A.n); await p.click('#cAuto');
    await p.waitForFunction(n0 => A.n >= n0 + 3 || A.n + 1 >= A.list.length, n0, { timeout: 20000 }).catch(() => {});
    const n1 = await p.evaluate(() => A.n); ok(n1 >= Math.min(n0 + 3, (await p.evaluate(() => A.list.length)) - 1), tag + ' 自動 沒有 往下 翻 ' + n0 + '➜' + n1);
    await p.click('#cPause'); const a = await p.evaluate(() => A.n); await p.waitForTimeout(800); ok(await p.evaluate(a => A.n === a, a), tag + ' 暫停 了 還 在 翻');
    await p.click('#cPause'); await p.click('#cAuto'); await p.waitForTimeout(300); const b = await p.evaluate(() => A.n); await p.waitForTimeout(800);
    ok(await p.evaluate(b => A.n === b && !A.auto, b), tag + ' 關掉 了 還 在 翻'); ok(/自動 播放/.test(await p.textContent('#cAuto')), tag + ' 關掉 後 字 不對');
    /* 最後 一頁：不 自己 進 25 題 */
    await p.evaluate(() => { scene(A.list.length - 2); }); await p.click('#cAuto'); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => document.getElementById('ani').classList.contains('on') && A.n === A.list.length - 1), tag + ' 最後 一頁 自己 跑 去 25 題 或 沒 到 最後');
    await p.reload(); await p.waitForTimeout(200); ok(await p.evaluate(() => A.auto === true), tag + ' 重新 打開 不 記得');
    ok(!errs.length, tag + ' 錯誤 ' + errs.slice(0, 2).join('｜')); await ctx.close(); }
  await br.close(); E.slice(0, 30).forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
