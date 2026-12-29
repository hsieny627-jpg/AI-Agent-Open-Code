/* live/_verify_99.js — 2026-12-10 第九十九次 第 4 點：現場任務 每 一頁 左下角〔⬅ 前一頁〕〔後一頁 ➡〕〔🏠 回 設定 首頁〕＋⚔️ 🎮 玩法 寫 cfg.pm。只印失敗項和一行總結。
 *   假 的 Firebase（fake.test）、假 的 成績系統（script.test）；絕對 不 連 真的。 */
 
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = ''; const ok = (c, m) => { n++; if (!c) E.push(m); };
const { make } = require('../score/_gas_stub.js'), PW = 'pw-verify', URL0 = 'https://script.test/exec';
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
const DB = {}; const seg = p => p.replace(/^\/+|\.json$/g, '').split('/').filter(Boolean);
function dget(p) { let o = DB; for (const k of seg(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; }
function dset(p, v, patch) { const S = seg(p); let o = DB; for (let i = 0; i < S.length - 1; i++) { if (typeof o[S[i]] !== 'object' || o[S[i]] === null) o[S[i]] = {}; o = o[S[i]]; } const k = S[S.length - 1];
  if (patch && typeof o[k] === 'object' && o[k]) Object.assign(o[k], v); else if (v === null) delete o[k]; else o[k] = v; }
const inV = (b, vw, vh) => b && b.w > 0 && b.l >= -1 && b.t >= -1 && b.r <= vw + 1 && b.b <= vh + 1;
(async () => { const srv = await serve(), br = await chromium.launch();
  for (const vp of [[1920, 1080], [1024, 768]]) { const tag = vp.join('×'); for (const k in DB) delete DB[k];
    const G = make({ TEACHER_PW: PW }), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
    await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想 連 真的：' + r.request().url().slice(0, 50)); r.abort(); });
    await ctx.addInitScript(u => { window.__NOSNH = 1; window.__AWDFAST = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {} }); Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {}, configurable: true }); window.__CRPREVOK = 1; }, URL0);
    await ctx.route(/fake\.test/, async r => { const u = new URL(r.request().url()), m = r.request().method(); let b = null;
      if (m === 'GET') b = dget(u.pathname); else { const v = m === 'DELETE' ? null : JSON.parse(r.request().postData() || 'null'); dset(u.pathname, v, m === 'PATCH'); b = v; }
      await r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }); });
    await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q); await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
    const h = await ctx.newPage(); const errs = []; h.on('pageerror', e => errs.push(e.message));
    await h.goto(HTTP + '/live/host.html'); await h.waitForTimeout(400); await h.fill('#pw', PW); await h.click('#pwgo'); await h.waitForTimeout(500);
    const cover = async (w) => h.evaluate((w) => { const nb = document.getElementById('lvnav'); if (!nb || nb.hidden) return { vis: false, w };
      const R = [...nb.querySelectorAll('button')].map(b => b.getBoundingClientRect()), out = [];
      document.querySelectorAll('button, .crqr, #crqrw, .qrbox').forEach(e => { if (nb.contains(e) || !e.offsetParent) return; const r = e.getBoundingClientRect(); if (!r.width) return;
        if (R.some(q => q.left < r.right - 2 && q.right > r.left + 2 && q.top < r.bottom - 2 && q.bottom > r.top + 2)) out.push((e.id || e.className || e.tagName) + ':' + e.textContent.trim().slice(0, 12)); });
      const bs = [...nb.querySelectorAll('button')].map(b => ({ h: b.getBoundingClientRect().height, fs: parseFloat(getComputedStyle(b).fontSize), d: b.disabled, t: b.textContent }));
      const sh1 = document.documentElement.scrollHeight; nb.style.display = 'none'; const sh0 = document.documentElement.scrollHeight; nb.style.display = ''; const ov = H.scr === 'hcrr' && sh1 > sh0 + 2;   /* 只 管 是不是 這 一排 造成 的（進行 中 頁 本來 就 比 螢幕 高 一點 ＝ 舊 的，不 算 這次）*/
      return { vis: true, w, out, bs, scr: H.scr, ov }; }, w);
    const chk = async (w, want) => { const c = await cover(w); ok(c.vis === want, tag + ' ' + w + ' 前一頁 列 ' + (want ? '沒 出現' : '不該 出現') + ' ' + c.scr);
      if (want && c.vis) { ok(!c.out.length, tag + ' ' + w + ' 前一頁 列 蓋住 ' + c.out.slice(0, 3)); ok(!c.ov, tag + ' ' + w + ' 進行 中 畫面 被 擠出 螢幕'); ok(c.bs.length === 3 && c.bs.every(b => b.h >= 56 && b.fs >= 18), tag + ' ' + w + ' 按鈕 太小 ' + JSON.stringify(c.bs)); } return c; };
    await chk('設定 首頁', false);
    await h.click('[data-sc="304"]'); await h.waitForTimeout(200); await h.click('[data-crgo]'); await h.waitForTimeout(250);
    const s0 = await h.evaluate(() => H.scr); if (process.env.SHOT) await h.screenshot({ path: process.env.SHOT + '/hcr_' + vp[0] + '.png' }); await chk('選 任務 ' + s0, true);
    await h.click('#hnvP'); await h.waitForTimeout(200); ok(await h.evaluate(() => H.scr === 'hset'), tag + ' 前一頁 沒有 回 設定 首頁');
    await h.click('[data-crgo]'); await h.waitForTimeout(250);
    await h.click('[data-crs="vs"]').catch(() => E.push(tag + ' 沒有 ⚔️')); await h.waitForTimeout(200);
    const pmb = await h.$$eval('[data-vpm]', b => b.map(x => x.getAttribute('data-vpm'))); ok(pmb.join() === ',me,a3,dragon,tf,spot,train,balloon,auto'/* 2026-12-29：原本的四選一放第一個（老師訊息 121）、🆕 你就是主角放第二個 *//* 2026-12-27：🆕 3D 對戰放第一個，原本的都留著 */, tag + ' 玩法 按鈕 ' + pmb);
    await h.click('[data-vpm="spot"]'); await h.waitForTimeout(150); await chk('⚔️ 設定', true);
    await h.click('#crstart'); await h.waitForTimeout(900);
    ok((dget('rooms/0304/cr') || {}).pm === 'spot', tag + ' 開始 沒有 寫 cfg.pm ' + JSON.stringify(dget('rooms/0304/cr') || {}).slice(0, 80));
    ok(await h.evaluate(() => H.scr === 'hcrr'), tag + ' 沒有 開始'); await chk('⚔️ 進行 中', true); if (process.env.SHOT) await h.screenshot({ path: process.env.SHOT + '/hcrr_' + vp[0] + '.png' });
    await h.click('#hnvP'); await h.waitForTimeout(300);
    ok(await h.evaluate(() => H.scr === 'hcr'), tag + ' 進行 中 前一頁 沒有 回 這一套 設定'); ok((dget('rooms/0304/cr') || {}).on === 0, tag + ' 前一頁 沒有 先 結束 這一場');
    await h.click('#hnvP'); await h.waitForTimeout(200); const sp = await h.evaluate(() => H.scr);
    await h.click('#hnvN'); await h.waitForTimeout(200); ok(await h.evaluate(() => H.scr === 'hcr'), tag + ' 後一頁 沒有 回去（' + sp + '）');
    await h.click('#crstart'); await h.waitForTimeout(900); await h.click('#hnvH'); await h.waitForTimeout(300);
    ok(await h.evaluate(() => H.scr === 'hset'), tag + ' 回 設定 首頁 不對'); ok((dget('rooms/0304/cr') || {}).on === 0, tag + ' 回 設定 首頁 沒有 先 結束'); await chk('回 首頁 後', false);
    /* 經典 搶答：每 一頁 也 有 */
    const cl = await h.$('[data-qz], #hgo, [data-go="quiz"]'); if (cl) { await cl.click().catch(() => {}); await h.waitForTimeout(400); const s3 = await h.evaluate(() => H.scr); if (s3 !== 'hset') await chk('經典 ' + s3, true); }
    ok(!errs.length, tag + ' 錯誤 ' + errs.slice(0, 2).join('｜'));
    await ctx.close(); }
  await br.close(); srv.close(); E.slice(0, 30).forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
