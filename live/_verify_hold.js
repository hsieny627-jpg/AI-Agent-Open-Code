/* live/_verify_hold.js — 2027-01-01：🔒 上鎖／🔓 開鎖（總清單 1-21）平板那一半。只印失敗和一行總結。
 *   node live/_verify_hold.js                 每一種作答頁＋等待頁（大約 1 分鐘）
 *   PG=vs,snd node live/_verify_hold.js       只量幾頁；PART=page｜wait｜gone 只量一部分；SHOT=資料夾/ 拍照；VP=1024x690
 * 假雲端（https://fake.test）、假成績伺服器（script.test）；絕對不連真的。小伺服器跟 GitHub Pages 一樣，不送底線開頭的檔。
 * 每一頁量：上鎖 ➜ 幾秒蓋住、點不到、打字沒用、沒有按鈕、聲音停、**時間真的停**（計時、時鐘、動畫、倒數）➜ 重新整理還是鎖、不閃 ➜ 開鎖 ➜ 3、2、1 ➜ 同一題、剩下的時間一樣 ➜ 鎖著的時候時間到 ➜ 沒有按鈕 ➜ 老師開鎖 ➜ 自己回等待頁、不會再被拉回去 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = ''; const PART = process.env.PART || 'page,wait,gone', SHOT = process.env.SHOT || '', VP = (process.env.VP || '1024x690').split('x').map(Number);
function serve() { return new Promise(ok => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json' };
  const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (/\/_[^/]*$/.test(u)) { r.writeHead(404); r.end(); return; } const f = path.join(ROOT, u); fs.readFile(f, (er, b) => { if (er) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; ok(s); }); }); }
/* 每一個情況用自己的一份假雲端（可以同時量好幾頁）*/
class Cloud { constructor() { this.d = {}; } seg(p) { return p.replace(/^\/+|\.json$/g, '').split('/').filter(Boolean); }
  get(p) { let o = this.d; for (const k of this.seg(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; }
  set(p, v, patch) { const S = this.seg(p); let o = this.d; for (let i = 0; i < S.length - 1; i++) { if (typeof o[S[i]] !== 'object' || o[S[i]] === null) o[S[i]] = {}; o = o[S[i]]; } const k = S[S.length - 1];
    if (patch && typeof o[k] === 'object' && o[k]) { Object.keys(v).forEach(x => { if (v[x] === null) delete o[k][x]; else o[k][x] = v[x]; }); } else if (v === null) delete o[k]; else o[k] = v; } }
const PAGES = [
  ['三年級複習 25 題', 'g3mid/index.html', '0304', { set: 'x25', m: 'self', gs: [], deck: [] }],
  ['四年級複習 25 題', 'midterm/index.html', '0402', { set: 'x25', m: 'self', gs: [], deck: [] }],
  ['左右對戰', 'vs/index.html', '0304', { set: 'vs', vm: 'e', qs: 15, vn: 10 }],
  ['口說〔基礎〕', 'vs/say.html', '0304', { set: 'vs', vm: 'e', qs: 15, vn: 5, tp: 'sayb' }],
  ['三年級第三、四課 25 題', 'g3l34/index.html', '0304', { set: 'l34' }],
  ['四年級第三、四課 25 題', 'g4l34/index.html', '0402', { set: 'l34' }],
  ['三年級期末句型 25 題', 'g3sent/index.html', '0304', { set: 'se', sp: 'a' }],
  ['四年級期末句型 25 題', 'g4sent/index.html', '0402', { set: 'se', sp: 'a' }],
  ['第三課〔基本〕主題 1', 'g3l3/b1/index.html', '0304', { set: 'l3b', pk: '1', sp: 'a' }],
  ['CVC 25 題', 'phonics/games.html', '0304', { set: 'c25' }],
  ['拼音地圖遊戲', 'phonics/map.html', '0304', { set: 'pm', pk: 'srA' }],
  ['拼音拉霸機', 'phonics/map4.html', '0304', { set: 'h4', pk: 'e' }],
  ['拼字遊戲', 'phonics/go.html', '0304', { set: 'go', pk: 'g3' }],
  ['句子的秘密', 'review2/secret.html', '0402', { set: 'r2s', pk: '1' }],
  ['拼字比賽練習', 'spell/index.html', '0304', { set: 'spl', pk: '1', sm: 'ty' }],
  ['字母的聲音（安靜聽）', 'snd/index.html', '0304', { set: 'snd', pk: 'a', ph: 2, two: 0, sm: 'a' }],
  ['A～Z', 'g3mid/index.html', '0304', { set: 'az', as: 25 }],
];
async function ctxOf(br, C, vp) { const ctx = await br.newContext({ viewport: { width: (vp || VP)[0], height: (vp || VP)[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { if (r.request().method() === 'GET' && /\/rooms\/9000\/r2plon\.json$/.test(r.request().url())) return r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: 'null' }); E.push('想連真的：' + r.request().method() + ' ' + r.request().url().slice(0, 110)); r.abort(); });
  await ctx.addInitScript(() => { window.__SCNOJIT = 1; window.__NOTUT = 1; window.__NOUNLOCK = 1; window.__NODFXI = 1; window.__NOSNH = 1; window.__NOWB = 1; window.__NOGO = 1; window.__NORVA = 1; window.__R2OPEN = 1;
    Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true }); Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {}, configurable: true });
    /* __SK ＝ 讓平板真的時鐘往後跳（模擬過了 11 分鐘、平板睡著）*/ const D0 = Date.now; window.__SK = 0; Date.now = () => D0.call(Date) + window.__SK; window.__REAL = Date.now; window.__RST = window.setTimeout.bind(window); window.__RSI = window.setInterval.bind(window);
    /* 後面的網頁有沒有收到手指、鍵盤 */ window.__HIT = 0; window.addEventListener('DOMContentLoaded', () => { ['click', 'pointerdown', 'touchstart', 'keydown'].forEach(t => document.body.addEventListener(t, () => { window.__HIT++; })); }); });
  await ctx.route(/fake\.test/, async r => { if (C.off) { r.abort(); return; } const u = new URL(r.request().url()), m = r.request().method(); let b = null;
    if (m === 'GET') { b = C.get(u.pathname); if (/shallow=true/.test(u.search) && b && typeof b === 'object') b = Object.fromEntries(Object.keys(b).map(k => [k, true])); } else { const v = m === 'DELETE' ? null : JSON.parse(r.request().postData() || 'null'); C.set(u.pathname, v, m === 'PATCH'); b = v; }
    await r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }).catch(() => {}); });
  await ctx.route(/script\.test/, r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":1}' }));
  return ctx; }
