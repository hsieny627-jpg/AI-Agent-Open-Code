/* review2/_verify_stat.js — 📈 統計數據秒懂動畫（stat.html）的量測。假的資料（40201～40224 是編號，不是真的學生）；絕對不連真的雲端。
 * node review2/_verify_stat.js          全部
 * SHOT=資料夾 [VP=1080x466] [DATA=真的資料的資料夾（只在自己的電腦）] [ME=40212]  ＝ 每一頁拍照 */
const path = require('path'), fs = require('fs'), { chromium } = require('playwright'), srv = require('../tools/serve.js');
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
/* 假資料：固定的亂數 */
let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, r1 = x => Math.round(x * 10) / 10, cl = (x, a, b) => Math.max(a, Math.min(b, x));
const T2 = {}, Q2 = {}; for (let i = 1; i <= 24; i++) { const id = '402' + String(i).padStart(2, '0'), A = [25, 25, 18.8, 12.5][i % 4], B = i % 7 ? 25 : 16.7, C = r1(12 + rnd() * 13), D = r1(12 + rnd() * 13); T2[id] = { pre: { A, B, C, D, tot: Math.round(A + B + C + D) }, post: { A: i % 5 ? A : 18.8, B: i % 6 ? B : 16.7, C: r1(cl(C + rnd() * 8 - 3, 0, 25)), D: r1(cl(D + rnd() * 6 - 3, 0, 25)) } }; if (i === 3) { T2[id].re = { A: 25, B: 25, m: 88 }; }
  const q = () => ({ int: 3 + (rnd() > .3 ? 1 : 0), eff: 3 + (rnd() > .4 ? 1 : 0), sp: 2 + Math.floor(rnd() * 3), wr: 4, per: 3 + (rnd() > .5 ? 1 : 0), anx: 1 + Math.floor(rnd() * 3) }); Q2[id] = { pre: { a: q() }, post: { a: q() } }; }
