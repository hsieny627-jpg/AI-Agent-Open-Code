/* review2/_verify_98.js — 第九十八次（老師 第 3 點＋回答 3 甲）量測：只 印 失敗＋一行 總結
 *  前測／後測／問卷 先 藏起來（R2TOFF）：大廳、寫 短文 不 會 跳 去 test.html、x85 問卷 不 出現、r2Wall ＝ 直接 作品牆；
 *  寫 短文 前 一定 先 看 🧩 句子 的 秘密 動畫（沒 看完 ＝ 大 卡〔▶ 先 看 動畫〕➜ secret.html?ani=1&back=1：選單 藏、第 12 段 ＝〔✍️ 回去 寫 短文〕
 *  ➜ story.html?res=1 接著 選 單字）；看完 過 ＝ 直接 寫。兩種 iPad。 */
const { chromium } = require('playwright');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const U = 'file://' + __dirname + '/';
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] }); /* 第一百一十六次：Review 2 每 班 鎖（_andika.js）➜ 量測 一律 開 */ const _np = b.newPage.bind(b), _nc = b.newContext.bind(b); b.newPage = async o => { const q = await _np(o); await q.addInitScript(() => { window.__R2OPEN = 1; }); return q; }; b.newContext = async o => { const c = await _nc(o); await c.addInitScript(() => { window.__R2OPEN = 1; }); return c; };
  for (const [w, h] of [[1180, 820], [820, 1180]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } }); const p = await ctx.newPage(); const er = []; const nav = [];
    p.on('pageerror', e => er.push(e.message)); p.on('framenavigated', f => { if (f === p.mainFrame()) nav.push(f.url()); });
    await p.route(/script\.google\.com|firebaseio|googleapis|firebasedatabase/, r => r.abort());
    for (const pg of ['index.html', 'story.html', 'story.html?pre=1']) {
      await p.goto(U + pg); await p.waitForTimeout(400);
      const r = await p.evaluate(() => ({ t: window.R2TOFF, pre: typeof R2PRE === 'undefined' ? false : R2PRE }));
      ok(r.t === 1 && !r.pre, w + ' ' + pg + ' 前測 沒 藏 ' + JSON.stringify(r));
    }
    /* story：問卷 x85 不 出現、r2Wall 直接 作品牆 */
    await p.goto(U + 'story.html'); await p.waitForTimeout(400);
    const x = await p.evaluate(() => { try { localStorage.removeItem('r2ss_seen'); } catch (e) {} let wall = null; if (typeof r2Wall === 'function') { r2Wall(); wall = !!document.querySelector('#wall.on'); } return { x85: !!document.getElementById('r2x85'), wall }; });
    ok(!x.x85, w + ' 問卷 出現 了'); ok(x.wall !== false, w + ' r2Wall 沒有 直接 到 作品牆');
    /* 沒 看完 動畫 ➜ 大 卡 */
    await p.goto(U + 'story.html'); await p.waitForTimeout(400);
    const c = await p.evaluate(() => { localStorage.removeItem('r2ss_seen'); ST.mode = 1; ST.ids = ['40230']; pickGo(); const o = document.getElementById('r2ani98'), bt = document.getElementById('r2ani98go'); const r = bt && bt.getBoundingClientRect();
      return { card: !!o, pick: !!document.querySelector('#pick.on'), h: r ? r.height : 0, out: r ? (r.bottom > innerHeight || r.right > innerWidth) : 1, tx: o ? o.innerText : '' }; });
    ok(c.card && !c.pick, w + ' 沒 看完 動畫 卻 可以 寫 ' + JSON.stringify(c));
    ok(c.h >= 64 && !c.out && /先 看 動畫/.test(c.tx), w + ' 大 卡 按鈕 ' + JSON.stringify(c));
    await p.click('#r2ani98go'); await p.waitForTimeout(600);
    ok(/secret\.html\?ani=1&back=1/.test(p.url()), w + ' 沒 去 動畫 ' + p.url());
    const s = await p.evaluate(() => { const hh = document.getElementById('aH'); return { hide: !hh || getComputedStyle(hh).display === 'none', res: sessionStorage.getItem('r2res') }; });
    ok(s.hide, w + ' 動畫 頁 選單 沒 藏（可以 跳過）'); ok(/40230/.test(s.res || ''), w + ' 沒 記 住 號碼 ' + s.res);
    const s12 = await p.evaluate(() => { SSscene(11); return document.getElementById('aN').textContent; });
    ok(/回去 寫 短文/.test(s12), w + ' 第 12 段 按鈕 ' + s12);
    /* 看完 ➜ 回去 ➜ 選 單字 */
    await p.evaluate(() => { const o = {}; for (let i = 1; i <= 13; i++) o['s' + i] = 1; localStorage.setItem('r2ss_seen', JSON.stringify(o)); const n = document.getElementById('aN'); n.disabled = false; n.click(); });
    await p.waitForTimeout(900);
    ok(/story\.html\?res=1/.test(p.url()), w + ' 沒 回 寫 短文 ' + p.url());
    const back = await p.evaluate(() => ({ card: !!document.getElementById('r2ani98'), ids: (ST.ids || []).join() }));
    ok(!back.card && back.ids === '40230', w + ' 回來 以後 ' + JSON.stringify(back));
    ok(!nav.some(u => /test\.html/.test(u)), w + ' 跑 去 前測 了');
    ok(!er.length, w + ' JS 錯誤 ' + (er[0] || ''));
    await ctx.close();
  }
  await b.close();
  console.log((bad ? '❌' : '✅') + ' Review 2 第九十八次：' + n + ' 項，' + bad + ' 個 失敗');
})();
