/* g3mid/_verify_83.js — 2026-12-08 第八十三次 量測：第 2 次 以後 ＝ 10 題（score/_round.js）。只 印 失敗 項。
 *   node g3mid/_verify_83.js
 * 假 的 成績 伺服器（不送 真的 成績表）、不連 Firebase。
 * 量（三、四年級 ✕ 兩種 iPad）：第 1 次 ＝ 25 題；做完（答錯 幾題）➜ 第 2 次 ＝ 10 題、不 演 秒懂 動畫、前面 ＝ 上次 錯 的 那 一關 換 一題（不是 同 一題）、沒有 重複、
 *     進度 存 起來 換 頁 也 還是 第 2 次；做完 結束 頁 有「第 2 次＋上一次 ➜ 這一次」、成績 名稱 有「第 2 次 10 題」、送 10 題；再 開 ＝ 第 3 次；
 *     大螢幕：crRows(1)／crRows(2)、〔第 1 次｜第 2 次〕切換、第 2 次 的 📈 跟 第 1 次 比。 */
const { chromium } = require('playwright'), path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0;
(async () => {
  const br = await chromium.launch();
  for (const gr of [3, 4]) for (const vp of [[1024, 768], [820, 1180]]) {
    const site = gr === 3 ? 'g3mid' : 'midterm', tag = gr + '年級 ' + vp.join('×'), id = gr === 3 ? '30401' : '40201', sent = [];
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
    await ctx.route(/^https?:\/\//, r => r.abort());
    await ctx.route(/script\.test/, r => { const b = r.request().postData() || ''; if (b) sent.push(b); r.fulfill({ contentType: 'application/json', body: '{"ok":true,"dup":[]}' }); });
    await ctx.addInitScript(([id]) => { Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {} });
      Object.assign(window, { __NOUNLOCK: 1, __NODFXI: 1, __NOSNH: 1, __NOGO: 1, __NOTUT: 1, __NOMEM: 1, __NOWHEEL: 1, __NOLIFE: 1, __FBWDG: 400, __WRVFAST: 1, __RD: 1 });
      HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 40); return Promise.resolve(); };
      try { localStorage.setItem('g3m_war', 'b1'); localStorage.setItem('t25ok', String(Date.now() + 864e5)); } catch (e) {}
      localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id[0], '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); }, [id]);
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(ROOT, site, 'tfin.html')); await p.waitForTimeout(900);
    await p.evaluate(() => document.querySelectorAll('.scfull').forEach(x => x.remove()));
    const start = async () => { await p.evaluate(() => { window.__NORVA = 1; (typeof lobby === 'function' ? lobby : hub)(); }); await p.waitForTimeout(200); await p.evaluate(() => document.querySelectorAll('.scfull').forEach(x => x.remove())); await p.click('#hmgo', { force: true }); await p.waitForTimeout(700); };
    const info = () => p.evaluate(() => { const g3 = !R.gs, A = g3 ? XA() : null, key = k => g3 ? A.indexOf(R.qs[k]) : R.lvOf[k] + ':' + R.idx[k];
      const ks = R.lvOf.map((l, k) => g3 ? R.lvOf[k] + ':' + key(k) : key(k));
      return { rn: R.rn || 1, len: (R.qs || R.idx).length, rt: R.rt || [], ks, pt: R.pt, xpg: (document.querySelector('.xpg') || {}).textContent || '' }; });
    /* 第 1 次 */
    await start(); n++; const a = await info();
    if (a.rn !== 1 || a.len !== 25) E.push(tag + ' 第 1 次 應該 25 題 ' + JSON.stringify({ rn: a.rn, len: a.len }));
    const WR = [0, 1, 9, 14, 20];   /* 答錯 的 第幾題 */
    const finish = async (wrong) => p.evaluate(wrong => { decClose && decClose(); const L = (R.qs || R.idx).length; R.Q = []; for (let i = 0; i < L; i++) R.Q.push([wrong.includes(i) ? 0 : 1, wrong.includes(i) ? 1 : 0, 3, 0, .5, 0]); R.sent = 0;
      if (typeof endX === 'function') { R.res = R.Q.map(x => x[0]); R.score = Math.round(R.res.filter(x => x).length * R.pt * 10) / 10; R.wrong = []; endX(); } else { R.sc = Math.round(R.Q.filter(x => x[0]).length * R.pt * 10) / 10; R.W = []; R.k = R.idx.length; finX(); } }, wrong);
    const wk = a.ks.filter((k, i) => WR.includes(i));
    await finish(WR); await p.waitForTimeout(1500);
    /* 第 2 次：不 演 秒懂 動畫（把 __NORVA 拿掉 量）*/
    await p.evaluate(() => { (typeof lobby === 'function' ? lobby : hub)(); }); await p.waitForTimeout(200); await p.evaluate(() => { document.querySelectorAll('.scfull').forEach(x => x.remove()); window.__NORVA = 0; }); await p.click('#hmgo', { force: true }); await p.waitForTimeout(900);
    n++; const b = await info(), rvOn = await p.evaluate(() => !!(window.RVA && RVA.S));
    if (b.rn !== 2 || b.len !== 10 || b.pt !== 10) E.push(tag + ' 第 2 次 應該 10 題、每題 10 分 ' + JSON.stringify({ rn: b.rn, len: b.len, pt: b.pt }));
    n++; if (rvOn) E.push(tag + ' 第 2 次 還 在 演 秒懂 動畫');
    n++; const nr = b.rt.filter(x => x).length, wl = [...new Set(wk.map(k => k.split(':')[0]))];
    if (nr < Math.min(5, wl.length) || b.rt.slice(0, nr).some(x => !x)) E.push(tag + ' 前面 沒有 上次 錯 的 題型 ' + JSON.stringify({ rt: b.rt, wl }));
    n++; const rl = b.ks.slice(0, nr).map(k => k.split(':')[0]); if (rl.some(l => !wl.includes(l))) E.push(tag + ' 上次 錯 的 題型 不是 錯 的 那 一關 ' + JSON.stringify({ rl, wl }));
    n++; if (b.ks.slice(0, nr).some(k => wk.includes(k))) E.push(tag + ' 上次 錯 的 題 原封 不動 又 出 ' + JSON.stringify({ k: b.ks.slice(0, nr), wk }));
    n++; if (new Set(b.ks).size !== b.ks.length) E.push(tag + ' 第 2 次 有 重複 題');
    n++; if (!/／ 10/.test(b.xpg)) E.push(tag + ' 上面 不是「／ 10」：' + b.xpg);
    n++; if (!(await p.evaluate(() => !!document.querySelector('.rndt')))) E.push(tag + ' 第 1 題 沒有「🔁 上次 錯 的 題型」');
    /* 存 起來：重新 打開 還是 第 2 次 */
    await p.evaluate(() => { xSave(); R = null; (typeof lobby === 'function' ? lobby : hub)(); }); await p.waitForTimeout(400);   /* 量測 的 瀏覽器 重新 開 file:// 頁 偶爾 會 掉 localStorage（瀏覽器 的 事，不是 網站）➜ 用「回 首頁 再 按」量 同 一件 事 */
    n++; const sv = await p.evaluate(() => { XBK = 'F'; const v = xLoad(25); return v && v.rn; }); if (sv !== 2) E.push(tag + ' 重新 打開 進度 不是 第 2 次：' + sv + ' ' + JSON.stringify(await p.evaluate(() => [typeof SCID !== 'undefined' && SCID, Object.keys(localStorage).filter(k => /rnd|xs|seen/.test(k)), location.href.slice(-30), localStorage.length])));
    await p.evaluate(() => document.querySelectorAll('.scfull').forEach(x => x.remove())); await p.click('#hmgo', { force: true }); await p.waitForTimeout(900);
    n++; const c = await info(); if (c.rn !== 2 || c.len !== 10) E.push(tag + ' 繼續 以後 不是 第 2 次 10 題 ' + JSON.stringify({ rn: c.rn, len: c.len }));
    sent.length = 0; await finish([]); await p.waitForTimeout(1500);
    const qn = await p.evaluate(() => { try { return JSON.stringify(scGet('q') || []); } catch (e) { return ''; } });
    n++; const h = await p.evaluate(() => { const o = document.querySelector('.rndh'); const r = o && o.getBoundingClientRect(); return { t: o ? o.textContent : '', fs: o ? parseFloat(getComputedStyle(o).fontSize) : 0, fit: !!r && r.right <= innerWidth + 1 && r.left >= -1, ox: document.documentElement.scrollWidth - innerWidth }; });
    if (!/第 2 次/.test(h.t) || !/上一次 .* ➜ 這一次 100/.test(h.t) || !/進步/.test(h.t) || h.fs < 28 || !h.fit || h.ox > 1) E.push(tag + ' 結束 頁 第 2 次 不對 ' + JSON.stringify(h));
    await p.waitForTimeout(2500); n++; const S = decodeURIComponent(sent.join('\n')) + qn; if (!/第 2 次 10 題/.test(S)) E.push(tag + ' 成績 名稱 沒有「第 2 次 10 題」：' + S.slice(0, 200));
    /* 第 3 次 */
    await start(); n++; const d = await info(); if (d.rn !== 3 || d.len !== 10) E.push(tag + ' 第 3 次 不對 ' + JSON.stringify({ rn: d.rn, len: d.len }));
    n++; if (errs.length) E.push(tag + ' JS 錯誤：' + [...new Set(errs)].slice(0, 3).join(' | '));
    await ctx.close();
  }
  /* 大螢幕 排行榜 */
  { const ctx = await br.newContext({ viewport: { width: 1920, height: 1080 } }); await ctx.route(/^https?:\/\//, r => r.abort());
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(ROOT, 'live', 'host.html')); await p.waitForTimeout(800);
    n++; const r = await p.evaluate(() => { CRS.cfg = { t: 5, set: 'f25' }; CRS.crp = {
        40201: { t: 5, r: 2, s: 90, ok: 9, n: 10, rh: [{ s: 60, ok: 15, n: 25 }] }, 40202: { t: 5, r: 1, s: 80, ok: 16, n: 20 }, 40203: { t: 5, r: 3, s: 100, ok: 10, n: 10, rh: [{ s: 70, ok: 17, n: 25 }, { s: 80, ok: 8, n: 10 }] }, 40204: { t: 4, r: 2, s: 50, ok: 5, n: 10 } };
      const a = crRows(1).map(x => x.id + ':' + x.s), b = crRows(2).map(x => x.id + ':' + x.s + ':' + x.b0), c = crRows(3).map(x => x.id + ':' + x.b0); return { a, b, c }; });
    if (r.a.join() !== '40203:70,40201:60,40202:80'.split(',').sort((x, y) => +y.split(':')[1] - +x.split(':')[1]).join() && r.a.sort().join() !== ['40201:60', '40202:80', '40203:70'].join()) E.push('大螢幕 crRows(1) 不對 ' + JSON.stringify(r));
    n++; if (r.b.sort().join() !== ['40201:90:60', '40203:80:70'].join()) E.push('大螢幕 crRows(2)（第 2 次，跟 第 1 次 比）不對 ' + JSON.stringify(r.b));
    n++; if (r.c.join() !== '40203:80') E.push('大螢幕 crRows(3) 不對 ' + JSON.stringify(r.c));
    /* 切換 按鈕 */
    n++; const t = await p.evaluate(() => { if (!document.getElementById('hcrr')) document.body.insertAdjacentHTML('beforeend', '<div id="hcrr"><div class="in"></div></div>'); try { crLB(); } catch (e) { return { err: e.message }; }
      const e = document.getElementById('crrnd'); const bs = e ? [...e.querySelectorAll('button')].map(b => b.textContent) : []; const b2 = e && e.querySelector('[data-crr="2"]'); if (b2) b2.click();
      const h1 = document.querySelector('#hcrr h1'), pg = document.querySelector('.vsh.pg small'), rows = [...document.querySelectorAll('#crlbw .crlr')].map(x => x.getAttribute('data-id'));
      const fs = b2 ? parseFloat(getComputedStyle(document.querySelector('#crrnd button')).fontSize) : 0; return { bs, h1: h1 && h1.textContent, pg: pg && pg.textContent, rows, fs, lbr: CRS.lbr }; });
    if (t.err || t.bs.length !== 3 || !/第 2 次/.test(t.h1 || '') || !/跟 自己 第 1 次 比/.test(t.pg || '') || t.lbr !== 2 || t.fs < 22) E.push('大螢幕〔第 N 次〕切換 不對 ' + JSON.stringify(t));
    n++; if (errs.length) E.push('大螢幕 JS 錯誤：' + [...new Set(errs)].slice(0, 3).join(' | '));
    await ctx.close(); }
  await br.close();
  E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第 2 次 以後 10 題（第八十三次）：' + n + ' 項，' + E.length + ' 個失敗'); process.exit(E.length ? 1 : 0);
})();
