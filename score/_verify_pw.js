/* score/_verify_pw.js — 量 🔑 8 碼 密碼 登入（2026-10-28 第三十三次 第 4 點）。只 印 失敗 項 和 一行 總結。
 *   node score/_verify_pw.js
 * 假 伺服器（score/_gas_stub.js 跑 真的 Code.gs），絕對 不 送到 真的 成績表。三種 尺寸：iPad 橫、iPad 直、教室 觸控 螢幕。
 * 量：伺服器（第一次 設、登入、打錯、鎖、沒 帶 通行證 的 成績 不收、老師 看／清除）；網頁：5 碼 ➜ 密碼 頁（動畫 範例、粉紅 2 格＋藍 6 格、
 *   字母 鍵盤 ➜ 數字 鍵盤、按鈕 ≧ 48px、不用 捲、不 左右 捲）、第一次 設 兩次、兩次 不一樣 ＝ 重設、設好 ＝ 登入、新 分頁「這是您嗎 ✅」＝ 要 打 密碼、打錯 ＝ 搖、
 *   勾〔記住〕＝ 新 分頁 不用 再 打、老師 清除 以後 ＝ 重設。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs');
const { make } = require('./_gas_stub.js');
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec';
const E = []; let n = 0; const ck = (w, c) => { n++; if (!c) E.push(w); };
/* ── 伺服器 ── */
{ const G = make({ TEACHER_PW: 't' }); let j = G.post({ a: 'sp', id: '30412' }); ck('伺服器：還沒 設 ＝ has false', j.ok && j.has === false);
  ck('伺服器：格式 不對 不收', G.post({ a: 'sp', id: '30412', p: 'ABC1234', set: 1 }).err === 'fmt');
  j = G.post({ a: 'sp', id: '30412', p: 'abc1234', set: 1 }); const tk = j.tk; ck('伺服器：第一次 設', j.ok && tk);
  ck('伺服器：登入', G.post({ a: 'sp', id: '30412', p: 'abc1234' }).tk === tk); ck('伺服器：打錯', G.post({ a: 'sp', id: '30412', p: 'abc1235' }).err === 'wrong');
  const r = { id: '30412', set: 'g3u1_1-1b', name: 'x', m: 't', qs: [[1, 0, 3, 0, .5, 0]], sec: 10, src: 'home', dev: 'd', u: 'u1', t: Date.now() };
  ck('伺服器：沒 通行證 的 成績 不收', G.post({ a: 'rec', r }).err === 'spk'); ck('伺服器：通行證 對 ＝ 收', G.post({ a: 'rec', r: Object.assign({}, r, { k: tk }) }).saved);
  ck('伺服器：買東西 沒 通行證 不收', G.post({ a: 'rpg', id: '30412', op: 'eq', item: 'x' }).err === 'spk');
  ck('伺服器：老師 看 密碼', G.post({ a: 'spl', pw: 't', id: '30412' }).p === 'abc1234'); ck('伺服器：老師 密碼 錯 看不到', G.post({ a: 'spl', pw: 'x', id: '30412' }).err === 'pw');
  ck('伺服器：老師 清除', G.post({ a: 'spr', pw: 't', id: '30412' }).ok && G.post({ a: 'sp', id: '30412' }).has === false);
  ck('第一百一十三次：舊 8 碼 格式 不收', G.post({ a: 'sp', id: '30414', p: 'ab123456', set: 1 }).err === 'fmt'); ck('第一百一十三次：伺服器 告訴 平板 新 格式 f:7', G.post({ a: 'sp', id: '30414' }).f === 7);
  G.post({ a: 'sp', id: '30413', p: 'abc1111', set: 1 }); for (let i = 0; i < 8; i++) G.post({ a: 'sp', id: '30413', p: 'zzz0000' }); ck('伺服器：打錯 8 次 鎖', G.post({ a: 'sp', id: '30413', p: 'zzz0000' }).err === 'lock');
  ck('伺服器：沒 設 密碼 的 人 照收（舊 平板）', G.post({ a: 'rec', r: Object.assign({}, r, { id: '30414', u: 'u9' }) }).saved); }
/* ── 網頁 ── */
let HTTP = '';
function serve() { return new Promise(ok => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.css': 'text/css', '.svg': 'image/svg+xml' };
  const s = require('http').createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; ok(s); }); }); }
