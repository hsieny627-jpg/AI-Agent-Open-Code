/* live/_verify_73.js — 2026-12-06 第七十三次 第 5 點：② 哪一種 遊戲 ＝ 🔎 搜尋＋6 個 資料夾；📗 第三、四課 25 題 闖關（l34）在 現場任務。只印失敗項和一行總結。
 *   node live/_verify_73.js
 * 假 的 Firebase（https://fake.test，記憶體 裡 的 JSON）、假 的 成績系統（script.test）；絕對 不 連 真的。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const { make } = require('../score/_gas_stub.js'), PW = 'pw-verify', URL0 = 'https://script.test/exec';
function serve() { return new Promise(ok => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; ok(s); }); }); }
/* 假 Firebase：GET／PUT／PATCH／DELETE 路徑 ＝ JSON 樹 */
const DB = {}; const seg = p => p.replace(/^\/+|\.json$/g, '').split('/').filter(Boolean);
function dget(p) { let o = DB; for (const k of seg(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; }
function dset(p, v, patch) { const S = seg(p); let o = DB; for (let i = 0; i < S.length - 1; i++) { if (typeof o[S[i]] !== 'object' || o[S[i]] === null) o[S[i]] = {}; o = o[S[i]]; } const k = S[S.length - 1];
  if (patch && typeof o[k] === 'object' && o[k]) Object.assign(o[k], v); else if (v === null) delete o[k]; else o[k] = v; }
const POSTS = [];
async function ctxOf(br, vp, G) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想 連 真的：' + r.request().url().slice(0, 50)); r.abort(); });
  await ctx.addInitScript(u => { window.__SCNOJIT = 1; window.__NOTUT = 1; window.__NOUNLOCK = 1; window.__NODFXI = 1; window.__NOSNH = 1;   /* 第四十二次：寶箱 說明、貪吃蛇 怎麼玩 在 _verify_42.js 量 */ window.__NOWB = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {}, configurable: true });
    window.__NOGO = 1; window.__FDREAL = 1; window.__NORVA = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 40); return Promise.resolve(); }; }, URL0);
  await ctx.route(/fake\.test/, async r => { const u = new URL(r.request().url()), m = r.request().method(); let b = null;
    if (m === 'GET') b = dget(u.pathname); else { const v = m === 'DELETE' ? null : JSON.parse(r.request().postData() || 'null'); dset(u.pathname, v, m === 'PATCH'); b = v; }
    await r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }); });
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); if (r.request().method() === 'POST') POSTS.push(r.request().postData());
    const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q); await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  return ctx; }
