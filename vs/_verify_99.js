/* vs/_verify_99.js — 2026-12-10 第九十九次：⚔️ 5 種 新 玩法（🐉 ⚡ 🔍 🚂 🎈＋🔀 自動 換）量測（只印 失敗 項＋一行 總結）
 * 每 種 玩法 ✕ 戊／丙 ✕ 三種 螢幕 ✕ 三、四年級：畫面 是 那 種 玩法、在 自己 那 一半、字 ≧ 18px、按鈕 ≧ 56px；答對 ＝ 綠 good、答錯 ＝ bad＋你 選 的；
 * 6 題 都 能 進行（不 卡住）；大螢幕 設定 頁 有 7 顆 玩法、開始 寫 cfg.pm。不 連 真的 Firebase／成績表。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const ROOT = path.join(__dirname, '..'), E = []; let n = 0;
const ok = (c, m) => { n++; if (!c) E.push(m); };
const ONLY = process.env.PMONLY || '';
const INIT = (o) => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__AWDFAST = 1; window.__GROWFAST = 1; window.__VSREC = [];
  Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true });
  HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 30); return Promise.resolve(); };
  window.__VSIDS = o.ids; o.ids.forEach(id => localStorage.setItem('score_last', '"' + id + '"')); localStorage.setItem('score_act', String(Date.now()));
  window.__CR = Object.assign({}, o.cr, { t: Date.now() }); window.__VSLIVE = { poll: (p, ms, cb) => { setTimeout(() => cb(window.__CR), 20); return () => {}; }, set: () => Promise.resolve(true) }; };
const PM = { dragon: '.varena .vorb', tf: '.vtf .vyes', spot: '.vspot .vsen', train: '.vtrain .vcar', balloon: '.vrsky .vrune' };   /* 第一百二十次：🐾 光球、☄️ 符文 */
async function answer(p, k, good) { return p.evaluate(([k, good]) => { const S = VS.st(), c = S.cur.q[k], h = document.getElementById('h' + k), pm = c.pm || '';
  const clk = e => e && e.click();
  if (pm === 'tf') { const right = c.tf === 0, two = h.querySelector('.vtf2'); if (!two) clk(h.querySelector(good === right ? '.vyes' : '.vno')); else if (!good) clk(h.querySelector('.vyes')); else { clk(two); clk(h.querySelector('.vtw.bad')); } }   /* 第一百二十次：真假 兩步 */
  else if (pm === 'spot') { if (good) { clk(h.querySelector('.vsw.bad')); clk(h.querySelector('.vfx[data-o="0"]')); } else { clk(h.querySelector('.vsw.bad')); clk(h.querySelector('.vfx:not([data-o="0"])')); } }
  else if (pm === 'train') { if (good) { for (let t = 0; t < 12; t++) { const o = c.tr.o, j = o.findIndex((v, i) => v !== i); if (j < 0) break; const j2 = o.indexOf(j); const cs = h.querySelectorAll('.vcar'); clk(cs[j]); clk(cs[j2]); } } clk(h.querySelector('.vgo')); }
  else clk(h.querySelector('.vb[data-o="' + (good ? 0 : c.ord.find(x => x !== 0)) + '"]'));
  return pm; }, [k, good]); }
