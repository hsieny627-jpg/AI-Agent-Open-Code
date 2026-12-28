/* phonics/_verify_79.js — 第七十九次 拼音 地圖 量測（只 印 失敗＋一行 總結）。node phonics/_verify_79.js
 * 3-(1)〔無〕〔雙語注音〕〔KK〕〔IPA〕 (2) 沒有「方框、聲音」那 一行 (3) ai ay … 第二個 字母 灰 (4) 按鈕 放大 不 超出 (5) 按鈕 下面 注音／KK／IPA
 * (6) map／map2／map3／首頁 連結；✏️ 聽音 拼字、👀 看字 讀音 步驟 條＋金框 欄；4 秘密 動畫 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
async function run(br, vp) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想 連 真的：' + r.request().url().slice(0, 60)); r.abort(); });
  const errs = [], pg = async u => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + '：' + e.message)); await p.goto(HTTP + '/' + u); await p.waitForTimeout(400); return p; };
  /* 第一百一十三次 Q7：子＋母（sec1、sec2）在 秒懂 動畫 最 前面 */
  { const p = await pg('phonics/map.html#map'); const k = await p.evaluate(() => PHM.SC.slice(0, 3).map(s => s.k).join()); ok(k === 'hh,sec1,sec2', tag + ' 動畫 前 三段 ' + k); await p.close(); }
  /* Q8：map3 聽 ➜ 拼，同 聲音 的 拼法 也 算 對 */
  { const p = await pg('phonics/map3.html'); await p.evaluate(() => { localStorage.setItem('phm_m3intro', '1'); localStorage.setItem('phm_mlv', '"a"'); localStorage.setItem('phm_m3k', '"spell"'); }); await p.reload(); await p.waitForTimeout(400);
    const r = await p.evaluate(async () => { const G = { a_e: 1, ai: 1, ay: 1, e_e: 2, ee: 2, ea: 2, o_e: 3, oa: 3, ow: 3 }; let y = null, tries = 0;
      document.querySelectorAll('.m3how,.hov,#m3how').forEach(e => e.remove());
      for (; tries < 600; tries++) { PHM.m3New(); y = PHM.M3S().y; if (G[y.v] && Object.keys(G).some(v => v !== y.v && G[v] === G[y.v] && PHM.MAPC.ok(y.o, v, y.c))) break; y = null; }   /* faith coach toast… 7 個字本來就沒有第二種合規則的拼法 ➜ 不量 */ if (!y) return { no: 1 };
      const btn = (k, v) => document.querySelector('[data-m3b="' + k + '"][data-v="' + v + '"]');
      const vs = [...document.querySelectorAll('[data-m3b="v"]')].map(b => b.dataset.v), alt = vs.find(v => v !== y.v && G[v] === G[y.v]);
      if (!alt) return { noalt: 1, v: y.v, vs };
      if (y.o) btn('o', y.o).click(); btn('c', y.c).click(); btn('v', alt).click();
      document.getElementById('m3ck').click(); await new Promise(r => setTimeout(r, 400)); const S = PHM.M3S();
      return { good: S.good, put: S.put.v, v: y.v, msg: S.msg, alt }; });
    ok(!r.no, tag + ' 找不到 ㄝ一 組 的 字'); if (!r.no) { ok(!r.noalt, tag + ' 選項 沒有 同 聲音 的 拼法 ' + JSON.stringify(r)); if (!r.noalt) { ok(r.good === 1 && r.put === r.v, tag + ' 同 聲音 沒 算 對 ' + JSON.stringify(r)); ok(/真的 拼法/.test(r.msg || ''), tag + ' 沒 告訴 真的 拼法'); } }
    await p.close(); }
  ok(!errs.length, tag + ' 錯誤 ' + errs.slice(0, 3).join(' / ')); await ctx.close(); }
(async () => { const s = await serve(), br = await chromium.launch(); for (const vp of [[1024, 768], [1920, 1080]]) for (let i = 0; i < 3; i++) await run(br, vp); await br.close(); s.close();
  E.forEach(e => console.log('✖ ' + e)); console.log('第一百一十三次 拼音 地圖 Q7／Q8 量了 ' + n + ' 項，失敗 ' + E.length); process.exit(E.length ? 1 : 0); })();
