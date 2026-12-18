/* tools/verify_listen128.js — 第一百二十八次 試聽 頁 listen/2026-12-18_P128（o、u 現在／A／B／C）量測：node tools/verify_listen128.js（只 印 失敗）
 * 沒有 程式 錯誤、每 一顆 按鈕 都 會 播、播 的 每 一個 檔 都 存在 而且 不是 空 的、沒有 橫 捲、按鈕 ≧ 56px、字 ≧ 20px；網站 的 s_aa／s_uh 還 沒 換（跟 now/ 一樣）*/
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..'), D = path.join(ROOT, 'listen/2026-12-18_P128'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
(async () => { const br = await chromium.launch();
  for (const k of ['s_aa', 's_uh']) ok(fs.readFileSync(path.join(D, 'now', k + '.mp3')).equals(fs.readFileSync(path.join(ROOT, 'phonics/au', k + '.mp3'))), '網站 的 ' + k + ' 跟 now/ 不 一樣（已經 換 了？）');
  for (const g of ['now', 'A', 'B', 'C']) for (const k of ['s_aa', 's_uh']) { const f = path.join(D, g, k + '.mp3'); ok(fs.existsSync(f) && fs.statSync(f).size > 2000, '沒有 檔 ' + g + '/' + k); }
  for (const vp of [[1180, 820], [820, 1180], [1366, 1024]]) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { HTMLMediaElement.prototype.play = function () { (window.__S = window.__S || []).push(this.src); const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); }; });
    await p.goto('file://' + path.join(D, 'index.html')); await p.waitForTimeout(300);
    const bs = await p.$$('button'); ok(bs.length === 16, tag + ' 按鈕 數 ' + bs.length);
    for (const b of bs) { const before = await p.evaluate(() => (window.__S || []).length); await b.click(); await p.waitForTimeout(b && await b.getAttribute('data-p') ? 1700 : 120); const after = await p.evaluate(() => window.__S.length); ok(after > before, tag + ' 按鈕 沒 播 ' + await b.innerText());
      if (await b.getAttribute('data-p')) ok(after - before === 4, tag + ' 連著 聽 應該 播 4 次 ' + (after - before)); }
    const played = await p.evaluate(() => window.__S || []);
    for (const s of new Set(played)) { const f = decodeURIComponent(s.replace(/^file:\/\//, '')); ok(fs.existsSync(f) && fs.statSync(f).size > 2000, tag + ' 沒有 這個 聲音 檔 ' + s); }
    ok(new Set(played).size === 12, tag + ' 應該 有 12 個 不同 的 檔 ' + new Set(played).size);
    const lay = await p.evaluate(() => ({ ov: document.documentElement.scrollWidth > innerWidth + 2, small: [...document.querySelectorAll('button')].filter(b => b.getBoundingClientRect().height < 56).length,
      tiny: [...document.querySelectorAll('p,td,th,button,b')].filter(e => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 20).length }));
    ok(!lay.ov, tag + ' 有 橫 捲'); ok(!lay.small, tag + ' 按鈕 太小 ' + lay.small); ok(!lay.tiny, tag + ' 字 太小 ' + lay.tiny);
    ok(!errs.length, tag + ' 程式 錯誤 ' + errs.join('｜')); await ctx.close(); }
  await br.close(); E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第一百二十八次 試聽頁：' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0); })();
