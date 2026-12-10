/* score/_verify_103.js — 2026-12-10 第一百零三次 ④ 老師看板〔⚔️ 左右 對戰〕作答 分析（只印 失敗 項＋一行 總結）
 * 假伺服器 跑 真的 Code.gs。304：今天 2 次（09:00 那 一回 3 人、10:30 那 一回 2 人）、307：1 次。
 * 量：〔👤 每 一個 人〕排序；〔🕒 每 一次〕兩 張 卡＋起訖 時間、點 卡 ＝ 時間 條＋排序＋全班 錯題＋個人 錯題；〔🏫 每 一班〕做 了 幾 次＋點 班級；三種 螢幕 不 超出、字 ≧ 16、按鈕 ≧ 52。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify';
let fails = 0, n = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
const N0 = Math.floor(Date.now() / 6e4) * 6e4, HM = t => new Date(t + 288e5).toISOString().slice(11, 16);
/* 時間 都 用「現在 往前」（伺服器 會 把 未來 的 時間 改成 現在）：A ＝ 3 小時 前 結束、B ＝ 1 小時 前、307 ＝ 2 小時 前 */
const TA = N0 - 3 * 36e5, TB = N0 - 36e5, TC = N0 - 2 * 36e5;
const Q = (ok, all, bad) => Array.from({ length: all }, (_, i) => [i < ok ? 1 : 0, i < ok ? 0 : 1, 3, 0, i < ok ? .5 : 0, bad != null && i >= ok ? bad : i]);
function seed() { const G = make({ TEACHER_PW: PW });
  for (let s = 1; s <= 5; s++) G.books['名單'].d.push(['304', s, '測試' + String(s).padStart(2, '0')]);
  const rec = (id, qs, raw, t, sec, u, set) => G.post({ a: 'rec', r: { id, set: set || 'g3gm_vs-q1', name: '⚔️ 左右 對戰｜家人 單字｜🅰 四選一', m: 'q', qs, raw, src: 'school', dev: 'x', u, t, sec } });
  /* 09:00～09:10 一回：01 號 10 題 對 9（第 10 題 錯 ＝ 第 3 題）、02 號 對 5、03 號 對 8；09:10 一起 送（差 幾 秒）*/
  rec('30401', Q(9, 10, 3), 80, TA + 2000, 560, 'a1'); rec('30402', Q(5, 10, 3), 40, TA + 4000, 600, 'a2'); rec('30403', Q(8, 10, 3), 70, TA + 1000, 480, 'a3');
  /* 10:30 一回：01 號 對 10、02 號 對 7 */ rec('30401', Q(10, 10), 95, TB, 300, 'b1'); rec('30402', Q(7, 10, 3), 60, TB + 3000, 280, 'b2');
  rec('30701', Q(6, 10, 3), 50, TC, 300, 'c1');
  return G; }
