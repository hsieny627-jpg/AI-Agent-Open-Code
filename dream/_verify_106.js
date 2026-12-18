/* dream/_verify_106.js — 第一百零六次 量測（只 印 失敗＋一行 總結）
 * ① 秒懂 動畫 每 個 英文 字 正下方 都 有 中文（不再 有 片語 一塊，只有 taking care of）② st 的 t ＝ ㄉ ③ astronaut au：a ＝ ㄚ、u 灰 ④ I’m singing. ⑤ 拉霸機、寫短文 地點 有 照片
 * ⑥ 老師看板 頒獎：名稱 沒有「的」、沒有 💪、第 10 名 在 最 下面 */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
(async () => {
  const b = await chromium.launch();
  for (const [pg, W, H] of [['dream/index.html', 1180, 820], ['dream/index.html', 820, 1180], ['dream/g3/index.html', 1366, 1024]]) {
    const p = await b.newPage({ viewport: { width: W, height: H } }); await p.addInitScript(() => { window.__DROPEN = 1; window.__DRSKIPREC = 1; /* 第一百二十四次：這 支 不 量 🎤 錄音（_verify_124.js 量）*/ });
    await p.goto('file://' + path.resolve(pg));
    const r = await p.evaluate(() => { const S = window.L3 || window.LS || null; return null; });
    /* 直接 讀 頁面 裡 的 資料（rows ＝ 每 一頁 的 字）*/
    const html = fs.readFileSync(pg, 'utf8');
    const m = /"t":\[/.test(html);
    ok(m, pg + ' 找不到 字 資料');
    ok(!/"e":"want to be"/.test(html), pg + ' want to be 還是 一塊');
    ok(!/"e":"playing baseball"/.test(html), pg + ' playing baseball 還是 一塊');
    ok(!/"e":"in the park"/.test(html), pg + ' in the park 還是 一塊');
    ok(!/singing a song/.test(html), pg + ' 還有 singing a song');
    await p.close();
  }
  const H4 = fs.readFileSync('dream/index.html', 'utf8');
  ok(/"e":"sing","z":"唱歌"/.test(H4), 'sing 下面 不是 唱歌（第一百零八次 I want to sing）');
  ok(/"e":"want","z":"想"/.test(H4) && /"e":"to","z":""/.test(H4) && /"e":"be","z":"當"/.test(H4), 'want／to／be 逐字 中文 不對');
  /* st ➜ ㄉ */
  const { zy, OPT } = require('../lesson/_zy.js'); OPT.stD = true;
  for (const w of ['stadium', 'astronaut', 'stage']) { const g = zy(w), i = g.findIndex((o, k) => k && /^t$/i.test(o.l) && /^s$/i.test(g[k - 1].l)); ok(i > 0 && g[i].t[0].t === 'ㄉ', w + ' 的 st 不是 ㄉ'); }
  /* 第一百零七次 老師：字尾 st（scientist 最後、fast、best）照舊 ㄊ〃；to 下方 不放 中文 */
  for (const w of ['scientist', 'fast', 'best']) { const g = zy(w); if (!g) continue; const L = g[g.length - 1]; ok(/^t$/i.test(L.l) && L.t[0].t === 'ㄊ', w + ' 字尾 st 應該 照舊 ㄊ〃'); }
  const a = zy('astronaut'), au = a.slice(-3); ok(au[0].l === 'a' && au[0].t[0].t === 'ㄚ' && au[1].l === 'u' && au[1].k === 'x', 'astronaut au 不對 ' + JSON.stringify(au.map(o => [o.l, o.k, o.t.map(t => t.t)])));
  ok(au[0].t[0].kk === 'ɑ', 'astronaut KK 不是 ɑ');
  OPT.stD = false; ok(zy('stage')[1].t[0].t === 'ㄊ', '別 的 網站 st 也 被 改 了');
  /* ⑤ 照片 */
  const p2 = await b.newPage({ viewport: { width: 1180, height: 820 } }); await p2.addInitScript(() => { window.__DROPEN = 1; window.__DRSKIPREC = 1; /* 第一百二十四次：這 支 不 量 🎤 錄音（_verify_124.js 量）*/ });
  await p2.goto('file://' + path.resolve('dream/slot.html?g=4'));
  await p2.click('#spin', { force: true }); await p2.waitForTimeout(3800);
  const im = await p2.evaluate(() => { const i = document.querySelector('#r1 img'); return i ? [i.complete, i.naturalWidth] : null; });
  ok(im && im[1] > 100, '拉霸機 地點 沒有 照片 ' + JSON.stringify(im));
  const D = require('./_dream.js'); Object.keys(D.P).forEach(k => ok(fs.existsSync('dream/ph/' + D.P[k][3] + '_w.jpg'), '沒有 照片 檔：' + k));
  /* ⑥ 老師看板 */
  const T = fs.readFileSync('score/_teacher.js', 'utf8');
  ok(!/最認真 的 (學生|班級)/.test(T.replace(/\/\*[\s\S]*?\*\//g, '')), '老師看板 還有「最認真 的」');
  const L = T.split('\n').slice(1770, 1860).filter(l => !/^\s*(\/\*|\*)/.test(l)).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');   /* 第一百一十八次：行 尾 的 註解 也 不算（畫面 上 沒有 💪）*/
  ok(!/💪/.test(L), '老師看板 最認真 還有 💪');
  ok(/rows\.sort\(function\(a,b\)\{return a\.rk-b\.rk\}\);   \/\* 第一百零六次/.test(T), '頒獎 排序 沒 改');
  await b.close();
  F.forEach(x => console.log('✖ ' + x)); console.log((F.length ? '❌ ' : '✅ ') + n + ' 項，' + F.length + ' 失敗');
})();
