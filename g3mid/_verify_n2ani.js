/* g3mid/_verify_n2ani.js — 2026-12-25 第一百五十次：🎬 期末〔新版〕每一大題的示範動畫（_n2ani.js）。只印失敗項和一行總結。
 *   FIN2P=通關密語 node g3mid/_verify_n2ani.js        （通關密語只從環境變數拿，不寫進 repo）
 *   可以只量一部分：G=3｜4、PART=a（每一部、每一步）｜b（真的玩一次）｜c（真的放聲音，正常速度）、VPI=0～2（1024×768、820×1180、1920×1080）、ONLY=A,C、S=0（完整）｜1（短的）、SIZE=1（印最小的字）
 * 量測印出來的只有「哪一部、第幾步、什麼問題」，不印示範題的內容（那是加密的）。
 * 不連真的 Firebase、不連真的成績系統。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), E = [], P = process.env.FIN2P || ''; let n = 0, HTTP = '';
if (!P) { console.log('（沒有給 FIN2P：不能量）'); process.exit(0); }
const PART = process.env.PART || 'abc', GS = process.env.G ? [process.env.G] : ['3', '4'], VPS = [[1024, 768], [820, 1180], [1920, 1080]].filter((v, i) => process.env.VPI == null || +process.env.VPI === i);
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : 'ABCDEFGH'.split(''), SS = process.env.S != null ? [+process.env.S] : [0, 1], SPD = .3;
global.window = {}; eval(fs.readFileSync(path.join(__dirname, 'fin2enc.js'), 'utf8')); eval(fs.readFileSync(path.join(__dirname, 'fin2enc4.js'), 'utf8'));
const BK = {}; let KEY = '';
for (const [g, F] of [['3', window.FIN2E], ['4', window.FIN2E4]]) { const k = crypto.pbkdf2Sync(P.trim(), Buffer.from(F.s, 'base64'), F.n, 32, 'sha256'), d = Buffer.from(F.d, 'base64'), dc = crypto.createDecipheriv('aes-256-gcm', k, Buffer.from(F.iv, 'base64')); dc.setAuthTag(d.slice(-16)); BK[g] = JSON.parse(Buffer.concat([dc.update(d.slice(0, -16)), dc.final()]).toString('utf8')); KEY = k.toString('base64'); }
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(res => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (/\/_[^/]*$/.test(u)) { r.writeHead(404); r.end(); return; } fs.readFile(path.join(ROOT, u), (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(u)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; res(s); }); }); }
async function mk(br, vp, o) { const c = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await c.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想連真的：' + r.request().url().slice(0, 40)); r.abort(); });
  await c.addInitScript(a => { localStorage.setItem('f2key', a.k); Object.assign(window, { __NOGO: 1, __NOW3: 1, __NOUNLOCK: 1, __NOTUT: 1 }, a.o); ['SCORE_URL', 'LIVE_DB'].forEach(x => Object.defineProperty(window, x, { get: () => '', set: () => {}, configurable: true })); }, { k: KEY, o }); return c; }

/* ── 每一步都看：字幕、題目有沒有超出框、字多大、每一個英文字下面有沒有中文、手指有沒有在畫面裡 ── */
const SMP = () => { const E9 = window.__E9 = {}, SZ = window.__SZ = { en: 999, zh: 999, cap: 999 }; let lk = -1, lt = 0;
  const R = x => x.getBoundingClientRect(), em = el => { const p = document.createElement('i'); p.style.cssText = 'position:absolute;width:1em;height:1em;padding:0;margin:0;border:0;visibility:hidden;animation:none;font-size:1em'; el.appendChild(p); const h = R(p).height; p.remove(); return h; };
  const vis = x => { const r = R(x); return r.width > 1 && r.height > 1 && getComputedStyle(x).visibility !== 'hidden'; };
  setInterval(() => { const S = window.N2AN && N2AN.S(); if (!S || S.z.style.visibility === 'hidden') return; const add = (k, m) => { if (!E9[k]) E9[k] = '第 ' + (S.k + 1) + ' 步 ' + m; }, W = innerWidth, H = innerHeight;
    if (S.k !== lk) { lk = S.k; lt = Date.now(); return; } if (Date.now() - lt < 200) return;
    const c = S.c, cap = !c.classList.contains('mt'), fr = R(S.s), dOn = S.d.classList.contains('on'), F = R(S.w.querySelector('.aqF')), T = R(S.w.querySelector('.aqT'));
    if (cap) { const cr = R(c); [...c.children].forEach(x => { const q = R(x); if (q.left < cr.left + 4 || q.right > cr.right - 4 || q.top < cr.top + 1 || q.bottom > cr.bottom - 1) add('cap', '字幕超出框'); }); SZ.cap = Math.min(SZ.cap, parseFloat(getComputedStyle(c).fontSize)); const L = new Set([...c.children].map(x => Math.round(R(x).top))); if (L.size > 2) add('cap3', '字幕超過兩行'); }
    if (/[舌唇牙嘴喉]|吹氣|震動/.test(c.textContent + (dOn ? S.d.textContent : '') + S.p.textContent)) add('mo', '有嘴型的句子');
    if (/null|undefined|NaN/.test(S.w.textContent)) add('nul', '出現 null');
    if (fr.height < H * .3) add('fr', '示範框太矮 ' + Math.round(fr.height));
    if (F.bottom > H + 1 || F.left < -1 || F.right > W + 1) add('btn', '下面的按鈕超出畫面'); if (T.right > W + 1 || T.top < -1) add('top', '最上面一排超出畫面');
    S.w.querySelectorAll('.aqF button').forEach(b => { const r = R(b); if (r.height < 54) add('bh', '按鈕太矮 ' + Math.round(r.height)); });
    if (!S.done && !S.go.disabled) add('go', '還沒看完就可以按開始');
    if (!dOn) { const q = R(S.st); if (q.left < fr.left - 2 || q.right > fr.right + 2 || q.top < fr.top - 2 || q.bottom > fr.bottom + 2) add('fit', '題目超出示範框 ' + [q.left - fr.left, q.top - fr.top, fr.right - q.right, fr.bottom - q.bottom].map(Math.round).join(',')); }
    else S.d.querySelectorAll(':scope>*').forEach(x => { const q = R(x), m = x.classList.contains('on') ? 12 : 3; if (q.left < fr.left - m || q.right > fr.right + m || q.top < fr.top - m || q.bottom > fr.bottom + m) add('dfit', '卡片超出框'); });
    S.p.querySelectorAll('.aql,.aqr').forEach(x => { const q = R(x); if (q.left < -1 || q.right > W + 1 || q.bottom > F.top + 2 || q.top < fr.bottom - 2) add('pfit', '下面那一條放不下 ' + Math.round(F.top - q.bottom)); });
    if (S.hx != null && S.h.style.display !== 'none' && S.h.classList.contains('dn') && (S.hx < fr.left || S.hx > fr.right || S.hy < fr.top || S.hy > fr.bottom)) add('hand', '手指按在框的外面');
    if (window.__lk2 === S.k) return; window.__lk2 = S.k;   /* 量字的大小：一步量一次 */
    const box = dOn ? S.d : S.st; box.querySelectorAll('.n2w').forEach(w => { if (!vis(w)) return; const b = w.querySelector('b'), i = w.querySelector('i'); if (b) SZ.en = Math.min(SZ.en, em(b)); if (i && i.textContent.trim()) SZ.zh = Math.min(SZ.zh, em(i)); });
    S.w.querySelectorAll('.aqst .n2w,.aqP .n2w,.aqD.on .n2w').forEach(w => { if (!vis(w)) return; const b = w.querySelector('b'), i = w.querySelector('i'), t = b ? b.textContent.replace(/[^A-Za-z]/g, '') : ''; if (t && (!i || !i.textContent.trim()) && !/^(to)$/i.test(t)) add('zh', '有英文字下面沒有中文'); });
  }, 60); };

