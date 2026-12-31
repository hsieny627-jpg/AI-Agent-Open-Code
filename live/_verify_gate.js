/* live/_verify_gate.js — 2026-12-21 第一百四十三次：限時 任務 結束 ➜ ① 班級 平均 ➜ ② 錯題 分析（前 5 題 長條、前 3 題 一題 一頁）➜ ③ 老師 按 才 頒獎。
 *   只 印 失敗＋一行 總結。假 LDB，絕對 不 連 真的。用法：node live/_verify_gate.js */
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || /\/_[^/]*$/.test(p)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let n = 0; const F = []; const ok = (c, m) => { n++; if (!c) F.push(m); };
(async () => {
  await new Promise(r => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/'; const br = await chromium.launch();
  const now = Date.now(), T0 = now - 5 * 60000, rec = (k, q, at) => ({ k, q, at });
  const D = { '30401': { a: rec('g3gm_vs-l3m', [[49, 1, 0], [2, 3, 0], [7, 1, 0], [9, 2, 0], [11, 1, 0]], now - 60000) },
    '30402': { a: rec('g3gm_vs-l3m', [[49, 1, 0], [2, 0, 1], [7, 2, 0], [9, 1, 0]], now - 60000) }, '30403': { a: rec('g3gm_vs-l3m', [[49, 3, 0], [2, 3, 0], [7, 0, 1]], now - 60000) } };
  const CA = { '0307': { a: 71.5, n: 22, t: now - 864e5 }, '0304': { a: 60, n: 20, t: now - 864e5 * 2 } };
  const VPX = [[1920, 1080], [1080, 466], [1024, 768], [820, 1180]].filter(v => !process.env.VP || process.env.VP.split(',').includes(v.join('x')));   /* 1080×466 ＝ 老師的電腦 */
  /* 三種 螢幕 同時 量（各 開 自己 的 分頁，互相 不 影響）*/
  await Promise.all(VPX.map(async vp => { for (const skip of [0, 1]) { if (skip && vp[0] !== 1920) continue; const T = vp.join('x') + (skip ? '（跳過）' : '') + '：';
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/script\.google\.com|firebase|gstatic|fake/, r => r.abort());
    await ctx.addInitScript(s => { window.__SAY = []; window.__AWDFAST = 1; window.__WAGFAST = 1; if (s) localStorage.setItem('cr_skipwa', '1'); }, skip);
    const pg = await ctx.newPage(), er = []; pg.on('pageerror', e => er.push(e.message));
    await pg.goto(B + 'live/host.html'); await pg.waitForTimeout(600);
    await pg.evaluate(([D, CA, T0]) => { window.LDB = { on: () => true, get: p => { const m = /rooms\/(\d+)\/ca\//.exec(p); return Promise.resolve(/crw$/.test(p) ? D : m ? (CA[m[1]] || null) : null); }, set: () => Promise.resolve(), del: () => Promise.resolve(), poll: () => () => {}, must: () => Promise.resolve(true) };
      H.code = '0304'; H.cls = '304'; LV.say = (a, b, k, d) => { __SAY.push([a, b]); if (d) setTimeout(d, 100); }; LV.stopSay = () => {};
      CRS.crp = { '30401': { t: T0, n: 6, ok: 4, s: 80 }, '30402': { t: T0, n: 6, ok: 5, s: 90 }, '30403': { t: T0, n: 5, ok: 4, s: 70 } };
      CRS.cfg = { on: 1, t: T0, set: 'x25', d: 600000, left: 0, m: 'self', deck: [] }; scr('hcrr'); crUp(); }, [D, CA, T0]);
    await pg.waitForTimeout(6900);
    if (skip) { ok(await pg.evaluate(() => !document.getElementById('wa98') && document.getElementById('crgl') && document.getElementById('crgl').classList.contains('on')), T + '跳過 模式 沒有 直接 頒獎'); await ctx.close(); continue; }
    const a = await pg.evaluate(() => { const o = document.getElementById('wa98'); return o ? { tx: o.innerText, g: !!document.querySelector('.wagring'), bars: document.querySelectorAll('.wagr').length, me: (document.querySelector('.wagr.me') || {}).textContent, awd: !!(document.getElementById('crgl') && document.getElementById('crgl').classList.contains('on')) } : null; });
    if (!a) { F.push(T + '結束 以後 沒有 ① 班級 平均'); await ctx.close(); continue; }
    ok(a.g && a.bars >= 3 && /304 班/.test(a.me) && /80 分/.test(a.me), T + '① 圓環／長條 不對 ' + JSON.stringify(a).slice(0, 200));
    ok(/307 班/.test(a.tx) && /71\.5/.test(a.tx) && /還沒 做/.test(a.tx), T + '① 別班 平均 不對 ' + a.tx.slice(0, 200));
    ok(/進步 20 分/.test(a.tx) && !/第 \d 名|輸/.test(a.tx), T + '① 一句話 不對（要 正向、不 寫 名次）' + a.tx.slice(0, 160));
    ok(!a.awd, T + '還 沒 看 錯題 就 開始 頒獎'); if (process.env.SHOT) await pg.screenshot({ path: process.env.SHOT + '/g1_' + vp.join('x') + '.png' });
    await pg.evaluate(() => document.getElementById('wagnx').click()); await pg.waitForTimeout(1500);
    const b = await pg.evaluate(() => ({ rows: document.querySelectorAll('.wago').length, must: document.querySelectorAll('.wago.must').length, aw: (document.getElementById('wagaw') || {}).disabled, tx: (document.getElementById('wa98') || {}).innerText || '' }));
    if (process.env.SHOT) await pg.screenshot({ path: process.env.SHOT + '/g2_' + vp.join('x') + '.png' }); ok(b.rows === 5 && b.must === 3, T + '② 前 5 題 長條 不對 ' + JSON.stringify(b).slice(0, 160));
    ok(b.aw === true && /先 看完 3 題/.test(b.tx), T + '〔🏆〕還 沒 看 就 按得下去');
    ok(/人 錯 ／ \d+ 人 答/.test(b.tx), T + '長條 沒 寫 幾 人 錯／幾 人 答');
    const fit = await pg.evaluate(() => { const o = document.getElementById('wa98'), bt = [...o.querySelectorAll('button')].map(x => x.getBoundingClientRect()).filter(x => x.width);
      return { sw: document.documentElement.scrollWidth <= innerWidth + 1, out: bt.filter(x => x.right > innerWidth + 1 || x.bottom > innerHeight + 1).length, min: Math.min(...bt.map(x => x.height)), fs: Math.min(...[...o.querySelectorAll('.wago,.wagst')].map(e => parseFloat(getComputedStyle(e).fontSize))) }; });
    ok(fit.sw && fit.out === 0 && fit.min >= (vp[1] < 560 ? 38 : 44) && fit.fs >= 18, T + '② 放不下／字 太 小 ' + JSON.stringify(fit));
    for (let i = 0; i < 3; i++) { await pg.evaluate(i => { const e = document.querySelector('#wagq') || document.querySelector('[data-wagi="' + i + '"]'); e.click(); }, i); await pg.waitForTimeout(900);
      const s = await pg.evaluate(() => ({ i: WA98.i, card: !!document.querySelector('.wa98card'), aw: document.getElementById('wagaw').disabled, tx: document.getElementById('wa98').innerText }));
      ok(s.i === i && s.card && !/undefined|NaN/.test(s.tx), T + '第 ' + (i + 1) + ' 題 畫面 不對');
      ok(i < 2 ? s.aw : !s.aw, T + '看 第 ' + (i + 1) + ' 題 以後〔🏆〕' + (i < 2 ? '不 該 亮' : '該 亮')); }
    ok(await pg.evaluate(() => __SAY.length >= 3), T + '錯題 沒有 唸 正確 答案');
    /* 第一百四十五次：📌 今天 全班 要 記住 的 3 件 事 */
    ok(await pg.evaluate(() => !!document.getElementById('wr3o')), T + '沒有〔📌 3 件 事〕按鈕'); await pg.evaluate(() => document.getElementById('wr3o').click()); await pg.waitForTimeout(3200); if (process.env.SHOT) await pg.screenshot({ path: process.env.SHOT + '/g3_' + vp.join('x') + '.png' });
    const c3 = await pg.evaluate(() => { const o = document.getElementById('wa98c').getBoundingClientRect(), C = [...document.querySelectorAll('.wr3c')]; return { n: C.length, in: C.every(c => c.classList.contains('in')), tx: C.map(c => c.innerText.replace(/\s+/g, ' ')), g: C.map(c => (c.querySelector('.wr3g b') || {}).textContent), b: C.map(c => (c.querySelector('.wr3x b') || {}).textContent), out: C.filter(c => { const r = c.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length, ov: C.filter(c => c.scrollWidth > c.clientWidth + 2 || c.scrollHeight > c.clientHeight + 2).length, fs: Math.min(...[...document.querySelectorAll('.wr3c b,.wr3c em,.wr3q,.wr3s')].filter(e => e.offsetWidth).map(e => parseFloat(getComputedStyle(e).fontSize))), aw: !!document.getElementById('wagaw'), sv: JSON.parse(localStorage.getItem('cr_rm3_304') || 'null') }; });
    ok(c3.n >= 1 && c3.n <= 3 && c3.in && !/undefined|NaN|null/.test(c3.tx.join()), T + '3 件 事 內容 不對 ' + JSON.stringify(c3.tx)); ok(c3.g.every((x, i) => x && x !== c3.b[i]), T + '3 件 事 對／錯 一樣 ' + JSON.stringify([c3.g, c3.b])); ok(!c3.out && !c3.ov && c3.fs >= (vp[1] < 560 ? 20 : 22), T + '3 件 事 超出／字 太 小 ' + JSON.stringify({ o: c3.out, v: c3.ov, f: c3.fs })); ok(c3.aw && c3.sv && c3.sv.L.length === c3.n && !/\d{5}/.test(JSON.stringify(c3.sv.L)), T + '3 件 事 沒有 存／沒有 頒獎 按鈕');
    await pg.evaluate(() => document.getElementById('wagaw').click()); await pg.waitForTimeout(800);
    ok(await pg.evaluate(() => !document.getElementById('wa98') && document.getElementById('crgl').classList.contains('on')), T + '按〔🏆〕沒有 開始 頒獎');
    /* 結束 ➜ 📋 全班 成績表（預設 收 起來）＋排序 */
    await pg.evaluate(() => { const g = document.getElementById('crgl'); if (g) g.classList.remove('on'); crEnd(); }); await pg.waitForTimeout(200);
    const seats = () => pg.evaluate(() => [...document.querySelectorAll('.crtt td:first-child')].map(x => +x.textContent)); ok(await pg.evaluate(() => { const t = document.getElementById('crtt'); return !!t && t.hidden; }), T + '全班 成績表 沒有／沒有 收起來'); await pg.evaluate(() => document.getElementById('crtb').click()); await pg.waitForTimeout(150);
    const s0 = await seats(); await pg.click('[data-sbm="hi"]'); await pg.waitForTimeout(600); const s1 = await seats(); if (process.env.SHOT) await pg.screenshot({ path: process.env.SHOT + '/g4_' + vp.join('x') + '.png' }); await pg.click('[data-sbm="lo"]'); await pg.waitForTimeout(600); const s2 = await seats(); ok(s0.join() === '1,2,3' && s1.join() === '2,1,3' && s2.join() === '3,1,2', T + '成績表 排序 不對 ' + [s0, s1, s2].join('｜'));
    /* 下一節課：選 這 一班 ➜〔📌 上課 先 複習 1 分鐘〕：先 想、點 了 才 公布 */
    await pg.evaluate(() => { window.__WR3NOW = 1; H.cls = '304'; setDraw(); scr('hset'); }); await pg.waitForTimeout(200); ok(await pg.evaluate(() => !!document.querySelector('.wr3go')), T + '設定 頁 沒有〔📌 上課 先 複習〕'); await pg.click('.wr3go'); await pg.waitForTimeout(200); if (process.env.SHOT) await pg.screenshot({ path: process.env.SHOT + '/g5_' + vp.join('x') + '.png' });
    { const Lq = await pg.evaluate(() => [...document.querySelectorAll('.wr3c')].map(c => [c.querySelector('.wr3q').textContent, (c.querySelector('.wr3g b') || {}).textContent])); ok(Lq.every(x => !/先 想 一想：是 ＝/.test(x[0]) && x[0].indexOf(' ' + x[1] + ' ') < 0), T + '複習 的 問題 看 不懂／洩 答案 ' + JSON.stringify(Lq)); if (vp[0] === 1920) console.log('  3 件 事：' + JSON.stringify(Lq)); }
    ok(await pg.evaluate(() => [...document.querySelectorAll('.wr3c')].every(c => c.classList.contains('hid') && !c.querySelector('.wr3r').offsetWidth)), T + '複習：還 沒 點 就 看到 答案'); await pg.click('.wr3c'); ok(await pg.evaluate(() => !!document.querySelector('.wr3c .wr3r').offsetWidth), T + '複習：點 了 沒有 公布'); await pg.click('#wr3cl'); ok(await pg.evaluate(() => !document.getElementById('wa98')), T + '複習：關 不掉');
    ok(!er.length, T + 'JS 錯誤 ' + (er[0] || '')); await ctx.close(); } }));
  /* 設定 頁 的 開關 */
  { const ctx = await br.newContext({ viewport: { width: 1920, height: 1080 } }); const pg = await ctx.newPage(); await pg.goto(B + 'live/host.html'); await pg.waitForTimeout(500);
    const r = await pg.evaluate(() => { document.body.insertAdjacentHTML('beforeend', '<button class="ghost hskw">' + waSkipTx() + '</button>'); const b = document.querySelector('.hskw'); const t0 = b.textContent; b.click(); const t1 = b.textContent; b.click(); return [t0, t1, localStorage.getItem('cr_skipwa')]; });
    ok(/先 看 錯題/.test(r[0]) && /跳過/.test(r[1]) && r[2] === '0', '設定 頁 開關 不對 ' + r); await ctx.close(); }
  await br.close(); srv.close(); F.slice(0, 40).forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 結束 ➜ 平均 ➜ 錯題 ➜ 頒獎：' + n + ' 項，' + F.length + ' 個 失敗');
})();
