/* score/_verify_119hwp.js — 第一百一十九次 D：老師看板〔✍️ 書寫 作答 專區〕瀏覽器 量測（假 伺服器，絕對 不 送 真的 成績表）
 *   卡片 出來、量化 長條、篩選、點 ＝ 放大 視窗＋重播 畫布、〔✔ 改判 對〕送 hwfix ➜ 分數 重算、字／按鈕 大小、不 超出　node score/_verify_119hwp.js */
const fs = require('fs'), path = require('path'), { chromium } = require('/opt/node22/lib/node_modules/playwright');
const { make } = require('./_gas_stub.js'), HW = require('../g3mid/_hw.js').HW;
const ROOT = path.join(__dirname, '..'), URL0 = 'https://script.test/exec', PW = 'pw-v119';
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const SKC = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', C = v => SKC[Math.max(0, Math.min(61, Math.round(v)))];
const enc = sk => sk.map(st => st.map(p => C(p[0] / 3.4 * 61) + C((p[1] + .25) / 3.5 * 61)).join('')).join(',');
const tim = k => '@' + Array.from({ length: k }, (_, i) => (i ? '3' : '0') + '5').join('');
const tpl = (ch, dy) => HW.T[ch][0].map(s => s.map(p => [p[0] + 1.1, p[1] + (dy || 0)]));
function qOne(s, i) { const LW = 'ABCDEFGHIJ', good = i < 6, ch = LW[i], q = [good ? 1 : 0, good ? 0 : 1, 6, 0, .5, i, good ? 0 : (i % 2 ? '~line' : '~draw')];
  const U = tpl(ch, good ? 0 : .6), L = tpl(ch.toLowerCase());
  q.push('*' + ch + ':' + enc(U) + tim(U.length) + '/' + ch.toLowerCase() + ':' + enc(L) + tim(L.length)); return q; }
