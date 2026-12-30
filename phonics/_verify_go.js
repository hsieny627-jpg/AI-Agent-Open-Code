/* node phonics/_verify_go.js [pc ipadL ipadS tv ipadP ipadT ipad10 phone] [live] [data]（不寫 ＝ 全部；SHOT=資料夾 ＝ 存照片）— 🎮 拼字遊戲（go.html）
 * 2026-12-28 照訊息 100 第 2-(4) 點、訊息 121～123 重寫：
 * 每一種螢幕：大廳、拼音的秘密 10 頁（真的點完）、9 種「怎麼玩」示範、4 個遊戲（全對一次：每一種題目都真的用手指點；全錯一次；第 2 次 10 題；第 3 次先出錯的）、時間到、答錯頁開秒懂頁。
 * 量：不超出、不重疊、字夠大（老師的電腦 pc ＝ 1080✕466）、按鈕點得到、點了馬上有反應、沒有「機甲」這種看不懂的字。不連網路、不送成績。 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), { serve } = require('../tools/serve.js'), SH = process.env.SHOT;
const VP = { pc: [1080, 466], ipadL: [1180, 820], ipadS: [1024, 768], tv: [1920, 1080], ipadP: [820, 1180], ipadT: [768, 1024], ipad10: [810, 1080], phone: [390, 844] };
let N = 0; const BAD = {}; let F = 0;
const ok = (c, m) => { N++; if (!c) { F++; const k = m.replace(/\d+/g, '#').slice(0, 90); if (!BAD[k]) { BAD[k] = 1; console.log('❌ ' + m.slice(0, 260)); } } return c; };

/* 量版面（在網頁裡跑）*/
const lay = () => {
  const o = [], W = innerWidth, H = innerHeight, S = [].slice.call(document.querySelectorAll('.scr.on')).pop(), pc = H <= 640 && W > H, ph = W < 500, sc = S && getComputedStyle(S).overflowY === 'auto' && S.scrollHeight > H + 2;
  const vis = e => { const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; for (let q = e; q && q !== document.body; q = q.parentElement) { const c = getComputedStyle(q); if (c.visibility === 'hidden' || c.display === 'none' || +c.opacity < .05) return false; } return true; };
  const nm = e => (e.id || e.className || e.tagName) + '「' + e.textContent.trim().slice(0, 10) + '」';
  [].forEach.call(S.querySelectorAll('*'), e => {
    if (e.closest('svg,.wpz,#scbar') || e.id === 'pop' || e.classList.contains('hd') || !vis(e)) return; const r = e.getBoundingClientRect();
    if (r.left < -2 || r.right > W + 2) o.push('左右超出 ' + nm(e)); if (!sc && !e.childElementCount && (r.bottom > H + 2 || r.top < -2)) o.push('上下超出 ' + nm(e));
    const t = [].filter.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent).join(''); if (!t) return;
    if (/undefined|null|NaN|\[object|機甲|機器人|合體|出擊|兩台|一台/.test(t)) o.push('怪字 ' + t.slice(0, 20));
    if (e.id === 'cb' || e.tagName === 'U' && e.closest('.yql')) return; /* 切音節動畫的 ①②：正在變大的那一瞬間不算 */ const k = e.offsetHeight ? r.height / e.offsetHeight : 1, fs = parseFloat(getComputedStyle(e).fontSize) * Math.min(1, k), lo = ph ? 9.5 : pc ? 13.5 : 15; if (fs < lo && e.tagName !== 'SUP') o.push('字太小 ' + fs.toFixed(1) + ' ' + nm(e)); });
  [].forEach.call(S.querySelectorAll('button,a'), e => { if (!vis(e) || e.closest('#scbar') || e.classList.contains('wpz')) return; const r = e.getBoundingClientRect(), m = ph ? 24 : pc ? 32 : 43; if (e.tagName === 'BUTTON' && (r.height < m || r.width < m - 2)) o.push('按鈕太小 ' + nm(e) + Math.round(r.width) + '✕' + Math.round(r.height));
    if (e.disabled || sc || r.bottom > H || r.top < 0) return; const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (h && h !== e && !e.contains(h) && !h.contains(e) && !(h.closest && h.closest('.wpz'))) o.push('點不到 ' + nm(e) + ' 被 ' + nm(h) + ' 蓋住'); });
  const T = [].filter.call(S.querySelectorAll('.lt,.op,.sl,#ask,#say,h1,.opx button,.bigw,.cuth,.nxb,#go1.on,.mix button,.cards button,.road,.cmp,.why,.mean,h2,.res div,.tb>div,.mix .out,.cnt,#sp,.bar,#ctl,.hwt b'), e => vis(e) && (e.id === 'sp' || e.textContent.trim()) && !e.closest('#scbar') && !e.classList.contains('drg'));
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { if (T[i].contains(T[j]) || T[j].contains(T[i])) continue; const a = T[i].getBoundingClientRect(), b = T[j].getBoundingClientRect(), x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 6 && y > 6 && x * y > 160) o.push('疊在一起 ' + nm(T[i]) + '＋' + nm(T[j])); }
  if (document.documentElement.scrollWidth > W + 1) o.push('整頁左右捲'); return o.filter((x, i) => o.indexOf(x) === i).slice(0, 6); };
