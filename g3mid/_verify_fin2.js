/* g3mid/_verify_fin2.js — 2026-12-21 第一百四十一次：🏁 三年級 期末〔新版〕主題 ①（素面版）。只印失敗項和一行總結。
 *   ⚠ 分開 平行 跑（一個 約 1 分鐘）：VPI=0、1、2（三種 螢幕，主題 ①）；TH=b、c、d、e VPI=1（主題 ②～⑤：大螢幕 開 ➜ 平板 ➜ 結束 ➜ 錯題 分析）
 *   FIN2P=通關密語 node g3mid/_verify_fin2.js      （通關密語 只 從 環境 變數 拿，不 寫 進 repo；沒給 ＝ 只 量 不用 鑰匙 的 部分）
 *   GR=4 ＝ 四年級（402 班，fin2enc4.js；一樣 TH=a～e、VPI=0～2 分開 跑）
 * 假 Firebase（https://fake.test）、假 成績系統（script.test）；絕對 不 連 真的。用 http://127.0.0.1（WebCrypto 在 file:// 不能 用）。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const { make } = require('../score/_gas_stub.js'), PW = 'pw-verify', URL0 = 'https://script.test/exec';
const P = process.env.FIN2P || '', G4 = process.env.GR === '4', CLS = G4 ? '402' : '304', RM = '0' + CLS, SID = CLS + '01', GSET = G4 ? 'g4gm_g4f-' : 'g3gm_g3f-', GQ = G4 ? '&g=4' : '';
global.window = {}; eval(fs.readFileSync(path.join(__dirname, G4 ? 'fin2enc4.js' : 'fin2enc.js'), 'utf8')); const FE = G4 ? window.FIN2E4 : window.FIN2E;
const KEY = P ? crypto.pbkdf2Sync(P.trim(), Buffer.from(FE.s, 'base64'), FE.n, 32, 'sha256').toString('base64') : '';
let BANK = null; if (KEY) { const d = Buffer.from(FE.d, 'base64'), dc = crypto.createDecipheriv('aes-256-gcm', Buffer.from(KEY, 'base64'), Buffer.from(FE.iv, 'base64')); dc.setAuthTag(d.slice(-16)); BANK = JSON.parse(Buffer.concat([dc.update(d.slice(0, -16)), dc.final()]).toString('utf8')); }
function serve() { return new Promise(ok => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const s = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); /* 第一百四十二次：跟 GitHub Pages 一樣，底線 開頭 的 檔 不 送 */ if (/\/_[^/]*$/.test(decodeURIComponent(q.url.split('?')[0]))) { r.writeHead(404); r.end(); return; } fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; ok(s); }); }); }
const DB = {}; const seg = p => p.replace(/^\/+|\.json$/g, '').split('/').filter(Boolean);
function dget(p) { let o = DB; for (const k of seg(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; }
function dset(p, v, patch) { const S = seg(p); let o = DB; for (let i = 0; i < S.length - 1; i++) { if (typeof o[S[i]] !== 'object' || o[S[i]] === null) o[S[i]] = {}; o = o[S[i]]; } const k = S[S.length - 1];
  if (patch && typeof o[k] === 'object' && o[k]) Object.assign(o[k], v); else if (v === null) delete o[k]; else o[k] = v; }
const CNT = G4 ? [12, 20, 18, 9, 18, 18, 32, 21] : [15, 15, 18, 12, 18, 24, 20, 20], POSTS = [], TH = process.env.TH || 'a', SET = 'f2' + TH, MIXS = G4 ? { a: 'A8B9C8', b: 'A6B6C6D2E5', c: 'A4B4C4D2E3F8', d: 'A2B4C3D2E2F4G5H3', e: 'F8G11H6' }[TH] : { a: 'A8B8C9', b: 'A4B4C5D12', c: 'A2B2C3D6E6F6', d: 'A2B2C3D6E3F3G3H3', e: 'E7F6G6H6' }[TH];
async function ctxOf(br, vp, G) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想 連 真的：' + r.request().url().slice(0, 50)); r.abort(); });
  await ctx.addInitScript(u => { window.__SCNOJIT = 1; window.__NOTUT = 1; window.__NOUNLOCK = 1; window.__NODFXI = 1; window.__NOSNH = 1; window.__NOWB = 1; window.__NOGO = 1; window.__NORVA = 1; window.__NOLIFE = 1; window.__WRVFAST = 1; window.__WAGFAST = 1;
    Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {}, configurable: true });
    HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 30); return Promise.resolve(); }; }, URL0);
  await ctx.route(/fake\.test/, async r => { const u = new URL(r.request().url()), m = r.request().method(); let b = null;
    if (m === 'GET') b = dget(u.pathname); else { const v = m === 'DELETE' ? null : JSON.parse(r.request().postData() || 'null'); dset(u.pathname, v, m === 'PATCH'); b = v; }
    await r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }); });
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); if (r.request().method() === 'POST') POSTS.push(r.request().postData());
    const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q); await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  return ctx; }
