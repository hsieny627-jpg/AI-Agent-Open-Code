/* 第一百零四次：和 考卷 幾乎 一樣 的 3 題 只 在 ⚡ 現場任務（?live=）出；在家、審查 頁 不 出；公開 檔案 不 引用 考卷 句子 */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const root = path.join(__dirname, '..'); let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('❌ ' + m); } };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'application/javascript' : /\.mp3$/.test(f) ? 'audio/mpeg' : 'application/octet-stream' }); r.end(d); }); }).listen(0);
(async () => {
  const P = srv.address().port, b = await chromium.launch(), p = await b.newPage();
  for (const [u, want] of [['/g3mid/tfin.html', 0], ['/g3mid/tfin.html?live=0304', 15]]) {
    await p.addInitScript(() => { try { localStorage.setItem('t25ok', String(Date.now() + 864e5)); } catch (e) {} });
    await p.goto('http://localhost:' + P + u); await p.waitForTimeout(800);
    const n = await p.evaluate(() => typeof XBF === 'undefined' ? -1 : Object.keys(XBF).reduce((s, k) => s + XBF[k].filter(q => q.lv).length, 0));
    ok(n === want, u + ' 現場任務 專用 題 ' + n + '（應該 ' + want + '）'); }
  await b.close(); srv.close();
  ok(!/She is sad|How are you, Rosa/.test(fs.readFileSync(path.join(root, 'review/fin.html'), 'utf8')), '審查 頁 還 列 出 現場 專用 題');
  ok(!/🔁 類似/.test(fs.readFileSync(path.join(root, 'review/fin.html'), 'utf8')), '審查 頁 還 有「🔁 類似」');
  for (const f of ['g3mid/CLAUDE.md', 'g3mid/_fin_data.js', 'midterm/_fin_data.js']) ok(!/考卷 唸 vest|vest rabbit zebra|pencil／box|How are you, Cindy|Are you happy, Ken\?|find my dad|Try this, Mike|Christmas tree\.、I’m OK|Where ___ you\? B: I'm in the bedroom/.test(fs.readFileSync(path.join(root, f), 'utf8')), f + ' 還 引用 考卷 句子');
  console.log(fail ? '❌ ' + fail + ' 項 失敗' : '✅ 0 失敗'); process.exit(fail ? 1 : 0);
})();
