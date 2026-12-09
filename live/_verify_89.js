/* live/_verify_89.js — 第八十九次 C 第二部分：⚡ 現場任務 平板 的 ② 🔍 關鍵 在 這裡（只 印 失敗＋一行 總結）。node live/_verify_89.js
 * ① 等人 小遊戲（MINI）答錯 ＝ ② 有 你 的 字（紅）➜ 正確 的 字（金黃）＋中文、放得下；② 經典 搶答 平板（.myou）、⚔️（.vme）「你 選 的」抓得到（以前 只 抓 .ypv ＝ 只 寫「少 了」）*/
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
async function run(br, vp, gr) { const tag = gr + '年級 ' + vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com|gstatic\.com/, r => r.abort());
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(HTTP + '/live/index.html'); await p.waitForTimeout(600); await p.evaluate(() => { window.scr = function () {}; });
  /* ① 等人 小遊戲：一直 選 錯 的 */
  const r = await p.evaluate(async gr => { const box = document.createElement('div'); box.id = 'vbox'; box.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#123;overflow:auto';
    document.body.appendChild(box); const got = []; const t0 = Date.now(); let per = 99;
    while (got.length < 12 && Date.now() - t0 < 100000) { if (per >= 3) { MINI.stop(); box.innerHTML = ''; MINI.start(box, MINIB[gr] || {}, gr); MINI.t.round({ l3: 'g1' }); { const R = MINI.t.R(); R.qs = [R.qs[0]].concat(MINIL3.filter(q => /^[A-Z]/.test(q.o[0])).sort(() => Math.random() - .5).slice(0, 7)); } /* 第九十一次：等人 小遊戲 ＝ 拼音 地圖＋三年級 第三課（② 只 比 英文 選項）*/ per = 0; await new Promise(r => setTimeout(r, 300)); } await new Promise(r => setTimeout(r, 150)); const b = box.querySelector('[data-mo]:not([data-mo="0"]):not(.ok):not(.no)');
      if (!b) { const sw = box.querySelector('[data-mg="again"]'); if (sw) sw.dispatchEvent(new MouseEvent('click', { bubbles: true })); continue; }
      b.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 400)); const fb = document.getElementById('mfb'), w = fb && fb.querySelector('.w3');
      const o = { you: b.textContent.trim().slice(0, 40), has: !!w };
      if (w) { const q = w.getBoundingClientRect(); o.in = q.left >= -1 && q.right <= innerWidth + 1 && q.width > 0; o.no = w.querySelectorAll('.w3c.no').length; o.ok = w.querySelectorAll('.w3c.ok').length; o.why = (w.querySelector('.w3y') || {}).textContent || '';
        o.fs = Math.min(...[...w.querySelectorAll('.w3h,.w3c b')].map(e => parseFloat(getComputedStyle(e).fontSize))); }
      got.push(o); per++; await new Promise(r => setTimeout(r, 4200)); }
    MINI.stop(); box.remove(); return got; }, gr);
  const w3 = r.filter(x => x.has); ok(w3.length >= 2, tag + ' 小遊戲 答錯 幾乎 沒有 ②：' + w3.length + '／' + r.length + ' ' + r.map(x => x.you).join(' | '));
  w3.forEach(x => { ok(x.in && x.ok >= 1 && x.fs >= 16, tag + ' 小遊戲 ② 超出／沒有 金黃／字 小 ' + JSON.stringify(x)); });
  ok(w3.some(x => x.no >= 1 && /✖.*✔/.test(x.why)), tag + ' 小遊戲 ② 都 沒有「你 的 ___ ✖ ➜ ✔」' + JSON.stringify(w3[0] || {}));
  /* ② 經典 搶答 平板（.myou span）、⚔️（.vme s）：你 選 的 抓得到 */
  const c = await p.evaluate(() => { const out = {}; [['myou', '<div class="myou">❌ <span>'], ['vme', '<div class="vme"><s>']].forEach(([k, pre]) => { const o = document.createElement('div');
      o.innerHTML = '<div class="miss">' + pre + LV.diffHTML('He is my father.', 'She is my father.') + (k === 'vme' ? '</s>' : '</span>') + '</div>' + LV.glHTML({ ag: [['She', '她'], ['is', '是'], ['my', '我的'], ['father', '爸爸']], ae: 'She is my father.', ans: 'She is my father.' }) + '</div>';
      document.body.appendChild(o); KWM(o.querySelector(k === 'vme' ? '.vme s' : '.myou span'), o.querySelectorAll('.miss .gls .gw')); const w = W3.make(o, { okSel: '.miss .gls .kwok', zh: x => ({ she: '她', he: '他' })[String(x).toLowerCase()] || '', swap: false });
      if (w) w.show(o.querySelector('.miss .gls')); out[k] = w ? { no: o.querySelectorAll('.w3c.no').length, why: w.why } : null; o.remove(); }); return out; });
  ['myou', 'vme'].forEach(k => ok(c[k] && c[k].no >= 1 && /你 的 He ＝ 他 ✖ ➜ 這 題 要 She ＝ 她 ✔/.test(c[k].why), tag + ' ' + k + ' 你 選 的 抓不到 ' + JSON.stringify(c[k])));
  ok(!errs.length, tag + ' 錯誤 ' + errs.join(' | ')); await ctx.close(); }
(async () => { const s = await serve(), br = await chromium.launch();
  for (const gr of [3, 4]) for (const vp of [[1180, 820], [820, 1180]]) await run(br, vp, gr);
  await br.close(); s.close(); E.forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第八十九次 現場任務 平板 ②：' + n + ' 項，失敗 ' + E.length); })();
