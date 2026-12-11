/* live/_verify_104.js — 2026-12-11 第一百零四次 老師 9：頒獎 典禮 每 一次 完全 不同（只印 失敗 項）
 * host.html 連續 演 20 場：任何 連續 6 場 主題 都 不 重複（最近 5 場 不 再 用）；和弦 進行、主旋律 音色 跟 上一場 都 不同；10 個 主題 都 出現 過。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route(/script\.google\.com|firebaseio|firebasedatabase|googleapis/, r => r.abort());
  await p.addInitScript(() => { window.__AWDFAST = 1; window.__AWDMUTE = 1; });
  await p.goto('file://' + path.join(__dirname, 'host.html')); await p.waitForTimeout(500);
  const r = await p.evaluate(() => { const h = document.createElement('div'); document.body.appendChild(h); const out = [];
    for (let i = 0; i < 20; i++) { AWD.play(h, { title: '🏆 測試', rows: [{ rk: 1, nm: 'A' }, { rk: 2, nm: 'B' }] }); out.push({ th: h._aw.th.k, m: h._aw.music.pr.join('') + h._aw.music.lw }); AWD.stop(h); } return out; });
  for (let i = 0; i < r.length; i++) { const w = r.slice(Math.max(0, i - 5), i).map(x => x.th); ok(w.indexOf(r[i].th) < 0, '第 ' + (i + 1) + ' 場 主題 ' + r[i].th + ' 跟 最近 5 場 重複 ' + w);
    if (i) ok(r[i].m !== r[i - 1].m, '第 ' + (i + 1) + ' 場 音樂 跟 上一場 一樣'); }
  ok(new Set(r.map(x => x.th)).size === 10, '20 場 沒有 用到 10 個 主題 ' + [...new Set(r.map(x => x.th))]);
  ok(!er.length, '錯誤 ' + er.slice(0, 3).join('|')); await b.close();
  console.log((bad ? '❌ ' : '✅ ') + '第一百零四次 頒獎 典禮 每 一次 不同：' + n + ' 項，' + bad + ' 個 失敗'); process.exit(bad ? 1 : 0); })();
