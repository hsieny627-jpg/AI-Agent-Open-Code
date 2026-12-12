/* score/_verify_110.js — 2026-12-12 第一百一十次：老師看板〔🏅 比賽 練習〕（只印 失敗 項＋一行 總結）。假伺服器 跑 真的 Code.gs。
 * 304 01 回家 練 2 次（90%、75%）、02 在 學校 1 次（60%）、03 沒 練；另外 一筆 一般 25 題 成績。
 * 量：拼字 成績 不 算進〔👤 個人〕；〔🏅 比賽 練習〕🏠 回家 ✅ 2 次、每 一次 格子、顏色；排行榜 第 1 名 ＝ 01（90%）；〔🎉 頒獎 典禮〕打得開；三種 螢幕 不 超出、沒有 JS 錯誤。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify', TZ = 288e5, now = Date.now();
let n = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
function tw(daysAgo, h) { const d = new Date(now + TZ); d.setUTCHours(h, 0, 0, 0); return d.getTime() - TZ - daysAgo * 864e5; }
function school(t) { const d = new Date(t + TZ), wd = d.getUTCDay(), m = d.getUTCHours() * 60; return wd >= 1 && wd <= 5 && m >= 460 && m < 960; }
const Q = (k, all) => Array.from({ length: all }, (_, i) => [i < k ? 1 : 0, 0, 5, 0, i < k ? .5 : 0, i]);
let SDAY = 0;
function seed() { const G = make({ TEACHER_PW: PW });
  for (let s = 1; s <= 3; s++) G.books['名單'].d.push(['304', s, '測試' + String(s).padStart(2, '0')]);
  const rec = (id, set, qs, t, sec, u, m) => G.post({ a: 'rec', r: { id, set, name: 'x', m: m || 'g', qs, raw: 1, src: 'home', dev: 'x', u, t, sec } });
  for (let d = 1; d < 14 && !SDAY; d++) if (school(tw(d, 10))) SDAY = d;
  rec('30401', 'g3gm_spl-1', Q(18, 20), tw(1, 20), 200, 'a1'); rec('30401', 'g3gm_spl-1', Q(15, 20), tw(2, 20), 250, 'a2');
  rec('30402', 'g3gm_spl-1', Q(12, 20), tw(SDAY, 10), 280, 'b1');
  rec('30403', 'g3gm_l34-x25', Q(5, 10), tw(1, 20), 100, 'c1', 'q');
  return G; }
let HTTP = '';
function serve() { return new Promise(r0 => { const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r0(s); }); }); }
async function run(br, vp) { const G = seed(), E = [];
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__GLFAST = 1; }, URL0);
  await ctx.route(/firebasedatabase\.app|firebaseio\.com/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message));
  await p.goto(HTTP + '/teacher/index.html'); await p.waitForTimeout(300); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(700);
  ok(await p.evaluate(() => ALL.every(r => !/spl-/.test(r.set)) && XS.length === 3), '拼字 成績 要 拿出來（XS 3 筆、ALL 沒有）', E);
  await p.evaluate(() => { document.querySelector('#tabs button[data-t="x"]').click(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { const b = document.querySelector('[data-xg="3"]'); b && b.click(); }); await p.waitForTimeout(200);
  const rows = await p.evaluate(() => [].map.call(document.querySelectorAll('.xt tr'), r => r.innerText.replace(/\s+/g, ' ')));
  ok(rows.some(r => /測試01.*✅ 2 次.*90%/.test(r)), '01 回家 ✅ 2 次、最好 90% ' + rows[1], E);
  ok(rows.some(r => /測試02.*⚪ 沒有.*60%/.test(r)), '02 在 學校 ＝ ⚪ 沒有 ' + rows[2], E);
  ok(rows.some(r => /測試03.*還 沒 練/.test(r)), '03 還 沒 練', E);
  ok(await p.evaluate(() => document.querySelectorAll('.xc').length === 3), '格子 3 個', E);
  ok(await p.evaluate(() => /2/.test(document.querySelector('.xtiles').innerText.split('\n')[0])), '有 練 的 人 2', E);
  await p.click('[data-xaw]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => /第 1 名.*304.*01.*90%/.test(document.querySelector('#xlb').innerText.replace(/\s+/g, ' '))), '排行榜 第 1 名 01', E);
  await p.click('[data-xgo]'); await p.waitForTimeout(800);
  ok(await p.evaluate(() => document.getElementById('honov').classList.contains('on') && document.getElementById('honst').innerHTML.length > 50), '頒獎 典禮 打不開', E);
  await p.evaluate(() => hClose());
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '整頁 左右 超出', E);
  ok(await p.evaluate(() => [].every.call(document.querySelectorAll('#pane .xb'), b => b.getBoundingClientRect().height >= 52)), '按鈕 ≧ 52', E);
  await ctx.close(); return E.map(x => vp.join('x') + ' ' + x); }
(async () => { const s = await serve(), br = await chromium.launch(); let F = [];
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) F = F.concat(await run(br, vp));
  await br.close(); s.close(); if (F.length) console.log(F.join('\n')); console.log('老師看板 比賽 練習 量測 ' + n + ' 項，失敗 ' + F.length); })();
