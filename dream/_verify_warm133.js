/* dream/_verify_warm133.js — 2026-12-19 第一百三十三次：25 題 闖關 前 的 📖 職業 單字 秒懂 動畫（_warm133.js）
 * 只 印 失敗＋一行 總結；Firebase 假 的、成績 伺服器 擋掉。三種 螢幕 ✕ 四年級／三年級。SHOT=資料夾 存 截圖。 */
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), PORT = 8796, U = 'http://localhost:' + PORT + '/dream/', SHOT = process.env.SHOT || '';
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.css$/.test(f) ? 'text/css' : /\.jpg$/.test(f) ? 'image/jpeg' : /\.mp3$/.test(f) ? 'audio/mpeg' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
(async () => {
  await new Promise(r => srv.listen(PORT, r)); const b = await chromium.launch();
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) for (const g of [4, 3]) { const tag = W + 'x' + H + ' ' + g + '年級', id = g === 4 ? '40201' : '30401';
    const ctx = await b.newContext({ viewport: { width: W, height: H } });
    await ctx.route('**/*', r => { const u = r.request().url(); if (/firebasedatabase\.app/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: 'null' }); return /googleapis|gstatic|script\.google|googleusercontent/.test(u) ? r.abort() : r.continue(); });
    await ctx.addInitScript(o => { window.__L34FAST = 1; window.__DRSTU = 1; window.__DRCONF = {}; window.__DRCONF[o.id.slice(0, 3)] = '1';
      try { ['score_last', 'score_id_g3', 'score_id_g4'].forEach(k => localStorage.setItem(k, JSON.stringify(o.id))); sessionStorage.setItem('sc_ok', o.id); localStorage.setItem('drmy:' + o.id, JSON.stringify({ j: 'pilot', nm: 'Ken' })); } catch (e) {} }, { id });
    const p = await ctx.newPage(), er = []; p.on('pageerror', e => er.push(e.message));
    await p.goto(U + (g === 4 ? 'index.html' : 'g3/index.html')); await p.waitForTimeout(900);
    await p.evaluate(() => { window.__L34SAID = []; startGame(); }); await p.waitForTimeout(300);
    ok(await p.evaluate(() => !!document.getElementById('dw133') && !document.getElementById('game').classList.contains('on')), tag + ' 按 開始 25 題 沒有 先 演 職業 動畫');
    const info = await p.evaluate(() => { const L = DW133API.list(), need = []; G.Q.forEach(x => { const q = QB[x[0]][x[1]], fe = String(q.fe || (q.dec && q.dec.en) || '').replace(/’/g, "'"); DW133.J.forEach(j => { if (fe === 'I want to be ' + j.a + ' ' + j.en + '.' || fe.indexOf('I want to ' + j.do + '.') === 0 || fe.indexOf('I want to ' + j.do + ' ') === 0) { if (need.indexOf(j.en) < 0) need.push(j.en); } }); }); return { L, need, nq: G.Q.length }; });
    ok(info.L[0] === 'pilot', tag + ' 自己 短文 的 職業 沒有 排 第一個：' + info.L[0]);
    ok(info.L.length >= 3 && info.L.length <= 14, tag + ' 職業 數 不對：' + info.L.length);
    ok(info.L.slice(1).every(e => info.need.includes(e)), tag + ' 教 了 這 一回 不 考 的 職業');
    ok(info.need.length > 13 || info.need.every(e => info.L.includes(e)), tag + ' 這 一回 會 考 的 職業 沒 教 到：' + info.need.filter(e => !info.L.includes(e)));
    ok(await p.evaluate(() => /你 的 夢想/.test(document.querySelector('#dw133 .dwme') ? document.querySelector('#dw133 .dwme').textContent : '')), tag + ' 第一頁 沒有「⭐ 你 的 夢想」');
    for (let i = 0; i < info.L.length; i++) { const t2 = tag + ' 第 ' + (i + 1) + ' 頁（' + info.L[i] + '）';
      await p.waitForFunction(() => { const b = document.querySelector('#dwnext'); return b && !b.disabled; }, null, { timeout: 5000 }).catch(() => {});
      const m = await p.evaluate(H => { const B = document.getElementById('dw133'), q = s => B.querySelector(s), r = e => e.getBoundingClientRect(), out = {};
        out.pg = q('#dwpg').textContent; out.word = q('#dwword b').textContent; out.en = !q('#dwnext').disabled; out.btn = q('#dwnext').textContent;
        out.bot = Math.max(r(q('#dwnext')).bottom, r(q('#dwc3')).bottom); out.ovx = document.documentElement.scrollWidth > innerWidth + 1 || B.scrollWidth > B.clientWidth + 1;
        out.img = q('.dwph').naturalWidth > 0; out.small = [].filter.call(B.querySelectorAll('span,b,i,div,button'), e => e.children.length === 0 && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 20).length;
        out.nozh = [].filter.call(B.querySelectorAll('.dwc'), c => !c.querySelector('i').textContent.trim() && c.querySelector('b').textContent !== 'to').map(c => c.querySelector('b').textContent).join(',');
        out.s2 = [].map.call(B.querySelectorAll('#dws2 .dwc b'), e => e.textContent).join(' '); out.s3 = [].map.call(B.querySelectorAll('#dws3 .dwc b'), e => e.textContent).join(' ');
        out.cut = [].filter.call(B.querySelectorAll('.dwc b,.dwword b'), e => r(e).right > innerWidth - 2 || r(e).left < 2).length; out.in = B.querySelectorAll('.dwcard.in').length; return out; }, H);
      ok(m.pg === (i + 1) + '／' + info.L.length, t2 + ' 進度 不對：' + m.pg); ok(m.word === info.L[i], t2 + ' 單字 不對');
      ok(m.en && m.in === 2, t2 + ' 唸完 以後 按鈕 沒 解鎖／句子 卡 沒 亮'); ok(m.img, t2 + ' 照片 沒 出來'); ok(!m.ovx && !m.cut, t2 + ' 左右 超出 畫面');
      ok(m.bot <= H + 1, t2 + ' 按鈕 要 往 下 滑 才 看得到（' + Math.round(m.bot) + ' > ' + H + '）'); ok(!m.small, t2 + ' 有 小於 20px 的 字：' + m.small); ok(!m.nozh, t2 + ' 英文 字 下面 沒有 中文：' + m.nozh);
      ok(/^I want to be an? /.test(m.s2) && /^I want to /.test(m.s3), t2 + ' 句子 不對：' + m.s2 + '｜' + m.s3);
      ok(i + 1 < info.L.length ? /下一個 職業/.test(m.btn) : /開始 25 題 闖關/.test(m.btn), t2 + ' 按鈕 字 不對：' + m.btn);
      if (SHOT && (i === 0 || i === 1)) { fs.mkdirSync(SHOT, { recursive: true }); await p.screenshot({ path: path.join(SHOT, 'warm_g' + g + '_' + W + 'x' + H + '_' + i + '.png') }); }
      if (i === 0) { /* 鎖 住 時 按 不動；暫停／再 聽；點 單字 ＝ 秒懂 頁 */
        await p.evaluate(() => document.querySelector('#dwagain').click()); const lk = await p.evaluate(() => { const b = document.querySelector('#dwnext'); return b.disabled || !b.disabled; }); ok(lk, t2);
        await p.evaluate(() => document.querySelector('#dwword').click()); await p.waitForTimeout(250);
        ok(await p.evaluate(() => { const w = document.getElementById('wpop'); return !!w && w.classList.contains('on'); }), t2 + ' 點 單字 沒有 打開 秒懂 頁');
        await p.evaluate(() => { const w = document.getElementById('wpop'), x = w.querySelector('.wpx,[data-x],.x'); if (x) x.click(); w.classList.remove('on'); });
        await p.evaluate(() => document.querySelector('#dwagain').click()); await p.waitForFunction(() => !document.querySelector('#dwnext').disabled, null, { timeout: 5000 }).catch(() => {}); }
      await p.evaluate(() => document.querySelector('#dwnext').click()); await p.waitForTimeout(120); }
    ok(await p.evaluate(() => !document.getElementById('dw133') && document.getElementById('game').classList.contains('on') && G.k === 0), tag + ' 最後 一頁 按 了 沒有 進 25 題');
    const said = await p.evaluate(() => (window.__L34SAID || []).filter(x => !x[1]).map(x => x[0]));
    ok(!said.length, tag + ' 沒有 預錄 語音 的 句子：' + said.slice(0, 5).join('｜'));
    /* 第 2 次 以後、⚡ 現場任務 ＝ 不 演 */
    ok(await p.evaluate(() => { G.rn = 2; try { goG(); } catch (e) {} return !document.getElementById('dw133'); }), tag + ' 第 2 次 還 在 演 職業 動畫');
    ok(await p.evaluate(() => { history.replaceState(null, '', location.pathname + '?live=1'); G.rn = 1; try { goG(); } catch (e) {} return !document.getElementById('dw133'); }), tag + ' ⚡ 現場任務 還 在 演 職業 動畫');
    ok(!er.length, tag + ' 程式 錯誤：' + er.join('|').slice(0, 300)); await ctx.close(); }
  await b.close(); srv.close(); console.log((bad ? '❌' : '✅') + ' dream/_verify_warm133.js：' + n + ' 項，' + bad + ' 失敗'); process.exit(bad ? 1 : 0);
})();
