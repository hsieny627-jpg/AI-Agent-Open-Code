/* lesson/_verify_102.js — 2026-12-10 第一百零二次：秒懂 動畫〔⚡ 全部 出來〕〔📝 隨堂 練習〕〔🔍〕量測（只印 失敗 項＋一行 總結）
 * g3l34 g4l34 g3l3 g4l3 review2 ✕ 學生 版／目次 版 ✕ 三種 螢幕 ✕ 每 一頁：
 * ⚡ ＝ 1.5 秒 內 這 一頁 全部 出來、整句 中文 出來、⚡ 變 灰；卡片 不 超出 畫面；按鈕 ≧ 56px、在 畫面 裡、不 互相 蓋住；
 * 📝 ＝ 每 一頁 2 題、答對 ＝ 綠、錯 2 次 ＝ 給 答案、選項 ≧ 56px 在 畫面 裡；〔✖ 回到 這一頁〕回來 全部 出來；
 * 🔍 ＝ 查得到 的 字 都 有、在 畫面 裡、點 了 打開 秒懂 頁；點 字 不 打開（照舊 唸）。 VSITE=g3l34 只 量 一個。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
const SITES = process.env.VSITE ? process.env.VSITE.split(',') : ['g3l34', 'g4l34', 'g3l3', 'g4l3', 'review2'];
(async () => { const br = await chromium.launch();
  for (const d of SITES) for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) for (const md of ['S', 'T']) { const tag0 = d + ' ' + vp.join('×') + ' ' + md;
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true }); await ctx.route(/firebase|script\.google/, r => r.abort());
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCNOJIT = 1; window.__L34NOLOGIN = 1; localStorage.setItem('l34auto', '0'); HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); }; });
    await p.goto('file://' + path.join(ROOT, d, 'index.html') + '?home=1');
    await p.evaluate(md => { if (md === 'S') document.getElementById('goS').click(); else playMode('T', 0); }, md); await p.waitForTimeout(200);
    const N = await p.evaluate(() => A.list.length);
    for (let k = 0; k < N; k++) { const tag = tag0 + ' 第 ' + (k + 1) + ' 頁';
      await p.evaluate(k => { window.__L34FAST = 0; scene(k); }, k); await p.waitForTimeout(150);
      await p.click('#cAll'); await p.waitForFunction(() => !A.busy, null, { timeout: 1500 }).catch(() => {});
      await p.evaluate(() => { window.__L34FAST = 1; }); await p.waitForTimeout(450);
      const L = await p.evaluate(() => { const out = [], cd = document.getElementById('card'), az = cd.querySelector('.az');
        if (A.busy) out.push('⚡ 沒有 全部 出來'); if (!document.getElementById('cAll').disabled) out.push('⚡ 沒 變灰');
        if (az && !az.classList.contains('on')) out.push('整句 中文 沒 出來');
        const ws = [].slice.call(cd.querySelectorAll('.row .w')).filter(w => w.offsetParent); if (ws.some(w => !w.classList.contains('in') && getComputedStyle(w).opacity < .5)) out.push('有 字 沒 出來');
        const r = cd.getBoundingClientRect(), ctl = document.querySelector('#ani .ctl').getBoundingClientRect();
        [].forEach.call(cd.querySelectorAll('.w'), w => { const q = w.getBoundingClientRect(); if (q.width && (q.left < -2 || q.right > innerWidth + 2)) out.push('字 超出 左右 ' + w.getAttribute('data-w')); });
        if (r.bottom > ctl.top + 4) out.push('卡片 蓋到 按鈕 ' + Math.round(r.bottom - ctl.top));
        const bs = [].slice.call(document.querySelectorAll('#ani .ctl button')).filter(b => !b.hidden);
        bs.forEach(b => { const q = b.getBoundingClientRect(); if (q.height < 56) out.push(b.id + ' 太 矮'); if (q.bottom > innerHeight + 1 || q.right > innerWidth + 1 || q.left < -1) out.push(b.id + ' 超出 畫面');
          bs.forEach(c => { if (c === b) return; const s = c.getBoundingClientRect(); if (s.left < q.right - 2 && s.right > q.left + 2 && s.top < q.bottom - 2 && s.bottom > q.top + 2) out.push(b.id + ' 蓋住 ' + c.id); }); });
        /* 🔍：查得到 的 字 都 有 */
        const Z = window.ZYMAP || {}, has = w => { const x = String(w).replace(/’/g, "'").replace(/[.,?!]+$/, ''); return Z[x] || Z[x.toLowerCase()]; };
        [].forEach.call(cd.querySelectorAll('.w[data-w]:not(.pu):not(.ct)'), w => { if (!w.offsetParent) return; const k = w.getAttribute('data-k'), t = k === 'i' ? 'I' : w.getAttribute('data-w'); if (!/^[A-Za-z]+$/.test(t) || !has(t)) return;
          const b = w.querySelector(':scope > .wpz'); if (!b || b.style.display === 'none') { out.push('🔍 沒有 ' + t); return; } const q = b.getBoundingClientRect(); if (q.right > innerWidth + 1 || q.top < 0) out.push('🔍 超出 ' + t); });
        return { out, qz: qzMake(SC[A.list[A.n]]).length }; });
      L.out.forEach(x => ok(false, tag + ' ' + x)); ok(true, '');
      if (L.qz) ok(L.qz === 2, tag + ' 📝 只有 ' + L.qz + ' 題'); else ok(await p.evaluate(() => document.getElementById('cQz').hidden), tag + ' 沒有 題目 但 📝 還 在');
      if (!L.qz) continue;
      /* 📝 答 兩 題（第 1 頁 先 錯 兩 次）*/
      await p.click('#cQz'); await p.waitForTimeout(250);
      for (let q = 0; q < L.qz; q++) {
        const R = await p.evaluate(({ wrong }) => { const box = document.getElementById('qzb'), out = []; if (!box) return { out: ['📝 沒 打開'] };
          const qc = box.querySelector('.qc').getBoundingClientRect(); if (qc.right > innerWidth + 1 || qc.left < -1) out.push('📝 框 超出 左右');
          const os = box.querySelectorAll('.qo button'), row = box.querySelector('.qzrow');
          [].forEach.call(os, b => { const r = b.getBoundingClientRect(); if (r.height < 56) out.push('選項 太 矮'); if (r.bottom > innerHeight + 1) out.push('選項 超出 下面'); if (parseFloat(getComputedStyle(b).fontSize) < 22) out.push('選項 字 太 小'); });
          if (row) { [].forEach.call(row.querySelectorAll('.w'), w => { const r = w.getBoundingClientRect(); if (r.right > innerWidth + 1 || r.left < -1 || r.bottom > innerHeight + 1) out.push('句子 超出 ' + w.getAttribute('data-w')); });
            const zs = [].filter.call(row.querySelectorAll('.zh'), z => getComputedStyle(z).visibility !== 'hidden' && z.textContent.trim()); if (zs.length) out.push('答 之前 中文 看得到（洩題）'); }
          if (!os.length && !row) out.push('沒有 題目'); if (!box.querySelector('.qn').hidden || getComputedStyle(box.querySelector('.qn')).display !== 'none') out.push('答 之前 就 能 按 下一題'); const xx = box.querySelector('#qzXX').getBoundingClientRect(); if (xx.height < 56 || xx.right > innerWidth + 1 || xx.top < 0) out.push('✖ 太小 或 超出');
          const cor = row ? row.children[(function () { const L = []; return 0; })()] : null;
          return { out, tap: !!row, n: os.length }; }, { wrong: k === 0 });
        R.out.forEach(x => ok(false, tag + ' 📝 第 ' + (q + 1) + ' 題 ' + x));
        const A2 = await p.evaluate(async wrong => { const box = document.getElementById('qzb'), Q = box.__Q, row = box.querySelector('.qzrow'), wait = ms => new Promise(r => setTimeout(r, ms));
          const good = Q.tap ? row.children[Q.tap.i] : box.querySelectorAll('.qo button')[Q.zh.a];
          const bad = Q.tap ? [].filter.call(row.children, w => w.classList.contains('w') && !w.classList.contains('pu') && w !== good) : [].filter.call(box.querySelectorAll('.qo button'), b => b !== good);
          if (Q.tap && good.querySelector('.zh').textContent.trim() !== Q.tap.z) return '正確 的 字 中文 不對';
          if (Q.tap && bad.some(w => w.querySelector('.zh').textContent.trim() === Q.tap.z)) return '兩 個 字 一樣 中文（題目 有 兩 個 答案）';
          if (!Q.tap && new Set(Q.zh.o).size !== Q.zh.o.length) return '選項 重複';
          if (wrong && bad.length) { bad[0].click(); await wait(500); (bad[1] || bad[0]).click(); await wait(100); if (box.querySelector('.qn').hidden || !box.querySelector('.qhit,.qo button.ok')) return '錯 2 次 沒 給 答案'; return ''; }
          good.click(); await wait(80); return /\bok\b/.test(box.querySelector('.qr').className) && !box.querySelector('.qn').hidden ? '' : '答對 沒 綠'; }, k === 0);
        ok(!A2, tag + ' 📝 第 ' + (q + 1) + ' 題 ' + A2);
        if (A2) { await p.evaluate(() => { const b = document.getElementById('qzb'); b.querySelector('.qn').hidden = false; }); }
        await p.click('#qzG'); await p.waitForTimeout(120); }
      const end = await p.evaluate(() => { const b = document.getElementById('qzb'); return b && /完成/.test(b.textContent); }); ok(end, tag + ' 📝 沒有 完成 頁');
      await p.click('#qzX'); await p.waitForFunction(() => !A.busy, null, { timeout: 2000 }).catch(() => {});
      ok(await p.evaluate(() => !document.getElementById('qzb') && !A.busy), tag + ' 📝 回到 這一頁 沒有 全部 出來');
    }
    /* 🔍 點 了 打開；點 字 不 打開 */
    await p.evaluate(() => scene(0, true)); await p.waitForTimeout(500);
    const z = await p.evaluate(() => { const w = document.querySelector('#card .w[data-w] > .wpz'); if (!w) return 'none'; w.parentNode.click(); const op1 = !!(document.getElementById('wpop') && document.getElementById('wpop').classList.contains('on'));
      w.click(); const pp = document.getElementById('wpop'); return { op1, op2: !!pp && pp.classList.contains('on') }; });
    ok(z !== 'none' && z.op2 && !z.op1, tag0 + ' 🔍 ' + JSON.stringify(z));
    ok(!errs.length, tag0 + ' 錯誤 ' + errs.slice(0, 2).join('｜')); await ctx.close(); }
  await br.close(); E.slice(0, 40).forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
