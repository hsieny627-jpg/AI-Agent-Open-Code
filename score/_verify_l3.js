/* score/_verify_l3.js — 2026-12-17 第一百二十四次：🎧 錯題 每 一題 聽 3 次 才 能〔再 一次〕（score/_l3.js、score/_wrev.js）
 *   node score/_verify_l3.js            全部
 *   ONLY=lesson,spell node score/_verify_l3.js   只 量 名字 裡 有 這些 字 的
 * 每 一個 引擎 ✕ 兩種 螢幕（1180×820、820×1180）：
 *   有 錯題：〔再 一次〕鎖住、每 一題 3 顆 燈、提示 字 ≧ 22px、不 超出 畫面、按 那一題 的〔🔊〕＝ 換 唸 那一題、
 *            __L3FAST 下 自己 唸完 ➜ 燈 全亮 ➜ 解鎖；沒有 錯題 ＝ 不 鎖。
 * file://、真的 網路 全 擋（絕對 不 送 到 真的 成績表）。只 印 失敗 項＋一行 總結。 */
const { chromium } = require('playwright'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), U = f => 'file://' + path.join(ROOT, f).replace(/ /g, '%20');
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
/* 每 一個 引擎：url、init（開 網頁 以前）、wrong（讓 結束 頁 出現、至少 1 題 錯）、none（結束 頁、沒有 錯）、again（要 鎖 的 按鈕）、free（不可以 被 鎖 的 按鈕）*/
const C = require('./_verify_l3_cases.js');
const VPS = [[1180, 820], [820, 1180]];
(async () => { const b = await chromium.launch(), F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
  for (const c of C) { if (ONLY.length && !ONLY.some(x => c.name.indexOf(x) >= 0)) continue;
    for (const vp of VPS) for (const mode of ['wrong', 'none']) { if (mode === 'none' && (!c.none || vp !== VPS[0])) continue;
      const T = c.name + ' ' + vp.join('×') + (mode === 'none' ? ' 沒有錯題' : '') + '：';
      const ctx = await b.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true }), p = await ctx.newPage(), er = [];
      p.on('pageerror', e => er.push(e.message));
      await ctx.route(u => !/^(file|data|blob|about):/.test(String(u)), r => r.abort());
      await p.addInitScript(() => { window.__SCORE_TEST_OFF = 1; window.__L3T = 1; try { window.speechSynthesis && (window.speechSynthesis.speak = function (u) { setTimeout(function () { try { u.onend && u.onend({}); } catch (e) {} }, 60); }); } catch (e) {} });
      if (c.init) await p.addInitScript(c.init);
      try { await p.goto(U(c.url)); await p.waitForTimeout(c.wait || 700);
        const dr = await p.evaluate(mode === 'wrong' ? c.wrong : c.none); if (dr && dr.e) { ok(false, T + '進 不 了 結束 頁 ' + dr.e); await ctx.close(); continue; }
        await p.waitForTimeout(c.after || 350);
        if (mode === 'none') { const r = await p.evaluate(sel => { const a = document.querySelector(sel); return { a: !!a, dis: a && (a.disabled || a.classList.contains('l3lk') || !a.getClientRects().length || getComputedStyle(a).visibility === 'hidden'), lk: document.querySelectorAll('.l3lk').length }; }, c.again);
          ok(r.a && !r.dis && !r.lk, T + '沒有 錯題 也 鎖住 了 ' + JSON.stringify(r)); ok(!er.length, T + er.join('|')); await ctx.close(); continue; }
        const r = await p.evaluate(o => { const V = e => !!(e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'), q = s => [].filter.call(document.querySelectorAll(s), V);
          const d = q('.l3d'), nt = q(o.note || '.l3n .l3t')[0], a = o.again ? document.querySelector(o.again) : null, fr = o.free ? q(o.free) : [];
          return { d: d.length, d3: d.every(x => x.children.length === 3), on: document.querySelectorAll('.l3d i.on').length, fs: nt ? parseFloat(getComputedStyle(nt).fontSize) : 0, tx: nt ? nt.textContent : '',
            a: !!a, lk: a && (a.disabled || a.classList.contains('l3lk') || !V(a)), fr: fr.filter(x => x.disabled || x.classList.contains('l3lk')).length, ow: document.documentElement.scrollWidth - innerWidth,
            nr: nt ? (function () { const b = nt.getBoundingClientRect(); return b.left >= -1 && b.right <= innerWidth + 1; })() : false, s: !!(window.L3 && L3._s && L3._s()) }; }, { again: c.again, free: c.free, note: c.note });
        ok(r.d >= (c.min || 1) && r.d3, T + '每 一題 沒有 3 顆 燈 ' + JSON.stringify(r));
        if (c.again) ok(r.a && r.lk, T + '〔再 一次〕沒有 鎖住 ' + JSON.stringify(r));
        if (c.free) ok(!r.fr, T + '不該 鎖 的 按鈕 被 鎖 了');
        ok(r.fs >= 22 && /聽 3 次/.test(r.tx) && r.nr, T + '提示 字 太小／沒有／超出 ' + r.fs + ' ' + r.tx);
        if (!c.ow0) ok(r.ow <= 1, T + '超出 畫面 ' + r.ow);   /* ow0 ＝ 這 一頁 改 以前 就 超出（不是 這次 的 範圍）*/
        /* 按 最後 一題 的〔🔊〕＝ 換 唸 那一題（唸完 才 算）*/
        if (r.s && r.d >= 2) { const m = await p.evaluate(() => new Promise(res => { const S = L3._s(), k = S.it.length - 1; if (S.cur === k) { res({ skip: 1 }); return; } const n0 = S.it[k].n; window.__L3FAST = 1; S.it[k].btn.click();
            const c0 = L3._s() && L3._s().cur; const t = setInterval(() => { const s = L3._s(); if (!s || s.it[k].n > n0) { clearInterval(t); res({ c0, k, up: !s || s.it[k].n > n0, others: s ? s.it.slice(0, k).every(x => x.n < 3) || s.open : true }); } }, 5); setTimeout(() => { clearInterval(t); res({ c0, k, up: false }); }, 4000); }));
          ok(m.skip || (m.c0 === m.k && m.up), T + '按 那一題 的 🔊 沒有 算 次數 ' + JSON.stringify(m)); }
        await p.evaluate(() => { window.__L3FAST = 1; window.__WRVFAST = 1; });
        const done = await p.waitForFunction(o => { const sel = o.sel, a = sel ? document.querySelector(sel) : null, V = e => !!(e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'); const d = [].filter.call(document.querySelectorAll('.l3d'), V);
          return (!sel || (a && (!o.vis || V(a)) && !a.disabled && !a.classList.contains('l3lk'))) && !document.querySelector('.l3lk') && d.length && d.every(x => x.querySelectorAll('i.on').length === 3); }, { sel: c.again, vis: c.vis }, { timeout: c.open || 30000, polling: 100 }).then(() => 1, () => 0);
        ok(done, T + '聽完 3 次 沒有 解鎖／燈 沒有 全亮');
        ok(!er.length, T + er.join('|')); } catch (e) { ok(false, T + '量測 當掉 ' + String(e.message).slice(0, 200)); }
      await ctx.close(); } }
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('🎧 錯題 聽 3 次 才 能 再 一次 量測 ' + n + ' 項，失敗 ' + F.length); process.exit(F.length ? 1 : 0); })();
