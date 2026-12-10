/* live/_verify_98.js — 2026-12-10 第九十八次：⚡ 現場任務〔🔍 錯題 分析〕＋平板 送 作答（score/_client.js scCrw）量測。只 印 失敗＋一行 總結。
 *  ① 平板：g4l34/index.html?live=0402 的 scQAdd ➜ 寫 rooms/0402/crw/5碼/編號（假 LDB）；沒有 ?live= ＝ 不 寫
 *  ② 大螢幕：假 Firebase 資料（3 個 題組、4 個 人、舊 場次 1 筆 要 被 篩掉）➜ 頒獎 典禮 三個 地方 出現 按鈕 ➜ 按 ➜ 前 3 名 順序 對、
 *     百分比 對、題目／選項／正確 答案／為什麼 有、沒有 undefined、放得下（1920、1024、820 直）、上一題／下一題、關閉
 *  用法：node live/_verify_98.js */
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let n = 0; const F = []; const ok = (c, m) => { n++; if (!c) F.push(m); };
(async () => {
  await new Promise(r => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/'; const br = await chromium.launch();
  /* ① 平板 */
  { const ctx = await br.newContext({ viewport: { width: 1180, height: 820 } }); await ctx.route(/script\.google\.com|firebase|gstatic/, r => r.abort());
    for (const [u, want] of [['g4l34/index.html?live=0402', 1], ['g4l34/index.html', 0]]) { const pg = await ctx.newPage(), er = []; pg.on('pageerror', e => er.push(e.message));
      await pg.goto(B + u); await pg.waitForTimeout(500);
      const w = await pg.evaluate(() => { const W = []; window.LDB = { on: () => true, set: (p, v) => { W.push([p, v]); return Promise.resolve(); }, get: () => Promise.resolve(null) };
        try { scQAdd({ id: '40203', set: 'g4gm_l34-x25', name: 't', m: 'g', qs: [[1, 0, 2, 0, .5, 3], [0, 2, 3, 0, 0, 7], [0, -1, 9, 0, 0, 8]], u: '40203abc' }); } catch (e) { return 'ERR ' + e.message; } return W; });
      if (want) { ok(Array.isArray(w) && w.length === 1 && w[0][0] === 'rooms/0402/crw/40203/40203abc', '平板 沒有 寫 crw ' + JSON.stringify(w).slice(0, 160));
        ok(Array.isArray(w) && w[0] && JSON.stringify(w[0][1].q) === '[[3,0,1],[7,2,0],[8,-1,0]]' && w[0][1].k === 'g4gm_l34-x25', '平板 寫 的 內容 不對 ' + JSON.stringify(w).slice(0, 200)); }
      else ok(Array.isArray(w) && w.length === 0, '沒有 ?live= 也 寫 了 crw');
      ok(!er.length, '平板 JS 錯誤 ' + (er[0] || '')); await pg.close(); }
    await ctx.close(); }
  /* ② 大螢幕 */
  const now = Date.now(), T0 = now - 5 * 60000;
  /* 題組 A：g3gm_vs-l3m 第 49 題（她 很 強壯）錯 3 人（2 人 選 1、1 人 選 3）、第 2 題 錯 1 人；g4gm_l34-x25 第 0 題 錯 2 人（只 記 對錯）；舊 場次 第 5 題 錯 4 人（要 篩掉）*/
  const rec = (k, q, at) => ({ k, q, at }), D = {
    '30401': { a: rec('g3gm_vs-l3m', [[49, 1, 0], [2, 3, 0]], now - 60000), z: rec('g3gm_vs-l3m', [[5, 1, 0]], T0 - 3600e3), b: rec('g3gm_vs-l3m', [[49, 0, 1]], now - 30000) },
    '30402': { a: rec('g3gm_vs-l3m', [[49, 1, 0], [2, 0, 1]], now - 60000), z: rec('g3gm_vs-l3m', [[5, 1, 0]], T0 - 3600e3) },
    '30403': { a: rec('g3gm_vs-l3m', [[49, 3, 0], [2, 0, 1]], now - 60000), c: rec('g4gm_l34-x25', [[0, 0, 0]], now - 50000), z: rec('g3gm_vs-l3m', [[5, 1, 0]], T0 - 3600e3) },
    '30404': { a: rec('g3gm_vs-l3m', [[49, 0, 1], [2, 0, 1]], now - 60000), c: rec('g4gm_l34-x25', [[0, 0, 0]], now - 50000), z: rec('g3gm_vs-l3m', [[5, 1, 0]], T0 - 3600e3) } };
  for (const vp of [[1920, 1080], [1024, 768], [820, 1180]]) { const T = vp.join('x') + '：';
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/script\.google\.com|firebase|gstatic/, r => r.abort());
    await ctx.addInitScript('window.__SAY=[];');
    const pg = await ctx.newPage(), er = []; pg.on('pageerror', e => er.push(e.message));
    await pg.goto(B + 'live/host.html'); await pg.waitForTimeout(600);
    await pg.evaluate(([D, T0]) => { window.LDB = { on: () => true, get: p => Promise.resolve(/crw$/.test(p) ? D : null), set: () => Promise.resolve(), poll: () => () => {}, must: () => Promise.resolve(true) };
      H.code = '0304'; H.cls = '304'; CRS.lastX = { t: T0, set: 'vs' }; LV.say = (a, b) => __SAY.push([a, b]); LV.stopSay = () => {};
      /* 頒獎 典禮 的 三個 按鈕 列 */
      document.body.insertAdjacentHTML('beforeend', '<div id="crgl" class="on"><div class="crglb"><span id="awb2"></span></div></div><div id="cacer" class="on"><div class="cabar"><button id="cax">⏹ 結束</button></div></div>'); }, [D, T0]);
    await pg.waitForTimeout(1600);
    ok(await pg.evaluate(() => !!document.querySelector('#awb2 [data-wa98]') && !!document.querySelector('#cacer .cabar [data-wa98]')), T + '頒獎 典禮 看完 沒有〔🔍 錯題 分析〕');
    await pg.evaluate(() => document.querySelector('#cacer [data-wa98]').click()); await pg.waitForTimeout(1500);
    const r = await pg.evaluate(() => { const o = document.getElementById('wa98'); if (!o) return null; const c = o.querySelector('.wa98card'), R = o.getBoundingClientRect();
      const btn = [...o.querySelectorAll('button')].map(b => b.getBoundingClientRect()).filter(x => x.width);
      return { L: WA98.L.map(s => [s.k, s.qi, s.w, s.n]), tx: o.innerText, tabs: o.querySelectorAll('.wa98tb').length, pc: [...o.querySelectorAll('.wa98pc')].map(e => e.textContent), q: (o.querySelector('.wa98q') || {}).textContent,
        sw: document.documentElement.scrollWidth <= innerWidth + 1, out: btn.filter(b => b.right > innerWidth + 1 || b.left < -1).length, minBtn: Math.min(...btn.map(b => b.height)),
        fq: parseFloat(getComputedStyle(o.querySelector('.wa98q')).fontSize), fo: parseFloat(getComputedStyle(o.querySelector('.wa98ot')).fontSize) }; });
    if (!r) { F.push(T + '按了 沒有 錯題 分析 畫面'); await ctx.close(); continue; }
    ok(JSON.stringify(r.L) === JSON.stringify([['g3gm_vs-l3m', 49, 3, 4], ['g4gm_l34-x25', 0, 2, 2], ['g3gm_vs-l3m', 2, 1, 4]]), T + '前 3 名 不對 ' + JSON.stringify(r.L));
    ok(r.tabs === 3, T + '分頁 ' + r.tabs);
    ok(/她 很 強壯/.test(r.tx) && /❌ 3 人 答錯/.test(r.tx) && /75%/.test(r.tx), T + '第 1 名 內容 不對 ' + r.tx.slice(0, 200));
    ok(r.pc[0] === '25%（1 人）' && r.pc[1] === '50%（2 人）' && r.pc[3] === '25%（1 人）', T + '百分比 ' + JSON.stringify(r.pc));
    ok(/最 多 人 選 的 錯 答案/.test(r.tx) && /正確 答案/.test(r.tx) && /為什麼/.test(r.tx), T + '缺 解析');
    ok(!/undefined|NaN|null/.test(r.tx), T + '有 undefined');
    ok(r.sw && r.out === 0 && r.minBtn >= 48, T + '超出／按鈕 太 小 ' + JSON.stringify([r.sw, r.out, r.minBtn]));
    ok(r.fq >= 26 && r.fo >= 22, T + '字 太 小 ' + r.fq + '/' + r.fo);
    ok(await pg.evaluate(() => __SAY.some(x => /audio/.test(x[0] || ''))), T + '沒有 自動 唸 正確 答案');
    await pg.evaluate(() => document.querySelector('[data-wan="1"]').click()); await pg.waitForTimeout(400);
    const r2 = await pg.evaluate(() => ({ i: WA98.i, tx: document.getElementById('wa98').innerText, rk: (document.querySelector('.wa98rk') || {}).textContent }));
    ok(r2.i === 1 && /第 2 名/.test(r2.rk) && /只 記 對 錯/.test(r2.tx) && !/undefined/.test(r2.tx), T + '第 2 題 不對 ' + r2.tx.slice(0, 160));
    await pg.evaluate(() => document.querySelector('#wa98x').click()); await pg.waitForTimeout(200);
    ok(await pg.evaluate(() => !document.getElementById('wa98')), T + '關閉 沒 關');
    ok(!er.length, T + 'JS 錯誤 ' + (er[0] || ''));
    if (process.env.SHOT) { await pg.evaluate(() => document.querySelector('#cacer [data-wa98]').click()); await pg.waitForTimeout(1500); await pg.screenshot({ path: path.join(process.env.SHOT, 'wa98_' + vp.join('x') + '.png') }); }
    await ctx.close(); }
  await br.close(); srv.close(); F.slice(0, 40).forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 現場任務 錯題 分析：' + n + ' 項，' + F.length + ' 個 失敗');
})();
