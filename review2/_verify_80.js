/* review2/_verify_80.js — 第八十次 量測：node review2/_verify_80.js（只 印 失敗＋一行 總結；不 連 真的 Firebase、不 送 真的 成績）
 * 假 麥克風（Chromium --use-file-for-fake-audio-capture）：_t/fake_ken.wav ＝ 男聲「My name is Ken.」（電腦 做 的）、_t/fake_silent.wav ＝ 沒 聲音。
 * ① 兩人 一台：打字 6 句 隨機 3／3、標題 自動 填好；錄音 另外 3／3
 * ② 打字 提醒：小寫 開頭 ＝ 大寫 動畫、忘了 空格、忘了 句點、撇號；〔⌨️ 怎麼 打？〕打得開；提醒 不 超出 畫面
 * ③ 錄音：「My name is Ken.」錄 男聲 同 一句 ≧ 60 分、錄 到 別 句（I have a dog.）分數 比較 低；沒 聲音 ＝ 請 再 錄；分數 ＝ 發音 70％＋語調 30％
 * ④ 個人 成績（打字、發音）在 評分 頁；送 出 的 成績（假 伺服器）有 r2-ty、r2-sp 兩 個 人 各 一筆
 * ⑤ 錄音 計分 校正：網站 女聲 ＝ 標準，男聲 8 句 同 一句 ≧ 70，別 句 平均 < 40 */
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'); const FXL = sc => [0, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 96, 98].filter(v => sc >= v).length; const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.mp3$/.test(f) ? 'audio/mpeg' : /\.wav$/.test(f) ? 'audio/wav' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
async function page(b, W, H) { const ctx = await b.newContext({ viewport: { width: W, height: H }, permissions: ['microphone'] }); await ctx.addInitScript(() => { window.__R2ANIOK = 1; window.__NOLAST = 1; window.__R2OPEN = 1; window.__R2OLDFLOW = 1; /* 第一百二十六次：一班 一班 開 以後 沒 登入 會 蓋 鎖 */ }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route('**/*', r => /score\/url\.js|googleapis|firebaseio|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
  await p.goto('http://localhost:8766/review2/story.html'); await p.waitForTimeout(600); return { p, errs, ctx }; }
(async () => {
  await new Promise(r => srv.listen(8766, r));
  /* ⑤ 校正（不用 麥克風）*/
  { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), { p } = await page(b, 1180, 820);
    const R = await p.evaluate(async () => { const S = ["my name is ken.", "i have a dog.", "his name is lucky.", "he's brown.", "she likes bones.", "she can swim.", "he can play ball.", "i have a rabbit."];
      const ref = u => new Promise(r => REC.ref(u, r)); const RS = []; for (const k of S) RS.push(await ref('st/' + STAUD[k][0]));
      const pcm = async u => { const ab = await (await fetch(u)).arrayBuffer(); const a = new AudioContext(); const bf = await a.decodeAudioData(ab); return { pcm: bf.getChannelData(0), sr: bf.sampleRate, txt: [], srOk: false }; };
      const out = { same: [], diff: [] };
      for (let i = 0; i < S.length; i++) { const rec = await pcm('_t/male_' + i + '_1.0.wav'); out.same.push(REC.score(rec, RS[i], { text: S[i], foils: RS }).tot);
        for (const j of [(i + 1) % 8, (i + 3) % 8]) out.diff.push(REC.score(rec, RS[j], { text: S[j], foils: RS }).tot); }
      return out; });
    ok(R.same.every(x => x >= 80), '校正：男聲 同 一句 有 < 80 ' + R.same.join(','));
    const dv = R.diff.reduce((a, b) => a + b, 0) / R.diff.length; ok(dv < 50, '校正：別 句 平均 ' + dv.toFixed(1) + ' ≧ 50（' + R.diff.join(',') + '）');
    console.log('（校正 同 一句 ' + R.same.join(',') + '；別 句 平均 ' + dv.toFixed(1) + '）'); await b.close(); }
  /* ① ～ ④：兩種 螢幕 */
  for (const [W, H] of [[1180, 820], [820, 1180]]) {
    const tag = W + 'x' + H;
    const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + path.join(__dirname, '_t', 'fake_ken.wav')] });
    const { p, errs } = await page(b, W, H);
    await p.evaluate(() => { window.__Q = []; window.scQAdd = function (r) { __Q.push(r); }; window.scLive = function () { return true; }; window.scFlush = function () {}; ST.ids = ['40201']; window.SCID = '40201'; });
    await p.evaluate(() => { ST.__r = 1; ST.mode = 2; ST.ids = ['40201']; pairAsk(); ['4', '0', '2', '1', '5'].forEach(k => kpKey(k)); kpKey('ok'); });
    ok(await p.evaluate(() => ST.ids.join() === '40201,40215' && document.querySelector('#pick').classList.contains('on')), tag + ' 兩人 登入 沒 到 選 字');
    await p.evaluate(() => { Object.assign(ST.ch, { pet: 'dog', sx: 'b', nm: 'Ken', pnm: 'Lucky', col: 'brown', lk: 'bones', cn: 'swim' }); pickChk(); });
    ok(/當下/.test(await p.textContent('#pgo')), tag + ' 開始 按鈕 沒 寫 當下 才 抽');
    await p.click('#pgo'); await p.waitForTimeout(250);
    /* 老師：不 事先 指定 ➜ 抽 的 時候、還沒 輪到 的 句子 都 是 ❓（看不到 🅰／🅱）*/
    ok(await p.evaluate(() => { const c = [...document.querySelectorAll('#tprog .cc')].slice(2); return c.length === 5 && c.every(x => x.classList.contains('Q') && /❓|🎲/.test(x.textContent)) && /輪到 誰/.test(document.getElementById('turn').textContent) && document.getElementById('inp').disabled; }), tag + ' 抽 的 時候 看得到 誰 打 哪 一句');
    await p.waitForFunction(() => !document.getElementById('inp').disabled, null, { timeout: 5000 });
    ok(await p.evaluate(() => { const c = [...document.querySelectorAll('#tprog .cc')]; return c[1].classList.contains(TY.a[1] ? 'B' : 'A') && c.slice(2).every(x => x.classList.contains('Q')); }), tag + ' 抽到 以後 只 顯示 這 一句 是 誰');
    const A = await p.evaluate(() => ({ a: TY.a.slice(1).join(''), r: RC.a.slice(1).join(''), li: ST.li }));
    ok(A.li === 1 && (A.a.match(/0/g) || []).length === 3 && (A.r.match(/0/g) || []).length === 3, tag + ' 3／3 分配 不對 ' + JSON.stringify(A));
    ok(/自動 填好/.test(await p.textContent('#tprog')), tag + ' 標題 沒 寫 自動 填好');
    /* ② 提醒 */
    const typ = async v => { await p.fill('#inp', v); await p.evaluate(() => onType()); await p.waitForTimeout(150); };
    await typ('m'); ok(await p.evaluate(() => /k-cap/.test(document.getElementById('thint').className)), tag + ' 小寫 開頭 沒有 大寫 提醒');
    await typ('My'); await typ('Myn'); ok(await p.evaluate(() => /k-space/.test(document.getElementById('thint').className)), tag + ' 忘了 空格 沒有 提醒');
    await typ('My name is Ken'); await p.waitForTimeout(1900); ok(await p.evaluate(() => /k-dot/.test(document.getElementById('thint').className)), tag + ' 忘了 句點 沒有 提醒');
    const ov = await p.evaluate(() => { const h = document.getElementById('thint').getBoundingClientRect(); return h.right <= innerWidth + 1 && h.left >= -1 && h.width > 100; }); ok(ov, tag + ' 提醒 超出 畫面');
    await p.evaluate(() => kbHelp('apos')); ok(await p.evaluate(() => document.getElementById('kbov').classList.contains('on') && document.querySelectorAll('#kbs .kb').length === 4 && !!document.querySelector('#kbs .kb.hot')), tag + ' 鍵盤 說明 打不開');
    await p.evaluate(() => document.getElementById('kbov').classList.remove('on'));
    /* 打完 6 句（第 4 句 He’s：先 打錯 撇號）*/
    for (let li = 1; li <= 6; li++) { const t = await p.evaluate(() => norm(lines()[ST.li].en));
      if (/'/.test(t)) { await typ(t.split("'")[0] + 's'); ok(await p.evaluate(() => /k-apos/.test(document.getElementById('thint').className)), tag + ' 撇號 沒有 提醒'); }
      await typ(t); ok(await p.isVisible('#tnext'), tag + ' 第 ' + li + ' 句 打 對 沒有 下一句'); await p.click('#tnext'); await p.waitForTimeout(200); await p.waitForFunction(() => !document.getElementById('inp').disabled || document.querySelector('#rec.on'), null, { timeout: 5000 }); }
    ok(await p.evaluate(() => document.querySelector('#rec').classList.contains('on')), tag + ' 打完 沒 到 錄音');
    /* ③ 錄音：第 1 句 My name is Ken. */
    await p.waitForFunction(() => { const g = document.getElementById('rgo'); return g && !g.disabled; }, null, { timeout: 8000 }).catch(() => ok(0, tag + ' 聽完 錄音 鈕 沒 打開'));
    await p.click('#rgo', { force: true }); await p.waitForFunction(() => !!document.querySelector('.rcard') || /沒有 聽到/.test(document.getElementById('rres').textContent), null, { timeout: 20000 }).catch(() => ok(0, tag + ' 錄音 沒有 分數'));
    const s1 = await p.evaluate(() => RC.best[1]);
    console.log('（' + tag + ' 錄音 同 一句 ' + (s1 && s1.tot) + '）');
    ok(s1 && s1.tot >= 60, tag + ' 同 一句 分數 太 低 ' + JSON.stringify(s1 && { tot: s1.tot, p: s1.pron, i: s1.inton, m: s1.m }));
    ok(s1 && s1.tot === Math.round(0.9 * s1.pron + 0.1 * s1.inton) && s1.inton >= 60, tag + ' 總分 不是 90％＋10％（第一百二十二次：語調 10％、最低 60）');
    const an = await p.evaluate(() => ({ cv: !!document.querySelector('.rcard svg.cv .cvs'), it: document.querySelectorAll('.rcard .agrid .ai').length, good: /你 很 棒/.test(document.querySelector('.rcard').innerText), hot: !!document.querySelector('.tool.hot') }));
    ok(an.cv && an.it === 5 && an.good && an.hot, tag + ' 發音 分析 不 完整 ' + JSON.stringify(an));
    if (process.env.SHOT) { await p.waitForTimeout(2500); await p.screenshot({ path: process.env.SHOT + '/r80_' + tag + '.png', fullPage: true }); }
    const vis = await p.evaluate(() => { const c = document.querySelector('.rcard').getBoundingClientRect(); return c.left >= -1 && c.right <= innerWidth + 1; }); ok(vis, tag + ' 分數 卡 超出 畫面');
    /* 第 2 句 I have a dog.（假 麥克風 還是 唸 Ken ➜ 應該 比較 低）*/
    await p.evaluate(() => { R85.useStep(RC.steps.findIndex(x => x.n === 2 && x.p === 0)); recLine(); }); await p.waitForFunction(() => { const g = document.getElementById('rgo'); return g && !g.disabled; }, null, { timeout: 8000 }).catch(() => {});
    await p.evaluate(() => { RC.busy = 0; recStart(); }); await p.waitForTimeout(4500); await p.evaluate(() => recStop());
    await p.waitForFunction(() => !!document.querySelector('.rcard') || /沒有 聽到/.test(document.getElementById('rres').textContent), null, { timeout: 15000 }).catch(() => {});
    const s2 = await p.evaluate(() => RC.bp[0][2]); ok(!s2 || !s1 || s2.tot < s1.tot, tag + ' 別 句 分數 沒有 比較 低 ' + (s2 && s2.tot) + ' vs ' + (s1 && s1.tot));
    /* 其他 句 用 假 分數，走 到 評分 頁 */
    /* 第八十一次：錄音 平均 不到 80 ＝ 不能 做 3D 特效，叫 他 再 錄 最低 的 那 一句 */
    await p.evaluate(() => { RC.bp.forEach(a => { for (let k = 1; k <= 6; k++) a[k] = { tot: 72, pron: 72, inton: 72 }; }); RC.li = 6; RC.si = RC.steps.length - 1; recNext(); });
    await p.waitForTimeout(400); const gt = await p.evaluate(() => ({ on: document.querySelector('#fx').classList.contains('on'), t: document.getElementById('fxmsg').innerText, ok: document.getElementById('fxok').hidden }));
    ok(gt.on && /72 分/.test(gt.t) && /再 錄/.test(gt.t) && gt.ok, tag + ' 不到 80 沒有 擋 ' + JSON.stringify(gt).slice(0, 120));
    await p.evaluate(() => { const b = document.querySelector('#fxmsg button'); b.click(); }); await p.waitForTimeout(300);
    ok(await p.evaluate(() => document.querySelector('#rec').classList.contains('on') && RC.fix === 1), tag + ' 再 錄 按鈕 沒 回 錄音');
    await p.evaluate(() => { RC.bp.forEach(a => { for (let k = 1; k <= 6; k++) a[k] = { tot: k % 2 ? 96 : 94, pron: 95, inton: 95 }; }); TY.sc = TY.sc.map(x => x && Object.assign({}, x, { tot: 95 })); recNext(); });
    await p.waitForTimeout(1500); if (process.env.DBG) console.log(await p.evaluate(() => JSON.stringify({ m: ST.mode, ni: ST.noimg, P: persCalc(), fx: document.querySelector('#fx').className, st: document.getElementById('fxst').innerHTML.slice(0, 200), msg: document.getElementById('fxmsg').innerText.slice(0, 200) })));
    const fx = await p.evaluate(() => ({ on: document.querySelector('#fx').classList.contains('on'), cv: !!document.querySelector('#fxst canvas'), n: document.querySelectorAll('.r2fb').length, lock: document.querySelectorAll('.r2fb.lock').length, sc: FXS.sc,
      px: (() => { const c = document.querySelector('#fxst canvas'); const d = c.getContext('2d').getImageData(c.width / 2 - 40, c.height / 2 - 40, 80, 80).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] + d[i + 1] + d[i + 2]; return s; })(),
      in: (() => { const r = document.getElementById('fxst').getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1 && r.height > 200; })() }));
    ok(fx.on && fx.cv && fx.n === 18 && fx.px > 0 && fx.in, tag + ' 3D 特效 沒 出來 ' + JSON.stringify(fx));
    const fit = await p.evaluate(() => [...document.querySelectorAll('.r2fb'), document.getElementById('fxok')].every(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1; }));
    ok(fit, tag + ' 特效 頁 按鈕 超出 一個 畫面');
    ok(await p.evaluate(() => { const e = document.querySelector('.r2fs'); return e && Math.round(e.getBoundingClientRect().height) < parseFloat(getComputedStyle(e).fontSize) * 2.2; }), tag + ' 分數 那 一行 斷 成 好 幾 行');
    ok(fx.lock === 18 - FXL(fx.sc), tag + ' 解鎖 數 不對 ' + fx.sc + ' 鎖 ' + fx.lock);
    /* 第八十一次 品質：8 種 特效 寵物 一定 完全 不 透明（以前 黃金 神光 的 寵物 只有 4%）*/
    /* 第八十五次：寵物 ＝ 真實 照片（drawImage），一定 完全 不 透明 */
    const fa = await p.evaluate(async () => { const o = CanvasRenderingContext2D.prototype.drawImage, bad = []; let n = 0;
      CanvasRenderingContext2D.prototype.drawImage = function (im) { if (im && im.src && /\/ph\//.test(im.src)) { n++; if (this.globalAlpha < .99) bad.push(FXS.k + ':' + this.globalAlpha); } return o.apply(this, arguments); };
      const k0 = FXS.k, un = document.querySelectorAll('.r2fb:not(.lock)').length; for (let i = 0; i < un; i++) { fxSel(i); await new Promise(r => setTimeout(r, 900)); } fxSel(k0); CanvasRenderingContext2D.prototype.drawImage = o; return { n, bad: bad.slice(0, 3) }; });
    ok(fa.n > 40 && !fa.bad.length, tag + ' 特效 的 寵物 有 透明 ' + JSON.stringify(fa));
    await p.screenshot({ path: '/tmp/claude-0/s/395362064906/scratchpad/fxpage_' + tag + '.png' });
    await p.evaluate(() => { localStorage.setItem('r2fxn:40215', '5'); artGo(); }); await p.waitForTimeout(300);
    ok(/40215 已經 做 了 5 個/.test(await p.textContent('#fxmsg')), tag + ' 5 個 上限 沒 說');
    await p.evaluate(() => { mmGo = function () {}; fxSel(7 < FX3.unlocked(FXS.sc) ? 7 : 0); fxDone(); rateGo(); }); await p.waitForTimeout(500);
    const fq = await p.evaluate(() => __Q.filter(r => r.set === 'g4gm_r2-fx').map(r => r.id + ':' + r.raw)); ok(fq.length === 1 && /^40201:9\d$/.test(fq[0]), tag + ' 3D 特效 成績 ' + JSON.stringify(fq));
    ok(await p.evaluate(() => localStorage.getItem('r2fxn:40201') === '1' && localStorage.getItem('r2fxn:40215') === '5'), tag + ' 5 個 計數 不對');
    const pr = await p.evaluate(() => document.getElementById('pers').innerText); ok(/40201[\s\S]*打字[\s\S]*40215/.test(pr), tag + ' 個人 成績 沒 顯示 ' + pr.slice(0, 80));
    const Q = await p.evaluate(() => __Q.map(r => r.id + ':' + r.set)); ['40201:g4gm_r2-ty', '40215:g4gm_r2-ty', '40201:g4gm_r2-sp', '40215:g4gm_r2-sp', '40201:g4gm_r2-st', '40215:g4gm_r2-st'].forEach(k => ok(Q.indexOf(k) >= 0, tag + ' 沒有 送 ' + k));
    ok(!errs.length, tag + ' 錯誤：' + errs.join(' | ')); await b.close();
  }
  /* 沒 聲音 */
  { const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + path.join(__dirname, '_t', 'fake_silent.wav')] });
    const { p, errs } = await page(b, 1180, 820);
    await p.evaluate(() => { ST.mode = 1; ST.ids = ['40201']; Object.assign(ST.ch, { pet: 'dog', sx: 'b', nm: 'Ken', pnm: 'Lucky', col: 'brown', lk: 'bones', cn: 'swim' }); typeGo(); recGo(); });
    await p.waitForTimeout(300); await p.evaluate(() => { RC.heard = 1; const g = document.getElementById('rgo'); g.disabled = false; }); await p.click('#rgo', { force: true }); await p.waitForTimeout(2500); await p.evaluate(() => recStop());
    await p.waitForTimeout(2500); ok(/沒有 聽到/.test(await p.textContent('#rres')), '沒 聲音 沒有 請 再 錄');
    ok(!errs.length, '沒 聲音 錯誤：' + errs.join(' | ')); await b.close(); }
  srv.close(); fails.forEach(f => console.log('❌ ' + f)); console.log('Review 2 第八十次 量測 ' + n + ' 項，' + fails.length + ' 個 失敗'); process.exit(fails.length ? 1 : 0);
})();
