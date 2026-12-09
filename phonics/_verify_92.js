/* phonics/_verify_92.js — 第九十二次 量測（只 印 失敗＋一行 總結）。node phonics/_verify_92.js
 * 🔤 字母 的 聲音 A～Z：9 個 遊戲 ✕ 🟢 基礎／🔵 進階 ＝ 18 場，兩種 iPad 螢幕，每 一題 都 玩：
 *   題數、由 易 到 難 2 ➜ 3 ➜（進階）4、基礎 有 注音＋小字 KK／進階 只有 字母、進階 一定 有 容易 搞混 的、c／k／q／x 不 一起 出、
 *   每 個 字母 都 考 到、異同 一半 一樣、真的 操作（data-real）、不 超出 畫面、字 夠 大、成績 代號、路線 在 44 音 最 前面（sounds、sounds2）、
 *   綠底 答錯頁 ② 🔍 關鍵 在 這裡＋正確 聲音 唸 兩次＋〔⏭ 我 懂了〕、真的 手勢（挖 礦、按住 冰塊、按〔停〕）、全部 音檔 都 在、現場任務／老師看板 有 代號 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
const ABC = require('./_abc.js'), KEYS = [];
['p1', 'i1', 's1', 'p2', 'i2', 's2', 'p3', 'i3', 's3'].forEach(id => ['b', 'a'].forEach(l => KEYS.push('az' + id + l)));
/* 音檔 */
for (const x of ABC.A) ok(fs.existsSync(path.join(__dirname, 'au', x.au + '.mp3')), '沒有 音檔 ' + x.au + '（' + x.L + '）');
for (const w of ABC.W) ok(fs.existsSync(path.join(__dirname, 'au', w.au + '.mp3')), '沒有 音檔 ' + w.au + '（' + w.w + '）');
ok(ABC.W.every(w => w.w[0] === w.L), '例字 開頭 不是 那 個 字母');
/* 現場任務、老師看板 */
const HOST = fs.readFileSync(path.join(ROOT, 'live', 'host.html'), 'utf8'), BK = fs.readFileSync(path.join(ROOT, 'teacher', 'index.html'), 'utf8');
for (const k of KEYS) { ok(HOST.indexOf("'" + k + "'") >= 0, '現場任務 沒有 ' + k); ok(BK.indexOf('g3gm_ph-' + k) >= 0, '老師看板 沒有 g3gm_ph-' + k); }
async function run(br, vp) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想 連 真的：' + r.request().url().slice(0, 60)); r.abort(); });
  await ctx.addInitScript(() => { window.__PHFAST = 1; window.__PHSAY = []; window.__PHNOLOGIN = 1; window.__PHREC = []; Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true }); });
  const errs = [], pg = async u => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + '：' + e.message)); await p.goto(HTTP + '/' + u); await p.waitForTimeout(500); return p; };
  for (const u of ['phonics/sounds.html', 'phonics/sounds2.html']) { const p = await pg(u);
    const r = await p.evaluate(() => { const R = document.getElementById('azRoute'), h = document.getElementById('scRoute'); if (!R) return null; const first = [...h.querySelectorAll('.scgh')][0];
      return { b: R.querySelectorAll('[data-azg]').length, first: first && first.closest('#azRoute') === R, before: !!(R.compareDocumentPosition(h.querySelectorAll('.scrc')[0] || h) & 4) }; });
    ok(r && r.b === 18 && r.first, tag + ' ' + u + ' 路線 最 前面 沒有 18 個 按鈕 ' + JSON.stringify(r)); await p.close(); }
  const p = await pg('phonics/sounds.html');
  for (const k of KEYS) { const r = await p.evaluate(async k => { const Z = window.PHAZ, z = Z.AZG.find(z => 'az' + z.id + z.id.slice(0, 0) === k.slice(0, -1) || ('az' + z.id) === k.slice(0, -1)), l = k.slice(-1), o = { n: [], cf: [], clash: 0, zy: [], kk: [], real: 0, over: 0, small: 0, ls: new Set(), same: 0, pairs: [] };
      Z.start(k); await new Promise(r => setTimeout(r, 120)); const h = document.getElementById('gbody').textContent; o.title = (h.match(/📝 (\d+) 題/) || [])[1]; const b = document.getElementById('gGo'); if (b) b.click(); await new Promise(r => setTimeout(r, 400));
      let G = Z.G(); const N = G.N || 10;
      for (let q = 0; q < N; q++) { for (let w = 0; w < 100 && (!G.hk || G.sgQ !== q || G.lock === G.q || G.Q.length > q); w++) { await new Promise(r => setTimeout(r, 40)); G = Z.G(); }
        const S = G.azS; if (!S) { o.miss = q; break; }
        o.real += document.querySelector('#gbody [data-real]') ? 1 : 0;
        if (z.t !== 's') { const O = S.O; o.n.push(O.length); o.ls.add(S.x.L); o.cf.push(O.some(y => y !== S.x && Z.azCf(y.L, S.x.L)));
          for (let i = 0; i < O.length; i++) for (let j = i + 1; j < O.length; j++) if (Z.azClash(O[i].L, O[j].L)) o.clash++;
          if (z.t === 'i' && S.w.L !== S.x.L) o.clash += 100; }
        else { const P = S.item; o.same += P.same ? 1 : 0; const a = P.a.L, c = P.b.L; o.pairs.push(a + c + (P.same ? '=' : '≠')); if (!P.same) { if (Z.azClash(a, c)) o.clash++; o.cf.push(Z.azCf(a, c)); } else if (a !== c || P.a.w === P.b.w) o.clash += 10; }
        const fs = [...document.querySelectorAll('#gbody .azf')]; o.zy.push(fs.length ? fs.every(f => !!f.querySelector('.azz .sdtile')) : null);
        if (l === 'b') fs.forEach(f => { const kk = f.querySelector('.kkm'); if (kk) o.kk.push(getComputedStyle(kk).display !== 'none'); });
        fs.forEach(f => { const L = f.querySelector('.azL'); if (L && parseFloat(getComputedStyle(L).fontSize) < 30) o.small++; });
        const A = document.getElementById('sgA'); if (A) { const ar = A.getBoundingClientRect(); if (ar.bottom > innerHeight + 2 || ar.right > innerWidth + 2 || ar.left < -2) o.over++;
          if (['compass', 'ice', 'mine', 'bridge'].indexOf(z.g) >= 0) fs.forEach(f => { const r = f.getBoundingClientRect(); if (r.bottom > ar.bottom + 2 || r.top < ar.top - 2 || r.right > ar.right + 2 || r.left < ar.left - 2) o.over++; }); }
        (q % 3 === 2 ? G.hk.no : G.hk.ok)(); for (let w = 0; w < 80 && G.Q.length <= q; w++) await new Promise(r => setTimeout(r, 40)); }
      for (let w = 0; w < 100 && !/答對/.test(document.getElementById('gbody').textContent); w++) await new Promise(r => setTimeout(r, 50));
      G = Z.G(); o.N = N; o.q = G.Q.length; o.end = /答對/.test(document.getElementById('gbody').textContent); o.ls = o.ls.size; o.rec = (window.__PHREC.slice(-1)[0] || {}).set; o.t = z.t; o.gr = z.gr;
      o.want = Z.azGr(z.gr).L.filter(c => z.t === 'p' || Z.ABC.BY[c].w.length).length; document.getElementById('gx').click(); await new Promise(r => setTimeout(r, 100)); return o; }, k);
    const tg = tag + ' ' + k, l = k.slice(-1);
    if (r.miss != null) { ok(0, tg + ' 第 ' + (r.miss + 1) + ' 題 沒有 出來'); continue; }
    const wantN = r.t === 's' ? 10 : Math.min(20, r.want); ok(r.N === wantN && r.q === wantN && r.end, tg + ' 沒有 玩完 ' + r.q + '／' + wantN); ok(r.title === String(wantN), tg + ' 開場 題數 寫 ' + r.title);
    ok(r.real === wantN, tg + ' 沒有 真的 操作 ' + r.real); ok(!r.clash, tg + ' c／k／q／x 一起 出 或 字 不對 ' + r.clash); ok(r.rec === 'g3gm_ph-' + k, tg + ' 成績 代號 ' + r.rec);
    ok(!r.over && !r.small, tg + ' 超出 ' + r.over + '／字 太 小 ' + r.small);
    if (r.t !== 's') { const N = r.N, c1 = Math.round(N * .3), c2 = Math.round(N * .6);
      ok(r.n.slice(0, c1).every(x => x === 2) && r.n.slice(c1, c2).every(x => x === 3) && r.n.slice(c2).every(x => x === (l === 'a' ? 4 : 3)), tg + ' 選項 數 ' + r.n.join(''));
      ok(r.ls >= Math.min(r.want, N - Math.floor(N / 3)), tg + ' 字母 沒有 都 考 到 ' + r.ls + '／' + r.want);
      if (l === 'a') ok(r.cf.slice(c1).every(Boolean), tg + ' 進階 沒有 容易 搞混 的 ' + r.cf.map(Number).join('')); else ok(r.cf.filter(Boolean).length <= 1, tg + ' 基礎 有 容易 搞混 的 ' + r.cf.map(Number).join(''));
      ok(r.zy.every(t => t === null || t === (l === 'b')), tg + ' 注音 方塊 不對 ' + r.zy.join(''));
      if (l === 'b') ok(r.kk.length && r.kk.every(Boolean), tg + ' 基礎 沒有 小字 KK'); }
    else { ok(r.same >= 3 && r.same <= 7, tg + ' 一樣 的 題 ' + r.same + '／10 ' + r.pairs.join(' ')); ok(l === 'a' ? r.cf.every(Boolean) : r.cf.every(x => !x), tg + ' 不一樣 的 一對 ' + (l === 'a' ? '不是 容易 搞混' : '太 像') + ' ' + r.pairs.join(' ')); } }
  /* 綠底 答錯頁：音素、字首音、異同 各 一個 */
  for (const k of ['azp1a', 'azi2b', 'azs3a']) { const r = await p.evaluate(async k => { const Z = window.PHAZ; window.__PHFB = 1; Z.start(k); await new Promise(r => setTimeout(r, 120)); document.getElementById('gGo').click();
      let G = Z.G(); for (let w = 0; w < 100 && (!G.hk || G.sgQ !== 0); w++) { await new Promise(r => setTimeout(r, 40)); G = Z.G(); } const S = G.azS; window.__PHSAY.length = 0; G.hk.no();
      const f = document.getElementById('fb'); for (let w = 0; w < 100 && (f.hidden || !f.querySelector('#pk2')); w++) await new Promise(r => setTimeout(r, 40));
      let sk = 0; const go = f.querySelector('#fbGo'); for (let w = 0; w < 200 && !/我 懂了|繼續/.test(go.textContent); w++) await new Promise(r => setTimeout(r, 40)); sk = /我 懂了/.test(go.textContent);
      for (let w = 0; w < 300 && !/繼續/.test(go.textContent); w++) await new Promise(r => setTimeout(r, 40));
      const k2 = f.querySelector('#pk2'), gr = go.getBoundingClientRect(), o = { has: !!k2, sk, cont: /繼續/.test(go.textContent), goIn: gr.bottom <= innerHeight + 1 && gr.top >= 0, fit: f.scrollHeight <= f.clientHeight + 2, say: window.__PHSAY.slice(), green: f.className === 'no',
        red: k2 ? k2.querySelectorAll('.pk2c.no').length : 0, gold: k2 ? k2.querySelectorAll('.pk2c.ok').length : 0, why: k2 ? k2.querySelector('.pk2y').textContent : '', zy: k2 ? k2.querySelectorAll('.pk2c .sdtile').length : 0 };
      o.au = S.z.t === 's' ? [S.item.a.au, S.item.b.au] : [S.x.au]; go.click(); window.__PHFB = 0; await new Promise(r => setTimeout(r, 200)); document.getElementById('gx').click(); return o; }, k);
    const tg = tag + ' 答錯頁 ' + k; ok(r.has && r.green && r.gold >= 1 && r.zy >= 1, tg + ' 沒有 ② 🔍 關鍵 ' + JSON.stringify(r).slice(0, 200));
    ok(r.sk && r.cont && r.goIn && r.fit, tg + ' 按鈕／放不下 ' + JSON.stringify({ sk: r.sk, cont: r.cont, goIn: r.goIn, fit: r.fit }));
    for (const a of r.au) ok(r.say.filter(s => s === a).length >= 2, tg + ' ' + a + ' 沒有 唸 兩次 ' + r.say.join(','));
    if (k[2] === 'p') ok(r.red === 1 && /✖ ➜ 這 題 要/.test(r.why), tg + ' 你 的 字母 沒有 紅 ' + r.why); }
  /* 真的 手勢：⛏️ 挖 礦（點 每 一顆 對 的）、🧊 按住 冰塊、🎡 按〔停〕*/
  { const r = await p.evaluate(async () => { const Z = window.PHAZ; Z.start('azp3b'); await new Promise(r => setTimeout(r, 120)); document.getElementById('gGo').click(); let G = Z.G(); for (let w = 0; w < 100 && (!G.azS || G.lock === G.q); w++) { await new Promise(r => setTimeout(r, 40)); G = Z.G(); }
      return [...document.querySelectorAll('#sgA .azrock')].map((e, i) => ({ i, t: e.querySelector('.azf').dataset.az === G.azS.x.L })); });
    const rk = await p.$$('#sgA .azrock'); for (const c of r.filter(c => c.t)) await rk[c.i].click(); await p.waitForTimeout(400);
    const q = await p.evaluate(() => window.PHAZ.G().Q); ok(q.length === 1 && q[0].ok !== false && r.filter(c => c.t).length >= 2, tag + ' ⛏️ 點 礦石 沒有 答對 ' + JSON.stringify(q) + ' 目標 ' + r.filter(c => c.t).length);
    await p.evaluate(() => document.getElementById('gx').click()); }
  { await p.evaluate(async () => { const Z = window.PHAZ; Z.start('azp2b'); await new Promise(r => setTimeout(r, 120)); document.getElementById('gGo').click(); let G = Z.G(); for (let w = 0; w < 100 && (!G.azS || G.lock === G.q); w++) { await new Promise(r => setTimeout(r, 40)); G = Z.G(); } });
    const i = await p.evaluate(() => { const G = window.PHAZ.G(); return G.azS.O.indexOf(G.azS.x); }), c = (await p.$$('#sgA .azice'))[i], b = await c.boundingBox();
    await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.waitForTimeout(300); await p.mouse.up(); await p.waitForTimeout(400);
    const q = await p.evaluate(() => window.PHAZ.G().Q); ok(q.length === 1 && q[0].ok !== false, tag + ' 🧊 按住 冰塊 沒有 答對 ' + JSON.stringify(q)); await p.evaluate(() => document.getElementById('gx').click()); }
  { await p.evaluate(async () => { const Z = window.PHAZ; Z.start('azs3b'); await new Promise(r => setTimeout(r, 120)); document.getElementById('gGo').click(); let G = Z.G(); for (let w = 0; w < 100 && (!G.azS || G.lock === G.q); w++) { await new Promise(r => setTimeout(r, 40)); G = Z.G(); } });
    const st = await p.$('#sgA .azstop'); ok(!!st, tag + ' 🎡 沒有〔停〕'); if (st) { await st.click(); await p.waitForTimeout(3500); const q = await p.evaluate(() => window.PHAZ.G().Q.length); ok(q === 1, tag + ' 🎡 按〔停〕 沒有 作答 ' + q); }
    await p.evaluate(() => document.getElementById('gx').click()); }
  await p.close(); errs.forEach(e => E.push(tag + ' 錯誤 ' + e)); await ctx.close(); }
(async () => { const s = await serve(), br = await chromium.launch(); try { for (const vp of [[1180, 820], [820, 1180]]) await run(br, vp); } finally { await br.close(); s.close(); }
  E.slice(0, 60).forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + '第九十二次 量測 ' + n + ' 項，失敗 ' + E.length); process.exit(E.length ? 1 : 0); })();
