/* review2/_verify_130.js — 第一百三十次：✏️ 寫字 3 個 規則（how.html 最後 3 頁）。只 印 失敗＋一行。 */
const { chromium } = require('playwright'); const path = require('path'); const U = 'file://' + path.resolve(__dirname) + '/';
let N = 0, F = 0; const ck = (c, m) => { N++; if (!c) { F++; console.log('✗ ' + m); } };
const qReady = p => p.waitForFunction(() => { const x = document.getElementById('wr3q'); return x && !x.hidden; }, null, { timeout: 20000 }).catch(() => { });
const clickNx = p => p.evaluate(() => document.querySelector('.hctl .nx').click());
(async () => {
  const b = await chromium.launch();
  for (const [W, Hh] of [[1180, 820], [820, 1180], [1366, 1024]]) {
    const tag = W + '×' + Hh + ' ';
    for (const q of ['?rule=1', '?rule=1&my=1']) {
      const c = await b.newContext({ viewport: { width: W, height: Hh }, hasTouch: true });
      await c.addInitScript('window.__R2OPEN=1;window.__HOWFAST=1');
      const p = await c.newPage(); const er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/^https?:/, r => r.abort());
      await p.goto(U + 'how.html' + q); await p.waitForTimeout(400);
      for (let k = 1; k <= 3; k++) {
        const t = tag + q + ' 規則 ' + k + '：'; await qReady(p); await p.waitForTimeout(700);
        const r = await p.evaluate(() => {
          const vis = e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && e.getBoundingClientRect().width > 0; };
          const small = [...document.querySelectorAll('#hstage *')].filter(e => vis(e) && !e.closest('.wr3kb') && !e.closest('.hctl') && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 18).map(e => e.className + ':' + e.textContent.slice(0, 8));
          const tgt = [...document.querySelectorAll('#wr3q button')].filter(vis).map(e => e.getBoundingClientRect()).filter(r => r.width < 38 || r.height < 56).length;
          const out = [...document.querySelectorAll('#hstage *')].filter(vis).filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 2 || r.left < -2; }).map(e => e.className).slice(0, 3);
          const nx = document.querySelector('.hctl .nx'), ctl = document.querySelector('.hctl').getBoundingClientRect(), qb = document.getElementById('wr3q').getBoundingClientRect();
          return { hd: (document.querySelector('.hhd') || {}).textContent, q: !document.getElementById('wr3q').hidden, need: document.querySelectorAll('#wr3q [data-ok]').length, all: document.querySelectorAll('#wr3q button').length, small, tgt, out, dis: nx.disabled, nxt: nx.textContent, sw: document.documentElement.scrollWidth - innerWidth,
            fit: qb.bottom + scrollY <= document.documentElement.scrollHeight - ctl.height + 2, caps: document.querySelectorAll('.wr3cap.box').length, cats: [...new Set([...document.querySelectorAll('.wr3cap.box')].map(e => e.dataset.c))].sort().join(''), legend: document.querySelectorAll('.wr3lg.seen').length, txt: document.getElementById('hstage').innerText };
        });
        ck(r.hd && r.hd.indexOf('規則 ' + k + '／3') >= 0, t + '標題 ' + r.hd); ck(r.q, t + '練習 沒 出現'); ck(r.need >= 2 && r.all > r.need, t + '練習 的 正確／全部 格數 ' + r.need + '／' + r.all);
        ck(!r.small.length, t + '字 < 18px ' + r.small.join(' ')); ck(!r.tgt, t + '按鈕 太 小 ' + r.tgt); ck(!r.out.length && r.sw <= 2, t + '超出 畫面 ' + r.out.join(' ') + ' ' + r.sw); ck(r.fit, t + '練習 被 下面 那 排 蓋住 而且 捲不到');
        ck(r.dis === true, t + '沒 做 練習〔下一步〕就 亮 了');
        if (k === 1) { ck(r.caps === 11, t + '框 起來 的 大寫 字母 應該 11 個：' + r.caps); ck(r.cats === 'inst', t + '四 種 都 要 有：' + r.cats); ck(r.legend === 4, t + '四 個 原因 都 要 出現：' + r.legend); ck(/I 永遠 大寫/.test(r.txt) && /新 的 一句 開始/.test(r.txt) && /這 是 一個 名字/.test(r.txt) && /這 是 題目/.test(r.txt), t + '原因 文字'); }
        if (k === 2) ck(/一個 字 結束 了/.test(r.txt) && /now here/.test(r.txt) && /nowhere/.test(r.txt) && /空白鍵/.test(r.txt), t + '原因／困擾／鍵盤');
        if (k === 3) ck(/這 一句 說完 了/.test(r.txt) && /緊緊 跟著/.test(r.txt) && /空 一格/.test(r.txt), t + '原因／規則');
        /* 點 錯 的 ➜ 不 過；點 對 的 ➜ 過（真的 用 手指 點）*/
        const wrong = await p.$('#wr3q button:not([data-ok])'); await wrong.scrollIntoViewIfNeeded(); await wrong.tap(); await p.waitForTimeout(80);
        ck(await p.evaluate(() => document.querySelector('.hctl .nx').disabled && !document.querySelector('#wr3q .hit')), t + '點 錯 的 也 算 對');
        for (const h of await p.$$('#wr3q [data-ok]')) { await h.scrollIntoViewIfNeeded(); await h.tap(); }
        await p.waitForTimeout(150);
        const d = await p.evaluate(() => ({ dis: document.querySelector('.hctl .nx').disabled, done: document.getElementById('wr3q').classList.contains('wr3done'), line: (document.querySelector('.wr3ql') || document.querySelector('.wr3gr')).innerText.replace(/\s+/g, ' ').trim(), go: document.querySelector('.hctl .nx').getAttribute('data-h') }));
        ck(!d.dis && d.done, t + '點 對 了〔下一步〕沒 亮');
        if (k === 1) ck(/^H i s n a m e i s M a x \. I l i k e M a x \.$/.test(d.line), t + '點完 的 句子：' + d.line);
        ck(d.go === (k === 3 ? 'go' : 'n'), t + '最後 一頁 才 是 去 寫 短文：' + d.go);
        ck(k < 3 ? /下 一個 規則/.test(r.nxt) : (q.indexOf('my=1') > 0 ? /複習 完 了/.test(r.nxt) : /寫 我 的 短文/.test(r.nxt)), t + '按鈕 字：' + r.nxt);
        if (k < 3) await clickNx(p);
      }
      await p.evaluate(() => document.querySelector('.hctl [data-h="p"]').click()); await p.waitForTimeout(200);
      ck(await p.evaluate(() => /規則 2／3/.test(document.querySelector('.hhd').textContent)), tag + q + ' ◀ 回 不 去');
      ck(!er.length, tag + q + ' 錯誤：' + er.join('|')); await c.close();
    }
  }
  /* 整個 流程：「這 就是 你 的 短文」的 下一步 ＝ 規則；進度 條 11 格；自己 選 的 字 也 框 得 到 */
  {
    const c = await b.newContext({ viewport: { width: 1180, height: 820 } }); await c.addInitScript('window.__R2OPEN=1;window.__HOWFAST=1');
    const p = await c.newPage(); const er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/^https?:/, r => r.abort()); await p.goto(U + 'how.html'); await p.waitForTimeout(300);
    await p.evaluate(() => { HOW.ch = { pet: 'guinea pig', sx: 'g', nm: 'Amy', pnm: 'Coco', col: 'white', lk: 'carrots', cn: 'jump high' }; HOW.i = 7; HOW.draw(); }); await p.waitForTimeout(300);
    const f = await p.evaluate(() => ({ bars: document.querySelectorAll('.hbar2 i').length, nx: document.querySelector('.hctl .nx').textContent, h: document.querySelector('.hctl .nx').getAttribute('data-h'), w: !!document.getElementById('hwrite'), seen: localStorage.getItem('r2how_seen') }));
    ck(f.bars === 11, '進度 條 ' + f.bars); ck(/寫字 3 個 規則/.test(f.nx) && f.h === 'n' && !f.w, '短文 頁 的 下一步：' + f.nx + ' ' + f.h + ' ' + f.w); ck(f.seen === '1', '看完 短文 頁 就 記 看過');
    await clickNx(p); await qReady(p); await p.waitForTimeout(300);
    const g = await p.evaluate(() => ({ t: document.querySelector('.wr3ti').textContent, caps: [...document.querySelectorAll('.wr3cap.box')].map(e => e.textContent + e.dataset.c).join(' ') }));
    ck(g.t === 'About My Guinea Pig' && g.caps === 'At Mt Gt Pt Ms An Ii Hs Cn Ss Ss Ss', '換 成 自己 的 字：' + g.t + '｜' + g.caps);
    ck(!er.length, '流程 錯誤：' + er.join('|')); await c.close();
  }
  /* 正常 速度：⏸ 暫停 會 停、▶ 繼續 會 動、練習 會 出現 */
  {
    const c = await b.newContext({ viewport: { width: 1180, height: 820 } }); await c.addInitScript('window.__R2OPEN=1');
    const p = await c.newPage(); await p.route(/^https?:/, r => r.abort()); await p.goto(U + 'how.html?rule=1'); await p.waitForTimeout(1200);
    const cnt = () => p.evaluate(() => document.querySelectorAll('.wr3cap.box').length);
    await p.evaluate(() => document.querySelector('.hctl [data-h="z"]').click()); const a = await cnt(); await p.waitForTimeout(5000); const a2 = await cnt();
    ck(a2 === a, '⏸ 暫停 沒 停：' + a + ' ➜ ' + a2);
    await p.evaluate(() => document.querySelector('.hctl [data-h="z"]').click()); await p.waitForTimeout(4500); ck(await cnt() > a2, '▶ 繼續 沒 動');
    await qReady(p); ck(await p.evaluate(() => !document.getElementById('wr3q').hidden), '正常 速度：練習 沒 出現'); await c.close();
  }
  await b.close(); console.log((F ? '✗ ' : '✓ ') + 'review2/_verify_130：' + N + ' 項，' + F + ' 失敗'); process.exit(F ? 1 : 0);
})();
