/* lesson/_verify_140.js — 第一百四十次：秒懂 頁 母音 正後方 的 n（後面 不是 母音）＝ 老師 錄音 s_nv；其他 的 n 照舊
 * node lesson/_verify_140.js　（三種 螢幕 ✕ 7 個 網站；只 印 失敗＋一行 總結；擋 外部 網路；假 Audio）*/
const path = require('path'), fs = require('fs'), { chromium } = require('playwright'); const ROOT = path.join(__dirname, '..');
const PT = (process.env.PART || '1/1').split('/').map(Number); let CB = 0;   /* 第一百五十次：PART=1/8 … 8/8 ＝ 分 8 份同時跑 */
const F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
const PG = ['dream/write.html?g=4', 'review1/badminton.html', 'g3l34/index.html', 'g4l34/teach/index.html', 'reading/index.html', 'phonics/index.html', 'review2/story.html', 'sentences/unit1.html'];
/* [字, 應該 有 幾 個 s_nv, 應該 有 幾 個 不是 s_nv 的 n（s_n／s_en）] */
const WS = [['ten', 1, 0], ['nine', 1, 1], ['in', 1, 0], ['panda', 1, 0], ['want', 1, 0], ['banana', 0, 2], ['name', 0, 1], ['no', 0, 1], ['badminton', 2, 0], ['kitchen', 1, 0], ['dining', 0, 1], ['can', 1, 0], ['thin', 1, 0], ['nurse', 0, 1], ['run', 1, 0], ['friend', 1, 0]];
(async () => { const st = fs.statSync(path.join(ROOT, 'phonics/au/s_nv.mp3')); ok(st.size > 3000, 's_nv.mp3 太 小');
  const b = await chromium.launch(); let seen = {};
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) { const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.route('**/*', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
    await ctx.addInitScript(() => { window.__DROPEN = 1; window.__DRFAST = 1; window.__R2OPEN = 1; window.__R2TM = 1; window.__AU = []; var ST0 = window.setTimeout; window.setTimeout = function (f, ms) { return ST0(f, (ms || 0) / 5); };   /* 第一百五十次：只量聲音的順序，計時器加快 5 倍 */
      window.Audio = function (src) { var a = { src: src || '', paused: true, ended: false, setAttribute: function () {}, pause: function () {}, play: function () { if (/^data:/.test(a.src)) return Promise.resolve(); /* 第一百五十次：同一個播放器換 src ➜ 播的那一刻才看是哪一個檔 */ window.__AU.push(String(a.src).replace(/^.*\//, '').replace('.mp3', '')); setTimeout(function () { if (a.onended) a.onended(); }, 30); return Promise.resolve(); } }; return a; }; });
    for (const pg of PG) { if (CB++ % PT[1] !== PT[0] - 1) continue; const p = await ctx.newPage(); p.on('dialog', d => d.dismiss().catch(() => {})); await p.goto('file://' + ROOT + '/' + pg); await p.waitForTimeout(500); const tag = W + 'x' + H + ' ' + pg + ' ';
      if (!(await p.evaluate(() => typeof window.WPOP === 'function'))) { ok(false, tag + '沒有 秒懂 頁'); await p.close(); continue; }
      let done = 0; for (const [w, NV, NO] of WS) { await p.evaluate(w => { window.WPOP(w, '中文', ''); }, w); await p.waitForTimeout(350);
        const has = await p.evaluate(() => { const e = document.getElementById('wpH'); return !!(e && e.offsetParent); });
        if (!has) { await p.evaluate(() => { document.querySelector('#wpop .wpx').click(); }); continue; }
        await p.evaluate(() => { var b2 = document.getElementById('wpH2'); if (b2 && /兩回/.test(b2.textContent)) b2.click(); }); await p.waitForTimeout(80);
        await p.evaluate(() => { window.__AU.length = 0; document.getElementById('wpH').click(); });
        const fin = await p.waitForFunction(() => document.querySelector('#wpG.fin'), null, { timeout: 30000 }).then(() => 1, () => 0); await p.waitForTimeout(150);
        const au = await p.evaluate(() => window.__AU.filter(x => /^s_/.test(x)));
        const nv = au.filter(x => x === 's_nv').length, no = au.filter(x => x === 's_n' || x === 's_en').length;
        ok(fin, tag + w + ' 沒 演完'); ok(nv === NV && no === NO, tag + w + '：s_nv ' + nv + '（要 ' + NV + '）、其他 n ' + no + '（要 ' + NO + '）：' + au.join(' ')); done++; seen[w] = 1;
        await p.evaluate(() => { var b2 = document.getElementById('wpH2'); if (b2 && !/兩回/.test(b2.textContent)) b2.click(); document.querySelector('#wpop .wpx').click(); }); await p.waitForTimeout(80); }
      ok(done >= 1, tag + '沒有 一個 字 量到'); await p.close(); }
    await ctx.close(); }
  await b.close(); ok(PT[1] > 1 || Object.keys(seen).length >= 10, '量到 的 字 太 少：' + Object.keys(seen).join(' '));
  F.forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 第一百四十次 母音 正後方 的 n ＝ s_nv：' + n + ' 項 ' + F.length + ' 失敗（量到 ' + Object.keys(seen).join(' ') + '）'); process.exit(F.length ? 1 : 0); })();
