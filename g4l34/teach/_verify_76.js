/* g4l34/teach/_verify_76.js — 2026-12-06 第七十六次：
 *  老師 2(1) 🎰 拉霸機 按〔🔊 唸 1 次〕〔▶ 自動播放〕會 唸 拉 出來 的 句子（自動 播放 唸完 才 換 下一張）
 *  老師 2(2) 點 句子 的 一個 字 ＝ 唸 那 個 字＋秒懂 頁；2(3) 注音 方塊 變大；新 功能：每 一頁 點 英文 字 ＝ 秒懂 頁（雙語 注音、KK、IPA、中文、圖示）
 *  老師 4  統整 頁「更多」替換字：美式 語音＋雙語 注音
 *   node g4l34/teach/_verify_76.js   只 印 失敗 */
const path = require('path'), fs = require('fs'), { chromium } = require('/opt/node22/lib/node_modules/playwright');
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
/* 「更多」：每 一句 都 有 語音檔、每 一個 字 都 有 注音 */
const D = require('./_data.js'), ax = fs.readFileSync(path.join(__dirname, 'audio', 'aud.js'), 'utf8'), AUD = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(ax)[1]);
const { akey } = require('../../tools/audio_pack');
const S = D.MORE.SUB; let adv = 0;
Object.keys(S).forEach(k => S[k].adv.forEach(w => { adv++; ok(AUD[akey(w[0])], '「更多」單字 沒有 語音：' + w[0]); }));
const noA = D.MORE.SAY.filter(t => !/__/.test(t) && !AUD[akey(t)]); ok(!noA.length, '這些 句子 沒有 語音：' + noA.slice(0, 5).join('｜') + '（共 ' + noA.length + '）');
(async () => {
  const br = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const vp of [{ width: 1024, height: 768 }, { width: 820, height: 1180 }, { width: 1920, height: 1080 }]) {
    const p = await br.newPage({ viewport: vp }), W = vp.width, errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '#t0'); await p.waitForTimeout(1200);
    const zmiss = await p.evaluate(adv => { const out = []; Object.values(adv).forEach(w => { if (!ZYMAP[w.replace(/’/g, "'")]) out.push(w); }); return out; },
      Object.keys(S).reduce((a, k) => a.concat(S[k].basic.concat(S[k].adv).map(w => w[0]).filter(w => !/-/.test(w))), []));
    ok(!zmiss.length, W + '：替換字 沒有 雙語 注音：' + zmiss.slice(0, 6).join('｜'));
    const k = await p.evaluate(() => CARDS.findIndex(c => c.fn === 'gxslot'));
    await p.evaluate(k => { i = k; draw(0); }, k); await p.waitForTimeout(800);
    await p.evaluate(() => { window.__said = []; const s0 = window.say; window.say = function (t) { window.__said.push(t); return s0.apply(this, arguments); }; });
    await p.click('#gxGo'); await p.waitForTimeout(8000);
    const sen = await p.$eval('#gxOut .gsen', e => e.getAttribute('data-tts'));
    /* 〔🔊 唸 1 次〕＝ 唸 同 一句（不是 第一 句）*/
    await p.evaluate(() => { window.__said = []; }); await p.click('#sayBtn'); await p.waitForTimeout(8000);
    const s1 = await p.evaluate(() => window.__said.join(' '));
    const sen2 = await p.$eval('#gxOut .gsen', e => e.getAttribute('data-tts'));
    ok(sen2 === sen, W + '：按〔唸 1 次〕句子 變 了 ' + sen + ' ➜ ' + sen2);
    ok(s1.replace(/\s+/g, ' ') + '.' === sen || s1 === sen, W + '：〔唸 1 次〕沒有 唸 拉 出來 的 句子：' + sen + ' ／ 唸 了：' + s1);
    /* 2(3) 注音 方塊 大小（開 雙語 注音）*/
    await p.click('#mdsw [data-md="zh"]'); await p.waitForTimeout(700);
    const zr = await p.evaluate(() => { const t = document.querySelector('#gxOut .zqt'), e = document.querySelector('#gxOut .ge'); return t && e ? t.getBoundingClientRect().height / parseFloat(getComputedStyle(e).fontSize) : 0; });
    ok(zr >= .9, W + '：句子 注音 方塊 還是 太 小（' + zr.toFixed(2) + ' 倍 字 高）');
    const fit = await p.evaluate(() => { const c = document.getElementById('card'); return c.scrollHeight <= c.clientHeight + 4; });
    ok(fit, W + '：開 注音 以後 拉霸機 放不下');
    await p.click('#mdsw [data-md="0"]'); await p.waitForTimeout(500);
    /* 2(2) 點 字 ＝ 秒懂 頁 */
    await p.evaluate(() => { window.__said = []; });
    await p.click('#gxOut .gky.k1'); await p.waitForTimeout(3800);
    const pop = await p.evaluate(() => { const b = document.getElementById('wpop'), g = document.getElementById('wpG'), bx = b.querySelector('.wpb').getBoundingClientRect();
      return { on: b.classList.contains('on'), zh: document.getElementById('wpZ').textContent, l: g.querySelectorAll('.wpl').length, kk: g.querySelectorAll('.wpc.kk .zqt').length, go: g.querySelectorAll('.wpc.go').length,
        ip: [].map.call(g.querySelectorAll('.wpc.ip .zqt .p'), e => getComputedStyle(e).display).filter(d => d !== 'none').length,
        out: bx.right > innerWidth + 1 || bx.bottom > innerHeight + 1 || g.scrollWidth > g.clientWidth + 2, fs: parseFloat(getComputedStyle(g).fontSize), said: window.__said.slice() }; });
    ok(pop.on && pop.l >= 3 && pop.kk >= 3 && pop.ip >= 3 && pop.go >= 3 && pop.zh, W + '：秒懂 頁 不 完整 ' + JSON.stringify(pop));
    ok(!pop.out, W + '：秒懂 頁 超出 畫面');
    ok(pop.fs >= 60, W + '：秒懂 頁 字 太 小 ' + pop.fs);
    ok(pop.said.length >= 1, W + '：秒懂 頁 沒有 唸');
    await p.click('#wpC'); await p.waitForTimeout(300);
    /* 最 長 的 字 也 放得下 */
    const lg = await p.evaluate(() => { WPOP('at the convenience store', '在 便利商店', '🏪'); const b = document.querySelector('#wpop .wpb').getBoundingClientRect(), g = document.getElementById('wpG'); const r = [b.right > innerWidth + 1 || b.bottom > innerHeight + 1, g.scrollWidth > g.clientWidth + 2, parseFloat(getComputedStyle(g).fontSize)]; document.getElementById('wpC').click(); return r; });
    ok(!lg[0] && !lg[1], W + '：長 的 片語 秒懂 頁 超出 ' + lg.join(' '));
    /* 每 一頁：點 卡片 的 英文 字 ＝ 秒懂 頁（第 1 張）*/
    await p.evaluate(() => { i = 0; draw(0); }); await p.waitForTimeout(900);
    await p.click('#card .tk[data-w]'); await p.waitForTimeout(600);
    ok(await p.evaluate(() => document.getElementById('wpop').classList.contains('on')), W + '：點 第 1 張 的 英文 字 沒有 秒懂 頁');
    await p.click('#wpC');
    /* 〔▶ 自動播放〕在 拉霸機 這 一張：唸 句子 ➜ 接 下一張 */
    await p.evaluate(k => { i = k; draw(0); window.__said = []; }, k); await p.waitForTimeout(800);
    const at = await p.evaluate(() => document.querySelector('#gxOut .gsen').getAttribute('data-tts'));
    await p.click('#play'); await p.waitForTimeout(16000);
    const r2 = await p.evaluate(() => [window.__said.join(' '), i, CARDS.length, AUTO]);
    ok(r2[0].indexOf(at.replace(/\.$/, '').split(' ')[0]) >= 0, W + '：自動 播放 沒有 唸 拉霸機 的 句子（唸 了：' + r2[0].slice(0, 80) + '）');
    ok(r2[1] !== k || (k === r2[2] - 1 && !r2[3]), W + '：自動 播放 卡 在 拉霸機（沒有 接 下一張／最後 一張 沒有 停）');
    await p.evaluate(() => { try { stopPlay(); } catch (e) {} });
    ok(!errs.length, W + '：JS 例外 ' + errs.join(' | '));
    await p.close(); }
  await br.close();
  bad.forEach(m => console.log('✗ ' + m)); console.log((bad.length ? '❌' : '✅') + ' 第七十六次 g4l34 拉霸機 唸／點 字 秒懂 頁／更多：' + n + ' 項，' + bad.length + ' 個 失敗');
})();
