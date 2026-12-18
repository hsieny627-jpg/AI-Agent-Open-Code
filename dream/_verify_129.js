/* dream/_verify_129.js — 2026-12-18 第一百二十九次：📊 夢想 結果 頁（dream/result.html）量測。只 印 失敗 項＋一行 總結
 *   NODE_PATH=/opt/node22/lib/node_modules node dream/_verify_129.js
 * 一、算法（_result_calc.js＋review2 的 統計 函式）：用 手算 的 數字 核對（成對 t、效果量、進步 人數、反向 題、A／B 卷、CSV、不到 5 位 不 算 檢定）
 * 二、頁面（三種 螢幕）：沒有 登入 過 老師看板 ＝ 🔒；假 的 雲端 資料（絕對 不 連 真的 Firebase）➜ 7 個 分頁 都 畫得出來、不 左右 超出、字 ≧ 18、按鈕 ≧ 56；
 *     點 一列 ＝ 這 一位 的 秒懂 報告 5 段；人數 不到 5 位 ＝ 只 列 平均。 */
const { chromium } = require('playwright'), path = require('path'), vm = require('vm');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } }, near = (a, b, e) => Math.abs(a - b) <= (e || 0.01);
const B = require('./_result_build.js'), TD = require('./_test_data.js');
/* ── 假 資料：402（前測 A 卷）6 位 兩次 都 做、1 位 只 做 前測；406（前測 B 卷）2 位 ── */
const PRE = [40, 50, 60, 55, 45, 70], POST = [60, 65, 70, 75, 50, 85], DT = {}, DQ = {};
const mk = tot => ({ A: tot / 4, B: tot / 4, C: tot / 4, D: tot / 4, tot, ds: 0, sec: 300, t: 1, ans: TD.A.items.map((_, j) => (j % 2 ? 1 : 0)) });
const sv = v => { const a = {}; TD.SV.forEach(x => { a[x.k] = v; }); return { a, o: '', t: 1 }; };
PRE.forEach((p, i) => { const id = '4020' + (i + 1); DT[id] = { pre: mk(p), post: mk(POST[i]) }; DQ[id] = { pre: sv(2), post: sv(3) }; });
DT['40207'] = { pre: mk(30) }; DT['40601'] = { pre: mk(50), post: mk(40) }; DT['40602'] = { pre: mk(80), post: mk(80) };
/* ── 一、算法 ── */
{ const ctx = { console }; vm.createContext(ctx); vm.runInContext(B.DATA + '\n' + B.CALC(), ctx);
  const run = (code, arg) => { ctx.__a = arg; return vm.runInContext(code, ctx); };
  const R = run('drRows(__a.DT,__a.DQ)', { DT, DQ }), R402 = R.filter(r => r.cls === '402');
  ok(R.length === 9 && R402.length === 7 && R.filter(r => r.both).length === 8, '一 列 數 不對 ' + R.length);
  ok(run("drForm('40201','pre')") === 'A' && run("drForm('40201','post')") === 'B' && run("drForm('40601','pre')") === 'B' && run("drForm('40601','post')") === 'A', '一 A／B 卷 不對');
  ctx.__r = R402; const o = vm.runInContext("drPair(__r,'tot')", ctx);
  /* 手算：進步 20 15 10 20 5 15 ➜ 平均 14.1667、標準差 5.8452、t(5) = 14.1667 ÷ (5.8452 ÷ √6) = 5.937、dz = 2.424 */
  ok(o.n === 6 && near(o.pre, 53.333, 0.01) && near(o.post, 67.5, 0.01) && near(o.md, 14.1667, 0.01), '一 平均 不對 ' + JSON.stringify([o.n, o.pre, o.post, o.md]));
  ok(o.df === 5 && near(o.t, 5.937, 0.01) && near(o.dz, 2.424, 0.01) && o.p < 0.01 && o.p > 0.0005, '一 t／dz／p 不對 ' + JSON.stringify([o.df, o.t, o.dz, o.p]));
  ok(o.up === 6 && o.same === 0 && o.down === 0 && o.test === true, '一 進步 人數 不對 ' + JSON.stringify([o.up, o.same, o.down, o.test]));
  ok(o.ci && o.ci[0] > 0 && o.ci[0] < 14.17 && o.ci[1] > 14.17, '一 信賴 區間 不對 ' + JSON.stringify(o.ci));
  ctx.__r = R.filter(r => r.cls === '406'); const o2 = vm.runInContext("drPair(__r,'tot')", ctx);
  ok(o2.n === 2 && o2.test === false && o2.up === 0 && o2.same === 1 && o2.down === 1, '一 不到 5 位 應該 不 算 檢定 ' + JSON.stringify([o2.n, o2.test, o2.up, o2.same, o2.down]));
  /* 反向 題：答 2 ➜ 3；答 3 ➜ 2。核心 題 9 題（1 題 反向）：前 (8×2+3)/9 = 2.111、後 (8×3+2)/9 = 2.889 */
  ctx.__r = R402; const S = vm.runInContext('drSurvey(__r)', ctx), core = TD.SV.filter(x => !x.po), nr = core.filter(x => x.rev).length;
  const ea = ((core.length - nr) * 2 + nr * 3) / core.length, eb = ((core.length - nr) * 3 + nr * 2) / core.length;
  ok(S.n === 6 && near(S.mot.pre, ea) && near(S.mot.post, eb), '一 問卷 動機 平均（反向 題）不對 ' + JSON.stringify([S.n, S.mot.pre, S.mot.post, ea, eb]));
  const rv = S.items.find(x => x.rev), po = S.items.find(x => x.po); ok(rv && near(rv.pre, 3) && near(rv.post, 2) && po && po.pre == null && near(po.post, 3), '一 反向 題／只有 後測 的 題 不對');
  const I = run('drItems(__a)', DT); ok(I.A.length === 12 && I.A[0].pre.n === 7 && near(I.A[0].pre.r, 0) && near(I.A[1].pre.r, 100) && I.A[0].post.n === 2 && I.B[0].pre.n === 2 && I.B[0].post.n === 6, '一 每 一題 人數 不對 ' + JSON.stringify([I.A[0].pre, I.A[0].post, I.B[0].pre, I.B[0].post]));
  ctx.__r = R; const C = vm.runInContext('drCsv(__r)', ctx); ok(C.length === 10 && C[0][0] === '號碼' && C[1][0] === '40201' && C[1][4] === 40 && C[1][5] === 60 && C[1][6] === 20 && C[7][5] === '' && C.every(r => r.length === C[0].length) && !/姓名/.test(C[0].join()), '一 CSV 不對 ' + JSON.stringify(C[1].slice(0, 8))); }
