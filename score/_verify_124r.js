/* score/_verify_124r.js — 2026-12-17 第一百二十四次：老師看板〔🏅 比賽 練習〕🎤 朗讀（rdc）每 一句 一筆（只印 失敗 項＋一行 總結）。假伺服器 跑 真的 Code.gs。
 * 304 01：第 1 句 錄 2 次（回家 88、學校 62）、第 8 句 1 次（回家 55）；02：舊 格式 一筆 25 題（沒有 細節）；03 沒 錄；另外 01 一筆 拼字。
 * 量：伺服器 收 一筆 一題 的 紀錄（有／沒有 lv:1 都 收）、細節 字串 留 在 題組名稱；一 位 學生 一列；點 名字 ＝ 每 一句＋每 一次；點 一次 ＝ 分析 卡（跟 學生 平板 同 一份 RDK）；
 *     舊 紀錄 不 當掉；排行榜、頒獎；拼字 分頁 不 受 影響；三種 螢幕 不 超出、沒有 JS 錯誤。node score/_verify_124r.js [截圖 的 路徑 開頭] */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http'), vm = require('vm');
const { make } = require('./_gas_stub.js');
const CARD = require('../reading/_card.js');
const RDK = vm.runInNewContext(CARD.JS + ';RDK');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify', TZ = 288e5, now = Date.now();
let n = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
function tw(daysAgo, h) { const d = new Date(now + TZ); d.setUTCHours(h, 0, 0, 0); return d.getTime() - TZ - daysAgo * 864e5; }
function school(t) { const d = new Date(t + TZ), wd = d.getUTCDay(), m = d.getUTCHours() * 60; return wd >= 1 && wd <= 5 && m >= 460 && m < 960; }
const EN0 = CARD.SEGS[3][0][0], EN7 = CARD.SEGS[3][7][0];
function det(en, pron, inton, weakAt) { const W = RDK.wsplit(en).map((x, i) => ({ w: x.w, c: i === weakAt ? 3 : 1, weak: i === weakAt })); const cv = { r: [], s: [] }; for (let i = 0; i < 40; i++) { cv.r.push(5 + 3 * Math.sin(i / 6)); cv.s.push(i % 9 === 0 ? null : 5 + 2 * Math.sin(i / 5)); }
  return RDK.enc({ pron, inton, end: -1, endOk: inton >= 70, rate: 1.1, vol: .2, words: W, cv }, en, { gm: 1, gr: 1 }); }
let SDAY = 0, D0 = '';
function seed() { const G = make({ TEACHER_PW: PW });
  for (let s = 1; s <= 3; s++) G.books['名單'].d.push(['304', s, '測試' + String(s).padStart(2, '0')]);
  for (let d = 1; d < 14 && !SDAY; d++) if (school(tw(d, 10))) SDAY = d;
  const one = (id, k, tot, str, t, u, lv) => { const r = { id, set: 'g3gm_rdc-1', name: str, m: 'g', part: 0, qs: [[tot >= 80 ? 1 : 0, 0, 6, 0, tot / 100, k, str]], raw: tot, src: 'home', dev: 'x', u, t, sec: 6 }; if (lv) r.lv = 1; G.post({ a: 'rec', r }); };
  D0 = det(EN0, 90, 70, -1); one('30401', 0, 88, D0, tw(1, 20), 'r1', 0); one('30401', 0, 62, det(EN0, 62, 62, 1), tw(SDAY, 10), 'r2', 1); one('30401', 7, 55, det(EN7, 54, 64, 2), tw(2, 20), 'r3', 0);
  G.post({ a: 'rec', r: { id: '30402', set: 'g3gm_rdc-1', name: '🎤 朗讀 比賽 練習', m: 'g', part: 0, qs: CARD.SEGS[3].map((_, i) => [1, 0, 0, 0, .85, i]), raw: 85, src: 'home', dev: 'x', u: 'o1', t: tw(3, 20), sec: 0 } });
  G.post({ a: 'rec', r: { id: '30401', set: 'g3gm_spl-1', name: 'x', m: 'g', qs: Array.from({ length: 20 }, (_, i) => [i < 18 ? 1 : 0, 0, 5, 0, .5, i]), raw: 1, src: 'home', dev: 'x', u: 's1', t: tw(1, 21), sec: 200 } });
  return G; }
