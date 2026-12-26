/* review2/_verify_133.js — 2026-12-19 第一百三十三次 量測（只 印 失敗＋一行 總結；不 送 真的 成績、不 碰 真的 Firebase）
 * ① 打完 一句 ➜ 立刻 錄 這 一句（一人：1 個 人 錄；兩人 一台 平板：兩個 人 都 錄 這 一句 才 打 下一句）
 * ② 📌 標題 不 錄；第 6 句 錄完 ➜ 📸 照片 門檻 那 一頁；做 一半（錄 到 一半）重新 打開 ＝ 接著 錄 同 一句
 * ③ 不能 錄音 的 平板：〔先 跳過 錄音〕＝ 後面 只 打字 ④ 每 一頁 都 沒有「戰神之路」入口（登入 列、做完 的 最後 一幕）
 * ⑤ 每 個 畫面：按鈕 不 超出 畫面。 SHOT=資料夾 存 截圖 */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const SHOT = process.env.SHOT || ''; let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) for (const mode of [1, 2]) { const tag = w + 'x' + h + (mode === 2 ? ' 兩人' : ' 一人');
    const ctx = await b.newContext({ viewport: { width: w, height: h } }); const p = await ctx.newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.addInitScript(() => { window.__R2OPEN = 1; window.__R2ANIOK = 1; window.__NOLAST = 1; window.__R2MOK = 1; });
    await p.route('**/*', r => /score\/url\.js|live\/fb\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.goto('file://' + __dirname + '/story.html'); await p.waitForTimeout(500);
    const shot = async nm => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.screenshot({ path: path.join(SHOT, nm + '_' + w + (mode === 2 ? '_2' : '_1') + '.png') }); } };
    const over = async nm => { const o = await p.evaluate(() => [...document.querySelectorAll('.scr.on button')].filter(e => { const r = e.getBoundingClientRect(); return r.width && e.offsetParent && (r.right > innerWidth + 1 || r.left < -1); }).map(e => e.textContent.trim().slice(0, 10))); ok(!o.length, tag + ' ' + nm + ' 按鈕 超出 畫面：' + o.join('｜')); };
    const setup = mode => p.evaluate(mode => { window.say = function (s, cb) { if (cb) setTimeout(cb, 10); }; window.sayAny = window.say; ST.ids = mode === 2 ? ['40230', '40229'] : ['40230']; ST.mode = mode; ST.__r = 1; ST.__g = 1; ST.ch = { pet: 'pig', sx: 'b', nm: 'Ken', pnm: 'Max', col: 'pink', lk: 'bread', cn: 'run fast' };
      REC.supported = function () { return true; }; window.spin = function (el, w, what, cb) { HIDE.rev = 1; el.className = 'turn'; cb(); }; scr('type'); typeGo(); document.querySelectorAll('.ov').forEach(o => o.classList.remove('on')); var o = document.getElementById('rulesov'); if (o) o.remove(); }, mode);
    const type = async li => { ok(await p.evaluate(li => !!document.querySelector('#type.on') && ST.li === li, li), tag + ' 沒有 到 ⌨️ 打 第 ' + li + ' 句');
      await p.evaluate(() => { var I = document.getElementById('inp'); I.disabled = false; I.value = lines()[ST.li].en; onType(); }); await p.waitForTimeout(60);
      const t = await p.evaluate(() => { var b = document.getElementById('tnext'); return b.hidden ? '' : b.textContent; }); return t; };
    const fakeRec = () => p.evaluate(() => { var sr = 16000, x = new Float32Array(sr * 1.2); for (var i = 0; i < x.length; i++) { var t = i / sr, f = 160 + 40 * Math.sin(t * 5); x[i] = 0.4 * (Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(4 * Math.PI * f * t)) * (0.6 + 0.4 * Math.sin(t * 9)); }
      var s = REC.score({ pcm: x, sr: sr }, null, { text: lines()[RC.li].en }); s.tot = 86; s.pron = 86; RC.last = { pcm: x, sr: sr }; recShow(s); return document.querySelector('#rres .big.b3').textContent; });
    await setup(mode);
    if (mode === 1) { const t0 = await type(0); ok(/打 第 1 句/.test(t0), tag + ' 📌 標題 打 對 的 按鈕 不是「打 第 1 句」：' + t0); await p.click('#tnext'); await p.waitForTimeout(80); ok(await p.evaluate(() => !!document.querySelector('#type.on') && ST.li === 1), tag + ' 📌 標題 打完 應該 直接 打 第 1 句（標題 不 錄）'); }
    for (let li = 1; li <= 6; li++) {
      const t = await type(li); ok(/🎤 錄 這 一句/.test(t), tag + ' 第 ' + li + ' 句 打 對 的 按鈕 不是「🎤 錄 這 一句」：' + t); if (li === 1) { await over('打字'); await shot('type'); }
      await p.click('#tnext'); await p.waitForTimeout(120);
      const who = mode === 2 ? (li % 2 ? [0, 1] : [1, 0]) : [0];
      for (let k = 0; k < who.length; k++) {
        ok(await p.evaluate(a => !!document.querySelector('#rec.on') && RC.li === a.li && RC.who === a.w && new RegExp('第 ' + a.li + ' 句').test(document.getElementById('rturn').textContent), { li, w: who[k] }), tag + ' 打完 第 ' + li + ' 句 沒有 立刻 錄 第 ' + li + ' 句（第 ' + (k + 1) + ' 位）');
        if (li === 1 && k === 0) { await over('錄音'); await shot('rec'); }
        if (li === 2 && k === 0) {   /* 做 一半：存 的 是「錄 第 2 句」*/
          const sv = await p.evaluate(() => { try { return JSON.parse(localStorage.getItem('r2s:' + ST.ids.slice().sort().join('+')) || 'null'); } catch (e) { return null; } });
          ok(sv && sv.stg === 'rec' && sv.li === 2 && sv.rbp && sv.rbp[0][1] && sv.rbp[0][1].tot === 86, tag + ' 做 一半 沒有 存 成「打到 第 2 句、接著 錄 第 2 句、第 1 句 的 分數 還在」：' + JSON.stringify(sv && { stg: sv.stg, li: sv.li })); }
        const bt = await fakeRec(); const want = k < who.length - 1 ? '錄 第 ' + li + ' 句' : li < 6 ? '打 第 ' + (li + 1) + ' 句' : '寵物 照片';
        ok(bt.indexOf(want) >= 0, tag + ' 第 ' + li + ' 句 錄完 的 按鈕 應該 有「' + want + '」：' + bt); if (li === 1 && k === 0) { await over('分數'); await shot('score'); }
        await p.evaluate(() => recNext()); await p.waitForTimeout(100); } }
    ok(await p.evaluate(() => !document.querySelector('#type.on') && !document.querySelector('#rec.on')), tag + ' 第 6 句 錄完 沒有 離開 打字／錄音');
    ok(await p.evaluate(m => { var P = persCalc(); return P.length === m && P.every(function (x) { return x.sp === 86 && x.nsp === 6; }); }, mode), tag + ' 每 個 人 應該 都 錄 6 句、平均 86');
    /* 沒有 戰神之路 入口 */
    ok(await p.evaluate(() => { var d = document.createElement('div'); d.innerHTML = '<a class="scH" data-rpg="1">戰神之路</a><a class="shgo" data-rpg="1">戰神之路 ➜</a>'; document.body.appendChild(d); var r = [].every.call(d.children, function (e) { return getComputedStyle(e).display === 'none'; }); d.remove(); return r; }), tag + ' 還 看得到「戰神之路」入口');
    /* 不能 錄音 的 平板 */
    if (w === 1180) { await setup(mode); await p.evaluate(() => { REC.supported = function () { return false; }; if (ST.mode === 1) lineNext(); });
      await type(1); await p.click('#tnext'); await p.waitForTimeout(100); ok(await p.evaluate(() => /不能 錄音/.test(document.getElementById('rbox').textContent)), tag + ' 不能 錄音 沒有 說明');
      await p.click('#rbox .big.b4'); await p.waitForTimeout(100); ok(await p.evaluate(() => !!document.querySelector('#type.on') && ST.li === 2 && RC.nomic === 1), tag + ' 跳過 錄音 以後 沒有 接著 打 第 2 句');
      const t2 = await type(2); ok(/下 一句/.test(t2) && !/🎤/.test(t2), tag + ' 不能 錄音：按鈕 還 寫 🎤：' + t2); await p.click('#tnext'); await p.waitForTimeout(80); ok(await p.evaluate(() => !!document.querySelector('#type.on') && ST.li === 3), tag + ' 不能 錄音：應該 直接 打 第 3 句'); }
    ok(!er.length, tag + ' 程式 錯誤：' + er.join('|').slice(0, 200)); await ctx.close(); }
  /* 每 一個 Review 2 網頁 都 有 藏 戰神之路 的 規則 */
  fs.readdirSync(__dirname).filter(f => /\.html$/.test(f)).forEach(f => ok(/\[data-rpg\],\.scH,\.shgo\{display:none!important\}/.test(fs.readFileSync(path.join(__dirname, f), 'utf8')), f + ' 沒有 藏「戰神之路」入口'));
  console.log((bad ? '❌' : '✅') + ' Review 2 第一百三十三次（打 一句 錄 一句、沒有 戰神之路）：' + n + ' 項，' + bad + ' 個 失敗'); await b.close(); process.exit(bad ? 1 : 0);
})();
