/* vs/_verify.js — ⚔️ 左右 對戰（2026-11-14 第五十四次）量測：node vs/_verify.js（只印 失敗 項 和 一行 總結）
 * A 平板（假 資料庫 window.__VSLIVE、假 成績系統 script.test；**絕對 不 連 真的 Firebase、成績表**）：
 *   戊／丙／乙 ✕ 三、四年級 ✕ 三種 螢幕（iPad 橫 1024×768、iPad 直 768×1024、教室 觸控 1920×1080）＋ 一個人；
 *   兩邊 同 句型、戊 正確 答案 不一樣、丙／乙 同一題 位置 全部 不同、丙 按了 只有 🔒、答對頁／答錯頁（逐字 中文、整句、💡）、換 字 再 考、分數、crp、送 成績、📈 基準。
 * B 大螢幕＋平板 一起（假 Firebase 伺服器 https://fake.test、真的 Code.gs 跑 在 node）：設定 頁 有〔⚔️ 左右 對戰〕三種 模式、開始 寫 vm、平板 自己 跳 進來、
 *   兩個 排行榜（全班 前 10 名、🚀 進步 前 5 名、🛡 保持 滿分、不 寫 上次 幾分）、時間 到 送 兩 人 成績、全班 頒獎 ➜ 🌟 進步 之星（風格 不同）。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const D = require('./_data.js'), URL0 = 'https://script.test/exec', PW = 'pw-verify';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
const INIT = (o) => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__AWDFAST = 1; window.__GROWFAST = 1; window.__WAGFAST = 1; window.__VSREC = []; if (!o.db) window.__NOENDLOCK = 1;   /* 第一百四十五次：沒有 假 資料庫 的 量測 ＝ 關掉 結束鎖（不 去 問 真的 Firebase；結束鎖 另外 在 live/_verify_end.js 量）*/
  Object.defineProperty(window, 'SCORE_URL', { get: () => o.u, set: () => {}, configurable: true });
  if (o.db) Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {}, configurable: true });
  HTMLMediaElement.prototype.play = function () { const a = this; window.__PLAYS = (window.__PLAYS || 0) + 1; setTimeout(() => a.onended && a.onended(), 30); return Promise.resolve(); };
  if (o.ids) window.__VSIDS = o.ids;
  if (o.cr) { window.__CR = Object.assign({}, o.cr, { t: Date.now() }); window.__CRP = {}; window.__VSLIVE = { poll: (p, ms, cb) => { window.__crcb = cb; setTimeout(() => cb(window.__CR), 20); return () => {}; }, set: (p, v) => { window.__CRP[p] = v; return Promise.resolve(true); } }; }
  if (o.hist) Object.keys(o.hist).forEach(k => localStorage.setItem('vs_h_' + k, JSON.stringify(o.hist[k])));
  o.ids && o.ids.forEach(id => { localStorage.setItem('score_last', '"' + id + '"'); });
  localStorage.setItem('score_act', String(Date.now()));
};
async function ctxOf(br, vp) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { const u = r.request().url(); if (!/\/crw\//.test(decodeURIComponent(u))) E.push('想 連 真的：' + u.slice(0, 140)); r.abort(); });
  await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"dup":[]}' }));
  return ctx; }
/* 一回合：等 題目 出來 ➜ 照 計畫 按 ➜ 等 下一題 */
async function playRound(p, plan) {
  await p.waitForFunction(() => { const S = VS.st(); return S && S.cur && !S.cur.rev && document.querySelector('#h0 .vb'); }, null, { timeout: 15000 });
  const st = await p.evaluate(() => { const S = VS.st(), B = VS.bk();
    return { r: S.r, vm: S.vm, f: S.cur.f, od: S.cur.ord || [0, 1], q: S.cur.q.map(c => c && { i: c.i, ord: c.ord, rc: c.rc, o0: (B[c.i].ot || B[c.i].o)[0], f: B[c.i].f }) }; });
  /* 2026-12-29 老師訊息 140～142：兩個人的題目不同；聽力題一次一個人 ➜ 等輪到他才按 */
  for (const k of st.od) { const c = st.q[k]; if (!c) continue; const want = plan[k]; if (want == null) continue;
    await p.waitForFunction(k => { const c = VS.st().cur; return c.rev || !c.q[k].wt; }, k, { timeout: 30000 }); const oi = want ? 0 : 1; await p.click('#h' + k + ' .vb[data-o="' + oi + '"]'); await p.waitForTimeout(40); }
  return st; }
async function waitNext(p, r) { await p.waitForFunction(r => { const S = VS.st(); return !S || S.over || (S.r > r && S.cur && !S.cur.rev); }, r, { timeout: 30000 }); }

