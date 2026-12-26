/* review2/_verify_84.js — 第八十四次 量測（只 印 失敗＋一行 總結；擋 真的 成績、真的 Firebase，用 記憶體 假 資料庫）
 * ① 大廳：〔✍️ 寫 短文〕帶 ?pre=1；登入 後 還沒 做 前測 ＝ 自動 去 test.html?f=pre&back=2；做過 ＝ 不 跳
 * ② 前測：問卷 做 一半 重新 打開 ＝ 接著 問卷；問卷 做完＋挑戰 做 3 題 重新 打開 ＝ 問卷 不 再 問、接著 第 4 題；做完 ＝ 進度 清掉
 * ③ 做過 前測 再 打開 ＝「✅ 已經 做過」➜ 回 大廳；別 台 平板 做過（只有 Firebase）也 一樣
 * ④ 寫 短文：打 2 句 重新 打開 ＝ 問〔▶ 接著 做〕➜ 第 3 句、單字 一樣；〔🔄 重新 開始〕＝ 清掉；別 台 平板（Firebase）存 的 也 會 問
 * ⑤ 丙：送出 作品 按〔🖼 放上 作品牆〕還 沒 做 後測 ＝ 去 test.html?f=post&back=3；後測 做完 ➜ 回 作品牆 */
const { chromium } = require('playwright');
const U = 'file://' + __dirname + '/';
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
const FAKE = () => { window.__MEM = JSON.parse(sessionStorage.getItem('__mem') || '{}'); if (!window.LDB) return; LDB.on = () => true;
  const sv = () => sessionStorage.setItem('__mem', JSON.stringify(__MEM));
  const g = k => k.split('/').reduce((o, x) => o && o[x], __MEM); const s = (k, v) => { const a = k.split('/'); let o = __MEM; a.slice(0, -1).forEach(x => { o = o[x] = o[x] || {}; }); if (v == null) delete o[a[a.length - 1]]; else o[a[a.length - 1]] = JSON.parse(JSON.stringify(v)); sv(); };
  LDB.get = k => Promise.resolve(JSON.parse(JSON.stringify(g(k) == null ? null : g(k))));
  LDB.must = (m, k, v) => { s(k, v); return Promise.resolve(true); }; LDB.set = (k, v) => { s(k, v); return Promise.resolve(true); }; LDB.del = k => { s(k, null); return Promise.resolve(true); };
  LDB.patch = (k, v) => { Object.keys(v).forEach(x => s(k + '/' + x, v[x])); return Promise.resolve(true); };
  LDB.poll = (k, ms, cb) => { cb(JSON.parse(JSON.stringify(g(k) || null))); return () => {}; }; };
