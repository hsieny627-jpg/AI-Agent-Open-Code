/* score/_verify_104.js — 2026-12-11 第一百零四次 第 6 點 老師看板〔📊 班級 總平均〕〔📈 每個人 歷程〕（只印 失敗 項＋一行 總結）
 * 假伺服器 跑 真的 Code.gs。304 三個 人：01 在家 練 很多 天、02 只 在校、03 只 看 字卡；307 一個 人。
 * 量：〔🏫 在校〕〔🏠 在家〕〔🏫＋🏠〕切換 數字 會 變；各班 總平均 列表；💪 最認真 ＝ 40／20／20／20；〔🏆 頒獎〕兩顆 打得開 GLORY；
 *     歷程 格子 數字＋顏色（⬜ 只 看 字卡）；〔🎯 正確率〕〔💪 最認真〕切換；三種 螢幕 按鈕 ≧ 52、不 超出、沒有 JS 錯誤。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify';
let fails = 0, n = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
/* 台灣 時間 的 某一天 某 時 ➜ 毫秒（往前 找 最近 的 星期 wd）*/
const TZ = 288e5, now = Date.now();
function tw(daysAgo, h) { const d = new Date(now + TZ); d.setUTCHours(h, 0, 0, 0); return d.getTime() - TZ - daysAgo * 864e5; }
function isHome(t) { const d = new Date(t + TZ), wd = d.getUTCDay(), m = d.getUTCHours() * 60; return wd === 0 || wd === 6 || m < 480 || m >= (wd === 3 || wd === 5 ? 760 : 960); }
const Q = (ok, all) => Array.from({ length: all }, (_, i) => [i < ok ? 1 : 0, i < ok ? 0 : 1, 4, 0, i < ok ? .5 : 0, i]);
let HOME = [], SCH = [];
function seed() { const G = make({ TEACHER_PW: PW });
  for (let s = 1; s <= 3; s++) G.books['名單'].d.push(['304', s, '測試' + String(s).padStart(2, '0')]); G.books['名單'].d.push(['307', 1, '測試七']);
  const rec = (id, qs, raw, t, sec, u) => G.post({ a: 'rec', r: { id, set: 'g3gm_l34-x25', name: '三年級 第三、四課｜25 題', m: 'q', qs, raw, src: 'home', dev: 'x', u, t, sec } });
  HOME = [], SCH = []; for (let d = 1; d <= 6; d++) { const h = tw(d, 19), s = tw(d, 10); (isHome(h) ? HOME : SCH).push(h); (isHome(s) ? HOME : SCH).push(s); }
  HOME.slice(0, 4).forEach((t, i) => rec('30401', Q(9, 10), 90, t, 300, 'h' + i));
  SCH.slice(0, 2).forEach((t, i) => rec('30402', Q(6, 10), 60, t, 200, 's' + i));
  rec('30701', Q(5, 10), 50, (HOME[0] || SCH[0]) + 6e4, 100, 'c1');
  G.post({ a: 'rec', r: { id: '30403', set: 'g3gm_l34-cards', name: '字卡', m: 'v', sec: 120, t: HOME[1] || SCH[1], u: 'v1', src: 'home', dev: 'x' } });
  return G; }
