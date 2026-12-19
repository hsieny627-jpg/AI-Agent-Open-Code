/* lesson/_verify_131w.js — 第一百三十一次：〔🔍〕加 到 夢想 選 職業／地點／國家 的 每 個 字、Review 2＋夢想「我 的 短文」的 每 個 英文 字
 * 三種 螢幕；只 印 失敗＋一行 總結；擋 掉 全部 外部 網路。 SHOT=資料夾 ＝ 截圖 */
const path = require('path'), { chromium } = require('playwright'); const ROOT = path.join(__dirname, '..'), SHOT = process.env.SHOT || '';
const F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
(async () => { const b = await chromium.launch();
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) { const sz = W + 'x' + H;
    const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.route('**/*', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
    await ctx.addInitScript(() => { window.__DROPEN = 1; window.__DRFAST = 1; window.__R2TM = 1; });
    /* 量：sel 裡 每 個 查得到 的 字 都 有〔🔍〕、不 超出 畫面；點〔🔍〕＝ 秒懂 頁 打開、字 對；關掉 */
    const chk = async (p, tag, sel, min) => { await p.waitForTimeout(350);
      const r = await p.evaluate(sel => { const a = [].slice.call(document.querySelectorAll(sel)).filter(e => e.offsetParent), z = a.filter(e => e.querySelector(':scope > .wpz')), out = [];
        z.forEach(e => { const q = e.querySelector(':scope > .wpz').getBoundingClientRect(); if (q.left < -1 || q.top < -1 || q.right > innerWidth + 1) out.push(e.textContent); });
        return { n: a.length, z: z.length, no: a.filter(e => !e.querySelector(':scope > .wpz')).map(e => e.getAttribute('data-w')), out }; }, sel);
      ok(r.n >= min, tag + ' 英文 字 太 少（' + r.n + '）'); ok(r.z >= min, tag + ' 有〔🔍〕的 字 太 少（' + r.z + '／' + r.n + '）沒有：' + r.no.slice(0, 6).join(' ')); ok(!r.out.length, tag + ' 〔🔍〕超出 畫面：' + r.out.slice(0, 4).join(' '));
      const w = await p.evaluate(sel => { const e = [].slice.call(document.querySelectorAll(sel)).filter(e => e.offsetParent && e.querySelector(':scope > .wpz'))[0]; if (!e) return ''; e.querySelector(':scope > .wpz').click(); return e.getAttribute('data-w'); }, sel);
      await p.waitForTimeout(400);
      const o = await p.evaluate(() => { const m = document.getElementById('wpop') || document.querySelector('.wpop'); return m ? { on: !!m.offsetParent || getComputedStyle(m).display !== 'none', g: [].map.call(document.querySelectorAll('#wpG > *'), function (e) { return /grid-row:\s*1/.test(e.getAttribute('style') || '') ? e.textContent : ''; }).join('').replace(/\s/g, '') || document.getElementById('wpG').textContent.replace(/\s/g, '') } : null; });
      ok(o && o.on, tag + ' 點〔🔍〕秒懂 頁 沒 打開'); ok(o && w && o.g.toLowerCase().indexOf(w.replace(/[’'].*$/, '').toLowerCase()) >= 0, tag + ' 秒懂 頁 的 字 不對（' + w + '）');
      if (SHOT) await p.screenshot({ path: path.join(SHOT, tag.replace(/[^\w]+/g, '_') + '_' + sz + '.png') });
      await p.evaluate(() => { const x = document.querySelector('#wpop .wpx, .wpop .wpx, #wpX'); if (x) x.click(); else { const m = document.getElementById('wpop') || document.querySelector('.wpop'); if (m) m.style.display = 'none'; } }); await p.waitForTimeout(150); };
    /* ── 夢想 寫 短文 ── */
    { const p = await ctx.newPage(); await p.goto('file://' + ROOT + '/dream/write.html?g=4'); await p.waitForTimeout(700);
      await p.evaluate(() => { ST.nm = 'Amy'; ST.lk = ''; go(1); }); await chk(p, '夢想 選 職業 ' + sz, '#opt .card b.en .wpwd', 20);
      if (SHOT) await p.screenshot({ path: path.join(SHOT, 'dr_job_' + sz + '.png') });
      const sel0 = await p.evaluate(() => { document.querySelector('#opt .card[data-j]').click(); return !!ST.j; }); ok(sel0, '夢想 ' + sz + ' 點 卡片 不能 選 職業 了');
      await p.evaluate(() => go(2)); await chk(p, '夢想 選 地點 ' + sz, '#opt .card b.en .wpwd', 6);
      await p.evaluate(() => { document.querySelector('#opt .card[data-p]').click(); go(3); }); await chk(p, '夢想 選 國家 ' + sz, '#opt .card b.en .wpwd', 6);
      await p.evaluate(() => { document.querySelector('#opt .card[data-c]').click(); }); await chk(p, '夢想 我 的 短文 ' + sz, '#my .s.en .wpwd', 9);
      if (SHOT) await p.screenshot({ path: path.join(SHOT, 'dr_my_' + sz + '.png') }); await p.close(); }
    /* ── Review 2 寫 短文 ── */
    { const p = await ctx.newPage(); await p.addInitScript(() => { window.__R2OPEN = 1; window.__R2ANIOK = 1; }); await p.goto('file://' + ROOT + '/review2/story.html'); await p.waitForTimeout(900); await p.evaluate(() => { window.SCID = '40230'; document.querySelectorAll('.ov').forEach(o => o.classList.remove('on')); pickGo(); }); await p.waitForFunction(() => { const r = document.getElementById('rok'); return !r || !r.offsetParent || !r.disabled; }, null, { timeout: 15000 }).catch(() => {}); await p.evaluate(() => { const r = document.getElementById('rok'); if (r && r.offsetParent) r.click(); }); await p.waitForTimeout(600);
      const has = await p.evaluate(() => !!document.querySelector('#picks .p9tab td.p9e') && !!document.querySelector('#picks .p9tab').offsetParent);
      ok(has, 'Review 2 ' + sz + ' 沒 看到「我 的 短文」表格');
      if (has) { await chk(p, 'Review 2 我 的 短文 ' + sz, '#picks .p9tab td.p9e .wpwd', 10);
        const c = await p.evaluate(() => { const ch = document.querySelector('#picks .pkrow.p9on .chip[data-v]'); if (!ch) return 0; ch.click(); return ST.ch.pet ? 1 : 0; }); ok(c, 'Review 2 ' + sz + ' 點 選項 不能 選 了');
        await p.waitForTimeout(300); const v = await p.evaluate(() => { const e = document.querySelector('#picks .p9tab .p9v .wpwd, #picks .p9tab .p9v'); return e ? e.textContent : ''; }); ok(!!v, 'Review 2 ' + sz + ' 選 的 字 沒 填 進 表格'); }
      if (SHOT) await p.screenshot({ path: path.join(SHOT, 'r2_my_' + sz + '.png') }); await p.close(); }
    await ctx.close(); }
  await b.close(); F.forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 第一百三十一次〔🔍〕加 到 寫 短文 頁：' + n + ' 項 ' + F.length + ' 失敗'); process.exit(F.length ? 1 : 0); })();