async function open(ctx, url, id, W) { const p = await ctx.newPage(); p.on('pageerror', e => { if (!/ended|Load failed|Failed to fetch|interrupted|aborted/.test(e.message)) E.push(W + '：平板 JS：' + e.message.slice(0, 140)); });
  if (id) await p.addInitScript(id => { localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id.charAt(0), '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); try { sessionStorage.setItem('lv_intro', id); } catch (e) { } }, id);
  await p.goto(url); return p; }
/* 放進網頁的小計時器：時間有沒有真的停、聲音有沒有真的停 */
const probe = p => p.evaluate(() => { const P = window.__P = { i: 0, r: 0, t: 0, t0: Date.now() }; setInterval(() => { P.i++; }, 50); (function f() { requestAnimationFrame(() => { P.r++; f(); }); })(); setTimeout(() => { P.t = window.__REAL(); }, 4000); P.at = window.__REAL();
  const a = P.a = new Audio('/midterm/audio/s/' + 'x.mp3'); try { const c = P.c = new (window.AudioContext || window.webkitAudioContext)(); const o = c.createOscillator(), g = c.createGain(); g.gain.value = 0; o.connect(g); g.connect(c.destination); o.start(); } catch (e) { P.ce = String(e); }
  const d = document.createElement('div'); d.id = '__an'; d.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;transition:left 4s linear'; document.body.appendChild(d); requestAnimationFrame(() => requestAnimationFrame(() => { d.style.left = '400px'; })); });
const rd = p => p.evaluate(() => { const P = window.__P, d = document.getElementById('__an'), T = document.getElementById('xlvT'); return { i: P.i, r: P.r, t: P.t, at: P.at, now: Date.now(), pn: performance.now(), real: window.__REAL(), ac: P.c ? P.c.state : '', act: P.c ? P.c.currentTime : 0, left: d ? parseFloat(getComputedStyle(d).left) : -1, tm: T && T.classList.contains('on') ? T.firstChild.textContent : '' }; });
/* 畫面：鎖有沒有整片蓋住 */
const look = p => p.evaluate(() => { const W = innerWidth, H = innerHeight, f = id => { const L = document.getElementById(id); if (!L) return null; const r = L.getBoundingClientRect(), pts = [[.5, .5], [.2, .3], [.8, .7], [.5, .95], [.03, .03], [.97, .03]];
  const fs = [].map.call(L.querySelectorAll('.h2,.h3,.x2,.x3'), x => parseFloat(getComputedStyle(x).fontSize)), inn = [].every.call(L.children, x => { const q = x.getBoundingClientRect(); return q.left >= -1 && q.right <= W + 1 && q.top >= -1 && q.bottom <= H + 1; });
  return { cov: pts.every(([x, y]) => { const e = document.elementFromPoint(W * x, H * y); return !!e && L.contains(e); }), full: r.width >= W - 1 && r.height >= H - 1, txt: L.textContent, btn: L.querySelectorAll('button').length, fs, inn, svg: !!L.querySelector('svg') }; };
  return { H: f('xholdL'), L: f('xendL'), st: window.XEND && XEND.st && XEND.st(), hit: window.__HIT || 0, url: location.pathname }; }).catch(() => ({ nav: 1 }));
const wait = async (p, f, ms, step) => { const t = Date.now(); while (Date.now() - t < ms) { const v = await f(); if (v) return { v, ms: Date.now() - t }; await new Promise(r => setTimeout(r, step || 60)); } return null; };
/* 這一題的樣子（不算數字倒數）*/
const snap = p => p.evaluate(() => { const c = document.body.cloneNode(true); ['#xendN', '#xendP', '#xlvT', '#xholdL', '#xendL', '#__an', 'script', 'style'].forEach(s => [].forEach.call(c.querySelectorAll(s), e => e.remove())); return (c.textContent || '').replace(/[\d:：.\s%]+/g, '').slice(0, 4000); });
const tap = async p => { const vp = p.viewportSize(), h0 = await p.evaluate(() => window.__HIT || 0); await p.mouse.click(vp.width / 2, vp.height / 2).catch(() => {}); await p.touchscreen.tap(vp.width * .3, vp.height * .6).catch(() => {}); await p.keyboard.press('a').catch(() => {}); return (await p.evaluate(() => window.__HIT || 0)) - h0; };
const cr = (t, o, x) => Object.assign({ on: 1, t, d: 6e5, left: 6e5, fin: 0 }, o, x || {});
async function onePage(br, [nm, pg, room, o]) { const C = new Cloud(), ctx = await ctxOf(br, C), W = nm, id = room.slice(1) + '01', t = Date.now() - 4000, CR = 'rooms/' + room + '/cr', az = o.set === 'az'; const bad = (ok, s) => { n++; if (!ok) E.push(W + '：' + s); };
  C.set(CR, cr(t, o)); C.set('rooms/' + room + '/hb', Date.now()); const hb = setInterval(() => { if (!C.dead) C.set('rooms/' + room + '/hb', Date.now()); }, 3000);
  const url = HTTP + '/' + pg + '?live=' + room, p = await open(ctx, url, id, W); await p.waitForTimeout(3200); let b = await look(p); bad(!b.H && !b.L, '還沒上鎖就蓋住了'); await probe(p); await p.waitForTimeout(700);
  const s0 = await snap(p), r0 = await rd(p); bad(r0.i > 5 && r0.r > 3, '量時間的小程式沒有跑 ' + JSON.stringify(r0));
  /* ① 上鎖 */
  let lt = Date.now(); C.set(CR, { lk: { on: 1, t: lt }, left: 590000 }, true); let w = await wait(p, async () => { const q = await look(p); return q.H && q.H.cov ? q : null; }, 4000); bad(w && w.ms < 2300, '上鎖以後沒有馬上蓋住 ' + (w ? w.ms + ' 毫秒' : '（4 秒都沒有）')); if (!w) { clearInterval(hb); await ctx.close(); return; }
  await p.waitForTimeout(350); b = await look(p); bad(b.H && b.H.cov && b.H.full && b.H.inn, '沒有整片蓋住 ' + JSON.stringify(b.H)); bad(b.H && b.H.btn === 0, '鎖住的畫面有按鈕'); bad(b.H && b.H.svg && /請看大螢幕/.test(b.H.txt) && /時間也停住了/.test(b.H.txt), '鎖住的字不對 ' + (b.H && b.H.txt)); bad(b.H && b.H.fs.every(x => x >= 26), '鎖住的字太小 ' + (b.H && b.H.fs));
  const a1 = await rd(p); if (SHOT) await p.screenshot({ path: SHOT + 'hold_' + pg.replace(/\W/g, '_') + '.jpg', type: 'jpeg', quality: 80 }); await p.waitForTimeout(900); const a2 = await rd(p);
  bad(a1.i === a2.i && a1.r === a2.r, '鎖住以後，網頁的計時還在走 ' + [a1.i, a2.i, a1.r, a2.r]); bad(a1.now === a2.now && a1.pn === a2.pn, '鎖住以後，網頁的時鐘還在走'); bad(Math.abs(a1.left - a2.left) < .01, '鎖住以後，動畫還在跑 ' + a1.left + ' ➜ ' + a2.left); bad(a2.ac === 'suspended', '鎖住以後，音效還開著 ' + a2.ac); bad(a1.tm === a2.tm, '鎖住以後，倒數還在走 ' + a1.tm + ' ➜ ' + a2.tm);
  bad(await tap(p) === 0, '鎖住了還點得到、打得到字'); w = await wait(p, async () => C.get('rooms/' + room + '/lk/' + id) === lt, 2600); bad(w, '沒有回報「我鎖好了」 ' + JSON.stringify(C.get('rooms/' + room + '/lk')));
  await p.evaluate(() => { const c = new (window.AudioContext || window.webkitAudioContext)(); window.__c2 = c; c.resume(); }); await p.waitForTimeout(150); n++; if (await p.evaluate(() => window.__c2.state) === 'running') E.push(W + '：鎖住了還能開新的音效');
  /* ② 開鎖 ➜ 3、2、1 ➜ 同一題、剩下的時間一樣 */
  const hl = Date.now() - lt; C.set(CR, { lk: null, left: 592500 }, true); w = await wait(p, async () => { const q = await look(p); return q.H && /^[123]/.test(q.H.txt) ? q : null; }, 3500, 40); bad(w, '開鎖以後沒有 3、2、1'); if (SHOT && w) await p.screenshot({ path: SHOT + 'go_' + pg.replace(/\W/g, '_') + '.jpg', type: 'jpeg', quality: 80 });
  w = await wait(p, async () => { const q = await look(p); return !q.H ? q : null; }, 5000); bad(w, '開鎖以後沒有打開'); await p.waitForTimeout(500); const s1 = await snap(p), a3 = await rd(p); bad(s1 === s0 || sim(s0, s1) > .8, '開鎖以後不是同一題 ' + sim(s0, s1).toFixed(2));
  bad(a3.i > a2.i && a3.r > a2.r, '開鎖以後，計時沒有接著走'); bad(a3.ac === 'running', '開鎖以後，音效沒有回來 ' + a3.ac); bad(a3.real - a3.now > hl - 400, '網頁的時鐘沒有扣掉鎖住的時間 ' + (a3.real - a3.now) + '／' + hl); bad(a3.left > a2.left || a3.left >= 399, '開鎖以後，動畫沒有接著跑 ' + a2.left + ' ➜ ' + a3.left);
  if (a3.tm) { const sec = x => { const s = x.match(/(\d+):(\d+)/); return s ? +s[1] * 60 + +s[2] : -99; }; let q = a3; w = await wait(p, async () => Math.abs(sec((q = await rd(p)).tm) - 590) < 5, 2600); bad(w, '開鎖以後剩下的時間不對 ' + q.tm); }   /* 網頁每 0.9 秒問一次大螢幕 */
  w = await wait(p, async () => (await rd(p)).t, 6000); bad(w, '原本等 4 秒的事，開鎖以後沒有做'); if (w) { const d = w.v - r0.at; bad(d > 4000 + 1500, '原本等 4 秒的事，鎖住的時間也算進去了 ' + d); }
  /* ③ 再鎖一次 ➜ 重新整理還是鎖（一打開就蓋住）➜ 3、2、1 的時候又鎖 */
  lt = Date.now(); C.set(CR, { lk: { on: 1, t: lt } }, true); await wait(p, async () => (await look(p)).H, 4000); await p.reload({ waitUntil: 'commit' }); w = await wait(p, async () => { const q = await p.evaluate(() => window.XEND && XEND.st ? { h: !!XEND.st().hold, o: !!document.getElementById('xholdL') } : null).catch(() => null); return q; }, 9000, 15); bad(w && w.v.h && w.v.o, '重新整理以後，沒有一打開就蓋住 ' + JSON.stringify(w && w.v));
  await p.waitForTimeout(1500); b = await look(p); bad(b.H && b.H.cov, '重新整理以後沒有鎖'); bad(await tap(p) === 0, '重新整理以後還點得到');
  C.set(CR, { lk: null }, true); await wait(p, async () => { const q = await look(p); return q.H && /^[123]/.test(q.H.txt); }, 3500, 40); lt = Date.now(); C.set(CR, { lk: { on: 1, t: lt } }, true); await p.waitForTimeout(3400); b = await look(p); bad(b.H && b.H.cov && !/^[123]/.test(b.H.txt), '3、2、1 的時候老師又上鎖，沒有鎖住 ' + (b.H && b.H.txt));
  /* ④ 鎖著的時候時間到 ➜ 直接變成「時間到」，沒有按鈕、沒有露出題目 */
  const gap = p.evaluate(() => new Promise(ok => { let g = 0, k = 0; const iv = window.__RSI(() => { if (!document.getElementById('xholdL') && !document.getElementById('xendL')) g++; if (++k > 160) { clearInterval(iv); ok(g); } }, 20); })).catch(() => -1);
  if (az) C.set(CR, { lk: null, on: 0, ul: 0 }, true); else C.set(CR, { lk: null, fin: 1, left: 0, ul: 0 }, true); w = await wait(p, async () => { const q = await look(p); return q.L && q.st && q.st.lock ? q : null; }, 4000); bad(w, '鎖著的時候時間到，沒有換成結束的畫面'); const g1 = await gap; bad(g1 === 0, '換成「時間到」的時候露出後面的題目 ' + g1);
  await p.waitForTimeout(400); b = await look(p); bad(b.L && !b.H && b.L.cov && b.L.btn === 0 && b.L.inn, '時間到的畫面不對 ' + JSON.stringify(b.L) + (b.H ? '（老師的鎖還在）' : '')); bad(b.L && (az ? /老師結束了/ : /時間到/).test(b.L.txt) && /請看大螢幕/.test(b.L.txt), '時間到的字不對 ' + (b.L && b.L.txt)); w = await wait(p, async () => C.get('rooms/' + room + '/lk/' + id) === t, 2600); bad(w, '時間到以後沒有回報鎖好了');
  if (SHOT) await p.screenshot({ path: SHOT + 'end_' + pg.replace(/\W/g, '_') + '.jpg', type: 'jpeg', quality: 80 });
  /* ⑤ 全班錯題分析、頒獎都結束 ➜ 自己回等待頁，不會再被拉回去 */
  C.set(CR, { on: 0, ul: 1, lk: null }, true); w = await wait(p, async () => { const q = await look(p); return q.L && /開鎖了/.test(q.L.txt) ? q : null; }, 3000, 40); bad(w, '老師開鎖以後沒有寫「開鎖了」'); if (SHOT && w) await p.screenshot({ path: SHOT + 'open_' + pg.replace(/\W/g, '_') + '.jpg', type: 'jpeg', quality: 80 });
  w = await wait(p, async () => /live\/index\.html/.test(p.url()), 5000); bad(w, '老師開鎖以後沒有回等待頁 ' + p.url()); await p.waitForTimeout(3600); b = await look(p); bad(/live\/index\.html/.test(p.url()) && !b.H && !b.L, '回到等待頁以後又被鎖住或拉走 ' + p.url() + JSON.stringify(b.st));
  /* ⑥ 在等待頁再上鎖 ➜ 也會鎖；老師開新的一場 ➜ 打開、自己跳過去 */
  lt = Date.now(); C.set(CR, { lk: { on: 1, t: lt } }, true); w = await wait(p, async () => { const q = await look(p); return q.H && q.H.cov ? q : null; }, 4000); bad(w && !/時間/.test(w.v.H.txt), '等待頁沒有鎖住，或多寫了「時間停住」'); C.set(CR, cr(Date.now(), o)); w = await wait(p, async () => p.url().indexOf(pg) > 0, 6500); bad(w, '老師開新的一場，等待頁沒有打開、跳過去 ' + p.url());
  clearInterval(hb); await ctx.close(); }
/* 兩段字有多像（只看有沒有同樣的 2 個字）*/
function sim(a, b) { const g = s => { const m = new Map(); for (let i = 0; i + 2 <= s.length; i++) { const k = s.substr(i, 2); m.set(k, (m.get(k) || 0) + 1); } return m; }, A = g(a), B = g(b); let x = 0, y = 0; A.forEach((v, k) => { y += v; x += Math.min(v, B.get(k) || 0); }); return y ? x / y : 1; }
/* 等待頁：還沒登入不鎖；登入以後鎖；鎖住的時候「我在這裡」照樣寫（大螢幕的登入名單不會少人）；錯題分析的時候也鎖 */
async function waitPage(br) { const W = '等待頁', C = new Cloud(), ctx = await ctxOf(br, C), bad = (ok, s) => { n++; if (!ok) E.push(W + '：' + s); }; const CR = 'rooms/0304/cr'; C.set('rooms/0304/hb', Date.now()); const hb = setInterval(() => C.set('rooms/0304/hb', Date.now()), 3000);
  C.set(CR, { on: 0, ul: 1, t: Date.now() - 60000, set: 'x25', lk: { on: 1, t: Date.now() } }); const p0 = await open(ctx, HTTP + '/live/index.html', '', W); await p0.waitForTimeout(2500); let b = await look(p0); bad(!b.H, '還沒登入（不知道哪一班）就鎖了'); await p0.close();
  const p = await open(ctx, HTTP + '/live/index.html', '30401', W); let w = await wait(p, async () => { const q = await look(p); return q.H && q.H.cov ? q : null; }, 5000); bad(w, '登入的學生沒有鎖住'); const at0 = (C.get('rooms/0304/p/30401') || {}).at; bad(at0 > 1e12, '沒有寫「我在這裡」');
  if (SHOT) await p.screenshot({ path: SHOT + 'hold_wait.jpg', type: 'jpeg', quality: 80 }); w = await wait(p, async () => (C.get('rooms/0304/p/30401') || {}).at > at0 + 15000, 24000, 300); bad(w, '鎖住以後沒有繼續寫「我在這裡」（大螢幕的登入名單會少人）'); b = await look(p); bad(b.H && b.H.cov && b.H.btn === 0, '過了 20 秒沒有鎖著');
  C.set(CR, { lk: null }, true); w = await wait(p, async () => !(await look(p)).H, 3000); bad(w, '開鎖以後等待頁沒有馬上打開'); bad(/live\/index/.test(p.url()), '等待頁自己跑掉 ' + p.url());
  C.set(CR, { on: 1, fin: 1, ul: 0, left: 0, set: 'x25', t: Date.now() - 30000 }); w = await wait(p, async () => { const q = await look(p); return q.H && q.H.cov ? q : null; }, 4000); bad(w, '全班錯題分析的時候，等待頁沒有鎖'); await p.waitForTimeout(3000); bad(/live\/index/.test(p.url()), '這一場已經結束，等待頁還跳過去 ' + p.url());
  C.set(CR, { on: 0, ul: 1, lk: null }, true); w = await wait(p, async () => !(await look(p)).H, 3000); bad(w, '頒獎結束以後等待頁沒有打開');
  /* 換人登入（登出）➜ 不可以卡在鎖住 */ C.set(CR, { lk: { on: 1, t: Date.now() } }, true); await wait(p, async () => (await look(p)).H, 4000); await p.evaluate(() => { XEND.room(''); }); b = await look(p); bad(!b.H, '登出以後還鎖著');
  clearInterval(hb); await ctx.close(); }
/* 老師的電腦關掉了：10 分鐘以後自己打開；電腦還開著（平板睡著又醒來）➜ 不可以打開；昨天忘了開鎖 ➜ 今天不鎖 */
async function gone(br) { const W = '老師的電腦', bad = (ok, s) => { n++; if (!ok) E.push(W + '：' + s); }, o = { set: 'x25', m: 'self', gs: [], deck: [] };
  await Promise.all([async () => { const C = new Cloud(), ctx = await ctxOf(br, C); let h = Date.now(); C.set('rooms/0304/hb', h); C.set('rooms/0304/cr', cr(Date.now() - 4000, o)); const p = await open(ctx, HTTP + '/g3mid/index.html?live=0304', '30401', W); await p.waitForTimeout(2500); C.set('rooms/0304/cr', { lk: { on: 1, t: Date.now() }, left: 590000 }, true); let w = await wait(p, async () => (await look(p)).H, 4000); bad(w, '沒有鎖');
      /* 平板睡著 11 分鐘、老師的電腦一直開著 */ C.set('rooms/0304/hb', h + 11 * 6e4); await p.evaluate(() => { window.__SK = 11 * 60e3; }); await p.waitForTimeout(5000); let b = await look(p); bad(b.H && b.H.cov, '平板睡著 11 分鐘又醒來，老師還沒開鎖就自己打開了');
      /* 老師的電腦關掉：再過 11 分鐘都沒有動靜 */ await p.evaluate(() => { window.__SK = 22.5 * 60e3; }); w = await wait(p, async () => !(await look(p)).H, 9000); bad(w, '老師的電腦關掉 11 分鐘，平板還鎖著'); await p.waitForTimeout(2500); b = await look(p); bad(!b.H, '自己打開以後又鎖起來');
      /* 電腦又開了 ➜ 再鎖 */ C.set('rooms/0304/hb', h + 23 * 6e4); w = await wait(p, async () => (await look(p)).H, 26000, 300); bad(w, '老師的電腦又回來，沒有再鎖'); await ctx.close(); },
    async () => { const C = new Cloud(), ctx = await ctxOf(br, C); C.set('rooms/0304/hb', Date.now() - 15 * 36e5); C.set('rooms/0304/cr', { on: 0, ul: 1, t: Date.now() - 16 * 36e5, set: 'x25', lk: { on: 1, t: Date.now() - 15 * 36e5 } }); const p = await open(ctx, HTTP + '/live/index.html', '30401', W); await p.waitForTimeout(6000); const b = await look(p); bad(!b.H, '昨天忘了開鎖，今天一打開就鎖住'); await p.waitForTimeout(46000); bad(!(await look(p)).H, '昨天忘了開鎖，過一分鐘又鎖住'); await ctx.close(); },
    /* 時間到以後老師關掉電腦 ➜ 10 分鐘以後自己回等待頁 */
    async () => { const C = new Cloud(), ctx = await ctxOf(br, C); C.set('rooms/0304/hb', Date.now()); const t = Date.now() - 4000; C.set('rooms/0304/cr', cr(t, o)); const p = await open(ctx, HTTP + '/g3mid/index.html?live=0304', '30401', W); await p.waitForTimeout(2500); C.set('rooms/0304/cr', { fin: 1, left: 0, ul: 0 }, true); let w = await wait(p, async () => (await look(p)).L, 4000); bad(w, '時間到沒有鎖'); await p.waitForTimeout(1500); await p.evaluate(() => { window.__SK = 11 * 60e3; }); w = await wait(p, async () => /live\/index/.test(p.url()), 9000); bad(w, '時間到以後老師的電腦關掉 11 分鐘，平板還鎖著'); await ctx.close(); },
    /* 老師的電腦還開著舊的大螢幕（沒有 ul）➜ 照舊：結束以後給按鈕 */
    async () => { const C = new Cloud(), ctx = await ctxOf(br, C); const t = Date.now() - 4000; C.set('rooms/0304/cr', cr(t, o)); const p = await open(ctx, HTTP + '/g3mid/index.html?live=0304', '30401', W); await p.waitForTimeout(2500); C.set('rooms/0304/cr', { on: 0 }, true); let w = await wait(p, async () => { const q = await look(p); return q.L && q.st.lock ? q : null; }, 4000); bad(w && w.v.L.btn === 1, '舊的大螢幕結束以後，沒有〔回現場任務〕'); await p.evaluate(() => document.getElementById('xendH').click()); w = await wait(p, async () => /live\/index/.test(p.url()), 4000); bad(w, '按〔回現場任務〕沒有回去'); await ctx.close(); }].map(f => f())); }
(async () => { const srv = await serve(), br = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const t0 = Date.now();
  const J = []; if (/page/.test(PART)) PAGES.filter(x => !process.env.PG || process.env.PG.split(',').some(k => (x[1] + '|' + x[3].set).indexOf(k) >= 0)).forEach(x => J.push(() => onePage(br, x))); if (/wait/.test(PART) && !process.env.PG) J.push(() => waitPage(br)); if (/gone/.test(PART) && !process.env.PG) J.push(() => gone(br));
  const N = +process.env.N || 6; let i = 0; await Promise.all(Array.from({ length: Math.min(N, J.length) }, async () => { while (i < J.length) { const f = J[i++]; try { await f(); } catch (e) { E.push('檢查停住：' + String(e.message || e).slice(0, 200)); } } }));
  await br.close(); srv.close(); E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌' : '✅') + ' 上鎖、開鎖（平板）' + n + ' 項，' + E.length + ' 個失敗，' + Math.round((Date.now() - t0) / 1000) + ' 秒'); process.exit(E.length ? 1 : 0); })();
