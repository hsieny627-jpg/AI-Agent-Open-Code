/* dream/_verify_133.js — 2026-12-19 第一百三十三次 量測（只 印 失敗＋一行 總結；Firebase ＝ 假 的、成績 伺服器 擋掉）
 * A 老師 電腦（登入 過 老師看板）＋登入 學生 號碼 ＝ 跟 學生 一模一樣：大廳 沒有〔老師 專區〕〔試：…〕、其他 按鈕 都 藏、只 有 地圖＋一顆 大 按鈕；
 *   老師 電腦 沒 登入 ＝ 老師 的 樣子（老師 專區 看得到）。
 * B 開 了 前後測 的 班、還 沒 做 前測：直接 打開 write.html／how.html ＝ 自動 回 任務 地圖（地圖 第一個 任務 ＝ 📝 前測＋問卷）。
 * C 每 一頁 沒有「戰神之路」入口。D 🏅 背：聽 的 按鈕 在 iPad 橫 的 第一個 畫面 裡（不用 往 下 滑）。 */
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), PORT = 8795, U = 'http://localhost:' + PORT + '/dream/', SHOT = process.env.SHOT || '';
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.css$/.test(f) ? 'text/css' : /\.jpg$/.test(f) ? 'image/jpeg' : /\.mp3$/.test(f) ? 'audio/mpeg' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
(async () => {
  await new Promise(r => srv.listen(PORT, r)); const b = await chromium.launch();
  async function ctxOf(W, H, o) { const ctx = await b.newContext({ viewport: { width: W, height: H } });
    await ctx.route('**/*', r => { const u = r.request().url(); if (/firebasedatabase\.app/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: 'null' }); return /googleapis|gstatic|script\.google|googleusercontent/.test(u) ? r.abort() : r.continue(); });
    await ctx.addInitScript(o => { window.__DRFAST = 1; window.__NOFAIR = 1; window.__DRFAKEREC = 88; if (o.conf) window.__DRCONF = o.conf; if (o.stu) window.__DRSTU = 1;
      try { if (!localStorage.getItem('v133')) { localStorage.setItem('v133', '1'); if (o.tpc) localStorage.setItem('t25ok', String(Date.now() + 864e5)); if (o.id) ['score_last', 'score_id_g3', 'score_id_g4'].forEach(k => localStorage.setItem(k, JSON.stringify(o.id))); (o.ls || []).forEach(x => localStorage.setItem(x[0], x[1])); }
        var cur = JSON.parse(localStorage.getItem('score_last') || 'null'); if (cur) sessionStorage.setItem('sc_ok', String(cur)); } catch (e) {} }, o);
    return ctx; }
  const shot = async (p, nm) => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.screenshot({ path: path.join(SHOT, nm + '.png') }); } };
  const vis = (p, q) => p.evaluate(q => [].filter.call(document.querySelectorAll(q), e => { const r = e.getBoundingClientRect(); return !!e.offsetParent && r.width > 2 && r.height > 2; }).length, q);
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) { const sz = W + 'x' + H;
    /* A1 老師 電腦＋學生 號碼（這 一班 老師 已經 開：一人 一台＋前後測）*/
    { const ctx = await ctxOf(W, H, { tpc: 1, id: '40201', conf: { 402: '1p' } }), p = await ctx.newPage(), tag = sz + ' A 老師電腦＋學生號碼'; const er = []; p.on('pageerror', e => er.push(e.message));
      await p.goto(U + 'index.html'); await p.waitForTimeout(900);
      ok(await p.evaluate(() => !DRG.tch() && DRG.tpc()), tag + ' 還 被 當成 老師');
      ok(await vis(p, '#drmap .mtc') === 0 && await p.evaluate(() => !/老師 專區|試：/.test(document.getElementById('drmap').textContent)), tag + ' 大廳 還 看得到〔老師 專區〕〔試：…〕');
      ok(await vis(p, '#lobby > .big') === 0 && await vis(p, '#drmore') === 0, tag + ' 大廳 還 看得到 要 藏 的 其他 按鈕');
      ok(await vis(p, '#drmmode button.on') === 1 && await vis(p, '#drgo') === 1 && await p.evaluate(() => /前測/.test(document.getElementById('drgo').textContent) && /重點/.test(document.querySelector('.mwhy').textContent) && /下一步/.test(document.querySelector('.mwhy').textContent)), tag + ' 大廳 不是「老師 決定 的 那 一顆 亮＋地圖＋現在 做：前測＋🎯 重點＋➡ 下一步」');
      ok(await vis(p, '[data-rpg]') === 0, tag + ' 大廳 看得到「戰神之路」入口'); await shot(p, 'A_tpc_student_lobby_' + sz);
      /* B 還 沒 做 前測 直接 打開 寫 短文／看懂 短文 ➜ 回 任務 地圖 */
      for (const f of ['write.html?g=4', 'how.html?g=4', 'write.html?g=4&rc=1']) { await p.goto(U + f); await p.waitForURL(/index\.html\?m=1/, { timeout: 6000 }).catch(() => {}); ok(/index\.html\?m=1/.test(p.url()), tag + ' 沒 做 前測 直接 開 ' + f + ' 沒有 回 任務 地圖：' + p.url().split('/').pop()); }
      /* 前測 做完 ➜ 寫 短文 打得開、沒有 老師 的 東西、沒有 戰神之路 */
      await p.evaluate(() => { localStorage.setItem('drt:pre:40201', '1'); localStorage.setItem('drhow_seen', '1'); });
      await p.goto(U + 'write.html?g=4'); await p.waitForTimeout(700);
      ok(/write\.html/.test(p.url()) && await p.evaluate(() => !document.getElementById('drlock') && /回 地圖/.test(document.getElementById('home').textContent) && /40201/.test(document.getElementById('mdc').textContent)), tag + ' 前測 做完 寫 短文 打不開／不是 學生 的 樣子');
      ok(await vis(p, '[data-rpg]') === 0, tag + ' 寫 短文 看得到「戰神之路」入口'); await shot(p, 'A_tpc_student_write_' + sz);
      ok(!er.length, tag + ' 程式 錯誤：' + er.join('|').slice(0, 200)); await ctx.close(); }
    /* A2 老師 電腦＋學生 號碼，那 一班 還 沒 開 ＝ 用「試」的 設定（一人、沒有 前後測），也 是 學生 的 樣子 */
    { const ctx = await ctxOf(W, H, { tpc: 1, id: '40201', conf: {} }), p = await ctx.newPage(), tag = sz + ' A2 老師電腦＋學生號碼（班 沒 開）';
      await p.goto(U + 'index.html'); await p.waitForTimeout(900);
      ok(await p.evaluate(() => { var S = DRG.state(); return !S.t && S.op && S.op.trial === 1 && S.op.m === 1 && !S.op.pp; }), tag + ' 沒有 用「試」的 設定');
      ok(await vis(p, '#drmap .mtc') === 0 && await vis(p, '#drgo') === 1 && await p.evaluate(() => /看懂 短文/.test(document.getElementById('drgo').textContent)), tag + ' 大廳 不是 學生 的 樣子（第一個 任務 ＝ 看懂 短文）');
      await p.goto(U + 'write.html?g=4'); await p.waitForTimeout(600); ok(await p.evaluate(() => !document.getElementById('drlock') && !!document.getElementById('goHow')), tag + ' 沒 看過 🎬 直接 開 寫 短文 ＝ 應該 先 叫 去 看'); await ctx.close(); }
    /* A3 老師 電腦 沒 登入 ＝ 老師 的 樣子 */
    { const ctx = await ctxOf(W, H, { tpc: 1, conf: {} }), p = await ctx.newPage(), tag = sz + ' A3 老師電腦 沒 登入';
      await p.goto(U + 'index.html'); await p.waitForTimeout(900); ok(await p.evaluate(() => DRG.tch()) && await vis(p, '#drmap .mtc a') === 1, tag + ' 沒有〔老師 專區〕'); await ctx.close(); }
    /* B2 真的 學生（不是 老師 電腦）、開 了 前後測、沒 做 前測 */
    { const ctx = await ctxOf(W, H, { stu: 1, id: '40203', conf: { 402: '2p' } }), p = await ctx.newPage(), tag = sz + ' B 學生 沒 做 前測';
      await p.goto(U + 'write.html?g=4'); await p.waitForURL(/index\.html\?m=1/, { timeout: 6000 }).catch(() => {}); ok(/index\.html\?m=1/.test(p.url()), tag + ' 直接 開 寫 短文 沒有 回 任務 地圖');
      await p.waitForTimeout(700); ok(await p.evaluate(() => /前測/.test((document.getElementById('drgo') || {}).textContent || '')), tag + ' 地圖 第一個 任務 不是 前測＋問卷');
      await p.goto(U + 'test.html?f=pre&g=4&back=2&ids=40203'); await p.waitForTimeout(600); ok(/test\.html/.test(p.url()) && await p.evaluate(() => !document.getElementById('drlock')), tag + ' 前測 打不開'); ok(await vis(p, '[data-rpg]') === 0, tag + ' 前測 看得到「戰神之路」入口'); await ctx.close(); }
    /* D 🏅 背：先 聽 2 次 的 按鈕 不用 往 下 滑 */
    { const ctx = await ctxOf(W, H, { stu: 1, id: '40205', conf: { 402: '1' }, ls: [['drhow_seen', '1'], ['drst:40205', '1'], ['drstn:40205', '1'], ['drmy:40205', JSON.stringify({ t: 1, g: 4, nm: 'Leo', j: 'singer', p: 0, c: 'Japan', ty: 90, sp: 88, n: 1, md: 1 })]] }), p = await ctx.newPage(), tag = sz + ' D 背';
      await p.goto(U + 'write.html?g=4&rc=1'); await p.waitForTimeout(600); await p.click('#rcSt', { force: true }).catch(() => ok(0, tag + ' 沒有〔開始 背〕')); await p.waitForTimeout(200);
      const r = await p.evaluate(() => { var h = document.getElementById('rhear'), b = document.getElementById('rb'); if (!h || !b) return null; var a = h.getBoundingClientRect(), c = b.getBoundingClientRect(); return { hb: Math.round(a.bottom), bb: Math.round(c.bottom), H: innerHeight, dis: b.disabled, over: a.right > innerWidth + 1 || c.right > innerWidth + 1 }; });
      ok(r && r.dis && r.hb <= r.H + 1 && !r.over, tag + '〔🔊 聽 第 1 次〕不在 第一個 畫面 裡：' + JSON.stringify(r)); await shot(p, 'D_recite_hear_' + sz);
      await p.click('#rhear', { force: true }); await p.waitForFunction(() => /第 2 次/.test((document.getElementById('rhear') || {}).textContent || ''), null, { timeout: 5000 }).catch(() => {}); await p.click('#rhear', { force: true });
      await p.waitForFunction(() => /開始 錄音/.test((document.getElementById('rb') || {}).textContent || ''), null, { timeout: 5000 }).catch(() => {}); ok(await p.evaluate(() => { var b = document.getElementById('rb'); return !b.disabled && /開始 錄音/.test(b.textContent) && b.getBoundingClientRect().bottom <= innerHeight + 1; }), tag + ' 聽 2 次 以後〔🎤 開始 錄音〕沒 亮／不在 畫面 裡'); await shot(p, 'D_recite_rec_' + sz);
      await ctx.close(); } }
  /* C 夢想 給 學生 的 每 一頁 都 有 藏 戰神之路 的 規則 */
  ['index.html', 'g3/index.html', 'write.html', 'how.html', 'test.html'].forEach(f => ok(/id="drnorpg">\[data-rpg\],\.scH,\.shgo\{display:none!important\}/.test(fs.readFileSync(path.join(__dirname, f), 'utf8')), f + ' 沒有 藏「戰神之路」入口'));
  console.log((bad ? '❌' : '✅') + ' 我 的 夢想 第一百三十三次（學生 樣子、先 前測、沒有 戰神之路、背 先 聽 2 次）：' + n + ' 項，' + bad + ' 個 失敗'); await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
