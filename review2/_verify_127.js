/* 第一百二十七次 量測：老師 專區 秒懂化（_teacher127.js）＋ result.html 每 一位 秒懂 報告（_stu127.js）
   node review2/_verify_127.js   只 印 失敗 項 和 一行 總結（假 資料，不 連 外面）*/
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const src = fs.readFileSync(path.join(__dirname, '_verify_85.js'), 'utf8'); const a0 = src.indexOf('const FAKE = ') + 13, a1 = src.indexOf('\nconst CH');
const FAKE = eval('(' + src.slice(a0, a1).trim().replace(/;$/, '') + ')');
const CH = { pet: 'dog', sx: 'b', nm: 'Ken', pnm: 'Max', col: 'black and white', lk: 'bones', cn: 'play ball' };
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const VP = [[1180, 820], [820, 1180], [1920, 1080]];
/* 在 頁面 裡 量：sel 裡 看得到 的 字 ≧ min px、沒有 東西 超出 sel 的 左右 */
const audit = (p, sel, min) => p.evaluate(({ sel, min }) => { const box = document.querySelector(sel); if (!box) return { none: 1 }; const R = box.getBoundingClientRect(); let small = [], out = [];
  box.querySelectorAll('*').forEach(e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height || getComputedStyle(e).visibility === 'hidden') return; if (e.closest('details:not([open])') && e.tagName !== 'SUMMARY' && !e.closest('summary')) return;
    if (r.right > R.right + 2 || r.left < R.left - 2) { let s = e.parentElement, clip = 0; while (s && s !== box) { if (/auto|scroll|hidden/.test(getComputedStyle(s).overflowX)) clip = 1; s = s.parentElement; } if (!clip) out.push(e.tagName + '.' + e.className); }
    const own = [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()); if (own && !e.closest('.cr') && parseFloat(getComputedStyle(e).fontSize) < min) small.push(e.tagName + '.' + e.className + ':' + e.textContent.trim().slice(0, 8)); });
  return { small: small.slice(0, 4), out: out.slice(0, 4), sw: document.documentElement.scrollWidth, iw: innerWidth }; }, { sel, min });
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  for (const [W, H] of VP) { const T = W + 'x' + H + ' ';
    /* ── 老師 專區 ── */
    const ctx = await b.newContext({ viewport: { width: W, height: H } });
    await ctx.route('**/*', r => /score\/url\.js|live\/fb\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await ctx.addInitScript("window.__FAST127=1;addEventListener('DOMContentLoaded', " + FAKE.toString() + ")");
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    const sat = Date.parse('2026-12-12T15:00:00+08:00'), mon = Date.parse('2026-12-08T10:00:00+08:00');
    await p.goto('file://' + path.join(__dirname, 'teacher.html')); await p.waitForTimeout(300);
    await p.evaluate(({ CH, sat, mon }) => { const ln = n => ({ n, en: 'My name is Ken.', tot: 90 - n * 6, acc: 100 - n * 5, spd: 60, cpm: 20, sec: 15, miss: n - 1, h: n === 2 ? { cap: 1 } : {} });
      const sp = n => ({ n, en: 'I have a dog.', tot: 84 - n * 3, pr: 86, in: 78, it: [['發音', 3, '很 清楚'], ['語調', 2, '句尾 往下']], weak: n === 3 ? ['dog'] : [], miss: [] });
      sessionStorage.setItem('__mem', JSON.stringify({ rooms: { '9402': {
        r2: { w1: { m: ['40205'], c: CH, seed: 3, sc: 85, t: sat, ok: 1, fx: 4 }, w2: { m: ['40207'], c: Object.assign({}, CH, { pet: 'cat' }), seed: 1, sc: 70, t: mon, ok: 0 } },
        r2d: { '40205': { a: { t: sat, home: 1, mode: 1, ch: CH, st: 85, ok: 1, fx: 4, ty: { tot: 86, ln: [1, 2, 3, 4, 5, 6].map(ln) }, sp: { tot: 84, ln: [1, 2, 3, 4, 5, 6].map(sp) } } },
          '40207': { b: { t: mon, home: 0, mode: 1, ch: CH, st: 70, ok: 0, ty: { tot: 66, ln: [ln(1)] }, sp: { tot: 72, ln: [sp(1)] } } } } } } })); }, { CH, sat, mon });
    await p.reload(); await p.waitForTimeout(300); await p.evaluate('(' + FAKE.toString() + ')()'); await p.evaluate(() => pick('402')); await p.waitForTimeout(700);
    ok(await p.locator('#t127 button').count() >= 6, T + '老師 專區：分頁 6 顆');
    ok(await p.locator('#cc127').isVisible(), T + '📊 全班 長條圖 看得到');
    let a = await audit(p, 'body', 17); ok(a.sw <= a.iw + 2, T + '老師 專區 全班：整頁 左右 超出 ' + a.sw); ok(!a.small.length, T + '老師 專區 全班：字 太小 ' + a.small);
    const tabs = await p.$$eval('#t127 button', L => L.map(x => x.dataset.t || ''));
    for (const k of tabs) { if (!k) continue; await p.evaluate(k => T127.tab(k), k); await p.waitForTimeout(150); a = await audit(p, 'body', 17); ok(a.sw <= a.iw + 2, T + '分頁 ' + k + ' 左右 超出'); ok(!a.small.length, T + '分頁 ' + k + ' 字 太小 ' + a.small); }
    await p.evaluate(() => T127.tab(document.querySelector('#t127 button').dataset.t)); await p.waitForTimeout(150);
    const nk = await p.locator('.kp>div').count(); ok(nk >= 5, T + 'KPI 5 格（' + nk + '）');
    for (let i = 1; i <= Math.min(nk, 5); i++) { await p.click('.kp>div:nth-child(' + i + ')'); await p.waitForTimeout(500); ok(await p.locator('#ex127').isVisible(), T + 'KPI ' + i + ' 點 了 有 🎬 怎麼 算'); a = await audit(p, '#ex127', 18); ok(a.none || (!a.small.length && !a.out.length), T + 'KPI ' + i + ' 解說：' + JSON.stringify(a)); await p.click('#ex127 [data-a=x]'); await p.waitForTimeout(100); ok(!(await p.locator('#ex127').isVisible()), T + 'KPI ' + i + ' 解說 關得掉'); }
    await p.evaluate(() => open1('40205')); await p.waitForTimeout(500); await p.evaluate(() => T127.play(1)); await p.waitForTimeout(500);
    ok(await p.locator('#s127').isVisible(), T + '點 學生 ＝ 📋 秒懂 成績卡'); a = await audit(p, '#s127', 18); ok(!a.small.length, T + '成績卡 字 太小 ' + a.small); ok(!a.out.length, T + '成績卡 超出 ' + a.out);
    const tx = await p.locator('#s127').innerText(); ok(/86/.test(tx) && /84/.test(tx), T + '成績卡 有 打字 86、錄音 84'); ok(/80/.test(tx) && /20|10/.test(tx), T + '成績卡 有 怎麼 算（80／20）'); ok(/列印/.test(tx), T + '成績卡〔🖨 列印 給 家長〕');
    ok(await p.locator('details.d127').count() >= 1, T + '原本 的 細節 表 收 進〔📋 細節〕');
    ok(!errs.length, T + '老師 專區 程式 錯誤 ' + errs.slice(0, 2)); await ctx.close();
    /* ── result.html 每 一位 ── */
    const q = await b.newPage({ viewport: { width: W, height: H } }); const e2 = []; q.on('pageerror', e => e2.push(e.message)); await q.route(/^https?:/, r => r.abort()); await q.addInitScript('window.__FAST123=1');
    await q.goto('file://' + path.join(__dirname, 'result.html')); await q.waitForTimeout(400);
    await q.evaluate(() => { const D = 864e5, T0 = Date.parse('2026-12-01T09:00:00+08:00'); STOPS.forEach(f => f()); STOPS = []; DT = {}; DQ = {};
      for (let k = 1; k <= 14; k++) { const i = '402' + (k < 10 ? '0' : '') + k;
        DT[i] = { pre: { v: 20, ans: TD.pre.items.map((_, j) => (j + k) % 3 ? 0.4 : 1), t: T0 }, post: k === 14 ? undefined : { v: 20, ans: TD.pre.items.map((_, j) => (j + k) % 5 ? 1 : 0.5), t: T0 + 5 * D } }; if (k === 14) delete DT[i].post;
        DQ[i] = { pre: { a: { int: 2, eff: 2 + k % 2, rd: 2, sp: 2, wr: 3, per: 2, anx: 3, sel: 2 }, t: T0 }, post: { a: { int: 3 + k % 2, eff: 4, rd: 3, sp: 3, wr: 4, per: 3, anx: 2, sel: 3 }, o: 'x', t: T0 + 5 * D } }; }
      paint(); R123.tab('tb'); }); await q.waitForTimeout(400);
    for (const row of [3, 14]) { await q.click('#tb tbody tr:nth-child(' + row + ')'); await q.waitForTimeout(400); await q.evaluate(() => U127.play(1)); await q.waitForTimeout(400);
      ok(await q.locator('#u127').isVisible(), T + '第 ' + row + ' 列 點 了 ＝ 秒懂 報告'); a = await audit(q, '#u127', 17); ok(!a.small.length, T + '報告 ' + row + ' 字 太小 ' + a.small); ok(!a.out.length, T + '報告 ' + row + ' 超出 ' + a.out);
      const t = await q.locator('#u127').innerText(); ok(/前測/.test(t) && /公平/.test(t), T + '報告 ' + row + ' 有 前測、公平 嗎'); ok(!/NaN|undefined|null/.test(t), T + '報告 ' + row + ' 有 NaN／undefined：' + (t.match(/.{6}(NaN|undefined|null).{6}/) || [''])[0]);
      if (row === 3) { ok(/後測/.test(t) && /進步/.test(t), T + '報告 有 後測、進步'); const wr = await q.$$eval('#u127 .up4 > *', L => L.filter(e => e.getBoundingClientRect().height > 60 && !e.querySelector('*')).length); ok(!wr, T + '四 種 能力 數字 折行 ' + wr); }
      await q.evaluate(() => { const x = [...document.querySelectorAll('#u127 button')].find(b => /關閉|✕|×/.test(b.textContent)); x && x.click(); }); await q.waitForTimeout(150); ok(!(await q.locator('#u127').isVisible()), T + '報告 ' + row + ' 關得掉'); }
    ok(!e2.length, T + 'result 程式 錯誤 ' + e2.slice(0, 2)); await q.close(); }
  await b.close(); console.log((bad ? '❌' : '✅') + ' Review 2 第一百二十七次：' + n + ' 項，' + bad + ' 個 失敗'); process.exit(bad ? 1 : 0); })();