const typeP = async (p, s) => { for (const c of s) { await p.click('#scPwK button[data-p="' + c + '"]'); } };
/* 第一百一十四次：新 密碼 秒懂 動畫（還 沒 設 ＋ 伺服器 f:7 才 出現）➜ 量 一次、等 按鈕 亮、按 ➜ 進 密碼 頁 */
const NEWS = { seen: 0 };
async function newsSkip(p, tag) { const h = await p.evaluate(() => { const g = document.getElementById('scPwGo'); if (!g) return null; const r = g.getBoundingClientRect(), b = document.querySelector('.scpw').getBoundingClientRect();
    return { on: g.classList.contains('on'), h: r.height, out: r.bottom > innerHeight + 1 || b.right > innerWidth + 1, txt: document.querySelector('.pwnw').textContent }; });
  if (!h) return false; NEWS.seen++; ck(tag + ' 新 密碼 動畫：按鈕 一開始 還 不能 按', !h.on); ck(tag + ' 新 密碼 動畫：放得下、按鈕 ≧ 48px', !h.out && h.h >= 48);
  ck(tag + ' 新 密碼 動畫：寫 清空＋親師生 平台＋abc1234', /清空/.test(h.txt) && /親師生/.test(h.txt) && /3 個 小寫 字母/.test(h.txt) && /4 個 數字/.test(h.txt));
  await p.waitForTimeout(5600); await p.click('#scPwGo'); await p.waitForTimeout(250); return true; }
const pwState = p => p.evaluate(() => { const c = document.getElementById('scPwC'); if (!c) return null; const r = [].map.call(c.children, i => i.className.split(' ')[0]),
  keys = [].map.call(document.querySelectorAll('#scPwK button'), b => b.getBoundingClientRect()), lo = document.querySelector('.scpw').getBoundingClientRect();
  return { t: document.getElementById('scPwT').textContent, m: document.getElementById('scPwM').textContent, cells: r.join(''), ex: document.querySelectorAll('.pwex i').length, nk: keys.length,
    small: keys.filter(k => k.height < 48 || k.width < 48).length, out: lo.bottom > innerHeight + 1 || lo.top < -1, ox: document.documentElement.scrollWidth - innerWidth, letters: !!document.querySelector('#scPwK button[data-p="a"]') }; });
