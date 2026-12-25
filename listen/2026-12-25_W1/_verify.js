/* node listen/2026-12-25_W1/_verify.js [VP=0～3] [ONLY=touch,sky,ride,life,mech,how,up,end,gen,bot] [G=3 或 4] [BOT=3,4] [SHOW=1] — 《World One》試玩頁量測（2026-12-26 照新玩法重寫）
   touch ① 四種螢幕都打得開、沒有錯誤 ② 真的用手指按：跑、跳、滑翔、暫停 ③ 點錯字 ➜ 掉進神祕地宮、少 1 格血 ➜ 排對 ➜ 坐交通工具 ➜ 飛 ➜ 降落在新的路上 ④ 每一題的字不會跑出畫面、不疊、夠大、不蓋到句子
   sky   四種飛法 ✕ 每一種交通工具：手指拖到哪裡就飛到哪裡、題目的字都在畫面裡、點對了會降落
   how   操作的秒懂動畫：第一次不能跳過、手指真的點在按鈕和對的字上、暫停／慢速／再播一次、看完才開始；第二次可以跳過
   up    空翻翻到一半時間到、按從頭開始 ➜ 主角都要站好（老師 2026-12-25：回到首頁頭下腳上）
   end   結束頁：第一次沒排對的句子全部列出來、每一句聽兩次才解鎖、下一局先出這幾句
   gen   排 400 段路：島不疊、空隙跳得過、橋對得起來；21 個地方的圖和設定都在；抽籤一輪以內不會重複
   life  突然出現的生物：鯨魚、魟魚、錦鯉、水母會出來、看題目以前會走、不會留在畫面裡；踩水母會彈高
   bot   電腦自己玩一整局 5 分鐘（三、四年級，兩成點錯）：不卡住、沒有錯誤、每一次的路和地方都不同 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), fs = require('fs'), path = require('path');
const VPS = [[1024, 768], [820, 1180], [1180, 820], [1920, 1080]]; let ok = 0, bad = []; const GR = i => +process.env.G || (i % 2 ? 4 : 3), ON = k => !process.env.ONLY || process.env.ONLY.split(',').indexOf(k) >= 0, VL = process.env.VP === undefined ? [0, 1, 2, 3] : process.env.VP.split(',').map(Number);
const T = (c, m) => { if (c) ok++; else { bad.push(m); console.log('❌', m); } };
(async () => {
  const sv = await require('../../tools/serve.js').serve(), base = sv.url.replace(/\/$/, '') + '/listen/2026-12-25_W1/index.html';
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  /* 開一頁：真的手指、一格一格走 */
  const open = async (i, q, noerr) => {
    const [w, h] = VPS[i], cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await cx.newPage(), er = [], cdp = await cx.newCDPSession(p); p.on('pageerror', e => er.push(e.message)); p.on('response', r => { if (r.status() >= 400) er.push('讀不到 ' + r.url().split('/').slice(-3).join('/')); }); p.on('console', m => { if (m.type() === 'error') er.push(m.text().slice(0, 200)); });
    const o = { p, cx, er, w, h, tch: (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q, k) => ({ x: q[0], y: q[1], id: k + 1 })) }) };
    o.tap = async (x, y) => { await o.tch('touchStart', [[x, y]]); await o.tch('touchEnd', []); };
    o.run = n => p.evaluate(async n => { const G = window.G; for (let i = 0; i < n; i++) { G.step(1 / 60); if (i % 40 === 0) await new Promise(r => setTimeout(r, 0)); } G.e.camUp(1 / 60, 0); G.labels(); G.draw(.016); }, n);
    /* 走到 cond 成立（每 6 格看一次），最多 sec 秒；回傳走了幾秒，-1 ＝ 等不到 */
    o.until = (cond, sec) => p.evaluate(async ([cond, sec]) => { const G = window.G, f = new Function('G', 'return ' + cond); for (let i = 0; i < sec * 60; i++) { if (i % 6 === 0 && f(G)) { G.e.camUp(1 / 60, 0); G.labels(); G.draw(.016); return i / 60; } G.step(1 / 60); if (i % 24 === 0) await new Promise(r => setTimeout(r, 10)); } return -1; }, [cond, sec]);
    o.ev = f => p.evaluate(f); o.st = () => p.evaluate(() => ({ x: G.p.x, y: G.p.y, on: G.p.on, st: G.p.st, gl: G.p.gl, hp: G.hp, zone: G.zone, ok: G.stat.ok, vk: !!G.vk, sky: G.sky ? G.sky.n + ' ' + G.sky.M : '', trp: G.trp, left: G.left }));
    o.mid = q => p.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; }, q);
    o.hit = async q => { const r = await o.mid(q); if (!r) return T(0, w + '×' + h + ' 找不到 ' + q); await o.tap(r[0], r[1]); await p.waitForTimeout(120); };
    /* 現在這一題的字：在畫面裡、不疊、夠大、不蓋到句子 */
    o.words = () => p.evaluate(() => { G.e.camUp(1 / 60, 0); G.labels(); const d = G.H.sq, r = d && d.getBoundingClientRect(), z = d && d.querySelector('.z'); return { s: G.cur && !G.cur.done ? { i: G.cur.i, n: G.cur.q.t.length, miss: G.cur.miss } : null, sq: d ? [r.left, r.top, r.right, r.bottom, parseFloat(getComputedStyle(z).fontSize)] : null, L: G.words.map(q => { const r = q.el.getBoundingClientRect(); return { w: q.w, good: !!G.good(q), on: q.on, r: [r.left, r.top, r.right, r.bottom], fs: parseFloat(getComputedStyle(q.el).fontSize) }; }) }; });
    o.chk = async N => { const W = await o.words(); T(W.sq && W.sq[0] >= -1 && W.sq[2] <= w + 1 && W.sq[4] >= 21, N + '句子格子超出或中文太小 ' + (W.sq || []).map(Math.round)); T(W.L.length >= 3, N + '字太少 ' + W.L.length); T(W.L.some(q => q.good), N + '沒有對的字');
      W.L.forEach(q => { T(q.r[0] >= 0 && q.r[2] <= w && q.r[1] >= (W.sq ? W.sq[3] : 0) - 2 && q.r[3] <= h, N + '字超出畫面或蓋到句子：' + q.w + ' ' + q.r.map(Math.round)); T(q.fs >= 36 && q.r[3] - q.r[1] >= 56, N + '字太小 ' + q.w); }); const ov = W.L.filter((a, x) => W.L.some((c, y) => x < y && a.r[0] < c.r[2] - 6 && c.r[0] < a.r[2] - 6 && a.r[1] < c.r[3] - 6 && c.r[1] < a.r[3] - 6)); T(!ov.length, N + '字疊在一起 ' + ov.map(q => q.w)); return W; };
    /* 用手指照順序點完這一題 */
    o.solve = async N => { const n0 = (await o.st()).ok; for (let k = 0; k < 40; k++) { const W = await o.words(); if ((await o.st()).ok > n0) break; const q = W.s && W.L.filter(q => q.good && q.on === 1)[0]; if (!q) { await o.run(12); continue; } await o.tap((q.r[0] + q.r[2]) / 2, (q.r[1] + q.r[3]) / 2); await o.run(22); } T((await o.st()).ok === n0 + 1, N + '照順序點完 ➜ 句子完成'); };
    o.end = async N => { const ov = await p.evaluate(() => !window.__fn || !window.G ? [] : __fn.filter(q => typeof (q[0] ? G : G.e)[q[1]] !== 'function').map(q => q[1])).catch(() => []); T(!ov.length, N + '遊戲的功能被蓋掉了：' + ov); /* 2026-12-26 機甲把 g.e.shake 蓋成數字 ➜ 後面排好一句就當掉 */ T(!er.length, N + '網頁有錯：' + er.slice(0, 3).join('｜')); await cx.close(); };
    await p.addInitScript(() => { try { localStorage.w1_seen = '1'; } catch (e) { } }); await p.goto(base + '?man=1&dpr=.5&q=1&how=0&g=' + GR(i) + (q || '')); await p.waitForFunction('window.ready', null, { timeout: 120000 }); await p.waitForTimeout(900); await p.evaluate(slow => { window.__fn = []; [G.e, G].forEach((o, i) => { for (const k in o) if (typeof o[k] === 'function' && k !== 'onTick') __fn.push([i, k]); }); W1.mute = 1; /* 量測跑得比真的時間快 ➜ 唸句子的時間也縮短（結束頁除外）*/ if (!slow) W1.say = (a, cb) => { if (cb) setTimeout(cb, 60); }; }, noerr === 'say'); return o;
  };
  const Q0 = 'G.cur&&!G.cur.done&&G.H.sq&&G.words.length&&G.p.st==="play"&&G.words.every(function(q){return G.t>q.t0+.6})';
  const WR = async (o, N) => { const W = await o.words(), q = W.L.filter(q => !q.good)[0], hp = (await o.st()).hp; if (!q) return T(0, N + '沒有錯的字可以點'); await o.tap((q.r[0] + q.r[2]) / 2, (q.r[1] + q.r[3]) / 2); T(!(await o.ev(() => document.querySelectorAll('.sl.ok').length)), N + '點錯，格子裡沒有字'); const t = await o.until('G.vk', 4); T(t >= 0, N + '點錯 ➜ 掉進神祕地宮'); T((await o.st()).hp === hp - 1, N + '點錯少 1 格血 ' + hp + '➜' + (await o.st()).hp); };

  if (ON('touch')) for (const i of VL) {
    const o = await open(i), { w, h, p } = o, N = w + '×' + h + ' ';
    T(await o.ev(() => String(G.o.g)) === String(GR(i)), N + '年級不對'); T(!(await o.ev(() => (E3.fail || []).length)), N + '有模型或圖沒讀到');
    /* 封面 */
    const btn = await o.ev(() => [].map.call(document.querySelectorAll('.w1m button'), x => { const r = x.getBoundingClientRect(); return [x.textContent, r.left, r.top, r.right, r.bottom]; })), nh = await o.ev(() => W1.HEROES.length);
    T(btn.length === 4 + (nh > 1 ? nh : 0), N + '封面按鈕 ＝ ' + btn.length); btn.forEach(r => T(r[1] >= 0 && r[2] >= 0 && r[3] <= w + 1 && r[4] <= h + 1 && r[3] - r[1] >= 56 && r[4] - r[2] >= 56, N + '封面按鈕超出或太小 ' + r)); T(btn.every((a, x) => btn.every((c, y) => x >= y || a[3] <= c[1] + 1 || c[3] <= a[1] + 1 || a[4] <= c[2] + 1 || c[4] <= a[2] + 1)), N + '封面按鈕疊在一起');
    const go = btn.filter(q => /開始/.test(q[0]))[0]; await o.tap((go[1] + go[3]) / 2, (go[2] + go[4]) / 2); await p.waitForTimeout(150); const t0 = await o.until('G.p.st==="play"&&G.p.on&&G.H.pz.style.display!=="none"', 8); let s = await o.st(), s2; T(t0 >= 0 && t0 < 6, N + '按開始 6 秒以內可以玩 ' + t0 + ' ' + s.st); await o.run(20);
    const kb = await o.ev(() => [G.H.l, G.H.r, G.H.j].map(x => { const r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.right, r.bottom, r.left]; })); kb.forEach((r, k) => T(r[2] >= 84 && r[3] <= w && r[4] <= h && r[5] >= 0, N + '控制按鈕 ' + k + ' ' + r)); T(kb[1][3] < kb[2][5], N + '控制按鈕疊在一起');
    /* 暫停 ➜ 繼續玩 */
    await o.hit('.pz'); T(await o.ev(() => G.hold === 1 && !!document.querySelector('.w1p')), N + '按暫停會停住'); const pk = await o.ev(() => [].map.call(document.querySelectorAll('.w1p button'), x => { const r = x.getBoundingClientRect(); return [r.width, r.height, r.left, r.right, r.top, r.bottom]; })); T(pk.length === 2 && pk.every(r => r[0] >= 56 && r[1] >= 56 && r[2] >= 0 && r[3] <= w && r[4] >= 0 && r[5] <= h), N + '暫停的按鈕 ' + JSON.stringify(pk)); await o.hit('.w1p .go'); T(await o.ev(() => !G.hold && !document.querySelector('.w1p')), N + '按繼續玩會回來'); s = await o.st();
    /* 往前跑、放開會停；兩根手指：邊跑邊跳、按住滑翔 */
    await o.tch('touchStart', [kb[1]]); await o.run(50); s2 = await o.st(); T(s2.x > s.x + 3, N + '按住 ▶ 會往前跑 ' + s.x + '➜' + s2.x); await o.tch('touchEnd', []); await o.run(40); s = await o.st(); await o.run(30); s2 = await o.st(); T(Math.abs(s2.x - s.x) < .1, N + '放開會停');
    await o.tch('touchStart', [kb[2]]); await o.run(12); s = await o.st(); T(!s.on, N + '會跳'); await o.run(24); s = await o.st(); T(s.gl === 1, N + '按住會滑翔'); await o.tch('touchEnd', []); await o.run(80); s = await o.st(); T(!!s.on, N + '會落地');
    /* 到站：字 ➜ 點錯 ➜ 地宮 ➜ 排對 ➜ 坐交通工具 ➜ 飛 ➜ 降落 */
    await o.ev(() => { const q = G.st[0]; G.p.x = q.x - 1; G.p.y = G.O.top(q.x - 1); G.p.on = 1; G.cam.x = G.p.x; }); T(await o.until(Q0, 8) >= 0, N + '到站會出現字'); await o.chk(N + '守橋怪獸：');
    await WR(o, N + '守橋怪獸：'); T(await o.until('G.vk&&' + Q0, 14) >= 0, N + '地宮會出題目'); await o.chk(N + '地宮：'); await o.solve(N + '地宮：'); T(await o.until('G.trp||G.sky', 14) >= 0, N + '排對 ➜ 離開地宮 ' + JSON.stringify(await o.st()));
    T(await o.until('G.sky&&' + Q0, 40) >= 0, N + '飛到奇幻的地方，題目出來了 ' + JSON.stringify(await o.st())); await o.chk(N + '奇幻的地方：'); const z0 = (await o.st()).zone, sk = (await o.st()).sky; await o.solve(N + '奇幻的地方：');
    T(await o.until('!G.sky&&!G.trp&&!G.vk&&G.p.st==="play"&&G.p.on', 40) >= 0, N + '降落 ➜ 接著跑 ' + JSON.stringify(await o.st())); s = await o.st(); T(s.zone > 900 && s.zone !== z0, N + '落地以後是新的一段路 ' + z0 + '➜' + s.zone); T(await p.evaluate(n => G.O.z.pic === n, sk.split(' ')[0]), N + '落地以後的背景 ＝ 剛剛飛的地方 ' + sk);
    /* 掉到島下面 ➜ 也是地宮 */
    await o.ev(() => { const I = G.O.z.isles, a = I[0], c = I[1]; G.p.x = (a.x1 + c.x0) / 2; G.p.y = -3; G.p.vy = -4; G.p.on = 0; }); T(await o.until('G.vk', 5) >= 0, N + '掉下去 ➜ 神祕地宮 ' + JSON.stringify(await o.st())); await o.end(N);
  }

  /* 四種飛法 ✕ 交通工具；一個螢幕量四種飛法，交通工具輪流 */
  if (ON('sky')) for (const i of VL) {
    const RS = process.env.RDS, RD = RS ? RS.split(',') : ['carpet', 'glide', 'board', 'bike', 'whale', 'lift', 'coin', 'bub', 'drag', 'wing', 'tower', 'mirror', 'door', 'car', 'jet', 'train', 'peg', 'swh', 'man', 'mech']; let k = 0;   /* RDS=car,jet ＝ 只量這幾種交通工具 */
    for (const M of ['fly', 'dive', 'star', 'eat']) {
      const rd = RD[(i * (RS ? 1 : 4) + k++) % RD.length], o = await open(i, '&auto=1&bot=0&fix=sm:' + M + ',ride:' + rd + ',vb:' + (k % 2 ? 'ice' : 'plain')), N = o.w + '×' + o.h + ' ' + M + '（' + rd + '）：'; await o.run(200);
      await o.ev(() => { G.wrong ? G.wrong(.05) : 0; }); T(await o.until('G.vk&&' + Q0, 16) >= 0, N + '掉進地宮、題目出來 ' + JSON.stringify(await o.st())); await o.chk(N + '地宮：'); await o.ev(() => { const g = G; g.cur.i = g.cur.q.t.length - 1; }); await o.solve(N + '地宮：');
      T(await o.until('G.rd||G.trp||G.sky', 10) >= 0, N + '會離開地宮'); T(await o.until('G.sky', 30) >= 0, N + '會到奇幻的地方 ' + JSON.stringify(await o.st())); T((await o.st()).sky.split(' ')[1] === M, N + '飛法不對 ' + (await o.st()).sky); const wk = ['bow', 'ham', 'sun', 'ice', 'scy', 'spr'][(i * 4 + k + (M === 'fly' ? i ? 1 : -1 : 0)) % 6]; await o.p.evaluate(k => { G.arm(k); }, wk);
      /* 手指按在上面 ➜ 往上飛；按在下面 ➜ 往下飛 */
      if (M !== 'eat') { await o.run(40); await o.tch('touchStart', [[o.w * .62, o.h * .30]]); await o.run(50); const y1 = await o.ev(() => G.e.scr(new THREE.Vector3(G.p.x, G.p.y + .8, G.p.z || 0), 0).y); await o.tch('touchMove', [[o.w * .62, o.h * .74]]); await o.run(50); const y2 = await o.ev(() => G.e.scr(new THREE.Vector3(G.p.x, G.p.y + .8, G.p.z || 0), 0).y); await o.tch('touchEnd', []); T(y2 > y1 + o.h * .12, N + '手指往下拖，主角跟著往下飛 ' + Math.round(y1) + '➜' + Math.round(y2)); }
      T(await o.until('G.sky&&' + Q0, 24) >= 0, N + '題目會出來 ' + JSON.stringify(await o.st())); await o.chk(N); await o.solve(N); const n = (await o.st()).sky.split(' ')[0]; T(await o.until('!G.sky&&!G.trp&&G.p.st==="play"&&G.p.on', 40) >= 0, N + '降落 ' + JSON.stringify(await o.st())); T(await o.p.evaluate(n => G.O.z.pic === n, n), N + '落地的背景不對'); await o.end(N);
    }
  }

  /* 每一種交通工具連續出現三次：第二、三次檔案已經下載好，程式走的順序不一樣（2026-12-26 超跑第二次出現當掉，就是這裡沒量到）*/
  if (ON('ride')) for (const i of VL.slice(0, 1)) {
    const o = await open(i, '&auto=1&bot=0&gen=0'), N = '交通工具 '; await o.run(60); const ks = await o.ev(() => Object.keys(W1.RD)); T(ks.length >= 17, N + '只有 ' + ks.length + ' 種');
    for (const k of ks) for (const n of [1, 2, 3]) {
      const e = await o.p.evaluate(async ([k, n]) => { const g = G, er = []; g.stop = 1; try { const c0 = g.e.S.children.length, r = g.ride(k); for (let i = 0; i < 40; i++) { g.rideUp(1 / 60, g.p.x, g.p.y + 2, 0, 0); if (i === 20) g.rideView(1); if (i % 10 === 0) await new Promise(q => setTimeout(q, n === 1 ? 60 : 0)); } let m = 0; r.G.traverse(q => { if (q.isMesh || q.isSkinnedMesh) m++; }); if (!m && ['door', 'drag', 'wing', 'mech'].indexOf(k) < 0) er.push('看不到東西'); /* 這四種不是另外做一台：門、光龍、翅膀、機甲 */ g.draw(.016); g.rideOff(); if (n === 3 && g.e.S.children.length > c0) er.push('收不乾淨 ' + c0 + '➜' + g.e.S.children.length); } catch (e) { er.push(e.message); } g.stop = 0; return er.join('｜'); }, [k, n]);
      T(!e, N + k + ' 第 ' + n + ' 次：' + e);
    }
    await o.end(N);
  }

  /* 突然出現的生物：天上四種（鯨魚、魟魚、錦鯉、水母）、地上三種新驚奇 */
  if (ON('life')) for (const i of VL) {
    const MS = ['fly', 'dive', 'star', 'eat'], KS = ['whale', 'manta', 'koi', 'jelly']; let k = 0;
    for (const K of KS) {
      const M = MS[(i + k++) % 4], sp = ['sea', 'gala', 'cloud', 'moon', 'gard', 'auro'][(i + k) % 6], o = await open(i, '&auto=1&bot=0&fix=sm:' + M + ',sp:' + sp + ',vis:' + K + ',vis2:' + (K === 'koi' ? 'jelly%231' : 'koi%230')), N = o.w + '×' + o.h + ' 天上 ' + K + '（' + M + '）：'; await o.run(200);
      T(await o.until('G.skp&&G.skp.ok', 20) >= 0, N + '畫沒有下載'); await o.ev(() => { G.segs = []; G.foes = []; G.ride('carpet'); G.skyIn('carpet', { n: 1 }); }); T(await o.until('G.sky&&G.sky.lf&&G.sky.lf.length', 5) >= 0, N + '沒有出來');
      let mx = 0, bad = ''; for (let q = 0; q < 6; q++) { await o.run(30); const r = await o.ev(() => { G.e.R.info.autoReset = false; G.e.R.info.reset(); G.draw(.016); const c = G.e.R.info.render.calls; G.e.R.info.autoReset = true; return [c, W1.LIFE.n, !!(G.cur && !G.cur.done)]; }); mx = Math.max(mx, r[0]); } T(mx <= 150, N + '畫 ' + mx + ' 次');
      T(await o.until('G.sky&&' + Q0, 24) >= 0, N + '題目沒有出來 ' + JSON.stringify(await o.st())); await o.run(150); T(await o.ev(() => !G.sky.lf || !G.sky.lf.length), N + '看題目的時候牠們應該走了'); await o.chk(N); await o.solve(N); T(await o.until('!G.sky&&!G.trp&&G.p.st==="play"&&G.p.on', 40) >= 0, N + '降落 ' + JSON.stringify(await o.st())); T(await o.ev(() => W1.LIFE.n === 0 || !!G.sp), N + '離開以後還留在畫面裡 ' + await o.ev(() => W1.LIFE.n)); await o.end(N);
    }
    for (const K of ['whale', 'koi', 'jelly']) {
      const o = await open(i, '&auto=1&bot=0&sup=' + K), N = o.w + '×' + o.h + ' 地上 ' + K + '：'; await o.run(200); const c0 = await o.p.evaluate(K => { const s = G.segs[0]; G.foes = []; G.p.x = s.a + 1; G.p.y = G.O.top(G.p.x); G.p.on = 1; G.p.vx = 0; G.p.vy = 0; G.cam.x = G.p.x; G.cam.y = G.p.y; s.on = 1; G.supGo(K, s); return G.coin; }, K);
      await o.run(75); T(await o.p.evaluate(K => !!G.sp && G.sp.k === K && W1.LIFE.n > 0, K), N + '沒有出來 ' + JSON.stringify(await o.st()));
      if (K === 'koi') { await o.run(200); T(await o.ev(() => G.coin) > c0, N + '碰到錦鯉沒有加星幣'); }
      if (K === 'jelly') { const y = await o.ev(() => { const f = G.sp.S.L.filter(f => !f.off)[0]; if (!f) return 'x'; const t = f.y + f.s * .62; G.p.x = f.x; G.p.y = t + 1; G.p.vy = -2; G.p.on = 0; G.p.st = 'play'; G.cam.x = f.x; window.my = -99; const s0 = G.step; G.step = function (d) { s0.call(G, d); window.my = Math.max(window.my, G.p.y); }; return t; }); await o.run(60); const m = await o.ev(() => window.my); T(y !== 'x' && m > y + 2.6, N + '踩水母沒有彈起來 ' + y + '➜' + m); }
      T(await o.until('!G.sp||G.sp.k!=="' + K + '"', 14) >= 0, N + '沒有結束'); T(await o.ev(() => !G.sp ? W1.LIFE.n === 0 : true), N + '結束以後還留在畫面裡'); await o.end(N);
    }
  }

  /* 英雄機甲（光槍、劍）、星砲：地上變身；打石巨神三種打法；點錯一樣掉進地宮、扣一格血 */
  if (ON('mech')) for (const i of VL) {
    const pre = async o => { await o.ev(() => { ['mecha', 'rifle', 'cannon', 'titan'].forEach(n => W1.prop(n, () => { window['m_' + n] = 1; })); }); await o.p.waitForFunction('window.m_mecha&&window.m_rifle&&window.m_cannon&&window.m_titan', null, { timeout: 60000 }); }, calls = o => o.ev(() => { G.e.R.info.autoReset = false; G.e.R.info.reset(); G.draw(.016); const c = [G.e.R.info.render.calls, G.e.R.info.render.triangles]; G.e.R.info.autoReset = true; return c; });
    const me = o => o.ev(() => { const h = G.hero, m = h.mc, c = o => { while (o) { if (!o.visible) return 0; o = o.parent; } return 1; }, up = (o, r) => { while (o) { if (o === r) return 1; o = o.parent; } return 0; }; return { hv: m ? m.hv : 1, see: m && m.G ? c(m.G) && m.G.visible : 0, body: h.rig.O.every(o => o.visible), hide: h.rig.O.every(o => !o.visible), sw: up(h.J.sw, h.rig.r || h.root) && !up(h.J.sw, m && m.G), gun: m && m.gg ? c(m.gg) : 0, big: h.big || 1, fly: h.mfly || 0, mcn: !!G.mcn, can: G.cnn ? G.cnn.G.visible : false, on: G.cnn ? G.cnn.on : 0, beam: ['gbm', 'cbm'].some(k => G[k] && G[k].o.visible), z: G.p.z || 0 }; });
    { const o = await open(i, '&auto=1&bot=0'), N = o.w + '×' + o.h + ' 地上變身機甲'; await o.run(200); await pre(o); let a, b;
      for (const wp of ['gun', 'sword']) { const M = N + '（' + wp + '）：'; await o.p.evaluate(wp => { const s = G.segs[0]; G.forceM = wp; G.foes = []; G.p.x = s.a + 1; G.p.y = G.O.top(G.p.x); G.p.on = 1; G.p.st = 'play'; G.p.vx = G.p.vy = 0; G.p.safe = [G.p.x, G.p.y]; G.cam.x = G.p.x; G.cam.y = G.p.y; s.on = 1; G.supGo('mech', s); }, wp);
        await o.run(110); a = await me(o); T(a.hv === 0 && a.see && a.hide, M + '沒有變成機甲 ' + JSON.stringify(a)); b = await calls(o); T(b[0] <= 150 && b[1] < 480000, M + '畫太多 ' + b); await o.ev(() => { G.in.r = 1; }); await o.run(40); a = await me(o); T(!!a.gun === (wp === 'gun'), M + '手上的武器不對 ' + JSON.stringify(a)); await o.ev(() => { G.in.jb = .2; G.in.j = 1; }); await o.run(20); await o.ev(() => { G.in.j = 0; G.in.r = 0; }); await o.run(50);
        const n = await o.ev(() => { window.dn = 0; G.p.st = 'play'; return G.dash(G.p.x + 4, G.p.y + 3.4, () => { window.dn = 1; }); }); await o.run(40); T(n && await o.ev(() => window.dn === 1 && G.p.st === 'play'), M + '出招沒有打到 ' + n); T(await o.until('!G.sp', 16) >= 0, M + '沒有結束'); await o.run(60); a = await me(o); T(a.hv === 1 && !a.see && a.body && a.sw && a.big <= 1.01 && !a.beam && !a.mcn, M + '沒有變回主角 ' + JSON.stringify(a)); await o.ev(() => { G.segs[0].on = 0; }); }
      await o.end(N); }
    for (const B of ['mech', 'cannon', 'solo']) {
      const o = await open(i, '&auto=1&bot=0'), wp = B === 'mech' && i % 2 ? 'sword' : 'gun', N = o.w + '×' + o.h + ' 石巨神（' + B + (B === 'mech' ? '、' + wp : '') + '）：'; await o.run(200); await pre(o); const go = () => o.p.evaluate(([B, wp]) => { G.forceB = B; G.forceM = wp; const s = G.st.filter(s => s.bk && !s.done && !s.on)[0]; if (!s) return 0; G.segs = []; G.foes.forEach(f => { f.on = 0; f.G.visible = false; }); G.p.x = s.x - 1; G.p.y = G.O.top(s.x - 1); G.p.on = 1; G.p.st = 'play'; G.p.vx = G.p.vy = 0; G.p.safe = [G.p.x, G.p.y]; G.cam.x = G.p.x; G.cam.y = G.p.y; return 1; }, [B, wp]);
      T(await go(), N + '找不到石巨神'); T(await o.until(Q0, 12) >= 0, N + '題目沒有出來'); await o.run(70); let a = await me(o), b = await calls(o); T(b[0] <= 150 && b[1] < 480000, N + '畫太多 ' + b); T(B === 'mech' ? a.hv === 0 && a.see : a.hv === 1 && a.body, N + '主角的樣子不對 ' + JSON.stringify(a)); T(a.can === (B === 'cannon'), N + '星砲 ' + JSON.stringify(a)); await o.chk(N); await o.solve(N);
      T(await o.until('G.cur===null||G.cur.done', 6) >= 0 && await o.until('G.p.st==="play"&&G.p.on', 10) >= 0, N + '打完以後不能走 ' + JSON.stringify(await o.st())); await o.run(60 * 9); a = await me(o); T(a.hv === 1 && !a.see && a.body && a.sw && !a.can && !a.beam && a.z === 0, N + '打完以後沒有收乾淨 ' + JSON.stringify(a)); await o.end(N);
      if (B !== 'solo') { const o = await open(i, '&auto=1&bot=0'), M = N + '點錯：'; await o.run(200); await pre(o); await o.p.evaluate(([B, wp]) => { G.forceB = B; G.forceM = wp; const s = G.st.filter(s => s.bk && !s.done && !s.on)[0]; G.segs = []; G.foes.forEach(f => { f.on = 0; f.G.visible = false; }); G.p.x = s.x - 1; G.p.y = G.O.top(s.x - 1); G.p.on = 1; G.p.st = 'play'; G.p.safe = [G.p.x, G.p.y]; G.cam.x = G.p.x; G.cam.y = G.p.y; }, [B, wp]); T(await o.until(Q0, 12) >= 0, M + '題目沒有出來'); await o.run(70); await WR(o, M); T(await o.until('G.vk&&' + Q0, 16) >= 0, M + '地宮沒有題目'); a = await me(o); T(a.hv === 1 && !a.see && a.body && !a.can && !a.beam, M + '地宮裡主角的樣子不對 ' + JSON.stringify(a)); await o.chk(M + '地宮：'); await o.end(M); }
    }
  }

  /* 操作的秒懂動畫 */
  if (ON('how')) for (const i of VL) {
    const [w, h] = VPS[i], N = '操作動畫 ' + w + '×' + h + ' ', cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await cx.newPage(), er = []; p.on('pageerror', e => er.push(e.message)); p.on('response', r => { if (r.status() >= 400) er.push('讀不到 ' + r.url().split('/').slice(-3).join('/')); });
    const open = async () => { await p.goto(base + '?man=1&dpr=.4&q=1&g=' + GR(i)); await p.waitForFunction('window.ready', null, { timeout: 120000 }); await p.waitForTimeout(850); }, hit = async q => { const r = await p.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, q); if (!r) return T(0, N + '找不到 ' + q); await p.touchscreen.tap(r[0], r[1]); await p.waitForTimeout(100); };
    /* 走 sec 秒：每一格記下「說明第幾步、手指在哪裡、有沒有真的按」*/
    const play = (sec, stop) => p.evaluate(async ([sec, stop]) => {
      const G = window.G, L = { cap: [], bad: [], tap: 0, over: [] }, box = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, tip = d => { const m = /translate3d\(([-.\d]+)px,\s*([-.\d]+)px/.exec(d.style.transform); return m && [+m[1] + d.offsetWidth * .404, +m[2] + d.offsetWidth * 1.2647 * .064]; }, inb = (q, r, k) => q && q[0] > r[0] - k && q[0] < r[2] + k && q[1] > r[1] - k && q[1] < r[3] + k; let r0 = 0, j0 = 0, n0 = G.words.length, o0 = null, cur = '';
      const tap0 = G.tap; G.tap = q => { const a = tip(document.querySelectorAll('.hw .hd')[1]), r = box(q.el); L.tap++; if (!G.good(q)) L.bad.push('點錯字 ' + q.w); if (!inb(a, r, 14)) L.bad.push('手指沒有點在字上 ' + q.w + JSON.stringify([a, r])); return tap0.call(G, q); };
      for (let i = 0; i < sec * 60; i++) {
        G.step(1 / 60); G.e.camUp(1 / 60, 0); G.labels(); const R = G._how; if (!R) break; const hd = R.querySelectorAll('.hd'), c = R.querySelector('.cp').textContent, e = document.querySelector('.hwe');
        if (c !== cur) { cur = c; const q = box(R.querySelector('.cp')), pr = box(G.H.r), pj = box(G.H.j), ct = [].map.call(R.querySelectorAll('.ct button'), box); L.cap.push([c, +(i / 60).toFixed(1)]); if (q[0] < pr[2] - 1 || q[2] > pj[0] + 1 || q[0] < 0 || q[2] > innerWidth) L.bad.push('說明蓋到按鈕或超出 ' + c + JSON.stringify([q, pr, pj])); if (R.querySelector('.cp').scrollWidth > R.querySelector('.cp').clientWidth + 1) L.bad.push('說明裝不下 ' + c); ct.forEach(b => { if (b[0] < pr[2] - 1 || b[2] > pj[0] + 1 || b[3] > innerHeight || b[3] - b[1] < 55) L.bad.push('小按鈕太小或蓋到 ' + JSON.stringify(b.map(Math.round))); }); if (parseFloat(getComputedStyle(R.querySelector('.cp')).fontSize) < 34) L.bad.push('說明的字太小'); }
        if (G.in.r && !r0 && !inb(tip(hd[0]), box(G.H.r), 4)) L.bad.push('按 ▶ 的時候手指不在 ▶ 上'); if (G.in.j && !j0 && !inb(tip(hd[1]), box(G.H.j), 4)) L.bad.push('按跳的時候手指不在跳上'); r0 = G.in.r; j0 = G.in.j;
        G.words.forEach(q => { if (q.on === 1 && G.t > q.t0 + .6) { const a = box(q.el), s = box(R.querySelector('.cp')); if (a[3] > s[1] + 4 && a[2] > s[0] && a[0] < s[2]) L.over.push(q.w); } });
        if (i % 40 === 0) await new Promise(r => setTimeout(r, 0)); if (e) { L.end = +(i / 60).toFixed(1); break; } if (stop && L.cap.length >= stop) break;
      }
      G.tap = tap0; L.x = G.p.x; L.hold = G.hold; return L;
    }, [sec, stop || 0]);
    await open(); await hit('.w1m .go'); T(await p.evaluate(() => !!G._how && !document.querySelector('.hw .kp')), N + '第一次：先演動畫，而且沒有跳過'); const G0 = await p.evaluate(() => [G.p.x, G.in.r]);
    await p.touchscreen.tap(w * .2, h - 60); T(await p.evaluate(() => !G.in.r && !G.in.l && !G.in.j), N + '演動畫的時候，自己點按鈕不會亂動');
    let L = await play(4, 2); T(L.cap.length === 2, N + '走到第 2 步 ' + JSON.stringify(L.cap)); await hit('.hw [data-k="p"]'); T(await p.evaluate(() => G.hold === 1 && /繼續/.test(document.querySelector('.hw [data-k="p"]').textContent)), N + '暫停會停住'); await hit('.hw [data-k="p"]'); T(await p.evaluate(() => !G.hold), N + '繼續'); await hit('.hw [data-k="s"]'); T(await p.evaluate(() => G.rate === .6), N + '慢速'); await hit('.hw [data-k="s"]'); T(await p.evaluate(() => G.rate === 1), N + '慢速關掉');
    await hit('.hw [data-k="r"]'); T(await p.evaluate(() => G._how.n === 1 && G.p.x < 2), N + '再播一次 ➜ 從第 1 步開始'); L = await play(26); T(!L.bad.length, N + [...new Set(L.bad)].slice(0, 4).join('｜')); T(!L.over.length, N + '字蓋到說明 ' + [...new Set(L.over)]); T(L.cap.map(q => q[0][0]).join('') === '1223334', N + '步驟順序 ' + JSON.stringify(L.cap)); T(L.tap === 4, N + '點了 ' + L.tap + ' 個字'); T(L.end > 14 && L.end < 25, N + '演了 ' + L.end + ' 秒'); T(L.x > 101, N + '真的跑過橋 ' + L.x);
    const eb = await p.evaluate(() => [].map.call(document.querySelectorAll('.hwe button,.hwe p,.hwe h2'), x => { const r = x.getBoundingClientRect(); return [x.textContent, r.left, r.top, r.right, r.bottom]; })); T(eb.length === 4 && eb.every(r => r[1] >= 0 && r[2] >= 0 && r[3] <= w && r[4] <= h), N + '「換你了」超出畫面 ' + JSON.stringify(eb));
    await hit('.hwe .pk'); T(await p.evaluate(() => G._how && G._how.n === 1 && !document.querySelector('.hwe')), N + '再看一次'); L = await play(26); T(!L.bad.length && L.tap === 4 && L.end > 0, N + '第二遍也一樣 ' + JSON.stringify(L.bad.slice(0, 3))); await hit('.hwe .go');
    await p.evaluate(async () => { for (let k = 0; k < 260; k++) { G.step(1 / 60); if (k % 40 === 0) await new Promise(r => setTimeout(r, 0)); } }); const s = await p.evaluate(() => ({ st: G.p.st, x: G.p.x, ok: G.stat.ok, coin: G.coin, how: !!G._how, q: !!G.demoQ, r: G.rate, in: G.in.r + G.in.j + G.in.l, pl: G.plats.length, f: G.foes.length, sq: !!G.H.sq, vis: G.H.pad.style.display + G.H.pz.style.display })); T(s.st === 'play' && s.x < 2 && !s.ok && !s.coin && !s.how && !s.q && s.r === 1 && !s.in && s.pl >= 1 && !s.sq && s.vis === '', N + '看完開始玩，全部從頭 ' + JSON.stringify(s));
    /* 第二次打開：可以跳過；封面的〔怎麼玩〕*/
    if (i < 2) { await open(); await hit('.w1m .go'); T(await p.evaluate(() => !!document.querySelector('.hw .kp')), N + '第二次有跳過'); await play(1); const kp = await p.evaluate(() => { const r = document.querySelector('.hw .kp').getBoundingClientRect(); return [r.width, r.height, r.right, r.top]; }); T(kp[0] >= 56 && kp[1] >= 56 && kp[2] <= w && kp[3] >= 0, N + '跳過的大小 ' + kp); await hit('.hw .kp'); T(await p.evaluate(() => !G._how), N + '按跳過就開始'); await open(); await hit('.w1m .hq'); T(await p.evaluate(() => !!G._how), N + '封面的怎麼玩'); }
    T(!er.length, N + '網頁有錯：' + er.slice(0, 3).join('｜')); await cx.close();
  }
  /* 空翻翻到一半時間到、翻到一半按「從頭開始」➜ 首頁、再開始，主角都要站好 */
  if (ON('up')) for (const ju of [.38, .30, .21, .12, .04]) {
    const o = await open(VL[0], ''), r = await o.p.evaluate(async ju => { const G = window.G, V = THREE.Vector3, st = async n => { for (let i = 0; i < n; i++) { G.step(1 / 60); if (i % 40 === 0) await new Promise(r => setTimeout(r, 0)); } }, up = w => { const B = G.hero.rig.B, y = k => new V().setFromMatrixPosition(B[k].matrixWorld).y, hd = y('head'), hp = y('hips'), ft = Math.min(y('ftL'), y('ftR')), gr = G.ground(G.p.x, G.p.y + .3, .5); return [w, +(hd - hp).toFixed(2), +(hp - ft).toFixed(2), gr ? +(ft - gr.y).toFixed(2) : 9]; }, out = [];
      document.querySelector('.w1m .go').click(); await st(240); const fly = (x, y) => { const p = G.p; p.st = 'play'; p.x = x; p.y = G.O.top(x) + y; p.on = 0; p.vy = 1; p.vx = 7; p.ju = ju; p.sl = 0; G.step(1 / 60); };
      fly(7, 3); const mid = up('翻到一半'); G.onPause(); document.querySelector('.w1p .pk').click(); await st(40); out.push(up('翻到一半按從頭開始 ➜ 首頁')); document.querySelector('.w1m .go').click(); await st(260); out.push(up('再開始'));
      fly(7, 2.6); G.left = .02; let n = 0; while (!document.querySelector('.w1e') && n++ < 1500) await st(1); const c = document.querySelector('.w1e'); if (!c) return { mid, out, no: 1 }; await st(60); out.push(up('結束頁')); const pk = c.querySelector('.ft .pk'); pk.click(); await st(40); out.push(up('回到首頁')); document.querySelector('.w1m .go').click(); await st(260); out.push(up('再玩一次')); return { mid, out }; }, ju);
    T(!r.no, '翻到一半時間到：沒有出現結束頁（' + ju + '）'); r.out.forEach(q => T(q[1] > .35 && q[2] > (/結束/.test(q[0]) ? .28 : .5) && Math.abs(q[3]) < .35, '空翻剩 ' + ju + ' 秒：' + q[0] + '，主角沒有站好 頭比腰高 ' + q[1] + '、腰比腳高 ' + q[2] + '、腳離地 ' + q[3])); if (process.env.SHOW) console.log(ju, JSON.stringify(r)); await o.end('站好（' + ju + '）：');
  }

  /* 結束頁 */
  if (ON('end')) for (const i of VL) {
    const o = await open(i, '&auto=1', 'say'), N = o.w + '×' + o.h + ' 結束頁：'; await o.run(200);
    const en = await o.ev(() => { const sn = {}, B = [].concat.apply([], Object.keys(W1BANK[G.o.g]).map(k => W1BANK[G.o.g][k])).filter(q => q && q.t && !sn[q.en] && (sn[q.en] = 1)).sort((a, b) => b.t.length - a.t.length); G.coin = 126; G.stat.sen = []; for (let k = 0; k < 5; k++) { const q = B[k], bad = k < 3; G.stat.sen.push({ en: q.en, z: q.z, t: q.t, q, miss: bad ? 2 : 0, wr: bad ? [[k % q.t.length, q.d[0] || 'is']] : [] }); } G.left = .02; return G.stat.sen.slice(0, 3).map(q => q.en); });
    let n = 0; while (!(await o.ev(() => !!document.querySelector('.w1e'))) && n++ < 40) await o.run(30); const d = await o.ev(() => { const m = document.querySelector('.w1e'); if (!m) return null; return { h: m.querySelector('h2').textContent, cd: [].map.call(m.querySelectorAll('.cd'), c => { const r = c.getBoundingClientRect(); return { r: [r.left, r.top, r.right, r.bottom], t: [].map.call(c.querySelectorAll('.t b'), x => x.textContent).join(' '), z: [].map.call(c.querySelectorAll('.k u'), x => parseFloat(getComputedStyle(x).fontSize)), bd: c.querySelectorAll('.t.bd').length, ov: c.scrollWidth > c.clientWidth + 1 }; }), go: (r => [r.left, r.top, r.right, r.bottom])(m.querySelector('.ft .go').getBoundingClientRect()), lk: m.querySelector('.ft .go').classList.contains('lk') }; });
    if (!d) { T(0, N + '時間到沒有出現'); await o.end(N); continue; } T(d.cd.length === 3 && /3/.test(d.h), N + '列出 3 句 ' + d.cd.length + ' ' + d.h); T(d.lk, N + '一開始是鎖住的'); d.cd.forEach((c, k) => { T(c.r[0] >= 0 && c.r[2] <= o.w && !c.ov, N + '句子超出畫面 ' + c.t); T(c.bd === 1, N + '點錯的那一格有標出來 ' + c.bd); T(Math.min(...c.z) >= 18, N + '中文太小 ' + Math.min(...c.z)); }); T(d.go[0] >= 0 && d.go[2] <= o.w && d.go[3] <= o.h && d.go[3] - d.go[1] >= 56, N + '按鈕 ' + d.go.map(Math.round));
    await o.p.mouse.click((d.go[0] + d.go[2]) / 2, (d.go[1] + d.go[3]) / 2); T(await o.ev(() => !!document.querySelector('.w1e')), N + '沒聽完按不過去'); const un = await o.p.waitForFunction(() => !document.querySelector('.w1e .go.lk'), null, { timeout: 90000 }).then(() => 1, () => 0); T(un, N + '聽完 3 句 ✕ 2 次會解鎖'); T(await o.ev(() => document.querySelectorAll('.w1e .dt i.f').length === 6), N + '六顆燈都亮了');
    await o.ev(() => document.querySelector('.w1e .go').click()); await o.p.waitForTimeout(150); await o.run(200); const re = await o.ev(() => { const a = []; for (let k = 0; k < 3; k++) { const q = G.nextQ ? G.nextQ() : null; a.push(q && q.en); } return { a, ls: localStorage['w1_re_' + (G.o.set || G.o.g)] }; }); T(en.every(e => (re.ls || '').indexOf(JSON.stringify(e).slice(1, -1)) >= 0), N + '下一局先出：沒有存到 ' + re.ls); T(await o.ev(() => !document.querySelector('.w1e') && G.p.st === 'play'), N + '再玩一次會開始'); await o.end(N);
  }

  /* 路的排法、圖、抽籤 */
  if (ON('gen')) {
    const o = await open(0, '&auto=1'), r = await o.ev(() => { const W = W1, out = [], bd = (z, s) => { if (out.length < 40) out.push(z.seed + ' ' + z.kd + ' ' + (z.pic || '第一段') + '：' + s); };
      for (let i = 0; i < 400; i++) { const z = W.gen(i * 7919 + 13, i % 5 ? W.SKYL[i % W.SKYL.length] : null), I = z.isles, H = I.map(o => W.prof(o.y)), pf = []; I.forEach((o, k) => { if (k && o.x0 <= I[k - 1].x1) bd(z, '島疊在一起'); pf.push([o.x0, o.x1, H[k](o.x0), 'I']); }); z.plats.forEach(q => { const w = q[2] / 2; pf.push([q[0] - w, q[0] + w, q[1], 'P']); }); pf.sort((a, b) => a[0] - b[0]);
        I.forEach((o, k) => { if (!k) return; const a = I[k - 1], L = pf.filter(q => q[3] === 'P' && q[0] > a.x1 - 1 && q[1] < o.x0 + 1), s = z.sta.filter(q => q.gap && Math.abs(q.gap[0] - a.x1 - .6) < .7)[0]; if (s) { if (Math.abs(s.gap[1] - o.x0 + .6) > .7) bd(z, '橋跟島對不起來'); if (L.length) bd(z, '橋上面有平台'); if (Math.abs(H[k - 1](a.x1) - .05 - s.gap[2]) > .12 || Math.abs(H[k](o.x0) - .05 - s.gap[3]) > .12) bd(z, '橋的高度跟島不一樣'); return; } let x = a.x1, y = H[k - 1](a.x1); [...L, [o.x0, o.x0 + 9, H[k](o.x0), 'I']].forEach(q => { const g = q[0] - x, up = q[2] - y; if (g > 3.4) bd(z, '空隙太寬 ' + g.toFixed(2)); if (up > 2.3) bd(z, '太高 ' + up.toFixed(2)); if (g > 2.6 && up > 1.3) bd(z, '又寬又高'); x = q[1]; y = q[2]; }); });
        if (!z.sta.length) bd(z, '沒有排句子的地方'); if (z.gate < I[I.length - 1].x0 + 8) bd(z, '大門太近'); z.seg.forEach(q => { z.sta.forEach(s => { if (q[0] < s.x + 3 && q[1] > s.x - 3) bd(z, '驚奇碰到排句子'); }); }); z.foes.forEach(f => { z.sta.forEach(s => { if (f[3] > s.x - 4 && f[2] < s.gap[1]) bd(z, '小怪在排句子的地方'); }); if (I.findIndex(o => f[2] >= o.x0 && f[3] <= o.x1) < 0) bd(z, '小怪沒有地板'); }); z.hid.forEach(h => { if (!pf.some(q => h[0] > q[0] && h[0] < q[1])) bd(z, '寶箱沒有地板'); }); z.coins.forEach(c => { z.sta.forEach(s => { if (c[0] + (c[2] - 1) * c[3] > s.gap[0] && c[0] < s.gap[1]) bd(z, '星輪在斷橋上'); }); }); }
      /* 抽籤：全部輪完一次以前不會重複；接起來的地方也不會連續兩次一樣 */
      const L = ['a', 'b', 'c', 'd', 'e'], g = []; const tk = 'tst' + Date.now(); for (let i = 0; i < 50; i++) g.push(W.bag(tk, L)); for (let i = 0; i < 50; i += 5) if (new Set(g.slice(i, i + 5)).size !== 5) out.push('抽籤：一輪以內重複 ' + g.slice(i, i + 5)); for (let i = 1; i < 50; i++) if (g[i] === g[i - 1]) out.push('抽籤：連續兩次一樣');
      return { out, L: W.SKYL, P: Object.keys(W.SKYP), G: Object.keys(W.GP), C: Object.keys(W.SKYC) }; });
    T(!r.out.length, '路的排法 ' + r.out.slice(0, 6).join('｜')); T(r.L.length >= 21, '奇幻的地方只有 ' + r.L.length); r.L.forEach(n => { T(r.P.includes(n) && r.G.includes(n) && r.C.includes(n), n + ' 少了設定'); 'd012'.split('').forEach(k => T(fs.existsSync(path.join(__dirname, '../../world1/sky/sk_' + n + '_' + k + '.webp')), n + ' 少了圖 ' + k)); }); ['i', 'g', 'd'].forEach(k => T(fs.existsSync(path.join(__dirname, '../../world1/sky/vt_' + k + '.webp')), '地宮少了圖 ' + k)); await o.end('路的排法：');
  }

  /* 電腦自己玩一整局 */
  if (ON('bot')) for (const g of (process.env.BOT ? process.env.BOT.split(',').map(Number) : [3, 4])) {
    process.env.G = String(g); const o = await open(0, '&auto=1'); process.env.G = ''; const N = '自動玩（' + g + ' 年級）：', r = await o.p.evaluate(async () => {
      const G = window.G, out = { zone: [], sky: [], M: [], rd: [], stuck: 0, c: 0, t: 0, miss: 0 }; let T = 0, last = '', lx = 0, sk = 0, okn = 0; G.bot = 1; G.e.R.info.autoReset = false;
      while (T < 400 && !document.querySelector('.w1e')) {
        for (let k = 0; k < 15; k++) { if (G.cur && !G.cur.done && G.p.st === 'play' && !G._wr && G.words.length && G.words.every(q => G.t > q.t0 + .5)) { G._wr = G.cur; if (Math.random() < .2) { const q = G.words.filter(q => q.on === 1 && !G.good(q))[0]; if (q) { out.miss++; G.tap(q); } } } if (G._wr && G._wr !== G.cur) G._wr = null; G.step(1 / 60); T += 1 / 60; }
        if (G.zone !== last && !G.sky && !G.vk && !G.trp) { last = G.zone; const z = G.O.z; if (z) out.zone.push((z.pic || '第一段') + ' ' + z.kd); } if (G.sky && G.sky !== out._s) { out._s = G.sky; out.sky.push(G.sky.n); out.M.push(G.sky.M); } if (G.rd && G.rd.k !== out._r) { out._r = G.rd.k; out.rd.push(G.rd.k); }
        if (Math.abs(G.p.x - lx) > .3 || G.stat.ok !== okn) { lx = G.p.x; okn = G.stat.ok; sk = 0; } else if ((sk += .25) > 25) { out.stuck = JSON.stringify({ T: Math.round(T), st: G.p.st, x: G.p.x, y: G.p.y, sky: G.sky && G.sky.n, vk: !!G.vk, trp: G.trp, w: G.words.map(q => q.w + q.on) }); break; }
        if (Math.random() < .25) { G.e.R.info.reset(); G.draw(.016); const q = G.e.R.info.render; if (q.calls > out.c) out.c = q.calls; if (q.triangles > out.t) { out.t = q.triangles; out.tw = (G.sky ? '飛 ' + G.sky.n : G.vk ? '地宮' : G.trp ? '路上' : '地面 ' + (G.O.z || {}).pic) + ' x' + Math.round(G.p.x) + (G.boss ? ' 怪獸' : ''); } } await new Promise(r => setTimeout(r, 0));
      } delete out._s; delete out._r; out.T = Math.round(T); out.ok = G.stat.ok; out.sen = G.stat.sen.length; out.end = !!document.querySelector('.w1e'); return out; });
    console.log(N, JSON.stringify(r)); T(!r.stuck, N + '卡住 ' + r.stuck); T(r.end, N + '時間到沒有結束頁'); T(r.sen >= 10, N + '5 分鐘只排了 ' + r.sen + ' 句'); T(r.c <= 150, N + '一個畫面畫 ' + r.c + ' 次'); T(new Set(r.sky).size === r.sky.length, N + '同一局去了同一個地方兩次 ' + r.sky); T(new Set(r.zone).size === r.zone.length, N + '同一局有一樣的路 ' + r.zone); await o.end(N);
  }
  await b.close(); sv.close(); console.log((bad.length ? '❌' : '✅') + ' World One：' + (ok + bad.length) + ' 項，' + bad.length + ' 個失敗'); process.exit(bad.length ? 1 : 0);
})();
