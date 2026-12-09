/* phonics/_verify_93.js — 第九十三次 量測（只 印 失敗＋一行 總結）。node phonics/_verify_93.js
 * 老師：Gg、Cc 老師 錄音；ai／a_e／ay 用 舊 的；🧭 星門 羅盤 ① 單字 沒 聲音（insect…）② 羅盤 上方 不 可以 有 單字 圖 ③ hat 的 h ④ 錯題頁 點 單字 ＝ 唸 ⑤ 老師看板 錯題 分析 附 題目 聲音 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
const md5 = f => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
const ABC = require('./_abc.js'), AU = path.join(__dirname, 'au'), LI = path.join(ROOT, 'listen', '2026-12-09_P93');
/* 聲音 檔 */
ok(md5(path.join(AU, 's_g.mp3')) === md5(path.join(LI, 's_g.mp3')), 's_g 不是 老師 的 Gg');
ok(md5(path.join(AU, 's_k.mp3')) === md5(path.join(LI, 's_k.mp3')), 's_k 不是 老師 的 Cc');
ok(md5(path.join(AU, 's_ai.mp3')) === md5(path.join(ROOT, 'listen', '2026-12-07_P77', 'v76', 's_ai.mp3')), 's_ai 不是 舊 的');
ok(ABC.BY.c.au === 's_k' && ABC.BY.k.au === 's_k' && ABC.BY.g.au === 's_g', 'c／k／g 的 聲音 代號');
for (const w of ['hat', 'hot', 'hop']) ok(ABC.W.find(x => x.w === w).au === 'az_' + w && fs.existsSync(path.join(AU, 'az_' + w + '.mp3')), w + ' 沒有 用 新 的 h');
/* 老師：全部 聽辨 字首音 的 單字 都 要 有 聲音 ＝ 每 一個 音檔 真的 有 聲音（長度、音量）*/
const { spawnSync } = require('child_process');
for (const f of [...new Set(ABC.A.map(x => x.au).concat(ABC.W.map(w => w.au)))]) { const o = String(spawnSync('ffmpeg', ['-hide_banner', '-i', path.join(AU, f + '.mp3'), '-af', 'volumedetect', '-f', 'null', '-']).stderr || '');
  const mx = +((o.match(/max_volume: (-?[\d.]+)/) || [])[1]), du = (o.match(/Duration: 00:00:(\d+\.\d+)/) || [])[1];
  ok(mx > -24 && +du > 0.1, f + ' 聽不到（最大 音量 ' + mx + ' dB、長度 ' + du + ' 秒）'); }
