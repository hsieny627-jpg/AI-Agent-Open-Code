/* dream/_verify.js — 🌟 寫 我 的 夢想 短文（write.html）＋🎰 拉霸機（slot.html）量測。只 印 失敗 項＋一行 總結。
 *   node dream/_verify.js     （動畫＋25 題：node lesson/_verify.js dream、node lesson/_verify.js dream/g3）
 * 量：三種 螢幕 ✕ 三／四年級：每 一步 選項 沒有 超出、照片 都 載得到、短文 表格、打錯 ➜ 紅框＋提示、打對 ➜ 下一句、成果秀（照片、句子、語音 鑰匙 都 有）、3D 特效 解鎖、成績 格式、拉霸機 轉 10 次 句子 都 有 語音 */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const dir = __dirname;
const VPS = (process.env.VP || '1024x768,820x1180,1920x1080').split(',').map(s => s.split('x').map(Number));
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
(async () => {
  const b = await chromium.launch();
  for (const [W, H] of VPS) for (const G of [4, 3]) {
    const tag = W + 'x' + H + ' G' + G;
    const p = await b.newPage({ viewport: { width: W, height: H } }); await p.addInitScript(() => { window.__DROPEN = 1; window.__DRSKIPREC = 1; /* 第一百二十四次：這 支 不 量 🎤 錄音（_verify_124.js 量）*/ });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    const bad = []; p.on('requestfailed', r => { if (/\/ph\/|audio\//.test(r.url())) bad.push(r.url()); });
    await p.route('**/*', r => /googleapis|gstatic|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__SCORE_TEST_OFF = 1; window.__DRNOWARM = 1; window.__REC = []; });
    await p.goto('file://' + dir + '/write.html?g=' + G); await p.waitForTimeout(300);
    const over = () => p.evaluate(() => [...document.querySelectorAll('#pick .card,#pick button,#pick .ln')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).length);
    ok(await over() === 0, tag + ' ① 名字 超出 畫面');
    await p.click('.nmg button[data-nm="Zoe"]'); await p.waitForTimeout(700);
    ok(await p.evaluate(() => DRW.ST.nm === 'Zoe' && DRW.ST.step === 1), tag + ' 點 名字 沒有 到 ② 職業');
    ok(await over() === 0, tag + ' ② 職業 超出 畫面');
    await p.click('.lkall'); await p.waitForTimeout(150);
    ok(await p.evaluate(() => document.querySelectorAll('#opt .card img').length === 35), tag + ' 職業 不是 35 張 照片（第一百一十八次 20 ➜ 35）');
    await p.evaluate(() => Promise.all([...document.querySelectorAll('#opt img')].map(i => { i.loading = 'eager'; return i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }); })));
    ok(await p.evaluate(() => [...document.querySelectorAll('#opt img')].every(i => i.naturalWidth > 100)), tag + ' 有 照片 載不到');
    await p.click('#lkRe'); await p.waitForTimeout(150);
    /* 第一百二十三次：💭 想 一想（6 張 大 卡＋都 喜歡）➜ 像 的 職業 排 最 前面、全部 35 個 都 還 在 */
    ok(await p.evaluate(() => document.querySelectorAll('#opt .lk').length === 6 && !!document.querySelector('.lkall') && !document.querySelector('#opt .card')), tag + ' ② 以前 沒有「想 一想」');
    ok(await p.evaluate(() => [...document.querySelectorAll('#opt .lk,#opt .lkall')].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1 && r.height >= 60 && parseFloat(getComputedStyle(e.querySelector('b') || e).fontSize) >= 20; })), tag + ' 想 一想 的 卡 超出 畫面 或 字 太小');
    await p.click('#opt .lk[data-lk="make"]'); await p.waitForTimeout(250);
    ok(await p.evaluate(() => { const c = [...document.querySelectorAll('#opt .card[data-j]')], first = DR.jobs[+c[0].getAttribute('data-j')]; return c.length === DR.jobs.length && new Set(c.map(x => x.getAttribute('data-j'))).size === DR.jobs.length && first.lk.indexOf('make') >= 0 && /動手 做 東西/.test(document.querySelector('.lkh').textContent); }), tag + ' 想 一想 以後 職業 沒有 排 好 或 少 了 職業');
    ok(await over() === 0, tag + ' 想 一想 以後 的 職業 頁 超出 畫面');
    await p.click('#lkRe'); await p.waitForTimeout(150); ok(await p.evaluate(() => document.querySelectorAll('#opt .lk').length === 6), tag + '〔重新 想〕沒有 回到 想 一想'); await p.click('.lkall'); await p.waitForTimeout(150);
    ok(await p.evaluate(() => document.querySelectorAll('#opt .card[data-j]').length === DR.jobs.length), tag + '「都 喜歡」沒有 列出 全部 職業');
    const ei = await p.evaluate(() => DR.jobs.findIndex(j => j.en === 'engineer')); await p.click('#opt .card[data-j="' + ei + '"]'); await p.waitForTimeout(700);   /* engineer（an）*/
    if (true) {   /* 第一百零八次：三年級 也 三句 */
      const one = await p.evaluate(() => DRW.ST.j.pl.length === 1);   /* 只有 一個 地點 ＝ 自動 選好、直接 到 ④ */
      if (!one) { ok(await p.evaluate(() => DRW.ST.step === 2), tag + ' 沒有 到 ③ 地點'); ok(await over() === 0, tag + ' ③ 地點 超出 畫面');
        await p.click('#opt .card[data-p="0"]'); await p.waitForTimeout(700); }
      ok(await p.evaluate(() => DRW.ST.step === 3), tag + ' 沒有 到 ④ 國家');
      ok(await p.evaluate(() => document.querySelectorAll('#opt .card .flg').length === 6), tag + ' 國旗 不是 6 個');
      await p.click('#opt .card[data-c="1"]'); await p.waitForTimeout(700);
    }
    /* 第一百三十二次：第一百三十一次 起 每 個 字 正下方 有 中文 ➜ 只 讀 英文 那 一排（一個 字 一欄）*/ const my = await p.evaluate(() => [...document.querySelectorAll('#my .ln .s')].map(e => [...e.querySelectorAll('.gzc > span')].map(x => x.textContent).join(' ').replace(/ \.$/, '.')));
    ok(my.length === 3 && !my.join('').includes('　'), tag + ' 短文 表格 不 完整：' + my.join(' | '));
    ok(my[1] === 'I want to be an engineer.', tag + ' a／an 錯：' + my[1]);
    ok(await p.evaluate(() => !!document.querySelector('#goType')), tag + ' 全部 選好 沒有〔開始 打字〕');
    /* 語音 鑰匙 */
    const miss = await p.evaluate(G => { const m = []; for (let k = 0; k < 3; k++) { const t = [s1, s2, s3][k]; } const S = DRW.ST, A = [s2(S.j)]; A.push(s3(S.j, S.p, S.c)); A.push(s1(S.nm)); A.forEach(t => { const sp = /^(.*) (in [A-Z][A-Za-z ]+\.)$/.exec(t); if (!L3AUD[akey(t)] && !(sp && L3AUD[akey(sp[1])] && L3AUD[akey(sp[2])])) m.push(t); }); return m; }, G);
    ok(!miss.length, tag + ' 沒有 語音：' + miss.join(' | '));
    await p.click('#goType', { force: true }); await p.waitForTimeout(400);
    ok(await p.evaluate(() => document.querySelector('#type').classList.contains('on')), tag + ' 沒有 到 打字');
    /* 打錯 */
    await p.fill('#tIn', 'i'); await p.dispatchEvent('#tIn', 'input');
    ok(await p.evaluate(() => document.querySelector('#tIn').classList.contains('bad') && /大寫/.test(document.querySelector('#tHint').textContent)), tag + ' 打 小寫 i 沒有 紅框＋大寫 提示');
    const NL = 3;
    for (let k = 0; k < NL; k++) {
      const t = await p.evaluate(k => [s1, s2, s3][k] === s3 ? s3(DRW.ST.j, DRW.ST.p, DRW.ST.c) : k === 0 ? s1(DRW.ST.nm) : s2(DRW.ST.j), k);
      await p.fill('#tIn', t.replace(/’/g, "'")); await p.dispatchEvent('#tIn', 'input');
      ok(await p.evaluate(() => document.querySelector('#tIn').classList.contains('ok')), tag + ' 打對 沒有 綠框：' + t);
      await p.waitForTimeout(3600);
      const tov = await p.evaluate(() => [...document.querySelectorAll('#tTgt .ch')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1; }).length);
      ok(tov === 0, tag + ' 打字 句子 超出');
    }
    await p.waitForFunction(() => document.querySelector('#show').classList.contains('on'), null, { timeout: 15000 }).catch(() => {});
    ok(await p.evaluate(() => document.querySelector('#show').classList.contains('on')), tag + ' 沒有 成果秀');
    ok(await p.evaluate(() => /ph\/engineer_\d_w\.jpg/.test(document.querySelector('#kb').style.backgroundImage)), tag + ' 成果秀 照片 不 對');
    ok(await p.evaluate(() => document.querySelector('#who').textContent === 'Zoe'), tag + ' 名字 沒 出現');
    await p.waitForTimeout(9000);
    const L = await p.evaluate(() => { const r = [...document.querySelectorAll('#lines .tgt')].map(e => e.getBoundingClientRect()); return { n: r.length, over: r.filter(x => x.right > innerWidth + 1 || x.left < -1 || x.bottom > innerHeight).length }; });
    ok(L.over === 0, tag + ' 成果秀 句子 超出 畫面');
    await p.evaluate(() => DRW.fxGo()); await p.waitForTimeout(1200);
    const fx = await p.evaluate(() => ({ cv: !!document.querySelector('#fxh canvas'), on: document.querySelectorAll('#fxl button:not([disabled])').length, sc: DRW.ST.score }));
    ok(fx.cv, tag + ' 沒有 3D 特效');
    ok(fx.on >= 1 && fx.sc >= 0 && fx.sc <= 100, tag + ' 特效 解鎖／分數 不 對 ' + JSON.stringify(fx));
    const fov = await p.evaluate(() => [...document.querySelectorAll('#fxl button,#sbar button')].filter(e => { const r = e.getBoundingClientRect(); /* 第一百二十四次：特效 那 一排 改成 一排 可以 左右 滑（不 蓋住 照片）➜ 只 量 上下；下面 的 大 按鈕 照舊 量 四邊 */ return (!e.closest('#fxl') && r.right > innerWidth + 1) || r.bottom > innerHeight + 1 || r.left < -1 && !e.closest('#fxl'); }).length);
    ok(fov === 0, tag + ' 特效 按鈕 超出');
    ok(!errs.length, tag + ' JS 錯誤：' + errs.slice(0, 2).join(' | '));
    ok(!bad.length, tag + ' 檔案 載不到：' + bad.slice(0, 2).join(' | '));
    /* 🎰 拉霸機 */
    await p.goto('file://' + dir + '/slot.html?g=' + G); await p.waitForTimeout(300);
    for (let i = 0; i < 3; i++) {
      await p.click('#spin', { force: true }); await p.waitForTimeout(3600);
      const r = await p.evaluate(G => { const c = { j: R.j, p: R.p, c: R.c }, A = [s2(c.j)]; A.push(s3(c.j, c.p, c.c)); return { miss: A.filter(t => { const sp = /^(.*) (in [A-Z][A-Za-z ]+\.)$/.exec(t); return !L3AUD[akey(t)] && !(sp && L3AUD[akey(sp[1])] && L3AUD[akey(sp[2])]); }), out: document.querySelectorAll('#out .tgt').length, ov: [...document.querySelectorAll('.reel,#out .tgt')].filter(e => { const b = e.getBoundingClientRect(); return b.right > innerWidth + 1; }).length }; }, G);
      ok(!r.miss.length, tag + ' 拉霸機 沒有 語音：' + r.miss.join(' | '));
      ok(r.out === 2, tag + ' 拉霸機 沒有 句子');
      ok(r.ov === 0, tag + ' 拉霸機 超出 畫面');
    }
    ok(!errs.length, tag + ' 拉霸機 JS 錯誤：' + errs.slice(0, 2).join(' | '));
    await p.close();
  }
  await b.close();
  fails.forEach(f => console.log('❌ ' + f));
  console.log((fails.length ? '❌ ' : '✅ ') + n + ' 項，失敗 ' + fails.length);
  process.exit(fails.length ? 1 : 0);
})();