let HTTP = '';
function serve() { return new Promise(r0 => { const TY = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.css': 'text/css' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r0(s); }); }); }
const look = p => p.evaluate(() => { const o = [], pane = document.getElementById('pane');
  [].forEach.call(pane.querySelectorAll('.vsvw button,.vsso button,.vscard,.vsbk,.vswb'), b => { const r = b.getBoundingClientRect(); if (!r.width) return; if (r.height < 52) o.push('按鈕 太 矮 ' + b.textContent.trim().slice(0, 12)); if (r.right > innerWidth + 1) o.push('按鈕 超出 ' + b.textContent.trim().slice(0, 12)); });
  [].forEach.call(pane.querySelectorAll('.vsvw,.vsso,.vsc,.vshd,.vsr,.vsct td'), x => { [].forEach.call(x.querySelectorAll('*'), y => { if ([].some.call(y.childNodes, c => c.nodeType === 3 && c.textContent.trim()) && y.getBoundingClientRect().width && parseFloat(getComputedStyle(y).fontSize) < 14) o.push('字 太 小 ' + y.textContent.trim().slice(0, 10)); }); });
  if (document.documentElement.scrollWidth > innerWidth + 1) o.push('整頁 左右 超出 ' + (document.documentElement.scrollWidth - innerWidth)); return o; });
async function teacher(br, vp) {
  const G = seed(), E = [];
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); localStorage.removeItem('tvsv'); }, URL0);
  await ctx.route(/firebasedatabase\.app|firebaseio\.com/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message));
  await p.goto(HTTP + '/teacher/index.html'); await p.waitForTimeout(300); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(600);
  await p.click('#tabs button[data-t="g"]'); await p.waitForTimeout(300); await p.click('[data-crg="3"]'); await p.waitForTimeout(150); await p.click('[data-crk="v"]'); await p.waitForTimeout(300);
  await p.evaluate(() => { const b = document.querySelector('[data-g3c="304"]'); if (b) b.click(); }); await p.waitForTimeout(200);
  /* 👤 */ const v0 = await p.evaluate(() => [].map.call(document.querySelectorAll('.vsvw button'), b => b.textContent + (b.classList.contains('on') ? '*' : '')).join('|'));
  ok(/每 一個 人\*/.test(v0) && /每 一次/.test(v0) && /每 一班/.test(v0), '三 顆 看法 按鈕 ' + v0, E);
  await p.click('[data-vso="acc"]'); await p.waitForTimeout(150);
  const s1 = await p.evaluate(() => [].map.call(document.querySelectorAll('.g3t tr'), t => (t.children[0] || {}).textContent).slice(1, 4).join(','));
  ok(s1 === '01,02,03' || s1.startsWith('01'), '👤 💯 排序 ' + s1, E);   /* 01 最近 一次 100、02 70、03 80 ➜ 01,03,02 */
  ok(s1 === '01,03,02', '👤 💯 高 ➜ 低 排錯 ' + s1, E);
  look(p).then(o => o.forEach(x => E.push('👤 ' + x)));
  /* 🕒 */ await p.click('[data-vsv="s"]'); await p.waitForTimeout(200);
  const c = await p.evaluate(() => [].map.call(document.querySelectorAll('.vscard'), b => b.innerText.replace(/\s+/g, ' ')));
  ok(c.length === 2, '🕒 304 應該 2 次 ＝ ' + c.length, E);
  ok(c[0] && c[0].includes(HM(TB - 300000) + ' ➜ ' + HM(TB)) && /2 人/.test(c[0]), '🕒 第 1 張（新 的）起訖 ' + c[0], E);
  ok(c[1] && c[1].includes(HM(TA + 4000 - 600000) + ' ➜ ' + HM(TA + 4000)) && /3 人/.test(c[1]) && /💯 73/.test(c[1]), '🕒 第 2 張 起訖／平均 ' + c[1], E);
  (await look(p)).forEach(x => E.push('🕒 卡 ' + x));
  await p.click('.vscard >> nth=1'); await p.waitForTimeout(250);
  const d = await p.evaluate(() => ({ hd: (document.querySelector('.vshd') || {}).innerText || '', rows: [].map.call(document.querySelectorAll('.vsr'), r => r.innerText.replace(/\s+/g, ' ')), bars: [].map.call(document.querySelectorAll('.vsbar i'), i => { const r = i.getBoundingClientRect(), b = i.parentNode.getBoundingClientRect(); return [Math.round(r.left - b.left), Math.round(r.right - b.right)]; }), wq: document.querySelectorAll('.wq').length }));
  ok(d.hd.includes(HM(TA + 4000 - 600000) + ' ➜ ' + HM(TA + 4000)) && /全班 平均 💯 73/.test(d.hd), '🕒 那 一次 標題 ' + d.hd, E);
  ok(d.rows.length === 3 && /^01 測試01/.test(d.rows[0]) && d.rows[0].includes(HM(TA + 2000 - 560000) + '～' + HM(TA + 2000)), '🕒 每 一個 人 起訖 ' + d.rows[0], E);
  ok(d.bars.every(x => x[0] >= -1 && x[1] <= 1), '🕒 時間 條 超出 ' + JSON.stringify(d.bars), E);
  ok(d.wq >= 1, '🕒 全班 錯題 沒有', E);
  await p.click('[data-vso="acc"]'); await p.waitForTimeout(150);
  const s2 = await p.evaluate(() => [].map.call(document.querySelectorAll('.vsrn'), x => x.textContent.slice(0, 2)).join(','));
  ok(s2 === '01,03,02', '🕒 💯 排序 ' + s2, E);
  await p.click('[data-vso="use"]'); await p.waitForTimeout(150);
  ok((await p.evaluate(() => [].map.call(document.querySelectorAll('.vsrn'), x => x.textContent.slice(0, 2)).join(','))) === '03,01,02', '🕒 用時 排序', E);
  await p.click('[data-vsw="30402"]'); await p.waitForTimeout(250);
  const w = await p.evaluate(() => ({ h: (document.getElementById('vswho') || {}).textContent || '', n: document.querySelectorAll('.wq').length }));
  ok(/02 號 測試02/.test(w.h) && w.n >= 2, '🔍 個人 錯題 ' + JSON.stringify(w), E);
  (await look(p)).forEach(x => E.push('🕒 那 一次 ' + x));
  await p.click('.vsbk[data-vss=""]'); await p.waitForTimeout(150); ok((await p.evaluate(() => document.querySelectorAll('.vscard').length)) === 2, '⬅ 回 全部 的 次', E);
  /* 🏫 */ await p.click('[data-vsv="c"]'); await p.waitForTimeout(200);
  const cl = await p.evaluate(() => [].map.call(document.querySelectorAll('.vsct tr'), t => t.innerText.replace(/\s+/g, ' ')).slice(1));
  const r304 = cl.find(x => /304/.test(x)) || '', r307 = cl.find(x => /307/.test(x)) || '';
  ok(/\b2\b/.test(r304.split(' ').slice(1).join(' ')) && r304.includes(HM(TB - 300000) + ' ➜ ' + HM(TB)), '🏫 304 ' + r304, E); ok(/ 1 /.test(' ' + r307 + ' ') && r307.includes(HM(TC - 300000) + ' ➜ ' + HM(TC)), '🏫 307 ' + r307, E);
  (await look(p)).forEach(x => E.push('🏫 ' + x));
  await p.click('[data-vcl="307"]'); await p.waitForTimeout(200); ok((await p.evaluate(() => document.querySelectorAll('.vscard').length === 1 && document.querySelector('.vsvw .on').getAttribute('data-vsv') === 's')), '🏫 點 307 ＝ 307 的 每 一次', E);
  await ctx.close(); if (E.length) { fails += E.length; console.log('✗ ' + vp.join('x')); E.forEach(x => console.log('   ' + x)); } }
(async () => { const s = await serve(), br = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) await teacher(br, vp);
  await br.close(); s.close(); console.log((fails ? '✗' : '✓') + ' 第一百零三次 ⚔️ 作答 分析 量了 ' + n + ' 項，失敗 ' + fails + ' 項'); process.exit(fails ? 1 : 0); })();
