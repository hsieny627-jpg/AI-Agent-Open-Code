/* live/_verify_end.js — 2026-12-21 第一百四十三次：🔒 結束鎖（優化計畫 第三節 (4)）。只印 失敗 和 一行 總結。
 *   node live/_verify_end.js            ＝ 新 的（每一頁 ✕ 5 種 情況 都 要 鎖、沒 聲音、點 不 到 後面）
 *   OLD=1 node live/_verify_end.js      ＝ 舊 的 樣子（關掉 結束鎖）：只 印「哪一頁 哪一種 情況 還 能 點 到 題目」給 老師 看
 * 假 Firebase（https://fake.test）、假 成績 伺服器（script.test）；小 伺服器 跟 GitHub Pages 一樣 不 送 底線 開頭 的 檔；絕對 不 連 真的。 */
/* 只 量 幾頁（可以 同時 開 幾個 一起 量）：PG=vs,spell；只量一種情況：SC=時間到（結束｜時間到｜斷線中時間到｜重新整理｜離開再進來）；ROOT=資料夾 ＝ 量另一個資料夾的網頁（例：正式版）*/
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = process.env.ROOT || path.join(__dirname, '..'), E = [], OLDL = []; let n = 0, HTTP = ''; const OLD = !!process.env.OLD;
function serve() { return new Promise(ok => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json' };
  const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (/\/_[^/]*$/.test(u)) { r.writeHead(404); r.end(); return; } const f = path.join(ROOT, u); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; ok(s); }); }); }