async function stuPage(ctx, url, id) { id = id || '30401'; const p = await ctx.newPage(); p.on('pageerror', e => E.push('平板 JS：' + e.message));
  await p.addInitScript(id => { localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id.charAt(0), '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); try { sessionStorage.setItem('lv_intro', id); } catch (e) { } }, id);
  await p.goto(url); return p; }

const VP73 = process.env.VP ? [process.env.VP.split('x').map(Number)] : null;
(async () => { const srv = await serve(), br = await chromium.launch();
  for (const vp of VP73 || [[1920, 1080], [1024, 768]]) { const tag = vp.join('×'); for (const k in DB) delete DB[k];
    const G = make({ TEACHER_PW: PW }), ctx = await ctxOf(br, vp, G);
    const h = await ctx.newPage(); h.on('pageerror', e => E.push(tag + ' 大螢幕 JS：' + e.message));
    await h.goto(HTTP + '/live/host.html'); await h.waitForTimeout(400); await h.fill('#pw', PW); await h.click('#pwgo'); await h.waitForTimeout(500);
    /* ① 沒 選 班：7 個 資料夾（第一百一十次 加 🏅 比賽 練習）、沒有 ③ 題目 */
    n++; const a = await h.evaluate(() => ({ f: [].filter.call(document.querySelectorAll('[data-fdo]'), b => b.getAttribute('data-fdo') !== 'n')/* 🎄 聖誕卡片（到 2026-12-31）在 xmas/_verify_e.js 量 */.map(b => b.textContent), q: !!document.querySelector('#fdq'), s3: /3 題目/.test(document.querySelector('#hset').textContent) }));
    if (a.f.length !== 8 || !/比賽/.test(a.f[6]) || !/希望 力量/.test(a.f[7]) || !a.q || a.s3 || !/第一、二課/.test(a.f[0]) || !/第三、四課/.test(a.f[1]) || !/字母/.test(a.f[2]) || !/拼音/.test(a.f[3]) || !/對戰/.test(a.f[4]) || !/搶答/.test(a.f[5])) E.push(tag + ' 資料夾 ' + JSON.stringify(a));
    /* 字 夠 大、不 超出 */
    n++; const sz = await h.evaluate(() => [].filter.call(document.querySelectorAll('.fdc'), b => { const r = b.getBoundingClientRect(), t = b.querySelector('b').getBoundingClientRect(); return r.height < 90 || parseFloat(getComputedStyle(b.querySelector('b')).fontSize) < 24 || t.right > r.right + 1 || b.scrollWidth > b.clientWidth + 1; }).length);
    if (sz) E.push(tag + ' 資料夾 卡 太小 或 字 超出 ' + sz);
    for (const cls of ['304', '402']) { const g = cls.charAt(0);
      await h.click('[data-sc="' + cls + '"]'); await h.waitForTimeout(200);
      /* 每 一個 資料夾 打開 ＝ 對 的 任務 */
      /* 第一百一十七次：第三、四課 資料夾 多〔🧱 第三課 基本〕*/ const want = { m: g === '3' ? ['g3m', 'c1', 'c2', 'c3', 'x25', 'x50', 'n25', 'n50'] : ['mt', 'x25', 'x50', 'n25', 'n50'], f: g === '3' ? ['f2g', 'se', 'l34', 'l3b', 'f25', 'f2a', 'f2b', 'f2c', 'f2d', 'f2e', 'f2r'] : ['f2g', 'se', 'l34', 'l3b', 'f25', 'f2a', 'f2b', 'f2c', 'f2d', 'f2e', 'f2r'], l: g === '3' ? ['g25', 'lw', 'la', 'lf', 'az', 'snd'] : ['g25', 'az', 'snd'], p: ['h4', 'go', 'pm', 'c25'], v: ['vs'] };
      for (const k of Object.keys(want)) { await h.click('[data-fdo="' + k + '"]'); await h.waitForTimeout(120);
        n++; const got = await h.evaluate(() => [].map.call(document.querySelectorAll('#fdpan [data-crt]'), b => b.getAttribute('data-crt')));
        if (got.slice().sort().join() !== want[k].slice().sort().join()) E.push(tag + ' ' + cls + ' 資料夾 ' + k + ' ' + got.join()); }
      /* 2026-12-19 第一百三十次：四年級 的 班〔🐾 四年級 Review 2〕資料夾 最 上面 ＝〔🙋 一人〕〔👥 兩人〕，存 rooms/9000/r2mode/班（三年級 的 班 沒有 這 個 資料夾）*/
      if (g === '4') { await h.click('[data-fdo="r"]'); await h.waitForTimeout(500);
        n++; const r0 = await h.evaluate(() => ({ t: (document.querySelector('#r2mst') || {}).textContent || '', b: [].map.call(document.querySelectorAll('[data-r2m]'), x => { const r = x.getBoundingClientRect(); return [x.getAttribute('data-r2m'), x.classList.contains('on'), r.height, r.right <= innerWidth + 1, parseFloat(getComputedStyle(x.querySelector('b')).fontSize)]; }) }));
        if (r0.b.length !== 2 || r0.b.some(x => x[1] || x[2] < 56 || !x[3] || x[4] < 20) || !/還沒 設定/.test(r0.t) || r0.t.indexOf(cls) < 0) E.push(tag + ' ' + cls + ' Review 2 一人／兩人 按鈕 ' + JSON.stringify(r0));
        await h.click('[data-r2m="2"]'); await h.waitForTimeout(500);
        n++; const r1 = await h.evaluate(() => ({ t: document.querySelector('#r2mst').textContent, on: [].map.call(document.querySelectorAll('[data-r2m].on'), x => x.getAttribute('data-r2m')).join() }));
        if (dget('rooms/9000/r2mode/' + cls) !== '2' || r1.on !== '2' || !/兩人 一台 平板/.test(r1.t)) E.push(tag + ' ' + cls + ' 按〔兩人〕沒有 存 ' + JSON.stringify([dget('rooms/9000/r2mode/' + cls), r1]));
      } else { n++; if (await h.evaluate(() => !!document.querySelector('[data-fdo="r"]'))) E.push(tag + ' ' + cls + ' 三年級 不 應該 有 Review 2 資料夾'); }
      await h.click('[data-fdo="c"]'); await h.waitForTimeout(120);
      n++; const c = await h.evaluate(() => ({ sk: document.querySelectorAll('#fdpan [data-sk]').length, s3: /3 題目/.test(document.querySelector('#hset').textContent), mk: !!document.querySelector('#mk') }));
      if (c.sk !== 11 || !c.s3 || !c.mk) E.push(tag + ' 全班 搶答 資料夾 ' + JSON.stringify(c));
      /* 搜尋 */
      for (const [q, need] of [['期末', 'f25'], ['字母', 'g25'], ['對戰', 'vs'], ['拼音', 'pm'], ['第三', 'l34'], ['句型', 'se']]) { await h.fill('#fdq', q); await h.waitForTimeout(80);
        n++; const r = await h.evaluate(() => ({ ids: [].map.call(document.querySelectorAll('#fdres [data-crt]'), b => b.getAttribute('data-crt')), pan: document.querySelector('#fdpan').hidden }));
        if (r.ids.indexOf(need) < 0 || !r.pan) E.push(tag + ' ' + cls + ' 搜尋「' + q + '」' + JSON.stringify(r)); }
      await h.fill('#fdq', 'zzz'); await h.waitForTimeout(60); n++; if (!/找不到/.test(await h.textContent('#fdres'))) E.push(tag + ' 搜尋 找不到 沒有 說');
      await h.fill('#fdq', '搶答'); await h.waitForTimeout(60); n++; if (!(await h.$('#fdres [data-sk]'))) E.push(tag + ' 搜尋 找不到 全班 搶答 遊戲');
      await h.fill('#fdq', ''); await h.waitForTimeout(60);
      /* 2026-12-10 第一百零三次 ⑤：四年級〔🧩 句子 的 秘密〕＝ 12 個 遊戲（第一百零四次 三年級 也 有、多 🏁 25 題 闖關）、點 一個 ＝ 亮 */
      if (0) { /* 2026-12-13 第一百一十四次：Review 2 先 隱藏 ➜ 句子 的 秘密 拿掉，這 一段 先 不 量 */ await h.click('[data-fdo="f"]'); await h.waitForTimeout(100); await h.click('[data-crt="r2s"]'); await h.waitForTimeout(250);
        n++; const r2 = await h.evaluate(() => { const L = document.querySelectorAll('[data-r2k]'); const sm = [].filter.call(L, b => b.getBoundingClientRect().height < 56 || b.getBoundingClientRect().right > innerWidth + 1).length; const b3 = document.querySelector('[data-r2k="3"]'); if (b3) b3.click(); return { n: L.length, on: (document.querySelector('[data-r2k].on') || {}).getAttribute ? document.querySelector('[data-r2k].on').getAttribute('data-r2k') : '', min: (document.querySelector('[data-crmin].on') || {}).textContent, small: sm }; });
        if (r2.n !== 12 || r2.on !== '3' || !/8 分鐘/.test(r2.min || '') || r2.small) E.push(tag + ' 句子 的 秘密 設定 ' + JSON.stringify(r2));
        await h.evaluate(() => { FDS.o = ''; scr('hset'); if (typeof crDraw === 'function') crDraw(); }); await h.waitForTimeout(200); }
      /* 點 任務 ＝ 直接 進 設定；兩個 25 題 闖關：📗 第三、四課、✍️ 期末句型（2026-12-27 第一百五十次）*/
      for (const T of [{ st: 'l34', dir: 'l34', nm: '第三、四課', re: /第三、四課/, on: /第三、四課 25 題/, min: /12 分鐘/ }, { st: 'se', dir: 'sent', nm: '期末句型', re: /期末/, on: /期末句型 25 題/, min: /15 分鐘/ }]) {
      if (T.st === 'se' && vp[0] === 1920) { await h.click('[data-sc="' + cls + '"]'); await h.waitForTimeout(200); }
      await h.evaluate(st => { const b = document.querySelector('[data-crt="' + st + '"]'); if (!b || !b.getBoundingClientRect().height) document.querySelector('[data-fdo="f"]').click(); }, T.st); await h.waitForTimeout(150); await h.click('[data-crt="' + T.st + '"]'); await h.waitForTimeout(300);
      n++; const d = await h.evaluate(() => ({ scr: H.scr, h1: document.querySelector('#hcr h1').textContent, on: (document.querySelector('[data-crs].on') || {}).textContent, m: (document.querySelector('[data-crmin].on') || {}).textContent, ses: [].map.call(document.querySelectorAll('[data-ses]'), b => { const r = b.getBoundingClientRect(); return [b.getAttribute('data-ses'), b.classList.contains('on'), r.height >= 56 && r.right <= innerWidth + 1]; }) }));
      if (T.st === 'se') { n++; if (d.ses.length !== 2 || d.ses.filter(x => x[1]).length !== 1 || d.ses.some(x => !x[2]) || (cls === '304' && !d.ses[0][1])/* 一打開 ＝ 選句子 */) E.push(tag + ' ' + cls + ' 期末句型 說的題 兩顆按鈕 ' + JSON.stringify(d.ses)); await h.click('[data-ses="b"]'); await h.waitForTimeout(150); if (process.env.SHOT) await h.screenshot({ path: process.env.SHOT + '/hostse_' + vp[0] + '_' + cls + '.jpg', type: 'jpeg', quality: 75 }); }
      if (d.scr !== 'hcr' || !T.re.test(d.h1) || !T.on.test(d.on || '') || !T.min.test(d.m || '')) E.push(tag + ' ' + cls + ' 點 任務 ' + JSON.stringify(d));
      /* 開始 ➜ 平板 跳 過去、開始 25 題、答 一題 ➜ crp、結束 ➜ 送 成績 */
      if (vp[0] === 1920) {
        await h.click('#crstart'); await h.waitForTimeout(600);
        const room = '0' + cls, cr = dget('rooms/' + room + '/cr'); n++; if (!cr || cr.on !== 1 || cr.set !== T.st || (T.st === 'se' && cr.sp !== 'b')) E.push(tag + ' ' + cls + ' 開始 Firebase ' + JSON.stringify(cr).slice(0, 120));
        const sid = cls + '01', s = await stuPage(ctx, HTTP + '/live/index.html', sid);
        await s.waitForURL(new RegExp('g' + g + T.dir + '/index\\.html\\?live=' + room), { timeout: 12000 }).catch(() => {});
        n++; if (!new RegExp('g' + g + T.dir + '/index\\.html\\?live=' + room).test(s.url())) E.push(tag + ' ' + cls + ' 平板 沒有 跳到 ' + T.nm + ' ' + s.url());
        await s.evaluate(() => { window.__L34FAST = 1; });
        await s.waitForFunction(() => window.__L34 && __L34.g && __L34.g.Q && __L34.g.live, null, { timeout: 12000 }).catch(() => {});
        n++; const g0 = await s.evaluate(() => ({ live: __L34.g && __L34.g.live, n: __L34.g && __L34.g.Q && __L34.g.Q.length, on: document.querySelector('#game').classList.contains('on') }));
        if (!g0.live || g0.n !== 25 || !g0.on) E.push(tag + ' ' + cls + ' 平板 沒有 開始 25 題 ' + JSON.stringify(g0));
        await s.waitForFunction(() => __L34.g && __L34.g.k >= 0 && document.querySelector('#game').classList.contains('on'), null, { timeout: 9000 }).catch(() => E.push(tag + ' ' + cls + ' ' + T.nm + ' 第 1 題沒有出來')); await s.waitForTimeout(300);
        await s.evaluate(() => __L34.answer(0)); await s.waitForTimeout(900);
        n++; const p = dget('rooms/' + room + '/crp/' + sid); if (!p || p.n !== 1 || p.ok !== 1 || p.g !== T.st || p.t !== cr.t) E.push(tag + ' ' + cls + ' 答 一題 沒有 寫 crp ' + JSON.stringify(p));
        const before = POSTS.length; await h.click('#crend'); await h.waitForTimeout(400); if (await h.$('#crend')) { await h.click('#crend').catch(() => {}); }
        await s.waitForTimeout(3500);
        n++; const sent = POSTS.slice(before).join('|'); if (!new RegExp('g' + g + 'gm_' + T.st + '-x25').test(sent)) E.push(tag + ' ' + cls + ' 結束 沒有 送 成績 ' + sent.slice(0, 160));
        if (T.st === 'se') { n++; if (await s.evaluate(() => window.SPKMODE) !== '') E.push(tag + ' ' + cls + ' 期末句型 選了真的錄音，平板不是錄音'); }
        n++; const t = await s.evaluate(() => document.querySelector('#lmsg').textContent); if (!/結束|時間 到/.test(t)) E.push(tag + ' ' + cls + ' 平板 結束 沒有 說 ' + t.slice(0, 60));
        await s.close(); await h.goto(HTTP + '/live/host.html'); await h.waitForTimeout(400); if (await h.$('#pw')) { await h.fill('#pw', PW).catch(() => {}); await h.click('#pwgo').catch(() => {}); await h.waitForTimeout(400); }
      } else { await h.click('#crback'); await h.waitForTimeout(150); }
      }
      /* 2026-12-24 第一百四十六次：🤖 從 CVC 到 課本單字（set go）：選 一個 ➜ 開始 ➜ 平板 跳到 phonics/go.html ➜ 答 3 題 ➜ 排行榜 ➜ 結束 ➜ 送 成績 */
      if (vp[0] === 1920) { await h.click('[data-sc="' + cls + '"]'); await h.waitForTimeout(200); } await h.evaluate(() => { const b = document.querySelector('[data-crt="go"]'); if (!b || !b.getBoundingClientRect().height) document.querySelector('[data-fdo="p"]').click(); }); await h.waitForTimeout(150); await h.click('[data-crt="go"]', { timeout: 5000 }); await h.waitForTimeout(300);
      n++; const gd = await h.evaluate(() => { const L = document.querySelectorAll('[data-gok]'), on = (document.querySelector('[data-gok].on') || {}).textContent, m = (document.querySelector('[data-crmin].on') || {}).textContent, sm = [].filter.call(L, b => { const r = b.getBoundingClientRect(); return r.height < 56 || r.right > innerWidth + 1; }).length; return { n: L.length, on, m, sm }; });
      if (gd.n !== 4 || gd.on.indexOf(g === '4' ? '四年級' : '三年級') < 0 || !/12 分鐘/.test(gd.m) || gd.sm) E.push(tag + ' ' + cls + ' 🤖 設定 ' + JSON.stringify(gd));
      if (process.env.SHOT) await h.screenshot({ path: process.env.SHOT + '/hostgo_' + vp[0] + '_' + cls + '.jpg', type: 'jpeg', quality: 75 });
      if (vp[0] === 1920) { await h.click('[data-gok="l1"]'); await h.waitForTimeout(150); n++; if (!/5 分鐘/.test(await h.textContent('[data-crmin].on'))) E.push(tag + ' ' + cls + ' 🤖 結構 基礎 預設 5 分鐘'); await h.click('#crstart'); await h.waitForTimeout(600);
        const room = '0' + cls, cr = dget('rooms/' + room + '/cr'); n++; if (!cr || cr.on !== 1 || cr.set !== 'go' || cr.pk !== 'l1' || cr.d !== 300000) E.push(tag + ' ' + cls + ' 🤖 開始 ' + JSON.stringify(cr).slice(0, 140));
        const sid = cls + '02', s = await stuPage(ctx, HTTP + '/none.txt', sid); await s.addInitScript(() => { window.__PHFAST = 1; window.__NO3D = 1; }); await s.goto(HTTP + '/live/index.html');
        await s.waitForURL(new RegExp('phonics/go\\.html\\?live=' + room), { timeout: 12000 }).catch(() => {}); n++; if (!/phonics\/go\.html/.test(s.url())) E.push(tag + ' ' + cls + ' 🤖 平板 沒有 跳 過去 ' + s.url());
        await s.waitForSelector('#gg', { timeout: 12000 }).catch(() => {}); await s.click('#gg', { force: true }).catch(() => {}); for (let k = 0; k < 3; k++) { await s.waitForFunction(k => window.GO && GO.G && GO.G.i === k && !GO.G.lock && GO.G.cur && GO.G.cur.hk, k, { timeout: 12000 }).catch(() => {}); await s.evaluate(() => GO.G.cur.hk.ok()); await s.waitForTimeout(150); }
        await s.waitForTimeout(700); n++; const p = dget('rooms/' + room + '/crp/' + sid); if (!p || p.n !== 3 || p.ok !== 3 || p.g !== 'go' || p.t !== cr.t) E.push(tag + ' ' + cls + ' 🤖 crp ' + JSON.stringify(p));
        const before = POSTS.length; await h.click('#crend'); await h.waitForTimeout(400); if (await h.$('#crend')) { await h.click('#crend').catch(() => {}); } await s.waitForTimeout(3500);
        n++; const sent = POSTS.slice(before).join('|'); if (!new RegExp('g' + g + 'gm_ph-gl1').test(sent)) E.push(tag + ' ' + cls + ' 🤖 結束 沒有 送 成績 ' + sent.slice(0, 160));
        await s.close(); await h.goto(HTTP + '/live/host.html'); await h.waitForTimeout(400); if (await h.$('#pw')) { await h.fill('#pw', PW).catch(() => {}); await h.click('#pwgo').catch(() => {}); await h.waitForTimeout(400); }
      } else { await h.click('#crback'); await h.waitForTimeout(150); }
    }
    await ctx.close(); }
  await br.close(); srv.close();
  E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第七十三次 現場任務 資料夾＋第三、四課 25 題：' + n + ' 項，失敗 ' + E.length);
  process.exit(E.length ? 1 : 0); })();