(async () => { const sv = await serve(), br = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const tag = vp.join('×'), G = make({ TEACHER_PW: 't' });
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
    await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__SCORE_PW = 1; }, URL0);
    await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
      await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
    const p = await ctx.newPage(), er = []; p.on('pageerror', e => er.push(e.message));
    await p.goto(HTTP + '/g3-review/index.html'); await p.waitForTimeout(500);
    await p.click('#scBarIn'); await p.waitForTimeout(300);
    for (const k of '30412') await p.click('.sckey button[data-k="' + k + '"]'); await p.click('.sckey button[data-k="ok"]'); await p.waitForTimeout(1300);
    ck(tag + ' 第一百一十四次：還 沒 設 ＝ 先 看 新 密碼 動畫', await newsSkip(p, tag));
    let s = await pwState(p); ck(tag + ' 5 碼 以後 有 密碼 頁', !!s);
    if (s) { ck(tag + ' 第一次 ＝ 設 密碼：' + s.t, /第一次|新 密碼/.test(s.t)); ck(tag + ' 第一百一十三次：粉紅 3 格＋藍 4 格 ' + s.cells, s.cells === 'llldddd');
      ck(tag + ' 動畫 範例 7 個 字', s.ex === 7); ck(tag + ' 先 字母 鍵盤', s.letters && s.nk >= 26); ck(tag + ' 按鈕 ≧ 48px（' + s.small + ' 個 太小）', !s.small);
      ck(tag + ' 密碼 頁 放得下', !s.out); ck(tag + ' 不 左右 捲', s.ox <= 1);
      await typeP(p, 'abc'); s = await pwState(p); ck(tag + ' 第三十八次 4-(1)：打 的 時候 看不到 字（●●●）', await p.evaluate(() => document.getElementById('scPwC').textContent === '●●●')); ck(tag + ' 3 個 字母 以後 ＝ 數字 鍵盤', !s.letters && s.nk >= 12); ck(tag + ' 數字 鍵盤 按鈕 ≧ 48px', !s.small); ck(tag + ' 數字 鍵盤 放得下', !s.out);
      await typeP(p, '1234'); await p.click('#scPwK button[data-p="ok"]'); await p.waitForTimeout(200); s = await pwState(p); ck(tag + ' 再 打 一次：' + s.t, /再 打 一次/.test(s.t));
      await typeP(p, 'abc1235'); await p.click('#scPwK button[data-p="ok"]'); await p.waitForTimeout(200); s = await pwState(p); ck(tag + ' 兩次 不一樣 ＝ 重設：' + s.m, /不一樣/.test(s.m) && /第一次|新 密碼/.test(s.t));
      await typeP(p, 'abc1234'); await p.click('#scPwK button[data-p="ok"]'); await typeP(p, 'abc1234'); await p.click('#scPwK button[data-p="ok"]'); await p.waitForTimeout(1400);
      /* 2026-10-31 第三十五次 第 12 點：設好 ＝ 一定 先 勾「我為自己的密碼：記憶和負責。」 */
      { const v = await p.evaluate(() => { const b = document.getElementById('scVowB'), l = document.getElementById('scVowL'); return b && l ? { dis: b.disabled, t: l.textContent, id: window.SCID || '', fs: parseFloat(getComputedStyle(l).fontSize), bh: b.getBoundingClientRect().height, ov: document.getElementById('scovb').scrollHeight - document.getElementById('scovb').clientHeight } : null; });
        ck(tag + ' 設好 密碼 ＝ 先 勾 才 進得去 ' + JSON.stringify(v), v && v.dis && v.t.replace(/^👉/, '') === '我會為自己的密碼記憶和負責。' && !v.id && v.fs >= 24 && v.bh >= 56);
        await p.click('#scVowB', { force: true }).catch(() => {}); await p.waitForTimeout(200); ck(tag + ' 沒 勾 按 也 進不去', !(await p.evaluate(() => window.SCID)));
        await p.click('#scVowL'); await p.click('#scVowB'); await p.waitForTimeout(300);
        /* 2026-11-01 第三十八次 第 4-(3) 點：勾了 按 ➜ 獨立 一頁「你很棒！」*/ ck(tag + ' 勾了 按 ＝「你很棒！」那一頁', await p.evaluate(() => /你很棒！/.test((document.querySelector('.vgood') || {}).textContent || '') && !/謝謝你/.test(document.body.innerText)));
        await p.waitForTimeout(2200); }
      const L = await p.evaluate(() => ({ id: SCID, pk: !!sessionStorage.getItem('score_pks_30412'), rem: !!localStorage.getItem('score_pk_30412') && localStorage.getItem('score_pk_30412') !== 'null' }));
      ck(tag + ' 設好 ＝ 登入 了 ' + JSON.stringify(L), L.id === '30412' && L.pk && !L.rem); ck(tag + ' 伺服器 存 了 密碼', G.post({ a: 'spl', pw: 't', id: '30412' }).p === 'abc1234');
      /* 新 分頁（沒有 這個 分頁 的 通行證）：「這是您嗎 ✅」＝ 要 打 密碼 */
      const p2 = await ctx.newPage(); p2.on('pageerror', e => er.push(e.message)); await p2.goto(HTTP + '/g3-review/index.html'); await p2.waitForTimeout(600);
      const yb = await p2.$('#scWhoY') || await p2.$('#scBarY'); ck(tag + ' 新 分頁 問「這是您嗎」', !!yb);
      if (yb) { await yb.click(); await p2.waitForTimeout(900); s = await pwState(p2); ck(tag + ' ✅ 是 ＝ 打 密碼：' + (s && s.t), s && /打 你 的 密碼/.test(s.t));
        await typeP(p2, 'abc9999'); await p2.click('#scPwK button[data-p="ok"]'); await p2.waitForTimeout(500); s = await pwState(p2); ck(tag + ' 打錯 ＝ 不對：' + s.m, /不對/.test(s.m));
        await p2.click('#scRem'); await p2.keyboard.type('ABC1234'); await p2.keyboard.press('Enter'); await p2.waitForTimeout(1400);   /* 第三十八次 4-(2)：實體 鍵盤 打 也 可以 */
        /* 2026-10-31 C42 Q1 乙：每一次 登入（打對 密碼）也 要 勾「我為自己的密碼：記憶和負責。」*/
        { const v2 = await p2.evaluate(() => { const b = document.getElementById('scVowB'), h = document.querySelector('.scvow h2'); return b ? { dis: b.disabled, h: h ? h.textContent : '' } : null; });
          ck(tag + ' 打對 密碼 以後 也 要 勾 那一句（每次 登入）' + JSON.stringify(v2), v2 && v2.dis && /密碼對了/.test(v2.h)); if (v2) { await p2.click('#scVowL'); await p2.click('#scVowB'); await p2.waitForTimeout(2300); } }
        const L2 = await p2.evaluate(() => ({ ok: sessionStorage.getItem('sc_ok'), rem: localStorage.getItem('score_pk_30412') })); ck(tag + ' 打對 ＝ 登入＋記住 ' + JSON.stringify(L2).slice(0, 60), L2.ok === '30412' && /^"/.test(L2.rem || ''));
        const p3 = await ctx.newPage(); await p3.goto(HTTP + '/g3-review/index.html'); await p3.waitForTimeout(600); const y3 = await p3.$('#scWhoY') || await p3.$('#scBarY');
        if (y3) { await y3.click(); await p3.waitForTimeout(700); } ck(tag + ' 記住 了 ＝ 不用 再 打', !(await pwState(p3)) && await p3.evaluate(() => sessionStorage.getItem('sc_ok') === '30412')); await p3.close(); }
      /* 成績 有 帶 通行證、伺服器 收 了 */
      const sv0 = G.books['紀錄'].d.length; await p2.evaluate(() => { const Q = JSON.parse(localStorage.getItem('score_q') || '[]'); Q.push({ id: '30412', set: 'g3u1_1-1b', name: 'x', m: 't', qs: [[1, 0, 3, 0, .5, 0]], sec: 10, src: 'home', dev: 'd', u: 'uv' + Date.now(), t: Date.now() }); localStorage.setItem('score_q', JSON.stringify(Q)); scFlush(); });
      await p2.waitForTimeout(900); ck(tag + ' 送 成績 有 帶 通行證、收 了', G.books['紀錄'].d.length === sv0 + 1);
      /* 老師 清除 ➜ 平板 舊 的 通行證 不能 用、下次 登入 ＝ 第一次 設 */
      G.post({ a: 'spr', pw: 't', id: '30412' }); ck(tag + ' 清除 以後 ＝ 還沒 設', G.post({ a: 'sp', id: '30412' }).has === false); await p2.close(); }
    ck(tag + ' 沒有 程式 錯誤 ' + (er[0] || ''), !er.length); await ctx.close(); }
  /* 老師 還沒 重新 部署（舊 伺服器 不認得 sp ➜ {err:'a'}）：照 以前 不用 密碼 登入，不可以 卡住 */
  { const G = make({ TEACHER_PW: 't' }), ctx = await br.newContext({ viewport: { width: 1024, height: 768 } });
    await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); window.__SCORE_PW = 1; }, URL0);
    await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams), pd = r.request().postData() || '';
      const body = r.request().method() === 'POST' ? (/"a":"sp"/.test(pd) ? { err: 'a' } : G.post(pd)) : G.get(q);
      await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
    const p = await ctx.newPage(); await p.goto(HTTP + '/g3-review/index.html'); await p.waitForTimeout(500); await p.click('#scBarIn');
    for (const k of '30415') await p.click('.sckey button[data-k="' + k + '"]'); await p.click('.sckey button[data-k="ok"]'); await p.waitForTimeout(1600);
    const oo = await p.evaluate(() => ({ id: SCID, pw: !!(document.getElementById('scPwC') && document.getElementById('scPwC').offsetParent), m: window.SCPW && SCPW.mode, t: (document.getElementById('scPwT') || {}).textContent }));
    ck('舊 伺服器（還沒 部署）＝ 照 以前 登入 ' + JSON.stringify(oo), oo.id === '30415' && !oo.pw); await ctx.close(); }
  await br.close(); sv.close(); E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '✗' : '✓') + ' 🔑 密碼 登入 量了 ' + n + ' 項，失敗 ' + E.length + ' 項'); })();
