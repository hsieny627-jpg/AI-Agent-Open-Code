/* 量測 vs/pm.html＋平板 開場 的 玩法 秒懂 動畫（2026-12-14 第一百一十八次）：node vs/_verify_pm.js（只 印 失敗）
 * 四種 螢幕 ✕ 7 種（2026-12-27 多 3D 對戰）：動畫 方框 不 超出 畫面、步驟 字 ≧ 15px、按鈕 ≧ 48px、手指 和 字 在 方框 裡、沒有 錯誤 */
const path = require('path'); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for (const [w, h] of [[1024, 768], [820, 1180], [1920, 1080], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'pm.html'));
    for (const k of ['a3', 'dragon', 'tf', 'spot', 'train', 'balloon', 'auto']) {
      await p.click('[data-k="' + k + '"]'); await p.waitForTimeout(2300);
      const m = await p.evaluate(() => { const d = document.querySelector('.pmd').getBoundingClientRect(), st = [...document.querySelectorAll('.pmst span')];
        const kids = [...document.querySelectorAll('.pmd .q,.pmd .s,.pmd .b,.pmd .c,.pmd .go,.pmd .o')].map(e => e.getBoundingClientRect());
        return { L: d.left, R: d.right, W: innerWidth, ox: document.documentElement.scrollWidth - innerWidth, fs: Math.min(...st.map(s => parseFloat(getComputedStyle(s).fontSize)), 99), ns: st.length,
          inK: kids.every(r => r.left >= d.left - 1 && r.right <= d.right + 1 && r.top >= d.top - 1 && r.bottom <= d.bottom + 1),
          bt: Math.min(...[...document.querySelectorAll('.tabs button,.nav button')].map(x => x.getBoundingClientRect().height)), t: document.getElementById('t').textContent }; });
      ok(m.L >= 0 && m.R <= m.W + 1 && m.ox <= 1 && m.fs >= 15 && m.ns === 3 && m.inK && m.bt >= 48 && m.t.length > 2, w + 'x' + h + ' ' + k + ' ' + JSON.stringify(m)); }
    ok(!errs.length, w + ' pm.html 錯誤 ' + errs.join('|')); await p.close(); }
  await b.close(); console.log('⚔️ 玩法 秒懂 動畫 量測 ' + n + ' 項，' + bad + ' 個 失敗');
})();
