/* 量測：node listen/2026-12-13_Q3/_verify.js ＝ 三種 螢幕 玩 完 12 題、結果 頁 沒有 超出、沒有 錯誤、每 個 結果 都 是 正向（不 出現 負面 字）。只 印 失敗 */
const { chromium } = require('playwright'); const f = []; let n = 0; const ok = (c, m) => { n++; if (!c) f.push(m); };
(async () => { const b = await chromium.launch();
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) for (let r = 0; r < 4; r++) {
    const p = await b.newPage({ viewport: { width: W, height: H } }), e = []; p.on('pageerror', x => e.push(x.message));
    await p.route('**/fonts.g*/**', x => x.abort()); await p.goto('file://' + __dirname + '/index.html');
    await p.click('#nx'); await p.click('#nx'); await p.click('#st');
    for (let q = 0; q < 12; q++) { const o = await p.$$('.op[data-k]'); ok(o.length >= 4, W + ' 第' + q + '題 選項 ' + o.length);
      const bad = await p.evaluate(() => [...document.querySelectorAll('.op')].filter(x => { const q = x.getBoundingClientRect(); return q.right > innerWidth + 1 || q.left < -1; }).length); ok(!bad, W + 'x' + H + ' 第' + q + '題 超出');
      await o[(q * 3 + r) % o.length].click(); }
    await p.waitForTimeout(1300);
    const t = await p.textContent('#app'); ok(/今天 最 亮 的 力量/.test(t) && /僅供 娛樂 參考/.test(t), W + ' 結果 頁');
    ok(!/null|undefined|NaN|不好|缺點|壞|弱/.test(t), W + ' 結果 有 不 該 有 的 字');
    const ov = await p.evaluate(() => [...document.querySelectorAll('.card,.tz,.hero .t')].filter(x => x.getBoundingClientRect().right > innerWidth + 1).length); ok(!ov, W + 'x' + H + ' 結果 超出');
    ok(!e.length, W + ' 錯誤 ' + e.join('|')); if (r === 0 && W === 1180 && process.env.SHOT) await p.screenshot({ path: process.env.SHOT, fullPage: true }); await p.close(); }
  await b.close(); f.forEach(x => console.log('❌ ' + x)); console.log('正向 心理 小遊戲 預覽 量測 ' + n + ' 項，' + f.length + ' 個 失敗'); })();
