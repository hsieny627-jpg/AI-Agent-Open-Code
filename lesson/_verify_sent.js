/* lesson/_verify_sent.js — g3sent、g4sent（期末句型）每一題的題目頁、答對頁、答錯頁都放得下、正確答案整塊亮黃又最大（2026-12-25 第一百五十次 第 8 點）
 *   node lesson/_verify_sent.js g3sent            三種螢幕 ✕〔無〕〔雙語注音〕
 *   VP=820x1180 MD=0 ONLY=A,J SHOT=資料夾 node lesson/_verify_sent.js g4sent   只量一部分、失敗的拍下來 */
const { chromium } = require('playwright'), path = require('path'); const R = path.join(__dirname, '..'), DIR = process.argv[2] || 'g3sent';
const VPS = process.env.VP ? [process.env.VP] : ['1024x768', '820x1180', '1920x1080'], MDS = process.env.MD ? process.env.MD.split(',') : ['0', 'zy'], ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
(async () => { let n = 0; const E = {}, t0 = Date.now(), br = await chromium.launch(); let shots = 0;
  const bad = (k, i) => { (E[k] = E[k] || []).push(i); };
  for (const vp of VPS) for (const md of MDS) { const [W, H] = vp.split('x').map(Number), p = await br.newPage({ viewport: { width: W, height: H } });
    p.on('pageerror', e => bad(vp + ' ' + md + ' JS ' + e.message.slice(0, 120), 0)); await p.route('**/*', r => /firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.addInitScript(() => { window.__SCORE_TEST_OFF = 1; window.__DRNOWARM = 1; window.__L34NOLOGIN = 1; window.__SPKFAKE = 1; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 30); return Promise.resolve(); }; });
    await p.goto('file://' + path.join(R, DIR, 'index.html')); await p.waitForTimeout(300);
    const qb = await p.evaluate(() => Object.keys(QB).map(k => [k, QB[k].length]));
    for (const [k, len] of qb) { if (ONLY.length && ONLY.indexOf(k) < 0) continue;
      for (let i = 0; i < len; i++) { const q0 = await p.evaluate(([k, i, md]) => { document.querySelector('#fbk').className = 'fbk'; window.__L34.startWith([[k, i, [0, 1, 2, 3]], [k, i, [0, 1, 2, 3]]]); const b = document.querySelector('#game .mdsw button[data-md="' + md + '"]'); if (b && !b.classList.contains('on')) b.click(); const q = window.__L34.g.q; return { ord: !!q.ord, o: q.o ? q.o.length : 0, md: !!b }; }, [k, i, md]);
        if (!q0.md) bad(vp + ' 沒有〔' + md + '〕按鈕', k + i); await p.waitForTimeout(40);
        const look = lab => p.evaluate(([lab, W, H]) => { const out = [], box = document.querySelector('#qbox'); n = 0; [].forEach.call(box.querySelectorAll('*'), e => { const r = e.getBoundingClientRect(); if (r.width && r.height && (r.right > W + 1 || r.left < -1)) out.push(lab + '超出左右'); });
          [].forEach.call(box.querySelectorAll('.opts button,.okb,#pool button'), b => { if (b.scrollWidth > b.clientWidth + 1) out.push(lab + '按鈕的字跑出去 ' + b.textContent.trim().slice(0, 12)); }); const go = box.querySelector('#okb,.okb'), gr = go && go.getBoundingClientRect(); if (gr && gr.width && gr.bottom > Math.max(H, document.documentElement.scrollHeight) + 1) out.push(lab + '按鈕看不到'); if (box.getBoundingClientRect().bottom > H + 1) out.push(lab + '超出下面 ' + Math.round((box.getBoundingClientRect().bottom - H) / 40) * 40); return out.filter((x, j) => out.indexOf(x) === j); }, [lab, W, H]);
        (await look('題目頁')).forEach(x => bad(vp + ' ' + md + ' ' + k + ' ' + x, i)); n++;
        for (const right of [false, true]) { await p.evaluate(([k, i]) => { document.querySelector('#fbk').className = 'fbk'; window.__L34.startWith([[k, i, [0, 1, 2, 3]], [k, i, [0, 1, 2, 3]]]); }, [k, i]);
          await p.evaluate(right => { const q = window.__L34.g.q; if (q.ord) { const w = right ? q.ord : q.extra && q.extra.length ? [q.ord[0]].concat(q.ord.slice(1, -1), [q.extra[q.extra.length - 1]]) : q.ord.slice().reverse(); w.forEach(z => { const x = [].slice.call(document.querySelectorAll('#pool button:not(.used)')).find(y => y.getAttribute('data-p') === z); if (x) x.click(); }); document.querySelector('#okb').click(); } else window.__L34.answer(right ? 0 : q.o && q.o.length > 1 ? 1 : -1); }, right);
          const ok = await p.waitForFunction(() => /good|bad/.test(document.querySelector('#fbk').className) || !document.querySelector('#fbk').classList.contains('on') && false, null, { timeout: 2500 }).then(() => 1, () => 0); if (!ok) { if (!right) bad(vp + ' ' + md + ' ' + k + ' 沒有答錯頁', i); continue; }
          await p.waitForTimeout(110); const lab = right ? '答對頁' : '答錯頁';
          const r = await p.evaluate(([lab, W, H, right]) => { const out = [], F = document.querySelector('#fbi'), y = F.querySelector('.ryb'), f = F.getBoundingClientRect(); if (!y) return [lab + '沒有黃色那一塊']; const Y = y.getBoundingClientRect();
            if (getComputedStyle(y).backgroundColor !== 'rgb(255, 225, 58)') out.push(lab + '不是亮黃色'); if (Y.left < f.left - 1 || Y.right > f.right + 1 || Y.right > W + 1) out.push(lab + '黃色那一塊太寬');
            [].forEach.call(y.querySelectorAll('.w'), w => { const q = w.getBoundingClientRect(); if (q.right > Y.right + 1 || q.left < Y.left - 1) out.push(lab + '字跑出黃色那一塊'); });
            if (f.bottom > H + 1 || f.top < -1) out.push(lab + '超出上下 ' + Math.round((f.bottom - H) / 20) * 20); const go = F.querySelector('.fbgo').getBoundingClientRect(); if (go.bottom > H + 1) out.push(lab + '〔下一題〕看不到');
            const z = parseFloat(getComputedStyle(F).zoom) || 1, big = Math.max.apply(null, [].map.call(y.querySelectorAll('.gp>b'), b => b.getBoundingClientRect().height)), m = F.querySelector('.fbmy s'); if (m && m.getBoundingClientRect().height > 0) { const mh = parseFloat(getComputedStyle(m).fontSize), yh = parseFloat(getComputedStyle(y.querySelector('.gp>b')).fontSize); if (mh > yh * .9) out.push(lab + '你的答案沒有比較小'); }
            const sm = Math.min.apply(null, [].map.call(y.querySelectorAll('.w .zh'), b => b.textContent.trim() ? parseFloat(getComputedStyle(b).fontSize) * z : 99)); if (sm < 15) out.push(lab + '中文太小 ' + Math.round(sm)); if (!right && !/正確答案/.test(y.textContent)) out.push(lab + '沒有寫「正確答案」');
            return out.filter((x, j) => out.indexOf(x) === j); }, [lab, W, H, right]); n++; r.forEach(x => bad(vp + ' ' + md + ' ' + k + ' ' + x, i));
          if (r.length && process.env.SHOT && shots < 24) { shots++; await p.screenshot({ path: path.join(process.env.SHOT, DIR + '_' + vp + '_' + md + '_' + k + i + (right ? 'o' : 'x') + '.png') }); } } } }
    await p.close(); }
  await br.close(); Object.keys(E).forEach(k => console.log('✗ ' + k + '：' + E[k].length + ' 題（第 ' + E[k].slice(0, 8).join('、') + ' 題）')); const f = Object.keys(E).length;
  console.log((f ? '❌ ' : '✅ ') + DIR + ' 每一題放得下：' + n + ' 頁，' + f + ' 種失敗（' + Math.round((Date.now() - t0) / 1000) + ' 秒）'); process.exit(f ? 1 : 0); })();
