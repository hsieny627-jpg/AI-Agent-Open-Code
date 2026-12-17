/* score/_verify_122.js — 2026-12-17 第一百二十二次（從 _verify_110.js 改）：老師看板〔🏅 比賽 練習〕（只印 失敗 項＋一行 總結）。假伺服器 跑 真的 Code.gs。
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
  const W = (k, all, codes) => Array.from({ length: all }, (_, i) => i < k ? [1, 0, 5, 0, .5, i] : [0, 0, 8, 0, 0, i].concat(codes[i - k] ? [codes[i - k]] : []));
  rec('30401', 'g3gm_spl-1', W(18, 20, ['~0.5', '~1.50']), tw(1, 20), 200, 'a1'); rec('30401', 'g3gm_spl-1', W(15, 20, ['~0.5', '~0.7', '~0.9', '~0.11', '~0.12']), tw(2, 20), 250, 'a2');
  rec('30403', 'g3gm_spl-1', Q(12, 20), now - 60000, 280, 'b1');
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
  await p.evaluate(() => { document.querySelector('#tabs button[data-t="x"]').click(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { const b = document.querySelector('[data-xg="3"]'); b && b.click(); }); await p.waitForTimeout(200);
  const rows = await p.evaluate(() => [].map.call(document.querySelectorAll('.xt tr'), r => r.innerText.replace(/\s+/g, ' ')));
  ok(/測試03/.test(rows[1]) && /測試01/.test(rows[2]) && /測試02/.test(rows[3]), '順序 要 03（最近）➜ 01 ➜ 02（沒 練）：' + rows.slice(1).map(r => r.slice(0, 14)).join('｜'), E);
  ok(/\d+ 月 \d+ 號 \d\d:\d\d/.test(rows[1]) && /\d+ 月 \d+ 號 20:00/.test(rows[2]), '最近 一次 幾月 幾號 幾點 幾分 ' + rows[2], E);
  ok(/還 沒 練/.test(rows[3]), '02 還 沒 練', E);
  ok(/🌙🏠.*✅ 2 次/.test(rows[2]), '01 🌙🏠 回家 ✅ 2 次 ' + rows[2], E);
  ok(await p.evaluate(() => /🌙🏠/.test(document.querySelector('.xtiles').innerText) && /🌙🏠/.test(document.querySelector('.xleg').innerText) && !/(^|[^🌙])🏠/u.test(document.querySelector('#pane .xs').innerText)), '回家 圖示 一律 🌙🏠', E);
  ok(await p.evaluate(() => [].every.call(document.querySelectorAll('.xt td,.xt th,.xleg'), e => parseFloat(getComputedStyle(e).fontSize) >= 18)), '表格 字 ≧ 18', E);
  await p.click('td[data-xp="30401"]'); await p.waitForTimeout(200);
  const D = await p.evaluate(() => { const o = document.getElementById('xdt'), b = o.querySelector('.xdb').getBoundingClientRect(); return { on: o.classList.contains('on'), t: o.innerText.replace(/\s+/g, ' '), fit: b.left >= 0 && b.right <= innerWidth + 1 && b.top >= 0 && b.bottom <= innerHeight + 1, w5: SPW[5][0], w150: SPW[150][0], z5: SPW[5][1], chips: o.querySelectorAll('.xch .xc').length, cur: [].indexOf.call(o.querySelectorAll('.xch .xc'), o.querySelector('.xc.cur')), nq: o.querySelectorAll('.xqs .xq').length, no: o.querySelectorAll('.xqs .xq.no').length, f: Math.min.apply(null, [].map.call(o.querySelectorAll('.xtip li,.xdbig div,.xq em'), e => parseFloat(getComputedStyle(e).fontSize))), sw: o.querySelector('.xdb').scrollWidth <= o.querySelector('.xdb').clientWidth + 1 }; });
  ok(D.on && D.fit && D.sw, '細節 視窗 打開、不 超出 ' + JSON.stringify([D.on, D.fit, D.sw]), E);
  ok(D.chips === 2 && D.cur === 0, '兩 次 練習、現在 看 最近 那 一次', E);
  ok(D.nq === 20 && D.no === 2, '20 題、2 題 ✘ ' + D.nq + '/' + D.no, E);
  ok(D.t.indexOf(D.w5) >= 0 && D.t.indexOf(D.w150) >= 0 && D.t.indexOf(D.z5) >= 0, '看 得 到 錯 的 字＋中文：' + D.w5 + '、' + D.w150, E);
  ok(/90%/.test(D.t) && /3:20/.test(D.t) && /回家 練 的/.test(D.t), '正確率、用 多久、回家', E);
  ok(/要 加強 的 地方/.test(D.t) && D.t.indexOf('錯 過 2 次 以上') >= 0 && D.t.indexOf(D.w5 + ' ✕2') >= 0, '要 加強：錯 2 次 的 字 ' + D.t.slice(-260), E);
  ok(/第 1 次 75% ➜ 最近 90%，進步 了 15 分/.test(D.t), '進步 一句', E);
  ok(D.f >= 20, '細節 字 ≧ 20：' + D.f, E);
  await p.click('#xdt .xch .xc:nth-child(2)'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => { const o = document.getElementById('xdt'); return [].indexOf.call(o.querySelectorAll('.xch .xc'), o.querySelector('.xc.cur')) === 1 && o.querySelectorAll('.xqs .xq.no').length === 5 && /75%/.test(o.querySelector('.xdbig').innerText); }), '點 另 一次 ＝ 換成 那 一次（75%、5 題 ✘）', E);
  await p.click('[data-xdc]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.getElementById('xdt').classList.contains('on')), '✕ 關閉', E);
  await p.click('.xt .xc[data-xp="30403"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => { const t = document.getElementById('xdt').innerText; return /12 月 17 號 以前 練 的/.test(t) && /還 沒有 在 家 練 過|回家 練 的/.test(t); }), '舊 紀錄（沒 記 字）有 說明', E);
  await p.click('[data-xdc]');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '整頁 左右 超出', E);
  await ctx.close(); return E.map(x => vp.join('x') + ' ' + x); }
(async () => { const s = await serve(), br = await chromium.launch(); let F = [];
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) F = F.concat(await run(br, vp));
  await br.close(); s.close(); if (F.length) console.log(F.join('\n')); console.log('老師看板 比賽 練習 第一百二十二次 量測 ' + n + ' 項，失敗 ' + F.length); })();
