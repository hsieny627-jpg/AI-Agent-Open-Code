/* review2/_verify_131.js — 2026-12-19 第一百三十一次（老師 選 甲）：老師 設「兩人 一台 平板」的 班，🏠 回家 時間 自動 變 一人 一台。
 * 課後班 400：星期二 16:10～17:30 ＝ 在 學校（老師 更正）。Review 2 首頁＋夢想 首頁。擋 網路。只印 失敗 項＋一行 總結。 */
const { chromium } = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const T = (d, h, m) => Date.UTC(2026, 11, d, h - 8, m);   /* 2026-12-15 ＝ 星期二、12-16 ＝ 星期三、12-19 ＝ 星期六 */
const CASES = [['402', T(15, 10, 0), 2, '二 10:00'], ['402', T(15, 16, 5), 1, '二 16:05'], ['402', T(16, 12, 30), 2, '三 12:30'], ['402', T(16, 12, 45), 1, '三 12:45'], ['402', T(19, 10, 0), 1, '六 10:00'], ['402', T(15, 7, 30), 1, '二 7:30'],
  ['400', T(15, 16, 30), 2, '課後班 二 16:30（在 學校）'], ['400', T(15, 17, 29), 2, '課後班 二 17:29'], ['400', T(15, 17, 31), 1, '課後班 二 17:31'], ['400', T(14, 16, 30), 1, '課後班 一 16:30']];
(async () => { const b = await chromium.launch(); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('✘ ' + m); } };
  const R = path.join(__dirname, '..'), sv = http.createServer((q, r) => fs.readFile(path.join(R, decodeURIComponent(q.url.split('?')[0])), (e, d) => { if (e) { r.writeHead(404); r.end(); } else r.end(d); })).listen(0), B = 'http://127.0.0.1:' + sv.address().port + '/';
  for (const [cls, now, want, tag] of CASES) { const id = cls + '12';
    /* Review 2 首頁 */
    let c = await b.newContext({ viewport: { width: 1180, height: 820 } }), p = await c.newPage(), er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    await p.addInitScript(`window.__R2OPEN=1;window.__R2STU=1;window.__R2ANIOK=1;window.__R2TM={'${cls}':'2'};window.__R2NOW=${now};try{localStorage.setItem('score_id_g4','"${id}"');localStorage.setItem('r2how_seen','1')}catch(e){}`);
    await p.goto(B + 'review2/index.html'); await p.waitForTimeout(1500); const y = p.locator('text=是，繼續'); if (await y.count() && await y.first().isVisible()) { await y.first().click(); await p.waitForTimeout(1200); }
    let s = await p.evaluate(() => { const bs = [].map.call(document.querySelectorAll('#r2mmode button'), e => ({ on: /\bon\b/.test(e.className), t: e.textContent, fs: parseFloat(getComputedStyle(e.querySelector('small')).fontSize), w: e.scrollWidth <= e.clientWidth + 1 })); return { bs, m: window.R2M.mode(), txt: document.getElementById('r2map').innerText }; });
    ok(s.m === want && s.bs.length === 2 && s.bs[want - 1].on && !s.bs[2 - want].on, 'Review 2 ' + tag + '：要 亮 ' + want + ' ' + JSON.stringify(s.bs.map(x => x.on)));
    ok(want === 1 ? /在家 ＝ 一人 一台/.test(s.bs[0].t) && s.bs[0].fs >= 15.5 && s.bs[0].w : /老師 決定 的/.test(s.bs[1].t), 'Review 2 ' + tag + '：小字 ' + s.bs.map(x => x.t).join('｜'));
    ok(want === 1 ? !/第二位 同學/.test(s.txt) : /第二位 同學/.test(s.txt), 'Review 2 ' + tag + '：第二位 同學 的 說明'); ok(!er.length, 'Review 2 ' + tag + ' JS 錯 ' + er[0]); await c.close();
    /* 夢想 首頁（四年級）*/
    c = await b.newContext({ viewport: { width: 1180, height: 820 } }); p = await c.newPage(); er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    await p.addInitScript(`window.__DRFAST=1;window.__DRSTU=1;window.__DRCONF={'${cls}':'2'};window.__DRNOW=${now};window.__DRID='${id}';`);
    await p.goto(B + 'dream/index.html?m=1'); await p.waitForTimeout(1500);
    s = await p.evaluate(() => { const S = window.DRG.state(), bs = [].map.call(document.querySelectorAll('#drmmode button'), e => ({ on: /\bon\b/.test(e.className), t: e.textContent })); return { m: S.op && S.op.m, bs }; });
    ok(s.m === want && s.bs.length === 2 && s.bs[want - 1].on && !s.bs[2 - want].on, '夢想 ' + tag + '：要 亮 ' + want + ' ' + JSON.stringify(s)); ok(want === 1 ? /在家 ＝ 一人 一台/.test(s.bs[0].t) : /老師 決定 的/.test(s.bs[1].t), '夢想 ' + tag + '：小字'); ok(!er.length, '夢想 ' + tag + ' JS 錯 ' + er[0]); await c.close(); }
  /* 老師 設 一人 的 班：不管 幾點 都 一人，小字 還是「老師 決定 的」*/
  { const c = await b.newContext({ viewport: { width: 820, height: 1180 } }), p = await c.newPage(); await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    await p.addInitScript(`window.__R2OPEN=1;window.__R2STU=1;window.__R2ANIOK=1;window.__R2TM={'402':'1'};window.__R2NOW=${T(19, 10, 0)};try{localStorage.setItem('score_id_g4','"40212"');localStorage.setItem('r2how_seen','1')}catch(e){}`);
    await p.goto(B + 'review2/index.html'); await p.waitForTimeout(1500); const t = await p.evaluate(() => document.querySelector('#r2mmode button.on').textContent); ok(/一人 一台 平板/.test(t) && /老師 決定 的/.test(t), '老師 設 一人：' + t); await c.close(); }
  await b.close(); sv.close(); console.log((bad ? '❌' : '✅') + ' 第一百三十一次 回家 自動 一人：' + n + ' 項，' + bad + ' 個 失敗'); process.exit(bad ? 1 : 0); })();
