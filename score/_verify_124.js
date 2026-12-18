/* score/_verify_124.js — 2026-12-17 第一百二十四次（老師 1、4）：只印 失敗 項＋一行 總結。假伺服器 跑 真的 Code.gs。
 * ① 老師看板〔🏅 比賽 練習〕⌨️／✍️／🏆／🎤 ✕ 三、四年級 都 有 QR Code＋網址（跟 選 的 一樣）、〔📋 複製〕、〔🔍 放大〕、不 超出、字 ≧ 19
 * ② teacher/index.html?go=last&cls=304&t0=… ＝ 直接 打開 這一班 今天 最近 一次 現場任務 的 全班 視窗；點 一位 學生 ＝ 📊 秒懂 圖表（兩條 長條、每題 格子、一句 話）；
 *    還 沒有 成績 ＝「還 在 路上」不 當掉
 * ③ ⚡ 現場任務 大螢幕：結束（全班 搶答 hend／限時 任務 ended／時間 到 lastX）才 出現〔📊 這 個 遊戲 的 成績〕，網址 帶 班級、開始 時間；開始 新 的 一場 收起來；不 蓋 右下角 的 按鈕 */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-verify', now = Date.now();
let n = 0, fails = 0; const ok = (c, m, E) => { n++; if (!c) E.push(m); };
const Q = (k, all) => Array.from({ length: all }, (_, i) => [i < k ? 1 : 0, 0, 3 + i, 0, i < k ? .5 : 0, i]);
function seed(withLive) { const G = make({ TEACHER_PW: PW });
  for (let s = 1; s <= 3; s++) G.books['名單'].d.push(['304', s, '測試' + String(s).padStart(2, '0')]);
  const rec = (id, set, qs, t, src, u) => G.post({ a: 'rec', r: { id, set, name: '測試 遊戲', m: 'g', qs, raw: 1, src, dev: 'x', u, t, sec: 60 } });
  rec('30401', 'g3gm_spl-1', Q(18, 20), now - 3600000, 'home', 'a1');
  if (withLive) { rec('30401', 'g3gm_l34-x25', Q(9, 10), now - 120000, 'school', 'b1'); rec('30402', 'g3gm_l34-x25', Q(4, 10), now - 100000, 'school', 'b2'); rec('30403', 'g3gm_l34-x25', Q(7, 10), now - 90000, 'school', 'b3'); }
  return G; }
