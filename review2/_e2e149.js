/* review2/_e2e149.js — 2026-12-24 第一百四十九次：像 真的 學生 一樣 從 QR（大廳）走 到 後測 的 工具（共用）。
 * 假 的 Firebase（記憶體）＋假 的 成績 伺服器：**絕對 不 連 真的**。鎖、班級 設定、登入 全部 用 真的 程式（不 設 __R2OPEN）。 */
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
function server(port) { return new Promise(r => { const s = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(ROOT, p); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || /\/_[^/]*$/.test(p)) { r.writeHead(404); r.end(); return; }   /* GitHub Pages 不 送 底線 開頭 的 檔 */
  r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.mp3$/.test(f) ? 'audio/mpeg' : /\.wav$/.test(f) ? 'audio/wav' : /\.css$/.test(f) ? 'text/css' : /\.svg$/.test(f) ? 'image/svg+xml' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); s.listen(port, () => r(s)); }); }
/* 記憶體 版 Firebase REST */
function DB(init) { let T = init || {}; const log = []; const seg = p => p.split('/').filter(Boolean);
  const get = p => { let o = T; for (const k of seg(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; };
  const set = (p, v) => { const s = seg(p); let o = T; for (let i = 0; i < s.length - 1; i++) { if (o[s[i]] == null || typeof o[s[i]] !== 'object') o[s[i]] = {}; o = o[s[i]]; } if (v === null || v === undefined) delete o[s[s.length - 1]]; else o[s[s.length - 1]] = v; };
  return { T: () => T, get, set, log, handle(route) { const q = route.request(), u = new URL(q.url()), p = decodeURIComponent(u.pathname.replace(/\.json$/, '')), m = q.method(); let v = null; try { v = q.postData() ? JSON.parse(q.postData()) : null; } catch (e) {}
      log.push(m + ' ' + p + (m === 'GET' ? '' : ' ' + (q.postData() || '').length));
      const J = o => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(o) });
      if (m === 'OPTIONS') return route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': '*', 'access-control-allow-headers': '*' } });
      if (m === 'GET') { let o = get(p); if (/shallow=true/.test(u.search) && o && typeof o === 'object') { const x = {}; Object.keys(o).forEach(k => x[k] = true); o = x; } return J(o); }
      if (m === 'PUT') { set(p, v); return J(v); } if (m === 'PATCH') { const o = get(p) || {}; Object.keys(v || {}).forEach(k => set(p + '/' + k, v[k])); return J(v); } if (m === 'DELETE') { set(p, null); return J(null); } return J(null); } }; }
async function browser(wav) { return chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'].concat(wav ? ['--use-file-for-fake-audio-capture=' + wav] : []) }); }
async function context(b, W, H, db, sc, opt) { const ctx = await b.newContext(Object.assign({ viewport: { width: W, height: H }, hasTouch: true, permissions: ['microphone', 'camera'] }, opt || {}));
  await ctx.route(u => /firebasedatabase|firebaseio/.test(u.href), r => db.handle(r));
  await ctx.route(u => /script\.google|googleusercontent/.test(u.href), r => { const q = r.request(); let d = null; try { d = JSON.parse(q.postData() || 'null'); } catch (e) {} sc.push(d || q.url()); r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(Object.assign({ ok: 1, ret: 1 }, d && d.a === 'rec' ? { saved: true } : {})) }); });   /* 第一百五十次：真的伺服器會回 saved ➜ 平板才會送下一筆（以前沒回 ＝ 只收得到第一筆）*/
  await ctx.route(u => !/localhost|firebase|script\.google|googleusercontent/.test(u.host) && !/^(data|blob):/.test(u.href), r => r.abort());
  return ctx; }
/* 像 手指 一樣 按：看得到、沒 被 別的 東西 蓋住 才 算 按到（按鈕 一直 在 放大 縮小，不 等 它 停）*/
async function tap(p, sel, ms) { const t0 = Date.now(); let why = ''; while (Date.now() - t0 < (ms || 6000)) { const r = await p.evaluate(sel => { let e = null; try { e = [].slice.call(document.querySelectorAll(sel)).filter(x => { const q = x.getBoundingClientRect(); return q.width > 0 && q.height > 0 && getComputedStyle(x).visibility !== 'hidden'; })[0]; } catch (x) { return { w: 'bad ' + x.message }; } if (!e) return { w: '沒有' }; if (e.disabled) return { w: '還 不能 按' };
      let q = e.getBoundingClientRect(); if (q.top < 0 || q.bottom > innerHeight) { e.scrollIntoView({ block: 'center' }); q = e.getBoundingClientRect(); } const x = q.left + q.width / 2, y = q.top + q.height / 2, h = document.elementFromPoint(x, y); if (!h || !(e === h || e.contains(h) || h.contains(e))) return { w: '被 蓋住：' + (h ? (h.id || h.className || h.tagName) : '畫面 外') }; return { x, y }; }, sel).catch(() => ({ w: '換 頁 中' }));
    if (r.x != null) { await p.mouse.click(r.x, r.y); return true; } why = r.w; await p.waitForTimeout(80); } throw new Error('按 不到 ' + sel + '：' + why + '（' + p.url() + '）'); }
module.exports = { tap, server, DB, browser, context, ROOT };
