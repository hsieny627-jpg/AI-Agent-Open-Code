/* 2026-12-17 第一百二十三次：result.html 秒懂化（分頁＋秒懂 卡）。node review2/_verify_123b.js　只印 失敗＋一行 總結 */
const { chromium } = require('playwright'); const path = require('path'); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('✘ ' + m); } };
(async () => { const b = await chromium.launch();
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) for (const empty of [0, 1]) { const tag = vp.join('x') + (empty ? ' 沒資料' : '') + '：';
    const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(() => { window.__FAST123 = 1; });
    await p.goto('file://' + path.join(__dirname, 'result.html')); await p.waitForTimeout(500);
    await p.evaluate(empty => { const D = 864e5, T0 = Date.parse('2026-12-01T09:00:00+08:00'); STOPS.forEach(f => f()); STOPS = []; DT = {}; DQ = {};
      if (!empty) for (let k = 1; k <= 14; k++) { const i = '402' + (k < 10 ? '0' : '') + k;
        DT[i] = { pre: { v: 20, ans: TD.pre.items.map((_, j) => (j + k) % 3 ? 0.4 : 1), t: T0 }, post: { v: 20, ans: TD.pre.items.map((_, j) => (j + k) % 5 ? 1 : 0.5), t: T0 + 5 * D } };
        DQ[i] = { pre: { a: { int: 2, eff: 2 + k % 2, rd: 2, sp: 2, wr: 3, per: 2, anx: 3, sel: 2 }, t: T0 }, post: { a: { int: 3 + k % 2, eff: 4, rd: 3, sp: 3, wr: 4, per: 3, anx: 2, sel: 3 }, o: '我 喜歡 我 的 小狗！', t: T0 + 5 * D } }; }
      paint(); }, empty);
    await p.waitForTimeout(700);
    const tabs = await p.$$eval('#tabs123 button', a => a.map(x => x.getAttribute('data-t')));
    ok(tabs.join() === 'ov,sc,mo,pr,tb,qa,op,rt,hw,all', tag + '分頁 10 顆 ' + tabs.join());
    ok(await p.evaluate(() => R123.cur() === 'ov'), tag + '預設 ＝ 總覽');
    for (const t of tabs) { await p.click('#tabs123 button[data-t="' + t + '"]'); await p.waitForTimeout(350);
      const r = await p.evaluate(() => { const vis = [].filter.call(document.querySelectorAll('.wrap>.bx'), e => e.offsetParent).length;
        const els = [].filter.call(document.querySelectorAll('.wrap>.bx *,#tabs123 button'), e => e.offsetParent && e.children.length === 0 && e.textContent.trim() && !e.closest('svg') && !e.closest('details:not([open])') && !e.closest('.srct'));
        let minF = 99, minT = ''; els.forEach(e => { const f = parseFloat(getComputedStyle(e).fontSize); if (f < minF) { minF = f; minT = e.textContent.slice(0, 20); } });
        const over = [].filter.call(document.querySelectorAll('#tabs123 button,.hero,.hero *,.ov3 button,.qrow,.chip3,.mini4 .m,.howto,.bub div,.strip4 span'), e => { if (!e.offsetParent) return false; const q = e.getBoundingClientRect(); return q.right > innerWidth + 1 || q.left < -1; }).length;
        const btn = Math.min.apply(null, [].map.call(document.querySelectorAll('#tabs123 button'), e => e.getBoundingClientRect().height));
        return { vis, minF, minT, over, btn, sw: document.documentElement.scrollWidth, iw: innerWidth }; });
      ok(t === 'all' ? r.vis === 10 : r.vis === 2, tag + t + ' 一次 只 看 一個 主題（看到 ' + r.vis + ' 區）');
      ok(r.minF >= 16, tag + t + ' 字 太 小 ' + r.minF + '「' + r.minT + '」'); ok(!r.over, tag + t + ' 超出 畫面 ' + r.over); ok(r.btn >= 56, tag + t + ' 分頁 按鈕 高 ' + r.btn); ok(r.sw <= r.iw + 1, tag + t + ' 橫向 捲動 ' + r.sw); }
    await p.evaluate(() => R123.tab('all')); await p.waitForTimeout(500);
    const H = await p.evaluate(() => { const R = window.__R, g = s => (document.querySelector(s) || {}).innerText || ''; return { T: R.T, M: R.M, a: g('#h123a'), b: g('#h123b'), ov: g('#ov123'), bub: document.querySelectorAll('#bub123 div').length, v1: document.getElementById('v1').textContent, rows: document.querySelectorAll('#h123b .qrow').length, mini: document.querySelectorAll('#h123a .mini4 .m').length, tbRows: document.querySelectorAll('#tb tbody tr').length,
      kpiBg: (function () { const e = document.querySelector('.vd .big'); return e ? getComputedStyle(e).backgroundImage + getComputedStyle(e).backgroundColor : ''; })(), dmbIn: !!document.querySelector('#who123 #dmb') && !!document.querySelector('#who123 #dmb2') }; });
    const r1 = x => String(Math.round(x * 10) / 10);
    if (empty) { ok(/還 不到 2 位/.test(H.a) && /還 不到 2 位/.test(H.b), tag + '沒 資料 的 提示'); ok(/等 後測/.test(H.ov), tag + '總覽 沒 資料'); }
    else { ok(H.a.indexOf(r1(H.T.pre)) >= 0 && H.a.indexOf(r1(H.T.post)) >= 0 && H.a.indexOf(r1(H.T.md)) >= 0, tag + '成績 卡 數字 ＝ 原本 算 的 ' + r1(H.T.pre) + '➜' + r1(H.T.post));
      ok(H.a.indexOf(H.T.up + '／' + H.T.n + ' 人') >= 0 && /不是 運氣/.test(H.a), tag + '成績 三顆 圖示'); ok(H.mini === 4, tag + '聽 讀 打 說 4 格');
      ok(H.b.indexOf(H.M.pre.toFixed(2)) >= 0 && H.b.indexOf(H.M.post.toFixed(2)) >= 0, tag + '動機 卡 數字'); ok(H.rows === 6, tag + '動機 6 題 ' + H.rows);
      ok(H.ov.indexOf(r1(H.T.md)) >= 0 && H.ov.indexOf(H.M.md.toFixed(2)) >= 0, tag + '總覽 數字'); ok(H.bub === 14, tag + '學生 的 話 14 則 ' + H.bub); ok(H.tbRows === 14, tag + '每一位 14 列');
      ok(/成對 t\(13\)/.test(H.v1), tag + '統計 細節 還 在'); ok(!/gradient|255, 2\d\d, /.test(H.kpiBg), tag + '舊 黃底 黃字 修好 ' + H.kpiBg); }
    ok(H.dmbIn, tag + '每一位 的 圖 在 👤 每一位');
    await p.click('#tabs123 button[data-t="ov"]'); if (!empty) { await p.click('#ov123 button[data-go="mo"]'); ok(await p.evaluate(() => R123.cur() === 'mo'), tag + '總覽 點 卡 ➜ 動機'); }
    ok(!er.length, tag + 'JS 錯 ' + er.join('|')); await p.close(); }
  await b.close(); console.log((bad ? '❌ ' : '✅ ') + 'result 秒懂化 ' + n + ' 項 ' + bad + ' 失敗'); process.exit(bad ? 1 : 0); })();
