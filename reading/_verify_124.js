/* reading/_verify_124.js — 2026-12-17 第一百二十四次：🎤 朗讀 比賽 練功 秘笈「全自動 一步 一步」＋「每 錄 完 一句 送 一筆」（只印 失敗 項＋一行 總結）
 * index.html（教師 版）＋s.html（學生 版）✕ 三、四年級 ✕ 1180×820／820×1180／1920×1080；file:// 開、擋 網路、假 登入、假 REC（錄音 打分）。
 * 量：路線 頁 只有 一顆 最 大 的 按鈕、關卡 ✔／現在／🔒；一招 動畫 演 完 才 有〔▶ 下一步〕；一段 ① 聽 ➜ ② 跟著 唸 ➜ ③ 錄音 ➜ ④ 分數 自己 往下（不用 點）；
 *     ≧80 自動 下 一段、<80〔🎤 再 錄 一次〕最 大；每 錄 一句 ＝ scQAdd 一筆（rdc-1、一題、q[5] ＝ 第 幾 段、raw ＝ 總分、name ＝ ^ 細節 ≦ 60 字）；沒 登入 不 送；
 *     分析 卡（量化＋質性）；📒 我 的 紀錄；關卡 結束 頁；沒有 麥克風 也 走 得 完；🏁 總驗收；⚡ 現場任務（?live=）不用 密碼、平常 要；字 ≧ 22、按鈕 ≧ 56、不 超出。
 * node reading/_verify_124.js [截圖 資料夾] */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), cp = require('child_process');
const D = __dirname, SH = process.argv[2];
let n = 0; const F = []; const ok = (c, m) => { n++; if (!c) F.push(m); };
const STN = { 3: [5, 5, 5, 6, 4], 4: [5, 5, 5, 6, 6, 4, 3] }, NSEG = { 3: 25, 4: 34 };
const INIT = () => { window.__PLAYS = []; HTMLMediaElement.prototype.play = function () { const a = this; if (!/^data:/.test(a.src)) { window.__PLAYS.push(a.src.split('/').pop() + '@' + a.playbackRate); setTimeout(() => a.onended && a.onended(), 250); } return Promise.resolve(); };
  window.__TOT = 88; window.__mkREC = mic => { window.REC = { supported: () => mic, open: cb => cb(null), close() {}, start: (lv, end) => { lv(.5); setTimeout(end, 120); }, stop: cb => cb({ pcm: new Float32Array(10), sr: 16000 }), ref: (u, cb) => cb({ u, F: [1, 1, 0, 1] }), feat: () => ({ F: [1, 1, 1] }), wav: () => '',
    score: (r, R, o) => ({ tot: window.__TOT, pron: window.__TOT + 2, inton: 72, end: -1, endOk: window.__TOT >= 80, rate: 1.1, vol: .2, words: o.text.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean).map((w, i) => ({ w, c: i === 1 && window.__TOT < 80 ? 3 : 1, weak: i === 1 && window.__TOT < 80 })), cv: { r: Array.from({ length: 40 }, (_, i) => Math.sin(i / 6) * 3), s: Array.from({ length: 40 }, (_, i) => i % 9 === 0 ? null : Math.sin(i / 5) * 2) } }) }; }; };
/* 這 一頁 看得見 的 字 最 小 幾 px（出處 小字、注音、國旗 不 算）、按鈕 最 矮 幾 px、有 沒有 超出 */
const LAY = () => { const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > .05; };
  let fs = 99, fw = '', bh = 999, bw = '', out = '';
  [].forEach.call(document.querySelectorAll('#hd *,#app *,#ov.on *'), e => { if (!vis(e) || e.closest('.src,.wpz,.wzz,.wg,svg,#scbar,.schud')) return;
    const own = [].some.call(e.childNodes, c => c.nodeType === 3 && c.textContent.trim()); if (own) { const f = parseFloat(getComputedStyle(e).fontSize); if (f < fs) { fs = f; fw = (e.className || e.tagName) + ':' + e.textContent.trim().slice(0, 12); } }
    if (/^(BUTTON|A)$/.test(e.tagName)) { const r = e.getBoundingClientRect(); if (r.height < bh) { bh = r.height; bw = e.id || e.textContent.trim().slice(0, 10); } if (r.left < -1 || r.right > innerWidth + 1) out += (e.id || e.textContent.trim().slice(0, 8)) + ' '; } });
  return { fs, fw, bh: Math.round(bh), bw, out, sw: document.documentElement.scrollWidth <= innerWidth + 1, mega: [].filter.call(document.querySelectorAll('#app .mega,#ov.on .mega'), vis).map(e => e.id) }; };
