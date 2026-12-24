/* phonics/_verify_79.js — 第七十九次 拼音 地圖 量測（只 印 失敗＋一行 總結）。node phonics/_verify_79.js
 * 3-(1)〔無〕〔雙語注音〕〔KK〕〔IPA〕 (2) 沒有「方框、聲音」那 一行 (3) ai ay … 第二個 字母 灰 (4) 按鈕 放大 不 超出 (5) 按鈕 下面 注音／KK／IPA
 * (6) map／map2／map3／首頁 連結；✏️ 聽音 拼字、👀 看字 讀音 步驟 條＋金框 欄；4 秘密 動畫 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
async function run(br, vp) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想 連 真的：' + r.request().url().slice(0, 60)); r.abort(); });
  await ctx.addInitScript(() => { window.__PHFAST = 1; window.__PHSAY = []; window.__PHREC = []; window.__PHNOLOGIN = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true }); });
  const errs = [], pg = async u => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + '：' + e.message)); await p.goto(HTTP + '/' + u); await p.waitForTimeout(400); return p; };
  { const p = await pg('phonics/map.html#map');
    const sw = await p.$$eval('#mdSw button', b => b.map(x => x.textContent)); ok(sw.join('|') === '無|雙語注音|KK|IPA', tag + ' 右上角 按鈕 ' + sw.join('|'));
    await p.click('#mdSw [data-md="zh"]'); await p.waitForTimeout(150);
    let r = await p.evaluate(() => { const o = {}; o.sum = !!document.querySelector('#mapOut .sum'); o.tl = [...document.querySelectorAll('#mapOut .tl')].filter(t => t.offsetWidth).length;
      o.cph = [...document.querySelectorAll('#mOn .chip .cph,#mCo .chip .cph,#mV .chip .cph')].filter(x => x.textContent.trim()).length; o.chips = document.querySelectorAll('.mapw .chip').length;
      o.nav = [...document.querySelectorAll('#mnav a')].map(a => a.getAttribute('href')); o.navVis = !!document.querySelector('#mnav') && document.querySelector('#mnav').offsetHeight > 0;
      const W = innerWidth; o.over = [...document.querySelectorAll('.mapw .chip,#mnav a,#mdSw button')].filter(b => { const q = b.getBoundingClientRect(); return q.width && (q.right > W + 1 || q.left < -1); }).length;
      o.small = [...document.querySelectorAll('.mapw .chip .cl')].filter(c => parseFloat(getComputedStyle(c).fontSize) < 26).length; o.h3 = parseFloat(getComputedStyle(document.querySelector('.mcol h3')).fontSize); return o; });
    ok(!r.sum, tag + ' 還有「方框、聲音」那 一行'); ok(r.tl > 0, tag + ' 雙語注音 時 沒有 注音 方塊'); ok(r.cph >= r.chips * 0.8, tag + ' 按鈕 下面 注音 太少 ' + r.cph + '/' + r.chips);
    ok(r.nav.join() === 'map.html#map,map2.html#map,map3.html,index.html,../index.html' && r.navVis, tag + ' 連結 ' + r.nav.join()); ok(!r.over, tag + ' 按鈕 超出 畫面 ' + r.over); ok(!r.small && r.h3 >= 24, tag + ' 按鈕 字 不夠 大 ' + r.small + ' h3 ' + r.h3);
    /* (3) 進階 母音 ai：第二個 字母 灰 */
    await p.click('#lvA'); await p.waitForTimeout(150); r = await p.evaluate(() => { const b = document.querySelector('#mV [data-mv="ai"]'), b2 = document.querySelector('#mV [data-mv="ay"]'); return [b, b2].map(x => x && x.querySelector('.vg') && x.querySelector('.vg').textContent); });
    ok(r[0] === 'i' && r[1] === 'y', tag + ' ai ay 第二個 字母 沒有 灰 ' + r);
    /* KK、IPA、無 */
    await p.click('#mdSw [data-md="kk"]'); await p.waitForTimeout(150); r = await p.$$eval('#mOn .chip .cph', c => c.map(x => x.textContent).filter(t => t.trim()).slice(0, 3)); ok(r.length && r.every(t => /^\/.+\/$/.test(t)), tag + ' KK 按鈕 下面 ' + r);
    await p.click('#mdSw [data-md="no"]'); await p.waitForTimeout(150); r = await p.evaluate(() => ({ tl: [...document.querySelectorAll('#mapOut .tl')].filter(t => t.offsetWidth).length, cph: [...document.querySelectorAll('.mapw .chip .cph')].filter(x => x.textContent.trim()).length, on: document.querySelector('#mdSw [data-md="no"]').classList.contains('on') }));
    ok(!r.tl && !r.cph && r.on, tag + '〔無〕還 看得到 注音 ' + JSON.stringify(r));
    await p.click('#mdSw [data-md="zh"]'); await p.click('#lvB'); await p.waitForTimeout(150);
    /* ✏️ 聽音 拼字：步驟 條＋金框 欄 */
    const bt = await p.$$eval('#pSpell,#pRead', b => b.map(x => x.textContent)); ok(bt.join('|') === '✏️ 聽音 拼字|👀 看字 讀音', tag + ' 練習 按鈕 名字 ' + bt);
    await p.click('#pSpell'); await p.waitForTimeout(300);
    r = await p.evaluate(() => ({ st: document.querySelectorAll('#pSteps span').length, on: (document.querySelector('#pSteps span.on') || {}).textContent, tg: [...document.querySelectorAll('.mapw>.mcol')].findIndex(e => e.classList.contains('tgt')) }));
    ok(r.st === 5 && /字首/.test(r.on || '') && r.tg === 0, tag + ' 拼字 步驟 一開始 ' + JSON.stringify(r));
    await p.click('#mOn .chip'); await p.waitForTimeout(150); r = await p.evaluate(() => ({ on: (document.querySelector('#pSteps span.on') || {}).textContent, tg: [...document.querySelectorAll('.mapw>.mcol')].findIndex(e => e.classList.contains('tgt')) }));
    ok(/母音/.test(r.on || '') && r.tg === 1, tag + ' 點 字首 以後 ' + JSON.stringify(r));
    await p.click('#pAns'); await p.waitForTimeout(200); r = await p.evaluate(() => ({ on: !/拼 好/.test((document.querySelector('#pSteps span.on') || {}).textContent || ''), ok: document.querySelectorAll('#pSteps span.ok').length, tg: document.querySelectorAll('.mcol.tgt').length }));
    ok(!r.on && r.ok === 4 && !r.tg, tag + ' 公布 答案 以後 ' + JSON.stringify(r));
    await p.click('#pX'); await p.click('#pRead'); await p.waitForTimeout(250);
    r = await p.evaluate(() => ({ st: document.querySelectorAll('#pSteps span').length, glow: document.querySelectorAll('#mapOut .bx.pglow').length, hide: document.querySelectorAll('#mapOut .tl.hide').length }));
    ok(r.st === 4 && r.glow >= 1 && r.hide > 0, tag + ' 看字 讀音 第 1 步 ' + JSON.stringify(r));
    for (let k = 0; k < 3; k++) { await p.click('#pStep'); await p.waitForTimeout(120); }
    r = await p.evaluate(() => ({ ok: document.querySelectorAll('#pSteps span.ok').length, hide: document.querySelectorAll('#mapOut .tl.hide').length })); ok(r.ok === 3 && r.hide === 0, tag + ' 看字 讀音 最後 一步 ' + JSON.stringify(r));
    await p.click('#tabs [data-tab="ani"]'); await p.waitForTimeout(100); ok(!(await p.isVisible('#mnav')), tag + ' 別 的 分頁 也 有 版本 連結'); await p.close(); }
  for (const u of ['phonics/map2.html#map', 'phonics/map3.html']) { const p = await pg(u); const r = await p.$$eval('.vnav a', a => a.map(x => (x.classList.contains('cur') ? '*' : '') + x.getAttribute('href'))); ok(r.length === 5 && r.filter(x => x[0] === '*').length === 1, tag + ' ' + u + ' 連結 ' + r); await p.close(); }
  ok(!errs.length, tag + ' 錯誤：' + errs.join(' | ')); await ctx.close(); }