let HTTP = '';
function serve() { return new Promise(r0 => { const TY = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.css': 'text/css' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r0(s); }); }); }
const look = p => p.evaluate(() => { const o = [], pane = document.getElementById('pane');
  [].forEach.call(pane.querySelectorAll('.scB,.awB,.hSeat,.vCb'), b => { const r = b.getBoundingClientRect(); if (!r.width) return; if (r.height < 52) o.push('按鈕 太 矮 ' + b.textContent.trim().slice(0, 14) + ' ' + Math.round(r.height)); if (r.right > innerWidth + 1) o.push('超出 ' + b.textContent.trim().slice(0, 14)); });
  if (document.documentElement.scrollWidth > innerWidth + 1) o.push('整頁 左右 超出 ' + (document.documentElement.scrollWidth - innerWidth)); return o; });
async function teacher(br, vp) {
  const G = seed(), E = [];
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__GLFAST = 1; }, URL0);
  await ctx.route(/firebasedatabase\.app|firebaseio\.com/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message));
  await p.goto(HTTP + '/teacher/index.html'); await p.waitForTimeout(300); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(700);
  await p.evaluate(() => { const b = document.querySelector('#tabs button[data-t="v"]'); b && b.click(); }); await p.waitForTimeout(300);
  const st = () => p.evaluate(() => ({ sc: [].map.call(document.querySelectorAll('[data-vsc]'), b => b.textContent + (b.classList.contains('on') ? '*' : '')).join('|'), aw: document.querySelectorAll('[data-vaw]').length,
    cls: [].map.call(document.querySelectorAll('.vCb'), b => b.innerText.replace(/\s+/g, ' ')).join('｜'), big: (document.querySelector('.vNum') || {}).getAttribute ? document.querySelector('.vNum').getAttribute('data-n') : '',
    rows: [].map.call(document.querySelectorAll('.vRow'), r => r.innerText.replace(/\s+/g, ' ')) }));
  let a = await st();
  ok(/🏠 在家\*/.test(a.sc) && a.sc.split('|').length === 3, '預設 在家 ' + a.sc, E); ok(a.aw === 2, '頒獎 按鈕 ' + a.aw, E); ok(/304/.test(a.cls) && /307/.test(a.cls), '各班 總平均 ' + a.cls, E);
  ok(a.rows.some(r => /^1\s*測試01/.test(r) && /💪/.test(r)), '01 號 在家 有 💪 ' + a.rows[0], E); ok(a.rows.some(r => /^2\s*測試02.*還 沒 做/.test(r)), '02 號 在家 ＝ 還 沒 做 ' + a.rows[1], E);
  (await look(p)).forEach(x => E.push('📊 ' + x));
  await p.click('[data-vsc="inn"]'); await p.waitForTimeout(200); a = await st(); ok(a.rows.some(r => /^2\s*測試02/.test(r) && /🎯 60/.test(r)), '02 號 在校 正確率 60 ' + a.rows[1], E); ok(a.rows.some(r => /^1\s*測試01.*🎯 —.*💪 \d/.test(r)), '01 號 在校：🎯 沒有、💪 照 非 上課 時段 ' + a.rows[0], E); ok(a.rows.some(r => /^2\s*測試02.*💪 0/.test(r)), '02 號 只 在校 ➜ 💪 0 ' + a.rows[1], E);
  await p.click('[data-vsc="all"]'); await p.waitForTimeout(200); a = await st(); ok(a.rows.filter(r => /💪/.test(r)).length >= 2, '合計 兩 人 都 有 💪', E);
  /* 01 號：4 天 在家 ✕ 300 秒，👀 100（fast 0）、✏️ 沒 錯 也 0？ 至少 💪 > 0 */
  const r1 = a.rows.find(r => /^1\s*測試01/.test(r)) || ''; ok(/📅 4 天/.test(r1) && /👀 100%/.test(r1), '01 號 細節 ' + r1, E);
  await p.click('[data-vhelp]'); await p.waitForTimeout(150); ok(await p.evaluate(() => /40%/.test(document.querySelector('.vHlp').innerText) && /不 算 分/.test(document.querySelector('.vHlp').innerText)), '❓ 怎麼 算', E);
  for (const k of ['s', 'c']) { await p.click('[data-vaw="' + k + '"]'); await p.waitForTimeout(700); ok(await p.evaluate(() => document.getElementById('honov').classList.contains('on') && document.getElementById('honst').innerHTML.length > 50), '頒獎 ' + k + ' 打不開', E);
    await p.evaluate(() => hClose()); await p.waitForTimeout(100); }
  /* 📈 歷程 */
  await p.evaluate(() => { const b = document.querySelector('#tabs button[data-t="h"]'); b && b.click(); }); await p.waitForTimeout(300);
  const hs = () => p.evaluate(() => [].map.call(document.querySelectorAll('.hSeat'), b => b.className.replace('hSeat', '').trim() + ':' + b.innerText.replace(/\s+/g, ' ')));
  let h = await hs(); ok(h.length >= 3 && /^(hi|mid|lo):1\s*測試01\s*[🟢🟡🔴] \d+ 4 次/u.test(h[0]) && /^(hi|mid|lo):2\s*測試02\s*[🟢🟡🔴] \d+ 2 次/u.test(h[1]) && /^(card|none):3/.test(h[2]), '歷程 正確率 格子 ' + h.join('｜'), E);
  ok(+h[0].match(/[🟢🟡🔴] (\d+)/u)[1] > +h[1].match(/[🟢🟡🔴] (\d+)/u)[1], '01 號 平均 應該 比 02 號 高', E);
  await p.click('[data-hm="eff"]'); await p.waitForTimeout(200); h = await hs(); ok(/💪|🟢|🟡|🔴/.test(h[0]) && /\d/.test(h[0].split('測試01')[1]), '歷程 最認真 ' + h[0], E);
  ok(await p.evaluate(() => !document.querySelector('[data-hsc]')), '💪 模式 不 該 有 在校／在家 按鈕', E);
  await p.click('[data-hm="acc"]'); await p.waitForTimeout(200); await p.click('[data-hsc="inn"]'); await p.waitForTimeout(200); h = await hs(); ok(/^none/.test(h[0]), '歷程 在校 01 號 ＝ 還 沒 做 ' + h[0], E);
  (await look(p)).forEach(x => E.push('📈 ' + x));
  await ctx.close(); if (E.length) { fails += E.length; console.log('✗ ' + vp.join('x')); E.forEach(x => console.log('   ' + x)); } }
(async () => { const s = await serve(), br = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) await teacher(br, vp);
  await br.close(); s.close(); console.log((fails ? '✗' : '✓') + ' 第一百零四次 班級 總平均／歷程 量了 ' + n + ' 項，失敗 ' + fails + ' 項'); process.exit(fails ? 1 : 0); })();