T2['40230'] = { pre: { A: 25, B: 25, C: 20, D: 20, tot: 90 } };
const DIR = process.env.DATA; const d1 = DIR ? JSON.parse(fs.readFileSync(DIR + '/r2t2.json')) : T2, d2 = DIR ? JSON.parse(fs.readFileSync(DIR + '/r2q2.json')) : Q2;
(async () => {
  const S = await srv.serve(), base = S.url;
  const b = await chromium.launch(), put = [];
  async function open(q, w, h, st) { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await c.newPage(); const er = []; p.on('pageerror', e => er.push(String(e))); p.er = er; p.c = c; let sum = st && st.sum;
    await p.route(/firebasedatabase|script\.google/, r => { const u = r.request().url(), m = r.request().method(); let v = null, k; if (m !== 'GET') { put.push([m, u, r.request().postData()]); if (/r2st\.json/.test(u)) sum = JSON.parse(r.request().postData()); return r.fulfill({ status: 200, contentType: 'application/json', body: 'null' }); }
      if (/r2t2\.json/.test(u)) v = d1; else if ((k = /r2t2\/(\d+)\.json/.exec(u))) { v = d1[k[1]] || null; (p.rd = p.rd || []).push(k[1]); } else if (/r2q2\.json/.test(u)) v = d2; else if ((k = /r2q2\/(\d+)\.json/.exec(u))) v = d2[k[1]] || null; else if (/r2st\.json/.test(u)) v = sum || null; else if (/r2open/.test(u)) v = { '402': 'pp' }; r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(v) }); });
    await p.addInitScript(o => { if (o.t) localStorage.setItem('t25ok', String(Date.now() + 1e9)); if (o.me) { localStorage.setItem('score_id_g4', JSON.stringify(o.me)); sessionStorage.setItem('sc_ok', o.me); } localStorage.setItem('r2open', '{"402":"pp"}'); if (o.pair) localStorage.setItem('r2pair', JSON.stringify({ a: o.me, b: o.pair })); if (o.fast) window.__STFAST = o.fast; }, st || {});
    await p.goto(base + '/review2/stat.html' + q); await p.waitForFunction(() => document.querySelector('#ti').textContent || document.querySelector('.mid a,.mid'), null, { timeout: 15000 }); return p; }
  const look = p => p.evaluate(() => { const V = [innerWidth, innerHeight], out = [], R = e => e.getBoundingClientRect(), vis = e => { let o = 1; for (let x = e; x && x.nodeType === 1; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o > .3; };
    const ti = R(document.querySelector('#ti')), ex = document.querySelector('#ex'), e2 = R(ex), wr = R(document.querySelector('#wr')); if (ti.top < 0 || document.querySelector('#ti').scrollWidth > ti.width + 2) out.push('標題太寬'); if (ex.scrollHeight > ex.clientHeight + 3 && ex.scrollHeight > e2.height + 3) out.push('說明太高'); if (e2.bottom > V[1]) out.push('說明掉出去');
    document.querySelectorAll('#ct button').forEach(x => { const r = R(x); if (getComputedStyle(x).visibility === 'hidden') return; if (r.bottom > V[1] + 1 || r.right > V[0] + 1 || r.left < -1) out.push('按鈕掉出去：' + x.textContent); if (r.height < (V[1] < 640 ? 40 : 44)) out.push('按鈕太小：' + x.textContent + r.height); });
    const T = [...document.querySelectorAll('#st .t')].filter(vis).map(x => { const g = document.createRange(); g.selectNodeContents(x); return [x.textContent, g.getBoundingClientRect()]; }).filter(x => x[0].trim());
    T.forEach(([t, r]) => { if (r.left < wr.left - 2 || r.right > wr.right + 2 || r.top < wr.top - 3 || r.bottom > wr.bottom + 3) out.push('字掉出畫面：' + t); });
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const a = T[i][1], c = T[j][1], x = Math.min(a.right, c.right) - Math.max(a.left, c.left), y = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if (x > 4 && y > 8 && y > .34 * Math.min(a.height, c.height)) out.push('字疊在一起：' + T[i][0] + '｜' + T[j][0]); }
    const X = document.body.innerText; if (/undefined|NaN|null/.test(X)) out.push('有 undefined／NaN'); if (/銅板|剛好|少於 ?5|p 值|檢定|家長和老師/.test(X)) out.push('老師說看不懂的字又出現了：' + X.match(/銅板|剛好|少於 ?5|p 值|檢定|家長和老師/)[0]); if (/\d ?號/.test(X)) out.push('畫面上有學生的號碼'); const w = document.querySelector('#ex').textContent.length; if (w > 44) out.push('一句話太長（' + w + ' 個字）'); return out; });
  const shot = process.env.SHOT, VP = (process.env.VP || '').split('x').map(Number);
  const SZ = VP[0] ? [VP] : [[1080, 466], [1920, 1080], [1180, 745], [820, 1106], [1024, 690], [768, 954]];
  for (const [w, h] of SZ) for (const who of (process.env.ME ? ['me'] : shot && DIR ? ['c'] : ['c', 'me'])) { const F = shot ? 14 : 40, me = process.env.ME || '40207', p = await open(who === 'c' ? '?c=402' : '?back=1&ids=' + me, w, h, who === 'c' ? { t: 1, fast: F } : { me, fast: F, sum: global.SUM }); await p.waitForFunction(() => window.__D || window.__O); if (who === 'c') global.SUM = await p.evaluate(() => window.__D);
    const N = await p.evaluate(() => SC.length); ok(N >= (who === 'c' ? 10 : 5), who + ' 頁數 ' + N);
    for (let i = 0; i < N; i++) { await p.waitForFunction(() => DN === 1, null, { timeout: 20000 }); await p.waitForTimeout(shot ? 1900 : 1500); (await look(p)).forEach(m => ok(0, w + 'x' + h + ' ' + who + ' 第' + (i + 1) + '頁 ' + m)); n++; if (shot) await p.screenshot({ path: path.join(shot, who + '_' + w + '_' + String(i + 1).padStart(2, '0') + '.png') }); if (i < N - 1) await p.evaluate(() => document.querySelector('#nx').click()); }
    ok(!p.er.length, w + ' ' + who + ' 程式錯誤 ' + p.er[0]); if (who === 'me') ok((p.rd || []).every(x => x === me), '學生的平板只可以拿自己的分數：' + p.rd); await p.c.close(); }
  if (!shot) { const D = global.SUM; fs.writeFileSync(path.join(require('os').tmpdir(), 'stat_syn.json'), JSON.stringify({ T2, Q2, D }));
    ok(D.n === 24, '沒有後測的人不算：' + D.n); ok(!/402\d\d/.test(JSON.stringify(D)), '全班的平均裡不可以有號碼'); ok(D.z.v.length === 100, '100 個點'); ['A', 'B', 'C', 'D', 'T'].forEach(k => ok(D.u[k] + D.s[k] + D.w[k] === 24, k + ' 人數加起來'));
    ok(put.length > 0 && put.every(x => /rooms\/9402\/r2st\.json/.test(x[1])), '只可以寫 r2st'); 
    let p = await open('?ids=40209', 1024, 690, { me: '40207', fast: 40 }); await p.waitForTimeout(500); ok(!(p.rd || []).length, '改網址看別人的 ➜ 不可以'); await p.c.close();
    /* 老師的電腦登入過學生的號碼 ➜ 一樣只有全班，不可以出現那位學生的分數（老師 2026-12-29 訊息 152）*/
    p = await open('?back=1&ids=40207', 1080, 466, { t: 1, me: '40207', fast: 40 }); await p.waitForFunction(() => window.__D); ok(!(p.rd || []).length && await p.evaluate(() => !window.__O), '老師的電腦不可以打開學生自己的報告'); await p.c.close();
    /* 兩個人一台：先蓋起來，自己按了才打開 */
    p = await open('?back=1&ids=40207,40208', 1024, 690, { me: '40207', pair: '40208', fast: 40 }); await p.waitForSelector('#opn'); ok(!(p.rd || []).length, '還沒按以前不可以先拿分數'); (await look(p)).filter(m => !/號碼/.test(m)).forEach(m => ok(0, '蓋起來那一頁 ' + m)); await p.click('#opn'); await p.waitForFunction(() => window.__O); ok((p.rd || []).every(x => x === '40207'), '第一位只看自己的'); await p.c.close();
    p = await open('?c=402', 1024, 690, { me: '40207', fast: 40 }); await p.waitForFunction(() => window.__O); ok((p.rd || []).every(x => x === '40207'), '學生打開全班版 ➜ 只看到自己的'); 
    /* 暫停、慢速、再播 */ await p.evaluate(() => { window.__STFAST = 1; play(1); }); await p.waitForTimeout(700); await p.click('#pz'); const a = await p.evaluate(() => T); await p.waitForTimeout(600); ok(await p.evaluate(() => T) === a, '暫停沒有停住'); await p.click('#pz'); await p.waitForTimeout(400); ok(await p.evaluate(() => T) > a, '繼續沒有動'); await p.click('#sl'); ok(await p.evaluate(() => SP < 1), '慢速'); await p.c.close(); }
  await b.close(); S.close(); console.log((bad ? '❌ ' : '✅ ') + n + ' 項，' + bad + ' 失敗'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('❌ ' + e.stack); process.exit(1); });