(async () => {
  const G = make({ TEACHER_PW: PW }), now = Date.now(); let u = 0;
  for (let s = 1; s <= 4; s++) { const id = '304' + String(s).padStart(2, '0'); G.books['名單'].d.push(['304', s, '測試' + s]);
    G.post({ a: 'rec', r: { id, set: 'g3gm_lw-q5', name: '✍️ 字母 書寫', m: 'q', raw: 0, src: 'home', dev: 'x', u: 'u' + (u++), t: now - 3e5 + s * 1e3, qs: Array.from({ length: 10 }, (_, i) => qOne(s, i)) } }); }
  ok(/@05/.test(JSON.stringify(G.books)), '伺服器 沒 留 筆畫 時間');
  /* 三年級 第三課 基本（lesson q.hw）一條 長 四線格 的 整個 字：tall ＝ 4 段（l 重複 兩次）*/
  { const pg = fs.readFileSync(path.join(ROOT, 'lesson/_page.html'), 'utf8'), src = /function hwEnc7[\s\S]*?\n/.exec(pg)[0]; const hwEnc7 = new Function(src + 'return hwEnc7')();
    const W = 'tall', e = hwEnc7(W.split('').map((ch, i) => ({ s: HW.T[ch][0].map(st => st.map(p => [p[0] + i * 2.2, p[1]])) })), W);
    G.post({ a: 'rec', r: { id: '30405', set: 'g3gm_l3-b4', name: '🧱 第三課 基本 4', m: 'q', raw: 100, src: 'home', dev: 'x', u: 'uw', t: now, qs: [[1, 0, 9, 0, .5, 21, 0, e]] } });
    ok(/\*t:[^/]*\/a:[^/]*\/l:[^/]*\/l:/.test(JSON.stringify(G.books)), '整個 字 的 筆畫 沒 存 進去（l 兩次）'); }
  const srv = require('http').createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(o => srv.listen(0, '127.0.0.1', o));
  const br = await chromium.launch();
  for (const vp of [[1920, 1080], [1024, 768], [820, 1180]]) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
    await ctx.route(/firebase|googleapis|gstatic|script\.google/, r => r.abort());
    await ctx.addInitScript(u => { Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {}, configurable: true }); }, URL0);
    let fixes = 0; const FIXED = (G.books["改判"] ? G.books["改判"].d.length - 1 : 0);
    await ctx.route(URL0 + '**', async r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams);
      const pd = r.request().postData(); if (pd && /hwfix/.test(pd)) fixes++;
      const body = r.request().method() === 'POST' ? G.post(pd) : G.get(q);
      await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', x => errs.push(x.message));
    await p.goto('http://127.0.0.1:' + srv.address().port + '/teacher/index.html'); await p.fill('#pw', PW); await p.click('#go'); await p.waitForTimeout(1200);
    const tb = await p.$('[data-t="y"]'); ok(tb, tag + ' 沒有〔✍️ 書寫 作答 專區〕分頁'); if (!tb) { await ctx.close(); continue; }
    await tb.click(); await p.waitForTimeout(900);
    const y = await p.evaluate(() => ({ cards: document.querySelectorAll('#yGrid [data-yi]').length, cv: document.querySelectorAll('#yGrid canvas').length,
      bars: document.querySelectorAll('#pane .sOb').length, ft: document.querySelectorAll('.yft button').length, w4: [...document.querySelectorAll('#yGrid [data-yi]')].some(b => b.querySelectorAll('canvas').length === 4),
      over: [...document.querySelectorAll('#pane *')].filter(e => e.getBoundingClientRect().right > innerWidth + 2).length,
      fmin: Math.min(...[...document.querySelectorAll('.yft button')].map(b => parseFloat(getComputedStyle(b).fontSize))),
      bmin: Math.min(...[...document.querySelectorAll('.yft button')].map(b => b.getBoundingClientRect().height)) }));
    ok(y.cards === 41 && y.cv >= 84, tag + ' 卡片 數 不對 ' + JSON.stringify(y));
    ok(y.w4, tag + ' tall 的 卡片 沒有 4 個 字母');ok(y.bars >= 1 && y.ft === 4, tag + ' 量化 長條／篩選 ' + JSON.stringify(y));
    ok(!y.over, tag + ' 超出 畫面 ' + y.over); ok(y.fmin >= 18 && y.bmin >= 48, tag + ' 篩選 按鈕 太小 ' + JSON.stringify(y));
    await p.click('.yft button:nth-child(2)'); await p.waitForTimeout(500);
    const nNo = await p.$$eval('#yGrid [data-yi]', a => a.length); ok(nNo === 16 - FIXED, tag + ' ❌ 篩選 應 16 個，得 ' + nNo);
    await p.click('#yGrid [data-yi="0"]'); await p.waitForTimeout(2500);
    const m = await p.evaluate(() => { const mb = document.querySelector('#modal.on') || document.querySelector('.modal.on');
      const t = document.body.innerText, cs = [...document.querySelectorAll('#modal canvas, #mbox canvas')];
      const ink = cs.some(c => { try { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) return true; } catch (e) {} return false; });
      return { on: !!mb, cv: cs.length, ink, re: !!document.querySelector('#yRe'), yv: document.querySelectorAll('[data-yv]').length, yw: document.querySelectorAll('[data-yw]').length,
        txt: /送出|電腦|改判/.test(t), bh: Math.min(...[...document.querySelectorAll('[data-yv]')].map(b => b.getBoundingClientRect().height)) }; });
    ok(m.cv >= 1 && m.ink && m.re && m.yv === 2 && m.yw === 4 && m.txt && m.bh >= 56, tag + ' 放大 視窗 不對 ' + JSON.stringify(m));
    await p.click('[data-yw="2"]'); await p.click('[data-yv="1"]'); await p.waitForTimeout(1500);
    const msg = await p.textContent('#ymsg').catch(() => ''); ok(fixes === 1 && /改判 好了/.test(msg), tag + ' 改判 沒 送／沒 回 ' + fixes + ' ' + msg);
    ok(G.books['改判'] && G.books['改判'].d.length >= 1, tag + ' 改判 分頁 沒有 寫入');
    ok(!errs.length, tag + ' JS 例外：' + errs.join(' | ')); await ctx.close(); }
  await br.close(); srv.close();
  bad.forEach(m => console.log('✗ ' + m)); console.log((bad.length ? '❌' : '✅') + ' 第一百一十九次 書寫 作答 專區：' + n + ' 項，' + bad.length + ' 個 失敗');
})();