let HTTP = '';
function serve() { return new Promise(r0 => { const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r0(s); }); }); }
function RDKOK(s) { const d = RDK.dec(s); return !!d && d.pron > 0; }
async function run(br, vp, shot) { const G = seed(), E = [];
  ok(D0.length <= 60 && D0.charAt(0) === '^', '細節 字串 ≦ 60 字：' + D0.length, E);
  const d0 = RDK.dec(D0); ok(d0 && d0.pron === 90 && d0.inton === 70 && d0.endOk === true && d0.w.length === RDK.wsplit(EN0).length, '細節 字串 解 得 回來', E);
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__GLFAST = 1; }, URL0);
  await ctx.route(/firebasedatabase\.app|firebaseio\.com/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message));
  await p.goto(HTTP + '/teacher/index.html'); await p.waitForTimeout(300); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(700);
  const S0 = await p.evaluate(() => ({ xs: XS.filter(r => /rdc/.test(r.set)).map(r => [r.id, r.name, (r.qs || []).length]), all: ALL.filter(r => /rdc/.test(r.set)).length }));
  ok(S0.xs.length === 4 && S0.all === 0, '伺服器 收 了 4 筆 朗讀（3 筆 一句 一筆＋1 筆 舊 的），不 在 其他 分數 裡：' + JSON.stringify([S0.xs.length, S0.all]), E);
  ok(S0.xs.filter(x => x[2] === 1 && x[1].charAt(0) === '^' && RDKOK(x[1])).length === 3, '細節 字串 留 在 題組名稱（伺服器 沒 丟）：' + JSON.stringify(S0.xs.map(x => x[1].slice(0, 12))), E);
  await p.evaluate(() => { document.querySelector('#tabs button[data-t="x"]').click(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { const b = document.querySelector('[data-xg="3"]'); b && b.click(); }); await p.waitForTimeout(200);
  const sp = await p.evaluate(() => [].map.call(document.querySelectorAll('.xt tr'), r => r.innerText.replace(/\s+/g, ' ')).join('｜'));
  ok(/測試01/.test(sp) && /90%/.test(sp) && !!(await p.$('[data-xt]')), '拼字 分頁 照舊（01 90%、有「第 幾 次」按鈕）', E);
  await p.click('[data-xk="rdc"]'); await p.waitForTimeout(250);
  const rows = await p.evaluate(() => [].map.call(document.querySelectorAll('.xt tr'), r => r.innerText.replace(/\s+/g, ' ')));
  ok(rows.length === 4, '一 位 學生 一列（3 人＋標題）：' + rows.length, E);
  ok(/測試01/.test(rows[1]) && /測試02/.test(rows[2]) && /測試03/.test(rows[3]), '最近 錄 的 在 上面：' + rows.slice(1).map(r => r.slice(0, 12)).join('｜'), E);
  ok(/\d+ 月 \d+ 號 20:00/.test(rows[1]) && /2 ?／25 句/.test(rows[1]) && /72 分/.test(rows[1]) && /🌙🏠 2 句/.test(rows[1]), '01：最近 時間、錄 過 2／25 句、平均 72、回家 2 句：' + rows[1], E);
  ok(/25 ?／25 句/.test(rows[2]) && /85 分/.test(rows[2]), '02 舊 紀錄 ＝ 25／25 句、85 分：' + rows[2], E);
  ok(/還 沒 錄/.test(rows[3]), '03 還 沒 錄', E);
  const T = await p.evaluate(() => ({ tiles: document.querySelector('.xtiles').innerText.replace(/\s+/g, ' '), strip: document.querySelectorAll('.xt tr:nth-child(2) .rdst i').length, tb: !!document.querySelector('[data-xt]'), qr: !!document.querySelector('.xqr svg'), url: document.querySelector('#xqu').innerText, f: Math.min.apply(null, [].map.call(document.querySelectorAll('.xt td,.xt th,.xleg'), e => parseFloat(getComputedStyle(e).fontSize))) }));
  ok(/2 👥/.test(T.tiles) && /28 🎤 錄音 次數/.test(T.tiles), '大 數字：2 人、28 次 錄音：' + T.tiles, E);
  ok(T.strip === 25 && !T.tb && T.qr && /reading\/s\.html\?g=3/.test(T.url), '每 一句 一 小格 25 格、沒有「第 幾 次」按鈕、有 QR＋學生 版 網址', E);
  ok(T.f >= 18, '表格 字 ≧ 18：' + T.f, E);
  if (shot) await p.screenshot({ path: shot + '_pane.png' });
  await p.click('td[data-rdp="30401"]'); await p.waitForTimeout(200);
  const D = await p.evaluate(() => { const o = document.getElementById('xdt'), b = o.querySelector('.xdb').getBoundingClientRect(), R = o.querySelectorAll('.rdr'); return { on: o.classList.contains('on'), fit: b.left >= 0 && b.right <= innerWidth + 1 && b.top >= 0 && b.bottom <= innerHeight + 1, rows: R.length, c0: R[0].querySelectorAll('.xc').length, c7: R[7].querySelectorAll('.xc').length, c1: R[1].querySelectorAll('.xc').length,
    t0: R[0].innerText.replace(/\s+/g, ' '), b0: R[0].querySelector('.bs').innerText, tip: o.querySelector('.xtip').innerText.replace(/\s+/g, ' '), big: o.querySelector('.xdbig').innerText.replace(/\s+/g, ' '), en: R[0].querySelector('.en').innerText, f: Math.min.apply(null, [].map.call(o.querySelectorAll('.rdr>span,.rdr .xc,.xtip li,.xdbig div'), e => parseFloat(getComputedStyle(e).fontSize))) }; });
  ok(D.on && D.fit, '學生 視窗 打開、不 超出', E);
  ok(D.rows === 25 && D.c0 === 2 && D.c7 === 1 && D.c1 === 0, '25 句；第 1 句 2 次、第 8 句 1 次、第 2 句 0 次：' + JSON.stringify([D.rows, D.c0, D.c7, D.c1]), E);
  ok(D.b0 === '88' && D.en === EN0.split('*').join(''), '第 1 句：英文（沒有 * 記號）、最高 88：' + D.b0 + ' ' + D.en, E);
  ok(/🌙🏠 \d+ 月 \d+ 號 20:00 ?88 分.*🏫 \d+ 月 \d+ 號 10:00 ?62 分/.test(D.t0), '每 一次 錄音：日期 時間＋分數，最新 在 左：' + D.t0, E);
  ok(/第 8 句（55 分）/.test(D.tip) && /還 有 23 句 沒 錄/.test(D.tip), '要 再 練 的 句子：' + D.tip, E);
  ok(/2 ?／25/.test(D.big) && /72/.test(D.big) && /3 🔁/.test(D.big), '大 數字：' + D.big, E);
  ok(D.f >= 20, '視窗 字 ≧ 20：' + D.f, E);
  if (shot) await p.screenshot({ path: shot + '_det.png' });
  await p.click('#rdr0 .xc:nth-child(1)'); await p.waitForTimeout(1700);
  const C = await p.evaluate(() => { const k = document.querySelector('#rdr0 .rdk'); if (!k) return null; const b = k.getBoundingClientRect(), x = document.querySelector('.xdb').getBoundingClientRect(); return { t: k.innerText.replace(/\s+/g, ' '), bars: [].map.call(k.querySelectorAll('.rdk-b b'), e => e.innerText), svg: k.querySelectorAll('svg path').length, w: k.querySelectorAll('.rdk-w span').length, wr: k.querySelectorAll('.rdk-w .r').length, q: k.querySelectorAll('.rdk-q>div').length, okn: k.querySelectorAll('.rdk-q .ok').length, gon: k.querySelectorAll('.rdk-q .go').length, in: b.left >= x.left - 1 && b.right <= x.right + 1, sw: k.scrollWidth <= k.clientWidth + 1, f: Math.min.apply(null, [].map.call(k.querySelectorAll('*'), e => e.children.length || !e.innerText || !e.innerText.trim() ? 99 : parseFloat(getComputedStyle(e).fontSize))), cur: !!document.querySelector('#rdr0 .xc.cur'), tot: k.querySelector('.rdk-tot b').innerText }; });
  ok(!!C, '點 一次 錄音 ＝ 分析 卡 出現', E);
  if (C) { ok(C.tot === '88' && C.bars[0] === '90' && C.bars[1] === '70', '量化：總分 88、發音 90、語調 70：' + JSON.stringify([C.tot, C.bars]), E);
    ok(C.svg === 2, '音高 曲線（標準＋學生）', E); ok(C.w === RDK.wsplit(EN0).length && C.wr === 0, '每 個 字 一格：' + C.w, E);
    ok(C.q === 2 && C.okn >= 1 && C.okn <= 4 && C.gon <= 4 && /🗣 發音/.test(C.t) && /🎵 語調/.test(C.t), '質性：發音／語調 兩 欄，✅ 🎯 各 最多 2：' + C.okn + '/' + C.gon, E);
    ok(/🕒 \d+ 月 \d+ 號 20:00/.test(C.t) && /回家 錄 的/.test(C.t), '卡 上 有 日期 時間＋回家', E);
    ok(C.in && C.sw && C.cur, '卡 不 超出、那 一次 有 框', E); ok(C.f >= 22, '卡 的 字 ≧ 22：' + C.f, E); }
  if (shot) await p.screenshot({ path: shot + '_card.png' });
  await p.click('#rdr0 .xc:nth-child(2)'); await p.waitForTimeout(200);
  const C2 = await p.evaluate(() => ({ n: document.querySelectorAll('#xdt .rdk').length, tot: (document.querySelector('#rdr0 .rdk-tot b') || {}).innerText, wr: document.querySelectorAll('#rdr0 .rdk-w .r').length, go: document.querySelector('#rdr0 .rdk-q').innerText }));
  ok(C2.n === 1 && C2.tot === '62' && C2.wr === 1 && /🎯/.test(C2.go), '點 另 一次 ＝ 換 卡（62 分、1 個 字 要 再 練、有 🎯）：' + JSON.stringify([C2.n, C2.tot, C2.wr]), E);
  await p.click('[data-xdc]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.getElementById('xdt').classList.contains('on')), '✕ 關閉', E);
  await p.click('.rdst[data-rdp="30402"]'); await p.waitForTimeout(150); await p.click('#rdr3 .xc'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => { const k = document.querySelector('#rdr3 .rdk'); return !!k && /舊 的 紀錄/.test(k.innerText) && /85/.test(k.querySelector('.rdk-tot b').innerText) && document.querySelectorAll('#xdt .rdr .xc').length === 25; }), '舊 紀錄：25 句 都 看得到、卡 寫「舊 的 紀錄」不 當掉', E);
  await p.click('[data-xdc]');
  await p.click('[data-xaw]'); await p.waitForTimeout(150);
  const LB = await p.evaluate(() => document.querySelector('#xlb').innerText.replace(/\s+/g, ' '));
  ok(/第 1 名 304 ?02.*⭐ 85 分.*25／25 句/.test(LB) && /第 2 名 304 ?01.*⭐ 6 分.*2／25 句/.test(LB) && /整篇 分數/.test(LB), '排行榜：整篇 分數（02 85 分 第 1、01 6 分 第 2）：' + LB.slice(0, 260), E);
  await p.click('[data-xgo]'); await p.waitForTimeout(500);
  ok(await p.evaluate(() => document.querySelector('#honov').classList.contains('on')), '🎉 頒獎 典禮 打得開', E);
  await p.evaluate(() => { document.querySelector('#honov').classList.remove('on'); try { clearTimeout(HN.tm); } catch (e) {} });
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '整頁 左右 超出', E);
  await ctx.close(); return E.map(x => vp.join('x') + ' ' + x); }
(async () => { const sv = await serve(), br = await chromium.launch(); let F = []; const SH = process.argv[2];
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) F = F.concat(await run(br, vp, SH ? SH + vp[0] : null));
  await br.close(); sv.close(); F.forEach(x => console.log('✘ ' + x)); console.log('score/_verify_124r.js：' + n + ' 項，' + F.length + ' 失敗'); process.exit(F.length ? 1 : 0); })();
