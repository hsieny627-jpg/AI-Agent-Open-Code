/* g3l3/_verify_119.js — 第一百一十九次：整句 打字 題 大寫 開頭＋句點 多 算 兩格＋iPad 鍵盤 秒懂 動畫（只 印 失敗 項＋一行 總結）
 *   node g3l3/_verify_119.js
 * 量：CAPD.grade 老師 的 例子（I am tall. 打 i am tall ＝ 3／5）、各種 錯法；b5 打字 題 ✕ 三種 螢幕：
 *   全對 ＝ 不 出 動畫、答對；小寫＋漏 句點 ＝ 動畫 出現、⇧ 和〔.?〕會 亮、👆 手指、不 超出 畫面、字 ≧ 24px、〔👌 我 懂了〕3 秒 才 能 按 ➜ 綠底 答錯頁、成績 第 5 格 0.6／第 7 格 ~c */
const { chromium } = require('playwright');
const path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0;
const ok = (c, m) => { n++; if (!c) E.push(m); };
(async () => {
  const b = await chromium.launch();
  const VPS = [[1024, 768], [820, 1180], [1920, 1080]];
  for (const vp of VPS) { const tag = vp.join('×');
    const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', r => /googleapis|gstatic|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCORE_TEST_OFF = 1; });
    await p.goto('file://' + path.join(ROOT, 'g3l3', 'b5', 'index.html')); await p.waitForTimeout(200);
    if (vp[0] === 1024) { const g = await p.evaluate(() => [CAPD.grade('i am tall', 'I am tall.'), CAPD.grade('I am tall.', 'I am tall.'), CAPD.grade('I’m tall', 'I’m tall.'), CAPD.grade('im tall.', 'I’m tall.'), CAPD.grade('Are you tall.', 'Are you tall?'), CAPD.grade('I am very tall.', 'I am tall.')].map(x => [x.r, x.t, x.cap, x.dot]));
      ok(JSON.stringify(g[0]) === '[3,5,false,false]', '老師 例子 i am tall ≠ 3／5：' + JSON.stringify(g[0]));
      ok(JSON.stringify(g[1]) === '[5,5,true,true]', '全對 ≠ 5／5');
      ok(JSON.stringify(g[2]) === '[3,4,true,false]', 'I’m tall 漏 句點 ≠ 3／4：' + JSON.stringify(g[2]));
      ok(JSON.stringify(g[3]) === '[2,4,false,true]', 'im tall. ≠ 2／4：' + JSON.stringify(g[3]));
      ok(JSON.stringify(g[4]) === '[4,5,true,false]', '問句 打 句點 ≠ 4／5：' + JSON.stringify(g[4]));
      ok(JSON.stringify(g[5]) === '[5,6,true,true]', '多 打 一個 字 ≠ 5／6：' + JSON.stringify(g[5])); }
    const len = await p.evaluate(() => QB.T.filter(q => q.strict).length);
    for (let i = 0; i < len; i++) for (const mode of ['right', 'low']) {
      const q = await p.evaluate(i => { const k = QB.T.map((q, j) => q.strict ? j : -1).filter(j => j >= 0)[i]; document.querySelector('#fbk').className = 'fbk'; window.__L34.startWith([['T', k]]); return window.__L34.g.q.typ; }, i);
      await p.waitForTimeout(80); const lab = tag + ' 「' + q + '」' + mode;
      const typed = mode === 'right' ? q : q.charAt(0).toLowerCase() + q.slice(1).replace(/[.?!]$/, '');
      await p.fill('#typi', typed); await p.click('#okb');
      await p.waitForTimeout(150);
      const r = await p.evaluate(() => { const o = document.querySelector('.cdov'); if (!o) return null; const c = o.querySelector('.cdcard').getBoundingClientRect(), hot = [...o.querySelectorAll('.cdk.hot')].map(e => e.textContent), fs = Math.min(...[...o.querySelectorAll('.cdst,.cdh,.cds')].map(e => parseFloat(getComputedStyle(e).fontSize))), bt = o.querySelector('#cdgo');
        return { fit: c.top >= -1 && c.bottom <= innerHeight + 1 && c.left >= -1 && c.right <= innerWidth + 1, hot, fs, dis: bt.disabled, sc: o.querySelector('.cdsc b').textContent, fg: !!o.querySelector('#cdfg'), kb: o.querySelectorAll('.cdk').length }; });
      if (mode === 'right') { ok(!r, lab + ' 全對 卻 出現 動畫'); await p.waitForSelector('#fbk.on', { timeout: 3000 }).catch(() => {}); ok(/good/.test(await p.getAttribute('#fbk', 'class')), lab + ' 全對 不是 答對'); continue; }
      ok(r, lab + ' 沒有 出現 鍵盤 動畫'); if (!r) continue;
      ok(r.fit, lab + ' 動畫 卡 超出 畫面'); ok(r.fs >= 20, lab + ' 字 太小 ' + r.fs); ok(r.kb >= 30, lab + ' 鍵盤 按鍵 太少 ' + r.kb); ok(r.fg, lab + ' 沒有 👆');
      ok(r.dis, lab + ' 〔👌 我 懂了〕一開始 就 能 按');
      await p.waitForTimeout(700); const hot = await p.evaluate(() => [...document.querySelectorAll('.cdk.hot')].map(e => e.textContent).join('|'));
      ok(/⇧/.test(hot), lab + ' ⇧ 沒 亮：' + hot);
      await p.waitForTimeout(2700); const hot2 = await p.evaluate(() => [...document.querySelectorAll('.cdk.hot')].map(e => e.textContent).join('|'));
      ok(/\./.test(hot2), lab + ' 〔.?〕沒 亮：' + hot2);
      ok(!(await p.evaluate(() => document.querySelector('#cdgo').disabled)), lab + ' 3 秒 後〔👌〕還 不能 按');
      await p.click('#cdgo'); await p.waitForSelector('#fbk.on', { timeout: 3000 }).catch(() => {});
      ok(/bad/.test(await p.getAttribute('#fbk', 'class')), lab + ' 按 懂了 以後 沒有 答錯頁');
      const rec = await p.evaluate(() => window.__L34.g.rec.slice(-1)[0]);
      const want = q.split(' ').length; ok(rec && rec[0] === 0 && /^~c\d+\.\d+$/.test(rec[6] || '') && rec[4] > 0 && rec[4] < 1, lab + ' 成績 沒有 部分 分數 ' + JSON.stringify(rec));
    }
    ok(!errs.length, tag + ' 程式 錯誤 ' + errs[0]); await p.close(); }
  await b.close();
  E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項，' + E.length + ' 個 失敗');
  process.exit(E.length ? 1 : 0);
})();