async function tablet(br, vp, room, vm, opt) { opt = opt || {}; const tag = vp.join('×') + ' ' + room + ' ' + vm + (opt.solo ? ' 一個人' : '') + (opt.tp ? ' 主題 ' + opt.tp : '');
  const ctx = await ctxOf(br, vp), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  const g = +room.charAt(1), A = room.slice(1) + '01', B = room.slice(1) + '02';
  await p.addInitScript(INIT, { u: URL0, ids: opt.solo ? [A] : [A, B], cr: { on: 1, t: 1, set: 'vs', vm, d: 600000, left: 600000, tp: opt.tp || '', qs: opt.qs || 15, tg: opt.tg || 0 }, hist: { [A]: [[50, 40], [60, 50], [70, 60]], [B]: [[100, 90], [100, 95], [100, 100]] } });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=' + room);
  /* 開場 說明 */
  await p.waitForSelector('#vok', { timeout: 5000 }).catch(() => {});
  const it = await p.evaluate(() => { const o = document.getElementById('vcv'); return { t: o.innerText, n: o.querySelectorAll('.vil li').length, b: o.querySelector('#vok') ? o.querySelector('#vok').getBoundingClientRect().height : 0 }; });
  ok(it.n >= 6 && it.n <= 8 /* 第一百二十九次：6 行＋現場任務「🎯 目標」（第一百零一次）＋第 2 次「🔟」（第九十二次）*/ && /一題 .*秒/.test(it.t) && !/戊|丙|乙|防抄/.test(it.t) && /左右 對戰/.test(it.t) && it.b >= 56, tag + ' 開場 說明 不對 n=' + it.n + ' b=' + it.b + ' ' + JSON.stringify(it.t).slice(-260));
  ok(vm === 'e' ? /題目 不一樣/.test(it.t) : /🔒/.test(it.t), tag + ' 開場 沒有 說 這個 模式');
  if (opt.tp) { const tk = await p.evaluate(() => VS.topic()); ok(tk === opt.tp, tag + ' 主題 沒有 載入 ' + tk); }
  await p.waitForTimeout(120); await p.click('#vok');
  const R = [], plans = [[1, 0], [0, 1], [1, 1], [0, 0], [1, 0], [1, 1], [1, 1], [1, 1]];
  for (let i = 0; i < plans.length; i++) {
    const st = await playRound(p, plans[i]); R.push(st);
    /* 版面：每 一個 選項 在 自己 那 一半、字 沒有 被 切掉、字 夠大 */
    if (i === 0) { const L = await p.evaluate(() => { const W = innerWidth, H = innerHeight, out = [];
        [0, 1].forEach(k => { const h = document.getElementById('h' + k), hr = h.getBoundingClientRect();
          h.querySelectorAll('.vb,.vq,.vcue').forEach(e => { const r = e.getBoundingClientRect(), fs = parseFloat(getComputedStyle(e).fontSize);
            if (r.left < hr.left - 1 || r.right > hr.right + 1 || r.bottom > H + 1) out.push(k + ' ' + e.className + ' 超出');
            if (e.scrollWidth > e.clientWidth + 2) out.push(k + ' ' + e.className + ' 字 被 切掉 ' + e.textContent.slice(0, 30));
            if (e.classList.contains('vb') && (fs < 18 || r.height < 56)) out.push(k + ' 選項 太小 ' + fs + '/' + Math.round(r.height)); }); });
        return out; });
      ok(!L.length, tag + ' 版面 ' + L.slice(0, 3).join('；')); }
    if (!opt.solo) {
      ok(st.q[0].i !== st.q[1].i, tag + ' 第 ' + st.r + ' 題 兩邊 同 一題'); const t2 = st.q[0].ord.length === 2; ok(t2 || st.q[0].o0 !== st.q[1].o0, tag + ' 兩邊 正確 答案 一樣（偷看 有用）' + st.q[0].o0); ok(t2 || st.q[0].ord.indexOf(0) !== st.q[1].ord.indexOf(0), tag + ' 正確 答案 的 位置 一樣（會 抄）' + st.q[0].ord + '|' + st.q[1].ord);
    }
    /* 按了 以後 的 樣子 */
    if (i === 0) { const lk = await p.evaluate(() => { const b = document.querySelector('#h0 .vb.lock,#h0 .vb.ok,#h0 .vb.no'); const l = b && b.querySelector('.vlk'); return b ? b.className + (l && getComputedStyle(l).display !== 'none' ? ' 🔒看得到' : '') : ''; });
      if (!opt.solo) ok(/\block\b/.test(lk) && /🔒看得到/.test(lk) && !/\b(ok|no)\b/.test(lk), tag + ' 按了 以後 樣子 不對（' + vm + '）：' + lk); }
    /* 公布：答對頁／答錯頁 */
    await p.waitForFunction(() => VS.st().cur.rev && document.querySelector('#h0.fb'), null, { timeout: 15000 });
    const fb = await p.evaluate(() => [0, 1].map(k => { const h = document.getElementById('h' + k); if (!h.classList.contains('fb')) return null;
      return { good: h.classList.contains('good'), me: !!h.querySelector('.vme s'), why: (h.querySelector('.vwhy') || {}).textContent || '', w: h.querySelectorAll('.vgl .w').length, zh: [].every.call(h.querySelectorAll('.vgl .w small'), s => /[㐀-鿿]|^[A-Z][a-z]+$/.test(s.textContent)), az: (h.querySelector('.vaz') || {}).textContent || '', green: /rgb\((14, 90|20, 128)/.test(getComputedStyle(h).backgroundImage), over: h.scrollHeight > h.clientHeight + 2 }; }));
    [0, 1].forEach(k => { const f = fb[k], pl = plans[i][k]; if (opt.solo && k === 1) return; if (!f) { E.push(tag + ' 沒有 公布 頁 ' + k); n++; return; }
      ok(f.good === !!pl, tag + ' 公布 頁 對錯 不對 ' + k); ok(f.w >= (opt.tp ? 1 : 2) && f.zh && /[㐀-鿿]/.test(f.az), tag + ' 公布 頁 沒有 逐字 中文／整句 ' + JSON.stringify(f));
      if (!pl) ok(f.me && (opt.tp || f.why.length > 3), tag + ' 答錯頁 沒有 你選的／💡 ' + JSON.stringify(f)); ok(!f.over, tag + ' 公布 頁 放不下 ' + k); ok(f.green, tag + ' 公布 頁 不是 綠底 ' + k); });
    await waitNext(p, st.r);
  }
  /* 換 字 再 考：右邊 第 1 題 錯 ➜ 之後 有 一題 同 句型、標 🔁、題目 不是 同一題 */
  if (!opt.solo) { const miss = R[0].q[1], rc = R.slice(2).find(x => x.q[1].rc); ok(rc && rc.q[1].f === miss.f && rc.q[1].i !== miss.i, tag + ' 沒有 換 字 再 考 ' + JSON.stringify(rc && rc.q[1])); }
  const s0 = await p.evaluate(() => { const S = VS.st(); return S.side.map(x => x && { n: x.n, ok: x.ok, pt: x.pt, lr: x.lr, b: x.b }); });
  ok(s0[0].n === plans.length && s0[0].ok === plans.filter(x => x[0]).length, tag + ' 左邊 題數／答對 不對 ' + JSON.stringify(s0[0]));
  ok(s0[0].pt >= 600 * s0[0].ok && s0[0].pt <= 1000 * s0[0].ok, tag + ' 左邊 ⚡ 分數 不在 600～1000 ✕ 答對 ' + s0[0].pt);
  ok(s0[0].b && s0[0].b[0] === 60 && s0[0].b[1] === 50, tag + ' 📈 基準 不是 最近 3 次 平均 ' + JSON.stringify(s0[0].b));
  if (opt.solo) ok(!s0[1], tag + ' 一個人 右邊 應該 沒有 人');
  const crp = await p.evaluate(() => window.__CRP);
  const kA = 'rooms/' + room + '/crp/' + A, cA = crp[kA];
  ok(cA && cA.g === 'vs' && cA.n === plans.length && cA.b0 === 60 && cA.b1 === 50 && cA.p == null && typeof cA.gp === 'number', tag + ' crp 不對 ' + JSON.stringify(cA));
  if (!opt.solo) ok(crp['rooms/' + room + '/crp/' + B], tag + ' 右邊 沒有 crp');
  /* 時間 到 ➜ 兩 人 各 一筆 成績 */
  await p.evaluate(() => window.__crcb(Object.assign({}, window.__CR, { fin: 1, left: 0 })));
  await p.waitForTimeout(600);
  const rec = await p.evaluate(() => ({ r: window.__VSREC, q: JSON.parse(localStorage.getItem('score_q') || '[]').concat(JSON.parse(localStorage.getItem('score_sent') || '[]')).map(x => x.id + '|' + x.set + '|' + x.qs.length + '|' + x.fix + '|' + x.lc), end: document.querySelectorAll('.endh').length, t: document.body.innerText }));
  ok(rec.r.length === (opt.solo ? 1 : 2) && rec.r.every(x => x.set === 'g' + g + 'gm_vs-' + (opt.tg && String(opt.tg) !== String(g) ? 'o' : '') + (opt.tp || 'q1') && x.n === plans.length), tag + ' 送 成績 不對 ' + JSON.stringify(rec.r));
  ok(rec.end === (opt.solo ? 1 : 2) && /📈/.test(rec.t) && /✨ 學會 了/.test(rec.t), tag + ' 結束 頁 不對');
  ok(!errs.length, tag + ' 程式 錯誤 ' + errs.slice(0, 2).join('｜'));
  await ctx.close(); }

/* ── 真的 用 數字 鍵盤 登入：左 30401 ➜ 右 30401（一樣 不行）➜ 右 30701（別班 不行）➜ 右 30402 ── */
async function loginTest(br) { const tag = '登入'; const ctx = await ctxOf(br, [1024, 768]), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await ctx.route(/fake\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: 'null' }));
  await p.addInitScript(INIT, { u: URL0, db: 1, cr: { on: 1, t: 1, set: 'vs', vm: 'e', d: 600000, left: 600000 } });
  await p.addInitScript(() => { window.__SCLVT = 50; });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=0304');
  const key = async id => { await p.waitForSelector('[data-k="' + id[0] + '"]', { timeout: 8000 }); for (const k of id.split('').concat(['ok'])) { await p.click('[data-k="' + k + '"]').catch(() => {}); await p.waitForTimeout(90); } await p.waitForTimeout(900); };
  const cv = () => p.evaluate(() => document.getElementById('vcv').hidden ? '' : document.getElementById('vcv').innerText);
  await p.waitForSelector('#vgoA', { timeout: 5000 }).catch(() => E.push(tag + ' 沒有〔🔑 左邊 登入〕'));
  ok(/左邊/.test(await cv()), tag + ' 第一步 不是 左邊 先 登入');
  /* 第一百四十五次：老師 在 學生 登入 的 時候 重新 開始 ➜ 按 一次 登入 只 可以 跳 一次 */
  await p.evaluate(() => { window.__LG = 0; const o = window.scLogin; window.scLogin = function () { window.__LG++; return o.apply(this, arguments); }; window.__CR = Object.assign({}, window.__CR, { t: window.__CR.t + 5000 }); window.__crcb(window.__CR); }); await p.waitForTimeout(700);
  await p.click('#vgoA'); await p.waitForTimeout(200); ok(await p.evaluate(() => window.__LG) === 1, tag + ' 老師 重新 開始 以後 按 一次 登入 跳 了 ' + await p.evaluate(() => window.__LG) + ' 次'); await key('30401');
  let t = await cv(); ok(/右邊/.test(t) && /304 班 1 號/.test(t) && /只有 我 一個 人/.test(t), tag + ' 左邊 登入 以後 不是 叫 右邊 ' + t.slice(0, 80));
  await p.click('#vgoB'); await key('30401'); ok(/要 不一樣/.test(await cv()), tag + ' 一樣 的 號碼 沒有 擋');
  await p.click('#vgoB'); await key('30701'); ok(/不是 這 一班/.test(await cv()), tag + ' 別班 沒有 擋');
  await p.click('#vgoB'); await key('30402');
  await p.waitForSelector('#vok', { timeout: 5000 }).catch(() => {});
  const st = await p.evaluate(() => { const S = VS.st(); return S && S.side.map(x => x && x.id); });
  ok(st && st.join() === '30401,30402', tag + ' 兩 個 人 沒有 登入 好 ' + JSON.stringify(st));
  ok(!errs.length, tag + ' 程式 錯誤 ' + errs.slice(0, 2).join('｜')); await ctx.close(); }