async function lay(p, tag, megaId) { const L = await p.evaluate(LAY);
  ok(L.fs >= 22, tag + ' 字 < 22：' + L.fs + ' ' + L.fw); ok(L.bh >= 56, tag + ' 按鈕 < 56：' + L.bh + ' ' + L.bw); ok(!L.out && L.sw, tag + ' 左右 超出 ' + L.out);
  if (megaId !== undefined) ok(L.mega.length === (megaId ? 1 : 0) && (!megaId || L.mega[0] === megaId), tag + ' 只 能 有 一顆 最 大 的 按鈕 ' + megaId + '：' + JSON.stringify(L.mega));
  if (megaId) ok(await p.evaluate(id => { const el = document.getElementById(id); if (!el) return false; const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1 && [].every.call(document.querySelectorAll('#app button,#app a.tb'), b => b.id === id || b.getBoundingClientRect().height <= r.height); }, megaId), tag + ' 最 大 的 按鈕 要 在 畫面 裡、而且 是 最 高 的');
  return L; }
const step = p => p.evaluate(() => { const s = document.querySelectorAll('#stp .sp'); return { n: s.length, on: [].findIndex.call(s, e => e.classList.contains('on')) + 1, t: [].map.call(s, e => e.textContent).join('|') }; });
async function open(br, vp, f, g, o) { o = o || {}; const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }), p = await ctx.newPage(); const E = [];
  p.on('pageerror', e => E.push(e.message));
  await p.route(/^https?:/, r => r.abort()); await p.addInitScript(INIT);
  await p.goto('file://' + path.join(D, f) + '?g=' + g + (o.q || '')); await p.waitForTimeout(350);
  await p.evaluate(a => { window.__mkREC(a.mic); window.SCID = a.id; window.__Q = []; window.scQAdd = r => window.__Q.push(JSON.parse(JSON.stringify(r))); window.scFlush = () => { window.__FL = (window.__FL || 0) + 1; }; try { if (window.SCH && SCH.close) SCH.close(); } catch (e) {} __RD.route(); }, { mic: o.mic === 0 ? 0 : 1, id: o.id === undefined ? (g === 3 ? '30203' : '40203') : o.id });
  return { ctx, p, E }; }
