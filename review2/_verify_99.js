/* review2/_verify_99.js — 第九十九次 🧩 句子 的 秘密 動畫：量測（只 印 失敗＋一行 總結）
 *  3 種 螢幕：每 一段〔⚡ 全部 出來〕➜ 畫面 放得下、句子 有 句點、動詞 紅底、＝ 是／動作 標籤、〔🔍〕、〔▶ 下一頁〕亮、〔📝 隨堂 練習〕（第 1～12 段）；
 *  隨堂 練習 每 一段 2 題 做完（點 字／選 答案）➜「完成」、放得下、字 ≧ 24px；▶ 自動 播放 會 自己 換 下一段；沒有 JS 錯誤。 */
const { chromium } = require('playwright'), path = require('path');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const U = 'file://' + __dirname + '/';
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] });
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const er = []; p.on('pageerror', e => er.push(e.message)); await p.addInitScript(() => { window.__R2OPEN = 1; /* 第一百二十六次 */ });
    await p.route(/script\.google\.com|firebaseio|googleapis/, r => r.abort());
    await p.goto(U + 'secret.html'); await p.waitForTimeout(500);
    await p.evaluate(() => { document.querySelectorAll('.scov,.ov,#scov').forEach(o => o.remove()); localStorage.setItem('r2ss_auto', '0'); });
    const NS = await p.evaluate(() => SSD.scenes.length);
    for (let i = 0; i < NS; i++) {
      await p.evaluate(i => { SSshow('ani'); SSscene(i); }, i); await p.waitForTimeout(200);
      await p.click('#aF'); await p.waitForTimeout(500);
      const r = await p.evaluate(() => { const st = document.getElementById('stage'), R = st.getBoundingClientRect(), W = [...st.querySelectorAll('.wd')];
        const cs = e => getComputedStyle(e).backgroundColor;
        return { nx: !document.getElementById('aN').disabled, q: !document.getElementById('aQ').hidden, sen: st.querySelectorAll('.sen').length, pd: st.querySelectorAll('.sen .pd').length,
          out: W.filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 2 || r.left < -2 || r.bottom > innerHeight + 2; }).length,
          vRed: W.filter(e => e.classList.contains('v') || e.classList.contains('b')).every(e => { const m = cs(e).match(/\d+/g); return m && +m[0] > 150 && +m[1] < 90; }),
          tg: [...st.querySelectorAll('.wd .tg')].map(e => e.textContent).join('|'), arrow: /➜ 動作|➜ be/.test(st.textContent), zoom: [...st.querySelectorAll('.wpz')].length, txt: st.textContent.length,
          ctl: [...document.querySelectorAll('.ctl .cb')].filter(b => !b.hidden).every(b => { const r = b.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.height >= 56; }) }; });
      const tag = w + ' 第 ' + (i + 1) + ' 段 ';
      ok(r.nx && r.txt > 10, tag + '全部 出來 以後 下一頁 沒 亮 或 沒 畫面');
      ok(r.out === 0, tag + '字 超出 畫面 ' + r.out);
      ok(r.vRed, tag + '動詞 不是 紅底');
      ok(!r.arrow && !/➜ 動作/.test(r.tg), tag + '還有 ➜ 動作');
      ok(r.ctl, tag + '下面 按鈕 被 切掉 或 太小');
      if (r.sen && i < 12 && i !== 11) ok(r.pd >= 1, tag + '句子 沒有 句點');
      if (r.sen && i < 12) ok(r.zoom >= 1, tag + '沒有〔🔍〕');
      ok(r.q === (i < 12), tag + '隨堂 練習 按鈕 ' + r.q);
      if (i < 12) {
        await p.click('#aQ', { force: true }); await p.waitForTimeout(250);
        for (let k = 0; k < 2; k++) {
          const f = await p.evaluate(() => { const c = document.querySelector('#qzb .qc').getBoundingClientRect(), fs = Math.min(...[...document.querySelectorAll('#qzb .qa,#qzb .qo button,#qzb .wd b')].map(e => parseFloat(getComputedStyle(e).fontSize)));
            return { fit: c.bottom <= innerHeight + 1 && c.right <= innerWidth + 1 && c.top >= -1, fs, o: document.querySelectorAll('#qzb .qo button').length, w: document.querySelectorAll('#qzb .qs .wd').length }; });
          ok(f.fit, tag + '隨堂 練習 放不下'); ok(f.fs >= 24, tag + '隨堂 練習 字 太小 ' + f.fs);
          for (let t = 0; t < 4; t++) { const done = await p.evaluate(() => !document.querySelector('#qzb .qn').hidden); if (done) break;
            if (f.o) await p.click('#qzb .qo button:nth-child(' + (t % f.o + 1) + ')'); else await p.click('#qzb .qs .wd:nth-child(' + (t % f.w + 1) + ')'); await p.waitForTimeout(120); }
          ok(await p.evaluate(() => !document.querySelector('#qzb .qn').hidden && /答對|答案/.test(document.querySelector('#qzb .qr').textContent)), tag + '隨堂 練習 第 ' + (k + 1) + ' 題 沒有 結果');
          await p.click('#qzG'); await p.waitForTimeout(150);
        }
        ok(await p.evaluate(() => /完成/.test(document.querySelector('#qzb h2').textContent)), tag + '隨堂 練習 沒有「完成」');
        await p.evaluate(() => document.getElementById('qzb').remove());
      }
    }
    /* ▶ 自動 播放：第 1 段 演完 ➜ 自己 到 第 2 段 */
    await p.evaluate(() => { SSshow('ani'); SSscene(0); }); await p.click('#aA', { force: true }); await p.click('#aF', { force: true }); await p.waitForTimeout(3000);
    ok(await p.evaluate(() => SSA.i === 1), w + ' 自動 播放 沒有 換 下一段');
    await p.click('#aA');
    /* 🏅 背誦 總驗收：假 麥克風（每 次 85 分）；第 1 次 ＝ s13、把 第 1 次 改成 昨天 ➜ 第 2 次 ＝ s14 */
    for (const [day, want] of [[0, '13'], [1, '14']]) {
      await p.evaluate(day => { window.SENT = []; window.scQAdd = o => SENT.push(o); window.scLive = () => true; window.scFlush = () => {}; window.SCID = '40230';
        window.REC = { supported: () => true, ref: (u, cb) => cb({}), open: cb => cb(), start: (lv, stop) => setTimeout(stop, 80), stop: cb => cb({}), score: () => ({ tot: 85 }) };
        if (day) localStorage.setItem('r2rc:40230', JSON.stringify({ d1: '2026-1-1' })); else localStorage.removeItem('r2rc:40230'); sayStop(); document.getElementById('fb').className = ''; SShub(); SSstart('13'); }, day);
      await p.waitForTimeout(2900);
      for (let k = 0; k < 7; k++) { if (await p.evaluate(() => document.getElementById('end').classList.contains('on'))) break;
        const okH = await p.waitForFunction(() => { const b = document.querySelector('#rcH'); return b && !b.disabled; }, null, { timeout: 15000 }).then(() => 1, () => 0); if (!okH) { ok(0, w + ' 背誦 第 ' + (k + 1) + ' 句 沒有〔🙈 藏 起來〕'); break; }
        if (k === 0) ok(await p.evaluate(() => { const r = document.querySelector('.rcph'); return !!r && r.getBoundingClientRect().bottom <= innerHeight; }), w + ' 背誦 沒有 照片 或 超出');
        await p.click('#rcH'); ok(await p.evaluate(() => document.querySelectorAll('#rcS .wd.gap').length === document.querySelectorAll('#rcS .wd').length), w + ' 背誦 英文 沒有 藏 起來');
        await p.click('#rcG'); await p.waitForSelector('#rcN', { timeout: 5000 }); await p.click('#rcG'); await p.waitForSelector('#rcN', { timeout: 5000 });
        if (k === 0) ok(await p.evaluate(() => /第 2 次/.test(document.getElementById('rcR').textContent) && /最高 85/.test(document.getElementById('rcR').textContent)), w + ' 錄音 不 限 次數／最高 分 不對');
        await p.click('#rcN'); await p.waitForFunction(() => { const b = document.getElementById('fbN'); return b && !b.disabled; }, null, { timeout: 15000 }).catch(() => {}); await p.click('#fbN', { force: true }); await p.waitForTimeout(300);
      }
      const S = await p.evaluate(() => SENT.map(o => [o.set, o.raw, o.name]));
      ok(S.length === 1 && S[0][0] === 'g4gm_r2-s' + want && S[0][1] === 85 && /第 \d 次/.test(S[0][2]), w + ' 背誦 成績 不對 ' + JSON.stringify(S));
    }
    ok(er.length === 0, w + ' JS 錯誤：' + er.slice(0, 3).join(' / '));
    await p.close();
  }
  await b.close();
  console.log((bad ? '❌' : '✅') + ' 句子 的 秘密 第九十九次：' + n + ' 項，' + bad + ' 個 失敗');
  process.exit(bad ? 1 : 0);
})();