/* ── 伺服器（score/_calc.js view）：⚔️ 左右 對戰 給 自己 最近 3 次（不 限 這一週）[💯, ⚡]；別的 題組 不給 ── */
{ const SC = require('../score/_calc.js'), now = Date.now(), mk = (acc, raw, dt, x) => ({ t: now - dt * 864e5, id: '30401', g: 3, cls: '304', seat: 1, set: 'g3gm_vs-q1', name: 'x', m: 'q', n: 8, ok: 6, acc, s: acc, raw, fix: 0, fast: 0, qs: [], x: !!x });
  const v = SC.view([mk(40, 30, 20), mk(50, 40, 10), mk(60, 50, 3), mk(99, 99, 2, 1), mk(70, 60, 1)], { id: '30401', set: 'g3gm_vs-q1' }, now, true, {});
  ok(JSON.stringify(v.set.h) === '[[50,40],[60,50],[70,60]]', '伺服器 最近 3 次 不對 ' + JSON.stringify(v.set.h));
  ok(SC.view([mk(40, 30, 1)], { id: '30401', set: 'g3gu1_1-1b' }, now, true, {}).set.h === undefined, '伺服器 別的 題組 也 給 了 h'); }
/* ── 題庫：全 英文、4 個 不一樣、錯 選項 都 有 💡、每 一個 句型 配得 成 對 ── */
[3, 4].forEach(g => D.BANK[g].forEach((q, i) => { ok(!/[㐀-鿿]/.test(q.q + q.o.join('') + q.cuet), g + '-' + i + ' 題目 有 中文'); ok(new Set(q.o).size === 4, g + '-' + i + ' 選項 重複'); }));

