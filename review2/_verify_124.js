/* review2/_verify_124.js — 2026-12-19 第一百三十次 改寫（原本 ＝ 第一百二十四次 大廳 一步 一步）。
 * 老師：一人／兩人 ＝ 老師 事先 決定（rooms/9000/r2mode/班），學生 不能 選；沒 設定 的 班 ＝「⏳ 請 等 老師 設定」。
 * 量：① 沒 登入（兩顆 都 暗＋地圖＋大 登入 按鈕）② 登入、老師 還沒 設（等待 卡、沒有 地圖、沒有 任務 按鈕；設 了 ＝ 自己 變）
 *     ③ 老師 設 兩人（只 亮 兩人、點 另 一顆 沒 反應、去 寫 短文 ＝ 兩人 模式）④ 老師 設 一人 ⑤ 老師 電腦 照舊 ⑥ 老師 專區 的 設定 按鈕。
 * 擋 網路；老師 的 設定 用 window.__R2TM 假裝。只印 失敗 項＋一行 總結。 */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('✘ ' + m); } };
  const U = 'file://' + path.join(__dirname, 'index.html');
  const yes = async p => { const y = p.locator('text=是，繼續'); if (await y.count() && await y.first().isVisible()) { await y.first().click(); await p.waitForTimeout(1300); } };
  const snap = p => p.evaluate(() => { const m = document.getElementById('r2map'), vis = e => !!(e && e.offsetParent), R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, r.height, parseFloat(getComputedStyle(e).fontSize)]; };
    const bs = [].map.call(m.querySelectorAll('#r2mmode button'), e => ({ r: R(e), on: /\bon\b/.test(e.className), off: /\boff\b/.test(e.className), t: e.textContent, op: +getComputedStyle(e).opacity }));
    return { bs, log: vis(document.getElementById('r2glog')) && R(document.getElementById('r2glog')), wait: vis(document.getElementById('r2wait')) && R(document.getElementById('r2wait')), go: vis(document.getElementById('r2mgo')), row: vis(m.querySelector('.mrow')),
      fold: ['goT', 'goS', 'goG', 'goSS'].every(k => getComputedStyle(document.getElementById(k)).display === 'none') && getComputedStyle(document.querySelector('#lobby .r2x')).display === 'none', more: !!document.getElementById('r2more').offsetParent,
      map: R(m), iw: innerWidth, ih: innerHeight, txt: m.innerText, big: !!m.querySelector('.mmode.big'),
      small: [].filter.call(m.querySelectorAll('.mtk,.mwait *,.mmode button,.mmode small,.mgo .sb'), e => e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 15.5).map(e => e.textContent.slice(0, 12)) }; });
  const mk = async (vp, init) => { const c = await b.newContext({ viewport: { width: vp[0], height: vp[1] } }), p = await c.newPage(), er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/^https?:/, r => r.abort()); await p.addInitScript('window.__R2OPEN=1;window.__R2STU=1;window.__R2ANIOK=1;' + init); return { c, p, er }; };
  const inside = (s, r, extra) => r[0] >= -1 && r[2] <= s.iw + 1 && r[3] <= s.ih + (extra || 0);
  for (const vp of [[1180, 820], [820, 1180], [1920, 1080]]) { const tag = vp.join('x') + '：', ex = vp[1] < 900 ? 160 : 0;
    /* ① 沒 登入 */
    let { c, p, er } = await mk(vp, "window.__R2TM={'402':'1','406':'2'};"); await p.goto(U); await p.waitForTimeout(1800); let s = await snap(p);
    ok(!s.big && s.bs.length === 2 && s.bs.every(x => x.off && !x.on && x.op < .5), tag + '① 沒 登入：兩顆 都 暗 ' + JSON.stringify(s.bs.map(x => [x.on, x.off, x.op])));
    ok(/老師 決定/.test(s.txt) && /登入 以後 會 亮/.test(s.txt), tag + '① 沒有「老師 決定（登入 以後 會 亮）」'); ok(s.row && s.log && !s.go && !s.wait, tag + '① 地圖＋大 登入 按鈕');
    ok(s.log && s.log[4] >= 100 && s.log[5] >= 30 && inside(s, s.log, ex), tag + '① 登入 按鈕 ' + JSON.stringify(s.log)); ok(!s.small.length, tag + '① 字 太 小 ' + s.small);
    await p.evaluate(() => document.querySelector('#r2mmode button[data-md="2"]').click()); await p.waitForTimeout(300); ok(await p.evaluate(() => !document.querySelector('#r2mmode button.on') && localStorage.getItem('r2mode') === null), tag + '① 學生 點 了 不 可以 有 反應');
    await p.evaluate(() => document.getElementById('r2glog').click()); await p.waitForTimeout(500);
    ok(await p.evaluate(() => { const w = document.getElementById('scov'); return !!w && getComputedStyle(w).display !== 'none' && /班級/.test(w.innerText); }), tag + '① 點 大 按鈕 ＝ 打開 登入 視窗'); ok(!er.length, tag + '① JS 錯 ' + er.join('|')); await c.close();
    /* ② 登入 了，老師 還沒 設 ➜ 等；老師 設 了 ➜ 自己 變 */
    ({ c, p, er } = await mk(vp, "window.__R2TM={'406':'2'};try{localStorage.setItem('score_id_g4','\"40912\"');localStorage.setItem('r2how_seen','1')}catch(e){}")); await p.goto(U); await p.waitForTimeout(1800); await yes(p); s = await snap(p);
    ok(s.wait && !s.row && !s.go && !s.log, tag + '② 還沒 設：只有 等待 卡（沒有 地圖、沒有 任務 按鈕）'); ok(/請 等 老師 設定/.test(s.txt) && /409 班/.test(s.txt), tag + '② 等待 卡 的 字 ' + s.txt.slice(0, 80));
    ok(s.bs.length === 2 && s.bs.every(x => x.off), tag + '② 兩顆 都 暗'); ok(s.wait && inside(s, s.wait, ex), tag + '② 等待 卡 位置 ' + JSON.stringify(s.wait)); ok(s.fold && !s.more, tag + '② 其他 按鈕 全部 藏'); ok(!s.small.length, tag + '② 字 太 小 ' + s.small);
    await p.evaluate(() => { window.__R2TM['409'] = '1'; }); await p.waitForTimeout(2200); s = await snap(p);
    ok(!s.wait && s.row && s.go && s.bs[0].on && s.bs[1].off, tag + '② 老師 設 了 一人 ＝ 這 一頁 自己 變'); ok(!er.length, tag + '② JS 錯 ' + er.join('|')); await c.close();
    /* ③ 老師 設 兩人 */
    ({ c, p, er } = await mk(vp, "window.__R2TM={'402':'2'};try{localStorage.setItem('score_id_g4','\"40212\"');localStorage.setItem('r2how_seen','1');localStorage.setItem('r2mode','1');var d9=new Date(Date.now()+288e5);localStorage.setItem('r2pair',JSON.stringify({a:'40212',b:'40213',d:d9.getUTCFullYear()+'-'+(d9.getUTCMonth()+1)+'-'+d9.getUTCDate()}))}catch(e){}")); /* 第一百四十九次：第二位 是 幾號 ＝ 大廳 先 問 過 了 */ await p.goto(U); await p.waitForTimeout(1800); await yes(p); s = await snap(p);
    ok(s.bs.length === 2 && s.bs[1].on && !s.bs[1].off && s.bs[0].off && !s.bs[0].on && s.bs[0].op < .5 && s.bs[1].op > .9, tag + '③ 只 亮 兩人 ' + JSON.stringify(s.bs.map(x => [x.on, x.off, x.op])));
    ok(/40212[\s\S]*40213/.test(s.bs[1].t) && /兩人 一台 平板/.test(s.bs[1].t) && /一人 一台 平板/.test(s.bs[0].t), tag + '③ 文字 ' + s.bs.map(x => x.t).join('｜')); ok(s.go && s.row && !s.wait, tag + '③ 地圖＋任務 按鈕'); ok(/第二位 同學/.test(s.txt), tag + '③ 第二位 同學 的 說明');
    ok(s.fold && !s.more, tag + '③ 其他 按鈕 全部 藏'); ok(s.bs.every(x => x.r[4] >= 52 && x.r[5] >= 20), tag + '③ 兩顆 大小 ' + JSON.stringify(s.bs.map(x => x.r.slice(4)))); ok(s.map[2] <= s.iw + 1 && s.map[0] >= 0, tag + '③ 不 超出'); ok(!s.small.length, tag + '③ 字 太 小 ' + s.small);
    const gb = await p.evaluate(() => document.getElementById('r2mgo').getBoundingClientRect().bottom); ok(gb <= vp[1] + ex, tag + '③〔現在 做〕按鈕 位置 ' + Math.round(gb));
    await p.evaluate(() => document.querySelector('#r2mmode button[data-md="1"]').click()); await p.waitForTimeout(300); s = await snap(p); ok(s.bs[1].on && !s.bs[0].on, tag + '③ 學生 點 另 一顆 ＝ 沒 反應');
    await p.evaluate(() => document.getElementById('r2mgo').click()); await p.waitForTimeout(3500); await yes(p); await p.waitForTimeout(1500);
    let st = await p.evaluate(() => ({ u: location.pathname.split('/').pop(), mode: window.ST && ST.mode, ids: window.ST && (ST.ids || []).join(), txt: document.body.innerText.slice(0, 4000) }));
    ok(st.u === 'story.html' && st.mode === 2 && st.ids === '40212,40213', tag + '③ 去 寫 短文 ＝ 兩人 模式（' + st.u + ' ' + st.mode + ' ' + (st.txt.match(/.{0,12}40212.{0,20}/)||[''])[0] + '）'); ok(!er.length, tag + '③ JS 錯 ' + er.join('|')); await c.close();
    /* ④ 老師 設 一人；學生 直接 打開 story.html（沒 經過 大廳）也 照 老師 的 */
    ({ c, p, er } = await mk(vp, "window.__R2TM={'410':'1'};try{localStorage.setItem('score_id_g4','\"41012\"');localStorage.setItem('r2how_seen','1');localStorage.setItem('r2mode','2')}catch(e){}")); await p.goto(U); await p.waitForTimeout(1800); await yes(p); s = await snap(p);
    ok(s.bs[0].on && s.bs[1].off && s.go && !/第二位 同學/.test(s.txt), tag + '④ 只 亮 一人');
    await p.goto(U.replace('index.html', 'story.html?pre=1')); await p.waitForTimeout(3500); await yes(p); await p.waitForTimeout(1500);
    st = await p.evaluate(() => ({ mode: window.ST && ST.mode })); ok(st.mode === 1, tag + '④ 直接 開 story.html ＝ 一人 模式（' + st.mode + '）'); ok(!er.length, tag + '④ JS 錯 ' + er.join('|')); await c.close();
    /* ⑤ 老師 電腦 ＝ 照舊（兩顆 都 能 點）*/
    c = await b.newContext({ viewport: { width: vp[0], height: vp[1] } }); p = await c.newPage(); await p.route(/^https?:/, r => r.abort()); await p.addInitScript(() => { window.__R2OPEN = 1; });
    await p.goto(U); await p.waitForTimeout(1600); ok(await p.evaluate(() => document.querySelectorAll('#r2mmode button').length === 2 && !document.querySelector('#r2mmode button.off') && !!document.querySelector('.mrow') && !!document.getElementById('r2more').offsetParent && getComputedStyle(document.getElementById('goT')).display === 'none'), tag + '⑤ 老師 電腦 ＝ 兩顆＋地圖＋〔⚙ 老師 專用〕');
    await p.evaluate(() => document.querySelector('#r2mmode button[data-md="2"]').click()); await p.waitForTimeout(300); ok(await p.evaluate(() => /\bon\b/.test(document.querySelector('#r2mmode button[data-md="2"]').className) && localStorage.getItem('r2mode') === '2'), tag + '⑤ 老師 點 了 會 換'); await c.close(); }
  /* ⑥ 老師 專區〔🔓 每 一班 開放〕：每 一班 多 兩顆（假 的 LDB，不 碰 真的 Firebase）*/
  for (const vp of [[1180, 820], [1366, 1024]]) { const tag = vp.join('x') + ' 老師 專區：';
    const c = await b.newContext({ viewport: { width: vp[0], height: vp[1] } }), p = await c.newPage(), er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(() => { window.__R2OPEN = 1; window.__PUT = []; const DB = { 'rooms/9000/r2open': { 406: 'pp', 409: 'rt' }, 'rooms/9000/r2mode': { 406: '2' } };
      const L0 = { on: () => true, get: k => Promise.resolve(DB[k] || null), must: (m, k, v) => { window.__PUT.push([m, k, v]); return Promise.resolve(true); }, put: () => Promise.resolve(true), set: () => Promise.resolve(true) }, L = new Proxy(L0, { get: (t, k) => t[k] || (() => Promise.resolve(null)) });
      Object.defineProperty(window, 'LDB', { get: () => L, set: () => { }, configurable: true }); });
    await p.goto(U.replace('index.html', 'teacher.html?all=1')); await p.waitForTimeout(2500);
    const t = await p.evaluate(() => { const d = document.getElementById('r2op'); if (!d) return null; const bs = [].map.call(d.querySelectorAll('button[data-tc]'), e => { const r = e.getBoundingClientRect(); return { c: e.getAttribute('data-tc'), m: e.getAttribute('data-tm'), on: /\bon\b/.test(e.className), h: r.height, f: parseFloat(getComputedStyle(e).fontSize), out: r.right > innerWidth + 1 }; });
      return { bs, warn: [].map.call(d.querySelectorAll('.tmw'), e => e.parentNode.querySelector('button').getAttribute('data-tc')), txt: d.innerText }; });
    ok(t && t.bs.length === 10, tag + '5 班 ✕ 2 顆 ' + (t && t.bs.length));
    if (t) { ok(t.bs.filter(x => x.on).length === 1 && t.bs.find(x => x.on).c === '406' && t.bs.find(x => x.on).m === '2', tag + '406 ＝ 兩人 亮'); ok(t.warn.join() === '409', tag + '開 了 但 沒 設 的 班 要 寫「還沒 設」' + t.warn); ok(t.bs.every(x => x.h >= 52 && x.f >= 18 && !x.out), tag + '按鈕 大小 ' + JSON.stringify(t.bs[0])); ok(/請 等 老師 設定/.test(t.txt), tag + '說明'); }
    await p.evaluate(() => document.querySelector('#r2op button[data-tc="409"][data-tm="1"]').click()); await p.waitForTimeout(400);
    ok(await p.evaluate(() => JSON.stringify(window.__PUT) === JSON.stringify([['PUT', 'rooms/9000/r2mode/409', '1']]) && /\bon\b/.test(document.querySelector('#r2op button[data-tc="409"][data-tm="1"]').className) && !document.querySelector('#r2op .tmw')), tag + '點 409 一人 ＝ 存 rooms/9000/r2mode/409 ＝ 1');
    ok(!er.length, tag + 'JS 錯 ' + er.join('|')); await c.close(); }
  await b.close(); console.log((bad ? '❌ ' : '✅ 第一百三十次 Review 2 大廳：一人／兩人 老師 決定：') + n + ' 項 ' + bad + ' 失敗'); process.exit(bad ? 1 : 0); })();
