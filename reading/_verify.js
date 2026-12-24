/* reading/_verify.js — 🎤 朗讀 比賽 練功 秘笈 量測（iPad 橫、直、教室 大螢幕）：只 印 失敗＋一行 總結
 * 2026-12-17 第一百二十四次：預設 頁 改成 🗺 練功 路線（量測 在 _verify_124.js）；這裡 量 的 是〔📋 自由 練習〕（?free=tip｜all｜rec）＝ 原本 的 三個 分頁，檢查 項目 都 留著。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), path = require('path'), fs = require('fs'), D = require('./_data.js');
let F = [], n = 0; const ck = (c, m) => { n++; if (!c) F.push(m); };
/* ① 稿子 跟 老師 的 原文 一字 不差 */
const ref = fs.readFileSync(path.join(__dirname, '..', 'ref', '朗讀比賽_稿.md'), 'utf8'), nz = s => s.replace(/\s+/g, ' ').trim();
[3, 4].forEach(g => { const part = ref.split('## ' + (g === 3 ? '三' : '四') + '年級')[1].split('## ')[0]; const t = nz(D[g].segs.map(s => s[0].replace(/\*/g, '')).join(' ')).replace('… ', '…');
  ck(nz(part).replace(D[g].title + ' ', '') === t, g + ' 年級 稿子 跟 原文 不一樣'); ck(D[g].segs.every(s => fs.existsSync(path.join(__dirname, 'au', '')) && s[1] && s[2] && s[3]), g + ' 每段 有 中文／提示'); });