async function shot(p, name) { if (SH) await p.screenshot({ path: path.join(SH, name + '.png') }); }
/* 一 整 關：路線 ➜ 招 ➜ 5 段 自動 ➜ 關卡 結束 ➜ 路線 ➜ 📒 */
async function flow(br, vp, f, g) { const T = f + ' g' + g + ' ' + vp.join('×') + '｜', { ctx, p, E } = await open(br, vp, f, g), N = STN[g][0];
  const R0 = await p.evaluate(() => ({ sg: [].map.call(document.querySelectorAll('.stgs .sg'), e => e.className.replace('sg ', '') + ':' + e.querySelector('small').textContent), top: document.querySelector('#gtop').innerText, how: !!document.querySelector('.how'), src: /Therrien/.test(document.querySelector('.src').innerText) && /Kuhn/.test(document.querySelector('.src').innerText) && /沒有 核對/.test(document.querySelector('.src').innerText), go: document.querySelector('#go').innerText, rsw: document.querySelectorAll('#rsw button').length, zh: !!document.querySelector('#rsw .r2,#rsw [data-md]') }));
  ok(R0.sg.length === STN[g].length + 1 && R0.sg[0].indexOf('now') === 0 && R0.sg.slice(1).every(x => x.indexOf('lock') === 0), T + '路線：第 1 關 ＝ 現在、其他 🔒：' + R0.sg.join(' '));
  ok(STN[g].every((x, i) => R0.sg[i].split(':')[1] === x + ' 段'), T + '每 一關 幾 段：' + R0.sg.join(' '));
  ok(/開始 第 1 關/.test(R0.go) && /我 的 紀錄/.test(R0.top) && /自由 練習/.test(R0.top) && R0.src, T + '路線 頁：〔▶ 開始 第 1 關〕、📒、📋、研究 出處（數字 沒有 核對）');
  ok(f === 'index.html' ? R0.rsw >= 5 : R0.rsw <= 1, T + (f === 'index.html' ? '教師 版 要 有〔中文〕〔無〕〔雙語注音〕〔KK〕〔IPA〕：' : '學生 版 不 放 注音 按鈕：') + R0.rsw);
  await lay(p, T + '路線', 'go'); await shot(p, 'route_' + f + g + '_' + vp[0]);
  /* 招 */
  await p.click('#go'); await p.waitForTimeout(250);
  let tips = 0;
  for (let j = 0; j < 3; j++) { const tv = await p.$('.tipv'); if (!tv) break; tips++;
    const t0 = await p.evaluate(() => ({ go: !!document.querySelector('#tgo'), pz: !!document.querySelector('#pz'), re: !!document.querySelector('#tre'), t: document.querySelector('.tno').innerText }));
    ok(!t0.go && t0.pz && t0.re, T + '招 ' + (j + 1) + '：示範 還 沒 演 完 不 能 有〔▶ 下一步〕，要 有〔⏸ 暫停〕〔🔁 再 一次〕');
    if (j === 0) { await p.click('#pz'); await p.waitForTimeout(1800); ok(!(await p.$('#tgo')) && /繼續/.test(await p.evaluate(() => document.querySelector('#pz').innerText)), T + '〔⏸ 暫停〕＝ 真的 停 住'); await p.click('#pz'); }
    await p.waitForSelector('#tgo', { timeout: 15000 }).catch(() => {}); ok(!!(await p.$('#tgo')), T + '招 ' + (j + 1) + ' 演 完 ➜〔▶ 下一步〕');
    if (j === 0) { await lay(p, T + '招', 'tgo'); await shot(p, 'tip_' + f + g + '_' + vp[0]); }
    await p.click('#tgo'); await p.waitForTimeout(200); }
  ok(tips >= 1 && tips <= 2, T + '進 一關 以前 先 看 1～2 招：' + tips);
  /* 第 1 段：全 自動（一次 都 不 點）*/
  const seen = []; const t0 = Date.now(); let card = false;
  while (Date.now() - t0 < 12000) { const s = await step(p); if (s.on && seen[seen.length - 1] !== s.on) seen.push(s.on); if (await p.$('#act .rdk')) { card = true; const s2 = await step(p); if (s2.on && seen[seen.length - 1] !== s2.on) seen.push(s2.on); break; } await p.waitForTimeout(60); }
  ok(card && seen.join('') === '1234', T + '一段 自己 走 ① ➜ ② ➜ ③ ➜ ④（沒有 點 任何 按鈕）：' + seen.join(''));
  const PL = await p.evaluate(() => window.__PLAYS.slice(-2)); ok(PL.length === 2 && /@0\.7$/.test(PL[0]) && /@0\.7$/.test(PL[1]) && PL[0].split('@')[0] === PL[1].split('@')[0], T + '① 聽、② 跟著 唸 都用選的速度（第一次 0.7；同 一段）：' + PL.join(' '));
  await p.waitForTimeout(1500);
  const Q1 = await p.evaluate(() => ({ q: window.__Q, fl: window.__FL, st: document.querySelectorAll('#stp .sp').length, c: (() => { const k = document.querySelector('#act .rdk'); return { tot: k.querySelector('.rdk-tot b').innerText, bars: [].map.call(k.querySelectorAll('.rdk-b b'), e => e.innerText), svg: k.querySelectorAll('svg path').length, q: k.querySelectorAll('.rdk-q>div').length, okn: k.querySelectorAll('.rdk-q .ok').length, gon: k.querySelectorAll('.rdk-q .go').length, t: k.querySelector('.rdk-t').innerText, lv: document.querySelectorAll('#le .w.lvg,#le .w.lvy,#le .w.lvr,#le .w.lvu').length, w: document.querySelectorAll('#le .w').length }; })(), cdb: !!document.querySelector('#nx .cdb'), nx: document.querySelector('#nx').innerText, dec: RDK.dec(window.__Q[0] ? window.__Q[0].name : ''), lg: JSON.parse(localStorage.getItem('rdlog' + G + ':' + SCID) || localStorage.getItem(Object.keys(localStorage).filter(k => /^rdlog/.test(k))[0]) || '{}') }));
  const r = Q1.q[0] || {};
  ok(Q1.q.length === 1 && Q1.fl >= 1, T + '錄 完 一句 ＝ 立刻 送 一筆（scQAdd 1 次＋scFlush）：' + Q1.q.length + '/' + Q1.fl);
  ok(r.set === 'g' + g + 'gm_rdc-1' && r.m === 'g' && r.part === 0 && r.qs && r.qs.length === 1 && r.qs[0][0] === 1 && r.qs[0][4] === .88 && r.qs[0][5] === 0 && r.raw === 88 && r.id === (g === 3 ? '30203' : '40203') && r.sec >= 1 && r.qs[0][2] >= 1 && r.qs[0][2] <= 60, T + '成績 格式（rdc-1、一題、q[5] 第 0 段、raw 88）：' + JSON.stringify(r).slice(0, 200));
  ok(/^\^/.test(r.name || '') && r.name.length <= 60 && r.qs[0][6] === r.name && Q1.dec && Q1.dec.pron === 90 && Q1.dec.inton === 72, T + '細節 字串 在 name（≦ 60 字）＋q[6]，解 得 回來：' + (r.name || '').length);
  ok(/^[0-9]{5}rd[0-9a-z]+$/.test(r.u || ''), T + '每 筆 的 u 不 重複 的 格式：' + r.u);
  ok(Q1.c.tot === '88' && Q1.c.bars.join() === '90,72' && Q1.c.svg === 2 && Q1.c.q === 2 && Q1.c.okn >= 1 && Q1.c.okn <= 4 && Q1.c.gon <= 4, T + '分析 卡：總分、發音／語調 長條、音高 兩 條 線、質性 兩 欄：' + JSON.stringify(Q1.c));
  ok(/已經 送 給 老師/.test(Q1.c.t) && /\d+ 月 \d+ 號 \d\d:\d\d/.test(Q1.c.t), T + '卡 上 有 日期 時間＋「已經 送 給 老師」：' + Q1.c.t);
  ok(Q1.c.lv === Q1.c.w && Q1.c.w > 0, T + '④ 句子 每 個 字 上色：' + Q1.c.lv + '/' + Q1.c.w);
  ok(Q1.cdb && /下 一段/.test(Q1.nx), T + '≧ 80 ➜〔➡ 下 一段〕＋倒數 條');
  const k0 = Object.keys(Q1.lg); ok(k0.length === 1 && Q1.lg[0] && Q1.lg[0].length === 1 && Q1.lg[0][0][1] === 88 && Q1.lg[0][0][2] === r.name, T + '這 台 也 記 一筆（📒）');
  await lay(p, T + '④ 分數', 'nx'); await shot(p, 'score_' + f + g + '_' + vp[0]);
  /* 自動 往下（不 點）*/
  await p.waitForFunction(() => { const b = document.querySelector('.lh b'); return b && b.textContent === '2'; }, null, { timeout: 9000 }).catch(() => {});
  ok(await p.evaluate(() => (document.querySelector('.lh b') || {}).textContent === '2'), T + '倒數 完 自己 到 第 2 段');
  /* 第 2 段：低 分 */
  await p.evaluate(() => { window.__TOT = 62; }); await p.waitForSelector('#act .rdk', { timeout: 12000 }).catch(() => {}); await p.waitForTimeout(1400);
  const LO = await p.evaluate(() => ({ again: (document.querySelector('#again') || {}).className, nx: (document.querySelector('#nx') || {}).className, cdb: !!document.querySelector('.cdb'), go: document.querySelectorAll('.rdk-q .go').length, weak: document.querySelectorAll('#le .w.lvr').length, q: window.__Q.length, q1: window.__Q[1] }));
  ok(/mega/.test(LO.again || '') && /tb/.test(LO.nx || '') && !LO.cdb, T + '< 80 ➜〔🎤 再 錄 一次〕最 大、不 自動 往下：' + JSON.stringify([LO.again, LO.nx, LO.cdb]));
  ok(LO.go >= 1 && LO.weak === 1, T + '< 80：有 🎯 要 進步 的 地方＋要 再 練 的 字 標 出來：' + LO.go + '/' + LO.weak);
  ok(LO.q === 2 && LO.q1.qs[0][5] === 1 && LO.q1.qs[0][0] === 0 && LO.q1.raw === 62, T + '低 分 也 送 一筆（第 1 段、62）');
  await lay(p, T + '④ 低 分', 'again'); await shot(p, 'low_' + f + g + '_' + vp[0]);
  await p.waitForTimeout(1200); ok(await p.evaluate(() => (document.querySelector('.lh b') || {}).textContent === '2'), T + '< 80 不 會 自己 跳 走');
  /* 再 錄 一次 ➜ 91 */
  await p.evaluate(() => { window.__TOT = 91; }); await p.click('#again'); await p.waitForFunction(() => window.__Q.length === 3, null, { timeout: 9000 }).catch(() => {});
  const Q3 = await p.evaluate(() => window.__Q.map(x => [x.qs[0][5], x.raw, x.u])); ok(Q3.length === 3 && Q3[2][0] === 1 && Q3[2][1] === 91 && new Set(Q3.map(x => x[2])).size === 3, T + '再 錄 一次 ＝ 再 送 一筆（同 一段、u 不 重複）：' + JSON.stringify(Q3));
  /* 其他 段：點〔➡ 下 一段〕也 可以（量測 加快 6 倍）*/
  await p.evaluate(() => { window.__RDFAST = 6; });
  for (let i = 2; i <= N; i++) { await p.waitForSelector('#act .rdk', { timeout: 12000 }).catch(() => {}); await p.waitForTimeout(80); await p.click('#nx', { timeout: 800 }).catch(() => {}); await p.waitForTimeout(150); }
  await p.waitForSelector('#nxs', { timeout: 12000 }).catch(() => {});
  const EN = await p.evaluate(() => ({ nxs: (document.querySelector('#nxs') || {}).innerText, sq: document.querySelectorAll('.sq .sqi').length, big: (document.querySelector('.sbig') || {}).innerText, how: (document.querySelector('.endv .how') || {}).innerText, q: window.__Q.length, sets: window.__Q.every(x => x.qs.length === 1), ks: window.__Q.map(x => x.qs[0][5]).join() }));
  ok(/下 一關：第 2 關/.test(EN.nxs || '') && EN.sq === N && /\d+/.test(EN.big || '') && /送 給 老師/.test(EN.how || ''), T + '關卡 結束 頁：平均、每 段 一格、下一步：' + JSON.stringify(EN));
  ok(EN.q === N + 1 && EN.sets, T + '一關 ' + N + ' 段＋重 錄 1 次 ＝ ' + (N + 1) + ' 筆，每 筆 一題（關卡 結束 不 另外 送）：' + EN.q + ' ' + EN.ks);
  await lay(p, T + '關卡 結束', 'nxs'); await shot(p, 'end_' + f + g + '_' + vp[0]);
  /* 回 路線 */
  await p.click('#rt'); await p.waitForTimeout(200);
  const R1 = await p.evaluate(() => ({ sg: [].map.call(document.querySelectorAll('.stgs .sg'), e => e.className.replace('sg ', '').split(' ')[0]).join(), go: document.querySelector('#go').innerText, em: document.querySelector('.stgs .sg em').innerText }));
  ok(R1.sg.indexOf('done,now,lock') === 0 && /開始 第 2 關/.test(R1.go) && /✔ \d+ 分/.test(R1.em), T + '回 路線：第 1 關 ✔ 幾 分、第 2 關 ＝ 現在：' + JSON.stringify(R1));
  await lay(p, T + '路線 2', 'go');
  /* 📒 */
  await p.click('#lg'); await p.waitForTimeout(200);
  const LG = await p.evaluate(() => ({ rows: document.querySelectorAll('.lgr').length, b: document.querySelectorAll('.lgb').length, r1: [].map.call(document.querySelectorAll('.lgr')[1].querySelectorAll('.lgb'), e => e.innerText.replace(/\s+/g, ' ')), t: document.querySelector('#app').innerText.slice(0, 200) }));
  ok(LG.rows === NSEG[g] && LG.b === N + 1, T + '📒 每 一句 一列（' + NSEG[g] + '）、' + (N + 1) + ' 次 錄音：' + LG.rows + '/' + LG.b);
  ok(LG.r1.length === 2 && /\d+\/\d+ \d\d:\d\d/.test(LG.r1[0]) && /91/.test(LG.r1[0]) && /62/.test(LG.r1[1]), T + '📒 第 2 句：兩 次（最新 91 在 左、62）＋日期 時間：' + LG.r1.join('｜'));
  await lay(p, T + '📒'); await shot(p, 'log_' + f + g + '_' + vp[0]);
  await p.click('.lgr:nth-child(2) .lgb:nth-child(2), .lgb >> nth=2'); await p.waitForTimeout(1500);
  const LC = await p.evaluate(() => { const k = document.querySelector('#ov .rdk'); if (!k) return null; const b = k.getBoundingClientRect(); return { tot: k.querySelector('.rdk-tot b').innerText, w: k.querySelectorAll('.rdk-w span').length, in: b.left >= 0 && b.right <= innerWidth + 1, x: !!document.querySelector('#ox') }; });
  ok(LC && LC.w > 0 && LC.in && LC.x && /^(62|88|91)$/.test(LC.tot), T + '📒 點 一次 ＝ 重 看 那 次 的 分析 卡：' + JSON.stringify(LC));
  await lay(p, T + '📒 卡'); await shot(p, 'logcard_' + f + g + '_' + vp[0]);
  await p.click('#ox'); await p.waitForTimeout(100);
  /* 自由 練習 */
  await p.click('#rt'); await p.waitForTimeout(150); await p.click('#fr'); await p.waitForTimeout(250);
  const FR = await p.evaluate(() => ({ tabs: document.querySelectorAll('[data-tab]').length, rt: !!document.querySelector('#rt'), url: location.search })); ok(FR.tabs >= 3 && FR.rt && /free=all/.test(FR.url), T + '〔📋 自由 練習〕＝ 原本 的 分頁＋〔🗺 回 練功 路線〕：' + JSON.stringify(FR));
  ok(E.length === 0, T + 'JS 錯誤：' + E.join('｜')); await ctx.close(); }