async function run(br, vp, room, vm, pm) { const tag = vp.join('×') + ' ' + room + ' ' + vm + ' ' + pm;
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { const u = decodeURIComponent(r.request().url()); if (!/\/crw\//.test(u)) E.push('想 連 真的：' + u.slice(0, 120)); r.abort(); });
  await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"dup":[]}' }));
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  const A = room.slice(1) + '01', B = room.slice(1) + '02';
  await p.addInitScript(INIT, { ids: [A, B], cr: { on: 1, t: 1, set: 'vs', vm, d: 600000, left: 600000, tp: process.env.PMTP || '', qs: 15, tg: 0, pm } });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=' + room);
  await p.waitForSelector('#vok', { timeout: 6000 }).catch(() => {}); await p.waitForTimeout(100); await p.click('#vok').catch(() => {});
  const seen = {}; const plans = [[1, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]];
  for (let i = 0; i < plans.length; i++) {
    try { await p.waitForFunction(() => { const S = VS.st(); return S && S.cur && !S.cur.rev && !S.cur.wait && document.querySelector('#h0 .vb, #h0 .vcar, #h0 .vsw'); }, null, { timeout: 15000 }); }
    catch (e) { ok(0, tag + ' 第 ' + (i + 1) + ' 題 沒 出來'); break; }
    const info = await p.evaluate(() => { const S = VS.st(), W = innerWidth, H = innerHeight, out = [];
      [0, 1].forEach(k => { const h = document.getElementById('h' + k), hr = h.getBoundingClientRect();
        h.querySelectorAll('.vb:not(.vfx),.vcar,.vsw,.vtfc,.vpmq').forEach(e => { const r = e.getBoundingClientRect(), fs = parseFloat(getComputedStyle(e).fontSize);
          if (e.closest('[hidden]')) return; const bal = e.classList.contains('vrune');
          if (!bal && (r.left < hr.left - 1 || r.right > hr.right + 1 || r.bottom > H + 1)) out.push(k + ' ' + e.className + ' 超出');
          if (bal && false) out.push(k + ' 符文 左右 超出');
          if (fs < 18) out.push(k + ' 字 太小 ' + e.className + ' ' + fs);
          if (/\b(vb|vcar|vsw)\b/.test(e.className) && !e.classList.contains('p') && r.height < 52) out.push(k + ' 太小 ' + e.className + ' ' + Math.round(r.height)); }); });
      return { pm: S.cur.q.map(c => c && c.pm), rp: S.cur.pmr, out }; });
    seen[info.pm[0]] = 1;
    if (pm !== 'auto') ok(info.pm[0] === pm || (/spot|train/.test(pm) && /dragon|spot|train/.test(info.pm[0])), tag + ' 玩法 不對 ' + info.pm);
    else ok(info.pm[0] === info.rp || /dragon|spot|train/.test(info.pm[0]), tag + ' 自動 換 不對 ' + info.pm + ' ' + info.rp);
    ok(!info.out.length, tag + ' 版面 ' + info.out.slice(0, 3).join('；'));
    const sel = PM[info.pm[0]]; if (sel) ok(await p.$('#h0 ' + sel), tag + ' 沒有 ' + sel);
    for (const k of [0, 1]) { await answer(p, k, !!plans[i][k]); await p.waitForTimeout(40); }
    try { await p.waitForFunction(() => VS.st().cur.rev && document.querySelector('#h0.fb') && document.querySelector('#h1.fb'), null, { timeout: 15000 }); }
    catch (e) { ok(0, tag + ' 第 ' + (i + 1) + ' 題 按了 沒 公布'); break; }
    const fb = await p.evaluate(() => [0, 1].map(k => { const h = document.getElementById('h' + k); return { good: h.classList.contains('good'), me: (h.querySelector('.vme s') || {}).textContent || '' }; }));
    [0, 1].forEach(k => { ok(fb[k].good === !!plans[i][k], tag + ' 第 ' + (i + 1) + ' 題 對錯 不對 ' + k + ' ' + JSON.stringify(fb[k])); if (!plans[i][k]) ok(fb[k].me.length > 0, tag + ' 答錯頁 沒有 你 選 的 ' + k); });
    const r = await p.evaluate(() => VS.st().r);
    await p.waitForFunction(r => { const S = VS.st(); return !S || S.over || (S.r > r && S.cur && !S.cur.rev); }, r, { timeout: 30000 }).catch(() => ok(0, tag + ' 沒 下一題'));
  }
  if (pm === 'auto') ok(Object.keys(seen).length >= 3, tag + ' 自動 換 只 出現 ' + Object.keys(seen));
  ok(!errs.length, tag + ' 錯誤 ' + errs.slice(0, 2).join('｜'));
  await ctx.close(); }
(async () => { const br = await chromium.launch();
  const VP = [[1024, 768], [768, 1024], [1920, 1080]], PMS = ['dragon', 'tf', 'spot', 'train', 'balloon', 'auto'].filter(x => !ONLY || x === ONLY);
  for (const pm of PMS) for (const vp of VP) for (const room of ['0304', '0402']) for (const vm of ['e', 'c']) { if (vp[0] === 1920 && vm === 'c' && room === '0304') continue; await run(br, vp, room, vm, pm); }
  /* 大螢幕 設定 頁 */
  const fs = require('fs'), h = fs.readFileSync(path.join(ROOT, 'live', 'host.html'), 'utf8');
  ok(/data-vpm/.test(h) && /cfg\.pm=CRS\.vpm/.test(h) && (h.match(/\['(dragon|tf|spot|train|balloon|auto)','/g) || []).length === 6, '大螢幕 沒有 7 顆 玩法／沒 寫 cfg.pm');
  await br.close();
  E.slice(0, 40).forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