/* 老師看板 */
const BK = require(path.join(ROOT, 'score', '_bank.js')), bk = k => (BK.SETS || BK)[k] || (BK.get && BK.get(k));
const T = fs.readFileSync(path.join(ROOT, 'teacher', 'index.html'), 'utf8');
ok(/play\(q\.al2/.test(T), '老師看板 lsn 沒有 唸 第 2 個 字');
for (const k of ['g3gm_ph-azp1b', 'g3gm_ph-azi1b', 'g4gm_ph-azs3a', 'g3gm_vs-phazp1b', 'g3gm_vs-phazi1b', 'g4gm_vs-phazs2a', 'g3gm_vs-phm2', 'g4gm_vs-phm6', 'g3gm_vs-phm8', 'g3gm_vs-phsv1b', 'g4gm_vs-phs5a']) {
  const re = new RegExp('"' + k + '":\\{"name":"[^"]*","qs":\\[\\{([^}]*)\\}'), m = T.match(re);
  ok(m && /"al":"\.\.\/phonics\/au\/[^"]+\.mp3"/.test(m[1]) && /"say":"/.test(m[1]) && /🔊/.test(m[1]), '老師看板 ' + k + ' 題目 沒有 聲音 ' + (m ? m[1].slice(0, 160) : '找不到'));
  if (/phazs/.test(k)) ok(m && /"al2":"\.\.\/phonics\/au\/[^"]+\.mp3"/.test(m[1]), '老師看板 ' + k + ' 兩個 字 的 第 2 個 沒有 聲音'); }
/* 第九十三次 H：別的 年級 的 題目（vs-o主題）＝ 老師看板 換回 那 一個 年級 的 題庫 */
{ const m = T.match(/function bankOf\(set\)\{[\s\S]*?\|\|null\}/); ok(m, '老師看板 找不到 bankOf');
  if (m) { const BANK = { 'g4gm_vs-phm2': { qs: [1] }, 'g3gm_vs-lis': { qs: [2] } }, bankOf = new Function('BANK', m[0] + 'return bankOf;')(BANK);
    ok(bankOf('g3gm_vs-ophm2') === BANK['g4gm_vs-phm2'] && bankOf('g4gm_vs-olis') === BANK['g3gm_vs-lis'], '老師看板 vs-o 沒有 換回 另一個 年級 的 題庫'); } }
(async () => { const srv = await serve(), br = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180]]) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
    await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort());
    await ctx.addInitScript(() => { window.__PHFAST = 1; window.__PHFB = 1; window.__PHSAY = []; window.__PHNOLOGIN = 1; window.__PHREC = []; Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true }); });
    for (const u of ['phonics/sounds.html', 'phonics/sounds2.html', 'phonics/map.html']) { const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(HTTP + '/' + u); await p.waitForTimeout(400);
      const H = fs.readFileSync(path.join(ROOT, u), 'utf8'), m = H.match(/AVL=(\[[^\]]*\])/), AVS = new Set(m ? JSON.parse(m[1]) : []), miss = ABC.A.map(x => x.au).concat(ABC.W.map(w => w.au)).filter(f => !AVS.has(f));
      ok(!miss.length, tag + ' ' + u + ' 名單 沒有（＝ 不 會 出聲）：' + miss.join(' ')); ok(!errs.length, tag + ' ' + u + ' 錯誤 ' + errs.join('｜')); await p.close(); }
    const p = await ctx.newPage(); await p.goto(HTTP + '/phonics/sounds.html'); await p.waitForTimeout(400);
    for (const k of ['azi1b', 'azi1a']) { const r = await p.evaluate(async k => { const Z = window.PHAZ, w8 = t => new Promise(r => setTimeout(r, t)), o = { pic: 0, tap: [], ok: [] };
        Z.start(k); await w8(150); const b = document.getElementById('gGo'); if (b) b.click(); await w8(400); let G = Z.G();
        for (let q = 0; q < 4; q++) { for (let w = 0; w < 100 && (!G.hk || G.sgQ !== q || G.lock === G.q || G.Q.length > q); w++) { await w8(40); G = Z.G(); }
          o.pic += document.querySelectorAll('#gbody .azpic').length; const S = G.azS, f = document.getElementById('fb');
          (q % 2 ? G.hk.ok : G.hk.no)(); for (let w = 0; w < 60 && f.hidden; w++) await w8(40);
          const wd = f.querySelector('.azbig .azw'), lt = f.querySelector('.azbig .azf'); window.__PHSAY.length = 0;
          if (wd) { wd.click(); await w8(60); o.tap.push(window.__PHSAY.indexOf(S.w.au) >= 0 ? 1 : 0); } else o.tap.push(-1);
          window.__PHSAY.length = 0; if (lt) { lt.click(); await w8(60); o.ok.push(window.__PHSAY.indexOf(S.x.au) >= 0 ? 1 : 0); } else o.ok.push(-1);
          for (let w = 0; w < 120 && !f.hidden; w++) { const g = document.getElementById('fbGo'); if (g && !g.disabled) g.click(); await w8(50); } }
        document.getElementById('gx').click(); await w8(100); return o; }, k);
      ok(!r.pic, tag + ' ' + k + ' 羅盤 上方 有 單字 圖 ' + r.pic); ok(r.tap.every(x => x === 1), tag + ' ' + k + ' 答對／錯題 頁 點 單字 沒有 唸 ' + r.tap.join('')); ok(r.ok.every(x => x === 1), tag + ' ' + k + ' 點 字母 沒有 唸 ' + r.ok.join('')); }
    /* 第九十三次 老師：所有 聽辨 字首音 的 題目 嚴禁 單字 圖＋每 一題 的 單字 都 真的 唸（名單 有）——18 場 每 一題 */
    const AVS = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'phonics', 'sounds.html'), 'utf8').match(/AVL=(\[[^\]]*\])/)[1]));
    for (const id of ['p1', 'i1', 's1', 'p2', 'i2', 's2', 'p3', 'i3', 's3']) for (const l of ['b', 'a']) { const k = 'az' + id + l;
      const r = await p.evaluate(async k => { const Z = window.PHAZ, w8 = t => new Promise(r => setTimeout(r, t)), o = { pic: 0, miss: [], said: [] }; window.__PHFB = 0; window.__PHSAY.length = 0;
        Z.start(k); await w8(150); const b = document.getElementById('gGo'); if (b) b.click(); await w8(300); let G = Z.G(); const N = G.N || 10;
        let seg = 0;
        for (let q = 0; q < N; q++) { for (let w = 0; w < 100 && (!G.hk || G.sgQ !== q || G.lock === G.q || G.Q.length > q); w++) { await w8(30); G = Z.G(); }
          const S = G.azS; if (!S) { o.miss.push('第' + (q + 1) + '題 沒 出來'); break; } await w8(60);
          const gb = document.getElementById('gbody'); o.pic += gb.querySelectorAll('.azpic,.azpw i,.azpl i').length;
          if (/\p{Extended_Pictographic}/u.test([...gb.querySelectorAll('.azpw,.azpl,.azpair')].map(e => e.textContent).join('').replace(/🔊/g, ''))) o.pic++;
          const want = S.z.t === 'p' ? [S.x.au] : S.z.t === 'i' ? [S.w.au] : [S.item.a.au, S.item.b.au];
          for (let w = 0; w < 60 && !want.every(f => window.__PHSAY.slice(seg).indexOf(f) >= 0); w++) await w8(40); const sg = window.__PHSAY.slice(seg); want.forEach(f => { if (sg.indexOf(f) < 0) o.miss.push((q + 1) + ':' + f); }); seg = window.__PHSAY.length;
          (q % 3 === 2 ? G.hk.no : G.hk.ok)(); for (let w = 0; w < 80 && G.Q.length <= q; w++) await w8(30); }
        o.said = window.__PHSAY.slice(); document.getElementById('gx').click(); await w8(80); window.__PHFB = 1; return o; }, k);
      ok(!r.pic, tag + ' ' + k + ' 題目 有 單字 圖 ' + r.pic); ok(!r.miss.length, tag + ' ' + k + ' 題目 沒有 唸 ' + r.miss.slice(0, 5).join(' '));
      const bad = [...new Set(r.said.filter(f => f && !AVS.has(f)))]; ok(!bad.length, tag + ' ' + k + ' 唸 了 名單 沒有 的（不 會 出聲）' + bad.join(' ')); }
    await ctx.close(); }
  await br.close(); srv.close();
  E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + '第九十三次 量測 ' + n + ' 項，失敗 ' + E.length); process.exit(E.length ? 1 : 0); })();
