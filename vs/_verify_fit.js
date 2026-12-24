/* vs/_verify_fit.js — ⚔️ 每一個主題、每一題的「答錯頁」和「答對頁」都放得下、你選的比較小、正確答案整塊亮黃（2026-12-25 第一百五十次 訊息 14）
 *   node vs/_verify_fit.js            全部（三、四年級 ✕ 1024×768、768×1024、820×1180）
 *   G=4 VP=768x1024 ONLY=lis,sg1 node vs/_verify_fit.js   只量一部分；SHOT=資料夾 ＝ 放不下的拍下來
 * 拖曳（dg）、寫字（hw）另外量：_verify.js、_verify_H.js */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'); const R = path.join(__dirname, '..');
const VPS = process.env.VP ? [process.env.VP] : ['1024x768', '768x1024', '820x1180'], GS = process.env.G ? [process.env.G] : ['3', '4'], ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
const INIT = o => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__VSREC = []; window.__NOENDLOCK = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true });
  HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; window.__VSIDS = o.ids; o.ids.forEach(id => localStorage.setItem('score_last', '"' + id + '"')); localStorage.setItem('score_act', String(Date.now()));
  window.__CR = Object.assign({}, o.cr, { t: Date.now() }); window.__VSLIVE = { poll: (p, ms, cb) => { setTimeout(() => cb(window.__CR), 20); return () => {}; }, set: () => Promise.resolve(true) }; };
(async () => { let n = 0; const E = [], t0 = Date.now(); const br = await chromium.launch();
  for (const vp of VPS) for (const g of GS) { const [W, H] = vp.split('x').map(Number), c = g === '3' ? '304' : '402', ctx = await br.newContext({ viewport: { width: W, height: H }, hasTouch: true });
    await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort()); await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"dup":[]}' }));
    const p = await ctx.newPage(); p.on('pageerror', e => E.push(vp + ' ' + g + ' JS ' + e.message.slice(0, 160)));
    await p.addInitScript(INIT, { ids: [c + '01', c + '02'], cr: { on: 1, t: 1, set: 'vs', vm: process.env.VM || 'e', left: 6000000, tp: '', qs: 25, tg: 0, pm: '' } }); await p.goto('file://' + path.join(R, 'vs', 'index.html') + '?live=0' + c);
    await p.waitForSelector('#vok', { timeout: 9000 }); await p.waitForTimeout(150); await p.click('#vok'); await p.waitForFunction(() => { const S = VS.st(); return S && S.cur && !S.cur.rev && !S.cur.wait && document.querySelector('#h0 .vb'); }, null, { timeout: 30000 });
    await p.evaluate(() => { VS.st().over = 1; });
    const keys = [''].concat(fs.readdirSync(path.join(R, 'vs', 't')).filter(f => new RegExp('^' + g + '_.*\\.js$').test(f)).map(f => f.replace(/^\d_|\.js$/g, ''))).filter(k => !ONLY.length || ONLY.indexOf(k || 'base') >= 0);
    for (const k of keys) { const r = await p.evaluate(async k => { await new Promise(o => VS._load(k, o)); const B = VS.bk(), S = VS.st(), bad = [], Y = 'rgb(255, 225, 58)'; let n = 0;
        for (let i = 0; i < B.length; i++) { const q = B[i]; if (q.dg || q.hw) continue; const ord = q.o.map((x, j) => j), wr = 1 + i % (q.o.length - 1);
          S.over = 0; S.cur.rev = 0; S.cur.wait = 0; S.cur.first = 2; S.side[0].st = 5; S.side[1].st = 4; /* 最滿的樣子：搶先＋學會了＋連對 */ S.cur.q[0] = { i: i, f: q.f, ord: ord, pick: wr, ms: 3000, rd: 1 }; S.cur.q[1] = { i: i, f: q.f, ord: ord, pick: 0, ms: 3000, rd: 1, rc: 1 }; VS._reveal(); S.over = 1;
          [0, 1].forEach(s => { const h = document.getElementById('h' + s); n++; const over = h.scrollHeight - h.clientHeight, w = h.scrollWidth - h.clientWidth; if (over > 2) bad.push([i, s, '放不下 ' + over]); if (w > 2) bad.push([i, s, '太寬 ' + w]);
            const y = h.querySelector('.vrgt'), m = h.querySelector('.vme.vwrg'); if (!s) { if (!m) bad.push([i, s, '沒有「你選的」']); if (!y && !/正確/.test(h.textContent)) bad.push([i, s, '沒有正確答案']); if (y && getComputedStyle(y).backgroundColor !== Y) bad.push([i, s, '正確答案不是亮黃色']); if (y && m) { const f = e => Math.max.apply(null, [].map.call(e.querySelectorAll('b,s,span,svg'), x => x.tagName === 'svg' ? 0 : parseFloat(getComputedStyle(x).fontSize)).concat(0)); if (f(m) > f(y) + .5) bad.push([i, s, '你選的比正確答案大 ' + f(m) + '/' + f(y)]); } } }); }
        return { n: n, bad: bad, k: VS.topic() || '' }; }, k);
      n += r.n; if (k && r.k !== k) E.push(vp + ' ' + g + ' ' + k + ' 主題沒有載入（' + r.k + '）'); const S = {}; r.bad.forEach(b => { const z = b[2].replace(/ .*/, '') + (b[1] ? '（答對頁）' : ''); (S[z] = S[z] || []).push(b[0] + ':' + b[2].replace(/^\S+ ?/, '')); }); Object.keys(S).forEach(z => E.push(vp + ' ' + g + ' 年級 ' + (k || 'base') + ' ' + z + '：' + S[z].length + ' 題，例 ' + S[z].slice(0, 5).join('、')));
      if (r.bad.length && process.env.SHOT) { const i = r.bad[0][0]; await p.evaluate(i => { const S = VS.st(), q = VS.bk()[i]; S.over = 0; S.cur.rev = 0; [0, 1].forEach(s => { S.cur.q[s] = { i: i, f: q.f, ord: q.o.map((x, j) => j), pick: s ? 0 : 1 + i % (q.o.length - 1), ms: 3000, rd: 1 }; }); VS._reveal(); S.over = 1; }, i); await p.waitForTimeout(900); await p.screenshot({ path: path.join(process.env.SHOT, 'fit_' + vp + '_' + g + (k || 'base') + '_' + i + '.png') }); } }
    await ctx.close(); }
  await br.close(); E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' ⚔️ 答錯頁、答對頁放得下：' + n + ' 頁，' + E.length + ' 種失敗（' + Math.round((Date.now() - t0) / 1000) + ' 秒）'); process.exit(E.length ? 1 : 0); })();
