/* 2026-12-17 第一百二十三次：大廳 任務 地圖 最 上面〔🙋 一人 一台 平板〕〔👥 兩人 一組 平板〕（老師：復原 兩個 選項）。node review2/_verify_123.js */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('✘ ' + m); } };
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) for (const login of [1, 0]) { const tag = vp.join('x') + (login ? ' 登入' : ' 沒登入') + '：';
    const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(l => { window.__R2OPEN = 1; window.__R2STU = 1; window.__R2ANIOK = 1; try { if (!sessionStorage.getItem('__i')) { sessionStorage.setItem('__i', '1'); if (l) localStorage.setItem('score_id_g4', '"40212"'); localStorage.setItem('r2how_seen', '1'); } } catch (e) { } }, login);
    await p.goto('file://' + path.join(__dirname, 'index.html')); await p.waitForTimeout(1800);
    const y = p.locator('text=是，繼續'); if (await y.count()) { await y.first().click(); await p.waitForTimeout(1800); }
    const g = await p.evaluate(() => [].slice.call(document.querySelectorAll('#r2mmode button')).map(x => { const r = x.getBoundingClientRect(); return { t: x.textContent, on: /\bon\b/.test(x.className), x: r.left, r: r.right, y: r.top, bt: r.bottom, h: r.height, fs: parseFloat(getComputedStyle(x).fontSize), vis: !!x.offsetParent }; }));
    ok(g.length === 2, tag + '兩個 選項'); if (g.length !== 2) { await p.close(); continue; }
    ok(/一人 一台 平板/.test(g[0].t) && /兩人 一組 平板/.test(g[1].t), tag + '文字');
    ok(g[0].on && !g[1].on, tag + '預設 一人');
    g.forEach((q, i) => { ok(q.vis && q.x >= 0 && q.r <= vp[0] + 1 && q.y >= 0, tag + '不 超出 ' + i); ok(q.h >= 64, tag + '高 ≧ 64 ' + i); ok(q.fs >= 22, tag + '字 ≧ 22 ' + i); });
    ok(g[1].bt <= vp[1], tag + '第一個 畫面 看得到');
    await p.click('#r2mmode button[data-md="2"]'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => /\bon\b/.test(document.querySelector('#r2mmode button[data-md="2"]').className) && localStorage.getItem('r2mode') === '2'), tag + '點 兩人 ＝ 亮＋記住');
    if (login) { for (const md of [2, 1]) { await p.goto('file://' + path.join(__dirname, 'index.html')); await p.waitForTimeout(1500); const y2 = p.locator('text=是，繼續'); if (await y2.count() && await y2.first().isVisible()) { await y2.first().click(); await p.waitForTimeout(1200); }
        await p.click('#r2mmode button[data-md="' + md + '"]'); await p.waitForTimeout(200); await p.click('#r2mgo', { force: true }); await p.waitForTimeout(3500);
        const y3 = p.locator('text=是，繼續'); if (await y3.count() && await y3.first().isVisible()) { await y3.first().click(); await p.waitForTimeout(2500); }
        const s = await p.evaluate(() => ({ u: location.pathname.split('/').pop(), mode: window.ST && ST.mode, home: (function () { var e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return !!(e && e.closest('#home')); })(), txt: document.body.innerText.slice(0, 4000) }));
        ok(s.u === 'story.html' && s.mode === md, tag + '去 寫 短文 模式 ' + md + '（得到 ' + s.mode + '）'); ok(!s.home, tag + '不 再 問 一次 ' + md);
        if (md === 2) ok(/第二位 同學/.test(s.txt), tag + '兩人 ＝ 問 第二個 人 的 號碼'); }
      /* 直接 開 story.html ＝ 照舊 兩顆 按鈕 */
      await p.goto('file://' + path.join(__dirname, 'story.html')); await p.waitForTimeout(2500);
      ok(await p.evaluate(() => /\bon\b/.test(document.getElementById('home').className) && document.querySelectorAll('#home button.big').length === 3), tag + '直接 開 story ＝ 照舊'); }
    ok(!errs.length, tag + 'JS 錯 ' + errs.join('|')); await p.close(); }
  await b.close(); console.log((bad ? '❌ ' : '✅ ') + n + ' 項 ' + bad + ' 失敗'); process.exit(bad ? 1 : 0); })();
