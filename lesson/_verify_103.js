/* lesson/_verify_103.js — 2026-12-10 第一百零三次：📝 隨堂 練習 算 成績（只印 失敗 項＋一行 總結）
 * g3l34 g4l34 g3l3 review2：沒 登入 按 📝 ＝ 出現 登入；登入 了 ＝ 每 題 記、滿 10 題 送 一筆（題組 -qz、m q、qs 10 題）、
 * 回 大廳 ＝ 剩下 的 送 出去；答錯 ＝ 那 一題 記 0。g4l3（沒有 題組）＝ 不 送、不 要 登入。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
(async () => { const br = await chromium.launch();
  for (const d of ['g3l34', 'g4l34', 'g3l3', 'review2', 'g4l3']) {
    const ctx = await br.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true }); await ctx.route(/firebase|script\.google/, r => r.abort());
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCNOJIT = 1; window.__QZSENT = []; localStorage.setItem('l34auto', '0'); HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); }; });
    await p.goto('file://' + path.join(ROOT, d, 'index.html') + '?home=1'); await p.waitForTimeout(300);
    const hasSet = await p.evaluate(() => !!CFG.set);
    await p.evaluate(() => playMode('T', 0)); await p.waitForTimeout(200);
    /* 沒 登入 */
    const pg = await p.evaluate(() => { for (let k = 0; k < A.list.length; k++) if (qzMake(SC[A.list[k]]).length === 2) return k; return -1; });
    await p.evaluate(k => scene(k, true), pg); await p.waitForTimeout(200);
    const lg = await p.evaluate(() => { const before = !!document.getElementById('qzb'); document.getElementById('cQz').click(); return { box: !!document.getElementById('qzb'), login: typeof SCON !== 'undefined' && SCON && !!document.querySelector('#scModal.on,#scLogin,.scM.on,[id^=sc][class*=on] input,#scDlg') }; });
    if (hasSet) { ok(!lg.box, d + ' 沒 登入 也 直接 開始 練習（應該 先 登入）'); }
    else ok(lg.box, d + ' 沒有 題組 但 要 登入');
    if (!hasSet) { const s = await p.evaluate(() => __QZSENT.length); ok(s === 0, d + ' 沒有 題組 但 送了'); await ctx.close(); continue; }
    /* 假裝 登入 */
    await p.evaluate(() => { try { SCH.close(); } catch (e) {} window.SCID = '30412'; SCID = '30412'; window.__Q = []; scLive = () => true; scQAdd = r => __Q.push(r); scFlush = () => Promise.resolve(null); });
    let answered = 0, wrongDone = false;
    for (let k = 0; k < (await p.evaluate(() => A.list.length)) && answered < 13; k++) {
      const c = await p.evaluate(k => qzMake(SC[A.list[k]]).length, k); if (c < 2) continue;
      await p.evaluate(k => scene(k, true), k); await p.waitForTimeout(120);
      await p.evaluate(() => document.getElementById('cQz').click()); await p.waitForTimeout(120);
      for (let q = 0; q < 2; q++) {
        await p.evaluate(async wrong => { const box = document.getElementById('qzb'), Q = box.__Q, row = box.querySelector('.qzrow'), wait = ms => new Promise(r => setTimeout(r, ms));
          const good = Q.tap ? row.children[Q.tap.i] : box.querySelectorAll('.qo button')[Q.zh.a];
          const bad = Q.tap ? [].filter.call(row.children, w => w.classList.contains('w') && !w.classList.contains('pu') && w !== good) : [].filter.call(box.querySelectorAll('.qo button'), b => b !== good);
          if (wrong && bad.length) { bad[0].click(); await wait(500); good.click(); } else good.click(); await wait(60); box.querySelector('#qzG').click(); await wait(60); }, !wrongDone);
        answered++; if (!wrongDone) wrongDone = true; }
      await p.evaluate(() => { const b = document.getElementById('qzb'); if (b) b.querySelector('#qzX').click(); }); await p.waitForTimeout(100);
    }
    const R1 = await p.evaluate(() => __Q.map(r => ({ set: r.set, m: r.m, n: r.qs.length, q0: r.qs[0][0], id: r.id, nm: r.name })));
    ok(R1.length === 1 && R1[0].n === 10, d + ' 滿 10 題 沒有 送 一筆（' + JSON.stringify(R1.map(r => r.n)) + '）');
    if (R1[0]) { ok(/-qz$/.test(R1[0].set) && /^g[34]gm_/.test(R1[0].set), d + ' 題組 不對 ' + R1[0].set); ok(R1[0].m === 'q', d + ' 不是 題目 格式'); ok(R1[0].q0 === 0, d + ' 答錯 的 第 1 題 記 成 對'); ok(/隨堂/.test(R1[0].nm), d + ' 名字 沒有 隨堂 練習'); }
    await p.evaluate(() => show('lobby')); await p.waitForTimeout(100);
    const R2 = await p.evaluate(() => __Q.map(r => r.qs.length)); ok(R2.length === 2 && R2[1] === answered - 10, d + ' 回 大廳 剩下 的 沒 送（' + JSON.stringify(R2) + '／答 ' + answered + '）');
    await p.evaluate(() => show('lobby')); ok((await p.evaluate(() => __Q.length)) === 2, d + ' 重複 送');
    errs.forEach(e => ok(false, d + ' 錯誤 ' + e)); await ctx.close(); }
  await br.close(); E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項，失敗 ' + E.length);
})();
