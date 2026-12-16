/* spell/_verify.js — 拼字 比賽 練習 量測（iPad 橫、直、教室 大螢幕）：只 印 失敗＋一行 總結 */
const { chromium } = require('playwright'), path = require('path');
const VP = [[1180, 820], [820, 1180], [1920, 1080]]; let F = [], n = 0; const ck = (c, m) => { n++; if (!c) F.push(m); };
(async () => { const b = await chromium.launch();
  for (const [w, h] of VP) { const p = await b.newPage({ viewport: { width: w, height: h } }); const T = w + 'x' + h + ' ';
    await p.route('**/score/url.js', r => r.fulfill({ body: 'window.SCORE_URL="";', contentType: 'text/javascript' })); await p.route('**/live/fb.js', r => r.fulfill({ body: '', contentType: 'text/javascript' }));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '?g=4'); await p.waitForTimeout(400);
    ck(await p.$$eval('.card', a => a.length) === 5, T + '5 張 卡');
    ck((await p.textContent('.card')).includes('練功集 第 5～7 頁'), T + '名稱');
    for (const g of [3, 4]) for (let t = 1; t <= 5; t++) { const L = await p.evaluate(([g, t]) => __SPL.make(g, t), [g, t]);
      ck(L.length === 20, T + g + '-' + t + ' 20 題'); ck(new Set(L.map(x => x.e.toLowerCase())).size === 20, T + g + '-' + t + ' 不 重複');
      ck(L.every(x => x.p >= 5 && x.p <= [7, 9, 11, 13, 15][t - 1]), T + g + '-' + t + ' 頁 範圍');
      if (g === 3) { const ok = await p.evaluate(L => L.every(x => __SPL.ITEMS.some(i => i.e.indexOf(x.e) >= 0 && i.g === 3)), L); ck(ok, T + '三年級 只有 3 年級 的 字'); }
      if (t > 1) ck(L.filter(x => x.p <= [7, 9, 11, 13][t - 2]).length >= 6, T + g + '-' + t + ' 有 複習 前面 的 頁');
      ck(L.every(x => !x.h || x.acc.every(a => a[0].toLowerCase() === x.h.toLowerCase())), T + '提示 字母 對'); }
    /* 2026-12-13 第一百一十六次：每一次 題目 不同（連 做 6 次：跟 上一次 0 個 一樣；三種 答法 都 量）*/
    if (w === 1180) for (const m of ['ty', 'wr']) for (const g of [3, 4]) for (let t = 1; t <= 5; t++) { const r = await p.evaluate(([m, g, t]) => { __SPL.mode(m); localStorage.removeItem('spl_seen'); let last = null, worst = 0, all = new Set(), n = 0; for (let k = 0; k < 6; k++) { const L = __SPL.make(g, t); __SPL.seenPut(g, t, L); const ids = L.map(x => x.id); if (last) worst = Math.max(worst, ids.filter(x => last.includes(x)).length); ids.forEach(x => all.add(x)); last = ids; } __SPL.mode('ty'); return [worst, all.size]; }, [m, g, t]);
      ck(r[0] === 0, T + m + ' ' + g + '-' + t + ' 跟 上一次 一樣 的 題：' + r[0]); ck(r[1] >= 60, T + m + ' ' + g + '-' + t + ' 6 次 出過 的 字 ≧ 60：' + r[1]); }
    await p.evaluate(() => localStorage.removeItem('spl_seen'));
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
    ck(await p.isVisible('#res.on'), T + '結果 頁'); ck(await p.$$eval('.wc', a => a.length) === 5, T + '錯題 5 張'); ck(await p.$$eval('.wc', a => a.every(c => c.querySelectorAll('.dg .t').length >= 2)), T + '錯題 字母 對齊 方塊（Q4 樣品）'); if (!global.__shot) { global.__shot = 1; await p.screenshot({ path: '/tmp/claude-0/s/948657905588/scratchpad/sp.png' }); }
    ck(await p.$eval('#again', e => e.disabled), T + '錯題 聽完 前 鎖住');
    const ov = await p.evaluate(() => [...document.querySelectorAll('#res *')].filter(e => e.getBoundingClientRect().right > innerWidth + 2).length); ck(ov === 0, T + '結果 頁 不 超出');
    await p.close(); }
  /* 2026-12-12 第一百一十二次：✍️ 書寫 練習／🏆 模擬 比賽（電腦 自動 改：用 標準 寫法 的 筆畫 寫 進 格子）*/
  for (const [w, h] of VP) { const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: true }); const T = w + 'x' + h + ' ✍️ ';
    await p.route('**/score/url.js', r => r.fulfill({ body: 'window.SCORE_URL="";', contentType: 'text/javascript' })); await p.route('**/live/fb.js', r => r.fulfill({ body: '', contentType: 'text/javascript' }));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '?g=4&m=wr'); await p.waitForTimeout(400);
    ck(await p.$$eval('.msel button', a => a.length) === 3, T + '三種 答法'); ck((await p.textContent('.msel button.on')).includes('書寫 練習'), T + '書寫 練習 亮');
    ck((await p.textContent('.card')).includes('練功集 第 5～7 頁'), T + '卡片 寫 頁數'); ck((await p.textContent('.rule')).includes('前 5 名') && (await p.textContent('.rule')).includes('不能 擦'), T + '規則 前 5 名＋不能 擦');
    await p.click('.card[data-t="1"]'); await p.waitForTimeout(300); await p.click('#go'); await p.waitForTimeout(2600);
    ck(await p.isVisible('#padw canvas'), T + '四線格'); ck(!(await p.$('[data-k="bk"]')) && !(await p.$('.kb')), T + '沒有 擦掉／鍵盤');
    const bx = await p.$$eval('#padw canvas,.wbtn button,#zh', a => a.map(e => { const r = e.getBoundingClientRect(); return [r.bottom, r.right, r.height]; }));
    ck(bx.every(x => x[0] <= h + 1 && x[1] <= w + 1), T + '格子、按鈕 不 超出 畫面 ' + JSON.stringify(bx)); const ch = await p.$eval('#padw canvas', e => [e.getBoundingClientRect().height, e.getBoundingClientRect().width]); ck(ch[0] >= 200 && ch[1] >= w * .9, T + '一條 長 的 四線格 ' + ch);
    for (let i = 0; i < 4; i++) { const q = await p.evaluate(() => { const Q = __SPL.Q(); return Q.L[Q.i]; });
      const word = (i === 3 ? 'zzz' : q.e).replace(/[^A-Za-z ]/g, ''), st = q.h ? 1 : 0;
      await p.evaluate(w => { let x = .4, all = []; for (const c of w.replace(/ /g, '')) { const t = HW.T[c][0], xs = t.flat().map(q => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs); all = all.concat(t.map(s => s.map(q => [q[0] - x0 + x, q[1]]))); x += (x1 - x0) + .35; } __SPL.PAD().set(all); }, word.slice(st));
      await p.evaluate(() => __SPL.wKey('ok')); if (i === 3) { await p.waitForTimeout(250); const mc = await p.$$eval('#fb .mine canvas', a => a.map(e => { const r = e.getBoundingClientRect(); return [r.right, r.height]; })); ck(mc.length === 1 && mc[0][0] <= w + 1 && mc[0][1] >= 60, T + '答錯 沒有〔✍️ 你 寫 的〕筆畫 ' + JSON.stringify(mc)); } await p.waitForTimeout(i === 3 ? 2150 : 1000);
      const r = await p.evaluate(() => { const Q = __SPL.Q(); return Q.res[Q.res.length - 1]; }); ck(r && r[0] === (i === 3 ? 0 : 1), T + '第 ' + (i + 1) + ' 題 ' + word + ' 判 ' + JSON.stringify(r)); }
    /* 手指 真的 畫 一筆（l）：格子 收得到 */
    const cb = await p.$eval('#padw canvas', e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
    await p.mouse.move(cb[0] + cb[2] * .4, cb[1] + cb[3] * .12); await p.mouse.down(); await p.mouse.move(cb[0] + cb[2] * .4, cb[1] + cb[3] * .5, { steps: 6 }); await p.mouse.move(cb[0] + cb[2] * .4, cb[1] + cb[3] * .64, { steps: 4 }); await p.mouse.up();
    ck(await p.evaluate(() => __SPL.PAD().strokes().length === 1), T + '手指 寫 一筆 收到');
    await p.evaluate(() => __SPL.finish('time')); await p.waitForTimeout(400); /* 第一百二十次：錯題 總複習 也 看得到 自己 的 筆畫 */
    const wm = await p.$$eval('.wc .mine canvas', a => a.map(e => e.getBoundingClientRect().right)); ck(wm.length >= 1 && wm.every(x => x <= w + 1), T + '錯題 總複習 沒有 自己 的 筆畫 ' + JSON.stringify(wm));
    await p.close(); }
  { const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); const T = '🏆 模擬 比賽 ';
    await p.route('**/score/url.js', r => r.fulfill({ body: 'window.SCORE_URL="";', contentType: 'text/javascript' })); await p.route('**/live/fb.js', r => r.fulfill({ body: '', contentType: 'text/javascript' }));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '?g=3&m=mk&t=5'); await p.waitForTimeout(500); await p.click('#go'); await p.waitForTimeout(2600);
    ck(await p.isVisible('[data-k="skip"]'), T + '〔下一題〕'); ck((await p.textContent('#tm')).includes('10:') || (await p.textContent('#tm')).includes('9:'), T + '10 分鐘');
    const L = await p.evaluate(() => __SPL.Q().L.length); ck(L >= 30, T + '題目 夠 多 ' + L);
    await p.evaluate(() => __SPL.wKey('skip')); await p.waitForTimeout(2500);
    const q = await p.evaluate(() => { const Q = __SPL.Q(); return Q.L[Q.i]; }); await p.evaluate(w => { let x = .4, all = []; for (const c of w) { const t = HW.T[c][0], xs = t.flat().map(q => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs); all = all.concat(t.map(s => s.map(q => [q[0] - x0 + x, q[1]]))); x += (x1 - x0) + .35; } __SPL.PAD().set(all); }, q.e.replace(/[^A-Za-z]/g, '').slice(q.h ? 1 : 0));
    await p.evaluate(() => __SPL.wKey('ok')); await p.waitForTimeout(1100); await p.evaluate(() => __SPL.finish('time')); await p.waitForTimeout(300);
    const s = await p.evaluate(() => __SPL.score()); ck(s.ok === 1 && s.n === 2, T + '拼對 1、寫了 2：' + JSON.stringify(s));
    ck((await p.textContent('.big')).includes('1 題'), T + '結果 寫 拼對 幾 題'); ck((await p.textContent('#lb')).includes('前 5 名'), T + '前 5 名');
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
