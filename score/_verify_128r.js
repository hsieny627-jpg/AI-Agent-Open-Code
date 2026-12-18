/* score/_verify_128r.js — 2026-12-18 第一百二十八次（老師 Q4）：🎤 朗讀「整篇 分數」甲（沒 錄 的 算 0 分）／乙（只 算 錄 過 的 平均）老師 可 切換（只印 失敗 項＋一行 總結）。
 * 假伺服器 跑 真的 Code.gs。304 01：第 1 句 88、第 8 句 55（甲 6／乙 72）；02：舊 格式 25 句 全 85（甲 85／乙 85）；03：只 錄 第 3 句 95（甲 4／乙 95）。
 * 量：預設 甲；兩個 數字 兩 欄 都 看得到；排行榜 甲 ＝ 02、01、03，乙 ＝ 03、02、01；切換 記 在 這 台（重新 整理 還 在）；細節 視窗 兩個 數字；頒獎 文字 跟著 換；
 *     學生 平板（reading/s.html）📒 我 的 紀錄 兩個 數字 都 有；三種 螢幕 不 超出、字 ≧ 18、按鈕 ≧ 56、沒有 JS 錯誤。node score/_verify_128r.js [截圖 的 路徑 開頭] */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const { make } = require('./_gas_stub.js');
