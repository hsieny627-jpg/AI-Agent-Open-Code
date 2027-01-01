/* 💬 大螢幕的 15 秒問卷（老師 2026-12-31 訊息 175）：NODE_PATH=/opt/node22/lib/node_modules node live/_verify_fb15.js（約 25 秒）。平板那一邊：fbq/_verify_15.js */
'use strict';
const { chromium } = require('playwright'), { serve } = require('../tools/serve.js'), F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
(async () => {
  const sv = await serve(), br = await chromium.launch(), now = Date.now(), T0 = now - 5 * 60000;
  const rec = (q, at) => ({ k: 'g3gm_vs-l3m', q, at }), D = { '30401': { a: rec([[49, 1, 0], [2, 3, 0], [7, 1, 0], [9, 2, 0], [11, 1, 0], [12, 1, 0]], now - 60000) }, '30402': { a: rec([[49, 1, 0], [2, 0, 1], [7, 2, 0], [9, 1, 0]], now - 60000) } };
  const open = async (vp, set, fb, fbd) => {
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/script\.google\.com|firebase|gstatic|fake/, r => r.abort());
    await ctx.addInitScript(fb => { window.__AWDFAST = 1; window.__WAGFAST = 1; window.__WAGFB = fb; }, fb);
    const pg = await ctx.newPage(); pg.on('pageerror', e => ok(0, vp.join('x') + ' 網頁出錯 ' + e.message.slice(0, 90))); await pg.goto(sv.url + '/live/host.html'); await pg.waitForTimeout(500);
    await pg.evaluate(([D, T0, set, fbd]) => {
      window.__P = []; window.__FBD = fbd;
      const read = p => /crw$/.test(p) ? D : /ts\/h$/.test(p) ? Date.now() + 47000 : /\/lk$/.test(p) ? { '30401': T0, '30402': T0 } : /\/fbd$/.test(p) ? window.__FBD : null, yes = () => Promise.resolve(true);
      window.LDB = { on: () => true, get: p => Promise.resolve(read(p)), set: yes, del: yes, poll: () => () => {}, must: (m, p, v) => { window.__P.push([m, p, v, Date.now()]); return yes(); } };
      H.code = '0304'; H.cls = '304'; LV.say = (a, b, k, d) => { if (d) setTimeout(d, 60); }; LV.stopSay = () => {};
      CRS.crp = { '30401': { t: T0, n: 6, ok: 4, s: 80 }, '30402': { t: T0, n: 6, ok: 5, s: 90 } }; CRS.cfg = { on: 1, t: T0, set, tp: 'l3m', d: 600000, left: 0, m: 'self', deck: [] };
      scr('hcrr'); window.__T = Date.now(); crUp();
    }, [D, T0, set, fbd || null]);
    return [pg, ctx];
  };
  /* 寫給平板的東西：[值, 結束以後幾毫秒寫的, 幾點寫的] */
  const P = (pg, k) => pg.evaluate(k => window.__P.filter(x => x[2] && x[2][k] !== undefined).map(x => [x[2][k], x[3] - window.__T, x[3]]), k);
  const look = async (vp, i) => {
    const T = vp.join('x') + '：', [pg, ctx] = await open(vp, 'vs', 24800); await pg.waitForTimeout(700); const fb = await P(pg, 'fb'), t = await pg.evaluate(() => window.__T);
    ok((await P(pg, 'fin')).length === 1 && fb.length === 1 && Math.abs(fb[0][0].e - t - 24800 - 47000) < 400, T + '沒有告訴平板幾點上鎖 ' + JSON.stringify(fb));
    /* ⭐ 星星越多 ＝ 分數越高：跟平板同時演（老師 2027-01-01 訊息 188）*/ await pg.waitForTimeout(2900); const Z = await pg.evaluate(() => { const o = document.querySelector('.crfb'), q = e => e.getBoundingClientRect(); return { st: o.classList.contains('st'), h: o.querySelector('.crfbst h1').textContent, L: [...o.querySelectorAll('.fst>div')].map(d => [d.textContent, d.querySelectorAll('svg').length, Math.round(q(d.querySelector('u')).height), d.classList.contains('on')]), out: [...o.querySelectorAll('.crfbst h1,.fst>div,.fst b,.fst svg,#crfbx')].filter(e => { const r = q(e); return r.left < 0 || r.right > innerWidth + 1 || r.top < 0 || r.bottom > innerHeight + 1; }).length, rg: !!o.querySelector('.crfbr').offsetParent }; });
    ok(Z.st && Z.h === '星星越多＝分數越高' && !Z.rg && Z.L.length === 5 && Z.L.every((x, i) => x[0] === (i + 1) * 20 + '分' && x[1] === i + 1 && x[3] && (!i || x[2] > Z.L[i - 1][2] + 8)), T + '「星星越多 ＝ 分數越高」的階梯不對 ' + JSON.stringify(Z)); ok(!Z.out, T + '階梯或〔停止問卷〕超出畫面 ' + Z.out); if (process.env.SHOT) await pg.screenshot({ path: process.env.SHOT + '_s' + vp[0] + '.jpg', type: 'jpeg', quality: 80 }); await pg.waitForFunction(() => !document.querySelector('.crfb.st'), null, { timeout: 4000 }).catch(() => ok(0, T + '階梯演完沒有換到倒數那一頁'));
    const V = await pg.evaluate(() => { const o = document.querySelector('.crfb'); if (!o) return null; return { t: o.innerText, bad: [...o.querySelectorAll('h1,p,button,.crfbr b')].filter(e => e.offsetParent).filter(e => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth + 1 || r.top < 0 || r.bottom > innerHeight + 1 || e.scrollWidth > e.clientWidth + 2 || parseFloat(getComputedStyle(e).fontSize) < 20; }).map(e => e.textContent.slice(0, 10) + ' ' + Math.round(e.getBoundingClientRect().bottom)) }; });
    ok(V && /15 秒/.test(V.t) && /停止問卷/.test(V.t) && /錯題前 5 名/.test(V.t), T + '問卷那一頁的字不對'); ok(V && !V.bad.length, T + '放不下：' + (V && V.bad)); if (process.env.SHOT) await pg.screenshot({ path: process.env.SHOT + '_h' + vp[0] + '.jpg', type: 'jpeg', quality: 80 });
    (await require('./_lkchk.js').lkChk(pg, 1)).forEach(x => ok(0, T + '問卷那一頁' + x)); ok(/上鎖/.test(await pg.textContent('#lkb')), T + '問卷的時候右上角應該是〔上鎖〕'); await pg.evaluate(i => { window.__C = Date.now(); document.getElementById(i % 2 ? 'lkb' : 'crfbx').click(); }, i);   /* 右上角的〔🔒 上鎖〕＝〔停止問卷〕，兩顆輪流測 */ await pg.waitForTimeout(150); const x = await P(pg, 'fbx'), c0 = await pg.evaluate(() => window.__C);
    ok(x.length === 1 && x[0][2] - c0 < 200, T + '按〔停止問卷〕沒有馬上告訴平板'); ok(/全班上鎖/.test(await pg.textContent('.crfb')), T + '沒有寫全班上鎖'); await pg.waitForTimeout(2900); ok(await pg.evaluate(() => !!document.getElementById('wa98')), T + '上鎖以後沒有自動進入錯題分析');
    if (i === 0) { ok(await pg.waitForFunction(() => /錯 最多 的 前 5 名/.test((document.querySelector('.wa98h>span') || {}).textContent || ''), null, { timeout: 9000 }).then(() => 1, () => 0), T + '沒有走到全班錯最多的前 5 名'); ok((await pg.$$('.wago')).length === 5, T + '不是 5 題 ' + (await pg.$$('.wago')).length); }
    await ctx.close();
  };
  const timeup = async () => { const [pg, ctx] = await open([1366, 768], 'vs', 2600); await pg.waitForTimeout(2200); ok((await P(pg, 'fbx')).length === 0, '時間還沒到就上鎖'); await pg.waitForTimeout(900); const x = await P(pg, 'fbx'); ok(x.length === 1 && Math.abs(x[0][1] - 2600) < 450, '時間到沒有自己上鎖 ' + JSON.stringify(x)); await ctx.close(); };
  const all = async () => { const [pg, ctx] = await open([1366, 768], 'vs', 16500, { '30401': T0 }); await pg.waitForTimeout(3600); ok((await P(pg, 'fbx')).length === 0 && /寫完了 1 台/.test(await pg.textContent('.crfbn')), '只有 1 台寫完就上鎖，或沒有寫幾台'); await pg.evaluate(t => { window.__FBD['30402'] = t; }, T0); await pg.waitForTimeout(1600); ok((await P(pg, 'fbx')).length === 1, '全班都寫完了，沒有提早上鎖'); await ctx.close(); };
  const leave = async () => { const [pg, ctx] = await open([1366, 768], 'vs', 21200); await pg.waitForTimeout(400); await pg.evaluate(() => { CRS.cfg = null; }); await pg.waitForTimeout(600); ok((await P(pg, 'fbx')).length === 1 && !(await pg.$('#wa98')), '老師離開這一頁，平板沒有上鎖'); await ctx.close(); };
  const other = async () => { const [pg, ctx] = await open([1366, 768], 'x25', 21200); await pg.waitForTimeout(500); ok(!(await pg.$('.crfb')) && (await P(pg, 'fb')).length === 0, '別的任務也出現問卷'); await ctx.close(); };
  try { await Promise.all([...[[1920, 1080], [1080, 466], [1366, 768], [1024, 768], [820, 1180]].map(look), timeup(), all(), leave(), other()]); } catch (e) { F.push('檢查程式停住：' + e.message.slice(0, 200)); }
  await br.close(); const u = [...new Set(F)]; console.log((u.length ? '❌' : '✅') + ' 大螢幕 15 秒問卷：量了 ' + n + ' 項，' + u.length + ' 種失敗'); u.forEach(x => console.log('  ✗ ' + x)); process.exit(u.length ? 1 : 0);
})();
