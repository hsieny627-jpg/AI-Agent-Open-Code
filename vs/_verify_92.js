/* vs/_verify_92.js — 第九十二次（老師 1 甲）：⚔️ 同 一天 再 開 同 一個 主題 ＝ 第 2 次 以後 10 題；上次 錯 幾 題 就 先 出 幾 題 類似 題。
 * node vs/_verify_92.js（只 印 失敗＋一行 總結；假 資料庫、假 成績系統，不 連 真的）
 * 第 1 次：照舊（不 限 10 題）、左 錯 3 題、右 錯 5 題 ➜ 第 2 次：10 題、左 前 3 題／右 前 5 題 ＝ 上次 錯 的 同 一種 題型、不是 同 一題、〔🔁 上次 錯 的 類似 題〕、做完 自己 結束 送 成績、結束 頁「第 2 次」
 * ➜ 錯 12 題（放 進 記憶）＝ 10 題 全部 類似 題 ➜ 第 3 次 照 第 2 次 的 錯題；兩種 模式（各自 闖關、同 一題）＋聽力 主題 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0;
const ok = (c, m) => { n++; if (!c) E.push(m); };
const INIT = (o) => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__VSREC = []; window.__VSMUTE = 1;
  Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true });
  window.__VSIDS = o.ids; window.__CR = { on: 1, t: Date.now() + o.t, set: 'vs', vm: o.vm, t0: 0, d: 600000, left: 600000, tp: o.tp || '', qs: 15 };
  window.__VSLIVE = { poll: (p, ms, cb) => { setTimeout(() => cb(window.__CR), 20); return () => {}; }, set: () => Promise.resolve(true) };
  localStorage.setItem('score_act', String(Date.now())); };
async function game(ctx, o, plan, tag) { const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(INIT, o); await p.goto(SV.url + '/vs/index.html' + '?live=' + o.room);
  await p.waitForSelector('#vok', { timeout: 8000 }); const intro = await p.evaluate(() => document.getElementById('vcv').innerText); if (process.env.DBG) console.log(tag, await p.evaluate(() => JSON.stringify({ S: VS.st() && VS.st().side.map(x => x && [x.id, x.rn]), ls: Object.keys(localStorage) }))); await p.waitForTimeout(100); await p.click('#vok');
  const R = [];
  for (let i = 0; i < 40; i++) {
    const go = await p.waitForFunction(() => { const S = VS.st(); return S && (S.over || (S.cur && !S.cur.rev && !S.cur.wait && document.querySelector('#h0 .vb'))); }, null, { timeout: 20000 }).then(() => 1, () => 0);
    if (!go) { E.push(tag + ' 第 ' + (i + 1) + ' 題 沒有 出來'); break; }
    const st = await p.evaluate(() => { const S = VS.st(), B = VS.bk(); if (S.over) return null; return { r: S.r, q: S.cur.q.map(c => c && { i: c.i, f: B[c.i].f, rd: !!c.rd, tag: /上次 錯 的 類似 題/.test(document.getElementById('h' + S.cur.q.indexOf(c)).innerText) }) }; });
    if (!st) break; R.push(st); if (!plan) { /* 第 1 次：只 玩 8 題 */ }
    const pl = (plan || [])[i] || [1, 1];
    for (const k of await p.evaluate(() => VS.st().cur.ord || [0, 1])) { if (!st.q[k]) continue; await p.waitForFunction(k => { const c = VS.st().cur; return c.rev || !c.q[k].wt; }, k, { timeout: 20000 }); await p.click('#h' + k + ' .vb[data-o="' + (pl[k] ? 0 : 1) + '"]'); await p.waitForTimeout(30); }
    if (o.stopAt && i + 1 >= o.stopAt) { await p.waitForTimeout(400); await p.evaluate(() => window.xForce()); break; }
    await p.waitForFunction(r => { const S = VS.st(); return S.over || (S.r > r && S.cur && !S.cur.rev); }, st.r, { timeout: 30000 }).catch(() => E.push(tag + ' 等 下一題 太 久'));
  }
  await p.waitForTimeout(300);
  const end = await p.evaluate(() => ({ over: VS.st().over, rec: window.__VSREC, max: VS.st().max, gd: VS.st().gd, r: VS.st().r, txt: document.body.innerText, mem: Object.keys(localStorage).filter(k => /^vsr_/.test(k)).map(k => [k, JSON.parse(localStorage.getItem(k))]) }));
  errs.forEach(e => E.push(tag + ' 錯誤 ' + e)); await p.close(); return { R, end, intro }; }
