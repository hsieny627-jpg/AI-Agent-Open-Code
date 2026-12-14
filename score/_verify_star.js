/* score/_verify_star.js — 🌟 進步之星 算法＋老師看板（2026-12-13 第一百一十七次）。node score/_verify_star.js */
const S = require('./_star.js').STAR, SC = require('./_calc.js');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const DAY = 864e5, now = Date.parse('2026-12-10T12:00:00+08:00'), w0 = SC.weekStart(now), R = [];
function q(id, t, nq, okk, secEach, fast, m) { const qs = []; for (let i = 0; i < nq; i++) qs.push([i < okk ? 1 : 0, 0, secEach, i < (fast || 0) ? 1 : 0, 0, i]); R.push({ t, id, g: +id[0], cls: id.slice(0, 3), set: 'g3u1_x', m: m || 'q', n: nq, ok: okk, fast: fast || 0, sec: 0, raw: 0, qs }); }
const ev = (d, h) => w0 + d * DAY + h * 36e5;
/* 小華 30401：上週 30 題 18 對（60）；這週 星期一、二 晚上 各 15 題 12 對、每題 25 秒（6.25 分）＝ 80 ➜ ＋20 */
q('30401', ev(-3, 20), 30, 18, 20); q('30401', ev(0, 20), 15, 12, 25); q('30401', ev(1, 20), 15, 12, 25);
/* 30402：這週 只 在 上課 時間 練 ➜ 0 天 不到 門檻 */
q('30402', ev(-3, 20), 30, 18, 20); q('30402', ev(1, 10), 30, 28, 20);
/* 30403：上週 只有 19 題 ➜ 不到 */
q('30403', ev(-3, 20), 19, 10, 20); q('30403', ev(0, 20), 15, 15, 25); q('30403', ev(2, 20), 15, 15, 25);
/* 30404：一天 只 練 3 分鐘 ➜ 那天 不算 */
q('30404', ev(-3, 20), 30, 18, 20); q('30404', ev(0, 20), 15, 15, 10); q('30404', ev(1, 20), 15, 15, 25);
/* 30405：太快 亂按 超過 一半 的 那一次 不算 正確率，題數 只 算 不亂按 的 */
q('30405', ev(-3, 20), 30, 15, 20); q('30405', ev(0, 20), 15, 12, 25); q('30405', ev(1, 20), 15, 12, 25); q('30405', ev(1, 21), 10, 0, 1, 10);
/* 30406：字卡 聽完 12 張＋6 分鐘 看字卡 ＝ 一天；另一天 題目 */
q('30406', ev(-3, 20), 30, 21, 20); q('30406', ev(1, 20), 25, 20, 25);
R.push({ t: ev(0, 20), id: '30406', g: 3, cls: '304', set: 'g3l_x', m: 'l', n: 0, ok: 0, fast: 0, sec: 0, raw: 12, qs: [] });
R.push({ t: ev(0, 20), id: '30406', g: 3, cls: '304', set: 'g3v_u1', m: 'v', n: 0, ok: 0, fast: 0, sec: 360, raw: 0, qs: [] });
const o = S.calc(SC, R, { 304: ['30401', '30402', '30403', '30404', '30405', '30406', '30407'], 307: ['30701'] }, { 304: 30 }, 3, now, 'w', 0);
const L = {}; o.cls[0].L.forEach(x => L[x.id] = x);
ok(L['30401'].ok && L['30401'].pr === 20, '小華 ＋20：' + JSON.stringify(L['30401']));
ok(!L['30402'].ok && /2 天/.test(L['30402'].why), '上課 時間 不算 天數');
ok(!L['30403'].ok && /上 一段/.test(L['30403'].why), '上週 19 題 不到');
ok(!L['30404'].ok && L['30404'].a.nd === 1, '3 分鐘 那天 不算');
ok(L['30405'].ok && L['30405'].pr === 30 && L['30405'].a.q === 30, '亂按 那一次 不算：' + JSON.stringify(L['30405'].a) + ' ' + L['30405'].pr);
ok(L['30406'].ok && L['30406'].a.nd === 2 && L['30406'].pr === 10, '字卡 12 張＋6 分鐘 ＝ 一天：' + JSON.stringify(L['30406']));
const T = o.cls[0].top; ok(T.length === 3 && T[0].id === '30405' && T[0].rk === 1 && T[1].id === '30401', '前 5 名 排序');
ok(o.cls[0].sc === Math.round(((30 + 20 + 10) / 3 * .5 + 3 / 30 * 100 * .5) * 10) / 10, '班級 分數 ' + o.cls[0].sc);
ok(o.best.length === 1 && o.best[0].c === '304', '最 多 的 班');
ok(S.label(SC, now, 'w', 1) === '11/30～12/6' && S.label(SC, now, 'm', 1) === '11 月', '期間 名字');
ok(S.SLIDES.length >= 6 && S.SLIDES.every(x => x.t && x.s), '規則 幻燈片');
/* 瀏覽器：老師看板 分頁、規則 動畫、頒獎 */
(async () => {
  const { chromium } = require('playwright'), path = require('path'), b = await chromium.launch();
  for (const [w, h] of [[1024, 768], [820, 1180], [1920, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = []; p.on('pageerror', e => errs.push(e.message + (process.env.ST ? e.stack : '')));
    await p.goto('file://' + path.join(__dirname, '..', 'teacher', 'index.html'));
    await p.evaluate(rows => { window.__GROWFAST = 1; load({ now: Date.now(), rows: [], roster: [[304, 1, '小華'], [304, 5, '小明'], [304, 6, '小美']], sizes: {}, eqs: {} }); ALL = rows; PW = 'x'; DATA.eqs = {}; TAB = 'z'; ZQ = { g: 3, k: 'w', b: 0, c: '' }; document.getElementById('login').hidden = true; document.getElementById('app').hidden = false; }, R.map(r => Object.assign({}, r, { x: false })));
    await p.evaluate(now => { const N = Date.now; Date.now = () => now; draw(); }, now);
    const t = await p.evaluate(() => document.body.innerText);
    ok(/進步 最多 的 班級/.test(t) && /304 班/.test(t), w + ' 有 班級 卡');
    ok(/＋30/.test(t) && /＋20/.test(t), w + ' 前 5 名 數字');
    ok(/還 沒 做到 門檻/.test(t), w + ' 老師 看得到 不到 門檻 的 人');
    const fs = await p.evaluate(() => Math.min(...[...document.querySelectorAll('.zrow')].map(e => parseFloat(getComputedStyle(e).fontSize))));
    ok(fs >= 20, w + ' 字 ' + fs);
    const ov = await p.evaluate(() => { const r = document.querySelector('.zcls').getBoundingClientRect(); return r.right <= innerWidth + 1; }); ok(ov, w + ' 不超出');
    await p.click('[data-zrule]'); await p.waitForTimeout(300);
    const rv = await p.evaluate(() => { const o = document.getElementById('starov'), h2 = o.querySelector('h2'); return o.classList.contains('on') && h2 && parseFloat(getComputedStyle(h2).fontSize); });
    ok(rv >= 28, w + ' 規則 動畫 字 ' + rv);
    for (let i = 0; i < 7; i++) { await p.click('[data-st="n"]'); await p.waitForTimeout(80); }
    ok(await p.evaluate(() => !document.getElementById('starov').classList.contains('on')), w + ' 規則 看完 會 關');
    await p.click('[data-zaw="304"]'); await p.waitForTimeout(1800);
    const g = await p.evaluate(() => { const g = document.getElementById('zgrow'); return [g.className, g.querySelectorAll('.grslot.lit').length, !!g.querySelector('[data-zgr="x"]')]; });
    ok(g[0].indexOf('grw') >= 0 && g[1] === 3 && g[2], w + ' 頒獎 典禮 3 人 ' + JSON.stringify(g));
    await p.click('[data-zgr="x"]'); ok(await p.evaluate(() => !document.getElementById('zgrow').innerHTML), w + ' 關閉');
    await p.click('[data-zaw="c"]'); await p.waitForTimeout(800); ok(await p.evaluate(() => /304/.test(document.getElementById('zgrow').innerText)), w + ' 班級 頒獎');
    ok(!errs.length, w + ' 錯誤 ' + errs.join('|')); await p.close();
  }
  for (const [w, h] of [[1024, 768], [820, 1180], [1920, 1080], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'star.html')); await p.waitForTimeout(2500);
    for (let i = 0; i < 7; i++) { const m = await p.evaluate(() => { const b = [...document.querySelectorAll('.stctl button')], h2 = document.querySelector('.stv h2');
        return { bt: Math.min(...b.map(x => x.getBoundingClientRect().height)), bot: Math.max(...b.map(x => x.getBoundingClientRect().bottom)), h2: parseFloat(getComputedStyle(h2).fontSize), ox: document.documentElement.scrollWidth - innerWidth }; });
      ok(m.bt >= 48 && m.h2 >= 26 && m.ox <= 1 && m.bot <= h + 1, w + ' star.html 第 ' + (i + 1) + ' 頁 ' + JSON.stringify(m));
      if (i < 6) { await p.click('[data-st="n"]'); await p.waitForTimeout(1600); } }
    ok(!errs.length, w + ' star.html 錯誤 ' + errs.join('|')); await p.close(); }
  await b.close(); console.log('🌟 進步之星 量測 ' + n + ' 項，' + bad + ' 個 失敗');
})();
