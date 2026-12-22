/* g3mid/_verify_fin2b.js — 2026-12-22 第一百四十五次：🏁 三年級 期末〔新版〕D～H 每 一題 都 量（題目 頁＋答錯頁）、抽題、記 成績。只印 失敗 和 一行 總結。
 *   FIN2P=通關密語 node g3mid/_verify_fin2b.js      （三種 螢幕 同時 跑；不 連 真的 伺服器；沒 給 通關密語 ＝ 不 量）*/
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path'), C = require('crypto');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
if (!process.env.FIN2P) { console.log('（沒有 給 FIN2P：不 量）'); process.exit(0); }
global.window = {}; eval(fs.readFileSync(path.join(__dirname, 'fin2enc.js'), 'utf8')); const KEY = C.pbkdf2Sync(process.env.FIN2P.trim(), Buffer.from(window.FIN2E.s, 'base64'), window.FIN2E.n, 32, 'sha256').toString('base64');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
(async () => {
  const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u); if (/\/_[^/]*$/.test(u) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
  await new Promise(o => s.listen(0, '127.0.0.1', o)); const U = 'http://127.0.0.1:' + s.address().port, br = await chromium.launch();
  await Promise.all([[1920, 1080], [1024, 768], [820, 1180]].map(async vp => { const tag = vp.join('×'), c = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
    await c.route(/script\.google|firebase/, r => { E.push('想 連 真的 伺服器'); r.abort(); });
    await c.addInitScript(k => { localStorage.setItem('f2key', k); Object.assign(window, { __NOGO: 1, __NORVA: 1, __NOW3: 1, __NOUNLOCK: 1 }); Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => { }, configurable: true }); HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); }; }, KEY);
    const p = await c.newPage(); p.on('pageerror', e => E.push(tag + ' JS：' + e.message)); await p.goto(U + '/g3mid/index.html?f2t=d'); await p.waitForSelector('#f2go'); await p.click('#f2go'); await p.waitForTimeout(400);
    let ids = await p.evaluate(() => NB.Q.filter(q => q.sec > 'C').map(q => q.id)); ok(ids.length === 94, tag + ' D～H 不是 94 題 ' + ids.length);
    if (process.env.ONLY) ids = process.env.ONLY.split(',').map(Number);   /* ONLY=48,67 ＝ 只 量 這 幾 題 */
    for (const id of ids) {
      const a = await p.evaluate(async id => { const q = NB.Q.filter(x => x.id === id)[0], bad = [], wait = ms => new Promise(o => setTimeout(o, ms)); FBN++; stopSay(); document.querySelector('#fb').classList.remove('on');
        const lv = LVS.findIndex(l => l.id === NL[q.sec].id); R.qs[R.k] = q; R.lvOf[R.k] = lv; R.lv = lv; R.q = q; G = LVS[lv]; BUSY = false; R.Q.length = R.k; QID++; window.scrollTo(0, 0); hudX(); nextR(); await wait(40);
        const vis = e => { const r = e.getBoundingClientRect(); return r.width ? r : null; }, st = document.querySelector('#stage');
        st.querySelectorAll('button,.ask,.n2left,.n2qs,.n2g,.n2u').forEach(e => { const r = vis(e); if (r && (r.right > innerWidth + 1 || r.left < -1 || r.bottom > innerHeight + 1)) bad.push('跑出 畫面 ' + e.className + ' 下 ' + Math.round(r.bottom - innerHeight) + ' 右 ' + Math.round(r.right - innerWidth)); });
        st.querySelectorAll('button').forEach(e => { const r = vis(e); if (r && r.height < 48) bad.push('按鈕 太矮 ' + e.className); });
        const L = st.querySelector('.n2left'); if (L && L.scrollHeight > L.clientHeight + 2) bad.push('短文／表格 被 切掉 ' + (L.scrollHeight - L.clientHeight));
        st.querySelectorAll('.n2w b').forEach(e => { if (e.textContent && parseFloat(getComputedStyle(e).fontSize) < 22) bad.push('英文 字 太小 ' + getComputedStyle(e).fontSize); });
        st.querySelectorAll('.n2w').forEach(e => { const w = e.querySelector('b').textContent, z = e.querySelector('i').textContent; if (/^[A-Za-z]/.test(w) && !/^(be|to)$/i.test(w.replace(/[^a-z]/gi, '')) && !z) bad.push('沒有 中文 ' + w); if (/null|undefined/.test(w + z)) bad.push('null'); });
        st.querySelectorAll('.n2k').forEach(e => { const r = e.getBoundingClientRect(), t = e.querySelector('.n2t').getBoundingClientRect(); [...e.querySelectorAll('.n2w')].forEach(w => { const x = w.getBoundingClientRect(); if (x.right > r.right + 1 || x.left < t.left - 6) bad.push('選項 字 超出 按鈕 ' + e.textContent); }); });
        if (q.sec === 'D') { const o = [...st.querySelectorAll('.n2d .gcp')].map(b => +b.dataset.nx); if (o.length !== 4 || o.every((x, i) => x === i)) bad.push('圖 的 順序 ＝ 答案'); if ([...st.querySelectorAll('.gcp')].some(b => !b.querySelector('svg'))) bad.push('少 圖'); }
        if (/[EFH]/.test(q.sec) && [...st.querySelectorAll('.n2u,.n2ic')].some(b => !b.querySelector('svg'))) bad.push('少 圖');
        const sl = q.sec === 'D' ? q.ln.reduce((a, l) => a.concat(l.say), []) : FB[G.id](q, null).sl; sl.forEach(x => { if (!aud(x[1], x[0])) bad.push('沒有 語音 ' + x[1]); });
        /* 答錯頁：每 一個 錯 選項 都 有 💡 */
        const F = [], picks = q.sec === 'D' ? [null] : q.sec === 'F' ? [q.w.slice(0, -1) + 'x'] : q.o.slice(1);
        for (const k of picks) { BUSY = false; R.Q.length = R.k; if (q.sec === 'D') { n2Fin(q, { 0: 2, 1: 1, 2: 3, 3: 4 }, null); R.k--; R.Q.length = R.k; } else { R.pick = k; miss(k); } await wait(30);
          const b = document.querySelector('#fbx'), t = b.textContent, w = b.getBoundingClientRect(); if (!/💡/.test(t)) F.push('沒有 💡'); if (b.scrollHeight > b.clientHeight + 2) F.push('答錯頁 放不下 ' + (b.scrollHeight - b.clientHeight)); if (/null|undefined/.test(t)) F.push('答錯頁 null');
          b.querySelectorAll('.gw').forEach(g => { const r = g.getBoundingClientRect(); if (r.right > w.right + 1 || r.left < w.left - 1) F.push('字 超出 答錯頁 ' + g.textContent); if (/^[A-Za-z]/.test(g.textContent) && !g.querySelector('i').textContent && !/^be/i.test(g.textContent)) F.push('答錯頁 沒有 中文 ' + g.textContent); });
          if (q.sec !== 'D' && q.sec !== 'F') { const kw = b.querySelectorAll('.gls .kwok').length, x = b.querySelectorAll('.ypv .kwx').length; if (!kw || !x) F.push('沒有 標 重點（金 ' + kw + '、紅 ' + x + '）' + k); if (kw === b.querySelectorAll('.gls .gw').length && kw > 2) F.push('整句 都 金黃'); }
          FBN++; stopSay(); document.querySelector('#fb').classList.remove('on'); }
        return { bad: [...new Set(bad)], F: [...new Set(F)] }; }, id);
      ok(!a.bad.length, tag + ' 第 ' + id + ' 題：' + a.bad.join('、')); ok(!a.F.length, tag + ' 第 ' + id + ' 題 答錯頁：' + a.F.join('、')); }
    /* 真的 按：🔢 排 順序 按對 4 張（聽 一句 按 一張）➜ 兩筆；✏️ 點 字母 拼 對 */
    const t1 = await p.evaluate(async () => { const wait = ms => new Promise(o => setTimeout(o, ms)), go = q => { document.getElementById('okv') && OKV.hide(); FBN++; stopSay(); const lv = LVS.findIndex(l => l.id === NL[q.sec].id); R.qs[R.k] = q; if (q.sec === 'D') { R.qs[R.k + 1] = q; R.lvOf[R.k + 1] = lv; } R.lvOf[R.k] = lv; R.lv = lv; R.q = q; G = LVS[lv]; BUSY = false; R.Q.length = R.k; R.score = 0; QID++; nextR(); };
      const o = {}, d = NB.Q.filter(q => q.sec === 'D')[1]; try { go(d); await wait(700); const k0 = R.k; for (let i = 0; i < 4; i++) { document.querySelector('.n2d .gcp[data-nx="' + i + '"]').click(); await wait(120); } o.dis = document.querySelector('.n2ok').disabled; document.querySelector('.n2ok').click(); o.d = R.Q.slice(k0).map(x => [x[0], x[4] > 0, x[5]]); o.k = R.k - k0; o.score = R.score; o.pt = R.pt; await wait(900);
      stopSay(); QID++; const f = NB.Q.filter(q => q.sec === 'F' && q.w === 'strong')[0]; go(f); await wait(60); f.m.split('').forEach((c, i) => { if (c !== '_') return; [...document.querySelectorAll('.n2tk:not([disabled])')].find(b => b.textContent === f.w[i]).click(); }); document.querySelector('.n2ok').click(); o.f = R.Q[R.Q.length - 1][0];
      stopSay(); QID++; go(d); await wait(500); const k1 = R.k; R.score = 0; [1, 0, 2].forEach(i => document.querySelector('.n2d .gcp[data-nx="' + i + '"]').click()); for (let i = 0; i < 40 && !TM.run; i++) await wait(50); TM.used = 999; await wait(500); o.h = R.Q.slice(k1).map(x => [x[0], x[4], x[6] || '']); o.hs = R.score; stopSay(); FBN++; document.querySelector('#fb').classList.remove('on'); } catch (e) { o.err = e.message + ' ' + document.querySelector('#stage').innerHTML.slice(0, 80) + ' k' + R.k + ' ' + G.id; } return o; });
    if (t1.err) { E.push(tag + ' 真的 按：' + t1.err + JSON.stringify(t1)); await c.close(); return; }
    ok(!t1.dis && t1.k === 1 && t1.d.length === 2 && t1.d.every(x => x[0] === 1) && Math.abs(t1.score - t1.pt * 2) < .11, tag + ' 🔢 全對 沒有 記 兩筆／分數 ' + JSON.stringify(t1)); ok(t1.f === 1, tag + ' ✏️ 拼對 沒有 算 對');
    ok(t1.h.length === 2 && t1.h[0][0] === 0 && t1.h[0][1] === 0 && t1.h[1][1] === .5 && t1.h[1][2] === '~c1.2' && Math.abs(t1.hs - t1.pt / 2) < .11, tag + ' 🔢 時間 到 部分 給分 不對 ' + JSON.stringify([t1.h, t1.hs]));
    /* 抽題：①～⑤ 第 1 次 25 題、配題；第 2 次 10～25 題、錯 的 先 出 */
    if (vp[0] === 1024) { const W = { a: 'A8B8C9', b: 'A4B4C5D12', c: 'A2B2C3D6E6F6', d: 'A2B2C3D6E3F3G3H3', e: 'E7F6G6H6' };
      for (const th of 'abcde') for (let z = 0; z < 6; z++) { const r = await p.evaluate(([th, z]) => { XQUIET = 1; const keep = R; window.F2T = 1; localStorage.removeItem(nK('n')); NTH = th; ['n', 'w', 'fc', 'sn'].forEach(k => localStorage.removeItem(nK(k))); startN(th); const a = {}, f = {}; R.qs.forEach(q => { a[q.sec] = (a[q.sec] || 0) + 1; f[q.fam] = 1; }); const o1 = Object.keys(a).map(k => k + a[k]).join(''), pid = R.qs.filter(q => q.sec === 'G').map(q => q.p), d = R.qs.map(q => q.id), dup = d.filter((x, i) => d.indexOf(x) !== i).length - (a.D || 0) / 2;
          const w = R.qs.filter((q, i) => i % (z + 2) === 0).map(q => q.id).filter((x, i, A) => A.indexOf(x) === i); nPut('w', w); localStorage.setItem(nK('n'), '1'); startN(th); const n2 = R.qs.length, ids = R.qs.map(q => q.id), miss = w.filter(x => ids.indexOf(x) < 0).length, pairs = R.qs.filter(q => q.sec === 'D').length % 2, cnt = R.cnt.reduce((x, y) => x + y, 0), sec = R.qs.every(q => NSEC[th].some(s => s[0] === q.sec)), wn = w.length;
          ['n', 'w', 'fc', 'sn'].forEach(k => localStorage.removeItem(nK(k))); XQUIET = 0; R = keep; return { o1, gg: pid.filter((x, i) => i && x < pid[i - 1]).length, dup, n2, miss, pairs, cnt, sec, wn }; }, [th, z]);
        ok(r.o1 === W[th], '主題 ' + th + ' 第 1 次 配題 不對 ' + r.o1); ok(!r.dup, '主題 ' + th + ' 有 重複 的 題 ' + r.dup); ok(!r.gg, '主題 ' + th + ' 短文 沒有 排 在 一起'); ok(r.n2 >= 10 && r.n2 <= 25 && !r.pairs && r.cnt === r.n2 && r.sec && (r.wn > 10 || !r.miss), '主題 ' + th + ' 第 2 次 不對 ' + JSON.stringify(r)); } }
    await c.close(); }));
  await br.close(); s.close(); [...new Set(E)].slice(0, +process.env.MAX || 40).forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + 'g3mid/_verify_fin2b.js：' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0);
})();