/* ── 二、頁面 ── */
(async () => { const b = await chromium.launch();
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) { const T = w + 'x' + h + ' ';
    const open = async (opt) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p._er = []; p.on('pageerror', e => p._er.push(e.message));
      await p.route('**/*', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
      await p.addInitScript(o => { if (o.t) window.__DROPEN = 1; window.__FAST128 = 1; try { localStorage.clear(); } catch (e) {} }, opt);
      await p.goto('file://' + path.join(__dirname, 'result.html')); await p.waitForTimeout(250); return p; };
    { const p = await open({}); ok(await p.evaluate(() => !!document.querySelector('.lockp') && !document.querySelector('#cls')), T + '沒 登入 老師看板 的 電腦 應該 是 🔒'); await p.close(); }
    const p = await open({ t: 1 });
    await p.evaluate(D => { window.__POLL = []; LDB.on = () => true; LDB.poll = (pa, ms, cb) => { window.__POLL.push(pa); const m = /rooms\/9(\d{3})\/(drt|drq)/.exec(pa), o = {}; const src = m[2] === 'drt' ? D.DT : D.DQ; Object.keys(src).forEach(k => { if (k.slice(0, 3) === m[1]) o[k] = src[k]; }); setTimeout(() => cb(o), 30); return () => {}; }; }, { DT, DQ });
    const lay = async tag => { const m = await p.evaluate(() => { const vis = e => e.offsetParent && e.getBoundingClientRect().width; const root = document.querySelector('#u128.on') || document.body;
        const fs = [...root.querySelectorAll('*')].filter(e => vis(e) && [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())).map(e => parseFloat(getComputedStyle(e).fontSize));
        const bt = [...root.querySelectorAll('button,.top a')].filter(vis).map(e => e.getBoundingClientRect().height);
        const out = [...root.querySelectorAll('*')].filter(e => { if (!vis(e) || e.closest('.tw')) return false; const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length;
        return { fs: Math.min(...fs), bt: Math.min(...bt), out, sw: document.documentElement.scrollWidth <= innerWidth + 1 }; });
      ok(m.fs >= 18 && m.bt >= 56 && m.out === 0 && m.sw, T + tag + ' 版面（最小 字／最小 按鈕／超出）' + JSON.stringify(m)); };
    await lay('還 沒 選 班');
    await p.click('[data-cls="402"]'); await p.waitForFunction(() => /讀 好 了/.test(document.querySelector('#st').textContent), null, { timeout: 5000 }).catch(() => ok(0, T + '402 沒有 讀 好'));
    ok(await p.evaluate(() => window.__POLL.length === 2 && window.__POLL.every(x => /^rooms\/9402\/dr[tq]$/.test(x))), T + '讀 的 位置 不對');
    for (let t = 1; t <= 7; t++) { await p.click('[data-tab="' + t + '"]'); await p.waitForTimeout(80); await lay('分頁 ' + t);
      const x = await p.evaluate(() => ({ t: document.querySelector('#pane').textContent, rows: document.querySelectorAll('#t3 tr[data-stu]').length, t4: document.querySelectorAll('.t4 tr').length, t5: document.querySelectorAll('#t5 tr').length }));
      if (t === 1) ok(/53\.3/.test(x.t) && /67\.5/.test(x.t) && /14\.2/.test(x.t) && /達到 統計 顯著/.test(x.t) && /t\(5\) = 5\.94/.test(x.t) && /沒有 對照 班/.test(x.t), T + '① 數字／誠實 說明 不對 ' + x.t.slice(0, 160));
      if (t === 2) ok((x.t.match(/6 位/g) || []).length >= 4, T + '② 聽 讀 打 說 四 項 沒 出來');
      if (t === 3) ok(x.rows === 7, T + '③ 應該 7 位 ' + x.rows);
      if (t === 4) ok(x.t4 === 26, T + '④ 每 一題 應該 兩 卷 各 12 題 ' + x.t4);
      if (t === 5) ok(x.t5 === TD.SV.length + 1 && /反向 題/.test(x.t) && /只有 後測 問/.test(x.t), T + '⑤ 問卷 題數 不對 ' + x.t5);
      if (t === 6) ok(/不能 證明/.test(x.t), T + '⑥ 沒有 誠實 說明');
      if (t === 7) ok(await p.evaluate(() => DRR.csv().split('\r\n').length === 8), T + '⑦ CSV 列 數 不對'); }
    await p.click('[data-tab="3"]'); await p.click('#t3 tr[data-stu="40201"]'); await p.waitForTimeout(120);
    ok(await p.evaluate(() => document.querySelector('#u128').className === 'on' && document.querySelectorAll('#u128 .us.go').length === 5 && /402 班 01 號/.test(document.querySelector('#u128 h2').textContent) && /進步 了/.test(document.querySelector('#u128').textContent) && !/姓名：/.test(document.querySelector('#u128').textContent)), T + '③ 點 一列 沒有 這 一位 的 報告 5 段'); await lay('這 一位 的 報告');
    await p.click('#ux2'); ok(await p.evaluate(() => document.querySelector('#u128').className === ''), T + '報告 關 不掉');
    /* 換成 只有 406（2 位）＝ 不 算 檢定 */
    await p.click('[data-cls="402"]'); await p.click('[data-cls="406"]'); await p.waitForTimeout(200); await p.click('[data-tab="1"]'); await p.waitForTimeout(80);
    ok(await p.evaluate(() => /只 列 平均，不 算 檢定/.test(document.querySelector('#pane').textContent) && !/t\(\d+\) =/.test(document.querySelector('#pane').textContent)), T + '不到 5 位 還是 算 了 檢定'); await lay('406 兩 位');
    p._er.forEach(e => ok(0, T + '程式 錯誤 ' + e)); await p.close(); }
  await b.close(); console.log((bad ? '❌' : '✅') + ' 夢想 結果 頁 第一百二十九次 量測 ' + n + ' 項，' + bad + ' 個 失敗'); process.exit(bad ? 1 : 0); })();