let HTTP = '';
function serve() { return new Promise(r0 => { const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r0(s); }); }); }
async function ctxOf(br, vp, G) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__GLFAST = 1; }, URL0);
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|script\.test)/, r => r.abort());
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  return ctx; }
const out = (w, E) => { if (E.length) { fails += E.length; console.log('✗ ' + w); E.forEach(x => console.log('   ' + x)); } };
async function tq(br, vp) { const E = [], ctx = await ctxOf(br, vp, seed(1)), p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message));
  await p.goto(HTTP + '/teacher/index.html'); await p.waitForTimeout(300); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(700);
  await p.evaluate(() => document.querySelector('#tabs button[data-t="x"]').click()); await p.waitForTimeout(250);
  for (const g of [3, 4]) for (const k of ['spl', 'splw', 'splm', 'rdc']) { await p.evaluate(a => { document.querySelector('[data-xg="' + a[0] + '"]').click(); document.querySelector('[data-xk="' + a[1] + '"]').click(); (document.querySelector('[data-xt="2"]') || { click() {} }).click(); /* 🎤 朗讀 沒有「第 幾 次」按鈕（一句 一筆，都 在 rdc-1）*/ }, [g, k]); await p.waitForTimeout(120);
    const r = await p.evaluate(() => { const q = document.querySelector('.xqr'), s = q && q.querySelector('.xqc svg'), u = q && q.querySelector('.xqu'), b = q && q.getBoundingClientRect(); return q ? { svg: !!s && s.querySelectorAll('path,rect').length > 0, u: u.textContent, fit: b.left >= 0 && b.right <= innerWidth + 1, fs: Math.min.apply(null, [].map.call(q.querySelectorAll('b,span,small,button,a'), e => parseFloat(getComputedStyle(e).fontSize))), bh: Math.min.apply(null, [].map.call(q.querySelectorAll('button,a'), e => e.getBoundingClientRect().height)), qw: q.querySelector('.xqc').getBoundingClientRect().width } : null; });
    const want = k === 'rdc' ? 'reading/s.html?g=' + g : 'spell/index.html?g=' + g + '&m=' + { spl: 'ty', splw: 'wr', splm: 'mk' }[k] + '&t=2';
    ok(r && r.svg, g + k + ' 有 QR', E); if (!r) continue;
    ok(r.u.indexOf(want) > 0 && /^http/.test(r.u), g + k + ' 網址 ' + r.u, E); ok(r.fit, g + k + ' 不 超出', E); ok(r.fs >= 19, g + k + ' 字 ' + r.fs, E); ok(r.bh >= 56, g + k + ' 按鈕 高 ' + r.bh, E); ok(r.qw >= 150, g + k + ' QR 寬 ' + r.qw, E);
    ok(fs.existsSync(path.join(ROOT, want.split('?')[0])), want + ' 檔案 在', E); }
  if (process.env.SHOT) { await p.evaluate(() => document.querySelector('.xqr').scrollIntoView()); await p.screenshot({ path: process.env.SHOT + 'qr_' + vp[0] + '.png' }); }
  await p.click('[data-xqz="1"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => { const o = document.getElementById('xqbig'), q = o.querySelector('.xqbq').getBoundingClientRect(); return o.classList.contains('on') && q.width >= Math.min(innerWidth, innerHeight) * .6 && q.bottom <= innerHeight && q.top >= 0; }), '放大 QR 全螢幕、不 切掉', E);
  await p.click('#xqbig'); ok(await p.evaluate(() => !document.getElementById('xqbig').classList.contains('on')), '點 一下 關閉', E);
  await p.evaluate(() => { navigator.clipboard = undefined; }).catch(() => {}); await p.click('button[data-xqcp]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => /複製/.test(document.querySelector('button[data-xqcp]').textContent)), '複製 按鈕 不 當掉', E);
  out('① 比賽 練習 QR ' + vp.join('×'), E); await ctx.close(); }
async function tgo(br, vp, live) { const E = [], ctx = await ctxOf(br, vp, seed(live)), p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message));
  await p.goto(HTTP + '/teacher/index.html?go=last&cls=304&t0=' + (now - 300000)); await p.waitForTimeout(300); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(900);
  if (!live) { ok(await p.evaluate(() => { const g = document.querySelector('.sGo'); return !!g && /還 在 路上/.test(g.textContent) && !document.getElementById('modal').classList.contains('on'); }), '沒有 成績 ＝「還 在 路上」', E); out('② 深層 連結（沒有 成績）' + vp.join('×'), E); await ctx.close(); return; }
  const r = await p.evaluate(() => { const m = document.getElementById('modal'), b = document.getElementById('mbox'); return { on: m.classList.contains('on'), t: b.innerText.replace(/\s+/g, ' ').slice(0, 300), rows: b.querySelectorAll('tr[data-sper]').length, tab: document.querySelector('#tabs button.on').getAttribute('data-t') }; });
  ok(r.on && r.rows === 3 && /三年四班|304/.test(r.t) && r.tab === 's', '直接 打開 全班 視窗（3 人）' + JSON.stringify(r).slice(0, 200), E);
  await p.click('tr[data-sper="30402"] td.l'); await p.waitForTimeout(250);
  if (process.env.SHOT) { await p.evaluate(() => document.querySelector('#sPerW').scrollIntoView()); await p.screenshot({ path: process.env.SHOT + 'per_' + vp[0] + '.png' }); }
  const c = await p.evaluate(() => { const w = document.querySelector('#sPerW .sPc'); if (!w) return null; const b = w.getBoundingClientRect(), bars = w.querySelectorAll('.sPb .t i'), q = w.querySelectorAll('.sPq span'); return { bars: bars.length, me: bars[0].style.width, cl: bars[1].style.width, q: q.length, ok: w.querySelectorAll('.sPq .ok').length, no: w.querySelectorAll('.sPq .no').length, say: document.querySelector('#sPerW .sPsay').textContent, fit: b.left >= 0 && b.right <= innerWidth + 1, fs: Math.min.apply(null, [].map.call(w.querySelectorAll('h4,.sPb b,.sPb span,.sPq span'), e => parseFloat(getComputedStyle(e).fontSize))) }; });
  ok(c && c.bars === 4 && c.q === 10 && c.ok === 4 && c.no === 6, '秒懂 圖表：4 條 長條、10 格（4 對 6 錯）' + JSON.stringify(c), E);
  if (c) { ok(parseFloat(c.me) > 0 && parseFloat(c.me) < parseFloat(c.cl), '這 位 的 長條 比 全班 平均 短 ' + c.me + ' ' + c.cl, E); ok(new RegExp('低 ' + Math.round(parseFloat(c.cl) - parseFloat(c.me)) + ' 分').test(c.say) && /第 3 高/.test(c.say), '一句 話 ' + c.say, E); ok(c.fit, '圖表 不 超出', E); ok(c.fs >= 19, '圖表 字 ' + c.fs, E); }
  await p.click('tr[data-sper="30402"] td.l'); await p.waitForTimeout(100); ok(await p.evaluate(() => !document.querySelector('#sPerW .sPc')), '再 點 一次 收起來', E);
  out('② 深層 連結＋秒懂 圖表 ' + vp.join('×'), E); await ctx.close(); }
