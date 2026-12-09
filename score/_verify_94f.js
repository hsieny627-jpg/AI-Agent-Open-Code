/* score/_verify_94f.js — 第九十四次 F：📊 班級 總平均（算法＋老師看板 三種 螢幕；假 伺服器，不 送 真的 成績表）*/
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const SC = require('./_calc.js'), { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-v94f';
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const T = s => Date.parse(s + '+08:00');
/* 算法：小華 例子（正確率 80、300 分鐘、前 10% ＝ 400 分鐘 ➜ 77.5）*/
const mk = (id, t, sec, ok1) => ({ id, g: 3, cls: id.slice(0, 3), seat: +id.slice(3), set: 'g3u1_1-1b', m: 'g', t, n: 5, ok: ok1, acc: ok1 * 20, s: ok1 * 20, fast: 0, fix: 5 - ok1, sec,
  qs: Array.from({ length: 5 }, (_, i) => [i < ok1 ? 1 : 0, i < ok1 ? 0 : 1, sec / 5, 0, .5, i]) });
{ const ids = Array.from({ length: 10 }, (_, i) => '3040' + i).map(x => x.slice(0, 3) + x.slice(3).padStart(2, '0'));
  const rs = [];
  ids.forEach((id, i) => { const min = i === 0 ? 400 : i === 1 ? 300 : 100; rs.push(mk(id, T('2026-12-07T19:00'), min * 60, i === 1 ? 4 : 5)); });
  rs.push(mk(ids[1], T('2026-12-07T10:00'), 9999, 4));   /* 上課 時間（一 10:00）不算 時間 */
  const R = SC.favg(rs, ids), x = R.L[1];
  ok(R.top === 400 * 60, '前 10% 不是 400 分鐘 ' + R.top);
  ok(x.acc === 80 && x.ts === 75 && x.tot === 77.5, '小華 不是 80／75／77.5：' + JSON.stringify(x));
  const rs2 = rs.concat([Object.assign(mk(ids[2], T('2026-12-12T10:00'), 600, 0), { fast: 5 })]);   /* 太快 亂按 ➜ A 不到 90 */
  const y = SC.favg(rs2, ids).L[2]; ok(!y.ok && y.ts === 0, '亂按 的 人 時間 還是 算 了 ' + JSON.stringify(y)); }
(async () => {
  const G = make({ TEACHER_PW: PW }); let u = 0, now = Date.now();
  for (let s = 1; s <= 6; s++) { const id = '311' + String(s).padStart(2, '0'); G.books['名單'].d.push(['311', s, '測試' + s]);
    if (s < 6) G.post({ a: 'rec', r: { id, set: 'g3u1_1-1b', name: 'x', m: 'q', raw: 0, src: 'home', dev: 'x', u: 'u' + (u++), t: now - 864e5 * s,
      qs: Array.from({ length: 5 }, (_, i) => [i < s ? 1 : 0, i < s ? 0 : 1, 20 * s, 0, .6, i]) } }); }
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
    ok(await p.$('#tabs [data-t="v"]'), W + '：沒有〔📊 班級 總平均〕');
    await p.click('#tabs [data-t="v"]'); await p.waitForTimeout(300); await p.click('[data-vc="311"]'); await p.waitForTimeout(1800);
    const r = await p.evaluate(() => ({ rows: document.querySelectorAll('.vRow').length, cls: document.querySelectorAll('.vCb').length,
      big: document.querySelector('.vNum') && document.querySelector('.vNum').textContent, sw: document.documentElement.scrollWidth, iw: innerWidth,
      fs: Math.min(...[...document.querySelectorAll('.vRow,.vTop small,.vCb')].map(e => parseFloat(getComputedStyle(e).fontSize))),
      bw: Math.min(...[...document.querySelectorAll('.vCb,[data-vso],[data-vhelp]')].map(e => e.getBoundingClientRect().height)),
      grown: [...document.querySelectorAll('.vRow .vA')].some(e => e.getBoundingClientRect().width > 5),
      none: [...document.querySelectorAll('.vRow')].some(e => /還 沒 做/.test(e.textContent)) }));
    ok(r.rows === 6, W + '：311 不是 6 個 人 ' + r.rows);
    ok(r.cls === 3, W + '：三年級 不是 3 班 ' + r.cls);
    ok(r.big && r.big !== '0', W + '：全班 總平均 大 數字 沒有 數 上去 ' + r.big);
    ok(r.sw <= r.iw + 1, W + '：超出 畫面 ' + r.sw);
    ok(r.fs >= 17, W + '：字 太 小 ' + r.fs);
    ok(r.bw >= 48, W + '：按鈕 太 小 ' + r.bw);
    ok(r.grown, W + '：長條 沒有 長 出來');
    ok(r.none, W + '：6 號 沒 做 沒有 寫「還 沒 做」');
    await p.click('[data-vhelp]'); await p.waitForTimeout(200);
    ok(/16:00/.test(await p.textContent('.vHlp')) && /77\.5/.test(await p.textContent('.vHlp')), W + '：〔❓ 怎麼 算〕沒有 時間 規則 或 例子');
    await p.click('[data-vso="tot"]'); await p.waitForTimeout(300);
    const tots = await p.$$eval('.vRow .vTot', a => a.map(e => parseFloat(e.textContent) || -1));
    ok(tots.every((v, i) => !i || tots[i - 1] >= v), W + '：照 總平均 排 不對 ' + tots);
    ok(!errs.length, W + '：網頁 錯誤 ' + errs.join(' | '));
    await ctx.close();
  }
  await br.close(); srv.close();
  console.log(bad.length ? bad.join('\n') + '\n❌ 失敗 ' + bad.length + '／' + n : '✅ 📊 班級 總平均 ' + n + ' 項 0 失敗');
})();
