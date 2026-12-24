/* reading/_verify_150.js — 第一百五十次：學生聽每一句的「🔊 速度」按鈕（6 個數字）
 * 跑：NODE_PATH=/opt/node22/lib/node_modules node reading/_verify_150.js   （VP=0|1|2 只量一種螢幕，可以分開同時跑；不連伺服器、麥克風和聲音都是假的）
 * 量：① 聽、② 跟著唸、一招的示範、總驗收（沒有麥克風）、自由練習、④ 分數〔🔊 聽 標準〕都用選的速度；點了馬上用新速度再唸同一句；記在這台；
 *     錄音那一步和不聽直接唸 沒有速度按鈕；按鈕 ≥ 56px、字 ≥ 22px、不擠出畫面；↘ 不會自己掉到下一行；三種螢幕 ✕ 兩個年級 ✕ 學生／教師 */
const { chromium } = require('playwright'), path = require('path'); const D = path.join(__dirname, '/');
let n = 0, F = []; const ok = (c, m) => { n++; if (!c) F.push(m); };
const INIT = () => { window.__PLAYS = []; HTMLMediaElement.prototype.play = function () { const a = this; if (!/^data:/.test(a.src)) { window.__PLAYS.push(a.src.split('/').pop() + '@' + a.playbackRate); if (window.__AUTO) { a.dispatchEvent(new Event('playing')); a.__ed = setTimeout(() => { if (a.onended) a.onended(); }, 260); } } return Promise.resolve(); };
  HTMLMediaElement.prototype.pause = function () { clearTimeout(this.__ed); };
  window.__rec = (tot) => { window.REC = { supported: () => true, open: cb => cb(null), gate: cb => cb && cb(), close() {}, start: (lv, end) => { window.__END = end; }, stop: cb => cb({ pcm: new Float32Array(10), sr: 16000 }), ref: (u, cb) => cb({ u, F: [1, 1] }), feat: () => ({ F: [1, 1] }), wav: () => '', score: () => ({ tot, pron: 90, inton: 72, w: [], ps: [], silent: false }) }; }; };
