/* 第一百一十四次 老師 6：⚡ 現場任務 學習 遊戲 做完＋錯題 聽完 ➜ 本班 即時 排行榜＋〔🔁 再一次〕；沒有〔再 玩〕〔換 遊戲〕。
 * 假 資料庫（不 連 真的 Firebase）。map.html（拼音 地圖、字母 的 聲音 A～Z、階段 試煉）＋games.html（CVC 25 題）。三種 螢幕。 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'); let HTTP = '', n = 0; const E = []; const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
const T0 = Date.now(), CRP0 = { '30401': { n: 10, ok: 10, s: 100, gp: 900, t: 'T' }, '30402': { n: 10, ok: 7, s: 70, gp: 600, t: 'T' }, '30403': { n: 8, ok: 8, s: 100, gp: 700, t: 'T' }, '30499': { n: 5, ok: 5, s: 100, gp: 999, t: 1 } };
const CRP = JSON.parse(JSON.stringify(CRP0).replace(/"T"/g, String(T0)));
(async () => { const sv = await serve(), br = await chromium.launch();
  for (const vp of [[1024, 768], [768, 1024], [1920, 1080]]) { const tag = vp.join('×');
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
    await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort());
    await ctx.addInitScript(c => { window.__PHFAST = 1; window.__T0 = c.T0; c = c.C; window.__PHNOLOGIN = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true });
      window.__PHLIVE = { poll(p, ms, cb) { window.__POLL = cb; return () => {}; }, set(p, v) {}, get(p) { window.__GETP = p; return Promise.resolve(c); } }; }, { T0, C: CRP });
    const errs = [];
    /* 拼音 地圖 */
    { const p = await ctx.newPage(); p.on('pageerror', e => errs.push('map ' + e.message)); await p.goto(HTTP + '/phonics/map.html?live=0304#map'); await p.waitForTimeout(400);
      const r = await p.evaluate(async () => { window.__POLL({ on: 1, set: 'pm', t: window.__T0, pk: 'srB', d: 480000 }); await new Promise(r => setTimeout(r, 300));
        const g = window.__phStg.G(); if (!g) return { e: 'no G' }; g.res = [1, 1, 0]; g.ok = 2; g.Q = []; g.wrong = []; window.__phStg.end(); await new Promise(r => setTimeout(r, 2600));
        const w = document.getElementById('lbw'), b = document.getElementById('lbAgain'), bb = b && b.getBoundingClientRect();
        const txt = document.getElementById('game').innerText;
        const rows = w ? [].map.call(w.querySelectorAll('.lbr:not(.gap)'), x => x.innerText.replace(/\s+/g, ' ')) : [];
        return { lb: !!w, rows, again: !!document.getElementById('again'), back: !!document.getElementById('back'), hasOld: /再 玩|換 遊戲/.test(txt.replace(/再 玩 一次，挑戰/g, '')), b: bb && { h: bb.height, in: bb.bottom <= innerHeight + 1 && bb.right <= innerWidth + 1 && bb.left >= 0 }, getp: window.__GETP }; });
      ok(r.lb, tag + ' map 沒有 排行榜 ' + JSON.stringify(r)); ok(!r.again && !r.back && !r.hasOld, tag + ' map 還有〔再 玩〕〔換 遊戲〕');
      ok(r.getp === 'rooms/0304/crp', tag + ' map 讀 的 不是 本班 crp ' + r.getp);
      ok(r.rows && r.rows.length === 3 && / 1 號/.test(r.rows[0]) && / 3 號/.test(r.rows[1]) && / 2 號/.test(r.rows[2]), tag + ' map 名次 不對（只 算 這 一場、💯 → ✅ → ⭐）' + JSON.stringify(r.rows));
      ok(r.b && r.b.h >= 60, tag + ' map〔再一次〕太小／沒有');
      /* 按〔再一次〕＝ 同 一個 主題 立刻 第二次 */
      await p.evaluate(() => { const b = document.getElementById('lbAgain'); if (b) b.click(); }); await p.waitForTimeout(500);
      const r2 = await p.evaluate(() => { const g = window.__phStg.G(); return g && { k: g.k, live: g.live, pk: g.pk }; });
      ok(r2 && r2.k === 'srB' && r2.live === 1, tag + ' map〔再一次〕沒有 重新 開始 同 一個 ' + JSON.stringify(r2));
      ok(!(await p.$('#lbw')), tag + ' map 再一次 以後 排行榜 沒 收');
      await p.close(); }
    /* CVC 25 題 */
    { const p = await ctx.newPage(); p.on('pageerror', e => errs.push('games ' + e.message)); await p.goto(HTTP + '/phonics/games.html'); await p.waitForTimeout(400);
      const r = await p.evaluate(async () => { window.__pkcLive(1); window.__phC.start('c25', { gr: 3, g: { live: 1 } }); await new Promise(r => setTimeout(r, 300)); const g = window.__phC.G(); g.res = [1, 1]; g.ok = 2; g.wrong = []; g.Q = []; window.__phC.end(g); await new Promise(r => setTimeout(r, 2600));
        const w = document.getElementById('lbw'), b = document.getElementById('lbAgain'), bb = b && b.getBoundingClientRect(), txt = document.getElementById('game').innerText;
        return { lb: !!w, n: w ? w.querySelectorAll('.lbr').length : 0, old: !!document.querySelector('#game .end [data-go]') || !!document.querySelector('#game #back'), b: bb && bb.height }; });
      ok(r.lb, tag + ' c25 沒有 排行榜 ' + JSON.stringify(r)); ok(!r.old, tag + ' c25 還有〔再 玩 一次〕〔換 遊戲〕'); ok(r.b >= 60, tag + ' c25〔再一次〕太小');
      await p.evaluate(() => { const b = document.getElementById('lbAgain'); if (b) b.click(); }); await p.waitForTimeout(400); const r2 = await p.evaluate(() => { const G = window.__phC.G(); return G && { k: G.k, live: G.live }; }); ok(r2 && r2.k === 'c25' && r2.live === 1, tag + ' c25〔再一次〕沒有 重新 開始 ' + JSON.stringify(r2));
      await p.close(); }
    /* 不是 現場任務 ＝ 照舊〔再 玩〕〔換 遊戲〕 */
    { const p = await ctx.newPage(); await p.goto(HTTP + '/phonics/map.html#map'); await p.waitForTimeout(300);
      const r = await p.evaluate(async () => { window.__phStg.start('m', 0, false); await new Promise(r => setTimeout(r, 200)); const g = window.__phStg.G(); g.res = [1]; g.ok = 1; g.wrong = []; g.Q = []; window.__phStg.end(); await new Promise(r => setTimeout(r, 1200)); return { a: !!document.getElementById('again'), lb: !!document.getElementById('lbw') }; });
      ok(r.a && !r.lb, tag + ' 平常（不是 現場任務）被 改到 了 ' + JSON.stringify(r)); await p.close(); }
    errs.forEach(x => E.push(tag + ' JS 錯誤：' + x)); await ctx.close(); }
  await br.close(); sv.close(); E.forEach(x => console.log('✖ ' + x)); console.log('現場任務 排行榜＋再一次：' + n + ' 項，' + E.length + ' 失敗'); })();
