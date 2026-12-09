/* score/_verify_94b.js — 第九十四次：老師看板 🔊 在 瀏覽器 真的 點得到、放 對 的 聲音、不 打開 那一列（假 伺服器） */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-v94';
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
(async () => {
  const G = make({ TEACHER_PW: PW }), now = Date.now(); let u = 0;
  for (let s = 1; s <= 4; s++) { G.books['名單'].d.push(['304', s, '測試' + s]);
    G.post({ a: 'rec', r: { id: '304' + String(s).padStart(2, '0'), set: 'g3gm_g3m-x25', name: 'x', m: 'g', raw: 0, src: 'school', dev: 'x', u: 'u' + (u++), t: now - 3600e3 + s,
      qs: Array.from({ length: 12 }, (_, i) => [i < 6 ? 1 : 0, i < 6 ? 0 : 1, 4, 0, .6, i]) } }); }
  const srv = require('http').createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(o => srv.listen(0, '127.0.0.1', o));
  const br = await chromium.launch();
  for (const vp of [{ width: 1024, height: 768 }, { width: 820, height: 1180 }, { width: 1920, height: 1080 }]) {
    const ctx = await br.newContext({ viewport: vp }), W = vp.width;
    await ctx.route(/firebase|googleapis|gstatic/, r => r.abort());
    await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true });
      window.__src = []; const A = window.Audio; window.Audio = function (s) { window.__src.push(s); const a = new A(); a.play = () => Promise.resolve(); return a; }; }, URL0);
    await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams);
      const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
      await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', x => errs.push(x.message));
    await p.goto('http://127.0.0.1:' + srv.address().port + '/teacher/index.html'); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(1200);
    /* 每一種 題目 挑 幾題：畫 出 按鈕、點、看 聲音 */
    const r = await p.evaluate(() => {
      const out = [], keys = Object.keys(BANK); let i = 0;
      const box = document.createElement('div'); box.id = 'v94'; box.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;background:#fff';
      document.body.appendChild(box);
      let opened = 0; box.addEventListener('click', () => opened++);
      for (const k of keys) { if (i++ % 23) continue; const B = BANK[k]; const qs = B.qs || []; if (!Array.isArray(qs) || !qs.length) continue;
        const q = qs[0], kk = k + '#0';
        box.innerHTML = sbQ(q, kk) + (q.o || []).map((o, j) => sbO(q, kk, j)).join('');
        const bs = [...box.querySelectorAll('[data-snd]')];
        for (const b of bs) { const r0 = b.getBoundingClientRect(); window.__src.length = 0; const n0 = window.speechSynthesis ? 1 : 0;
          b.click(); out.push([k, b.dataset.snd, r0.width, r0.height, window.__src.slice()]); } }
      return { out, opened };
    });
    ok(r.out.length > 30, W + '：按鈕 太少 ' + r.out.length);
    ok(r.opened === 0, W + '：點 🔊 會 傳 到 那一列（打開 了 ' + r.opened + ' 次）');
    for (const [k, s, w, h] of r.out) ok(w >= 44 && h >= 44, W + '：' + k + ' ' + s + ' 按鈕 太 小 ' + w + 'x' + h);
    const withSrc = r.out.filter(x => x[4].length).length;
    ok(withSrc / r.out.length > .6, W + '：有 錄音 的 只有 ' + withSrc + '/' + r.out.length);
    for (const x of r.out) for (const s of x[4]) ok(/\.(mp3|m4a|wav|ogg)/.test(s), W + '：' + x[0] + ' 聲音 網址 怪 ' + s);
    ok(!errs.length, W + '：網頁 錯誤 ' + errs.join(' | '));
    await ctx.close();
  }
  await br.close(); srv.close();
  console.log(bad.length ? bad.slice(0, 30).join('\n') + '\n❌ 失敗 ' + bad.length + '／' + n : '✅ 老師看板 🔊 瀏覽器 ' + n + ' 項 0 失敗');
})();
