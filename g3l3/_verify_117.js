/* g3l3/_verify_117.js — 第一百一十七次 三年級 第三課〔基本〕6 個 主題 的 新 功能 量測（只 印 失敗 項＋一行 總結）
 *   node g3l3/_verify_117.js
 * 量：入口 頁（6 張 卡、?g=3／4 只 留 自己 年級 的〔🏠〕、不 超出）✕ 三種 螢幕；
 *   ✍️ 手指 四線格：用 HW 字母 樣子 真的 寫（電腦 辨認，不是 假 的）➜ 寫 對 ＝ 答對、寫 錯 字母 ＝ 答錯；有 ’ 的 字（I’m）沒 按〔’〕＝ 答錯；
 *   🎤 說：在家 有 麥克風 ＝ 錄音 鍵；⚡ 老師 選「選 句子」(SPKMODE a) ＝ 3 個 選項；沒 麥克風 ＝ 自動 選 句子；
 *   📖 短文 框、🔊 聽 一個 聲音 按鈕；四年級 學生 登入 ＝ 成績 g4gm_l3-bN；⚡ 老師 換 主題 ＝ 平板 自己 跳 到 那 一個 主題；大螢幕〔🧱 基本〕6 個 主題 按鈕＋🎤 兩種。 */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0;
const ok = (c, m) => { n++; if (!c) E.push(m); };
const VPS = [[1024, 768], [820, 1180], [1920, 1080]];
(async () => {
  const b = await chromium.launch();
  const page = async (vp, init) => { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.errs = errs;
    await p.route('**/*', r => /googleapis|gstatic|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(init || (() => { window.__L34FAST = 1; window.__SCORE_TEST_OFF = 1; })); return p; };
  for (const vp of VPS) { const tag = vp.join('×');
    /* 入口 頁 */
    for (const g of ['3', '4']) { const p = await page(vp); await p.goto('file://' + path.join(ROOT, 'g3l3', 'b', 'index.html') + '?g=' + g); await p.waitForTimeout(200);
      const r = await p.evaluate(() => ({ cards: document.querySelectorAll('a[href*="/index.html?home=1"]').length, h3: !!document.getElementById('h3'), h4: !!document.getElementById('h4'), sw: document.documentElement.scrollWidth, iw: innerWidth }));
      ok(r.cards === 6, tag + ' 入口 不是 6 張 卡 ' + r.cards); ok(g === '3' ? r.h3 && !r.h4 : r.h4 && !r.h3, tag + ' ?g=' + g + ' 〔🏠〕不對 ' + JSON.stringify(r)); ok(r.sw <= r.iw + 1, tag + ' 入口 超出 左右');
      ok(!p.errs.length, tag + ' 入口 程式 錯誤 ' + p.errs[0]); await p.close(); }
    /* ✍️ 真的 寫 */
    for (const [t, k] of [[1, 'H'], [3, 'H'], [4, 'H']]) { const p = await page(vp); await p.goto('file://' + path.join(ROOT, 'g3l3', 'b' + t, 'index.html')); await p.waitForTimeout(200);
      const len = await p.evaluate(k => QB[k].length, k);
      for (let i = 0; i < len; i++) for (const mode of ['right', 'wrong', 'noap']) {
        const q = await p.evaluate(([k, i]) => { document.querySelector('#fbk').className = 'fbk'; window.__L34.startWith([[k, i]]); return window.__L34.g.q; }, [k, i]);
        const ap = /[’']/.test(q.hw); if (mode === 'noap' && !ap) continue;
        await p.waitForTimeout(80);
        const lab = tag + ' 主題 ' + t + ' ✍️ ' + q.hw + ' ' + mode;
        const vis = await p.evaluate(() => { const c = document.querySelector('#hwpad canvas'), r = c.getBoundingClientRect(), k = document.querySelector('#okb').getBoundingClientRect(); return { w: r.width, x: r.right <= innerWidth + 1, ok: k.bottom <= innerHeight + 1 && k.width > 0 }; });
        ok(vis.w >= 280 && vis.x && vis.ok, lab + ' 四線格／〔寫好了〕看不到 ' + JSON.stringify(vis));
        await p.evaluate(([w, mode]) => { let L = w.replace(/[^A-Za-z]/g, ''); if (mode === 'wrong') L = L.slice(0, -1) + (L.slice(-1) === 'x' ? 'o' : 'x');
          let x = .4, all = []; for (const c of L) { const T = HW.T[c][0], xs = T.flat().map(q => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs); all = all.concat(T.map(s => s.map(q => [q[0] - x0 + x, q[1]]))); x += (x1 - x0) + .35; }
          window.__L34.g.hwPad.set(all); if (mode !== 'noap' && /[’']/.test(w)) document.querySelector('#hwap').click(); document.querySelector('#okb').click(); }, [q.hw, mode]);
        await p.waitForSelector('#fbk.on', { timeout: 5000 }).catch(() => {});
        const cls = await p.getAttribute('#fbk', 'class'); ok(mode === 'right' ? /good/.test(cls) : /bad/.test(cls), lab + ' 判斷 錯：' + cls + '（電腦 認 成 ' + await p.evaluate(() => window.__L34.g.my || '') + '）');
        const sk7 = await p.evaluate(() => { const R = window.__L34.g.rec || []; const r = R[R.length - 1] || []; return typeof r[7] === 'string' ? r[7] : ''; });
        ok(/^\*[A-Za-z]:/.test(sk7), lab + ' 筆畫 沒 存 進 成績（q[7]，lesson 只 存 座標、重播 ＝ 平均 速度）：' + sk7.slice(0, 30)); }
      ok(!p.errs.length, tag + ' 主題 ' + t + ' 程式 錯誤 ' + p.errs[0]); await p.close(); }
    /* 🎤 說：在家（有 麥克風）、⚡ a、沒 麥克風 */
    for (const md of ['home', 'a', 'nomic']) { const p = await page(vp, md === 'nomic' ? (() => { window.__L34FAST = 1; window.__SCORE_TEST_OFF = 1; window.__SPKNO = 1; }) : undefined);
      await p.goto('file://' + path.join(ROOT, 'g3l3', 'b6', 'index.html')); await p.waitForTimeout(200);
      for (const k of ['V', 'Y']) { const r = await p.evaluate(([k, md]) => { if (md === 'a') window.SPKMODE = 'a'; window.REC = window.REC || {}; document.querySelector('#fbk').className = 'fbk'; window.__L34.startWith([[k, 0]]);
          return { rec: !!document.getElementById('spkR'), opts: document.querySelectorAll('.opts button').length }; }, [k, md]);
        ok(md === 'home' ? r.rec && !r.opts : !r.rec && r.opts === 3, tag + ' 🎤 ' + md + ' ' + k + ' 不對 ' + JSON.stringify(r)); }
      /* 📖 短文、🔊 一個 聲音 */
      if (md === 'home') { const q = await p.evaluate(() => { window.__L34.startWith([['Q', 0]]); return { psg: !!document.querySelector('.psg'), t: (document.querySelector('.psg') || {}).textContent || '' }; });
        ok(q.psg && /Leo/.test(q.t), tag + ' 📖 短文 框 沒有 ' + JSON.stringify(q));
        const u = await p.evaluate(() => { window.__L34.startWith([['O', 0]]); return window.__L34.g.q.lisu; }); ok(fs.existsSync(path.join(ROOT, 'g3l3', 'b6', u)), tag + ' 🔊 聲音 檔 沒有 ' + u); }
      ok(!p.errs.length, tag + ' 🎤 ' + md + ' 程式 錯誤 ' + p.errs[0]); await p.close(); }
  }
  /* 四年級 學生 ＝ g4gm_l3-bN；三年級 ＝ g3gm_l3-bN */
  for (const [id, want] of [['40312', 'g4gm_l3-b2'], ['30412', 'g3gm_l3-b2']]) { const p = await page([1024, 768]); await p.goto('file://' + path.join(ROOT, 'g3l3', 'b2', 'index.html')); await p.waitForTimeout(150);
    const s = await p.evaluate(id => { window.SCID = id; return CFG.set; }, id); ok(s === want, '登入 ' + id + ' 成績 代號 應該 ' + want + '：' + s); await p.close(); }
  /* ⚡ 老師 換 主題 ➜ 跳 頁；同 一個 主題 ＝ 開始；SPKMODE */
  { const p = await page([1024, 768]); await p.goto('file://' + path.join(ROOT, 'g3l3', 'b1', 'index.html') + '?live=0303'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { const t = Date.now(); lOn({ on: 1, set: 'l3b', pk: 1, t, sp: 'b', d: 600000 }); return { sp: window.SPKMODE }; }); ok(r.sp === '', '⚡ sp b ＝ 錄音，SPKMODE 應該 空 ' + JSON.stringify(r));
    await p.evaluate(() => lOn({ on: 1, set: 'l3b', pk: 1, t: Date.now() + 1, sp: 'a', d: 600000 })); ok(await p.evaluate(() => window.SPKMODE) === 'a', '⚡ sp a ＝ 選 句子');
    await Promise.all([p.waitForURL(/b4\/index\.html\?live=0303/, { timeout: 5000 }).catch(() => ok(0, '⚡ 換 主題 4 沒有 跳 頁：' + p.url())), p.evaluate(() => lOn({ on: 1, set: 'l3b', pk: 4, t: Date.now(), sp: 'a' }))]);
    await p.close(); }
  /* 大螢幕：〔🧱 基本〕方框 */
  { const p = await page([1920, 1080], () => { window.__FDALL = 1; }); await p.goto('file://' + path.join(ROOT, 'live', 'host.html')); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { H.cls = '303'; CRS.cls = '303'; CRS.set = 'l3b'; CRS.min = 0; crDraw(); const k = document.querySelectorAll('[data-l3k]').length, s = document.querySelectorAll('[data-l3s]').length;
      document.querySelector('[data-l3k="5"]').click(); document.querySelector('[data-l3s="b"]').click(); return { k, s, min: crMin(), on5: document.querySelector('[data-l3k="5"]').classList.contains('on'), onb: document.querySelector('[data-l3s="b"]').classList.contains('on'), l3k: CRS.l3k, l3s: CRS.l3s }; });
    ok(r.k === 6 && r.s === 2 && r.min === 10 && r.on5 && r.onb && r.l3k === '5' && r.l3s === 'b', '大螢幕 〔🧱 基本〕方框 不對 ' + JSON.stringify(r));
    const st = fs.readFileSync(path.join(ROOT, 'live', 'index.html'), 'utf8'); const lv = /function LVPAGE\([\s\S]*?\n\s*if\([\s\S]*?\n/.exec(st);   /* 2026-12-25：哪一個任務在哪一頁 ＝ LVPAGE（live/_xlive_rt.js）*/ ok(lv && new Function(lv[0] + ';return LVPAGE')()('l3b', '0304', '2') === 'g3l3/b2/index.html', '平板 沒有 跳 到 g3l3/bN');
    ok(!p.errs.length, '大螢幕 程式 錯誤 ' + p.errs[0]); await p.close(); }
  await b.close();
  E.slice(0, 60).forEach(e => console.log('❌ ' + e)); console.log('g3l3 基本 6 主題（第一百一十七次）量測 ' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0);
})();
