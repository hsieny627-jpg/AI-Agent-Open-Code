/* lesson/_verify_sst.js — 🧩 句子 結構 的 秘密（2026-12-07 第七十九次）量測：node lesson/_verify_sst.js
 * g4l34/teach #t0 最後 5 張：三種 螢幕 ✕〔無〕〔雙語注音〕；動畫 演完：字 不 超出 畫面、每 個 英文 字 下面 有 中文、沒有 null；
 * 互動：① 找 動詞（點 I ＝ 錯、點 eat ＝ 對、不 開 秒懂 頁）② 拼圖 ③ 找 am ⑤ 三選一 ➜ 專業 說明；語音 檔 都 在。只 印 失敗。 */
const { chromium } = require('playwright');
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
(async () => {
  const b = await chromium.launch(), SST = require('./_sstruct.js');
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) {
    const tag = W + 'x' + H, p = await b.newPage({ viewport: { width: W, height: H } }), errs = []; p.on('pageerror', e => errs.push(e.message + ' @' + String(e.stack).split('\n').slice(1, 3).join(' ').slice(0, 160)));
    await p.route('**/*', r => /score\/url\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.goto('file://' + __dirname + '/../g4l34/teach/index.html#t0'); await p.waitForTimeout(800);
    await p.evaluate(() => { window.say = function (t, x, o) { if (o && o.done) setTimeout(o.done, 30); return Promise.resolve(); }; });
    const idx = await p.evaluate(() => CARDS.map((c, k) => c.fn === 'sst' ? k : -1).filter(k => k >= 0));
    ok(idx.length === SST.CARDS.length, tag + ' #t0 沒有 '+SST.CARDS.length+' 張 句子 結構 卡 ' + idx.length);
    const miss = await p.evaluate(L => L.filter(t => !AUD[String(t).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase()]), SST.SAYS); ok(!miss.length, tag + ' 沒有 語音 ' + miss.join('|'));
    for (const md of ['0', 'zh']) for (const k of idx) {
      await p.evaluate(([k, md]) => { const b = document.querySelector('[data-md="' + md + '"]'); if (b) b.click(); try { stopPlay(); } catch (e) {} window.i = k; draw(1); }, [k, md]);
      await p.waitForTimeout(k === idx[idx.length - 2] ? 17000 : 9500);
      const r = await p.evaluate(() => { const o = [], cd = document.getElementById('card'), V = { w: innerWidth, h: innerHeight };
        [...cd.querySelectorAll('.sw .tk .en,.ssbar button,.sscap,.ssfx.on,.sseq.on,.ssb.on')].forEach(e => { const q = e.getBoundingClientRect(); if (q.width && (q.left < -2 || q.right > V.w + 2 || q.bottom > V.h + 2)) o.push('超出 畫面：' + e.textContent.slice(0, 18)); });
        [...cd.querySelectorAll('.sw:not(.pn)')].forEach(m => { if (!m.querySelector('.sz').textContent.trim()) o.push('沒有 中文：' + m.textContent.slice(0, 12)); });
        if (/null|undefined|NaN/.test(cd.textContent)) o.push('有 null'); return { o, sst: CARDS[i].sst }; });
      r.o.forEach(x => ok(0, tag + ' ' + md + ' ' + r.sst + ' ' + x)); ok(1, '');
      if (md === 'zh') continue;
      const wpOpen = () => p.evaluate(() => { const w = document.querySelector('#wpop,.wpop'); return !!(w && w.offsetParent && getComputedStyle(w).display !== 'none' && w.getBoundingClientRect().width > 50); });
      if (r.sst === 'h') { ok(/eats/.test(await p.textContent('#card')), tag + ' 頭心 卡 沒有 eats'); ok(await p.evaluate(() => document.querySelectorAll('#card [data-hh]').length >= 9), tag + ' 頭心 卡 主詞 按鈕 不到 9'); }
      if (r.sst === 'a') { await p.click('#ssFind'); await p.click('.sw[data-r="s"]'); let t = await p.textContent('#ssok'); ok(/主詞/.test(t), tag + ' 找 動詞 點 I ' + t);
        ok(!(await wpOpen()), tag + ' 找 動詞 時 打開 了 秒懂 頁');
        await p.click('.sw[data-r="v"]'); t = await p.textContent('#ssok'); ok(/✅ 對/.test(t), tag + ' 找 動詞 點 eat ' + t); }
      if (r.sst === 'b') { ok(/I’m in the bedroom/.test(await p.textContent('#sseq')), tag + ' 拼圖 自己 演 完 ' + (await p.textContent('#sseq'))); await p.click('[data-p="1"]'); await p.waitForTimeout(3500); ok(/I’m ten years old/.test(await p.textContent('#sseq')), tag + ' 點 ten 拼圖'); }
      if (r.sst === 'c') { await p.click('#ssFind'); await p.click('.sw[data-r="b"]'); ok(/✅ 對/.test(await p.textContent('#ssok')), tag + ' 找 am'); }
      if (r.sst === 'd') ok(/I’m sleeping in the bedroom/.test(await p.textContent('#sseq')), tag + ' sleeping 變身 沒 演完');
      if (r.sst === 'e') { await p.click('[data-a="1"]'); await p.waitForTimeout(8000); const t = await p.textContent('#ssfx'); ok(/動詞 片語/.test(t) && (await p.$$('.ssbrk.on')).length === 1, tag + ' 三選一 以後 專業 說明 ' + t); }
    }
    ok(!errs.length, tag + ' 錯誤：' + errs.join(' | ')); await p.close();
  }
  await b.close(); fails.forEach(f => console.log('❌ ' + f)); console.log('句子 結構 的 秘密 量測 ' + n + ' 項，' + fails.length + ' 個 失敗'); process.exit(fails.length ? 1 : 0);
})();
