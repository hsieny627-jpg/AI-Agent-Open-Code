/* review2/_verify_85.js — 第八十五次 量測（只 印 失敗＋一行 總結；擋 真的 成績、真的 Firebase，用 記憶體 假 資料庫）
 * ① 字體 Andika（每 一頁）② 打字 分數 ＝ 正確 80%＋速度 20%、1 分鐘 倒數 ③ 錄音 ＝ 發音 80%＋語調 20%（前後測 維持 70／30）
 * ④ 規則 精簡：一人 6 條、兩人 7 條、前後測 4＋1 條，〔懂了〕在 畫面 裡、每 條 不 超出
 * ⑤ 兩人 一台：每 個 人 錄 6 句（12 步、奇數 句 🅰 先）⑥ 80 分 門檻：不到 ＝ 🔒＋〔🎤 再 錄〕＋〔📮 先 送出〕；到 ＝ 特效 頁
 * ⑦ 真實 照片 卡＋出處；沒有 照片 的 寵物 ＝ 原本 畫 的 圖 ⑧ 18 種 3D 特效 都 能 演、不 報錯、寵物 照片 不 透明
 * ⑨ 後測 條件：短文 送出＋25 題 闖關 做完 一次（大廳 做完 ＝ 記 r2x＋問 要不要 做 後測；作品牆 前 沒 玩 ＝ 提示）
 * ⑩ 老師 專區 teacher.html：座位、課後 名單、點 一個 人 ＝ 作品、錄音 ▶、打字／錄音 量化＋質性 ⑪ result.html 統計（成對 t、p、dz）跟 手算 一樣 */
const { chromium } = require('playwright');
const U = 'file://' + __dirname + '/';
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
const FAKE = () => { window.__MEM = JSON.parse(sessionStorage.getItem('__mem') || '{}'); if (!window.LDB) return; LDB.on = () => true;
  const sv = () => sessionStorage.setItem('__mem', JSON.stringify(__MEM));
  const g = k => k.split('/').reduce((o, x) => o && o[x], __MEM); const s = (k, v) => { const a = k.split('/'); let o = __MEM; a.slice(0, -1).forEach(x => { o = o[x] = o[x] || {}; }); if (v == null) delete o[a[a.length - 1]]; else o[a[a.length - 1]] = JSON.parse(JSON.stringify(v)); sv(); };
  LDB.get = k => Promise.resolve(JSON.parse(JSON.stringify(g(k) == null ? null : g(k))));
  LDB.must = (m, k, v) => { s(k, v); return Promise.resolve(true); }; LDB.set = (k, v) => { s(k, v); return Promise.resolve(true); }; LDB.del = k => { s(k, null); return Promise.resolve(true); };
  LDB.patch = (k, v) => { Object.keys(v).forEach(x => s(k + '/' + x, v[x])); return Promise.resolve(true); };
  LDB.poll = (k, ms, cb) => { cb(JSON.parse(JSON.stringify(g(k) || null))); return () => {}; }; };
