/* score/_verify_96L.js — 2026-12-10 第九十六次 E 第 3 點（老師 乙：非 自然發音 的 答錯頁 點 字母 ＝ 唸 字母 的 聲音）動手 前 先 量：
 * 每 一種 答錯頁 的 單字，在 iPad（直／橫）和 教室 螢幕 上 每 一個 字母 有 幾 px 寬（手指 點 得到 ≧ 28px？）。只 量，不 判 失敗。
 * 用法：node score/_verify_96L.js   （答錯頁 清單 ＝ score/_verify_94t.js 的 C，拿掉 自然發音 本來 就 能 點 字母 的 兩 種） */
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(__dirname, '_verify_94t.js'), 'utf8'); const C = eval(src.slice(src.indexOf('const C = [') + 10, src.indexOf('];', src.indexOf('const C = [')) + 1)).filter(c => !/^(🎮|🗺️)/.test(c[0]));
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } const ext = path.extname(f);
  r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json' }[ext] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise(r => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/'; const br = await chromium.launch(); const rows = [];
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) {
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/script\.google\.com|firebase|gstatic/, r => r.abort()); await ctx.addInitScript('window.__SCORE_TEST_OFF=1;window.__LOG=[];window.__PHSAY=[];');
    for (const [nm, url, prep] of C) { const pg = await ctx.newPage(); pg.on('pageerror', () => { });
      try { await pg.goto(B + url.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'load', timeout: 30000 }); await pg.waitForTimeout(400); await pg.evaluate(prep);
        const m = await pg.evaluate(() => { const t = document.getElementById('T'); let e = t; while (e && e !== document.body) { if (getComputedStyle(e).display === 'none') e.style.display = 'block'; if (getComputedStyle(e).visibility === 'hidden') e.style.visibility = 'visible'; e = e.parentNode; }
          const b = t.querySelector('b') || t, tn = [...b.childNodes].filter(x => x.nodeType === 3)[0] || b.firstChild; const ws = []; const s = tn.textContent;
          for (let i = 0; i < s.length; i++) { if (!/[A-Za-z]/.test(s[i])) continue; const r = document.createRange(); r.setStart(tn, i); r.setEnd(tn, i + 1); const q = r.getBoundingClientRect(); ws.push([s[i], q.width, q.height]); }
          return { fs: getComputedStyle(b).fontSize, ws }; });
        const W = m.ws.map(x => x[1]); rows.push([vp.join('x'), nm, m.fs, Math.round(Math.min(...W)), Math.round(W.reduce((a, b) => a + b, 0) / W.length), Math.round(m.ws[0] ? m.ws[0][2] : 0)]);
      } catch (e) { rows.push([vp.join('x'), nm, 'ERR ' + e.message.slice(0, 60)]); } await pg.close(); }
    await ctx.close(); }
  await br.close(); srv.close();
  console.log('螢幕 | 答錯頁 | 字 大小 | 最 窄 字母 px | 平均 字母 px | 字母 高 px'); rows.forEach(r => console.log(r.join(' | ')));
  const ok = rows.filter(r => r[4] >= 28).length; console.log('平均 字母 ≧ 28px：', ok, '／', rows.length);
})();