async function stuPage(ctx, url, id) { const p = await ctx.newPage(); p.on('pageerror', e => E.push('平板 JS：' + e.message));
  await p.addInitScript(id => { localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id.charAt(0), '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); try { sessionStorage.setItem('lv_intro', id); } catch (e) { } }, id);
  if (process.env.PK5) await p.addInitScript(() => { try { localStorage.a3q = 1; } catch (e) { } window.__VSFAST = 1; window.__VSA3TUT = 0; window.__VSA3SEC = 12; window.__VSA3PICK = 700; window.__VSA3FRZ = 9e8; window.__VSA3SLOW = 9; window.__VSA3MAX = 9e8; window.__A3WAIT = 60000; });
  await p.goto(url); return p; }
/* 答 這一題：ok ＝ 答對／答錯 */
const answer = (p, ok) => p.evaluate(ok => { const q = R.q, id = G.id; let b;
  if (id === 'na') b = [...document.querySelectorAll('.nab')].find(x => (x.dataset.c === q.o[0]) === ok);
  else if (id === 'nc') b = [...document.querySelectorAll('.ncw .gcp')].find(x => (x.dataset.k === q.k) === ok);
  else if (id === 'gs') { const want = q.same ? 'same' : 'diff'; b = [...document.querySelectorAll('#stage button')].find(x => /Same|一樣/.test(x.textContent) && !/Different|不一樣/.test(x.textContent) ? (want === 'same') === ok : /Different|不一樣/.test(x.textContent) ? (want === 'diff') === ok : false); }
  if (id === 'nw') b = document.querySelector('.gsk.' + (q.same === ok ? 'same' : 'diff'));
  if (id === 'nr') b = [...document.querySelectorAll('.n4i .gcp')].find(x => (x.dataset.k === q.o[0]) === ok);
  if (id === 'nx') { b = 1; if (ok) { good(document.querySelector('.wleft')); } else { R.wrote = 'k'; miss('k'); } return id; }
  if (id === 'ny') { q.bl.join('').length; for (let k = 0; k < 2; k++) { const z = document.querySelector('.n4z[data-nb="' + k + '"]'); z.click(); const w = q.bl[k].slice(1).replace(/ /g, ''); (ok ? w : w.split('').reverse().join('')).split('').forEach(c => { const cur = document.querySelector('.n4z.cur'); if (+cur.dataset.nb !== k) document.querySelector('.n4z[data-nb="' + k + '"]').click(); const t = [...document.querySelectorAll('.n4v:not([disabled])')].find(x => x.textContent === c); t && t.click(); }); } b = document.querySelector('.n2ok'); }
  if (id === 'nd' || id === 'n3') { const w = (ok ? [0, 1, 2, 3] : [1, 0, 2, 3]).slice(0, q.ln.length); w.forEach(x => document.querySelector('.n2d .gcp[data-nx="' + x + '"]').click()); b = document.querySelector('.n2ok'); }
  if (id === 'nf') { q.m.split('').forEach((c, i) => { if (c !== '_') return; const L = [...document.querySelectorAll('.n2tk:not([disabled])')]; (ok ? L.find(x => x.textContent === q.w[i]) : L.find(x => x.textContent !== q.w[i])).click(); }); b = document.querySelector('.n2ok'); }
  if (id === 'ne' || id === 'ng' || id === 'nh') { const nz = t => String(t).replace(/’/g, "'").replace(/\s+/g, ''), L = [...document.querySelectorAll('.n2k')]; b = L.find(x => (nz([...x.querySelectorAll('.n2w b,b.n2x')].map(e => e.textContent).join('')) === nz(q.o[0])) === ok); }
  if (!b) return 'no ' + id; b.click(); return id; }, ok);
async function waitQ(p, i, ms) { const t = Date.now() + (ms || 30000); while (Date.now() < t) { const s = await p.evaluate(() => R && R.k >= 0 && R.q && !BUSY && document.querySelector('#stage button') ? R.k : -1).catch(() => -1); if (s >= i) return s + 1;   /* 一組 ＝ 2 題 的 分 ➜ 跳 2 格 */ await p.waitForTimeout(150); } return false; }
async function skipFb(p) { for (let k = 0; k < 60; k++) { const b = await p.$('#fb:not([hidden]) .fbnx:not([disabled]), #fb .nx:not([disabled]), #okv button:not([disabled])'); if (b) { await b.click().catch(() => {}); return; } await p.waitForTimeout(200); } }
(async () => { const srv = await serve(), PK5 = !!process.env.PK5, br = await chromium.launch(PK5 ? { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] } : {});
  /* ① 公開 的 檔案 抓不到 題目 句子（有 鑰匙 才 比對）*/
  if (BANK) { const old = fs.readdirSync(path.join(ROOT, 'g3mid')).filter(f => /^_.*\.js$/.test(f) && !/fin2/.test(f)).map(f => 'g3mid/' + f).concat(['live/qb/g3gm_g3f-f25.json', 'live/qb/g3gm_vs-lis.json']).map(f => fs.existsSync(path.join(ROOT, f)) ? fs.readFileSync(path.join(ROOT, f), 'utf8') : '').join('\n').replace(/’/g, "'");
    const pub = ['g3mid/index.html', 'g3mid/tfin2.html', 'live/host.html', 'g3mid/fin2enc.js', 'g3mid/fin2enc4.js', 'g3mid/f2bank.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
    BANK.Q.filter(q => q.en && q.en.split(/\s+/).length >= 4).forEach(q => { n++; if (pub.indexOf(q.en) >= 0 && old.indexOf(q.en) < 0) E.push('公開 檔案 裡 看得到 題目 句子 第 ' + q.id + ' 題'); });
    n++; if (BANK.Q.length !== (G4 ? 148 : 142)) E.push('題庫 題數 不對：' + BANK.Q.length);
    n++; const sc = {}; BANK.Q.forEach(q => sc[q.sec] = (sc[q.sec] || 0) + 1); if ('ABCDEFGH'.split('').some((x, i) => sc[x] !== CNT[i])) E.push('各 大題 題數 不對 ' + JSON.stringify(sc));
    n++; const miss = Object.values(BANK.AU || {}).filter(a => !fs.existsSync(path.join(ROOT, G4 ? 'g3mid/audio/f4' : 'g3mid/audio/f2', a[0]))); if (miss.length) E.push('語音檔 不見 ' + miss.length); }
  else console.log('（沒有 給 FIN2P：只 量 沒有 鑰匙 的 部分）');
  for (const vp of [[1920, 1080], [1024, 768], [820, 1180]].filter((v, i) => process.env.VPI == null || +process.env.VPI === i)) { const tag = vp.join('×'); for (const k in DB) delete DB[k];
    const G = make({ TEACHER_PW: PW }), ctx = await ctxOf(br, vp, G);
    /* ② 沒有 鑰匙：平板 只 看到「等 老師」，沒有 題目 */
    dset('rooms/' + RM + '/cr', { on: 1, set: 'f2a', m: 'self', t: Date.now(), d: 1080000, gs: [] });
    { const s = await stuPage(ctx, HTTP + '/g3mid/index.html?live=' + RM, SID); await s.waitForTimeout(2500);
      n++; const z = await s.evaluate(() => ({ t: document.getElementById('xrow').textContent, nb: !!NB, gc: [...document.querySelectorAll('#grid .gc')].filter(b => b.style.display !== 'none').length }));
      if (z.nb || !/準備 中|拿不到/.test(z.t) || z.gc) E.push(tag + ' 沒有 鑰匙 也 看得到 題目／遊戲 ' + JSON.stringify(z)); await s.close(); }
    if (!KEY) { await ctx.close(); continue; }
    /* ③ 大螢幕：選〔🏁 期末〔新版〕主題 ①〕➜〔▶ 開始〕＝ 寫 鑰匙 k2 */
    for (const k in DB) delete DB[k];
    const h = await ctx.newPage(); h.on('pageerror', e => E.push(tag + ' 大螢幕 JS：' + e.message));
    if (tag !== '1024×768') await h.addInitScript(k => localStorage.setItem('f2key', k), KEY);   /* 1024 ＝ 量「第一次 問 通關密語」*/
    h.on('dialog', d => d.type() === 'prompt' ? d.accept(P) : d.accept());
    await h.goto(HTTP + '/live/host.html'); await h.waitForTimeout(400); await h.fill('#pw', PW); await h.click('#pwgo'); await h.waitForTimeout(500);
    await h.click('[data-sc="' + CLS + '"]'); await h.waitForTimeout(200); await h.click('[data-crgo]'); await h.waitForTimeout(200);
    n++; const fd = await h.$('[data-crs="' + SET + '"]'); if (!fd) { E.push(tag + ' 大螢幕 沒有〔🏁 期末〔新版〕主題 ①〕'); await ctx.close(); continue; }
    await h.evaluate(S => { const b = document.querySelector('[data-crs="' + S + '"]'); b.click(); }, SET); await h.waitForTimeout(200);
    /* 2026-12-29 老師訊息 135、137：⚔️ 每答 5 題 PK 一場〔關（原本）〕〔開〕：一打開是「關」；按「開」＝ 限時自動變 25 分鐘 */
    { const P = () => h.$$eval('[data-pk5]', L => L.map(b => { const r = b.getBoundingClientRect(); return [b.getAttribute('data-pk5'), b.classList.contains('on'), Math.round(r.height), r.right <= innerWidth + 1, parseFloat(getComputedStyle(b.querySelector('b')).fontSize)]; })); n++; const a = await P(); if (a.length !== 2 || !a[0][1] || a[1][1] || a.some(x => x[2] < 56 || !x[3] || x[4] < 22)) E.push(tag + ' 大螢幕「每 5 題 PK」兩顆按鈕不對 ' + JSON.stringify(a)); if (PK5) { await h.click('[data-pk5="1"]'); await h.waitForTimeout(200); n++; const c = await P(), m = await h.$$eval('.crmin.on', L => L.map(b => b.textContent)); if (c[0][1] || !c[1][1] || m.join() !== '25 分鐘') E.push(tag + ' 按「開」以後不對 ' + JSON.stringify([c, m])); if (process.env.SHOT) await h.screenshot({ path: process.env.SHOT + '/pk5_host_' + vp[0] + '.png' }); } }
    await h.click('#crstart'); await h.waitForTimeout(tag === '1024×768' ? 3500 : 1200);
    n++; const k2 = dget('rooms/' + RM + '/k2'), cr = dget('rooms/' + RM + '/cr'); if (!k2 || k2.k !== KEY || !cr || cr.set !== SET || cr.on !== 1) E.push(tag + ' 按〔▶ 開始〕沒有 寫 鑰匙／cr ' + JSON.stringify({ k2: !!k2, cr: cr && cr.set }));
    n++; if (cr && cr.qk) E.push(tag + ' 期末 新版 不可以 是 快速 模式'); n++; if (cr && (PK5 ? cr.pk5 !== 1 || cr.d !== 1500000 : cr.pk5)) E.push(tag + ' cr.pk5 不對 ' + JSON.stringify([cr.pk5, cr.d]));
    /* ④ 平板：自己 跳 過來 ➜ 一顆 大 按鈕 ➜ 25 題（A 8、B 8、C 9）*/
    const s = await stuPage(ctx, HTTP + '/live/index.html', SID); await s.waitForURL(/g3mid\/index\.html\?live=0\d+/, { timeout: 12000 }).catch(() => {});
    n++; if (s.url().indexOf('live=' + RM) < 0) E.push(tag + ' 平板 沒有 跳到 g3mid ' + s.url());
    await s.waitForSelector('#xrow [data-n2]', { timeout: 15000 }).catch(() => E.push(tag + ' 平板 沒有〔🏁 期末 闖關〔新版〕〕按鈕'));
    { n++; const bb = await s.evaluate(() => { const b = document.querySelector('#xrow [data-n2]'); if (!b) return null; const r = b.getBoundingClientRect(); return { h: r.height, w: r.width, in: r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1, fs: parseFloat(getComputedStyle(b.querySelector('b')).fontSize) }; });
      if (!bb || bb.h < 60 || !bb.in || bb.fs < 20) E.push(tag + ' 平板 大 按鈕 太小 或 跑出 畫面 ' + JSON.stringify(bb)); }
    await s.click('#xrow [data-n2]').catch(() => {}); await s.waitForTimeout(800);
    if (!(await s.evaluate(() => !!(R&&R.qs)))) { console.log(E, await s.evaluate(() => [document.getElementById('xrow').textContent, typeof SCID!=='undefined'&&SCID, document.body.className, (document.querySelector('.sch')||{}).textContent])); }
    n++; const st = await s.evaluate(() => ({ n: R.qs.length, sec: R.qs.reduce((a, q) => (a[q.sec] = (a[q.sec] || 0) + 1, a), {}), bk: R.bk, x: R.x }));
    if (st.n !== 25 || Object.keys(st.sec).map(k => k + st.sec[k]).join('') !== MIXS || st.bk !== 'N') E.push(tag + ' 主題 ' + TH + ' 第 1 次 不是 25 題（' + MIXS + '）' + JSON.stringify(st));
    if (!PK5) { n++; if (await s.evaluate(() => SHM || !!document.querySelector('script[src*="a3one"]'))) E.push(tag + ' 老師沒選「開」，平板不應該下載對戰'); }
    else { /* 答 5 題 ➜ PK 出來 ➜ 老師按〔⏹ 結束〕➜ 對戰馬上收掉、畫面鎖住 */ await s.waitForFunction(() => window.A3ONE && SHM === 4, null, { timeout: 25000 }).catch(() => E.push(tag + ' 老師選「開」，平板沒有載入對戰'));
      await s.evaluate(async () => { const w = ms => new Promise(o => setTimeout(o, ms)); OKV.ok = (h, L, d) => setTimeout(d, 5); let last = null, t0 = Date.now(); while (!document.querySelector('#va3,#va3w1') && Date.now() - t0 < 60000) { if (R.q !== last && !BUSY && document.querySelector('#stage').children.length) { last = R.q; const q = R.q, st = document.querySelector('#stage'); tPause(); BUSY = false; if (G.id === 'nd' || G.id === 'n3') n2Fin(q, q.ln.map((l, i) => i + 1), st); else good(st); } await w(20); } });
      n++; if (!(await s.waitForSelector('#va3', { timeout: 90000 }).then(() => 1, () => 0))) E.push(tag + ' 答完 5 題沒有 PK'); await s.waitForTimeout(2500); if (process.env.SHOT) await s.screenshot({ path: process.env.SHOT + '/pk5_tab_' + vp[0] + '.png' }); const k0 = await s.evaluate(() => R && R.Q ? R.Q.length : 0);
      await h.click('#crend').catch(() => {}); await s.waitForTimeout(3500); n++; const z = await s.evaluate(() => ({ box: !!document.querySelector('#va3,#va3w1'), game: !document.querySelector('#game').hidden, lock: /結束|抬頭|大螢幕/.test(document.body.innerText) })); if (z.box || !z.lock || k0 < 5) E.push(tag + ' 老師結束以後對戰沒有收乾淨 ' + JSON.stringify([z, k0])); await ctx.close(); continue; }
    /* ⑤ 答題：第 1、2 題 錯（A），其他 對；量 畫面 */
    let wrongIds = [];
    const FULL = tag === '1024×768' && TH === 'a', LIM = FULL ? st.n : 4;
    for (let i = 0; i < LIM; i++) { const at = await waitQ(s, i); if (at) i = at - 1; else { E.push(tag + ' 第 ' + (i + 1) + ' 題 沒有 出來'); break; }
      const info = await s.evaluate(() => { const q = R.q, id = G.id, bad = [];
        const pic = document.querySelector('#stage img, #stage svg.wpic, #stage .pic'); if ((id === 'na' || id === 'gs' || id === 'nw') && document.querySelector('#stage .gcp')) bad.push('A／B 題 有 圖');
        [...document.querySelectorAll('#stage button, #stage .ask')].forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.left < -1)) bad.push('超出 ' + e.className); });
        if (id === 'na') { const fs = Math.min(...[...document.querySelectorAll('.nab')].map(b => parseFloat(getComputedStyle(b).fontSize))); if (fs < 90) bad.push('字母 太小 ' + fs); }
        [...document.querySelectorAll('#stage button')].forEach(b => { const r = b.getBoundingClientRect(); if (r.width && r.height < 48) bad.push('按鈕 太矮 ' + b.className + ' ' + r.height); });
        return { id, qid: q.id, bad }; });
      n++; if (info.bad.length) E.push(tag + ' 第 ' + (i + 1) + ' 題（' + info.id + '）' + info.bad.join('、'));
      const ok = i >= 2; if (!ok) wrongIds.push(info.qid);
      const r = await s.evaluate(() => 0); await answer(s, ok).then(x => { if (/^no/.test(x)) E.push(tag + ' 找不到 答案 按鈕 ' + x); });
      if (!ok) { await s.waitForTimeout(500); n++; const fb = await s.evaluate(() => { const f = document.getElementById('fb'); return { on: f && !f.hidden, ef: !!(f && f.querySelector('.ef')), t: f ? f.textContent : '', zh: document.querySelectorAll('#fb .gw i, #fb .gls i').length }; });
        if (!fb.on || !(fb.ef || /💡/.test(fb.t))) E.push(tag + ' 答錯頁沒有出來（要有 💡，字首音題要有「✔ 正確」）' + JSON.stringify(fb).slice(0, 120)); }
      }
    if (!FULL) { /* 平板 每 5 題 送 一次 ➜ 直接 送 現在 的 */ await s.evaluate(() => recPart()); await s.waitForTimeout(1200); const crw = dget('rooms/' + RM + '/crw') || {}; n++; if (!Object.keys(crw).length) E.push(tag + ' 平板 的 作答 沒有 到 大螢幕（crw）');
      await h.click('#crend').catch(() => {}); await h.waitForSelector('#wagnx', { timeout: 12000 }).catch(() => {}); await h.evaluate(() => { const b = document.getElementById('wagnx'); if (b) b.click(); }); await h.waitForTimeout(2500);
      n++; const wa = await h.evaluate(() => ({ t: (document.getElementById('wa98c') || {}).textContent || '', n: document.querySelectorAll('.wago').length, bad: /undefined|null|找不到/.test((document.getElementById('wa98c') || {}).textContent || '') })); if (!wa.n || wa.bad) E.push(tag + ' 主題 ' + TH + ' 錯題 分析 沒有 題目 ' + JSON.stringify(wa).slice(0, 200));
      await h.evaluate(() => { const b = document.getElementById('wagq'); if (b) b.click(); }); await h.waitForTimeout(500); n++; const w2 = await h.evaluate(() => { const c = document.querySelector('.wa98card'); if (!c) return 'no'; const o = document.querySelectorAll('.wa98o').length, z = document.querySelectorAll('.wa98ag i').length; return o >= 2 && z >= 1 && c.getBoundingClientRect().right <= innerWidth + 1 && !/undefined|null/.test(c.textContent) ? '' : c.textContent.slice(0, 200) + ' 選項 ' + o + ' 中文 ' + z; }); if (w2) E.push(tag + ' 主題 ' + TH + ' 錯題 頁：' + w2);
      /* 每 一大題 各 一題：大螢幕 錯題 頁 放得下、有 中文、有 語音 */
      n++; const w3 = await h.evaluate(async GS => { const out = []; const b = await new Promise(o => waBank(GS, o)); if (!b) return ['沒有 題庫']; for (const s of 'ABCDEFGH') { const i = b.qs.findIndex(q => q.sec === s), q = b.qs[i]; WAG.L = [{ k: GS, qi: i, n: 10, w: 6, p: { 1: 6 }, q, bn: b.name }]; waShowQ(0); await new Promise(o => setTimeout(o, 60));
        const c = document.getElementById('wa98c'), t = c.textContent; if (/undefined|null/.test(t) || !q.au) out.push(s + ' 內容／語音'); [...c.querySelectorAll('.wa98ag span,.wa98o,.wa98q')].forEach(e => { const r = e.getBoundingClientRect(); if (r.right > innerWidth + 1) out.push(s + ' 超出 右邊'); }); if (innerWidth > 1500 && c.scrollHeight > c.clientHeight + 2) out.push(s + ' 大螢幕 要 捲 ' + (c.scrollHeight - c.clientHeight)); const o = wr3Pair(WAG.L[0]); if (!o) { if (s !== 'D' && !q.nc) out.push(s + ' 3 件 事 沒有'); } else out.push('~' + s + ' ' + [o.b, o.bz, o.g, o.gz].join('|')); } return out; }, GSET + 'x50');
      if (w3.some(x => x[0] !== '~')) E.push(tag + ' 錯題 頁 各 大題：' + w3.filter(x => x[0] !== '~').join('、')); if (process.env.SHOT) console.log(w3.join('　'));
      if (process.env.SHOT) await h.screenshot({ path: process.env.SHOT + '/wa_' + TH + '.png' }); n++; if (dget('rooms/' + RM + '/k2')) E.push(tag + ' 結束 以後 鑰匙 還在'); await h.waitForTimeout(100); await h.click('#crxe').catch(() => {}); await h.waitForTimeout(600); await ctx.close(); continue; }
    await s.waitForTimeout(2500);
    /* ⑥ 成績：g3gm_g3f-x25、m:'g'、lc:1、25 題、23 對 */
    n++; const recs = POSTS.map(x => { try { return JSON.parse(x); } catch (e) { return {}; } }).flatMap(x => x.recs || (x.r ? [x.r] : [])).concat(await s.evaluate(() => JSON.parse(localStorage.getItem('score_q') || '[]')))
      .filter(r => r && r.set === GSET + 'x25');
    const last = recs[recs.length - 1];
    if (!last || last.m !== 'g' || last.lc !== 1 || (last.qs || []).length !== 25 || last.qs.filter(q => q[0] === 1).length !== 23) E.push(tag + ' 成績 不對 ' + JSON.stringify(last ? { m: last.m, lc: last.lc, n: (last.qs || []).length, ok: (last.qs || []).filter(q => q[0] === 1).length } : null));
    /* ⑦ 第 2 次：10 題，上次 錯 的 先 出 */
    await s.evaluate(() => { document.getElementById('endv').hidden = true; startN('a'); }); await s.waitForTimeout(3000);
    n++; const s2 = await s.evaluate(() => ({ n: R.qs.length, rn: R.rn, ids: R.qs.map(q => q.id) }));
    if (s2.rn !== 2 || s2.n < 10 || s2.n > 25 || !wrongIds.every(id => s2.ids.indexOf(id) >= 0)) E.push(tag + ' 第 2 次 不對 ' + JSON.stringify({ n: s2.n, rn: s2.rn, wrong: wrongIds, first: s2.ids.slice(0, 6) }));
    /* ⑧ 結束 ➜ 刪 鑰匙 */
    await h.click('#crend').catch(() => {}); await h.waitForTimeout(800); await h.click('#crxe').catch(() => {}); await h.waitForTimeout(800);
    n++; if (dget('rooms/' + RM + '/k2')) E.push(tag + '〔⏹ 結束〕以後 鑰匙 還在 Firebase');
    /* ⑨ 老師 專用 頁 */
    if (FULL) { const t = await ctx.newPage(); t.on('pageerror', e => E.push('tfin2 JS：' + e.message)); await t.goto(HTTP + '/g3mid/tfin2.html' + (G4 ? '?g=4' : '')); await t.waitForTimeout(1500);
      n++; const tv = await t.evaluate(CNT => ({ q: document.querySelectorAll('.q').length, play: document.querySelectorAll('.q [data-p]').length, ths: document.querySelectorAll('.th').length, tabs: document.querySelectorAll('#tabs button').length, all: [...document.querySelectorAll('#tabs button')].map(b => { b.click(); return document.querySelectorAll('.q').length === CNT['ABCDEFGH'.indexOf(b.dataset.s)] && !/undefined|null/.test(document.getElementById('list').textContent); }) }), CNT); if (tv.q !== CNT[0] || tv.play !== CNT[0] || tv.ths !== 5 || tv.tabs !== 8 || tv.all.some(x => !x)) E.push('老師 專用 頁 題目 不對 ' + JSON.stringify(tv));
      const t2 = await (await br.newContext()).newPage(); await t2.goto(HTTP + '/g3mid/tfin2.html' + (G4 ? '?g=4' : '')); await t2.waitForTimeout(600); n++; if (await t2.$('.q')) E.push('沒有 通關密語 也 看得到 題目');
      await t2.fill('#pw', 'wrong-pass'); await t2.click('#go'); await t2.waitForTimeout(2500); n++; if (!/不對/.test(await t2.textContent('#msg')) || await t2.$('.q')) E.push('打錯 通關密語 沒有 說「不對」');
      const c3 = await br.newContext(); await c3.addInitScript(k => { localStorage.setItem('f2key', k); window.__NOGO = 1; window.__NORVA = 1; }, KEY); const t3 = await c3.newPage(); await t3.goto(HTTP + '/g3mid/index.html?f2t=a' + GQ); await t3.waitForSelector('#f2go', { timeout: 8000 }).catch(() => E.push('老師 試玩 沒有 按鈕'));
      await t3.click('#f2go', { timeout: 4000 }).catch(async () => E.push('老師 試玩 按鈕 按不到：上面 蓋 著 ' + await t3.evaluate(() => { const b = document.getElementById('f2go'); if (!b) return 'none'; const r = b.getBoundingClientRect(), x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return x ? x.id + '.' + x.className + ' ' + (x.textContent || '').slice(0, 40) : 'null'; }))); await t3.waitForTimeout(800); n++; const tt = await t3.evaluate(() => R && R.qs ? ({ n: R.qs.length, ns: R.nosend }) : { x: document.getElementById('xrow').textContent, g: document.getElementById('game').hidden }); if (tt.n !== 25 || !tt.ns) E.push('老師 試玩 不對 ' + JSON.stringify(tt)); }
    await ctx.close(); }
  await br.close(); srv.close();
  E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + 'g3mid/_verify_fin2.js：' + n + ' 項，' + E.length + ' 個 失敗');
  process.exit(E.length ? 1 : 0); })();
