/* review2/_verify_102.js — 第一百零二次 ②：🏅 背誦 總驗收 丙 的 提醒（只印 失敗＋總結）
 * story.html 小老師 評分 後 有 金色 卡、按鈕 ≧ 56px 在 畫面 裡、連 到 secret.html?g=13；第 1 次 背 過 ＝「再 背 一次」；
 * index.html 大廳：昨天 背 過、今天 沒 背 第 2 次 ＝ 有 卡；今天 背 過／第 2 次 背 過 ＝ 沒有 卡；secret.html?g=13 打開 第 13 個 遊戲。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path');
const D = __dirname, E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
const td = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
(async () => { const br = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const tag = vp.join('×');
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true }); await ctx.route(/firebase|script\.google|gstatic/, r => r.abort());
    for (const st of [{}, { d1: td() }]) { const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(st => { window.__R2ANIOK = 1; window.__NOLAST = 1; localStorage.setItem('r2rc:40201', JSON.stringify(st)); }, st);
      await p.goto('file://' + path.join(D, 'story.html')); await p.waitForTimeout(500);
      const r = await p.evaluate(() => { window.SCID = '40201'; try { document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === 'rate')); } catch (e) {}
        try { sendAll({ tot: 80, sec: 60 }); } catch (e) {} const c = document.getElementById('rcRem'); if (!c) return { no: 1 }; const a = c.querySelector('a'), q = a.getBoundingClientRect();
        return { t: c.textContent, href: a.getAttribute('href'), h: q.height, out: q.right > innerWidth + 1 || q.left < -1, fs: parseFloat(getComputedStyle(c.querySelector('span')).fontSize) }; });
      ok(!r.no, tag + ' story 沒有 提醒 卡 ' + JSON.stringify(st)); if (!r.no) { ok(r.href === 'secret.html?g=13', tag + ' 連結 ' + r.href); ok(r.h >= 56 && !r.out, tag + ' 按鈕 太小／超出'); ok(r.fs >= 18, tag + ' 字 太小');
        ok(st.d1 ? /再 背 一次/.test(r.t) : /請 背 你 的 短文。/.test(r.t) && /請背 短文/.test(r.t), tag + ' 文字 不對 ' + r.t.slice(0, 40)); }
      ok(!errs.filter(e => !/firebase|fetch|network/i.test(e)).length, tag + ' story 錯誤 ' + errs.join('｜').slice(0, 200)); await p.close(); }
    const y = new Date(Date.now() - 864e5), yd = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
    for (const [st, want] of [[{ d1: yd }, true], [{ d1: td() }, false], [{ d1: yd, d2: td() }, false], [{}, false]]) { const p = await ctx.newPage();
      await p.addInitScript(st => { window.SCID = '40201'; localStorage.setItem('r2rc:40201', JSON.stringify(st)); localStorage.setItem('r2rc:x', JSON.stringify(st)); }, st);
      await p.goto('file://' + path.join(D, 'index.html')); await p.waitForTimeout(2500);
      const r = await p.evaluate(() => { const c = document.getElementById('rcRem'); if (!c) return null; const a = c.querySelector('a').getBoundingClientRect(); return { h: a.height, out: a.right > innerWidth + 1 || a.left < -1, vis: !!c.offsetParent }; });
      ok(!!(r && r.vis) === want, tag + ' 大廳 ' + JSON.stringify(st) + ' 應該 ' + (want ? '有' : '沒有') + ' 卡');
      if (r && want) ok(r.h >= 56 && !r.out, tag + ' 大廳 按鈕 太小／超出'); await p.close(); }
    const p = await ctx.newPage(); await p.addInitScript(() => { window.__R2ANIOK = 1; window.__NOLAST = 1; }); await p.goto('file://' + path.join(D, 'secret.html') + '?g=13'); await p.waitForTimeout(1200);
    ok(await p.evaluate(() => /背誦/.test((document.getElementById('gT') || {}).textContent || '') || /背誦/.test(document.body.innerText.slice(0, 3000))), tag + ' secret.html?g=13 沒 打開 背誦'); await p.close();
    await ctx.close(); }
  await br.close(); E.forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
