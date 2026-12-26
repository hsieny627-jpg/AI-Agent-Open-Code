/* lesson/_verify_next.js — 換頁以後，新的一頁一定自己演完（老師 2026-12-27：四年級期末句型第 17 頁只出現「你的」就停住）
 *   node lesson/_verify_next.js                       用 lesson/_page.html 的 16 個網頁全部量（約 2 分鐘）
 *   node lesson/_verify_next.js g4sent g3l3/b1        只量這幾個
 * 每一頁兩種做法：① 還在演的時候按〔⏸️ 暫停〕② 還在演的時候點一個字（會自己暫停）➜ 按〔下一個〕、〔上一個〕、〔再一次〕、從目次進去 ➜ 新的一頁都要演完，按鈕要變回〔⏸️ 暫停〕 */
const { chromium } = require('playwright'), path = require('path'), R = path.join(__dirname, '..');
const ALL = ['g3sent', 'g4sent', 'g3l34', 'g4l34', 'g3l3', 'g3l3/b1', 'g3l3/b2', 'g3l3/b3', 'g3l3/b4', 'g3l3/b5', 'g3l3/b6', 'g4l3', 'review2', 'dream', 'dream/g3'], DS = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
let n = 0; const E = [], T = (c, m) => { n++; if (!c) E.push(m); };
(async () => { const br = await chromium.launch(), t0 = Date.now();
  for (const d of DS) { const p = await br.newPage({ viewport: { width: 1180, height: 820 } }); p.on('pageerror', e => T(0, d + ' JS 錯誤 ' + e.message.slice(0, 120))); await p.route('**/*', r => /firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCORE_TEST_OFF = 1; window.__L34NOLOGIN = 1; window.__SK4OFF = 1; window.__DRNOWARM = 1; window.__R2OPEN = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 40); return Promise.resolve(); }; });
    await p.goto('file://' + path.join(R, d, 'index.html')); await p.waitForTimeout(400); const N = await p.evaluate(() => SC.length); T(N > 5, d + ' 頁數不對 ' + N);
    for (const how of ['pause', 'tap']) for (let i = 0; i < N; i++) { await p.evaluate(i => window.__L34.playMode('T', i), i); await p.waitForTimeout(50);
      const go = ['next', 'prev', 'again', 'toc'][(i + (how === 'tap' ? 1 : 0)) % 4], k = go === 'next' && i + 1 >= N ? 'again' : go === 'prev' && !i ? 'next' : go;
      const pz = await p.evaluate(how => { const A = window.__L34.A; if (how === 'tap') { const w = document.querySelector('#card .row .w.in .lt') || document.querySelector('#card .szt b,#card .row .w'); if (w) w.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); } if (!A.pause && A.busy) document.querySelector('#cPause').click(); return A.pause; }, how);
      await p.evaluate(([k, i]) => { if (k === 'toc') { document.querySelector('#aToc').click(); window.__L34.playMode('T', i); } else document.querySelector(k === 'next' ? '#cNext' : k === 'prev' ? '#cPrev' : '#cAgain').click(); }, [k, i]);
      const ok = await p.waitForFunction(() => !window.__L34.A.busy, null, { timeout: 7000 }).then(() => 1, () => 0), s = await p.evaluate(() => ({ t: document.querySelector('#cPause').textContent, on: document.querySelector('#cPause').classList.contains('on') || document.body.classList.contains('paused') }));
      T(ok, d + ' 第 ' + (i + 1) + ' 頁按' + { pause: '暫停', tap: '一個字' }[how] + '再按「' + k + '」：新的一頁停住了' + (pz ? '' : '（那時候沒有暫停）')); T(/暫停/.test(s.t) && !s.on, d + ' 第 ' + (i + 1) + ' 頁「' + k + '」以後，按鈕沒有變回〔暫停〕：' + s.t); if (!ok) await p.evaluate(() => { if (window.__L34.A.pause) document.querySelector('#cPause').click(); }); }
    await p.close(); }
  await br.close(); E.slice(0, 40).forEach(x => console.log('❌ ' + x)); console.log((E.length ? '❌' : '✅') + ' 換頁以後自己演完：' + DS.length + ' 個網頁，' + n + ' 項，' + E.length + ' 個失敗（' + Math.round((Date.now() - t0) / 1000) + ' 秒）'); process.exit(E.length ? 1 : 0); })();
