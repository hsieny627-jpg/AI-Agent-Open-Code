/* score/_verify_74b.js — 2026-12-06 第七十四次 老師 2：〔📈 每個人 歷程〕＋ 老師 7-(1)：✍️ 字母 書寫 截圖 分析 字母 紅黃綠 底色
 *   假伺服器＋假資料（名單「測試」），絕對 不 送 真的 成績表、不 連 Firebase。node score/_verify_74b.js  只 印 失敗 */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-v74';
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
(async () => {
  const G = make({ TEACHER_PW: PW }), now = Date.now(); let u = 0;
  const rec = (id, set, name, t, okN, tot, ex) => G.post({ a: 'rec', r: Object.assign({ id, set, name, m: tot > 10 ? 'g' : 'q', raw: 0, src: 'school', dev: 'x', u: 'u' + (u++), t,
    qs: Array.from({ length: tot }, (_, i) => (o => [o, o ? 0 : 1, 4, 0, .6, i].concat(ex ? ex(i) : []))(i < okN ? 1 : 0)) }, {}) });
  for (let s = 1; s <= 5; s++) { const id = '311' + String(s).padStart(2, '0'); G.books['名單'].d.push(['311', s, '測試' + s]); }
  /* 311 01：12 次，從 30 天 前 到 今天，分數 一路 進步 */
  for (let k = 0; k < 12; k++) rec('31101', 'g3gm_g3m-q1', '打地鼠', now - (30 - k * 2.5) * 864e5, 4 + Math.floor(k / 2), 10);
  rec('31102', 'g3gm_g3m-q1', '打地鼠', now - 864e5, 9, 10);
  /* 字母 書寫：一題 90%、一題 70%、一題 40% */
  const sk = '*N:0a1b2c,3d4e/n:5f6g';
  for (let s = 1; s <= 10; s++) { const id = '304' + String(s).padStart(2, '0'); G.books['名單'].d.push(['304', s, '測試三' + s]);
    G.post({ a: 'rec', r: { id, set: 'g3gm_g3m-g25', name: '📝 成長測驗 25 題', m: 'q', raw: 0, src: 'school', dev: 'x', u: 'w' + (u++), t: now - 3600e3 + s,
      qs: [9, 7, 4].map((okc, qi) => { const o = s <= okc ? 1 : 0; return [o, o ? 0 : 1, 4, 0, .6, qi, o ? '' : '~draw', sk]; }) } }); }
  const srv = require('http').createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(o => srv.listen(0, '127.0.0.1', o));
  const br = await chromium.launch();
  for (const vp of [{ width: 1024, height: 768 }, { width: 820, height: 1180 }, { width: 1920, height: 1080 }]) {
    const ctx = await br.newContext({ viewport: vp }), W = vp.width;
    await ctx.route(/firebase|googleapis|gstatic/, r => r.abort());
    await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); }, URL0);
    await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams);
      const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
      await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', x => errs.push(x.message));
    await p.goto('http://127.0.0.1:' + srv.address().port + '/teacher/index.html'); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(1200);
    ok(await p.$('#tabs [data-t="h"]'), W + '：沒有〔📈 每個人 歷程〕分頁');
    await p.click('#tabs [data-t="h"]'); await p.waitForTimeout(400);
    await p.click('[data-hg="3"]'); await p.waitForTimeout(300); await p.click('[data-hc="311"]'); await p.waitForTimeout(300);
    const seats = await p.$$eval('.hSeat', a => a.map(e => [e.className, e.textContent]));
    ok(seats.length === 5, W + '：311 座號 格子 ' + seats.length + ' 個（要 5）');
    ok(seats.some(s => /\b(hi|mid|lo)\b/.test(s[0]) && /12 次/.test(s[1])), W + '：1 號 12 次、燈號 沒 出現 ' + JSON.stringify(seats[0]));
    ok(seats.some(s => /none/.test(s[0]) && /還 沒 做/.test(s[1])), W + '：沒 做 的 人 沒有 灰色');
    await p.click('[data-hid="31101"]'); await p.waitForTimeout(2300);
    const d = await p.textContent('#hDet');
    ok(/一共 做 了\s*12 次/.test(d), W + '：沒寫 一共 12 次');
    ok(/進步 ＋\d+/.test(d), W + '：沒寫 進步 ＋幾分');
    ok(await p.$$eval('.hCh .hDot', a => a.length) === 12, W + '：折線 圖 點 不是 12 個');
    ok(await p.$$eval('.hTb tr[data-hr]', a => a.length) === 12, W + '：每 一次 列表 不是 12 列');
    const ov = await p.evaluate(() => { const e = document.querySelector('.hCh'), b = e.getBoundingClientRect(); return b.right <= innerWidth + 1 && b.width > 300 && document.documentElement.scrollWidth <= innerWidth + 1; });
    ok(ov, W + '：圖 超出 畫面 或 太 小');
    const fs0 = await p.$$eval('.hSeat b, .hNums b, .hTb td', a => Math.min(...a.map(e => parseFloat(getComputedStyle(e).fontSize))));
    ok(fs0 >= 18, W + '：字 太 小 ' + fs0 + 'px');
    await p.click('.hTb tr[data-hr="11"]'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => document.querySelector('#modal').classList.contains('on') && /打地鼠/.test(document.querySelector('#mbox').textContent)), W + '：點 一列 沒有 打開 那 一次 全班 成績');
    await p.evaluate(() => document.querySelector('#modal').classList.remove('on'));
    /* 字母 書寫 截圖 分析：紅黃綠 */
    await p.click('#tabs [data-t="s"]'); await p.waitForTimeout(400);
    await p.fill('#sq', '304'); await p.waitForTimeout(500);
    await p.click('.sCol.L .sT.big', { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(500);
    const hb = await p.$('.hsBtn'); ok(hb, W + '：沒有〔✍️ 字母 書寫 截圖 分析〕');
    if (hb) { await hb.click(); await p.waitForTimeout(500);
      const q = await p.$$eval('.hsQ button', a => a.map(e => [e.className, e.textContent, getComputedStyle(e).backgroundColor]));
      ok(q.length === 3, W + '：字母 題 ' + q.length + ' 個（要 3）');
      const cls = q.map(x => /hc2/.test(x[0]) ? 'g' : /hc1/.test(x[0]) ? 'y' : /hc0/.test(x[0]) ? 'r' : '?').join('');
      ok(cls === 'gyr', W + '：90% 70% 40% 的 顏色 不是 綠 黃 紅（' + cls + '）');
      ok(q[0][2] === 'rgb(67, 209, 138)' && q[2][2] === 'rgb(255, 122, 122)', W + '：底色 沒有 真的 變 色 ' + q.map(x => x[2]).join(' '));
      ok(await p.$('.hsLeg'), W + '：沒有 顏色 說明'); }
    ok(!errs.length, W + '：JS 例外：' + errs.join(' | '));
    await ctx.close(); }
  await br.close(); srv.close();
  bad.forEach(m => console.log('✗ ' + m)); console.log((bad.length ? '❌' : '✅') + ' 第七十四次 每個人 歷程＋字母 紅黃綠：' + n + ' 項，' + bad.length + ' 個 失敗');
})();
