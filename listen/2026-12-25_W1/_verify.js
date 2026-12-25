/* node listen/2026-12-25_W1/_verify.js [Z=1] [VP=0～3] [G=3 或 4 指定年級] [NOBOT=1 只量觸控] [BOT=3 或 4 只量自動玩到通關] — 《World One》試玩頁量測
   ① 三種平板＋教室螢幕都打得開、沒有錯誤、模型和圖都讀到 ② 真的用手指按：往前跑、跳、按住滑翔、點英文字 ➜ 排好 ➜ 橋長出來
   ③ 點錯字：句子不會出現錯的字 ④ 字不會跑出畫面、按鈕夠大、字夠大 ⑤ 自動玩可以從頭玩到通關 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const VPS = [[1024, 768], [820, 1180], [1180, 820], [1920, 1080]]; let ok = 0, bad = []; const GR = i => +process.env.G || (i % 2 ? 4 : 3);
const T = (c, m) => { if (c) ok++; else { bad.push(m); console.log('❌', m); } };
(async () => {
  const sv = await require('../../tools/serve.js').serve(), base = sv.url.replace(/\/$/, '') + '/listen/2026-12-25_W1/index.html';
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const i of (process.env.BOT ? [] : process.env.VP === undefined ? [0, 1, 2, 3] : process.env.VP.split(',').map(Number))) {
    const [w, h] = VPS[i], N = w + '×' + h + ' ', cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await cx.newPage(), er = [];
    p.on('pageerror', e => er.push(e.message)); p.on('response', r => { if (r.status() >= 400) er.push('讀不到 ' + r.url().split('/').slice(-3).join('/')); }); p.on('console', m => { if (m.type() === 'error') er.push(m.text().slice(0, 200)); });
    const cdp = await cx.newCDPSession(p), tch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q, k) => ({ x: q[0], y: q[1], id: k + 1 })) });
    const run = (n, f) => p.evaluate(async ([n, f]) => { const G = window.G; for (let i = 0; i < n; i++) { G.step(1 / 60); if (i % 60 === 0) await new Promise(r => setTimeout(r, 0)); } G.draw(.016); }, [n, f]);
    const st = () => p.evaluate(() => ({ x: G.p.x, y: G.p.y, on: G.p.on, st: G.p.st, gl: G.p.gl, cur: G.cur && !G.cur.done && G.cur.q ? { i: G.cur.i, n: G.cur.q.t.length, miss: G.cur.miss, t: G.cur.q.t.map(x => x[0]) } : null, zone: G.zone, ok: G.stat.ok }));
    await p.goto(base + '?man=1&dpr=.5&q=1&g=' + GR(i)); await p.waitForFunction('window.ready', null, { timeout: 120000 }); await p.waitForTimeout(800);
    T(await p.evaluate(() => String(G.o.g)) === String(GR(i)), N + '年級不對：' + await p.evaluate(() => String(G.o.g))); T(!(await p.evaluate(() => (E3.fail || []).length)), N + '有模型或圖沒讀到：' + JSON.stringify(await p.evaluate(() => E3.fail || [])));
    /* 封面 */
    const btn = await p.evaluate(() => [].map.call(document.querySelectorAll('.w1m button'), x => { const r = x.getBoundingClientRect(); return [x.textContent, r.left, r.top, r.right, r.bottom]; }));
    const nh = await p.evaluate(() => W1.HEROES.length); T(btn.length === 3 + (nh > 1 ? nh : 0), N + '封面按鈕（2 個年級、' + (nh > 1 ? nh + ' 位主角、' : '') + '開始）＝ ' + btn.length); btn.forEach(r => T(r[1] >= 0 && r[2] >= 0 && r[3] <= w + 1 && r[4] <= h + 1 && r[3] - r[1] >= 56 && r[4] - r[2] >= 56, N + '封面按鈕超出或太小 ' + r)); T(btn.every((a, x) => btn.every((c, y) => x >= y || a[3] <= c[1] + 1 || c[3] <= a[1] + 1 || a[4] <= c[2] + 1 || c[4] <= a[2] + 1)), N + '封面按鈕疊在一起');
    const go = btn[btn.length - 1]; await tch('touchStart', [[(go[1] + go[3]) / 2, (go[2] + go[4]) / 2]]); await tch('touchEnd', []); await p.waitForTimeout(150); await run(240); let s = await st(); T(s.st === 'play', N + '按開始以後可以玩 ' + s.st);
    const kb = await p.evaluate(() => [G.H.l, G.H.r, G.H.j].map(x => { const r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.right, r.bottom, r.left]; })); kb.forEach((r, k) => T(r[2] >= 84 && r[3] <= w && r[4] <= h && r[5] >= 0, N + '控制按鈕 ' + k + ' ' + r)); T(kb[1][3] < kb[2][5], N + '控制按鈕疊在一起');
    /* 暫停 ➜ 繼續玩 */
    const mid = q => p.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; }, q), hit = async q => { const r = await mid(q); if (!r) return T(0, N + '找不到 ' + q); await tch('touchStart', [[r[0], r[1]]]); await tch('touchEnd', []); await p.waitForTimeout(120); };
    await hit('.pz'); T(await p.evaluate(() => G.hold === 1 && !!document.querySelector('.w1p')), N + '按暫停會停住'); const pk = await p.evaluate(() => [].map.call(document.querySelectorAll('.w1p button'), x => { const r = x.getBoundingClientRect(); return [r.width, r.height, r.left, r.right, r.top, r.bottom]; })); T(pk.length === 2 && pk.every(r => r[0] >= 56 && r[1] >= 56 && r[2] >= 0 && r[3] <= w && r[4] >= 0 && r[5] <= h), N + '暫停的按鈕 ' + JSON.stringify(pk)); await hit('.w1p .go'); T(await p.evaluate(() => !G.hold && !document.querySelector('.w1p')), N + '按繼續玩會回來'); s = await st();
    /* 往前跑、放開會停 */
    await tch('touchStart', [kb[1]]); await run(60); let s2 = await st(); T(s2.x > s.x + 4, N + '按住 ▶ 會往前跑 ' + s.x + '➜' + s2.x); await tch('touchEnd', []); await run(40); s = await st(); await run(30); s2 = await st(); T(Math.abs(s2.x - s.x) < .1, N + '放開會停');
    /* 兩根手指：邊跑邊跳、按住滑翔 */
    await tch('touchStart', [kb[1]]); await run(10); await tch('touchStart', [kb[1], kb[2]]); await run(12); s = await st(); T(!s.on, N + '邊跑邊跳'); await run(24); s = await st(); T(s.gl === 1 || s.on, N + '按住會滑翔'); await tch('touchEnd', []); await run(70); s = await st(); T(s.on === 1 || s.on === true, N + '會落地');
    /* 掉下去會被接回來 */
    await p.evaluate(() => { G.p.x = 39; G.p.y = -3; G.p.on = 0; }); await run(150); s = await st(); T(s.st === 'play' && s.y > -1, N + '掉下去會回來 ' + JSON.stringify(s));
    /* 到站：字 */
    await p.evaluate(() => { const q = G.st[0]; G.p.x = q.x - 1; G.p.y = G.O.top(q.x - 1); G.p.on = 1; G.cam.x = G.p.x; }); await run(110); s = await st(); T(s.cur && s.cur.n >= 3, N + '到站會出現字');
    const wd = () => p.evaluate(() => { G.labels(); return G.words.map(q => { const r = q.el.getBoundingClientRect(); return { w: q.w, good: !!G.good(q), r: [r.left, r.top, r.right, r.bottom], fs: parseFloat(getComputedStyle(q.el).fontSize) }; }); });
    let W = await wd(); const sq = await p.evaluate(() => { const r = G.H.sq.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, parseFloat(getComputedStyle(G.H.sq.querySelector('.z')).fontSize)]; }); T(sq[0] >= 0 && sq[2] <= w && sq[4] >= 21, N + '句子格子超出或中文太小 ' + sq);
    W.forEach(q => { T(q.r[0] >= 0 && q.r[2] <= w && q.r[1] >= sq[3] - 2 && q.r[3] <= h, N + '字超出畫面或蓋到句子：' + q.w + q.r.map(Math.round)); T(q.fs >= 36 && q.r[3] - q.r[1] >= 56, N + '字太小 ' + q.w); }); const ov = W.filter((a, x) => W.some((c, y) => x < y && a.r[0] < c.r[2] - 6 && c.r[0] < a.r[2] - 6 && a.r[1] < c.r[3] - 6 && c.r[1] < a.r[3] - 6)); T(!ov.length, N + '字疊在一起 ' + ov.map(q => q.w));
    /* 先點錯的 ➜ 句子不變；再照順序點 */
    const wr = W.filter(q => !q.good)[0]; if (wr) { await tch('touchStart', [[(wr.r[0] + wr.r[2]) / 2, (wr.r[1] + wr.r[3]) / 2]]); await tch('touchEnd', []); await run(20); s = await st(); T(s.cur && s.cur.i === 0 && s.cur.miss >= 1, N + '點錯不會放進句子'); T(!(await p.evaluate(() => document.querySelectorAll('.sl.ok').length)), N + '點錯，格子裡沒有字'); }
    for (let k = 0; k < 9; k++) { s = await st(); if (!s.cur) break; W = await wd(); const g = W.filter(q => q.good)[0]; if (!g) { await run(20); continue; } await tch('touchStart', [[(g.r[0] + g.r[2]) / 2, (g.r[1] + g.r[3]) / 2]]); await tch('touchEnd', []); await run(48); await p.waitForTimeout(420); }
    s = await st(); T(s.ok === 1, N + '照順序點完 ➜ 句子完成 ' + JSON.stringify(s)); T(await p.evaluate(() => G.plates.filter(q => q.on).length === G.plates.length && G.plates.length > 2), N + '橋全部長出來');
    const tx = await p.evaluate(() => G.H.sq ? [].map.call(G.H.sq.querySelectorAll('.sl .e'), x => x.textContent).join(' ') : ''); if (tx) T(tx === (await p.evaluate(() => G.stat.sen[0].t.map(x => x[0]).join(' '))), N + '格子裡的句子 ' + tx);
    T(!er.length, N + '網頁有錯：' + er.slice(0, 3).join('｜')); await cx.close();
  }
  /* 自動玩到通關（每個年級一次）*/
  if (!process.env.NOBOT) for (const g of (process.env.BOT ? process.env.BOT.split(',').map(Number) : [3, 4])) { const p = await b.newPage({ viewport: { width: 1024, height: 768 } }), er = []; p.on('pageerror', e => er.push(e.message)); p.on('response', r => { if (r.status() >= 400) er.push('讀不到 ' + r.url().split('/').slice(-3).join('/')); }); await p.goto(base + '?man=1&dpr=.3&q=1&auto=1&bot=1&g=' + g + (process.env.Z ? '&z=' + process.env.Z : '')); await p.waitForFunction('window.ready', null, { timeout: 120000 }); const r = await p.evaluate(async () => { const G = window.G; let n = 0; while (n < 60 * 700 && !document.querySelector('.w1c')) { G.step(1 / 60); n++; if (n % 120 === 0) { G.draw(.016); await new Promise(r => setTimeout(r, 0)); } } return { g: String(G.o.g), t: G.stat.sen.map(q => q.t.map(x => x[0]).join(' ')).join('｜'), sec: Math.round(n / 60), zone: G.zone, x: G.p.x, ok: G.stat.ok, sen: G.stat.sen.length, end: !!document.querySelector('.w1c') }; }); console.log('自動玩', g, JSON.stringify(r)); T(r.g === String(g), '自動玩的年級不對 ' + r.g); T(r.end, '自動玩沒有通關 ' + JSON.stringify(r)); T(!er.length, '自動玩有錯 ' + er.slice(0, 2)); await p.close(); }
  await b.close(); sv.close(); console.log((bad.length ? '❌' : '✅') + ' World One：' + (ok + bad.length) + ' 項，' + bad.length + ' 個失敗'); process.exit(bad.length ? 1 : 0);
})();
