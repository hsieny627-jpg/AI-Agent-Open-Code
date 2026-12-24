/* dream/_verify_test.js — 🌟 我 的 夢想 前測／後測＋問卷 量測（第一百二十三次）
 *   node dream/_verify_test.js（只 印 失敗＋一行 總結；3 種 螢幕 ✕ A 卷／B 卷／三年級）*/
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'); const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.jpg$/.test(f) ? 'image/jpeg' : /\.mp3$/.test(f) ? 'audio/mpeg' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const U = 'http://localhost:8791/dream/', TD = require('./_test_data.js');
(async () => {
  const T = fs.readFileSync(path.join(__dirname, 'test.html'), 'utf8');
  ok(/0\.8 \* s\.pron \+ 0\.2 \* s\.inton/.test(T), '錄音 不是 80／20'); ok(!/Math\.max\(60/.test(T.slice(T.indexOf('function spStop'), T.indexOf('function spNext'))), '錄音 有 加 底');
  ok(!/r2t2|r2q2|r2p2|g4gm_r2-/.test(T), '還 在 用 Review 2 的 鑰匙'); ok(/id="drgate"/.test(T), '沒有 上鎖（夢想 先 藏；第一百二十四次 ＝ 一班 一班 開）');
  ['A', 'B'].forEach(f => { const P = { A: 0, B: 0, C: 0, D: 0 }; TD[f].items.forEach(x => P[x.p] += x.pts); ok(P.A === 25 && P.B === 25 && P.C === 25 && P.D === 25, f + ' 卷 四 部分 不是 各 25'); });
  ok(TD.SV.slice(0, 6).every((x, i) => x.t === require('../review2/_test_data.js').SV.filter(y => !y.off && !y.po)[i].t), '問卷 第 1～6 題 跟 Review 2 不 一樣');
  await new Promise(r => srv.listen(8791, r));
  const b = await chromium.launch();
  /* 上鎖 */
  { const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } }); await ctx.route('**/*', r => /firebase|googleapis|script\.google|score\/url\.js/.test(r.request().url()) ? r.abort() : r.continue());
    const p = await ctx.newPage(); await p.goto(U + 'test.html?f=pre'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !!document.getElementById('drlock') && /請 先 登入/.test(document.body.innerText)), '沒 登入 的 學生 沒有 看到「請 先 登入」');
    /* 第一百二十四次：登入 了、這 一班 沒 開 ＝「老師 還沒 開放」*/
    const p2 = await ctx.newPage(); await p2.addInitScript(() => { window.__NOFAIR = 1; window.__DRID = '40201'; window.__DRCONF = {}; }); await p2.goto(U + 'test.html?f=pre'); await p2.waitForTimeout(500);
    ok(await p2.evaluate(() => !!document.getElementById('drlock') && /還沒 開放/.test(document.body.innerText)), '學生 打開 沒有 看到「老師 還沒 開放」'); await ctx.close(); }
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) for (const [id, f, fk] of [['40212', 'pre', 'A'], ['40605', 'pre', 'B'], ['40212', 'post', 'B'], ['30407', 'pre', 'A']]) { const tag = W + 'x' + H + ' ' + id + ' ' + f;
    const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.route('**/*', r => /firebase|googleapis|script\.google|score\/url\.js/.test(r.request().url()) ? r.abort() : r.continue());
    await ctx.addInitScript(() => { window.__DROPEN = 1; window.__NOFAIR = 1; });
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(U + 'test.html?f=' + f + '&ids=' + id + (id[0] === '3' ? '&g=3' : '')); await p.waitForTimeout(500);
    const fit = async (what) => { const r = await p.evaluate(() => { const s = document.querySelector('.scr.on'); const bad = [];
        [...s.querySelectorAll('button,.sq,.q,.story,.wzh,.ssay,.opt,.inp,.ist,.cmt,img.ph,.fl svg')].forEach(e => { if (e.hidden || !e.offsetParent) return; const r = e.getBoundingClientRect(); if (r.left < -1 || r.right > innerWidth + 1) bad.push('超出 ' + (e.className || e.tagName));
          const fs = parseFloat(getComputedStyle(e).fontSize); if (!/IMG|svg/i.test(e.tagName) && !/face|opt/.test(e.className) && e.textContent.trim() && fs < 17) bad.push('字 ' + fs + ' ' + e.className); });
        [...s.querySelectorAll('.face span,.face b')].forEach(e => { if (parseFloat(getComputedStyle(e).fontSize) < 17) bad.push('笑臉 字 太小'); });
        [...s.querySelectorAll('img.ph')].forEach(i => { if (!i.complete || !i.naturalWidth) bad.push('照片 沒 出來 ' + i.src.split('/').pop()); const r = i.getBoundingClientRect(); if (r.width < 100 || r.height < 100) bad.push('照片 太小'); });
        [...s.querySelectorAll('.fl svg')].forEach(i => { const r = i.getBoundingClientRect(); if (r.width < 100) bad.push('國旗 太小'); });
        if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('左右 可以 捲'); return bad; });
      ok(!r.length, tag + ' ' + what + '：' + r.join('、')); };
    ok(await p.evaluate(() => document.querySelector('#intro.on') && /我 的 夢想/.test(document.getElementById('isteps').textContent) && !/Review|寵物/.test(document.querySelector('.scr.on').textContent)), tag + ' 準備 頁 不對'); await fit('準備 頁');
    await p.evaluate(() => personGo()); await p.waitForTimeout(150);
    ok(await p.evaluate(fk => FK === fk, fk), tag + ' 卷別 應該 是 ' + fk);
    const nq = f === 'pre' ? 9 : 12; ok(await p.evaluate(() => SVL.length) === nq, tag + ' 問卷 題數 不是 ' + nq);
    for (let i = 0; i < nq; i++) { if (i === 0 || i === nq - 1) await fit('問卷 ' + (i + 1)); await p.click('.face[data-v="' + (1 + i % 4) + '"]'); await p.waitForTimeout(420); }
    ok(await p.evaluate(() => !!document.querySelector('#svo.on')), tag + ' 問卷 後 沒有 到「想 說 的 話」'); await p.evaluate(() => svDone()); await p.waitForTimeout(100);
    await fit('挑戰 說明'); await p.evaluate(() => itGo()); await p.waitForTimeout(300);
    for (let i = 0; i < 12; i++) { const x = TD[fk].items[i]; await p.waitForTimeout(250); await p.evaluate(() => Promise.all([...document.querySelectorAll('.scr.on img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })))); await fit('第 ' + (i + 1) + ' 題（' + x.type + '）');
      ok(await p.evaluate(() => ITEMS[T.ii].type) === x.type, tag + ' 第 ' + (i + 1) + ' 題 題型 不對');
      if (x.o) { ok(await p.evaluate(() => document.querySelectorAll('.opt').length) === 4, tag + ' 第 ' + (i + 1) + ' 題 不是 4 個 選項');
        ok(await p.evaluate(() => [...document.querySelectorAll('.opt')].every(o => !o.querySelector('.lb') && !o.textContent.trim())), tag + ' 第 ' + (i + 1) + ' 題 選項 有 字（會 洩漏 答案）');
        if (x.type === 'rd') ok(await p.evaluate(() => document.querySelector('.story').textContent.split('.').length >= 4), tag + ' 短文 沒有 三句');
        await p.click(i % 3 === 2 ? '.opt:not([data-w="' + x.o[0] + '"])' : '.opt[data-w="' + x.o[0] + '"]'); await p.waitForTimeout(520); }
      else if (x.type === 'wz') { ok(await p.evaluate(() => /[\u4e00-\u9fff]/.test(document.querySelector('.wzh').textContent) && !document.querySelector('.tiles')), tag + ' 打字 題 沒有 中文 或 還 有 英文 字卡');
        await p.fill('#winp', i === 7 ? x.ans : i === 8 ? x.ans.toLowerCase().replace(/\.$/, '') : x.ans.replace('’', "'")); await p.click('#wgo'); await p.waitForTimeout(380); }
      else { ok(await p.evaluate(s => document.querySelector('.ssay').textContent === s, x.s), tag + ' 錄音 題 句子 不對'); await p.evaluate(() => { spNo('量測'); spNext(); }); } }
    await p.waitForTimeout(400);
    const R = await p.evaluate(([id, f]) => { const r = JSON.parse(localStorage.getItem('drt:' + f + ':' + id) || 'null'), q = JSON.parse(localStorage.getItem('drq:' + f + ':' + id) || 'null'); let sets = []; for (let i = 0; i < localStorage.length; i++) { const v = localStorage.getItem(localStorage.key(i)); const m = /g[34]gm_dr-(pre|post)/.exec(v || ''); if (m) sets.push(m[0]); }
      return { r, q, sets, done: !!document.querySelector('#done.on'), txt: document.querySelector('.scr.on').textContent }; }, [id, f]);
    ok(R.done && R.r && R.r.fk === fk && R.r.v === 20 && R.r.w === 80, tag + ' 沒有 存 成績 或 卷別 不對');
    /* 第 3、6 題 故意 選錯；第 9 題（C 第 2 題）沒 大寫 沒 句點 ＝ 6 個 字 對、8 格 ➜ 6／8 */
    if (R.r) { ok(R.r.A === 17.5 && R.r.B === 17 , tag + ' A／B 分數 不對 ' + R.r.A + '／' + R.r.B); const nw = TD[fk].items[8].ans.split(' ').length; ok(Math.abs(R.r.C - (8 + Math.round(nw / (nw + 2) * 8 * 10) / 10 + 9)) < 0.11, tag + ' C 分數 不對（大寫、句點 各 1 格）' + R.r.C);
      ok(R.r.D === null && R.r.ds === 2, tag + ' 不能 錄音 的 處理 不對'); ok(R.r.wr[8] && !R.r.wr[0], tag + ' 沒有 記 打 的 字'); }
    ok(R.q && Object.keys(R.q.a).length === nq, tag + ' 問卷 沒有 存'); ok(!/Review|寵物/.test(R.txt), tag + ' 完成 頁 還 有 Review 2 的 字'); await fit('完成 頁');
    ok(!errs.length, tag + ' 錯誤 ' + errs.join()); 
    /* 做過 不 再 做 */
    await p.goto(U + 'test.html?f=' + f + '&ids=' + id); await p.waitForTimeout(500); ok(await p.evaluate(() => /已經 做過/.test(document.querySelector('.scr.on').textContent)), tag + ' 做過 還 可以 再 做');
    await ctx.close(); }
  /* 大寫、句點 各 多 算 1 格（永久 規則）＋錄音 有 參考 音檔 */
  { const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } }); await ctx.addInitScript(() => { window.__DROPEN = 1; window.__NOFAIR = 1; }); await ctx.route('**/*', r => /firebase|googleapis|script\.google|score\/url\.js/.test(r.request().url()) ? r.abort() : r.continue());
    const p = await ctx.newPage(); await p.goto(U + 'test.html?f=pre&ids=40212'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => [wzCheck('I am tall.', 'I am tall.'), wzCheck('i am tall', 'I am tall.'), wzCheck('I’m Max.', "I'm Max."), wzCheck('I want be a baker.', 'I want to be a baker.'), wzCheck('', 'I am tall.')].map(x => x.pts + '/' + x.max));
    ok(r.join() === '5/5,3/5,4/4,4/8,0/5', '大寫、句點 算法 不對 ' + r.join());
    const au = await p.evaluate(() => { const a = []; ['A', 'B'].forEach(f => TD[f].items.forEach(x => { const s = x.au || x.s; if (s) { const k = akey(s); a.push([s, !!(DTAUD[k] || L3AUD[k])]); } })); return a.filter(x => !x[1]).map(x => x[0]); });
    ok(!au.length, '沒有 語音：' + au.join('｜'));
    const files = await p.evaluate(() => Promise.all(Object.keys(DTAUD).map(k => fetch('taud/' + DTAUD[k][0]).then(r => r.ok ? r.arrayBuffer().then(b => b.byteLength > 3000) : false)))); ok(files.every(Boolean), 'taud 語音 檔 打不開');
    await ctx.close(); }
  await b.close(); srv.close();
  fails.forEach(f => console.log('✗ ' + f)); console.log('我 的 夢想 前後測 量測 ' + n + ' 項，' + fails.length + ' 個 失敗');
  process.exit(fails.length ? 1 : 0);
})();
