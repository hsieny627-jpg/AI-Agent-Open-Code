/* phonics/_verify_89.js — 第八十九次 拼音 地圖 遊戲 錯題 分析「② 🔍 關鍵 在 這裡」量測（只 印 失敗＋一行 總結）。node phonics/_verify_89.js
 * 綠底 答錯頁（noPage）：紅 ＝ 你 的 聲音、金黃 ＝ 正確 的 聲音＋注音、一句 ✖ ➜ ✔、正確 聲音 唸 兩次＋第 1 次 唸完〔⏭ 我 懂了〕（第九十一次）、〔▶ 繼續〕看得到、放得下；
 * 子母 結構／開 城門 唸 對 ＝ 不 演；⚡ 現場任務 ＝ 也 唸。三個 頁（map、map3、sounds）✕ 三種 螢幕 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
/* [名字, 正確 字, 你 的 答案, 遊戲, 要 有 ②, 紅 的 字母, 金黃 的 字母, 其他] */
const CASES = [['母音', 'bat', 'e', 'mvow', 1, 'e', 'a'], ['字首', 'black', 'br', 'mon', 1, '', ''], ['字尾', 'best', 'sk', 'mco', 1, 'k', 't'], ['拼字 少 h', 'ship', 'sip', 'mspl', 1, 's', 'sh'],
  ['彈珠 真的 字', 'bat', 'bad', 'mcoin', 1, 'd', 't'], ['結構', 'bat', '子 母 子', 'mpat', 0], ['城門 唸 對 卻 關門', 'bat', '⬇ 關門（唸 錯 了）', 'mking', 0], ['城門 唸 錯 卻 開門', 'bat', '⬆ 開門（唸 對 了）', 'mking', 1, 'p', 'b', { pk2: 'pat' }],
  ['magic e', 'cake', 'a', 'mvow', 1, 'a', 'a_e'], ['現場 任務', 'bat', 'e', 'mvow', 1, 'e', 'a', { live: 1 }]];
async function run(br, vp, page) { const tag = page + ' ' + vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort());
  await ctx.addInitScript(() => { window.__PHSAY = []; window.__PHNOLOGIN = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 15); return Promise.resolve(); };
    Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true }); });
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(HTTP + '/phonics/' + page); await p.waitForTimeout(500);
  for (const c of CASES) { const [nm, w, yours, gk, want, red, gold, ex] = c;
    const r = await p.evaluate(async ([w, yours, gk, ex]) => { const x = window.__pk2Q(w); if (!x) return { miss: 1 };
      window.__pk2G(gk, ex && ex.live); window.__PHSAY.length = 0;
      const info = Object.assign({ x, w: x.w, au: x.c, idx: 0, yours }, ex && ex.pk2 ? { pk2: ex.pk2 } : {}); const pr = window.__phNo(info);
      const f = document.querySelector('#fb'); let t0 = Date.now(), sk = 0; while ((document.querySelector('#fbGo').disabled || /懂/.test(document.querySelector('#fbGo').textContent)) && Date.now() - t0 < 15000) { if (/懂/.test(document.querySelector('#fbGo').textContent) && !document.querySelector('#fbGo').disabled) sk = 1; await new Promise(r => setTimeout(r, 30)); }
      const k = f.querySelector('#pk2'), go = f.querySelector('#fbGo'), gr = go.getBoundingClientRect(), o = { has: !!k, go: !go.disabled, goIn: gr.bottom <= innerHeight + 1 && gr.top >= 0 && gr.height >= 44, fit: f.scrollHeight <= f.clientHeight + 2, say: window.__PHSAY.slice(), au: x.c, sk };
      if (k) { const kr = k.getBoundingClientRect(); o.kIn = kr.left >= -1 && kr.right <= innerWidth + 1 && kr.top >= 0 && kr.bottom <= gr.top + 1;
        o.red = [...k.querySelectorAll('.pk2c.no > b')].map(b => b.textContent).join(' '); o.gold = [...k.querySelectorAll('.pk2c.ok > b')].map(b => b.textContent).join(' ');
        o.zy = [...k.querySelectorAll('.pk2c.ok .tl')].map(t => t.textContent.trim()).filter(Boolean).length; o.why = k.querySelector('.pk2y').textContent;
        o.fs = Math.min(...[...k.querySelectorAll('.pk2h,.pk2y,.pk2c b,.pk2c .tl')].map(e => parseFloat(getComputedStyle(e).fontSize))); }
      go.click(); await pr; return o; }, [w, yours, gk, ex || null]);
    if (r.miss) { ok(0, tag + ' ' + nm + ' 找不到 字 ' + w); continue; }
    ok(r.go && r.goIn, tag + ' ' + nm + '〔▶ 繼續〕看不到／沒 開'); ok(r.fit, tag + ' ' + nm + ' 答錯頁 放不下');
    ok(!!r.has === !!want, tag + ' ' + nm + (want ? ' 沒有 ②' : ' 不該 有 ②'));
    if (!want || !r.has) continue;
    ok(r.kIn, tag + ' ' + nm + ' ② 超出／蓋到 按鈕'); ok(r.fs >= 18, tag + ' ' + nm + ' 字 太小 ' + r.fs);
    if (red !== '') ok(r.red === red && r.gold === gold, tag + ' ' + nm + ' 紅／金 ' + r.red + ' ➜ ' + r.gold); else ok(r.red && r.gold && r.red !== r.gold, tag + ' ' + nm + ' 紅／金 ' + r.red + ' ➜ ' + r.gold);
    ok(r.zy >= 1, tag + ' ' + nm + ' 金黃 下面 沒有 注音'); ok(/✖.*➜.*✔|少 了|多 了/.test(r.why), tag + ' ' + nm + ' 一句 話 ' + r.why);
    const wi = r.say.lastIndexOf(r.say.filter(s => /^w_|^bk_|-/.test(s) || s === undefined).pop()), tail = r.say.slice(r.say.lastIndexOf(r.say.find(s => s && !/^s_/.test(s))) + 1);
    { /* 第九十次：現場任務 也 唸 三次 */ const af = r.say.slice(r.say.lastIndexOf(r.au) + 1).filter(s => /^s_/.test(s)), cn = {}; af.forEach(s => cn[s] = (cn[s] || 0) + 1); ok(Math.max(0, ...Object.values(cn)) >= 2, tag + ' ' + nm + ' 正確 聲音 沒有 唸 兩次 ' + af.join(',')); ok(r.sk, tag + ' ' + nm + ' 第 1 次 唸完 沒有〔⏭ 我 懂了〕');   /* map3 背景 示範 會 插 別 的 聲音 ➜ 只 數 最多 的 那個 */ }
  }
  ok(!errs.length, tag + ' 錯誤 ' + errs.join(' | ')); await ctx.close(); }

