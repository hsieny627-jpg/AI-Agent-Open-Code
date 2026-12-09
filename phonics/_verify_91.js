/* phonics/_verify_91.js — 第九十一次：🗺️ 拼音 地圖／📗 課本 單字 25 題 闖關、🏁 CVC 25 題 的「第 2 次 以後 10 題」（只 印 失敗＋一行 總結）。node phonics/_verify_91.js
 * 第 1 次 25 題；第 2 次 ＝ 10 題、前面 ＝ 上次 錯 的 類似 題（最多 5）、紫色 橫幅、不 演 說明；結束 頁「🔁 第 2 次 … 上一次 ➜ 這一次」；記 第 幾 次 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.__phStg.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
const W = ms => new Promise(r => setTimeout(r, ms));
async function ctxOf(br, vp) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort());
  await ctx.addInitScript(() => { window.__PHSAY = []; window.__PHNOLOGIN = 1; window.__PHFAST = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 5); return Promise.resolve(); };
    Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true }); }); return ctx; }
async function runMap(br, vp) { for (const f of ['m', 'b']) { const tag = 'map.html ' + (f === 'm' ? '拼音 地圖' : '課本 單字') + ' 25 ' + vp.join('×'), ctx = await ctxOf(br, vp), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); await p.goto(HTTP + '/phonics/map.html'); await p.waitForTimeout(500);
  const r1 = await p.evaluate(f => { localStorage.clear(); __phStg.start(f, 0, true); return { N: __phStg.G().N, rn: __phStg.G().rn, intro: !!document.getElementById('gGo') }; }, f);
  ok(r1.N === 25 && r1.rn === 1 && r1.intro, tag + ' 第 1 次 不是 25 題／沒有 說明 ' + JSON.stringify(r1));
  const r2 = await p.evaluate(async f => { __phStg.G().ok = 15; __phStg.G().res = Array(25).fill(1); __phStg.G().Q = Array(25).fill([1]); __phStg.G().wrong = []; __phStg.end(); await new Promise(r => setTimeout(r, 300));
    localStorage.setItem('phm_wb_' + f, JSON.stringify([{ kind: 'read', i: 1, seg: 0 }, { kind: 'spell', i: 2, seg: 0 }]));
    __phStg.start(f, 0, true); const bn = document.querySelector('.rndb'), ban = !!bn && /第 2 次/.test(bn.textContent); await new Promise(r => setTimeout(r, 3400));
    return { N: __phStg.G().N, rn: __phStg.G().rn, sq: __phStg.G().sq.length, re: __phStg.G().re, first: __phStg.G().sq.slice(0, 2).map(x => x.want ? 1 : 0), ban, intro: !!document.getElementById('stRev'), t: document.getElementById('gt').textContent }; }, f);
  ok(r2.N === 10 && r2.rn === 2 && r2.sq === 10, tag + ' 第 2 次 不是 10 題 ' + JSON.stringify(r2));
  ok(r2.re === 2 && r2.first.join() === '1,1', tag + ' 上次 錯 的 沒有 先 出 ' + JSON.stringify(r2));
  ok(r2.ban && !r2.intro, tag + ' 第 2 次 橫幅／不 演 說明 ' + JSON.stringify(r2));
  const r3 = await p.evaluate(async () => { __phStg.G().ok = 9; __phStg.G().res = Array(10).fill(1); __phStg.G().Q = Array(10).fill([1]); __phStg.G().wrong = []; __phStg.end(); await new Promise(r => setTimeout(r, 400));
    const h = document.querySelector('.rndh'); return { h: h ? h.textContent : '', fs: h ? parseFloat(getComputedStyle(h).fontSize) : 0, n: RND.get(__phStg.G() ? __phStg.G().rk : 'x', '').n }; });
  ok(/第 2 次/.test(r3.h) && /60/.test(r3.h) && /90/.test(r3.h) && /進步/.test(r3.h), tag + ' 結束 頁 上一次 ➜ 這一次 ' + r3.h);
  ok(r3.fs >= 24, tag + ' 結束 頁 字 太小 ' + r3.fs);
  ok(!errs.length, tag + ' 錯誤 ' + errs.join(' | ')); await ctx.close(); } }
async function runC(br, vp) { const tag = 'games.html CVC 25 ' + vp.join('×'), ctx = await ctxOf(br, vp), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); await p.goto(HTTP + '/phonics/games.html'); await p.waitForTimeout(500);
  const r1 = await p.evaluate(() => { localStorage.clear(); __phC.start('c25', { gr: 3 }); return { N: __phC.G().N, rn: __phC.G().rn, intro: !!document.getElementById('go') }; });
  ok(r1.N === 25 && r1.rn === 1 && r1.intro, tag + ' 第 1 次 ' + JSON.stringify(r1));
  const r2 = await p.evaluate(async () => { const g = __phC.G(); g.ok = 20; g.Q = g.seq.map((k, i) => [i === 3 || i === 20 ? 0 : 1]); g.res = g.Q.map(x => x[0]); g.wrong = []; const w = [g.seq[3], g.seq[20]]; __phC.end(g); await new Promise(r => setTimeout(r, 300));
    __phC.start('c25', { gr: 3 }); const ban = !!document.querySelector('.rndb'); return { N: __phC.G().N, rn: __phC.G().rn, seq: __phC.G().seq, w, ban, intro: !!document.getElementById('go') }; });
  ok(r2.N === 10 && r2.rn === 2 && r2.seq.length === 10, tag + ' 第 2 次 不是 10 題 ' + JSON.stringify(r2));
  ok(r2.seq[0] === r2.w[0] && r2.seq[1] === r2.w[1], tag + ' 上次 錯 的 那 一種 遊戲 沒有 先 出 ' + JSON.stringify(r2));
  ok(r2.seq.filter(k => /^bk/.test(k)).length === 4, tag + ' 課本 單字 不是 4 題 ' + r2.seq.join());
  ok(r2.ban && !r2.intro, tag + ' 第 2 次 橫幅／不 看 說明');
  const r3 = await p.evaluate(async () => { await new Promise(r => setTimeout(r, 3000)); const g = __phC.G(); g.ok = 8; g.Q = g.seq.map(() => [1]); g.res = g.Q.map(() => 1); g.wrong = []; __phC.end(g); await new Promise(r => setTimeout(r, 400));
    const h = document.querySelector('.rndh'); return h ? h.textContent : ''; });
  ok(/第 2 次/.test(r3) && /80/.test(r3), tag + ' 結束 頁 上一次 ➜ 這一次 ' + r3);
  ok(!errs.length, tag + ' 錯誤 ' + errs.join(' | ')); await ctx.close(); }
(async () => { const s = await serve(), br = await chromium.launch();
  for (const vp of [[1180, 820], [820, 1180]]) { await runMap(br, vp); await runC(br, vp); }
  await br.close(); s.close(); E.forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第九十一次 拼音 25 題 第 2 次 10 題：' + n + ' 項，失敗 ' + E.length); })();