/* 沒 登入 不 送；沒有 麥克風 走 得 完；🏁 總驗收；登入 */
async function extra(br, vp, f, g) { const T = f + ' g' + g + ' ' + vp.join('×') + '｜';
  { const { ctx, p, E } = await open(br, vp, f, g, { id: '' }); await p.evaluate(() => { localStorage.setItem('rdtp' + G + ':x', JSON.stringify({ 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 })); __RD.route(); }); await p.click('#go');
    await p.waitForSelector('#act .rdk', { timeout: 12000 }).catch(() => {}); const r = await p.evaluate(() => ({ q: window.__Q.length, t: (document.querySelector('.rdk-t') || {}).innerText, tip: !!document.querySelector('.tipv') }));
    ok(r.q === 0 && /沒有 登入/.test(r.t || ''), T + '沒 登入 ＝ 不 送 成績、卡 上 寫「沒有 登入」：' + JSON.stringify(r)); ok(!r.tip, T + '看 過 的 招 不 再 演'); ok(E.length === 0, T + 'JS 錯誤（沒 登入）：' + E.join('｜')); await ctx.close(); }
  { const { ctx, p, E } = await open(br, vp, f, g, { mic: 0 }); await p.evaluate(() => { localStorage.setItem('rdtp' + G + ':' + SCID, JSON.stringify({ 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 })); __RD.route(); }); await p.click('#go'); await p.waitForTimeout(300);
    const s0 = await step(p); ok(s0.n === 3 && /自己 唸/.test(s0.t), T + '沒有 麥克風：步驟 條 3 步（聽 ➜ 跟著 唸 ➜ 自己 唸）：' + s0.t);
    let seen = []; for (let i = 0; i < STN[g][0]; i++) { const t0 = Date.now(); while (Date.now() - t0 < 9000) { const s = await step(p); if (i === 0 && s.on && seen[seen.length - 1] !== s.on) seen.push(s.on); if (await p.$('#nx')) { const s2 = await step(p); if (i === 0 && s2.on && seen[seen.length - 1] !== s2.on) seen.push(s2.on); break; } await p.waitForTimeout(60); } if (i === 0) { await lay(p, T + '沒有 麥克風 ③', 'nx'); await p.evaluate(() => { window.__RDFAST = 6; }); } await p.click('#nx', { timeout: 800 }).catch(() => {}); await p.waitForTimeout(120); }
    await p.waitForSelector('#nxs', { timeout: 8000 }).catch(() => {});
    const r = await p.evaluate(() => ({ nxs: !!document.querySelector('#nxs'), q: window.__Q.length, t: document.querySelector('#app').innerText.replace(/\s+/g, ' ').slice(0, 120), st: JSON.parse(localStorage.getItem('rdst' + G + ':' + SCID) || '{}') }));
    ok(seen.join('') === '123' && r.nxs && r.q === 0 && r.st[0], T + '沒有 麥克風 也 走 得 完 一關（不 送 分數、關卡 打 ✔）：' + seen.join('') + JSON.stringify(r).slice(0, 160)); ok(E.length === 0, T + 'JS 錯誤（沒有 麥克風）：' + E.join('｜')); await ctx.close(); }
  { const { ctx, p, E } = await open(br, vp, f, g); await p.evaluate(a => { const st = {}; for (let i = 0; i < a; i++) st[i] = { a: 80, t: 1 }; localStorage.setItem('rdst' + G + ':' + SCID, JSON.stringify(st)); __RD.route(); }, STN[g].length);
    const R = await p.evaluate(() => ({ go: document.querySelector('#go').innerText, f: document.querySelector('.stgs .sg:last-child').className })); ok(/整篇 連著 唸/.test(R.go) && /now/.test(R.f), T + '全部 關 ✔ ➜ 🏁 整篇 連著 唸 ＝ 現在');
    await lay(p, T + '路線（🏁）', 'go'); await p.evaluate(() => { window.__RDFAST = 8; }); await p.click('#go'); await p.waitForSelector('#rt2', { timeout: 60000 }).catch(() => {});
    const r = await p.evaluate(() => ({ q: window.__Q.length, ks: window.__Q.map(x => x.qs[0][5]).join(), cmp: (document.querySelector('.cmp') || {}).innerText, pl: window.__PLAYS.length }));
    ok(r.q === NSEG[g] && r.ks === Array.from({ length: NSEG[g] }, (_, i) => i).join(), T + '🏁 整篇 ' + NSEG[g] + ' 段 連著 錄、每 段 送 一筆：' + r.q);
    ok(/練習 的 時候\s*80/.test(r.cmp || '') && /這 一次\s*88/.test(r.cmp || '') && r.pl === 0, T + '🏁 結束：「練習 的 時候 ➜ 這 一次」、不 先 聽：' + JSON.stringify([r.cmp, r.pl]));
    await lay(p, T + '🏁 結束', 'rt2'); await shot(p, 'fin_' + f + g + '_' + vp[0]); ok(E.length === 0, T + 'JS 錯誤（🏁）：' + E.join('｜')); await ctx.close(); } }
