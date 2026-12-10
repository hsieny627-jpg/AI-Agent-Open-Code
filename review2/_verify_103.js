/* review2/_verify_103.js — 第一百零三次 ③ result.html 🏃 練習量（次數＋時間 兩 張 散佈 圖＋相關）。只印 失敗 項＋一行 總結。
 * 假 前後測（6 位）＋假 成績 伺服器（fetch a:'teacher'）：只 算 前測 ➜ 後測 之間、不 算 pre／post／fx／作廢／太快 亂按；⏸ 做 一半 ＝ 不 算 次數、時間 照 算（跟 _calc.js secOf 一樣）；
 * 練 愈 多 進步 愈 多 ＝ r > 0.9；CSV 多 兩 欄；1180×820、820×1180、1920×1080 圖 不 超出。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
(async () => { const b = await chromium.launch();
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) { const p = await b.newPage({ viewport: { width: w, height: h } }); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.addInitScript(() => { sessionStorage.setItem('tpw', 'x'); window.SCORE_URL = 'https://script.google.com/x'; const T0 = Date.parse('2026-12-01T09:00:00+08:00'), D = 864e5;
      const cols = ['時間', '5碼', '年級', '班級', '座號', '類別', '題組', '題組名稱', '玩法', '題數', '答對', '正確率', '總分百分制', '訂正成功', '配對', '翻錯', '秒數', '原始分數', '秒按', '來源', '平板', '編號', '每題', '作廢'];
      const row = (t, id, set, m, nq, fast, x, nm) => { const o = { '時間': t, '5碼': id, '題組': set, '題組名稱': nm || 'Review 2', '玩法': m, '題數': nq, '秒按': fast, '秒數': nq * 5, '每題': JSON.stringify(Array.from({ length: nq }, (_, i) => [1, 0, 5, i < fast ? 1 : 0, .5, i])), '作廢': x || '' }; return cols.map(k => o[k] == null ? '' : o[k]); };
      const rows = []; ['40201', '40202', '40203', '40204', '40205', '40206'].forEach((id, k) => { for (let j = 0; j < k * 2; j++) rows.push(row(T0 + D + j * 6e5, id, 'g4gm_r2-s1', '遊戲', 8, 0));
        rows.push(row(T0 - D, id, 'g4gm_r2-s2', '遊戲', 8, 0)); rows.push(row(T0 + D, id, 'g4gm_r2-pre', '題目', 10, 0)); rows.push(row(T0 + D, id, 'g4gm_r2-fx', '題目', 1, 0));
        rows.push(row(T0 + D, id, 'g4gm_r2-s3', '遊戲', 8, 8)); rows.push(row(T0 + D, id, 'g4gm_r2-s3', '遊戲', 8, 0, '作廢')); rows.push(row(T0 + D, id, 'g4gm_r2-s3', '遊戲', 8, 0, '', 'x｜⏸ 任務只完成到第 3／8 題')); rows.push(row(T0 + 9 * D, id, 'g4gm_r2-s3', '遊戲', 8, 0)); rows.push(row(T0 + D, id, 'g3gm_l34-x25', '遊戲', 8, 0)); });
      window.__T0 = T0; const f0 = window.fetch; window.fetch = (u, o) => /script\.google/.test(String(u)) ? Promise.resolve({ json: () => Promise.resolve({ ok: true, cols, rows }) }) : f0(u, o); });
    await p.goto('file://' + __dirname + '/result.html'); await p.waitForTimeout(500);
    await p.evaluate(() => { const D = 864e5, T0 = __T0; STOPS.forEach(f => f()); STOPS = []; DT = {}; DQ = {}; ['40201', '40202', '40203', '40204', '40205', '40206'].forEach((i, k) => { DT[i] = { pre: { v: 20, ans: TD.pre.items.map(() => 0.3), t: T0 }, post: { v: 20, ans: TD.pre.items.map(() => Math.min(1, 0.3 + k * 0.12)), t: T0 + 5 * D } }; }); paint(); prLoad(0); });
    await p.waitForTimeout(600);
    const R = await p.evaluate(() => { const o = {}, P = (window.__PR || {}).P || []; o.n = P.length; o.cnt = P.map(x => x.n).join(','); o.min = P.map(x => x.min).join(','); o.rn = __PR && __PR.Sn.r; o.rm = __PR && __PR.Sm.r;
      o.svg = document.querySelectorAll('#pr svg.prs').length; o.dots = document.querySelectorAll('#pr svg.prs circle').length; o.txt = document.getElementById('pr').innerText;
      o.over = [].slice.call(document.querySelectorAll('#pr svg, #pr table')).filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length;
      o.fs = Math.min.apply(null, [].slice.call(document.querySelectorAll('#pr .vd, #pr td, #pr th, #pr .kpi span')).map(e => parseFloat(getComputedStyle(e).fontSize)));
      o.h2 = [].map.call(document.querySelectorAll('.bx h2'), e => e.textContent.slice(0, 2)).join(''); o.csv = csv().split('\n'); return o; });
    const tag = w + '×' + h;
    ok(R.n === 6, tag + ' 人數 ' + R.n); ok(R.cnt === '0,2,4,6,8,10', tag + ' 練習 次數 算錯 ' + R.cnt); ok(R.min === '0.7,2,3.3,4.7,6,7.3', tag + ' 練習 分鐘 算錯 ' + R.min);
    ok(R.rn > 0.9 && R.rm > 0.9, tag + ' 相關 r 不對 ' + R.rn + ' ' + R.rm); ok(R.svg === 2 && R.dots === 12, tag + ' 兩 張 散佈 圖 ' + R.svg + '／' + R.dots);
    ok(/練習 次數 愈 多 的 人，進步 也 愈 多/.test(R.txt) && /練習 時間 愈 多 的 人，進步 也 愈 多/.test(R.txt), tag + ' 結論 文字 沒有');
    ok(!R.over, tag + ' 圖／表 超出 畫面'); ok(R.fs >= 16, tag + ' 字 太 小 ' + R.fs); ok(/①②③④⑤⑥⑦⑧/.test(R.h2.replace(/\s/g, '')) || R.h2.indexOf('④') >= 0 && R.h2.indexOf('⑧') >= 0, tag + ' 標題 編號 ' + R.h2);
    ok(/練習次數/.test(R.csv[0]) && R.csv.some(l => /^40206,.*,10,7\.3\s*$/.test(l)), tag + ' CSV 練習 兩 欄 ' + R.csv.filter(l => /^40206/.test(l))[0]);
    /* 沒有 密碼 ＝ 按鈕 */
    await p.evaluate(() => { sessionStorage.removeItem('tpw'); localStorage.removeItem('tpw7'); PR.st = ''; window.prompt = () => ''; prLoad(1); });
    ok(await p.evaluate(() => /要 老師 密碼/.test(document.getElementById('pr').innerText) && !!document.querySelector('#pr .prb')), tag + ' 沒 密碼 沒有 提示＋按鈕');
    ok(!er.length, tag + ' 錯誤 ' + er.join('|')); await p.close(); }
  await b.close(); console.log((bad ? '❌ ' : '✅ ') + 'review2 第一百零三次 result 練習量 ' + n + ' 項 ' + bad + ' 失敗');
})();
