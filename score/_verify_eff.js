/* 量測 score/eff.html（💪 最認真 怎麼 算？2026-12-14 第一百一十八次）：node score/_verify_eff.js（只 印 失敗）
 * ① 例子 的 數字 跟 _teacher.js effCls 的 公式 一樣 ② 四種 螢幕 每 一頁：按鈕 ≧ 48px、標題 ≧ 26px、不 超出 左右、按鈕 在 畫面 裡、動畫 不 超出 ③ 暫停 會 停 */
const path = require('path'), fs = require('fs'); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const T = fs.readFileSync(path.join(__dirname, '_teacher.js'), 'utf8');
ok(T.indexOf('x.eff=x.nh?r1x(.6*x.T+.3*x.D+x.ba+x.bb)') > 0, 'effCls 公式 不是 60／30／＋5／＋5（改了 要 一起 改 _eff.js）');
ok(T.indexOf('ba:nh&&A>=90?5:0,bb:nh&&(d.W<5||B>=90)?5:0') > 0 && /Math\.ceil\(I\.length\*\.1\)/.test(T) && T.indexOf('ut:sec,') > 0, 'effCls 加分 門檻 90%、答錯 不到 5 次、前 10%、時間 不再 ✕ 👀');
const eff = 40 / 60 * 60 + 4 / 5 * 30 + 5 + 5;
ok(eff === 74 && .5 * 86 + .5 * eff === 80, '小華 例子 74、80：' + eff);
const ES = fs.readFileSync(path.join(__dirname, '_eff.js'), 'utf8');
ok(ES.indexOf('40 ＋ 天數 24 ＋ 👀 5 ＋ ✏️ 5 ＝ 74') > 0 && ES.indexOf('40%') < 0 && ES.indexOf('用心 練習 時間') < 0, '_eff.js 還 有 舊 公式 的 字');
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  const N = require('./_eff.js').EFF.SLIDES.length;
  for (const [w, h] of [[1024, 768], [820, 1180], [1920, 1080], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'eff.html')); await p.waitForTimeout(800);
    for (let i = 0; i < N; i++) { await p.waitForTimeout(2600);
      const m = await p.evaluate(() => { const b = [...document.querySelectorAll('.stctl button')], h2 = document.querySelector('.stv h2');
        const all = [...document.querySelectorAll('.stv *')].map(e => e.getBoundingClientRect()).filter(r => r.width);
        return { bt: Math.min(...b.map(x => x.getBoundingClientRect().height)), bot: Math.max(...b.map(x => x.getBoundingClientRect().bottom)), h2: parseFloat(getComputedStyle(h2).fontSize),
          ox: document.documentElement.scrollWidth - innerWidth, L: Math.min(...all.map(r => r.left)), R: Math.max(...all.map(r => r.right)) }; });
      ok(m.bt >= 48 && m.h2 >= 26 && m.ox <= 1 && m.bot <= h + 1 && m.L >= -1 && m.R <= w + 1, w + 'x' + h + ' 第 ' + (i + 1) + ' 頁 ' + JSON.stringify(m));
      if (i < N - 1) await p.click('[data-st="n"]'); }
    await p.click('[data-st="r"]'); await p.click('[data-st="z"]'); await p.waitForTimeout(9800);
    ok(await p.evaluate(() => document.querySelector('.stdot i.on') === document.querySelector('.stdot i')), w + ' 暫停 以後 不 換頁');
    ok(!errs.length, w + ' 錯誤 ' + errs.join('|')); await p.close(); }
  await b.close(); console.log('💪 最認真 動畫 量測 ' + n + ' 項，' + bad + ' 個 失敗');
})();
