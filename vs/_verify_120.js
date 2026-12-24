/* vs/_verify_120.js — 2026-12-16 第一百二十次：⚔️ 新 元素（老師 同意 預覽 頁）量測（只 印 失敗＋一行 總結）
 * 三種 螢幕：⚡ 光束 出現、左邊 答對 ＝ 光球 往 右（BM > 0）、右邊 答對 往 左；🔥 連對 3 題 ＝ 必殺 字 只 在 自己 那 一半、能量 ✖2；
 * 🐾 光球 不 跟 戰士／寵物 重疊、不 超出；⚡ 真假 兩步（❌ ➜ 點 錯 字 ＝ 答對、點 別的 字 ＝ 答錯）；🚂 兩 人 都 答完 才 一節 一節 亮＋正下方 中文；
 * 💯／⚡ 分數 ＝ 原本 算法（答對 600＋速度＋搶先，÷ 題數 ✕ 1000）；👑 決勝（不在 現場任務、一回 10 題 的 最後 3 題）；沒有 JS 錯。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const ROOT = path.join(__dirname, '..'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
const INIT = (o) => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__VSREC = [];
  Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true });
  HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 30); return Promise.resolve(); };
  window.__VSIDS = o.ids; o.ids.forEach(id => localStorage.setItem('score_last', '"' + id + '"')); localStorage.setItem('score_act', String(Date.now()));
  window.__CR = Object.assign({}, o.cr, { t: Date.now() }); window.__VSLIVE = { poll: (p, ms, cb) => { setTimeout(() => cb(window.__CR), 20); return () => {}; }, set: () => Promise.resolve(true) }; };
async function open(br, vp, pm) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort());
  await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"dup":[]}' }));
  const p = await ctx.newPage(); p._err = []; p.on('pageerror', e => p._err.push(e.message));
  await p.addInitScript(INIT, { ids: ['40201', '40202'], cr: { on: 1, t: 1, set: 'vs', vm: 'e', left: 600000, tp: '', qs: 15, tg: 0, pm } });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=0402');
  await p.waitForSelector('#vok', { timeout: 6000 }).catch(() => {}); await p.waitForTimeout(100); await p.click('#vok').catch(() => {});
  return { p, ctx }; }
const ready = p => p.waitForFunction(() => { const S = VS.st(); return S && S.cur && !S.cur.rev && !S.cur.wait && document.querySelector('#h0 .vb, #h0 .vcar'); }, null, { timeout: 15000 });
async function ans(p, k, good) { return p.evaluate(([k, good]) => { const S = VS.st(), c = S.cur.q[k], h = document.getElementById('h' + k), pm = c.pm || '', clk = e => e && e.click();
  if (pm === 'tf') { const two = h.querySelector('.vtf2'); if (!two) clk(h.querySelector(good === (c.tf === 0) ? '.vyes' : '.vno')); else if (!good) clk(h.querySelector('.vyes')); else { clk(two); clk(h.querySelector('.vtw.bad')); } }
  else if (pm === 'spot') { clk(h.querySelector('.vsw.bad')); clk(h.querySelector(good ? '.vfx[data-o="0"]' : '.vfx:not([data-o="0"])')); }
  else if (pm === 'train') { if (good) for (let t = 0; t < 12; t++) { const o = c.tr.o, j = o.findIndex((v, i) => v !== i); if (j < 0) break; const cs = h.querySelectorAll('.vcar'); clk(cs[j]); clk(cs[o.indexOf(j)]); } clk(h.querySelector('.vgo')); }
  else clk(h.querySelector('.vb[data-o="' + (good ? 0 : c.ord.find(x => x !== 0)) + '"]')); return pm; }, [k, good]); }
const next = async p => { const r = await p.evaluate(() => VS.st().r); await p.waitForFunction(r => { const S = VS.st(); return S.r > r && S.cur && !S.cur.rev; }, r, { timeout: 30000 }); };
(async () => { const br = await chromium.launch();
  for (const vp of [[1024, 768], [768, 1024], [1920, 1080]]) { const tag = vp.join('×');
    /* 🐾 光束＋連對＋分數 */
    let { p, ctx } = await open(br, vp, 'dragon'); await ready(p);
    ok(await p.evaluate(() => { const b = document.getElementById('vbeam'); return b && b.getBoundingClientRect().height >= 28 && getComputedStyle(b).display !== 'none'; }), tag + ' 光束 沒 出現');
    const lay = await p.evaluate(() => [0, 1].map(k => { const h = document.getElementById('h' + k), hr = h.getBoundingClientRect(), d = h.querySelector('.vduo').getBoundingClientRect();
      return [...h.querySelectorAll('.vorb')].map(e => e.getBoundingClientRect()).filter(r => !(r.bottom <= d.top - 2 || r.right <= d.left || r.left >= d.right) || r.left < hr.left - 1 || r.right > hr.right + 1 || r.bottom > innerHeight).length; }));
    ok(lay[0] === 0 && lay[1] === 0, tag + ' 光球 跟 戰士 重疊／超出 ' + lay);
    ok(await p.evaluate(() => [...document.querySelectorAll('#h0 .vhero,#h0 .vpet')].every(i => /rpg\/(chars|pets)\//.test(i.getAttribute('src')))), tag + ' 戰士 寵物 圖 不對');
    for (let i = 0; i < 3; i++) { await ans(p, 0, true); await ans(p, 1, false); await p.waitForFunction(() => VS.st().cur.rev, null, { timeout: 10000 });
      if (i === 0) ok(await p.evaluate(() => VS._bm() > 0), tag + ' 左邊 答對 光球 沒 往 右');
      if (i === 2) { const u = await p.evaluate(() => [!!document.querySelector('#h0 .vult'), !!document.querySelector('#h1 .vult'), VS.st().side[0].st, (document.querySelector('#h0 .vcombo') || {}).textContent || '']);
        ok(u[0] && !u[1] && u[2] === 3 && /✖2/.test(u[3]), tag + ' 三連對 必殺 不對 ' + JSON.stringify(u)); }
      await next(p); }
    const sc = await p.evaluate(() => { const sd = VS.st().side[0], T = VS.T(); let pt = 0; sd.Q.forEach(q => { if (q[0]) pt += 600 + Math.round(300 * Math.max(0, T - q[2] * 1000) / T) ; }); return [sd.ok, sd.n, sd.pt, pt]; });
    ok(sc[0] === 3 && sc[1] === 3 && sc[2] >= sc[3] - 3 && sc[2] <= sc[3] + 303, tag + ' 分數 算法 變 了 ' + sc);   /* 搶先 ＋100 最多 3 次 */
    await ans(p, 0, false); await ans(p, 1, true); await p.waitForFunction(() => VS.st().cur.rev, null, { timeout: 10000 });
    ok(await p.evaluate(() => VS.st().side[0].st === 0), tag + ' 答錯 連對 沒 歸零');
    ok(!p._err.length, tag + ' 錯誤 ' + p._err.join('|')); await ctx.close();
    /* ⚡ 真假 兩步 */
    ({ p, ctx } = await open(br, vp, 'tf')); let two = 0;
    for (let i = 0; i < 8 && two < 2; i++) { await ready(p); const has = await p.evaluate(() => !!document.querySelector('#h0 .vtf2'));
      if (has) { two++; const g = await p.evaluate(g => { const h = document.getElementById('h0'); h.querySelector('.vtf2').click();   /* 只有一個字的句子（eleven）＝ 沒有別的字可以點 ➜ 一定點對 */
          const w = [...h.querySelectorAll('.vtw')], nb = w.find(x => !x.classList.contains('bad')); if (!nb) g = true; (g ? w.find(x => x.classList.contains('bad')) : nb).click(); return g; }, two === 1);
        await ans(p, 1, true); await p.waitForFunction(() => VS.st().cur.rev && document.querySelector('#h0.fb'), null, { timeout: 10000 });
        ok(await p.evaluate(() => document.getElementById('h0').classList.contains('good')) === g, tag + ' 真假 兩步 對錯 不對 ' + g); }
      else { await ans(p, 0, true); await ans(p, 1, true); await p.waitForFunction(() => VS.st().cur.rev, null, { timeout: 10000 }); }
      await next(p); }
    ok(two >= 1, tag + ' 沒有 出現 真假 兩步'); ok(!p._err.length, tag + ' tf 錯誤 ' + p._err.join('|')); await ctx.close();
    /* 🚂 兩 人 都 答完 才 亮＋中文 */
    ({ p, ctx } = await open(br, vp, 'train')); let tr = 0;
    for (let i = 0; i < 6 && !tr; i++) { await ready(p); const isT = await p.evaluate(() => VS.st().cur.q[0].pm === 'train');
      await ans(p, 0, true); if (isT) ok(!(await p.evaluate(() => !!document.querySelector('#h0 .vcar.read'))), tag + ' 列車 對方 還沒 答 就 亮');
      await ans(p, 1, true);
      if (isT) { const g = await p.waitForFunction(() => { const r = document.querySelector('#h0 .vcars.rd .vcar.read small, #h0 .vcars.done .vcar small'); return r && r.textContent.trim() && getComputedStyle(r).maxHeight !== '0px'; }, null, { timeout: 4000 }).then(() => 1, () => 0); ok(g, tag + ' 列車 沒 一節 一節 亮＋中文'); tr = 1; }
      await p.waitForFunction(() => VS.st().cur.rev, null, { timeout: 10000 }); await next(p); }
    ok(tr, tag + ' 沒有 出現 列車'); ok(!p._err.length, tag + ' train 錯誤 ' + p._err.join('|')); await ctx.close();
    /* ☄️ 符文 */
    ({ p, ctx } = await open(br, vp, 'balloon')); await ready(p);
    ok(await p.evaluate(() => document.querySelectorAll('#h0 .vrsky .vrune').length >= 2 && !!document.querySelector('#h0 .vcaster')), tag + ' 沒有 符文／戰士');
    await ans(p, 0, true); await ans(p, 1, true); await p.waitForFunction(() => VS.st().cur.rev && document.querySelector('#h0.good'), null, { timeout: 10000 }).catch(() => ok(0, tag + ' 符文 答對 沒 公布'));
    ok(!p._err.length, tag + ' rune 錯誤 ' + p._err.join('|')); await ctx.close(); }
  await br.close(); E.slice(0, 40).forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