const boot = async (p, url, seen) => { await p.goto('file://' + D + url); await p.waitForTimeout(250); await p.evaluate(seen => { window.__rec(88); window.SCID = SCG === 3 ? '30203' : '40203'; window.scQAdd = () => {}; window.scFlush = () => {}; try { if (window.SCH && SCH.close) SCH.close(); } catch (e) {} if (seen) localStorage.setItem('rdtp' + SCG + ':' + SCID, JSON.stringify({ 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 })); }, seen); };
const last = p => p.evaluate(() => window.__PLAYS[window.__PLAYS.length - 1] || '');
(async () => { const br = await chromium.launch();
  const VP = [[1024, 768], [820, 1180], [1920, 1080]]; for (const vp of process.env.VP ? [VP[+process.env.VP]] : VP) for (const g of [3, 4]) for (const f of ['s.html', 'index.html']) { const T = f + ' ' + g + '年級 ' + vp.join('x') + '：';
    const c = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => F.push(T + 'JS 錯 ' + e.message)); await p.route(/^https?:/, r => r.abort()); await p.addInitScript(INIT);
    try {
      await boot(p, f + '?g=' + g, 1); await p.evaluate(() => __RD.route()); await p.click('#go'); await p.waitForSelector('.spb'); await p.waitForTimeout(500);
      ok(/@0\.7$/.test(await last(p)), T + '第一次打開 ① 聽 ＝ 0.7：' + await last(p));
      const B = await p.evaluate(() => { const b = [].slice.call(document.querySelectorAll('.spb button')), R = b.map(x => x.getBoundingClientRect()), cd = document.querySelector('.card').getBoundingClientRect(); return { t: b.map(x => x.textContent).join(' '), h: Math.min.apply(null, R.map(r => r.height)), w: Math.min.apply(null, R.map(r => r.width)), fs: Math.min.apply(null, b.map(x => parseFloat(getComputedStyle(x).fontSize))), on: b.filter(x => x.classList.contains('on')).map(x => x.textContent).join(), row: new Set(R.map(r => Math.round(r.top))).size, inn: R.every(r => r.left >= cd.left - 1 && r.right <= cd.right + 1 && r.right <= innerWidth && r.bottom <= innerHeight), sx: document.documentElement.scrollWidth <= innerWidth, mega: document.querySelectorAll('.mega').length }; });
      ok(B.t === '0.5 0.6 0.7 0.8 0.9 1.0' && B.on === '0.7' && B.h >= 56 && B.w >= 56 && B.fs >= 22 && B.row === 1 && B.inn && B.sx && B.mega <= 1, T + '速度按鈕：' + JSON.stringify(B));
      const n0 = await p.evaluate(() => window.__PLAYS.length); await p.click('.spb [data-sp="0.5"]'); await p.waitForTimeout(550); const L = await p.evaluate(() => window.__PLAYS.slice());
      ok(L.length === n0 + 1 && /@0\.5$/.test(L[L.length - 1]) && L[L.length - 1].split('@')[0] === L[0].split('@')[0], T + '點 0.5 ＝ 同一句馬上用 0.5 再唸一次：' + L.join(' '));
      ok(await p.evaluate(() => document.querySelector('.spb .on').textContent === '0.5' && localStorage.getItem('rdspd') === '0.5' && /sp on/.test(document.querySelector('#stp .sp').className)), T + '0.5 亮起來＋記在這台＋還在 ①');
      /* 自己走到 ② ➜ ③ */
      await p.click('#pz'); await p.click('.spb [data-sp="0.9"]'); await p.evaluate(() => { window.__AUTO = 1; }); await p.waitForTimeout(120); ok(await p.evaluate(() => !__RD.st().PAUSED && !document.querySelector('#pz.on')), T + '暫停的時候點速度 ＝ 繼續唸');
      await p.click('.spb [data-sp="0.8"]'); await p.waitForFunction(() => /②/.test((document.querySelector('#stp .sp.on') || {}).textContent || ''), null, { timeout: 5000 }); await p.waitForTimeout(500);
      const PL = await p.evaluate(() => window.__PLAYS.slice(-2)); ok(PL.every(x => /@0\.8$/.test(x)), T + '② 跟著唸也是 0.8：' + PL.join(' '));
      await p.waitForFunction(() => /③/.test((document.querySelector('#stp .sp.on') || {}).textContent || ''), null, { timeout: 5000 }); ok(await p.evaluate(() => getComputedStyle(document.querySelector('.spb')).display === 'none'), T + '③ 錄音那一步收起來');
      await p.waitForFunction(() => window.__END, null, { timeout: 6000 }); await p.evaluate(() => window.__END()); await p.waitForSelector('#spc', { timeout: 6000 });
      ok(await p.evaluate(() => { const b = document.querySelector('#spc').getBoundingClientRect(); return document.querySelector('#spc').textContent === '速度 0.8' && b.height >= 56 && b.right <= innerWidth && document.querySelectorAll('.mega').length === 1; }), T + '④ 分數有〔速度 0.8〕、還是只有一顆最大的按鈕');
      await p.click('#std'); await p.waitForTimeout(80); ok(/@0\.8$/.test(await last(p)), T + '④〔🔊 聽 標準〕用 0.8：' + await last(p)); await p.click('#spc'); await p.waitForTimeout(80); ok(/@0\.9$/.test(await last(p)) && await p.evaluate(() => document.querySelector('#spc').textContent === '速度 0.9'), T + '④ 點〔速度〕➜ 0.9 馬上再唸：' + await last(p));
      /* 重新打開：記得 */
      await boot(p, f + '?g=' + g, 1); ok(await p.evaluate(() => __RD.st().SPD === .9), T + '重新打開還是 0.9');
      /* 一招的示範（第 3 招有唸）*/
      await p.evaluate(() => { const k = 'rdtp' + SCG + ':' + SCID; const o = JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify({ 0: 1 })); localStorage.removeItem('rdrun' + SCG + ':' + SCID); if (SCG === 4) localStorage.setItem('rdst4:' + SCID, JSON.stringify({ 0: { a: 90, t: 1 } })); window.__AUTO = 0; window.__PLAYS.length = 0; __RD.route(); }); await p.click('#go');
      const tip = await p.waitForSelector('.tipv .spb', { timeout: 4000 }).catch(() => null); if (tip) { await p.waitForFunction(() => window.__PLAYS.length, null, { timeout: 4000 }); const x = await last(p); await p.click('.tipv .spb [data-sp="0.6"]'); await p.waitForFunction(() => window.__PLAYS.length > 1, null, { timeout: 4000 }).catch(() => {}); ok(/@0\.9$/.test(x) && /@0\.6$/.test(await last(p)) && await p.$('.tipv'), T + '一招的示範：0.9 ➜ 點 0.6 再演一次：' + x + ' ➜ ' + await last(p)); } else ok(false, T + '一招的示範沒有速度按鈕');
      /* 自由練習 */
      await boot(p, f + '?g=' + g + '&free=all', 1); ok(await p.evaluate(() => document.querySelectorAll('.ctl .spb button').length === 6 && !document.querySelector('#spd')), T + '自由練習 有 6 個速度');
      await p.click('.sc [data-p="0"]'); await p.waitForTimeout(80); const a0 = await last(p); await p.click('.ctl .spb [data-sp="1"]'); await p.click('.sc [data-p="1"]'); await p.waitForTimeout(80); ok(/@0\.6$/.test(a0) && /@1$/.test(await last(p)) && await p.evaluate(() => [].every.call(document.querySelectorAll('[data-sk]'), b => b.textContent === '速度 1.0')), T + '自由練習：' + a0 + ' ➜ 1.0 ' + await last(p));
      /* ↘ ‖ ｜ 不單獨掉到下一行 */
      const bad = await p.evaluate(() => [].filter.call(document.querySelectorAll('.e .wp'), w => { const a = w.querySelector('.w').getBoundingClientRect(); return [].some.call(w.querySelectorAll('.pz,.dnx'), x => { const r = x.getBoundingClientRect(); return r.width && r.top > a.bottom; }); }).length); ok(bad === 0, T + '停頓記號跟字分開 ' + bad + ' 個');
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), T + '自由練習 沒有左右捲動');
    } catch (e) { F.push(T + '中斷：' + String(e.message).split('\n')[0]); }
    await c.close(); }
  await br.close(); F.forEach(x => console.log('✗', x)); console.log('朗讀 速度按鈕：' + n + ' 項，' + F.length + ' 失敗'); process.exit(F.length ? 1 : 0); })();
