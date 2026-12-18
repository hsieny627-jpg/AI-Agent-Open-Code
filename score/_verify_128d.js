/* score/_verify_128d.js — 2026-12-18 第一百二十八次：老師看板〔🌟 我 的 夢想〕分頁（score/_tdream.js）（只印 失敗 項＋一行 總結）
 * 假伺服器 跑 真的 Code.gs（絕對 不 送 真的 成績表；Firebase 擋掉）。
 * 304 01：st 90、sp 80＋60（最高 80、2 次）、rc 70、x25 20／25 ＝ 80%、qz 8／10、前測 40 ➜ 後測 85；02：只 有 前測 50；03：沒 做。402 01：st 55（上週）。
 * 量：分頁 按鈕、兩顆 大 連結、大 數字、每 一格 最高＋次數、前測 ➜ 後測＋進步、切 年級／期間、點 名字 ＝ 成績卡、題組 名稱 統一（個人 細節 沒有 代號）、
 *     三種 螢幕 字 ≧ 18、按鈕 ≧ 56、不 超出、沒有 JS 錯誤；伺服器 紀錄 沒 被 動。node score/_verify_128d.js [截圖 的 路徑 開頭] */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify', TZ = 288e5, now = Date.now(), SHOT = process.argv[2];
let n = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
const Q = (k, all) => Array.from({ length: all }, (_, i) => [i < k ? 1 : 0, i < k ? 0 : 1, 5, 0, i < k ? .5 : 0, i]);
function seed() { const G = make({ TEACHER_PW: PW }); let u = 0;
  for (const c of ['304', '402']) for (let s = 1; s <= 3; s++) G.books['名單'].d.push([c, s, '測試' + c.charAt(0) + s]);
  const rec = (id, k, name, qs, raw, ago, m) => { const j = G.post({ a: 'rec', r: { id, set: 'g' + id.charAt(0) + 'gm_dr-' + k, name, m: m || 'g', qs, raw, src: 'home', dev: 'x', u: 'u' + (u++), t: now - ago * 6e4, sec: 100, lv: 1 } }); if (!j.saved) throw new Error('假伺服器 不 收 ' + k); };
  rec('30401', 'x25', '🌟 三年級 我 的 夢想｜25 題 闖關', Q(20, 25), 80, 50);
  rec('30401', 'qz', '📝 隨堂 練習｜🌟 我 的 夢想 My Dream', Q(8, 10), 80, 45, 'q');
  rec('30401', 'st', '🌟 三年級 我 的 夢想｜寫 短文', Q(18, 20), 90, 40);
  rec('30401', 'sp', '🌟 三年級 我 的 夢想｜🎤 錄音', Q(16, 20), 80, 35);
  rec('30401', 'sp', '🌟 三年級 我 的 夢想｜🎤 錄音', Q(12, 20), 60, 30);
  rec('30401', 'rc', '🌟 三年級 我 的 夢想｜🏅 背 短文', Q(14, 20), 70, 25);
  rec('30401', 'pre', '📝 我 的 夢想 前測', Q(5, 12), 40, 60);
  rec('30401', 'post', '📝 我 的 夢想 後測', Q(10, 12), 85, 5);
  rec('30402', 'pre', '📝 我 的 夢想 前測', Q(6, 12), 50, 58);
  rec('40201', 'st', '🌟 四年級 我 的 夢想｜寫 短文', Q(11, 20), 55, 8 * 1440);
  return G; }
