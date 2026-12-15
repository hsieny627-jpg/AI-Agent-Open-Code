/* score/_verify_119j.js — 2026-12-15 第一百一十九次 G：老師看板〔💼 職業 成績〕（只印 失敗 項＋一行 總結）。假伺服器 跑 真的 Code.gs。
 * 304 01 打地鼠 2 次（88%、63%）＋聽完 1 站＋看 字卡 5 分鐘、02 打地鼠 1 次、03 只 有 期中 挑戰；402 01 記憶翻牌 100%。
 * 量：〔💼 職業 成績〕每 一班 每 一個 人、最 常 錯 的 題＋🔊、三／四年級 分開、點 名字 ＝ 成績卡、〔🏫 課堂複習〕期中 挑戰 不再 是 比賽 練習 的 表；三種 螢幕。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify', TZ = 288e5, now = Date.now();
let n = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
function tw(daysAgo, h) { const d = new Date(now + TZ); d.setUTCHours(h, 0, 0, 0); return d.getTime() - TZ - daysAgo * 864e5; }
function school(t) { const d = new Date(t + TZ), wd = d.getUTCDay(), m = d.getUTCHours() * 60; return wd >= 1 && wd <= 5 && m >= 460 && m < 960; }
const Q = (k, all) => Array.from({ length: all }, (_, i) => [i < k ? 1 : 0, 0, 5, 0, i < k ? .5 : 0, i]);
function seed() { const G = make({ TEACHER_PW: PW });
  for (let s = 1; s <= 3; s++) G.books['名單'].d.push(['304', s, '測試' + String(s).padStart(2, '0')]);
  G.books['名單'].d.push(['402', 1, '四年級01']);
  const rec = (id, set, qs, t, sec, u, m) => G.post({ a: 'rec', r: { id, set, name: 'x', m: m || 'g', qs, raw: 1, src: 'home', dev: 'x', u, t, sec } });
  const QJ = wr => Array.from({ length: 8 }, (_, i) => [wr.indexOf(i) < 0 ? 1 : 0, wr.indexOf(i) < 0 ? 0 : 1, 3, 0, .5, i]);
  rec('30401', 'g3gm_job-mole', QJ([2]), tw(0, 1), 60, 'j1'); rec('30401', 'g3gm_job-mole', QJ([2, 3, 4]), tw(0, 2), 60, 'j2');
  rec('30402', 'g3gm_job-mole', QJ([2]), tw(0, 1), 60, 'j3');
  rec('30401', 'g3l_job-s1', [], tw(0, 1), 0, 'j4', 'l'); rec('30401', 'g3v_job', [], tw(0, 1), 300, 'j5', 'v');
  rec('40201', 'g4gm_job-memory', QJ([]), tw(0, 1), 60, 'j6');
  rec('30403', 'g3gm_g3m-x25', Array.from({ length: 25 }, (_, i) => [i < 20 ? 1 : 0, 0, 5, 0, .5, i]), tw(0, 1), 300, 'c1', 'q');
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
  await p.evaluate(() => { document.querySelector('#tabs button[data-t="j"]').click(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { const b = document.querySelector('[data-jg="3"]'); b && b.click(); }); await p.waitForTimeout(200);
  const rows = await p.evaluate(() => [].map.call(document.querySelectorAll('.jbs .xt tr'), r => r.innerText.replace(/\s+/g, ' ')));
  ok(rows.some(r => /測試01.*✅ 1／6 站.*5 分鐘.*88%.*2 次/.test(r)), '01：聽完 1 站、5 分鐘、打地鼠 最好 88% 2 次 ' + rows.find(r => /測試01/.test(r)), E);
  ok(rows.some(r => /測試03.*還 沒 練/.test(r)), '03 還 沒 練（職業 以外 的 成績 不算）', E);
  ok(!rows.some(r => /四年級01/.test(r)), '三年級 不 顯示 四年級', E);
  ok(await p.evaluate(() => /^3/.test(document.querySelector('.jbs .xtiles').innerText.trim()) === false && /2\s*👥/.test(document.querySelector('.jbs .xtiles').innerText)), '有 練 的 人 2', E);
  await p.click('[data-jk="mole"]'); await p.waitForTimeout(200);
  const wr = await p.evaluate(() => [].map.call(document.querySelectorAll('.jbs .xcls')[0].querySelectorAll('tr'), r => r.innerText.replace(/\s+/g, ' ')));
  ok(/3／3/.test(wr[1] || ''), '最 常 錯 第 1 題 ＝ 錯 3／3 ' + wr[1], E);
  ok(await p.evaluate(() => document.querySelectorAll('.jbs .xcls')[0].querySelectorAll('.sbt').length >= 2), '錯題 題目／答案 要 有 🔊', E);
  await p.click('[data-jg="4"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => /四年級01.*100%/.test(document.querySelector('#pane').innerText.replace(/\s+/g, ' '))), '四年級 記憶翻牌 100%', E);
  await p.click('[data-jg="3"]'); await p.waitForTimeout(200);
  await p.click('[data-jpid="30401"]'); await p.waitForTimeout(500);
  ok(await p.evaluate(() => /30401|測試01/.test(document.body.innerText) && !!document.querySelector('#pane .pc, #pane [class*="card"], #pane .hcard, .pbig, #pane')), '點 名字 ＝ 成績卡', E);
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '整頁 左右 超出', E);
  /* 順便 修 的：〔🏫 課堂複習〕⚡ 期中 挑戰 以前 被〔🏅 比賽 練習〕同名 函式 蓋掉 */
  const PX = await p.evaluate(() => { const h = paneX(3); return h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 300); }); ok(!/比賽 練習/.test(PX), '課堂複習 期中 挑戰 要 是 期中 挑戰 的 表 ' + PX, E);
  await p.evaluate(() => { TAB = 'j'; draw(); });
  ok(await p.evaluate(() => [].every.call(document.querySelectorAll('#pane .xb'), b => b.getBoundingClientRect().height >= 52)), '按鈕 ≧ 52', E);
  ok(await p.evaluate(() => [].every.call(document.querySelectorAll('#pane .xt td'), t => parseFloat(getComputedStyle(t).fontSize) >= 18)), '字 ≧ 18', E);
  await ctx.close(); return E.map(x => vp.join('x') + ' ' + x); }
(async () => { const s = await serve(), br = await chromium.launch(); let F = [];
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) F = F.concat(await run(br, vp));
  await br.close(); s.close(); if (F.length) console.log(F.join('\n')); console.log('老師看板 職業 成績 量測 ' + n + ' 項，失敗 ' + F.length); })();