/* 登入：⚡ 現場任務（網址 有 ?live=）只 打 班級＋座號；平常（沒有 ?live=）照舊 要 密碼 */
async function login(br, f, g) { for (const q of ['', '&live=1']) { const T = f + ' g' + g + ' 登入' + (q ? '（?live=）' : '（平常）') + '｜', p = await br.newPage({ viewport: { width: 1180, height: 820 } }), E = []; p.on('pageerror', e => E.push(e.message));
    await p.route(/^https?:/, r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
    await p.addInitScript(() => { Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true }); window.__SCORE_PW = 1; window.__SCLVT = 300; });
    await p.goto('file://' + path.join(D, f) + '?g=' + g + q); await p.waitForTimeout(600);
    ok(await p.evaluate(() => !!document.querySelector('.sclog') && !!document.querySelector('#go')), T + '一 進來 就 問 一次 登入（後面 是 路線 頁）');
    for (const k of (g === 3 ? '30405' : '40205').split('').concat('ok')) { await p.click('.sckey [data-k="' + k + '"]'); await p.waitForTimeout(80); } await p.waitForTimeout(1500);
    const r = await p.evaluate(() => ({ id: SCID, pw: /🔑 密碼/.test(document.body.innerText), box: !!(document.querySelector('.sclog') && document.querySelector('.sclog').offsetParent), np: window.SCNOPW, go: !!document.querySelector('#go') }));
    if (q) { ok(r.id === (g === 3 ? '30405' : '40205') && !r.pw && !r.box && r.np === 1 && r.go, T + '只 打 班級＋座號 就 進去、沒有 密碼 步驟：' + JSON.stringify(r));
      await p.evaluate(() => { document.querySelector('#fr').click(); }); ok(/live=1/.test(await p.evaluate(() => location.search)), T + '換 頁 以後 網址 還 留著 live='); }
    else ok(!r.id && r.pw && r.np !== 1, T + '照舊 要 密碼：' + JSON.stringify(r));
    ok(E.length === 0, T + 'JS 錯誤：' + E.join('｜')); await p.close(); } }
