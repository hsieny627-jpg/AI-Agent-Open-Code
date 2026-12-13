/* lesson/_verify_115.js — 第一百一十五次：⚡ 現場任務 第三、四課 25 題（lesson/_page.html，?live=0304）結束、錯題 聽完 ＝ 本班 即時 排行榜＋〔🔁 再一次〕；
 * 〔再 玩 一次〕〔回 這一課 首頁〕藏 起來；平常（沒有 ?live）照舊。g3l34、g4l34 ✕ 現場／平常。只 印 失敗。 */
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
  for (const d of ['g3l34', 'g4l34']) for (const live of [1, 0]) {
    const T = d + (live ? ' 現場' : ' 平常') + '：', p = await b.newPage({ viewport: { width: 1024, height: 768 } }), er = []; p.on('pageerror', e => er.push(e.message));
    await p.route(/script\.google|firebase|gstatic|googleapis/, r => r.abort());
    await p.addInitScript(() => { window.__SCORE_TEST_OFF = 1; window.__L34NOLOGIN = 1; window.__L34LIVE = { on: () => true, poll() { return () => {}; }, set() { return Promise.resolve(); } };
      window.__PHLIVE = { get: () => Promise.resolve({ '30401': { n: 25, ok: 20, s: 80, t: 5 }, '30402': { n: 25, ok: 25, s: 100, t: 4 } }) }; });
    await p.goto('file://' + path.resolve(__dirname, '..', d, 'index.html') + (live ? '?live=0304' : '')); await p.waitForTimeout(900);
    await p.evaluate((live) => { if (live) { LP.t = 5; } const L = window.__L34; L.startWith(L.g && L.g.Q ? L.g.Q.slice(0, 2) : []); }, live).catch(() => {});
    await p.evaluate(() => { const L = window.__L34, Q = (window.__QALL || []); }).catch(() => {});
    /* 直接 結束：全部 答對（沒有 錯題）＝ 馬上 解鎖 */
    await p.evaluate(() => { try { window.__L34.fin(); } catch (e) { window.__E = e.message; } }); await p.waitForTimeout(2600);
    const r = await p.evaluate(() => ({ lb: !!document.querySelector('#end .lbw'), ag: getComputedStyle(document.getElementById('again')).display, tl: getComputedStyle(document.getElementById('toLobby')).display, rows: document.querySelectorAll('#end .lbr').length, e: window.__E || '' }));
    if (live) { ok(r.lb && r.ag === 'none' && r.tl === 'none', T + '沒有 換 成 排行榜 ' + JSON.stringify(r)); ok(r.rows >= 1, T + '排行榜 沒有 人');
      await p.evaluate(() => document.getElementById('lbAgain').click()); await p.waitForTimeout(500); ok(await p.evaluate(() => !document.querySelector('#end .lbw')), T + '〔🔁 再一次〕沒有 重新 開始'); }
    else ok(!r.lb && r.ag !== 'none', T + '平常 不該 換 ' + JSON.stringify(r));
    ok(!er.length, T + er.join('|')); await p.close(); }
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('第三、四課 25 題 現場 結束 排行榜 量測 ' + n + ' 項，失敗 ' + F.length); process.exit(F.length ? 1 : 0); })();