let SV = null;   /* 2026-12-25：用網址打開（file:// 重新整理會忘記東西 ＝ 以前「每次結果不一樣」的原因；tools/serve.js）*/
(async () => { SV = await require('../tools/serve.js').serve(); const br = await chromium.launch();
  try { for (const [vm, tp, room] of [['e', '', '0304'], ['c', '', '0402'], ['c', 'l3l', '0304']]) {
      const tag = '模式 ' + vm + (tp ? ' 聽力 ' + tp : ''), ctx = await br.newContext({ viewport: [1180, 820] && { width: 1180, height: 820 }, hasTouch: true });
      await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { const u = r.request().url(); if (r.request().method() === 'GET' && /\/cr\.json/.test(u)) return r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: 'null' }); if (!/\/crw\//.test(decodeURIComponent(u))) E.push('想 連 真的：' + u.slice(0, 140)); r.abort(); });
      await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"dup":[]}' }));
      const cls = room.slice(1), A = cls + '01', B = cls + '02';
      /* 第 1 次：左 錯 3、右 錯 5 */
      const P1 = [[0, 0], [1, 0], [0, 0], [1, 0], [0, 0], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]];
      const g1 = await game(ctx, { room, vm, tp, t: 1001, ids: [A, B], stopAt: 12 }, P1, tag + ' 第 1 次');
      const lim1 = tp ? 10 : 0; ok(!g1.end.max, tag + ' 第 1 次 不 應該 有 10 題 限制'); ok(g1.R.length === 12 && g1.end.gd, tag + ' 第 1 次 題數 ' + g1.R.length);
      const wA = g1.R.map((r, i) => (P1[i] || [1, 1])[0] ? null : r.q[0]).filter(Boolean), wB = g1.R.map((r, i) => (P1[i] || [1, 1])[1] ? null : r.q[1]).filter(Boolean);
      const mA = g1.end.mem.find(m => m[0].endsWith('_' + A)), mB = g1.end.mem.find(m => m[0].endsWith('_' + B));
      ok(mA && mA[1].n === 1 && mA[1].w.length === wA.length && mB && mB[1].w.length === wB.length, tag + ' 第 1 次 錯題 沒有 記 ' + JSON.stringify(g1.end.mem).slice(0, 200) + ' 要 ' + wA.length + '／' + wB.length);
      { const pq = await ctx.newPage(); await pq.goto(SV.url + '/vs/index.html'); if (process.env.DBG) console.log(await pq.evaluate(() => JSON.stringify(Object.keys(localStorage).filter(k => /vsr/.test(k)).map(k => k + '=' + localStorage.getItem(k))))); await pq.close(); }
      /* 第 2 次：全部 答對 */
      const g2 = await game(ctx, { room, vm, tp, t: 1002, ids: [A, B], stopAt: 12 }, null, tag + ' 第 2 次');
      ok(g2.end.max === 10 && g2.R.length === 12 && g2.end.gd && g2.end.over, tag + ' 第 2 次 目標 10 題 做完 沒有 繼續 到 時間 到 ' + g2.R.length + ' max ' + g2.end.max);
      ok(/第 2 次/.test(g2.intro) && /10 題/.test(g2.intro), tag + ' 開場 沒有 說 第 2 次 10 題 ' + g2.intro.slice(0, 200));
      
      ok(g2.end.rec.length === 2 && g2.end.rec.every(x => x.n === 12), tag + ' 第 2 次 成績 沒有 送 ' + JSON.stringify(g2.end.rec));
      for (const [k, W, nm] of [[0, wA, '左'], [1, wB, '右']]) { const rd = g2.R.map(r => r.q[k]).filter(c => c.rd);
        const want = Math.min(W.length, 10);   /* 2026-12-29 老師訊息 140：每個人各出自己上次錯的類似題（以前同一題的模式輪流）*/
        if (want != null) { ok(g2.R.slice(0, Math.min(10, want + 3)).filter(r => r.q[k].rd).length === want && rd.length === want /* 2026-12-29：跟對面會撞題的時候，晚一題再出（兩個人的題目一定不同，老師訊息 140）*/, tag + ' ' + nm + ' 前 ' + want + ' 題 不是 類似 題 ' + g2.R.map(r => r.q[k].rd ? 1 : 0).join(''));
          ok(rd.map(c => c.f).sort().join() === W.slice(0, want).map(c => c.f).sort().join() && rd.every(c => W.some(w => w.f === c.f && w.i !== c.i)), tag + ' ' + nm + ' 類似 題 題型 不對 或 同 一題 ' + JSON.stringify(rd.map(c => c.f)) + ' 要 ' + JSON.stringify(W.map(c => c.f))); }
        else ok(rd.length >= Math.min(W.length, 1) && g2.R.slice(0, Math.max(wA.length, wB.length)).every(r => r.q[0].rd || r.q[1].rd), tag + ' ' + nm + ' 同 一題 模式 前面 不是 類似 題 ' + g2.R.map(r => (r.q[0].rd ? 'L' : '') + (r.q[1].rd ? 'R' : '') || '-').join(','));
        ok(rd.every(c => c.tag), tag + ' ' + nm + ' 類似 題 沒有 寫〔🔁 上次 錯 的 類似 題〕'); }
      /* 錯 12 題 ➜ 第 3 次 10 題 全部 類似 題（左）*/
      const f0 = g1.R[0].q[0].f;
      const pg = await ctx.newPage(); await pg.goto(SV.url + '/vs/index.html');
      await pg.evaluate(([A, B, f, items]) => { const ks = Object.keys(localStorage).filter(k => /^vsr_/.test(k)); ks.forEach(k => { const v = JSON.parse(localStorage.getItem(k)); if (k.endsWith('_' + A)) v.w = items; else v.w = []; localStorage.setItem(k, JSON.stringify(v)); }); },
        [A, B, f0, Array.from({ length: 12 }, (_, i) => g1.R[i % g1.R.length].q[0]).map(c => ({ f: c.f, i: c.i }))]); await pg.close();
      const g3 = await game(ctx, { room, vm, tp, t: 1003, ids: [A, B], stopAt: 12 }, null, tag + ' 第 3 次');
      ok(g3.R.length === 12 && g3.R.slice(0, 10).every(r => r.q[0].rd), tag + ' 錯 12 題 ➜ 10 題 沒有 全部 類似 題 ' + g3.R.map(r => r.q[0].rd ? 1 : 0).join(''));
      ok(/第 3 次/.test(g3.intro), tag + ' 第 3 次 開場 沒有 寫 第 3 次');
      await ctx.close(); } }
  finally { await br.close(); SV.close(); }
  E.slice(0, 40).forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + '⚔️ 第 2 次 10 題 量測 ' + n + ' 項，失敗 ' + E.length); process.exit(E.length ? 1 : 0); })();