/* 題目頁：要點的字夠大、舞台看得到 */
const big = () => { const W = innerWidth, H = innerHeight, pc = H <= 640 && W > H, ph = W < 500, L = [].slice.call(document.querySelectorAll('#pn .lt>span,#pn .op,#cut .l,#bw span')).filter(e => e.getBoundingClientRect().width > 1).map(e => { const r = e.getBoundingClientRect(); return parseFloat(getComputedStyle(e).fontSize) * Math.min(1, e.offsetHeight ? r.height / e.offsetHeight : 1); }), m = L.length ? Math.min.apply(0, L) : 0, s = document.querySelector('#sp').getBoundingClientRect(), o = []; if (m < (ph ? 15 : pc ? 29 : 32)) o.push('要點的字太小 ' + m.toFixed(1)); if (s.height < (ph ? 90 : 120) || s.width < 200) o.push('上面的舞台太小 ' + Math.round(s.width) + '✕' + Math.round(s.height)); return o; };

async function page(b, v, o) {
  o = o || {}; const cx = await b.newContext({ viewport: { width: VP[v][0], height: VP[v][1] }, hasTouch: v !== 'pc' && v !== 'tv' }), p = await cx.newPage(); p.v = v; p.E = []; p.setDefaultTimeout(12000);
  p.on('pageerror', e => p.E.push(e.message)); p.on('console', m => m.type() === 'error' && !/ERR_FAILED|Failed to load/.test(m.text()) && p.E.push(m.text())); p.on('response', r => { if (r.status() === 404) p.E.push('404 ' + r.url()); });
  await p.route(/script\.google|googleusercontent|firebase|googleapis/, r => r.abort());
  await p.addInitScript(() => { window.__PHFAST = 1; window.__PHREC = []; window.__AU = []; window.__PHNOLOGIN = 1; window.__L3FAST = 1; window.__SCORE_TEST_OFF = 1; });
  p.L = async (n, f) => { await p.waitForTimeout(40); const r = await p.evaluate(f || lay); ok(!r.length, v + ' ' + n + '：' + r.join('；')); if (SH && !f) await p.screenshot({ path: path.join(SH, 'go_' + v + '_' + n.replace(/[^\w一-龥]/g, '_') + '.jpg'), type: 'jpeg', quality: 72 }); };
  p.T = async (x, y) => { if (v !== 'pc' && v !== 'tv') await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
  p.mid = s => p.evaluate(s => { const e = typeof s === 'string' ? document.querySelector(s) : null; if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s); return p; }
const drag = async (p, a, b) => { await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, { steps: 3 }); await p.mouse.move(b[0], b[1], { steps: 3 }); await p.mouse.up(); await p.waitForTimeout(40); };

/* 🎬 拼音的秘密：10 頁真的點完 */
async function secret(p, u) {
  const v = p.v; await p.goto(u + '#secret'); await p.waitForFunction(() => window.GO); const pl = () => p.waitForSelector('#nx.pl', { timeout: 15000, state: 'attached' }), nx = async () => { await p.click('#nx'); await p.waitForTimeout(50); }, op = async (bad, good) => { await p.waitForSelector('#opx button:not([disabled])'); await p.locator('#opx button').nth(bad - 1).click(); await p.waitForTimeout(30); await p.locator('#opx button').nth(good - 1).click(); await p.waitForTimeout(60); };
  await pl(); await p.L('秘密封面'); await nx(); await pl(); await p.L('秘密1'); await nx(); await p.L('秘密2問'); for (let i = 1; i < 5; i++) await p.click('.cards button:nth-child(' + i + ')'); await pl(); await p.L('秘密2'); await nx(); await pl(); await p.L('秘密3'); await nx();
  await p.click('.abc [data-c="b"]'); for (const c of 'aeiou') await p.click('.abc [data-c="' + c + '"]'); await pl(); await p.L('秘密4'); await nx();
  await p.waitForSelector('#opx button'); await p.L('秘密5問'); await op(1, 2); await pl(); await p.L('秘密5'); await nx(); await p.click('#an1').catch(() => {}); await pl(); await p.L('秘密6'); await nx(); await pl(); await p.click('.mix .col.h button:nth-of-type(3)'); await p.L('秘密7'); await nx();
  for (let i = 1; i < 5; i++) await p.click('#c8 button:nth-child(' + i + ')'); await pl(); await p.L('秘密8'); await nx(); await p.waitForSelector('#opx button'); await p.L('秘密9問'); await op(1, 2); await pl(); await p.L('秘密9'); await nx(); await p.waitForSelector('#opx button'); await p.L('秘密10問');
  await op(1, 2); await p.waitForFunction(() => /pig/.test(document.querySelector('#say').textContent)); await op(1, 3); await p.waitForFunction(() => /rabbit/.test(document.querySelector('#say').textContent)); await op(1, 2); await p.waitForSelector('#s2g'); await p.L('秘密10');
  await p.click('#pv'); await p.waitForTimeout(60); ok(await p.evaluate(() => GO.K) === 9, v + ' 上一步'); await p.evaluate(() => GO.step(1)); await p.click('#pz'); const a = await p.evaluate(() => __AU.length); await p.waitForTimeout(400); ok(await p.evaluate(() => __AU.length) - a <= 1, v + ' 暫停會停'); await p.click('#pz'); await pl();
  await p.click('#rp'); ok(!await p.locator('#nx.pl').count(), v + ' 再播一次從頭'); await p.click('#sl'); ok(await p.locator('#sl.on').count() === 1, v + ' 慢速'); await p.click('#sx'); await p.waitForTimeout(80); ok(await p.locator('#hall.on').count() === 1, v + ' 離開回大廳'); }

/* 怎麼玩：9 種示範都看得懂、放得下，按〔▶ 開始〕才開始 */
async function hows(p, u) {
  await p.goto(u + '?h#lab'); await p.waitForSelector('#gg');
  for (const k of ['heart', 'kind', 'clap', 'zy', 'build', 'slash', 'grow', 'aim', 'two']) {
    await p.evaluate(k => { window.__hg = 0; GO.how(k, () => { window.__hg = 1; }); }, k); const S = []; for (let i = 0; i < 9; i++) { await p.waitForTimeout(45); (await p.evaluate(lay)).forEach(x => S.push(x)); } ok(!S.length, p.v + ' 示範 ' + k + '：' + S.filter((x, i) => S.indexOf(x) === i).slice(0, 4).join('；'));
    if (SH) await p.screenshot({ path: path.join(SH, 'go_' + p.v + '_示範_' + k + '.jpg'), type: 'jpeg', quality: 72 });
    ok(await p.evaluate(() => { const b = document.querySelector('#hwb').getBoundingClientRect(), e = document.querySelector('.hwi').getBoundingClientRect(); return e.top >= b.top - 6 && e.bottom <= b.bottom + 6; }), p.v + ' 示範 ' + k + ' 放得下'); await p.click('#hg'); ok(await p.evaluate(() => window.__hg === 1), p.v + ' 示範 ' + k + ' 按開始'); } }

const sig = () => { const q = GO.G && GO.G.cur; return { i: GO.G ? GO.G.i : -1, ty: q && q.ty, hk: GO.G && GO.G.hk, w: q && q.w, lock: GO.G ? GO.G.lock : -1, end: document.querySelector('#end').classList.contains('on'), fb: document.querySelector('#fb').classList.contains('on') }; };
/* 真的用手指點出正確答案：每點一下，馬上（0.15 秒內）要有反應 */
async function finger(p, s) {
  const v = p.v, st = () => p.evaluate(() => document.querySelector('#pn').innerHTML + document.querySelector('#ask').textContent + GO.G.lock), hit = async (xy, n) => { const a = await st(); if (!ok(!!xy, v + ' ' + s.ty + ' 找不到要點的字')) return; await p.T(xy[0], xy[1]); await p.waitForTimeout(110); ok(await st() !== a, v + ' ' + s.ty + ' ' + n + '：點了沒有反應'); };
  if (s.ty === 'heart') { const L = await p.evaluate(() => [].map.call(document.querySelectorAll('#hw [data-k="c"]'), e => { const r = e.getBoundingClientRect(); return [e.getAttribute('data-i'), r.left + r.width / 2, r.top + r.height / 2]; })); const g = {}; for (const x of L) if (!g[x[0]]) { g[x[0]] = 1; await hit([x[1], x[2]], '點母音'); } return; }
  if (s.ty === 'slash') { await hit(await p.evaluate(() => { const c = GO.W[GO.G.cur.w].cut, L = document.querySelectorAll('#cut .l'), a = L[c - 1].getBoundingClientRect(), z = L[c].getBoundingClientRect(); return [(a.right + z.left) / 2, (a.top + a.bottom) / 2]; }), '點中間'); return; }
  if (/^(zy|build|two)$/.test(s.ty)) {
    const O = await p.evaluate(() => { const h = GO.G.cur.hk, u = []; h.S.forEach(s => u.push(h.pool.findIndex((l, j) => l === s.l && u.indexOf(j) < 0))); return u; }), pool = i => p.mid('.pool [data-t="' + i + '"]'), sl = i => p.mid('.sl[data-s="' + i + '"]');
    await hit(await pool(O[1]), '點第 2 個字母'); await hit(await pool(O[0]), '點第 1 個字母'); ok(await p.evaluate(O => GO.G.cur.hk.at[0] === O[1] && GO.G.cur.hk.at[1] === O[0], O), v + ' ' + s.ty + ' 點了照順序放'); await drag(p, await sl(0), await sl(1)); ok(await p.evaluate(O => GO.G.cur.hk.at[0] === O[0] && GO.G.cur.hk.at[1] === O[1], O), v + ' ' + s.ty + ' 兩格可以拖來交換');
    await p.T(...await sl(0)); await p.waitForTimeout(60); ok(await p.evaluate(() => GO.G.cur.hk.at[0] === null), v + ' ' + s.ty + ' 點格子裡的字母 ＝ 拿回來'); await hit(await pool(O[0]), '再點一次'); if (O[2] != null) await hit(await pool(O[2]), '點第 3 個字母');
    const r = await p.evaluate(lay); ok(!r.length, v + ' ' + s.ty + ' 排好了：' + r.join('；')); await hit(await p.mid('#go1'), '按確定'); return; }
  await hit(await p.evaluate(() => { const q = GO.G.cur, w = q.w, L = [].slice.call(document.querySelectorAll('#pn .op')), e = L.filter(b => { const t = b.getAttribute('data-v'); return q.ty === 'aim' ? t === w : q.ty === 'grow' ? t === GOD.GROW[w][2] : +t === parseInt(q.rt, 10); })[0]; if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }), '點答案'); }

async function play(p, u, mode, how, first) {
  const v = p.v, n0 = await p.evaluate(() => __PHREC.length).catch(() => 0); if (first) { await p.goto(u + '#' + mode); await p.waitForFunction(() => window.GO); } else await p.click('#again'); await p.waitForSelector('#gg'); await p.L(mode + how + '開始頁');
  const N0 = await p.evaluate(() => GO.G.seq.length), want = first && /g/.test(mode) ? 25 : 10; ok(N0 === want, v + ' ' + mode + how + ' 題數 ' + N0); await p.click('#gg'); const seen = {}; let last = -1;
  for (let t = 0; t < 1200; t++) {
    const s = await p.evaluate(sig); if (s.end) break;
    if (s.fb) { const k = 'x' + s.hk; if (!seen[k]) { seen[k] = 1; await p.L(mode + '答錯頁' + s.hk); ok(await p.evaluate(() => { const y = document.querySelector('#fb .yes'), m = document.querySelector('#fb .mine'), f = e => parseFloat(getComputedStyle(e.querySelector('b')).fontSize); return getComputedStyle(y).backgroundColor === 'rgb(255, 225, 58)' && f(y) > f(m) * 1.5 && y.offsetWidth * y.offsetHeight > m.offsetWidth * m.offsetHeight && /正確答案/.test(y.textContent) && /你選的/.test(m.textContent); }), v + ' 答錯頁：正確答案要是最大、最亮的黃塊 ' + s.hk);
        await p.waitForSelector('#fn:not([disabled])'); const a = await p.evaluate(() => __AU.length); await p.evaluate(() => { const e = document.querySelector('#fw .lt[data-au]'); if (e) e.click(); }); ok(await p.evaluate(a => !document.querySelector('#fw .lt[data-au]') || __AU.length > a, a), v + ' 答錯頁點字母要有聲音'); } await p.waitForSelector('#fn:not([disabled])'); await p.click('#fn'); await p.waitForTimeout(15); continue; }
    if (s.i === last || s.i < 0 || s.lock) { await p.waitForTimeout(20); continue; } last = s.i;
    if (!seen['q' + s.hk]) { seen['q' + s.hk] = 1; await p.L(mode + '題目' + s.hk); await p.L(mode + '題目' + s.hk, big); } else if (how === '對') { const r = await p.evaluate(lay); ok(!r.length, v + ' ' + mode + ' 第 ' + (s.i + 1) + ' 題 ' + s.hk + ' ' + s.w + '：' + r.join('；')); }
    if (how === '對' && !seen['r' + s.hk]) { seen['r' + s.hk] = 1; await finger(p, s); const g = await p.evaluate(() => [GO.G.ok, GO.G.Q.length]); ok(g[0] === g[1], v + ' ' + mode + ' 用手指點對 ' + s.hk + ' 卻算錯'); } else await p.evaluate(h => { const k = GO.G.cur.hk; h === '錯' ? k.no() : k.ok(); }, how);
    if (how === '對' && !seen['k' + s.hk]) { seen['k' + s.hk] = 1; const d = await p.waitForFunction(i => document.querySelector('#okw') || !GO.G || GO.G.i !== i, s.i).catch(() => null); if (d && await p.locator('#okw').count()) { const r = await p.evaluate(lay); ok(!r.length, v + ' 答對畫面 ' + s.hk + ' ' + s.w + '：' + r.join('；')); if (SH) await p.screenshot({ path: path.join(SH, 'go_' + v + '_' + mode + '答對' + s.hk + '.jpg'), type: 'jpeg', quality: 72 }); } } }
  if (!await p.evaluate(() => document.querySelector('#end').classList.contains('on'))) await p.waitForSelector('#end.on').catch(async () => { throw new Error(mode + how + ' 沒有走到結束頁：' + JSON.stringify(await p.evaluate(sig)) + '｜' + (await p.evaluate(() => document.querySelector('.scr.on:last-of-type') ? [].map.call(document.querySelectorAll('.scr.on'), e => e.id).join(',') + ' ' + document.querySelector('#pn').innerHTML.slice(0, 200) : '')) + '｜' + p.E.slice(0, 2).join('｜')); }); await p.L(mode + how + '結束頁'); const g = await p.evaluate(() => ({ ok: GO.G.ok, n: GO.G.Q.length, rec: __PHREC[__PHREC.length - 1], c: __PHREC.length }));
  ok(g.n === N0 && g.ok === (how === '對' ? N0 : 0), v + ' ' + mode + how + ' ' + g.ok + '／' + g.n); ok(g.rec && g.rec.qs.length === N0 && g.rec.qs.every(q => q.length === 6 && q[5] >= 0) && /^g[34]gm_ph-g[lw][1-4]$/.test(g.rec.set) && /拼字遊戲/.test(g.rec.name) && g.c === n0 + 1 || first && g.c === 1, v + ' 成績 ' + JSON.stringify(g.rec).slice(0, 120));
  if (how === '錯') await p.waitForFunction(() => !document.querySelector('#again').disabled, null, { timeout: 20000 }); }

async function run(b, v, u) {
  const p = await page(b, v); await p.goto(u); await p.waitForFunction(() => window.GO); await p.waitForTimeout(120); await p.L('大廳'); ok(await p.evaluate(() => [].every.call(document.querySelectorAll('.ste h2,.ste button'), e => { const r = document.createRange(); r.selectNodeContents(e); const L = {}; [].forEach.call(r.getClientRects(), q => { if (q.width > 4) L[Math.round(q.top / 14)] = 1; }); return Object.keys(L).length <= (e.tagName === 'H2' ? 2 : 4); })), v + ' 大廳的標題折行');
  await secret(p, u); await hows(p, u); const M = v === 'phone' ? ['lab', 'g3'] : ['lab', 'lab2', 'g3', 'g4'];
  for (const m of M) { await p.goto(u + '?x=' + m + '1#hall'); await p.evaluate(() => { try { Object.keys(localStorage).forEach(k => /^rnd|RND/.test(k) && localStorage.removeItem(k)); } catch (e) {} }); await play(p, u + '?x=' + m, m, '對', 1); await play(p, u, m, '錯', 0); }
  await p.click('#again'); await p.waitForSelector('#gg'); ok(await p.evaluate(() => GO.G.seq.length === 10 && GO.G.seq.filter(q => q.re).length === 5 && GO.G.rn === 3), v + ' 第 3 次先出錯的 5 題');
  /* 不管不動：時間到 ＝ 答錯頁，不會卡 */
  await p.evaluate(() => { GO.G.seq = [{ ty: 'aim', w: 'cat', boss: 0 }, { ty: 'aim', w: 'dog', boss: 0 }]; }); await p.click('#gg'); await p.waitForSelector('#pn .op'); await p.waitForFunction(() => GO.G.clk); await p.evaluate(() => { GO.G.clk.left = 100; }); await p.waitForSelector('#fb.on', { timeout: 5000 }); ok(/時間到/.test(await p.textContent('#fb')), v + ' 時間到的答錯頁'); await p.waitForSelector('#fn:not([disabled])');
  if (await p.locator('#fb .wpz').count()) await p.locator('#fb .wpz').first().click(); else await p.click('#fb .wz'); await p.waitForTimeout(400); ok(await p.locator('#wpop.on').count() === 1, v + ' 答錯頁開秒懂頁');
  const au = await p.evaluate(() => __AU.filter((x, i) => __AU.indexOf(x) === i)), no = au.filter(c => c && !fs.existsSync(path.join(__dirname, 'au', c + '.mp3'))); ok(!no.length, v + ' 沒有聲音檔 ' + no); ok(!p.E.length, v + ' 程式錯誤 ' + p.E.filter((x, i) => p.E.indexOf(x) === i).slice(0, 4).join('｜')); await p.context().close(); }

/* ⚡ 現場任務：等老師 ➜ 開始 ➜ 排行榜 ➜ 時間到送成績 */
async function live(b, u, v) {
  const p = await page(b, v); await p.addInitScript(() => { window.__CR = null; window.__SET = {}; window.__PHLIVE = { poll: (k, ms, cb) => { const t = setInterval(() => cb(window.__CR), 60); return () => clearInterval(t); }, set: (k, v) => { window.__SET[k] = v; }, get: () => Promise.resolve({}) }; }); await p.goto(u + '?live=0304'); await p.waitForFunction(() => window.GO); await p.evaluate(() => { SCID = '30412'; }); await p.waitForTimeout(300); ok(/等老師/.test(await p.textContent('#msg')), v + ' 現場：等老師'); await p.L('現場等');
  await p.evaluate(() => { window.__CR = { on: 1, t: Date.now(), set: 'go', pk: 'g3', d: 600000, left: 600000, fin: 0 }; }); await p.waitForSelector('#gg'); await p.click('#gg'); let last = -1; for (let t = 0; t < 400; t++) { const s = await p.evaluate(sig); if (s.i > 3) break; if (s.i === last || s.i < 0 || s.lock) { await p.waitForTimeout(25); continue; } last = s.i; await p.evaluate(() => GO.G.cur.hk.ok()); }
  await p.waitForTimeout(200); const o = await p.evaluate(() => window.__SET), k = Object.keys(o).filter(x => /rooms\/0304\/crp\//.test(x)); ok(k.length === 1 && o[k[0]].n >= 3 && o[k[0]].s === 100, v + ' 現場：排行榜 ' + JSON.stringify(o).slice(0, 160)); ok(await p.evaluate(() => window.xForce()) === true, v + ' 現場：時間到'); await p.waitForTimeout(100); ok(/時間到/.test(await p.textContent('#msg')) && await p.evaluate(() => __PHREC.length) === 1, v + ' 現場：時間到送成績'); await p.L('現場時間到'); ok(!p.E.length, v + ' 現場錯誤 ' + p.E.slice(0, 3).join('｜')); await p.context().close(); }

function data() {
  const src = fs.readFileSync(path.join(__dirname, 'go.html'), 'utf8'), D = JSON.parse(/window\.GOD=(\{[\s\S]*?\});<\/script>/.exec(src)[1]);
  Object.keys(D.AIM).forEach(w => ok(new Set([w].concat(D.AIM[w])).size === 4 && D.AIM[w].every(x => D.W[x] || D.X[x]), '聽到哪一個字的選項 ' + w)); Object.keys(D.W).forEach(w => { const x = D.W[w]; if (x.syl) ok(x.syl.map(y => ['h', 'c', 'f'].map(k => y[k] ? y[k].l : '').join('')).join('') === w, '拼起來不對 ' + w); ok(x.zh && fs.existsSync(path.join(__dirname, 'au', x.au + '.mp3')), '中文和聲音 ' + w); });
  ['go.js', 'go.src.html'].forEach(f => ok(!/機甲|機器人|合體|出擊/.test(fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')), f + ' 還有「機甲」這種看不懂的字')); ok(!/機甲|機器人|合體|出擊/.test(JSON.stringify(D)), '資料裡還有「機甲」這種字'); }

(async () => {
  const t0 = Date.now(), A = process.argv.slice(2), L = A.filter(x => VP[x]), all = !A.length, sv = await serve(), b = await chromium.launch(), u = sv.url + '/phonics/go.html';
  if (all || A.includes('data')) data();
  for (const v of all ? Object.keys(VP) : L) await run(b, v, u).catch(e => { F++; console.log('❌ ' + v + ' 停住：' + String(e.stack || e).slice(0, 700)); });
  if (all || A.includes('live')) for (const v of ['ipadL', 'pc']) await live(b, u, v).catch(e => { F++; console.log('❌ live 停住：' + String(e.stack || e).slice(0, 500)); });
  await b.close(); sv.close(); console.log((F ? '❌ ' : '✅ ') + '拼字遊戲 ' + (A.join(' ') || '全部') + ' ' + N + ' 項，失敗 ' + F + '（' + Math.round((Date.now() - t0) / 1000) + ' 秒）'); process.exit(F ? 1 : 0); })();
