/* g3mid/_verify_115.js — 第一百一十五次：⚡ 現場任務（自己 答）三、四年級 期中 遊戲 結束 ＝ 本班 即時 排行榜＋〔🔁 再一次〕，
 * 〔再玩一次〕〔換一個遊戲〕看不到；錯題 還 沒 聽完（按鈕 鎖著）不 換；平常（不是 現場任務）照舊。只 印 失敗。 */
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
  for (const pg of ['g3mid/index.html', 'midterm/index.html']) for (const live of [1, 0]) for (const lock of [0, 1]) {
    const T = pg + (live ? ' 現場' : ' 平常') + (lock ? ' 鎖著' : '') + '：', p = await b.newPage({ viewport: { width: 1024, height: 768 } }), er = []; p.on('pageerror', e => er.push(e.message));
    await p.route(/script\.google|firebase|gstatic|googleapis/, r => r.abort());
    await p.addInitScript(() => { window.__SCORE_TEST_OFF = 1; window.__PHLIVE = { on: () => true, get: () => Promise.resolve({ '30401': { n: 10, ok: 9, s: 90, t: 7 }, '30412': { n: 10, ok: 8, s: 80, t: 7 }, '30405': { n: 8, ok: 8, s: 100, t: 6 } }), poll() { return () => {}; }, set() { return Promise.resolve(); } }; });
    await p.goto('file://' + path.resolve(__dirname, '..', pg)); await p.waitForTimeout(800);
    await p.evaluate(([live, lock]) => { window.__AG = 0; if (live) { try { SCID = '30412'; } catch (e) { window.SCID = '30412'; } CR = CR || {}; CR.cfg = { m: 'self' }; CR.room = '0304'; CR.t = 7; CR.pn = { '30412': { n: 10, ok: 8 } }; }
      const d = document.createElement('div'); d.id = 'fakeEnd'; d.innerHTML = '<div class="btns"><button id="ag2"' + (lock ? ' disabled' : '') + '>🔁 再玩一次</button><button>🎮 換一個遊戲</button></div>'; document.body.appendChild(d); d.querySelector('#ag2').onclick = () => { window.__AG++; }; }, [live, lock]);
    await p.waitForTimeout(2600);
    const r = await p.evaluate(() => ({ lb: !!document.querySelector('#fakeEnd .lbw'), hid: getComputedStyle(document.querySelector('#fakeEnd .btns')).display === 'none', rows: document.querySelectorAll('#fakeEnd .lbr').length, txt: (document.querySelector('#fakeEnd .lbw') || {}).innerText || '' }));
    if (live && !lock) { ok(r.lb && r.hid, T + '沒有 換 成 排行榜 ' + JSON.stringify(r)); ok(r.rows >= 2 && !/30405/.test(r.txt), T + '排行榜 只 算 這 一場 ' + r.rows); ok(/你/.test(r.txt), T + '沒有 標 你');
      await p.evaluate(() => document.getElementById('lbAgain').click()); await p.waitForTimeout(200); ok(await p.evaluate(() => window.__AG === 1), T + '〔🔁 再一次〕沒有 重新 開始'); }
    else ok(!r.lb && !r.hid, T + '不該 換 ' + JSON.stringify(r));
    ok(!er.length, T + er.join('|')); await p.close(); }
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('現場任務 結束 排行榜 量測 ' + n + ' 項，失敗 ' + F.length); process.exit(F.length ? 1 : 0); })();