const DB = {}; const seg = p => p.replace(/^\/+|\.json$/g, '').split('/').filter(Boolean);
function dget(p) { let o = DB; for (const k of seg(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; }
function dset(p, v, patch) { const S = seg(p); let o = DB; for (let i = 0; i < S.length - 1; i++) { if (typeof o[S[i]] !== 'object' || o[S[i]] === null) o[S[i]] = {}; o = o[S[i]]; } const k = S[S.length - 1];
  if (patch && typeof o[k] === 'object' && o[k]) Object.assign(o[k], v); else if (v === null) delete o[k]; else o[k] = v; }
let OFFLINE = false;
const PAGES = [
  ['三年級 複習 25 題', 'g3mid/index.html', '0304', { set: 'x25', m: 'self', gs: [], deck: [] }],
  ['四年級 複習 25 題', 'midterm/index.html', '0402', { set: 'x25', m: 'self', gs: [], deck: [] }],
  ['⚔️ 左右 對戰', 'vs/index.html', '0304', { set: 'vs', vm: 'e', qs: 15, vn: 10 }],
  ['三年級 第三、四課 25 題', 'g3l34/index.html', '0304', { set: 'l34' }],
  ['四年級 第三、四課 25 題', 'g4l34/index.html', '0402', { set: 'l34' }],
  ['三年級 期末句型 25 題', 'g3sent/index.html', '0304', { set: 'se', sp: 'a' }],
  ['四年級 期末句型 25 題', 'g4sent/index.html', '0402', { set: 'se', sp: 'a' }],
  ['第三課〔基本〕主題 1', 'g3l3/b1/index.html', '0304', { set: 'l3b', pk: '1', sp: 'a' }],
  ['🏁 CVC 25 題', 'phonics/games.html', '0304', { set: 'c25' }],
  ['🗺️ 拼音 地圖 遊戲', 'phonics/map.html', '0304', { set: 'pm', pk: 'srA' }],
  ['🎰 拼音拉霸機', 'phonics/map4.html', '0304', { set: 'h4', pk: 'e' }],
  ['🎮 拼字遊戲：從 CVC 到課本單字', 'phonics/go.html', '0304', { set: 'go', pk: 'g3' }],
  ['🧩 句子 的 秘密', 'review2/secret.html', '0402', { set: 'r2s', pk: '1' }],
  ['🏅 拼字 比賽 練習', 'spell/index.html', '0304', { set: 'spl', pk: '1', sm: 'ty' }],
  ['🎤 字母的聲音（安靜聽）', 'snd/index.html', '0304', { set: 'snd', pk: 'a', ph: 2, two: 0, sm: 'a' }],
  ['🎤 字母的聲音（錄音）', 'snd/index.html', '0304', { set: 'snd', pk: 'o', ph: 1, two: 0, sm: 'b' }],
  ['🔠 A～Z（時間 到 不 鎖）', 'g3mid/index.html', '0304', { set: 'az', as: 25 }],
];
async function ctxOf(br, vp) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { if (r.request().method() === 'GET' && /\/rooms\/9000\/r2plon\.json$/.test(r.request().url())) return r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: 'null' });   /* Review 2 的網頁本來就會讀的開關（只讀）➜ 給假的 */ let w = ''; try { w = new URL(r.request().frame().url()).pathname; } catch (e) { } E.push('想 連 真的：' + r.request().method() + ' ' + r.request().url().slice(0, 110) + '（' + w + '）'); r.abort(); });
  await ctx.addInitScript(o => { window.__SCNOJIT = 1; window.__NOTUT = 1; window.__NOUNLOCK = 1; window.__NODFXI = 1; window.__NOSNH = 1; window.__NOWB = 1; window.__NOGO = 1; window.__NORVA = 1; if (o) window.__NOENDLOCK = 1;
    Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true }); Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {}, configurable: true });
    window.__PLAYING = 0; const P0 = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.pause = function () { this.__on = 0; }; HTMLMediaElement.prototype.play = function () { const a = this; a.__on = 1; window.__LASTA = a; setTimeout(() => { if (a.__on) { a.__on = 0; a.onended && a.onended(); } }, 4000); return Promise.resolve(); };
    window.__R2OPEN = 1; document.addEventListener('click', e => { const L = document.getElementById('xendL'); if (L && L.contains(e.target)) return; window.__CLK = (window.__CLK || 0) + 1; }); }, OLD);
  await ctx.route(/fake\.test/, async r => { if (OFFLINE) { r.abort(); return; } const u = new URL(r.request().url()), m = r.request().method(); let b = null;
    if (m === 'GET') { b = dget(u.pathname); /* 2026-12-23 第一百四十五次：跟 真的 Firebase 一樣，shallow=true ＝ 每 一格 只 回 true（以前 假 伺服器 沒 模仿 ➜ 410 班 全班 一 進去 就 被 鎖 沒 抓到）*/ if (/shallow=true/.test(u.search) && b && typeof b === 'object') b = Object.fromEntries(Object.keys(b).map(k => [k, true])); } else { const v = m === 'DELETE' ? null : JSON.parse(r.request().postData() || 'null'); dset(u.pathname, v, m === 'PATCH'); b = v; }
    await r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }); });
  await ctx.route(/script\.test/, r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":1}' }));
  return ctx; }
