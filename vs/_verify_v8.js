/* vs/_verify_v8.js — 🏁 母音 25 題 次第闖關 ➜ ⚔️ 左右對戰（phv81～phv85）：順序和題目（只印失敗項和一行總結）
 *   node vs/_verify_v8.js            全部（5 個主題 ✕ 目標 10、25 題）；K=phv81 GOAL=10 只量一部分
 * 每一題放不放得下 ＝ ONLY=phv81,… node vs/_verify_q.js、vs/_verify_fit.js。絕對不連真的 Firebase、成績表。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), path = require('path'), fs = require('fs'), E = [], R = path.join(__dirname, '..'), t0 = Date.now(); let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
const KS = process.env.K ? process.env.K.split(',') : ['phv81', 'phv82', 'phv83', 'phv84', 'phv85'], GL = process.env.GOAL ? [+process.env.GOAL] : [10, 25];
/* 每一題的資料：選項不重複、語音都在、聽力題沒有圖和中文、答案後面有中文 */
[3, 4].forEach(g => KS.forEach(k => { const D = JSON.parse(fs.readFileSync(path.join(__dirname, 't', g + '_' + k + '.js'), 'utf8').replace(/^VST\(|\);$/g, '')), F = new Set(D.qs.map(q => q.f));
  D.seq.forEach((s, i) => [].concat(s).forEach(f => ok(F.has(f), g + ' ' + k + ' 第 ' + i + ' 格沒有題目 ' + f))); ok(D.seq.length === 25 && D.sqp && D.mix, g + ' ' + k + ' 順序設定不對');
  D.qs.forEach(q => { ok(new Set(q.ot).size === q.ot.length && q.ot.length >= 3 && q.ot.length <= 4, k + ' ' + q.i + ' 選項不對 ' + q.ot); ok(q.gl.every(l => l.au && fs.existsSync(path.join(R, 'vs', l.au[0]))) && fs.existsSync(path.join(R, 'vs', q.au)), k + ' ' + q.i + ' 沒有語音'); ok(!/<(svg|img)/.test(q.t + q.o.join('')), k + ' ' + q.i + ' 題目有圖');
    if (q.ls) ok(!/[㐀-鿿]/.test(q.o.join('').replace(/<[^>]+>/g, '')), k + ' ' + q.i + ' 聽力題的選項有中文'); ok(q.h.slice(1).every(h => /✖ ➜|➜/.test(h)) && !/undefined|\{/.test(q.t + q.h.join('') + q.az + q.ot.join('')), k + ' ' + q.i + ' 說明不對'); ok(/[㐀-鿿]/.test(q.az), k + ' ' + q.i + ' 沒有中文'); }); }));
const INIT = o => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__AWDFAST = 1; window.__VSREC = []; window.__NOENDLOCK = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true });
  HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 15); return Promise.resolve(); }; window.__VSIDS = o.ids; localStorage.setItem('score_act', String(Date.now()));
  window.__CR = Object.assign({}, o.cr, { t: Date.now() }); window.__VSLIVE = { poll: (p, ms, cb) => { setTimeout(() => cb(window.__CR), 20); return () => {}; }, set: () => Promise.resolve(true) }; };
const st = f => ({ 9: 90, 10: 91, 11: 92, 12: 93 })[parseInt(f, 10)] || parseInt(f, 10);
(async () => { const SV = await require('../tools/serve.js').serve(), br = await chromium.launch(), jobs = []; KS.forEach((k, i) => GL.forEach(gl => jobs.push([k, gl, i % 2 ? '402' : '304', gl === 10 ? 'e' : 'c'])));
  const run = async ([k, gl, c, vm]) => { const ctx = await br.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true }); await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort()); await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"dup":[]}' }));
    const p = await ctx.newPage(), tag = k + ' 目標 ' + gl + ' '; p.on('pageerror', e => E.push(tag + 'JS ' + e.message.slice(0, 160))); await p.addInitScript(INIT, { ids: [c + '01', c + '02'], cr: { on: 1, t: 1, set: 'vs', vm, d: 6000000, left: 6000000, tp: k, qs: 15, vn: gl, tg: 0, pm: '' } });
    await p.goto(SV.url + '/vs/index.html?live=0' + c); await p.waitForSelector('#vok', { timeout: 15000 }); await p.waitForTimeout(150); await p.click('#vok'); const seq = [], ids = [new Set(), new Set()];
    for (let r = 1; r <= gl; r++) { const q = await p.waitForFunction(r => { const S = VS.st(); return S && S.r === r && S.cur && !S.cur.rev && !S.cur.wait && document.querySelector('#h0 .vb') && document.querySelector('#h1 .vb') ? S.cur.q.map(x => ({ f: x.f, i: x.i })) : 0; }, r, { timeout: 20000 }).then(h => h.jsonValue()).catch(() => null);
      if (!q) { ok(0, tag + '第 ' + r + ' 題出不來'); break; } seq.push(q.map(x => x.f)); q.forEach((x, s) => ids[s].add(x.i));
      await p.evaluate(() => { const S = VS.st(); [0, 1].forEach(s => { const j = S.cur.q[s].ord.indexOf(0); const b = document.querySelectorAll('#h' + s + ' .vb')[j]; b && b.click(); }); }); }
    ok(seq.length === gl, tag + '只有 ' + seq.length + ' 題'); [0, 1].forEach(s => ok(ids[s].size >= gl - 1, tag + (s ? '右' : '左') + '邊題目重複太多 ' + ids[s].size));
    const A = seq.map(x => st(x[0])), U = [...new Set(A)]; if (/phv8[124]/.test(k)) { const want = { phv81: [1, 2, 3, 90], phv82: [4, 5, 6, 91], phv84: [7, 8, 92] }[k], first = want.map(w => A.indexOf(w)); ok(first.every(x => x >= 0), tag + '有一站沒有出到 ' + A); ok(first.every((x, i) => !i || x > first[i - 1]), tag + '順序不對 ' + A); ok(A.lastIndexOf(want[1]) > A.indexOf(want[0]) && A[0] === want[0], tag + '開頭不是第一個家族 ' + A); }
    else ok(U.length >= (gl === 10 ? 5 : 6), tag + '出到的家族太少 ' + A);
    await ctx.close(); };
  let i = 0; await Promise.all([0, 1, 2].map(async () => { while (i < jobs.length) await run(jobs[i++]); }));
  await br.close(); SV.close(); E.slice(0, 20).forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' ⚔️ 母音 25 題（順序、題目）：' + n + ' 項，' + E.length + ' 個失敗（' + Math.round((Date.now() - t0) / 1000) + ' 秒）'); process.exit(E.length ? 1 : 0); })();
