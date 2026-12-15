/* live/_verify_119.js — 第一百一十九次：進步 之星 最近 3 次 存 雲端（換 電腦 一樣）＋ prog.html 8 幕 秒懂 動畫。假 Firebase，絕對 不 連 真的。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = ''; const PW = 'pw-verify';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
const FDB = {}; const seg = p => p.replace(/^\/+|\.json$/g, '').split('/').filter(Boolean);
function dget(p) { let o = FDB; for (const k of seg(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; }
function dset(p, v, patch) { const S = seg(p); let o = FDB; for (let i = 0; i < S.length - 1; i++) { if (typeof o[S[i]] !== 'object' || o[S[i]] === null) o[S[i]] = {}; o = o[S[i]]; } const k = S[S.length - 1];
  if (patch && typeof o[k] === 'object' && o[k]) Object.assign(o[k], v); else if (v === null) delete o[k]; else o[k] = v; }
async function hostPage(br, vp) { for (const k in FDB) delete FDB[k];
  const { make } = require('../score/_gas_stub.js'), G = make({ TEACHER_PW: PW });
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想 連 真的：' + r.request().url().slice(0, 60)); r.abort(); });
  await ctx.addInitScript(() => { window.__SCNOJIT = 1; window.__AWDFAST = 1; window.__GROWFAST = 1;
    Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true });
    Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {}, configurable: true });
    HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 30); return Promise.resolve(); }; });
  await ctx.route(/fake\.test/, async r => { const u = new URL(r.request().url()), m = r.request().method(); let b = null;
    if (m === 'GET') b = dget(u.pathname); else { const v = m === 'DELETE' ? null : JSON.parse(r.request().postData() || 'null'); dset(u.pathname, v, m === 'PATCH'); b = v; }
    await r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }); });
  await ctx.route('https://script.test/exec**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const h = await ctx.newPage(), errs = []; h.on('pageerror', e => errs.push(e.message));
  await h.goto(HTTP + '/live/host.html'); await h.waitForTimeout(400); await h.fill('#pw', PW); await h.click('#pwgo'); await h.waitForTimeout(500);
  return { ctx, h, errs }; }

const PGX = require('./_prog_page.js');
async function cloud(br) { const tag = '雲端 紀錄', { ctx, h, errs } = await hostPage(br, [1920, 1080]);
  await h.evaluate(() => { H.code = '0304'; CRFHC = null; CRFH = {}; CRS.cfg = { t: 555, set: 'x25' }; CRS.hsv = 0;
    localStorage.setItem('crh_x25_30401', JSON.stringify([{ t: 1, s: 60 }, { t: 2, s: 70 }, { t: 3, s: 80 }]));
    CRS.crp = { '30401': { t: 555, n: 10, ok: 9, s: 85 } }; crHSave(CRS.cfg); });
  await h.waitForTimeout(800);
  const c = dget('/rooms/0304/crh/x25_30401');
  ok(Array.isArray(c) && c.length === 4 && c[3].s === 85, tag + ' 雲端 沒有 寫 進去 ' + JSON.stringify(c));
  /* 換 一台 電腦：清掉 localStorage 再 從 雲端 拿 */
  const r = await h.evaluate(() => new Promise(res => { localStorage.clear(); CRFHC = null; CRFH = {};
    crHFetch('0304', () => { const L = [{ id: '30401', s: 95 }]; const c = { t: 999, set: 'x25' }; crHB(c, L); res({ h: crHL('crh_x25_30401').length, b0: L[0].b0 }); }); }));
  ok(r.h === 4, tag + ' 換 電腦 拿不到 雲端 紀錄 ' + JSON.stringify(r));
  ok(Math.round(r.b0) === Math.round((70 + 80 + 85) / 3), tag + ' 換 電腦 最近 3 次 平均 不對 ' + JSON.stringify(r));
  /* 經典 搶答 也 寫 雲端 */
  await h.evaluate(() => { localStorage.setItem('crh_lv_30402', JSON.stringify([{ t: 7, s: 50 }])); crHPut(H.code, 'crh_lv_30402', crHMerge('crh_lv_30402')); });
  await h.waitForTimeout(500); ok(Array.isArray(dget('/rooms/0304/crh/lv_30402')), tag + ' 經典 搶答 沒有 寫 雲端');
  /* 進步 排行榜 有〔❓ 怎麼 算〕 */
  ok(/prog\.html/.test(await h.evaluate(() => document.documentElement.innerHTML)), tag + ' 沒有 prog.html 連結');
  ok(!errs.length, tag + ' 程式 錯誤 ' + errs.slice(0, 2).join('｜')); await ctx.close(); }
async function prog(br, vp) { const tag = 'prog ' + vp.join('×'); const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(() => { window.__PGFAST = 1; }); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(HTTP + '/live/prog.html'); await p.waitForTimeout(300);
  const ex = await p.evaluate(() => window.__PG.EX); ok(ex.A === 70 && ex.D === 15 && ex.BOTH === 10, tag + ' 例子 數字 不對 ' + JSON.stringify(ex));
  ok(ex.A === PGX.A && ex.BOTH === PGX.BOTH, tag + ' 例子 跟 程式 不一樣');
  const nS = await p.evaluate(() => window.__PG.S.length); ok(nS === 8, tag + ' 不是 8 幕 ' + nS);
  for (let k = 0; k < nS; k++) { await p.evaluate(k => { i = k; P = 1; draw(); }, k); await p.waitForTimeout(2600);
    const m = await p.evaluate(() => { const st = document.getElementById('st'), bar = document.getElementById('bar').getBoundingClientRect();
      const out = [].filter.call(st.querySelectorAll('*'), e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1 || r.bottom > bar.top + 2); }).map(e => e.tagName + ':' + e.textContent.slice(0, 15));
      const fs = Math.min.apply(null, [].map.call(st.querySelectorAll('*'), e => e.childNodes.length && [].some.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim()) ? parseFloat(getComputedStyle(e).fontSize) : 99));
      const bt = Math.min.apply(null, [].map.call(document.querySelectorAll('#bar button'), b => b.getBoundingClientRect().height)); return { out, fs, bt }; });
    ok(!m.out.length, tag + ' 第 ' + (k + 1) + ' 幕 超出 ' + m.out.slice(0, 3).join('｜')); ok(m.fs >= 22, tag + ' 第 ' + (k + 1) + ' 幕 字 太 小 ' + m.fs); ok(m.bt >= 56, tag + ' 按鈕 太 小 ' + m.bt); }
  /* 暫停 以後 不 換 幕 */
  await p.evaluate(() => { i = 0; P = 0; document.getElementById('pp').textContent = '⏸ 暫停'; draw(); }); await p.click('#pp'); await p.waitForTimeout(900);
  ok(await p.evaluate(() => i) === 0, tag + ' 暫停 了 還 換 幕');
  await p.click('#pp'); await p.waitForTimeout(900); ok(await p.evaluate(() => i) > 0, tag + ' 繼續 以後 不 換 幕');
  ok(!errs.length, tag + ' 程式 錯誤 ' + errs.join('｜')); await ctx.close(); }
(async () => { const srv = await serve(), br = await chromium.launch();
  await cloud(br); for (const vp of [[1920, 1080], [1024, 768], [820, 1180]]) await prog(br, vp);
  await br.close(); srv.close(); E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第一百一十九次 進步 之星 雲端＋prog：' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0); })();
