/* review2/_verify_80b.js — 第八十次 量測：前後測＋問卷（test.html）、第一次 進來 自動 帶 去（story.html?pre=1）、一鍵 QR（qr.html）、老師 結果（result.html）
 *   node review2/_verify_80b.js（只 印 失敗＋一行 總結；擋 真的 Firebase、真的 成績；假 麥克風 ＝ _t/fake_ken.wav）*/
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'); const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.mp3$/.test(f) ? 'audio/mpeg' : /\.wav$/.test(f) ? 'audio/wav' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const U = 'http://localhost:8767/review2/';
async function ctxOf(b, W, H) { const ctx = await b.newContext({ viewport: { width: W, height: H }, permissions: ['microphone'] }); await ctx.addInitScript(() => { window.__R2ANIOK = 1; window.__NOLAST = 1; window.__R2OPEN = 1; window.__NOFAIR = 1; window.R2MODE = 'pp'; /* 第一百二十六次：這 支 量 的 是 開 前後測 的 班（一班 一班 開 以後 沒 登入 會 蓋 鎖）*/ });
  await ctx.route('**/*', r => /score\/url\.js|googleapis|firebaseio|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue()); return ctx; }
const inScreen = p => p.evaluate(() => { const bad = []; document.querySelectorAll('.scr.on button, .scr.on .opt, .scr.on .sq, .scr.on .inp').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.left < -1 || r.right > innerWidth + 1)) bad.push(e.className || e.id); }); return bad.concat(document.documentElement.scrollWidth > innerWidth + 1 ? ['橫向 捲動'] : []); });
(async () => {
  await new Promise(r => srv.listen(8767, r));
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + path.join(__dirname, '_t', 'fake_ken.wav')] });
  for (const [W, H] of [[1180, 820], [820, 1180]]) { const tag = W + 'x' + H;
    const ctx = await ctxOf(b, W, H), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    /* ① story.html?pre=1：沒 做過 前測 ➜ 自動 帶 去 test.html（兩人 一台 兩個 號碼 都 帶）*/
    await p.goto(U + 'story.html?pre=1'); await p.waitForTimeout(500);
    ok(/問卷/.test(await p.textContent('#home .sub')), tag + ' 首頁 沒 說 先 做 問卷');
    await p.evaluate(() => { window.SCID = '40201'; start(2); ['4', '0', '2', '1', '5'].forEach(k => kpKey(k)); kpKey('ok'); });
    await p.waitForURL(/test\.html/, { timeout: 6000 }).catch(() => ok(0, tag + ' 沒有 自動 帶 去 前測'));
    ok(/f=pre/.test(p.url()) && /ids=40201,40215/.test(p.url()), tag + ' 網址 不對 ' + p.url());
    await p.waitForTimeout(400);
    await p.evaluate(() => { window.__Q = []; window.scQAdd = r => __Q.push(r); window.scLive = () => true; window.scFlush = () => {}; });
    ok(await p.evaluate(() => document.querySelector('#intro.on') && /輪流/.test(document.getElementById('isteps').textContent) && /40201 先/.test(document.getElementById('igo').textContent)), tag + ' 前測 開場 不對');
    for (let who = 0; who < 2; who++) {
      await p.click(who ? '#hand .big' : '#igo'); if (!who) { ok(await p.evaluate(() => document.getElementById('rulesov').classList.contains('on') && document.getElementById('rok').disabled && document.querySelectorAll('.rli').length === 5), tag + ' 前測 規則 動畫 不對'); await p.waitForFunction(() => !document.getElementById('rok').disabled, null, { timeout: 12000 }); await p.waitForTimeout(700); ok(await p.evaluate(() => { const r = document.getElementById('rok').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; }), tag + ' 規則〔懂了〕按鈕 超出 畫面'); await p.click('#rok', { force: true }); } await p.waitForTimeout(200);
      if (who === 1) { ok(await p.evaluate(() => document.querySelector('#sv.on') && /🅱 40215/.test(document.getElementById('swho').textContent)), tag + ' 第二位 沒有 開始 問卷'); }
      /* 問卷 8 題（前測 沒有 後測 才 問 的 5 題）*/
      ok(await p.evaluate(() => SVL.length === 6 && document.querySelectorAll('.face').length === 4), tag + ' 前測 問卷 不是 6 題');
      ok((await inScreen(p)).length === 0, tag + ' 問卷 超出 畫面 ' + (await inScreen(p)).join());
      for (let i = 0; i < 6; i++) { await p.click('.face[data-v="' + (who ? 3 : 4) + '"]'); await p.waitForTimeout(420); }
      ok(await p.evaluate(() => !!document.querySelector('#svo.on')), tag + ' 問卷 做完 沒 到 想 說 的 話');
      await p.fill('#sotxt', who ? '' : '我 喜歡 錄音'); await p.click('#svo .big'); await p.waitForTimeout(200);
      await p.click('#tin .big'); await p.waitForTimeout(300);
      /* 挑戰：A、B 選 對；C 第 1 題 故意 錯（小寫、沒 句點）其他 打 對；D 錄音 */
      for (let k = 0; k < 12; k++) { const x = await p.evaluate(() => ITEMS[T.ii]);
        ok((await inScreen(p)).length === 0, tag + ' 第 ' + (k + 1) + ' 題 超出 畫面 ' + (await inScreen(p)).join());
        if (x.type === 'lw' || x.type === 'ls' || x.type === 'rd') { ok(await p.evaluate(() => document.querySelectorAll('.opt').length === 4), tag + ' 第 ' + (k + 1) + ' 題 不是 4 個 選項');
          await p.click('.opt[data-w="' + x.o[0].replace(/"/g, '\\"') + '"]'); await p.waitForTimeout(550); }
        else if (x.type === 'wr') { await p.fill('#winp', k === 7 ? x.ans.toLowerCase().replace(/\.$/, '') : x.ans.replace(/’/g, "'")); await p.click('#wgo'); await p.waitForTimeout(400); }
        else { await p.click('#sgo'); await p.waitForFunction(() => /錄好|沒有 聽到|不能|打不開/.test(document.getElementById('sres').textContent), null, { timeout: 20000 }).catch(() => ok(0, tag + ' 錄音 沒有 結果'));
          const t = await p.textContent('#sres'); ok(/錄好/.test(t), tag + ' 錄音：' + t.slice(0, 40)); await p.click('#snext'); await p.waitForTimeout(300); } }
      ok(await p.evaluate(() => !!document.querySelector('#done.on')), tag + ' 做完 沒 到 完成 頁');
      const r = await p.evaluate(id => JSON.parse(localStorage.getItem('r2t2:pre:' + id)), who ? '40215' : '40201');
      ok(r && r.A === 25 && r.B === 25 && r.C >= 19 && r.C < 25 && r.D > 0 && r.D <= 25 && Math.abs(r.tot - Math.round(r.A + r.B + r.C + r.D)) <= 1, tag + ' 分數 不對 ' + JSON.stringify(r && { A: r.A, B: r.B, C: r.C, D: r.D, tot: r.tot }));
      const q = await p.evaluate(id => JSON.parse(localStorage.getItem('r2q2:pre:' + id)), who ? '40215' : '40201');
      ok(q && Object.keys(q.a).length === 6 && q.a.int === (who ? 3 : 4) && (who || q.o === '我 喜歡 錄音'), tag + ' 問卷 沒 存 好');
      await p.waitForTimeout(1500); ok((await inScreen(p)).length === 0, tag + ' 完成 頁 超出 畫面');
      ok(/換 🅱 40215|開始 寫 寵物 短文/.test(await p.textContent('#dnext')), tag + ' 完成 頁 下一步 不對');
      if (who === 0) { await p.click('#dnext'); await p.waitForTimeout(300); ok(await p.evaluate(() => !!document.querySelector('#hand.on')), tag + ' 沒有 交給 下一位'); }
    }
    const Q = await p.evaluate(() => __Q.map(r => r.id + ':' + r.set + ':' + r.raw + ':' + r.qs.length));
    ok(Q.length === 2 && Q.every(s => /:g4gm_r2-pre:\d+:20$/.test(s)), tag + ' 前測 成績 沒 送 ' + JSON.stringify(Q));
    /* ② 做完 ➜ 回 短文 頁，直接 到 選 單字（兩個 號碼 都 在）*/
    await p.click('#dnext'); await p.waitForURL(/story\.html/, { timeout: 5000 }).catch(() => ok(0, tag + ' 沒有 回 短文 頁')); await p.waitForTimeout(600);
    await p.evaluate(() => { const b = document.getElementById('rok'); if (b) { b.disabled = false; b.click(); } }); await p.waitForTimeout(200);
    ok(await p.evaluate(() => document.querySelector('#pick.on') && ST.ids.join() === '40201,40215' && ST.mode === 2), tag + ' 回來 沒 接著 選 單字');
    /* ③ 做過 的 人 再 進來 不會 再 做 */
    await p.goto(U + 'story.html?pre=1'); await p.waitForTimeout(400);
    await p.evaluate(() => { window.SCID = '40201'; start(1); }); await p.waitForTimeout(700); await p.evaluate(() => { const b = document.getElementById('rok'); if (b) { b.disabled = false; b.click(); } }); await p.waitForTimeout(200);
    ok(/story\.html/.test(p.url()) && await p.evaluate(() => !!document.querySelector('#pick.on')), tag + ' 做過 前測 還 被 帶 去');
    /* ④ 沒有 ?pre=1（老師 關掉）＝ 不 帶 去 */
    await p.evaluate(() => localStorage.clear()); await p.goto(U + 'story.html'); await p.waitForTimeout(400);
    await p.evaluate(() => { window.SCID = '40203'; start(1); }); await p.waitForTimeout(500); await p.evaluate(() => { const b = document.getElementById('rok'); if (b) { b.disabled = false; b.click(); } }); await p.waitForTimeout(200);
    ok(/story\.html/.test(p.url()) && await p.evaluate(() => !!document.querySelector('#pick.on')), tag + ' 沒 打勾 也 被 帶 去');
    /* ⑤ 後測：問卷 13 題、跟 前測 比 */
    await p.evaluate(() => localStorage.setItem('r2t2:pre:40209', JSON.stringify({ A: 15, B: 20, C: 15, D: 18, tot: 68 })));
    await p.goto(U + 'test.html?f=post&ids=40209'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => SVL.length === 9 && ITEMS.length === 12 && ITEMS[0].au === 'turtle'), tag + ' 後測 題目／問卷 不對');
    await p.evaluate(() => { T.ids = ['40209']; T.who = 0; personGo(); T.pts = ITEMS.map(x => x.pts); T.ans = ITEMS.map(() => 1); finish(); }); await p.waitForTimeout(400);
    ok(/進步 32 分/.test(await p.textContent('#dmsg')) && await p.evaluate(() => document.querySelectorAll('#dbars .t i.pv').length === 4), tag + ' 後測 沒有 跟 前測 比');
    /* ⑥ 書寫 計分 */
    const wc = await p.evaluate(() => [wrCheck('She’s yellow.', 'She’s yellow.').pts, wrCheck("she's yellow", 'She’s yellow.').pts, wrCheck('Shes yellow.', 'She’s yellow.').pts, wrCheck('I havea cat.', 'I have a cat.').pts, wrCheck('My name is amy.', 'My name is Amy.').pts]);
    ok(JSON.stringify(wc) === '[5,3,4,4,4]', tag + ' 書寫 計分 ' + JSON.stringify(wc));
    ok(!errs.length, tag + ' 網頁 錯誤 ' + errs.slice(0, 3).join(' | '));
    await ctx.close(); }
  /* ⑦ QR 頁 */
  { const ctx = await ctxOf(b, 1180, 820), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(U + 'qr.html'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => document.querySelectorAll('.qr svg').length === 3 && /index\.html/.test(document.querySelectorAll('.u')[0].textContent) && /story\.html\?pre=1/.test(document.querySelectorAll('.u')[1].textContent)), 'QR 沒有 3 個（第一百二十一次：第 1 張 ＝ 🗺 任務 地圖）或 沒有 ?pre=1');
    await p.click('#pre'); await p.waitForTimeout(200); ok(await p.evaluate(() => !/pre=1/.test(document.querySelectorAll('.u')[1].textContent)), 'QR 取消 打勾 網址 沒 變');
    await p.click('.qr[data-i="2"]'); ok(await p.evaluate(() => document.getElementById('full').classList.contains('on') && /f=post/.test(document.getElementById('fu').textContent)), 'QR 放大 不對');
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'QR 頁 橫向 捲動'); ok(!errs.length, 'QR 頁 錯誤 ' + errs.join());
    await ctx.close(); }
  /* ⑧ 結果 頁（假 資料；α 跟 手算 一樣）*/
  { const ctx = await ctxOf(b, 1180, 820), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(U + 'result.html'); await p.waitForTimeout(400);
    /* 第八十五次：問卷 前測 6 題（核心）、挑戰 12 題；α 用 轉 好 的 分數 手算 */
    const rows = [[4, 4, 3, 4, 3, 4], [3, 3, 3, 2, 2, 3], [2, 2, 1, 2, 1, 2], [4, 3, 4, 3, 4, 4], [3, 2, 2, 3, 2, 3]];
    const R = await p.evaluate(rows => { const core = TSV.filter(x => !x.po && !x.off), mk = v => { const a = {}; core.forEach((x, j) => { a[x.k] = x.rev ? 5 - v[j] : v[j]; }); return { a }; };
      DQ = {}; DT = {}; rows.forEach((r, i) => { DQ['4020' + (i + 1)] = { pre: mk(r) }; DT['4020' + (i + 1)] = { pre: { v: 12, ans: TD.pre.items.map(() => 0.5) }, post: { v: 12, ans: TD.pre.items.map(() => 0.6) } }; });
      paint(); const csvS = csv(); return { k: core.length, R: window.__R, rows: document.querySelectorAll('#tb tr').length, v1: document.getElementById('v1').textContent, csv: csvS.split('\n').length, head: csvS.slice(0, 40) }; }, rows);
    const m = a => a.reduce((s, x) => s + x, 0) / a.length, v = a => { const mm = m(a); return a.reduce((s, x) => s + (x - mm) ** 2, 0) / (a.length - 1); };
    const k = 6, sv = [...Array(k).keys()].reduce((s, j) => s + v(rows.map(r => r[j])), 0), tv = v(rows.map(r => r.reduce((s, x) => s + x, 0))), al = k / (k - 1) * (1 - sv / tv);
    ok(R.k === 6, '結果 問卷 核心 不是 6 題：' + R.k);
    ok(R.R && Math.abs(R.R.ap - al) < 1e-9, '結果 α ' + (R.R && R.R.ap) + ' ≠ 手算 ' + al);
    ok(R.rows >= 5 && /10/.test(R.v1) && R.csv >= 6 && /號碼/.test(R.head), '結果 表格／CSV 不對 ' + JSON.stringify(R).slice(0, 300));
    ok(!errs.length, '結果 頁 錯誤 ' + errs.join()); await ctx.close(); }
  await b.close(); srv.close();
  fails.forEach(f => console.log('✗ ' + f)); console.log((fails.length ? '✗' : '✓') + ' 第八十次 前後測／問卷／QR／結果 量了 ' + n + ' 項，失敗 ' + fails.length + ' 項');
  process.exit(fails.length ? 1 : 0);
})();
