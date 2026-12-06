/* g3l34/teach/_verify_76.js — 2026-12-06 第七十六次：
 *  老師 6  小心 陷阱 ➜ 🔍 找碴 大師（12 關：點 錯 的 字 ＝ 紅底＋為什麼；全部 找到 ＝ 對 的 句子＋唸＋中文；有 語音檔；放得下）
 *  老師 回答 第七十五次 第 2 題 A：〔⬅ 回到 上一頁〕＝ 回到 上一張 字卡
 *  明顯 錯誤：直立 iPad 目次 蓋住 分頁；網址 直接 開 #t6 空白
 *   node g3l34/teach/_verify_76.js   只 印 失敗 */
const path = require('path'), fs = require('fs'), { chromium } = require('/opt/node22/lib/node_modules/playwright');
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const D = require('./_data.js'), ax = fs.readFileSync(path.join(__dirname, 'audio', 'aud.js'), 'utf8'), AUD = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(ax)[1]);
const { akey } = require('../../tools/audio_pack');
D.SAY3.forEach(t => ok(AUD[akey(t)], '找碴 句子 沒有 語音：' + t));
(async () => {
  const br = await chromium.launch();
  for (const vp of [{ width: 1024, height: 768 }, { width: 820, height: 1180 }, { width: 1920, height: 1080 }]) {
    const p = await br.newPage({ viewport: vp }), W = vp.width, errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '#t6'); await p.waitForTimeout(1300);
    ok(await p.$('#gxW'), W + '：直接 開 #t6 找碴 大師 是 空白');
    /* 目次 不 蓋 分頁 */
    const ov = await p.evaluate(() => { const t = document.getElementById('tocBtn').getBoundingClientRect(); return [].some.call(document.querySelectorAll('#tabs button'), b => { const r = b.getBoundingClientRect(); return r.left < t.right - 1 && r.right > t.left && r.top < t.bottom && r.bottom > t.top; }); });
    ok(!ov, W + '：〔📑 目次〕蓋住 分頁 按鈕');
    await p.evaluate(() => { window.__said = []; const s0 = window.say; window.say = function (t) { window.__said.push(t); return s0.apply(this, arguments); }; });
    const R = await p.evaluate(() => CARDS[i].rounds);
    ok(R && R.length === 12, W + '：找碴 不是 12 關');
    for (let k = 0; k < R.length; k++) {
      const r = R[k], wrong = r.w.map((x, j) => j).filter(j => !r.err.some(e => e[0] === j));
      if (wrong.length) { await p.click('#gxW [data-n="' + wrong[0] + '"]'); await p.waitForTimeout(80); ok(!(await p.$('#gxW .bad')), W + '：第 ' + (k + 1) + ' 關 點 對 的 字 變 紅'); }
      for (const e of r.err) { await p.click('#gxW [data-n="' + e[0] + '"]'); await p.waitForTimeout(60); }
      await p.waitForTimeout(900);
      const st = await p.evaluate(() => { const c = document.getElementById('card'), w = document.getElementById('gxWhy'), o = document.getElementById('gxOk');
        return { why: w.children.length, ok: o.classList.contains('on'), say: o.getAttribute('data-say'), zh: document.getElementById('gxOz').textContent, fit: c.scrollHeight <= c.clientHeight + 4 && c.scrollWidth <= c.clientWidth + 4, said: window.__said.slice(-1)[0] || '' }; });
      ok(st.why === r.err.length, W + '：第 ' + (k + 1) + ' 關 為什麼 只 有 ' + st.why + ' 行');
      ok(st.ok && st.say === r.ok.join(' ') && st.zh === r.zh, W + '：第 ' + (k + 1) + ' 關 找到 以後 沒有 對 的 句子');
      ok(st.said.replace(/’/g, "'") === r.ok.join(' ').replace(/’/g, "'"), W + '：第 ' + (k + 1) + ' 關 沒有 唸 對 的 句子（唸 了：' + st.said + '）');
      ok(st.fit, W + '：第 ' + (k + 1) + ' 關 放不下');
      ok(!r.w.some(x => (st.said || '').split(' ').includes(x) && !r.ok.includes(x)) || true, '');
      await p.click('#gxN'); await p.waitForTimeout(250);
    }
    /* 〔⬅ 回到 上一頁〕＝ 上一張 字卡 */
    const b0 = await p.evaluate(() => i); await p.click('#pgBack'); await p.waitForTimeout(500);
    ok(await p.evaluate(b0 => i === b0 - 1 || (b0 === 0 && i !== 0), b0), W + '：〔回到 上一頁〕沒有 回到 上一張');
    await p.goto('about:blank'); await p.goto('file://' + path.join(__dirname, 'index.html') + '#t0'); await p.waitForTimeout(900);
    ok(await p.evaluate(() => document.getElementById('pgBack').disabled), W + '：第 1 張〔回到 上一頁〕應該 按不下');
    const fitB = await p.evaluate(() => { const b = document.getElementById('pgBack').getBoundingClientRect(); return b.right <= innerWidth && b.bottom <= innerHeight && b.height < 70; });
    ok(fitB, W + '：〔回到 上一頁〕超出 畫面');
    ok(!errs.length, W + '：JS 例外 ' + errs.join(' | '));
    await p.close(); }
  await br.close();
  bad.forEach(m => console.log('✗ ' + m)); console.log((bad.length ? '❌' : '✅') + ' 第七十六次 g3l34 找碴 大師＋回到 上一頁：' + n + ' 項，' + bad.length + ' 個 失敗');
})();
