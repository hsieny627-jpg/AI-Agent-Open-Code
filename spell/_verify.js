/* spell/_verify.js — 拼字 比賽 練習 量測（iPad 橫、直、教室 大螢幕）：只 印 失敗＋一行 總結 */
const { chromium } = require('playwright'), path = require('path');
const VP = [[1180, 820], [820, 1180], [1920, 1080]]; let F = [], n = 0; const ck = (c, m) => { n++; if (!c) F.push(m); };
(async () => { const b = await chromium.launch();
  for (const [w, h] of VP) { const p = await b.newPage({ viewport: { width: w, height: h } }); const T = w + 'x' + h + ' ';
    await p.route('**/score/url.js', r => r.fulfill({ body: 'window.SCORE_URL="";', contentType: 'text/javascript' })); await p.route('**/live/fb.js', r => r.fulfill({ body: '', contentType: 'text/javascript' }));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '?g=4'); await p.waitForTimeout(400);
    ck(await p.$$eval('.card', a => a.length) === 5, T + '5 張 卡');
    ck((await p.textContent('.card')).includes('四年級 拼字 比賽 P5～7'), T + '名稱');
    for (const g of [3, 4]) for (let t = 1; t <= 5; t++) { const L = await p.evaluate(([g, t]) => __SPL.make(g, t), [g, t]);
      ck(L.length === 20, T + g + '-' + t + ' 20 題'); ck(new Set(L.map(x => x.e.toLowerCase())).size === 20, T + g + '-' + t + ' 不 重複');
      ck(L.every(x => x.p >= 5 && x.p <= [7, 9, 11, 13, 15][t - 1]), T + g + '-' + t + ' 頁 範圍');
      if (g === 3) { const ok = await p.evaluate(L => L.every(x => __SPL.ITEMS.some(i => i.e.indexOf(x.e) >= 0 && i.g === 3)), L); ck(ok, T + '三年級 只有 3 年級 的 字'); }
      if (t > 1) ck(L.filter(x => x.p <= [7, 9, 11, 13][t - 2]).length >= 6, T + g + '-' + t + ' 有 複習 前面 的 頁');
      ck(L.every(x => !x.h || x.acc.every(a => a[0].toLowerCase() === x.h.toLowerCase())), T + '提示 字母 對'); }
    await p.click('.card[data-t="2"]'); await p.waitForTimeout(300);
    ck(await p.isVisible('#go'), T + '開始 按鈕'); await p.click('#go'); await p.waitForTimeout(2600);
    ck(await p.isVisible('#zh'), T + '題目 出來'); ck(await p.evaluate(() => !document.querySelector('audio')), T + '測驗 中 沒有 聲音');
    const kb = await p.$$eval('.kb button', a => a.map(e => { const r = e.getBoundingClientRect(); return [r.height, r.right, r.bottom]; }));
    ck(kb.every(x => x[0] >= 56 && x[1] <= w + 1 && x[2] <= h + 1), T + '鍵盤 ≧56px、不 超出 畫面');
    for (let i = 0; i < 20; i++) { const q = await p.evaluate(() => { const Q = __SPL.Q(); return Q.L[Q.i]; }); if (!q) break;
      const ans = i % 4 === 3 ? 'zzz' : q.acc[0]; const start = q.h ? 1 : 0;
      for (const c of ans.toLowerCase().slice(start)) await p.evaluate(c => __SPL.key(c === ' ' || c === '-' || c === "'" ? ' ' : c), c);
      await p.evaluate(() => __SPL.key('ok')); await p.waitForTimeout(i % 4 === 3 ? 1900 : 700); }
    const s = await p.evaluate(() => __SPL.score()); ck(s.ok === 15 && s.acc === 75, T + '計分 15/20＝75%：' + JSON.stringify(s));
    ck(await p.isVisible('#res.on'), T + '結果 頁'); ck(await p.$$eval('.wc', a => a.length) === 5, T + '錯題 5 張');
    ck(await p.$eval('#again', e => e.disabled), T + '錯題 聽完 前 鎖住');
    const ov = await p.evaluate(() => [...document.querySelectorAll('#res *')].filter(e => e.getBoundingClientRect().right > innerWidth + 2).length); ck(ov === 0, T + '結果 頁 不 超出');
    await p.close(); }
  /* ⚡ 現場任務：假 資料庫 */
  const p = await b.newPage({ viewport: { width: 1180, height: 820 } });
  await p.route('**/score/url.js', r => r.fulfill({ body: 'window.SCORE_URL="";', contentType: 'text/javascript' })); await p.addInitScript(() => { window.__SPNOLOGIN = 1; window.__SPLIVE = { on: () => 1, P: [], set: function (k, v) { this.P.push([k, v]); }, poll: function (k, ms, cb) { window.__cb = cb; } }; });
  await p.goto('file://' + path.join(__dirname, 'index.html') + '?live=0402'); await p.waitForTimeout(400);
  ck((await p.textContent('#ov')).includes('等 老師'), 'live 等 老師');
  await p.evaluate(() => { window.SCID = '40203'; __cb({ on: 1, set: 'spl', t: Date.now(), pk: '3', d: 300000 }); }); await p.waitForTimeout(2600);
  ck(await p.isVisible('#zh'), 'live 開始'); ck((await p.textContent('.bar')).includes('P5～11'), 'live 第 3 次');
  await p.evaluate(() => __cb({ on: 0 })); await p.waitForTimeout(300); ck(await p.isVisible('#res.on'), 'live 老師 結束 ＝ 交卷');
  ck(await p.evaluate(() => !document.querySelector('.scH,[data-rpg]') || getComputedStyle(document.querySelector('.scH,[data-rpg]')).display === 'none'), 'live 沒有 戰神之路');
  await b.close(); console.log(F.length ? F.join('\n') : '', '\n拼字 量測 ' + n + ' 項，失敗 ' + F.length); })();
