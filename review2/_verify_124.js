/* review2/_verify_124.js — 2026-12-17 第一百二十四次（老師 7：學生 一直 問「現在 要 點 登入 嗎？」「要 點 什麼？」「兩人 一台 在 哪裡？」）
 * 大廳（學生）＝ 一次 只 有 一步：① 🔑 登入 ➜ ② 🙋／👥（沒有 預先 選好）➜ ③ ▶ 做 任務。取代 _verify_123.js 的 大廳 那 一段。只印 失敗 項＋一行 總結。 */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('✘ ' + m); } };
  const U = 'file://' + path.join(__dirname, 'index.html');
  const yes = async p => { const y = p.locator('text=是，繼續'); if (await y.count() && await y.first().isVisible()) { await y.first().click(); await p.waitForTimeout(1300); } };
  const snap = p => p.evaluate(() => { const m = document.getElementById('r2map'), vis = e => !!(e && e.offsetParent), R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, r.height, parseFloat(getComputedStyle(e).fontSize)]; };
    return { gd: [].map.call(m.querySelectorAll('.mgd .gs'), e => e.className.replace('gs', '').trim()), log: vis(document.getElementById('r2glog')) && R(document.getElementById('r2glog')), big: [].map.call(m.querySelectorAll('.mmode.big button'), e => ({ r: R(e), on: /\bon\b/.test(e.className), t: e.textContent })), on: (m.querySelector('.mmode:not(.big) button.on') || { getAttribute: () => '' }).getAttribute('data-md'), fold: ['goT', 'goS', 'goG', 'goSS'].every(k => getComputedStyle(document.getElementById(k)).display === 'none') && getComputedStyle(document.querySelector('#lobby .r2x')).display === 'none', more: !!document.getElementById('r2more').offsetParent, sw: m.querySelector('.mmode:not(.big) button') ? R(m.querySelector('.mmode:not(.big) button')) : null, go: vis(document.getElementById('r2mgo')), row: vis(m.querySelector('.mrow')), map: R(m), iw: innerWidth, ih: innerHeight, txt: m.innerText, small: [].filter.call(m.querySelectorAll('.mg1 *,.mgd *,.mchip *'), e => e.children.length === 0 && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 18).map(e => e.textContent.slice(0, 12)) }; });
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) { const tag = vp.join('x') + '：';
    /* ① 沒 登入 */
    let c = await b.newContext({ viewport: { width: vp[0], height: vp[1] } }), p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(() => { window.__R2OPEN = 1; window.__R2STU = 1; window.__R2ANIOK = 1; });
    await p.goto(U); await p.waitForTimeout(1800); let s = await snap(p);
    /* 第一百二十六次：① 一人／兩人（沒 登入 也 先 看到）➜ ② 地圖＋🔑 登入 ➜ ③ 做 任務 */
    ok(s.big.length === 2 && !s.log && !s.go && !s.row, tag + '① 一 進來 只有 兩張 大卡');
    s.big.forEach((q, i) => { ok(q.r[0] >= 0 && q.r[2] <= s.iw + 1 && q.r[3] <= s.ih && q.r[4] >= 150 && q.r[5] >= 26, tag + '① 大卡 ' + i + ' ' + JSON.stringify(q.r)); }); ok(!s.small.length, tag + '① 字 ≧ 18 ' + s.small);
    await p.click('#r2mmode button[data-md="1"]', { force: true }); await p.waitForTimeout(400); s = await snap(p);
    ok(s.row && s.on === '1', tag + '② 點 了 ＝ 任務 地圖 出現＋一人 那 顆 ✔'); ok(s.log && s.log[4] >= 100 && s.log[5] >= 30, tag + '② 大 登入 按鈕 ' + JSON.stringify(s.log));
    ok(s.log && s.log[0] >= 0 && s.log[2] <= s.iw + 1 && s.log[3] <= s.ih + (vp[1] < 900 ? 140 : 0), tag + '② 登入 按鈕 位置 ' + JSON.stringify(s.log)); ok(!s.small.length, tag + '② 字 ≧ 18 ' + s.small);
    await p.click('#r2glog', { force: true }); await p.waitForTimeout(500);
    ok(await p.evaluate(() => { const w = document.getElementById('scov'); return !!w && getComputedStyle(w).display !== 'none' && /班級/.test(w.innerText); }), tag + '① 點 大 按鈕 ＝ 打開 登入 視窗');
    ok(!errs.length, tag + '① JS 錯 ' + errs.join('|')); await c.close();
    /* ② ③ 已經 登入 */
    c = await b.newContext({ viewport: { width: vp[0], height: vp[1] } }); p = await c.newPage(); const e2 = []; p.on('pageerror', e => e2.push(e.message)); await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(() => { window.__R2OPEN = 1; window.__R2STU = 1; window.__R2ANIOK = 1; try { localStorage.setItem('score_id_g4', '"40212"'); localStorage.setItem('r2how_seen', '1'); } catch (e) { } });
    await p.goto(U); await p.waitForTimeout(1800); await yes(p); s = await snap(p);
    ok(s.big.length === 2 && !s.big[0].on && !s.big[1].on, tag + '② 兩張 大卡、沒有 預先 選好'); ok(!s.go && !s.row && !s.log, tag + '② 還 沒有 任務 按鈕');
    if (s.big.length === 2) { ok(/一人 一台 平板/.test(s.big[0].t) && /兩人 一台 平板/.test(s.big[1].t), tag + '② 文字'); s.big.forEach((q, i) => { ok(q.r[0] >= 0 && q.r[2] <= s.iw + 1 && q.r[3] <= s.ih && q.r[4] >= 150 && q.r[5] >= 26, tag + '② 大卡 ' + i + ' ' + JSON.stringify(q.r)); }); }
    ok(!s.small.length, tag + '② 字 ≧ 18 ' + s.small);
    await p.click('#r2mmode button[data-md="2"]', { force: true }); await p.waitForTimeout(400); s = await snap(p);
    ok(s.on === '2' && s.go && s.row && !s.gd.length, tag + '③ 兩人 一台 ✔＋任務 按鈕（沒有 步驟 條）' + s.on); ok(s.fold && !s.more, tag + '③ 其他 按鈕 全部 藏、沒有〔其他 練習〕'); ok(/第二位 同學/.test(s.txt), tag + '③ 第二位 同學 的 說明');
    ok(await p.evaluate(() => localStorage.getItem('r2mode') === '2'), tag + '③ 記住 兩人'); ok(s.sw && s.sw[4] >= 52, tag + '③ 兩顆 模式 按鈕 高 ' + (s.sw && s.sw[4])); ok(s.map[2] <= s.iw + 1 && s.map[0] >= 0, tag + '③ 不 超出');
    const gb = await p.evaluate(() => document.getElementById('r2mgo').getBoundingClientRect().bottom); ok(gb <= vp[1] + (vp[1] < 900 ? 140 : 0), tag + '③〔現在 做〕按鈕 位置 ' + Math.round(gb));
    await p.reload(); await p.waitForTimeout(1600); await yes(p); s = await snap(p); ok(s.on === '2' && s.go, tag + '重新 整理 ＝ 不 再 問');
    /* 去 寫 短文（先 讓 寫 短文 是 現在 的 任務）*/
    await p.click('#r2mgo', { force: true }); await p.waitForTimeout(3500); await yes(p); await p.waitForTimeout(1500);
    const st = await p.evaluate(() => ({ u: location.pathname.split('/').pop(), mode: window.ST && ST.mode, txt: document.body.innerText.slice(0, 4000) }));
    ok(st.u === 'story.html' && st.mode === 2 && /第二位 同學/.test(st.txt), tag + '去 寫 短文 ＝ 兩人 模式、問 第二位（' + st.u + ' ' + st.mode + '）');
    await p.goto(U); await p.waitForTimeout(1600); await yes(p); await p.click('#r2mmode button[data-md="1"]', { force: true }); await p.waitForTimeout(300); s = await snap(p);
    ok(s.on === '1' && await p.evaluate(() => localStorage.getItem('r2mode') === '1'), tag + '〔🔁 換成〕＝ 一人');
    await p.evaluate(() => sessionStorage.clear()); await p.reload(); await p.waitForTimeout(1600); await yes(p); s = await snap(p); ok(s.big.length === 2 && !s.row, tag + '新 的 一次（關 分頁 再 開）＝ 再 問 一次');
    ok(!e2.length, tag + '②③ JS 錯 ' + e2.join('|')); await c.close();
    /* 老師 電腦 ＝ 照舊 */
    c = await b.newContext({ viewport: { width: vp[0], height: vp[1] } }); p = await c.newPage(); await p.route(/^https?:/, r => r.abort()); await p.addInitScript(() => { window.__R2OPEN = 1; });
    await p.goto(U); await p.waitForTimeout(1600); ok(await p.evaluate(() => !document.getElementById('r2gd') && document.querySelectorAll('#r2mmode button').length === 2 && !!document.querySelector('.mrow') && !!document.getElementById('r2more').offsetParent && getComputedStyle(document.getElementById('goT')).display === 'none'), tag + '老師 電腦 ＝ 兩顆＋地圖＋〔⚙ 老師 專用〕'); await c.close(); }
  await b.close(); console.log((bad ? '❌ ' : '✅ 第一百二十四次 Review 2 大廳 一步 一步：') + n + ' 項 ' + bad + ' 失敗'); process.exit(bad ? 1 : 0); })();