async function thost(br, vp) { const E = [], ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const p = await ctx.newPage(); p.on('pageerror', x => E.push('JS 例外：' + x.message)); await p.goto(HTTP + '/live/host.html'); await p.waitForTimeout(700);
  const r = await p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), b = document.getElementById('tgo'), o = {}; o.h0 = b.hidden; H.cls = '409'; H.start = 123; H.scr = 'hq'; await w(800); o.run = b.hidden; H.scr = 'hend'; await w(800); o.end = b.hidden; o.u = b.getAttribute('href'); const R = b.getBoundingClientRect(); o.r = [R.left, R.top, R.right, R.bottom, innerWidth, innerHeight]; o.fs = parseFloat(getComputedStyle(b).fontSize);
    const g = document.getElementById('hgo'); if (g) { const G = g.getBoundingClientRect(); o.hit = G.width > 0 && !(G.right < R.left || G.left > R.right || G.bottom < R.top || G.top > R.bottom); }
    H.scr = 'hset'; await w(800); o.keep = b.hidden; CRS.cfg = { t: 777, on: 1 }; CRS.ended = 0; await w(800); o.crrun = b.hidden; CRS.lastX = CRS.cfg; await w(800); o.crtime = b.hidden; o.u2 = b.getAttribute('href'); CRS.cfg = { t: 888, on: 1 }; await w(800); o.crnew = b.hidden; CRS.ended = 1; await w(800); o.crend = b.hidden; o.u3 = b.getAttribute('href'); o.tg = b.target; return o; });
  ok(r.h0 && r.run, '一開始、作答 中 不 出現', E); ok(r.end === false && /go=last&cls=409&t0=123$/.test(r.u), '全班 搶答 結束 出現 ' + r.u, E); ok(r.keep === false, '回 設定 還 留著', E);
  ok(r.crrun === true, '限時 任務 開始 ＝ 收起來', E); ok(r.crtime === false && /t0=777$/.test(r.u2), '時間 到 出現 ' + r.u2, E); ok(r.crnew === true, '再 開 一場 ＝ 收起來', E); ok(r.crend === false && /t0=888$/.test(r.u3), '老師 按 結束 出現', E);
  ok(r.r[0] >= 0 && r.r[3] <= r.r[5] && r.r[2] <= r.r[4] && r.fs >= 22 && r.r[3] - r.r[1] >= 56, '按鈕 在 畫面 裡、字 大 ' + JSON.stringify(r.r) + r.fs, E); ok(!r.hit, '不 蓋 老師 的 下一步 按鈕', E); ok(r.tg === '_blank', '開 新 分頁', E);
  out('③ 大螢幕 按鈕 ' + vp.join('×'), E); await ctx.close(); }
(async () => { const srv = await serve(), br = await chromium.launch();
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) { await tq(br, vp); await tgo(br, vp, 1); await thost(br, vp); }
  await tgo(br, [1180, 820], 0);
  await br.close(); srv.close(); console.log(fails ? '❌ ' + fails + ' 項 失敗（共 ' + n + ' 項）' : '✅ 第一百二十四次 老師看板 QR＋深層 連結＋大螢幕 按鈕：' + n + ' 項 0 失敗'); process.exit(fails ? 1 : 0); })();
