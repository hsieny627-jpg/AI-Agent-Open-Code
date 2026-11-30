/* g3mid/_verify_anim.js — 2026-11-30 第六十六次（老師：期末 秒懂 動畫 出現「null」、同一句 的 字 不在 同一條 水平線 上）
 * 把 每 一部 秒懂 動畫 的 每 一頁 真的 播 一遍（瀏覽器），每 一頁 都 量：
 *   ① 畫面 上 不可以 有 null／undefined／NaN／[object
 *   ② 同 一句 英文（同 一行）每 一個 字 的 底線 在 同 一條 水平線 上（差 ≦ 3px），中文 也 是
 *   ③ 每 一個 英文 字 正下方 都 有 中文（不是 空白）④ 字 不 超出 畫面、不 被 切掉
 * 用法：node g3mid/_verify_anim.js            （期末 F：三、四年級 的 RVDF）
 *       SET=mid node g3mid/_verify_anim.js    （期中 RVD）
 * 只 印 失敗 項＋一行 總結。假 的 成績 伺服器、不連 Firebase。 */
const { chromium } = require('playwright'), path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
const SET = process.env.SET || 'fin';
(async () => {
  const br = await chromium.launch();
  for (const site of (process.env.SITE ? [process.env.SITE] : ['g3mid', 'midterm'])) for (const vp of (process.env.VP ? [process.env.VP.split('x').map(Number)] : [[1024, 768], [820, 1180], [1920, 1080]])) {
    const tag = site + ' ' + vp.join('×'), id = site === 'g3mid' ? '30401' : '40201';
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
    await ctx.route(/^https?:\/\//, r => r.abort());
    await ctx.addInitScript(([id]) => { const _st = window.setTimeout; window.setTimeout = (f, ms, ...a) => _st(f, Math.min(40, (ms || 0) * 0.05), ...a);   /* 量測 快轉：等待 時間 縮短（畫面 一樣）*/ window.__DCLK = .05; window.__DCLMIN = 0; Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {} }); window.__T25OK = 1; window.__RVAUTO = 1; window.__NOUNLOCK = 1; window.__NODFXI = 1; window.__NOSNH = 1;
      HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 30); return Promise.resolve(); }; HTMLMediaElement.prototype.pause = function () {};
      try { speechSynthesis.speak = u => setTimeout(() => u.onend && u.onend(), 30); } catch (e) {}
      localStorage.setItem('t25ok', String(Date.now() + 864e5)); localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id[0], '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); sessionStorage.setItem('score_pks_' + id, 'tk'); }, [id]);
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(ROOT, site, SET === 'fin' ? 'tfin.html' : 'index.html')); await p.waitForTimeout(900);
    await p.evaluate(() => { document.querySelectorAll('.scfull,#scov').forEach(x => x.remove()); });
    /* 🔓 解碼 秘笈（每 一課 第一題 前 的 動畫）：每 一頁 都 量 */
    for (const u of await p.evaluate(s => Object.keys(s === 'fin' ? LESF : LES.A), SET)) {
      await p.evaluate(([s, u]) => { window.__D = 0; window.__LP = {}; const L = (s === 'fin' ? LESF : LES.A)[u]; decLesson(L, () => { window.__D = 1; }); }, [SET, u]);
      for (let t = 0; t < 400; t++) { await p.waitForTimeout(25);
        const r = await p.evaluate(() => { const o = document.getElementById('dcl'); if (!o || !o.classList.contains('on') || window.__D) return { end: 1 }; const dots = o.querySelectorAll('.dlp i'), i = [].findIndex.call(dots, d => d.className === 'on'); const cs = o.querySelectorAll('.dlw .dlc');
          if (i < 0 || !cs.length || [].some.call(cs, c => !c.classList.contains('in')) || window.__LP[i]) return { i, wait: 1 }; window.__LP[i] = 1; const out = { i, bad: [] }, t = o.innerText;
          if (/\bnull\b|\bundefined\b|\bNaN\b/.test(t)) out.bad.push('出現 null：' + t.replace(/\s+/g, ' ').slice(0, 60));
          o.querySelectorAll('.dlw .dqr, .dlw:not(.eqm)').forEach(row => { const ks = [].filter.call(row.children, c => c.classList.contains('dlc')); if (ks.length < 2) return; const off = e => { let y = 0; while (e && e !== row) { y += e.offsetTop; e = e.offsetParent; } return y; };   /* 唸到 的 字 會 放大（動畫）➜ 用 版面 位置 量 */
            const bs = ks.map(c => { const e = c.querySelector('.en'); return off(e) + e.offsetHeight; }), zs = ks.map(c => off(c.querySelector('.zh')));
            if (Math.max(...bs) - Math.min(...bs) > 3) out.bad.push('英文 字 不在 同一條 線：' + row.innerText.replace(/\s+/g, ' ').slice(0, 50)); if (Math.max(...zs) - Math.min(...zs) > 3) out.bad.push('中文 不在 同一條 線'); });
          o.querySelectorAll('.dlw .dlc').forEach(c => { const e = c.querySelector('.en'), z = c.querySelector('.zh'); if (/[A-Za-z]/.test(e.textContent) && !/^_+/.test(e.textContent) && !/^’/.test(e.textContent) && !z.textContent.trim()) out.bad.push('字 下面 沒有 中文：' + e.textContent); const r = c.getBoundingClientRect(); if (r.right > innerWidth + 1 || r.left < -1) out.bad.push('超出 畫面：' + e.textContent); });
          return out; });
        if (r.end) break; if (r.wait) continue; n++; r.bad.forEach(b => ok(false, tag + ' 🔓 解碼 秘笈 第 ' + u + ' 課 第 ' + (r.i + 1) + ' 頁 ' + b)); }
      await p.evaluate(() => { const b = document.getElementById('dlgo'); if (b) b.click(); try { decClose && decClose(); } catch (e) {} });
    }
    const ids = await p.evaluate(s => Object.keys(s === 'fin' ? RVDF : RVD), SET);
    ok(ids.length > 0, tag + ' 找不到 動畫');
    for (const aid of ids) {
      const nm = await p.evaluate(([s, a]) => { const sp = (s === 'fin' ? RVDF : RVD)[a]; window.__DONE = 0; RVA.play(sp, () => { window.__DONE = 1; }); return sp.nm + '（' + sp.sc.length + ' 頁）'; }, [SET, aid]);
      await p.waitForTimeout(150); await p.evaluate(() => { const b = document.getElementById('rvgo'); if (b) { b.disabled = false; b.click(); } });
      const seen = {};
      for (let t = 0; t < 600; t++) {
        await p.waitForTimeout(25);
        const st = await p.evaluate(() => { if (!RVA.S) return { end: 1 }; const S = RVA.S, s = document.getElementById('rvs'); if (!s) return { end: 1 }; const k = s.querySelectorAll('.rvk,.mgk'); return { i: S.i, all: k.length && [].every.call(k, x => x.classList.contains('in') || x.closest('.rvmag')) }; });
        if (st.end) break;
        if (st.i >= 0 && !seen[st.i] && st.all) { seen[st.i] = 1; await p.waitForTimeout(60);
          const r = await p.evaluate(() => { const s = document.getElementById('rvs'), out = { bad: [], txt: '' }; s.querySelectorAll('.spk').forEach(x => x.classList.remove('spk'));   /* 唸到 的 字 會 放大（動畫），量 的 時候 先 拿掉 */ out.txt = s.innerText; const W = innerWidth, H = innerHeight;
            s.querySelectorAll('.rvrow,.mgen,.mgzh').forEach(row => { const ks = [].filter.call(row.children, c => c.offsetParent); if (ks.length < 2) return;
              const off = e => { let y = 0; while (e && e !== row) { y += e.offsetTop; e = e.offsetParent; } return y; };   /* 用 版面 位置（不 受 放大 動畫 影響）*/
              const bs = ks.map(c => { const b = c.querySelector('b') || c; return off(b) + b.offsetHeight; }), is = ks.map(c => { const i = c.querySelector('i'); return i ? off(i) : null; }).filter(x => x != null);
              if (Math.max(...bs) - Math.min(...bs) > 3) out.bad.push('英文 字 不在 同一條 線：' + row.innerText.replace(/\s+/g, ' ').slice(0, 50));
              if (is.length > 1 && Math.max(...is) - Math.min(...is) > 3) out.bad.push('中文 不在 同一條 線：' + row.innerText.replace(/\s+/g, ' ').slice(0, 50)); });
            s.querySelectorAll('.rvk').forEach(k => { const i = k.querySelector('i'), b = k.querySelector('b'); if (b && /[A-Za-z]/.test(b.textContent) && !/^’/.test(b.textContent) && (!i || !i.textContent.trim() || i.textContent.trim() === '　')) out.bad.push('字 下面 沒有 中文：' + b.textContent); });
            s.querySelectorAll('.rvk b,.rvz,.rvh,.rvn,.mgk b').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > W + 1 || r.left < -1 || r.bottom > H + 1)) out.bad.push('超出 畫面：' + e.textContent.slice(0, 30)); });
            return out; });
          ok(!/\bnull\b|\bundefined\b|\bNaN\b|\[object/.test(r.txt), tag + ' ' + nm + ' 第 ' + (st.i + 1) + ' 頁 出現 null／undefined：' + r.txt.replace(/\s+/g, ' ').slice(0, 80));
          r.bad.forEach(b => ok(false, tag + ' ' + nm + ' 第 ' + (st.i + 1) + ' 頁 ' + b)); n++;
        }
        const dn = await p.evaluate(() => window.__DONE); if (dn) break;
      }
      if (process.env.DBG) console.error(tag, nm, Object.keys(seen).length);
      const tot = await p.evaluate(([s, a]) => (s === 'fin' ? RVDF : RVD)[a].sc.length, [SET, aid]);
      ok(Object.keys(seen).length === tot, tag + ' ' + nm + ' 只 量到 ' + Object.keys(seen).length + '／' + tot + ' 頁');
      await p.evaluate(() => { try { RVA.close(); } catch (e) {} });
    }
    errs.forEach(e => ok(false, tag + ' JS 錯誤：' + e)); await ctx.close();
  }
  await br.close();
  E.slice(0, 80).forEach(e => console.log('✗ ' + e)); if (E.length > 80) console.log('… 還有 ' + (E.length - 80) + ' 個');
  console.log((E.length ? '✗' : '✓') + ' 秒懂 動畫 逐頁 檢查（' + SET + '）：' + n + ' 項，' + E.length + ' 個 失敗');
  process.exit(E.length ? 1 : 0);
})();
