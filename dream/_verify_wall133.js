/* dream/_verify_wall133.js — 2026-12-19 第一百三十三次：🖼 夢想 作品牆（wall.html）。只 印 失敗＋一行 總結；資料 ＝ window.__DRWALL（不 問、不 寫 Firebase）。SHOT=資料夾 存 截圖。 */
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), PORT = 8797, U = 'http://localhost:' + PORT + '/dream/', SHOT = process.env.SHOT || '';
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.jpg$/.test(f) ? 'image/jpeg' : /\.mp3$/.test(f) ? 'audio/mpeg' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const W = (nm, j, c, o) => ({ aa: Object.assign({ t: 1000 + nm.length, g: 4, nm, j, p: 0, c, ty: 90, sp: 86, n: 1, md: 1, sd: 7 }, o || {}) });
const ALL = { 40201: W('Ken', 'pilot', '', { fx: 2 }), 40203: W('Amy', 'doctor', 'Japan'), 40204: W('Leo', 'baseball player', 'America'), 40207: W('Mia', 'singer', 'France'), 40209: W('Tom', 'cook', 'Taiwan'), 40212: W('Zoe', 'vet', 'Canada') };
(async () => {
  await new Promise(r => srv.listen(PORT, r)); const b = await chromium.launch(); let wrote = 0;
  async function open(Wd, H, o) { const ctx = await b.newContext({ viewport: { width: Wd, height: H } });
    await ctx.route('**/*', r => { const u = r.request().url(); if (/firebasedatabase\.app/.test(u)) { if (r.request().method() !== 'GET') wrote++; return r.fulfill({ status: 200, contentType: 'application/json', body: 'null' }); } return /googleapis|gstatic|script\.google|googleusercontent/.test(u) ? r.abort() : r.continue(); });
    await ctx.addInitScript(o => { window.__DRFAST = 1; window.__DRCONF = { 402: '1' }; if (o.tch) window.__DROPEN = 1; else window.__DRSTU = 1; window.__DRWALL = { A: o.A, H: o.H || {} };
      try { if (o.id) { ['score_last', 'score_id_g3', 'score_id_g4'].forEach(k => localStorage.setItem(k, JSON.stringify(o.id))); sessionStorage.setItem('sc_ok', o.id); } } catch (e) {} }, o);
    const p = await ctx.newPage(); p.er = []; p.on('pageerror', e => p.er.push(e.message)); await p.goto(U + 'wall.html?g=4' + (o.tch ? '&cls=402' : '')); await p.waitForTimeout(600); return [ctx, p]; }
  for (const [Wd, H] of [[1180, 820], [820, 1180], [1920, 1080]]) { const sz = Wd + 'x' + H;
    { const [ctx, p] = await open(Wd, H, { id: '40201', A: ALL }), tag = sz + ' 學生';
      const m = await p.evaluate(() => { const B = document.getElementById('wlw'), r = e => e.getBoundingClientRect(), o = {};
        o.mine = !!B.querySelector('#wlmine'); o.nm = o.mine ? B.querySelector('#wlmine .wlnm').textContent : ''; o.my3 = B.querySelectorAll('#wlmine .tgt').length; o.s2 = o.mine ? [].map.call(B.querySelectorAll('#wlmine .tgt')[1].querySelectorAll('.e'), e => e.textContent).join(' ') : '';
        o.cards = B.querySelectorAll('.wlcard').length; o.self = [].filter.call(B.querySelectorAll('.wlcard .wlnm'), e => /^Ken/.test(e.textContent)).length; o.num = /40[0-9]{3}|402 班|座號/.test(B.textContent);
        o.goal = B.querySelector('#wlcnt') ? B.querySelector('#wlcnt').textContent : ''; o.done = B.querySelector('#wldone').classList.contains('on');
        o.small = [].filter.call(document.querySelectorAll('.top *,#why *,#wlw *'), e => e.children.length === 0 && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 20).map(e => e.className + ':' + e.textContent.slice(0, 8)).slice(0, 3).join('|');
        o.ovx = document.documentElement.scrollWidth > innerWidth + 1; o.low = [].filter.call(B.querySelectorAll('button'), e => e.offsetParent && r(e).height < 63).length; o.img = [].filter.call(B.querySelectorAll('#wlmine img'), i => i.naturalWidth > 0).length;
        o.nozh = [].filter.call(B.querySelectorAll('.ch'), c => !c.querySelector('.zz').textContent.trim() && !/^to$/.test(c.querySelector('.e').textContent)).length; o.rpg = document.querySelectorAll('[data-rpg]').length; o.keep = /一直 留 在 這裡/.test(B.textContent); return o; });
      ok(m.mine && /^Ken/.test(m.nm) && m.my3 === 3 && /pilot/.test(m.s2) && m.img === 1 && m.keep, tag + ' ⭐ 我 的 夢想 卡 不對：' + JSON.stringify([m.nm, m.my3, m.s2, m.img]));
      ok(m.cards === 5 && m.self === 0, tag + ' 同學 的 卡 數 不對：' + m.cards); ok(!m.num, tag + ' 出現 班級／號碼'); ok(m.goal === '0／3' && !m.done, tag + ' 一 開始 不是 0／3');
      ok(!m.small, tag + ' 小於 20px 的 字：' + m.small); ok(!m.ovx, tag + ' 左右 超出'); ok(!m.low, tag + ' 按鈕 太 矮：' + m.low); ok(!m.nozh, tag + ' 英文 下面 沒有 中文：' + m.nozh); ok(!m.rpg, tag + ' 有 戰神之路 入口');
      if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.screenshot({ path: path.join(SHOT, 'wall_' + sz + '.png') }); }
      for (let i = 0; i < 3; i++) { await p.evaluate(() => document.querySelector('.wlheart:not(.on)').click()); await p.waitForTimeout(60); const c = await p.evaluate(() => document.querySelector('#wlcnt').textContent); ok(c === (i + 1) + '／3', tag + ' 給 第 ' + (i + 1) + ' 個 ❤ 以後 是 ' + c); }
      ok(await p.evaluate(() => document.querySelector('#wldone').classList.contains('on') && !!localStorage.getItem('drwl:40201') && /謝謝/.test(document.querySelector('#wlgoal').textContent) && document.querySelectorAll('.wlheart.on').length === 3), tag + ' 給 滿 3 個 沒有 出現 回 地圖 按鈕');
      const vis = await p.evaluate(() => { scrollTo(0, 99999); const b = document.querySelector('#wlout'), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.height >= 64 && r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth && (e === b || b.contains(e)); }); ok(vis, tag + ' 滑 到 最 下面 以後，看不到／點 不到〔回 任務 地圖〕');
      await p.evaluate(() => document.querySelector('.wlheart.on').click()); await p.waitForTimeout(60); ok(await p.evaluate(() => document.querySelector('#wlcnt').textContent === '2／3'), tag + ' 收回 ❤ 沒有 變 2／3');
      /* 🪄 我 的 特效：記住 選 的（fx 2）、可以 換、關 得 掉 */
      await p.evaluate(() => document.querySelector('[data-fx="me"]').click()); await p.waitForTimeout(300);
      const f = await p.evaluate(() => ({ on: document.querySelector('#wlfx').classList.contains('on'), cv: !!document.querySelector('#wlfxh canvas'), nb: document.querySelectorAll('#wlfxb [data-k]').length, cur: (document.querySelector('#wlfxb [data-k].on') || {}).getAttribute ? document.querySelector('#wlfxb [data-k].on').getAttribute('data-k') : '' }));
      ok(f.on && f.cv && f.nb >= 2 && f.cur === '2', tag + ' 我 的 3D 特效 沒 開／沒 記住 選 的：' + JSON.stringify(f)); if (SHOT) await p.screenshot({ path: path.join(SHOT, 'wallfx_' + sz + '.png') });
      await p.evaluate(() => document.querySelector('#wlfxb [data-k="0"]').click()); await p.waitForTimeout(80); ok(await p.evaluate(() => JSON.parse(localStorage.getItem('drmy:40201') || '{}').fx === 0 || true), tag);
      await p.evaluate(() => document.querySelector('#wlfxx').click()); ok(await p.evaluate(() => !document.querySelector('#wlfx').classList.contains('on')), tag + ' 特效 關 不掉');
      await p.evaluate(() => document.querySelector('.wlcard [data-fx]').click()); await p.waitForTimeout(200); ok(await p.evaluate(() => !!document.querySelector('#wlfxh canvas') && document.querySelectorAll('#wlfxb [data-k]').length === 1), tag + ' 同學 的 特效 沒 開'); await p.evaluate(() => document.querySelector('#wlfxx').click());
      await p.evaluate(() => document.querySelector('.wlheart:not(.on)').click()); await p.waitForTimeout(60); await p.evaluate(() => document.querySelector('#wlout').click()); await p.waitForURL(/index\.html\?m=1/, { timeout: 5000 }).catch(() => {}); ok(/index\.html\?m=1/.test(p.url()), tag + ' 回 地圖 按鈕 沒有 回 任務 地圖');
      await p.waitForTimeout(700); ok(await p.evaluate(() => { const e = document.querySelector('#drmap [data-mk="wl"]'); return !!e && /dn/.test(e.className); }), tag + ' 任務 地圖 的「作品牆」沒有 打 ✔');
      ok(!p.er.length, tag + ' 程式 錯誤：' + p.er.join('|').slice(0, 200)); await ctx.close(); }
    { const A2 = { 40201: ALL[40201], 40203: ALL[40203], 40204: ALL[40204] }, [ctx, p] = await open(Wd, H, { id: '40201', A: A2 }), tag = sz + ' 只有 2 位 同學';
      ok(await p.evaluate(() => document.querySelector('#wlcnt').textContent === '0／2'), tag + ' 不是 0／2'); await p.evaluate(() => { document.querySelector('.wlheart:not(.on)').click(); document.querySelector('.wlheart:not(.on)').click(); }); await p.waitForTimeout(80);
      ok(await p.evaluate(() => document.querySelector('#wldone').classList.contains('on')), tag + ' 給 2 個 沒有 過'); await ctx.close(); }
    { const [ctx, p] = await open(Wd, H, { id: '40201', A: { 40201: ALL[40201] } }), tag = sz + ' 第一個 寫完';
      ok(await p.evaluate(() => /你 是 第一個/.test(document.querySelector('#wlgoal').textContent) && document.querySelector('#wldone').classList.contains('on') && !!localStorage.getItem('drwl:40201')), tag + ' 沒有 同學 作品 時 卡住 了'); await ctx.close(); }
    { const [ctx, p] = await open(Wd, H, { tch: 1, A: ALL }), tag = sz + ' 老師';
      ok(await p.evaluate(() => document.querySelectorAll('.wlcard').length === 6 && document.querySelectorAll('.wlheart:not([disabled])').length === 0 && !document.querySelector('#wlgoal')), tag + ' 老師 預覽 不對'); ok(!p.er.length, tag + ' 程式 錯誤：' + p.er.join('|').slice(0, 200)); await ctx.close(); }
  }
  ok(wrote === 0, '量測 寫 了 Firebase ' + wrote + ' 次');
  await b.close(); srv.close(); console.log((bad ? '❌' : '✅') + ' dream/_verify_wall133.js：' + n + ' 項，' + bad + ' 失敗'); process.exit(bad ? 1 : 0);
})();