global.SECRET = async (br, H, ok) => { for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.addInitScript(() => { window.__PHFAST = 1; window.__PHSAY = []; window.__PHNOLOGIN = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true }); });
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(H + '/phonics/map.html#ani'); await p.waitForTimeout(400);
  const W = { sec1: ['cv'], sec2: ['cv', 'cv', 'cv'], sec3: ['cvc', 'cvc', 'cvc', 'cvc', 'cvc'] };
  for (const k of Object.keys(W)) { const r = await p.evaluate(async k => { const i = PHM.SC.findIndex(x => x.k === k), cv = PHM.SC.findIndex(x => x.k === 'cv0'), cvc = PHM.SC.findIndex(x => x.k === 'cvc'); await PHM.scPlay(i, 'all'); const st = document.getElementById('stage'), R = st.getBoundingClientRect();
      return { i, cv, cvc, rows: [...st.querySelectorAll('.wrow')].map(w => [...w.querySelectorAll('.bx')].map(b => b.classList.contains('c') ? 'c' : 'v').join('')), over: [...st.querySelectorAll('.bx,.st,.cap')].filter(e => { const q = e.getBoundingClientRect(); return q.width && (q.right > R.right + 2 || q.left < R.left - 2); }).length, cap: st.querySelector('.cap').textContent, nul: /null|undefined/.test(st.textContent) }; }, k);
    ok(/^sec[12]$/.test(k) ? r.i < r.cv : r.i > r.cv && r.i < r.cvc, tag + ' ' + k + ' 位置 ' + r.i);   /* 第一百一十三次（老師 Q7）：子＋母（sec1、sec2）搬到最前面 */
    ok(r.rows.join() === W[k].join(), tag + ' ' + k + ' 子母 框 ' + r.rows.join()); ok(!r.over && !r.nul && /子/.test(r.cap), tag + ' ' + k + ' 超出／null／說明 ' + JSON.stringify(r)); }
  const g = await p.evaluate(() => PHM.STGM() && PHM.STGM()[1].map(j => PHM.SC[j] && PHM.SC[j].k).join()); ok(g === 'cvc,seg,chg,sh2', tag + ' 試煉 第 2 關 段落 ' + g);
  ok(!errs.length, tag + ' 秘密 錯誤 ' + errs.join('|')); await ctx.close(); } };
(async () => { const s = await serve(), br = await chromium.launch();
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) await run(br, vp);
  if (global.SECRET) await global.SECRET(br, HTTP, ok, E);
  await br.close(); s.close(); E.forEach(e => console.log('❌ ' + e)); console.log('拼音 地圖 第七十九次 量測 ' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0); })();
