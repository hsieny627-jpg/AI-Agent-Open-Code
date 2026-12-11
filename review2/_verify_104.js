/* review2/_verify_104.js — 2026-12-11 第一百零四次 老師 3：🧩 句子 的 秘密 ⚡ 三年級 也 可以、🏁 25 題 闖關（遊戲 1～9 混在一起）（只印 失敗 項）
 * 平板 secret.html?live=0304（假 Firebase）：SCG ＝ 3；老師 開 pk 15 ＝ 25 題、每 題 有 __g（1～9 都 有）；每 題 1 秒 時間 到 ➜ 綠底 答錯頁 ➜ 下一題 ➜ 25 題 做完 送 g3gm_r2-s15（25 題）；
 * 四年級 ?live=0402 ＝ SCG 4；大螢幕 304 打開〔📗 第三、四課＋期末〕有〔🧩 句子 的 秘密〕、遊戲 12 個（含 🏁 25 題 闖關）；沒有 JS 錯誤。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
(async () => { const b = await chromium.launch();
  for (const [room, id, g] of [['0304', '30430', 3], ['0402', '40230', 4]]) {
    const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.route(/script\.google\.com|firebaseio|firebasedatabase|googleapis/, r => r.abort());
    await p.addInitScript(id => { window.__SSNOLOGIN = 1; window.SCID = id; window.__CR = null; window.__CRP = {}; window.SENT = [];
      window.__SSLIVE = { poll: (k, ms, cb) => { const f = () => cb(window.__CR); f(); const t = setInterval(f, 200); return () => clearInterval(t); }, set: (k, v) => { const m = /crp\/(\d+)$/.exec(k); if (m) __CRP[m[1]] = v; return Promise.resolve(true); } };
      HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => { a.onended && a.onended(); a.dispatchEvent(new Event('ended')); }, 20); return Promise.resolve(); }; }, id);
    await p.goto('file://' + path.join(__dirname, 'secret.html') + '?live=' + room); await p.waitForTimeout(400);
    await p.evaluate(id => { document.querySelectorAll('.scov,.ov,#scov').forEach(o => o.remove()); window.scQAdd = o => SENT.push(o); window.scLive = () => true; window.scFlush = () => {}; SCID = id; for (const k in SSG) if (+k <= 9) SSG[k].sec = 1; }, id);
    ok(await p.evaluate(() => SCG) === g, room + ' SCG 應該 ' + g);
    if (g === 4) { await p.close(); continue; }
    await p.evaluate(() => { __CR = { on: 1, t: Date.now(), set: 'r2s', pk: '15', d: 6e5, left: 6e5 }; }); await p.waitForTimeout(3200);
    const s0 = await p.evaluate(() => { const G = SScur(); return { t: document.getElementById('gT').textContent, n: G && G.qs.length, gs: G ? [...new Set(G.qs.map(q => q.__g))].sort().join('') : '' }; });
    ok(/25 題 闖關/.test(s0.t) && s0.n === 25 && s0.gs === '123456789', '25 題 闖關 開始 ' + JSON.stringify(s0));
    for (let i = 0; i < 25; i++) { const a = await p.evaluate(() => document.getElementById('gA').innerText); if (i < 3) ok(/[^\s]/.test(a) && !/undefined/.test(a), '第 ' + (i + 1) + ' 題 沒有 說明 ' + a);
      await p.waitForFunction(() => (document.getElementById('fb').classList.contains('on') && !document.getElementById('fbN').disabled) || document.getElementById('end').classList.contains('on'), null, { timeout: 15000 }).catch(() => {});
      if (await p.evaluate(() => document.getElementById('end').classList.contains('on'))) break;
      if (process.env.DBG) console.log(i, JSON.stringify(await p.evaluate(() => { const G = SScur(); return [G.id, G.k, G.qs.length, G.res.length, G.qs[G.k] && G.qs[G.k].__g]; })));
      await p.evaluate(() => document.getElementById('fbN').click()); await p.waitForTimeout(150); }
    await p.waitForTimeout(500);
    const e = await p.evaluate(() => ({ end: document.getElementById('end').classList.contains('on'), s: SENT.map(o => o.set + ':' + o.qs.length) }));
    ok(e.end && e.s.join() === 'g3gm_r2-s15:25', '25 題 做完 成績 ' + JSON.stringify(e));
    ok(!er.length, room + ' 錯誤 ' + er.slice(0, 3).join('|')); await p.close(); }
  await b.close(); console.log((bad ? '❌ ' : '✅ ') + 'review2 第一百零四次 句子 的 秘密 三年級＋25 題 ' + n + ' 項 ' + bad + ' 失敗'); process.exit(bad ? 1 : 0);
})();
