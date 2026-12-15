/* g3l3/_verify_119e.js — 第一百一十九次 E：第三課〔基本〕主題 5 書寫 句子（F 單字 ✍️、G 聽 了 寫 整句、U 看 中文 寫 整句）
 *   node g3l3/_verify_119e.js（只 印 失敗 項＋一行 總結）
 * 量 三種 螢幕：一回 25 題、最後 9 題 ＝ F G U；hws 每 個 字 一格、格子 不 超出、按鈕 ≧ 48px、題目 看不到 答案；
 *   __HWFAKE「i am tall」➜ 手寫版 動畫（四線格、〔.〕亮、3 秒）➜ 綠底 答錯頁、rec ~c／幾成；全對 ➜ 答對 */
const { chromium } = require('playwright');
const path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0;
const ok = (c, m) => { n++; if (!c) E.push(m); };
(async () => {
  const b = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const tag = vp.join('×');
    const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', r => /googleapis|gstatic|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCORE_TEST_OFF = 1; });
    await p.goto('file://' + path.join(ROOT, 'g3l3', 'b5', 'index.html')); await p.waitForTimeout(200);
    if (vp[0] === 1024) for (let t = 0; t < 3; t++) {
      const r = await p.evaluate(() => newG(false).Q.map(x => x[0]));
      ok(r.length === 25, '一回 不是 25 題：' + r.length);
      ok(r.slice(-9).join('') === 'FFFFGGGUU', '最後 9 題 不是 F4 G3 U2：' + r.slice(-9).join(''));
    }
    for (const k of ['G', 'U']) { const cnt = await p.evaluate(k => QB[k].length, k);
      for (let i = 0; i < cnt; i++) for (const mode of ['right', 'low']) {
        const q = await p.evaluate(([k, i]) => { document.querySelector('#fbk').className = 'fbk'; window.__HWFAKE = null; window.__L34.startWith([[k, i]]); return window.__L34.g.q.hws; }, [k, i]);
        await p.waitForTimeout(150); const lab = tag + ' ' + k + i + '「' + q + '」' + mode;
        const L = await p.evaluate(() => { const r = document.querySelector('#hwsr'); if (!r) return null; const cs = [...r.querySelectorAll('.hwsc')].map(c => c.getBoundingClientRect()), bs = [...document.querySelectorAll('.ap.pn,.wap,#okb,#hwclr')].map(e => e.getBoundingClientRect());
          return { n: cs.length, fit: cs.every(c => c.left >= -1 && c.right <= innerWidth + 1), bmin: Math.min(...bs.map(c => Math.min(c.width, c.height))), txt: document.querySelector('.qbox,#qbox,.qq') ? document.body.innerText : document.body.innerText }; });
        ok(L, lab + ' 沒有 書寫 格子'); if (!L) continue;
        const W = q.replace(/[.?!]$/, '').split(' ');
        ok(L.n === W.length, lab + ' 格子 數 ' + L.n + ' ≠ 字數 ' + W.length); ok(L.fit, lab + ' 格子 超出 畫面'); ok(L.bmin >= 48, lab + ' 按鈕 太小 ' + L.bmin);
        if (mode === 'low' && k === 'G') ok(!L.txt.includes(q), lab + ' 題目 看得到 答案');
        const typed = mode === 'right' ? q : q.charAt(0).toLowerCase() + q.slice(1).replace(/[.?!]$/, '');
        await p.evaluate(t => { window.__HWFAKE = t; }, typed); await p.click('#okb'); await p.waitForTimeout(150);
        if (mode === 'right') { ok(!(await p.$('.cdov')), lab + ' 全對 卻 有 動畫'); await p.waitForSelector('#fbk.on', { timeout: 3000 }).catch(() => {}); ok(/good/.test(await p.getAttribute('#fbk', 'class') || ''), lab + ' 全對 不是 答對'); continue; }
        const r = await p.evaluate(() => { const o = document.querySelector('.cdov'); if (!o) return null; const c = o.querySelector('.cdcard').getBoundingClientRect();
          return { fit: c.top >= -1 && c.bottom <= innerHeight + 1 && c.left >= -1 && c.right <= innerWidth + 1, hw: !!o.querySelector('.cdhw,svg'), lab: o.innerText, dis: o.querySelector('#cdgo').disabled }; });
        ok(r, lab + ' 沒有 手寫版 動畫'); if (!r) continue;
        ok(r.fit, lab + ' 動畫 超出 畫面'); ok(r.hw, lab + ' 沒有 四線格'); ok(/你 寫 的/.test(r.lab), lab + ' 沒有「你 寫 的」'); ok(r.dis, lab + ' 〔👌〕一開始 就 能 按');
        await p.waitForTimeout(3400); const hot = await p.evaluate(() => [...document.querySelectorAll('.cdk.hot')].map(e => e.textContent).join('|'));
        ok(/[.?]/.test(hot), lab + ' 〔.〕沒 亮：' + hot);
        ok(!(await p.evaluate(() => document.querySelector('#cdgo').disabled)), lab + ' 3 秒 後〔👌〕還 不能 按');
        await p.click('#cdgo'); await p.waitForSelector('#fbk.on', { timeout: 3000 }).catch(() => {});
        ok(/bad/.test(await p.getAttribute('#fbk', 'class') || ''), lab + ' 沒有 綠底 答錯頁');
        const rec = await p.evaluate(() => window.__L34.g.rec.slice(-1)[0]);
        ok(rec && rec[0] === 0 && /^~c\d+\.\d+$/.test(rec[6] || '') && rec[4] > 0 && rec[4] < 1, lab + ' 成績 沒有 部分 分數 ' + JSON.stringify(rec));
      } }
    ok(!errs.length, tag + ' 程式 錯誤 ' + errs[0]); await p.close(); }
  await b.close();
  E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項，' + E.length + ' 個 失敗');
  process.exit(E.length ? 1 : 0);
})();
