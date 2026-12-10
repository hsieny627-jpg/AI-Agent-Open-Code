/* words/_verify_102.js — 第一百零二次：三年級 數字 單字 字卡〔⚡ 全部 出來〕〔📝 隨堂 練習〕〔🔍〕（只印 失敗＋總結）
 * 13 張 ✕ 三種 螢幕：按鈕 列 不 超出、不 互相 蓋住、≧ 56px；每 一幕 ⚡ ＝ 動畫 馬上 全部 出來、換 幕 恢復；
 * 📝 ＝ 2 題、4 個 不 一樣 的 選項、答 之前 不能 下一題、答對 綠、錯 2 次 給 答案；🔍 ＝ 大 英文 字 有、點 了 打開。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..', 'G3 - L1 + L2', 'numbers'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
const PAGES = JSON.parse(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8').match(/href="([a-z]+)\.html"/g).map(x => '"' + x.slice(6, -6) + '"').filter((v, i, a) => a.indexOf(v) === i).join(',').replace(/^/, '[').replace(/$/, ']')).filter(f => fs.existsSync(path.join(DIR, f + '.html')) && !/-/.test(f) && f !== 'index' && /<button id="qzGo"|qzGo/.test(fs.readFileSync(path.join(DIR, f + '.html'), 'utf8')));
(async () => { const br = await chromium.launch(); ok(PAGES.length === 13, '數字 字卡 不是 13 張：' + PAGES.length);
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
    for (const f of PAGES) { const tag = f + ' ' + vp.join('×'); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(() => { HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); }; try { speechSynthesis.speak = function (u) { setTimeout(() => u.onend && u.onend(), 20); }; } catch (e) {} });
      await p.goto('file://' + path.join(DIR, f + '.html')); await p.waitForTimeout(300);
      const B = await p.evaluate(() => { const out = [], bs = [].slice.call(document.querySelectorAll('#bar button,#qzTop button')).filter(b => b.offsetParent);
        bs.forEach(b => { const q = b.getBoundingClientRect(); if (q.height < 56) out.push(b.id + ' 太 矮'); if (q.right > innerWidth + 1 || q.left < -1 || q.bottom > innerHeight + 1) out.push(b.id + ' 超出');
          bs.forEach(c => { if (c === b) return; const s = c.getBoundingClientRect(); if (s.left < q.right - 1 && s.right > q.left + 1 && s.top < q.bottom - 1 && s.bottom > q.top + 1) out.push(b.id + ' 蓋住 ' + c.id); });
          const l = b.querySelector('.blb'); if (l && l.scrollWidth > b.clientWidth + 2) out.push(b.id + ' 字 被 切掉'); }); const T = document.getElementById('qzTop'); if (T) { const t = T.getBoundingClientRect(); ['#card', '#dots', 'header,.top,#title'].forEach(sel => { const e = document.querySelector(sel); if (!e) return; const q = e.getBoundingClientRect(); if (q.width && q.left < t.right - 1 && q.right > t.left + 1 && q.top < t.bottom - 1 && q.bottom > t.top + 1) out.push('右上角 按鈕 蓋住 ' + sel); }); } return out.concat(document.getElementById('qzAll') && document.getElementById('qzGo') ? [] : ['沒有 ⚡／📝']); });
      B.forEach(x => ok(false, tag + ' ' + x)); ok(true, '');
      const NS = await p.evaluate(() => SCENES.length);
      for (let s = 0; s < NS; s++) { await p.evaluate(s => show(s), s); await p.waitForTimeout(60);
        const r = await p.evaluate(() => { document.getElementById('qzAll').click(); return { cls: document.getElementById('card').classList.contains('allout'), dis: document.getElementById('qzAll').disabled }; });
        await p.waitForTimeout(120);
        const v = await p.evaluate(() => [].filter.call(document.querySelectorAll('#card .in,#card .pop'), e => e.offsetParent && +getComputedStyle(e).opacity < .9).length);
        ok(r.cls && r.dis && v === 0, tag + ' 第 ' + (s + 1) + ' 幕 ⚡ 沒 全部 出來 ' + JSON.stringify(r) + ' ' + v);
        const z = await p.evaluate(() => { const w = document.querySelector('#card .word.in:not(.past)'); if (!w) return 'x'; const b = w.querySelector('.wpz'); if (!b || b.style.display === 'none') return '沒有'; const q = b.getBoundingClientRect(); return q.right > innerWidth + 1 || q.top < 0 ? '超出' : 'ok'; });
        ok(z === 'x' || z === 'ok', tag + ' 第 ' + (s + 1) + ' 幕 🔍 ' + z); }
      await p.evaluate(() => show(0)); ok(await p.evaluate(() => !document.getElementById('card').classList.contains('allout') && !document.getElementById('qzAll').disabled), tag + ' 換 幕 ⚡ 沒 恢復');
      /* 🔍 打開 */
      await p.evaluate(() => show(SCENES.length - 1)); await p.waitForTimeout(400);
      ok(await p.evaluate(() => { const b = document.querySelector('#card .word.in:not(.past) .wpz'); if (!b) return false; b.click(); const w = document.getElementById('wpop'); const o = w && w.classList.contains('on'); if (o) document.querySelector('#wpop #wpC').click(); return o; }), tag + ' 🔍 點 了 沒 打開');
      /* 📝 */
      for (const wrong of [false, true]) { await p.click('#qzGo'); await p.waitForTimeout(200);
        for (let q = 0; q < 2; q++) { const R = await p.evaluate(wrong => { const box = document.getElementById('wqz'), out = []; if (!box) return ['沒 打開'];
            const os = [].slice.call(box.querySelectorAll('.qo button')), tx = os.map(b => b.textContent); if (os.length !== 4) out.push('選項 ' + os.length); if (new Set(tx).size !== tx.length) out.push('選項 重複 ' + tx.join('/'));
            os.forEach(b => { const r = b.getBoundingClientRect(); if (r.height < 56 || r.bottom > innerHeight + 1 || r.right > innerWidth + 1) out.push('選項 太小／超出'); if (b.scrollWidth > b.clientWidth + 2) out.push('選項 字 切掉 ' + b.textContent); });
            if (!box.querySelector('.qn').hidden || getComputedStyle(box.querySelector('.qn')).display !== 'none') out.push('答 之前 就 能 下一題');
            const x = box.querySelector('#wqXX').getBoundingClientRect(); if (x.height < 56 || x.right > innerWidth + 1) out.push('✖ 太小／超出');
            const ans = q => q.textContent === (box.querySelector('.qo.en') ? W.now : W.zh);
            if (wrong) { const bad = os.filter(b => !ans(b)); bad[0].click(); bad[1].click(); if (!box.querySelector('.qo button.ok') || box.querySelector('.qn').hidden) out.push('錯 2 次 沒 給 答案'); }
            else { os.find(ans).click(); if (!/\bok\b/.test(box.querySelector('.qr').className) || box.querySelector('.qn').hidden) out.push('答對 沒 綠'); }
            return out; }, wrong);
          R.forEach(x => ok(false, tag + ' 📝 ' + (wrong ? '錯 ' : '') + (q + 1) + ' ' + x)); ok(true, '');
          await p.click('#wqG'); await p.waitForTimeout(80); }
        ok(await p.evaluate(() => /完成/.test(document.getElementById('wqz').textContent)), tag + ' 📝 沒有 完成 頁'); await p.click('#wqX'); ok(await p.evaluate(() => !document.getElementById('wqz')), tag + ' 📝 關 不掉'); }
      ok(!errs.length, tag + ' 錯誤 ' + errs.slice(0, 2).join('｜')); await p.close(); }
    await ctx.close(); }
  await br.close(); E.slice(0, 40).forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
