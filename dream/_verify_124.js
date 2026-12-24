/* dream/_verify_124.js — 2026-12-17 第一百二十四次 量測（只 印 失敗＋一行 總結）
 * 三種 螢幕（iPad 橫 1180x820、iPad 直 820x1180、教室 大螢幕 1920x1080）：
 * A 沒 登入（大廳 ?m=1 ＝ 只 有 一顆〔🔑 按 這裡 登入〕；寫 短文／看懂 短文 ＝「請 先 登入」）
 * B 班級 沒 開（大廳 ＝「老師 還沒 開放」＋原本 的 練習 照舊；寫 短文 ＝ 🔒）
 * C 🙋 一人 一台 平板：地圖 ➜ 🎬 看懂 短文 ➜ ✍️ 打字 ➜ 🎤 錄音（聽 ➜ 跟唸 ➜ 錄）➜ 🎬 電影 ➜ 送出 ➜ 🏅 背 ➜ 🎮 25 題 ➜ 🚀 第二篇
 * D 👥 兩人 一台 平板（＋前後測）：第一位 寫完 ➜〔換 第二位 同學〕➜ 第二位 登入 寫 自己 的；成績 各 算 各 的
 * E 不能 錄音 的 平板、做 一半 自動 存 F 老師 專區（開／關／前後測／QR／作品）
 * 每 一個 畫面：字 ≧ 20px、按鈕 ≧ 64px、不 超出 畫面、沒有「兩人 一組」。
 * 截圖：SHOT=資料夾 node dream/_verify_124.js */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const http = require('http');
