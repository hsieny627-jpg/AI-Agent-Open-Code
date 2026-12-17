/* 預覽 頁 量測：node listen/2026-12-17_R2game/_verify.js（只 印 失敗＋一行 總結；3 螢幕 ✕ 3 隻 寵物 全對 玩 一遍＋答錯 一遍）*/
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'); const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.jpg$/.test(f) ? 'image/jpeg' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => { await new Promise(r => srv.listen(8793, r)); const b = await chromium.launch();
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) for (let pi = 0; pi < 3; pi++) for (const wrong of [0, 1]) { if (wrong && pi) continue; const tag = W + 'x' + H + ' 寵物' + pi + (wrong ? ' 答錯' : '');
    const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.addInitScript(() => { window.__FAST = 1; });
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto('http://localhost:8793/listen/2026-12-17_R2game/index.html'); await p.waitForTimeout(300);
    const fit = async what => { const r = await p.evaluate(() => { const s = document.querySelector('.ov.on') || document.querySelector('.scr.on'), bad = [];
        [...s.querySelectorAll('button:not(.pet):not(.chest),.pet b,.pet i,.sub,.note,.feat div,.qh,.sent,.fb,.msn,.pts,.enl,.bname,.map b,.race small,.nums div,.cmp,.ovt,.gift,h1')].forEach(e => { if (e.hidden || !e.offsetParent) return; const r = e.getBoundingClientRect(); if (r.left < -1 || r.right > innerWidth + 1) bad.push('超出 ' + (e.id || e.className));
          if (e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 18) bad.push('字 小 ' + (e.id || e.className)); if (e.tagName === 'BUTTON' && r.height < 44) bad.push('按鈕 矮 ' + (e.id || e.className)); });
        [...s.querySelectorAll('img')].forEach(i => { if (i.offsetParent && (!i.complete || !i.naturalWidth)) bad.push('照片 沒 出來'); });
        if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('左右 可以 捲'); return bad; }); ok(!r.length, tag + ' ' + what + '：' + [...new Set(r)].join('、')); };
    await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })))); await fit('首頁');
    await p.click('.pet[data-p="' + pi + '"]'); await p.click('#go'); await p.waitForTimeout(150);
    for (let i = 0; i < 10; i++) { await fit('第 ' + (i + 1) + ' 題'); const q = await p.evaluate(() => ({ type: Q[G.i].type, a: Q[G.i].a, w: Q[G.i].w }));
      ok(await p.evaluate(i => !!document.querySelector('.crown') === (i % 2 === 1), i), tag + ' 第 ' + (i + 1) + ' 題 守關 標示 不對');
      const bad = !!(wrong && i === 1);
      if (q.type === 'sayit') await p.click('#said');
      else if (q.type === 'build') { for (const w of q.w) await p.evaluate(w => { const e = [...document.querySelectorAll('.tile[data-i]:not(.used)')].find(e => e.textContent === w); e.click(); }, w); }
      else await p.evaluate(([a, bad]) => { const e = [...document.querySelectorAll('#qb [data-a]')].find(e => (e.getAttribute('data-a') === a) !== bad); e.click(); }, [q.a, bad]);
      await p.waitForTimeout(60); await fit('第 ' + (i + 1) + ' 題 答完'); ok(await p.evaluate(bad => document.getElementById('fb').classList.contains(bad ? 'no' : 'ok'), bad), tag + ' 第 ' + (i + 1) + ' 題 對錯 回饋 不對');
      await p.click('#nx'); await p.waitForTimeout(40);
      const fxOn = await p.evaluate(() => document.getElementById('fxo').classList.contains('on')); const st = await p.evaluate(() => G.st);
      ok(fxOn === (!bad && st > 0 && st % 3 === 0), tag + ' 第 ' + (i + 1) + ' 題 3D 特效 該 出現 沒 出現（或 不該 出現）'); if (fxOn) { ok(await p.evaluate(() => !!document.querySelector('#fxh canvas')), tag + ' 特效 沒有 畫布'); await fit('特效'); await p.waitForTimeout(150); }
      if (i % 2 === 1) { const ch = await p.evaluate(() => document.getElementById('cho').classList.contains('on')); ok(ch === !(wrong && i === 1), tag + ' 第 ' + ((i + 1) / 2) + ' 關 寶箱 不對');
        if (ch) { await fit('寶箱'); for (let k = 0; k < 3; k++) await p.click('#chest', { force: true }); await fit('寶箱 打開'); await p.click('#chn'); } }
      await p.waitForTimeout(60); }
    const R = await p.evaluate(() => ({ end: !!document.querySelector('#end.on'), ok: G.ok, best: G.best, pts: G.pts, got: G.got.length, n1: n1.textContent, gold: eframe.classList.contains('gold'), tag: etag.classList.contains('on') }));
    if (!wrong) ok(R.end && R.ok === 10 && R.best === 10 && R.pts === 1500 + 150 && R.got === 5 && R.n1 === '10' && R.gold && R.tag, tag + ' 結果 不對 ' + JSON.stringify(R));
    else ok(R.end && R.ok === 9 && R.got === 4 && R.best === 8 && R.pts === 1300 + 100, tag + ' 答錯 一題 的 結果 不對 ' + JSON.stringify(R));
    await fit('結果');
    if (!wrong && pi === 0) { await p.click('#again'); await p.click('#go'); await p.waitForTimeout(100); await p.evaluate(() => { G.i = 9; G.ok = 9; end(); }); ok(await p.evaluate(() => /上一次 答對 10 題/.test(cmp.textContent)), tag + ' 第二次 沒有「上一次 ➜ 這一次」'); }
    ok(!errs.length, tag + ' 錯誤 ' + errs.join()); await ctx.close(); }
  await b.close(); srv.close(); fails.forEach(f => console.log('✗ ' + f)); console.log('Review 2 帶 寵物 闖關 預覽 量測 ' + n + ' 項，' + fails.length + ' 個 失敗'); process.exit(fails.length ? 1 : 0); })();
