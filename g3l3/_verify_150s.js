/* g3l3/_verify_150s.js — 2026-12-24 第一百五十次：多一層資料夾的 7 頁（三年級第三課〔基本〕6 個主題、三年級我的夢想）
 *   以前路徑寫錯（../score/url.js ＝ 線上 404）➜ 沒有登入、成績沒有記、現場任務連不到。這一支用「真的網頁伺服器」（找不到的檔回 404，跟線上一樣）從登入做到成績送出去。
 *   node g3l3/_verify_150s.js [b1 b6 dream/g3 …]　只印失敗＋一行總結。假的 Firebase、假的成績伺服器；分數用真的 score/_calc.js 算；**絕對不連真的**。 */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), X = require('../review2/_e2e149.js');
const SC = new Function(fs.readFileSync(path.join(ROOT, 'score/_calc.js'), 'utf8') + ';return SC')(), SHOT = process.env.SHOT || '';
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } }, t00 = Date.now();
const ALL = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'dream/g3'], PG = process.argv.slice(2).length ? process.argv.slice(2) : ALL, PORT = 13000 + process.pid % 1000, U = 'http://localhost:' + PORT + '/';
const until = async (p, f, ms, m, a) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(f, a)) return true; } catch (e) {} await p.waitForTimeout(50); } ok(0, m); return false; };
(async () => { const S = await X.server(PORT), B = await X.browser();
  const tab = async (id, db, vp) => { const sc = [], ctx = await X.context(B, vp ? vp[0] : 1180, vp ? vp[1] : 820, db || X.DB({ rooms: {} }), sc), p = await ctx.newPage(); p.setDefaultTimeout(6000); p.__sc = sc; p.__404 = []; p.__er = [];
    p.on('pageerror', e => p.__er.push(e.message)); p.on('dialog', d => d.accept()); p.on('response', r => { if (r.status() === 404 && /localhost/.test(r.url())) p.__404.push(r.url().replace(U, '')); });
    await ctx.addInitScript(id => { window.__L34FAST = 1; window.__L3FAST = 1; window.__SCNOJIT = 1; window.__DROPEN = 1; window.__DRNOWARM = 1; window.__MICOK = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => { try { a.dispatchEvent(new Event('ended')); } catch (e) {} }, 15); return Promise.resolve(); };
      if (id && !localStorage.getItem('__set')) { localStorage.setItem('__set', '1'); ['score_last', 'score_id_g' + id.charAt(0)].forEach(k => localStorage.setItem(k, JSON.stringify(id))); localStorage.setItem('score_pk_' + id, JSON.stringify('t1')); sessionStorage.setItem('sc_ok', id); } }, id || '');
    return p; };
  const one = async pg => { const url = U + (/^b\d/.test(pg) ? 'g3l3/' : '') + pg + '/index.html', T = pg + ' ', bk = /^b\d$/.test(pg);
    /* ① 沒有登入：成績系統開著、登入按鈕看得到、沒有找不到的檔、🏠 真的回總首頁 */
    { const p = await tab(''); await p.goto(url); await p.waitForTimeout(500);
      const o = await p.evaluate(() => ({ url: !!window.SCORE_URL, db: !!window.LIVE_DB, on: typeof SCON !== 'undefined' && !!SCON, home: document.querySelector('#lobby .home').href, lg: [...document.querySelectorAll('button,a')].filter(x => x.getBoundingClientRect().height > 0 && /登入/.test(x.textContent)).length }));
      ok(o.url && o.on, T + '成績系統沒有開 ' + JSON.stringify(o)); ok(o.db, T + '現場任務的網址沒有載到'); ok(o.lg > 0, T + '沒有登入按鈕'); ok(!p.__404.length, T + '找不到的檔：' + p.__404.join(' ')); ok(o.home === U + 'index.html', T + '🏠 不是回總首頁：' + o.home); ok(!p.__er.length, T + '程式錯誤 ' + p.__er[0]);
      if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.screenshot({ path: path.join(SHOT, 's_' + pg.replace('/', '_') + '.png') }); }
      /* 按〔25 題〕➜ 要先登入 */
      await p.evaluate(() => { window.__L34FAST = 0; const b = [...document.querySelectorAll('#lobby button')].filter(x => x.getBoundingClientRect().height > 0 && /25 題/.test(x.textContent))[0]; if (b) b.click(); }); await until(p, () => { const e = document.getElementById('scov'); return e && getComputedStyle(e).display !== 'none' && e.innerText.length > 5; }, 3000, T + '按 25 題沒有先問登入'); await p.context().close(); }
    /* ② 登入 ➜ 做完 ➜ 成績送出去（三年級、四年級都可以做的 6 個主題，四年級的班成績代號要是 g4gm）*/
    for (const id of bk ? ['30412', '40212'] : ['30412']) { const p = await tab(id); await p.goto(url); await p.waitForTimeout(400); const want = (bk ? 'g' + id.charAt(0) + 'gm_l3-' + pg : 'g3gm_dr-x25');
      await p.evaluate(() => { const b = [...document.querySelectorAll('#lobby button')].filter(x => x.getBoundingClientRect().height > 0 && /25 題/.test(x.textContent))[0]; if (b) b.click(); });
      if (!await until(p, () => typeof G !== 'undefined' && G && G.k >= 0, 5000, T + id + ' 按 25 題沒有開始')) { await p.context().close(); continue; }
      const t0 = Date.now(); let end = false; while (Date.now() - t0 < 40000) { end = await p.evaluate(() => { if (document.querySelector('#end.on')) return true; const w = document.querySelector('#fbk.on #w3w button'), b = document.getElementById('fbgo'); if (w) w.click(); if (b && !b.disabled && document.querySelector('#fbk.on')) { b.click(); return false; } if (G && G.k >= 0 && G.k < G.Q.length && !G.lock && G.q) answer(G.k % 4 === 3 ? 1 : 0); return false; }).catch(() => false); if (end) break; await p.waitForTimeout(20); }
      ok(end, T + id + ' 25 題做不完'); await p.waitForTimeout(700); const R = p.__sc.filter(x => x && x.a === 'rec' && x.r).map(x => x.r); ok(R.length === 1, T + id + ' 送出 ' + R.length + ' 筆成績（應該 1 筆）');
      if (R[0]) { const c = SC.clean(R[0], Date.now()), g = await p.evaluate(() => ({ n: G.rec.length, ok: G.rec.filter(r => r[0]).length })); ok(R[0].set === want && R[0].id === id, T + '成績代號 ' + R[0].set + ' 應該 ' + want); ok(c && c.n === g.n && c.n === 25, T + id + ' 伺服器收到的題數 ' + (c && c.n) + '／' + g.n); ok(c && Math.abs(c.acc - Math.round(g.ok / g.n * 100)) <= 4, T + id + ' 正確率 ' + (c && c.acc) + ' 應該約 ' + Math.round(g.ok / g.n * 100)); }
      ok(!p.__404.length, T + id + ' 找不到的檔：' + p.__404.join(' ')); ok(!p.__er.length, T + id + ' 程式錯誤 ' + p.__er[0]); await p.context().close(); }
    /* ③ ⚡ 現場任務：老師按開始 ➜ 平板自己開始；老師結束 ➜〔⬅ 回 現場任務〕打得開 */
    if (bk) { const db = X.DB({ rooms: { '0304': { cr: { on: 1, set: 'l3b', pk: +pg.slice(1), t: Date.now(), ms: 6e5 } } } }), p = await tab('30412', db); await p.goto(url + '?live=0304'); await until(p, () => typeof G !== 'undefined' && G && G.live && G.k >= 0, 6000, T + '現場任務沒有開始');
      await p.evaluate(() => { if (G && G.q && !G.lock) answer(0); }); await p.waitForTimeout(300); db.set('rooms/0304/cr/on', 0); await until(p, () => !!document.querySelector('.lmgo,#xendH,#xendL'), 5000, T + '老師結束，平板沒有反應'); const h = await p.evaluate(() => { const a = document.querySelector('.lmgo'); return a ? a.href : ''; }); if (h) ok(h === U + 'live/index.html', T + '〔⬅ 回 現場任務〕連到 ' + h); ok(!p.__404.length, T + '現場任務 找不到的檔：' + p.__404.join(' ')); ok(!p.__er.length, T + '現場任務 程式錯誤 ' + p.__er[0]); await p.context().close(); }
  };
  const L = PG.slice(); await Promise.all([0, 1, 2].map(async () => { while (L.length) await one(L.shift()); }));
  await B.close(); S.close(); console.log((bad ? '❌' : '✅') + ' 多一層資料夾的 ' + PG.length + ' 頁：' + n + ' 項，' + bad + ' 個失敗（' + Math.round((Date.now() - t00) / 1000) + ' 秒）'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('❌ 停住：' + String(e).slice(0, 400)); process.exit(1); });
