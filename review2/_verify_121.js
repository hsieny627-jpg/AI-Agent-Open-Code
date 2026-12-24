/* review2/_verify_121.js — 第一百二十一次：🎬 看懂 短文（how.html）、🗺 任務 地圖（大廳）、問卷 自動 帶 號碼（retro.html）。只 印 失敗＋一行。 */
const { chromium } = require('playwright'); const path = require('path');
const U = 'file://' + path.resolve(__dirname) + '/';
(async () => {
  const b = await chromium.launch(); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) { const w = W + '';
    const mk = async (init) => { const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.route(/script\.google\.com|firebase|gstatic|googleapis/, r => r.abort());
      await ctx.addInitScript('window.__R2OPEN=1;window.__HOWFAST=1;window.__NOFAIR=1;' + (init || '')); const p = await ctx.newPage(); const er = []; p.on('pageerror', e => er.push(e.message)); return { ctx, p, er }; };
    const fit = () => { const o = []; document.querySelectorAll('#hstage *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > innerWidth + 1 || r.left < -1)) o.push(e.className || e.tagName); }); return o.slice(0, 3); };
    /* ── 🎬 造句 版：7 幕 ── */
    { const { ctx, p, er } = await mk(''); await p.goto(U + 'how.html'); await p.waitForTimeout(900);
      const i0 = await p.evaluate(() => ({ c: document.querySelectorAll('.h7').length, n: !!document.querySelector('[data-h=n]'), sk: !!document.querySelector('.hskip') }));
      ok(i0.c === 7 && i0.n && !i0.sk, w + ' 介紹 頁 ' + JSON.stringify(i0));
      for (let i = 1; i <= 6; i++) { await p.evaluate(() => document.querySelector('[data-h=n]').click()); await p.waitForTimeout(300); await p.evaluate(() => { const a = document.querySelector('[data-h=all]'); if (a) a.click(); }); await p.waitForTimeout(250);
        if (i === 3) { await p.evaluate(() => { const c = document.querySelector('.hc[data-ck=sx][data-cv=g]'); if (c) c.click(); }); await p.waitForTimeout(300); await p.evaluate(() => { const a = document.querySelector('[data-h=all]'); if (a) a.click(); }); await p.waitForTimeout(250); }
        const r = await p.evaluate(fit0 => { const f = eval('(' + fit0 + ')'); const ws = [...document.querySelectorAll('#hstage .hbox .hw')], cs = [...document.querySelectorAll('.hc')], nx = document.querySelector('[data-h=n]');
          return { i: HOW.i, w: ws.length, zh: ws.every(x => x.querySelector('i') && x.querySelector('i').textContent.trim()), fs: Math.min(...ws.map(x => parseFloat(getComputedStyle(x.querySelector('b')).fontSize))), zf: Math.min(...ws.map(x => parseFloat(getComputedStyle(x.querySelector('i')).fontSize))),
            z: (document.querySelector('.hz') || {}).textContent || '', tip: (document.querySelector('#htip') || {}).textContent || '', cs: cs.length, ch: Math.min(...cs.map(x => x.getBoundingClientRect().height)), cf: Math.min(...cs.map(x => parseFloat(getComputedStyle(x.querySelector('b')).fontSize))),
            lock: nx && nx.disabled, out: f(), zoom: document.querySelectorAll('#hstage .wpz,#hstage [data-wpz]').length }; }, fit.toString());
        ok(r.i === i && r.w >= 3 && r.zh, w + ' 第 ' + i + ' 句 每 個 字 下面 中文 ' + JSON.stringify(r));
        ok(r.fs >= 34 && r.zf >= 19, w + ' 第 ' + i + ' 句 字 太 小 ' + r.fs + '／' + r.zf);
        ok(/＝/.test(r.z) && r.z.length > 5, w + ' 第 ' + i + ' 句 整句 中文 ' + r.z); ok(r.tip.length > 6, w + ' 第 ' + i + ' 句 重點');
        ok(r.cs >= 2 && r.cs <= 6 && r.ch >= 60 && r.cf >= 20, w + ' 第 ' + i + ' 句 選項 ' + JSON.stringify([r.cs, r.ch, r.cf]));
        ok(r.lock, w + ' 第 ' + i + ' 句 沒 選 就 可以 下一句'); ok(!r.out.length, w + ' 第 ' + i + ' 句 超出 畫面 ' + r.out);
        await p.evaluate(() => { const c = [...document.querySelectorAll('.hc:not(.sx)')]; c[c.length > 1 ? 1 : 0].click(); }); await p.waitForTimeout(350); await p.evaluate(() => { const a = document.querySelector('[data-h=all]'); if (a) a.click(); }); await p.waitForTimeout(200);
        ok(await p.evaluate(() => !document.querySelector('[data-h=n]').disabled), w + ' 第 ' + i + ' 句 選 了 還 鎖著'); }
      await p.evaluate(() => document.querySelector('[data-h=n]').click()); await p.waitForTimeout(500); await p.evaluate(() => { const a = document.querySelector('[data-h=all]'); if (a) a.click(); }); await p.waitForTimeout(400);
      const e = await p.evaluate(fit0 => { const f = eval('(' + fit0 + ')'); return { l: document.querySelectorAll('.hl1').length, big: /寫字 3 個 規則/.test(document.querySelector('.hctl .nx').textContent), seen: localStorage.getItem('r2how_seen'), pre: JSON.parse(localStorage.getItem('r2pre') || '{}').ch || {}, tx: [...document.querySelectorAll('.hl1')].map(x => [...x.querySelectorAll('.hw b')].map(b => b.textContent).join(' ')).join('|'), out: f() }; }, fit.toString());
      ok(e.l === 7 && e.big, w + ' 整篇 7 行 ' + JSON.stringify(e)); ok(e.seen === '1' && e.pre.sx === 'g' && e.pre.pet, w + ' 沒 記 看過／選 的 字 ' + JSON.stringify(e.pre));
      ok(/About My/.test(e.tx) && /Her name is/.test(e.tx) && /She ’s|She’s/.test(e.tx) && /She likes/.test(e.tx) && /She can/.test(e.tx), w + ' 女生 的 句子 ' + e.tx); ok(!e.out.length, w + ' 整篇 超出 ' + e.out);
      await p.evaluate(() => (HOW.i = HOW.SC.length + 4, HOW.done[HOW.i] = 1, HOW.draw(), document.querySelector('.hctl [data-h=go]').click())); await p.waitForTimeout(700); ok(/story\.html\?from=how/.test(p.url()), w + ' 看完 沒 去 寫 短文 ' + p.url());
      /* 選 的 字 帶 進 選 單字 頁 */
      const pk = await p.evaluate(() => { ST.mode = 1; ST.ids = ['41012']; pickGo(); return { gate: !!document.getElementById('r2ani98'), pet: ST.ch.pet, sx: ST.ch.sx, again: !!document.getElementById('r2howagain') }; });
      ok(!pk.gate && pk.pet === e.pre.pet && pk.sx === 'g', w + ' 選 的 字 沒 帶 過去 ' + JSON.stringify(pk)); ok(pk.again, w + ' 沒有〔🎬 再 看 一次〕');
      ok(!er.length, w + ' JS 錯誤 ' + er[0]); await ctx.close(); }
    /* ── 沒 看過 ＝ 先 看；back=1 看完 回 story.html?res=1 ── */
    { const { ctx, p, er } = await mk(''); await p.goto(U + 'story.html'); await p.waitForTimeout(500);
      const g = await p.evaluate(() => { ST.mode = 1; ST.ids = ['41012']; pickGo(); return !!document.getElementById('r2ani98'); }); ok(g, w + ' 沒 看過 動畫 卻 可以 寫');
      await p.goto(U + 'how.html?back=1'); await p.waitForTimeout(500); await p.evaluate(() => { HOW.i = 6; HOW.picked = { nm: 1, pet: 1, sx: 1, pnm: 1, col: 1, lk: 1, cn: 1 }; }); await p.evaluate(() => document.querySelector('[data-h=n]').click()); await p.waitForTimeout(600);
      await p.evaluate(() => { const a = document.querySelector('[data-h=all]'); if (a) a.click(); }); await p.waitForTimeout(300); await p.evaluate(() => (HOW.i = HOW.SC.length + 4, HOW.done[HOW.i] = 1, HOW.draw(), document.querySelector('.hctl [data-h=go]').click())); await p.waitForTimeout(600);
      ok(/story\.html\?res=1/.test(p.url()), w + ' back=1 沒 回 story.html?res=1 ' + p.url()); ok(!er.length, w + ' JS 錯誤 ' + er[0]); await ctx.close(); }
    /* ── 📒 複習 版（自己 的 短文）➜ 25 題 ── */
    { const { ctx, p, er } = await mk("localStorage.setItem('score_id_g4',JSON.stringify('41012'));localStorage.setItem('r2my:41012',JSON.stringify(['About My Cat','My name is Amy.','I have a cat.','Her name is Coco.',\"She's white.\",'She likes fish.','She can jump.']));");
      await p.goto(U + 'how.html?my=1&to=25'); await p.waitForTimeout(900);
      for (let i = 1; i <= 6; i++) { await p.evaluate(() => document.querySelector('[data-h=n]').click()); await p.waitForTimeout(300); await p.evaluate(() => { const a = document.querySelector('[data-h=all]'); if (a) a.click(); }); await p.waitForTimeout(250);
        const r = await p.evaluate(() => ({ tx: [...document.querySelectorAll('#hstage .hbox .hw b')].map(b => b.textContent).join(' '), q: (document.querySelector('.hq') || {}).textContent || '', lock: document.querySelector('[data-h=n]').disabled, cs: document.querySelectorAll('.hc').length }));
        ok([/My name is Amy/, /I have a cat/, /Her name is Coco/, /She ?’s white/, /She likes fish/, /She can jump/][i - 1].test(r.tx), w + ' 複習 第 ' + i + ' 句 不是 自己 的 ' + r.tx);
        ok(/點 出/.test(r.q) && r.lock && !r.cs, w + ' 複習 第 ' + i + ' 句 問法 ' + JSON.stringify(r));
        const zh = (r.q.match(/「(.+?)」/) || [])[1];
        const wrong = await p.evaluate(z => { const ws = [...document.querySelectorAll('#hstage .hbox .hw')]; const no = ws.find(x => x.querySelector('i').textContent.trim() !== z); no.click(); return document.querySelector('[data-h=n]').disabled; }, zh);
        ok(wrong, w + ' 複習 第 ' + i + ' 句 點 錯 也 過');
        await p.evaluate(z => { const ws = [...document.querySelectorAll('#hstage .hbox .hw')]; ws.find(x => x.querySelector('i').textContent.trim() === z).click(); }, zh); await p.waitForTimeout(300); await p.evaluate(() => { const a = document.querySelector('[data-h=all]'); if (a) a.click(); }); await p.waitForTimeout(200);
        ok(await p.evaluate(() => !document.querySelector('[data-h=n]').disabled), w + ' 複習 第 ' + i + ' 句 點 對 還 鎖著（' + zh + '）'); }
      await p.evaluate(() => document.querySelector('[data-h=n]').click()); await p.waitForTimeout(500); await p.evaluate(() => { const a = document.querySelector('[data-h=all]'); if (a) a.click(); }); await p.waitForTimeout(300);
      ok(await p.evaluate(() => !!localStorage.getItem('r2myrev:41012')), w + ' 複習 沒 記'); await p.evaluate(() => (HOW.i = HOW.SC.length + 4, HOW.done[HOW.i] = 1, HOW.draw(), document.querySelector('.hctl [data-h=go]').click())); await p.waitForTimeout(900);
      ok(/index\.html\?go=g/.test(p.url()), w + ' 複習 完 沒 去 25 題 ' + p.url()); ok(!er.length, w + ' JS 錯誤 ' + er[0]); await ctx.close(); }
    /* ── 🗺 任務 地圖（學生）── */
    const stu = "window.__R2STU=1;window.__R2TM={'410':'1'};localStorage.setItem('score_id_g4',JSON.stringify('41012'));localStorage.setItem('score_ok_g4','1');";
    const yes = p => p.evaluate(() => { [...document.querySelectorAll('button')].forEach(b => { if (/是，繼續/.test(b.textContent)) b.click(); }); });
    const map = p => p.evaluate(() => { const m = document.getElementById('r2map'); if (!m) return null; const r = m.getBoundingClientRect(), g = document.getElementById('r2mgo'), gr = g && g.getBoundingClientRect();
      return { st: [...m.querySelectorAll('.mst')].map(x => (x.classList.contains('dn') ? 'd' : x.classList.contains('now') ? 'n' : 'l')).join(''), go: g ? g.getAttribute('href') : '', gh: gr ? gr.height : 0, gf: g ? parseFloat(getComputedStyle(g).fontSize) : 0, out: r.right > innerWidth + 1 || r.left < -1,
        tf: Math.min(...[...m.querySelectorAll('.mst .t')].map(x => parseFloat(getComputedStyle(x).fontSize))), fold: getComputedStyle(document.querySelector('#lobby .r2x')).display === 'none', more: getComputedStyle(document.getElementById('r2more')).display !== 'none', cheer: !!document.getElementById('r2cheer'), sk: !!document.getElementById('r2msk') }; });
    { const { ctx, p, er } = await mk(stu); await p.goto(U + 'index.html'); await p.waitForTimeout(900); await yes(p); await p.waitForTimeout(1800);
      let m = await map(p); ok(m && m.st === 'nlllll' && /how\.html$/.test(m.go), w + ' 地圖 第 1 步 ' + JSON.stringify(m)); ok(m && m.gh >= 72 && m.gf >= 26 && m.tf >= 16 && !m.out, w + ' 地圖 大小 ' + JSON.stringify(m)); ok(m && m.fold && !m.more && !m.cheer, w + ' 還 沒 寫 短文 就 看到 其他 按鈕 ' + JSON.stringify(m));
      await p.evaluate(() => localStorage.setItem('r2how_seen', '1')); await p.waitForTimeout(1800); m = await map(p);
      ok(m.st === 'dnllll' && /story\.html\?pre=1/.test(m.go) && m.cheer, w + ' 看完 動畫 ➜ 解鎖 寫 短文＋🔓 ' + JSON.stringify(m));
      const ch = await p.evaluate(() => { const o = document.getElementById('r2cheer'), t = o.innerText; document.getElementById('r2cno').click(); return t; }); ok(/做完 了/.test(ch) && /解鎖/.test(ch) && /寫 我 的 短文/.test(ch), w + ' 🔓 的 字 ' + ch);
      await p.evaluate(() => localStorage.setItem('r2st:41012', '1')); await p.waitForTimeout(1800); m = await map(p);
      ok(/^dd/.test(m.st) && !m.more && m.fold, w + ' 寫完 ➜ 下一步（第一百二十七次：其他 按鈕 一律 藏）' + JSON.stringify(m)); await p.evaluate(() => { const c = document.getElementById('r2cno'); if (c) c.click(); });
      if (m.sk) { await p.click('#r2msk', { force: true }); await p.waitForTimeout(400); m = await map(p); }
      ok(m.st === 'dddnll' && /how\.html\?my=1&to=25/.test(m.go), w + ' 第 4 步 ＝ 複習＋25 題 ' + JSON.stringify(m));
      await p.evaluate(() => localStorage.setItem('r2x:41012', '1')); await p.waitForTimeout(1800); await p.evaluate(() => { const c = document.getElementById('r2cno'); if (c) c.click(); }); m = await map(p);
      ok(m.st === 'ddddnl' && /adv=1/.test(m.go), w + ' 第 5 步 ＝ 進階（第一百二十七次 對調）' + JSON.stringify(m));
      await p.evaluate(() => localStorage.setItem('r2stn:41012', '2')); await p.waitForTimeout(1800); await p.evaluate(() => { const c = document.getElementById('r2cno'); if (c) c.click(); }); m = await map(p);
      ok(m.st === 'dddddn' && /retro\.html\?back=1&id=41012/.test(m.go), w + ' 第 6 步 ＝ 問卷 帶 號碼 ' + JSON.stringify(m));
      await p.evaluate(() => localStorage.setItem('r2rt:41012', '1')); await p.waitForTimeout(1800); await p.evaluate(() => { const c = document.getElementById('r2cno'); if (c) c.click(); });
      ok(await p.evaluate(() => /全部 完成/.test(document.getElementById('r2map').innerText)), w + ' 全部 完成'); ok(!er.length, w + ' JS 錯誤 ' + er[0]); await ctx.close(); }
    /* 老師 電腦 ＝ 全部 解鎖；其他 按鈕 先 收起來，按〔⚙ 老師 專用〕才 出現（第一百二十七次）*/
    { const { ctx, p, er } = await mk(''); await p.goto(U + 'index.html'); await p.waitForTimeout(1200);
      const f0 = await p.evaluate(() => { const g = getComputedStyle(document.getElementById('goG')).display === 'none' && getComputedStyle(document.getElementById('goT')).display === 'none' && getComputedStyle(document.querySelector('#lobby .r2x')).display === 'none'; const m = document.getElementById('r2more'); const v = !!m.offsetParent; m.click(); return g && v; }); ok(f0, w + ' 老師 電腦 一 進來 也 只有 地圖＋〔⚙ 老師 專用〕'); await p.waitForTimeout(200);
      const t = await p.evaluate(() => ({ lk: document.querySelectorAll('#r2map .mst:not(.open):not(.now):not(.dn)').length, x: getComputedStyle(document.querySelector('#lobby .r2x')).display !== 'none', g: getComputedStyle(document.getElementById('goG')).display !== 'none' }));
      ok(!t.lk && t.x && t.g, w + ' 老師 電腦 ' + JSON.stringify(t)); ok(!er.length, w + ' JS 錯誤 ' + er[0]); await ctx.close(); }
    /* ── 問卷：帶 號碼 進來 不用 打；做完 記＋回 地圖 ── */
    { const { ctx, p, er } = await mk('window.__RTOPEN=1;'); await p.goto(U + 'retro.html?back=1&id=41012'); await p.waitForTimeout(500); await p.click('#go', { force: true }); await p.waitForTimeout(400);
      ok(await p.evaluate(() => !document.querySelector('.kp') && /41012/.test(document.querySelector('.pg').textContent)), w + ' 問卷 還 要 打 號碼');
      for (let i = 0; i < 6; i++) { await p.evaluate(() => document.querySelector('.row.cur .op:nth-child(2)').click()); await p.waitForTimeout(80); await p.evaluate(() => document.querySelector('.row.cur .op:nth-child(4)').click()); await p.waitForTimeout(520); }
      const f = await p.evaluate(() => ({ k: !!localStorage.getItem('r2rt:41012'), t: (document.getElementById('nx') || {}).textContent || '' })); ok(f.k && /回 任務 地圖/.test(f.t), w + ' 問卷 做完 ' + JSON.stringify(f));
      await p.click('#nx', { force: true }); await p.waitForTimeout(500); ok(/index\.html/.test(p.url()), w + ' 問卷 沒 回 大廳'); ok(!er.length, w + ' JS 錯誤 ' + er[0]); await ctx.close(); }
  }
  await b.close(); console.log((bad ? '❌' : '✅') + ' Review 2 第一百二十一次：' + n + ' 項，' + bad + ' 個 失敗');
})();