/* 🎮 CVC 遊戲 場＋⚡ CVC 25 題（games.html）*/
const GC = [['開頭', 'bat', 'sat', 1, 's', 'b'], ['中間', 'bat', 'bit', 1, 'i', 'a'], ['最後', 'pig', 'pin', 1, 'n', 'g'], ['兩個 不一樣', 'cat', 'hit', 1, 'h i', 'c a'], ['選 注音', 'bat', 'ㄅ', 0], ['時間 到', 'bat', null, 0], ['現場 任務', 'bat', 'sat', 1, 's', 'b', 1]];
async function runG(br, vp) { const tag = 'games.html ' + vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort());
  await ctx.addInitScript(() => { window.__PHSAY = []; window.__PHNOLOGIN = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 15); return Promise.resolve(); };
    Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true }); });
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(HTTP + '/phonics/games.html'); await p.waitForTimeout(500);
  for (const [nm, w, y, want, red, gold, live] of GC) {
    const r = await p.evaluate(async ([w, y, live]) => { window.__pkcLive(live); window.__PHSAY.length = 0; const pr = window.__phNo({}, w, y, {});
      let f = null, sk = 0, t0 = Date.now(); while (Date.now() - t0 < 15000) { f = document.querySelector('.fb.no'); const gb = f && f.querySelector('#fbGo'); if (gb && !gb.hidden && /懂/.test(gb.textContent)) sk = 1; if (gb && !gb.hidden && !/懂/.test(gb.textContent)) break; await new Promise(r => setTimeout(r, 60)); }
      const k = f.querySelector('#pk2'), go = f.querySelector('#fbGo'), gr = go.getBoundingClientRect(), bx = f.querySelector('.box').getBoundingClientRect(),
        o = { has: !!k, goIn: !go.hidden && gr.bottom <= innerHeight + 1 && gr.top >= 0 && gr.height >= 44, fit: bx.top >= -1 && bx.bottom <= innerHeight + 1, say: window.__PHSAY.slice(), sk, tip: f.querySelector('.tip') && !f.querySelector('.tip').hidden && f.querySelector('.tip').textContent.trim() };
      if (k) { const kr = k.getBoundingClientRect(); o.kIn = kr.left >= -1 && kr.right <= innerWidth + 1 && kr.bottom <= gr.top + 1; o.red = [...k.querySelectorAll('.pk2c.no > b')].map(b => b.textContent).join(' '); o.gold = [...k.querySelectorAll('.pk2c.ok > b')].map(b => b.textContent).join(' ');
        o.zy = [...k.querySelectorAll('.pk2c.ok .tl')].length; o.why = k.querySelector('.pk2y').textContent; o.fs = Math.min(...[...k.querySelectorAll('.pk2h,.pk2y,.pk2c > b')].map(e => parseFloat(getComputedStyle(e).fontSize))); }
      go.click(); await pr; window.__pkcLive(0); return o; }, [w, y, !!live]);
    ok(r.goIn && r.fit, tag + ' ' + nm + ' 放不下／〔▶ 繼續〕看不到'); ok(!!r.has === !!want, tag + ' ' + nm + (want ? ' 沒有 ②' : ' 不該 有 ②'));
    if (!want || !r.has) continue;
    ok(r.kIn && r.fs >= 18, tag + ' ' + nm + ' ② 超出 或 字 太小 ' + r.fs); ok(r.red === red && r.gold === gold, tag + ' ' + nm + ' 紅／金 ' + r.red + ' ➜ ' + r.gold); ok(r.zy >= 1, tag + ' ' + nm + ' 沒有 注音 方塊');
    ok(/✖.*➜.*✔/.test(r.why) && !r.tip, tag + ' ' + nm + ' 一句 話／舊 提示 ' + r.why + ' | ' + r.tip);
    const st = r.say.slice(-2 * gold.split(' ').length); /* 第九十一次：唸 兩次 */ ok(st.length && st.every(s => /^s_/.test(s)) && new Set(st).size === gold.split(' ').length, tag + ' ' + nm + ' 正確 聲音 沒有 唸 兩次 ' + r.say.slice(-6).join(',')); ok(r.sk, tag + ' ' + nm + ' 沒有〔⏭ 我 懂了〕');
  }
  ok(!errs.length, tag + ' 錯誤 ' + errs.join(' | ')); await ctx.close(); }

