/* lesson/_verify_132.js — 第一百三十二次：單字 秒懂 頁〔👂 聽音 拼字〕＋ 字 最後 的 r ＝ ㄦ 的 聲音（s_rr）
 * 第一步：只 有 底線（一個 聲音 一條）、看不到 任何 字母 和 符號；第二步：同樣 的 聲音 再 唸 一次、字母 出現；最後 金框。
 * node lesson/_verify_132.js　（三種 螢幕 ✕ 6 個 網站 ✕ 4 個 字；只 印 失敗＋一行 總結；擋 掉 外部 網路；聲音 用 假 的 Audio 記 下來）*/
const path = require('path'), { chromium } = require('playwright'); const ROOT = path.join(__dirname, '..');
const PT = (process.env.PART || '1/1').split('/').map(Number); let CB = 0;   /* 第一百五十次：PART=1/8 … 8/8 ＝ 分 8 份同時跑 */
const F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
const PG = ['dream/write.html?g=4', 'review1/badminton.html', 'g3l34/index.html', 'reading/index.html', 'phonics/index.html', 'review2/story.html', 'sentences/unit1.html'].filter(x => !process.env.PG || x.indexOf(process.env.PG) >= 0);   /* PG=review1 ＝ 只 量 那 一個 */
const WS = [['player', 5, 1], ['car', 3, 1], ['fish', 3, 0], ['teacher', 5, 1], ['red', 3, 0], ['badminton', 0, 0], ['tall', 0, 0], ['happy', 0, 0], ['monster', 0, 1], ['rules', 0, 0], ['park', 0, 2], ['short', 0, 2], ['very', 0, 0], ['dream', 0, 0], ['three', 0, 0]];   /* 第一百三十三次（老師 Q7 乙）：2 ＝ r 在 中間、前面 是 母音、後面 不是 母音 ＝ ㄦ（s_rr），不是 最後 一個 聲音 */   /* N ＝ 0：不 寫死 幾 個 聲音，只 要求 底線 條數 ＝ 畫面 上 寫 的 數字（每 個 網站 的 字典 不同）*/
(async () => { const b = await chromium.launch();
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) { const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.route('**/*', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
    await ctx.addInitScript(() => { window.__DROPEN = 1; window.__DRFAST = 1; window.__R2OPEN = 1; window.__R2TM = 1; window.__AU = [];
      window.Audio = function (src) { var a = { src: src || '', paused: true, ended: false, setAttribute: function () {}, pause: function () {}, play: function () { if (/^data:/.test(a.src)) return Promise.resolve(); /* 第一百五十次：同一個播放器換 src ➜ 播的那一刻才看是哪一個檔 */ window.__AU.push(String(a.src).replace(/^.*\//, '').replace('.mp3', '')); setTimeout(function () { if (a.onended) a.onended(); }, 40); return Promise.resolve(); } }; return a; }; });
    for (const pg of PG) { if (CB++ % PT[1] !== PT[0] - 1) continue; const p = await ctx.newPage(); p.on('dialog', d => d.dismiss().catch(() => {})); await p.goto('file://' + ROOT + '/' + pg); await p.waitForTimeout(500); const tag = W + 'x' + H + ' ' + pg + ' ';
      if (!(await p.evaluate(() => typeof window.WPOP === 'function'))) { ok(false, tag + '沒有 秒懂 頁'); await p.close(); continue; }
      let done = 0; for (const [w, N, rr] of WS) { const T = tag + w + '：'; await p.evaluate(w => { window.WPOP(w, '中文', ''); }, w); await p.waitForTimeout(500);
        const bt = await p.evaluate(() => { const e = document.getElementById('wpH'); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return { in: r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1, h: r.height, t: e.textContent }; });
        if (!bt) { /* 這 一頁 的 字典 沒有 這 個 字 ＝ 按鈕 藏起來（夢想 寫 短文 頁 一定 要 有）*/ ok(pg.indexOf('dream') < 0 || /^(red|car|fish|badminton|tall|happy|monster|rules|park|short|very|dream|three)$/.test(w), T + '沒有〔👂 聽音 拼字〕'); await p.evaluate(() => { document.querySelector('#wpop .wpx').click(); }); continue; } done++;
        ok(bt.in && bt.h >= 56 && /聽音/.test(bt.t), T + '〔👂 聽音 拼字〕超出 畫面 或 太 小');
        await p.evaluate(() => { window.__AU.length = 0; window.__S1 = { maxU: 0, seen: 0, sym: 0, ticks: 0 }; document.getElementById('wpH').click();
          window.__IV = setInterval(function () { var o = document.getElementById('wpop'); if (!o.classList.contains('mhe1')) return; var S = window.__S1; S.ticks++; S.au1 = window.__AU.length;
            var L = [].slice.call(o.querySelectorAll('#wpG .wpl[data-n]')); S.maxU = Math.max(S.maxU, L.filter(function (e) { return e.classList.contains('hu'); }).length);
            L.forEach(function (e) { var cs = getComputedStyle(e); if (cs.visibility !== 'hidden' && !/, 0\)$|transparent/.test(cs.color)) S.seen++; });
            [].forEach.call(o.querySelectorAll('#wpG .wpc, #wpG .wph'), function (e) { if (getComputedStyle(e).visibility !== 'hidden') S.sym++; }); }, 30); });
        const fin = await p.waitForFunction(() => document.querySelector('#wpG.fin'), null, { timeout: 30000 }).then(() => 1, () => 0); await p.waitForTimeout(250);
        const r = await p.evaluate(() => { clearInterval(window.__IV); const o = document.getElementById('wpop'), b = o.querySelector('.wpb').getBoundingClientRect(); return { S: window.__S1, au: window.__AU.slice(), left: o.querySelectorAll('.hu,.wprh').length, cap: document.getElementById('wpHC').textContent, in: b.left >= -1 && b.right <= innerWidth + 1 && b.top >= -1 && b.bottom <= innerHeight + 1, sw: document.querySelector('#wpop .wpb').scrollWidth <= document.querySelector('#wpop .wpb').clientWidth + 2 }; });
        ok(fin, T + '沒有 演 到 最後（金框）'); ok(r.S.ticks > 2, T + '第一步 太 快 量不到'); ok(r.S.seen === 0, T + '第一步 看得到 字母（應該 只有 底線）'); ok(r.S.sym === 0, T + '第一步 看得到 注音／音標');
        const N2 = N || +((/\d+/.exec(r.cap) || [])[0] || -1); ok(r.S.maxU === N2 && N2 >= 2, T + '底線 ' + r.S.maxU + ' 條（應該 ' + N2 + ' 個 聲音）');
        const au = r.au.filter(x => /^s_/.test(x)), a1 = au.slice(0, au.length / 2), a2 = au.slice(au.length / 2);
        ok(au.length >= N2 * 2 && a1.join() === a2.join(), T + '兩 步 唸 的 聲音 不 一樣：' + au.join(' '));
        ok(rr === 2 ? a1.indexOf('s_rr') > 0 && a1.indexOf('s_rr') < a1.length - 1 && a1.indexOf('s_r') < 0 : rr ? a1[a1.length - 1] === 's_rr' : au.indexOf('s_rr') < 0, T + '最後 的 r 的 聲音 不對：' + a1.join(' '));
        ok(r.left === 0, T + '演 完 還 有 藏起來 的 字母'); ok(new RegExp(String(N2)).test(r.cap), T + '最後 沒 寫 幾 個 聲音：' + r.cap); ok(r.in && r.sw, T + '秒懂 頁 超出 畫面');
        /* 切換 鈕：直接 從 第二回（只 唸 一輪、一開始 就 是 底線 ➜ 字母）；量 完 切 回來 */
        if (w === 'player' || done === 1) { await p.evaluate(() => { window.__AU.length = 0; document.getElementById('wpH2').click(); }); await p.waitForTimeout(120);
          const c2 = await p.evaluate(() => ({ cap: document.getElementById('wpHC').textContent, b: document.getElementById('wpH2').textContent, hu: document.querySelectorAll('#wpop .hu').length }));
          ok(/第二回/.test(c2.cap) && /直接 第二回/.test(c2.b) && c2.hu === N2, T + '切換 鈕 沒有 直接 從 第二回 開始：' + c2.cap + '｜' + c2.b + '｜底線 ' + c2.hu);
          const f2 = await p.waitForFunction(() => document.querySelector('#wpG.fin'), null, { timeout: 30000 }).then(() => 1, () => 0); const au2 = await p.evaluate(() => window.__AU.filter(x => /^s_/.test(x)));
          ok(f2 && au2.join() === a1.join(), T + '直接 第二回：聲音 不對 ' + au2.join(' '));
          await p.evaluate(() => { document.getElementById('wpH2').click(); }); await p.waitForTimeout(100); ok(await p.evaluate(() => /兩回/.test(document.getElementById('wpH2').textContent)), T + '切換 鈕 切 不 回 兩回'); }
        await p.evaluate(() => { document.querySelector('#wpop .wpx').click(); }); await p.waitForTimeout(120);
        ok(await p.evaluate(() => !document.getElementById('wpHC').textContent && !document.querySelector('#wpop .hu')), T + '關掉 以後 沒 清 乾淨'); }
      ok(done >= 1, tag + '10 個 字 都 沒有〔👂 聽音 拼字〕'); await p.close(); }
    await ctx.close(); }
  await b.close(); F.forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 第一百三十二次〔👂 聽音 拼字〕＋字尾 r：' + n + ' 項 ' + F.length + ' 失敗'); process.exit(F.length ? 1 : 0); })();