async function partA(br) { const jobs = []; for (const g of GS) for (const vp of VPS) for (const s of ONLY) for (const sh of SS) jobs.push([g, vp, s, sh]); const size = {}; let ix = 0;
  const run = async () => { while (ix < jobs.length) { const [g, vp, s, sh] = jobs[ix++], id = BK[g].NL ? BK[g].NL[s] && BK[g].NL[s].id : { A: 'na', B: 'gs', C: 'nc', D: 'nd', E: 'ne', F: 'nf', G: 'ng', H: 'nh' }[s], tag = (g === '4' ? '四' : '三') + s + (sh ? ' 短' : '') + ' ' + vp.join('×') + ' ';
    if (!id || !BK[g].AN || !BK[g].AN.S[id]) { ok(false, tag + '沒有示範動畫'); continue; } const D = BK[g].AN.S[id], N = D.L.filter(x => sh ? !x.f : !x.s).length;
    const c = await mk(br, vp, { __N2SPD: SPD, __N2MUTE: 1 }), p = await c.newPage(); p.on('pageerror', e => E.push(tag + 'JS 錯誤：' + e.message.slice(0, 120)));
    try { await p.goto(HTTP + '/g3mid/index.html?f2t=a&an=' + s + (sh ? '&s=1' : '') + (g === '4' ? '&g=4' : '')); await p.evaluate(SMP); await p.waitForFunction(() => window.N2AN && N2AN.S(), null, { timeout: 25000 });
      await p.waitForFunction(() => (window.__N2DONE || []).length, null, { timeout: 60000 }); await p.waitForTimeout(120);
      const r = await p.evaluate(() => { const S = N2AN.S(), b = S.go; return { d: window.__N2DONE[0], e: window.__N2ERR || [], x: window.__E9, z: window.__SZ, snd: Object.keys(window.__N2SND || {}), n: S.L.length, k: S.k, go: b.disabled, t: b.textContent, beat: [...S.b.children].map(x => x.className).join(), h: Math.round(b.getBoundingClientRect().height) }; });
      ok(!r.e.length, tag + '動作找不到東西：' + r.e.length + ' 個 ' + r.e[0]); Object.values(r.x).forEach(m => E.push(tag + m)); n += 14; ok(r.n === N && r.k === N, tag + '步數不對 ' + r.k + '/' + N); ok(!r.go && /看完了/.test(r.t), tag + '看完以後按鈕沒有打開'); ok(r.beat === 'ok,ok,ok', tag + '① ② ③ 沒有全部打勾');
      const sec = r.d[2] / SPD; ok(sec >= (sh ? 12 : 17) && sec <= (sh ? 27 : 36), tag + '秒數不對 ' + sec.toFixed(1)); const miss = r.snd.filter(f => /^\?/.test(f) || !fs.existsSync(path.join(__dirname, f.replace(/^\.\//, '')))); ok(!miss.length, tag + '聲音檔不見 ' + miss.length); ok(r.snd.length > 0, tag + '整部都沒有聲音');
      ok(r.z.cap >= 33, tag + '字幕字太小 ' + r.z.cap); if (r.z.en < 999) ok(r.z.en >= (vp[0] === 1920 ? 26 : 19), tag + '英文太小 ' + r.z.en.toFixed(1)); if (r.z.zh < 999) ok(r.z.zh >= (vp[0] === 1920 ? 17 : 12.5), tag + '中文太小 ' + r.z.zh.toFixed(1)); (size[tag] = [sec.toFixed(1), r.z.cap, r.z.en.toFixed(1), r.z.zh.toFixed(1)]);
      await p.click('.aqGo'); await p.waitForURL(/tfin2\.html/, { timeout: 8000 }).catch(() => {}); ok(/tfin2\.html/.test(p.url()) && /#an$/.test(p.url()) && (g !== '4' || /g=4/.test(p.url())), tag + '看完沒有回到老師專用頁');
    } catch (e) { E.push(tag + '跑不完：' + e.message.split('\n')[0].slice(0, 100)); } await c.close(); } };
  await Promise.all([run(), run(), run()]); if (process.env.SIZE) for (const k in size) console.log(k, '秒、字幕、英文、中文', size[k].join(' ')); }

/* ── 真的玩一次：先演示範 ➜ 看完才有題目 ➜ 作答、計時照常；第 2 次問要不要再看；時間到會關掉 ── */
const ANS = ok => { const q = R.q, id = G.id; let b;
  if (id === 'na') b = [...document.querySelectorAll('.nab')].find(x => (x.dataset.c === q.o[0]) === ok);
  else if (id === 'nc') b = [...document.querySelectorAll('.ncw .gcp')].find(x => (x.dataset.k === q.k) === ok);
  else if (id === 'gs') b = document.querySelector('.gsk.' + (!!q.same === ok ? 'same' : 'diff'));
  if (id === 'nw') b = document.querySelector('.gsk.' + (q.same === ok ? 'same' : 'diff'));
  if (id === 'nr') b = [...document.querySelectorAll('.n4i .gcp')].find(x => (x.dataset.k === q.o[0]) === ok);
  if (id === 'nx') { good(document.querySelector('.wleft')); return id; }
  if (id === 'ny') { for (let k = 0; k < 2; k++) { const w = q.bl[k].slice(1).replace(/ /g, ''); w.split('').forEach(c => { const cur = document.querySelector('.n4z.cur'); if (+cur.dataset.nb !== k) document.querySelector('.n4z[data-nb="' + k + '"]').click(); const t = [...document.querySelectorAll('.n4v:not([disabled])')].find(x => x.textContent === c); t && t.click(); }); } b = document.querySelector('.n2ok'); }
  if (id === 'nd' || id === 'n3') { q.ln.map((x, i) => i).forEach(x => document.querySelector('.n2d .gcp[data-nx="' + x + '"]').click()); b = document.querySelector('.n2ok'); }
  if (id === 'nf') { q.m.split('').forEach((c, i) => { if (c !== '_') return; [...document.querySelectorAll('.n2tk:not([disabled])')].find(x => x.textContent === q.w[i]).click(); }); b = document.querySelector('.n2ok'); }
  if (id === 'ne' || id === 'ng' || id === 'nh') { const nz = t => String(t).replace(/’/g, "'").replace(/\s+/g, ''); b = [...document.querySelectorAll('.n2k')].find(x => (nz([...x.querySelectorAll('.n2w b,b.n2x')].map(e => e.textContent).join('')) === nz(q.o[0])) === ok); }
  if (!b) return 'no ' + id; b.click(); return id; };
const st = p => p.evaluate(() => { const S = N2AN.S(); return { an: !!S, id: S && S.id, full: S && S.full, k: S && S.k, done: S && !!S.done, ask: !!document.querySelector('.aqW.as'), q: R && R.k, run: TM.run, gid: typeof G !== 'undefined' && G && G.id, end: !document.querySelector('#endv').hidden, same: !!(R && R.q && R.qs[R.k] === R.q), res: R && R.Q ? R.Q.length : 0, okn: R && R.Q ? R.Q.filter(x => x[0]).length : 0 }; });
async function play(p, tag, o) { let seen = [], last = -1, t0 = Date.now(), asked = 0, stall = 0; while (Date.now() - t0 < 170000) { const s = await st(p).catch(() => null); if (!s) { await p.waitForTimeout(100); continue; } if (s.end) return { seen, s, asked };
    if (s.ask) { asked++; if (o.ask === 'wait') { const a = Date.now(); await p.waitForFunction(() => !document.querySelector('.aqW.as'), null, { timeout: 15000 }); ok(Date.now() - a > 300, tag + '選擇的畫面一下就不見了'); } else await p.click(o.ask === 'again' ? '.aqA2' : '.aqA1'); continue; }
    if (s.an) { if (seen[seen.length - 1] !== s.id) { seen.push(s.id); ok(!s.run, tag + s.id + ' 看示範的時候，題目的倒數就開始走了'); if (o.full != null) ok(s.full === o.full, tag + s.id + (o.full ? ' 第一次應該看完整版' : ' 應該看短的')); if (o.ctl && seen.length === 1) await ctl(p, tag); }
      if (s.done) { await p.click('.aqGo'); await p.waitForTimeout(60); const z = await st(p); ok(!z.an && z.same, tag + s.id + ' 看完以後，題目沒有換回真的題目'); } else await p.waitForTimeout(60); continue; }
    const rdy = await p.evaluate(() => R && R.k >= 0 && R.q && !BUSY && !!document.querySelector('#stage button') && !document.querySelector('#okv.on') && !document.querySelector('#fb.on')).catch(() => false);
    if (rdy && s.q !== last) { ok(s.same, tag + '第 ' + (s.q + 1) + ' 題不是抽到的那一題'); const a = await p.evaluate(ANS, true); if (/^no/.test(a)) { E.push(tag + '不會作答 ' + a); return { seen, s, asked }; } last = s.q; stall = 0; }
    else if (++stall > 260) { E.push(tag + '卡住：第 ' + (s.q + 1) + ' 題 ' + s.gid); return { seen, s, asked }; }
    const b = await p.$('#fb.on .fbnx:not([disabled]), #okv.on button:not([disabled])'); if (b) await b.click().catch(() => {}); await p.waitForTimeout(60); } E.push(tag + '170 秒玩不完'); return { seen, s: await st(p), asked }; }
async function ctl(p, tag) { const g = async () => p.evaluate(() => { const S = N2AN.S(); return { k: S.k, c: S.c.textContent, tm: ACTL.tm.length, pz: ACTL.pz, sl: ACTL.slow }; }); await p.waitForFunction(() => N2AN.S() && N2AN.S().k >= 1, null, { timeout: 15000 });
  await p.click('.aqF [data-ac="p"]'); await p.waitForTimeout(100); const a = await g(); await p.waitForTimeout(900); const b = await g(); ok(b.pz && a.k === b.k && a.c === b.c, tag + '〔⏸️ 暫停〕沒有停住'); await p.click('.aqF [data-ac="p"]'); await p.waitForFunction(k => !N2AN.S() || N2AN.S().k > k, b.k, { timeout: 15000 }).catch(() => E.push(tag + '〔▶ 繼續〕沒有接著演'));
  await p.click('.aqF [data-ac="r"]'); await p.waitForTimeout(60); const c = await g(); ok(c.k <= 1, tag + '〔🔁 再播一次〕沒有從頭開始'); await p.click('.aqF [data-ac="s"]'); const d = await g(); ok(d.sl, tag + '〔🐢 慢速〕沒有變慢'); await p.click('.aqF [data-ac="s"]'); }
async function partB(br) { const ALL = { 3: { th: 'c', ids: ['na', 'gs', 'nc', 'nd', 'ne', 'nf'], e: ['ne', 'nf', 'ng', 'nh'] }, 4: { th: 'b', ids: ['n3', 'nw', 'nc', 'nd', 'nx'], e: ['ny', 'ne', 'nr'] } };
  await Promise.all(GS.map(async g => { const A = ALL[g], q = g === '4' ? '&g=4' : '', tag = (g === '4' ? '四年級 ' : '三年級 '), c = await mk(br, [1024, 768], { __N2SPD: .05, __N2MUTE: 1 }); await c.addInitScript(() => { HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); }; });
    const go = async (th, pre) => { const p = await c.newPage(); p.on('pageerror', e => E.push(tag + 'JS 錯誤：' + e.message.slice(0, 120))); await p.goto(HTTP + '/g3mid/index.html?f2t=' + th + q); if (pre) await p.evaluate(pre); await p.waitForSelector('#f2go', { timeout: 25000 }); return p; };
    /* 第 1 次：每一大題都先演完整版 */
    let p = await go(A.th); await p.click('#f2go'); let r = await play(p, tag + '第 1 次 ', { full: true, ctl: 1 }); ok(r.seen.join() === A.ids.join(), tag + '第 1 次應該每一大題各演一部：' + r.seen.join()); ok(r.s.okn === r.s.res && r.s.res >= 24, tag + '全部答對，成績卻是 ' + r.s.okn + '/' + r.s.res); ok(!r.asked, tag + '第 1 次不應該問要不要看'); await p.close();
    /* 看過了 ➜ 同一位學生別的主題同一種大題 ＝ 短的；沒看過的還是完整版 */
    p = await go(A.th); await p.click('#f2go'); await p.waitForFunction(() => N2AN.S(), null, { timeout: 9000 }).catch(() => {}); let s = await st(p); ok(s.an && s.full === false, tag + '看過完整版以後，應該演短的'); await p.close();
    /* 第 2 次：問一次；選「直接開始」＝ 整回都不演 */
    const two = th => p.evaluate(x => { localStorage.setItem('f2n_3' + x + '_0', '1'); localStorage.setItem('f2n_4' + x + '_0', '1'); }, th);
    p = await go(A.th); await two(A.th); await p.click('#f2go'); r = await play(p, tag + '第 2 次（直接開始）', { ask: 'go' }); ok(r.asked === 1 && !r.seen.length, tag + '第 2 次應該只問一次、選直接開始就不演：問 ' + r.asked + ' 次、演 ' + r.seen.length + ' 部'); await p.close();
    p = await go('e'); await two('e'); await p.click('#f2go'); r = await play(p, tag + '第 2 次（再看一次）', { ask: 'again', full: false }); ok(r.asked === 1 && r.seen.length >= 1, tag + '第 2 次選再看一次：問 ' + r.asked + ' 次、演 ' + r.seen.length + ' 部'); await p.close();
    p = await go('a'); await two('a'); await p.evaluate(() => { window.__N2SPD = .5; }); await p.click('#f2go'); await p.waitForSelector('.aqW.as', { timeout: 9000 }); const bx = await p.evaluate(() => [...document.querySelectorAll('.aqAb button')].map(b => { const r = b.getBoundingClientRect(); return [r.height, r.left, r.right, r.bottom]; })); ok(bx.length === 2 && bx.every(b => b[0] >= 100 && b[1] >= 0 && b[2] <= 1024 && b[3] <= 768), tag + '要不要再看：兩顆按鈕不對'); await p.waitForFunction(() => !document.querySelector('.aqW.as') && R && R.k >= 0 && document.querySelector('#stage button'), null, { timeout: 12000 }).catch(() => E.push(tag + '10 秒沒有選，應該直接開始')); await p.close();
    /* ⚡ 快速模式不演 */
    p = await go('a'); await p.evaluate(() => startNX('a', 5)); await p.waitForFunction(() => R && R.k >= 0 && document.querySelector('#stage button'), null, { timeout: 12000 }).catch(() => {}); s = await st(p); ok(!s.an && !s.ask && s.q === 0, tag + '⚡ 快速模式不應該演示範'); await p.close();
    /* 老師按結束、時間到 ＝ 示範關掉 */
    p = await go('a', () => { Object.keys(localStorage).forEach(k => /^f2(an|n)_/.test(k) && localStorage.setItem(k, '')); window.__N2SPD = 1; }); await p.click('#f2go'); await p.waitForFunction(() => N2AN.S(), null, { timeout: 9000 }); await p.evaluate(() => { try { xForce(); } catch (e) { } }); await p.waitForTimeout(150); ok(!(await p.$('.aqW')), tag + '時間到，示範沒有關掉'); await p.close();
    await c.close(); })); }

/* ── 真的放聲音：聲音有在走、唸到哪一個字哪一個字亮、暫停的時候聲音也停 ── */
async function partC(br) { await Promise.all(GS.map(async g => { const tag = (g === '4' ? '四年級' : '三年級') + ' 放聲音 ', c = await mk(br, [1024, 768], {}), p = await c.newPage(); p.on('pageerror', e => E.push(tag + 'JS 錯誤：' + e.message.slice(0, 120)));
  await p.goto(HTTP + '/g3mid/index.html?f2t=a&an=C' + (g === '4' ? '&g=4' : '')); await p.waitForFunction(() => window.N2AN && N2AN.S(), null, { timeout: 25000 });
  await p.evaluate(() => { window.__A9 = { run: 0, w: {}, max: 0 }; setInterval(() => { const S = N2AN.S(); if (!S) return; if (S.au && S.au.currentTime > 0 && !S.au.paused) { __A9.run++; __A9.max = Math.max(__A9.max, S.au.currentTime); } const x = [...S.p.querySelectorAll('.n2w.spk')]; if (x.length > 1) __A9.two = 1; if (x[0]) __A9.w[S.k + '|' + [...S.p.querySelectorAll('.n2w')].indexOf(x[0])] = 1; }, 50); });
  await p.waitForFunction(() => N2AN.S() && N2AN.S().au && N2AN.S().au.currentTime > .3, null, { timeout: 20000 }).catch(() => E.push(tag + '聲音沒有開始播')); await p.click('.aqF [data-ac="p"]'); await p.waitForTimeout(350); const a = await p.evaluate(() => { const S = N2AN.S(); return S.au ? [S.au.paused, S.au.currentTime] : null; }); await p.waitForTimeout(600);
  const b = await p.evaluate(() => { const S = N2AN.S(); return S.au ? [S.au.paused, S.au.currentTime] : null; }); ok(a && b && a[0] && b[0] && Math.abs(a[1] - b[1]) < .02, tag + '按暫停，聲音沒有停'); await p.click('.aqF [data-ac="p"]');
  await p.waitForFunction(() => (window.__N2DONE || []).length, null, { timeout: 70000 }).catch(() => E.push(tag + '70 秒演不完')); const r = await p.evaluate(() => ({ a: __A9, d: (window.__N2DONE || [[0, 0, 0]])[0], e: window.__N2ERR || [] })); ok(r.a.run > 60, tag + '聲音播得太少 ' + r.a.run); ok(Object.keys(r.a.w).length >= 6, tag + '唸到的字沒有一個一個亮 ' + Object.keys(r.a.w).length); ok(!r.a.two, tag + '一次亮兩個字'); ok(r.d[2] > 17 && r.d[2] < 40, tag + '秒數不對 ' + r.d[2]); ok(!r.e.length, tag + r.e[0]); if (process.env.SIZE) console.log(tag, r.d[2], '秒，亮過', Object.keys(r.a.w).length, '個字'); await c.close(); })); }

(async () => { const srv = await serve(), br = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  /* 公開的檔案裡沒有示範題的句子 */
  const pub = fs.readFileSync(path.join(__dirname, '_n2ani.js'), 'utf8') + fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').replace(/’/g, "'"), nt = s => String(s || '').replace(/<[^>]+>/g, '');
  for (const g of GS) { const L = BK[g].AN.S; n++; let k = 0; for (const id in L) L[id].L.forEach(x => { const c = nt(x.c); if (c.length >= 7 && fs.readFileSync(path.join(__dirname, '_n2ani.js'), 'utf8').indexOf(c) >= 0) k++; }); if (k) E.push('公開的 _n2ani.js 裡有示範題的字幕 ' + k + ' 句'); ok(!Object.values(BK[g].ERR || {}).some(x => /[舌唇牙嘴喉]|吹氣|震動/.test(x)), (g === '4' ? '四' : '三') + '年級 答錯頁還有嘴型的句子'); }
  if (/a/.test(PART)) await partA(br); if (/b/.test(PART)) await partB(br); if (/c/.test(PART)) await partC(br);
  await br.close(); srv.close(); [...new Set(E)].forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌ ' + new Set(E).size + ' 項失敗' : '✅ 0 失敗') + '（量了 ' + n + ' 項，PART=' + PART + ' G=' + GS.join() + '）'); process.exit(E.length ? 1 : 0); })();