/* ── B 大螢幕＋平板 ── */
const FDB = {}; const seg = p => p.replace(/^\/+|\.json$/g, '').split('/').filter(Boolean);
function dget(p) { let o = FDB; for (const k of seg(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; }
function dset(p, v, patch) { const S = seg(p); let o = FDB; for (let i = 0; i < S.length - 1; i++) { if (typeof o[S[i]] !== 'object' || o[S[i]] === null) o[S[i]] = {}; o = o[S[i]]; } const k = S[S.length - 1];
  if (patch && typeof o[k] === 'object' && o[k]) Object.assign(o[k], v); else if (v === null) delete o[k]; else o[k] = v; }
async function host(br, vp) { const tag = '大螢幕 ' + vp.join('×'); for (const k in FDB) delete FDB[k];
  const { make } = require('../score/_gas_stub.js'), G = make({ TEACHER_PW: PW });
  const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { const u = r.request().url(); if (!/\/crw\//.test(decodeURIComponent(u))) E.push('想 連 真的：' + u.slice(0, 140)); r.abort(); });
  await ctx.addInitScript(INIT, { u: URL0, db: 1 });
  await ctx.route(/fake\.test/, async r => { const u = new URL(r.request().url()), m = r.request().method(); let b = null;
    if (m === 'GET') b = dget(u.pathname); else { const v = m === 'DELETE' ? null : JSON.parse(r.request().postData() || 'null'); dset(u.pathname, v, m === 'PATCH'); b = v; }
    await r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }); });
  await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); const body = r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q);
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const h = await ctx.newPage(), errs = []; h.on('pageerror', e => errs.push('大螢幕 ' + e.message));
  await h.goto(HTTP + '/live/host.html'); await h.waitForTimeout(400); await h.fill('#pw', PW); await h.click('#pwgo'); await h.waitForTimeout(500);
  await h.click('[data-sc="304"]'); await h.waitForTimeout(200); await h.click('[data-crgo]'); await h.waitForTimeout(200);
  const has = await h.evaluate(() => [].some.call(document.querySelectorAll('[data-crs]'), b => b.getAttribute('data-crs') === 'vs'));
  ok(has, tag + ' 三年級 沒有〔⚔️ 左右 對戰〕');
  await h.click('[data-crs="vs"]'); await h.waitForTimeout(200);
  const md = await h.evaluate(() => ({ b: [].map.call(document.querySelectorAll('[data-vsm]'), b => b.getAttribute('data-vsm') + (b.classList.contains('on') ? '*' : '')), mn: (document.querySelector('[data-crmin].on') || {}).textContent, gs: document.querySelectorAll('[data-crg]').length,
    small: [].filter.call(document.querySelectorAll('[data-vsm],[data-vtp],[data-vqs]'), b => b.getBoundingClientRect().height < 48).length, tp: document.querySelectorAll('[data-vtp]').length, qs: [].map.call(document.querySelectorAll('[data-vqs]'), b => b.textContent).join(), txt: document.body.innerText }));
  ok(md.b.join() === 'e*,c' && md.tp >= 10 && /10 秒,12 秒,15 秒/.test(md.qs) && !/戊|丙|乙 |防抄/.test(md.txt) && /15 分鐘/.test(md.mn) && md.gs === 0 && !md.small, tag + ' 設定 頁 不對 ' + JSON.stringify(md));
  await h.click('[data-vsm="c"]'); await h.waitForTimeout(100); await h.click('[data-vsm="e"]'); await h.waitForTimeout(100); await h.click('[data-vqs="12"]'); await h.waitForTimeout(100);
  /* 第九十三次 H：〔三年級 的 題目〕〔四年級 的 題目〕兩顆；三年級 班 選 四年級 ➜ 主題 換成 四年級 的、有 ⚠ 提醒、cfg.tg＝4；換 回 三年級 */
  const tg = async () => h.evaluate(() => ({ b: [].map.call(document.querySelectorAll('[data-vtg]'), b => b.getAttribute('data-vtg') + (b.classList.contains('on') ? '*' : '')).join(), tp: [].map.call(document.querySelectorAll('[data-vtp]'), b => b.getAttribute('data-vtp')), warn: !!document.querySelector('.vtgn'), small: [].filter.call(document.querySelectorAll('[data-vtg]'), b => b.getBoundingClientRect().height < 48).length }));
  const t3 = await tg(); ok(t3.b === '3*,4' && !t3.warn && !t3.small, tag + ' 三年級 班 一開始 不是〔三年級 的 題目〕 ' + JSON.stringify(t3).slice(0, 200));
  await h.click('[data-vtg="4"]'); await h.waitForTimeout(150); const t4 = await tg();
  ok(t4.b === '3,4*' && t4.warn && t4.tp.indexOf('rd') >= 0 && t3.tp.indexOf('rd') < 0, tag + ' 選〔四年級 的 題目〕主題 沒有 換 ' + JSON.stringify({ b: t4.b, w: t4.warn, n: t4.tp.length }));
  await h.click('[data-vtp="phm2"]'); await h.waitForTimeout(100);
  ok(await h.evaluate(() => vsTg() === 4 && CRS.vtp === 'phm2'), tag + ' 四年級 的 題目 沒有 選到');
  await h.click('[data-vtg="3"]'); await h.waitForTimeout(150); ok(await h.evaluate(() => vsTg() === 3 && CRS.vtp === ''), tag + ' 換 回 三年級 主題 沒有 清掉');
  /* 2026-12-27 晚上（老師訊息 121）：玩法 一打開 ＝ 🅰 四選一（3D 對戰修改中，3D 的流程在 _verify_a3.js）*/
  ok(await h.evaluate(() => { const b = document.querySelector('[data-vpm].on'); return b && b.getAttribute('data-vpm') === ''; }), tag + ' 玩法一打開不是四選一'); await h.click('[data-vpm=""]'); await h.waitForTimeout(100);
  await h.click('#crstart'); await h.waitForTimeout(800);
  const cr = dget('/rooms/0304/cr'); ok(cr && cr.on && cr.set === 'vs' && cr.vm === 'e' && cr.qs === 12 && cr.tp === '' && cr.tg === 3 && cr.d === 900000 && cr.vn === 25 && cr.pm === '' && !cr.qk, tag + ' Firebase cr 不對 ' + JSON.stringify(cr));
  ok(/vs\/index\.html\?live=0304/.test(await h.evaluate(() => taskURL())), tag + ' QR 網址 不是 vs 頁');
  /* 平板：從 現場任務 的 g3mid 頁 也 會 自己 跳 過來 */
  const t = await ctx.newPage(); t.on('pageerror', e => errs.push('平板 ' + e.message));
  await t.addInitScript(() => { window.__VSIDS = ['30401', '30402']; localStorage.setItem('score_last', '"30401"'); localStorage.setItem('score_id_g3', '"30401"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', '30401'); localStorage.setItem('vs_h_30401', '[[50,40],[60,50],[70,60]]'); localStorage.setItem('vs_h_30402', '[[100,90],[100,100],[100,100]]'); });
  await t.goto(HTTP + '/g3mid/index.html?live=0304'); await t.waitForURL(/vs\/index\.html/, { timeout: 8000 }).catch(() => E.push(tag + ' g3mid 頁 沒有 跳到 vs'));
  await t.waitForSelector('#vok', { timeout: 8000 }).catch(() => {}); await t.waitForTimeout(150); await t.click('#vok').catch(() => {});
  for (let i = 0; i < 6; i++) { const st = await playRound(t, [1, 1]); await waitNext(t, st.r); }
  /* 另外 三個 人（假 的 crp）：一個 進步 很多、一個 第一次、一個 只 答 2 題 */
  await h.evaluate(() => { const c = CRS.cfg, put = (id, o) => { CRS.crp[id] = Object.assign({ t: c.t, g: 'vs' }, o); };
    put('30405', { n: 8, ok: 6, s: 75, gp: 60, b0: 10, b1: 0, lr: 1 }); put('30406', { n: 8, ok: 8, s: 100, gp: 80 }); put('30407', { n: 2, ok: 2, s: 100, gp: 95, b0: 10, b1: 10 }); });
  await h.waitForTimeout(1600); await h.evaluate(() => crLB());
  const lb = await h.evaluate(() => ({ cls: [].map.call(document.querySelectorAll('#crlbw .crlr'), r => r.getAttribute('data-id')), pg: [].map.call(document.querySelectorAll('#crpg .vsg'), r => r.innerText.replace(/\s+/g, ' ')),
    keep: (document.querySelector('#crpg .vsgk') || {}).textContent || '', w: (() => { const a = document.querySelector('.vsl'), b = document.querySelector('.vsr'); return a && b ? [a.getBoundingClientRect().width, b.getBoundingClientRect().width] : [0, 0]; })(),
    over: (() => { const r = document.querySelector('#crpg').getBoundingClientRect(); return r.right > innerWidth + 1; })() }));
  ok(await h.evaluate(() => /📈 ＋\d/.test((document.querySelector('#crlbw .crlr[data-id="30401"] .vspb') || {}).textContent || '')), tag + ' 全班 排行榜 名字 旁邊 沒有 📈 小 徽章');
  ok(lb.cls.slice(0, 3).join() === '30401,30402,30406' && lb.cls.indexOf('30407') < 0, tag + ' 全班 排行榜 順序 不對 ' + lb.cls.join());
  ok(lb.pg.length >= 1 && /30405/.test(lb.pg[0]) && /📈 ＋62\.5/.test(lb.pg[0]) && !lb.pg.some(x => /30406|30407|30402/.test(x)), tag + ' 進步 排行榜 不對 ' + JSON.stringify(lb.pg));
  ok(/30402/.test(lb.keep), tag + ' 沒有 🛡 保持 滿分 30402 ' + lb.keep);
  ok(!lb.pg.some(x => /上次/.test(x)), tag + ' 進步 排行榜 寫了 上次 幾分 ' + JSON.stringify(lb.pg));
  ok(vp[0] < 1100 || (lb.w[0] > lb.w[1] && lb.w[1] > 300), tag + ' 兩個 排行榜 寬度 不對 ' + lb.w); ok(!lb.over, tag + ' 進步 排行榜 超出 畫面');
  /* 時間 到 ➜ 平板 送 兩 人 ➜ 全班 頒獎 ➜ 進步 之星 */
  await h.evaluate(() => crUp()); await t.waitForTimeout(2500);
  const rec = await t.evaluate(() => window.__VSREC.map(x => x.id + '|' + x.set + '|' + x.n));
  ok(rec.join() === '30401|g3gm_vs-q1|6,30402|g3gm_vs-q1|6', tag + ' 時間 到 送 成績 不對 ' + rec.join());
  /* 第一百四十三次：時間 到 ➜ ① 班級 平均 ➜ ② 全班 錯題 分析（看完 才 解鎖）➜ ③ 老師 按〔🏆 下一步：頒獎 典禮〕才 頒獎 */
  await h.waitForSelector('#wagnx', { timeout: 15000 }).catch(() => E.push(tag + ' 時間 到 沒有 班級 平均')); ok(!(await h.$('#crgl.on .awd')), tag + ' 老師 還沒 按 就 頒獎 了');
  await h.click('#wagnx', { timeout: 3000 }).catch(() => {}); await h.waitForSelector('#wagaw', { timeout: 15000 }).catch(() => E.push(tag + ' 沒有 錯題 分析'));
  for (let i = 0; i < 3; i++) { if (!(await h.evaluate(() => { const a = document.getElementById('wagaw'); return a && a.disabled; }))) break; await h.evaluate(i => { const e = document.querySelector('#wagq') || document.querySelector('[data-wagi="' + i + '"]'); if (e) e.click(); }, i); await h.waitForTimeout(900); }
  ok(await h.evaluate(() => { const a = document.getElementById('wagaw'); return !!a && !a.disabled; }), tag + ' 錯題 看完 還 不能 按 頒獎'); await h.evaluate(() => { const a = document.getElementById('wagaw'); if (a) a.click(); });
  await h.waitForSelector('#crgl.on .awd', { timeout: 15000 }).catch(() => E.push(tag + ' 沒有 全班 頒獎 典禮'));
  await h.waitForSelector('#vsgo', { timeout: 30000 }).catch(() => E.push(tag + ' 全班 頒獎 以後 沒有〔🌟 下一個：進步 之星〕'));
  await h.click('#vsgo').catch(() => {}); await h.waitForSelector('#vsgrow.fin', { timeout: 20000 }).catch(() => E.push(tag + ' 進步 之星 沒有 演完'));
  const gr = await h.evaluate(() => { const g = document.getElementById('vsgrow'); if (!g) return null; return { cls: g.className, aw: !!g.querySelector('.awd'), c: [].map.call(g.querySelectorAll('.grc'), c => c.innerText.replace(/\s+/g, ' ')), keep: g.querySelector('.grkeep').textContent, t: g.querySelector('.grt').textContent,
    fs: Math.min.apply(null, [].map.call(g.querySelectorAll('.grnm,.grpr,.grt'), e => parseFloat(getComputedStyle(e).fontSize))), out: [].filter.call(g.querySelectorAll('.grc'), c => { const r = c.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1 || r.bottom > innerHeight + 1; }).length, end: !!document.getElementById('vsge'), top: g.contains(document.elementFromPoint(innerWidth / 2, innerHeight / 2)) }; });
  ok(gr && gr.top, tag + ' 進步 之星 被 別的 畫面 蓋住');
  ok(gr && /grw/.test(gr.cls) && !gr.aw && gr.c.length >= 1 && /30405/.test(gr.c[gr.c.length - 1] + gr.c.join()) && /進步 之星/.test(gr.t), tag + ' 進步 之星 內容 不對 ' + JSON.stringify(gr).slice(0, 220));
  ok(gr && /30402/.test(gr.keep) && gr.fs >= 20 && !gr.out && gr.end, tag + ' 進步 之星 版面 不對 ' + JSON.stringify(gr && { keep: gr.keep, fs: gr.fs, out: gr.out, end: gr.end }));
  await h.click('#vsge').catch(e => E.push(tag + ' 按不到〔⏹ 結束〕' + e.message.slice(0, 80))); await h.waitForTimeout(1500);
  ok(!(await h.$('#vsgrow')), tag + ' 〔⏹ 結束〕沒有 收起來'); ok(!dget('/rooms/0304/cr').on, tag + ' 〔⏹ 結束〕沒有 寫 on:0 ' + JSON.stringify(dget('/rooms/0304/cr')).slice(0, 80));
  ok(!errs.length, tag + ' 程式 錯誤 ' + errs.slice(0, 2).join('｜'));
  await ctx.close(); }

