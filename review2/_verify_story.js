/* review2/_verify_story.js — ✍️ 寫 短文 頁 量測（2026-12-07 第七十九次）。只 印 失敗 項＋一行 總結。
 * 量：三種 螢幕 ✕ 一個人／兩人 一台：選 字 ➜ 7 句 打字（故意 打錯 一次）➜ 生 圖 ➜ 心智圖 ➜ 評分 60～100、沒有 超出 畫面、沒有 錯誤；
 *     作品牆（假 資料庫）：作品 畫得 出來、自己 的 ❤ 不能 按、同學 的 可以 按。
 * 🔒 絕對 不 連 真的 成績（score/url.js 擋掉）、不 連 真的 Firebase（live/fb.js 擋掉，作品牆 用 記憶體 假 資料庫）。 */
const { chromium } = require('playwright');
const VPS = [[1180, 820], [820, 1180], [1920, 1080]];
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
(async () => {
  const b = await chromium.launch();
  for (const [W, H] of VPS) for (const mode of [1, 2]) {
    const tag = W + 'x' + H + (mode === 2 ? ' 兩人' : ' 一人');
    const p = await b.newPage({ viewport: { width: W, height: H } }); await p.addInitScript(() => { window.__R2ANIOK = 1; window.__R2OPEN = 1; window.__R2OLDFLOW = 1;   /* 第一百三十三次：這 支 量 舊 流程（7 句 打完 才 錄）；新 流程 ＝ _verify_133.js */ }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', r => /score\/url\.js|live\/fb\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.goto('file://' + __dirname + '/story.html'); await p.waitForTimeout(500);
    await p.evaluate(() => { window.SCID = '40230'; window.__MEM = {}; LDB.on = () => true;
      const g = k => k.split('/').reduce((o, x) => o && o[x], __MEM); const s = (k, v) => { const a = k.split('/'); let o = __MEM; a.slice(0, -1).forEach(x => { o = o[x] = o[x] || {}; }); if (v == null) delete o[a[a.length - 1]]; else o[a[a.length - 1]] = v; };
      LDB.must = (m, k, v) => { s(k, v); return Promise.resolve(true); }; LDB.set = (k, v) => { s(k, v); return Promise.resolve(true); }; LDB.del = k => { s(k, null); return Promise.resolve(true); };
      LDB.patch = (k, v) => { Object.keys(v).forEach(x => s(k + '/' + x, v[x])); return Promise.resolve(true); };
      LDB.poll = (k, ms, cb) => { cb(JSON.parse(JSON.stringify(g(k) || null))); const t = setInterval(() => cb(JSON.parse(JSON.stringify(g(k) || null))), 300); return () => clearInterval(t); }; });
    await p.click(mode === 1 ? 'text=一個人 寫' : 'text=兩人 一台'); await p.waitForTimeout(300);
    if (mode === 2) { for (const k of '40230') await p.click('#kov .kp button:has-text("' + k + '")'); await p.click('#kov .kp button:has-text("✔")'); ok(/重複|第二位/.test(await p.textContent('#kmsg')), tag + ' 第二位 打 同一個 號碼 沒有 擋');
      for (const k of ['⌫', '⌫', '1', '5']) await p.click('#kov .kp button:has-text("' + k + '")'); await p.click('#kov .kp button:has-text("✔")'); await p.waitForTimeout(300); }
    ok(await p.evaluate(() => window.SCNOPW === 1 && !document.querySelector('.scpw')), tag + ' 登入 還 要 密碼');
    await p.waitForFunction(() => { const b = document.getElementById('rok'); return b && !b.disabled; }, null, { timeout: 12000 }).catch(() => {}); ok(await p.evaluate(() => document.querySelectorAll('.rli').length) === (mode === 2 ? 6 : 5), tag + ' 規則 條數 不對'); await p.waitForTimeout(700); ok(await p.evaluate(() => { const r = document.getElementById('rok').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; }), tag + ' 規則〔懂了〕按鈕 超出 畫面'); await p.click('#rok', { force: true });
    ok(await p.isVisible('#pick'), tag + ' 沒有 到 選 字：' + (await p.textContent('#kmsg')) + errs.join('|')); if (!(await p.isVisible('#pick'))) { await p.close(); continue; }
    for (const [k, v] of [['pet', 'dog'], ['sx', 'b'], ['nm', 'Ken'], ['pnm', 'Max'], ['col', 'black and white'], ['lk', 'bones'], ['cn', 'play ball']]) { await p.evaluate(k => window.P95 && P95.go(['pet', 'sx', 'nm', 'pnm', 'col', 'lk', 'cn'].indexOf(k)), k), await p.click(`.chip[data-k="${k}"][data-v="${v}"]`); }
    ok(!(await p.isDisabled('#pgo')), tag + ' 選 完 按鈕 沒有 開'); await p.click('#pgo'); await p.waitForTimeout(300);
    await p.waitForFunction(() => !document.getElementById('inp').disabled, null, { timeout: 5000 });
    for (let i = 0; i < (mode === 2 ? 6 : 7); i++) { const t = await p.evaluate(() => lines()[ST.li].en);
      if (i === 1) { await p.type('#inp', t.slice(0, 2).toLowerCase()); ok(await p.isHidden('#tnext'), tag + ' 打錯 也 可以 下一句'); ok(/大寫|k-cap/.test((await p.textContent('#ttip')) + await p.getAttribute('#thint', 'class')), tag + ' 打錯 大寫 沒有 提示'); await p.fill('#inp', ''); await p.evaluate(() => onType()); }
      if (mode === 2) ok((await p.textContent('#turn')).indexOf(await p.evaluate(() => TY.a[ST.li] ? '🅱' : '🅰')) >= 0, tag + ' 第 ' + (i + 1) + ' 句 輪 錯 人');
      await p.type('#inp', t.replace('’', "'")); ok(await p.isVisible('#tnext'), tag + ' 第 ' + (i + 1) + ' 句 打 對 了 不能 下一句：' + t); await p.click('#tnext'); await p.waitForFunction(() => !document.getElementById('inp').disabled || document.querySelector('#rec.on'), null, { timeout: 5000 }); }
    /* 第八十次：打完 字 ➜ 🎤 錄音（這 個 量測 不 錄，直接 跳過；錄音 在 _verify_80.js 量）*/
    ok(await p.isVisible('#rec'), tag + ' 打完 沒 到 錄音'); await p.evaluate(() => { REC.close && REC.close(); RC.nomic = 1; artGo(); }); await p.waitForTimeout(300); await p.evaluate(() => { const c = document.getElementById('fxst'); }); await p.evaluate(() => { if (FXS.stop) FXS.stop(); artPaint(); scr('art'); });
    ok(await p.isVisible('#art'), tag + ' 沒有 到 生 圖'); ok(await p.evaluate(() => !!document.querySelector('#artw .r85ph img') && document.querySelector('#artw .r85ph img').getAttribute('src').indexOf('ph/dog_') === 0), tag + ' 真實 照片 沒有 出來');
    for (const s of ['星空', '彩虹 花園', '溫暖 房間', '霓虹', '再 生 一張']) await p.click('text=' + s);
    await p.click('text=看 我 的 心智圖'); await p.evaluate(() => { window.say = (s, cb) => { if (cb) setTimeout(cb, 10); }; }); await p.waitForTimeout(4500);
    ok(!(await p.isDisabled('#mmgo')), tag + ' 心智圖 沒有 演完'); ok(await p.evaluate(() => [...document.querySelectorAll('#mm text')].every(t => { const r = t.getBBox(), q = t.closest('g') && t.closest('g').querySelector('rect,circle'); if (!q) return true; const R = q.getBBox(); return r.x >= R.x - 2 && r.x + r.width <= R.x + R.width + 2; })), tag + ' 心智圖 字 超出 方框');
    await p.click('#mmgo'); await p.waitForTimeout(2600); const sc = +(await p.textContent('#rsc')); ok(sc >= 60 && sc <= 100 && sc % 5 === 0, tag + ' 分數 不對：' + sc);
    ok(await p.evaluate(() => Object.keys((__MEM.rooms && __MEM.rooms['9402'] && __MEM.rooms['9402'].r2) || {}).length === 1), tag + ' 作品 沒有 放上 作品牆');
    if (mode === 2) ok(await p.evaluate(() => { const k = Object.keys(__MEM.rooms['9402'].r2)[0]; return __MEM.rooms['9402'].r2[k].m.length === 2; }), tag + ' 兩人 作品 沒有 記 兩個 號碼');
    await p.evaluate(() => { __MEM.rooms['9402'].r2['40211'] = { m: ['40211'], c: { pet: 'cat', sx: 'g', nm: 'Amy', pnm: 'Coco', col: 'white', lk: 'fish', cn: 'sing' }, st: 1, sd: 5, mg: 1, ai: 85, t: 1 }; });
    await p.evaluate(() => ST.ids.forEach(id => localStorage.setItem('r2t2:post:' + id, '{"tot":80}')));   /* 第八十四次：做過 後測 ＝ 直接 到 作品牆（沒 做過 ＝ 先 去 後測，_verify_84.js 量）*/
    await p.click('text=放上 作品牆'); await p.waitForTimeout(900);
    const hs = await p.$$eval('.heart', x => x.map(h => h.disabled)); ok(hs.length === 2 && hs.filter(x => x).length === 1, tag + ' 作品牆 ❤ 不對：' + JSON.stringify(hs));
    await p.click('.heart:not([disabled])'); await p.waitForTimeout(700); ok(await p.evaluate(() => !!(__MEM.rooms['9402'].r2h && __MEM.rooms['9402'].r2h['40211'] && __MEM.rooms['9402'].r2h['40211']['40230'])), tag + ' ❤ 沒有 存');
    for (const id of ['home', 'pick', 'type', 'art', 'mind', 'rate', 'wall']) { await p.evaluate(id => { [].forEach.call(document.querySelectorAll('.scr'), s => s.classList.toggle('on', s.id === id)); }, id);
      const o = await p.evaluate(() => [...document.querySelectorAll('.scr.on *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).map(e => e.className || e.tagName).slice(0, 3));
      ok(!o.length, tag + ' ' + id + ' 超出 左右：' + o.join(',')); }
    ok(!errs.length, tag + ' 錯誤：' + errs.join(' | '));
    await p.close();
  }
  await b.close(); fails.forEach(f => console.log('❌ ' + f)); console.log('review2 寫 短文 量測 ' + n + ' 項，' + fails.length + ' 個 失敗');
})();