(async () => { const br = await chromium.launch();
  let df = ''; try { df = cp.execSync('git status --short _data.js', { cwd: D }).toString().trim(); } catch (e) {} ok(!df, '_data.js 一個 字 都 不 能 改：' + df);
  for (const f of ['index.html', 's.html']) { const h = fs.readFileSync(path.join(D, f), 'utf8'); ok(/live=/.test(h) && /SCNOPW=1/.test(h) && h.indexOf('SCNOPW') < h.indexOf('SCSRC0'), f + '：?live= 才 SCNOPW，而且 在 成績 引擎 前面'); ok(!/兩人 ?一組 ?平板/.test(h), f + '：不 寫「兩人 一組 平板」'); }
  const ONE = process.argv[3];   /* node reading/_verify_124.js '' one ＝ 只 量 一 種（改 程式 時 用）*/
  /* 第一百五十次：PART=1/4 ＝ 12 種分成 4 份同時跑（整支一次跑要 8 分鐘以上）*/
  const PT = (process.env.PART || '1/1').split('/').map(Number), LS = [];
  for (const f of ONE ? ['index.html'] : ['index.html', 's.html']) for (const g of ONE ? [3] : [3, 4]) for (const vp of ONE ? [[1180, 820]] : [[1180, 820], [820, 1180], [1920, 1080]]) LS.push([vp, f, g]);
  for (const [vp, f, g] of LS.filter((x, i) => i % PT[1] === PT[0] - 1)) { await flow(br, vp, f, g); if (vp[0] === 1180 || f === 's.html') await extra(br, vp, f, g); }
  if (PT[0] === 1) for (const f of ['index.html', 's.html']) for (const g of ONE ? [3] : [3, 4]) await login(br, f, g);
  await br.close(); F.forEach(x => console.log('✘ ' + x)); console.log('reading/_verify_124.js：' + n + ' 項，' + F.length + ' 失敗'); process.exit(F.length ? 1 : 0); })();