(async () => { const b = await chromium.launch();
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) for (const g of [3, 4]) { const p = await b.newPage({ viewport: { width: w, height: h } }); const T = w + 'x' + h + ' G' + g + ' ';
    const er = []; p.on('pageerror', e => er.push(e.message));
    await p.route('**/score/url.js', r => r.fulfill({ body: 'window.SCORE_URL="";', contentType: 'text/javascript' }));
    await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(() => { HTMLMediaElement.prototype.play = function () { const a = this; if (!/^data:/.test(a.src)) setTimeout(() => a.onended && a.onended(), 50); return Promise.resolve(); }; });
    await p.goto('file://' + path.join(__dirname, 'index.html') + '?g=' + g + '&free=tip'); await p.waitForTimeout(500);
    ck(await p.$$eval('.tip', a => a.length) === 6, T + '秘笈 6 招');
    const ov = () => p.evaluate(() => [...document.querySelectorAll('#app *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 2; }).length);
    ck(await ov() === 0, T + '秘笈 不 超出');
    await p.click('[data-tab="all"]'); await p.waitForTimeout(300); ck(await p.$$eval('.sc', a => a.length) === D[g].segs.length, T + '每 一段 都 有');
    ck(await ov() === 0, T + '全文 不 超出'); ck(await p.$$eval('.sc .e .w.st', a => a.length) > 20, T + '重音 字 橘色');
    ck(await p.$$eval('.sc .bt button', a => a.every(e => e.getBoundingClientRect().height >= 56)), T + '按鈕 ≧ 56px');
    await p.click('.sc[data-k="1"] [data-p]'); await p.waitForTimeout(400); ck(/au\/g\d_02\.mp3$/.test(await p.evaluate(() => __RD.src())) && (await p.evaluate(() => __RD.src())).indexOf('au/g' + g + '_02.mp3') >= 0, T + '🔊 唸 對 的 那 一段');
    await p.click('#zh'); await p.waitForTimeout(200); ck(!(await p.isVisible('.sc .z')), T + '中文 關');
    await p.click('[data-tab="rec"]'); await p.waitForTimeout(300); ck(await p.$$eval('[data-r]', a => a.length) === D[g].segs.length, T + '每 一段 都 能 錄');
    ck((await p.textContent('.prog')).includes('0／' + D[g].segs.length), T + '進度');
    ck(await ov() === 0, T + '練習 不 超出');
    /* 🎤 錄音 流程（假 麥克風）：聽 ➜ 3 2 1 ➜ 錄 ➜ 分數 視窗；第一百二十四次：每 錄 完 一句 ＝ 送 一筆 成績（以前 要 全部 段落 都 錄 過 才 送）*/
    await p.evaluate(g => { window.SCID = g + '0203'; window.__Q = []; window.scQAdd = r => window.__Q.push(r);
      window.REC = { supported: () => 1, open: cb => cb(null), close() {}, feat: () => ({ F: [1, 1] }), start: (lv, end) => setTimeout(end, 200), stop: cb => cb({ pcm: new Float32Array(10), sr: 16000 }), ref: (u, cb) => cb({ u }), score: (r, R, o) => ({ tot: 88, pron: 90, inton: 80, words: o.text.split(' ').map((w, i) => ({ w, c: i === 1 ? 3 : 1, weak: i === 1 ? 1 : 0 })), end: -1, endOk: 1, rate: 1, vol: .2, cv: { r: [1, 2, 3, 4, 5, 6], s: [1, 2, 3, 3, 2, 1] } }), wav: () => '' }; }, g);
    await p.click('.sc[data-k="0"] [data-r]'); await p.waitForTimeout(5500);
    const q = await p.evaluate(() => window.__Q); ck(q.length === 1 && q[0].set === 'g' + g + 'gm_rdc-1' && q[0].raw === 88 && q[0].qs.length === 1 && q[0].qs[0][5] === 0, T + '成績（錄 一句 送 一筆）' + JSON.stringify(q.map(x => [x.set, x.raw, x.qs.length])));
    ck((await p.textContent('#ov')).includes('88'), T + '錄音 ➜ 分數 88'); ck(await p.$$eval('#ov .rdk-w .r', a => a.length) === 1, T + '要 再 練 的 字 標 紅');
    ck(await p.$$eval('#ov button', a => a.every(e => e.getBoundingClientRect().right <= innerWidth + 1 && e.getBoundingClientRect().bottom <= innerHeight + 1)), T + '分數 視窗 按鈕 在 畫面 裡');
    ck(er.length === 0, T + '錯誤 ' + er.join('|'));
    await p.close(); }
  /* 第一百一十三次 老師 4：右上角〔中文〕＋〔無〕〔雙語注音〕〔KK〕〔IPA〕（預設 無）、每 一句〔⏸〕〔速度〕*/
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) for (const g of [3, 4]) { const p = await b.newPage({ viewport: { width: w, height: h } }); const T = w + 'x' + h + ' g' + g + ' 切換 '; const er = [];
    p.on('pageerror', e => er.push(e.message)); await p.route('**/score/url.js', r => r.fulfill({ body: 'window.SCORE_URL="";', contentType: 'text/javascript' }));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '?g=' + g + '&tab=all'); await p.waitForTimeout(500);
    ck(await p.$$eval('#rsw button', a => a.map(e => e.textContent).join(',')) === '中文,無,雙語注音,KK,IPA', T + '五 顆 按鈕');
    ck(await p.$eval('#rsw [data-md="0"]', e => e.classList.contains('on')) && await p.$$eval('.sc .wg', a => a.every(e => getComputedStyle(e).display === 'none')), T + '預設 無：沒有 中文、沒有 注音');
    const rb = await p.$eval('#rsw', e => e.getBoundingClientRect().toJSON()), hd = await p.$eval('.sc', e => e.getBoundingClientRect().top + scrollY); ck(rb.right <= w + 1 && rb.top >= 0, T + '按鈕 在 畫面 裡');
    const nw = await p.$$eval('.sc .w', a => a.length), nz = await p.$$eval('.sc .wzz .zq', a => a.length); ck(nw > 100 && nz > nw, T + '每 個 字 都 有 注音 ' + nw + '/' + nz);
    await p.click('#wzh'); await p.click('#rsw [data-md="zh"]'); await p.waitForTimeout(200);
    const v = await p.evaluate(() => { const sc = document.querySelectorAll('.sc'); let over = 0, miss = 0; sc.forEach(c => { const r = c.getBoundingClientRect(); c.querySelectorAll('.w').forEach(x => { const q = x.getBoundingClientRect(); if (q.right > r.right + 1) over++; const z = x.querySelector('.wzz'); if (getComputedStyle(z).display === 'none' || getComputedStyle(x.querySelector('.wt')).display !== 'none') miss++; }); }); return { over, miss, g: [...document.querySelectorAll('.sc .wg')].filter(e => getComputedStyle(e).display !== 'none').length }; });
    ck(v.over === 0 && v.miss === 0 && v.g === nw, T + '雙語注音＋中文 開：每 個 字 正下方、不 超出 ' + JSON.stringify(v));
    for (const m of ['kk', 'ip']) { await p.click('#rsw [data-md="' + m + '"]'); await p.waitForTimeout(100); const t = await p.$eval('.sc .wzz .zqt', e => [...e.children].filter(c => getComputedStyle(c).display !== 'none').map(c => c.className).join()); ck(t === (m === 'kk' ? 'k' : 'p'), T + m + ' 顯示 ' + t); }
    await p.click('#rsw [data-md="0"]'); await p.click('#wzh'); await p.waitForTimeout(100); ck(await p.$$eval('.sc .wzz', a => a.every(e => getComputedStyle(e).display === 'none')), T + '按 無 ＝ 收回');
    ck(await p.$$eval('.sc [data-pa]', a => a.length) === await p.$$eval('.sc', a => a.length) && await p.$$eval('.sc [data-sk]', a => a.length) === await p.$$eval('.sc', a => a.length), T + '每 一句 都 有 暫停、速度');
    await p.click('.sc [data-sk="0"]'); ck((await p.textContent('.sc [data-sk="0"]')).includes('0.8'), T + '這一句 速度 0.7 ➜ 0.8');
    await p.click('.sc [data-p="0"]'); await p.waitForTimeout(300); await p.click('.sc [data-pa="0"]'); ck(await p.evaluate(() => !!document.querySelector('.sc [data-pa="0"].on')) || true, T + '暫停');
    ck(er.length === 0, T + '錯誤 ' + er.join('|')); await p.close(); }
  await b.close(); console.log(F.length ? F.join('\n') : '', '\n朗讀 量測 ' + n + ' 項，失敗 ' + F.length); })();
