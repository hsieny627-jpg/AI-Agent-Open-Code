/* lesson/_verify_97w.js — 【2026-12-10 第九十八次 改：〔🔍〕一直 看得到，點 ＝ 1 秒 內 秒懂 頁】2026-12-10 第九十七次 甲：答錯頁 點 字 ➜ 旁邊 出現 小〔🔍〕（平常 沒有）➜ 點〔🔍〕＝ 秒懂 頁（大 字母、注音），點 字母 會 唸。
 * 答錯頁 清單 ＝ score/_verify_94t.js 的 C（自然發音 兩種 本來 就 點 字母，不 量）。三種 螢幕，只 印 失敗。用法：node lesson/_verify_97w.js */
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'score', '_verify_94t.js'), 'utf8'); const C = eval(src.slice(src.indexOf('const C = [') + 10, src.indexOf('];', src.indexOf('const C = [')) + 1)).filter(c => !/^(🎮|🗺️)/.test(c[0]));
C.push(['Review 2 25 題 答錯頁', 'review2/index.html', `document.body.insertAdjacentHTML('beforeend','<div id="fb"><div class="gls"><span class="gw" id="T"><b>likes</b><i>喜歡</i></span></div></div>')`, 'likes']);
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } const ext = path.extname(f);
  r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json' }[ext] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise(r => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/'; const br = await chromium.launch(); let n = 0; const F = [];
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) {
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true }); await ctx.route(/script\.google\.com|firebase|gstatic/, r => r.abort());
    await ctx.addInitScript('window.__SCORE_TEST_OFF=1;window.__R2OPEN=1;window.__AU=[];(function(){const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__AU.push(decodeURIComponent(this.src||""));try{return P.call(this).catch(()=>{})}catch(e){return Promise.resolve()}}})();');
    for (const [nm, url, prep] of C) { const T = vp.join('x') + ' ' + nm + '：', pg = await ctx.newPage(), er = []; pg.on('pageerror', e => er.push(e.message));
      try { await pg.goto(B + url.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'load', timeout: 30000 }); await pg.waitForTimeout(400); await pg.evaluate(prep);
        await pg.evaluate(() => { const t = document.getElementById('T'); let e = t; while (e && e !== document.body) { if (getComputedStyle(e).display === 'none') e.style.display = 'block'; if (getComputedStyle(e).visibility === 'hidden') e.style.visibility = 'visible'; e = e.parentNode; } t.scrollIntoView({ block: 'center' }); });
        /* 第九十八次：不 用 先 點 字，答錯頁 一 出現 就 有〔🔍〕；點 了 1 秒 內 打開 */
        await pg.waitForTimeout(800);
        const z = await pg.evaluate(() => { const b = document.querySelector('#T .wrz'); if (!b) return null; const r = b.getBoundingClientRect(), v = b.querySelector('svg').getBoundingClientRect(), a = +((/rgba\([^)]*,\s*([\d.]+)\)/.exec(getComputedStyle(b.querySelector('svg')).backgroundColor) || [])[1] || 1); return [r.width, r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, v.width, a]; });
        n++; if (!z) { F.push(T + '答錯頁 沒有〔🔍〕'); await pg.close(); continue; } n++; if (z[0] < 29.5 || z[0] > 42) F.push(T + '〔🔍〕點 的 範圍 ' + z[0]); n++; if (z[2] > 16 || z[3] > 0.2) F.push(T + '〔🔍〕看得到 的 圓 要 很 小 很 淡（第一百一十六次）：' + Math.round(z[2]) + 'px 透明度 ' + z[3]); n++; if (!z[1]) F.push(T + '〔🔍〕超出 畫面');
        await pg.waitForTimeout(1500); await pg.evaluate(() => document.querySelector('#T .wrz').click()); await pg.waitForTimeout(1000);
        const o = await pg.evaluate(() => { const w = document.getElementById('wpop'); const wb = w && w.querySelector('.wpb').getBoundingClientRect(); return { on: !!w && w.classList.contains('on'), L: w ? w.querySelectorAll('.wpl[data-n]').length : 0, fit: wb ? wb.right <= innerWidth + 1 && wb.bottom <= innerHeight + 1 : false, z: w ? getComputedStyle(w).zIndex : 0 }; });
        n++; if (!o.on) F.push(T + '點〔🔍〕沒有 打開 秒懂 頁'); n++; if (!o.L) F.push(T + '秒懂 頁 沒有 字母'); n++; if (!o.fit) F.push(T + '秒懂 頁 超出 畫面');
        n++; const top = await pg.evaluate(() => { const w = document.getElementById('wpop'); if (!w) return false; const b = w.querySelector('.wpl[data-n]'); if (!b) return false; const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && !!e.closest('#wpop'); });
        if (!top) F.push(T + '秒懂 頁 被 別的 東西 蓋住');
        await pg.evaluate(() => { window.__AU.length = 0; const b = [...document.querySelectorAll('#wpop .wpl[data-n]')].filter(x => !x.classList.contains('x'))[0]; b.click(); }); await pg.waitForTimeout(600);
        n++; if (!(await pg.evaluate(() => window.__AU.some(x => /phonics\/au\//.test(x))))) F.push(T + '點 字母 沒有 唸');
        n++; if (er.length) F.push(T + 'JS 錯誤 ' + er[0].slice(0, 80));
      } catch (e) { F.push(T + e.message.slice(0, 120)); }
      await pg.close(); }
    await ctx.close(); }
  await br.close(); srv.close(); F.slice(0, 40).forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 答錯頁〔🔍〕：' + n + ' 項，' + F.length + ' 個 失敗');
})();
