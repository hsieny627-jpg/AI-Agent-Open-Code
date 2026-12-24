/* lesson/_verify.js — 句型 秒懂 動畫＋25 題 闖關 量測（2026-12-02 第六十七次）。只 印 失敗 項＋一行 總結。
 *   node lesson/_verify.js g3l34     （或 g4l3）；VP=1024x768 只 量 一種 螢幕
 * 量：每 一頁 動畫（老師 版 全部、學生 版 一頁 一頁 走 完）✕〔無〕〔雙語注音〕〔KK〕：演 完、沒有 超出 畫面、每 個 字 有 中文、同 一句 的 中文 在 同 一條 線、
 *   注音／KK／IPA 每 個 發音 字母 都 有、聲音 都 有 檔；闖關 每 一題 答對／答錯（解碼、排 句子 真的 點）、答對／答錯 頁、25 題 全部 走 完、錯題 聽完 才 能 再 玩。 */
const { chromium } = require('playwright');
const path = require('path');
const dir = path.resolve(__dirname, '..', process.argv[2] || 'g3l34');
const VPS = (process.env.VP || '1024x768,820x1180,1920x1080').split(',').map(s => s.split('x').map(Number));
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) { fails.push(m); if (process.env.LOG) require('fs').appendFileSync(process.env.LOG, '❌ ' + m + '\n'); } };
const prog = m => { if (process.env.LOG) require('fs').appendFileSync(process.env.LOG, '… ' + m + '\n'); };
(async () => {
  const b = await chromium.launch();
  for (const [W, H] of VPS) {
    const tag = W + 'x' + H;
    const p = await b.newPage({ viewport: { width: W, height: H } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', r => /googleapis|gstatic|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__L34FAST = 1; window.__DRNOWARM = 1; window.__SCORE_TEST_OFF = 1; window.__L34REC = []; });   /* 量測 絕對 不 送 真的 成績 */
    await p.goto('file://' + dir + '/index.html'); await p.waitForTimeout(300);
    const info = await p.evaluate(() => ({ sc: SC.length, stu: STU.length, qb: Object.keys(QB).map(k => [k, QB[k].length]) }));
    /* 量 一頁 動畫 */
    const chk = async (lab, md) => p.evaluate(([lab, md]) => {
      const out = [], card = document.querySelector('#card'), ctl = document.querySelector('#ani .ctl').getBoundingClientRect(), vw = innerWidth;
      [...card.querySelectorAll('.w,.eqm,.traps div,.cap,.az.on,.an.on,.ah,.pg')].forEach(el => { const r = el.getBoundingClientRect(); if (r.width === 0) return;
        if (r.right > vw + 1 || r.left < -1) out.push(lab + ' 超出 左右：' + (el.getAttribute('data-w') || el.textContent.slice(0, 20)));
        if (r.bottom > ctl.top + 2) out.push(lab + ' 蓋到 下面 按鈕：' + (el.getAttribute('data-w') || el.className + ' ' + el.textContent.slice(0, 20))); });
      [...card.querySelectorAll('.w:not(.pu)')].forEach(w => { if (!w.querySelector('.zh').textContent.trim() && (window.NOZH || []).indexOf(String(w.getAttribute('data-w')).toLowerCase()) < 0) out.push(lab + ' 沒有 中文：' + w.getAttribute('data-w')); });
      if (/null|undefined/.test(card.textContent)) out.push(lab + ' 畫面 有 null／undefined');
      [...card.querySelectorAll('.row')].forEach(r => { const zs = [...r.querySelectorAll('.w .zh')].filter(z => z.textContent.trim()).map(z => { let y = 0, e = z; while (e && e !== card) { y += e.offsetTop; e = e.offsetParent; } return Math.round(y); });
        if (zs.length && Math.max(...zs) - Math.min(...zs) > 3) out.push(lab + ' 中文 不在 同一條 線：' + r.textContent.slice(0, 30)); });
      if (md !== '0') [...card.querySelectorAll('.w:not(.pu) .gp')].forEach(g => { if (/\b(x|apo|gsp)\b/.test(g.className)) return; const tl = g.querySelectorAll('.tl');
        if (!tl.length) out.push(lab + ' 字母 沒有 音標：' + g.textContent); tl.forEach(t => { const v = t.querySelector(md === 'kk' ? '.k' : md === 'ip' ? '.p' : '.z'); if (!v || !v.textContent.trim() || getComputedStyle(v).display === 'none') out.push(lab + ' 音標 沒 顯示：' + g.textContent); }); });
      (window.__L34SAID || []).forEach(s => { if (!s[1]) out.push(lab + ' 沒有 聲音 檔：' + s[0]); }); window.__L34SAID = [];
      return out; }, [lab, md]);
    for (const md of ['0', 'zh', 'kk']) { prog(tag + ' 動畫 ' + md);
      for (let i = 0; i < info.sc; i++) {
        await p.evaluate(([i, md]) => { window.__L34.playMode('T', i); document.querySelector('#ani .mdsw button[data-md="' + md + '"]').click(); }, [i, md]);
        try { await p.waitForFunction(() => !window.__L34.A.busy, null, { timeout: 20000 }); } catch (e) { ok(0, tag + ' ' + md + ' 第 ' + (i + 1) + ' 頁 沒 演完'); continue; }
        await p.waitForTimeout(450);
        (await chk(tag + ' ' + md + ' 老師 版 第 ' + (i + 1) + ' 頁', md)).forEach(f => ok(0, f)); ok(1);
      }
    }
    /* 學生 版：一頁 一頁 走 完 */
    await p.evaluate(() => { document.querySelector('#ani .mdsw button[data-md="0"]').click(); window.__L34.A.seen = {}; window.__L34.playMode('S', STU[0]); });
    for (let k = 0; k < info.stu; k++) {
      try { await p.waitForFunction(() => !window.__L34.A.busy && !document.querySelector('#cNext').disabled, null, { timeout: 30000 }); } catch (e) { ok(0, tag + ' 學生 版 第 ' + (k + 1) + ' 頁 沒 解鎖'); break; }
      (await chk(tag + ' 學生 版 第 ' + (k + 1) + ' 頁', '0')).forEach(f => ok(0, f)); ok(1);
      const t = await p.textContent('#cNext'); ok(k + 1 < info.stu ? /下一頁/.test(t) : /開始 25 題/.test(t), tag + ' 學生 版 按鈕 字：' + t);
      if (k + 1 < info.stu) await p.evaluate(() => document.querySelector('#cNext').click());
    }
    /* 闖關：每 一題 */
    const qchk = async lab => p.evaluate(lab => { const out = [], vw = innerWidth;
      const q = window.__L34.g.q; if (q.o && !q.hw && !q.hws && !q.spc && !q.typ && !q.ord && !q.dec && !(q.spk && document.getElementById('spkR')) && document.querySelectorAll('.opts button').length !== (q.o.join('') === '⭕❌' || q.o.join('') === '❌⭕' ? 2 : q.o3 ? 3 : 4))   /* 第七十一次：⭕❌ 題（課本 Review 2 聽 ○ ✕）＝ 2 個 */ out.push(lab + ' 選項 不是 4 個');
      [...document.querySelectorAll('#game .qbox *')].forEach(el => { const r = el.getBoundingClientRect(); if (r.width && (r.right > vw + 1 || r.left < -1)) out.push(lab + ' 超出：' + el.className + ' ' + el.textContent.slice(0, 20)); });
      if (/null|undefined/.test(document.querySelector('#qbox').textContent)) out.push(lab + ' null');
      if (q.o) q.o.forEach(o => { if (!q.pics && /[一-鿿]/.test(o) && !window.__ZHOK) {} });
      return out; }, lab);
    const fbchk = async lab => { try { await p.waitForFunction(() => !document.querySelector('#fbgo').disabled, null, { timeout: 15000 }); } catch (e) { return [lab + ' 答對／答錯 頁 按鈕 沒 解鎖']; }
      return p.evaluate(lab => { const out = [], vw = innerWidth; [...document.querySelectorAll('#fbi .w')].forEach(w => { const r = w.getBoundingClientRect(); if (r.right > vw + 1 || r.left < -1) out.push(lab + ' 答案 頁 超出：' + w.getAttribute('data-w'));
        if (!w.classList.contains('in')) out.push(lab + ' 答案 頁 字 看不到（沒有 in）：' + w.textContent.slice(0, 20)); /* 2026-12-25 第一百五十次：第③步的句子以前一直看不到 */
        if (!w.classList.contains('pu') && !w.querySelector('.zh').textContent.trim() && (window.NOZH || []).indexOf(String(w.getAttribute('data-w')).toLowerCase()) < 0) out.push(lab + ' 答案 頁 沒 中文：' + w.getAttribute('data-w')); });
        [...document.querySelectorAll('#fbi .row')].forEach(r => { const zs = [...r.querySelectorAll('.w .zh')].filter(z => z.textContent.trim()).map(z => Math.round(z.offsetTop + z.parentNode.offsetTop)); if (zs.length && Math.max(...zs) - Math.min(...zs) > 3) out.push(lab + ' 答案 頁 中文 不 同 一條 線'); });
        (window.__L34SAID || []).forEach(s => { if (!s[1]) out.push(lab + ' 沒有 聲音 檔：' + s[0]); }); window.__L34SAID = []; return out; }, lab); };
    const full = tag === '1024x768';
    for (const [k, len] of info.qb) { prog(tag + ' 題型 ' + k);
      for (let i = 0; i < len; i++) {
        if (!full && i > 1) break;
        for (const right of [true, false]) {
          if (!right && !full && i > 0) continue; if (!right && full && i % 3) continue;
          const lab = tag + ' 題型 ' + k + ' 第 ' + (i + 1) + ' 題 ' + (right ? '答對' : '答錯');
          await p.evaluate(([k, i]) => { document.querySelector('#fbk').className = 'fbk'; window.__L34.startWith([[k, i]]); }, [k, i]); await p.waitForTimeout(60);
          (await qchk(lab)).forEach(f => ok(0, f)); ok(1);
          const q = await p.evaluate(() => window.__L34.g.q);
          if (q.dec) { const want = right ? q.ans : q.ans.slice().reverse();
            for (const z of want) await p.evaluate(z => { const b = [...document.querySelectorAll('#pool button:not(.used)')].find(x => x.getAttribute('data-p') === z); if (b) b.click(); }, z);
            await p.evaluate(() => document.querySelector('#okb').click()); }
          else if (q.ord) { const want = right ? q.ord : q.ord.slice().reverse(); for (const z of want) await p.evaluate(z => { const b = [...document.querySelectorAll('#pool button:not(.used)')].find(x => x.getAttribute('data-p') === z); if (b) b.click(); }, z); await p.evaluate(() => document.querySelector('#okb').click()); }
          else if (q.hw) { await p.evaluate(([r, w]) => { const L = w.replace(/[^A-Za-z]/g, ''); window.__HWFAKE = r ? L : L.slice(0, -1) + 'x'; if (r && /[’']/.test(w)) document.querySelector('#hwap').click(); document.querySelector('#okb').click(); window.__HWFAKE = null; }, [right, q.hw]); }   /* 第一百一十七次 ✍️ 手指 四線格（量測 不 真的 寫：假 的 辨認 結果）*/
          else if (q.spc) { for (let j = 0; j < q.spc.length; j++) await p.evaluate(c => document.querySelector('#spco button[data-c="' + c + '"]').click(), right || j ? q.spc[j][0] : q.spc[j][1]); }   /* 🔤 一格 一格 選 字母 */
          else if (q.hws) { await p.evaluate(([r, w]) => { window.__HWFAKE = r ? w : w.charAt(0).toLowerCase() + w.slice(1).replace(/[.?!]$/, ''); document.querySelector('#okb').click(); window.__HWFAKE = null; }, [right, q.hws]); if (!right) { const ov = await p.waitForSelector('.cdov', { timeout: 2000 }).catch(() => null); ok(ov, lab + ' 寫錯 沒有 手寫 秒懂 動畫'); await p.evaluate(() => { const b = document.querySelector('#cdgo'); if (b) { b.disabled = false; b.click(); } }); } }   /* 第一百一十九次 E ✍️ 一個 字 一格 寫 整句（量測 用 假 的 辨認 結果）*/
          else if (q.typ && q.strict) { await p.fill('#typi', right ? q.typ : q.typ.toLowerCase().replace(/\.$/, '')); await p.evaluate(() => document.querySelector('#okb').click()); if (!right) { const ov = await p.waitForSelector('.cdov', { timeout: 2000 }).catch(() => null); ok(ov, lab + ' 打錯 沒有 iPad 鍵盤 秒懂 動畫'); await p.evaluate(() => { const b = document.querySelector('#cdgo'); if (b) { b.disabled = false; b.click(); } }); } }   /* ⌨️ 整句：大寫、’、句點 都 要 對；第一百一十九次 打錯 先 演 鍵盤 動畫 */
          else if (q.typ) { await p.fill('#typi', right ? q.typ.toUpperCase() + '.' : q.typ + 'x'); await p.evaluate(() => document.querySelector('#okb').click()); }   /* 第九十九次 ✍️ 寫：大寫、句點 不 算 錯 */
          else if (q.spk && await p.$('#spkR')) { await p.evaluate(r => { window.__SPKFAKE = r ? 85 : 40; document.querySelector('#spkR').click(); }, right); }   /* 🎤 說：假 的 分數（量測 不 開 麥克風）*/
          else await p.evaluate(r => document.querySelector('.opts button[data-i="' + (r ? 0 : 1) + '"]').click(), right);
          try { await p.waitForSelector('#fbk.on', { timeout: 5000 }); } catch (e) {}
          const cls = await p.getAttribute('#fbk', 'class'); ok(right ? /good/.test(cls) : /bad/.test(cls), lab + ' 答對／答錯 判斷 錯：' + cls);
          (await fbchk(lab)).forEach(f => ok(0, f)); ok(1);
        }
      }
    }
    /* 25 題 全部 走 完 */
    await p.evaluate(() => { document.querySelector('#fbk').className = 'fbk'; window.__L34.startGame(); });
    for (let k = 0; k < 25; k++) {
      try { await p.waitForFunction(k => { const g = window.__L34.g; return g.k === k && !g.lock && document.querySelector('#qbox').children.length; }, k, { timeout: 15000 }); } catch (e) { ok(0, tag + ' 25 題 第 ' + (k + 1) + ' 題 沒 出來'); break; }
      await p.evaluate(k => { document.querySelector('#fbi').innerHTML = ''; window.__L34.answer(k % 4 ? 0 : 1); }, k);
      try { await p.waitForFunction(() => { const b = document.querySelector('#fbgo'); return b && !b.disabled; }, null, { timeout: 15000 }); } catch (e) { ok(0, tag + ' 25 題 第 ' + (k + 1) + ' 題 卡住'); break; }
      await p.evaluate(() => document.querySelector('#fbgo').click());
    }
    await p.waitForTimeout(300);
    ok(await p.isVisible('#end'), tag + ' 25 題 做完 沒有 結束 頁');
    const nw = await p.evaluate(() => document.querySelectorAll('#wl div').length); ok(nw === 7, tag + ' 錯題 數 應該 7：' + nw);
    ok(await p.isDisabled('#again'), tag + ' 錯題 還 沒 聽 就 能 再 玩');
    for (let k = 0; k < nw; k++) { await p.evaluate(k => document.querySelector('#wl div[data-k="' + k + '"] button').click(), k); await p.waitForTimeout(300); }
    /* 2026-12-17 第一百二十四次：每 一題 要 聽 3 次（●●●，score/_l3.js）才 解鎖 ➜ 量測 用 __L3FAST 快轉 */
    ok(await p.evaluate(() => { const d = document.querySelectorAll('#end .l3d'); return d.length >= 7 && [].every.call(d, x => x.children.length === 3); }), tag + ' 錯題 每 一題 沒有 3 顆 燈');
    await p.evaluate(() => { window.__L3FAST = 1; }); await p.waitForFunction(() => !document.querySelector('#again').disabled && document.querySelectorAll('#end .l3d i:not(.on)').length === 0, null, { timeout: 60000 }).catch(() => {});
    ok(!(await p.isDisabled('#again')), tag + ' 錯題 都 聽完 還是 不能 再 玩');
    errs.forEach(e => ok(0, tag + ' 程式 錯誤：' + e));
    await p.close();
  }
  await b.close();
  fails.slice(0, 60).forEach(f => console.log('❌ ' + f));
  console.log(path.basename(dir) + ' 量測 ' + n + ' 項，' + fails.length + ' 個 失敗');
  process.exit(fails.length ? 1 : 0);
})();
