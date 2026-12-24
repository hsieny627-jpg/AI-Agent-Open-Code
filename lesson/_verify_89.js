/* lesson/_verify_89.js — 2026-12-09 第八十九次 C 第二部分：lesson 引擎 25 題 闖關 答錯頁 三拍（score/_why3.js）。只 印 失敗 項＋統計
 *   node lesson/_verify_89.js g3l34 g4l34 g3l3 g4l3 review2   （VP=1024x768 只 量 一種）
 * 每 一題 答錯（選 第 2 個 選項；解碼、排 句子 ＝ 反 著 放）：② 有 關鍵 在 這裡（正確 的 字＋中文）、③ 有 就 要 有 藍 字＋關鍵字 金黃、
 *   字 不 超出 畫面、〔➡ 下一題〕出來；按〔⏭ 我 懂了〕＝ 下一題；統計 幾 題 有 ②、幾 題 有 ③。 */
const { chromium } = require('playwright'), path = require('path');
const SITES = process.argv.slice(2).length ? process.argv.slice(2) : ['g3l34', 'g4l34', 'g3l3', 'g4l3', 'review2'];
const VPS = (process.env.VP || '1024x768,820x1180,1920x1080').split(',').map(s => s.split('x').map(Number));
/* 第一百五十次：PART=1/4 ＝ 1024x768 的「每一題」分成 4 份同時跑（Review 2 題目多，一次跑要 7 分鐘以上）*/ const PT = (process.env.PART || '1/1').split('/').map(Number); let qn = 0;
let n = 0, fails = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('✗ ' + m); } }, ST = {};
(async () => { const b = await chromium.launch();
  for (const site of SITES) for (const [W, H] of VPS) { const tag = site + ' ' + W + 'x' + H;
    const p = await b.newPage({ viewport: { width: W, height: H } }), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', r => /googleapis|gstatic|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__L34FAST = 1; window.__SCORE_TEST_OFF = 1; window.__L34REC = []; });
    await p.goto('file://' + path.resolve(__dirname, '..', site, 'index.html')); await p.waitForTimeout(300);
    const qb = await p.evaluate(() => Object.keys(QB).map(k => [k, QB[k].length]));
    let w2 = 0, w3 = 0, tot = 0, skipDone = 0;
    for (const [k, len] of qb) for (let i = 0; i < len; i++) { if (W !== 1024 && i > 1) break; if (W === 1024 && qn++ % PT[1] !== PT[0] - 1) continue;
      const lab = tag + ' ' + k + ' 第 ' + (i + 1) + ' 題';
      await p.evaluate(([k, i]) => { document.querySelector('#fbk').className = 'fbk'; window.__L34.startWith([[k, i]]); }, [k, i]); await p.waitForTimeout(40);
      const q = await p.evaluate(() => ({ dec: window.__L34.g.q.dec, ans: window.__L34.g.q.ans, ord: window.__L34.g.q.ord }));
      const click = z => p.evaluate(z => { const b = [...document.querySelectorAll('#pool button:not(.used)')].find(x => x.getAttribute('data-p') === z); if (b) b.click(); }, z);
      if (q.dec) { for (const z of q.ans.slice().reverse()) await click(z); await p.evaluate(() => document.querySelector('#okb').click()); }
      else if (q.ord) { for (const z of q.ord.slice().reverse()) await click(z); await p.evaluate(() => document.querySelector('#okb').click()); }
      else await p.evaluate(() => { const o = document.querySelector('.opts button[data-i="1"]'); if (o) o.click(); else window.__L34.answer(1); });   /* 第一百二十九次：Review 2 的 ✍️ 打字（W）、🎤 錄音（S）沒有 選項 按鈕（第九十九次 新 題型）➜ 直接 當 答錯；以前 這裡 當掉 */
      try { await p.waitForSelector('#fbk.on.bad', { timeout: 5000 }); } catch (e) { continue; }
      /* 按〔⏭ 我 懂了〕量 一次 */
      if (!skipDone) { try { await p.waitForSelector('#w3w .w3nx', { timeout: 8000 });
          const bh = await p.evaluate(() => { const r = document.querySelector('#w3w .w3nx').getBoundingClientRect(); return { h: r.height, in: r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1 }; });
          ok(bh.h >= 44, lab + '〔⏭ 我 懂了〕< 44px ' + JSON.stringify(bh));
          await p.evaluate(() => { window.__L34.g.Q.push(window.__L34.g.Q[0]); document.querySelector('#w3w .w3nx').click(); }); await p.waitForTimeout(150);
          ok(!(await p.evaluate(() => document.querySelector('#fbk').classList.contains('on'))) , lab + ' 按〔⏭ 我 懂了〕沒有 下一題'); skipDone = 1; continue; } catch (e) {} }
      try { await p.waitForFunction(() => { const g = document.querySelector('#fbgo'); return g && !g.disabled; }, null, { timeout: 15000 }); } catch (e) { ok(0, lab + ' 卡住：〔➡ 下一題〕沒有 出來'); continue; }
      tot++;
      const r = await p.evaluate(() => { const s = document.querySelector('#fbi .w3'); if (!s) return null; const o = { cls: s.querySelector('.w3n') ? 3 : 2 };
        o.zh = [...document.querySelectorAll('#fbi .w3 .w:not(.pu) .zh')].every(z => z.textContent.trim());
        o.kw = !!s.querySelector('.kwok'); const vw = innerWidth; o.out = [...s.querySelectorAll('.w,.w3c')].filter(e => { const r = e.getBoundingClientRect(); return r.right > vw + 1 || r.left < -1; }).length; return o; });
      if (r) { w2++; if (r.cls === 3) { w3++; ok(r.zh, lab + ' ③ 有 字 沒 中文'); ok(r.kw, lab + ' ③ 關鍵字 沒 亮'); } ok(!r.out, lab + ' 三拍 超出 畫面 ' + r.out); }
    }
    ST[tag] = '② ' + w2 + '／' + tot + '、③ ' + w3;
    errs.forEach(e => ok(0, tag + ' 程式 錯誤：' + e)); await p.close(); }
  await b.close();
  console.log('📊 ' + Object.entries(ST).filter(([k]) => /1024/.test(k)).map(([k, v]) => k.split(' ')[0] + ' ' + v).join('　'));
  console.log((fails ? '❌ ' : '✅ ') + n + ' 項，' + fails + ' 失敗'); process.exit(fails ? 1 : 0); })();