const CARD = require('../reading/_card.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify', TZ = 288e5, now = Date.now(), SHOT = process.argv[2];
let n = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
function tw(daysAgo, h) { const d = new Date(now + TZ); d.setUTCHours(h, 0, 0, 0); return d.getTime() - TZ - daysAgo * 864e5; }
function seed() { const G = make({ TEACHER_PW: PW });
  for (let s = 1; s <= 3; s++) G.books['名單'].d.push(['304', s, '測試' + String(s).padStart(2, '0')]);
  const one = (id, k, tot, t, u) => G.post({ a: 'rec', r: { id, set: 'g3gm_rdc-1', name: '🎤', m: 'g', part: 0, qs: [[tot >= 80 ? 1 : 0, 0, 6, 0, tot / 100, k]], raw: tot, src: 'home', dev: 'x', u, t, sec: 6, lv: 1 } });
  one('30401', 0, 88, tw(1, 20), 'r1'); one('30401', 7, 55, tw(2, 20), 'r3'); one('30403', 2, 95, tw(1, 19), 'r4');
  G.post({ a: 'rec', r: { id: '30402', set: 'g3gm_rdc-1', name: '🎤 朗讀 比賽 練習', m: 'g', part: 0, qs: CARD.SEGS[3].map((_, i) => [1, 0, 0, 0, .85, i]), raw: 85, src: 'home', dev: 'x', u: 'o1', t: tw(3, 20), sec: 0 } });
  return G; }
let HTTP = '';
function serve() { return new Promise(r0 => { const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r0(s); }); }); }
const ROWS = () => [].map.call(document.querySelectorAll('.xt tr'), r => r.innerText.replace(/\s+/g, ' '));
const LB = () => [].map.call(document.querySelectorAll('#xlb li'), r => r.innerText.replace(/\s+/g, ' '));
async function run(br, vp) { const G = seed(), E = [], tag = vp.join('x') + ' ';
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__GLFAST = 1; }, URL0);
  await ctx.route(/firebasedatabase\.app|firebaseio\.com|googleapis|gstatic/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message));
  const open = async () => { await p.goto(HTTP + '/teacher/index.html'); await p.waitForTimeout(300); if (await p.isVisible('#pw')) { await p.fill('#pw', PW); await p.click('#go'); } await p.waitForTimeout(700);
    await p.evaluate(() => { document.querySelector('#tabs button[data-t="x"]').click(); }); await p.waitForTimeout(250);
    await p.evaluate(() => { const b = document.querySelector('[data-xg="3"]'); b && b.click(); }); await p.waitForTimeout(150); await p.click('[data-xk="rdc"]'); await p.waitForTimeout(250); };
  await open();
  /* 預設 甲 */
  const S0 = await p.evaluate(() => ({ m: RD2M, on: [].map.call(document.querySelectorAll('[data-rd2].on'), b => b.getAttribute('data-rd2')), ex: document.querySelector('.rd2ex').innerText, th: [].map.call(document.querySelectorAll('.xt tr:first-child th'), e => e.innerText.replace(/\s+/g, ' ')),
    onTh: [].map.call(document.querySelectorAll('.xt th.rd2on'), e => e.innerText.replace(/\s+/g, ' ')), bh: Math.min.apply(null, [].map.call(document.querySelectorAll('[data-rd2]'), b => b.getBoundingClientRect().height)),
    f: Math.min.apply(null, [].map.call(document.querySelectorAll('.rd2sw *,.rd2ex,.xt th,.xt th small,.xt td'), e => parseFloat(getComputedStyle(e).fontSize))), sw: document.documentElement.scrollWidth <= innerWidth + 1 }));
  ok(S0.m === 'a' && S0.on.join() === 'a', tag + '預設 ＝ 甲：' + JSON.stringify(S0.on), E);
  ok(/現在 ＝ 甲/.test(S0.ex) && /全部 句數/.test(S0.ex) && /不 會 改 學生 的 成績/.test(S0.ex), tag + '甲 的 一句 說明', E);
  ok(S0.th.some(t => /整篇/.test(t) && /沒 錄 算 0/.test(t)) && S0.th.some(t => /錄 過 的 平均/.test(t)) && S0.th.some(t => /錄 過 幾 句/.test(t)), tag + '表頭 三 欄：錄 過 幾 句、整篇（甲）、錄 過 的 平均（乙）：' + S0.th.join('｜'), E);
  ok(S0.onTh.length === 1 && /整篇/.test(S0.onTh[0]), tag + '甲 那 一欄 亮', E);
  ok(S0.bh >= 56 && S0.f >= 18 && S0.sw, tag + '按鈕 ≧ 56、字 ≧ 18、不 超出：' + JSON.stringify([S0.bh, S0.f, S0.sw]), E);
  let rows = await p.evaluate(ROWS); const row = id => rows.filter(r => r.indexOf('測試' + id) >= 0)[0] || '';
  ok(/2 ?／25 句 6 分 72 分/.test(row('01')), tag + '01：2／25 句、整篇 6、平均 72：' + row('01'), E);
  ok(/25 ?／25 句 85 分 85 分/.test(row('02')), tag + '02：25／25 句、85、85：' + row('02'), E);
  ok(/1 ?／25 句 4 分 95 分/.test(row('03')), tag + '03：1／25 句、整篇 4、平均 95：' + row('03'), E);
  await p.click('[data-xaw]'); await p.waitForTimeout(150); let lb = await p.evaluate(LB);
  ok(lb.length === 3 && /第 1 名.*測試02.*85 分/.test(lb[0]) && /第 2 名.*測試01.*6 分.*2／25 句/.test(lb[1]) && /第 3 名.*測試03.*4 分/.test(lb[2]), tag + '甲 的 排行榜 02 ➜ 01 ➜ 03：' + lb.join('｜'), E);
  ok(await p.evaluate(() => /現在 ＝ 甲/.test(document.querySelector('#xlb p').innerText)), tag + '排行榜 寫「現在 ＝ 甲」', E);
  await p.click('[data-xcl]');
  if (SHOT) await p.screenshot({ path: SHOT + '_' + vp[0] + '_a.png' });
  /* 切 乙 */
  await p.click('[data-rd2="b"]'); await p.waitForTimeout(200);
  const S1 = await p.evaluate(() => ({ m: RD2M, ls: localStorage.getItem('rdsc128'), on: [].map.call(document.querySelectorAll('[data-rd2].on'), b => b.getAttribute('data-rd2')), ex: document.querySelector('.rd2ex').innerText, onTh: [].map.call(document.querySelectorAll('.xt th.rd2on'), e => e.innerText.replace(/\s+/g, ' ')), sw: document.documentElement.scrollWidth <= innerWidth + 1 }));
  ok(S1.m === 'b' && S1.ls === 'b' && S1.on.join() === 'b', tag + '切 乙＋記 在 這 台', E);
  ok(/現在 ＝ 乙/.test(S1.ex) && /只 錄 1 句 也 可能 排 第 1 名/.test(S1.ex), tag + '乙 的 說明＋提醒', E);
  ok(S1.onTh.length === 1 && /錄 過 的 平均/.test(S1.onTh[0]) && S1.sw, tag + '乙 那 一欄 亮、不 超出', E);
  rows = await p.evaluate(ROWS); ok(/6 分 72 分/.test(row('01')) && /4 分 95 分/.test(row('03')), tag + '切 乙 以後 兩個 數字 還是 都 在', E);
  await p.click('[data-xaw]'); await p.waitForTimeout(150); lb = await p.evaluate(LB);
  ok(lb.length === 3 && /第 1 名.*測試03.*95 分.*1／25 句/.test(lb[0]) && /第 2 名.*測試02.*85 分/.test(lb[1]) && /第 3 名.*測試01.*72 分/.test(lb[2]), tag + '乙 的 排行榜 03 ➜ 02 ➜ 01：' + lb.join('｜'), E);
  ok(await p.evaluate(() => /現在 ＝ 乙/.test(document.querySelector('#xlb p').innerText)), tag + '排行榜 寫「現在 ＝ 乙」', E);
  /* 頒獎 典禮 的 文字 跟著 換 */
  await p.click('[data-xgo]'); await p.waitForTimeout(300);
  const HG = await p.evaluate(() => ({ on: document.getElementById('honov').classList.contains('on'), c: (HN.cert || []).map(c => c.l).join('｜'), v: JSON.stringify(HN.gd.top) }));
  ok(HG.on && /錄 過 的 平均 95 分，錄 了 1／25 句/.test(HG.c) && /錄 過 的 平均 95 分/.test(HG.v), tag + '頒獎 典禮 ＝ 乙 的 分數：' + HG.c, E);
  await p.evaluate(() => { if (HN) clearTimeout(HN.tm); document.getElementById('honov').classList.remove('on'); });
  /* 細節 視窗 兩個 數字 */
  await p.click('td[data-rdp="30401"]'); await p.waitForTimeout(200);
  const D = await p.evaluate(() => { const o = document.getElementById('xdt'), b = o.querySelector('.xdb').getBoundingClientRect(); return { t: o.querySelector('.xdbig').innerText.replace(/\s+/g, ' '), n: o.querySelectorAll('.xdbig>div').length, on: (o.querySelector('.xdbig .rd2on') || {}).innerText || '', fit: b.left >= 0 && b.right <= innerWidth + 1, f: Math.min.apply(null, [].map.call(o.querySelectorAll('.xdbig div'), e => parseFloat(getComputedStyle(e).fontSize))),
    ov: [].some.call(o.querySelectorAll('.xdbig>div'), e => e.scrollWidth > e.clientWidth + 1) }; });
  ok(D.n === 5 && /6 ⭐ 整篇（甲：沒 錄 的 算 0 分）/.test(D.t) && /72 ⭐ 錄 過 的 平均（乙）/.test(D.t), tag + '細節：整篇 6＋錄 過 的 平均 72：' + D.t, E);
  ok(/錄 過 的 平均/.test(D.on) && D.fit && D.f >= 20 && !D.ov, tag + '細節：乙 那 一格 亮、不 超出、字 ≧ 20：' + JSON.stringify([D.fit, D.f, D.ov]), E);
  if (SHOT) await p.screenshot({ path: SHOT + '_' + vp[0] + '_det.png' });
  await p.click('[data-xdc]');
  if (SHOT) await p.screenshot({ path: SHOT + '_' + vp[0] + '_b.png' });
  /* 重新 整理 ＝ 還是 乙；切 回 甲 */
  await open(); ok(await p.evaluate(() => RD2M === 'b' && document.querySelector('[data-rd2].on').getAttribute('data-rd2') === 'b'), tag + '重新 整理 還是 乙', E);
  await p.click('[data-rd2="a"]'); await p.waitForTimeout(150); ok(await p.evaluate(() => RD2M === 'a' && localStorage.getItem('rdsc128') === 'a'), tag + '切 回 甲', E);
  /* 拼字 分頁 沒有 這 顆 切換 */
  await p.click('[data-xk="spl"]'); await p.waitForTimeout(150); ok(await p.evaluate(() => !document.querySelector('[data-rd2]')), tag + '拼字 分頁 沒有 切換', E);
  /* 伺服器 的 資料 沒 被 動 */
  ok(G.books['紀錄'].d.length === 5, tag + '切換 不 寫 伺服器（紀錄 還是 4 筆＋標題）：' + G.books['紀錄'].d.length, E);
  /* 學生 平板：📒 我 的 紀錄 兩個 數字 都 看得到（25 句 裡 錄 了 2 句：88、55 ➜ 整篇 6｜平均 72） */
  for (const f of ['s.html', 'index.html']) { const q = await ctx.newPage(); q.on('pageerror', x => E.push(f + ' JS 例外：' + x.message));
    await q.addInitScript(t => { try { localStorage.setItem('rdlog3:x', JSON.stringify({ 0: [[t, 88, ''], [t - 9e5, 70, '']], 7: [[t, 55, '']] })); localStorage.setItem('rdc3:x', JSON.stringify({ 0: 88, 7: 55 })); } catch (e) {} window.__RDFAST = 1; }, now);
    await q.goto(HTTP + '/reading/' + f + '?g=3'); await q.waitForTimeout(500);
    const has = await q.evaluate(() => { const b = document.getElementById('lg'); if (!b) return false; b.click(); return true; }); await q.waitForTimeout(250);
    const L = has ? await q.evaluate(() => { const e = document.getElementById('rd2s'); if (!e) return null; const r = e.getBoundingClientRect(); return { t: e.innerText.replace(/\s+/g, ' '), f: parseFloat(getComputedStyle(e).fontSize), fit: r.left >= 0 && r.right <= innerWidth + 1, sw: document.documentElement.scrollWidth <= innerWidth + 1 }; }) : null;
    ok(L && /整篇 6 分（25 句 裡 錄 了 2 句，沒 錄 的 算 0 分）｜錄 過 的 平均 72 分/.test(L.t), tag + f + ' 📒 我 的 紀錄：整篇 6＋錄 過 的 平均 72：' + JSON.stringify(L), E);
    ok(L && L.f >= 22 && L.fit && L.sw, tag + f + ' 📒 字 ≧ 22、不 超出', E);
    if (SHOT && f === 's.html') await q.screenshot({ path: SHOT + '_' + vp[0] + '_stu.png' });
    await q.goto(HTTP + '/reading/' + f + '?g=3&free=rec'); await q.waitForTimeout(500);
    const P = await q.evaluate(() => { const e = document.querySelector('.prog'); return e ? e.innerText.replace(/\s+/g, ' ') : ''; });
    ok(/錄 過 2／25 段｜⭐ 整篇 6 分｜錄 過 的 平均 72 分/.test(P), tag + f + ' 自由 練習 上面：' + P, E);
    await q.close(); }
  await ctx.close(); return E; }
(async () => { const s = await serve(), br = await chromium.launch(); let F = [];
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) F = F.concat(await run(br, vp));
  await br.close(); s.close(); if (F.length) console.log(F.join('\n')); console.log('老師看板 朗讀 整篇 分數 甲／乙 第一百二十八次 量測 ' + n + ' 項，失敗 ' + F.length); })();
