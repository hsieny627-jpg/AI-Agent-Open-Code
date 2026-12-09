/* review2/_verify_88.js — 第八十八次 量測（老師：每 一班 重新 前後測 甲、410 上過 課 才 前測、前後測 錄音 也 80／20）
 *   node review2/_verify_88.js（只 印 失敗＋一行 總結）*/
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'); const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const U = 'http://localhost:8768/review2/';
(async () => {
  /* 靜態：新的 一輪 用 r2t2／r2q2／r2p2，前後測 80／20，舊 的 鑰匙 不 再 用 */
  const T = fs.readFileSync(path.join(__dirname, 'test.html'), 'utf8'), S = fs.readFileSync(path.join(__dirname, 'story.html'), 'utf8'), I = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  ok(/0\.8 \* s\.pron \+ 0\.2 \* s\.inton/.test(T) && !/0\.7 \* s\.pron/.test(T), '前後測 錄音 不是 80／20');
  ok(/v: 20, w: 80/.test(T), '前後測 紀錄 沒有 標 第 2 輪（v:20）');
  [['test', T], ['story', S], ['index', I]].forEach(([k, h]) => { ok(!/'r2t:|\/r2t\/|'r2q:|\/r2q\/|'r2p:|\/r2p\//.test(h), k + '.html 還 在 用 舊版 的 鑰匙（不會 重新 做）'); });
  ok(/'r2t2:pre:'/.test(I), '大廳 沒有 看 新 一輪 的 前測');
  await new Promise(r => srv.listen(8768, r));
  const b = await chromium.launch();
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) { const tag = W + 'x' + H;
    const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.route('**/*', r => /firebase|googleapis|script\.google|score\/url\.js/.test(r.request().url()) ? r.abort() : r.continue());
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(U + 'result.html'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => document.querySelectorAll('#ver button').length === 3 && /重新 一輪/.test(document.querySelector('#ver button.on').textContent)), tag + ' 預設 不是「重新 一輪」或 按鈕 不對');
    ok(await p.evaluate(() => [...document.querySelectorAll('#ver button')].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.height >= 50; })), tag + ' 切換 按鈕 超出 畫面 或 太小');
    ok(await p.evaluate(() => /發音 80%＋語調 20%/.test(document.getElementById('qa').textContent)), tag + ' 題目 說明 不是 80／20');
    const R = await p.evaluate(() => { DT = {}; DQ = {}; const mk = v => ({ v: 20, ans: TD.pre.items.map(() => v) });
      ['40201', '40202', '40203', '40204', '40205'].forEach((i, k) => { DT[i] = { pre: mk(0.4 + k * 0.02), post: mk(0.7 + k * 0.03) }; });
      ['41001', '41002', '41003'].forEach(i => { DT[i] = { pre: mk(0.9), post: mk(0.9) }; });
      paint(); const a = { n: __R.T.n, aft: document.querySelectorAll('#tb tr.aft').length, warn: /上過 課/.test(document.getElementById('tb').textContent) };
      setInca(); a.n2 = __R.T.n; setInca(); a.n3 = __R.T.n; return a; });
    ok(R.n === 5, tag + ' 410 預設 不該 算進 進步（n=' + R.n + '）'); ok(R.aft === 3 && R.warn, tag + ' 410 沒有 標「⚠ 上過 課」');
    ok(R.n2 === 8 && R.n3 === 5, tag + ' 410 開關 沒有 作用 ' + JSON.stringify(R));
    await p.evaluate(() => setVer('old')); await p.waitForTimeout(200);
    ok(await p.evaluate(() => VER === 'old' && /發音 70%＋語調 30%/.test(document.getElementById('qa').textContent) && document.querySelectorAll('#ver button').length === 2), tag + ' 舊版 切換 不對');
    await p.evaluate(() => setVer('new'));
    ok(!errs.length, tag + ' 錯誤 ' + errs.join()); await ctx.close(); }
  await b.close(); srv.close();
  fails.forEach(f => console.log('✗ ' + f)); console.log('Review 2 第八十八次 量測 ' + n + ' 項，' + fails.length + ' 個 失敗');
  process.exit(fails.length ? 1 : 0);
})();
