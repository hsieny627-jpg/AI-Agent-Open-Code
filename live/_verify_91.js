/* live/_verify_91.js — 第九十一次：⚡ 等人 小遊戲 ＝ 🗺️ 拼音 地圖 真的 遊戲＋📗 三年級 第三課（只 印 失敗＋一行 總結）。node live/_verify_91.js
 * ① 輪流：單數 回 拼音 地圖（8 個 階段 輪流）、雙數 回 三年級 第三課；② 三年級 第三課：答錯 有 ②、關鍵字 唸 兩次、聽力 題〔🔊〕會 唸；
 * ③ 拼音 地圖 iframe：放得下、SCLIVE（不 會 登出 平板）、〔▶ 開始〕或 試煉 說明、按了 遊戲 開始、遊戲 關掉 ＝ 自動 換 下一個、老師 開始 ＝ iframe 拿掉 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
const W = ms => new Promise(r => setTimeout(r, ms));
async function run(br, vp, gr) { const tag = gr + '年級 ' + vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com|gstatic\.com/, r => r.abort());
  await ctx.addInitScript(() => { window.__AU = []; HTMLMediaElement.prototype.play = function () { const a = this; window.__AU.push(a.src); setTimeout(() => a.onended && a.onended(), 40); return Promise.resolve(); }; });
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(HTTP + '/live/index.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { window.scr = function () {}; });   /* 量測 環境 沒有 登入：網頁 自己 換 畫面 會 MINI.stop()，真的 上課 學生 在 等人 畫面 不會 */
  await p.evaluate(gr => { const box = document.createElement('div'); box.id = 'vbox'; box.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#123;overflow:auto;padding:8px'; document.body.appendChild(box); MINI.start(box, MINIB[gr] || {}, gr); MINI.stop(); }, gr);
  /* ① 輪流 */
  const seq = await p.evaluate(() => { localStorage.removeItem('lv_mini3'); const o = []; for (let i = 0; i < 16; i++) o.push(MINI.t.next()); return o; });
  const pm = seq.filter((x, i) => i % 2 === 0), l3 = seq.filter((x, i) => i % 2 === 1);
  ok(pm.every(x => x && x.pm) && l3.every(x => x && x.l3), tag + ' 輪流 不 對 ' + JSON.stringify(seq.slice(0, 4)));
  ok(new Set(pm.map(x => x.st)).size === 8, tag + ' 8 個 階段 沒有 都 輪到 ' + pm.map(x => x.st).join('|'));
  ok(!pm.some(x => /25$/.test(x.pm)), tag + ' 25 題 闖關 不該 出現');
  ok(new Set(l3.map(x => x.l3)).size === 2, tag + ' 三年級 第三課 外殼 沒有 輪流');
  /* ② 三年級 第三課：一直 選 錯 */
  const r = await p.evaluate(async () => { const box = document.getElementById('vbox'); MINI.start(box, {}, 3); MINI.t.round({ l3: 'g1' }); { const R = MINI.t.R(), L = MINIL3.filter(q => /^🔊 /.test(q.t)).slice(0, 2).concat(MINIL3.filter(q => /^[A-Z]/.test(q.o[0]))); R.qs = [R.qs[0]].concat(L.sort(() => Math.random() - .5).slice(0, 7)); } const got = [];
    for (let k = 0; k < 6; k++) { await new Promise(r => setTimeout(r, 300)); const q = MINI.t.R().q; window.__AU.length = 0;
      const lis = /^🔊 /.test(q.t), mau = box.querySelector('[data-mau]'); const b = box.querySelector('[data-mo]:not([data-mo="0"])'); if (!b) break;
      const au0 = window.__AU.slice(); b.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 900));
      const fb = document.getElementById('mfb'), w = fb && fb.querySelector('.w3'), kw = w && w.querySelector('.w3c.ok b'), mq = box.querySelector('#mq'), rr = box.querySelector('.mg').getBoundingClientRect();
      got.push({ t: q.t, lis, mau: !!mau, has: !!w, kw: kw && kw.textContent, au: window.__AU.slice(), fit: rr.bottom <= innerHeight + 2 && rr.right <= innerWidth + 2, fs: mq ? parseFloat(getComputedStyle(mq).fontSize) : 0 });
      await new Promise(r => setTimeout(r, 4200)); }
    MINI.stop(); return got; });
  ok(r.length >= 4, tag + ' 三年級 第三課 題目 不夠 ' + r.length);
  r.forEach(x => { ok(x.fit, tag + ' 三年級 第三課 放不下 ' + x.t); ok(x.fs >= 20, tag + ' 題目 字 太小 ' + x.fs);
    if (x.lis) ok(x.mau, tag + ' 聽力 題 沒有〔🔊〕' + x.t);
    if (x.has && x.kw) { const kf = x.au.filter(s => /g3l3\/audio|g3l34\/audio/.test(s)); const c = {}; kf.forEach(s => c[s] = (c[s] || 0) + 1); ok(Math.max(0, ...Object.values(c)) >= 2, tag + ' ② 關鍵字 ' + x.kw + ' 沒有 唸 兩次 ' + kf.join(',')); } });
  ok(r.filter(x => x.has).length >= 3, tag + ' 三年級 第三課 英文 選項 答錯 沒有 ② ' + r.map(x => x.t + ':' + x.has).join(' | '));
  /* ③ 拼音 地圖 iframe */
  for (const o of [{ pm: 'stm0', nm: '拼音 地圖 第 1 關', st: '② 🧩 CVC' }, { pm: 'scv1b', nm: '44 音 第 1 關', st: '① 🔤' }, { pm: 'srA', nm: '音素 解碼 競速', st: '② 🧩 CVC' }]) {
    await p.evaluate(o => { MINI.start(document.getElementById('vbox'), {}, 3); MINI.t.round(o); }, o);
    let d = null; for (let i = 0; i < 60; i++) { await W(200); d = await p.evaluate(() => { const f = document.querySelector('#vbox iframe'); try { const g = f.contentDocument.getElementById('game'); return g ? 1 : 0; } catch (e) { return 0; } }); if (d) break; }
    const fr = p.frames().find(f => /phonics\/map\.html/.test(f.url()));
    ok(!!fr, tag + ' ' + o.pm + ' iframe 沒有 打開'); if (!fr) continue; await W(600);
    const st = await fr.evaluate(() => ({ live: window.SCLIVE, prev: window.__PHPREV, game: !document.getElementById('game').hidden, go: !!document.getElementById('mgGo'), gg: !!document.getElementById('gGo') }));
    ok(st.live === 1, tag + ' ' + o.pm + ' iframe 沒有 SCLIVE（會 登出 平板）'); ok(st.game && (st.go || st.gg), tag + ' ' + o.pm + ' 沒有〔▶ 開始〕' + JSON.stringify(st));
    const fit = await p.evaluate(() => { const f = document.querySelector('#vbox iframe').getBoundingClientRect(), b = document.querySelector('#vbox [data-mg="swap"]').getBoundingClientRect(); return f.height >= 400 && b.bottom <= innerHeight + 2 && f.right <= innerWidth + 2; });
    ok(fit, tag + ' ' + o.pm + ' iframe／〔🔄 換 一種〕放不下');
    await fr.evaluate(() => { const b = document.getElementById('mgGo') || document.getElementById('gGo'); b.click(); }); await W(2500);
    const run2 = await fr.evaluate(() => !document.getElementById('game').hidden && !document.getElementById('mgGo')); ok(run2, tag + ' ' + o.pm + ' 按了〔▶ 開始〕遊戲 沒有 開始');
    await fr.evaluate(() => { document.getElementById('game').hidden = true; }); await W(2600);
    const nx = await p.evaluate(() => { const R = MINI.t.R(); return R && !R.pm ? 'l3' : (R && R.pm); }); ok(nx && nx !== o.pm, tag + ' ' + o.pm + ' 遊戲 關掉 沒有 換 下一個 ' + nx);
    await p.evaluate(() => MINI.stop()); }
  await p.evaluate(() => { MINI.start(document.getElementById('vbox'), {}, 3); MINI.t.round({ pm: 'stm1', nm: 'x', st: 'y' }); }); await W(800);
  ok(await p.evaluate(() => { MINI.stop(); return !document.querySelector('#vbox iframe'); }), tag + ' 老師 開始 以後 iframe 還在');
  ok(!errs.length, tag + ' 錯誤 ' + errs.join(' | ')); await ctx.close(); }
(async () => { const s = await serve(), br = await chromium.launch();
  for (const gr of [3, 4]) for (const vp of [[1180, 820], [820, 1180], [1024, 768]]) await run(br, vp, gr);
  await br.close(); s.close(); E.forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第九十一次 等人 小遊戲：' + n + ' 項，失敗 ' + E.length); })();
