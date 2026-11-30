/* g4l3/_verify.js — 四年級 第三課 秒懂 動畫＋25 題 闖關 量測（第六十六次）。只 印 失敗 項＋一行 總結。node g4l3/_verify.js
 * 量：① 動畫 每 一頁：沒有 null、英文 字 在 同一條 線、每個 字 下面 有 中文、不 超出 畫面、〔▶ 進入 下一頁〕唸完 才 能 按
 *     ② 闖關：25 題、每 一題 選項 4 個 不 重複、按鈕 ≧ 60px、不 超出；答錯 ＝ 綠底 解說（逐字 中文、整句 中文、💡）唸完 才 能 下一題
 *     ③ 結束：錯題 每 一題 聽完 才 能 再 玩；沒有 JS 錯誤。三種 螢幕（1024×768、820×1180、1920×1080）*/
const { chromium } = require('playwright'), path = require('path');
const E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
(async () => { const br = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const tag = vp.join('×');
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/^https?:\/\//, r => r.abort());
    await ctx.addInitScript(() => { const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, Math.min(30, (ms || 0) * .05), ...a);
      HTMLMediaElement.prototype.play = function () { const a = this; st(() => a.onended && a.onended(), 20); return Promise.resolve(); }; });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'index.html')); await p.waitForTimeout(300);
    await p.click('#goAni'); const N = await p.evaluate(() => SC.length);
    for (let i = 0; i < N; i++) {
      let r = null; for (let t = 0; t < 400; t++) { await p.waitForTimeout(20); r = await p.evaluate(() => !document.getElementById('cNext').disabled); if (r) break; }
      ok(r, tag + ' 動畫 第 ' + (i + 1) + ' 頁 下一頁 一直 鎖著');
      const m = await p.evaluate(() => { const c = document.getElementById('card'), out = []; if (/\bnull\b|undefined|NaN/.test(c.innerText)) out.push('出現 null');
        c.querySelectorAll('.row').forEach(r => { const ws = [...r.children], off = e => { let y = 0; while (e && e !== r) { y += e.offsetTop; e = e.offsetParent; } return y; }, bs = ws.map(w => { const b = w.querySelector('b'); return off(b) + b.offsetHeight; });
          if (Math.max(...bs) - Math.min(...bs) > 3) out.push('英文 不在 同一條 線'); ws.forEach(w => { if (!w.querySelector('i').textContent.trim()) out.push('沒有 中文：' + w.textContent); }); });
        c.querySelectorAll('*').forEach(e => { const b = e.getBoundingClientRect(); if (b.width && (b.right > innerWidth + 2 || b.left < -2)) out.push('超出：' + (e.className || e.tagName)); });
        return [...new Set(out)]; });
      m.forEach(x => ok(false, tag + ' 動畫 第 ' + (i + 1) + ' 頁 ' + x)); n++;
      await p.evaluate(() => document.getElementById('cNext').click()); }
    ok(await p.evaluate(() => document.getElementById('game').classList.contains('on')), tag + ' 動畫 最後 沒有 進 闖關');
    const qn = await p.evaluate(() => G.Q.length); ok(qn === 25, tag + ' 不是 25 題：' + qn);
    for (let k = 0; k < 25; k++) {
      await p.waitForTimeout(60);
      const s = await p.evaluate(() => { const b = [...document.querySelectorAll('.opts button')]; return { n: b.length, u: new Set(b.map(x => x.textContent)).size, h: Math.min(...b.map(x => x.getBoundingClientRect().height)), over: b.filter(x => x.getBoundingClientRect().right > innerWidth + 1).length, txt: document.getElementById('qbox').innerText }; });
      ok(s.n === 4 && s.u === 4, tag + ' 第 ' + (k + 1) + ' 題 選項 不是 4 個 不 重複'); ok(s.h >= 60, tag + ' 第 ' + (k + 1) + ' 題 按鈕 太 小 ' + s.h); ok(!s.over, tag + ' 第 ' + (k + 1) + ' 題 選項 超出'); ok(!/null|undefined/.test(s.txt), tag + ' 第 ' + (k + 1) + ' 題 出現 null');
      const wrong = k % 3 === 0; await p.evaluate(w => { document.querySelector('.opts [data-i="' + (w ? 1 : 0) + '"]').click(); }, wrong);
      let g = null; for (let t = 0; t < 300; t++) { await p.waitForTimeout(20); g = await p.evaluate(() => { const b = document.getElementById('fbgo'); return b && !b.disabled ? { z: document.querySelector('#fbi .az').textContent, w: document.querySelectorAll('#fbrow .w').length, zh: [...document.querySelectorAll('#fbrow .w i')].every(i => i.textContent.trim()), t: document.getElementById('fbi').innerText } : null; }); if (g) break; }
      ok(g && g.w > 0 && g.zh && /[一-鿿]/.test(g.z), tag + ' 第 ' + (k + 1) + ' 題 解說頁 不對 ' + JSON.stringify(g));
      ok(g && !/null|undefined/.test(g.t), tag + ' 第 ' + (k + 1) + ' 題 解說頁 出現 null');
      await p.evaluate(() => document.getElementById('fbgo').click()); }
    await p.waitForTimeout(100); ok(await p.evaluate(() => document.getElementById('end').classList.contains('on')), tag + ' 25 題 做完 沒有 結束頁');
    const wl = await p.evaluate(() => ({ n: document.querySelectorAll('#wl div').length, dis: document.getElementById('again').disabled })); ok(wl.n >= 8 && wl.dis, tag + ' 錯題 總複習 不對 ' + JSON.stringify(wl));
    for (const b of await p.$$('#wl button')) { await b.click(); await p.waitForTimeout(60); }
    ok(!(await p.evaluate(() => document.getElementById('again').disabled)), tag + ' 錯題 都 聽完 了 還是 不能 再 玩');
    errs.forEach(e => ok(false, tag + ' JS 錯誤：' + e)); await ctx.close(); }
  await br.close(); E.slice(0, 40).forEach(e => console.log('✗ ' + e)); console.log((E.length ? '✗' : '✓') + ' 四年級 第三課：' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0); })();