const CH = { pet: 'dog', sx: 'b', nm: 'Ken', pnm: 'Max', col: 'black and white', lk: 'bones', cn: 'play ball' };
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  for (const [W, H] of [[1180, 820], [820, 1180], [1920, 1080]]) { const tag = W + 'x' + H;
    const ctx = await b.newContext({ viewport: { width: W, height: H } });
    await ctx.route('**/*', r => /score\/url\.js|live\/fb\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await ctx.addInitScript("addEventListener('DOMContentLoaded', " + FAKE.toString() + ")");
    await ctx.addInitScript(() => { window.__R2OPEN = 1; window.__NOFAIR = 1; window.__NOLAST = 1; window.R2MODE = 'pp'; /* 第一百二十六次：一班 一班 開 以後 沒 登入 會 蓋 鎖；這 支 量 的 是 開 前後測 的 班 */ });
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    const fake = () => p.evaluate('(' + FAKE.toString() + ')()');
    /* ① Andika */
    for (const pg of ['index.html', 'story.html', 'test.html?f=pre', 'result.html', 'teacher.html', 'qr.html', 'cards/index.html']) {
      await p.goto(U + pg); await p.waitForTimeout(400);
      const f = await p.evaluate(async () => { await document.fonts.load('700 30px Andika'); const e = [...document.querySelectorAll('body *')].find(x => x.offsetParent && /[A-Za-z]/.test(x.textContent || '')) || document.body;
        return { ff: getComputedStyle(e).fontFamily, ld: document.fonts.check('700 30px Andika') && [...document.fonts].some(x => /Andika/.test(x.family) && x.status === 'loaded') }; });
      ok(/^"?Andika/.test(f.ff) && f.ld, tag + ' ' + pg + ' 英文 字體 不是 Andika：' + f.ff + ' loaded=' + f.ld); }
    /* ②④ 寫 短文 頁 */
    await p.goto(U + 'story.html'); await p.waitForTimeout(500); await fake();
    const ls = await p.evaluate(() => { ST.mt = { 3: 1 }; TY.lt = { 3: 30000 }; TY.ln = { 3: 20 }; const a = lineScore(3); TY.lt[3] = 150000; const b = lineScore(3); return [a, b]; });
    ok(ls[0].acc === 85 && ls[0].spd === 100 && ls[0].tot === 88, tag + ' 打字 80／20 算錯：' + JSON.stringify(ls[0]));
    ok(ls[1].spd === 0 && ls[1].tot === 68, tag + ' 花 很 久 速度 分數 沒有 變 低：' + JSON.stringify(ls[1]));
    ok(await p.evaluate(() => /0\.8 \* out\.pron \+ 0\.2 \* out\.inton/.test(document.documentElement.innerHTML)), tag + ' 錄音 不是 80／20');
    for (const [m, want] of (Date.now() > Date.UTC(2026, 11, 13, 15, 59, 59) ? [[1, 5], [2, 6]] : [[1, 6], [2, 7]]))   /* 第一百四十九次：✖5 到 12/13 結束，那 一條 拿掉 */  {
      await p.evaluate(m => RULES.show('story', m, () => { window.__rok = 1; }), m);
      await p.waitForFunction(() => !document.getElementById('rok').disabled, null, { timeout: 9000 }).catch(() => ok(0, tag + ' 規則 9 秒 內 沒 演完'));
      await p.waitForTimeout(700);
      const r = await p.evaluate(() => { const b = document.getElementById('rok').getBoundingClientRect(); return { n: document.querySelectorAll('.rli').length, inb: b.top >= 0 && b.bottom <= innerHeight + 1,
        wide: [...document.querySelectorAll('.rli')].every(x => x.scrollWidth <= x.clientWidth + 2 && x.getBoundingClientRect().right <= innerWidth + 1), txt: [...document.querySelectorAll('.rli .rtx')].map(x => x.textContent).join('|') }; });
      ok(r.n === want, tag + ' 寫 短文 規則 ' + m + ' 人 條數 ' + r.n);
      ok(r.inb, tag + ' 規則 ' + m + ' 人〔懂了〕不在 畫面 裡'); ok(r.wide, tag + ' 規則 ' + m + ' 人 有 一條 超出');
      ok(/正確 80%.*速度 20%/.test(r.txt) && /發音 90%.*語調 10%/.test(r.txt) && /1 分鐘/.test(r.txt) && /80 分 以上/.test(r.txt), tag + ' 規則 少 了 打字 80／20、錄音 90／10（第一百二十二次）、1 分鐘、80 分');
      await p.click('#rok', { force: true }); }
    /* ⑤ 兩人 錄 6 句 */
    const st = await p.evaluate(() => { ST.mode = 2; const s = R85.steps(); return s.map(x => x.n + ':' + x.p).join(','); });
    ok(st === '1:0,1:1,2:1,2:0,3:0,3:1,4:1,4:0,5:0,5:1,6:1,6:0', tag + ' 兩人 錄音 順序 不對：' + st);
    /* ⑥ 門檻 */
    await p.evaluate(ch => { ST.mode = 1; ST.ids = ['40201']; ST.ch = ch; ST.seed = 3; window.__pc = window.persCalc; window.persCalc = () => [{ ty: 92, sp: 74, nsp: 6 }];
      RC.bp = [[null, { tot: 70 }, { tot: 66 }, { tot: 80 }, { tot: 75 }, { tot: 72 }, { tot: 81 }], []]; artGo(); }, CH);
    await p.waitForTimeout(300);
    const g = await p.evaluate(() => { const s = document.querySelector('.r85send'), f = document.querySelector('.r85gl .b3'); return { lock: !!document.querySelector('.r85g'), fix: f && f.textContent, s: s && (r => r.bottom <= innerHeight + 300 && r.right <= innerWidth + 1)(s.getBoundingClientRect()), noimg: ST.noimg }; });
    ok(g.lock && g.noimg === 1, tag + ' 不到 80 沒有 鎖'); ok(/再 錄 第 2 句/.test(g.fix || ''), tag + ' 再 錄 不是 最低 的 那 一句：' + g.fix); ok(g.s, tag + ' 先 送出 按鈕 超出');
    await p.evaluate(() => { window.persCalc = () => [{ ty: 92, sp: 88, nsp: 6 }]; artGo(); }); await p.waitForTimeout(600);
    ok(await p.evaluate(() => ST.noimg === 0 && !document.querySelector('.r85g') && document.querySelectorAll('.r2fb').length === 18), tag + ' 到 80 沒有 到 18 種 特效 頁');
    await p.evaluate(() => { window.persCalc = window.__pc; if (FXS.stop) FXS.stop(); });
    /* ⑦ 照片 卡 */
    /* 第八十六次：每 一種 寵物 都 有 照片 了 ➜ 拿掉 turtle 的 照片 模擬「沒有 照片」，確定 還是 用 原本 的 圖；另外 量 28 種 都 有 照片 */
    const ph = await p.evaluate(ch => { const a = artSVG(ch, { seed: 2 }), sv = D.PH.turtle; delete D.PH.turtle; const t = artSVG(Object.assign({}, ch, { pet: 'turtle' }), { seed: 2 }); D.PH.turtle = sv;
      return { a, t, miss: D.pets.filter(x => !(D.PH[x.en] || []).length).map(x => x.en), n: D.pets.length }; }, CH);
    ok(ph.n === 48 && !ph.miss.length, tag + ' 48 種（第一百二十二次 28 ➜ 48） 寵物 都 有 照片（少：' + ph.miss.join(',') + '）');
    ok(/src="ph\/dog_p?\d\.jpg"/.test(ph.a) && /class="r85cr"[^>]*href="https?:/.test(ph.a) && /CC|Public|Pexels/.test(ph.a), tag + ' 狗 照片 卡 沒有 照片 或 出處');
    ok(/<svg/.test(ph.t), tag + ' 沒有 照片 的 寵物（turtle）沒有 用 原本 的 圖');
    /* ⑧ 18 種 特效 */
    if (W === 1180) {
      const fx = await p.evaluate(async () => { const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:0;top:0;width:640px;height:420px;z-index:999'; document.body.appendChild(host); const out = [];
        for (let k = 0; k < 18; k++) { let e = null, stop; try { stop = FX3.play(host, { pet: '🐶', img: 'ph/dog_1.jpg', name: 'Max', k, seed: k * 7 + 1 }); } catch (x) { e = x.message; }
          await new Promise(r => setTimeout(r, 1300)); const c = host.querySelector('canvas'); let op = 0, lit = 0;
          if (c) { const x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height).data, cx = Math.floor(c.width / 2), cy = Math.floor(c.height * 0.5);
            const q = x.getImageData(cx - 4, cy - 4, 8, 8).data; op = 1; for (let i = 3; i < q.length; i += 4) if (q[i] < 250) op = 0;
            for (let i = 0; i < d.length; i += 4 * 97) if (d[i] + d[i + 1] + d[i + 2] > 60) lit++; }
          out.push({ k, e, op, lit, n: FX3.LIST[k] && FX3.LIST[k][1] }); if (stop) stop(); host.innerHTML = ''; }
        host.remove(); return out; });
      fx.forEach(o => { ok(!o.e, tag + ' 特效 ' + o.k + ' 報錯：' + o.e); ok(o.op, tag + ' 特效 ' + o.k + ' ' + o.n + ' 寵物 中間 透明'); ok(o.lit > 200, tag + ' 特效 ' + o.k + ' 畫面 幾乎 是 黑 的'); });
      ok(new Set(fx.map(o => o.n)).size === 18, tag + ' 特效 名字 有 重複');
    }
    /* ⑨ 後測 條件（寫 短文 頁）*/
    const u85 = p.url(); await p.evaluate(() => { localStorage.clear(); ST.ids = ['40201']; ST.mode = 1; r2Wall(); }); await p.waitForTimeout(1200);
    ok(/wall\.html/.test(p.url()), tag + ' 沒 玩 25 題 闖關 應該 直接 到 動態牆：' + p.url());   /* 第一百五十次：動態牆 ＝ wall.html */
    await p.goto(u85); await p.waitForTimeout(700); if (typeof fake === 'function') await fake();
    await p.evaluate(() => { localStorage.setItem('r2x:40201', '1'); ST.ids = ['40201']; ST.mode = 1; r2Wall(); });
    await p.waitForURL(/test\.html\?f=post&back=3&ids=40201/, { timeout: 5000 }).catch(() => ok(0, tag + ' 玩過 闖關 沒有 去 後測：' + p.url()));
    /* ⑨ 大廳：25 題 做完 */
    await p.goto(U + 'index.html'); await p.waitForTimeout(500); await fake();
    await p.evaluate(() => { localStorage.clear(); localStorage.setItem('r2t2:pre:40202', '1'); localStorage.setItem('r2t2:pre:40203', '1'); localStorage.setItem('r2st:40202', '1'); localStorage.setItem('r2stn:40202', '2');   /* 第一百四十九次：第二篇 也 寫 了 才 問 後測（照 任務 地圖 的 順序）*/
      scQAdd({ id: '40203', set: 'g4gm_r2-x25', m: 'g', qs: [[1]], raw: 90, u: 'u1', t: Date.now(), part: 9 }); scQAdd({ id: '40202', set: 'g4gm_r2-x25', m: 'g', qs: [[1]], raw: 90, u: 'u2', t: Date.now() }); });
    await p.waitForTimeout(3200);
    ok(await p.evaluate(() => !!localStorage.getItem('r2x:40202') && !localStorage.getItem('r2x:40203') && !!(__MEM.rooms && __MEM.rooms['9402'].r2x && __MEM.rooms['9402'].r2x['40202'])), tag + ' 25 題 做完 沒有 記 下來（或 做 一半 也 記）');
    ok(await p.isVisible('#r2x85'), tag + ' 短文＋闖關 都 做完 沒有 問 後測');
    ok(await p.evaluate(() => (r => r.bottom <= innerHeight && r.height >= 60)(document.getElementById('r2x85go').getBoundingClientRect())), tag + ' 後測 按鈕 超出 或 太 小');
    await p.click('#r2x85go'); await p.waitForURL(/test\.html\?f=post&back=2&ids=40202/, { timeout: 4000 }).catch(() => ok(0, tag + ' 大廳 沒有 去 後測：' + p.url()));
    /* ③ 前後測 錄音 80／20（第八十八次）＋ 規則 4＋1 */
    await p.goto(U + 'test.html?f=pre'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => /0\.8 \* s\.pron \+ 0\.2 \* s\.inton/.test(document.documentElement.innerHTML)), tag + ' 前後測 錄音 不是 80／20（第八十八次 老師：前後測 也 80／20）');
    await p.evaluate(() => RULES.show('test', 2, () => {})); await p.waitForFunction(() => !document.getElementById('rok').disabled, null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(700);
    ok(await p.evaluate(() => document.querySelectorAll('.rli').length === 5 && (r => r.bottom <= innerHeight + 1)(document.getElementById('rok').getBoundingClientRect())), tag + ' 前後測 規則 不是 5 條 或〔懂了〕超出');
    /* ⑩ 老師 專區 */
    const now = Date.now(), sat = Date.parse('2026-12-12T15:00:00+08:00'), mon = Date.parse('2026-12-08T10:00:00+08:00');   /* 第九十五次：老師 專區 照 台灣 時間 重新 算 課後 */
    await p.goto(U + 'teacher.html'); await p.waitForTimeout(400);
    await p.evaluate(({ CH, sat, mon }) => { const ln = n => ({ n, en: 'My name is Ken.', tot: 90 - n, acc: 100, spd: 60, cpm: 20, sec: 15, miss: 0, h: n === 2 ? { cap: 1 } : {} });
      const sp = n => ({ n, en: 'I have a dog.', tot: 84, pr: 86, in: 78, it: [['發音', 3, '很 清楚'], ['語調', 2, '句尾 往下']], weak: n === 3 ? ['dog'] : [], miss: [] });
      sessionStorage.setItem('__mem', JSON.stringify({ rooms: { '9402': {
        r2: { w1: { m: ['40205'], c: CH, seed: 3, sc: 85, t: sat, ok: 1, fx: 4 }, w2: { m: ['40207'], c: Object.assign({}, CH, { pet: 'cat' }), seed: 1, sc: 70, t: mon, ok: 0 } },
        r2d: { '40205': { a: { t: sat, home: 1, mode: 1, ch: CH, st: 85, ok: 1, fx: 4, ty: { tot: 86, ln: [ln(1), ln(2), ln(3)] }, sp: { tot: 84, ln: [sp(1), sp(2), sp(3)] } } },
               '40207': { b: { t: mon, home: 0, mode: 1, ch: CH, st: 70, ok: 0, ty: { tot: 66, ln: [ln(1)] }, sp: { tot: 72, ln: [sp(1)] } } } },
        r2a: { '40205': { 1: { a: 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=', s: 84, en: 'My name is Ken.', t: sat } } } } } })); }, { CH, sat, mon });
    await p.reload(); await p.waitForTimeout(400); await fake(); await p.evaluate(() => pick('402')); await p.waitForTimeout(500);
    const T = await p.evaluate(() => ({ seats: document.querySelectorAll('#grid .seat').length, home: document.getElementById('home').textContent, kpi: document.body.textContent,
      over: [...document.querySelectorAll('#grid .seat, .top button, .top a')].some(x => x.getBoundingClientRect().right > innerWidth + 1) }));
    ok(T.seats === 30, tag + ' 老師 專區 座位 不是 30：' + T.seats); ok(/40205/.test(T.home) && !/40207/.test(T.home), tag + ' 課後 名單 不對：' + T.home.slice(0, 120)); ok(!T.over, tag + ' 老師 專區 有 東西 超出 畫面');
    await p.evaluate(() => open1('40205')); await p.waitForTimeout(700);
    const M = await p.evaluate(() => { const d = document.querySelector('.modal, #dlg, [id*=dlg]') || document.body; return { t: d.textContent, img: !!d.querySelector('img[src*="ph/dog_"]'), play: d.querySelectorAll('button').length, tables: d.querySelectorAll('table').length }; });
    ok(M.img, tag + ' 老師 專區 沒有 作品 照片'); ok(M.tables >= 2, tag + ' 老師 專區 沒有 打字／錄音 表'); ok(/🌙 課後/.test(M.t), tag + ' 沒有 標 課後');
    ok(/正確 80%＋速度 20%/.test(M.t) && /發音 90%＋語調 10%/.test(M.t), tag + ' 老師 專區 比例 不是 打字 80／20、錄音 90／10');
    ok(/▶/.test(M.t), tag + ' 老師 專區 沒有 錄音 ▶'); ok(/做得 好/.test(M.t), tag + ' 老師 專區 沒有 質性 分析');
    /* ⑪ 統計 */
    await p.goto(U + 'result.html'); await p.waitForTimeout(400);
    const S = await p.evaluate(() => paired([50, 60, 70, 40, 55, 65], [55, 63, 78, 42, 61, 69]));
    /* 手算：差 5 3 8 2 6 4 ➜ 平均 4.667、SD 2.160、t = 5.292、df 5、p ≈ .0032、dz = 2.160 */
    ok(S.n === 6 && Math.abs(S.md - 4.667) < 0.01 && Math.abs(S.t - 5.292) < 0.01 && S.df === 5 && S.p > 0.0025 && S.p < 0.004 && Math.abs(S.dz - 2.160) < 0.01, tag + ' 成對 t 檢定 跟 手算 不 一樣：' + JSON.stringify(S));
    ok(errs.length === 0, tag + ' 網頁 錯誤：' + errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
  await b.close();
  fails.forEach(f => console.log('❌ ' + f));
  console.log('review2 第八十五次 量測 ' + n + ' 項，' + fails.length + ' 個 失敗');
})();