/* 2026-12-03 第七十次：🎧 聽力（同 一句）＋自然發音 新 考法 */
/* 2026-12-13 第一百一十七次：🧱 第三課〔基本〕6 個 主題（l3b1～6）── 照 主題 順序、只 有 選擇題（聽力 題 兩邊 同 一題）；圖／選項 不 超出 自己 那 一半；12 題 送 成績 */
async function l3bTest(br, vp, room, tp, vm) { const tag = vp.join('×') + ' ' + room + ' 🧱 ' + tp + ' ' + vm;
  const ctx = await ctxOf(br, vp), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  const A = room.slice(1) + '01', B = room.slice(1) + '02';
  await p.addInitScript(INIT, { u: URL0, ids: [A, B], cr: { on: 1, t: 1, set: 'vs', vm, d: 600000, left: 600000, tp, qs: 15, tg: 0 }, hist: {} });
  await p.addInitScript(() => { window.__VSLSNSLOW = 0; });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=' + room);
  await p.waitForSelector('#vok', { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(120); await p.click('#vok');
  const bk = await p.evaluate(() => VS.bk().length); ok(bk === (tp === 'l3b5' ? 34 : 25) /* 第一百二十九次：主題 5 第一百一十九次 多 9 題 書寫 句子（⚔️ 用 選擇題）＝ 34 */, tag + ' 題目 數 不對：' + bk);
  for (let i = 0; i < 12; i++) { const ov = await p.evaluate(() => VS.st().over); if (ov) break;
    await p.waitForFunction(() => { const S = VS.st(); return S.over || (S.cur && !S.cur.rev); }, null, { timeout: 15000 }).catch(() => {});
    const z = await p.evaluate(() => { const o = [], S = VS.st(); [0, 1].forEach(k => { const h = document.getElementById('h' + k).getBoundingClientRect();
      document.querySelectorAll('#h' + k + ' .vb,#h' + k + ' .vq svg').forEach(b => { const r = b.getBoundingClientRect(); if (r.width && (r.left < h.left - 1 || r.right > h.right + 1 || r.bottom > h.bottom + 1)) o.push(k + ' 超出 一半：' + (b.innerText || b.tagName).slice(0, 20)); }); });
      if (/null|undefined/.test(document.body.innerText)) o.push('畫面 有 null／undefined'); return { o, f: S.cur && S.cur.q[0] && S.cur.q[0].f }; });
    z.o.forEach(x => ok(false, tag + ' 第 ' + (i + 1) + ' 題（' + z.f + '）' + x)); ok(1);
    await playRound(p, [i % 3 ? 1 : 0, 1]);
    await p.waitForFunction(() => { const S = VS.st(); return S.over || (S.cur && S.cur.rev); }, null, { timeout: 15000 }).catch(() => ok(0, tag + ' 第 ' + (i + 1) + ' 題 沒有 公布'));
    await waitNext(p, await p.evaluate(() => VS.st().r)); }
  await p.evaluate(() => window.xForce()); await p.waitForTimeout(200);
  const e = await p.evaluate(() => window.__VSREC.map(x => x.set + ':' + x.n));
  ok(e.length === 2 && e.every(x => x.indexOf('g' + room.charAt(1) + 'gm_vs-' + tp + ':') === 0 && +x.split(':')[1] >= 12), tag + ' 成績 不對 ' + e.join(' '));
  ok(!errs.length, tag + ' 程式 錯誤 ' + errs.slice(0, 2).join('｜')); await ctx.close(); }
async function listenTest(br, vp, room, tp, tg) { const tag = vp.join('×') + ' ' + room + ' 🎧 ' + tp + (tg ? ' 〔' + tg + ' 年級 的 題目〕' : '');
  const ctx = await ctxOf(br, vp), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  const A = room.slice(1) + '01', B = room.slice(1) + '02';
  await p.addInitScript(INIT, { u: URL0, ids: [A, B], cr: { on: 1, t: 1, set: 'vs', vm: 'e', d: 600000, left: 600000, tp, qs: 15, tg: tg || 0 }, hist: {} });
  await p.addInitScript(() => { window.__VSLSNSLOW = 1; });
  const scr = []; p.on('request', r => { if (/\/vs\/t\/\d_/.test(r.url())) scr.push(r.url().replace(/.*\/t\//, '')); });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=' + room);
  await p.waitForSelector('#vok', { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(120); await p.click('#vok');
  await p.waitForFunction(() => { const S = VS.st(); return S && S.cur && S.cur.wait; }, null, { timeout: 8000 }).catch(() => {});
  await p.waitForFunction(() => !document.getElementById('vspk').hidden, null, { timeout: 9000 }).catch(() => {});
  const w = await p.evaluate(() => { const S = VS.st(), sp = document.getElementById('vspk'), r = sp.getBoundingClientRect(), ov = [], F = S.cur.ord[0];
    document.querySelectorAll('#h' + F + ' .vb,#h' + F + ' .vq,#h' + F + ' .vst').forEach(e => { const b = e.getBoundingClientRect(); if (b.right > r.left + 2 && b.left < r.right - 2 && b.bottom > r.top + 2 && b.top < r.bottom - 2) ov.push(e.className); });
    VS.tap(0, 0); VS.tap(1, 0); const c = S.cur; window.__VSLSNSLOW = 0; return { F, wait: !!c.wait, sp: !sp.hidden && r.width >= 100, wt: document.querySelectorAll('.vb.wait').length, pick: [c.q[0].pick, c.q[1].pick], same: c.q[0].i === c.q[1].i || VS.bk()[c.q[0].i].au === VS.bk()[c.q[1].i].au && !!VS.bk()[c.q[0].i].au, cov: !!document.querySelector('#h' + (1 - F) + ' .vcov') && !document.querySelector('#h' + F + ' .vcov'), ov }; });
  ok(w.F === 0 && w.cov, tag + ' 第 1 題 不是 左邊 先 聽、右邊 沒有 蓋 起來 ' + JSON.stringify(w)); ok(w.wait && w.sp && w.wt >= 4, tag + ' 沒有 大 喇叭／選項 沒有 先 鎖住 ' + JSON.stringify(w));
  ok(w.pick[0] == null && w.pick[1] == null, tag + ' 還在 唸 就 可以 選'); ok(!w.same, tag + ' 兩邊 同 一題（老師 2026-12-29：一定 不同）'); ok(!w.ov.length, tag + ' 大 喇叭 蓋到 ' + w.ov.slice(0, 3).join('、'));
  /* 第九十二次：🔤 字母 的 聲音 ── 選項（注音 方塊＋字母）不 超出 按鈕、按鈕 不 超出 自己 那 一半；基礎 有 注音＋KK、進階 沒有 */
  if (/^ph(az|s|m1)/.test(tp)) { const z = await p.evaluate(() => { const o = []; [0, 1].forEach(k => { const h = document.getElementById('h' + k).getBoundingClientRect();
      document.querySelectorAll('#h' + k + ' .vb').forEach(b => { const r = b.getBoundingClientRect(); if (r.left < h.left - 1 || r.right > h.right + 1 || r.bottom > h.bottom + 1) o.push(k + ' 按鈕 超出 一半');
        b.querySelectorAll('.vaz,.vazL').forEach(e => { const c = e.getBoundingClientRect(); if (c.right > r.right + 1 || c.left < r.left - 1) o.push(k + ' 字 超出 按鈕 ' + b.innerText.replace(/\s+/g, ' ')); }); }); });
      return { o, zz: document.querySelectorAll('#h0 .vazz').length, kk: document.querySelectorAll('#h0 .vazz small').length, fs: Math.min.apply(null, [].map.call(document.querySelectorAll('.vazL'), e => parseFloat(getComputedStyle(e).fontSize)).concat([99])) }; });
    z.o.forEach(x => ok(false, tag + ' ' + x)); const bs = /b$/.test(tp) || tp === 'phm1', sm = /phazs/.test(tp);
    if (!sm) { ok(bs ? z.zz >= 2 && z.kk >= 2 : z.zz === 0, tag + (bs ? ' 基礎 沒有 注音／KK ' : ' 進階 出現 注音 ') + JSON.stringify(z)); ok(z.fs >= 24, tag + ' 字母 太 小 ' + z.fs); } }
  if (/^(phgo|phh4)/.test(tp)) for (let i = 0; i < 6; i++) { const z = await p.evaluate(() => { const o = []; document.querySelectorAll('.vb').forEach(b => { const r = b.getBoundingClientRect(); b.querySelectorAll('.vazL,.gok,.gos').forEach(e => { const c = e.getBoundingClientRect(); if (c.right > r.right - 1 || c.left < r.left || c.bottom > r.bottom || c.top < r.top) o.push(b.innerText.replace(/\s+/g, ' ')); }); }); return o; }); ok(!z.length, tag + ' 字 超出 按鈕 ' + z.join('、')); if (i < 5) { await playRound(p, [0, 0]); await p.waitForFunction(() => { const S = VS.st(); return S.over || (S.cur && S.cur.rev); }, null, { timeout: 15000 }); await waitNext(p, await p.evaluate(() => VS.st().r)); } }
  const bk = await p.evaluate(() => VS.bk().length);
  if (/^(lis|phl1|phl3|phbk|phaz.*|phm\d|phs.*|phgo.|phh4.*)$/.test(tp)) ok(await p.evaluate(() => VS.bk().every(q => q.ls)), tag + ' 不是 每 一題 都 是 聽力');
  /* 一回 最多 10 題：第 10 題 公布 完 ＝ 結束、送 成績 */
  for (let i = 0; i < 12; i++) { const ov = await p.evaluate(() => VS.st().over); if (ov) break; await playRound(p, [i % 3 ? 1 : 0, 1]);
    await p.waitForFunction(r => { const S = VS.st(); return S.over || (S.cur && S.cur.rev); }, null, { timeout: 15000 }); await waitNext(p, await p.evaluate(() => VS.st().r)); }
  /* 第一百零一次（老師 1 甲、2 乙）：目標 10 題 做完 不 停 ➜ 繼續 出 題 到 時間 到（xForce）、全部 送 */
  const e0 = await p.evaluate(() => ({ over: VS.st().over, r: VS.st().r, gd: VS.st().gd, txt: document.getElementById('vrnd').textContent }));
  ok(!e0.over && e0.r >= 12 && e0.gd && /挑戰/.test(e0.txt), tag + ' 目標 10 題 做完 沒有 繼續 ' + JSON.stringify(e0));
  await p.evaluate(() => window.xForce()); await p.waitForTimeout(200);
  const e = await p.evaluate(() => ({ over: VS.st().over, r: VS.st().r, end: !!document.querySelector('.vh.endh'), rec: window.__VSREC.map(x => x.set + ':' + x.n) }));
  ok(e.over && e.end, tag + ' 時間 到 沒有 結束 ' + JSON.stringify(e)); ok(e.rec.length === 2 && e.rec.every(x => /gm_vs-/.test(x) && +x.split(':')[1] >= 12), tag + ' 成績 不對 ' + e.rec.join(' '));
  /* 第九十三次 H：別的 年級 的 題目 ＝ 載入 t/那個年級_主題.js、成績 ＝ 自己 年級＋vs-o主題 */
  const g0 = +room.charAt(1); ok(scr.indexOf((tg || g0) + '_' + tp + '.js') >= 0, tag + ' 載入 的 題目 檔 不對 ' + scr.join(' '));
  ok(e.rec.every(x => x.indexOf('g' + g0 + 'gm_vs-' + (tg && tg !== g0 ? 'o' : '') + tp + ':') === 0), tag + ' 成績 代號 不對 ' + e.rec.join(' '));
  ok(bk >= 10, tag + ' 題目 不夠 10 題 ' + bk); ok(!errs.length, tag + ' 程式 錯誤 ' + errs.slice(0, 2).join('｜'));
  await ctx.close(); }

/* 2026-12-03 第七十一次：🔓 拖曳 題 —— 左邊 真的 用 手指（滑鼠）拖：方塊 ➜ 空格、空格 ➜ 空格 互相 交換、拖 出去 ＝ 拿 回來；右邊 用 點 的；版面 不 超出 自己 那 一半 */
async function dragTest(br, vp, room) { const tag = vp.join('×') + ' ' + room + ' 🔓 拖曳';
  const ctx = await ctxOf(br, vp), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  const A = room.slice(1) + '01', B = room.slice(1) + '02';
  await p.addInitScript(INIT, { u: URL0, ids: [A, B], cr: { on: 1, t: 1, set: 'vs', vm: 'e', d: 600000, left: 600000, tp: 'dg', qs: 10 }, hist: {} });
  await p.addInitScript(() => { window.__VSTMIN = 1; });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=' + room);
  await p.waitForSelector('#vok', { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(120); await p.click('#vok');
  for (let r = 0; r < 3; r++) {
    await p.waitForFunction(() => { const S = VS.st(); return S && S.cur && !S.cur.rev && document.querySelector('#h0 .vds') && document.querySelector('#h1 .vds'); }, null, { timeout: 15000 });
    const L = await p.evaluate(() => { const o = [], vw = innerWidth; [0, 1].forEach(k => { const h = document.getElementById('h' + k).getBoundingClientRect();
      document.querySelectorAll('#h' + k + ' .vds,#h' + k + ' .vdc,#h' + k + ' .vdx,#h' + k + ' .vdok').forEach(e => { const b = e.getBoundingClientRect(); if (b.left < h.left - 1 || b.right > h.right + 1 || b.bottom > h.bottom + 1) o.push(k + ' 超出 自己 那 一半：' + e.className + ' ' + e.textContent.slice(0, 8)); });
      document.querySelectorAll('#h' + k + ' .vdx').forEach(x => { const s = x.querySelector('.vds'), w = x.querySelector('b'); if (!s) return; const a = s.getBoundingClientRect(), c = w.getBoundingClientRect();
        if (Math.abs((a.left + a.right) / 2 - (c.left + c.right) / 2) > 3 || a.top < c.bottom - 2) o.push(k + ' 空格 不在 ' + w.textContent + ' 正下方'); });
      if (document.querySelectorAll('#h' + k + ' .vdc').length < 3) o.push(k + ' 中文 方塊 太 少'); });
      if (document.documentElement.scrollWidth > vw + 1) o.push('整頁 左右 捲動'); return o; });
    L.forEach(x => ok(false, tag + ' 第 ' + (r + 1) + ' 題 ' + x)); n += 4;
    const q0 = await p.evaluate(() => { const S = VS.st(), B = VS.bk(); return B[S.cur.q[0].i].dg; }), center = async sel => { const b = await p.locator(sel).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
    const drag = async (from, to) => { const [x0, y0] = await center(from), [x1, y1] = await center(to); await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move((x0 + x1) / 2, (y0 + y1) / 2, { steps: 4 }); await p.mouse.move(x1, y1, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(40); };
    const val = k => p.evaluate(k => [].map.call(document.querySelectorAll('#h' + k + ' .vds'), s => s.textContent), k);
    /* 左邊：照 正確 答案 一個 一個 拖 */
    for (let i = 0; i < q0.ans.length; i++) { const idx = await p.evaluate(([a]) => [].findIndex.call(document.querySelectorAll('#h0 .vdc'), b => b.textContent === a && !b.classList.contains('used')), [q0.ans[i]]);
      await drag('#h0 .vdc >> nth=' + idx, '#h0 .vds[data-n="' + i + '"]'); }
    let v = await val(0); ok(JSON.stringify(v) === JSON.stringify(q0.ans), tag + ' 拖 了 沒有 放進 空格 ' + JSON.stringify(v) + ' ≠ ' + JSON.stringify(q0.ans));
    if (q0.ans.length > 1) { await drag('#h0 .vds[data-n="0"]', '#h0 .vds[data-n="1"]'); v = await val(0); ok(v[0] === q0.ans[1] && v[1] === q0.ans[0], tag + ' 空格 互相 拖 沒有 交換 ' + JSON.stringify(v));
      await drag('#h0 .vds[data-n="1"]', '#h0 .vds[data-n="0"]'); v = await val(0); ok(v[0] === q0.ans[0] && v[1] === q0.ans[1], tag + ' 換 回來 不對 ' + JSON.stringify(v)); }
    /* 拖 出去 ＝ 拿 回來；再 拖 回去 */
    { const hb = await p.locator('#h0 .vfh,#h0 .vtb').first().boundingBox(); const [x0, y0] = await center('#h0 .vds[data-n="0"]'); await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x0, hb.y + 4, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(40);
      v = await val(0); ok(v[0] === '', tag + ' 拖 出去 沒有 拿 回來 ' + JSON.stringify(v));
      ok(await p.evaluate(() => document.querySelector('#h0 .vdok').disabled), tag + ' 沒 放滿 也 可以 按 確定');
      const idx = await p.evaluate(([a]) => [].findIndex.call(document.querySelectorAll('#h0 .vdc'), b => b.textContent === a && !b.classList.contains('used')), [q0.ans[0]]);
      await p.click('#h0 .vdc >> nth=' + idx); v = await val(0); ok(v[0] === q0.ans[0], tag + ' 點 方塊 沒有 放進 第一個 空格 ' + JSON.stringify(v)); }
    /* 右邊：點 方塊（照 方塊 順序 ＝ 多半 是 錯 的）*/
    const nR = await p.evaluate(() => document.querySelectorAll('#h1 .vds').length);
    for (let i = 0; i < nR; i++) await p.click('#h1 .vdc:not(.used) >> nth=0');
    const right = await p.evaluate(() => { const S = VS.st(), B = VS.bk(), q = B[S.cur.q[1].i].dg; return JSON.stringify([].map.call(document.querySelectorAll('#h1 .vds'), s => s.textContent)) === JSON.stringify(q.ans); });
    await p.click('#h0 .vdok'); await p.click('#h1 .vdok');
    await p.waitForFunction(() => { const S = VS.st(); return S.cur && S.cur.rev && document.querySelector('#h0.fb') && document.querySelector('#h1.fb'); }, null, { timeout: 8000 }).catch(() => {});
    const f = await p.evaluate(() => ({ a: document.getElementById('h0').className, b: document.getElementById('h1').className, me: (document.querySelector('#h1 .vme s') || {}).textContent || '', gl: document.querySelectorAll('#h0 .vgl .w').length, zh: [].every.call(document.querySelectorAll('#h0 .vgl .w:not(.pu) small'), s => /\S/.test(s.textContent)) }));
    ok(/good/.test(f.a), tag + ' 左邊 放 對 了 不是 答對 ' + f.a); ok(right ? /good/.test(f.b) : /bad/.test(f.b) && f.me.length > 0, tag + ' 右邊 答錯頁 沒有「你 放 的」' + f.b + ' ' + f.me);
    ok(f.gl >= 2 && f.zh, tag + ' 答對頁 沒有 逐字 中文');
    await waitNext(p, await p.evaluate(() => VS.st().r)); }
  await p.evaluate(() => window.xForce()); await p.waitForTimeout(200);
  const e = await p.evaluate(() => window.__VSREC.map(x => x.set + ':' + x.n));
  ok(e.length === 2 && e.every(x => /gm_vs-dg:/.test(x)), tag + ' 成績 不對 ' + e.join(' ')); ok(await p.evaluate(() => VS.T() >= 30000), tag + ' 一題 不到 30 秒');
  ok(!errs.length, tag + ' 程式 錯誤 ' + errs.slice(0, 2).join('｜'));
  await ctx.close(); }

/* 2026-12-11 第一百零五次 D：✍️ 字母 書寫 —— 真的 用 滑鼠 照 標準 筆畫 寫：左邊 寫 對、右邊 寫 錯；聽 的 時候 寫 不 進去；版面 不 超出 自己 那 一半；答錯頁 有 正確 寫法 */
async function hwTest(br, vp, room, tp) { const tag = vp.join('×') + ' ' + room + ' ✍️ ' + tp;
  const ctx = await ctxOf(br, vp), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  const A = room.slice(1) + '01', B = room.slice(1) + '02', HWT = require('../g3mid/_hw.js').HW.T;
  await p.addInitScript(INIT, { u: URL0, ids: [A, B], cr: { on: 1, t: 1, set: 'vs', vm: 'e', d: 600000, left: 600000, tp, qs: 15 }, hist: {} });
  await p.addInitScript(() => { window.__VSLSNSLOW = 1; window.__VSTMIN = 1; });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=' + room);
  await p.waitForSelector('#vok', { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(120); await p.click('#vok');
  await p.waitForFunction(() => { const S = VS.st(); return S && S.cur && S.cur.wait && document.querySelector('#h1 .vpad canvas'); }, null, { timeout: 8000 }).catch(() => {});
  const draw = async (k, ch) => { const r = await p.evaluate(k => { const c = document.querySelector('#h' + k + ' .vpad canvas').getBoundingClientRect(); return { x: c.left, y: c.top, u: c.height / 3.5, w: c.width }; }, k);
    const st = HWT[ch][0], xs = [].concat(...st.map(s => s.map(q => q[0]))), ox = (r.w / r.u - (Math.max(...xs) - Math.min(...xs))) / 2 - Math.min(...xs);
    for (const s of st) { await p.mouse.move(r.x + (s[0][0] + ox) * r.u, r.y + (s[0][1] + .25) * r.u); await p.mouse.down();
      for (const q of s.slice(1)) await p.mouse.move(r.x + (q[0] + ox) * r.u, r.y + (q[1] + .25) * r.u, { steps: 2 }); await p.mouse.up(); } };
  /* 聽 的 時候 寫 不 進去 */
  const w0 = await p.evaluate(() => VS.st().cur.wait); await draw(0, 'o');
  const lk = await p.evaluate(() => VS.st().cur.q[0].pad.empty());
  ok(w0 && lk, tag + ' 還在 唸 就 可以 寫');
  await p.waitForFunction(() => { const S = VS.st(); return S.cur && !S.cur.wait; }, null, { timeout: 15000 });
  const L = await p.evaluate(() => { const o = []; [0, 1].forEach(k => { const h = document.getElementById('h' + k).getBoundingClientRect();
      document.querySelectorAll('#h' + k + ' .vpad canvas,#h' + k + ' .vhwb button,#h' + k + ' .vq').forEach(e => { const r = e.getBoundingClientRect(); if (r.left < h.left - 1 || r.right > h.right + 1 || r.bottom > h.bottom + 1 || r.top < h.top - 1) o.push(k + ' 超出 一半 ' + e.className + ' ' + Math.round(r.bottom) + '>' + Math.round(h.bottom)); });
      document.querySelectorAll('#h' + k + ' .vhwb button').forEach(b => { if (b.getBoundingClientRect().height < 60) o.push(k + ' 按鈕 太 小'); });
      const c = document.querySelector('#h' + k + ' .vpad canvas').getBoundingClientRect(); if (c.height < 150) o.push(k + ' 寫字 格 太 小 ' + Math.round(c.height)); }); return { o, want: VS.bk()[VS.st().cur.q[0].i].hw, w1: VS.bk()[VS.st().cur.q[1].i].hw, same: VS.st().cur.q[0].i === VS.st().cur.q[1].i }; });
  L.o.forEach(x => ok(false, tag + ' ' + x)); ok(!L.same && L.want !== L.w1, tag + ' 兩邊 同 一題 ' + L.want + '/' + L.w1);
  const bad = L.w1.toLowerCase() === 'o' ? 'x' : (L.w1 === L.w1.toUpperCase() ? 'O' : 'o');
  await draw(0, L.want); await p.click('#h0 .vhwb .go'); await p.waitForFunction(() => !VS.st().cur.q[1].wt, null, { timeout: 20000 }); await draw(1, bad); await p.click('#h1 .vhwb .go');
  await p.waitForFunction(() => VS.st().cur.rev, null, { timeout: 8000 }).catch(() => {});
  const R = await p.evaluate(() => { const S = VS.st(); return { pk: S.cur.q.map(c => c.pick), my: S.cur.q[1].my, c0: !!document.querySelector('#h0 .vhwok canvas'), c1: !!document.querySelector('#h1 .vhwok canvas'), me: (document.querySelector('#h1 .vhwme') || {}).textContent || '', g0: document.getElementById('h0').className }; });
  ok(R.pk[0] === 0, tag + ' 寫 對 的 ' + L.want + ' 被 判 錯 ' + JSON.stringify(R)); ok(R.pk[1] === 1, tag + ' 寫 錯 的 ' + bad + '（要 ' + L.w1 + '）被 判 對');
  ok(R.c0 && R.c1, tag + ' 答對頁／答錯頁 沒有 正確 寫法'); ok(/寫成|看不出|頂天|點|一橫|格/.test(R.me), tag + ' 答錯頁 沒有 說 錯 在 哪裡 ' + R.me);
  const ov = await p.evaluate(() => [0, 1].map(k => { const h = document.getElementById('h' + k); return h.scrollHeight > h.clientHeight + 4; }));
  ok(!ov[0] && !ov[1], tag + ' 公布 頁 放不下 ' + ov);
  /* 一回 10 題 ＋ 繼續 到 時間 到 ➜ 兩 人 成績 */
  await p.evaluate(() => { window.__VSLSNSLOW = 0; });
  for (let i = 0; i < 14; i++) { const r0 = await p.evaluate(() => VS.st().r); await waitNext(p, r0);
    const done = await p.evaluate(() => VS.st().over); if (done) break;
    for (const k of await p.evaluate(() => VS.st().cur.ord || [0, 1])) { await p.waitForFunction(k => { const S = VS.st(); return S.over || S.cur.rev || !S.cur.q[k].wt; }, k, { timeout: 20000 }); await p.evaluate(([i, k]) => { VS.tap(k, k ? 1 : i % 3 ? 0 : 1); }, [i, k]); } }
  await p.evaluate(() => window.xForce()); await p.waitForTimeout(200);
  const e = await p.evaluate(() => window.__VSREC.map(x => x.set + ':' + x.n));
  ok(e.length === 2 && e.every(x => x.indexOf('g' + room.charAt(1) + 'gm_vs-' + tp + ':') === 0 && +x.split(':')[1] >= 12), tag + ' 成績 不對 ' + e.join(' '));
  ok(await p.evaluate(() => VS.T() >= 20000), tag + ' 一題 不到 20 秒'); ok(!errs.length, tag + ' 程式 錯誤 ' + errs.slice(0, 2).join('｜'));
  await ctx.close(); }

(async () => { const srv = await serve(), br = await chromium.launch();
  /* 2026-12-18：VSPROG=1 ＝ 每 一段 量 完 在 stderr 印「第 幾 段、花 幾 秒」（整支 要 跑 很久，用 這個 看 是 哪 一段 慢；不 影響 量測 結果）*/
  if (process.env.VSPROG) { const T0 = Date.now(); let k = 0; const wrap = (nm, f) => async (...a) => { const t = Date.now(); try { return await f(...a); } finally { console.error('[' + (++k) + '] ' + nm + ' ' + a.slice(1).map(x => JSON.stringify(x)).join(' ') + '：' + Math.round((Date.now() - t) / 1000) + ' 秒（累計 ' + Math.round((Date.now() - T0) / 1000) + ' 秒、' + n + ' 項、' + E.length + ' 失敗）'); } };
    tablet = wrap('tablet', tablet); loginTest = wrap('loginTest', loginTest); host = wrap('host', host); l3bTest = wrap('l3bTest', l3bTest); listenTest = wrap('listenTest', listenTest); dragTest = wrap('dragTest', dragTest); hwTest = wrap('hwTest', hwTest); }
  /* 第一百二十八次：VSPART=0/4 ＝ 整支 約 100 段 分 成 4 份、只 跑 第 0 份（0～3 各 跑 一次 ＝ 全部 量 過；一份 一份 跑 才 不會 超過 時間 上限）。每 一段 都 是 自己 開 新 的 分頁，互相 不 影響 */
  if (process.env.VSPART) { const [pk, pn] = process.env.VSPART.split('/').map(Number); let pi = 0; const part = f => async (...a) => (pi++ % pn === pk ? f(...a) : undefined);
    tablet = part(tablet); loginTest = part(loginTest); host = part(host); l3bTest = part(l3bTest); listenTest = part(listenTest); dragTest = part(dragTest); hwTest = part(hwTest); }
  const ONLY = process.env.VSONLY;   /* VSONLY=phaz ＝ 只 量 字母 的 聲音 主題 */
  if (!ONLY) {
  for (const vp of [[1024, 768], [768, 1024], [1920, 1080]]) for (const vm of ['e', 'c']) await tablet(br, vp, vp[0] === 768 && vm !== 'e' ? '0402' : '0304', vm);
  /* 第五十五次 第 7 點：任何 主題 */ await tablet(br, [1024, 768], '0304', 'e', { tp: 'sg1', qs: 12 }); await tablet(br, [768, 1024], '0402', 'c', { tp: 'ri1_1' }); await tablet(br, [1920, 1080], '0402', 'e', { tp: 'rx4' });
  /* 第六十九次：課本、期末、自然發音 主題 */ for (const [sz, cl, tp] of [[[1024, 768], '0304', 'xl34-x25_m'], [[768, 1024], '0304', 'xl34-x25_cd'], [[1920, 1080], '0304', 'xg3f-f25_q8'], [[768, 1024], '0402', 'xg4f-f25_m'], [[1024, 768], '0402', 'xg4f-f25_l3'], [[1920, 1080], '0402', 'phzy'], [[768, 1024], '0304', 'phl3'], [[1024, 768], '0304', 'phbk'], [[1024, 768], '0304', 'lis'], [[768, 1024], '0402', 'lis'], [[1920, 1080], '0304', 'phl1']]) await tablet(br, sz, cl, 'c', { tp });
  }
  for (const [vp, cl, tp] of [[[1024, 768], '0304', 'lis'], [[768, 1024], '0402', 'lis'], [[1920, 1080], '0304', 'phl3'], [[1024, 768], '0402', 'phbk'],
    /* 第九十二次：🔤 字母 的 聲音 18 個 主題 */ ...['p1', 'i1', 's1', 'p2', 'i2', 's2', 'p3', 'i3', 's3'].map((id, j) => [[[1024, 768], [768, 1024], [1920, 1080]][j % 3], j % 2 ? '0402' : '0304', 'phaz' + id + 'b']).concat(['p1', 'i1', 's1', 'p2', 'i2', 's2', 'p3', 'i3', 's3'].map((id, j) => [[[768, 1024], [1920, 1080], [1024, 768]][j % 3], j % 2 ? '0304' : '0402', 'phaz' + id + 'a']))].filter(x => !ONLY || x[2].indexOf(ONLY) === 0)) await listenTest(br, vp, cl, tp);
  /* 第九十三次 A：🗺️ 拼音 地圖 8 階段＋🔤 44 音 10 關 ✕ 基礎／進階；H：三年級 班 玩 四年級 的 題目、四年級 班 玩 三年級 的 */
  const VP3 = [[1024, 768], [768, 1024], [1920, 1080]], NEW = ['phm1', 'phm2', 'phm3', 'phm4', 'phm5', 'phm6', 'phm7', 'phm8'].concat(...['v1', 'v2', 'vr1', 'v3', 'v4', 'vr2', 'va', '3', '4', '5'].map(id => ['phs' + id + 'b', 'phs' + id + 'a']));
  for (const [j, tp] of NEW.entries()) if (!ONLY || tp.indexOf(ONLY) === 0) await listenTest(br, VP3[j % 3], j % 2 ? '0402' : '0304', tp);
  /* 2026-12-24 第一百四十六次：🤖 從 CVC 到 課本單字（4 個 主題）*/
  if (!ONLY || ONLY === 'phgo') for (const [vp, cl, tp] of [[VP3[0], '0304', 'phgob'], [VP3[1], '0402', 'phgob'], [VP3[2], '0304', 'phgob'], [VP3[0], '0402', 'phgoa'], [VP3[1], '0304', 'phgoa'], [VP3[2], '0402', 'phgoa'], [VP3[0], '0304', 'phgo3'], [VP3[1], '0304', 'phgo3'], [VP3[2], '0402', 'phgo4'], [VP3[1], '0402', 'phgo4']]) await listenTest(br, vp, cl, tp);
  /* 2026-12-25 第一百五十次：🎰 拼音拉霸機（三、四年級各 13 個主題；每一題的畫面在 vs/_verify_h4.js）*/
  for (const [j, [cl, tp]] of ['e', 'o', 'a', 'i', 'u', 'x', 'v1', 'v2', 'v3'].map((k, i) => [i % 2 ? '0402' : '0304', 'phh4' + k]).concat(['31', '32', '33', '34'].map(k => ['0304', 'phh4' + k]), ['41', '42', '43', '44'].map(k => ['0402', 'phh4' + k])).entries()) if (!ONLY || tp.indexOf(ONLY) === 0) await listenTest(br, VP3[j % 3], cl, tp);
  if (!ONLY || ONLY === 'H') { await listenTest(br, [1024, 768], '0304', 'phm2', 4); await listenTest(br, [768, 1024], '0402', 'lis', 3); await listenTest(br, [1920, 1080], '0402', 'phazp1b', 3); }
  if (!ONLY) {
  /* 第七十一次：🔓 拖曳、📖 短文 */ for (const [vp, cl] of [[[1024, 768], '0304'], [[768, 1024], '0402'], [[1920, 1080], '0402']]) await dragTest(br, vp, cl);
  await tablet(br, [1024, 768], '0402', 'e', { tp: 'rd' }); await tablet(br, [768, 1024], '0402', 'c', { tp: 'rd' });
  await tablet(br, [1024, 768], '0402', 'e'); await tablet(br, [1024, 768], '0311', 'e', { solo: 1 }); await loginTest(br);
  for (const vp of [[1920, 1080], [1024, 768]]) await host(br, vp); }
  /* 2026-12-10 第九十九次：🧩 句子 的 秘密 ⚔️（四年級；三年級 班 用〔四年級 的 題目〕）*/
  if (!ONLY || ONLY === 'r2s') { for (const [vp, cl, vm, tp, tg] of [[[1024, 768], '0402', 'e', 'r2s'], [[768, 1024], '0402', 'c', 'r2v'], [[1920, 1080], '0402', 'e', 'r2v'], [[1024, 768], '0402', 'c', 'r2s'], [[768, 1024], '0304', 'e', 'r2s', 4], [[1920, 1080], '0304', 'c', 'r2v', 4]]) await tablet(br, vp, cl, vm, { tp, tg }); }
  if (ONLY === 'LOGIN') await loginTest(br);
  if (!ONLY || ONLY === 'HW') { const VP3b = [[1024, 768], [768, 1024], [1920, 1080]]; let j = 0; for (const tp of ['hwa', 'hwf', 'hwm']) for (const vp of VP3b) await hwTest(br, vp, j++ % 2 ? '0402' : '0304', tp); }
  if (!ONLY || ONLY === 'L3B') { const V = [[1024, 768], [768, 1024], [1920, 1080]]; for (let n = 1; n <= 6; n++) await l3bTest(br, V[(n - 1) % 3], n % 2 ? '0304' : '0402', 'l3b' + n, n % 2 ? 'e' : 'c'); }
  if (ONLY === 'HOST') for (const vp of [[1920, 1080], [1024, 768]]) await host(br, vp);
  await br.close(); srv.close();
  E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' ⚔️ 左右 對戰：' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0); })();
