/* score/_verify_128j.js — 2026-12-18 第一百二十八次：老師看板〔💼 職業 成績〕新 欄（⚡ 圖鑑 挑戰 5 站、🌟 代表 人物 4 位）＋任務／開放上鎖 的 新 項目（只印 失敗 項＋一行 總結）。
 * 假伺服器 跑 真的 Code.gs（絕對 不 送 真的 成績表）。402 01：⚡ 第 1 站 2 次（71%、100%）、第 2 站 1 次；🌟 山口百惠 80%（錯 第 5 題）、戴資穎 100%；02：山口百惠 錯 第 5 題；304 01：⚡ 第 1 站。
 * 量：表 的 兩 個 新 欄、點 一格 ＝ 細節、最 常 錯 的 題（題目＋正確 答案＋🔊）、題庫 ＝ 職業 網站 現在 的 題目（山口百惠 刪 了 一句）、個人／歷程／找 成績 認得 名字、任務 清單 有 9 個 新 項目、伺服器 收 任務；三種 螢幕。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify', TZ = 288e5, now = Date.now();
let n = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
function tw(daysAgo, h) { const d = new Date(now + TZ); d.setUTCHours(h, 0, 0, 0); return d.getTime() - TZ - daysAgo * 864e5; }
const NEW = ['qz1', 'qz2', 'qz3', 'qz4', 'qz5', 'h-ohtani', 'h-momoe', 'h-tai', 'h-chen'];
function seed() { const G = make({ TEACHER_PW: PW });
  for (let s = 1; s <= 3; s++) G.books['名單'].d.push(['402', s, '四年' + String(s).padStart(2, '0')]);
  G.books['名單'].d.push(['304', 1, '三年級01']);
  const rec = (id, set, qs, t, u, m) => G.post({ a: 'rec', r: { id, set, name: 'x', m: m || 'g', qs, raw: 1, src: 'home', dev: 'x', u, t, sec: 60 } });
  const QZ = wr => Array.from({ length: 7 }, (_, i) => [wr.indexOf(i) < 0 ? 1 : 0, wr.indexOf(i) < 0 ? 0 : 1, 3, 0, .5, i * 2 + (i % 2)]);   /* 題庫 第幾題 ＝ 字 ×2＋題型 */
  const QH = wr => Array.from({ length: 5 }, (_, i) => [wr.indexOf(i) < 0 ? 1 : 0, wr.indexOf(i) < 0 ? 0 : 2, 4, 0, .5, i]);
  rec('40201', 'g4gm_job-qz1', QZ([1, 3]), tw(0, 1), 'a1'); rec('40201', 'g4gm_job-qz1', QZ([]), tw(0, 2), 'a2'); rec('40201', 'g4gm_job-qz2', QZ([1]), tw(0, 3), 'a3');
  rec('40201', 'g4gm_job-h-momoe', QH([4]), tw(0, 4), 'a4', 'q'); rec('40201', 'g4gm_job-h-tai', QH([]), tw(0, 5), 'a5', 'q');
  rec('40202', 'g4gm_job-h-momoe', QH([4]), tw(0, 4), 'a6', 'q'); rec('40202', 'g4gm_job-mole', Array.from({ length: 8 }, (_, i) => [1, 0, 3, 0, .5, i]), tw(0, 1), 'a7');
  rec('30401', 'g3gm_job-qz1', QZ([1]), tw(0, 1), 'a8');
  return G; }