async function open(ctx, url, id) { const p = await ctx.newPage(); p.on('pageerror', e => { if (!/ended|Load failed|Failed to fetch/.test(e.message)) E.push('平板 JS：' + e.message.slice(0, 120)); });
  await p.addInitScript(id => { localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id.charAt(0), '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); try { sessionStorage.setItem('lv_intro', id); } catch (e) { } }, id);
  await p.goto(url); return p; }
/* 看 平板：有沒有 鎖、畫面 中間 點 得 到 後面 嗎、有沒有 在 出聲 */
const look = p => p.evaluate(() => { const L = document.getElementById('xendL'), W = innerWidth, H = innerHeight;
  const pts = [[.5, .5], [.2, .3], [.8, .7], [.5, .9], [.1, .1]], cov = pts.every(([x, y]) => { const e = document.elementFromPoint(W * x, H * y); return !!(L && e && L.contains(e)); });
  const any = pts.every(([x, y]) => { let e = document.elementFromPoint(W * x, H * y); while (e && e !== document.body) { const s = getComputedStyle(e); if (s.position === 'fixed' && e.offsetWidth >= W * .9 && e.offsetHeight >= H * .9 && parseFloat(s.opacity) > .5) return true; e = e.parentElement; } return false; });
  const r = L && L.getBoundingClientRect(), fs = L ? [].map.call(L.querySelectorAll('.x2,.x3'), x => parseFloat(getComputedStyle(x).fontSize)) : [];
  return { lock: !!L, cov, any, full: !!r && r.width >= W - 1 && r.height >= H - 1, fs, txt: L ? L.textContent : '', playing: [].concat(window.__LASTA ? [window.__LASTA] : []).some(a => a.__on), st: window.XEND && XEND.st && XEND.st() }; });
async function tryClick(p) { const vp = p.viewportSize(); const c0 = await p.evaluate(() => window.__CLK || 0); await p.mouse.click(vp.width / 2, vp.height / 2).catch(() => {}); await p.touchscreen.tap(vp.width * .3, vp.height * .6).catch(() => {}); return (await p.evaluate(() => window.__CLK || 0)) - c0; }
function cr(t, o, extra) { return Object.assign({ on: 1, t, d: 10 * 60000, left: 10 * 60000, fin: 0 }, o, extra || {}); }
(async () => { const srv = await serve(), br = await chromium.launch();
  for (const vp of OLD ? [[1024, 768]] : [[1024, 768], [820, 1180], [1920, 1080]].filter((v, i) => process.env.VPI == null || +process.env.VPI === i)) { const tag = vp.join('×');
    for (const [nm, pg, room, o] of PAGES) { if (process.env.PG && !process.env.PG.split(',').some(x => pg.indexOf(x) === 0)) continue; if (vp[0] !== 1024 && pg !== 'g3mid/index.html') continue;   /* 另外 兩種 螢幕 只 量 一頁（鎖 的 畫面 一樣）*/
      const az = o.set === 'az', id = (room.slice(1) + '01');
      for (const sc of ['結束', '時間 到', '斷線 中 時間 到', '重新 整理', '離開 再 進來'].filter(x => !process.env.SC || x.replace(/ /g, '') === process.env.SC)) { if (az && sc !== '結束' && sc !== '時間 到') continue;
        for (const k in DB) delete DB[k]; OFFLINE = false; const ctx = await ctxOf(br, vp), t = Date.now() - 5000, W = tag + '｜' + nm + '｜' + sc;
        dset('rooms/' + room + '/cr', cr(t, o, sc === '斷線 中 時間 到' ? { left: 6000 } : null));
        const url = HTTP + '/' + pg + '?live=' + room; const p = await open(ctx, url, id); await p.waitForTimeout(3500);
        n++; const b0 = await look(p); if (!OLD && b0.lock) E.push(W + '：還沒 結束 就 鎖 了');
        await p.evaluate(() => { const a = new Audio(); a.play(); });
        if (sc === '結束' || sc === '重新 整理' || sc === '離開 再 進來') dset('rooms/' + room + '/cr/on', 0);
        else if (sc === '時間 到') { dset('rooms/' + room + '/cr/fin', 1); dset('rooms/' + room + '/cr/left', 0); }
        else { /* 平板 先 讀到 這一場 才 斷線（電腦 很 忙 的 時候 網頁 打開 比較 慢）*/ await p.waitForFunction(() => window.XEND && XEND.st() && XEND.st().t, null, { timeout: 15000, polling: 100 }).catch(() => {}); OFFLINE = true; }
        await p.waitForTimeout(sc === '斷線 中 時間 到' ? 9500 : 3200);
        if (sc === '重新 整理') { await p.reload(); await p.waitForTimeout(2600); }
        if (sc === '離開 再 進來') { await p.goto(HTTP + '/live/index.html').catch(() => {}); await p.waitForTimeout(600); await p.goto(url); await p.waitForTimeout(2600); }
        const b = await look(p), clk = await tryClick(p);
        if (OLD) { if (!b.any || clk > 0) OLDL.push(nm + '｜' + sc + '：' + (b.any ? '有 蓋 畫面' : '❌ 沒有 蓋 畫面') + (clk > 0 ? '、❌ 點 得到 後面' : '')); n++; await ctx.close(); continue; }
        n++; if (az && sc === '時間 到') { if (b.lock) E.push(W + '：A～Z 時間 到 不可以 鎖（還 有 第二次）'); await ctx.close(); continue; }
        if (!b.lock || !b.cov || !b.full) E.push(W + '：沒有 整個 鎖住 ' + JSON.stringify({ lock: b.lock, cov: b.cov, full: b.full }));
        n++; if (clk > 0) E.push(W + '：鎖 了 還 點 得到 後面（' + clk + ' 次）');
        n++; if (b.playing) E.push(W + '：鎖 了 還 在 出聲');
        n++; if (b.fs.some(x => x < 26)) E.push(W + '：鎖 的 字 太 小 ' + b.fs);
        n++; const wantW = /結束|整理|進來/.test(sc) ? /老師 ?結束 ?了/ : /時間 ?到/; if (!wantW.test(b.txt) || !/請 ?看 ?大螢幕/.test(b.txt)) E.push(W + '：鎖 的 字 不對 ' + b.txt.slice(0, 60));
        n++; if (/結束|整理|進來/.test(sc) && !/回 ?現場任務/.test(b.txt)) E.push(W + '：老師 結束 以後 沒有〔⬅ 回 現場任務〕');
        n++; if (sc !== '斷線 中 時間 到' && dget('rooms/' + room + '/lk/' + id) !== t) E.push(W + '：沒有 寫「我 鎖好 了」給 大螢幕 ' + JSON.stringify(dget('rooms/' + room + '/lk')));
        n++; const a2 = await p.evaluate(() => { const a = new Audio(); a.play(); return a.__on || 0; }); if (a2) E.push(W + '：鎖 了 還 能 播 聲音');
        n++; const crp0 = JSON.stringify(dget('rooms/' + room + '/crp') || {}); await p.evaluate(r => { try { LDB.set('rooms/' + r + '/crp/99999', { t: 1, n: 1 }) } catch (e) { } }, room); await p.waitForTimeout(300); if (dget('rooms/' + room + '/crp/99999')) E.push(W + '：鎖 了 還 能 送 排行榜 的 答案');
        if (sc === '結束') { /* 老師 開 新 的 一場 ＝ 自己 解鎖（頁面 照舊 接 新 任務）*/ dset('rooms/' + room + '/cr', cr(Date.now(), o)); await p.waitForTimeout(3200); n++; const u = await p.evaluate(() => ({ l: !!document.getElementById('xendL'), st: window.XEND && XEND.st() })).catch(() => ({ l: false })); if (u.l || u.st && u.st.lock) E.push(W + '：老師 開 新 的 一場 還 鎖著'); }
        /* 時間到（或老師按〔提早結束〕）➜ 老師回設定 ➜ 再開一場：以前「⏰ 時間到」那一張沒有收起來，蓋住登入，學生按不到（2027-01-01 抓到；以前只量〔結束〕）*/
        if (sc === '時間 到') { dset('rooms/' + room + '/cr/on', 0); await p.waitForTimeout(1500); dset('rooms/' + room + '/cr', cr(Date.now(), o)); await p.waitForTimeout(3600); n++; const u = await p.evaluate(() => { const F = document.getElementById('xlvF'), L = document.getElementById('xendL'); let e = document.elementFromPoint(innerWidth / 2, innerHeight / 2), c = ''; while (e && e !== document.body) { if (/^(xlvF|xendL|xendP)$/.test(e.id)) c = e.id; e = e.parentElement; } return { F: !!(F && F.classList.contains('on')), L: !!L, c, t: document.body.innerText.replace(/\s+/g, ' ').slice(0, 70) }; }).catch(e => ({ err: String(e).slice(0, 80) })); if (u.F || u.L || u.c || u.err) E.push(W + '：老師再開一場，舊的畫面還蓋著 ' + JSON.stringify(u)); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + pg.replace(/\W/g, '_') + '.jpg', type: 'jpeg', quality: 70 }).catch(() => 0); }
        await ctx.close(); } } }
  /* 斷線 10 秒 ＝ 上面「📶 連不到 老師」、30 秒 ＝ 暫停 作答；連上 ＝ 繼續（只 量 一頁）*/
  if (!OLD && !process.env.SC) { for (const k in DB) delete DB[k]; OFFLINE = false; const ctx = await ctxOf(br, [1024, 768]), t = Date.now(); dset('rooms/0304/cr', cr(t, { set: 'x25', m: 'self', gs: [], deck: [] }, { d: 60 * 60000, left: 60 * 60000 }));
    const p = await open(ctx, HTTP + '/g3mid/index.html?live=0304', '30401'); await p.waitForTimeout(3000); OFFLINE = true; await p.waitForTimeout(12500);
    n++; const s1 = await p.evaluate(() => ({ n: document.getElementById('xendN') && document.getElementById('xendN').classList.contains('on'), p: document.getElementById('xendP') && document.getElementById('xendP').classList.contains('on') })); if (!s1.n || s1.p) E.push('斷線 12 秒：要「📶 連不到 老師」、還 不 暫停 ' + JSON.stringify(s1));
    await p.waitForTimeout(20000); n++; const s2 = await p.evaluate(() => ({ p: document.getElementById('xendP').classList.contains('on'), pause: XEND.st().pause })); const c2 = await tryClick(p); if (!s2.p || !s2.pause || c2 > 0) E.push('斷線 32 秒：要 暫停 作答、點 不 到 ' + JSON.stringify(s2) + ' 點到 ' + c2);
    OFFLINE = false; await p.waitForTimeout(2600); n++; const s3 = await p.evaluate(() => ({ n: document.getElementById('xendN').classList.contains('on'), p: document.getElementById('xendP').classList.contains('on'), lock: XEND.st().lock })); if (s3.n || s3.p || s3.lock) E.push('連上 了 要 繼續 ' + JSON.stringify(s3));
    await ctx.close(); }
  /* 大螢幕：時間 到 ＝「🔒 N 台 鎖好 了／還 沒 回應」 */
  if (!OLD && !process.env.SC) { for (const k in DB) delete DB[k]; const ctx = await ctxOf(br, [1920, 1080]), h = await ctx.newPage(); h.on('pageerror', e => E.push('大螢幕 JS：' + e.message.slice(0, 120)));
    await h.goto(HTTP + '/live/host.html'); await h.waitForTimeout(500); const t = Date.now();
    await h.evaluate(t => { H.code = '0304'; H.cls = 304; CRS.cfg = { on: 1, t, set: 'x25', d: 600000, m: 'self', deck: [] }; CRS.crp = { '30401': { t, n: 3 }, '30407': { t, n: 2 }, '30419': { t, n: 1 } }; }, t);
    dset('rooms/0304/lk', { '30401': t, '30407': t }); await h.evaluate(() => crLk(CRS.cfg.t)); await h.evaluate(() => { const d = document.createElement('div'); d.className = 'crlk'; d.id = 'tlk'; document.body.appendChild(d); }); await h.waitForTimeout(2000);
    n++; const tx = await h.evaluate(() => document.getElementById('tlk').textContent); if (!/2 台 鎖好 了/.test(tx) || !/還 沒 回應：19/.test(tx)) E.push('大螢幕 鎖 的 狀態 不對：' + tx);
    dset('rooms/0304/lk/30419', t); await h.waitForTimeout(2000); n++; const t2 = await h.evaluate(() => document.getElementById('tlk').textContent); if (!/3 台 都 鎖好 了 ✅/.test(t2)) E.push("全部 鎖好 了 沒 顯示：" + t2);
    await ctx.close(); }
  await br.close(); srv.close();
  if (OLD) { console.log('舊 的 樣子（沒有 結束鎖）：' + (OLDL.length ? '\n' + OLDL.join('\n') : '全部 都 有 蓋 住')); return; }
  E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌' : '✅') + ' 結束鎖 ' + n + ' 項，' + E.length + ' 個 失敗');
  process.exit(E.length ? 1 : 0); })();