(async () => {
  const b = await chromium.launch();
  for (const [W, H] of [[1180, 820], [820, 1180]]) { const tag = W + 'x' + H;
    const ctx = await b.newContext({ viewport: { width: W, height: H } });
    await ctx.route('**/*', r => /score\/url\.js|live\/fb\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await ctx.addInitScript("addEventListener('DOMContentLoaded', " + FAKE.toString() + ")");
    await ctx.addInitScript(() => { window.__R2OPEN = 1; window.__NOFAIR = 1; window.R2MODE = 'pp'; window.__R2ANIOK = 1; window.__NOLAST = 1; window.__R2MOK = 1; window.__R2OLDFLOW = 1;   /* 第一百三十三次：這 支 量 舊 流程；新 流程 的 做 一半 自動 存 ＝ _verify_133.js */ });   /* 第一百二十八次：這 支 量 的 是「開 前後測 的 班」（第一百一十六次 一班 一班 開 以後，沒 設 ＝ 前測 整個 關掉 ➜ #r2pre84 不 出現 ➜ 當掉）*/
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    const fake = () => p.evaluate('(' + FAKE.toString() + ')()');
    const toEnd = async () => { for (let k = 0; k < 40; k++) { if (await p.evaluate(() => !!document.querySelector('#done.on'))) return; const x = await p.evaluate(() => ITEMS[T.ii]);
      if (x.type === 'wr') { await p.fill('#winp', x.ans); await p.click('#wgo'); } else if (x.type === 'sp') { await p.evaluate(() => { SP.skip = 1; spNext(); }); } else await p.click('.opt[data-w="' + x.o[0].replace(/"/g, '\\"') + '"]');
      await p.waitForTimeout(520); } };
    /* ① 大廳 */
    await p.goto(U + 'index.html'); await p.waitForTimeout(600);
    ok(await p.evaluate(() => /story\.html\?pre=1/.test(document.querySelector('.r2b2').getAttribute('href'))), tag + ' 大廳 寫 短文 沒有 帶 ?pre=1');
    ok(!(await p.$('#r2pre84')), tag + ' 沒 登入 就 跳 前測');
    await p.evaluate(() => { window.SCID = '40201'; }); await p.waitForTimeout(1000);
    ok(await p.isVisible('#r2pre84'), tag + ' 登入 後 沒有 出現「先 做 問卷＋前測」');
    ok(await p.evaluate(() => { const r = document.getElementById('r2pre84go').getBoundingClientRect(); return r.bottom <= innerHeight && r.right <= innerWidth && r.height >= 70; }), tag + ' 前測 按鈕 超出 畫面 或 太 小');
    await p.waitForURL(/test\.html\?f=pre&back=2&ids=40201/, { timeout: 7000 }).catch(() => ok(0, tag + ' 5 秒 後 沒有 自動 去 前測：' + p.url()));
    /* ② 前測：問卷 做 3 題 ➜ 重新 打開 */
    await p.waitForTimeout(500); ok(await p.isVisible('#intro'), tag + ' 前測 沒有 到 開場');
    await p.evaluate(() => RULES.show = (k, n, f) => f()); await p.click('#igo'); await p.waitForTimeout(300);
    for (let i = 0; i < 3; i++) { await p.click('.face[data-v="4"]'); await p.waitForTimeout(450); }
    await p.reload(); await p.waitForTimeout(600); await p.evaluate(() => RULES.show = (k, n, f) => f()); await p.click('#igo'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !!document.querySelector('#sv.on') && T.si === 3 && T.sv.int === 4), tag + ' 問卷 沒有 接著 第 4 題（' + (await p.evaluate(() => T.si)) + '）');
    ok(/接著 上次/.test(await p.evaluate(() => (document.querySelector('.r2toast') || {}).textContent || '')), tag + ' 問卷 接著 做 沒有 提示');
    for (let i = 3; i < 6; i++) { await p.click('.face[data-v="3"]'); await p.waitForTimeout(450); }
    await p.click('#svo .big'); await p.waitForTimeout(200); await p.click('#tin .big'); await p.waitForTimeout(300);
    for (let k = 0; k < 3; k++) { const x = await p.evaluate(() => ITEMS[T.ii]); await p.click('.opt[data-w="' + x.o[0] + '"]'); await p.waitForTimeout(550); }
    ok(await p.evaluate(() => !!(__MEM.rooms && __MEM.rooms['9402'].r2p2['40201'].pre.ii === 3)), tag + ' 進度 沒有 存 到 Firebase');
    await p.reload(); await p.waitForTimeout(600); await p.evaluate(() => RULES.show = (k, n, f) => f()); await p.click('#igo'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !!document.querySelector('#tst.on') && T.ii === 3 && T.ans.slice(0, 3).join() === '1,1,1'), tag + ' 挑戰 沒有 接著 第 4 題、或 問卷 又 問 一次');
    await toEnd(); ok(await p.isVisible('#done'), tag + ' 前測 沒有 做完');
    ok(await p.evaluate(() => !localStorage.getItem('r2p2:pre:40201') && !(__MEM.rooms['9402'].r2p2 && __MEM.rooms['9402'].r2p2['40201'] && __MEM.rooms['9402'].r2p2['40201'].pre)), tag + ' 做完 了 進度 沒有 清掉');
    ok(/回 Review 2 大廳/.test(await p.textContent('#dnext')), tag + ' 做完 按鈕 不是 回 大廳');
    await p.click('#dnext'); await p.waitForURL(/index\.html/, { timeout: 4000 }).catch(() => ok(0, tag + ' 沒有 回 大廳'));
    await p.evaluate(() => { window.SCID = '40201'; }); await p.waitForTimeout(1200); ok(!(await p.$('#r2pre84')), tag + ' 做過 前測 大廳 還 跳');
    /* ③ 別 台 平板 做過（只有 Firebase）*/
    await p.goto(U + 'test.html?f=pre&back=2&ids=40202'); await fake();
    await p.evaluate(() => { __MEM.rooms['9402'].r2t2 = __MEM.rooms['9402'].r2t2 || {}; __MEM.rooms['9402'].r2t2['40202'] = { pre: { tot: 70 } }; sessionStorage.setItem('__mem', JSON.stringify(__MEM)); });
    await p.reload(); await p.waitForTimeout(700);
    ok(/已經 做過/.test(await p.textContent('#dmsg')) && await p.isVisible('#done'), tag + ' Firebase 做過 還 要 再 做');
    ok(await p.evaluate(() => !!localStorage.getItem('r2t2:pre:40202')), tag + ' Firebase 做過 沒有 記 在 這 台');
    /* ④ 寫 短文 存 一半 */
    await p.goto(U + 'story.html'); await p.waitForTimeout(500); await p.evaluate(() => { window.SCID = '40203'; RULES.show = (k, n, f) => f(); });
    await p.click('text=一個人 寫'); await p.waitForTimeout(400);
    for (const [k, v] of [['pet', 'cat'], ['sx', 'g'], ['nm', 'Amy'], ['pnm', 'Coco'], ['col', 'white'], ['lk', 'fish'], ['cn', 'sing']]) await p.evaluate(k => window.P95 && P95.go(['pet', 'sx', 'nm', 'pnm', 'col', 'lk', 'cn'].indexOf(k)), k), await p.click(`.chip[data-k="${k}"][data-v="${v}"]`);
    await p.click('#pgo'); await p.waitForFunction(() => !document.getElementById('inp').disabled, null, { timeout: 5000 });
    for (let i = 0; i < 2; i++) { const t = await p.evaluate(() => lines()[ST.li].en); await p.type('#inp', t.replace('’', "'")); await p.click('#tnext'); await p.waitForTimeout(400); }
    ok(await p.evaluate(() => JSON.parse(localStorage.getItem('r2s:40203')).li === 2), tag + ' 打 2 句 沒有 存');
    await p.reload(); await p.waitForTimeout(500); await p.evaluate(() => { window.SCID = '40203'; RULES.show = (k, n, f) => f(); }); await p.click('text=一個人 寫'); await p.waitForTimeout(500);
    /* 第一百五十次：號碼跟打字頁一樣（📌 標題不算一句）➜ 打完標題和第 1 句 ＝ 第 2 句 */ ok(await p.isVisible('#r2res') && /第 2 句/.test(await p.textContent('#r2res')), tag + ' 沒有 問「接著 做」');
    ok(await p.evaluate(() => [...document.querySelectorAll('#r2res button')].every(b => { const r = b.getBoundingClientRect(); return r.bottom <= innerHeight && r.right <= innerWidth && r.height >= 60; })), tag + ' 接著 做 按鈕 超出 畫面 或 太 小');
    await p.click('#r2rgo'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !!document.querySelector('#type.on') && ST.li === 2 && ST.ch.pet === 'cat' && ST.ch.cn === 'sing' && !document.getElementById('inp').disabled), tag + ' 接著 做 沒有 到 第 3 句');
    for (let i = 2; i < 7; i++) { const t = await p.evaluate(() => lines()[ST.li].en); await p.type('#inp', t.replace('’', "'")); await p.click('#tnext'); await p.waitForTimeout(400); }
    ok(await p.evaluate(() => !!document.querySelector('#rec.on') && JSON.parse(localStorage.getItem('r2s:40203')).stg === 'rec'), tag + ' 打完 沒有 存 錄音 階段');
    await p.reload(); await p.waitForTimeout(500); await p.evaluate(() => { window.SCID = '40203'; RULES.show = (k, n, f) => f(); }); await p.click('text=一個人 寫'); await p.waitForTimeout(500);
    ok(/錄音 錄到/.test(await p.textContent('#r2res')), tag + ' 錄音 階段 沒有 說 錄到 哪');
    await p.click('#r2rnew'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !localStorage.getItem('r2s:40203') && !!document.querySelector('#pick.on')), tag + ' 重新 開始 沒有 清掉');
    /* 別 台 平板 存 的 */
    await p.evaluate(() => { const o = { v: 1, mode: 1, ids: ['40204'], ch: { pet: 'dog', sx: 'b', nm: 'Ken', pnm: 'Max', col: 'black', lk: 'bones', cn: 'run' }, stg: 'type', li: 4, miss: 0, mt: [0, 0, 0, 0, 0, 0, 0], el: 1000, ty: { a: [0, 0, 0, 0, 0, 0, 0], lt: [1, 1, 1, 1, 0, 0, 0], ln: [5, 5, 5, 5, 0, 0, 0] }, ra: [0, 0, 0, 0, 0, 0, 0], rl: 1, t: Date.now() };
      __MEM.rooms['9402'].r2s = { '40204': o }; sessionStorage.setItem('__mem', JSON.stringify(__MEM)); });
    await p.reload(); await p.waitForTimeout(500); await p.evaluate(() => { window.SCID = '40204'; RULES.show = (k, n, f) => f(); }); await p.click('text=一個人 寫'); await p.waitForTimeout(600);
    ok(await p.isVisible('#r2res') && /第 4 句/.test(await p.textContent('#r2res')), tag + ' 別 台 平板 存 的 沒有 問');
    await p.click('#r2rgo'); await p.waitForTimeout(400); ok(await p.evaluate(() => ST.li === 4 && ST.ch.pet === 'dog' && !!document.querySelector('#type.on')), tag + ' 別 台 平板 接著 做 不對');
    /* ⑤ 丙：送出 作品 ➜ 作品牆 ＝ 先 後測 */
    await p.evaluate(() => { localStorage.setItem('r2x:40205', '1'); ST.ids = ['40205']; r2Wall(); }); await p.waitForURL(/test\.html\?f=post&back=3&ids=40205/, { timeout: 5000 }).catch(() => ok(0, tag + ' 作品牆 前 沒有 去 後測：' + p.url()));
    await p.waitForTimeout(500); ok(/短文 寫完 了/.test(await p.textContent('#isteps')), tag + ' 後測 開場 沒 說 短文 寫完');
    await p.evaluate(() => RULES.show = (k, n, f) => f()); await p.click('#igo'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => SVL.length === 9), tag + ' 後測 問卷 不是 9 題');
    for (let i = 0; i < 9; i++) { await p.click('.face[data-v="4"]'); await p.waitForTimeout(430); } await p.click('#svo .big'); await p.waitForTimeout(200); await p.click('#tin .big'); await p.waitForTimeout(300);
    await toEnd(); ok(/動態牆/.test(await p.textContent('#dnext')), tag + ' 後測 做完 按鈕 不是 回 作品牆');
    await p.click('#dnext'); await p.waitForURL(/wall\.html\?my=1/, { timeout: 4000 }).catch(() => ok(0, tag + ' 後測 做完 沒有 回 動態牆'));
    await p.waitForTimeout(500); ok(await p.isVisible('#feed'), tag + ' 沒有 打開 動態牆');
    await p.goBack().catch(() => {}); await p.goto(p.url().replace(/[^/]*$/, 'story.html')); await p.waitForTimeout(500); await p.evaluate(() => { ST.ids = ['40205']; r2Wall(); }); await p.waitForTimeout(900); ok(/wall\.html/.test(p.url()), tag + ' 做過 後測 還 跳 ' + p.url());
    ok(errs.length === 0, tag + ' 錯誤：' + errs.slice(0, 3).join(' | '));
    await ctx.close(); }
  await b.close();
  fails.forEach(f => console.log('❌ ' + f)); console.log('Review 2 第八十四次 量測 ' + n + ' 項，' + fails.length + ' 個 失敗');
  process.exit(fails.length ? 1 : 0);
})();
