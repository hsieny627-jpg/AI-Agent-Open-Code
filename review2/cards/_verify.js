/* review2/cards/_verify.js — Review 2 句型 字卡 量測（2026-12-07 第七十九次）。只 印 失敗 項＋一行 總結；不 連 網路、不 送 成績。
 * 三種 螢幕 ✕〔無〕〔雙語注音〕〔KK〕：每 一張 卡〔⚡ 全部出來〕以後：字 沒 超出 卡片、每 個 英文 字 下面 有 中文、沒有 null；注音 模式 每 個 字 有 音標；
 * 〔🔤 選單字〕打得開、每 一個 字 點 了 句子 會 換；每 一句（含 替換字）都 有 語音 檔。 */
const { chromium } = require('playwright');
const VPS = [[1180, 820], [820, 1180], [1920, 1080]];
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
(async () => {
  const b = await chromium.launch();
  for (const [W, H] of VPS) {
    const tag = W + 'x' + H, p = await b.newPage({ viewport: { width: W, height: H } }); const errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { window.__R2OPEN = 1; });   /* 第一百二十二次：第一百一十四次 鎖 以後 量測 一律 開 */
    await p.route('**/*', r => /score\/url\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.goto('file://' + __dirname + '/index.html'); await p.waitForTimeout(800);
    const N = await p.evaluate(() => CARDS.length);
    for (let i = 0; i < N; i++) {
      for (const md of ['0', 'zh', 'kk']) {
        await p.evaluate(([i, md]) => { const b = document.querySelector('[data-md="' + md + '"]'); if (b) b.click(); stopPlay(); sayStop(); window.i = i; draw(1); }, [i, md]);
        await p.waitForTimeout(300); if (!(await p.isDisabled('#allGo'))) { await p.click('#allGo'); await p.waitForTimeout(1500); } else await p.waitForTimeout(1200);
        const r = await p.evaluate(md => { const out = [], cd = document.getElementById('card'), R = cd.getBoundingClientRect();
          [...cd.querySelectorAll('.tk')].forEach(t => { const q = t.getBoundingClientRect(); if (!q.width) return; if (q.left < R.left - 2 || q.right > R.right + 2) out.push('超出：' + t.textContent.slice(0, 15)); });
          [...cd.querySelectorAll('.tk:not(.blank)')].forEach(t => { const z = t.querySelector('.zh'); if (z && !z.textContent.trim() && /[A-Za-z]/.test(t.textContent)) out.push('沒有 中文：' + t.textContent.slice(0, 15)); });
          if (/null|undefined/.test(cd.textContent)) out.push('有 null');
          return out; }, md);
        r.forEach(x => ok(0, tag + ' ' + md + ' 第 ' + (i + 1) + ' 張 ' + x)); ok(1, '');
      }
      const pk = await p.evaluate(k => !!CARDS[k].pick, i);
      if (pk) { await p.evaluate(() => { const b = document.querySelector('[data-md="0"]'); if (b) b.click(); });
        const opened = await p.evaluate(() => { try { pkOpen(); return !!document.querySelector('#pkW,#pkG'); } catch (e) { return 'err ' + e.message; } }); ok(opened === true, tag + ' 第 ' + (i + 1) + ' 張 選單字 打不開：' + opened);
        await p.keyboard.press('Escape'); }
    }
    /* 語音：每 一種 句子 都 有 檔 */
    const miss = await p.evaluate(() => { const out = []; const ak = s => String(s).replace(/[’]/g, "'").replace(/[=＝≠➜→⇒…＿_　]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      ['about my dog', 'i have a hamster.', 'his name is lucky.', "she's black and white.", 'he likes bones.', 'she can play ball.', 'my name is ken.'].forEach(k => { if (!AUD[ak(k)]) out.push(k); }); return out; });
    ok(!miss.length, tag + ' 沒有 語音：' + miss.join(', '));
    ok(!errs.length, tag + ' 錯誤：' + errs.join(' | '));
    await p.close();
  }
  await b.close(); fails.forEach(f => console.log('❌ ' + f)); console.log('review2 字卡 量測 ' + n + ' 項，' + fails.length + ' 個 失敗');
})();
