/* review2/_verify_149.js — 2026-12-24 第一百四十九次：像 真的 學生 一樣 從 大廳 登入 走 到 後測（假 Firebase、假 伺服器、假 麥克風；不 送 真的）。
 *   node review2/_verify_149.js pair 1180x820｜pair 820x1180｜solo 1180x820｜alone 820x1180　（pair ＝ 兩人 一台；alone ＝ 兩人 的 班 但 自己 一台；solo ＝ 老師 設 一人 一台）
 *   SHOT=資料夾 ＝ 存 截圖。不 給 參數 ＝ 四 種 一起 跑。 */
const X = require('./_e2e149.js'), path = require('path'), fs = require('fs'), cp = require('child_process');
const A = process.argv.slice(2);
if (!A.length) { const L = [['pair', '1180x820'], ['pair', '820x1180'], ['alone', '1180x820'], ['solo', '820x1180']]; let k = 0, bad = 0; L.forEach(a => { const c = cp.spawn('node', [__filename].concat(a), { stdio: 'inherit' }); c.on('exit', x => { if (x) bad++; if (++k === L.length) process.exit(bad ? 1 : 0); }); }); return; }
const KIND = A[0], [W, H] = A[1].split('x').map(Number), SHOT = process.env.SHOT || '', TAG = KIND + ' ' + A[1], UPTO = process.env.UPTO || '';
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + TAG + '：' + m); } }; const PORT = 9000 + process.pid % 1000;
(async () => {
  const s = await X.server(PORT), b = await X.browser(path.join(X.ROOT, 'review2/_t/fake_ken.wav')), U = 'http://localhost:' + PORT + '/review2/';
  const db = X.DB({ rooms: { 9000: { r2open: { 402: 'pp' }, r2mode: { 402: KIND === 'solo' ? '1' : '2' }, r2adv: { 402: process.env.ADV === 'q' ? 'q' : '2' } } } })   /* ADV=q ＝ 先後測、第二篇選做（402 班現在的順序，老師 12/27）；沒寫 ＝ 先第二篇再後測（其他班）*/, sc = [], ctx = await X.context(b, W, H, db, sc), p = await ctx.newPage();
  const IDS = KIND === 'pair' ? ['40205', '40206'] : ['40205'];
  p.on('pageerror', e => ok(0, '程式 錯誤 ' + p.url().split('/').pop() + ' ' + e.message)); p.on('dialog', d => d.accept());
  await p.addInitScript(() => { window.__HOWFAST = 1; window.__L3FAST = 1; window.__R2NOW = Date.UTC(2026, 11, 24, 6, 0);   /* 下午 2:00 */
    HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => { try { a.dispatchEvent(new Event('ended')); } catch (e) {} }, 25); return Promise.resolve(); };   /* 聲音 很快 唸完（真的 播 有 別的 量測）*/ });
  let sn = 0; const shot = async nm => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.screenshot({ path: path.join(SHOT, KIND + '_' + W + '_' + String(++sn).padStart(2, '0') + '_' + nm + '.png') }); } };
  /* 畫面 上 的 按鈕：不 超出 左右、不 互相 蓋住 正中央 */
  const lay = async nm => { const o = await p.evaluate(() => [...document.querySelectorAll('button,a')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 20 && r.height > 20 && getComputedStyle(e).visibility !== 'hidden' && (r.right > innerWidth + 2 || r.left < -2); }).map(e => (e.id || '') + e.textContent.trim().slice(0, 12))); ok(!o.length, nm + ' 按鈕 超出 畫面：' + o.join('｜')); await shot(nm); };
  const until = async (f, ms, m, a) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await p.evaluate(f, a)) return true; } catch (e) {} await p.waitForTimeout(100); } ok(0, m + '（' + p.url().split('/').pop() + '）'); await shot('FAIL'); throw new Error(m); };
  const step = m => { if (process.env.LOG) console.log(new Date().toISOString().slice(11, 19), TAG, m); };
  const key = async id => { for (const c of id) await X.tap(p, '.sclog button[data-k="' + c + '"]'); await X.tap(p, '.sclog button[data-k="ok"]'); };
  /* ── 前測／後測：一位 一位 做完 ── */
  const test = async F => { for (let k = 0; k < IDS.length; k++) { const id = IDS[k];
      await until(() => /test\.html/.test(location.href) && document.querySelector('.scr.on'), 8000, F + ' 沒有 打開'); await p.waitForTimeout(500);
      const t0 = Date.now(); let last = '', seen = {};
      while (Date.now() - t0 < 120000) { let st; try { st = await p.evaluate(() => ({ s: (document.querySelector('.scr.on') || {}).id, i: typeof T !== 'undefined' ? T.ii : -1, si: typeof T !== 'undefined' ? T.si : -1, ty: typeof T !== 'undefined' && ITEMS[T.ii] ? ITEMS[T.ii].type : '', rl: [...document.querySelectorAll('[id*=rules]')].some(e => e.offsetParent || getComputedStyle(e).position === 'fixed' && getComputedStyle(e).display !== 'none'), who: typeof me === 'function' ? me() : '' })); } catch (e) { await p.waitForTimeout(100); continue; }
        const k9 = st.s + (st.s === 'tst' ? st.ty : ''); if (!seen[k9 + st.rl]) { seen[k9 + st.rl] = 1; if (k === 0) await lay(F + '_' + k9 + (st.rl ? '_rules' : '')); }
        if (st.s === 'done') break; ok(st.who === id, F + ' 應該 是 ' + id + ' 在 做，現在 是 ' + st.who);
        if (await p.evaluate(() => { const o = document.querySelector('#fairov.on'); if (!o) return 0; [...o.querySelectorAll('.fr-c')].forEach(b => { if (!b.disabled) b.click(); }); return 1; }).catch(() => 0)) { await p.waitForTimeout(150); continue; }   /* ⚖️ 第一百五十次：公平動畫 */
        if (st.rl) { await p.evaluate(() => { const b = [...document.querySelectorAll('[id*=rules] button')].filter(x => x.offsetParent && !x.disabled).pop(); if (b) b.click(); }); await p.waitForTimeout(150); continue; }
        if (st.s === 'intro') { await X.tap(p, '#igo', 900).catch(() => 0); await p.waitForTimeout(250); } else if (st.s === 'hand') { await X.tap(p, '#hand .big', 900).catch(() => 0); await p.waitForTimeout(250); } else if (st.s === 'sv') { await X.tap(p, '#sfaces .face:nth-child(' + (1 + (st.si + k) % 3) + ')'); await p.waitForTimeout(420); }
        else if (st.s === 'svo') { await p.fill('#sotxt', '我 喜歡 錄音'); await X.tap(p, '#svo .big'); } else if (st.s === 'tin') await X.tap(p, '#tin .big');
        else if (st.s === 'tst') { if (st.ty === 'wr') { const v = await p.evaluate(k => k ? ITEMS[T.ii].ans.toLowerCase() : ITEMS[T.ii].ans, F === 'pre' ? 1 : 0); await p.fill('#winp', v); await X.tap(p, '#wgo'); await p.waitForTimeout(400); }
          else if (st.ty === 'sp') { await X.tap(p, '#sgo'); await until(() => document.querySelector('#sres .recing'), 6000, F + ' 錄音 沒有 開始'); await p.waitForTimeout(1500); if (await p.evaluate(() => !!document.querySelector('#sres .recing .big'))) await X.tap(p, '#sres .recing .big', 1500).catch(() => 0);   /* 唸 完 停 一下 ＝ 自己 會 停 */ await until(() => !document.getElementById('snext') || !document.getElementById('snext').hidden || /沒有 聽到/.test(document.getElementById('sres').textContent), 12000, F + ' 錄音 以後 沒有 下一題'); if (await p.evaluate(() => !document.getElementById('snext').hidden)) await X.tap(p, '#snext'); await p.waitForTimeout(200); }
          else { await p.evaluate(o => 0, 0); const good = F === 'post' || (st.i + k) % 2; await X.tap(p, await p.evaluate(g => { const x = ITEMS[T.ii]; return '#tbody .opt[data-w="' + (g ? x.o[0] : x.o[1]).replace(/"/g, '\\"') + '"]'; }, good)); await p.waitForTimeout(520); } }
        else await p.waitForTimeout(150); }
      await until(() => document.querySelector('#done.on'), 3000, F + ' 沒有 做完'); await p.waitForTimeout(900); if (k === 0) await lay(F + '_done');
      ok(await p.evaluate(i => new RegExp(i).test(document.getElementById('dwho').textContent), id), F + ' 完成 頁 號碼 不是 ' + id);
      const nx = await p.evaluate(() => document.getElementById('dnext').textContent); ok(k < IDS.length - 1 ? /換 🅱/.test(nx) : /回|看/.test(nx), F + ' 做完 的 按鈕 不對：' + nx); await X.tap(p, '#dnext'); await p.waitForTimeout(400); }
    for (const id of IDS) { const r = db.get('rooms/9402/r2t2/' + id + '/' + F), q = db.get('rooms/9402/r2q2/' + id + '/' + F); ok(r && r.tot >= 0 && r.ans && r.ans.length === 12, F + ' 成績 沒有 存 ' + id); ok(q && q.a && Object.keys(q.a).length >= 6, F + ' 動機 問卷 沒有 存 ' + id + ' ' + JSON.stringify(q)); ok(q && q.o, F + ' 想 對 老師 說 沒有 存 ' + id); } };
  /* 大廳：🎉 解鎖 ➜ 現在 去 */
  const lobby = async (done, nextRe) => { await until(() => /index\.html/.test(location.href) && (document.getElementById('r2cheer') || document.getElementById('r2mgo')), 12000, done + ' 做完 沒有 回到 任務 地圖'); await p.waitForTimeout(1800);
    const m = await p.evaluate(() => ({ c: !!document.getElementById('r2cheer'), ct: (document.getElementById('r2cheer') || {}).textContent || '', g: (document.getElementById('r2mgo') || {}).textContent || '', dn: [...document.querySelectorAll('.mst.dn')].length }));
    ok(nextRe.test(m.g), done + ' 做完 以後，下一個 應該 是 ' + nextRe + '，現在 是 ' + m.g); await lay('大廳_' + done + '後'); if (m.c) { ok(nextRe.test(m.ct), done + ' 做完 的 解鎖 卡 不對：' + m.ct); await X.tap(p, '#r2cgo'); } else await X.tap(p, '#r2mgo'); await p.waitForTimeout(500); };
  const how = async () => { await until(() => /how\.html/.test(location.href) && window.HOW, 8000, '看懂 短文 沒有 打開'); await p.waitForTimeout(500); await lay('看懂_' + (/my=1/.test(p.url()) ? '複習' : '造句')); const t0 = Date.now();
    while (/how\.html/.test(p.url()) && Date.now() - t0 < 90000) { const z = await p.evaluate(() => { const g = [...document.querySelectorAll('.hctl [data-h=go],#hwrite')].filter(x => x.getBoundingClientRect().height > 0)[0]; if (g && !g.disabled) return 'go'; const x = document.querySelector('.hctl .nx'); if (x && !x.disabled) { x.click(); return 'nx'; }
        const hb = document.querySelector('#hbox.pick'); if (hb && HOW.i) { const w = hb.querySelector('.hw[data-i="' + HOW.SC[HOW.i - 1].find[1] + '"]'); if (w) w.click(); return 'q'; } const c = [...document.querySelectorAll('#hask .hc')].filter(e => e.getBoundingClientRect().height > 0)[0] || [...document.querySelectorAll('#hstage button:not([data-h]):not(.wpz)')].filter(e => e.getBoundingClientRect().height > 0 && !e.disabled)[0]; if (c && !window.__c9) { window.__c9 = 1; setTimeout(() => window.__c9 = 0, 500); c.click(); return 'q'; } return ''; }).catch(() => '');
      if (z === 'go') { await lay('看懂_最後'); await X.tap(p, await p.evaluate(() => document.querySelector('#hwrite') ? '#hwrite' : '.hctl [data-h=go]')); await p.waitForTimeout(700); break; } await p.waitForTimeout(120); } };
  /* 短文：選 單字 ➜ 打 一句 錄 一句 */
  const story = async (nth, pet) => { const pick0 = async () => { await until(() => /story\.html/.test(location.href) && document.querySelector('.scr.on'), 9000, '短文 沒有 打開');
      for (let q = 0; q < 60 && !await p.evaluate(() => !!document.querySelector('#pick.on')).catch(() => 0); q++) { const r = await p.evaluate(() => { const b = [...document.querySelectorAll('[id*=rules] button')].filter(x => x.getBoundingClientRect().height > 0 && !x.disabled).pop(); if (b && /懂|開始/.test(b.textContent)) { b.click(); return 1; } return 0; }).catch(() => 0); if (r) await lay('短文規則' + nth); await p.waitForTimeout(200); }
      await until(() => document.querySelector('#pick.on'), 3000, '第 ' + nth + ' 篇 沒有 自己 到「選 單字」（停 在 ' + await p.evaluate(() => (document.querySelector('.scr.on') || {}).id + ' kov=' + (document.querySelector('#kov.on') ? 1 : 0)).catch(() => '') + '）'); };
    await pick0(); await p.waitForTimeout(600); const who = await p.evaluate(() => ST.ids.join('+') + ' m' + ST.mode); ok(who === IDS.join('+') + ' m' + IDS.length, '第 ' + nth + ' 篇 的 人 不對：' + who); await lay('選單字' + nth);
    return who; };
  const x25end = async () => { const b = await p.evaluate(() => { const L = [...document.querySelectorAll('a,button')].filter(x => x.getBoundingClientRect().height > 0 && /任務 地圖/.test(x.textContent)); if (L[0]) { L[0].setAttribute('data-mapb', '1'); return 1; } return 0; }); ok(b, '25 題 結束 頁 沒有〔🗺 回 任務 地圖〕'); if (b) await X.tap(p, '[data-mapb]'); else await p.goto(U + 'index.html'); };
  try {
    await p.goto(U + 'index.html'); await p.waitForTimeout(1600); await lay('大廳_沒登入'); ok(await p.evaluate(() => /第一步/.test(document.getElementById('r2glog').textContent)), '沒有 登入 按鈕');
    await X.tap(p, '#r2glog'); await p.waitForTimeout(300); await lay('登入'); await key('40205'); step('login');
    await until(() => { const o = document.getElementById('scov'); return window.SCID === '40205' && (!o || getComputedStyle(o).display === 'none'); }, 2500, '登入 按 ✅ 以後 卡住');
    if (KIND !== 'solo') { await until(() => document.getElementById('r2pr'), 6000, '沒有 問 第二位 同學 是 幾號'); await p.waitForTimeout(1700); ok(!await p.evaluate(() => !!document.getElementById('r2pre84')), '還 不 知道 第二位 就 跳 前測 了'); await lay('第二位');
      if (KIND === 'pair') { ok(await p.evaluate(() => document.querySelector('.pgd button[data-seat="05"]').disabled), '第一位 自己 的 座號 還 能 按'); await X.tap(p, '.pgd button[data-seat="06"]'); await p.waitForTimeout(200); await lay('對不對'); await X.tap(p, '#r2prok'); } else await X.tap(p, '#r2solo'); }
    const FROM = process.env.FROM || '';   /* 從 中間 開始（平行 跑）：st／rc／x25／adv／q */
    if (FROM) { const O = ['pre', 'how', 'st', 'rc', 'x25', 'adv', 'q'], d = O.slice(0, O.indexOf(FROM)), ST0 = ['About My Cat', 'My name is Amy.', 'I have a cat.', 'His name is Coco.', "He's white.", 'He likes fish.', 'He can run.'];
      for (const id of IDS) { const T0 = { A: 20, B: 20, C: 20, D: 20, tot: 60, ans: Array(12).fill(1), t: 1 }; if (d.includes('pre')) { db.set('rooms/9402/r2t2/' + id + '/pre', T0); db.set('rooms/9402/r2q2/' + id + '/pre', { a: { a: 1, b: 2, c: 3, d: 4, e: 3, f: 2 }, o: 'x', n: 6, t: 1 }); }
        if (d.includes('st')) { db.set('rooms/9402/r2d/' + id + '/k1', { t: 1 }); db.set('rooms/9402/r2a/' + id, { x: 1 }); } if (d.includes('adv')) db.set('rooms/9402/r2d/' + id + '/k2', { t: 2 }); if (d.includes('x25')) db.set('rooms/9402/r2x/' + id, 5); }
      await p.evaluate(({ IDS, d, ST0 }) => { IDS.forEach(id => { if (d.includes('pre')) localStorage.setItem('r2t2:pre:' + id, JSON.stringify({ tot: 60, A: 20, B: 20, C: 20, D: 20 })); if (d.includes('st')) { localStorage.setItem('r2st:' + id, '1'); localStorage.setItem('r2stn:' + id, d.includes('adv') ? '2' : '1'); localStorage.setItem('r2my:' + id, JSON.stringify(ST0)); } if (d.includes('rc')) localStorage.setItem('r2rc:' + id, JSON.stringify({ d1: '2026-12-24' })); if (d.includes('x25')) localStorage.setItem('r2x:' + id, '5'); }); if (d.includes('how')) localStorage.setItem('r2how_seen', '1'); }, { IDS, d, ST0 });
      await p.goto(U + 'index.html'); await p.waitForTimeout(1700); await X.tap(p, await p.evaluate(() => document.getElementById('r2cgo') ? '#r2cgo' : '#r2mgo')); await p.waitForTimeout(400);
      if (FROM === 'how') { await how(); await story(1); ok(true, ''); throw new Error('UPTO'); }
      await require('./_e2e149s.js')({ FROM, p, X, IDS, ok, until, lay, shot, step, lobby, how, story, test, db, sc, U, KIND, x25end }); throw new Error('UPTO'); }
    await until(() => document.getElementById('r2pre84'), 9000, '沒有 自動 帶 去 前測'); await p.waitForTimeout(300); await lay('第一次進來'); ok(await p.evaluate(I => I.every(i => document.getElementById('r2pre84').textContent.indexOf(i) >= 0), IDS), '第一次 進來 沒有 寫 全部 的 人'); await X.tap(p, '#r2pre84go'); step('pre');
    await test('pre'); step('pre done'); await lobby('前測', /看懂 短文/); await how(); step('how');
    await story(1); step('pick');
    if (UPTO === 'pick') throw new Error('UPTO');
    await require('./_e2e149s.js')({ p, X, IDS, ok, until, lay, shot, step, lobby, how, story, test, db, sc, U, KIND, x25end });
  } catch (e) { if (e.message !== 'UPTO') { ok(0, '停 在：' + e.message.slice(0, 300)); await shot('STOP').catch(() => 0); } }
  console.log((bad ? '❌' : '✅') + ' Review 2 第一百四十九次 ' + TAG + '：' + n + ' 項，' + bad + ' 個 失敗'); await b.close(); s.close(); process.exit(bad ? 1 : 0);
})();