/* 🔤 44 音（sounds.html）：你 選 的 拼法 是 別 的 聲音 */
async function runS(br, vp) { const tag = 'sounds.html 44 音 ' + vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort());
  await ctx.addInitScript(() => { window.__PHSAY = []; window.__PHNOLOGIN = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 15); return Promise.resolve(); }; });
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(HTTP + '/phonics/sounds.html'); await p.waitForTimeout(500);
  for (const [nm, k, y, want] of [['拼法', 'b', 'p', 1], ['卡牌', 'sh', 'ch（ㄑ）', 1], ['母音 子音 門', 'b', '母音', 0]]) {
    const r = await p.evaluate(async ([k, y]) => { const S = window.__pk2S(); const x = S.BY[k]; if (!x) return { miss: 1 }; window.__pk2G('mvow', 0); window.__PHSAY.length = 0;
      const pr = window.__phNo({ spec: x.ex[0], au: x.ex[1], zh: '', idx: x.i, yours: y, tip: '', sdx: x }); const f = document.querySelector('#fb'); let t0 = Date.now();
      while ((document.querySelector('#fbGo').disabled || /懂/.test(document.querySelector('#fbGo').textContent)) && Date.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
      const kk = f.querySelector('#pk2'), go = f.querySelector('#fbGo'), gr = go.getBoundingClientRect(), o = { has: !!kk, goIn: gr.bottom <= innerHeight + 1, fit: f.scrollHeight <= f.clientHeight + 2, say: window.__PHSAY.slice() };
      if (kk) { o.red = [...kk.querySelectorAll('.pk2c.no > b')].map(b => b.textContent).join(' '); o.gold = [...kk.querySelectorAll('.pk2c.ok > b')].map(b => b.textContent).join(' '); o.why = kk.querySelector('.pk2y').textContent; }
      go.click(); await pr; return o; }, [k, y]);
    if (r.miss) { ok(0, tag + ' 找不到 ' + k); continue; }
    ok(r.goIn && r.fit, tag + ' ' + nm + ' 放不下'); ok(!!r.has === !!want, tag + ' ' + nm + (want ? ' 沒有 ②' : ' 不該 有 ②'));
    if (want && r.has) { ok(r.red && r.gold && /✖.*✔/.test(r.why), tag + ' ' + nm + ' ' + r.red + ' ➜ ' + r.gold + ' ' + r.why); const st = r.say.slice(-2); ok(st.length === 2 && st.every(s => s === st[0] && /^s_/.test(s)), tag + ' ' + nm + ' 沒有 唸 兩次 ' + st.join(',')); }
  }
  ok(!errs.length, tag + ' 錯誤 ' + errs.join(' | ')); await ctx.close(); }
(async () => { const s = await serve(), br = await chromium.launch();
  for (const pg of (process.env.ONLY === 'g' ? [] : ['map.html', 'map3.html', 'sounds.html'])) for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) await run(br, vp, pg);
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) { await runG(br, vp); await runS(br, vp); }
  await br.close(); s.close(); E.forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第八十九次 拼音 地圖 錯題 ②：' + n + ' 項，失敗 ' + E.length); })();
