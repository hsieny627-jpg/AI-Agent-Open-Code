/* live/_verify_121.js — 2026-12-16 第一百二十一次：〔🔊 唸 正確 答案：開／關〕（老師 3-1 乙、3-2 甲）
 *  預設 開；設定 最後 一步（經典 搶答 #hlob、限時 任務 #hcr）、作答 中、錯題 分析 上面 都 有；按 一顆 ＝ 全部 一起 變；記 在 lv_say；
 *  關 ＝ 錯題 分析 不 自動 唸（〔🔊 唸 正確 答案〕手動 還是 可以 按）。只 印 失敗＋一行 總結。 用法：node live/_verify_121.js */
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let n = 0; const F = []; const ok = (c, m) => { n++; if (!c) F.push(m); };
(async () => {
  await new Promise(r => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/'; const br = await chromium.launch();
  const now = Date.now(), T0 = now - 5 * 60000, rec = (k, q, at) => ({ k, q, at });
  const D = { '30401': { a: rec('g3gm_vs-l3m', [[49, 1, 0]], now - 60000) }, '30402': { a: rec('g3gm_vs-l3m', [[49, 1, 0]], now - 60000) } };
  for (const vp of [[1920, 1080], [1024, 768]]) { const T = vp.join('x') + '：';
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/script\.google\.com|firebase|gstatic/, r => r.abort());
    await ctx.addInitScript('window.__SAY=[];');
    const pg = await ctx.newPage(), er = []; pg.on('pageerror', e => er.push(e.message));
    await pg.goto(B + 'live/host.html'); await pg.waitForTimeout(600);
    const setup = () => pg.evaluate(([D, T0]) => { window.LDB = { on: () => true, get: p => Promise.resolve(/crw$/.test(p) ? D : null), set: () => Promise.resolve(), poll: () => () => {}, must: () => Promise.resolve(true) };
      H.code = '0304'; H.cls = '304'; CRS.lastX = { t: T0, set: 'vs' }; LV.say = (a, b) => __SAY.push([a, b]); LV.stopSay = () => {};
      document.body.insertAdjacentHTML('beforeend', '<div id="cacer" class="on"><div class="cabar"><button id="cax">⏹</button></div></div>'); }, [D, T0]);
    await setup(); await pg.waitForTimeout(1500);
    ok(await pg.evaluate(() => H.say === 1), T + '預設 不是 開');
    ok(await pg.evaluate(() => document.querySelectorAll('.hsay').length >= 2 && [...document.querySelectorAll('.hsay')].every(b => /唸 正確 答案：開/.test(b.textContent))), T + '按鈕 文字 不是「唸 正確 答案：開」');
    /* 開：錯題 分析 自動 唸 */
    await pg.evaluate(() => document.querySelector('#cacer [data-wa98]').click()); await pg.waitForTimeout(1700);
    ok(await pg.evaluate(() => __SAY.length >= 1), T + '開 的 時候 錯題 分析 沒 自動 唸');
    const b = await pg.evaluate(() => { const e = document.querySelector('#wa98 .hsay'); if (!e) return null; const r = e.getBoundingClientRect(); return { h: r.height, f: parseFloat(getComputedStyle(e).fontSize), in: r.right <= innerWidth + 1 && r.left >= 0 }; });
    ok(b && b.h >= 44 && b.f >= 18 && b.in, T + '錯題 分析 上面 的 開關 太 小／超出 ' + JSON.stringify(b));
    /* 關 */
    await pg.evaluate(() => { __SAY.length = 0; document.querySelector('#wa98 .hsay').click(); }); await pg.waitForTimeout(150);
    ok(await pg.evaluate(() => H.say === 0 && localStorage.getItem('lv_say') === '0' && [...document.querySelectorAll('.hsay')].every(b => /：關/.test(b.textContent))), T + '按 了 沒有 全部 變「關」／沒 記住');
    await pg.evaluate(() => { document.querySelector('#wa98x').click(); document.querySelector('#cacer [data-wa98]').click(); }); await pg.waitForTimeout(1700);
    ok(await pg.evaluate(() => __SAY.length === 0), T + '關 了 還是 自動 唸');
    await pg.evaluate(() => { const b = document.querySelector('#wa98 [data-was="a"]'); if (b) b.click(); }); await pg.waitForTimeout(150);
    ok(await pg.evaluate(() => __SAY.length === 1), T + '關 的 時候 手動〔🔊 唸 正確 答案〕不能 按');
    /* 重新 整理 ＝ 還是 關 */
    await pg.reload(); await pg.waitForTimeout(600);
    ok(await pg.evaluate(() => H.say === 0), T + '重新 整理 以後 沒 記住 關');
    await pg.evaluate(() => { scr('hset'); }); await pg.waitForTimeout(100);
    ok(await pg.evaluate(() => [...document.querySelectorAll('.hsay')].every(b => /：關/.test(b.textContent))), T + '重新 整理 以後 按鈕 文字 不是 關');
    /* 限時 任務 設定 最後 一步 也 有 */
    const cr = await pg.evaluate(() => { try { H.cls = '304'; H.g = 3; CRS.set = 'vs'; crDraw(); scr('hcr'); } catch (e) { return 'ERR ' + e.message; } const e = document.querySelector('#hcr .hsay'); if (!e) return null; const r = e.getBoundingClientRect(); return { tx: e.textContent, h: r.height, vis: r.width > 0 }; });
    ok(cr && cr.vis && /：關/.test(cr.tx) && cr.h >= 44, T + '限時 任務 設定 沒有 開關 ' + JSON.stringify(cr));
    await pg.evaluate(() => document.querySelector('#hcr .hsay').click()); await pg.waitForTimeout(100);
    ok(await pg.evaluate(() => H.say === 1 && localStorage.getItem('lv_say') === '1'), T + '設定 頁 按 回 開 沒 成功');
    ok(!er.length, T + 'JS 錯誤 ' + (er[0] || '')); await ctx.close(); }
  await br.close(); srv.close();
  F.forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 唸 正確 答案 開關：' + n + ' 項，' + F.length + ' 個 失敗'); process.exit(F.length ? 1 : 0);
})();
