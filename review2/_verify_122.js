/* review2/_verify_122.js — 第一百二十二次：新 單字（寵物 48、喜歡 56、會做 56）在 選 單字 頁 不 擠 不 超出、每 個 字 都 有〔🔍〕、點〔🔍〕＝ 秒懂 頁 而且 不會 選 到 字（3 種 螢幕）*/
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  let bad = 0;
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.addInitScript(() => { window.__R2OPEN = 1; });
    await p.route('**/*', r => /score\/url\.js|live\/fb\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.goto('file://' + __dirname + '/story.html'); await p.waitForTimeout(500);
    await p.evaluate(() => { window.__R2ANIOK = 1; ST.ids = ['40230']; ST.mode = 1; ST.__r = 1; ST.__g = 1; ST.ch = { sx: 'b' }; ST.pk = null; pickGo(); var o = document.getElementById('rulesov'); if (o) o.remove(); document.querySelectorAll('.ov').forEach(o => o.classList.remove('on')); });
    await p.waitForTimeout(500);
    for (const k of ['pet', 'lk', 'cn']) {
      await p.evaluate(k => P95.go(['pet', 'sx', 'nm', 'pnm', 'col', 'lk', 'cn'].indexOf(k)), k); await p.waitForTimeout(900);
      const r = await p.evaluate(() => { const cs = [].slice.call(document.querySelectorAll('#picks .pkrow.p9on .chip')); const z = cs.filter(c => c.querySelector('.wpz')); let out = 0, small = 0, ov = 0; const R = cs.map(c => c.getBoundingClientRect());
        for (let i = 0; i < R.length; i++) { if (R[i].right > innerWidth + 1 || R[i].left < -1) out++; if (R[i].height < 64) small++; for (let j = i + 1; j < R.length; j++) { const a = R[i], c = R[j]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) ov++; } }
        const zb = z.map(c => { const q = c.querySelector('.wpz').getBoundingClientRect(), r = c.getBoundingClientRect(); return q.width >= 38 && q.right <= r.right + 1 && q.top >= r.top - 1; }).filter(x => !x).length;
        const fs = Math.min.apply(0, cs.map(c => parseFloat(getComputedStyle(c).fontSize)));
        return { n: cs.length, z: z.length, out, small, ov, zb, fs }; });
      const want = { pet: 48, lk: 56, cn: 56 }[k];
      if (r.n !== want || r.z !== want || r.out || r.small || r.ov || r.zb || r.fs < 20) { bad++; console.log('❌', w, k, JSON.stringify(r)); }
      
    }
    /* 點 🔍 ＝ 秒懂 頁；點 卡 ＝ 選 字 */
    await p.click('#picks .pkrow.p9on .chip[data-v="jump rope"] .wpz'); await p.waitForTimeout(700);
    const pop = await p.evaluate(() => { const o = document.querySelector('#wpop,.wpop'); return { on: !!o && getComputedStyle(o).display !== 'none', t: o ? o.innerText.slice(0, 60) : '', ch: ST.ch.cn || '' }; });
    if (!pop.on || !/雙語注音/.test(pop.t) || pop.ch) { bad++; console.log('❌', w, '🔍 秒懂頁', JSON.stringify(pop)); }
    
    if (er.length) { bad++; console.log('❌ err', er.join('|')); }
    await p.close();
  }
  console.log('選單字 新字＋🔍：' + bad + ' 個 失敗'); await b.close();
})();