let HTTP = '';
function serve() { return new Promise(r0 => { const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r0(s); }); }); }
const ROWS = () => [].map.call(document.querySelectorAll('.drms .xt tr'), r => r.innerText.replace(/\s+/g, ' '));
const TILES = () => [].map.call(document.querySelectorAll('.drms .xtiles > div'), r => r.innerText.replace(/\s+/g, ' '));
async function run(br, vp) { const G = seed(), E = [], tag = vp.join('x') + ' ', N0 = G.books['紀錄'].d.length;
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__GLFAST = 1; }, URL0);
  await ctx.route(/firebasedatabase\.app|firebaseio\.com|googleapis|gstatic/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const p = await ctx.newPage(); p.on('pageerror', x => E.push(tag + 'JS 例外：' + x.message));
  await p.goto(HTTP + '/teacher/index.html'); await p.waitForTimeout(300); if (await p.isVisible('#pw')) { await p.fill('#pw', PW); await p.click('#go'); } await p.waitForTimeout(800);
  const tb = await p.evaluate(() => { const b = document.querySelector('#tabs button[data-t="d"]'); return b ? { t: b.innerText.replace(/\s+/g, ' '), n: document.querySelectorAll('#tabs button[data-t="d"]').length } : null; });
  ok(tb && tb.n === 1 && /🌟 我 的 夢想/.test(tb.t), tag + '分頁 按鈕〔🌟 我 的 夢想〕一顆：' + JSON.stringify(tb), E);
  await p.evaluate(() => document.querySelector('#tabs button[data-t="d"]').click()); await p.waitForTimeout(250);
  await p.evaluate(() => document.querySelector('[data-dmg="3"]').click()); await p.waitForTimeout(200);
  const S = await p.evaluate(() => { const A = id => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return { h: e.getAttribute('href'), tg: e.target, hh: r.height, f: parseFloat(getComputedStyle(e).fontSize), in: r.left >= 0 && r.right <= innerWidth + 1 }; };
    const vis = e => e.getClientRects().length > 0;
    return { T: A('drmT'), R: A('drmR'), on: [].map.call(document.querySelectorAll('.drms .xb.on'), b => b.innerText.replace(/\s+/g, ' ')),
      bh: Math.min.apply(null, [].map.call(document.querySelectorAll('.drms button'), b => b.getBoundingClientRect().height)),
      f: Math.min.apply(null, [].filter.call(document.querySelectorAll('.drms *'), e => vis(e) && e.children.length === 0 && e.innerText && e.innerText.trim()).map(e => parseFloat(getComputedStyle(e).fontSize))),
      sw: document.documentElement.scrollWidth <= innerWidth + 1, cls: [].map.call(document.querySelectorAll('.drms .xcls h3'), e => e.innerText.replace(/\s+/g, ' ')), tabS: !!document.querySelector('.drms') }; });
  ok(S.T && S.T.h === '../dream/teacher.html' && S.T.tg === '_blank' && S.T.hh >= 56 && S.T.f >= 22 && S.T.in, tag + '大 按鈕 ➜ dream/teacher.html：' + JSON.stringify(S.T), E);
  ok(S.R && S.R.h === '../dream/result.html' && S.R.tg === '_blank' && S.R.hh >= 56 && S.R.f >= 22 && S.R.in, tag + '大 按鈕 ➜ dream/result.html：' + JSON.stringify(S.R), E);
  ok(fs.existsSync(path.join(ROOT, 'dream/teacher.html')) && fs.existsSync(path.join(ROOT, 'dream/result.html')), tag + '兩顆 連結 的 檔案 都 在', E);
  ok(S.on.join('|') === '三年級|全部', tag + '預設：三年級、全部：' + S.on.join('|'), E);
  ok(S.bh >= 56 && S.f >= 18 && S.sw, tag + '按鈕 ≧ 56、字 ≧ 18、不 超出：' + JSON.stringify([S.bh, S.f, S.sw]), E);
  ok(S.cls.length === 1 && /304.*有 做 2／3 人/.test(S.cls[0]), tag + '三年級 只 有 304 一張 表、有 做 2／3 人：' + S.cls.join('|'), E);
  let T = await p.evaluate(TILES);
  ok(/^2 /.test(T[0]) && /^1 .*短文/.test(T[1]) && /^1 .*錄/.test(T[2]) && /^1 .*25 題/.test(T[3]) && /^2 ➜ 1/.test(T[4]) && /＋45 分.*1 人/.test(T[5]), tag + '大 數字：' + T.join('｜'), E);
  let rows = await p.evaluate(ROWS); const row = s => rows.filter(r => r.indexOf(s) >= 0)[0] || '';
  ok(/30401 測試31 90 分 1 次 80 分 2 次 70 分 1 次 80% 1 次 80% 1 次 40 分 ?➜ ?85 分 📈 進步 45 分/.test(row('測試31')), tag + '01 那 一列（錄音 最高 80、2 次；40 ➜ 85）：' + row('測試31'), E);
  ok(/30402 測試32 — — — — — 50 分 ?➜ ?還 沒/.test(row('測試32')), tag + '02：只 有 前測 50：' + row('測試32'), E);
  ok(/30403 測試33 — — — — — — 還 沒 做/.test(row('測試33')), tag + '03：全部 —、還 沒 做：' + row('測試33'), E);
  const col = await p.evaluate(() => [].map.call(document.querySelectorAll('.drms .xt tr:nth-child(2) td.drmc b.xbad'), b => getComputedStyle(b).backgroundColor));
  ok(col[0] === 'rgb(31, 157, 87)' && col[2] === 'rgb(201, 161, 0)' && col[5] === 'rgb(192, 57, 43)', tag + '紅黃綠（90 綠、70 黃、前測 40 紅）：' + col.join(), E);
  if (SHOT) await p.screenshot({ path: SHOT + '_' + vp[0] + '.png', fullPage: true });
  /* 點 名字 ＝ 成績卡；細節 裡 題組 名稱 統一、沒有 代號 */
  await p.click('[data-dmid="30401"]'); await p.waitForTimeout(300);
  const P = await p.evaluate(() => { const x = document.getElementById('mx'); if (!x) return null; const box = x.parentElement; return { t: box.innerText.replace(/\s+/g, ' ') }; });
  ok(P && /30401/.test(P.t) && /測試31/.test(P.t), tag + '點 名字 ＝ 30401 的 成績卡', E);
  const NM = await p.evaluate(() => { const o = {}; ALL.forEach(r => { if (/_dr-/.test(r.set)) o[r.set] = r.name + '｜' + SC.cat(r.set); }); return o; });
  const want = { 'g3gm_dr-x25': '🌟 三年級 我 的 夢想｜25 題 闖關', 'g3gm_dr-qz': '🌟 三年級 我 的 夢想｜📝 隨堂 練習', 'g3gm_dr-st': '🌟 三年級 我 的 夢想｜✍️ 寫 短文', 'g3gm_dr-sp': '🌟 三年級 我 的 夢想｜🎤 錄音', 'g3gm_dr-rc': '🌟 三年級 我 的 夢想｜🏅 背 短文', 'g3gm_dr-pre': '🌟 三年級 我 的 夢想｜📝 前測', 'g3gm_dr-post': '🌟 三年級 我 的 夢想｜📝 後測', 'g4gm_dr-st': '🌟 四年級 我 的 夢想｜✍️ 寫 短文' };
  for (const k in want) ok(NM[k] && NM[k].indexOf(want[k] + '｜') === 0, tag + '題組 名稱 ' + k + ' ➜ ' + want[k] + '：' + NM[k], E);
  ok(P && !/g3gm_dr|dr-(st|sp|rc|pre|post|x25|qz)/.test(P.t), tag + '成績卡 沒有 顯示 成 代號', E);
  await p.evaluate(() => { const x = document.getElementById('mx'); x && x.click(); }); await p.waitForTimeout(150);
  /* 切 四年級：全部 ＝ 402 01 寫 短文 55；這週 ＝ 沒有 */
  await p.evaluate(() => document.querySelector('[data-dmg="4"]').click()); await p.waitForTimeout(200); rows = await p.evaluate(ROWS);
  ok(/40201 測試41 55 分 1 次 — — — — —/.test(row('測試41')), tag + '四年級 全部：402 01 寫 短文 55：' + row('測試41'), E);
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.drms .xt td.drmc b.xbad')).backgroundColor) === 'rgb(192, 57, 43)', tag + '55 ＝ 紅', E);
  await p.evaluate(() => document.querySelector('[data-dmp="w"]').click()); await p.waitForTimeout(200); rows = await p.evaluate(ROWS); T = await p.evaluate(TILES);
  ok(/^0 /.test(T[0]) && /40201 測試41 — — — — — — 還 沒 做/.test(row('測試41')) && await p.evaluate(() => /還 沒 有 四年級/.test(document.querySelector('.drms').innerText)), tag + '四年級 這週：0 人、一句 說明：' + row('測試41'), E);
  await p.evaluate(() => document.querySelector('[data-dmp="lw"]').click()); await p.waitForTimeout(200); rows = await p.evaluate(ROWS);
  const lwOk = /40201 測試41 55 分/.test(row('測試41')), d = new Date(now + TZ), wk0 = (d.getUTCDay() + 6) % 7;   /* 8 天 前 ＝ 上週（今天 不是 星期一 的 話 一定 是 上週；星期一 ＝ 上上週 的 星期日）*/
  ok(wk0 === 0 ? !lwOk : lwOk, tag + '四年級 上週：8 天 前 那 一筆 ' + (wk0 === 0 ? '不' : '') + '在：' + row('測試41'), E);
  const S2 = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth <= innerWidth + 1, g: [].map.call(document.querySelectorAll('.drms .xb.on'), b => b.innerText.replace(/\s+/g, ' ')).join('|') }));
  ok(S2.sw && S2.g === '四年級|上週', tag + '切換 以後 不 超出、亮 的 ＝ 四年級｜上週：' + S2.g, E);
  /* 別 的 分頁 不 受 影響 */
  await p.evaluate(() => document.querySelector('#tabs button[data-t="j"]').click()); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.querySelector('.drms') && TAB === 'j'), tag + '換 到〔💼 職業 成績〕夢想 的 表 不 見', E);
  ok(G.books['紀錄'].d.length === N0, tag + '伺服器 紀錄 沒 被 動', E);
  await ctx.close(); return E; }
(async () => { const s = await serve(), br = await chromium.launch(); let F = [];
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) F = F.concat(await run(br, vp));
  await br.close(); s.close(); if (F.length) console.log(F.join('\n')); console.log('老師看板〔🌟 我 的 夢想〕第一百二十八次 量測 ' + n + ' 項，失敗 ' + F.length); })();