let HTTP = '';
function serve() { return new Promise(r0 => { const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r0(s); }); }); }
const SHOT = process.argv[2] === 'shot' ? process.argv[3] : null;
async function run(br, vp) { const G = seed(), E = [];
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__GLFAST = 1; }, URL0);
  await ctx.route(/firebasedatabase\.app|firebaseio\.com/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message));
  await p.goto(HTTP + '/teacher/index.html'); await p.waitForTimeout(300); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(700);
  await p.evaluate(() => { document.querySelector('#tabs button[data-t="j"]').click(); }); await p.waitForTimeout(300);
  await p.click('[data-jg="4"]'); await p.waitForTimeout(200);
  const txt = () => p.evaluate(() => document.querySelector('#pane').innerText.replace(/\s+/g, ' '));
  const rows = async () => p.evaluate(() => [].map.call(document.querySelectorAll('.jbs .xt tr'), r => r.innerText.replace(/\s+/g, ' ')));
  let R = await rows(), r1 = R.find(r => /四年01/.test(r)) || '', r2 = R.find(r => /四年02/.test(r)) || '', r3 = R.find(r => /四年03/.test(r)) || '';
  ok(/⚡ 圖鑑 挑戰.*🌟 代表 人物.*最近 一次/.test(R[0] || ''), '表頭 要 有 ⚡ 圖鑑 挑戰、🌟 代表 人物 兩 欄 ' + R[0], E);
  ok(/✅ 2／5 站 100% 最高 ✅ 2／4 位 100% 最高/.test(r1), '01：⚡ 2／5 站 最高 100%、🌟 2／4 位 最高 100% ➜ ' + r1, E);
  ok(/✅ 1／4 位 80% 最高.*100% 1 次/.test(r2) && !/站/.test(r2.replace(/／6 站/, '')), '02：打地鼠 100%、🌟 1／4 位 最高 80%、⚡ 沒 做 ➜ ' + r2, E);
  ok(/還 沒 練/.test(r3), '03 還 沒 練', E);
  ok(/2 👥/.test((await txt())) && /7 🎮 遊戲＋測驗 次數/.test(await txt()), '大 數字：2 人、7 次 ' + (await txt()).slice(0, 200), E);
  ok(await p.evaluate(() => document.querySelectorAll('.jbs .jxb').length === 2 && /3 次/.test(document.querySelector('[data-jk="qz"]').innerText) && /3 次/.test(document.querySelector('[data-jk="h"]').innerText)), '上面 兩 顆 新 按鈕（各 3 次）', E);
  /* 點 一格 ＝ 細節 */
  await p.click('[data-jd="40201|qz"]'); await p.waitForTimeout(200);
  let d = await p.evaluate(() => { const e = document.querySelector('.jxw'); return e ? e.innerText.replace(/\s+/g, ' ') : ''; });
  ok(/四年01.*⚡ 圖鑑 挑戰.*第 1 站 最高 100% 做 2 次.*答對 7／7 題.*第 2 站 最高 86% 做 1 次.*第 3 站 還 沒 做.*收起來/.test(d), '點 ⚡ 那 一格 ＝ 每 一站 的 細節 ➜ ' + d, E);
  if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.screenshot({ path: path.join(SHOT, 'j-' + vp[0] + '.png'), fullPage: true }); }
  ok(await p.evaluate(() => { const e = document.querySelector('.jxw'), b = e.getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth + 1 && [].every.call(e.querySelectorAll('.jxi'), x => { const c = x.getBoundingClientRect(); return c.left >= b.left - 1 && c.right <= b.right + 1; }) && [].every.call(e.querySelectorAll('*'), x => parseFloat(getComputedStyle(x).fontSize) >= 18); }), '細節 不 超出、字 ≧ 18', E);
  await p.click('[data-jd="40201|h"]'); await p.waitForTimeout(200);
  d = await p.evaluate(() => { const e = document.querySelectorAll('.jxw'); return e.length === 1 ? e[0].innerText.replace(/\s+/g, ' ') : 'jxw ' + e.length; });
  ok(/🌟 代表 人物.*大谷翔平 還 沒 做.*山口百惠 最高 80% 做 1 次.*答對 4／5 題.*戴資穎 最高 100%.*陳傑憲 還 沒 做/.test(d), '點 🌟 那 一格 ＝ 每 一位 的 細節 ➜ ' + d, E);
  await p.click('.jxw [data-jd]'); await p.waitForTimeout(150); ok(await p.evaluate(() => !document.querySelector('.jxw')), '〔✕ 收起來〕', E);
  ok(await p.evaluate(() => { const h = [].map.call(document.querySelectorAll('.jbs .xt')[0].querySelectorAll('th'), x => x.innerText.replace(/\s+/g, ' ')); return /圖鑑/.test(h[4]) && /代表/.test(h[5]); }), '新 的 兩 欄 要 在 遊戲 前面（不用 往右 捲 就 看得到）', E);
  ok(await p.evaluate(() => { const c = document.querySelector('[data-jd="40201|h"]').getBoundingClientRect(); return c.right <= innerWidth; }), '🌟 那 一格 不用 往右 捲 就 看得到', E);
  /* 最 常 錯 的 題 */
  await p.click('[data-jk="h"]'); await p.waitForTimeout(200);
  let wr = await p.evaluate(() => [].map.call(document.querySelectorAll('.jbs .xcls')[0].querySelectorAll('tr'), r => r.innerText.replace(/\s+/g, ' ')));
  ok(/2／2 山口百惠 What did she do after her last concert\?.*She never sang on stage again\./.test(wr[1] || ''), '🌟 最 常 錯 ＝ 山口百惠 第 5 題（題目＋正確 答案）➜ ' + wr[1], E);
  ok(await p.evaluate(() => document.querySelectorAll('.jbs .xcls')[0].querySelectorAll('.sbt').length >= 1), '🌟 錯題 要 有 🔊', E);
  await p.click('[data-jk="qz"]'); await p.waitForTimeout(200);
  wr = await p.evaluate(() => [].map.call(document.querySelectorAll('.jbs .xcls')[0].querySelectorAll('tr'), r => r.innerText.replace(/\s+/g, ' ')));
  ok(/\d／\d 第 [12] 站 .*(Listen|Which job)/.test(wr[1] || '') && wr.length >= 3, '⚡ 最 常 錯 的 題 ➜ ' + wr.slice(1, 3).join('｜'), E);
  await p.click('[data-jk="qz"]'); await p.waitForTimeout(150);
  /* 三年級 分開 */
  await p.click('[data-jg="3"]'); await p.waitForTimeout(200); R = await rows();
  ok(R.some(r => /三年級01.*✅ 1／5 站 86% 最高/.test(r)) && !R.some(r => /四年0/.test(r)), '三年級：01 ⚡ 1／5 站 86%，不 顯示 四年級', E);
  await p.click('[data-jg="4"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '整頁 左右 超出', E);
  ok(await p.evaluate(() => [].every.call(document.querySelectorAll('#pane .xb'), b => b.getBoundingClientRect().height >= 52)), '按鈕 ≧ 52', E);
  ok(await p.evaluate(() => [].every.call(document.querySelectorAll('#pane .xt td, #pane .xt th'), t => parseFloat(getComputedStyle(t).fontSize) >= 18)), '字 ≧ 18', E);
  ok(await p.evaluate(() => [].every.call(document.querySelectorAll('#pane .jxc'), t => t.getBoundingClientRect().height >= 52)), '可以 點 的 格子 ≧ 52 高', E);
  /* 題庫、名字、類別 */
  const B = await p.evaluate(N => N.map(k => { const b = bankOf('g4gm_job-' + k), c = SC.cat('g4gm_job-' + k); return [k, b ? b.name : '', b ? b.qs.length : 0, c && c.t]; }), NEW);
  ok(B.every(b => /💼 職業單字｜/.test(b[1]) && b[2] >= 5), '9 個 新 題組 的 名字／題庫 ➜ ' + JSON.stringify(B.filter(b => !/💼/.test(b[1]) || b[2] < 5)), E);
  const HB = JSON.parse(fs.readFileSync(path.join(__dirname, '_jobs_bank2.json'), 'utf8'))['g*gm_job-h-momoe'];
  ok(!/walked/.test(JSON.stringify(HB)) && HB.qs[4].ev === 'She never sang on stage again.', '題庫 山口百惠：證據句 不 可以 是 刪掉 的 那 一句', E);
  { const d0 = ['/home/user/english-jobs-new', path.join(ROOT, '..', 'english-jobs-new')].find(x => fs.existsSync(path.join(x, 'evidence', 'heroes_bank.json')));
    if (d0) { const S = JSON.parse(fs.readFileSync(path.join(d0, 'evidence', 'heroes_bank.json'), 'utf8')).sets, J2 = JSON.parse(fs.readFileSync(path.join(__dirname, '_jobs_bank2.json'), 'utf8'));
      ok(S.every(s => JSON.stringify(J2[s.set] && J2[s.set].qs) === JSON.stringify(s.qs)), '題庫 跟 職業 網站 的 evidence/heroes_bank.json 不 一樣（重抄 一次）', E); } }
  /* 個人 成績卡、每個人 歷程、找 成績 */
  await p.click('[data-jpid="40201"]'); await p.waitForTimeout(500);
  ok(/40201|四年01/.test(await p.evaluate(() => document.body.innerText)), '點 名字 ＝ 成績卡', E);
  await p.evaluate(() => { TAB = 'j'; draw(); }); await p.waitForTimeout(150);
  /* 任務 清單、開放／上鎖 大表 */
  const T = await p.evaluate(() => { F.g = 4; const G = tkItems(4)['💼 職業單字'] || [], O = okGroups().filter(g => g.t === '💼 職業單字')[0] || { L: [] }; return [G.map(x => x[0]), G.map(x => x[1]), O.L.map(x => x[0]), Object.keys(tkItems(3)).indexOf('💼 職業單字')]; });
  ok(NEW.every(k => T[0].indexOf('g4gm_job-' + k) >= 0) && T[0].length === 22, '〔📌 任務〕💼 職業單字 ＝ 7 遊戲＋6 站 字卡＋5 站 挑戰＋4 位 人物 ＝ 22 個 ➜ ' + T[0].length, E);
  ok(NEW.every(k => T[2].indexOf('g4gm_job-' + k) >= 0), '〔📅 一鍵設定〕／〔🔒 開放／上鎖〕的 項目 也 要 有 9 個 新 的', E);
  ok(T[1].some(x => /⚡ 圖鑑挑戰 第 1 站/.test(x)) && T[1].some(x => /🌟 代表人物 山口百惠/.test(x)), '任務 項目 的 名字 ' + T[1].slice(-9).join('｜'), E);
  /* 伺服器 收 這 些 任務 ➜ 學生端 a=tasks 拿得到 */
  const j = G.post({ a: 'task', pw: PW, op: 'set', t: { id: 'tj1', name: '回家作業', g: 4, cls: ['402'], items: ['g4gm_job-qz1', 'g4gm_job-h-tai', 'g4gm_job-h-ohtani'], nm: {}, from: now - 6e4, to: now + 36e5 } });
  const tk = G.get({ a: 'tasks', id: '40201' });
  ok(j && j.ok && tk && tk.ok && tk.tasks.length === 1 && tk.tasks[0].items.join() === 'g4gm_job-qz1,g4gm_job-h-tai,g4gm_job-h-ohtani', '伺服器（現在 的 Code.gs，不用 重新 部署）收 新 項目 的 任務 ➜ ' + JSON.stringify(tk).slice(0, 200), E);
  await ctx.close(); return E.map(x => vp.join('x') + ' ' + x); }
(async () => { const s = await serve(), br = await chromium.launch(); let F = [];
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) F = F.concat(await run(br, vp));
  await br.close(); s.close(); if (F.length) console.log(F.join('\n')); console.log('老師看板 職業 成績 新 欄＋任務 量測 ' + n + ' 項，失敗 ' + F.length); })();
