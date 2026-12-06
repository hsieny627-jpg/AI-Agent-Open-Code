/* g4l34/teach/_verify_74.js — 2026-12-06 第七十四次：#t0 目次 分 群組＋現在 這 張 放大 發光（老師 5）、🎰 拉霸機（老師 6：標題、點 外框 ＝ 四個 都 換、一段 一段 美式 語音、亮 字 同步）
 *   node g4l34/teach/_verify_74.js   只 印 失敗 */
const path = require('path'), { chromium } = require('/opt/node22/lib/node_modules/playwright');
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
(async () => {
  const br = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const vp of [{ width: 1024, height: 768 }, { width: 820, height: 1180 }, { width: 1920, height: 1080 }]) {
    const p = await br.newPage({ viewport: vp }), W = vp.width, errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '#t0'); await p.waitForTimeout(1200);
    /* 目次 */
    await p.click('#tocBtn'); await p.waitForTimeout(400);
    const g = await p.$$eval('#toc .tgh', a => a.map(e => e.textContent));
    ok(g.length >= 6, W + '：目次 群組 只有 ' + g.length + ' 個');
    const cut = await p.$$eval('#toc .tt', a => a.filter(e => e.scrollHeight > e.clientHeight + 6 || e.scrollWidth > e.clientWidth + 2).map(e => e.textContent));
    ok(!cut.length, W + '：目次 字 被 切掉：' + cut.slice(0, 3).join('｜'));
    await p.click('#toc .ti[data-n="5"]'); await p.waitForTimeout(500); await p.click('#tocBtn'); await p.waitForTimeout(500);
    const cur = await p.$eval('#toc .ti.cur', e => { const s = getComputedStyle(e); return [e.getAttribute('data-n'), s.transform, s.boxShadow]; });
    ok(cur[0] === '5' && cur[1] !== 'none' && /rgba?\(255, 210, 74/.test(cur[2]), W + '：現在 這 張 沒有 放大 發光 ' + cur.join(' '));
    const ov = await p.$$eval('#toc .ti', a => a.filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length);
    ok(!ov, W + '：目次 格子 超出 畫面 ' + ov);
    await p.click('#toc .ti[data-n="49"]'); await p.waitForTimeout(900);
    /* 拉霸機 */
    const lb = await p.$$eval('.gxsl .lb', a => a.map(e => e.textContent).filter(Boolean).join(' '));
    ok(lb === '主角 動作 地點 國家', W + '：標題 不是「主角 動作 地點 國家」：' + lb);
    await p.evaluate(() => { window.__said = []; const s0 = window.say; window.say = function (t, l, o) { window.__said.push(t); return s0.apply(this, arguments); }; });
    const before = await p.$$eval('.gxsl .rs .rc:last-child span', a => a.map(e => e.textContent));
    await p.click('.gxsl .rl'); await p.waitForTimeout(3400);
    const after = await p.$$eval('.gxsl .rs .rc:last-child span', a => a.map(e => e.textContent));
    ok(after.length === 4 && after.every((x, k) => x !== before[k]), W + '：點 外框 四個 沒有 全部 換：' + before.join('/') + ' ➜ ' + after.join('/'));
    await p.waitForTimeout(4500);
    const said = await p.evaluate(() => window.__said);
    ok(said.length >= 4 && said.every(t => t.split(' ').length <= 5), W + '：沒有 一段 一段 唸（' + JSON.stringify(said) + '）');
    const miss = await p.evaluate(() => (window.__said || []).filter(t => !AUD[akey(t)]));
    ok(!miss.length, W + '：這 幾 段 沒有 美式 語音檔：' + miss.join('｜'));
    ok(!errs.length, W + '：JS 例外 ' + errs.join(' | '));
    await p.close(); }
  await br.close();
  bad.forEach(m => console.log('✗ ' + m)); console.log((bad.length ? '❌' : '✅') + ' 第七十四次 g4l34 目次＋拉霸機：' + n + ' 項，' + bad.length + ' 個 失敗');
})();