const dir = __dirname, ROOT = path.join(__dirname, '..'), PORT = 8794, U = 'http://localhost:' + PORT + '/dream/', SHOT = process.env.SHOT || '';
/* 一定 要 用 http（file:// 每 一個 檔 的 localStorage 不 相通，量 不到 大廳 ➜ 看懂 ➜ 寫 的 動線）*/
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.css$/.test(f) ? 'text/css' : /\.jpg$/.test(f) ? 'image/jpeg' : /\.png$/.test(f) ? 'image/png' : /\.webp$/.test(f) ? 'image/webp' : /\.svg$/.test(f) ? 'image/svg+xml' : /\.mp3$/.test(f) ? 'audio/mpeg' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const F = []; let n = 0; const ok = (c, m) => { n++; if (!c) { F.push(m); if (process.env.DBG) console.log('· ' + m); } };
const SCREENS = process.env.ONE ? [[1180, 820]] : process.env.SCR ? [process.env.SCR.split('x').map(Number)] : [[1180, 820], [820, 1180], [1920, 1080]];
(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  /* 一個 情境 ＝ 一個 全新 的 瀏覽器（localStorage 乾淨）；Firebase ＝ 記憶體 裡 的 假 資料庫 */
  async function ctxOf(W, H, o) {
    o = o || {}; const db = o.db || {}; const ctx = await b.newContext({ viewport: { width: W, height: H } });
    await ctx.route('**/*', r => { const u = r.request().url();
      const m = /firebasedatabase\.app\/(.*?)\.json/.exec(u);
      if (m) { const ks = m[1].split('/').filter(Boolean), md = r.request().method(); let cur = db;
        if (md === 'GET') { for (const k of ks) cur = cur == null ? null : cur[k]; let v = cur === undefined ? null : cur; if (/shallow=true/.test(u) && v && typeof v === 'object') { const s = {}; Object.keys(v).forEach(k => { s[k] = true; }); v = s; } return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(v) }); }
        for (let i = 0; i < ks.length - 1; i++) { if (typeof cur[ks[i]] !== 'object' || !cur[ks[i]]) cur[ks[i]] = {}; cur = cur[ks[i]]; }
        if (md === 'DELETE') delete cur[ks[ks.length - 1]]; else { let v = null; try { v = JSON.parse(r.request().postData() || 'null'); } catch (e) {} if (md === 'PATCH' && cur[ks[ks.length - 1]] && typeof v === 'object') Object.assign(cur[ks[ks.length - 1]], v); else cur[ks[ks.length - 1]] = v; }
        return r.fulfill({ status: 200, contentType: 'application/json', body: 'null' }); }
      return /googleapis|gstatic|script\.google|googleusercontent/.test(u) ? r.abort() : r.continue(); });
    await ctx.addInitScript(o => { window.__DRFAST = 1; window.__NOFAIR = 1; if (o.tch) window.__DROPEN = 1; else window.__DRSTU = 1; if (o.conf) window.__DRCONF = o.conf; if (o.fake) window.__DRFAKEREC = o.fake; if (o.norec) window.__DRNOREC = 1; if (o.id2) window.__DRID2 = o.id2; if (o.save) window.__DRSAVE = 1;
      try { var cur = localStorage.getItem('v124') ? JSON.parse(localStorage.getItem('score_last') || 'null') : o.id; if (cur) sessionStorage.setItem('sc_ok', String(cur)); } catch (e) {}
      try { if (o.id && !localStorage.getItem('v124')) { localStorage.setItem('v124', '1'); ['score_last', 'score_id_g3', 'score_id_g4'].forEach(k => localStorage.setItem(k, JSON.stringify(o.id))); } } catch (e) {} }, { tch: o.tch, conf: o.conf, fake: o.fake, norec: o.norec, id: o.id, id2: o.id2, save: o.save });
    ctx._db = db; return ctx; }
  async function pageOf(ctx, tag) { const p = await ctx.newPage(); const f0 = p.fill.bind(p); p.fill = (q, v) => f0(q, v, { timeout: 6000 }).catch(e => { F.push(tag + ' 打 不 進去 ' + q); }); const c0 = p.click.bind(p); p.click = (q, o) => c0(q, Object.assign({ force: true, timeout: 8000 }, o || {})).catch(e => { F.push(tag + ' 點 不到 ' + q); if (process.env.DBG) console.log('· 點 不到 ' + q); });   /* 發亮 的 按鈕 一直 在 動 ➜ force */ p.on('pageerror', e => F.push(tag + ' 程式 錯誤：' + e.message.slice(0, 160))); return p; }
  /* 這 一個 畫面：字 ≧ 20、按鈕 ≧ 64、不 超出、沒有「兩人 一組」 */
  async function lay(p, tag, sel) {
    const r = await p.evaluate(sel => { const root = document.querySelector(sel) || document.body, vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && !!e.offsetParent; };
      const out = { small: [], low: [], over: [], bad: /兩人 ?一組|兩個人 ?一組|二人 ?一組/.test(root.innerText || '') };
      root.querySelectorAll('*').forEach(e => { if (!vis(e) || e.closest('svg,#scbar,#sclogin,.flg,[data-nolay],.wpz')) return;
        const own = [].some.call(e.childNodes, c => c.nodeType === 3 && c.textContent.trim().length > 0); const r = e.getBoundingClientRect();
        if (own && parseFloat(getComputedStyle(e).fontSize) < 19.5) out.small.push((e.id || e.className || e.tagName) + '「' + e.textContent.trim().slice(0, 12) + '」' + parseFloat(getComputedStyle(e).fontSize));
        if (/^(BUTTON)$/.test(e.tagName) || (e.tagName === 'A' && /bigb|gbig|big2/.test(e.className))) { if (r.height < 63.5) out.low.push((e.id || e.className || '') + '「' + e.textContent.trim().slice(0, 10) + '」' + Math.round(r.height));
          if (!e.closest('#fxl') && (r.right > innerWidth + 1 || r.left < -1)) out.over.push((e.id || e.className || '') + '「' + e.textContent.trim().slice(0, 10) + '」'); } });
      if (document.documentElement.scrollWidth > innerWidth + 2) out.over.push('整頁 可以 左右 滑 ' + document.documentElement.scrollWidth);
      return out; }, sel || 'body');
    ok(!r.small.length, tag + ' 字 小於 20px：' + r.small.slice(0, 4).join('｜')); ok(!r.low.length, tag + ' 按鈕 不到 64px：' + r.low.slice(0, 4).join('｜'));
    ok(!r.over.length, tag + ' 超出 畫面：' + r.over.slice(0, 4).join('｜')); ok(!r.bad, tag + ' 出現「兩人 一組」'); }
  const shot = async (p, name) => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.screenshot({ path: path.join(SHOT, name + '.png') }); } };
  const T = (p, f, a) => p.evaluate(f, a);
  const has = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden'; }, sel);
  /* 一個 大 按鈕（一次 只 有 一件 事）：畫面 上 發亮 的 主要 按鈕 只 能 有 一顆 */
  const one = (p, sel) => p.evaluate(s => [].filter.call(document.querySelectorAll(s), e => !!e.offsetParent).length, sel);
  /* 寫 短文：選 ➜ 打字 ➜ 錄音 ➜ 電影 ➜ 特效 頁 */
  async function pickAll(p, tag, nm, job) {
    await p.waitForTimeout(250);
    if (!(await T(p, () => DRW.ST.nm))) { await p.click('.nmg button[data-nm="' + nm + '"]'); await p.waitForTimeout(600); }
    if (!(await T(p, () => !!DRW.ST.j))) { if (await T(p, () => DRW.ST.step !== 1)) await T(p, () => { DRW.ST.step = 1; paint(); }); if (await has(p, '.lkall')) { await p.click('.lkall'); await p.waitForTimeout(150); }
      const ji = await T(p, j => DR.jobs.findIndex(x => x.en === j), job); if (ji < 0) console.log('DBG', tag, job, await T(p, () => location.href + ' ' + DR.jobs.length + ' ' + DRW.ST.step)); await p.click('#opt .card[data-j="' + ji + '"]', { position: { x: 14, y: 14 } }); await p.waitForTimeout(600); }
    for (let k = 0; k < 4 && !(await has(p, '#goType')); k++) { if (await has(p, '#opt .card[data-p]')) await p.click('#opt .card[data-p="0"]', { position: { x: 14, y: 14 } });   /* 第一百三十一次：卡片 正中央 可能 剛好 是〔🔍〕➜ 點 左上角 */ else if (await has(p, '#opt .card[data-c]')) await p.click('#opt .card[data-c="1"]', { position: { x: 14, y: 14 } }); await p.waitForTimeout(600); }
    ok(await has(p, '#goType'), tag + ' 全部 選好 沒有〔開始 打字〕'); }
  /* 第一百三十三次：打完 一句 ➜ 立刻 錄 這 一句。typeK ＝ 打 第 k 句；recK ＝ 錄 第 k 句；typeRec ＝ 從 第 from 句 一路 做完 */
  async function typeK(p, tag, k) { {
      await p.waitForFunction(k => document.querySelector('#type').classList.contains('on') && DRW.ST.line === k, k, { timeout: 12000 }).catch(() => {});
      ok(await T(p, k => document.querySelector('#type').classList.contains('on') && DRW.ST.line === k, k), tag + ' 沒有 到 ⌨️ 打 第 ' + (k + 1) + ' 句');
      const t = await T(p, k => k === 0 ? s1(DRW.ST.nm) : k === 1 ? s2(DRW.ST.j) : s3(DRW.ST.j, DRW.ST.p, DRW.ST.c), k);
      await p.fill('#tIn', t.replace(/’/g, "'")); await p.dispatchEvent('#tIn', 'input');
      ok(await T(p, () => document.querySelector('#tIn').classList.contains('ok')), tag + ' 打對 沒有 綠框：' + t);
      await p.waitForFunction(k => DRW.ST.line > k || !document.querySelector('#type').classList.contains('on'), k, { timeout: 12000 }).catch(() => {}); } }
  async function typeRec(p, tag, from, shotName, norec) { for (let k = from || 0; k < 3; k++) { await typeK(p, tag, k); if (!norec) await recK(p, tag, k, shotName); }
    await p.waitForFunction(() => document.querySelector('#show').classList.contains('on'), null, { timeout: 15000 }).catch(() => {});
    ok(await T(p, () => document.querySelector('#show').classList.contains('on')), tag + ' 三句 都 打完 錄完 沒有 🎬 夢想 電影'); }
  async function recK(p, tag, k, shotName) {
    await p.waitForFunction(() => document.querySelector('#rec').classList.contains('on'), null, { timeout: 12000 }).catch(() => {});
    ok(await T(p, k => document.querySelector('#rec').classList.contains('on') && DRW.rec.i === k && new RegExp('第 ' + (k + 1) + ' 句').test(document.querySelector('#rec .q1').textContent), k), tag + ' 打完 第 ' + (k + 1) + ' 句 沒有 立刻 錄 這 一句');
    {
      await p.waitForFunction(() => { const b = document.querySelector('#rec #rb'); return b && !b.disabled && /跟著 唸/.test(b.textContent); }, null, { timeout: 9000 }).catch(() => {});
      ok(await T(p, () => /跟著 唸/.test((document.querySelector('#rec #rb') || {}).textContent || '') && /先 聽/.test(document.querySelector('#rec .rsteps').textContent)), tag + ' 第 ' + (k + 1) + ' 句：聽完 沒有 到「② 跟著 唸」');
      if (k === 0) { ok(await one(p, '#rec .bigb') === 1, tag + ' 錄音 頁 的 大 按鈕 不是 一顆'); await lay(p, tag + ' 🎤 ② 跟著 唸', '#rec'); if (shotName) await shot(p, shotName + '_2follow'); }
      await p.click('#rec #rb'); await p.waitForFunction(() => /開始 錄音/.test((document.querySelector('#rec #rb') || {}).textContent || ''), null, { timeout: 9000 }).catch(() => {});
      ok(await T(p, () => /開始 錄音/.test((document.querySelector('#rec #rb') || {}).textContent || '')), tag + ' 第 ' + (k + 1) + ' 句：跟唸 以後 沒有〔🎤 開始 錄音〕');
      if (k === 0) await lay(p, tag + ' 🎤 ③ 錄音', '#rec');
      await p.click('#rec #rb'); await p.waitForTimeout(150);
      ok(await T(p, () => !!document.querySelector('#rec .rsc .tot') && /發音/.test(document.querySelector('#rec .rsc').textContent) && /語調/.test(document.querySelector('#rec .rsc').textContent)), tag + ' 第 ' + (k + 1) + ' 句：沒有 分數（發音＋語調）');
      if (k === 0) { await lay(p, tag + ' 🎤 ④ 分數', '#rec'); if (shotName) await shot(p, shotName + '_4score'); ok(await has(p, '#rre'), tag + ' 沒有〔🔁 再 錄 一次〕'); }
      ok(await T(p, k => new RegExp(k < 2 ? '打 第 ' + (k + 2) + ' 句' : '夢想 電影').test(document.querySelector('#rec #rb').textContent), k), tag + ' 第 ' + (k + 1) + ' 句 錄完 的 按鈕 不對');
      await p.click('#rec #rb'); await p.waitForTimeout(150); }
  }

  /* 沒有 被 改 壞 的 靜態 檢查 */
  const HT = {}; ['index.html', 'g3/index.html', 'write.html', 'how.html', 'teacher.html', 'test.html'].forEach(f => { HT[f] = fs.readFileSync(path.join(dir, f), 'utf8'); });
  ['index.html', 'g3/index.html', 'write.html', 'how.html', 'test.html'].forEach(f => { ok(/window\.SCNOPW=1/.test(HT[f]), f + ' 沒有 SCNOPW（登入 不用 密碼）'); ok(/id="drgate"/.test(HT[f]), f + ' 沒有 一班 一班 開 的 鎖'); });
  Object.keys(HT).forEach(f => ok(!/>[^<]*兩人 ?一組[^<]*</.test(HT[f].replace(/<script[\s\S]*?<\/script>/g, '')), f + ' 畫面 文字 有「兩人 一組」'));
  ok(!/兩人 ?一組/.test(['_map124.js', '_write124.js', '_how_build.js', '_teacher_build.js', '_gate.js'].map(f => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')).join('')), '新 程式 的 文字 有「兩人 一組」');
  const PJ = JSON.parse(fs.readFileSync(path.join(dir, 'ph/places.json'), 'utf8')); ok(JSON.stringify(PJ).indexOf('1170412') > 0, '辦公室 照片 出處 沒 更新');

  for (const [W, H] of SCREENS) {
    const sz = W + 'x' + H, s1shot = W === 1180;
    /* ── A 沒 登入 ── */
    { const ctx = await ctxOf(W, H, { conf: { 402: '1' } }), tag = sz + ' A 沒登入';
      for (const pg of ['index.html?m=1', 'g3/index.html?m=1']) { const p = await pageOf(ctx, tag); await p.goto(U + pg); await p.waitForTimeout(500);
        ok(await has(p, '#drlog'), tag + ' ' + pg + ' 沒有〔🔑 按 這裡 登入〕'); ok(await one(p, '#lobby .gbig,#lobby .big2,#lobby>.big') === 1, tag + ' ' + pg + ' 大廳 不是 只 有 一顆 大 按鈕');
        ok(await T(p, () => /第一步：按 這裡 登入/.test(document.querySelector('#drmap').textContent) && /老師 決定（登入 以後 會 亮）/.test(document.querySelector('#drmap').textContent) && document.querySelectorAll('#drmmode button.off').length === 2 && !document.querySelector('#drmmode button.on') && document.querySelectorAll('#drmap .mst').length === 6 && !document.querySelector('#drmap .mst.now')), tag + ' ' + pg + ' 第一百三十次：沒 登入 ＝ 兩顆 都 暗＋地圖 全 鎖＋〔🔑 第一步：按 這裡 登入〕');
        await lay(p, tag + ' ' + pg, '#lobby'); if (s1shot || W === 820) await shot(p, 'A_lobby_login_' + sz + (pg[0] === 'g' ? '_g3' : ''));
        if (pg[0] === 'i') { await p.click('#drlog'); await p.waitForTimeout(500); ok(await T(p, () => { const e = document.querySelector('#sclogin,.sclog,#scl,[id^=scl]'); return !!e || /班級/.test(document.body.innerText); }), tag + ' 按 登入 沒有 跳出 登入 畫面');
          ok(await T(p, () => !/密碼/.test([].map.call(document.querySelectorAll('[id^=sc]'), e => e.offsetParent ? e.innerText : '').join(''))), tag + ' 登入 畫面 出現「密碼」'); if (s1shot) await shot(p, 'A_login_open_' + sz); }
        await p.close(); }
      for (const pg of ['write.html?g=4', 'how.html?g=4', 'write.html?g=3&rc=1', 'test.html?f=pre']) { const p = await pageOf(ctx, tag); await p.goto(U + pg); await p.waitForTimeout(350);
        ok(await T(p, () => !!document.getElementById('drlock') && /請 先 登入/.test(document.getElementById('drlock').innerText) && /\?m=1/.test(document.querySelector('#drlock a').getAttribute('href'))), tag + ' ' + pg + ' 沒有「🔑 請 先 登入」'); await lay(p, tag + ' ' + pg + ' 鎖', '#drlock'); await p.close(); }
      /* 沒有 ?m=1 的 訪客 ＝ 大廳 原本 的 按鈕 照舊 */
      { const p = await pageOf(ctx, tag); await p.goto(U + 'index.html'); await p.waitForTimeout(400); /* 第一百三十二次：沒 登入 ＝ 其他 按鈕 也 全部 藏 */ ok(!(await has(p, '#goT')) && !(await has(p, '#goG')) && await has(p, '#drlog'), tag + ' 沒 登入（沒有 ?m=1）的 大廳 還 看得到 其他 按鈕'); await p.close(); }
      await ctx.close(); }
    /* ── B 班級 沒 開 ── */
    { const ctx = await ctxOf(W, H, { conf: { 406: '1' }, id: '40201' }), tag = sz + ' B 沒開';
      const p = await pageOf(ctx, tag); await p.goto(U + 'index.html?m=1'); await p.waitForTimeout(500);
      ok(await T(p, () => /老師 還沒 開放/.test(document.querySelector('#drmap').textContent) && !document.querySelector('#drgo')), tag + ' 大廳 沒有「老師 還沒 開放」'); /* 第一百三十二次（老師：沒 開放 的 班，全部 按鈕 都 藏起來）*/ ok(!(await has(p, '#goT')) && !(await has(p, '#goG')) && !(await has(p, '#drmore')) && await T(p, () => [].filter.call(document.querySelectorAll('#lobby button,#lobby a'), e => e.offsetParent && !e.closest('#scbar') && !e.classList.contains('home')).length === 0), tag + ' 沒 開 的 班 還 看得到 按鈕');
      await lay(p, tag + ' 大廳', '#drmap'); if (s1shot) await shot(p, 'B_lobby_closed_' + sz); await p.close();
      for (const pg of ['write.html?g=4', 'how.html?g=4', 'write.html?g=4&adv=1']) { const q = await pageOf(ctx, tag); await q.goto(U + pg); await q.waitForTimeout(350); ok(await T(q, () => !!document.getElementById('drlock') && /老師 還沒 開放/.test(document.getElementById('drlock').innerText)), tag + ' ' + pg + ' 沒有「🔒 老師 還沒 開放」'); await lay(q, tag + ' ' + pg + ' 鎖', '#drlock'); await q.close(); }
      await ctx.close(); }
    /* ── C 🙋 一人 一台 平板：整條 動線 ── */
    { const ctx = await ctxOf(W, H, { conf: { 402: '1' }, id: '40201', fake: 88 }), tag = sz + ' C 一人', db = ctx._db;
      const p = await pageOf(ctx, tag); await p.goto(U + 'index.html?m=1'); await p.waitForTimeout(600);
      ok(await T(p, () => { const on = document.querySelectorAll('#drmmode button.on'), off = document.querySelectorAll('#drmmode button.off'); return on.length === 1 && off.length === 1 && on[0].getAttribute('data-md') === '1' && /老師 決定 的/.test(on[0].textContent) && +getComputedStyle(off[0]).opacity < .5 && !document.querySelector('#drswap') && !document.querySelector('#drgd'); }), tag + ' 第一百三十次：只 亮〔🙋 一人 一台 平板〕');
      await p.evaluate(() => document.querySelector('#drmmode button.off').click()); ok(await T(p, () => document.querySelector('#drmmode button.on').getAttribute('data-md') === '1'), tag + ' 學生 點 另 一顆 不 可以 有 反應');
      ok(await T(p, () => [...document.querySelectorAll('#drmap .mst')].map(e => e.getAttribute('data-mk')).join() === 'how,st,wl,rc,x25,adv'), tag + ' 任務 地圖 不是 看懂 ➜ 寫 ➜ 背 ➜ 25 題 ➜ 第二篇（沒 開 前後測）');
      ok(await T(p, () => /看懂 短文/.test(document.querySelector('#drgo').textContent) && /重點/.test(document.querySelector('.mwhy').textContent) && /下一步/.test(document.querySelector('.mwhy').textContent)), tag + ' 大 按鈕 不是「現在 做：看懂 短文」或 沒有 🎯 重點／➡ 下一步');
      ok(await one(p, '#lobby .gbig,#lobby .big2,#lobby>.big') === 1, tag + ' 大廳 不是 只 有 一顆 大 按鈕'); ok(!(await has(p, '#goT')), tag + ' 其他 按鈕 沒有 收起來');
      ok(await T(p, () => { const g = document.querySelector('#drgo').getBoundingClientRect(), f = document.querySelector('#drgo .gf').getBoundingClientRect(); return f.left >= 0 && f.right <= innerWidth && f.top >= 0 && g.bottom <= innerHeight; }), tag + ' 👉 手指 或 大 按鈕 不在 畫面 裡（要 捲 才 看得到）');
      await lay(p, tag + ' 大廳 地圖', '#lobby'); await shot(p, 'C_lobby_map_' + sz);
      /* 🔒 的 格子 點 了 不會 跳 */
      await p.click('.mst[data-mk="st"]', { force: true }); await p.waitForTimeout(200); ok(/index\.html/.test(p.url()), tag + ' 還 🔒 的 任務 點 得 進去');
      /* 沒 看過 🎬 就 直接 開 寫 短文 ＝ 先 去 看 */
      { const q = await pageOf(ctx, tag); await q.goto(U + 'write.html?g=4'); await q.waitForTimeout(350); ok(await has(q, '#goHow') && await T(q, () => document.querySelector('#first').classList.contains('on')), tag + ' 沒 看過 🎬 看懂 短文 也 能 直接 寫'); await lay(q, tag + ' 先 看懂', '#first'); await q.close(); }
      await p.click('#drgo'); await p.waitForURL(/how\.html/, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(500);
      /* 🎬 看懂 短文：三句 各 ＝ 例句 ➜ 💡 ➜ 👆 換 你 選 ➜ 你 的 句子 */
      for (let k = 0; k < 3; k++) {
        await p.waitForSelector('#goB', { timeout: 8000 }).catch(() => {});
        ok(await T(p, () => !!document.querySelector('#ex .ch') && !!document.querySelector('#tp .tip') && /換 你 選/.test((document.querySelector('#goB') || {}).textContent || '')), tag + ' 看懂 第 ' + (k + 1) + ' 句：沒有 例句／💡／〔👆 換 你 選〕');
        ok(await T(p, () => [...document.querySelectorAll('#ex .ch')].every(c => c.querySelector('.e') && c.querySelector('.zz')) && [...document.querySelectorAll('#ex .zz')].filter(z => z.textContent.trim()).length >= 2), tag + ' 看懂 第 ' + (k + 1) + ' 句：例句 的 字 下面 沒有 中文');
        if (k === 0) { ok(await one(p, '#hw .bigb') === 1, tag + ' 看懂 短文 的 大 按鈕 不是 一顆'); await lay(p, tag + ' 看懂 ① 例句', '#hw'); await shot(p, 'C_how_example_' + sz); }
        await p.click('#goB'); await p.waitForTimeout(150);
        const nOp = await T(p, () => document.querySelectorAll('#ops .card').length); ok(nOp >= 2 && nOp <= 6, tag + ' 看懂 第 ' + (k + 1) + ' 句：選項 不是 2～6 個（' + nOp + '）');
        ok(await T(p, () => [...document.querySelectorAll('#ops .card')].every(c => c.querySelector('b.en') && c.querySelector('i') && c.querySelector('i').textContent.trim())), tag + ' 看懂 第 ' + (k + 1) + ' 句：選項 不是「英文＋下面 小 中文」');
        await lay(p, tag + ' 看懂 ' + (k + 1) + ' 選', '#hw'); if (k === 1) await shot(p, 'C_how_pick_' + sz);
        await p.click('#ops .card:nth-child(' + (k === 1 ? 3 : 2) + ')'); await p.waitForTimeout(150);
        if (k === 2 && await has(p, '#ops .card')) { await lay(p, tag + ' 看懂 3 國家', '#hw'); await p.click('#ops .card:nth-child(3)'); await p.waitForTimeout(150); }
        ok(await T(p, () => /你 的 第/.test(document.querySelector('.hq').textContent) && !!document.querySelector('#goN')), tag + ' 看懂 第 ' + (k + 1) + ' 句：選 了 沒有「你 的 句子」');
        await lay(p, tag + ' 看懂 ' + (k + 1) + ' 我的', '#hw'); if (k === 2) await shot(p, 'C_how_mine_' + sz);
        await p.click('#goN'); await p.waitForTimeout(200); }
      ok(await T(p, () => document.querySelectorAll('.lines3 .tgt').length === 3 && localStorage.getItem('drhow_seen') === '1' && !!document.querySelector('#goW')), tag + ' 看懂 短文 最後 沒有 整篇 三句／沒有 記 看過 了');
      await lay(p, tag + ' 看懂 整篇', '#hw'); await shot(p, 'C_how_all_' + sz);
      const pre = await T(p, () => JSON.parse(localStorage.getItem('drpre')));
      await p.click('#goW'); await p.waitForURL(/write\.html/, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(500);
      /* ✍️ 寫：剛剛 選 的 直接 帶 過來 */
      await shot(p, 'C_write_arrive_' + sz);
      ok(await T(p, pre => DRW.ST.nm === pre.nm && DRW.ST.j && DRW.ST.j.en === pre.j, pre), tag + ' 看懂 短文 選 的 沒有 帶 到 寫 短文');
      ok(await T(p, () => /🙋 一人 一台 平板/.test(document.querySelector('#mdc').textContent) && /40201/.test(document.querySelector('#mdc').textContent) && /重點/.test(document.querySelector('#why').textContent)), tag + ' 寫 短文 上面 沒有「🙋 一人 一台 平板・號碼」或 🎯 重點');
      await pickAll(p, tag, 'Zoe', 'engineer'); await lay(p, tag + ' ✍️ 選好', 'body'); await shot(p, 'C_write_pick_' + sz);
      await p.click('#goType', { force: true }); await p.waitForTimeout(300); ok(await T(p, () => document.querySelector('#type').classList.contains('on')), tag + ' 沒有 到 打字（不用 密碼 就 要 能 打）');
      await lay(p, tag + ' ⌨️ 打字', 'body'); if (s1shot) await shot(p, 'C_write_type_' + sz);
      /* 做 一半 自動 存：打完 第 1 句 ➜ 重新 整理 ➜ 接著 第 2 句 */
      await typeK(p, tag, 0); await p.waitForFunction(() => document.querySelector('#rec').classList.contains('on'), null, { timeout: 12000 }).catch(() => {}); await p.waitForTimeout(200); await p.reload(); await p.waitForTimeout(600);
      ok(await T(p, () => document.querySelector('#rec').classList.contains('on') && DRW.rec.i === 0), tag + ' 做 一半（打完 第 1 句）重新 整理 沒有 接著 錄 第 1 句');
      await recK(p, tag, 0, 'C_rec_' + sz); await typeK(p, tag, 1); await p.waitForTimeout(200); await p.reload(); await p.waitForTimeout(600);
      ok(await T(p, () => document.querySelector('#rec').classList.contains('on') && DRW.rec.i === 1 && DRW.rec.best[0] && DRW.rec.best[0].tot === 88), tag + ' 做 一半（打完 第 2 句）重新 整理 沒有 接著 錄 第 2 句／第 1 句 的 分數 不見');
      await recK(p, tag, 1); await typeRec(p, tag, 2);
      const sc = await T(p, () => ({ ty: DRW.ST.ty, sp: DRW.ST.sp, sc: DRW.ST.score }));
      ok(sc.sp === 88 && sc.sc === Math.round((sc.ty + 88) / 2), tag + ' 分數 不是 打字＋錄音 平均：' + JSON.stringify(sc));
      await T(p, () => DRW.fxGo()); await p.waitForTimeout(900);
      ok(await T(p, () => !!document.querySelector('#bOut') && !document.querySelector('#bTwo') && /作品牆/.test(document.querySelector('#bOut').textContent)), tag + ' 最後 沒有〔🖼 …作品牆〕（一人 不 應該 有 換 第二位）');
      ok(await one(p, '#sbar button.pri') === 1, tag + ' 最後 一頁 發亮 的 大 按鈕 不是 一顆'); await lay(p, tag + ' 🪄 特效 頁', '#sbar'); await shot(p, 'C_write_fx_' + sz);
      ok(await T(p, () => !!localStorage.getItem('drst:40201') && localStorage.getItem('drstn:40201') === '1' && !localStorage.getItem('drrun')), tag + ' 送出 以後 沒有 記「寫完 了」或 還 留著 做 一半 的 紀錄');
      await p.waitForTimeout(300); const d = (((db.rooms || {})['9402'] || {}).drd || {})['40201']; const dv = d ? d[Object.keys(d)[0]] : null;
      ok(dv && dv.s && dv.s.length === 3 && dv.md === 1 && dv.sp === 88 && dv.sps && dv.sps[0][0] === 88, tag + ' 作品 沒有 存到 老師 看得到 的 地方：' + JSON.stringify(dv).slice(0, 200));
      const q = await T(p, () => { try { return (JSON.parse(localStorage.getItem('score_q') || '[]') || []).map(r => r.set + '|' + r.id + '|' + r.lv); } catch (e) { return []; } });
      ok(q.some(x => /^g4gm_dr-st\|40201\|1$/.test(x)) && q.some(x => /^g4gm_dr-sp\|40201\|1$/.test(x)), tag + ' 成績 沒有 排 進 佇列（dr-st、dr-sp，不用 密碼 lv 1）：' + q.join(' '));
      /* 回 地圖：🎉 解鎖 ➜ 🏅 背 */
      await p.click('#bOut'); await p.waitForURL(/wall\.html/, { timeout: 8000 }).catch(() => {}); await p.waitForFunction(() => document.querySelector('#wldone.on'), null, { timeout: 6000 }).catch(() => {});
      ok(/wall\.html/.test(p.url()) && await T(p, () => !!document.querySelector('#wlmine') && !!document.querySelector('#wldone.on') && !!document.querySelector('#wlmine [data-fx="me"]')), tag + ' 寫完 沒有 到 🖼 作品牆／沒有 ⭐ 我 的 夢想 卡');
      await p.click('#wlout'); await p.waitForURL(/index\.html\?m=1/, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(700);
      ok(await has(p, '#drcheer') && await T(p, () => /做完 了/.test(document.querySelector('#drcheer').textContent) && /背/.test(document.querySelector('#drcheer').textContent)), tag + ' 回 地圖 沒有「✅ 做完 了 ➜ 🔓 下一個」');
      await lay(p, tag + ' 🎉 解鎖', '#drcheer'); if (s1shot) await shot(p, 'C_cheer_' + sz); await p.click('#drcno'); await p.waitForTimeout(200);
      ok(await T(p, () => document.querySelector('.mst[data-mk="st"]').classList.contains('dn') && /背/.test(document.querySelector('#drgo').textContent) && !!document.querySelector('#drsk')), tag + ' 地圖 沒有 換成「現在 做：背」＋〔下次 再 背〕');
      await lay(p, tag + ' 大廳 背', '#lobby'); await p.click('#drgo'); await p.waitForURL(/rc=1/, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(400);
      ok(await has(p, '#rcSt'), tag + ' 🏅 背 沒有〔開始 背〕'); await lay(p, tag + ' 🏅 背 開始', '#rcs'); await p.click('#rcSt'); await p.waitForTimeout(150);
      ok(await T(p, () => /❓/.test(document.querySelector('#rce').textContent) && !!document.querySelector('#rcs .rcph') && !!document.querySelector('#rcs .rcz').textContent.trim()), tag + ' 🏅 背：英文 沒有 藏起來／沒有 照片＋中文');
      await lay(p, tag + ' 🏅 背 錄', '#rcs'); if (s1shot) await shot(p, 'C_recite_' + sz);
      for (let k = 0; k < 3; k++) {
        ok(await T(p, () => { const b = document.querySelector('#rcs #rb'); return b.disabled && /先 聽 2 次/.test(b.textContent) && !!document.querySelector('#rhear') && /第 1 次/.test(document.querySelector('#rhear').textContent); }), tag + ' 🏅 背 第 ' + (k + 1) + ' 句：還 沒 聽 2 次 就 能 錄音');
        if (k === 0) { await lay(p, tag + ' 🏅 背 先聽', '#rcs'); if (s1shot) await shot(p, 'C_recite_hear_' + sz); }
        await p.click('#rhear'); await p.waitForFunction(() => { const h = document.querySelector('#rhear'); return h && !h.disabled && /第 2 次/.test(h.textContent); }, null, { timeout: 9000 }).catch(() => {});
        ok(await T(p, () => document.querySelector('#rcs #rb').disabled && document.querySelectorAll('#rhc i.ok').length === 1), tag + ' 🏅 背 第 ' + (k + 1) + ' 句：只 聽 1 次 就 能 錄音');
        await p.click('#rhear'); await p.waitForFunction(() => { const b = document.querySelector('#rcs #rb'); return b && !b.disabled && /開始 錄音/.test(b.textContent); }, null, { timeout: 9000 }).catch(() => {});
        ok(await T(p, () => /開始 錄音/.test(document.querySelector('#rcs #rb').textContent) && /❓/.test(document.querySelector('#rce').textContent) && !!document.querySelector('#rlis')), tag + ' 🏅 背 第 ' + (k + 1) + ' 句：聽 2 次 以後 沒有〔🎤 開始 錄音〕');
        await p.click('#rcs #rb'); await p.waitForTimeout(120); ok(await T(p, () => !!document.querySelector('#rcs .rsc .tot') && !/❓/.test(document.querySelector('#rce').textContent)), tag + ' 🏅 背 第 ' + (k + 1) + ' 句 沒有 分數／沒有 公布 英文'); await p.click('#rcs #rb'); await p.waitForTimeout(120); }
      ok(await has(p, '#rcOut') && await T(p, () => !!JSON.parse(localStorage.getItem('drrc:40201')).d1), tag + ' 🏅 背 完 沒有 記／沒有〔回 任務 地圖〕'); await lay(p, tag + ' 🏅 背 完', '#rcs');
      await p.click('#rcOut'); await p.waitForURL(/index\.html\?m=1/, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(700); if (await has(p, '#drcno')) await p.click('#drcno');
      ok(await T(p, () => /25 題/.test(document.querySelector('#drgo').textContent)), tag + ' 背 完 下一個 不是 🎮 25 題');
      await p.click('#drgo'); await p.waitForTimeout(900); ok(await T(p, () => { const l = document.querySelector('#lobby'); return !!document.querySelector('#dw133') || !l || !l.offsetParent || getComputedStyle(l).display === 'none'; }), tag + '〔現在 做：25 題〕沒有 開始（📖 職業 動畫 ➜ 25 題）');
      /* 25 題 做完（lesson 的 end()）＝ 記 一次＋〔🗺 回 任務 地圖〕*/
      await T(p, () => { try { window.end(); } catch (e) {} }); await p.waitForTimeout(400);
      ok(await T(p, () => !!localStorage.getItem('drx:40201')), tag + ' 25 題 做完 沒有 記'); ok(await T(p, () => !!document.getElementById('drback')), tag + ' 25 題 結束 頁 沒有〔🗺 回 任務 地圖〕');
      await p.goto(U + 'index.html?m=1'); await p.waitForTimeout(700); if (await has(p, '#drcno')) await p.click('#drcno');
      ok(await T(p, () => /第二篇/.test(document.querySelector('#drgo').textContent) && document.querySelector('.mst[data-mk="x25"]').classList.contains('dn')), tag + ' 25 題 以後 下一個 不是 🚀 第二篇');
      ok(await has(p, '#drmore'), tag + ' 寫完 短文 以後 沒有〔📦 其他 練習〕'); await lay(p, tag + ' 大廳 第二篇', '#lobby'); if (s1shot) await shot(p, 'C_lobby_adv_' + sz);
      await p.click('#drgo'); await p.waitForURL(/adv=1/, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(500);
      ok(await T(p, () => /第二篇/.test(document.querySelector('#advb').textContent)), tag + ' 🚀 第二篇 沒有 說明');
      await T(p, () => { DRW.ST.nm = DRW.ST.nm || 'Zoe'; DRW.ST.step = 1; paint(); }); if (await has(p, '.lkall')) { await p.click('.lkall'); await p.waitForTimeout(150); }
      ok(await T(p, () => { const o = JSON.parse(localStorage.getItem('drmy:40201')), c = [...document.querySelectorAll('#opt .card[data-j]')].filter(b => b.disabled); return c.length === 1 && DR.jobs[+c[0].getAttribute('data-j')].en === o.j; }), tag + ' 🚀 第二篇：寫過 的 職業 還 能 再 選');
      await p.close();
      /* 換 平板：這 台 沒有 紀錄 ➜ 從 老師 的 資料庫 知道 寫過 了（不 用 __DRCONF 才 會 問）*/
      await ctx.close(); }
    /* ── D 👥 兩人 一台 平板（＋前後測）── */
    { const ctx = await ctxOf(W, H, { conf: { 402: '2p' }, id: '40203', id2: '40204', fake: 76 }), tag = sz + ' D 兩人', db = ctx._db;
      const p = await pageOf(ctx, tag); await p.goto(U + 'index.html?m=1'); await p.waitForTimeout(600);
      ok(await T(p, () => { const on = document.querySelectorAll('#drmmode button.on'); return on.length === 1 && on[0].getAttribute('data-md') === '2' && document.querySelectorAll('#drmmode button.off').length === 1 && !!document.querySelector('#drswap'); }), tag + ' 第一百三十次：只 亮〔👥 兩人 一台 平板〕＋〔🔁 換 另 一位 同學 登入〕');
      ok(await T(p, () => !document.querySelector('#drmap [data-tm]') && document.querySelector('#drmmode button[data-md="1"]').classList.contains('off') && document.querySelector('#drmmode button[data-md="1"]').getAttribute('aria-disabled') === 'true'), tag + ' 學生 看得到 一人／兩人 的 選項（老師 決定，學生 不能 選）');
      ok(await T(p, () => [...document.querySelectorAll('#drmap .mst')].map(e => e.getAttribute('data-mk')).join() === 'pre,how,st,wl,rc,x25,post,adv'), tag + ' 開 了 前後測 的 班，地圖 沒有 前測／後測');
      ok(await T(p, () => /前測/.test(document.querySelector('#drgo').textContent)), tag + ' 第一個 任務 不是 📝 前測＋問卷');
      await lay(p, tag + ' 大廳 地圖', '#lobby'); await shot(p, 'D_lobby_map_' + sz);
      await p.click('#drgo'); await p.waitForURL(/test\.html\?f=pre.*ids=40203/, { timeout: 8000 }).catch(() => {}); ok(/test\.html\?f=pre&g=4&back=2&ids=40203/.test(p.url()), tag + ' 前測 網址 不對：' + p.url().split('/').pop());
      await p.waitForTimeout(400); ok(await T(p, () => !document.getElementById('drlock')), tag + ' 開 了 的 班 打不開 前測');
      /* 當作 前測 做完、看過 🎬 */
      await T(p, () => { localStorage.setItem('drt:pre:40203', '1'); localStorage.setItem('drhow_seen', '1'); });
      await p.goto(U + 'index.html?m=1'); await p.waitForTimeout(600); if (await has(p, '#drcno')) await p.click('#drcno');
      ok(await T(p, () => /寫 我 的 夢想 短文/.test(document.querySelector('#drgo').textContent) && /第一位 寫完 ➜ 換 第二位/.test(document.querySelector('.mgo').textContent)), tag + ' 寫 短文 那 一步 沒有 寫「第一位 寫完 ➜ 換 第二位」');
      await p.click('#drgo'); await p.waitForURL(/write\.html/, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(500);
      ok(await T(p, () => /👥 兩人 一台 平板・第 1 位 40203/.test(document.querySelector('#mdc').textContent)), tag + ' 上面 沒有「👥 兩人 一台 平板・第 1 位 40203」');
      await pickAll(p, tag, 'Ken', 'doctor'); await p.click('#goType', { force: true }); await p.waitForTimeout(300); await typeRec(p, tag, 0);
      await T(p, () => DRW.fxGo()); await p.waitForTimeout(700);
      ok(await T(p, () => !!document.querySelector('#bTwo') && !document.querySelector('#bOut') && /換 第二位 同學/.test(document.querySelector('#bTwo').textContent)), tag + ' 第一位 寫完 沒有〔👥 換 第二位 同學〕');
      await lay(p, tag + ' 🪄 第一位 完', '#sbar'); await shot(p, 'D_first_done_' + sz);
      await p.click('#bTwo'); await p.waitForTimeout(300);
      ok(await T(p, () => document.querySelector('#hand').classList.contains('on') && /40203/.test(document.querySelector('#hand').textContent) && /第二位/.test(document.querySelector('#hLog').textContent) && !document.querySelector('#show').classList.contains('on')), tag + ' 沒有「換 第二位 同學」那 一頁');
      ok(await T(p, () => { try { return !JSON.parse(localStorage.getItem('score_last') || 'null'); } catch (e) { return true; } }), tag + ' 換 第二位：第一位 沒有 登出');
      ok(await one(p, '#hand .bigb') === 1, tag + ' 換 人 頁 的 大 按鈕 不是 一顆'); await lay(p, tag + ' 👥 換 人', '#hand'); await shot(p, 'D_handoff_' + sz);
      await p.click('#hLog'); await p.waitForTimeout(400);
      ok(await T(p, () => document.querySelector('#pick').classList.contains('on') && /第 2 位 40204/.test(document.querySelector('#mdc').textContent) && !DRW.ST.nm && !DRW.ST.j), tag + ' 第二位 登入 以後 不是 空白 的 新 短文（第 2 位 40204）');
      await pickAll(p, tag, 'Amy', 'cook'); await p.click('#goType', { force: true }); await p.waitForTimeout(300); await typeRec(p, tag, 0);
      await T(p, () => DRW.fxGo()); await p.waitForTimeout(700);
      ok(await T(p, () => !!document.querySelector('#bOut') && !document.querySelector('#bTwo')), tag + ' 第二位 寫完 還 叫 人 換 第三位');
      await p.waitForTimeout(300); const D = ((db.rooms || {})['9402'] || {}).drd || {}, a = D['40203'] && D['40203'][Object.keys(D['40203'])[0]], c = D['40204'] && D['40204'][Object.keys(D['40204'])[0]];
      ok(a && c && a.md === 2 && c.md === 2 && /doctor/.test(a.s[1]) && /cook/.test(c.s[1]) && /Ken/.test(a.s[0]) && /Amy/.test(c.s[0]), tag + ' 兩個 人 的 短文 沒有 各 存 各 的');
      const q = await T(p, () => { try { return (JSON.parse(localStorage.getItem('score_q') || '[]') || []).map(r => r.set + '|' + r.id); } catch (e) { return []; } });
      ok(q.indexOf('g4gm_dr-st|40203') >= 0 && q.indexOf('g4gm_dr-st|40204') >= 0 && q.indexOf('g4gm_dr-sp|40204') >= 0, tag + ' 成績 沒有 各 算 各 的：' + q.join(' '));
      /* 回 地圖（第二位 登入 中）：第二位 的 進度；〔換 另 一位〕*/
      await p.click('#bOut'); await p.waitForURL(/wall\.html/, { timeout: 8000 }).catch(() => {}); await p.waitForFunction(() => document.querySelector('.wlheart'), null, { timeout: 6000 }).catch(() => {});
      if (process.env.DBGW) console.log(p.url(), await T(p, () => document.body.textContent.replace(/\s+/g, ' ').slice(0, 300)), JSON.stringify(((db.rooms || {})['9402'] || {}).drd || {}).slice(0, 200));
      ok(await T(p, () => (document.querySelector('#wlcnt') || {}).textContent === '0／1' && document.querySelectorAll('.wlcard').length === 1 && !/4020\d/.test(document.querySelector('#wlw').textContent)), tag + ' 第二位 的 作品牆 沒有 第一位 的 作品（要 給 1 個 ❤）'); await p.click('.wlheart'); await p.waitForTimeout(150);
      ok(/wall\.html/.test(p.url()) && await T(p, () => !!document.querySelector('#wlmine') && !!document.querySelector('#wldone.on') && !!document.querySelector('#wlmine [data-fx="me"]')), tag + ' 寫完 沒有 到 🖼 作品牆／沒有 ⭐ 我 的 夢想 卡');
      await p.click('#wlout'); await p.waitForURL(/index\.html\?m=1/, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(700); if (await has(p, '#drcno')) await p.click('#drcno');
      if (process.env.DBGW) console.log(p.url(), await T(p, () => [typeof DRG, !!document.querySelector('.mst[data-mk="st"]'), document.body.textContent.replace(/\s+/g, ' ').slice(0, 200)]));
      ok(await T(p, () => DRG.state().id === '40204' && document.querySelector('.mst[data-mk="st"]').classList.contains('dn')), tag + ' 回 地圖 不是 第二位（40204）的 進度');
      await p.click('#drswap'); await p.waitForTimeout(400); ok(await T(p, () => { try { return !JSON.parse(localStorage.getItem('score_id_g4') || 'null'); } catch (e) { return true; } }), tag + '〔🔁 換 另 一位 同學 登入〕沒有 登出');
      await p.close(); await ctx.close(); }
    /* ── E 不能 錄音 的 平板 ── */
    { const ctx = await ctxOf(W, H, { conf: { 304: '1' }, id: '30405', norec: 1 }), tag = sz + ' E 不能錄音（三年級）';
      const p = await pageOf(ctx, tag); await p.goto(U + 'g3/index.html?m=1'); await p.waitForTimeout(600);
      ok(await T(p, () => /看懂 短文/.test(document.querySelector('#drgo').textContent)), tag + ' 三年級 大廳 沒有 任務 地圖'); await lay(p, tag + ' 大廳', '#lobby');
      await T(p, () => localStorage.setItem('drhow_seen', '1')); await p.goto(U + 'write.html?g=3'); await p.waitForTimeout(500);
      await pickAll(p, tag, 'Leo', 'pilot'); await p.click('#goType', { force: true }); await p.waitForTimeout(300); await typeK(p, tag, 0);
      await p.waitForFunction(() => document.querySelector('#rec').classList.contains('on'), null, { timeout: 12000 }).catch(() => {});
      ok(await T(p, () => /不能 錄音/.test(document.querySelector('#rec').textContent) && !!document.querySelector('#rec #rb')), tag + ' 不能 錄音 的 平板 沒有 說明＋〔繼續〕'); await lay(p, tag + ' 🎤 不能 錄', '#rec');
      await p.click('#rec #rb'); await typeRec(p, tag, 1, '', 1);
      ok(await T(p, () => document.querySelector('#show').classList.contains('on') && DRW.ST.sp == null && DRW.ST.score === DRW.ST.ty && !!localStorage.getItem('drst:30405')), tag + ' 不能 錄音 ＝ 應該 只 算 打字、照樣 送出');
      await p.goto(U + 'g3/index.html?m=1'); await p.waitForTimeout(700); if (await has(p, '#drcno')) await p.click('#drcno');
      ok(await T(p, () => /作品牆/.test(document.querySelector('#drgo').textContent)), tag + ' 三年級 回 地圖 下一個 任務 不是 🖼 作品牆');
      await p.close(); await ctx.close(); }
    /* ── F 老師 專區 ── */
    { const t0 = Date.now(), db = { rooms: { 9000: { dropen: { 406: '1' } }, 9402: { drd: { 40207: { a1: { t: t0, g: 4, nm: 'Zoe', j: 'engineer', ty: 92, sp: 81, n: 1, md: 2, s: ['I’m Zoe.', 'I want to be an engineer.', 'I want to build robots in the lab in Japan.'], sps: [[80, 82, 70], [81, 83, 66], [82, 84, 60]], miss: [0, 1, 0] } } }, drt: { 40207: { pre: { tot: 40 }, post: { tot: 75 } }, 40209: { pre: { tot: 55 } } }, drx: { 40207: t0 }, dra: { 40207: { 0: { a: 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=', s: 80 } } } } } };
      const ctx = await ctxOf(W, H, { tch: 1, db }), tag = sz + ' F 老師專區';
      const p = await pageOf(ctx, tag); await p.goto(U + 'teacher.html'); await p.waitForTimeout(700);
      ok(await T(p, () => document.querySelectorAll('#op button[data-m]').length === 8 * 3 && document.querySelectorAll('#op button[data-p]').length === 8), tag + ' 不是 8 個 班 ✕（不開／一人 一台／兩人 一台）＋前後測');
      ok(await T(p, () => /一人 一台/.test(document.querySelector('#op').textContent) && /兩人 一台/.test(document.querySelector('#op').textContent) && !/一組/.test(document.body.innerText)), tag + ' 按鈕 的 字 不是「一人 一台／兩人 一台」');
      ok(await T(p, () => document.querySelector('#op button[data-c="406"][data-m="1"]').classList.contains('on') && document.querySelector('#op button[data-c="402"][data-m="0"]').classList.contains('on')), tag + ' 沒有 讀到 現在 的 設定（406 一人、402 不開）');
      await lay(p, tag, 'body'); await shot(p, 'F_teacher_' + sz);
      await p.click('#op button[data-c="402"][data-m="2"]'); await p.waitForTimeout(300); ok(db.rooms[9000].dropen[402] === '2', tag + ' 按〔兩人 一台〕沒有 存：' + JSON.stringify(db.rooms[9000].dropen));
      ok(await T(p, () => /✅ 402/.test(document.querySelector('#opst').textContent) && /兩人 一台 平板/.test(document.querySelector('#opst').textContent)), tag + ' 存 好 沒有 告訴 老師');
      await p.click('#op button[data-c="402"][data-p]'); await p.waitForTimeout(300); ok(db.rooms[9000].dropen[402] === '2p', tag + ' 按〔前後測〕沒有 存 2p');
      await p.click('#op button[data-c="402"][data-m="1"]'); await p.waitForTimeout(300); ok(db.rooms[9000].dropen[402] === '1p', tag + ' 換 一人 一台 以後 前後測 的 設定 不見 了');
      await p.click('#op button[data-c="406"][data-m="0"]'); await p.waitForTimeout(300); ok(db.rooms[9000].dropen[406] === undefined, tag + ' 按〔不 開〕沒有 關');
      ok(await T(p, () => document.querySelectorAll('#qr .qc svg').length === 2 && /dream\/index\.html\?m=1$/.test(document.querySelectorAll('#qr .u')[0].textContent) && /dream\/g3\/index\.html\?m=1$/.test(document.querySelectorAll('#qr .u')[1].textContent) && document.querySelectorAll('#qr button[data-u]').length === 2), tag + ' QR＋一鍵 複製 不是 兩個（四年級、三年級）');
      await p.click('#cls button[data-cls="402"]'); await p.waitForTimeout(400);
      ok(await T(p, () => document.querySelectorAll('#grid .seat').length === 30 && /92/.test(document.querySelector('.seat[data-id="40207"]').textContent) && /81/.test(document.querySelector('.seat[data-id="40207"]').textContent) && /40 ➜ 75/.test(document.querySelector('.seat[data-id="40207"]').textContent) && /25 題/.test(document.querySelector('.seat[data-id="40207"]').textContent)), tag + ' 402 班 的 格子 沒有 打字／錄音／前後測／25 題');
      ok(await T(p, () => /40 ➜ 75/.test(document.querySelector('#kp').textContent) && /進步 35/.test(document.querySelector('#kp').textContent)), tag + ' 沒有 前測 ➜ 後測 平均');
      await lay(p, tag + ' 班級', 'body'); await shot(p, 'F_teacher_class_' + sz);
      await p.click('.seat[data-id="40207"]'); await p.waitForTimeout(400);
      ok(await T(p, () => document.querySelector('#ov').classList.contains('on') && /I want to be an engineer\./.test(document.querySelector('#dd').textContent) && /兩人 一台/.test(document.querySelector('#dd').textContent) && !document.querySelector('#dd .play[data-au="0"]').disabled && document.querySelector('#dd .play[data-au="1"]').disabled), tag + ' 點 一格 沒有 作品／分數／▶ 錄音');
      await lay(p, tag + ' 作品', '#ov'); if (s1shot) await shot(p, 'F_teacher_detail_' + sz);
      /* 老師 的 大廳：〔👩‍🏫 老師 專區〕＋試 一人／兩人 */
      await p.goto(U + 'index.html'); await p.waitForTimeout(600); ok(await T(p, () => !!document.querySelector('#drmap .mtc a[href*="teacher.html"]') && document.querySelectorAll('#drmap [data-tm]').length === 2), tag + ' 老師 的 大廳 沒有〔👩‍🏫 老師 專區〕'); await lay(p, tag + ' 老師 大廳', '#drmap'); if (s1shot) await shot(p, 'F_teacher_lobby_' + sz);
      await p.close(); await ctx.close();
      /* 不是 老師 的 電腦 ＝ 打不開 */
      const c2 = await ctxOf(W, H, {}), p2 = await pageOf(c2, tag); await p2.goto(U + 'teacher.html'); await p2.waitForTimeout(300); ok(await T(p2, () => !!document.querySelector('.lockp') && !document.querySelector('#op button')), tag + ' 學生 的 平板 打得開 老師 專區'); await c2.close(); }
  }
  /* ── G 換 平板：這 台 沒有 紀錄 ➜ 問 老師 的 資料庫（真的 走 fetch，不 用 __DRCONF）── */
  { const db = { rooms: { 9000: { dropen: { 410: '2' } }, 9410: { drd: { 41012: { a1: { t: 1 }, a2: { t: 2 } } }, drx: { 41012: 5 } } } };
    const ctx = await ctxOf(1180, 820, { id: '41012', db }), tag = 'G 換平板', p = await pageOf(ctx, tag); await p.addInitScript(() => { window.__DRNOW = Date.UTC(2026, 11, 16, 2, 0); });   /* 第一百三十一次：固定 成 上課 時間（星期三 10:00），不然 週末 跑 量測 會 變 一人 一台 */ await p.goto(U + 'index.html?m=1');
    await p.waitForFunction(() => document.querySelector('#drchip') && localStorage.getItem('drx:41012') && document.querySelector('.mst[data-mk="x25"].dn'), null, { timeout: 9000 }).catch(() => {});
    ok(await T(p, () => /兩人 一台 平板/.test((document.querySelector('#drmmode button.on') || {}).textContent || '')), tag + ' 沒有 從 資料庫 讀到 這 一班 開 了（兩人 一台）');
    ok(await T(p, () => localStorage.getItem('drstn:41012') === '2' && !!localStorage.getItem('drx:41012') && !!document.querySelector('.mst[data-mk="st"].dn') && !!document.querySelector('.mst[data-mk="x25"].dn') && /作品牆/.test(document.querySelector('#drgo').textContent)), tag + ' 換 平板 沒有 從 資料庫 知道 已經 寫 了 兩篇＋25 題');
    await ctx.close(); }
  /* ── H ⚡ 現場任務 大螢幕 的〔🌟 我 的 夢想〕資料夾（live/_cr_host.js）：這 一班 開／關＋一人 一台／兩人 一台＋QR ── */
  for (const cls of ['402', '304']) { const db = { rooms: { 9000: { dropen: { 402: '1p' } } } }, ctx = await ctxOf(1920, 1080, { tch: 1, db }), tag = 'H 現場任務 ' + cls, p = await pageOf(ctx, tag);
    await p.goto('http://localhost:' + PORT + '/live/host.html'); await p.waitForTimeout(500);
    const r0 = await T(p, c => { H.cls = c; const M = fdM().map(x => x[0]); document.body.innerHTML = '<div id="hx" style="position:relative;z-index:99999;background:#0B1024;padding:20px">' + fdPanel('d', '') + '</div>'; return { m: M, n: fdCount('d'), t: fdTitle('d') }; }, cls);
    ok(r0.m.indexOf('d') >= 0 && r0.n === 1 && /我 的 夢想/.test(r0.t), tag + ' 沒有〔🌟 我 的 夢想〕資料夾'); ok((r0.m.indexOf('r') >= 0) === (cls[0] === '4'), tag + ' Review 2 資料夾 被 改 到 了');
    await p.waitForTimeout(400);
    ok(await T(p, c => new RegExp(c + ' 班 現在：' + (c === '402' ? '✅ 開 了：🙋 一人 一台 平板＋📝 前後測' : '🔒 還沒 開')).test(document.querySelector('#drost').textContent), cls), tag + ' 沒有 顯示 這 一班 現在 開／關：' + await T(p, () => document.querySelector('#drost').textContent));
    ok(await T(p, () => document.querySelectorAll('[data-dro]').length === 3 && /開（一人 一台 平板）/.test(document.querySelector('[data-dro="1"]').textContent) && /開（兩人 一台 平板）/.test(document.querySelector('[data-dro="2"]').textContent) && /關/.test(document.querySelector('[data-dro="0"]').textContent) && !/一組/.test(document.querySelector('#hx').innerText)), tag + ' 三顆 按鈕 的 字 不對');
    ok(await T(p, c => !!document.querySelector('#hx .rdq svg') && new RegExp('dream/' + (c[0] === '3' ? 'g3/' : '') + 'index\\.html\\?m=1$').test(document.querySelector('#hx .rdq small').textContent) && !!document.querySelector('#hx a[href="../dream/teacher.html"]'), cls), tag + ' QR／網址／老師 專區 不對');
    await p.click('[data-dro="2"]'); await p.waitForTimeout(300); ok(db.rooms[9000].dropen[cls] === (cls === '402' ? '2p' : '2') && await T(p, () => /兩人 一台 平板/.test(document.querySelector('#drost').textContent) && document.querySelector('[data-dro="2"]').classList.contains('on')), tag + ' 按〔開（兩人 一台 平板）〕沒有 存：' + JSON.stringify(db.rooms[9000].dropen));
    await p.click('[data-dro="1"]'); await p.waitForTimeout(300); ok(db.rooms[9000].dropen[cls] === (cls === '402' ? '1p' : '1'), tag + ' 按〔開（一人 一台 平板）〕沒有 存');
    await p.click('[data-dro="0"]'); await p.waitForTimeout(300); ok(db.rooms[9000].dropen[cls] === undefined && await T(p, () => /還沒 開/.test(document.querySelector('#drost').textContent)), tag + ' 按〔關〕沒有 關');
    await lay(p, tag, '#hx'); await shot(p, 'H_live_folder_' + cls); await ctx.close(); }
  await b.close(); srv.close();
  F.forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 我 的 夢想 第一百二十四次 量測 ' + n + ' 項，' + F.length + ' 個 失敗');
  process.exit(F.length ? 1 : 0);
})();
